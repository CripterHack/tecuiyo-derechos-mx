import { GUIDE_REVIEWS, type EditorialReview } from "./editorialReviews";

export interface PasoDetallado {
  numero: number;
  titulo: string;
  descripcion: string;
  completado?: boolean;
  tiempo?: string;
  documentos?: string[];
  tips?: string[];
}

export interface Guia {
  id: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  pasos: number;
  dificultad: "Básico" | "Intermedio" | "Avanzado";
  categoria: string;
  articulosLFT: string[];
  editorialReview: EditorialReview;
  completado: boolean;
  contenido: string[];
  contenidoCompleto: string;
  pasoDetallado: PasoDetallado[];
  progreso?: number;
}

export const guiasPrincipales: Guia[] = [
  {
    id: "1",
    editorialReview: GUIDE_REVIEWS["1"],
    titulo: "Guía del despido injustificado",
    descripcion: "Pasos básicos para orientarte si te despidieron sin causa justificada",
    duracion: "15 min",
    pasos: 8,
    dificultad: "Básico",
    categoria: "Despido",
    articulosLFT: ["Art. 47", "Art. 48", "Art. 49", "Art. 50", "Art. 89", "Art. 9", "Art. 185", "Art. 518", "Art. 521", "Art. 684-D", "Art. 684-E", "Art. 685 Ter"],
    completado: false,
    contenido: [
      "Identifica si tu despido fue justificado",
      "Conoce tus opciones: reinstalación vs indemnización",
      "Revisa prestaciones y bases del cálculo",
      "Reúne la documentación necesaria",
      "Solicita asesoría y revisa los plazos",
      "Proceso de conciliación, cuando corresponda",
      "Juicio laboral, incluida la vía sin conciliación previa cuando corresponda",
      "Ejecución de la sentencia o convenio"
    ],
    contenidoCompleto: `
      <h2>Introducción</h2>
      <p>El despido injustificado es la terminación de la relación laboral sin causa legal justificada. Incumplir el deber de notificar el despido tiene consecuencias jurídicas, pero la ausencia del aviso no demuestra por sí sola que el despido fue injustificado.</p>
      
      <h2>¿Qué constituye un despido injustificado?</h2>
      <p>Entre los indicios de un despido injustificado se encuentran:</p>
      <ul>
        <li>No se identifica una causa legal aplicable; el artículo 47 recoge las causas generales</li>
        <li>Las causas invocadas no están comprobadas</li>
        <li>Falta de aviso de rescisión: el artículo 47 presume que la separación fue injustificada, salvo que se demuestre lo contrario.</li>
        <li>Se realizó por motivos discriminatorios</li>
      </ul>
      
      <p>Hay reglas especiales: para el personal de confianza, el artículo 185 permite rescindir por un motivo razonable de pérdida de confianza que no necesariamente coincide con el artículo 47. El artículo 9 determina esa categoría por las funciones efectivas, no por el nombre del puesto. Esto no elimina el derecho a ejercer acciones laborales ni convierte cualquier alegación de pérdida de confianza en causa justificada.</p>
      
      <h2>Tus derechos en caso de despido injustificado</h2>
      <p>La ley te otorga dos opciones principales:</p>
      <ol>
        <li><strong>Reinstalación:</strong> Solicitar regresar a tu trabajo; el artículo 49 establece supuestos en que el patrón puede quedar eximido de reinstalar. Los salarios vencidos dependen de los supuestos del artículo 48</li>
        <li><strong>Indemnización:</strong> Recibir una compensación económica</li>
      </ol>
      
      <h2>Cálculo de la indemnización</h2>
      <p>Entre los conceptos que pueden corresponder según los hechos y el supuesto legal se distinguen:</p>
      <ul>
        <li>3 meses de salario (indemnización constitucional)</li>
        <li>Otras indemnizaciones (por ejemplo, las del artículo 50 cuando corresponde), salarios vencidos hasta 12 meses y, cuando procedan, intereses del 2% mensual sobre 15 meses de salario conforme al artículo 48. Los veinte días por año no son automáticos en todo despido.</li>
        <li>Prima de antigüedad para trabajadores de planta separados, sin exigir 15 años en caso de despido</li>
        <li>Prestaciones pendientes (vacaciones, aguinaldo, etc.)</li>
      </ul>
    `,
    pasoDetallado: [
      {
        numero: 1,
        titulo: "Identifica si tu despido fue justificado",
        descripcion: "Revisa si el motivo tiene fundamento en el artículo 47 de la LFT o en una regla especial aplicable",
        tiempo: "5 min",
        documentos: ["Carta de despido", "Reglamento interno"],
        tips: ["La falta de aviso genera presunción de separación injustificada, salvo prueba en contrario", "El aviso escrito debe entregarse personalmente al despedirte o comunicarse al Tribunal competente dentro de los cinco días hábiles siguientes, para que te notifique"]
      },
      {
        numero: 2,
        titulo: "Decide entre reinstalación e indemnización",
        descripcion: "Evalúa cuál opción te conviene más según tu situación personal",
        tiempo: "10 min",
        tips: ["La reinstalación tiene excepciones conforme al artículo 49", "La base indemnizatoria requiere revisar las reglas de integración salarial del artículo 89"]
      },
      {
        numero: 3,
        titulo: "Revisa prestaciones y bases del cálculo",
        descripcion: "Identifica las prestaciones pendientes y solicita orientación para determinar las indemnizaciones que procedan",
        tiempo: "15 min",
        documentos: ["Recibos de nómina", "Contrato de trabajo"],
        tips: ["La calculadora sólo estima aguinaldo, vacaciones y prima vacacional proporcionales; consulta las indemnizaciones por separado", "Revisa todas las prestaciones pendientes con asesoría"]
      },
      {
        numero: 4,
        titulo: "Reúne la documentación necesaria",
        descripcion: "Compila todos los documentos que comprueben tu relación laboral",
        tiempo: "30 min",
        documentos: ["Contrato", "Recibos de nómina", "Comprobantes de prestaciones", "Carta de despido"],
        tips: ["Haz copias de todo", "Organiza cronológicamente"]
      },
      {
        numero: 5,
        titulo: "Solicita asesoría y revisa los plazos",
        descripcion: "Identifica la autoridad competente y si corresponde solicitar conciliación prejudicial antes de demandar",
        tiempo: "1-2 horas",
        documentos: ["Documentos que solicite la autoridad o asesoría", "Documentos de soporte", "Identificación"],
        // Arts. 518 y 521 LFT: plazo de separación y efecto de la solicitud de conciliación.
        tips: ["El artículo 518 establece un plazo general de 2 meses desde el día siguiente a la separación; el artículo 47 regula el inicio del plazo en relación con el aviso de rescisión. Busca orientación inmediata, sin esperar una notificación.", "La solicitud de conciliación suspende el plazo; su reanudación se rige por el artículo 521. Busca asesoría gratuita cuanto antes"]
      },
      {
        numero: 6,
        titulo: "Participa en el proceso de conciliación cuando corresponda",
        descripcion: "Si tu caso requiere conciliación previa, acude a la audiencia que te indique la autoridad.",
        tiempo: "Variable",
        tips: ["Como persona trabajadora solicitante, debes acudir personalmente; puedes recibir acompañamiento de alguien de confianza o asistencia jurídica (artículo 684-E). Si existe riesgo de revictimización por violencia, informa a la autoridad para que aplique las medidas del artículo 684-E, fracción XII.", "El artículo 684-D establece un máximo de 45 días naturales para el procedimiento de conciliación, no para el juicio.", "Si no puedes acudir, consulta de inmediato al Centro: una ausencia sin justificación puede ocasionar el archivo del expediente.", "Considera las propuestas con orientación jurídica antes de firmar; solicita copia del convenio o de la constancia que corresponda."]
      },
      {
        numero: 7,
        titulo: "Sigue el juicio laboral si es necesario",
        descripcion: "Consulta la vía judicial si no se alcanza un acuerdo o si tu caso está exento de la conciliación previa conforme al artículo 685 Ter.",
        tiempo: "Variable",
        tips: ["Mantén comunicación con tu abogado", "Asiste a todas las audiencias"]
      },
      {
        numero: 8,
        titulo: "Consulta la ejecución de la sentencia o convenio",
        descripcion: "Consulta los mecanismos de cumplimiento de la resolución o convenio aplicables a tu caso",
        tiempo: "Variable",
        tips: ["Revisa que el cálculo sea correcto", "Exige el cumplimiento en tiempo"]
      }
    ]
  },
  {
    id: "2",
    editorialReview: GUIDE_REVIEWS["2"],
    titulo: "Cómo reclamar horas extra no pagadas",
    descripcion: "Pasos para exigir el pago correcto de tiempo extraordinario",
    duracion: "10 min",
    pasos: 6,
    dificultad: "Básico",
    categoria: "Salario",
    articulosLFT: ["Art. 59", "Art. 60", "Art. 61", "Art. 66", "Art. 68"],
    completado: false,
    contenido: [
      "Documenta tus horas de trabajo",
      "Calcula el pago correcto de horas extra",
      "Solicita el pago por escrito al patrón",
      "Consulta la autoridad competente y la vía para reclamar pagos",
      "Valora las vías de reclamación con asesoría",
      "Seguimiento del proceso"
    ],
    contenidoCompleto: `
      <h2>Introducción</h2>
      <p>El tiempo extraordinario prolonga la jornada ordinaria aplicable. La reforma del 1 de mayo de 2026 reduce gradualmente el máximo semanal de jornada ordinaria; consulta el año y las circunstancias de tu relación laboral.</p>
      
      <h2>¿Qué son las horas extraordinarias?</h2>
      <p>Además de considerar la jornada ordinaria aplicable (no siempre igual al máximo diario), revisa estos límites:</p>
      <ul>
        <li>La jornada ordinaria diurna tiene un máximo diario de 8 horas</li>
        <li>La nocturna tiene un máximo diario de 7 horas</li>
        <li>La mixta tiene un máximo diario de 7.5 horas</li>
      </ul>
      
      <h2>Pago de horas extraordinarias</h2>
      <p>Dentro del umbral semanal aplicable del artículo 66, corresponde una remuneración equivalente al doble de la hora ordinaria. El exceso previsto en el artículo 68 corresponde a una remuneración triple.</p>
      
      <h2>Límites legales</h2>
      <p>La reducción del máximo ordinario y el cambio del umbral extraordinario siguen este calendario (horas semanales):</p>
      <ul>
        <li>2026: 48 ordinarias y 9 extraordinarias.</li>
        <li>2027: 46 ordinarias y 9 extraordinarias.</li>
        <li>2028: 44 ordinarias y 10 extraordinarias.</li>
        <li>2029: 42 ordinarias y 11 extraordinarias.</li>
        <li>2030: 40 ordinarias y 12 extraordinarias.</li>
      </ul>
      <p>El artículo 66 establece una distribución de hasta cuatro horas extra por día, en un máximo de cuatro días por semana, respetando el umbral anual. El artículo 68 limita el exceso a cuatro horas semanales y el total diario a doce horas de jornada ordinaria más extraordinaria. No existe obligación de trabajar más allá de los límites permitidos.</p>
      <p>Fuente: <a href="https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537">decreto publicado en el DOF el 1 de mayo de 2026</a>, artículos 59, 61, 66, 68 y transitorios segundo y cuarto. Información educativa; solicita asesoría para determinar las reglas aplicables a tu caso.</p>
    `,
    pasoDetallado: [
      {
        numero: 1,
        titulo: "Documenta tus horas de trabajo",
        descripcion: "Lleva un registro detallado de todas las horas trabajadas",
        tiempo: "Diario",
        documentos: ["Bitácora personal", "Correos electrónicos", "Registros de entrada/salida"],
        tips: ["Anota fecha, hora de entrada y salida", "Guarda evidencias como correos"]
      },
      {
        numero: 2,
        titulo: "Calcula el pago correcto",
        descripcion: "Determina cuánto te deben por las horas extra trabajadas",
        tiempo: "30 min",
        tips: ["Verifica el umbral semanal según el año trabajado", "Dentro del umbral: pago doble; exceso regulado: pago triple. Confirma los límites y tu cálculo con asesoría"]
      },
      {
        numero: 3,
        titulo: "Solicita el pago por escrito",
        descripcion: "Presenta solicitud formal a tu empleador",
        tiempo: "15 min",
        documentos: ["Carta solicitud", "Cálculo detallado", "Evidencias de horas extra"],
        tips: ["Conserva constancia de tu solicitud si puedes hacerlo", "Busca orientación sobre la vía, autoridad y plazos aplicables a tu caso"]
      },
      {
        numero: 4,
        titulo: "Consulta la autoridad competente y la vía para reclamar pagos",
        descripcion: "Busca orientación sobre la vía y los plazos aplicables; consultar opciones de inspección laboral no sustituye la revisión de una reclamación de pagos",
        tiempo: "1 hora",
        documentos: ["Documentos que solicite la autoridad o asesoría", "Evidencias", "Identificación"],
        tips: ["Confirma qué autoridad puede atender tu solicitud", "La inspección y la reclamación de pagos pueden tener vías distintas; solicita orientación"]
      },
      {
        numero: 5,
        titulo: "Valora las vías de reclamación con asesoría",
        descripcion: "Consulta las opciones aplicables para reclamar los pagos; no des por hecho que primero debe resolverse una queja de inspección",
        tiempo: "2-3 horas",
        tips: ["Busca asesoría legal", "Incluye todas las horas extra adeudadas"]
      },
      {
        numero: 6,
        titulo: "Da seguimiento al proceso",
        descripcion: "Mantente al tanto del avance de tu caso",
        tiempo: "Variable",
        tips: ["Asiste a todas las citas", "Presenta evidencias adicionales si se requieren"]
      }
    ]
  },
  {
    id: "3",
    editorialReview: GUIDE_REVIEWS["3"],
    titulo: "Trámites para obtener tu finiquito completo",
    descripcion: "Asegúrate de recibir todas las prestaciones al terminar tu trabajo",
    duracion: "12 min",
    pasos: 7,
    dificultad: "Intermedio",
    categoria: "Finiquito",
    articulosLFT: ["Art. 33", "Art. 76", "Art. 79", "Art. 80", "Art. 87", "Art. 162", "Art. 485", "Art. 486"],
    completado: false,
    contenido: [
      "Conoce qué debe incluir tu finiquito",
      "Calcula vacaciones proporcionales",
      "Calcula prima vacacional",
      "Calcula aguinaldo proporcional",
      "Verifica prima de antigüedad",
      "Revisa el cálculo total",
      "Firma tu finiquito correctamente"
    ],
    contenidoCompleto: `
      <h2>¿Qué es el finiquito?</h2>
      <p>El finiquito es el pago de salarios y prestaciones pendientes al terminar la relación laboral, ya sea por renuncia, despido o vencimiento de contrato. El documento de finiquito desglosa los conceptos e importes; no sustituye el pago que corresponda.</p>
      
      <h2>Conceptos que debe incluir</h2>
      <p>Tu finiquito debe incluir:</p>
      <ul>
        <li>Salarios pendientes de pago</li>
        <li>Vacaciones proporcionales</li>
        <li>Prima vacacional proporcional</li>
        <li>Aguinaldo proporcional</li>
        <li>Prima de antigüedad (si aplica)</li>
        <li>Otras prestaciones contractuales</li>
      </ul>
      
      <h2>Importancia de revisar antes de firmar</h2>
      <p>El artículo 33 declara nula la renuncia a derechos devengados. Regula los convenios y liquidaciones por escrito, su ratificación y la posible reclamación de nulidad parcial si no intervino la autoridad. Revisa el desglose y busca orientación antes de firmar.</p>
    `,
    pasoDetallado: [
      {
        numero: 1,
        titulo: "Conoce qué debe incluir tu finiquito",
        descripcion: "Identifica todos los conceptos que por ley te corresponden",
        tiempo: "10 min",
        tips: ["No solo salarios pendientes", "Incluye todas las prestaciones proporcionales"]
      },
      {
        numero: 2,
        titulo: "Calcula vacaciones proporcionales",
        descripcion: "Determina los días de vacaciones ganados pero no disfrutados",
        tiempo: "15 min",
        documentos: ["Registro de vacaciones", "Contrato de trabajo"],
        tips: ["12 días mínimo al completar el primer año", "Aumenta con la antigüedad"]
      },
      {
        numero: 3,
        titulo: "Calcula prima vacacional",
        descripcion: "25% del salario correspondiente a los días de vacaciones",
        tiempo: "10 min",
        tips: ["Se calcula sobre las vacaciones proporcionales", "Mínimo 25% del salario"]
      },
      {
        numero: 4,
        titulo: "Calcula aguinaldo proporcional",
        descripcion: "Parte proporcional de los 15 días de aguinaldo anual",
        tiempo: "15 min",
        documentos: ["Fechas de ingreso y baja"],
        tips: ["Se calcula por días trabajados en el año", "Incluye el último día trabajado"]
      },
      {
        numero: 5,
        titulo: "Verifica prima de antigüedad",
        descripcion: "Para trabajadores de planta: 12 días por año; en renuncia voluntaria se requieren al menos 15 años, en despido no",
        tiempo: "10 min",
        // Arts. 162, 485 y 486 LFT: requisitos y límites de la base salarial.
        tips: ["Distingue renuncia voluntaria, separación justificada y despido, justificado o injustificado", "La base tiene piso de un salario mínimo y tope de dos salarios mínimos de la región; solicita asesoría para determinar el aplicable"]
      },
      {
        numero: 6,
        titulo: "Revisa el cálculo total",
        descripcion: "Suma todos los conceptos y verifica que coincida con el finiquito",
        tiempo: "20 min",
        documentos: ["Calculadora", "Recibos de nómina"],
        tips: ["La calculadora sólo estima aguinaldo, vacaciones y prima vacacional proporcionales; no calcula un finiquito completo", "Compara concepto por concepto y solicita revisión de los demás conceptos"]
      },
      {
        numero: 7,
        titulo: "Firma correctamente",
        descripcion: "Asegúrate de que todo esté correcto antes de firmar",
        tiempo: "10 min",
        tips: ["Lee todo antes de firmar", "Si hay dudas, no firmes", "Conserva una copia del documento y verifica con asesoría si corresponde su ratificación"]
      }
    ]
  },
  {
    id: "4",
    editorialReview: GUIDE_REVIEWS["4"],
    titulo: "Cómo denunciar acoso laboral",
    descripcion: "Protege tus derechos ante hostigamiento en el trabajo",
    duracion: "20 min",
    pasos: 10,
    dificultad: "Avanzado",
    categoria: "Condiciones laborales",
    articulosLFT: ["Art. 2", "Art. 3 Bis", "Art. 51", "Art. 132", "Art. 685 Ter"],
    completado: false,
    contenido: [
      "Identifica tipos de acoso laboral",
      "Documenta todos los incidentes",
      "Busca testigos y evidencias",
      "Valora los canales de apoyo disponibles",
      "Consulta orientación laboral",
      "Consulta opciones de protección",
      "Valora las vías de reclamación",
      "Busca apoyo psicológico",
      "Busca apoyo ante posibles represalias",
      "Seguimiento del caso"
    ],
    contenidoCompleto: `
      <h2>¿Qué es el acoso laboral?</h2>
      <p>El acoso laboral es una conducta abusiva que atenta contra la dignidad o integridad física o psíquica de una persona, poniendo en peligro su empleo o degradando el ambiente de trabajo.</p>
      
      <h2>Tipos de acoso laboral</h2>
      <ul>
        <li><strong>Mobbing:</strong> término descriptivo de conductas reiteradas de acoso psicológico, que no necesariamente provienen de un grupo</li>
        <li><strong>Bossing:</strong> Acoso por parte de superiores</li>
        <li><strong>Acoso sexual:</strong> Conductas de naturaleza sexual no deseadas</li>
        <li><strong>Discriminación:</strong> Por género, edad, religión, etc.</li>
      </ul>
      
      <h2>Manifestaciones comunes</h2>
      <ul>
        <li>Insultos, humillaciones públicas</li>
        <li>Exclusión de reuniones o actividades</li>
        <li>Sobrecarga de trabajo</li>
        <li>Asignación de tareas degradantes</li>
        <li>Amenazas de despido constantes</li>
      </ul>
    `,
    pasoDetallado: [
      {
        numero: 1,
        titulo: "Identifica tipos de acoso laboral",
        descripcion: "Reconoce las diferentes formas de acoso que pueden presentarse",
        tiempo: "15 min",
        tips: ["No solo es acoso físico", "Incluye intimidación psicológica"]
      },
      {
        numero: 2,
        titulo: "Documenta todos los incidentes",
        descripcion: "Lleva registro detallado de fechas, horas, personas involucradas",
        tiempo: "Continuo",
        documentos: ["Bitácora de incidentes", "Capturas de pantalla", "Correos"],
        tips: ["Fecha y hora exacta", "Describe objetivamente los hechos"]
      },
      {
        numero: 3,
        titulo: "Busca testigos y evidencias",
        descripcion: "Identifica compañeros que hayan presenciado los actos de acoso",
        tiempo: "Variable",
        tips: ["Valora si es seguro contactar a compañeros", "Respeta su privacidad y no los presiones para testificar"]
      },
      {
        numero: 4,
        titulo: "Valora los canales de apoyo disponibles",
        descripcion: "Un reporte interno puede ser una opción si es seguro para ti; no implica agotar ese canal antes de pedir ayuda externa",
        tiempo: "1 hora",
        documentos: ["Queja por escrito", "Evidencias recopiladas"],
        tips: ["Valora tu seguridad y documenta lo que puedas sin exponerte", "Busca orientación sobre la vía, autoridad y plazos aplicables a tu caso"]
      },
      {
        numero: 5,
        titulo: "Consulta orientación laboral",
        descripcion: "Busca ayuda para identificar la autoridad y la vía aplicables sin asumir que debas esperar una respuesta interna",
        tiempo: "2-3 horas",
        documentos: ["Documentos que solicite la autoridad o asesoría", "Evidencias", "Identificación"],
        tips: ["Consulta los canales de orientación disponibles", "Confirma si una solicitud de inspección es adecuada para tu situación"]
      },
      {
        numero: 6,
        titulo: "Consulta opciones de protección",
        descripcion: "Solicita orientación sobre las opciones para proteger tu seguridad; su procedencia y alcance dependen de la situación",
        tiempo: "30 min",
        tips: ["Valora tu seguridad antes de realizar una gestión", "Consulta las opciones de protección con una persona o institución de apoyo"]
      },
      {
        numero: 7,
        titulo: "Valora las vías de reclamación",
        descripcion: "Busca orientación sobre las posibles vías de reclamación, sus requisitos y los plazos aplicables a tu caso",
        tiempo: "Variable",
        tips: ["Busca asesoría legal especializada", "Conserva los documentos disponibles sin exponerte a nuevos riesgos"]
      },
      {
        numero: 8,
        titulo: "Busca apoyo psicológico",
        descripcion: "El acoso puede afectar tu salud mental, busca ayuda profesional",
        tiempo: "Continuo",
        tips: ["Documenta el impacto en tu salud", "Considera terapia especializada"]
      },
      {
        numero: 9,
        titulo: "Busca apoyo ante posibles represalias",
        descripcion: "Consulta opciones de protección ante posibles represalias; no es tu responsabilidad evitar un despido discriminatorio",
        tiempo: "Continuo",
        tips: ["Conserva la documentación disponible sin exponerte", "Busca asesoría especializada cuanto antes"]
      },
      {
        numero: 10,
        titulo: "Da seguimiento al caso",
        descripcion: "Mantente al tanto del proceso y exige resultados",
        tiempo: "Variable",
        tips: ["Asiste a todas las citas", "Presenta evidencias adicionales"]
      }
    ]
  },
  {
    id: "5",
    editorialReview: GUIDE_REVIEWS["5"],
    titulo: "Trabajar sin contrato: tus derechos",
    descripcion: "Qué hacer cuando trabajas sin contrato por escrito",
    duracion: "8 min",
    pasos: 5,
    dificultad: "Básico",
    categoria: "Contratos",
    articulosLFT: ["Art. 20", "Art. 21", "Art. 24", "Art. 25", "Art. 26", "Art. 35", "Art. 784"],
    completado: false,
    contenido: [
      "Comprende que tienes derechos sin contrato",
      "Documenta tu relación laboral",
      "Exige contrato por escrito",
      "Presenta queja si es necesario",
      "Protege tus derechos laborales"
    ],
    contenidoCompleto: `
      <h2>Trabajar sin contrato escrito</h2>
      <p>Muchos trabajadores creen que sin contrato escrito no tienen derechos, pero esto es falso. La ley protege a todos los trabajadores, tengan o no contrato por escrito.</p>
      
      <h2>Tus derechos sin contrato</h2>
      <p>Aunque no tengas contrato escrito, tienes derecho a:</p>
      <ul>
        <li>Salario mínimo o el acordado verbalmente</li>
        <li>Jornada ordinaria sujeta a los límites aplicables según tipo de jornada, año y condiciones</li>
        <li>Vacaciones y prima vacacional</li>
        <li>Aguinaldo</li>
        <li>Seguridad social</li>
        <li>Protección contra despido injustificado</li>
      </ul>
      
      <h2>Obligación del patrón</h2>
      <p>Si no existe contrato colectivo aplicable, el artículo 24 exige condiciones escritas y un ejemplar para cada parte. El artículo 26 conserva los derechos aun sin escrito; el artículo 35 prevé duración indeterminada cuando no hay estipulación expresa. El artículo 784 establece reglas de prueba para controversias específicas, no una presunción automática de todas las afirmaciones.</p>
    `,
    pasoDetallado: [
      {
        numero: 1,
        titulo: "Comprende que tienes derechos sin contrato",
        descripcion: "La falta de contrato escrito no elimina tus derechos laborales",
        tiempo: "5 min",
        tips: ["La relación laboral existe sin contrato", "Tienes las mismas prestaciones"]
      },
      {
        numero: 2,
        titulo: "Documenta tu relación laboral",
        descripcion: "Recopila evidencias que comprueben que trabajas ahí",
        tiempo: "15 min",
        documentos: ["Recibos de pago", "Horarios", "Correos", "Fotografías"],
        tips: ["Guarda todo lo que demuestre tu trabajo", "Testigos de compañeros"]
      },
      {
        numero: 3,
        titulo: "Exige contrato por escrito",
        descripcion: "Solicita formalmente a tu empleador que elabore tu contrato",
        tiempo: "10 min",
        documentos: ["Solicitud por escrito"],
        tips: ["El artículo 24 establece la obligación cuando no existe contrato colectivo aplicable", "Conserva constancia de la solicitud si decides hacerla"]
      },
      {
        numero: 4,
        titulo: "Presenta queja si es necesario",
        descripcion: "Si se niega a darte contrato, acude a la autoridad laboral",
        tiempo: "1 hora",
        documentos: ["Documentos disponibles", "Evidencias de relación laboral"],
        tips: ["Consulta qué autoridad y vía corresponden", "No supongas que una queja de inspección sustituye una reclamación laboral"]
      },
      {
        numero: 5,
        titulo: "Protege tus derechos laborales",
        descripcion: "Mantente informado y exige el cumplimiento de tus derechos",
        tiempo: "Continuo",
        tips: ["Conoce tus prestaciones", "No aceptes condiciones por debajo de la ley"]
      }
    ]
  },
  {
    id: "6",
    editorialReview: GUIDE_REVIEWS["6"],
    titulo: "Vacaciones: cálculo y derechos",
    descripcion: "Orientación sobre tus vacaciones y prima vacacional",
    duracion: "10 min",
    pasos: 6,
    dificultad: "Básico",
    categoria: "Prestaciones",
    articulosLFT: ["Art. 76", "Art. 78", "Art. 79", "Art. 80", "Art. 81"],
    completado: false,
    contenido: [
      "Calcula tus días de vacaciones",
      "Conoce el incremento por antigüedad",
      "Calcula tu prima vacacional (25%)",
      "Planifica tus vacaciones",
      "Qué hacer si no te las dan",
      "Vacaciones proporcionales al renunciar"
    ],
    contenidoCompleto: `
      <h2>Derecho a vacaciones</h2>
      <p>Las vacaciones son un derecho irrenunciable que tienes después de cumplir un año de servicio. No pueden ser compensadas económicamente excepto al terminar la relación laboral.</p>
      
      <h2>Duración de las vacaciones</h2>
      <p>La duración mínima es:</p>
      <ul>
        <li>Primer año: 12 días laborables</li>
        <li>Segundo año: 14 días laborables</li>
        <li>Tercer año: 16 días laborables</li>
        <li>Cuarto año: 18 días laborables</li>
        <li>Quinto año: 20 días laborables</li>
        <li>Del sexto al décimo año: 22 días laborables</li>
        <li>Del undécimo al decimoquinto año: 24 días laborables; después aumentan 2 días por cada 5 años de servicio</li>
      </ul>

      <h2>Disfrute y programación</h2>
      <p>El artículo 78 contempla al menos 12 días continuos, con la opción de la persona trabajadora de distribuir el período según sus necesidades. El empleador debe conceder las vacaciones dentro de los 6 meses posteriores al aniversario laboral y entregar la constancia anual prevista en el artículo 81.</p>
      
      <h2>Prima vacacional</h2>
      <p>Además de los días de descanso, tienes derecho a una prima vacacional equivalente a por lo menos el 25% del salario correspondiente a los días de vacaciones.</p>
    `,
    pasoDetallado: [
      {
        numero: 1,
        titulo: "Calcula tus días de vacaciones",
        descripcion: "Determina cuántos días te corresponden según tu antigüedad",
        tiempo: "5 min",
        documentos: ["Contrato de trabajo", "Comprobante de antigüedad"],
        tips: ["Mínimo 12 días al completar el primer año", "Aumenta con la antigüedad"]
      },
      {
        numero: 2,
        titulo: "Conoce el incremento por antigüedad",
        descripcion: "Entiende cómo aumentan tus vacaciones con los años trabajados",
        tiempo: "10 min",
        tips: ["Del segundo al quinto año aumentan 2 días cada año; a partir del sexto, por cada 5 años de servicio", "El contrato puede otorgar más días"]
      },
      {
        numero: 3,
        titulo: "Calcula tu prima vacacional",
        descripcion: "Identifica la prima mínima del 25% o la superior prevista en tus condiciones laborales",
        tiempo: "10 min",
        tips: ["Mínimo 25% del salario", "Se paga junto con las vacaciones"]
      },
      {
        numero: 4,
        titulo: "Planifica tus vacaciones",
        descripcion: "Coordina con tu empleador las fechas más convenientes",
        tiempo: "15 min",
        tips: ["Avisa con anticipación", "Considera la operación de la empresa"]
      },
      {
        numero: 5,
        titulo: "Qué hacer si no te las dan",
        descripcion: "Acciones a tomar si tu empleador no respeta tu derecho",
        tiempo: "Variable",
        documentos: ["Solicitud por escrito", "Documentos disponibles para consulta"],
        tips: ["Una solicitud escrita puede ayudar a conservar constancia", "Consulta la vía y los plazos aplicables sin esperar necesariamente una respuesta interna"]
      },
      {
        numero: 6,
        titulo: "Vacaciones proporcionales al renunciar",
        descripcion: "Cálculo de vacaciones no disfrutadas al terminar el trabajo",
        tiempo: "15 min",
        tips: ["Se pagan proporcionalmente", "Incluye prima vacacional proporcional"]
      }
    ]
  }
];

export const categoriasGuias = [
  { value: "all", label: "Todas las guías", count: guiasPrincipales.length },
  { value: "Despido", label: "Despido", count: guiasPrincipales.filter(g => g.categoria === "Despido").length },
  { value: "Salario", label: "Salario", count: guiasPrincipales.filter(g => g.categoria === "Salario").length },
  { value: "Prestaciones", label: "Prestaciones", count: guiasPrincipales.filter(g => g.categoria === "Prestaciones").length },
  { value: "Condiciones laborales", label: "Condiciones laborales", count: guiasPrincipales.filter(g => g.categoria === "Condiciones laborales").length },
  { value: "Contratos", label: "Contratos", count: guiasPrincipales.filter(g => g.categoria === "Contratos").length },
  { value: "Finiquito", label: "Finiquito", count: guiasPrincipales.filter(g => g.categoria === "Finiquito").length }
];
