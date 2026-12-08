const ARTICLE_GROUP_TITLES = {
  "relacion-laboral": "Relación de Trabajo",
  "salarios": "Salarios",
  "jornada": "Jornada de Trabajo",
  "vacaciones": "Vacaciones",
  "aguinaldo": "Aguinaldo",
  "terminacion": "Terminación de la Relación Laboral",
  "procesal": "Orientación procesal",
} as const;

export interface ArticleDetail {
  id: string;
  numero: string;
  titulo: string;
  categoria: string;
  contenido: string;
  explicacion: string;
  relacionados: string[];
  vigencia: string;
  fechaReforma?: string;
  fechaRevision?: string;
  sourceUrl?: string;
  textKind?: "educational-summary";
  listing?: ArticleListing;
}

interface ArticleListing {
  groupId: keyof typeof ARTICLE_GROUP_TITLES;
  preview: string;
  keywords: string[];
}

export const OFFICIAL_LFT_URL = "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf";
export const WORKING_HOURS_DECREE_URL = "https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537";

// Sólo las entradas con fechaRevision han recibido la revisión editorial indicada.
const ARTICLE_DETAILS: ArticleDetail[] = [
  // Relación de Trabajo
  {
    id: "art20",
    numero: "20",
    titulo: "Concepto de relación de trabajo",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "Trabajo personal subordinado a cambio de salario, independientemente del nombre del acuerdo.", keywords: ["definición", "relación laboral", "subordinación"] },
    contenido: `
      <p>Una relación laboral se configura cuando una persona realiza trabajo personal bajo subordinación a otra a cambio de un salario. El nombre o la forma del acuerdo no determina por sí sola su naturaleza.</p>
    `,
    explicacion: `
      <p>La prestación de servicios con esas características produce los mismos efectos que celebrar un contrato individual. La falta de un escrito no elimina los derechos que correspondan (artículo 26); si existen desacuerdos sobre la naturaleza del vínculo, es necesario examinar los hechos.</p>
    `,
    relacionados: ["Art. 21", "Art. 24", "Art. 25"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art21",
    numero: "21",
    titulo: "Presunción de relación de trabajo",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "La prestación personal del trabajo genera una presunción legal, que admite prueba en contrario.", keywords: ["presunción", "contrato", "relación laboral"] },
    contenido: `
      <p>Cuando alguien realiza personalmente un trabajo para otra persona, la LFT establece una presunción de existencia del contrato y de la relación laboral.</p>
    `,
    explicacion: `
      <p>Esta presunción admite prueba en contrario. No garantiza por sí sola el resultado de un conflicto ni exime de aportar la información disponible: importan las circunstancias y las pruebas del caso. El artículo 20 explica los elementos de la relación laboral.</p>
    `,
    relacionados: ["Art. 20", "Art. 24"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art24",
    numero: "24",
    titulo: "Condiciones de trabajo por escrito",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "Las condiciones de trabajo deben hacerse constar por escrito cuando no existan contratos colectivos aplicables...", keywords: ["contrato", "por escrito", "condiciones"] },
    contenido: `
      <p>Resumen educativo: sin contrato colectivo aplicable, condiciones escritas en al menos dos ejemplares, uno por parte.</p>
    `,
    explicacion: `
      <p>Artículo 26: derechos conservados; omisión imputable al empleador.</p>
    `,
    relacionados: ["Art. 25", "Art. 26", "Art. 132"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art25",
    numero: "25",
    titulo: "Contenido del contrato de trabajo",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "Condiciones escritas y beneficiarios.", keywords: ["contrato", "contenido", "elementos", "datos personales"] },
    contenido: `
      <p>Resumen educativo: condiciones escritas. Fracción X: beneficiarios para montos pendientes o generados por fallecimiento o desaparición delictiva.</p>
    `,
    explicacion: `
      <p>Artículo 26: derechos conservados aunque falte el escrito. Requisitos completos en la fuente.</p>
    `,
    relacionados: ["Art. 24", "Art. 26", "Art. 47"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  // Salarios
  {
    id: "art82",
    numero: "82",
    titulo: "Concepto de salario",
    categoria: "Salarios",
    listing: { groupId: "salarios", preview: "Contraprestación por el trabajo; su integración se regula en el artículo 84.", keywords: ["definición", "salario", "retribución"] },
    contenido: `
      <p>El salario es la contraprestación que la persona empleadora debe cubrir a quien realiza el trabajo.</p>
    `,
    explicacion: `
      <p>El artículo 83 regula distintas modalidades de fijación, como tiempo, obra y comisión. El artículo 84 distingue la integración del salario, que comprende la cuota diaria y otros pagos o prestaciones entregados por el trabajo. Para una indemnización deben aplicarse las reglas específicas de su base salarial, como las del artículo 89 cuando correspondan.</p>
    `,
    relacionados: ["Art. 83", "Art. 84", "Art. 85"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art85",
    numero: "85",
    titulo: "Salario remunerador y mínimo",
    categoria: "Salarios",
    listing: { groupId: "salarios", preview: "Salario remunerador y nunca inferior al mínimo.", keywords: ["salario remunerador", "salario mínimo", "unidad de obra"] },
    contenido: `
      <p>Resumen educativo: salario remunerador, nunca inferior al mínimo, según cantidad y calidad del trabajo.</p>
    `,
    explicacion: `
      <p>Por unidad de obra, ocho horas de trabajo normal deben producir al menos el salario mínimo.</p>
    `,
    relacionados: ["Art. 82", "Art. 83", "Art. 86"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art90",
    numero: "90",
    titulo: "Salario mínimo",
    categoria: "Salarios",
    listing: { groupId: "salarios", preview: "Piso salarial en efectivo, con protección frente a la inflación y mínimos según zona y actividad.", keywords: ["salario mínimo", "jornada", "cantidad mínima"] },
    contenido: `
      <p>El salario mínimo es el piso de pago en efectivo por una jornada. La ley busca que permita cubrir las necesidades materiales, sociales, culturales y educativas de la familia.</p>
    `,
    explicacion: `
      <p>La fijación anual o revisión no puede situarse por debajo de la inflación observada en el período anterior de vigencia. Los artículos 91 a 94 distinguen mínimos generales y profesionales según zona y actividad, y la fijación por CONASAMI. Consulta la resolución aplicable al año, zona y ocupación; no todos los mínimos son iguales.</p>
    `,
    relacionados: ["Art. 91", "Art. 92", "Art. 97"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  // Jornada de Trabajo
  {
    id: "art58",
    numero: "58",
    titulo: "Jornada de trabajo",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "Tiempo disponible para prestar servicios; su distribución puede acordarse y los descansos tienen reglas específicas.", keywords: ["jornada", "tiempo", "disposición"] },
    contenido: `
      <p>La jornada comprende el tiempo en que la persona trabajadora debe permanecer disponible para prestar sus servicios. Desde el 1 de mayo de 2026 se permite distribuirla de común acuerdo entre empleador y trabajador, respetando los límites legales.</p>
    `,
    explicacion: `
      <p>El artículo 63 establece un descanso mínimo de media hora en jornada continua. Según el artículo 64, si la persona no puede salir del lugar de trabajo durante el descanso o la comida, ese período cuenta como tiempo efectivo de jornada. No basta con llamar a un período descanso para excluirlo. Los límites diarios y semanales se consultan en los artículos 59 a 61 y los transitorios de la reforma de 2026.</p>
    `,
    relacionados: ["Art. 59", "Art. 61", "Art. 66"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art61",
    numero: "61",
    titulo: "Tipos de jornada",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "Duración y clasificación de jornadas.", keywords: ["duración máxima", "jornada diurna", "jornada nocturna", "jornada mixta"] },
    contenido: `
      <p>Resumen educativo: 8 horas diurnas, 7 nocturnas, 7.5 mixtas por día.</p>
    `,
    explicacion: `
      <p>Artículo 60: mixta combina día y noche, con menos de 3.5 horas nocturnas; con 3.5 o más es nocturna.</p>
    `,
    relacionados: ["Art. 58", "Art. 60", "Art. 66"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art66",
    numero: "66",
    titulo: "Tiempo extraordinario",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "Pago doble por circunstancias extraordinarias; consulta los límites y la transición anual de la reforma de 2026.", keywords: ["horas extra", "tiempo extraordinario", "límites"] },
    contenido: `
      <h3>Artículo 66</h3>
      <p>Resumen educativo: por circunstancias extraordinarias, el pago es doble. La distribución permite hasta 4 horas diarias en un máximo de 4 días semanales. El tope semanal aumenta gradualmente:</p>
      <table>
        <thead><tr><th>Año</th><th>Tope semanal de horas extraordinarias</th></tr></thead>
        <tbody>
          <tr><td>2026</td><td>9</td></tr>
          <tr><td>2027</td><td>9</td></tr>
          <tr><td>2028</td><td>10</td></tr>
          <tr><td>2029</td><td>11</td></tr>
          <tr><td>2030</td><td>12</td></tr>
        </tbody>
      </table>
    `,
    explicacion: `
      <h3>Transición de la reforma de 2026</h3>
      <p>El tope es 9 horas en 2026 y 2027; 12 se alcanzan en 2030. El artículo 68 regula el exceso y otros límites. Consulta el decreto del 1 de mayo de 2026 y sus transitorios.</p>
    `,
    relacionados: ["Art. 67", "Art. 68", "Art. 58"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: WORKING_HOURS_DECREE_URL,
    textKind: "educational-summary"
  },
  // Vacaciones
  {
    id: "art76",
    numero: "76",
    titulo: "Derecho a vacaciones",
    categoria: "Vacaciones",
    listing: { groupId: "vacaciones", preview: "El mínimo anual de vacaciones pagadas es de 12 días laborables al completar el primer año y aumenta con la antigüedad.", keywords: ["vacaciones", "derecho", "período anual"] },
    contenido: `
      <h3>Artículo 76</h3>
      <p>Resumen educativo: al completar el primer año de servicios corresponden al menos 12 días laborables de vacaciones pagadas. El mínimo aumenta 2 días por cada año siguiente hasta llegar a 20 en el quinto año.</p>

      <p>A partir del sexto año, el mínimo aumenta 2 días por cada cinco años de servicio.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Establece el derecho fundamental a vacaciones pagadas para todos los trabajadores.</p>

      <h3>Tabla de vacaciones</h3>
      <ul>
        <li><strong>1er año:</strong> 12 días</li>
        <li><strong>2do año:</strong> 14 días</li>
        <li><strong>3er año:</strong> 16 días</li>
        <li><strong>4to año:</strong> 18 días</li>
        <li><strong>5to año:</strong> 20 días</li>
        <li><strong>6to-10mo año:</strong> 22 días</li>
        <li><strong>11mo-15to año:</strong> 24 días</li>
      </ul>

      <h3>Requisitos</h3>
      <p>Si la relación termina antes de completar el año, el artículo 79 contempla una remuneración proporcional al tiempo de servicios.</p>
    `,
    relacionados: ["Art. 79", "Art. 80", "Art. 81"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art79",
    numero: "79",
    titulo: "Prohibición de sustituir vacaciones por dinero",
    categoria: "Vacaciones",
    listing: { groupId: "vacaciones", preview: "Durante la relación laboral el pago no sustituye las vacaciones; al terminar antes del año de servicios corresponde la remuneración proporcional.", keywords: ["descanso", "terminación", "proporcional"] },
    contenido: `
      <h3>Artículo 79</h3>
      <p>Resumen educativo: durante la relación laboral las vacaciones no se sustituyen por una remuneración. Si la relación termina antes de completar el año de servicios, corresponde un pago proporcional al tiempo trabajado.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Protege el descanso y regula la remuneración proporcional cuando la relación termina antes del año.</p>

      <h3>Descanso y terminación</h3>
      <ul>
        <li><strong>Durante el empleo:</strong> El pago no sustituye los días de descanso</li>
        <li><strong>Terminación antes del año:</strong> Corresponde una remuneración proporcional</li>
        <li><strong>Programación y constancia:</strong> Se regulan en el artículo 81</li>
      </ul>

      <h3>Derechos del trabajador</h3>
      <p>Puede exigir el descanso y revisar las prestaciones pendientes al terminar la relación laboral.</p>
    `,
    relacionados: ["Art. 76", "Art. 80", "Art. 78"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art80",
    numero: "80",
    titulo: "Prima vacacional",
    categoria: "Vacaciones",
    listing: { groupId: "vacaciones", preview: "Los trabajadores tendrán derecho a una prima no menor de veinticinco por ciento sobre los salarios que les correspondan durante el período de vacaciones.", keywords: ["prima vacacional", "25%", "salario vacaciones"] },
    contenido: `
      <h3>Artículo 80</h3>
      <p>Resumen educativo: además del salario correspondiente al período de vacaciones, la prima debe ser al menos el 25% de ese salario.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Establece el derecho a recibir un bono adicional al salario de vacaciones.</p>

      <h3>Cálculo de la prima vacacional</h3>
      <ul>
        <li><strong>Porcentaje mínimo:</strong> 25% del salario de vacaciones</li>
        <li><strong>Base de cálculo:</strong> Salario que se paga durante las vacaciones</li>
        <li><strong>Ejemplo:</strong> Con $500 diarios y 12 días de vacaciones, el salario del período es $6,000 y la prima mínima es $1,500</li>
      </ul>

      <h3>Pago obligatorio</h3>
      <p>Es un derecho irrenunciable que se debe pagar junto con el salario de vacaciones.</p>
    `,
    relacionados: ["Art. 76", "Art. 79", "Art. 81"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  // Aguinaldo
  {
    id: "art87",
    numero: "87",
    titulo: "Derecho al aguinaldo",
    categoria: "Aguinaldo",
    listing: { groupId: "aguinaldo", preview: "Mínimo anual de 15 días de salario antes del 20 de diciembre; pago proporcional cuando corresponda.", keywords: ["aguinaldo", "15 días", "diciembre", "anual"] },
    contenido: `
      <p>El aguinaldo anual bajo la LFT tiene un mínimo de 15 días de salario y debe pagarse antes del 20 de diciembre. Corresponde una parte proporcional si no se completó el año, aunque haya terminado la relación laboral antes del pago.</p>
    `,
    explicacion: `
      <p>Es un mínimo: las condiciones de trabajo pueden reconocer una prestación mayor. El importe proporcional depende del tiempo efectivamente trabajado y del salario que corresponda. Este resumen trata el régimen de la LFT, no las reglas particulares del servicio público ni un cálculo individual.</p>
    `,
    relacionados: ["Art. 84", "Art. 88", "Art. 76"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  // Terminación de la Relación Laboral
  {
    id: "art47",
    numero: "47",
    titulo: "Causas de rescisión sin responsabilidad para el patrón",
    categoria: "Rescisión",
    listing: { groupId: "terminacion", preview: "Causas y requisitos de rescisión; aviso escrito y efectos de su ausencia.", keywords: ["rescisión", "causas justificadas", "patrón"] },
    contenido: `
      <p>El artículo 47 contempla causales de rescisión sin responsabilidad para la persona empleadora, con requisitos y excepciones propios de cada supuesto. Entre ellas figuran conductas graves de violencia, daños materiales intencionales y más de tres ausencias sin permiso ni justificación en un período de treinta días. Consulta la lista completa y sus condiciones en la fuente oficial.</p>
      <p>El artículo 185 recoge una regla especial para el personal de confianza: puede existir un motivo razonable de pérdida de confianza que no encaje en el artículo 47. La categoría depende de las funciones desempeñadas (artículo 9), no del nombre del puesto. La persona conserva sus vías de defensa.</p>
    `,
    explicacion: `
      <p>La persona empleadora debe indicar por escrito las conductas y fechas que motivan la rescisión. La ley prevé entrega personal al momento del despido o comunicación al Tribunal competente dentro de los cinco días hábiles posteriores, para su notificación. La falta de aviso genera una presunción de despido injustificado, salvo prueba en contrario. Esto no determina por sí solo el resultado de un caso; consulta asesoría laboral sobre plazos y prestaciones pendientes.</p>
    `,
    relacionados: ["Art. 46", "Art. 48", "Art. 50", "Art. 9", "Art. 185"],
    vigencia: "Vigente",
    fechaRevision: "2026-11-27",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art48",
    numero: "48",
    titulo: "Derechos del trabajador despedido injustificadamente",
    categoria: "Despido",
    listing: { groupId: "terminacion", preview: "Ante un despido injustificado puede solicitarse reinstalación o indemnización, conforme a los requisitos y procedimientos aplicables.", keywords: ["despido", "reinstalación", "indemnización", "elección"] },
    contenido: `
      <h3>Artículo 48</h3>
      <p>Resumen educativo: ante un despido injustificado, la persona trabajadora puede solicitar reinstalación o una indemnización de tres meses de salario, conforme a los requisitos aplicables.</p>

      <p>Si en juicio no se prueba la causa de rescisión, los salarios vencidos se computan desde el despido hasta por 12 meses. Si después de ese período el procedimiento no concluye o la sentencia sigue sin cumplirse, el artículo 48 establece intereses mensuales del 2% sobre el importe de 15 meses de salario, capitalizables al pago. No se aplica esa regla de intereses a todas las demás prestaciones.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Este es uno de los artículos más importantes para los trabajadores despedidos injustificadamente. Establece dos opciones fundamentales: reinstalación o indemnización.</p>

      <h3>Opciones del trabajador</h3>
      <ul>
        <li><strong>Reinstalación:</strong> Solicitar el retorno al puesto, sujeto a las excepciones del artículo 49</li>
        <li><strong>Indemnización:</strong> Solicitar tres meses de salario conforme a las reglas aplicables</li>
      </ul>

      <h3>Derechos adicionales</h3>
      <ul>
        <li><strong>Salarios vencidos:</strong> Cuando procedan, con los límites establecidos por la ley</li>
        <li><strong>Carga de la prueba:</strong> El patrón debe demostrar la causa</li>
        <li><strong>Cálculo:</strong> Solicita orientación para identificar la base salarial y las prestaciones aplicables</li>
      </ul>

      <h3>Consulta individual</h3>
      <p>La autoridad, vía, plazos, prestaciones y pruebas dependen del caso. Busca orientación competente antes de decidir una reclamación.</p>
    `,
    relacionados: ["Art. 47", "Art. 49", "Art. 50", "Art. 89", "Art. 870"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art50",
    numero: "50",
    titulo: "Indemnizaciones en los supuestos del artículo 49",
    categoria: "Despido",
    listing: { groupId: "terminacion", preview: "Los conceptos y montos dependen del supuesto jurídico, del tipo de relación laboral y de su duración; no se suman automáticamente en todo despido.", keywords: ["indemnización", "despido injustificado", "3 meses"] },
    contenido: `
      <h3>Artículo 50</h3>
      <p>Resumen educativo: este artículo regula las indemnizaciones a las que remite el artículo 49. El cálculo depende de la duración y del tipo de relación laboral, además de los requisitos del supuesto aplicable.</p>
      <p>Los 20 días por año no se suman automáticamente en cualquier despido. Cuando procede el artículo 50, distingue las relaciones por tiempo determinado, las indeterminadas y el régimen especial de plataformas digitales. Las fracciones I y II distinguen la duración y base del componente indemnizatorio; la fracción III contempla además tres meses de salario y salarios vencidos e intereses en los términos del artículo 48. La fracción IV establece reglas específicas de plataformas digitales, con tiempo efectivamente laborado conforme al artículo 291-D.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Primero se identifica el supuesto jurídico y después el cálculo que corresponda. Para relaciones sujetas al régimen general, el artículo 89 integra la cuota diaria y la parte proporcional de las percepciones del artículo 84. Contempla el promedio de los 30 días efectivamente trabajados para remuneraciones variables, con una regla para aumentos recientes, y divide las remuneraciones semanales o mensuales entre 7 o 30. La base de prima de antigüedad tiene reglas distintas (arts. 162, 485 y 486); el reparto de utilidades queda excluido de la integración para indemnización (art. 129). Consulta asesoría para determinar qué reglas aplican.</p>
    `,
    relacionados: ["Art. 48", "Art. 49", "Art. 84", "Art. 89", "Art. 129", "Art. 162", "Art. 291-D"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  // Artículos adicionales importantes
  {
    id: "art67",
    numero: "67",
    titulo: "Retribución por siniestro o riesgo inminente",
    categoria: "Jornada de Trabajo",
    contenido: `
      <p>Resumen educativo: para las horas del artículo 65, sobre siniestro o riesgo inminente, la retribución es igual a la hora ordinaria.</p>
    `,
    explicacion: `
      <p>Supuesto distinto al tiempo extraordinario del 66.</p>
    `,
    relacionados: ["Art. 65", "Art. 66", "Art. 68"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art68",
    numero: "68",
    titulo: "Pago de tiempo extraordinario excedente",
    categoria: "Jornada de Trabajo",
    contenido: `
      <h3>Artículo 68</h3>
      <p>Resumen educativo: superar el umbral aplicable del artículo 66 implica pago triple. El exceso no puede ser mayor de 4 horas por semana; la suma ordinaria y extraordinaria no puede superar 12 horas en un día.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Las personas trabajadoras no están obligadas a trabajar más de lo permitido. El umbral cambia con la transición anual del artículo 66; el recargo no autoriza jornadas ilimitadas.</p>
    `,
    relacionados: ["Art. 66", "Art. 67", "Art. 58"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: WORKING_HOURS_DECREE_URL,
    textKind: "educational-summary"
  },
  {
    id: "art81",
    numero: "81",
    titulo: "Fijación de período de vacaciones",
    categoria: "Vacaciones",
    contenido: `
      <h3>Artículo 81</h3>
      <p>Resumen educativo: el empleador debe conceder las vacaciones dentro de los seis meses posteriores al aniversario laboral. La constancia anual debe indicar la antigüedad, el período correspondiente y la fecha de disfrute.</p>
    `,
    explicacion: `
      <h3>Explicación práctica</h3>
      <p>Complementa el artículo 79 estableciendo la obligación patronal de programar las vacaciones.</p>

      <h3>Obligaciones del patrón</h3>
      <ul>
        <li><strong>Constancia anual:</strong> Documento con antigüedad y días de vacaciones</li>
        <li><strong>Fechas definidas:</strong> Debe indicar cuándo se tomarán</li>
        <li><strong>Plazo máximo:</strong> 6 meses después del aniversario laboral</li>
      </ul>

      <h3>Derechos del trabajador</h3>
      <p>Puede exigir la constancia y el respeto a las fechas programadas para sus vacaciones.</p>
    `,
    relacionados: ["Art. 76", "Art. 79", "Art. 80"],
    vigencia: "Vigente",
    fechaRevision: "2026-10-13",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art12",
    numero: "12",
    titulo: "Prohibición de subcontratar personal",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "No se permite poner trabajadores propios a disposición de otra persona como subcontratación de personal. La intermediación de reclutamiento tiene un tratamiento distinto.", keywords: ["Prohibición de subcontratar personal"] },
    contenido: `<p>No se permite poner trabajadores propios a disposición de otra persona como subcontratación de personal. La intermediación de reclutamiento tiene un tratamiento distinto.</p>`,
    explicacion: `<p>Consulta los artículos 13 a 15 para la excepción de servicios especializados.</p>`,
    relacionados: ["Art. 13","Art. 14","Art. 15"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art13",
    numero: "13",
    titulo: "Servicios y obras especializados",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "La excepción requiere que el servicio especializado esté fuera del objeto social y actividad económica preponderante de quien lo recibe, y que el contratista tenga registro.", keywords: ["Servicios y obras especializados"] },
    contenido: `<p>La excepción requiere que el servicio especializado esté fuera del objeto social y actividad económica preponderante de quien lo recibe, y que el contratista tenga registro.</p>`,
    explicacion: `<p>La pertenencia a un grupo empresarial no elimina esos requisitos.</p>`,
    relacionados: ["Art. 12","Art. 14","Art. 15"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art14",
    numero: "14",
    titulo: "Contrato de servicios especializados",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "El contrato debe ser escrito e identificar el servicio y número aproximado de trabajadores. Quien contrata puede responder solidariamente si el contratista incumple obligaciones laborales respecto de esas personas.", keywords: ["Contrato de servicios especializados"] },
    contenido: `<p>El contrato debe ser escrito e identificar el servicio y número aproximado de trabajadores. Quien contrata puede responder solidariamente si el contratista incumple obligaciones laborales respecto de esas personas.</p>`,
    explicacion: `<p>No se determina responsabilidad concreta sin revisar hechos y contrato.</p>`,
    relacionados: ["Art. 12","Art. 13","Art. 15"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art15",
    numero: "15",
    titulo: "Registro de servicios especializados",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "El proveedor debe registrarse ante STPS, acreditar cumplimiento fiscal y de seguridad social y renovar el registro cada tres años.", keywords: ["Registro de servicios especializados"] },
    contenido: `<p>El proveedor debe registrarse ante STPS, acreditar cumplimiento fiscal y de seguridad social y renovar el registro cada tres años.</p>`,
    explicacion: `<p>Los artículos 15-A a 15-D fueron derogados en 2021; consulta la normativa vigente y el padrón oficial.</p>`,
    relacionados: ["Art. 12","Art. 13","Art. 14"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art26",
    numero: "26",
    titulo: "Derechos sin contrato escrito",
    categoria: "Relaciones Individuales",
    listing: { groupId: "relacion-laboral", preview: "La falta de la formalidad escrita de los artículos 24 y 25 es imputable al empleador y no elimina los derechos laborales derivados de la prestación de servicios.", keywords: ["Derechos sin contrato escrito"] },
    contenido: `<p>La falta de la formalidad escrita de los artículos 24 y 25 es imputable al empleador y no elimina los derechos laborales derivados de la prestación de servicios.</p>`,
    explicacion: `<p>La existencia de una relación y sus condiciones se valoran con los hechos y las pruebas.</p>`,
    relacionados: ["Art. 20","Art. 24","Art. 25"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art59",
    numero: "59",
    titulo: "Reducción gradual de jornada ordinaria",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "El máximo semanal ordinario llega a 40 horas en 2030: 48 en 2026, 46 en 2027, 44 en 2028 y 42 en 2029.", keywords: ["Reducción gradual de jornada ordinaria"] },
    contenido: `<p>El máximo semanal ordinario llega a 40 horas en 2030: 48 en 2026, 46 en 2027, 44 en 2028 y 42 en 2029.</p>`,
    explicacion: `<p>La transición inicia cada 1 de enero del año correspondiente; consulta el decreto y las reglas de jornada diaria.</p>`,
    relacionados: ["Art. 58","Art. 60","Art. 61","Art. 66"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: WORKING_HOURS_DECREE_URL,
    textKind: "educational-summary"
  },
  {
    id: "art60",
    numero: "60",
    titulo: "Clasificación de la jornada",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "El horario diurno abarca de 6:00 a 20:00; el nocturno, de 20:00 a 6:00. Una jornada mixta que alcanza 3.5 horas nocturnas se considera nocturna.", keywords: ["Clasificación de la jornada"] },
    contenido: `<p>El horario diurno abarca de 6:00 a 20:00; el nocturno, de 20:00 a 6:00. Una jornada mixta que alcanza 3.5 horas nocturnas se considera nocturna.</p>`,
    explicacion: `<p>Los máximos diarios se regulan por separado en el artículo 61.</p>`,
    relacionados: ["Art. 59","Art. 61"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art70",
    numero: "70",
    titulo: "Descanso semanal en labores continuas",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "En actividades que requieren continuidad, la distribución del descanso semanal se acuerda entre empleador y trabajadores.", keywords: ["Descanso semanal en labores continuas"] },
    contenido: `<p>En actividades que requieren continuidad, la distribución del descanso semanal se acuerda entre empleador y trabajadores.</p>`,
    explicacion: `<p>Consulta los artículos 69 y 71 para el descanso y la prima dominical.</p>`,
    relacionados: ["Art. 69","Art. 71"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art71",
    numero: "71",
    titulo: "Descanso dominical y prima",
    categoria: "Jornada de Trabajo",
    listing: { groupId: "jornada", preview: "La ley favorece el domingo como descanso y establece una prima mínima del 25% del salario ordinario diario para quien trabaja ese día.", keywords: ["Descanso dominical y prima"] },
    contenido: `<p>La ley favorece el domingo como descanso y establece una prima mínima del 25% del salario ordinario diario para quien trabaja ese día.</p>`,
    explicacion: `<p>No se confunde esta prima con el pago por trabajar en un descanso obligatorio.</p>`,
    relacionados: ["Art. 69","Art. 70","Art. 73"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art83",
    numero: "83",
    titulo: "Formas de fijar el salario",
    categoria: "Salarios",
    listing: { groupId: "salarios", preview: "El salario puede establecerse por tiempo, obra, comisión u otra modalidad. El pago por hora debe respetar los límites de jornada y derechos laborales y de seguridad social.", keywords: ["Formas de fijar el salario"] },
    contenido: `<p>El salario puede establecerse por tiempo, obra, comisión u otra modalidad. El pago por hora debe respetar los límites de jornada y derechos laborales y de seguridad social.</p>`,
    explicacion: `<p>La modalidad por tiempo no autoriza un ingreso inferior al de una jornada diaria; consulta los requisitos de la ley.</p>`,
    relacionados: ["Art. 82","Art. 84","Art. 85"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art84",
    numero: "84",
    titulo: "Integración del salario",
    categoria: "Salarios",
    listing: { groupId: "salarios", preview: "El salario comprende remuneración diaria y otras percepciones entregadas por el trabajo, como gratificaciones, comisiones, primas y prestaciones en especie.", keywords: ["Integración del salario"] },
    contenido: `<p>El salario comprende remuneración diaria y otras percepciones entregadas por el trabajo, como gratificaciones, comisiones, primas y prestaciones en especie.</p>`,
    explicacion: `<p>Para indemnizaciones consulta también las reglas específicas del artículo 89.</p>`,
    relacionados: ["Art. 82","Art. 83","Art. 85","Art. 89"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art86",
    numero: "86",
    titulo: "Igualdad salarial",
    categoria: "Salarios",
    listing: { groupId: "salarios", preview: "A funciones iguales, en condiciones comparables de puesto, jornada y eficiencia, corresponde igual remuneración. La ley contempla medidas contra la brecha salarial de género.", keywords: ["Igualdad salarial"] },
    contenido: `<p>A funciones iguales, en condiciones comparables de puesto, jornada y eficiencia, corresponde igual remuneración. La ley contempla medidas contra la brecha salarial de género.</p>`,
    explicacion: `<p>La comparación requiere examinar las condiciones del trabajo.</p>`,
    relacionados: ["Art. 82","Art. 85"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art162",
    numero: "162",
    titulo: "Prima de antigüedad",
    categoria: "Despido",
    listing: { groupId: "terminacion", preview: "Para trabajadores de planta, la prima equivale a 12 días de salario por año. En retiro voluntario se exige al menos 15 años; no es ese el requisito para separación justificada por el trabajador o despido.", keywords: ["Prima de antigüedad"] },
    contenido: `<p>Para trabajadores de planta, la prima equivale a 12 días de salario por año. En retiro voluntario se exige al menos 15 años; no es ese el requisito para separación justificada por el trabajador o despido.</p>`,
    explicacion: `<p>La base se rige por los artículos 485 y 486, y existen reglas específicas de retiro y fallecimiento.</p>`,
    relacionados: ["Art. 48","Art. 50","Art. 485","Art. 486"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art485",
    numero: "485",
    titulo: "Límite inferior de base salarial",
    categoria: "Despido",
    listing: { groupId: "terminacion", preview: "En las indemnizaciones del título de riesgos de trabajo la base no puede ser inferior al salario mínimo; el artículo 162 remite a esta regla para prima de antigüedad.", keywords: ["Límite inferior de base salarial"] },
    contenido: `<p>En las indemnizaciones del título de riesgos de trabajo la base no puede ser inferior al salario mínimo; el artículo 162 remite a esta regla para prima de antigüedad.</p>`,
    explicacion: `<p>No aplica automáticamente como fórmula universal a toda indemnización.</p>`,
    relacionados: ["Art. 162","Art. 486"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art486",
    numero: "486",
    titulo: "Límite superior de base salarial",
    categoria: "Despido",
    listing: { groupId: "terminacion", preview: "En el ámbito de riesgos de trabajo el máximo de la base es el doble del salario mínimo del área aplicable, con una regla para distintas áreas. El artículo 162 remite a esta disposición.", keywords: ["Límite superior de base salarial"] },
    contenido: `<p>En el ámbito de riesgos de trabajo el máximo de la base es el doble del salario mínimo del área aplicable, con una regla para distintas áreas. El artículo 162 remite a esta disposición.</p>`,
    explicacion: `<p>Distinguir la base de la prima de antigüedad del cálculo de otros conceptos.</p>`,
    relacionados: ["Art. 162","Art. 485"],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art33",
    numero: "33",
    titulo: "Convenios, liquidaciones y derechos irrenunciables",
    categoria: "Relaciones Individuales",
    listing: {
      groupId: "terminacion",
      preview: "La renuncia a prestaciones devengadas es nula; los convenios y liquidaciones se rigen por requisitos de documentación y ratificación.",
      keywords: [
        "Convenios, liquidaciones y derechos irrenunciables"
      ]
    },
    contenido: "<p>Los salarios ya devengados, indemnizaciones y demás prestaciones originadas por el trabajo no pueden renunciarse válidamente. El convenio o liquidación debe documentarse por escrito, identificar los hechos y los derechos involucrados y someterse a ratificación ante la autoridad correspondiente, que comprueba que no exista renuncia de derechos.</p>",
    explicacion: "<p>Si se celebra sin intervención de la autoridad, puede reclamarse ante el Tribunal la nulidad sólo de las cláusulas que impliquen renuncia de derechos; las demás conservan validez. Consulta asesoría antes de firmar o decidir una reclamación.</p>",
    relacionados: [
      "Art. 48",
      "Art. 50",
      "Art. 987"
    ],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art49",
    numero: "49",
    titulo: "Excepciones a la obligación de reinstalar",
    categoria: "Despido",
    listing: {
      groupId: "terminacion",
      preview: "El artículo 49 establece excepciones específicas a la reinstalación, con indemnizaciones del artículo 50.",
      keywords: [
        "Excepciones a la obligación de reinstalar"
      ]
    },
    contenido: "<p>La persona empleadora puede quedar eximida de reinstalar, mediante indemnizaciones del artículo 50, en los supuestos previstos por la ley: antigüedad menor de un año, determinadas circunstancias de contacto directo y permanente valoradas por el Tribunal, trabajo de confianza, del hogar, eventual y en plataformas digitales.</p>",
    explicacion: "<p>En plataformas digitales la reinstalación obligatoria se limita a violaciones de derechos colectivos, conforme a la fracción VI. El artículo también regula el depósito y la impugnación de la indemnización; la procedencia requiere examinar el supuesto concreto.</p>",
    relacionados: [
      "Art. 48",
      "Art. 50",
      "Art. 291-D"
    ],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art78",
    numero: "78",
    titulo: "Disfrute y distribución de vacaciones",
    categoria: "Vacaciones",
    listing: {
      groupId: "vacaciones",
      preview: "El período vacacional contempla al menos doce días continuos, con facultad de distribuirlo por la persona trabajadora.",
      keywords: [
        "Disfrute y distribución de vacaciones"
      ]
    },
    contenido: "<p>Del período vacacional que corresponda conforme al artículo 76, la ley prevé al menos doce días continuos de descanso. La persona trabajadora puede optar por distribuir ese período de acuerdo con sus necesidades.</p>",
    explicacion: "<p>Consulta los días mínimos por antigüedad del artículo 76, la prohibición de sustituir el descanso por dinero del artículo 79 y el plazo de concesión del artículo 81.</p>",
    relacionados: [
      "Art. 76",
      "Art. 79",
      "Art. 81"
    ],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art89",
    numero: "89",
    titulo: "Base salarial para indemnizaciones",
    categoria: "Salarios",
    listing: {
      groupId: "salarios",
      preview: "La base de indemnización integra cuota diaria y prestaciones conforme al artículo 84; existen reglas para salarios variables.",
      keywords: [
        "Base salarial para indemnizaciones"
      ]
    },
    contenido: "<p>Para indemnizaciones, el artículo 89 toma como referencia el salario cuando surge el derecho, incluyendo cuota diaria y la proporción de las prestaciones del artículo 84. Para pagos variables o por unidad de obra, utiliza el promedio de los treinta días efectivamente trabajados previos y establece una regla específica si hubo un aumento.</p>",
    explicacion: "<p>Si la remuneración se fija semanal o mensualmente, la ley establece divisores de siete o treinta, respectivamente. Otras disposiciones pueden fijar una base o fecha específica para determinados conceptos: por ejemplo, el artículo 48 y la prima de antigüedad de los artículos 162, 485 y 486. No es una fórmula universal de finiquito.</p>",
    relacionados: [
      "Art. 84",
      "Art. 48",
      "Art. 50",
      "Art. 162"
    ],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  },
  {
    id: "art685-ter",
    numero: "685 Ter",
    titulo: "Excepciones a la conciliación prejudicial",
    categoria: "Procedimiento laboral",
    listing: {
      groupId: "procesal",
      preview: "La ley prevé supuestos en los que no se exige agotar conciliación previa; deben revisarse sus condiciones.",
      keywords: [
        "Excepciones a la conciliación prejudicial"
      ]
    },
    contenido: "<p>El artículo incluye, entre otras categorías, discriminación laboral por motivos expresamente enumerados (como embarazo) y acoso u hostigamiento sexual; designación de beneficiarios por muerte; determinadas prestaciones de seguridad social; tutela de derechos laborales fundamentales; disputas de titularidad colectiva e impugnación o modificación de estatutos sindicales.</p>",
    explicacion: "<p>El texto precisa condiciones e indicios exigidos para los supuestos de tutela de derechos fundamentales. La exclusión de conciliación no garantiza el éxito de una reclamación ni elimina otros requisitos o plazos. Confirma con orientación competente si el supuesto y la vía aplican a tu caso.</p>",
    relacionados: [
      "Art. 33",
      "Art. 48",
      "Art. 684-B",
      "Art. 685 Bis"
    ],
    vigencia: "Vigente",
    fechaRevision: "2026-12-06",
    sourceUrl: OFFICIAL_LFT_URL,
    textKind: "educational-summary"
  }
];

export function findArticleDetail(id: string | undefined): ArticleDetail | undefined {
  return ARTICLE_DETAILS.find(article => article.id === id);
}

/** Resuelve una referencia sólo cuando hay contenido local para ese artículo. */
export function findArticleByReference(reference: string): ArticleDetail | undefined {
  return ARTICLE_DETAILS.find(article => `Art. ${article.numero}` === reference);
}

export interface ArticleCard {
  numero: string;
  titulo: string;
  contenido: string;
  temas: string[];
}

export interface ArticleCatalogGroup {
  titulo: string;
  articulos: ArticleCard[];
}

/** El catálogo usa los títulos y números de los mismos artículos que los detalles. */
export const ARTICLE_CATALOG = ARTICLE_DETAILS.reduce<Record<string, ArticleCatalogGroup>>((groups, article) => {
  const listing = article.listing;
  if (!listing) return groups;
  const group = groups[listing.groupId] ??= { titulo: ARTICLE_GROUP_TITLES[listing.groupId], articulos: [] };
  group.articulos.push({
    numero: `Art. ${article.numero}`,
    titulo: article.titulo,
    contenido: listing.preview,
    temas: listing.keywords,
  });
  return groups;
}, {});
