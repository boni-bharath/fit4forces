import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MapPin, Play, Square } from "lucide-react";
import { toast } from "sonner";

type GeoPoint = {
  latitude: number;
  longitude: number;
};

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

const getDistanceInMeters = (from: GeoPoint, to: GeoPoint) => {
  const earthRadius = 6371000;
  const dLat = toRadians(to.latitude - from.latitude);
  const dLon = toRadians(to.longitude - from.longitude);
  const lat1 = toRadians(from.latitude);
  const lat2 = toRadians(to.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const GEO_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  maximumAge: 0,
  timeout: 20000,
};

const getLocationErrorMessage = (error: GeolocationPositionError) => {
  if (error.code === error.PERMISSION_DENIED) {
    return "Location was blocked. Click the lock icon in your browser address bar, set Location to Allow, then click Allow Location again.";
  }
  if (error.code === error.POSITION_UNAVAILABLE) {
    return "Location unavailable. Turn on GPS / Location Services on your device and try again.";
  }
  if (error.code === error.TIMEOUT) {
    return "Location request timed out. Move near a window or outdoors and try again.";
  }
  return "Could not get your location. Please try again.";
};

const RunTracker = () => {
  const [running, setRunning] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationDialogOpen, setLocationDialogOpen] = useState(false);
  const [dialogError, setDialogError] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [distance, setDistance] = useState(0);
  const [locationError, setLocationError] = useState("");
  const [results, setResults] = useState<{ time: number; dist: number; cal: number } | null>(null);
  const routeRef = useRef<GeoPoint[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const startTimeRef = useRef(0);

  const clearTracking = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
  }, []);

  const handlePositionUpdate = useCallback((position: GeolocationPosition) => {
    const nextPoint: GeoPoint = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };

    const previousPoints = routeRef.current;

    if (previousPoints.length === 0) {
      routeRef.current = [nextPoint];
      return;
    }

    const previousPoint = previousPoints[previousPoints.length - 1];
    const segmentDistance = getDistanceInMeters(previousPoint, nextPoint);
    const accuracy = position.coords.accuracy ?? 0;
    const movementThreshold = Math.max(accuracy, 5);

    if (segmentDistance < movementThreshold) {
      return;
    }

    routeRef.current = [...previousPoints, nextPoint];
    setDistance((currentDistance) => currentDistance + segmentDistance / 1000);
  }, []);

  const handleWatchError = useCallback(
    (error: GeolocationPositionError) => {
      clearTracking();
      setRunning(false);
      setLocating(false);

      const message = getLocationErrorMessage(error);
      setLocationError(message);
      toast.error(message);
    },
    [clearTracking],
  );

  const beginTracking = useCallback(
    (initialPosition: GeolocationPosition) => {
      clearTracking();
      setLocationError("");
      setDialogError("");
      setResults(null);
      setElapsed(0);
      setDistance(0);
      routeRef.current = [];
      handlePositionUpdate(initialPosition);
      setLocating(false);
      setRunning(true);

      startTimeRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setElapsed(Date.now() - startTimeRef.current);
      }, 100);

      watchIdRef.current = navigator.geolocation.watchPosition(
        handlePositionUpdate,
        handleWatchError,
        GEO_OPTIONS,
      );
    },
    [clearTracking, handlePositionUpdate, handleWatchError],
  );

  const openLocationDialog = useCallback(() => {
    if (!("geolocation" in navigator)) {
      toast.error("Geolocation is not supported on this device.");
      setLocationError("Geolocation is not supported on this device.");
      return;
    }

    if (!window.isSecureContext) {
      const message =
        "Location only works on https:// or http://localhost. Open http://localhost:8080 instead of an IP address.";
      setLocationError(message);
      toast.error(message);
      return;
    }

    setLocationError("");
    setDialogError("");
    setLocationDialogOpen(true);
  }, []);

  const requestLocationAccess = useCallback(() => {
    setDialogError("");
    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationDialogOpen(false);
        beginTracking(position);
        toast.success("Location enabled. Run tracking started.");
      },
      (error) => {
        setLocating(false);
        const message = getLocationErrorMessage(error);
        setDialogError(message);
        toast.error(message);
      },
      GEO_OPTIONS,
    );
  }, [beginTracking]);

  const stop = useCallback(() => {
    setRunning(false);
    clearTracking();
    setResults({
      time: elapsed,
      dist: distance,
      cal: Math.round(distance * 60),
    });
  }, [clearTracking, elapsed, distance]);

  useEffect(() => {
    return () => {
      clearTracking();
    };
  }, [clearTracking]);

  const formatTime = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    const centis = Math.floor((ms % 1000) / 10);
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(centis).padStart(2, "0")}`;
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Run Tracker</h2>

        <div className="bg-card border border-border rounded-xl p-8 text-center space-y-6">
          <div className="font-mono text-6xl md:text-7xl font-bold tracking-tighter">
            {formatTime(elapsed)}
          </div>
          <div className="font-mono text-2xl text-muted-foreground">
            {distance.toFixed(3)} km
          </div>

          {!running ? (
            <Button
              onClick={openLocationDialog}
              disabled={locating}
              className="h-16 w-full text-lg uppercase tracking-widest font-semibold animate-pulse-green"
            >
              <Play className="mr-2 h-5 w-5" /> Start Run
            </Button>
          ) : (
            <Button onClick={stop} variant="destructive" className="h-16 w-full text-lg uppercase tracking-widest font-semibold">
              <Square className="mr-2 h-5 w-5" /> Stop Run
            </Button>
          )}

          {locationError && (
            <p className="text-sm text-destructive font-medium">{locationError}</p>
          )}
        </div>
      </motion.div>

      <Dialog
        open={locationDialogOpen}
        onOpenChange={(open) => {
          setLocationDialogOpen(open);
          if (!open) {
            setLocating(false);
            setDialogError("");
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="text-center">Allow location access</DialogTitle>
            <DialogDescription className="text-center space-y-3 pt-2">
              <span className="block">
                Fit4Forces needs your location to track distance while you run.
              </span>
              <span className="block rounded-lg border border-border bg-secondary/40 p-3 text-left text-xs leading-relaxed">
                <strong className="text-foreground">Step 1:</strong> Click <strong className="text-foreground">Allow Location</strong> below.
                <br />
                <strong className="text-foreground">Step 2:</strong> When your browser popup appears, choose{" "}
                <strong className="text-foreground">Allow</strong> or <strong className="text-foreground">While using the site</strong>.
              </span>
            </DialogDescription>
          </DialogHeader>

          {dialogError && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {dialogError}
            </p>
          )}

          {locating && (
            <p className="text-center text-sm text-muted-foreground animate-pulse">
              Waiting for browser location permission...
            </p>
          )}

          <DialogFooter className="flex-col gap-2 sm:flex-col">
            <Button
              onClick={requestLocationAccess}
              disabled={locating}
              className="w-full h-12 text-base font-semibold"
            >
              <MapPin className="mr-2 h-4 w-4" />
              {locating ? "Waiting for permission..." : "Allow Location"}
            </Button>
            <Button
              variant="outline"
              disabled={locating}
              onClick={() => setLocationDialogOpen(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {results && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-xl p-6">
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Results</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="font-mono text-2xl font-bold">{formatTime(results.time)}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Time</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold">{results.dist.toFixed(2)}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">KM</div>
            </div>
            <div>
              <div className="font-mono text-2xl font-bold">{results.cal}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Calories</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default RunTracker;
