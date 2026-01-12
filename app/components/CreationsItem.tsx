interface creationsItemProps {
  title: string;
  background: string;
  backgroundDesk: string;
}

export default function CreationsItem({title, background, backgroundDesk}: creationsItemProps) {
  return (
    <a href="#" aria-label={title}>
      <article className={`p-6 w-full h-30 flex items-end relative ${background} bg-cover bg-center bg-no-repeat group md:h-full ${backgroundDesk}`}>
        <h3 className="max-w-32 absolute text-this-grey-200 text-this-h3 leading-6 uppercase z-10 group-hover:text-this-black md:leading-none">
          {title}
        </h3>
        <div className="w-full h-30 absolute top-0 left-0 bg-linear-to-b from-this-black/60 to-this-black/30 hover:bg-this-white/60 md:h-full md:bg-linear-to-t"></div>
      </article>
    </a>
  );
};
