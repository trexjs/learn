import { DataTable } from "@/pages/cluster/Datatable";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import {
  useAssignManagerMutation,
  useGetManagerListQuery,
  useSearchManagerMutation,
} from "@/services/userMgt.services";
import { Input } from "@/components/ui/input";
import { useGetAllClusterQuery } from "@/services/cluster.services";
import { Dialog } from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import _ from "lodash";
import { DialogTrigger } from "@/components/ui/dialog";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Cluster = {
  id: string;
  name: string;
  mobile: string;
  contact_person_name: string;
  createdAt: string;
  expiry_date: string;
  associated_managers: string;
  associated_kotahkars: string;
  status: string;
};

// Schema for Filter by Cluster
const FormSchema = z.object({
  cluster: z.string(),
});

// Schema for search
const searchSchema = z.object({
  searchTerm: z.string(),
});

const raiseToast = (
  msg: string,
  variant: "default" | "destructive" | null | undefined
) =>
  toast({
    title: msg,
    variant,
  });

export const ApprovalListPage = () => {
  const navigate = useNavigate();
  // Form initialization for filter by cluster
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      cluster: "none",
    },
  });

  // Form Intialization for search
  const searchForm = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      searchTerm: "",
    },
  });

  const [cluster, setCluster] = useState("");
  const [page, setPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [apiData, setApiData] = useState([]);

  const { data: clusterData } = useGetAllClusterQuery("");
  const [selectedManager, setSelectedManager] = useState({ name: "", id: "" });

  // Get manager list api
  const { data, isError, error, refetch } = useGetManagerListQuery(
    {
      page,
      limit: 10,
      cluster_id: cluster,
    },
    { refetchOnMountOrArgChange: true }
  );
  const [
    assignManager,
    {
      isLoading,
      isSuccess,
      isError: isDataAssigningError,
      error: dataAssigningError,
    },
  ] = useAssignManagerMutation();

  // Search Manager api
  const [
    searchManager,
    { data: searchResults, isError: searchIsError, error: searchError },
  ] = useSearchManagerMutation();

  // Handle selected manager info on manager selection

  const columns: ColumnDef<Cluster>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => {
        const name: any = row.getValue("name");

        return <div className="text-xs ">{name}</div>;
      },
    },
    {
      accessorKey: "gender",
      header: "Gender",
      cell: ({ row }) => {
        const gender: string = row.getValue("gender");

        return <div className="text-xs ">{_.capitalize(gender)}</div>;
      },
    },
    {
      accessorKey: "mobile",
      header: "Mobile Number",
      cell: ({ row }) => {
        const mobile: any = row.getValue("mobile");

        return <div className="text-xs ">{mobile}</div>;
      },
    },
    {
      accessorKey: "associated_clusters",
      header: "Associated Cluster",
      cell: ({ row }) => {
        const associatedCluster: any = row.getValue("associated_clusters");

        const clusterNames = associatedCluster.map(
          (ele: { name: string }) => ele.name
        );
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-xs font-medium">
                  {associatedCluster?.length > 0
                    ? associatedCluster?.length
                    : "--"}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{clusterNames?.join(", ")}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      },
    },
    {
      accessorKey: "photo",
      header: "Photo",
      cell: ({ row }) => {
        const photo: any = row.getValue("photo");

        return <img src={photo} alt="" className=" w-20" />;
      },
    },
    {
      accessorKey: "_id",
      header: "Actions",
      cell: ({ row }) => {
        const clickedRow = (obj: any) => {
          navigate(`/cms/approval/${obj.id}`);
          setSelectedManager(obj);
        };
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DialogTrigger
                onClick={() =>
                  clickedRow({
                    name: row.getValue("name"),
                    id: row.getValue("_id"),
                  })
                }
              >
                <DropdownMenuItem>Details</DropdownMenuItem>
              </DialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  useEffect(() => {
    if (isError) {
      raiseToast(error?.response?.data?.message, "destructive");
    }
    if (searchIsError) {
      raiseToast(searchError?.response?.data?.message, "destructive");
    }
  }, [
    isError,
    error?.response?.data?.message,
    searchIsError,
    searchError?.response?.data?.message,
  ]);
  useEffect(() => {
    if (isDataAssigningError) {
      raiseToast(dataAssigningError?.response?.data?.message, "destructive");
    }
    if (isSuccess) {
      raiseToast("Cluster Successfully assigned to the manager", "default");
      refetch();
    }
  }, [
    dataAssigningError?.response?.data?.message,
    isDataAssigningError,
    isSuccess,
    refetch,
  ]);

  const onSelect = (e: any) => {
    setCluster(e);
  };

  useEffect(() => {
    if (searchValue.length > 0)
      searchManager({
        searchTerm: searchValue,
      });
  }, [searchManager, searchValue]);

  useEffect(() => {
    if (
      searchValue.length !== 0 &&
      searchResults?.data &&
      searchResults?.data?.length > 0
    ) {
      setApiData(searchResults?.data);
    } else {
      setApiData(data?.data);
    }
  }, [data, searchResults?.data, searchValue.length]);

  return (
    <div className="container mx-auto py-10 bg-white min-h-screen">
      <h1 className="font-bold text-xl mb-5">Approval List</h1>
      <div className="flex justify-between items-center mb-5">
        <Form {...form}>
          <form className=" md:w-1/4">
            <FormItem>
              <FormLabel>Filter By Content Type</FormLabel>
              <Select onValueChange={onSelect} defaultValue={cluster}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select content" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value={"none"}>None</SelectItem>
                  {clusterData?.data?.length > 0 &&
                    clusterData?.data?.map(
                      (ele: { _id: string; name: string }) => (
                        <SelectItem key={ele._id} value={ele?._id}>
                          {ele?.name}
                        </SelectItem>
                      )
                    )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          </form>
        </Form>

        <Form {...searchForm}>
          <FormField
            control={searchForm.control}
            name="searchTerm"
            render={({ field }) => (
              <FormItem className="md:w-1/4">
                <FormLabel>Search by name/mobile</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    onChange={(e: any) => {
                      field.onChange(e);
                      _.debounce(() => setSearchValue(e.target.value), 2000)();
                    }}
                    placeholder="Search by mobile or name"
                    className="bg-white text-black outline-none h-10"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
        </Form>
      </div>
      {apiData?.length > 0 ? (
        <Dialog>
          <DataTable
            columns={columns}
            data={apiData}
            setPage={setPage}
            totalRows={data?.meta}
            page={page}
          />

          {/* <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign cluster to manager</DialogTitle>
            </DialogHeader>
            <div className="">
              <MultiSelect
                options={options}
                selectedOptions={selectedOptions}
                onChange={handleChange}
              />
              <DialogClose
                asChild
                disabled={selectedOptions.length === 0 || isLoading}
              >
                <Button
                  disabled={selectedOptions.length === 0 || isLoading}
                  onClick={onClickAssignManager}
                  className=" bg-customColors-primary_dark hover:bg-customColors-primary_semi_dark mt-4 h-12"
                  variant="default"
                >
                  Assign
                </Button>
              </DialogClose>
            </div>
          </DialogContent> */}
        </Dialog>
      ) : (
        <div className="flex justify-center items-center h-64 border-customColors-secondary_gray border-2 rounded-sm">
          <h1>No Data</h1>
        </div>
      )}
    </div>
  );
};
