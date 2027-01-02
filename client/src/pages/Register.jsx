import { useEffect, useState } from "react";
import { registerUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Register = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (user) {
            navigate("/dashboard", { replace: true });
        }
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData((previous) => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await registerUser({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password
            });

            setSuccess("Account created successfully! Redirecting to sign in...");

            setFormData({
                name: "",
                email: "",
                password: ""
            });

            window.setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            setError(
                err.response?.data?.message ||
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
                    <div
                        role="alert"
                        className="bg-red-50 text-red-700 p-3 rounded-xl text-sm mb-4"
                    >
                        {error}
                    </div>
                )}

                {success && (
                    <div
                        role="status"
                        className="bg-green-50 text-green-800 p-3 rounded-xl text-sm mb-4"
                    >
                        {success}{" "}
                        <Link
                            to="/login"
                            className="font-semibold underline ml-1"
                        >
                            Sign in now
                        </Link>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-[#332D29] mb-2"
                        >
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            autoComplete="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            disabled={loading}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C] focus:ring-2 focus:ring-[#254D3C]/10 disabled:opacity-60"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#332D29] mb-2"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            disabled={loading}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C] focus:ring-2 focus:ring-[#254D3C]/10 disabled:opacity-60"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-[#332D29] mb-2"
                        >
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password (min 6 chars)"
                            disabled={loading}
                            required
                            minLength={6}
                            className="w-full px-4 py-3 rounded-xl border border-[#E5DED3] bg-[#FCFAF7] text-[#332D29] outline-none focus:border-[#254D3C] focus:ring-2 focus:ring-[#254D3C]/10 disabled:opacity-60"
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