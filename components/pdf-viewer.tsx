'use client';

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = 'https://unpkg.com/pdfjs-dist@5.3.31/legacy/build/pdf.worker.min.mjs';

export default function PDFViewer() {
  const [numPages, setNumPages] = useState<number | null>(null);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-cente">
      <Document
        file={"https://api.slingacademy.com/v1/sample-data/files/text-and-images.pdf"}
        onLoadSuccess={onDocumentLoadSuccess}
        loading="Loading PDF..."
        error="Failed to load PDF"


      >
        {Array.from(new Array(numPages), (el, index) => (
          <Page key={`page_${index + 1}`}
            renderAnnotationLayer
            renderTextLayer
            
            pageNumber={index + 1} />
        ))}
      </Document>
    </div>
  );
}
