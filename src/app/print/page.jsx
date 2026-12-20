import PrintGallery from '@/components/PrintGallery';
import print from '@/data/print.json';

export const metadata = { title: 'Print', description: 'Print and editorial photography by CucumberSalt — fashion, automobile, beauty, lifestyle and commercial.', alternates: { canonical: '/print/' } };

export default function Print() {
  return (
    <div className="page active">
      <div className="page-header">
        <p className="eyebrow">Portfolio</p>
        <h1 className="page-title"><em>Print</em></h1>
      </div>
      <PrintGallery items={print} />
    </div>
  );
}
