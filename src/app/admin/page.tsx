"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { GalleryBlock, Project } from "@/lib/types";
import styles from "./admin.module.css";

const SECRET_KEY = "gotcha-admin-secret";

const emptyProject = (): Project => ({
  id: "",
  slug: "",
  title: "",
  subtitle: "",
  coverImage: "",
  heroImage: "",
  descriptionTitle: "",
  descriptionBody: "",
  gallery: [],
  order: 1,
  published: true,
});

export default function AdminPage() {
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [draft, setDraft] = useState<Project>(emptyProject());
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(SECRET_KEY);
    if (!saved) return;
    void loadProjects(saved);
  }, []);

  async function loadProjects(token: string) {
    const res = await fetch("/api/projects", {
      headers: { "x-admin-secret": token },
    });
    if (!res.ok) {
      setAuthed(false);
      setStatus("Clave incorrecta.");
      return;
    }
    const json = (await res.json()) as { projects: Project[] };
    setSecret(token);
    setProjects(json.projects);
    setAuthed(true);
    window.localStorage.setItem(SECRET_KEY, token);
    setStatus("");
  }

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    await loadProjects(secret);
  }

  async function uploadFile(file: File): Promise<string> {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "x-admin-secret": secret },
      body: form,
    });
    const json = (await res.json()) as { ok: boolean; url?: string; error?: string };
    if (!res.ok || !json.url) throw new Error(json.error || "Upload falló");
    return json.url;
  }

  async function onPick(
    file: File | undefined,
    apply: (url: string) => void
  ) {
    if (!file) return;
    setUploading(true);
    setStatus("Subiendo imagen…");
    try {
      const url = await uploadFile(file);
      apply(url);
      setStatus("Imagen subida.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Error al subir");
    } finally {
      setUploading(false);
    }
  }

  function editProject(project: Project) {
    setDraft(structuredClone(project));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addPairBlock() {
    setDraft((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          id: `pair-${Date.now()}`,
          type: "pair",
          left: { src: "", alt: "", caption: "" },
          right: { src: "", alt: "", caption: "" },
        },
      ],
    }));
  }

  function addFullBlock() {
    setDraft((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          id: `full-${Date.now()}`,
          type: "full",
          image: { src: "", alt: "", caption: "" },
        },
      ],
    }));
  }

  function updateBlock(index: number, block: GalleryBlock) {
    setDraft((prev) => {
      const gallery = [...prev.gallery];
      gallery[index] = block;
      return { ...prev, gallery };
    });
  }

  function removeBlock(index: number) {
    setDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  }

  async function saveProject(event: FormEvent) {
    event.preventDefault();
    setStatus("Guardando…");

    const isNew = !draft.id;
    const payload = {
      ...draft,
      id: draft.id || draft.slug || draft.title,
      slug: draft.slug || draft.title,
    };

    const res = await fetch("/api/projects", {
      method: isNew ? "POST" : "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-admin-secret": secret,
      },
      body: JSON.stringify(payload),
    });
    const json = (await res.json()) as { ok: boolean; error?: string };
    if (!res.ok || !json.ok) {
      setStatus(json.error || "No se pudo guardar");
      return;
    }

    setStatus("Proyecto guardado.");
    setDraft(emptyProject());
    await loadProjects(secret);
  }

  async function deleteProject(id: string) {
    if (!window.confirm("¿Eliminar este proyecto?")) return;
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-secret": secret },
    });
    if (!res.ok) {
      setStatus("No se pudo eliminar");
      return;
    }
    if (draft.id === id) setDraft(emptyProject());
    await loadProjects(secret);
    setStatus("Proyecto eliminado.");
  }

  const sorted = useMemo(
    () => [...projects].sort((a, b) => a.order - b.order),
    [projects]
  );

  if (!authed) {
    return (
      <div className={styles.loginShell}>
        <form className={styles.login} onSubmit={onLogin}>
          <h1>Gotcha Admin</h1>
          <p>Ingresá la clave de administración.</p>
          <input
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Clave"
            required
          />
          <button type="submit">Entrar</button>
          {status ? <p className={styles.status}>{status}</p> : null}
          <p className={styles.hint}>Por defecto: gotcha</p>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <header className={styles.top}>
        <div>
          <h1>Administrar proyectos</h1>
          <p>
            Cargá textos e imágenes en dos tamaños: <strong>half</strong> (mitad)
            y <strong>full</strong> (ancho completo).
          </p>
        </div>
        <Link href="/" className={styles.link}>
          Ver sitio
        </Link>
      </header>

      {status ? <p className={styles.banner}>{status}</p> : null}

      <form className={styles.editor} onSubmit={saveProject}>
        <div className={styles.row}>
          <label className={styles.fieldLabel}>
            Título
            <input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              required
            />
          </label>
          <label className={styles.fieldLabel}>
            Slug
            <input
              value={draft.slug}
              onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
              placeholder="auto desde título"
            />
          </label>
        </div>

        <div className={styles.row}>
          <label className={styles.fieldLabel}>
            Subtítulo (home)
            <input
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              placeholder="Campaña Integral"
            />
          </label>
          <label className={styles.fieldLabel}>
            Orden
            <input
              type="number"
              value={draft.order}
              onChange={(e) =>
                setDraft({ ...draft, order: Number(e.target.value) || 1 })
              }
            />
          </label>
          <label className={styles.check}>
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) =>
                setDraft({ ...draft, published: e.target.checked })
              }
            />
            Publicado
          </label>
        </div>

        <div className={styles.row}>
          <label className={styles.fieldLabel}>
            Título descripción
            <input
              value={draft.descriptionTitle}
              onChange={(e) =>
                setDraft({ ...draft, descriptionTitle: e.target.value })
              }
            />
          </label>
        </div>

        <label className={styles.fieldLabel}>
          Texto del proyecto
          <textarea
            rows={6}
            value={draft.descriptionBody}
            onChange={(e) =>
              setDraft({ ...draft, descriptionBody: e.target.value })
            }
          />
        </label>

        <div className={styles.mediaRow}>
          <UploadField
            label="Cover home (half)"
            value={draft.coverImage}
            disabled={uploading}
            onFile={(file) =>
              onPick(file, (url) => setDraft({ ...draft, coverImage: url }))
            }
            onChange={(url) => setDraft({ ...draft, coverImage: url })}
          />
          <UploadField
            label="Hero detalle (full)"
            value={draft.heroImage}
            disabled={uploading}
            onFile={(file) =>
              onPick(file, (url) => setDraft({ ...draft, heroImage: url }))
            }
            onChange={(url) => setDraft({ ...draft, heroImage: url })}
          />
        </div>

        <div className={styles.galleryHead}>
          <h2>Galería del detalle</h2>
          <div className={styles.galleryActions}>
            <button type="button" onClick={addPairBlock}>
              + Bloque half + half
            </button>
            <button type="button" onClick={addFullBlock}>
              + Bloque full
            </button>
          </div>
        </div>

        <div className={styles.blocks}>
          {draft.gallery.map((block, index) => (
            <div key={block.id} className={styles.block}>
              <div className={styles.blockTop}>
                <strong>
                  {block.type === "pair" ? "Half + Half" : "Full width"}
                </strong>
                <button type="button" onClick={() => removeBlock(index)}>
                  Quitar
                </button>
              </div>

              {block.type === "pair" ? (
                <div className={styles.mediaRow}>
                  <UploadField
                    label="Imagen izquierda (half)"
                    value={block.left.src}
                    caption={block.left.caption}
                    disabled={uploading}
                    onFile={(file) =>
                      onPick(file, (url) =>
                        updateBlock(index, {
                          ...block,
                          left: { ...block.left, src: url, alt: draft.title },
                        })
                      )
                    }
                    onChange={(url) =>
                      updateBlock(index, {
                        ...block,
                        left: { ...block.left, src: url },
                      })
                    }
                    onCaption={(caption) =>
                      updateBlock(index, {
                        ...block,
                        left: { ...block.left, caption },
                      })
                    }
                  />
                  <UploadField
                    label="Imagen derecha (half)"
                    value={block.right.src}
                    caption={block.right.caption}
                    disabled={uploading}
                    onFile={(file) =>
                      onPick(file, (url) =>
                        updateBlock(index, {
                          ...block,
                          right: { ...block.right, src: url, alt: draft.title },
                        })
                      )
                    }
                    onChange={(url) =>
                      updateBlock(index, {
                        ...block,
                        right: { ...block.right, src: url },
                      })
                    }
                    onCaption={(caption) =>
                      updateBlock(index, {
                        ...block,
                        right: { ...block.right, caption },
                      })
                    }
                  />
                </div>
              ) : (
                <UploadField
                  label="Imagen full"
                  value={block.image.src}
                  caption={block.image.caption}
                  disabled={uploading}
                  onFile={(file) =>
                    onPick(file, (url) =>
                      updateBlock(index, {
                        ...block,
                        image: { ...block.image, src: url, alt: draft.title },
                      })
                    )
                  }
                  onChange={(url) =>
                    updateBlock(index, {
                      ...block,
                      image: { ...block.image, src: url },
                    })
                  }
                  onCaption={(caption) =>
                    updateBlock(index, {
                      ...block,
                      image: { ...block.image, caption },
                    })
                  }
                />
              )}
            </div>
          ))}
        </div>

        <div className={styles.saveRow}>
          <button type="submit" disabled={uploading}>
            {draft.id ? "Actualizar proyecto" : "Crear proyecto"}
          </button>
          {draft.id ? (
            <button
              type="button"
              className={styles.secondary}
              onClick={() => setDraft(emptyProject())}
            >
              Nuevo
            </button>
          ) : null}
        </div>
      </form>

      <section className={styles.list}>
        <h2>Proyectos ({sorted.length})</h2>
        <div className={styles.cards}>
          {sorted.map((project) => (
            <article key={project.id} className={styles.card}>
              {project.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.coverImage} alt="" />
              ) : (
                <div className={styles.placeholder} />
              )}
              <div>
                <h3>
                  {project.title}
                  {!project.published ? " (borrador)" : ""}
                </h3>
                <p>{project.subtitle}</p>
                <div className={styles.cardActions}>
                  <button type="button" onClick={() => editProject(project)}>
                    Editar
                  </button>
                  <a href={`/proyectos/${project.slug}`} target="_blank" rel="noreferrer">
                    Ver
                  </a>
                  <button type="button" onClick={() => deleteProject(project.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

type UploadFieldProps = {
  label: string;
  value: string;
  caption?: string;
  disabled?: boolean;
  onFile: (file: File | undefined) => void;
  onChange: (url: string) => void;
  onCaption?: (caption: string) => void;
};

function UploadField({
  label,
  value,
  caption,
  disabled,
  onFile,
  onChange,
  onCaption,
}: UploadFieldProps) {
  return (
    <div className={styles.upload}>
      <span>{label}</span>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className={styles.preview} />
      ) : (
        <div className={styles.placeholder} />
      )}
      <input
        type="file"
        accept="image/*"
        disabled={disabled}
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/uploads/..."
      />
      {onCaption ? (
        <input
          value={caption || ""}
          onChange={(e) => onCaption(e.target.value)}
          placeholder="Caption opcional"
        />
      ) : null}
    </div>
  );
}
