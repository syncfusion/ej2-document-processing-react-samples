import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { Workbook, CfThresholdType } from '@syncfusion/ej2-xlsx';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function downloadWorkbook(workbook: Workbook, fileName: string): void {
    workbook.save().then((bytes: Uint8Array): void => {
        const blob = new Blob([bytes.slice().buffer as ArrayBuffer], { type: XLSX_MIME });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    });
}

async function fetchBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`);
    return new Uint8Array(await response.arrayBuffer());
}

/** Template workbook for the conditional formatting sample. */
const CF_TEMPLATE_URL = 'https://document.syncfusion.com/content/excel-resources/cftemplate.xlsx';

/**
 * Opens cftemplate.xlsx and applies conditional formatting rules matching the
 * TypeScript Excel sample (data bars, icon sets, duplicates, top/bottom, average).
 */
export async function generateConditionalFormatting(): Promise<void> {
    const templateBytes = await fetchBytes(CF_TEMPLATE_URL);
    const workbook = await Workbook.open(templateBytes);
    let sheet = workbook.sheet(0);

    // C6:C45 — data bar (value hidden) + four-rating icon set (icons only).
    const dataBarRule = sheet.conditionalFormats.add('C6:C45');
    dataBarRule.type = 'dataBar';
    if (dataBarRule.dataBar) {
        dataBarRule.dataBar.minPoint = { type: 'lowestValue' as CfThresholdType, value: '0' };
        dataBarRule.dataBar.maxPoint = { type: 'highestValue' as CfThresholdType, value: '0' };
        dataBarRule.dataBar.barColor = { rgb: '9CD0F3' };
        dataBarRule.dataBar.minLength = 0;
        dataBarRule.dataBar.maxLength = 100;
        dataBarRule.dataBar.showValue = false;
    }

    const ratingRule = sheet.conditionalFormats.add('C6:C45');
    ratingRule.type = 'iconSet';
    if (ratingRule.iconSet) {
        ratingRule.iconSet.iconSetType = '4Rating';
        ratingRule.iconSet.iconCriteria = [
            { type: 'lowestValue' as CfThresholdType, value: '0' },
            { type: 'highestValue' as CfThresholdType, value: '0' },
            { type: 'percent' as CfThresholdType, value: '50' },
            { type: 'percent' as CfThresholdType, value: '75' },
        ];
        ratingRule.iconSet.showValue = false;
    }

    // E6:E45 — three-symbol icon set (icons only).
    const symbolsRule = sheet.conditionalFormats.add('E6:E45');
    symbolsRule.type = 'iconSet';
    if (symbolsRule.iconSet) {
        symbolsRule.iconSet.iconSetType = '3Symbols';
        symbolsRule.iconSet.iconCriteria = [
            { type: 'lowestValue' as CfThresholdType, value: '0' },
            { type: 'highestValue' as CfThresholdType, value: '0' },
            { type: 'percent' as CfThresholdType, value: '67' },
        ];
        symbolsRule.iconSet.showValue = false;
    }

    // E6:E45 — data bar with negative-value settings (value hidden).
    const negativeDataBarRule = sheet.conditionalFormats.add('E6:E45');
    negativeDataBarRule.type = 'dataBar';
    if (negativeDataBarRule.dataBar) {
        negativeDataBarRule.dataBar.minPoint = { type: 'autoMin' as CfThresholdType, value: '0' };
        negativeDataBarRule.dataBar.maxPoint = { type: 'autoMax' as CfThresholdType, value: '0' };
        negativeDataBarRule.dataBar.barColor = { rgb: '9ACD32' };
        negativeDataBarRule.dataBar.borderColor = { rgb: 'F5F5F5' };
        negativeDataBarRule.dataBar.negativeFillColor = { rgb: 'FFC0CB' };
        negativeDataBarRule.dataBar.negativeBorderColor = { rgb: 'F5F5F5' };
        negativeDataBarRule.dataBar.barAxisColor = { rgb: 'FFFF00' };
        negativeDataBarRule.dataBar.hasBorder = true;
        negativeDataBarRule.dataBar.negativeBarColorSameAsPositive = false;
        negativeDataBarRule.dataBar.negativeBarBorderColorSameAsPositive = false;
        negativeDataBarRule.dataBar.dataBarDirection = 'context';
        negativeDataBarRule.dataBar.dataBarAxisPosition = 'middle';
        negativeDataBarRule.dataBar.gradient = true;
        negativeDataBarRule.dataBar.minLength = 0;
        negativeDataBarRule.dataBar.maxLength = 100;
        negativeDataBarRule.dataBar.showValue = false;
    }

    // D6:D45 — duplicate values highlighted in light red.
    const duplicateRule = sheet.conditionalFormats.add('D6:D45');
    duplicateRule.type = 'duplicateValues';
    duplicateRule.format = {
        fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: 'FFC7CE' } },
    };

    // Second sheet — bottom-10 and below-average rules.
    sheet = workbook.sheet(1);

    const bottomRule = sheet.conditionalFormats.add('N6:N35');
    bottomRule.type = 'top10';
    bottomRule.rank = 10;
    bottomRule.bottom = true;
    bottomRule.format = {
        fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: '339966' } },
    };

    const belowAverageRule = sheet.conditionalFormats.add('M6:M35');
    belowAverageRule.type = 'aboveAverage';
    belowAverageRule.aboveAverage = false;
    belowAverageRule.format = {
        font: { color: { rgb: 'FFFFFF' } },
        fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: 'A63B26' } },
    };

    downloadWorkbook(workbook, 'ConditionalFormatting.xlsx');
}

export default class ConditionalFormatting extends SampleBase<{}, {}> {
    private generate = (): void => {
        void generateConditionalFormatting();
    };

    render(): React.ReactNode {
        return (
            <div>
                <div className="control-section" style={{ height: 'calc(100vh - 230px)' }}>
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        <div className="rowdiv">
                            <div className="celldiv">
                                <table width="100%">
                                    <tbody>
                                        <tr>
                                            <td>Click the button to view an Excel workbook with conditional formatting applied using the React Excel Library. Please note that Microsoft Excel or an equivalent application is required to view the generated workbook.</td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="conditionalformattingbtn"
                                                    cssClass="e-btn"
                                                    content="Generate Excel"
                                                    style={{ width: '150px', textTransform: 'capitalize' }}
                                                    onClick={this.generate}
                                                />
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample demonstrates applying conditional formatting rules across multiple worksheets using the React Excel Library.</p>
                </div>
                <div id="description">
                    <p>This sample shows how to apply conditional formatting to a range of cells based on specific conditions. It includes commonly used formatting options such as data bars, color scales, and icon sets.</p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li>Apply formatting to cell ranges.</li>
                        <li>Highlight cells based on values.</li>
                        <li>Add data bars to cells.</li>
                        <li>Apply color scales to data.</li>
                        <li>Display icon sets in cells. </li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/conditional-formatting">Conditional Formatting</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/cell-formatting">Cell Formatting</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/working-with-cells">Working With Cells</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}
