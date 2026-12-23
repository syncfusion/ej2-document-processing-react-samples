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
// Imports: React, Syncfusion UI button and PDF API used to read and manipulate PDF pages.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var RearrangePages = /** @class */ (function (_super) {
    __extends(RearrangePages, _super);
    function RearrangePages() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        // viewTemplate: download the original PDF template so users can inspect the source before modifying it.
        _this.viewTemplate = function () { return __awaiter(_this, void 0, void 0, function () {
            var bytes, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, readFromPdfResources(templateUrl)];
                    case 1:
                        bytes = _a.sent();
                        downloadBlob(new Blob([bytes.buffer], { type: 'application/pdf' }), 'SyncfusionBrochure.pdf');
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        console.error('View Template failed:', err_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        // rearrangePages: load the template into a PdfDocument, reorder pages by index, then save the result.
        _this.rearrangePages = function () { return __awaiter(_this, void 0, void 0, function () {
            var bytes, pdf, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, readFromPdfResources(templateUrl)];
                    case 1:
                        bytes = _a.sent();
                        pdf = new ej2_pdf_1.PdfDocument(bytes);
                        // reorder pages: 3rd → 1st → 2nd
                        pdf.reorderPages([2, 0, 1]);
                        pdf.save(outputPdfName);
                        pdf.destroy();
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _a.sent();
                        console.error('Rearrange Pages failed:', err_2);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    RearrangePages.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } }, "Click the button to view a PDF document generated by JavaScript PDF library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "button-section" },
                    React.createElement("div", { id: "button-control" },
                        React.createElement("div", { className: "row" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { content: "View Template", style: {
                                    width: '150px',
                                    textTransform: 'capitalize',
                                    marginTop: '15px',
                                    marginLeft: '15px'
                                }, onClick: this.viewTemplate }),
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { content: "Rearrange Pages", style: {
                                    width: '150px',
                                    textTransform: 'capitalize',
                                    marginTop: '15px',
                                    marginLeft: '15px'
                                }, onClick: this.rearrangePages }))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates how to rearrange pages from an existing PDF document to make the document meaningful.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive page rearrangement and organization features of the Syncfusion JavaScript PDF Library. It showcases how to reorganize pages in existing PDF documents by moving, duplicating, removing, and reordering pages to create meaningful document structures. The sample demonstrates programmatic page manipulation for document restructuring and content optimization."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page rearrangement"),
                        " - Reorder pages in existing PDF documents to create meaningful structures."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page moving"),
                        " - Move pages to different positions within the document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page duplication"),
                        " - Duplicate pages for creating repetitive content or backups."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page removal"),
                        " - Remove unwanted pages from documents to reduce file size and content."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Batch page operations"),
                        " - Perform multiple page operations efficiently in a single document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page index management"),
                        " - Control and manage page ordering programmatically.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages" }, "Pages")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-pages#rearranging-pages-in-an-existing-document" }, "Rearranging Pages"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return RearrangePages;
}(React.Component));
exports.default = RearrangePages;
/* helpers */
// Remote template URL and output filename used by the sample.
var templateUrl = 'https://cdn.syncfusion.com/content/pdf-resources/syncfusion-brochure.pdf';
var outputPdfName = 'RearrangedPages.pdf';
// readFromPdfResources: fetch PDF bytes and return as Uint8Array for PdfDocument consumption.
function readFromPdfResources(url) {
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
// downloadBlob: helper to create an object URL for a Blob and trigger a download.
function downloadBlob(blob, fileName) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
