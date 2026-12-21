import { ColumnDef } from "@tanstack/react-table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import _ from "lodash";

// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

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

      return <div className="text-xs">{_.capitalize(gender)}</div>;
    },
  },
  {
    accessorKey: "mobile",
    header: "Mobile Number",
    cell: ({ row }) => {
      const mobile: any = row.getValue("mobile");

      return <div className="text-xs">{mobile}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status: any = row.getValue("status");

      return <div className="text-xs">{status}</div>;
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
];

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
