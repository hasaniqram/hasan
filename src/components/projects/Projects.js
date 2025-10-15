import React from "react";
import Title from "../layouts/Title";
import { projectOne, projectTwo, projectThree } from "../../assets/index";
import ProjectsCard from "./ProjectsCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title
          title="VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK"
          des="My Projects"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
        <ProjectsCard
          title="SOCIAL PLATFORMS"
          des="A social media clone, implementing user authentication, posts, likes, comments, profiles, and real-time interactions."
          src={projectOne}
          badge="Currently Working"
        />

        <ProjectsCard
          title="E-COMMERCE WEBSITE"
          des=" building an e-commerce website with product listings, cart functionality, secure checkout, and user account management."
          src={projectTwo}
          badge="Currently Working"
        />
        <ProjectsCard
          title="REAL-TIME APPLICATIONS"
          des=" Building a full-stack chatting app with real-time messaging, user authentication, chat rooms, notifications, and seamless frontend-backend integration"
          src={projectThree}
          badge="Currently Working"
        />
       
      </div>
    </section>
  );
};

export default Projects;
