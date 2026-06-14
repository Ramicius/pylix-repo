"use client";

import { Rubik } from "next/font/google"
import React, { use, useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { getCoinsByCompanyId, getMintingAuthorityAddress } from "@/lib/actions/coin.actions";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import type { ICompany, ICoin } from "@/lib/types";
import { getCompanyProfile, updateCompanyDetails, updateCompanyPassword } from "@/lib/actions/company.actions";
import Image from "next/image";
import { Input } from "../ui/input";
import TransferOwnershipDialog from "./TransferOwnershipDialog";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

export default function SettingsPage() {

    const [tab, setTab] = useState("account")
    const inputRef = useRef<HTMLInputElement | null>(null);

    const [mintingAddress, setMintingAddress] = useState("")
    const [editAccountMode, setEditAccountMode] = useState(false)
    const [coins, setCoins] = useState([])
    const [loading, setLoading] = useState(false)

    const session = useSession();
    const router = useRouter();

    const [company, setCompany] = useState<ICompany | null>(null);
    const [editCompanyData, setEditCompanyData] = useState<any>({
        name: company?.name || '',
        email: company?.email || '',
        oldPassword: '',
        newPassword: '',
        logo: company?.logo || ''
    });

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
                setEditCompanyData({
                    name: company?.name || '',
                    email: company?.email || '',
                    oldPassword: '',
                    newPassword: '',
                    logo: company?.logo || ''
                });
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

            fetchCoins();
        }
    }, [company]);

    useEffect(() => {
        async function getAddress() {
            const mintingAuthority = await getMintingAuthorityAddress();
            console.log("MINTING AUTHORITY: ", mintingAuthority);
            setMintingAddress(mintingAuthority.address);
        }
        if (!mintingAddress){
            getAddress();
        }
    }, []);

    if (session.status === 'loading') {
        return (
            <div className='flex w-full justify-center items-center h-screen'>
                <p className='text-xl font-semibold'>Loading...</p>
            </div>
        );
    }

    const toggleTab = (tab: string) => {
        setTab(tab)
    }

    // Function to handle saving edited company info
    const handleSavingInfo = async () => {
        setLoading(true);
        try {
            if (editCompanyData.newPassword) {
                await updateCompanyPassword(editCompanyData.newPassword);
            }
            const res = await updateCompanyDetails({
                name: editCompanyData.name,
                email: editCompanyData.email,
                logo: editCompanyData.logo,
            });
            setCompany(res);
            setEditAccountMode(false);
        } finally {
            setLoading(false);
        }
    }

    const openFilePicker = () => {
        inputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Preview locally
        const url = URL.createObjectURL(file);
        // clean up the URL object
        if (url.startsWith('blob:')) {
            URL.revokeObjectURL(url);
        }
    };

    return (
        <div className={`h-full w-584 bg-gradient-to-r from-white via-blue-100 to-[#4c339d] flex flex-col items-center gap-9 ${rubikFont.className}`}>
            {/* the top part of the right part */}
            <div className="h-[110px] w-[600px] flex flex-row justify-center items-center gap-1 mt-8 rounded-4xl bg-gradient-to-r from-[#48A2E1] via-[#3357B5] to-[#4223A4] border-4 border-[#4223A4] overflow-hidden">
                <div className={`${tab === "account" ? 'bg-white h-[110px] w-[300px] text-[30px] text-[#4223A4] font-bold flex justify-center items-center rounded-4xl cursor-pointer' : 'h-[110px] w-[300px] text-[30px] text-white font-bold flex justify-center items-center cursor-pointer'}`} onClick={() => toggleTab("account")}>Account Settings</div>
                <div className={`${tab === "coin" ? 'bg-white h-[110px] w-[300px] text-[30px] text-[#4223A4] font-bold flex justify-center items-center cursor-pointer rounded-4xl' : 'h-[110px] w-[300px] text-[30px] text-white flex justify-center items-center font-bold cursor-pointer'}`} onClick={() => toggleTab("coin")}>Coin Settings</div>
            </div>
            {tab === "account" &&
                <div className={`h-250 w-200 bg-gray-100 rounded-4xl flex flex-col items-center  ${rubikFont.className}`} style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                    {!editAccountMode &&
                        <><div className="h-20 w-full flex items-center">
                            <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Name:</p>
                        </div>
                            <p className={`text-[30px] px-5 py-1 text-black w-11/12 border-4 border-gray-400 rounded-xl`}>{company?.name}</p>
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Email:</p>
                            </div>
                            <p className={`text-[30px] px-5 py-1 text-black w-11/12 border-4 border-gray-400 rounded-xl`}>{company?.email}</p>
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Password:</p>
                            </div>
                            <p className={`text-[30px] px-5 py-1 text-black w-11/12 border-4 border-gray-400 rounded-xl`}>***********</p>
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Logo:</p>
                            </div>
                            <div className="h-50 w-50 flex justify-center items-center border-4 border-gray-400 rounded-xl overflow-hidden">
                                <div className="h-50 w-50 rounded-xl">
                                    <Image src={company?.logo || '/company.png'} alt="icon" height={180} width={180} className="h-[200px] w-[200px] rounded-xl" />
                                </div>
                            </div>
                            <Button className={`mt-[100px] h-[70px] w-[250px] text-[30px] bg-[#4223A4] font-bold`} onClick={() => setEditAccountMode(true)}>Edit Info</Button></>}
                    {editAccountMode &&
                        <><div className="h-20 w-full flex items-center">
                            <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Name:</p>
                        </div>
                            <Input className={`text-[30px] px-5 h-[59px] py-1 text-black w-11/12 border-4 border-gray-400 rounded-xl`} value={editCompanyData.name} onChange={(e) => setEditCompanyData({ ...editCompanyData, name: e.target.value })} />
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Email:</p>
                            </div>
                            <Input className={`text-[30px] px-5 h-[59px] py-1 text-black w-11/12 border-4 border-gray-400 rounded-xl`} value={editCompanyData.email} onChange={(e) => setEditCompanyData({ ...editCompanyData, email: e.target.value })} />
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Old Company Password:</p>
                            </div>
                            <Input className={`text-[30px] px-5 py-1 h-[59px] text-black w-11/12 border-4 border-gray-400 rounded-xl`} />
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>New Company Password:</p>
                            </div>
                            <Input className={`text-[30px] px-5 py-1 h-[59px] text-black w-11/12 border-4 border-gray-400 rounded-xl`} />
                            <div className="h-20 w-full flex items-center mt-5">
                                <p className={`text-[30px] font-bold text-[#4223A4] ml-6`}>Company Logo:</p>
                            </div>
                            <div className="h-50 w-50 flex justify-center items-center border-4 border-gray-400 rounded-xl overflow-hidden">
                                <div className="h-50 w-50 rounded-xl">
                                    <Image src={company?.logo || '/company.png'} alt="icon" height={180} width={180} className="h-[200px] w-[200px] rounded-xl" onClick={openFilePicker} />
                                </div>
                                <input
                                    ref={inputRef}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleFileChange}
                                />
                            </div>
                            <Button className={`mt-[35px] mb-4 h-[70px] w-[250px] text-[30px] bg-[#4223A4] font-bold`} onClick={handleSavingInfo}>Save Info</Button></>}
                </div>}
                {/* When the user clicks on the “coin settings” tab on the Settings page, the website shall display settings/coin settings page. */}
            {tab === "coin" &&
                // The Entire Table
                <div className={`w-398 rounded-sm items-center overflow-hidden border-x-2 border-gray-300 ${rubikFont.className}`}>
                    <div className="h-265 flex flex-col">
                        <table className="w-full">
                            <tbody className="bg-white">
                                {/* Head of the table */}
                                <tr className="flex flex-row w-full border-b-4">
                                    <td className="w-100 h-35 flex justify-center items-center text-[35px] text-[#4223A4] font-bold">Coin Name</td>
                                    <td className="w-100 h-35 flex justify-center items-center text-[35px] text-[#4223A4] font-bold">Symbol</td>
                                    <td className="w-100 h-35 flex justify-center items-center text-[35px] text-[#4223A4] font-bold">Supply</td>
                                    <td className="w-100 h-35 flex justify-center items-center text-[35px] text-[#4223A4] font-bold"></td>
                                </tr>
                            </tbody>
                        </table>
                        {/* Body of the table */}
                        <ScrollArea className="min-h-0 flex-1">
                            <table className="w-full">
                                <tbody className="flex flex-col gap-2">
                                    {/* First Row */}
                                    {coins && coins.map((coin: ICoin) => (
                                        <tr key={coin._id} className="flex flex-row border-b-2 border-gray-300 bg-gray-100">
                                            <td className="w-100 flex flex-row justify-center items-center border-gray-300 font-bold text-[32px]">{coin?.name}</td>
                                            <td className="w-100 flex flex-row justify-center items-center border-gray-300 font-bold text-[32px]">{coin?.symbol}</td>
                                            <td className="w-100 flex flex-row justify-center items-center border-gray-300 font-bold text-[32px]">{coin?.currentSupply}</td>
                                            {/* When the user clicks on the “Transfer Ownership” button on the Settings page, the website shall allow the user to transfer coin ownership. */}
                                            {(coin && coin.authorities.mint == mintingAddress) && <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                                <TransferOwnershipDialog coinId={coin._id} />
                                            </td>}
                                            {(coin && coin.authorities.mint !== mintingAddress) && <td className="w-100 h-35 flex flex-row justify-center items-center border-gray-300">
                                                <div className={`h-20 w-80 text-[28px] font-bold text-red-300 border-4 border-red-300 rounded-2xl bg-white flex justify-center items-center`}>Transfer Ownership</div>
                                            </td>}
                                        </tr>))}
                                    <tr className=" h-[10px]"></tr>
                                </tbody>
                            </table>
                            <ScrollBar className="bg-transparent" />
                        </ScrollArea>
                    </div>

                </div>
            }
        </div>
    )
}
