import Details from "./Details";
import Portfolio from "./NameHeader";
import ProjectBox from "./Project";
import SkillsCon from "./SkillsContainer";
import SubHeader from "./SubHeader";

const Card = () => {
  return (
    <div className="w-100 bg-[#121414] mx-auto my-10 rounded-lg text-white flex flex-col grow">
      <Portfolio />
      <Details />
      <SubHeader header="Core Skills" />
      <SkillsCon />
      <SubHeader header="Featured Projects" />
      <ProjectBox
        ProjectName="Tic Tac Toe"
        text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, in alias reprehenderit, eum aut pariatur quas nulla iure ipsum suscipit! Asperiores, voluptatibus sapiente!"
        link="https://github.com/BELEMA43/TicTacToe.git"
      />
      <ProjectBox
        ProjectName="Gigsta Clone"
        text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, in alias reprehenderit, eum aut pariatur quas nulla iure ipsu."
        link="https://voluble-crepe-0395be.netlify.app/"
      />
      <ProjectBox
        ProjectName="Doggo Fetch"
        text="Lorem  in alias reprehenderit, eum aut pariatur quas nulla iure ipsum suscipit! Asperiores, voluptatibus sapiente!"
        link="https://github.com/BELEMA43/DOGGO-FETCH.git"
      />
      <ProjectBox
        ProjectName="My Portfolio"
        text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, in alias reprehenderit, eum aut pariatur!"
      />
      <div className="h-10"></div>
    </div>
  );
};

export default Card;
