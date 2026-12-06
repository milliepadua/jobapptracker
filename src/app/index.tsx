import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ApplicationCard from "../components/ApplicationCard";
import { Status_Colors, Statuses } from "../constants/statuses";
import { useApplications } from "../context/ApplicationContext";

const filters = ["All", ...Statuses];

export default function HomeScreen() {
  const router = useRouter();
  const { applications } = useApplications();
  const [filter, setFilter] = useState("All");

  // keeps only the applications that match the filter
  const filtered =
    filter === "All"
      ? applications
      : applications.filter((a) => a.status === filter);

  // newest date applied first (dates are in YYYY-MM-DD format string)
  const sorted = [...filtered].sort((a, b) =>
    b.dateApplied.localeCompare(a.dateApplied),
  );

  function countStatus(status: string) {
    return applications.filter((a) => a.status === status).length;
  }

  return (
    <View style={styles.container}>
      {/* Summary */}
      <View style={styles.summary}>
        <Text style={styles.total}> Total: {applications.length}</Text>
        <View style={styles.summaryRow}>
          {Statuses.map((s) => (
            <Text
              key={s}
              style={[styles.summaryItem, { color: Status_Colors[s] }]}
            >
              {" "}
              {s}: {countStatus(s)}{" "}
            </Text>
          ))}
        </View>
      </View>

      {/* filter buttons */}
      <View style={styles.filterRow}>
        {filters.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[
              styles.filterButton,
              filter === f ? styles.filterSelected : null,
            ]}
          >
            <Text
              style={
                filter === f ? styles.filterTextSelected : styles.filterText
              }
            >
              {" "}
              {f}{" "}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* List of Applications */}
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ApplicationCard
            application={item}
            onPress={() =>
              router.push({ pathname: "/form", params: { id: item.id } })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {applications.length === 0
              ? "No applications yet. Tap the button below to add the first one."
              : `No applications with the status "${filter}".`}
          </Text>
        }
      />

      <Pressable style={styles.addButton} onPress={() => router.push("/form")}>
        <Text style={styles.addButtonText}> + Add Application </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "f3f4f6" },
  summary: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  total: { fontSize: 18, fontWeight: "bold", marginBottom: 6 },
  summaryRow: { flexDirection: "row", flexWrap: "wrap" },
  summaryItem: { marginRight: 14, fontWeight: "600" },
  filterRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 12 },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#999",
    marginRight: 6,
    marginBottom: 6,
    backgroundColor: "white",
  },
  filterSelected: { backgroundColor: "#1f2937", borderColor: "#1f2937" },
  filterText: { color: "#333" },
  filterTextSelected: { color: "white", fontWeight: "bold" },
  empty: { textAlign: "center", marginTop: 40, fontSize: 16, color: "#555" },
  addButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  addButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
