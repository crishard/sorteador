"use client";

import { useState, useEffect, useRef } from "react";
import { grupos, questoes, Grupo, Questao } from "./data";

type Fase =
  | "inicio"
  | "sorteando-grupo"
  | "grupo-revelado"
  | "sorteando-questao"
  | "questao-revelada"
  | "sorteando-membro"
  | "membro-revelado"
  | "fim";

interface Resultado {
  grupo: Grupo;
  questao: Questao;
  membro: string;
}

function NumeroAnimado({ ativo }: { ativo: boolean }) {
  const [num, setNum] = useState(1);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (ativo) {
      ref.current = setInterval(() => {
        setNum(Math.floor(Math.random() * 10) + 1);
      }, 60);
    } else {
      if (ref.current) clearInterval(ref.current);
    }
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [ativo]);

  return (
    <span
      className="tabular-nums"
      style={{
        fontSize: "clamp(5rem, 15vw, 10rem)",
        fontWeight: 900,
        background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        lineHeight: 1,
        display: "inline-block",
        minWidth: "2ch",
        textAlign: "center",
        filter: ativo ? "blur(2px)" : "none",
        transition: "filter 0.3s",
      }}
    >
      {num}
    </span>
  );
}

function NomeAnimado({ ativo, nomes }: { ativo: boolean; nomes: string[] }) {
  const [idx, setIdx] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (ativo && nomes.length > 0) {
      ref.current = setInterval(() => {
        setIdx(Math.floor(Math.random() * nomes.length));
      }, 80);
    } else {
      if (ref.current) clearInterval(ref.current);
    }
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [ativo, nomes]);

  return (
    <span
      style={{
        fontSize: "clamp(2rem, 6vw, 4rem)",
        fontWeight: 800,
        background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        display: "inline-block",
        filter: ativo ? "blur(2px)" : "none",
        transition: "filter 0.3s",
      }}
    >
      {nomes[idx] ?? "..."}
    </span>
  );
}

export default function Sorteador() {
  const [fase, setFase] = useState<Fase>("inicio");
  const [gruposRestantes, setGruposRestantes] = useState<Grupo[]>([...grupos]);
  const [questoesRestantes, setQuestoesRestantes] = useState<Questao[]>([...questoes]);
  const [gruposSorteados, setGruposSorteados] = useState<number[]>([]);
  const [questoesSorteadas, setQuestoesSorteadas] = useState<number[]>([]);
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [grupoAtual, setGrupoAtual] = useState<Grupo | null>(null);
  const [questaoAtual, setQuestaoAtual] = useState<Questao | null>(null);
  const [membroAtual, setMembroAtual] = useState<string>("");
  const [animando, setAnimando] = useState(false);

  function sortearGrupo() {
    if (gruposRestantes.length === 0) return;
    setFase("sorteando-grupo");
    setAnimando(true);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * gruposRestantes.length);
      const grupo = gruposRestantes[idx];
      setGrupoAtual(grupo);
      setGruposRestantes(prev => prev.filter(g => g.id !== grupo.id));
      setGruposSorteados(prev => [...prev, grupo.id]);
      setAnimando(false);
      setFase("grupo-revelado");
    }, 2500);
  }

  function sortearQuestao() {
    if (questoesRestantes.length === 0) return;
    setFase("sorteando-questao");
    setAnimando(true);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * questoesRestantes.length);
      const questao = questoesRestantes[idx];
      setQuestaoAtual(questao);
      setQuestoesRestantes(prev => prev.filter(q => q.id !== questao.id));
      setQuestoesSorteadas(prev => [...prev, questao.id]);
      setAnimando(false);
      setFase("questao-revelada");
    }, 2500);
  }

  function sortearMembro() {
    if (!grupoAtual) return;
    setFase("sorteando-membro");
    setAnimando(true);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * grupoAtual.integrantes.length);
      const membro = grupoAtual.integrantes[idx];
      setMembroAtual(membro);
      setAnimando(false);
      setFase("membro-revelado");
      if (grupoAtual && questaoAtual) {
        setResultados(prev => [...prev, { grupo: grupoAtual, questao: questaoAtual, membro }]);
      }
    }, 2500);
  }

  function proximoSorteio() {
    setGrupoAtual(null);
    setQuestaoAtual(null);
    setMembroAtual("");
    if (gruposRestantes.length === 0 || questoesRestantes.length === 0) {
      setFase("fim");
    } else {
      setFase("inicio");
    }
  }

  const podeProximo = gruposRestantes.length > 0 && questoesRestantes.length > 0;

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{
        padding: "18px 32px",
        borderBottom: "1px solid #1a1a2e",
        background: "rgba(10,10,15,0.97)",
        backdropFilter: "blur(12px)",
        position: "sticky", top: 0, zIndex: 10,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <h1 style={{ fontSize: "1.3rem", fontWeight: 800, margin: 0 }}>
          <span style={{
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Sorteador</span>
          <span style={{ color: "#475569", fontWeight: 400, fontSize: "0.8rem", marginLeft: 10 }}>grupos &amp; questões</span>
        </h1>
        <div style={{ display: "flex", gap: 20, fontSize: "0.8rem", color: "#475569" }}>
          <span>Grupos: <strong style={{ color: "#94a3b8" }}>{gruposRestantes.length}/{grupos.length}</strong></span>
          <span>Questões: <strong style={{ color: "#94a3b8" }}>{questoesRestantes.length}/{questoes.length}</strong></span>
        </div>
      </header>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 340px" }}>
        {/* Área principal */}
        <main style={{
          padding: "48px",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          minHeight: "calc(100vh - 57px)",
        }}>

          {/* INÍCIO / FIM */}
          {(fase === "inicio" || fase === "fim") && (
            <div className="animate-fade-in" style={{ textAlign: "center" }}>
              {fase === "fim" ? (
                <>
                  <div style={{ fontSize: "5rem", marginBottom: 24, lineHeight: 1 }}>🎉</div>
                  <h2 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#f59e0b", marginBottom: 12 }}>Sorteio Concluído!</h2>
                  <p style={{ color: "#475569", fontSize: "1.1rem" }}>Todos os grupos e questões foram sorteados.</p>
                </>
              ) : gruposSorteados.length === 0 ? (
                <>
                  <div className="animate-float" style={{ fontSize: "5rem", marginBottom: 24, lineHeight: 1 }}>🎲</div>
                  <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}>
                    Pronto para{" "}
                    <span style={{
                      background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    }}>sortear?</span>
                  </h2>
                  <p style={{ color: "#475569", fontSize: "1.1rem", marginBottom: 48 }}>
                    {grupos.length} grupos · {questoes.length} questões
                  </p>
                </>
              ) : (
                <>
                  <div style={{ fontSize: "3rem", marginBottom: 20, lineHeight: 1 }}>➡️</div>
                  <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 12 }}>Próximo Grupo</h2>
                  <p style={{ color: "#475569", marginBottom: 40 }}>
                    {gruposRestantes.length} grupo{gruposRestantes.length !== 1 ? "s" : ""} restante{gruposRestantes.length !== 1 ? "s" : ""}
                  </p>
                </>
              )}

              {podeProximo && (
                <button
                  onClick={sortearGrupo}
                  className="animate-pulse-glow"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    color: "white", fontWeight: 700, padding: "18px 48px",
                    borderRadius: 14, border: "none", cursor: "pointer",
                    fontSize: "1.1rem", letterSpacing: "0.05em", textTransform: "uppercase",
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  {gruposSorteados.length === 0 ? "Iniciar Sorteio" : "Sortear Próximo Grupo"}
                </button>
              )}
            </div>
          )}

          {/* SORTEANDO GRUPO */}
          {fase === "sorteando-grupo" && (
            <div className="animate-fade-in" style={{ textAlign: "center" }}>
              <p style={{ color: "#475569", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 32 }}>
                Sorteando grupo...
              </p>
              <NumeroAnimado ativo={animando} />
            </div>
          )}

          {/* GRUPO REVELADO */}
          {fase === "grupo-revelado" && grupoAtual && (
            <div className="animate-reveal" style={{ textAlign: "center" }}>
              <p style={{ color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 20 }}>
                Grupo sorteado
              </p>
              <div style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(168,85,247,0.08))",
                border: "2px solid rgba(124,58,237,0.4)",
                borderRadius: 20, padding: "40px 60px", marginBottom: 32,
              }}>
                <h2 style={{
                  fontSize: "clamp(3rem, 10vw, 6rem)", fontWeight: 900, margin: "0 0 24px 0",
                  background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  lineHeight: 1,
                }}>
                  {grupoAtual.nome}
                </h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {grupoAtual.integrantes.map(i => (
                    <span key={i} style={{
                      background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.35)",
                      borderRadius: 8, padding: "5px 14px", fontSize: "0.9rem", color: "#c4b5fd",
                    }}>{i}</span>
                  ))}
                </div>
              </div>
              <button
                onClick={sortearQuestao}
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                  color: "white", fontWeight: 700, padding: "16px 40px",
                  borderRadius: 12, border: "none", cursor: "pointer",
                  fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em",
                }}
              >
                Sortear Questão →
              </button>
            </div>
          )}

          {/* SORTEANDO QUESTÃO */}
          {fase === "sorteando-questao" && (
            <div className="animate-fade-in" style={{ textAlign: "center" }}>
              <p style={{ color: "#475569", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 32 }}>
                Sorteando questão...
              </p>
              <NumeroAnimado ativo={animando} />
            </div>
          )}

          {/* QUESTÃO REVELADA */}
          {fase === "questao-revelada" && questaoAtual && grupoAtual && (
            <div className="animate-reveal" style={{ textAlign: "center", maxWidth: 620 }}>
              <p style={{ color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 20 }}>
                Questão para o {grupoAtual.nome}
              </p>
              <div style={{
                background: "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(245,158,11,0.04))",
                border: "2px solid rgba(245,158,11,0.3)",
                borderRadius: 20, padding: "32px 40px", marginBottom: 32, textAlign: "left",
              }}>
                <div style={{
                  fontSize: "clamp(3rem, 8vw, 5rem)", fontWeight: 900,
                  color: "#f59e0b", lineHeight: 1, marginBottom: 16,
                }}>
                  Q{questaoAtual.id}
                </div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, margin: "0 0 14px", color: "#fde68a" }}>
                  {questaoAtual.titulo}
                </h3>
                <p style={{ color: "#94a3b8", margin: 0, lineHeight: 1.65, fontSize: "0.95rem" }}>
                  {questaoAtual.descricao}
                </p>
              </div>
              <button
                onClick={sortearMembro}
                style={{
                  background: "linear-gradient(135deg, #059669, #10b981)",
                  color: "white", fontWeight: 700, padding: "16px 40px",
                  borderRadius: 12, border: "none", cursor: "pointer",
                  fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em",
                }}
              >
                Sortear Integrante →
              </button>
            </div>
          )}

          {/* SORTEANDO MEMBRO */}
          {fase === "sorteando-membro" && grupoAtual && (
            <div className="animate-fade-in" style={{ textAlign: "center" }}>
              <p style={{ color: "#475569", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 32 }}>
                Sorteando integrante do {grupoAtual.nome}...
              </p>
              <NomeAnimado ativo={animando} nomes={grupoAtual.integrantes} />
            </div>
          )}

          {/* MEMBRO REVELADO */}
          {fase === "membro-revelado" && grupoAtual && questaoAtual && (
            <div className="animate-reveal" style={{ textAlign: "center" }}>
              <p style={{ color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 24 }}>
                Resultado — {grupoAtual.nome}
              </p>
              <div style={{
                background: "linear-gradient(135deg, rgba(5,150,105,0.12), rgba(16,185,129,0.06))",
                border: "2px solid rgba(16,185,129,0.35)",
                borderRadius: 20, padding: "36px 56px", marginBottom: 32,
              }}>
                <div style={{ color: "#6b7280", fontSize: "0.85rem", marginBottom: 6 }}>
                  Questão {questaoAtual.id}: {questaoAtual.titulo}
                </div>
                <div style={{ color: "#6ee7b7", fontSize: "0.8rem", marginBottom: 20, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Integrante sorteado
                </div>
                <div style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900,
                  background: "linear-gradient(135deg, #10b981, #34d399)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                  {membroAtual}
                </div>
              </div>
              <button
                onClick={proximoSorteio}
                style={{
                  background: podeProximo
                    ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                    : "linear-gradient(135deg, #1e1e2e, #2a2a3d)",
                  color: "white", fontWeight: 700, padding: "16px 40px",
                  borderRadius: 12, border: "none", cursor: "pointer",
                  fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.05em",
                }}
              >
                {podeProximo ? "Próximo Grupo →" : "Ver Resumo Final"}
              </button>
            </div>
          )}
        </main>

        {/* Painel lateral */}
        <aside style={{
          borderLeft: "1px solid #1a1a2e",
          background: "#0d0d16",
          padding: "24px 18px",
          overflowY: "auto",
          height: "calc(100vh - 57px)",
          position: "sticky", top: "57px",
        }}>
          {/* Grupos */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#334155", margin: "0 0 10px" }}>
              Grupos
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {grupos.map(g => {
                const sorteado = gruposSorteados.includes(g.id);
                const atual = g.id === grupoAtual?.id;
                return (
                  <div
                    key={g.id}
                    className={sorteado ? "strike" : ""}
                    style={{
                      padding: "7px 11px", borderRadius: 7,
                      background: sorteado
                        ? "rgba(239,68,68,0.05)"
                        : atual ? "rgba(124,58,237,0.15)" : "rgba(255,255,255,0.02)",
                      border: `1px solid ${sorteado ? "rgba(239,68,68,0.18)" : atual ? "rgba(124,58,237,0.4)" : "transparent"}`,
                      fontSize: "0.82rem",
                      color: sorteado ? "#ef4444" : atual ? "#c4b5fd" : "#64748b",
                      fontWeight: atual ? 700 : 400,
                      transition: "all 0.3s",
                    }}
                  >
                    {g.nome}{sorteado && " ✗"}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Questões */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#334155", margin: "0 0 10px" }}>
              Questões
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {questoes.map(q => {
                const sorteada = questoesSorteadas.includes(q.id);
                const atual = q.id === questaoAtual?.id;
                return (
                  <div
                    key={q.id}
                    className={sorteada ? "strike" : ""}
                    style={{
                      padding: "7px 11px", borderRadius: 7,
                      background: sorteada
                        ? "rgba(239,68,68,0.05)"
                        : atual ? "rgba(245,158,11,0.1)" : "rgba(255,255,255,0.02)",
                      border: `1px solid ${sorteada ? "rgba(239,68,68,0.18)" : atual ? "rgba(245,158,11,0.3)" : "transparent"}`,
                      fontSize: "0.78rem",
                      color: sorteada ? "#ef4444" : atual ? "#fde68a" : "#64748b",
                      fontWeight: atual ? 700 : 400,
                      transition: "all 0.3s",
                    }}
                  >
                    <span style={{ opacity: 0.5 }}>Q{q.id}</span> {q.titulo}{sorteada && " ✗"}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resultados */}
          {resultados.length > 0 && (
            <div>
              <p style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#334155", margin: "0 0 10px" }}>
                Resultados ({resultados.length})
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {resultados.map((r, i) => (
                  <div
                    key={i}
                    className="animate-fade-in"
                    style={{
                      padding: "10px 12px", borderRadius: 8,
                      background: "rgba(16,185,129,0.07)",
                      border: "1px solid rgba(16,185,129,0.18)",
                      fontSize: "0.76rem",
                    }}
                  >
                    <div style={{ fontWeight: 700, color: "#6ee7b7", marginBottom: 2 }}>{r.grupo.nome}</div>
                    <div style={{ color: "#64748b", marginBottom: 3 }}>Q{r.questao.id}: {r.questao.titulo}</div>
                    <div style={{ color: "#34d399", fontWeight: 600 }}>→ {r.membro}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
