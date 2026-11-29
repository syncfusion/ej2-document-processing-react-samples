"use strict";
/**
 * PDF Header and Footer Sample
 * Demonstrates creating PDF documents with custom headers, footers, and styled content.
 */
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
        while (_) try {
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
exports.HeaderAndFooter = void 0;
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
/**
 * Retrieves the actual client bounds of a PDF page
 * @param page - The PDF page
 * @returns Rectangle with page boundaries
 */
function getClientBounds(page) {
    var bounds = page._getActualBounds(page._pageSettings);
    return {
        x: bounds[0],
        y: bounds[1],
        width: bounds[2],
        height: bounds[3]
    };
}
/**
 * Fetches text content from a remote file
 * @param filePath - URL path to the text file
 * @returns Fetched text content
 */
function fetchTextContent(filePath) {
    return __awaiter(this, void 0, void 0, function () {
        var response;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(filePath, { cache: 'no-cache' })];
                case 1:
                    response = _a.sent();
                    if (!response.ok) {
                        throw new Error("Failed to load text from ".concat(filePath, ": ").concat(response.status, " ").concat(response.statusText));
                    }
                    return [2 /*return*/, response.text()];
            }
        });
    });
}
/**
 * Fetches image from URL and converts to Uint8Array
 * @param imagePath - URL path to the image
 * @returns Image data as Uint8Array
 */
function fetchImageAsUint8Array(imagePath) {
    return __awaiter(this, void 0, void 0, function () {
        var response, arrayBuffer;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(imagePath, { cache: 'no-cache' })];
                case 1:
                    response = _a.sent();
                    if (!response.ok) {
                        throw new Error("Failed to load image from ".concat(imagePath, ": ").concat(response.status, " ").concat(response.statusText));
                    }
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2:
                    arrayBuffer = _a.sent();
                    return [2 /*return*/, new Uint8Array(arrayBuffer)];
            }
        });
    });
}
/**
 * Parses content into structured pages with line types
 * Splits by [PAGE] markers and extracts content types from [TYPE] prefixes
 * @param content - Raw text content
 * @returns Array of pages containing structured content lines
 */
function parsePages(content) {
    return content
        .split('[PAGE]')
        .map(function (part) { return part.trim(); })
        .filter(function (part) { return part.length > 0; })
        .map(function (part) {
        return part
            .split(/\r?\n/)
            .map(function (line) { return line.trim(); })
            .filter(function (line) { return line.length > 0; })
            .map(function (line) {
            var match = line.match(/^\[([A-Z_]+)\](.*)$/);
            return match
                ? { type: match[1], text: match[2].trim() }
                : { type: 'BODY', text: line };
        });
    });
}
var HeaderAndFooter = /** @class */ (function (_super) {
    __extends(HeaderAndFooter, _super);
    function HeaderAndFooter() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.successBtnRef = React.createRef();
        /**
         * Creates a PDF document with headers, footers, and formatted content
         */
        _this.createHeadersAndFooters = function () { return __awaiter(_this, void 0, void 0, function () {
            var document, imageBytes, content, pageSections, firstPage, pageBounds, pageWidth_1, headerHeight, footerHeight_1, navyBrush_1, blueBrush_1, orangeBrush_1, pageBrush_1, whiteBrush_1, blackBrush_1, grayBrush_1, lightBlueBrush_1, highlightBrush_1, subtitleBrush, whitePen, bluePen_1, checkpointPen_1, header, headerTitleFont, headerSubtitleFont, headerFormat, pages_1, index, footerFont_1, sectionFont_1, bodyFont_1, boldFont_1, italicFont_1, underlineFont_1, pageTitleFont_1, headingFont_1, checkpointFont_1, pageIndexFont_1, pageNumberFormat_1, bodyFormat_1, leftFormat_1, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        document = new ej2_pdf_1.PdfDocument();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, 5, 6]);
                        return [4 /*yield*/, fetchImageAsUint8Array('https://document.syncfusion.com/content/pdf-resources/Organized_work.png')];
                    case 2:
                        imageBytes = _a.sent();
                        return [4 /*yield*/, fetchTextContent('https://document.syncfusion.com/content/pdf-resources/Organized_work.txt')];
                    case 3:
                        content = _a.sent();
                        pageSections = parsePages(content);
                        if (pageSections.length !== 4) {
                            throw new Error("Expected 4 page sections, but found ".concat(pageSections.length, "."));
                        }
                        // Set document metadata
                        document.setDocumentInformation({
                            title: 'Effective Work Planning',
                            author: 'Documentation Team',
                            subject: 'Strategies for planning, coordination, and continuous improvement',
                            keywords: 'planning, coordination, quality, risk, improvement',
                            creator: 'PDF Header and Footer Sample',
                            producer: 'PDF Document Generator',
                            language: 'en-us'
                        });
                        firstPage = document.addPage();
                        pageBounds = getClientBounds(firstPage);
                        pageWidth_1 = pageBounds.width;
                        headerHeight = 72;
                        footerHeight_1 = 42;
                        navyBrush_1 = new ej2_pdf_1.PdfBrush({ r: 28, g: 53, b: 86 });
                        blueBrush_1 = new ej2_pdf_1.PdfBrush({ r: 35, g: 65, b: 110 });
                        orangeBrush_1 = new ej2_pdf_1.PdfBrush({ r: 232, g: 142, b: 45 });
                        pageBrush_1 = new ej2_pdf_1.PdfBrush({ r: 239, g: 244, b: 249 });
                        whiteBrush_1 = new ej2_pdf_1.PdfBrush({ r: 255, g: 255, b: 255 });
                        blackBrush_1 = new ej2_pdf_1.PdfBrush({ r: 25, g: 35, b: 45 });
                        grayBrush_1 = new ej2_pdf_1.PdfBrush({ r: 85, g: 95, b: 105 });
                        lightBlueBrush_1 = new ej2_pdf_1.PdfBrush({ r: 230, g: 238, b: 247 });
                        highlightBrush_1 = new ej2_pdf_1.PdfBrush({ r: 250, g: 244, b: 232 });
                        subtitleBrush = new ej2_pdf_1.PdfBrush({ r: 205, g: 218, b: 232 });
                        whitePen = new ej2_pdf_1.PdfPen({ r: 255, g: 255, b: 255 }, 1);
                        bluePen_1 = new ej2_pdf_1.PdfPen({ r: 35, g: 65, b: 110 }, 1);
                        checkpointPen_1 = new ej2_pdf_1.PdfPen({ r: 35, g: 65, b: 110 }, 3);
                        header = new ej2_pdf_1.PdfPageTemplateElement({
                            width: pageWidth_1,
                            height: headerHeight
                        });
                        headerTitleFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 15, ej2_pdf_1.PdfFontStyle.bold);
                        headerSubtitleFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 8);
                        headerFormat = new ej2_pdf_1.PdfStringFormat();
                        headerFormat.alignment = ej2_pdf_1.PdfTextAlignment.left;
                        headerFormat.lineAlignment = ej2_pdf_1.PdfVerticalAlignment.middle;
                        // Draw header background and content
                        header.graphics.drawRectangle({ x: 0, y: 0, width: pageWidth_1, height: headerHeight }, navyBrush_1);
                        header.graphics.drawRectangle({ x: pageWidth_1 - 112, y: 0, width: 112, height: headerHeight }, orangeBrush_1);
                        header.graphics.drawImage(new ej2_pdf_1.PdfBitmap(imageBytes), { x: pageWidth_1 - 91, y: 7, width: 58, height: 58 });
                        header.graphics.drawString('Effective Work Planning', headerTitleFont, { x: 28, y: 13, width: pageWidth_1 - 165, height: 24 }, whiteBrush_1, headerFormat);
                        header.graphics.drawString('Strategies for Planning, Coordination, and Continuous Improvement', headerSubtitleFont, { x: 28, y: 39, width: pageWidth_1 - 165, height: 15 }, subtitleBrush, headerFormat);
                        header.graphics.drawLine(whitePen, { x: 28, y: headerHeight - 8 }, { x: pageWidth_1 - 135, y: headerHeight - 8 });
                        document.template.top = { template: header };
                        pages_1 = [firstPage];
                        for (index = 1; index < pageSections.length; index++) {
                            pages_1.push(document.addPage());
                        }
                        footerFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 8);
                        sectionFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 8, ej2_pdf_1.PdfFontStyle.bold);
                        bodyFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10);
                        boldFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.bold);
                        italicFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.italic);
                        underlineFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.underline);
                        pageTitleFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 17, ej2_pdf_1.PdfFontStyle.bold);
                        headingFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 12, ej2_pdf_1.PdfFontStyle.bold);
                        checkpointFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 9, ej2_pdf_1.PdfFontStyle.italic);
                        pageIndexFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 12, ej2_pdf_1.PdfFontStyle.bold);
                        pageNumberFormat_1 = new ej2_pdf_1.PdfStringFormat();
                        pageNumberFormat_1.alignment = ej2_pdf_1.PdfTextAlignment.right;
                        pageNumberFormat_1.lineAlignment = ej2_pdf_1.PdfVerticalAlignment.middle;
                        bodyFormat_1 = new ej2_pdf_1.PdfStringFormat();
                        bodyFormat_1.alignment = ej2_pdf_1.PdfTextAlignment.justify;
                        leftFormat_1 = new ej2_pdf_1.PdfStringFormat(ej2_pdf_1.PdfTextAlignment.left);
                        // Draw page backgrounds, decorations, and footers
                        pages_1.forEach(function (currentPage, pageIndex) {
                            var graphics = currentPage.graphics;
                            var clientWidth = graphics.clientSize.width;
                            var clientHeight = graphics.clientSize.height;
                            var footerY = clientHeight - footerHeight_1;
                            // Page background
                            graphics.drawRectangle({ x: 0, y: 0, width: clientWidth, height: clientHeight }, pageBrush_1);
                            // Content area
                            graphics.drawRectangle({ x: 20, y: 12, width: clientWidth - 40, height: footerY - 18 }, whiteBrush_1);
                            // Side accent bar
                            graphics.drawRectangle({ x: 20, y: 12, width: 9, height: footerY - 18 }, navyBrush_1);
                            // Page number badge
                            graphics.drawRectangle({ x: clientWidth - 76, y: 12, width: 56, height: 25 }, orangeBrush_1);
                            graphics.drawString("0".concat(pageIndex + 1), pageIndexFont_1, { x: clientWidth - 66, y: 16, width: 36, height: 15 }, whiteBrush_1, leftFormat_1);
                            // Footer background
                            graphics.drawRectangle({ x: 0, y: footerY, width: clientWidth, height: footerHeight_1 }, navyBrush_1);
                            graphics.drawRectangle({ x: 0, y: footerY, width: 10, height: footerHeight_1 }, orangeBrush_1);
                            // Footer text
                            graphics.drawString('Effective Work Planning', footerFont_1, { x: 25, y: footerY + 12, width: 190, height: 18 }, whiteBrush_1);
                            graphics.drawString("Page ".concat(pageIndex + 1, " of ").concat(pages_1.length), footerFont_1, { x: clientWidth - 125, y: footerY + 12, width: 100, height: 18 }, whiteBrush_1, pageNumberFormat_1);
                        });
                        // Populate pages with parsed content
                        pageSections.forEach(function (lines, pageIndex) {
                            var currentPage = pages_1[pageIndex];
                            var contentX = 47;
                            var contentWidth = pageWidth_1 - 94;
                            var y = 24;
                            // Draw section header
                            currentPage.graphics.drawRectangle({ x: contentX, y: y, width: 92, height: 18 }, orangeBrush_1);
                            currentPage.graphics.drawString("SECTION ".concat(pageIndex + 1), sectionFont_1, { x: contentX + 8, y: y + 3, width: 76, height: 12 }, whiteBrush_1, leftFormat_1);
                            y += 31;
                            // Process each line in the section
                            lines.forEach(function (line) {
                                // Set default styling
                                var font = bodyFont_1;
                                var brush = blackBrush_1;
                                var height = 38;
                                var spacing = 7;
                                var format = bodyFormat_1;
                                // Apply type-specific styling
                                switch (line.type) {
                                    case 'PAGE_TITLE':
                                        font = pageTitleFont_1;
                                        brush = blueBrush_1;
                                        height = 30;
                                        spacing = 10;
                                        format = leftFormat_1;
                                        break;
                                    case 'HEADING':
                                        font = headingFont_1;
                                        brush = blueBrush_1;
                                        height = 23;
                                        spacing = 5;
                                        format = leftFormat_1;
                                        break;
                                    case 'BOLD':
                                        font = boldFont_1;
                                        height = 30;
                                        break;
                                    case 'ITALIC':
                                        font = italicFont_1;
                                        brush = grayBrush_1;
                                        height = 30;
                                        break;
                                    case 'UNDERLINE':
                                        font = underlineFont_1;
                                        height = 30;
                                        break;
                                    case 'INTRO':
                                        font = italicFont_1;
                                        brush = grayBrush_1;
                                        height = 42;
                                        spacing = 11;
                                        break;
                                    case 'CHECKPOINT':
                                        font = checkpointFont_1;
                                        brush = blueBrush_1;
                                        height = 45;
                                        spacing = 10;
                                        break;
                                    default:
                                        height = 42;
                                        break;
                                }
                                // Render content with styling based on type
                                if (line.type === 'HEADING') {
                                    // Heading with left accent bar
                                    currentPage.graphics.drawRectangle({ x: contentX, y: y + 2, width: 4, height: height - 4 }, orangeBrush_1);
                                    currentPage.graphics.drawString(line.text, font, { x: contentX + 12, y: y, width: contentWidth - 12, height: height }, brush, format);
                                }
                                else if (line.type === 'CHECKPOINT') {
                                    // Checkpoint with background and left border
                                    currentPage.graphics.drawRectangle({ x: contentX, y: y, width: contentWidth, height: height }, lightBlueBrush_1);
                                    currentPage.graphics.drawLine(checkpointPen_1, { x: contentX, y: y }, { x: contentX, y: y + height });
                                    currentPage.graphics.drawString(line.text, font, { x: contentX + 13, y: y + 6, width: contentWidth - 26, height: height - 12 }, brush, format);
                                }
                                else if (line.type === 'BOLD') {
                                    // Bold text with highlight background
                                    currentPage.graphics.drawRectangle({ x: contentX, y: y, width: contentWidth, height: height }, highlightBrush_1);
                                    currentPage.graphics.drawString(line.text, font, { x: contentX + 11, y: y + 4, width: contentWidth - 22, height: height - 8 }, brush, format);
                                }
                                else {
                                    // Regular text without background
                                    currentPage.graphics.drawString(line.text, font, { x: contentX, y: y, width: contentWidth, height: height }, brush, format);
                                }
                                y += height + spacing;
                            });
                            // Draw content separator line
                            var separatorY = currentPage.graphics.clientSize.height - footerHeight_1 - 18;
                            currentPage.graphics.drawLine(bluePen_1, { x: contentX, y: separatorY }, { x: currentPage.graphics.clientSize.width - 47, y: separatorY });
                        });
                        // Save the generated PDF
                        document.save('HeadersAndFooters.pdf');
                        return [3 /*break*/, 6];
                    case 4:
                        error_1 = _a.sent();
                        console.error('Failed to generate the report PDF:', error_1);
                        return [3 /*break*/, 6];
                    case 5:
                        document.destroy();
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    /**
     * Renders the component UI with action button
     */
    HeaderAndFooter.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the PDF.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { ref: this.successBtnRef, id: "successbtn", cssClass: "e-btn", onClick: this.createHeadersAndFooters, style: {
                                                    width: '260px',
                                                    textTransform: 'capitalize'
                                                } }, "Create Headers and Footers"))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates adding headers and footers with images, text, and shapes in all pages of the document.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive header and footer features of the Syncfusion JavaScript PDF Library. It showcases how to add headers and footers to all pages of PDF documents with various content types including text, images, and shapes. The sample demonstrates composite fields for page numbering, total page count, and dynamic content that updates automatically across all document pages."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Header and footer templates"),
                        ' ',
                        "- Create reusable header and footer templates for consistent document branding across all pages."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple content types"),
                        ' ',
                        "- Add text, images, shapes, and mixed content to headers and footers."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Composite fields"),
                        ' ',
                        "- Use dynamic fields like page numbers, total page count, date/time, and custom fields that update automatically."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Customizable layout"),
                        ' ',
                        "- Control positioning, spacing, and appearance of headers and footers independently."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Conditional content"),
                        ' ',
                        "- Display different headers/footers on first page, odd/even pages, or specific pages."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Font and styling control"),
                        ' ',
                        "- Apply custom fonts, colors, sizes, and formatting to header/footer content.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/header-footer#adding-a-header-and-footer-template-to-the-pdf-document" }, "Adding Headers and Footer Template to the PDF Document")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/header-footer#applying-different-templates-to-odd-and-even-pages" }, "Adding Different Template to Odd and Even Pages")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/header-footer#applying-a-header-and-footer-template-to-a-pdf-section" }, "Adding Headers and Footer Template to the PDF Section"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return HeaderAndFooter;
}(React.Component));
exports.HeaderAndFooter = HeaderAndFooter;
