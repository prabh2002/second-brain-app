import { LinkedInIcon } from "../icons/LinkedInIcon";
import { LinkIcon } from "../icons/LinkIcon";
import { XIcon } from "../icons/XIcon";
import { YouTubeIcon } from "../icons/YouTubeIcon";
import { SidebarItem } from "./SidebarItem";
import { BrainIcon } from "../icons/BrainIcon";

export function Sidebar() {
    return <div className="h-screen bg-white border-r border-grey-600 w-64 fixed left-0 top-0">
        <div className="flex text-2xl font-bold p-4 items-center">
            <div className="text-purple-600 pr-2">
                <BrainIcon></BrainIcon>
            </div>
            Second Brain
        </div>
        <div className="pt-4">
            <SidebarItem text="Twitter" icon={<XIcon/>}></SidebarItem>
            <SidebarItem text="YouTube" icon={<YouTubeIcon/>}></SidebarItem>
            <SidebarItem text="LinkedIN" icon={<LinkedInIcon/>}></SidebarItem>
            <SidebarItem text="Other Links" icon={<LinkIcon/>}></SidebarItem>

        </div>
    </div>
}