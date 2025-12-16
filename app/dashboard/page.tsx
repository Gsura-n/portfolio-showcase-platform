"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Loader2, CheckCircle } from "lucide-react";
import { CinematicRow } from "@/components/cinematic/CinematicRow";
import { SpotlightCard } from "@/components/cinematic/SpotlightCard";
import { Timeline } from "@/components/cinematic/Timeline";

export default function Dashboard() {
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState<any>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const analyzeResume = async (fileToAnalyze: File | null = null) => {
        const targetFile = fileToAnalyze || file;
        if (!targetFile) return;

        setIsLoading(true);
        const formData = new FormData();
        formData.append("file", targetFile);

        try {
            const res = await fetch("/api/parse-resume", {
                method: "POST",
                body: formData,
            });
            const result = await res.json();
            if (result.status === "success" || result.status === "mock") {
                setData(result.data);
            } else {
                alert("Extraction failed: " + result.error);
            }
        } catch (e) {
            alert("Error uploading file");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground p-8 md:p-12">
            <div className="max-w-6xl mx-auto space-y-12">

                {/* Header */}
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold text-white tracking-tight">Portfolio Builder</h1>
                    <p className="text-zinc-400">Upload your resume to generate a cinematic profile using AI.</p>
                </div>

                {/* Upload Section */}
                <div className="p-8 border-2 border-dashed border-zinc-800 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 transition-colors flex flex-col items-center justify-center space-y-4">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center">
                        <Upload className="w-8 h-8 text-blue-500" />
                    </div>
                    <div className="text-center space-y-1">
                        <input
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 text-zinc-400"
                        />
                    </div>
                    {file && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center space-x-2 text-green-400 bg-green-400/10 px-4 py-2 rounded-full text-sm font-medium"
                        >
                            <FileText className="w-4 h-4" />
                            <span>{file.name} ready to process</span>
                        </motion.div>
                    )}
                </div>

                {/* Action Button */}
                <div className="flex space-x-4">
                    <button
                        onClick={() => analyzeResume(null)}
                        disabled={!file || isLoading}
                        className="flex-1 py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-3"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-6 h-6 animate-spin" />
                                <span>Analyzing Resume with Gemini...</span>
                            </>
                        ) : (
                            <span>Generate Portfolio</span>
                        )}
                    </button>

                    <button
                        onClick={() => {
                            // Simulate a file upload for testing
                            const dummyFile = new File(["dummy content"], "demo_resume.pdf", { type: "application/pdf" });
                            setFile(dummyFile);
                            // Auto-trigger analysis
                            analyzeResume(dummyFile);
                        }}
                        className="px-6 py-4 bg-zinc-800 text-zinc-400 font-medium text-lg rounded-xl hover:bg-zinc-700 transition-all"
                    >
                        Load Demo
                    </button>
                </div>

                {/* Live Preview (Only shows when data is ready) */}
                {data && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-12 border-t border-zinc-800 pt-12"
                    >
                        <div className="flex items-center space-x-2 text-green-400">
                            <CheckCircle className="w-6 h-6" />
                            <span className="text-lg font-bold">Analysis Complete. Preview below:</span>
                        </div>

                        {/* Generated Content Preview */}
                        <div className="bg-black/50 p-8 rounded-2xl border border-white/5 space-y-12">
                            <CinematicRow title="Generated Projects">
                                {data.projects && data.projects.map((p: any, i: number) => (
                                    <SpotlightCard key={i} title={p.title} category={p.category} />
                                ))}
                            </CinematicRow>

                            <div className="max-w-4xl px-8">
                                <h2 className="text-2xl font-bold text-white mb-8">Generated Experience</h2>
                                <Timeline items={data.experience || []} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
