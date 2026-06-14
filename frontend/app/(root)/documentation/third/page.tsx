import BackButton from "@/components/shared/BackButton";
import { Rubik } from "next/font/google"
import DocBar from "@/components/shared/DocBar";
import EndPoints from "@/components/shared/EndPoints";
import ObjectBar from "@/components/shared/ObjectBar";
import { ScrollArea } from "@/components/ui/scroll-area";
import DemoRequest from "@/components/shared/DemoRequest";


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
                <div className="h-full w-584 bg-gradient-to-r from-white via-blue-100 to-[#4c339d]">
                    <ScrollArea className="h-full w-full">
                        <div className="w-584 rounded-r-[60px] flex flex-row">
                            {/* the left side of the right part */}
                            <div className="h-full w-320 flex flex-col">
                                {/* the whole box for title and body */}
                                <div className="h-200 w-320 border-b-2 border-gray-300">
                                    {/* the Title */}
                                    <div className="h-30 w-280 ml-20 mt-20 flex items-center">
                                        <p className="text-[40px] font-bold text-black">Creating a Transaction</p>
                                    </div>
                                    {/* the body */}
                                    <div className="h-90 w-280 ml-20">
                                        <p className="text-[30px] font-normal text-black">
                                            To create a transaction, you need to provide the necessary details such as the Coin ID, Destination Wallet Public Key, and Amount. You can use the following endpoint to create a transaction:
                                        </p>
                                    </div>
                                </div>
                                {/* the whole box for objects */}
                                <div className="h-200 w-320 border-b-2 border-gray-300">
                                    {/* the Title */}
                                    <div className="h-30 w-280 ml-20 mt-20 flex items-center">
                                        <p className="text-[40px] font-bold text-black">Querying all Transactions</p>
                                    </div>
                                    {/* the body */}
                                    <div className="h-90 w-280 ml-20">
                                        <p className="text-[30px] font-normal text-black">
                                            To query all transactions, you can use the following endpoint to retrieve a list of all transactions associated with your company:
                                        </p>
                                    </div>
                                </div>
                                <div className="h-200 w-320 border-b-2 border-gray-300">
                                    {/* the Title */}
                                    <div className="h-30 w-280 ml-20 mt-20 flex items-center">
                                        <p className="text-[40px] font-bold text-black">Getting a Transaction</p>
                                    </div>
                                    {/* the body */}
                                    <div className="h-90 w-280 ml-20">
                                        <p className="text-[30px] font-normal text-black">
                                            To get transaction details, you need to provide the Transaction ID. You can use the following endpoint to retrieve detailed information about a specific transaction:
                                        </p>
                                    </div>
                                </div>
                            </div>
                            {/* the right side of the right part */}
                            <div className="flex flex-col">
                                <div className="h-200 w-270 rounded-tr-[60px] border-b-2 border-gray-300 flex justify-center items-center">
                                    {/* End points box */}
                                    <DemoRequest type="createTransaction"/>
                                </div>
                                <div className="h-200 w-270 flex justify-center items-center">
                                    <DemoRequest type="queryAllTransactions"/>
                                </div>
                                <div className="h-200 w-270 flex justify-center items-center">
                                    <DemoRequest type="getTransactionDetails"/>
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </div>
            </div>
        </div>

    )
}

export default page