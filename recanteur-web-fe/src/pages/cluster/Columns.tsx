/* eslint-disable array-callback-return */
// import { MoreHorizontal } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ColumnDef } from "@tanstack/react-table";

// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
import dayjs from "dayjs";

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

export const columns: ColumnDef<Cluster>[] = [
  {
    accessorKey: "name",
    header: "Cluster Name",
    cell: ({ row }) => {
      const name: any = row.getValue("name");

      return <div className="text-xs ">{name}</div>;
    },
  },
  {
    accessorKey: "contact_person_name",
    header: "Contact Person Name",
    cell: ({ row }) => {
      const contact_person_name: any = row.getValue("contact_person_name");

      return <div className="text-xs ">{contact_person_name}</div>;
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
    accessorKey: "createdAt",
    header: "Created Date",
    cell: ({ row }) => {
      const date: any = row.getValue("createdAt");
      const formatted = dayjs(date).format("MMM DD, YYYY");

      return <div className="text-xs font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "expiry_date",
    header: "Expiry Date",
    cell: ({ row }) => {
      const date: any = row.getValue("expiry_date");
      const formatted = dayjs(date).format("MMM DD, YYYY");

      return <div className="text-xs font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status: any = row.getValue("status");

      return (
        <div
          className={`font-medium text-xs ${
            status.toLowerCase() === "active"
              ? "text-green-400"
              : "text-red-400"
          } `}
        >
          {status}
        </div>
      );
    },
  },
  {
    accessorKey: "associated_managers",
    header: "Associated Manager",
    cell: ({ row }) => {
      const associated_managers: any = row.getValue("associated_managers");
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className={`font-medium text-xs  `}>
                {associated_managers?.length > 0
                  ? associated_managers?.length
                  : "--"}
              </div>
            </TooltipTrigger>
            {associated_managers?.length > 0 && (
              <TooltipContent>
                {associated_managers?.map((manager: any) => {
                  return <p key={manager?.name}>{manager?.name}</p>;
                })}
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    accessorKey: "associated_kothakars",
    header: "Total Kothakar",
    cell: ({ row }) => {
      console.log("ROWS", row);
      const associated_kothakars: any = row.getValue("associated_kothakars");
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className={` text-xs  `}>
                {associated_kothakars?.length > 0
                  ? associated_kothakars.length
                  : "--"}
              </div>
            </TooltipTrigger>
            {associated_kothakars?.length > 0 && (
              <TooltipContent>
                {associated_kothakars?.map((kothakar: any) => {
                  return <p key={kothakar?.name}>{kothakar?.name}</p>;
                })}
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  // {
  //   id: "actions",
  //   header: "Actions",
  //   cell: ({ row }) => {
  //     const payment = row.original;

  //     return (
  //       <DropdownMenu>
  //         <DropdownMenuTrigger asChild>
  //           <Button variant="ghost" className="h-8 w-8 p-0">
  //             <span className="sr-only">Open menu</span>
  //             <MoreHorizontal className="h-4 w-4" />
  //           </Button>
  //         </DropdownMenuTrigger>
  //         <DropdownMenuContent align="end">
  //           <DropdownMenuLabel>Actions</DropdownMenuLabel>
  //           <DropdownMenuItem
  //             onClick={() => navigator.clipboard.writeText(payment.id)}
  //           >
  //             Copy Cluster ID
  //           </DropdownMenuItem>
  //           <DropdownMenuSeparator />
  //           <DropdownMenuItem>Edit Cluster</DropdownMenuItem>
  //         </DropdownMenuContent>
  //       </DropdownMenu>
  //     );
  //   },
  // },
];
