const images = import.meta.glob('../assets/pilates.webp', { eager: true, import: 'default' });
const pilatesImage = images['../assets/pilates.webp'];
const CHECKOUT_URL = ''; // Configurar enlace real antes de publicar.
const questions=[
['¿Cuál es tu objetivo principal?',['Fortalecer mi cuerpo','Mejorar mi movilidad','Trabajar mi postura','Crear una rutina de bienestar']],
['¿Has practicado pilates antes?',['Nunca','Alguna vez','De vez en cuando','Tengo experiencia']],
['¿Cuánto tiempo puedes dedicar al día?',['5 minutos','10 minutos','15 minutos','20 minutos o más']],
['¿Cuántos días por semana te gustaría practicar?',['2 días','3 días','4 días','5 días o más']],
['¿Qué zona te gustaría trabajar más?',['Abdomen y zona central','Piernas y glúteos','Espalda y hombros','Todo el cuerpo']],
['¿Qué te dificulta mantener una rutina?',['Falta de tiempo','No sé por dónde empezar','Me cuesta ser constante','Prefiero entrenar en casa']],
['¿Qué tipo de sesión prefieres?',['Suave y tranquila','Progresiva','Dinámica','Una combinación']],
['¿En qué momento te gustaría practicar?',['Por la mañana','Al mediodía','Por la tarde','Por la noche']],
['¿Cómo prefieres seguir una rutina?',['Pasos sencillos','Calendario semanal','Sesiones cortas guiadas','A mi propio ritmo']],
['¿Cuándo te gustaría empezar?',['Hoy','Mañana','Esta semana','Más adelante']]];
let step=-1, answers=[];
const app=document.getElementById('app');
const total=questions.length;
const photo=pilatesImage?'<img src="'+pilatesImage+'" alt="Mujer practicando pilates en casa" width="1400" height="1050">':'';
const selected=i=>questions[i][1][answers[i]];
function go(n){
  step=n;
  render();
  window.scrollTo(0,0);
  app.querySelector('h1,h2')?.focus({preventScroll:true});
}
function render(){
  if(step===-1){
    app.innerHTML=`<div class="tag">Sin máquinas · Desde casa</div>
      <h1 tabindex="-1">Descubre tu rutina ideal de pilates.</h1>
      <p>Responde ${total} preguntas sencillas y descubre una propuesta de rutina adaptada a tus objetivos, tu experiencia y tu tiempo.</p>
      ${photo}
      <button id="start">Empezar mi quiz →</button>
      <small>Cuestionario gratuito · ${total} preguntas · Sin registro</small>`;
    document.getElementById('start').onclick=()=>go(0);
    return;
  }
  if(step<total){
    const [q,options]=questions[step];
    const progress=Math.round((step+1)/total*100);
    app.innerHTML=`<div class="quiz-status"><div class="tag">Pregunta ${step+1} de ${total}</div><span>${progress}%</span></div>
      <div class="track" role="progressbar" aria-label="Progreso" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${step+1}"><div class="fill" style="width:${progress}%"></div></div>
      <h2 tabindex="-1" id="question">${q}</h2>
      <p>Selecciona una opción.</p>
      <div role="group" aria-labelledby="question">${options.map((o,i)=>`<button class="option" data-i="${i}" aria-pressed="${answers[step]===i}"><span class="option-marker" aria-hidden="true"></span><span>${o}</span></button>`).join('')}</div>
      <button id="next" ${answers[step]===undefined?'disabled':''}>${step===total-1?'Ver mi resultado':'Continuar'} →</button>
      <button class="back" id="back">← Volver</button>`;
    const next=document.getElementById('next');
    app.querySelectorAll('.option').forEach(b=>b.onclick=()=>{
      answers[step]=Number(b.dataset.i);
      app.querySelectorAll('.option').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      next.disabled=false;
    });
    next.onclick=()=>{if(answers[step]!==undefined)go(step+1);};
    document.getElementById('back').onclick=()=>go(step-1);
    return;
  }
  const profiles=['Fuerza y control','Movilidad y fluidez','Postura y equilibrio','Bienestar y constancia'];
  const suggestions=[
    'Reserva un espacio breve en tu agenda y deja preparada tu zona de práctica.',
    'Comienza con una sesión introductoria y familiarízate con cada movimiento.',
    'Elige días fijos y marca cada sesión completada en tu calendario.',
    'Prepara un rincón cómodo en casa donde puedas moverte con tranquilidad.'
  ];
  const formats=[
    'Divide cada sesión en pasos sencillos y fáciles de recordar.',
    'Organiza tus sesiones en un calendario semanal.',
    'Elige sesiones guiadas que se ajusten al tiempo disponible.',
    'Avanza a tu ritmo y adapta la duración de cada sesión a cómo te sientas.'
  ];
  const experience=['Introducción al pilates','Nivel inicial','Práctica ocasional','Con experiencia'];
  app.innerHTML=`<div class="tag">Tu resultado · ${total}/${total}</div>
    <div class="track"><div class="fill" style="width:100%"></div></div>
    <h1 tabindex="-1">¡Tu rutina está lista!</h1>
    <p>Según tus respuestas, este es el enfoque que mejor refleja tus preferencias.</p>
    <div class="card result-profile">
      <div class="tag">Tu perfil de pilates</div>
      <h2>${profiles[answers[0]]}</h2>
      <p>${experience[answers[1]]}</p>
      <div class="result-stats"><div><strong>${selected(2)}</strong><small>Por sesión</small></div><div><strong>${selected(3)}</strong><small>Por semana</small></div></div>
    </div>
    <div class="card">
      <h2>Tu rutina de referencia</h2>
      <p><strong>Objetivo:</strong> ${selected(0)}<br><strong>Zona de interés:</strong> ${selected(4)}<br><strong>Tipo de sesión:</strong> ${selected(6)}<br><strong>Momento:</strong> ${selected(7)}<br><strong>Inicio previsto:</strong> ${selected(9)}</p>
      <small>Resumen de tus preferencias, no una evaluación médica.</small>
    </div>
    ${photo}
    <h2>Cómo incorporar el pilates a tu día</h2>
    <p>${suggestions[answers[5]]} ${formats[answers[8]]}</p>
    <h2>Pilates en Casa, sin equipamiento</h2>
    <p>Una forma sencilla de empezar a practicar movimiento consciente desde la comodidad de tu hogar.</p>
    <ul><li>Ejercicios con el peso corporal</li><li>Enfoque en control, respiración y movilidad</li><li>Práctica a tu propio ritmo</li></ul>
    <div class="card"><h2>Da el primer paso</h2>${CHECKOUT_URL?'<a class="cta" id="buy">Quiero empezar ahora →</a>':'<button disabled>Quiero empezar ahora →</button><small>Inscripción próximamente.</small>'}</div>
    <details><summary>¿Necesito equipos?</summary><p>No necesitas máquinas. Utiliza una superficie estable y cómoda.</p></details>
    <details><summary>¿Puedo empezar desde cero?</summary><p>Empieza con movimientos suaves y adaptados a tu experiencia. Si tienes dolor o una lesión, consulta a un profesional antes de practicar.</p></details>
    <button class="back" id="review">← Revisar mis respuestas</button>
    <button class="back" id="restart">Repetir cuestionario</button>`;
  if(CHECKOUT_URL)document.getElementById('buy').href=CHECKOUT_URL;
  document.getElementById('review').onclick=()=>go(total-1);
  document.getElementById('restart').onclick=()=>{answers=[];go(-1);};
}
render();
