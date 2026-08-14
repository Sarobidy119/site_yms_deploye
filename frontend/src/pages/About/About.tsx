import AboutPresentation from './sections/AboutPresentation';
import './About.css';

export function About() {
  return (
    <main className="yms-about-container">
      {/* Glow Effects en arrière-plan */}
      <div className="glow-top-left" />
      <div className="glow-bottom-right" />

      {/* 1. Section Présentation de YMS */}
      <AboutPresentation />
    </main>
  );
}

export default About;