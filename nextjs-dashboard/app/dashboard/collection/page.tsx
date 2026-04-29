'use client';

import { useState } from 'react';
import clsx from 'clsx';
import {renaissance} from "@/app/ui/fonts";
import Image from "next/image";

export default function Page() {
    const [activeTab, setActiveTab] = useState('About Collection');
    return (
        <main className={`flex min-h-screen rounded-2xl bg-[#132440] flex-col p-6 items-start`}>
            <span className="flex items-center">
                    <span className={` ${renaissance.className} shrink-0 pe-4 text-[#FFFFFF] text-3xl`}>COLLECTION</span>
                    <span className="h-px flex-1 bg-black-300"></span>
            </span>
            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="grid grid-cols-1 gap-1 lg:grid-cols-4 lg:gap-8">
                    <div className="h-64 w-64 rounded overflow-hidden ">
                        <img alt="I might forget to replace this image so sorry"
                             src="/voyage.png"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-64 w-64 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/protector.png"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-64 w-64 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/fox.png"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-64 w-64 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/soul.png"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                </div>
            </div>

            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="-mb-px border-b border-gray-200">
                    <div role="tablist" className="flex gap-1">
                        {['About Collection', 'Voyage', 'Protector', 'Fox', 'Soul Connection'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={clsx(
                                    "px-4 py-2 text-sm font-medium transition-colors border-b-2 capitalize",
                                    activeTab === tab
                                        ? "border-[#E2E8CE] text-[#E2E8CE]"
                                        : "border-transparent text-white hover:text-[#3B9797] hover:border-[#3B9797]"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- Tab Content --- */}
                <div className="mt-4">
                    {activeTab === 'About Collection' && (
                        <div className="animate-in fade-in duration-300">
                            <p className={`${renaissance.className} text-white`}>
                                Welcome to my <strong>Collections</strong> page. This page contains all of my collectibles, which as of now,
                                is only composed of hironos ! If you didn't know, hironos are a part of the PopMart blindbox family, and in my opinion,
                                the cutest of the bunch. All of these were obtained randomly and were <strong>NOT</strong> purchased knowing the model I'd get.
                                <br></br><br></br>
                                I personally like the excitement from getting a random pick <em>(also because I really enjoy gambling)</em>, and growing to
                                like an unexpected something that came to your life.
                            </p>
                            <Image
                                src="/kakegurui.gif"
                                width={1000}
                                height={760}
                                className="hidden md:block"
                                alt="SAH"
                            />
                        </div>
                    )}

                    {activeTab === 'Voyage' && (
                        <div className="animate-in fade-in duration-300">
                            <p className={`${renaissance.className} text-white`}>
                                <strong>VOYAGE</strong> is my first hirono. I got this one right after I received a major achievement from my
                                high school as a form of celebration.
                                <br></br>
                                If I had a favorite, I'd say it's this one <em>(because it's the eldest)</em> but in reality, I find that all my hironos
                                have their own charm, so I couldn't pick favorites <em><strong>(gun to my head !)</strong></em>. This hirono came from the Reshape series, and I like it
                                because of its unique design of having minimal anatomical features, being that the hirono is encased in a cardboard rocket.
                                <br></br>
                            </p>
                        </div>
                    )}

                    {activeTab === 'Protector' && (
                        <div className="animate-in fade-in duration-300">
                            <p className={`${renaissance.className} text-white`}>
                                Next is my second hirono. This one I like mainly because it's the only one I have that
                                has moving parts. According to my friends, who are also fellow hirono enthusiasts,
                                <strong> PROTECTOR</strong> is one of the most marketable hironos of the PopMart
                                community.
                                <br></br><br></br>
                            Though, to be honest, I don't think i can ever bring myself to sell my collection. They're
                            like children but children that I can afford.
                        </p>
                        </div>
                    )}
                    {activeTab === 'Fox' && (
                        <div className="animate-in fade-in duration-300">
                            <p className={`${renaissance.className} text-white`}>
                                <strong>FOX</strong> is one of the hironos I bought in Korea in hopes of getting it tax-free but failed to
                                redeem the refund at the airport. <em> Anywayyy</em>, I opened this one while I was in Korea
                                because i needed a boost of energy from all the walking we did.
                                <br></br><br></br>
                                I really like how this is so vibrant compared to my other hironos (as of <em>Soul Connection</em>)
                                and how it has its unique sense of mystery, as do all of them.
                            </p>
                        </div>
                    )}
                    {activeTab === 'Soul Connection' && (
                        <div className="animate-in fade-in duration-300">
                            <p className={`${renaissance.className} text-white`}>
                                <strong>SOUL CONNECTION</strong> is the bulkiest hirono I currently have, <em>and in my personal opinion</em>,
                                the most handsome out of all of them. I guess it's the formal attire that gives it a cool vibe to it.
                                My friends are really envious of this one, as it's also ine of the marketable hironos.
                                <br></br><br></br>
                                To me, I think my hironos are priceless. Looking at them makes me feel lowkey good about life
                                and remind me that everything is gonna be all right.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </main>
        //     <div className="flex max-w-full min-h-[5rem] md:min-h-[1rem] shrink-0 items-end md:pl-8 overflow-hidden">

        //
        //         />
        //     </div>

        //         />
        //     </div>

    );
}