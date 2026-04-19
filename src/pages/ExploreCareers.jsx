import { useEffect, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Search, X } from "lucide-react";

const CAREERS_JSON_PATH = "/data/ClearCareers_270_Career_Profiles_COMPLETE.json";
const JSON_TIMEOUT_MS = 8000;

async function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

const cardColors = [
  "from-[#e9f6ff] via-[#dff0ff] to-[#d8e9ff]",
  "from-[#efeafe] via-[#e6dcff] to-[#ddd2ff]",
  "from-[#e8f9f1] via-[#dcf4ea] to-[#d2ede4]",
  "from-[#fff2e5] via-[#ffe9d8] to-[#ffdfcb]",
  "from-[#ffeff4] via-[#ffe3ec] to-[#ffd8e4]",
  "from-[#f2f7e6] via-[#e8f2d6] to-[#deebc6]",
  "from-[#e7f7f7] via-[#d9efef] to-[#cde6e6]",
  "from-[#f9f0ff] via-[#f0e3ff] to-[#e8d6ff]",
  "from-[#edf5ff] via-[#e3efff] to-[#d9e8ff]",
  "from-[#fff6e8] via-[#ffeed8] to-[#ffe4c6]",
];

const darkCardColors = [
  "from-[#12346b] via-[#183d7b] to-[#214892]",
  "from-[#3a246f] via-[#46308a] to-[#5a43a8]",
  "from-[#134c4e] via-[#186164] to-[#208083]",
  "from-[#6a3d1f] via-[#814d28] to-[#9b5d31]",
  "from-[#6a2541] via-[#823155] to-[#a13f68]",
  "from-[#3d5a18] via-[#4d7020] to-[#628b2a]",
  "from-[#174f58] via-[#1f6572] to-[#287f8c]",
  "from-[#512d77] via-[#67388f] to-[#7f47aa]",
  "from-[#1f4e86] via-[#265b99] to-[#2f6fb8]",
  "from-[#68421a] via-[#815323] to-[#9b662d]",
];

function sortByClusterNumber(a, b) {
  const aNum = Number(String(a.cluster_id || a.id).replace(/\D/g, ""));
  const bNum = Number(String(b.cluster_id || b.id).replace(/\D/g, ""));
  return aNum - bNum;
}

function parseClusterNumber(value) {
  const match = String(value || "").trim().toLowerCase().match(/^cluster\s*(\d+)$/);
  return match ? Number(match[1]) : null;
}

function parseNumberFromText(value) {
  const match = String(value || "").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

function average(values) {
  if (!values.length) return null;
  const sum = values.reduce((acc, value) => acc + value, 0);
  return sum / values.length;
}

function collectTopItems(items, limit = 3) {
  const map = items.reduce((acc, item) => {
    if (!item) return acc;
    const key = String(item).trim();
    if (!key) return acc;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key]) => key);
}

function scoreDemand(profile) {
  let score = 0;
  const impact = String(profile.Impact_Type || "").toLowerCase();
  const risk = String(profile.Risk || "").toLowerCase();
  const actionMode = String(profile.Action_Mode || "").toLowerCase();
  const workMode = String(profile.Work_Mode || "").toLowerCase();
  const explanation = String(profile.Explanation_Seed || "").toLowerCase();

  if (impact.includes("immediate")) score += 3;
  if (impact.includes("scale")) score += 2;
  if (impact.includes("long-term")) score += 1;
  if (actionMode.includes("build")) score += 1;
  if (actionMode.includes("research")) score += 1;
  if (workMode.includes("solo") || workMode.includes("mixed")) score += 1;
  if (explanation.includes("demand") || explanation.includes("needed") || explanation.includes("grow")) score += 1;
  if (risk.includes("mixed")) score += 1;
  if (risk.includes("ambiguity")) score += 1;

  return score;
}

function getDemandLabel(score) {
  if (score >= 5) return "High Demand";
  if (score >= 3) return "Moderate Demand";
  return "Emerging Demand";
}

function getDomainBase(domain, clusterName) {
  const text = `${domain} ${clusterName}`.toLowerCase();

  if (text.includes("technology") || text.includes("digital") || text.includes("tech")) {
    return { entry: 15.2, growth: 15.8 };
  }

  if (text.includes("finance") || text.includes("business") || text.includes("entrepreneurship")) {
    return { entry: 12.4, growth: 13.1 };
  }

  if (text.includes("health") || text.includes("life sciences") || text.includes("science")) {
    return { entry: 10.6, growth: 11.4 };
  }

  if (text.includes("creative") || text.includes("media") || text.includes("arts")) {
    return { entry: 8.7, growth: 10.2 };
  }

  if (text.includes("people") || text.includes("psychology") || text.includes("social")) {
    return { entry: 9.4, growth: 9.8 };
  }

  if (text.includes("sports") || text.includes("fitness")) {
    return { entry: 8.1, growth: 8.9 };
  }

  return { entry: 10.0, growth: 10.0 };
}

function deriveEntryGrowth(profile) {
  const clusterName = String(profile.Cluster || "").trim();
  const domain = String(profile.Domain || "").trim();
  const actionMode = String(profile.Action_Mode || "").toLowerCase();
  const impact = String(profile.Impact_Type || "").toLowerCase();
  const risk = String(profile.Risk || "").toLowerCase();
  const workMode = String(profile.Work_Mode || "").toLowerCase();
  const thinkingStyle = String(profile.Thinking_Style || "").toLowerCase();
  const explanation = String(profile.Explanation_Seed || "").toLowerCase();

  const base = getDomainBase(domain, clusterName);

  let entry = base.entry;
  let growth = base.growth;

  if (actionMode.includes("build")) entry += 1.8;
  if (actionMode.includes("research")) entry += 1.0;
  if (actionMode.includes("support")) entry -= 0.4;
  if (actionMode.includes("lead")) entry += 1.2;

  if (impact.includes("immediate")) {
    entry += 1.5;
    growth += 1.6;
  }
  if (impact.includes("scale")) {
    entry += 1.2;
    growth += 1.4;
  }
  if (impact.includes("long-term")) {
    entry += 0.6;
    growth += 0.8;
  }

  if (workMode.includes("solo")) {
    entry += 0.6;
    growth += 0.5;
  }
  if (workMode.includes("mixed")) {
    entry += 0.4;
    growth += 0.4;
  }

  if (thinkingStyle.includes("analytical")) {
    entry += 0.7;
    growth += 0.8;
  }
  if (thinkingStyle.includes("creative")) {
    entry += 0.2;
    growth += 0.5;
  }
  if (thinkingStyle.includes("people")) {
    growth += 0.3;
  }

  if (risk.includes("ambiguity")) {
    entry += 0.5;
    growth += 0.8;
  }
  if (risk.includes("mixed")) {
    entry += 0.3;
    growth += 0.5;
  }
  if (risk.includes("stability")) {
    entry -= 0.2;
    growth -= 0.1;
  }

  if (explanation.includes("scale") || explanation.includes("growth") || explanation.includes("expanding")) {
    growth += 0.5;
  }
  if (explanation.includes("revenue") || explanation.includes("pricing") || explanation.includes("profit")) {
    entry += 0.4;
    growth += 0.4;
  }

  entry = Math.max(5.0, Math.min(24.0, entry));
  growth = Math.max(5.0, Math.min(22.0, growth));

  return {
    entrySalary: `${entry.toFixed(1)} LPA`,
    growthRate: `${growth.toFixed(1)}%`,
    entryValue: entry,
    growthValue: growth,
  };
}

function formatLpa(value) {
  if (!value && value !== 0) return "NA";
  return `${Number(value).toFixed(1)} LPA`;
}

export default function ExploreCareers({ onBack, initialSearch = "", selectedClusterId, onClusterSelected, theme = "dark" }) {
  const [clusters, setClusters] = useState([]);
  const [careers, setCareers] = useState([]);
  const [selectedCluster, setSelectedCluster] = useState(null);
  const [globalSearch, setGlobalSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const hasAutoSelected = useRef(false);
  const isDark = theme === "dark";

  useEffect(() => {
    setGlobalSearch(initialSearch || "");
  }, [initialSearch]);

  useEffect(() => {
    let isMounted = true;

    function normalizeCareer(row) {
      const actionMode = String(row.Action_Mode || "").trim();
      const impactType = String(row.Impact_Type || "").trim();
      const workMode = String(row.Work_Mode || "").trim();
      const demandScore = scoreDemand(row);
      const derivedCompensation = deriveEntryGrowth(row);

      return {
        id: Number(row.Career_ID || 0),
        clusterName: String(row.Cluster || "").trim(),
        name: String(row.Career_Name || "").trim(),
        summary: String(row.Explanation_Seed || "").trim(),
        whatTheyDo: [
          actionMode ? `Action Mode: ${actionMode}` : "",
          impactType ? `Impact: ${impactType}` : "",
          workMode ? `Work Mode: ${workMode}` : "",
        ].filter(Boolean).join(" | "),
        industries: String(row.Compatible_Domains || row.Domain || "").trim(),
        demandScore,
        demand: getDemandLabel(demandScore),
        entrySalary: derivedCompensation.entrySalary,
        midSalary: `${(derivedCompensation.entryValue * 1.55).toFixed(1)} LPA`,
        seniorSalary: `${(derivedCompensation.entryValue * 2.35).toFixed(1)} LPA`,
        topEarnings: `${(derivedCompensation.entryValue * 3.0).toFixed(1)} LPA`,
        growthRate: derivedCompensation.growthRate,
        aiImpact: impactType || "NA",
        coreSkills: String(row.Thinking_Style || "").trim() || "NA",
        keyCertifications: "NA",
        degreeRequired: String(row.Domain || "").trim() || "NA",
        workLifeBalance: "NA",
        stressLevel: String(row.Risk || "").trim() || "NA",
        entryPath: actionMode || "NA",
        whoShouldChoose: String(row.Explanation_Seed || "").trim() || "NA",
        whoShouldAvoid: String(row.Risk_Filter || "").trim() || "NA",
        verdict: String(row.Energy_Role || "").trim() || "NA",
        moneyScore: "NA",
        growthScore: "NA",
        stabilityScore: "NA",
      };
    }

    async function loadDatabaseData() {
      setLoading(true);
      setError("");

      try {
        const response = await fetchWithTimeout(CAREERS_JSON_PATH, JSON_TIMEOUT_MS);
        if (!response.ok) {
          throw new Error("Could not load career profiles JSON");
        }

        const payload = await response.json();
        const careersResult = Array.isArray(payload?.["All 270 Career Profiles"])
          ? payload["All 270 Career Profiles"]
          : [];

        if (!careersResult.length) {
          throw new Error("Career profiles JSON is empty or invalid");
        }

        const normalizedCareers = careersResult
          .map(normalizeCareer)
          .filter((career) => career.id > 0 && career.clusterName && career.name)
          .sort((a, b) => a.id - b.id);

        const uniqueClusterNames = [...new Set(normalizedCareers.map((career) => career.clusterName))];
        const clusterIdMap = new Map(
          uniqueClusterNames.map((clusterName, index) => [clusterName, `Cluster ${index + 1}`])
        );

        const parsedClusters = uniqueClusterNames
          .map((clusterName, index) => ({
            id: `Cluster ${index + 1}`,
            name: clusterName,
          }))
          .sort(sortByClusterNumber);

        const parsedCareers = normalizedCareers.map((career) => ({
          ...career,
          clusterId: clusterIdMap.get(career.clusterName) || "",
        }));

        if (!isMounted) {
          return;
        }

        setClusters(parsedClusters);
        setCareers(parsedCareers);
      } catch {
        if (!isMounted) {
          return;
        }
        setError("Could not load cluster/career data.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDatabaseData();
    return () => {
      isMounted = false;
    };
  }, []);

  const groupedClusters = useMemo(() => {
    const countMap = careers.reduce((acc, career) => {
      acc[career.clusterId] = (acc[career.clusterId] || 0) + 1;
      return acc;
    }, {});

    const query = globalSearch.trim().toLowerCase();

    return clusters
      .map((cluster) => {
        const clusterCareers = careers.filter((career) => career.clusterId === cluster.id);
        const demandMix = collectTopItems(clusterCareers.map((career) => career.demand), 1)[0] || "Emerging Demand";
        const topIndustries = collectTopItems(
          clusterCareers.flatMap((career) => String(career.industries || "").split(",")),
          3
        );
        const topSkills = collectTopItems(
          clusterCareers.flatMap((career) => String(career.coreSkills || "").split(",")),
          4
        );
        const degreePaths = collectTopItems(clusterCareers.map((career) => career.degreeRequired), 3);
        const avgEntry = average(
          clusterCareers
            .map((career) => parseNumberFromText(career.entrySalary))
            .filter((value) => value !== null)
        );
        const avgGrowth = average(
          clusterCareers
            .map((career) => parseNumberFromText(career.growthRate))
            .filter((value) => value !== null)
        );

        return {
          ...cluster,
          count: countMap[cluster.id] || 0,
          careers: clusterCareers,
          details: {
            demandMix,
            topIndustries,
            topSkills,
            degreePaths,
            avgEntry,
            avgGrowth,
          },
        };
      })
      .filter((cluster) => {
        if (!query) {
          return true;
        }

        const queryClusterNumber = parseClusterNumber(query);
        const clusterNumber = Number(String(cluster.id || "").replace(/\D/g, ""));

        if (queryClusterNumber !== null) {
          return clusterNumber === queryClusterNumber;
        }

        const inClusterId = String(cluster.id || "").toLowerCase().includes(query);
        const inClusterName = cluster.name.toLowerCase().includes(query);
        const inIndustries = cluster.details.topIndustries.some((industry) =>
          industry.toLowerCase().includes(query)
        );
        const inCareers = cluster.careers.some((career) =>
          career.name.toLowerCase().includes(query)
        );

        return inClusterId || inClusterName || inIndustries || inCareers;
      });
  }, [clusters, careers, globalSearch]);

  const selectedCareers = useMemo(() => {
    if (!selectedCluster) {
      return [];
    }

    return selectedCluster.careers;
  }, [selectedCluster]);

  useEffect(() => {
    if (!hasAutoSelected.current && selectedClusterId && !loading && clusters.length > 0) {
      const clusterNum = selectedClusterId.toLowerCase().replace(/[^\d]/g, "");
      const matching = clusters.find((c) =>
        String(c.id).toLowerCase().replace(/[^\d]/g, "") === clusterNum
      );
      if (matching) {
        const clusterCareers = careers.filter((c) => c.clusterId === matching.id);
        if (clusterCareers.length > 0) {
          // Reconstruct cluster details
          const demandMix = collectTopItems(clusterCareers.map((c) => c.demand), 1)[0] || "NA";
          const topIndustries = collectTopItems(
            clusterCareers.flatMap((c) => String(c.industries || "").split(",")),
            3
          );
          const topSkills = collectTopItems(
            clusterCareers.flatMap((c) => String(c.coreSkills || "").split(",")),
            4
          );
          const degreePaths = collectTopItems(clusterCareers.map((c) => c.degreeRequired), 3);
          const avgEntry = average(
            clusterCareers
              .map((c) => parseNumberFromText(c.entrySalary))
              .filter((v) => v !== null)
          );
          const avgGrowth = average(
            clusterCareers.map((c) => parseNumberFromText(c.growthRate)).filter((v) => v !== null)
          );

          hasAutoSelected.current = true;
          setSelectedCluster({
            ...matching,
            count: clusterCareers.length,
            careers: clusterCareers,
            details: {
              demandMix,
              topIndustries,
              topSkills,
              degreePaths,
              avgEntry,
              avgGrowth,
            },
          });
          onClusterSelected?.();
        }
      }
    }
  }, [selectedClusterId, loading, clusters, careers, onClusterSelected]);

  return (
    <div className={isDark ? "min-h-screen bg-[linear-gradient(180deg,#020617_0%,#081433_55%,#020617_100%)]" : "min-h-screen bg-[linear-gradient(180deg,#f4f9ff_0%,#f9fbff_55%,#fefaf6_100%)]"}>
      <header className={isDark ? "border-b border-[#1d2f57] bg-[#081433]/95 backdrop-blur" : "border-b border-[#d7e6fb] bg-[#eff6ff]/95 backdrop-blur"}>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className={isDark ? "mb-4 inline-flex items-center gap-2 rounded-full border border-[#2b4579] bg-[#11244e] px-4 py-2 text-sm font-semibold text-[#d5e3ff] transition hover:bg-[#173064]" : "mb-4 inline-flex items-center gap-2 rounded-full border border-[#bdd2f3] bg-white px-4 py-2 text-sm font-semibold text-[#28569e] transition hover:bg-[#edf4ff]"}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <h1 className={isDark ? "text-4xl font-black text-[#f4f8ff]" : "text-4xl font-black text-[#173b72]"}>Explore Careers</h1>
          <p className={isDark ? "mt-2 text-[#9bb2da]" : "mt-2 text-[#47689f]"}>
            Browse 10 career clusters and discover the right path with real career data.
          </p>

          <div className="mt-5 max-w-lg">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7091c3]" />
              <input
                value={globalSearch}
                onChange={(event) => setGlobalSearch(event.target.value)}
                placeholder="Search cluster or career name"
                className={isDark ? "w-full rounded-xl border border-[#2c4474] bg-[#11244e] py-2.5 pl-10 pr-4 text-sm text-[#e2ecff] placeholder:text-[#7d94c2] focus:border-[#5b7ed8] focus:outline-none" : "w-full rounded-xl border border-[#c6d9f7] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1f497f] placeholder:text-[#88a5d0] focus:border-[#84aee8] focus:outline-none"}
              />
            </div>
          </div>
        </div>
      </header>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading && <p className={isDark ? "text-sm font-semibold text-[#9bb2da]" : "text-sm font-semibold text-[#5f7ead]"}>Loading career data...</p>}
          {error && <p className="text-sm font-semibold text-red-600">{error}</p>}

          {!loading && !error && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
              {groupedClusters.map((cluster, index) => (
                <motion.button
                  key={cluster.id}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCluster(cluster)}
                  className={isDark ? `overflow-hidden rounded-2xl bg-gradient-to-br ${darkCardColors[index % darkCardColors.length]} p-5 text-left text-white shadow-[0_12px_24px_rgba(0,0,0,0.32)] ring-1 ring-white/10 transition hover:scale-[1.01]` : `overflow-hidden rounded-2xl bg-gradient-to-br ${cardColors[index % cardColors.length]} p-5 text-left text-[#20395f] shadow-[0_10px_20px_rgba(107,143,197,0.2)]`}
                >
                  <p className={isDark ? "text-xs font-semibold uppercase tracking-wide text-white/80" : "text-xs font-semibold uppercase tracking-wide text-[#45618e]"}>
                    {cluster.id}
                  </p>
                  <h3 className={isDark ? "mt-2 text-lg font-extrabold leading-tight text-white" : "mt-2 text-lg font-extrabold leading-tight text-[#173b71]"}>{cluster.name}</h3>
                  <p className={isDark ? "mt-2 text-sm font-semibold text-white/90" : "mt-2 text-sm font-semibold text-[#365987]"}>{cluster.count} careers</p>
                  <p className={isDark ? "mt-2 text-xs font-semibold text-white/85" : "mt-2 text-xs font-semibold text-[#4f6f9d]"}>Top Demand: {cluster.details.demandMix}</p>
                  <p className={isDark ? "mt-1 text-xs text-white/80" : "mt-1 text-xs text-[#4f6f9d]"}>Avg Entry: {formatLpa(cluster.details.avgEntry)}</p>
                  <p className={isDark ? "mt-1 text-xs text-white/80" : "mt-1 text-xs text-[#4f6f9d]"}>Avg Growth: {cluster.details.avgGrowth ? `${cluster.details.avgGrowth.toFixed(1)}%` : "NA"}</p>
                  <p className={isDark ? "mt-2 line-clamp-2 text-xs text-white/75" : "mt-2 line-clamp-2 text-xs text-[#4f6f9d]"}>
                    Industries: {cluster.details.topIndustries.join(" | ") || "NA"}
                  </p>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedCluster && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={isDark ? "fixed inset-0 z-40 bg-[#020617]/70" : "fixed inset-0 z-40 bg-[#2d4d80]/30"}
              onClick={() => setSelectedCluster(null)}
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className={isDark ? "fixed right-0 top-0 z-50 h-full w-full max-w-2xl overflow-y-auto bg-[#081433] shadow-2xl" : "fixed right-0 top-0 z-50 h-full w-full max-w-2xl overflow-y-auto bg-[#fbfdff] shadow-2xl"}
            >
              <div className={isDark ? "sticky top-0 z-10 flex items-center justify-between border-b border-[#1f335d] bg-[#0b1731] px-6 py-4" : "sticky top-0 z-10 flex items-center justify-between border-b border-[#d7e5fb] bg-[#f3f8ff] px-6 py-4"}>
                <h2 className={isDark ? "text-xl font-black text-[#f4f8ff]" : "text-xl font-black text-[#173a70]"}>{selectedCluster.name}</h2>
                <button
                  onClick={() => setSelectedCluster(null)}
                  className={isDark ? "rounded-lg border border-[#294372] p-2 text-[#d7e5ff] transition hover:bg-[#13264e]" : "rounded-lg border border-[#c9daf8] p-2 text-[#4c6e9e] transition hover:bg-[#eaf2ff]"}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 px-6 py-5">
                {selectedCareers.map((career) => (
                  <article
                    key={career.id}
                    className={isDark ? "rounded-xl border border-[#213864] bg-[#0f1f46] p-4 shadow-[0_4px_14px_rgba(0,0,0,0.25)]" : "rounded-xl border border-[#d4e2fa] bg-white p-4 shadow-[0_4px_14px_rgba(113,148,205,0.14)]"}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={isDark ? "text-lg font-bold text-[#f4f8ff]" : "text-lg font-bold text-[#14366d]"}>{career.name}</h3>
                      <span className={isDark ? "rounded-full bg-[#11244e] px-2.5 py-1 text-xs font-semibold text-[#d4e2ff]" : "rounded-full bg-[#eaf2ff] px-2.5 py-1 text-xs font-semibold text-[#2c5eab]"}>
                        #{career.id}
                      </span>
                    </div>
                    <p className={isDark ? "mt-2 text-sm text-[#b8c9e8]" : "mt-2 text-sm text-[#3f6293]"}>{career.summary}</p>
                    <p className={isDark ? "mt-2 text-sm text-[#b8c9e8]" : "mt-2 text-sm text-[#3f6293]"}>{career.whatTheyDo}</p>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Demand: {career.demand}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Entry: {career.entrySalary}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Mid: {career.midSalary}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Senior: {career.seniorSalary}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Top: {career.topEarnings}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Growth: {career.growthRate}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>AI Impact: {career.aiImpact}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Work-Life: {career.workLifeBalance}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Stress: {career.stressLevel}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Money Score: {career.moneyScore}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Growth Score: {career.growthScore}</p>
                      <p className={isDark ? "rounded bg-[#11244e] px-2 py-1 text-[#d4e2ff]" : "rounded bg-[#f2f7ff] px-2 py-1 text-[#355988]"}>Stability Score: {career.stabilityScore}</p>
                    </div>

                    <div className={isDark ? "mt-3 space-y-1 text-xs text-[#b8c9e8]" : "mt-3 space-y-1 text-xs text-[#4a6a99]"}>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Industries:</span> {career.industries}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Core Skills:</span> {career.coreSkills}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Certifications:</span> {career.keyCertifications}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Degree Required:</span> {career.degreeRequired}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Entry Path:</span> {career.entryPath}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Who Should Choose:</span> {career.whoShouldChoose}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Who Should Avoid:</span> {career.whoShouldAvoid}</p>
                      <p><span className={isDark ? "font-semibold text-[#d9e6ff]" : "font-semibold text-[#2d518d]"}>Verdict:</span> {career.verdict}</p>
                    </div>
                  </article>
                ))}

                {selectedCareers.length === 0 && (
                  <p className={isDark ? "rounded-lg border border-dashed border-[#27416f] bg-[#0f1f46] p-4 text-sm text-[#9bb2da]" : "rounded-lg border border-dashed border-[#c9d9f6] bg-[#f4f8ff] p-4 text-sm text-[#5879a8]"}>
                    No careers found for this search.
                  </p>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
