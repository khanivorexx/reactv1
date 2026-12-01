export const Footer = () => {
  return (
    <div
      className="
    border-t-1
    border-gray-500/10
    bg-amber-100"
    >
      <div
        className="
    pt-10
    pb-5
    p-7
    max-w-7xl
    m-auto"
      >
        <div
          className="
      flex
      justify-between"
        >
          <div
            className="
        w-[33%]"
          >
            <p
              className="
          font-bold
          mb-2"
            >
              The Khanivore
            </p>
            <p className="text-[14px]">
              An independent editorial quarterly exploring long-form
              architectural essays, continental criticism, and contemporary
              aesthetics.
            </p>
          </div>
          <div
            className="
        w-[33%]
        flex
        flex-col
        items-center"
          >
            <p className="text-[11px]">CURATED INQUIRIES</p>
            <div
              className="
          flex
          gap-1
          mb-1"
            >
              <span className="text-[11px] bg-black/10 py-1 px-2">
                Architectural Theory
              </span>
              <span className="text-[11px] bg-black/10 py-1 px-2">
                Continental Philosophy
              </span>
            </div>
            <div
              className="
          flex
          gap-1
          "
            >
              <span className="text-[11px] bg-black/10 py-1 px-2">
                Print Culture
              </span>
              <span className="text-[11px] bg-black/10 py-1 px-2">
                Typography
              </span>
              <span className="text-[11px] bg-black/10 py-1 px-2">
                Spatial Poetics
              </span>
            </div>
          </div>
          <div
            className="
        w-[33%]"
          >
            <p className="text-[11px] mb-2">THE READING DISPATCH</p>
            <p className="text-[14px]">
              Bi-weekly long-form selections and archival marginalia delivered
              to your inbox
            </p>
            <div className="flex gap-1">
              <input
                className="
              bg-white
              border border-gray-300
              py-1
              px-2
              pr-15"
                type="email"
                placeholder="Your email address"
              />
              <button
                className="
            bg-black
            text-white
            py-1
            px-2
            hover:bg-white
            hover:text-black
            active:scale-95 transition
            active:bg-gray-700
            active:text-white"
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
        <div
          className="
      border-t-1
    border-gray-500/10
        flex
      justify-between
      pt-5
      mt-5
      "
        >
          <p className="text-[11px]">
            2025 The Khanivore Publishing Group. All rights reserved.
          </p>
          <div
            className="
        text-[11px]
        flex
        gap-3"
          >
            <span>Colophon</span>
            <span>Index</span>
            <span>Syndication</span>
          </div>
        </div>
      </div>
    </div>
  );
};
