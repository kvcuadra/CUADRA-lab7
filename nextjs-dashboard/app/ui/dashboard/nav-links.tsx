'use client';

import {
  LifebuoyIcon,
  TvIcon,
  InboxStackIcon,
  UserIcon
} from '@heroicons/react/24/solid';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import {renaissance} from '@/app/ui/fonts';

const links = [
  {
      name: 'Bedrotting Aides',
      href: '/dashboard',
      icon: TvIcon
  },
  {
    name: 'Collection',
    href: '/dashboard/collection',
    icon: InboxStackIcon,
  },
  {
      name: 'Hobbies',
      href: '/dashboard/hobbies',
      icon: LifebuoyIcon
  },
  {
      name: 'About Me',
      href: '/dashboard/me',
      icon: UserIcon
  }
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
                `${renaissance.className} flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-[#262626] p-3 text-sm font-bold text-white hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3`,
                {
                    'bg-sky-100 text-[#132440]': pathname === link.href,
                },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
