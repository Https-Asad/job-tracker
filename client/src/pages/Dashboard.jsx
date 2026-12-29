
import { useEffect, useState } from "react";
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

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = await getJobs();
                setJobs(data.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load jobs."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const handleJobAdded = (newJob) => {
        setJobs((previousJobs) => [newJob, ...previousJobs]);
    };

    const handleJobUpdated = (updatedJob) => {
        setJobs((previousJobs) =>
            previousJobs.map((job) =>
                job._id === updatedJob._id ? updatedJob : job
            )
        );
        setEditingJob(null);
    };

    const handleEdit = (job) => {
        setEditingJob(job);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) return;

        try {
            await deleteJob(id);

            setJobs((previousJobs) =>
                previousJobs.filter((job) => job._id !== id)
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to delete application."
            );
        }
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingJob(null);
    };

    const totalJobs = jobs.length;
    const interviews = jobs.filter(job => job.status === "Interview").length;
    const offers = jobs.filter(job => job.status === "Offer").length;
    const rejected = jobs.filter(job => job.status === "Rejected").length;

    return (
        <div className="min-h-screen bg-[#F8F5EF]">
            <Navbar />

            <main className="max-w-7xl mx-auto px-5 py-10 md:px-8">

                {/* Welcome Header */}
                <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="text-[#C4775A] text-xs font-bold uppercase tracking-[0.2em]">
                            Your Career Workspace
                        </p>

                        <h1 className="text-4xl md:text-5xl font-semibold text-[#332D29] mt-3 tracking-tight">
                            Your journey,<br className="hidden md:block" /> organized.
                        </h1>

                        <p className="text-[#82786E] mt-4 max-w-lg leading-relaxed">
                            Every application is a step forward. Keep track of your progress and stay ready for your next opportunity.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingJob(null);
                            setShowForm(!showForm);
                        }}
                        className="bg-[#254D3C] hover:bg-[#1D3D30] text-white px-6 py-3.5 rounded-xl font-medium shadow-lg shadow-[#254D3C]/10 transition-all hover:-translate-y-0.5"
                    >
                        {showForm ? "Close Form" : "+ Add Application"}
                    </button>
                </section>

                {/* Form */}
                {showForm && (
                    <JobForm
                        onJobAdded={handleJobAdded}
                        onJobUpdated={handleJobUpdated}
                        onClose={handleCloseForm}
                        editingJob={editingJob}
                    />
                )}

                {/* Statistics */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

                    <StatCard
                        title="Total Applications"
                        value={totalJobs}
                        description="All your applications"
                        accent="green"
                    />

                    <StatCard
                        title="Interviews"
                        value={interviews}
                        description="Opportunities in progress"
                        accent="terracotta"
                    />

                    <StatCard
                        title="Offers"
                        value={offers}
                        description="Positive outcomes"
                        accent="sand"
                    />

                    <StatCard
                        title="Rejected"
                        value={rejected}
                        description="Closed applications"
                        accent="muted"
                    />

                </section>

                {/* Applications Section */}
                <section className="bg-white border border-[#E5DED3] rounded-3xl overflow-hidden shadow-sm">

                    <div className="p-6 md:p-8 border-b border-[#E5DED3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#C4775A]">
                                Your Records
                            </p>

                            <h2 className="text-2xl font-semibold text-[#332D29] mt-2">
                                Recent Applications
                            </h2>
                        </div>

                        <span className="text-sm text-[#82786E]">
                            {totalJobs} {totalJobs === 1 ? "application" : "applications"}
                        </span>
                    </div>

                    <div className="p-5 md:p-8">

                        {loading ? (
                            <p className="text-center py-12 text-[#82786E]">
                                Loading your applications...
                            </p>
                        ) : error ? (
                            <p className="text-center py-12 text-red-600">
                                {error}
                            </p>
                        ) : jobs.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="text-4xl mb-4">✦</div>

                                <h3 className="text-xl font-semibold text-[#332D29]">
                                    A fresh start.
                                </h3>

                                <p className="text-[#82786E] mt-2">
                                    Your applications will appear here once you add your first one.
                                </p>

                                <button
                                    onClick={() => setShowForm(true)}
                                    className="mt-6 bg-[#254D3C] text-white px-5 py-3 rounded-xl font-medium"
                                >
                                    Add your first application
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {jobs.map((job) => (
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

                <footer className="text-center text-xs text-[#82786E] mt-10">
                    Stay consistent. Your next opportunity is ahead.
                </footer>

            </main>
        </div>
    );
};

const StatCard = ({ title, value, description, accent }) => {
    const accentStyles = {
        green: "border-t-[#254D3C]",
        terracotta: "border-t-[#C4775A]",
        sand: "border-t-[#B9A88E]",
        muted: "border-t-[#82786E]"
    };

    return (
        <div className={`bg-white border border-[#E5DED3] border-t-4 ${accentStyles[accent]} rounded-2xl p-6 hover:shadow-md transition-shadow`}>
            <p className="text-sm font-medium text-[#82786E]">
                {title}
            </p>

            <h3 className="text-4xl font-semibold text-[#332D29] mt-4">
                {value}
            </h3>

            <p className="text-xs text-[#82786E] mt-3">
                {description}
            </p>
        </div>
    );
};

export default Dashboard;
