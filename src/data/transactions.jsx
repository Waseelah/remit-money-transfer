// Transactions live in Firestore at users/{uid}/transactions/{id}.
// Amounts are stored as numbers; the date, currency text and icon are built when shown.
import React, { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  limit as limitTo,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { BiSolidDollarCircle } from "react-icons/bi";
import { IoWifi } from "react-icons/io5";
import { db } from "../firebase/firebase";
import { useAuth } from "../auth/useAuth";

const transactionsOf = (uid) => collection(db, "users", uid, "transactions");

/** Saves a transaction for the signed-in user. New transactions start as "Pending". */
export function addTransaction(uid, { kind, type, amount, currency = "NGN", ...details }) {
  return addDoc(transactionsOf(uid), {
    kind, // "send" | "convert" | "receive"
    type,
    amount: Number(amount),
    currency,
    status: "Pending",
    ...details,
    createdAt: serverTimestamp(),
  });
}

const ICONS = {
  send: { icon: <BiSolidDollarCircle className="text-red-500" size={20} />, iconBg: "bg-red-100" },
  receive: { icon: <BiSolidDollarCircle className="text-green-500" size={20} />, iconBg: "bg-green-100" },
  convert: { icon: <IoWifi className="text-purple-500" size={20} />, iconBg: "bg-purple-100" },
};

function formatAmount(amount, currency) {
  try {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency }).format(amount);
  } catch {
    return `${currency} ${Number(amount).toLocaleString()}`;
  }
}

function toRow(doc) {
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    ...(ICONS[data.kind] || ICONS.send),
    // createdAt is null for a moment after a write, until the server sets it.
    date: data.createdAt
      ? data.createdAt.toDate().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "Just now",
    amount: formatAmount(data.amount, data.currency || "NGN"),
  };
}

/** Live list of the signed-in user's transactions, newest first. */
export function useTransactions(max) {
  const { user } = useAuth();
  const [state, setState] = useState({ transactions: [], loading: true, error: null });

  useEffect(() => {
    if (!user) return undefined;
    const parts = [transactionsOf(user.uid), orderBy("createdAt", "desc")];
    if (max) parts.push(limitTo(max));
    return onSnapshot(
      query(...parts),
      (snap) => setState({ transactions: snap.docs.map(toRow), loading: false, error: null }),
      () => setState({ transactions: [], loading: false, error: "Could not load transactions." })
    );
  }, [user, max]);

  return state;
}
