import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    Presentation,
    HorizontalAlignmentType,
    SlideLayoutType,
    TextSpacingType
} from '@syncfusion/ej2-pptx';

async function fetchBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });

    if (!response.ok) {
        throw new Error(
            `Failed to load ${url}: ${response.status} ${response.statusText}`
        );
    }

    return new Uint8Array(await response.arrayBuffer());
}

export async function createPresentationWithSlide(): Promise<void> {
    const PT: number = 72;
    const SLIDE_W: number = 960;
    const SLIDE_H: number = 540;
    const IMAGE_URL1: string = 'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';

    const presentation = Presentation.create();

    const slide1 = presentation.slides.add({ layout: SlideLayoutType.Blank });

    const titleW: number = 10.32 * PT;
    const titleH: number = 2 * PT;

    const titleBox = slide1.shapes.addTextBox({
        bounds: {
            x: (SLIDE_W - titleW) / 2,
            y: (SLIDE_H - titleH) / 2,
            width: titleW,
            height: titleH
        },
        name: 'Title 1'
    });

    const titlePara = titleBox.textBody!.addParagraph();
    if (titlePara) {
        titlePara.horizontalAlignment = HorizontalAlignmentType.Center;
        const titleRun = titlePara.addTextPart('ESSENTIAL PRESENTATION');
        titleRun.font.fontName = 'HelveticaNeue LT 65 Medium';
        titleRun.font.fontSize = 48;
        titleRun.font.bold = true;
    }

    const slide2 = presentation.slides.add({ layout: SlideLayoutType.Blank });

    const headingBox = slide2.shapes.addTextBox({
        bounds: {
            x: 0.77 * PT,
            y: 0.32 * PT,
            width: 7.96 * PT,
            height: 0.99 * PT
        },
        name: 'Heading'
    });
    const headingRun = headingBox.textBody!.addParagraph().addTextPart('Slide with simple text');
    if (headingRun) {
        headingRun.font.fontName = 'Helvetica CE 35 Thin';
        headingRun.font.fontSize = 40;
    }

    const LOREM: string[] = [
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

    const bodyBox = slide2.shapes.addTextBox({
        bounds: {
            x: 1.21 * PT,
            y: 1.66 * PT,
            width: 10.08 * PT,
            height: 5.13 * PT
        },
        name: 'Content'
    });
    if (bodyBox.textBody) {
        for (const text of LOREM) {
            const para = bodyBox.textBody.addParagraph();
            para.lineSpacing = { type: TextSpacingType.Points, value: 21 };
            para.horizontalAlignment = HorizontalAlignmentType.Left;
            const run = para.addTextPart(text);
            run.font.fontName = 'Calibri (Body)';
            run.font.fontSize = 15;
        }
    }

    const slide3 = presentation.slides.add({ layout: SlideLayoutType.Blank });

    const titleBox3 = slide3.shapes.addTextBox({
        bounds: {
            x: 0.77 * PT,
            y: 0.32 * PT,
            width: 7.96 * PT,
            height: 0.99 * PT
        },
        name: 'Title'
    });
    const titleRun3 = titleBox3.textBody!.addParagraph().addTextPart('Slide with Image');
    if (titleRun3) {
        titleRun3.font.fontName = 'Helvetica CE 35 Thin';
        titleRun3.font.fontSize = 40;
    }

    const CAPTION: string[] = [
        'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, massa ligula magna enim, aliquam orci vestibulum tempus.',
        'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
        'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.'
    ];

    const captionBox = slide3.shapes.addTextBox({
        bounds: {
            x: 8.03 * PT,
            y: 1.96 * PT,
            width: 4.39 * PT,
            height: 4.53 * PT
        },
        name: 'Caption'
    });
    if (captionBox.textBody) {
        for (const text of CAPTION) {
            const para = captionBox.textBody.addParagraph();
            para.horizontalAlignment = HorizontalAlignmentType.Left;
            const run = para.addTextPart(text);
            run.font.fontName = 'Helvetica CE 35 Thin';
            run.font.fontSize = 16;
        }
    }

    const cycleLogo: Uint8Array = await fetchBytes(IMAGE_URL1);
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

    const slide4 = presentation.slides.add({ layout: SlideLayoutType.Blank });

    const titleBox4 = slide4.shapes.addTextBox({
        bounds: {
            x: 0.77 * PT,
            y: 0.32 * PT,
            width: 7.96 * PT,
            height: 0.99 * PT
        },
        name: 'Title'
    });
    const titleRun4 = titleBox4.textBody!.addParagraph().addTextPart('Slide with Table');
    if (titleRun4) {
        titleRun4.font.fontName = 'Helvetica CE 35 Thin';
        titleRun4.font.fontSize = 40;
    }

    const table = slide4.shapes.addTable({
        rows: 6,
        columns: 6,
        bounds: {
            x: 0.81 * PT,
            y: 1.54 * PT,
            width: 11.43 * PT,
            height: 3.8 * PT
        },
        title: 'Table 1',
        rowHeights: [0.85, 0.42, 0.85, 0.85, 0.85, 0.85].map((h) => h * PT)
    });

    const TABLE_DATA: string[][] = [
        ['1', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
        ['2', "Cooperativa de Quesos 'Las Cabras", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
        ['3', 'Mayumi', 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
        ['4', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
        ['5', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK']
    ];
    const HEADER: string[] = ['ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'];

    const put = (row: number, col: number, text: string, bold?: boolean): void => {
        const cell = table.getCell(row, col);
        cell.setDirectCellProperties({ anchor: 'ctr' });
        const cellBody = cell.textBody;
        if (cellBody) {
            const para = cellBody.paragraphs.length > 0 ? cellBody.paragraphs[0] : cellBody.addParagraph();
            para.horizontalAlignment = HorizontalAlignmentType.Center;
            const run = para.addTextPart(text);
            run.font.bold = bold === true;
        }
    };

    for (let c = 0; c < 6; c++) {
        put(0, c, HEADER[c], true);
    }
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 6; c++) {
            put(r + 1, c, TABLE_DATA[r][c]);
        }
    }

    await presentation.save('Slide.pptx');
}

export default class Slide extends SampleBase<{}, {}> {
    private generate = (): void => {
        void createPresentationWithSlide();
    };

    render(): React.ReactNode {
        return (
            <div>
                <div className="control-section" style={{ height: 'calc(100vh - 230px)' }}>
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        <div className="rowdiv">
                            <div className="celldiv">
                                <table style={{ width: '100%' }}>
                                    <tbody>
                                        <tr>
                                            <td>
                                                Click the button to view a PowerPoint presentation generated using JavaScript PowerPoint library. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document.
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div style={{ paddingTop: '22px' }}>
                                    <ButtonComponent
                                        id="slideBtn"
                                        cssClass="e-btn"
                                        content="Create Presentation"
                                        onClick={this.generate}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates how to create a PowerPoint presentation with multiple slides using the Syncfusion JavaScript PowerPoint Library.
                    </p>
                </div>
                <div id="description">
                    <p>
                        This sample demonstrates how to create a PowerPoint presentation from scratch with four slides that use different slide layouts.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>
                            <strong>Create slides</strong> - Add slides with predefined layouts such as Title Only, Section Header, and Two Content.
                        </li>
                        <li>
                            <strong>Layout types</strong> - Choose a slide layout per slide via the <code>SlideLayoutType</code> tokens.
                        </li>
                        <li>
                            <strong>Add text</strong> - Insert text boxes with paragraphs, fonts, and horizontal alignment.
                        </li>
                        <li>
                            <strong>Add images</strong> - Embed pictures into slides with precise bounds.
                        </li>
                        <li>
                            <strong>Add tables</strong> - Insert tables with header and data rows, row heights, and cell alignment.
                        </li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview">Overview</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/getting-started">Getting Started</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}
