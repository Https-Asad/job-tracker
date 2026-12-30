
import { useState } from "react";
import {
    createJob,
    updateJob,
    uploadJobCV
} from "../../services/jobService";

const JobForm = ({ onJobAdded, onJobUpdated, onClose, editingJob }) => {
    const [formData, setFormData] = useState({
        company: editingJob?.company || "",
        position: editingJob?.position || "",
        status: editingJob?.status || "Applied",
        location: editingJob?.location || "",
        followUpDate: editingJob?.followUpDate
            ? editingJob.followUpDate.slice(0, 10)
            : "",
        cvVersion: editingJob?.cvVersion || ""
    });

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (file) {
            if (!file.name.toLowerCase().endsWith(".pdf")) {
                setError("Please select a PDF file.");
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                setError("PDF must be 5 MB or less.");
                return;
            }
        }

        setLoading(true);

        try {
            let savedJob;

            if (editingJob) {
                const response = await updateJob(editingJob._id, formData);
                savedJob = response.data;
            } else {
                const response = await createJob(formData);
                savedJob = response.data;
            }

            if (file) {
                const uploadResponse = await uploadJobCV(savedJob._id, file);
                savedJob = uploadResponse.data;
            }

            if (editingJob) {
                onJobUpdated(savedJob);
            } else {
                onJobAdded(savedJob);
            }

            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to save application or upload CV."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C]";

    return (
        <div className="bg-white rounded-2xl border border-[#E5DED3] p-6 mb-8">
            <h2 className="text-xl font-bold text-[#332D29] mb-6">
                {editingJob ? "Edit Application" : "Add New Application"}
            </h2>

            {error && (
                <p className="bg-red-50 text-red-700 p-3 rounded-lg mb-4 text-sm">
                    {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                    <label className="block text-sm font-medium mb-2">Company Name *</label>
                    <input type="text" name="company" value={formData.company}
                        onChange={handleChange} className={inputClass} required />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Job Position *</label>
                    <input type="text" name="position" value={formData.position}
                        onChange={handleChange} className={inputClass} required />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select name="status" value={formData.status}
                        onChange={handleChange} className={inputClass}>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input type="text" name="location" value={formData.location}
                        onChange={handleChange} className={inputClass} />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Follow-up Date</label>
                    <input type="date" name="followUpDate" value={formData.followUpDate}
                        onChange={handleChange} className={inputClass} />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">CV Version</label>
                    <input type="text" name="cvVersion" value={formData.cvVersion}
                        onChange={handleChange} className={inputClass} />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">
                        Attach CV (PDF, max 5 MB)
                    </label>
                    <input
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={(e) => {
                            setFile(e.target.files[0] || null);
                            setError("");
                        }}
                        className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#82786E] text-sm outline-none focus:border-[#254D3C]"
                    />
                    {editingJob?.cvFile && !file && (
                        <p className="text-xs text-[#82786E] mt-2">
                            Existing CV: {editingJob.cvFile.originalName}
                        </p>
                    )}
                </div>

                <div className="md:col-span-2 flex gap-3">
                    <button type="submit" disabled={loading}
                        className="bg-[#254D3C] text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60">
                        {loading ? "Saving..." : editingJob ? "Update Application" : "Save Application"}
                    </button>

                    <button type="button" onClick={onClose}
                        className="border border-[#E5DED3] text-[#332D29] px-6 py-3 rounded-xl">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default JobForm;
