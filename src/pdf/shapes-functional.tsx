/**
 * Demonstrates drawing various shapes (polygon, pie, arc, ellipse, rectangle)
 * into a PDF document.
 */
import * as React from 'react';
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
import { updateSampleSection } from '../common/sample-base';
const ShapesFunctional: React.FC = () => {
    // Hook placeholder (no side-effects currently) — kept for future initialization if needed.
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    // Utility: create vertex list for a regular polygon centered at (cx,cy) with radius r.
    const makeRegularPolygon = (
        cx: number,
        cy: number,
        r: number,
        pointNum: number
    ): Array<{ x: number; y: number }> => {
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
    };
    // Main PDF generator: draws multiple example shapes and demonstrates styling and transparency.
    const createPDF = (): void => {
        // Create document, add page and get graphics context.
        const doc = new PdfDocument();
        const page: PdfPage = doc.addPage();
        const g: PdfGraphics = page.graphics;
        // Header font and default pen; colors and brushes declared near usage.
        const headerFont = doc.embedFont(
            PdfFontFamily.helvetica,
            14,
            PdfFontStyle.bold
        );
        // ---------- Polygon example ----------
        // Configure pen for polygon outline and brush for fill.
        let pen = new PdfPen({ r: 0, g: 0, b: 0 }, 3);
        const pointNum = 16;
        const radius = 100;
        const center = { x: 140, y: 140 };
        const polygonPoints = makeRegularPolygon(
            center.x,
            center.y,
            radius,
            pointNum
        );
        // Style adjustments for a bold rounded polygon stroke.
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
        // ---------- Pie shape examples ----------
        // Draw multiple pie slices in a bounding rectangle.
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
        // Draw quarter-circle arcs with different offsets and colors.
        g.drawString(
            'Arcs',
            headerFont,
            { x: 330, y: 0, width: 100, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        rect = { x: 310, y: 40, width: 200, height: 200 };
        g.drawArc(rect, 0, 90, new PdfPen({ r: 165, g: 42, b: 42 }, 11));
        g.drawArc(
            { x: rect.x - 10, y: rect.y, width: rect.width, height: rect.height },
            90,
            90,
            new PdfPen({ r: 0, g: 100, b: 0 }, 11)
        );
        g.drawArc(
            { x: rect.x - 10, y: rect.y - 10, width: rect.width, height: rect.height },
            180,
            90,
            new PdfPen({ r: 165, g: 42, b: 42 }, 11)
        );
        g.drawArc(
            { x: rect.x, y: rect.y - 10, width: rect.width, height: rect.height },
            270,
            90,
            new PdfPen({ r: 0, g: 100, b: 0 }, 11)
        );
        // ---------- Simple rectangle ----------
        // Draw a filled rectangle with colored border.
        rect = { x: 310, y: 280, width: 200, height: 100 };
        g.drawString(
            'Simple Rectangle',
            headerFont,
            { x: 310, y: 255, width: 150, height: 100 },
            new PdfBrush({ r: 0, g: 0, b: 139 })
        );
        g.drawRectangle(
            rect,
            new PdfPen({ r: 165, g: 42, b: 42 }, 11),
            green
        );
        // ---------- Shapes spanning pages (pagination) ----------
        // Draw very tall ellipses that continue onto next page to show pagination behavior.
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
        g2.drawEllipse({ x: 300, y: -480, width: 160, height: 1100 }, brownBrush);
        g2.drawEllipse({ x: 320, y: -450, width: 160, height: 1100 }, green);
        // ---------- Transparency examples ----------
        // Stack semi-transparent rectangles to demonstrate alpha blending.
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
        g2.drawRectangle(
            r,
            new PdfPen({ r: 165, g: 42, b: 42 }, 1),
            new PdfBrush({ r: 165, g: 42, b: 42 })
        );
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.5);
        g2.drawRectangle(r, p, new PdfBrush({ r: 0, g: 100, b: 0 }));
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.25);
        g2.drawRectangle(
            r,
            new PdfPen({ r: 0, g: 0, b: 255 }, 1),
            new PdfBrush({ r: 128, g: 128, b: 128 })
        );
        r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
        g2.setTransparency(0.1);
        g2.drawRectangle(
            r,
            new PdfPen({ r: 0, g: 0, b: 0 }, 1),
            new PdfBrush({ r: 0, g: 128, b: 0 })
        );
        // Save and cleanup document resources.
        doc.save('Shapes.pdf');
        doc.destroy();
    };
    return (
        <div>
            {/* UI: description and button to trigger shape rendering into a PDF */}
            <div className="control-section">
                <div className="tablediv" style={{ fontSize: '14px' }}>
                    Click the button to view a PDF document generated by JavaScript PDF Library.
                    Please note that Adobe Reader or its equivalent is required to view the resultant document.
                </div>
                <div className="button-section" style={{ marginLeft: '15px', marginTop: '20px' }}>
                    <div id="button-control">
                        <div className="row">
                            <ButtonComponent
                                id="shapebtn"
                                cssClass="e-btn"
                                content="Generate PDF"
                                style={{ width: '150px', textTransform: 'capitalize' }}
                                onClick={createPDF}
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
};
export default ShapesFunctional;