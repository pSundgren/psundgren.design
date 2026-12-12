import React from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Components */
import PFP from "../../assets/images/pontus-sundgren.webp";
import Section from "../../components/common/Section";
import SVG from "../../assets/svgs/SVG";
import { RevealStaggeredInView } from "../../components/common/Reveal";
import Gluestack from "../../assets/images/gluestack.svg";
import Tailwind from "../../assets/svgs/tailwind.svg";

export const Hero = () => {
  const [index, setIndex] = React.useState(0);

  const words = ["designer", "developer"];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000);
    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <Section id="hero" p="pt-[196px] pb-36">
      <div className="flex flex-row justify-center w-fill my-[120px]">
        <div className="flex flex-col items-center justify-center">
          <p className="text-neutral-500 text-lg font-secondary">
            Hello there,
          </p>
          <div className="flex flex-row items-center justify-center text-neutral-900 text-xl md:text-3xl lg:text-4xl">
            {"I'm a "}
            <AnimatePresence mode="wait">
              <motion.p
                key={words[index]}
                className="w-[102px] md:w-[160px] lg:w-[180px] max-w-[180px] mx-2 flex justify-center font-secondary text-teal-700"
                initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                {words[index]}
              </motion.p>
            </AnimatePresence>

            {" based in Stockholm"}
          </div>
          <div className="mt-8 pl-3 flex flex-row items-center justify-center gap-x-4">
            <img src={PFP} alt="linkedin" className="w-[86px] h-[86px]" />
            <div className="flex flex-col my-auto -translate-y-2">
              <p className="nowrap text-neutral-900 w-full translate-y-4">
                Pontus Sundgren
              </p>
              <SVG variant="sign" fill="#17171720" height={"42px"} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export const CatalogueHero = ({
  date,
  title,
  desc,
  roles = [],
  tools = [],
  cover,
  coverAlt,
}) => {
  const itemList = [
    ...roles,
    ...(roles.length > 0 && tools.length > 0 ? ["|"] : []),
    ...tools,
  ];
  const getImages = {
    Figma:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    React:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "Adobe Illustrator":
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
    TypeScript:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "Next.js":
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    TailwindCSS:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
    "Motion.dev":
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framer/framer-original.svg",
    "React Native":
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    Gluestack: Gluestack,
    Claude:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/claude/claude-original.svg",
    Replit:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/replit/replit-original.svg",
    Tailwind: Tailwind,
  };
  return (
    <Section p="pt-[196px] pb-36">
      <RevealStaggeredInView motionClass="flex flex-col text-center w-full items-center justify-center space-y-6">
        <img
          src={cover}
          alt={coverAlt}
          className="block w-full aspect-auto object-cover object-left-top rounded-xl shadow-md mb-8"
        />
        <p className="text-gray-500 text-sm">{date}</p>
        <h1 className="text-3xl text-neutral-900 max-w-[800px]">{title}</h1>
        <h2 className="text-lg text-neutral-500 max-w-[800px]">{desc}</h2>
      </RevealStaggeredInView>
      <RevealStaggeredInView
        stagger={0.2}
        motionClass="flex flex-row flex-wrap items-center justify-center gap-4"
      >
        {itemList.map((item, index) =>
          item === "|" ? (
            <span
              key={`separator-${index}`}
              className="text-neutral-400 text-2xl px-4"
              aria-hidden="true"
            >
              |
            </span>
          ) : (
            <p
              key={`item-${index}`}
              className="bg-neutral-100 text-neutral-500 px-4 py-2 rounded-lg text-xs whitespace-nowrap"
            >
              {getImages[item] && (
                <span>
                  <img
                    src={getImages[item]}
                    alt={item}
                    className="w-4 h-4 inline-block mr-2"
                  />
                </span>
              )}
              {item}
            </p>
          ),
        )}
      </RevealStaggeredInView>
    </Section>
  );
};
