
import { useMemo, useState } from "react";

import TeamsHeader from "../components/teams/TeamsHeader";
import TeamFilters from "../components/teams/TeamFilters";
import MySkills from "../components/teams/MySkills";
import StartTeamCard from "../components/teams/StartTeamCard";
import TeamGrid from "../components/teams/TeamGrid";

const initialTeams = [
  {
    id: 1,
    title: "Need 2 more for ML Project",
    department: "Computer Science",
    category: "Academic Projects",
    description:
      "Building a recommendation engine for local campus events. We have the data and need help with development and model training.",
    skills: ["React", "Python", "Machine Learning"],
    deadline: "December 12, 2026",
    filled: 3,
    totalPositions: 5,
    endingSoon: true,
    majorSpecific: true,
    featured: false,
    members: [],
    location: "Online",
  },
  {
    id: 2,
    title: "Case Study Competition",
    department: "Business & Management",
    category: "Academic Projects",
    description:
      "Looking for creative thinkers to participate in an inter-college business case study competition. Let's build something impactful.",
    skills: ["Research", "Presentation", "Analytics"],
    deadline: "December 20, 2026",
    filled: 2,
    totalPositions: 4,
    endingSoon: false,
    majorSpecific: false,
    featured: false,
    members: [],
    location: "SRM Campus",
  },
  {
    id: 3,
    title: "Psychology Study",
    department: "Psychology",
    category: "Academic Projects",
    description:
      "Conducting research on student behaviour and digital habits. Looking for volunteers interested in research and data analysis.",
    skills: ["Research", "Data Analysis"],
    deadline: "January 5, 2027",
    filled: 2,
    totalPositions: 5,
    endingSoon: false,
    majorSpecific: true,
    featured: false,
    members: [],
    location: "Online",
  },
  {
    id: 4,
    title: "Sustainable Bridge Prototypes",
    department: "Mechanical Engineering",
    category: "Academic Projects",
    description:
      "Designing a modular bridge using recycled composites. Looking for students experienced in CAD and structural analysis.",
    skills: ["SolidWorks", "MATLAB", "Engineering Design"],
    deadline: "December 18, 2026",
    filled: 2,
    totalPositions: 4,
    endingSoon: false,
    majorSpecific: true,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    members: [],
    location: "Engineering Hall B-12",
  },
  {
    id: 5,
    title: "Campus Football Squad",
    department: "Sports",
    category: "Social & Sports",
    description:
      "Building a team for upcoming inter-college football tournaments. Looking for enthusiastic players.",
    skills: ["Football", "Teamwork", "Fitness"],
    deadline: "December 15, 2026",
    filled: 8,
    totalPositions: 11,
    endingSoon: true,
    majorSpecific: false,
    featured: false,
    members: [],
    location: "University Sports Ground",
  },
  {
    id: 6,
    title: "Photography & Content Creators",
    department: "Creative Community",
    category: "Social & Sports",
    description:
      "Looking for photographers and content creators to document campus life and organize creative projects.",
    skills: ["Photography", "Video Editing", "Creativity"],
    deadline: "January 10, 2027",
    filled: 2,
    totalPositions: 5,
    endingSoon: false,
    majorSpecific: false,
    featured: false,
    members: [],
    location: "SRM Campus",
  },
];

const Teams = () => {
  // Active category tab
  const [activeTab, setActiveTab] = useState("Academic Projects");

  // Active sidebar filter
  const [activeFilter, setActiveFilter] = useState("All Projects");

  // User skills
  const [skills, setSkills] = useState([
    "React",
    "UI Design",
    "Python",
  ]);

  // Team opportunities
  const [teams, setTeams] = useState(initialTeams);

  // Filter teams based on selected category and filter
  const filteredTeams = useMemo(() => {
    let result = teams.filter(
      (team) => team.category === activeTab
    );

    switch (activeFilter) {
      case "Major-Specific":
        result = result.filter((team) => team.majorSpecific);
        break;

      case "Skill Requirements":
        result = result.filter((team) =>
          team.skills.some((requiredSkill) =>
            skills.some(
              (userSkill) =>
                userSkill.toLowerCase() ===
                requiredSkill.toLowerCase()
            )
          )
        );
        break;

      case "Ending Soon":
        result = result.filter((team) => team.endingSoon);
        break;

      default:
        break;
    }

    return result;
  }, [teams, activeTab, activeFilter, skills]);

  // Application handler
  const handleApply = (teamId) => {
    const selectedTeam = teams.find(
      (team) => team.id === teamId
    );

    if (!selectedTeam) return;

    alert(`Application requested for: ${selectedTeam.title}`);
  };

  // Bookmark handler
  const handleSave = (teamId, isSaved) => {
    setTeams((previousTeams) =>
      previousTeams.map((team) =>
        team.id === teamId
          ? { ...team, isSaved }
          : team
      )
    );
  };

  // Create post handler
  const handleCreatePost = () => {
    alert("Create Team Post form will be implemented next.");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Page Header */}
        <TeamsHeader
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setActiveFilter("All Projects");
          }}
        />

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 mt-8">

          {/* Left Sidebar */}
          <aside className="space-y-7">

            <TeamFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            <div className="border-t border-gray-200" />

            <MySkills
              skills={skills}
              onSkillsChange={setSkills}
            />

            <StartTeamCard
              onCreatePost={handleCreatePost}
            />

          </aside>

          {/* Main Opportunities Section */}
          <main className="min-w-0">

            <TeamGrid
              teams={filteredTeams}
              onApply={handleApply}
              onSave={handleSave}
            />

          </main>
        </div>
      </div>
    </div>
  );
};

export default Teams;
