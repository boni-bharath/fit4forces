import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, ChevronRight, Target, Dumbbell, Brain, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
{ icon: Target, title: "Run Tracker", desc: "Track your 1600m and 5km times with precision" },
{ icon: Dumbbell, title: "Strength Training", desc: "Exercise programs designed for defence physicals" },
{ icon: Brain, title: "Exam Prep", desc: "Simulate physical tests and study previous papers" },
{ icon: Apple, title: "Diet Plans", desc: "Affordable Indian diet plans for peak performance" },
];

const Index = () => (

  <div className="w-full min-h-screen bg-background">

```
{/* Navbar */}
<nav className="w-full border-b border-border px-6 py-4 flex items-center justify-between">
  <div className="flex items-center gap-2">
    <Shield className="h-6 w-6 text-primary" />
    <span className="font-bold text-lg">Fit4Forces</span>
  </div>
  <div className="flex gap-2">
    <Button variant="ghost" asChild><Link to="/login">Login</Link></Button>
    <Button asChild><Link to="/signup">Enlist Now</Link></Button>
  </div>
</nav>

{/* Hero Section */}
<section className="w-full px-6 py-20 md:py-32 text-center">
  <div className="max-w-7xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
        Ready for the <span className="text-primary">Front Line</span>
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
        Precision training for India's defence aspirants. Track, train, and clear the cutoff.
      </p>
      <div className="flex gap-3 justify-center">
        <Button size="lg" asChild className="h-14 px-8 text-lg uppercase tracking-widest font-semibold">
          <Link to="/signup">
            Begin Training <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </motion.div>
  </div>
</section>

{/* Features Section */}
<section className="w-full px-6 pb-20">
  <div className="max-w-xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.05 }}
          className="bg-card border border-border rounded-xl p-6 hover:border-muted transition-colors group"
        >
          <div className="flex items-center gap-3 mb-3">
            <f.icon className="h-5 w-5 text-primary" />
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
              {f.title}
            </h3>
          </div>
          <p className="text-foreground">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>

{/* Footer */}
<footer className="w-full border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
  Fit4Forces — Built for India's future defenders.
</footer>
```

  </div>
);

export default Index;


///export default Index;
