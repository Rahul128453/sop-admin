"use client";

import ClientRootLayout from "@/components/ClientRootLayout";
import { AuthProvider } from "@/components/context/AuthContext";
import RedirectRoute from "@/components/RedirectRoute";
import ApolloProviderWrapper from "@/lib/ApolloProvider";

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
    <ApolloProviderWrapper>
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
    </ApolloProviderWrapper>
  );
};

export default Footer;
