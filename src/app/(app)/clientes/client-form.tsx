import type { Client } from "@/lib/types";

type ClientFormProps = {
  action: (formData: FormData) => void;
  defaultValues?: Partial<Client>;
  submitLabel: string;
};

export function ClientForm({ action, defaultValues, submitLabel }: ClientFormProps) {
  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="text-[13px] font-medium text-ink-soft">
        Nome
        <input
          type="text"
          name="name"
          required
          defaultValue={defaultValues?.name ?? ""}
          placeholder="Nome do cliente"
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
      </label>

      <label className="text-[13px] font-medium text-ink-soft">
        Telefone (opcional)
        <input
          type="tel"
          name="phone"
          defaultValue={defaultValues?.phone ?? ""}
          placeholder="(99) 99999-9999"
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
      </label>

      <label className="text-[13px] font-medium text-ink-soft">
        Observação (opcional)
        <input
          type="text"
          name="note"
          defaultValue={defaultValues?.note ?? ""}
          placeholder="Ex: prefere atendimento à tarde"
          className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink outline-none focus:border-ink-soft"
        />
      </label>

      <button type="submit" className="mt-2 h-[42px] rounded-[10px] bg-gold text-sm font-bold text-ink">
        {submitLabel}
      </button>
    </form>
  );
}
