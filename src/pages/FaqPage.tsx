import { useEffect } from 'react';
import Faq from '../home/Faq';

export default function FaqPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="page" style={{ paddingTop: '56px' }}>
      <Faq />
    </div>
  );
}
