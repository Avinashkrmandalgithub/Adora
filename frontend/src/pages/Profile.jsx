import { useNavigate } from "react-router-dom";
import { ArrowLeft, Coins, LogOut, Mail, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
            Account
          </p>

          <h1 className="mt-2 text-3xl font-bold">Profile</h1>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
          {/* Profile header */}
          <div className="border-b border-white/10 p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black">
                <User size={25} />
              </div>

              <div>
                <h2 className="font-semibold">Adora User</h2>

                <p className="text-sm text-zinc-500">Adora member</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="divide-y divide-white/10">
            <div className="flex items-center gap-4 p-6">
              <Mail size={19} className="text-zinc-500" />

              <div>
                <p className="text-xs text-zinc-500">Email</p>

                <p className="mt-1 text-sm">{user?.email || "Not available"}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6">
              <Coins size={19} className="text-zinc-500" />

              <div>
                <p className="text-xs text-zinc-500">Credits</p>

                <p className="mt-1 text-sm">{user?.credits ?? 0} credits</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="border-t border-white/10 p-6">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-red-500/20 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
