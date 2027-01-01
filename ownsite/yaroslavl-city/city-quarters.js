import { belfryKey, registerBelfry } from '../yaroslavl-walk/src/strelka/belfry.ts';
import { houseRow, houseName } from '../yaroslavl-walk/src/house156/site.ts';
import { registerHouse, houseSteps, housePhase } from './house156.js';
import { registerParcel, parcelRows, parcelSteps, parcelPhase, parcelSearch } from './bukharin.js';
import {
  registerQuarter,
  quarterPhase,
  quarterSteps,
  quarterRows,
  quarterSearch,
  surveyRows,
} from './uprava-quarter.js';
import { hotelRow, parishRow, volkovRows, volkovPhase, volkovSteps, volkovSearch } from './volkov-history.js';
import { registerWartime } from './wartime.js';
import { cityHistory } from './spassky.js';

// Keep the order and numbering of the derived rows identical in the client,
// the release builder and the links on the updates page.
export function registerCity(profiles, edition) {
  registerQuarter(profiles);
  registerParcel(profiles, edition);
  registerWartime(profiles, edition);
  registerBelfry(profiles.objects[edition.sites[belfryKey].row], edition.calendar);
  return registerHouse(cityHistory(profiles, edition), edition);
}

// Survey tiles (coarse and streamed) and the inspector must agree about
// which parcels have an individually modelled replacement.
export const replacedHouses = new Set([...surveyRows, hotelRow]);
export const localRows = [...quarterRows, ...volkovRows, ...parcelRows, houseRow];
export const localSteps = (id) =>
  id === houseRow ? houseSteps : (parcelSteps(id) ?? volkovSteps(id) ?? quarterSteps(id));
export const localPhase = (id, year) =>
  id === houseRow
    ? housePhase(year)
    : (parcelPhase(id, year) ?? volkovPhase(id, year) ?? quarterPhase(id, year));
export const localSearch = (id) =>
  id === houseRow
    ? houseName + ' Волжская набережная 1 жилой дом Рубленый город XIII 13 век погреб 156 амфора 1238'
    : (parcelSearch(id) ?? volkovSearch(id) ?? quarterSearch(id));
export const neighbours = (id) =>
  id === houseRow
    ? []
    : parcelSteps(id)
      ? parcelRows
      : volkovSteps(id)
        ? [...volkovRows, parishRow]
        : quarterRows;
