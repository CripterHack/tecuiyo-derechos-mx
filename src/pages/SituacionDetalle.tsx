import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Scale, FileText, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { SafeHtml } from "@/utils/sanitizer";
import { findArticleDetail, findArticleByReference, OFFICIAL_LFT_URL } from "@/data/articleDetails";
import { EditorialSources } from "@/components/EditorialSources";
import { SITUATION_REVIEWS } from "@/data/editorialReviews";
import { hasProportionalEstimate } from "@/data/situationActions";

const SituacionDetalle = () => {
  const { id } = useParams();

  const situacionesLaborales = [
    {
      id: "1",
      editorialReview: SITUATION_REVIEWS["1"],
      titulo: "Me despidieron sin justificación",
      descripcion: "Terminación de la relación laboral sin causa justificada por parte del empleador.",
      contenidoCompleto: `
        <h3>¿Qué es el despido injustificado?</h3>
        <p>El despido injustificado ocurre cuando se termina la relación laboral sin una causa legal aplicable o la causa no se acredita cuando corresponde. El artículo 47 contiene las causas generales de rescisión. La falta de aviso genera una presunción de separación injustificada que admite prueba en contrario.</p>
        <p>Para el personal de confianza, el artículo 185 contempla un motivo razonable de pérdida de confianza que no necesariamente coincide con las causas del artículo 47. Conforme al artículo 9, importa la función efectiva y no el nombre del puesto. Esta regla no impide ejercer acciones laborales; busca orientación para valorar si aplica.</p>
        
        <h3>Derechos del trabajador según Art. 48 LFT</h3>
        <p>El trabajador despedido injustificadamente tiene derecho a elegir entre:</p>
        <ul>
          <li><strong>Reinstalación:</strong> Solicitar volver a su puesto; el artículo 49 regula los supuestos de excepción a la reinstalación.</li>
          <li><strong>Indemnización:</strong> 3 meses de salario; otras indemnizaciones y salarios vencidos dependen del supuesto legal y la resolución</li>
        </ul>
        
        <h3>Prestaciones adicionales</h3>
        <ul>
          <li>Vacaciones proporcionales y prima vacacional (25%)</li>
          <li>Aguinaldo proporcional</li>
          <li>Prima de antigüedad para trabajadores de planta: 12 días por año con la base salarial aplicable, sin exigir 15 años en caso de despido</li>
        </ul>
        
        <h3>Procedimiento recomendado</h3>
        <ol>
          <li>Conservar todos los documentos laborales (contrato, recibos de pago, credencial)</li>
          <li>Conservar el aviso de despido si lo recibiste y consultar los efectos de su ausencia.</li>
          <li>Solicitar asesoría sobre la autoridad competente y la conciliación prejudicial, cuando corresponda</li>
          <li>Consultar sin demora prescripción y sus efectos (artículos 518 y 521).</li>
        </ol>
      `,
      articulosLFT: ["Art. 47", "Art. 48", "Art. 49", "Art. 50", "Art. 9", "Art. 185", "Art. 518", "Art. 521"],
      complejidad: "Media",
      tags: ["despido", "indemnización", "salarios", "demanda"]
    },
    {
      id: "2",
      editorialReview: SITUATION_REVIEWS["2"],
      titulo: "No me pagan horas extra",
      descripcion: "Tiempo de trabajo que excede la jornada ordinaria sin compensación económica.",
      contenidoCompleto: `
        <h3>¿Qué información conviene guardar?</h3>
        <p>Conserva los horarios que trabajaste y, si los tienes, registros de asistencia, correos y recibos de nómina. El directorio ofrece opciones de orientación para revisar tu caso.</p>
      `,
      articulosLFT: ["Art. 66", "Art. 68"],
      tags: ["horas extras", "jornada", "salario", "pago"]
    },
    {
      id: "3",
      editorialReview: SITUATION_REVIEWS["3"],
      titulo: "No me dieron aguinaldo completo",
      descripcion: "Falta de pago o pago incompleto del aguinaldo anual.",
      contenidoCompleto: `
        <h3>¿Cuánto corresponde y cuándo se paga?</h3>
        <p>Según el artículo 87 de la Ley Federal del Trabajo, el aguinaldo anual es de al menos 15 días de salario por un año completo y se paga antes del 20 de diciembre. Tu contrato puede establecer una cantidad mayor.</p>
        <p>Si trabajaste menos de un año, te corresponde la parte proporcional al tiempo trabajado, aunque ya no sigas trabajando en la fecha del pago.</p>
        <p>Si tu salario es fijo, la base del cálculo es la cuota diaria ordinaria, sin sumar otros ingresos. Si es variable, la base depende de la forma de pago.</p>

        <h3>Fuentes y orientación</h3>
        <ul>
          <li><a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf">Ley Federal del Trabajo (artículo 87)</a></li>
          <li><a href="https://www.gob.mx/profedet/documentos/preguntas-frecuentes-aguinaldo-2026">Preguntas frecuentes sobre aguinaldo 2026 (PROFEDET)</a></li>
          <li><a href="https://profedet.gob.mx/profedet/archivos/Preguntas_frecuentes_AGUINALDO_2020.pdf">Base de cálculo (PROFEDET, pregunta 4, PDF)</a></li>
        </ul>
      `,
      articulosLFT: ["Art. 87"],
      tags: ["aguinaldo", "prestaciones", "pago", "diciembre"]
    },
    {
      id: "4",
      editorialReview: SITUATION_REVIEWS["4"],
      titulo: "Problemas con mis vacaciones",
      descripcion: "Negativa o incorrecta aplicación de los derechos vacacionales y prima vacacional.",
      contenidoCompleto: `
        <h3>Derecho a vacaciones (Art. 76 LFT)</h3>
        <p>Todo trabajador tiene derecho a vacaciones pagadas después de cumplir un año de servicio.</p>
        
        <h3>Tabla de vacaciones (Art. 76)</h3>
        <ul>
          <li><strong>1er año:</strong> 12 días laborables</li>
          <li><strong>2do año:</strong> 14 días laborables</li>
          <li><strong>3er año:</strong> 16 días laborables</li>
          <li><strong>4to año:</strong> 18 días laborables</li>
          <li><strong>5to año:</strong> 20 días laborables</li>
          <li><strong>6to a 10mo año:</strong> 22 días laborables</li>
          <li><strong>11mo a 15to año:</strong> 24 días laborables; después aumentan 2 días por cada 5 años de servicio</li>
        </ul>
        
        <h3>Prima vacacional (Art. 80)</h3>
        <ul>
          <li>Al menos 25% adicional sobre el salario de los días de vacaciones</li>
          <li>Se paga junto con las vacaciones</li>
          <li>El mínimo del 25% está previsto en el artículo 80 de la LFT</li>
        </ul>
        
        <h3>Características importantes</h3>
        <ul>
          <li>Las vacaciones son <strong>irrenunciables</strong></li>
          <li>No pueden compensarse con dinero (excepto al terminar la relación)</li>
          <li>El artículo 78 contempla al menos 12 días continuos; la persona trabajadora puede optar por distribuir el período</li>
          <li>Se conceden dentro de los 6 meses posteriores al aniversario laboral, con constancia anual de antigüedad, período y fecha de disfrute (artículo 81)</li>
        </ul>
        
        <h3>Vacaciones proporcionales</h3>
        <p>Al terminar la relación laboral:</p>
        <ul>
          <li>Se pagan días proporcionales al tiempo trabajado</li>
          <li>Prima vacacional proporcional, al menos del 25%</li>
          <li>La calculadora estima el período proporcional de servicio; comprueba también vacaciones devengadas pendientes.</li>
        </ul>
        
        <h3>¿Cómo reclamar?</h3>
        <ol>
          <li>Solicitar por escrito las vacaciones pendientes</li>
          <li>Documentar los años de servicio</li>
          <li>Calcular días y prima adeudados</li>
          <li>Consultar la vía y los plazos aplicables; una solicitud interna no reemplaza esa consulta.</li>
        </ol>
      `,
      articulosLFT: ["Art. 76", "Art. 78", "Art. 79", "Art. 80", "Art. 81"],
      complejidad: "Baja",
      tags: ["vacaciones", "prima vacacional", "descanso", "proporcional"]
    },
    {
      id: "5",
      editorialReview: SITUATION_REVIEWS["5"],
      titulo: "Acoso laboral o mobbing",
      descripcion: "Hostigamiento, acoso sexual o violencia laboral en el centro de trabajo.",
      contenidoCompleto: `
        <h3>¿Qué es el acoso laboral?</h3>
        <p>Es una conducta abusiva, de naturaleza psicológica, que atenta contra la dignidad e integridad psíquica o física de una persona, que puede generar un ambiente de trabajo hostil.</p>
        
        <h3>Tipos de acoso laboral</h3>
        <ul>
          <li><strong>Acoso psicológico (mobbing):</strong> Humillaciones, aislamiento, sobrecarga de trabajo</li>
          <li><strong>Acoso sexual:</strong> Conductas de naturaleza sexual no deseadas</li>
          <li><strong>Violencia laboral:</strong> Agresiones físicas o amenazas</li>
          <li><strong>Discriminación:</strong> Trato diferenciado por género, edad, religión, etc.</li>
        </ul>
        
        <h3>Obligaciones del patrón (Art. 132)</h3>
        <ul>
          <li>Mantener un ambiente libre de violencia laboral</li>
          <li>Implementar protocolos de prevención</li>
          <li>El artículo 132, fracción XXXI, exige un protocolo acordado con las personas trabajadoras para prevenir discriminación por género y atender violencia, acoso y hostigamiento sexual, así como erradicar trabajo forzoso e infantil.</li>
        </ul>
        
        <h3>Derechos del trabajador</h3>
        <ul>
          <li>Ambiente laboral libre de violencia</li>
          <li>El artículo 51 contempla causas de rescisión imputables al empleador; su procedencia y plazos requieren revisión individual.</li>
        </ul>
        
        <h3>¿Cómo actuar ante acoso?</h3>
        <ol>
          <li>Documentar todos los incidentes (fechas, testigos, evidencias)</li>
          <li>Valorar un reporte interno únicamente si es seguro; no es requisito general previo a buscar apoyo externo.</li>
          <li>Solicitar orientación sobre la vía, competencia y plazos.</li>
          <li>Buscar atención médica/psicológica</li>
          <li>Considerar denuncia penal si aplica</li>
        </ol>
        
        <h3>Instancias de denuncia</h3>
        <ul>
          <li>Procuraduría Federal de la Defensa del Trabajo (PROFEDET)</li>
          <li>Consejo Nacional para Prevenir la Discriminación (CONAPRED)</li>
          <li>Consultar qué autoridad es competente. En los supuestos del artículo 685 Ter (por ejemplo, acoso u hostigamiento sexual) hay excepciones a la conciliación previa.</li>
        </ul>
      `,
      articulosLFT: ["Art. 2", "Art. 3 Bis", "Art. 51", "Art. 132", "Art. 685 Ter"],
      complejidad: "Alta",
      tags: ["acoso", "hostigamiento", "ambiente laboral", "discriminación"]
    },
    {
      id: "6",
      editorialReview: SITUATION_REVIEWS["6"],
      titulo: "No me dieron finiquito al renunciar",
      descripcion: "Falta de pago de prestaciones al terminar voluntariamente la relación laboral.",
      contenidoCompleto: `
        <h3>¿Qué es el finiquito?</h3>
        <p>Es el pago de todas las prestaciones pendientes cuando termina la relación laboral, ya sea por renuncia, despido o mutuo consentimiento.</p>
        
        <h3>¿Qué debe incluir el finiquito?</h3>
        <ul>
          <li><strong>Salarios devengados:</strong> Días trabajados no pagados</li>
          <li><strong>Vacaciones proporcionales:</strong> Días de vacaciones no disfrutados</li>
          <li><strong>Prima vacacional:</strong> al menos 25% sobre el salario de vacaciones proporcionales</li>
          <li><strong>Aguinaldo proporcional:</strong> Parte proporcional del año</li>
          <li><strong>Prima de antigüedad:</strong> 12 días por año trabajado (si aplica)</li>
        </ul>
        
        <h3>Prima de antigüedad (Art. 162)</h3>
        <p>Para trabajadores de planta, equivale a 12 días por año de servicios y depende de la forma de terminación:</p>
        <ul>
          <li>En renuncia voluntaria se requieren al menos 15 años de servicio</li>
          <li>En separación por causa justificada o despido, justificado o injustificado, no se exige ese mínimo de antigüedad</li>
          <li>La base salarial tiene piso de un salario mínimo y tope de dos salarios mínimos de la región, conforme a los artículos 485 y 486</li>
          <li>Solicita orientación para determinar la base y los supuestos aplicables a tu caso</li>
        </ul>
        
        <h3>Cálculo de prestaciones proporcionales</h3>
        <ul>
          <li><strong>Vacaciones:</strong> se considera el período de servicio y la antigüedad; distingue lo proporcional de vacaciones devengadas pendientes.</li>
          <li><strong>Aguinaldo:</strong> se considera la parte trabajada del año calendario y la prestación anual aplicable.</li>
          <li><strong>Prima vacacional:</strong> al menos el 25% del salario correspondiente a vacaciones.</li>
        </ul>
        
        <h3>¿Renuncia o despido encubierto?</h3>
        <p>Cuidado con:</p>
        <ul>
          <li>Presión para firmar renuncia</li>
          <li>Amenazas de despido "con causa"</li>
          <li>Cambios unilaterales de condiciones</li>
          <li>Reducción de salario o responsabilidades</li>
        </ul>
        
        <h3>¿Qué hacer si no pagan finiquito?</h3>
        <ol>
          <li>Solicitar por escrito las prestaciones pendientes</li>
          <li>Revisar las bases de cálculo y solicitar orientación sobre los montos adeudados</li>
          <li>Conservar copia de la renuncia y documentos</li>
          <li>Consultar las vías y plazos aplicables; la renuncia a derechos devengados es nula conforme al artículo 33.</li>
        </ol>
      `,
      articulosLFT: ["Art. 33", "Art. 76", "Art. 79", "Art. 80", "Art. 87", "Art. 162", "Art. 485", "Art. 486"],
      complejidad: "Media",
      tags: ["finiquito", "renuncia", "liquidación", "prestaciones"]
    },
    {
      id: "7",
      editorialReview: SITUATION_REVIEWS["7"],
      titulo: "Trabajo sin contrato escrito",
      descripcion: "Prestación de servicios sin formalización por escrito de la relación laboral.",
      contenidoCompleto: `
        <h3>¿Qué pasa si no hay contrato escrito?</h3>
        <p>Los artículos 20 y 21 definen la relación laboral y su presunción a partir del trabajo personal. Según el artículo 26, la falta del escrito no priva a la persona trabajadora de los derechos derivados de la prestación de servicios.</p>
        <h3>Condiciones y duración</h3>
        <p>Si no hay contrato colectivo aplicable, el artículo 24 exige documentar las condiciones por escrito y entregar un ejemplar a cada parte. El artículo 25 enumera su contenido; a falta de estipulación expresa de duración, el artículo 35 establece una relación por tiempo indeterminado.</p>
        <p>El artículo 784 distribuye la carga probatoria en controversias específicas; no supone que todas las afirmaciones del trabajador se tengan por demostradas automáticamente.</p>

        <h3>¿Cómo probar la relación laboral?</h3>
        <ul>
          <li><strong>Testigos:</strong> Compañeros de trabajo</li>
          <li><strong>Documentos:</strong> Nóminas, recibos, credenciales</li>
          <li><strong>Comunicaciones:</strong> Correos, mensajes, órdenes de trabajo</li>
          <li><strong>Uniformes:</strong> Ropa de trabajo con logo de empresa</li>
          <li><strong>Horarios:</strong> Registros de entrada y salida</li>
        </ul>
        
        <h3>¿Qué hacer?</h3>
        <ol>
          <li>Exigir por escrito la entrega del contrato</li>
          <li>Documentar todas las condiciones de trabajo</li>
          <li>Conservar evidencias de la relación laboral</li>
          <li>Conocer sus derechos y prestaciones</li>
        </ol>
      `,
      articulosLFT: ["Art. 20", "Art. 21", "Art. 24", "Art. 25", "Art. 26", "Art. 35", "Art. 784"],
      complejidad: "Baja",
      tags: ["contrato", "verbal", "escrito", "derechos"]
    },
    {
      id: "8",
      editorialReview: SITUATION_REVIEWS["8"],
      titulo: "Me redujo el salario unilateralmente",
      descripcion: "Reducción del salario y posible rescisión de la relación laboral según los artículos 51 y 52 de la LFT.",
      contenidoCompleto: `
        <h3>¿Qué dice la Ley Federal del Trabajo?</h3>
        <p>El artículo 51, fracción IV, contempla la reducción de tu salario por parte del empleador como una causa por la que puedes rescindir la relación laboral sin responsabilidad para ti.</p>
        <p>Para esa vía, el artículo 52 prevé separarte del trabajo dentro de los 30 días siguientes a la fecha en que ocurrió la causa. Ese plazo no es una estimación de cuánto tardará en resolverse el caso.</p>
        <p>Si procede esa rescisión, el artículo 52 remite al artículo 50 para la indemnización. Esta guía no determina si procede ni promete un pago automático.</p>

        <h3>¿Qué puedes revisar?</h3>
        <p>Guarda tus recibos anteriores y recientes, el contrato si lo tienes y las comunicaciones sobre el cambio. Busca orientación laboral cuanto antes, antes de separarte del trabajo o firmar una renuncia o un convenio. Pueden ayudarte a revisar qué ocurrió, si esa vía aplica y qué plazo corresponde a tu caso.</p>

        <h3>Fuentes y orientación</h3>
        <ul>
          <li><a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf#page=20">Ley Federal del Trabajo (artículos 51 y 52)</a></li>
          <li><a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf#page=19">Ley Federal del Trabajo (artículo 50)</a></li>
          <li><a href="https://profedet.gob.mx/profedet/micrositio/index.php/rescision">Orientación sobre rescisión (PROFEDET)</a></li>
        </ul>
      `,
      articulosLFT: ["Art. 50", "Art. 51", "Art. 52"],
      complejidad: "Media",
      tags: ["reducción", "salario", "rescisión", "modificación"]
    },
    {
      id: "9",
      editorialReview: SITUATION_REVIEWS["9"],
      titulo: "No me dan prima dominical",
      descripcion: "Prima por trabajar en domingo: al menos 25% adicional sobre el salario ordinario.",
      contenidoCompleto: `
        <h3>¿Qué es la prima dominical? (Art. 71)</h3>
        <p>La Ley Federal del Trabajo fija una prima de al menos 25% sobre el salario de los días ordinarios de trabajo para quienes trabajan en domingo.</p>
        <p>Por ejemplo, si el domingo es parte de tu jornada ordinaria, tu descanso semanal cae en otro día y tu salario ordinario diario es de $300, la prima mínima de ese domingo es de $75 adicionales.</p>

        <h3>¿Qué pasa si trabajas en tu descanso semanal? (Arts. 69 y 73)</h3>
        <p>El artículo 69 prevé un descanso semanal pagado. El artículo 73 establece un pago doble por el trabajo realizado en ese descanso, además del salario que ya corresponde por el descanso.</p>
        <p>La prima dominical y el pago por trabajar en el descanso semanal son conceptos distintos. Si tu descanso semanal cae en domingo y trabajaste ese día, busca orientación para que revisen cómo aplican a tu caso.</p>

        <h3>Fuentes y orientación</h3>
        <p>Guarda tus turnos, recibos de nómina y registros de asistencia para revisar qué días trabajaste y qué pagos aparecen.</p>
        <ul>
          <li><a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf#page=23">Ley Federal del Trabajo (artículos 69, 71 y 73)</a></li>
          <li><a href="https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537">Reforma del artículo 71, 1 de mayo de 2026 (DOF)</a></li>
          <li><a href="https://www.profedet.gob.mx/micrositio/index.php/prima-dominical">Orientación sobre prima dominical (PROFEDET)</a></li>
        </ul>
      `,
      articulosLFT: ["Art. 69", "Art. 71", "Art. 73"],
      complejidad: "Baja",
      tags: ["prima dominical", "domingo", "descanso", "25%"]
    },
    {
      id: "10",
      editorialReview: SITUATION_REVIEWS["10"],
      titulo: "Despido por embarazo",
      descripcion: "Terminación de la relación laboral por motivo de embarazo o maternidad.",
      contenidoCompleto: `
        <h3>Protección legal</h3>
        <p>El artículo 133 de la LFT prohíbe exigir certificados de no embarazo para el ingreso, permanencia o ascenso y despedir o presionar a renunciar por embarazo, cambio de estado civil o cuidado de hijos menores. La procedencia de una reclamación depende de los hechos y pruebas; no toda terminación durante el embarazo demuestra por sí sola discriminación.</p>
        <h3>Derechos de maternidad (artículo 170)</h3>
        <ul>
          <li>Descanso habitual de seis semanas antes y seis después del parto, con posibilidades de ajuste en los casos que establece la ley.</li>
          <li>Hasta seis meses de lactancia: dos reposos diarios de media hora o, si no es posible, reducción de una hora previa acuerdo.</li>
          <li>Regreso al puesto si no ha pasado más de un año del parto y cómputo de períodos pre y posnatales en la antigüedad.</li>
        </ul>
        <p>La ley también establece medidas de protección para trabajos que impliquen riesgo durante el embarazo.</p>
        <h3>Orientación y vías disponibles</h3>
        <p>La discriminación por embarazo se encuentra entre las excepciones a la conciliación previa del artículo 685 Ter. Busca orientación especializada cuanto antes para revisar plazos, posibles remedios y documentación. No compartas información médica sensible más allá de lo necesario.</p>
      `,
      articulosLFT: ["Art. 133", "Art. 170", "Art. 685 Ter"],
      complejidad: "Alta",
      tags: ["embarazo", "discriminación", "maternidad", "despido"]
    },
    {
      id: "11",
      editorialReview: SITUATION_REVIEWS["11"],
      titulo: "No me dieron incapacidad por enfermedad",
      descripcion: "Información sobre el certificado y el subsidio por incapacidad por enfermedad general.",
      contenidoCompleto: `
        <h3>Certificado y subsidio: no son lo mismo</h3>
        <p>Esta ficha explica la incapacidad por enfermedad general, es decir, no derivada del trabajo. El certificado médico del IMSS documenta el periodo de incapacidad. Tener un certificado no garantiza el pago del subsidio.</p>
        <p>La Ley Federal del Trabajo prevé la suspensión temporal de las obligaciones de trabajar y pagar salario durante la incapacidad por causas ajenas al trabajo (artículos 42, fracción II, y 43, fracción I). No establece como regla general que el patrón pague los primeros tres días.</p>

        <h3>¿Cuándo paga el subsidio el IMSS?</h3>
        <p>Si cumples los requisitos, el IMSS paga el 60% del último salario diario de cotización, a partir del cuarto día.</p>
        <p>Se requieren 4 semanas de cotización inmediatamente anteriores al inicio de la enfermedad o, para personas trabajadoras eventuales, 6 semanas en los 4 meses previos.</p>

        <h3>Los riesgos de trabajo se rigen por otras reglas</h3>
        <p>Si el IMSS reconoce un riesgo de trabajo que te incapacita, el subsidio es del 100% del salario de cotización al momento del riesgo, desde el primer día de incapacidad (artículo 58, fracción I, de la Ley del Seguro Social).</p>

        <h3>Fuentes y orientación</h3>
        <ul>
          <li><a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf">Ley Federal del Trabajo (artículos 42 y 43)</a></li>
          <li><a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LSS.pdf">Ley del Seguro Social (artículos 58 y 96 a 98)</a></li>
          <li><a href="https://www.imss.gob.mx/derechoH/pago-incapacidades">Pago de incapacidades (IMSS)</a></li>
        </ul>
      `,
      articulosLFT: ["Art. 42", "Art. 43"],
      tags: ["incapacidad", "enfermedad", "IMSS", "médico"]
    },
    {
      id: "12",
      editorialReview: SITUATION_REVIEWS["12"],
      titulo: "Trabajador subcontratado (outsourcing)",
      descripcion: "Problemas relacionados con la subcontratación laboral y derechos del trabajador.",
      contenidoCompleto: `
        <h3>Nueva regulación del outsourcing (2021)</h3>
        <p>La reforma de 2021 prohíbe la subcontratación de personal y establece nuevas reglas para la subcontratación de servicios especializados.</p>
        
        <h3>¿Qué está prohibido?</h3>
        <ul>
          <li>Subcontratación de personal: poner trabajadores propios a disposición de otra empresa</li>
          <li>Triangulación laboral para evadir responsabilidades</li>
          <li>Evasión de prestaciones y derechos</li>
        </ul>
        
        <h3>Servicios u obras especializados (Art. 13)</h3>
        <ul>
          <li><strong>Alcance:</strong> No deben formar parte del objeto social ni de la actividad económica preponderante de la beneficiaria</li>
          <li><strong>Registro:</strong> El contratista debe contar con el registro previsto por la ley</li>
          <li><strong>Revisión del caso:</strong> El nombre del servicio por sí solo no demuestra que cumpla los requisitos</li>
        </ul>
        <p>Los artículos 15-A a 15-D fueron derogados en 2021; no son el fundamento vigente de estos requisitos.</p>
        
        <h3>Responsabilidad y condiciones</h3>
        <p>Una empresa que contrata servicios especializados responde solidariamente en relación con las personas utilizadas en esa contratación si el contratista incumple obligaciones laborales (artículo 14). Las reglas de igualdad salarial del artículo 86 exigen condiciones comparables. Ni la contratación directa ni las diferencias salariales se declaran procedentes automáticamente.</p>
        <h3>Qué conviene revisar</h3>
        <p>Consulta el registro oficial de prestadoras de servicios especializados, conserva las comunicaciones y documentación laboral que tengas y consulta a la autoridad competente sobre la naturaleza de la relación, el cumplimiento del artículo 13 y la responsabilidad de las empresas. El registro no garantiza por sí solo que todos los requisitos se cumplan.</p>
        <p>Fuente: <a href="https://repse.stps.gob.mx/">Registro de Prestadoras de Servicios Especializados u Obras Especializadas (STPS)</a>.</p>
      `,
      articulosLFT: ["Art. 12", "Art. 13", "Art. 14", "Art. 15", "Art. 86"],
      complejidad: "Alta",
      tags: ["outsourcing", "subcontratación", "solidaria", "registro"]
    }
  ];

  const situacion = situacionesLaborales.find(s => s.id === id);
  const overtimeArticle = id === "2" ? findArticleDetail("art66") : undefined;

  if (!situacion) {
    return (
      <main className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/buscador" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4" />
            Volver al Buscador
          </Link>
          <Card>
            <CardContent className="p-8 text-center">
              <h1 className="text-xl font-semibold mb-2">Situación no encontrada</h1>
              <p className="text-muted-foreground">La situación laboral solicitada no existe.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  const getComplejidadColor = (complejidad: string) => {
    switch (complejidad) {
      case "Baja": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "Media": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "Alta": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-4">
        <Link 
          to="/buscador" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al Buscador
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Contenido Principal */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h1 className="text-2xl font-semibold leading-none tracking-tight">{situacion.titulo}</h1>
                    <CardDescription className="text-base">
                      {situacion.descripcion}
                    </CardDescription>
                  </div>
                  {situacion.complejidad && (
                    <Badge className={getComplejidadColor(situacion.complejidad)}>
                      {situacion.complejidad}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <SafeHtml
                  html={overtimeArticle
                    ? overtimeArticle.contenido + overtimeArticle.explicacion + situacion.contenidoCompleto
                    : situacion.contenidoCompleto}
                  className="prose prose-sm max-w-none dark:prose-invert"
                />
                {overtimeArticle?.sourceUrl && (
                  <a
                    href={overtimeArticle.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm text-primary underline"
                  >
                    Consultar decreto oficial (DOF)
                  </a>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Panel Lateral */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Información Legal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Scale className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Artículos LFT</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {situacion.articulosLFT.map(articulo => {
                        const detail = findArticleByReference(articulo);
                        return detail ? (
                          <Link key={articulo} to={`/biblioteca/${detail.id}`} className="text-xs underline">{articulo}</Link>
                        ) : (
                          <a key={articulo} href={OFFICIAL_LFT_URL} target="_blank" rel="noopener noreferrer" className="text-xs underline">{articulo} (fuente oficial)</a>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {situacion.complejidad && (
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Complejidad</p>
                      <p className="text-xs text-muted-foreground">{situacion.complejidad}</p>
                    </div>
                  </div>
                )}
                <p className="text-xs text-muted-foreground">Los enlaces sin resumen local abren el PDF completo de la LFT.</p>
                <a href={OFFICIAL_LFT_URL} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-primary underline">Consultar LFT oficial (texto completo)</a>
                <EditorialSources review={situacion.editorialReview} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Recomendadas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {hasProportionalEstimate(situacion.id) && (
                  <Button asChild className="w-full" size="lg">
                    <Link to="/calculadora">
                      <Scale className="h-4 w-4 mr-2" />
                      Estimar prestaciones proporcionales
                    </Link>
                  </Button>
                )}
                <Button asChild variant="outline" className="w-full" size="lg">
                  <Link to={overtimeArticle ? "/biblioteca/art66" : "/biblioteca"}>
                    <FileText className="h-4 w-4 mr-2" />
                    {overtimeArticle ? "Consultar artículo 66" : "Consultar Legislación"}
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <Link to="/directorio">
                    <Users className="h-4 w-4 mr-2" />
                    Buscar Abogado
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Alert>
              <Scale className="h-4 w-4" />
              <AlertDescription>
                Esta información es orientativa. Para casos específicos, consulte con un abogado laboralista.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SituacionDetalle;
