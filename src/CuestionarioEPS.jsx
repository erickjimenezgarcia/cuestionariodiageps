import { useState, useRef } from "react";

const PROBLEM_TYPES = [
  {
    id: "operativo",
    icon: "⚙️",
    title: "Crisis Operativa",
    subtitle: "Falla de equipos, interrupciones del servicio, emergencias técnicas",
    color: "#E74C3C",
    gradient: "linear-gradient(135deg, #E74C3C 0%, #C0392B 100%)",
    questions: [
      {
        id: "op1",
        text: "¿Cuál es el equipo o componente que ha fallado?",
        type: "select",
        options: [
          "Electrobomba de pozo",
          "Sistema de rebombeo",
          "Válvula de distribución",
          "Tubería de conducción",
          "Tablero eléctrico / transformador",
          "Macromedidor",
          "Equipo de cloración",
          "Otro componente crítico"
        ]
      },
      {
        id: "op2",
        text: "¿Qué porcentaje del caudal total del sistema se ve afectado?",
        type: "select",
        options: [
          "Menos del 15% — impacto localizado",
          "15% a 35% — impacto moderado en varios sectores",
          "35% a 60% — crisis severa, múltiples sectores sin servicio",
          "Más del 60% — colapso sistémico inminente"
        ]
      },
      {
        id: "op3",
        text: "¿Existe repuesto disponible en almacén o en la localidad?",
        type: "select",
        options: [
          "Sí, en almacén propio",
          "Sí, disponible en la localidad (proveedor local)",
          "No, pero se consigue en la capital regional (Ica) en 1-3 días",
          "No, solo disponible en Lima — 5 a 10 días de entrega",
          "No existe repuesto compatible — requiere equipo nuevo"
        ]
      },
      {
        id: "op4",
        text: "¿Cuántas horas lleva la interrupción del servicio?",
        type: "select",
        options: [
          "Menos de 6 horas",
          "6 a 24 horas",
          "24 a 48 horas",
          "Más de 48 horas"
        ]
      },
      {
        id: "op5",
        text: "¿Cuál es la población directamente afectada (sin servicio)?",
        type: "select",
        options: [
          "Menos de 2,000 habitantes",
          "2,000 a 8,000 habitantes",
          "8,000 a 20,000 habitantes",
          "Más de 20,000 habitantes"
        ]
      },
      {
        id: "op6",
        text: "¿Existe riesgo de falla en cascada en otros equipos?",
        type: "select",
        options: [
          "No — los demás equipos operan con holgura",
          "Bajo — los equipos están al 70-80% de capacidad",
          "Alto — se ha redistribuido carga y los equipos están al límite",
          "Crítico — otro equipo ya muestra signos de falla (vibración, sobrecalentamiento)"
        ]
      },
      {
        id: "op7",
        text: "¿Se dispone de plan de contingencia documentado para este tipo de falla?",
        type: "select",
        options: [
          "Sí, existe plan actualizado y el personal lo conoce",
          "Existe plan pero está desactualizado o el personal no lo domina",
          "No existe plan de contingencia documentado",
          "Existe plan pero no contempla este escenario específico"
        ]
      },
      {
        id: "op8",
        text: "¿Se cuenta con camiones cisterna propios o convenios para abastecimiento alternativo?",
        type: "select",
        options: [
          "Sí — camiones propios suficientes para la demanda",
          "Sí — camiones propios pero insuficientes (cubren <30% de demanda)",
          "No propios, pero hay convenio con municipalidad o terceros",
          "No se cuenta con ningún medio alternativo de abastecimiento"
        ]
      },
      {
        id: "op9",
        text: "¿Cuál es el estado general de la infraestructura electromecánica?",
        type: "select",
        options: [
          "Bueno — equipos con menos de 5 años, mantenimiento al día",
          "Regular — equipos de 5-15 años, mantenimiento parcial",
          "Malo — equipos de más de 15 años, mantenimiento reactivo",
          "Crítico — equipos obsoletos (>20 años), sin programa de mantenimiento"
        ]
      },
      {
        id: "op10",
        text: "¿El gerente tiene autonomía para autorizar compras de emergencia sin proceso competitivo?",
        type: "select",
        options: [
          "Sí, hasta un monto autorizado (ej. 8 UIT)",
          "Requiere autorización de directorio, que puede reunirse en 24-48h",
          "Requiere autorización de OTASS (empresa bajo RAT)",
          "No hay claridad sobre el procedimiento — riesgo de observación de Contraloría"
        ]
      }
    ]
  },
  {
    id: "financiero",
    icon: "💰",
    title: "Crisis Financiera",
    subtitle: "Insolvencia, déficit de caja, incapacidad de pago, brecha tarifaria",
    color: "#F39C12",
    gradient: "linear-gradient(135deg, #F39C12 0%, #E67E22 100%)",
    questions: [
      {
        id: "fi1",
        text: "¿Cuál es la relación de trabajo actual de la EPS? (costos operativos / ingresos)",
        type: "select",
        options: [
          "Menor a 60% — la empresa genera excedentes operativos",
          "60% a 80% — sostenible pero con margen ajustado",
          "80% a 100% — al límite, sin margen para inversiones",
          "Mayor a 100% — la empresa gasta más de lo que ingresa (insolvencia operativa)"
        ]
      },
      {
        id: "fi2",
        text: "¿Cuántos meses de operación puede cubrir la caja actual sin ingresos adicionales?",
        type: "select",
        options: [
          "Más de 3 meses",
          "1 a 3 meses",
          "Menos de 1 mes",
          "La caja actual no cubre ni la planilla del mes en curso"
        ]
      },
      {
        id: "fi3",
        text: "¿Cuál es el nivel de morosidad de los usuarios?",
        type: "select",
        options: [
          "Menos del 10% — morosidad controlada",
          "10% a 30% — morosidad moderada",
          "30% a 50% — morosidad alta",
          "Más del 50% — crisis de cobranza generalizada"
        ]
      },
      {
        id: "fi4",
        text: "¿Las tarifas vigentes cubren los costos operativos reales?",
        type: "select",
        options: [
          "Sí, cubren costos operativos y generan fondo de inversión",
          "Cubren costos operativos pero no permiten inversión",
          "No cubren costos operativos — hay déficit estructural",
          "No se ha actualizado la tarifa en más de 5 años"
        ]
      },
      {
        id: "fi5",
        text: "¿La EPS tiene deudas vencidas con proveedores críticos (electricidad, químicos)?",
        type: "select",
        options: [
          "No — pagos al día",
          "Sí, con retrasos menores (1-2 meses)",
          "Sí, con deuda acumulada que pone en riesgo el suministro eléctrico",
          "Sí, con procesos de cobranza coactiva o corte inminente"
        ]
      },
      {
        id: "fi6",
        text: "¿Cuál es la brecha de inversión estimada vs. capacidad de autofinanciamiento?",
        type: "select",
        options: [
          "La EPS puede financiar >50% de sus inversiones con recursos propios",
          "La EPS puede financiar 20-50% — necesita apoyo parcial",
          "La EPS puede financiar <20% — depende casi totalmente de transferencias",
          "No se ha cuantificado la brecha de inversión"
        ]
      },
      {
        id: "fi7",
        text: "¿La EPS recibe transferencias financieras del gobierno (OTASS, MVCS, municipalidad)?",
        type: "select",
        options: [
          "Sí, recibe transferencias regulares y suficientes",
          "Sí, pero insuficientes o irregulares",
          "Solo ha recibido apoyo puntual (convenios específicos)",
          "No recibe ningún tipo de transferencia"
        ]
      },
      {
        id: "fi8",
        text: "¿Cuál es el porcentaje de micromedición?",
        type: "select",
        options: [
          "Mayor a 70% — facturación basada en consumo real",
          "40% a 70% — facturación mixta",
          "15% a 40% — predomina la asignación de consumo",
          "Menor a 15% — casi toda la facturación es por asignación"
        ]
      },
      {
        id: "fi9",
        text: "¿Existe un estudio tarifario vigente aprobado por SUNASS?",
        type: "select",
        options: [
          "Sí, vigente y en ejecución con incrementos programados",
          "Sí, vigente pero con retraso en la aplicación de incrementos",
          "Vencido — se opera con tarifa del periodo anterior",
          "En proceso de elaboración o aprobación"
        ]
      },
      {
        id: "fi10",
        text: "¿La EPS ha explorado mecanismos de financiamiento alternativos?",
        type: "select",
        options: [
          "Sí — Obras por Impuestos, APP, bonos verdes, cooperación internacional",
          "Se ha intentado pero sin éxito por falta de capacidad de formulación",
          "Solo se conoce el mecanismo de transferencias del gobierno",
          "No se ha explorado ninguna alternativa"
        ]
      }
    ]
  },
  {
    id: "social",
    icon: "📢",
    title: "Crisis Social / Política",
    subtitle: "Protestas, pérdida de legitimidad, conflictos con autoridades, presión mediática",
    color: "#9B59B6",
    gradient: "linear-gradient(135deg, #9B59B6 0%, #8E44AD 100%)",
    questions: [
      {
        id: "so1",
        text: "¿Cuál es el detonante inmediato de la crisis social?",
        type: "select",
        options: [
          "Interrupción prolongada del servicio (>48 horas)",
          "Mala calidad del agua (turbiedad, olor, contaminación)",
          "Aumento tarifario reciente o anunciado",
          "Escándalo de gestión (corrupción, nepotismo, ineficiencia publicada)",
          "Acumulación de reclamos sin respuesta"
        ]
      },
      {
        id: "so2",
        text: "¿Cuál es la escala de la protesta o conflicto?",
        type: "select",
        options: [
          "Reclamos individuales o de juntas vecinales aisladas",
          "Concentración de vecinos frente a oficinas de la EPS (<100 personas)",
          "Protesta organizada con bloqueo de vías o cobertura mediática regional",
          "Crisis política con intervención de congresistas, Defensoría del Pueblo o medios nacionales"
        ]
      },
      {
        id: "so3",
        text: "¿Cuál es la posición del alcalde o gobierno local?",
        type: "select",
        options: [
          "Apoya a la EPS y busca soluciones conjuntas",
          "Neutral — no se pronuncia públicamente",
          "Crítico — culpa a la EPS o a OTASS en medios",
          "Abiertamente confrontacional — pide la salida de OTASS o el cambio de gerente"
        ]
      },
      {
        id: "so4",
        text: "¿Existe mercado paralelo activo de agua (camiones cisterna, pozos privados)?",
        type: "select",
        options: [
          "No significativo — la red pública es la fuente principal",
          "Moderado — algunos vecinos compran agua de cisterna esporádicamente",
          "Alto — sector de camiones cisterna establecido, precios de S/ 20-40 por tanque",
          "Dominante — la mayoría de la población depende de fuentes alternativas"
        ]
      },
      {
        id: "so5",
        text: "¿La EPS tiene canales de comunicación activos con la población?",
        type: "select",
        options: [
          "Sí — redes sociales, oficina de atención, comunicados regulares",
          "Parcialmente — existe oficina de atención pero sin comunicación proactiva",
          "Mínimos — solo se comunica cuando hay emergencias",
          "Inexistentes — la población se entera de los problemas por medios o redes vecinales"
        ]
      },
      {
        id: "so6",
        text: "¿Se han establecido mesas de diálogo o espacios de concertación?",
        type: "select",
        options: [
          "Sí, con acuerdos concretos y seguimiento",
          "Sí, pero terminaron sin acuerdos o con compromisos incumplidos",
          "Se han propuesto pero los dirigentes las rechazan",
          "No se ha intentado ningún mecanismo de diálogo"
        ]
      },
      {
        id: "so7",
        text: "¿Cuál es la percepción pública de la gestión de la EPS?",
        type: "select",
        options: [
          "Aceptable — la población reconoce esfuerzos aunque exige mejoras",
          "Negativa — desconfianza generalizada en la capacidad de la empresa",
          "Muy negativa — la empresa es vista como corrupta o incompetente",
          "Hostil — la población ve a la EPS como enemigo y no como prestador de servicio"
        ]
      },
      {
        id: "so8",
        text: "¿La EPS está bajo Régimen de Apoyo Transitorio (RAT)?",
        type: "select",
        options: [
          "No — opera bajo administración municipal regular",
          "Sí, con menos de 3 años de intervención",
          "Sí, con 3 a 6 años de intervención",
          "Sí, con más de 6 años — la intervención misma genera desgaste político"
        ]
      },
      {
        id: "so9",
        text: "¿Ha habido rotación de gerentes o directivos en los últimos 3 años?",
        type: "select",
        options: [
          "Estabilidad — mismo gerente por 3+ años",
          "Moderada — 2 gerentes en 3 años",
          "Alta — 3 o más gerentes en 3 años",
          "Extrema — cambios cada pocos meses por presión política"
        ]
      },
      {
        id: "so10",
        text: "¿Existen riesgos de violencia o daño a infraestructura durante las protestas?",
        type: "select",
        options: [
          "No — las protestas son pacíficas y canalizadas",
          "Bajo — hay tensión pero sin antecedentes de violencia",
          "Moderado — ha habido amenazas o daños menores a oficinas",
          "Alto — antecedentes de agresión a personal o vandalismo de infraestructura"
        ]
      }
    ]
  },
  {
    id: "hidrico",
    icon: "💧",
    title: "Crisis Hídrica / Ambiental",
    subtitle: "Escasez de fuente, contaminación, sobreexplotación del acuífero, cambio climático",
    color: "#2980B9",
    gradient: "linear-gradient(135deg, #2980B9 0%, #1A5276 100%)",
    questions: [
      {
        id: "hi1",
        text: "¿Cuál es la fuente principal de agua de la EPS?",
        type: "select",
        options: [
          "Agua superficial (río, represa, canal)",
          "Agua subterránea (pozos profundos)",
          "Mixta (superficial + subterránea)",
          "Galería filtrante, manantial u otra fuente natural"
        ]
      },
      {
        id: "hi2",
        text: "¿Se ha observado descenso del nivel freático o reducción del caudal de la fuente?",
        type: "select",
        options: [
          "No — niveles estables en los últimos 5 años",
          "Sí, descenso moderado (1-5 metros en 5 años)",
          "Sí, descenso severo (>5 metros en 5 años)",
          "Crítico — pozos que se han secado o fuentes que ya no producen"
        ]
      },
      {
        id: "hi3",
        text: "¿Existe competencia por el uso del agua con otros sectores (agricultura, minería, industria)?",
        type: "select",
        options: [
          "No significativa — la EPS es el usuario principal",
          "Moderada — hay uso agrícola pero no afecta la fuente",
          "Alta — la agroindustria o minería extrae volúmenes que afectan la disponibilidad",
          "Crítica — las extracciones de terceros superan la recarga del acuífero"
        ]
      },
      {
        id: "hi4",
        text: "¿Se ha detectado deterioro de la calidad del agua cruda?",
        type: "select",
        options: [
          "No — calidad estable y dentro de parámetros",
          "Sí, aumento de turbiedad estacional (temporada de lluvias)",
          "Sí, aumento de salinidad o presencia de metales pesados",
          "Sí, contaminación microbiológica o química que requiere tratamiento adicional"
        ]
      },
      {
        id: "hi5",
        text: "¿La EPS cuenta con Plan de Gestión de Riesgo de Desastres actualizado?",
        type: "select",
        options: [
          "Sí, actualizado e implementado con simulacros",
          "Sí, pero desactualizado o sin implementación real",
          "En proceso de elaboración",
          "No cuenta con plan de GRD"
        ]
      },
      {
        id: "hi6",
        text: "¿Cuál es el balance oferta-demanda de agua de la EPS?",
        type: "select",
        options: [
          "Superávit — la oferta supera la demanda actual y proyectada",
          "Equilibrio — la oferta cubre la demanda actual pero no el crecimiento",
          "Déficit moderado — la oferta no cubre la demanda en horas pico",
          "Déficit severo — balance negativo incluso con restricción de servicio"
        ]
      },
      {
        id: "hi7",
        text: "¿Se ha implementado MERESE (Mecanismos de Retribución por Servicios Ecosistémicos)?",
        type: "select",
        options: [
          "Sí, con proyectos de conservación en ejecución",
          "Se ha incluido en la tarifa pero no se ejecutan acciones",
          "Está previsto en el estudio tarifario vigente",
          "No se ha implementado ni considerado"
        ]
      },
      {
        id: "hi8",
        text: "¿Cuántas horas diarias de continuidad del servicio tiene la EPS actualmente?",
        type: "select",
        options: [
          "20 a 24 horas — servicio casi continuo",
          "12 a 20 horas — intermitencia moderada",
          "6 a 12 horas — servicio restringido",
          "Menos de 6 horas — servicio crítico"
        ]
      },
      {
        id: "hi9",
        text: "¿Se han explorado fuentes alternativas de agua?",
        type: "select",
        options: [
          "Sí — nuevos pozos, trasvase, desalinización u otras fuentes identificadas",
          "Se han estudiado pero no se ha ejecutado por falta de inversión",
          "Solo a nivel de idea — sin estudios de factibilidad",
          "No se ha explorado ninguna alternativa"
        ]
      },
      {
        id: "hi10",
        text: "¿Cuál es el porcentaje de agua no facturada (ANF)?",
        type: "select",
        options: [
          "Menos del 20% — gestión eficiente de pérdidas",
          "20% a 35% — nivel promedio, requiere mejoras",
          "35% a 50% — pérdidas altas, desperdicio significativo",
          "Más del 50% — más de la mitad del agua producida se pierde"
        ]
      }
    ]
  },
  {
    id: "institucional",
    icon: "🏛️",
    title: "Crisis Institucional / Gobernanza",
    subtitle: "Debilidad organizacional, interferencia política, falta de capacidad técnica, RAT",
    color: "#1ABC9C",
    gradient: "linear-gradient(135deg, #1ABC9C 0%, #16A085 100%)",
    questions: [
      {
        id: "in1",
        text: "¿Cuál es el régimen de administración actual de la EPS?",
        type: "select",
        options: [
          "Administración municipal regular con directorio",
          "Régimen de Apoyo Transitorio (RAT) administrado por OTASS",
          "Administrador especial designado por SUNASS",
          "Operador privado o contrato de gestión"
        ]
      },
      {
        id: "in2",
        text: "¿Cuántos trabajadores tiene la EPS por cada 1,000 conexiones?",
        type: "select",
        options: [
          "Menos de 3 — plantilla eficiente",
          "3 a 5 — rango aceptable para EPS pequeñas",
          "5 a 8 — sobredimensionada",
          "Más de 8 — sobredotación severa, probable clientelismo"
        ]
      },
      {
        id: "in3",
        text: "¿El personal técnico clave tiene formación y experiencia en el sector saneamiento?",
        type: "select",
        options: [
          "Sí — equipo técnico calificado y con experiencia sectorial",
          "Parcialmente — algunos puestos clave sin perfil técnico adecuado",
          "Poco — predomina personal sin formación especializada",
          "El equipo técnico mínimo no está cubierto (no hay ing. sanitario, por ej.)"
        ]
      },
      {
        id: "in4",
        text: "¿La EPS cuenta con sistemas de información (comercial, operacional, contable) integrados?",
        type: "select",
        options: [
          "Sí — sistemas integrados y actualizados (ERP, SCADA, SIG)",
          "Parcialmente — sistema comercial funcional pero sin integración operativa",
          "Básico — hojas de cálculo y registros manuales predominan",
          "No — información dispersa, incompleta o con bases de datos dañadas"
        ]
      },
      {
        id: "in5",
        text: "¿Existe interferencia política en las decisiones técnicas o de personal?",
        type: "select",
        options: [
          "No — las decisiones técnicas se toman con autonomía",
          "Ocasional — presiones indirectas en contrataciones o compras",
          "Frecuente — el alcalde o regidores influyen en nombramientos y contratos",
          "Sistemática — la EPS funciona como extensión del aparato político municipal"
        ]
      },
      {
        id: "in6",
        text: "¿La EPS cumple con los reportes y metas exigidos por SUNASS?",
        type: "select",
        options: [
          "Sí — ICG superior al 85% en el último año regulatorio",
          "Parcialmente — ICG entre 60% y 85%",
          "Deficiente — ICG inferior al 60%",
          "No se reporta o los datos no son confiables"
        ]
      },
      {
        id: "in7",
        text: "¿Se ejecuta el programa de inversiones del estudio tarifario vigente?",
        type: "select",
        options: [
          "Sí — ejecución superior al 80% del cronograma",
          "Parcialmente — ejecución entre 40% y 80%",
          "Bajo — ejecución inferior al 40%",
          "No se ha iniciado la ejecución o no hay programa definido"
        ]
      },
      {
        id: "in8",
        text: "¿La EPS tiene capacidad para formular proyectos de inversión pública (fichas, expedientes técnicos)?",
        type: "select",
        options: [
          "Sí — equipo de proyectos que formula y gestiona ante Invierte.pe",
          "Limitada — puede formular fichas simples pero no expedientes complejos",
          "Depende de OTASS o consultores externos para toda formulación",
          "No tiene capacidad — los proyectos se paralizan por falta de estudios"
        ]
      },
      {
        id: "in9",
        text: "¿La Contraloría ha emitido hallazgos o informes de auditoría adversos en los últimos 2 años?",
        type: "select",
        options: [
          "No — auditorías sin hallazgos significativos",
          "Sí, hallazgos menores que fueron subsanados",
          "Sí, hallazgos de responsabilidad administrativa pendientes",
          "Sí, hallazgos con indicios de responsabilidad penal"
        ]
      },
      {
        id: "in10",
        text: "¿La EPS es viable como empresa independiente en el mediano plazo?",
        type: "select",
        options: [
          "Sí — tiene escala, recursos y capacidad para operar autónomamente",
          "Condicionada — requiere fortalecimiento pero puede ser viable",
          "Dudosa — la escala es insuficiente, debería integrarse con otra EPS",
          "Inviable — debería fusionarse o ser absorbida por una EPS regional"
        ]
      }
    ]
  }
];

function getSeverityLevel(answers, problemType) {
  let score = 0;
  const answered = Object.keys(answers).length;
  if (answered === 0) return null;
  
  Object.values(answers).forEach(idx => {
    score += idx;
  });
  
  const maxScore = answered * 3;
  const pct = (score / maxScore) * 100;
  
  if (pct < 25) return { level: "BAJO", color: "#27AE60", label: "Situación manejable", pct };
  if (pct < 50) return { level: "MODERADO", color: "#F39C12", label: "Requiere atención prioritaria", pct };
  if (pct < 75) return { level: "ALTO", color: "#E67E22", label: "Crisis que demanda acción inmediata", pct };
  return { level: "CRÍTICO", color: "#E74C3C", label: "Emergencia institucional", pct };
}

function getRecommendations(answers, problemId) {
  const recs = [];
  if (problemId === "operativo") {
    if ((answers.op3 ?? 0) >= 2) recs.push("Establecer convenios marco con proveedores de repuestos críticos y mantener stock mínimo de seguridad para bombas, válvulas y tableros eléctricos.");
    if ((answers.op6 ?? 0) >= 2) recs.push("Implementar programa de mantenimiento preventivo con reemplazo programado de equipos según vida útil — no esperar a la falla.");
    if ((answers.op7 ?? 0) >= 2) recs.push("Desarrollar y socializar un Plan de Contingencia Operativa con escenarios de falla por componente, roles, tiempos de respuesta y protocolos de comunicación.");
    if ((answers.op10 ?? 0) >= 2) recs.push("Gestionar ante OTASS/directorio un protocolo de compras de emergencia preaprobado con montos y procedimientos claros para evitar observaciones de Contraloría.");
    if ((answers.op8 ?? 0) >= 2) recs.push("Suscribir convenios con municipalidad y operadores privados de camiones cisterna para activación inmediata en emergencias, con tarifas preestablecidas.");
  } else if (problemId === "financiero") {
    if ((answers.fi1 ?? 0) >= 2) recs.push("Implementar programa agresivo de reducción de costos operativos: eficiencia energética en bombeo, optimización de personal, renegociación de contratos de servicio.");
    if ((answers.fi8 ?? 0) >= 2) recs.push("Priorizar la instalación masiva de micromedidores — cada 1% de incremento en micromedición puede aumentar los ingresos entre 2-4% por facturación real.");
    if ((answers.fi4 ?? 0) >= 2) recs.push("Solicitar a SUNASS la actualización del estudio tarifario con sinceramiento de costos operativos y programa de inversiones priorizado.");
    if ((answers.fi3 ?? 0) >= 2) recs.push("Implementar estrategia de cobranza segmentada: facilidades de pago para morosos históricos, corte efectivo para morosos recientes, y campañas de cultura de pago.");
    if ((answers.fi10 ?? 0) >= 2) recs.push("Explorar activamente Obras por Impuestos, financiamiento de OTASS, cooperación internacional (BID, Banco Mundial, CAF) y APP para componentes específicos.");
  } else if (problemId === "social") {
    if ((answers.so5 ?? 0) >= 2) recs.push("Crear una estrategia de comunicación proactiva: boletines semanales, redes sociales activas, vocero designado, y reportes transparentes de indicadores al público.");
    if ((answers.so3 ?? 0) >= 2) recs.push("Establecer una mesa de coordinación permanente con la municipalidad con agenda clara, compromisos escritos y seguimiento público de avances.");
    if ((answers.so6 ?? 0) >= 2) recs.push("Convocar mesas de diálogo con dirigentes vecinales con agenda acotada, compromisos verificables y plazos realistas — evitar promesas que no se pueden cumplir.");
    if ((answers.so4 ?? 0) >= 2) recs.push("Reconocer el mercado paralelo como síntoma y trabajar en mejorar la continuidad del servicio formal como la mejor estrategia para recuperar usuarios.");
    if ((answers.so7 ?? 0) >= 2) recs.push("Implementar acciones visibles de mejora rápida (quick wins): reparar fugas visibles, limpiar reservorios, pintar instalaciones, publicar resultados de calidad del agua.");
  } else if (problemId === "hidrico") {
    if ((answers.hi2 ?? 0) >= 2) recs.push("Solicitar a la ANA un estudio hidrogeológico del acuífero y proponer vedas o restricciones a nuevas autorizaciones de uso agroindustrial en la cuenca.");
    if ((answers.hi6 ?? 0) >= 2) recs.push("Desarrollar un plan de nuevas fuentes: exploración de nuevos pozos, estudios de trasvase intercuencas, evaluación de desalinización o reúso de aguas residuales.");
    if ((answers.hi10 ?? 0) >= 2) recs.push("Implementar programa de reducción de agua no facturada: sectorización hidráulica, detección de fugas, catastro de conexiones clandestinas, renovación de redes.");
    if ((answers.hi7 ?? 0) >= 2) recs.push("Ejecutar las acciones MERESE previstas en el estudio tarifario: conservación de cabeceras de cuenca, reforestación, protección de zonas de recarga del acuífero.");
    if ((answers.hi8 ?? 0) >= 2) recs.push("Priorizar inversiones que mejoren la continuidad: optimización de rebombeo, ampliación de reservorios, sectorización para distribución equitativa.");
  } else if (problemId === "institucional") {
    if ((answers.in5 ?? 0) >= 2) recs.push("Impulsar la selección competitiva del gerente general con perfil técnico obligatorio, periodo fijo y remoción solo por causales objetivas documentadas.");
    if ((answers.in4 ?? 0) >= 2) recs.push("Implementar un sistema comercial integrado (facturación, cobranza, atención al usuario) y avanzar hacia la gestión operativa con información en tiempo real.");
    if ((answers.in8 ?? 0) >= 2) recs.push("Crear una unidad de formulación de proyectos o suscribir convenio con OTASS/universidad local para desarrollar capacidad de preparación de estudios de preinversión.");
    if ((answers.in10 ?? 0) >= 2) recs.push("Evaluar la integración con una EPS vecina para alcanzar economías de escala mínimas — compartir servicios administrativos, técnicos y de formulación de proyectos.");
    if ((answers.in3 ?? 0) >= 2) recs.push("Implementar un programa de capacitación y retención de personal técnico clave con incentivos por desempeño y certificación de competencias OTASS.");
  }
  if (recs.length === 0) {
    recs.push("Los indicadores muestran una situación relativamente controlada. Enfóquese en consolidar buenas prácticas y prevenir deterioro futuro.");
  }
  return recs;
}

const emapavigsa = {
  cobertura_agua: "67.4%",
  cobertura_alc: "89.8%",
  continuidad: "3.47 h/día",
  micromedicion: "24%",
  relacion_trabajo: "91.7%",
  conexiones_agua: "9,710",
  conexiones_alc: "12,925",
  poblacion: "48,894",
  anf: "8.5% (referencial)",
  presion: "11.39 m.c.a."
};

export default function CuestionarioEPS() {
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const [animating, setAnimating] = useState(false);
  const containerRef = useRef(null);

  const problem = PROBLEM_TYPES.find(p => p.id === selectedProblem);
  const totalQuestions = problem ? problem.questions.length : 0;
  const answeredCount = Object.keys(answers).length;
  const severity = problem ? getSeverityLevel(answers, selectedProblem) : null;

  const handleAnswer = (qId, optionIndex) => {
    setAnimating(true);
    setAnswers(prev => ({ ...prev, [qId]: optionIndex }));
    setTimeout(() => {
      if (currentQ < totalQuestions - 1) {
        setCurrentQ(prev => prev + 1);
      } else {
        setShowResults(true);
      }
      setAnimating(false);
    }, 300);
  };

  const reset = () => {
    setSelectedProblem(null);
    setCurrentQ(0);
    setAnswers({});
    setShowResults(false);
    setShowContext(false);
  };

  const goBack = () => {
    if (currentQ > 0) {
      setCurrentQ(prev => prev - 1);
    }
  };

  // --- SELECTOR DE TIPO DE PROBLEMA ---
  if (!selectedProblem) {
    return (
      <div style={{ fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif", background: "#0B0F19", minHeight: "100vh", color: "#E8E6E3", padding: "24px 16px" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#6B7280", marginBottom: 8 }}>Herramienta de Diagnóstico</div>
            <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.2, background: "linear-gradient(90deg, #60A5FA, #A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Cuestionario Adaptativo para EPS
            </h1>
            <p style={{ color: "#9CA3AF", fontSize: 14, maxWidth: 520, margin: "0 auto", lineHeight: 1.5 }}>
              Identifica el tipo de problema principal que enfrenta tu Empresa Prestadora de Servicios de Saneamiento. El cuestionario se adaptará con 10 preguntas específicas.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PROBLEM_TYPES.map((pt) => (
              <button
                key={pt.id}
                onClick={() => setSelectedProblem(pt.id)}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "18px 20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  transition: "all 0.2s",
                  textAlign: "left",
                  color: "#E8E6E3",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = pt.color;
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: 32, width: 48, textAlign: "center", flexShrink: 0 }}>{pt.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 3, color: pt.color }}>{pt.title}</div>
                  <div style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.4 }}>{pt.subtitle}</div>
                </div>
                <div style={{ color: "#4B5563", fontSize: 20 }}>→</div>
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowContext(!showContext)}
            style={{
              marginTop: 24,
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              padding: "10px 16px",
              color: "#6B7280",
              cursor: "pointer",
              fontSize: 12,
              width: "100%",
              textAlign: "left",
            }}
          >
            {showContext ? "▼" : "▶"} Datos de referencia: EMAPAVIGSA (Nasca) — Estudio Tarifario 2024-2027
          </button>
          {showContext && (
            <div style={{ marginTop: 8, background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: 16, fontSize: 12, color: "#9CA3AF", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 24px" }}>
              {Object.entries(emapavigsa).map(([k, v]) => (
                <div key={k}><span style={{ color: "#6B7280" }}>{k.replace(/_/g, " ")}:</span> <span style={{ color: "#D1D5DB" }}>{v}</span></div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- RESULTADOS ---
  if (showResults && problem) {
    const recs = getRecommendations(answers, selectedProblem);
    return (
      <div style={{ fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif", background: "#0B0F19", minHeight: "100vh", color: "#E8E6E3", padding: "24px 16px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>{problem.icon}</div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#6B7280", marginBottom: 6 }}>Diagnóstico completado</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: 0, color: problem.color }}>{problem.title}</h2>
          </div>

          {severity && (
            <div style={{
              background: `${severity.color}15`,
              border: `1px solid ${severity.color}40`,
              borderRadius: 12,
              padding: "20px 24px",
              marginBottom: 24,
              textAlign: "center"
            }}>
              <div style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 4 }}>Nivel de severidad</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: severity.color, letterSpacing: 2 }}>{severity.level}</div>
              <div style={{ fontSize: 13, color: "#D1D5DB", marginTop: 4 }}>{severity.label}</div>
              <div style={{ marginTop: 12, background: "rgba(0,0,0,0.3)", borderRadius: 6, height: 8, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${severity.pct}%`, background: severity.color, borderRadius: 6, transition: "width 1s ease" }} />
              </div>
              <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4 }}>Índice de gravedad: {Math.round(severity.pct)}%</div>
            </div>
          )}

          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "#A78BFA", marginBottom: 12, letterSpacing: 1, textTransform: "uppercase" }}>Resumen de respuestas</h3>
            {problem.questions.map((q, i) => {
              const aIdx = answers[q.id];
              return (
                <div key={q.id} style={{
                  padding: "10px 14px",
                  background: aIdx >= 2 ? "rgba(231,76,60,0.06)" : "rgba(255,255,255,0.02)",
                  borderLeft: `3px solid ${aIdx >= 3 ? "#E74C3C" : aIdx >= 2 ? "#F39C12" : aIdx >= 1 ? "#F1C40F" : "#27AE60"}`,
                  borderRadius: "0 6px 6px 0",
                  marginBottom: 6,
                  fontSize: 12,
                }}>
                  <div style={{ color: "#9CA3AF", marginBottom: 2 }}>{i + 1}. {q.text}</div>
                  <div style={{ color: "#D1D5DB", fontWeight: 500 }}>{aIdx !== undefined ? q.options[aIdx] : "—"}</div>
                </div>
              );
            })}
          </div>

          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "#60A5FA", marginBottom: 12, letterSpacing: 1, textTransform: "uppercase" }}>Recomendaciones de acción</h3>
            {recs.map((r, i) => (
              <div key={i} style={{
                padding: "12px 16px",
                background: "rgba(96,165,250,0.06)",
                border: "1px solid rgba(96,165,250,0.15)",
                borderRadius: 8,
                marginBottom: 8,
                fontSize: 13,
                lineHeight: 1.5,
                color: "#D1D5DB",
                display: "flex",
                gap: 10,
              }}>
                <span style={{ color: "#60A5FA", fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                <span>{r}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button onClick={reset} style={{
              flex: 1, padding: "12px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, color: "#D1D5DB", cursor: "pointer", fontSize: 13, fontWeight: 500,
            }}>
              ← Nuevo diagnóstico
            </button>
            <button onClick={() => {
              setShowResults(false);
              setCurrentQ(0);
              setAnswers({});
            }} style={{
              flex: 1, padding: "12px", background: problem.gradient, border: "none",
              borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600,
            }}>
              ↻ Repetir este cuestionario
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- PREGUNTAS ---
  const q = problem.questions[currentQ];
  const progress = ((currentQ) / totalQuestions) * 100;

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif", background: "#0B0F19", minHeight: "100vh", color: "#E8E6E3", padding: "24px 16px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <button onClick={reset} style={{ background: "transparent", border: "none", color: "#6B7280", cursor: "pointer", fontSize: 13, padding: 4 }}>← Salir</button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>{problem.icon}</span>
            <span style={{ fontSize: 13, color: problem.color, fontWeight: 600 }}>{problem.title}</span>
          </div>
          <span style={{ fontSize: 12, color: "#6B7280" }}>{currentQ + 1}/{totalQuestions}</span>
        </div>

        {/* Progress bar */}
        <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 4, height: 4, marginBottom: 32, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: problem.gradient, borderRadius: 4, transition: "width 0.4s ease" }} />
        </div>

        {/* Question */}
        <div style={{ opacity: animating ? 0.3 : 1, transform: animating ? "translateY(8px)" : "translateY(0)", transition: "all 0.3s ease" }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.4, marginBottom: 24, color: "#F3F4F6" }}>
            {q.text}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {q.options.map((opt, i) => {
              const isSelected = answers[q.id] === i;
              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(q.id, i)}
                  style={{
                    background: isSelected ? `${problem.color}20` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isSelected ? problem.color : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 10,
                    padding: "14px 16px",
                    cursor: "pointer",
                    textAlign: "left",
                    color: isSelected ? "#F3F4F6" : "#D1D5DB",
                    fontSize: 13,
                    lineHeight: 1.5,
                    transition: "all 0.15s",
                    display: "flex",
                    gap: 12,
                    alignItems: "flex-start",
                  }}
                  onMouseEnter={e => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    }
                  }}
                >
                  <span style={{
                    width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 600, marginTop: 1,
                    background: isSelected ? problem.color : "rgba(255,255,255,0.08)",
                    color: isSelected ? "#fff" : "#6B7280",
                  }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        {currentQ > 0 && (
          <button onClick={goBack} style={{
            marginTop: 20, background: "transparent", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 8, padding: "8px 16px", color: "#6B7280", cursor: "pointer", fontSize: 12,
          }}>
            ← Pregunta anterior
          </button>
        )}
      </div>
    </div>
  );
}
