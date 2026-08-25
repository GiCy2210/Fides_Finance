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

type Props = NativeStackScreenProps<AuthStackParamList, "NewPassword">;

export function NewPasswordScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (password.length < 6) {
      setError("A senha deve ter ao menos 6 caracteres");
      return;
    }
    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }
    // TODO: chamar o endpoint de redefinição de senha quando existir no backend.
    navigation.navigate("Login");
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Nova senha</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          Escolha uma nova senha para sua conta.
        </Text>
      </View>

      <AppInput label="Nova senha" value={password} onChangeText={setPassword} secureTextEntry />
      <AppInput
        label="Confirmar senha"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

      <AppButton title="Salvar nova senha" onPress={handleSubmit} disabled={!password || !confirmPassword} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: spacing.xl, marginBottom: spacing.lg },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline },
  subtitle: { fontSize: fontSize.md, marginTop: spacing.xs },
  errorText: { fontSize: fontSize.sm, marginBottom: spacing.md },
});
