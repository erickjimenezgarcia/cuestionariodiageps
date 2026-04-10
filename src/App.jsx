import CuestionarioEPS from './CuestionarioEPS.jsx'

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{
        padding: "12px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>💧</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#D1D5DB" }}>Diagnóstico EPS</span>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>
          Herramienta para Empresas Prestadoras de Saneamiento — Perú
        </div>
      </header>

      {/* Main */}
      <main style={{ flex: 1 }}>
        <CuestionarioEPS />
      </main>

      {/* Footer */}
      <footer style={{
        padding: "16px 24px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        textAlign: "center",
        fontSize: 11,
        color: "#4B5563",
        flexShrink: 0,
      }}>
        Basado en datos del Estudio Tarifario EMAPAVIGSA 2024–2027 (SUNASS) e indicadores nacionales de EPS.
        <br />
        Herramienta de apoyo a la gestión — no sustituye el análisis técnico profesional.
      </footer>
    </div>
  )
}
