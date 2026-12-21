import ClusterList from ".";
import AddCluster from "./addCluster";

export const clusterRoutes = [
  {
    path: "/cluster/list",
    element: ClusterList,
  },
  { path: "/cluster/create", element: AddCluster },
];
