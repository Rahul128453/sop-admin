import * as React$1 from 'react';
import React__default, { Dispatch, SetStateAction } from 'react';
import * as react_jsx_runtime from 'react/jsx-runtime';
import * as _builder_io_sdk from '@builder.io/sdk';
import { Component } from '@builder.io/sdk';

interface UserDetails {
    id?: string;
    refreshToken: string;
    authToken: string;
    user_email: string;
    first_name?: string;
    last_name?: string;
}
interface AuthContextProps {
    user: UserDetails | null;
    loading: boolean;
    logout: () => void;
    setUser: Dispatch<SetStateAction<UserDetails | null>>;
}

interface LinkDatProps {
    linksData: [
        {
            headline: string;
            links: {
                url: string;
                title: string;
            }[];
        }
    ];
}
interface FooterProps {
    logoUrl: string;
    socialMedias: {
        imageSrc: string;
        mediaName: string;
        mediaUrl: string;
    }[];
    certificates: {
        imageSrc: string;
        imageAlt: string;
        height: "Full" | "Medium" | "Small";
    }[];
    paymentIcons: {
        imageSrc: string;
        imageAlt: string;
    }[];
    linksData: LinkDatProps["linksData"];
    phone: string;
    hours: string;
    email: string;
}

type TopSearchProps = {
    label: string;
    url: string;
};
type MyAccountMenuType = {
    icon: string;
    label: string;
    url: string;
    badgeNumber: number;
    showDivider: boolean;
    showBadge: boolean;
};
interface HeaderProps {
    topBarContent: {
        topImageUrl: string;
        topLabel: string;
        shouldShowOnMobile: boolean;
    }[];
    logoUrl: string;
    cartLogo: string;
    userLogo: string;
    countryLogo: string;
    topSearchTitle: string;
    topSearch: TopSearchProps[];
    topBar: boolean;
    myAccountMenu: MyAccountMenuType[];
    blogContent: {
        blogTopic: string;
        blogImage: string;
        blogImageAltText: string;
        blogTitle: string;
        blogSubTitle: string;
        blogLink: string;
    };
    loginRoute: string;
    viewBasketRoute: string;
}

declare const AuthContext: React__default.Context<AuthContextProps | undefined>;
declare const AuthProvider: React__default.FC<{
    children: React__default.ReactNode;
}>;

declare const Footer: ({ logoUrl, socialMedias, certificates, paymentIcons, linksData, email, hours, phone, }: FooterProps) => react_jsx_runtime.JSX.Element;

declare const FooterConfig: Component;

declare const Header: React.FC<HeaderProps>;

declare const HeaderConfig: Component;

declare const _default: {
    Header: React$1.FC<HeaderProps>;
    HeaderConfig: _builder_io_sdk.Component;
    Footer: ({ logoUrl, socialMedias, certificates, paymentIcons, linksData, email, hours, phone, }: FooterProps) => react_jsx_runtime.JSX.Element;
    FooterConfig: _builder_io_sdk.Component;
    AuthContext: React$1.Context<AuthContextProps | undefined>;
    AuthProvider: React$1.FC<{
        children: React.ReactNode;
    }>;
};

export { AuthContext, AuthProvider, Footer, FooterConfig, Header, HeaderConfig, _default as default };
