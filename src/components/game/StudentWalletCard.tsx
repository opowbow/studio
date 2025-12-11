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
            case 'initial': return <ArrowDown className="h-4 w-4 text-green-500" />;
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
        isSelected ? "border-primary ring-2 ring-primary bg-card" : "hover:bg-card/90"
      )}
      style={{ backgroundColor: isSelected ? undefined : student.color, borderColor: isSelected ? undefined : student.color }}
    >
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
            <User className={cn("h-5 w-5", isSelected ? 'text-primary' : 'text-white')} />
            <p className={cn("font-bold font-headline", isSelected ? '' : 'text-white')}>{student.name}</p>
            </div>
            {isSelected && (
                <div className={cn("flex items-center text-lg font-mono font-bold p-1 rounded-md", flashClass, isSelected ? '' : 'text-white')}>
                    <Coins className={cn("mr-2 h-5 w-5", isSelected ? 'text-yellow-500' : 'text-yellow-300')} />
                    {student.wallet}
                </div>
            )}
        </div>

        {isSelected && (
            <Accordion type="single" collapsible className="w-full mt-2">
                <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className={cn("py-1 text-sm hover:no-underline [&[data-state=open]>svg]:text-primary", isSelected ? '' : 'text-white/80 hover:text-white')}>
                    Transaction History
                </AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-2 pt-2 max-h-48 overflow-y-auto">
                        {student.transactions.map(tx => (
                            <div key={tx.id} className="flex justify-between items-center text-xs p-2 rounded-md bg-background/80">
                                <div className="flex items-center gap-2">
                                    {getTransactionIcon(tx.type)}
                                    <div className={isSelected ? '' : 'text-white'}>
                                        <p className="font-semibold">{tx.description}</p>
                                        <p className={isSelected ? 'text-muted-foreground' : 'text-white/70'}>{format(parseISO(tx.date), "MMM d, yyyy 'at' h:mm a")}</p>
                                    </div>
                                </div>
                                <Badge variant={tx.amount > 0 ? "default" : "destructive"} className={cn(tx.amount > 0 ? 'bg-green-500 text-white' : '')}>
                                    {tx.amount > 0 ? '+' : ''}{tx.amount}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </AccordionContent>
                </AccordionItem>
            </Accordion>
        )}
    </div>
  );
}
