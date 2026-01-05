import { useState, useEffect } from "react";
import {
    LogOut,
    CheckCircle,
    Shield,
    TriangleAlert,
    Search,
} from "lucide-react";
import StatCard from "../../components/StatCard";
import Sidebar from "../../components/Sidebar";
import RecentScans from "../../components/RecentScans";
import { useNavigate } from "react-router-dom";

type Scan = {
    url: string;
    status: "Safe" | "Danger" | "Warning";
    threat: string;
    time: string;
    blocked?: boolean;
    reported?: boolean;
};

export default function AntiPhishing() {
    const [url, setUrl] = useState("");

    /** ================= MOCK DATA ================= */
    const [scans, setScans] = useState<Scan[]>([
        {
            url: "google.com",
            status: "Safe",
            threat: "None",
            time: "2 minutes ago",
        },
        {
            url: "login-paypal.xyz",
            status: "Danger",
            threat: "Credential Phishing",
            time: "10 minutes ago",
            blocked: true,
        },
        {
            url: "free-voucher.site",
            status: "Warning",
            threat: "Suspicious Redirect",
            time: "1 hour ago",
        },
    ]);

    const [stats, setStats] = useState({
        safe: 0,
        warning: 0,
        danger: 0,
        blocked: 0,
    });

    const navigate = useNavigate();
    const handleLogout = () => navigate("/login");

    /** ================= HITUNG STAT (TANPA FETCH) ================= */
    const loadStats = () => {
        const safe = scans.filter((i) => i.status === "Safe").length;
        const warning = scans.filter((i) => i.status === "Warning").length;
        const danger = scans.filter((i) => i.status === "Danger").length;
        const blocked = scans.filter((i) => i.blocked).length;

        setStats({ safe, warning, danger, blocked });
    };

    useEffect(() => {
        loadStats();
    }, [scans]);

    /** ================= SIMULASI SCAN ================= */
    const handleCheck = (manualURL?: string) => {
        const targetURL = manualURL ?? url;
        if (!targetURL.trim()) return;

        const formatted =
            targetURL.startsWith("http://") || targetURL.startsWith("https://")
                ? targetURL
                : `https://${targetURL}`;

        // simulasi hasil scan acak
        const statuses: Scan["status"][] = ["Safe", "Warning", "Danger"];
        const randomStatus =
            statuses[Math.floor(Math.random() * statuses.length)];

        const newScan: Scan = {
            url: formatted,
            status: randomStatus,
            threat:
                randomStatus === "Safe"
                    ? "None"
                    : randomStatus === "Warning"
                        ? "Suspicious Pattern"
                        : "Phishing Detected",
            time: "Just now",
            blocked: randomStatus === "Danger",
        };

        setScans((prev) => [newScan, ...prev]);
        setUrl("");

        navigate(`/analysis?url=${encodeURIComponent(formatted)}`);
    };

    const handleRescan = (selectedURL: string) => {
        setUrl(selectedURL);
        handleCheck(selectedURL);
    };

    return (
        <div className="flex w-screen min-h-screen bg-gray-50 overflow-x-hidden">
            <Sidebar />

            <main className="flex-1 ml-[296px] p-6 md:p-8 lg:p-10">
                <header className="flex justify-between items-start mb-10">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Anti-Phishing Scanner
                        </h1>
                        <p className="text-lg text-gray-700">
                            AI-powered URL analysis and threat detection
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:opacity-80"
                    >
                        <LogOut className="w-6 h-6" />
                        Logout
                    </button>
                </header>

                <div className="w-full text-white flex flex-col gap-6">
                    {/* ========================== STAT CARDS ========================== */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <StatCard
                            title="Safe URLs"
                            value={String(stats.safe)}
                            subtitle="Total Scanned"
                            icon={<CheckCircle className="w-8 h-8 text-teal-400" />}
                        />

                        <StatCard
                            title="Suspicious"
                            value={String(stats.warning)}
                            subtitle="Total Scanned"
                            icon={<TriangleAlert className="w-8 h-8 text-yellow-400" />}
                        />

                        <StatCard
                            title="Threats Blocked"
                            value={String(stats.blocked)}
                            subtitle="Total Blocked URLs"
                            icon={<Shield className="w-8 h-8 text-red-400" />}
                        />
                    </div>

                    {/* ========================== URL INPUT ========================== */}
                    <div className="bg-[#2C2C2C] rounded-xl p-5 flex flex-col gap-4">
                        <label className="text-2xl font-semibold">Analyze URL</label>
                        <p className="text-sm text-white-400">
                            Enter a URL to scan for potential phishing threats
                        </p>

                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="contoh.com"
                                className="flex-1 bg-white-400 border border-white-700 rounded-lg px-4 py-3 text-sm text-white"
                            />

                            <button
                                onClick={() => handleCheck()}
                                className="flex items-center gap-2 bg-teal-400 hover:bg-teal-500 rounded-lg px-6 py-3 font-semibold text-white"
                            >
                                <Search className="w-5 h-5" />
                                Analyze
                            </button>
                        </div>
                    </div>

                    {/* ========================== RECENT SCANS ========================== */}
                    <RecentScans
                        onScan={(url: string) => {
                            handleRescan(url);
                        }}
                    />
                </div>
            </main>
        </div>
    );
}
