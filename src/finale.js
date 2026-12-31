export const KEYS=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
const NOTE={C:0,Db:1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,Ab:8,A:9,Bb:10,B:11};
const NAMES=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
const STYLES={
 warm:{label:"溫暖回家",degrees:[[9,"vi","m"],[5,"IV",""],[7,"V",""],[0,"I",""]],tip:"vi 先抱一下，IV 推開門，V 倒數，I 回家。"},
 bright:{label:"閃亮迎新",degrees:[[5,"IV",""],[7,"V",""],[4,"iii","m"],[0,"I",""]],tip:"IV-V 先亮起來，iii 墊一下，最後穩穩落 I。"},
 lazy:{label:"慵懶跨年",degrees:[[2,"ii","m7"],[7,"V","7"],[0,"I","maj7"]],tip:"ii7-V7-Imaj7 三顆爵士收尾，最後落主和弦。"}
};
export function finale(key="C",style="warm"){
 if(!(key in NOTE)) throw new Error("unknown key: "+key);
 if(!STYLES[style]) throw new Error("unknown style: "+style);
 const root=NOTE[key];
 const chords=STYLES[style].degrees.map(([semi,roman,suffix])=>{
   const name=NAMES[(root+semi)%12]+suffix;
   const third=suffix.startsWith("m")&&!suffix.startsWith("maj")?3:4;
   const notes=[0,third,7].map(i=>NAMES[(root+semi+i)%12]);
   if(suffix.includes("7")) notes.push(NAMES[(root+semi+(suffix==="7"?10:11))%12]);
   return {name,roman,notes};
 });
 return {key,style,label:STYLES[style].label,chords,tip:STYLES[style].tip,
  copyText:`${key} 調 ${STYLES[style].label}：${chords.map(c=>c.name).join(" → ")}`};
}
export function summaryText(key,style){const f=finale(key,style);return `${f.copyText}\n${f.tip}`;}
