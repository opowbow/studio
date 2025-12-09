"use client";

import { format, parseISO } from 'date-fns';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Student } from "@/app/lib/types";
import { Coins, User, ArrowDown, ArrowUp, ShoppingBag } from "lucide-react";

type StudentWalletCardProps = {
  student: Student;
  isSelected: boolean;
  onSelect: () => void;
};

export function StudentWalletCard({ student, isSelected, onSelect }: StudentWalletCardProps) {
    const flashClass = student.justUpdated === 'positive' ? 'flash-positive' : student.justUpdated === 'negative' ? 'flash-negative' : '';
  
    const getTransactionIcon = (type: Student['transactions'][0]['type']) => {
        switch(type) {
            case 'initial': return <ArrowDown className="h-4 w-4 text-accent" />;
            case 'inflation': return <ArrowUp className="h-4 w-4 text-blue-500" />;
            case 'purchase': return <ShoppingBag className="h-4 w-4 text-destructive" />;
            default: return null;
        }
    }

  return (
    <div
      onClick={onSelect}
      className={cn(
        "border rounded-lg p-4 cursor-pointer transition-all duration-300",
        isSelected ? "bg-primary/10 border-primary ring-2 ring-primary" : "bg-card hover:bg-card/90"
      )}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <User className="h-5 w-5 text-primary" />
          <p className="font-bold font-headline">{student.name}</p>
        </div>
        <div className={cn("flex items-center text-lg font-mono font-bold p-1 rounded-md", flashClass)}>
          <Coins className="mr-2 h-5 w-5 text-yellow-500" />
          {student.wallet}
        </div>
      </div>
      <Accordion type="single" collapsible className="w-full mt-2">
        <AccordionItem value="item-1" className="border-b-0">
          <AccordionTrigger className="py-1 text-sm hover:no-underline [&[data-state=open]>svg]:text-primary">
            Transaction History
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 pt-2 max-h-48 overflow-y-auto">
                {student.transactions.map(tx => (
                    <div key={tx.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-secondary/50">
                        <div className="flex items-center gap-2">
                           {getTransactionIcon(tx.type)}
                           <div>
                                <p className="font-semibold">{tx.description}</p>
                                <p className="text-muted-foreground">{format(parseISO(tx.date), "MMM d, yyyy 'at' h:mm a")}</p>
                           </div>
                        </div>
                        <Badge variant={tx.amount > 0 ? "default" : "destructive"} className={cn(tx.amount > 0 ? 'bg-accent text-accent-foreground' : '')}>
                           {tx.amount > 0 ? '+' : ''}{tx.amount}
                        </Badge>
                    </div>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
