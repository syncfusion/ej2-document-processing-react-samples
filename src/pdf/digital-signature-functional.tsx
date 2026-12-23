import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    PdfDocument,
    PdfSignatureField,
    PdfSignature,
    CryptographicStandard,
    DigestAlgorithm,
    PdfBitmap
} from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';

const DigitalSignatureFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();

        // Wire up file input name displays
        const srcInput = document.getElementById('sourceFile') as HTMLInputElement | null;
        const certInput = document.getElementById('certFile') as HTMLInputElement | null;
        const srcNameSpan = document.getElementById('sourceFileName') as HTMLElement | null;
        const certNameSpan = document.getElementById('certFileName') as HTMLElement | null;
        if (srcInput && srcNameSpan) {
            srcInput.addEventListener('change', () => {
                const f = srcInput.files && srcInput.files[0];
                srcNameSpan.textContent = f ? f.name : 'No file chosen';
            });
        }
        if (certInput && certNameSpan) {
            certInput.addEventListener('change', () => {
                const f = certInput.files && certInput.files[0];
                certNameSpan.textContent = f ? f.name : 'No file chosen';
            });
        }

        // Using React TextBoxComponent in JSX instead of imperative initialization
    }, []);

    const [selectedsrcFile, setSelectedsrcFile] = React.useState<File | null>(null);
    const [selectedcertFile, setSelectedcertFile] = React.useState<File | null>(null);
    const [note, setNote] = React.useState<string | null>(null);

    const hideNote = React.useCallback(() => setNote(null), []);

    const onsrcFileChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        hideNote();
        const f = e.target.files?.[0] ?? null;
        setSelectedsrcFile(f);
    }, [hideNote]);

    const oncertFileChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        hideNote();
        const f = e.target.files?.[0] ?? null;
        setSelectedcertFile(f);
    }, [hideNote]);

    const getSelectedRadio = (name: string): string | null => {
        const el = document.querySelector(`input[name="${name}"]:checked`) as HTMLInputElement | null;
        return el ? el.value : null;
    };

    const mapCryptoStandard = (val: string | null) =>
        val === 'CAdES' ? CryptographicStandard.cades : CryptographicStandard.cms;

    const mapDigestAlgorithm = (val: string | null) => {
        switch (val) {
            case 'SHA1': return DigestAlgorithm.sha1;
            case 'SHA384': return DigestAlgorithm.sha384;
            case 'SHA512': return DigestAlgorithm.sha512;
            case 'RIPEMD160': return DigestAlgorithm.ripemd160;
            default: return DigestAlgorithm.sha256;
        }
    };

    const readFromPdfResources = async (url: string) => {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to fetch resource ${url}: ${res.status} ${res.statusText}`);
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    };

    const signPdf = (pdfBytes: Uint8Array, options: any) => {
        const pdf = new PdfDocument(pdfBytes);
        const page = pdf.getPage(0);
        const signatureField = new PdfSignatureField(page, 'Signature', { x: 20, y: 20, width: 200, height: 100 });

        const signatureOptions: any = {
            cryptographicStandard: mapCryptoStandard(options.crypto),
            digestAlgorithm: mapDigestAlgorithm(options.digest),
            contactInfo: options.contact,
            locationInfo: options.location,
            reason: options.reason
        };
        if (options.author === true) signatureOptions.certify = true;

        const signature = PdfSignature.create(options.pfxData, options.password, signatureOptions);
        signatureField.setSignature(signature);
        pdf.form.add(signatureField);
        if (options.logoBytes) {
            const app = signatureField.getAppearance();
            const logo = new PdfBitmap(options.logoBytes);
            app.normal.graphics.drawImage(logo, { x: 20, y: 20, width: 120, height: 50 });
        }
        pdf.save(options.outputName);
        pdf.destroy();
    };

    const createAndSignPdf = async () => {
        const crypto = getSelectedRadio('cryptoStandard');
        const digest = getSelectedRadio('digestAlgo');
        const sigType = getSelectedRadio('signatureType');
        const [pdfBytes, pfxBytes, logoBytes] = await Promise.all([
            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf'),
            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/PDF.pfx'),
            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png')
        ]);
        signPdf(pdfBytes, {
            crypto,
            digest,
            pfxData: pfxBytes,
            password: 'password123',
            contact: 'johndoe@owned.us',
            location: 'Honolulu, Hawaii',
            reason: sigType === 'Author' ? 'I am author of this document.' : 'Approved.',
            logoBytes,
            outputName: 'SignedPDF.pdf',
            author: sigType === 'Author'
        });
    };

    const signExistingPdf = async () => {
        const sourceInput = document.getElementById('sourceFile') as HTMLInputElement | null;
        const certInput = document.getElementById('certFile') as HTMLInputElement | null;
        const passwordEl = document.getElementById('certPassword') as HTMLInputElement | null;
        const reasonEl = document.getElementById('reason') as HTMLInputElement | null;
        const contactEl = document.getElementById('contact') as HTMLInputElement | null;
        const locationEl = document.getElementById('location') as HTMLInputElement | null;
        const password = (passwordEl?.value || '').trim();
        const reason = (reasonEl?.value || '').trim();
        const contact = (contactEl?.value || '').trim();
        const location = (locationEl?.value || '').trim();
        const hasSource = !!sourceInput?.files?.length;
        const hasCert = !!certInput?.files?.length;
        const allOk = hasSource && hasCert && password && reason && contact && location;
        if (!allOk) {
            setNote('NOTE: Fill all fields and then create PDF');
            return;
        }
        setNote('');
        const srcBuf = await (sourceInput.files as any)[0].arrayBuffer();
        const pfxBuf = await (certInput.files as any)[0].arrayBuffer();
        const logoBytes = await readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png');
        signPdf(new Uint8Array(srcBuf), {
            crypto: getSelectedRadio('cryptoStandard'),
            digest: getSelectedRadio('digestAlgo'),
            pfxData: new Uint8Array(pfxBuf),
            password,
            contact,
            location,
            reason,
            logoBytes,
            outputName: 'SignedPDF.pdf'
        });
    };

    return (
        <div className="control-section">
            {note ? (
                <div className="note-message" role="alert" aria-live="polite">{note}</div>
            ) : null}
            <div style={{ fontSize: 14 }}>
                <table>
                    <tbody>
                        <tr>
                            <td>
                                Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="tablediv" style={{ marginTop: 20 }}>
                <div className="card">
                    <div className="card-title">Signature Settings</div>
                    <div className="card-body">
                        <div className="form-row">
                            <label className="form-label">Cryptographic Standard:</label>
                            <div className="form-group">
                                <label><input type="radio" name="cryptoStandard" value="CMS" defaultChecked /> CMS</label>
                                <label><input type="radio" name="cryptoStandard" value="CAdES" /> CAdES</label>
                            </div>
                        </div>
                        <div className="form-row">
                            <label className="form-label">Digest Algorithm:</label>
                            <div className="form-group">
                                <label><input type="radio" name="digestAlgo" value="SHA1" /> SHA1</label>
                                <label><input type="radio" name="digestAlgo" value="SHA256" defaultChecked /> SHA256</label>
                                <label><input type="radio" name="digestAlgo" value="SHA384" /> SHA384</label>
                                <label><input type="radio" name="digestAlgo" value="SHA512" /> SHA512</label>
                                <label><input type="radio" name="digestAlgo" value="RIPEMD160" /> RIPEMD160</label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">Sign new PDF document</div>
                    <div className="card-body">
                        <div className="form-row">
                            <label className="form-label">Signature Type:</label>
                            <div className="form-group">
                                <label><input type="radio" name="signatureType" value="Standard" defaultChecked /> Standard</label>
                                <label><input type="radio" name="signatureType" value="Author" /> Author</label>
                            </div>
                        </div>
                        <ButtonComponent cssClass="e-btn" content="Create and Sign PDF" onClick={createAndSignPdf} />
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">Sign existing PDF document</div>
                    <div className="card-body">
                        <div className="form-row">
                            <label className="form-label" htmlFor="sourceFile">Source</label>
                            <input id="sourceFile" className="file-input" type="file" accept=".pdf" onChange={onsrcFileChange} />
                            <label htmlFor="sourceFile" className="e-btn file-btn">Choose File</label>
                            <span id="sourceFileName" className="file-name" style={{ marginLeft: '10px' }}>{selectedsrcFile ? selectedsrcFile.name : 'No file chosen'}</span>
                        </div>
                        <div className="form-row">
                            <label className="form-label" htmlFor="certFile">Certificate</label>
                            <input id="certFile" className="file-input" type="file" accept=".pfx,.p12" onChange={oncertFileChange} />
                            <label htmlFor="certFile" className="e-btn file-btn">Choose File</label>
                            <span id="certFileName" className="file-name" style={{ marginLeft: '10px' }}>{selectedcertFile ? selectedcertFile.name : 'No file chosen'}</span>
                        </div>
                        <div className="form-row">
                            <label className="form-label" htmlFor="certPassword">Password</label>
                            <TextBoxComponent id="certPassword" cssClass="e-filled" placeholder="Password" type="password" width="300px" showClearButton={false} />
                        </div>
                        <div className="form-row">
                            <label className="form-label" htmlFor="reason">Reason</label>
                            <TextBoxComponent id="reason" cssClass="e-filled" placeholder="Reason" width="300px" showClearButton={true} />
                        </div>
                        <div className="form-row">
                            <label className="form-label" htmlFor="contact">Contact</label>
                            <TextBoxComponent id="contact" cssClass="e-filled" placeholder="Contact" width="300px" showClearButton={true} />
                        </div>
                        <div className="form-row">
                            <label className="form-label" htmlFor="location">Location</label>
                            <TextBoxComponent id="location" cssClass="e-filled" placeholder="Location" width="300px" showClearButton={true} />
                        </div>
                        <ButtonComponent cssClass="e-btn" content="Sign PDF" style={{ width: '150px', textTransform: 'capitalize' }} onClick={signExistingPdf} />
                    </div>
                </div>
            </div>
            <div id="action-description" style={{ marginBottom: '10px' }}>
                <p>This sample demonstrates how to digitally sign the PDF document with the PFX certificate file. It is possible to digitally sign with X509 certificates such as .pfx files with private keys.</p>
            </div>
            <div id="description">
                <p>This sample demonstrates the digital signature validation features of the Syncfusion JavaScript PDF
                    Library.
                    It showcases how to validate existing digital signatures in PDF documents, verify signature authenticity, check
                    certificate validity, and retrieve detailed signature information. The sample demonstrates certificate chain
                    validation, timestamp verification, and signature integrity checking to ensure document security and compliance.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Digital signature validation</strong> - Verify the authenticity and integrity of digital signatures
                        in PDF documents.</li>
                    <li><strong>Certificate validation</strong> - Check the validity and chain of digital certificates used for
                        signing.</li>
                    <li><strong>Signature information retrieval</strong> - Extract detailed information about signatures including
                        signer, timestamp, and algorithm.</li>
                    <li><strong>Timestamp verification</strong> - Validate timestamp tokens to ensure signature creation time
                        authenticity.</li>
                    <li><strong>Certificate chain verification</strong> - Verify the complete chain of trust from root to signing
                        certificate.</li>
                    <li><strong>Signature integrity checking</strong> - Detect any modifications to the document after signing.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature">Digital
                        Signature</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#digital-signature-validation">Validating
                        Digital Signatures</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#long-term-validation-ltvn">Long-Term Validation (LTV)</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#remove-existing-digital-signature">RemovingExisting Digital Signature</a></li>
                </ul>

                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                        PDF Library API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                        Library Overview</a></li>
                </ul>
            </div>
            <style>{`
                .control-section { padding: 12px; }
                .card { border: 1px solid #ddd; border-radius: 4px; margin-bottom: 16px; }
                .card-title { font-weight: 600; padding: 10px 12px; border-bottom: 1px solid #eee; }
                .card-body { padding: 12px; }
                .form-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; flex-wrap: wrap; }
                .form-label { min-width: 200px; }
                .form-group label { margin-right: 16px; }
                input[type="text"], input[type="password"], input[type="file"] { width: 300px; max-width: 100%; }
                input[type="radio"] { margin-top: 16px; }
                .control-section .file-input { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border:0; }
                .file-name { color: #6b7280; width: 150px !important; }
                .note-message { color: #b00020; font-weight: 600; margin: 4px 0 12px; }
            `}</style>
        </div>
    );
};

export default DigitalSignatureFunctional;
