import React from 'react';
import Link from 'next/link';

interface Props {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  imageSrc?: string;
}

export default function Hero({ title, subtitle, ctaText, ctaHref, imageSrc }: Props) {
  return (
    <div className="rounded-md overflow-hidden bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 md:flex md:items-center md:justify-between">
        <div className="md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">{subtitle}</p>
          <div className="mt-4">
            <Link href={ctaHref}>
              <a className="inline-block px-5 py-3 bg-brandPrimary text-white rounded-md">{ctaText}</a>
            </Link>
          </div>
        </div>
        {imageSrc && (
          <div className="md:w-1/2 mt-6 md:mt-0 flex justify-center">
            <img src={imageSrc} alt="Hero" className="rounded-md max-w-full shadow-md" style={{ maxHeight: 280 }} />
          </div>
        )}
      </div>
    </div>
  );
}
