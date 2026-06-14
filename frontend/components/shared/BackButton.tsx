'use client'

import React, { use, useEffect } from 'react'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from 'next-auth/react';

    

const BackButton = () => {
    const pathname = usePathname();

    const { data: session, status } = useSession();

    useEffect(() => {
        if (status === 'unauthenticated') {
            console.log('User is not authenticated');
        }
    },[])

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");
    return (
        <Link
            href="/dashboard"
            className={`h-15 w-full flex flex-row items-center gap-2 hover:underline cursor-pointer`}>
            <div className="h-10 w-10 rounded-full ml-7">
                <img src="/arrow.svg" alt="icon" className="h-full w-full" />
            </div>
            <p className="text-[20px] font-bold text-black hover:text-[#654BF6]">Dashboard</p>
        </Link>
    )
}

export default BackButton
