import BackButton from "@/components/shared/BackButton";
import { Rubik } from "next/font/google"
import DocBar from "@/components/shared/DocBar";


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
                    {/* the backward arrow */}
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
                    </div>
                </div>
            </div>
        </div>

    )
}

export default page