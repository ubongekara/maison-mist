import { Intro, BeforeAfter, bathroomBeforeAfter, sofaBeforeAfter, livingRoomBeforeAfter, toiletCleaning, sinkCleaning, kitchenCleaning } from '../site/shared.jsx';

export default function Gallery() {
  const images = [
    [bathroomBeforeAfter, "Bathroom before and after cleaning"],
    [sofaBeforeAfter, "Sofa before and after upholstery cleaning"],
    [livingRoomBeforeAfter, "Living room before and after cleaning"],
    [toiletCleaning, "Cleaner washing a bathroom floor"],
    [sinkCleaning, "Sink being scrubbed during a clean"],
    [kitchenCleaning, "Kitchen prepared for a detailed clean"],
  ];
  return (
    <>
      <section className="page-section">
        <Intro
          eyebrow="Room to breathe"
          title="The beauty of a fresh space"
          text="A fresh space makes a difference."
        />
        <div className="gallery-grid">
          {images.map(([photo, alt]) => (
            <img
              key={photo}
              src={photo}
              alt={alt}
              loading="lazy"
            />
          ))}
        </div>
      </section>
      <BeforeAfter />
    </>
  );
}

