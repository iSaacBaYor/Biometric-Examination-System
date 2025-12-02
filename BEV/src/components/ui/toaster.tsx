import React from "react";

// Completely disabled Toaster to prevent React child object errors
export function Toaster() {
  console.log("🚫 Toaster disabled to prevent React child object errors");

  // Return empty component - no toast rendering
  return null;
}
