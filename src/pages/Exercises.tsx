import { motion } from "framer-motion";
import { Dumbbell, Wind, Flame } from "lucide-react";

type ExerciseStep = {
  label: string;
  image: string;
  caption: string;
};

type Exercise = {
  name: string;
  duration: string;
  steps: string[];
  visualSteps: ExerciseStep[];
};

type Category = {
  title: string;
  icon: typeof Flame;
  exercises: Exercise[];
};

const categories: Category[] = [
  {
    title: "Warm-Up",
    icon: Flame,
    exercises: [
      {
        name: "Jumping Jacks",
        duration: "30 seconds",
        steps: ["Stand upright with feet together", "Jump while spreading your legs outward", "Raise both arms overhead", "Return to the starting position and repeat"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Star_Jump/0.jpg",
            caption: "Start tall with feet together",
          },
          {
            label: "Step 2",
            image: "/exercises/Star_Jump/1.jpg",
            caption: "Jump out and raise arms",
          },
          {
            label: "Step 3",
            image: "/exercises/Star_Jump/0.jpg",
            caption: "Return and repeat smoothly",
          },
        ],
      },
      {
        name: "High Knees",
        duration: "60 seconds",
        steps: ["Stand tall with your core engaged", "Run in place and lift each knee to waist height", "Pump your arms naturally", "Keep a quick and steady rhythm"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Fast_Skipping/0.jpg",
            caption: "Begin upright and balanced",
          },
          {
            label: "Step 2",
            image: "/exercises/Fast_Skipping/1.jpg",
            caption: "Drive one knee upward",
          },
          {
            label: "Step 3",
            image: "/exercises/Fast_Skipping/0.jpg",
            caption: "Alternate quickly with arm pump",
          },
        ],
      },
      {
        name: "Arm Circles",
        duration: "30 seconds each direction",
        steps: ["Extend both arms straight out to your sides", "Make small forward circles", "Gradually increase the circle size", "Reverse direction and repeat"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Arm_Circles/0.jpg",
            caption: "Lift both arms to shoulder height",
          },
          {
            label: "Step 2",
            image: "/exercises/Arm_Circles/1.jpg",
            caption: "Rotate forward in small circles",
          },
          {
            label: "Step 3",
            image: "/exercises/Arm_Circles/0.jpg",
            caption: "Reverse the circle direction",
          },
        ],
      },
    ],
  },
  {
    title: "Strength Training",
    icon: Dumbbell,
    exercises: [
      {
        name: "Push-Ups",
        duration: "3 sets of 20 reps",
        steps: ["Start in a strong plank position", "Lower your chest toward the floor", "Keep elbows at a comfortable angle", "Push back up until arms are straight"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Pushups/0.jpg",
            caption: "Set a straight plank position",
          },
          {
            label: "Step 2",
            image: "/exercises/Pushups/1.jpg",
            caption: "Lower chest toward the floor",
          },
          {
            label: "Step 3",
            image: "/exercises/Pushups/0.jpg",
            caption: "Press back up with control",
          },
        ],
      },
      {
        name: "Squats",
        duration: "3 sets of 25 reps",
        steps: ["Stand with feet shoulder-width apart", "Push hips back and bend your knees", "Keep your chest lifted", "Drive through your heels to stand up"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Bodyweight_Squat/0.jpg",
            caption: "Stand with feet shoulder-width apart",
          },
          {
            label: "Step 2",
            image: "/exercises/Bodyweight_Squat/1.jpg",
            caption: "Lower hips and keep chest up",
          },
          {
            label: "Step 3",
            image: "/exercises/Bodyweight_Squat/0.jpg",
            caption: "Stand back up through the heels",
          },
        ],
      },
      {
        name: "Plank Hold",
        duration: "60 seconds x 3",
        steps: ["Place forearms on the floor", "Extend your legs behind you", "Keep your body in one straight line", "Brace your core and hold steadily"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Plank/0.jpg",
            caption: "Set forearms firmly on the ground",
          },
          {
            label: "Step 2",
            image: "/exercises/Plank/1.jpg",
            caption: "Extend legs to a straight line",
          },
          {
            label: "Step 3",
            image: "/exercises/Plank/0.jpg",
            caption: "Hold the core tight and steady",
          },
        ],
      },
      {
        name: "Pull-Ups",
        duration: "3 sets of 10 reps",
        steps: ["Grip the bar slightly wider than shoulder-width", "Hang with arms fully extended", "Pull until your chin clears the bar", "Lower yourself slowly with control"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Pullups/0.jpg",
            caption: "Grip the bar and hang fully",
          },
          {
            label: "Step 2",
            image: "/exercises/Pullups/1.jpg",
            caption: "Pull chest and chin upward",
          },
          {
            label: "Step 3",
            image: "/exercises/Pullups/0.jpg",
            caption: "Lower back down with control",
          },
        ],
      },
    ],
  },
  {
    title: "Cool-Down",
    icon: Wind,
    exercises: [
      {
        name: "Hamstring Stretch",
        duration: "30 seconds x 3",
        steps: ["Sit with both legs extended in front", "Keep your back long", "Reach toward your toes gently", "Hold the stretch without bouncing"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Hamstring_Stretch/0.jpg",
            caption: "Sit with legs straight ahead",
          },
          {
            label: "Step 2",
            image: "/exercises/Hamstring_Stretch/1.jpg",
            caption: "Lean forward from the hips",
          },
          {
            label: "Step 3",
            image: "/exercises/Hamstring_Stretch/0.jpg",
            caption: "Hold the stretch gently",
          },
        ],
      },
      {
        name: "Quad Stretch",
        duration: "30 seconds each side",
        steps: ["Stand tall and balance on one leg", "Pull the opposite foot toward your glute", "Keep knees close together", "Switch sides after holding the stretch"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Quad_Stretch/0.jpg",
            caption: "Stand tall and balance first",
          },
          {
            label: "Step 2",
            image: "/exercises/Quad_Stretch/1.jpg",
            caption: "Pull one foot toward the glute",
          },
          {
            label: "Step 3",
            image: "/exercises/Quad_Stretch/0.jpg",
            caption: "Hold, then switch to the other side",
          },
        ],
      },
      {
        name: "Deep Breathing",
        duration: "10 breathing rounds",
        steps: ["Sit or stand in a relaxed position", "Inhale slowly through your nose for 4 seconds", "Hold your breath for 4 seconds", "Exhale gently for 4 seconds and repeat"],
        visualSteps: [
          {
            label: "Step 1",
            image: "/exercises/Childs_Pose/0.jpg",
            caption: "Settle into a relaxed position",
          },
          {
            label: "Step 2",
            image: "/exercises/Childs_Pose/1.jpg",
            caption: "Inhale deeply and pause briefly",
          },
          {
            label: "Step 3",
            image: "/exercises/Childs_Pose/0.jpg",
            caption: "Exhale slowly and fully",
          },
        ],
      },
    ],
  },
];

const Exercises = () => (
  <div className="space-y-8">
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Exercises & Strength Training</h2>
      <p className="text-muted-foreground text-sm">Build strength. Prevent injury. Dominate the physical test.</p>
    </motion.div>

    {categories.map((cat, ci) => (
      <motion.div key={cat.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.05 }}>
        <div className="flex items-center gap-2 mb-4">
          <cat.icon className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">{cat.title}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {cat.exercises.map((ex, index) => (
            <motion.div
              key={ex.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.08 + index * 0.04 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40"
            >
              <div className="space-y-4 p-5">
                <div className="space-y-1">
                  <h4 className="font-semibold text-lg">{ex.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-primary">{ex.duration}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ex.visualSteps.map((step) => (
                    <div key={step.label} className="overflow-hidden rounded-lg border border-border bg-secondary/30">
                      <img
                        src={step.image}
                        alt={`${ex.name} ${step.label}`}
                        loading="lazy"
                        className="h-28 w-full object-contain bg-white"
                      />
                      <div className="space-y-1 p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">{step.label}</p>
                        <p className="text-xs text-muted-foreground">{step.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <ol className="space-y-2">
                  {ex.steps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    ))}
  </div>
);

export default Exercises;
