import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    OfficeChartType, Presentation, SlideLayoutType
} from '@syncfusion/ej2-pptx';

export async function createPresentationWithChart(): Promise<void> {
    const presentation = Presentation.create();
    const slide = presentation.slides.add({ layout: SlideLayoutType.Blank });

    const chart = slide.shapes.addChart({
        type: OfficeChartType.ColumnClustered,
        name: 'Crescent City',
        bounds: { x: 1.93 * 72, y: 0.31 * 72, width: 9.48 * 72, height: 6.89 * 72 },
    });

    // Chart title
    chart.chartTitle = 'Crescent City, CA';

    // Populate chartData (1-based row and column indexing)
    // Row 1: Headers
    chart.chartData.setValue(1, 1, 'Month');
    chart.chartData.setValue(1, 2, 'Precipitation,in.');
    chart.chartData.setValue(1, 3, 'Temperature,deg.F');

    const months = ['Jan', 'Feb', 'March', 'Apr', 'May', 'June',
                    'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    const precipValues = [10.5, 15.7, 15.9, 10.2, 13.1, 13.3, 12.1, 13, 15.5, 13.4, 11.1, 13.8];
    const tempValues = [12.4, 15.8, 9.7, 17.2, 6.5, 13.9, 11.3, 16.7, 8.8, 14.1, 10.6, 7.9];

    for (let i = 0; i < months.length; i++) {
        const row = i + 2;
        chart.chartData.setValue(row, 1, months[i]);
        chart.chartData.setValue(row, 2, precipValues[i]);
        chart.chartData.setValue(row, 3, tempValues[i]);
    }

    // Series and Category configuration using chartData ranges
    const precipSeries = chart.series.add('Precipitation,in.');
    precipSeries.values = chart.chartData.getRange(2, 2, 13, 2);

    const tempSeries = chart.series.add('Temperature,deg.F');
    tempSeries.values = chart.chartData.getRange(2, 3, 13, 3);

    chart.primaryCategoryAxis.categoryLabels = chart.chartData.getRange(2, 1, 13, 1);

    // Axes formatting
    chart.commitPrimaryCategoryAxis({
        hasMajorGridLines: true,
    });

    chart.commitPrimaryValueAxis({
        title: 'Precipitation,in.',
        maximumValue: 18,
        numberFormat: '0.0',
    });

    // Series styling
    chart.commitSeriesFormat(0, {
        fill: { type: 'solid', foreColor: 'DDA0DD' },
        line: { color: 'DDA0DD', weightPt: 1 },
    });

    // Legend
    chart.hasLegend = true;
    chart.legend.position = 'bottom';

    // Chart area and Plot area formatting
    chart.chartArea.fill.type = 'solid';
    chart.chartArea.fill.foreColor = 'FFFFFF';

    chart.plotArea.fill.type = 'solid';
    chart.plotArea.fill.foreColor = 'FFFFFF';

    chart.plotArea.line.color = 'D9D9D9';
    chart.plotArea.line.weightPt = 1;

    await presentation.save('Chart.pptx');
}

export default class Chart extends SampleBase<{}, {}> {
    private generate = (): void => {
        void createPresentationWithChart();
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
                                        id="chartBtn"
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
                        This sample demonstrates how to create and customize charts in a PowerPoint presentation 
                        using the JavaScript PowerPoint Library.
                    </p>
                </div>
                <div id="description">
                    <p>
                        This sample demonstrates how to create and customize charts in a PowerPoint presentation:
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>
                            <strong>Chart creation</strong> - Create and add clustered column charts in PowerPoint Slide.
                        </li>
                        <li>
                            <strong>Multiple data series</strong> - Demonstrates adding multiple data series (Sales and Expenses) 
                            to a single chart.
                        </li>
                        <li>
                            <strong>Chart formatting</strong> - Applies custom colors, titles, and legends to the chart.
                        </li>
                        <li>
                            <strong>Category axis</strong> - Sets category labels for quarterly data representation.
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
}
