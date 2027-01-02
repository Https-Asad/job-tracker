import { useEffect, useRef, useState } from "react";
import {
    createJob,
    updateJob,
    uploadJobCV
} from "../../services/jobService";

const buildInitialFormData = (editingJob) => ({
    company: editingJob?.company || "",
    position: editingJob?.position || "",
    status: editingJob?.status || "Applied",
    location: editingJob?.location || "",
    followUpDate: editingJob?.followUpDate
        ? editingJob.followUpDate.slice(0, 10)
        : "",
    cvVersion: editingJob?.cvVersion || ""
});

const JobForm = ({ onJobAdded, onJobUpdated, onClose, editingJob }) => {
    const [formData, setFormData] = useState(() =>
        buildInitialFormData(editingJob)
    );

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Remember the saved job if the CV upload fails.
    const [savedJobId, setSavedJobId] = useState(
        editingJob?._id || null
    );

    const fileInputRef = useRef(null);

    useEffect(() => {
        setFormData(buildInitialFormData(editingJob));
        setSavedJobId(editingJob?._id || null);
        setFile(null);
        setError("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, [editingJob]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files?.[0] || null;

        setError("");
        setFile(selectedFile);
    };

    const removeFile = () => {
        setFile(null);
        setError("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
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

            if (savedJobId) {
                const response = await updateJob(
                    savedJobId,
                    formData
                );

                savedJob = response.data;
            } else {
                const response = await createJob(formData);

                savedJob = response.data;
                setSavedJobId(savedJob._id);

                // Show the newly created application immediately.
                onJobAdded(savedJob);
            }

            if (file) {
                try {
                    const response = await uploadJobCV(
                        savedJob._id,
                        file
                    );

                    savedJob = response.data;
                } catch (uploadError) {
                    onJobUpdated(savedJob);

                    setError(
                        "Application saved, but CV upload failed. " +
                        "Please try uploading the CV again."
                    );

                    return;
                }
            }

            onJobUpdated(savedJob);
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to save application. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full min-w-0 px-4 py-3 rounded-xl " +
        "border border-[#DED8CE] bg-[#FAF9F6] " +
        "text-[#332D29] text-sm placeholder:text-[#A39A90] " +
        "outline-none transition-colors " +
        "focus:border-[#254D3C] focus:ring-3 focus:ring-[#254D3C]/10 " +
        "disabled:opacity-60";

    const labelClass =
        "block text-sm font-semibold text-[#514940] mb-2";

    return (
        <section className="bg-white rounded-2xl border border-[#E5DED3] shadow-sm mb-8 overflow-hidden">

            {/* Form Header */}
            <div className="px-5 sm:px-8 py-6 border-b border-[#E5DED3] bg-[#FAF9F6] flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#A35D43]">
                        Application Details
                    </p>

                    <h2 className="text-2xl font-bold text-[#332D29] mt-2">
                        {savedJobId
                            ? "Edit Application"
                            : "Add New Application"}
                    </h2>

                    <p className="text-sm text-[#82786E] mt-2">
                        Fill in the details below to keep your job search organized.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Close form"
                    className="w-9 h-9 rounded-xl border border-[#E5DED3] bg-white text-[#514940] hover:bg-[#F2EFE9] flex items-center justify-center text-lg leading-none disabled:opacity-60"
                >
                    ×
                </button>
            </div>

            <div className="p-5 sm:p-8">

                {error && (
                    <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 text-sm"
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-7">

                    {/* Job Information */}
                    <div>
                        <h3 className="text-base font-bold text-[#332D29] mb-4">
                            Job Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label htmlFor="company" className={labelClass}>
                                    Company Name *
                                </label>

                                <input
                                    id="company"
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="e.g. 10Pearls"
                                    className={inputClass}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label htmlFor="position" className={labelClass}>
                                    Job Position *
                                </label>

                                <input
                                    id="position"
                                    type="text"
                                    name="position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    placeholder="e.g. Full Stack Developer"
                                    className={inputClass}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label htmlFor="status" className={labelClass}>
                                    Application Status
                                </label>

                                <select
                                    id="status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className={inputClass}
                                    disabled={loading}
                                >
                                    <option value="Applied">Applied</option>
                                    <option value="Interview">Interview</option>
                                    <option value="Offer">Offer</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="location" className={labelClass}>
                                    Location *
                                </label>

                                <input
                                    id="location"
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. Karachi or Remote"
                                    className={inputClass}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label htmlFor="followUpDate" className={labelClass}>
                                    Follow-up Date *
                                </label>

                                <input
                                    id="followUpDate"
                                    type="date"
                                    name="followUpDate"
                                    value={formData.followUpDate}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label htmlFor="cvVersion" className={labelClass}>
                                    CV Version
                                </label>

                                <input
                                    id="cvVersion"
                                    type="text"
                                    name="cvVersion"
                                    value={formData.cvVersion}
                                    onChange={handleChange}
                                    placeholder="e.g. MERN Developer CV v2"
                                    className={inputClass}
                                    disabled={loading}
                                />
                            </div>

                        </div>
                    </div>

                    {/* CV Upload */}
                    <div className="border-t border-[#E5DED3] pt-6">
                        <h3 className="text-base font-bold text-[#332D29] mb-4">
                            Attach CV
                        </h3>

                        <div className="border-2 border-dashed border-[#D9D2C6] rounded-2xl bg-[#FAF9F6] p-5 sm:p-7">

                            <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                                <div className="w-12 h-12 shrink-0 rounded-xl bg-[#EAF0EB] text-[#254D3C] flex items-center justify-center">
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 16V3m-5 5 5-5 5 5" />
                                        <path d="M4 15v5h16v-5" />
                                    </svg>
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-[#332D29] break-words">
                                        {file
                                            ? file.name
                                            : "Upload your CV"}
                                    </p>

                                    <p className="text-xs text-[#82786E] mt-1">
                                        PDF format · Maximum 5 MB
                                    </p>
                                </div>

                                <label
                                    htmlFor="cvFile"
                                    className="inline-flex justify-center items-center px-4 py-2.5 rounded-xl border border-[#254D3C] text-[#254D3C] text-sm font-semibold cursor-pointer hover:bg-[#EAF0EB] transition-colors"
                                >
                                    {file ? "Change File" : "Choose File"}
                                </label>

                                <input
                                    ref={fileInputRef}
                                    id="cvFile"
                                    type="file"
                                    accept=".pdf,application/pdf"
                                    onChange={handleFileChange}
                                    className="sr-only"
                                    disabled={loading}
                                />
                            </div>

                            {file && (
                                <button
                                    type="button"
                                    onClick={removeFile}
                                    disabled={loading}
                                    className="text-sm font-medium text-red-600 mt-4 hover:underline"
                                >
                                    Remove selected file
                                </button>
                            )}

                            {editingJob?.cvFile && !file && (
                                <p className="text-sm text-[#82786E] mt-4 break-words">
                                    Existing CV: {editingJob.cvFile.originalName}
                                </p>
                            )}

                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="border-t border-[#E5DED3] pt-5 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="px-6 py-3 rounded-xl border border-[#E5DED3] text-[#514940] font-semibold text-sm hover:bg-[#F8F5EF] disabled:opacity-60"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-3 rounded-xl bg-[#254D3C] hover:bg-[#1D3D30] text-white font-semibold text-sm shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading
                                ? "Saving..."
                                : savedJobId
                                    ? "Update Application"
                                    : "Save Application"}
                        </button>

                    </div>

                </form>
            </div>
        </section>
    );
};

export default JobForm;