import { PictureSection } from "@/components/home/pictures-section";
import { ShortsSection } from "@/components/home/shorts-section";
import { VideoSection } from "@/components/home/video-section";

type Props = {};

const Home = (props: Props) => {
  return (
    <div className="bg-white dark:bg-gray-900">
      <VideoSection title="Latest Videos" />
      <ShortsSection title="Latest Shorts" />
      <PictureSection title="Latest Pictures" />
    </div>
  );
};

export default Home;
