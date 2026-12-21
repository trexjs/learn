import { ApprovalListPage } from "./approval";
import ApprovalDetailsPage from "./approval/details-page";
import ArchivePage from "./archive";
import { PicturesList } from "./pictures";
import { PictureDetails } from "./pictures/picture-details";
import { ShortsList } from "./shorts";
import { ShortDetails } from "./shorts/shorts-details";
import { VideosList } from "./video";
import { VideoDetails } from "./video/video-details";

export const cmsRoutes = [
  {
    path: "/cms/approval",
    element: ApprovalListPage,
  },
  {
    path: "/cms/approval/:id",
    element: ApprovalDetailsPage,
  },
  {
    path: "/cms/archive",
    element: ArchivePage,
  },
  {
    path: "/cms/video-list",
    element: VideosList,
  },
  {
    path: "/cms/video-list/:id",
    element: VideoDetails,
  },
  {
    path: "/cms/shorts-list",
    element: ShortsList,
  },

  {
    path: "/cms/shorts-list/:id",
    element: ShortDetails,
  },
  {
    path: "/cms/pictures",
    element: PicturesList,
  },
  {
    path: "/cms/pictures/:id",
    element: PictureDetails,
  },
];
