import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Web3Provider } from "./contexts/Web3Context";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, Suspense } from "react";
import IntroSequence from "./components/IntroSequence";
import Index from "./pages/Index";
import {
  LazyVerify,
  LazyProtect,
  LazyRecover,
  LazyDocs,
  CyberLoading,
} from "./components/LazyComponents";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    // Set dark mode by default for cyber theme
    document.documentElement.classList.add("dark");

    // Check if user has seen intro before
    const hasSeenIntro = localStorage.getItem("humanseal-intro-seen");
    if (hasSeenIntro) {
      setShowIntro(false);
      setIntroComplete(true);
    }
  }, []);

  const handleIntroComplete = () => {
    localStorage.setItem("humanseal-intro-seen", "true");
    setShowIntro(false);
    setIntroComplete(true);
  };

  if (showIntro) {
    return <IntroSequence onComplete={handleIntroComplete} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Web3Provider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div
              className={`min-h-screen ${introComplete ? "animate-fade-in" : ""}`}
            >
              <Suspense fallback={<CyberLoading />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/verify" element={<LazyVerify />} />
                  <Route path="/protect" element={<LazyProtect />} />
                  <Route path="/recover" element={<LazyRecover />} />
                  <Route path="/docs" element={<LazyDocs />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </Web3Provider>
    </QueryClientProvider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
