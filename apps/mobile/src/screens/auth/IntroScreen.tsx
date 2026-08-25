import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "../../components/AppButton";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { spacing, fontSize } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";
import { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Intro">;

export function IntroScreen({ navigation }: Props) {
  const { theme } = useAppTheme();

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={[styles.logo, { color: theme.colors.primary }]}>Fides Finance</Text>
        <Text style={[styles.tagline, { color: theme.colors.textMuted }]}>
          Controle suas receitas, despesas e metas em um só lugar.
        </Text>
      </View>

      <View style={styles.actions}>
        <AppButton title="Entrar" onPress={() => navigation.navigate("Login")} />
        <View style={{ height: spacing.md }} />
        <AppButton title="Criar conta" variant="secondary" onPress={() => navigation.navigate("Register")} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  logo: { fontSize: fontSize.xxl, fontFamily: fontFamilies.headline, marginBottom: spacing.sm },
  tagline: { fontSize: fontSize.md, textAlign: "center", paddingHorizontal: spacing.lg },
  actions: { paddingBottom: spacing.xl },
});
