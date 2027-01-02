
import { downloadJobCV } from "../../services/jobService";

const JobCard = ({ job, onEdit, onDelete }) => {
    const handleViewCV = async () => {
        const cvWindow = window.open("about:blank", "_blank");

        if (!cvWindow) {
            window.alert("Please allow pop-ups to view your CV.");
            return;
        }

        try {
            const cvBlob = await downloadJobCV(job._id);
            const cvUrl = URL.createObjectURL(cvBlob);
            cvWindow.location.href = cvUrl;
            window.setTimeout(() => URL.revokeObjectURL(cvUrl), 60_000);
        } catch (error) {
            cvWindow.close();
            window.alert(error.response?.data?.message || "Could not open this CV.");
        }
    };

    return (
        <div className="border border-[#E5DED3] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div>
                <h3 className="font-semibold text-[#332D29] text-lg">
                    {job.position}
                </h3>

                <p className="text-sm text-[#82786E] mt-1">
                    {job.company} · {job.location || "Location not specified"}
                </p>

                <p className="text-xs text-[#82786E] mt-2">
                    CV: {job.cvVersion || "Not specified"}
                </p>

                {job.cvFile && (
                    <button
                        type="button"
                        onClick={handleViewCV}
                        className="text-sm font-semibold text-[#254D3C] underline underline-offset-2 mt-2"
                    >
                        View CV: {job.cvFile.originalName}
                    </button>
                )}

                {job.followUpDate && (
                    <p className="text-xs text-[#82786E] mt-1">
                        Follow-up: {new Date(job.followUpDate).toLocaleDateString()}
                    </p>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-3">

                <span className="text-sm font-medium text-[#254D3C] bg-[#254D3C]/10 px-3 py-1 rounded-full">
                    {job.status}
                </span>

                {job.status !== "Rejected" && (
                    <button
                        onClick={() => onEdit(job)}
                        className="text-sm font-semibold text-[#254D3C] border border-[#254D3C] px-4 py-2 rounded-lg hover:bg-[#254D3C]/5"
                    >
                        Edit
                    </button>
                )}

                <button
                    onClick={() => onDelete(job._id)}
                    className="text-sm font-semibold text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50"
                >
                    Delete
                </button>

            </div>
        </div>
    );
};

export default JobCard;
