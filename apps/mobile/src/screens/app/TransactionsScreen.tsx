import React, { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppCard } from "../../components/AppCard";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { transactionService, TransactionFilters } from "../../services/transactionService";
import { Transaction } from "../../types/models";
import { spacing, fontSize, radius } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";
import { AppStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AppStackParamList, "Transactions">;

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const FILTERS: { label: string; value: TransactionFilters["type"] | "todos" }[] = [
  { label: "Todos", value: "todos" },
  { label: "Receitas", value: "receita" },
  { label: "Despesas", value: "despesa" },
];

export function TransactionsScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeFilter, setActiveFilter] = useState<TransactionFilters["type"] | "todos">("todos");

  const load = useCallback(async (filter: TransactionFilters["type"] | "todos") => {
    try {
      const data = await transactionService.list(filter === "todos" ? undefined : { type: filter });
      setTransactions(data);
    } catch {
      // mantém a lista anterior em caso de falha
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load(activeFilter);
    }, [load, activeFilter])
  );

  return (
    <ScreenContainer padded={false} tabBar>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Extrato</Text>
        <Pressable
          style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate("AddTransaction")}
        >
          <Text style={styles.addButtonText}>+ Novo</Text>
        </Pressable>
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => {
          const active = f.value === activeFilter;
          return (
            <Pressable
              key={f.value}
              onPress={() => setActiveFilter(f.value)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: active ? theme.colors.primary : theme.colors.surfaceAlt,
                },
              ]}
            >
              <Text style={{ color: active ? "#FFFFFF" : theme.colors.textMuted, fontWeight: "600" }}>
                {f.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <AppCard style={styles.transactionCard}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.transactionDesc, { color: theme.colors.text }]}>
                {item.description || item.category?.name || "Sem descrição"}
              </Text>
              <Text style={[styles.transactionMeta, { color: theme.colors.textMuted }]}>
                {item.category?.name ?? "Sem categoria"} · {item.date}
              </Text>
            </View>
            <Text
              style={[
                styles.transactionAmount,
                { color: item.type === "receita" ? theme.colors.success : theme.colors.danger },
              ]}
            >
              {item.type === "receita" ? "+" : "-"} {formatCurrency(item.amount)}
            </Text>
          </AppCard>
        )}
        ListEmptyComponent={
          <Text style={{ color: theme.colors.textMuted, textAlign: "center", marginTop: spacing.xl }}>
            Nenhuma transação encontrada.
          </Text>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline },
  addButton: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill },
  addButtonText: { color: "#FFFFFF", fontWeight: "700", fontSize: fontSize.sm },
  filterRow: { flexDirection: "row", paddingHorizontal: spacing.lg, marginTop: spacing.md, gap: spacing.sm },
  filterChip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill },
  list: { padding: spacing.lg, paddingBottom: spacing.xxl },
  transactionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  transactionDesc: { fontSize: fontSize.sm, fontWeight: "600" },
  transactionMeta: { fontSize: fontSize.xs, marginTop: 2 },
  transactionAmount: { fontSize: fontSize.sm, fontWeight: "700" },
});
