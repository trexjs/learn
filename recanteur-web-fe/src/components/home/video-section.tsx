import { tumbnailsList } from "@/utils/dummy-data";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
};

export const VideoSection = ({ title }: Props) => {
  const navigate = useNavigate();

  return (
    <>
      <section className="">
        <div className="py-5 px-2">
          <h1 className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white">
            {title}
          </h1>

          <div className="px-5 w-full grid grid-cols-4 gap-8 mt-8">
            {tumbnailsList?.map((image) => {
              return (
                <div onClick={() => navigate(`/cms/video-list/${image.id}`)}>
                  <span className="group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 flex-grow">
                    <img
                      // src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80"
                      src={image?.url}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-900/25 to-gray-900/5"></div>
                  </span>
                  <div className="mt-2">
                    <h1 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
                      Here's My Story
                    </h1>

                    <p className="mt-1 text-gray-500 capitalize dark:text-gray-300">
                      In our neighborhood, women lament inadequate healthcare,
                      rallying for change.
                    </p>
                  </div>
                </div>
              );
            })}

            {/* <div>
              <span className="group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1693680501357-a342180f1946?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
            <div>
              <span className="group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1693680501357-a342180f1946?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
            <div>
              <span className="group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1693680501357-a342180f1946?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
            <div>
              <span className="group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1693680501357-a342180f1946?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
            <div>
              <span className="group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 pt-40 flex-grow">
                <img
                  src="https://images.unsplash.com/photo-1693680501357-a342180f1946?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
          </div>
        </div>
      </section>
    </>
  );
};
