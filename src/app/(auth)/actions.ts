"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function siteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const netlifyUrl = process.env.URL?.trim();
  if (netlifyUrl) return netlifyUrl.replace(/\/+$/, "");

  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProductionUrl) return `https://${vercelProductionUrl.replace(/\/+$/, "")}`;

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

function errorRedirect(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function logAuthError(action: string, error: { code?: string; status?: number }) {
  console.error(`[auth] ${action} failed`, { code: error.code, status: error.status });
}

export async function signInWithPassword(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!EMAIL_RE.test(email) || !password) {
    errorRedirect("/login", "Escreve o teu e-mail completo e a senha.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    logAuthError("signIn", error);
    errorRedirect(
      "/login",
      error.code === "email_not_confirmed"
        ? "Confirma primeiro o e-mail que te enviámos."
        : "E-mail ou senha incorretos. Se esqueceste a senha, toca em Esqueci minha senha.",
    );
  }

  redirect("/dashboard");
}

export async function signInWithMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL_RE.test(email)) {
    errorRedirect("/login", "Escreve o teu e-mail completo para receber o link.");
  }
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${siteUrl()}/auth/callback` },
  });

  if (error) {
    logAuthError("magicLink", error);
    errorRedirect("/login", "Não foi possível enviar o link. Espera um minuto e tenta outra vez.");
  }

  redirect(`/login?info=${encodeURIComponent("Enviamos um link de acesso para o seu e-mail.")}`);
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!EMAIL_RE.test(email)) {
    errorRedirect("/cadastro", "Escreve o teu e-mail completo, sem espaços.");
  }
  if (password.length < 6) {
    errorRedirect("/cadastro", "A senha precisa ter pelo menos 6 caracteres.");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${siteUrl()}/auth/callback` },
  });

  if (error) {
    logAuthError("signUp", error);
    errorRedirect(
      "/cadastro",
      error.code === "weak_password"
        ? "Senha fraca. Usa pelo menos 6 caracteres, com letras e números."
        : error.code === "over_email_send_rate_limit" || error.status === 429
          ? "Muitas tentativas seguidas. Espera uns minutos e tenta outra vez."
          : "Não foi possível criar a conta agora. Tenta outra vez daqui a um minuto.",
    );
  }

  // Supabase devolve sucesso sem sessão e sem identities quando o e-mail já existe.
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    redirect(
      `/login?info=${encodeURIComponent("Já tens conta com este e-mail. Entra ou toca em Esqueci minha senha.")}`,
    );
  }

  if (data.session && data.user) {
    await supabase.from("events").insert({ user_id: data.user.id, event_name: "signup_completed" });
    redirect("/dashboard");
  }

  redirect(
    `/login?info=${encodeURIComponent("Conta criada! Confirme seu e-mail para entrar.")}`,
  );
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL_RE.test(email)) {
    errorRedirect("/recuperar-senha", "Escreve o teu e-mail completo, sem espaços.");
  }
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl()}/auth/callback?next=/atualizar-senha`,
  });

  if (error) {
    logAuthError("passwordReset", error);
    errorRedirect("/recuperar-senha", "Não foi possível enviar agora. Espera uns minutos e tenta outra vez.");
  }

  redirect(
    `/login?info=${encodeURIComponent("Se o e-mail existir, enviamos um link de recuperação.")}`,
  );
}

export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");

  if (password.length < 6) {
    errorRedirect("/atualizar-senha", "A senha precisa ter pelo menos 6 caracteres.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    errorRedirect("/atualizar-senha", "Não foi possível atualizar sua senha.");
  }

  redirect(`/login?info=${encodeURIComponent("Senha atualizada. Faça login novamente.")}`);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
