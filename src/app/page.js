import Image from "next/image";
import HeroSection from "@/sections/HeroSection";
import FeatureSection from "@/sections/FeatureSection";
import EducationSection from "@/sections/EducationSection";
import SkillSection from "@/sections/SkillSection";
import ProjectDemoSection from "@/sections/ProjectDemoSection";
import ReviewSection from "@/sections/ReviewSection";
import ContactSection from "@/sections/ContactSection";

export default function Home() {
  return (
<>
{/* total 7 sections in home page  */}
<HeroSection/>
<FeatureSection/>
<EducationSection/> 
<SkillSection/>
<ProjectDemoSection/>
<ReviewSection/>
<ContactSection/>
</>
  );
}
