"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

function errorRedirect(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

// Use the same host where the user requested the email link. This is
// important for Vercel preview deployments: the callback must return to the
// preview origin, not to the production URL stored in an environment variable.
async function getRequestSiteUrl(): Promise<string> {
  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin");
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (origin && host) {
    try {
      const parsedOrigin = new URL(origin);
      if (parsedOrigin.host === host) return parsedOrigin.origin;
    } catch {
      // Fall back to the configured site URL below.
    }
  }

  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) {
    throw new Error("NEXT_PUBLIC_SITE_URL não está configurada.");
  }
  return configuredUrl.replace(/\/$/, "");
}

export async function signInWithPassword(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    errorRedirect("/login", "E-mail ou senha incorretos.");
  }

  redirect("/dashboard");
}

export async function signInWithMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const siteUrl = await getRequestSiteUrl();
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${siteUrl}/auth/confirm` },
  });

  if (error) {
    errorRedirect("/login", "Não foi possível enviar o link. Tente novamente.");
  }

  redirect(`/login?info=${encodeURIComponent("Enviamos um link de acesso para o seu e-mail.")}`);
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (password.length < 6) {
    errorRedirect("/cadastro", "A senha precisa ter pelo menos 6 caracteres.");
  }

  const siteUrl = await getRequestSiteUrl();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${siteUrl}/auth/callback` },
  });

  if (error) {
    errorRedirect("/cadastro", "Não foi possível criar sua conta. Tente novamente.");
  }

  // Só existe sessão aqui se a confirmação de e-mail estiver desativada no
  // projeto Supabase. Com confirmação obrigatória, o evento não é
  // registrado agora (best-effort, não é bloqueante para o cadastro).
  if (data.session && data.user) {
    await supabase.from("events").insert({ user_id: data.user.id, event_name: "signup_completed" });
    redirect("/dashboard");
  }

  redirect(
    `/login?info=${encodeURIComponent("Conta criada! Confirme seu e-mail para entrar.")}`,
  );
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const siteUrl = await getRequestSiteUrl();
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/atualizar-senha`,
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
