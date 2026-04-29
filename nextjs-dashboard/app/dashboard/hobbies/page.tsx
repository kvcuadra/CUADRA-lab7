import {renaissance} from "@/app/ui/fonts";
import Image from "next/image";

export default function Page() {
    return (
        <main className={`flex min-h-screen rounded-2xl bg-[#3B9797] flex-col p-6 items-start`}>
            <div className="flex max-w-full min-h-[5rem] md:min-h-[13rem] shrink-0 items-end rounded-lg p-6 md:p-8 overflow-hidden">
                <p className={`${renaissance.className} font-medium text-3xl text-white text-justify leading-tight break-words`}>
                    Welcome to my <strong>Hobbies</strong> page. This is a very random page because my hobbies are not related at all !
                    <em> Anywayyy</em>, I really like walking. I prefer walking in my home province, but since I study in Manila, I
                    started going on walks here too.
                    <br></br><br></br>
                    This is the walk I'm most proud of, I went from my dorm (near UP Manila) <em>alll</em> the way to <strong>CUBAO</strong>!!
                    I mainly go on walks when I'm in the city to explore, since I rarely have any time to go out and I use exercise as an excuse
                    find out about stuff. <em>kind of like a dog..</em>
                </p>
            </div>
            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="grid grid-cols-1 gap-1 lg:grid-cols-3 lg:gap-8">
                    <div className="h-120 w-120 rounded overflow-hidden ">
                        <img alt="I might forget to replace this image so sorry"
                             src="/roxas.jpg"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-120 w-120 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/cubao.jpg"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-120 w-120 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/balanga.jpg"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                </div>
            </div>
            <div className="flex max-w-full gap-1.5 min-h-[5rem] md:min-h-[1rem] shrink-0 items-end md:pl-8 overflow-hidden">
                <p className={`${renaissance.className} font-medium text-3xl text-white text-justify leading-tight break-words align-text-top`}>
                    I really enjoyed this walk because I was so exhausted right after. The feeling of hitting your bed after an
                    <strong><em> everything</em></strong> shower is such a surreal feeling. My lower limbs were so sore the next morning and
                    I might have developed a cough from all the pollution but for me, it was worth it.
                </p>
            </div>
            <div className="flex max-w-full gap-1.5 min-h-[5rem] md:min-h-[13rem] shrink-0 items-end rounded-lg p-6 md:p-8 overflow-hidden">
                <p className={`${renaissance.className} font-medium text-3xl text-white text-justify leading-tight break-words`}>
                    Another hobby I have is playing games. I play a lot games that require thinking, but I only play them when I'm not at
                    home because they all have ads over Wi-Fi so yeah. These games include 2048, sudoku, and minesweeper.
                </p>
            </div>
            <div className="flex max-w-full min-h-[5rem] md:min-h-[13rem] shrink-0 items-end rounded-lg p-6 md:p-8 overflow-hidden">
                <p className={`${renaissance.className} font-medium text-3xl text-white text-justify leading-tight break-words`}>
                    The game I like to play the most is Mobile Legends <em>(yes, so stereotypical)</em>. I like how every gameplay keeps you
                    on your toes for a different reason because you play with and against different people. Just before 2025 ended, I managed to buy
                    the collab skin of the game with Spongebob. Well, I got Patrick since the hero it was designed for was more my gameplay.
                </p>
            </div>
            <div className="h-max w-[calc(100%-1rem)] overflow-hidden m-5 rounded">
                <div className="grid grid-cols-1 gap-0.5 lg:grid-cols-3 lg:gap-8">
                    <div className="h-120 w-120 rounded overflow-hidden ">
                        <img alt="I might forget to replace this image so sorry"
                             src="/gloo.jpg"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-120 w-120 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/pharsa.jpg"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                    <div className="h-120 w-120 rounded overflow-hidden">
                        <img alt="I might forget to replace this image so sorry"
                             src="/selena.jpg"
                             className="h-full w-full object-cover object-center"/>
                    </div>
                </div>
            </div>
        </main>
    );
}