"use client";
import { useState, useId } from "react";
export function SiteDemo({ compact = false }: { compact?: boolean }) {
  const [page, setPage] = useState(0),
    [contact, setContact] = useState(false);
  const titles = [
    "Espaço para novas ideias.",
    "Da intenção à forma.",
    "Feito para fazer sentido.",
  ];
  return (
    <div className={`service-demo site-demo ${compact ? "compact" : ""}`}>
      <div className="demo-toolbar">
        <b>órbita®</b>
        <nav aria-label="Navegação do site de exemplo">
          {["Início", "Soluções", "Sobre"].map((n, i) => (
            <button
              key={n}
              aria-pressed={page === i}
              onClick={() => {
                setPage(i);
                setContact(false);
              }}
            >
              {n}
            </button>
          ))}
        </nav>
      </div>
      <div className={`site-demo-body site-page-${page}`}>
        <span className="eyebrow">ARQUITETURA / CONCEITO</span>
        <h3>{contact ? "Vamos imaginar seu espaço." : titles[page]}</h3>
        <p>
          {contact
            ? "Nesta demonstração, o visitante chegou ao início de uma conversa. Nenhum dado foi enviado."
            : [
                "Arquitetura começa com uma forma de olhar. Descubra as possibilidades.",
                "Ambientes de trabalho, encontro e convivência. Uma intenção em cada detalhe.",
                "Escuta, estudo e desenho participam da mesma construção.",
              ][page]}
        </p>
        <button className="demo-primary" onClick={() => setContact(!contact)}>
          {contact ? "Voltar à experiência" : "Iniciar uma conversa"} ↗
        </button>
        <div className="architectural-study" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="demo-footnote" role="status">
        {contact
          ? "Contato / próximo passo"
          : `Navegação / ${["Início", "Soluções", "Sobre"][page]}`}
      </div>
    </div>
  );
}
export function LandingDemo() {
  const [step, setStep] = useState(0),
    [name, setName] = useState("Ana");
  const id = useId();
  const steps = [
    "Visitante",
    "Proposta",
    "Programa",
    "Convite",
    "Formulário",
    "Contato",
  ];
  return (
    <div className="service-demo landing-demo">
      <div className="demo-toolbar">
        <b>Uma oferta. Uma ação.</b>
        <span>JORNADA DE CONVERSÃO</span>
      </div>
      <ol className="conversion-path">
        {steps.map((s, i) => (
          <li key={s} className={i <= step ? "reached" : ""}>
            <span>{i < step ? "✓" : String(i + 1).padStart(2, "0")}</span>
            {s}
          </li>
        ))}
      </ol>
      <div className="conversion-content" aria-live="polite">
        <span className="eyebrow">{steps[step]}</span>
        <h3>
          {
            [
              "Uma ideia pede o primeiro passo.",
              "Aprenda a construir sua primeira peça.",
              "Da matéria ao objeto.",
              "Seu lugar à mesa de criação.",
              "Como podemos chamar você?",
              "Contato recebido.",
            ][step]
          }
        </h3>
        <p>
          {
            [
              "Você chegou de uma campanha sobre um curso conceitual.",
              "Um curso introdutório de cerâmica, com orientação em cada etapa.",
              "Um programa em três encontros: modelar, experimentar e finalizar.",
              "A proposta leva a um convite claro para receber o programa completo.",
              "Use apenas um nome fictício. O formulário funciona somente nesta página.",
              `${name.trim() || "Ana"}, seu interesse foi organizado. A equipe poderia seguir a conversa a partir daqui.`,
            ][step]
          }
        </p>
        {step === 4 && (
          <label htmlFor={id}>
            Nome de exemplo
            <input
              id={id}
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
            />
          </label>
        )}
        <button
          className="demo-primary"
          onClick={() => setStep(step === 5 ? 0 : step + 1)}
        >
          {
            [
              "Conhecer a proposta",
              "Ver o programa",
              "Quero saber mais",
              "Receber o programa",
              "Gerar contato de exemplo",
              "Recomeçar",
            ][step]
          }{" "}
          →
        </button>
      </div>
    </div>
  );
}
export function AppDemo() {
  const [screen, setScreen] = useState(0),
    [activity, setActivity] = useState("Modelagem"),
    [time, setTime] = useState("10:00");
  return (
    <div className="service-demo app-demo">
      <div className="app-phone">
        <div className="phone-status">
          9:41 <span>••• ▰</span>
        </div>
        <div className="app-head">
          <b>ateliê</b>
          <span>SEU TEMPO DE CRIAR</span>
        </div>
        {screen === 0 ? (
          <>
            <h3>
              O que vamos
              <br />
              aprender hoje?
            </h3>
            {["Modelagem", "Desenho", "Fotografia"].map((s, i) => (
              <button
                className="app-class"
                key={s}
                onClick={() => {
                  setActivity(s);
                  setScreen(1);
                }}
              >
                <span>0{i + 1}</span>
                <strong>{s}</strong>
                <span>↗</span>
              </button>
            ))}
          </>
        ) : screen === 1 ? (
          <>
            <button className="back-demo" onClick={() => setScreen(0)}>
              ← Aulas
            </button>
            <h3>{activity}</h3>
            <p>Sábado / turma de demonstração</p>
            <div className="time-options">
              {["10:00", "14:00", "16:00"].map((t) => (
                <button
                  key={t}
                  aria-pressed={time === t}
                  onClick={() => setTime(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <button className="demo-primary" onClick={() => setScreen(2)}>
              Reservar horário →
            </button>
          </>
        ) : (
          <div className="app-confirm" role="status">
            <span>✓</span>
            <h3>
              Seu momento
              <br />
              está marcado.
            </h3>
            <p>
              {activity} · Sábado, {time}
            </p>
            <small>Reserva fictícia. Nenhum agendamento real.</small>
            <button className="demo-primary" onClick={() => setScreen(0)}>
              Voltar às aulas
            </button>
          </div>
        )}
        <div className="app-bottom">
          DESCOBRIR <span>MINHA AGENDA</span>
        </div>
      </div>
      <div className="app-note">
        <span>01 / ESCOLHER</span>
        <span>02 / RESERVAR</span>
        <span>03 / ACOMPANHAR</span>
      </div>
    </div>
  );
}
export function SystemsDemo() {
  const [module, setModule] = useState(0);
  return (
    <div className="service-demo systems-demo">
      <div className="demo-toolbar">
        <b>operação / pedido 024</b>
        <span>DADOS FICTÍCIOS</span>
      </div>
      <div className="system-tabs">
        {["Pedidos", "Produção", "Expedição"].map((m, i) => (
          <button
            key={m}
            aria-pressed={module === i}
            onClick={() => setModule(i)}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="system-flow" aria-hidden="true">
        USUÁRIO <i /> DADOS <i /> PROCESSO <i /> RESULTADO
      </div>
      <div className="system-table" aria-live="polite">
        <span>MESMO PEDIDO / DIFERENTES ETAPAS</span>
        <h3>
          {
            [
              "Pedido recebido.",
              "Trabalho organizado.",
              "Entrega acompanhada.",
            ][module]
          }
        </h3>
        <dl>
          <dt>Referência</dt>
          <dd>024 / Peça de cerâmica</dd>
          <dt>{["Entrada", "Responsável", "Destino"][module]}</dt>
          <dd>
            {
              [
                "Solicitação do atendimento",
                "Equipe de produção",
                "Retirada no ateliê",
              ][module]
            }
          </dd>
          <dt>Estado</dt>
          <dd className="system-status">
            {
              [
                "Aguardando programação",
                "Em preparação",
                "Pronto para retirada",
              ][module]
            }
          </dd>
        </dl>
        <p>
          {
            [
              "As informações de entrada ficam disponíveis para planejar o trabalho.",
              "A equipe consulta o pedido e acompanha o que precisa executar.",
              "O atendimento visualiza a conclusão e pode avisar quem fez o pedido.",
            ][module]
          }
        </p>
      </div>
      <button
        className="demo-primary"
        onClick={() => setModule((module + 1) % 3)}
      >
        Explorar {["produção", "expedição", "pedidos"][module]} →
      </button>
    </div>
  );
}
export function UXDemo() {
  const [state, setState] = useState(0);
  return (
    <div className="service-demo ux-demo">
      <div className="demo-toolbar">
        <b>Mesma tarefa. Outra clareza.</b>
      </div>
      <div className="demo-segments" aria-label="Estágios de UX/UI">
        {["Sem hierarquia", "Estruturada", "Refinada"].map((n, i) => (
          <button
            key={n}
            aria-pressed={state === i}
            onClick={() => setState(i)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className={`ux-interface ux-state-${state}`}>
        <nav>Início · Conta · Ajuda</nav>
        <h3>Confirmar inscrição</h3>
        <p>
          Oficina de cerâmica
          <br />
          Sábado, 10:00
        </p>
        <div className="ux-fields">
          <span>
            Nome <b>Ana — exemplo</b>
          </span>
          <span>
            Modalidade <b>Presencial</b>
          </span>
        </div>
        <div className="ux-actions">
          <button onClick={() => setState(2)}>Confirmar inscrição</button>
          <span>Voltar</span>
          <span>Ver regulamento</span>
        </div>
      </div>
      <p className="demo-feedback" aria-live="polite">
        {
          [
            "Tudo disputa atenção. A ação principal e as informações têm o mesmo peso.",
            "Conteúdo agrupado, ordem de leitura e ação principal definidos.",
            "Contraste, espaçamento e prioridade visual orientam a próxima ação.",
          ][state]
        }
      </p>
    </div>
  );
}
