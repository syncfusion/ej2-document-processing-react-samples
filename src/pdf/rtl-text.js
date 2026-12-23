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
// Imports: React, UI button and Syncfusion PDF primitives for rendering RTL text and embedding TrueType fonts.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var RtlText = /** @class */ (function (_super) {
    __extends(RtlText, _super);
    function RtlText() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    // createPdf: build a PDF, embed RTL TrueType fonts and draw Arabic and Hebrew paragraphs.
    RtlText.prototype.createPdf = function () {
        return __awaiter(this, void 0, void 0, function () {
            var pdf, pageSettings, page, graphics, _a, arabicBytes, hebrewBytes, brush, clientBounds, rect, rect1, format, arabicFont, hebrewFont;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        pdf = new ej2_pdf_1.PdfDocument();
                        pageSettings = new ej2_pdf_1.PdfPageSettings({
                            margins: new ej2_pdf_1.PdfMargins(40)
                        });
                        page = pdf.addPage(pageSettings);
                        graphics = page.graphics;
                        return [4 /*yield*/, Promise.all([
                                fetchAsUint8Array(input1),
                                fetchAsUint8Array(input2)
                            ])];
                    case 1:
                        _a = _b.sent(), arabicBytes = _a[0], hebrewBytes = _a[1];
                        brush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
                        clientBounds = graphics.clientSize;
                        rect = {
                            x: 0,
                            y: 0,
                            width: clientBounds.width,
                            height: clientBounds.height
                        };
                        rect1 = {
                            x: 0,
                            y: 200,
                            width: clientBounds.width,
                            height: clientBounds.height - 200
                        };
                        format = new ej2_pdf_1.PdfStringFormat();
                        format.textDirection = ej2_pdf_1.PdfTextDirection.rightToLeft;
                        format.alignment = ej2_pdf_1.PdfTextAlignment.right;
                        arabicFont = new ej2_pdf_1.PdfTrueTypeFont(arabicBytes, 13);
                        graphics.drawString("\u0633\u0646\u0628\u062F\u0623 \u0628\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0645\u0641\u0627\u0647\u064A\u0645\u064A\u0629 \u0639\u0644\u0649 \u0645\u0633\u062A\u0646\u062F PDF \u0628\u0633\u064A\u0637. \u062A\u0645 \u062A\u0635\u0645\u064A\u0645 \u0647\u0630\u0627 \u0627\u0644\u0641\u0635\u0644 \u0644\u064A\u0643\u0648\u0646 \u062A\u0648\u062C\u064A\u0647\u064B\u0627 \u0645\u062E\u062A\u0635\u0631\u064B\u0627 \u0642\u0628\u0644 \u0627\u0644\u063A\u0648\u0635 \u0641\u064A \u0645\u0633\u062A\u0646\u062F \u062D\u0642\u064A\u0642\u064A \u0648\u0625\u0646\u0634\u0627\u0621\u0647 \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629.\n\u064A\u0645\u0643\u0646 \u062A\u0642\u0633\u064A\u0645 \u0645\u0644\u0641 PDF \u0625\u0644\u0649 \u0623\u0631\u0628\u0639\u0629 \u0623\u062C\u0632\u0627\u0621: \u0627\u0644\u0631\u0623\u0633 \u0648\u0627\u0644\u062C\u0633\u0645 \u0648\u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0625\u0633\u0646\u0627\u062F \u0627\u0644\u062A\u0631\u0627\u0641\u0642\u064A \u0648\u0627\u0644\u0645\u0642\u0637\u0648\u0631\u0629. \u064A\u0636\u0639 \u0627\u0644\u0631\u0623\u0633 \u0627\u0644\u0645\u0644\u0641 \u0643\u0645\u0644\u0641 PDF \u060C \u062D\u064A\u062B \u064A\u062D\u062F\u062F \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0633\u062A\u0646\u062F \u0627\u0644\u0645\u0631\u0626\u064A \u060C \u0648\u064A\u0633\u0631\u062F \u062C\u062F\u0648\u0644 \u0627\u0644\u0625\u0633\u0646\u0627\u062F \u0627\u0644\u062A\u0631\u0627\u0641\u0642\u064A \u0645\u0648\u0642\u0639 \u0643\u0644 \u0634\u064A\u0621 \u0641\u064A \u0627\u0644\u0645\u0644\u0641 \u060C \u0648\u064A\u0648\u0641\u0631 \u0627\u0644\u0645\u0642\u0637\u0639 \u0627\u0644\u062F\u0639\u0627\u0626\u064A \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u062D\u0648\u0644 \u0643\u064A\u0641\u064A\u0629 \u0628\u062F\u0621 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0644\u0641.\n\u0631\u0623\u0633 \u0627\u0644\u0635\u0641\u062D\u0629 \u0647\u0648 \u0628\u0628\u0633\u0627\u0637\u0629 \u0631\u0642\u0645 \u0625\u0635\u062F\u0627\u0631 PDF \u0648\u062A\u0633\u0644\u0633\u0644 \u0639\u0634\u0648\u0627\u0626\u064A \u0644\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062B\u0646\u0627\u0626\u064A\u0629. \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062B\u0646\u0627\u0626\u064A\u0629 \u062A\u0645\u0646\u0639 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0633\u0627\u0630\u062C\u0629 \u0645\u0646 \u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u0644\u0641 PDF \u0643\u0645\u0644\u0641 \u0646\u0635\u064A. \u0633\u064A\u0624\u062F\u064A \u0630\u0644\u0643 \u0625\u0644\u0649 \u0645\u0644\u0641 \u062A\u0627\u0644\u0641 \u060C \u0644\u0623\u0646 \u0645\u0644\u0641 PDF \u064A\u062A\u0643\u0648\u0646 \u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0646\u0635 \u0639\u0627\u062F\u064A \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u062B\u0646\u0627\u0626\u064A\u0629 (\u0639\u0644\u0649 \u0633\u0628\u064A\u0644 \u0627\u0644\u0645\u062B\u0627\u0644 \u060C \u064A\u0645\u0643\u0646 \u062A\u0636\u0645\u064A\u0646 \u0645\u0644\u0641 \u062E\u0637 \u062B\u0646\u0627\u0626\u064A \u0628\u0634\u0643\u0644 \u0645\u0628\u0627\u0634\u0631 \u0641\u064A \u0645\u0644\u0641 PDF).", arabicFont, rect, brush, format);
                        hebrewFont = new ej2_pdf_1.PdfTrueTypeFont(hebrewBytes, 13);
                        graphics.drawString("\u05DC\u05D0\u05D7\u05E8 \u05D4\u05DB\u05D5\u05EA\u05E8\u05EA \u05D5\u05D4\u05D2\u05D5\u05E3 \u05DE\u05D2\u05D9\u05E2 \u05D8\u05D1\u05DC\u05EA \u05D4\u05E4\u05E0\u05D9\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E9\u05E8\u05EA. \u05D4\u05D5\u05D0 \u05DE\u05EA\u05E2\u05D3\u05EA \u05D0\u05EA \u05DE\u05D9\u05E7\u05D5\u05DD \u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05DB\u05DC \u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8 \u05D1\u05D2\u05D5\u05E3 \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D6\u05D4 \u05DE\u05D0\u05E4\u05E9\u05E8 \u05D2\u05D9\u05E9\u05D4 \u05D0\u05E7\u05E8\u05D0\u05D9\u05EA \u05E9\u05DC \u05D4\u05DE\u05E1\u05DE\u05DA, \u05D5\u05DC\u05DB\u05DF \u05D1\u05E2\u05EA \u05E2\u05D9\u05D1\u05D5\u05D3 \u05D3\u05E3, \u05E8\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8\u05D9\u05DD \u05D4\u05E0\u05D3\u05E8\u05E9\u05D9\u05DD \u05E2\u05D1\u05D5\u05E8 \u05D3\u05E3 \u05D6\u05D4 \u05E0\u05E7\u05E8\u05D0\u05D9\u05DD \u05DE\u05EA\u05D5\u05DA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D6\u05D4 \u05E2\u05D5\u05E9\u05D4 \u05DE\u05E1\u05DE\u05DB\u05D9 PDF \u05D4\u05E8\u05D1\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D4\u05E8 \u05DE\u05D0\u05E9\u05E8 \u05E7\u05D5\u05D3\u05DE\u05D9\u05D5 PostScript, \u05D0\u05E9\u05E8 \u05D4\u05D9\u05D4 \u05E6\u05E8\u05D9\u05DA \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05DB\u05DC \u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05E4\u05E0\u05D9 \u05E2\u05D9\u05D1\u05D5\u05D3 \u05D6\u05D4.", hebrewFont, rect1, brush, format);
                        // Save and release resources
                        pdf.save('RTLText.pdf');
                        pdf.destroy();
                        return [2 /*return*/];
                }
            });
        });
    };
    RtlText.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "button-section", style: { marginLeft: '15px', marginTop: '20px' } },
                    React.createElement("div", { id: "button-control" },
                        React.createElement("div", { className: "row" },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "normalbtn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.createPdf.bind(this) }))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates drawing right-to-left language text in the PDF document. It is possible to draw RTL languages such as Arabic, Hebrew, Persian, Urdu and more.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive right-to-left (RTL) and multilingual text support of the Syncfusion JavaScript PDF Library. It showcases how to render RTL languages including Arabic, Hebrew, Persian, Urdu, and other languages with proper character shaping and directionality. The sample demonstrates Unicode text support and complex script rendering for creating globally accessible documents."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "RTL language support"),
                        " - Support for right-to-left languages including Arabic, Hebrew, Persian, Urdu, and more."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Complex script rendering"),
                        " - Proper character shaping and joining for languages with complex scripts."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Unicode text support"),
                        " - Full Unicode character set support for multilingual content."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text directionality"),
                        " - Automatic and manual control of text direction (LTR and RTL)."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Mixed text support"),
                        " - Handle mixed RTL and LTR text within same document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Font support"),
                        " - Support for fonts that handle RTL and complex scripts properly.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text" }, "Text")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text#drawing-right-to-left-text" }, "Drawing Right-to-Left Text"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return RtlText;
}(React.Component));
exports.default = RtlText;
// Font resource URLs used for embedding TrueType fonts for RTL languages.
var input1 = 'https://cdn.syncfusion.com/content/pdf-resources/noto-naskh-arabic-regular.ttf';
var input2 = 'https://cdn.syncfusion.com/content/pdf-resources/noto-sans-hebrew-medium.ttf';
// Helper: fetch a resource and return bytes as Uint8Array; throw on HTTP error for visibility.
function fetchAsUint8Array(url) {
    return __awaiter(this, void 0, void 0, function () {
        var res, buf;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("Failed to fetch ".concat(url, ": ").concat(res.status, " ").concat(res.statusText));
                    }
                    return [4 /*yield*/, res.arrayBuffer()];
                case 2:
                    buf = _a.sent();
                    return [2 /*return*/, new Uint8Array(buf)];
            }
        });
    });
}
