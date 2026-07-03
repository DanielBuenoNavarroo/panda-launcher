import { getCurrentWindow } from "@tauri-apps/api/window";
import { Cog, Minus, X } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTranslation } from "react-i18next";
import { transType } from "@/i18n";
import { JSX } from "react";

const Topbar = () => {
  const { t } = useTranslation("main");

  const minimize = () => {
    const currentWindow = getCurrentWindow();
    currentWindow.minimize();
  };
  const close = () => {
    const currentWindow = getCurrentWindow();
    currentWindow.close();
  };

  type actionsType = {
    label: "settings" | "minimize" | "close";
    icon: JSX.Element;
    onClick?: () => void;
  }[];

  const actions: actionsType = [
    {
      label: "settings",
      icon: <Cog className="text-white" width={22} />,
    },
    {
      label: "minimize",
      icon: <Minus className="text-white" width={22} />,
      onClick: minimize,
    },
    {
      label: "close",
      icon: <X className="text-white" width={22} />,
      onClick: close,
    },
  ];

  return (
    <div
      data-tauri-drag-region
      className="w-full fixed top-0 right-0 z-50 flex items-center justify-end pt-6 pr-6"
    >
      <div className="flex items-center justify-center gap-4">
        {actions.map(({ label, icon, onClick }) => (
          <Tooltip key={label}>
            <TooltipTrigger onClick={onClick}>
              <div className="rounded-full w-10 h-10 flex items-center justify-center bg-black/80 hover:bg-stone-800/80 shadow-sm shadow-stone-600">
                {icon}
              </div>
            </TooltipTrigger>
            <TooltipContent
              side="bottom"
              className="py-3 select-none"
              variant="dark"
            >
              {t(($: transType) => $.main[label])}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  );
};

export default Topbar;
