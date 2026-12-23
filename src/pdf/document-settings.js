"use strict";
// Top-level: Class component demonstrating PDF document metadata using Syncfusion PDF library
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
exports.DocumentSettingsClass = void 0;
var React = require("react");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var DocumentSettingsClass = /** @class */ (function (_super) {
    __extends(DocumentSettingsClass, _super);
    function DocumentSettingsClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // generatePdf: main handler to build and download a PDF with document properties
        _this.generatePdf = function () {
            // Create a new PDF document instance
            var pdf = new ej2_pdf_1.PdfDocument();
            // Set document metadata (author, title, dates, etc.)
            var now = new Date();
            pdf.setDocumentInformation({
                author: 'Syncfusion',
                creationDate: now,
                modificationDate: now,
                creator: 'Essential PDF',
                keywords: 'PDF',
                subject: 'Document information DEMO',
                title: 'Syncfusion JavaScript PDF Library Example',
                producer: 'Syncfusion PDF'
            });
            // Add a page and obtain graphics context for drawing
            var page = pdf.addPage();
            var g = page.graphics;
            // Embed fonts for title and body text
            var titleFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 12, ej2_pdf_1.PdfFontStyle.bold);
            var bodyFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.regular);
            // Create a solid brush for drawing text (black)
            var black = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
            // Draw the document title on the page
            g.drawString('Document Properties', titleFont, { x: 10, y: 10, width: 520, height: 20 }, black);
            // Format dates for display in the document content
            var formattedDate = now.toLocaleString('en-US', {
                month: 'numeric',
                day: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: 'numeric',
                second: 'numeric',
                hour12: true
            });
            // Helper: draw a single line and advance vertical position
            var y = 50;
            var line = function (text) {
                g.drawString(text, bodyFont, { x: 10, y: y, width: 520, height: 16 }, black);
                y += 20;
            };
            // Draw document property lines to the page
            line('Title: Syncfusion JavaScript PDF Library Example');
            line('Author: Syncfusion');
            line('Subject: Document information DEMO');
            line('Keywords: PDF');
            line('Created: ' + formattedDate);
            line('Modified: ' + formattedDate);
            line('Application: Essential PDF');
            // Save file to client and release resources
            pdf.save('DocPropertiesAndXml.pdf');
            pdf.destroy();
        };
        return _this;
    }
    // Component lifecycle: reserved for future side-effects
    DocumentSettingsClass.prototype.componentDidMount = function () {
    };
    // Render: UI for the sample with instructions and Generate PDF button
    DocumentSettingsClass.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generatePdf }))))))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates adding PDF document properties such as title, author, keyword, subject, and producer etc.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive document settings and properties of the Syncfusion JavaScript PDF Library. It showcases how to configure document metadata including title, author, subject, keywords, creator, and producer information."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Document metadata"),
                        " - Set document properties including title, author, subject, keywords, creator, and producer for searchability and organization."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Document information management"),
                        " - Create a PDF document, get and set its metadata properties such as title, author, subject, keywords, creator, producer, language, and dates, and then retrieve these properties using the PdfDocumentInformation class."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "XMP metadata support"),
                        " - XMP (Extensible Metadata Platform) is a standardized framework for embedding structured metadata inside documents such as PDF. It uses RDF-based XML to store information like title, author, keywords, creation date, and rights."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom metadata storage"),
                        " - Custom metadata values are added directly to the PDF's Info dictionary as key-value pairs. When an XMP metadata instance is present, the same values are also stored under a Custom Schema within the XMP metadata for standardized representation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom XMP Schema"),
                        " - Define application-specific metadata using custom namespaces and flexible key-value storage. Unlike Custom Metadata (which writes to the PDF Info dictionary), this approach stores values inside the XMP packet under a user-defined namespace.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-document#working-with-document-properties" }, "Document Properties")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/xmp-meta-data" }, "PDF XMP Metadata")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/xmp-meta-data#custom-metadata" }, "PDF Custom Metadata")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/xmp-meta-data#supported-schema-types-and-properties" }, "PDF Supported Schema Types and Properties"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return DocumentSettingsClass;
}(sample_base_1.SampleBase));
exports.DocumentSettingsClass = DocumentSettingsClass;
