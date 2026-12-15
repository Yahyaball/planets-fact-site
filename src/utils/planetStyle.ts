import planetData from '@/data/data.json'

type PlanetData = (typeof planetData)[number]

interface Styling {
  color: string
  underline: string
  size: string
}

export const planetStyle: Record<PlanetData['name'], Styling> = {
  Mercury: {
    color: 'bg-sky-400',
    underline: 'after:bg-sky-400',
    size: 'w-[clamp(6.938rem,2.584rem+18.575vw,11.5rem)] lg:w-[clamp(12.875rem,-0.048rem+20.192vw,18.125rem)]',
  },
  Venus: {
    color: 'bg-amber-400',
    underline: 'after:bg-amber-400',
    size: 'w-[clamp(9.625rem,3.721rem+25.191vw,15.813rem)] lg:w-[clamp(19.75rem,6.827rem+20.192vw,25rem)]',
  },
  Earth: {
    color: 'bg-purple-600',
    underline: 'after:bg-purple-600',
    size: 'w-[clamp(10.813rem,4.133rem+28.499vw,17.813rem)] lg:w-[clamp(22.875rem,9.952rem+20.192vw,28.125rem)]',
  },
  Mars: {
    color: 'bg-orange-600',
    underline: 'after:bg-orange-600',
    size: 'w-[clamp(8.063rem,3.053rem+21.374vw,13.313rem)] lg:w-[clamp(15.75rem,-1.788rem+27.404vw,22.875rem)]',
  },
  Jupiter: {
    color: 'bg-red-500',
    underline: 'after:bg-red-500',
    size: 'w-[clamp(14rem,5.353rem+36.896vw,23.063rem)] lg:w-[clamp(31.125rem,18.202rem+20.192vw,36.375rem)]',
  },
  Saturn: {
    color: 'bg-bronze-700',
    underline: 'after:bg-bronze-700',
    size: 'w-[clamp(16rem,6.1rem+42.239vw,26.375rem)] lg:w-[clamp(36.375rem,23.452rem+20.192vw,41.625rem)]',
  },
  Uranus: {
    color: 'bg-teal-400',
    underline: 'after:bg-teal-400',
    size: 'w-[clamp(11rem,4.201rem+29.008vw,18.125rem)] lg:w-[clamp(23.375rem,10.452rem+20.192vw,28.625rem)]',
  },
  Neptune: {
    color: 'bg-blue-600',
    underline: 'after:bg-blue-600',
    size: 'w-[clamp(10.813rem,4.133rem+28.499vw,17.813rem)] lg:w-[clamp(22.875rem,9.952rem+20.192vw,28.125rem)]',
  },
}
