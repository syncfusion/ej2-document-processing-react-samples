import {  Route } from 'react-router-dom';
import * as React from 'react';
import Default from './default-functional';
import JobApplication from './job-application-functional';
import HelloWorld from './hello-world-functional';
import RTLText from './rtl-text-functional';
import BulletsAndLists from './bullets-and-lists-functional';
import MultilingualText from './multilingual-text-functional';
import TextFlow from './text-flow-functional';
import BarcodeDrawing from './barcode-drawing-functional';
import Shapes from './shapes-functional';
import ImageInsertion from './image-insertion-functional';
import ExtractImage from './extract-image-functional';
import ExtractText from './extract-text-functional';
import FindText from './find-text-functional';
import Encryption from './encryption-functional';
import DigitalSignature from './digital-signature-functional';
import DigitalSignatureValidation from './digital-signature-validation-functional';
import Redaction from './redaction-functional';
import DocumentSettings from './document-settings-functional';
import PageSettings from './page-settings-functional';
import HeaderAndFooter from './header-and-footer-functional';
import Layers from './layer-functional';
import GridDrawing from './grid-drawing-functional';
import TableCustomization from './table-customization-functional';
import Annotations from './annotations-functional';
import FormFillings from './form-fillings-functional';
import Bookmarks from './bookmarks-functional';
import MergeDocuments from './merge-documents-functional';
import SplitPDF from './split-pdf-functional';
import WatermarkPdf from './watermark-pdf-functional';
import RearrangePages from './rearrange-pages-functional';


export const pdfRoutes = (
    <>
         <Route  path='/:theme/pdf/default' Component={ Default }/>
         <Route  path='/:theme/pdf/job-application' Component={ JobApplication }/>
         <Route  path='/:theme/pdf/hello-world' Component={ HelloWorld }/>
         <Route  path='/:theme/pdf/rtl-text' Component={ RTLText }/>
         <Route  path='/:theme/pdf/bullets-and-lists' Component={ BulletsAndLists }/>
         <Route  path='/:theme/pdf/multilingual-text' Component={ MultilingualText }/>
         <Route  path='/:theme/pdf/text-flow' Component={ TextFlow }/>
         <Route  path='/:theme/pdf/barcode-drawing' Component={ BarcodeDrawing }/>
         <Route  path='/:theme/pdf/shapes' Component={ Shapes }/>
         <Route  path='/:theme/pdf/image-insertion' Component={ ImageInsertion }/>
         <Route  path='/:theme/pdf/extract-image' Component={ ExtractImage }/>
         <Route  path='/:theme/pdf/extract-text' Component={ ExtractText }/>
         <Route  path='/:theme/pdf/find-text' Component={ FindText }/>
         <Route  path='/:theme/pdf/encryption' Component={ Encryption }/>
         <Route  path='/:theme/pdf/digital-signature' Component={ DigitalSignature }/>
         <Route  path='/:theme/pdf/digital-signature-validation' Component={ DigitalSignatureValidation }/>
         <Route  path='/:theme/pdf/redaction' Component={ Redaction }/>
         <Route  path='/:theme/pdf/document-settings' Component={ DocumentSettings }/>
         <Route  path='/:theme/pdf/page-settings' Component={ PageSettings }/>
         <Route  path='/:theme/pdf/header-and-footer' Component={ HeaderAndFooter }/>
         <Route  path='/:theme/pdf/layer' Component={ Layers }/>
         <Route  path='/:theme/pdf/grid-drawing' Component={ GridDrawing }/>
         <Route  path='/:theme/pdf/table-customization' Component={ TableCustomization }/>
         <Route  path='/:theme/pdf/annotations' Component={ Annotations }/>
         <Route  path='/:theme/pdf/form-fillings' Component={ FormFillings }/>
         <Route  path='/:theme/pdf/bookmarks' Component={ Bookmarks }/>
         <Route  path='/:theme/pdf/merge-documents' Component={ MergeDocuments }/>
         <Route  path='/:theme/pdf/split-pdf' Component={ SplitPDF }/>
         <Route  path='/:theme/pdf/watermark-pdf' Component={ WatermarkPdf }/>
         <Route  path='/:theme/pdf/rearrange-pages' Component={ RearrangePages }/>

    </>
)

export const pdfCategory = {"default":{"name":"Default","category":"PDF"},"job-application":{"name":"Job Application","category":"PRODUCT SHOWCASE"},"hello-world":{"name":"Hello World","category":"GETTING STARTED"},"rtl-text":{"name":"RTL Text","category":"DRAWING TEXT"},"bullets-and-lists":{"name":"Bullets and Lists","category":"DRAWING TEXT"},"multilingual-text":{"name":"Multilingual Text","category":"DRAWING TEXT"},"text-flow":{"name":"Text Flow","category":"DRAWING TEXT"},"barcode-drawing":{"name":"Barcode Drawing","category":"GRAPHICS"},"shapes":{"name":"Shapes","category":"GRAPHICS"},"image-insertion":{"name":"Image Insertion","category":"GRAPHICS"},"extract-image":{"name":"Extract Image","category":"IMPORT AND EXPORT"},"extract-text":{"name":"Extract Text","category":"IMPORT AND EXPORT"},"find-text":{"name":"Find Text","category":"IMPORT AND EXPORT"},"encryption":{"name":"Encryption","category":"SECURITY"},"digital-signature":{"name":"Digital Signature","category":"SECURITY"},"digital-signature-validation":{"name":"Digital Signature Validation","category":"SECURITY"},"redaction":{"name":"Redaction","category":"SECURITY"},"document-settings":{"name":"Document Settings","category":"SETTINGS"},"page-settings":{"name":"Page Settings","category":"SETTINGS"},"header-and-footer":{"name":"Headers and Footers","category":"SETTINGS"},"layer":{"name":"Layers","category":"SETTINGS"},"grid-drawing":{"name":"Built-in Styles","category":"TABLES"},"table-customization":{"name":"Customization","category":"TABLES"},"annotations":{"name":"Annotations","category":"USER INTERACTIONS"},"form-fillings":{"name":"Form Fillings","category":"USER INTERACTIONS"},"bookmarks":{"name":"Bookmarks","category":"USER INTERACTIONS"},"merge-documents":{"name":"Merge Documents","category":"MODIFY DOCUMENTS"},"split-pdf":{"name":"Split PDF","category":"MODIFY DOCUMENTS"},"watermark-pdf":{"name":"Watermark PDF","category":"MODIFY DOCUMENTS"},"rearrange-pages":{"name":"Rearrange Pages","category":"MODIFY DOCUMENTS"},"defaultSample":"pdf/default"}