import { useState, useEffect } from "react";
import { WelcomeAnimation } from "./components/WelcomeAnimation";
import { StudioScene } from "./components/StudioScene";
import { ProjectsView } from "./components/ProjectsView";
import { AboutView } from "./components/AboutView";
import { ContactView } from "./components/ContactView";
import { BlogView } from "./components/BlogView";
import { SideQuestsView } from "./components/SideQuestsView";
import { TechLabView } from "./components/TechLabView";
import { PixelCursor } from "./components/PixelCursor";
import { Toaster } from "sonner@2.0.3";

type Scene =
  | "welcome"
  | "studio"
  | "projects"
  | "about"
  | "contact"
  | "blog"
  | "sidequests"
  | "techlab";

export default function App() {
  const [currentScene, setCurrentScene] =
    useState<Scene>("welcome");
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // After welcome animation, transition to studio
    if (currentScene === "welcome") {
      const timer = setTimeout(() => {
        handleSceneChange("studio");
      }, 5000); // 5 seconds for welcome animation
      return () => clearTimeout(timer);
    }
  }, [currentScene]);

  const handleSceneChange = (scene: Scene) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScene(scene);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0d0d1a]">
      <PixelCursor />
      <Toaster 
        position="top-right" 
        richColors 
        theme="dark"
      />

      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {currentScene === "welcome" && <WelcomeAnimation />}
        {currentScene === "studio" && (
          <StudioScene onNavigate={handleSceneChange} />
        )}
        {currentScene === "projects" && (
          <ProjectsView
            onBack={() => handleSceneChange("studio")}
          />
        )}
        {currentScene === "about" && (
          <AboutView
            onBack={() => handleSceneChange("studio")}
          />
        )}
        {currentScene === "contact" && (
          <ContactView
            onBack={() => handleSceneChange("studio")}
          />
        )}
        {currentScene === "blog" && (
          <BlogView
            onBack={() => handleSceneChange("studio")}
          />
        )}
        {currentScene === "sidequests" && (
          <SideQuestsView
            onBack={() => handleSceneChange("studio")}
          />
        )}
        {currentScene === "techlab" && (
          <TechLabView
            onBack={() => handleSceneChange("studio")}
          />
        )}
      </div>
    </div>
  );
}