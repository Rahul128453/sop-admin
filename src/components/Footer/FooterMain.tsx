import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import Certificate from "@/components/Footer/Certificate";
import Links from "@/components/Footer/Links";
import PaymentIcons from "@/components/Footer/PaymentIcons";

import ScrollToTopButton from "./ScrollToTopButton";
import SocialMediaLinks from "./SocialMediaLinks";
import type { FooterProps } from "./types";

const FooterMain: React.FC<FooterProps> = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  email,
  hours,
  phone,
}) => {
  return (
    <>
      <ScrollToTopButton />
      <footer
        className="w-full pb-6 pt-12 md:pb-12 md:pt-[120px] bg-white"
        aria-label="Footer"
      >
        <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-4 md:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div className="flex flex-col gap-5">
              {logoUrl && (
                <Image
                  loading="lazy"
                  src={logoUrl || ""}
                  alt="Company logo"
                  className="box-border aspect-[3.58] h-12 min-h-5 w-full min-w-5 shrink-0 overflow-hidden object-contain object-left"
                  width={205}
                  height={48}
                />
              )}
              {(!!phone || !!email || !!hours) && (
                <div className="flex flex-col gap-1">
                  {(!!hours || !!phone) && (
                    <p className="flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-grey-old-900">
                      {!!phone && "Call us: "}
                      {!!hours && (
                        <span className="text-base text-alphaDark-60">
                          {hours}
                        </span>
                      )}
                    </p>
                  )}
                  {!!phone && (
                    <p className="flex flex-row items-center gap-2 leading-7">
                      <Phone size={20} />{" "}
                      <span className="text-base text-grey-old-900">
                        {phone}
                      </span>
                    </p>
                  )}
                  {!!email && (
                    <>
                      <p className="flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-grey-old-900">
                        Contact us:{" "}
                      </p>
                      <Link
                        href={`mailto:${email}`}
                        className="flex flex-row items-center gap-2 leading-7"
                      >
                        <Mail size={20} />{" "}
                        <span className="text-base text-grey-old-900">
                          Customer Services
                        </span>
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
            {!!socialMedias?.length && (
              <div className="content-end items-baseline">
                <SocialMediaLinks socialMedias={socialMedias} />
              </div>
            )}
          </div>
          <hr className="hidden h-px bg-grey-200 sm:flex" />

          {!!linksData?.length && <Links linksData={linksData} />}

          <hr className="hidden h-px bg-grey-200 sm:flex" />

          {(!!certificates?.length || !!paymentIcons?.length) && (
            <div className="flex max-h-none flex-col justify-between gap-8 md:flex-row lg:max-h-6">
              <Certificate certificates={certificates} />
              <PaymentIcons paymentIcons={paymentIcons} />
            </div>
          )}
        </div>
      </footer>
    </>
  );
};

export default FooterMain;
