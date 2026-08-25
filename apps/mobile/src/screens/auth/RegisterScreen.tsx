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

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export function RegisterScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(null);
    if (password.length < 6) {
      setError("A senha deve ter ao menos 6 caracteres");
      return;
    }
    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível criar a conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Criar conta</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          Comece a organizar suas finanças
        </Text>
      </View>

      <AppInput label="Nome" value={name} onChangeText={setName} placeholder="Seu nome" />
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
        placeholder="Mínimo 6 caracteres"
      />

      {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

      <AppButton
        title="Criar conta"
        onPress={handleSubmit}
        loading={loading}
        disabled={!name || !email || !password}
      />

      <View style={styles.footerRow}>
        <Text style={{ color: theme.colors.textMuted }}>Já tem conta? </Text>
        <Text style={{ color: theme.colors.primary }} onPress={() => navigation.navigate("Login")}>
          Entrar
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
    justifyContent: "center",
    marginTop: spacing.lg,
  },
});
