# Estilo 2D nuevo: títeres de cabeza blanca con contorno grueso, fondos pintados y luz dramática. Personajes propios.
import random, math
T = '#17110f'
def defs(): return '''<defs>
<filter id="papel" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".012 .035" numOctaves="4" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.55 .30" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
<filter id="madera" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .09" numOctaves="4" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .05  0 0 0 0 .02  0 0 0 0 .01  0 0 0 -2.6 1.45" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
<filter id="maderaV" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".07 .004" numOctaves="4" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .05  0 0 0 0 .02  0 0 0 0 .01  0 0 0 -2.4 1.35" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
<filter id="tela" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="4" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 .04  0 0 0 -1.2 .62" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="t"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge></filter>
<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter><filter id="b40" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="40"/></filter><filter id="b90" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="90"/></filter>
<filter id="borde" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#17110f"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="lluvia" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="r"/><feFlood flood-color="#bfe6ff"/><feComposite in2="r" operator="in" result="o"/><feGaussianBlur in="o" stdDeviation="9" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="o"/></feMerge></filter>
<radialGradient id="cara" cx=".40" cy=".30" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3eef0"/><stop offset="1" stop-color="#a99fae"/></radialGradient>
<radialGradient id="llama" cx=".5" cy=".72" r=".6"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd458"/><stop offset="1" stop-color="#ff8a1e"/></radialGradient>
<linearGradient id="sombra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030a" stop-opacity=".55"/></linearGradient>
</defs>'''
def linea(d, w=10, c=T, extra=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def forma(d, f, w=8, extra=''): return f'<path d="{d}" fill="{f}" stroke="{T}" stroke-width="{w}" stroke-linejoin="round" {extra}/>'
def ojos(t, mx=0, my=0):
    o = ''
    for s in (-1, 1):
        x = s * 46 + mx * .4
        if t == 'susto': o += f'<ellipse cx="{x}" cy="2" rx="27" ry="31" fill="#fff" stroke="{T}" stroke-width="7"/><circle cx="{x+mx*.5}" cy="{2+my*.5}" r="7.5" fill="{T}"/>'
        elif t == 'lagrima': o += f'<ellipse cx="{x}" cy="4" rx="25" ry="28" fill="#fff" stroke="{T}" stroke-width="7"/><circle cx="{x+mx*.5}" cy="{6+my*.5}" r="13" fill="{T}"/><circle cx="{x+mx*.5+5}" cy="{1+my*.5}" r="4.5" fill="#fff"/><path d="M{x-24} 18 q24 20 48 0 q-4 16 -24 16 q-20 0 -24 -16z" fill="#8fd2ff" stroke="{T}" stroke-width="4"/><path d="M{x+s*20} 34 q{s*7} 22 {s*3} 42 q{-s*13} 6 {-s*12} -10 q{s*1} -16 {s*9} -32z" fill="#8fd2ff" stroke="{T}" stroke-width="4"/>'
        elif t == 'punto': o += f'<ellipse cx="{x+mx}" cy="{4+my}" rx="13" ry="16" fill="{T}"/><circle cx="{x+mx+4}" cy="{-2+my}" r="4.5" fill="#fff"/>'
    return o
def cejas(t):
    if t == 'pena': return linea('M-76 -32 Q-50 -56 -26 -54', 9) + linea('M76 -32 Q50 -56 26 -54', 9)
    if t == 'alta': return linea('M-74 -50 Q-50 -72 -26 -58', 9) + linea('M74 -50 Q50 -72 26 -58', 9)
    return linea('M-74 -44 L-28 -44', 9) + linea('M74 -44 L28 -44', 9)
def boca(t):
    if t == 'tensa': return linea('M-26 62 q6 -8 13 0 q6 8 13 0 q6 -8 13 0 q6 8 13 0', 7)
    if t == 'triste': return linea('M-24 68 Q0 48 24 68', 8)
    if t == 'o': return f'<ellipse cx="0" cy="62" rx="14" ry="17" fill="#5a1520" stroke="{T}" stroke-width="7"/>'
    return linea('M-20 60 L20 60', 8)
def pelo(t, c, c2):
    T = '#17110f' if c2 else c
    P = {'mama': f'<ellipse cx="0" cy="-128" rx="40" ry="34" fill="{c}" stroke="{T}" stroke-width="8"/>' + forma('M-120 -2 C-132 -92 -64 -122 0 -118 C64 -122 132 -92 120 -2 C112 -40 88 -62 40 -70 C10 -74 -20 -62 -44 -50 C-84 -44 -110 -30 -120 -2Z', c),
      'papa': forma('M-118 -8 C-130 -60 -112 -104 -60 -112 C-20 -124 50 -124 86 -100 C124 -82 128 -40 118 -6 C112 -30 104 -48 92 -58 C60 -52 20 -60 -10 -74 C-40 -60 -84 -58 -96 -52 C-106 -40 -114 -26 -118 -8Z', c),
      'hermana': forma('M84 -84 C150 -120 188 -60 170 0 C164 44 150 70 128 84 C140 40 128 -10 96 -44Z', c) + forma('M-120 4 C-134 -80 -72 -124 0 -120 C76 -124 130 -78 118 0 C112 -30 100 -48 84 -58 C30 -52 -30 -58 -58 -82 C-72 -52 -104 -36 -120 4Z', c) + f'<ellipse cx="98" cy="-78" rx="15" ry="19" fill="#f2b632" stroke="{T}" stroke-width="7"/>',
      'abuelo': forma('M-122 18 C-150 10 -148 -36 -118 -44 C-122 -20 -116 0 -108 16Z', c) + forma('M122 18 C150 10 148 -36 118 -44 C122 -20 116 0 108 16Z', c),
      'yo': forma('M-122 10 C-140 -66 -96 -118 -40 -116 C-30 -140 20 -146 34 -122 C90 -124 134 -76 122 8 C116 -18 108 -36 98 -46 C92 -34 80 -30 70 -30 C74 -44 70 -56 62 -62 C40 -34 -10 -28 -40 -34 C-30 -44 -28 -54 -30 -62 C-50 -40 -84 -40 -100 -36 C-112 -22 -118 -8 -122 10Z', c)}
    return P.get(t, '')
def persona(x, y, s, look, cara, ojo='punto', ceja='', boc='', mx=0, my=0, inc=0, brazos=None, cuerpo=True, id='p'):
    c, c2 = look['ropa'], look.get('ropa2', '#efe2c8'); o = f'<g transform="translate({x} {y}) scale({s})">'
    if cuerpo:
        o += f'<g filter="url(#tela)">' + forma('M-66 96 C-92 150 -104 236 -96 300 C-60 322 60 322 96 300 C104 236 92 150 66 96 C30 80 -30 80 -66 96Z', c, 9) + '</g>'
        if look.get('chaleco'): o += forma('M-22 88 L-30 312 L30 312 L22 88Z', c2, 6) + ''.join(f'<circle cx="0" cy="{q}" r="6" fill="{T}"/>' for q in (130, 176, 222))
        if look.get('cuello'): o += forma('M-54 92 L0 134 L54 92 L34 78 L-34 78Z', c2, 7)
        if look.get('rayas'): o += ''.join(linea(f'M-{88+q*4} {150+q*40} Q0 {166+q*40} {88+q*4} {150+q*40}', 12, c2, 'opacity=".55"') for q in range(4))
        o += '<path d="M10 90 C80 120 104 236 96 300 C70 318 30 322 10 318Z" fill="#000" opacity=".22"/>'
    for b in (brazos or []): o += linea(b[0], 17) + f'<circle cx="{b[1]}" cy="{b[2]}" r="19" fill="#f6f1f3" stroke="{T}" stroke-width="7"/>'
    o += f'<g transform="rotate({inc} 0 90)">' + (f'<path d="M-90 40 C-100 120 -60 190 0 196 C60 190 100 120 90 40Z" fill="{look["pelo"]}" stroke="{T}" stroke-width="8"/>' if look.get('barbaatras') else '') + f'<g filter="url(#papel)"><ellipse cx="0" cy="0" rx="120" ry="106" fill="url(#cara)" stroke="{T}" stroke-width="9"/></g>' + f'<g transform="translate({mx*.8} {my*.6})">'
    if look.get('mejillas'): o += '<ellipse cx="-80" cy="38" rx="19" ry="11" fill="#e98a96" opacity=".6"/><ellipse cx="80" cy="38" rx="19" ry="11" fill="#e98a96" opacity=".6"/>'
    o += ojos(ojo, mx, my) + cejas(ceja) + boca(boc)
    if look.get('ojeras'): o += linea('M-66 36 q20 10 40 2', 5, '#8f6f9c') + linea('M26 38 q20 8 40 -2', 5, '#8f6f9c')
    if look.get('lentes'): o += ''.join(f'<circle cx="{q*46}" cy="2" r="38" fill="#dff1ff" fill-opacity=".14" stroke="#6a4a2a" stroke-width="7"/>' for q in (-1, 1)) + linea('M-8 0 h16', 7, '#6a4a2a')
    if look.get('bigote'): o += forma('M0 40 C-20 30 -58 34 -70 58 C-46 62 -18 62 0 52 C18 62 46 62 70 58 C58 34 20 30 0 40Z', look['bigote'], 7)
    if look.get('barba'): o += forma('M-104 34 C-96 96 -56 128 0 130 C56 128 96 96 104 34 C84 62 54 60 34 46 C20 40 -20 40 -34 46 C-54 60 -84 62 -104 34Z', look['barba'], 7) + linea('M-20 74 Q0 62 20 74', 7)
    return o + '</g>' + pelo(look.get('peinado'), look['pelo'], c2) + '<path d="M40 -98 C110 -80 130 -10 104 56 C84 92 50 104 20 106 C76 80 100 0 40 -98Z" fill="#1a0f2a" opacity=".16"/></g></g>'
def subtitulo(t, y=1440, c='#fff', s=78): return f'<text x="540" y="{y}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="{s}" fill="{c}" stroke="#0b0708" stroke-width="16" paint-order="stroke" stroke-linejoin="round" letter-spacing="-1">{t}</text>'
