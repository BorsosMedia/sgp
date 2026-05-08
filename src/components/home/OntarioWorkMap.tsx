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

/** Point markers so active regions stay visible at country-wide zoom (polygons are ~pixel-sized). */
const REGION_MARKERS: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { regionIndex: 0 },
      geometry: { type: 'Point', coordinates: [-79.39, 43.72] },
    },
    {
      type: 'Feature',
      properties: { regionIndex: 1 },
      geometry: { type: 'Point', coordinates: [-75.76, 45.38] },
    },
    {
      type: 'Feature',
      properties: { regionIndex: 2 },
      geometry: { type: 'Point', coordinates: [-79.88, 43.22] },
    },
  ],
}

/** Continental Canada — southwest / northeast corners for framing the whole country */
const CANADA_BOUNDS: maplibregl.LngLatBoundsLike = [
  [-141.3, 41.65],
  [-52.35, 83.35],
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
    0.62,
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
          },
          regions: {
            type: 'geojson',
            data: FC,
          },
          'region-markers': {
            type: 'geojson',
            data: REGION_MARKERS,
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
              'line-width': [
                'interpolate',
                ['linear'],
                ['zoom'],
                2,
                8,
                4,
                5,
                6,
                3,
              ],
              'line-opacity': lineOpacityExpr(activeRef.current),
            },
          },
          {
            id: 'region-markers',
            type: 'circle',
            source: 'region-markers',
            paint: {
              'circle-radius': [
                'interpolate',
                ['linear'],
                ['zoom'],
                2,
                16,
                4,
                12,
                6,
                8,
              ],
              'circle-color': '#0022ff',
              'circle-opacity': fillOpacityExpr(activeRef.current),
              'circle-stroke-width': 2,
              'circle-stroke-color': '#e8ecff',
              'circle-stroke-opacity': lineOpacityExpr(activeRef.current),
            },
          },
        ],
      },
      bounds: CANADA_BOUNDS,
      fitBoundsOptions: {
        padding: 24,
        maxZoom: 4.25,
        minZoom: 1.75,
        duration: 0,
      },
      maxBounds: CANADA_BOUNDS,
      interactive: false,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      renderWorldCopies: false,
    })

    mapRef.current = map

    const applyRegionPaint = () => {
      const i = activeRef.current
      map.setPaintProperty('regions-fill', 'fill-opacity', fillOpacityExpr(i))
      map.setPaintProperty('regions-outline', 'line-opacity', lineOpacityExpr(i))
      map.setPaintProperty('region-markers', 'circle-opacity', fillOpacityExpr(i))
      map.setPaintProperty('region-markers', 'circle-stroke-opacity', lineOpacityExpr(i))
    }

    const onLoad = () => {
      applyRegionPaint()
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
    if (!map) return
    const apply = () => {
      map.setPaintProperty('regions-fill', 'fill-opacity', fillOpacityExpr(activeIndex))
      map.setPaintProperty('regions-outline', 'line-opacity', lineOpacityExpr(activeIndex))
      map.setPaintProperty('region-markers', 'circle-opacity', fillOpacityExpr(activeIndex))
      map.setPaintProperty('region-markers', 'circle-stroke-opacity', lineOpacityExpr(activeIndex))
    }
    if (map.isStyleLoaded()) {
      apply()
    } else {
      map.once('load', apply)
    }
  }, [activeIndex])

  return (
    <div className="spg-home-work-map">
      <div ref={containerRef} className="spg-home-work-map__canvas" />
    </div>
  )
}
