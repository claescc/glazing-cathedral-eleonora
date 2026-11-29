import symbols from './material-symbols.json';

export type IconName = keyof typeof symbols;
export type IconProps = {name: IconName};

/** Decorative Material Symbol. The containing control supplies its accessible name. */
export function Icon({name}: IconProps) {
  return <span className="material-symbols-rounded cnx-icon-svg shrink-0" aria-hidden="true" data-ui-component="icon" data-icon={name}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" width="24" height="24" focusable="false">
      {symbols[name].map((d, i) => <path key={i} d={d}/>)}
    </svg>
  </span>;
}
