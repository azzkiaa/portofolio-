import Hero from "../components/Hero";
import ConversationPanel from "../components/ConversationPanel";
import Currently from "../components/Currently";
import FeaturedProject from "../components/FeaturedProject";
import Projects from "../components/Projects";
import Stack from "../components/Stack";
import Connect from "../components/Connect";
import Footer from "../components/Footer";
import CursorGlow from "../components/CursorGlow";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CursorGlow />
      <div className="max-w-5xl mx-auto pb-24">
        <Hero />
        <div className="h-24"></div>
        <ConversationPanel />
        <div className="h-24 border-l border-white/10 mx-auto w-px"></div>
        <Currently />
        <div className="h-24 border-l border-white/10 mx-auto w-px"></div>
        <FeaturedProject />
        <div className="h-12 border-l border-white/10 mx-auto w-px"></div>
        <Projects />
        <div className="h-24 border-l border-white/10 mx-auto w-px"></div>
        <Stack />
        <div className="h-24"></div>
        <Connect />
      </div>
      <Footer />
    </main>
  );
}
