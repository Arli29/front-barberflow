import { Bell, Menu, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";

interface AppHeaderProps {
  onMenuToggle: () => void;
}

const AppHeader = ({ onMenuToggle }: AppHeaderProps) => {
  return (
    <header className="h-14 sm:h-16 border-b border-border bg-background flex items-center justify-between px-3 sm:px-6">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors">
          <Menu className="w-5 h-5 text-muted-foreground" />
        </button>
        <div className="relative hidden sm:block w-full max-w-sm lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar clientes, citas..."
            className="pl-10 bg-secondary border-0"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="sm:hidden p-2 rounded-lg hover:bg-accent transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
        </button>
        <button className="relative p-2 rounded-lg hover:bg-accent transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <span className="text-sm font-medium text-foreground hidden sm:inline">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
