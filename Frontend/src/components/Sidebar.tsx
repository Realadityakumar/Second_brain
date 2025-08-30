import { Logo } from "../icons/Logo";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar(){
    return(
        <>
        <div className="fixed w-72 border-r-2 top-0 left-0 h-screen bg-white border-gray-400  pl-6 ">
            <div className="flex text-2xl pt-4 items-center">
                <div className="text-purple-600 pr-2">
                <Logo/>
                </div>
                Second Brain
                
            </div>
            <div className="pt-4 pl-4">
            <SidebarItem text="Twitter" icon={<TwitterIcon/>}/>
            <SidebarItem text="Youtube" icon={<YoutubeIcon/>}/>
            </div>
        </div>
        </>
    )
}