// Purpose: UI and handler to stamp/watermark an existing PDF with text or an image.
// Imports: React, Syncfusion button and PDF primitives used for embedding fonts, drawing text/images.
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    PdfDocument,
    PdfFontFamily,
    PdfFontStyle,
    PdfBrush,
    PdfBitmap
} from '@syncfusion/ej2-pdf';
import { TextBox } from '@syncfusion/ej2-react-inputs';
import { DropDownList } from '@syncfusion/ej2-react-dropdowns';
// Default resources and watermark defaults used by the sample.
const defaultPdfName = 'http-succinctly.pdf';
const input1 =
    'https://cdn.syncfusion.com/content/pdf-resources/http-succintly.pdf';
const defaultStampText = 'Created using Syncfusion PDF library';
const defaultTransparency = 0.25;

export default class WatermarkPdf extends React.Component {
    // componentDidMount: initialize EJ2 controls and wire DOM events.
    componentDidMount() {
        try {
            new TextBox({ placeholder: defaultStampText, width: '420px', showClearButton: true }, '#stampText');
        } catch { /* ignore if already initialized */ }

        const transparencyEl = document.getElementById('transparency') as HTMLSelectElement | null;
        const transparencyOpts = transparencyEl ? Array.from(transparencyEl.options).map(o => o.value) : [];
        if (!((document.getElementById('transparency') as any)?.ej2_instances?.length)) {
            if (transparencyOpts.length) {
                new DropDownList({ value: (transparencyEl as HTMLSelectElement)?.value || '25', width: '120px' }, '#transparency');
            } else {
                new DropDownList({
                    dataSource: [
                        { text: '10', value: '10' },
                        { text: '15', value: '15' },
                        { text: '20', value: '20' },
                        { text: '25', value: '25' },
                        { text: '30', value: '30' },
                        { text: '35', value: '35' },
                        { text: '40', value: '40' },
                        { text: '50', value: '50' }
                    ],
                    fields: { text: 'text', value: 'value' },
                    placeholder: 'Select',
                    width: '120px'
                }, '#transparency');
            }
        }

        const pdfFileEl = document.getElementById('pdfFile') as HTMLInputElement | null;
        const pdfNameEl = document.getElementById('pdfFileName') as HTMLSpanElement | null;
        const useImageEl = document.getElementById('useImage') as HTMLInputElement | null;
        const imageRow = document.getElementById('imageRow') as HTMLDivElement | null;
        const imgFileEl = document.getElementById('imgFile') as HTMLInputElement | null;
        const imgNameEl = document.getElementById('imgFileName') as HTMLSpanElement | null;

        if (pdfNameEl) pdfNameEl.textContent = defaultPdfName;
        if (imgNameEl) imgNameEl.textContent = 'No file chosen';

        if (pdfFileEl && pdfNameEl) {
            pdfFileEl.addEventListener('change', () => {
                const f = pdfFileEl.files?.[0];
                pdfNameEl.textContent = f ? f.name : defaultPdfName;
            });
        }
        if (useImageEl && imageRow) {
            useImageEl.addEventListener('change', () => {
                imageRow.style.display = useImageEl.checked ? 'flex' : 'none';
            });
        }
        if (imgFileEl && imgNameEl) {
            imgFileEl.addEventListener('change', () => {
                const f = imgFileEl.files?.[0];
                imgNameEl.textContent = f ? f.name : 'No file chosen';
            });
        }
    }

    // readUIValues: collect values from DOM inputs (uploaded PDF/image, stamp text, transparency flag).
    private readUIValues() {
        const pdfFile = document.querySelector<HTMLInputElement>('#pdfFile');
        const imgFile = document.querySelector<HTMLInputElement>('#imgFile');
        const stampTextEl = document.querySelector<HTMLInputElement>('#stampText');
        const transparencyEl =
            document.querySelector<HTMLSelectElement>('#transparency');
        const useImageEl =
            document.querySelector<HTMLInputElement>('#useImage');
        function controlValue(el: HTMLElement | null, fallback: string) {
            if (!el) return fallback;
            const inst = (el as any).ej2_instances && (el as any).ej2_instances[0];
            if (inst && typeof inst.value !== 'undefined') return String(inst.value || fallback);
            return ((el as HTMLInputElement).value || fallback);
        }
        const transparencyRaw = parseFloat(controlValue(transparencyEl, '')) || (defaultTransparency * 100);

        return {
            userPdf: pdfFile?.files?.[0] || null,
            userImg: imgFile?.files?.[0] || null,
            // Trim text input and fallback to default if empty.
            stampText: controlValue(stampTextEl, defaultStampText).trim(),
            // Parse transparency value and fallback to default on parse failure.
            transparencyRaw: parseFloat(controlValue(transparencyEl, '')) || (defaultTransparency * 100),
            transparency: (transparencyRaw / 100) || defaultTransparency,
            useImage: !!useImageEl?.checked
        };
    }

    // getPdfBytesOrDefault: return uploaded file bytes if provided; otherwise fetch the remote sample PDF.
    private async getPdfBytesOrDefault(userPdf: File | null) {
        if (userPdf) {
            return new Uint8Array(await userPdf.arrayBuffer());
        }
        const res = await fetch(input1);
        if (!res.ok) throw new Error(`Failed to fetch default PDF: ${res.status} ${res.statusText}`);
        return new Uint8Array(await res.arrayBuffer());
    }

    // onClickWatermarkBtn: main handler performing validation, loading, font sizing, stamping and saving.
    private async onClickWatermarkBtn() {
        // Inline alert area used for user-facing validation messages.
        const alertArea = document.getElementById('alertArea') as HTMLDivElement | null;
        if (alertArea) {
            alertArea.textContent = '';
            alertArea.style.display = 'none';
        }

        const { userPdf, userImg, stampText, transparency, useImage } =
            this.readUIValues();

        const pdfNameEl = document.getElementById('pdfFileName') as HTMLSpanElement | null;
        if (pdfNameEl) {
            pdfNameEl.textContent = userPdf ? userPdf.name : defaultPdfName;
        }

        // Validation: require an image file when image watermark is selected.
        if (useImage && !userImg) {
            if (alertArea) {
                alertArea.textContent = 'Please select a valid image file to add an image watermark.';
                alertArea.style.display = 'block';
            }
            return;
        }

        // Validation: require stamping text when image watermark is not selected.
        if (!useImage && (!stampText || !stampText.trim())) {
            if (alertArea) {
                alertArea.textContent = 'Please enter stamping text or enable image watermark.';
                alertArea.style.display = 'block';
            }
            return;
        }

        // Load PDF bytes (uploaded or default sample) and create PdfDocument.
        const pdfBytes = await this.getPdfBytesOrDefault(userPdf);
        const pdf = new PdfDocument(pdfBytes);

        // Embed a font and adjust size so watermark text fits within a maximum width.
        let font = pdf.embedFont(
            PdfFontFamily.helvetica,
            36,
            PdfFontStyle.regular
        );
        const maxWidth = 600;
        let textSize = font.measureString(stampText);
        while (textSize.width > maxWidth && font.size > 6) {
            font = pdf.embedFont(PdfFontFamily.helvetica, font.size - 1, PdfFontStyle.regular);
            textSize = font.measureString(stampText);
        }

        // Apply the text watermark on every page with configured transparency and a rotation.
        if (stampText && stampText.trim()) {
            for (let i = 0; i < pdf.pageCount; i++) {
                const page = pdf.getPage(i);
                const g = page.graphics;
                g.save();
                g.setTransparency(transparency);
                const width = g.clientSize.width;
                const height = g.clientSize.height;
                g.translateTransform({ x: width / 2, y: height / 2 });
                // Rotate canvas for diagonal watermark effect, then draw centered text.
                g.rotateTransform(-45);
                g.drawString(
                    stampText,
                    font,
                    { x: -(textSize.width / 2), y: -(textSize.height / 2), width, height },
                    new PdfBrush({ r: 255, g: 0, b: 0 })
                );
                g.restore();
            }
        }

        // If selected, embed the image and draw it stretched to full page on each page.
        if (useImage && userImg) {
            const bmp = new PdfBitmap(
                new Uint8Array(await userImg.arrayBuffer())
            );
            for (let i = 0; i < pdf.pageCount; i++) {
                const page = pdf.getPage(i);
                const g = page.graphics;
                g.setTransparency(transparency);
                g.drawImage(bmp, {
                    x: 0,
                    y: 0,
                    width: page.size.width,
                    height: page.size.height
                });
            }
        }

        // Save the resulting watermarked PDF and release resources.
        pdf.save('Watermarked.pdf');
        pdf.destroy();
    }

    render() {
        return (
            <>
                <style>{`
    .row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 10px 0;
    }

    .row__label {
        min-width: 140px;
        font-weight: 600;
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
                    <div className="card" style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 8 }}>
                        <div className="row">
                            <label className="row__label" htmlFor="pdfFile">Choose PDF</label>
                            <input id="pdfFile" className="file-input" type="file" accept="application/pdf" />
                            <label htmlFor="pdfFile" className="e-btn file-btn">Choose File</label>
                            <span id="pdfFileName" className="file-name">HTTP Succinctly.pdf</span>
                        </div>
                        <div className="row">
                            <label className="row__label" htmlFor="stampText">Stamping Text</label>
                            <input id="stampText" type="text" className="e-input" style={{ width: 420 }} defaultValue={defaultStampText} />
                        </div>
                        <div className="row">
                            <label className="row__label" htmlFor="transparency">Set Transparency</label>
                            <select id="transparency" className="e-input" style={{ width: 120 }} defaultValue="25">
                                <option value="10">10</option>
                                <option value="15">15</option>
                                <option value="20">20</option>
                                <option value="25">25</option>
                                <option value="30">30</option>
                                <option value="35">35</option>
                                <option value="40">40</option>
                                <option value="50">50</option>
                            </select>
                            <span style={{ color: '#6b7280' }}>%</span>
                        </div>
                        <div className="row">
                            <input id="useImage" type="checkbox" />
                            <label htmlFor="useImage" style={{ fontWeight: 600, marginTop: 10 }}>Image watermark</label>
                        </div>
                        <div id="imageRow" className="row" style={{ display: 'none' }}>
                            <label className="row__label" htmlFor="imgFile">Choose Image</label>
                            <input id="imgFile" className="file-input" type="file" accept="image/*" />
                            <label htmlFor="imgFile" className="e-btn file-btn">Choose File</label>
                            <span id="imgFileName" className="file-name">No file chosen</span>
                        </div>
                        <div id="alertArea" style={{ display: 'none', marginTop: 8, marginLeft: 12, marginBottom: 8, color: '#b91c1c', fontWeight: 600, textAlign: 'left' }} />
                        <div>
                            <p className="description" style={{ marginLeft: 12 }}>
                                Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.
                            </p>
                        </div>
                        <div>
                            <ButtonComponent id="watermarkBtn" cssClass="e-btn" onClick={this.onClickWatermarkBtn.bind(this)} style={{ width: '150px', marginLeft: '12px' }}>
                                Watermark PDF
                            </ButtonComponent>
                        </div>
                    </div>
                    <div id="description">
                        <p>This sample demonstrates the comprehensive watermarking and document stamping features of the Syncfusion
                            JavaScript PDF Library.
                            It showcases how to apply text and image watermarks to existing PDF documents for branding, security, and
                            document status indication. The sample demonstrates watermark positioning, transparency control, and
                            customization for marking documents as draft, confidential, reviewed, or adding company logos and copyright
                            notices.</p>

                        <p><strong>Key Features</strong></p>
                        <ul>
                            <li><strong>Text watermarking</strong> - Add text-based watermarks for marking documents with status or
                                branding information.</li>
                            <li><strong>Image watermarking</strong> - Apply image-based watermarks including logos and graphics to
                                documents.</li>
                            <li><strong>Transparency control</strong> - Adjust watermark opacity for visibility and document readability
                                balance.</li>
                            <li><strong>Positioning control</strong> - Place watermarks at specific locations and angles for custom
                                appearance.</li>
                            <li><strong>Multi-page watermarking</strong> - Apply watermarks to all pages or specific pages in documents.
                            </li>
                            <li><strong>Custom styling</strong> - Apply colors, fonts, sizes, and rotation to watermarks.</li>
                        </ul>

                        <p><strong>Documentation Links</strong></p>
                        <ul>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks">Watermarks</a>
                            </li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks#adding-text-watermark-in-pdf-document">Adding
                                Text Watermarks</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks#adding-image-watermark-in-pdf-document">Adding
                                Image Watermarks</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks#adding-watermark-annotation">Adding
                                Watermark Annotation</a></li>
                        </ul>

                        <p><strong>More Resources</strong></p>
                        <ul>
                            <li><a target="_blank"
                                href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                                PDF Library API Reference</a></li>
                            <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                                Library Overview</a></li>
                        </ul>
                    </div>
                    <div id="action-description" style={{ marginBottom: '10px' }}>
                        <p>This sample demonstrates how to stamp an existing PDF document using text. The <a href="https://www.syncfusion.com/document-sdk/javascript-pdf-library" target="_blank" rel="noopener" style={{ textDecoration: "none" }}>JavaScript PDF Library</a> supports both stamp or watermark with text and images in the PDF document.</p>
                    </div>
                </div>
            </>
        );
    }
}