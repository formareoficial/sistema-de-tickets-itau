import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { ModeToggle } from "./mode-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { SidebarTrigger } from "./ui/sidebar";

export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <h2 className="text-lg hidden sm:block">
          Bem vindo! <span className="font-semibold">Vinicius Rubia</span>
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <ModeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="lg"
              className="pr-2! bg-muted rounded-full pl-1.5!"
            >
              <Avatar>
                <AvatarImage
                  src="https://avatars.githubusercontent.com/u/81399576?v=4"
                  alt="Vinicius Rubia"
                />
                <AvatarFallback>VR</AvatarFallback>
              </Avatar>
              <span>Vinicius Rubia</span>
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel>Siga-me</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <a href="https://github.com/Vinicius-Rubia" target="_blank">
                GitHub
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a
                href="https://www.linkedin.com/in/vinicius-rubia/"
                target="_blank"
              >
                Linkedin
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild variant="destructive">
              <Link to="/">
                Sair
                <DropdownMenuShortcut>
                  <LogOut />
                </DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
