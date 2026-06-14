'use client'

import React, { use, useEffect, useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { codes } from '@/lib/codes';
import Image from 'next/image';

const prismOverrides = {
    ...dracula,
    'pre[class*="language-"]': {
        ...dracula['pre[class*="language-"]'],
        background: '#1B1E25',
        margin: 0,
        padding: '16px',
        borderRadius: '0 0 0.5rem 0.5rem',
    },
    'code[class*="language-"]': {
        ...dracula['code[class*="language-"]'],
        background: 'transparent',
        fontSize: '19px',
        lineHeight: '1.6',
    }
};

const DemoRequest = ({ type }: { type: string }) => {

    const [code, setCode] = useState<any>("")
    const [title, setTitle] = useState("")
    const [selectedLanguage, setSelectedLanguage] = useState("cUrl")

    useEffect(() => {
        if (!codes[type]) return;

        const selectedCode = codes[type].codes["cUrl"];
        console.log(selectedCode);
        setCode(selectedCode.code);
        setTitle(codes[type].title);
    }, [codes]);

    useEffect(() => {
        if (!codes[type]) return;
        const selectedCode = codes[type].codes[selectedLanguage];
        setCode(selectedCode.code);
    }, [selectedLanguage, type]);
    return (
        <div className="h-100 w-230 rounded-lg border-2 border-gray-300">
            <div className="h-15 w-full bg-[#21262C] rounded-t-lg border-b-2 border-gray-300 flex items-center">
                <p className="text-[25px] font-bold text-white ml-5">{title}</p>
            </div>
            <div className='grid grid-cols-7 bg-[#303235] text-white gap-4'>
                <div className='flex flex-col justify-center items-center gap-3 h-full py-4'
                    style={{backgroundColor: selectedLanguage == "cUrl" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("cUrl")}>
                    <Image src="/logos/curl.png" alt="Shell" width={64} height={64} />
                    <p>Shell</p>
                </div>
                <div className='flex flex-col justify-center items-center gap-3'
                    style={{backgroundColor: selectedLanguage == "javascript" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("javascript")}>
                    <Image src="/logos/javascript.png" alt="JavaScript" width={64} height={64} />
                    <p>JavaScript</p>
                </div>
                <div className='flex flex-col justify-center items-center gap-3'
                    style={{backgroundColor: selectedLanguage == "python" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("python")}>
                    <Image src="/logos/python.png" alt="Python" width={64} height={64} />
                    <p>Python</p>
                </div>
                <div className='flex flex-col justify-center items-center gap-3'
                    style={{backgroundColor: selectedLanguage == "ruby" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("ruby")}>
                    <Image src="/logos/ruby.png" alt="Ruby" width={64} height={64} />
                    <p>Ruby</p>
                </div>
                <div className='flex flex-col justify-center items-center gap-3'
                    style={{backgroundColor: selectedLanguage == "nodejs" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("nodejs")}>
                    <Image src="/logos/nodejs.png" alt="Node.js" width={64} height={64} />
                    <p>Node.js</p>
                </div>
                <div className='flex flex-col justify-center items-center gap-3'
                    style={{backgroundColor: selectedLanguage == "golang" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("golang")}>
                    <Image src="/logos/golang.png" alt="Go" width={64} height={64} />
                    <p>Go</p>
                </div>
                <div className='flex flex-col justify-center items-center gap-3'
                    style={{backgroundColor: selectedLanguage == "java" ? "#21262C" : "transparent"}}
                    onClick={() => setSelectedLanguage("java")}>
                    <Image src="/logos/java.png" alt="Java" width={64} height={64} />
                    <p>Java</p>
                </div>
            </div>
            <div className="h-100 w-full bg-[#1B1E25] rounded-b-lg border-b-2 border-gray-300 flex flex-col gap-3">
                <SyntaxHighlighter
                    language="javascript"
                    style={prismOverrides}
                    wrapLines
                    wrapLongLines
                    showLineNumbers
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    )
}

export default DemoRequest