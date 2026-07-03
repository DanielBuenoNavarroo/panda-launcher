import { Globe } from "lucide-react";
import Topbar from "./common/TopBar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

type Props = {
  children: React.ReactNode;
};

const MainLayout = ({ children }: Props) => {
  return (
    <TooltipProvider>
      <main className="w-full min-h-screen bg-white/20 rounded-3xl p-3 flex items-stretch justify-between gap-2 select-none">
        <Topbar />
        <div className="w-24 bg-[#222222] rounded-3xl shadow-lg shadow-stone-800 flex items-center flex-col pt-6 px-4.25">
          {/* TODO: logo */}
          <Globe height={40} width={40} className="text-white" />
          <Tooltip>
            <TooltipTrigger>
              <div className="w-full size-16 aspect-square border-2 hover:border-stone-400 mt-6 rounded-lg transition-all duration-400"></div>
            </TooltipTrigger>
            <TooltipContent
              side="right"
              className="py-3 select-none text-black shadow-2xl shadow-black"
              variant="light"
              sideOffset={8}
            >
              Game 1
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="w-full bg-stone-300 rounded-3xl shadow-lg shadow-stone-800">
          {children}
        </div>
      </main>
    </TooltipProvider>
  );
};

export default MainLayout;
