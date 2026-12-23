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
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
// Default names/URLs and watermark defaults used by the sample.
var defaultPdfName = 'http-succinctly.pdf';
var input1 = 'https://cdn.syncfusion.com/content/pdf-resources/http-succintly.pdf';
var defaultStampText = 'Created using Syncfusion PDF library';
var defaultTransparency = 0.25;
var WatermarkPdfFunctional = function () {
    React.useEffect(function () {
        var _a, _b;
        (0, sample_base_1.updateSampleSection)();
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
        // Wire up controls: update displayed filenames and toggle image row visibility.
        var useImageEl = document.getElementById('useImage');
        var imageRow = document.getElementById('imageRow');
        var pdfFileEl = document.getElementById('pdfFile');
        var imgFileEl = document.getElementById('imgFile');
        var pdfNameEl = document.getElementById('pdfFileName');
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
        if (imgFileEl && imgNameEl) {
            imgFileEl.addEventListener('change', function () {
                var _a;
                var f = (_a = imgFileEl.files) === null || _a === void 0 ? void 0 : _a[0];
                imgNameEl.textContent = f ? f.name : 'No file chosen';
            });
        }
        if (useImageEl && imageRow) {
            useImageEl.addEventListener('change', function () {
                imageRow.style.display = useImageEl.checked ? 'flex' : 'none';
            });
        }
    }, []);
    // readUIValues: collect file inputs and watermark settings from the DOM.
    var readUIValues = function () {
        var _a, _b;
        var pdfFileEl = document.getElementById('pdfFile');
        var imgFileEl = document.getElementById('imgFile');
        var stampTextEl = document.getElementById('stampText');
        var transparencyEl = document.querySelector('#transparency');
        var useImageEl = document.getElementById('useImage');
        function controlValue(el, fallback) {
            if (!el)
                return fallback;
            var inst = el.ej2_instances && el.ej2_instances[0];
            if (inst && typeof inst.value !== 'undefined')
                return String(inst.value || fallback);
            return (el.value || fallback);
        }
        var stampText = controlValue(stampTextEl, defaultStampText).trim();
        var transparencyRaw = parseFloat(controlValue(transparencyEl, '')) || (defaultTransparency * 100);
        var transparency = (transparencyRaw / 100) || defaultTransparency;
        var useImage = !!(useImageEl === null || useImageEl === void 0 ? void 0 : useImageEl.checked);
        return {
            pdfFile: ((_a = pdfFileEl === null || pdfFileEl === void 0 ? void 0 : pdfFileEl.files) === null || _a === void 0 ? void 0 : _a[0]) || null,
            imgFile: ((_b = imgFileEl === null || imgFileEl === void 0 ? void 0 : imgFileEl.files) === null || _b === void 0 ? void 0 : _b[0]) || null,
            stampText: stampText,
            transparency: transparency,
            useImage: useImage
        };
    };
    // showAlert/clearAlert: simple helpers to display inline validation messages.
    var showAlert = function (msg) {
        var alert = document.getElementById('alertArea');
        if (!alert)
            return;
        alert.textContent = msg;
        alert.style.display = 'block';
    };
    var clearAlert = function () {
        var alert = document.getElementById('alertArea');
        if (!alert)
            return;
        alert.textContent = '';
        alert.style.display = 'none';
    };
    // onClickWatermarkBtn: main handler that validates inputs, loads PDF and image bytes,
    // chooses font size to fit a max width, applies text watermark to each page and optionally
    // applies an image watermark, then saves the resulting PDF.
    var onClickWatermarkBtn = function () { return __awaiter(void 0, void 0, void 0, function () {
        var _a, pdfFile, imgFile, stampText, transparency, useImage, pdfNameEl, pdfBytes, _b, _c, pdf, maxWidth, font, textSize, i, g, width, height, bmp, _d, _e, i, page;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    clearAlert();
                    _a = readUIValues(), pdfFile = _a.pdfFile, imgFile = _a.imgFile, stampText = _a.stampText, transparency = _a.transparency, useImage = _a.useImage;
                    // Input validation: ensure required inputs are provided.
                    if (useImage && !imgFile) {
                        showAlert('Please select a valid image file to add an image watermark.');
                        return [2 /*return*/];
                    }
                    if (!useImage && !stampText.trim()) {
                        showAlert('Please enter stamping text or enable image watermark.');
                        return [2 /*return*/];
                    }
                    pdfNameEl = document.getElementById('pdfFileName');
                    if (pdfNameEl) {
                        pdfNameEl.textContent = pdfFile ? pdfFile.name : defaultPdfName;
                    }
                    if (!pdfFile) return [3 /*break*/, 2];
                    _c = Uint8Array.bind;
                    return [4 /*yield*/, pdfFile.arrayBuffer()];
                case 1:
                    _b = new (_c.apply(Uint8Array, [void 0, _f.sent()]))();
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, (function () { return __awaiter(void 0, void 0, void 0, function () {
                        var res, _a;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0: return [4 /*yield*/, fetch(input1)];
                                case 1:
                                    res = _b.sent();
                                    if (!res.ok)
                                        throw new Error("Failed to fetch default PDF: ".concat(res.status, " ").concat(res.statusText));
                                    _a = Uint8Array.bind;
                                    return [4 /*yield*/, res.arrayBuffer()];
                                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
                            }
                        });
                    }); })()];
                case 3:
                    _b = _f.sent();
                    _f.label = 4;
                case 4:
                    pdfBytes = _b;
                    pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
                    maxWidth = 600;
                    font = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 36, ej2_pdf_1.PdfFontStyle.regular);
                    textSize = font.measureString(stampText);
                    // Reduce font size iteratively to ensure watermark text isn't wider than maxWidth.
                    while (textSize.width > maxWidth && font.size > 6) {
                        font = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, font.size - 1, ej2_pdf_1.PdfFontStyle.regular);
                        textSize = font.measureString(stampText);
                    }
                    // Apply text watermark to every page using the desired transparency.
                    if (stampText && stampText.trim()) {
                        for (i = 0; i < pdf.pageCount; i++) {
                            g = pdf.getPage(i).graphics;
                            g.save();
                            g.setTransparency(transparency);
                            width = g.clientSize.width;
                            height = g.clientSize.height;
                            // Draw centered/offset watermark text (negative x/y used for centering pattern).
                            g.translateTransform({ x: width / 2, y: height / 2 });
                            g.rotateTransform(-45);
                            g.drawString(stampText, font, { x: -(textSize.width / 2), y: -(textSize.height / 2), width: width, height: height }, new ej2_pdf_1.PdfBrush({ r: 255, g: 0, b: 0 }));
                            g.restore();
                        }
                    }
                    if (!(useImage && imgFile)) return [3 /*break*/, 6];
                    _d = ej2_pdf_1.PdfBitmap.bind;
                    _e = Uint8Array.bind;
                    return [4 /*yield*/, imgFile.arrayBuffer()];
                case 5:
                    bmp = new (_d.apply(ej2_pdf_1.PdfBitmap, [void 0, new (_e.apply(Uint8Array, [void 0, _f.sent()]))()]))();
                    for (i = 0; i < pdf.pageCount; i++) {
                        page = pdf.getPage(i);
                        page.graphics.setTransparency(transparency);
                        page.graphics.drawImage(bmp, {
                            x: 0,
                            y: 0,
                            width: page.size.width,
                            height: page.size.height
                        });
                    }
                    _f.label = 6;
                case 6:
                    // Save the watermarked PDF and free document resources.
                    pdf.save('Watermarked.pdf');
                    pdf.destroy();
                    return [2 /*return*/];
            }
        });
    }); };
    return (React.createElement(React.Fragment, null,
        React.createElement("style", null, "\n                    .row {\n                        display: flex;\n                        align-items: center;\n                        gap: 10px;\n                        margin: 10px 0;\n                    }\n\n                    .row__label {\n                        min-width: 140px;\n                        font-weight: 600;\n                    }\n\n                    .control-section .file-input {\n                        position: absolute;\n                        width: 1px;\n                        height: 1px;\n                        padding: 0;\n                        margin: -1px;\n                        overflow: hidden;\n                        clip: rect(0, 0, 0, 0);\n                        border: 0;\n                    }\n                    \n                    .file-name {\n                        color: #6b7280;\n                    }\n                        "),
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
                    React.createElement("select", { id: "transparency", className: "e-input", defaultValue: "25" },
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
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "watermarkBtn", cssClass: "e-btn", onClick: onClickWatermarkBtn, style: { width: '150px', marginLeft: '12px' } }, "Watermark PDF"))),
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
exports.default = WatermarkPdfFunctional;
