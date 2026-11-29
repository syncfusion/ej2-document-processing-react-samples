/**
 * PDF Header and Footer Sample
 * Demonstrates creating PDF documents with custom headers, footers, and styled content.
 */

import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfBitmap, PdfBrush, PdfDocument, PdfFontFamily, PdfFontStyle, PdfPage, PdfPageTemplateElement, PdfPen, PdfStandardFont, PdfStringFormat, PdfTextAlignment, PdfVerticalAlignment, Rectangle } from '@syncfusion/ej2-pdf';

// Interface for parsed content lines with type and text
interface ContentLine {
    type: string;
    text: string;
}

/**
 * Retrieves the actual client bounds of a PDF page
 * @param page - The PDF page
 * @returns Rectangle with page boundaries
 */
function getClientBounds(page: PdfPage): Rectangle {
    const bounds: number[] = page._getActualBounds(page._pageSettings);
    return {
        x: bounds[0],
        y: bounds[1],
        width: bounds[2],
        height: bounds[3]
    };
}
/**
 * Fetches text content from a remote file
 * @param filePath - URL path to the text file
 * @returns Fetched text content
 */
async function fetchTextContent(filePath: string): Promise<string> {
    const response: Response = await fetch(filePath, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error(
            `Failed to load text from ${filePath}: ${response.status} ${response.statusText}`
        );
    }
    return response.text();
}

/**
 * Fetches image from URL and converts to Uint8Array
 * @param imagePath - URL path to the image
 * @returns Image data as Uint8Array
 */
async function fetchImageAsUint8Array(imagePath: string): Promise<Uint8Array> {
    const response: Response = await fetch(imagePath, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error(
            `Failed to load image from ${imagePath}: ${response.status} ${response.statusText}`
        );
    }
    const arrayBuffer: ArrayBuffer = await response.arrayBuffer();
    return new Uint8Array(arrayBuffer);
}
/**
 * Parses content into structured pages with line types
 * Splits by [PAGE] markers and extracts content types from [TYPE] prefixes
 * @param content - Raw text content
 * @returns Array of pages containing structured content lines
 */
function parsePages(content: string): ContentLine[][] {
    return content
        .split('[PAGE]')
        .map((part: string) => part.trim())
        .filter((part: string) => part.length > 0)
        .map((part: string) => 
            part
                .split(/\r?\n/)
                .map((line: string) => line.trim())
                .filter((line: string) => line.length > 0)
                .map((line: string): ContentLine => {
                    const match = line.match(/^\[([A-Z_]+)\](.*)$/);
                    return match
                        ? { type: match[1], text: match[2].trim() }
                        : { type: 'BODY', text: line };
                })
        );
}
export class HeaderAndFooter extends React.Component {
    private successBtnRef = React.createRef<ButtonComponent>();

    /**
     * Creates a PDF document with headers, footers, and formatted content
     */
    public createHeadersAndFooters = async (): Promise<void> => {
        const document: PdfDocument = new PdfDocument();
        try {
            // Fetch resources
            const imageBytes: Uint8Array = await fetchImageAsUint8Array(
                'https://document.syncfusion.com/content/pdf-resources/Organized_work.png'
            );
            const content: string = await fetchTextContent(
                'https://document.syncfusion.com/content/pdf-resources/Organized_work.txt'
            );

            // Parse page sections
            const pageSections: ContentLine[][] = parsePages(content);
            if (pageSections.length !== 4) {
                throw new Error(`Expected 4 page sections, but found ${pageSections.length}.`);
            }

            // Set document metadata
            document.setDocumentInformation({
                title: 'Effective Work Planning',
                author: 'Documentation Team',
                subject: 'Strategies for planning, coordination, and continuous improvement',
                keywords: 'planning, coordination, quality, risk, improvement',
                creator: 'PDF Header and Footer Sample',
                producer: 'PDF Document Generator',
                language: 'en-us'
            });

            // Initialize page properties
            const firstPage: PdfPage = document.addPage();
            const pageBounds: Rectangle = getClientBounds(firstPage);
            const pageWidth: number = pageBounds.width;
            const headerHeight: number = 72;
            const footerHeight: number = 42;

            // Define color brushes
            const navyBrush = new PdfBrush({ r: 28, g: 53, b: 86 });
            const blueBrush = new PdfBrush({ r: 35, g: 65, b: 110 });
            const orangeBrush = new PdfBrush({ r: 232, g: 142, b: 45 });
            const pageBrush = new PdfBrush({ r: 239, g: 244, b: 249 });
            const whiteBrush = new PdfBrush({ r: 255, g: 255, b: 255 });
            const blackBrush = new PdfBrush({ r: 25, g: 35, b: 45 });
            const grayBrush = new PdfBrush({ r: 85, g: 95, b: 105 });
            const lightBlueBrush = new PdfBrush({ r: 230, g: 238, b: 247 });
            const highlightBrush = new PdfBrush({ r: 250, g: 244, b: 232 });
            const subtitleBrush = new PdfBrush({ r: 205, g: 218, b: 232 });

            // Define drawing pens
            const whitePen = new PdfPen({ r: 255, g: 255, b: 255 }, 1);
            const bluePen = new PdfPen({ r: 35, g: 65, b: 110 }, 1);
            const checkpointPen = new PdfPen({ r: 35, g: 65, b: 110 }, 3);

            // Setup header template and formatting
            const header = new PdfPageTemplateElement({
                width: pageWidth,
                height: headerHeight
            });
            const headerTitleFont = new PdfStandardFont(
                PdfFontFamily.helvetica,
                15,
                PdfFontStyle.bold
            );
            const headerSubtitleFont = new PdfStandardFont(
                PdfFontFamily.helvetica,
                8
            );
            const headerFormat = new PdfStringFormat();
            headerFormat.alignment = PdfTextAlignment.left;
            headerFormat.lineAlignment = PdfVerticalAlignment.middle;

            // Draw header background and content
            header.graphics.drawRectangle(
                { x: 0, y: 0, width: pageWidth, height: headerHeight },
                navyBrush
            );
            header.graphics.drawRectangle(
                { x: pageWidth - 112, y: 0, width: 112, height: headerHeight },
                orangeBrush
            );
            header.graphics.drawImage(
                new PdfBitmap(imageBytes),
                { x: pageWidth - 91, y: 7, width: 58, height: 58 }
            );
            header.graphics.drawString(
                'Effective Work Planning',
                headerTitleFont,
                { x: 28, y: 13, width: pageWidth - 165, height: 24 },
                whiteBrush,
                headerFormat
            );
            header.graphics.drawString(
                'Strategies for Planning, Coordination, and Continuous Improvement',
                headerSubtitleFont,
                { x: 28, y: 39, width: pageWidth - 165, height: 15 },
                subtitleBrush,
                headerFormat
            );
            header.graphics.drawLine(
                whitePen,
                { x: 28, y: headerHeight - 8 },
                { x: pageWidth - 135, y: headerHeight - 8 }
            );
            document.template.top = { template: header };

            // Create pages for each section
            const pages: PdfPage[] = [firstPage];
            for (let index = 1; index < pageSections.length; index++) {
                pages.push(document.addPage());
            }

            // Define fonts for different content types
            const footerFont = new PdfStandardFont(PdfFontFamily.helvetica, 8);
            const sectionFont = new PdfStandardFont(PdfFontFamily.helvetica, 8, PdfFontStyle.bold);
            const bodyFont = new PdfStandardFont(PdfFontFamily.helvetica, 10);
            const boldFont = new PdfStandardFont(PdfFontFamily.helvetica, 10, PdfFontStyle.bold);
            const italicFont = new PdfStandardFont(PdfFontFamily.helvetica, 10, PdfFontStyle.italic);
            const underlineFont = new PdfStandardFont(PdfFontFamily.helvetica, 10, PdfFontStyle.underline);
            const pageTitleFont = new PdfStandardFont(PdfFontFamily.helvetica, 17, PdfFontStyle.bold);
            const headingFont = new PdfStandardFont(PdfFontFamily.helvetica, 12, PdfFontStyle.bold);
            const checkpointFont = new PdfStandardFont(PdfFontFamily.helvetica, 9, PdfFontStyle.italic);
            const pageIndexFont = new PdfStandardFont(PdfFontFamily.helvetica, 12, PdfFontStyle.bold);

            // Define text formatting styles
            const pageNumberFormat = new PdfStringFormat();
            pageNumberFormat.alignment = PdfTextAlignment.right;
            pageNumberFormat.lineAlignment = PdfVerticalAlignment.middle;
            const bodyFormat = new PdfStringFormat();
            bodyFormat.alignment = PdfTextAlignment.justify;
            const leftFormat = new PdfStringFormat(PdfTextAlignment.left);

            // Draw page backgrounds, decorations, and footers
            pages.forEach((currentPage: PdfPage, pageIndex: number) => {
                const graphics = currentPage.graphics;
                const clientWidth = graphics.clientSize.width;
                const clientHeight = graphics.clientSize.height;
                const footerY = clientHeight - footerHeight;

                // Page background
                graphics.drawRectangle(
                    { x: 0, y: 0, width: clientWidth, height: clientHeight },
                    pageBrush
                );
                // Content area
                graphics.drawRectangle(
                    { x: 20, y: 12, width: clientWidth - 40, height: footerY - 18 },
                    whiteBrush
                );
                // Side accent bar
                graphics.drawRectangle(
                    { x: 20, y: 12, width: 9, height: footerY - 18 },
                    navyBrush
                );
                // Page number badge
                graphics.drawRectangle(
                    { x: clientWidth - 76, y: 12, width: 56, height: 25 },
                    orangeBrush
                );
                graphics.drawString(
                    `0${pageIndex + 1}`,
                    pageIndexFont,
                    { x: clientWidth - 66, y: 16, width: 36, height: 15 },
                    whiteBrush,
                    leftFormat
                );

                // Footer background
                graphics.drawRectangle(
                    { x: 0, y: footerY, width: clientWidth, height: footerHeight },
                    navyBrush
                );
                graphics.drawRectangle(
                    { x: 0, y: footerY, width: 10, height: footerHeight },
                    orangeBrush
                );
                // Footer text
                graphics.drawString(
                    'Effective Work Planning',
                    footerFont,
                    { x: 25, y: footerY + 12, width: 190, height: 18 },
                    whiteBrush
                );
                graphics.drawString(
                    `Page ${pageIndex + 1} of ${pages.length}`,
                    footerFont,
                    { x: clientWidth - 125, y: footerY + 12, width: 100, height: 18 },
                    whiteBrush,
                    pageNumberFormat
                );
            });

            // Populate pages with parsed content
            pageSections.forEach((lines: ContentLine[], pageIndex: number) => {
                const currentPage = pages[pageIndex];
                const contentX = 47;
                const contentWidth = pageWidth - 94;
                let y = 24;

                // Draw section header
                currentPage.graphics.drawRectangle(
                    { x: contentX, y: y, width: 92, height: 18 },
                    orangeBrush
                );
                currentPage.graphics.drawString(
                    `SECTION ${pageIndex + 1}`,
                    sectionFont,
                    { x: contentX + 8, y: y + 3, width: 76, height: 12 },
                    whiteBrush,
                    leftFormat
                );
                y += 31;

                // Process each line in the section
                lines.forEach((line: ContentLine) => {
                    // Set default styling
                    let font: PdfStandardFont = bodyFont;
                    let brush: PdfBrush = blackBrush;
                    let height = 38;
                    let spacing = 7;
                    let format: PdfStringFormat = bodyFormat;

                    // Apply type-specific styling
                    switch (line.type) {
                        case 'PAGE_TITLE':
                            font = pageTitleFont;
                            brush = blueBrush;
                            height = 30;
                            spacing = 10;
                            format = leftFormat;
                            break;
                        case 'HEADING':
                            font = headingFont;
                            brush = blueBrush;
                            height = 23;
                            spacing = 5;
                            format = leftFormat;
                            break;
                        case 'BOLD':
                            font = boldFont;
                            height = 30;
                            break;
                        case 'ITALIC':
                            font = italicFont;
                            brush = grayBrush;
                            height = 30;
                            break;
                        case 'UNDERLINE':
                            font = underlineFont;
                            height = 30;
                            break;
                        case 'INTRO':
                            font = italicFont;
                            brush = grayBrush;
                            height = 42;
                            spacing = 11;
                            break;
                        case 'CHECKPOINT':
                            font = checkpointFont;
                            brush = blueBrush;
                            height = 45;
                            spacing = 10;
                            break;
                        default:
                            height = 42;
                            break;
                    }

                    // Render content with styling based on type
                    if (line.type === 'HEADING') {
                        // Heading with left accent bar
                        currentPage.graphics.drawRectangle(
                            { x: contentX, y: y + 2, width: 4, height: height - 4 },
                            orangeBrush
                        );
                        currentPage.graphics.drawString(
                            line.text,
                            font,
                            { x: contentX + 12, y: y, width: contentWidth - 12, height: height },
                            brush,
                            format
                        );
                    } else if (line.type === 'CHECKPOINT') {
                        // Checkpoint with background and left border
                        currentPage.graphics.drawRectangle(
                            { x: contentX, y: y, width: contentWidth, height: height },
                            lightBlueBrush
                        );
                        currentPage.graphics.drawLine(
                            checkpointPen,
                            { x: contentX, y: y },
                            { x: contentX, y: y + height }
                        );
                        currentPage.graphics.drawString(
                            line.text,
                            font,
                            { x: contentX + 13, y: y + 6, width: contentWidth - 26, height: height - 12 },
                            brush,
                            format
                        );
                    } else if (line.type === 'BOLD') {
                        // Bold text with highlight background
                        currentPage.graphics.drawRectangle(
                            { x: contentX, y: y, width: contentWidth, height: height },
                            highlightBrush
                        );
                        currentPage.graphics.drawString(
                            line.text,
                            font,
                            { x: contentX + 11, y: y + 4, width: contentWidth - 22, height: height - 8 },
                            brush,
                            format
                        );
                    } else {
                        // Regular text without background
                        currentPage.graphics.drawString(
                            line.text,
                            font,
                            { x: contentX, y: y, width: contentWidth, height: height },
                            brush,
                            format
                        );
                    }
                    y += height + spacing;
                });

                // Draw content separator line
                const separatorY = currentPage.graphics.clientSize.height - footerHeight - 18;
                currentPage.graphics.drawLine(
                    bluePen,
                    { x: contentX, y: separatorY },
                    { x: currentPage.graphics.clientSize.width - 47, y: separatorY }
                );
            });

            // Save the generated PDF
            document.save('HeadersAndFooters.pdf');
        } catch (error) {
            console.error('Failed to generate the report PDF:', error);
        } finally {
            document.destroy();
        }
    };

    /**
     * Renders the component UI with action button
     */
    public render(): React.ReactElement {
        return (
            <div>
                <div className="control-section">
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        <div className="rowdiv">
                            <div className="celldiv">
                                <table width="100%">
                                    <tbody>
                                        <tr>
                                            <td>
                                                Click the button to view a PDF document generated by JavaScript PDF Library.
                                                Please note that Adobe Reader or its equivalent is required to view the PDF.
                                            </td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    ref={this.successBtnRef}
                                                    id="successbtn"
                                                    cssClass="e-btn"
                                                    onClick={this.createHeadersAndFooters}
                                                    style={{
                                                        width: '260px',
                                                        textTransform: 'capitalize'
                                                    }}
                                                >
                                                    Create Headers and Footers
                                                </ButtonComponent>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates adding headers and footers with images, text, and shapes in all pages of the document.
                    </p>
                </div>
                <div id="description">
                    <p>
                        This sample demonstrates the comprehensive header and footer features of the Syncfusion JavaScript PDF Library.
                        It showcases how to add headers and footers to all pages of PDF documents with various content types including
                        text, images, and shapes. The sample demonstrates composite fields for page numbering, total page count, and
                        dynamic content that updates automatically across all document pages.
                    </p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li>
                            <strong>
                                Header and footer templates
                            </strong>
                            {' '}- Create reusable header and footer templates for consistent
                            document branding across all pages.
                        </li>
                        <li>
                            <strong>
                                Multiple content types
                            </strong>
                            {' '}- Add text, images, shapes, and mixed content to headers and
                            footers.
                        </li>
                        <li>
                            <strong>
                                Composite fields
                            </strong>
                            {' '}- Use dynamic fields like page numbers, total page count, date/time, and
                            custom fields that update automatically.
                        </li>
                        <li>
                            <strong>
                                Customizable layout
                            </strong>
                            {' '}- Control positioning, spacing, and appearance of headers and footers
                            independently.
                        </li>
                        <li>
                            <strong>
                                Conditional content
                            </strong>
                            {' '}- Display different headers/footers on first page, odd/even pages, or
                            specific pages.
                        </li>
                        <li>
                            <strong>
                                Font and styling control
                            </strong>
                            {' '}- Apply custom fonts, colors, sizes, and formatting to
                            header/footer content.
                        </li>
                    </ul>
                    <p>
                        <strong>
                            Documentation Links
                        </strong>
                    </p>
                    <ul>
                        <li>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/header-footer#adding-a-header-and-footer-template-to-the-pdf-document"
                            >
                                Adding Headers and Footer Template to the PDF Document
                            </a>
                        </li>
                        <li>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/header-footer#applying-different-templates-to-odd-and-even-pages"
                            >
                                Adding Different Template to Odd and Even Pages
                            </a>
                        </li>
                        <li>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/header-footer#applying-a-header-and-footer-template-to-a-pdf-section"
                            >
                                Adding Headers and Footer Template to the PDF Section
                            </a>
                        </li>
                    </ul>
                    <p>
                        <strong>
                            More Resources
                        </strong>
                    </p>
                    <ul>
                        <li>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview"
                            >
                                JavaScript PDF Library API Reference
                            </a>
                        </li>
                        <li>
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.syncfusion.com/document-sdk/javascript-pdf-library"
                            >
                                JavaScript PDF Library Overview
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
}