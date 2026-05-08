/* ===== NAVEGACIÓN ENTRE PANTALLAS ===== */
function mostrarScreen(id) {
  document.querySelectorAll('.screen').forEach(function(s) {
    s.classList.add('hidden');
  });
  document.getElementById(id).classList.remove('hidden');
}

/* ===== 2) TRAP DE GOKU ===== */
function soyGoku() {
  mostrarScreen('screen-goku');
}

function volverIdentificacion() {
  mostrarScreen('screen-identificacion');
}

/* ===== 3) VERIFICACIÓN ===== */
function soySanti() {
  mostrarScreen('screen-verificacion');
  var mensajes = [
    'Analizando identidad...',
    'Verificando 22 años de amistad...',
    'Confirmando fanatismo por Boca...',
    'Revisando historial de karaoke...',
    'Detectando mudanza a La Rioja...',
    'Sujeto confirmado: Santi.'
  ];

  var contenedor = document.getElementById('verif-mensajes');
  contenedor.innerHTML = '';
  document.getElementById('btn-continuar-rap').classList.add('hidden');

  var i = 0;
  var intervalo = setInterval(function() {
    var p = document.createElement('p');
    p.className = 'verif-mensaje';
    if (i === mensajes.length - 1) {
      p.classList.add('destacado');
    }
    p.textContent = mensajes[i];
    contenedor.appendChild(p);
    i++;

    if (i >= mensajes.length) {
      clearInterval(intervalo);
      document.getElementById('btn-continuar-rap').classList.remove('hidden');
    }
  }, 700);
}

/* ===== 4) RAP / KARAOKE ===== */
var audioRap = null;

function iniciarRap() {
  var btn = document.getElementById('btn-iniciar-rap');
  btn.classList.add('hidden');

  var letra = document.getElementById('rap-letra');
  letra.classList.remove('hidden');

  // Resetear líneas
  document.querySelectorAll('.rap-linea').forEach(function(l) {
    l.className = 'rap-linea';
  });

  // Intentar reproducir audio
  try {
    audioRap = new Audio('audio/Audio de Jesus Funes (1).oga');
    audioRap.preload = 'auto';
    audioRap.play().catch(function() {
      mostrarErrorAudio();
    });
  } catch (e) {
    mostrarErrorAudio();
  }

  // Sincronizar letra con setTimeout (estimado para ~12 segundos de base)
  var tiempos = [
    { id: 'linea1', t: 500 },
    { id: 'linea2', t: 3500 },
    { id: 'linea3', t: 6500 },
    { id: 'linea4', t: 9500 }
  ];

  tiempos.forEach(function(item) {
    setTimeout(function() {
      var el = document.getElementById(item.id);
      if (el) {
        el.classList.add('activa');
        var idx = tiempos.indexOf(item);
        if (idx > 0) {
          var prev = document.getElementById(tiempos[idx - 1].id);
          if (prev) {
            prev.classList.remove('activa');
            prev.classList.add('completada');
          }
        }
      }
    }, item.t);
  });

  // Finalizar karaoke
  setTimeout(function() {
    var ultima = document.getElementById('linea4');
    if (ultima) {
      ultima.classList.remove('activa');
      ultima.classList.add('completada');
    }
    document.getElementById('rap-duracion').classList.remove('hidden');
    document.getElementById('btn-entrar-saga').classList.remove('hidden');
  }, 12000);
}

function mostrarErrorAudio() {
  var el = document.getElementById('rap-error-audio');
  el.textContent = '\u26A0 Archivo de audio no encontrado. Igual marcamos la letra, porque esto es Boca.';
  el.classList.remove('hidden');
}

/* ===== 5) ENTRAR A LA SAGA ===== */
function irARap() { mostrarScreen("screen-rap"); }

function entrarSaga() {
  mostrarScreen('screen-principal');
}

/* ===== 6) SCROLL A SECCIÓN ===== */
function scrollA(id) {
  var el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ===== 7) MODO CHAYANNE ===== */
function modoChayanne() {
  window.open('http://www.youtube.com/watch?v=KYZlT2iYRh8', '_blank');
}

/* ===== 8) BOTONES GRACIOSOS ===== */
function medirAbandono() {
  document.getElementById('resultado-abandono').innerHTML =
    'Nivel de abandono: 98%<br>' +
    'Nivel de amistad: 100%<br>' +
    'Nivel de perd\u00f3n: depende si trae algo cuando vuelva.';
}

function invocarSanti() {
  document.getElementById('resultado-invocar').textContent =
    'Error 404: Santi no encontrado. \u00DAltima ubicaci\u00F3n conocida: La Rioja.';
}

function modoBoca() {
  document.getElementById('resultado-boca').textContent =
    'Esto es Boca, Santi. Ac\u00E1 no se abandona ni en el minuto 90.';
}

/* ===== 9) FIXTURE: PRONÓSTICOS CON localStorage ===== */
document.addEventListener('DOMContentLoaded', function() {
  var selects = document.querySelectorAll('.pronostico-select');
  selects.forEach(function(sel) {
    var fecha = sel.getAttribute('data-fecha');
    var guardado = localStorage.getItem('pronostico_' + fecha);
    if (guardado) {
      sel.value = guardado;
    }
    sel.addEventListener('change', function() {
      localStorage.setItem('pronostico_' + fecha, sel.value);
    });
  });
});

/* ===== 10) VER ANÁLISIS FINAL ===== */
function verAnalisis() {
  var el = document.getElementById('analisis-resultado');
  el.classList.toggle('hidden');
}
