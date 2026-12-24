import React, { useState } from "react";
import { Alert } from "react-native";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import InstikitLogin from "@/components/InstikitLogin";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export default function ParentLogin() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}/ParentLogin`, { email, password });
      if (response.data._id && response.data.role) {
        Alert.alert("Login Success", "Welcome Parent!");
        await login(String(response.data._id), response.data.role, response.data);
      } else {
        setError(response.data.message || "Login failed.");
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || "Parent login is unavailable until the backend is updated.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <InstikitLogin
      error={error}
      loading={loading}
      onSubmit={handleLogin}
      fields={[
        { key: "email", label: "Email or Username", placeholder: "Email or Username", value: email, onChange: setEmail, keyboardType: "email-address", icon: "mail-outline" },
        { key: "password", label: "Password", placeholder: "Password", value: password, onChange: setPassword, secure: true, icon: "lock-closed-outline" },
      ]}
    />
  );
}
