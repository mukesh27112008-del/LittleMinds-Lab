import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StoriesSection from './components/StoriesSection';
import QuizSection from './components/QuizSection';
import ColoringBoard from './components/ColoringBoard';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCF9] text-[#182935]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StoriesSection />
        <QuizSection />
        <ColoringBoard />
      </main>
      <Footer />
    </div>
  );
}
