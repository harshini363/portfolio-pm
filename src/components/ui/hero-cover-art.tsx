import type { SVGProps } from 'react';

// Cover illustrations adapted from the user-supplied Elias editorial hero.
export const AuthorCoverPath = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
      <rect width='100' height='139' fill='#e4e8da' />
      <circle cx='84' cy='30' r='7' fill='#f9f9ed' />
      <path
        d='M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18'
        fill='none'
        stroke='#7b927d'
        strokeWidth='8'
        strokeLinecap='round'
      />
      <g fill='#f9f9ed'>
        <circle cx='79' cy='128' r='1.6' />
        <circle cx='65' cy='116' r='1.6' />
        <circle cx='73' cy='100' r='1.6' />
        <circle cx='60' cy='88' r='1.6' />
        <circle cx='42' cy='82' r='1.6' />
      </g>
    </svg>
  )
}

export const AuthorCoverSunrise = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 100 139' preserveAspectRatio='xMidYMid slice' aria-hidden {...props}>
      <rect width='100' height='139' fill='#d9edf3' />
      <circle cx='50' cy='96' r='38' fill='#eaf6f8' />
      <path d='M20 96a30 30 0 0 1 60 0Z' fill='#32a8d5' />
      <rect y='96' width='100' height='43' fill='#bad9e7' />
      <rect x='14' y='104' width='72' height='2.4' rx='1.2' fill='#226db0' />
      <rect x='24' y='112' width='52' height='2.4' rx='1.2' fill='#226db0' />
      <rect x='34' y='120' width='32' height='2.4' rx='1.2' fill='#226db0' />
    </svg>
  )
}

