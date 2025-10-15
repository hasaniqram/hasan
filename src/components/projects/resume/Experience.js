import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex gap-20"
    >
      <div>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2014 - 2025</p>
          <h2 className="text-4xl font-bold">Job Experience</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Logistik- och lageransvarig"
            subTitle="Restoreit AB (2021 - 2024)"
            result="Malmö, Sverige"
            des="Ledde team inom logistik, försäljning och administration. Ansvar för kundrelationer, problemlösning, beslutsfattande och effektiv drift i högt tempo."
          />
          <ResumeCard
            title="Butiksmedarbetare"
            subTitle="Coop Butik Lomma (2020 - 2021)"
            result="Lomma, Sverige"
            des="Kundbemötande, kassa, varuhantering och samarbete i butiksmiljö. Vana vid stressiga situationer och prioritering av arbetsuppgifter."
          />
          <ResumeCard
            title="Butikschef"
            subTitle="McDonald's Lomma (2014 - 2020)"
            result="Lomma, Sverige"
            des="Hanterade kundservice, arbete i kök och kassa; löste ärenden snabbt och säkerställde smidig drift under rusningstid genom effektivt teamwork."
          />
        </div>
      </div>
      <div>
        <div className="flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2014 - 2025</p>
          <h2 className="text-4xl font-bold">Experience</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Systemutvecklare .NET"
            subTitle="Lexicon (2024 - 2025)"
            result="Malmö, Sverige"
            des="Utbildning inom C#, .NET, ASP.NET Core, databaser, DevOps och molntjänster."
          />
          <ResumeCard
            title="Javautvecklare"
            subTitle="Grit Academy (2019 - 2021)"
            result="Malmö, Sverige"
            des="Fördjupning i Java, JavaScript, React och SQL. Tränade problemlösning och agila arbetsmetoder."
          />
          <ResumeCard
            title="International Relations"
            subTitle="Malmö Universitet (2014 - 2015)"
            result="95hp"
            des="Studier inom internationella relationer."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
