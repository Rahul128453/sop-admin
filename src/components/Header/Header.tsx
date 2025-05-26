"use client";

import ClientRootLayout from "@/components/ClientRootLayout";
import { AuthProvider } from "@/components/context/AuthContext";
import RedirectRoute from "@/components/RedirectRoute";
import StickyHeader from "@/components/StickyHeader/StickyHeader";
import ApolloProviderWrapper from "@/lib/ApolloProvider";

import HeaderMain from "./HeaderMain";
import type { HeaderProps } from "./types";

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
}) => {
  return (
    <ApolloProviderWrapper>
      <AuthProvider>
        <RedirectRoute>
          <ClientRootLayout>
            <StickyHeader>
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
              />
            </StickyHeader>
          </ClientRootLayout>
        </RedirectRoute>
      </AuthProvider>
    </ApolloProviderWrapper>
  );
};

export default Header;
