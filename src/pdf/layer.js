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
exports.LayersClass = void 0;
// Imports: React, Syncfusion button component and PDF primitives used to construct the document.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
// LayersClass: sample component that generates a PDF demonstrating optional content layers.
var LayersClass = /** @class */ (function (_super) {
    __extends(LayersClass, _super);
    function LayersClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Handler to create the PDF with multiple named layers and drawing operations.
        _this.generatePDF = function () {
            var doc = new ej2_pdf_1.PdfDocument();
            // Page settings: size and margins applied to the new page.
            var settings = new ej2_pdf_1.PdfPageSettings();
            settings.size = { width: 350, height: 300 };
            settings.margins = new ej2_pdf_1.PdfMargins(0);
            var page = doc.addPage(settings);
            // Heading: draw title using a standard font and colored brush.
            var font = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 16);
            var darkBlueBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 139 });
            page.graphics.drawString('Layers', font, { x: 150, y: 10, width: 100, height: 100 }, darkBlueBrush);
            var rect = { x: 0, y: 0, width: 50, height: 50 };
            // ---------- Layer 1 ----------
            // Create Layer1 (optional content group) and draw concentric arcs with different pen widths/colors.
            var layer1 = doc.layers.add('Layer1');
            var g1 = layer1.createGraphics(page);
            g1.translateTransform({ x: 100, y: 60 });
            var pen = new ej2_pdf_1.PdfPen({ r: 255, g: 0, b: 0 }, 50);
            g1.drawArc(rect, 360, 360, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 255 }, 30);
            g1.drawArc(rect, 360, 360, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 255, g: 255, b: 0 }, 20);
            g1.drawArc(rect, 360, 360, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 0, g: 128, b: 0 }, 10);
            g1.drawArc(rect, 360, 360, pen);
            // ---------- Layer 2 ----------
            // Layer2 placed lower on the page to illustrate separate optional content.
            var layer2 = doc.layers.add('Layer2');
            var g2 = layer2.createGraphics(page);
            g2.translateTransform({ x: 100, y: 180 });
            pen = new ej2_pdf_1.PdfPen({ r: 255, g: 0, b: 0 }, 50);
            g2.drawArc(rect, 360, 360, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 255 }, 30);
            g2.drawArc(rect, 360, 360, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 255, g: 255, b: 0 }, 20);
            g2.drawArc(rect, 360, 360, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 0, g: 128, b: 0 }, 10);
            g2.drawArc(rect, 360, 360, pen);
            // ---------- Layer 3 ----------
            // Layer3 uses different arc angles to overlap previous layers and show toggling effect.
            var layer3 = doc.layers.add('Layer3');
            var g3 = layer3.createGraphics(page);
            g3.translateTransform({ x: 160, y: 120 });
            pen = new ej2_pdf_1.PdfPen({ r: 255, g: 0, b: 0 }, 50);
            g3.drawArc(rect, -60, 60, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 255 }, 30);
            g3.drawArc(rect, -60, 60, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 255, g: 255, b: 0 }, 20);
            g3.drawArc(rect, -60, 60, pen);
            pen = new ej2_pdf_1.PdfPen({ r: 0, g: 128, b: 0 }, 10);
            g3.drawArc(rect, -60, 60, pen);
            // Save & destroy: persist PDF and release document resources.
            doc.save('Layers.pdf');
            doc.destroy();
        };
        return _this;
    }
    LayersClass.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "layerbtn", cssClass: "e-btn", content: "Generate PDF", style: {
                                                    width: '150px',
                                                    textTransform: 'capitalize'
                                                }, onClick: this.generatePDF }))))))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null,
                    "This sample demonstrates adding layers (Optional Content Group) with different shapes in the PDF document. The ",
                    React.createElement("a", { href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library", target: "_blank", rel: "noopener", style: { textDecoration: "none" } }, "JavaScript PDF Library"),
                    " also supports to create, merge, and toggle the layers.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive layer and Optional Content Group (OCG) features of the Syncfusion JavaScript PDF Library. It showcases how to create, organize, and manage multiple layers within PDF documents with different content visibility states. The sample demonstrates how to add shapes, text, and images to specific layers, toggle layer visibility, and manage layer properties for flexible document presentation and interactivity."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Layer creation and organization"),
                        " - Create multiple layers (Optional Content Groups) with hierarchical organization and nesting support."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Content grouping"),
                        " - Group shapes, text, images, and annotations into logical layers for organized document structure."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Layer visibility control"),
                        " - Toggle layer visibility on/off to show or hide specific content dynamically."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Layer properties"),
                        " - Set layer names, initial visibility states, and printing options."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Layer merging and flattening"),
                        " - Combine layers and flatten specific layers for document finalization.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/layers" }, "Layers")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/layers#nested-layers" }, "Nested Layers")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/layers#removing-layers-from-an-existing-pdf-document" }, "Removing Layers")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/layers#lock-or-unlock-layers" }, "Lock or Unlock Layers"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return LayersClass;
}(sample_base_1.SampleBase));
exports.LayersClass = LayersClass;
