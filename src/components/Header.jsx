export const Header = () => {
  return (
    <div
      className="
    border-b-1
    border-gray-500/10"
    >
      <header
        className="flex 
    justify-between 
    h-15 
    items-center 
    
    max-w-7xl
    m-auto"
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
    </div>
  );
};
export const Tolgoi = () => {
  return (
    <header
      className="flex 
    justify-between 
    h-15 
    items-center 
    border-b-1
    border-gray-500/10
    text-[11px]
    max-w-7xl
    m-auto"
    >
      <span>VOLUME IV - ISSUE 18 - AUTUMN INQUIRIES</span>
      <span>"Written with clarity, designed with restraint."</span>
    </header>
  );
};
