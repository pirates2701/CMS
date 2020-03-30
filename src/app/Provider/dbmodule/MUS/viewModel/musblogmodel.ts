export interface SaveBlogModel {
    MUSSiteId?: string;
    BlogName?: string;
    BlogText?: string;
    CreatedById?: string;
}

export interface editBlogModel {
    Id?: string;
    MUSSiteId?: string;
    BlogName?: string;
    BlogText?: string;
    ModifiedById?: string;
}

export interface UploadHeaderImageModel {
    SiteId?: string;
    CropperImage?: string;
    FileName?: string;
    PreviousImage?: string;
}