import { quarterPhase, quarterSteps, quarterRows, quarterSearch, surveyRows } from './uprava-quarter.js';
import { hotelRow, parishRow, volkovRows, volkovPhase, volkovSteps, volkovSearch } from './volkov-history.js';

// Survey tiles (coarse and streamed) and the inspector must agree about
// which parcels have an individually modelled replacement.
export const replacedHouses = new Set([...surveyRows, hotelRow]);
export const localRows = [...quarterRows, ...volkovRows];
export const localSteps = (id) => volkovSteps(id) ?? quarterSteps(id);
export const localPhase = (id, year) => volkovPhase(id, year) ?? quarterPhase(id, year);
export const localSearch = (id) => volkovSearch(id) ?? quarterSearch(id);
export const neighbours = (id) => (volkovSteps(id) ? [...volkovRows, parishRow] : quarterRows);
