const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80',
    alt: 'Children playing and learning together in a bright classroom',
  },
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
    alt: 'Diverse group of young children working and playing together',
  },
  {
    src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&q=80',
    alt: 'Young child in a classroom, curious and engaged',
  },
  {
    src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&q=80',
    alt: 'Children in a bright, colourful kindergarten classroom',
  },
  {
    src: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=600&q=80',
    alt: 'Young children reading and exploring books together',
  },
  {
    src: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80',
    alt: 'Diverse toddlers playing and learning in a nursery setting',
  },
  {
    src: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
    alt: 'Children engaged in creative activities in a classroom',
  },
  {
    src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&q=80',
    alt: 'Young child with a big smile in a playful learning space',
  },
  {
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80',
    alt: 'Cheerful learning space with toys and books for young children',
  },
  {
    src: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=80',
    alt: 'Diverse toddlers in a kindergarten setting',
  },
  {
    src: 'https://images.unsplash.com/photo-1568642176988-aa43c55730f6?w=600&q=80',
    alt: 'Children playing together outdoors, friendship and fun',
  },
  {
    src: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&q=80',
    alt: 'Child reading a book in a cosy corner',
  },
]

export default function Gallery() {
  return (
    <div className="page gallery-page">
      <section className="section page-hero">
        <div className="container">
          <h1>Gallery</h1>
          <p className="lead">
            A peek into our world—playful moments, diverse little faces, and the joy of learning at Nissi Academy.
          </p>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="gallery-grid">
            {galleryImages.map((item, index) => (
              <figure key={index} className="gallery-item">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        .page { padding-bottom: var(--space-2xl); }
        .section { padding: var(--space-2xl) var(--space-md); }
        .container { max-width: 1200px; margin: 0 auto; }
        .page-hero {
          background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-bg) 100%);
        }
        .page-hero h1 { color: var(--color-primary-dark); text-align: center; }
        .lead {
          font-size: 1.2rem;
          color: var(--color-text-soft);
          text-align: center;
          max-width: 560px;
          margin: 0 auto;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-md);
        }
        @media (min-width: 640px) {
          .gallery-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (min-width: 900px) {
          .gallery-grid { grid-template-columns: repeat(4, 1fr); gap: var(--space-lg); }
        }
        .gallery-item {
          margin: 0;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-soft);
          aspect-ratio: 1;
          background: var(--color-sky);
        }
        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .gallery-item:hover img {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  )
}
