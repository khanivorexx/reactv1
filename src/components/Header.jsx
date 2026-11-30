export const Header = () => {
  return (
    <header
      className="flex 
    justify-between 
    h-15 
    items-center 
    p-7
    border-b-1
    border-gray-500/10"
    >
      <h1 className="text-2xl font-medium">The Khanivore</h1>
      <div className="flex gap-10">
        <span className="border-b-1">ESSAYS</span>
        <span>ARCHIVE</span>
        <span>ABOUT</span>
        <span>NEWSLETTER</span>
        <span>SEARCH</span>
      </div>
      <span>ACCOUNT</span>
    </header>
  );
};
export const Tolgoi = () => {
  return (
    <header
      className="flex 
    justify-between 
    h-15 
    items-center 
    p-7
    border-b-1
    border-gray-500/10
    text-[11px]"
    >
      <span>VOLUME IV - ISSUE 18 - AUTUMN INQUIRIES</span>
      <span>"Written with clarity, designed with restraint."</span>
    </header>
  );
};
