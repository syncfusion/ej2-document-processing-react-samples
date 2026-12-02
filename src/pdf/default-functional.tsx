/**
* Creates a brochure-style PDF with header, highlighted bullets, two content sections and a footer link.
*/
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    PdfDocument, PdfPageSettings, PdfMargins, PdfPage, PdfGraphics,
    PdfBrush, PdfPen, PdfFont, PdfFontFamily, PdfFontStyle,
    PdfTextWebLinkAnnotation
} from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';
const DefaultFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    /**
     * Function to create the PDF document
     */
    const createPDF = () => {
        // Create a new PDF document and a single page with zero margins
        const pdf: PdfDocument = new PdfDocument();
        const settings: PdfPageSettings = new PdfPageSettings({ margins: new PdfMargins(0) });
        const page: PdfPage = pdf.addPage(settings);
        const g: PdfGraphics = page.graphics;
        // Brushes for coloring various regions (backgrounds, text)
        const gray: PdfBrush = new PdfBrush({ r: 64, g: 64, b: 64 });
        const black: PdfBrush = new PdfBrush({ r: 0, g: 0, b: 0 });
        const white: PdfBrush = new PdfBrush({ r: 255, g: 255, b: 255 });
        const violet: PdfBrush = new PdfBrush({ r: 255, g: 153, b: 255 });
        // Pens for decorative lines separating sections
        const redPen: PdfPen = new PdfPen({ r: 255, g: 0, b: 0 }, 2);
        const violetPen: PdfPen = new PdfPen({ r: 148, g: 0, b: 211 }, 2);
        const greenPen: PdfPen = new PdfPen({ r: 0, g: 128, b: 0 }, 2);
        const bluePen: PdfPen = new PdfPen({ r: 0, g: 0, b: 255 }, 2);
        // Draw background blocks for header, main area and footer region
        g.drawRectangle({ x: 0, y: 0, width: g.clientSize.width, height: g.clientSize.height }, gray);
        g.drawRectangle({ x: 0, y: 0, width: g.clientSize.width, height: 130 }, black);
        g.drawRectangle({ x: 0, y: 400, width: g.clientSize.width, height: g.clientSize.height - 450 }, white);
        // Header: main title and accent rectangle
        const headerFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 35, PdfFontStyle.regular);
        g.drawString('Enterprise', headerFont, { x: 10, y: 20, width: 150, height: 200 }, violet);
        // Violet accent below header title
        g.drawRectangle({ x: 10, y: 63, width: 140, height: 35 }, violet);
        // Subheading to the right of the header title
        const subHeadingFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 16, PdfFontStyle.regular);
        g.drawString('Reporting Solutions', subHeadingFont, { x: 15, y: 70, width: 130, height: 200 }, black);
        // Header bullet points: small highlights under header area
        let yPos = 30;
        const bodyFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 11, PdfFontStyle.regular);
        const bulletHeaderFont: PdfFont = pdf.embedFont(PdfFontFamily.zapfDingbats, 10, PdfFontStyle.regular);
        yPos = drawHeaderPoint(g, 'Develop cloud-ready reporting applications in as little as 20% of the time.', yPos, bulletHeaderFont, bodyFont, white, violet);
        yPos = drawHeaderPoint(g, 'Proven, reliable platform thousands of users over the past 10 years.', yPos, bulletHeaderFont, bodyFont, white, violet);
        yPos = drawHeaderPoint(g, 'Microsoft Excel, Word, Adobe PDF, RDL display and editing.', yPos, bulletHeaderFont, bodyFont, white, violet);
        yPos = drawHeaderPoint(g, 'Why start from scratch? Rely on our dependable solution frameworks', yPos, bulletHeaderFont, bodyFont, white, violet);
        // Body content: larger bullet items in the main content area
        yPos += 105;
        const bulletBodyFont: PdfFont = pdf.embedFont(PdfFontFamily.zapfDingbats, 16, PdfFontStyle.regular);
        const bodyContentFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 17, PdfFontStyle.regular);
        yPos = drawBodyContent(g, 'Deployment-ready framework tailored to your needs.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'Our architects and developers have years of reporting experience.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'Solutions available for web, desktop, and mobile applications.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'Backed by our end-to-end product maintenance infrastructure.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'The quickest path from concept to delivery.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        // Section layout: two-column titled sections with separator lines
        const headerBulletsXposition: number = 45;
        yPos = 350;
        const titleFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 20, PdfFontStyle.regular);
        // Section 1: The Experts (left column)
        g.drawLine(redPen, { x: headerBulletsXposition, y: yPos + 92 }, { x: headerBulletsXposition, y: yPos + 145 });
        g.drawString('The Experts', titleFont, { x: headerBulletsXposition + 10, y: yPos + 90, width: 150, height: 200 }, black);
        g.drawLine(violetPen, { x: headerBulletsXposition + 280, y: yPos + 92 }, { x: headerBulletsXposition + 280, y: yPos + 145 });
        g.drawString('Accurate Estimates', titleFont, { x: headerBulletsXposition + 290, y: yPos + 90, width: 300, height: 200 }, black);
        g.drawString('A substantial number of .NET reporting applications use our frameworks', bodyFont, { x: headerBulletsXposition + 10, y: yPos + 115, width: 250, height: 200 }, black);
        g.drawString('Given our expertise, you can expect estimates to be accurate.', bodyFont, { x: headerBulletsXposition + 290, y: yPos + 115, width: 250, height: 200 }, black);
        // Section 2: Product Licensing (below / right column)
        yPos += 200;
        g.drawLine(greenPen, { x: headerBulletsXposition, y: yPos + 32 }, { x: headerBulletsXposition, y: yPos + 85 });
        g.drawString('Product Licensing', titleFont, { x: headerBulletsXposition + 10, y: yPos + 30, width: 250, height: 200 }, black);
        g.drawLine(bluePen, { x: headerBulletsXposition + 280, y: yPos + 32 }, { x: headerBulletsXposition + 280, y: yPos + 85 });
        g.drawString('About Syncfusion', titleFont, { x: headerBulletsXposition + 290, y: yPos + 30, width: 250, height: 200 }, black);
        g.drawString('Solution packages can be combined with product licensing for great cost savings.', bodyFont, { x: headerBulletsXposition + 10, y: yPos + 55, width: 250, height: 200 }, black);
        g.drawString('Syncfusion has more than 7,000 customers including large financial institutions and Fortune 100 companies.', bodyFont, { x: headerBulletsXposition + 290, y: yPos + 55, width: 250, height: 200 }, black);
        // Footer: trademark note and clickable web link
        const footerFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 8, PdfFontStyle.italic);
        g.drawString('All trademarks mentioned belong to their owners.', footerFont, { x: 10, y: g.clientSize.height - 30, width: 250, height: 200 }, white);
        const annot: PdfTextWebLinkAnnotation = new PdfTextWebLinkAnnotation(
            { x: g.clientSize.width - 100, y: g.clientSize.height - 30, width: 70, height: 10 },
            { r: 255, g: 255, b: 255 },
            null,
            0,
            { text: 'www.syncfusion.com', font: footerFont, url: 'http://www.syncfusion.com' }
        );
        page.annotations.add(annot);
        // Save PDF to file and dispose the document
        pdf.save('Sample.pdf');
        pdf.destroy();
    }
    /**
     * Draw a bullet header point in PDF
     */
    const drawHeaderPoint = (
        g: PdfGraphics,
        text: string,
        y: number,
        bulletFont: PdfFont,
        bodyFont: PdfFont,
        white: PdfBrush,
        violet: PdfBrush
    ): number => {
        g.drawString('l', bulletFont, { x: 220, y: y, width: 100, height: 100 }, violet);
        g.drawString(text, bodyFont, { x: 240, y: y, width: 400, height: 100 }, white);
        return y + 15;
    }
    /**
     * Draw a bullet body content in PDF
     */
    const drawBodyContent = (
        g: PdfGraphics,
        text: string,
        y: number,
        bulletBodyFont: PdfFont,
        bodyFont: PdfFont,
        white: PdfBrush,
        violet: PdfBrush
    ): number => {
        g.drawString('3', bulletBodyFont, { x: 35, y: y, width: 100, height: 100 }, violet);
        g.drawString(text, bodyFont, { x: 60, y: y, width: 500, height: 100 }, white);
        return y + 25;
    }
    return (
        <div>
            {/* Control section with button */}
            <div className="control-section">
                <div className="tablediv" style={{ fontSize: '14px' }}>
                    <div className="rowdiv">
                        <div className="celldiv">
                            <table width="100%">
                                <tbody>
                                    <tr>
                                        <td>
                                            Click the button to view a PDF document generated by JavaScript PDF Library. Please note
                                            that Adobe Reader or its equivalent is required to view the resultant document.
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left">
                                            <br />
                                            <ButtonComponent
                                                id="successbtn"
                                                cssClass="e-btn"
                                                content="Generate PDF"
                                                style={{ width: '150px', textTransform: 'capitalize' }}
                                                onClick={createPDF}
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div id="action-description" style={{ marginBottom: '10px' }}>
                <p>This sample demonstrates how to create a simple PDF document with text and images.</p>
            </div>
            <div id="description">
                <p>This sample demonstrates the essential features of the Syncfusion JavaScript PDF Library for creating PDF
                    documents programmatically. It showcases how to create a new PDF document, add pages, insert formatted text,
                    include images, and save the document. This provides a foundation for building more complex documents such as
                    reports, invoices, receipts, certificates, and forms.</p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Document creation</strong> - Create new PDF documents from scratch with a simple and intuitive API.</li>
                    <li><strong>Page management</strong> - Add multiple pages to documents with customizable sizes and orientations.</li>
                    <li><strong>Text formatting</strong> - Insert and format text with various fonts, sizes, colors, and styles.</li>
                    <li><strong>Image insertion</strong> - Add images to PDF documents with support for scaling, positioning, and transparency.</li>
                    <li><strong>Content positioning</strong> - Precisely control the placement of text and images on pages using coordinates.</li>
                    <li><strong>Document saving</strong> - Save and export PDF documents to files with various compression options.</li>
                    <li><strong>Content enhancement</strong> - Add shapes, graphical elements, and visual styling to enhance PDF documents with rich visual content.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/overview">Getting
                        Started</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-document">Creating
                        PDF Documents</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text">Working
                        with Text</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images">Working
                        with Images</a></li>
                </ul>

                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                        PDF Library API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                        Library Overview</a></li>
                </ul>
            </div>
        </div>
    );
}
export default DefaultFunctional;