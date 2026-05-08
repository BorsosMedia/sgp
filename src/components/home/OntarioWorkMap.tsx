import { useEffect, useRef } from 'react'
import maplibregl from 'maplibre-gl'
import type { DataDrivenPropertyValueSpecification, ExpressionSpecification } from 'maplibre-gl'
import type { FeatureCollection } from 'geojson'
import 'maplibre-gl/dist/maplibre-gl.css'
import regionsData from '../../assets/maps/ontario-project-regions.json'

import './OntarioWorkMap.css'

type OntarioWorkMapProps = {
  activeIndex: number
}

const FC = regionsData as FeatureCollection

/** Southern Ontario + lakes — OSM tiles give recognizable geography at this framing */
const VIEW_BOUNDS: maplibregl.LngLatBoundsLike = [
  [-96.35, 41.55],
  [-73.65, 47.1],
]

const CARTO_DARK_TILES = [
  'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
  'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
  'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
  'https://d.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
]

function fillOpacityExpr(activeIndex: number): DataDrivenPropertyValueSpecification<number> {
  const e: ExpressionSpecification = [
    'case',
    ['==', ['to-number', ['get', 'regionIndex']], activeIndex],
    0.52,
    0,
  ]
  return e as DataDrivenPropertyValueSpecification<number>
}

function lineOpacityExpr(activeIndex: number): DataDrivenPropertyValueSpecification<number> {
  const e: ExpressionSpecification = [
    'case',
    ['==', ['to-number', ['get', 'regionIndex']], activeIndex],
    0.95,
    0,
  ]
  return e as DataDrivenPropertyValueSpecification<number>
}

export function OntarioWorkMap({ activeIndex }: OntarioWorkMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const activeRef = useRef(activeIndex)

  useEffect(() => {
    activeRef.current = activeIndex
  }, [activeIndex])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const map = new maplibregl.Map({
      container: el,
      style: {
        version: 8,
        sources: {
          basemap: {
            type: 'raster',
            tiles: CARTO_DARK_TILES,
            tileSize: 256,
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          },
          regions: {
            type: 'geojson',
            data: FC,
          },
        },
        layers: [
          {
            id: 'basemap',
            type: 'raster',
            source: 'basemap',
            minzoom: 0,
            maxzoom: 22,
          },
          {
            id: 'regions-fill',
            type: 'fill',
            source: 'regions',
            paint: {
              'fill-color': '#0022ff',
              'fill-opacity': fillOpacityExpr(activeRef.current),
            },
          },
          {
            id: 'regions-outline',
            type: 'line',
            source: 'regions',
            paint: {
              'line-color': '#e8ecff',
              'line-width': 2,
              'line-opacity': lineOpacityExpr(activeRef.current),
            },
          },
        ],
      },
      bounds: VIEW_BOUNDS,
      fitBoundsOptions: {
        padding: 28,
        maxZoom: 6.65,
        minZoom: 5.25,
        duration: 0,
      },
      interactive: false,
      attributionControl: { compact: true },
      dragRotate: false,
      pitchWithRotate: false,
      renderWorldCopies: false,
    })

    mapRef.current = map

    const onLoad = () => {
      map.setPaintProperty('regions-fill', 'fill-opacity', fillOpacityExpr(activeRef.current))
      map.setPaintProperty('regions-outline', 'line-opacity', lineOpacityExpr(activeRef.current))
    }

    map.on('load', onLoad)

    const ro = new ResizeObserver(() => {
      map.resize()
    })
    ro.observe(el)

    return () => {
      ro.disconnect()
      map.off('load', onLoad)
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map?.isStyleLoaded()) return
    map.setPaintProperty('regions-fill', 'fill-opacity', fillOpacityExpr(activeIndex))
    map.setPaintProperty('regions-outline', 'line-opacity', lineOpacityExpr(activeIndex))
  }, [activeIndex])

  return (
    <div className="spg-home-work-map">
      <div ref={containerRef} className="spg-home-work-map__canvas" />
    </div>
  )
}
