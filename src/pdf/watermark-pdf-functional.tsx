import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    PdfDocument,
    PdfFontFamily,
    PdfFontStyle,
    PdfBrush,
    PdfBitmap
} from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';
import { TextBox } from '@syncfusion/ej2-react-inputs';
import { DropDownList } from '@syncfusion/ej2-react-dropdowns';
// Default names/URLs and watermark defaults used by the sample.
const defaultPdfName = 'http-succinctly.pdf';
const input1 =
    'https://cdn.syncfusion.com/content/pdf-resources/http-succintly.pdf';
const defaultStampText = 'Created using Syncfusion PDF library';
const defaultTransparency = 0.25;

const WatermarkPdfFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();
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

        // Wire up controls: update displayed filenames and toggle image row visibility.
        const useImageEl = document.getElementById('useImage') as HTMLInputElement | null;
        const imageRow = document.getElementById('imageRow') as HTMLDivElement | null;
        const pdfFileEl = document.getElementById('pdfFile') as HTMLInputElement | null;
        const imgFileEl = document.getElementById('imgFile') as HTMLInputElement | null;
        const pdfNameEl = document.getElementById('pdfFileName') as HTMLSpanElement | null;
        const imgNameEl = document.getElementById('imgFileName') as HTMLSpanElement | null;

        if (pdfNameEl) pdfNameEl.textContent = defaultPdfName;
        if (imgNameEl) imgNameEl.textContent = 'No file chosen';

        if (pdfFileEl && pdfNameEl) {
            pdfFileEl.addEventListener('change', () => {
                const f = pdfFileEl.files?.[0];
                pdfNameEl.textContent = f ? f.name : defaultPdfName;
            });
        }

        if (imgFileEl && imgNameEl) {
            imgFileEl.addEventListener('change', () => {
                const f = imgFileEl.files?.[0];
                imgNameEl.textContent = f ? f.name : 'No file chosen';
            });
        }

        if (useImageEl && imageRow) {
            useImageEl.addEventListener('change', () => {
                imageRow.style.display = useImageEl.checked ? 'flex' : 'none';
            });
        }
    }, []);

    // readUIValues: collect file inputs and watermark settings from the DOM.
    const readUIValues = () => {
        const pdfFileEl = document.getElementById('pdfFile') as HTMLInputElement | null;
        const imgFileEl = document.getElementById('imgFile') as HTMLInputElement | null;
        const stampTextEl = document.getElementById('stampText') as HTMLInputElement | null;
        const transparencyEl = document.querySelector<HTMLSelectElement>('#transparency');
        const useImageEl = document.getElementById('useImage') as HTMLInputElement | null;

        function controlValue(el: HTMLElement | null, fallback: string) {
            if (!el) return fallback;
            const inst = (el as any).ej2_instances && (el as any).ej2_instances[0];
            if (inst && typeof inst.value !== 'undefined') return String(inst.value || fallback);
            return ((el as HTMLInputElement).value || fallback);
        }

        const stampText = controlValue(stampTextEl, defaultStampText).trim();
        const transparencyRaw = parseFloat(controlValue(transparencyEl, '')) || (defaultTransparency * 100);
        const transparency = (transparencyRaw / 100) || defaultTransparency;
        const useImage = !!useImageEl?.checked;

        return {
            pdfFile: pdfFileEl?.files?.[0] || null,
            imgFile: imgFileEl?.files?.[0] || null,
            stampText,
            transparency,
            useImage
        };
    };

    // showAlert/clearAlert: simple helpers to display inline validation messages.
    const showAlert = (msg: string) => {
        const alert = document.getElementById('alertArea') as HTMLDivElement | null;
        if (!alert) return;
        alert.textContent = msg;
        alert.style.display = 'block';
    };

    const clearAlert = () => {
        const alert = document.getElementById('alertArea') as HTMLDivElement | null;
        if (!alert) return;
        alert.textContent = '';
        alert.style.display = 'none';
    };

    // onClickWatermarkBtn: main handler that validates inputs, loads PDF and image bytes,
    // chooses font size to fit a max width, applies text watermark to each page and optionally
    // applies an image watermark, then saves the resulting PDF.
    const onClickWatermarkBtn = async () => {
        clearAlert();

        const { pdfFile, imgFile, stampText, transparency, useImage } =
            readUIValues();

        // Input validation: ensure required inputs are provided.
        if (useImage && !imgFile) {
            showAlert('Please select a valid image file to add an image watermark.');
            return;
        }

        if (!useImage && !stampText.trim()) {
            showAlert('Please enter stamping text or enable image watermark.');
            return;
        }

        const pdfNameEl = document.getElementById('pdfFileName') as HTMLSpanElement | null;
        if (pdfNameEl) {
            pdfNameEl.textContent = pdfFile ? pdfFile.name : defaultPdfName;
        }

        // Load input PDF bytes from uploaded file or fallback to remote sample.
        const pdfBytes = pdfFile
            ? new Uint8Array(await pdfFile.arrayBuffer())
            : await (async () => {
                const res = await fetch(input1);
                if (!res.ok) throw new Error(`Failed to fetch default PDF: ${res.status} ${res.statusText}`);
                return new Uint8Array(await res.arrayBuffer());
            })();

        const pdf = new PdfDocument(pdfBytes);

        // Choose an initial font size and reduce it until text fits within maxWidth.
        const maxWidth = 600;
        let font = pdf.embedFont(PdfFontFamily.helvetica, 36, PdfFontStyle.regular);
        let textSize = font.measureString(stampText);
        // Reduce font size iteratively to ensure watermark text isn't wider than maxWidth.
        while (textSize.width > maxWidth && font.size > 6) {
            font = pdf.embedFont(PdfFontFamily.helvetica, font.size - 1, PdfFontStyle.regular);
            textSize = font.measureString(stampText);
        }

        // Apply text watermark to every page using the desired transparency.
        if (stampText && stampText.trim()) {
            for (let i = 0; i < pdf.pageCount; i++) {
                const g = pdf.getPage(i).graphics;
                g.save();
                g.setTransparency(transparency);
                const width = g.clientSize.width;
                const height = g.clientSize.height;
                // Draw centered/offset watermark text (negative x/y used for centering pattern).
                g.translateTransform({ x: width / 2, y: height / 2 });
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

        // If image watermark is selected, embed and draw it stretched to full page on each page.
        if (useImage && imgFile) {
            const bmp = new PdfBitmap(new Uint8Array(await imgFile.arrayBuffer()));
            for (let i = 0; i < pdf.pageCount; i++) {
                const page = pdf.getPage(i);
                page.graphics.setTransparency(transparency);
                page.graphics.drawImage(bmp, {
                    x: 0,
                    y: 0,
                    width: page.size.width,
                    height: page.size.height
                });
            }
        }

        // Save the watermarked PDF and free document resources.
        pdf.save('Watermarked.pdf');
        pdf.destroy();
    };

    return (
        <>
            <style>
                {
                    `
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
                        `
                }
            </style>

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
                        <input
                            id="stampText"
                            type="text"
                            className="e-input"
                            style={{ width: 420 }}
                            defaultValue={defaultStampText}
                        />
                    </div>

                    <div className="row">
                        <label className="row__label" htmlFor="transparency">Set Transparency</label>
                        <select id="transparency" className="e-input" defaultValue="25">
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
                            Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its
                            equivalent is required to view the resultant document.
                        </p>
                    </div>
                    <div>
                        <ButtonComponent id="watermarkBtn" cssClass="e-btn" onClick={onClickWatermarkBtn} style={{ width: '150px', marginLeft: '12px' }}>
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
};

export default WatermarkPdfFunctional;