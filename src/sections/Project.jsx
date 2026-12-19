import { myProjects } from "../constants";
import { useState, lazy, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls } from "@react-three/drei";
import CanvasLoader from "../components/CanvasLoader";
import WebGLGuard from "../components/WebGLGuard";

const DemoComputer = lazy(() => import("../components/DemoComputer"));

const projectCount = myProjects.length;
const Project = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const currentProject = myProjects[selectedProjectIndex];
  const handleNavigation = (direction) => {
    setSelectedProjectIndex((prevIndex) => {
      if (direction == "previous") {
        return prevIndex == 0 ? projectCount - 1 : prevIndex - 1;
      } else {
        return prevIndex == projectCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };
  return (
    <section className="c-space my-20">
      <p className="head-text">My Recent Projects</p>
      <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full">
        <div className="flex flex-col gap-5 justify-between">
          <div className="flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-black-200">
            <div className="absolute top-0 right-0">
              <img
                src={currentProject.spotlight}
                alt="spotlight"
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            <div
              className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg"
              style={currentProject.logoStyle}
            >
              <img
                src={currentProject.logo}
                alt="logo"
                className="w-10 h-10 shadow-sm"
              />
            </div>
            <div className="flex flex-col gap-5 text-[#AFB0B6] my-5">
              <p className="text-white text-2xl font-semibold animatedText">
                {currentProject.title}
              </p>
              <p className="animatedText">{currentProject.desc}</p>
              <p className="animatedText">{currentProject.subdesc}</p>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-5">
              <div className="flex items-center gap-3">
                {currentProject.tags.map((tag, index) => {
                  return (
                    <div key={index} className="tech-logo" title={tag.name}>
                      <img src={tag.path} alt={tag.name} />
                    </div>
                  );
                })}
              </div>
              <button
                className="flex items-center cursor-pointer gap-2 text-[#AFB0B6] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
                onClick={() =>
                  window.open(
                    currentProject.href,
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
                disabled={!currentProject.href}
              >
                <p>Check Live Site</p>
                <img
                  src="/porfolio-3d/assets/arrow-up.png"
                  className="w-3 h-3"
                  alt="arrow"
                />
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center mt-7 px-5">
            <button
              className="arrow-btn"
              onClick={() => handleNavigation("previous")}
            >
              <img
                src="/porfolio-3d/assets/left-arrow.png"
                alt="left arrow"
                className="w-4 h-4"
              />
            </button>
            <button
              className="arrow-btn"
              onClick={() => handleNavigation("next")}
            >
              <img
                src="/porfolio-3d/assets/right-arrow.png"
                alt="right arrow"
                className="w-4 h-4"
              />
            </button>
          </div>
        </div>
        <div className="border border-[#1C1C21] bg-[#0E0E10] rounded-lg h-96 md:h-full">
          <WebGLGuard
            fallback={
              <div className="relative h-full min-h-96">
                <video
                  key={currentProject.texture}
                  src={currentProject.texture}
                  aria-label={currentProject.title}
                  className="absolute inset-0 w-full h-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              </div>
            }
          >
            <Canvas dpr={[1, 2]}>
              <ambientLight intensity={Math.PI} />
              <directionalLight position={[10, 10, 5]} />
              <Center>
                <Suspense fallback={<CanvasLoader />}>
                  <group
                    scale={2}
                    position={[0, -3, 0]}
                    rotation={[0, -0.1, 0]}
                  >
                    <DemoComputer texture={currentProject.texture} />
                  </group>
                </Suspense>
              </Center>
              <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
            </Canvas>
          </WebGLGuard>
        </div>
      </div>
    </section>
  );
};

export default Project;
