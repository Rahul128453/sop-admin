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
  topImageUrl,
  topLabel,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  mobileLogoUrl,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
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
                topImageUrl={topImageUrl}
                topLabel={topLabel}
                logoUrl={logoUrl}
                topSearchTitle={topSearchTitle}
                topSearch={topSearch}
                topBar={topBar}
                mobileLogoUrl={mobileLogoUrl}
                textForAdviceSupportSection={textForAdviceSupportSection}
                textForAdviceSupportUrl={textForAdviceSupportUrl}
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
