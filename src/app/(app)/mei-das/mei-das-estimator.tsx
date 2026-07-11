"use client";

import { useState } from "react";
import { formatBRL } from "@/lib/format";

const DEFAULT_TETO_MEI = 81000;
const DEFAULT_ALIQUOTA_DAS = 6;

export function MeiDasEstimator({
  yearIncome,
  monthIncome,
}: {
  yearIncome: number;
  monthIncome: number;
}) {
  const [tetoMei, setTetoMei] = useState(DEFAULT_TETO_MEI);
  const [aliquota, setAliquota] = useState(DEFAULT_ALIQUOTA_DAS);

  const percentualTeto = tetoMei > 0 ? Math.min((yearIncome / tetoMei) * 100, 999) : 0;
  const dasEstimado = (aliquota / 100) * monthIncome;

  return (
    <div className="mt-4">
      <div className="rounded-[10px] bg-[#E7E0CC] p-3 text-[11px] leading-snug text-ink-soft">
        Valores fiscais são estimativas. Confirme sempre no Portal do Simples Nacional / Receita
        Federal antes de pagar.
      </div>

      <div className="mt-4 rounded-[16px] border border-border bg-surface p-4">
        <div className="text-[13px] font-medium text-ink-soft">Receita acumulada em {new Date().getFullYear()}</div>
        <div className="mt-1 font-mono text-2xl font-semibold text-ink">
          R$ {formatBRL(yearIncome)}
        </div>

        <label className="mt-4 block text-[13px] font-medium text-ink-soft">
          Teto anual do MEI (editável — confira o valor vigente)
          <input
            type="number"
            value={tetoMei}
            onChange={(e) => setTetoMei(Number(e.target.value) || 0)}
            className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 font-mono text-sm text-ink outline-none focus:border-ink-soft"
          />
        </label>

        <div className="mt-3">
          <div className="flex justify-between text-[12px] text-ink-soft">
            <span>{percentualTeto.toFixed(1)}% do teto</span>
            <span>R$ {formatBRL(tetoMei)}</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-border">
            <div
              className={`h-full ${percentualTeto >= 90 ? "bg-expense" : "bg-gold"}`}
              style={{ width: `${Math.min(percentualTeto, 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-[16px] border border-border bg-surface p-4">
        <div className="text-[13px] font-medium text-ink-soft">DAS estimado do mês atual</div>
        <div className="mt-1 font-mono text-2xl font-semibold text-ink">
          R$ {formatBRL(dasEstimado)}
        </div>

        <label className="mt-4 block text-[13px] font-medium text-ink-soft">
          Alíquota estimada % (editável — confira a alíquota da sua atividade)
          <input
            type="number"
            step="0.1"
            value={aliquota}
            onChange={(e) => setAliquota(Number(e.target.value) || 0)}
            className="mt-1 h-[42px] w-full rounded-[10px] border border-border bg-bg px-3 font-mono text-sm text-ink outline-none focus:border-ink-soft"
          />
        </label>

        <div className="mt-2 text-[12px] text-ink-soft">
          Baseado na receita do mês atual: R$ {formatBRL(monthIncome)}
        </div>
      </div>
    </div>
  );
}
