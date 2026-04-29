import { Inter } from 'next/font/google';
import { Lusitana } from 'next/font/google';
import { Roboto_Mono } from 'next/font/google';

export const inter = Inter({ subsets: ['latin'] });
export const lusitana = Lusitana({
    weight: ['400','700'],
    subsets: ['latin'],
});
export const renaissance = Roboto_Mono({
    weight: ['100','400'],
    subsets: ['latin'],
})