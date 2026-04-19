import { useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import careersData from "../data/clearcareers_data.json";

const SIDE_MENU = [
  "1. Landing Page",
  "2. Onboarding",
  "3. Assessment",
  "4. Career Reality",
  "5. Insights Feed",
  "6. Trial Mission",
  "7. Career Hubs",
  "8. Student Dashboard",
  "9. Decision Report",
  "10. Parent Report",
];
export default function Landing({ onStartDiscovery, onOpenAssessment, onOpenCareerReality, onOpenInsightsFeed, onOpenCareerHubs, onOpenStudentDashboard, onExploreCareers, onOpenAuth, profile, user, onLogout, theme = "dark", onToggleTheme, searchQuery = "", onSearchChange }) {
  const [careers] = useState(
    (careersData || [])
      .map((item) => ({
        title: item["Career Name"] || "",
        cluster: item.Cluster || "",
      }))
      .filter((career) => career.title && career.cluster)
  );
  const isDark = theme === "dark";

  const clusterResults = useMemo(() => {
    const query = String(searchQuery || "").trim().toLowerCase();
    if (!query) {
      return [];
    }

    const clusters = [...new Set(careers.map((career) => String(career.cluster || "").trim()).filter(Boolean))];
    return clusters
      .filter((cluster) => cluster.toLowerCase().includes(query))
      .slice(0, 8);
  }, [careers, searchQuery]);

  const handleSearchSubmit = () => {
    onExploreCareers?.(searchQuery);
  };

  const handleSelectCluster = (clusterName) => {
    onSearchChange?.(clusterName);
    onExploreCareers?.(clusterName);
  };

  return (
    <div
      className={`min-h-screen ${
        isDark
          ? "bg-[linear-gradient(to_bottom,_#020617_0,_#020617_72vh,_#040b1d_72vh,_#040b1d_100%)]"
          : "bg-[linear-gradient(to_bottom,_#dfe7f4_0,_#dfe7f4_72vh,_#ffffff_72vh,_#ffffff_100%)]"
      }`}
    >
      <div className="mx-auto max-w-[1480px] lg:flex">
        <aside
          className={`hidden lg:flex lg:w-[230px] lg:min-h-screen lg:flex-col lg:border-r ${
            isDark ? "lg:border-[#1b2a4f] lg:bg-[#0b1635]" : "lg:border-[#cfd6e5] lg:bg-[#edf2fa]"
          }`}
        >
          <div className="flex items-center justify-between px-4 pt-4 pb-3">
            <div className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#3164de] text-xs text-white">
                C
              </div>
              <div>
                <p className={`cc-display text-base leading-none font-black tracking-[-0.015em] ${isDark ? "text-white" : "text-[#0f1c3d]"}`}>
                  Clear Careers
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition ${
                isDark
                  ? "border-[#2a3f70] bg-[#102149] text-[#9ab6ff] hover:bg-[#173064]"
                  : "border-[#c5d3eb] bg-[#f4f7fc] text-[#4a5f86] hover:bg-[#e9eff9]"
              }`}
              title={`Switch to ${isDark ? "light" : "dark"} mode`}
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
            </button>
          </div>

          <div className="px-4 pb-5">
            <div className="max-h-[66vh] overflow-y-auto pr-2">
              {SIDE_MENU.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    if (item.includes("Onboarding")) {
                      onStartDiscovery?.();
                      return;
                    }
                    if (item.includes("Assessment")) {
                      onOpenAssessment?.();
                      return;
                    }
                    if (item.includes("Career Reality")) {
                      onOpenCareerReality?.();
                      return;
                    }
                    if (item.includes("Insights Feed")) {
                      onOpenInsightsFeed?.();
                      return;
                    }
                    if (item.includes("Career Hubs")) {
                      onOpenCareerHubs?.();
                      return;
                    }
                    if (item.includes("Student Dashboard")) {
                      onOpenStudentDashboard?.();
                      return;
                    }
                  }}
                  className={`cc-body mb-1.5 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold leading-none transition ${
                    isDark
                      ? "text-[#9cb0db] hover:bg-[#132b59] hover:text-[#7fb0ff]"
                      : "text-[#4e607f] hover:bg-[#e4ebf8]"
                  }`}
                >
                  <span className="text-base">⌂</span>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto p-4">
            {user ? (
              <div
                className={`rounded-xl border p-3.5 ${
                  isDark ? "border-[#274175] bg-[#101f43]" : "border-blue-100 bg-blue-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className={`cc-display text-sm font-extrabold ${isDark ? "text-white" : "text-[#1f2d4f]"}`}>
                      {user.email.split("@")[0]}
                    </p>
                    <p className={`cc-body text-xs ${isDark ? "text-[#8ca2cd]" : "text-[#7082a5]"}`}>Logged In</p>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className={`mt-3 w-full text-xs font-semibold transition ${
                    isDark ? "text-red-300 hover:text-red-200" : "text-red-600 hover:text-red-700"
                  }`}
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div
                className={`rounded-xl border border-dashed p-3.5 ${
                  isDark ? "border-[#26416f] bg-[#101f43]" : "border-[#c9d6ec] bg-[#eaf0f9]"
                }`}
              >
                <p className={`cc-display text-xs font-bold ${isDark ? "text-[#9db8ea]" : "text-[#4a5f86]"}`}>Not logged in yet?</p>
                <p className={`cc-body mt-1 text-[11px] ${isDark ? "text-[#7f94bd]" : "text-[#6f82a7]"}`}>
                  Log in to track your progress and save your preferences.
                </p>
                <button
                  onClick={onOpenAuth}
                  className={`mt-3 w-full rounded-lg py-2 text-xs font-semibold transition ${
                    isDark
                      ? "bg-[#1c3d80] text-[#c9dcff] hover:bg-[#2451a3]"
                      : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                  }`}
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <Navbar
            onStartDiscovery={onStartDiscovery}
            user={user}
            onOpenAuth={onOpenAuth}
            onLogout={onLogout}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            onSearchSubmit={handleSearchSubmit}
            clusterResults={clusterResults}
            onSelectCluster={handleSelectCluster}
            theme={theme}
          />
          <Hero
            onStartDiscovery={onStartDiscovery}
            onExploreCareers={onExploreCareers}
            careersCount={careers.length}
            theme={theme}
          />
        </main>
      </div>
    </div>
  );
}