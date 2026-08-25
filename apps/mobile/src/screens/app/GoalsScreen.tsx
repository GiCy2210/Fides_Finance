import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { AppButton } from "../../components/AppButton";
import { AppCard } from "../../components/AppCard";
import { AppInput } from "../../components/AppInput";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { goalService } from "../../services/goalService";
import { Goal } from "../../types/models";
import { spacing, fontSize, radius } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function GoalsScreen() {
  const { theme } = useAppTheme();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");

  const load = useCallback(async () => {
    try {
      setGoals(await goalService.list());
    } catch {
      // mantém a lista anterior
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const handleAdd = async () => {
    const value = Number(targetAmount.replace(",", "."));
    if (!name.trim() || !value) return;
    try {
      await goalService.create({ name: name.trim(), target_amount: value });
      setName("");
      setTargetAmount("");
      load();
    } catch {
      // erro silencioso
    }
  };

  return (
    <ScreenContainer padded={false} tabBar>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Metas financeiras</Text>
      </View>

      <View style={styles.form}>
        <AppInput label="Nome da meta" value={name} onChangeText={setName} placeholder="Ex: Reserva de emergência" />
        <AppInput
          label="Valor alvo (R$)"
          value={targetAmount}
          onChangeText={setTargetAmount}
          keyboardType="decimal-pad"
          placeholder="5000"
        />
        <AppButton title="Criar meta" onPress={handleAdd} disabled={!name.trim() || !targetAmount} />
      </View>

      <FlatList
        data={goals}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <AppCard style={styles.goalCard}>
            <Text style={[styles.goalName, { color: theme.colors.text }]}>{item.name}</Text>
            <Text style={{ color: theme.colors.textMuted, fontSize: fontSize.sm, marginTop: spacing.xs }}>
              {formatCurrency(item.current_amount)} de {formatCurrency(item.target_amount)}
            </Text>
            <View style={[styles.progressTrack, { backgroundColor: theme.colors.surfaceAlt }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min(item.progress_percent, 100)}%`,
                    backgroundColor: theme.colors.primary,
                  },
                ]}
              />
            </View>
            <Text style={{ color: theme.colors.primary, fontSize: fontSize.xs, marginTop: spacing.xs }}>
              {item.progress_percent}% concluído
            </Text>
          </AppCard>
        )}
        ListEmptyComponent={
          <Text style={{ color: theme.colors.textMuted, textAlign: "center" }}>Nenhuma meta cadastrada ainda.</Text>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline },
  form: { paddingHorizontal: spacing.lg, marginTop: spacing.md },
  list: { padding: spacing.lg, paddingTop: 0 },
  goalCard: { marginBottom: spacing.md },
  goalName: { fontSize: fontSize.md, fontWeight: "700" },
  progressTrack: { height: 8, borderRadius: radius.pill, marginTop: spacing.sm, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: radius.pill },
});
