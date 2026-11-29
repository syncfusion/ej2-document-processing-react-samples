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
exports.createPresentationWithSlide = exports.createPresentationWithTable = exports.createPresentationWithChart = exports.createPresentation = void 0;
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
function createPresentation() {
    return __awaiter(this, void 0, void 0, function () {
        var IMAGE_URL1, IMAGE_URL2, presentation, cycleLogo, adventure, firstSlide, titleBox1, titlePara1, titleText1, contentBox, para1, para2, secondSlide, titleBox2, titlePara2, titleText2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';
                    IMAGE_URL2 = 'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';
                    presentation = ej2_pptx_1.Presentation.create();
                    return [4 /*yield*/, fetchBytes(IMAGE_URL1)];
                case 1:
                    cycleLogo = _a.sent();
                    return [4 /*yield*/, fetchBytes(IMAGE_URL2)];
                case 2:
                    adventure = _a.sent();
                    firstSlide = presentation.slides.add();
                    titleBox1 = firstSlide.shapes.addTextBox({
                        bounds: {
                            x: 55,
                            y: 23,
                            width: 853,
                            height: 72
                        }
                    });
                    titlePara1 = titleBox1.textBody.addParagraph();
                    titlePara1.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                    titleText1 = titlePara1.addTextPart('Adventure Works Cycles');
                    titleText1.font.fontSize = 36;
                    contentBox = firstSlide.shapes.addTextBox({
                        bounds: {
                            x: 66,
                            y: 132,
                            width: 543,
                            height: 350
                        }
                    });
                    para1 = contentBox.textBody.addParagraph();
                    para1.firstLineIndent = -22;
                    para1.addTextPart('Adventure Works Cycles, the fictitious company on which the Adventure Works sample databases are based, is a large, multinational manufacturing company.');
                    para2 = contentBox.textBody.addParagraph();
                    para2.firstLineIndent = -22;
                    para2.addTextPart('The company manufactures and sells metal and composite bicycles to North American, European, and Asian commercial markets. While its base operation is located in Bothell, Washington, with 290 employees, several regional sales teams are located throughout their market base.');
                    firstSlide.shapes.addPicture({
                        data: cycleLogo,
                        bounds: {
                            x: 620,
                            y: 246,
                            width: 328,
                            height: 123
                        }
                    });
                    secondSlide = presentation.slides.add();
                    titleBox2 = secondSlide.shapes.addTextBox({
                        bounds: {
                            x: 62,
                            y: 22,
                            width: 830,
                            height: 66
                        }
                    });
                    titlePara2 = titleBox2.textBody.addParagraph();
                    titlePara2.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                    titleText2 = titlePara2.addTextPart('About Adventure Works Cycles');
                    titleText2.font.fontName = 'Calibri';
                    titleText2.font.fontSize = 40;
                    secondSlide.shapes.addPicture({
                        data: adventure,
                        bounds: {
                            x: 172,
                            y: 155,
                            width: 643,
                            height: 256
                        }
                    });
                    // Save
                    return [4 /*yield*/, presentation.save('CreatePresentation.pptx')];
                case 3:
                    // Save
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentation = createPresentation;
function createPresentationWithChart() {
    return __awaiter(this, void 0, void 0, function () {
        var presentation, slide, chart, months, categoryAxis;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    presentation = ej2_pptx_1.Presentation.create();
                    slide = presentation.slides.add();
                    return [4 /*yield*/, slide.addChart({
                            type: 'ColumnClustered',
                            name: 'Crescent City',
                            bounds: { x: 1.93 * 72, y: 0.31 * 72, width: 9.48 * 72, height: 6.89 * 72 },
                        })];
                case 1:
                    chart = _a.sent();
                    chart.hasTitle = true;
                    return [4 /*yield*/, chart.applyHasTitle(true)];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, chart.applyChartTitle('Crescent City, CA')];
                case 3:
                    _a.sent();
                    months = ['Jan', 'Feb', 'March', 'Apr', 'May', 'June',
                        'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
                    return [4 /*yield*/, chart.setSeriesCategoryCells(0, months)];
                case 4:
                    _a.sent();
                    return [4 /*yield*/, chart.replaceSeriesFormulas(0, {
                            title: 'Precipitation,in.',
                            categoryLabels: 'Sheet1!$A$2:$A$13',
                            values: 'Sheet1!$B$2:$B$13', // ← 12 rows
                        })];
                case 5:
                    _a.sent();
                    return [4 /*yield*/, chart.setSeriesValueCells(0, [10.5, 15.7, 15.9, 10.2, 13.1, 13.3, 12.1, 13, 15.5, 13.4, 11.1, 13.8])];
                case 6:
                    _a.sent();
                    return [4 /*yield*/, chart.setSeriesCategoryCells(0, months)];
                case 7:
                    _a.sent();
                    // Series 2 — full 12-row ranges
                    return [4 /*yield*/, chart.addSeries({
                            title: 'Temperature,deg.F',
                            categoryLabels: 'Sheet1!$A$2:$A$13',
                            values: 'Sheet1!$C$2:$C$13', // ← 12 rows
                        })];
                case 8:
                    // Series 2 — full 12-row ranges
                    _a.sent();
                    return [4 /*yield*/, chart.setSeriesValueCells(1, [12.4, 15.8, 9.7, 17.2, 6.5, 13.9, 11.3, 16.7, 8.8, 14.1, 10.6, 7.9])];
                case 9:
                    _a.sent();
                    categoryAxis = chart.primaryCategoryAxis;
                    return [4 /*yield*/, chart.commitPrimaryCategoryAxis(categoryAxis)];
                case 10:
                    _a.sent();
                    return [4 /*yield*/, chart.commitPrimaryValueAxis({
                            title: 'Precipitation,in.',
                            maximumValue: 18,
                            numberFormat: '0.0',
                        })];
                case 11:
                    _a.sent();
                    return [4 /*yield*/, chart.commitSeriesFormat(0, {
                            fill: { type: 'solid', foreColor: 'DDA0DD' },
                            line: { color: 'DDA0DD', weightPt: 1 },
                        })];
                case 12:
                    _a.sent();
                    return [4 /*yield*/, chart.applyHasLegend(true)];
                case 13:
                    _a.sent();
                    return [4 /*yield*/, chart.commitLegend({ position: 'bottom' })];
                case 14:
                    _a.sent();
                    return [4 /*yield*/, chart.commitChartArea({ fill: { type: 'solid', foreColor: 'FFFFFF' } })];
                case 15:
                    _a.sent();
                    return [4 /*yield*/, chart.commitPlotArea({ fill: { type: 'solid', foreColor: 'FFFFFF' } })];
                case 16:
                    _a.sent();
                    return [4 /*yield*/, chart.commitPlotArea({ line: { color: 'D9D9D9', weightPt: 1 } })];
                case 17:
                    _a.sent();
                    return [4 /*yield*/, chart.refresh()];
                case 18:
                    _a.sent();
                    return [4 /*yield*/, presentation.save('Chart.pptx')];
                case 19:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentationWithChart = createPresentationWithChart;
function createPresentationWithTable() {
    var _a, _b;
    return __awaiter(this, void 0, void 0, function () {
        var presentation, slide, titleTextBox, titleTextBody, titleParagraph, titleTextPart, table, headerValues, columnIndex, headerCell, headerTextBody, headerParagraph, headerTextPart, salesData, rowIndex, columnIndex, dataCell, cellTextBody, cellParagraph, cellTextPart;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    presentation = ej2_pptx_1.Presentation.create();
                    slide = presentation.slides.add();
                    titleTextBox = slide.shapes.addTextBox({
                        bounds: {
                            x: 1.17 * 72,
                            y: 0,
                            width: 11 * 72,
                            height: 1.76 * 72,
                        },
                        name: 'Title',
                    });
                    titleTextBody = titleTextBox.textBody;
                    titleParagraph = titleTextBody === null || titleTextBody === void 0 ? void 0 : titleTextBody.addParagraph();
                    if (titleParagraph) {
                        titleParagraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                        titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');
                        titleTextPart.font.fontName = 'Arial';
                        titleTextPart.font.fontSize = 28;
                        titleTextPart.font.bold = true;
                    }
                    table = slide.addTable({
                        rows: 10,
                        columns: 9,
                        name: 'PerformanceTable',
                        xfrm: {
                            x: 0.86 * 72,
                            y: 1.33 * 72,
                            width: 11.9 * 72,
                            height: 5.26 * 72,
                        },
                    });
                    headerValues = [
                        'Month',
                        'Product A',
                        'Product B',
                        'Product C',
                        'Product D',
                        'Product E',
                        'Product F',
                        'Average',
                        'Target',
                    ];
                    for (columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
                        headerCell = table.getCell(0, columnIndex);
                        headerCell.setDirectCellProperties({
                            anchor: 'ctr',
                        });
                        headerTextBody = headerCell.textBody;
                        if (!headerTextBody) {
                            continue;
                        }
                        headerParagraph = (_a = headerTextBody.paragraphs[0]) !== null && _a !== void 0 ? _a : headerTextBody.addParagraph();
                        headerParagraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                        headerTextPart = headerParagraph.addTextPart(headerValues[columnIndex]);
                        headerTextPart.font.fontName = 'Arial';
                        headerTextPart.font.fontSize = 14;
                        headerTextPart.font.bold = true;
                    }
                    salesData = [
                        ['Jan', '20000', '4200', '8000', '12000', '4700', '15000', '9000', '10000'],
                        ['Feb', '30000', '12000', '4200', '14000', '12000', '16000', '12000', '15000'],
                        ['Mar', '43000', '30000', '15000', '20000', '15000', '11000', '22000', '20000'],
                        ['Apr', '35000', '27000', '21000', '25000', '21000', '14000', '23800', '25000'],
                        ['May', '40000', '33000', '26000', '30000', '25000', '17000', '28500', '30000'],
                        ['Jun', '50000', '41000', '33000', '36000', '33000', '20000', '35500', '35000'],
                        ['Jul', '55000', '45000', '39000', '40000', '37000', '22000', '39700', '40000'],
                        ['Aug', '60000', '48000', '42000', '45000', '40000', '25000', '43300', '45000'],
                        ['Sep', '63000', '52000', '48000', '48000', '44000', '27000', '46700', '50000'],
                    ];
                    // Populate table rows.
                    for (rowIndex = 0; rowIndex < salesData.length; rowIndex++) {
                        for (columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
                            dataCell = table.getCell(rowIndex + 1, columnIndex);
                            cellTextBody = dataCell.textBody;
                            if (!cellTextBody) {
                                continue;
                            }
                            cellParagraph = (_b = cellTextBody.paragraphs[0]) !== null && _b !== void 0 ? _b : cellTextBody.addParagraph();
                            cellParagraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Left;
                            cellTextPart = cellParagraph.addTextPart(salesData[rowIndex][columnIndex]);
                            cellTextPart.font.fontName = 'Arial';
                            cellTextPart.font.fontSize = 14;
                        }
                    }
                    // Save & Download
                    return [4 /*yield*/, presentation.save('TablePresentation.pptx')];
                case 1:
                    // Save & Download
                    _c.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentationWithTable = createPresentationWithTable;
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
                    slide1 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.TitleOnly });
                    titleW = 10.32 * PT;
                    titleH = 2 * PT;
                    titleBox = slide1.shapes.addTextBox({
                        bounds: {
                            // horizontally centered: (960 - 743.04) / 2
                            x: (SLIDE_W - titleW) / 2,
                            // vertically centered: (540 - 144) / 2 — centers the block on the page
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
                    slide2 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.SectionHeader });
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
                        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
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
                    slide3 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.TwoContent });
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
                        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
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
                    slide4 = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.TwoContent });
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
                    table = slide4.addTable({
                        rows: 6,
                        columns: 6,
                        xfrm: {
                            x: 0.81 * PT,
                            y: 1.54 * PT,
                            width: 11.43 * PT,
                            height: 3.8 * PT
                        },
                        name: 'Table 1',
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
                        cell.setDirectCellProperties({ anchor: 'ctr' }); // vertical center
                        var cellBody = cell.textBody;
                        if (cellBody) {
                            var para = cellBody.paragraphs.length > 0 ? cellBody.paragraphs[0] : cellBody.addParagraph();
                            para.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                            var run = para.addTextPart(text);
                            run.font.bold = bold === true;
                        }
                    };
                    for (c = 0; c < 6; c++) {
                        put(0, c, HEADER[c], true); // bold header row
                    }
                    for (r = 0; r < 5; r++) {
                        for (c = 0; c < 6; c++) {
                            put(r + 1, c, TABLE_DATA[r][c]); // data rows
                        }
                    }
                    // =====================================================================
                    // Save & Download
                    // =====================================================================
                    return [4 /*yield*/, presentation.save('Slide.pptx')];
                case 2:
                    // =====================================================================
                    // Save & Download
                    // =====================================================================
                    _b.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentationWithSlide = createPresentationWithSlide;
