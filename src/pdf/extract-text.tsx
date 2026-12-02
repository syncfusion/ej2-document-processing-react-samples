// Top-level: Demonstrates extracting text from a PDF using Syncfusion PdfDataExtractor and downloading results.
import * as React from 'react';
import { Button } from '@syncfusion/ej2-buttons';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import { PdfDataExtractor } from '@syncfusion/ej2-pdf-data-extract';
import { SampleBase } from '../common/sample-base';
const templateURL =
    'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';

// Class component for extracting text from a PDF and providing download/view actions.
export class ExtractTextClass extends SampleBase<{}, {}> {
    // componentDidMount: initialize Syncfusion Buttons and attach click handlers
    componentDidMount(): void {
        // Button initialization: View and Extract controls
        const viewBtn = new Button();
        viewBtn.appendTo('#viewtemplatebtn');
        const extractBtn = new Button();
        extractBtn.appendTo('#normalbtn');

        // Extract button handler: reads PDF bytes, extracts text, downloads .txt
        extractBtn.element.onclick = async (): Promise<void> => {
            try {
                const pdfBytes = await this.readFromPdfResources(templateURL);
                const pdf = new PdfDocument(pdfBytes);
                const extractor = new PdfDataExtractor(pdf);
                const text: string = extractor.extractTextSync({
                    startPageIndex: 0,
                    endPageIndex: pdf.pageCount - 1
                });
                pdf.destroy();
                this.downloadBlob(
                    new Blob([text], { type: 'text/plain' }),
                    'Sample.txt'
                );
            } catch (err) {
                console.error('Extract Text failed:', err);
            }
        };

        // View button handler: download the source PDF for inspection
        viewBtn.element.onclick = async (): Promise<void> => {
            try {
                const pdfBytes = await this.readFromPdfResources(templateURL);
                this.downloadBlob(
                    new Blob(
                        [pdfBytes.buffer as ArrayBuffer],
                        { type: 'application/pdf' }
                    ),
                    'PDF_Succinctly.pdf'
                );
            } catch (err) {
                console.error('View Template failed:', err);
            }
        };
    }

    // Helper: fetch PDF bytes from remote URL
    private async readFromPdfResources(url: string): Promise<Uint8Array> {
        // Fetch and return Uint8Array of PDF bytes
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Failed to fetch PDF: ${res.statusText}`);
        }
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    }

    // Helper: trigger client-side download and revoke object URL
    private downloadBlob(blob: Blob, fileName: string): void {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Render: UI for controls and descriptive text shown to users
    render() {
        return (
            <div>
                {/* UI: controls area with buttons and instructions */}
                <div className="control-section">
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        <div className="rowdiv">
                            Click the button to extract the text from the PDF document using JavaScript PDF Library.
                        </div>
                        <div className="tablediv" style={{ fontSize: '14px' }}>
                            <div className="rowdiv">
                                <div className="celldiv">
                                    <table style={{ width: '100%' }}>
                                        <tbody>
                                            <tr>
                                                <td align="left">
                                                    <br />
                                                    <button
                                                        id="viewtemplatebtn"
                                                        style={{ width: '150px', textTransform: 'capitalize' }}
                                                    >
                                                        View Template
                                                    </button>
                                                    <button
                                                        id="normalbtn"
                                                        style={{ width: '150px', marginLeft: '8px', textTransform: 'capitalize' }}
                                                    >
                                                        Extract Text
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>This sample demonstrates <a href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction">how to extract text from the PDF document</a>.</p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the comprehensive text extraction features of the Syncfusion JavaScript PDF Library.
                        It showcases how to extract text content from PDF documents with various extraction modes (normal, flow, and
                        table layout). The sample demonstrates how to retrieve formatted text, preserve text properties, extract text
                        from specific regions, and process extracted content for indexing, archiving, and data analysis.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Text extraction</strong> - Extract all text content from PDF documents while preserving layout and
                            structure.</li>
                        <li><strong>Multiple extraction modes</strong> - Support for normal extraction, flow mode for continuous text,
                            and table layout preservation.</li>
                        <li><strong>Region-based extraction</strong> - Extract text from specific areas or bounding boxes within a page.
                        </li>
                        <li><strong>Text formatting preservation</strong> - Retain text properties including fonts, sizes, and styles
                            during extraction.</li>
                        <li><strong>Page-level extraction</strong> - Extract text page by page or from entire documents.</li>
                        <li><strong>Text search and indexing</strong> - Prepare extracted text for full-text search and document
                            indexing.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction">Text
                            Extraction</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#extract-text-from-a-specific-page-range-in-a-pdf-document-synchronously">Extract Text from Specific Page Range</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#text-extraction-with-bounds">Text
                            Extraction With Bounds</a></li>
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
}