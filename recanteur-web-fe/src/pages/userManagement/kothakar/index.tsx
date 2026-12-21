import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import _ from "lodash";

import { columns } from "@/pages/userManagement/kothakar/Columns";
import { DataTable } from "@/pages/cluster/Datatable";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
// import { useGetClusterQuery } from "@/services/cluster.services";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import {
  useGetKothakarListQuery,
  useSearchKothakarMutation,
} from "@/services/kothakar.services";

const FormSchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "All"]),
});
const searchSchema = z.object({
  search: z.string(),
});
const raiseToast = (
  msg: string,
  variant: "default" | "destructive" | null | undefined
) =>
  toast({
    title: msg,
    variant,
  });

const KothakarList = () => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      status: "All",
    },
  });
  const searchForm = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      search: "",
    },
  });
  const [searchValue, setSearchValue] = useState("");
  const [apiData, setApiData] = useState([]);
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const { data, isError, error } = useGetKothakarListQuery(
    {
      page,
      limit: 10,
    },
    { refetchOnMountOrArgChange: true }
  );
  const [
    searchKothakar,
    { data: searchResults, isError: searchIsError, error: searchError },
  ] = useSearchKothakarMutation();

  useEffect(() => {
    if (isError) {
      raiseToast(error?.response?.data?.message, "destructive");
    }
    if (searchIsError) {
      raiseToast(searchError?.response?.data?.message, "destructive");
    }
  }, [
    isError,
    searchIsError,
    searchError?.response?.data?.message,
    error?.response?.data?.message,
  ]);

  const onSelect = (e: any) => {
    setStatus(e);
  };
  useEffect(() => {
    if (searchValue.length > 0)
      searchKothakar({
        searchTerm: searchValue,
      });
  }, [searchKothakar, searchValue]);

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
      <h1 className="font-bold text-lg mb-5">Kothakar List</h1>
      <div className="flex justify-between items-center mb-5">
        <Form {...form}>
          <form className=" md:w-1/4">
            <FormItem>
              <FormLabel>Filter By Status</FormLabel>
              <Select onValueChange={onSelect} defaultValue={status}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="INACTIVE">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          </form>
        </Form>
        <Form {...searchForm}>
          <FormField
            control={searchForm.control}
            name="search"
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
        <DataTable
          columns={columns}
          data={apiData}
          setPage={setPage}
          totalRows={data?.meta}
          page={page}
        />
      ) : (
        <div className="flex justify-center items-center h-64 border-customColors-secondary_gray border-2 rounded-sm">
          <h1>No Data</h1>
        </div>
      )}
    </div>
  );
};

export default KothakarList;
