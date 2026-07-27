export type ImageSize = "half" | "full";

export type GalleryBlock =
  | {
      id: string;
      type: "pair";
      left: { src: string; alt: string; caption?: string };
      right: { src: string; alt: string; caption?: string };
    }
  | {
      id: string;
      type: "full";
      image: { src: string; alt: string; caption?: string };
    };

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  heroImage: string;
  descriptionTitle: string;
  descriptionBody: string;
  gallery: GalleryBlock[];
  order: number;
  published: boolean;
};

export type ProjectsData = {
  projects: Project[];
};
