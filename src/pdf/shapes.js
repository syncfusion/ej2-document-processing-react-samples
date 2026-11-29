"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Demonstrates drawing various shapes (polygon, pie, arc, ellipse, rectangle)
 * into a PDF document.
 */
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var Shapes = /** @class */ (function (_super) {
    __extends(Shapes, _super);
    function Shapes() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Main generator: assemble a PDF demonstrating polygons, pies, arcs, rectangles, ellipses and transparency.
        _this.generatePdf = function () {
            // Create document and first page
            var doc = new ej2_pdf_1.PdfDocument();
            var page = doc.addPage();
            var g = page.graphics;
            var headerFont = doc.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 14, ej2_pdf_1.PdfFontStyle.bold);
            // ---------- Polygon example ----------
            // Configure pen and brushes then draw a regular polygon with a thick rounded outline.
            var pen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 0 }, 3);
            var pointNum = 16;
            var radius = 100;
            var center = { x: 140, y: 140 };
            var polygonPoints = _this.makeRegularPolygon(center.x, center.y, radius, pointNum);
            pen._color = { r: 165, g: 42, b: 42 };
            pen._width = 10;
            pen._lineJoin = ej2_pdf_1.PdfLineJoin.round;
            var greenBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 128, b: 0 });
            g.drawString('Polygon', headerFont, { x: 50, y: 0, width: 100, height: 100 }, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 }));
            g.drawPolygon(polygonPoints, pen, greenBrush);
            // ---------- Pie shapes ----------
            // Draw several pie slices inside a rectangle to illustrate pie drawing.
            var rect = { x: 20, y: 280, width: 200, height: 200 };
            g.drawString('Pie shape', headerFont, { x: 50, y: 250, width: 100, height: 100 }, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 }));
            var brownBrush = new ej2_pdf_1.PdfBrush({ r: 165, g: 42, b: 42 });
            var green = new ej2_pdf_1.PdfBrush({ r: 0, g: 128, b: 0 });
            g.drawPie(rect, 180, 60, pen, green);
            g.drawPie(rect, 300, 60, pen, green);
            g.drawPie(rect, 60, 60, pen, green);
            // ---------- Arc examples ----------
            // Draw quarter-circle arcs with different offsets/colors to illustrate arcs API.
            g.drawString('Arcs', headerFont, { x: 330, y: 0, width: 100, height: 100 }, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 }));
            rect = { x: 310, y: 40, width: 200, height: 200 };
            g.drawArc(rect, 0, 90, new ej2_pdf_1.PdfPen({ r: 165, g: 42, b: 42 }, 11));
            g.drawArc({ x: rect.x - 10, y: rect.y, width: rect.width, height: rect.height }, 90, 90, new ej2_pdf_1.PdfPen({ r: 0, g: 100, b: 0 }, 11));
            g.drawArc({ x: rect.x - 10, y: rect.y - 10, width: rect.width, height: rect.height }, 180, 90, new ej2_pdf_1.PdfPen({ r: 165, g: 42, b: 42 }, 11));
            g.drawArc({ x: rect.x, y: rect.y - 10, width: rect.width, height: rect.height }, 270, 90, new ej2_pdf_1.PdfPen({ r: 0, g: 100, b: 0 }, 11));
            // ---------- Simple rectangle ----------
            // Draw a filled rectangle with a colored border as an example.
            rect = { x: 310, y: 280, width: 200, height: 100 };
            g.drawString('Simple Rectangle', headerFont, { x: 310, y: 255, width: 150, height: 100 }, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 }));
            g.drawRectangle(rect, new ej2_pdf_1.PdfPen({ r: 165, g: 42, b: 42 }, 11), green);
            // ---------- Shapes that span pages ----------
            // Draw tall ellipses that extend beyond current page to demonstrate pagination handling.
            g.drawString('Shape with pagination', headerFont, { x: 300, y: 390, width: 200, height: 100 }, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 }));
            g.drawEllipse({ x: 300, y: 450, width: 160, height: 1100 }, brownBrush);
            g.drawEllipse({ x: 320, y: 480, width: 160, height: 1100 }, green);
            var page2 = doc.addPage();
            var g2 = page2.graphics;
            // Continue the large ellipses on the second page with negative Y offsets.
            g2.drawEllipse({ x: 300, y: -480, width: 160, height: 1100 }, brownBrush);
            g2.drawEllipse({ x: 320, y: -450, width: 160, height: 1100 }, green);
            // ---------- Transparency examples ----------
            // Demonstrate layered semi-transparent rectangles and different alpha values.
            g2.drawString('Transparent Rectangles', headerFont, { x: 50, y: 80, width: 200, height: 100 }, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 }));
            var r = { x: 10, y: 150, width: 100, height: 100 };
            var p = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 0 }, 1);
            var b = new ej2_pdf_1.PdfBrush({ r: 0, g: 100, b: 0 });
            g2.drawRectangle(r, p, b);
            r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
            g2.setTransparency(0.7);
            g2.drawRectangle(r, new ej2_pdf_1.PdfPen({ r: 165, g: 42, b: 42 }, 1), new ej2_pdf_1.PdfBrush({ r: 165, g: 42, b: 42 }));
            r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
            g2.setTransparency(0.5);
            g2.drawRectangle(r, p, new ej2_pdf_1.PdfBrush({ r: 0, g: 100, b: 0 }));
            r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
            g2.setTransparency(0.25);
            g2.drawRectangle(r, new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 255 }, 1), new ej2_pdf_1.PdfBrush({ r: 128, g: 128, b: 128 }));
            r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
            g2.setTransparency(0.1);
            g2.drawRectangle(r, new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 0 }, 1), new ej2_pdf_1.PdfBrush({ r: 0, g: 128, b: 0 }));
            // Save resulting document and free resources.
            doc.save('Shapes.pdf');
            doc.destroy();
        };
        return _this;
    }
    // Lifecycle: placeholder for future initialization (no-op currently).
    Shapes.prototype.componentDidMount = function () {
    };
    // Utility: create the vertex list for a regular polygon centered at (cx,cy) with radius r.
    Shapes.prototype.makeRegularPolygon = function (cx, cy, r, pointNum) {
        var pts = [];
        var f = (360.0 / pointNum) * Math.PI / 180.0;
        for (var i = 0; i < pointNum; i++) {
            var theta = i * f;
            pts.push({
                x: Math.cos(theta) * r + cx,
                y: Math.sin(theta) * r + cy
            });
        }
        return pts;
    };
    Shapes.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "button-section", style: { marginLeft: '15px', marginTop: '20px' } },
                    React.createElement("div", { id: "button-control" },
                        React.createElement("div", { className: "row" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "shapebtn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generatePdf }))))),
            React.createElement("div", { id: "action-description" },
                "This sample demonstrates drawing of ",
                React.createElement("a", { href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes" }, "shapes"),
                " such as Ellipse, Arcs, Polygon, Pie, and Rectangle in the PDF document."),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive shape drawing features of the Syncfusion JavaScript PDF Library. It showcases how to create various geometric shapes including rectangles, ellipses, circles, arcs, polygons, and pie charts with customizable styling. The sample demonstrates shape positioning, sizing, coloring, and styling for creating professional diagrams, charts, and visual content within PDF documents."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple shape types"),
                        " - Support for rectangles, ellipses, circles, arcs, polygons, and pie shapes."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Shape positioning"),
                        " - Precise control of shape placement using coordinates and dimensions."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Customizable appearance"),
                        " - Apply colors, borders, line styles, and fill patterns to shapes."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Stroke and fill control"),
                        " - Independent control of border and fill properties for shapes."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Complex shapes"),
                        " - Create compound shapes and paths for advanced graphics."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Shape rotation and transformation"),
                        " - Apply rotation and transformations to shapes.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes" }, "Shapes")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes#polygon" }, "Drawing Polygons")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/shapes#path" }, "PDF Shapes - Path"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return Shapes;
}(sample_base_1.SampleBase));
exports.default = Shapes;
