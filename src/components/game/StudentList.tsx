
"use client";

import { useState } from "react";
import type { Student } from "@/app/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { StudentWalletCard } from "./StudentWalletCard";
import { Users, ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

type StudentListProps = {
  students: Student[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
};

export function StudentList({ students, selectedStudentId, onSelectStudent }: StudentListProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="shadow-md sticky top-24">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CardHeader>
          <CollapsibleTrigger className="flex justify-between items-center w-full text-left">
            <div>
              <CardTitle className="font-headline text-xl">Student Wallets</CardTitle>
              <CardDescription>Select a student to make a purchase.</CardDescription>
            </div>
            <ChevronDown className={cn("h-6 w-6 transition-transform", isOpen && "rotate-180")} />
          </CollapsibleTrigger>
        </CardHeader>
        <CollapsibleContent>
          <CardContent>
            <ScrollArea className="h-[60vh] pr-4">
                <div className="space-y-4">
                    {students.length > 0 ? students.map((student) => (
                        <StudentWalletCard
                            key={student.id}
                            student={student}
                            isSelected={student.id === selectedStudentId}
                            onSelect={() => onSelectStudent(student.id)}
                        />
                    )) : (
                        <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
                            <Users className="w-12 h-12 mb-4" />
                            <p className="font-bold">No Students Yet</p>
                            <p className="text-sm">Add students using the Teacher Controls.</p>
                        </div>
                    )}
                </div>
            </ScrollArea>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
