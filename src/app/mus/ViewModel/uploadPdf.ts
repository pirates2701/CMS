export interface MusUploadPdfModel {
    ProviderUserId?: string;
    MusSiteId?: string;
    PdfList?: MusPdfList;
}

export interface MusPdfList {
    PdfName?: string;
    PdfPath?: string;
    isNew?: boolean;
}

export interface DeletePdfRecordModel {
    Id?: string;
}

export interface UpdatePdfModel {
    PdfId?: string;
    Name?: string;
    ProviderUserId?: string;
}