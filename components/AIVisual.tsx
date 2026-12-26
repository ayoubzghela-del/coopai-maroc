"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, MessageCircle, Network, Sparkles, Workflow, Zap } from "lucide-react";

export default function AIVisual(){
 const reduce=useReducedMotion();
 const nodes=[{Icon:Bot,cls:"ai-node node-one",label:"AI AGENTS"},{Icon:MessageCircle,cls:"ai-node node-two",label:"MESSAGING"},{Icon:Workflow,cls:"ai-node node-three",label:"AUTOMATION"},{Icon:Zap,cls:"ai-node node-four",label:"SMART FLOW"}];
 return <div className="ai-visual relative mx-auto" aria-label="Animated three-dimensional AI network illustration">
  <div className="ai-visual-grid"/><motion.div className="ai-halo" animate={reduce?{}:{scale:[.94,1.05,.94],opacity:[.45,.8,.45]}} transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}/>
  <div className="ai-ring ai-ring-outer"><span className="ring-dot"/></div><div className="ai-ring ai-ring-middle"/><div className="ai-ring ai-ring-inner"/>
  <motion.div className="ai-core-wrap" animate={reduce?{}:{y:[0,-10,0],rotateY:[-9,9,-9],rotateX:[5,-5,5]}} transition={{duration:8,repeat:Infinity,ease:"easeInOut"}}>
   <div className="ai-core"><div className="ai-core-shine"/><div className="ai-core-symbol"><Network size={46} strokeWidth={1.35}/></div><span className="ai-core-caption">COOP<span>AI</span></span></div>
  </motion.div>
  {nodes.map(({Icon,cls,label},i)=><motion.div key={label} className={cls} animate={reduce?{}:{y:[0,i%2?9:-9,0],rotateZ:[0,i%2?3:-3,0]}} transition={{duration:4+i*.7,repeat:Infinity,ease:"easeInOut",delay:i*.25}}><Icon size={20}/><span>{label}</span></motion.div>)}
  <motion.div className="ai-spark spark-a" animate={reduce?{}:{scale:[.7,1.3,.7],opacity:[.3,1,.3]}} transition={{duration:2.8,repeat:Infinity}}><Sparkles size={16}/></motion.div>
  <motion.div className="ai-spark spark-b" animate={reduce?{}:{scale:[1,.65,1],opacity:[.8,.25,.8]}} transition={{duration:3.5,repeat:Infinity}}><Sparkles size={12}/></motion.div>
  <div className="ai-visual-caption"><span className="ai-live-dot"/> INTELLIGENT SYSTEMS · CONNECTED</div>
 </div>;
}
