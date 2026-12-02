/**
 * Demonstrates drawing various shapes (polygon, pie, arc, ellipse, rectangle)
 * into a PDF document.
 */
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDocument, PdfPage, PdfGraphics, PdfStandardFont, PdfBrush, PdfPen, PdfFontFamily, PdfFontStyle, PdfLineJoin, PdfShapeElement, PdfShapeType, PdfLayoutFormat, PdfLayoutType, PdfLayoutBreakType } from '@syncfusion/ej2-pdf';

class Shapes extends SampleBase<{}, {}> {
    // Utility: create the vertex list for a regular polygon centered at (cx,cy) with radius r.
    private makeRegularPolygon(
        cx: number,
        cy: number,
        r: number,
        pointNum: number
    ): Array<{ x: number; y: number }> {
        const pts: Array<{ x: number; y: number }> = [];
        const f = (360.0 / pointNum) * Math.PI / 180.0;
        for (let i = 0; i < pointNum; i++) {
            const theta = i * f;
            pts.push({
                x: Math.cos(theta) * r + cx,
                y: Math.sin(theta) * r + cy
            });
        }
        return pts;
    }
    // Main generator: assemble a PDF demonstrating polygons, pies, arcs, rectangles, ellipses and transparency.
    private generatePdf = (): void => {
        // Create document and first page.
        const doc = new PdfDocument();
        const page: PdfPage = doc.addPage();
        const g: PdfGraphics = page.graphics;
        // Header font and section brushes/pen used throughout the sample.
        const headerFont: PdfStandardFont = new PdfStandardFont(PdfFontFamily.helvetica, 14, PdfFontStyle.bold);
        const darkBlueBrush = new PdfBrush({ r: 0, g: 0, b: 139 });
        const greenBrush = new PdfBrush({ r: 0, g: 128, b: 0 });
        const brownBrush = new PdfBrush({ r: 165, g: 42, b: 42 });
        // Brown rounded pen used by the polygon and pie sections.
        const brownPen = new PdfPen({ r: 165, g: 42, b: 42 }, 10, { lineJoin: PdfLineJoin.round });
        // ---------- Polygon example ----------
        const pointNum = 16;
        const radius = 100;
        const center = { x: 140, y: 140 };
        const polygonPoints = this.makeRegularPolygon(center.x, center.y, radius, pointNum);
        g.drawString('Polygon', headerFont, { x: 50, y: 0, width: 100, height: 100 }, darkBlueBrush);
        g.drawPolygon(polygonPoints, brownPen, greenBrush);
        // ---------- Pie shapes ----------
        // Draw three pie slices forming a circle.
        const pieBounds = { x: 20, y: 280, width: 200, height: 200 };
        g.drawString('Pie shape', headerFont, { x: 50, y: 250, width: 100, height: 100 }, darkBlueBrush);
        g.drawPie(pieBounds, 180, 60, brownPen, greenBrush);
        g.drawPie(pieBounds, 360 - 60, 60, brownPen, greenBrush);
        g.drawPie(pieBounds, 60, 60, brownPen, greenBrush);
        // ---------- Arc examples ----------
        // Draw four arcs forming a circle with alternating colors.
        g.drawString('Arcs', headerFont, { x: 330, y: 0, width: 100, height: 100 }, darkBlueBrush);
        const arcBounds = { x: 310, y: 40, width: 200, height: 200 };
        g.drawArc(arcBounds, 0, 90, new PdfPen({ r: 165, g: 42, b: 42 }, 11));
        g.drawArc({ x: arcBounds.x - 10, y: arcBounds.y, width: arcBounds.width, height: arcBounds.height }, 90, 90, new PdfPen({ r: 0, g: 100, b: 0 }, 11));
        g.drawArc({ x: arcBounds.x - 10, y: arcBounds.y - 10, width: arcBounds.width, height: arcBounds.height }, 180, 90, new PdfPen({ r: 165, g: 42, b: 42 }, 11));
        g.drawArc({ x: arcBounds.x, y: arcBounds.y - 10, width: arcBounds.width, height: arcBounds.height }, 270, 90, new PdfPen({ r: 0, g: 100, b: 0 }, 11));
        // ---------- Simple rectangle ----------
        // Draw a simple rectangle with brown stroke and green fill.
        const rectBounds = { x: 310, y: 280, width: 200, height: 100 };
        g.drawString('Simple Rectangle', headerFont, { x: 310, y: 255, width: 150, height: 100 }, darkBlueBrush);
        g.drawRectangle(rectBounds, new PdfPen({ r: 165, g: 42, b: 42 }, 11), greenBrush);
        // ---------- Shapes that span pages ----------
        // Draw ellipses that paginate across exactly two pages.
        g.drawString('Shape with pagination', headerFont, { x: 310, y: 395, width: 200, height: 30 }, darkBlueBrush);
        const layoutFormat: PdfLayoutFormat = new PdfLayoutFormat();
        layoutFormat.layout = PdfLayoutType.paginate;
        layoutFormat.break = PdfLayoutBreakType.fitPage;
        const brownEllipse: PdfShapeElement = {
            shape: { type: PdfShapeType.Ellipse, bounds: { x: 300, y: 430, width: 160, height: 1060 } },
            brush: brownBrush,
            layoutFormat: { layoutType: layoutFormat.layout, breakType: layoutFormat.break }
        };
        const greenEllipse: PdfShapeElement = {
            shape: { type: PdfShapeType.Ellipse, bounds: { x: 320, y: 460, width: 160, height: 1060 } },
            brush: greenBrush,
            layoutFormat: { layoutType: layoutFormat.layout, breakType: layoutFormat.break }
        };
        page.drawShapeElement(brownEllipse);
        page.drawShapeElement(greenEllipse);
        // ---------- Transparency examples ----------
        // Draw overlapping transparent rectangles on the last page.
        const page2 = doc.getPage(doc.pageCount - 1);
        const g2 = page2.graphics;
        g2.drawString('Transparent Rectangles', headerFont, { x: 50, y: 80, width: 200, height: 100 }, darkBlueBrush);
        let r = { x: 10, y: 150, width: 100, height: 100 };
        let p = new PdfPen({ r: 0, g: 0, b: 0 }, 1);
        g2.drawRectangle(r, p, new PdfBrush({ r: 0, g: 100, b: 0 }));
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.7);
        g2.drawRectangle(r, new PdfPen({ r: 165, g: 42, b: 42 }, 1), new PdfBrush({ r: 165, g: 42, b: 42 }));
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.5);
        g2.drawRectangle(r, p, new PdfBrush({ r: 0, g: 100, b: 0 }));
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.25);
        g2.drawRectangle(r, new PdfPen({ r: 0, g: 0, b: 255 }, 1), new PdfBrush({ r: 128, g: 128, b: 128 }));
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.1);
        g2.drawRectangle(r, p, new PdfBrush({ r: 0, g: 128, b: 0 }));
        // Save resulting document and free resources.
        doc.save('Shapes.pdf');
        doc.destroy();
    };
    render(): JSX.Element {
        return (
            <div>
                <div className="control-section">
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        Click the button to view a PDF document generated by JavaScript PDF Library.
                        Please note that Adobe Reader or its equivalent is required to view the resultant document.
                    </div>
                    <div className="button-section" style={{ marginLeft: '15px', marginTop: '20px' }}>
                        <div id="button-control">
                            <div className="row">
                                {/* UI: button to trigger PDF generation for the shapes sample */}
                                <ButtonComponent
                                    id="shapebtn"
                                    cssClass="e-btn"
                                    content="Generate PDF"
                                    style={{ width: '150px', textTransform: 'capitalize' }}
                                    onClick={this.generatePdf}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    This sample demonstrates drawing of <a href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes">shapes</a> such as Ellipse, Arcs, Polygon, Pie, and Rectangle in the PDF document.
                </div>
                <div id="description">
                    <p>This sample demonstrates the comprehensive shape drawing features of the Syncfusion JavaScript PDF Library.
                        It showcases how to create various geometric shapes including rectangles, ellipses, circles, arcs, polygons, and
                        pie charts with customizable styling. The sample demonstrates shape positioning, sizing, coloring, and styling
                        for creating professional diagrams, charts, and visual content within PDF documents.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Multiple shape types</strong> - Support for rectangles, ellipses, circles, arcs, polygons, and pie
                            shapes.</li>
                        <li><strong>Shape positioning</strong> - Precise control of shape placement using coordinates and dimensions.
                        </li>
                        <li><strong>Customizable appearance</strong> - Apply colors, borders, line styles, and fill patterns to shapes.
                        </li>
                        <li><strong>Stroke and fill control</strong> - Independent control of border and fill properties for shapes.
                        </li>
                        <li><strong>Complex shapes</strong> - Create compound shapes and paths for advanced graphics.</li>
                        <li><strong>Shape rotation and transformation</strong> - Apply rotation and transformations to shapes.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes">Shapes</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes#polygon">Drawing
                            Polygons</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes#path">PDF
                            Shapes - Path</a></li>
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
export default Shapes;