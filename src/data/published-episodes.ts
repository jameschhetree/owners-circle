/**
 * Season 01 as published on ownerscircle.club.
 * Titles, guests, descriptions, runtimes, and YouTube ids are copied from
 * the live episode list. Do not add episodes here that are not on the show.
 */
export interface PublishedEpisode {
  /** On-air number, newest first, as labeled on the site ("04"). */
  number: string;
  /** "Ep. 04" */
  label: string;
  guest: string;
  title: string;
  description: string;
  /** Clock time published on the episode card, e.g. "1:28:09". */
  runtime: string;
  youtubeId: string;
}

export const SHOW_SEASON = "01";

export const YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/@ownerscircletalk/videos";

export function youtubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}

export function youtubePosterUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
}

export const publishedEpisodes: PublishedEpisode[] = [
  {
    number: "04",
    label: "Ep. 04",
    guest: "Eclectic",
    title: "Your Network Can Change Everything",
    description:
      "The co-founders of DC's young-entrepreneur community on why who you know shapes what you build.",
    runtime: "1:28:09",
    youtubeId: "c0nzVO9jPK8",
  },
  {
    number: "03",
    label: "Ep. 03",
    guest: "G. Pack",
    title: "Betting on Yourself & Building Your Own Lane",
    description:
      "A Baltimore portrait artist on turning a craft into a business on his own terms.",
    runtime: "1:10:19",
    youtubeId: "1qZTEoDdIg0",
  },
  {
    number: "02",
    label: "Ep. 02",
    guest: "LaShonda DeVaughn",
    title: "Can AI Replace Authors? The Business of Writing & Publishing",
    description:
      "An author and founder of LSDV Productions on the economics of self-publishing and what AI means for writers.",
    runtime: "50:40",
    youtubeId: "TxRIcqLHmy4",
  },
  {
    number: "01",
    label: "Ep. 01",
    guest: "Boss Beez",
    title: "Leadership, Building Community, and Entrepreneurship",
    description:
      "Where it started: leading people, building community and what entrepreneurship really takes.",
    runtime: "1:15:07",
    youtubeId: "ampuBdNQ2Ao",
  },
];
