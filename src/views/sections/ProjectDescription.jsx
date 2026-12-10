import React from "react";
import Section from "../../components/common/Section";
import { RevealStaggeredInView } from "../../components/common/Reveal";

export const ProjectDescription = ({
  id,
  desc,
  research,
  findings,
  result,
  showResearch,
}) => {
  return (
    <>
      <Section p="py-36">
        <div className="flex flex-col lg:flex-row lg:space-y-0 space-y-14 justify-between">
          <div className="w-full max-w-[800px] mx-auto space-y-3 text-center">
            <p className="text-neutral-500 text-base font-secondary">
              The Problem
            </p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line">
              {desc}
            </p>
          </div>
        </div>
      </Section>
      <Section p="py-36">
        <div className="flex flex-col lg:flex-row lg:space-y-0 space-y-14 justify-between">
          <div className="w-full max-w-[800px] mx-auto space-y-3 text-center">
            <p className="text-neutral-500 text-base font-secondary">My role</p>
            <p className="text-2xl text-neutral-900 whitespace-pre-line">
              {desc}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};
