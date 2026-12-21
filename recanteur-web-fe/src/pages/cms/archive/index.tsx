import { AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PictureSection } from "@/components/home/pictures-section";
import { ShortsSection } from "@/components/home/shorts-section";
import { VideoSection } from "@/components/home/video-section";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

// Schema for Filter by content type
const FormSchema = z.object({
  contentType: z.string(),
});

export default function ArchivePage() {
  // Form initialization for filter by content type
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      contentType: "videos",
    },
  });
  const [contentType, setContentType] = useState("videos");
  const onSelect = (e: any) => {
    setContentType(e);
  };
  return (
    <div className="bg-white dark:bg-gray-900 p-5">
      <h1 className="text-xl font-medium">Archive</h1>

      <div className="my-5 w-full">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Disclamer</AlertTitle>
          <AlertDescription>
            The archived content would be auto deleted after, <b>30 days</b>
          </AlertDescription>
        </Alert>
      </div>
      <div className="items-end my-5 w-3/6">
        <Form {...form}>
          <form className="">
            <FormItem>
              <FormLabel>Select content type</FormLabel>
              <Select onValueChange={onSelect} defaultValue={contentType}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value={"videos"}>Videos</SelectItem>
                  <SelectItem value={"shorts"}>Shorts</SelectItem>
                  <SelectItem value={"pictures"}>Pictures</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          </form>
        </Form>
      </div>

      <>
        {contentType === "videos" && <VideoSection title="Latest videos" />}
        {contentType === "shorts" && <ShortsSection title="Shorts" />}
        {contentType === "pictures" && <PictureSection title="Pictures" />}
      </>
    </div>
  );
}
