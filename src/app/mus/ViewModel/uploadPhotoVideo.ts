export interface MUSImageVideoModel {
    providerUserId?: string;
    MUSSiteId?: string;
    image?: string;
    video?: string;
    previousImage?: string;
    IsVideoDisplay?: boolean;
}

export interface MUSBasicContentModel {
    BasicContentText?: string;
    MUSSiteId?: string;
    providerUserId?: String;
}

export interface UploadHeaderImage {
    MUSSiteId?: string;
    image?: string;
    providerUserId?: string;
    IsImageDisplay?: boolean;
    FullWidth?: boolean;
    FullHeight?: boolean;
}

export interface ContentsModel {
    ContentId?: string;
    Title?: string;
    TitleDash?: string;
    ContentText?: string;
    IsActive?: boolean;
    ActiveDeAvtive?: string;
    RowNumber?: number;
    ShowColumn?: number;
    Height?: string;
    RightMargin? : string;
    LeftMargin? : string;
    DomainName? : string;
    BlockCount? :number;
    // RowCount? : string;
}

export interface AddContentsModel {
    MUSSiteId?: String;
    Title?: String;
    TitleDash?: String;
    Contents?: string;
    CreatedById?: string;
    ShowColumn?: number;
    Height?: number;
    RightMargin? : number;
    LeftMargin? : number;
}

export interface UpdateContentModel {
    ContentId?: string;
    Title?: string;
    TitleDash?: String;
    ContentText?: string;
    UserId?: string;
    ShowColumn?: number
    Height?: number;
    RightMargin? : number;
    LeftMargin? : number;
    MUSSiteId?: String;
}

export interface DeleteContentModel {
    ContentId?: string;
    UserId?: string;
}

export interface ActiveDeActiveModel {
    ContentId?: string;
    UserId?: string;
}

export interface SequanceChangeModel {
    DragRowId?: string;
    DragRowNumber?: number;
    DropRowId?: string;
    DropRowNumber?: number;
    DragShowColumn?: number;
    DropShowColumn?: number;
}

export interface HeaderContentModel {
    HeaderContentText?: string;
    MusSiteId?: string;
   IsContentDisplay?: boolean;
}

export interface SelectedColorModel {
    SiteId?: string;
    SelectedColor?: string;
}

export interface MUSModelForTitle{
    ContentId?:string;
    Title?:string;
    DomainName? : string;
}

export interface SEODetailModel {
    Title?: string;
    MusSiteId?: string;
    Description?: string;
}