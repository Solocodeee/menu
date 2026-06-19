import Image from 'next/image'
import RevealSection from '@/components/ui/RevealSection'

const images = [
  { src: '/assets/images/652683568_17945012907134583_726808370567043117_n.jpg', cls: 'tall', alt: 'Stage restaurant ambience' },
  { src: '/assets/images/580565239_1158897019774770_4712314151954769_n.jpg', cls: 'tall', alt: 'Stage dining area' },
  { src: '/assets/images/272448992_233316355660115_3096854125835232549_n.jpg', cls: '', alt: 'Stage restaurant' },
  { src: '/assets/images/572363452_1147033834294422_1533075013400742824_n.jpg', cls: '', alt: 'Stage atmosphere' },
  { src: '/assets/images/489991148_979136011084206_335363016773154783_n.jpg', cls: 'wide', alt: 'Stage Nile view' },
  { src: '/assets/images/597804327_1180111920986613_834398884052568956_n.jpg', cls: '', alt: 'Stage cuisine' },
  { src: '/assets/images/475229910_927674966224247_5807802361751911714_n.jpg', cls: '', alt: 'Stage dishes' },
  { src: '/assets/images/475858029_932156549109422_8621581129279428045_n.jpg', cls: '', alt: 'Stage food' },
  { src: '/assets/images/480188406_936296405368167_5721963678506472576_n.jpg', cls: '', alt: 'Stage restaurant interior' },
  { src: '/assets/images/475994819_932156592442751_6171756117151549534_n.jpg', cls: '', alt: 'Stage experience' },
]

export default function Gallery() {
  return (
    <RevealSection>
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Gallery</span>
          <h2 className="section-title">Moments at Stage</h2>
        </div>
        <div className="gallery-grid">
          {images.map((img, i) => (
            <div className={`gallery-item${img.cls ? ' ' + img.cls : ''}`} key={i}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 800px) 50vw, 25vw"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
