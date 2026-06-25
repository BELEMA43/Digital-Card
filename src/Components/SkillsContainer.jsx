import SkillBtn from "./SkillButton";

const SkillsCon = () => {
  return (
    <div className="mx-5 h-auto w-80 mb-3">
      <div className="flex gap-3 mb-3">
        <SkillBtn Skill="HTML" />
        <SkillBtn Skill="CSS" />
        <SkillBtn Skill="JavaScript" />
      </div>
      <div className="flex gap-3">
        <SkillBtn Skill="React" />
        <SkillBtn Skill="Tailwindcss" />
      </div>
    </div>
  );
};

export default SkillsCon;
