import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "../../components/AppButton";
import { AppInput } from "../../components/AppInput";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { categoryService } from "../../services/categoryService";
import { transactionService } from "../../services/transactionService";
import { ApiError } from "../../services/api";
import { Category } from "../../types/models";
import { spacing, fontSize, radius } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";
import { AppStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AppStackParamList, "AddTransaction">;

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function AddTransactionScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [type, setType] = useState<"receita" | "despesa">("despesa");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(todayISO());
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    categoryService.list().then(setCategories).catch(() => setCategories([]));
  }, []);

  const filteredCategories = categories.filter((c) => c.type === type);

  const handleSubmit = async () => {
    setError(null);
    const numericAmount = Number(amount.replace(",", "."));
    if (!numericAmount || numericAmount <= 0) {
      setError("Informe um valor válido");
      return;
    }
    setLoading(true);
    try {
      await transactionService.create({
        type,
        amount: numericAmount,
        date,
        description: description || undefined,
        category_id: categoryId,
      });
      navigation.goBack();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível salvar a transação");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Novo lançamento</Text>

        <View style={styles.typeRow}>
          {(["despesa", "receita"] as const).map((t) => {
            const active = t === type;
            const color = t === "receita" ? theme.colors.success : theme.colors.danger;
            return (
              <Pressable
                key={t}
                onPress={() => {
                  setType(t);
                  setCategoryId(undefined);
                }}
                style={[
                  styles.typeChip,
                  { borderColor: color, backgroundColor: active ? color : "transparent" },
                ]}
              >
                <Text style={{ color: active ? "#FFFFFF" : color, fontWeight: "700" }}>
                  {t === "receita" ? "Receita" : "Despesa"}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <AppInput
          label="Valor (R$)"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholder="0,00"
        />
        <AppInput label="Descrição" value={description} onChangeText={setDescription} placeholder="Ex: Mercado" />
        <AppInput label="Data (YYYY-MM-DD)" value={date} onChangeText={setDate} placeholder="2026-08-24" />

        <Text style={[styles.label, { color: theme.colors.textMuted }]}>Categoria</Text>
        <View style={styles.categoryRow}>
          {filteredCategories.map((c) => {
            const active = c.id === categoryId;
            return (
              <Pressable
                key={c.id}
                onPress={() => setCategoryId(c.id)}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: active ? theme.colors.primary : theme.colors.surfaceAlt,
                  },
                ]}
              >
                <Text style={{ color: active ? "#FFFFFF" : theme.colors.textMuted, fontWeight: "600" }}>
                  {c.name}
                </Text>
              </Pressable>
            );
          })}
          {filteredCategories.length === 0 ? (
            <Text style={{ color: theme.colors.textMuted, fontSize: fontSize.sm }}>
              Nenhuma categoria de {type} cadastrada ainda.
            </Text>
          ) : null}
        </View>

        {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

        <AppButton title="Salvar lançamento" onPress={handleSubmit} loading={loading} disabled={!amount} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline, marginTop: spacing.lg, marginBottom: spacing.lg },
  typeRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.lg },
  typeChip: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: "center",
  },
  label: { fontSize: fontSize.sm, fontWeight: "500", marginBottom: spacing.sm },
  categoryRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginBottom: spacing.lg },
  categoryChip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill },
  errorText: { fontSize: fontSize.sm, marginBottom: spacing.md },
});
