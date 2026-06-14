import { Rubik } from "next/font/google"
import React from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTrigger, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { transactions, type Transaction } from "@/lib/abc";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

type TransactionProps = {
    tx: any;
    trigger: React.ReactNode;
};

//Get date from string
function toDate(v: string | Date): Date {
    return v instanceof Date ? v : new Date(v);
}

// To make dat of the format (Month Day, Year)
function formatDate(d: Date) {
    const month = d.toLocaleString("en-US", { month: "short" });
    const day = d.getDate();
    const year = d.getFullYear();

    const suffix = (day: number) => {
        if (day >= 11 && day <= 13) {
            return "th";
        }
        const lastDigit = day % 10;
        if (lastDigit === 1) {
            return "st";
        } else if (lastDigit === 2) {
            return "nd";
        } else if (lastDigit === 3) {
            return "rd";
        }
        return "th";
    };
    return `${month} ${day}${suffix(day)}, ${year}`;
}

const TransactionSum: React.FC<TransactionProps> = ({ tx, trigger }: TransactionProps) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent className={`h-225 w-170 bg-[#FAFAFB] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="h-15 w-full flex flex-col justify-center">
                        <p className="text-[40px] font-bold text-black">Transaction Info</p>
                    </DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Name of Coin:</p>
                        <div className="h-[50px] bg-[#E6E6EF] rounded-lg flex items-center pl-3 text-[25px]">{tx.CoinId.name ?? ""}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Symbol of Coin:</p>
                        <div className="h-[50px] bg-[#E6E6EF] rounded-xl flex items-center pl-3 text-[25px]">{tx.CoinId.symbol}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Number of Tokens:</p>
                        <div className="h-[50px] bg-[#E6E6EF] rounded-xl flex items-center pl-3 text-[25px]">{Number(tx.amount).toLocaleString()}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Date of Transaction:</p>
                        <div className="h-[50px] bg-[#E6E6EF] rounded-xl flex items-center pl-3 text-[25px]">{formatDate(toDate(tx.createdAt))}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Destination wallet ID:</p>
                        <div className="h-[50px] bg-[#E6E6EF] rounded-xl flex items-center pl-3 text-[20px]">{tx.userWallet}</div>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <div className={`h-15 w-full flex items-center justify-center ${rubikFont.className}`}>
                            <Button className="h-15 w-60 text-[30px] bg-[#155DFC] text-white">Done</Button>
                        </div>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default TransactionSum
