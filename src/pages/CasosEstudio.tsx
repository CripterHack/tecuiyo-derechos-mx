import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, User, Scale, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const CasosEstudio = () => {
  const casos = [
    {
      "id": 1,
      "titulo": "Despido sin causa acreditada",
      "categoria": "Despido",
      "duracion": "15 min lectura",
      "nivel": "Intermedio",
      "resumen": "Una persona pierde su empleo después de varios años de servicio y desea conocer qué elementos son relevantes para revisar su separación.",
      "puntosClave": [
        "Motivo y aviso de rescisión",
        "Pruebas de relación y separación",
        "Prestaciones pendientes y base salarial",
        "Autoridad y vía aplicables"
      ],
      "resultado": "La solución depende de los hechos, documentos y resolución que corresponda; no se presume un monto ni una sentencia.",
      "leccion": "Conservar documentos y acudir a orientación competente."
    },
    {
      "id": 2,
      "titulo": "Accidente laboral en construcción",
      "categoria": "Riesgos de Trabajo",
      "duracion": "12 min lectura",
      "nivel": "Avanzado",
      "resumen": "Una persona sufre una lesión durante su jornada y necesita comprender qué información debe presentar.",
      "puntosClave": [
        "Circunstancias del accidente",
        "Atención médica y documentación",
        "Valoración del riesgo de trabajo",
        "Institución competente"
      ],
      "resultado": "No se presupone grado de incapacidad ni indemnización; se requiere valoración individual.",
      "leccion": "Registrar hechos y solicitar orientación médica y laboral."
    },
    {
      "id": 3,
      "titulo": "Discriminación por embarazo",
      "categoria": "Discriminación",
      "duracion": "10 min lectura",
      "nivel": "Básico",
      "resumen": "Una persona reporta que fue separada de su empleo después de informar su embarazo.",
      "puntosClave": [
        "Cronología de los hechos",
        "Comunicaciones y documentos",
        "Protección contra discriminación",
        "Orientación sobre opciones"
      ],
      "resultado": "La conclusión y los remedios dependen de las pruebas y de la autoridad competente.",
      "leccion": "No asumir que toda separación tiene idénticas consecuencias."
    },
    {
      "id": 4,
      "titulo": "Horas extra no pagadas",
      "categoria": "Jornada Laboral",
      "duracion": "8 min lectura",
      "nivel": "Básico",
      "resumen": "Un grupo de personas identifica diferencias entre su jornada efectiva y sus recibos.",
      "puntosClave": [
        "Registro de asistencia",
        "Año y umbral semanal aplicable",
        "Salario y remuneración extraordinaria",
        "Plazos y orientación"
      ],
      "resultado": "El monto depende de las horas acreditadas, salario y reglas aplicables; no hay pago predeterminado.",
      "leccion": "Consultar la guía de horas extra y las fuentes oficiales."
    },
    {
      "id": 5,
      "titulo": "Acoso y hostigamiento en el trabajo",
      "categoria": "Acoso Laboral",
      "duracion": "14 min lectura",
      "nivel": "Intermedio",
      "resumen": "Una persona describe conductas reiteradas que afectan su entorno de trabajo.",
      "puntosClave": [
        "Descripción concreta de conductas",
        "Documentación disponible",
        "Canales de apoyo",
        "Evaluación jurídica individual"
      ],
      "resultado": "No se afirma responsabilidad ni reparación sin investigar el caso concreto.",
      "leccion": "Priorizar la seguridad y consultar a una persona competente."
    },
    {
      "id": 6,
      "titulo": "Subcontratación de servicios especializados",
      "categoria": "Subcontratación",
      "duracion": "16 min lectura",
      "nivel": "Avanzado",
      "resumen": "Una empresa utiliza servicios de otra organización y surge una duda sobre su relación laboral.",
      "puntosClave": [
        "Objeto social y actividad económica",
        "Naturaleza del servicio",
        "Documentos y relación efectiva",
        "Reforma y requisitos aplicables"
      ],
      "resultado": "La calificación depende de los elementos y requisitos del caso; no se garantiza reconocimiento ni pago.",
      "leccion": "Consultar los artículos 12 a 15 de la LFT y orientación competente."
    },
    {
      "id": 7,
      "titulo": "Solicitud de liquidación y acusación de extorsión",
      "categoria": "Despido Injustificado",
      "duracion": "11 min lectura",
      "nivel": "Intermedio",
      "resumen": "Una persona solicita por correo prestaciones pendientes y la empresa responde con una acusación.",
      "puntosClave": [
        "Contenido y contexto de comunicaciones",
        "Aviso de rescisión y documentos",
        "Evaluación de hechos y pruebas",
        "Orientación laboral y, si corresponde, penal"
      ],
      "resultado": "No se presume un delito, despido injustificado ni indemnización; ambas materias requieren valoración competente.",
      "leccion": "Conservar comunicaciones y evitar conclusiones sobre el resultado."
    },
    {
      "id": 8,
      "titulo": "Denuncia penal y conflicto laboral",
      "categoria": "Despido Injustificado",
      "duracion": "9 min lectura",
      "nivel": "Intermedio",
      "resumen": "Una denuncia y un conflicto por separación laboral se presentan de forma simultánea.",
      "puntosClave": [
        "Hechos y documentos de cada procedimiento",
        "Motivo de separación",
        "Autoridades competentes",
        "Asesoría en ambas materias"
      ],
      "resultado": "Un procedimiento no acredita automáticamente las conclusiones del otro. No se anticipan resoluciones.",
      "leccion": "Solicitar evaluación individual antes de actuar."
    },
    {
      "id": 9,
      "titulo": "Recordatorios de pago y alegación de acoso",
      "categoria": "Despido Injustificado",
      "duracion": "8 min lectura",
      "nivel": "Básico",
      "resumen": "Una persona envía recordatorios de pago y recibe una queja de la empresa por sus mensajes.",
      "puntosClave": [
        "Contenido, frecuencia y contexto",
        "Registro de comunicaciones",
        "Motivo y aviso de separación",
        "Orientación competente"
      ],
      "resultado": "No se determina la existencia o inexistencia de acoso, delito o despido injustificado a partir del ejemplo.",
      "leccion": "La valoración depende de los hechos y la normativa aplicable."
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <header className="bg-background/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button asChild variant="ghost" size="sm" className="gap-2">
              <Link to="/"><ArrowLeft className="h-4 w-4" />
              Volver al inicio</Link>
            </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Scale className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Escenarios educativos
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Escenarios educativos del derecho laboral mexicano, sin expedientes verificables publicados.
            Los escenarios son ficticios. No representan expedientes, sentencias, beneficiarios ni resultados obtenidos por Tecuiyo.
          </p>
        </div>

        <p className="mb-8 text-center text-sm text-muted-foreground">Consulta la <a href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf" className="underline text-primary" target="_blank" rel="noopener noreferrer">Ley Federal del Trabajo oficial</a>. Los ejemplos no sustituyen la asesoría individual.</p>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold">{casos.length}</div>
              <div className="text-sm text-muted-foreground">Escenarios educativos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Scale className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-lg font-bold">Orientativos</div>
              <div className="text-sm text-muted-foreground">Sin garantía de resultado</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <User className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-lg font-bold">Acceso gratuito</div>
              <div className="text-sm text-muted-foreground">Para aprender y contrastar fuentes</div>
            </CardContent>
          </Card>
        </div>

        {/* Cases Grid */}
        <div className="grid gap-8">
          {casos.map((caso) => (
            <Card key={caso.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{caso.titulo}</CardTitle>
                    <CardDescription className="text-base">{caso.resumen}</CardDescription>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Badge variant="outline">{caso.categoria}</Badge>
                    <Badge variant="secondary">{caso.nivel}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {caso.duracion}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Puntos Clave */}
                  <div>
                    <h4 className="font-semibold mb-3">Elementos que conviene revisar:</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {caso.puntosClave.map((punto, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {punto}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Resultado */}
                  <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                    <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                      Aspectos que requieren valoración:
                    </h4>
                    <p className="text-green-700 dark:text-green-400 text-sm">{caso.resultado}</p>
                  </div>

                  {/* Lección */}
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                      Orientación educativa:
                    </h4>
                    <p className="text-blue-700 dark:text-blue-400 text-sm">{caso.leccion}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="p-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">¿Tienes un Caso Similar?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Si tu situación laboral se parece a alguno de estos casos, 
              utiliza nuestras herramientas para conocer tus derechos y opciones legales.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
              <Link to="/buscador">Buscar mi Situación</Link>
            </Button>
              <Button asChild variant="outline" size="lg">
              <Link to="/calculadora">Estimar prestaciones proporcionales</Link>
            </Button>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default CasosEstudio;
