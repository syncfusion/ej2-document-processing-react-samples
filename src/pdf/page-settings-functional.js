"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Imports: React, Syncfusion button and PDF primitives used to configure pages and draw content.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var PageSettingsFunctional = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    // Ref to the pages count input so we can increment it programmatically.
    var pageCountRef = React.useRef(null);
    // createPdf: constructs a PdfDocument using user-selected page size, orientation, margins, rotation and page count.
    var createPdf = function () {
        var _a, _b;
        // Read selected values from the form controls.
        function controlValue(id, fallback) {
            var el = document.getElementById(id);
            if (!el) {
                return fallback;
            }
            var inst = el.ej2_instances && el.ej2_instances[0];
            if (inst && typeof inst.value !== 'undefined') {
                return String(inst.value || fallback);
            }
            return (el.value || fallback);
        }
        var ps = controlValue('ps', 'A4');
        var po = controlValue('po', 'Portrait');
        var pm = controlValue('pm', 'No margin');
        var pr = controlValue('pr', '0');
        var pageCount = Math.max(1, parseInt((_b = (_a = document.getElementById('pageCount')) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : '1', 10) || 1);
        // Configure page settings based on selections.
        var settings = new ej2_pdf_1.PdfPageSettings();
        settings.size = getPageSize(ps);
        settings.orientation =
            po === 'Portrait'
                ? ej2_pdf_1.PdfPageOrientation.portrait
                : ej2_pdf_1.PdfPageOrientation.landscape;
        settings.rotation = getRotationAngle(pr);
        settings.margins = new ej2_pdf_1.PdfMargins(getMargin(pm));
        // Create PDF and drawing resources (pens, brushes, fonts).
        var pdf = new ej2_pdf_1.PdfDocument();
        var pen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 0 }, 6);
        var bgBrush = new ej2_pdf_1.PdfBrush({ r: 144, g: 238, b: 144 });
        var textBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
        var font = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 16, ej2_pdf_1.PdfFontStyle.regular);
        // Loop to add requested number of pages, draw background, divider and footer text.
        for (var i = 0; i < pageCount; i++) {
            var page = void 0;
            if (pdf.addSection) {
                var section = pdf.addSection(settings);
                if (section.pageSettings && section.pageSettings.transition) {
                    section.pageSettings.transition.pageDuration = 1;
                    section.pageSettings.transition.duration = 1;
                    if (pdf.PdfTransitionStyle && typeof pdf.PdfTransitionStyle.box !== 'undefined') {
                        section.pageSettings.transition.style = pdf.PdfTransitionStyle.box;
                    }
                    else {
                        section.pageSettings.transition.style = 'Box';
                    }
                }
                page = section.addPage();
            }
            else {
                page = pdf.addPage(settings);
            }
            var g = page.graphics;
            var size = g.clientSize;
            // Draw full-page background rectangle to visualize page size/margins.
            g.drawRectangle({ x: 0, y: 0, width: size.width, height: size.height }, bgBrush);
            // Draw a horizontal divider line near the top.
            g.drawLine(pen, { x: 0, y: 100 }, { x: Math.min(300, size.width), y: 100 });
            // Draw page number/footer using computed client size.
            g.drawString("Page ".concat(i + 1, " of ").concat(pageCount), font, {
                x: size.width - 150,
                y: size.height - 40,
                width: 140,
                height: 30
            }, textBrush);
        }
        // Save the generated PDF and clean up resources.
        pdf.save('PageSettings.pdf');
        pdf.destroy();
    };
    // addPage: increment the pages count shown in the UI (keeps input readOnly but modifiable via this control).
    var addPage = function () {
        if (pageCountRef.current) {
            var val = parseInt(pageCountRef.current.value, 10) || 1;
            pageCountRef.current.value = String(val + 1);
        }
    };
    // Render UI: styles and controls
    return (React.createElement(React.Fragment, null,
        React.createElement("style", null, "\n        :root {\n    --label-width: 180px;\n    --control-width: 220px;\n    --row-gap: 12px;\n    --col-gap: 12px;\n  }\n  body {\n    font-family: Arial, sans-serif;\n    font-size: 14px;\n    margin: 24px;\n    color: #333;\n  }\n  .control-section {\n    max-width: none;\n  }\n  .control-section p {\n    margin-bottom: 16px;\n  }\n    .form-container {\n        display: grid;\n        grid-template-columns: var(--label-width) auto;\n        column-gap: var(--col-gap);\n        row-gap: var(--row-gap);\n        align-items: start;\n        justify-items: start;\n    }\n    .form-container > p:first-child {\n        grid-column: 1 / -1;\n    }\n  .form-label {\n    text-align: left;\n    white-space: nowrap;\n  }\n  select,\n  input[type=\"text\"] {\n    width: var(--control-width);\n    padding: 6px;\n    font-size: 14px;\n    box-sizing: border-box;\n  }\n  .pages-inline {\n    display: flex;\n    gap: 8px;\n    align-items: center;\n  }\n    .pages-inline input[type=\"text\"] {\n        width: 100px;\n        text-align: center;\n        height: 36px;\n        padding: 6px 10px;\n        box-sizing: border-box;\n        border: 1px solid #d1d5db;\n        border-radius: 6px;\n        background: transparent;\n        outline: none;\n        font-size: 14px;\n    }\n  .pages-inline button {\n    height: 36px;\n    padding: 6px 12px;\n    font-size: 14px;\n    display: inline-flex;\n    align-items: center;\n    border-radius: 4px;\n    box-sizing: border-box;\n  }\n  .actions {\n    margin-top: 16px;\n  }\n    button {\n        padding: 6px 12px;\n        font-size: 14px;\n        cursor: pointer;\n    }\n\n    .apply-transition input[type=\"checkbox\"] {\n        width: 20px;\n        height: 20px;\n        transform: scale(0.75);\n        cursor: pointer;\n    }\n    "),
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "form-container" },
                React.createElement("label", { className: "form-label", htmlFor: "ps" }, "Page Size :"),
                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "ps", dataSource: ["Letter", "Legal", "A3", "A4", "A5", "B4", "B5"], value: "A4", width: "220px" }),
                React.createElement("label", { className: "form-label", htmlFor: "po" }, "Page Orientation :"),
                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "po", dataSource: ["Portrait", "Landscape"], value: "Portrait", width: "220px" }),
                React.createElement("label", { className: "form-label", htmlFor: "pm" }, "Page Margin :"),
                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "pm", dataSource: ["No margin", "Small", "Large"], value: "No margin", width: "220px" }),
                React.createElement("label", { className: "form-label", htmlFor: "pr" }, "Page Rotation :"),
                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "pr", dataSource: ["0", "90", "180", "270"], value: "0", width: "220px" }),
                React.createElement("label", { className: "form-label" }, "Pages Count :"),
                React.createElement("div", { className: "pages-inline" },
                    React.createElement("input", { id: "pageCount", type: "text", ref: pageCountRef, readOnly: true, defaultValue: "1" }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { content: "Add Page", onClick: addPage }))),
            React.createElement("br", null),
            React.createElement("div", null,
                React.createElement("p", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
            React.createElement("div", { className: "actions" },
                React.createElement(ej2_react_buttons_1.ButtonComponent, { content: "Generate PDF", onClick: createPdf })),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates adding pages with different settings such as rotation, orientation and page size.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive page settings and management features of the Syncfusion JavaScript PDF Library. It showcases how to create PDF documents with various page configurations including different page sizes (Letter, Legal, A3, A4, A5, B4, B5), orientations (Portrait, Landscape), margins, and rotation angles. The sample demonstrates dynamic page creation, page manipulation, and section management for flexible document layouts."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple page sizes"),
                        " - Support for standard page sizes including Letter, Legal, A3, A4, A5, B4, B5, and custom sizes."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page orientation"),
                        " - Configure pages in Portrait or Landscape orientation for flexible document layouts."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page margins"),
                        " - Set custom margins for consistent content spacing and document aesthetics."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page rotation"),
                        " - Rotate pages at 0\u00B0, 90\u00B0, 180\u00B0, or 270\u00B0 for specialized content presentation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Dynamic page management"),
                        " - Add, insert, remove, and rearrange pages programmatically."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Section management"),
                        " - Create and manage document sections with different settings.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages" }, "Pages")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages#removing-pages-from-a-document" }, "Removing Pages")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages#add-rotated-pdf-pages" }, "Adding Rotated Pages"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))))));
};
exports.default = PageSettingsFunctional;
// getPageSize: returns numeric width/height for common paper sizes.
function getPageSize(name) {
    var _a;
    var sizes = {
        Letter: { width: 612, height: 792 },
        Legal: { width: 612, height: 1008 },
        A3: { width: 842, height: 1191 },
        A4: { width: 595, height: 842 },
        A5: { width: 420, height: 595 },
        B4: { width: 729, height: 1032 },
        B5: { width: 516, height: 729 }
    };
    return (_a = sizes[name]) !== null && _a !== void 0 ? _a : sizes.A4;
}
// getMargin: maps friendly names to numeric margin values (in PDF units).
function getMargin(name) {
    if (name === 'Small')
        return 20;
    if (name === 'Large')
        return 40;
    return 0;
}
// getRotationAngle: converts string selection to PdfRotationAngle enum.
function getRotationAngle(val) {
    switch (val) {
        case '90':
            return ej2_pdf_1.PdfRotationAngle.angle90;
        case '180':
            return ej2_pdf_1.PdfRotationAngle.angle180;
        case '270':
            return ej2_pdf_1.PdfRotationAngle.angle270;
        default:
            return ej2_pdf_1.PdfRotationAngle.angle0;
    }
}
