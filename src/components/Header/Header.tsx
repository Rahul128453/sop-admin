"use client";

import ClientRootLayout from "@/components/ClientRootLayout";
import { AuthProvider } from "@/components/context/AuthContext";
import RedirectRoute from "@/components/RedirectRoute";
import ApolloProviderWrapper from "@/lib/ApolloProvider";

import HeaderMain from "./HeaderMain";
import type { HeaderProps } from "./types";
import StickyHeader from "../StickyHeader/StickyHeader";
import { useState } from "react";

const Header: React.FC<HeaderProps> = ({
  topBarContent,
  logoUrl,
  cartLogo,
  userLogo,
  countryLogo,
  hamBurgerLogo,
  topSearchTitle,
  topSearch,
  topBar = true,
  myAccountMenu,
  switchingSpeed,
  enableSwitchingOnMobile,
}) => {
  const [applyBlur, setApplyBlur] = useState(false);
  return (
    <ApolloProviderWrapper>
      <AuthProvider>
        <RedirectRoute>
          <ClientRootLayout>
            <StickyHeader className="!backdrop-blur-md !backdrop-blur-[4px] pb-[18px] md:pb-5 lg:pb-5 rounded-bl-[30px] rounded-br-[30px] rounded-tl-none rounded-tr-none" applyBlur={applyBlur}>
              <HeaderMain
                topBarContent={topBarContent}
                logoUrl={logoUrl}
                cartLogo={cartLogo}
                userLogo={userLogo}
                countryLogo={countryLogo}
                hamBurgerLogo={hamBurgerLogo}
                topSearchTitle={topSearchTitle}
                topSearch={topSearch}
                topBar={topBar}
                myAccountMenu={myAccountMenu}
                switchingSpeed={switchingSpeed}
                enableSwitchingOnMobile={enableSwitchingOnMobile}
                setApplyBlur={setApplyBlur}
              />
            </StickyHeader>
          </ClientRootLayout>
        </RedirectRoute>
      </AuthProvider>
    </ApolloProviderWrapper>
  );
};

export default Header;
