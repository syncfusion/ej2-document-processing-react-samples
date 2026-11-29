import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { Presentation } from '@syncfusion/ej2-pptx';

const inputTemplateUrl =
    'https://document.syncfusion.com/content/powerpoint-resources/HeaderFooterTemplate.pptx';

export async function addHeadersAndFooters(): Promise<void> {
    // Open an existing presentation.
    const response = await fetch(inputTemplateUrl);
    const pptxBytes = new Uint8Array(await response.arrayBuffer());

    const presentation = await Presentation.open(pptxBytes);

    // Add date-time, footer, and slide number to all slides.
    for (const slide of presentation.slides) {
        slide.headersFooters.dateAndTime.visible = true;

        slide.headersFooters.footer.visible = true;
        slide.headersFooters.footer.text = 'Footer';

        slide.headersFooters.slideNumber.visible = true;
    }

    // Add a notes slide to the first slide.
    const notesSlide = presentation.slides[0].addNotesSlide();

    // Add a header to the notes slide.
    notesSlide.headersFooters.header.visible = true;
    notesSlide.headersFooters.header.text = 'Header';

    // Save the presentation.
    await presentation.save('HeaderFooter.pptx');
}

export default class HeaderAndFooter extends SampleBase<{}, {}> {
    private generate = (): void => {
        void addHeadersAndFooters();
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
                                        id="headerAndFooterBtn"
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
                        This sample demonstrates how to add headers and footers to slides and notes slides in a PowerPoint presentation using the JavaScript PowerPoint Library.
                    </p>
                </div>
                <div id="description">
                    <p>
                        This sample demonstrates how to configure slide headers and footers including date-time, footer text, and slide numbers, as well as adding a notes slide header using the JavaScript PowerPoint Library.
                    </p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li><strong>Add slide headers and footers</strong> - Show footer text, slide numbers, and date-time on every slide.</li>
                        <li><strong>Add notes slide headers</strong> - Add a header to the notes slide for printed handouts.</li>
                        <li><strong>Customize footer text</strong> - Set custom footer text on all slides.</li>
                    </ul>
                </div>
            </div>
        );
    }
}
