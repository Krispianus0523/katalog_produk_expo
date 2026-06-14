import React from "react";
import { Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { COLORS } from "@/constants/colors";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <Header title="Tentang Pengembang" showBackButton={false} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={60} color={COLORS.primary} />
          </View>
          <Text style={styles.name}>Mahasiswa Dasar Pemrograman Mobile</Text>
          <Text style={styles.role}>Developer & Mobile Enthusiast</Text>
          
          <View style={styles.infoTable}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Semester</Text>
              <Text style={styles.infoValue}>4 (Empat)</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Mata Kuliah</Text>
              <Text style={styles.infoValue}>Dasar Pemrograman Mobile</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Kampus</Text>
              <Text style={styles.infoValue}>Universitas Terhormat</Text>
            </View>
          </View>
        </View>

        {/* Application Details */}
        <View style={styles.appCard}>
          <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
          <Text style={styles.appDesc}>
            <Text style={{ fontWeight: 'bold', color: COLORS.primary }}>Katalog Produk Digital</Text> adalah aplikasi penjelajah produk yang memungkinkan pengguna melihat berbagai macam produk secara dinamis, serta memfilter produk berdasarkan kategori pilihan menggunakan dummyjson API.
          </Text>
          
          <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Teknologi yang Digunakan</Text>
          
          <View style={styles.techBadgeContainer}>
            <View style={styles.techBadge}>
              <Text style={styles.techText}>React Native</Text>
            </View>
            <View style={styles.techBadge}>
              <Text style={styles.techText}>Expo Router</Text>
            </View>
            <View style={styles.techBadge}>
              <Text style={styles.techText}>TypeScript</Text>
            </View>
            <View style={styles.techBadge}>
              <Text style={styles.techText}>Axios API</Text>
            </View>
            <View style={styles.techBadge}>
              <Text style={styles.techText}>Vector Icons</Text>
            </View>
          </View>
        </View>

        <Text style={styles.footerText}>© 2026 Katalog Produk App. All Rights Reserved.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
    alignItems: "center",
  },
  profileCard: {
    width: "100%",
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 184, 0, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.textPrimary,
    textAlign: "center",
    marginBottom: 4,
  },
  role: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  infoTable: {
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  appCard: {
    width: "100%",
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.textPrimary,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 6,
  },
  appDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  techBadgeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  techBadge: {
    backgroundColor: "rgba(92, 91, 222, 0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 0.5,
    borderColor: COLORS.accent,
  },
  techText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: "600",
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 10,
    marginBottom: 20,
  },
});
