"use client";

import ClientRootLayout from "@/components/ClientRootLayout";
import { AuthProvider } from "@/components/context/AuthContext";
import RedirectRoute from "@/components/RedirectRoute";
import ApolloProviderWrapper from "@/lib/ApolloProvider";

import HeaderMain from "./HeaderMain";
import type { HeaderProps } from "./types";
import StickyHeader from "../StickyHeader/StickyHeader";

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
  return (
    <ApolloProviderWrapper>
      <AuthProvider>
        <RedirectRoute>
          <ClientRootLayout>
            <StickyHeader className="!backdrop-blur-md">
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
              />
            </StickyHeader>
          </ClientRootLayout>
        </RedirectRoute>
      </AuthProvider>
    </ApolloProviderWrapper>
  );
};

export default Header;
