
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="bg-white border-b border-[#E5DED3] px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

                <h1 className="text-xl font-bold text-[#254D3C]">
                    JobTracker
                </h1>

                <div className="flex items-center gap-4">
                    <span className="text-sm text-[#82786E] hidden sm:block">
                        {user?.name}
                    </span>

                    <button
                        onClick={handleLogout}
                        className="bg-[#254D3C] hover:bg-[#1D3D30] text-white text-sm font-semibold px-4 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
