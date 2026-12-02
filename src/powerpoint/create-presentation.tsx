import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    Presentation,
    SlideLayoutType,
    TextSpacingType,
    HorizontalAlignmentType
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

export async function createPresentation(): Promise<void> {
    const IMAGE_URL1 =
        'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';

    const IMAGE_URL2 =
        'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';

    const presentation = Presentation.create();

    const cycleLogo = await fetchBytes(IMAGE_URL1);
    const adventure = await fetchBytes(IMAGE_URL2);

    // Slide 1

    const firstSlide = presentation.slides.add({layout: SlideLayoutType.Blank});

    const titleBox1 = firstSlide.shapes.addTextBox({
        bounds: {
            x: 55,
            y: 23,
            width: 853,
            height: 72
        }
    });

    const titlePara1 = titleBox1.textBody!.addParagraph();
    titlePara1.horizontalAlignment = HorizontalAlignmentType.Center;

    const titleText1 =
        titlePara1.addTextPart('Adventure Works Cycles');
    titleText1.font.fontSize = 36;

    const contentBox = firstSlide.shapes.addTextBox({
        bounds: {
            x: 66,
            y: 132,
            width: 543,
            height: 350
        }
    });

    const para1 = contentBox.textBody!.addParagraph();
    para1.firstLineIndent = -22;

    para1.lineSpacing = {
        type: TextSpacingType.Points,
        value: 38
    };
    para1.spaceBefore = {
        type: TextSpacingType.Points,
        value: 10
    };

    para1.addTextPart(
        'Adventure Works Cycles, the fictitious company on which the Adventure Works sample databases are based, is a large, multinational manufacturing company.'
    );

    const para2 = contentBox.textBody!.addParagraph();
    para2.firstLineIndent = -22;
    para2.lineSpacing = {
        type: TextSpacingType.Points,
        value: 38
    };
    para2.spaceBefore = {
        type: TextSpacingType.Points,
        value: 10
    };

    para2.addTextPart(
        'The company manufactures and sells metal and composite bicycles to North American, European, and Asian commercial markets. While its base operation is located in Bothell, Washington, with 290 employees, several regional sales teams are located throughout their market base.'
    );

    firstSlide.shapes.addPicture({
        data: cycleLogo,
        bounds: {
            x: 620,
            y: 246,
            width: 328,
            height: 123
        }
    });

    // Slide 2

    const secondSlide = presentation.slides.add({layout: SlideLayoutType.Blank});

    const titleBox2 = secondSlide.shapes.addTextBox({
        bounds: {
            x: 62,
            y: 22,
            width: 830,
            height: 66
        }
    });

    const titlePara2 = titleBox2.textBody!.addParagraph();
    titlePara2.horizontalAlignment = HorizontalAlignmentType.Center;

    const titleText2 =
        titlePara2.addTextPart('About Adventure Works Cycles');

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
    await presentation.save('CreatePresentation.pptx');
}

export default class CreatePresentation extends SampleBase<{}, {}> {
    private generate = (): void => {
        void createPresentation();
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
                                        id="createpresentationbtn"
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
                    <p>This sample creates a PowerPoint presentation from scratch using the Javascript PowerPoint Library.</p>
                </div>
                <div id="description">
                    <p>This sample shows how to create a PowerPoint presentation, add slides, insert text boxes and paragraphs, and embed images. It also covers saving the completed presentation as a PPTX file.</p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li>Create and edit PowerPoint presentations.</li>
                        <li>Add slides with layouts.</li>
                        <li>Insert text boxes and format text.</li>
                        <li>Embed pictures in slides.</li>
                        <li>Save presentations as PPTX files.</li>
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