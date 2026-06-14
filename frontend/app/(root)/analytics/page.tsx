"use client";

import { Rubik } from "next/font/google"
import Sidebar from "@/components/shared/Sidebar";
import Doughnut from "@/components/shared/Doughnut"
import BarChart from "@/components/shared/BarChart";
import CreateCoinDialog from "@/components/shared/CreateCoinDialog";
import CoinDialog from "@/components/shared/CoinDialog";
import type { ICoin } from '@/lib/types';
import type { ICompany } from "@/lib/types";
import { getCompanyProfile } from "@/lib/actions/company.actions";
import Sparkline from "@/components/shared/Sparkline";
import SessionChecker from "@/components/shared/SessionChecker";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { handleSignOut } from "../page";
import Image from "next/image";
import { getCoinsByCompanyId } from "@/lib/actions/coin.actions";
import TransactionSum from "@/components/shared/TransactionSum";
import TransactionPanel from "@/components/shared/TransactionPanel";
import { createDemoTransaction, getTransactionsLastWeek } from "@/lib/actions/transaction.actions";
import PerformanceLine from "@/components/shared/PerformanceLine";


const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const page = () => {

    const session = useSession();
    const router = useRouter();

    const [company, setCompany] = useState<ICompany | null>(null);
    const [coins, setCoins] = useState<any[]>([]);
    const [weekData, setWeekData] = useState<any>();
    const [selectedCoin, setSelectedCoin] = useState<any>({ index: 0, coin: null });
    const [pieChart, setPieChart] = useState({ allocated: 0, distributed: 0 })
    const [PerformanceLineData, setPerformanceLineData] = useState([0, 0, 0, 0, 0, 0, 0]);

    const bellSound = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (session.status === 'unauthenticated') {
            router.replace('/log-in');
        }
    }, [session.status, router]);

    useEffect(() => {
        if (session.status === 'authenticated') {
            const sessionEmail = (session.data?.user?.email ?? '') as string;

            async function fetchCompany() {
                const company = await getCompanyProfile();
                setCompany(company);
            }

            fetchCompany();
        }
    }, [session.status, session.data?.user?.email]);

    useEffect(() => {
        if (company) {
            async function fetchCoins() {
                const coinsData = await getCoinsByCompanyId(company?._id || '');
                setCoins(coinsData);
            }

            async function fetchWeekData() {
                const data = await getTransactionsLastWeek(company?._id || '');
                console.log(data)
                setWeekData(data);
            }

            fetchCoins();
            fetchWeekData();
        }
    }, [company]);

    if (session.status === 'loading') {
        return (
            <div className='flex w-full justify-center items-center h-screen'>
                <p className='text-xl font-semibold'>Loading...</p>
            </div>
        );
    }

    const trackNewTransactions = () => {
        const soundElement = bellSound.current;
        if (!soundElement) return;
        soundElement.pause();
        soundElement.currentTime = 0;
        soundElement.play().catch(() => { });
    }

    const createTransaction = async () => {
        try {
            await createDemoTransaction();
        } catch {
            alert("Demo transactions are only available in development mode.");
        }
    }

    {/* get how many coins we have */ }
    const coinCount = coins.length

    {/* Map the coin information to the barchart */ }
    const labels = coins.map((coin) => `$${coin.symbol}`)
    const allocated = coins.map((coin) => Number(coin.initialSupply))
    const distributed = coins.map((coin) => Number(coin.initialSupply) - Number(coin.currentSupply))

    {/* Map each coin in a DoughnutChart*/ }
    const pieLabels = ["Allocated", "Distributed"]

    const handleCoinChange = (index: number) => {
        setSelectedCoin({ index, coin: coins[index] || null });

        setPieChart({ allocated: Number(selectedCoin.coin?.initialSupply), distributed: Number(selectedCoin.coin?.currentSupply) })
        // setPieChart({ allocated: 30000, distributed: 35000 })

        // Update Performance Line Data based on selectedCoin.coin._id
        let performance = [0, 0, 0, 0, 0, 0, 0];
        for (const day in weekData) {
            const dayData = weekData[day];
            const coinData = dayData.find((item: any) => item.CoinId === coins[index]._id);
            performance[Number(day) - 1] = coinData ? coinData.count : 0;
        }
        setPerformanceLineData(performance);

    }
    console.log(selectedCoin)

    // const pieValues = [selectedCoinAllocated, selectedCoinDistributed]
    const pieColors = ["#0011E7", "#01E9EA"]
    const piehoverColors = ["#3F4CED", "40EEEF"]


    return (
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-[#ffffff] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* container for splitting the white box into three sections */}
                <div className="h-full w-full rounded-[60px] flex flex-row overflow-hidden">
                    {/* the left part of the white box */}
                    <div className="h-full w-116 flex flex-col border-r-2 border-gray-300">
                        {/* the logo and app name part */}
                        <Link href={'/'} className="h-55 w-full flex justify-center items-center flex-row gap-6">
                            <div className="h-25 w-25 rounded-full">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[50px] font-bold text-black">Pylix</p>
                        </Link>
                        {/* The profile and company name part */}
                        <div className="h-118 w-full flex justify-center items-center flex-col gap-4">
                            <div className="rounded-full" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey' }}>
                                {company && <Image src={company?.logo || '/loading.png'} height={400} width={400} alt="icon" className="h-50 w-50 rounded-full" />}
                                {!company && <Image src={"/loading.png"} height={400} width={400} alt="icon" className="h-50 w-50 rounded-full animate-spin p-10" />}
                            </div>
                            <p className={"text-[40px] font-bold text-black"}>{company?.name}</p>
                            <p className="text-[20px] font-normal text-black">{company?.email}</p>
                            <p className="text-[18px] border-2 border-gray-400 py-1 px-3 rounded-md font-normal text-black cursor-pointer" onClick={handleSignOut}>Log Out</p>
                            <SessionChecker />
                        </div>
                        {/* the list part including dashboard, analytics */}
                        <div className="h-147 w-full flex flex-col">
                            {/* menu part */}
                            <Sidebar />
                            {/* the part below the menu */}
                            <div className="h-57 w-full"></div>
                        </div>
                    </div>
                    {/*The right part of the white box */}
                    <div className="h-full w-584 bg-white flex flex-col">
                        {/*The top part of the right part */}
                        <div className="h-155 w-full flex justify-between items-center flex-row p-[70px]">
                            {/*The left part */}
                            <div className="h-130 w-380 border-2 border-gray-400 rounded-xl flex flex-col gap-3 bg-white">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">Allocated Vs. Distributed Coins</p>
                                </div>
                                <div className="h-120 w-full flex justify-center items-center">
                                    <BarChart
                                        labels={labels}
                                        allocated={allocated}
                                        distributed={distributed}
                                        allocatedTitle={"Allocated"}
                                        distributedTitle={"Distributed"}
                                        onBarClick={(index) => handleCoinChange(index)} />
                                </div>
                            </div>
                            {/*The right part */}
                            <div className="h-120 w-155 rounded-xl flex flex-col items-center justify-center bg-white gap-7">
                                <div className="relative aspect-video flex justify-center h-[450px] w-[450px]">
                                    <video className="h-70 w-full" src="/bitcoin.mp4" loop autoPlay={true} muted preload="metadata" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey', height: 400, width: 400, borderRadius: "10%" }} />
                                </div>
                                <div className="h-110 w-100 flex flex-col justify-center items-center gap-3 border-2 border-gray-400 rounded-xl">
                                    <div className="h-13 w-full flex justify-center px-3">
                                        <p className="text-[30px] font-normal text-gray-500">Number of Coins Owned</p>
                                    </div>
                                    <div className="h-14 w-full flex justify-center items-center px-3">
                                        <p className="text-[60px] font-bold text-black">{coinCount}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*The bottom part of the right part */}
                        <div className="h-170 w-full flex justify-between items-center flex-row pr-[70px] pl-[70px]">
                            {/*The right part */}
                            <div className="h-150 w-380 border-2 border-gray-400 rounded-xl flex flex-col gap-3 bg-white">
                                <div className="h-13 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">{selectedCoin ? `$${selectedCoin.coin?.symbol} Coin Performance` : "Coins Performance"}</p>
                                </div>
                                <div className="h-120 w-full flex justify-center items-center">
                                    <PerformanceLine
                                        initialData={PerformanceLineData} />
                                </div>
                            </div>
                            {/*The left part */}
                            <div className="h-150 w-155 bg-white border-2 border-gray-400 rounded-xl flex flex-col gap-7">
                                <div className="h-20 w-full flex items-center px-3">
                                    <p className="text-[30px] font-normal text-gray-500">{selectedCoin ? `$${selectedCoin.coin?.symbol} Coin Allocation` : "Coins"}</p>
                                </div>
                                <div className="h-100 w-full flex justify-center items-center">
                                    <Doughnut
                                        labels={pieLabels}
                                        values={[pieChart['allocated'], pieChart['distributed']]}
                                        colors={pieColors}
                                        hovercolors={piehoverColors}
                                    />
                                </div>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page