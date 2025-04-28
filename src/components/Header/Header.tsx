"use client";

import ClientRootLayout from "@/components/ClientRootLayout";
import { AuthProvider } from "@/components/context/AuthContext";
import MarkerComponent from "@/components/MarkerComponent";
import RedirectRoute from "@/components/RedirectRoute";
import { Toaster } from "@/components/ui/toaster";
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
  loginRoute,
  viewBasketRoute,
}) => {
  return (
    <ApolloProviderWrapper>
      {process.env.NEXT_PUBLIC_NODE_ENV === "stage" && <MarkerComponent />}
      <main>
        <AuthProvider>
          <RedirectRoute>
            <ClientRootLayout>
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
                loginRoute={loginRoute}
                viewBasketRoute={viewBasketRoute}
              />
            </ClientRootLayout>
          </RedirectRoute>
        </AuthProvider>
      </main>
      <Toaster />
    </ApolloProviderWrapper>
  );
};

export default Header;
