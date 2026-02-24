import { RevealOnScroll } from "../RevealOnScroll";
import {
    SiCplusplus, SiPython, SiJavascript, SiOracle,
    SiPytorch, SiTensorflow, SiFastapi, SiReact, SiDjango, SiDocker,
    SiNodedotjs, SiMongodb, SiRedis, SiFirebase, SiGoogle,
    SiLangchain, SiPandas, SiScipy, SiApachehadoop, SiApachespark,
    SiKeras, SiTypescript
} from "react-icons/si";
import { FaJava, FaBrain, FaChartLine, FaDatabase, FaPlug } from "react-icons/fa";
import { SiScikitlearn } from "react-icons/si";

export const About = () => {
    const languages = [
        { name: "Python", icon: <SiPython /> },
        { name: "C/C++", icon: <SiCplusplus /> },
        { name: "Java", icon: <FaJava /> },
        { name: "JavaScript", icon: <SiJavascript /> },
    ];

    const technologiesFrameworks = [
        { name: "Node.js", icon: <SiNodedotjs /> },
        { name: "Django", icon: <SiDjango /> },
        { name: "React", icon: <SiReact /> },
        { name: "Docker", icon: <SiDocker /> },
        { name: "Hadoop", icon: <SiApachehadoop /> },
        { name: "PySpark", icon: <SiApachespark /> },
        { name: "FastAPI", icon: <SiFastapi /> },
        { name: "GCP", icon: <SiGoogle /> },
    ];

    const databases = [
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "Neo4j", icon: <FaDatabase /> },
        { name: "PL/SQL", icon: <SiOracle /> },
        { name: "Firebase", icon: <SiFirebase /> },
        { name: "Redis", icon: <SiRedis /> },
    ];

    const aiSkills = [
        { name: "PyTorch", icon: <SiPytorch /> },
        { name: "TensorFlow", icon: <SiTensorflow /> },
        { name: "scikit-learn", icon: <SiScikitlearn /> },
        { name: "Hugging Face", icon: <FaBrain /> },
        { name: "Keras", icon: <SiKeras /> },
        { name: "Google ADK", icon: <SiGoogle /> },
        { name: "LangChain", icon: <SiLangchain /> },
    ];

    const librariesTools = [
        { name: "WebSockets", icon: <FaPlug /> },
        { name: "Pandas", icon: <SiPandas /> },
        { name: "SciPy", icon: <SiScipy /> },
        { name: "TypeScript", icon: <SiTypescript /> },
        { name: "GitHub", icon: <FaChartLine /> },
    ];

    const skillCategories = [
        { title: "Programming Languages", items: languages },
        { title: "Technologies / Frameworks", items: technologiesFrameworks },
        { title: "Databases", items: databases },
        { title: "AI & ML", items: aiSkills },
        { title: "Libraries & Tools", items: librariesTools },
    ];

    return (
        <section id="About" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
                <div className="max-w-3xl mx-auto px-4 ">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                        About Me
                    </h2>
                    <div className=" rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all ">
                        <p className="text-gray-300 mb-6">
                            Computer Engineering undergrad at TIET, India (CGPA: 8.32). Passionate about Machine Learning and Finance, I specialize in AI systems, trading automation, and full-stack development. I love building and tinkering with Neural Networks and multi-agent AI systems. Fueled by innovation, dedicated to providing solutions to real-life problems.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        {skillCategories.map((category, idx) => (
                            <div key={idx} className="rounded-xl p-6 hover:translate-y-1 transition-all">
                                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.items.map((tech, key) => (
                                        <span key={key} className="bg-blue-800/20 text-blue-300 py-1.5 px-3 rounded-full text-sm hover:bg-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition flex items-center gap-2 border border-blue-500/10">
                                            {tech.icon}
                                            {tech.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 mt-8">
                        <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Education</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>
                                    <strong>B.E. in Computer Engineering</strong> — Thapar Institute of Engineering and Technology (2022–Present) · CGPA <strong>8.32</strong>
                                </li>
                                <li>
                                    <strong>CBSE Class XII</strong> — Little Angels School, Sonipat · <strong>96.4%</strong> (2022)
                                </li>
                                <li>
                                    Relevant Coursework: Data Science, Machine Learning, Deep Learning, Data Structures and Algorithms, DBMS, Operating Systems, Computer Networks, Corporate Finance.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};
