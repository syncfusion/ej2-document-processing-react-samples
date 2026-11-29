/**
 * Demonstrates drawing various shapes (polygon, pie, arc, ellipse, rectangle)
 * into a PDF document.
 */
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    PdfDocument,
    PdfPage,
    PdfGraphics,
    PdfBrush,
    PdfPen,
    PdfFontFamily,
    PdfFontStyle,
    PdfLineJoin
} from '@syncfusion/ej2-pdf';
class Shapes extends SampleBase<{}, {}> {
    // Lifecycle: placeholder for future initialization (no-op currently).
    componentDidMount(): void {
    }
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
        // Create document and first page
        const doc = new PdfDocument();
        const page: PdfPage = doc.addPage();
        const g: PdfGraphics = page.graphics;
        const headerFont = doc.embedFont(
            PdfFontFamily.helvetica,
            14,
            PdfFontStyle.bold
        );
        // ---------- Polygon example ----------
        // Configure pen and brushes then draw a regular polygon with a thick rounded outline.
        let pen = new PdfPen({ r: 0, g: 0, b: 0 }, 3);
        const pointNum = 16;
        const radius = 100;
        const center = { x: 140, y: 140 };
        const polygonPoints = this.makeRegularPolygon(
            center.x,
            center.y,
            radius,
            pointNum
        );
        pen._color = { r: 165, g: 42, b: 42 };
        pen._width = 10;
        pen._lineJoin = PdfLineJoin.round;
        const greenBrush = new PdfBrush({ r: 0, g: 128, b: 0 });
        g.drawString(
            'Polygon',
            headerFont,
            { x: 50, y: 0, width: 100, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        g.drawPolygon(polygonPoints, pen, greenBrush);
        // ---------- Pie shapes ----------
        // Draw several pie slices inside a rectangle to illustrate pie drawing.
        let rect = { x: 20, y: 280, width: 200, height: 200 };
        g.drawString(
            'Pie shape',
            headerFont,
            { x: 50, y: 250, width: 100, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        const brownBrush = new PdfBrush({ r: 165, g: 42, b: 42 });
        const green = new PdfBrush({ r: 0, g: 128, b: 0 });
        g.drawPie(rect, 180, 60, pen, green);
        g.drawPie(rect, 300, 60, pen, green);
        g.drawPie(rect, 60, 60, pen, green);
        // ---------- Arc examples ----------
        // Draw quarter-circle arcs with different offsets/colors to illustrate arcs API.
        g.drawString(
            'Arcs',
            headerFont,
            { x: 330, y: 0, width: 100, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        rect = { x: 310, y: 40, width: 200, height: 200 };
        g.drawArc(rect, 0, 90, new PdfPen({ r: 165, g: 42, b: 42 }, 11));
        g.drawArc({ x: rect.x - 10, y: rect.y, width: rect.width, height: rect.height }, 90, 90, new PdfPen({ r: 0, g: 100, b: 0 }, 11));
        g.drawArc({ x: rect.x - 10, y: rect.y - 10, width: rect.width, height: rect.height }, 180, 90, new PdfPen({ r: 165, g: 42, b: 42 }, 11));
        g.drawArc({ x: rect.x, y: rect.y - 10, width: rect.width, height: rect.height }, 270, 90, new PdfPen({ r: 0, g: 100, b: 0 }, 11));
        // ---------- Simple rectangle ----------
        // Draw a filled rectangle with a colored border as an example.
        rect = { x: 310, y: 280, width: 200, height: 100 };
        g.drawString(
            'Simple Rectangle',
            headerFont,
            { x: 310, y: 255, width: 150, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        g.drawRectangle(rect, new PdfPen({ r: 165, g: 42, b: 42 }, 11), green);
        // ---------- Shapes that span pages ----------
        // Draw tall ellipses that extend beyond current page to demonstrate pagination handling.
        g.drawString(
            'Shape with pagination',
            headerFont,
            { x: 300, y: 390, width: 200, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        g.drawEllipse({ x: 300, y: 450, width: 160, height: 1100 }, brownBrush);
        g.drawEllipse({ x: 320, y: 480, width: 160, height: 1100 }, green);
        const page2 = doc.addPage();
        const g2 = page2.graphics;
        // Continue the large ellipses on the second page with negative Y offsets.
        g2.drawEllipse({ x: 300, y: -480, width: 160, height: 1100 }, brownBrush);
        g2.drawEllipse({ x: 320, y: -450, width: 160, height: 1100 }, green);
        // ---------- Transparency examples ----------
        // Demonstrate layered semi-transparent rectangles and different alpha values.
        g2.drawString(
            'Transparent Rectangles',
            headerFont,
            { x: 50, y: 80, width: 200, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        let r = { x: 10, y: 150, width: 100, height: 100 };
        let p = new PdfPen({ r: 0, g: 0, b: 0 }, 1);
        let b = new PdfBrush({ r: 0, g: 100, b: 0 });
        g2.drawRectangle(r, p, b);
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
        g2.drawRectangle(r, new PdfPen({ r: 0, g: 0, b: 0 }, 1), new PdfBrush({ r: 0, g: 128, b: 0 }));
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
                <div id="action-description">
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