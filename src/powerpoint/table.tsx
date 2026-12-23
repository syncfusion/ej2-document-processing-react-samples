import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    Presentation,
    HorizontalAlignmentType,
    SlideLayoutType,
} from '@syncfusion/ej2-pptx';

export async function createPresentationWithTable(): Promise<void> {
    const presentation = Presentation.create();
    const slide = presentation.slides.add({ layout: SlideLayoutType.Blank });

    const titleTextBox = slide.shapes.addTextBox({
        bounds: {
            x: 1.17 * 72,
            y: 0,
            width: 11 * 72,
            height: 1.76 * 72,
        },
        name: 'Title',
    });

    const titleTextBody = titleTextBox.textBody;
    const titleParagraph = titleTextBody?.addParagraph();

    if (titleParagraph) {
        titleParagraph.horizontalAlignment = HorizontalAlignmentType.Center;

        const titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');
        titleTextPart.font.fontName = 'Arial';
        titleTextPart.font.fontSize = 28;
        titleTextPart.font.bold = true;
    }

    const table = slide.shapes.addTable({
        rows: 10,
        columns: 9,
        title: 'PerformanceTable',
        bounds: {
            x: 0.86 * 72,
            y: 1.33 * 72,
            width: 11.9 * 72,
            height: 5.26 * 72,
        },
    });

    const headerValues: string[] = [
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

    for (let columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
        const headerCell = table.getCell(0, columnIndex);

        headerCell.setDirectCellProperties({
            anchor: 'ctr',
        });

        const headerTextBody = headerCell.textBody;
        if (!headerTextBody) {
            continue;
        }

        const headerParagraph = headerTextBody.paragraphs[0] ?? headerTextBody.addParagraph();

        headerParagraph.horizontalAlignment = HorizontalAlignmentType.Center;

        const headerTextPart = headerParagraph.addTextPart(
            headerValues[columnIndex]
        );

        headerTextPart.font.fontName = 'Arial';
        headerTextPart.font.fontSize = 14;
        headerTextPart.font.bold = true;
    }

    const salesData: string[][] = [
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

    for (let rowIndex = 0; rowIndex < salesData.length; rowIndex++) {
        for (let columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
            const dataCell = table.getCell(rowIndex + 1, columnIndex);

            const cellTextBody = dataCell.textBody;
            if (!cellTextBody) {
                continue;
            }

            const cellParagraph = cellTextBody.paragraphs[0] ?? cellTextBody.addParagraph();

            cellParagraph.horizontalAlignment = HorizontalAlignmentType.Left;

            const cellTextPart = cellParagraph.addTextPart(
                salesData[rowIndex][columnIndex]
            );

            cellTextPart.font.fontName = 'Arial';
            cellTextPart.font.fontSize = 14;
        }
    }

    await presentation.save('TablePresentation.pptx');
}

export default class Table extends SampleBase<{}, {}> {
    private generate = (): void => {
        void createPresentationWithTable();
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
                                        id="tableBtn"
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
                        This sample demonstrates how to create and customize a table in a PowerPoint presentation
                        using the JavaScript PowerPoint Library.
                    </p>
                </div>
                <div id="description">
                    <p>
                        This sample demonstrates the table creation and formatting features of the JavaScript PowerPoint
                        Library.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>
                            <strong>Table creation</strong> Creates structured tables in PowerPoint presentations.
                        </li>
                        <li>
                            <strong>Table formatting</strong> - Applies formatting such as cell background colors,
                            font styles, and text alignment.
                        </li>
                        <li>
                            <strong>Header styling</strong> - Formats the header row with bold text, white font color,
                            and blue background.
                        </li>
                        <li>
                            <strong>Alternating row colors</strong> - Applies alternating background colors to data
                            rows for better readability.
                        </li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/working-with-tables">Working
                                with Tables</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}
