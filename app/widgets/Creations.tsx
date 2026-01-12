import CreationsItem from "../components/CreationsItem";

export default function Creations() {
  return (
    <section className="mt-14 px-6 flex flex-col items-center gap-8 md:items-start md:gap-14 lg:mt-24 lg:px-18 xl:px-43">
      <div className="md:w-full md:flex md:items-center md:justify-between">
        <h2 className="text-this-h2">OUR CREATIONS</h2>
        <a href="#" className="hidden py-2 px-10 border transition-colors duration-150 hover:bg-this-black hover:text-this-white md:block">SEE ALL</a>
      </div>
      <div className="w-full grid grid-cols-1 gap-6 md:h-screen md:grid-cols-4 lg:h-[120vh] 2xl:h-[135vh]">
        <CreationsItem title="deep earth" background="bg-[url(/mobile/image-deep-earth.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-deep-earth.jpg)]"/>
        <CreationsItem title="night arcade" background="bg-[url(/mobile/image-night-arcade.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-night-arcade.jpg)]" />
        <CreationsItem title="soccer team" background="bg-[url(/mobile/image-soccer-team.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-soccer-team.jpg)]" />
        <CreationsItem title="the grid" background="bg-[url(/mobile/image-grid.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-grid.jpg)]" />
        <CreationsItem title="from up above vr" background="bg-[url(/mobile/image-from-above.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-from-above.jpg)]" />
        <CreationsItem title="pocket borealis" background="bg-[url(/mobile/image-pocket-borealis.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-pocket-borealis.jpg)]" />
        <CreationsItem title="the curiosity" background="bg-[url(/mobile/image-curiosity.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-curiosity.jpg)]" />
        <CreationsItem title="make it fisheye" background="bg-[url(/mobile/image-fisheye.jpg)]" backgroundDesk="md:bg-[url(/desktop/image-fisheye.jpg)]" />
      </div>
      <a href="#" className="py-2 px-10
      border transition-colors duration-150 hover:bg-this-black hover:text-this-white md:hidden">SEE ALL</a>
    </section>
  );
};
