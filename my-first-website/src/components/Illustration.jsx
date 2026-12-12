const scenes = {
  repair: { label: 'Motor repair', backdrop: '#f5f2ee', machine: 'motor' },
  rewinding: { label: 'Motor rewinding', backdrop: '#f7f3ef', machine: 'coil' },
  pump: { label: 'Water pump repair', backdrop: '#eff3f2', machine: 'pump' },
  servicing: { label: 'Motor servicing', backdrop: '#f3f2ef', machine: 'motor' },
  inspection: { label: 'Motor inspection', backdrop: '#f5f1ed', machine: 'motor' },
}

function Machine({ type }) {
  if (type === 'pump') return <g>
    <path d="M263 315h174v38H263z" fill="#292929" /><path d="M284 290h133v42H284z" fill="#d5d4d0" stroke="#292929" strokeWidth="5" />
    <path d="M307 249h87v47h-87z" fill="#c9202e" stroke="#292929" strokeWidth="5" /><path d="M326 249v-24h48v24M350 224v-20h60v20" fill="none" stroke="#292929" strokeWidth="7" strokeLinejoin="round" />
    <circle cx="350" cy="272" r="14" fill="#f5f2ee" stroke="#292929" strokeWidth="5" /><path d="M350 258v28m-14-14h28" stroke="#c9202e" strokeWidth="4" />
    <path d="M417 268h27v34h-27" fill="#aaa9a4" stroke="#292929" strokeWidth="5" /><path d="M293 354v16m112-16v16" stroke="#292929" strokeWidth="8" strokeLinecap="round" />
  </g>
  if (type === 'coil') return <g>
    <path d="M260 281h190v62H260z" fill="#c9202e" stroke="#292929" strokeWidth="5" /><path d="M278 281v62m22-62v62m22-62v62m22-62v62m22-62v62m22-62v62m22-62v62m22-62v62" stroke="#292929" strokeWidth="4" />
    <path d="M284 258h142v26H284z" fill="#d7d4cf" stroke="#292929" strokeWidth="5" /><path d="M281 343v19m147-19v19" stroke="#292929" strokeWidth="8" strokeLinecap="round" />
  </g>
  return <g>
    <path d="M260 287h183v62H260z" fill="#c9202e" stroke="#292929" strokeWidth="5" /><path d="M280 287v62m18-62v62m18-62v62m18-62v62m18-62v62m18-62v62m18-62v62m18-62v62" stroke="#292929" strokeWidth="4" />
    <path d="M245 299h20v38h-20m198-38h18v38h-18" fill="#d5d4d0" stroke="#292929" strokeWidth="5" /><path d="M292 271h120v18H292z" fill="#aeadab" stroke="#292929" strokeWidth="5" />
    <circle cx="350" cy="318" r="22" fill="#f5f2ee" stroke="#292929" strokeWidth="5" /><circle cx="350" cy="318" r="7" fill="#c9202e" /><path d="M282 349v15m140-15v15" stroke="#292929" strokeWidth="8" strokeLinecap="round" />
  </g>
}

function Illustration({ type = 'repair', label, className = '' }) {
  const scene = scenes[type] || scenes.repair
  return <svg className={`repair-illustration ${className}`} viewBox="0 0 640 440" role="img" aria-label={label || `Vector illustration: ${scene.label}`} xmlns="http://www.w3.org/2000/svg">
    <rect width="640" height="440" rx="8" fill={scene.backdrop} />
    <path d="M34 367h572" stroke="#d5d1cc" strokeWidth="2" /><path d="M45 79h112m327 0h110M80 105v28m482-28v28" stroke="#dedad5" strokeWidth="2" />
    <circle cx="531" cy="140" r="51" fill="#ebe7e1" /><circle cx="531" cy="140" r="34" fill="none" stroke="#d5d0ca" strokeWidth="2" />
    <path d="M55 349h91m409 0h35" stroke="#c9202e" strokeWidth="4" />
    <Machine type={scene.machine} />
    <g>
      <path d="M165 178c-3-32 19-55 51-55 33 0 53 24 49 56l-4 28h-91z" fill="#292929" />
      <path d="M180 190c1-26 13-43 34-43 24 0 34 19 33 44l-5 23h-58z" fill="#bf805a" />
      <path d="M173 177c7-31 31-48 61-33 10 5 18 15 20 29l-18-4-10-12-17 10-28 4z" fill="#c9202e" stroke="#292929" strokeWidth="5" strokeLinejoin="round" />
      <path d="M216 181h5m21 0h5" stroke="#292929" strokeWidth="4" strokeLinecap="round" /><path d="M225 193q8 6 15 0" fill="none" stroke="#292929" strokeWidth="3" strokeLinecap="round" />
      <path d="M177 215c-18 8-31 24-37 47l-10 45 45 11 15-54 14 42h71l-4-58c-2-26-17-40-39-45-14 16-37 19-55 12Z" fill="#292929" />
      <path d="m190 225 31 16 26-18-8 38-25 16-25-16z" fill="#c9202e" />
      <path d="m152 258 39 15 36 22-13 18-44-17-41-12z" fill="#bf805a" stroke="#292929" strokeWidth="4" strokeLinejoin="round" />
      <path d="m239 264 21 5 29 20-11 17-34-18-17-7z" fill="#bf805a" stroke="#292929" strokeWidth="4" strokeLinejoin="round" />
      <path d="m174 312-6 37h40l9-35m39 1 9 34h40l-13-37" fill="#383838" />
      <path d="M166 347h48v11h-53zm91 0h50v11h-48z" fill="#c9202e" stroke="#292929" strokeWidth="4" strokeLinejoin="round" />
      <path d="m277 286 12 10-8 12-14-8" fill="none" stroke="#292929" strokeWidth="5" strokeLinecap="round" />
    </g>
    <path d="M78 308h43v41H78z" fill="#dedbd6" stroke="#292929" strokeWidth="4" /><path d="M85 298h29v11H85z" fill="#c9202e" stroke="#292929" strokeWidth="4" />
    <path d="M94 322h12m-6-6v13" stroke="#292929" strokeWidth="3" strokeLinecap="round" /><circle cx="487" cy="272" r="4" fill="#c9202e" /><circle cx="505" cy="290" r="3" fill="#c9202e" /><path d="M468 190h34" stroke="#c9202e" strokeWidth="3" strokeLinecap="round" />
  </svg>
}

export default Illustration
