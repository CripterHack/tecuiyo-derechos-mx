import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search, BookOpen, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import { matchesSearch } from "@/utils/searchText";

const GlosarioLegal = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<string | null>(null);

  const terminos = [
    {
      termino: "Aguinaldo",
      categoria: "Prestaciones",
      definicion: "Prestación anual de al menos 15 días de salario que debe pagarse antes del 20 de diciembre de cada año.",
      articulo: "Artículo 87 LFT",
      ejemplo: "Ejemplo hipotético: un año completo, salario diario fijo de $300 y prestación mínima corresponden a $4,500 antes de deducciones."
    },
    {
      termino: "Antigüedad",
      categoria: "Relación Laboral",
      definicion: "Tiempo transcurrido desde el inicio de la relación de trabajo, base para el cálculo de diversas prestaciones.",
      articulo: "Artículo 158 LFT",
      ejemplo: "Al completar 5 años de antigüedad corresponden al menos 20 días laborables de vacaciones."
    },
    {
      termino: "Capacitación",
      categoria: "Derechos",
      definicion: "Derecho del trabajador a recibir formación para el desempeño de sus funciones y desarrollo profesional.",
      articulo: "Artículo 153-A LFT",
      ejemplo: "La capacitación se organiza conforme a los planes aplicables y las condiciones del trabajo."
    },
    {
      termino: "Contrato Colectivo",
      categoria: "Sindical",
      definicion: "Convenio celebrado entre uno o varios sindicatos de trabajadores y uno o varios patrones.",
      articulo: "Artículo 386 LFT",
      ejemplo: "El sindicato negocia mejores condiciones salariales a través del contrato colectivo."
    },
    {
      termino: "Despido",
      categoria: "Terminación",
      definicion: "Acto unilateral del patrón por el que da por terminada la relación de trabajo.",
      articulo: "Artículo 47 LFT",
      ejemplo: "El artículo 47 enumera causas de rescisión imputables al trabajador; el artículo 48 regula opciones ante despido injustificado."
    },
    {
      termino: "Finiquito",
      categoria: "Terminación",
      definicion: "Pago de salarios y prestaciones pendientes al terminar la relación laboral. El documento de finiquito desglosa esos conceptos; no sustituye el pago.",
      articulo: "Artículos 33, 79, 80 y 87 LFT",
      ejemplo: "Por ejemplo, revisa salarios devengados, vacaciones, aguinaldo proporcional y prima vacacional pendientes; el artículo 33 regula la renuncia de derechos y los convenios."
    },
    {
      termino: "Horas Extras",
      categoria: "Jornada",
      definicion: "Tiempo extraordinario sujeto a umbrales semanales según el año: 9 horas en 2026 y 2027, 10 en 2028, 11 en 2029 y 12 en 2030. El pago dentro del umbral es doble y el exceso regulado es triple.",
      articulo: "Artículos 66 y 68 LFT y transitorios del decreto de 2026",
      ejemplo: "La remuneración depende del total semanal y los límites aplicables; consulta la guía de horas extra."
    },
    {
      termino: "Incapacidad",
      categoria: "Seguridad Social",
      definicion: "Imposibilidad temporal o permanente para trabajar debido a enfermedad o accidente.",
      articulo: "Artículos 58 y 96 a 98 LSS",
      ejemplo: "Para una incapacidad temporal por riesgo de trabajo reconocido, el subsidio del IMSS equivale al 100% del salario de cotización al ocurrir el riesgo. Por enfermedad general, el subsidio es del 60% desde el cuarto día si se cumplen los requisitos."
    },
    {
      termino: "Indemnización",
      categoria: "Terminación",
      definicion: "Compensación que puede corresponder al terminar la relación laboral; sus conceptos y monto dependen del supuesto legal aplicable.",
      articulo: "Artículos 48 a 50 LFT",
      ejemplo: "Los 20 días por año no se suman automáticamente en todo despido. Solicita asesoría para identificar las indemnizaciones que procedan."
    },
    {
      termino: "Jornada de Trabajo",
      categoria: "Jornada",
      definicion: "Tiempo durante el cual el trabajador está a disposición del patrón para prestar su trabajo.",
      articulo: "Artículos 58 a 61 LFT y decreto de jornada 2026",
      ejemplo: "Los máximos diarios son 8 horas diurnas, 7 nocturnas y 7.5 mixtas; los máximos semanales cambian gradualmente de 2026 a 2030."
    },
    {
      termino: "Liquidación",
      categoria: "Terminación",
      definicion: "Pago total de prestaciones al trabajador por terminación de la relación laboral.",
      articulo: "Artículos 50 y 162 LFT",
      ejemplo: "Al terminar la relación deben revisarse las prestaciones pendientes y las indemnizaciones o prima de antigüedad que procedan según el caso."
    },
    {
      termino: "Maternidad",
      categoria: "Protección Especial",
      definicion: "Protección especial que la ley otorga a las trabajadoras durante el embarazo, parto y lactancia.",
      articulo: "Artículo 170 LFT",
      ejemplo: "La regla general es seis semanas antes y seis después del parto; el artículo 170 contempla posibles ajustes y prórrogas."
    },
    {
      termino: "Participación de Utilidades",
      categoria: "Prestaciones",
      definicion: "Derecho de los trabajadores a recibir parte de las ganancias anuales de la empresa.",
      articulo: "Artículos 117 a 131 LFT",
      ejemplo: "En 2026, se distribuye un 10% de la renta gravable entre las personas con derecho al reparto, no a cada individuo. El artículo 127 contempla excepciones y límites; el tope general individual es el monto más favorable entre tres meses de salario y el promedio de los últimos tres años de PTU recibida."
    },
    {
      termino: "Prima de Antigüedad",
      categoria: "Prestaciones",
      definicion: "Para trabajadores de planta: 12 días por año de servicio, con base salarial limitada por los artículos 485 y 486; en renuncia voluntaria exige al menos 15 años, en despido no.",
      articulo: "Artículo 162 LFT",
      ejemplo: "Un trabajador de planta despedido con 10 años de servicio puede reclamar 120 días con la base salarial aplicable; una renuncia voluntaria con esa antigüedad no cumple el requisito de 15 años."
    },
    {
      termino: "Prima Vacacional",
      categoria: "Prestaciones",
      definicion: "Prestación equivalente a por lo menos el 25% del salario correspondiente al período de vacaciones.",
      articulo: "Artículo 80 LFT",
      ejemplo: "Ejemplo hipotético: salario de vacaciones de $3,000 implica una prima mínima de $750."
    },
    {
      termino: "Rescisión",
      categoria: "Terminación",
      definicion: "Terminación de la relación de trabajo por causa justificada, sin responsabilidad para quien la invoca.",
      articulo: "Artículos 47 y 51 LFT",
      ejemplo: "El artículo 47 contempla más de tres faltas injustificadas en 30 días sin permiso, con requisitos propios. La rescisión debe revisarse conforme a sus condiciones legales."
    },
    {
      termino: "Riesgo de Trabajo",
      categoria: "Seguridad Social",
      definicion: "Accidentes y enfermedades a que están expuestos los trabajadores en ejercicio o con motivo del trabajo.",
      articulo: "Artículo 473 LFT",
      ejemplo: "Ante un probable accidente laboral, busca atención médica y consulta el trámite de calificación del IMSS (ST-7); no presupongas un plazo universal ni una calificación automática."
    },
    {
      termino: "Salario",
      categoria: "Remuneración",
      definicion: "Retribución que debe pagar el patrón al trabajador por su trabajo.",
      articulo: "Artículo 82 LFT",
      ejemplo: "El salario debe pagarse en moneda de curso legal y puede ser por unidad de tiempo, obra o comisión."
    },
    {
      termino: "Sindicato",
      categoria: "Sindical",
      definicion: "Asociación de trabajadores o patrones constituida para el estudio, mejoramiento y defensa de sus respectivos intereses.",
      articulo: "Artículos 356 y 364 LFT",
      ejemplo: "El artículo 364 establece al menos 20 trabajadores o tres empleadores, y una regla específica para miembros separados en los 60 días previos cuando exista controversia sobre la constitución."
    },
    {
      termino: "Subcontratación",
      categoria: "Relación Laboral",
      definicion: "La subcontratación de personal está prohibida. Los servicios u obras especializados tienen requisitos específicos, entre ellos el registro correspondiente.",
      articulo: "Artículos 12 a 15 LFT",
      ejemplo: "Los servicios especializados no deben formar parte del objeto social ni de la actividad económica preponderante de la beneficiaria, y el contratista debe contar con el registro previsto por la ley."
    },
    {
      termino: "Terminación",
      categoria: "Terminación",
      definicion: "Fin de la relación de trabajo por mutuo consentimiento o causas ajenas a la voluntad de las partes.",
      articulo: "Artículos 33 y 53 LFT",
      ejemplo: "El mutuo consentimiento es una causa de terminación del artículo 53; deben considerarse derechos devengados y requisitos de los convenios, sin asumir un monto ni renuncia válidos."
    },
    {
      termino: "Vacaciones",
      categoria: "Prestaciones",
      definicion: "Derecho del trabajador a un período de descanso anual con goce de sueldo.",
      articulo: "Artículo 76 LFT",
      ejemplo: "Al completar el primer año corresponden al menos 12 días laborables de vacaciones."
    }
  ];

  const filteredTerminos = terminos.filter(termino =>
    (category === null || termino.categoria === category) &&
    matchesSearch(searchTerm, [termino.termino, termino.definicion, termino.categoria, termino.articulo])
  );

  const categorias = [...new Set(terminos.map(t => t.categoria))];

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <header className="bg-background/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button asChild variant="ghost" size="sm" className="gap-2">
            <Link to="/"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Volver al inicio</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Glosario Legal
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Definiciones claras y precisas de los términos más importantes 
            del derecho laboral mexicano con ejemplos prácticos.
          </p>
        </div>

        <p className="mb-6 text-sm text-center text-muted-foreground">Fuentes oficiales para contrastar los términos: <a className="underline" href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf">LFT</a>, <a className="underline" href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LSS.pdf">LSS</a>, <a className="underline" href="https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537">decreto de jornada 2026</a> y <a className="underline" href="https://www.imss.gob.mx/tramites/imss03008">calificación de riesgo de trabajo</a>, así como <a className="underline" href="https://www.sat.gob.mx/minisitio/RepartodeUtilidades/personas.html">reparto de utilidades 2026 (SAT)</a>. Información educativa, no asesoría individual.</p>

        {/* Search and Stats */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input ref={searchInputRef}
              type="search" aria-label="Buscar término legal" placeholder="Buscar término legal..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Scale className="h-4 w-4" />
              <span className="text-sm" role="status">
                {filteredTerminos.length} de {terminos.length} términos
              </span>
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center mb-8" role="group" aria-label="Filtrar términos por categoría">
            <Button variant={category === null ? "default" : "outline"} size="sm" aria-pressed={category === null} onClick={() => setCategory(null)}>Todas las categorías</Button>
            {categorias.map((categoria) => (
              <Button key={categoria} variant={category === categoria ? "default" : "outline"} size="sm" aria-pressed={category === categoria} onClick={() => setCategory(categoria)}>{categoria}</Button>
            ))}
          </div>
        </div>

        {/* Terms Grid */}
        <div className="grid gap-6">
          {filteredTerminos.map((termino) => (
            <Card key={termino.termino} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-primary">{termino.termino}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {termino.categoria}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{termino.articulo}</span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Definición */}
                  <div>
                    <h4 className="font-semibold mb-2">Definición:</h4>
                    <p className="text-muted-foreground">{termino.definicion}</p>
                  </div>

                  {/* Ejemplo */}
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                      Ejemplo Práctico:
                    </h4>
                    <p className="text-blue-700 dark:text-blue-400 text-sm">{termino.ejemplo}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTerminos.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No se encontraron términos</h3>
            <p className="text-muted-foreground">
              Intenta con una búsqueda diferente o revisa la categoría seleccionada.
            </p>
            <Button variant="outline" onClick={() => { setSearchTerm(""); setCategory(null); searchInputRef.current?.focus(); }}>Restablecer búsqueda y categoría</Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="p-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">¿No Encuentras un Término?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Utiliza nuestras otras herramientas para resolver dudas específicas 
              sobre tu situación laboral o consulta nuestra biblioteca legal.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg"><Link to="/biblioteca">Biblioteca Legal</Link></Button>
              <Button asChild variant="outline" size="lg"><Link to="/buscador">Buscador de Situaciones</Link></Button>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default GlosarioLegal;
