// Original drawing: two family members walking towards each other. Progress runs from 0 to 1.
const CSS = `
.sc-move{transition:transform .9s cubic-bezier(.34,1.3,.64,1)}
.sc-bob{animation:sc-bob 1.6s ease-in-out infinite}
.sc-jump{animation:sc-jump .8s ease-in-out infinite alternate}
.sc-heart{animation:sc-float 2.4s ease-in infinite;opacity:0}
.sc-cloud{animation:sc-drift 18s linear infinite alternate}
@keyframes sc-bob{50%{transform:translateY(-3px)}}
@keyframes sc-jump{to{transform:translateY(-10px)}}
@keyframes sc-float{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}
@keyframes sc-drift{to{transform:translateX(60px)}}
@media (prefers-reduced-motion:reduce){.sc-move{transition:none}.sc-bob,.sc-jump,.sc-cloud{animation:none}.sc-heart{animation:none;opacity:1}}
`;

function Person({ body, hair, wave }: { body: string; hair: string; wave: 1 | -1 }) {
  return (
    <g>
      <path d="M-18 62 Q-18 18 0 18 Q18 18 18 62 Z" fill={body} />
      <path d="M-7 60 V78 M7 60 V78" stroke="#374151" strokeWidth="6" strokeLinecap="round" />
      <path d={`M${12 * wave} 32 q${14 * wave} 2 ${18 * wave} -14`} stroke={body} strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle r="15" fill="#f1c7a3" />
      <path d="M-15 -2 Q-14 -19 0 -17 Q15 -18 15 -1 Q6 -10 -15 -2Z" fill={hair} />
      <circle cx="-5" cy="1" r="1.8" fill="#1f2937" />
      <circle cx="5" cy="1" r="1.8" fill="#1f2937" />
      <path d="M-5 7 Q0 11 5 7" stroke="#1f2937" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Scene({ progress, celebrate }: { progress: number; celebrate?: boolean }) {
  const gap = celebrate ? 22 : 150 - Math.min(Math.max(progress, 0), 1) * 112;
  return (
    <svg viewBox="0 0 400 180" className="w-full rounded-2xl" role="img" aria-label={celebrate ? "The family is together" : "Two family members moving closer"}>
      <style>{CSS}</style>
      <rect width="400" height="180" fill="#dbeafe" />
      <circle cx="340" cy="38" r="18" fill="#fcd34d" />
      <g className="sc-cloud" fill="#fff"><ellipse cx="80" cy="36" rx="30" ry="11" /><ellipse cx="100" cy="30" rx="20" ry="12" /></g>
      <path d="M0 150 Q100 118 200 146 T400 136 V180 H0Z" fill="#86efac" />
      <path d="M0 160 H400 V180 H0Z" fill="#4ade80" />
      <g className="sc-move" style={{ transform: `translate(${200 - gap}px, 84px)` }}>
        <g className={celebrate ? "sc-jump" : "sc-bob"}><Person body="#2563eb" hair="#1f2937" wave={1} /></g>
      </g>
      <g className="sc-move" style={{ transform: `translate(${200 + gap}px, 84px)` }}>
        <g className={celebrate ? "sc-jump" : "sc-bob"} style={{ animationDelay: ".3s" }}><Person body="#db2777" hair="#7c2d12" wave={-1} /></g>
      </g>
      {(celebrate ? [150, 185, 215, 250, 200] : progress >= 0.5 ? [200] : []).map((x, i) => (
        <g key={x} transform={`translate(${x} 78)`}>
          <path className="sc-heart" style={{ animationDelay: `${i * 0.45}s` }} d="M0 6 C-14 -4 -6 -14 0 -6 C6 -14 14 -4 0 6Z" fill="#e11d48" />
        </g>
      ))}
    </svg>
  );
}
