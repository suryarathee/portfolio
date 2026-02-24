import {
    SiPytorch, SiPython, SiReact, SiFirebase,
    SiDjango, SiDocker, SiNodedotjs, SiTypescript,
    SiGoogle, SiLangchain, SiPandas, SiScipy
} from "react-icons/si";
import { FaBrain, FaChartLine, FaRobot } from "react-icons/fa";

export const Projects = () => {
    const projects = [
        {
            title: "Fin-agents",
            description: "A 5+ agent system using Google ADK to analyze market trends, reducing manual research time by 90%. Built a GraphRAG system for financial texts improving context retrieval accuracy by 30% over standard vector search. Features a React/TypeScript frontend with live 1-second resolution stock charts via WebSockets for 50+ major stocks.",
            tech: [
                { name: "Django", icon: <SiDjango /> },
                { name: "Google ADK", icon: <SiGoogle /> },
                { name: "LangChain", icon: <SiLangchain /> },
                { name: "Docker", icon: <SiDocker /> },
                { name: "React", icon: <SiReact /> },
                { name: "TypeScript", icon: <SiTypescript /> },
            ],
            link: "https://github.com/suryarathee/Fin-agents",
            period: "Oct 2025 – Feb 2026"
        },
        {
            title: "AutoTrader",
            description: "A desktop trading terminal built with Python 3.13 and Tkinter, comprised of 45+ modular components. Engineered a multi-process architecture to handle real-time WebSocket data feeds for 50+ stocks simultaneously. Automated technical analysis using SciPy and Pandas, eliminating manual chart review for 100+ instruments daily.",
            tech: [
                { name: "Python", icon: <SiPython /> },
                { name: "Pandas", icon: <SiPandas /> },
                { name: "SciPy", icon: <SiScipy /> },
                { name: "Multiprocessing", icon: <FaChartLine /> },
            ],
            link: "https://github.com/suryarathee/AlgoLens",
            period: "Sep 2025 – Nov 2025"
        },
        {
            title: "Nano-GPT",
            description: "A Large Language Model based on Transformer architecture, trained on the OpenWebText dataset to achieve capabilities comparable to OpenAI's GPT-2 (124M parameters). Integrated CUDA support and FlashAttention to significantly reduce memory complexity during training.",
            tech: [
                { name: "PyTorch", icon: <SiPytorch /> },
                { name: "Python", icon: <SiPython /> },
                { name: "Transformers", icon: <FaBrain /> },
                { name: "CUDA", icon: <FaRobot /> },
            ],
            link: "https://github.com/suryarathee/GPT-124M-",
            period: "Jun 2024 – Jan 2025"
        },
        {
            title: "Hacktivity Space",
            description: "A centralized platform used by 1000+ students for hackathon team formation. Spearheaded secure Firebase authentication with role-based access for three distinct user types.",
            tech: [
                { name: "React", icon: <SiReact /> },
                { name: "Node.js", icon: <SiNodedotjs /> },
                { name: "Firebase", icon: <SiFirebase /> },
            ],
            link: "https://hacktivity-space.vercel.app/",
            period: "Dec 2024 – Jan 2025"
        }
    ];

    return (
        <section id="Projects" className="min-h-screen flex items-center justify-center py-20">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                    Featured Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <div key={index} className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold">
                                        <a href={project.link} className="hover:text-blue-400 transition-colors" target="_blank" rel="noreferrer">{project.title}</a>
                                    </h3>
                                    <span className="text-xs text-gray-500 ml-2 whitespace-nowrap">{project.period}</span>
                                </div>
                                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                            <div>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((t, key) => (
                                        <span key={key} className="bg-blue-800/20 text-blue-300 py-1 px-3 rounded-full text-sm hover:bg-blue-500/30 transition flex items-center gap-1.5 border border-blue-500/10">
                                            {t.icon}
                                            {t.name}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center">
                                    <a href={project.link} className="text-blue-400 hover:text-blue-300 transition-colors" target="_blank" rel="noreferrer">
                                        View Code/Project →
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
