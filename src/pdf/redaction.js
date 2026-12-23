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
// Component: Redaction — provides UI to redact regions from a PDF and download result.
var Redaction = /** @class */ (function (_super) {
    __extends(Redaction, _super);
    function Redaction() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.hideNote = function () { return _this.setState({ note: null }); };
        /**
         * Handles file input changes and stores the selected file in state.
         */
        _this.onFileChange = function (e) {
            var _a, _b;
            _this.hideNote();
            var f = (_b = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
            _this.setState({ selectedFile: f });
        };
        // viewTemplate: download the sample PDF used by the demo for inspection.
        _this.viewTemplate = function () { return __awaiter(_this, void 0, void 0, function () {
            var pdfData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetchAsUint8Array(input1)];
                    case 1:
                        pdfData = _a.sent();
                        this.downloadPdf(pdfData, 'RedactionTemplate.pdf');
                        return [2 /*return*/];
                }
            });
        }); };
        // redactFromResource: apply predefined redaction regions to the bundled sample PDF.
        _this.redactFromResource = function () { return __awaiter(_this, void 0, void 0, function () {
            var rects, pdfData;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        rects = [
                            { x: 70, y: 120, width: 200, height: 80 },
                            { x: 400, y: 150, width: 100, height: 30 }
                        ];
                        return [4 /*yield*/, fetchAsUint8Array(input1)];
                    case 1:
                        pdfData = _a.sent();
                        return [4 /*yield*/, this.redactPdf(pdfData, rects)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); };
        // redactFromUpload: read user-uploaded PDF and user-specified rectangle, validate and redact.
        _this.redactFromUpload = function () {
            var _a;
            var fileInput = document.getElementById('pdfFile');
            var msgSpan = document.getElementById('fileMessage');
            if (msgSpan)
                msgSpan.style.display = 'none';
            var file = (_a = fileInput === null || fileInput === void 0 ? void 0 : fileInput.files) === null || _a === void 0 ? void 0 : _a[0];
            if (!file) {
                if (msgSpan)
                    msgSpan.style.display = 'inline';
                return;
            }
            var x = parseFloat(document.getElementById('x').value);
            var y = parseFloat(document.getElementById('y').value);
            var w = parseFloat(document.getElementById('width').value);
            var h = parseFloat(document.getElementById('height').value);
            var reader = new FileReader();
            reader.onload = function (e) { return __awaiter(_this, void 0, void 0, function () {
                var bytes;
                var _a;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            bytes = new Uint8Array((_a = e.target) === null || _a === void 0 ? void 0 : _a.result);
                            return [4 /*yield*/, this.redactPdf(bytes, { x: x, y: y, width: w, height: h })];
                        case 1:
                            _b.sent();
                            return [2 /*return*/];
                    }
                });
            }); };
            reader.readAsArrayBuffer(file);
        };
        return _this;
    }
    // redactPdf: core routine — apply one or more redaction rectangles to the provided PDF bytes and save.
    Redaction.prototype.redactPdf = function (pdfBytes, rect) {
        return __awaiter(this, void 0, void 0, function () {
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
        });
    };
    // downloadPdf: helper to create a blob URL and trigger a browser download for the PDF bytes.
    Redaction.prototype.downloadPdf = function (bytes, fileName) {
        var blob = new Blob([bytes.buffer], { type: 'application/pdf' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(url);
    };
    Redaction.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("style", null, "\n         .redact-panel { border: 1px solid #D7D7D7; padding:12px; line-height:1.4; }\n         .field-grid { display:grid; grid-template-columns:1fr 1fr; grid-row-gap:14px; grid-column-gap:22px; }\n         .field { display:flex; align-items:center; gap:12px; }\n         .field .e-input { width:180px; padding:8px 10px; }\n         .file-row { margin-bottom:12px; }\n         .actions { margin-top:16px; }\n         .row {\n            display: flex;\n            align-items: center;\n            margin: 10px 0;\n        }\n        \n        .control-section .file-input {\n            position: absolute;\n            width: 1px;\n            height: 1px;\n            padding: 0;\n            margin: -1px;\n            overflow: hidden;\n            clip: rect(0, 0, 0, 0);\n            border: 0;\n        }\n        \n        .file-name {\n            color: #6b7280;\n        }\n       "),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "View Template", style: { width: '150px' }, onClick: this.viewTemplate }),
                React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Redact PDF", style: { width: '150px', marginLeft: '15px' }, onClick: this.redactFromResource })),
            React.createElement("div", { className: "redact-panel" },
                React.createElement("input", { type: "file", id: "pdfFile", accept: "application/pdf", onChange: this.onFileChange, style: { marginRight: '15px' } }),
                React.createElement("span", { id: "fileMessage", style: { display: 'none', color: '#D22E2E' } }, "Choose PDF document to redact"),
                React.createElement("div", { className: "field-grid" },
                    React.createElement("input", { id: "x", defaultValue: "0", type: 'number' }),
                    React.createElement("input", { id: "y", defaultValue: "0", type: 'number' }),
                    React.createElement("input", { id: "width", defaultValue: "200", type: 'number' }),
                    React.createElement("input", { id: "height", defaultValue: "100", type: 'number' })),
                React.createElement("div", { className: "actions" },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Redact PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.redactFromUpload }))),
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
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return Redaction;
}(React.Component));
exports.default = Redaction;
// Helpers: sample resource URL and fetch helper returning Uint8Array for PdfDocument consumption.
var input1 = 'https://cdn.syncfusion.com/content/pdf-resources/credit_card_statement.pdf';
// fetchAsUint8Array: fetch resource and return as Uint8Array.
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
