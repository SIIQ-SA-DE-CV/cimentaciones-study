// SIMBOLOGÍA Y NOMENCLATURA de cada tema.
// Cada fila: [símbolo, qué significa, qué representa físicamente, unidad].
// El símbolo usa primero la notación del profesor; entre paréntesis, otras formas habituales o cómo la escribe él.
const SIMB = {

t1: [
 ['CTE-DB-SE-C','Código Técnico de la Edificación, Documento Básico de Seguridad Estructural: Cimientos','La norma que regula el terreno, las cimentaciones y las contenciones','—'],
 ['CE','Código Estructural (RD 470/2021)','La norma que regula los elementos de hormigón: materiales, armado, durabilidad','—'],
 ['kN','Kilonewton','Fuerza: 1 kN equivale aproximadamente al peso de 100 kg','kN'],
 ['σ','Tensión o presión (sigma)','Fuerza repartida sobre una superficie','kN/m²'],
 ['kN/m²  ·  kp/cm²  ·  MPa  ·  N/mm²','Unidades de presión','100 kN/m² = 1 kp/cm² = 0,1 N/mm² = 0,1 MPa','—'],
 ['qadm (σadm)','Carga admisible del terreno','Presión máxima que el terreno aguanta con seguridad bajo una cimentación','kN/m²'],
 ['γ, γw, γc (Y, Yw, Yc)','Peso específico (el profesor escribe Y): en general, del agua y del hormigón','Peso de 1 m³ de material: terreno 15–22, agua γw = 10, hormigón armado γc = 25','kN/m³'],
 ['qu, cu, NSPT','Compresión simple, cohesión sin drenaje (cu = qu/2) y golpes del ensayo SPT','Datos del terreno con los que se estima su carga admisible','kN/m², kN/m², golpes'],
 ['φ (Ø, Θ)','Ángulo de rozamiento interno del terreno','Cuánto «roza» el suelo consigo mismo: define la pendiente que se sostiene','grados (º)'],
 ['c','Cohesión del terreno','Lo «pegados» que están los granos (importante en arcillas)','kN/m²'],
 ['γR, γE, γM, γf (Yr, Ye, Ym, Yf)','Coeficientes de seguridad de estabilidad (R resistencia, E acciones, M materiales) y de mayoración de esfuerzos (f)','Números por los que se divide la resistencia o se multiplican las acciones para tener margen','—'],
 ['γc, γs (coeficientes)','Coeficientes de seguridad del hormigón (1,5) y del acero (1,15)','Ojo: γc también es el peso específico del hormigón (25 kN/m³); el contexto lo distingue','—'],
 ['Ek, Ed','Valor característico y valor de cálculo de una acción o esfuerzo','Ek es el valor «real» estimado; Ed = γf·Ek es el valor ya mayorado','kN, kN·m'],
 ['fck, fcd','Resistencia característica y de cálculo del hormigón a compresión','fcd = fck/1,5: lo que se usa en el cálculo','N/mm²'],
 ['fsk, fsd (fyk, fyd)','Resistencia característica y de cálculo del acero','fsd = fsk/1,15: lo que se usa en el cálculo','N/mm²']
],

t2: [
 ['SPT, NSPT (Nspt)','Ensayo de penetración estándar y su resultado','Golpes necesarios para clavar una cuchara en el fondo de un sondeo: más golpes, suelo más compacto','nº de golpes'],
 ['N20, N30','Golpes de un ensayo con borros (N20) y su equivalente en SPT (N30)','Dos formas de contar golpes; N30 es la del SPT','nº de golpes'],
 ['qu','Resistencia a compresión simple','Presión a la que se rompe una muestra de suelo sin confinar','kN/m²'],
 ['cu','Cohesión sin drenaje (u = undrained)','Cohesión del suelo saturado a corto plazo; cu = qu/2','kN/m²'],
 ['c, φ','Cohesión y ángulo de rozamiento interno','Parámetros de resistencia al corte que da el ensayo de corte directo','kN/m², º'],
 ['E, ν','Módulo de elasticidad y coeficiente de Poisson','Cuánto se deforma el terreno al cargarlo (E bajo = se deforma mucho)','MN/m², —'],
 ['MN/m²','Meganewton por metro cuadrado','1 MN/m² = 1.000 kN/m²','—'],
 ['Cu, Cc, LL, LP','Coeficientes de uniformidad y de curvatura; límites líquido y plástico','Resultados de la granulometría y de la plasticidad (ver tema de suelos)','—, —, %, %'],
 ['CD, UU','Corte directo consolidado-drenado (CD) y sin consolidar ni drenar (UU)','Las dos formas de hacer el ensayo de corte directo: a largo y a corto plazo','—'],
 ['γ','Peso específico','Peso de 1 m³ de cada estrato (natural y saturado)','kN/m³'],
 ['qadm','Carga admisible','Presión que el estudio permite aplicar en un estrato (cimentación superficial)','kN/m²'],
 ['Rpd, Rfd','Resistencia de cálculo en punta y en fuste','Lo que aguanta cada m² de punta o de rozamiento lateral de un pilote (ya con seguridad)','kN/m²'],
 ['NF','Nivel freático','Cota a la que la presión del agua es cero; por debajo, el terreno está bajo el agua','m'],
 ['C-0 … C-4','Tipo de construcción (CTE tabla 3.1)','Clasificación por nº de plantas (sótanos incluidos) y superficie','—'],
 ['T-1, T-2, T-3','Grupo de terreno (CTE tabla 3.2)','T-1 favorable, T-2 intermedio, T-3 desfavorable','—'],
 ['dmáx, P','Distancia máxima entre puntos y profundidad orientativa del reconocimiento (CTE tabla 3.3)','Cada cuánto hay que reconocer y hasta dónde bajar','m']
],

t3: [
 ['G, S, M, C','Gravas, Arenas, Limos (M), Arcillas (C) en la clasificación USCS','Tipo de suelo, de mayor a menor tamaño de grano','—'],
 ['SW, SP, GW, GP, GM, GC, SM, SC','Nombre USCS de dos letras','Tipo de suelo + graduación o tipo de finos; por ejemplo SW = arena bien graduada','—'],
 ['W, P','Bien graduado (W) y mal graduado (P)','W = hay granos de muchos tamaños; P = granos casi todos iguales','—'],
 ['L, H','Baja (L) y alta (H) plasticidad','Cuánta agua admiten los finos y cuánto cambian de volumen','—'],
 ['%pasa','Porcentaje del suelo que pasa por un tamiz (el que atraviesa la malla)','Es el dato que se lee en el eje vertical de la curva granulométrica; por 2 mm y por 0,08 mm','%'],
 ['gravas, arenas, finos','Proporción de cada fracción del suelo','Gravas = lo retenido en el tamiz de 2 mm; arenas = entre 2 y 0,08 mm; finos = lo que pasa por 0,08 mm','%'],
 ['D10, D30, D60','Diámetros por los que pasa el 10 %, 30 % y 60 % del suelo','Se leen en la curva granulométrica; D10 es el diámetro eficaz','mm'],
 ['Cu','Coeficiente de uniformidad (mayúscula)','Cu = D60/D10: cuánto se «abre» la curva','—'],
 ['Cc','Coeficiente de curvatura','Cc = D30²/(D60·D10): forma de la curva','—'],
 ['LL, LP','Límite líquido y límite plástico','Humedades a las que un fino pasa de líquido a plástico y de plástico a sólido','%'],
 ['qu','Resistencia a compresión simple','Se usa para decidir si una roca es tan mala que se trata como suelo (qu < 2,5 MPa)','MPa'],
 ['RQD','Índice de calidad de la roca','Cuánto está fracturada: menor de 25 = muy fracturada','%'],
 ['ISRM (I … VI)','Grado de meteorización','I roca sana … VI suelo residual','—']
],

t4: [
 ['γ, γw, γs','Peso específico en general, del agua (10) y de las partículas sólidas','Peso de 1 m³ de material','kN/m³'],
 ['γ′ (Y′), γsat, γd','Peso específico natural, saturado y seco','Peso de 1 m³ de suelo húmedo, con todos los huecos con agua, o seco','kN/m³'],
 ['φ (Ø, Θ), φ′, φu','Ángulo de rozamiento interno (total, efectivo y sin drenaje)','Pendiente que forma el suelo en reposo; φ′ a largo plazo con drenaje; φu a corto plazo sin drenaje','grados (º)'],
 ['c, c′, cu, Cu','Cohesión (total, efectiva y sin drenaje; el profesor también escribe Cu)','Adhesión entre granos; cu = qu/2 en arcillas saturadas','kN/m²'],
 ['qu','Resistencia a compresión simple','Presión de rotura de una muestra sin confinar','kN/m²'],
 ['E','Módulo de elasticidad','Relación entre tensión y deformación (bajo = muy deformable)','MN/m²'],
 ['ν','Coeficiente de Poisson','Deformación transversal cuando hay deformación longitudinal','—'],
 ['V, Vs, Vh, Vw, Va','Volumen total, de sólidos, de huecos, de agua y de aire','V = Vs + Vh y Vh = Vw + Va','m³'],
 ['Ps, Pw','Peso de los sólidos y peso del agua','Para calcular γ, γd y la humedad','kN'],
 ['w','Humedad','w = Pw/Ps','%'],
 ['n, e','Porosidad e índice de huecos','n = (Va+Vw)/V; e = (Va+Vw)/Vs: cuánto vacío hay','—'],
 ['Sr','Grado de saturación','Sr = Vw/(Va+Vw): 0 % seco, 100 % saturado','%'],
 ['Gs','Densidad relativa de las partículas','Gs = γs/γw','—'],
 ['LL, LP','Límites líquido y plástico','Marcan los estados líquido, plástico y sólido de un fino','%']
],

t5: [
 ['N, Axil','Axil o esfuerzo axil del pilar','Fuerza vertical que el pilar transmite a la cimentación','kN'],
 ['ΣN, ΣAxil, ΣAxiles','Suma de los axiles de todos los pilares','Carga total que recibe una losa','kN'],
 ['qadm','Carga admisible del terreno','Presión máxima que aguanta el terreno','kN/m²'],
 ['S','Superficie de apoyo del cimiento (el profesor también usa A)','S = Axil/qadm: área necesaria','m²'],
 ['B, L','Ancho (lado menor) y largo (lado mayor) del cimiento','Dimensiones en planta','m'],
 ['D','Profundidad del plano de apoyo','Cuánto se baja el cimiento desde la superficie','m'],
 ['D/B','Relación profundidad / ancho','0,25–1 superficial; 1–5 semiprofunda (pozo)','—'],
 ['Qtope','Carga tope de un pilote','Máximo axil que aguanta un pilote como pieza de hormigón','kN'],
 ['Ø','Diámetro del pilote','Se usa para elegir Qtope','cm'],
 ['NF, Hw','Nivel freático y altura del agua sobre el apoyo','Si el agua está sobre o cerca del apoyo hay que hacer estanco y equilibrar subpresiones','m'],
 ['q','Presión transmitida al terreno','En suelos expansivos debe ser mayor que la presión de hinchamiento','kN/m²']
],

t6: [
 ['N (Nek)','Axil del pilar (característico)','Carga vertical que baja por el pilar','kN'],
 ['qadm','Carga admisible del terreno','Presión máxima aceptable','kN/m²'],
 ['A (S)','Área de la zapata o superficie de apoyo','A = 1,10·N/qadm','m²'],
 ['1,10','Factor de peso propio','Suma el 10 % que pesa la propia zapata','—'],
 ['B, L, H','Ancho, largo y canto (espesor) de la zapata','Dimensiones del cimiento (B×L×H)','m'],
 ['a','Lado del pilar','Para medir el vuelo','m'],
 ['V','Vuelo de la zapata','Lo que sobresale desde la cara del pilar hasta el borde: V = (B − a)/2','m'],
 ['ΣN','Suma de axiles de todos los pilares','Carga total sobre la losa','kN'],
 ['σ','Presión sobre el terreno','σ = ΣN·1,10/S: debe ser ≤ qadm','kN/m²'],
 ['S (losa)','Superficie total de la losa','Área que ocupa la losa','m²'],
 ['Nmáx','Mayor axil entre los pilares','Se usa en H(cm) ≥ 1,5·√N','kN'],
 ['L (luz)','Mayor distancia entre pilares de la losa','Fija el canto mínimo L/10','m'],
 ['qu, NSPT','Resistencia a compresión simple y golpes del SPT','Datos de las tablas de carga admisible estimada','kN/m², golpes']
],

t7: [
 ['N (Nek)','Axil del pilar','Carga vertical que hay que repartir entre los pilotes','kN'],
 ['Nº','Número de pilotes de un encepado','Nº ≥ 1,10·N/Qtope, redondeado hacia arriba','—'],
 ['Qtope','Carga tope estructural del pilote','Qtope = área × σ; depende del diámetro y de si es hincado o perforado','kN'],
 ['σ (en Qtope)','Tensión admisible del hormigón del pilote','7,5 N/mm² hincados; 4 N/mm² perforados','N/mm²'],
 ['Ap','Área transversal (de la punta) del pilote','π·Ø²/4','cm²'],
 ['Ø','Diámetro del pilote','Se mide en cm','cm'],
 ['s','Separación entre ejes de pilotes','En encepados s ≥ 3·Ø','m'],
 ['b','Distancia del pilote al borde del encepado','b ≥ 25 cm desde la cara del pilote','cm'],
 ['H','Canto del encepado','H ≥ Ø, ≥ V/2 y recomendado ≥ 40 cm','m'],
 ['V','Vuelo del encepado','Distancia desde la cara del pilar al eje de pilote más lejano','m'],
 ['n, m','Número de pilotes en cada dirección del encepado','Decide si hay que arriostrar','—'],
 ['CPI-2 … CPI-8','Tipos de pilote «in situ» (antigua NTE)','Forma de ejecución: desplazamiento, extracción, perforación o barrenado','—']
],

t8: [
 ['N','Axil o fuerza axial','Fuerza en la dirección de la viga (tracción o compresión)','kN'],
 ['V','Cortante','Fuerza perpendicular a la viga que tiende a cortarla','kN'],
 ['M','Momento flector','Tendencia a doblar la viga','kN·m'],
 ['e','Excentricidad (descentramiento del pilar)','Distancia entre el eje del pilar y el centro de la zapata','m'],
 ['L','Luz o longitud de la viga entre apoyos','Distancia entre las dos zapatas','m'],
 ['q','Carga repartida por metro','Peso de la fachada o muro que apoya sobre la viga','kN/m'],
 ['H','Canto de la viga (altura de su sección)','Altura mínima: H ≥ L/10 en la de apoyo','m'],
 ['H (en viga de atado)','Fuerza horizontal que la viga transmite entre cimientos','Es una fuerza, no una altura (se aclara en el texto)','kN'],
 ['B','Ancho de la sección de la viga','Mínimo 30 cm','m'],
 ['T, C','Tracción y compresión','Sentido del axil de la viga de atado','—']
],

t9: [
 ['H','Altura de tierras que contiene el muro o la pantalla','Desnivel que hay que sujetar','m'],
 ['e','Espesor del muro o de la pantalla','e = H/10 en ménsula; H/3 en gravedad; 25 cm + 5 cm por sótano extra','m, cm'],
 ['B','Ancho de la zapata del muro','B zapata','m'],
 ['h','Canto de la zapata del muro','Mínimo 25 cm; recomendado 40 cm','m'],
 ['V','Vuelo de la zapata','Parte que sobresale del alzado (talón o puntera)','m'],
 ['Le','Longitud de empotramiento de la pantalla','Parte enterrada por debajo del fondo de excavación','m'],
 ['Ø','Diámetro de los pilotes de la pantalla','Separación entre pilotes s = 2·Ø','cm'],
 ['s','Separación entre ejes de pilotes de la pantalla','2·Ø en pantallas de pilotes','m'],
 ['D','Diámetro del bulbo del anclaje','El bulbo mide al menos 4·D de largo','cm'],
 ['φ (Ø, Θ)','Ángulo de rozamiento interno','Si la pendiente es menor o igual que φ no hace falta contención','grados (º)'],
 ['W, S (subpresión)','Peso de la losa y subpresión del agua','La losa debe pesar más que la presión que el agua empuja hacia arriba: W ≥ S','kN'],
 ['NF','Nivel freático','Si está sobre el fondo de excavación se elige pantalla continua','m']
],

t10: [
 ['σv','Tensión vertical','Presión que produce el peso de lo que hay encima de un punto','kN/m²'],
 ['σh','Tensión horizontal','Presión con la que el terreno empuja de lado','kN/m²'],
 ['σ','Tensión o presión (sigma)','Fuerza repartida sobre una superficie','kN/m²'],
 ['σtotal, σefectiva, σhidrostática','Tensión total, efectiva e hidrostática (fórmula obligatoria del profesor)','σtotal = σefectiva + σhidrostática (Ley de Terzaghi)','kN/m²'],
 ['Σ','Suma (sumatorio)','Σ(Hi·γi): suma de «altura × peso» de cada estrato','—'],
 ['δ','Ángulo de rozamiento entre el muro y el terreno (solo en el método de Coulomb)','Entre 1/3 y 2/3 de φ','grados (º)'],
 ['E1, E2','Empuje del triángulo de tierras (E1) y del rectángulo de sobrecarga (E2)','Cada diagrama de presiones se sustituye por una fuerza por metro de muro','kN'],
 ['M','Momento de los empujes','Suma de cada empuje por la altura a la que actúa','kN·m'],
 ['σ′v, σ′','Tensión vertical efectiva','La parte de la presión que soporta el esqueleto del suelo (sin agua)','kN/m²'],
 ['u','Presión hidrostática (del agua)','Presión del agua en un punto, igual en todas las direcciones','kN/m²'],
 ['H, Hi','Altura de terreno (total, y de cada estrato)','Altura de las capas que hay por encima del punto estudiado','m'],
 ['Hw','Altura de agua','Distancia desde el nivel freático hasta el punto','m'],
 ['γ (Y), γi, γsat, γw','Peso específico (de cada estrato, saturado y del agua)','Peso de 1 m³; γw = 10','kN/m³'],
 ['Q','Sobrecarga en superficie','Carga extra sobre el terreno (rellenos, losas…)','kN/m²'],
 ['K','Coeficiente de empuje','Cuánto de la presión vertical se convierte en horizontal','—'],
 ['K0 (Ko), Ka, Kp','Coeficientes de empuje en reposo, activo y pasivo','Según se mueva o no la contención','—'],
 ['φ (Ø, Θ)','Ángulo de rozamiento interno','Con él se calculan K0, Ka y Kp','grados (º)'],
 ['E','Fuerza de empuje (resultante)','Fuerza que sustituye a un diagrama de presiones, por metro de muro','kN'],
 ['h','Altura a la que actúa la resultante','Se mide desde la base','m'],
 ['P, a','Carga lineal y su distancia al muro','Para cargas puntuales o lineales alejadas','kN/m, m'],
 ['emáx','Empuje máximo del diagrama','Valor mayor de la presión horizontal','kN/m²'],
 ['q neta, q bruta','Presión neta y bruta','Neta = bruta menos la presión que ya existía antes de construir','kN/m²']
],

t11: [
 ['Vk, Hk, Mk','Axil, cortante y momento característicos en la cara superior del cimiento','Fuerzas que baja el pilar (sin mayorar)','kN, kN, kN·m'],
 ['V, H, M','Axil, cortante y momento en la base de la zapata','Fuerzas que llegan al terreno (ya con el peso de la zapata)','kN, kN, kN·m'],
 ['Pz','Peso de la zapata','Pz = B·L·H·25 (25 = peso específico del hormigón)','kN'],
 ['V′k, H′k, M′k','Los mismos esfuerzos trasladados a la base del cimiento','V′ = Vk + peso de la zapata; H′ = Hk; M′ = Mk ± Hk·h','kN, kN, kN·m'],
 ['ΣV, ΣH, ΣM','Suma de fuerzas verticales, horizontales y de momentos','Se calculan en la base del cimiento','kN, kN, kN·m'],
 ['h (H)','Canto del cimiento','Distancia entre la cara superior y la base','m'],
 ['e','Excentricidad','Distancia entre el punto de paso de la carga y el centro: e = ΣM/ΣV','m'],
 ['B, L','Ancho y largo de la zapata','Dimensiones en planta','m'],
 ['Bef, Lef, B′, B*, L*','Ancho y largo efectivos','Parte de la zapata que realmente trabaja: Lef = L − 2·e','m'],
 ['Aef, A′, S′, A*','Área efectiva','Aef = Lef·Bef','m²'],
 ['σ','Presión sobre el terreno','σ = V′k/Aef: debe ser ≤ qadm','kN/m²'],
 ['qadm','Carga admisible (ya con coeficiente 3,0)','Presión máxima del terreno','kN/m²'],
 ['μ','Coeficiente de rozamiento','μ = tan φ: lo usa una pizarra en lugar de tan(2φ/3)','—'],
 ['cu, a′','Cohesión sin drenaje y adherencia entre terreno y cimiento','Aparecen al comparar con el CTE: a′ = 0 a largo plazo y a′ = cu a corto plazo','kN/m²'],
 ['Frmax, Fr','Fuerza máxima de rozamiento en la base','Lo que frena el deslizamiento','kN'],
 ['φ, φ′ (Ø, Θ)','Ángulo de rozamiento del terreno bajo la zapata (φ′ = efectivo, a largo plazo)','Se usa 2φ/3 en la fórmula del profesor','grados (º)'],
 ['c','Cohesión del terreno','Aporta rozamiento adicional c·Aef','kN/m²'],
 ['O','Borde de la zapata alrededor del cual giraría','Punto respecto al que se toman los momentos del vuelco','—'],
 ['β','Distorsión angular','β = δ/L; δ es la diferencia de asientos y L la distancia entre los puntos','—'],
 ['δ','Asiento diferencial (y, en el CTE, ángulo de rozamiento terreno-cimiento)','Diferencia de asientos entre dos cimientos; en la comparación con el CTE, δ = 3/4·φ′','mm, º']
],

t12: [
 ['V, H, M, Vk, Hk, Mk','Axil, cortante y momento (característicos) en la base del encepado','Fuerzas que hay que repartir entre los pilotes','kN, kN, kN·m'],
 ['Vek, Nek','Cortante y axil característicos del pilar (notación del examen)','Fuerzas que el pilar entrega al encepado','kN'],
 ['h','Canto del encepado','Brazo del cortante respecto a la cabeza de los pilotes: M = Vek·h','m'],
 ['Q, L','Resistencia del pilote por fuste a compresión y su longitud','Se usan para saber cuánto resiste cada metro de fuste','kN, m'],
 ['N, Nº','Número total de pilotes del encepado','Entre ellos se reparten V y H','—'],
 ['n (nº)','Número de pilotes comprimidos (o traccionados) por el momento','Los de un lado del eje de giro; depende de la disposición','—'],
 ['d','Distancia entre las filas extremas de pilotes','Brazo del par de fuerzas que forma el momento','m'],
 ['Vp, Np, Vpk, Npek','Axil que recibe cada pilote','Vp = V/N ± M/(d·n)','kN'],
 ['Hp, Hpk, Vpek','Cortante que recibe cada pilote','Hp = H/N','kN'],
 ['Pencepado','Peso del encepado','Aproximadamente el 10 % del axil','kN'],
 ['Qp','Resistencia por punta','Lo que aguanta la punta del pilote: Ap·Rpd','kN'],
 ['Qf','Resistencia por fuste','Lo que aguanta el rozamiento lateral: Σ Af·Rfd','kN'],
 ['Ap, Af','Área de la punta y del fuste','Af = perímetro × longitud','m²'],
 ['Rpd, Rfd, Rp, Rf','Resistencia de cálculo en punta y en fuste del terreno','Rpd = 4,5·qu o 400·NSPT; Rfd = qu/5 o 20 + 2·NSPT','kN/m²'],
 ['qu, NSPT, Nspt','Compresión simple y golpes del SPT','Datos del estudio geotécnico','kN/m², golpes'],
 ['Mp, Mpk','Momento en cabeza del pilote','Se considera 0: los pilotes trabajan solo a axil y cortante','kN·m'],
 ['π','Número pi (3,1416)','Perímetro de un círculo = π·Ø','—'],
 ['Σ','Suma (sumatorio)','Σ Af·Rfd: suma de las resistencias de fuste de cada estrato','—'],
 ['γR','Coeficiente de seguridad de resistencia','CTE: 3,0 en hundimiento y 3,5 en arrancamiento (el profesor usa 0,70·Qf)','—'],
 ['Ø (D)','Diámetro del pilote','Perímetro π·Ø','m'],
 ['Li','Longitud del pilote en cada estrato','Se multiplica por el perímetro y por Rfd','m'],
 ['η','Coeficiente de eficiencia de grupo','1 si s ≥ 3Ø; 0,7 si s = Ø','—'],
 ['T','Tracción sobre el pilote','Fuerza que tira del pilote hacia arriba','kN'],
 ['β','Coeficiente de rozamiento negativo','0,25 en arcillas blandas, 0,1 en arenas flojas, 0,8 en arenas densas','—'],
 ['Fs','Fuerza de rozamiento negativo','Carga extra que el terreno «cuelga» del pilote','kN']
],

t13: [
 ['V, Vk','Axil que baja por el muro','Carga vertical en coronación','kN'],
 ['Pm, Pz, Pt','Peso del muro (alzado), de la zapata y de las tierras sobre el talón','Pm = e·H·25; Pz = h·B·25; Pt = b·H·γ (por metro de muro)','kN'],
 ['E (Ea, Ep)','Empuje de tierras (activo y pasivo)','Fuerza horizontal del terreno sobre el muro','kN'],
 ['he, hE, h','Altura a la que actúa el empuje y altura del forjado','Brazos para calcular momentos','m'],
 ['ΣV, ΣH, ΣM, ΣE','Sumas de fuerzas verticales, horizontales, de momentos y de empujes','Se calculan respecto al centro o al borde O de la base','kN, kN, kN·m'],
 ['e','Espesor del alzado del muro','Se usa para calcular los brazos de las cargas','m'],
 ['B','Ancho de la base de la zapata del muro','B = talón + espesor + puntera','m'],
 ['H','Altura del muro','Para calcular pesos y empujes','m'],
 ['Vi, Ei','Cada fuerza vertical y cada empuje','Cada una se multiplica por su brazo (di, hi) para obtener su momento','kN'],
 ['Σ','Suma (sumatorio)','Σ(Vi·di): suma de los momentos de todas las fuerzas','—'],
 ['P','Peso de una parte (de las tierras, del muro o de la zapata)','P = volumen × peso específico, por metro de muro','kN'],
 ['dt, ds','Brazos del peso de las tierras (dt) y de las cargas del alzado (ds) respecto al centro de la base','Distancia horizontal hasta el centro','m'],
 ['O','Borde de la puntera','Punto alrededor del cual giraría el muro (vuelco)','—'],
 ['A, A*','Área de la base del muro por metro de longitud','A = B·1 m; en el deslizamiento se multiplica por la cohesión','m²'],
 ['μ','Coeficiente de rozamiento','En una pizarra μ = 0,3 en lugar de tan(2φ/3)','—'],
 ['Frmax, Fr','Fuerza de rozamiento máxima en la base','Frena el deslizamiento del muro','kN'],
 ['γE','Coeficiente de seguridad de las acciones','0,6 al empuje pasivo de la pantalla; en vuelco 0,9 y 1,8','—'],
 ['d, di, hi','Brazo de cada fuerza','Distancia desde la fuerza hasta el punto respecto al que se toman momentos','m'],
 ['F','Fuerza horizontal del forjado en cabeza','La que impide el vuelco en un muro de sótano; puede ser tracción o compresión','kN'],
 ['γ (Y)','Peso específico de las tierras','Se usa en Pt','kN/m³'],
 ['φ (Ø, Θ), c','Rozamiento y cohesión bajo la zapata','Datos para el deslizamiento','º, kN/m²'],
 ['Ka, Kp','Coeficientes de empuje activo y pasivo','Entran en las fórmulas de la pantalla volada','—'],
 ['Le, ΔLe','Empotramiento de la pantalla y su aumento (0,20·Le)','Longitud enterrada necesaria','m'],
 ['z0, z1','Profundidades del cortante máximo y del momento máximo','Puntos de la pantalla volada','m'],
 ['Tmáx, Mmáx','Cortante y momento máximos de la pantalla','Esfuerzos para armar','kN, kN·m']
],

t14: [
 ['HM, HA, HP','Hormigón en masa, armado y pretensado','Tipo de hormigón según lleve o no armadura','—'],
 ['fck (R)','Resistencia característica a compresión del hormigón','Es el número que aparece tras HA: HA-25 significa fck = 25','N/mm²'],
 ['F, B, P, S, L','Consistencia: Fluida, Blanda, Plástica, Seca, Líquida','Lo fluido que es el hormigón fresco (medido por el asentamiento en mm)','—'],
 ['TM','Tamaño máximo del árido','Tamaño de la piedra más grande: 20 mm en general, 40 mm en cimentaciones','mm'],
 ['X0, XC, XD, XS, XF, XA, XM','Clases de exposición ambiental','Qué ambiente va a sufrir el hormigón (humedad, cloruros, hielo, ataque químico…)','—'],
 ['AC','Hormigón autocompactante','Se escribe AC en lugar de la letra de consistencia','—'],
 ['fyk, fsk, fy','Límite elástico característico del acero','Tensión a partir de la cual el acero se deforma de forma permanente; es el número de B500','N/mm²'],
 ['fs','Carga unitaria de rotura del acero','Tensión a la que se rompe la barra','N/mm²'],
 ['S, SD, T','Soldable; soldable con ductilidad especial; alambre de malla','Letras finales de la designación del acero','—'],
 ['B','Acero para armaduras (en B500S). Ojo: B también es «consistencia blanda» y «ancho»','Una misma letra con tres usos según dónde esté','—'],
 ['fcd, fsd (fyd)','Resistencias de cálculo del hormigón y del acero','fcd = fck/1,5; fsd = fyk/1,15','N/mm²'],
 ['γc, γs','Coeficientes de seguridad del hormigón y del acero','1,5 y 1,15 (γc también es el peso específico del hormigón, 25 kN/m³)','—'],
 ['Ø','Diámetro de la barra','Barras habituales: 6, 8, 10, 12, 16, 20, 25, 32','mm'],
 ['lb','Longitud básica de anclaje','Longitud de barra necesaria para anclarla: lb = (Ø/4)·(σsd/fbd)','mm'],
 ['σsd','Tensión de cálculo de la barra','Tensión que soporta la barra en la sección donde empieza el anclaje','N/mm²'],
 ['fbd','Tensión última de adherencia','Capacidad de agarre entre acero y hormigón: fbd = 2,25·η1·η2·fctd','N/mm²'],
 ['fctd','Resistencia de cálculo del hormigón a tracción','Entra en la adherencia fbd','N/mm²'],
 ['η1','Coeficiente de condiciones de adherencia','1 si la adherencia es buena; 0,7 si es mala','—'],
 ['η2','Coeficiente del diámetro de la barra','1 para los diámetros habituales (hasta 32 mm)','—'],
 ['l0, α','Longitud de solape y su coeficiente','l0 = α·lb; α va de 1 a 1,5 según el porcentaje de barras solapadas en la sección','mm, —'],
 ['r','Recubrimiento','Capa de hormigón que protege la armadura: 50 mm, 70 mm si toca el terreno','mm']
],

t15: [
 ['Nek, Ned, Nd','Axil característico (Ned o Nd = de cálculo, ya mayorado)','Carga vertical del pilar; Nd = 1,4·Nek','kN'],
 ['Mek, Med, Md','Momento característico (Med o Md = de cálculo)','Momento que debe resistir la sección; Md = 1,4·Mek','kN·m'],
 ['Ved','Cortante de cálculo','Fuerza que tiende a cortar la sección','kN'],
 ['B, L, b','Ancho y largo de la zapata; ancho de la sección','Dimensiones','m'],
 ['H, h','Canto de la sección','Altura total de la zapata o viga','m'],
 ['d','Canto útil','Distancia de la cara comprimida a la armadura: d = H − recubrimiento mecánico (≈ 0,05 m)','m'],
 ['a','Lado del pilar','Para medir el vuelo','m'],
 ['e','Descentramiento del pilar','Distancia entre el eje del pilar y el centro de la zapata; produce un momento Md = Nd·e','m'],
 ['F','Fuerza en la mitad más cargada de la zapata','F = Nd/2 + Md/(B/2): la que se usa en bielas y tirantes cuando hay momento','kN'],
 ['v','Vuelo','Distancia desde el pilar al borde; la zapata es rígida si v ≤ 2H','m'],
 ['Us','Capacidad mecánica de la armadura (tracción del acero)','Fuerza que resiste el acero traccionado: Us = As·fsd','kN'],
 ['Uc','Resultante de compresiones del hormigón','Fuerza del hormigón comprimido; Uc = Us','kN'],
 ['z (Z)','Brazo de palanca','Distancia entre Us y Uc: 0,9·d en zapatas, 0,75·d en vigas, 0,85·d en bielas y tirantes','m'],
 ['As','Área de armadura traccionada','Área de acero necesaria','mm²'],
 ['As,mín, Asmin, Amín','Área de armadura mínima','Mínimo por norma: 1,23 ‰ del área de hormigón','mm²'],
 ['Ac','Área de hormigón de la sección','Base × canto','mm²'],
 ['fcd, fsd, fyd, fck, fyk','Resistencias de cálculo y características de hormigón y acero','fcd = fck/1,5; fsd = fyk/1,15 (435 N/mm² en B500)','N/mm²'],
 ['Mlim','Momento límite','Máximo flector que la sección aguanta con armadura traccionada: 0,375·b·d²·fcd','kN·m'],
 ['Td','Tracción del tirante','Fuerza de la armadura en bielas y tirantes','kN'],
 ['s','Separación entre ejes de barras','Entre 5 y 30 cm (recomendado ≥ 10 cm)','cm'],
 ['AØ','Área de una barra de diámetro Ø','Ø12: 113; Ø16: 201; Ø20: 314; Ø25: 490','mm²'],
 ['Vrdc, Vrds, Vrdmax','Cortante resistido por el hormigón, por la armadura y máximo por las bielas','Se compara con Ved','kN'],
 ['fcvd, Ast','Resistencia a cortante del hormigón y armadura transversal por unidad de longitud','Para las comprobaciones a cortante','N/mm², mm²/mm'],
 ['n','Nº de barras','Cuántas barras caben en la sección','—']
],

t16: [
 ['E','Empuje de las tierras','Fuerza horizontal sobre el muro por metro de longitud','kN'],
 ['h (he)','Altura a la que actúa el empuje','Brazo para el momento en el arranque del muro','m'],
 ['Mek, Med (Md)','Momento característico y de cálculo','Mek = E·h; Med = 1,4·Mek','kN·m'],
 ['γf','Coeficiente de mayoración de acciones','1,4','—'],
 ['d','Canto útil del muro','d = espesor − recubrimiento mecánico','m'],
 ['z','Brazo de palanca','0,9·d en muros (elementos superficiales)','m'],
 ['Us','Capacidad mecánica de la armadura','Us = Med/z','kN'],
 ['As','Área de armadura necesaria','As = Us/fsd','mm²'],
 ['fsd (fyd)','Resistencia de cálculo del acero','500/1,15 ≈ 435 N/mm² en B500','N/mm²'],
 ['Mlim','Momento límite','Mlim = 0,375·b·d²·fcd: máximo flector que la sección admite con armadura traccionada','kN·m'],
 ['b','Ancho de la sección','1 m (se estudia 1 m de muro)','m'],
 ['Ac','Área de hormigón de 1 m de muro','Para calcular el armado mínimo: 2 ‰·Ac en vertical','mm²'],
 ['e','Espesor del muro','Determina Ac y d','m'],
 ['Ø, s','Diámetro y separación de las barras','Ejemplo: Ø16/20 = barras de 16 mm cada 20 cm','mm, cm']
],

t17: [
 ['Lv','Luz de la viga','Distancia entre apoyos','cm'],
 ['H','Canto de la viga','H = Lv·esbeltez·factor','cm'],
 ['esbeltez','Relación canto/luz','Por ejemplo 1/22 significa canto = luz/22','—'],
 ['q','Carga lineal total sobre la viga','Carga por metro de viga','kN/m'],
 ['q ref','Carga de referencia de la ficha','Carga con la que se definió la esbeltez','kN/m'],
 ['Factor','Factor de carga','√(q/q ref): aumenta el canto si hay más carga','—'],
 ['A (pilar)','Área de la sección del pilar','A ≥ N·1000/tensión','mm²'],
 ['N','Axil del pilar','Carga vertical que soporta','kN'],
 ['tensión','Tensión máxima de la ficha','N/mm² según material y esbeltez','N/mm²'],
 ['L (luz)','Luz del vano','Distancia entre apoyos del forjado','m']
]
};

// Aclaraciones extra bajo la tabla de un tema (letras que significan cosas distintas, etc.)
const SIMB_NOTAS = {
 t3: ['Cu (mayúscula) es el coeficiente de uniformidad y cu (minúscula) es la cohesión sin drenaje: no son lo mismo.'],
 t6: ['El profesor escribe «S» para superficie (S zapata, S losa); aquí se usa A para el área necesaria y S para la superficie total de la losa.'],
 t8: ['La letra H tiene dos usos: canto de la viga (altura de su sección) y fuerza horizontal en la viga de atado. El texto lo indica en cada caso.'],
 t9: ['B es el ancho de la zapata del muro; h es su canto (en el predimensionado aparece como «H» en las fichas del profesor).'],
 t1: ['γc aparece con dos significados: peso específico del hormigón (25 kN/m³) y coeficiente de seguridad del hormigón (1,5). Se distingue por el contexto: kN/m³ o sin unidad.'],
 t11: ['δ es el asiento diferencial en las comprobaciones de servicio, y el ángulo de rozamiento terreno-cimiento en el criterio del CTE para deslizamiento.','El profesor escribe Aefectiva = Lefec·Befec; en las diapositivas aparece como B* y L*. Es el mismo concepto.'],
 t14: ['La letra B significa tres cosas distintas según dónde aparezca: «blanda» en la consistencia del hormigón (HA-25/B/…), «acero para armaduras» en B500S y «ancho» de un cimiento.','Las barras corrugadas del Código Estructural también incluyen los diámetros 14 y 40 mm; en los apuntes del profesor la lista es 6, 8, 10, 12, 16, 20, 25 y 32 mm. Para el examen usa la de los apuntes.'],
 t15: ['Nek, Mek son valores característicos (sin mayorar); Ned, Med (o Nd, Md) son los de cálculo (ya multiplicados por 1,4). El profesor usa ambas formas.','z lo escribe Z en la lista de preguntas prioritarias.']
};

// Nomenclatura completa del hormigón y del acero (tema 14)
const NOMEN_HTML = (() => {
 const lec = (d, l) => '<tr><td><b class="sim">' + d + '</b></td><td>' + l + '</td></tr>';
 return `
 <p>Es una de las preguntas que más se repiten. Primero el concepto: la <b>designación</b> es una «etiqueta» corta que dice qué hormigón o qué acero se debe pedir y colocar. Se escribe en los planos. Después, símbolo a símbolo.</p>
 <h3>1. Hormigón: formato T-R/C/TM/A</h3>
 <p>El Código Estructural (art. 33.6) lo tipifica así:</p>
 ${F('T - R / C / TM / A')}
 <p>Ejemplo que vamos a descomponer:</p>${F('HA - 25 / F / 20 / XC2')}
 ${T(['Parte','Qué es','Qué significa en el ejemplo','Unidad'],[
  ['<b class="sim">T</b> = HA','Tipo de hormigón','<b>H</b>ormigón <b>A</b>rmado: lleva barras de acero. Otros: <b>HM</b> hormigón en masa (sin armadura resistente) y <b>HP</b> pretensado','—'],
  ['<b class="sim">R</b> = 25','Resistencia característica a compresión (fck)','El hormigón aguanta 25 N/mm² a compresión, medida a los <b>28 días</b> en probeta cilíndrica de 15×30 cm. «Característica» significa valor garantizado: solo un 5 % de las probetas queda por debajo','N/mm² (= MPa)'],
  ['<b class="sim">C</b> = F','Consistencia (lo fluido que es el hormigón fresco)','<b>F</b>luida: se vierte y rodea bien las armaduras. Asentamiento 100–150 mm','—'],
  ['<b class="sim">TM</b> = 20','Tamaño máximo del árido','Las piedras del hormigón no pasan de <b>20 mm</b>','mm'],
  ['<b class="sim">A</b> = XC2','Ambiente (clase de exposición)','<b>X</b> = exposición; <b>C</b> = corrosión por carbonatación; <b>2</b> = húmedo, raramente seco: elementos enterrados en suelos no agresivos, como las cimentaciones','—']])}
 <p><b>Lectura completa:</b> «hormigón armado de resistencia característica 25 N/mm², consistencia fluida, árido de tamaño máximo 20 mm, para un ambiente húmedo (XC2)».</p>
 <h3>Cada letra, con más detalle</h3>
 ${T(['Elemento','Valores','Nota'],[
  ['Consistencia C','S seca (asiento 0–20 mm) · P plástica (30–40) · B blanda (50–90) · F fluida (100–150) · L líquida (160–210)','Salvo justificación no se usan S ni P; L solo con superplastificantes. Para pilares, forjados y vigas se emplea fluida. «AC» = autocompactante'],
  ['Resistencia R','20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90, 100','Mínimo HA-25 para armado y pretensado; el 20 solo para hormigón en masa (HM-20)'],
  ['Tamaño máximo TM','En los apuntes: 40 mm en cimentación, 20 mm en el resto, 80 mm en hormigones ciclópeos','Se define en el art. 30.3 del CE (el apunte da los valores habituales)'],
  ['Ambiente A','Ver tabla siguiente','Las clases XA indican agresividad química del terreno o del agua, de menor a mayor']])}
 <p><b>Clases de exposición (CE, tabla 27.1.a)</b> — la X significa «exposición»; la segunda letra indica el tipo de ataque y el número, su intensidad:</p>
 ${T(['Clase','Tipo de ataque','Intensidad','Ejemplo'],[
  ['X0','Ninguno (sin riesgo de corrosión)','—','Hormigón en masa; armado en interiores muy secos'],
  ['XC1–XC4','<b>C</b>orrosión por carbonatación','1 seco · 2 húmedo, raramente seco · 3 humedad moderada · 4 humedad y sequedad cíclicas','XC2: cimentaciones'],
  ['XD1–XD3','Cloruros de origen no marino','1 humedad moderada · 2 húmedo · 3 ciclos de humedad y secado','Piscinas, puentes con sales'],
  ['XS1–XS3','Cloruros de origen marino','1 aerosoles · 2 sumergido · 3 zona de mareas','Obras en la costa'],
  ['XF1–XF4','Hielo/deshielo','1 a 4: saturación y sales crecientes','Fachadas y pilares con helada'],
  ['XA1–XA3','Ataque químico','1 débil · 2 medio · 3 fuerte','Terrenos y aguas con sulfatos u otros agresivos'],
  ['XM1–XM3','Erosión o abrasión','1 moderada · 2 intensa · 3 extrema','Suelos con tráfico']])}
 <p><b>Qué aporta la clase de exposición:</b> el ambiente decide la resistencia mínima del hormigón, el contenido mínimo de cemento, la relación agua/cemento máxima y el recubrimiento. A más agresividad, más calidad y más recubrimiento.</p>
 <h3>Otros ejemplos de designaciones</h3>
 ${T(['Designación','Cómo se lee'],[
  ['HA-25/B/40/XC2','Hormigón armado, 25 N/mm², consistencia <b>blanda</b>, árido 40 mm (cimentación), ambiente XC2 (el de la pizarra del profesor)'],
  ['HA-30/B/20/XA2','Armado, 30 N/mm², blanda, árido 20 mm, terreno de agresividad química media'],
  ['HA-35','Hormigón armado de 35 N/mm² (en el examen 2 del muro; las demás partes se suponen y se justifican)'],
  ['HM-20/B/40/X0','Hormigón <b>en masa</b> de 20 N/mm², blanda, árido 40 mm, sin riesgo de corrosión'],
  ['C25/30','Notación europea (aparece en la pizarra junto a HA-25): 25 = resistencia en probeta cilíndrica; 30 = en probeta cúbica'],
  ['S275','Acero estructural de perfiles (HEB, IPE…): límite elástico 275 N/mm²; no es acero de armar'],
  ['C18, GL24','Calidades de madera aserrada (C18) y laminada (GL24) de la ficha de predimensionado de pilares']])}
 <h3>2. Acero de armaduras</h3>
 <p>Concepto previo: el <b>límite elástico</b> es la tensión hasta la que el acero se estira y vuelve a su longitud al soltarlo. Pasado ese valor se deforma de forma <b>permanente</b> (el CE lo define como la tensión que deja una deformación remanente del 0,2 %). El acero se elige por ese valor, porque es el que se usa en el cálculo. Se le llama <b>característico</b> porque es el valor garantizado por el fabricante: las barras reales lo igualan o lo superan.</p>
 ${F('B 500 S')}
 ${T(['Parte','Qué es','Qué significa','Unidad'],[
  ['<b class="sim">B</b>','Tipo de producto','Acero para armaduras (barra corrugada de armar, no pretensado)','—'],
  ['<b class="sim">500</b>','Límite elástico característico, fyk (o fy, fsk)','El acero garantiza al menos <b>500 N/mm²</b> antes de deformarse permanentemente. Con ello se calcula fsd = 500/1,15 ≈ 435 N/mm²','N/mm²'],
  ['<b class="sim">S</b>','Soldabilidad','Se puede soldar','—'],
  ['<b class="sim">SD</b>','Soldable con características especiales de ductilidad','Se estira mucho más antes de romper: obligatorio en obras con sismo','—'],
  ['<b class="sim">T</b>','Alambre (B 500 T)','Alambres corrugados o grafilados de las mallas electrosoldadas','—']])}
 ${T(['Designación','fy mínimo','Rotura fs','Alargamiento de rotura','Uso'],[
  ['B 400 S','≥ 400','≥ 440','≥ 14 %','Acero soldable corriente (menos usado)'],
  ['B 500 S','≥ 500','≥ 550','≥ 12 %','El habitual; el profesor tiende a usar este'],
  ['B 400 SD','≥ 400','≥ 480','≥ 20 %','Ductilidad especial'],
  ['B 500 SD','≥ 500','≥ 575','≥ 16 %','Ductilidad especial; obras con sismo'],
  ['B 500 T','500','550','8 %','Alambres de mallas']])}
 <p><small>Valores de la tabla 34.2.a (barras) y 34.3 (alambres) del Código Estructural. El examen se centra en leer la designación; no hace falta memorizar los alargamientos.</small></p>
 <p><b>Diferencia entre B500S y B500SD:</b> ambos tienen el mismo límite elástico (500 N/mm²) y son soldables. El SD admite mucha más deformación antes de romperse (alargamiento y relación fs/fy mayores), por eso se exige en zonas sísmicas. El número no cambia; cambia la ductilidad.</p>
 <h3>Practica la lectura (estilo examen)</h3>
 ${T(['Designación','Respuesta'],[
  ['HA-25/F/20/XC2','Hormigón armado, 25 N/mm², fluida, árido 20 mm, ambiente XC2 (húmedo, enterrado en suelo no agresivo)'],
  ['HM-20/B/40/X0','Hormigón en masa, 20 N/mm², blanda, árido 40 mm, sin ataque'],
  ['HA-30/F/20/XA2','Hormigón armado, 30 N/mm², fluida, árido 20 mm, terreno con ataque químico medio'],
  ['B 500 S','Barra de armar, fyk = 500 N/mm², soldable; fsd ≈ 435 N/mm²'],
  ['B 500 SD','Igual que B 500 S pero con ductilidad especial (sismo)'],
  ['B 400 S','Barra de armar soldable de fyk = 400 N/mm²; fsd = 400/1,15 ≈ 348 N/mm²']])}
 ${DISC('Designación del hormigón','los apuntes escriben «HA-25/F/40/XC2» y una pizarra «HA-25/B/40/XC2»; el mismo formato con consistencia distinta (F fluida, B blanda).','CE art. 33.6: T-R/C/TM/A, con C = inicial de la consistencia. Las dos son válidas: cambia solo la consistencia.','el formato T-R/C/TM/A.','sé preciso con cada letra: HA = armado, 25 = fck en N/mm², F o B = consistencia, 20 o 40 = árido en mm, XC2 = ambiente.')}
 `;
})();
