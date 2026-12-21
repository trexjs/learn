import { Carousel, CarouselContent } from "@/components/ui/carousel";
import { shortsList } from "@/utils/dummy-data";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
};

export const ShortsSection = ({ title }: Props) => {
  const navigate = useNavigate();

  return (
    <>
      <section className="p-5">
        <h1 className="text-2xl font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
          {title}
        </h1>

        <div className="w-full h-full mt-8">
          <Carousel className="w-full overflow-x-hidden">
            <CarouselContent className="w-full gap-8 flex flex-wrap m-2">
              {shortsList?.map((short) => {
                return (
                  <div
                    className=""
                    onClick={() => navigate(`/cms/shorts-list/${short.id}`)}
                  >
                    <span className="w-[250px] h-[450px] group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 ">
                      <img
                        // src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
                        src={short.url}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/25 to-gray-900/5"></div>
                    </span>
                    <div className="mt-2 w-[250px]">
                      <h1 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
                        Here's My Story
                      </h1>

                      <p className="mt-1 text-gray-500 dark:text-gray-300">
                        In our neighborhood, women lament inadequate healthcare,
                        rallying for change.
                      </p>
                    </div>
                  </div>
                );
              })}
              {/* <div
                className=""
                onClick={() => navigate(`/cms/shorts-list/${id}`)}
              >
                <span className="w-[250px] h-[450px] group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 ">
                  <img
                    src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-900/25 to-gray-900/5"></div>
                </span>
                <div className="mt-2">
                  <h1 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
                    sample video
                  </h1>

                  <p className="mt-1 text-gray-500 capitalize dark:text-gray-300">
                    sample description
                  </p>
                </div>
              </div>
              <div
                className=""
                onClick={() => navigate(`/cms/shorts-list/${id}`)}
              >
                <span className="w-[250px] h-[450px] group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 ">
                  <img
                    src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-900/25 to-gray-900/5"></div>
                </span>
                <div className="mt-2">
                  <h1 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
                    sample video
                  </h1>

                  <p className="mt-1 text-gray-500 capitalize dark:text-gray-300">
                    sample description
                  </p>
                </div>
              </div> */}
            </CarouselContent>
          </Carousel>
        </div>
      </section>
    </>
  );
};
