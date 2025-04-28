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
  hamBurgerLogo: string;
  topSearchTitle: string;
  topSearch: TopSearchProps[];
  topBar: boolean;
  myAccountMenu: MyAccountMenuType[];
  loginRoute: string;
  viewBasketRoute: string;
}
