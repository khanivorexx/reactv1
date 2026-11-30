export const Container2 = () => {
  return (
    <div
      className="
    p-7
    mt-5
    pb-30
    border-b-1
    border-gray-500/10
    "
    >
      <div
        className="
      flex
      justify-center"
      >
        <div
          className="
        w-[70%]
        flex
        flex-col
        justify-center
        items-center
        "
        >
          <span className="text-[11px]">CORRESPONDENCE</span>
          <h1
            className="
          text-[52px]
          leading-tight
          mb-5
          mt-5
          text-center"
          >
            The Reading Dispatch
          </h1>
          <p
            className="
          mb-5
          w-[60%]
          text-center"
          >
            Receive selected unreleased essays, curatorial bibliographies, and
            typography notes directly into your mailbox.
          </p>
          <div
            className="
          flex
          gap-3"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="    
            border-b-1
            border-gray-500/20"
            />
            <button
              className="
            border 
            border-black 
            px-4 
            py-2
            hover:bg-black
            hover:text-white
            active:bg-gray-700
            active:scale-95 transition"
            >
              SUBSCRIBE
            </button>
          </div>
          <p className="text-[11px] mt-3">
            DISPATCHED FORTNIGHTLY. NO SPAM. EVER
          </p>
        </div>
      </div>
    </div>
  );
};
