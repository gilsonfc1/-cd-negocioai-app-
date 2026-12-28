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

export async function signInWithPassword(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    errorRedirect("/login", "E-mail ou senha incorretos.");
  }

  redirect("/dashboard");
}

export async function signInWithMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${siteUrl()}/auth/callback` },
  });

  if (error) {
    errorRedirect("/login", "Não foi possível enviar o link. Tente novamente.");
  }

  redirect(`/login?info=${encodeURIComponent("Enviamos um link de acesso para o seu e-mail.")}`);
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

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
    errorRedirect("/cadastro", "Não foi possível criar sua conta. Tente novamente.");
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
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl()}/auth/callback?next=/atualizar-senha`,
  });

  if (error) {
    errorRedirect("/recuperar-senha", "Não foi possível enviar o e-mail de recuperação.");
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
