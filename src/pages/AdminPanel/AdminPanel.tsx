import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import StatCard from "../../components/StatCard";
import {
    Users,
    Server,
    Shield,
    Gauge,
    UserCog,
    BarChart2,
    LogOut,
} from "lucide-react";

// ==============================
// INTERFACES
// ==============================
interface DashboardStats {
    users: {
        totalUsers: number;
        activeUsers: number;
        adminUsers: number;
    };
    system: {
        lastBackup: string;
        nextBackup: string;
        aiSensitivity: string;
        securityScore: string;
    };
    reports: {
        totalReports: number;
        threatsBlocked: number;
    };
}

interface AdminAction {
    _id: string;
    action: string;
    admin: string;
    timeAgo: string;
}

// ==============================
// MOCK LOCAL DATA
// ==============================
const mockStats: DashboardStats = {
    users: {
        totalUsers: 1240,
        activeUsers: 876,
        adminUsers: 5,
    },
    system: {
        lastBackup: "2025-12-20",
        nextBackup: "2025-12-27",
        aiSensitivity: "High",
        securityScore: "92%",
    },
    reports: {
        totalReports: 342,
        threatsBlocked: 128,
    },
};

const mockActions: AdminAction[] = [
    {
        _id: "1",
        action: "Updated AI detection rules",
        admin: "Super Admin",
        timeAgo: "2 hours ago",
    },
    {
        _id: "2",
        action: "Disabled suspicious user account",
        admin: "Admin John",
        timeAgo: "1 day ago",
    },
    {
        _id: "3",
        action: "Performed system backup",
        admin: "Admin Sarah",
        timeAgo: "3 days ago",
    },
];

// ==============================
// COMPONENT
// ==============================
export default function AdminPanel() {
    const navigate = useNavigate();

    const [stats, setStats] = useState<DashboardStats>({
        users: { totalUsers: 0, activeUsers: 0, adminUsers: 0 },
        system: {
            lastBackup: "-",
            nextBackup: "-",
            aiSensitivity: "-",
            securityScore: "-",
        },
        reports: { totalReports: 0, threatsBlocked: 0 },
    });

    const [actions, setActions] = useState<AdminAction[]>([]);

    // ==============================
    // LOAD DATA (LOCAL MOCK)
    // ==============================
    useEffect(() => {
        fetchStats();
        fetchActions();
    }, []);

    const fetchStats = async () => {
        try {
            // simulasi delay seperti API
            await new Promise((resolve) => setTimeout(resolve, 300));
            setStats(mockStats);
        } catch (error) {
            console.error("Failed to load stats:", error);
        }
    };

    const fetchActions = async () => {
        try {
            await new Promise((resolve) => setTimeout(resolve, 300));
            setActions(mockActions);
        } catch (error) {
            console.error("Failed to load admin actions:", error);
        }
    };

    const handleLogout = () => navigate("/login");

    return (
        <div className="flex w-screen min-h-screen bg-gray-50 overflow-x-hidden">
            <Sidebar />

            <main className="flex-1 ml-[296px] p-6 md:p-8 lg:p-10">
                {/* HEADER */}
                <header className="flex justify-between items-start mb-10">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Admin Panel
                        </h1>
                        <p className="text-lg text-gray-700">
                            System configuration and management dashboard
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

                {/* TOP STAT CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <StatCard
                        title="Total Users"
                        value={stats.users.totalUsers.toString()}
                        subtitle={`Active: ${stats.users.activeUsers}`}
                        icon={<Users className="w-10 h-10 text-yellow-500" />}
                    />

                    <StatCard
                        title="System Health"
                        value={`Last: ${stats.system.lastBackup}`}
                        subtitle={`Next: ${stats.system.nextBackup}`}
                        icon={<Server className="w-10 h-10 text-green-500" />}
                    />

                    <StatCard
                        title="AI Sensitivity"
                        value={stats.system.aiSensitivity}
                        subtitle="Detection level"
                        icon={<Shield className="w-10 h-10 text-pink-500" />}
                    />

                    <StatCard
                        title="Security Score"
                        value={stats.system.securityScore}
                        subtitle="Overall rating"
                        icon={<Gauge className="w-10 h-10 text-red-500" />}
                    />
                </div>

                {/* MIDDLE SECTIONS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                    {/* USER MANAGEMENT */}
                    <div className="bg-[#2c2c2c] rounded-xl p-6">
                        <h3 className="text-xl font-semibold flex items-center gap-2 text-white">
                            <UserCog className="w-6 h-6 text-yellow-500" />
                            User Management
                        </h3>
                        <p className="text-gray-300 mt-1">
                            Manage user accounts, roles, and permissions
                        </p>

                        <div className="flex justify-between mt-6 text-gray-200">
                            <div>
                                <p className="text-sm">Active Users</p>
                                <p className="font-semibold text-lg">
                                    {stats.users.activeUsers}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm">Admin Users</p>
                                <p className="font-semibold text-lg">
                                    {stats.users.adminUsers}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate("/users")}
                            className="w-full bg-teal-400 hover:bg-teal-500 mt-6 py-3 rounded-lg font-semibold text-white"
                        >
                            Manage Users
                        </button>
                    </div>

                    {/* STATISTICS */}
                    <div className="bg-[#2c2c2c] rounded-xl p-6">
                        <h3 className="text-xl font-semibold flex items-center gap-2 text-white">
                            <BarChart2 className="w-6 h-6 text-green-500" />
                            Statistics & Report
                        </h3>
                        <p className="text-gray-300 mt-1">
                            View detailed analytics and phishing reports
                        </p>

                        <div className="flex justify-between mt-6 text-gray-200">
                            <div>
                                <p className="text-sm">Total Reports</p>
                                <p className="font-semibold text-lg">
                                    {stats.reports.totalReports}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm">Threats Blocked</p>
                                <p className="font-semibold text-lg">
                                    {stats.reports.threatsBlocked}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate("/statistics")}
                            className="w-full bg-teal-400 hover:bg-teal-500 mt-6 py-3 rounded-lg font-semibold text-white"
                        >
                            View Statistics
                        </button>
                    </div>
                </div>

                {/* RECENT ADMIN ACTIONS */}
                <div className="bg-[#2c2c2c] rounded-xl p-6 mt-10">
                    <h3 className="text-xl font-semibold text-white">
                        Recent Administrative Action
                    </h3>
                    <p className="text-gray-300 mt-1">
                        Latest changes made by administrators
                    </p>

                    <div className="mt-6 flex flex-col gap-6">
                        {actions.length === 0 ? (
                            <p className="text-gray-500">No recent actions</p>
                        ) : (
                            actions.map((a) => (
                                <div
                                    key={a._id}
                                    className="border-b border-gray-700 pb-4 flex justify-between"
                                >
                                    <div>
                                        <p className="font-semibold text-white">{a.action}</p>
                                        <p className="text-sm text-gray-400">by {a.admin}</p>
                                    </div>
                                    <span className="text-gray-400 text-sm">{a.timeAgo}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
