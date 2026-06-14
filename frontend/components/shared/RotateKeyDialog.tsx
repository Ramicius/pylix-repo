'use client';

import React, { useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Rubik } from 'next/font/google'
import { rotateApiKey } from '@/lib/actions/company.actions';

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const RotateKeyDialog = () => {

    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<{ apiKey: string } | null>(null);

    const handleRotateKey = async () => {
        setLoading(true);
        try {
            const data = await rotateApiKey();
            setResponse(data);
        } catch (error) {
            console.error('Error rotating API key:', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog>
            <DialogTrigger>
                <div className="w-full">
                    <p className="bg-red-500 text-center py-2 px-7 text-[30px] text-white font-bold rounded-md">Rotate your API Key Here </p>
                </div>
            </DialogTrigger>
            <DialogContent className={`h-[700px] w-[800px] bg-[#FAFAFB] ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="h-15 w-full flex flex-col justify-center">
                        <p className="text-[40px] font-bold text-black">Rotate API Key</p>
                    </DialogTitle>
                    <DialogClose className={`absolute right-3 top-3 text-bold text-black text-[25px] text-bold ${rubikFont.className}`}>
                        X
                    </DialogClose>
                </DialogHeader>
                <div>
                    <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                        <p className="text-[25px] text-black font-bold">To rotate your API Key, please click the button below.</p>
                        <p className="text-[18px] text-gray-600">Your session is used to authenticate this action. The new key is shown once.</p>
                    </div>
                    <div className="flex justify-center items-center">
                        <button onClick={handleRotateKey} disabled={loading} className="h-15 w-60 bg-red-600 text-white rounded-md mt-4 font-bold text-[25px]">{loading ? 'Rotating...' : 'Rotate API Key'}</button>
                    </div>
                </div>
                <DialogFooter>
                        <div className="h-35 w-full flex flex-col justify-center p-3 gap-3">
                            {response && (
                                <>
                                    <p className="text-[25px] text-black font-bold">Your new API Key:</p>
                                    <div className='flex flex-row items-center gap-3'>
                                        <p className="text-[20px] text-black font-normal break-all">{response.apiKey}</p>
                                        <button className="bg-blue-500 text-white px-3 py-1 rounded-md text-[16px]" onClick={() => {
                                            navigator.clipboard.writeText(response.apiKey);
                                        }}>Copy</button>
                                    </div>
                                    <p className="text-[20px] text-red-600 font-bold">Please copy and store this API Key securely. You won&apos;t be able to see it again!</p>
                                </>
                            )}
                        </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default RotateKeyDialog
