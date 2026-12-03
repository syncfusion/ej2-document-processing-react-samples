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
exports.ExtractTextClass = void 0;
// Top-level: Demonstrates extracting text from a PDF using Syncfusion PdfDataExtractor and downloading results.
var React = require("react");
var ej2_buttons_1 = require("@syncfusion/ej2-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var ej2_pdf_data_extract_1 = require("@syncfusion/ej2-pdf-data-extract");
var sample_base_1 = require("../common/sample-base");
var templateURL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
// Class component for extracting text from a PDF and providing download/view actions.
var ExtractTextClass = /** @class */ (function (_super) {
    __extends(ExtractTextClass, _super);
    function ExtractTextClass() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    // componentDidMount: initialize Syncfusion Buttons and attach click handlers
    ExtractTextClass.prototype.componentDidMount = function () {
        var _this = this;
        // Button initialization: View and Extract controls
        var viewBtn = new ej2_buttons_1.Button();
        viewBtn.appendTo('#viewtemplatebtn');
        var extractBtn = new ej2_buttons_1.Button();
        extractBtn.appendTo('#normalbtn');
        // Extract button handler: reads PDF bytes, extracts text, downloads .txt
        extractBtn.element.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
            var pdfBytes, pdf, extractor, text, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.readFromPdfResources(templateURL)];
                    case 1:
                        pdfBytes = _a.sent();
                        pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
                        extractor = new ej2_pdf_data_extract_1.PdfDataExtractor(pdf);
                        text = extractor.extractTextSync({
                            startPageIndex: 0,
                            endPageIndex: pdf.pageCount - 1
                        });
                        pdf.destroy();
                        this.downloadBlob(new Blob([text], { type: 'text/plain' }), 'Sample.txt');
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        console.error('Extract Text failed:', err_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        // View button handler: download the source PDF for inspection
        viewBtn.element.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
            var pdfBytes, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.readFromPdfResources(templateURL)];
                    case 1:
                        pdfBytes = _a.sent();
                        this.downloadBlob(new Blob([pdfBytes.buffer], { type: 'application/pdf' }), 'PDF_Succinctly.pdf');
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _a.sent();
                        console.error('View Template failed:', err_2);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
    };
    // Helper: fetch PDF bytes from remote URL
    ExtractTextClass.prototype.readFromPdfResources = function (url) {
        return __awaiter(this, void 0, void 0, function () {
            var res, buf;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch(url)];
                    case 1:
                        res = _a.sent();
                        if (!res.ok) {
                            throw new Error("Failed to fetch PDF: ".concat(res.statusText));
                        }
                        return [4 /*yield*/, res.arrayBuffer()];
                    case 2:
                        buf = _a.sent();
                        return [2 /*return*/, new Uint8Array(buf)];
                }
            });
        });
    };
    // Helper: trigger client-side download and revoke object URL
    ExtractTextClass.prototype.downloadBlob = function (blob, fileName) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    // Render: UI for controls and descriptive text shown to users
    ExtractTextClass.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" }, "Click the button to extract the text from the PDF document using JavaScript PDF Library."),
                    React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                        React.createElement("div", { className: "rowdiv" },
                            React.createElement("div", { className: "celldiv" },
                                React.createElement("table", { style: { width: '100%' } },
                                    React.createElement("tbody", null,
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement("br", null),
                                                React.createElement("button", { id: "viewtemplatebtn", style: { width: '150px', textTransform: 'capitalize' } }, "View Template"),
                                                React.createElement("button", { id: "normalbtn", style: { width: '150px', marginLeft: '8px', textTransform: 'capitalize' } }, "Extract Text")))))))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null,
                    "This sample demonstrates ",
                    React.createElement("a", { href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction" }, "how to extract text from the PDF document"),
                    ".")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive text extraction features of the Syncfusion JavaScript PDF Library. It showcases how to extract text content from PDF documents with various extraction modes (normal, flow, and table layout). The sample demonstrates how to retrieve formatted text, preserve text properties, extract text from specific regions, and process extracted content for indexing, archiving, and data analysis."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text extraction"),
                        " - Extract all text content from PDF documents while preserving layout and structure."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple extraction modes"),
                        " - Support for normal extraction, flow mode for continuous text, and table layout preservation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Region-based extraction"),
                        " - Extract text from specific areas or bounding boxes within a page."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text formatting preservation"),
                        " - Retain text properties including fonts, sizes, and styles during extraction."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page-level extraction"),
                        " - Extract text page by page or from entire documents."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text search and indexing"),
                        " - Prepare extracted text for full-text search and document indexing.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction" }, "Text Extraction")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#extract-text-from-a-specific-page-range-in-a-pdf-document-synchronously" }, "Extract Text from Specific Page Range")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#text-extraction-with-bounds" }, "Text Extraction With Bounds"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return ExtractTextClass;
}(sample_base_1.SampleBase));
exports.ExtractTextClass = ExtractTextClass;
