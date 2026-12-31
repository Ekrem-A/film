"use server";

import { after } from "next/server";
import { getSettings } from "../data";
import { sendContactMail } from "../mail";
import { isSupabaseConfigured } from "../supabase/env";
import { createPublicClient } from "../supabase/public";

export interface ContactState {
  status: "idle" | "success" | "error";
  message: string;
  values?: Record<string, string>;
}

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const read = (key: string, max: number) => String(formData.get(key) ?? "").trim().slice(0, max);
  const values = {
    name: read("name", 100),
    phone: read("phone", 30),
    email: read("email", 150),
    service_interested: read("service", 100),
    message: read("message", 2000),
  };
  const fail = (message: string): ContactState => ({ status: "error", message, values });
  const success: ContactState = {
    status: "success",
    message: "Mesajınız ulaştı. En kısa sürede size dönüş yapacağız.",
  };

  // Botların doldurduğu gizli alan.
  if (read("website", 100)) return success;

  if (values.name.length < 2) return fail("Lütfen adınızı yazın.");
  if (values.phone.replace(/\D/g, "").length < 10) return fail("Lütfen geçerli bir telefon numarası yazın.");
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return fail("E-posta adresi geçersiz.");
  if (values.message.length < 5) return fail("Lütfen kısaca ihtiyacınızı yazın.");

  const unavailable = "Mesajınız şu anda gönderilemedi. Lütfen telefonla ulaşın veya daha sonra deneyin.";
  if (!isSupabaseConfigured) return fail(unavailable);

  const { error } = await createPublicClient().from("contact_messages").insert(values);
  if (error) {
    console.error("İletişim formu kaydedilemedi:", error.message);
    return fail(unavailable);
  }
  const { email } = await getSettings();
  after(() => sendContactMail(email, values));
  return success;
}
