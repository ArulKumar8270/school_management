import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { INSTIKIT } from "@/constants/instikit";

type Field = {
  key: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (text: string) => void;
  secure?: boolean;
  keyboardType?: "default" | "email-address" | "numeric";
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function InstikitLogin({
  fields,
  error,
  loading,
  onSubmit,
}: {
  fields: Field[];
  error: string | null;
  loading: boolean;
  onSubmit: () => void;
}) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#fff" }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logo}>
          <Text style={styles.logoText}>S</Text>
        </View>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Sign in to your account to continue</Text>

        {fields.map((field) => (
          <View key={field.key} style={styles.field}>
            <Text style={styles.label}>{field.label}</Text>
            <View style={styles.inputWrap}>
              <Ionicons name={field.icon || (field.secure ? "lock-closed-outline" : "mail-outline")} size={18} color="#B0B0B0" />
              <TextInput
                style={styles.input}
                placeholder={field.placeholder}
                placeholderTextColor="#B0B0B0"
                value={field.value}
                onChangeText={field.onChange}
                secureTextEntry={field.secure ? !showPassword : false}
                keyboardType={field.keyboardType || "default"}
                autoCapitalize="none"
              />
              {field.secure ? (
                <TouchableOpacity onPress={() => setShowPassword((v) => !v)}>
                  <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={18} color="#B0B0B0" />
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.remember} onPress={() => setRemember((v) => !v)}>
          <View style={[styles.checkbox, remember && styles.checkboxOn]}>
            {remember ? <Ionicons name="checkmark" size={14} color="#fff" /> : null}
          </View>
          <Text style={styles.rememberText}>Remember Me</Text>
        </TouchableOpacity>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity onPress={() => router.replace("/(tabs)")}>
          <Text style={styles.changeRole}>Change Role</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.signIn} onPress={onSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.signInText}>Sign In</Text>}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40, backgroundColor: "#fff", flexGrow: 1 },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: INSTIKIT.maroon,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 28,
  },
  logoText: { color: "#fff", fontSize: 26, fontWeight: "800" },
  title: { fontSize: 30, fontWeight: "800", color: "#111", marginBottom: 6 },
  subtitle: { color: INSTIKIT.muted, marginBottom: 28, fontSize: 15 },
  field: { marginBottom: 16 },
  label: { fontWeight: "600", marginBottom: 8, color: "#222" },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: INSTIKIT.inputBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
    gap: 8,
  },
  input: { flex: 1, color: "#111", fontSize: 15 },
  remember: { flexDirection: "row", alignItems: "center", marginTop: 4, marginBottom: 16 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: INSTIKIT.maroon,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  checkboxOn: { backgroundColor: INSTIKIT.maroon },
  rememberText: { color: "#222", fontWeight: "500" },
  error: { color: "#dc2626", marginBottom: 8 },
  changeRole: { textAlign: "center", color: INSTIKIT.maroon, fontWeight: "700", marginTop: 20, marginBottom: 28 },
  signIn: {
    backgroundColor: INSTIKIT.signIn,
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: "center",
  },
  signInText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
