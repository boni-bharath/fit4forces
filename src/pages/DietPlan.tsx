import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Droplets, Leaf, ShieldCheck } from "lucide-react";

interface Meal {
  time: string;
  meal: string;
  items: string;
}

const diets: Record<string, Meal[]> = {
  fitness: [
    { time: "6:00 AM", meal: "Pre-Workout", items: "1 banana, 5 soaked almonds, warm water with honey" },
    { time: "7:30 AM", meal: "Breakfast", items: "4 egg whites + 2 whole eggs, 2 multigrain roti, glass of milk" },
    { time: "10:30 AM", meal: "Mid-Morning", items: "Seasonal fruit (apple/papaya), handful of peanuts" },
    { time: "1:00 PM", meal: "Lunch", items: "2 roti, 1 bowl dal, chicken/paneer curry, salad, curd" },
    { time: "4:00 PM", meal: "Pre-Training", items: "Chana chaat, 1 glass buttermilk" },
    { time: "7:00 PM", meal: "Dinner", items: "2 roti, sabzi, 1 bowl dal, salad" },
    { time: "9:00 PM", meal: "Before Bed", items: "Glass of warm turmeric milk" },
  ],
  bodybuilding: [
    { time: "6:00 AM", meal: "Pre-Workout", items: "Oats with banana and peanut butter, black coffee" },
    { time: "8:00 AM", meal: "Post-Workout", items: "6 egg whites, 2 whole eggs, 2 roti, protein shake" },
    { time: "11:00 AM", meal: "Mid-Morning", items: "Paneer bhurji (200g), 2 bread slices" },
    { time: "1:30 PM", meal: "Lunch", items: "3 roti, rajma/chana, chicken breast 200g, rice, salad" },
    { time: "4:30 PM", meal: "Snack", items: "Sprouts salad, roasted chana, banana" },
    { time: "7:30 PM", meal: "Dinner", items: "Grilled chicken/fish, 2 roti, dal, vegetables" },
    { time: "9:30 PM", meal: "Before Bed", items: "Curd/cottage cheese (200g), 5 almonds" },
  ],
  weightloss: [
    { time: "6:30 AM", meal: "Morning", items: "Warm lemon water, 5 soaked almonds" },
    { time: "8:00 AM", meal: "Breakfast", items: "Dalia/oats porridge, 2 egg whites, green tea" },
    { time: "11:00 AM", meal: "Mid-Morning", items: "1 seasonal fruit, buttermilk" },
    { time: "1:00 PM", meal: "Lunch", items: "1 roti, sabzi, dal, big salad, curd" },
    { time: "4:00 PM", meal: "Snack", items: "Green tea, roasted makhana or fox nuts" },
    { time: "7:00 PM", meal: "Dinner", items: "Soup, grilled paneer/chicken, salad (no roti)" },
    { time: "9:00 PM", meal: "Before Bed", items: "Warm turmeric milk (no sugar)" },
  ],
};

const goalSummaries: Record<string, { title: string; note: string; badges: string[] }> = {
  fitness: {
    title: "Job Fitness Fuel Plan",
    note: "Balanced carbs + protein for performance in daily training and PET readiness.",
    badges: ["Performance", "Recovery", "Affordable"],
  },
  bodybuilding: {
    title: "Muscle Gain Fuel Plan",
    note: "Higher protein and frequent meals to support strength progression and recovery.",
    badges: ["High Protein", "Calorie Surplus", "Strength"],
  },
  weightloss: {
    title: "Fat-Loss Lean Plan",
    note: "Calorie-controlled meals with high satiety, enough protein, and lower sugar intake.",
    badges: ["Calorie Deficit", "Lean Protein", "Consistency"],
  },
};

const DietPlan = () => {
  const [tab, setTab] = useState("fitness");
  const activeSummary = goalSummaries[tab];

  return (
    <div className="max-w-4xl space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Diet Plan — The Mess Hall</h2>
        <p className="text-sm text-muted-foreground">Affordable Indian diet plans for your goal.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.04 }}
        className="grid gap-3 md:grid-cols-3"
      >
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Droplets className="h-4 w-4" />
            <p className="text-xs uppercase tracking-widest">Hydration</p>
          </div>
          <p className="text-sm text-muted-foreground">Target 3-4L water daily. Add ORS/salt-lemon on intense run days.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <ShieldCheck className="h-4 w-4" />
            <p className="text-xs uppercase tracking-widest">Defence Ready</p>
          </div>
          <p className="text-sm text-muted-foreground">Eat 60-90 min pre-workout and refuel within 45 min post-training.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Leaf className="h-4 w-4" />
            <p className="text-xs uppercase tracking-widest">Budget Tip</p>
          </div>
          <p className="text-sm text-muted-foreground">Use eggs, chana, dal, curd, peanuts, and paneer as low-cost protein anchors.</p>
        </div>
      </motion.div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="bg-card border border-border w-full justify-start overflow-x-auto">
          <TabsTrigger value="fitness">Job Fitness</TabsTrigger>
          <TabsTrigger value="bodybuilding">Body Building</TabsTrigger>
          <TabsTrigger value="weightloss">Weight Loss</TabsTrigger>
        </TabsList>

        {Object.entries(diets).map(([key, meals]) => (
          <TabsContent key={key} value={key}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="text-lg font-semibold mb-1">{activeSummary.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{activeSummary.note}</p>
                <div className="flex flex-wrap gap-2">
                  {activeSummary.badges.map((pill) => (
                    <Badge key={pill} variant="secondary" className="text-xs">
                      {pill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-3">
                {meals.map((m, i) => (
                  <div key={i} className="rounded-xl border border-border bg-card p-4 hover:border-primary/30 transition-colors">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="font-mono text-sm text-primary">{m.time}</span>
                      <Badge variant="outline" className="text-xs">{m.meal}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{m.items}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default DietPlan;
