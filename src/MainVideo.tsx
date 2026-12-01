import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const palette = {night:"#101b2d", sky:"#182e48", glow:"#f7b75e", green:"#6b9b78", ink:"#101522"};

const Character: React.FC<{x:number; y:number; scale?:number; wave?:number}> = ({x,y,scale=1,wave=0}) => {
  const frame=useCurrentFrame();
  const stride=Math.sin(frame*0.22)*10;
  return <svg style={{position:"absolute",left:x,top:y,width:150*scale,height:260*scale,overflow:"visible"}} viewBox="0 0 150 260">
    <circle cx="76" cy="39" r="27" fill="#f2c9a5" stroke={palette.ink} strokeWidth="7"/>
    <path d="M50 34 Q53 2 83 12 Q105 16 102 43 Q86 25 67 27Z" fill="#252b36"/>
    <path d="M76 68 L76 164" stroke="#f2c9a5" strokeWidth="20" strokeLinecap="round"/>
    <path d={`M76 92 L${35+wave*8} ${135+stride*.25}`} stroke="#f2c9a5" strokeWidth="16" strokeLinecap="round"/>
    <path d={`M78 92 L${118-wave*8} ${125-stride*.25}`} stroke="#f2c9a5" strokeWidth="16" strokeLinecap="round"/>
    <path d={`M76 162 L${47+stride} 226`} stroke="#e9edf0" strokeWidth="18" strokeLinecap="round"/>
    <path d={`M78 162 L${105-stride} 226`} stroke="#e9edf0" strokeWidth="18" strokeLinecap="round"/>
    <path d={`M46 230 L${24+stride} 235 M104 230 L${126-stride} 235`} stroke="#202938" strokeWidth="13" strokeLinecap="round"/>
  </svg>;
};

const Building: React.FC<{left:number; width:number; height:number; color:string; delay:number}> = ({left,width,height,color,delay}) => (
  <div style={{position:"absolute",left, bottom:250, width, height, background:color, transform:"skewY(-3deg)", boxShadow:"18px 12px 0 #0b1422"}}>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13,padding:15}}>
      {Array.from({length:Math.max(3,Math.floor(height/48)*3)}).map((_,i)=><div key={i} style={{height:20,background:i%4===0?"#f6c77a":"#49647a",opacity:.75}} />)}
    </div>
    <div style={{position:"absolute",right:-28,top:12,width:28,height:"100%",background:"#0d1a2a",transform:"skewY(18deg)"}}/>
  </div>
);

const City: React.FC = () => <AbsoluteFill style={{background:"linear-gradient(180deg,#14253d 0%,#49637a 58%,#e5a96d 100%)",perspective:1000,overflow:"hidden"}}>
  <div style={{position:"absolute",left:1250,top:110,width:190,height:190,borderRadius:"50%",background:"#ffd28b",filter:"blur(3px)",boxShadow:"0 0 100px #ffbd70"}}/>
  {[0,1,2,3,4,5,6,7].map((n)=><Building key={n} left={n*270-60} width={190+(n%3)*35} height={300+(n%4)*95} color={["#263b51","#30485d","#1c3046","#395267"][n%4]} delay={n}/>)}
  <div style={{position:"absolute",bottom:0,width:"100%",height:270,background:"linear-gradient(165deg,#263a4a,#111c2a)",clipPath:"polygon(0 15%,100% 0,100% 100%,0 100%)"}}/>
  <div style={{position:"absolute",bottom:0,left:"48%",width:18,height:260,background:"#f6c77a",opacity:.7,transform:"skewX(-18deg)"}}/>
</AbsoluteFill>;

const Portal: React.FC<{progress:number}> = ({progress}) => <div style={{position:"absolute",left:"58%",top:"22%",width:260,height:560,border:"14px solid #f5c67d",borderRadius:"150px 150px 0 0",background:"radial-gradient(ellipse at center,#a7e8db 0%,#397f83 45%,#162a3c 78%)",boxShadow:"0 0 35px #ffca7a, inset 0 0 50px #d6fff0",transform:`scale(${.82+progress*.22})`,opacity:progress}}>
    <div style={{position:"absolute",inset:25,borderRadius:"130px 130px 0 0",background:"linear-gradient(180deg,rgba(214,255,239,.55),rgba(70,163,151,.1))"}}/>
  </div>;

const Fantasy: React.FC = () => <AbsoluteFill style={{background:"linear-gradient(180deg,#132e45,#3c8c85 60%,#c0d9a1)",overflow:"hidden"}}>
  <div style={{position:"absolute",top:120,left:120,width:280,height:280,borderRadius:"50%",background:"#fff1bd",boxShadow:"0 0 100px #fff1bd"}}/>
  {Array.from({length:9}).map((_,i)=><div key={i} style={{position:"absolute",bottom:190,left:i*250-100,width:240,height:480+(i%3)*90,background:["#1b5960","#286b69","#347e75"][i%3],clipPath:"polygon(50% 0,100% 100%,0 100%)",filter:"drop-shadow(18px 20px 0 rgba(12,44,52,.25))"}}/>)}
  <div style={{position:"absolute",bottom:0,width:"100%",height:240,background:"linear-gradient(180deg,#5b9d79,#173d47)",clipPath:"polygon(0 28%,20% 0,44% 26%,68% 3%,100% 25%,100% 100%,0 100%)"}}/>
  {Array.from({length:18}).map((_,i)=><div key={i} style={{position:"absolute",bottom:120+(i%3)*35,left:i*120,width:7,height:150,background:"#173f3b",borderRadius:8,transform:"rotate(-12deg)"}}/>)}
</AbsoluteFill>;

export const MainVideo: React.FC = () => {
  const frame=useCurrentFrame();
  const {durationInFrames}=useVideoConfig();
  const fadeIn=interpolate(frame,[0,30],[0,1],{extrapolateRight:"clamp"});
  const portalProgress=interpolate(frame,[560,760],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const worldProgress=interpolate(frame,[850,1050],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const endFade=interpolate(frame,[1710,1799],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const titleOpacity=interpolate(frame,[1450,1510,1710],[0,1,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const cityShift=interpolate(frame,[0,600],[0,-420],{extrapolateRight:"clamp"});
  const subtitle=frame<300?"SOMETIMES, THE WORLD IS BIGGER THAN WE IMAGINE.":frame<600?"ONE SMALL STEP CAN CHANGE EVERYTHING.":frame<900?"AND EVERY DOOR HIDES A POSSIBILITY.":frame<1200?"COURAGE IS THE FIRST STEP INTO THE UNKNOWN.":"THE NEXT CHAPTER STARTS WITH YOU.";
  return <AbsoluteFill style={{background:palette.night,color:"white",fontFamily:"Arial, sans-serif",opacity:fadeIn*endFade,overflow:"hidden"}}>
    <AbsoluteFill style={{transform:`translateX(${cityShift}px)`,opacity:1-worldProgress*.15}}><City/></AbsoluteFill>
    <AbsoluteFill style={{opacity:portalProgress}}><Portal progress={portalProgress}/></AbsoluteFill>
    <AbsoluteFill style={{opacity:worldProgress}}><Fantasy/></AbsoluteFill>
    <Character x={frame<650?420+frame*.55:760} y={610} scale={1.05} wave={frame>650?1:0}/>
    <div style={{position:"absolute",left:100,bottom:90,fontSize:25,letterSpacing:5,fontWeight:700,color:"#f7d9a4",opacity:interpolate(frame,[0,40],[0,1],{extrapolateRight:"clamp"})}}>A JOURNEY BEYOND THE ORDINARY</div>
    <div style={{position:"absolute",left:100,right:100,bottom:150,textAlign:"center",fontSize:34,fontWeight:700,letterSpacing:3,textShadow:"0 3px 15px #07101a",opacity:frame<1450?1:0}}>{subtitle}</div>
    <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",background:"rgba(5,12,22,.18)",opacity:titleOpacity}}>
      <div style={{fontSize:30,letterSpacing:12,color:"#f6ce91",marginBottom:25}}>YOUR STORY</div>
      <div style={{fontSize:100,fontWeight:900,letterSpacing:5,textShadow:"0 8px 30px #07101a"}}>BEGINS NOW</div>
      <div style={{fontSize:26,letterSpacing:7,marginTop:30,color:"#d7e6e5"}}>KEEP MOVING FORWARD</div>
    </div>
    <div style={{position:"absolute",top:50,right:65,fontSize:18,letterSpacing:4,opacity:.65}}>AI VIDEO STUDIO / 001</div>
    <div style={{position:"absolute",bottom:35,left:65,right:65,height:4,background:"rgba(255,255,255,.2)"}}>
      <div style={{height:"100%",width:`${frame/durationInFrames*100}%`,background:"#f6c77a"}}/>
    </div>
  </AbsoluteFill>;
};
