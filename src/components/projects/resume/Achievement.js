import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Achievement = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex gap-20"
    >
      {/* Skills / Competences */}
      <div>
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">Kompetenser</p>
          <h2 className="text-4xl font-bold">Skills</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Backend & Systemutveckling"
            subTitle="C#, .NET Framework/Core, ASP.NET Core"
            result="Advanced"
            des="Stark erfarenhet av systemutveckling och backend-arkitektur i C# och .NET med fokus på stabila och skalbara lösningar."
          />
          <ResumeCard
            title="Databaser & Molntjänster"
            subTitle="SQL Server, Azure, Integrationer"
            result="Advanced"
            des="God förståelse för databashantering, molnbaserade lösningar och integration mellan system."
          />
          <ResumeCard
            title="Frontend & Agila metoder"
            subTitle="JavaScript, React, DevOps, Git"
            result="Intermediate"
            des="Kunskap inom moderna frontend-ramverk och agila arbetsmetoder med versionshantering och CI/CD."
          />
        </div>
      </div>

      {/* Languages */}
      <div>
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">Språk</p>
          <h2 className="text-4xl font-bold">Languages</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Svenska"
            subTitle="Professionell nivå"
            result="Fluent"
            des="Vana av arbete och kommunikation på svenska i professionella sammanhang."
          />
          <ResumeCard
            title="Engelska"
            subTitle="Professionell nivå"
            result="Fluent"
            des="Flytande i tal och skrift med erfarenhet av internationella miljöer."
          />
          <ResumeCard
            title="Bengaliska (modersmål), Hindi, Urdu"
            subTitle="Flera språk"
            result="Native/Good"
            des="Modersmål i bengaliska samt goda kunskaper i hindi och urdu."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Achievement;
