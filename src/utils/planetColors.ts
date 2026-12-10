import planetData from '@/data/data.json'

type PlanetData = (typeof planetData)[number]

interface Styling {
  color: string
}

export const colorStyle: Record<PlanetData['name'], Styling> = {
  Mercury: {
    color: 'bg-sky-400',
  },
  Venus: {
    color: 'bg-amber-400',
  },
  Earth: {
    color: 'bg-purple-600',
  },
  Mars: {
    color: 'bg-orange-600',
  },
  Jupiter: {
    color: 'bg-red-500',
  },
  Saturn: {
    color: 'bg-bronze-700',
  },
  Uranus: {
    color: 'bg-teal-400',
  },
  Neptune: {
    color: 'bg-blue-600',
  },
}
