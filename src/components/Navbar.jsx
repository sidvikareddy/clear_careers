import { motion } from "framer-motion";
import { LogIn, LogOut, Search, UserCircle2 } from "lucide-react";

export default function Navbar({
  user,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  clusterResults = [],
  onSelectCluster,
  onOpenAuth,
  onLogout,
  theme = "dark",
}) {
  const hasSearchQuery = Boolean(String(searchQuery || "").trim());
  const isDark = theme === "dark";

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        isDark
          ? "border-[#1b2a4f] bg-[#081433]/95"
          : "border-[#d3dbe8] bg-[#f5f7fb]/95"
      }`}
    >
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5 lg:px-7">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-sm font-black text-white">
            C
          </div>
          <div>
            <p className={`text-lg font-black leading-tight tracking-tight ${isDark ? "text-white" : "text-[#0f1c3d]"}`}>
              Clear Careers
            </p>
            <p className={`text-xs font-medium ${isDark ? "text-[#8aa2cf]" : "text-[#617396]"}`}>
              Build your future with clarity
            </p>
          </div>
        </div>

        <div className="ml-auto flex w-full items-center justify-end gap-3 sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search
              className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                isDark ? "text-[#6380b4]" : "text-[#7586a6]"
              }`}
            />
            <input
              value={searchQuery || ""}
              onChange={(e) => onSearchChange?.(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSearchSubmit?.();
                }
              }}
              placeholder="Search careers across clusters"
              className={`w-full rounded-full border py-2.5 pl-10 pr-4 text-sm focus:outline-none ${
                isDark
                  ? "border-[#243b6b] bg-[#11244e] text-[#dce9ff] placeholder:text-[#6f88b4] focus:border-[#4f78d6]"
                  : "border-[#ccd7ea] bg-[#eef3fb] text-[#142447] placeholder:text-[#7b8daa] focus:border-[#5b7ed8]"
              }`}
            />

            {hasSearchQuery && (
              <div
                className={`absolute left-0 right-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-2xl border shadow-xl ${
                  isDark ? "border-[#2a3f6c] bg-[#0f2148]" : "border-[#d2dae8] bg-[#f8fafe]"
                }`}
              >
                {clusterResults.length > 0 ? (
                  <ul className="max-h-64 overflow-y-auto py-1">
                    {clusterResults.map((clusterName) => (
                      <li key={clusterName}>
                        <button
                          type="button"
                          onClick={() => onSelectCluster?.(clusterName)}
                          className={`block w-full px-4 py-2.5 text-left text-sm transition ${
                            isDark
                              ? "text-[#d2e2ff] hover:bg-[#173468]"
                              : "text-[#1f335b] hover:bg-[#eaf0fa]"
                          }`}
                        >
                          {clusterName}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={`px-4 py-3 text-sm ${isDark ? "text-[#8ea5cf]" : "text-[#677999]"}`}>
                    No matching clusters found.
                  </p>
                )}
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <div
                className={`hidden items-center gap-2 rounded-full border px-3 py-2 sm:flex ${
                  isDark
                    ? "border-[#284379] bg-[#11244e]"
                    : "border-[#d5deec] bg-[#eef3fb]"
                }`}
              >
                <UserCircle2 className={`h-4 w-4 ${isDark ? "text-[#8bb1ff]" : "text-[#4c74de]"}`} />
                <span className={`max-w-28 truncate text-xs font-semibold ${isDark ? "text-[#d2e2ff]" : "text-[#1f335b]"}`}>
                  {user.email}
                </span>
              </div>
              <button
                onClick={onLogout}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  isDark
                    ? "border-red-400/35 bg-red-500/15 text-red-200 hover:bg-red-500/25"
                    : "border-red-400/40 bg-red-50 text-red-700 hover:bg-red-100"
                }`}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isDark
                  ? "border-[#32508a] bg-[#122750] text-[#bdd4ff] hover:bg-[#1b3871]"
                  : "border-[#b7c9ee] bg-[#e9f0ff] text-[#2f56b4] hover:bg-[#dce8ff]"
              }`}
            >
              <LogIn className="h-4 w-4" />
              Login / Sign-up
            </button>
          )}
        </div>
      </div>
    </motion.nav>
  );
}