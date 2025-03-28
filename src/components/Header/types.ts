type TopSearchProps = {
  label: string;
  url: string;
};

export type MyAccountMenuType = {
  icon: string;
  label: string;
  url: string;
  badgeNumber: number;
  showDivider: boolean;
  showBadge: boolean;
};

export interface HeaderProps {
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
