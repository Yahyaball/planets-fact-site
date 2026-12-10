import type { VaporComponent } from 'vue'

const planetSvgModules = import.meta.glob<VaporComponent>('/src/assets/images/*.svg', {
  eager: true,
  query: '?component',
  import: 'default',
})

const geologyPngModules = import.meta.glob('/src/assets/images/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

const filename = (path: string) => path.slice(path.lastIndexOf('/') + 1)

export const planetSvgs: Record<string, VaporComponent> = Object.fromEntries(
  Object.entries(planetSvgModules).map(([path, component]) => [filename(path), component]),
)

export const geologyPngs: Record<string, string> = Object.fromEntries(
  Object.entries(geologyPngModules).map(([path, url]) => [filename(path), url]),
)

export const getPlanetSvg = (path: string) => planetSvgs[filename(path)]

export const getGeologyPng = (path: string) => geologyPngs[filename(path)]
