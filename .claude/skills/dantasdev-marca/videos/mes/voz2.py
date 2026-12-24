# escolhe, para cada frase, a leitura mais fácil de entender dentro do tempo que tem
import os
import sys,json,difflib,unicodedata,re;S=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,S+'py')
import sherpa_onnx as so,numpy as np,wave;P=int(sys.argv[1])
D=S+'voz/vits-piper-pt_PT-tugao-medium/';W=S+'ouve/sherpa-onnx-whisper-base/base-'
r=so.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='pt',num_threads=1)
L=[x for x,_ in json.load(open(S+'voz/tempos.json'))];Q=[2,78,126,173,212,259,315,349,423,499,570,592,615,645,660,675,690,722,765,813,852,902,945,997,1050]
n=lambda s:re.sub('[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
T=[so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=D+'pt_PT-tugao-medium.onnx',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',noise_scale=a,noise_scale_w=b),num_threads=1))) for a,b in((.35,.3),(.6,.7))]
for i,x in enumerate(L):
    if i%3!=P:continue
    mx=(Q[i+1]-Q[i])/30+.05;best=None;alvo=n(x.replace('saite','site'))
    for sp in(.96,1.04,1.14,1.28):
        for t in T:
            a=t.generate(x,sid=0,speed=sp);w=np.array(a.samples);k=np.flatnonzero(np.abs(w)>.012);w=w[max(0,k[0]-300):k[-1]+900];d=len(w)/a.sample_rate
            if d>mx and not(sp==1.28 and best is None):continue
            m=np.interp(np.arange(0,len(w),a.sample_rate/16000),np.arange(len(w)),w).astype('f4');s=r.create_stream();s.accept_waveform(16000,np.concatenate([np.zeros(3000,'f4'),m,np.zeros(6000,'f4')]));r.decode_stream(s);q=difflib.SequenceMatcher(None,alvo,n(s.result.text).strip()).ratio()-.05*(sp>1.1)
            if best is None or q>best[0]+.01:best=(q,sp,d,s.result.text,w,a.sample_rate)
    q,sp,d,tx,w,sr=best
    with wave.open(S+f'voz/{i:02d}.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((w/np.abs(w).max()*.85*32767).astype('<i2').tobytes())
    json.dump([x,round(d,2)],open(S+f'voz/t{i:02d}.json','w'),ensure_ascii=False);print(i,round(q,2),sp,round(d,2),x,'=>',tx,flush=True)
