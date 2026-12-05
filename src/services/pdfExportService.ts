import { jsPDF } from 'jspdf';
import { GeneratedStudyNotes } from '../types/eduPath';

export function downloadNotesAsPdf(params: {
  notes: GeneratedStudyNotes;
  subject: string;
  lessonTitle: string;
  videoTitle: string;
  channelName: string;
}) {
  const { notes, subject, lessonTitle, videoTitle, channelName } = params;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 46;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed = 24) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 50;
    }
  };

  const writeWrapped = (
    text: string,
    options: { fontSize?: number; bold?: boolean; color?: [number, number, number]; gapAfter?: number; indent?: number } = {}
  ) => {
    const {
      fontSize = 10.5,
      bold = false,
      color = [30, 41, 59],
      gapAfter = 6,
      indent = 0,
    } = options;
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, maxWidth - indent) as string[];
    const lineHeight = fontSize * 1.42;
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      doc.text(line, margin + indent, y);
      y += lineHeight;
    }
    y += gapAfter;
  };

  // Header Banner
  writeWrapped('EDUPATH AI — Video Study Notes', {
    fontSize: 9.5,
    bold: true,
    color: [91, 33, 182],
    gapAfter: 4,
  });
  writeWrapped(notes.title || lessonTitle, {
    fontSize: 18,
    bold: true,
    color: [11, 17, 32],
    gapAfter: 6,
  });
  writeWrapped(
    `Subject: ${subject}  |  Lesson: ${lessonTitle}  |  Video: ${videoTitle} (${channelName})`,
    { fontSize: 9.5, color: [100, 116, 139], gapAfter: 14 }
  );

  // Overview
  writeWrapped('Overview', { fontSize: 13, bold: true, color: [15, 23, 42], gapAfter: 4 });
  writeWrapped(notes.overview, { fontSize: 10.5, gapAfter: 12 });

  // Sections
  notes.sections.forEach((sec, idx) => {
    ensureSpace(40);
    writeWrapped(`${idx + 1}. ${sec.heading}`, {
      fontSize: 13,
      bold: true,
      color: [91, 33, 182],
      gapAfter: 4,
    });
    writeWrapped(sec.explanation, { fontSize: 10.5, gapAfter: 6 });

    if (sec.keyPoints.length > 0) {
      writeWrapped('Key Points:', { fontSize: 10, bold: true, color: [15, 23, 42], gapAfter: 3 });
      sec.keyPoints.forEach((pt) => {
        writeWrapped(`• ${pt}`, { fontSize: 10, indent: 10, gapAfter: 3 });
      });
      y += 4;
    }

    if (sec.examples.length > 0) {
      writeWrapped('Examples:', { fontSize: 10, bold: true, color: [15, 23, 42], gapAfter: 3 });
      sec.examples.forEach((ex) => {
        writeWrapped(`- ${ex}`, { fontSize: 10, indent: 10, gapAfter: 3 });
      });
      y += 6;
    }
  });

  // Definitions
  if (notes.definitions.length > 0) {
    ensureSpace(36);
    writeWrapped('Important Definitions', { fontSize: 13, bold: true, color: [15, 23, 42], gapAfter: 6 });
    notes.definitions.forEach((def) => {
      writeWrapped(`${def.term}: ${def.meaning}`, { fontSize: 10.5, indent: 8, gapAfter: 4 });
    });
    y += 6;
  }

  // Formulas
  if (notes.formulas.length > 0) {
    ensureSpace(36);
    writeWrapped('Formulas & Explanations', { fontSize: 13, bold: true, color: [15, 23, 42], gapAfter: 6 });
    notes.formulas.forEach((f) => {
      writeWrapped(f.formula, { fontSize: 11, bold: true, color: [91, 33, 182], indent: 8, gapAfter: 2 });
      writeWrapped(`${f.explanation} (Variables: ${f.variables})`, {
        fontSize: 10,
        indent: 8,
        gapAfter: 6,
      });
    });
    y += 4;
  }

  // Q&A
  if (notes.importantQA.length > 0) {
    ensureSpace(36);
    writeWrapped('Important Questions & Answers', {
      fontSize: 13,
      bold: true,
      color: [15, 23, 42],
      gapAfter: 6,
    });
    notes.importantQA.forEach((qa, idx) => {
      writeWrapped(`Q${idx + 1}: ${qa.question}`, { fontSize: 10.5, bold: true, gapAfter: 2 });
      writeWrapped(`A: ${qa.answer}`, { fontSize: 10, indent: 8, gapAfter: 6 });
    });
  }

  // Revision Summary
  if (notes.revisionSummary.length > 0) {
    ensureSpace(36);
    writeWrapped('Quick Revision Summary', {
      fontSize: 13,
      bold: true,
      color: [15, 23, 42],
      gapAfter: 6,
    });
    notes.revisionSummary.forEach((point) => {
      writeWrapped(`• ${point}`, { fontSize: 10.5, indent: 8, gapAfter: 3 });
    });
  }

  const slug = (notes.title || lessonTitle)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  doc.save(`edupath-notes-${slug || 'lesson'}.pdf`);
}
