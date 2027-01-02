import { useEffect, useRef, useState } from "react";
import { getJobs, deleteJob } from "../services/jobService";

import Navbar from "../components/common/Navbar";
import JobForm from "../components/jobs/JobForm";
import JobCard from "../components/jobs/JobCard";

const Dashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingJob, setEditingJob] = useState(null);

    const formSectionRef = useRef(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = await getJobs();
                const list = Array.isArray(data?.data)
                    ? data.data
                    : Array.isArray(data)
                        ? data
                        : [];
                setJobs(list);
            } catch (err) {
                setJobs([]);
                setError(
                    err.response?.data?.message ||
                    "Failed to load applications."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const handleJobAdded = (newJob) => {
        if (!newJob) return;
        setJobs((previousJobs) => [
            newJob,
            ...(Array.isArray(previousJobs) ? previousJobs : [])
        ]);
    };

    const handleJobUpdated = (updatedJob) => {
        if (!updatedJob) return;
        setJobs((previousJobs) =>
            (Array.isArray(previousJobs) ? previousJobs : []).map((job) =>
                job._id === updatedJob._id ? updatedJob : job
            )
        );
        setEditingJob(null);
    };

    const handleEdit = (job) => {
        setEditingJob(job);
        setShowForm(true);

        requestAnimationFrame(() => {
            formSectionRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) return;

        try {
            await deleteJob(id);

            setJobs((previousJobs) =>
                (Array.isArray(previousJobs) ? previousJobs : []).filter(
                    (job) => job._id !== id
                )
            );
        } catch (err) {
            window.alert(
                err.response?.data?.message ||
                "Failed to delete application."
            );
        }
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingJob(null);
    };

    const handleOpenAddForm = () => {
        setEditingJob(null);
        setShowForm(true);
    };

    const safeJobs = Array.isArray(jobs) ? jobs : [];
    const totalJobs = safeJobs.length;
    const interviews = safeJobs.filter(
        (job) => job.status === "Interview"
    ).length;
    const offers = safeJobs.filter(
        (job) => job.status === "Offer"
    ).length;
    const rejected = safeJobs.filter(
        (job) => job.status === "Rejected"
    ).length;

    return (
        <div className="min-h-screen bg-[#F7F6F2]">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

                {/* Welcome Section */}
                <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-[#C4775A]" />
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4775A]">
                                Your Career Workspace
                            </p>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#332D29]">
                            Keep your career
                            <br className="hidden sm:block" />
                            <span className="text-[#254D3C]">
                                moving forward.
                            </span>
                        </h1>

                        <p className="text-sm sm:text-base text-[#82786E] mt-4 max-w-xl leading-relaxed">
                            Organize your applications, stay on top of
                            interviews, and never miss your next opportunity.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            if (showForm) {
                                handleCloseForm();
                            } else {
                                handleOpenAddForm();
                            }
                        }}
                        className="inline-flex items-center justify-center gap-2 bg-[#254D3C] hover:bg-[#1D3D30] text-white px-6 py-3.5 rounded-xl font-semibold shadow-lg shadow-[#254D3C]/15 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <span className="text-xl leading-none">
                            {showForm ? "×" : "+"}
                        </span>
                        {showForm ? "Close Form" : "Add Application"}
                    </button>
                </section>

                {/* Job Form */}
                {showForm && (
                    <div ref={formSectionRef} className="scroll-mt-24">
                        <JobForm
                            key={editingJob?._id || "new"}
                            onJobAdded={handleJobAdded}
                            onJobUpdated={handleJobUpdated}
                            onClose={handleCloseForm}
                            editingJob={editingJob}
                        />
                    </div>
                )}

                {/* Statistics */}
                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">

                    <StatCard
                        title="Total Applications"
                        value={totalJobs}
                        description="Applications you're tracking"
                        icon="▦"
                        accent="green"
                    />

                    <StatCard
                        title="Interviews"
                        value={interviews}
                        description="Opportunities in progress"
                        icon="↗"
                        accent="orange"
                    />

                    <StatCard
                        title="Offers"
                        value={offers}
                        description="Potential new beginnings"
                        icon="★"
                        accent="gold"
                    />

                    <StatCard
                        title="Rejected"
                        value={rejected}
                        description="Applications closed"
                        icon="−"
                        accent="gray"
                    />

                </section>

                {/* Applications */}
                <section className="bg-white border border-[#E9E3D9] rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">

                    <div className="px-5 py-6 sm:px-7 border-b border-[#EEE9E1] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C4775A]">
                                Application Manager
                            </p>

                            <h2 className="text-xl sm:text-2xl font-bold text-[#332D29] mt-1.5">
                                Your Applications
                            </h2>

                            <p className="text-sm text-[#948A80] mt-1">
                                Keep every opportunity organized in one place.
                            </p>
                        </div>

                        <div className="inline-flex items-center gap-2 bg-[#F7F6F2] px-4 py-2 rounded-xl self-start sm:self-center">
                            <span className="w-2 h-2 rounded-full bg-[#254D3C]" />
                            <span className="text-sm font-semibold text-[#514940]">
                                {totalJobs} {totalJobs === 1 ? "Application" : "Applications"}
                            </span>
                        </div>
                    </div>

                    <div className="p-4 sm:p-6 md:p-7">

                        {loading ? (
                            <div className="py-16 text-center">
                                <div className="w-8 h-8 border-[3px] border-[#E5DED3] border-t-[#254D3C] rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-sm text-[#82786E]">
                                    Loading your applications...
                                </p>
                            </div>
                        ) : error ? (
                            <div className="text-center py-12 px-4">
                                <p className="text-sm font-medium text-red-600">
                                    {error}
                                </p>
                            </div>
                        ) : safeJobs.length === 0 ? (
                            <div className="text-center py-16 px-4">
                                <div className="w-16 h-16 rounded-2xl bg-[#F2F4EF] text-[#254D3C] flex items-center justify-center text-3xl mx-auto mb-5">
                                    ✦
                                </div>

                                <h3 className="text-xl font-bold text-[#332D29]">
                                    Your journey starts here.
                                </h3>

                                <p className="text-sm text-[#82786E] mt-2 max-w-sm mx-auto leading-relaxed">
                                    You haven't added any applications yet.
                                    Start tracking your opportunities today.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleOpenAddForm}
                                    className="mt-6 bg-[#254D3C] hover:bg-[#1D3D30] text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors"
                                >
                                    + Add your first application
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {safeJobs.map((job) => (
                                    <JobCard
                                        key={job._id}
                                        job={job}
                                        onEdit={handleEdit}
                                        onDelete={handleDelete}
                                    />
                                ))}
                            </div>
                        )}

                    </div>
                </section>

                <footer className="text-center text-xs text-[#A1978D] mt-10 pb-4">
                    Built for your next career opportunity.
                </footer>

            </main>
        </div>
    );
};

const StatCard = ({ title, value, description, icon, accent }) => {
    const styles = {
        green: {
            icon: "bg-[#EAF0EB] text-[#254D3C]",
            border: "border-l-[#254D3C]"
        },
        orange: {
            icon: "bg-[#F9ECE6] text-[#C4775A]",
            border: "border-l-[#C4775A]"
        },
        gold: {
            icon: "bg-[#F6F0E3] text-[#A88A4B]",
            border: "border-l-[#B9A16B]"
        },
        gray: {
            icon: "bg-[#F0EFED] text-[#82786E]",
            border: "border-l-[#82786E]"
        }
    };

    const style = styles[accent];

    return (
        <div className={`bg-white border border-[#E9E3D9] border-l-4 ${style.border} rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200`}>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-medium text-[#82786E]">
                        {title}
                    </p>

                    <h3 className="text-3xl sm:text-4xl font-bold text-[#332D29] mt-3 tabular-nums">
                        {value}
                    </h3>
                </div>

                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl font-bold ${style.icon}`}>
                    {icon}
                </div>
            </div>

            <p className="text-xs text-[#948A80] mt-4">
                {description}
            </p>
        </div>
    );
};

export default Dashboard;