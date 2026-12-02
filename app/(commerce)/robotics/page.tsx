import {
  Hero,
  StudioGuide,
  StudioIndex,
  Support,
  wrap,
} from "@/components/robotics/studio";
import {
  LinkedEnquiry,
  LinkedMarket,
} from "@/components/robotics/linked-sections";

export const metadata = {
  title: "Robotics & Drones | RD NORDFAB",
  description:
    "Explore the RD NORDFAB robotics studio, browse sample concepts and prepare a custom engineering enquiry.",
};

export default function RoboticsPage() {
  return (
    <main>
      <Hero />
      <StudioIndex />
      <div className={wrap}>
        <LinkedMarket />
        <StudioGuide />
        <LinkedEnquiry />
        <Support />
      </div>
    </main>
  );
}
