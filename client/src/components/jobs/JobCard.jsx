
const JobCard = ({ job, onEdit, onDelete }) => {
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

                <button
                    onClick={() => onEdit(job)}
                    className="text-sm font-semibold text-[#254D3C] border border-[#254D3C] px-4 py-2 rounded-lg hover:bg-[#254D3C]/5"
                >
                    Edit
                </button>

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
