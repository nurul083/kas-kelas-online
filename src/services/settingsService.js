import db from "../firebase/firestore";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const settingRef = doc(db, "settings", "general");

export async function getSettings() {
  const snapshot = await getDoc(settingRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
}

export async function saveSettings(data) {
  await setDoc(settingRef, {
    ...data,
    initialized: true,
    createdAt: serverTimestamp(),
  });
}

export async function isInitialized() {
  const snapshot = await getDoc(settingRef);

  if (!snapshot.exists()) {
    return false;
  }

  return snapshot.data().initialized === true;
}