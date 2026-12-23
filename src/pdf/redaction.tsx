// Imports: React, Syncfusion UI and PDF APIs including redaction utilities.
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import { PdfRedactor, PdfRedactionRegion } from '@syncfusion/ej2-pdf-data-extract';
// Component: Redaction — provides UI to redact regions from a PDF and download result.
class Redaction extends React.Component {
    // redactPdf: core routine — apply one or more redaction rectangles to the provided PDF bytes and save.
    private async redactPdf(
        pdfBytes: Uint8Array,
        rect:
            | { x: number; y: number; width: number; height: number }
            | Array<{ x: number; y: number; width: number; height: number }>
    ): Promise<void> {
        const pdf = new PdfDocument(pdfBytes);
        const rects = Array.isArray(rect) ? rect : [rect];
        const redactor = new PdfRedactor(pdf);
        const regions: PdfRedactionRegion[] = rects.map((r) => {
            const region = new PdfRedactionRegion(0, {
                x: r.x,
                y: r.y,
                width: r.width,
                height: r.height
            });
            region.fillColor = { r: 0, g: 0, b: 0 };
            return region;
        });
        redactor.add(regions);
        redactor.redactSync();
        pdf.save('Redaction.pdf');
        pdf.destroy();
    }

    private hideNote = () => this.setState({ note: null });

    /**
     * Handles file input changes and stores the selected file in state.
     */
    private onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.hideNote();
        const f = e.target.files?.[0] ?? null;
        this.setState({ selectedFile: f });
    };
    // viewTemplate: download the sample PDF used by the demo for inspection.
    private viewTemplate = async (): Promise<void> => {
        const pdfData = await fetchAsUint8Array(input1);
        this.downloadPdf(pdfData, 'RedactionTemplate.pdf');
    };
    // redactFromResource: apply predefined redaction regions to the bundled sample PDF.
    private redactFromResource = async (): Promise<void> => {
        const rects = [
            { x: 70, y: 120, width: 200, height: 80 },
            { x: 400, y: 150, width: 100, height: 30 }
        ];
        const pdfData = await fetchAsUint8Array(input1);
        await this.redactPdf(pdfData, rects);
    };
    // redactFromUpload: read user-uploaded PDF and user-specified rectangle, validate and redact.
    private redactFromUpload = (): void => {
        const fileInput = document.getElementById('pdfFile') as HTMLInputElement | null;
        const msgSpan = document.getElementById('fileMessage') as HTMLSpanElement | null;
        if (msgSpan) msgSpan.style.display = 'none';
        const file = fileInput?.files?.[0];
        if (!file) {
            if (msgSpan) msgSpan.style.display = 'inline';
            return;
        }
        const x = parseFloat((document.getElementById('x') as HTMLInputElement).value);
        const y = parseFloat((document.getElementById('y') as HTMLInputElement).value);
        const w = parseFloat((document.getElementById('width') as HTMLInputElement).value);
        const h = parseFloat((document.getElementById('height') as HTMLInputElement).value);
        const reader = new FileReader();
        reader.onload = async (e) => {
            const bytes = new Uint8Array(e.target?.result as ArrayBuffer);
            await this.redactPdf(bytes, { x, y, width: w, height: h });
        };
        reader.readAsArrayBuffer(file);
    };
    // downloadPdf: helper to create a blob URL and trigger a browser download for the PDF bytes.
    private downloadPdf(bytes: Uint8Array, fileName: string): void {
        const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(url);
    }
    public render(): JSX.Element {
        return (
            <div>
                {/* UI & styles: controls to view template, redact preset regions, or upload and redact */}
                <style>{`
         .redact-panel { border: 1px solid #D7D7D7; padding:12px; line-height:1.4; }
         .field-grid { display:grid; grid-template-columns:1fr 1fr; grid-row-gap:14px; grid-column-gap:22px; }
         .field { display:flex; align-items:center; gap:12px; }
         .field .e-input { width:180px; padding:8px 10px; }
         .file-row { margin-bottom:12px; }
         .actions { margin-top:16px; }
         .row {
            display: flex;
            align-items: center;
            margin: 10px 0;
        }
        
        .control-section .file-input {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            border: 0;
        }
        
        .file-name {
            color: #6b7280;
        }
       `}</style>
                <div className="control-section">
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        Click the button to view a PDF document generated by JavaScript PDF Library.
                        Please note that Adobe Reader or its equivalent is required to view the resultant document.
                    </div>
                    <ButtonComponent
                        cssClass="e-btn"
                        content="View Template"
                        style={{ width: '150px' }}
                        onClick={this.viewTemplate}
                    />
                    <ButtonComponent
                        cssClass="e-btn"
                        content="Redact PDF"
                        style={{ width: '150px', marginLeft: '15px' }}
                        onClick={this.redactFromResource}
                    />
                </div>
                <div className="redact-panel">
                    <input type="file" id="pdfFile" accept="application/pdf" onChange={this.onFileChange} style={{ marginRight: '15px' }} />
                    <span id="fileMessage" style={{ display: 'none', color: '#D22E2E' }}>
                        Choose PDF document to redact
                    </span>
                    <div className="field-grid">
                        <input id="x" defaultValue="0" type='number' />
                        <input id="y" defaultValue="0" type='number' />
                        <input id="width" defaultValue="200" type='number' />
                        <input id="height" defaultValue="100" type='number' />
                    </div>
                    <div className="actions">
                        <ButtonComponent
                            cssClass="e-btn"
                            content="Redact PDF"
                            style={{ width: '150px', textTransform: 'capitalize' }}
                            onClick={this.redactFromUpload}
                        />
                    </div>
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>This sample demonstrates redacting a text from the PDF document. It is also possible to redact the images. The
                        redaction is a process of removing sensitive or unwanted information from the PDF document.</p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the comprehensive content redaction features of the Syncfusion JavaScript PDF Library.
                        It showcases how to permanently remove sensitive or unwanted information from PDF documents by redacting text,
                        shapes, and images. The sample demonstrates precise redaction with coordinate-based positioning to protect
                        confidential data while maintaining document integrity and readability.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Text redaction</strong> - Permanently remove text content from PDF documents with black boxes or
                            custom colors.</li>
                        <li><strong>Shape redaction</strong> - Redact graphical elements including lines, rectangles, circles, and other
                            shapes.</li>
                        <li><strong>Image redaction</strong> - Remove or obscure images and graphical content for privacy protection.
                        </li>
                        <li><strong>Precise positioning</strong> - Use coordinate-based redaction for exact content removal targeting.
                        </li>
                        <li><strong>Custom appearance</strong> - Apply custom colors and patterns to redacted areas.</li>
                        <li><strong>Batch redaction</strong> - Perform multiple redaction operations on documents efficiently.</li>
                        <li><strong>Redaction annotation</strong> - Add redaction annotations to mark areas for permanent removal of sensitive content using the PdfRedactionAnnotation class.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/redaction">Redaction</a>
                        </li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/redaction#set-a-fill-color-for-the-redacted-region">Set
                            Fill Color for Redaction Region</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/redaction#text-appearance-on-the-redacted-region">Text
                            Appearance on Redacted Region</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#redaction-annotation">PDF
                            Annotations - Redaction Annotation</a></li>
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
export default Redaction;
// Helpers: sample resource URL and fetch helper returning Uint8Array for PdfDocument consumption.
const input1 =
    'https://cdn.syncfusion.com/content/pdf-resources/credit_card_statement.pdf';
// fetchAsUint8Array: fetch resource and return as Uint8Array.
async function fetchAsUint8Array(url: string): Promise<Uint8Array> {
    const res = await fetch(url, { cache: 'no-cache' });
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
}