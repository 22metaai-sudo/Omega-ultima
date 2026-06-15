import React from 'react';
import { FileText, Download, Eye, FileSpreadsheet, File as FileIcon } from 'lucide-react';
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import * as XLSX from 'xlsx';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType } from "docx";
import { saveAs } from 'file-saver';

interface OmegaDocumentProps {
  documents: Array<{ type: string; title: string; url?: string; content?: string; data?: any[]; timestamp: Date }>;
}

export const OmegaDocument: React.FC<OmegaDocumentProps> = ({ documents }) => {
  
  const generatePDF = (docData: any) => {
    try {
      const doc = new jsPDF();
      
      // Title
      doc.setFontSize(22);
      doc.setTextColor(0, 242, 255); // Neon Cyan
      doc.text(docData.title || "OMEGA ARCHON DOCUMENT", 10, 20);
      
      // Content
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      const splitText = doc.splitTextToSize(docData.content || "Contenu généré par Omega Archon.", 180);
      doc.text(splitText, 10, 40);
      
      // Table if data exists
      if (docData.data && Array.isArray(docData.data) && docData.data.length > 0) {
        const headers = Object.keys(docData.data[0]);
        const rows = docData.data.map((item: any) => Object.values(item));
        
        (doc as any).autoTable({
          head: [headers],
          body: rows,
          startY: 50 + (splitText.length * 7),
          theme: 'grid',
          headStyles: { fillColor: [0, 242, 255], textColor: [0, 0, 0] }
        });
      }
      
      doc.save(`${(docData.title || 'document').replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      alert("Erreur lors de la génération du PDF. Vérifiez la console.");
    }
  };

  const generateExcel = (docData: any) => {
    if (!docData.data || !Array.isArray(docData.data)) return;
    
    const ws = XLSX.utils.json_to_sheet(docData.data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "OmegaData");
    XLSX.writeFile(wb, `${docData.title || 'document'}.xlsx`);
  };

  const generateWord = async (docData: any) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: docData.title || "OMEGA ARCHON DOCUMENT",
                bold: true,
                size: 32,
                color: "00F2FF",
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: docData.content || "",
                size: 24,
              }),
            ],
          }),
          // Simple table if data exists
          ...(docData.data && Array.isArray(docData.data) && docData.data.length > 0 ? [
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [
                new TableRow({
                  children: Object.keys(docData.data[0]).map(header => 
                    new TableCell({ children: [new Paragraph(header)] })
                  ),
                }),
                ...docData.data.map((row: any) => 
                  new TableRow({
                    children: Object.values(row).map((val: any) => 
                      new TableCell({ children: [new Paragraph(String(val))] })
                    ),
                  })
                )
              ],
            })
          ] : [])
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${docData.title || 'document'}.docx`);
  };

  const handleDownload = (doc: any) => {
    switch (doc.type.toLowerCase()) {
      case 'pdf': generatePDF(doc); break;
      case 'excel': 
      case 'xlsx': generateExcel(doc); break;
      case 'word':
      case 'docx': generateWord(doc); break;
      default: console.error("Type de document non supporté");
    }
  };

  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
      {documents.map((doc, idx) => (
        <div 
          key={idx} 
          className="p-4 rounded-xl bg-black/40 border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all group flex items-center justify-between"
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center text-neon-cyan shrink-0">
              {doc.type.toLowerCase() === 'pdf' ? <FileText size={20} /> : 
               doc.type.toLowerCase().includes('excel') ? <FileSpreadsheet size={20} /> : 
               <FileIcon size={20} />}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">{doc.title}</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">{doc.type}</p>
            </div>
          </div>
          
          <button 
            onClick={() => handleDownload(doc)}
            className="p-2 rounded-lg bg-neon-cyan/20 text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all"
            title="Télécharger"
          >
            <Download size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};
