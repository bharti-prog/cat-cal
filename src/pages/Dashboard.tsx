import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyStudent, dummyScore, dummySections, dummyColleges } from "@/data/dummyData";
import TopBar from "@/components/dashboard/TopBar";
import HeroSummary from "@/components/dashboard/HeroSummary";
import CollegeRecommendations from "@/components/dashboard/CollegeRecommendations";
import SectionInsights from "@/components/dashboard/SectionInsights";
import WhatIfSimulator from "@/components/dashboard/WhatIfSimulator";
import GDPIReadiness from "@/components/dashboard/GDPIReadiness";
import ShareDownload from "@/components/dashboard/ShareDownload";
import BottomCTA from "@/components/dashboard/BottomCTA";
import ResultSummary from "@/components/dashboard/ResultSummary";

const Dashboard = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState(dummyStudent);

  useEffect(() => {
    const stored = sessionStorage.getItem("studentData");
    if (!stored) {
      navigate("/");
      return;
    }
    
    const parsed = JSON.parse(stored);
    setStudentData({ ...dummyStudent, ...parsed });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <TopBar student={studentData} verdict={dummyScore.verdict} />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl space-y-8">
        <ResultSummary/>
        <HeroSummary score={dummyScore} />
        <CollegeRecommendations colleges={dummyColleges} studentPercentile={dummyScore.percentile} />
        {/* <SectionInsights sections={dummySections} /> */}
        {/* <WhatIfSimulator baseScore={dummyScore} /> */}
        {/* <GDPIReadiness /> */}
        <ShareDownload student={studentData} />
      </div>

      <BottomCTA />
    </div>
  );
};

export default Dashboard;
