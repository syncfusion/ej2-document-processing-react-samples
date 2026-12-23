"use strict";
/**
 * PDF Bullets and Lists Sample
 * Demonstrates creating ordered and unordered lists with nested sublists in PDF documents.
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
exports.BulletsAndListsClass = void 0;
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var BulletsAndListsClass = /** @class */ (function (_super) {
    __extends(BulletsAndListsClass, _super);
    function BulletsAndListsClass() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**
         * Fetches an image from URL and converts to Uint8Array
         * @param url - URL of the image to fetch
         * @returns Image content as Uint8Array
         */
        _this.fetchImageAsUint8Array = function (url) { return __awaiter(_this, void 0, void 0, function () {
            var response, arrayBuffer;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch(url)];
                    case 1:
                        response = _a.sent();
                        if (!response.ok) {
                            throw new Error("Failed to fetch the image from ".concat(url, ": ").concat(response.status, " ").concat(response.statusText));
                        }
                        return [4 /*yield*/, response.arrayBuffer()];
                    case 2:
                        arrayBuffer = _a.sent();
                        return [2 /*return*/, new Uint8Array(arrayBuffer)];
                }
            });
        }); };
        /**
         * Creates and downloads the Smart Travel Planner PDF
         */
        _this.createPDF = function () { return __awaiter(_this, void 0, void 0, function () {
            var pdf, page_1, pageWidth_1, pageHeight, contentWidth_1, titleFont, subtitleFont, sectionFont_1, listFont, nestedListFont, badgeFont_1, footerFont, whiteBrush_1, blackBrush, darkBlueBrush_1, tealBrush_1, darkGrayBrush, pageBackgroundBrush, headerBackgroundBrush, lightTealBrush, paleBlueBrush, footerBackgroundBrush, decorativeTealBrush, decorativeBlueBrush, borderPen_1, badgePen_1, listFormat, sectionGap, sectionHeadingHeight_1, drawSectionHeading, currentY, preparationItems, preparationList, preparationResult, packingList, documentList, clothingList, technologyList, packingResult, responsibleTravelItems, imageData, markerImage, markerSize, markerX, textX, itemHeight, index, item, error_1, fallbackList, fallbackResult, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        pdf = new ej2_pdf_1.PdfDocument();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 6, 7, 8]);
                        page_1 = pdf.addPage();
                        pageWidth_1 = page_1.graphics.clientSize.width;
                        pageHeight = page_1.graphics.clientSize.height;
                        contentWidth_1 = pageWidth_1 - 70;
                        titleFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 20, ej2_pdf_1.PdfFontStyle.bold);
                        subtitleFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.regular);
                        sectionFont_1 = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 12, ej2_pdf_1.PdfFontStyle.bold);
                        listFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.regular);
                        nestedListFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 9, ej2_pdf_1.PdfFontStyle.italic);
                        badgeFont_1 = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 8, ej2_pdf_1.PdfFontStyle.bold);
                        footerFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.helvetica, 8, ej2_pdf_1.PdfFontStyle.italic);
                        whiteBrush_1 = new ej2_pdf_1.PdfBrush({ r: 255, g: 255, b: 255 });
                        blackBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
                        darkBlueBrush_1 = new ej2_pdf_1.PdfBrush({ r: 24, g: 74, b: 124 });
                        tealBrush_1 = new ej2_pdf_1.PdfBrush({ r: 0, g: 121, b: 107 });
                        darkGrayBrush = new ej2_pdf_1.PdfBrush({ r: 55, g: 55, b: 55 });
                        pageBackgroundBrush = new ej2_pdf_1.PdfBrush({ r: 248, g: 251, b: 250 });
                        headerBackgroundBrush = new ej2_pdf_1.PdfBrush({ r: 19, g: 78, b: 94 });
                        lightTealBrush = new ej2_pdf_1.PdfBrush({ r: 223, g: 242, b: 239 });
                        paleBlueBrush = new ej2_pdf_1.PdfBrush({ r: 230, g: 240, b: 248 });
                        footerBackgroundBrush = new ej2_pdf_1.PdfBrush({ r: 231, g: 243, b: 241 });
                        decorativeTealBrush = new ej2_pdf_1.PdfBrush({ r: 26, g: 148, b: 132 });
                        decorativeBlueBrush = new ej2_pdf_1.PdfBrush({ r: 54, g: 116, b: 166 });
                        borderPen_1 = new ej2_pdf_1.PdfPen({ r: 195, g: 219, b: 216 }, 0.75);
                        badgePen_1 = new ej2_pdf_1.PdfPen({ r: 0, g: 121, b: 107 }, 0.5);
                        // Draw brochure background
                        page_1.graphics.drawRectangle({ x: 0, y: 0, width: pageWidth_1, height: pageHeight }, undefined, pageBackgroundBrush);
                        page_1.graphics.drawRectangle({ x: 0, y: 0, width: pageWidth_1, height: 100 }, undefined, headerBackgroundBrush);
                        page_1.graphics.drawRectangle({ x: 0, y: 100, width: 8, height: pageHeight - 100 }, undefined, decorativeTealBrush);
                        // Draw decorative circles in header
                        page_1.graphics.drawEllipse({ x: pageWidth_1 - 88, y: -28, width: 112, height: 112 }, undefined, decorativeTealBrush);
                        page_1.graphics.drawEllipse({ x: pageWidth_1 - 51, y: 48, width: 46, height: 46 }, undefined, decorativeBlueBrush);
                        page_1.graphics.drawEllipse({ x: pageWidth_1 - 112, y: 63, width: 21, height: 21 }, undefined, lightTealBrush);
                        // Draw accent line below header
                        page_1.graphics.drawRectangle({ x: 8, y: 100, width: pageWidth_1 - 8, height: 4 }, undefined, decorativeTealBrush);
                        // Draw header content
                        page_1.graphics.drawString('SMART TRAVEL PLANNER', titleFont, { x: 28, y: 22, width: pageWidth_1 - 155, height: 28 }, whiteBrush_1);
                        page_1.graphics.drawString('Plan with confidence. Pack with purpose. Travel responsibly.', subtitleFont, { x: 29, y: 58, width: pageWidth_1 - 175, height: 20 }, lightTealBrush);
                        listFormat = new ej2_pdf_1.PdfStringFormat();
                        listFormat.lineSpacing = 4;
                        sectionGap = 10;
                        sectionHeadingHeight_1 = 24;
                        drawSectionHeading = function (sectionNumber, sectionTitle, y, backgroundBrush) {
                            page_1.graphics.drawRoundedRectangle({ x: 25, y: y, width: pageWidth_1 - 50, height: sectionHeadingHeight_1 }, 5, borderPen_1, backgroundBrush);
                            page_1.graphics.drawRoundedRectangle({ x: 30, y: y + 4, width: 28, height: 16 }, 4, badgePen_1, tealBrush_1);
                            page_1.graphics.drawString(sectionNumber, badgeFont_1, { x: 37, y: y + 7, width: 17, height: 10 }, whiteBrush_1);
                            page_1.graphics.drawString(sectionTitle, sectionFont_1, { x: 67, y: y + 5, width: contentWidth_1 - 45, height: 16 }, darkBlueBrush_1);
                        };
                        currentY = 120;
                        // Section 1: Before You Travel
                        drawSectionHeading('01', 'Before You Travel', currentY, paleBlueBrush);
                        currentY += sectionHeadingHeight_1 + 8;
                        preparationItems = new ej2_pdf_1.PdfListItemCollection([
                            'Choose the destination and confirm the travel dates.',
                            'Prepare a realistic budget for transport, accommodation, food, and activities.',
                            'Book transportation and accommodation in advance.',
                            'Verify identification documents, permits, and destination requirements.',
                            'Create a flexible itinerary and share it with a trusted contact.'
                        ]);
                        preparationList = new ej2_pdf_1.PdfOrderedList(preparationItems, {
                            brush: blackBrush,
                            font: listFont,
                            format: listFormat,
                            indent: 15,
                            textIndent: 10,
                            style: ej2_pdf_1.PdfNumberStyle.numeric
                        });
                        preparationResult = preparationList.draw(page_1, { x: 42, y: currentY, width: pageWidth_1 - 72, height: pageHeight - currentY });
                        currentY = preparationResult.bounds.y + preparationResult.bounds.height + sectionGap;
                        // Section 2: Packing Essentials
                        drawSectionHeading('02', 'Packing Essentials', currentY, lightTealBrush);
                        currentY += sectionHeadingHeight_1 + 8;
                        packingList = new ej2_pdf_1.PdfUnorderedList(new ej2_pdf_1.PdfListItemCollection([
                            'Travel documents',
                            'Clothing and personal items',
                            'Technology and accessories'
                        ]), {
                            brush: blackBrush,
                            font: listFont,
                            format: listFormat,
                            indent: 15,
                            textIndent: 10,
                            style: ej2_pdf_1.PdfUnorderedListStyle.disk
                        });
                        documentList = new ej2_pdf_1.PdfUnorderedList(new ej2_pdf_1.PdfListItemCollection([
                            'Passport, identification card, and required permits',
                            'Transportation and accommodation confirmations',
                            'Emergency contacts and travel insurance details'
                        ]), {
                            brush: darkGrayBrush,
                            font: nestedListFont,
                            format: listFormat,
                            indent: 22,
                            textIndent: 10,
                            style: ej2_pdf_1.PdfUnorderedListStyle.circle
                        });
                        packingList.items.at(0).subList = documentList;
                        clothingList = new ej2_pdf_1.PdfUnorderedList(new ej2_pdf_1.PdfListItemCollection([
                            'Weather-appropriate and comfortable clothing',
                            'Reusable water bottle and personal care essentials',
                            'Compact first-aid supplies and required medication'
                        ]), {
                            brush: darkGrayBrush,
                            font: nestedListFont,
                            format: listFormat,
                            indent: 22,
                            textIndent: 10,
                            style: ej2_pdf_1.PdfUnorderedListStyle.circle
                        });
                        packingList.items.at(1).subList = clothingList;
                        technologyList = new ej2_pdf_1.PdfUnorderedList(new ej2_pdf_1.PdfListItemCollection([
                            'Mobile phone, charger, and portable power bank',
                            'Universal travel adapter and charging cables',
                            'Offline maps, digital tickets, and document backups'
                        ]), {
                            brush: darkGrayBrush,
                            font: nestedListFont,
                            format: listFormat,
                            indent: 22,
                            textIndent: 10,
                            style: ej2_pdf_1.PdfUnorderedListStyle.circle
                        });
                        packingList.items.at(2).subList = technologyList;
                        packingResult = packingList.draw(page_1, { x: 42, y: currentY, width: pageWidth_1 - 72, height: pageHeight - currentY });
                        currentY = packingResult.bounds.y + packingResult.bounds.height + sectionGap;
                        // Section 3: Travel Responsibly
                        drawSectionHeading('03', 'Travel Responsibly', currentY, paleBlueBrush);
                        currentY += sectionHeadingHeight_1 + 8;
                        responsibleTravelItems = [
                            'Support local businesses, guides, markets, ' +
                                'and community-based experiences.',
                            'Carry reusable essentials and avoid ' +
                                'unnecessary single-use items.',
                            'Respect local customs, public spaces, ' +
                                'wildlife, and natural environments.',
                            'Use public transportation, shared mobility, ' +
                                'or walking whenever practical.'
                        ];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.fetchImageAsUint8Array('https://document.syncfusion.com/content/pdf-resources/Travel-Marker.png')];
                    case 3:
                        imageData = _a.sent();
                        markerImage = new ej2_pdf_1.PdfBitmap(imageData);
                        markerSize = 16;
                        markerX = 46;
                        textX = 70;
                        itemHeight = 25;
                        // Draw items with custom markers
                        for (index = 0; index < responsibleTravelItems.length; index++) {
                            item = responsibleTravelItems[index];
                            page_1.graphics.drawImage(markerImage, { x: markerX, y: currentY, width: markerSize, height: markerSize });
                            page_1.graphics.drawString(item, listFont, { x: textX, y: currentY, width: pageWidth_1 - textX - 24, height: itemHeight }, blackBrush);
                            currentY += itemHeight;
                        }
                        return [3 /*break*/, 5];
                    case 4:
                        error_1 = _a.sent();
                        console.warn('Custom marker image could not be loaded. Using default disk marker.', error_1);
                        fallbackList = new ej2_pdf_1.PdfUnorderedList(new ej2_pdf_1.PdfListItemCollection(responsibleTravelItems), {
                            brush: blackBrush,
                            font: listFont,
                            format: listFormat,
                            indent: 18,
                            textIndent: 12,
                            style: ej2_pdf_1.PdfUnorderedListStyle.disk
                        });
                        fallbackResult = fallbackList.draw(page_1, { x: 42, y: currentY, width: pageWidth_1 - 72, height: pageHeight - currentY });
                        currentY = fallbackResult.bounds.y + fallbackResult.bounds.height;
                        return [3 /*break*/, 5];
                    case 5:
                        // Draw footer
                        page_1.graphics.drawRectangle({ x: 8, y: pageHeight - 42, width: pageWidth_1 - 8, height: 42 }, undefined, footerBackgroundBrush);
                        page_1.graphics.drawRectangle({ x: 8, y: pageHeight - 42, width: pageWidth_1 - 8, height: 1 }, undefined, decorativeTealBrush);
                        page_1.graphics.drawString('Good planning creates more time for meaningful experiences.', footerFont, { x: 28, y: pageHeight - 27, width: pageWidth_1 - 90, height: 15 }, darkBlueBrush_1);
                        // Save PDF
                        pdf.save('SmartTravelPlanner.pdf');
                        return [3 /*break*/, 8];
                    case 6:
                        error_2 = _a.sent();
                        console.error('An error occurred while generating the PDF document.', error_2);
                        return [3 /*break*/, 8];
                    case 7:
                        pdf.destroy();
                        return [7 /*endfinally*/];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    // Renders the sample UI
    BulletsAndListsClass.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "successbtn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.createPDF }))))))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null,
                    "This sample demonstrates how to list the content in",
                    ' ',
                    React.createElement("a", { href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists" }, "ordered and unordered list"),
                    ". The ordered list can be number or alphabets and the unordered list can be bullets, circles, and disks.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the list and bullet formatting features of the Syncfusion JavaScript PDF Library. It showcases creating ordered lists (with numeric, alphabetic, and roman numeral formats), unordered lists (with bullet, circle, and image markers), and complex nested list structures."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Ordered lists"),
                        " - Create numbered lists with various numbering formats including numeric (1, 2, 3), uppercase letters (A, B, C), lowercase letters (a, b, c), uppercase roman numerals (I, II, III), and lowercase roman numerals (i, ii, iii)."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Unordered lists"),
                        " - Create bulleted lists with different marker styles including bullets (\u2022), circles (\u25CB), and disks (\u25A0) for visual content organization."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Nested list structures"),
                        " - Build multi-level nested lists with parent-child relationships for hierarchical content representation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom list formatting"),
                        " - Apply custom fonts, colors, sizes, and spacing to list items for enhanced visual presentation."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "List indentation and spacing"),
                        " - Control indentation levels and spacing between list items for better readability."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Mixed list types"),
                        " - Combine ordered and unordered lists within the same document for flexible content organization.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists" }, "Lists")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists#ordered-lists" }, "Creating Ordered Lists")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists#unordered-lists" }, "Creating Unordered Lists")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/lists#nested-lists" }, "Creating Nested Lists"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return BulletsAndListsClass;
}(sample_base_1.SampleBase));
exports.BulletsAndListsClass = BulletsAndListsClass;
