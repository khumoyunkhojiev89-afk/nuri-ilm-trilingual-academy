import en from '../data/talks/en';
import ru from '../data/talks/ru';
import { parseTalks } from '../data/talks/parse';

export { endings, START, type Answer, type Talk } from '../data/talks/parse';
export const talks = { en: parseTalks('en', en), ru: parseTalks('ru', ru) };
/** An ending she has reached is saved among the finished texts under this name. */
export const endId = (talk: string, place: string) => `${talk}:${place}`;
