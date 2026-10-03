"use client";
import { useEffect, useRef, useState } from "react";
import { useMotionState } from "./useMotionState";
const stages = [
  {
    name: "Entrada",
    kind: "INPUT",
    description: "Recebe um evento e verifica os campos disponíveis.",
  },
  {
    name: "Agente",
    kind: "CONTEXT",
    description: "Organiza o contexto e identifica a intenção do pedido.",
  },
  {
    name: "Ferramentas",
    kind: "ANALYSIS",
    description: "Consulta o catálogo de competências: “Digital — Sites e interfaces; Audiovisual — Produção e motion”. Combina a fonte com o pedido.",
  },
  {
    name: "Decisão",
    kind: "ROUTING",
    description:
      "Escolhe a rota adequada. Dados incompletos pedem revisão humana.",
  },
  {
    name: "Ação",
    kind: "EXECUTION",
    description: "Prepara a próxima operação no sistema de destino.",
  },
  {
    name: "Resultado",
    kind: "OUTPUT",
    description: "Entrega uma saída estruturada e mantém o histórico visível.",
  },
];
const scenarios = {
  contato: {
    name: "Novo contato",
    input: "Interesse em um site",
    context: "Intenção: projeto digital",
    tool: "Catálogo de competências",
    decision: "Informações suficientes",
    action: "Preparar registro no CRM",
    output: "Contato organizado → equipe comercial",
  },
  pedido: {
    name: "Novo pedido",
    input: "Solicitação de produção audiovisual",
    context: "Intenção: planejar produção",
    tool: "Regras de encaminhamento",
    decision: "Rota: produção",
    action: "Preparar briefing de entrada",
    output: "Briefing estruturado → produção",
  },
  documento: {
    name: "Documento incompleto",
    input: "Briefing sem prazo ou escopo",
    context: "Duas informações ausentes",
    tool: "Validador de campos",
    decision: "Exceção → revisão humana",
    action: "Preparar pedido de complemento",
    output: "Revisão necessária → pessoa responsável",
  },
};
export default function AILab({ compact = false }: { compact?: boolean }) {
  const { ref, visible, reduced } = useMotionState();
  const [scenario, setScenario] = useState<keyof typeof scenarios>("contato");
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState(0);
  const started = useRef(false);
  const data = scenarios[scenario];
  const values = [
    data.input,
    data.context,
    data.tool,
    data.decision,
    data.action,
    data.output,
  ];
  useEffect(() => {
    if (visible && !reduced && !started.current) {
      started.current = true;
      setStep(0);
      setRunning(true);
    }
  }, [visible, reduced]);
  useEffect(() => {
    if (!running || !visible || step >= 5 || reduced) return;
    const id = setTimeout(() => {
      setStep((s) => s + 1);
      setSelected((s) => Math.min(5, s + 1));
    }, 1250);
    return () => clearTimeout(id);
  }, [running, visible, step, reduced]);
  useEffect(() => {
    if (step === 5) setRunning(false);
  }, [step]);
  function run() {
    setStep(reduced ? 5 : 0);
    setSelected(reduced ? 5 : 0);
    setRunning(!reduced);
  }
  return (
    <div
      ref={ref}
      className={`workflow-shell ${compact ? "compact" : ""} ${visible && running ? "is-running" : ""}`}
      data-atmosphere="ai"
    >
      <div className="workflow-top">
        <span>
          <i />
          AGENTE / TRABALHO EM CONTEXTO
        </span>
        <span>DEMONSTRAÇÃO LOCAL</span>
      </div>
      <div className="workflow-intro">
        <h3>
          Um evento.
          <br />
          <span>Uma próxima ação.</span>
        </h3>
        <label>
          Evento de entrada
          <select
            value={scenario}
            onChange={(e) => {
              setScenario(e.target.value as keyof typeof scenarios);
              setStep(-1);
              setRunning(false);
              setSelected(0);
            }}
          >
            {Object.entries(scenarios).map(([key, s]) => (
              <option value={key} key={key}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="workflow-graph">
        <svg
          className="workflow-links"
          viewBox="0 0 900 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[
            "M145 65H455",
            "M455 65H755",
            "M755 65V230",
            "M755 230H455",
            "M455 230H145",
          ].map((d, i) => (
            <g key={d}>
              <path d={d} className={step > i ? "complete" : ""} />
              {step === i && running && (
                <path d={d} className="workflow-packet" />
              )}
            </g>
          ))}
        </svg>
        {stages.map((stage, i) => (
          <button
            key={stage.name}
            className={`workflow-node node-${i} ${step === i ? "active" : ""} ${step > i ? "done" : ""} ${selected === i ? "selected" : ""}`}
            aria-pressed={selected === i}
            onPointerEnter={() => setSelected(i)}
            onFocus={() => setSelected(i)}
            onClick={() => setSelected(i)}
          >
            <span className="node-overline">
              <b>0{i + 1}</b>
              {stage.kind}
              <i>{step > i ? "✓" : step === i ? "●" : "○"}</i>
            </span>
            <strong>{stage.name}</strong>
            <span className="node-value">
              {step >= i ? values[i] : "Aguardando etapa anterior"}
            </span>
          </button>
        ))}
      </div>
      <div className="workflow-detail">
        <span>
          0{selected + 1} / {stages[selected].kind}
        </span>
        <p>{stages[selected].description}</p>
      </div>
      {step >= 2 && <p className="agent-source">Fonte consultada · {data.tool}<br/><small>{scenario === "contato" ? "Catálogo: pedidos de sites → competência Digital → equipe comercial." : scenario === "pedido" ? "Encaminhamento: produção audiovisual → briefing de produção." : "Campos obrigatórios: escopo e prazo. Ausência → revisão humana."}</small></p>}
      <div className="workflow-output" role="status" aria-live="polite">
        <span>
          {step < 0
            ? "READY"
            : step === 5
              ? "DONE"
              : ["RECEIVED", "ANALYZING", "ANALYZING", "DECISION", "EXECUTING"][
                  step
                ]}
        </span>
        <p>
          {step < 0 ? "Escolha um evento e acompanhe o caminho." : values[step]}
        </p>
        <i style={{ width: `${Math.max(0, (step + 1) / 6) * 100}%` }} />
      </div>
      <div className="workflow-bottom">
        <button onClick={run}>
          {step < 0 ? "Executar fluxo" : "Executar novamente"} ↗
        </button>
        {running && <button onClick={() => setRunning(false)}>Pausar Ⅱ</button>}
        {!running && step >= 0 && step < 5 && (
          <button
            onClick={() => {
              setStep((s) => s + 1);
              setSelected(Math.min(5, step + 1));
            }}
          >
            Próxima etapa →
          </button>
        )}
        <span>Simulação explicativa. Sem IA conectada ou envio de dados.</span>
      </div>
    </div>
  );
}
