import { HomeHero } from './sections/HomeHero';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ActivitiesSection } from './sections/ActivitiesSection';
import { PartnersSection } from './sections/PartnersSection';
 // Import

import './Home.css';

export function Home() {
  return (
    <main className="yms-home-main">
      <HomeHero />
      <AboutSection />
      <ServicesSection />
      <ActivitiesSection /> 
      <PartnersSection />
      
    </main>
  );
}

export default Home;