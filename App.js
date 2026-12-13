import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#070B14" />

      {/* Fixed Futuristic Header */}
      <View style={styles.header}>
        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>SYSTEM ONLINE // V2.6</Text>
        </View>

        <View style={styles.avatarGlowRing}>
          <Image
            source={require("./assets/profile.png")}
            style={styles.profileImage}
          />
        </View>

        <Text style={styles.name}>Kent Dwight Canlas</Text>
        <Text style={styles.course}>
          BS Information Technology // Mobile & Web Dev
        </Text>
      </View>

      {/* Scrollable Body */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={true}
      >
        {/* Telemetry / Quick Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>YR 02</Text>
            <Text style={styles.statLabel}>CLEARANCE</Text>
          </View>
          <View style={[styles.statBox, styles.statBoxMagenta]}>
            <Text style={[styles.statValue, styles.magentaText]}>12+</Text>
            <Text style={styles.statLabel}>BUILDS</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>99.9%</Text>
            <Text style={styles.statLabel}>UPTIME</Text>
          </View>
        </View>

        {/* Section 1: Extended Bio */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>// ABOUT_ME.LOG</Text>
          <Text style={styles.bioText}>
            Second-year Information Technology student engineering cross-platform
            mobile apps and interactive web interfaces. Currently building native
            layouts with React Native and Expo.
          </Text>
          <Text style={styles.bioText}>
            Focused on clean system architecture, responsive Flexbox grids, and
            dark-mode UI engineering. Always experimenting with new developer
            tools, hardware setups, and modern frameworks.
          </Text>
        </View>

        {/* Section 2: Tech Stack Pills */}
        <View style={[styles.card, styles.cardMagenta]}>
          <Text style={[styles.sectionTitle, styles.magentaTitle]}>
            // CORE_MODULES
          </Text>
          <View style={styles.tagWrap}>
            <View style={styles.neonTag}>
              <Text style={styles.neonTagText}>React Native</Text>
            </View>
            <View style={styles.neonTag}>
              <Text style={styles.neonTagText}>Expo Go</Text>
            </View>
            <View style={[styles.neonTag, styles.neonTagMagenta]}>
              <Text style={[styles.neonTagText, styles.magentaText]}>
                JavaScript ES6
              </Text>
            </View>
            <View style={styles.neonTag}>
              <Text style={styles.neonTagText}>Flexbox UI</Text>
            </View>
            <View style={[styles.neonTag, styles.neonTagMagenta]}>
              <Text style={[styles.neonTagText, styles.magentaText]}>
                Git & GitHub
              </Text>
            </View>
            <View style={styles.neonTag}>
              <Text style={styles.neonTagText}>HTML / CSS</Text>
            </View>
          </View>
        </View>

        {/* Section 3: Hobbies */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>// SIDE_QUESTS</Text>
          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyBullet}>▸</Text>
            <Text style={styles.hobbyText}>
              Gaming — Competitive PC & mobile strategy titles
            </Text>
          </View>
          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyBullet}>▸</Text>
            <Text style={styles.hobbyText}>
              Reading — Sci-fi novels, tech docs, and system design
            </Text>
          </View>
          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyBullet}>▸</Text>
            <Text style={styles.hobbyText}>
              Basketball — Weekend court runs and drills
            </Text>
          </View>
          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyBullet}>▸</Text>
            <Text style={styles.hobbyText}>
              Cooking — Experimenting with late-night recipes
            </Text>
          </View>
          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyBullet}>▸</Text>
            <Text style={styles.hobbyText}>
              Coding Side Projects — Browser trivia apps & hardware builds
            </Text>
          </View>
        </View>

        {/* Section 4: Active Missions */}
        <View style={[styles.card, styles.cardMagenta]}>
          <Text style={[styles.sectionTitle, styles.magentaTitle]}>
            // ACTIVE_MISSIONS
          </Text>
          <View style={styles.missionRow}>
            <Text style={styles.missionCode}>[LAB-06]</Text>
            <Text style={styles.missionDesc}>
              React Native Layout & Display Components
            </Text>
          </View>
          <View style={styles.missionRow}>
            <Text style={styles.missionCode}>[SYS-02]</Text>
            <Text style={styles.missionDesc}>
              Full-Stack Web & Database Architecture
            </Text>
          </View>
          <View style={styles.missionRow}>
            <Text style={styles.missionCode}>[UI-99]</Text>
            <Text style={styles.missionDesc}>
              Cyberpunk Neon Interface Prototyping
            </Text>
          </View>
        </View>

        {/* Section 5: Online Photo (URI) */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>// NETWORK_FEED (URI)</Text>
          <View style={styles.onlinePhotoRow}>
            <View style={styles.onlineImageFrame}>
              <Image
                source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
                style={styles.onlineImage}
              />
            </View>
            <View style={styles.onlineMeta}>
              <Text style={styles.onlineTitle}>REACT_NATIVE_CORE.PNG</Text>
              <Text style={styles.captionText}>
                Remote asset streamed via HTTPS URI with explicit width &
                height dimensions.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Neon Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 KENT DWIGHT CANLAS // ALL SYSTEMS NOMINAL
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#070B14",
  },
  header: {
    backgroundColor: "#0B1120",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 14,
    paddingBottom: 18,
    paddingHorizontal: 16,
    borderBottomWidth: 1.5,
    borderBottomColor: "#00F5FF",
    shadowColor: "#00F5FF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 8,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 255, 157, 0.1)",
    borderWidth: 1,
    borderColor: "#00FF9D",
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#00FF9D",
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#00FF9D",
    letterSpacing: 1.2,
  },
  avatarGlowRing: {
    padding: 4,
    borderRadius: 62,
    borderWidth: 2,
    borderColor: "#00F5FF",
    backgroundColor: "rgba(0, 245, 255, 0.08)",
    shadowColor: "#00F5FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 14,
    elevation: 12,
    marginBottom: 10,
  },
  profileImage: {
    width: 108,
    height: 108,
    borderRadius: 54,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 0.8,
    textShadowColor: "#00F5FF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginBottom: 4,
  },
  course: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7FDBFF",
    letterSpacing: 0.5,
  },
  body: {
    flex: 1,
    backgroundColor: "#070B14",
  },
  bodyContent: {
    padding: 16,
    paddingBottom: 28,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#0D1528",
    borderWidth: 1,
    borderColor: "#00F5FF",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    marginHorizontal: 4,
    shadowColor: "#00F5FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  statBoxMagenta: {
    borderColor: "#FF2A85",
    shadowColor: "#FF2A85",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#00F5FF",
    letterSpacing: 0.8,
  },
  magentaText: {
    color: "#FF2A85",
  },
  statLabel: {
    fontSize: 10,
    color: "#8FA3BF",
    marginTop: 2,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#0D1528",
    borderWidth: 1,
    borderColor: "rgba(0, 245, 255, 0.55)",
    borderLeftWidth: 4,
    borderLeftColor: "#00F5FF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#00F5FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  cardMagenta: {
    borderColor: "rgba(255, 42, 133, 0.55)",
    borderLeftColor: "#FF2A85",
    shadowColor: "#FF2A85",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#00F5FF",
    letterSpacing: 1.2,
    textShadowColor: "rgba(0, 245, 255, 0.6)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
    marginBottom: 10,
  },
  magentaTitle: {
    color: "#FF2A85",
    textShadowColor: "rgba(255, 42, 133, 0.6)",
  },
  bioText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#D6E4FF",
    marginBottom: 8,
  },
  tagWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  neonTag: {
    backgroundColor: "rgba(0, 245, 255, 0.1)",
    borderWidth: 1,
    borderColor: "#00F5FF",
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  neonTagMagenta: {
    backgroundColor: "rgba(255, 42, 133, 0.1)",
    borderColor: "#FF2A85",
  },
  neonTagText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#00F5FF",
  },
  hobbyItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  hobbyBullet: {
    fontSize: 14,
    color: "#FF2A85",
    fontWeight: "bold",
    marginRight: 8,
  },
  hobbyText: {
    fontSize: 14,
    color: "#D6E4FF",
    flex: 1,
    lineHeight: 20,
  },
  missionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    backgroundColor: "rgba(7, 11, 20, 0.6)",
    padding: 8,
    borderRadius: 8,
  },
  missionCode: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#00FF9D",
    marginRight: 10,
  },
  missionDesc: {
    fontSize: 13,
    color: "#E2ECFF",
    flex: 1,
  },
  onlinePhotoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  onlineImageFrame: {
    padding: 6,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FF2A85",
    backgroundColor: "#070B14",
    shadowColor: "#FF2A85",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
    marginRight: 14,
  },
  onlineImage: {
    width: 84,
    height: 84,
    borderRadius: 8,
  },
  onlineMeta: {
    flex: 1,
  },
  onlineTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
    letterSpacing: 0.6,
  },
  captionText: {
    fontSize: 12,
    lineHeight: 18,
    color: "#8FA3BF",
  },
  footer: {
    backgroundColor: "#0B1120",
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 1.5,
    borderTopColor: "#FF2A85",
  },
  footerText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#A8B8D0",
    letterSpacing: 1,
  },
});