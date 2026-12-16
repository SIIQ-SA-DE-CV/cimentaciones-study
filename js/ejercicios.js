// Cada ejercicio: rand() crea datos coherentes; solve(p) aplica las fórmulas de los apuntes.
(function(){
const R = (a,b,s=1) => +(a + Math.floor(Math.random()*(Math.round((b-a)/s)+1))*s).toFixed(4);
const P = a => a[Math.floor(Math.random()*a.length)];
const n = (x,d=2) => (+x.toFixed(d)).toLocaleString('es-ES',{maximumFractionDigits:d, useGrouping:Math.abs(x)>=1000});
const rad = g => g*Math.PI/180;
// paso: q = qué se calcula, calc = sustitución y operaciones, val = resultado, u = unidad, f = resultado final
const S = (q,calc,val,u,o={}) => Object.assign({q,calc,val,u,d:2},o);
const SN = (q,calc,cumple) => ({q,calc,val:cumple?'Cumple':'No cumple',u:'',opts:['Cumple','No cumple'],f:true});

const EJ = [
{id:'unidades', t:'t1', nombre:'Conversión de unidades de presión',
 rand:()=>({v:R(50,450,25), de:P(['MPa','kp','kN'])}),
 solve(p){ const kn=p.v; const dado = p.de==='MPa'? n(kn/1000,3)+' MPa' : p.de==='kp'? n(kn/100,2)+' kp/cm²' : n(kn)+' kN/m²';
  const pasos = p.de==='kN' ? [S('Pasa a kp/cm²',`${n(kn)} / 100`,kn/100,'kp/cm²',{f:true}), S('Pasa a MPa',`${n(kn)} / 1000`,kn/1000,'MPa',{d:3,f:true})]
   : [S('Pasa a kN/m²', p.de==='MPa'?`${n(kn/1000,3)} · 1000`:`${n(kn/100,2)} · 100`, kn,'kN/m²',{f:true})];
  return {enun:`El estudio geotécnico indica una carga admisible de <b>${dado}</b>. Conviértela.`, datos:[dado], pide:'La misma presión en otra unidad.', formula:'100 kN/m² = 1 kp/cm² = 0,1 MPa', porque:'El enunciado da una presión y las fórmulas de la asignatura trabajan en kN y m.', pasos, interp:'Es la misma presión escrita de otra forma. Antes de dividir N entre qadm, pon todo en kN y m.',
   traps:[[kn*100,'unidades','Multiplicaste por el factor al revés.'],[kn/10,'unidades','Revisa: 100 kN/m² = 1 kp/cm².']]}; }},

{id:'clasif', t:'t3', nombre:'Granulometría: Cu, Cc y graduación',
 rand:()=>{ const d10=P([0.1,0.2,0.25]); const cu=P([3,4,5,8,10,12]); const cc=P([0.8,1.5,2,2.5]); const d60=+(d10*cu).toFixed(3); const d30=+Math.sqrt(cc*d60*d10).toFixed(3); return {d10,d30,d60,s:P(['arena','grava'])}; },
 solve(p){ const cu=+(p.d60/p.d10).toFixed(6), cc=p.d30*p.d30/(p.d60*p.d10); const lim=p.s==='arena'?6:4; const bien=!(cu<lim||cc>3||cc<1);
  return {enun:`De la granulometría de una <b>${p.s}</b> (con menos del 5 % de finos): D10 = ${n(p.d10,3)} mm, D30 = ${n(p.d30,3)} mm, D60 = ${n(p.d60,3)} mm. Calcula Cu y Cc e indica su símbolo USCS.`, datos:[`D10 = ${n(p.d10,3)}`,`D30 = ${n(p.d30,3)}`,`D60 = ${n(p.d60,3)}`,`Suelo: ${p.s}`], pide:'Cu, Cc y clasificación.', formula:'Cu = D60/D10 ;  Cc = D30²/(D60·D10) ; mal graduado si Cu < '+lim+' o Cc fuera de 1–3', porque:'Te dan diámetros D10, D30 y D60: son los datos de los coeficientes de graduación.',
  pasos:[S('Coeficiente de uniformidad Cu',`${n(p.d60,3)} / ${n(p.d10,3)}`,cu,'',{f:true}), S('Coeficiente de curvatura Cc',`${n(p.d30,3)}² / (${n(p.d60,3)} · ${n(p.d10,3)})`,cc,'',{f:true}),
   {q:'Símbolo USCS',calc:`Cu ${cu>=lim?'≥':'<'} ${lim} y Cc = ${n(cc)} → ${bien?'bien':'mal'} graduado`,val:(p.s==='arena'?'S':'G')+(bien?'W':'P'),u:'',opts:['SW','SP','GW','GP'],f:true}],
  interp:bien?'Bien graduado (W): hay granos de muchos tamaños que se encajan.':'Mal graduado (P): granos muy parecidos entre sí.', traps:[[p.d10/p.d60,'formula','Cu es D60/D10, no al revés.']]}; }},

{id:'zapata', t:'t6', nombre:'Predimensionar una zapata cuadrada',
 rand:()=>({N:R(300,1800,50), q:P([100,150,200,250,300]), a:P([0.3,0.4,0.5])}),
 solve(p){ const A=1.1*p.N/p.q, B=Math.sqrt(A), V=(B-p.a)/2, H=Math.max(V/2,0.4);
  return {enun:`Un pilar de ${n(p.a*100)}×${n(p.a*100)} cm transmite un axil N = ${n(p.N)} kN a un terreno con qadm = ${p.q} kN/m². Predimensiona una zapata cuadrada (considera el peso propio de la zapata y el canto recomendado).`, datos:[`N = ${n(p.N)} kN`,`qadm = ${p.q} kN/m²`,`pilar ${n(p.a,2)} m`,'peso propio ≈ 10 %'], pide:'Área, lado y canto.', formula:'A = 1,10·N/qadm ; B = √A ; V = (B − a)/2 ; H ≥ V/2 y ≥ 0,40 m', porque:'Te dan un axil y una carga admisible: es la comprobación de hundimiento N/S ≤ qadm despejando S.',
  pasos:[S('Área necesaria (despeja A de σ = N/A)',`1,10 · ${n(p.N)} / ${p.q}`,A,'m²',{f:true}), S('Lado de la zapata cuadrada',`√${n(A)}`,B,'m',{f:true}), S('Vuelo V',`(${n(B)} − ${n(p.a)}) / 2`,V,'m'), S('Canto H (el mayor entre V/2 y 0,40)',`máx(${n(V)}/2 ; 0,40)`,H,'m',{f:true})],
  interp:`Zapata de unos ${n(Math.ceil(B*10-1e-9)/10,1)} × ${n(Math.ceil(B*10-1e-9)/10,1)} m (redondeando hacia arriba) y canto ${n(H)} m.`,
  traps:[[p.N/p.q,'datos','Olvidaste el 10 % de peso propio del cimiento.'],[p.q/(1.1*p.N),'despeje','Despejaste al revés: A = N/qadm.'],[V/2,'datos','El canto recomendado no baja de 0,40 m.'],[B/4,'sustitucion','El vuelo se mide desde la cara del pilar: (B − a)/2.']]}; }},

{id:'npilotes', t:'t7', nombre:'Número de pilotes',
 rand:()=>{ const d=P([[30,283],[35,385],[45,636],[55,950],[65,1327]]); return {D:d[0],Q:d[1],N:R(Math.round(d[1]*1.4/10)*10, d[1]*5, 10)}; },
 solve(p){ const r=1.1*p.N/p.Q, k=Math.ceil(r-1e-9), s=3*p.D/100;
  return {enun:`Un pilar transmite N = ${n(p.N)} kN. Se usan pilotes perforados Ø${p.D} cm con tope estructural ${n(p.Q)} kN. Indica cuántos pilotes necesitas (contando el peso del encepado) y la separación mínima entre ejes.`, datos:[`N = ${n(p.N)} kN`,`Qtope = ${n(p.Q)} kN`,`Ø = ${p.D} cm`,'peso encepado ≈ 10 %'], pide:'Nº de pilotes y separación.', formula:'Nº ≥ 1,10·N / Qtope (redondear hacia arriba) ; s ≥ 3·Ø', porque:'Te dan el axil y el tope de cada pilote: el axil se reparte entre pilotes.',
  pasos:[S('Cociente axil total / tope',`1,10 · ${n(p.N)} / ${n(p.Q)}`,r,''), S('Número de pilotes (entero hacia arriba)',`redondear ${n(r)} hacia arriba`,k,'pilotes',{int:true,f:true}), S('Separación mínima entre ejes',`3 · ${n(p.D/100)}`,s,'m',{f:true})],
  interp:`${k} pilotes, cada uno con ${n(1.1*p.N/k,0)} kN ≤ ${n(p.Q)} kN.`,
  traps:[[Math.floor(r),'operaciones','Se redondea siempre hacia arriba: con menos pilotes se supera el tope.'],[Math.ceil(p.N/p.Q),'datos','Olvidaste el peso del encepado (10 %).'],[2*p.D/100,'formula','2·Ø es la separación en pantallas; en encepados es 3·Ø.'],[3*p.D,'unidades','Pon la separación en metros.']]}; }},

{id:'losa', t:'t6', nombre:'¿Vale una losa?',
 rand:()=>({np:R(8,24,2), N:R(300,1200,100), S:R(150,600,50), q:P([100,150,200]), L:R(4,7,0.5)}),
 solve(p){ const sig=p.np*p.N*1.1/p.S, h1=1.5*Math.sqrt(p.N), h2=p.L*10, H=Math.max(h1,h2,40);
  return {enun:`Una parcela de ${p.S} m² (toda ocupada por la losa) recibe ${p.np} pilares de ${n(p.N)} kN cada uno, con peor luz entre pilares ${n(p.L)} m y qadm = ${p.q} kN/m². Comprueba el hundimiento y predimensiona el canto.`, datos:[`${p.np} pilares × ${n(p.N)} kN`,`S = ${p.S} m²`,`luz = ${n(p.L)} m`,`qadm = ${p.q}`], pide:'Presión, si cumple y canto H.', formula:'σ = ΣN·1,10/S ≤ qadm ; H(cm) ≥ máx(1,5·√N ; L/10 ; 40)', porque:'Una losa recoge todos los pilares: se suman los axiles.',
  pasos:[S('Presión sobre el terreno',`${p.np} · ${n(p.N)} · 1,10 / ${p.S}`,sig,'kN/m²',{f:true}), SN('¿Cumple σ ≤ qadm?',`${n(sig)} frente a ${p.q}`,sig<=p.q), S('Canto por axil 1,5·√N',`1,5 · √${n(p.N)}`,h1,'cm'), S('Canto adoptado (el mayor)',`máx(${n(h1)} ; ${n(h2)} ; 40)`,H,'cm',{f:true})],
  interp: sig<=p.q?'La losa transmite menos presión que la admisible: vale.':'La losa no basta: habría que ir a pilotes o mejorar el terreno.',
  traps:[[p.N*1.1/p.S,'datos','Hay que sumar todos los pilares.'],[p.np*p.N/p.S,'datos','Falta el 10 % de peso de la losa.']]}; }},

{id:'muroesp', t:'t9', nombre:'Espesores de muros y pantallas',
 rand:()=>({H:R(2.5,4,0.5), so:R(2,4,1)}),
 solve(p){ const e1=p.H*10, e2=25+5*(p.so-1), e3=35+10*(p.so-1);
  return {enun:`Predimensiona: (a) un muro en ménsula de ${n(p.H)} m; (b) el espesor de un muro de sótano en un edificio con ${p.so} sótanos; (c) una pantalla multiapoyada para esos ${p.so} sótanos.`, datos:[`H = ${n(p.H)} m`,`${p.so} sótanos`], pide:'Tres espesores en cm.', formula:'Ménsula e = H/10 ; sótano e = 25 + 5 por sótano extra ; pantalla apoyada e = 35 + 10 por sótano extra', porque:'«Predimensionar» espesor: reglas directas según el tipo de elemento.',
  pasos:[S('Muro en ménsula',`${n(p.H*100)} cm / 10`,e1,'cm',{f:true}), S('Muro de sótano',`25 + 5 · (${p.so} − 1)`,e2,'cm',{f:true}), S('Pantalla multiapoyada',`35 + 10 · (${p.so} − 1)`,e3,'cm',{f:true})],
  interp:'El primer sótano no suma: solo los «extra».', traps:[[25+5*p.so,'sustitucion','Solo se suman los sótanos extra por debajo del primero.'],[35+10*p.so,'sustitucion','Solo se suman los sótanos extra.'],[p.H*100/3,'formula','H/3 es para muros de gravedad.']]}; }},

{id:'tensiones', t:'t10', nombre:'Tensiones verticales y horizontales (2 estratos)',
 rand:()=>({h1:R(2,5), g1:R(15,19), k1:P([0.66,0.58,0.5]), h2:R(2,6), g2:R(18,22), k2:P([0.58,0.5,0.43])}),
 solve(p){ const s1=p.h1*p.g1, s2=s1+p.h2*p.g2;
  return {enun:`Terreno sin agua en reposo. Estrato 1: ${p.h1} m, γ = ${p.g1} kN/m³, K0 = ${n(p.k1)}. Estrato 2: ${p.h2} m, γ = ${p.g2} kN/m³, K0 = ${n(p.k2)}. Calcula σv y σh en la base del estrato 2.`, datos:[`H1=${p.h1}, γ1=${p.g1}, K1=${n(p.k1)}`,`H2=${p.h2}, γ2=${p.g2}, K2=${n(p.k2)}`], pide:'σv y σh a la cota inferior.', formula:'σv = Σ(H·γ) ; σh = σv·K', porque:'Piden presiones a una profundidad: se apilan los estratos y se aplica el K del estrato donde está el punto.',
  pasos:[S('σv en la base del estrato 1',`${p.h1} · ${p.g1}`,s1,'kN/m²'), S('σv en la base del estrato 2',`${n(s1)} + ${p.h2} · ${p.g2}`,s2,'kN/m²',{f:true}), S('σh en la base (K del estrato 2)',`${n(s2)} · ${n(p.k2)}`,s2*p.k2,'kN/m²',{f:true})],
  interp:'En el límite entre estratos σv es continua pero σh salta porque cambia K.',
  traps:[[p.h2*p.g2,'datos','Falta el peso del estrato de encima.'],[s2*p.k1,'sustitucion','Usaste el K del estrato 1; el punto está en el 2.'],[(p.h1+p.h2)*p.g2,'sustitucion','Cada estrato con su propio peso.']]}; }},

{id:'agua', t:'t10', nombre:'Tensiones con nivel freático',
 rand:()=>({nf:R(2,5), hw:R(2,6), g:R(17,20), gs:R(20,24), K:P([0.58,0.5,0.33])}),
 solve(p){ const sv=p.nf*p.g+p.hw*p.gs, u=10*p.hw, ef=sv-u, sh=u+p.K*ef;
  return {enun:`Terreno con γ = ${p.g} kN/m³ por encima del nivel freático (a ${p.nf} m) y γsat = ${p.gs} kN/m³ por debajo. K = ${n(p.K)}. Calcula a ${p.nf+p.hw} m de profundidad: σv total, presión hidrostática, σ′v efectiva y σh total.`, datos:[`NF a ${p.nf} m`,`punto a ${p.nf+p.hw} m`,`γ=${p.g}, γsat=${p.gs}`,`K=${n(p.K)}`,'γw=10'], pide:'Cuatro presiones.', formula:'σv = Σ(H·γ) ; u = Hw·10 ; σ′ = σ − u ; σh = u + K·σ′', porque:'Hay nivel freático: Ley de Terzaghi, separar agua y esqueleto.',
  pasos:[S('σv total',`${p.nf}·${p.g} + ${p.hw}·${p.gs}`,sv,'kN/m²',{f:true}), S('Presión hidrostática u',`${p.hw}·10`,u,'kN/m²',{f:true}), S('σ′v efectiva',`${n(sv)} − ${n(u)}`,ef,'kN/m²',{f:true}), S('σh total',`${n(u)} + ${n(p.K)}·${n(ef)}`,sh,'kN/m²',{f:true})],
  interp:'El agua pasa íntegra a la horizontal (K = 1); solo la parte efectiva se multiplica por K.',
  traps:[[sv*p.K,'formula','El agua no se multiplica por K: σh = u + K·σ′.'],[10*(p.nf+p.hw),'datos','La altura de agua se mide desde el nivel freático.'],[(p.nf+p.hw)*p.g,'sustitucion','Bajo el NF usa γsat.'],[sv+u,'formula','La efectiva es total menos hidrostática.']]}; }},

{id:'empujes', t:'t10', nombre:'Resultantes de empuje (triángulo y rectángulo)',
 rand:()=>({H:R(3,6,0.5), g:R(17,20), K:P([0.33,0.5,0.3]), Q:R(5,30,5)}),
 solve(p){ const E1=0.5*p.H*p.H*p.g*p.K, E2=p.H*p.Q*p.K, M=E1*p.H/3+E2*p.H/2;
  return {enun:`Muro que contiene H = ${n(p.H)} m de terreno (γ = ${p.g} kN/m³, K = ${n(p.K)}) con una sobrecarga en superficie Q = ${p.Q} kN/m², sin agua. Calcula por metro de muro el empuje de tierras, el de la sobrecarga y el momento respecto a la base.`, datos:[`H=${n(p.H)}`,`γ=${p.g}`,`K=${n(p.K)}`,`Q=${p.Q}`,'ancho 1 m'], pide:'E tierras, E sobrecarga y M en la base.', formula:'E1 = 0,5·H²·γ·K (a H/3) ; E2 = H·Q·K (a H/2) ; M = E1·H/3 + E2·H/2', porque:'Diagrama trapezoidal = triángulo (tierra) + rectángulo (sobrecarga).',
  pasos:[S('Empuje de tierras E1',`0,5·${n(p.H)}²·${p.g}·${n(p.K)}`,E1,'kN',{f:true}), S('Empuje de la sobrecarga E2',`${n(p.H)}·${p.Q}·${n(p.K)}`,E2,'kN',{f:true}), S('Momento en la base',`${n(E1)}·${n(p.H)}/3 + ${n(E2)}·${n(p.H)}/2`,M,'kN·m',{f:true})],
  interp:'Estas fuerzas son las que se usan después en vuelco y deslizamiento.',
  traps:[[p.H*p.H*p.g*p.K,'formula','El triángulo lleva 0,5 (base · altura / 2).'],[(E1+E2)*p.H/3,'sustitucion','La sobrecarga actúa a H/2, no a H/3.'],[0.5*p.H*p.g*p.K,'operaciones','Falta elevar H al cuadrado.']]}; }},

{id:'base', t:'t11', nombre:'Trasladar fuerzas a la base del cimiento',
 rand:()=>({V:R(400,1500,100), H:R(10,60,5), M:R(10,60,5), h:P([0.5,0.6,0.8,1])}),
 solve(p){ return {enun:`En la cara superior de una zapata de canto ${n(p.h)} m actúan Vk = ${n(p.V)} kN, Hk = ${p.H} kN y Mk = ${p.M} kN·m (el momento de H tiene el mismo sentido que Mk). Traslada los esfuerzos a la base.`, datos:[`Vk=${n(p.V)}`,`Hk=${p.H}`,`Mk=${p.M}`,`h=${n(p.h)} m`,'peso zapata ≈ 10 % Vk'], pide:"V'k, H'k y M'k.", formula:"V' = Vk + 0,10·Vk ; H' = Hk ; M' = Mk + Hk·h", porque:'El terreno está en la base: allí se comprueba todo.',
  pasos:[S("V'k",`${n(p.V)} + 0,10·${n(p.V)}`,1.1*p.V,'kN',{f:true}), S("H'k",`${p.H}`,p.H,'kN',{f:true}), S("M'k",`${p.M} + ${p.H}·${n(p.h)}`,p.M+p.H*p.h,'kN·m',{f:true})],
  interp:'La horizontal aplicada arriba genera un momento extra H·h.', traps:[[p.V,'datos','Falta sumar el peso de la zapata.'],[p.M,'formula','Falta el momento H·h.']]}; }},

{id:'hundimiento', t:'t11', nombre:'Excentricidad, área efectiva y hundimiento',
 rand:()=>({V:R(600,1500,50), M:R(40,300,10), B:P([2,2.5,3]), L:P([2.5,3,3.5]), q:P([150,200,250])}),
 solve(p){ const e=p.M/p.V, Le=p.L-2*e, A=p.B*Le, s=p.V/A;
  return {enun:`Zapata B = ${n(p.B)} m × L = ${n(p.L)} m. En su base: V'k = ${n(p.V)} kN y M'k = ${p.M} kN·m (momento en la dirección L). qadm = ${p.q} kN/m². Comprueba el hundimiento.`, datos:[`B=${n(p.B)}, L=${n(p.L)}`,`V=${n(p.V)}`,`M=${p.M}`,`qadm=${p.q}`], pide:'e, área efectiva, presión y si cumple.', formula:'e = M/V ; Aef = B·(L − 2e) ; σ = V/Aef ≤ qadm', porque:'Hay momento en la base: la carga queda descentrada y solo trabaja el área efectiva.',
  pasos:[S('Excentricidad e',`${p.M} / ${n(p.V)}`,e,'m',{d:3,f:true}), S('Longitud efectiva',`${n(p.L)} − 2·${n(e,3)}`,Le,'m',{d:3}), S('Área efectiva',`${n(p.B)} · ${n(Le,3)}`,A,'m²',{f:true}), S('Presión',`${n(p.V)} / ${n(A)}`,s,'kN/m²',{f:true}), SN('¿Cumple?',`${n(s)} frente a ${p.q}`,s<=p.q)],
  interp:`qadm ya incluye el coeficiente 3,0: no se aplica ningún otro. ${s<=p.q?'La zapata no se hunde.':'Hay que ampliar la zapata.'}`,
  traps:[[p.V/p.M,'formula','e = M/V, no V/M.'],[p.B*(p.L-e),'sustitucion','Se pierde 2e, no e.'],[p.B*p.L,'formula','Con momento se usa el área efectiva.'],[p.V/(p.B*p.L),'formula','Usaste el área total, no la efectiva.']]}; }},

{id:'desliz', t:'t11', nombre:'Deslizamiento',
 rand:()=>({V:R(100,900,20), H:R(40,320,10), f:P([25,30,35]), c:P([0,5,10]), A:R(2,6,0.5)}),
 solve(p){ const t=Math.tan(rad(2*p.f/3)), Fr=p.V*t+p.c*p.A, d=1.5*p.H;
  return {enun:`En la base de una zapata: ΣV = ${n(p.V)} kN, ΣH = ${p.H} kN, φ = ${p.f}º, c = ${p.c} kN/m², Aef = ${n(p.A)} m². Comprueba el deslizamiento con la fórmula de la lista prioritaria (sin empuje pasivo).`, datos:[`ΣV=${n(p.V)}`,`ΣH=${p.H}`,`φ=${p.f}º`,`c=${p.c}`,`Aef=${n(p.A)}`], pide:'Frmax, fuerza mayorada y si cumple.', formula:'Frmax = ΣV·tan(2φ/3) + c·Aef ≥ 1,5·ΣH', porque:'Fuerzas horizontales contra rozamiento en la base.',
  pasos:[S('tan(2φ/3) — calculadora en grados',`tan(${n(2*p.f/3)}º)`,t,'',{d:3}), S('Fuerza máxima de rozamiento',`${n(p.V)}·${n(t,3)} + ${p.c}·${n(p.A)}`,Fr,'kN',{f:true}), S('Desestabilizadora con seguridad',`1,5·${p.H}`,d,'kN',{f:true}), SN('¿Cumple?',`${n(Fr)} frente a ${n(d)}`,Fr>=d)],
  interp: Fr>=d?'El rozamiento aguanta: no desliza.':'Desliza: más peso, talón o viga de atado.',
  traps:[[p.V*Math.tan(rad(p.f))+p.c*p.A,'formula','La lista pide tan(2φ/3), no tan φ.'],[p.V*t,'datos','Falta el término de cohesión c·Aef.'],[p.H/1.5,'operaciones','La desestabilizadora se multiplica por 1,5.']]}; }},

{id:'vuelco', t:'t11', nombre:'Vuelco',
 rand:()=>({V:R(100,1100,50), M:R(30,600,10), L:P([1.5,2,2.5,3])}),
 solve(p){ const me=0.9*p.V*p.L/2, md=1.8*p.M;
  return {enun:`Cimiento de longitud L = ${n(p.L)} m con ΣV = ${n(p.V)} kN centrada y momento volcador ΣM = ${p.M} kN·m en la base. Comprueba el vuelco.`, datos:[`L=${n(p.L)}`,`ΣV=${n(p.V)}`,`ΣM=${p.M}`], pide:'Momentos estabilizador y desestabilizador, y si cumple.', formula:'0,9·ΣV·L/2 ≥ 1,8·ΣM', porque:'Se toman momentos respecto al borde O alrededor del que giraría.',
  pasos:[S('Momento estabilizador con su coeficiente',`0,9 · ${n(p.V)} · ${n(p.L)}/2`,me,'kN·m',{f:true}), S('Momento desestabilizador con su coeficiente',`1,8 · ${p.M}`,md,'kN·m',{f:true}), SN('¿Cumple?',`${n(me)} frente a ${n(md)}`,me>=md)],
  interp: me>=md?'El peso sujeta más de lo que el momento vuelca.':'Vuelca: alargar la zapata, añadir peso o viga centradora.',
  traps:[[p.V*p.L/2,'datos','Falta el coeficiente 0,9.'],[0.9*p.V*p.L,'sustitucion','El brazo es L/2, no L.'],[p.M,'datos','Falta multiplicar por 1,8.']]}; }},

{id:'reparto', t:'t12', nombre:'Reparto de fuerzas entre pilotes',
 rand:()=>{ const c=P([[2,1],[4,2],[6,3],[8,4]]); return {N:c[0],k:c[1],V:R(600,3000,100),M:R(20,300,10),H:R(20,120,10),d:P([0.9,1.05,1.35,1.5])}; },
 solve(p){ const v=p.V/p.N, dm=p.M/(p.d*p.k);
  return {enun:`Un encepado de ${p.N} pilotes (${p.k} a cada lado del eje de giro, separación entre grupos d = ${n(p.d)} m) recibe en cabeza de pilotes V = ${n(p.V)} kN (peso incluido), M = ${p.M} kN·m (ya trasladado) y H = ${p.H} kN. Calcula el axil del pilote más y menos cargado y el cortante de cada uno.`, datos:[`N=${p.N} pilotes`,`n=${p.k}`,`d=${n(p.d)}`,`V=${n(p.V)}, M=${p.M}, H=${p.H}`], pide:'Vp máx, Vp mín, Hp.', formula:'Vp = V/N ± M/(d·n) ; Hp = H/N', porque:'El axil se reparte entre todos; el momento es un par de fuerzas T–C separadas d.',
  pasos:[S('Reparto del axil V/N',`${n(p.V)} / ${p.N}`,v,'kN'), S('Incremento por momento M/(d·n)',`${p.M} / (${n(p.d)}·${p.k})`,dm,'kN'), S('Pilote más cargado',`${n(v)} + ${n(dm)}`,v+dm,'kN',{f:true}), S('Pilote menos cargado',`${n(v)} − ${n(dm)}`,v-dm,'kN',{f:true}), S('Cortante por pilote',`${p.H} / ${p.N}`,p.H/p.N,'kN',{f:true})],
  interp:v-dm<0?'El menos cargado sale negativo: trabaja a TRACCIÓN.':'Todos quedan comprimidos.',
  traps:[[v+p.M/p.d,'sustitucion','Divide también entre n, los pilotes de cada lado.'],[v+p.M/(p.d*p.N),'datos','n son los pilotes de un lado, no el total.'],[v,'datos','Falta el efecto del momento.']]}; }},

{id:'capacidad', t:'t12', nombre:'Resistencia de un pilote (punta + fuste)',
 rand:()=>({D:P([0.35,0.45,0.55,0.65]), L1:R(3,7), qu:R(60,200,20), L2:R(2,5), N2:R(15,45,5), V:R(300,1200,50)}),
 solve(p){ const per=Math.PI*p.D, Ap=Math.PI*p.D*p.D/4, f1=p.qu/5, f2=20+2*p.N2, rp=400*p.N2, Qf=per*(p.L1*f1+p.L2*f2), Qp=Ap*rp, Q=Qf+Qp;
  return {enun:`Pilote aislado Ø${n(p.D*100)} cm: atraviesa ${p.L1} m de arcilla (qu = ${p.qu} kN/m²) y ${p.L2} m de arena (NSPT = ${p.N2}), donde apoya. Recibe Vp = ${n(p.V)} kN. Comprueba el hundimiento.`, datos:[`Ø=${n(p.D)} m`,`arcilla ${p.L1} m, qu=${p.qu}`,`arena ${p.L2} m, NSPT=${p.N2}`,`Vp=${n(p.V)}`], pide:'Qf, Qp, resistencia total y si cumple.', formula:'Cohesivo Rfd = qu/5 ; granular Rfd = 20+2·NSPT, Rpd = 400·NSPT ; Qf = π·Ø·Σ(L·Rfd) ; Qp = π·Ø²/4·Rpd', porque:'Te dan parámetros por estrato: la resistencia es punta + fuste.',
  pasos:[S('Rfd arcilla',`${p.qu}/5`,f1,'kN/m²'), S('Rfd arena',`20 + 2·${p.N2}`,f2,'kN/m²'), S('Resistencia por fuste Qf',`π·${n(p.D)}·(${p.L1}·${n(f1)} + ${p.L2}·${n(f2)})`,Qf,'kN',{f:true}), S('Resistencia por punta Qp',`π·${n(p.D)}²/4 · 400·${p.N2}`,Qp,'kN',{f:true}), S('Total Qf + Qp',`${n(Qf)} + ${n(Qp)}`,Q,'kN',{f:true}), SN('¿Cumple Vp ≤ Qf + Qp?',`${n(p.V)} frente a ${n(Q)}`,p.V<=Q)],
  interp:'Rpd y Rfd ya vienen minorados. A tracción solo se contaría 0,70·Qf.',
  traps:[[Math.PI*p.D*p.D*rp,'sustitucion','Área de punta = π·Ø²/4.'],[p.L1*f1+p.L2*f2,'datos','Falta multiplicar por el perímetro π·Ø.'],[0.7*Qf,'formula','0,70 solo para arrancamiento.']]}; }},

{id:'mlim', t:'t15', nombre:'Momento límite',
 rand:()=>({b:P([0.3,0.4,0.5,1]), h:P([0.4,0.5,0.6,0.7,0.8]), fck:P([25,30,35])}),
 solve(p){ const d=+(p.h-0.05).toFixed(3), fcd=p.fck/1.5, M=0.375*p.b*d*d*fcd*1000;
  return {enun:`Sección de ${n(p.b*100)} cm de ancho y ${n(p.h*100)} cm de canto, hormigón HA-${p.fck}, recubrimiento mecánico 5 cm. Calcula el momento límite.`, datos:[`b=${n(p.b)} m`,`h=${n(p.h)} m`,`fck=${p.fck}`,'recubr. mecánico 0,05'], pide:'Mlim en kN·m.', formula:'d = h − 0,05 ; fcd = fck/1,5 ; Mlim = 0,375·b·d²·fcd', porque:'Piden el momento máximo que la sección aguanta de forma rentable.',
  pasos:[S('Canto útil d',`${n(p.h)} − 0,05`,d,'m'), S('fcd',`${p.fck} / 1,5`,fcd,'N/mm²'), S('Mlim (fcd en kN/m²: ×1000)',`0,375·${n(p.b)}·${n(d)}²·${n(fcd*1000,0)}`,M,'kN·m',{f:true})],
  interp:'Si Med supera este valor hay que aumentar la sección.',
  traps:[[0.375*p.b*p.h*p.h*fcd*1000,'datos','Usa el canto útil d, no h.'],[0.375*p.b*d*d*p.fck*1000,'datos','Falta minorar: fcd = fck/1,5.'],[M/1000,'unidades','fcd en N/mm² = 1000 kN/m².'],[0.25*p.b*d*d*fcd*1000,'formula','0,25 es el criterio conservador; aquí se pide 0,375.']]}; }},

{id:'flexion', t:'t15', nombre:'Armadura a flexión (dado Mek)',
 rand:()=>{ const viga=Math.random()<0.5; return viga?{viga,h:P([0.5,0.6,0.7,0.8]),M:R(60,260,10)}:{viga,h:P([0.5,0.6,0.7]),M:R(100,400,20)}; },
 solve(p){ const d=+(p.h-0.05).toFixed(3), Md=1.4*p.M, z=(p.viga?0.75:0.9)*d, Us=Md/z, As=Us*1000/(500/1.15);
  return {enun:`${p.viga?'Viga de cimentación':'Zapata flexible'} de canto ${n(p.h*100)} cm (recubrimiento mecánico 5 cm), momento característico Mek = ${p.M} kN·m, acero B500. Calcula el área de armadura traccionada.`, datos:[`Mek=${p.M}`,`h=${n(p.h)} m`,'B500','γf=1,4 ; γs=1,15'], pide:'As en mm².', formula:`Med = 1,4·Mek ; z = ${p.viga?'0,75':'0,90'}·d ; Us = Med/z ; As = Us/fsd ; fsd = 500/1,15`, porque:`Dan un flector: método general. Es ${p.viga?'una viga → z = 0,75d':'una zapata → z = 0,90d'}.`,
  pasos:[S('Momento de cálculo Med',`1,4·${p.M}`,Md,'kN·m'), S('Brazo z',`${p.viga?'0,75':'0,90'}·${n(d)}`,z,'m',{d:3}), S('Tracción Us',`${n(Md)} / ${n(z,3)}`,Us,'kN',{f:true}), S('Área As (Us en N)',`${n(Us)}·1000 / ${n(500/1.15,1)}`,As,'mm²',{d:0,f:true})],
  interp:'Después se compara con el armado mínimo y se elige el mayor.',
  traps:[[p.M*1000*1000/(z*(500/1.15))/1000,'datos','Falta mayorar el momento (×1,4).'],[Md/((p.viga?0.9:0.75)*d)*1000/(500/1.15),'formula','z: 0,75d en vigas, 0,90d en zapatas y losas.'],[Us*1000/500,'datos','Usa fsd = 500/1,15, no 500.'],[As/1000,'unidades','Pasa Us de kN a N.']]}; }},

{id:'bielas', t:'t15', nombre:'Zapata rígida: bielas y tirantes',
 rand:()=>({N:R(400,1400,50), L:P([1.8,2,2.4,2.5]), a:P([0.3,0.4,0.5]), h:P([0.6,0.7,0.8])}),
 solve(p){ const Nd=1.4*p.N, d=+(p.h-0.05).toFixed(3), T=(Nd/2)*(1/(0.85*d))*(p.L-p.a)/4, As=T*1000/400;
  return {enun:`Zapata rígida de L = ${n(p.L)} m y canto ${n(p.h*100)} cm (recubr. mecánico 5 cm), pilar de ${n(p.a*100)} cm, axil característico Nek = ${n(p.N)} kN. Calcula la armadura en una dirección.`, datos:[`Nek=${n(p.N)}`,`L=${n(p.L)}`,`a=${n(p.a)}`,`h=${n(p.h)}`,'fyd ≤ 400 N/mm²'], pide:'Tracción del tirante y As.', formula:'Td = (Nd/2)·(1/(0,85d))·(L−a)/4 ; As = Td/fyd', porque:'Zapata rígida (v ≤ 2H) con axil: bielas y tirantes.',
  pasos:[S('Axil de cálculo Nd',`1,4·${n(p.N)}`,Nd,'kN'), S('Canto útil d',`${n(p.h)} − 0,05`,d,'m'), S('Tracción Td',`(${n(Nd)}/2)·(1/(0,85·${n(d)}))·(${n(p.L)}−${n(p.a)})/4`,T,'kN',{f:true}), S('Área As',`${n(T)}·1000/400`,As,'mm²',{d:0,f:true})],
  interp:'Se coloca abajo, repartida en el ancho, y se repite en la otra dirección.',
  traps:[[T/1.4,'datos','Falta mayorar el axil (×1,4).'],[T*1000/(500/1.15),'datos','En bielas y tirantes fyd se limita a 400.'],[Nd*(1/(0.85*d))*(p.L-p.a)/4,'sustitucion','Es Nd/2: la mitad a cada lado.']]}; }},

{id:'asmin', t:'t15', nombre:'Armado mínimo',
 rand:()=>({muro:Math.random()<0.5, B:P([1.5,2,2.5,3]), h:P([0.5,0.6,0.7]), e:P([0.25,0.3,0.35,0.4])}),
 solve(p){ if(p.muro){ const Ac=1000*p.e*1000, A=0.002*Ac; return {enun:`Muro de contención de ${n(p.e*100)} cm de espesor. Calcula por metro el armado mínimo vertical total y el de la cara traccionada.`, datos:[`e=${n(p.e*100)} cm`,'tramo 1 m'], pide:'As mín y 60 %.', formula:'As mín = 2 ‰·Ac ; 60 % en la cara traccionada', porque:'Muros: cuantía mínima propia.',
   pasos:[S('Área de hormigón Ac',`1000 mm · ${n(p.e*1000)} mm`,Ac,'mm²',{d:0}), S('As mínima total',`0,002·${n(Ac,0)}`,A,'mm²',{d:0,f:true}), S('Cara traccionada (60 %)',`0,60·${n(A,0)}`,0.6*A,'mm²',{d:0,f:true})], interp:'El 40 % restante va en la otra cara.', traps:[[0.00123*Ac,'formula','1,23 ‰ es de zapatas/losas; en muros 2 ‰.'],[0.02*Ac,'operaciones','‰ es entre 1000, no entre 100.']]}; }
  const Ac=p.B*1000*p.h*1000, A=0.00123*Ac; return {enun:`Zapata de ${n(p.B)} m de ancho y ${n(p.h*100)} cm de canto, acero B500. Calcula el armado mínimo en una dirección.`, datos:[`B=${n(p.B)} m`,`h=${n(p.h*100)} cm`], pide:'As mín en mm².', formula:'As mín = 1,23 ‰·Ac', porque:'Mínimo de losas macizas (zapatas y vigas).',
   pasos:[S('Ac perpendicular a las barras',`${n(p.B*1000)}·${n(p.h*1000)}`,Ac,'mm²',{d:0}), S('As mínima',`0,00123·${n(Ac,0)}`,A,'mm²',{d:0,f:true})], interp:'Se adopta el mayor entre este y el de cálculo.', traps:[[A*10,'operaciones','1,23 ‰ = 0,00123.'],[A/10,'operaciones','1,23 ‰ = 0,00123.'],[0.002*Ac,'formula','2 ‰ es el de muros.']]}; }},

{id:'barras', t:'t15', nombre:'Número de barras y separación',
 rand:()=>({As:R(900,2600,50), B:P([1.5,2,2.5]), D:P([12,16])}),
 solve(p){ const a={12:113,16:201}[p.D], n1=Math.ceil(p.As/a-1e-9), ancho=p.B*100-14, n2=Math.ceil(ancho/30-1e-9)+1, k=Math.max(n1,n2), s=ancho/(k-1);
  return {enun:`Necesitas As ≥ ${n(p.As)} mm² en ${n(p.B)} m de ancho con barras Ø${p.D} (área ${a} mm²). Deja 7 cm a cada borde. Indica número de barras y separación entre ejes (máx. 30 cm).`, datos:[`As=${n(p.As)}`,`Ø${p.D} = ${a} mm²`,`ancho=${n(p.B)} m`,'7 cm por lado'], pide:'Nº de barras y separación.', formula:'nº ≥ As/AØ (hacia arriba) ; s = (ancho − 14)/(nº − 1), con 5 ≤ s ≤ 30 cm', porque:'Ya tienes el área: falta repartirla.',
  pasos:[S('Barras por área',`${n(p.As)}/${a} → hacia arriba`,n1,'barras',{int:true}), S('Barras mínimas para no superar 30 cm',`${n(ancho)}/30 → hacia arriba, +1`,n2,'barras',{int:true}), S('Barras a colocar (el mayor)',`máx(${n1} ; ${n2})`,k,'barras',{int:true,f:true}), S('Separación entre ejes',`${n(ancho)}/(${k} − 1)`,s,'cm',{f:true})],
  interp:`${k} Ø${p.D} cada ${n(s,1)} cm.`, traps:[[ancho/k,'sustitucion','Entre k barras hay k−1 huecos.'],[Math.floor(p.As/a),'operaciones','Redondea hacia arriba.']]}; }},

{id:'muro', t:'t13', nombre:'Muro en ménsula: ΣV y ΣM en la base',
 rand:()=>({V:R(20,80,10), E:R(40,90,5), H:P([3,3.5,4]), e:P([0.25,0.3,0.35]), bt:P([0.4,0.5,0.6]), bp:P([1,1.2,1.4]), h:P([0.5,0.6]), g:R(18,20)}),
 solve(p){ const B=p.bt+p.e+p.bp, Pm=p.e*p.H*25, Pz=p.h*B*25, Pt=p.bt*p.H*p.g, hE=p.H/3, ds=B/2-p.bt-p.e/2, dt=B/2-p.bt/2, sv=p.V+Pm+Pz+Pt, sm=p.E*hE-Pt*dt-(p.V+Pm)*ds;
  return {enun:`Muro en ménsula (1 m de longitud): axil en coronación V = ${p.V} kN (eje del alzado), empuje E = ${p.E} kN a ${n(hE)} m de la base, alzado de ${n(p.e)} m de espesor y ${n(p.H)} m de alto, zapata de canto ${n(p.h)} m con talón ${n(p.bt)} m y puntera ${n(p.bp)} m, tierras γ = ${p.g} kN/m³. Calcula ΣV y el momento respecto al centro de la base.`, datos:[`V=${p.V}, E=${p.E} a ${n(hE)} m`,`alzado ${n(p.e)}×${n(p.H)}`,`talón ${n(p.bt)}, puntera ${n(p.bp)}, canto ${n(p.h)}`,`γ tierras=${p.g}, γ hormigón=25`], pide:'Pm, Pz, Pt, ΣV, ΣM (volcador positivo).', formula:'P = volumen·γ ; ΣV = V+Pm+Pz+Pt ; ΣM = E·hE − Pt·dt − (V+Pm)·ds', porque:'Antes de comprobar estabilidad hay que llevar todo al centro de la base.',
  pasos:[S('Peso del muro Pm',`${n(p.e)}·${n(p.H)}·1·25`,Pm,'kN'), S('Peso de la zapata Pz',`${n(p.h)}·${n(B)}·1·25`,Pz,'kN'), S('Peso de tierras sobre talón Pt',`${n(p.bt)}·${n(p.H)}·1·${p.g}`,Pt,'kN'), S('ΣV',`${p.V}+${n(Pm)}+${n(Pz)}+${n(Pt)}`,sv,'kN',{f:true}), S('Brazo del alzado ds (desde el centro)',`${n(B)}/2 − ${n(p.bt)} − ${n(p.e)}/2`,ds,'m',{d:3}), S('Brazo de las tierras dt',`${n(B)}/2 − ${n(p.bt)}/2`,dt,'m',{d:3}), S('ΣM volcador',`${p.E}·${n(hE)} − ${n(Pt)}·${n(dt,3)} − (${p.V}+${n(Pm)})·${n(ds,3)}`,sm,'kN·m',{f:true,d:1})],
  interp:`El peso de la zapata no da momento porque está en el centro. ${sm<0?'ΣM negativo: ganan las fuerzas estabilizadoras respecto al centro.':'ΣM positivo: tiende a volcar hacia la puntera.'}`,
  traps:[[p.V+Pm+Pt,'datos','Falta el peso de la zapata.'],[p.E*hE,'datos','Faltan los momentos estabilizadores.'],[p.E*hE+Pt*dt+(p.V+Pm)*ds,'formula','Los pesos giran al contrario que el empuje: restan.']]}; }}
];

/* ======== EJERCICIOS MODELO DE EXAMEN (páginas 5–7 de EJEMPLO EXÁMENES) ======== */
const fsd = 500/1.15;
// curva granulométrica: tamices de control (mm) y escala logarítmica
const TAM = [100,20,5,2,0.5,0.08,0.002];
function interpD(pts, pct){ // tamaño por el que pasa pct %, interpolando en escala log
  for(let i=0;i<pts.length-1;i++){ const [s1,p1]=pts[i],[s2,p2]=pts[i+1]; if(p1>=pct && p2<=pct){ const t=(p1-pct)/(p1-p2); return Math.pow(10, Math.log10(s1)+t*(Math.log10(s2)-Math.log10(s1))); } }
  return NaN;
}
function svgCurva(pts){
  const X = s => 40 + (2 - Math.log10(s)) / 5 * 560, Y = p => 240 - p*2.1;
  let g = '';
  for(const p of [0,20,40,60,80,100]) g += `<path d="M40 ${Y(p)}H600" stroke="#ddd"/><text x="8" y="${Y(p)+4}">${p}%</text>`;
  for(const s of [100,10,1,0.1,0.01,0.001]) g += `<path d="M${X(s)} 30V240" stroke="#ddd"/><text x="${X(s)-10}" y="258">${String(s).replace('.',',')}</text>`;
  g += `<path d="M${X(2)} 30V240" stroke="#a3342c" stroke-dasharray="5 4"/><text x="${X(2)-14}" y="24">2 mm</text><path d="M${X(0.08)} 30V240" stroke="#a3342c" stroke-dasharray="5 4"/><text x="${X(0.08)-20}" y="24">0,08 mm</text>`;
  g += `<path d="M${pts.map(([s,p])=>X(s)+' '+Y(p)).join('L')}" class="f"/>` + pts.map(([s,p])=>`<circle cx="${X(s)}" cy="${Y(p)}" r="3" class="pto"/><text x="${X(s)+5}" y="${Y(p)-6}">${n(p,0)}%</text>`).join('');
  return `<svg viewBox="0 0 620 275" class="esq">${g}<text x="230" y="272">Tamaño de partícula (mm, escala log)</text></svg>`;
}
function svgMuro(p){ // muro como el del examen: tierras a la izquierda (trasdós), puntera a la derecha
  const k=60, x0=170, B=p.tw+p.pt, y0=250, wall=p.tw*k;
  return `<svg viewBox="0 0 520 300" class="esq"><path d="M20 ${y0-p.Ht*k}H${x0}" class="suelo"/><path d="M${x0+wall} ${y0-p.hz*k}H${x0+B*k+40}" class="suelo"/>
  <path d="M${x0} ${y0-p.Ht*k}h${wall}V${y0-p.hz*k}H${x0+B*k}V${y0}H${x0}Z" fill="#ececec" stroke="#333"/>
  <path d="M${x0+wall/2} ${y0-p.Ht*k-40}v36" class="f"/><text x="${x0+wall/2+6}" y="${y0-p.Ht*k-24}">${p.P1} kN</text>
  <path d="M${x0+wall/2} ${y0-p.Ht*k*0.55}v30" class="f"/><text x="${x0+wall/2+6}" y="${y0-p.Ht*k*0.55+18}">${p.Pm} kN (peso alzado)</text>
  <path d="M${x0+B*k/2} ${y0}v30" class="f"/><text x="${x0+B*k/2+6}" y="${y0+26}">${p.Pz} kN (peso zapata)</text>
  <path d="M${x0-70} ${y0-p.he*k}H${x0-2}" class="f"/><text x="${x0-120}" y="${y0-p.he*k-6}">E = ${p.E} kN</text><text x="${x0-120}" y="${y0-p.he*k+16}">a ${n(p.he)} m de la base</text>
  <text x="${x0+wall+6}" y="${y0-p.hz*k-6}">puntera ${n(p.pt*100)} cm</text><text x="${x0-2}" y="${y0-p.Ht*k-6}">${n(p.tw*100)}</text><text x="${x0+B*k+6}" y="${y0-8}">canto ${n(p.hz*100)}</text>
  <text x="${x0+B*k-4}" y="${y0+14}">O</text><text x="20" y="${y0-p.Ht*k-8}">trasdós (tierras)</text><text x="300" y="20">Altura total ${n(p.Ht*100)} cm${p.forj?' · forjado en cabeza: F':''}</text></svg>`;
}
function svgEncepado(p){
  const k=80, cx=260, cy=150, r=20;
  let c=''; for(const i of [-1,0,1]) for(const j of [-0.5,0.5]) c+=`<circle cx="${cx+i*p.sL*k}" cy="${cy+j*p.sC*k}" r="${r}" fill="#fff" stroke="#333"/>`;
  const w=2*p.sL*k+2*r+40, h=p.sC*k+2*r+40;
  return `<svg viewBox="0 0 520 320" class="esq"><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="#f4f4f4" stroke="#333"/>${c}<rect x="${cx-12}" y="${cy-12}" width="24" height="24" fill="#999"/>
  <path d="M${cx-p.sL*k} ${cy+h/2+18}H${cx+p.sL*k}" class="f"/><text x="${cx-p.sL*k/2-14}" y="${cy+h/2+34}">${n(p.sL*100)}</text><text x="${cx+p.sL*k/2-14}" y="${cy+h/2+34}">${n(p.sL*100)}</text>
  <path d="M${cx+w/2+16} ${cy-p.sC*k/2}V${cy+p.sC*k/2}" class="f"/><text x="${cx+w/2+22}" y="${cy+4}">${n(p.sC*100)}</text>
  <path d="M${cx-60} ${cy-h/2-14}h120" class="f"/><text x="${cx-70}" y="${cy-h/2-20}">Vek = ${p.H} kN (dirección larga)</text><text x="10" y="312">planta (cotas en cm)</text></svg>`;
}

EJ.push(
{id:'curva', t:'t3', ex:true, nombre:'Modelo examen · Curva granulométrica y USCS',
 rand(){ for(let k=0;k<400;k++){ const finos = Math.random()<0.5 ? R(1,4) : R(14,35);

    const sand=Math.random()<0.5, mid=(100+finos)/2, p2=sand?R(Math.ceil(mid)+4,92):R(finos+12,Math.floor(mid)-4), p20=R(Math.min(96,Math.max(p2+10,60)),98), p5=R(p2+3,Math.max(p2+3,p20-3)), p05=R(finos+3,Math.max(finos+3,p2-4));
    if(!(100>p20 && p20>p5 && p5>p2 && p2>p05 && p05>finos)) continue;
    const c=[[100,100],[20,p20],[5,p5],[2,p2],[0.5,p05],[0.08,finos],[0.002,Math.max(0,Math.round(finos/3))]];
    const gr=100-p2, ar=p2-finos; if(Math.abs(gr-ar)<4) continue;
    const pl = Math.random()<0.5 ? 'debajo' : 'encima';
    if(finos<5){ const d10=+interpD(c,10).toFixed(3), d30=+interpD(c,30).toFixed(3), d60=+interpD(c,60).toFixed(3);
      if(!(d10>0&&d30>0&&d60>0)) continue; const cu=d60/d10, cc=d30*d30/(d60*d10), lim=gr>ar?4:6;
      if(Math.abs(cu-lim)<0.4||Math.abs(cc-1)<0.12||Math.abs(cc-3)<0.25) continue;
      return {c,finos,p2,d10,d30,d60,pl}; }
    return {c,finos,p2,pl}; } },
 solve(p){ const gr=100-p.p2, ar=p.p2-p.finos, G=gr>ar, L=G?'G':'S';
  let pasos=[S('% de gravas (lo que NO pasa por 2 mm)',`100 − ${p.p2}`,gr,'%',{f:true,d:0}), S('% de arenas (pasa por 2 mm pero no por 0,08 mm)',`${p.p2} − ${p.finos}`,ar,'%',{f:true,d:0}), S('% de finos (pasa por 0,08 mm)',`${p.finos}`,p.finos,'%',{f:true,d:0})];
  let sim, extra='', formula='gravas = 100 − %pasa(2 mm) ; arenas = %pasa(2) − %pasa(0,08) ; finos = %pasa(0,08)';
  if(p.finos<5){ const cu=p.d60/p.d10, cc=p.d30*p.d30/(p.d60*p.d10), lim=G?4:6, W=!(cu<lim||cc<1||cc>3); sim=L+(W?'W':'P');
    extra=` Leídos en la curva: D10 = ${n(p.d10,3)} mm, D30 = ${n(p.d30,3)} mm y D60 = ${n(p.d60,3)} mm.`; formula+=' ; finos &lt; 5 % → Cu = D60/D10, Cc = D30²/(D60·D10)';
    pasos.push(S('Cu',`${n(p.d60,3)}/${n(p.d10,3)}`,cu,''), S('Cc',`${n(p.d30,3)}²/(${n(p.d60,3)}·${n(p.d10,3)})`,cc,''));
    pasos.push({q:'Nombre USCS',calc:`${G?'más grava que arena → G':'más arena que grava → S'}; finos &lt; 5 % → graduación: Cu ${cu>=lim?'≥':'<'} ${lim}, Cc ${cc>=1&&cc<=3?'entre 1 y 3':'fuera de 1–3'} → ${W?'W':'P'}`,val:sim,u:'',opts:['GW','GP','SW','SP','GM','GC','SM','SC'],f:true}); }
  else { sim=L+(p.pl==='debajo'?'M':'C'); extra=` En el gráfico de plasticidad los finos quedan <b>${p.pl}</b> de la línea A.`;
    pasos.push({q:'Nombre USCS',calc:`${G?'más grava que arena → G':'más arena que grava → S'}; finos &gt; 12 % → se nombra por los finos: ${p.pl} de la línea A → ${p.pl==='debajo'?'M (limo)':'C (arcilla)'}`,val:sim,u:'',opts:['GW','GP','SW','SP','GM','GC','SM','SC'],f:true}); }
  const nombre={G:'grava',S:'arena'}[L] + ({W:' bien graduada',P:' mal graduada',M:' limosa',C:' arcillosa'})[sim[1]];
  return {fig:svgCurva(p.c), enun:`¿Qué tipo de suelo es el representado en la curva granulométrica? ¿Qué proporción hay de cada tipo de suelo? ¿Cuál podría ser su nombre según la USCS?${extra}`, datos:[`pasa por 2 mm: ${p.p2} %`,`pasa por 0,08 mm: ${p.finos} %`].concat(p.d10?[`D10=${n(p.d10,3)}, D30=${n(p.d30,3)}, D60=${n(p.d60,3)}`]:[`finos ${p.pl} de la línea A`]),
   pide:'Proporciones de gravas, arenas y finos y nombre USCS.', formula, porque:'La curva da el % que PASA por cada tamiz. Las fronteras son 2 mm (grava/arena) y 0,08 mm (arena/finos). Es la pregunta 1 de la parte teórica del examen anterior.', pasos,
   interp:`Es una <b>${nombre} (${sim})</b>: suelo ${G?'granular con predominio de grava':'granular con predominio de arena'} y ${p.finos} % de finos.`,
   traps:[[p.p2,'datos','La curva da lo que PASA; las gravas son lo que queda retenido: 100 − %pasa.'],[100-p.finos,'datos','Las arenas están entre 2 y 0,08 mm: %pasa(2) − %pasa(0,08).']]}; }},

{id:'sobrecarga', t:'t10', ex:true, nombre:'Modelo examen · Presiones con sobrecarga y fuerzas de empuje',
 rand:()=>({H:R(4,10,0.5), g:P([17,18,19,20,21]), K:P([0.4,0.45,0.5,0.55,0.6]), Q:P([5,10,15,20,25])}),
 solve(p){ const sv=p.Q+p.H*p.g, sh0=p.K*p.Q, sh=p.K*sv, E1=0.5*p.H*p.K*p.H*p.g, E2=p.K*p.Q*p.H;
  return {enun:`En un terreno de peso específico γ′ = ${p.g} kN/m³ y coeficiente de empuje K0 = ${n(p.K)}, calcula qué presión vertical y horizontal tendría un punto a ${n(p.H)} m de profundidad si además existe una sobrecarga de ${p.Q} kN/m² en superficie. Calcula después las fuerzas de empuje (por metro) de la presión horizontal del suelo y de la sobrecarga, con su valor y su altura sobre ese punto.`,
   datos:[`γ′ = ${p.g} kN/m³`,`K0 = ${n(p.K)}`,`H = ${n(p.H)} m`,`Q = ${p.Q} kN/m²`], pide:'σv y σh a la profundidad H; E de tierras y E de sobrecarga con sus alturas.', formula:'σv = Q + H·γ ; σh = K·σv ; E tierras = ½·H·(K·H·γ) a H/3 ; E sobrecarga = (K·Q)·H a H/2', porque:'Sobrecarga en superficie: se suma a la presión vertical en todos los puntos y genera un rectángulo de presión horizontal K·Q. La tierra genera un triángulo. Diagrama total: trapecio = rectángulo + triángulo.',
   pasos:[S('σv a la profundidad H',`${p.Q} + ${n(p.H)}·${p.g}`,sv,'kN/m²',{f:true}), S('σh a la profundidad H',`${n(p.K)}·${n(sv)}`,sh,'kN/m²',{f:true}), S('σh en superficie (solo sobrecarga)',`${n(p.K)}·${p.Q}`,sh0,'kN/m²'),
    S('Fuerza de empuje del suelo (triángulo)',`½·${n(p.H)}·(${n(p.K)}·${n(p.H)}·${p.g})`,E1,'kN',{f:true}), S('Su altura sobre el punto (H/3)',`${n(p.H)}/3`,p.H/3,'m',{f:true}), S('Fuerza de empuje de la sobrecarga (rectángulo)',`${n(sh0)}·${n(p.H)}`,E2,'kN',{f:true}), S('Su altura (H/2)',`${n(p.H)}/2`,p.H/2,'m',{f:true})],
   interp:`Diagrama de σv: recta de ${p.Q} (arriba) a ${n(sv)} kN/m² (abajo). Diagrama de σh: trapecio de ${n(sh0)} a ${n(sh)} kN/m². Resultantes: ${n(E1)} kN a ${n(p.H/3)} m y ${n(E2)} kN a ${n(p.H/2)} m.`,
   traps:[[p.H*p.g,'datos','Falta sumar la sobrecarga Q a la presión vertical.'],[p.K*p.H*p.g,'datos','La sobrecarga también produce presión horizontal: σh = K·(Q + H·γ).'],[p.H*p.K*p.H*p.g,'formula','El triángulo es ½·base·altura.'],[p.Q*p.H,'sustitucion','La presión horizontal de la sobrecarga es K·Q, no Q.'],[2*p.H/3,'formula','La resultante del triángulo está a H/3 desde la base.']]}; }},

{id:'zapdesc', t:'t11', ex:true, nombre:'Modelo examen · Zapata con pilar descentrado: base, excentricidad y área efectiva',
 rand:()=>{ const B=P([1.8,2,2.2,2.4,2.6]); return {B, L:P([B,B+0.2,B+0.4]), H:P([0.5,0.6,0.7]), N:R(400,1400,50), e:P([0.2,0.3,0.4,0.5])}; },
 solve(p){ const Pz=p.B*p.L*p.H*25, V=p.N+Pz, M=p.N*p.e, ec=M/V, Bef=p.B-2*ec, A=Bef*p.L;
  return {enun:`En una zapata de ${n(p.B*100)}×${n(p.L*100)}×${n(p.H*100)} cm (B×L×H) con un pilar que transmite Nek = ${n(p.N)} kN de axil pero que está descentrado ${n(p.e*100)} cm en la dirección paralela a B, calcula los esfuerzos en la base de la zapata, la excentricidad del axil respecto al centro de la zapata y el área efectiva resultante.`,
   datos:[`B=${n(p.B)} m, L=${n(p.L)} m, H=${n(p.H)} m`,`Nek=${n(p.N)} kN`,`descentramiento ${n(p.e)} m`,'γ hormigón = 25 kN/m³'], pide:"V y M en la base, e y área efectiva.", formula:"Peso zapata = B·L·H·25 ; V = N + Pz ; M = N·e(pilar) ; e = M/V ; B′ = B − 2e ; A′ = B′·L", porque:'El pilar descentrado produce un momento respecto al centro. Al sumar el peso de la zapata (centrado) la excentricidad final es menor que la del pilar. Se conocen las dimensiones, así que el peso se calcula (supuesto 25 kN/m³).',
   pasos:[S('Peso de la zapata',`${n(p.B)}·${n(p.L)}·${n(p.H)}·25`,Pz,'kN'), S('Axil en la base V',`${n(p.N)} + ${n(Pz)}`,V,'kN',{f:true}), S('Momento en la base respecto al centro',`${n(p.N)}·${n(p.e)}`,M,'kN·m',{f:true}), S('Excentricidad e = M/V',`${n(M)}/${n(V)}`,ec,'m',{d:3,f:true}), S('Ancho efectivo B′ = B − 2e',`${n(p.B)} − 2·${n(ec,3)}`,Bef,'m',{d:3}), S('Área efectiva',`${n(Bef,3)}·${n(p.L)}`,A,'m²',{f:true})],
   interp:`Solo ${n(A)} m² de los ${n(p.B*p.L)} m² trabajan: la carga queda centrada en ese rectángulo. Con este área se comprobaría el hundimiento (V/A′ ≤ qadm).`,
   traps:[[p.e,'datos','La excentricidad final es M/V, incluyendo el peso de la zapata (no el descentramiento del pilar).'],[p.N*p.e/p.N,'datos','Hay que dividir entre V, que incluye el peso de la zapata.'],[(p.B-ec)*p.L,'sustitucion','Se pierde 2e, no e.'],[p.N,'datos','V en la base incluye el peso propio de la zapata.']]}; }},

{id:'encepado6', t:'t12', ex:true, nombre:'Modelo examen · Encepado de 6 pilotes con cortante',
 rand:()=>({N:R(600,2400,100), H:R(40,200,10), h:P([0.6,0.7,0.8,0.9,1]), sL:P([1.05,1.2,1.35,1.5]), sC:P([1.2,1.35,1.5])}),
 solve(p){ const V=1.1*p.N, M=p.H*p.h, d=2*p.sL, dv=M/(d*2), v=V/6;
  return {fig:svgEncepado(p), enun:`En el encepado de ${n(p.h*100)} cm de canto dibujado (6 pilotes en 2 filas de 3), con un pilar centrado que transmite Nek = ${n(p.N)} kN de axil y un cortante Vek = ${p.H} kN paralelo a la dirección larga, calcula los esfuerzos axiles Npek y cortantes Vpek en cada uno de los pilotes. Supón el peso del encepado igual al 10 % del axil.`,
   datos:[`Nek=${n(p.N)} kN`,`Vek=${p.H} kN`,`canto ${n(p.h)} m`,`separación en la dirección larga ${n(p.sL)} m`,'peso encepado 10 % (supuesto)'], pide:'Axil de cada fila de pilotes y cortante de cada pilote.', formula:'M = Vek·h ; Np = V/N ± M/(d·n) ; Vp = Vek/N  (N = 6 pilotes; n = 2 pilotes en cada extremo; d = distancia entre las filas extremas; la fila central no recibe momento)', porque:'El cortante aplicado arriba se traslada a la cabeza de los pilotes multiplicado por el canto: genera un momento que comprime una fila extrema y descomprime la otra (pizarra: «N 6, n 2»).',
   pasos:[S('Axil total con el encepado',`1,10·${n(p.N)}`,V,'kN'), S('Momento en cabeza de pilotes M = Vek·h',`${p.H}·${n(p.h)}`,M,'kN·m',{f:true}), S('Axil por pilote sin momento (fila central)',`${n(V)}/6`,v,'kN',{f:true}), S('d entre filas extremas',`2·${n(p.sL)}`,d,'m'), S('Incremento por momento M/(d·n)',`${n(M)}/(${n(d)}·2)`,dv,'kN'), S('Pilotes más cargados (fila hacia donde va Vek)',`${n(v)} + ${n(dv)}`,v+dv,'kN',{f:true}), S('Pilotes menos cargados',`${n(v)} − ${n(dv)}`,v-dv,'kN',{f:true}), S('Cortante en cada pilote',`${p.H}/6`,p.H/6,'kN',{f:true})],
   interp:'Los 2 pilotes centrales solo reciben V/6. Todos quedan comprimidos. El momento se toma solo en los pilotes extremos porque los centrales están sobre el eje de giro.',
   traps:[[p.N/6,'datos','Falta el peso del encepado (10 %).'],[v+M/p.sL/2,'sustitucion','d es la distancia entre las filas EXTREMAS (2 separaciones).'],[v+M/(d*3),'datos','n son los pilotes de UNA fila extrema (2), no 3.'],[v+M/(d*6),'datos','n son los pilotes de una fila extrema (2), no el total.']]}; }},

{id:'murovuelco', t:'t13', ex:true, nombre:'Modelo examen · Muro: comprobación a vuelco',
 rand:()=>({tw:P([0.3,0.4,0.5]), pt:P([1.6,1.8,2,2.2,2.4]), Ht:P([3,3.4,3.8,4.2]), hz:P([0.5,0.6,0.75]), P1:R(10,40,5), Pm:R(10,35,5), Pz:R(25,60,5), E:R(30,100,5), he:R(0.8,1.6,0.1)}),
 solve(p){ const B=p.tw+p.pt, dm=B-p.tw/2, dz=B/2, Me=(p.P1+p.Pm)*dm+p.Pz*dz, Md=p.E*p.he;
  return {fig:svgMuro(p), enun:`En el muro representado (1 m de longitud) con las fuerzas indicadas, comprueba si es estable a vuelco acorde a la seguridad exigida por el CTE. Las cargas de ${p.P1} y ${p.Pm} kN actúan en el eje del alzado y la de ${p.Pz} kN en el centro de la zapata.`,
   datos:[`alzado ${n(p.tw*100)} cm`,`puntera ${n(p.pt*100)} cm → B = ${n(B)} m`,`verticales ${p.P1}, ${p.Pm}, ${p.Pz} kN`,`E = ${p.E} kN a ${n(p.he)} m`], pide:'Momentos estabilizador y desestabilizador respecto al borde O y conclusión.', formula:'0,9·Σ(V·d) ≥ 1,8·Σ(E·h) (momentos respecto al borde de la puntera O)', porque:'«Vuelco según CTE»: el muro giraría alrededor del extremo de la puntera. Tabla 2.1: 0,9 a lo estabilizador y 1,8 a lo desestabilizador.',
   pasos:[S('Ancho de la base B',`${n(p.tw)} + ${n(p.pt)}`,B,'m'), S('Brazo de las cargas del alzado respecto a O',`${n(B)} − ${n(p.tw)}/2`,dm,'m'), S('Momento estabilizador',`(${p.P1}+${p.Pm})·${n(dm)} + ${p.Pz}·${n(dz)}`,Me,'kN·m'), S('Estabilizador × 0,9',`0,9·${n(Me)}`,0.9*Me,'kN·m',{f:true}), S('Desestabilizador × 1,8',`1,8·${p.E}·${n(p.he)}`,1.8*Md,'kN·m',{f:true}), SN('¿Es estable a vuelco?',`${n(0.9*Me)} frente a ${n(1.8*Md)}`,0.9*Me>=1.8*Md)],
   interp: 0.9*Me>=1.8*Md?'Estable a vuelco.':'No es estable a vuelco: alargar la puntera, añadir peso o atar la cabeza con un forjado (muro de sótano).',
   traps:[[(p.P1+p.Pm+p.Pz)*B/2,'formula','Cada carga tiene su propio brazo hasta O: no todas están en el centro.'],[Me,'datos','Falta el coeficiente 0,9.'],[Md,'datos','Falta el coeficiente 1,8.'],[0.9*((p.P1+p.Pm)*p.tw/2+p.Pz*dz),'sustitucion','El brazo se mide desde O (extremo de la puntera), no desde el trasdós.']]}; }},

{id:'murodesliz', t:'t13', ex:true, nombre:'Modelo examen · Muro: comprobación a deslizamiento',
 rand:()=>({tw:P([0.3,0.4,0.5]), pt:P([1.6,2,2.4]), V:R(60,200,5), E:R(15,80,5), f:P([25,30,35]), c:P([0,0,5,10])}),
 solve(p){ const B=p.tw+p.pt, t=Math.tan(rad(2*p.f/3)), Fr=p.V*t+p.c*B, D=1.5*p.E;
  return {enun:`En un muro de 1 m de longitud con base B = ${n(B)} m, la suma de cargas verticales es ΣV = ${p.V} kN y el empuje horizontal E = ${p.E} kN. El terreno bajo la zapata tiene ángulo de rozamiento φ = ${p.f}º y cohesión c = ${p.c} kN/m². Calcula si es estable a deslizamiento acorde al CTE.`,
   datos:[`ΣV=${p.V} kN`,`E=${p.E} kN`,`φ=${p.f}º`,`c=${p.c} kN/m²`,`A = ${n(B)}·1 m²`], pide:'Fuerza máxima de rozamiento, empuje mayorado y conclusión.', formula:'Frmax = ΣV·tan(2φ/3) + c·A ≥ 1,5·E', porque:'Deslizamiento = suma de horizontales frente al rozamiento de la base (fórmula de la lista del profesor; coeficiente 1,5 del CTE).',
   pasos:[S('tan(2φ/3) (calculadora en grados)',`tan(${n(2*p.f/3)}º)`,t,'',{d:3}), S('Frmax',`${p.V}·${n(t,3)} + ${p.c}·${n(B)}`,Fr,'kN',{f:true}), S('Empuje × 1,5',`1,5·${p.E}`,D,'kN',{f:true}), SN('¿Es estable a deslizamiento?',`${n(Fr)} frente a ${n(D)}`,Fr>=D)],
   interp: Fr>=D?'Estable a deslizamiento.':'Desliza: aumentar peso o talón, añadir tacón o atar el muro a un forjado.',
   traps:[[p.V*Math.tan(rad(p.f))+p.c*B,'formula','El profesor pide tan(2φ/3), no tan φ.'],[p.E,'datos','El empuje se multiplica por 1,5.'],[p.V*t,'datos','Falta el término de cohesión c·A.']]}; }},

{id:'muroforjado', t:'t13', ex:true, nombre:'Modelo examen · Muro con forjado en cabeza: fuerza F',
 rand(){ for(;;){ const p={forj:1, tw:P([0.3,0.4,0.5]), pt:P([1.6,1.8,2,2.2,2.4]), Ht:P([3,3.4,3.8]), hz:P([0.5,0.6,0.75]), P1:R(10,60,5), Pm:R(10,35,5), Pz:R(25,60,5), E:R(30,100,5), he:R(0.8,1.6,0.1)};
   const B=p.tw+p.pt, Mc=p.E*p.he-(p.P1+p.Pm)*(B/2-p.tw/2); if(Math.abs(Mc)>=8) return p; } },
 solve(p){ const B=p.tw+p.pt, br=B/2-p.tw/2, Mc=p.E*p.he-(p.P1+p.Pm)*br, F=2*Math.abs(Mc)/p.Ht, comp=Mc>0;
  return {fig:svgMuro(p), enun:`En el muro dibujado (1 m), si fuera posible disponer de un forjado en la parte superior del muro (a ${n(p.Ht)} m de la base), calcula la fuerza horizontal F necesaria para garantizar la estabilidad a vuelco e indica si sería una tracción o una compresión para el forjado. Las cargas de ${p.P1} y ${p.Pm} kN actúan en el eje del alzado y la de ${p.Pz} kN en el centro de la zapata.`,
   datos:[`B = ${n(B)} m`,`alzado ${n(p.tw)} m junto al trasdós`,`verticales ${p.P1}+${p.Pm} kN (eje alzado), ${p.Pz} kN (centro)`,`E=${p.E} kN a ${n(p.he)} m`,`forjado a h = ${n(p.Ht)} m`], pide:'ΣM respecto al centro de la base, F y su tipo.', formula:'ΣM(centro) = E·he − (cargas del alzado)·(B/2 − e/2) ; F·h·0,9 = ΣM·1,8 → F = 2·ΣM/h', porque:'Con forjado el muro es «de sótano»: suponemos la resultante centrada en la zapata y el forjado aporta lo que falta (diapositivas, fase 3ª/4ª; pizarra: F·h ≥ M·2,0).',
   pasos:[S('Brazo de las cargas del alzado respecto al centro',`${n(B)}/2 − ${n(p.tw)}/2`,br,'m'), S('ΣM respecto al centro (+ = hacia el intradós)',`${p.E}·${n(p.he)} − (${p.P1}+${p.Pm})·${n(br)}`,Mc,'kN·m',{f:true,d:1}), S('Fuerza en el forjado F = 2·|ΣM|/h',`2·${n(Math.abs(Mc),1)}/${n(p.Ht)}`,F,'kN',{f:true}),
    {q:'El forjado trabaja a…',calc:comp?'ΣM positivo: la cabeza tiende a irse hacia el intradós y el forjado la empuja de vuelta → compresión':'ΣM negativo: dominan los pesos, la cabeza tiende a ir hacia las tierras y el forjado tira de ella → tracción',val:comp?'Compresión':'Tracción',u:'',opts:['Compresión','Tracción'],f:true}],
   interp:`F = ${n(F)} kN por metro de muro, en ${comp?'compresión':'tracción'}. El peso de la zapata no da momento porque está en el centro.`,
   traps:[[Math.abs(Mc)/p.Ht,'formula','F·h·0,9 = M·1,8 → F = 2·M/h (falta el factor 2).'],[2*p.E*p.he/p.Ht,'datos','Hay que restar el momento de las cargas del alzado respecto al centro.']]}; }},

{id:'pilotetrac', t:'t12', ex:true, nombre:'Modelo examen · Pilote traccionado por fuste',
 rand:()=>({Q:R(200,600,50), L:R(6,16,1), T:R(100,400,25)}),
 solve(p){ const q=p.Q/p.L, Qf=p.T/0.7, L=Qf/q;
  return {enun:`Un pilote trabajando por fuste con una compresión de ${p.Q} kN necesita ${p.L} m de longitud para cumplir a hundimiento. Calcula la longitud necesaria para resistir una tracción de ${p.T} kN.`,
   datos:[`${p.Q} kN con ${p.L} m (solo fuste)`,`tracción ${p.T} kN`,'a tracción: 0,70·Qf'], pide:'Longitud a tracción.', formula:'resistencia por metro = Q/L ; a tracción Vp ≤ 0,70·Qf → L = T / (0,70·Q/L)', porque:'A compresión trabaja todo el fuste; a tracción solo el fuste y reducido al 70 %.',
   pasos:[S('Resistencia de fuste por metro',`${p.Q}/${p.L}`,q,'kN/m'), S('Fuste necesario a tracción',`${p.T}/0,70`,Qf,'kN'), S('Longitud necesaria',`${n(Qf)}/${n(q)}`,L,'m',{f:true})],
   interp:`Hace falta ${n(L)} m: a tracción cada metro rinde un 30 % menos.`, traps:[[p.T/q,'formula','A tracción solo vale el 70 % del fuste.'],[0.7*p.T/q,'operaciones','Se divide entre 0,70, no se multiplica.']]}; }},

{id:'muroarmado', t:'t16', ex:true, nombre:'Modelo examen · Muro: Us y As por resistencia',
 rand:()=>({e:P([0.25,0.3,0.35,0.4]), H:P([3,3.5,4,5]), E:R(40,120,5), fck:P([25,30,35])}),
 solve(p){ const he=p.H/2, Mk=p.E*he, Md=1.4*Mk, d=p.e-0.05, z=0.9*d, Us=Md/z, As=Us*1000/fsd, Ml=0.375*1*d*d*p.fck/1.5*1000;
  return {enun:`En un muro de ${n(p.e*100)} cm de espesor y ${n(p.H)} m de altura que recibe un empuje del terreno de ${p.E} kN (por metro de muro) a ${n(he)} m de altura desde la base del muro, calcula la capacidad mecánica (Us) de las armaduras y el área de armadura necesaria (As) por resistencia suponiendo hormigón HA-${p.fck} y armado B-500.`,
   datos:[`e=${n(p.e)} m`,`E=${p.E} kN a ${n(he)} m`,`HA-${p.fck}, B-500`,'supuestos: recubrimiento mecánico 5 cm, z = 0,9d (muro = elemento superficial), γf = 1,4'], pide:'Med, Us y As; comprobar Mlim.', formula:'Mek = E·h ; Med = 1,4·Mek ; d = e − 0,05 ; z = 0,9·d ; Us = Med/z ; As = Us/fsd (fsd = 500/1,15) ; Med ≤ Mlim = 0,375·b·d²·fcd', porque:'El muro en ménsula es un voladizo: el momento máximo está en el arranque y tracciona el trasdós. Método general de flexión.',
   pasos:[S('Momento característico Mek',`${p.E}·${n(he)}`,Mk,'kN·m'), S('Momento de cálculo Med',`1,4·${n(Mk)}`,Md,'kN·m'), S('Canto útil d',`${n(p.e)} − 0,05`,d,'m'), S('Brazo z = 0,9d',`0,9·${n(d)}`,z,'m',{d:3}), S('Capacidad mecánica Us',`${n(Md)}/${n(z,3)}`,Us,'kN',{f:true}), S('Área As',`${n(Us)}·1000/${n(fsd,1)}`,As,'mm²',{d:0,f:true}), S('Momento límite (b = 1 m)',`0,375·1·${n(d)}²·${n(p.fck/1.5*1000,0)}`,Ml,'kN·m'), SN('¿Med ≤ Mlim?',`${n(Md)} frente a ${n(Ml)}`,Md<=Ml)],
   interp:`As = ${n(As,0)} mm²/m en el trasdós. El HA-${p.fck} solo interviene en la comprobación de Mlim.`,
   traps:[[Mk/z*1000/fsd,'datos','Falta mayorar el momento (×1,4).'],[Md/(0.75*d),'formula','En muros (superficiales) z = 0,9d.'],[Us*1000/500,'datos','fsd = 500/1,15.'],[Md/(0.9*p.e),'datos','Usa el canto útil d = e − recubrimiento.']]}; }},

{id:'zapdescarm', t:'t15', ex:true, nombre:'Modelo examen · Zapata rígida con pilar descentrado: Us y As',
 rand(){ for(;;){ const B=P([2,2.2,2.4]), e=P([0.2,0.3,0.4,0.5]), a=P([0.4,0.5,0.6]), H=P([0.6,0.7,0.8,0.9]); if(B/2+e-a/2<=2*H) return {B,e,a,H,N:R(400,1200,50),fck:P([25,30])}; } },
 solve(p){ const v=p.B/2+p.e-p.a/2, Nd=1.4*p.N, Md=Nd*p.e, F=Nd/2+Md/(p.B/2), d=p.H-0.05, T=F*(1/(0.85*d))*(p.B-p.a)/4, As=T*1000/400;
  return {enun:`En una zapata de ${n(p.B*100)}×${n(p.B*100)}×${n(p.H*100)} cm con pilar de ${n(p.a*100)}×${n(p.a*100)} cm que transmite Nek = ${n(p.N)} kN de axil pero que está descentrado ${n(p.e*100)} cm en la dirección paralela a B, calcula la capacidad mecánica (Us) de las armaduras y el área de armadura necesaria (As) por resistencia en esa dirección, suponiendo HA-${p.fck} y B-500.`,
   datos:[`B=${n(p.B)} m, H=${n(p.H)} m, a=${n(p.a)} m`,`Nek=${n(p.N)} kN, e=${n(p.e)} m`,'supuestos: recubrimiento mecánico 5 cm, γf = 1,4, fyd ≤ 400 N/mm²'], pide:'Comprobar que es rígida, Td (= Us) y As.', formula:'rígida si v ≤ 2H ; Nd = 1,4·N ; Md = Nd·e ; fuerza en la mitad más cargada = Nd/2 + Md/(B/2) ; Td = F·(1/(0,85d))·(B − a)/4 ; As = Td/400', porque:'Zapata rígida → bielas y tirantes. El descentramiento es un momento Md = Nd·e y, según las diapositivas, «a Nd/2 hay que sumarle Md/(L/2)».',
   pasos:[S('Peor vuelo v = B/2 + e − a/2',`${n(p.B)}/2 + ${n(p.e)} − ${n(p.a)}/2`,v,'m'), {q:'¿Rígida (v ≤ 2H)?',calc:`${n(v)} ≤ 2·${n(p.H)} = ${n(2*p.H)}`,val:'Rígida',u:'',opts:['Rígida','Flexible']}, S('Axil de cálculo Nd',`1,4·${n(p.N)}`,Nd,'kN'), S('Momento por descentramiento Md',`${n(Nd)}·${n(p.e)}`,Md,'kN·m'), S('Fuerza en la mitad más cargada',`${n(Nd)}/2 + ${n(Md)}/(${n(p.B)}/2)`,F,'kN'), S('Canto útil d',`${n(p.H)} − 0,05`,d,'m'), S('Tracción del tirante Td = Us',`${n(F)}·(1/(0,85·${n(d)}))·(${n(p.B)} − ${n(p.a)})/4`,T,'kN',{f:true}), S('Área As',`${n(T)}·1000/400`,As,'mm²',{d:0,f:true})],
   interp:'Armadura en la cara inferior, en la dirección del descentramiento. Después se compara con el mínimo (1,23 ‰) y se adopta el mayor.',
   traps:[[(Nd/2)*(1/(0.85*d))*(p.B-p.a)/4,'datos','Falta el efecto del descentramiento: a Nd/2 hay que sumarle Md/(B/2).'],[T/1.4,'datos','Falta mayorar el axil (×1,4).'],[T*1000/fsd,'datos','En bielas y tirantes fyd se limita a 400 N/mm².']]}; }},

{id:'puntera', t:'t15', ex:true, nombre:'Modelo examen · Puntera: As, Amín, Ø y separación',
 rand:()=>{ const D=P([20,25]); return {h:P([0.5,0.6,0.7,0.8]), As:R(2000,D===20?6000:8000,250), D}; },
 solve(p){ const A={12:113,16:201,20:314,25:490}, Amin=0.00123*1000*p.h*1000, Ap=Math.max(p.As,Amin), s1=100*A[p.D]/Ap, s1b=Math.min(s1,30), s2=Math.min(100*A[12]/Amin,30);
  return {enun:`En una puntera de ${n(p.h*100)} cm de espesor el área de armadura necesaria por resistencia es de ${n(p.As,0)} mm²/m. Calcula el armado mínimo y las armaduras (Ø y separación) de la cara inferior en las dos direcciones, usando Ø${p.D} en la dirección principal y Ø12 en la longitudinal.`,
   datos:[`h=${n(p.h*100)} cm`,`As=${n(p.As,0)} mm²/m`,`Ø${p.D} = ${A[p.D]} mm², Ø12 = 113 mm²`,'Amín = 1,23 ‰·Ac por dirección'], pide:'Amín, separación de Ø'+p.D+' y separación de Ø12.', formula:'Amín = 0,00123·(1000·h) mm²/m ; As adoptada = máx(As, Amín) ; s (cm) = 100·AØ / As adoptada ; 5 ≤ s ≤ 30 cm', porque:'Primero se compara el armado por resistencia con el mínimo; después se reparte el área por metro en barras.',
   pasos:[S('Armado mínimo por metro',`0,00123·1000·${n(p.h*1000)}`,Amin,'mm²/m',{d:0,f:true}), S('As adoptada (la mayor)',`máx(${n(p.As,0)} ; ${n(Amin,0)})`,Ap,'mm²/m',{d:0}), S(`Separación máxima de Ø${p.D} (transversal, cara inferior)`,`100·${A[p.D]}/${n(Ap,0)} → máx. 30`,s1b,'cm',{d:1,f:true}), S('Separación de Ø12 (longitudinal, cara inferior: mínimo)',`100·113/${n(Amin,0)} → máx. 30`,s2,'cm',{d:1,f:true})],
   interp:`Cara inferior: Ø${p.D} cada ${n(Math.floor(s1b),0)} cm (redondeando hacia abajo) en la dirección principal y Ø12 cada ${n(Math.floor(s2),0)} cm en la otra. La cara superior de una puntera está comprimida: según las diapositivas no necesita armado por cálculo (pendiente de confirmar si el profesor pide disponer en ella el mínimo; en ese caso, Ø12 a la misma separación que la longitudinal).${s1<5?' Ojo: la separación sale menor de 5 cm; habría que usar un diámetro mayor.':''}`,
   traps:[[100*A[p.D]/Amin,'datos','La dirección principal debe cubrir As (que es mayor que el mínimo).'],[A[p.D]/Ap*1000,'unidades','s(cm) = 100·AØ/As con As en mm²/m.'],[0.002*1000*p.h*1000,'formula','2 ‰ es el mínimo de muros; en zapatas y punteras 1,23 ‰.']]}; }}
);
const G = typeof window!=='undefined'?window:globalThis;
G.EJERCICIOS = EJ; G.fmtNum = n;
})();
