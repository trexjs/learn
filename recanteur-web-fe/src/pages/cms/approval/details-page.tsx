import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShareLinkButton } from "./components/share-link";
import { AlertSettings } from "./components/alert-settings";
import { RejectContent } from "./components/reject-content";
import { GuidelinesSheet } from "./components/guidelines-sheet";

export default function ApprovalDetailsPage() {
  return (
    <div className="container w-full mx-auto py-10 min-h-screen">
      <div className="flex w-full p-2 bg-white max-w-xs text-center">
        <img
          className="object-cover object-center w-full h-5/6 mx-auto rounded-lg"
          src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=739&q=80"
          alt="avatar"
        />

        <div className="mx-2 w-full">
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-200">
            Ahmed Omer
          </h3>
          <span className="mt-1 font-medium text-gray-600 dark:text-gray-300">
            CEO
          </span>
          <div className="mx-2 w-full">
            <GuidelinesSheet />
          </div>
        </div>
      </div>

      <Tabs defaultValue="account" className="w-full mt-5">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="1">Overview</TabsTrigger>
          <TabsTrigger value="2">Edit Content</TabsTrigger>
          <TabsTrigger value="3">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="1">
          <div className="w-full h-full bg-white p-3">
            <h1 className="text-2xl font-medium">Overview</h1>
            <div className="mt-2 flex font-normal">
              <span>Video length:</span>
              <p>30 sec</p>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="2">
          <Card>
            <CardHeader>
              <CardTitle>Edit content</CardTitle>
              <CardDescription>
                Change video information, like title, description etc.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="current">Title</Label>
                <Input id="current" type="password" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="new">description</Label>
                <Input id="new" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="3">
          <div className="w-full h-full bg-white p-3">
            <h1 className="text-2xl font-medium">Settings</h1>
            <div className="mt-2 flex font-normal">
              <AlertSettings />
            </div>
            <div className="mt-2 flex font-normal">
              <span>Video length:</span>
              <p>30 sec</p>
            </div>
            <div className="mt-2">
              <h1 className="text-lg font-medium">Reject video</h1>
              <RejectContent />
            </div>
            <div className="mt-2">
              <h1 className="text-lg font-medium">Copy video link</h1>
              <ShareLinkButton />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
