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
// File: image-insertion-functional.tsx
var React = require("react");
var react_1 = require("react");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var DEFAULT_JPEG = 'https://cdn.syncfusion.com/content/pdf-resources/xamarin-jpeg.jpg';
var DEFAULT_PNG = 'https://cdn.syncfusion.com/content/pdf-resources/xamarin-png.png';
var DEFAULT_OUTPUT = 'Images.pdf';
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
var ImageInsertionFunctional = function (_a) {
    var _b = _a.jpegUrl, jpegUrl = _b === void 0 ? DEFAULT_JPEG : _b, _c = _a.pngUrl, pngUrl = _c === void 0 ? DEFAULT_PNG : _c, _d = _a.outputFileName, outputFileName = _d === void 0 ? DEFAULT_OUTPUT : _d;
    var _e = (0, react_1.useState)(false), isGenerating = _e[0], setIsGenerating = _e[1];
    var _f = (0, react_1.useState)(undefined), error = _f[0], setError = _f[1];
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var handleGenerate = (0, react_1.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var _a, jpgBytes, pngBytes, document_1, page, g, font, blueBrush, jpgImage, pngImage, err_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    setIsGenerating(true);
                    setError(undefined);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, Promise.all([
                            fetchAsUint8Array(jpegUrl),
                            fetchAsUint8Array(pngUrl),
                        ])];
                case 2:
                    _a = _b.sent(), jpgBytes = _a[0], pngBytes = _a[1];
                    document_1 = new ej2_pdf_1.PdfDocument();
                    page = document_1.addPage();
                    g = page.graphics;
                    font = document_1.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 12, ej2_pdf_1.PdfFontStyle.bold);
                    blueBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 255 });
                    // Draw the "JPEG Image" heading at (0, 40)
                    g.drawString('JPEG Image', font, { x: 0, y: 40, width: 100, height: 100 }, blueBrush);
                    jpgImage = new ej2_pdf_1.PdfBitmap(jpgBytes);
                    g.drawImage(jpgImage, { x: 0, y: 70, width: 515, height: 215 });
                    // Draw the "PNG Image" heading at (0, 355)
                    g.drawString('PNG Image', font, { x: 0, y: 355, width: 100, height: 100 }, blueBrush);
                    pngImage = new ej2_pdf_1.PdfBitmap(pngBytes);
                    g.drawImage(pngImage, { x: 0, y: 365, width: 199, height: 300 });
                    // Save and download PDF
                    document_1.save(outputFileName);
                    // Destroy the PDF document instance
                    document_1.destroy();
                    return [3 /*break*/, 5];
                case 3:
                    err_1 = _b.sent();
                    console.error('Generate PDF failed:', err_1);
                    setError((err_1 === null || err_1 === void 0 ? void 0 : err_1.message) || 'Failed to generate PDF');
                    return [3 /*break*/, 5];
                case 4:
                    setIsGenerating(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); }, [jpegUrl, pngUrl, outputFileName]);
    return (React.createElement("div", null,
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "tablediv", style: { fontSize: "14px" } },
                React.createElement("div", { className: "rowdiv" },
                    React.createElement("div", { className: "celldiv" },
                        React.createElement("table", { width: "100%" },
                            React.createElement("tbody", null,
                                React.createElement("tr", null,
                                    React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                                React.createElement("tr", null,
                                    React.createElement("td", { align: "left" },
                                        React.createElement("br", null),
                                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "generatebtn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, disabled: isGenerating, onClick: handleGenerate }))))))))),
        React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
            React.createElement("p", null, "This sample demonstrates insertion of JPEG and PNG images in the PDF document.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the comprehensive image insertion features of the Syncfusion JavaScript PDF Library. It showcases how to insert various image formats (JPEG, PNG, GIF, BMP, TIFF) into PDF documents with support for image scaling, rotation, positioning, and pagination. The sample demonstrates how to work with images from different sources and control image appearance and layout within PDF documents."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("strong", null, "Multiple image formats"),
                    " - Support for JPEG, PNG, GIF, BMP, TIFF, and other common image formats."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image insertion"),
                    " - Add images to PDF documents at specific locations and sizes."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image scaling"),
                    " - Resize images to fit specific dimensions or maintain aspect ratios."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image rotation"),
                    " - Rotate images at various angles for flexible layout design."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image positioning"),
                    " - Precisely control image placement using coordinates and alignment."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image pagination"),
                    " - Automatically distribute images across multiple pages when needed.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images" }, "Image Insertion")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images#inserting-an-image-in-an-existing-document" }, "Inserting Images in Existing Document")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images#clipping-and-graphics-state" }, "Clipping and Graphics State")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images#applying-transparency-and-rotation-to-the-image" }, "Applying Transparency and Rotation to the Image"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
};
exports.default = ImageInsertionFunctional;
