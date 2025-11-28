import ExperienceCard from "./ExperienceCard";

export default function ExperienceGrid() {
  return (
    <section className="container-xl px-4 mt-12">
      <h2 className="text-3xl font-bold mb-8 text-white">Work Experience</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <ExperienceCard
          title="AfriFlame Company - Operations & Social Media Manager"
          period="August 2025"
          location="Addis Ababa, Ethiopia"
        >
          <ul className="list-disc pl-5 space-y-1">
            <li>Managed daily operations and coordinated teams and vendors.</li>
            <li>Planned and executed social media campaigns to increase brand awareness.</li>
          </ul>
        </ExperienceCard>

        <ExperienceCard
          title="Abebe PLC - Receptionist & Car Sales Assistant"
          period="June 2024 – March 2025"
          location="Addis Ababa, Ethiopia"
        >
          <ul className="list-disc pl-5 space-y-1">
            <li>Welcomed clients and managed front-desk operations.</li>
            <li>Assisted customers in car sales and maintained sales records.</li>
          </ul>
        </ExperienceCard>

        <ExperienceCard
          title="Yango (Ride-hailing Service) - Call Operator"
          period="March 2025 – June 2025"
          location="Addis Ababa, Ethiopia"
        >
          <ul className="list-disc pl-5 space-y-1">
            <li>Handled customer service calls and resolved inquiries.</li>
          </ul>
        </ExperienceCard>

      </div>
    </section>
  );
}
