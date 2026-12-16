(function(){
const $app = document.getElementById('app');
const KEY = 'cimentaciones-study-v1';
const vacio = () => ({leidos:{}, preg:{}, ej:{}, sim:[], errCat:{}, log:[]});
let S = vacio();
try { S = Object.assign(vacio(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) { alert('No se pudo guardar el progreso en este navegador.'); } };

const barajar = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tema = id => TEMAS.find(t => t.id === id);
const EJ = id => EJERCICIOS.find(e => e.id === id);
const corto = t => t.t.split(':')[0];
const Q = TEST.map((q,i) => ({id:'q'+i, t:q[0], q:q[1], ok:q[2], ops:q.slice(2,6), exp:q[6]}));
const AB = ABIERTAS.map((a,i) => Object.assign({id:'a'+i}, a));
const CATS = {datos:'Identificación de datos', formula:'Elección de fórmula', sustitucion:'Sustitución', despeje:'Despeje', operaciones:'Operaciones', unidades:'Unidades'};
const AYUDA = {datos:'Haz primero la lista de datos del enunciado y comprueba que has usado todos (pesos propios, coeficientes, estratos).', formula:'Mira qué te piden y qué te dan: eso decide la fórmula.', sustitucion:'Escribe la fórmula con letras y debajo pon cada número en su letra.', despeje:'Despeja con letras antes de meter números.', operaciones:'Repite la cuenta paso a paso y redondea solo al final.', unidades:'Trabaja en kN y m; para acero, N y mm.'};

/* ---------- registro ---------- */
function regPreg(id, t, ok){ const p = S.preg[id] || (S.preg[id] = {n:0, ok:0, t, hist:[]}); p.n++; if(ok) p.ok++; p.ult = ok; p.fecha = Date.now(); p.hist = p.hist.concat([[Date.now(), ok?1:0]]).slice(-8); save(); }
function ejReg(id){ return S.ej[id] || (S.ej[id] = {n:0, ok:0, racha:[], guiado:0, fallos:0}); }
function regEj(id, ok){ const r = ejReg(id); r.n++; if(ok){ r.ok++; r.racha.push(Date.now()); } else { r.racha = []; r.fallos++; } r.ult = ok; save(); }
function regError(cat, t){ S.errCat[cat] = (S.errCat[cat]||0) + 1; save(); }
// Dominado: 3 aciertos independientes seguidos, en al menos dos ocasiones separadas 30 minutos o más.
const dominaEj = id => { const r = S.ej[id]; return !!r && r.racha.length >= 3 && r.racha[r.racha.length-1] - r.racha[0] >= 30*60e3; };
function estadoTema(id){
  const ps = Object.values(S.preg).filter(p => p.t === id);
  const ejs = EJERCICIOS.filter(e => e.t === id);
  const actividad = S.leidos[id] || ps.length || ejs.some(e => S.ej[e.id]);
  if(!actividad) return 'Pendiente';
  const hist = ps.flatMap(p => p.hist).sort((a,b)=>a[0]-b[0]);
  const ult = hist.slice(-10);
  const distintas = hist.length && hist[hist.length-1][0] - hist[0][0] >= 30*60e3;
  const minimo = Math.min(5, Q.filter(q=>q.t===id).length);
  if(S.leidos[id] && ps.length >= minimo && ult.length >= 5 && distintas && ult.filter(x=>x[1]).length/ult.length >= 0.8 && ejs.every(e => dominaEj(e.id))) return 'Dominado';
  return 'En proceso';
}
const tag = e => `<span class="tag ${e==='Dominado'?'dom':e==='En proceso'?'proc':''}">${e}</span>`;
const barra = p => `<div class="barra"><i style="width:${Math.round(p*100)}%"></i></div>`;
const pct = (a,b) => b ? Math.round(100*a/b) : 0;

/* ---------- respuestas numéricas ---------- */
function leer(txt){
  const s = String(txt).trim().replace(/\s/g,'').replace(/[^\d.,\-−]/g,'').replace('−','-');
  if(!s) return [];
  const out = [];
  if(s.includes(',')) out.push(Number(s.replace(/\./g,'').replace(',','.')));
  else { out.push(Number(s)); if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) out.push(Number(s.replace(/\./g,''))); }
  return out.filter(Number.isFinite);
}
const cerca = (x, v, step) => step.int ? x === v : Math.abs(x-v) <= Math.max(Math.abs(v)*0.015, 0.6*Math.pow(10,-(step.d ?? 2)));
const esOk = (val, step) => step.opts ? val === step.val : leer(val).some(x => cerca(x, step.val, step));
const fv = st => st.opts ? st.val : fmtNum(st.val, st.d ?? 2) + (st.u ? ' ' + st.u : '');
function diagnostico(val, step, sol){
  if(val === '' || val == null) return ['datos','No has contestado este resultado.'];
  if(step.opts) return ['formula','Revisa el criterio de comparación: ' + step.calc + '.'];
  const xs = leer(val);
  if(!xs.length) return ['operaciones','No he podido leer un número.'];
  for(const [v,cat,msg] of sol.traps||[]) if(xs.some(x => Math.abs(x-v) <= Math.abs(v)*0.01 + 0.004) && !cerca(v, step.val, step)) return [cat, msg];
  for(const x of xs) for(const k of [10,100,1000,1e4,1e6]) if(step.val && (cerca(x/k, step.val, step) || cerca(x*k, step.val, step))) return ['unidades','El número está bien pero desplazado por un factor '+k+': revisa las unidades.'];
  if(xs.some(x => step.val && Math.abs(x*-1 - step.val) <= Math.abs(step.val)*0.015)) return ['operaciones','Has cambiado el signo.'];
  if(xs.some(x => Math.abs(x-step.val) <= Math.abs(step.val)*0.1)) return ['operaciones','Estás muy cerca: repasa la cuenta y el redondeo.'];
  return ['sustitucion','Compara tu sustitución con esta: ' + step.calc + '.'];
}
const entrada = (st, i, val='') => st.opts
  ? `<select data-i="${i}"><option value="">Elige…</option>${st.opts.map(o=>`<option ${o===val?'selected':''}>${o}</option>`).join('')}</select>`
  : `<input class="num" data-i="${i}" inputmode="decimal" autocomplete="off" value="${esc(val)}" placeholder="resultado"> <small>${st.u||''}</small>`;

/* desarrollo completo en 8 pasos */
function desarrollo(sol){
  return `<ol class="pasos">
  <li><b>Qué me preguntan:</b> ${sol.pide}</li>
  <li><b>Qué datos me dan:</b> ${sol.datos.join(' · ')}</li>
  <li><b>Qué tengo que calcular:</b> ${sol.pasos.map(p=>p.q).join(' → ')}</li>
  <li><b>Por qué esta fórmula:</b> ${sol.porque}</li>
  <li><b>Símbolos que intervienen:</b>${listaSimb(sol, sol.tema)}</li>
  <li><b>Fórmula:</b><div class="formula">${sol.formula}</div></li>
  <li><b>Sustitución de valores y operaciones paso a paso:</b>${sol.pasos.map(p=>`<div class="formula">${p.q}: ${p.calc} = <b>${fv(p)}</b></div>`).join('')}</li>
  </ol>
  <p><b>7. Resultado:</b> ${sol.pasos.filter(p=>p.f).map(p=>`${p.q}: <b>${fv(p)}</b>`).join(' · ')}</p>
  <p><b>8. Interpretación:</b> ${sol.interp}</p>`;
}
const gen = ej => { const p = ej.rand(); const s = ej.solve(p); s.tema = ej.t; return s; };

/* ---------- componentes: test y abierta ---------- */
function testBox(el, q, alResponder){
  const ops = barajar(q.ops);
  el.innerHTML = `<p><b>${q.q}</b></p>${ops.map((o,i)=>`<button class="op" data-o="${i}">${o}</button>`).join('')}<div class="res"></div>`;
  el.querySelectorAll('.op').forEach(b => b.onclick = () => {
    const ok = ops[b.dataset.o] === q.ok;
    el.querySelectorAll('.op').forEach(x => { x.disabled = true; if(ops[x.dataset.o]===q.ok) x.classList.add('ok'); });
    if(!ok) b.classList.add('no');
    el.querySelector('.res').innerHTML = `<div class="fb ${ok?'bien':'mal'}"><b>${ok?'Correcto.':'Incorrecto. La correcta es: '+q.ok+'.'}</b> ${q.exp}</div>`;
    regPreg(q.id, q.t, ok); if(alResponder) alResponder(ok);
  });
}
function corregirAbierta(a, texto){
  const low = texto.toLowerCase();
  const res = a.puntos.map(([n,re]) => [n, new RegExp(re,'i').test(low)]);
  return {res, nota: res.filter(r=>r[1]).length / res.length};
}
function htmlAbierta(a, c){
  const si = c.res.filter(r=>r[1]), no = c.res.filter(r=>!r[1]);
  return `<div class="fb ${c.nota>=0.6?'bien':'mal'}"><b>${Math.round(c.nota*100)} % de las ideas clave detectadas.</b>
  <p class="bien">Está bien:<br>${si.map(r=>'✓ '+r[0]).join('<br>')||'—'}</p><p class="mal">Falta o no lo he reconocido:<br>${no.map(r=>'✗ '+r[0]).join('<br>')||'Nada'}</p>
  <p><b>Respuesta completa:</b> ${a.modelo}</p><small>La corrección busca ideas, no frases exactas, pero puede no reconocer otra forma de decirlo: compara tú y ajusta abajo.</small></div>`;
}
function abiertaBox(el, a){
  el.innerHTML = `<p><b>${a.q}</b></p><textarea placeholder="Escribe con tus palabras…"></textarea><div class="fila"><button class="p">Corregir</button></div><div class="res"></div>`;
  el.querySelector('button').onclick = () => {
    const txt = el.querySelector('textarea').value; if(txt.trim().length < 5) return;
    const c = corregirAbierta(a, txt);
    el.querySelector('button').disabled = true;
    el.querySelector('.res').innerHTML = htmlAbierta(a,c) + `<div class="fila">Mi valoración tras comparar: <button data-v="1">La tenía bien</button><button data-v="0">Me faltaba contenido</button></div>`;
    let registrado = false;
    const reg = ok => { if(!registrado){ registrado = true; regPreg(a.id, a.t, ok); } };
    el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { reg(b.dataset.v==='1'); b.parentNode.innerHTML = '<small>Guardado.</small>'; });
    // si no se autoevalúa, al salir se guarda la corrección automática
    pendientes.push(()=>reg(c.nota >= 0.6));
  };
}
let pendientes = [];

/* ---------- INICIO ---------- */
function inicio(){
  const est = TEMAS.map(t=>estadoTema(t.id));
  const dom = est.filter(e=>e==='Dominado').length, proc = est.filter(e=>e==='En proceso').length;
  const leidos = TEMAS.filter(t=>S.leidos[t.id]).length;
  $app.innerHTML = `<h1>Tu plan de 5 días</h1><p class="sub">Todo está abierto: entra en el tema que quieras.</p>
  <div class="fila" style="margin:0 0 16px"><a class="btn p" href="#examen">Cómo es el examen (exámenes anteriores)</a><a class="btn" href="#fuentes">Fuentes y normativa</a></div>
  <div class="card"><b>Progreso:</b> ${leidos}/${TEMAS.length} temas leídos · ${dom} dominados · ${proc} en proceso${barra(leidos/TEMAS.length*0.5 + dom/TEMAS.length*0.5)}</div>
  ${DIAS.map(d=>{ const ts = TEMAS.filter(t=>t.dia===d.n); const h = ts.filter(t=>S.leidos[t.id]).length;
    return `<div class="card"><h2 style="margin-top:0">Día ${d.n}. ${d.t}</h2><p>${d.plan}</p>${ts.length?barra(h/ts.length)+`<div>${ts.map(t=>`<div><a href="#tema/${t.id}">${corto(t)}</a> ${tag(estadoTema(t.id))}</div>`).join('')}</div>`:''}
    <div class="fila">${d.ej.map(id=>`<a class="btn" href="#ej/${id}">${EJ(id).nombre}${dominaEj(id)?' ✓':''}</a>`).join('')}
    ${d.n===4?'<a class="btn" href="#test/errores">Repasar errores</a><a class="btn p" href="#simulacro">Primer simulacro</a>':''}
    ${d.n===5?'<a class="btn" href="#test/errores">Repasar errores</a><a class="btn" href="#mezcla">Ejercicios variados sin pistas</a><a class="btn p" href="#simulacro">Simulacro completo</a>':''}</div></div>`; }).join('')}`;
}

/* ---------- APRENDER ---------- */
function aprender(){
  $app.innerHTML = `<h1>Aprender</h1><p class="sub">Explicaciones desde cero, en el orden del temario.</p>
  <div class="fila" style="margin:0 0 20px"><a class="btn p" href="#examen">Cómo es el examen</a><a class="btn" href="#formulas">Biblioteca de fórmulas</a><a class="btn" href="#fuentes">Fuentes y normativa</a></div>
  <div class="grid">${TEMAS.map((t,i)=>`<a class="card" href="#tema/${t.id}"><small>Tema ${i+1} · Día ${t.dia}</small><br><b>${t.t}</b><br>${tag(estadoTema(t.id))}</a>`).join('')}</div>`;
}
function examen(){ $app.innerHTML = '<h1>Cómo es el examen</h1><p class="sub">Análisis de las páginas 5–7 de EJEMPLO EXÁMENES.</p><div class="card">' + EXAMEN + '</div><div class="fila"><a class="btn p" href="#simulacro">Hacer un simulacro</a><a class="btn" href="#practicar">Ejercicios modelo de examen</a></div>'; }
function fuentes(){ $app.innerHTML = '<h1>Fuentes y normativa</h1><div class="card">' + FUENTES + '</div>'; }
/* ---------- simbología ---------- */
function simbHTML(id){
  const filas = SIMB[id] || [], notas = SIMB_NOTAS[id] || [];
  if(!filas.length) return '';
  const abierta = S.ui && S.ui.simb ? ' open' : '';
  return `<details class="simb" id="simb"${abierta}><summary>SIMBOLOGÍA Y NOMENCLATURA <span class="n">${filas.length} símbolos · pulsa para abrir o cerrar</span></summary>
  <p class="mini">Antes de leer las fórmulas: qué es cada letra. Con la notación de tu profesor (entre paréntesis, otras formas de escribirlo).</p>
  <div class="scroll"><table class="tsimb"><tr><th>Símbolo</th><th>Significado</th><th>Qué representa</th><th>Unidad</th></tr>${filas.map(r=>`<tr><td><span class="sim">${esc(r[0])}</span></td><td data-l="Significado">${r[1]}</td><td data-l="Qué representa">${r[2]}</td><td data-l="Unidad">${r[3]}</td></tr>`).join('')}</table></div>
  ${notas.map(n=>`<p class="nota">${n}</p>`).join('')}</details>`;
}
// símbolos de un ejercicio: se buscan en la leyenda de su tema (y, si faltan, en las demás)
function tokensDe(celda){ return celda.replace(/\s*\(.*?\)/g,'').split(/\s*[\/,·]\s*/).map(x=>x.trim()).filter(x=>x && !/\s/.test(x)); }
function aparece(tok, texto){ const e = tok.replace(/[.*+?^${}()|[\]\\]/g,'\\function verTema(id){'); return new RegExp('(?<![A-Za-zΑ-ωΣΔ0-9_′])'+e+'(?![A-Za-zΑ-ωΣΔ0-9_′])').test(texto); }
function simbolosDe(formula, temaId){
  const txt = formula.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  const vistos = new Set(), out = [];
  const orden = [temaId].concat(Object.keys(SIMB).filter(k=>k!==temaId));
  for(const k of orden) for(const r of SIMB[k]){
    const toks = tokensDe(r[0]); const hit = toks.filter(t=>aparece(t,txt)); if(!hit.length) continue;
    const clave = toks[0]; if(vistos.has(clave)) continue;
    if(k!==temaId && !hit.some(t=>t.length>=2)) continue;   // las letras sueltas solo de la leyenda del propio tema
    vistos.add(clave); out.push(r);
  }
  return out;
}
function mejorTema(formula){
  let mejor = 't1', max = -1;
  for(const k of Object.keys(SIMB)){ const n = simbolosDe(formula, k).filter(r=>SIMB[k].includes(r)).length; if(n>max){ max=n; mejor=k; } }
  return mejor;
}
function listaSimb(sol, temaId){
  const f = simbolosDe(sol.formula, temaId);
  return f.length ? '<ul class="lsimb">' + f.map(r=>`<li><span class="sim">${esc(r[0])}</span> ${r[1]}${r[3]&&r[3]!=='—'?' <small>('+r[3]+')</small>':''}</li>`).join('') + '</ul>' : '';
}
function verTema(id){
  const t = tema(id); if(!t) return aprender();
  const i = TEMAS.indexOf(t);
  const ejs = EJERCICIOS.filter(e=>e.t===id);
  const checks = barajar(Q.filter(q=>q.t===id)).slice(0,4);
  const extraAb = AB.filter(a=>a.t===id);
  $app.innerHTML = `<small>Tema ${i+1} · Día ${t.dia}</small><h1>${t.t}</h1>
  <div class="card"><h3>A. Qué es</h3><p>${t.que}</p><h3>B. Para qué sirve</h3><p>${t.para}</p></div>
  ${simbHTML(id)}
  ${id==='t14'?`<div class="card"><h3>Nomenclatura del hormigón y del acero</h3>${NOMEN_HTML}</div>`:''}
  <div class="card"><h3>C. Cómo funciona</h3>${t.como}
  <details><summary>Explícamelo aún más fácil</summary><p>${t.alt}</p></details></div>
  <div class="card"><h3>D. Qué debo recordar</h3><ul>${t.recordar.map(r=>`<li>${r}</li>`).join('')}</ul></div>
  <div class="card"><h3>E. Fórmulas y tablas</h3>${t.formulas}</div>
  <div class="card"><h3>F. Ejemplo</h3><p>${t.ejemplo}</p>${ejs.length?`<div class="fila">${ejs.map(e=>`<a class="btn" href="#ej/${e.id}">Practicar: ${e.nombre}</a>`).join('')}</div>`:''}</div>
  <h2>G. Comprueba que lo has entendido</h2>${checks.map((q,k)=>`<div class="card" id="c${k}"></div>`).join('')}
  ${checks.length<3 && extraAb.length?'<div class="card" id="cab"></div>':''}
  <div class="fila"><button class="p" id="leido">${S.leidos[id]?'Tema marcado como estudiado ✓':'Marcar como estudiado'}</button>
  ${TEMAS[i+1]?`<a class="btn" href="#tema/${TEMAS[i+1].id}">Siguiente tema →</a>`:''}</div>`;
  const dsimb = document.getElementById('simb'); if(dsimb) dsimb.ontoggle = () => { S.ui = S.ui||{}; S.ui.simb = dsimb.open; save(); };
  checks.forEach((q,k)=>testBox(document.getElementById('c'+k), q));
  if(document.getElementById('cab')) abiertaBox(document.getElementById('cab'), extraAb[0]);
  document.getElementById('leido').onclick = e => { S.leidos[id] = Date.now(); save(); e.target.textContent = 'Tema marcado como estudiado ✓'; };
}
function formulas(){
  const f = [
   ['Unidades','100 kN/m² = 1 kp/cm² = 0,1 N/mm² = 0,1 MPa','Antes de operar con presiones.'],
   ['Peso específico','γagua = 10 kN/m³ ; γhormigón = 25 kN/m³','Pesos propios y presiones de agua.'],
   ['Granulometría','Cu = D60/D10 ; Cc = D30²/(D60·D10)','Graduación W/P.'],
   ['Cohesión sin drenaje','cu = qu/2','Arcillas a corto plazo.'],
   ['Área de zapata','A ≥ 1,10·N/qadm','Predimensionar zapata o pozo (N axil, qadm carga admisible).'],
   ['Canto de zapata','H ≥ V/2 ; ≥ 25 cm ; rec. ≥ 40 cm','V = vuelo desde la cara del pilar.'],
   ['Losa','ΣN·1,10/S ≤ qadm ; H(cm) ≥ 1,5·√N(kN) y ≥ L/10','Comprobar si vale una losa.'],
   ['Número de pilotes','n ≥ 1,10·N/Qtope ; s ≥ 3Ø ; borde ≥ 25 cm ; H ≥ Ø','Predimensionar encepado.'],
   ['Muros y pantallas','e ménsula H/10 ; gravedad H/3 ; sótano 25+5 ; pantalla apoyada 35+10 cm','Predimensionar espesores.'],
   ['Tensión vertical','σv = Q + Σ H·γ','Presión a una profundidad. ¡Obligatoria!'],
   ['Tensión horizontal','σh = σv·K (con agua: u + K·σ′v)','Empuje sobre contenciones. ¡Obligatoria!'],
   ['Terzaghi','σtotal = σefectiva + u ; u = Hw·10','Bajo el nivel freático. ¡Obligatoria!'],
   ['Sobrecarga','σh = Q·K','Carga en superficie. ¡Obligatoria!'],
   ['Coeficientes de empuje','K0 = 1−senφ ; Ka = (1−senφ)/(1+senφ) ; Kp = 1/Ka','Según se mueva o no la contención.'],
   ['Reconocimientos (CTE 3.2)','mínimo 3 puntos ; distancia ≤ dmáx (tabla 3.3) ; profundidad: aumento de tensión ≤ 10 % o 2 m + 0,3 m/planta en capa resistente','Preguntas teóricas del estudio geotécnico.'],['Resultantes','Triángulo E = 0,5·H²·γ·K (H/3) ; rectángulo E = H·Q·K (H/2)','Convertir presiones en fuerzas.'],
   ['Traslado a la base',"V′ = 1,10·Vk ; H′ = Hk ; M′ = Mk ± Hk·H",'Antes de cualquier comprobación.'],
   ['Excentricidad','e = ΣM/ΣV ; Aef = Lef·Bef ; Lef = L − 2e','Hundimiento con momento. ¡Obligatoria!'],
   ['Hundimiento','σ = V′/Aef ≤ qadm','qadm ya incluye γ = 3.'],
   ['Deslizamiento','Frmax = ΣV·tan(2φ/3) + c·Aef ≥ 1,5·ΣH','Fuerzas horizontales. ¡Obligatoria!'],
   ['Vuelco','0,9·Σ(Vi·di) ≥ 1,8·Σ(Ei·hi), momentos respecto al borde O (carga centrada: 0,9·ΣV·L/2 ≥ 1,8·ΣM)','Zapatas y muros. ¡Coeficientes del CTE!'],['Muro con forjado en cabeza','F·h·0,9 = ΣM·1,8 → F = 2·ΣM/h (ΣM respecto al centro de la base)','Fuerza en el forjado de un muro de sótano; decide si es tracción o compresión.'],
   ['Distorsión angular','β = δ/L','Asientos (ELS).'],
   ['Zapata con pilar descentrado','V = N + B·L·H·25 ; M = N·e ; e′ = M/V ; A′ = (B − 2e′)·L','Esfuerzos en la base y área efectiva.'],['Pilote traccionado','resistencia/metro = Q/L ; L = T/(0,70·Q/L)','Longitud a tracción de un pilote por fuste.'],['Reparto en pilotes','Vp = V/N ± M/(d·n) ; Hp = H/N','Pasar fuerzas del encepado a pilotes.'],
   ['Capacidad de pilote','Qp = Ap·Rpd ; Qf = Σ Af·Rfd ; Vp ≤ Qp+Qf ; tracción ≤ 0,70·Qf','Hundimiento y arrancamiento.'],
   ['Resistencias estimadas','Cohesivo Rpd=4,5qu, Rfd=qu/5 ; granular Rpd=400N, Rfd=20+2N','N = N_SPT.'],
   ['Flexión','M = Us·z ; z = 0,9d (zapatas) ó 0,75d (vigas) ; Us = As·fsd','Elementos flexibles. ¡Obligatoria!'],
   ['Momento límite','Mlim = 0,375·b·d²·fcd (ó 0,25)','Comprobar la sección. ¡Obligatoria!'],
   ['Bielas y tirantes','Td = (Nd/2)·(1/0,85d)·(L−a)/4 ; As = Td/fyd (≤400)','Zapatas rígidas v ≤ 2H.'],
   ['Armado mínimo','Zapatas/vigas 1,23 ‰·Ac ; muros 2 ‰ vertical (60 % cara traccionada)','Siempre comparar con el de cálculo.'],['Separación de barras','s (cm) = 100·AØ / As (mm²/m) ; 5 ≤ s ≤ 30 cm ; Ø12 113, Ø16 201, Ø20 314, Ø25 490 mm²','Pasar de mm²/m a «Ø cada s».'],
   ['Materiales','fcd = fck/1,5 ; fsd = fsk/1,15 ; Ed = 1,4·Ek','Antes de armar.']];
  $app.innerHTML = `<h1>Biblioteca de fórmulas</h1><p class="sub">Las marcadas «¡Obligatoria!» son las que la lista del profesor manda aprender.</p>
  <input id="busca" placeholder="Buscar (vuelco, pilote, empuje…)" style="width:100%;margin-bottom:14px">
  <div id="lista">${f.map(x=>{ const l = listaSimb({formula:x[1]}, mejorTema(x[1])); return `<div class="card"><b>${x[0]}</b><div class="formula">${x[1]}</div><small>Cuándo: ${x[2]}</small>${l?`<details class="simb" style="margin:10px 0 0;padding:8px 14px"><summary>Símbolos</summary>${l}</details>`:''}</div>`; }).join('')}</div>`;
  document.getElementById('busca').oninput = e => { const q = e.target.value.toLowerCase(); document.querySelectorAll('#lista .card').forEach(c => c.hidden = !c.textContent.toLowerCase().includes(q)); };
}

/* ---------- PRACTICAR ---------- */
function practicar(){
  const fallidas = Object.values(S.preg).filter(p=>p.ult===false).length;
  $app.innerHTML = `<h1>Practicar</h1><p class="sub">Preguntas construidas sobre la lista de conceptos prioritarios.</p>
  <div class="grid"><a class="card" href="#test/todos"><b>Test</b><br><small>${Q.length} preguntas de cuatro opciones</small></a>
  <a class="card" href="#test/errores"><b>Repasar mis errores</b><br><small>${fallidas} pendientes</small></a>
  <a class="card" href="#abiertas"><b>Preguntas abiertas</b><br><small>${AB.length} con corrección</small></a>
  <a class="card" href="#mezcla"><b>Ejercicio sorpresa</b><br><small>Sin pistas, tipo al azar</small></a></div>
  <h2>Test por tema</h2><div class="fila">${TEMAS.map((t,i)=>`<a class="btn" href="#test/${t.id}">${i+1}. ${corto(t)}</a>`).join('')}</div>
  <h2>Ejercicios numéricos</h2><p class="sub">Para cada tipo: ejemplo resuelto → guiado → independiente. Cambian los números cada vez.</p>
  <div class="grid">${EJERCICIOS.slice().sort((a,b)=>(b.ex?1:0)-(a.ex?1:0)).map(e=>{ const r=S.ej[e.id]; return `<a class="card" href="#ej/${e.id}"><b>${e.nombre}</b><br><small>${r?`${r.ok}/${r.n} independientes correctos`:'Sin hacer'}</small><br>${dominaEj(e.id)?tag('Dominado'):r?tag('En proceso'):tag('Pendiente')}</a>`; }).join('')}</div>`;
}
function test(f){
  let pool = f==='errores' ? Q.concat(AB).filter(q=>S.preg[q.id] && S.preg[q.id].ult===false) : f==='todos' ? Q : Q.filter(q=>q.t===f);
  // primero las no vistas y las falladas
  const peso = q => { const p = S.preg[q.id]; return !p ? 0 : p.ult===false ? 1 : 2 + p.n; };
  pool = barajar(pool).sort((a,b)=>peso(a)-peso(b));
  if(!pool.length){ $app.innerHTML = f==='errores' ? '<h1>Nada pendiente</h1><p>No tienes errores por repasar. <a href="#practicar">Volver</a></p>' : '<h1>Sin preguntas</h1><p>Este tema es un anexo fuera de la lista prioritaria y no tiene preguntas de examen. <a href="#practicar">Volver</a></p>'; return; }
  let i = 0, ok = 0, hechas = 0;
  const pinta = () => {
    const q = pool[i];
    $app.innerHTML = `<h1>${f==='errores'?'Repaso de errores':'Test'}</h1><p class="sub">Pregunta ${i+1} de ${pool.length} · ${ok}/${hechas} correctas · ${corto(tema(q.t))}</p>
    <div class="card" id="q"></div><div class="fila"><button class="p" id="sig">Siguiente</button><a class="btn" href="#practicar">Terminar</a></div>`;
    if(q.puntos) abiertaBox(document.getElementById('q'), q);
    else testBox(document.getElementById('q'), q, r => { hechas++; if(r) ok++; });
    document.getElementById('sig').onclick = () => { vaciar(); i = (i+1) % pool.length; pinta(); };
  };
  pinta();
}
function abiertas(){
  const orden = barajar(AB).sort((a,b)=>((S.preg[a.id]||{}).n||0)-((S.preg[b.id]||{}).n||0));
  $app.innerHTML = `<h1>Preguntas abiertas</h1><p class="sub">Contesta sin mirar; luego compara.</p>${orden.map((a,i)=>`<div class="card" id="ab${i}"></div>`).join('')}`;
  orden.forEach((a,i)=>abiertaBox(document.getElementById('ab'+i), a));
}

/* ---------- EJERCICIOS ---------- */
function ejercicio(id, modo){
  const e = EJ(id); if(!e) return practicar();
  modo = modo || 'resuelto';
  const sol = gen(e);
  const r = ejReg(id);
  $app.innerHTML = `<small>${corto(tema(e.t))} · <a href="#tema/${e.t}">ver teoría</a></small><h1>${e.nombre}</h1>
  <div class="fila" style="margin-bottom:18px">${[['resuelto','1. Ejemplo resuelto'],['guiado','2. Guiado'],['solo','3. Independiente']].map(([m,n])=>`<button class="${m===modo?'p':''}" data-m="${m}">${n}</button>`).join('')}</div>
  <div class="card">${sol.fig||""}<p>${sol.enun}</p><div id="zona"></div></div>
  <p><small>Se considera dominado con 3 aciertos independientes seguidos, repartidos en al menos dos momentos separados 30 minutos o más. Racha actual: ${r.racha.length}${dominaEj(id)?' · DOMINADO':''}.</small></p>
  <p><small>Puedes escribir decimales con coma o punto. Tolerancia de redondeo ±1,5 %.</small></p>`;
  $app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>ejercicio(id,b.dataset.m));
  const z = document.getElementById('zona');
  const otro = `<div class="fila"><button class="p" id="otro">Otro con datos nuevos</button></div>`;
  const ligaOtro = m => { const b = document.getElementById('otro'); if(b) b.onclick = () => ejercicio(id, m); };
  if(modo==='resuelto'){ z.innerHTML = desarrollo(sol) + `<div class="fila"><button id="otro">Otro ejemplo</button><button class="p" id="g">Ahora yo, con ayuda</button></div>`; ligaOtro('resuelto'); document.getElementById('g').onclick=()=>ejercicio(id,'guiado'); }
  else if(modo==='guiado') guiado(z, id, sol, otro, ligaOtro);
  else independiente(z, id, sol, otro, ligaOtro);
}
function guiado(z, id, sol, otro, ligaOtro){
  let k = 0, intentos = 0;
  z.innerHTML = `<p><b>Datos:</b> ${sol.datos.join(' · ')}</p><p><b>Se pide:</b> ${sol.pide}</p><p><b>Por qué esta fórmula:</b> ${sol.porque}</p><details class="simb" open><summary>Símbolos que intervienen</summary>${listaSimb(sol, sol.tema)}</details><p><b>Fórmula:</b></p><div class="formula">${sol.formula}</div><div id="ps"></div>`;
  const ps = document.getElementById('ps');
  const paso = () => {
    const st = sol.pasos[k];
    const d = document.createElement('div'); d.className = 'fb';
    d.innerHTML = `<b>Paso ${k+1} de ${sol.pasos.length}: ${st.q}</b><div class="fila">${entrada(st,k)}<button class="p">Comprobar</button><button class="pista">Ver sustitución</button></div><div class="res"></div>`;
    ps.appendChild(d);
    const inp = d.querySelector('[data-i]'), res = d.querySelector('.res');
    d.querySelector('.pista').onclick = () => res.innerHTML = `<div class="formula">${st.calc}</div>`;
    const comprobar = () => {
      if(esOk(inp.value, st)){
        res.innerHTML = `<p class="bien">Correcto: ${st.calc} = <b>${fv(st)}</b></p>`;
        d.querySelectorAll('button,input,select').forEach(x=>x.disabled=true);
        k++; intentos = 0;
        if(k < sol.pasos.length) paso();
        else { ejReg(id).guiado++; save(); ps.insertAdjacentHTML('beforeend', `<p><b>Interpretación:</b> ${sol.interp}</p>` + otro + `<div class="fila"><button id="solo">Probar solo, sin pistas</button></div>`); ligaOtro('guiado'); document.getElementById('solo').onclick=()=>ejercicio(id,'solo'); }
      } else {
        intentos++;
        const [cat,msg] = diagnostico(inp.value, st, sol);
        if(intentos===1) regError(cat);
        res.innerHTML = `<p class="mal"><b>${CATS[cat]}.</b> ${msg}</p><small>${AYUDA[cat]}</small>` + (intentos>=2?`<div class="formula">${st.calc} = ${fv(st)}</div><small>Escríbelo tú para continuar.</small>`:'');
      }
    };
    d.querySelector('button.p').onclick = comprobar;
    inp.onkeydown = ev => { if(ev.key==='Enter') comprobar(); };
    if(k) inp.focus({preventScroll:true});
  };
  paso();
}
function independiente(z, id, sol, otro, ligaOtro){
  const fin = sol.pasos.filter(p=>p.f);
  z.innerHTML = `${fin.map((st,i)=>`<div class="fila"><span style="min-width:240px">${st.q}</span>${entrada(st,i)}</div>`).join('')}<div class="fila"><button class="p" id="ent">Entregar</button></div><div id="res"></div>`;
  document.getElementById('ent').onclick = ev => {
    const vals = fin.map((_,i)=>z.querySelector(`[data-i="${i}"]`).value);
    if(vals.every(v=>v==='')) return;
    ev.target.disabled = true;
    z.querySelectorAll('input,select').forEach(x=>x.disabled=true);
    const mal = fin.map((st,i)=>({st,v:vals[i]})).filter(x=>!esOk(x.v,x.st));
    regEj(id, !mal.length);
    let h = '';
    if(!mal.length) h = `<div class="fb bien"><b>Todo correcto.</b> ${sol.interp}<br>${dominaEj(id)?'Procedimiento dominado.':'Vuelve más tarde y repítelo con otros datos para darlo por dominado.'}</div>`;
    else { const [cat,msg] = diagnostico(mal[0].v, mal[0].st, sol); regError(cat);
      h = `<div class="fb mal"><b>Fallo en «${mal[0].st.q}» — ${CATS[cat]}.</b> ${msg}<br><small>${AYUDA[cat]}</small><br><b>Cómo reconocerlo:</b> ${sol.porque}</div><h3>Desarrollo completo</h3>${desarrollo(sol)}`; }
    document.getElementById('res').innerHTML = h + otro; ligaOtro('solo');
  };
}
function mezcla(){
  const cand = barajar(EJERCICIOS.filter(e=>!dominaEj(e.id)));
  const pend = cand.sort((a,b)=>((S.ej[a.id]||{}).ok||0)-((S.ej[b.id]||{}).ok||0)).slice(0,5);
  const e = barajar(pend.length?pend:EJERCICIOS)[0];
  ejercicio(e.id,'solo');
  document.querySelector('#app h1').textContent = 'Ejercicio sorpresa';
  document.querySelector('#app small').textContent = 'Identifica tú el procedimiento';
  document.querySelectorAll('[data-m]').forEach(b=>b.parentNode.hidden=true);
  $app.insertAdjacentHTML('beforeend','<div class="fila"><button id="sorp">Otro tipo al azar</button></div>');
  document.getElementById('sorp').onclick = mezcla;
}

/* ---------- SIMULACRO ---------- */
let sim = null;
function simulacro(){
  if(sim && !sim.fin) return pintaSim();
  $app.innerHTML = `<h1>Simulacro</h1><p class="sub">Una pregunta por pantalla, sin soluciones hasta entregar.</p>
  <div class="card"><h2 style="margin-top:0">Tipo test (tu previsión)</h2><p>Mayoría de preguntas tipo test, pocas abiertas y pocos problemas, repartidos por los temas de la lista prioritaria. Nota: test 60 %, abiertas 20 %, problemas 20 %. Los fallos no restan.</p>
  <div class="fila"><button class="p" data-n="30,3,3">Completo (36 preguntas)</button><button data-n="16,2,2">Corto (20 preguntas)</button></div></div>
  <div class="card"><h2 style="margin-top:0">Modelo examen 2 (curso 2025/2026)</h2><p>Mismo formato que el examen de las páginas 6–7: 15 preguntas que valen igual (4 teóricas y 11 de cálculo), 120 minutos, sin apuntes. Los números cambian cada vez.</p><div class="fila"><button class="p" data-m="ex2">Empezar modelo examen 2</button></div></div>
  <div class="card"><h2 style="margin-top:0">Modelo examen 1 · parte teórica</h2><p>Como la página 5: 8 preguntas de igual valor (curva granulométrica + 7 teóricas).</p><div class="fila"><button data-m="ex1">Empezar modelo examen 1</button></div></div>
  ${S.sim.length?`<div class="card"><b>Anteriores</b>${S.sim.slice().reverse().map(s=>`<div>${new Date(s.f).toLocaleString('es-ES')} · ${({test:'tipo test',ex1:'modelo examen 1',ex2:'modelo examen 2'})[s.tipo||'test']} — <b>${fmtNum(s.nota,1)}</b>/10</div>`).join('')}</div>`:''}`;
  $app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{ crearSim(...b.dataset.n.split(',').map(Number)); pintaSim(); });
  $app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ crearModelo(b.dataset.m); pintaSim(); });
}
function elegir(pool, n){
  // menos vistas primero, rotando temas
  const vistas = q => (S.preg[q.id]||{}).n || 0;
  const porTema = {};
  barajar(pool).sort((a,b)=>vistas(a)-vistas(b)).forEach(q=>(porTema[q.t]=porTema[q.t]||[]).push(q));
  const temas = barajar(Object.keys(porTema).filter(t=>t!=='t17'));
  const out = [];
  while(out.length < n && temas.some(t=>porTema[t].length)) for(const t of temas){ if(out.length<n && porTema[t].length) out.push(porTema[t].shift()); }
  return out;
}
function crearSim(nt, na, nn){
  const items = elegir(Q, nt).map(q=>({tipo:'test', q, t:q.t, ops:barajar(q.ops), r:''}));
  elegir(AB, na).forEach(a=>items.push({tipo:'abierta', q:a, t:a.t, r:''}));
  const prior = ['zapata','npilotes','tensiones','agua','empujes','hundimiento','desliz','vuelco','reparto','flexion','bielas','mlim','barras','base'];
  barajar(prior).sort((a,b)=>((S.ej[a]||{}).enSim||0)-((S.ej[b]||{}).enSim||0)).slice(0,nn).forEach(id=>{ ejReg(id).enSim=(ejReg(id).enSim||0)+1; const sol=gen(EJ(id)); items.push({tipo:'num', e:EJ(id), sol, t:EJ(id).t, r:sol.pasos.filter(p=>p.f).map(()=>'')}); });
  save();
  sim = {items:barajar(items.filter(x=>x.tipo==='test')).concat(items.filter(x=>x.tipo!=='test')), i:0, fin:false};
}
// Modelos de los exámenes anteriores: preguntas en el mismo orden y peso igual
const MODELOS = {
  ex2: ['A:Indica los coeficientes de seguridad','A:¿Qué cambia en el terreno cuando está por debajo','A:Da valores aproximados','N:sobrecarga','N:zapdesc','N:encepado6','N:murovuelco','N:pilotetrac','A:Dibuja (describe) los diagramas','N:murodesliz','N:muroarmado','N:zapdescarm','N:muroforjado','N:puntera','N:hundimiento'],
  ex1: ['N:curva','A:¿Qué número mínimo de reconocimientos','A:Da valores aproximados','A:Explica qué es la carga tope','A:Explica los tipos de vigas de cimentación','A:¿Cuándo hay que arriostrar los encepados','A:¿Qué interesa saber de un suelo','A:Explica la diferencia entre un sondeo']
};
function crearModelo(m){
  const items = MODELOS[m].map(x => { const [k,v] = [x[0], x.slice(2)];
    if(k==='A'){ const a = AB.find(q=>q.q.startsWith(v)); return {tipo:'abierta', q:a, t:a.t, r:''}; }
    const sol = gen(EJ(v)); return {tipo:'num', e:EJ(v), sol, t:EJ(v).t, r:sol.pasos.filter(p=>p.f).map(()=>'')}; });
  sim = {items, i:0, fin:false, igual:true, modelo:m};
}
const respondida = it => it.tipo==='num' ? it.r.some(v=>v!=='') : it.r.trim()!=='';
function pintaSim(){
  const it = sim.items[sim.i], n = sim.items.length;
  let cuerpo;
  if(it.tipo==='test') cuerpo = `<p><b>${it.q.q}</b></p>${it.ops.map((o,k)=>`<button class="op ${it.r===o?'sel':''}" data-o="${k}">${o}</button>`).join('')}`;
  else if(it.tipo==='abierta') cuerpo = `<p><b>${it.q.q}</b></p><textarea id="ta">${esc(it.r)}</textarea>`;
  else cuerpo = `${it.sol.fig||''}<p>${it.sol.enun}</p>${it.sol.pasos.filter(p=>p.f).map((st,k)=>`<div class="fila"><span style="min-width:240px">${st.q}</span>${entrada(st,k,it.r[k])}</div>`).join('')}`;
  $app.innerHTML = `<h1>Simulacro</h1><p class="sub">Pregunta ${sim.i+1} de ${n} · ${sim.items.filter(respondida).length} respondidas</p>${barra((sim.i+1)/n)}
  <div class="nums">${sim.items.map((x,k)=>`<button data-go="${k}" class="${respondida(x)?'resp':''} ${k===sim.i?'act':''}">${k+1}</button>`).join('')}</div>
  <div class="card">${cuerpo}${respondida(it)?'<div class="fila"><button id="borrar">Dejar en blanco</button></div>':''}</div>
  <div class="fila"><button id="ant" ${sim.i?'':'disabled'}>← Anterior</button><button id="sig" ${sim.i<n-1?'':'disabled'}>Siguiente →</button><button class="p" id="fin">Finalizar y entregar</button></div>`;
  $app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ it.r = it.ops[b.dataset.o]; pintaSim(); });
  const ta = document.getElementById('ta'); if(ta) ta.oninput = () => it.r = ta.value;
  if(it.tipo==='num') $app.querySelectorAll('[data-i]').forEach(x=>x.oninput=x.onchange=()=>it.r[x.dataset.i]=x.value);
  $app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{ sim.i=+b.dataset.go; pintaSim(); });
  const bo = document.getElementById('borrar'); if(bo) bo.onclick = () => { it.r = it.tipo==='num' ? it.r.map(()=>'') : ''; pintaSim(); };
  document.getElementById('ant').onclick = () => { sim.i--; pintaSim(); };
  document.getElementById('sig').onclick = () => { sim.i++; pintaSim(); };
  const fin = document.getElementById('fin');
  fin.onclick = () => { const blancas = sim.items.filter(x=>!respondida(x)).length;
    if(!fin.dataset.ok){ fin.dataset.ok=1; fin.textContent = blancas?`Quedan ${blancas} en blanco. Pulsa otra vez para entregar`:'Pulsa otra vez para confirmar'; return; }
    entregar(); };
}
function entregar(){
  sim.fin = true;
  const porTipo = {}, porTema = {};
  let ac=0, er=0, bl=0;
  const html = sim.items.map((it,k)=>{
    let p = 0, det = ''; const blanco = !respondida(it);
    if(it.tipo==='test'){ p = it.r===it.q.ok ? 1 : 0; if(!blanco) regPreg(it.q.id, it.t, !!p);
      det = `<p><b>${it.q.q}</b></p><p>Tu respuesta: ${blanco?'en blanco':it.r}<br>Correcta: <b>${it.q.ok}</b></p><p>${it.q.exp}</p>`; }
    else if(it.tipo==='abierta'){ const c = corregirAbierta(it.q, it.r); p = blanco?0:c.nota; if(!blanco) regPreg(it.q.id, it.t, p>=0.6);
      det = `<p><b>${it.q.q}</b></p><p>Tu respuesta: ${blanco?'en blanco':esc(it.r)}</p>${htmlAbierta(it.q,c)}`; }
    else { const fin = it.sol.pasos.filter(x=>x.f); const oks = fin.map((st,i)=>esOk(it.r[i],st)); p = oks.filter(Boolean).length/fin.length;
      if(!blanco) regEj(it.e.id, p===1);
      let diag = ''; const j = oks.indexOf(false);
      if(!blanco && j>=0){ const [cat,msg] = diagnostico(it.r[j], fin[j], it.sol); regError(cat); diag = `<div class="fb mal"><b>${fin[j].q} — ${CATS[cat]}.</b> ${msg}</div>`; }
      det = `${it.sol.fig||''}<p>${it.sol.enun}</p><p>${fin.map((st,i)=>`${st.q}: tú ${esc(it.r[i]||'—')} · correcto <b>${fv(st)}</b> ${oks[i]?'✓':'✗'}`).join('<br>')}</p>${diag}<details><summary>Ver desarrollo paso a paso</summary>${desarrollo(it.sol)}</details>`; }
    const t = porTipo[it.tipo] || (porTipo[it.tipo]=[0,0]); t[0]+=p; t[1]++;
    const tm = porTema[it.t] || (porTema[it.t]=[0,0]); tm[0]+=p; tm[1]++;
    const estado = blanco?'Sin responder':p===1?'Acierto':p>=0.6&&it.tipo==='abierta'?'Acierto':'Error';
    if(blanco) bl++; else if(estado==='Acierto') ac++; else er++;
    return `<div class="card"><small class="${estado==='Acierto'?'bien':'mal'}">${k+1}. ${estado} · ${corto(tema(it.t))}</small>${det}</div>`;
  }).join('');
  const pesos = {test:0.6, abierta:0.2, num:0.2}; let s=0, w=0;
  for(const k in porTipo){ s += pesos[k]*porTipo[k][0]/porTipo[k][1]; w += pesos[k]; }
  const nota = sim.igual ? 10*Object.values(porTipo).reduce((a,v)=>a+v[0],0)/sim.items.length : 10*s/w;
  S.sim.push({f:Date.now(), nota, ac, er, bl, temas:porTema, tipo:sim.modelo||'test'}); save();
  const flojos = Object.entries(porTema).filter(([,v])=>v[0]/v[1]<0.6).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);
  $app.innerHTML = `<h1>Resultado</h1><div class="card"><div class="grande">${fmtNum(nota,1)} <small>/ 10</small></div>${ac} aciertos · ${er} errores · ${bl} sin responder</div>
  <div class="card"><b>Por tema</b>${Object.entries(porTema).map(([t,v])=>`<div>${corto(tema(t))}: ${pct(v[0],v[1])} %${barra(v[0]/v[1])}</div>`).join('')}</div>
  <div class="card"><b>Qué repasar</b>${flojos.length?`<ul>${flojos.map(([t])=>`<li><a href="#tema/${t}">${corto(tema(t))}</a> — relee «Qué debo recordar» y haz su test (<a href="#test/${t}">aquí</a>)${EJERCICIOS.filter(e=>e.t===t).map(e=>`, <a href="#ej/${e.id}">${e.nombre}</a>`).join('')}</li>`).join('')}</ul>`:'<p>Ningún tema por debajo del 60 %. Repite otro día para consolidar.</p>'}</div>
  <div class="fila"><button class="p" id="nuevo">Nuevo simulacro</button></div><h2>Corrección</h2>${html}`;
  document.getElementById('nuevo').onclick = () => { sim=null; simulacro(); window.scrollTo(0,0); };
  window.scrollTo(0,0);
}

/* ---------- PROGRESO ---------- */
function progreso(){
  const ps = Object.values(S.preg); const tot = ps.reduce((a,p)=>a+p.n,0), ok = ps.reduce((a,p)=>a+p.ok,0);
  const ejn = Object.values(S.ej).reduce((a,r)=>a+r.n,0), ejok = Object.values(S.ej).reduce((a,r)=>a+r.ok,0);
  const falladas = Q.concat(AB).filter(q=>S.preg[q.id]).map(q=>({q,f:S.preg[q.id].n-S.preg[q.id].ok})).filter(x=>x.f>0).sort((a,b)=>b.f-a.f).slice(0,8);
  $app.innerHTML = `<h1>Mi progreso</h1><p class="sub">Se guarda en este navegador.</p>
  <div class="grid"><div class="card"><div class="grande">${TEMAS.filter(t=>S.leidos[t.id]).length}/${TEMAS.length}</div>temas estudiados</div>
  <div class="card"><div class="grande">${tot}</div>preguntas realizadas · ${pct(ok,tot)} % aciertos</div>
  <div class="card"><div class="grande">${ejok}/${ejn}</div>ejercicios independientes resueltos</div>
  <div class="card"><div class="grande">${EJERCICIOS.filter(e=>dominaEj(e.id)).length}/${EJERCICIOS.length}</div>procedimientos dominados</div></div>
  <h2>Temas</h2><div class="card">${TEMAS.map(t=>{const x=ps.filter(p=>p.t===t.id), n=x.reduce((a,p)=>a+p.n,0); return `<div><a href="#tema/${t.id}">${corto(t)}</a> ${tag(estadoTema(t.id))} <small>${n?pct(x.reduce((a,p)=>a+p.ok,0),n)+' % en '+n+' respuestas':''}</small></div>`;}).join('')}
  <p><small>Dominado = leído, 5 o más preguntas en ocasiones distintas con 80 % de aciertos recientes y sus ejercicios dominados.</small></p></div>
  <h2>Errores frecuentes</h2><div class="card">${Object.entries(S.errCat).sort((a,b)=>b[1]-a[1]).map(([c,n])=>`<div>${CATS[c]}: <b>${n}</b> — <small>${AYUDA[c]}</small></div>`).join('')||'<p>Aún no hay errores de cálculo registrados.</p>'}
  ${falladas.length?`<h3>Preguntas más falladas</h3><ul>${falladas.map(x=>`<li>${x.q.q} <small>(${x.f})</small></li>`).join('')}</ul><a class="btn" href="#test/errores">Repasar</a>`:''}</div>
  <h2>Evolución de simulacros</h2><div class="card">${S.sim.map((s,i)=>`<div>${i+1}. ${new Date(s.f).toLocaleDateString('es-ES')} · ${({test:'tipo test',ex1:'modelo examen 1',ex2:'modelo examen 2'})[s.tipo||'test']} — <b>${fmtNum(s.nota,1)}</b>${barra(s.nota/10)}</div>`).join('')||'<p>Todavía no has hecho ninguno.</p>'}</div>
  <div class="fila"><button id="exp">Exportar copia</button><label class="btn">Importar copia<input type="file" id="imp" accept=".json" hidden></label><button id="reset">Borrar progreso</button></div>`;
  document.getElementById('exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})); a.download = 'progreso-cimentaciones.json'; a.click(); };
  document.getElementById('imp').onchange = e => { const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if(!d.preg) throw 0; S = Object.assign(vacio(), d); save(); progreso(); } catch(_) { alert('Ese archivo no es una copia válida.'); } }; r.readAsText(e.target.files[0]); };
  const rs = document.getElementById('reset'); rs.onclick = () => { if(!rs.dataset.ok){ rs.dataset.ok=1; rs.textContent='Pulsa otra vez: se borra todo'; return; } S = vacio(); save(); progreso(); };
}

/* ---------- navegación ---------- */
function vaciar(){ pendientes.forEach(f=>f()); pendientes = []; }
function ruta(){
  vaciar();
  const [p, a] = location.hash.slice(1).split('/');
  const rutas = {examen, fuentes, aprender, practicar, simulacro, progreso, formulas, abiertas, mezcla, tema:()=>verTema(a), test:()=>test(a||'todos'), ej:()=>ejercicio(a)};
  (rutas[p] || inicio)();
  const sec = {examen:'aprender', fuentes:'aprender', tema:'aprender', formulas:'aprender', test:'practicar', abiertas:'practicar', ej:'practicar', mezcla:'practicar'}[p] || p;
  document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('activo', x.getAttribute('href')==='#'+sec));
  window.scrollTo(0,0);
}
window.__estado = () => ({sim}); // solo lectura, para pruebas
window.addEventListener('hashchange', ruta);
window.addEventListener('pagehide', vaciar);
ruta();
})();
