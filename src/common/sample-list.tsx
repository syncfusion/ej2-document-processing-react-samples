import * as React from 'react';
import { PdfSampleOrder } from '../pdf/config';
import { ExcelSampleOrder } from '../excel/config';
import { WordSampleOrder } from '../word/config';
import { PowerPointSampleOrder } from '../powerpoint/config';
export let samplesList: any = [
    {
        'name': 'PDF', 'category': 'Document Processing Library', 'type': 'update', 'order': '01', 'path': 'pdf', 'samples': PdfSampleOrder, 'ftName': 'pdf'
    },
    {
        'name': 'EXCEL', 'category': 'Document Processing Library', 'type': 'new', 'order': '02', 'path': 'excel', 'samples': ExcelSampleOrder, 'ftName': 'excel'
    },
    {
        'name': 'WORD', 'category': 'Document Processing Library', 'type': 'new', 'order': '03', 'path': 'word', 'samples': WordSampleOrder, 'ftName': 'word'
    },
    {
        'name': 'POWERPOINT', 'category': 'Document Processing Library', 'type': 'new', 'order': '04', 'path': 'powerpoint', 'samples': PowerPointSampleOrder, 'ftName': 'powerpoint'
    }
];