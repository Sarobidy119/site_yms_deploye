import { ServiceHero } from "./sections/ServiceHero";
import { ExpertisePoles } from "./sections/ExpertisePoles";
import { ProcessSteps } from "./sections/ProcessSteps";
import { WhyUs } from "./sections/WhyUs";
import { ServicesCta } from "./sections/ServicesCta";
import "./Services.css";

export function Services() {
  return (
    <main className="services-page">
      <ServiceHero />
      <ExpertisePoles />
      <ProcessSteps />
      <WhyUs />
      <ServicesCta />
    </main>
  );
}
