"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { AudioVisualizer } from "@/components/agent/AudioVisualizer";

export default function AgentPage() {
    const [isListening, setIsListening] = useState(false);
    const [agentState, setAgentState] = useState<"idle" | "listening" | "thinking" | "speaking">("idle");
    const [transcript, setTranscript] = useState("");
    const [response, setResponse] = useState("Hello, I am Kumar's AI Assistant. Ask me anything about his work.");

    // Web Speech API Refs
    const [recognition, setRecognition] = useState<any>(null);

    useEffect(() => {
        if (typeof window !== "undefined" && (window as any).webkitSpeechRecognition) {
            const rec = new (window as any).webkitSpeechRecognition();
            rec.continuous = false;
            rec.interimResults = false;
            rec.lang = "en-US";

            rec.onstart = () => {
                setIsListening(true);
                setAgentState("listening");
                setTranscript("Listening...");
            };

            rec.onresult = async (event: any) => {
                const text = event.results[0][0].transcript;
                setTranscript(`"${text}"`);
                setAgentState("thinking");
                await handleAgentResponse(text);
            };

            rec.onerror = (event: any) => {
                console.error("Speech error:", event.error);
                setIsListening(false);
                setAgentState("idle");
                setTranscript("Error listening. Please try again.");
            };

            rec.onend = () => {
                setIsListening(false);
            };

            setRecognition(rec);
        } else {
            setResponse("Browser not supported. Please use Chrome.");
        }
    }, []);

    const handleAgentResponse = async (userText: string) => {
        try {
            // Fetch context (In a real app, this would be passed or stored differently)
            // For now, we'll try to fetch the parsed data from the session or just pass a placeholder.
            // Since we are client-side, we might not have the full parsed data handy if the user refreshed.
            // We will fetch a "demo" context if none exists or just send the message.

            const res = await fetch("/api/agent-chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: userText,
                    context: { bio: "Demo User Context" } // TODO: Hook up real context
                })
            });

            const data = await res.json();
            const reply = data.response || "I didn't quite catch that.";

            setResponse(reply);
            speak(reply);

        } catch (e) {
            setAgentState("idle");
            setResponse("Sorry, I had trouble processing that.");
        }
    };

    const speak = (text: string) => {
        setAgentState("speaking");
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setAgentState("idle");
        window.speechSynthesis.speak(utterance);
    };

    const toggleListening = () => {
        if (!recognition) return;

        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden relative flex flex-col items-center justify-center">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black z-0" />

            {/* Header */}
            <div className="absolute top-8 left-8 z-10">
                <Link href="/" className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                    <span>Back to Portfolio</span>
                </Link>
            </div>

            <div className="z-10 w-full max-w-2xl px-6 flex flex-col items-center space-y-12 text-center">

                {/* Agent Visualizer */}
                <div className="relative">
                    <AudioVisualizer state={agentState} />
                </div>

                {/* Text Area */}
                <div className="space-y-4 min-h-[120px]">
                    <motion.h2
                        key={response}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl md:text-3xl font-light leading-relaxed text-indigo-100"
                    >
                        "{response}"
                    </motion.h2>

                    {transcript && (
                        <p className="text-zinc-500 text-sm animate-pulse">{transcript}</p>
                    )}
                </div>

                {/* Controls */}
                <button
                    onClick={toggleListening}
                    className={`
            p-6 rounded-full transition-all duration-300 transform hover:scale-110
            ${isListening
                            ? "bg-red-500/20 text-red-500 border-2 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)]"
                            : "bg-white/10 text-white border-2 border-white/20 hover:bg-white/20 hover:border-white/50"
                        }
          `}
                >
                    {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                </button>

                <p className="text-zinc-600 text-sm">
                    {isListening ? "Tap to Stop" : "Tap microphone to speak"}
                </p>

            </div>
        </div>
    );
}
