import type { GalleryBlock } from "@/lib/types";
import { GrowImage, Reveal } from "@/components/motion";
import styles from "./ProjectGallery.module.css";

type ProjectGalleryProps = {
  blocks: GalleryBlock[];
};

export function ProjectGallery({ blocks }: ProjectGalleryProps) {
  return (
    <div className={styles.gallery}>
      {blocks.map((block, index) => {
        if (block.type === "pair") {
          return (
            <Reveal key={block.id} delay={(index % 2) * 0.06} y={48}>
              <div className={styles.pair}>
                <GrowImage
                  as="figure"
                  className={styles.half}
                  src={block.left.src}
                  alt={block.left.alt}
                  caption={block.left.caption}
                  growTo={1.16}
                />
                <GrowImage
                  as="figure"
                  className={styles.half}
                  src={block.right.src}
                  alt={block.right.alt}
                  caption={block.right.caption}
                  growTo={1.16}
                />
              </div>
            </Reveal>
          );
        }

        return (
          <Reveal key={block.id} y={56}>
            <GrowImage
              as="figure"
              className={styles.full}
              src={block.image.src}
              alt={block.image.alt}
              caption={block.image.caption}
              growTo={1.2}
            />
          </Reveal>
        );
      })}
    </div>
  );
}
