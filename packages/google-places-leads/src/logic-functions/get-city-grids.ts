import { defineLogicFunction } from 'twenty-sdk/define';
import { type RoutePayload } from 'twenty-sdk/logic-function';
import { CoreApiClient } from 'twenty-client-sdk/core';

import { GET_CITY_GRIDS_LF_IDENTIFIER } from 'src/constants/universal-identifiers';

type Payload = { cityName: string };

type GridCell = {
  gridRef: string;
  centerLat: number;
  centerLng: number;
  boundsNorth: number;
  boundsSouth: number;
  boundsEast: number;
  boundsWest: number;
  row: number;
  col: number;
};

function calculateGridCells(centerLat: number, centerLng: number): GridCell[] {
  const radiusMeters = 3000;
  const gridSizeMeters = 1000;
  const latPerMeter = 1 / 111000;
  const lngPerMeter = 1 / (111000 * Math.cos((centerLat * Math.PI) / 180));
  const halfGrid = gridSizeMeters / 2;
  const cellsNeeded = Math.ceil((radiusMeters * 2) / gridSizeMeters); // 6
  const halfCells = Math.floor(cellsNeeded / 2); // 3

  const cells: GridCell[] = [];

  for (let row = -halfCells; row <= halfCells; row++) {
    for (let col = -halfCells; col <= halfCells; col++) {
      const gridCenterLat = centerLat + row * gridSizeMeters * latPerMeter;
      const gridCenterLng = centerLng + col * gridSizeMeters * lngPerMeter;

      // Approximate distance in meters
      const dlat = (gridCenterLat - centerLat) * 111000;
      const dlng =
        (gridCenterLng - centerLng) *
        111000 *
        Math.cos((centerLat * Math.PI) / 180);
      const distance = Math.sqrt(dlat * dlat + dlng * dlng);

      if (distance <= radiusMeters + halfGrid) {
        cells.push({
          gridRef: `grid_${row}_${col}`,
          centerLat: gridCenterLat,
          centerLng: gridCenterLng,
          boundsNorth: gridCenterLat + halfGrid * latPerMeter,
          boundsSouth: gridCenterLat - halfGrid * latPerMeter,
          boundsEast: gridCenterLng + halfGrid * lngPerMeter,
          boundsWest: gridCenterLng - halfGrid * lngPerMeter,
          row,
          col,
        });
      }
    }
  }

  return cells;
}

const handler = async (event: RoutePayload<Payload>) => {
  const { cityName } = event.body ?? {};
  if (!cityName?.trim()) {
    return { success: false, error: 'cityName is required' };
  }

  const client = new CoreApiClient();
  const normalizedCity = cityName.trim();

  // Check if grids already exist for this city (cache)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const existing = await (client.query as any)({
    googlePlaceGrids: {
      __args: {
        first: 100,
        filter: { cityName: { like: `%${normalizedCity}%` } },
      },
      edges: {
        node: {
          id: true,
          gridRef: true,
          centerLat: true,
          centerLng: true,
          boundsNorth: true,
          boundsSouth: true,
          boundsEast: true,
          boundsWest: true,
          status: true,
          placesFound: true,
        },
      },
    },
  });

  const cachedGrids = (existing?.googlePlaceGrids?.edges ?? []).map(
    (e: { node: Record<string, unknown> }) => e.node,
  );

  if (cachedGrids.length > 0) {
    return { success: true, grids: cachedGrids, cityName: normalizedCity, total: cachedGrids.length, cached: true };
  }

  // Geocode via Nominatim (OpenStreetMap) — free, no API key needed
  const nominatimUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(normalizedCity)}&format=json&limit=1`;
  const geoResp = await fetch(nominatimUrl, {
    headers: { 'User-Agent': 'Cocolevio-CRM/1.0 (contact@cocolevio.com)' },
  });
  if (!geoResp.ok) {
    return { success: false, error: `Geocoding request failed: ${geoResp.status}` };
  }

  const geoResults = (await geoResp.json()) as Array<{ lat: string; lon: string; display_name: string }>;
  if (!geoResults?.[0]) {
    return { success: false, error: `Could not find "${normalizedCity}". Try a more specific name (e.g. "Mumbai, Maharashtra, India")` };
  }

  const centerLat = parseFloat(geoResults[0].lat);
  const centerLng = parseFloat(geoResults[0].lon);

  // Calculate 3km grid cells
  const cells = calculateGridCells(centerLat, centerLng);

  // Store grid cells in Twenty
  const createdGrids: Record<string, unknown>[] = [];
  for (const cell of cells) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const created = await (client.mutation as any)({
      createGooglePlaceGrid: {
        __args: {
          data: {
            cityName: normalizedCity,
            gridRef: cell.gridRef,
            centerLat: cell.centerLat,
            centerLng: cell.centerLng,
            boundsNorth: cell.boundsNorth,
            boundsSouth: cell.boundsSouth,
            boundsEast: cell.boundsEast,
            boundsWest: cell.boundsWest,
            status: 'AVAILABLE',
            placesFound: 0,
          },
        },
        id: true,
        gridRef: true,
        centerLat: true,
        centerLng: true,
        boundsNorth: true,
        boundsSouth: true,
        boundsEast: true,
        boundsWest: true,
        status: true,
        placesFound: true,
      },
    });
    if (created?.createGooglePlaceGrid) {
      createdGrids.push(created.createGooglePlaceGrid);
    }
  }

  return {
    success: true,
    grids: createdGrids,
    cityName: normalizedCity,
    total: createdGrids.length,
    cached: false,
    centerLat,
    centerLng,
  };
};

export default defineLogicFunction({
  universalIdentifier: GET_CITY_GRIDS_LF_IDENTIFIER,
  name: 'get-city-grids',
  description: 'Geocode a city and create/return 3km grid cells for Google Places search',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/places/get-city-grids',
    httpMethod: 'POST',
    isAuthRequired: true,
  },
});
