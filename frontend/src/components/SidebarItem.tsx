import type { ReactElement } from "react";

export function SidebarItem({text, icon}: {
    text: string;
    icon: ReactElement;
}) {
    return <div className="flex text-gray-500 pl-4 items-center cursor-pointer mb-1 hover:scale-105 hover:bg-grey-400 active:scale-95 transition-all duration-200 mx-2 rounded">
        <div className="p-2">
            {icon}
        </div> 
        <div className="p-2">
            {text}
        </div>
         
    </div>
}