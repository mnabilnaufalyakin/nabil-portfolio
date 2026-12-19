"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

// Keep the server and first hydration render identical.
export function useMounted() {
  return useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}
