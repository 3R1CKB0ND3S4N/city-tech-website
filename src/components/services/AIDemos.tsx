"use client";
import { useEffect, useState } from "react";
import { useMotionState } from "../experiences/useMotionState";
export function ManualIntelligent({ compact = false }: { compact?: boolean }) {
  const { ref, visible, reduced } = useMotionState();
  const [mode, setMode] = useState(0),
    [step, setStep] = useState(-1),
    [running, setRunning] = useState(false);
  const manual = [
    "Formulário",
    "Copiar informação",
    "Planilha",
    "Atualizar CRM",
    "Enviar e-mail",
    "Criar lembrete",
    "Avisar vendedor",
  ];
  useEffect(() => {
    if (!visible || !running || reduced) return;
    const timer = setTimeout(
      () => {
        if (step >= (mode ? 2 : 6)) {
          setRunning(false);
          return;
        }
        setStep((s) => s + 1);
      },
      mode ? 850 : 650,
    );
    return () => clearTimeout(timer);
  }, [visible, running, step, mode, reduced]);
  function run() {
    setStep(reduced ? (mode ? 3 : 7) : 0);
    setRunning(!reduced);
  }
  return (
    <div
      ref={ref}
      className={`service-demo manual-intelligent ${compact ? "compact" : ""}`}
    >
      <div className="demo-toolbar">
        <b>Um novo contato.</b>
        <span>MESMO EVENTO</span>
      </div>
      <div
        className="demo-segments"
        aria-label="Comparar processo manual e inteligente"
      >
        {["Manual", "Inteligente"].map((n, i) => (
          <button
            key={n}
            aria-pressed={mode === i}
            onClick={() => {
              setMode(i);
              setStep(-1);
              setRunning(false);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      {mode === 0 ? (
        <ol className="manual-chain">
          {manual.map((m, i) => (
            <li key={m} className={step >= i ? "complete" : ""}>
              <span>{step > i ? "✓" : String(i + 1).padStart(2, "0")}</span>
              {m}
              <small>{i === 0 ? "entrada" : "ação de uma pessoa"}</small>
            </li>
          ))}
        </ol>
      ) : (
        <div className="intelligent-flow">
          <div className={step >= 0 ? "complete" : ""}>
            NOVO CONTATO <span>→</span>
          </div>
          <div className={`automation-center ${step >= 1 ? "complete" : ""}`}>
            SISTEMA INTELIGENTE<small>Regras + contexto + execução</small>
          </div>
          <div className="automation-results">
            {[
              "Qualificação",
              "CRM atualizado",
              "Mensagem contextual",
              "Acompanhamento",
            ].map((n) => (
              <span key={n} className={step >= 2 ? "complete" : ""}>
                {step >= 2 ? "✓" : "○"} {n}
              </span>
            ))}
          </div>
        </div>
      )}
      <p className="demo-feedback" aria-live="polite">
        {step < 0
          ? mode
            ? "Uma entrada aciona etapas conectadas."
            : "A informação passa de uma ferramenta para outra, por ação manual."
          : step >= (mode ? 2 : 6)
            ? mode
              ? "Ações organizadas a partir do mesmo evento. Exceções podem seguir para revisão."
              : "A equipe concluiu cada transferência de informação."
            : mode
              ? "O sistema aplica regras e distribui as ações."
              : `Etapa ${step + 1}: ${manual[step]}.`}
      </p>
      <button className="demo-primary" onClick={run}>
        {running ? "Reiniciar demonstração" : "Executar demonstração"} →
      </button>
      <small className="simulation-label">
        SIMULAÇÃO EXPLICATIVA · SEM ENVIO DE DADOS
      </small>
    </div>
  );
}
export function IntegrationsDemo() {
  const [route, setRoute] = useState(-1);
  const paths = [
    ["Site", "IA", "CRM", "E-mail"],
    ["CRM", "Base de dados", "Painel"],
  ];
  const active = route < 0 ? [] : paths[route];
  return (
    <div className="service-demo integrations-demo">
      <div className="demo-toolbar">
        <b>Informação que encontra destino.</b>
      </div>
      <div className="integration-systems">
        {["Site", "IA", "CRM", "E-mail", "ERP", "Base de dados", "Painel"].map(
          (n) => (
            <span className={active.includes(n) ? "connected" : ""} key={n}>
              {n}
            </span>
          ),
        )}
      </div>
      <div className="demo-segments">
        {["Contato → relacionamento", "Operação → análise"].map((n, i) => (
          <button
            aria-pressed={route === i}
            onClick={() => setRoute(i)}
            key={n}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="integration-route" role="status">
        {route < 0 ? (
          <p>Sistemas isolados. Escolha um caminho para conectá-los.</p>
        ) : (
          <>
            <ol>
              {active.map((n, i) => (
                <li key={n}>
                  <b>{n}</b>
                  {i < active.length - 1 && <span>→</span>}
                </li>
              ))}
            </ol>
            <p>
              {route === 0
                ? "O site recebe o contato; a IA interpreta o interesse; o CRM registra; o e-mail recebe o contexto para responder."
                : "Um registro do CRM alimenta a base de dados e aparece organizado no painel da operação."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
const answers = [
  {
    q: "Qual é o prazo de entrega da peça Aurora?",
    answer: "O prazo previsto é de 15 dias úteis após a confirmação.",
    source: "Catálogo de produtos.pdf · página 4",
    quote: "Aurora — produção sob encomenda: 15 dias úteis.",
  },
  {
    q: "Como solicitar uma troca?",
    answer:
      "O atendimento precisa do número do pedido e de uma descrição da solicitação.",
    source: "Procedimentos.doc · seção Atendimento",
    quote:
      "Registrar o pedido e o motivo da troca antes de encaminhar à equipe.",
  },
];
export function KnowledgeDemo() {
  const { ref, visible, reduced } = useMotionState();
  const [question, setQuestion] = useState(0),
    [step, setStep] = useState(0),
    [run, setRun] = useState(false);
  const a = answers[question];
  useEffect(() => {
    if (!visible || !run || reduced || step >= 3) return;
    const timer = setTimeout(() => setStep((s) => s + 1), 850);
    return () => clearTimeout(timer);
  }, [visible, run, reduced, step]);
  return (
    <div ref={ref} className="service-demo knowledge-demo">
      <div className="demo-toolbar">
        <b>Conhecimento com fonte.</b>
        <span>BASE FICTÍCIA</span>
      </div>
      <div className="knowledge-docs">
        <span>
          PDF<small>Catálogo</small>
        </span>
        <span>
          DOC<small>Procedimentos</small>
        </span>
        <span>
          XLS<small>Pedidos</small>
        </span>
      </div>
      <label>
        Escolha uma pergunta
        <select
          value={question}
          onChange={(e) => {
            setQuestion(+e.target.value);
            setStep(0);
            setRun(false);
          }}
        >
          {answers.map((v, i) => (
            <option key={v.q} value={i}>
              {v.q}
            </option>
          ))}
        </select>
      </label>
      <button
        className="demo-primary"
        onClick={() => {
          setStep(reduced ? 3 : 1);
          setRun(!reduced);
        }}
      >
        {step === 3 ? "Consultar novamente" : "Consultar a base"} →
      </button>
      <div className="knowledge-answer" aria-live="polite">
        {step === 0 ? (
          <p>
            Os documentos dão contexto à resposta. Experimente uma consulta.
          </p>
        ) : step < 3 ? (
          <p>
            {step === 1
              ? "Indexando documentos da demonstração…"
              : "Buscando o trecho relevante…"}
          </p>
        ) : (
          <>
            <h4>Resposta contextualizada</h4>
            <p>{a.answer}</p>
            <blockquote>
              {a.quote}
              <cite>{a.source}</cite>
            </blockquote>
          </>
        )}
      </div>
    </div>
  );
}
