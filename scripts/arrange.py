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


import sys
style=sys.argv[1]
def play(t,pitch,amp,pan,kind,dur):
    s=np.arange(round((dur+1.2)*rate))/rate
    p=2*np.pi*440*2**((pitch-69)/12)*s
    sin=np.sin
    def env(a,d,r):
        return -np.expm1(-s/a)*np.exp(-s/d-np.maximum(s-dur,0)/r)
    if kind=='keys':
        q=p+.16*sin(3.1*s)
        x=env(.009,1.16,.14)*(sin(q+.67*sin(q)*np.exp(-6*s))+.13*sin(3.002*q))
        x+=.19*env(.003,.17,.09)*sin(5.01*q)
        x*=.9+.1*sin(30*s)
    elif kind=='reed':
        q=p+.27*sin(30*s)*np.minimum(1,2*s)-1.23*(1-np.exp(-23*s))
        x=env(.036,1.1,.106)*(sin(q)+.27*sin(3*q)+.09*sin(5*q))
    elif kind=='strings':
        q=p*rng.uniform(.996,.999)+.16*sin(30*s)
        x=env(.15,2.2,.23)*sum((sin(n*q)+sin(n*p*1.003))*.52/n**1.4 for n in range(1,7))
    elif kind=='pulse':
        x=env(.009,.22,.09)*sum(sin(n*p)/n*np.exp(-n*s*4) for n in range(1,8))
    elif kind=='sky':
        q=p+.2*sin(31*s)+1.7*np.exp(-34*s)
        x=env(.019,.73,.158)*(sin(q)+.38*sin(2*q)+.18*sin(3*q)+.32*sin(q*1.006)+.24*sin(q*.5))
    elif kind=='nylon':
        x=env(.002,.29,.12)*(sin(p)+.53*sin(2.002*p)+.31*sin(3.005*p)+.12*sin(5*p)*np.exp(-s*21))
    x[-500:]*=np.linspace(1,0,500)
    place(t,x,amp,pan,.53 if kind in ('reed','sky','strings') else .24)

def drum(t,amp,snare=False):
    s=np.arange(rate//2)/rate
    if snare:
        nz=sosfilt(butter(2,[900,8100],'bandpass',fs=rate,output='sos'),rng.standard_normal(len(s)))
        x=(.55*nz+.48*np.sin(2*np.pi*185*s)*np.exp(-21*s))*np.exp(-14*s)
    else:
        x=np.sin(2*np.pi*(55*s+1.86*(1-np.exp(-38*s))))*np.exp(-10*s)
    place(t,x*(-np.expm1(-400*s)),amp,0,.25 if snare else .02)

for i,melody in enumerate(theme):
    t=i*12
    root,*upper=chords[changes[i]]
    bridge=16<=i<24
    lift=i>=24 or 8<=i<15
    if style=='Bloom':
        for j,n in enumerate(upper):
            play(t+j*.08,n,.145,(-1)**j*.52,'strings',1.19)
        voice(t,root+12,.49,-.04,'bass',.45)
        for j,k in enumerate([0,2,1,3,1,2]):
            play(t+j*2,upper[k],.31 if j%3==0 else .22,(-1)**j*.43,'nylon',.32)
        for j in [3,9]:
            voice(t+j,upper[i%3]+12,.13,.5,'harp')
        if lift:
            for j in (0,6):
                brush(t+j,.145,.22,False)
    elif style=='Ember':
        for off,vel,duration in [(0,.32,.48),(5.12,.17,.18),(8.18,.25,.36)]:
            for j,n in enumerate(upper):
                play(t+off+j*.042,n,vel,(-1)**j*.36,'keys',duration)
        for off,n,d in [(0,root,.51),(5,root+12,.23),(8,root+7,.31)]:
            voice(t+off,n,.68 if off==0 else .41,0,'bass',d)
        if not bridge or i>=20:
            drum(t,.93)
            drum(t+6.13,.54,True)
            if i%2: drum(t+8,.58)
            if i%4==2: drum(t+4.17,.48)
            for j in range(0,12,2):
                brush(t+j+.18*(j%4==2),.13 if j%4 else .081,.29,True)
    else:
        for j,n in enumerate(upper):
            voice(t,n,.177,(-1)**j*.66,'pad',1.35)
        for k in range(8):
            off=k*1.5
            n=upper[[0,1,2,3,2,1,3,1][k]]
            play(t+off,n+(12 if lift else 0),.16 if k%2 else .105,(-1)**k*.48,'pulse',.103)
            if not bridge:
                play(t+off,root+(12 if k%2 else 0),.59,0,'pulse',.149)
                if k%2: brush(t+off,.146,.32,True)
        if bridge: voice(t,root,.74,0,'bass',1.29)
        else:
            for off in (0,3,6,9):drum(t+off,.72)
            for off in (3,9):drum(t+off,.39,True)
    for j,(off,n) in enumerate(melody):
        dur=((melody[j+1][0] if j+1<len(melody) else 12)-off)*tick*.79
        vol=(.78 if j==0 else .65)*rng.uniform(.94,1.06)
        if style=='Bloom':
            play(t+off,n,vol*.69,-.12,'reed',dur)
            voice(t+off,n,.27,.19,'harp',dur)
            if lift:voice(t+off,n-12,.21,.31,'flute',dur)
        elif style=='Ember':
            play(t+off+.13*(off%4==2),n,vol,-.09,'keys',dur)
            if lift or j==0:play(t+off,n-12,.28,.14,'reed',dur)
        else:
            play(t+off,n,vol*.67,-.06,'sky',dur)
            if lift:voice(t+off,n+12,.116,.35,'bell',dur)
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
write(style+".wav",rate,np.round(master*32767).astype("int16"))
