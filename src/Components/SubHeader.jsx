const SubHeader = (props) => {
  return (
    <div className="m-4 flex gap-1 items-center">
      <div className="h-6 w-1.25 rounded bg-[#00DBE9]"></div>
      <h1 className="font-bold text-2xl">{props.header}</h1>
    </div>
  );
};

export default SubHeader;
