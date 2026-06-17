import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import SleepTypeScreen from '../screens/SleepTypeScreen';
import SleepTimeScreen from '../screens/SleepTimeScreen';
import UserInfoScreen from '../screens/UserInfoScreen';
import BackgroundInfoScreen from '../screens/BackgroundInfoScreen';
import ReviewScreen from '../screens/ReviewScreen';
import LoadingScreen from '../screens/LoadingScreen';
import ReportScreen from '../screens/ReportScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SleepType" component={SleepTypeScreen} />
      <Stack.Screen name="SleepTime" component={SleepTimeScreen} />
      <Stack.Screen name="UserInfo" component={UserInfoScreen} />
      <Stack.Screen name="BackgroundInfo" component={BackgroundInfoScreen} />
      <Stack.Screen name="Review" component={ReviewScreen} />
      <Stack.Screen name="Loading" component={LoadingScreen} />
      <Stack.Screen name="Report" component={ReportScreen} />
    </Stack.Navigator>
  );
}