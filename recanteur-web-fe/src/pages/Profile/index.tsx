import React, { useEffect, useMemo, useState } from "react";
import * as Avatar from "@radix-ui/react-avatar";
import { ArrowLeftCircleIcon } from "lucide-react";
import { useGetProfileQuery } from "@/services/profile.services";
import _ from "lodash";
import { useNavigate } from "react-router-dom";

interface ProfileProps {
  name: string;
  gender: string;
  mobile: string;
  photoUrl: string;
}

const ProfilePage: React.FC<ProfileProps> = () => {
  const [user, setUser] = useState("");
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();

  const getInfo = async () => {
    const userValue = (await localStorage.getItem("user")) as string;
    const userIdValue = (await localStorage.getItem("userId")) as string;
    setUser(userValue);
    setUserId(userIdValue);
  };

  const { data } = useGetProfileQuery({ user, id: userId });
  useEffect(() => {
    getInfo();
  }, []);

  const memoizedData = useMemo(() => data?.data, [data]);

  return (
    <div
      className="container mx-auto p-4 bg-white"
      style={{ minHeight: "80vh" }}
    >
      <div className="flex items-center ">
        <ArrowLeftCircleIcon
          onClick={() => navigate(-1)}
          className="text-customColors-primary_semi_dark mr-3"
        />

        <h1 className="font-bold text-lg"> Profile </h1>
      </div>
      <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center px-10 pt-4">
        <div className="md:w-96 md:mr-6 mb-4 md:mb-0">
          <Avatar.Root className="inline-flex align-middle items-center content-center overflow-hidden select-none outline-none sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full">
            <Avatar.Image
              src={memoizedData?.photo}
              alt="Colm Tuite"
              className="rounded-[inherit] w-full h-full object-cover outline-none"
            />
            <Avatar.Fallback
              className="min-w-56 min-h-56 md:w-72  md:h-72 rounded-full bg-customColors-primary_dark text-white flex items-center justify-center text-3xl"
              delayMs={600}
            >
              {memoizedData?.name ? memoizedData?.name[0] : "P"}
            </Avatar.Fallback>
          </Avatar.Root>
        </div>
        <div className="md:flex-1 md:ml-10">
          <div className="flex flex-wrap items-center align-middle mb-3">
            <h2 className="text-md font-semibold text-gray-600 ">
              Name : &nbsp;
            </h2>
            <p className="text-md font-semibold  lg:ml-3">
              {memoizedData?.name}
            </p>
          </div>
          <div className="flex flex-wrap  items-center align-middle mb-3">
            <h2 className="text-md font-semibold text-gray-600">
              Gender :&nbsp;
            </h2>
            <p className="text-md font-semibold  lg:ml-3">
              {memoizedData?.gender && _.capitalize(memoizedData?.gender)}
            </p>
          </div>
          <div className="flex flex-wrap  items-center align-middle mb-3">
            <h2 className="text-md font-semibold text-gray-600">
              Role :&nbsp;
            </h2>
            <p className="text-md font-semibold  lg:ml-3">
              {_.capitalize(user)}
            </p>
          </div>
          <div className="flex flex-wrap items-center align-middle mb-3">
            <h2 className="text-md font-semibold text-gray-600">
              Email :&nbsp;
            </h2>
            <p className="text-md font-semibold  lg:ml-3">
              {memoizedData?.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center align-middle mb-3">
            <h2 className="text-md font-semibold text-gray-600">
              Mobile :&nbsp;
            </h2>
            <p className="text-md font-semibold  lg:ml-3">
              {memoizedData?.mobile}
            </p>
          </div>
          {memoizedData?.associated_clusters && (
            <div className="flex flex-wrap items-center align-middle mb-3">
              <h2 className="text-md font-semibold text-gray-600">
                Assigned Cluster :&nbsp;
              </h2>
              <p className="text-md font-semibold  lg:ml-3">
                {memoizedData?.associated_clusters.length > 0
                  ? memoizedData?.associated_clusters.join(", ")
                  : "--"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
