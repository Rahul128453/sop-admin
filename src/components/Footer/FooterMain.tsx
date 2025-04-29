import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import Certificate from "@/components/Footer/Certificate";
import Links from "@/components/Footer/Links";
import PaymentIcons from "@/components/Footer/PaymentIcons";

import SocialMediaLinks from "./SocialMediaLinks";
import type { FooterProps } from "./types";

const FooterMain: React.FC<FooterProps> = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  hours,
  phone,
  email,
}) => {
  return (
    <footer
      className="max-w-full w-full  2xl:mx-auto 2xl:w-full 2xl:max-w-screen-2xl lg:px-6"
      aria-label="Footer"
    >
      <div className="px-6 lg:px-20 bg-white flex flex-col gap-10 md:gap-2  rounded-[30px] py-8 lg:py-10 lg:mb-6">
        <div className="flex w-full flex-col justify-between gap-8 md:flex-row">
          <div className="flex w-full flex-col gap-10 md:gap-4">
            <div className="flex w-full items-center justify-between">
              {logoUrl && (
                <Image
                  src={logoUrl || ""}
                  alt="Simple Online Doctor Logo"
                  className="box-border aspect-[3.58] h-[22.16px] lg:h-[30px] w-[91.48px] lg:w-[120px] shrink-0 overflow-hidden object-contain object-left"
                  width={90}
                  height={30}
                />
              )}
              {!!socialMedias?.length && (
                <div className="hidden md:flex">
                <SocialMediaLinks
                  socialMedias={socialMedias}
                />
                </div>
              )}
            </div>
            {(!!phone || !!email || !!hours) && (
              <div className="flex flex-col gap-2">
                {(!!hours || !!phone) && (
                  <p className="flex gap-[7.2px] text-base leading-[1.3]">
                    {/* TODO: need to update color once resolved in figma */}
                    {!!phone && <span className="text-dark-700">Call us:</span>}
                    {!!hours && <span className="text-dark-900">{hours}</span>}
                  </p>
                )}
                {!!phone && (
                  <p className="flex items-center gap-2">
                    <Phone size={18} />{" "}
                    <a
                      href={`tel:${phone}`}
                      className="text-base leading-[1.3] text-dark-900"
                    >
                      {phone}
                    </a>
                  </p>
                )}
                {!!email && (
                  <>
                    <p className="flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-dark-700">
                      Contact us:
                    </p>
                    <Link
                      href={`mailto:${email}`}
                      className="flex flex-row items-center gap-2 leading-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <Mail size={18} className="text-dark-700" />{" "}
                      <span className="text-base text-dark-900">{email}</span>
                    </Link>
                  </>
                )}
              </div>
            )}
            {!!socialMedias?.length && (
              <div className="flex md:hidden">
              <SocialMediaLinks
                socialMedias={socialMedias}
              />
              </div>
            )}
          </div>
        </div>
        {!!linksData?.length && <Links linksData={linksData} />}
        <hr className="hidden my-4 h-px bg-dark-200 sm:flex" />
        {(!!certificates?.length || !!paymentIcons?.length) && (
          <div className="flex max-h-none flex-col items-start justify-between gap-[37.35px] md:gap-8 md:flex-row lg:max-h-6">
            <Certificate certificates={certificates} />
            <PaymentIcons paymentIcons={paymentIcons} />
          </div>
        )}
      </div>
    </footer>
  );
};

export default FooterMain;
