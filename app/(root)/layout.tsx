import { onBoard } from "@/features/auth/action/onboard";
import { auth } from "@clerk/nextjs/server";
import React from "react";

async function RootGrouplayout({ children }: { children: React.ReactNode }) {
  await auth.protect();
  await onBoard();
  return <div>{children}</div>;
}

export default RootGrouplayout;
