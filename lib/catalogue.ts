import data from "./catalogue.json";

export type CatalogueTrack = {
  no: number;
  title: string;
  note: string;
  hasFile: boolean;
};

export type CatalogueAlbum = {
  n: number;
  slug: string;
  title: string;
  fullTitle: string;
  year: string;
  yearNum: number;
  label: string;
  note: string;
  cover: string | null;
  designed: boolean;
  noCover: boolean;
  tracks: CatalogueTrack[];
};

/** 30 albums, in release order, from the discography we hold. */
export const ALBUMS = data as CatalogueAlbum[];

export const getCatalogue = (slug: string): CatalogueAlbum | null =>
  ALBUMS.find((a) => a.slug === slug) ?? null;

export const allAlbumSlugs = (): string[] => ALBUMS.map((a) => a.slug);

const AR = "٠١٢٣٤٥٦٧٨٩";
export const ar = (v: string | number): string =>
  String(v).replace(/\d/g, (d) => AR[Number(d)]);

/** ٠١ .. ٣٠ — the row number style on the album page. */
export const arNo = (n: number): string => ar(String(n).padStart(2, "0"));
