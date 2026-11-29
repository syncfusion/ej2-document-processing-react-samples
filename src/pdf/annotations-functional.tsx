/**
 * annotations-functional.tsx
 * Functional React component that demonstrates:
 *   1) Creating a PDF with a wide variety of annotations.
 *   2) Optionally flattening the created annotations into page content.
 *   3) Flattening annotations from an uploaded PDF file.
 */

import * as React from 'react';
import { useCallback, useMemo, useState } from 'react';
import { Button, ButtonComponent } from '@syncfusion/ej2-react-buttons';

import {
    PdfAnnotationBorder,
    PdfAnnotationFlag,
    PdfAnnotationState,
    PdfAnnotationStateModel,
    PdfBorderEffect,
    PdfBorderEffectStyle,
    PdfBrush,
    PdfCircleAnnotation,
    PdfDocument,
    PdfEllipseAnnotation,
    PdfFontFamily,
    PdfFontStyle,
    PdfFreeTextAnnotation,
    PdfInkAnnotation,
    PdfLineAnnotation,
    PdfMeasurementUnit,
    PdfPage,
    PdfPolygonAnnotation,
    PdfPopupAnnotation,
    PdfRectangleAnnotation,
    PdfRedactionAnnotation,
    PdfRotationAngle,
    PdfRubberStampAnnotation,
    PdfStandardFont,
    PdfSquareAnnotation,
    PdfTextAlignment,
    PdfTextMarkupAnnotation,
    PdfTextMarkupAnnotationType,
    Rectangle,
    PdfPageSettings,
    PdfMargins,
    PdfCircleMeasurementType,
    PdfBorderStyle
} from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';

const AnnotationsFunctional: React.FC = () => {

    React.useEffect(() => {
        updateSampleSection();
    }, [])
    // UI state
    const [flattenOnCreate, setFlattenOnCreate] = useState<boolean>(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [note, setNote] = useState<string | null>(null);

    /**
     * Helper to show a note (error/status) to the user.
     */
    const showNote = useCallback((msg: string) => {
        setNote(msg);
    }, []);

    /**
     * Helper to clear the note area.
     */
    const hideNote = useCallback(() => {
        setNote(null);
    }, []);

    /**
     * File input change handler: stores the selected file and enables the flatten button.
     */
    const onFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        hideNote();
        const f = e.target.files?.[0] ?? null;
        setSelectedFile(f);
    }, [hideNote]);

    /**
     * Creates a brand new PDF with many annotation types.
     * If "Flatten annotation" is checked, the annotations are baked into the page content.
     */
    const createAndSavePdf = useCallback(() => {
        hideNote();
        try {
            // Create a new PDF document and add a page
            const pdfDoc = new PdfDocument();
            const pageSettings: PdfPageSettings = new PdfPageSettings({ margins: new PdfMargins(0) });
            const page: PdfPage = pdfDoc.addPage(pageSettings);
            const font = new PdfStandardFont(PdfFontFamily.helvetica, 10);
            const brush = new PdfBrush({ r: 0, g: 0, b: 0 });

            // Title + intro paragraph
            page.graphics.drawString(
                'Annotation with Comments and Reviews',
                font,
                { x: 30, y: 10, width: 200, height: 30 },
                brush as any
            );

            const text =
                'Adventure Works Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is located in Washington with 290 employees, several regional sales teams are located throughout their market base.';
            page.graphics.drawString(
                text,
                font,
                { x: 30, y: 40, width: page.graphics.clientSize.width - 60, height: 60 },
                brush as any
            );

            // Text markup annotation (highlight) with comments + review history
            const textMarkupAnnot: PdfTextMarkupAnnotation = new PdfTextMarkupAnnotation(
                'Highlight',
                { x: 147, y: 63.5, width: 258, height: 10 },
                {
                    author: 'Annotation',
                    opacity: 1,
                    subject: 'Comments and Reviews',
                    textMarkupType: PdfTextMarkupAnnotationType.highlight,
                    textMarkUpColor: { r: 255, g: 255, b: 0 },
                    innerColor: { r: 255, g: 0, b: 0 }
                }
            );
            textMarkupAnnot.modifiedDate = new Date(2015, 1, 18);
            textMarkupAnnot.color = { r: 255, g: 255, b: 0 };
            textMarkupAnnot.flags = PdfAnnotationFlag.print;

            const userQuery: PdfPopupAnnotation = new PdfPopupAnnotation({ author: 'John' });
            userQuery.text = 'Can you please change South Asian to Asian?';
            userQuery.modifiedDate = new Date(2015, 1, 18);
            textMarkupAnnot.comments.add(userQuery);

            const userAnswer: PdfPopupAnnotation = new PdfPopupAnnotation({ author: 'Smith' });
            userAnswer.text = 'South Asian has changed as Asian';
            userAnswer.modifiedDate = new Date(2015, 1, 18);
            textMarkupAnnot.comments.add(userAnswer);

            // Review state history on the reply
            const userAnswerReview: PdfPopupAnnotation = new PdfPopupAnnotation({
                author: 'Smith',
                state: PdfAnnotationState.completed,
                stateModel: PdfAnnotationStateModel.review
            });
            userAnswerReview.modifiedDate = new Date(2015, 1, 18);
            userAnswer.reviewHistory.add(userAnswerReview);

            const userAnswerReviewJohn: PdfPopupAnnotation = new PdfPopupAnnotation({
                author: 'John',
                state: PdfAnnotationState.accepted,
                stateModel: PdfAnnotationStateModel.review
            });
            userAnswerReviewJohn.modifiedDate = new Date(2015, 1, 18);
            userAnswer.reviewHistory.add(userAnswerReviewJohn);

            page.annotations.add(textMarkupAnnot);

            // Circle annotation
            const bounds: Rectangle = { x: 350, y: 170, width: 80, height: 80 };
            const circleannotation: PdfCircleAnnotation = new PdfCircleAnnotation(bounds, {
                innerColor: { r: 255, g: 255, b: 0 },
                color: { r: 255, g: 0, b: 0 },
                author: 'Syncfusion',
                subject: 'CircleAnnotation'
            });
            circleannotation.modifiedDate = new Date(2015, 1, 18);
            circleannotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(circleannotation);
            page.graphics.drawString('Circle Annotation', font, { x: 350, y: 130, width: 250, height: 30 }, brush as any);

            // Ellipse annotation
            const ellipseannotation: PdfEllipseAnnotation = new PdfEllipseAnnotation(
                { x: 30, y: 150, width: 50, height: 100 },
                {
                    text: 'Ellipse Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 255, g: 255, b: 0 }
                }
            );
            page.graphics.drawString('Ellipse Annotation', font, { x: 30, y: 130, width: 250, height: 30 }, brush as any);
            ellipseannotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(ellipseannotation);

            // Square annotation
            const squareannotation: PdfSquareAnnotation = new PdfSquareAnnotation(
                { x: 30, y: 300, width: 80, height: 80 },
                {
                    text: 'Square Annotation',
                    innerColor: { r: 255, g: 0, b: 0 },
                    color: { r: 255, g: 255, b: 0 }
                }
            );
            page.graphics.drawString('Square Annotation', font, { x: 30, y: 280, width: 250, height: 30 }, brush as any);
            squareannotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(squareannotation);

            // Rectangle annotation
            const rectannot = { x: 350, y: 320, width: 100, height: 50 };
            const rectangleannotation: PdfRectangleAnnotation = new PdfRectangleAnnotation(rectannot, {
                text: 'Rectangle Annotation',
                innerColor: { r: 255, g: 0, b: 0 },
                color: { r: 255, g: 255, b: 0 }
            });
            page.graphics.drawString('Rectangle Annotation', font, { x: 350, y: 280, width: 100, height: 30 }, brush as any);
            rectangleannotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(rectangleannotation);

            // Line annotation
            const lineAnnotation: PdfLineAnnotation = new PdfLineAnnotation(
                { x: 400, y: 350 },
                { x: 550, y: 350 },
                {
                    text: 'Line Annotation is the one of the annotation type...',
                    author: 'Syncfusion',
                    subject: 'LineAnnotation'
                }
            );
            lineAnnotation.modifiedDate = new Date(2015, 1, 18);
            lineAnnotation.text = 'PdfLineAnnotation';
            lineAnnotation.color = { r: 255, g: 0, b: 0 };
            lineAnnotation.setAppearance(true);
            page.graphics.drawString('Line Annotation', font, { x: 400, y: 420, width: 100, height: 50 }, brush as any);
            lineAnnotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(lineAnnotation);

            // Polygon annotation
            const polygonannotation: PdfPolygonAnnotation = new PdfPolygonAnnotation(
                [
                    { x: 50, y: 298 }, { x: 100, y: 325 }, { x: 200, y: 355 }, { x: 300, y: 230 }, { x: 180, y: 230 }
                ],
                {
                    text: 'Polygon Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 255, g: 182, b: 193 }
                }
            );
            polygonannotation.bounds = { x: 30, y: 210, width: 300, height: 200 };
            polygonannotation.setAppearance(true);
            page.graphics.drawString('Polygon Annotation', font, { x: 50, y: 420, width: 100, height: 30 }, brush as any);
            polygonannotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(polygonannotation);

            // Free Text with callouts
            const freeText: PdfFreeTextAnnotation = new PdfFreeTextAnnotation(
                { x: 405, y: 645, width: 80, height: 30 },
                {
                    textMarkUpColor: { r: 0, g: 128, b: 0 },
                    font: new PdfStandardFont(PdfFontFamily.helvetica, 7),
                    text: 'Free Text with Callouts',
                    borderColor: { r: 0, g: 0, b: 255 },
                    border: new PdfAnnotationBorder({ width: 0.5 }),
                    calloutLines: [{ x: 365, y: 700 }, { x: 379, y: 654 }, { x: 405, y: 654 }]
                }
            );
            freeText.color = { r: 255, g: 255, b: 0 };
            freeText.border = new PdfAnnotationBorder({ width: 0.5 });
            freeText.flags = PdfAnnotationFlag.print;
            freeText.setAppearance(true);
            page.graphics.drawString('FreeText Annotation', font, { x: 400, y: 610, width: 100, height: 30 }, brush as any);
            page.annotations.add(freeText);

            // Ink annotation (scribble)
            const linePoints = [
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

            const inkAnnotation: PdfInkAnnotation = new PdfInkAnnotation(
                { x: 30, y: 580, width: 300, height: 400 },
                linePoints as any
            );
            inkAnnotation.color = { r: 255, g: 0, b: 0 };
            page.graphics.drawString('Ink Annotation', font, { x: 30, y: 610, width: 100, height: 30 }, brush as any);
            inkAnnotation.flags = PdfAnnotationFlag.print;
            page.annotations.add(inkAnnotation);

            // --- Second page with more annotation types ---
            const secondPage = pdfDoc.addPage(pageSettings);
            const string1 = 'This is TextMarkup annotation!!!';
            secondPage.graphics.drawString(string1, font, { x: 30, y: 70, width: 250, height: 30 }, brush as any);
            const textannot: PdfTextMarkupAnnotation = new PdfTextMarkupAnnotation(
                'Strikeout',
                { x: 30, y: 70, width: 140, height: 11 },
                {
                    author: 'Annotation',
                    opacity: 1,
                    subject: 'pdftextmarkupannotation',
                    textMarkUpColor: { r: 255, g: 255, b: 0 },
                    textMarkupType: PdfTextMarkupAnnotationType.strikeOut,
                    innerColor: { r: 255, g: 0, b: 0 }
                }
            );
            textannot.modifiedDate = new Date(2015, 1, 18);
            textannot.color = { r: 255, g: 255, b: 0 };
            secondPage.graphics.drawString('TextMarkup Annotation', font, { x: 30, y: 40, width: 250, height: 30 }, brush as any);
            textannot.flags = PdfAnnotationFlag.print;
            secondPage.annotations.add(textannot);

            // Popup annotation
            const popupRect: Rectangle = { x: 430, y: 70, width: 30, height: 30 };
            const popupAnnotation = new PdfPopupAnnotation({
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
            secondPage.graphics.drawString('Popup Annotation', font, { x: 400, y: 40, width: 100, height: 30 }, brush as any);
            popupAnnotation.flags = PdfAnnotationFlag.print;
            secondPage.annotations.add(popupAnnotation);

            // Line measurement annotation (inches)
            const border: PdfAnnotationBorder = new PdfAnnotationBorder({ width: 2 });
            const lineMeasureAnnot: PdfLineAnnotation = new PdfLineAnnotation(
                { x: 400, y: 630 },
                { x: 550, y: 630 },
                {
                    author: 'Syncfusion',
                    subject: 'LineAnnotation',
                    measurementUnit: PdfMeasurementUnit.inch,
                    color: { r: 255, g: 0, b: 0 },
                    border: border
                }
            );
            lineMeasureAnnot.modifiedDate = new Date(2015, 1, 18);
            lineMeasureAnnot.measure = true;
            lineMeasureAnnot.setAppearance(true);
            secondPage.graphics.drawString(
                'Line Measurement Annotation',
                font,
                { x: 370, y: 130, width: 250, height: 50 },
                brush as any
            );
            lineMeasureAnnot.flags = PdfAnnotationFlag.print;
            secondPage.annotations.add(lineMeasureAnnot);

            // Rotated free text (90 degrees) with callouts
            // Rotated free text annotation
            const rotatedFreeTextAnnotation: PdfFreeTextAnnotation = new PdfFreeTextAnnotation(
                { x: 80, y: 160, width: 100, height: 50 },
                {
                    textMarkUpColor: { r: 0, g: 128, b: 0 },
                    font: new PdfStandardFont(PdfFontFamily.helvetica, 7),
                    text: 'Free Text with Callouts',
                    borderColor: { r: 0, g: 0, b: 255 },
                    border: new PdfAnnotationBorder({ width: 0.5 }),
                    calloutLines: [{ x: 45, y: 225 }, { x: 60, y: 180 }, { x: 80, y: 180 }]
                }
            );
            rotatedFreeTextAnnotation.flags = PdfAnnotationFlag.print;
            rotatedFreeTextAnnotation.rotationAngle = PdfRotationAngle.angle90;
            rotatedFreeTextAnnotation.color = { r: 255, g: 255, b: 0 };
            rotatedFreeTextAnnotation.setAppearance(true);
            secondPage.graphics.drawString(
                'Rotated FreeText Annotation',
                font,
                { x: 40, y: 130, width: 150, height: 30 },
                brush as any
            );
            secondPage.annotations.add(rotatedFreeTextAnnotation);

            // Cloud-style rectangle annotation
            const rectangleCloudAnnotation: PdfRectangleAnnotation = new PdfRectangleAnnotation(
                { x: 40, y: 430, width: 100, height: 50 },
                {
                    text: 'Rectangle Cloud Annotation',
                    color: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 0, g: 0, b: 255 },
                    border: new PdfAnnotationBorder({ width: 1 })
                }
            );
            let cloudBorderEffect = new PdfBorderEffect();
            cloudBorderEffect.intensity = 2;
            cloudBorderEffect.style = PdfBorderEffectStyle.cloudy;
            rectangleCloudAnnotation.borderEffect = cloudBorderEffect;
            rectangleCloudAnnotation.border.width = 1;
            rectangleCloudAnnotation.setAppearance(true);
            secondPage.graphics.drawString(
                'Rectangle Cloud Annotation',
                font,
                { x: 40, y: 390, width: 300, height: 50 },
                brush as any
            );
            rectangleCloudAnnotation.flags = PdfAnnotationFlag.print;
            secondPage.annotations.add(rectangleCloudAnnotation);

            // Create a new circle annotation with circle bounds (NEW ANNOTATION 1)
            let circleCloudyAnnotation: PdfCircleAnnotation = new PdfCircleAnnotation({ x: 50, y: 620, width: 120, height: 120 }, {
                text: 'Diameter',
                author: 'Syncfusion',
                color: { r: 255, g: 0, b: 0 },
                innerColor: { r: 0, g: 0, b: 255 },
                opacity: 0.9,
                border: new PdfAnnotationBorder({ width: 2, hRadius: 0, vRadius: 0 })
            });
            circleCloudyAnnotation.borderEffect.style = PdfBorderEffectStyle.cloudy;
            circleCloudyAnnotation.borderEffect.intensity = 1;
            secondPage.graphics.drawString('Circle Cloud Annotation', font, { x: 50, y: 580, width: 200, height: 30 }, brush as any);
            secondPage.annotations.add(circleCloudyAnnotation);

            // Rubber stamp
            const rubberStampAnnotation: PdfRubberStampAnnotation = new PdfRubberStampAnnotation(
                { x: 355, y: 310, width: 150, height: 50 },
                {
                    text: 'Rubber Stamp Annotation',
                    author: 'Syncfusion',
                    color: { r: 255, g: 0, b: 0 }
                }
            );
            rubberStampAnnotation.modifiedDate = new Date(2015, 1, 18);
            rubberStampAnnotation.flags = PdfAnnotationFlag.print;
            secondPage.graphics.drawString(
                'Rubber Stamp Annotation',
                font,
                { x: 350, y: 260, width: 200, height: 30 },
                brush as any
            );
            secondPage.annotations.add(rubberStampAnnotation);

            // Polygon cloud annotation
            const cloudPolyPoints = [{ x: 436, y: 294 }, { x: 491, y: 364 }, { x: 461, y: 414 }, { x: 411, y: 384 }, { x: 391, y: 334 }, { x: 431, y: 304 }, { x: 436, y: 294 }];
            const polygonCloudAnnotation = new PdfPolygonAnnotation(cloudPolyPoints, {
                text: 'Polygon Cloud Annotation',
                color: { r: 255, g: 0, b: 0 },
                innerColor: { r: 0, g: 0, b: 255 },
                border: new PdfAnnotationBorder({ width: 1 })
            });
            polygonCloudAnnotation.flags = PdfAnnotationFlag.print;
            let polygonCloudBorderEffect = new PdfBorderEffect();
            polygonCloudBorderEffect.intensity = 2;
            polygonCloudBorderEffect.style = PdfBorderEffectStyle.cloudy;
            polygonCloudAnnotation.borderEffect = polygonCloudBorderEffect;
            polygonCloudAnnotation.setAppearance(true);
            secondPage.graphics.drawString(
                'Polygon Cloud Annotation',
                font,
                { x: 350, y: 390, width: 150, height: 30 },
                brush as any
            );
            secondPage.annotations.add(polygonCloudAnnotation);

            // Create new free text annotation with callout (NEW ANNOTATION 2)
            let freeTextAnnotation: PdfFreeTextAnnotation = new PdfFreeTextAnnotation({ x: 320, y: 630, width: 180, height: 80 },
                {
                    font: new PdfStandardFont(PdfFontFamily.helvetica, 10),
                    textMarkUpColor: { r: 40, g: 40, b: 40 },
                    borderColor: { r: 255, g: 0, b: 0 },
                    opacity: 1,
                    border: new PdfAnnotationBorder({ width: 1 })
                });
            freeTextAnnotation.color = { r: 0, g: 0, b: 255 };
            freeTextAnnotation.flags = PdfAnnotationFlag.print;
            freeTextAnnotation.borderEffect.style = PdfBorderEffectStyle.cloudy;
            freeTextAnnotation.borderEffect.intensity = 1;
            freeTextAnnotation.setAppearance(true);
            secondPage.graphics.drawString('Free Text Callout Annotation', font, { x: 350, y: 580, width: 200, height: 30 }, brush as any);
            secondPage.annotations.add(freeTextAnnotation);

            // Redaction annotation with updated position
            const redactionAnnotation = new PdfRedactionAnnotation(
                { x: 30, y: 300, width: 100, height: 50 },
                {
                    borderColor: { r: 255, g: 0, b: 0 },
                    innerColor: { r: 255, g: 165, b: 0 },
                    textColor: { r: 0, g: 128, b: 0 },
                    text: 'Redaction Annotation',
                    font: new PdfStandardFont(PdfFontFamily.helvetica, 13),
                    overlayText: 'REDACTED',
                    repeatText: true,
                    textAlignment: PdfTextAlignment.left
                }
            );
            redactionAnnotation.setAppearance(true);
            secondPage.graphics.drawString(
                'Redaction Annotation',
                font,
                { x: 40, y: 260, width: 100, height: 50 },
                brush as any
            );
            redactionAnnotation.flags = PdfAnnotationFlag.print;
            secondPage.annotations.add(redactionAnnotation);

            // --- Save / Flatten logic ---
            if (flattenOnCreate) {
                // First save to get appearance streams, then reload and save flattened.
                pdfDoc.flatten = true;
                const data = pdfDoc.save();
                const loadedDocument = new PdfDocument(data);
                loadedDocument.flatten = true;
                loadedDocument.save('AnnotationFlatten.pdf');
                loadedDocument.destroy();
            } else {
                pdfDoc.save('Annotation.pdf'); // keep live annotations
                pdfDoc.destroy();
            }
        } catch (err: any) {
            showNote(err?.message || 'Error while creating annotations PDF.');
        }
    }, [flattenOnCreate, hideNote, showNote]);

    /**
     * Flattens annotations from the PDF selected in the file input.
     * Produces a download named 'AnnotationFlatten.pdf'.
     */
    const flattenUploadedPdf = useCallback(async () => {
        hideNote();
        try {
            if (!selectedFile) {
                showNote('Please select a PDF file to flatten.');
                return;
            }
            const buf = await selectedFile.arrayBuffer();
            const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
            const pdfDoc = new PdfDocument(bytes);
            pdfDoc.flatten = true;
            pdfDoc.save('AnnotationFlatten.pdf');
            pdfDoc.destroy();
        } catch (err: any) {
            showNote(err?.message || 'Error while flattening PDF.');
        }
    }, [hideNote, selectedFile, showNote]);

    // Derived UI state
    const flattenDisabled = useMemo(() => !selectedFile, [selectedFile]);

    return (
        <div>
            {/* Inline styles for the file input helper classes */}
            <style>
                {`
          .row { display: flex; align-items: center; margin: 10px 0; }
          .control-section .file-input {
            position: absolute;
            width: 1px; height: 1px; padding: 0; margin: -1px;
            overflow: hidden; clip: rect(0,0,0,0); border: 0;
          }
          .file-name { color: #6b7280; margin-left: 10px; width: 200px !important }
          .note-message {
            color: #b00020; font-weight: 600; margin: 8px 0;
          }
          .tablediv { font-size: 14px; }
          .e-btn.file-btn { margin-left: 0; }
          .control-section label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
          }
        `}
            </style>

            {/* Optional note / alert region */}
            {note && (
                <div id="noteMessage" className="note-message" role="alert" aria-live="assertive">
                    {note}
                </div>
            )}

            <div className="control-section">
                <div style={{ fontSize: 14 }}>
                    Click the button to view a PDF document generated by Essential PDF. Please note
                    that Adobe Reader or its equivalent is required to view the resultant document.
                </div>

                {/* --- Annotation Creation --- */}
                <div className="tablediv" style={{ fontSize: 14 }}>
                    <div className="rowdiv">
                        <div className="celldiv">
                            <table width="100%">
                                <tbody>
                                    <tr>
                                        <td align="left">
                                            <br />
                                            <span id="label8"><strong>Annotation Creation:</strong></span>
                                            <div style={{ border: '1px solid #D7D7D7', lineHeight: '11px', padding: 10 }}>
                                                <table cellSpacing={0} cellPadding={0} border={0}>
                                                    <tbody>
                                                        <tr>
                                                            <td style={{ display: 'flex', alignItems: 'center' }}>
                                                                {/* Flatten annotation checkbox */}
                                                                <input
                                                                    id="checkboxFlatten"
                                                                    type="checkbox"
                                                                    name="checkboxFlatten"
                                                                    value="Flatten"
                                                                    checked={flattenOnCreate}
                                                                    onChange={(e) => setFlattenOnCreate(e.target.checked)}
                                                                    aria-label="Flatten annotation when saving"
                                                                />
                                                                <label
                                                                    htmlFor="checkboxFlatten"
                                                                    style={{ marginLeft: 5, marginBottom: -1 }}
                                                                >
                                                                    Flatten annotation
                                                                </label>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td align="left">
                                                                <br />
                                                                {/* Create annotations */}
                                                                <ButtonComponent
                                                                    id="submit"
                                                                    cssClass="e-btn"
                                                                    content="Create Annotations"
                                                                    style={{ width: 150 }}
                                                                    onClick={createAndSavePdf}
                                                                />
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <br />

                {/* --- Annotation Flatten --- */}
                <div className="rowdiv">
                    <div className="celldiv">
                        <table width="100%">
                            <tbody>
                                <tr>
                                    <td align="left">
                                        <br />
                                        <span id="label8"><strong>Annotation Flatten:</strong></span>
                                        <div style={{ border: '1px solid #D7D7D7', lineHeight: '23px', padding: 10 }}>
                                            <table cellSpacing={0} cellPadding={0} border={0}>
                                                <tbody>
                                                    <tr>
                                                        <td>
                                                            <div className="row" style={{ fontSize: 14 }}>
                                                                {/* Hidden file input + styled label */}
                                                                <input
                                                                    className="file-input"
                                                                    id="file"
                                                                    type="file"
                                                                    name="file"
                                                                    accept="application/pdf"
                                                                    onChange={onFileChange}
                                                                    aria-label="Choose PDF file to flatten"
                                                                />
                                                                {/* NOTE: original sample had label for="ile" (typo). We correct to "file" here. */}
                                                                <label htmlFor="file" className="e-btn file-btn">
                                                                    Choose File
                                                                </label>
                                                                <span className="file-name">
                                                                    {selectedFile ? selectedFile.name : 'No file chosen'}
                                                                </span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <td align="left">
                                                            {/* Keep original id "flatternButton" for compatibility with the source snippet */}
                                                            <ButtonComponent
                                                                id="flatternButton"
                                                                cssClass="e-btn"
                                                                content="Flatten Annotations"
                                                                style={{ width: 150, textTransform: 'capitalize' }}
                                                                disabled={flattenDisabled}
                                                                aria-disabled={flattenDisabled}
                                                                onClick={flattenUploadedPdf}
                                                            />
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <br />
            </div>

            <div id="action-description">
                <p>
                    This sample demonstrates the creation of different types of annotations such as ink, free text, pop up, text
                    markup, calibrate annotation, and more.
                </p>
            </div>
            <div id="description">
                <p>This sample demonstrates the annotation features of the Syncfusion JavaScript PDF Library.
                    It showcases creating and flattening various annotation types — including text markup annotations
                    (highlight, strikethrough), shape annotations (line, rectangle, circle, ellipse, polygon, square),
                    free text, ink, popup, and measurement annotations — programmatically on PDF documents for review, feedback, and
                    collaboration. The
                    sample also demonstrates how to flatten these annotations into the document for final distribution, ensuring
                    they
                    become permanent and cannot be edited or removed by users.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Text markup annotations</strong> - Create highlight, underline, strikethrough, and squiggly annotations programmatically to mark specific text ranges on documents.</li>
                    <li><strong>Shape annotations</strong> - Draw line, arrow, rectangle, circle, ellipse, polygon, and square annotations to visually mark regions of interest.</li>
                    <li><strong>Free text annotations</strong> - Add customizable text annotations with user-defined text, fonts, colors, and styling for document markup.</li>
                    <li><strong>Measurement annotations</strong> - Create distance, perimeter, area, radius, and volume measurement annotations for dimensional analysis.</li>
                    <li><strong>Stamp annotations</strong> - Apply dynamic stamps, sign here stamps, standard business stamps, and custom image stamps to documents.</li>
                    <li><strong>Ink and signature annotations</strong> - Add freehand ink drawing paths and handwritten signature annotations for review and feedback.</li>
                    <li><strong>Popup and comment annotations</strong> - Create popup comments and notes with customizable appearance and author information.</li>
                    <li><strong>Text stamp annotations</strong> - Create customizable text stamps with user-defined text, styling, colors, and optional username, date, and time details.</li>
                    <li><strong>Link annotations</strong> - Create link annotations to navigate to web URLs or specific PDF pages with customizable visual properties.</li>
                    <li><strong>Annotation flattening</strong> - Convert all annotations into the document content making them permanent and preventing further editing.</li>
                    <li><strong>Annotation import/export</strong> - Import and export annotations from existing PDF documents for data management and reuse.</li>
                    <li><strong>Annotation properties management</strong> - Programmatically modify annotation appearance, position, size, colors, and other properties.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations">Annotation</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#flattening-annotations">Flatten
                        Annotations</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#importing-annotations">Importing
                        Annotations</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/annotations#exporting-annotations">Exporting
                        Annotations</a></li>
                </ul>

                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                        PDF Library API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                        Library Overview</a></li>
                </ul>
            </div>
        </div>
    );
};

export default AnnotationsFunctional;
``