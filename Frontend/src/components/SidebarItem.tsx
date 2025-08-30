import type { ReactElement } from "react";

interface SidebarItemProps{
    text: String;
    icon: ReactElement;
}
export function SidebarItem({text,icon}:SidebarItemProps){
    return <div className="flex text-gray-800 py-2  cursor-pointer hover:bg-gray-200 transition-all duration-200 max-w-48 rounded-md pl-2">
        <div className="pr-2 ">
            {icon}
        </div>
        <div className="">
            {text}
        </div>
    </div>

}