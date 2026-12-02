/**
 * Creates a brochure-style PDF with header, highlighted bullets, two content sections and a footer link.
 */
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDocument, PdfPageSettings, PdfMargins, PdfBrush, PdfPen, PdfFontFamily, PdfFontStyle, PdfTextWebLinkAnnotation } from '@syncfusion/ej2-pdf';
export class Default extends SampleBase {
    constructor() {
        super(...arguments);
        /**
         * Function to generate the PDF document
         * Creates document, draws layout (background/header/body/sections), adds footer link and saves file.
         */
        this.createPDF = () => {
            // Create PDF document and page with zero margins
            const pdf = new PdfDocument();
            const settings = new PdfPageSettings({ margins: new PdfMargins(0) });
            const page = pdf.addPage(settings);
            const g = page.graphics;
            // Brushes for coloring text and shapes (background, accents, body)
            const gray = new PdfBrush({ r: 64, g: 64, b: 64 });
            const black = new PdfBrush({ r: 0, g: 0, b: 0 });
            const white = new PdfBrush({ r: 255, g: 255, b: 255 });
            const violet = new PdfBrush({ r: 255, g: 153, b: 255 });
            // Pens for decorative lines separating sections
            const redPen = new PdfPen({ r: 255, g: 0, b: 0 }, 2);
            const violetPen = new PdfPen({ r: 148, g: 0, b: 211 }, 2);
            const greenPen = new PdfPen({ r: 0, g: 128, b: 0 }, 2);
            const bluePen = new PdfPen({ r: 0, g: 0, b: 255 }, 2);
            // Draw background blocks for header, main area and footer region
            g.drawRectangle({ x: 0, y: 0, width: g.clientSize.width, height: g.clientSize.height }, gray);
            g.drawRectangle({ x: 0, y: 0, width: g.clientSize.width, height: 130 }, black);
            g.drawRectangle({ x: 0, y: 400, width: g.clientSize.width, height: g.clientSize.height - 450 }, white);
            // Header: main title and accent rectangle
            const headerFont = pdf.embedFont(PdfFontFamily.timesRoman, 35, PdfFontStyle.regular);
            g.drawString('Enterprise', headerFont, { x: 10, y: 20, width: 150, height: 200 }, violet);
            // Violet accent below header title
            g.drawRectangle({ x: 10, y: 63, width: 140, height: 35 }, violet);
            // Subheading to the right of the header title
            const subHeadingFont = pdf.embedFont(PdfFontFamily.timesRoman, 16, PdfFontStyle.regular);
            g.drawString('Reporting Solutions', subHeadingFont, { x: 15, y: 70, width: 130, height: 200 }, black);
            // Header bullet points: small highlights under header area
            let yPos = 30;
            const bodyFont = pdf.embedFont(PdfFontFamily.timesRoman, 11, PdfFontStyle.regular);
            const bulletHeaderFont = pdf.embedFont(PdfFontFamily.zapfDingbats, 10, PdfFontStyle.regular);
            // Draw multiple header points (bulleted highlights)
            yPos = this.drawHeaderPoint(g, 'Develop cloud-ready reporting applications in as little as 20% of the time.', yPos, bulletHeaderFont, bodyFont, white, violet);
            yPos = this.drawHeaderPoint(g, 'Proven, reliable platform thousands of users over the past 10 years.', yPos, bulletHeaderFont, bodyFont, white, violet);
            yPos = this.drawHeaderPoint(g, 'Microsoft Excel, Word, Adobe PDF, RDL display and editing.', yPos, bulletHeaderFont, bodyFont, white, violet);
            yPos = this.drawHeaderPoint(g, 'Why start from scratch? Rely on our dependable solution frameworks', yPos, bulletHeaderFont, bodyFont, white, violet);
            // Body content: larger bullet items in the main content area
            yPos += 105;
            const bulletBodyFont = pdf.embedFont(PdfFontFamily.zapfDingbats, 16, PdfFontStyle.regular);
            const bodyContentFont = pdf.embedFont(PdfFontFamily.timesRoman, 17, PdfFontStyle.regular);
            // Draw main content bullet lines
            yPos = this.drawBodyContent(g, 'Deployment-ready framework tailored to your needs.', yPos, bulletBodyFont, bodyContentFont, white, violet);
            yPos = this.drawBodyContent(g, 'Our architects and developers have years of reporting experience.', yPos, bulletBodyFont, bodyContentFont, white, violet);
            yPos = this.drawBodyContent(g, 'Solutions available for web, desktop, and mobile applications.', yPos, bulletBodyFont, bodyContentFont, white, violet);
            yPos = this.drawBodyContent(g, 'Backed by our end-to-end product maintenance infrastructure.', yPos, bulletBodyFont, bodyContentFont, white, violet);
            yPos = this.drawBodyContent(g, 'The quickest path from concept to delivery.', yPos, bulletBodyFont, bodyContentFont, white, violet);
            // Section layout: two-column titled sections with separator lines
            const headerBulletsXposition = 45;
            yPos = 350;
            const titleFont = pdf.embedFont(PdfFontFamily.timesRoman, 20, PdfFontStyle.regular);
            // Section 1: The Experts (left column) with decorative line and description
            g.drawLine(redPen, { x: headerBulletsXposition, y: yPos + 92 }, { x: headerBulletsXposition, y: yPos + 145 });
            g.drawString('The Experts', titleFont, { x: headerBulletsXposition + 10, y: yPos + 90, width: 150, height: 200 }, black);
            g.drawLine(violetPen, { x: headerBulletsXposition + 280, y: yPos + 92 }, { x: headerBulletsXposition + 280, y: yPos + 145 });
            g.drawString('Accurate Estimates', titleFont, { x: headerBulletsXposition + 290, y: yPos + 90, width: 300, height: 200 }, black);
            g.drawString('A substantial number of .NET reporting applications use our frameworks', bodyFont, { x: headerBulletsXposition + 10, y: yPos + 115, width: 250, height: 200 }, black);
            g.drawString('Given our expertise, you can expect estimates to be accurate.', bodyFont, { x: headerBulletsXposition + 290, y: yPos + 115, width: 250, height: 200 }, black);
            // Section 2: Product Licensing (right column)
            yPos += 200;
            g.drawLine(greenPen, { x: headerBulletsXposition, y: yPos + 32 }, { x: headerBulletsXposition, y: yPos + 85 });
            g.drawString('Product Licensing', titleFont, { x: headerBulletsXposition + 10, y: yPos + 30, width: 250, height: 200 }, black);
            g.drawLine(bluePen, { x: headerBulletsXposition + 280, y: yPos + 32 }, { x: headerBulletsXposition + 280, y: yPos + 85 });
            g.drawString('About Syncfusion', titleFont, { x: headerBulletsXposition + 290, y: yPos + 30, width: 250, height: 200 }, black);
            g.drawString('Solution packages can be combined with product licensing for great cost savings.', bodyFont, { x: headerBulletsXposition + 10, y: yPos + 55, width: 250, height: 200 }, black);
            g.drawString('Syncfusion has more than 7,000 customers including large financial institutions and Fortune 100 companies.', bodyFont, { x: headerBulletsXposition + 290, y: yPos + 55, width: 250, height: 200 }, black);
            // Footer: trademark note and clickable web link
            const footerFont = pdf.embedFont(PdfFontFamily.timesRoman, 8, PdfFontStyle.italic);
            g.drawString('All trademarks mentioned belong to their owners.', footerFont, { x: 10, y: g.clientSize.height - 30, width: 250, height: 200 }, white);
            const annot = new PdfTextWebLinkAnnotation({ x: g.clientSize.width - 100, y: g.clientSize.height - 30, width: 70, height: 10 }, { r: 255, g: 255, b: 255 }, null, 0, { text: 'www.syncfusion.com', font: footerFont, url: 'http://www.syncfusion.com' });
            page.annotations.add(annot);
            // Save the PDF to disk and release resources
            pdf.save('Sample.pdf');
            pdf.destroy();
        };
    }
    // Render UI: provides a button to generate the sample PDF
    render() {
        return (<div>
                {/* Control section with Generate PDF button */}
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
                                                <ButtonComponent id="successbtn" cssClass="e-btn" content="Generate PDF" style={{ width: '150px', textTransform: 'capitalize' }} onClick={this.createPDF}/>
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
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/overview">Getting
                            Started</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-document">Creating
                            PDF Documents</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text">Working
                            with Text</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images">Working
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
            </div>);
    }
    /**
     * Draws a bullet header point in PDF
     * Renders a small bullet glyph and associated text, returns updated y position.
     */
    drawHeaderPoint(g, text, y, bulletFont, bodyFont, white, violet) {
        // Draw bullet glyph and text side-by-side
        g.drawString('l', bulletFont, { x: 220, y: y, width: 100, height: 100 }, violet);
        g.drawString(text, bodyFont, { x: 240, y: y, width: 400, height: 100 }, white);
        return y + 15; // next line Y position
    }
    /**
     * Draws a bullet body content in PDF
     * Renders a larger bullet glyph and the main content line, returns next y.
     */
    drawBodyContent(g, text, y, bulletBodyFont, bodyFont, white, violet) {
        // Draw large bullet and the paragraph text
        g.drawString('3', bulletBodyFont, { x: 35, y: y, width: 100, height: 100 }, violet);
        g.drawString(text, bodyFont, { x: 60, y: y, width: 500, height: 100 }, white);
        return y + 25; // next line Y position
    }
}
