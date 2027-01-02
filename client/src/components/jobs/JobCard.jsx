import { useState } from "react";
import { downloadJobCV } from "../../services/jobService";

const statusStyles = {
    Applied: "bg-blue-50 text-blue-700 border-blue-100",
    Interview: "bg-amber-50 text-amber-700 border-amber-100",
    Offer: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Rejected: "bg-red-50 text-red-700 border-red-100"
};

const formatDate = (value) => {
    if (!value) return "Not scheduled";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Not scheduled";

    return new Intl.DateTimeFormat("en", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }).format(date);
};

const JobCard = ({ job, onEdit, onDelete }) => {
    const [loadingCV, setLoadingCV] = useState(false);

    const handleViewCV = async () => {
        if (loadingCV) return;

        const cvWindow = window.open("", "_blank", "noopener,noreferrer");

        if (!cvWindow) {
            window.alert("Please allow pop-ups to view your CV.");
            return;
        }

        setLoadingCV(true);

        try {
            const cvBlob = await downloadJobCV(job._id);
            const pdfBlob =
                cvBlob?.type === "application/pdf"
                    ? cvBlob
                    : new Blob([cvBlob], { type: "application/pdf" });

            const cvUrl = URL.createObjectURL(pdfBlob);
            cvWindow.location.replace(cvUrl);

            window.setTimeout(() => {
                URL.revokeObjectURL(cvUrl);
            }, 60000);
        } catch (error) {
            cvWindow.close();

            window.alert(
                error.response?.data?.message ||
                "Could not open this CV."
            );
        } finally {
            setLoadingCV(false);
        }
    };

    const statusClass =
        statusStyles[job.status] ||
        "bg-gray-50 text-gray-700 border-gray-100";

    return (
        <article className="group border border-[#EAE5DC] rounded-2xl p-5 sm:p-6 bg-white hover:border-[#CFC7B9] hover:shadow-md transition-all duration-200">

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

                {/* Job Details */}
                <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[#332D29] break-words">
                            {job.position}
                        </h3>

                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${statusClass}`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current mr-2" />
                            {job.status}
                        </span>
                    </div>

                    <p className="text-sm font-medium text-[#82786E]">
                        {job.company}
                    </p>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-[#948A80]">

                        <span className="inline-flex items-center gap-1.5">
                            <span>⌖</span>
                            {job.location || "Location not specified"}
                        </span>

                        {job.followUpDate && (
                            <span className="inline-flex items-center gap-1.5">
                                <span>◷</span>
                                Follow-up: {formatDate(job.followUpDate)}
                            </span>
                        )}

                        {job.cvVersion && (
                            <span className="inline-flex items-center gap-1.5">
                                <span>▤</span>
                                CV: {job.cvVersion}
                            </span>
                        )}

                    </div>

                    {job.cvFile && (
                        <button
                            type="button"
                            onClick={handleViewCV}
                            disabled={loadingCV}
                            className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#254D3C] hover:text-[#C4775A] transition-colors disabled:opacity-60"
                        >
                            <span>↗</span>
                            {loadingCV ? "Opening CV..." : "View CV"}
                            <span className="text-xs font-normal text-[#948A80] max-w-[180px] truncate">
                                ({job.cvFile.originalName})
                            </span>
                        </button>
                    )}

                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 lg:justify-end border-t border-[#F0ECE6] pt-4 lg:border-0 lg:pt-0">

                    {job.status !== "Rejected" && (
                        <button
                            type="button"
                            onClick={() => onEdit(job)}
                            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-[#D9E2DA] text-[#254D3C] text-sm font-semibold hover:bg-[#F2F6F2] transition-colors"
                        >
                            Edit
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => onDelete(job._id)}
                        className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-[#F0D9D5] text-[#B94D42] text-sm font-semibold hover:bg-[#FFF4F2] transition-colors"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </article>
    );
};

export default JobCard;