'use client'

import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Rubik } from "next/font/google"
import { Input } from '../ui/input'
import { transferCoinOwnership } from '@/lib/actions/coin.actions'

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const TransferOwnershipDialog = ({ coinId }: { coinId: string }) => {

    const [loading, setLoading] = React.useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const [WalletAddresses, setWalletAddresses] = useState({
        newWalletAddress: "",
        confirmWalletAddress: ""
    });

    const isFormValid =
        WalletAddresses.newWalletAddress.length === 44 &&
        WalletAddresses.confirmWalletAddress.length === 44 &&
        WalletAddresses.newWalletAddress === WalletAddresses.confirmWalletAddress;

    const handleTransferOwnership = async () => {
        if (!isFormValid) {
            alert("Please enter matching valid wallet addresses.");
            return;
        }

        setLoading(true);

        try {
            await transferCoinOwnership(coinId, WalletAddresses.newWalletAddress);
            setStatus("success");
            setWalletAddresses({ newWalletAddress: "", confirmWalletAddress: "" });
        } catch (err) {
            alert("Error transferring ownership: " + (err instanceof Error ? err.message : "Unknown error"));
            setStatus("error");
            setWalletAddresses({ newWalletAddress: "", confirmWalletAddress: "" });
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog>
            <DialogTrigger>
                <div className={`h-20 w-80 text-[28px] font-bold text-red-500 border-4 border-red-500 hover:bg-red-500 hover:text-white rounded-2xl bg-white flex justify-center items-center`}>Transfer Ownership</div>
            </DialogTrigger>
            {status === "idle" && <DialogContent className={`w-[560px] h-[550px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px] pb-6 pt-1">Transfer Coin Ownership</DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div className="flex flex-col gap-3">
                    <p className="text-[25px] text-black font-bold">New Wallet Address:</p>
                    <Input
                        value={WalletAddresses.newWalletAddress}
                        onChange={(e) => setWalletAddresses({ ...WalletAddresses, newWalletAddress: e.target.value })}
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        placeholder="New Wallet Address" />
                    {WalletAddresses.newWalletAddress.length !== 44 && (
                        <p className="text-red-500">Wallet address must be 44 characters long</p>
                    )}
                </div>
                <div className="flex flex-col gap-3">
                    <p className="text-[25px] text-black font-bold">Confirm Wallet Address:</p>
                    <Input
                        value={WalletAddresses.confirmWalletAddress}
                        onChange={(e) => setWalletAddresses({ ...WalletAddresses, confirmWalletAddress: e.target.value })}
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        placeholder="Confirm Wallet Address" />
                    {WalletAddresses.confirmWalletAddress.length !== 44 && (
                        <p className="text-red-500">Wallet address must be 44 characters long</p>
                    )}
                </div>
                <div className="flex justify-center items-center">
                    <button className="h-15 w-70 bg-[#155DFC] text-white rounded-md mt-4 font-bold text-[25px]" onClick={handleTransferOwnership} disabled={loading}>
                        {loading ? "Transferring..." : "Transfer Ownership"}
                    </button>
                </div>
            </DialogContent >}
            {status === "success" && <DialogContent className={`w-[400px] h-[200px] flex flex-col justify-center items-center gap-6 ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px] pb-6 pt-1">Success!</DialogTitle>
                </DialogHeader>
                <p className="text-[20px] text-black">Ownership transferred successfully.</p>
            </DialogContent>}
            {status === "error" && <DialogContent className={`w-[400px] h-[200px] flex flex-col justify-center items-center gap-6 ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px] pb-6 pt-1">Error</DialogTitle>
                </DialogHeader>
                <p className="text-[20px] text-black">Error transferring ownership.</p>
            </DialogContent>}
        </Dialog >
    )
}

export default TransferOwnershipDialog
