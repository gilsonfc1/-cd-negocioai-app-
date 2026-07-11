"use client";

import { useState, useTransition } from "react";
import type { Client, Entry } from "@/lib/types";
import { suggestCategory } from "./actions";

type EntryFormProps = {
  action: (formData: FormData) => void;
  defaultValues?: Partial<Entry>;
  submitLabel: string;
  clients?: Client[];
};

export function EntryForm({ action, defaultValues, submitLabel, clients = [] }: EntryFormProps) {
  const type = defaultValues?.type ?? "expense";
  const today = new Date().toISOString().slice(0, 10);

  const [description, setDescription] = useState(defaultValues?.description ?? "");
  const [category, setCategory] = useState(defaultValues?.category ?? "");
  const [isSuggesting, startSuggesting] = useTransition();

  function handleSuggestCategory() {
    if (!description.trim()) return;
    startSuggesting(async () => {
      const suggested = await suggestCategory(description);
      if (suggested) setCategory(suggested);
    });
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <label className="flex-1">
          <input type="radio" name="type" value="income" defaultChecked={type === "income"} className="peer sr-only" />
          <div className="rounded-[10px] border border-border bg-bg py-2.5 text-center text-sm font-semibold text-ink-soft peer-checked:border-income peer-checked:bg-income peer-checked:text-white">
            Receita
          </div>
        </label>
        <label className="flex-1">
          <input type="radio" name="type" value="expense" defaultChecked={type === "expense"} className="peer sr-only" />
          <div className="rounded-[10px] border border-border bg-bg py-2.5 text-center text-sm font-semibold text-ink-soft peer-checked:border-expense peer-checked:bg-expense peer-checked:text-white">
            Gasto
          </div>
        </label>
      </div>

      <label className="text-[13px] font-medium text-ink-soft">
        Valor (R$)
        <input
          type="text"
          inputMode="decimal"
          name="amount"
          required
          defaultValue={defaultValues?.amount}
          placeholder="0,00"
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 font-mono text-sm text-ink outline-none focus:border-ink-soft"
        />
      </label>

      <label className="text-[13px] font-medium text-ink-soft">
        Descrição
        <input
          type="text"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ex: Corte + barba — cliente Marcos"
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
      </label>

      <div>
        <div className="flex items-center justify-between text-[13px] font-medium text-ink-soft">
          <label htmlFor="category">Categoria</label>
          <button
            type="button"
            onClick={handleSuggestCategory}
            disabled={!description.trim() || isSuggesting}
            className="text-[12px] font-semibold text-gold disabled:opacity-40"
          >
            {isSuggesting ? "Sugerindo..." : "Sugerir categoria"}
          </button>
        </div>
        <input
          id="category"
          type="text"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Ex: Serviço, Insumos, Contas fixas"
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
      </div>

      {clients.length > 0 && (
        <label className="text-[13px] font-medium text-ink-soft">
          Cliente (opcional, só para receitas)
          <select
            name="client_id"
            defaultValue={defaultValues?.client_id ?? ""}
            className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
          >
            <option value="">Nenhum</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="text-[13px] font-medium text-ink-soft">
        Data
        <input
          type="date"
          name="date"
          required
          defaultValue={defaultValues?.date ?? today}
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
      </label>

      <button type="submit" className="mt-2 h-[42px] rounded-[10px] bg-gold text-sm font-bold text-ink">
        {submitLabel}
      </button>
    </form>
  );
}
