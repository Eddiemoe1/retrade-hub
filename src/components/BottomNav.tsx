import { Home, Compass, MessageCircle, User } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const navItems = [
  { name: "Home", icon: Home, path: "/" },
  { name: "Explore", icon: Compass, path: "/explore" },
  { name: "Messages", icon: MessageCircle, path: "/messages" },
  { name: "Profile", icon: User, path: "/profile" },
];

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex items-center justify-around h-16 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className="flex flex-col items-center justify-center gap-1 py-2 px-3 text-muted-foreground transition-colors hover:text-primary"
              activeClassName="text-primary font-medium"
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs">{item.name}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
