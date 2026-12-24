import { Stack } from "expo-router";
import React from "react";

export default function ParentLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#FFFFFF" },
        headerTintColor: "#9B1B4B",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    />
  );
}
