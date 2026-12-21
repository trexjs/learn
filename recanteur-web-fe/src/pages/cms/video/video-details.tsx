import { VideoSection } from "@/components/home/video-section";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const tags = ["doctor", "healthcare", "hospitals", "mothers"];

export function VideoDetails() {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };
  const disableRightClick = (e: any) => {
    e.preventDefault();
  };
  return (
    <div className="bg-white dark:bg-gray-900 p-5 ">
      <button onClick={() => navigate(-1)} className="p-2 flex items-center">
        <ArrowLeft />
      </button>
      {/* video player */}
      <div className="flex justify-center items-center">
        <video
          width="80%"
          poster="https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780146/Women_s_Day_2024_lhqm8h.jpg"
          ref={videoRef}
          onPlay={handlePlay}
          onPause={handlePause}
          controls
          controlsList="nodownload"
          onContextMenu={disableRightClick}
        >
          <source
            src="https://res.cloudinary.com/dmefaiwlu/video/upload/v1713780146/Women_s_Day_2024_lhqm8h.mp4"
            type="video/mp4"
          />
        </video>

        {isPlaying && (
          <div className="absolute top-0 right-0 m-4 text-white pointer-events-none">
            <p className="text-md bg-black bg-opacity-50 p-1">Recanteur</p>
          </div>
        )}
      </div>

      {/* video details */}
      <div className="ml-2">
        <h3 className="my-5 font-bold text-xl">Here's My Story</h3>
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
        <p className="flex my-5 ">
          {tags.map((tag) => {
            return (
              <>
                <p className="font-medium ms-3">#{tag}</p>
              </>
            );
          })}
        </p>
      </div>

      {/* Related videos */}
      <div className="">
        <VideoSection title="Related videos" />
      </div>
    </div>
  );
}
