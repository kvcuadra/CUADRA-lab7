import {renaissance} from '@/app/ui/fonts';
import Image from 'next/image';
import {MusicalNoteIcon} from '@heroicons/react/24/solid';
import clsx from "clsx";
import Link from "next/link";
export default function Page() {
    return (
        <main className={`flex min-h-screen rounded-2xl bg-[#E2E8CE] flex-col p-6 items-start`}>
            <span className="flex items-center">
                    <span className={` ${renaissance.className} shrink-0 pe-4 text-[#262626] text-3xl`}>WATCHLIST</span>
                    <span className="h-px flex-1 bg-black-300"></span>
            </span>
            <div className="h-max w-[calc(100%-1rem)] bg-white overflow-hidden m-5 rounded-xl">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y-2 divide-gray-200">
                        <thead className="ltr:text-left rtl:text-right ">
                        <tr className="*:font-medium *:text-gray-900 *:text-left">
                            <th className="px-3 py-2 whitespace-nowrap">Series Name</th>
                            <th className="px-3 py-2 whitespace-nowrap">DoB</th>
                            <th className="px-3 py-2 whitespace-nowrap">Rating</th>
                            <th className="px-3 py-2 whitespace-nowrap">Status</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                        <tr className="*:text-gray-900">
                            <td className="px-3 py-2 whitespace-nowrap">Attack on Titan (Animated)</td>
                            <td className="px-3 py-2 whitespace-nowrap">04/07/2013</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">Finished</td>
                        </tr>
                        <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2 whitespace-nowrap">Steven Universe</td>
                            <td className="px-3 py-2 whitespace-nowrap">05/21/2013</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">Finished</td>
                        </tr>
                        <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2 whitespace-nowrap">Kakegurui (Animation)</td>
                            <td className="px-3 py-2 whitespace-nowrap">07/01/2017</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">Finished</td>
                        </tr>
                        <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2 whitespace-nowrap">Grey's Anatomy</td>
                            <td className="px-3 py-2 whitespace-nowrap">03/27/2005</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">Ongoing</td>
                        </tr>

                        </tbody>
                    </table>
                </div>
            </div>
            <span className="flex items-center">
                    <span className={` ${renaissance.className} shrink-0 pe-4 text-[#262626] text-3xl`}>ALBUMS</span>
                    <span className="h-px flex-1 bg-black-300"></span>
            </span>
            <div className="h-max w-[calc(100%-1rem)] bg-white overflow-hidden m-5 rounded-xl">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y-2 divide-gray-200">
                        <thead className="ltr:text-left rtl:text-right ">
                        <tr className="*:font-medium *:text-gray-900 *:text-left">
                            <th className="px-3 py-2 whitespace-nowrap">Album Name</th>
                            <th className="px-3 py-2 whitespace-nowrap">Artist</th>
                            <th className="px-3 py-2 whitespace-nowrap">Rating</th>
                            <th className="px-3 py-2 whitespace-nowrap">Link</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                        <tr className="*:text-gray-900">
                            <td className="px-3 py-2 whitespace-nowrap">RENAISSANCE</td>
                            <td className="px-3 py-2 whitespace-nowrap">BEYONCÉ</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <Link href={"https://music.apple.com/ph/album/renaissance/1630005298"} className={clsx("transition-all duration-200 font-medium",
                                    "text-gray-600 hover:text-[#511D43] hover:underline"
                                )}>
                                   Listen on Apple Music
                                </Link>
                            </td>
                        </tr>
                        <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2 whitespace-nowrap">eternal sunshine deluxe: brighter days ahead</td>
                            <td className="px-3 py-2 whitespace-nowrap">Ariana Grande</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <Link href={"https://music.apple.com/ph/album/eternal-sunshine-deluxe-brighter-days-ahead/1800579610"}className={clsx("transition-all duration-200 font-medium",
                                    "text-gray-600 hover:text-[#511D43] hover:underline"
                                )}>
                                    Listen on Apple Music
                                </Link>
                            </td>
                        </tr>
                        <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2 whitespace-nowrap">Brat and it’s the same but there’s three more songs so it’s not</td>
                            <td className="px-3 py-2 whitespace-nowrap">Charli xcx</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <Link href={"https://music.apple.com/ph/album/brat-and-its-the-same-but-theres-three-more-songs-so-its-not/1750468113"}
                                      className={clsx("transition-all duration-200 font-medium",
                                    "text-gray-600 hover:text-[#511D43] hover:underline"
                                    )}
                                >
                                    Listen on Apple Music
                                </Link>
                            </td>
                        </tr>
                        <tr className="*:text-gray-900 *:first:font-medium">
                            <td className="px-3 py-2 whitespace-nowrap">KOLORCOASTER</td>
                            <td className="px-3 py-2 whitespace-nowrap">Maki</td>
                            <td className="px-3 py-2 whitespace-nowrap">★★★★</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <Link href={"https://music.apple.com/ph/album/kolorcoaster/1837178604"}
                                      className={clsx("transition-all duration-200 font-medium",
                                              "text-gray-600 hover:text-[#511D43] hover:underline"
                                      )}
                                >
                                    Listen on Apple Music
                                </Link>
                            </td>
                        </tr>

                        </tbody>
                    </table>
                </div>
            </div>
            <span className="flex items-center">
                    <span className={` ${renaissance.className} shrink-0 pe-4 text-[#262626] text-2xl font-medium`}>Favorites</span>
                    <span className="h-px flex-1 bg-black-300"></span>
            </span>
            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
                    <div className="w-[calc(100%-1rem)] overflow-hidden rounded bg-gray-300">
                        <img alt="I might forget to replace this image so sorry"
                             src="/aot.jpg"
                             className="h-full w-full object-cover object-center"
                        />
                    </div>
                    <div className={`${renaissance.className} w-full rounded bg-[#ACBFA4] p-2 lg:col-span-2`}>
                        <p className={'text-justify'}>
                            <strong>Attack on Titan</strong> is a gripping masterpiece that evolves from a survival horror story into a complex
                            psychological and political epic. It excels through its meticulous world-building and a "long-game"
                            plot where every minor detail eventually carries massive weight. The series masterfully blurs the
                            lines between hero and villain, forcing viewers to confront the brutal cycle of human hatred.
                            Combined with a legendary soundtrack and high-octane animation, the emotional stakes feel earned
                            and consistently devastating. It is a rare, must-watch achievement that challenges your morality
                            just as much as it thrills you.
                        </p>
                    </div>
                </div>
            </div>
            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
                    <div className="w-[calc(100%-1rem)] overflow-hidden rounded bg-gray-300">
                        <img alt="I might forget to replace this image so sorry"
                             src="/renaissance.jpeg"
                             className="h-full w-full object-cover object-center"
                        />
                    </div>
                    <div className={`${renaissance.className} w-full rounded bg-[#ACBFA4] p-2 lg:col-span-2`}>
                        <p className={'text-justify'}>
                            Beyoncé’s <strong>RENAISSANCE</strong> is a shimmering, high-octane celebration of Black and
                            queer dance culture that functions as a seamless 16-track DJ set. Moving away from the heavy
                            narrative of Lemonade, this album prioritizes "unfettered liberation" and pure, hedonistic
                            joy through a masterful blend of house, disco, and ballroom influences. The meticulous production
                            features transition-heavy sequencing so fluid it feels like a single, hour-long heartbeat
                            designed for the dance floor. By honoring pioneers like her late Uncle Jonny and collaborating
                            with legendary queer artists, Beyoncé reclaims dance music as an essential Black art form.
                            It is a bold, "Sasha Fierce" return to form that serves as a modern manifesto for self-assurance
                            and spiritual release.
                        </p>
                    </div>
                </div>
            </div>

        </main>
    );
}