import * as React from 'react';
import { PdfSampleOrder } from '../pdf/config';
import { WordSampleOrder } from '../word/config';
import { ExcelSampleOrder } from '../excel/config';
import { PowerPointSampleOrder } from '../powerpoint/config';
export let samplesList: any = [
    {
        'name': 'PDF', 'type': 'update', 'category': 'Document Processing Library', 'order': '13', 'path': 'pdf', 'samples': PdfSampleOrder, 'ftName': 'pdf'
    },
    {
        'name': 'Word', 'type': 'new', 'category': 'Document Processing Library', 'order': '15', 'path': 'word', 'samples': WordSampleOrder, 'ftName': 'word'
    },
    {
        'name': 'Excel', 'type': 'new', 'category': 'Document Processing Library', 'order': '16', 'path': 'excel', 'samples': ExcelSampleOrder, 'ftName': 'excel'
    },
    {
        'name': 'PowerPoint', 'type': 'new', 'category': 'Document Processing Library', 'order': '17', 'path': 'powerpoint', 'samples': PowerPointSampleOrder, 'ftName': 'powerpoint'
    }
];