import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const initialMeds = [
  { name: "Vitamin D", time: "08:00", taken: true },
  { name: "Blood pressure tablet", time: "12:00", taken: false },
  { name: "Evening supplement", time: "20:00", taken: false }
];

export default function App() {
  const [meds, setMeds] = useState(initialMeds);
  const completed = meds.filter(med => med.taken).length;

  function toggle(index) {
    setMeds(current => current.map((med, itemIndex) => (
      itemIndex === index ? { ...med, taken: !med.taken } : med
    )));
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>Health assistant</Text>
        <Text style={styles.title}>Med Reminder</Text>
        <View style={styles.summary}>
          <Text style={styles.summaryNumber}>{completed}/{meds.length}</Text>
          <Text style={styles.summaryText}>doses completed today</Text>
        </View>
        {meds.map((med, index) => (
          <Pressable key={med.name} onPress={() => toggle(index)} style={styles.card}>
            <View>
              <Text style={styles.medName}>{med.name}</Text>
              <Text style={styles.medTime}>{med.time}</Text>
            </View>
            <Text style={[styles.badge, med.taken && styles.badgeDone]}>
              {med.taken ? "Taken" : "Due"}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#101820" },
  content: { padding: 24, gap: 16 },
  kicker: { color: "#38bdf8", fontWeight: "800", textTransform: "uppercase" },
  title: { color: "white", fontSize: 42, fontWeight: "900" },
  summary: { backgroundColor: "#0f766e", borderRadius: 12, padding: 22 },
  summaryNumber: { color: "white", fontSize: 36, fontWeight: "900" },
  summaryText: { color: "#d1fae5", fontSize: 16 },
  card: {
    alignItems: "center",
    backgroundColor: "#172336",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 18
  },
  medName: { color: "white", fontSize: 18, fontWeight: "800" },
  medTime: { color: "#94a3b8", marginTop: 4 },
  badge: { color: "#fbbf24", fontWeight: "900" },
  badgeDone: { color: "#34d399" }
});
