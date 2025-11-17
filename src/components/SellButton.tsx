import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const SellButton = () => {
  return (
    <Button 
      size="lg"
      className="fixed bottom-20 right-4 z-40 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 sm:h-auto sm:w-auto sm:px-6 sm:rounded-full"
    >
      <Plus className="h-6 w-6 sm:mr-2" />
      <span className="hidden sm:inline">Sell Item</span>
    </Button>
  );
};

export default SellButton;
