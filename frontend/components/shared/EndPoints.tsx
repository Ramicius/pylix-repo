"use client";

export default function EndPoints() {

    function copyToclipboard(text:string) {
        navigator.clipboard.writeText(text)
    }
    
    return (
        <div className="h-55 w-230 rounded-lg border-2 border-gray-300">
            <div className="h-15 w-full bg-[#21262C] rounded-t-lg border-b-2 border-gray-300 flex items-center">
                <p className="text-[30px] font-bold text-white ml-5">End Points</p>
            </div>
            <div className="h-50 w-full bg-[#1B1E25] rounded-b-lg border-b-2 border-gray-300 flex flex-col gap-3">
                <div className="h-10 w-full mt-5 ml-5 flex flex-row gap-4">
                    <p className=" w-20 text-[30px] font-bold text-[#2D7714]">POST</p>
                    <p className="text-[30px] font-normal text-white cursor-pointer" onClick={() => copyToclipboard("/v1/transaction")}>/v1/transaction</p>
                </div>
                <div className="h-10 w-full ml-5 flex flex-row gap-4">
                    <p className=" w-20 text-[30px] font-bold text-[#226DD5]">GET</p>
                    <p className="text-[30px] font-normal text-white cursor-pointer" onClick={() => copyToclipboard("/v1/transaction")}>/v1/transaction</p>
                </div>
                <div className="h-10 w-full ml-5 flex flex-row gap-4">
                    <p className=" w-20 text-[30px] font-bold text-[#226DD5]">GET</p>
                    <p className="text-[30px] font-normal text-white cursor-pointer" onClick={() => copyToclipboard("/v1/transaction/:id")}>/v1/transaction/:id</p>
                </div>
            </div>
        </div>
    )
}