import React from "react";

export default function MiniBarChart(props){
  const series = props.series || [];
  const width = props.width || 420;
  const height = props.height || 140;
  const padding = 28;

  let max = 1;
  let i = 0;
  while(i < series.length){
    if(series[i].value > max){ max = series[i].value; }
    i = i + 1;
  }
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const barW = series.length ? innerW / series.length - 10 : 20;

  function barX(idx){
    return padding + idx * (barW + 10);
  }
  function barH(val){
    const ratio = val / max;
    return ratio * innerH;
  }

  return (
    <svg width={width} height={height} className="w-full">
      <defs>
        <linearGradient id="gradBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A5B4FC"/>
          <stop offset="100%" stopColor="#EC4899"/>
        </linearGradient>
      </defs>
      {
        series.map(function(item, idx){
          const h = barH(item.value);
          const x = barX(idx);
          const y = height - padding - h;
          return (
            <g key={idx}>
              <rect x={x} y={y} width={barW} height={h} fill="url(#gradBar)" rx="8" />
            </g>
          )
        })
      }
    </svg>
  )
}
