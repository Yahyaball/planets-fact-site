import planetData from '@/data/data.json'

type PlanetData = (typeof planetData)[number]

interface Styling {
  color: string
  size: string
}

export const planetStyle: Record<PlanetData['name'], Styling> = {
  Mercury: {
    color: 'bg-sky-400',
    size: 'w-[clamp(6.938rem,2.584rem+18.575vw,11.5rem)]',
  },
  Venus: {
    color: 'bg-amber-400',
    size: 'w-[clamp(9.625rem,3.721rem+25.191vw,15.813rem)]',
  },
  Earth: {
    color: 'bg-purple-600',
    size: 'w-[clamp(10.813rem,4.133rem+28.499vw,17.813rem)]',
  },
  Mars: {
    color: 'bg-orange-600',
    size: 'w-[clamp(8.063rem,3.053rem+21.374vw,13.313rem)]',
  },
  Jupiter: {
    color: 'bg-red-500',
    size: 'w-[clamp(14rem,5.353rem+36.896vw,23.063rem)]',
  },
  Saturn: {
    color: 'bg-bronze-700',
    size: 'w-[clamp(16rem,6.1rem+42.239vw,26.375rem)]',
  },
  Uranus: {
    color: 'bg-teal-400',
    size: 'w-[clamp(11rem,4.201rem+29.008vw,18.125rem)]',
  },
  Neptune: {
    color: 'bg-blue-600',
    size: 'w-[clamp(10.813rem,4.133rem+28.499vw,17.813rem)]',
  },
}
