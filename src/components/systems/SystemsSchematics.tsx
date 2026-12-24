import React from 'react';
import type { SchematicKey } from '../../data/systemsData';

interface SystemsSchematicProps {
  schematic: SchematicKey;
}

const FONT_MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";
const FONT_SANS = "'Inter', system-ui, -apple-system, sans-serif";

const GridPatternDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.8" fill="rgba(0, 184, 230, 0.22)" />
    </pattern>
    <marker
      id={`${id}-arrow`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#00B8E6" />
    </marker>
    <marker
      id={`${id}-arrow-muted`}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth="6"
      markerHeight="6"
      orient="auto-start-reverse"
    >
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#8A93A2" />
    </marker>
  </defs>
);

export const SystemsSchematic: React.FC<SystemsSchematicProps> = ({ schematic }) => {
  switch (schematic) {
    case 'hazardous-cargo':
      return (
        <svg
          viewBox="0 0 720 304"
          width={720}
          height={304}
          role="img"
          aria-label="Hazardous Cargo Freight Planning Platform distributed architecture schematic connecting React 3D UI, Spring Cloud Gateway, Eureka, Java domain services, Kafka, OR-Tools CP-SAT worker, and Independent Java Validator"
          style={{ width: '100%', height: 'auto', display: 'block', background: '#060709' }}
        >
          <GridPatternDefs id="hc-grid" />
          <rect width="720" height="304" fill="url(#hc-grid)" />

          {/* UI Client */}
          <rect x="20" y="26" width="136" height="68" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="30" y="47" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10" letterSpacing="0.8">
            CLIENT (:5173)
          </text>
          <text x="30" y="65" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="12" fontWeight="600">
            React 18 + Three.js
          </text>
          <text x="30" y="81" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9.5">
            3D Viewer · 2D SVG
          </text>

          {/* Gateway + Eureka */}
          <line x1="156" y1="60" x2="188" y2="60" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#hc-grid-arrow)" />
          <rect x="192" y="26" width="160" height="68" fill="#101217" stroke="#00B8E6" />
          <text x="202" y="47" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10" letterSpacing="0.8">
            GATEWAY (:8080)
          </text>
          <text x="202" y="65" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="12" fontWeight="600">
            Spring Cloud Gateway
          </text>
          <text x="202" y="81" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9.5">
            JJWT / RBAC Boundary
          </text>

          <line x1="272" y1="94" x2="272" y2="122" stroke="#8A93A2" strokeDasharray="3 3" strokeWidth="1.2" />
          <rect x="192" y="124" width="160" height="44" fill="#0B0D11" stroke="rgba(255,255,255,0.16)" />
          <text x="202" y="143" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="10">
            EUREKA (:8761)
          </text>
          <text x="202" y="159" fill="#7D8696" fontFamily={FONT_MONO} fontSize="9">
            Service Discovery Registry
          </text>

          {/* Six Domain Services */}
          <line x1="352" y1="60" x2="384" y2="60" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#hc-grid-arrow)" />
          <rect x="388" y="22" width="312" height="146" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="400" y="41" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="8.8" letterSpacing="0.5">
            JAVA 21 / SPRING BOOT 3.3.4 SERVICES (MYSQL / H2)
          </text>

          <rect x="400" y="52" width="138" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="408" y="72" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            :8081 auth-service
          </text>

          <rect x="550" y="52" width="138" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="558" y="72" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            :8082 cargo-decl
          </text>

          <rect x="400" y="90" width="138" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="408" y="110" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            :8083 rules-snap
          </text>

          <rect x="550" y="90" width="138" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="558" y="110" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            :8084 compartment
          </text>

          <rect x="400" y="128" width="138" height="30" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="408" y="147" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            :8085 opt-orch
          </text>

          <rect x="550" y="128" width="138" height="30" fill="#0B1B22" stroke="#00B8E6" />
          <text x="558" y="147" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            :8086 validator
          </text>

          {/* Kafka + Python OR-Tools */}
          <line x1="468" y1="168" x2="468" y2="194" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#hc-grid-arrow)" />
          <rect x="388" y="198" width="142" height="78" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="398" y="218" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10">
            APACHE KAFKA
          </text>
          <text x="398" y="236" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9">
            optimization.commands
          </text>
          <text x="398" y="250" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9">
            optimization.results
          </text>
          <text x="398" y="264" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            Outbox s06.t08.events
          </text>

          <line x1="530" y1="237" x2="554" y2="237" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#hc-grid-arrow)" />
          <rect x="558" y="198" width="142" height="78" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="568" y="218" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Python Worker
          </text>
          <text x="568" y="235" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9.5">
            OR-Tools CP-SAT 9.10
          </text>
          <text x="568" y="250" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            Heuristic Fallback
          </text>
          <text x="568" y="264" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            SQLite DedupStore
          </text>

          {/* Independent Validation Gate */}
          <path d="M 388 237 L 358 237" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#hc-grid-arrow)" />
          <rect x="20" y="198" width="334" height="78" fill="#0B151A" stroke="#00B8E6" />
          <text x="32" y="219" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10" letterSpacing="0.8">
            UNTRUSTED SOLVER RE-CHECK (:8086)
          </text>
          <text x="32" y="238" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="12" fontWeight="600">
            IndependentValidator.java
          </text>
          <text x="32" y="255" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.6">
            AABB · &gt;=50% Floor Support · CMV-HAZ Segregation · Digest
          </text>
          <text x="32" y="269" fill="#7D8696" fontFamily={FONT_MONO} fontSize="8.1">
            Scope: single compartment · planar support · info CoG
          </text>
        </svg>
      );

    case 'trustseal':
      return (
        <svg
          viewBox="0 0 720 296"
          width={720}
          height={296}
          role="img"
          aria-label="TrustSeal three-layer cryptographic verification pipeline with FastAPI, PyCA SHA-512, RSA 2048, RSA-PSS, simulated 4096-bit Root CA, and SQLite non-secret audit logging"
          style={{ width: '100%', height: 'auto', display: 'block', background: '#060709' }}
        >
          <GridPatternDefs id="ts-grid" />
          <rect width="720" height="296" fill="url(#ts-grid)" />

          {/* UI */}
          <rect x="20" y="24" width="136" height="92" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="30" y="45" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10">
            CLIENT UI
          </text>
          <text x="30" y="64" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="12" fontWeight="600">
            React 19 + TS
          </text>
          <text x="30" y="82" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            Sign · Verify · Demo
          </text>
          <text x="30" y="98" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            Audit Log Inspector
          </text>

          <line x1="156" y1="70" x2="184" y2="70" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#ts-grid-arrow)" />

          {/* FastAPI */}
          <rect x="188" y="24" width="144" height="92" fill="#101217" stroke="#00B8E6" />
          <text x="198" y="45" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10">
            FASTAPI (/API/V1)
          </text>
          <text x="198" y="64" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="12" fontWeight="600">
            REST Gateway
          </text>
          <text x="198" y="82" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9">
            /hash · /sign · /verify
          </text>
          <text x="198" y="98" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9">
            /certificates · /history
          </text>

          <line x1="332" y1="70" x2="360" y2="70" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#ts-grid-arrow)" />

          {/* PyCA Crypto Core */}
          <rect x="364" y="20" width="336" height="106" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="376" y="39" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10" letterSpacing="0.8">
            PYCA CRYPTOGRAPHY MODULES (app/crypto/)
          </text>

          <rect x="376" y="49" width="150" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="384" y="69" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.2">
            hashing.py: 64KB SHA-512
          </text>

          <rect x="536" y="49" width="152" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="544" y="69" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.2">
            keys.py: RSA 2048 PEM
          </text>

          <rect x="376" y="86" width="150" height="32" fill="#090A0D" stroke="rgba(255,255,255,0.12)" />
          <text x="384" y="106" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.2">
            signatures.py: RSA-PSS
          </text>

          <rect x="536" y="86" width="152" height="32" fill="#0B1B22" stroke="#00B8E6" />
          <text x="542" y="106" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="8.2">
            Root CA 4096 -&gt; CA=False
          </text>

          {/* Three-Layer Gate */}
          <rect x="20" y="148" width="464" height="82" fill="#0B151A" stroke="#00B8E6" />
          <text x="32" y="168" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10" letterSpacing="0.8">
            THREE-LAYER VERIFICATION GATE (verify_x509_certificate + RSA-PSS)
          </text>

          <rect x="32" y="179" width="140" height="39" fill="#101217" stroke="rgba(255,255,255,0.16)" />
          <text x="40" y="196" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            1. X.509 &amp; KeyUsage
          </text>
          <text x="40" y="210" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.5">
            UTC · CA=False · Root CA
          </text>

          <line x1="172" y1="198" x2="188" y2="198" stroke="#00B8E6" strokeWidth="1.2" markerEnd="url(#ts-grid-arrow)" />

          <rect x="192" y="179" width="136" height="39" fill="#101217" stroke="rgba(255,255,255,0.16)" />
          <text x="200" y="196" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            2. Stream SHA-512
          </text>
          <text x="200" y="210" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.5">
            128-hex digest match
          </text>

          <line x1="328" y1="198" x2="344" y2="198" stroke="#00B8E6" strokeWidth="1.2" markerEnd="url(#ts-grid-arrow)" />

          <rect x="348" y="179" width="124" height="39" fill="#101217" stroke="rgba(255,255,255,0.16)" />
          <text x="356" y="196" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            3. PSS Signature
          </text>
          <text x="356" y="210" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.5">
            MGF1(SHA-512) · MAX
          </text>

          <line x1="484" y1="189" x2="508" y2="189" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#ts-grid-arrow)" />

          {/* Verdicts */}
          <rect x="512" y="148" width="188" height="82" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="524" y="169" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10">
            STRICT VERDICTS
          </text>
          <text x="524" y="188" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            AUTHENTIC
          </text>
          <text x="524" y="203" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9.5">
            TAMPER_DETECTED
          </text>
          <text x="524" y="218" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            UNTRUSTED | INVALID_CERT
          </text>

          {/* SQLite Audit Bar */}
          <rect x="20" y="246" width="680" height="34" fill="#090A0D" stroke="rgba(255,255,255,0.16)" />
          <text x="32" y="267" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9.5">
            SQLAlchemy + SQLite OperationAudit · JSON/CSV Export — Private keys &amp; simulated Root CA stay offline
          </text>
        </svg>
      );

    case 'ldw-lka':
      return (
        <svg
          viewBox="0 0 720 284"
          width={720}
          height={284}
          role="img"
          aria-label="LDW and LKA Web Simulator Software-in-the-Loop control topology showing parallel vision, ONNX U-Net, virtual LiDAR, arbitration state machine, TTLC estimation, and bounded PD steering"
          style={{ width: '100%', height: 'auto', display: 'block', background: '#060709' }}
        >
          <GridPatternDefs id="ldw-grid" />
          <rect width="720" height="284" fill="url(#ldw-grid)" />

          {/* Input */}
          <rect x="20" y="84" width="114" height="72" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="30" y="105" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            SIM INPUTS
          </text>
          <text x="30" y="124" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Road Geometry
          </text>
          <text x="30" y="141" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="9">
            Synthetic Frames
          </text>

          <line x1="134" y1="120" x2="156" y2="120" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#ldw-grid-arrow)" />

          {/* Parallel Perception */}
          <rect x="160" y="24" width="166" height="190" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="170" y="43" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PERCEPTION &amp; FALLBACK
          </text>

          <rect x="170" y="54" width="146" height="44" fill="#090A0D" stroke="rgba(255,255,255,0.14)" />
          <text x="178" y="72" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11" fontWeight="600">
            Classical Vision
          </text>
          <text x="178" y="88" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Canny / Sobel + Poly Fit
          </text>

          <rect x="170" y="106" width="146" height="44" fill="#090A0D" stroke="rgba(255,255,255,0.14)" />
          <text x="178" y="124" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11" fontWeight="600">
            ONNX Runtime Web
          </text>
          <text x="178" y="140" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Depthwise-Sep U-Net
          </text>

          <rect x="170" y="158" width="146" height="44" fill="#0B151A" stroke="#00B8E6" />
          <text x="178" y="176" fill="#00B8E6" fontFamily={FONT_SANS} fontSize="11" fontWeight="600">
            Virtual 2D LiDAR
          </text>
          <text x="178" y="192" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.8">
            Simulated Boundary
          </text>

          <line x1="326" y1="120" x2="348" y2="120" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#ldw-grid-arrow)" />

          {/* Arbitration + Estimation */}
          <rect x="352" y="42" width="154" height="68" fill="#101217" stroke="#00B8E6" />
          <text x="362" y="62" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            ARBITRATION FSM
          </text>
          <text x="362" y="81" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.2">
            DETECT -&gt; ARB -&gt; FALLBACK
          </text>
          <text x="362" y="96" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Confidence gating
          </text>

          <line x1="429" y1="110" x2="429" y2="132" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#ldw-grid-arrow)" />

          <rect x="352" y="136" width="154" height="64" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="362" y="156" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            STATE ESTIMATION
          </text>
          <text x="362" y="174" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Offset &amp; TTLC
          </text>
          <text x="362" y="190" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Lateral · Heading Err
          </text>

          <line x1="506" y1="168" x2="532" y2="70" stroke="#8A93A2" strokeWidth="1.3" markerEnd="url(#ldw-grid-arrow-muted)" />
          <line x1="506" y1="168" x2="532" y2="168" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#ldw-grid-arrow)" />

          {/* Outputs */}
          <rect x="536" y="34" width="164" height="68" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="546" y="54" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9.5">
            MODE // LDW
          </text>
          <text x="546" y="72" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Warning + Audio
          </text>
          <text x="546" y="88" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Web Audio Thresholds
          </text>

          <rect x="536" y="128" width="164" height="78" fill="#0B151A" stroke="#00B8E6" />
          <text x="546" y="148" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            MODE // LKA
          </text>
          <text x="546" y="167" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Bounded PD Control
          </text>
          <text x="546" y="183" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.8">
            lkaController.ts (+/-5.0 deg)
          </text>
          <text x="546" y="196" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Kinematic Bicycle Model
          </text>

          {/* Bottom Boundary */}
          <rect x="20" y="232" width="680" height="34" fill="#090A0D" stroke="rgba(255,255,255,0.16)" />
          <text x="32" y="253" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9.5">
            React 19 + Canvas 60 FPS + Recharts HUD · Educational SIL Prototype (Not Automotive Safety System)
          </text>
        </svg>
      );

    case 'codeflow':
      return (
        <svg
          viewBox="0 0 720 296"
          width={720}
          height={296}
          role="img"
          aria-label="CodeFlow 12-phase sequential compiler architecture from MiniLang and five subset adapters through Lexer, Parser, Semantic Analysis, TAC, CFG, Optimizer Explanation Loop, and Custom Stack VM"
          style={{ width: '100%', height: 'auto', display: 'block', background: '#060709' }}
        >
          <GridPatternDefs id="cf-grid" />
          <rect width="720" height="296" fill="url(#cf-grid)" />

          {/* Adapter Entry */}
          <rect x="20" y="20" width="680" height="48" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="32" y="40" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="10">
            FRONTENDS (compiler/frontends/)
          </text>
          <text x="32" y="57" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="10">
            MiniLang Core (Primary)  +  Experimental Subsets: Python | C | C++ | Java | JavaScript  -&gt; Shared Typed AST
          </text>

          <line x1="360" y1="68" x2="360" y2="88" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#cf-grid-arrow)" />

          {/* Phases 01..07 */}
          <rect x="20" y="92" width="154" height="72" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="30" y="112" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PHASES 01–02
          </text>
          <text x="30" y="131" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Lexer &amp; LL(1) Parser
          </text>
          <text x="30" y="148" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.2">
            Line/Col · Rec. Descent
          </text>

          <line x1="174" y1="128" x2="192" y2="128" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#cf-grid-arrow)" />

          <rect x="196" y="92" width="154" height="72" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="206" y="112" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PHASES 03–04
          </text>
          <text x="206" y="131" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            AST &amp; Semantic Pass
          </text>
          <text x="206" y="148" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Typed AST · Scoped SymbolTable
          </text>

          <line x1="350" y1="128" x2="368" y2="128" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#cf-grid-arrow)" />

          <rect x="372" y="92" width="154" height="72" fill="#101217" stroke="rgba(255,255,255,0.2)" />
          <text x="382" y="112" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PHASES 05–06
          </text>
          <text x="382" y="131" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            TAC &amp; Basic Blocks
          </text>
          <text x="382" y="148" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            3-Addr IR · Leader Rules
          </text>

          <line x1="526" y1="128" x2="544" y2="128" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#cf-grid-arrow)" />

          <rect x="548" y="92" width="152" height="72" fill="#101217" stroke="#00B8E6" />
          <text x="558" y="112" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PHASE 07
          </text>
          <text x="558" y="131" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Control Flow Graph
          </text>
          <text x="558" y="148" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.8">
            Jump · True · False Edges
          </text>

          {/* Down to Row 2 */}
          <path d="M 624 164 L 624 178 L 195 178 L 195 192" fill="none" stroke="#00B8E6" strokeWidth="1.4" markerEnd="url(#cf-grid-arrow)" />

          {/* Optimizer <-> Trace Loop + VM */}
          <rect x="20" y="196" width="346" height="80" fill="#0B151A" stroke="#00B8E6" />
          <text x="32" y="216" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PHASES 08 &lt;-&gt; 09 // EXPLAINED OPTIMIZER
          </text>
          <text x="32" y="235" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Const Prop · Const Fold · Algebraic · DCE
          </text>
          <text x="32" y="253" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9">
            Logs OptimizationStep rationale per pass (7 -&gt; 4 TAC: -42.86%)
          </text>
          <text x="32" y="267" fill="#7D8696" fontFamily={FONT_MONO} fontSize="8.5">
            Web IDE displays 8 grouped pills across 12 formal phases
          </text>

          <line x1="366" y1="236" x2="394" y2="236" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#cf-grid-arrow)" />

          <rect x="398" y="196" width="302" height="80" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="410" y="216" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            PHASES 10–12 // BYTECODE &amp; VM EXECUTION
          </text>
          <text x="410" y="235" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            CodeGenerator -&gt; Custom Stack VM
          </text>
          <text x="410" y="253" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="9">
            PUSH · LOAD · STORE · JMP_IF_FALSE · HALT
          </text>
          <text x="410" y="267" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Zero Python eval() · Verified: 328 pytest passed
          </text>
        </svg>
      );

    case 'threeaddrgen':
      return (
        <svg
          viewBox="0 0 720 316"
          width={720}
          height={316}
          role="img"
          aria-label="ThreeAddrGen branching compiler topology: Lexer and Parser fork in parallel into PostfixGenerator and SDTAnnotator, converging into TAC and BackpatchEngine with makelist merge backpatch feedback loop"
          style={{ width: '100%', height: 'auto', display: 'block', background: '#060709' }}
        >
          <GridPatternDefs id="tag-grid" />
          <rect width="720" height="316" fill="url(#tag-grid)" />

          {/* 01 Lexer */}
          <rect x="20" y="92" width="110" height="68" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="30" y="113" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            01 // LEXER
          </text>
          <text x="30" y="132" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Restricted C
          </text>
          <text x="30" y="148" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.2">
            int · float · bool ops
          </text>

          <line x1="130" y1="126" x2="152" y2="126" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#tag-grid-arrow)" />

          {/* 02 Parser / AST */}
          <rect x="156" y="92" width="128" height="68" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="166" y="113" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            02 // PARSER
          </text>
          <text x="166" y="132" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            Shared AST
          </text>
          <text x="166" y="148" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.5">
            Recursive Descent
          </text>

          {/* Branching Fork Arrows */}
          <path d="M 284 114 C 306 114, 300 58, 322 58" fill="none" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#tag-grid-arrow)" />
          <path d="M 284 138 C 306 138, 300 184, 322 184" fill="none" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#tag-grid-arrow)" />

          {/* 03a Parallel Branch A: Postfix */}
          <rect x="326" y="22" width="176" height="74" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="336" y="42" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            03a // PARALLEL BRANCH A
          </text>
          <text x="336" y="61" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            PostfixGenerator
          </text>
          <text x="336" y="78" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.8">
            Operator-precedence RPN
          </text>

          {/* 03b Parallel Branch B: SDT */}
          <rect x="326" y="144" width="176" height="80" fill="#101217" stroke="rgba(255,255,255,0.22)" />
          <text x="336" y="164" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            03b // PARALLEL BRANCH B
          </text>
          <text x="336" y="183" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600">
            SDTAnnotator
          </text>
          <text x="336" y="199" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.5">
            E.addr / E.type / E.code
          </text>
          <text x="336" y="213" fill="#8A93A2" fontFamily={FONT_MONO} fontSize="8.5">
            scope_level · int-&gt;float
          </text>

          {/* Converge Arrows */}
          <path d="M 502 58 C 524 58, 518 106, 536 106" fill="none" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#tag-grid-arrow)" />
          <path d="M 502 184 C 524 184, 518 136, 536 136" fill="none" stroke="#00B8E6" strokeWidth="1.5" markerEnd="url(#tag-grid-arrow)" />

          {/* 04 Converge Stage: TAC & Backpatching */}
          <rect x="540" y="64" width="160" height="122" fill="#0B151A" stroke="#00B8E6" />
          <text x="550" y="85" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.5">
            04 // CONVERGE PASS
          </text>
          <text x="550" y="104" fill="#DCE1E8" fontFamily={FONT_SANS} fontSize="12" fontWeight="600">
            TAC &amp; Backpatch
          </text>
          <text x="550" y="122" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.8">
            0-Based Quadruples
          </text>
          <text x="550" y="138" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.8">
            BoolResult(truelist,
          </text>
          <text x="550" y="151" fill="#B4BCC8" fontFamily={FONT_MONO} fontSize="8.8">
            falselist) short-circuit
          </text>
          <text x="550" y="173" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="8.5">
            65 passed · Pure Stdlib
          </text>

          {/* Backpatching Feedback Loop Arc */}
          <path
            d="M 636 186 C 636 234, 468 234, 536 164"
            fill="none"
            stroke="#00B8E6"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            markerEnd="url(#tag-grid-arrow)"
          />
          <rect x="20" y="246" width="680" height="50" fill="#090A0D" stroke="#00B8E6" />
          <text x="32" y="267" fill="#00B8E6" fontFamily={FONT_MONO} fontSize="9.8">
            BACKPATCHING FEEDBACK LOOP (backpatch_trace)
          </text>
          <text x="32" y="284" fill="#DCE1E8" fontFamily={FONT_MONO} fontSize="9.5">
            makelist(i) -&gt; merge(p1, p2) -&gt; backpatch(p, target) resolves unresolved boolean &amp; loop jumps
          </text>
        </svg>
      );
  }
};
