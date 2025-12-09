"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus, Banknote } from "lucide-react";

type AdminPanelProps = {
  onAddStudent: (name: string) => void;
  onPrintMoney: () => void;
  isBankRunning: boolean;
};

export function AdminPanel({ onAddStudent, onPrintMoney, isBankRunning }: AdminPanelProps) {
  const [studentName, setStudentName] = useState("");

  const handleAddClick = () => {
    onAddStudent(studentName);
    setStudentName("");
  };

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Teacher Controls</CardTitle>
        <CardDescription>Manage students and simulate economic events.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="student-name">New Student Name</Label>
          <div className="flex gap-2">
            <Input
              id="student-name"
              placeholder="e.g., Ada Lovelace"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddClick()}
            />
            <Button onClick={handleAddClick} aria-label="Add new student">
              <Plus className="mr-2 h-4 w-4" /> Add
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onPrintMoney} disabled={isBankRunning} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          {isBankRunning ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Banknote className="mr-2 h-4 w-4" />
          )}
          {isBankRunning ? "Simulating Inflation..." : "Print More Money"}
        </Button>
      </CardFooter>
    </Card>
  );
}
