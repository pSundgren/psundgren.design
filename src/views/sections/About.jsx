import React from "react";
import Section from "../../components/common/Section";
import FAB from "../../components/common/FAB";

import { RevealStaggeredInView } from "../../components/common/Reveal";
import skiingImg from "../../assets/images/skiing.jpeg";

const About = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const openAndReset = () => {
    setIsOpen(true);
    setTimeout(() => {
      setIsOpen(false);
    }, 5000);
  };

  return (
    <>
      <Section p="py-32 items-center">
        <RevealStaggeredInView
          motionClass={"text-3xl space-y-4 max-w-[900px] mx-auto text-center"}
        >
          <h2 className="font-secondary text-lg text-gray-500">About me</h2>
          {/*<p className="text-2xl text-neutral-900">
          Dependable and ownership-driven designer with a proven track record of
          designing data driven projects, end-to-end ownership, and strong
          engineer collaboration. Led the design for web-based systems and
          mobile applications, and am efficient in using AI throughout the
          design process. My work has contributed to measurable outcomes
          including a 30% reduction in logistics costs and increasing app
          effectiveness from ~40% to 97%.
        </p>*/}
          <p className="text-2xl text-neutral-900">
            Designer who ships. I take complex, data-heavy workflows from
            research to production, collaborating closely with engineers and
            users along the way. I stay steady when projects get hard, and I use
            AI to move faster. Outcomes include a 30% cost reduction for
            logistics companies using my planning software, and error-free
            routes rising from ~60% to ~90%.
          </p>
          <FAB
            label="Get in touch"
            fill="#F0FDFA"
            onClick={() => {
              openAndReset();
            }}
            isOpen={isOpen}
          />
        </RevealStaggeredInView>
      </Section>
      <Section p="pt-36 pb-64">
        <RevealStaggeredInView
          motionClass={
            "text-3xl lg:space-x-12 gap-y-12 max-w-[1000px] mx-auto text-center text-neutral-900 flex flex-col items-center lg:flex-row"
          }
        >
          <img
            src={skiingImg}
            alt="Me"
            className="w-72 h-auto mx-auto rounded-lg shadow-lg"
          />
          <div className="flex flex-col space-y-4 max-w-[600px] mx-auto lg:ml-12">
            <h2 className="font-secondary text-lg lg:text-left text-gray-500">
              Outside of work
            </h2>
            <p className="text-2xl lg:text-left">
              I grew up in northern Sweden and have skied my whole life, mostly
              backcountry and powder. Challenging runs, good exercise and winter
              nature are what I love most about it. I also enjoy cooking,
              putting time and effort into a meal other people enjoy, and I've
              made music for about 11 years, mostly for the fun of tinkering
              with sounds.
            </p>
          </div>
        </RevealStaggeredInView>
      </Section>
    </>
  );
};

export default About;
