import {Stack, Tabs } from 'expo-router';
import React from 'react';
import {Text} from "react-native";

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/shared/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {ThemedText} from "@/components/themed-text";
import {ChartIcon, HistoryIcon, HomeIcon, MessagesIcon, PaymentsIcon} from "@/shared/icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.brand,
        tabBarInactiveTintColor: Colors['dark'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerLeft: (props) => <ThemedText>Home Screen</ThemedText>,
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          tabBarIcon: ({ color }) => <PaymentsIcon  color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          headerLeft: (props) => <ThemedText>Home Screen</ThemedText>,
          tabBarIcon: ({ color }) => <HistoryIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          headerLeft: (props) => <ThemedText>Home Screen</ThemedText>,
          tabBarIcon: ({ color }) => <ChartIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="chats"
        options={{
          title: 'Chats',
          headerLeft: (props) => <ThemedText>Home Screen</ThemedText>,
          tabBarIcon: ({ color }) => <MessagesIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
