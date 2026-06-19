import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Square, FileText, Download, CheckCircle, XCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { PAPERS_BY_CATEGORY, EXAM_BLUEPRINTS, CATEGORY_BLUEPRINT } from "@/data/exam-papers";
import { downloadExamPaper } from "@/lib/download-paper";

const standards: Record<string, { distance: number; time: number; label: string }> = {
  army: { distance: 1.6, time: 330, label: "Army — 1600m in 5:30" },
  navy: { distance: 1.6, time: 420, label: "Navy — 1600m in 7:00" },
  airforce: { distance: 1.6, time: 390, label: "Air Force — 1600m in 6:30" },
  sscgd: { distance: 5, time: 1440, label: "SSC GD — 5km in 24:00" },
};

const paperCategories = Object.keys(PAPERS_BY_CATEGORY);

const ExamPrep = () => {
  const [mode, setMode] = useState("army");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<"pass" | "fail" | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  const start = useCallback(() => {
    setRunning(true);
    setResult(null);
    setElapsed(0);
    startTimeRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      setElapsed(Date.now() - startTimeRef.current);
    }, 100);
  }, []);

  const stop = useCallback(() => {
    setRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    const seconds = elapsed / 1000;
    const standard = standards[mode];
    setResult(seconds <= standard.time ? "pass" : "fail");
  }, [elapsed, mode]);

  const formatTime = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const handleDownload = (paperId: string) => {
    const paper = Object.values(PAPERS_BY_CATEGORY)
      .flat()
      .find((p) => p.id === paperId);
    if (!paper) return;

    setDownloadingId(paperId);
    try {
      downloadExamPaper(paper);
      toast.success(`Downloaded PYQ: ${paper.title} — ${paper.examDate}`);
    } catch {
      toast.error("Download failed. Please try again.");
    } finally {
      window.setTimeout(() => setDownloadingId(null), 600);
    }
  };

  const getPaperLabel = (paper: (typeof PAPERS_BY_CATEGORY)[string][number]) => {
    const shift = paper.shift ? ` — ${paper.shift}` : "";
    return `${paper.title} (${paper.year}${shift})`;
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Exam Preparation — The Simulation</h2>
      </motion.div>

      <Tabs defaultValue="simulation">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="simulation">Physical Simulation</TabsTrigger>
          <TabsTrigger value="pyq">Previous Year Papers</TabsTrigger>
        </TabsList>

        <TabsContent value="simulation" className="space-y-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card border border-border rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Exam Mode</span>
              <Select value={mode} onValueChange={setMode}>
                <SelectTrigger className="w-60 bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(standards).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="text-center space-y-4">
              <div className="font-mono text-6xl font-bold tracking-tighter">{formatTime(elapsed)}</div>
              <p className="text-muted-foreground text-sm">
                Target: {standards[mode].distance}km in {formatTime(standards[mode].time * 1000)}
              </p>

              {!running ? (
                <Button onClick={start} className="h-14 w-full max-w-sm text-lg uppercase tracking-widest font-semibold">
                  <Play className="mr-2 h-5 w-5" /> Start Simulation
                </Button>
              ) : (
                <Button onClick={stop} variant="destructive" className="h-14 w-full max-w-sm text-lg uppercase tracking-widest font-semibold">
                  <Square className="mr-2 h-5 w-5" /> Complete Run
                </Button>
              )}
            </div>

            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`text-center p-8 rounded-xl border ${
                  result === "pass" ? "border-primary bg-primary/10" : "border-destructive bg-destructive/10"
                }`}
              >
                {result === "pass" ? (
                  <CheckCircle className="h-16 w-16 text-primary mx-auto mb-3" />
                ) : (
                  <XCircle className="h-16 w-16 text-destructive mx-auto mb-3" />
                )}
                <div className={`text-4xl font-bold uppercase tracking-widest ${
                  result === "pass" ? "text-primary" : "text-destructive"
                }`}>
                  {result === "pass" ? "PASS" : "FAIL"}
                </div>
                <p className="text-muted-foreground mt-2">
                  Your time: {formatTime(elapsed)} | Cutoff: {formatTime(standards[mode].time * 1000)}
                </p>
              </motion.div>
            )}
          </motion.div>
        </TabsContent>

        <TabsContent value="pyq" className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest">Which previous year papers you need</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Each download is a <strong>full paper</strong> (50–100 questions) with all subjects for that exam —
              Reasoning, GK, Maths, Physics, Science, English, etc. as per the real CBT/CEE pattern. Not a sample of 5 questions.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(CATEGORY_BLUEPRINT).map(([cat, blueprintId]) => {
                const bp = EXAM_BLUEPRINTS[blueprintId];
                if (!bp) return null;
                return (
                  <div key={cat} className="rounded-lg border border-border p-3 text-sm">
                    <p className="font-medium text-foreground">{cat}</p>
                    <p className="text-xs text-muted-foreground mt-1">{bp.examName}</p>
                    <p className="text-xs mt-2">
                      <strong>{bp.totalQuestions} Q</strong> · {bp.durationMinutes} min · {bp.totalMarks} marks
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Subjects: {bp.subjects.join(", ")}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Download <strong>year-wise previous year papers</strong> below. Open file → Print → Save as PDF.
          </p>
          {paperCategories.map((category) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest">{category}</h3>
                <span className="text-xs text-muted-foreground">{PAPERS_BY_CATEGORY[category].length} papers</span>
              </div>
              <div className="divide-y divide-border">
                {PAPERS_BY_CATEGORY[category].map((paper) => (
                  <div
                    key={paper.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <FileText className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium">{getPaperLabel(paper)}</span>
                          <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                            {paper.year}
                          </Badge>
                          {paper.shift && (
                            <Badge variant="outline" className="text-[10px]">
                              {paper.shift}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {paper.examDate} · <strong>{paper.totalQuestions} questions</strong> · {paper.durationMinutes} min ·{" "}
                          {paper.subjects.slice(0, 3).join(", ")}
                          {paper.subjects.length > 3 ? "…" : ""}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="shrink-0 text-accent border-accent/30 hover:bg-accent/10"
                      disabled={downloadingId === paper.id}
                      onClick={() => handleDownload(paper.id)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      {downloadingId === paper.id ? "Downloading…" : "Download"}
                    </Button>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ExamPrep;
