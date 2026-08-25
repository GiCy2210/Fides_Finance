import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { DashboardScreen } from "../screens/app/DashboardScreen";
import { TransactionsScreen } from "../screens/app/TransactionsScreen";
import { AddTransactionScreen } from "../screens/app/AddTransactionScreen";
import { GoalsScreen } from "../screens/app/GoalsScreen";
import { ReportsScreen } from "../screens/app/ReportsScreen";
import { CategoriesScreen } from "../screens/app/CategoriesScreen";
import { SettingsScreen } from "../screens/app/SettingsScreen";
import { AppStackParamList } from "./types";

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Transactions" component={TransactionsScreen} />
      <Stack.Screen
        name="AddTransaction"
        component={AddTransactionScreen}
        options={{ presentation: "modal", headerShown: true, title: "Nova movimentação" }}
      />
      <Stack.Screen name="Goals" component={GoalsScreen} />
      <Stack.Screen name="Reports" component={ReportsScreen} />
      <Stack.Screen name="Categories" component={CategoriesScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
