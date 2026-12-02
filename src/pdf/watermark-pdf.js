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
// Purpose: UI and handler to stamp/watermark an existing PDF with text or an image.
// Imports: React, Syncfusion button and PDF primitives used for embedding fonts, drawing text/images.
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
// Default resources and watermark defaults used by the sample.
var defaultPdfName = 'http-succinctly.pdf';
var input1 = 'https://cdn.syncfusion.com/content/pdf-resources/http-succintly.pdf';
var defaultStampText = 'Created using Syncfusion PDF library';
var defaultTransparency = 0.25;
var WatermarkPdf = /** @class */ (function (_super) {
    __extends(WatermarkPdf, _super);
    function WatermarkPdf() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    // componentDidMount: initialize EJ2 controls and wire DOM events.
    WatermarkPdf.prototype.componentDidMount = function () {
        var _a, _b;
        try {
            new ej2_react_inputs_1.TextBox({ placeholder: defaultStampText, width: '420px', showClearButton: true }, '#stampText');
        }
        catch ( /* ignore if already initialized */_c) { /* ignore if already initialized */ }
        var transparencyEl = document.getElementById('transparency');
        var transparencyOpts = transparencyEl ? Array.from(transparencyEl.options).map(function (o) { return o.value; }) : [];
        if (!((_b = (_a = document.getElementById('transparency')) === null || _a === void 0 ? void 0 : _a.ej2_instances) === null || _b === void 0 ? void 0 : _b.length)) {
            if (transparencyOpts.length) {
                new ej2_react_dropdowns_1.DropDownList({ value: (transparencyEl === null || transparencyEl === void 0 ? void 0 : transparencyEl.value) || '25', width: '120px' }, '#transparency');
            }
            else {
                new ej2_react_dropdowns_1.DropDownList({
                    dataSource: [
                        { text: '10', value: '10' },
                        { text: '15', value: '15' },
                        { text: '20', value: '20' },
                        { text: '25', value: '25' },
                        { text: '30', value: '30' },
                        { text: '35', value: '35' },
                        { text: '40', value: '40' },
                        { text: '50', value: '50' }
                    ],
                    fields: { text: 'text', value: 'value' },
                    placeholder: 'Select',
                    width: '120px'
                }, '#transparency');
            }
        }
        var pdfFileEl = document.getElementById('pdfFile');
        var pdfNameEl = document.getElementById('pdfFileName');
        var useImageEl = document.getElementById('useImage');
        var imageRow = document.getElementById('imageRow');
        var imgFileEl = document.getElementById('imgFile');
        var imgNameEl = document.getElementById('imgFileName');
        if (pdfNameEl)
            pdfNameEl.textContent = defaultPdfName;
        if (imgNameEl)
            imgNameEl.textContent = 'No file chosen';
        if (pdfFileEl && pdfNameEl) {
            pdfFileEl.addEventListener('change', function () {
                var _a;
                var f = (_a = pdfFileEl.files) === null || _a === void 0 ? void 0 : _a[0];
                pdfNameEl.textContent = f ? f.name : defaultPdfName;
            });
        }
        if (useImageEl && imageRow) {
            useImageEl.addEventListener('change', function () {
                imageRow.style.display = useImageEl.checked ? 'flex' : 'none';
            });
        }
        if (imgFileEl && imgNameEl) {
            imgFileEl.addEventListener('change', function () {
                var _a;
                var f = (_a = imgFileEl.files) === null || _a === void 0 ? void 0 : _a[0];
                imgNameEl.textContent = f ? f.name : 'No file chosen';
            });
        }
    };
    // readUIValues: collect values from DOM inputs (uploaded PDF/image, stamp text, transparency flag).
    WatermarkPdf.prototype.readUIValues = function () {
        var _a, _b;
        var pdfFile = document.querySelector('#pdfFile');
        var imgFile = document.querySelector('#imgFile');
        var stampTextEl = document.querySelector('#stampText');
        var transparencyEl = document.querySelector('#transparency');
        var useImageEl = document.querySelector('#useImage');
        function controlValue(el, fallback) {
            if (!el)
                return fallback;
            var inst = el.ej2_instances && el.ej2_instances[0];
            if (inst && typeof inst.value !== 'undefined')
                return String(inst.value || fallback);
            return (el.value || fallback);
        }
        var transparencyRaw = parseFloat(controlValue(transparencyEl, '')) || (defaultTransparency * 100);
        return {
            userPdf: ((_a = pdfFile === null || pdfFile === void 0 ? void 0 : pdfFile.files) === null || _a === void 0 ? void 0 : _a[0]) || null,
            userImg: ((_b = imgFile === null || imgFile === void 0 ? void 0 : imgFile.files) === null || _b === void 0 ? void 0 : _b[0]) || null,
            // Trim text input and fallback to default if empty.
            stampText: controlValue(stampTextEl, defaultStampText).trim(),
            // Parse transparency value and fallback to default on parse failure.
            transparencyRaw: parseFloat(controlValue(transparencyEl, '')) || (defaultTransparency * 100),
            transparency: (transparencyRaw / 100) || defaultTransparency,
            useImage: !!(useImageEl === null || useImageEl === void 0 ? void 0 : useImageEl.checked)
        };
    };
    // getPdfBytesOrDefault: return uploaded file bytes if provided; otherwise fetch the remote sample PDF.
    WatermarkPdf.prototype.getPdfBytesOrDefault = function (userPdf) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, res, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!userPdf) return [3 /*break*/, 2];
                        _a = Uint8Array.bind;
                        return [4 /*yield*/, userPdf.arrayBuffer()];
                    case 1: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _c.sent()]))()];
                    case 2: return [4 /*yield*/, fetch(input1)];
                    case 3:
                        res = _c.sent();
                        if (!res.ok)
                            throw new Error("Failed to fetch default PDF: ".concat(res.status, " ").concat(res.statusText));
                        _b = Uint8Array.bind;
                        return [4 /*yield*/, res.arrayBuffer()];
                    case 4: return [2 /*return*/, new (_b.apply(Uint8Array, [void 0, _c.sent()]))()];
                }
            });
        });
    };
    // onClickWatermarkBtn: main handler performing validation, loading, font sizing, stamping and saving.
    WatermarkPdf.prototype.onClickWatermarkBtn = function () {
        return __awaiter(this, void 0, void 0, function () {
            var alertArea, _a, userPdf, userImg, stampText, transparency, useImage, pdfNameEl, pdfBytes, pdf, font, maxWidth, textSize, i, page, g, width, height, bmp, _b, _c, i, page, g;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        alertArea = document.getElementById('alertArea');
                        if (alertArea) {
                            alertArea.textContent = '';
                            alertArea.style.display = 'none';
                        }
                        _a = this.readUIValues(), userPdf = _a.userPdf, userImg = _a.userImg, stampText = _a.stampText, transparency = _a.transparency, useImage = _a.useImage;
                        pdfNameEl = document.getElementById('pdfFileName');
                        if (pdfNameEl) {
                            pdfNameEl.textContent = userPdf ? userPdf.name : defaultPdfName;
                        }
                        // Validation: require an image file when image watermark is selected.
                        if (useImage && !userImg) {
                            if (alertArea) {
                                alertArea.textContent = 'Please select a valid image file to add an image watermark.';
                                alertArea.style.display = 'block';
                            }
                            return [2 /*return*/];
                        }
                        // Validation: require stamping text when image watermark is not selected.
                        if (!useImage && (!stampText || !stampText.trim())) {
                            if (alertArea) {
                                alertArea.textContent = 'Please enter stamping text or enable image watermark.';
                                alertArea.style.display = 'block';
                            }
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.getPdfBytesOrDefault(userPdf)];
                    case 1:
                        pdfBytes = _d.sent();
                        pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
                        font = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 36, ej2_pdf_1.PdfFontStyle.regular);
                        maxWidth = 600;
                        textSize = font.measureString(stampText);
                        while (textSize.width > maxWidth && font.size > 6) {
                            font = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, font.size - 1, ej2_pdf_1.PdfFontStyle.regular);
                            textSize = font.measureString(stampText);
                        }
                        // Apply the text watermark on every page with configured transparency and a rotation.
                        if (stampText && stampText.trim()) {
                            for (i = 0; i < pdf.pageCount; i++) {
                                page = pdf.getPage(i);
                                g = page.graphics;
                                g.save();
                                g.setTransparency(transparency);
                                width = g.clientSize.width;
                                height = g.clientSize.height;
                                g.translateTransform({ x: width / 2, y: height / 2 });
                                // Rotate canvas for diagonal watermark effect, then draw centered text.
                                g.rotateTransform(-45);
                                g.drawString(stampText, font, { x: -(textSize.width / 2), y: -(textSize.height / 2), width: width, height: height }, new ej2_pdf_1.PdfBrush({ r: 255, g: 0, b: 0 }));
                                g.restore();
                            }
                        }
                        if (!(useImage && userImg)) return [3 /*break*/, 3];
                        _b = ej2_pdf_1.PdfBitmap.bind;
                        _c = Uint8Array.bind;
                        return [4 /*yield*/, userImg.arrayBuffer()];
                    case 2:
                        bmp = new (_b.apply(ej2_pdf_1.PdfBitmap, [void 0, new (_c.apply(Uint8Array, [void 0, _d.sent()]))()]))();
                        for (i = 0; i < pdf.pageCount; i++) {
                            page = pdf.getPage(i);
                            g = page.graphics;
                            g.setTransparency(transparency);
                            g.drawImage(bmp, {
                                x: 0,
                                y: 0,
                                width: page.size.width,
                                height: page.size.height
                            });
                        }
                        _d.label = 3;
                    case 3:
                        // Save the resulting watermarked PDF and release resources.
                        pdf.save('Watermarked.pdf');
                        pdf.destroy();
                        return [2 /*return*/];
                }
            });
        });
    };
    WatermarkPdf.prototype.render = function () {
        return (React.createElement(React.Fragment, null,
            React.createElement("style", null, "\n    .row {\n        display: flex;\n        align-items: center;\n        gap: 10px;\n        margin: 10px 0;\n    }\n\n    .row__label {\n        min-width: 140px;\n        font-weight: 600;\n    }\n\n    .control-section .file-input {\n        position: absolute;\n        width: 1px;\n        height: 1px;\n        padding: 0;\n        margin: -1px;\n        overflow: hidden;\n        clip: rect(0, 0, 0, 0);\n        border: 0;\n    }\n\n    .file-name {\n        color: #6b7280;\n    }\n    "),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "card", style: { padding: 16, border: '1px solid #e5e7eb', borderRadius: 8 } },
                    React.createElement("div", { className: "row" },
                        React.createElement("label", { className: "row__label", htmlFor: "pdfFile" }, "Choose PDF"),
                        React.createElement("input", { id: "pdfFile", className: "file-input", type: "file", accept: "application/pdf" }),
                        React.createElement("label", { htmlFor: "pdfFile", className: "e-btn file-btn" }, "Choose File"),
                        React.createElement("span", { id: "pdfFileName", className: "file-name" }, "HTTP Succinctly.pdf")),
                    React.createElement("div", { className: "row" },
                        React.createElement("label", { className: "row__label", htmlFor: "stampText" }, "Stamping Text"),
                        React.createElement("input", { id: "stampText", type: "text", className: "e-input", style: { width: 420 }, defaultValue: defaultStampText })),
                    React.createElement("div", { className: "row" },
                        React.createElement("label", { className: "row__label", htmlFor: "transparency" }, "Set Transparency"),
                        React.createElement("select", { id: "transparency", className: "e-input", style: { width: 120 }, defaultValue: "25" },
                            React.createElement("option", { value: "10" }, "10"),
                            React.createElement("option", { value: "15" }, "15"),
                            React.createElement("option", { value: "20" }, "20"),
                            React.createElement("option", { value: "25" }, "25"),
                            React.createElement("option", { value: "30" }, "30"),
                            React.createElement("option", { value: "35" }, "35"),
                            React.createElement("option", { value: "40" }, "40"),
                            React.createElement("option", { value: "50" }, "50")),
                        React.createElement("span", { style: { color: '#6b7280' } }, "%")),
                    React.createElement("div", { className: "row" },
                        React.createElement("input", { id: "useImage", type: "checkbox" }),
                        React.createElement("label", { htmlFor: "useImage", style: { fontWeight: 600, marginTop: 10 } }, "Image watermark")),
                    React.createElement("div", { id: "imageRow", className: "row", style: { display: 'none' } },
                        React.createElement("label", { className: "row__label", htmlFor: "imgFile" }, "Choose Image"),
                        React.createElement("input", { id: "imgFile", className: "file-input", type: "file", accept: "image/*" }),
                        React.createElement("label", { htmlFor: "imgFile", className: "e-btn file-btn" }, "Choose File"),
                        React.createElement("span", { id: "imgFileName", className: "file-name" }, "No file chosen")),
                    React.createElement("div", { id: "alertArea", style: { display: 'none', marginTop: 8, marginLeft: 12, marginBottom: 8, color: '#b91c1c', fontWeight: 600, textAlign: 'left' } }),
                    React.createElement("div", null,
                        React.createElement("p", { className: "description", style: { marginLeft: 12 } }, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                    React.createElement("div", null,
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "watermarkBtn", cssClass: "e-btn", onClick: this.onClickWatermarkBtn.bind(this), style: { width: '150px', marginLeft: '12px' } }, "Watermark PDF"))),
                React.createElement("div", { id: "description" },
                    React.createElement("p", null, "This sample demonstrates the comprehensive watermarking and document stamping features of the Syncfusion JavaScript PDF Library. It showcases how to apply text and image watermarks to existing PDF documents for branding, security, and document status indication. The sample demonstrates watermark positioning, transparency control, and customization for marking documents as draft, confidential, reviewed, or adding company logos and copyright notices."),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Key Features")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("strong", null, "Text watermarking"),
                            " - Add text-based watermarks for marking documents with status or branding information."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Image watermarking"),
                            " - Apply image-based watermarks including logos and graphics to documents."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Transparency control"),
                            " - Adjust watermark opacity for visibility and document readability balance."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Positioning control"),
                            " - Place watermarks at specific locations and angles for custom appearance."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Multi-page watermarking"),
                            " - Apply watermarks to all pages or specific pages in documents."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Custom styling"),
                            " - Apply colors, fonts, sizes, and rotation to watermarks.")),
                    React.createElement("p", null,
                        React.createElement("strong", null, "Documentation Links")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks" }, "Watermarks")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks#adding-text-watermark-in-pdf-document" }, "Adding Text Watermarks")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks#adding-image-watermark-in-pdf-document" }, "Adding Image Watermarks")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/watermarks#adding-watermark-annotation" }, "Adding Watermark Annotation"))),
                    React.createElement("p", null,
                        React.createElement("strong", null, "More Resources")),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                        React.createElement("li", null,
                            React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))),
                React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                    React.createElement("p", null,
                        "This sample demonstrates how to stamp an existing PDF document using text. The ",
                        React.createElement("a", { href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library", target: "_blank", rel: "noopener", style: { textDecoration: "none" } }, "JavaScript PDF Library"),
                        " supports both stamp or watermark with text and images in the PDF document.")))));
    };
    return WatermarkPdf;
}(React.Component));
exports.default = WatermarkPdf;
