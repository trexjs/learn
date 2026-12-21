import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ShortsSection } from "@/components/home/shorts-section";

const tags = ["programming", "tech", "advance", "beginer"];

export function ShortDetails() {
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
    <div className="bg-white dark:bg-gray-900 p-5">
      <button onClick={() => navigate(-1)} className="p-2 flex items-center">
        <ArrowLeft />
        go back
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

      {/* Short details */}
      <div className="">
        <h3 className="my-5 font-bold text-xl">Up the hill</h3>
        <p className="font-normal">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maiores
          eaque molestias aliquid perferendis, voluptate eligendi incidunt
          consequuntur laboriosam error aliquam esse quaerat tenetur, expedita,
          ut provident quas voluptates autem ex.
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

      {/* Related Short */}
      <div className="">
        <ShortsSection title="Related Shorts" />
      </div>
    </div>
  );
}
