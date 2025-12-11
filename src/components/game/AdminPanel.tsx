
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Banknote, ChevronDown, RotateCcw } from "lucide-react";
import { walletColors } from "@/app/lib/colors";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";


type AdminPanelProps = {
  onAddStudent: (name: string, color: string) => void;
  onPrintMoney: () => void;
  isBankRunning: boolean;
  onResetGame: () => void;
};

export function AdminPanel({ onAddStudent, onPrintMoney, isBankRunning, onResetGame }: AdminPanelProps) {
  const [studentName, setStudentName] = useState("");
  const [selectedColor, setSelectedColor] = useState(walletColors[0]);
  const [isOpen, setIsOpen] = useState(false);

  const handleAddClick = () => {
    onAddStudent(studentName, selectedColor);
    setStudentName("");
    // We could optionally close the panel after adding a student
    // setIsOpen(false);
  };

  return (
    <Card className="shadow-md">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CardHeader>
          <CollapsibleTrigger className="flex justify-between items-center w-full text-left">
            <div>
              <CardTitle className="font-headline text-xl">Teacher Controls</CardTitle>
              <CardDescription>Manage students and economy.</CardDescription>
            </div>
            <ChevronDown className={cn("h-6 w-6 transition-transform", isOpen && "rotate-180")} />
          </CollapsibleTrigger>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="space-y-6">
            <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold">Add New Student</h3>
                <div className="space-y-2">
                    <Label htmlFor="student-name">Student Name</Label>
                    <div className="flex gap-2">
                        <Input
                        id="student-name"
                        placeholder="e.g., Ada Lovelace"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddClick()}
                        />
                        <Button onClick={handleAddClick} aria-label="Add new student" size="sm">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Student Wallet Color</Label>
                    <div className="flex flex-wrap gap-2">
                        {walletColors.map(color => (
                            <button
                                key={color}
                                type="button"
                                className={cn(
                                    "h-8 w-8 rounded-full border-2 transition-transform",
                                    selectedColor === color ? "ring-2 ring-primary ring-offset-2 scale-110" : "hover:scale-110",
                                    color
                                )}
                                style={{ backgroundColor: color.startsWith('bg-') ? undefined : color}}
                                onClick={() => setSelectedColor(color)}
                                aria-label={`Select color ${color}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <Separator />
            
            <div className="space-y-4">
                 <h3 className="font-semibold">Economic Controls</h3>
                 <Button 
                    onClick={onPrintMoney} 
                    disabled={isBankRunning} 
                    className="w-full text-lg font-bold relative overflow-hidden" 
                    style={{ backgroundColor: 'hsl(142.1 76.2% 36.3%)', color: 'hsl(0 0% 98%)' }}
                >
                {isBankRunning ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Banknote className="mr-2 h-4 w-4" />
                )}
                
                <span className="z-10 relative">
                    {isBankRunning ? "Simulating..." : "Print More Money"}
                </span>

                {!isBankRunning && (
                    <div className="absolute inset-0 pointer-events-none">
                        <span className="currency-symbol" style={{'--i': 1} as React.CSSProperties}>$</span>
                        <span className="currency-symbol" style={{'--i': 2} as React.CSSProperties}>€</span>
                        <span className="currency-symbol" style={{'--i': 3} as React.CSSProperties}>£</span>
                        <span className="currency-symbol" style={{'--i': 4} as React.CSSProperties}>¥</span>
                        <span className="currency-symbol" style={{'--i': 5} as React.CSSProperties}>$</span>
                        <span className="currency-symbol" style={{'--i': 6} as React.CSSProperties}>€</span>
                    </div>
                )}
                </Button>
                <Button onClick={onResetGame} variant="destructive" className="w-full text-lg font-bold bg-neutral-300 hover:bg-neutral-400 text-neutral-800">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Game
                </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
