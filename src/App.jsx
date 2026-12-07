import { useEffect, useRef, useState } from "react";
import {
  brand,
  clients,
  ecommerceServices,
  eventImages,
  mapEmbedUrl,
  productionItems,
  talentImages,
} from "./data.js";
import { languages, messages } from "./locales.js";

const galleryArrow = "/assets/gallery-arrow.svg";

function SectionHeading({ title, copy, id, accent = true }) {
  return (
    <header className="section-heading" id={id}>
      <h2>{title}</h2>
      {accent && <span className="accent-line" aria-hidden="true" />}
      {copy && <p>{copy}</p>}
    </header>
  );
}

function chunk(items, size) {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, page) =>
    items.slice(page * size, page * size + size),
  );
}

function Gallery({ images, label, text, variant = "portrait" }) {
  const trackRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const isMosaic = variant === "portrait" || variant === "event";
  const pageSize = variant === "portrait" ? 5 : 8;
  const imageSources = images.map((item) => (typeof item === "string" ? item : item.src));

  const move = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = isMosaic
      ? track.clientWidth
      : Math.max(track.clientWidth * 0.78, 280);
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <div className={`gallery gallery--${variant}`}>
      <button
        className="gallery-control gallery-control--previous"
        type="button"
        aria-label={text.previous(label)}
        onClick={() => move(-1)}
      >
        <img src={galleryArrow} alt="" />
      </button>
      <div className={`gallery-track${isMosaic ? " gallery-track--mosaic" : ""}`} ref={trackRef}>
        {isMosaic
          ? chunk(images, pageSize).map((page, pageIndex) => (
              <div className="gallery-page" key={`${label}-${pageIndex}`}>
                {page.map((image, itemIndex) => {
                  const index = pageIndex * pageSize + itemIndex;
                  return (
                    <figure className="gallery-item" key={image}>
                      <button
                        className="gallery-image-button"
                        type="button"
                        aria-label={text.open(label, index + 1)}
                        onClick={() => setLightboxIndex(index)}
                      >
                        <img
                          src={image}
                          alt={text.image(label, index + 1)}
                          loading={index > 3 ? "lazy" : "eager"}
                        />
                      </button>
                    </figure>
                  );
                })}
              </div>
            ))
          : images.map((item, index) => {
              const image = typeof item === "string" ? item : item.src;
              const title = typeof item === "string" ? "" : item.title;
              const description = typeof item === "string" ? "" : item.description;
              return (
                <figure className="gallery-item" key={image} tabIndex={title ? 0 : undefined}>
                  <img
                    src={image}
                    alt={title || text.image(label, index + 1)}
                    lang={title ? "id" : undefined}
                    loading={index > 3 ? "lazy" : "eager"}
                  />
                  {title && (
                    <figcaption className="gallery-hover-info">
                      <div>
                        <h3 lang="id">{title}</h3>
                        <p>{description}</p>
                      </div>
                    </figcaption>
                  )}
                </figure>
              );
            })}
      </div>
      <button
        className="gallery-control gallery-control--next"
        type="button"
        aria-label={text.next(label)}
        onClick={() => move(1)}
      >
        <img src={galleryArrow} alt="" />
      </button>
      <ImageLightbox
        images={imageSources}
        index={lightboxIndex}
        label={label}
        text={text}
        onChange={setLightboxIndex}
      />
    </div>
  );
}

function ImageLightbox({ images, index, label, text, onChange }) {
  const open = index !== null;
  const [zoomed, setZoomed] = useState(false);

  const close = () => {
    setZoomed(false);
    onChange(null);
  };

  const move = (direction) => {
    setZoomed(false);
    onChange((current) => (current + direction + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setZoomed(false);
        onChange(null);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        setZoomed(false);
        onChange(
          (current) => (current + direction + images.length) % images.length,
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [images.length, onChange, open]);

  if (!open) return null;

  return (
    <div
      className="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={text.details(label)}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button
        className="lightbox-close"
        type="button"
        onClick={close}
        aria-label={text.close}
      >
        ×
      </button>
      <button
        className="lightbox-control lightbox-control--previous"
        type="button"
        onClick={() => move(-1)}
        aria-label={text.previousImage}
      >
        <img src={galleryArrow} alt="" />
      </button>
      <div className="lightbox-media">
        <button
          className="lightbox-zoom-button"
          type="button"
          aria-label={zoomed ? text.zoomOut : text.zoomIn}
          aria-pressed={zoomed}
          onClick={() => setZoomed((current) => !current)}
        >
          <img
            className={zoomed ? "is-zoomed" : ""}
            src={images[index]}
            alt={text.image(label, index + 1)}
          />
        </button>
      </div>
      <button
        className="lightbox-control lightbox-control--next"
        type="button"
        onClick={() => move(1)}
        aria-label={text.nextImage}
      >
        <img src={galleryArrow} alt="" />
      </button>
    </div>
  );
}

function VideoModal({ open, onClose, text }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={text.companyVideo}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="video-modal-panel">
        <button className="modal-close" type="button" onClick={onClose}>
          {text.closeVideo}
        </button>
        <video src={brand.heroVideo} controls autoPlay playsInline />
      </div>
    </div>
  );
}

export function App({ language }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const text = messages[language.code];
  const localizedProduction = productionItems.map((item) => ({
    ...item,
    description: text.production.synopses[item.id],
  }));

  return (
    <>
      <a className="skip-link" href="#main-content">
        {text.skip}
      </a>
      <header className="site-header">
        <a className="home-link" href="#top" aria-label={text.home}>
          <img className="brand-logo" src={brand.logo} alt="StarMap" />
        </a>
        <nav className="language-nav" aria-label={text.language}>
          {languages.map((option) => (
            <a
              key={option.code}
              href={option.path}
              lang={option.code}
              hrefLang={option.code}
              aria-label={option.label}
              title={option.label}
              aria-current={option.code === language.code ? "page" : undefined}
            >
              <img src={option.flag} alt="" width="26" height="17" />
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-label={text.intro}>
          <video
            className="hero-video"
            src={brand.heroVideo}
            poster={brand.heroPoster}
            autoPlay
            muted
            loop
            playsInline
          />
          <span className="hero-shade" aria-hidden="true" />
        </section>

        <section className="watch-panel">
          <button className="outline-button" type="button" onClick={() => setVideoOpen(true)}>
            <img src="/assets/play-icon.svg" alt="" />
            {text.watchVideo}
          </button>
          <p>{text.tagline}</p>
        </section>

        <section className="content-section ecommerce-section">
          <SectionHeading id="ecommerce" {...text.ecommerce} />

          <div className="service-list">
            {ecommerceServices.map((service) => (
              <article className="service-row" key={service.id}>
                <div className="service-image">
                  <img src={service.image} alt="" />
                </div>
                <div className="service-copy">
                  <h3>{text.services[service.id].title}</h3>
                  <p>{text.services[service.id].copy}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="grupbeli-heading">
            <a href="https://grupbeli.com/" target="_blank" rel="noreferrer">
              <img src={brand.grupBeliLogo} alt="GrupBeli" />
            </a>
            <span className="accent-line" aria-hidden="true" />
            <p>{text.grupbeli.tagline}</p>
          </div>

          <article className="grupbeli-detail">
            <div className="grupbeli-visual">
              <img src={brand.grupBeliVisual} alt={text.grupbeli.imageAlt} />
            </div>
            <div className="grupbeli-copy">
              {text.grupbeli.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>

          <div
            className="grupbeli-heading agricultural-trade-heading"
            id="agricultural-trade"
          >
            <h3>{text.agriculture.title}</h3>
            <span className="accent-line" aria-hidden="true" />
            <p>{text.agriculture.tagline}</p>
          </div>

          <article className="grupbeli-detail">
            <div className="grupbeli-visual">
              <img
                src={brand.agriculturalTradeVisual}
                alt={text.agriculture.imageAlt}
              />
            </div>
            <div className="grupbeli-copy">
              {text.agriculture.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
        </section>

        <section className="content-section gallery-section production-section">
          <SectionHeading id="production" title={text.production.title} copy={text.production.copy} />
          <Gallery images={localizedProduction} label={text.production.title} text={text.gallery} variant="landscape" />
        </section>

        <section className="content-section gallery-section talent-section">
          <SectionHeading id="talent" {...text.talent} />
          <Gallery images={talentImages} label={text.talent.title} text={text.gallery} />
        </section>

        <section className="content-section gallery-section events-section">
          <SectionHeading id="events" {...text.events} />
          <Gallery images={eventImages} label={text.events.title} text={text.gallery} variant="event" />
        </section>

        <section className="content-section clients-section">
          <SectionHeading id="clients" title={text.clients} accent={false} />
          <div className="client-grid">
            {clients.map(([name, image]) => (
              <div className="client-card" key={name}>
                <img src={image} alt={name} loading="lazy" />
              </div>
            ))}
          </div>
        </section>

        <section className="content-section contact-section">
          <SectionHeading id="contact" title={text.contact} accent={false} />
          <p className="contact-email">
            {text.email} <a href="mailto:admin@billboardid.com">admin@billboardid.com</a>
          </p>
          <a className="outline-button send-button" href="mailto:admin@billboardid.com">
            {text.send}
          </a>
          <div className="map-frame">
            <iframe
              title={text.map}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2035 StarMap · PT SOSIAL KOMERSIL INDONESIA</p>
      </footer>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} text={text} />
    </>
  );
}
