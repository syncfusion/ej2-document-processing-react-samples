// Imports: React, Syncfusion button and PDF primitives used to configure pages and draw content.
import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import {
    PdfDocument,
    PdfPageSettings,
    PdfMargins,
    PdfPen,
    PdfBrush,
    PdfFontFamily,
    PdfFontStyle,
    PdfPageOrientation,
    PdfRotationAngle
} from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';
import { DropDownList } from '@syncfusion/ej2-react-dropdowns';
const PageSettingsFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();
    }, []);
    // Ref to the pages count input so we can increment it programmatically.
    const pageCountRef = React.useRef<HTMLInputElement>(null);
    // createPdf: constructs a PdfDocument using user-selected page size, orientation, margins, rotation and page count.
    const createPdf = (): void => {
        // Read selected values from the form controls.
        function controlValue(id: string, fallback: string) {
            const el = document.getElementById(id) as HTMLElement | null;
            if (!el) {
                return fallback;
            }
            const inst = (el as any).ej2_instances && (el as any).ej2_instances[0];
            if (inst && typeof inst.value !== 'undefined') {
                return String(inst.value || fallback);
            }
            return ((el as HTMLInputElement).value || fallback);
        }
        const ps = controlValue('ps', 'A4');
        const po = controlValue('po', 'Portrait');
        const pm = controlValue('pm', 'No margin');
        const pr = controlValue('pr', '0');
        const pageCount = Math.max(1, parseInt((document.getElementById('pageCount') as HTMLInputElement)?.value ?? '1', 10) || 1);
        // Configure page settings based on selections.
        const settings = new PdfPageSettings();
        settings.size = getPageSize(ps);
        settings.orientation =
            po === 'Portrait'
                ? PdfPageOrientation.portrait
                : PdfPageOrientation.landscape;
        settings.rotation = getRotationAngle(pr);
        settings.margins = new PdfMargins(getMargin(pm));
        // Create PDF and drawing resources (pens, brushes, fonts).
        const pdf = new PdfDocument();
        const pen = new PdfPen({ r: 0, g: 0, b: 0 }, 6);
        const bgBrush = new PdfBrush({ r: 144, g: 238, b: 144 });
        const textBrush = new PdfBrush({ r: 0, g: 0, b: 0 });
        const font = pdf.embedFont(
            PdfFontFamily.helvetica,
            16,
            PdfFontStyle.regular
        );
        // Loop to add requested number of pages, draw background, divider and footer text.
        for (let i = 0; i < pageCount; i++) {
            let page: any;
            if ((pdf as any).addSection) {
                const section = (pdf as any).addSection(settings);
                if (section.pageSettings && section.pageSettings.transition) {
                    section.pageSettings.transition.pageDuration = 1;
                    section.pageSettings.transition.duration = 1;
                    if ((pdf as any).PdfTransitionStyle && typeof (pdf as any).PdfTransitionStyle.box !== 'undefined') {
                        section.pageSettings.transition.style = (pdf as any).PdfTransitionStyle.box;
                    } else {
                        section.pageSettings.transition.style = 'Box';
                    }
                }
                page = section.addPage();
            } else {
                page = pdf.addPage(settings);
            }
            const g = page.graphics;
            const size = g.clientSize;
            // Draw full-page background rectangle to visualize page size/margins.
            g.drawRectangle(
                { x: 0, y: 0, width: size.width, height: size.height },
                bgBrush
            );
            // Draw a horizontal divider line near the top.
            g.drawLine(
                pen,
                { x: 0, y: 100 },
                { x: Math.min(300, size.width), y: 100 }
            );
            // Draw page number/footer using computed client size.
            g.drawString(
                `Page ${i + 1} of ${pageCount}`,
                font,
                {
                    x: size.width - 150,
                    y: size.height - 40,
                    width: 140,
                    height: 30
                },
                textBrush
            );
        }
        // Save the generated PDF and clean up resources.
        pdf.save('PageSettings.pdf');
        pdf.destroy();
    };
    // addPage: increment the pages count shown in the UI (keeps input readOnly but modifiable via this control).
    const addPage = () => {
        if (pageCountRef.current) {
            const val = parseInt(pageCountRef.current.value, 10) || 1;
            pageCountRef.current.value = String(val + 1);
        }
    };
    // Render UI: styles and controls
    return (
        <>
            <style>{`
        :root {
    --label-width: 180px;
    --control-width: 220px;
    --row-gap: 12px;
    --col-gap: 12px;
  }
  body {
    font-family: Arial, sans-serif;
    font-size: 14px;
    margin: 24px;
    color: #333;
  }
  .control-section {
    max-width: none;
  }
  .control-section p {
    margin-bottom: 16px;
  }
    .form-container {
        display: grid;
        grid-template-columns: var(--label-width) auto;
        column-gap: var(--col-gap);
        row-gap: var(--row-gap);
        align-items: start;
        justify-items: start;
    }
    .form-container > p:first-child {
        grid-column: 1 / -1;
    }
  .form-label {
    text-align: left;
    white-space: nowrap;
  }
  select,
  input[type="text"] {
    width: var(--control-width);
    padding: 6px;
    font-size: 14px;
    box-sizing: border-box;
  }
  .pages-inline {
    display: flex;
    gap: 8px;
    align-items: center;
  }
    .pages-inline input[type="text"] {
        width: 100px;
        text-align: center;
        height: 36px;
        padding: 6px 10px;
        box-sizing: border-box;
        border: 1px solid #d1d5db;
        border-radius: 6px;
        background: transparent;
        outline: none;
        font-size: 14px;
    }
  .pages-inline button {
    height: 36px;
    padding: 6px 12px;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    border-radius: 4px;
    box-sizing: border-box;
  }
  .actions {
    margin-top: 16px;
  }
    button {
        padding: 6px 12px;
        font-size: 14px;
        cursor: pointer;
    }

    .apply-transition input[type="checkbox"] {
        width: 20px;
        height: 20px;
        transform: scale(0.75);
        cursor: pointer;
    }
    `}</style>
            <div className="control-section">
                <div className="form-container">
                    <label className="form-label" htmlFor="ps">Page Size :</label>
                    <DropDownListComponent id="ps" dataSource={["Letter", "Legal", "A3", "A4", "A5", "B4", "B5"]} value="A4" width="220px" />
                    <label className="form-label" htmlFor="po">Page Orientation :</label>
                    <DropDownListComponent id="po" dataSource={["Portrait", "Landscape"]} value="Portrait" width="220px" />
                    <label className="form-label" htmlFor="pm">Page Margin :</label>
                    <DropDownListComponent id="pm" dataSource={["No margin", "Small", "Large"]} value="No margin" width="220px" />
                    <label className="form-label" htmlFor="pr">Page Rotation :</label>
                    <DropDownListComponent id="pr" dataSource={["0", "90", "180", "270"]} value="0" width="220px" />
                    <label className="form-label">Pages Count :</label>
                    <div className="pages-inline">
                        <input id="pageCount" type="text" ref={pageCountRef} readOnly defaultValue="1" />
                        <ButtonComponent content="Add Page" onClick={addPage} />
                    </div>
                </div>
                <br />
                <div>
                    <p>
                        Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its
                        equivalent is required to view the resultant document.
                    </p>
                </div>
                <div className="actions">
                    <ButtonComponent content="Generate PDF" onClick={createPdf} />
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>
                        This sample demonstrates adding pages with different settings such as rotation, orientation and page size.
                    </p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the comprehensive page settings and management features of the Syncfusion JavaScript
                        PDF Library.
                        It showcases how to create PDF documents with various page configurations including different page sizes
                        (Letter, Legal, A3, A4, A5, B4, B5), orientations (Portrait, Landscape), margins, and rotation angles. The
                        sample demonstrates dynamic page creation, page manipulation, and section management for flexible document
                        layouts.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Multiple page sizes</strong> - Support for standard page sizes including Letter, Legal, A3, A4,
                            A5, B4, B5, and custom sizes.</li>
                        <li><strong>Page orientation</strong> - Configure pages in Portrait or Landscape orientation for flexible
                            document layouts.</li>
                        <li><strong>Page margins</strong> - Set custom margins for consistent content spacing and document
                            aesthetics.</li>
                        <li><strong>Page rotation</strong> - Rotate pages at 0°, 90°, 180°, or 270° for specialized content
                            presentation.</li>
                        <li><strong>Dynamic page management</strong> - Add, insert, remove, and rearrange pages programmatically.
                        </li>
                        <li><strong>Section management</strong> - Create and manage document sections with different settings.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages">Pages</a>
                        </li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages#removing-pages-from-a-document">Removing
                            Pages</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages#add-rotated-pdf-pages">Adding
                            Rotated Pages</a></li>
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
export default PageSettingsFunctional;
// getPageSize: returns numeric width/height for common paper sizes.
function getPageSize(name: string) {
    const sizes: Record<string, { width: number; height: number }> = {
        Letter: { width: 612, height: 792 },
        Legal: { width: 612, height: 1008 },
        A3: { width: 842, height: 1191 },
        A4: { width: 595, height: 842 },
        A5: { width: 420, height: 595 },
        B4: { width: 729, height: 1032 },
        B5: { width: 516, height: 729 }
    };
    return sizes[name] ?? sizes.A4;
}
// getMargin: maps friendly names to numeric margin values (in PDF units).
function getMargin(name: string): number {
    if (name === 'Small') return 20;
    if (name === 'Large') return 40;
    return 0;
}
// getRotationAngle: converts string selection to PdfRotationAngle enum.
function getRotationAngle(val: string): PdfRotationAngle {
    switch (val) {
        case '90':
            return PdfRotationAngle.angle90;
        case '180':
            return PdfRotationAngle.angle180;
        case '270':
            return PdfRotationAngle.angle270;
        default:
            return PdfRotationAngle.angle0;
    }
}