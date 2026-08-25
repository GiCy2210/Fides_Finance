import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "../../components/AppButton";
import { AppInput } from "../../components/AppInput";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAuth } from "../../contexts/AuthContext";
import { useAppTheme } from "../../contexts/ThemeContext";
import { ApiError } from "../../services/api";
import { spacing, fontSize } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";
import { AuthStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export function LoginScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);
    try {
      await login(email.trim(), password);
      // Navegação para o app autenticado acontece automaticamente via RootNavigator
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível entrar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Bem-vindo de volta</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>Entre com sua conta</Text>
      </View>

      <AppInput
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="voce@email.com"
      />
      <AppInput
        label="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="••••••••"
      />

      {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

      <AppButton title="Entrar" onPress={handleSubmit} loading={loading} disabled={!email || !password} />

      <View style={styles.footerRow}>
        <Text style={{ color: theme.colors.textMuted }} onPress={() => navigation.navigate("ForgotPassword")}>
          Esqueci minha senha
        </Text>
        <Text style={{ color: theme.colors.primary }} onPress={() => navigation.navigate("Register")}>
          Criar conta
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.xl, marginBottom: spacing.lg },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline },
  subtitle: { fontSize: fontSize.md, marginTop: spacing.xs },
  errorText: { fontSize: fontSize.sm, marginBottom: spacing.md },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.lg,
  },
});
