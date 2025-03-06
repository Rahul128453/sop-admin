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
  viewBasketRoute?: string;
}
