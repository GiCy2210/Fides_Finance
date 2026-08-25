import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "../../components/AppButton";
import { AppInput } from "../../components/AppInput";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { spacing, fontSize } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";
import { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "ForgotPassword">;

export function ForgotPasswordScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    // TODO: o backend ainda não tem endpoint de recuperação de senha.
    // Quando existir (ex: POST /api/auth/forgot-password), chame aqui.
    setSent(true);
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Esqueci minha senha</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          Informe seu e-mail para receber as instruções de recuperação.
        </Text>
      </View>

      <AppInput
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="voce@email.com"
      />

      {sent ? (
        <Text style={[styles.successText, { color: theme.colors.success }]}>
          Se este e-mail existir, você receberá as instruções em instantes.
        </Text>
      ) : null}

      <AppButton title="Enviar instruções" onPress={handleSubmit} disabled={!email} />

      <View style={styles.footerRow}>
        <Text style={{ color: theme.colors.primary }} onPress={() => navigation.navigate("Login")}>
          Voltar para o login
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.xl, marginBottom: spacing.lg },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline },
  subtitle: { fontSize: fontSize.md, marginTop: spacing.xs },
  successText: { fontSize: fontSize.sm, marginBottom: spacing.md },
  footerRow: { alignItems: "center", marginTop: spacing.lg },
});
