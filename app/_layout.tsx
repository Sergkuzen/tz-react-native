import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import {Link, Stack} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import {View} from "react-native";

import { useColorScheme } from '@/hooks/use-color-scheme';
import {MessageOkIcon} from "@/shared/icons";
import {Header} from "@/widgets/header";

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={DarkTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="notifications"
          options={{
            presentation: 'modal',
            header: (props) => (
              <Header
                {...props}
                title="Notifications"
                rightContent={(
                  <View>
                    <MessageOkIcon />
                  </View>
                )}
              />
            )}}
        />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
