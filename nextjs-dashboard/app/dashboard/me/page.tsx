import {renaissance} from "@/app/ui/fonts";
import Link from 'next/link';
export default function Page() {
    return(
        <main className={`flex min-h-screen rounded-2xl bg-[#5A0E24] flex-col p-6 items-start`}>
            <span className="flex items-center">
                    <span className={` ${renaissance.className} shrink-0 pe-4 text-[#FFFFFF] font-bold text-3xl`}>About Me !</span>
                    <span className="h-px flex-1 bg-black-300"></span>
            </span>
            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="flex items-stretch gap-4">
                    <img alt=""
                         src="/profile.JPG"
                         className="w-20 rounded object-cover"/>

                    <div>
                        <h3 className="font-medium text-[#BF124D] sm:text-lg">Kevin Paolo V. Cuadra</h3>
                        <p className="mt-0.5 text-[#67B2D8]">
                            I have no idea how to describe myself so I will just elongate this sentence to make you think I do
                            when in reality, I really don't. I personally think that it is kind of narcissistic to try and
                            find for good features of yourself so I try not to do it as much, only when necessary.
                        </p>
                    </div>
                </div>
            </div>
            <div>
                <div className="group/card relative w-full">
                    <span className="absolute inset-0 border-2 border-dashed bg-white"></span>
                    <Link
                        href="https://facebook.com/paoevin"
                        className={`${renaissance.className} group/link relative flex h-72 flex-col justify-end border-2 border-black bg-white p-4 transition-transform group-hover/card:-translate-x-2 group-hover/card:-translate-y-2 hover:bg-yellow-100 focus:ring-2 focus:ring-yellow-300 focus:outline-0 sm:p-6`}
                    >
                        <span className="inline-flex items-center gap-1.5">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="size-4">
                            <path fillRule="evenodd"
                                  d="M4 1.75a.75.75 0 0 1 1.5 0V3h5V1.75a.75.75 0 0 1 1.5 0V3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2V1.75ZM4.5 6a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-7Z"
                                  clip-rule="evenodd"></path>
                          </svg>

                          <time dateTime="2025-04-01" className="text-xs/none font-semibold uppercase">
                            May 19, 2005
                          </time>
                        </span>
                        <h3 className="mt-1 text-xl font-semibold">
                            Date of Birth
                        </h3>

                        <p className="mt-2 line-clamp-2 hidden text-pretty group-hover/link:block">
                            I was born in Bataan General Hospital on a Friday. Fun fact: I dub my status as a student of UP
                            as <em>full circle</em>. Contact me by clicking this box to find out why !
                        </p>
                    </Link>
                </div>
            </div>
        </main>
    );
}