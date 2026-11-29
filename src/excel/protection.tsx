import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { Workbook } from '@syncfusion/ej2-xlsx';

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

export function generateProtection(type: 'sheet' | 'workbook'): void {
    const password = 'syncfusion'; const workbook = Workbook.create(); const sheet = workbook.activeSheet;
    if (type === 'workbook') { sheet.cell('A1').value = 'Protected Workbook'; sheet.cell('A1').style = { font: { bold: true, size: 14 } }; sheet.cell('A3').value = `This workbook's structure is protected with the password "${password}".`; sheet.cell('A4').value = 'Sheets cannot be inserted, deleted, renamed, hidden, or moved.'; sheet.cell('A5').value = 'To unprotect it in Excel: Review > Protect Workbook, then enter the password.'; sheet.cell('A7').value = 'Cell contents stay editable - only the workbook structure is locked.'; workbook.protect(password, { lockStructure: true, lockWindows: true }); sheet.setColumnWidth(1, 72); downloadWorkbook(workbook, 'WorkbookProtection.xlsx'); return; }
    sheet.cell('A1').value = 'Protected Sheet'; sheet.cell('A1').style = { font: { bold: true, size: 14 } }; sheet.cell('A3').value = `This worksheet is protected with the password "${password}".`; sheet.cell('A4').value = 'To unprotect it in Excel: Review > Unprotect Sheet, then enter the password.'; sheet.cell('A6').value = 'Locked cell (cannot be edited while protection is on)'; sheet.cell('A6').style = { protection: { locked: true } }; sheet.cell('A7').value = 'Unlocked cell (open for input while protection is on)'; sheet.cell('B7').style = { protection: { locked: false } }; sheet.protect(password, { allowsSelectLockedCells: true, allowsSelectUnlockedCells: true, allowsFormatCells: true }); sheet.setColumnWidth(1, 55); sheet.setColumnWidth(2, 16); downloadWorkbook(workbook, 'SheetProtection.xlsx');
}

interface ProtectionState {
    type: 'sheet' | 'workbook';
}

export class Protection extends SampleBase<{}, ProtectionState> {
    state: ProtectionState = { type: 'sheet' };

    private generate = (): void => {
        generateProtection(this.state.type);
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
                                            <td>Click the button to generate a password-protected Excel workbook using the React Excel Library. Choose sheet protection to restrict editing of worksheet content or workbook protection to prevent structural changes. The password for the generated workbook is <strong>syncfusion</strong>.</td>
                                        </tr>
                                        <tr>
                                            <td style={{ paddingTop: '12px', paddingBottom: '4px' }}>
                                                <div className="xlsio-protection-options" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                                                    <span style={{ fontWeight: 600, marginRight: '4px' }}>Protection type:</span>
                                                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                                        <input
                                                            type="radio"
                                                            name="protectionType"
                                                            checked={this.state.type === 'sheet'}
                                                            onChange={() => this.setState({ type: 'sheet' })}
                                                        />
                                                        Sheet Protection
                                                    </label>
                                                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                                        <input
                                                            type="radio"
                                                            name="protectionType"
                                                            checked={this.state.type === 'workbook'}
                                                            onChange={() => this.setState({ type: 'workbook' })}
                                                        />
                                                        Workbook Protection
                                                    </label>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="protectbtn"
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
                    <p>This sample demonstrates worksheet and workbook protection using the React Excel Library.</p>
                </div>
                <div id="description">
                    <p>This sample shows how to protect an Excel workbook and its worksheets from unwanted changes. It covers password protection for workbook structure.</p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li>Protect the workbook structure.</li>
                        <li>Protect worksheets from unwanted changes.</li>
                        <li>Set passwords for protected content.</li>
                        <li>Lock or unlock selected cells.</li>
                        <li>Allow specific actions on worksheets.</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/worksheet-and-workbook-protection">Worksheet and Workbook Protection</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/page-setup">Page Setup</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}

export default Protection;