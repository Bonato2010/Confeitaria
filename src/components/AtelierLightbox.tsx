import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import './AtelierLightbox.css';

export interface LightboxSlide {
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

interface AtelierLightboxProps {
  open: boolean;
  index: number;
  slides: LightboxSlide[];
  onClose: () => void;
}

export function AtelierLightbox({ open, index, slides, onClose }: AtelierLightboxProps) {
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Zoom, Captions]}
      zoom={{
        maxZoomPixelRatio: 2.5,
        scrollToZoom: true,
      }}
      captions={{
        descriptionTextAlign: 'center',
      }}
      controller={{
        closeOnBackdropClick: true,
      }}
      className="atelier-lightbox"
    />
  );
}
