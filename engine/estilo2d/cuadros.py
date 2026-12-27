import random, math, subprocess
from arte import *
L = dict(mama=dict(ropa='#8a3b52', ropa2='#f0d9c0', pelo='#5a2f22', peinado='mama', cuello=1, mejillas=1), papa=dict(ropa='#2f5d50', ropa2='#d9c48a', pelo='#2b1b16', peinado='papa', rayas=1, bigote='#2b1b16'), hermana=dict(ropa='#2f6bb8', ropa2='#f6efe0', pelo='#a8552a', peinado='hermana', cuello=1, mejillas=1), abuelo=dict(ropa='#7a5a34', ropa2='#efe2c8', pelo='#e9e4de', peinado='abuelo', chaleco=1, lentes=1, barba='#ece7e1'), yo=dict(ropa='#d99a2c', ropa2='#efe2c8', pelo='#3a2a4a', peinado='yo', ojeras=1))
def vela(x, y, h, s=1, on=True):
    o = f'<g transform="translate({x} {y}) scale({s})">' + forma(f'M-20 0 L-20 {-h} Q0 {-h-10} 20 {-h} L20 0Z', '#f2e3c0', 7) + forma(f'M-20 {-h+2} q-2 26 6 30 q8 -2 6 -24 q8 6 10 -6z', '#fff4d8', 4) + linea(f'M0 {-h-4} v-16', 5)
    return o + (f'<path d="M0 {-h-84} C26 {-h-50} 22 {-h-16} 0 {-h-14} C-22 {-h-16} -20 {-h-44} 0 {-h-84}Z" fill="url(#llama)" stroke="#a8420e" stroke-width="5"/>' if on else linea(f'M0 {-h-26} q-22 -40 4 -76 q26 -40 -6 -84', 9, '#cfc6d8', 'opacity=".55" filter="url(#b6)"')) + '</g>'
def plato(x, y, s=1): return f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="12" rx="126" ry="34" fill="#000" opacity=".35"/>' + f'<ellipse cx="0" cy="0" rx="118" ry="34" fill="#e9e2da" stroke="{T}" stroke-width="8"/><ellipse cx="0" cy="-4" rx="86" ry="22" fill="#c8702a" stroke="{T}" stroke-width="5"/><ellipse cx="-20" cy="-8" rx="13" ry="6" fill="#f2b04a"/><ellipse cx="26" cy="-2" rx="11" ry="5" fill="#7fa04a"/>' + linea('M-30 -34 q-16 -30 4 -56 q18 -26 0 -54', 9, '#fff', 'opacity=".20" filter="url(#b6)"') + linea('M26 -34 q16 -30 -4 -60', 9, '#fff', 'opacity=".18" filter="url(#b6)"') + '</g>'
def cena():
    r = random.Random(4); o = '<rect width="1080" height="1920" fill="#4a2a1e"/>'
    o += '<g filter="url(#maderaV)">' + ''.join(f'<rect x="{i*136-10}" y="-10" width="138" height="1300" fill="{("#6b3d28","#5f3523","#734530")[i%3]}" stroke="#2a150e" stroke-width="7"/>' for i in range(9)) + '</g>'
    # espejo tapado
    o += '<g transform="translate(150 300)">' + forma('M-96 -190 h192 v330 h-192z', '#3a2216', 9) + '<g filter="url(#tela)">' + forma('M-112 -204 C-60 -222 60 -222 112 -204 C120 -80 104 60 120 172 C90 160 76 184 46 172 C16 160 -6 186 -36 172 C-64 162 -90 184 -118 170 C-104 60 -120 -80 -112 -204Z', '#cfc4b8', 9) + '</g>' + linea('M-50 -190 C-40 -60 -62 60 -48 160', 6, '#8f8478') + linea('M44 -192 C30 -60 58 40 40 160', 6, '#8f8478') + '</g>'
    # foto del abuelo
    o += '<g transform="translate(520 330) rotate(-2)">' + linea('M-60 -150 L0 -196 L60 -150', 6) + forma('M-128 -150 h256 v300 h-256z', '#a8742e', 9) + forma('M-100 -122 h200 v244 h-200z', '#d9c9a4', 6) + '<clipPath id="fo"><rect x="-97" y="-119" width="194" height="238"/></clipPath><g clip-path="url(#fo)">' + persona(0, 0, .72, L['abuelo'], 0, 'punto', '', '') + '</g></g>'
    # el hueco: cuadrado limpio, clavo y vela apagada
    o += '<g transform="translate(858 330)"><rect x="-122" y="-146" width="244" height="292" fill="#d79a68" opacity=".72"/><rect x="-122" y="-146" width="244" height="292" fill="none" stroke="#2a150e" stroke-width="5" opacity=".28"/>' + f'<circle cx="0" cy="-118" r="10" fill="#c9c9d4" stroke="{T}" stroke-width="5"/>' + forma('M-150 214 h300 v26 h-300z', '#7a4a2c', 8) + vela(0, 214, 54, 1, False) + ''.join(f'<ellipse cx="{x}" cy="206" rx="20" ry="8" fill="#f2e3c0" stroke="{T}" stroke-width="4"/>' for x in (-44, 42)) + '</g>'
    # luz cálida detrás
    o += '<ellipse cx="540" cy="1080" rx="640" ry="430" fill="#ffb14a" opacity=".42" filter="url(#b90)"/>'
    for x, k, a in ((150, 'mama', dict(ojo='susto', ceja='pena', boc='tensa', mx=5, my=6, inc=-5)), (930, 'hermana', dict(ojo='susto', ceja='pena', boc='o', mx=-5, my=6, inc=5)), (414, 'papa', dict(ojo='susto', ceja='alta', boc='tensa', mx=3, my=8, inc=-2)), (676, 'abuelo', dict(ojo='lagrima', ceja='pena', mx=0, my=4, inc=3))):
        o += forma(f'M{x-86} 1010 q0 -40 30 -44 h112 q30 4 30 44 v300 h-172z', '#4f2c1c', 9)
        o += persona(x, 930 if k in ('mama', 'hermana') else 872, 1.08 if k != 'hermana' else 1.12, L[k], 0, **a)
    # mesa
    o += '<g filter="url(#madera)">' + forma('M-40 1236 L1120 1236 L1240 1930 L-160 1930Z', '#8a4e2a', 10) + '</g>' + linea('M-40 1240 H1120', 14, '#c98a4a') + '<path d="M-40 1236 L1120 1236 L1240 1930 L-160 1930Z" fill="url(#sombra)"/>'
    o += '<ellipse cx="540" cy="1330" rx="420" ry="80" fill="#ffd27a" opacity=".40" filter="url(#b40)"/>'
    for x in (170, 414, 676, 912): o += plato(x, 1296, .80)
    o += vela(298, 1390, 96, 1.1) + vela(792, 1390, 120, 1.1) + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="150" ry="170" fill="#ffcf6a" opacity=".50" filter="url(#b40)"/>' for x, y in ((298, 1230), (792, 1206)))
    # mi plato y mis manos
    o += plato(540, 1650, 1.75) + linea('M-30 1930 C60 1800 130 1730 214 1700', 44) + linea('M1110 1930 C1020 1800 950 1740 872 1706', 44) + ''.join(f'<g transform="translate({x} {y})"><circle r="46" fill="url(#cara)" stroke="{T}" stroke-width="10"/></g>' for x, y in ((236, 1690), (850, 1694))) + '<g transform="translate(900 1610) rotate(24)">' + forma('M-9 30 h18 v170 h-18z', '#c9ccd6', 7) + f'<ellipse cx="0" cy="0" rx="28" ry="40" fill="#dfe2ea" stroke="{T}" stroke-width="8"/></g>'
    o += '<radialGradient id="vi" cx=".5" cy=".60" r=".72"><stop offset=".38" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#04020a" stop-opacity=".86"/></radialGradient><rect width="1080" height="1920" fill="url(#vi)"/>'
    return o + subtitulo('EL INVITADO ERA YO', 1492)
def lluvia():
    r = random.Random(11); o = '<linearGradient id="ci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d26"/><stop offset=".62" stop-color="#1c3f74"/><stop offset="1" stop-color="#3f77a8"/></linearGradient><rect width="1080" height="1920" fill="url(#ci)"/>'
    o += ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#0b1636" opacity=".75" filter="url(#b40)"/>' for x, y, a, b in ((120, 120, 360, 90), (640, 70, 420, 100), (980, 210, 320, 80), (380, 260, 300, 60)))
    def casa(x, w, h, c, l): return '<g filter="url(#maderaV)">' + forma(f'M{x} 1040 V{1040-h} L{x+w/2} {1040-h-w*.42} L{x+w} {1040-h} V1040Z', c, 9) + '</g>' + ''.join(forma(f'M{x+w*q-26} {1040-h*p} h52 v66 h-52z', '#ffcf5a' if (q + p) * 10 % l > 1 else '#122447', 7) for q in (.28, .72) for p in (.86, .46))
    o += casa(-60, 270, 420, '#1c2a52', 3) + casa(196, 240, 330, '#22335f', 4) + casa(640, 250, 360, '#1f2d58', 3) + casa(866, 290, 470, '#1a274d', 5)
    o += '<g transform="translate(536 0)">' + forma('M-66 1040 V420 L0 270 L66 420 V1040Z', '#26376a', 9) + f'<circle cx="0" cy="520" r="42" fill="#ffe6a8" stroke="{T}" stroke-width="8"/>' + linea('M0 520 V492 M0 520 L18 528', 7) + '</g>'
    o += '<g filter="url(#papel)">' + forma('M-20 1010 H1100 V1940 H-20Z', '#27406b', 9) + '</g>' + ''.join(f'<ellipse cx="{r.uniform(-20,1100)}" cy="{y}" rx="{(y-960)*.16}" ry="{(y-960)*.055}" fill="#34558a" stroke="#142648" stroke-width="6"/>' for y in [1040 + 19 * i + (i * i) * .35 for i in range(30)] for _ in range(6))
    # fuente
    o += '<g transform="translate(540 1096) scale(.62)">' + f'<ellipse cx="0" cy="34" rx="196" ry="50" fill="#000" opacity=".35"/><path d="M-180 -20 V20 C-180 60 180 60 180 20 V-20Z" fill="#5f7fa8" stroke="{T}" stroke-width="9"/><ellipse cx="0" cy="-20" rx="180" ry="42" fill="#7fb4d8" stroke="{T}" stroke-width="9"/>' + forma('M-26 -26 V-150 H26 V-26Z', '#6f8fb8', 8) + f'<ellipse cx="0" cy="-152" rx="78" ry="20" fill="#8fc0e0" stroke="{T}" stroke-width="8"/></g>'
    # farol
    o += '<g transform="translate(934 1300)">' + forma('M-13 0 V-560 H13 V0Z', '#141c36', 7) + forma('M-46 -560 L-34 -660 H34 L46 -560Z', '#ffe08a', 8) + forma('M-52 -660 L0 -706 L52 -660Z', '#141c36', 8) + '</g><ellipse cx="934" cy="690" rx="250" ry="250" fill="#ffd77a" opacity=".55" filter="url(#b90)"/><path d="M900 700 L560 1500 H1240 L968 700Z" fill="#ffe6a0" opacity=".16" filter="url(#b14)"/>'
    # gente hecha de lluvia
    lk = dict(ropa='#fff', pelo='#fff'); G = []
    pel = ('mama', 'papa', 'hermana', 'yo', '', 'abuelo')
    for i in range(17): G.append((60 + 960 * ((i * .618) % 1), 965 + 6 * i, .27 + .007 * i, pel[i % 6]))
    for x, y, s, p in ((76, 1088, .58, 'papa'), (300, 1040, .46, 'hermana'), (770, 1040, .46, 'yo'), (1006, 1098, .60, 'mama')): G.append((x, y, s, p))
    def sil(x, y, s, p, op, ojos_=True, tapa=0): c = f'<g transform="translate({x} {y}) scale({s})"><path d="M-66 96 C-92 150 -104 236 -96 300 C-60 322 60 322 96 300 C104 236 92 150 66 96Z"/><path d="M-40 310 V400 M40 310 V400 M-74 130 C-120 180 -126 240 -122 280 M74 130 C120 180 126 240 122 280" stroke="#16305c" stroke-width="20" stroke-linecap="round" fill="none"/><ellipse rx="120" ry="106"/>{pelo(p, "#16305c", "")}</g>'; return f'<g opacity="{op}">' + (f'<g fill="#16305c" opacity="{tapa}">{c}</g>' if tapa else '') + f'<g transform="translate({x} {y}) scale({s})"><path d="M-66 96 C-92 150 -104 236 -96 300 C-60 322 60 322 96 300 C104 236 92 150 66 96Z" fill="#9fd4ff" opacity=".13"/><ellipse rx="118" ry="104" fill="#bfe4ff" opacity=".20"/></g><g filter="url(#lluvia)">{c}</g>' + (f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="-44" cy="4" rx="13" ry="19" fill="#eaf8ff"/><ellipse cx="44" cy="4" rx="13" ry="19" fill="#eaf8ff"/></g>' if ojos_ else '') + '</g>'
    for x, y, s, p in G: o += sil(x, y, s, p, .62 + .25 * s)
    # banca con dos: tú y el de al lado
    o += forma('M90 1500 H990 V1548 H90Z', '#6b3f2a', 10) + forma('M90 1330 H990 V1376 H90Z', '#7a4a32', 10) + ''.join(forma(f'M{x} 1300 h34 v420 h-34z', '#3a2218', 9) for x in (150, 896))
    o += sil(318, 1180, 1.16, 'yo', 1, True, .90) + sil(762, 1172, 1.18, 'mama', 1, True, .90)
    # gotas que rebotan en los cuerpos
    for cx, cy, R in ((318, 1180, 142), (762, 1172, 144)):
        for i in range(46): a = -math.pi * r.random(); d = R + r.uniform(2, 46); o += f'<circle cx="{cx+math.cos(a)*d:.0f}" cy="{cy+math.sin(a)*d*.9:.0f}" r="{r.uniform(2.5,6.5):.1f}" fill="#e6f6ff" opacity="{r.uniform(.5,1):.2f}"/>'
    for i in range(430): x, y, l = r.uniform(-40, 1100), r.uniform(-60, 1920), r.uniform(46, 130); o += f'<path d="M{x:.0f} {y:.0f} l{-l*.16:.0f} {l:.0f}" stroke="#cfeaff" stroke-width="{r.uniform(1.6,4.6):.1f}" opacity="{r.uniform(.14,.52):.2f}" stroke-linecap="round"/>'
    for i in range(90): x, y = r.uniform(0, 1080), r.uniform(1080, 1900); o += f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{(y-960)*.030:.0f}" ry="{(y-960)*.010:.0f}" fill="none" stroke="#bfe4ff" stroke-width="3" opacity=".5"/>'
    o += '<radialGradient id="vj" cx=".5" cy=".58" r=".75"><stop offset=".42" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#02040f" stop-opacity=".85"/></radialGradient><rect width="1080" height="1920" fill="url(#vj)"/>'
    return o + subtitulo('LA PLAZA ESTÁ LLENA', 1700)
for n, f in (('cena', cena), ('lluvia', lluvia)): open(f'{n}.html', 'w').write(f'<html><body style="margin:0;background:#000"><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">{defs()}{f()}</svg></body></html>')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(viewport={'width': 1080, 'height': 1920})
    for n in ('cena', 'lluvia'): g.goto(f'file:///home/claude/lab/estilo2d/{n}.html'); g.wait_for_timeout(500); g.screenshot(path=f'{n}.png')
    b.close()
