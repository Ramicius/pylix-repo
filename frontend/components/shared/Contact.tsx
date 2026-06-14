"use client";

import { Rubik } from "next/font/google"
import React from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "../ui/textarea";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const Contact = () => {
    return (
        <Dialog>
            <DialogTrigger>
                <div className="h-full w-full rounded-md flex justify-center items-center bg-transparent hover:bg-transparent">
                    <p className={`text-[30px] font-normal text-white border-2 border-white cursor-pointer rounded-md px-8 py-2 ${rubikFont.className}`}>Contact Us</p>
                </div>
            </DialogTrigger>
            <DialogContent className={`h-200 w-170 bg-white ${rubikFont.className}`}>
                <DialogHeader>
                    <DialogTitle className="h-30 w-full flex flex-col justify-center items-center gap-5">
                        <p className="text-[40px] font-bold text-black">Contact Us</p>
                        <p className="text-[20px] font-normal text-black">We will get back to you asap!</p>
                    </DialogTitle>
                </DialogHeader>
                <div>
                    <div className="h-30 w-full flex flex-col justify-center p-3 gap-0.5">
                        <p className="text-[25px] text-black font-bold">Name</p>
                        <Input className="border-black h-[45px] text-[25px]" />
                    </div>
                    <div className="h-30 w-full flex flex-col justify-center p-3 gap-0.5">
                        <p className="text-[25px] text-black font-bold">E-mail</p>
                        <Input className="border-black h-[45px] text-[25px]" type="email" />
                    </div>
                    <div className="h-30 w-full flex flex-col justify-center p-3 gap-0.5">
                        <p className="text-[25px] text-black font-bold">Contact Number</p>
                        <Input className="border-black h-[45px] text-[25px]" type="tel" />
                    </div>
                    <div className="h-40 w-full flex flex-col justify-center p-3 gap-0.5">
                        <p className="text-[25px] text-black font-bold">Message</p>
                        <Textarea className="border-black h-[90px] text-[25px]" />
                    </div>
                </div>
                <DialogFooter>
                    <div className={`h-15 w-full flex justify-center items-center ${rubikFont.className}`}>
                        <Button className="h-15 w-50 text-[30px] bg-[#4223A4]" type="submit">Submit</Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default Contact
