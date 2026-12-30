
import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await registerUser(formData);

            setSuccess("Account created successfully! You can now login.");

            setFormData({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-lg shadow-[#332D29]/5">

                <div className="mb-8">
                    <p className="text-[#C4775A] text-sm font-semibold tracking-widest uppercase mb-3">
                        Job Tracker
                    </p>

                    <h1 className="text-3xl font-bold text-[#332D29]">
                        Create your account
                    </h1>

                    <p className="text-[#82786E] mt-2 text-sm">
                        Start organizing your job applications in one place.
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-xl text-sm mb-4">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 text-green-800 p-3 rounded-xl text-sm mb-4">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-[#332D29] mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C] focus:ring-2 focus:ring-[#254D3C]/10"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#332D29] mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C] focus:ring-2 focus:ring-[#254D3C]/10"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#332D29] mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            required
                            minLength={6}
                            className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C] focus:ring-2 focus:ring-[#254D3C]/10"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#254D3C] hover:bg-[#1D3D30] text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center text-sm text-[#82786E] mt-7">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-[#254D3C] font-semibold hover:underline"
                    >
                        Sign in
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Register;
