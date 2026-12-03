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
exports.SplitPdf = void 0;
// Imports: React and Syncfusion PDF APIs used to read and split PDF files.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var ej2_inputs_1 = require("@syncfusion/ej2-inputs");
// Default sample PDF used when user doesn't upload a file.
var DEFAULT_PDF_NAME = 'pdf-succinctly.pdf';
var DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
var SplitPdf = /** @class */ (function (_super) {
    __extends(SplitPdf, _super);
    function SplitPdf() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // splitPdf: orchestrates reading the PDF, selecting split strategy and saving each part.
        _this.splitPdf = function () { return __awaiter(_this, void 0, void 0, function () {
            var bytes, pdf, total, from, to, count, ranges, per;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getInputPdfBytes()];
                    case 1:
                        bytes = _a.sent();
                        pdf = new ej2_pdf_1.PdfDocument(bytes);
                        // Attach library split event to receive each produced part and save it.
                        pdf.splitEvent = function (_, args) {
                            var part = new ej2_pdf_1.PdfDocument(args.pdfData);
                            part.save("SplittedDoc_".concat(args.index + 1, ".pdf"));
                            part.destroy();
                        };
                        total = pdf.pageCount;
                        // Fixed range option: validate and split by the provided from/to pages.
                        if (document.getElementById('fixedRange').checked) {
                            from = this.controlInt('fromPage', '1');
                            to = this.controlInt('toPage', '1');
                            if (isNaN(from) || isNaN(to) || from < 1 || to < from || to > total) {
                                alert("Please enter a valid page range between 1 and ".concat(total, "."));
                                pdf.destroy();
                                return [2 /*return*/];
                            }
                            pdf.splitByPageRanges([[from - 1, to - 1]]);
                        }
                        // File count option: compute balanced ranges and split accordingly.
                        if (document.getElementById('fileCount').checked) {
                            count = Math.max(1, this.controlInt('fileCountInput', '2'));
                            ranges = this.buildRangesForFileCount(total, count);
                            pdf.splitByPageRanges(ranges);
                        }
                        // Page count option: split by fixed number of pages per output file.
                        if (document.getElementById('pageCount').checked) {
                            per = Math.max(1, this.controlInt('pagesPerFileInput', '1'));
                            pdf.splitByFixedNumber(per);
                        }
                        // Cleanup main document after splitting.
                        pdf.destroy();
                        return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    // Lifecycle: initialize UI handlers when component mounts.
    SplitPdf.prototype.componentDidMount = function () {
        this.initUI();
        // initialize NumericTextBox controls (attach to inputs)
        var elFrom = document.getElementById('fromPage');
        var elTo = document.getElementById('toPage');
        var elFileCount = document.getElementById('fileCountInput');
        var elPagesPer = document.getElementById('pagesPerFileInput');
        new ej2_inputs_1.NumericTextBox({ min: 1, value: elFrom ? parseInt(elFrom.value || '1', 10) : 1, format: 'n0', width: '120px', showSpinButton: true }, '#fromPage');
        new ej2_inputs_1.NumericTextBox({ min: 1, value: elTo ? parseInt(elTo.value || '1', 10) : 1, format: 'n0', width: '120px', showSpinButton: true }, '#toPage');
        new ej2_inputs_1.NumericTextBox({ min: 1, value: elFileCount ? parseInt(elFileCount.value || '2', 10) : 2, format: 'n0', width: '120px', showSpinButton: true }, '#fileCountInput');
        new ej2_inputs_1.NumericTextBox({ min: 1, value: elPagesPer ? parseInt(elPagesPer.value || '1', 10) : 1, format: 'n0', width: '120px', showSpinButton: true }, '#pagesPerFileInput');
    };
    SplitPdf.prototype.controlInt = function (id, fallback) {
        if (fallback === void 0) { fallback = '1'; }
        var el = document.getElementById(id);
        if (!el)
            return parseInt(fallback, 10);
        var inst = el.ej2_instances && el.ej2_instances[0];
        var val = inst && typeof inst.value !== 'undefined' ? String(inst.value) : (el.value || fallback);
        return parseInt(val, 10) || parseInt(fallback, 10);
    };
    // initUI: wire up file input change and radio button listeners and set initial filename.
    SplitPdf.prototype.initUI = function () {
        var _this = this;
        var fileInput = document.getElementById('fileUpload');
        var fileNameSpan = document.getElementById('fileName');
        if (fileNameSpan)
            fileNameSpan.textContent = DEFAULT_PDF_NAME;
        fileInput === null || fileInput === void 0 ? void 0 : fileInput.addEventListener('change', function () {
            var _a, _b;
            if (fileNameSpan) {
                fileNameSpan.textContent = ((_b = (_a = fileInput.files) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.name) || DEFAULT_PDF_NAME;
            }
        });
        var radios = document.querySelectorAll('input[name="splitOption"]');
        radios.forEach(function (r) { return r.addEventListener('change', _this.updateVisibility); });
        this.updateVisibility();
    };
    // updateVisibility: show/hide UI sections based on selected split option.
    SplitPdf.prototype.updateVisibility = function () {
        var _a;
        var selected = (_a = document.querySelector('input[name="splitOption"]:checked')) === null || _a === void 0 ? void 0 : _a.value;
        document.getElementById('rangeSection').style.display =
            selected === 'fixed' ? 'block' : 'none';
        document.getElementById('fileCountSection').style.display =
            selected === 'fileCount' ? 'block' : 'none';
        document.getElementById('pageCountSection').style.display =
            selected === 'pageCount' ? 'block' : 'none';
    };
    // getInputPdfBytes: return uploaded file bytes if present, otherwise fetch the default sample PDF.
    SplitPdf.prototype.getInputPdfBytes = function () {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            var fileInput, chosen, buf_1, res, buf;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        fileInput = document.getElementById('fileUpload');
                        chosen = (_a = fileInput === null || fileInput === void 0 ? void 0 : fileInput.files) === null || _a === void 0 ? void 0 : _a[0];
                        if (!chosen) return [3 /*break*/, 2];
                        return [4 /*yield*/, chosen.arrayBuffer()];
                    case 1:
                        buf_1 = _b.sent();
                        return [2 /*return*/, new Uint8Array(buf_1)];
                    case 2: return [4 /*yield*/, fetch(DEFAULT_PDF_URL, { cache: 'no-cache' })];
                    case 3:
                        res = _b.sent();
                        if (!res.ok)
                            throw new Error("Failed to fetch default PDF: ".concat(res.status, " ").concat(res.statusText));
                        return [4 /*yield*/, res.arrayBuffer()];
                    case 4:
                        buf = _b.sent();
                        return [2 /*return*/, new Uint8Array(buf)];
                }
            });
        });
    };
    // buildRangesForFileCount: divide totalPages into nearly equal ranges for requested number of files.
    SplitPdf.prototype.buildRangesForFileCount = function (totalPages, numberOfFiles) {
        var ranges = [];
        var per = Math.ceil(totalPages / Math.max(1, numberOfFiles));
        var start = 0;
        while (start < totalPages) {
            var end = Math.min(start + per - 1, totalPages - 1);
            ranges.push([start, end]);
            start = end + 1;
        }
        return ranges;
    };
    SplitPdf.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("style", null, "\n    .control-section {\n        font-size: 14px;\n        padding: 15px;\n    }\n\n    .pdf-container {\n        display: flex;\n        flex-direction: column;\n        gap: 20px;\n        max-width: 500px;\n    }\n\n    .file-upload {\n        display: flex;\n        align-items: center;\n        gap: 12px;\n    }\n\n    .file-upload input[type=\"file\"] {\n        position: absolute !important;\n        left: -9999px !important;\n        width: 0 !important;\n        height: 0 !important;\n        opacity: 0 !important;\n    }\n\n    .choose-file-btn {\n        display: inline-block;\n        padding: 6px 12px;\n        border: 1px solid #ccc;\n        border-radius: 4px;\n        cursor: pointer;\n    }\n\n    .radio-group {\n        display: flex;\n        align-items: center;\n        gap: 28px;\n        margin-top: 8px;\n    }\n\n    .radio-option {\n        display: inline-flex;\n        align-items: center;\n        gap: 10px;\n        line-height: 1.2;\n        white-space: nowrap;\n    }\n\n    .radio-option input[type=\"radio\"] {\n        margin: 0;\n        vertical-align: middle;\n    }\n\n    .pdf-container label {\n        display: block;\n        margin-bottom: 5px;\n        font-weight: 500;\n    }\n\n    .range-group,\n    .filecount-group,\n    .pagecount-group {\n        display: inline-flex;\n        align-items: center;\n        gap: 12px;\n        white-space: nowrap;\n    }\n\n    .range-group input,\n    .filecount-group input,\n    .pagecount-group input {\n        width: 80px;\n    }\n\n    .actions {\n        margin-top: 1px;\n    }\n\n    .e-btn {\n        width: 150px;\n        text-transform: capitalize;\n    }\n\n    .file-name {\n        color: #6b7280;\n        width: 150px !important;\n    }\n"),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "card" },
                    React.createElement("div", { className: "pdf-container" },
                        React.createElement("div", { className: "file-upload" },
                            React.createElement("input", { type: "file", id: "fileUpload", accept: ".pdf,application/pdf" }),
                            React.createElement("label", { htmlFor: "fileUpload", className: "choose-file-btn e-btn" }, "Choose File"),
                            React.createElement("span", { id: "fileName", "aria-live": "polite" }, "SplitPDF.pdf")),
                        React.createElement("div", null,
                            React.createElement("label", null,
                                " ",
                                React.createElement("strong", null, " Select the below options to split by: ")),
                            React.createElement("div", { className: "radio-group", role: "radiogroup", "aria-label": "Split options" },
                                React.createElement("label", { className: "radio-option" },
                                    React.createElement("input", { type: "radio", id: "fixedRange", name: "splitOption", value: "fixed", defaultChecked: true }),
                                    "Fixed Range"),
                                React.createElement("label", { className: "radio-option" },
                                    React.createElement("input", { type: "radio", id: "fileCount", name: "splitOption", value: "fileCount" }),
                                    "File Count"),
                                React.createElement("label", { className: "radio-option" },
                                    React.createElement("input", { type: "radio", id: "pageCount", name: "splitOption", value: "pageCount" }),
                                    "Page Count"))),
                        React.createElement("div", { id: "fileCountSection", style: { display: 'none' } },
                            React.createElement("label", { htmlFor: "fileCountInput" },
                                React.createElement("strong", null, "Number of files")),
                            React.createElement("div", { className: "filecount-group" },
                                React.createElement("input", { type: "number", id: "fileCountInput", defaultValue: 2, min: 1, inputMode: "numeric" }))),
                        React.createElement("div", { id: "pageCountSection", style: { display: 'none' } },
                            React.createElement("label", { htmlFor: "pagesPerFileInput" },
                                React.createElement("strong", null, "Pages per file")),
                            React.createElement("div", { className: "pagecount-group" },
                                React.createElement("input", { type: "number", id: "pagesPerFileInput", defaultValue: 1, min: 1, inputMode: "numeric" }))),
                        React.createElement("div", { id: "rangeSection", style: { display: 'none' } },
                            React.createElement("label", null,
                                React.createElement("strong", null, "Enter page ranges to split:")),
                            React.createElement("div", { className: "range-group" },
                                React.createElement("label", { htmlFor: "fromPage" }, "From"),
                                React.createElement("input", { type: "number", id: "fromPage", defaultValue: 1, min: 1, inputMode: "numeric" }),
                                React.createElement("label", { htmlFor: "toPage" }, "To"),
                                React.createElement("input", { type: "number", id: "toPage", defaultValue: 1, min: 1, inputMode: "numeric" }))),
                        React.createElement("div", null,
                            React.createElement("p", null, "Click the button to view a PDF document generated by JavaScript PDF library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                        React.createElement("div", { className: "actions" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Split PDF", onClick: this.splitPdf })))),
                React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                    React.createElement("p", null, "This sample demonstrates how to split the pages of a PDF into multiple PDF documents.")),
                React.createElement("div", { id: "description" },
                    React.createElement("p", null, "This sample demonstrates the comprehensive PDF splitting and document division features of the Syncfusion JavaScript PDF Library. It showcases how to split large PDF documents into smaller files using multiple strategies: fixed page ranges, even file distribution, and fixed pages per file. The sample demonstrates flexible document partitioning for managing large documents, creating file size-optimized PDFs, and organizing document content."),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Key Features")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("strong", null, "Fixed range splitting"),
                            " - Split PDF documents by specifying exact page ranges (e.g., pages 1-5 into one file)."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "File count splitting"),
                            " - Divide a PDF into a specific number of files with evenly distributed pages."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Page count splitting"),
                            " - Split PDF documents based on a fixed number of pages per output file."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Selective page extraction"),
                            " - Extract specific pages into separate documents."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Batch splitting"),
                            " - Split multiple pages or sections efficiently."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "File size optimization"),
                            " - Create manageable file sizes from large PDF documents.")),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Documentation Links")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents" }, "Split PDF")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents#splitting-a-specified-range-of-pages" }, "Splitting by Page Range")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/split-documents#splitting-by-a-fixed-number-of-pages" }, "Splitting by Page Count"))),
                    React.createElement("p", null,
                        React.createElement("strong", null, "More Resources")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))))));
    };
    return SplitPdf;
}(React.Component));
exports.SplitPdf = SplitPdf;
