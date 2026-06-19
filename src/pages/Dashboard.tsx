import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getCurrentUser, type User } from "@/lib/auth";
import { Link } from "react-router-dom";
import { Timer, Dumbbell, MessageCircle, Apple, GraduationCap } from "lucide-react";

const QUOTES = [
  "The more you sweat in training, the less you bleed in combat.",
  "Discipline is the bridge between goals and accomplishment.",
  "A warrior's strength is not just physical — it is the will to never give up.",
  "Train hard, fight easy.",
  "Victory belongs to the most persevering.",
];

const sections = [
  { title: "Run Tracker", desc: "Track time, distance & calories", icon: Timer, url: "/dashboard/run", color: "text-primary" },
  { title: "Exercises", desc: "Strength & conditioning drills", icon: Dumbbell, url: "/dashboard/exercises", color: "text-accent" },
  { title: "Guidance", desc: "Expert advice & chatbot", icon: MessageCircle, url: "/dashboard/guidance", color: "text-primary" },
  { title: "Diet Plan", desc: "Fuel for the mission", icon: Apple, url: "/dashboard/diet", color: "text-accent" },
  { title: "Exam Prep", desc: "Simulations & question papers", icon: GraduationCap, url: "/dashboard/exam", color: "text-primary" },
];

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const u = await getCurrentUser();
        if (!cancelled) setUser(u);
      } catch {
        if (!cancelled) setUser(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome, {user?.name || "Recruit"}</h1>
        <p className="text-muted-foreground text-sm md:text-base">Your objectives: {user?.goals?.join(", ") || "—"}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-xl p-6 md:p-8"
      >
        <p className="text-xl md:text-2xl font-serif italic text-muted-foreground leading-relaxed">"{quote}"</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sections.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * (i + 1) }}
          >
            <Link to={s.url} className="block bg-card border border-border rounded-xl p-6 md:p-7 min-h-[132px] hover:border-muted transition-colors group">
              <div className="flex items-center gap-3 mb-3">
                <s.icon className={`h-5 w-5 ${s.color}`} />
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                  {s.title}
                </h3>
              </div>
              <p className="text-lg font-semibold">{s.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
