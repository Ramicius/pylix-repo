import BackButton from "@/components/shared/BackButton";
import { Rubik } from "next/font/google"
import DocBar from "@/components/shared/DocBar";
import EndPoints from "@/components/shared/EndPoints";
import { ScrollArea} from "@/components/ui/scroll-area"
import ObjectBar from "@/components/shared/ObjectBar";


const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

function copy() {
    navigator.clipboard.writeText("")
}

const page = () => {
    return (
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-[#ffffff] rounded-[25px] flex flex-row overflow-hidden" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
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
                <div className="h-full w-584 bg-gradient-to-r from-white via-blue-100 to-[#4c339d]">
                    <ScrollArea className="h-full w-full">
                        <div className="w-584 rounded-r-[60px] flex flex-row">
                            {/* the left side of the right part */}
                            <div className="h-full w-320 flex flex-col">
                                {/* the whole box for title and body */}
                                <div className="h-120 w-320 border-b-2 border-gray-300">
                                    {/* the Title */}
                                    <div className="h-30 w-280 ml-20 mt-20 flex items-center">
                                        <p className="text-[40px] font-bold text-black">Transactions</p>
                                    </div>
                                    {/* the body */}
                                    <div className="h-90 w-280 ml-20">
                                        <p className="text-[30px] font-normal text-black">The Transaction object represents a payment transaction made using a specific coin. It contains details about the transaction, including the coin used, destination wallet, amount, and timestamps.
                                        </p>
                                    </div>
                                </div>
                                {/* the whole box for objects */}
                                <div className=" w-320 flex flex-col gap-5">
                                    {/* the Title */}
                                    <div className="h-30 w-280 ml-20 mt-20 flex items-center">
                                        <p className="text-[40px] font-bold text-black">The Transaction Object</p>
                                    </div>
                                    <div className="h-20 w-280 ml-20 border-b-2 border-gray-300">
                                        <p className="text-[40px] font-bold text-black">Attributes</p>
                                    </div>
                                    <div className="h-40 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">id</p>
                                            <p className="text-[30px] font-normal text-black">string</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">Unique identifier for the object.</p>
                                        </div>
                                    </div>
                                    <div className="h-30 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">amount</p>
                                            <p className="text-[30px] font-normal text-black">integer</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">Amount intended to be collected by this payment.</p>
                                        </div>
                                    </div>
                                    <div className="h-50 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">signature</p>
                                            <p className="text-[30px] font-normal text-black">string</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">Digital signature for the transaction.</p>
                                        </div>
                                    </div>
                                    <div className="h-50 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">userWallet</p>
                                            <p className="text-[30px] font-normal text-black">string</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">Wallet address of the user making the payment.</p>
                                        </div>
                                    </div>
                                    <div className="h-50 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">idempotencyKey</p>
                                            <p className="text-[30px] font-normal text-black">string</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">A unique key used to identify the transaction and prevent duplicate charges.</p>
                                        </div>
                                    </div>
                                    <div className="h-50 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">createdAt</p>
                                            <p className="text-[30px] font-normal text-black">Date</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">Timestamp indicating when the transaction was created.</p>
                                        </div>
                                    </div>
                                    <div className="h-50 w-280 ml-20 flex flex-col justify-center border-b-2 border-gray-300">
                                        <div className="flex flex-row gap-4">
                                            <p className="text-[30px] font-bold text-black">UpdatedAt</p>
                                            <p className="text-[30px] font-normal text-black">Date</p>
                                        </div>
                                        <div>
                                            <p className="text-[30px] font-normal text-black">Timestamp indicating when the transaction was last updated.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* the right side of the right part */}
                            <div className="flex flex-col">
                                <div className="h-120 w-270 rounded-tr-[60px] border-b-2 border-gray-300 flex justify-center items-center">
                                    {/* End points box */}
                                    <EndPoints />
                                </div>
                                <div className="h-140 w-270 flex justify-center items-center">
                                    <ObjectBar/>
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </div>
            </div>
        </div >

    )
}

export default page