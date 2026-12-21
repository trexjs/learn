export const sidebarConfig = [
  {
    title: "Dashboard",
    pages: [{ name: "Overview", route: "/dashboard-overview" }],
  },
  {
    title: "User Management",
    pages: [
      { name: "Manager", route: "/manager" },
      { name: "Kothakar", route: "/kothakar" },
    ],
  },
  {
    title: "Cluster",
    pages: [{ name: "Cluster List", route: "/cluster/list" }],
  },
  {
    title: "Content Management",
    pages: [
      { name: "Approval", route: "/cms/approval" },
      { name: "Archive", route: "/cms/archive" },
      { name: "Shorts List", route: "/cms/shorts-list" },
      { name: "Video List", route: "/cms/video-list" },
      { name: "Picture List", route: "/cms/pictures" },
    ],
  },
  {
    title: "Onboarding",
    pages: [
      { name: "Onboard Manager", route: "/onboard/manager" },
      { name: "Onboard Kothakar", route: "/onboard/kothakar" },
    ],
  },
];
