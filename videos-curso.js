(() => {
  'use strict';

  /**
   * Configuración de videoclases para Iniciación a la Inteligencia Artificial (RM-IA-12).
   * Admite vídeo local optimizado (`assets/video/*.mp4` + `subtitulos: 'assets/video/*.vtt'`),
   * Bunny Stream (`https://iframe.mediadelivery.net/embed/...`) o Vimeo (`https://player.vimeo.com/video/...`).
   * Mientras `url` esté vacío (''), la unidad no muestra ningún reproductor roto.
   * Para previsualizar el diseño antes de publicar cada unidad, añade `?preview_video=1` a la URL.
   */
  const VIDEOS = {
    INTRO: {
      url: 'assets/video/00-bienvenida.mp4?v=el1',
      subtitulos: 'assets/video/00-bienvenida.vtt?v=el1',
      poster: 'assets/video/00-bienvenida-poster.jpg',
      titulo: 'Bienvenida al curso: cómo aprender IA paso a paso y con criterio',
      duracion: '1 min 22 s',
      resumen: 'Presentación del itinerario de 10 unidades, enfoque práctico sin tecnicismos y reglas básicas de verificación y privacidad.',
      capitulos: [
        '00:00 · Bienvenida al curso',
        '00:18 · Recorrido por las 10 unidades',
        '00:46 · Criterio humano y privacidad',
        '01:04 · Metodología y cómo empezar'
      ]
    },
    U01: {
      url: 'assets/video/u01.mp4?v=el1',
      subtitulos: 'assets/video/u01.vtt?v=el1',
      poster: 'assets/video/u01-poster.jpg',
      titulo: 'Qué es la inteligencia artificial y dónde la usamos hoy',
      duracion: '2 min 20 s',
      resumen: 'Analizamos 5 casos cotidianos, detectamos una salida inventada y aplicamos los 3 criterios: objetivo claro, revisión humana y privacidad.',
      capitulos: [
        '00:00 · Bienvenida y uso cotidiano',
        '00:29 · Reglas, patrones e IA generativa',
        '00:51 · Esquema y demostración',
        '01:55 · Reglas de oro y práctica'
      ]
    },
    U02: {
      url: 'assets/video/u02.mp4?v=el1',
      subtitulos: 'assets/video/u02.vtt?v=el1',
      poster: 'assets/video/u02-poster.jpg',
      titulo: 'Primeros pasos con asistentes conversacionales',
      duracion: '2 min 04 s',
      resumen: 'Recorremos una sesión completa desde cero y aplicamos 4 comprobaciones rápidas para detectar respuestas imprecisas o inventadas.',
      capitulos: [
        '00:00 · Superar la pantalla inicial',
        '00:21 · Interfaz, hilos y privacidad',
        '00:46 · Esquema y consulta clara',
        '01:25 · Detectar errores y cierre'
      ]
    },
    U03: {
      url: 'assets/video/u03.mp4?v=el1',
      subtitulos: 'assets/video/u03.vtt?v=el1',
      poster: 'assets/video/u03-poster.jpg',
      titulo: 'Cómo pedir bien: iniciación a las instrucciones claras',
      duracion: '2 min 01 s',
      resumen: 'Partimos de una petición normalita y en solo dos turnos de ajuste la dejamos lista como plantilla reutilizable.',
      capitulos: [
        '00:00 · Adiós al mito del prompt mágico',
        '00:26 · Las 4 piezas de una petición',
        '00:47 · Esquema y mejora en dos turnos',
        '01:28 · Tu plantilla y práctica'
      ]
    },
    U04: {
      url: 'assets/video/u04.mp4?v=el1',
      subtitulos: 'assets/video/u04.vtt?v=el1',
      poster: 'assets/video/u04-poster.jpg',
      titulo: 'Redacción, resumen y comunicación cotidiana con IA',
      duracion: '1 min 52 s',
      resumen: 'Transformamos una circular administrativa ficticia en un resumen fiable y un aviso claro para vecinos sin datos personales.',
      capitulos: [
        '00:00 · Ahorrar tiempo al leer y redactar',
        '00:21 · Resúmenes y adaptación de tono',
        '00:50 · Esquema y corrección explicada',
        '01:31 · Caso guiado y práctica'
      ]
    },
    U05: {
      url: 'assets/video/u05.mp4?v=el1',
      subtitulos: 'assets/video/u05.vtt?v=el1',
      poster: 'assets/video/u05-poster.jpg',
      titulo: 'Organización personal, estudio y aprendizaje desde cero',
      duracion: '1 min 45 s',
      resumen: 'Organizamos una semana realista de estudio y activamos el modo tutor paso a paso para comprender conceptos desde cero.',
      capitulos: [
        '00:00 · Estudiar sin copiar respuestas',
        '00:25 · Agenda realista y modo tutor',
        '00:34 · Esquema, fichas e idiomas',
        '01:15 · Demostración y práctica'
      ]
    },
    U06: {
      url: 'assets/video/u06.mp4?v=el1',
      subtitulos: 'assets/video/u06.vtt?v=el1',
      poster: 'assets/video/u06-poster.jpg',
      titulo: 'Iniciación a la IA en hojas de cálculo y documentos',
      duracion: '1 min 46 s',
      resumen: 'Ordenamos una lista ficticia de gastos de un taller de barrio, aplicamos fórmulas verificadas y redactamos el informe final sin descuadres.',
      capitulos: [
        '00:00 · Por qué no calcular en el chat',
        '00:31 · Tablas limpias y fórmulas',
        '00:55 · Esquema e informe verificado',
        '01:25 · Regla cifra a cifra'
      ]
    },
    U07: {
      url: 'assets/video/u07.mp4?v=el1',
      subtitulos: 'assets/video/u07.vtt?v=el1',
      poster: 'assets/video/u07-poster.jpg',
      titulo: 'Iniciación a la IA con imágenes, audio y vídeo',
      duracion: '1 min 41 s',
      resumen: 'Preparamos una descripción visual limpia, depuramos una transcripción, escribimos texto alternativo y verificamos atribución de licencias.',
      capitulos: [
        '00:00 · Del texto al universo audiovisual',
        '00:25 · Bocetos visuales y accesibilidad',
        '00:47 · Esquema, detección y licencias',
        '01:20 · Demostración y práctica'
      ]
    },
    U08: {
      url: 'assets/video/u08.mp4?v=el1',
      subtitulos: 'assets/video/u08.vtt?v=el1',
      poster: 'assets/video/u08-poster.jpg',
      titulo: 'Búsqueda de empleo y mejora profesional con IA',
      duracion: '1 min 46 s',
      resumen: 'Recorremos el proceso completo con el perfil ficticio Candidatura B: análisis de oferta, CV adaptado, carta y ensayo de entrevista.',
      capitulos: [
        '00:00 · Búsqueda honesta y con criterio',
        '00:29 · Analizar ofertas y adaptar CV',
        '00:48 · Esquema y ensayo de entrevista',
        '01:22 · Plan semanal y práctica'
      ]
    },
    U09: {
      url: 'assets/video/u09.mp4?v=el1',
      subtitulos: 'assets/video/u09.vtt?v=el1',
      poster: 'assets/video/u09-poster.jpg',
      titulo: 'Privacidad, seguridad digital y uso responsable',
      duracion: '1 min 51 s',
      resumen: 'Aplicamos las cuatro barreras de seguridad y responsabilidad sobre cuatro situaciones cotidianas y laborales.',
      capitulos: [
        '00:00 · Privacidad antes de escribir',
        '00:18 · Casos sintéticos y sesgos',
        '00:48 · Esquema y freno a engaños',
        '01:33 · Las 4 barreras en práctica'
      ]
    },
    U10: {
      url: 'assets/video/u10.mp4?v=el1',
      subtitulos: 'assets/video/u10.vtt?v=el1',
      poster: 'assets/video/u10-poster.jpg',
      titulo: 'Proyecto práctico inicial de integración',
      duracion: '1 min 51 s',
      resumen: 'Seguimos el caso completo Kit organizativo para taller vecinal de lectura, de la ficha inicial a la entrega comprobada.',
      capitulos: [
        '00:00 · Unir todo lo aprendido',
        '00:28 · Los 4 pasos del proyecto',
        '00:35 · Esquema y kit organizativo',
        '01:22 · Revisión y evaluación final'
      ]
    }
  };

  const isLocalVideo = (raw) => {
    const val = String(raw || '').trim();
    return /^assets\/video\/[a-z0-9._-]+\.mp4(?:\?v=[a-z0-9._-]+)?$/i.test(val) && !val.includes('..');
  };

  const isLocalVtt = (raw) => {
    const val = String(raw || '').trim();
    return /^assets\/video\/[a-z0-9._-]+\.vtt(?:\?v=[a-z0-9._-]+)?$/i.test(val) && !val.includes('..');
  };

  const isLocalPoster = (raw) => {
    const val = String(raw || '').trim();
    return /^assets\/[a-z0-9._/-]+\.(?:jpg|jpeg|png|webp)$/i.test(val) && !val.includes('..');
  };

  const normalizeEmbedUrl = (raw) => {
    const val = String(raw || '').trim();
    if (!val) return '';
    try {
      const u = new URL(val);
      if (u.protocol !== 'https:') return '';
      if (u.hostname === 'iframe.mediadelivery.net' && u.pathname.startsWith('/embed/')) {
        return u.toString();
      }
      if (u.hostname === 'player.vimeo.com' && u.pathname.startsWith('/video/')) {
        return u.toString();
      }
      if (u.hostname === 'vimeo.com' || u.hostname === 'www.vimeo.com') {
        const m = u.pathname.match(/^\/(\d+)(?:\/([a-z0-9]+))?/i);
        if (m) {
          const hash = m[2] ? '?h=' + encodeURIComponent(m[2]) : u.search;
          return 'https://player.vimeo.com/video/' + m[1] + hash;
        }
      }
    } catch {
      return '';
    }
    return '';
  };

  const parseTimestamp = (label) => {
    const m = String(label || '').match(/^(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2]);
  };

  const rawUnit = (document.body?.dataset?.unit || '').toUpperCase().trim();
  const key = /^U(?:0[1-9]|10)$/.test(rawUnit)
    ? rawUnit
    : (/\/index\.html?$/.test(location.pathname) || location.pathname.endsWith('/iniciacion-ia/'))
      ? 'INTRO'
      : '';

  if (!key || !Object.prototype.hasOwnProperty.call(VIDEOS, key)) return;

  const entry = VIDEOS[key];
  const localSrc = isLocalVideo(entry.url) ? String(entry.url).trim() : '';
  const embedUrl = localSrc ? '' : normalizeEmbedUrl(entry.url);
  const previewMode = new URLSearchParams(location.search).get('preview_video') === '1';

  if (!localSrc && !embedUrl && !previewMode) return;

  const anchor = document.querySelector('main .unit-hero, main .rm-hero, main > section');
  if (!anchor || !anchor.parentNode) return;

  const style = document.createElement('style');
  style.textContent = [
    '.rm-video-clase{background:#ffffff;border:1px solid #e4d9cd;border-left:4px solid #963f2c;border-radius:16px;padding:clamp(18px,3vw,28px);margin:20px 0 24px;box-shadow:0 8px 24px #30251a0a;color:#252b30;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.rm-video-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}',
    '.rm-video-kicker{margin:0 0 4px;font-size:.74rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#963f2c}',
    '.rm-video-clase h2{margin:0;font-size:clamp(1.2rem,2.2vw,1.55rem);line-height:1.25;color:#793121}',
    '.rm-video-dur{display:inline-flex;align-items:center;padding:5px 11px;border-radius:999px;background:#edf5f6;border:1px solid #c9dfe2;color:#285e65;font-size:.82rem;font-weight:700;white-space:nowrap}',
    '.rm-video-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.rm-video-cc-btn{cursor:pointer;display:inline-flex;align-items:center;padding:5px 11px;border-radius:999px;background:#edf5f6;border:1px solid #c9dfe2;color:#285e65;font:700 .82rem/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap}',
    '.rm-video-cc-btn[aria-pressed="false"]{background:#f8f5f0;border-color:#e4d9cd;color:#53605f}',
    '.rm-video-cc-btn:focus-visible{outline:3px solid #285e65;outline-offset:2px}',
    '.rm-video-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;border:1px solid #e4d9cd;background:#252b30}',
    '.rm-video-frame iframe,.rm-video-frame video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#252b30;object-fit:contain}',
    '.rm-video-frame video::cue{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:clamp(12px,1.25vw,15px);line-height:1.3;color:#ffffff;background-color:#252b30cc;text-shadow:0 1px 2px #252b30}',
    '.rm-video-frame video:fullscreen::cue{font-size:clamp(18px,2vw,24px);line-height:1.35}',
    '.rm-video-preview{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;background:#f8f5f0;color:#252b30}',
    '.rm-video-preview strong{color:#793121;font-size:1.05rem;margin-bottom:6px}',
    '.rm-video-preview p{margin:0;max-width:52ch;color:#53605f;font-size:.93rem}',
    '.rm-video-chapters{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:14px 0 0;padding:0}',
    '.rm-video-chapters li{display:inline-flex}',
    '.rm-video-ch-static{padding:5px 10px;border-radius:8px;background:#f8f5f0;border:1px solid #e4d9cd;font-size:.83rem;font-weight:600;color:#252b30}',
    '.rm-video-ch-btn{cursor:pointer;padding:6px 11px;border-radius:8px;background:#f8f5f0;border:1px solid #e4d9cd;font:600 .83rem/1.25 system-ui,-apple-system,"Segoe UI",sans-serif;color:#252b30}',
    '.rm-video-ch-btn:hover{background:#edf5f6;border-color:#285e65;color:#285e65}',
    '.rm-video-ch-btn:focus-visible{outline:3px solid #285e65;outline-offset:2px}',
    '.rm-video-details{margin-top:12px;padding-top:10px;border-top:1px solid #e4d9cd;font-size:.92rem;color:#53605f}',
    '.rm-video-details summary{cursor:pointer;font-weight:700;color:#285e65}',
    '.rm-video-details summary:focus-visible{outline:3px solid #285e65;outline-offset:3px}',
    '@media (prefers-reduced-motion: reduce){.rm-video-clase *{transition:none!important;animation:none!important}}'
  ].join('');
  document.head.appendChild(style);

  const section = document.createElement('section');
  section.className = 'rm-video-clase';
  section.id = 'videoclase';
  section.setAttribute('aria-labelledby', 'rm-video-titulo');

  const head = document.createElement('div');
  head.className = 'rm-video-head';

  const titles = document.createElement('div');
  const kicker = document.createElement('p');
  kicker.className = 'rm-video-kicker';
  kicker.textContent = key === 'INTRO' ? 'Videoclase · Presentación del curso' : 'Videoclase · ' + key;

  const h2 = document.createElement('h2');
  h2.id = 'rm-video-titulo';
  h2.textContent = entry.titulo;
  titles.append(kicker, h2);

  const meta = document.createElement('div');
  meta.className = 'rm-video-meta';

  const dur = document.createElement('span');
  dur.className = 'rm-video-dur';
  dur.textContent = 'Duración: ' + entry.duracion;
  meta.appendChild(dur);
  head.append(titles, meta);

  const frame = document.createElement('div');
  frame.className = 'rm-video-frame';
  let videoEl = null;

  if (localSrc) {
    videoEl = document.createElement('video');
    videoEl.controls = true;
    videoEl.playsInline = true;
    videoEl.preload = 'metadata';
    if (isLocalPoster(entry.poster)) videoEl.poster = entry.poster;

    const source = document.createElement('source');
    source.src = localSrc;
    source.type = 'video/mp4';
    videoEl.appendChild(source);

    if (isLocalVtt(entry.subtitulos)) {
      const track = document.createElement('track');
      track.kind = 'subtitles';
      track.srclang = 'es';
      track.label = 'Español';
      track.src = entry.subtitulos;
      track.default = true;
      videoEl.appendChild(track);

      const ccBtn = document.createElement('button');
      ccBtn.type = 'button';
      ccBtn.className = 'rm-video-cc-btn';
      const getActiveTrack = () => track.track || (videoEl.textTracks && videoEl.textTracks[0]) || null;
      const syncBtn = () => {
        const tt = getActiveTrack();
        const isShowing = tt ? tt.mode === 'showing' : ccBtn.getAttribute('aria-pressed') !== 'false';
        ccBtn.setAttribute('aria-pressed', isShowing ? 'true' : 'false');
        ccBtn.textContent = isShowing ? 'Subtítulos: Sí' : 'Subtítulos: No';
      };
      ccBtn.setAttribute('aria-pressed', 'true');
      ccBtn.textContent = 'Subtítulos: Sí';
      ccBtn.addEventListener('click', () => {
        const tt = getActiveTrack();
        const nextShowing = !(tt ? tt.mode === 'showing' : ccBtn.getAttribute('aria-pressed') === 'true');
        if (tt) tt.mode = nextShowing ? 'showing' : 'hidden';
        ccBtn.setAttribute('aria-pressed', nextShowing ? 'true' : 'false');
        ccBtn.textContent = nextShowing ? 'Subtítulos: Sí' : 'Subtítulos: No';
      });
      if (videoEl.textTracks && typeof videoEl.textTracks.addEventListener === 'function') {
        videoEl.textTracks.addEventListener('change', syncBtn);
      }
      meta.appendChild(ccBtn);
    }

    frame.appendChild(videoEl);
  } else if (embedUrl) {
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.title = 'Videoclase: ' + entry.titulo;
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.appendChild(iframe);
  } else {
    const box = document.createElement('div');
    box.className = 'rm-video-preview';
    const st = document.createElement('strong');
    st.textContent = 'Espacio listo para videoclase (' + key + ')';
    const msg = document.createElement('p');
    msg.textContent = 'Vista previa activada (?preview_video=1). Pega la ruta local o URL de Bunny Stream / Vimeo en iniciacion-ia/videos-curso.js para publicar este vídeo.';
    box.append(st, msg);
    frame.appendChild(box);
  }

  const list = document.createElement('ul');
  list.className = 'rm-video-chapters';
  list.setAttribute('aria-label', 'Capítulos de la videoclase');
  for (const ch of entry.capitulos) {
    const li = document.createElement('li');
    const sec = videoEl ? parseTimestamp(ch) : null;
    if (videoEl && sec !== null) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rm-video-ch-btn';
      btn.textContent = ch;
      btn.addEventListener('click', () => {
        videoEl.currentTime = sec;
        const p = videoEl.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      });
      li.appendChild(btn);
    } else {
      const span = document.createElement('span');
      span.className = 'rm-video-ch-static';
      span.textContent = ch;
      li.appendChild(span);
    }
    list.appendChild(li);
  }

  const details = document.createElement('details');
  details.className = 'rm-video-details';
  const summary = document.createElement('summary');
  summary.textContent = 'Resumen y accesibilidad de la videoclase';
  const p = document.createElement('p');
  p.textContent = entry.resumen + ' Activa los subtítulos en español (CC) dentro del reproductor cuando lo necesites.';
  details.append(summary, p);

  section.append(head, frame, list, details);
  anchor.insertAdjacentElement('afterend', section);
})();

(function () {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;

  const targets = Array.from(main.querySelectorAll('p')).filter((p) =>
    /^\s*Respuesta del alumnado:\s*_{4,}\s*$/i.test(p.textContent || '')
  );
  if (!targets.length) return;

  const unitKey = ((document.body && document.body.dataset && document.body.dataset.unit) || 'U00').toUpperCase().trim();
  const storageKey = 'rm-respuestas:iniciacion-ia:' + unitKey;
  const studentKey = 'rm-respuestas:iniciacion-ia:alumno';
  const TEACHER_EMAIL = 'rubenmvdocencia@gmail.com';

  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  };

  const loadStudentName = () => {
    try {
      return localStorage.getItem(studentKey) || '';
    } catch {
      return '';
    }
  };

  const persistStudentName = (val) => {
    try {
      if (val) localStorage.setItem(studentKey, val);
      else localStorage.removeItem(studentKey);
    } catch {
      /* noop */
    }
  };

  const persistSaved = (data) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  };

  const countWords = (text) => {
    const clean = String(text || '').trim();
    return clean ? clean.split(/\s+/).length : 0;
  };

  const findHeadingBefore = (el) => {
    let cur = el.previousElementSibling;
    while (cur) {
      if (/^H[34]$/.test(cur.tagName)) return (cur.textContent || '').trim();
      cur = cur.previousElementSibling;
    }
    return '';
  };

  const css = document.createElement('style');
  css.textContent = [
    '.rm-resp-guide,.rm-resp-bottom{margin:16px 0 20px;padding:16px 18px;border-radius:14px;background:#edf5f6;border:1px solid #c9dfe2;border-left:4px solid #285e65;color:#252b30;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.rm-resp-bottom{margin:20px 0 10px;background:#f8f5f0;border-color:#e4d9cd;border-left-color:#963f2c}',
    '.rm-resp-guide-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}',
    '.rm-resp-guide-title{margin:0 0 4px;font-size:1.02rem;font-weight:800;color:#285e65}',
    '.rm-resp-bottom .rm-resp-guide-title{color:#793121}',
    '.rm-resp-guide-desc{margin:0;font-size:.92rem;color:#252b30;max-width:68ch}',
    '.rm-resp-student{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}',
    '.rm-resp-student label{font-size:.86rem;font-weight:750;color:#252b30}',
    '.rm-resp-name{flex:1;min-width:220px;max-width:380px;padding:8px 11px;border-radius:8px;border:1px solid #c9dfe2;background:#ffffff;color:#252b30;font:14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.rm-resp-guide-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}',
    '.rm-resp-count{display:inline-flex;align-items:center;padding:5px 11px;border-radius:999px;background:#ffffff;border:1px solid #c9dfe2;color:#285e65;font-size:.82rem;font-weight:750}',
    '.rm-resp-send{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;min-height:38px;padding:7px 14px;border-radius:8px;border:1px solid #963f2c;background:#963f2c;color:#ffffff;text-decoration:none;font:700 .86rem/1.2 system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.rm-resp-send:hover{background:#793121;border-color:#793121;color:#ffffff}',
    '.rm-resp-dl{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;text-decoration:none;cursor:pointer;min-height:38px;padding:7px 13px;border-radius:8px;border:1px solid #285e65;background:#285e65;color:#ffffff;font:700 .85rem/1.2 system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.rm-resp-dl:hover{background:#252b30;border-color:#252b30;color:#ffffff}',
    '.rm-resp-send:focus-visible,.rm-resp-dl:focus-visible,.rm-resp-btn:focus-visible,.rm-resp-input:focus-visible,.rm-resp-name:focus-visible{outline:3px solid #285e65;outline-offset:2px}',
    '.rm-resp-dl-msg{font-size:.82rem;font-weight:650;color:#285e65}',
    '.rm-resp-card{margin:12px 0 22px;padding:14px 16px;border-radius:12px;background:#f8f5f0;border:1px solid #e4d9cd;border-left:4px solid #963f2c}',
    '.rm-resp-label{display:block;font-weight:800;font-size:.94rem;color:#793121;margin:0 0 3px}',
    '.rm-resp-hint{margin:0 0 10px;font-size:.84rem;color:#53605f}',
    '.rm-resp-input{display:block;width:100%;box-sizing:border-box;min-height:104px;padding:10px 12px;border-radius:9px;border:1px solid #e4d9cd;background:#ffffff;color:#252b30;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;resize:vertical}',
    '.rm-resp-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:9px}',
    '.rm-resp-status{font-size:.81rem;font-weight:650;color:#53605f}',
    '.rm-resp-status.is-saved{color:#285e65}',
    '.rm-resp-btns{display:flex;gap:8px;flex-wrap:wrap}',
    '.rm-resp-btn{cursor:pointer;min-height:34px;padding:5px 11px;border-radius:7px;border:1px solid #e4d9cd;background:#ffffff;color:#252b30;font:650 .82rem/1.2 system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.rm-resp-btn:hover{border-color:#285e65;color:#285e65;background:#edf5f6}',
    '.rm-resp-btn-clear:hover{border-color:#963f2c;color:#793121;background:#f7ece8}',
    '@media print{.rm-resp-guide-actions,.rm-resp-bottom,.rm-resp-btns,.rm-resp-hint{display:none!important}.rm-resp-input{border:1px solid #e4d9cd;min-height:70px}}'
  ].join('');
  document.head.appendChild(css);

  const saved = loadSaved();
  const guide = document.createElement('div');
  guide.className = 'rm-resp-guide';
  guide.id = 'cuaderno-practico';

  const top = document.createElement('div');
  top.className = 'rm-resp-guide-top';
  const textWrap = document.createElement('div');
  const titleEl = document.createElement('p');
  titleEl.className = 'rm-resp-guide-title';
  titleEl.textContent = 'Cuaderno práctico interactivo · Respuesta del alumnado';
  const descEl = document.createElement('p');
  descEl.className = 'rm-resp-guide-desc';
  descEl.textContent =
    'Escribe tus respuestas en cada recuadro. Se guardan automáticamente en este navegador y, al terminar, pulsa «Enviar al docente por Gmail» para mandarlas a ' +
    TEACHER_EMAIL +
    ' para su corrección (o descárgalas en .txt).';
  textWrap.append(titleEl, descEl);

  const countPill = document.createElement('span');
  countPill.className = 'rm-resp-count';
  countPill.setAttribute('role', 'status');
  top.append(textWrap, countPill);

  const studentRow = document.createElement('div');
  studentRow.className = 'rm-resp-student';
  const nameLabel = document.createElement('label');
  nameLabel.setAttribute('for', 'rm-resp-student-name');
  nameLabel.textContent = 'Nombre del alumno/a:';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.className = 'rm-resp-name';
  nameInput.id = 'rm-resp-student-name';
  nameInput.maxLength = 100;
  nameInput.placeholder = 'Tu nombre y apellidos (para identificar tu entrega)';
  nameInput.value = loadStudentName();
  studentRow.append(nameLabel, nameInput);

  const gmailBaseHref = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(TEACHER_EMAIL);
  const guideActions = document.createElement('div');
  guideActions.className = 'rm-resp-guide-actions';
  const sendTop = document.createElement('a');
  sendTop.className = 'rm-resp-send';
  sendTop.href = gmailBaseHref;
  sendTop.target = '_blank';
  sendTop.rel = 'noopener noreferrer';
  sendTop.textContent = 'Enviar al docente por Gmail';
  const mailtoTop = document.createElement('a');
  mailtoTop.className = 'rm-resp-dl';
  mailtoTop.href = 'mailto:' + TEACHER_EMAIL;
  mailtoTop.textContent = 'Otra app de correo';
  const dlBtn = document.createElement('button');
  dlBtn.type = 'button';
  dlBtn.className = 'rm-resp-dl';
  dlBtn.textContent = 'Descargar mis respuestas (.txt)';
  const dlMsg = document.createElement('span');
  dlMsg.className = 'rm-resp-dl-msg';
  dlMsg.setAttribute('aria-live', 'polite');
  guideActions.append(sendTop, mailtoTop, dlBtn, dlMsg);
  guide.append(top, studentRow, guideActions);

  const firstTarget = targets[0];
  const practicaSection = firstTarget.closest('section') || firstTarget.parentNode;
  const practicaH2 = practicaSection ? practicaSection.querySelector('h2') : null;
  if (practicaH2) {
    practicaH2.insertAdjacentElement('afterend', guide);
  } else {
    firstTarget.parentNode.insertBefore(guide, firstTarget);
  }

  const items = [];
  let lastCard = null;

  const buildReportText = () => {
    const answered = items.filter((it) => it.textarea.value.trim().length > 0);
    const unitTitle = (document.querySelector('main h1')?.textContent || unitKey).trim();
    const alumno = nameInput.value.trim();
    const lines = [
      'ENTREGA DE PRÁCTICA · INICIACIÓN A LA INTELIGENCIA ARTIFICIAL',
      'Unidad: ' + unitKey + ' — ' + unitTitle
    ];
    if (alumno) lines.push('Alumno/a: ' + alumno);
    lines.push('Actividades respondidas: ' + answered.length + ' de ' + items.length);
    lines.push('='.repeat(56), '');
    items.forEach((it) => {
      const val = it.textarea.value.trim();
      lines.push(it.num + '. ' + it.title);
      lines.push('-'.repeat(36));
      lines.push(val || '[Sin responder]');
      lines.push('');
    });
    return { answered, unitTitle, alumno, text: lines.join('\r\n') };
  };

  const triggerTxtDownload = (text) => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'respuestas-iniciacion-ia-' + unitKey.toLowerCase() + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const buildMailtoHref = () => {
    const rep = buildReportText();
    const who = rep.alumno ? ' · ' + rep.alumno : '';
    const subject = 'Entrega Iniciación a la IA · ' + unitKey + who;
    const fullHref =
      'mailto:' +
      TEACHER_EMAIL +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(rep.text);
    const shortBody =
      'Hola Rubén,\r\n\r\nAdjunto o pego a continuación mis respuestas de ' +
      unitKey +
      ' (' +
      rep.unitTitle +
      ').' +
      (rep.alumno ? '\r\nAlumno/a: ' + rep.alumno : '') +
      '\r\n';
    const shortHref =
      'mailto:' +
      TEACHER_EMAIL +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(shortBody);
    const gmailPrefix =
      gmailBaseHref +
      '&su=' +
      encodeURIComponent(subject) +
      '&body=';
    const gmailFullHref = gmailPrefix + encodeURIComponent(rep.text);
    const gmailShortHref = gmailPrefix + encodeURIComponent(shortBody);
    return {
      rep,
      fullHref,
      shortHref,
      isLong: fullHref.length > 1900,
      gmailFullHref,
      gmailShortHref,
      isGmailLong: gmailFullHref.length > 4500
    };
  };

  const gmailAnchors = [sendTop];
  const mailtoAnchors = [mailtoTop];
  const updateSummary = () => {
    const done = items.filter((it) => it.textarea.value.trim().length > 0).length;
    countPill.textContent = 'Actividades respondidas: ' + done + ' / ' + items.length;
    const mailInfo = buildMailtoHref();
    const gmailTarget = mailInfo.isGmailLong ? mailInfo.gmailShortHref : mailInfo.gmailFullHref;
    const mailtoTarget = mailInfo.isLong ? mailInfo.shortHref : mailInfo.fullHref;
    gmailAnchors.forEach((a) => {
      a.href = gmailTarget;
    });
    mailtoAnchors.forEach((a) => {
      a.href = mailtoTarget;
    });
  };

  nameInput.addEventListener('input', () => {
    persistStudentName(nameInput.value.trim());
    updateSummary();
  });

  targets.forEach((pEl, idx) => {
    const num = idx + 1;
    const actName = findHeadingBefore(pEl);
    const fullLabel = 'Tu respuesta · ' + (actName ? actName + ' (' + num + '/' + targets.length + ')' : 'Actividad ' + num);
    const id = 'rm-resp-' + unitKey + '-' + num;
    const key = 'a' + num;

    const card = document.createElement('div');
    card.className = 'rm-resp-card';

    const label = document.createElement('label');
    label.className = 'rm-resp-label';
    label.setAttribute('for', id);
    label.textContent = fullLabel;

    const hint = document.createElement('p');
    hint.className = 'rm-resp-hint';
    hint.textContent = 'Espacio editable de trabajo personal: redacta tu solución aquí y se guardará automáticamente en este navegador.';

    const textarea = document.createElement('textarea');
    textarea.className = 'rm-resp-input';
    textarea.id = id;
    textarea.rows = 4;
    textarea.placeholder = 'Escribe aquí tu respuesta, análisis o borrador siguiendo el objetivo y la rúbrica de esta actividad…';
    if (typeof saved[key] === 'string') {
      textarea.value = saved[key];
    }

    const foot = document.createElement('div');
    foot.className = 'rm-resp-foot';
    const status = document.createElement('span');
    status.className = 'rm-resp-status';
    status.setAttribute('aria-live', 'polite');

    const refreshStatus = (justSaved) => {
      const words = countWords(textarea.value);
      if (words > 0) {
        status.className = 'rm-resp-status is-saved';
        status.textContent = (justSaved ? 'Guardado automáticamente' : 'Respuesta guardada') + ' · ' + words + (words === 1 ? ' palabra' : ' palabras');
      } else {
        status.className = 'rm-resp-status';
        status.textContent = 'Sin responder todavía';
      }
    };
    refreshStatus(false);

    const btns = document.createElement('div');
    btns.className = 'rm-resp-btns';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'rm-resp-btn';
    copyBtn.textContent = 'Copiar respuesta';
    copyBtn.addEventListener('click', () => {
      const val = textarea.value.trim();
      if (!val) {
        status.textContent = 'Escribe algo primero para poder copiarlo';
        textarea.focus();
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textarea.value).then(() => {
          copyBtn.textContent = '¡Copiada!';
          setTimeout(() => { copyBtn.textContent = 'Copiar respuesta'; }, 1800);
        }).catch(() => {});
      }
    });

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'rm-resp-btn rm-resp-btn-clear';
    clearBtn.textContent = 'Borrar';
    clearBtn.addEventListener('click', () => {
      textarea.value = '';
      delete saved[key];
      persistSaved(saved);
      refreshStatus(false);
      updateSummary();
      textarea.focus();
    });

    textarea.addEventListener('input', () => {
      if (textarea.value.trim()) {
        saved[key] = textarea.value;
      } else {
        delete saved[key];
      }
      const ok = persistSaved(saved);
      refreshStatus(ok);
      updateSummary();
    });

    btns.append(copyBtn, clearBtn);
    foot.append(status, btns);
    card.append(label, hint, textarea, foot);
    pEl.replaceWith(card);
    lastCard = card;
    items.push({ num, title: actName || 'Actividad ' + num, textarea });
  });

  const bottomBox = document.createElement('div');
  bottomBox.className = 'rm-resp-bottom';
  const bottomTitle = document.createElement('p');
  bottomTitle.className = 'rm-resp-guide-title';
  bottomTitle.textContent = '¿Has terminado las actividades de ' + unitKey + '?';
  const bottomDesc = document.createElement('p');
  bottomDesc.className = 'rm-resp-guide-desc';
  bottomDesc.textContent =
    'Envía tus respuestas directamente al correo del docente (' +
    TEACHER_EMAIL +
    ') para revisión o descárgalas en un archivo de texto.';
  const bottomActions = document.createElement('div');
  bottomActions.className = 'rm-resp-guide-actions';
  const sendBottom = document.createElement('a');
  sendBottom.className = 'rm-resp-send';
  sendBottom.href = gmailBaseHref;
  sendBottom.target = '_blank';
  sendBottom.rel = 'noopener noreferrer';
  sendBottom.textContent = 'Enviar al docente por Gmail';
  const mailtoBottom = document.createElement('a');
  mailtoBottom.className = 'rm-resp-dl';
  mailtoBottom.href = 'mailto:' + TEACHER_EMAIL;
  mailtoBottom.textContent = 'Otra app de correo';
  const dlBottom = document.createElement('button');
  dlBottom.type = 'button';
  dlBottom.className = 'rm-resp-dl';
  dlBottom.textContent = 'Descargar mis respuestas (.txt)';
  const bottomMsg = document.createElement('span');
  bottomMsg.className = 'rm-resp-dl-msg';
  bottomMsg.setAttribute('aria-live', 'polite');
  bottomActions.append(sendBottom, mailtoBottom, dlBottom, bottomMsg);
  bottomBox.append(bottomTitle, bottomDesc, bottomActions);
  if (lastCard && lastCard.parentNode) {
    lastCard.insertAdjacentElement('afterend', bottomBox);
  }
  gmailAnchors.push(sendBottom);
  mailtoAnchors.push(mailtoBottom);

  const wireSendClick = (anchorEl, msgEl, mode) => {
    anchorEl.addEventListener('click', (e) => {
      const info = buildMailtoHref();
      if (!info.rep.answered.length) {
        e.preventDefault();
        msgEl.textContent = 'Escribe al menos una respuesta antes de enviarla al docente.';
        items[0].textarea.focus();
        return;
      }
      const isTooLong = mode === 'gmail' ? info.isGmailLong : info.isLong;
      anchorEl.href = mode === 'gmail'
        ? (isTooLong ? info.gmailShortHref : info.gmailFullHref)
        : (isTooLong ? info.shortHref : info.fullHref);
      if (isTooLong) {
        triggerTxtDownload(info.rep.text);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(info.rep.text).catch(() => {});
        }
        msgEl.textContent =
          'Tus respuestas son extensas: se han descargado en .txt y copiado al portapapeles para adjuntarlas o pegarlas en el correo a ' +
          TEACHER_EMAIL +
          '.';
      } else {
        msgEl.textContent = mode === 'gmail'
          ? 'Abriendo Gmail dirigido a ' + TEACHER_EMAIL + '… Revisa el texto y pulsa Enviar.'
          : 'Abriendo tu correo dirigido a ' + TEACHER_EMAIL + '… Revisa el texto y pulsa Enviar.';
      }
    });
  };

  const wireDownloadClick = (btnEl, msgEl) => {
    btnEl.addEventListener('click', () => {
      const rep = buildReportText();
      if (!rep.answered.length) {
        msgEl.textContent = 'Escribe al menos una respuesta antes de descargar.';
        items[0].textarea.focus();
        return;
      }
      triggerTxtDownload(rep.text);
      msgEl.textContent = 'Archivo descargado (' + rep.answered.length + ' respuestas).';
    });
  };

  wireSendClick(sendTop, dlMsg, 'gmail');
  wireSendClick(sendBottom, bottomMsg, 'gmail');
  wireSendClick(mailtoTop, dlMsg, 'mailto');
  wireSendClick(mailtoBottom, bottomMsg, 'mailto');
  wireDownloadClick(dlBtn, dlMsg);
  wireDownloadClick(dlBottom, bottomMsg);

  updateSummary();
})();
