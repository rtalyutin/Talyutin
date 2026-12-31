import { parcelRows, parcelSteps, parcelPhase, parcelSearch } from './bukharin.js';
import { quarterPhase, quarterSteps, quarterRows, quarterSearch, surveyRows } from './uprava-quarter.js';
import { hotelRow, parishRow, volkovRows, volkovPhase, volkovSteps, volkovSearch } from './volkov-history.js';

// Survey tiles (coarse and streamed) and the inspector must agree about
// which parcels have an individually modelled replacement.
export const replacedHouses = new Set([...surveyRows, hotelRow]);
export const localRows = [...quarterRows, ...volkovRows, ...parcelRows];
export const localSteps = (id) => parcelSteps(id) ?? volkovSteps(id) ?? quarterSteps(id);
export const localPhase = (id, year) => parcelPhase(id, year) ?? volkovPhase(id, year) ?? quarterPhase(id, year);
export const localSearch = (id) => parcelSearch(id) ?? volkovSearch(id) ?? quarterSearch(id);
export const neighbours = (id) => parcelSteps(id) ? parcelRows : volkovSteps(id) ? [...volkovRows, parishRow] : quarterRows;
