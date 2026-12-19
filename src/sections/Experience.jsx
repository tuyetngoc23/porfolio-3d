import { Canvas } from "@react-three/fiber";
import { workExperiences } from "../constants";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useState, lazy } from "react";
import CanvasLoader from "../components/CanvasLoader";
import WebGLGuard from "../components/WebGLGuard";

const Developer = lazy(() => import("../components/Developer"));

const Experience = () => {
  const [animationName, setAnimationName] = useState("idle");
  return (
    <section id="work" className="c-space my-20">
      <div className="w-full text-[#62646C]">
        <h3 className="head-text">My Work Experience</h3>
        <div className="work-container">
          <div className="work-canvas">
            <WebGLGuard
              fallback={
                <div className="relative h-full min-h-96">
                  <img
                    src="/porfolio-3d/assets/fallback/developer.webp"
                    alt=""
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                </div>
              }
            >
              <Canvas dpr={[1, 2]}>
                <ambientLight intensity={3} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                <directionalLight position={[10, 10, 10]} intensity={1} />
                <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />
                <Suspense fallback={<CanvasLoader />}>
                  <Developer
                    position-y={-3}
                    scale={3}
                    animationName={animationName}
                  />
                </Suspense>
              </Canvas>
            </WebGLGuard>
          </div>
          <div className="work-content">
            <div className="sm:py-10 py-5 sm:px-5 px-2.5">
              {workExperiences.map(
                ({ name, pos, duration, title, animation, id, icon }) => {
                  return (
                    <div
                      key={id}
                      className="work-content_container group"
                      onClick={() => {
                        setAnimationName(animation.toLowerCase());
                      }}
                      onPointerOver={() =>
                        setAnimationName(animation.toLowerCase())
                      }
                      onPointerOut={() => setAnimationName("idle")}
                    >
                      <div className="flex flex-col h-full justify-start items-center py-2">
                        <div className="work-content_logo">
                          <img
                            src={icon}
                            alt="logo"
                            className="w-full h-full rounded-lg"
                          />
                        </div>
                        <div className="work-content_bar" />
                      </div>
                      <div className="sm:p-5 px-2.5 py-5">
                        <p className="font-bold text-[#E4E4E6]">{name}</p>
                        <p className="text-sm mb-5">
                          {pos} -{duration}
                        </p>
                        <p className="group-hover:text-white transition ease-in-out duration-500">
                          {title}
                        </p>
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
