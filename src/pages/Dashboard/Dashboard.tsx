import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";

import { Trash2, UploadCloud, Database } from "lucide-react";

// ==============================
// UTILS
// ==============================
function formatAgo(iso: string) {
    const then = new Date(iso).getTime();
    const diff = Date.now() - then;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} hrs ago`;
    const days = Math.floor(hrs / 24);
    return `${days} days ago`;
}

const STORAGE_KEY = "local_backups";

function loadBackups() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveBackups(data: any[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ==============================
// COMPONENT
// ==============================
export default function Dashboard() {
    const navigate = useNavigate();

    const [backups, setBackups] = useState<any[]>([]);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

    // LOAD LOCAL BACKUPS
    const load = () => {
        setBackups(loadBackups());
    };

    useEffect(() => {
        load();
    }, []);

    // CREATE BACKUP (LOCAL)
    const handleCreateBackup = () => {
        const newBackup = {
            _id: crypto.randomUUID(),
            fileName: `backup_${Date.now()}.zip`,
            size: Math.floor(Math.random() * 400000) + 100000, // random size
            createdAt: new Date().toISOString(),
        };

        const updated = [newBackup, ...loadBackups()];
        saveBackups(updated);
        setBackups(updated);

        navigate("/backup/progress", { state: { id: newBackup._id } });
    };

    // RESTORE (SIMULATION)
    const handleRestore = (_file: File) => {
        alert("Database restored successfully (simulation)");
    };

    // DELETE
    const handleDelete = (id: string) => {
        setConfirmDeleteId(id);
    };

    const confirmDelete = () => {
        if (!confirmDeleteId) return;

        const filtered = backups.filter((b) => b._id !== confirmDeleteId);
        saveBackups(filtered);
        setBackups(filtered);

        setConfirmDeleteId(null);
    };

    // STATS
    const totalBackups = backups.length;
    const latestBackup = backups[0]?.size
        ? `${(backups[0].size / 1024).toFixed(2)} KB`
        : "0 KB";
    const readyCount = totalBackups;

    return (
        <div className="flex w-screen min-h-screen bg-gray-50 overflow-x-hidden">
            <Sidebar />

            <main className="flex-1 ml-[296px] p-6 md:p-8 lg:p-10">
                <Header
                    title="Backup & Restore"
                    subtitle="Manage data backups"
                    onLogout={() => navigate("/login")}
                />

                {/* ===== STAT CARDS ===== */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <StatCard
                        title="Total Backups"
                        value={String(totalBackups)}
                        subtitle="All stored backups"
                        icon={<Database className="w-10 h-10 text-orange-500" />}
                    />

                    <StatCard
                        title="Latest Backup Size"
                        value={latestBackup}
                        subtitle="Most recent file"
                        icon={<UploadCloud className="w-10 h-10 text-blue-500" />}
                    />

                    <StatCard
                        title="Ready Backups"
                        value={String(readyCount)}
                        subtitle="Available to restore"
                        icon={<Database className="w-10 h-10 text-orange-500" />}
                    />
                </div>

                {/* ===== CREATE / RESTORE ===== */}
                <div className="bg-[#2C2C2C] p-4 rounded-xl border border-black mb-6 mt-10 flex flex-col gap-4">
                    <button
                        onClick={handleCreateBackup}
                        className="w-full inline-flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-500 text-white px-4 py-3 rounded-md font-semibold"
                    >
                        <UploadCloud className="w-5 h-5 text-blue-500" /> Backup Now
                    </button>

                    <label className="block">
                        <p className="text-white text-sm mt-2">Restore Database:</p>
                        <input
                            type="file"
                            onChange={(e) => handleRestore(e.target.files![0])}
                            className="text-white"
                        />
                    </label>
                </div>

                {/* ===== BACKUP TABLE ===== */}
                <div className="bg-[#2C2C2C] p-4 rounded-xl border border-black">
                    <table className="w-full text-left">
                        <tbody>
                            {backups.length === 0 && (
                                <tr>
                                    <td className="py-6 text-gray-400">
                                        No backups yet. Click "Backup Now".
                                    </td>
                                </tr>
                            )}

                            {backups.map((b) => (
                                <tr key={b._id} className="text-white border-b border-gray-700/40">
                                    <td className="py-3">{b.fileName}</td>
                                    <td className="py-3">
                                        {(b.size / 1024).toFixed(2)} KB
                                    </td>
                                    <td className="py-3 text-gray-300">
                                        {formatAgo(b.createdAt)}
                                    </td>

                                    <td className="py-3">
                                        <button
                                            onClick={() =>
                                                alert("Download simulated (local only)")
                                            }
                                            className="px-3 py-1 rounded bg-[#5CC8BA] text-white font-semibold"
                                        >
                                            Download
                                        </button>
                                    </td>

                                    <td className="py-3">
                                        <button
                                            onClick={() => handleDelete(b._id)}
                                            className="px-3 py-1 rounded bg-red-700 text-white"
                                        >
                                            <Trash2 className="w-4 h-4 inline-block" /> Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ===== DELETE CONFIRM ===== */}
                {confirmDeleteId && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                        <div className="bg-[#2c2c2c] p-6 rounded-lg w-full max-w-md">
                            <h3 className="text-lg font-semibold mb-3">
                                Confirm Delete
                            </h3>
                            <p className="text-sm text-gray-300 mb-4">
                                Are you sure you want to delete this backup?
                            </p>

                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-4 py-2 rounded border"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={confirmDelete}
                                    className="px-4 py-2 rounded bg-red-600 text-white"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
