import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PictureSection } from "@/components/home/pictures-section";
import { getPictureDetails } from "@/utils/dummy-data";

const tags = ["programming", "tech", "advance", "beginer"];

export function PictureDetails() {
  const navigate = useNavigate();

  const { id }: any = useParams();

  return (
    <div className="bg-white dark:bg-gray-900 p-5">
      <button onClick={() => navigate(-1)} className="p-2 flex items-center">
        <ArrowLeft />
        go back
      </button>
      {/* picture */}
      <div className="relative">
        <div className="">
          <span className="w-full h-full group relative flex flex-col overflow-hidden rounded-lg px-4 pb-4 flex-grow">
            <img
              src={getPictureDetails(id)}
              alt=""
              className="h-full w-full  group-hover:scale-105 transition-transform duration-500 ease-in-out"
            />
            <div className="bg-gradient-to-b from-gray-900/25 to-gray-900/5"></div>
          </span>
        </div>
      </div>

      {/* picture details */}
      <div className="">
        <h3 className="my-5 font-bold text-xl">My Life Experiences</h3>
        <p className="font-normal">
          In the heart of our neighborhood, amidst bustling streets and lively
          chatter, lies a silent struggle—poor healthcare. I, a woman of this
          community, bear witness to the agony of mothers, the frailty of
          elders, and the desperation of the sick. Our clinics lack resources,
          our hospitals overflow, and our pleas for aid fall on indifferent
          ears. Countless nights are spent in anguish, seeking solace in dimly
          lit corridors. Yet, in our resilience, we find strength. We unite,
          raise our voices, and demand change. For we are not just victims; we
          are advocates, fighting for a healthier tomorrow, for all.
        </p>
        <p className="flex my-5 w-full">
          {tags.map((tag) => {
            return (
              <>
                <p className="font-medium ms-3">#{tag}</p>
              </>
            );
          })}
        </p>
      </div>

      {/* Related Picture */}
      <div className="">
        <PictureSection title="Related Pictures" />
      </div>
    </div>
  );
}
