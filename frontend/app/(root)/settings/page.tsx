'use client'

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Rubik } from "next/font/google"
import Sidebar from "@/components/shared/Sidebar";
import SettingsOption from "@/components/shared/SettingsOption";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { ICompany } from "@/lib/types";
import { getCompanyProfile } from "@/lib/actions/company.actions";
import Image from "next/image";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const page = () => {
    const session = useSession();
    const router = useRouter();

    const [company, setCompany] = useState<ICompany | null>(null);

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
    return (
        // the laptop screen
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-[#ffffff] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* container for splitting the white box into three sections */}
                <div className="h-full w-full rounded-[25px] flex flex-row overflow-hidden">
                    {/* the left part of the white box */}
                    <div className="h-full w-116 flex flex-col border-r-2 border-gray-300">
                        {/* the logo and app name part */}
                        <div className="h-55 w-full flex justify-center items-center flex-row gap-6">
                            <div className="h-25 w-25 rounded-full">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[50px] font-bold text-black">Pylix</p>
                        </div>
                        {/* The profile and company name part */}
                        <div className="h-118 w-full flex justify-center items-center flex-col gap-4">
                            <div className="rounded-full" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -3px grey' }}>
                                {company && <Image src={company?.logo || '/loading.png'} height={400} width={400} alt="icon" className="h-50 w-50 rounded-full" />}
                                {!company && <Image src={"/loading.png"} height={400} width={400} alt="icon" className="h-50 w-50 rounded-full animate-spin p-10" />}
                            </div>
                            <p className={"text-[40px] font-bold text-black"}>{company?.name}</p>
                            <p className="text-[20px] font-normal text-black">{company?.email}</p>
                        </div>
                        {/* the list part including dashboard, analytics */}
                        <div className="h-147 w-full flex flex-col">
                            {/* menu part */}
                            <Sidebar />
                            {/* the part below the menu */}
                            <div className="h-57 w-full"></div>
                        </div>
                    </div>
                    {/* the right part of the white box */}
                    <SettingsOption />
                </div>
            </div>
        </div>
    )

}
export default page
