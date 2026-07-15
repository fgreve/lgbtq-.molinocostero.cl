export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="mb-12">
        <p className="text-sm text-primary uppercase tracking-wide mb-4 font-semibold">Ecosistema Molino Costero</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6 leading-tight">
          Cannabis y Comunidad LGBTQ+
        </h1>
        <p className="text-lg text-text-primary/80 leading-relaxed">
          Este segmento poblacional enfrenta consideraciones especificas al usar cannabis medicinal, ya sea por edad, fisiologia, contexto legal o social. Aqui documentamos la evidencia disponible, las precauciones documentadas en la literatura y las mejores practicas de acompanamiento medico. Contenido dirigido a los propios pacientes, cuidadores y profesionales que los atienden.
        </p>
      </section>

      <section className="mb-12">
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-6">
          <p className="text-sm font-semibold text-text-primary mb-3">En resumen:</p>
          <ul className="text-sm text-text-primary/80 space-y-2 list-disc pl-5">
            <li>Consideraciones farmacocineticas especificas del grupo (metabolismo, volumen de distribucion).</li>
            <li>Evidencia clinica limitada requiere precaucion adicional.</li>
            <li>Supervision medica especializada obligatoria.</li>
            <li>Titulacion mas conservadora (dosis iniciales mas bajas).</li>
            <li>Monitorear efectos adversos con mayor frecuencia.</li>
            <li>Documentar respuesta clinica para adecuar tratamiento.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-4">
          &iquest;Que encontraras en este portal?
        </h2>
        <p className="text-base text-text-primary/80 leading-relaxed mb-4">
          Guias basadas en evidencia, respuestas concretas a preguntas frecuentes y consideraciones practicas
          adaptadas al contexto chileno y latinoamericano. Actualizamos el contenido regularmente con la mejor
          informacion disponible.
        </p>
        <p className="text-base text-text-primary/80 leading-relaxed">
          Este portal es parte del ecosistema de <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Molino Costero</a>, asociacion de cultivo colectivo con estandares GPP y trazabilidad seed-to-patient.
        </p>
      </section>

      <footer className="border-t border-primary/10 pt-8 mt-16 text-sm text-text-primary/60">
        <p>Contenido revisado por el Comite Editorial Molino Costero &middot; Ultima actualizacion: 2026-07-14</p>
        <p className="mt-2">
          <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">molinocostero.cl</a>
           &middot; 
          <a href="/faq" className="underline hover:text-primary">FAQ</a>
           &middot; 
          <a href="/sobre-nosotros" className="underline hover:text-primary">Sobre nosotros</a>
        </p>
      </footer>
    </main>
  );
}
