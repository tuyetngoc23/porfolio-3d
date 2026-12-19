import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";

const About = lazy(() => import("./sections/About"));
const Contact = lazy(() => import("./sections/Contact"));
const Experience = lazy(() => import("./sections/Experience"));
const Footer = lazy(() => import("./sections/Footer"));
const Project = lazy(() => import("./sections/Project"));
const Chatbot = lazy(() => import("./components/Chatbot"));

// One boundary per section: a failing section must not blank the whole page
const App = () => {
  return (
    <main className="max-w-7xl mx-auto">
      <Navbar />
      <ErrorBoundary>
        <Hero />
      </ErrorBoundary>
      <Suspense fallback={<div className="min-h-screen" />}>
        {[About, Project, Experience, Contact, Footer, Chatbot].map(
          (Section, index) => (
            <ErrorBoundary key={index}>
              <Section />
            </ErrorBoundary>
          ),
        )}
      </Suspense>
    </main>
  );
};

export default App;
