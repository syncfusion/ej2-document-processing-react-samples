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
exports.Annotations = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
// Remote media resources used by the 3D, sound and rich media annotations.
var u3dFileUrl = 'https://document.syncfusion.com/content/pdf-resources/threeLevelHierarchy.u3d';
var videoFileUrl = 'https://document.syncfusion.com/content/pdf-resources/Video.mp4';
var soundFileUrl = 'https://document.syncfusion.com/content/pdf-resources/Sound.mp3';
var videoImageUrl = 'https://document.syncfusion.com/content/pdf-resources/richmedia.jpg';
var soundImageUrl = 'https://document.syncfusion.com/content/pdf-resources/richmedia_sound.jpg';
var Annotations = /** @class */ (function (_super) {
    __extends(Annotations, _super);
    function Annotations(props) {
        var _this = _super.call(this, props) || this;
        // Shows a note (error/status) message to the user.
        _this.showNote = function (msg) { return _this.setState({ note: msg }); };
        // Clears the note area.
        _this.hideNote = function () { return _this.setState({ note: null }); };
        // Stores the selected file and enables the flatten button.
        _this.onFileChange = function (e) {
            var _a, _b;
            _this.hideNote();
            var f = (_b = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
            _this.setState({ selectedFile: f });
        };
        // Loads the media inputs and builds the annotations document.
        _this.createAndSavePdf = function () { return __awaiter(_this, void 0, void 0, function () {
            var modelData, videoData, soundBytes, videoImageData, soundImageData, soundData, videoImage, soundImage, pdfDocument, font, blackBrush, data, loadedDocument;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.hideNote();
                        return [4 /*yield*/, readInputData(u3dFileUrl, 'threeLevelHierarchy.u3d')];
                    case 1:
                        modelData = _a.sent();
                        return [4 /*yield*/, readInputData(videoFileUrl, 'Video.mp4')];
                    case 2:
                        videoData = _a.sent();
                        return [4 /*yield*/, readInputData(soundFileUrl, 'Sound.mp3')];
                    case 3:
                        soundBytes = _a.sent();
                        return [4 /*yield*/, readInputData(videoImageUrl, 'richmedia.jpg')];
                    case 4:
                        videoImageData = _a.sent();
                        return [4 /*yield*/, readInputData(soundImageUrl, 'richmedia_sound.jpg')];
                    case 5:
                        soundImageData = _a.sent();
                        return [4 /*yield*/, createSoundAnnotationData(soundBytes)];
                    case 6:
                        soundData = _a.sent();
                        videoImage = new ej2_pdf_1.PdfBitmap(videoImageData);
                        soundImage = new ej2_pdf_1.PdfBitmap(soundImageData);
                        pdfDocument = new ej2_pdf_1.PdfDocument();
                        font = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10);
                        blackBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
                        this.createExistingAnnotationPages(pdfDocument, font, blackBrush);
                        this.createAdvancedAnnotationPage(pdfDocument, font, blackBrush, modelData, videoData, soundBytes, soundData, videoImage, soundImage);
                        if (this.state.flattenOnCreate) {
                            data = pdfDocument.save();
                            pdfDocument.destroy();
                            loadedDocument = new ej2_pdf_1.PdfDocument(data);
                            loadedDocument.flatten = true;
                            loadedDocument.save('AnnotationFlatten.pdf');
                            loadedDocument.destroy();
                        }
                        else {
                            pdfDocument.save('Annotation.pdf');
                            pdfDocument.destroy();
                        }
                        return [2 /*return*/];
                }
            });
        }); };
        // Flattens the annotations of the PDF selected in the file input.
        _this.flattenUploadedPdf = function () { return __awaiter(_this, void 0, void 0, function () {
            var bytes, _a, pdfDocument;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.hideNote();
                        if (!this.state.selectedFile) {
                            this.showNote('Please select a PDF file to flatten.');
                            return [2 /*return*/];
                        }
                        _a = Uint8Array.bind;
                        return [4 /*yield*/, this.state.selectedFile.arrayBuffer()];
                    case 1:
                        bytes = new (_a.apply(Uint8Array, [void 0, _b.sent()]))();
                        pdfDocument = new ej2_pdf_1.PdfDocument(bytes);
                        pdfDocument.flatten = true;
                        pdfDocument.save('AnnotationFlatten.pdf');
                        pdfDocument.destroy();
                        return [2 /*return*/];
                }
            });
        }); };
        _this.state = {
            flattenOnCreate: false,
            selectedFile: null,
            note: null
        };
        return _this;
    }
    // Creates the first page with basic annotation types.
    Annotations.prototype.createExistingAnnotationPages = function (pdfDocument, font, brush) {
        var page = pdfDocument.addPage();
        page.graphics.drawString('Annotation with Comments and Reviews', font, { x: 30, y: 10, width: 250, height: 30 }, brush);
        var text = 'Adventure Works Cycles, the fictitious company on which the AdventureWorks ' +
            'sample databases are based, is a large, multinational manufacturing company. ' +
            'The company manufactures and sells metal and composite bicycles to North American, ' +
            'European and Asian commercial markets. While its base operation is located in ' +
            'Washington with 290 employees, several regional sales teams are located throughout ' +
            'their market base.';
        page.graphics.drawString(text, font, { x: 30, y: 40, width: page.graphics.clientSize.width - 60, height: 60 }, brush);
        // Highlight annotation over the paragraph text.
        var textMarkupAnnotation = new ej2_pdf_1.PdfTextMarkupAnnotation('Highlight', { x: 147, y: 63.5, width: 258, height: 10 }, {
            author: 'Annotation',
            opacity: 1,
            subject: 'Comments and Reviews',
            textMarkupType: ej2_pdf_1.PdfTextMarkupAnnotationType.highlight,
            textMarkUpColor: { r: 255, g: 255, b: 0 },
            innerColor: { r: 255, g: 0, b: 0 }
        });
        textMarkupAnnotation.modifiedDate = new Date(2015, 1, 18);
        textMarkupAnnotation.color = { r: 255, g: 255, b: 0 };
        textMarkupAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        // Comment and reply chain on the highlight annotation.
        var userQuery = new ej2_pdf_1.PdfPopupAnnotation({ author: 'John' });
        userQuery.text = 'Can you please change South Asian to Asian?';
        userQuery.modifiedDate = new Date(2015, 1, 18);
        textMarkupAnnotation.comments.add(userQuery);
        var userAnswer = new ej2_pdf_1.PdfPopupAnnotation({ author: 'Smith' });
        userAnswer.text = 'South Asian has changed as Asian';
        userAnswer.modifiedDate = new Date(2015, 1, 18);
        textMarkupAnnotation.comments.add(userAnswer);
        // Review states on the reply annotation.
        var completedReview = new ej2_pdf_1.PdfPopupAnnotation({
            author: 'Smith',
            state: ej2_pdf_1.PdfAnnotationState.completed,
            stateModel: ej2_pdf_1.PdfAnnotationStateModel.review
        });
        completedReview.modifiedDate = new Date(2015, 1, 18);
        userAnswer.reviewHistory.add(completedReview);
        var acceptedReview = new ej2_pdf_1.PdfPopupAnnotation({
            author: 'John',
            state: ej2_pdf_1.PdfAnnotationState.accepted,
            stateModel: ej2_pdf_1.PdfAnnotationStateModel.review
        });
        acceptedReview.modifiedDate = new Date(2015, 1, 18);
        userAnswer.reviewHistory.add(acceptedReview);
        page.annotations.add(textMarkupAnnotation);
        // Circle annotation.
        var circleAnnotation = new ej2_pdf_1.PdfCircleAnnotation({ x: 350, y: 170, width: 80, height: 80 }, {
            innerColor: { r: 255, g: 255, b: 0 },
            color: { r: 255, g: 0, b: 0 },
            author: 'Syncfusion',
            subject: 'CircleAnnotation'
        });
        circleAnnotation.modifiedDate = new Date(2015, 1, 18);
        circleAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(circleAnnotation);
        page.graphics.drawString('Circle Annotation', font, { x: 350, y: 130, width: 250, height: 30 }, brush);
        // Ellipse annotation.
        var ellipseAnnotation = new ej2_pdf_1.PdfEllipseAnnotation({ x: 30, y: 150, width: 50, height: 100 }, {
            text: 'Ellipse Annotation',
            color: { r: 255, g: 0, b: 0 },
            innerColor: { r: 255, g: 255, b: 0 }
        });
        ellipseAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(ellipseAnnotation);
        page.graphics.drawString('Ellipse Annotation', font, { x: 30, y: 130, width: 250, height: 30 }, brush);
        // Square annotation.
        var squareAnnotation = new ej2_pdf_1.PdfSquareAnnotation({ x: 30, y: 300, width: 80, height: 80 }, {
            text: 'Square Annotation',
            innerColor: { r: 255, g: 0, b: 0 },
            color: { r: 255, g: 255, b: 0 }
        });
        squareAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(squareAnnotation);
        page.graphics.drawString('Square Annotation', font, { x: 30, y: 280, width: 250, height: 30 }, brush);
        // Rectangle annotation.
        var rectangleAnnotation = new ej2_pdf_1.PdfRectangleAnnotation({ x: 350, y: 320, width: 100, height: 50 }, {
            text: 'Rectangle Annotation',
            innerColor: { r: 255, g: 0, b: 0 },
            color: { r: 255, g: 255, b: 0 }
        });
        rectangleAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(rectangleAnnotation);
        page.graphics.drawString('Rectangle Annotation', font, { x: 350, y: 280, width: 150, height: 30 }, brush);
        // Line annotation.
        var lineAnnotation = new ej2_pdf_1.PdfLineAnnotation({ x: 400, y: 350 }, { x: 550, y: 350 }, {
            text: 'Line Annotation is one of the annotation types.',
            author: 'Syncfusion',
            subject: 'LineAnnotation'
        });
        lineAnnotation.modifiedDate = new Date(2015, 1, 18);
        lineAnnotation.text = 'PdfLineAnnotation';
        lineAnnotation.color = { r: 255, g: 0, b: 0 };
        lineAnnotation.setAppearance(true);
        lineAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(lineAnnotation);
        page.graphics.drawString('Line Annotation', font, { x: 400, y: 420, width: 150, height: 30 }, brush);
        // Polygon annotation with custom bounds.
        var polygonAnnotation = new ej2_pdf_1.PdfPolygonAnnotation([
            { x: 50, y: 298 }, { x: 100, y: 325 }, { x: 200, y: 355 }, { x: 300, y: 230 }, { x: 180, y: 230 }
        ], {
            text: 'Polygon Annotation',
            color: { r: 255, g: 0, b: 0 },
            innerColor: { r: 255, g: 182, b: 193 }
        });
        polygonAnnotation.bounds = { x: 30, y: 210, width: 300, height: 200 };
        polygonAnnotation.setAppearance(true);
        polygonAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(polygonAnnotation);
        page.graphics.drawString('Polygon Annotation', font, { x: 50, y: 420, width: 150, height: 30 }, brush);
        // Free text annotation with callout lines.
        var freeText = new ej2_pdf_1.PdfFreeTextAnnotation({ x: 405, y: 645, width: 80, height: 30 }, {
            textMarkUpColor: { r: 0, g: 128, b: 0 },
            font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 7),
            text: 'Free Text with Callouts',
            borderColor: { r: 0, g: 0, b: 255 },
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 0.5 }),
            calloutLines: [{ x: 365, y: 700 }, { x: 379, y: 655 }, { x: 405, y: 655 }]
        });
        freeText.color = { r: 255, g: 255, b: 0 };
        freeText.border = new ej2_pdf_1.PdfAnnotationBorder({ width: 0.5 });
        freeText.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        freeText.setAppearance(true);
        page.annotations.add(freeText);
        page.graphics.drawString('FreeText Annotation', font, { x: 400, y: 610, width: 150, height: 30 }, brush);
        // Ink annotation drawn from a fixed stroke point list.
        var inkAnnotation = new ej2_pdf_1.PdfInkAnnotation({ x: 30, y: 580, width: 300, height: 400 }, this.createInkPoints());
        inkAnnotation.color = { r: 255, g: 0, b: 0 };
        inkAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(inkAnnotation);
        page.graphics.drawString('Ink Annotation', font, { x: 30, y: 610, width: 150, height: 30 }, brush);
        this.createExistingSecondPage(pdfDocument, font, brush);
    };
    // Creates the second page with markup, cloud, stamp and redaction annotations.
    Annotations.prototype.createExistingSecondPage = function (pdfDocument, font, brush) {
        var secondPage = pdfDocument.addPage();
        var markupText = 'This is TextMarkup annotation!!!';
        secondPage.graphics.drawString(markupText, font, { x: 30, y: 70, width: 250, height: 30 }, brush);
        // Strikeout text markup annotation.
        var textMarkupAnnotation = new ej2_pdf_1.PdfTextMarkupAnnotation('Strikeout', { x: 30, y: 70, width: 140, height: 11 }, {
            author: 'Annotation',
            opacity: 1,
            subject: 'pdftextmarkupannotation',
            textMarkUpColor: { r: 255, g: 255, b: 0 },
            textMarkupType: ej2_pdf_1.PdfTextMarkupAnnotationType.strikeOut,
            innerColor: { r: 255, g: 0, b: 0 }
        });
        textMarkupAnnotation.modifiedDate = new Date(2015, 1, 18);
        textMarkupAnnotation.color = { r: 255, g: 255, b: 0 };
        textMarkupAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(textMarkupAnnotation);
        secondPage.graphics.drawString('TextMarkup Annotation', font, { x: 30, y: 40, width: 250, height: 30 }, brush);
        // Popup annotation with a rounded border.
        var popupAnnotation = new ej2_pdf_1.PdfPopupAnnotation({ color: { r: 0, g: 128, b: 0 }, open: true });
        popupAnnotation.border.width = 4;
        popupAnnotation.border.hRadius = 20;
        popupAnnotation.border.vRadius = 30;
        popupAnnotation.opacity = 1;
        popupAnnotation.text = 'Popup Annotation';
        popupAnnotation.bounds = { x: 430, y: 70, width: 30, height: 30 };
        popupAnnotation.setAppearance(true);
        popupAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(popupAnnotation);
        secondPage.graphics.drawString('Popup Annotation', font, { x: 400, y: 40, width: 150, height: 30 }, brush);
        // Line measurement annotation with inch units.
        var lineMeasurement = new ej2_pdf_1.PdfLineAnnotation({ x: 400, y: 630 }, { x: 550, y: 630 }, {
            author: 'Syncfusion',
            subject: 'LineAnnotation',
            measurementUnit: ej2_pdf_1.PdfMeasurementUnit.inch,
            color: { r: 255, g: 0, b: 0 },
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 2 })
        });
        lineMeasurement.modifiedDate = new Date(2015, 1, 18);
        lineMeasurement.measure = true;
        lineMeasurement.setAppearance(true);
        lineMeasurement.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(lineMeasurement);
        secondPage.graphics.drawString('Line Measurement Annotation', font, { x: 350, y: 130, width: 220, height: 30 }, brush);
        // Free text annotation rotated by 90 degrees.
        var rotatedFreeText = new ej2_pdf_1.PdfFreeTextAnnotation({ x: 80, y: 160, width: 100, height: 50 }, {
            textMarkUpColor: { r: 0, g: 128, b: 0 },
            font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 7),
            text: 'Free Text with Callouts',
            borderColor: { r: 0, g: 0, b: 255 },
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 0.5 }),
            calloutLines: [{ x: 45, y: 225 }, { x: 60, y: 180 }, { x: 80, y: 180 }]
        });
        rotatedFreeText.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        rotatedFreeText.rotationAngle = ej2_pdf_1.PdfRotationAngle.angle90;
        rotatedFreeText.color = { r: 255, g: 255, b: 0 };
        rotatedFreeText.setAppearance(true);
        secondPage.annotations.add(rotatedFreeText);
        secondPage.graphics.drawString('Rotated FreeText Annotation', font, { x: 40, y: 130, width: 180, height: 30 }, brush);
        // Rectangle annotation with a cloudy border effect.
        var rectangleCloud = new ej2_pdf_1.PdfRectangleAnnotation({ x: 40, y: 430, width: 100, height: 50 }, {
            text: 'Rectangle Cloud Annotation',
            color: { r: 255, g: 0, b: 0 },
            innerColor: { r: 0, g: 0, b: 255 },
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 1 })
        });
        var rectangleCloudEffect = new ej2_pdf_1.PdfBorderEffect();
        rectangleCloudEffect.intensity = 2;
        rectangleCloudEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
        rectangleCloud.borderEffect = rectangleCloudEffect;
        rectangleCloud.border.width = 1;
        rectangleCloud.setAppearance(true);
        rectangleCloud.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(rectangleCloud);
        secondPage.graphics.drawString('Rectangle Cloud Annotation', font, { x: 40, y: 390, width: 220, height: 30 }, brush);
        // Circle annotation with a cloudy border effect and opacity.
        var circleCloud = new ej2_pdf_1.PdfCircleAnnotation({ x: 50, y: 620, width: 120, height: 120 }, {
            text: 'Diameter',
            author: 'Syncfusion',
            color: { r: 255, g: 0, b: 0 },
            innerColor: { r: 0, g: 0, b: 255 },
            opacity: 0.9,
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 2, hRadius: 0, vRadius: 0 })
        });
        circleCloud.borderEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
        circleCloud.borderEffect.intensity = 1;
        circleCloud.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(circleCloud);
        secondPage.graphics.drawString('Circle Cloud Annotation', font, { x: 50, y: 580, width: 200, height: 30 }, brush);
        // Rubber stamp annotation.
        var rubberStamp = new ej2_pdf_1.PdfRubberStampAnnotation({ x: 355, y: 310, width: 150, height: 50 }, {
            text: 'Rubber Stamp Annotation',
            author: 'Syncfusion',
            color: { r: 255, g: 0, b: 0 }
        });
        rubberStamp.modifiedDate = new Date(2015, 1, 18);
        rubberStamp.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(rubberStamp);
        secondPage.graphics.drawString('Rubber Stamp Annotation', font, { x: 350, y: 260, width: 200, height: 30 }, brush);
        // Polygon annotation with a cloudy border effect.
        var polygonCloud = new ej2_pdf_1.PdfPolygonAnnotation([
            { x: 436, y: 254 }, { x: 491, y: 324 }, { x: 461, y: 374 }, { x: 411, y: 344 },
            { x: 391, y: 294 }, { x: 431, y: 264 }, { x: 436, y: 254 }
        ], {
            text: 'Polygon Cloud Annotation',
            color: { r: 255, g: 0, b: 0 },
            innerColor: { r: 0, g: 0, b: 255 },
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 1 })
        });
        var polygonCloudEffect = new ej2_pdf_1.PdfBorderEffect();
        polygonCloudEffect.intensity = 2;
        polygonCloudEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
        polygonCloud.borderEffect = polygonCloudEffect;
        polygonCloud.setAppearance(true);
        polygonCloud.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(polygonCloud);
        secondPage.graphics.drawString('Polygon Cloud Annotation', font, { x: 350, y: 390, width: 200, height: 30 }, brush);
        // Free text annotation with a cloudy border.
        var freeTextCloud = new ej2_pdf_1.PdfFreeTextAnnotation({ x: 320, y: 630, width: 180, height: 80 }, {
            font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10),
            textMarkUpColor: { r: 40, g: 40, b: 40 },
            borderColor: { r: 255, g: 0, b: 0 },
            opacity: 1,
            border: new ej2_pdf_1.PdfAnnotationBorder({ width: 1 })
        });
        freeTextCloud.color = { r: 0, g: 0, b: 255 };
        freeTextCloud.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        freeTextCloud.borderEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
        freeTextCloud.borderEffect.intensity = 1;
        freeTextCloud.setAppearance(true);
        secondPage.annotations.add(freeTextCloud);
        secondPage.graphics.drawString('Free Text Cloud Annotation', font, { x: 340, y: 580, width: 200, height: 30 }, brush);
        // Redaction annotation with repeated overlay text.
        var redactionAnnotation = new ej2_pdf_1.PdfRedactionAnnotation({ x: 30, y: 300, width: 100, height: 50 }, {
            borderColor: { r: 255, g: 0, b: 0 },
            innerColor: { r: 255, g: 165, b: 0 },
            textColor: { r: 0, g: 128, b: 0 },
            text: 'Redaction Annotation',
            font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 13),
            overlayText: 'REDACTED',
            repeatText: true,
            textAlignment: ej2_pdf_1.PdfTextAlignment.left
        });
        redactionAnnotation.setAppearance(true);
        redactionAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        secondPage.annotations.add(redactionAnnotation);
        secondPage.graphics.drawString('Redaction Annotation', font, { x: 40, y: 260, width: 150, height: 30 }, brush);
    };
    // Creates the third page with 3D, sound and rich media annotations.
    Annotations.prototype.createAdvancedAnnotationPage = function (pdfDocument, font, brush, modelData, videoData, soundBytes, soundData, videoImage, soundImage) {
        var page = pdfDocument.addPage();
        var borderPen = new ej2_pdf_1.PdfPen({ r: 150, g: 150, b: 150 }, 1);
        var whiteBrush = new ej2_pdf_1.PdfBrush({ r: 255, g: 255, b: 255 });
        var lightBrush = new ej2_pdf_1.PdfBrush({ r: 245, g: 245, b: 245 });
        var annotationWidth = 200;
        var annotationHeight = 125;
        // 3D annotation with explicit activation.
        page.graphics.drawString('3D Annotation', font, { x: 30, y: 50, width: 200, height: 20 }, brush);
        page.graphics.drawRectangle({ x: 30, y: 75, width: annotationWidth, height: annotationHeight }, borderPen, lightBrush);
        page.graphics.drawString('Click to activate 3D content', font, { x: 65, y: 125, width: 165, height: 20 }, brush);
        var threeDAnnotation = new ej2_pdf_1.Pdf3DAnnotation({ x: 30, y: 75, width: annotationWidth, height: annotationHeight }, {
            data: modelData,
            type: ej2_pdf_1.Pdf3DAnnotationType.U3D,
            activation: {
                mode: ej2_pdf_1.Pdf3DActivationMode.ExplicitActivation,
                deactivationMode: ej2_pdf_1.Pdf3DDeactivationMode.ExplicitDeactivation,
                showToolbar: true,
                showNavigationPane: true
            }
        });
        threeDAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(threeDAnnotation);
        // Sound annotation with decoded PCM audio.
        page.graphics.drawString('Sound Annotation', font, { x: 300, y: 50, width: 200, height: 20 }, brush);
        page.graphics.drawRectangle({ x: 300, y: 75, width: annotationWidth, height: annotationHeight }, borderPen, lightBrush);
        var soundAnnotation = new ej2_pdf_1.PdfSoundAnnotation({ x: 385, y: 95, width: 50, height: 50 }, {
            data: soundData.data,
            rate: soundData.rate,
            channels: soundData.channels,
            bits: soundData.bits,
            encoding: soundData.encoding,
            fileName: soundData.fileName,
            icon: ej2_pdf_1.PdfSoundIcon.Speaker
        });
        soundAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(soundAnnotation);
        page.graphics.drawString('Click the speaker icon to play audio', font, { x: 320, y: 160, width: 190, height: 20 }, brush);
        // Rich media annotation embedding the video; the appearance is drawn after adding to the page.
        page.graphics.drawString('Rich Media Annotation (Video)', font, { x: 30, y: 230, width: 220, height: 20 }, brush);
        this.drawPagePoster(page, videoImage, borderPen, whiteBrush, 30, 255, annotationWidth, annotationHeight);
        var videoRichMedia = new ej2_pdf_1.PdfRichMediaAnnotation({ x: 30, y: 255, width: annotationWidth, height: annotationHeight }, videoData, {
            fileName: 'Video.mp4',
            mimeType: 'video/mp4',
            contentType: ej2_pdf_1.PdfRichMediaContentType.Video,
            activationMode: ej2_pdf_1.PdfRichMediaActivationMode.ExplicitActivation,
            deactivationMode: ej2_pdf_1.PdfRichMediaDeactivationMode.ExplicitDeactivation,
            presentationStyle: ej2_pdf_1.PdfRichMediaPresentationStyle.Embedded
        });
        videoRichMedia.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(videoRichMedia);
        this.drawMediaAppearance(videoRichMedia.appearance.normal.graphics, videoImage, borderPen, annotationWidth, annotationHeight);
        // Rich media annotation embedding the sound.
        page.graphics.drawString('Rich Media Annotation (Sound)', font, { x: 300, y: 230, width: 220, height: 20 }, brush);
        this.drawPagePoster(page, soundImage, borderPen, whiteBrush, 300, 255, annotationWidth, annotationHeight);
        var soundRichMedia = new ej2_pdf_1.PdfRichMediaAnnotation({ x: 300, y: 255, width: annotationWidth, height: annotationHeight }, soundBytes, {
            fileName: 'Sound.mp3',
            mimeType: 'audio/mpeg',
            contentType: ej2_pdf_1.PdfRichMediaContentType.Audio,
            activationMode: ej2_pdf_1.PdfRichMediaActivationMode.ExplicitActivation,
            deactivationMode: ej2_pdf_1.PdfRichMediaDeactivationMode.ExplicitDeactivation,
            presentationStyle: ej2_pdf_1.PdfRichMediaPresentationStyle.Embedded
        });
        soundRichMedia.flags = ej2_pdf_1.PdfAnnotationFlag.print;
        page.annotations.add(soundRichMedia);
        this.drawMediaAppearance(soundRichMedia.appearance.normal.graphics, soundImage, borderPen, annotationWidth, annotationHeight);
    };
    // Draws a placeholder rectangle with the media poster image on the page.
    Annotations.prototype.drawPagePoster = function (page, image, borderPen, backgroundBrush, x, y, width, height) {
        page.graphics.drawRectangle({ x: x, y: y, width: width, height: height }, borderPen, backgroundBrush);
        page.graphics.drawImage(image, { x: x + 10, y: y + 10, width: width - 20, height: height - 20 });
    };
    // Draws the poster image into the normal appearance of a media annotation.
    Annotations.prototype.drawMediaAppearance = function (graphics, image, borderPen, width, height) {
        graphics.drawRectangle({ x: 0, y: 0, width: width, height: height }, borderPen, new ej2_pdf_1.PdfBrush({ r: 255, g: 255, b: 255 }));
        graphics.drawImage(image, { x: 10, y: 10, width: width - 20, height: height - 20 });
    };
    // Returns the stroke points of the ink annotation handwriting.
    Annotations.prototype.createInkPoints = function () {
        return [
            { x: 72.919, y: 136.376 }, { x: 72.264, y: 136.376 }, { x: 62.446, y: 142.922 },
            { x: 61.137, y: 142.922 }, { x: 55.901, y: 139.649 }, { x: 55.246, y: 138.34 },
            { x: 54.592, y: 132.449 }, { x: 54.592, y: 127.867 }, { x: 55.901, y: 125.904 },
            { x: 59.828, y: 121.976 }, { x: 63.101, y: 121.322 }, { x: 65.719, y: 122.631 },
            { x: 68.992, y: 125.249 }, { x: 70.301, y: 130.485 }, { x: 71.61, y: 133.104 },
            { x: 72.264, y: 136.376 }, { x: 72.919, y: 140.304 }, { x: 74.883, y: 144.885 },
            { x: 76.192, y: 150.776 }, { x: 76.192, y: 151.431 }, { x: 76.192, y: 152.085 },
            { x: 76.192, y: 158.631 }, { x: 76.192, y: 159.94 }, { x: 75.537, y: 155.358 },
            { x: 74.228, y: 150.122 }, { x: 74.228, y: 146.195 }, { x: 73.574, y: 141.613 },
            { x: 73.574, y: 137.685 }, { x: 74.228, y: 132.449 }, { x: 74.883, y: 128.522 },
            { x: 75.537, y: 124.594 }, { x: 76.192, y: 123.285 }, { x: 76.846, y: 122.631 },
            { x: 80.774, y: 122.631 }, { x: 82.737, y: 123.285 }, { x: 85.355, y: 125.249 },
            { x: 88.628, y: 129.831 }, { x: 89.283, y: 133.104 }, { x: 89.937, y: 137.031 },
            { x: 90.592, y: 140.958 }, { x: 89.937, y: 142.267 }, { x: 86.665, y: 141.613 },
            { x: 85.355, y: 140.304 }, { x: 84.701, y: 138.34 }, { x: 84.701, y: 137.685 },
            { x: 85.355, y: 137.031 }, { x: 87.974, y: 135.722 }, { x: 90.592, y: 136.376 },
            { x: 92.555, y: 137.031 }, { x: 96.483, y: 139.649 }, { x: 98.446, y: 140.958 },
            { x: 101.719, y: 142.922 }, { x: 103.028, y: 142.922 }, { x: 100.41, y: 138.34 },
            { x: 99.756, y: 134.413 }, { x: 99.101, y: 131.14 }, { x: 99.101, y: 128.522 },
            { x: 99.756, y: 127.213 }, { x: 101.065, y: 125.904 }, { x: 102.374, y: 123.94 },
            { x: 103.683, y: 123.94 }, { x: 107.61, y: 125.904 }, { x: 110.228, y: 129.831 },
            { x: 114.156, y: 135.067 }, { x: 117.428, y: 140.304 }, { x: 119.392, y: 143.576 },
            { x: 121.356, y: 144.231 }, { x: 122.665, y: 144.231 }, { x: 123.974, y: 142.267 },
            { x: 126.592, y: 139.649 }, { x: 127.247, y: 140.304 }, { x: 126.592, y: 142.922 },
            { x: 124.628, y: 143.576 }, { x: 122.01, y: 142.922 }, { x: 118.083, y: 141.613 },
            { x: 114.81, y: 136.376 }, { x: 114.81, y: 131.14 }, { x: 113.501, y: 127.213 },
            { x: 114.156, y: 125.904 }, { x: 118.083, y: 125.904 }, { x: 120.701, y: 126.558 },
            { x: 123.319, y: 130.485 }, { x: 125.283, y: 136.376 }, { x: 125.937, y: 140.304 },
            { x: 125.937, y: 142.922 }, { x: 126.592, y: 143.576 }, { x: 125.937, y: 135.722 },
            { x: 125.937, y: 131.794 }, { x: 125.937, y: 131.14 }, { x: 127.247, y: 129.176 },
            { x: 129.21, y: 127.213 }, { x: 131.828, y: 127.213 }, { x: 134.447, y: 128.522 },
            { x: 136.41, y: 136.376 }, { x: 139.028, y: 150.122 }, { x: 141.647, y: 162.558 },
            { x: 140.992, y: 163.213 }, { x: 138.374, y: 160.595 }, { x: 135.756, y: 153.395 },
            { x: 135.101, y: 148.158 }, { x: 134.447, y: 140.304 }, { x: 134.447, y: 130.485 },
            { x: 133.792, y: 124.594 }, { x: 133.792, y: 115.431 }, { x: 133.792, y: 110.194 },
            { x: 133.792, y: 105.612 }, { x: 134.447, y: 105.612 }, { x: 137.065, y: 110.194 },
            { x: 137.719, y: 116.74 }, { x: 139.028, y: 120.013 }, { x: 139.028, y: 123.94 },
            { x: 137.719, y: 127.213 }, { x: 135.756, y: 130.485 }, { x: 134.447, y: 130.485 },
            { x: 133.792, y: 130.485 }, { x: 137.719, y: 131.794 }, { x: 141.647, y: 135.722 },
            { x: 146.883, y: 142.922 }, { x: 152.774, y: 153.395 }, { x: 153.428, y: 159.286 },
            { x: 150.156, y: 159.94 }, { x: 147.537, y: 156.667 }, { x: 146.883, y: 148.813 },
            { x: 146.883, y: 140.958 }, { x: 146.883, y: 134.413 }, { x: 146.883, y: 125.904 },
            { x: 145.574, y: 118.703 }, { x: 145.574, y: 114.776 }, { x: 145.574, y: 112.158 },
            { x: 146.228, y: 111.503 }, { x: 147.537, y: 111.503 }, { x: 148.192, y: 112.158 },
            { x: 150.156, y: 112.812 }, { x: 150.81, y: 113.467 }, { x: 152.119, y: 114.776 },
            { x: 154.083, y: 117.394 }, { x: 155.392, y: 119.358 }, { x: 156.701, y: 120.667 },
            { x: 157.356, y: 121.976 }, { x: 156.701, y: 121.322 }, { x: 156.047, y: 120.013 },
            { x: 155.392, y: 119.358 }, { x: 154.083, y: 117.394 }, { x: 154.083, y: 116.74 },
            { x: 152.774, y: 114.776 }, { x: 152.119, y: 114.121 }, { x: 150.81, y: 113.467 },
            { x: 149.501, y: 113.467 }, { x: 147.537, y: 112.158 }, { x: 146.883, y: 112.158 },
            { x: 145.574, y: 111.503 }, { x: 144.919, y: 112.158 }, { x: 144.265, y: 114.121 },
            { x: 144.265, y: 115.431 }, { x: 144.265, y: 116.74 }, { x: 144.265, y: 117.394 },
            { x: 144.265, y: 118.049 }, { x: 144.919, y: 118.703 }, { x: 145.574, y: 120.667 },
            { x: 146.228, y: 122.631 }, { x: 147.537, y: 123.285 }, { x: 147.537, y: 124.594 },
            { x: 148.192, y: 125.904 }, { x: 147.537, y: 128.522 }, { x: 147.537, y: 129.176 },
            { x: 147.537, y: 130.485 }, { x: 147.537, y: 132.449 }, { x: 147.537, y: 134.413 },
            { x: 147.537, y: 136.376 }, { x: 147.537, y: 138.34 }, { x: 147.537, y: 138.994 },
            { x: 145.574, y: 138.994 }, { x: 142.956, y: 138.252 }
        ];
    };
    Annotations.prototype.render = function () {
        var _this = this;
        var _a = this.state, flattenOnCreate = _a.flattenOnCreate, selectedFile = _a.selectedFile, note = _a.note;
        var flattenDisabled = !selectedFile;
        return (React.createElement("div", null,
            React.createElement("style", null, "\n            .row { display: flex; align-items: center; margin: 10px 0; }\n            .control-section .file-input {\n              position: absolute;\n              width: 1px; height: 1px; padding: 0; margin: -1px;\n              overflow: hidden; clip: rect(0,0,0,0); border: 0;\n            }\n            .file-name { color: #6b7280; margin-left: 10px; width: 200px !important }\n            .note-message {\n              color: #b00020; font-weight: 600; margin: 8px 0;\n            }\n            .tablediv { font-size: 14px; }\n            .e-btn.file-btn { margin-left: 0; }\n            .control-section label {\n                display: block;\n                margin-bottom: 5px;\n                font-weight: 500;\n            }\n          "),
            note && (React.createElement("div", { id: "noteMessage", className: "note-message", role: "alert", "aria-live": "assertive" }, note)),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { style: { fontSize: 14 } }, "Click the button to view a PDF document generated by Essential PDF. Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "tablediv", style: { fontSize: 14 } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement("span", { id: "label8" },
                                                React.createElement("strong", null, "Annotation Creation:")),
                                            React.createElement("div", { style: { border: '1px solid #D7D7D7', lineHeight: '11px', padding: 10 } },
                                                React.createElement("table", { cellSpacing: 0, cellPadding: 0, border: 0 },
                                                    React.createElement("tbody", null,
                                                        React.createElement("tr", null,
                                                            React.createElement("td", { style: { display: 'flex', alignItems: 'center' } },
                                                                React.createElement("input", { id: "checkboxFlatten", type: "checkbox", name: "checkboxFlatten", value: "Flatten", checked: flattenOnCreate, onChange: function (e) { return _this.setState({ flattenOnCreate: e.target.checked }); }, "aria-label": "Flatten annotation when saving" }),
                                                                React.createElement("label", { htmlFor: "checkboxFlatten", style: { marginLeft: 5, marginBottom: -1 } }, "Flatten annotation"))),
                                                        React.createElement("tr", null,
                                                            React.createElement("td", { align: "left" },
                                                                React.createElement("br", null),
                                                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "submit", cssClass: "e-btn", content: "Create Annotations", style: { width: 150 }, onClick: this.createAndSavePdf }))))))))))))),
                React.createElement("br", null),
                React.createElement("div", { className: "rowdiv" },
                    React.createElement("div", { className: "celldiv" },
                        React.createElement("table", { width: "100%" },
                            React.createElement("tbody", null,
                                React.createElement("tr", null,
                                    React.createElement("td", { align: "left" },
                                        React.createElement("br", null),
                                        React.createElement("span", { id: "label8" },
                                            React.createElement("strong", null, "Annotation Flatten: ")),
                                        React.createElement("div", { style: { border: '1px solid #D7D7D7', lineHeight: '23px', padding: 10 } },
                                            React.createElement("table", { cellSpacing: 0, cellPadding: 0, border: 0 },
                                                React.createElement("tbody", null,
                                                    React.createElement("tr", null,
                                                        React.createElement("td", null,
                                                            React.createElement("div", { className: "row", style: { fontSize: 14 } },
                                                                React.createElement("input", { className: "file-input", id: "file", type: "file", name: "file", accept: "application/pdf", onChange: this.onFileChange, "aria-label": "Choose PDF file to flatten" }),
                                                                React.createElement("label", { htmlFor: "file", className: "e-btn file-btn" }, "Choose File"),
                                                                React.createElement("span", { className: "file-name" }, selectedFile ? selectedFile.name : 'No file chosen')))),
                                                    React.createElement("tr", null,
                                                        React.createElement("td", { align: "left" },
                                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "flatternButton", cssClass: "e-btn", content: "Flatten Annotations", style: { width: 150, textTransform: 'capitalize' }, disabled: flattenDisabled, "aria-disabled": flattenDisabled, onClick: this.flattenUploadedPdf })))))))))))),
                React.createElement("br", null)),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates creating and flattening different annotation types in a PDF document, including text, shape, measurement, media, and 3D annotations.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample creates different annotation types in a PDF document for document review, multimedia presentation, collaboration, and production workflows. The annotations can remain editable or be flattened into the PDF document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Annotations Included")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Text markup, popup, free text, ink, redaction, and comment annotations."),
                    React.createElement("li", null, "Circle, ellipse, square, rectangle, polygon, line, and cloud annotations."),
                    React.createElement("li", null, "Line measurement and other measurement-related annotations."),
                    React.createElement("li", null, "Rubber stamp and media-related annotations."),
                    React.createElement("li", null, "3D, sound, rich media video, and rich media audio annotations.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations" }, "Annotations")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#flattening-annotations" }, "Flattening Annotations")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#importing-annotations" }, "Importing Annotations")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#exporting-annotations" }, "Exporting Annotations"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return Annotations;
}(sample_base_1.SampleBase));
exports.Annotations = Annotations;
// Fetches a binary resource and returns it as raw bytes.
function readInputData(fileUrl, fileName) {
    return __awaiter(this, void 0, void 0, function () {
        var response, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch(fileUrl, { cache: 'no-cache' })];
                case 1:
                    response = _b.sent();
                    if (!response.ok) {
                        throw new Error('Unable to load ' + fileName + ': ' + response.status + ' ' + response.statusText);
                    }
                    _a = Uint8Array.bind;
                    return [4 /*yield*/, response.arrayBuffer()];
                case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
            }
        });
    });
}
// Decodes the MP3 audio into 16-bit PCM data for the sound annotation.
function createSoundAnnotationData(mp3Data) {
    return __awaiter(this, void 0, void 0, function () {
        var audioContext, inputBuffer, audioBuffer, numberOfChannels, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    audioContext = new AudioContext();
                    inputBuffer = mp3Data.buffer.slice(mp3Data.byteOffset, mp3Data.byteOffset + mp3Data.byteLength);
                    return [4 /*yield*/, audioContext.decodeAudioData(inputBuffer)];
                case 1:
                    audioBuffer = _a.sent();
                    numberOfChannels = Math.min(audioBuffer.numberOfChannels, 2);
                    result = {
                        data: createPcmData(audioBuffer, numberOfChannels),
                        rate: audioBuffer.sampleRate,
                        channels: numberOfChannels > 1 ? ej2_pdf_1.PdfSoundChannels.Stereo : ej2_pdf_1.PdfSoundChannels.Mono,
                        bits: 16,
                        encoding: ej2_pdf_1.PdfSoundEncoding.Signed,
                        fileName: 'Sound.raw'
                    };
                    return [4 /*yield*/, audioContext.close()];
                case 2:
                    _a.sent();
                    return [2 /*return*/, result];
            }
        });
    });
}
// Converts an audio buffer into interleaved 16-bit big-endian PCM bytes.
function createPcmData(audioBuffer, numberOfChannels) {
    var sampleCount = audioBuffer.length;
    var output = new ArrayBuffer(sampleCount * numberOfChannels * 2);
    var view = new DataView(output);
    var channels = [];
    for (var channelIndex = 0; channelIndex < numberOfChannels; channelIndex++) {
        channels.push(audioBuffer.getChannelData(channelIndex));
    }
    var offset = 0;
    for (var sampleIndex = 0; sampleIndex < sampleCount; sampleIndex++) {
        for (var channelIndex = 0; channelIndex < numberOfChannels; channelIndex++) {
            var sample = Math.max(-1, Math.min(1, channels[channelIndex][sampleIndex]));
            var pcmValue = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
            view.setInt16(offset, pcmValue, false);
            offset += 2;
        }
    }
    return new Uint8Array(output);
}
