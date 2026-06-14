'use client'

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose
} from "@/components/ui/dialog"

import React, { useState } from 'react'
import { Input } from "../ui/input"
import { Rubik } from "next/font/google"
import Image from "next/image"
import { createCoinOnChain } from "@/lib/actions/coin.actions"

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

interface MintResponse {
    mint: string;
    ata: string;
    txSigMint: string;
}

interface CreateCoinDialogProps {
    onCoinCreated?: () => void;
}

const CreateCoinDialog = ({ onCoinCreated }: CreateCoinDialogProps) => {

    const [newCoinData, setNewCoinData] = useState({ name: "", symbol: "", supply: "" })
    const [loading, setLoading] = useState(false)
    const [copied, setCopied] = useState({ state: false, index: -1 })
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
    const [data, setData] = useState<MintResponse | null>(null)

    const handleCreateCoin = async () => {
        try {
            setLoading(true);
            const result = await createCoinOnChain({
                name: newCoinData.name,
                symbol: newCoinData.symbol.toUpperCase(),
                supply: newCoinData.supply,
            });

            setData({ mint: result.mint, ata: result.ata, txSigMint: result.txSigMint });
            setStatus("success");
            onCoinCreated?.();
        } catch {
            setStatus("error");
        } finally {
            setLoading(false);
        }
    }

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied({ state: true, index });
            setTimeout(() => {
                setCopied({ state: false, index: -1 });
            }, 2000);
        });
    }

    return (
        <Dialog>
            <DialogTrigger>
                <div className="h-17 w-75 rounded-sm bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] flex justify-center items-center ml-auto">
                    <p className="text-[27px] font-bold text-white">Create New Coin</p>
                </div>
            </DialogTrigger>
            {status === "idle" && <DialogContent className={`w-[700px] h-[800px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px] pb-6 pt-1">Create New Coin</DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div className="flex flex-col gap-3">
                    <p className="text-[25px] text-black font-bold">Name of Coin:</p>
                    <Input
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        value={newCoinData.name}
                        onChange={(e) => setNewCoinData({ ...newCoinData, name: e.target.value })}
                        placeholder="Coin Name" />
                </div>
                <div className="flex flex-col gap-3 pt-5">
                    <p className="text-[25px] text-black font-bold">Coin Symbol:</p>
                    <div className="flex flex-row items-center w-full gap-3 mb-2">
                        <p className="text-[25px]">$</p>
                        <Input
                            className="h-[60px] w-full text-[25px] placeholder:text-[25px] placeholder:lowercase uppercase bg-[#E6E6EF]"
                            value={newCoinData.symbol}
                            onChange={(e) => setNewCoinData({ ...newCoinData, symbol: e.target.value })}
                            placeholder="Coin Symbol" />
                    </div>
                </div>
                <div className="flex flex-col gap-3 pt-5">
                    <p className="text-[25px] text-black font-bold">Initial Supply:</p>
                    <Input
                        className="h-[60px] w-full text-[25px] placeholder:text-[25px] bg-[#E6E6EF]"
                        type="number"
                        value={newCoinData.supply}
                        onChange={(e) => setNewCoinData({ ...newCoinData, supply: e.target.value })}
                        placeholder="Initial Supply" />
                </div>
                <div className="flex justify-center items-center">
                    <button className="h-15 w-60 bg-[#155DFC] text-white rounded-md mt-4 font-bold text-[25px]" onClick={handleCreateCoin} disabled={loading}>
                        {loading ? "Creating..." : "Create"}
                    </button>
                </div>
            </DialogContent>}
            {status === "success" && data && <DialogContent className={`w-[550px] h-[500px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px]">Coin Created Successfully! 🎉</DialogTitle>
                </DialogHeader>
                <div className="mt-4 flex flex-col w-[450px] ml-5">
                    <p className="text-[25px] font-bold mb-1">Coin Mint Address:</p>
                    <div className="h-[50px] flex flex-row items-center justify-center border-2 border-black mb-7 rounded-md overflow-hidden">
                        <div className="w-[400px] text-[25px] overflow-hidden text-center m-2">{data.mint}</div>
                        {copied.index != 0 && <Image src="/clipboard.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" onClick={() => copyToClipboard(data.mint, 0)} />}
                        {copied.index === 0 && <Image src="/check.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" />}
                    </div>
                    <p className="text-[25px] font-bold mb-1">Coin ATA Address:</p>
                    <div className="h-[50px] flex flex-row items-center justify-center border-2 border-black mb-7 rounded-md overflow-hidden">
                        <div className="w-[400px] text-[25px] overflow-hidden text-center m-2">{data.ata}</div>
                        {copied.index != 1 && <Image src="/clipboard.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" onClick={() => copyToClipboard(data.ata, 1)} />}
                        {copied.index === 1 && <Image src="/check.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" />}
                    </div>
                    <p className="text-[25px] font-bold mb-1">Transaction Signature:</p>
                    <div className="h-[50px] flex flex-row items-center justify-center border-2 border-black mb-7 rounded-md overflow-hidden">
                        <div className="w-[400px] text-[25px] overflow-hidden text-center m-2">{data.txSigMint}</div>
                        {copied.index != 2 && <Image src="/clipboard.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" onClick={() => copyToClipboard(data.txSigMint, 2)} />}
                        {copied.index === 2 && <Image src="/check.svg" alt="Copy Icon" width={50} height={24} className="cursor-pointer bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] p-1" />}
                    </div>
                </div>
            </DialogContent>}
            {status === "error" && <DialogContent className={`w-[500px] h-[250px] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="text-[30px]">Error Creating Coin ❌</DialogTitle>
                    <DialogDescription className="text-[20px]">We apologize, some unexpected error occurred.</DialogDescription>
                </DialogHeader>
                <div>
                    <button className="h-[50px] w-full bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] text-white rounded-md mt-4 font-bold text-[25px]" onClick={() => { setStatus("idle"); setData(null); setNewCoinData({ name: "", symbol: "", supply: "" }) }}>
                        Try Again
                    </button>
                </div>
            </DialogContent>}
        </Dialog>
    )
}

export default CreateCoinDialog
