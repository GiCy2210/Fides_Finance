import React, { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { AppButton } from "../../components/AppButton";
import { AppCard } from "../../components/AppCard";
import { AppInput } from "../../components/AppInput";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { categoryService } from "../../services/categoryService";
import { Category } from "../../types/models";
import { spacing, fontSize, radius } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";

export function CategoriesScreen() {
  const { theme } = useAppTheme();
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState<"receita" | "despesa">("despesa");

  const load = useCallback(async () => {
    try {
      const data = await categoryService.list();
      setCategories(data);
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
    if (!name.trim()) return;
    try {
      await categoryService.create({ name: name.trim(), type });
      setName("");
      load();
    } catch {
      // erro silencioso — poderia exibir toast
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await categoryService.remove(id);
      load();
    } catch {
      // erro silencioso
    }
  };

  return (
    <ScreenContainer padded={false} tabBar>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Categorias</Text>
      </View>

      <View style={styles.form}>
        <AppInput label="Nova categoria" value={name} onChangeText={setName} placeholder="Ex: Alimentação" />
        <View style={styles.typeRow}>
          {(["despesa", "receita"] as const).map((t) => {
            const active = t === type;
            return (
              <Pressable
                key={t}
                onPress={() => setType(t)}
                style={[
                  styles.typeChip,
                  { backgroundColor: active ? theme.colors.primary : theme.colors.surfaceAlt },
                ]}
              >
                <Text style={{ color: active ? "#FFFFFF" : theme.colors.textMuted, fontWeight: "600" }}>
                  {t === "receita" ? "Receita" : "Despesa"}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <AppButton title="Adicionar categoria" onPress={handleAdd} disabled={!name.trim()} />
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <AppCard style={styles.categoryCard}>
            <View>
              <Text style={[styles.categoryName, { color: theme.colors.text }]}>{item.name}</Text>
              <Text style={{ color: theme.colors.textMuted, fontSize: fontSize.xs }}>
                {item.type === "receita" ? "Receita" : "Despesa"}
              </Text>
            </View>
            <Pressable onPress={() => handleRemove(item.id)}>
              <Text style={{ color: theme.colors.danger, fontWeight: "600" }}>Remover</Text>
            </Pressable>
          </AppCard>
        )}
        ListEmptyComponent={
          <Text style={{ color: theme.colors.textMuted, textAlign: "center" }}>
            Nenhuma categoria cadastrada ainda.
          </Text>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline },
  form: { paddingHorizontal: spacing.lg, marginTop: spacing.md },
  typeRow: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.md },
  typeChip: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.md, alignItems: "center" },
  list: { padding: spacing.lg, paddingTop: 0 },
  categoryCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  categoryName: { fontSize: fontSize.sm, fontWeight: "600" },
});
