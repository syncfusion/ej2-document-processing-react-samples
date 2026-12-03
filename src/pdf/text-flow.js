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
exports.TextFlow = void 0;
var React = require("react");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var TextFlow = /** @class */ (function (_super) {
    __extends(TextFlow, _super);
    function TextFlow() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.createPDF = function () { return __awaiter(_this, void 0, void 0, function () {
            var textContent, resp, e_1, doc, page, clientSize, layoutFormat, element;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        textContent = '';
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        return [4 /*yield*/, fetch('https://cdn.syncfusion.com/content/pdf-resources/pdf-textFlow.txt')];
                    case 2:
                        resp = _a.sent();
                        if (!resp.ok) return [3 /*break*/, 4];
                        return [4 /*yield*/, resp.text()];
                    case 3:
                        textContent = _a.sent();
                        _a.label = 4;
                    case 4: return [3 /*break*/, 6];
                    case 5:
                        e_1 = _a.sent();
                        return [3 /*break*/, 6];
                    case 6:
                        doc = new ej2_pdf_1.PdfDocument();
                        page = doc.addPage();
                        clientSize = page.graphics.clientSize;
                        layoutFormat = new ej2_pdf_1.PdfLayoutFormat();
                        layoutFormat.layout = ej2_pdf_1.PdfLayoutType.paginate;
                        layoutFormat.break = ej2_pdf_1.PdfLayoutBreakType.fitPage;
                        layoutFormat.paginateBounds = { x: 0, y: 0, width: clientSize.width, height: clientSize.height };
                        element = {
                            text: textContent,
                            font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.timesRoman, 14),
                            brush: new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 }),
                            layoutFormat: layoutFormat // Apply the pagination layout settings
                        };
                        // Draw the text element on the page within the specified bounds
                        page.drawTextElement(element, {
                            x: 0,
                            y: 0,
                            width: clientSize.width,
                            height: clientSize.height // Height matches page height
                        });
                        // Save generated PDF locally and free resources
                        doc.save('TextFlowOutput.pdf');
                        // Destroy the document
                        doc.destroy();
                        return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    TextFlow.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                    React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                        React.createElement("div", { className: "rowdiv" },
                            React.createElement("div", { className: "celldiv" },
                                React.createElement("table", { style: { width: '100%' } },
                                    React.createElement("tbody", null,
                                        React.createElement("tr", null,
                                            React.createElement("td", { align: "left" },
                                                React.createElement("br", null),
                                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "multiColumn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.createPDF })))))))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates the creation of PDF document with large text that flows over multiple pages. The user can also draw multiple paragraphs sequentially.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive text flow and automatic pagination features of the Syncfusion JavaScript PDF Library. It showcases how to create PDF documents with large text content that automatically flows across multiple pages. The sample demonstrates automatic layout, pagination, paragraph sequencing, and intelligent text wrapping for creating documents with dynamic and flowing content."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Automatic text flow"),
                        " - Text automatically wraps and flows within specified bounds."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Automatic pagination"),
                        " - New pages are created automatically when text overflows the current page."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Paragraph sequencing"),
                        " - Draw multiple paragraphs sequentially with proper formatting."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Bounded text layout"),
                        " - Specify content bounds and let the library handle layout automatically."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text wrapping control"),
                        " - Configure word wrapping, line breaks, and spacing."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Page management"),
                        " - Automatic page creation and management during text flow.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text" }, "Text Rendering Overview")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text#drawing-text-with-pagination-using-pdftextelement" }, "Drawing Text with Pagination"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return TextFlow;
}(sample_base_1.SampleBase));
exports.TextFlow = TextFlow;
