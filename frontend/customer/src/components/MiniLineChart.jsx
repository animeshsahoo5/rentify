import React from "react";

export default function MiniLineChart(props){
  const data = props.data || [];
  const width = props.width || 420;
  const height = props.height || 140;
  const padding = 28;

  let min = data.length ? data[0] : 0;
  let max = data.length ? data[0] : 1;
  let i = 0;
  while(i < data.length){
    if(data[i] < min){ min = data[i]; }
    if(data[i] > max){ max = data[i]; }
    i = i + 1;
  }
  if(max === min){ max = min + 1; }

  function xPos(idx){
    const innerW = width - padding * 2;
    const step = innerW / Math.max(1, data.length - 1);
    return padding + step * idx;
  }
  function yPos(val){
    const innerH = height - padding * 2;
    const ratio = (val - min) / (max - min);
    return height - padding - ratio * innerH;
  }

  let path = "";
  i = 0;
  while(i < data.length){
    const x = xPos(i);
    const y = yPos(data[i]);
    if(i === 0){
      path = "M " + x + " " + y;
    } else {
      path = path + " L " + x + " " + y;
    }
    i = i + 1;
  }

  return (
    <svg width={width} height={height} className="w-full">
      <defs>
        <linearGradient id="gradLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="gradFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(99,102,241,0.30)" />
          <stop offset="100%" stopColor="rgba(236,72,153,0.00)" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={width} height={height} fill="transparent" />
      <path d={path} fill="none" stroke="url(#gradLine)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <polyline
        points={ (function(){
          let s = "";
          let j = 0;
          while(j < data.length){
            const x = xPos(j);
            const y = yPos(data[j]);
            s = s + x + "," + y + " ";
            j = j + 1;
          }
          return s.trim();
        })() }
        fill="url(#gradFill)"
        stroke="none"
      />
    </svg>
  )
}
