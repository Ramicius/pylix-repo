"use client";

import { ScrollArea } from "@/components/ui/scroll-area"
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';

const prismOverrides = {
    ...dracula,
    'pre[class*="language-"]': {
        ...dracula['pre[class*="language-"]'],
        background: '#1B1E25',
        margin: 0,
        padding: '14px',
        borderRadius: '0 0 0.5rem 0.5rem',
    },
    'code[class*="language-"]': {
        ...dracula['code[class*="language-"]'],
        background: 'transparent',
        fontSize: '18px',
        lineHeight: '1.6',
    }
};

export default function ObjectBar() {

    function copyToclipboard(text: string) {
        navigator.clipboard.writeText(text)
    }
    return (
        <div className="h-100 w-230 rounded-lg border-2 border-gray-300">
            <div className="h-15 w-full bg-[#21262C] rounded-t-lg border-b-2 border-gray-300 flex items-center">
                <p className="text-[30px] font-bold text-white ml-5">The Transaction Object</p>
            </div>
            <div className="h-100 w-full bg-[#1B1E25] rounded-b-lg border-b-2 border-gray-300 flex flex-col gap-3">

                <div className="text-white text-[30px] whitespace-pre-line m-6">
                </div>
                <SyntaxHighlighter
                    language="javascript"
                    style={prismOverrides}
                    wrapLines
                    wrapLongLines
                    showLineNumbers
                >
                    {`{
    "id": "ch_3MmlLrLkdIwHu7ix0snN0B15"
    "userWallet": "6kG7rm55f6fkQVtb1Xaqhfq4hvyb67Q2uP3RCK2t43PK",
    "amount": 1099,
    "signature": "0x9f2c3d4e5b6a7c8d9e0f1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v",
    "idempotencyKey": "a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6",
    "status": "pending",
    "createdAt": "2024-10-01T12:34:56.789Z",
    "updatedAt": "2024-10-01T12:34:56.789Z"
}`}
                </SyntaxHighlighter>
            </div>
        </div>
    )
}