export function CustomAvatar({ avatar }) {
  const { skin, hair, hairStyle, eyes, mood } = avatar;
  const sad = ['Sad', 'Worried'].includes(mood);
  const sleepy = ['Sleepy', 'Tired'].includes(mood);
  return (
    <svg className="custom-avatar-image" viewBox="0 0 200 200" aria-hidden="true">
      {hairStyle === 'long' && <path d="M43 110V79C43 7 157 7 157 79V165H43Z" fill={hair} />}
      <path d="M23 205V183C23 141 177 141 177 183V205" fill="#62BCAF" />
      <path d="M84 134V157Q100 174 116 157V134" fill={skin} />
      <g fill={skin}><ellipse cx="49" cy="98" rx="11" ry="16" /><ellipse cx="151" cy="98" rx="11" ry="16" /><path d="M49 77C49 15 151 15 151 77V107C151 166 49 166 49 107Z" /></g>
      {hairStyle === 'short' && <path d="M47 88C30 20 91 14 116 27C153 23 166 59 152 88L140 63Q103 77 82 55L60 72L55 93Z" fill={hair} />}
      {hairStyle === 'long' && <path d="M46 91C36 14 155 12 155 87L141 76Q113 63 108 44Q93 73 58 77L54 100Z" fill={hair} />}
      {hairStyle === 'curly' && <g fill={hair}>{[[49,65],[59,44],[81,32],[104,30],[128,36],[146,53],[150,73]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="20" />)}</g>}
      <g stroke="#533D35" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M65 84Q75 79 84 84M116 84Q126 79 135 84" /></g>
      {sleepy ? <path d="M66 98Q76 105 85 98M115 98Q125 105 134 98" fill="none" stroke="#533D35" strokeWidth="3" strokeLinecap="round" /> : <g>
        <ellipse cx="76" cy="99" rx="10" ry="12" fill="white" /><ellipse cx="124" cy="99" rx="10" ry="12" fill="white" />
        {[76,124].map((cx) => <g key={cx}><ellipse cx={cx} cy="100" rx="6.5" ry="8" fill={eyes} /><ellipse cx={cx} cy="101" rx="3" ry="4.5" fill="#25232A" /><circle cx={cx - 2} cy="97" r="2" fill="white" /></g>)}</g>}
      <path d="M97 106L94 115H102" fill="none" stroke="#533D35" strokeOpacity=".3" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="65" cy="117" rx="10" ry="5" fill="#E68C82" opacity=".35" /><ellipse cx="135" cy="117" rx="10" ry="5" fill="#E68C82" opacity=".35" />
      <path d={sad ? 'M86 133Q100 120 114 133' : 'M85 126Q100 142 115 126'} fill="none" stroke="#704239" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
