interface LinkDatProps {
  linksData: [
    {
      headline: string;
      links: { url: string; title: string }[];
    },
  ];
}

export interface FooterProps {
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
