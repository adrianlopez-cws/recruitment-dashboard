import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'

export async function exportReportPDF(elementRef, filename = 'CompensationReport.pdf') {
  const element = elementRef.current
  if (!element) return

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

  const pdfWidth = pdf.internal.pageSize.getWidth()   // 210mm
  const pdfHeight = pdf.internal.pageSize.getHeight() // 297mm

  const imgWidthPx = canvas.width
  const imgHeightPx = canvas.height

  // How many canvas pixels fit in one A4 page height
  const pageHeightPx = (pdfHeight * imgWidthPx) / pdfWidth

  let yOffset = 0
  let pageIndex = 0

  while (yOffset < imgHeightPx) {
    if (pageIndex > 0) pdf.addPage()

    // The rendered image height in mm for the full image
    const totalImgHeightMm = (imgHeightPx * pdfWidth) / imgWidthPx
    // Y position offset in mm
    const yMm = -(yOffset * pdfWidth) / imgWidthPx

    pdf.addImage(imgData, 'PNG', 0, yMm, pdfWidth, totalImgHeightMm)

    yOffset += pageHeightPx
    pageIndex++
  }

  pdf.save(filename)
}
