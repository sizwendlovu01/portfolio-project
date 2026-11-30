import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { highlights } from "../constants";

const HighlightCard = ({ index, project, stack, highlight, link }) => (
  <motion.div
    variants={fadeIn("", "spring", (index % 3) * 0.5, 0.75)}
    className='bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full flex flex-col'
  >
    <p className='text-white font-black text-[48px]'>"</p>

    <p className='mt-1 text-white tracking-wider text-[18px] flex-1'>
      {highlight}
    </p>

    <div className='mt-7 flex justify-between items-end gap-3'>
      <div className='flex flex-col'>
        <p className='text-white font-medium text-[16px]'>
          <span className='blue-text-gradient'>#</span> {project}
        </p>
        <p className='mt-1 text-secondary text-[12px]'>{stack}</p>
      </div>

      <a
        href={link}
        target='_blank'
        rel='noopener noreferrer'
        className='text-[12px] font-bold text-white bg-tertiary py-2 px-4 rounded-full whitespace-nowrap hover:bg-[#915EFF]'
      >
        View live
      </a>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className={`mt-12 bg-black-100 rounded-[20px]`}>
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} pb-28 sm:pb-28 min-h-[300px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What I learned building</p>
          <h2 className={styles.sectionHeadText}>Project Highlights.</h2>
        </motion.div>
      </div>
      <div className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap gap-7`}>
        {highlights.map((item, index) => (
          <HighlightCard key={item.project} index={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
