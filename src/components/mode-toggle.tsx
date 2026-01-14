import { SunIcon } from "@radix-ui/react-icons";

import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { useTheme } from "../components/theme-provider";
import { Monitor, Moon, Sun } from "lucide-react";

type ModeToggleProps = {
  mode?: boolean;
};

export function ModeToggle({ mode }: ModeToggleProps) {
  const { setTheme, theme } = useTheme();

  return (
    <>
      {mode ? (
        <div className="flex gap-2 border rounded-full items-center p-1">
          <Button
            size="icon"
            onClick={() => setTheme("light")}
            className={`rounded-full w-6 h-6   border hover:bg-slate-300 hover:text-black ${
              theme === "light"
                ? "bg-gray-300 text-black"
                : "bg-transparent text-primary"
            }`}
          >
            <SunIcon />
          </Button>
          <Button
            size="icon"
            onClick={() => setTheme("system")}
            className={`rounded-full w-6 h-6  border hover:bg-slate-300 hover:text-black ${
              theme === "system"
                ? "bg-gray-300 text-black"
                : "bg-transparent text-primary"
            }`}
          >
            <Monitor className="w-4 h-4" />
          </Button>{" "}
          <Button
            size="icon"
            onClick={() => setTheme("dark")}
            className={`rounded-full w-6 h-6  border hover:bg-slate-300 hover:text-black ${
              theme === "dark"
                ? "bg-gray-300 text-black"
                : "bg-transparent text-primary"
            }`}
          >
            <Moon className="w-4 h-4" />
          </Button>
        </div>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </>
  );
}
