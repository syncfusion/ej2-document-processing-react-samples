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
exports.BookmarksClass = void 0;
// Import React and PDF.js primitives used to construct pages and bookmarks
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
// Component: generates a sample PDF with hierarchical bookmarks (chapters, sections, paragraphs)
var BookmarksClass = /** @class */ (function (_super) {
    __extends(BookmarksClass, _super);
    function BookmarksClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Generate PDF with bookmarks
        _this.createPDF = function () {
            // Create a new PDF document instance
            var document = new ej2_pdf_1.PdfDocument();
            // Loop to create 3 chapters and add pages/bookmarks
            for (var i = 1; i <= 3; i++) {
                // Add a page for the current chapter
                var page = document.addPage();
                var chapterTitle = "Chapter ".concat(i);
                // Draw chapter title (styled red)
                _this.drawTitle(page, chapterTitle, 10, 10, new ej2_pdf_1.PdfBrush({ r: 255, g: 0, b: 0 }));
                var bookmarks = document.bookmarks;
                var chapter = bookmarks.add(chapterTitle);
                // Set chapter destination and color
                chapter.destination = new ej2_pdf_1.PdfDestination(page, { x: 10, y: 10 });
                chapter.color = { r: 255, g: 0, b: 0 };
                var sec1Title = "Section ".concat(i, ".1");
                var sec2Title = "Section ".concat(i, ".2");
                // Draw section titles on the page (styled green)
                _this.drawTitle(page, sec1Title, 30, 30, new ej2_pdf_1.PdfBrush({ r: 0, g: 255, b: 0 }));
                _this.drawTitle(page, sec2Title, 30, 400, new ej2_pdf_1.PdfBrush({ r: 0, g: 255, b: 0 }));
                var section1 = chapter.add(sec1Title);
                section1.destination = new ej2_pdf_1.PdfDestination(page, { x: 30, y: 30 });
                section1.color = { r: 0, g: 128, b: 0 };
                var section2 = chapter.add(sec2Title);
                section2.destination = new ej2_pdf_1.PdfDestination(page, { x: 30, y: 400 });
                section2.color = { r: 0, g: 128, b: 0 };
                var subs1 = [
                    { t: "Paragraph ".concat(i, ".1.1"), pt: { x: 50, y: 50 } },
                    { t: "Paragraph ".concat(i, ".1.2"), pt: { x: 50, y: 150 } },
                    { t: "Paragraph ".concat(i, ".1.3"), pt: { x: 50, y: 250 } }
                ];
                for (var _i = 0, subs1_1 = subs1; _i < subs1_1.length; _i++) {
                    var s = subs1_1[_i];
                    // Paragraph bookmarks for section 1 (styled blue)
                    _this.drawTitle(page, s.t, s.pt.x, s.pt.y, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 255 }));
                    var b = section1.add(s.t);
                    b.destination = new ej2_pdf_1.PdfDestination(page, s.pt);
                    b.color = { r: 0, g: 0, b: 255 };
                }
                var subs2 = [
                    { t: "Paragraph ".concat(i, ".2.1"), pt: { x: 50, y: 420 } },
                    { t: "Paragraph ".concat(i, ".2.2"), pt: { x: 50, y: 560 } },
                    { t: "Paragraph ".concat(i, ".2.3"), pt: { x: 50, y: 680 } }
                ];
                for (var _a = 0, subs2_1 = subs2; _a < subs2_1.length; _a++) {
                    var s = subs2_1[_a];
                    // Paragraph bookmarks for section 2 (styled blue)
                    _this.drawTitle(page, s.t, s.pt.x, s.pt.y, new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 255 }));
                    var b = section2.add(s.t);
                    b.destination = new ej2_pdf_1.PdfDestination(page, s.pt);
                    b.color = { r: 0, g: 0, b: 255 };
                }
            }
            // Persist generated document to disk as 'Bookmarks.pdf' and free resources
            document.save('Bookmarks.pdf');
            document.destroy();
        };
        return _this;
    }
    // Lifecycle: placeholder for mount logic (unused in this sample)
    BookmarksClass.prototype.componentDidMount = function () { };
    // Draw text helper: renders a string using Helvetica size 10 within provided bounds
    BookmarksClass.prototype.drawTitle = function (page, title, x, y, brush) {
        var font = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10);
        var bounds = { x: x, y: y, width: 500, height: 20 };
        page.graphics.drawString(title, font, bounds, brush);
    };
    // Render UI with a button to trigger PDF generation
    BookmarksClass.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "bookmarkbtn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.createPDF }))))))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates how to add bookmark with the different style in the document. It is also possible to insert, remove, change text appearance, change destination and more from the PDF document.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the bookmark features of the Syncfusion JavaScript PDF Library. It showcases creating multi-level hierarchical bookmarks \u2014 with chapters, sections, and paragraphs \u2014 each with custom destinations to specific page locations and styled with different colors for visual organization. The sample demonstrates how to programmatically build a complete bookmark tree structure to enhance PDF navigation and document organization."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Hierarchical bookmark creation"),
                        " - Creates multi-level nested bookmarks with parent-child relationships for organized document structure."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Bookmark destinations"),
                        " - Sets specific destinations to exact page locations and coordinates for precise navigation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Bookmark styling"),
                        " - Applies custom colors to bookmarks for visual differentiation and enhanced document organization."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Dynamic bookmark generation"),
                        " - Programmatically generates bookmarks based on document structure and content."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Bookmark management"),
                        " - Add, modify, or remove bookmarks from PDF documents with ease."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Document outline control"),
                        " - Manage the document outline panel appearance and bookmark expansion states.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/bookmarks" }, "Bookmark")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/bookmarks#creating-nested-bookmarks" }, "Creating Nested Bookmarks")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/bookmarks#getting-a-bookmarks-page-index" }, "Get Bookmark's Page Index")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/bookmarks#removing-bookmarks" }, "Removing Bookmarks"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return BookmarksClass;
}(sample_base_1.SampleBase));
exports.BookmarksClass = BookmarksClass;
