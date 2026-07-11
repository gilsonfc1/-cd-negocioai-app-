// design-reference.jsx
// Protótipo visual de referência — NegócioAI
// Recriado do zero em 11/07/2026 (o arquivo original da sessão anterior
// não pôde ser recuperado). Uso: referência de paleta, tipografia e UX
// para o Claude Code replicar ao construir o MVP real em Next.js.
//
// Público: MEI/autônomo brasileiro, baixo letramento financeiro,
// celular como ferramenta principal. Mobile-first (frame de 375px).

import { useState } from "react";
import { Plus, TrendingUp, TrendingDown, Users, Home, Calculator, User, X } from "lucide-react";

// ---- Tokens de design ----
// Cor: fundo neutro frio (não o bege/terracota "padrão de IA"), ink verde-petróleo
// escuro para transmitir solidez financeira, dourado como único acento de destaque
// (remete a "dinheiro/moeda", usado com moderação só em CTA e números positivos).
const tokens = {
  bg: "#F1F4F2",        // fundo frio, quase branco-esverdeado
  surface: "#FFFFFF",
  ink: "#0F2E29",        // verde-petróleo quase preto — texto principal
  inkSoft: "#5B6F6A",    // texto secundário
  gold: "#D6A73B",       // único acento de destaque (CTA, saldo positivo)
  income: "#2F8F5B",
  expense: "#C4483B",
  border: "#E1E7E3",
};

const mockEntries = [
  { id: 1, desc: "Corte + barba — cliente Marcos", cat: "Serviço", value: 45, type: "income", date: "Hoje" },
  { id: 2, desc: "Compra de produtos", cat: "Insumos", value: 120, type: "expense", date: "Hoje" },
  { id: 3, desc: "Manicure — cliente Joana", cat: "Serviço", value: 35, type: "income", date: "Ontem" },
  { id: 4, desc: "Conta de luz", cat: "Contas fixas", value: 89, type: "expense", date: "Ontem" },
];

const catColor = { "Serviço": tokens.income, "Insumos": "#B5895A", "Contas fixas": "#7A6FB0" };

export default function DesignReference() {
  const [showModal, setShowModal] = useState(false);
  const income = mockEntries.filter(e => e.type === "income").reduce((s, e) => s + e.value, 0);
  const expense = mockEntries.filter(e => e.type === "expense").reduce((s, e) => s + e.value, 0);
  const balance = income - expense;

  return (
    <div style={{ display: "flex", justifyContent: "center", background: "#DDE3DF", minHeight: "100vh", padding: "24px 0", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Frame mobile 375px — todo o app deve ser testado nessa largura */}
      <div style={{ width: 375, minHeight: 780, background: tokens.bg, borderRadius: 28, overflow: "hidden", position: "relative", boxShadow: "0 20px 50px rgba(15,46,41,0.25)" }}>

        {/* Header */}
        <div style={{ padding: "24px 20px 0" }}>
          <div style={{ fontSize: 13, color: tokens.inkSoft, fontWeight: 500 }}>Boa tarde,</div>
          <div style={{ fontSize: 22, color: tokens.ink, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>Camila</div>
        </div>

        {/* Card de saldo — elemento assinatura: número grande em mono, cor muda por sinal */}
        <div style={{ margin: "16px 20px 0", background: tokens.ink, borderRadius: 20, padding: "20px 22px" }}>
          <div style={{ color: "#B9CFC8", fontSize: 12, letterSpacing: 0.4, textTransform: "uppercase" }}>Saldo deste mês</div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 36,
            fontWeight: 600,
            color: balance >= 0 ? tokens.gold : "#E5877D",
            marginTop: 4,
          }}>
            {balance >= 0 ? "+ " : "- "}R$ {Math.abs(balance).toFixed(2).replace(".", ",")}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#9FD8B8", fontSize: 13 }}>
              <TrendingUp size={15} /> R$ {income.toFixed(2).replace(".", ",")}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#EFA79E", fontSize: 13 }}>
              <TrendingDown size={15} /> R$ {expense.toFixed(2).replace(".", ",")}
            </div>
          </div>
        </div>

        {/* Aviso obrigatório de estimativa fiscal — regra não-negociável nº2 do CLAUDE.md */}
        <div style={{ margin: "12px 20px 0", fontSize: 11, color: tokens.inkSoft, background: "#E7E0CC", borderRadius: 10, padding: "8px 12px", lineHeight: 1.4 }}>
          Valores fiscais são estimativas. Confirme sempre no Portal do Simples Nacional antes de pagar.
        </div>

        {/* Lista de lançamentos */}
        <div style={{ margin: "20px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: tokens.ink, fontFamily: "'Space Grotesk', sans-serif" }}>Lançamentos</div>
          <div style={{ fontSize: 12, color: tokens.inkSoft }}>Ver todos</div>
        </div>

        <div style={{ margin: "10px 20px 100px", display: "flex", flexDirection: "column", gap: 8 }}>
          {mockEntries.map(e => (
            <div key={e.id} style={{ background: tokens.surface, border: `1px solid ${tokens.border}`, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: 999, background: catColor[e.cat] || tokens.inkSoft, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, color: tokens.ink, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.desc}</div>
                <div style={{ fontSize: 11.5, color: tokens.inkSoft, marginTop: 2 }}>{e.cat} · {e.date}</div>
              </div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, fontWeight: 600, color: e.type === "income" ? tokens.income : tokens.expense, flexShrink: 0 }}>
                {e.type === "income" ? "+" : "-"}R$ {e.value.toFixed(2).replace(".", ",")}
              </div>
            </div>
          ))}
        </div>

        {/* Botão flutuante — ação mais frequente do app */}
        <button
          onClick={() => setShowModal(true)}
          style={{
            position: "absolute", bottom: 84, right: 20,
            width: 56, height: 56, borderRadius: 999,
            background: tokens.gold, border: "none",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 20px rgba(214,167,59,0.45)", cursor: "pointer",
          }}
          aria-label="Novo lançamento"
        >
          <Plus size={26} color={tokens.ink} strokeWidth={2.5} />
        </button>

        {/* Nav inferior */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 68, background: tokens.surface, borderTop: `1px solid ${tokens.border}`, display: "flex", alignItems: "center", justifyContent: "space-around" }}>
          <NavItem icon={<Home size={20} />} label="Início" active />
          <NavItem icon={<Users size={20} />} label="Clientes" />
          <NavItem icon={<Calculator size={20} />} label="MEI/DAS" />
          <NavItem icon={<User size={20} />} label="Perfil" />
        </div>

        {/* Modal simples de novo lançamento (visual apenas) */}
        {showModal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,46,41,0.55)", display: "flex", alignItems: "flex-end", zIndex: 10 }}>
            <div style={{ background: tokens.surface, width: "100%", borderRadius: "20px 20px 0 0", padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: tokens.ink, fontFamily: "'Space Grotesk', sans-serif" }}>Novo lançamento</div>
                <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                  <X size={20} color={tokens.inkSoft} />
                </button>
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <div style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 10, background: tokens.income, color: "#fff", fontSize: 13, fontWeight: 600 }}>Receita</div>
                <div style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 10, background: tokens.bg, color: tokens.inkSoft, fontSize: 13, fontWeight: 600 }}>Gasto</div>
              </div>
              <div style={{ fontSize: 11, color: tokens.inkSoft, marginBottom: 4 }}>Descrição do lançamento — a categoria é sugerida automaticamente a partir daqui.</div>
              <div style={{ height: 42, borderRadius: 10, border: `1px solid ${tokens.border}`, marginBottom: 12 }} />
              <div style={{ height: 42, borderRadius: 10, background: tokens.gold, display: "flex", alignItems: "center", justifyContent: "center", color: tokens.ink, fontWeight: 700, fontSize: 14 }}>
                Salvar lançamento
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: active ? tokens.gold : tokens.inkSoft }}>
      {icon}
      <span style={{ fontSize: 10, fontWeight: 600 }}>{label}</span>
    </div>
  );
}
