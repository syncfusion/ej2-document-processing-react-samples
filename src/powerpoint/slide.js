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
exports.createPresentationWithSlide = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pptx_1 = require("@syncfusion/ej2-pptx");
function fetchBytes(url) {
    return __awaiter(this, void 0, void 0, function () {
        var response, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    response = _b.sent();
                    if (!response.ok) {
                        throw new Error("Failed to load ".concat(url, ": ").concat(response.status, " ").concat(response.statusText));
                    }
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
            }
        });
    });
}
function createPresentationWithSlide() {
    return __awaiter(this, void 0, void 0, function () {
        var PT, SLIDE_W, SLIDE_H, IMAGE_URL1, presentation, slide1, titleW, titleH, titleBox, titlePara, titleRun, slide2, headingBox, headingRun, LOREM, bodyBox, _i, LOREM_1, text, para, run, slide3, titleBox3, titleRun3, CAPTION, captionBox, _a, CAPTION_1, text, para, run, cycleLogo, slide4, titleBox4, titleRun4, table, TABLE_DATA, HEADER, put, c, r, c;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    PT = 72;
                    SLIDE_W = 960;
                    SLIDE_H = 540;
                    IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';
                    presentation = ej2_pptx_1.Presentation.create();
                    slide1 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    titleW = 10.32 * PT;
                    titleH = 2 * PT;
                    titleBox = slide1.shapes.addTextBox({
                        bounds: {
                            x: (SLIDE_W - titleW) / 2,
                            y: (SLIDE_H - titleH) / 2,
                            width: titleW,
                            height: titleH
                        },
                        name: 'Title 1'
                    });
                    titlePara = titleBox.textBody.addParagraph();
                    if (titlePara) {
                        titlePara.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                        titleRun = titlePara.addTextPart('ESSENTIAL PRESENTATION');
                        titleRun.font.fontName = 'HelveticaNeue LT 65 Medium';
                        titleRun.font.fontSize = 48;
                        titleRun.font.bold = true;
                    }
                    slide2 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    headingBox = slide2.shapes.addTextBox({
                        bounds: {
                            x: 0.77 * PT,
                            y: 0.32 * PT,
                            width: 7.96 * PT,
                            height: 0.99 * PT
                        },
                        name: 'Heading'
                    });
                    headingRun = headingBox.textBody.addParagraph().addTextPart('Slide with simple text');
                    if (headingRun) {
                        headingRun.font.fontName = 'Helvetica CE 35 Thin';
                        headingRun.font.fontSize = 40;
                    }
                    LOREM = [
                        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, massa ligula magna enim, aliquam orci vestibulum tempus.',
                        'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
                        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
                        'Vestibulum duis integer diam mi libero felis, sollicitudin id dictum etiam blandit lacus, ac condimentum magna dictumst interdum et,',
                        'nam commodo mi habitasse enim fringilla nunc, amet aliquam sapien per tortor luctus. Conubia voluptates at nunc, congue lectus, malesuada nulla.',
                        '',
                        'Rutrum quo morbi, feugiat sed mi turpis, ac cursus integer ornare dolor. Purus dui in et tincidunt, sed eros pede adipiscing tellus, est suscipit nulla,',
                        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
                        'arcu nec fringilla vel aliquam, mollis lorem rerum hac vestibulum ante nullam. Volutpat a lectus, lorem pulvinar quis. Lobortis vehicula in imperdiet orci urna.'
                    ];
                    bodyBox = slide2.shapes.addTextBox({
                        bounds: {
                            x: 1.21 * PT,
                            y: 1.66 * PT,
                            width: 10.08 * PT,
                            height: 5.13 * PT
                        },
                        name: 'Content'
                    });
                    if (bodyBox.textBody) {
                        for (_i = 0, LOREM_1 = LOREM; _i < LOREM_1.length; _i++) {
                            text = LOREM_1[_i];
                            para = bodyBox.textBody.addParagraph();
                            para.lineSpacing = { type: ej2_pptx_1.TextSpacingType.Points, value: 21 };
                            para.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Left;
                            run = para.addTextPart(text);
                            run.font.fontName = 'Calibri (Body)';
                            run.font.fontSize = 15;
                        }
                    }
                    slide3 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    titleBox3 = slide3.shapes.addTextBox({
                        bounds: {
                            x: 0.77 * PT,
                            y: 0.32 * PT,
                            width: 7.96 * PT,
                            height: 0.99 * PT
                        },
                        name: 'Title'
                    });
                    titleRun3 = titleBox3.textBody.addParagraph().addTextPart('Slide with Image');
                    if (titleRun3) {
                        titleRun3.font.fontName = 'Helvetica CE 35 Thin';
                        titleRun3.font.fontSize = 40;
                    }
                    CAPTION = [
                        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, massa ligula magna enim, aliquam orci vestibulum tempus.',
                        'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
                        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.'
                    ];
                    captionBox = slide3.shapes.addTextBox({
                        bounds: {
                            x: 8.03 * PT,
                            y: 1.96 * PT,
                            width: 4.39 * PT,
                            height: 4.53 * PT
                        },
                        name: 'Caption'
                    });
                    if (captionBox.textBody) {
                        for (_a = 0, CAPTION_1 = CAPTION; _a < CAPTION_1.length; _a++) {
                            text = CAPTION_1[_a];
                            para = captionBox.textBody.addParagraph();
                            para.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Left;
                            run = para.addTextPart(text);
                            run.font.fontName = 'Helvetica CE 35 Thin';
                            run.font.fontSize = 16;
                        }
                    }
                    return [4 /*yield*/, fetchBytes(IMAGE_URL1)];
                case 1:
                    cycleLogo = _b.sent();
                    slide3.shapes.addPicture({
                        data: cycleLogo,
                        name: 'TabletPicture',
                        bounds: {
                            x: 0.81 * PT,
                            y: 1.96 * PT,
                            width: 6.63 * PT,
                            height: 4.43 * PT
                        }
                    });
                    slide4 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    titleBox4 = slide4.shapes.addTextBox({
                        bounds: {
                            x: 0.77 * PT,
                            y: 0.32 * PT,
                            width: 7.96 * PT,
                            height: 0.99 * PT
                        },
                        name: 'Title'
                    });
                    titleRun4 = titleBox4.textBody.addParagraph().addTextPart('Slide with Table');
                    if (titleRun4) {
                        titleRun4.font.fontName = 'Helvetica CE 35 Thin';
                        titleRun4.font.fontSize = 40;
                    }
                    table = slide4.shapes.addTable({
                        rows: 6,
                        columns: 6,
                        bounds: {
                            x: 0.81 * PT,
                            y: 1.54 * PT,
                            width: 11.43 * PT,
                            height: 3.8 * PT
                        },
                        title: 'Table 1',
                        rowHeights: [0.85, 0.42, 0.85, 0.85, 0.85, 0.85].map(function (h) { return h * PT; })
                    });
                    TABLE_DATA = [
                        ['1', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
                        ['2', "Cooperativa de Quesos 'Las Cabras", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
                        ['3', 'Mayumi', 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
                        ['4', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
                        ['5', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK']
                    ];
                    HEADER = ['ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'];
                    put = function (row, col, text, bold) {
                        var cell = table.getCell(row, col);
                        cell.setDirectCellProperties({ anchor: 'ctr' });
                        var cellBody = cell.textBody;
                        if (cellBody) {
                            var para = cellBody.paragraphs.length > 0 ? cellBody.paragraphs[0] : cellBody.addParagraph();
                            para.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                            var run = para.addTextPart(text);
                            run.font.bold = bold === true;
                        }
                    };
                    for (c = 0; c < 6; c++) {
                        put(0, c, HEADER[c], true);
                    }
                    for (r = 0; r < 5; r++) {
                        for (c = 0; c < 6; c++) {
                            put(r + 1, c, TABLE_DATA[r][c]);
                        }
                    }
                    return [4 /*yield*/, presentation.save('Slide.pptx')];
                case 2:
                    _b.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentationWithSlide = createPresentationWithSlide;
var Slide = /** @class */ (function (_super) {
    __extends(Slide, _super);
    function Slide() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void createPresentationWithSlide();
        };
        return _this;
    }
    Slide.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { style: { width: '100%' } },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view a PowerPoint presentation generated using JavaScript PowerPoint library. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document.")))),
                            React.createElement("div", { style: { paddingTop: '22px' } },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "slideBtn", cssClass: "e-btn", content: "Create Presentation", onClick: this.generate })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create a PowerPoint presentation with multiple slides using the Syncfusion JavaScript PowerPoint Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates how to create a PowerPoint presentation from scratch with four slides that use different slide layouts."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Create slides"),
                        " - Add slides with predefined layouts such as Title Only, Section Header, and Two Content."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Layout types"),
                        " - Choose a slide layout per slide via the ",
                        React.createElement("code", null, "SlideLayoutType"),
                        " tokens."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add text"),
                        " - Insert text boxes with paragraphs, fonts, and horizontal alignment."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add images"),
                        " - Embed pictures into slides with precise bounds."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Add tables"),
                        " - Insert tables with header and data rows, row heights, and cell alignment.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview" }, "Overview")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/getting-started" }, "Getting Started"))))));
    };
    return Slide;
}(sample_base_1.SampleBase));
exports.default = Slide;
