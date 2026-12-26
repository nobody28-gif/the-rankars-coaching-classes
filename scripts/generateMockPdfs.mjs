import fs from 'node:fs'
import path from 'node:path'

function escapePdfText(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-')
}

function wrapLine(text, maxChars = 76) {
  const words = String(text).split(' ')
  const lines = []
  let current = ''
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim()
    } else {
      if (current) lines.push(current)
      current = w
    }
  }
  if (current) lines.push(current)
  return lines
}

// Multi-page Canva-styled Question Paper PDF generator with BERANKAR watermark on every page
function buildMultiPageQuestionPaperPdf(paper) {
  const pages = []

  function startNewPage(isFirstPage) {
    const cmds = []
    // Outer page border (#1E3A8A)
    cmds.push('q 0.118 0.227 0.541 RG 1.2 w 24 24 564 744 re S Q')

    if (isFirstPage) {
      // Full Royal Blue Header Banner + Amber Gold Accent Strip
      cmds.push('q 0.118 0.227 0.541 rg 24 686 564 82 re f Q')
      cmds.push('q 0.961 0.620 0.043 rg 24 680 564 6 re f Q')
      cmds.push('BT')
      cmds.push('1 1 1 rg /F2 17 Tf 1 0 0 1 42 740 Tm (THE RANKARS COACHING CLASSES) Tj')
      cmds.push('0.961 0.620 0.043 rg /F2 9.5 Tf 1 0 0 1 42 722 Tm (BUILD RANKARS, BOOST MINDS  |  CALL / WHATSAPP: +91 8820005297) Tj')
      cmds.push('0.878 0.949 0.996 rg /F1 8.8 Tf 1 0 0 1 42 702 Tm (99% HIGH-YIELD BOARD PATTERN QUESTION PAPER  |  10 MCQs + 10 DETAILED Q&A WITH EXPLANATIONS) Tj')
      cmds.push('ET')

      // Metadata Box
      cmds.push('q 0.941 0.976 1.0 rg 0.118 0.227 0.541 RG 0.8 w 40 622 532 46 re B Q')
      cmds.push('BT')
      cmds.push('0.118 0.227 0.541 rg')
      cmds.push(`/F2 10.5 Tf 1 0 0 1 52 650 Tm (CLASS ${paper.classNum}   |   ${paper.board} BOARD   |   SUBJECT: ${paper.subject.toUpperCase()}) Tj`)
      cmds.push('0.200 0.255 0.333 rg')
      cmds.push(`/F1 9 Tf 1 0 0 1 52 633 Tm (Max Marks: ${paper.totalMarks}   |   Time: ${paper.duration}   |   Includes Full Answer Keys & Explanations) Tj`)
      cmds.push('ET')
    } else {
      // Compact Running Header on Pages 2+
      cmds.push('q 0.118 0.227 0.541 rg 24 734 564 34 re f Q')
      cmds.push('q 0.961 0.620 0.043 rg 24 731 564 3 re f Q')
      cmds.push('BT')
      cmds.push('1 1 1 rg')
      cmds.push(`/F2 10 Tf 1 0 0 1 42 747 Tm (THE RANKARS COACHING CLASSES  |  CLASS ${paper.classNum} ${paper.board} ${paper.subject.toUpperCase()}) Tj`)
      cmds.push('ET')
    }

    // Diagonal "BERANKAR" Watermark Stamp on EVERY page (low opacity GS1)
    cmds.push('q')
    cmds.push('/GS1 gs')
    cmds.push('0.118 0.227 0.541 rg')
    cmds.push('BT /F2 68 Tf 0.819 0.574 -0.574 0.819 145 255 Tm (BERANKAR) Tj ET')
    cmds.push('BT /F2 16 Tf 0.819 0.574 -0.574 0.819 205 225 Tm (THE RANKARS COACHING CLASSES) Tj ET')
    cmds.push('Q')

    return { cmds, y: isFirstPage ? 602 : 710 }
  }

  let page = startNewPage(true)

  function ensureSpace(neededHeight) {
    if (page.y - neededHeight < 68) {
      pages.push(page)
      page = startNewPage(false)
    }
  }

  function drawSectionBar(title) {
    ensureSpace(34)
    page.cmds.push(`q 0.118 0.227 0.541 rg 40 ${page.y - 6} 532 20 re f Q`)
    page.cmds.push(`BT 1 1 1 rg /F2 9.5 Tf 1 0 0 1 50 ${page.y} Tm (${escapePdfText(title)}) Tj ET`)
    page.y -= 26
  }

  // SECTION A: 10 SOLID MCQs WITH EXPLANATIONS
  drawSectionBar('SECTION A: 10 HIGH-YIELD MCQs (WITH ANSWERS & EXPLANATIONS)')

  paper.mcqs.forEach((mcq, idx) => {
    const qLines = wrapLine(`Q${idx + 1}. ${mcq.q}`, 74)
    const optLine = `A) ${mcq.options[0]}   B) ${mcq.options[1]}   C) ${mcq.options[2]}   D) ${mcq.options[3]}`
    const optLines = wrapLine(optLine, 80)
    const expLines = wrapLine(`Answer: ${mcq.correct} | Explanation: ${mcq.explanation}`, 82)

    const blockHeight = (qLines.length + optLines.length + expLines.length) * 12 + 16
    ensureSpace(blockHeight)

    qLines.forEach((line, li) => {
      page.cmds.push(`BT 0.059 0.090 0.165 rg /F2 9.4 Tf 1 0 0 1 42 ${page.y} Tm (${escapePdfText(line)}) Tj ET`)
      if (li === 0) {
        page.cmds.push(`BT 0.706 0.325 0.035 rg /F2 8.5 Tf 1 0 0 1 524 ${page.y} Tm ([1 Mark]) Tj ET`)
      }
      page.y -= 12
    })

    optLines.forEach((line) => {
      page.cmds.push(`BT 0.200 0.255 0.333 rg /F1 8.8 Tf 1 0 0 1 52 ${page.y} Tm (${escapePdfText(line)}) Tj ET`)
      page.y -= 11.5
    })

    expLines.forEach((line) => {
      page.cmds.push(`BT 0.016 0.471 0.341 rg /F1 8.8 Tf 1 0 0 1 52 ${page.y} Tm (${escapePdfText(line)}) Tj ET`)
      page.y -= 11.5
    })

    page.y -= 4
    page.cmds.push(`q 0.886 0.910 0.941 RG 0.5 w 42 ${page.y} m 570 ${page.y} l S Q`)
    page.y -= 12
  })

  // SECTION B: 10 SOLID DETAILED QUESTIONS & ANSWERS WITH EXPLANATIONS
  drawSectionBar('SECTION B: 10 DETAILED QUESTIONS & ANSWERS (WITH EXPLANATIONS)')

  paper.detailedQuestions.forEach((item, idx) => {
    const qLines = wrapLine(`Q${idx + 1}. ${item.q}`, 73)
    const aLines = wrapLine(`Detailed Answer: ${item.answer}`, 82)
    const eLines = wrapLine(`Concept Explanation: ${item.explanation}`, 82)

    const blockHeight = (qLines.length + aLines.length + eLines.length) * 12 + 16
    ensureSpace(blockHeight)

    qLines.forEach((line, li) => {
      page.cmds.push(`BT 0.059 0.090 0.165 rg /F2 9.4 Tf 1 0 0 1 42 ${page.y} Tm (${escapePdfText(line)}) Tj ET`)
      if (li === 0) {
        page.cmds.push(`BT 0.706 0.325 0.035 rg /F2 8.5 Tf 1 0 0 1 520 ${page.y} Tm ([${item.marks} Marks]) Tj ET`)
      }
      page.y -= 12
    })

    aLines.forEach((line) => {
      page.cmds.push(`BT 0.200 0.255 0.333 rg /F1 8.8 Tf 1 0 0 1 52 ${page.y} Tm (${escapePdfText(line)}) Tj ET`)
      page.y -= 11.5
    })

    eLines.forEach((line) => {
      page.cmds.push(`BT 0.016 0.471 0.341 rg /F1 8.8 Tf 1 0 0 1 52 ${page.y} Tm (${escapePdfText(line)}) Tj ET`)
      page.y -= 11.5
    })

    page.y -= 4
    page.cmds.push(`q 0.886 0.910 0.941 RG 0.5 w 42 ${page.y} m 570 ${page.y} l S Q`)
    page.y -= 12
  })

  pages.push(page)

  // Add footer bar with page numbers to all pages
  const totalPages = pages.length
  pages.forEach((p, idx) => {
    p.cmds.push('q 0.118 0.227 0.541 rg 24 24 564 30 re f Q')
    p.cmds.push('q 0.961 0.620 0.043 rg 24 54 564 2.5 re f Q')
    p.cmds.push(`BT 1 1 1 rg /F2 8.5 Tf 1 0 0 1 42 36 Tm (THE RANKARS COACHING CLASSES  |  Call / WhatsApp: +91 8820005297) Tj ET`)
    p.cmds.push(`BT 0.961 0.620 0.043 rg /F2 8.5 Tf 1 0 0 1 516 36 Tm (Page ${idx + 1} of ${totalPages}) Tj ET`)
  })

  // Assemble multi-page PDF 1.4 objects
  // Object 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold, 5: GS1 ExtGState
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '', // placeholder for Pages
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    '5 0 obj\n<< /Type /ExtGState /ca 0.09 /CA 0.09 >>\nendobj\n',
  ]

  const pageObjIds = []
  let nextId = 6

  for (const p of pages) {
    const pageId = nextId++
    const contentId = nextId++
    pageObjIds.push(pageId)
    const streamStr = p.cmds.join('\n')

    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /ExtGState << /GS1 5 0 R >> /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    )
    objects.push(
      `${contentId} 0 obj\n<< /Length ${Buffer.byteLength(streamStr, 'utf8')} >>\nstream\n${streamStr}\nendstream\nendobj\n`
    )
  }

  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>\nendobj\n`

  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'))
    pdf += obj
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8')
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n'
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

  return Buffer.from(pdf, 'utf8')
}

// Import TS data logic via a clean helper or dynamic evaluation?
// Since mockPapersData.ts is pure TypeScript, let's generate from the exact same data by stripping types or writing a shared generator.
// Let's use Node's built-in module / quick TS strip for src/data/mockPapersData.ts? Wait: Node 22 supports --experimental-strip-types, OR we can just run `npx vite-node`? No, even simpler: let's import or parse `src/data/mockPapersData.ts` using TypeScript compiler API (`typescript` is already in devDependencies!).
import ts from 'typescript'

const tsCode = fs.readFileSync(path.resolve('src/data/mockPapersData.ts'), 'utf8')
const jsCode = ts.transpileModule(tsCode, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText

const mod = { exports: {} }
const fn = new Function('exports', 'module', jsCode)
fn(mod.exports, mod)
const { CLASS_NUMBERS, BOARDS, getMockPapersFor } = mod.exports

const outDir = path.resolve('public/mock-papers')
fs.mkdirSync(outDir, { recursive: true })
for (const existing of fs.readdirSync(outDir)) {
  fs.unlinkSync(path.join(outDir, existing))
}

let count = 0
for (const classNum of CLASS_NUMBERS) {
  for (const board of BOARDS) {
    const papers = getMockPapersFor(classNum, board)
    for (const paper of papers) {
      const buf = buildMultiPageQuestionPaperPdf({
        classNum: paper.classNumber,
        board: paper.board,
        subject: paper.subject,
        totalMarks: paper.totalMarks,
        duration: paper.duration,
        mcqs: paper.mcqs,
        detailedQuestions: paper.detailedQuestions,
      })
      fs.writeFileSync(path.join(outDir, paper.pdfFileName), buf)
      count++
    }
  }
}

console.log(`Generated ${count} multi-page Canva-styled PDFs (10 MCQs + 10 Detailed Q&A each, with BERANKAR watermark)!`)
