const PREGUNTAS = [
  {
    pregunta: '¿De qué depende el precio?',
    respuesta: 'De la fecha, el destino, el punto de salida, el número de pasajeros, los horarios y el itinerario. Con esos datos revisamos disponibilidad y te enviamos una cotización formal.',
  },
  {
    pregunta: '¿Qué incluye el servicio?',
    respuesta: 'Unidad turística, operador, combustible, casetas, seguro de viajero y los movimientos locales que se indiquen en tu cotización.',
  },
  {
    pregunta: '¿Cómo aparto mi viaje?',
    respuesta: 'Con un anticipo del 10% del costo total. Mientras no se realice, la unidad queda sujeta a disponibilidad.',
  },
  {
    pregunta: '¿Cuándo se paga el resto?',
    respuesta: 'El saldo se liquida antes de la salida del viaje.',
  },
  {
    pregunta: '¿Puedo cambiar la ruta o el itinerario?',
    respuesta: 'Sí. La cotización cubre solo la ruta, fechas, horarios y destinos acordados, así que los cambios, paradas no especificadas, movimientos adicionales o esperas extraordinarias se cotizan por separado.',
  },
];

function PreguntasFrecuentes() {
  return (
    <section className="bloque preguntas">
      <h2>Preguntas Frecuentes</h2>
      {PREGUNTAS.map(({ pregunta, respuesta }) => (
        <details key={pregunta}>
          <summary>{pregunta}</summary>
          <p>{respuesta}</p>
        </details>
      ))}
    </section>
  );
}

export default PreguntasFrecuentes;
