"use client";

import ClientRootLayout from "@/components/ClientRootLayout";
import { AuthProvider } from "@/components/context/AuthContext";
import MarkerComponent from "@/components/MarkerComponent";
import RedirectRoute from "@/components/RedirectRoute";
import { Toaster } from "@/components/ui/toaster";

import FooterMain from "./FooterMain";
import type { FooterProps } from "./types";

const Footer = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  email,
  hours,
  phone,
}: FooterProps) => {
  return (
    <main>
      {process.env.NEXT_PUBLIC_NODE_ENV === "stage" && <MarkerComponent />}
      <AuthProvider>
        <RedirectRoute>
          <ClientRootLayout>
            <FooterMain
              logoUrl={logoUrl}
              socialMedias={socialMedias}
              certificates={certificates}
              paymentIcons={paymentIcons}
              linksData={linksData}
              phone={phone}
              hours={hours}
              email={email}
            />
          </ClientRootLayout>
        </RedirectRoute>
      </AuthProvider>
      <Toaster />
    </main>
  );
};

export default Footer;
