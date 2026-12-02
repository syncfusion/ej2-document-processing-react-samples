// Imports and constants: React + Syncfusion PDF APIs; default PDF used when no file is uploaded.
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';
const DEFAULT_PDF_NAME = 'pdf-succinctly.pdf';
const DEFAULT_PDF_URL =
    'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
const SplitPdfFunctional: React.FC = () => {
    // Initialize UI behavior and wire up change listeners for controls.
    React.useEffect(() => {
        updateSampleSection();
        // initialize UI
        const fileInput = document.getElementById('fileUpload') as HTMLInputElement | null;
        const fileNameSpan = document.getElementById('fileName') as HTMLSpanElement | null;
        if (fileNameSpan) fileNameSpan.textContent = DEFAULT_PDF_NAME;
        fileInput?.addEventListener('change', () => {
            if (fileNameSpan) {
                fileNameSpan.textContent = fileInput.files?.[0]?.name || DEFAULT_PDF_NAME;
            }
        });
        // wire up radios
        (document.getElementById('fixedRange') as HTMLInputElement | null)?.addEventListener('change', updateVisibility);
        (document.getElementById('fileCount') as HTMLInputElement | null)?.addEventListener('change', updateVisibility);
        (document.getElementById('pageCount') as HTMLInputElement | null)?.addEventListener('change', updateVisibility);
        updateVisibility();
    }, []);
    // updateVisibility: show/hide UI sections depending on selected split option.
    const updateVisibility = (): void => {
        const selected = (document.querySelector('input[name="splitOption"]:checked') as HTMLInputElement | null)?.value;
        const rangeSection = document.getElementById('rangeSection') as HTMLDivElement | null;
        const fileCountSection = document.getElementById('fileCountSection') as HTMLDivElement | null;
        const pageCountSection = document.getElementById('pageCountSection') as HTMLDivElement | null;
        if (rangeSection) rangeSection.style.display = selected === 'fixed' ? 'block' : 'none';
        if (fileCountSection) fileCountSection.style.display = selected === 'fileCount' ? 'block' : 'none';
        if (pageCountSection) pageCountSection.style.display = selected === 'pageCount' ? 'block' : 'none';
    };
    // getInputPdfBytes: return bytes from uploaded file if present, otherwise fetch the default sample PDF.
    const getInputPdfBytes = async (): Promise<Uint8Array> => {
        const fileInput = document.getElementById('fileUpload') as HTMLInputElement | null;
        const chosen = fileInput?.files?.[0];
        if (chosen) {
            const buf = await chosen.arrayBuffer();
            return new Uint8Array(buf);
        }
        const res = await fetch(DEFAULT_PDF_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`Failed to fetch default PDF: ${res.status} ${res.statusText}`);
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    };
    // buildRangesForFileCount: divide totalPages into approximately equal ranges for `numberOfFiles` parts.
    const buildRangesForFileCount = (
        totalPages: number,
        numberOfFiles: number
    ): Array<[number, number]> => {
        const ranges: Array<[number, number]> = [];
        const per = Math.ceil(totalPages / Math.max(1, numberOfFiles));
        let start = 0;
        while (start < totalPages) {
            const end = Math.min(start + per - 1, totalPages - 1);
            ranges.push([start, end]);
            start = end + 1;
        }
        return ranges;
    };
    // splitPdf: orchestrates reading the input PDF, selecting the split strategy and saving parts.
    const splitPdf = async (): Promise<void> => {
        const bytes = await getInputPdfBytes();
        const pdf = new PdfDocument(bytes);
        // Hook into the library's split event to save each produced part as a standalone PDF.
        (pdf as any).splitEvent = (_: any, args: any) => {
            const part = new PdfDocument(args.pdfData);
            part.save(`SplittedDoc_${args.index + 1}.pdf`);
            part.destroy();
        };
        const total = pdf.pageCount || 0;
        if (total <= 0) {
            alert('The input PDF has no pages.');
            pdf.destroy();
            return;
        }
        // Fixed range option: validate user-provided from/to pages and split accordingly.
        if ((document.getElementById('fixedRange') as HTMLInputElement).checked) {
            const fromRef = (fromPageRef.current as any)?.value;
            const toRef = (toPageRef.current as any)?.value;
            const from = Number(fromRef ?? (document.getElementById('fromPage') as HTMLInputElement).value);
            const to = Number(toRef ?? (document.getElementById('toPage') as HTMLInputElement).value);
            if (from < 1 || to < from || to > total) {
                alert(`Please enter valid page range (1 - ${total})`);
                pdf.destroy();
                return;
            }
            (pdf as any).splitByPageRanges([[from - 1, to - 1]]);
        }
        // File count option: compute ranges such that pages are distributed across `count` files.
        if ((document.getElementById('fileCount') as HTMLInputElement).checked) {
            const fileCountRefVal = (fileCountRef.current as any)?.value;
            const count = Number(fileCountRefVal ?? (document.getElementById('fileCountInput') as HTMLInputElement).value);
            (pdf as any).splitByPageRanges(buildRangesForFileCount(total, count));
        }
        // Page count option: split by fixed pages-per-file value.
        if ((document.getElementById('pageCount') as HTMLInputElement).checked) {
            const pagesPerRefVal = (pagesPerRef.current as any)?.value;
            const per = Number(pagesPerRefVal ?? (document.getElementById('pagesPerFileInput') as HTMLInputElement).value);
            (pdf as any).splitByFixedNumber(per);
        }
        // Clean up main PdfDocument instance after operation.
        pdf.destroy();
    };
    const fromPageRef = React.useRef<NumericTextBoxComponent>(null);
    const toPageRef = React.useRef<NumericTextBoxComponent>(null);
    const fileCountRef = React.useRef<NumericTextBoxComponent>(null);
    const pagesPerRef = React.useRef<NumericTextBoxComponent>(null);

    return (
        <>
            <style>{`
    .control-section {
        font-size: 14px;
        padding: 15px;
    }

    .pdf-container {
        display: flex;
        flex-direction: column;
        gap: 20px;
        max-width: 500px;
    }

    .file-upload {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .file-upload input[type="file"] {
        position: absolute !important;
        left: -9999px !important;
        width: 0 !important;
        height: 0 !important;
        opacity: 0 !important;
    }

    .choose-file-btn {
        display: inline-block;
        padding: 6px 12px;
        border: 1px solid #ccc;
        border-radius: 4px;
        cursor: pointer;
    }

    .radio-group {
        display: flex;
        align-items: center;
        gap: 28px;
        margin-top: 8px;
    }

    .radio-option {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        line-height: 1.2;
        white-space: nowrap;
    }

    .radio-option input[type="radio"] {
        margin: 0;
        vertical-align: middle;
    }

    .pdf-container label {
        display: block;
        margin-bottom: 5px;
        font-weight: 500;
    }

    .range-group,
    .filecount-group,
    .pagecount-group {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        white-space: nowrap;
    }

    .range-group input,
    .filecount-group input,
    .pagecount-group input {
        width: 80px;
    }

    .actions {
        margin-top: 1px;
    }

    .e-btn {
        width: 150px;
        text-transform: capitalize;
    }

    .file-name {
        color: #6b7280;
        width: 150px !important;
    }
`}</style>
            <div className="control-section">
                <div className="card">
                    <div className="pdf-container">
                        <div className="file-upload">
                            <input type="file" id="fileUpload" accept=".pdf,application/pdf" />
                            <label htmlFor="fileUpload" className="choose-file-btn e-btn">
                                Choose File
                            </label>
                            <span id="fileName" className='file-name' aria-live="polite">SplitPDF.pdf</span>
                        </div>
                        <div>
                            <label> <strong> Select the below options to split by: </strong></label>
                            <div className="radio-group" role="radiogroup" aria-label="Split options">
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        style={{ marginTop: '-4px', marginRight: '5px' }}
                                        id="fixedRange"
                                        name="splitOption"
                                        value="fixed"
                                        defaultChecked
                                    />
                                    Fixed Range
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        style={{ marginTop: '-4px', marginRight: '5px' }}
                                        id="fileCount"
                                        name="splitOption"
                                        value="fileCount"
                                    />
                                    File Count
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        style={{ marginTop: '-4px', marginRight: '5px' }}
                                        id="pageCount"
                                        name="splitOption"
                                        value="pageCount"
                                    />
                                    Page Count
                                </label>
                            </div>
                        </div>
                        <div id="fileCountSection" style={{ display: 'none' }}>
                            <label htmlFor="fileCountInput"><strong>Number of files: </strong></label>
                            <div className="filecount-group" style={{ marginLeft: '10px' }}>
                                <NumericTextBoxComponent id="fileCountInput" min={1} format="n0" width="120px" showSpinButton={true} value={2} ref={fileCountRef} />
                            </div>
                        </div>
                        <div id="pageCountSection" style={{ display: 'none' }}>
                            <label htmlFor="pagesPerFileInput"><strong>Pages per file: </strong></label>
                            <div className="pagecount-group" style={{ marginLeft: '10px' }}>
                                <NumericTextBoxComponent id="pagesPerFileInput" min={1} format="n0" width="120px" showSpinButton={true} value={1} ref={pagesPerRef} />
                            </div>
                        </div>
                        <div id="rangeSection" style={{ display: 'none' }}>
                            <label><strong>Enter page ranges to split:</strong></label>
                            <div className="range-group" style={{ marginLeft: '10px' }}>
                                <label htmlFor="fromPage">From</label>
                                <NumericTextBoxComponent id="fromPage" min={1} format="n0" width="120px" showSpinButton={true} value={1} ref={fromPageRef} />
                                <label htmlFor="toPage">To</label>
                                <NumericTextBoxComponent id="toPage" min={1} format="n0" width="120px" showSpinButton={true} value={1} ref={toPageRef} />
                            </div>
                        </div>
                        <div style={{ width: '1200px' }}>
                            <p>
                                Click the button to view a PDF document generated by JavaScript PDF library. Please note
                                that Adobe Reader or its equivalent is required to view the resultant document.
                            </p>
                        </div>
                        <div className="actions">
                            <ButtonComponent cssClass="e-btn" content="Split PDF" onClick={splitPdf} />
                        </div>
                    </div>
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>
                        This sample demonstrates how to split the pages of a PDF into multiple PDF documents.
                    </p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the comprehensive PDF splitting and document division features of the Syncfusion
                        JavaScript PDF Library.
                        It showcases how to split large PDF documents into smaller files using multiple strategies: fixed page
                        ranges, even file distribution, and fixed pages per file. The sample demonstrates flexible document
                        partitioning for managing large documents, creating file size-optimized PDFs, and organizing document
                        content.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Fixed range splitting</strong> - Split PDF documents by specifying exact page ranges (e.g.,
                            pages 1-5 into one file).</li>
                        <li><strong>File count splitting</strong> - Divide a PDF into a specific number of files with evenly
                            distributed pages.</li>
                        <li><strong>Page count splitting</strong> - Split PDF documents based on a fixed number of pages per output
                            file.</li>
                        <li><strong>Selective page extraction</strong> - Extract specific pages into separate documents.</li>
                        <li><strong>Batch splitting</strong> - Split multiple pages or sections efficiently.</li>
                        <li><strong>File size optimization</strong> - Create manageable file sizes from large PDF documents.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents">Split
                            PDF</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents#splitting-a-specified-range-of-pages">Splitting
                            by Page Range</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents#splitting-by-a-fixed-number-of-pages">Splitting
                            by Page Count</a></li>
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
            </div>
        </>
    );
};
export default SplitPdfFunctional;