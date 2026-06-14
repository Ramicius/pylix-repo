'use client'

import type { ICoin } from '@/lib/types';
import React, { useEffect, useState } from 'react'
import Sparkline from './Sparkline';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Rubik } from 'next/font/google';
import { Button } from '../ui/button';
import Link from 'next/link';
import { getMintingAuthorityAddress } from '@/lib/actions/coin.actions';

type CoinDialogProps = {
    coin: ICoin;
}

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const CoinDialog = ({ coin }: CoinDialogProps) => {

    const [address, setAddress] = useState("");
    const [startFetching, setStartFetching] = useState(false);

    useEffect(() => {
        async function getAddress() {
            const mintingAuthority = await getMintingAuthorityAddress();
            console.log("MINTING AUTHORITY: ", mintingAuthority);
            setAddress(mintingAuthority.address);
        }
        if (startFetching && !address) {
            getAddress();
        }
    }, [startFetching]);

    return (
        <Dialog>
            <DialogTrigger>
                <div className="h-[290px] w-[400px]  bg-white rounded-lg" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey' }} onClick={()=> setStartFetching(true)}>
                    <div className="h-[110px] w-full flex items-center flex-row">
                        <div className="h-full w-[200px] flex justify-center items-center flex-col px-[14px] gap-1 overflow-hidden">
                            <p className="text-[35px] font-bold text-black">${coin.symbol}</p>
                            <p className="text-[20px] font-normal text-black">{coin.name}</p>
                        </div>
                        <div className="h-[110px] w-[3px] bg-gray-300"></div>
                        <div className="h-full w-[200px] flex justify-center items-center flex-col px-[14px] gap-1">
                            <p className="text-[25px] font-normal text-black">${(Math.random() * (0.05 - 0.01) + 0.01).toFixed(5)}</p>
                            <p className="text-[20px] font-bold text-green-700">+{(Math.random() * (5 - 1) + 1).toFixed(2)}%</p>
                        </div>
                    </div>
                    <div className="h-[90px] w-full bg-white flex justify-center items-center border-t-2 border-b-2 border-gray-300 py-2">
                        <Sparkline coinId={coin._id} />
                    </div>
                    <div className="h-[100px] w-full flex items-center flex-row">
                        <div className="h-full w-[200px] flex justify-center items-center flex-col px-[14px] gap-1">
                            <p className="text-[18px] font-bold text-black">Total Tokens</p>
                            <p className="text-[20px] font-bold text-black">{Number(coin.initialSupply).toLocaleString()}</p>
                        </div>
                        <div className="h-[100px] w-[3px] bg-gray-300"></div>
                        <div className="h-full w-[200px] flex justify-center items-center flex-col px-[14px] gap-1">
                            <p className="text-[18px] font-bold text-black">Distributed</p>
                            <p className="text-[20px] font-bold text-green-700">{(Number(coin?.currentSupply)).toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </DialogTrigger>
            <DialogContent className={`h-[1000px] w-[800px] bg-[#FAFAFB] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="h-15 w-full flex flex-col justify-center">
                        <p className="text-[40px] font-bold text-black">Coin Info</p>
                    </DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Name of Coin:</p>
                        <div className="h-[50px] bg-[#e6e6ef] rounded-lg flex items-center px-2 py-1 text-[20px]">{coin.name}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Symbol of Coin:</p>
                        <div className="h-[50px] bg-[#e6e6ef] rounded-xl flex items-center px-2 py-1 text-[20px]">{coin.symbol}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Coin ID:</p>
                        <div className="h-[50px] bg-[#e6e6ef] rounded-xl flex items-center px-2 py-1 text-[20px]">{coin._id}</div>
                    </div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">Remaining Number of Tokens:</p>
                        <div className="h-[50px] bg-[#e6e6ef] rounded-xl flex items-center px-2 py-1 text-[20px]">{Number(coin.initialSupply) - Number(coin.currentSupply)}</div>
                    </div>
                    <div className="h-[150px] w-full bg-white flex justify-center items-center border-t-2 border-b-2 border-gray-300 py-2 my-6">
                        <Sparkline coinId={coin._id} />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        {/* When the user clicks the “Increase Token Supply” button, the website shall allow the user to increase token supply. */}
                        <div className="h-20 w-full flex justify-center items-center gap-5">
                            {coin.authorities.mint == address && <div className={`h-15 w-full flex justify-center items-center ${rubikFont.className}`}>
                                <Link href={`/increase-supply?query=${coin._id}`} className="h-15 w-70 text-[25px] bg-blue-600 text-white font-bold cursor-pointer flex justify-center items-center rounded-md">Increase Supply</Link>
                            </div>}
                            {coin.authorities.mint != address && <div className={`h-15 w-full flex justify-center items-center ${rubikFont.className}`}>
                                <div className="h-15 w-70 text-[25px] bg-red-600 text-white font-bold flex justify-center items-center rounded-md">Can't Increase Supply</div>
                            </div>}
                        </div>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default CoinDialog