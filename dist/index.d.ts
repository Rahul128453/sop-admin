import * as react_jsx_runtime from 'react/jsx-runtime';
import * as react from 'react';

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
    topImageUrl: string;
    topLabel: string;
    logoUrl: string;
    topSearchTitle: string;
    topSearch: TopSearchProps[];
    topBar: boolean;
    mobileLogoUrl: string;
    textForAdviceSupportSection: string;
    textForAdviceSupportUrl: string;
    myAccountMenu: MyAccountMenuType[];
    loginRoute?: string;
}

declare const Footer: ({ logoUrl, socialMedias, certificates, paymentIcons, linksData, email, hours, phone, }: FooterProps) => react_jsx_runtime.JSX.Element;

declare const Header: React.FC<HeaderProps>;

declare const _default: {
    Header: react.FC<HeaderProps>;
    Footer: ({ logoUrl, socialMedias, certificates, paymentIcons, linksData, email, hours, phone, }: FooterProps) => react_jsx_runtime.JSX.Element;
};

export { Footer, Header, _default as default };
