  import TeamHabits from "./components/TeamHabits";

  export default function Assessment() {
    return (
      <>
        <div className="lyt-assessement">
          <TeamHabits  
          data={{
            title: "Discover your team’s habits in less than 20 mins",
            image: "/images/team-habits.svg",
            listData: [
            { title: "Your Leadership Strengths", description: "Identify what you're already doing well and how to leverage these strengths even more effectively." },
            { title: "Critical Blind Spots", description: "Uncover the gaps between your self-perception and how others experience your leadership." },
            { title: "Actionable Development Plan", description: "Get a personalized roadmap with specific, prioritized actions to accelerate your growth." },
            { title: "Habit Mastery Scores", description: "See exactly where you stand on each of the 4 Habits and track your progress over time." },
            ],
            cta: { btnText: "Login", btnLink: "/login" },
          }}/>
        </div>
      </>
    );
  }
