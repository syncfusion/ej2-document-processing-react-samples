// Imports: React, Syncfusion UI and PDF APIs including redaction utilities.
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import {
    PdfRedactor,
    PdfRedactionRegion
} from '@syncfusion/ej2-pdf-data-extract';
import { updateSampleSection } from '../common/sample-base';
const RedactionFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    // Refs: file input, inline message span, and numeric inputs for redaction rectangle.
    const fileRef = React.useRef<HTMLInputElement>(null);
    const msgRef = React.useRef<HTMLSpanElement>(null);
    const xRef = React.useRef<HTMLInputElement>(null);
    const yRef = React.useRef<HTMLInputElement>(null);
    const wRef = React.useRef<HTMLInputElement>(null);
    const hRef = React.useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [note, setNote] = React.useState<string | null>(null);
    /**
     * Helper to clear the note area.
     */
    const hideNote = React.useCallback(() => {
        setNote(null);
    }, []);

    /**
     * File input change handler: stores the selected file and enables the flatten button.
     */
    const onFileChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        hideNote();
        const f = e.target.files?.[0] ?? null;
        setSelectedFile(f);
    }, [hideNote]);
    // redactPdf: core routine that applies one or more redaction regions to a PDF and saves it.
    const redactPdf = async (
        pdfBytes: Uint8Array,
        rect:
            | { x: number; y: number; width: number; height: number }
            | Array<{ x: number; y: number; width: number; height: number }>
    ): Promise<void> => {
        const pdf = new PdfDocument(pdfBytes);
        const rects = Array.isArray(rect) ? rect : [rect];
        const redactor = new PdfRedactor(pdf);
        const regions: PdfRedactionRegion[] = rects.map(r => {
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
    };
    // viewTemplate: download the example PDF used by the sample for inspection.
    const viewTemplate = async (): Promise<void> => {
        const bytes = await fetchAsUint8Array(input1);
        downloadPdf(bytes, 'RedactionTemplate.pdf');
    };
    // redactFromResource: example redaction using hard-coded regions on the sample resource.
    const redactFromResource = async (): Promise<void> => {
        const rects = [
            { x: 70, y: 120, width: 200, height: 80 },
            { x: 400, y: 150, width: 100, height: 30 }
        ];
        const bytes = await fetchAsUint8Array(input1);
        await redactPdf(bytes, rects);
    };
    // redactFromUpload: validate user inputs, read uploaded PDF and apply a single redaction rectangle.
    const redactFromUpload = (): void => {
        if (msgRef.current) msgRef.current.style.display = 'none';
        const file = fileRef.current?.files?.[0];
        if (!file) {
            if (msgRef.current) msgRef.current.style.display = 'inline';
            return;
        }
        const x = parseFloat(xRef.current?.value || '');
        const y = parseFloat(yRef.current?.value || '');
        const w = parseFloat(wRef.current?.value || '');
        const h = parseFloat(hRef.current?.value || '');
        if ([x, y, w, h].some(v => isNaN(v))) {
            alert('Please enter valid numeric values for X, Y, Width, and Height.');
            return;
        }
        const reader = new FileReader();
        reader.onload = async e => {
            const bytes = new Uint8Array(e.target?.result as ArrayBuffer);
            await redactPdf(bytes, { x, y, width: w, height: h });
        };
        reader.readAsArrayBuffer(file);
    };
    return (
        <>
            {/* Styles and UI: controls to view template, redact preset regions, or upload and redact */}
            <style>{`
                    .redact-panel {
                border: 1px solid #D7D7D7;
                padding: 12px;
                line-height: 1.4;
            }

            .field-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                grid-row-gap: 14px;
                grid-column-gap: 22px;
                align-items: center;
            }

            .field {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .field .e-input,
            .field input[type="text"] {
                width: 180px;
                max-width: 100%;
                padding: 8px 10px;
                box-sizing: border-box;
            }

            .field label {
                min-width: 56px;
                font-weight: 500;
            }

            .file-row {
                margin-bottom: 12px;
            }

            .actions {
                margin-top: 16px;
            }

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
            <div>
                <div className="control-section">
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        Click the button to view a PDF document generated by JavaScript PDF Library.
                        Please note that Adobe Reader or its equivalent is required to view the resultant document.
                    </div>
                    <br />
                    <ButtonComponent
                        cssClass="e-btn"
                        content="View Template"
                        style={{ width: '150px' }}
                        onClick={viewTemplate}
                    />
                    <ButtonComponent
                        cssClass="e-btn"
                        content="Redact PDF"
                        style={{ width: '150px', marginLeft: '15px' }}
                        onClick={redactFromResource}
                    />
                    <div style={{ fontSize: '14px', marginTop: '16px' }}>
                        <div>Use choose file option to select the PDF document and redact the content</div>
                        <div className="redact-panel" style={{ marginTop: '8px' }}>
                            <div className="file-row">
                                <input style={{ marginRight: '15px' }} id="file" className="file-input" type="file" accept="application/pdf" ref={fileRef} onChange={onFileChange} />
                                <label htmlFor="file" className="e-btn file-btn">Choose File</label>
                                <span className="file-name" style={{ marginLeft: '10px' }}>
                                    {selectedFile ? selectedFile.name : 'No file chosen'}
                                </span>
                                <br />
                                <span
                                    ref={msgRef}
                                    style={{ display: 'none', color: '#D22E2E', fontWeight: 600 }}
                                >
                                    Choose PDF document to redact
                                </span>
                            </div>
                            <div className="field-grid">
                                <div className="field">
                                    <label>X</label>
                                    <input className="e-input" defaultValue="0" ref={xRef} type='number' />
                                </div>
                                <div className="field">
                                    <label>Y</label>
                                    <input className="e-input" defaultValue="0" ref={yRef} type='number' />
                                </div>
                                <div className="field">
                                    <label>Width</label>
                                    <input className="e-input" defaultValue="200" ref={wRef} type='number' />
                                </div>
                                <div className="field">
                                    <label>Height</label>
                                    <input className="e-input" defaultValue="100" ref={hRef} type='number' />
                                </div>
                            </div>
                            <div className="actions">
                                <ButtonComponent
                                    cssClass="e-btn"
                                    content="Redact PDF"
                                    style={{ width: '150px', textTransform: 'capitalize' }}
                                    onClick={redactFromUpload}
                                />
                            </div>
                        </div>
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
        </>
    );
};
export default RedactionFunctional;

/* HELPERS */
// Sample resource URL used by the demo and helper functions for fetching/downloading PDF bytes.
const input1 =
    'https://cdn.syncfusion.com/content/pdf-resources/credit_card_statement.pdf';
async function fetchAsUint8Array(url: string): Promise<Uint8Array> {
    const res = await fetch(url, { cache: 'no-cache' });
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
}
function downloadPdf(bytes: Uint8Array, name: string): void {
    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}