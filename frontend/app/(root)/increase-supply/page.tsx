'use client'

import { Input } from "@/components/ui/input";
import { Rubik } from "next/font/google"
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { ICoin } from "@/lib/types";
import { getCoinById, getRecipientAddress, mintCoinSupply } from "@/lib/actions/coin.actions";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const Page = () => {

    const searchParams = useSearchParams();
    const [paramsId, setParamsId] = useState("");
    const [loading, setLoading] = useState(false);
    const [detailsFilled, setDetailsFilled] = useState({
        cardholderName: "",
        cardNumber: "",
        expirationDate: "",
        cvv: ""
    });

    useEffect(() => {
        const query = searchParams.get("query") ?? "";
        setParamsId((query).toString());
    }, [searchParams]);

    const [supply, setSupply] = useState(0);
    const [coin, setCoin] = useState<null | ICoin>(null);
    const [recipientWallet, setRecipientWallet] = useState("");
    const router = useRouter();

    useEffect(() => {
        const fetchCoinById = async () => {
            const coinData = await getCoinById(paramsId);
            setCoin(coinData);
        };

        if (paramsId){
            fetchCoinById();
        }
    }, [paramsId]);

    useEffect(() => {
        getRecipientAddress().then((r) => setRecipientWallet(r.address)).catch(() => {});
    }, []);

    const handleIncreaseSupply = async () => {
        if (!coin || supply <= 0 || !recipientWallet) return;

        setLoading(true);
        try {
            const idempotencyKey = `supply_${paramsId}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
            await mintCoinSupply(paramsId, {
                amount: supply.toString(),
                userWallet: recipientWallet,
                idempotencyKey,
            });
            router.push('/dashboard');
        } catch (err) {
            console.error(err);
            alert(err instanceof Error ? err.message : "Failed to increase supply");
        } finally {
            setLoading(false);
        }
    }

    const fillDummyDetails = () => {
        setDetailsFilled({
            cardholderName: "John Doe",
            cardNumber: "4111111111111111",
            expirationDate: "12/25",
            cvv: "123"
        });
    }

    return (
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            <div className="h-320 w-700 bg-gradient-to-t from-[#48A2E1] via-[#3357B5] to-[#4223A4] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                <div className="h-full w-full rounded-[25px] flex flex-col overflow-hidden">
                    <div className="h-40 w-full flex flex-row border-b-2 border-gray-300">
                        <Link href={'/'} className="h-full w-130 flex flex-row justify-center items-center gap-6 cursor-pointer">
                            <div className="h-35 w-35 rounded-full p-5 bg-white">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[60px] font-bold text-white">Pylix</p>
                        </Link>
                    </div>
                    <div className="h-280 w-full flex flex-row justify-center items-center gap-[100px] bg-gradient-to-r from-[#033fa8] via-[#00113b] to-[#00113b]">
                        <div className="w-[650px] h-[700px] rounded-2xl bg-white flex flex-col items-center">
                            <div className="mr-auto w-full px-7 py-4 text-[30px] font-bold border-b-2 border-gray-300">Increasing Supply</div>
                            <p className="text-[25px] mt-5">Increasing token supply for {coin?.name} Coin</p>
                            <div className="w-2/3 flex flex-col justify-center items-center gap-4">
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">Current Supply:</p>
                                    <div className="text-[25px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg">{coin?.initialSupply?.toLocaleString()}</div>
                                </div>
                                <Image src="/down.svg" alt="arrow down" width={50} height={50} className="mt-7" />
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">Increase Supply:</p>
                                    <Input type="number" className="text-[25px] h-[60px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg" placeholder="1,000,000 SRNA" onChange={(e) => setSupply(Number(e.target.value))} />
                                </div>
                                <p className="px-5 py-2 bg-blue-600 text-[25px] text-white font-bold rounded-md mt-7">Total supply price: ${(supply * 0.003).toFixed(2)}</p>
                            </div>
                        </div>
                        <Image src="/right.svg" className="rotate-270" alt="arrow right" width={80} height={80} />
                        <div className="w-[700px] h-[1050px] rounded-2xl bg-white flex flex-col justify-center items-center">
                            <div className="mr-auto w-full flex flex-row items-center gap-4 px-7 py-4 text-[30px] font-bold border-b-2 border-gray-300">
                                <p>Checkout</p>
                                <p onClick={fillDummyDetails} className="bg-blue-600 text-[17px] text-center h-[30px] text-white px-2 rounded-md cursor-pointer">Fill dummy details</p>
                            </div>
                            <div className="w-2/3 flex flex-col justify-center items-center gap-4">
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">Cardholder Name:</p>
                                    <input type="text" className="text-[25px] h-[60px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg" placeholder="John Doe" value={detailsFilled.cardholderName} onChange={(e) => setDetailsFilled({...detailsFilled, cardholderName: e.target.value})} />
                                </div>
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">Card Number:</p>
                                    <input type="text" className="text-[25px] h-[60px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg" placeholder="1234 5678 9012 3456" value={detailsFilled.cardNumber} onChange={(e) => setDetailsFilled({...detailsFilled, cardNumber: e.target.value})} />
                                </div>
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">Expiration Date:</p>
                                    <input type="text" className="text-[25px] h-[60px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg" placeholder="MM/YY" value={detailsFilled.expirationDate} onChange={(e) => setDetailsFilled({...detailsFilled, expirationDate: e.target.value})} />
                                </div>
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">CVV:</p>
                                    <input type="text" className="text-[25px] h-[60px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg" placeholder="123" value={detailsFilled.cvv} onChange={(e) => setDetailsFilled({...detailsFilled, cvv: e.target.value})} />
                                </div>
                                <div className="mt-7 mr-auto w-full gap-2 flex flex-col">
                                    <p className="text-[30px] font-bold mb-2">Total:</p>
                                    <div className="text-[25px] w-full bg-[#e6e6ef] px-4 py-3 rounded-lg">${(supply * 0.003).toFixed(2)}</div>
                                </div>
                                <div className="mt-10 bg-blue-600 text-[25px] text-white font-bold rounded-md px-10 py-3 cursor-pointer" onClick={handleIncreaseSupply}>{loading ? "Processing..." : "Submit Payment"}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default Page;
