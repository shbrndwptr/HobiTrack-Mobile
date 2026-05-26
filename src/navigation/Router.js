import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home as HomeIcon, Compass, Bookmark as BookmarkIcon, User } from 'lucide-react-native';
import { colors as palette } from '../../assets/theme';

import Home from '../screens/Home';
import Discover from '../screens/Discover';
import Bookmark from '../screens/Bookmark';
import Profile from '../screens/Profile';
import HobbyDetail from '../screens/HobbyDetail';

import SplashScreen from '../screens/SplashScreen';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Search from '../screens/Search';
import AddHobiForm from '../screens/AddHobiForm';

import EditHobiForm from '../screens/EditHobiForm';
import { ActionSheetProvider } from '@expo/react-native-action-sheet';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Bottom Tab — navbar bawah
function MainApp() {
  return (
    <ActionSheetProvider>
      <Tab.Navigator
        screenOptions={{
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: palette.blue(),
          tabBarInactiveTintColor: palette.grey(),
          tabBarStyle: {
            paddingBottom: 10,
            paddingTop: 10,
            height: 60,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color }) => <HomeIcon color={color} size={24} />,
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="Discover"
          component={Discover}
          options={{
            tabBarLabel: 'Discover',
            tabBarIcon: ({ color }) => <Compass color={color} size={24} />,
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="Bookmark"
          component={Bookmark}
          options={{
            tabBarLabel: 'Bookmark',
            tabBarIcon: ({ color }) => <BookmarkIcon color={color} size={24} />,
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color }) => <User color={color} size={24} />,
            headerShown: false,
          }}
        />
      </Tab.Navigator>
    </ActionSheetProvider>
  );
}

// Stack — gabungkan MainApp + HobbyDetail
const Router = () => {
  return (
    <ActionSheetProvider>
      <Stack.Navigator initialRouteName="SplashScreen">
        <Stack.Screen
          name="MainApp"
          component={MainApp}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="HobbyDetail"
          component={HobbyDetail}
          options={{
            headerShown: false,
            animationEnabled: true,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            ...TransitionPresets.SlideFromRightIOS,
          }}
        />
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown: false, ...TransitionPresets.SlideFromRightIOS }}
        />
        <Stack.Screen
          name="SearchPage"
          component={Search}
          options={{
            headerShown: false,
            animationEnabled: true,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            ...TransitionPresets.SlideFromRightIOS,
          }}
        />
        <Stack.Screen
          name="AddHobi"
          component={AddHobiForm}
          options={{
            headerShown: false,
            animationEnabled: true,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            ...TransitionPresets.SlideFromRightIOS,
          }}
        />
        <Stack.Screen
          name="EditHobi"
          component={EditHobiForm}
          options={{
            headerShown: false,
            animationEnabled: true,
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            ...TransitionPresets.SlideFromRightIOS,
          }}
        />
      </Stack.Navigator>
    </ActionSheetProvider>
  );
};

export default Router;