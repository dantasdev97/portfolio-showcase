import os
import sys,json;S=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,S+'py')
import sherpa_onnx as so,numpy as np,wave
D=S+'voz/vits-piper-pt_PT-tugao-medium/'
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=D+'pt_PT-tugao-medium.onnx',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',noise_scale=.5,noise_scale_w=.6,length_scale=1.0),num_threads=4)))
L=['Trabalhou o mês inteiro.','Atendeu clientes.','Fechou a porta.','Respondeu a mensagens,','mesmo depois de fechar.','Agora, é a vez do seu site','trabalhar.','Aparece quando procuram.','Marca em três toques.','Vende, e recebe pedidos.','De dia.','De noite.','Ao fim de semana.','A receber.','A marcar.','A vender.','A responder.','Vinte e quatro horas.','Aberto quando a porta fecha.','Trabalhos reais.','Negócios reais.','Enquanto cuida do seu negócio,','o seu site cuida dos clientes.','Envie-me mensagem: saite.']
o=[]
for i,x in enumerate(L):
    a=t.generate(x,sid=0,speed=1.28 if 13<=i<=16 else 1.08);w=np.array(a.samples);e=np.abs(w)>.012;k=np.flatnonzero(e);w=w[max(0,k[0]-400):k[-1]+1400]
    with wave.open(S+f'voz/{i:02d}.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(a.sample_rate);f.writeframes((w/np.abs(w).max()*.85*32767).astype('<i2').tobytes())
    o.append([x,round(len(w)/a.sample_rate,2)])
json.dump(o,open(S+'voz/tempos.json','w'),ensure_ascii=False)
for i,(x,d) in enumerate(o):print(i,d,x)
print(sum(d for _,d in o))
