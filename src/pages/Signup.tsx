import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { signup } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, ChevronRight, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

const GOALS = ["Army", "Navy", "Air Force", "SSC GD", "CISF", "CRPF", "BSF"];

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const toggleGoal = (g: string) =>
    setGoals((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));

  const handleSubmit = async () => {
    const trimmedName = name.trim();
    const trimmedPassword = password.trim();

    if (!trimmedName || !trimmedPassword) return toast.error("Name and password required");
    if (!age || !weight) return toast.error("Age and weight required");
    if (goals.length === 0) return toast.error("Select at least one goal");

    try {
      setSubmitting(true);
      await signup({
        name: trimmedName,
        password: trimmedPassword,
        age: Number(age),
        weight: Number(weight),
        height: height ? Number(height) : undefined,
        goals,
      });
      toast.success("Account created successfully.");
      navigate("/dashboard");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not create account";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card border border-border rounded-xl p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold">Enlistment</h1>
        </div>

        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-colors ${
                s <= step ? "bg-primary" : "bg-secondary"
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground text-xs uppercase tracking-widest">Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="bg-secondary border-border focus:border-primary focus:tactical-glow" />
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-xs uppercase tracking-widest">Password</Label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="bg-secondary border-border focus:border-primary" />
              </div>
              <Button onClick={() => name && password ? setStep(2) : toast.error("Fill all fields")} className="w-full h-12 uppercase tracking-widest font-semibold">
                Continue <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground text-xs uppercase tracking-widest">Age</Label>
                <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 20" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-xs uppercase tracking-widest">Weight (kg)</Label>
                <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 65" className="bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-xs uppercase tracking-widest">Height (cm, optional)</Label>
                <Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="e.g. 170" className="bg-secondary border-border" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 h-12 uppercase tracking-widest">
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={() => age && weight ? setStep(3) : toast.error("Fill required fields")} className="flex-1 h-12 uppercase tracking-widest font-semibold">
                  Continue <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <Label className="text-muted-foreground text-xs uppercase tracking-widest">Select Your Objectives</Label>
              <div className="grid grid-cols-2 gap-3">
                {GOALS.map((g) => (
                  <label
                    key={g}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      goals.includes(g) ? "border-primary bg-primary/10" : "border-border bg-secondary"
                    }`}
                  >
                    <Checkbox checked={goals.includes(g)} onCheckedChange={() => toggleGoal(g)} />
                    <span className="text-sm font-medium">{g}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 h-12 uppercase tracking-widest">
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={handleSubmit} disabled={submitting} className="flex-1 h-12 uppercase tracking-widest font-semibold">
                  Enlist Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already enlisted?{" "}
          <Link to="/login" className="text-primary hover:underline">Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
