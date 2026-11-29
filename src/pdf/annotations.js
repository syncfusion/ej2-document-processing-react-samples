"use strict";
/**
 * annotations.tsx
 * Class-based React component (SampleBase-style) that demonstrates:
 *   1) Creating a PDF with various annotations.
 *   2) Optional flattening at creation.
 *   3) Flattening annotations from an uploaded PDF.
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
exports.Annotations = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var Annotations = /** @class */ (function (_super) {
    __extends(Annotations, _super);
    function Annotations(props) {
        var _this = _super.call(this, props) || this;
        _this.showNote = function (msg) { return _this.setState({ note: msg }); };
        _this.hideNote = function () { return _this.setState({ note: null }); };
        /**
         * Handles file input changes and stores the selected file in state.
         */
        _this.onFileChange = function (e) {
            var _a, _b;
            _this.hideNote();
            var f = (_b = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
            _this.setState({ selectedFile: f });
        };
        /**
         * Create and save a PDF with annotations.
         * If "Flatten annotation" is selected, annotations are merged into content.
         */
        _this.createAndSavePdf = function () {
            _this.hideNote();
            try {
                var pdfDoc = new ej2_pdf_1.PdfDocument();
                var pageSettings = new ej2_pdf_1.PdfPageSettings({ margins: new ej2_pdf_1.PdfMargins(0) });
                var page = pdfDoc.addPage(pageSettings);
                var font = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10);
                var brush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
                // Title + intro
                page.graphics.drawString('Annotation with Comments and Reviews', font, { x: 30, y: 10, width: 200, height: 30 }, brush);
                var text = 'Adventure Works Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.';
                page.graphics.drawString(text, font, { x: 30, y: 40, width: page.graphics.clientSize.width - 60, height: 60 }, brush);
                // Highlight with comments and reviews
                var textMarkupAnnot = new ej2_pdf_1.PdfTextMarkupAnnotation('Highlight', { x: 147, y: 63.5, width: 258, height: 10 }, {
                    author: 'Annotation',
                    opacity: 1,
                    subject: 'Comments and Reviews',
                    textMarkupType: ej2_pdf_1.PdfTextMarkupAnnotationType.highlight,
                    textMarkUpColor: { r: 255, g: 255, b: 0 },
                    innerColor: { r: 255, g: 0, b: 0 }
                });
                textMarkupAnnot.modifiedDate = new Date(2015, 1, 18);
                textMarkupAnnot.color = { r: 255, g: 255, b: 0 };
                textMarkupAnnot.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                var userQuery = new ej2_pdf_1.PdfPopupAnnotation({ author: 'John' });
                userQuery.text = 'Can you please change South Asian to Asian?';
                userQuery.modifiedDate = new Date(2015, 1, 18);
                textMarkupAnnot.comments.add(userQuery);
                var userAnswer = new ej2_pdf_1.PdfPopupAnnotation({ author: 'Smith' });
                userAnswer.text = 'South Asian has changed as Asian';
                userAnswer.modifiedDate = new Date(2015, 1, 18);
                textMarkupAnnot.comments.add(userAnswer);
                var userAnswerReview = new ej2_pdf_1.PdfPopupAnnotation({
                    author: 'Smith',
                    state: ej2_pdf_1.PdfAnnotationState.completed,
                    stateModel: ej2_pdf_1.PdfAnnotationStateModel.review
                });
                userAnswerReview.modifiedDate = new Date(2015, 1, 18);
                userAnswer.reviewHistory.add(userAnswerReview);
                var userAnswerReviewJohn = new ej2_pdf_1.PdfPopupAnnotation({
                    author: 'John',
                    state: ej2_pdf_1.PdfAnnotationState.accepted,
                    stateModel: ej2_pdf_1.PdfAnnotationStateModel.review
                });
                userAnswerReviewJohn.modifiedDate = new Date(2015, 1, 18);
                userAnswer.reviewHistory.add(userAnswerReviewJohn);
                page.annotations.add(textMarkupAnnot);
                // Circle
                var bounds = { x: 350, y: 170, width: 80, height: 80 };
                var circleannotation = new ej2_pdf_1.PdfCircleAnnotation(bounds, {
                    innerColor: { r: 255, g: 255, b: 0 },
                    color: { r: 255, g: 0, b: 0 },
                    author: 'Syncfusion',
                    subject: 'CircleAnnotation'
                });
                circleannotation.modifiedDate = new Date(2015, 1, 18);
                circleannotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(circleannotation);
                page.graphics.drawString('Circle Annotation', font, { x: 350, y: 130, width: 250, height: 30 }, brush);
                // Ellipse
                var ellipseannotation = new ej2_pdf_1.PdfEllipseAnnotation({ x: 30, y: 150, width: 50, height: 100 }, {
                    text: 'Ellipse Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 255, g: 255, b: 0 }
                });
                page.graphics.drawString('Ellipse Annotation', font, { x: 30, y: 130, width: 250, height: 30 }, brush);
                ellipseannotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(ellipseannotation);
                // Square
                var squareannotation = new ej2_pdf_1.PdfSquareAnnotation({ x: 30, y: 300, width: 80, height: 80 }, {
                    text: 'Square Annotation',
                    innerColor: { r: 255, g: 0, b: 0 },
                    color: { r: 255, g: 255, b: 0 }
                });
                page.graphics.drawString('Square Annotation', font, { x: 30, y: 280, width: 250, height: 30 }, brush);
                squareannotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(squareannotation);
                // Rectangle
                var rectannot = { x: 350, y: 320, width: 100, height: 50 };
                var rectangleannotation = new ej2_pdf_1.PdfRectangleAnnotation(rectannot, {
                    text: 'Rectangle Annotation',
                    innerColor: { r: 255, g: 0, b: 0 },
                    color: { r: 255, g: 255, b: 0 }
                });
                page.graphics.drawString('Rectangle Annotation', font, { x: 350, y: 280, width: 100, height: 30 }, brush);
                rectangleannotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(rectangleannotation);
                // Line
                var lineAnnotation = new ej2_pdf_1.PdfLineAnnotation({ x: 400, y: 350 }, { x: 550, y: 350 }, {
                    text: 'Line Annotation is the one of the annotation type...',
                    author: 'Syncfusion',
                    subject: 'LineAnnotation'
                });
                lineAnnotation.modifiedDate = new Date(2015, 1, 18);
                lineAnnotation.text = 'PdfLineAnnotation';
                lineAnnotation.color = { r: 255, g: 0, b: 0 };
                lineAnnotation.setAppearance(true);
                page.graphics.drawString('Line Annotation', font, { x: 400, y: 420, width: 100, height: 50 }, brush);
                lineAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(lineAnnotation);
                // Polygon
                var polygonannotation = new ej2_pdf_1.PdfPolygonAnnotation([
                    { x: 50, y: 298 }, { x: 100, y: 325 }, { x: 200, y: 355 }, { x: 300, y: 230 }, { x: 180, y: 230 }
                ], {
                    text: 'Polygon Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 255, g: 182, b: 193 }
                });
                polygonannotation.bounds = { x: 30, y: 210, width: 300, height: 200 };
                polygonannotation.setAppearance(true);
                page.graphics.drawString('Polygon Annotation', font, { x: 50, y: 420, width: 100, height: 30 }, brush);
                polygonannotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(polygonannotation);
                // Free text (callouts)
                var freeText = new ej2_pdf_1.PdfFreeTextAnnotation({ x: 405, y: 645, width: 80, height: 30 }, {
                    textMarkUpColor: { r: 0, g: 128, b: 0 },
                    font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 7),
                    text: 'Free Text with Callouts',
                    borderColor: { r: 0, g: 0, b: 255 },
                    border: new ej2_pdf_1.PdfAnnotationBorder({ width: 0.5 }),
                    calloutLines: [{ x: 365, y: 700 }, { x: 379, y: 654 }, { x: 405, y: 654 }]
                });
                freeText.color = { r: 255, g: 255, b: 0 };
                freeText.border = new ej2_pdf_1.PdfAnnotationBorder({ width: 0.5 });
                freeText.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                freeText.setAppearance(true);
                page.graphics.drawString('FreeText Annotation', font, { x: 400, y: 610, width: 100, height: 30 }, brush);
                page.annotations.add(freeText);
                // Ink
                var linePoints = [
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
                var inkAnnotation = new ej2_pdf_1.PdfInkAnnotation({ x: 30, y: 580, width: 300, height: 400 }, linePoints);
                inkAnnotation.color = { r: 255, g: 0, b: 0 };
                page.graphics.drawString('Ink Annotation', font, { x: 30, y: 610, width: 100, height: 30 }, brush);
                inkAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                page.annotations.add(inkAnnotation);
                // --- Second page ---
                var secondPage = pdfDoc.addPage(pageSettings);
                var string1 = 'This is TextMarkup annotation!!!';
                secondPage.graphics.drawString(string1, font, { x: 30, y: 70, width: 250, height: 30 }, brush);
                var textannot = new ej2_pdf_1.PdfTextMarkupAnnotation('Strikeout', { x: 30, y: 70, width: 140, height: 11 }, {
                    author: 'Annotation',
                    opacity: 1,
                    subject: 'pdftextmarkupannotation',
                    textMarkUpColor: { r: 255, g: 255, b: 0 },
                    textMarkupType: ej2_pdf_1.PdfTextMarkupAnnotationType.strikeOut,
                    innerColor: { r: 255, g: 0, b: 0 }
                });
                textannot.modifiedDate = new Date(2015, 1, 18);
                textannot.color = { r: 255, g: 255, b: 0 };
                secondPage.graphics.drawString('TextMarkup Annotation', font, { x: 30, y: 40, width: 250, height: 30 }, brush);
                textannot.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                secondPage.annotations.add(textannot);
                // Popup
                var popupRect = { x: 430, y: 70, width: 30, height: 30 };
                var popupAnnotation = new ej2_pdf_1.PdfPopupAnnotation({
                    color: { r: 0, g: 128, b: 0 },
                    open: true
                });
                popupAnnotation.border.width = 4;
                popupAnnotation.border.hRadius = 20;
                popupAnnotation.border.vRadius = 30;
                popupAnnotation.opacity = 1;
                popupAnnotation.text = 'Popup Annotation';
                popupAnnotation.bounds = popupRect;
                popupAnnotation.setAppearance(true);
                secondPage.graphics.drawString('Popup Annotation', font, { x: 400, y: 40, width: 100, height: 30 }, brush);
                popupAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                secondPage.annotations.add(popupAnnotation);
                // Line Measurement
                var border = new ej2_pdf_1.PdfAnnotationBorder({ width: 2 });
                var lineMeasureAnnot = new ej2_pdf_1.PdfLineAnnotation({ x: 400, y: 630 }, { x: 550, y: 630 }, {
                    author: 'Syncfusion',
                    subject: 'LineAnnotation',
                    measurementUnit: ej2_pdf_1.PdfMeasurementUnit.inch,
                    color: { r: 255, g: 0, b: 0 },
                    border: border
                });
                lineMeasureAnnot.modifiedDate = new Date(2015, 1, 18);
                lineMeasureAnnot.measure = true;
                lineMeasureAnnot.setAppearance(true);
                secondPage.graphics.drawString('Line Measurement Annotation', font, { x: 370, y: 130, width: 250, height: 50 }, brush);
                lineMeasureAnnot.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                secondPage.annotations.add(lineMeasureAnnot);
                // Rotated free text annotation
                var rotatedFreeTextAnnotation = new ej2_pdf_1.PdfFreeTextAnnotation({ x: 80, y: 160, width: 100, height: 50 }, {
                    textMarkUpColor: { r: 0, g: 128, b: 0 },
                    font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 7),
                    text: 'Free Text with Callouts',
                    borderColor: { r: 0, g: 0, b: 255 },
                    border: new ej2_pdf_1.PdfAnnotationBorder({ width: 0.5 }),
                    calloutLines: [{ x: 45, y: 225 }, { x: 60, y: 180 }, { x: 80, y: 180 }]
                });
                rotatedFreeTextAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                rotatedFreeTextAnnotation.rotationAngle = ej2_pdf_1.PdfRotationAngle.angle90;
                rotatedFreeTextAnnotation.color = { r: 255, g: 255, b: 0 };
                rotatedFreeTextAnnotation.setAppearance(true);
                secondPage.graphics.drawString('Rotated FreeText Annotation', font, { x: 40, y: 130, width: 150, height: 30 }, brush);
                secondPage.annotations.add(rotatedFreeTextAnnotation);
                // Cloud-style rectangle annotation
                var rectangleCloudAnnotation = new ej2_pdf_1.PdfRectangleAnnotation({ x: 40, y: 430, width: 100, height: 50 }, {
                    text: 'Rectangle Cloud Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 0, g: 0, b: 255 },
                    border: new ej2_pdf_1.PdfAnnotationBorder({ width: 1 })
                });
                var cloudBorderEffect = new ej2_pdf_1.PdfBorderEffect();
                cloudBorderEffect.intensity = 2;
                cloudBorderEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
                rectangleCloudAnnotation.borderEffect = cloudBorderEffect;
                rectangleCloudAnnotation.border.width = 1;
                rectangleCloudAnnotation.setAppearance(true);
                secondPage.graphics.drawString('Rectangle Cloud Annotation', font, { x: 40, y: 390, width: 300, height: 50 }, brush);
                rectangleCloudAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                secondPage.annotations.add(rectangleCloudAnnotation);
                // Create a new circle annotation with circle bounds (NEW ANNOTATION 1)
                var circleCloudyAnnotation = new ej2_pdf_1.PdfCircleAnnotation({ x: 50, y: 620, width: 120, height: 120 }, {
                    text: 'Diameter',
                    author: 'Syncfusion',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 0, g: 0, b: 255 },
                    opacity: 0.9,
                    border: new ej2_pdf_1.PdfAnnotationBorder({ width: 2, hRadius: 0, vRadius: 0 })
                });
                circleCloudyAnnotation.borderEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
                circleCloudyAnnotation.borderEffect.intensity = 1;
                secondPage.graphics.drawString('Circle Cloud Annotation', font, { x: 50, y: 580, width: 200, height: 30 }, brush);
                secondPage.annotations.add(circleCloudyAnnotation);
                // Rubber stamp
                var rubberStampAnnotation = new ej2_pdf_1.PdfRubberStampAnnotation({ x: 355, y: 310, width: 150, height: 50 }, {
                    text: 'Rubber Stamp Annotation',
                    author: 'Syncfusion',
                    color: { r: 255, g: 0, b: 0 }
                });
                rubberStampAnnotation.modifiedDate = new Date(2015, 1, 18);
                rubberStampAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                secondPage.graphics.drawString('Rubber Stamp Annotation', font, { x: 350, y: 260, width: 200, height: 30 }, brush);
                secondPage.annotations.add(rubberStampAnnotation);
                // Polygon cloud annotation
                var cloudPolyPoints = [{ x: 436, y: 294 }, { x: 491, y: 364 }, { x: 461, y: 414 }, { x: 411, y: 384 }, { x: 391, y: 334 }, { x: 431, y: 304 }, { x: 436, y: 294 }];
                var polygonCloudAnnotation = new ej2_pdf_1.PdfPolygonAnnotation(cloudPolyPoints, {
                    text: 'Polygon Cloud Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 0, g: 0, b: 255 },
                    border: new ej2_pdf_1.PdfAnnotationBorder({ width: 1 })
                });
                polygonCloudAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                var polygonCloudBorderEffect = new ej2_pdf_1.PdfBorderEffect();
                polygonCloudBorderEffect.intensity = 2;
                polygonCloudBorderEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
                polygonCloudAnnotation.borderEffect = polygonCloudBorderEffect;
                polygonCloudAnnotation.setAppearance(true);
                secondPage.graphics.drawString('Polygon Cloud Annotation', font, { x: 350, y: 390, width: 150, height: 30 }, brush);
                secondPage.annotations.add(polygonCloudAnnotation);
                // Create new free text annotation with callout (NEW ANNOTATION 2)
                var freeTextAnnotation = new ej2_pdf_1.PdfFreeTextAnnotation({ x: 320, y: 630, width: 180, height: 80 }, {
                    font: new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10),
                    textMarkUpColor: { r: 40, g: 40, b: 40 },
                    borderColor: { r: 255, g: 0, b: 0 },
                    opacity: 1,
                    border: new ej2_pdf_1.PdfAnnotationBorder({ width: 1 })
                });
                freeTextAnnotation.color = { r: 0, g: 0, b: 255 };
                freeTextAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                freeTextAnnotation.borderEffect.style = ej2_pdf_1.PdfBorderEffectStyle.cloudy;
                freeTextAnnotation.borderEffect.intensity = 1;
                freeTextAnnotation.setAppearance(true);
                secondPage.graphics.drawString('Free Text Callout Annotation', font, { x: 350, y: 580, width: 200, height: 30 }, brush);
                secondPage.annotations.add(freeTextAnnotation);
                // Redaction annotation with updated position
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
                secondPage.graphics.drawString('Redaction Annotation', font, { x: 40, y: 260, width: 100, height: 50 }, brush);
                redactionAnnotation.flags = ej2_pdf_1.PdfAnnotationFlag.print;
                secondPage.annotations.add(redactionAnnotation);
                // Save / flatten
                if (_this.state.flattenOnCreate) {
                    pdfDoc.flatten = true;
                    var data = pdfDoc.save();
                    var loadedDocument = new ej2_pdf_1.PdfDocument(data);
                    loadedDocument.flatten = true;
                    loadedDocument.save('AnnotationFlatten.pdf');
                    loadedDocument.destroy();
                }
                else {
                    pdfDoc.save('Annotation.pdf');
                    pdfDoc.destroy();
                }
            }
            catch (err) {
                _this.showNote((err === null || err === void 0 ? void 0 : err.message) || 'Error while creating annotations PDF.');
            }
        };
        /**
         * Flatten annotations from an uploaded PDF.
         */
        _this.flattenUploadedPdf = function () { return __awaiter(_this, void 0, void 0, function () {
            var buf, bytes, pdfDoc, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.hideNote();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        if (!this.state.selectedFile) {
                            this.showNote('Please select a PDF file to flatten.');
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.state.selectedFile.arrayBuffer()];
                    case 2:
                        buf = _a.sent();
                        bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
                        pdfDoc = new ej2_pdf_1.PdfDocument(bytes);
                        pdfDoc.flatten = true;
                        pdfDoc.save('AnnotationFlatten.pdf');
                        pdfDoc.destroy();
                        return [3 /*break*/, 4];
                    case 3:
                        err_1 = _a.sent();
                        this.showNote((err_1 === null || err_1 === void 0 ? void 0 : err_1.message) || 'Error while flattening PDF.');
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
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
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the creation of different types of annotations such as ink, free text, pop up, text markup, calibrate annotation, and more.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the annotation features of the Syncfusion JavaScript PDF Library. It showcases creating and flattening various annotation types \u2014 including text markup annotations (highlight, strikethrough), shape annotations (line, rectangle, circle, ellipse, polygon, square), free text, ink, popup, and measurement annotations \u2014 programmatically on PDF documents for review, feedback, and collaboration. The sample also demonstrates how to flatten these annotations into the document for final distribution, ensuring they become permanent and cannot be edited or removed by users."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text markup annotations"),
                        " - Create highlight, underline, strikethrough, and squiggly annotations programmatically to mark specific text ranges on documents."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Shape annotations"),
                        " - Draw line, arrow, rectangle, circle, ellipse, polygon, and square annotations to visually mark regions of interest."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Free text annotations"),
                        " - Add customizable text annotations with user-defined text, fonts, colors, and styling for document markup."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Measurement annotations"),
                        " - Create distance, perimeter, area, radius, and volume measurement annotations for dimensional analysis."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Stamp annotations"),
                        " - Apply dynamic stamps, sign here stamps, standard business stamps, and custom image stamps to documents."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Ink and signature annotations"),
                        " - Add freehand ink drawing paths and handwritten signature annotations for review and feedback."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Popup and comment annotations"),
                        " - Create popup comments and notes with customizable appearance and author information."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Text stamp annotations"),
                        " - Create customizable text stamps with user-defined text, styling, colors, and optional username, date, and time details."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Link annotations"),
                        " - Create link annotations to navigate to web URLs or specific PDF pages with customizable visual properties."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Annotation flattening"),
                        " - Convert all annotations into the document content making them permanent and preventing further editing."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Annotation import/export"),
                        " - Import and export annotations from existing PDF documents for data management and reuse."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Annotation properties management"),
                        " - Programmatically modify annotation appearance, position, size, colors, and other properties.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations" }, "Annotation")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#flattening-annotations" }, "Flatten Annotations")),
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
exports.default = Annotations;
"";
