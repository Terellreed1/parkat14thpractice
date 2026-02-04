import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { useSessionStore } from '../store/sessionStore';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';
import ReservationScreen from '../screens/reservation/ReservationScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';
import MembershipScreen from '../screens/main/MembershipScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { authToken, hasOnboarded, isLoading } = useSessionStore();
  const navigationRef = useRef<any>(null);

  useEffect(() => {
    if (!isLoading && navigationRef.current) {
      if (!hasOnboarded) {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'OnboardingFlow' }],
        });
      } else if (!authToken) {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'AuthStack' }],
        });
      } else {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      }
    }
  }, [isLoading, hasOnboarded, authToken]);

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName="Splash"
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="OnboardingFlow" component={OnboardingScreen} />
        <Stack.Screen name="AuthStack" component={AuthStack} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
          name="Reservation"
          component={ReservationScreen}
          options={{ presentation: 'card' }}
        />
        <Stack.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{ presentation: 'card' }}
        />
        <Stack.Screen
          name="Membership"
          component={MembershipScreen}
          options={{ presentation: 'card' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
