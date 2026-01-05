import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { LogOut } from "lucide-react";

interface StatsData {
    users: {
        totalUsers: number;
        activeUsers: number;
        adminUsers: number;
    };
    reports: {
        totalReports: number;
        threatsBlocked: number;
    };
    system: {
        lastBackup: string;
        nextBackup: string;
        securityScore: string;
    };
}

export default function Statistics() {
    const navigate = useNavigate();
    const handleLogout = () => navigate("/login");

    const [stats, setStats] = useState<StatsData | null>(null);
    const [loading, setLoading] = useState(true);

    // ================================
    // LOCAL STATISTICS SIMULATION
    // ================================
    useEffect(() => {
        setTimeout(() => {
            // Ambil user dari localStorage
            const users = JSON.parse(
                localStorage.getItem("securehub_users") || "[]"
            );

            const totalUsers = users.length;
            const activeUsers = users.filter(
                (u: any) => u.status === "active"
            ).length;
            const adminUsers = users.filter(
                (u: any) => u.role === "Admin"
            ).length;

            const localStats: StatsData = {
                users: {
                    totalUsers,
                    activeUsers,
                    adminUsers,
                },
                reports: {
                    totalReports: 120,
                    threatsBlocked: 96,
                },
                system: {
                    lastBackup: "2025-01-20 21:00",
                    nextBackup: "2025-01-21 21:00",
                    securityScore: "95%",
                },
            };

            setStats(localStats);
            setLoading(false);
        }, 800); // simulasi loading
    }, []);

    if (loading) {
        return (
            <div className="text-center text-black text-xl p-10">
                Loading statistics...
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="text-center text-red-600 text-xl p-10">
                Failed to load statistics data.
            </div>
        );
    }

    return (
        <div className="flex w-screen min-h-screen bg-white overflow-x-hidden">
            <Sidebar />

            <main className="flex-1 ml-[296px] p-6 md:p-8 lg:p-10 text-black">
                {/* ===== HEADER ===== */}
                <header className="flex justify-between items-start mb-10">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-4xl font-bold">Statistics & Reports</h1>
                        <p className="mt-2">
                            Detailed analytics and phishing detection reports
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:opacity-80"
                    >
                        <LogOut className="w-6 h-6" />
                        <span className="font-semibold">Logout</span>
                    </button>
                </header>

                {/* ===== TOP 3 STAT CARDS ===== */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-[#2c2c2c] p-6 rounded-xl border border-black">
                        <div className="text-white mb-2">Total Users</div>
                        <div className="text-white text-3xl font-bold">
                            {stats.users.totalUsers}
                        </div>
                        <p className="text-white mt-2">Registered Users</p>
                    </div>

                    <div className="bg-[#2c2c2c] p-6 rounded-xl border border-black">
                        <div className="text-white mb-2">Active Users</div>
                        <div className="text-white text-3xl font-bold">
                            {stats.users.activeUsers}
                        </div>
                        <p className="text-white mt-2">Active Sessions</p>
                    </div>

                    <div className="bg-[#2c2c2c] p-6 rounded-xl border border-black">
                        <div className="text-white mb-2">Admin Users</div>
                        <div className="text-white text-3xl font-bold">
                            {stats.users.adminUsers}
                        </div>
                        <p className="text-white mt-2">System Administrators</p>
                    </div>
                </div>

                {/* ===== 2 MAIN PANELS ===== */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
                    {/* LEFT */}
                    <div className="bg-[#1E1E1E] p-6 rounded-xl border border-gray-700">
                        <h3 className="text-xl font-semibold mb-4 text-white">
                            System Reports & Security
                        </h3>

                        <div className="mb-4">
                            <div className="flex justify-between text-gray-300 mb-1">
                                <span>Total Reports</span>
                                <span>{stats.reports.totalReports}</span>
                            </div>
                            <div className="h-3 bg-gray-700 rounded">
                                <div
                                    className="h-full bg-blue-400 rounded"
                                    style={{ width: "100%" }}
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <div className="flex justify-between text-gray-300 mb-1">
                                <span>Threats Blocked</span>
                                <span>{stats.reports.threatsBlocked}</span>
                            </div>
                            <div className="h-3 bg-gray-700 rounded">
                                <div
                                    className="h-full bg-green-400 rounded"
                                    style={{
                                        width: `${(stats.reports.threatsBlocked /
                                                stats.reports.totalReports) *
                                            100
                                            }%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="bg-[#1E1E1E] p-6 rounded-xl border border-gray-700">
                        <h3 className="text-xl font-semibold mb-4 text-white">
                            Backup & System Health
                        </h3>

                        <div className="mb-5 flex justify-between text-gray-300">
                            <span>Last Backup</span>
                            <span>{stats.system.lastBackup}</span>
                        </div>

                        <div className="mb-5 flex justify-between text-gray-300">
                            <span>Next Backup</span>
                            <span>{stats.system.nextBackup}</span>
                        </div>

                        <div>
                            <div className="flex justify-between text-gray-300 mb-1">
                                <span>Security Score</span>
                                <span>{stats.system.securityScore}</span>
                            </div>
                            <div className="h-3 bg-gray-700 rounded">
                                <div
                                    className="h-full bg-purple-400 rounded"
                                    style={{
                                        width: stats.system.securityScore.replace("%", "") + "%",
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
