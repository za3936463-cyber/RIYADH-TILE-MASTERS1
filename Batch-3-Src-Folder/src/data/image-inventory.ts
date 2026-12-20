/**
 * CENTRALIZED IMAGE ASSET INVENTORY
 * ============================================================
 * Client-supplied Gallery photographs (/images/gallery/*) are
 * EXCLUSIVELY reserved for the Gallery page and MUST NEVER be
 * referenced elsewhere.
 * All other website sections use the 13 newly supplied project
 * work photographs (/images/work/*).
 */

export const BRAND_ASSETS = {
  logo: "/images/brand/logo.png",
} as const;

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  categoryKey: "bathroom" | "floor" | "inProgress";
  titleKey: string;
  captionKey: string;
}

/**
 * CLIENT-SUPPLIED ORIGINAL PHOTOGRAPHS — GALLERY PAGE ONLY (UNTOUCHED)
 */
export const CLIENT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "client-01",
    src: "/images/gallery/client-work-01.jpg",
    width: 720,
    height: 1280,
    categoryKey: "bathroom",
    titleKey: "photo1Title",
    captionKey: "photo1Caption",
  },
  {
    id: "client-02",
    src: "/images/gallery/client-work-02.jpg",
    width: 720,
    height: 1280,
    categoryKey: "floor",
    titleKey: "photo2Title",
    captionKey: "photo2Caption",
  },
  {
    id: "client-03",
    src: "/images/gallery/client-work-03.jpg",
    width: 720,
    height: 1280,
    categoryKey: "floor",
    titleKey: "photo3Title",
    captionKey: "photo3Caption",
  },
  {
    id: "client-04",
    src: "/images/gallery/client-work-04.jpg",
    width: 720,
    height: 1280,
    categoryKey: "bathroom",
    titleKey: "photo4Title",
    captionKey: "photo4Caption",
  },
];

const WORK = {
  teamHero: "/images/work/01-team-hero.jpg",
  bathroomReno1: "/images/work/02-bathroom-reno-1.jpg",
  marbleStair1: "/images/work/03-marble-staircase-1.jpg",
  wallFloor1: "/images/work/04-wall-floor-tiling-1.jpg",
  outdoorPaving1: "/images/work/05-outdoor-paving-1.jpg",
  floorTiling: "/images/work/06-floor-tiling.jpg",
  tileRemoval: "/images/work/07-tile-removal.jpg",
  bathroomReno2: "/images/work/08-bathroom-reno-2.jpg",
  bathroomWallTile: "/images/work/09-bathroom-wall-tile.jpg",
  floorWall2: "/images/work/10-floor-wall-tiling-2.jpg",
  marbleStair2: "/images/work/11-marble-staircase-2.jpg",
  sidewalkPaving: "/images/work/12-sidewalk-paving.jpg",
  roofTerrace: "/images/work/13-roof-terrace-tiling.jpg",
} as const;

export const SITE_IMAGES = {
  home: {
    hero: WORK.teamHero,
    intro: WORK.floorTiling,
    services: {
      tileInstallation: WORK.floorTiling,
      tileRemoval: WORK.tileRemoval,
      bathroomRenovation: WORK.bathroomReno2,
      bathroomTiling: WORK.bathroomWallTile,
      floorWallTiling: WORK.floorWall2,
      marbleStaircase: WORK.marbleStair2,
      sidewalkPaving: WORK.sidewalkPaving,
      roofTiling: WORK.roofTerrace,
    },
    showcase: [
      WORK.wallFloor1,
      WORK.bathroomReno1,
      WORK.marbleStair1,
    ],
  },
  about: {
    hero: WORK.wallFloor1,
    craftsmanship: WORK.bathroomWallTile,
    residentialCommercial: WORK.floorWall2,
  },
  servicesPage: {
    hero: WORK.floorTiling,
    items: {
      tileInstallation: WORK.floorTiling,
      tileRemoval: WORK.tileRemoval,
      bathroomRenovation: WORK.bathroomReno1,
      bathroomTiling: WORK.bathroomWallTile,
      floorWallTiling: WORK.wallFloor1,
      marbleStaircase: WORK.marbleStair1,
      sidewalkPaving: WORK.sidewalkPaving,
      roofTiling: WORK.roofTerrace,
    },
  },
  tileInstallationPage: {
    hero: WORK.floorTiling,
    floorTile: WORK.teamHero,
    wallTile: WORK.wallFloor1,
    ceramicPorcelain: WORK.floorWall2,
    largeFormatAlignment: WORK.bathroomWallTile,
  },
  bathroomRenovationPage: {
    hero: WORK.bathroomReno1,
    bathroomTile: WORK.bathroomWallTile,
    showerArea: WORK.bathroomReno2,
    marbleDetails: WORK.marbleStair1,
    residentialCommercial: WORK.floorWall2,
  },
  projectsPage: {
    hero: WORK.floorWall2,
    demos: {
      resVilla: WORK.teamHero,
      comLobby: WORK.floorWall2,
      tileSalon: WORK.wallFloor1,
      bathSuite: WORK.bathroomReno2,
      marbleStair: WORK.marbleStair2,
      outdoorCourtyard: WORK.outdoorPaving1,
    },
  },
  galleryPage: {
    hero: WORK.teamHero,
  },
  contactPage: {
    hero: WORK.outdoorPaving1,
    studio: WORK.roofTerrace,
  },
} as const;
