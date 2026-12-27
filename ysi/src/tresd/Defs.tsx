import React from 'react';
/** Volumen para los objetos dibujados: luz arriba a la izquierda, sombra morada abajo a la derecha. */
export const Defs3D: React.FC = () => <defs>
  <radialGradient id="sombraPiso"><stop offset="0" stopColor="#1b0d42" stopOpacity={0.62} /><stop offset=".55" stopColor="#1b0d42" stopOpacity={0.36} /><stop offset="1" stopColor="#1b0d42" stopOpacity={0} /></radialGradient>
  <filter id="vol" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="a" /><feOffset in="a" dx="-11" dy="-13" result="b" /><feComposite in="SourceAlpha" in2="b" operator="out" result="s0" /><feGaussianBlur in="s0" stdDeviation="5" result="s1" /><feFlood floodColor="#2a1160" floodOpacity="0.62" /><feComposite in2="s1" operator="in" /><feComposite in2="SourceAlpha" operator="in" result="som" />
    <feOffset in="a" dx="10" dy="12" result="c" /><feComposite in="SourceAlpha" in2="c" operator="out" result="l0" /><feGaussianBlur in="l0" stdDeviation="4" result="l1" /><feFlood floodColor="#fff6d8" floodOpacity="0.6" /><feComposite in2="l1" operator="in" /><feComposite in2="SourceAlpha" operator="in" result="luz" />
    <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="som" /><feMergeNode in="luz" /></feMerge>
  </filter></defs>;
