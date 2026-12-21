import { Button } from "@/components/ui/button";
import { columns } from "@/pages/cluster/Columns";
import { DataTable } from "@/pages/cluster/Datatable";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Link } from "react-router-dom";
import { useGetClusterQuery } from "@/services/cluster.services";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";

const FormSchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "All"]),
});
const raiseToast = (
  msg: string,
  variant: "default" | "destructive" | null | undefined
) =>
  toast({
    title: msg,
    variant,
  });

const ClusterList = () => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      status: "All",
    },
  });
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const { data, isError, error } = useGetClusterQuery(
    {
      limit: 10,
      page,
      status: status,
    },
    { refetchOnMountOrArgChange: true }
  );

  useEffect(() => {
    if (isError) {
      raiseToast(error?.response?.data?.message, "destructive");
    }
  }, [isError, error?.response?.data?.message]);

  const onSelect = (e: any) => {
    setStatus(e);
  };

  return (
    <div className="container mx-auto py-10 bg-white min-h-screen">
      <h1 className="font-bold text-lg mb-5">Cluster List</h1>
      <div className="flex justify-between items-center mb-5">
        <Form {...form}>
          <form
            // onSubmit={form.handleSubmit(onSubmit)}
            className=" md:w-1/4"
          >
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
            {/* //   )}
            // /> */}
          </form>
          <Link to="/cluster/create">
            <Button
              size="lg"
              className=" bg-customColors-primary_dark hover:bg-customColors-primary_semi_dark mt-12 h-12 "
              variant="default"
            >
              Add Cluster
            </Button>
          </Link>
        </Form>
      </div>
      {data?.data?.length > 0 ? (
        <DataTable
          columns={columns}
          data={data?.data}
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

export default ClusterList;
