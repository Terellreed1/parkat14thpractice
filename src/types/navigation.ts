export type ReservationParams = {
  reservationType: 'dining' | 'event';
  diningType?: 'brunch' | 'dinner';
  date: string;
  time: string;
  partySize: number;
};

export type RootStackParamList = {
  Splash: undefined;
  OnboardingFlow: undefined;
  AuthStack: undefined;
  MainTabs: undefined;
  Reservation: ReservationParams;
  Notifications: undefined;
  Membership: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type MainTabsParamList = {
  Home: undefined;
  Events: undefined;
  Pay: undefined;
  Explore: undefined;
  Profile: undefined;
};

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
