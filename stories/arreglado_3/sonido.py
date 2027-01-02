"""Sonido de «El mundo está arreglado», parte 3. La cuenta Gael: un chelo solo y la caja de música de la amistad. La ciudad canta la misma melodía a cuatro voces, y se corta a la mitad.
Uso: python3 stories/arreglado_3/sonido.py → remo/public/arreglado_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_arreglado import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
def canto(t, q=.52, v=.30, n=7, g=1.0):                                   # la ciudad canta: la melodía y tres voces debajo
    L = [(a, m, d) for a, m, d in AMI[:n]]; baj = {74: (62, 66, 69), 78: (62, 66, 69), 81: (62, 66, 74), 79: (59, 67, 71), 76: (57, 64, 73)}
    for a, m, d in L:
        for inst, k in ((COR, 1.0), ("voice_oohs", .8)): nota(inst, m, t + a * q, d * q * 1.1, v * k, at=.05, r=.6)
        for b in baj[m]: nota(COR, b, t + a * q, d * q * 1.1, v * .55, at=.07, r=.6)
# ═ TE MORISTE ═
bu = 1.05; a1 = w(0, "por") - .14; a2 = w(0, "te", 1) - .14; a3 = w(0, "siempre") - .12; a4 = S(1) - .40
chupa(bu, 1.0, .9); fuego(0, bu, .4, 3000); nota(TR, 74, 0, bu, .36, at=.4); latido(.25, .8); bum(bu, 1.35, 4.0); brilla(bu + .05, .5, 2.0); timbre(bu + .4, .12, 2.6); viento(bu + .5, a2, .26, 900); mel(CEL, bu + 1.1, [(0, 86, .5), (.5, 81, .5), (1.0, 78, .5), (1.5, 74, 1.4)], .24); gae(a1 - .5, .62, .34, CE, 7)
viento(a2, a4, .30, 2000); cama(CIU, a2, a4, .08, lp=1400); ami(a2 + .2, .50, .30, MB, 7); manto(a2, a4, [50, 57, 62, 66], .12)
# ═ DOS SOLES ═
b1 = w(1, "yo") - .14; b2 = w(1, "ni") - .14; b3 = S(2) - .30
prende(a4 + .1, .8, 1.6); bum(a4 + .2, .7, 3.0, True); acorde(COR, [50, 57, 62, 66, 69], a4 + .3, b1 - a4 - .3, .40, at=.6); mel(HN, a4 + .4, [(0, 62, .6), (.6, 69, .6), (1.2, 74, 1.4)], .44); acorde(STR, [50, 57, 62, 66], a4 + .3, b1 - a4, .26, at=.5); fuego(b1, b2, .46, 3600); flota(b1, b2, .2); ami(b1 + .1, .40, .36, PI_, 7, -12); manto(b1, b2, [55, 59, 62, 67], .18); viento(b2, b3, .2, 900); mel(CEL, b2 + .1, [(.14 * k, m, .5) for k, m in enumerate((90, 86, 85, 81, 78, 74, 73, 69, 66, 62))], .20); nota(CE, 50, b2, b3 - b2, .32, at=.4)
# ═ UNA NOCHE ═
c1 = w(2, "y") - .14; c2 = S(3) - .30
cama(AMB + "m:light-rain-loop-1253", b3, c1, .26, lp=5200); gae(b3 + .1, .50, .42, CE, 4); nota(CB, 38, c1, c2 - c1, .50, at=.2); [punto(c1 + .55 + k * .09, .42, k) for k in range(10)]; negro(c1 + .5, c2, .5); nota(TAI, 38, c1 + .1, .8, 1.0); nota(TAI, 38, c2 - .5, .8, 1.3)
# ═ LAS CÁRCELES ═
d1 = w(3, "todas") - .14; d2 = w(3, "un") - .14; d3 = w(3, "no") - .14; d4 = w(3, "no", 1) - .14; d5 = S(4) - .22
marcha = lambda a, b, v=.3, q=.44, tr=0: [(nota(CB, 38 + tr + (0, 0, 3, 1)[k % 4], a + k * q, q * .8, v * 1.3), nota(PZ, 50 + tr + (0, 7, 3, 1)[k % 4], a + k * q, .3, v), nota(TAI, 38, a + k * q, .4, v * (1.9 if k % 4 == 0 else .9)), nota(CE, 62 + tr + (0, 3, 1, -1)[k % 4], a + k * q + q / 2, .2, v * .6)) for k in range(int((b - a) / q + .01))]
marcha(c2, d3, .34); cama(NOC_, c2, d1, .2, lp=4000); negro(c2, d1, .44); fx(AMB + "haz_Atmos_Sirens_Emergency", c2 + .2, .05, 1.2, lp=1600); [(bum(d1 + .12 + i * (d2 - d1 - .35) / 13, .30, .9, True), nota(CEL, 74 + (i * 5) % 13, d1 + .12 + i * (d2 - d1 - .35) / 13, .3, .16)) for i in range(13)]; cerrojo(d2 + .1, .5); fx("sub_drops/m:thin-metal-plate-drop-3158", d2 + .5, .18, .5, lp=2600); negro(d2, d3, .6); tension(d2, d3 - .05, .34); nova(d3, .8, 1.6)
for x in (d3 + .10, d3 + .75, d3 + 1.35, d3 + 1.9): bum(x, .55, 1.4, True)
viento(d3, d5, .34, 1800); marcha(d3, d5, .30, .44, 0); estela(d4 + .1, .6, 1.2, .8); [bum(d4 + z, .5, 1.8, True) for z in (.15, .55, .95)]
# ═ JUECES Y POLICÍAS ═
e1 = w(4, "despues", 1) - .14; e2 = w(4, "a") - .14; e3 = w(4, "uno") - .14; e4 = w(4, "para") - .12; e5 = S(5) - .30
fx(IM + "m:wood-hard-hit-2182", d5 + .15, .7, .4, tono=.9); fx(IM + "m:wood-hard-hit-2182", d5 + .45, .7, .4, tono=.9); cama(casa, d5, e1, .2, lp=2400); marcha(d5 + .7, e1, .28, .44, 1); punto(d5 + .3, .5); negro(d5, e1, .5); nova(e1, .6, 1.2); cama(CIU, e1, e2, .14, lp=2400); fx(PF + "haz_Paper_2", e1 + .25, .4, .5); punto(e1 + .9, .5, 2); negro(e1 + .8, e2, .5); tension(e1, e2, .32); marcha(e1 + .3, e2, .28, .44, 1)
cama(AMB + "m:male-crowd-whispering-456", e2, e3, .30, lp=3400); pasos(e2, e3, .52, .6, tono=.7); nota(CB, 37, e2, e3 - e2, .50, at=.2); negro(e2, e3, .4); gae(e2 + .1, .44, .34, CE, 5)
for k, x in enumerate((e3 + .22, e3 + .85, e3 + 1.45)): nova(x, .95, 1.1, .16); cama(AMB + "m:big-crowd-talking-loop-364", x + .05, x + .45, .20, lp=2600); nota(TAI, 38, x, .7, 1.5)
cama(AMB + "m:male-crowd-whispering-456", e4, e5, .18, lp=2400); nota(CE, 50, e4, e5 - e4, .34, at=.3); ami(e4 + .2, .5, .30, MB, 3)
# ═ LA GUERRA ═
g1 = w(5, "me", 1) - .14; g2 = w(5, "buscalos") - .14; g3 = w(5, "ahora") - .14; g4 = S(6) - .28; cu = g1 + .95
estela(e5, .9, 2.0, .7); fx(WH + "m:engine-slow-spinning-whoosh-2650", e5 + .2, .5, 2.0, tono=1.3); cama(SIR, e5, g1, .12, lp=2600); batalla(e5, g2 - .2, .150, .42); cama(MAR_, e5, g2, .2, lp=3000); [punto(g1 + .5 + k * .05, .3, k) for k in range(9)]; negro(g1, cu, .5); ex = sorted(cu + .16 * (i % 5) + .10 * (i // 5) for i in range(9)); chupa(ex[0], .4, .6); [bum(x, .62, 2.2) for x in ex[::2]]; [bum(x, .4, 2.0, True) for x in ex[1::2]]
nota(CB, 38, g2, g3 - g2, .46, at=.2); [(bum(g2 + .25 + i * .42, .5, 2.0, True), nota(CEL, 86 - 3 * i, g2 + .25 + i * .42, .8, .3), fx(AMB + "haz_Water_Splash_Throw_1.mp3", g2 + .35 + i * .42, .3, .7, lp=2000)) for i in range(3)]; cama(MAR_, g3, g4, .46, lp=4200); cama(AMB + "m:distant-sea-humming-ambiance-1191", g3, g4, .25); nota(CE, 50, g3, g4 - g3, .36, at=.3); viento(g3, g4, .25, 1200)
# ═ DIEZ DEDOS ═
h2 = w(6, "tengo", 1) - .14; h3 = S(7) - .36
pasos(g4 + .1, h2, .46, .55, tono=.75); viento(g4, h3, .24, 1000); gae(g4 + .1, .46, .36, CE, 5); [punto(h2 + .10 + i * .05 + (0 if i < 5 else .1), .5, i) for i in range(10)]; negro(h2, h3, .7); nota(TAI, 38, h2 + .1, 1.0, 1.4); nota(TRB, 38, h2 + .1, 1.4, .5)
# ═ Y FUNCIONÓ ═ una música de feria demasiado limpia
i1 = w(7, "nadie", 1) - .12; i2 = w(7, "las") - .14; i3 = w(7, "la", 1) - .14; i4 = w(7, "les") - .14; i5 = S(8) - .36
vals = lambda a, b, v=.24, q=.30: [(nota(PZ, (50, 62, 62, 45, 61, 61)[k % 6], a + k * q, .25, v * (1.2 if k % 3 == 0 else .7)), nota("vibraphone", (78, 81, 78, 76, 73, 76, 74, 78, 81, 79, 76, 73)[k % 12], a + k * q, q * 1.6, v * .6)) for k in range(int((b - a) / q))]
vals(h3, i2); cama(CIU, h3, i5, .07, lp=900); pasos(h3 + .1, i1, .38, .35); viento(i1, i2, .24, 900); [nota(CEL, m, i1 + t, .5, .10) for t, m in ((.4, 86), (1.2, 85))]; cama(casa, i2, i3, .22, lp=1800); ami(i2 + .1, .44, .26, MB, 7); nota(TR, 61, i2 + .2, i3 - i2, .20, at=.8); latido(i2 + .6, .5); latido(i2 + 1.3, .5); vals(i3, i5, .26); pasos(i3, i5, .46, .5, tono=.75); nota(TR, 62, i4, i5 - i4, .26, at=.6); [fx(PF + "m:cloth-slide-out-1898", i4 + .2 + k * .11, .10, .1, tono=1.8) for k in range(12)]
# ═ LA CIUDAD QUE CANTABA ═
j1 = w(8, "dos") - .14; j2 = w(8, "no") - .12; j3 = w(8, "era") - .14; j4 = S(9) - .34; k1 = w(9, "es") - .14; k2 = w(9, "deje") - .14; k3 = S(10) - .40; to = F(10) - .35; l1 = F(10) + .18; l2 = l1 + 1.45; l3 = S(11) - .28
cama(NOC_, i5, k3, .16, lp=4200); cama(AMB + "m:male-crowd-whispering-456", i5, j1, .22, lp=2600); q = .56; fin = i5 + .5; n_ = 0; VO = [.20, .30, .42, .34, .34]
while fin + 8 * q < to + 1.2: canto(fin, q, VO[min(n_, 4)] * (1 if fin < j4 else .62)); fin += 8 * q; n_ += 1
canto(fin, q, .20, 5); manto(i5, j4, [50, 57, 62], .14); acorde(STR, [50, 57, 62, 66], j1, j2 - j1, .18, at=1.0); viento(j1, j2, .14, 700); nota(CE, 50, j4, k1 - j4, .22, at=.5); viento(j4, k3, .18, 700)
# ═ LA MANO EN EL SUELO ═
nota(CB, 38, k3, l1 - k3, .44, at=1.0); fx(IM + "cc0_dry-thud", to - .05, .7, .3, tono=.6, lp=900); punto(to + .05, .7); negro(to, l1, .7); chupa(l1 + 1.25, 1.7, 1.0); bum(l1 + 1.27, .5, 1.2, True)
# ═ EL HUECO ═
m1 = w(11, "redondo") - .14; m2 = w(11, "en") - .14; m3 = w(11, "y") - .14; m4 = w(11, "me") - .14; m5 = w(11, "por") - .14; m6 = S(12) - .34
timbre(l2 + .4, .10, 2.2); viento(l3, m4, .42, 700); nota(CB, 33, l3, m2 - l3, .50, at=.8); nota(CB, 32, m1, m2 - m1, .36, at=.4); viento(m2, m6, .30, 1100); nota(PI_, 62, m2 + .2, 1.6, .26); nota(PI_, 65, m2 + 1.3, 1.6, .22); fx(CL + "synth__glass_tick_2800hz", m2 + 2.2, .12, .1, r=.6)
PE = "animals/haz_Dog_Bark_Loud_2.mp3"; t = m3 - .1; T0 = []
while t < m5 - .4: T0.append(t); t += .8
for k, x in enumerate(T0): g = .46 * (1 if x < m4 else .55); fx(PE, x + .05, g, .45, r=.5); fx(PE, x + .05 + .55, g * .22, .45, lp=1400, r=.9, sal=.3)
gae(m4 + .1, .56, .34, CE, 7); cama(AMB + "m:forest-birds-chirp-ambiance-69", m5, m6, .07, lp=5200); acorde(STR, [50, 57, 62, 66], m5, m6 - m5, .18, at=.8); nota(PI_, 74, m5 + .6, 1.6, .22)
# ═ SOMOS MENOS ═
n1 = w(12, "pero") - .14; n2 = S(13) - .34; nota(CB, 38, m6, n1 - m6, .44, at=.3); nota(CE, 53, m6, n1 - m6, .30, at=.4); [fx("clicks/m:on-or-off-light-switch-tap-2585", m6 + .4 + k * .16, .10, .1, tono=.8, r=.5) for k in range(12)]; vals(n1, n2 - .1, .24, .30); nota(TR, 61, n1, n2 - n1, .22, at=.6)
# ═ UNA VEZ TE MENTÍ ═
o1 = w(13, "en") - .14; o2 = w(13, "era") - .14; o3 = w(13, "me") - .14; o4 = w(13, "yo") - .14; o5 = w(13, "y", 1) - .14; o6 = S(14) - .40; bo = w(13, "nada") + .10
viento(n2, o1, .26, 1600); nota(CE, 50, n2, o1 - n2, .32, at=.3); recuerdo(o1, .34); motor(o1, o4, .34); tension(o1, o2, .28); punto(o1 + .2, .4); negro(o1, bo, .40); ami(o2 + .1, .42, .28, PI_, 7, -12); manto(o2, o4, [50, 57, 62], .14); latido(o3 + .3, .7); latido(o3 + .9, .8); nota(TR, 62, o3, bo - o3, .24, at=.8); chupa(bo, .8, .7); bum(bo, .9, 2.4); timbre(bo + .3, .08, 1.6); nota(CB, 37, o5, o6 - o5, .42, at=.3); gae(o5 + .1, .44, .34, CE, 7); punto(o5 + .7, .36); negro(o5 + .6, o6, .34); viento(o5, o6, .2, 1200)
# ═ LA AZOTEA DE LOS VIERNES ═
p2 = w(14, "traje") - .14; p3 = w(14, "el") - .14; p4 = S(15) - .30; az = lambda a, b: (viento(a, b, .24, 1800), cama(CIU, a, b, .08, lp=1400), cama(AMB + "m:sub-urban-ambience-and-birds-371", a, b, .07, lp=4200)); az(o6, p4)
ami(o6 + .3, .56, .30, MB, 7); manto(o6, p2, [50, 57, 62, 66], .16); lat = lambda t, g=.4: (fx(IM + "m:metal-bowl-hit-1842", t, g * .5, .25, tono=1.5), fx(IM + "cc0_dry-thud", t, g, .15, tono=1.2, lp=1800)); lat(p2 + .15); lat(p3 + .68); nota(CE, 50, p2, p4 - p2, .22, at=.4); nota(PI_, 66, p3 + .2, 1.4, .26); nota(PI_, 62, p3 + 1.1, 1.4, .24)
# ═ EL NIÑO ═
q1 = w(15, "me", 1) - .14; q2 = w(15, "partio") - .14; q3 = w(15, "y", 2) - .12; q4 = S(16) - .30; r1 = S(17) - .36; gl = w(16, "brillaban") - .25; az(p4, r1)
pasos(p4 + .05, p4 + .8, .17, .30, tono=1.4); fx(IM + "cc0_dry-thud", p4 + 1.45, .4, .2, tono=1.1); ami(p4 + .5, .44, .30, "acoustic_guitar_nylon", 7, -12); ami(q1 + .1, .44, .28, MB, 7); manto(p4, q4, [50, 57, 62, 66], .14); fx(PF + "m:paper-quick-movement-2380", w(15, "partio") + .15, .3, .3, tono=.9); ami(q3 - .1, .40, .30, PI_, 5, -12); flota(gl, r1 + .1, .30); brilla(gl + .05, .46, 1.6); acorde(COR, [62, 66, 69, 74], gl, r1 - gl, .26, at=.3); nota(CB, 38, r1 - .6, .9, .4, at=.2)
# ═ YO SÉ LO QUE VA A PASAR ═
t1 = w(17, "va", 1) - .14; t2 = w(17, "va", 2) - .14; t3 = w(17, "y") - .14; t4 = w(17, "igual") - .14; t5 = S(18) - .36
viento(r1, t5, .18, 1200); latido(r1 + .4, .7); latido(r1 + 1.0, .75); tension(r1, t1, .26); mel(HN, t1, [(0, 62, .35), (.35, 69, .35), (.7, 74, 1.0)], .48); acorde(COR, [50, 57, 62, 66, 69], t1, t2 - t1, .34, at=.3); prende(t1 + .05, .3, .9); recuerdo(t2, .3); ami(t2 + .1, .34, .40, MB, 5); manto(t2, t3, [55, 59, 62, 67], .18); fuego(t3, t4, .46); pasos(t3 + .1, t4, .44, .6, tono=.7); nota(TRB, 38, t3, t4 - t3, .5, at=.05); nota(TAI, 38, t3 + .05, .8, 1.3); flota(t4, t5, .24); nota(PI_, 74, t4 + .1, 1.3, .28)
# ═ ¿POR QUÉ LLORAS? ═
u1 = S(19) - .34; u2 = S(20) - .40; u3 = S(21) - .46; x1 = w(21, "y") - .16; x2 = F(21) + .25; az(t5, u3); flota(t5, u1, .20); ami(t5 + .2, .5, .22, CEL, 3); gae(u1 + .1, .54, .46, CE, 7); manto(u1, u2, [50, 53, 57, 62], .16); nota(CB, 38, u2, u3 - u2, .50, at=.3); punto(w(20, "antes"), .5); negro(u2 + .5, END - .5, .50); nota(TR, 61, u2, u3 - u2, .30, at=.6)
# ═ LEVANTO LA MANO ═
viento(u3, END - .4, .18, 800); nota(CB, 38, u3, END - u3 - .3, .46, at=.5); tension(u3, END - .3, .36); [latido(u3 + .3 + k * .62, .75) for k in range(int((END - u3 - .8) / .62))]; punto(w(21, "mano") + .3, .6); ami(x1 + .1, .48, .36, MB, 7); flota(x1, END - .5, .16); chupa(END - .08, 1.7, 1.0)
mezclar("arreglado_3_p1.m4a", silencios=[(bu - .1, bu, .0), (bu + .15, bu + 1.0, .25), (l1 + .9, l1 + 1.27, .15), (l1 + 1.3, l3, .0), (bo - .15, bo + .6, .1), (END - .3, END, .0)], corte=END - .05, musica=-4)
