export const Repeat = (props) => {
  return (
    <div
      className="
         w-[25%]
          h-auto"
    >
      <img
        className="
          mb-2
          w-full
          h-40
          object-cover"
        src={props.img}
        alt=""
      />
      <p className="text-[11px]">{props.min}</p>
      <p
        className="
          text-[18px]
          mb-2"
      >
        {props.title}
      </p>
      <p
        className="
          text-[11px]
          mb-3"
      >
        {props.desc}
      </p>
      <p className="text-[11px]">{props.author}</p>
    </div>
  );
};
