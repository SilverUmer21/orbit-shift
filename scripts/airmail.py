"""Airmail • Orbit Shift. Rebuild with Python, NumPy, SciPy and FFmpeg.
Run from repo root. Writes the game asset and a listening master one folder up.
D major, 6/8 at dotted quarter = 80. Each bar has twelve sixteenth notes.
"""
from pathlib import Path
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io.wavfile import write

rate = 32000
tick = .125
length = 32 * 12 * int(tick * rate)
rng = np.random.default_rng(43)
mix = np.zeros((length, 2))
send = np.zeros_like(mix)

# Bass, four upper voices. The acoustic harp picks out their inner lines.
chords = {
    'D': [38, 57, 61, 64, 66], 'G': [43, 54, 57, 59, 62],
    'F': [42, 52, 57, 61, 66], 'B': [35, 54, 57, 61, 62],
    'E': [40, 55, 59, 62, 66], 'A': [33, 52, 55, 59, 62],
    'a': [33, 52, 55, 57, 61], 'd': [42, 50, 57, 62, 64],
    'C': [36, 52, 55, 59, 62], 'g': [43, 55, 58, 62, 64],
    'b': [35, 54, 57, 59, 62], 'e': [40, 52, 55, 59, 62],
}
changes = 'DGFBEdGA' 'DGFBEEaD' 'bFCGEdga' 'GDFBEdGA'
# (position, MIDI note). A little leap up to the ninth and a falling reply.
theme = [
    [(0,69),(4,74),(6,76),(8,78)], [(0,74),(6,71),(10,69)],
    [(0,73),(4,69),(6,66),(10,69)], [(0,71),(8,66),(10,69)],
    [(0,67),(4,71),(6,74),(8,78)], [(0,76),(6,74),(9,69)],
    [(0,71),(4,74),(6,69)], [(2,64),(4,67),(6,69),(10,73)],
    [(0,74),(4,78),(6,81),(9,76)], [(0,78),(6,74),(10,71)],
    [(0,73),(4,76),(6,69),(8,66)], [(0,71),(6,74),(10,73)],
    [(0,71),(4,67),(6,64)], [(2,66),(4,67),(6,71),(10,74)],
    [(0,73),(6,69),(8,67),(10,64)], [(0,66)],
    [(0,74),(6,73),(10,71)], [(0,69),(8,66)],
    [(0,67),(4,71),(6,74),(10,76)], [(0,71),(6,69)],
    [(0,67),(4,66),(6,64),(10,67)], [(0,69),(6,74)],
    [(0,70),(6,67),(10,64)], [(0,61),(6,64),(8,67)],
    [(0,69),(4,74),(6,76),(8,78)], [(0,74),(6,69),(10,74)],
    [(0,73),(4,69),(6,66),(10,69)], [(0,71),(6,74),(8,78)],
    [(0,79),(4,78),(6,76),(10,71)], [(0,74),(6,69),(10,66)],
    [(0,67),(4,71),(6,69),(8,62)], [(0,64),(6,61),(8,64),(10,67)]
]


def place(t, x, amp, pan, room):
    start = round(rate * (t*tick + rng.normal(0, .005)))
    i = (np.arange(len(x)) + start) % length
    stereo = (x*amp)[:, None] * np.sqrt([1-pan, 1+pan])
    mix[i] += stereo
    send[i] += stereo * room


def voice(t, pitch, amp, pan, kind, dur=.5):
    f = 440 * 2**((pitch - 69) / 12)
    n = int(rate * (dur + 1.6))
    s = np.arange(n) / rate
    p = 2*np.pi*f*s
    env = lambda a,d: -np.expm1(-s/a)*np.exp(-s/d)
    sin = np.sin
    if kind == 'bell':
        # A felt hammer on wood with a slightly detuned glass overtone.
        x = env(.004,.35)*sin(p + .52*np.exp(-s*27)*sin(3.002*p))
        x += .33*env(.003,.18)*sin(2.002*p) + .17*env(.001,.062)*sin(4.09*p)
        x += .19*env(.015,.49)*sin(3.007*p) + .14*env(.055,.43)*sin(.5*p)
        x *= np.exp(-np.maximum(0,s-dur)*8)
        room = .58
    elif kind == 'harp':
        x = env(.003,.21)*(sin(p)+.42*sin(2*p)+.18*sin(3.005*p))
        x += env(.001,.04)*(.2*sin(4.01*p)+.09*sin(7*p))
        room = .32
    elif kind == 'bass':
        p += 0.2*(1-np.exp(-s*50))
        x = env(.012,.52)*(sin(p)+.43*sin(2*p)+.15*sin(3*p))
        x += .29*env(.003,.078)*sin(4*p)
        x *= np.exp(-np.maximum(0,s-dur)*18)
        room = .035
    elif kind == 'flute':
        q = p + .23*np.sin(2*np.pi*4.9*s)*np.minimum(s*2,1) + .72*np.exp(-32*s)
        x = env(.045,1.5)*(sin(q)+.19*sin(2*q)+.06*sin(3*q))
        x *= np.exp(-np.maximum(0,s-dur)*9)
        room = .69
    else:
        q = p*rng.uniform(.997,1.003) + .23*sin(4*s)
        x = env(.22,3)*(sin(q)+.24*sin(2*q)+.08*sin(3*q))
        x *= np.exp(-np.maximum(0,s-dur)*4)
        room = .44
    x[-300:] *= np.linspace(1,0,300)
    place(t, x, amp, pan, room)


def brush(t, vol, pan, high):
    s = np.arange(rate//3)/rate
    f = [5200,11500] if high else [730,4200]
    x = sosfilt(butter(2,f,'bandpass',fs=rate,output='sos'),rng.standard_normal(len(s)))
    x *= -np.expm1(-s/.005)*np.exp(-s/(.027 if high else .042))
    if not high:
        x += .46*np.sin(s*2*np.pi*387)*np.exp(-s/.025)
    place(t,x,vol,pan,.22)


for i, melody in enumerate(theme):
    t = i*12
    root, *voices = chords[changes[i]]
    light = i in [0,1,2,3,15,16,17,22,23,30,31]
    bridge = 16 <= i < 24
    for k, note in enumerate(voices):
        for side in (-1,1):
            voice(t,note,.061,side*.73,'pad',1.35)
    voice(t,root,.82,0,'bass',.73 if not light else 1.12)
    if not light:
        voice(t+7.98,root+(12 if i%3 else 7),.39,0,'bass',.31)
    arp = ([0,2,1,3], [1,3,2,0], [0,1,3,2], [1,2,3,1])[i%4]
    for k, off in enumerate([2,4,8,10]):
        voice(t+off+.04,voices[arp[k]],(.25 if k%2==0 else .18),(-.41 if k<2 else .46),'harp')
    for j, (off, note) in enumerate(melody):
        dur = ((melody[j+1][0] if j+1<len(melody) else 12)-off)*tick*.87
        vol = (1 if off==0 else .88 if off==6 else .72)*rng.uniform(.95,1.05)
        voice(t+off,note,vol*(.53 if bridge else 1),-.11,'bell',dur)
        if bridge or 24<=i<30:
            voice(t+off,note,vol*(.42 if bridge else .21),.27,'flute',dur)
    if i in (1,3,6,9,12,15,17,19,21,25,30):
        for k, off in enumerate((7,9,10)):
            voice(t+off,voices[[0,2,1][k]]+12,.28-.05*k,.54,'bell',.17)
    if not light:
        s = np.arange(rate//2)/rate
        kick = np.sin(2*np.pi*(64*s+1.52*(1-np.exp(-45*s))))
        place(t,kick*np.exp(-s*13)*(-np.expm1(-s*300)),.49,0,.045)
        brush(t+6.09,.23,-.18,False)
    if i not in (0,15,16,22,31):
        for off in ([4,10] if light else [2,4,6,8,10]):
            brush(t+off+.06,.11 if off%6==4 else .055,.34,True)

# Circular stereo room and rhythmically synced repeats preserve tails over bar 32.
for ch in range(2):
    s = np.arange(rate*3)/rate
    ir = rng.standard_normal(len(s))*np.exp(-s*2.52)*(-np.expm1(-s/.047))
    ir = sosfilt(butter(2,[220,5400],'bandpass',fs=rate,output='sos'),ir)
    ir *= .51/np.linalg.norm(ir)
    wet = fftconvolve(send[:,ch],ir)
    mix[:,ch] += wet[:length]
    mix[:len(wet)-length,ch] += wet[length:]
    mix[:,ch] += .27*np.roll(send[:,1-ch],round((3+ch*.04)*tick*rate))
    mix[:,ch] += .15*np.roll(send[:,ch],round(6*tick*rate))

master = np.tanh(mix*.52)
master *= .87/np.max(np.abs(master))
print('seconds', len(master)/rate, 'rms', np.mean(master**2)**.5)
wav = Path('../Orbit-Shift-Music.wav')
write(wav,rate,np.round(master*32767).astype('int16'))
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(wav),'-b:a','128k',
                '-metadata','title=Airmail • Orbit Shift','night/airmail.mp3'],check=True)
