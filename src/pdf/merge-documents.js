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
exports.MergeDocumentClass = void 0;
// Imports: React, Syncfusion button and PDF APIs used to merge PDF documents.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
// Component: Demonstrates merging two PDF documents into a single PDF.
var MergeDocumentClass = /** @class */ (function (_super) {
    __extends(MergeDocumentClass, _super);
    function MergeDocumentClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // Reference to the checkbox that toggles resource optimization during import.
        _this.optimizeRef = React.createRef();
        // mergePDF: fetch the template PDF, create two documents, import pages from one into the other, then save.
        _this.mergePDF = function () { return __awaiter(_this, void 0, void 0, function () {
            var pdfBytes, doc1, doc2, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, fetchAsUint8Array(templateUrl)];
                    case 1:
                        pdfBytes = _a.sent();
                        doc1 = new ej2_pdf_1.PdfDocument(pdfBytes);
                        doc2 = new ej2_pdf_1.PdfDocument(pdfBytes);
                        // Import the full page range from doc2 into doc1 using the configured options.
                        doc1.importPageRange(doc2, 0, doc2.pageCount - 1);
                        // Save the merged document and free resources.
                        doc1.save(outputPdfName);
                        doc1.destroy();
                        doc2.destroy();
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        // Log any errors encountered during fetching or merging.
                        console.error('Merge PDFs failed:', err_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    MergeDocumentClass.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "button-section" },
                    React.createElement("div", { id: "button-control" },
                        React.createElement("div", { className: "row", style: { gap: '12px', alignItems: 'center' } },
                            React.createElement("div", null,
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "mergebtn", cssClass: "e-btn", content: "Merge PDFs", style: {
                                        width: '150px',
                                        textTransform: 'capitalize',
                                        marginTop: '20px',
                                        marginLeft: '20px'
                                    }, onClick: this.mergePDF })))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates how to merge two different PDF documents into a single PDF. It is also possible to import selective pages to the PDF document.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive PDF merging and document assembly features of the Syncfusion JavaScript PDF Library. It showcases how to merge multiple PDF documents into a single consolidated document, import selective pages, and organize content from different sources. The sample demonstrates page selection, ordering, and document assembly for creating unified documents from multiple PDF sources."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "PDF merging"),
                        " - Combine multiple PDF documents into a single consolidated PDF file."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Selective page import"),
                        " - Import specific pages from source documents instead of entire documents."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page ordering"),
                        " - Control the sequence of pages in the merged document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Document assembly"),
                        " - Assemble PDFs from different sources in a specific order."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Batch merging"),
                        " - Merge multiple documents efficiently with programmatic control."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Content preservation"),
                        " - Maintain formatting, annotations, and properties during merging.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/merge-document" }, "Merge Documents")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/merge-document#importing-a-page-range" }, "Importing Specific Pages"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return MergeDocumentClass;
}(sample_base_1.SampleBase));
exports.MergeDocumentClass = MergeDocumentClass;
// Template URL used for the demo and the output filename for the merged PDF.
var templateUrl = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
var outputPdfName = 'MergedPDF.pdf';
// Helper: fetch a remote resource and return it as a Uint8Array suitable for PdfDocument constructor.
function fetchAsUint8Array(url) {
    return __awaiter(this, void 0, void 0, function () {
        var res, buf;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("Failed to fetch ".concat(url, ": ").concat(res.status));
                    }
                    return [4 /*yield*/, res.arrayBuffer()];
                case 2:
                    buf = _a.sent();
                    return [2 /*return*/, new Uint8Array(buf)];
            }
        });
    });
}
