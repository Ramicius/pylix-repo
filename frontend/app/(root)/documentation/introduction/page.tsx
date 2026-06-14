import BackButton from "@/components/shared/BackButton";
import { Rubik } from "next/font/google"
import DocBar from "@/components/shared/DocBar";
import RotateKeyDialog from "@/components/shared/RotateKeyDialog";


const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const page = () => {
    return (
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-[#ffffff] rounded-[25px] flex flex-row" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* the left part of the white box */}
                <div className="h-full w-116 flex flex-col border-r-2 border-gray-300">
                    {/* When the user clicks the “Backwards arrow” on the top-left corner of the Documentation page, the website shall allow the user to navigate back to the Dashboard page. */}
                    <BackButton />
                    {/* the logo and app name part */}
                    <div className="h-40 w-full flex justify-center items-center flex-row gap-6">
                        <div className="h-25 w-25 rounded-full">
                            <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                        </div>
                        <p className="text-[50px] font-bold text-black">Pylix</p>
                    </div>
                    {/* the list part including dashboard, analytics */}
                    <div className="h-270 w-full flex flex-col p-10">
                        {/* menu part */}
                        <DocBar />
                    </div>
                </div>
                {/* the right part of the white box */}
                <div className="h-full w-584 bg-gradient-to-r from-white via-blue-100 to-[#4c339d] rounded-r-[25px] flex flex-row">
                    {/* the left side of the right part */}
                    <div className="h-full w-320 flex flex-col gap-10">
                        {/* the Title */}
                        <div className="h-30 w-280 ml-20 mt-20 flex items-center">
                            <p className="text-[50px] font-bold text-black">Welcome to Pylix Documentation</p>
                        </div>
                        {/* the introduction body */}
                        <div className="h-250 w-280 ml-20">
                            <p className="text-[35px] font-normal text-black">Our platform is designed to help game developers integrate</p>
                            <p className="text-[35px] font-normal text-black">cryptocurrency rewards directly into their games,
                                transforming traditional in-game achievement into valuable digital assets.</p>
                            <div className="h-20 w-15"></div>
                            <p className="text-[45px] font-bold text-black">This documentation will guide you through:</p>
                            <div className="h-10 w-10"></div>
                            <p className="text-[35px] font-normal text-black">1- How the platform works and the underlying blockchain infrastructure.</p>
                            <p className="text-[35px] font-normal text-black">2- Steps to register and configure a game token.</p>
                            <p className="text-[35px] font-normal text-black">3- APIs and SDKs for seamless game integration.</p>
                            <p className="text-[35px] font-normal text-black">4- Security and compliance consideration.</p>
                            <p className="text-[35px] font-normal text-black">5- Best practices for creating engaging tokenized economies.</p>
                            <p className="text-[45px] font-bold text-black mt-10 mb-5">Need to rotate your API Key?</p>
                            <RotateKeyDialog />
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default page