'use client'

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { use, useEffect } from 'react'

const SessionChecker = () => {
    const session = useSession();
    const router = useRouter()

    useEffect(() => {
        if (session.status === 'unauthenticated') {
            router.push('/log-in')
        }
    }, [session]);

    return (
        <div></div>
    )
}

export default SessionChecker