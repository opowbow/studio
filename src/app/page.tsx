
"use client";

import { useState } from "react";
import type { Student, Item, Transaction } from "@/app/lib/types";
import { initialItems } from "@/app/lib/data";
import { useToast } from "@/hooks/use-toast";

import { Header } from "@/components/Header";
import { AdminPanel } from "@/components/game/AdminPanel";
import { StudentList } from "@/components/game/StudentList";
import { Storefront } from "@/components/game/Storefront";
import { ItemVisualizationModal } from "@/components/game/ItemVisualizationModal";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const initialStudent: Student = {
    id: `student-joan-byers`,
    name: "Joan Byers",
    wallet: 10,
    transactions: [{
        id: `tx-initial-joan`,
        type: "initial",
        description: "Initial deposit",
        amount: 10,
        date: new Date().toISOString(),
    }],
    color: '#f97316', // orange-500
    justUpdated: undefined
};

const animationColors = ["#ef4444", "#22c55e", "#eab308", "#a855f7", "#ec4899", "#3b82f6"];

export default function Home() {
  const [students, setStudents] = useState<Student[]>([initialStudent]);
  const [items, setItems] = useState<Item[]>(initialItems);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(initialStudent.id);
  const [isBankRunning, setIsBankRunning] = useState(false);
  const [priceAnimationColorIndex, setPriceAnimationColorIndex] = useState(0);
  const { toast } = useToast();
  const [visualizingItem, setVisualizingItem] = useState<Item | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);


  const handleAddStudent = (name: string, color: string) => {
    if (name.trim() === "") {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Student name cannot be empty.",
      });
      return;
    }
    if (students.some(s => s.name.toLowerCase() === name.trim().toLowerCase())) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "A student with this name already exists.",
        });
        return;
    }

    const newStudentId = `student-${Date.now()}`;
    const initialTransaction: Transaction = {
      id: `tx-${Date.now()}`,
      type: "initial",
      description: "Initial deposit",
      amount: 10,
      date: new Date().toISOString(),
    };
    const newStudent: Student = {
      id: newStudentId,
      name: name.trim(),
      wallet: 10,
      transactions: [initialTransaction],
      color,
      justUpdated: 'positive'
    };
    setStudents((prev) => [...prev, newStudent]);
    setSelectedStudentId(newStudentId);

    setTimeout(() => {
        setStudents(prev => prev.map(s => s.id === newStudentId ? {...s, justUpdated: undefined} : s));
    }, 1500)
  };

  const handlePrintMoney = async () => {
    if (students.length === 0) {
      toast({
        variant: "destructive",
        title: "No Students",
        description: "Add at least one student before printing money.",
      });
      return;
    }

    setIsBankRunning(true);

    const inflationTransaction: Omit<Transaction, 'id' | 'date'> = {
        type: 'inflation',
        description: 'Central Bank printed money',
        amount: 10
    };

    setStudents(prev =>
      prev.map(s => ({
        ...s,
        wallet: s.wallet + 10,
        transactions: [
          {...inflationTransaction, id: `tx-${s.id}-${Date.now()}`, date: new Date().toISOString()},
          ...s.transactions
        ],
        justUpdated: 'positive'
      }))
    );
    
    // Increase prices by 50%
    setItems(prevItems => {
      return prevItems.map(item => {
        const newPrice = Math.ceil(item.price * 1.5);
        if (newPrice > item.price) {
          return { ...item, price: newPrice, priceJustChanged: true };
        }
        return { ...item, price: newPrice, priceJustChanged: false };
      });
    });

    setPriceAnimationColorIndex((prevIndex) => (prevIndex + 1) % animationColors.length);

    setIsBankRunning(false);
    setTimeout(() => {
      setStudents(prev => prev.map(s => ({ ...s, justUpdated: undefined })));
    }, 1500);
  };

  const handlePriceChange = (itemId: string, amount: number) => {
    setItems(prevItems =>
      prevItems.map(item => {
        if (item.id === itemId) {
          const newPrice = Math.max(0, item.price + amount); // Ensure price doesn't go below 0
          return { ...item, price: newPrice, priceJustChanged: amount > 0 };
        }
        return item;
      })
    );
     // Trigger animation color change on manual price update
     if(amount > 0) {
        setPriceAnimationColorIndex((prevIndex) => (prevIndex + 1) % animationColors.length);
     }
  };

  const handlePurchase = (itemId: string) => {
    if (!selectedStudentId) {
        toast({ variant: "destructive", title: "No student selected", description: "Please select a student to make a purchase." });
        return;
    }

    const student = students.find(s => s.id === selectedStudentId);
    const item = items.find(i => i.id === itemId);

    if (!student || !item) {
        toast({ variant: "destructive", title: "Error", description: "Could not find student or item." });
        return;
    }
    
    if (item.stock <= 0) {
      toast({ variant: "destructive", title: "Out of Stock", description: `${item.name} is out of stock.` });
      return;
    }

    if (student.wallet < item.price) {
        toast({ variant: "destructive", title: "Insufficient Funds", description: `${student.name} does not have enough coins.` });
        return;
    }

    const purchaseTransaction: Transaction = {
        id: `tx-purchase-${Date.now()}`,
        type: 'purchase',
        description: `Bought ${item.name}`,
        amount: -item.price,
        date: new Date().toISOString(),
    };

    setStudents(prev => prev.map(s => 
        s.id === selectedStudentId ? {
            ...s,
            wallet: s.wallet - item.price,
            transactions: [purchaseTransaction, ...s.transactions],
            justUpdated: 'negative'
        } : s
    ));

    setItems(prev => prev.map(i => 
        i.id === itemId ? {...i, popularity: i.popularity + 1, stock: i.stock - 1} : i
    ));

    setTimeout(() => {
        setStudents(prev => prev.map(s => s.id === selectedStudentId ? {...s, justUpdated: undefined} : s));
    }, 1500);
  };
  
  const handleVisualizeItem = (item: Item) => {
    setVisualizingItem(item);
  };

  const handleResetGame = () => {
    setIsResetConfirmOpen(false);
    
    // Reset items to their initial state
    setItems(initialItems.map(item => ({...item, priceJustChanged: false})));

    // Reset students' wallets and transactions
    setStudents(prevStudents => 
      prevStudents.map(student => ({
        ...student,
        wallet: 10,
        transactions: [{
          id: `tx-reset-${student.id}-${Date.now()}`,
          type: 'initial',
          description: 'Game reset - Initial deposit',
          amount: 10,
          date: new Date().toISOString(),
        }],
        justUpdated: 'positive'
      }))
    );
    
    // Reset animation color
    setPriceAnimationColorIndex(0);

    toast({
        title: "Game Reset",
        description: "The classroom economy has been reset to its starting state.",
    });

    setTimeout(() => {
        setStudents(prev => prev.map(s => ({ ...s, justUpdated: undefined })));
    }, 1500);
  };

  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const priceAnimationColor = animationColors[priceAnimationColorIndex];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <Storefront 
              items={items} 
              selectedStudent={selectedStudent} 
              onPurchase={handlePurchase} 
              onVisualize={handleVisualizeItem}
              priceAnimationColor={priceAnimationColor} 
              onPriceChange={handlePriceChange}
            />
          </div>
          <div className="lg:col-span-1 space-y-8">
            <AdminPanel 
              onAddStudent={handleAddStudent} 
              onPrintMoney={handlePrintMoney} 
              isBankRunning={isBankRunning}
              onResetGame={() => setIsResetConfirmOpen(true)}
            />
            <StudentList students={students} selectedStudentId={selectedStudentId} onSelectStudent={setSelectedStudentId} />
          </div>
        </div>
      </main>
      <ItemVisualizationModal 
        isOpen={!!visualizingItem} 
        onClose={() => setVisualizingItem(null)}
        item={visualizingItem}
      />
      <AlertDialog open={isResetConfirmOpen} onOpenChange={setIsResetConfirmOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to reset the game?</AlertDialogTitle>
            <AlertDialogDescription>
                This will reset all student wallets to 10 coins and all item prices to their original values. This action cannot be undone.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleResetGame}>Yes, Reset Game</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
