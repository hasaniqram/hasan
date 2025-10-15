import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      {/* part one */}
      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">1998 - 2024</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Academic Background
          </h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="System Developer .NET"
            subTitle="Lexicon Malmö (2024 - 2025)"
            result="Malmo, Sweden"
            des="The training provided by universities in order to prepare people to work in various sectors of the economy or areas of culture."
          />
          
          <ResumeCard
            title="Java Developer"
            subTitle="Grit Academy (2019 - 2021)"
            result="Malmö, Sverige"
            des="Specialized in Java, JavaScript, React, and SQL. Trained in problem-solving and agile development methodologies."
          />
          <ResumeCard
            title="International Relations"
            subTitle="Malmö Univercity 2014-15"
            result="Malmo, Sweden"
            des="Completed undergraduate studies with a focus on global politics, diplomacy, and international cooperation."
          />
        </div>
      </div>
      {/* part Two */}

      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2015 - 2024</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Professional Background
          </h2>
        </div>
        <div className="mt-6 lgl:mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="Warehouse Operations Manager"
            subTitle="Restoreit AB - (2021 - 2024)"
            result="Arlöv, Sweden"
            des="Oversee e-commerce strategy, lead teams, optimize platforms, ensure timely delivery, coordinate workflows, and maintain operational efficiency."
          />
          <ResumeCard
            title="Store Assistant"
            subTitle="Coop Store - (2020 - 2021)"
            result="Lomma, Sweden"
            des="Served customers professionally, handled payments, managed goods, prioritized tasks, and thrived in fast-paced teamwork."
          />
          <ResumeCard
            title="Assistant Store Manager"
            subTitle="McDonalds - (2014 - 2020)"
            result="Lomma, Sweden"
            des="Managed customer service, kitchen, and cashier roles; resolved issues quickly; ensured smooth operations during peak hours with teamwork."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Education;
