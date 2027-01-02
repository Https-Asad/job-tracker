import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const displayName =
        user?.name?.trim() ||
        user?.email?.split("@")?.[0] ||
        "User";

    const initial = displayName.charAt(0).toUpperCase() || "U";

    return (
        <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E9E3D9]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#254D3C] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">
                        J
                    </div>

                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-[#254D3C]">
                            JobTrackerr
                        </h1>

                        <p className="text-[10px] text-[#948A80] tracking-widest uppercase">
                            Career Organizer
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-5">

                    <div className="flex items-center gap-2.5 bg-[#FAF9F6] border border-[#E9E3D9] rounded-2xl px-3 py-1.5">
                        <div className="w-8 h-8 rounded-full bg-[#EAF0EB] text-[#254D3C] flex items-center justify-center text-sm font-bold shrink-0">
                            {initial}
                        </div>

                        <div className="hidden sm:block leading-tight">
                            <p className="text-sm font-semibold text-[#332D29] max-w-[160px] truncate">
                                {displayName}
                            </p>

                            <p className="text-[11px] text-[#948A80] max-w-[180px] truncate">
                                {user?.email || "Personal Workspace"}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="px-4 py-2.5 rounded-xl border border-[#E9E3D9] text-[#514940] text-sm font-semibold hover:bg-[#FFF4F2] hover:border-[#F0D9D5] hover:text-[#B94D42] transition-all"
                    >
                        Logout
                    </button>

                </div>

            </div>
        </nav>
    );
};

export default Navbar;