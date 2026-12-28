import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  PITCH_SLIDES_META,
  VERIFIED_SNAPSHOT_METRICS,
  fetchLivePitchMetrics,
} from "./pitchData";
import type { PitchMetrics } from "./types";
import { PitchControls } from "./PitchControls";
import { PitchSpeakerNotes } from "./PitchSpeakerNotes";
import { PitchOverviewGrid } from "./PitchOverviewGrid";
import { EXEC_EASE, ScreenshotLightbox } from "./PitchEffects";
import { SlideChallenge, SlideHero, SlideSolution } from "./slides/SlidesIntro";
import {
  SlideDemoDashboard,
  SlideDemoPronafA2,
  SlideTraction,
} from "./slides/SlidesTraction";
import {
  SlideDocumentation,
  SlideEcosystem,
  SlideRoadmap,
  SlideScaleSimulator,
} from "./slides/SlidesScale";

const PITCH_DURATION_SECONDS = 5 * 60; // 05:00 executive pitch

export default function ApresentacaoBnbPage() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [metrics, setMetrics] = useState<PitchMetrics>(VERIFIED_SNAPSHOT_METRICS);
  const [showNotes, setShowNotes] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomImage, setZoomImage] = useState<{
    src: string;
    title: string;
    caption?: string;
  } | null>(null);

  const [remainingSeconds, setRemainingSeconds] = useState(PITCH_DURATION_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  const totalSlides = PITCH_SLIDES_META.length;
  const activeSlide = PITCH_SLIDES_META[currentIndex];

  // Fetch real live aggregated metrics from Supabase (zero PII!)
  useEffect(() => {
    let mounted = true;
    fetchLivePitchMetrics().then((live) => {
      if (mounted) setMetrics(live);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Countdown timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Keep fullscreen state synced
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides]
  );

  const handleNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const handlePrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Browser rejected fullscreen request silently
    }
  }, []);

  const handleExit = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    navigate("/");
  }, [navigate]);

  // Keyboard presenter shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      if (e.key === "Escape") {
        if (zoomImage) setZoomImage(null);
        else if (showOverview) setShowOverview(false);
        else if (showNotes) setShowNotes(false);
        return;
      }

      if (zoomImage || showOverview) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === "o" || e.key.toLowerCase() === "g") {
        e.preventDefault();
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, handleToggleFullscreen, showNotes, showOverview, zoomImage]);

  const renderSlide = () => {
    switch (activeSlide.id) {
      case "abertura":
        return (
          <SlideHero
            metrics={metrics}
            onNext={handleNext}
            onStartTimer={() => setTimerRunning(true)}
          />
        );
      case "desafio":
        return <SlideChallenge />;
      case "solucao":
        return <SlideSolution />;
      case "tracao":
        return <SlideTraction metrics={metrics} />;
      case "demo-dashboard":
        return <SlideDemoDashboard onZoom={setZoomImage} />;
      case "demo-pronaf-a2":
        return <SlideDemoPronafA2 metrics={metrics} onZoom={setZoomImage} />;
      case "demo-documentacao":
        return <SlideDocumentation metrics={metrics} onZoom={setZoomImage} />;
      case "ecossistema":
        return <SlideEcosystem metrics={metrics} />;
      case "impacto-escala":
        return <SlideScaleSimulator metrics={metrics} />;
      case "proximos-passos":
        return <SlideRoadmap onExit={handleExit} />;
      default:
        return (
          <SlideHero
            metrics={metrics}
            onNext={handleNext}
            onStartTimer={() => setTimerRunning(true)}
          />
        );
    }
  };

  const isDarkSlide = activeSlide.id === "abertura" || activeSlide.id === "proximos-passos";

  return (
    <div
      className={`relative h-screen w-screen overflow-hidden select-none transition-colors duration-300 ${
        isDarkSlide ? "bg-[#7E112D] text-white" : "bg-white text-[#2B2B2B]"
      }`}
    >
      {/* Main animated slide stage */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={activeSlide.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -20 }}
          transition={{ duration: 0.3, ease: EXEC_EASE }}
          className="h-full w-full overflow-y-auto pt-12 pb-16"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>

      {/* Presenter Dock & Controls */}
      <PitchControls
        currentIndex={currentIndex}
        totalSlides={totalSlides}
        isDarkSlide={isDarkSlide}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoTo={goTo}
        showNotes={showNotes}
        onToggleNotes={() => setShowNotes((v) => !v)}
        showOverview={showOverview}
        onToggleOverview={() => setShowOverview((v) => !v)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        remainingSeconds={remainingSeconds}
        timerRunning={timerRunning}
        onToggleTimer={() => setTimerRunning((v) => !v)}
        onResetTimer={() => {
          setTimerRunning(false);
          setRemainingSeconds(PITCH_DURATION_SECONDS);
        }}
        dataSource={metrics.source}
        onExit={handleExit}
      />

      {/* Speaker Notes Drawer (toggle with N) */}
      <PitchSpeakerNotes
        open={showNotes}
        slide={activeSlide}
        onClose={() => setShowNotes(false)}
      />

      {/* Slide Overview Grid (toggle with O/G) */}
      <PitchOverviewGrid
        open={showOverview}
        slides={PITCH_SLIDES_META}
        currentIndex={currentIndex}
        onSelect={goTo}
        onClose={() => setShowOverview(false)}
      />

      {/* Lightbox for zooming real platform screenshots */}
      <ScreenshotLightbox image={zoomImage} onClose={() => setZoomImage(null)} />
    </div>
  );
}
