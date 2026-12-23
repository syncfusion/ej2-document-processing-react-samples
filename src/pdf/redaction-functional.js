"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
// Imports: React, Syncfusion UI and PDF APIs including redaction utilities.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var ej2_pdf_data_extract_1 = require("@syncfusion/ej2-pdf-data-extract");
var sample_base_1 = require("../common/sample-base");
var RedactionFunctional = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    // Refs: file input, inline message span, and numeric inputs for redaction rectangle.
    var fileRef = React.useRef(null);
    var msgRef = React.useRef(null);
    var xRef = React.useRef(null);
    var yRef = React.useRef(null);
    var wRef = React.useRef(null);
    var hRef = React.useRef(null);
    var _a = React.useState(null), selectedFile = _a[0], setSelectedFile = _a[1];
    var _b = React.useState(null), note = _b[0], setNote = _b[1];
    /**
     * Helper to clear the note area.
     */
    var hideNote = React.useCallback(function () {
        setNote(null);
    }, []);
    /**
     * File input change handler: stores the selected file and enables the flatten button.
     */
    var onFileChange = React.useCallback(function (e) {
        var _a, _b;
        hideNote();
        var f = (_b = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
        setSelectedFile(f);
    }, [hideNote]);
    // redactPdf: core routine that applies one or more redaction regions to a PDF and saves it.
    var redactPdf = function (pdfBytes, rect) { return __awaiter(void 0, void 0, void 0, function () {
        var pdf, rects, redactor, regions;
        return __generator(this, function (_a) {
            pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
            rects = Array.isArray(rect) ? rect : [rect];
            redactor = new ej2_pdf_data_extract_1.PdfRedactor(pdf);
            regions = rects.map(function (r) {
                var region = new ej2_pdf_data_extract_1.PdfRedactionRegion(0, {
                    x: r.x,
                    y: r.y,
                    width: r.width,
                    height: r.height
                });
                region.fillColor = { r: 0, g: 0, b: 0 };
                return region;
            });
            redactor.add(regions);
            redactor.redactSync();
            pdf.save('Redaction.pdf');
            pdf.destroy();
            return [2 /*return*/];
        });
    }); };
    // viewTemplate: download the example PDF used by the sample for inspection.
    var viewTemplate = function () { return __awaiter(void 0, void 0, void 0, function () {
        var bytes;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetchAsUint8Array(input1)];
                case 1:
                    bytes = _a.sent();
                    downloadPdf(bytes, 'RedactionTemplate.pdf');
                    return [2 /*return*/];
            }
        });
    }); };
    // redactFromResource: example redaction using hard-coded regions on the sample resource.
    var redactFromResource = function () { return __awaiter(void 0, void 0, void 0, function () {
        var rects, bytes;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    rects = [
                        { x: 70, y: 120, width: 200, height: 80 },
                        { x: 400, y: 150, width: 100, height: 30 }
                    ];
                    return [4 /*yield*/, fetchAsUint8Array(input1)];
                case 1:
                    bytes = _a.sent();
                    return [4 /*yield*/, redactPdf(bytes, rects)];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); };
    // redactFromUpload: validate user inputs, read uploaded PDF and apply a single redaction rectangle.
    var redactFromUpload = function () {
        var _a, _b, _c, _d, _e, _f;
        if (msgRef.current)
            msgRef.current.style.display = 'none';
        var file = (_b = (_a = fileRef.current) === null || _a === void 0 ? void 0 : _a.files) === null || _b === void 0 ? void 0 : _b[0];
        if (!file) {
            if (msgRef.current)
                msgRef.current.style.display = 'inline';
            return;
        }
        var x = parseFloat(((_c = xRef.current) === null || _c === void 0 ? void 0 : _c.value) || '');
        var y = parseFloat(((_d = yRef.current) === null || _d === void 0 ? void 0 : _d.value) || '');
        var w = parseFloat(((_e = wRef.current) === null || _e === void 0 ? void 0 : _e.value) || '');
        var h = parseFloat(((_f = hRef.current) === null || _f === void 0 ? void 0 : _f.value) || '');
        if ([x, y, w, h].some(function (v) { return isNaN(v); })) {
            alert('Please enter valid numeric values for X, Y, Width, and Height.');
            return;
        }
        var reader = new FileReader();
        reader.onload = function (e) { return __awaiter(void 0, void 0, void 0, function () {
            var bytes;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        bytes = new Uint8Array((_a = e.target) === null || _a === void 0 ? void 0 : _a.result);
                        return [4 /*yield*/, redactPdf(bytes, { x: x, y: y, width: w, height: h })];
                    case 1:
                        _b.sent();
                        return [2 /*return*/];
                }
            });
        }); };
        reader.readAsArrayBuffer(file);
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("style", null, "\n                    .redact-panel {\n                border: 1px solid #D7D7D7;\n                padding: 12px;\n                line-height: 1.4;\n            }\n\n            .field-grid {\n                display: grid;\n                grid-template-columns: 1fr 1fr;\n                grid-row-gap: 14px;\n                grid-column-gap: 22px;\n                align-items: center;\n            }\n\n            .field {\n                display: flex;\n                align-items: center;\n                gap: 12px;\n            }\n\n            .field .e-input,\n            .field input[type=\"text\"] {\n                width: 180px;\n                max-width: 100%;\n                padding: 8px 10px;\n                box-sizing: border-box;\n            }\n\n            .field label {\n                min-width: 56px;\n                font-weight: 500;\n            }\n\n            .file-row {\n                margin-bottom: 12px;\n            }\n\n            .actions {\n                margin-top: 16px;\n            }\n\n            .row {\n                display: flex;\n                align-items: center;\n                margin: 10px 0;\n            }\n            \n            .control-section .file-input {\n                position: absolute;\n                width: 1px;\n                height: 1px;\n                padding: 0;\n                margin: -1px;\n                overflow: hidden;\n                clip: rect(0, 0, 0, 0);\n                border: 0;\n            }\n            \n            .file-name {\n                color: #6b7280;\n            }\n    "),
        React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("br", null),
                React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "View Template", style: { width: '150px' }, onClick: viewTemplate }),
                React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Redact PDF", style: { width: '150px', marginLeft: '15px' }, onClick: redactFromResource }),
                React.createElement("div", { style: { fontSize: '14px', marginTop: '16px' } },
                    React.createElement("div", null, "Use choose file option to select the PDF document and redact the content"),
                    React.createElement("div", { className: "redact-panel", style: { marginTop: '8px' } },
                        React.createElement("div", { className: "file-row" },
                            React.createElement("input", { style: { marginRight: '15px' }, id: "file", className: "file-input", type: "file", accept: "application/pdf", ref: fileRef, onChange: onFileChange }),
                            React.createElement("label", { htmlFor: "file", className: "e-btn file-btn" }, "Choose File"),
                            React.createElement("span", { className: "file-name", style: { marginLeft: '10px' } }, selectedFile ? selectedFile.name : 'No file chosen'),
                            React.createElement("br", null),
                            React.createElement("span", { ref: msgRef, style: { display: 'none', color: '#D22E2E', fontWeight: 600 } }, "Choose PDF document to redact")),
                        React.createElement("div", { className: "field-grid" },
                            React.createElement("div", { className: "field" },
                                React.createElement("label", null, "X"),
                                React.createElement("input", { className: "e-input", defaultValue: "0", ref: xRef, type: 'number' })),
                            React.createElement("div", { className: "field" },
                                React.createElement("label", null, "Y"),
                                React.createElement("input", { className: "e-input", defaultValue: "0", ref: yRef, type: 'number' })),
                            React.createElement("div", { className: "field" },
                                React.createElement("label", null, "Width"),
                                React.createElement("input", { className: "e-input", defaultValue: "200", ref: wRef, type: 'number' })),
                            React.createElement("div", { className: "field" },
                                React.createElement("label", null, "Height"),
                                React.createElement("input", { className: "e-input", defaultValue: "100", ref: hRef, type: 'number' }))),
                        React.createElement("div", { className: "actions" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Redact PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: redactFromUpload }))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates redacting a text from the PDF document. It is also possible to redact the images. The redaction is a process of removing sensitive or unwanted information from the PDF document.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive content redaction features of the Syncfusion JavaScript PDF Library. It showcases how to permanently remove sensitive or unwanted information from PDF documents by redacting text, shapes, and images. The sample demonstrates precise redaction with coordinate-based positioning to protect confidential data while maintaining document integrity and readability."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text redaction"),
                        " - Permanently remove text content from PDF documents with black boxes or custom colors."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Shape redaction"),
                        " - Redact graphical elements including lines, rectangles, circles, and other shapes."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Image redaction"),
                        " - Remove or obscure images and graphical content for privacy protection."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Precise positioning"),
                        " - Use coordinate-based redaction for exact content removal targeting."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom appearance"),
                        " - Apply custom colors and patterns to redacted areas."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Batch redaction"),
                        " - Perform multiple redaction operations on documents efficiently."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Redaction annotation"),
                        " - Add redaction annotations to mark areas for permanent removal of sensitive content using the PdfRedactionAnnotation class.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/redaction" }, "Redaction")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/redaction#set-a-fill-color-for-the-redacted-region" }, "Set Fill Color for Redaction Region")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/redaction#text-appearance-on-the-redacted-region" }, "Text Appearance on Redacted Region")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#redaction-annotation" }, "PDF Annotations - Redaction Annotation"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))))));
};
exports.default = RedactionFunctional;
/* HELPERS */
// Sample resource URL used by the demo and helper functions for fetching/downloading PDF bytes.
var input1 = 'https://cdn.syncfusion.com/content/pdf-resources/credit_card_statement.pdf';
function fetchAsUint8Array(url) {
    return __awaiter(this, void 0, void 0, function () {
        var res, buf;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    res = _a.sent();
                    return [4 /*yield*/, res.arrayBuffer()];
                case 2:
                    buf = _a.sent();
                    return [2 /*return*/, new Uint8Array(buf)];
            }
        });
    });
}
function downloadPdf(bytes, name) {
    var blob = new Blob([bytes.buffer], { type: 'application/pdf' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
}
