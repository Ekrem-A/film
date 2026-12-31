import nodemailer from "nodemailer";

interface ContactMail {
  name: string;
  phone: string;
  email: string;
  service_interested: string;
  message: string;
}

// Google hesabı ve "uygulama şifresi" ile gönderir. Mesaj zaten kayıtlı olduğu için hata sadece loglanır.
export async function sendContactMail(to: string, data: ContactMail) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (!user || !pass) {
    console.warn("E-posta gönderilmedi: SMTP_USER veya SMTP_PASSWORD tanımlı değil.");
    return;
  }

  try {
    await nodemailer.createTransport({ service: "gmail", auth: { user, pass } }).sendMail({
      from: { name: "Web sitesi iletişim formu", address: user },
      to: to || user,
      replyTo: data.email ? { name: data.name, address: data.email } : undefined,
      subject: `Yeni mesaj: ${data.name}`,
      text: [
        `Ad Soyad: ${data.name}`,
        `Telefon: ${data.phone}`,
        `E-posta: ${data.email || "-"}`,
        `Hizmet: ${data.service_interested || "-"}`,
        "",
        data.message,
      ].join("\n"),
    });
  } catch (error) {
    console.error("İletişim e-postası gönderilemedi:", error instanceof Error ? error.message : error);
  }
}
