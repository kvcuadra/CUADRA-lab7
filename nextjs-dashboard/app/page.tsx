import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import styles from '@/app/ui/home.module.css';
import {renaissance} from '@/app/ui/fonts';
import Image from 'next/image';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      {/*<div className="flex h-10 shrink-0 items-end rounded-lg bg-black p-4 md:h-52">*/}
      {/*</div>*/}
      <div className="mt-4 flex grow flex-col gap-4 items-start">

          <a href="/dashboard" className="group relative block bg-black w-full h-full rounded-md">
              <img alt="I might forget to replace this image so sorry"
                   src="/opening-page.jpg"
                   className="rounded absolute inset-0 h-full w-full object-cover opacity-75 transition-opacity group-hover:opacity-50"
              />
              <div className="relative p-4 sm:p-6 lg:p-8">
                  <p className={`${renaissance.className} text-sm font-medium tracking-widest text-pink-500 uppercase`}>
                      STUD
                  </p>
                  <p className="text-xl font-bold text-white sm:text-2xl">
                      Kevin Paolo Cuadra
                  </p>
                  <div className="mt-48 sm:mt-64 lg:mt-64">
                      <div className={`${renaissance.className} translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100`}>
                          <p className="text-2xl text-white">
                              Welcome ! I am a currently a sophomore of the BSCS program at UP Manila. I am elated you have come to my website !
                              Click my annoying <em>face</em> to continue to the dashboard.
                          </p>
                      </div>
                  </div>
              </div>
          </a>

          {/*<div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">*/}
          {/*   Add Hero Images Here */}
          {/*  <Image*/}
          {/*        src="/opening-page.jpg"*/}
          {/*        width={1000}*/}
          {/*        height={760}*/}
          {/*        className="hidden md:block"*/}
          {/*        alt="Screenshots of the dashboard project showing desktop version"*/}
          {/*  />*/}
          {/*  <Image*/}
          {/*      src="/opening-page.jpg"*/}
          {/*      width={560}*/}
          {/*      height={620}*/}
          {/*      className="block md:hidden"*/}
          {/*      alt="Screenshots of the dashboard project showing mobile version"*/}
          {/*  />*/}
          {/*</div>*/}
      </div>
    </main>
  );
}
