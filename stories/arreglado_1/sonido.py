"""Sonido de «El mundo está arreglado», parte 1. Re: mayor con la amistad, menor con Gael. La música se calla cuando la antimateria revienta y cuando muere la mamá de Gael.
Uso: python3 stories/arreglado_1/sonido.py → remo/public/arreglado_1_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_arreglado import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q); CO = [38, 50, 57]
# ═ GANCHO ═
g1 = w(0, "despiertan") - .55; g1b = g1 + .97; g2 = w(0, "tu", 2) - .12; g3 = w(0, "el", 1) - .12; g4 = w(0, "solo") - .14; g5 = S(1) - .30; im = .62
viento(0, im, .5, 4200); estela(.02, .75, .62); estela(.10, .55, .5, .8); chupa(im, .40, .4); bum(im, 1.0, 2.6); puno(im, .9, 0); [nota(TAI, 38, t, .5, .7) for t in (.05, .33)]; acorde(BR, [50, 57, 62, 65], im, 1.2, .42, at=.01); nota(TRB, 38, im, 1.4, .5); rayo(im + .05, g1, .22)
viento(g1, g5, .20, 1600); prende(g1 + .12, .40, .7); brilla(g1 + .14, .34); nota(CB, 38, g1, g1b - g1, .4, at=.1); punto(g1b + .10, .40); punto(g1b + .24, .3, 3); negro(g1b, g2, .30); acorde(COR, [50, 57, 62], g1, g2 - g1, .22, at=.3)
ami(g2 + .05, .26, .30, HN, 5, -12); manto(g2, g3, [50, 57, 62, 66], .24); cama(CIU, g2, g5, .12, lp=3000); capa(g2 + .1, .2); gae(g3 + .05, .30, .40, CE, 5); negro(g3, g4, .34); manto(g3, g4, [50, 53, 57, 62], .20); punto(g3 + .1, .26, 1)
[nota(TI, 38, g4 + k * .46, .4, .7 + .1 * k) for k in range(5) if g4 + k * .46 < g5 - .1]; tension(g4, g5, .28); latido(g4 + .25, .6); latido(g4 + .95, .7); acorde(BR, [50, 57, 62, 65], g5 - .42, .40, .42, at=.01); nota(TAI, 38, g5 - .42, .6, 1.1)
# ═ LA CARRETERA ═
a1 = w(1, "gael") - .12; a2 = w(1, "tu") - .12; a3 = w(1, "un") - .12; a4 = w(1, "pasa") - .10; a5 = S(2) - .12
b1 = w(2, "no") - .10; b2 = w(2, "y") - .10; b3 = w(2, "mas") - .10; b4 = w(2, "el") - .10; b5 = w(2, "y", 1) - .08; b6 = S(3) - .30; bo = b5 + .16
motor(g5, a5 + .1, .42); viento(g5, a5, .26, 3600); ami(g5 + .15, .34, .30, "acoustic_guitar_nylon", 7, -12); ami(g5 + .15, .34, .15, MB, 7); manto(g5, a3, [50, 57, 62, 66], .13)
bocina = lambda t, d, g: [nota(HN, m, t, d, g, at=.01) or nota(TRB, m - 12, t, d, g, at=.01) for m in (53, 58, 61)]
tension(a3, a5, .30); cama(MOT_ if False else AMB + "haz_Busy_City_Streets_Ambience.mp3", a3, a5, .10, lp=500); bocina(a4 + .10, .45, .5); bocina(a4 + .70, .55, .7); fx(WH + "m:engine-slow-spinning-whoosh-2650", a3, .30, 1.4, lp=900)
viento(a5, b5, .14, 900); nota(CB, 38, a5, b2 - a5, .34, at=.2); latido(a5 + .25, .8); latido(a5 + .85, .8); fx(PF + "haz_Door_Squeak_Reverb", a5 + .05, .14, .6, tono=1.9, lp=5000); latido(b1 + .3, .8); latido(b1 + .9, .7)
pb = w(2, "sale") + .04; punto(pb, .62); negro(pb, b5, .44); nota(CH, 62, pb, b4 - pb, .26, at=.6); nota(TR, 63, b3, b5 - b3, .20, at=.6); punto(b4 + .9, .2, 4); bocina(b4 + .25, .8, .18); chupa(bo + .02, .9, .7)
bum(bo + .04, 1.25, 4.2); fx(IM + "mixkit__dramatic-metal-explosion-impact-1687", bo + .04, .7, 2.4, sal=.8); escombro(bo + .5, .7, 14); timbre(bo + .5, .16, 2.4)
# ═ EL FUEGO EN EL PECHO ═
c1 = w(3, "y") - .10; c2 = w(3, "se") - .10; c3 = w(3, "y", 1) - .10; c4 = w(3, "como") - .10; c5 = S(4) - .30; d1 = S(5) - .14; d2 = S(6) - .18; d3 = S(7) - .26
fuego(b6, c2 + .6, .62); prende(b6 - .05, .5, 1.0); ami(b6 + .4, .46, .30, PI_, 7, -12); manto(b6, c2, [50, 57, 62, 65], .24); chupa(c2 + .75, .9, .5); prende(c2 + .75, .6, .8); brilla(c2 + .78, .5, 1.6); sub(c2 + .78, .7); flota(c3, c5, .24); latido(c3 + .2, .7); latido(c3 + .9, .7); acorde(COR, [62, 66, 69, 74], c3, c5 - c3, .22, at=.6); manto(c3, c5, [50, 57, 62, 66], .18); mel(HN, c4, [(0, 62, .5), (.5, 69, .5), (1.0, 74, 1.4)], .34)
fuego(c5, d3, .16, 3000); viento(c5, d3, .16, 1100); nota(PI_, 62, c5 + .1, 1.0, .22); nota(PI_, 57, c5 + .9, 1.0, .18); nota(CE, 50, d1, d3 - d1, .30, at=.3); nota(CE, 53, d1 + .6, d2 - d1, .18, at=.4); gae(d2, .36, .28, CE, 4)
# ═ EL SOL ═
e1 = w(7, "de") - .12; e2 = w(7, "y") - .10; e3 = w(7, "de", 2) - .12; e4 = S(8) - .22
prende(d3 + .1, .45); brilla(d3 + .15, .44); manto(d3, e3, [50, 57, 62, 66], .22); mel(HN, d3 + .1, [(0, 62, .3), (.3, 69, .3), (.6, 74, .9)], .36); cama(CIU, d3, e2, .10, lp=2600); fx(AMB + "haz_Water_Boil_Bubbles.mp3", w(7, "derrites") - .1, .26, 1.4, lp=3000); fx(WH + "m:slow-sweeping-swoosh-163", w(7, "derrites"), .2, 1.2, hp=1500); [nota(TI, 38, e1 + k * .36, .3, .45) for k in range(4)]
estela(e2 + .02, .9, 1.3); bum(e2 + .30, .5, 1.6, True); viento(e2, e3, .5, 5200); batalla(e2, e3, .135, .22, br=False); brilla(e2 + .3, .3); cama(NOC_, e3, e4, .20, lp=5200); nota(CE, 50, e3, e4 - e3, .26, at=.3); nota(PI_, 62, e3 + .2, 1.2, .22); nota(PI_, 53, e3 + .9, 1.2, .18)
# ═ LA ANTIMATERIA ═
h1 = w(8, "lo") - .12; h2 = w(8, "un") - .12; h3 = w(8, "y") - .10; h4 = w(8, "y", 1) - .12; h5 = S(9) - .24; ob = w(8, "explota") + .05
negro(e4, h3, .42); punto(e4 + .2, .5); punto(h1 + .1, .36, 2); gae(e4 + .1, .44, .36, CE, 7); manto(e4, h3, [38, 50, 57, 62], .16, TR); nota(CH, 62, h1, h2 - h1, .22, at=.3); nota(CB, 37, h2, h3 - h2, .42, at=.3); fx(CL + "synth__glass_tick_2800hz", h2 + .2, .3, .1); chupa(ob, .55, .7); bum(ob, 1.2, 3.4); bum(ob + .34, .7, 2.6, True); bum(ob + .68, .6, 2.6, True); [punto(h4 + .25 + k * .12, .30, k) for k in range(5)]; negro(h4, h5, .40); nota(TR, 62, h4, h5 - h4, .22, at=.5)
# ═ LA AZOTEA ═
j1 = w(9, "seguro") - .12; j2 = w(9, "tenias") - .14; j3 = w(9, "el") - .12; j4 = w(9, "y") - .10; j5 = S(10) - .20; k1 = S(11) - .14; k2 = S(12) - .14; k3 = S(13) - .14; k4 = w(13, "el") - .12; k5 = w(13, "hay", 2) - .10; k6 = S(14) - .12; k7 = w(14, "pensaste") - .12; k8 = S(15) - .22
cama(NOC_, h5, j2, .30, lp=6000); cama(CIU, h5, j2, .07, lp=900); ami(h5 + .2, .52, .30, PI_, 7); manto(h5, j2, [50, 57, 62, 66], .12); fx("clicks/m:metal-click-1122", j1 + .3, .12, .1); recuerdo(j2, .28); cama(AMB + "m:loud-children-crowd-outdoors-448", j2, j5, .12, lp=2600); ami(j2 + .2, .46, .36, MB, 7); manto(j2, j5, [55, 59, 62, 67], .14); fx(PF + "haz_Paper_1", j4 + .5, .2, .5); mel(CEL, j4 + .6, [(0, 81, .4), (.4, 86, 1.2)], .24); recuerdo(j5, .22)
cama(NOC_, j5, k8, .28, lp=6000); cama(CIU, j5, k8, .06, lp=900); nota(PI_, 66, j5 + .2, 1.4, .24); nota(PI_, 62, j5 + 1.2, 1.4, .20); nota(CE, 50, k1, k2 - k1, .28, at=.2); nota(PI_, 62, k2, 1.0, .20); gae(k3 + .1, .58, .34, CE, 7); punto(k4 + .35, .42); negro(k4, k6, .30); manto(k4, k6, [46, 53, 58, 62], .16); nota(TR, 57, k5, k6 - k5, .22, at=.5); nota(PI_, 69, k6, .5, .24); nota(PI_, 66, k6 + .4, .5, .22); nota(CB, 38, k7, k8 - k7, .40, at=.4); nota(TR, 62, k7, k8 - k7, .14, at=.6)
# ═ EL HÉROE Y EL OTRO ═
l1 = w(15, "y") - .12; l2 = w(15, "te", 1) - .12; l3 = w(15, "gael") - .14; l4 = w(15, "que") - .05; l5 = w(15, "nadie") - .14; l6 = w(15, "a") - .14; l7 = S(16) - .24; oa = w(15, "revienta") + .28
fuego(k8, l1, .85); prende(k8, .6, 1.0); cama(SIR, k8, l2, .10, lp=2600); mel(HN, k8 + .1, [(0, 62, .3), (.3, 69, .3), (.6, 74, .6), (1.2, 76, .3), (1.5, 78, .8)], .42); batalla(k8, l1, .16, .22); chupa(l1 - .05, .8, .5); brilla(l1 - .05, .45); publico(l1, l3, .50, 5200); ami(l1 + .05, .30, .42, HN, 7, -12); ami(l1 + .05, .30, .22, GLK, 7); manto(l1, l3, [50, 57, 62, 66], .24); cama(canto_, l2, l3, .42, lp=4600)
nota(CB, 38, l3, oa - l3, .44, at=.3); negro(l3, oa, .34); punto(l3 + .15, .4); tension(l3, oa, .24); chupa(oa, .5, .6); bum(oa, 1.0, 3.6); escombro(oa + .3, .3, 6); nota(CE, 50, l5, l7 - l5, .30, at=.3); cama(CIU, l5, l7, .10, lp=1600); gae(l6 + .1, .40, .30, CE, 5); latido(l6 + .5, .4)
# ═ EL LADRÓN ═
m1 = w(16, "no") - .12; m2 = w(16, "se") - .12; m3 = w(16, "a", 2) - .14; m4 = w(16, "y") - .14; m5 = S(17) - .24; ro = w(16, "robar")
cama(CIU, l7, m3, .15, lp=3000); pasos(l7, l7 + 1.0, .19, .34); estela(l7 + .75, .6, .6); fx(IM + "cc0_dry-thud", l7 + 1.15, .5, .25, tono=.8); tic(l7, m1, .17, .30, (50, 50, 57, 50, 62, 50, 57, 50)); ami(m1, .40, .24, "clarinet", 7, -12); manto(m1, m2, [50, 57, 62, 66], .12); cama(SIR, m2, m3, .07, lp=1800); cerrojo(m2 + .5, .4); nota(PI_, 62, m2 + .6, 1.0, .2)
cerrojo(m3 + .25, .5); fx(PF + "haz_Door_Squeak_Reverb", m3 + .35, .3, 1.0, tono=.9); [nota(PZ, 50, m3 + .25 + k * .28, .2, .3) for k in range(6) if m3 + .25 + k * .28 < m4]; pasos(m3 + .9, m4, .42, .3); cama(NOC_, m4, m5, .22, lp=4200); tension(m4, m5, .38); fx(PF + "haz_Door_Squeak_Reverb", ro + .1, .24, .9, tono=.65, lp=2600); latido(ro + .3, .8); latido(ro + .95, .9); nota(CE, 49, ro, m5 - ro, .32, at=.3)
# ═ DE NOCHE LLEGAS TARDE ═
n1 = w(17, "pero") - .12; n2 = w(17, "y") - .12; n3 = S(18) - .34
estela(m5 + .05, 1.0, 1.0); estela(m5 + .8, .7, .8, 1.2); viento(m5, n2, .46, 5200); batalla(m5, n2, .14, .32, br=False); mel(HN, m5 + .1, [(0, 62, .28), (.28, 69, .28), (.56, 74, .8)], .34); nota(TR, 61, n1, n2 - n1, .26, at=.3); fx(soplo(.9, 200, 1200, 9, .1), n1 + .3, .34, .9, ini=0); cama(NOC_, n2, n3, .16, lp=3000); nota(PI_, 38, n2 + .3, 2.0, .5); nota(CB, 36, n2 + .3, n3 - n2 - .3, .36, at=.2); pasos(n2 + .1, n2 + .7, .28, .3)
# ═ LA MAMÁ ═ casi en silencio
p1 = w(18, "puede") - .14; p2 = w(18, "y") - .12; p3 = S(19) - .24; p4 = w(19, "y") - .10; p5 = S(20) - .30; ot = w(18, "montana") + .12
cama(casa, n3, p1, .22, lp=2000); ami(n3 + .5, .74, .24, PI_, 7, -12); nota(CE, 50, n3 + .2, p1 - n3, .24, at=.8); chupa(ot, .55, .6); bum(ot, 1.0, 2.6); nota(TAI, 38, ot, .8, .8); cama(casa, p2, p5, .22, lp=2000); latido(p2 + .4, .55); latido(p2 + 1.3, .40); nota(CE, 53, p2 + .1, p3 - p2, .26, at=.5); gae(p3 + .2, .62, .38, CE, 7); nota(CB, 38, p3, p5 - p3, .30, at=.6); nota(TR, 62, p4, p5 - p4, .18, at=.8); punto(p4 + .5, .26); negro(p4 + .4, p5, .22)
# ═ EL EDIFICIO ═
q1 = w(20, "en") - .12; q2 = w(20, "tiene") - .14; q3 = w(20, "los") - .12; q4 = S(21) - .22; r0 = S(22) - .14; r1 = r0; r2 = S(23) - .16; r3 = w(23, "y") - .10; r4 = S(24) - .42; hit = w(23, "cabeza") + .06
viento(p5, r4, .44, 2600); cama(CIU, p5, r4, .07, lp=700); estela(p5 + .1, .5, .9); nota(CB, 38, p5, q2 - p5, .40, at=.5); gae(p5 + .2, .52, .34, CE, 7); nota(TI, 38, q2, .9, .8); tension(q2, q4, .34); fx(PF + "haz_Door_Squeak_Reverb", q3 + .1, .16, .9, tono=.5, lp=1400); [nota(PZ, 38, q2 + k * .5, .3, .4) for k in range(8) if q2 + k * .5 < q4]
nota(CE, 50, q4, r1 - q4, .30, at=.2); manto(q4, r1, [50, 57, 62], .14, TR); latido(q4 + .4, .6); nota(CB, 37, r1, r2 - r1, .46, at=.2); manto(r1, r2, [49, 56, 61], .18, TR); latido(r1 + .5, .7); latido(r1 + 1.3, .75); [latido(r2 + k * .58, .7 + .05 * k) for k in range(5) if r2 + k * .58 < r3]; tension(r2, hit - .30, .46); nota(TR, 74, r3, hit - r3 - .28, .24, at=.3)
fx(WH + "just-swoosh__Just_Swoosh", hit - .22, .6, .3, tono=.9); cruje(hit, 1.0); sangre(hit + .02, .9); sangre(hit + .22, .5); fx(IM + "m:deep-dark-horror-drum-557", hit, .9, 1.6); bum(hit, .5, 1.8, True); porrazo(hit + .95, .55)
# ═ YA ESTÁ ARREGLADO ═
u1 = w(24, "la", 1) - .12; u2 = w(24, "y") - .10; u3 = S(25) - .24; u4 = S(26) - .22
viento(r4, u4, .30, 1200); timbre(r4, .10, 3.0); nota(CB, 36, r4 + .2, u1 - r4, .40, at=.6); sangre(u1 + .35, .6); [fx(soplo(.25, 2500, 9000, 20 + k, .05), u2 + .1 + .13 * k, .24, .25, ini=0) for k in range(5)]; nota(TR, 61, u1, u3 - u1, .22, at=.6); gae(u3 + .2, .60, .42, CE, 4); nota(CB, 38, u3, u4 - u3, .36, at=.3); mel(MB, w(25, "ya"), [(0, 74, .5), (.5, 77, .5), (1.0, 81, .9)], .26)
# ═ EL PRIMER GOLPE ═
x1 = w(26, "vida") - .30; go = w(26, "hermano") + .42; x2 = go + .55; x3 = w(27, "y") - .14; x4 = w(27, "diez") - .14; y1 = w(27, "y", 1) - .12
viento(u4, go, .22, 900); tension(u4, go - .1, .50); fuego(x1, go, .46); ami(u4 + .1, .46, .26, PI_, 6, -12); chupa(go, .40, .5); puno(go, 1.3, 0); bum(go, 1.1, 2.4); nota(TAI, 38, go, 1.0, 1.4); acorde(BR, [50, 53, 57, 62], go, 1.0, .46, at=.01)
n_ = 4
for k in range(n_): t = x2 + .10 + k * (x3 - x2 - .35) / n_; fx(IM + "m:scary-slam-3130", t, .9, 1.0, lp=4200); bum(t, .55, 1.6); escombro(t, .7, 6); fx("sub_drops/m:thin-metal-plate-drop-3158", t + .05, .25, .5)
estela(x2, .9, 1.4); batalla(x2, x3, .15, .40); fuego(x3, END - .4, .20, 2200); escombro(x3 + .1, .4, 10); viento(x3, END, .26, 1000); nota(CB, 38, x3, x4 - x3, .46, at=.3); pasos(x3 + .5, x4, .55, .5, tono=.7)
dd = w(27, "dedos"); [punto(y1 + .1 + k * .085, .46, k) for k in range(10)]; negro(x4, END, .60); tension(x4, END - .15, .50); [nota(TI, 38, x4 + k * .5, .4, .5 + .06 * k) for k in range(20) if x4 + k * .5 < END - .6]; acorde(COR, [50, 57, 62, 63], x4, END - x4 - .1, .28, at=1.0); chupa(END - .06, 1.0, .85)
mezclar("arreglado_1_p1.m4a", silencios=[(bo - .35, bo + .05, .0), (bo + .1, b6 - .1, .25), (hit - .26, hit + .9, .0), (go - .06, go + .01, .0)], corte=END - .05, musica=-4)
