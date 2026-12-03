// Imports: React and Syncfusion PDF APIs used to read and split PDF files.
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { updateSampleSection } from '../common/sample-base';

// Default sample PDF used when user doesn't upload a file.
const DEFAULT_PDF_NAME = 'pdf-succinctly.pdf';
const DEFAULT_PDF_URL =
    'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';

export class SplitPdf extends React.Component {
    // Lifecycle: initialize UI handlers when component mounts.
    componentDidMount(): void {
        this.initUI();
        // initialize NumericTextBox controls (attach to inputs)
        const elFrom = document.getElementById('fromPage') as HTMLInputElement | null;
        const elTo = document.getElementById('toPage') as HTMLInputElement | null;
        const elFileCount = document.getElementById('fileCountInput') as HTMLInputElement | null;
        const elPagesPer = document.getElementById('pagesPerFileInput') as HTMLInputElement | null;
        new NumericTextBox({ min: 1, value: elFrom ? parseInt(elFrom.value || '1', 10) : 1, format: 'n0', width: '120px', showSpinButton: true }, '#fromPage');
        new NumericTextBox({ min: 1, value: elTo ? parseInt(elTo.value || '1', 10) : 1, format: 'n0', width: '120px', showSpinButton: true }, '#toPage');
        new NumericTextBox({ min: 1, value: elFileCount ? parseInt(elFileCount.value || '2', 10) : 2, format: 'n0', width: '120px', showSpinButton: true }, '#fileCountInput');
        new NumericTextBox({ min: 1, value: elPagesPer ? parseInt(elPagesPer.value || '1', 10) : 1, format: 'n0', width: '120px', showSpinButton: true }, '#pagesPerFileInput');
    }

    private controlInt(id: string, fallback = '1'): number {
        const el = document.getElementById(id) as HTMLElement | null;
        if (!el) return parseInt(fallback, 10);
        const inst = (el as any).ej2_instances && (el as any).ej2_instances[0];
        const val = inst && typeof inst.value !== 'undefined' ? String(inst.value) : ((el as HTMLInputElement).value || fallback);
        return parseInt(val, 10) || parseInt(fallback, 10);
    }
    // initUI: wire up file input change and radio button listeners and set initial filename.
    initUI(): void {
        const fileInput = document.getElementById('fileUpload') as HTMLInputElement | null;
        const fileNameSpan = document.getElementById('fileName') as HTMLSpanElement | null;
        if (fileNameSpan) fileNameSpan.textContent = DEFAULT_PDF_NAME;
        fileInput?.addEventListener('change', () => {
            if (fileNameSpan) {
                fileNameSpan.textContent = fileInput.files?.[0]?.name || DEFAULT_PDF_NAME;
            }
        });
        const radios = document.querySelectorAll('input[name="splitOption"]');
        radios.forEach(r => r.addEventListener('change', this.updateVisibility));
        this.updateVisibility();
    }
    // updateVisibility: show/hide UI sections based on selected split option.
    updateVisibility(): void {
        const selected =
            (document.querySelector('input[name="splitOption"]:checked') as HTMLInputElement | null)?.value;
        (document.getElementById('rangeSection') as HTMLDivElement).style.display =
            selected === 'fixed' ? 'block' : 'none';
        (document.getElementById('fileCountSection') as HTMLDivElement).style.display =
            selected === 'fileCount' ? 'block' : 'none';
        (document.getElementById('pageCountSection') as HTMLDivElement).style.display =
            selected === 'pageCount' ? 'block' : 'none';
    }
    // getInputPdfBytes: return uploaded file bytes if present, otherwise fetch the default sample PDF.
    async getInputPdfBytes(): Promise<Uint8Array> {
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
    }
    // buildRangesForFileCount: divide totalPages into nearly equal ranges for requested number of files.
    buildRangesForFileCount(
        totalPages: number,
        numberOfFiles: number
    ): Array<[number, number]> {
        const ranges: Array<[number, number]> = [];
        const per = Math.ceil(totalPages / Math.max(1, numberOfFiles));
        let start = 0;
        while (start < totalPages) {
            const end = Math.min(start + per - 1, totalPages - 1);
            ranges.push([start, end]);
            start = end + 1;
        }
        return ranges;
    }
    // splitPdf: orchestrates reading the PDF, selecting split strategy and saving each part.
    splitPdf = async (): Promise<void> => {
        const bytes = await this.getInputPdfBytes();
        const pdf = new PdfDocument(bytes);
        // Attach library split event to receive each produced part and save it.
        (pdf as any).splitEvent = (_: any, args: any) => {
            const part = new PdfDocument(args.pdfData);
            part.save(`SplittedDoc_${args.index + 1}.pdf`);
            part.destroy();
        };
        const total = pdf.pageCount;
        // Fixed range option: validate and split by the provided from/to pages.
        if ((document.getElementById('fixedRange') as HTMLInputElement).checked) {
            const from = this.controlInt('fromPage', '1');
            const to = this.controlInt('toPage', '1');
            if (isNaN(from) || isNaN(to) || from < 1 || to < from || to > total) {
                alert(`Please enter a valid page range between 1 and ${total}.`);
                pdf.destroy();
                return;
            }
            (pdf as any).splitByPageRanges([[from - 1, to - 1]]);
        }
        // File count option: compute balanced ranges and split accordingly.
        if ((document.getElementById('fileCount') as HTMLInputElement).checked) {
            const count = Math.max(1, this.controlInt('fileCountInput', '2'));
            const ranges = this.buildRangesForFileCount(total, count);
            (pdf as any).splitByPageRanges(ranges);
        }
        // Page count option: split by fixed number of pages per output file.
        if ((document.getElementById('pageCount') as HTMLInputElement).checked) {
            const per = Math.max(1, this.controlInt('pagesPerFileInput', '1'));
            (pdf as any).splitByFixedNumber(per);
        }
        // Cleanup main document after splitting.
        pdf.destroy();
    };
    render(): JSX.Element {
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
                                <span id="fileName" aria-live="polite">SplitPDF.pdf</span>
                            </div>
                            <div>
                                <label> <strong> Select the below options to split by: </strong></label>
                                <div className="radio-group" role="radiogroup" aria-label="Split options">
                                    <label className="radio-option">
                                        <input type="radio" id="fixedRange" name="splitOption" value="fixed" defaultChecked />
                                        Fixed Range
                                    </label>
                                    <label className="radio-option">
                                        <input type="radio" id="fileCount" name="splitOption" value="fileCount" />
                                        File Count
                                    </label>
                                    <label className="radio-option">
                                        <input type="radio" id="pageCount" name="splitOption" value="pageCount" />
                                        Page Count
                                    </label>
                                </div>
                            </div>
                            <div id="fileCountSection" style={{ display: 'none' }}>
                                <label htmlFor="fileCountInput"><strong>Number of files</strong></label>
                                <div className="filecount-group">
                                    <input type="number" id="fileCountInput" defaultValue={2} min={1} inputMode="numeric" />
                                </div>
                            </div>
                            <div id="pageCountSection" style={{ display: 'none' }}>
                                <label htmlFor="pagesPerFileInput"><strong>Pages per file</strong></label>
                                <div className="pagecount-group">
                                    <input type="number" id="pagesPerFileInput" defaultValue={1} min={1} inputMode="numeric" />
                                </div>
                            </div>
                            <div id="rangeSection" style={{ display: 'none' }}>
                                <label><strong>Enter page ranges to split:</strong></label>
                                <div className="range-group">
                                    <label htmlFor="fromPage">From</label>
                                    <input type="number" id="fromPage" defaultValue={1} min={1} inputMode="numeric" />
                                    <label htmlFor="toPage">To</label>
                                    <input type="number" id="toPage" defaultValue={1} min={1} inputMode="numeric" />
                                </div>
                            </div>
                            <div>
                                <p>
                                    Click the button to view a PDF document generated by JavaScript PDF library. Please note
                                    that Adobe Reader or its equivalent is required to view the resultant document.
                                </p>
                            </div>
                            <div className="actions">
                                <ButtonComponent cssClass="e-btn" content="Split PDF" onClick={this.splitPdf} />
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
    }
}