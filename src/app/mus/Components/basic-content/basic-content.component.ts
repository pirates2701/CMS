import { Component, OnInit, ViewChild, TemplateRef, ElementRef, ViewEncapsulation } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { MusServiceService } from '../../services/mus-service.service';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { MUSBasicContentModel, ContentsModel, AddContentsModel, UpdateContentModel, DeleteContentModel, ActiveDeActiveModel, SequanceChangeModel } from '../../ViewModel/uploadPhotoVideo';
import { ToastrService } from 'ngx-toastr';
import { smallDialogComponent } from '../../../components/Dialog/small-dialog/small-dialog.component';
import { Router } from '@angular/router';
import { element } from 'protractor';
declare var $;

@Component({
  selector: 'app-basic-content',
  templateUrl: './basic-content.component.html',
  styleUrls: ['./basic-content.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class BasicContentComponent implements OnInit {

  basicContentForm: FormGroup;
  musBasicContentModel: MUSBasicContentModel = {};
  contentListModel: ContentsModel[];
  addContentsModel: AddContentsModel = {};
  updateContentModel: UpdateContentModel = {};
  deleteContentModel: DeleteContentModel = {};
  activeDeActiveModel: ActiveDeActiveModel = {};
  sequanceChangeModel: SequanceChangeModel = {};
  contentId: string;
  isContentEdit = false;
  activeDeActive: string;
  dragRowId: string;
  dropRowNumber: number;
  columnSize: number;

  mainDiv: HTMLDivElement;
  footer: HTMLDivElement;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  @ViewChild('copyPopUp') diagCopy: smallDialogComponent;
  @ViewChild('activatePopup') diagActiveDeActive: smallDialogComponent;
  // @ViewChild('footer') footer: ElementRef;

  options =
    {
      placeholder: "Edit Me",
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.appSettingService.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.appSettingService.getBaseUrl() + 'MUS/FroalaFileUpload',
      paragraphMultipleStyles: false,
      pastePlain: true,
      requestWithCORS: false,

      toolbarButtons: ['fullscreen',
        'bold',
        'italic',
        'underline',
        //'strikeThrough',
        //'subscript',
        //'superscript',
        '|',
        'fontFamily',
        'fontSize',
        'color',
        // 'textColor',
        //'backgroundColor',
        //'inlineClass',
        'inlineStyle',
        'paragraphStyle',
        'lineHeight',
        '|',
        //'paragraphFormat',
        'align',
        'formatOL',
        'formatUL',
        'outdent',
        'indent',
        'quote',
        '-',
        'insertLink',
        'insertImage',
        'insertVideo',
        'embedly',
        //'insertFile',
        'insertTable',
        '|',
        //'emoticons',
        'fontAwesome',
        'specialCharacters',
        'insertHR',
        'selectAll',
        'clearFormatting',
        '|',
        'print',
        //'getPDF',
        'spellChecker',
        'help',
        'html',
        '|',
        'undo',
        'redo'],

      fontFamily: {
        'Arial,Helvetica,sans-serif': 'Arial',
        'Georgia,serif': 'Georgia',
        'Impact,Charcoal,sans-serif': 'Impact',
        'Tahoma,Geneva,sans-serif': 'Tahoma',
        "'Times New Roman',Times,serif": 'Times New Roman',
        'Verdana,Geneva,sans-serif': 'Verdana',
        "Roboto,sans-serif": 'Roboto',
        "Oswald,sans-serif": 'Oswald',
        "Montserrat,sans-serif": 'Montserrat',
        "Proxima Nova Rg": 'Proxima Nova',
        "'Open Sans Condensed',sans-serif": 'Open Sans Condensed'
      },
      inlineStyles: {
        'Style 1': 'font-weight: normal; font-style: italic;',
        'Style 2': 'font-weight: normal; font-style: italic; color: #2daae1;',
        'Style 3': 'font-weight: bold;',
        'Style 4': 'text-transform: uppercase;',
        'Style 5': 'text-transform: uppercase; color: #2daae1; font-weight: bold; letter-spacing: 0.3px;',
        'Style 6': 'font-weight: bold; font-style: italic; letter-spacing: 0.3px;',
        'Style 7': 'padding: 5px 10px; background: #f2f2f2; border: 1px solid #ddd; border-radius: 5px;',
        // 'Big Red': 'font-size: 20px; color: red;',
        // 'Small Blue': 'font-size: 14px; color: blue;',
      },
      paragraphStyles: {
        style1: 'Normal',
        style2: 'No Spacing',
        style3: 'Paragraph 1',
        style4: 'Paragraph 2',
        style11: 'Paragraph 3',
        style5: 'Title',
        style6: 'Subtitle',
        style7: 'Quote',
        style8: 'Intense Quote',
        style9: 'List Paragraph',
        style10: 'Code',
        // 'fr-text-gray': 'Gray',
        // 'fr-text-bordered': 'Bordered',
        // 'fr-text-spaced': 'Spaced',
        // 'fr-text-uppercase': 'Uppercase'
      },
      lineHeights: {
        Default: '',
        Single: '1',
        '1.10': '1.10',
        '1.15': '1.15',
        '1.20': '1.20',
        '1.25': '1.25',
        '1.30': '1.30',
        '1.35': '1.35',
        '1.40': '1.40',
        '1.45': '1.45',
        '1.50': '1.50',
        '1.75': '1.75',
        Double: '2'
      },
      imageInsertButtons:
        ['imageBack', '|', 'imageUpload', 'imageByURL'],
      
    }

  constructor(private fb: FormBuilder,
    private toastr: ToastrService,
    private router: Router,
    private spinnerService: Ng4LoadingSpinnerService,
    private appSettingService: AppSettingsService,
    private musService: MusServiceService) {
    this.initialize();
  }

  ngOnInit() {
    this.musService.componentMethodCallSource.next({ color: 'none' });
    this.mainDiv = document.createElement('div');
    this.footer = document.createElement('div');
    this.spinnerService.show();
    this.GetMUSContents();
  }

  initialize() {
    this.basicContentForm = this.fb.group({
      title: ['', Validators.required],
      basicContentText: ['', Validators.required],
      showColumn: [1],
      height: [250, Validators.required],
      RMargin: [2, Validators.required],
      LMargin: [2, [Validators.required, Validators.min(2)]]
    });
  }

  Footer(elem: ContentsModel) {

    this.footer = document.createElement("div");
    this.footer.classList.add("basic-content-ftr");
    var list = document.createElement("ul");

    var edit = document.createElement("li");
    edit.classList.add("fa", "fa-edit");
    edit.id = 'edit' + elem.ContentId;


    var copy = document.createElement('li');
    copy.classList.add("fa", "fa-files-o");
    copy.id = 'copy1' + elem.ContentId;


    var del = document.createElement('li');
    del.classList.add("fa", "fa-trash");
    del.id = 'del1' + elem.ContentId;

    var active = document.createElement('li');
    active.id = 'act1' + elem.ContentId;

    var Span = document.createElement('span');
    Span.innerHTML = elem.ActiveDeAvtive;
    active.appendChild(Span);

    
    // var drag = document.createElement('li');
    // drag.classList.add("fa", "fa-arrows-alt","visible-xs");
    // drag.id = 'drag' + elem.ContentId;


    var see = document.createElement('li');
    see.id = 'see1' + elem.ContentId;

    var SpanSee = document.createElement('span');
    SpanSee.innerHTML = "See Full Page";
    see.appendChild(SpanSee);


    list.appendChild(edit);
    list.appendChild(copy);
    list.appendChild(del);
    list.appendChild(active);
    // list.appendChild(drag);
    list.appendChild(see);
    this.footer.appendChild(list);
  }


  GetMUSContents() {
    this.musService.GetMUSContents(this.appSettingService.getBaseUrl() + 'MUS/GetMUSContents?musSiteId=' + localStorage.getItem('musSiteId')).subscribe(response => {

      this.contentListModel = [];
      this.contentListModel = response.responseData;
      while (this.mainDiv.hasChildNodes()) {
        this.mainDiv.removeChild(this.mainDiv.lastChild);
      }

      this.contentListModel.forEach((elem, i) => {
        if (i > 0) {
          if (elem.ShowColumn == this.contentListModel[i - 1].ShowColumn) {
            if (elem.ShowColumn == 2) {

              var smallcol = document.createElement("div");
              smallcol.id = elem.ContentId;
              smallcol.classList.add("col-sm-6");
              smallcol.draggable = true;

              var testa = document.createElement("a");
              testa.setAttribute('href', 'javascript:void(0)');

              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2");

              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");

              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body');
              bodyParent.style.height = elem.Height;
              bodyParent.style.paddingLeft = elem.LeftMargin;
              bodyParent.style.paddingRight = elem.RightMargin;

              var body = document.createElement("div");
              body.classList.add("fr-view");

              const heading = document.createElement("h6");
              heading.innerText = elem.Title;
              head.appendChild(heading);

              body.innerHTML = elem.ContentText;

              bodyParent.appendChild(body);

              card.appendChild(head);
              card.appendChild(bodyParent);
              this.Footer(elem);
              card.appendChild(this.footer);
              card.appendChild(testa);
              smallcol.appendChild(card);


              this.mainDiv.lastChild.appendChild(smallcol);

              // this.mainDiv.appendChild(smallcolrow);

            } else {
              var smallcol = document.createElement("div");
              smallcol.id = elem.ContentId;
              smallcol.classList.add("col-sm-12", "newclass");
              smallcol.draggable = true;

              var testa = document.createElement("a");
              testa.setAttribute('href', 'javascript:void(0)');

              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2");
              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");

              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
              bodyParent.style.height = elem.Height;
              bodyParent.style.paddingLeft = elem.LeftMargin;
              bodyParent.style.paddingRight = elem.RightMargin;

              var body = document.createElement("div");
              body.classList.add("fr-view");

              const heading = document.createElement("h6");
              heading.innerText = elem.Title
              head.appendChild(heading);
              body.innerHTML = elem.ContentText;
              this.mainDiv.lastChild.appendChild(smallcol);

              bodyParent.appendChild(body);
              card.appendChild(head);
              card.appendChild(bodyParent);
              this.Footer(elem);
              card.appendChild(this.footer);
              card.appendChild(testa);
              smallcol.appendChild(card);

            }
          } else {
            let smallcolrow = document.createElement('div');
            smallcolrow.classList.add('row');
            if (elem.ShowColumn == 2) {
              var smallcol = document.createElement("div");
              smallcol.id = elem.ContentId;
              smallcol.classList.add("col-sm-6");
              smallcol.draggable = true;

              var testa = document.createElement("a");
              testa.setAttribute('href', 'javascript:void(0)');

              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow","mt-2");

              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");

              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body');
              bodyParent.style.height = elem.Height;
              bodyParent.style.paddingLeft = elem.LeftMargin;
              bodyParent.style.paddingRight = elem.RightMargin;

              var body = document.createElement("div");
              body.classList.add("fr-view");

              const heading = document.createElement("h6");
              heading.innerText = elem.Title;
              head.appendChild(heading);

              body.innerHTML = elem.ContentText;
              bodyParent.appendChild(body);
              card.appendChild(head);
              card.appendChild(bodyParent);
              this.Footer(elem);
              card.appendChild(this.footer);
              card.appendChild(testa);
              smallcol.appendChild(card);
              smallcolrow.appendChild(smallcol);

            } else {
              var smallcol = document.createElement("div");
              smallcol.id = elem.ContentId;
              smallcol.classList.add("col-sm-12","newclass");
              smallcol.draggable = true;

              var testa = document.createElement("a");
              testa.setAttribute('href', 'javascript:void(0)');

              var card = document.createElement("div");
              card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2");

              var head = document.createElement("div");
              head.classList.add("basic-content-hdr");

              const bodyParent = document.createElement("div");
              bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
              bodyParent.style.height = elem.Height;
              bodyParent.style.paddingLeft = elem.LeftMargin;
              bodyParent.style.paddingRight = elem.RightMargin;

              var body = document.createElement("div");
              body.classList.add("fr-view");

              const heading = document.createElement("h6");
              heading.innerText = elem.Title
              head.appendChild(heading);
              body.innerHTML = elem.ContentText;
              bodyParent.appendChild(body);
              card.appendChild(head);
              card.appendChild(bodyParent);
              this.Footer(elem);
              card.appendChild(this.footer);
              card.appendChild(testa);
              smallcol.appendChild(card);
              smallcolrow.appendChild(smallcol);

            }
            this.mainDiv.appendChild(smallcolrow);
          }

        } else {
          let smallcolrow = document.createElement("div");
         
          smallcolrow.classList.add('row');
          if (elem.ShowColumn == 2) {
            var smallcol = document.createElement("div");
            smallcol.classList.add("col-sm-6");
            smallcol.id = elem.ContentId;
            smallcol.draggable = true;

            var testa = document.createElement("a");
            testa.setAttribute('href', 'javascript:void(0)');

            var card = document.createElement("div");
            card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2");

            var head = document.createElement("div");
            head.classList.add("basic-content-hdr");

            const bodyParent = document.createElement("div");
            bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
            bodyParent.style.height = elem.Height;
            bodyParent.style.paddingLeft = elem.LeftMargin;
            bodyParent.style.paddingRight = elem.RightMargin;

            var body = document.createElement("div");
            body.classList.add("fr-view");

            // title heading class
            const heading = document.createElement("h6");
            heading.innerText = elem.Title;
            head.appendChild(heading);

            body.innerHTML = elem.ContentText;
            bodyParent.appendChild(body);
            card.appendChild(head);
            card.appendChild(bodyParent);
            this.Footer(elem);
            card.appendChild(this.footer);
            card.appendChild(testa);
            smallcol.appendChild(card);

            smallcolrow.appendChild(smallcol);
          } else {
            var smallcol = document.createElement("div");
            smallcol.id = elem.ContentId;
            smallcol.classList.add("col-sm-12","newclass");
            smallcol.draggable = true;

            var testa = document.createElement("a");
            testa.setAttribute('href', 'javascript:void(0)');

            var card = document.createElement("div");
            card.classList.add("basic-content-bx", "white-bx-shadow", "mt-2");

            var head = document.createElement("div");
            head.classList.add("basic-content-hdr");

            const bodyParent = document.createElement("div");
            bodyParent.classList.add('basic-content-bdy', 'margin-img-portion-only','cstm-content-body')
            bodyParent.style.height = elem.Height;
            bodyParent.style.paddingLeft = elem.LeftMargin;
            bodyParent.style.paddingRight = elem.RightMargin;

            var body = document.createElement("div");
            body.classList.add("fr-view");

            const heading = document.createElement("h6");
            heading.innerText = elem.Title;
            head.appendChild(heading);
            body.innerHTML = elem.ContentText;
            bodyParent.appendChild(body);
            card.appendChild(head);
            card.appendChild(bodyParent);
            this.Footer(elem);
            card.appendChild(this.footer);
            card.appendChild(testa);
            smallcol.appendChild(card);
            smallcolrow.appendChild(smallcol);

          }
          this.mainDiv.appendChild(smallcolrow);

        }

        setTimeout(() => {

          const btnEd = document.getElementById('edit' + elem.ContentId);
          if(btnEd){
            btnEd.addEventListener('click', (() => this.editContent(elem)) as EventListener)
          }

          const btnCop = document.getElementById('copy1' + elem.ContentId);
          if(btnCop){
          btnCop.addEventListener('click', (() => this.copyContent(elem.ContentId)) as EventListener)
          }

          const btnDel = document.getElementById('del1' + elem.ContentId);
          if(btnDel){
            btnDel.addEventListener('click', (() => this.DeleteContent(elem.ContentId)) as EventListener)
          }
          
          const btnAct = document.getElementById('act1' + elem.ContentId);
          if(btnAct){
            btnAct.addEventListener('click', (() => this.openActivePopup(elem)) as EventListener)
          }

          const btnRead = document.getElementById('see1' + elem.ContentId);
          if(btnRead ){
            btnRead.addEventListener('click', (() => this.readmore(elem.ContentId, elem.TitleDash)) as EventListener);
          }
         
          const btnDrop = document.getElementById(elem.ContentId);
          if(btnDrop){
            btnDrop.addEventListener('drop', (() => this.onDrop(event, elem)) as EventListener);
          }
         
          const btnDrag = document.getElementById(elem.ContentId);
          if(btnDrag){
            btnDrag.addEventListener('drag', (() => this.onDragStart(elem.ContentId, elem.RowNumber, elem.ShowColumn)) as EventListener);
          }
         
          const drOver = document.getElementById(elem.ContentId);
          if(drOver){
            drOver.addEventListener('dragover', (() => this.allowDrop(event)) as EventListener);
          }
          
        }, 1000);

      })
      Array.from(this.mainDiv.childNodes).forEach((element, i) => {
        if (element.childNodes.length == 1 && element.childNodes[0].parentElement.firstElementChild.className == 'col-sm-6') {
          element.childNodes[0].parentElement.classList.add('extraclass');

        }
        else if (element.childNodes.length > 1 && element.childNodes[0].parentElement.firstElementChild.className == 'col-sm-6') {
          element.childNodes[0].parentElement.classList.add('coloumn-css');
        }
      });


      this.spinnerService.hide();
    }, err => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }


  AddMUSContents() {
    if (this.basicContentForm.valid) {
      this.spinnerService.show();
      this.addContentsModel.MUSSiteId = localStorage.getItem('musSiteId');
      this.addContentsModel.Title = this.basicContentForm.value.title;
      this.addContentsModel.TitleDash = this.basicContentForm.value.title.replace(/\s/g, "-");
      this.addContentsModel.Contents = this.basicContentForm.value.basicContentText;
      this.addContentsModel.CreatedById = localStorage.getItem("LoginUserId");
      this.addContentsModel.ShowColumn = parseInt(this.basicContentForm.value.showColumn);
      this.addContentsModel.Height = this.basicContentForm.value.height;
      this.addContentsModel.LeftMargin = this.basicContentForm.value.LMargin;
      this.addContentsModel.RightMargin = this.basicContentForm.value.RMargin;

      this.musService.AddMUSContents(this.appSettingService.getBaseUrl() + 'MUS/AddMUSContents', this.addContentsModel).subscribe(response => {
        if (response.StatusCode == 207) {
          this.toastr.error('Title Already Exist. Please Enter A Different Title!');
          this.spinnerService.hide();
        }
        else if (response.StatusCode == 200) {
          this.toastr.success('Content saved successfully!');
          this.initialize();
          this.GetMUSContents();
        
        }

      }, err => {
        this.toastr.error('Something went wrong');
        this.spinnerService.hide();
      });
    }
    else {
      this.toastr.warning('Please fill the required field.');
    }
  }

  LeftMargin(event: any) {
    let Lmargin = this.basicContentForm.value.LMargin;
    if (Lmargin < 2) {
      this.toastr.error('Left Margin should be greater than or equal to 2%.');
      var formvalue = this.basicContentForm.value;
      this.basicContentForm = this.fb.group({
        title: [formvalue.title, Validators.required],
        basicContentText: [formvalue.basicContentText, Validators.required],
        showColumn: [formvalue.showColumn],
        height: [formvalue.height, Validators.required],
        RMargin: [formvalue.RMargin, Validators.required],
        LMargin: [2, [Validators.required, Validators.min(10)]]
      });
      event.preventDefault();
    }
  }


  RightMargin(event: any) {
    let Rmargin = this.basicContentForm.value.RMargin;
    if (Rmargin < 2) {
      this.toastr.error('Right Margin should be greater than or equal to 2%.');
      var formvalue = this.basicContentForm.value;
      this.basicContentForm = this.fb.group({
        title: [formvalue.title, Validators.required],
        basicContentText: [formvalue.basicContentText, Validators.required],
        showColumn: [formvalue.showColumn],
        height: [formvalue.height, Validators.required],
        RMargin: [2, Validators.required],
        LMargin: [formvalue.LMargin, [Validators.required, Validators.min(2)]]
      });
      event.preventDefault();
    }
  }

  UpdateMUSContents() {
    if (this.basicContentForm.valid) {
      this.spinnerService.show();
      this.updateContentModel.MUSSiteId = localStorage.getItem('musSiteId');
      this.updateContentModel.ContentId = this.contentId;
      this.updateContentModel.Title = this.basicContentForm.value.title;
      this.updateContentModel.TitleDash = this.basicContentForm.value.title.replace(/\s/g, "-");
      this.updateContentModel.ContentText = this.basicContentForm.value.basicContentText;
      this.updateContentModel.UserId = localStorage.getItem("LoginUserId");
      this.updateContentModel.ShowColumn = parseInt(this.basicContentForm.value.showColumn);
      this.updateContentModel.Height = this.basicContentForm.value.height;
      this.updateContentModel.LeftMargin = this.basicContentForm.value.LMargin;
      this.updateContentModel.RightMargin = this.basicContentForm.value.RMargin;

      this.musService.UpdateMUSContents(this.appSettingService.getBaseUrl() + 'MUS/UpdateMUSContents', this.updateContentModel).subscribe(response => {
        if (response.StatusCode == 207) {
          this.toastr.error('Title Already Exist. Please Enter A Different Title!');
          this.spinnerService.hide();
        }
        else if (response.StatusCode == 200) {
          this.toastr.success('Content updated successfully!!!.');
          this.isContentEdit = false;
          this.initialize();
          this.GetMUSContents();
        }

      }, err => {
        this.toastr.error('Something went wrong');
        this.spinnerService.hide();
      });
    }
    else {
      this.toastr.warning('Please fill the required field!');
    }
  }

  editContent(contentdetails) {
    this.isContentEdit = true;
    this.contentId = contentdetails.ContentId;
    let height = contentdetails.Height.replace('PX', '');
    let RMargin = contentdetails.RightMargin.replace('%', '');
    let LMargin = contentdetails.LeftMargin.replace('%', '')
    this.basicContentForm = this.fb.group({
      title: [contentdetails.Title, Validators.required],
      basicContentText: [contentdetails.ContentText, Validators.required],
      showColumn: [contentdetails.ShowColumn],
      height: [height, Validators.required],
      RMargin: [RMargin, Validators.required],
      LMargin: [LMargin, Validators.required]
    });
    scroll(0, 0);
    // this.scroll(contentdivId);
  }

  DeleteContent(id) {
    this.contentId = id;
    this.diagLoginDelete.openDialog();
  }

  Yes() {
    this.spinnerService.show();
    this.deleteContentModel.ContentId = this.contentId;
    this.deleteContentModel.UserId = localStorage.getItem("LoginUserId");
    this.musService.DeleteMUSContents(this.appSettingService.getBaseUrl() + 'MUS/DeleteMUSContents', this.deleteContentModel).subscribe(data => {
      if (data.StatusCode == 200) {
        this.diagLoginDelete.onNoClick();
        this.GetMUSContents();
        this.toastr.success("Content deleted Successfully!!!");

      }
      else {
        this.toastr.error("Error Something went wrong !!!");
        this.spinnerService.hide();
      }
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  No() {
    this.diagLoginDelete.onNoClick();
    this.diagCopy.onNoClick();
    this.diagActiveDeActive.onNoClick();
  }

  scroll(el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }

  copyContent(id) {
    this.contentId = id;
    this.diagCopy.openDialog();
  }

  copyContentSave() {
    debugger
    this.spinnerService.show();
    this.deleteContentModel.ContentId = this.contentId;
    this.deleteContentModel.UserId = localStorage.getItem("LoginUserId");
    this.musService.CopyBasicContent(this.appSettingService.getBaseUrl() + 'MUS/CopyBasicContent', this.deleteContentModel).subscribe(data => {
      debugger;
      if (data.StatusCode == 200) {
        this.diagLoginDelete.onNoClick();
        this.GetMUSContents();
        this.toastr.success("Content copy Successfully!!!");
      }
      else {
        this.toastr.error("Error Something went wrong!!!");
        this.spinnerService.hide();
      }
    }, error => {
      this.toastr.error('Something went wrong');
      this.spinnerService.hide();
    });
  }

  openActivePopup(item) {
    this.contentId = item.ContentId;
    this.activeDeActive = item.IsActive === true ? 'De-activate' : 'Active';
    this.diagActiveDeActive.openDialog();
  }

  ActiveDeActiveContents() {
    this.spinnerService.show();
    this.activeDeActiveModel.ContentId = this.contentId;
    this.activeDeActiveModel.UserId = localStorage.getItem("LoginUserId");
    this.musService.ActiveDeActiveContents(this.appSettingService.getBaseUrl() + 'MUS/ActiveDeActiveContents', this.activeDeActiveModel).subscribe(data => {
      if (data.StatusCode == 200) {
        this.diagActiveDeActive.onNoClick();
        this.GetMUSContents();
        this.toastr.success("Content " + this.activeDeActive + " Successfully!!!");
      }
      else {
        this.toastr.error("Error Something went wrong !!!");
        this.spinnerService.hide();
      }
    }, error => {
      this.toastr.error('Something went wrong!!!');
      this.spinnerService.hide();
    });
  }


  onDragStart(data, rowindex, ShowColumn) {
    debugger;
    if (ShowColumn === 1) {
      document.getElementById(data).classList.remove("col-sm-12");
      document.getElementById(data).classList.add('col-sm-12', 'cssClass');
    }
    else if (ShowColumn === 2) {
      document.getElementById(data).classList.remove("col-sm-6");
      document.getElementById(data).classList.add('col-sm-6', 'cssClass');
    }
    this.dragRowId = data;
    this.dropRowNumber = rowindex;
    this.columnSize = ShowColumn;
  }

  onDrop(event, data) {
  
    if (data.ShowColumn === 1) {
      document.getElementById(this.dragRowId).classList.remove("col-sm-12", "cssClass");
      document.getElementById(this.dragRowId).classList.add('col-sm-12');
    }
    else if (data.ShowColumn === 2) {
      document.getElementById(this.dragRowId).classList.remove("col-sm-6", "cssClass");
      document.getElementById(this.dragRowId).classList.add('col-sm-6');
    }
    this.sequanceChangeModel.DragRowId = this.dragRowId;
    this.sequanceChangeModel.DragRowNumber = this.dropRowNumber;
    this.sequanceChangeModel.DropRowId = event.currentTarget.id;
    this.sequanceChangeModel.DropRowNumber = data.RowNumber;
    this.sequanceChangeModel.DragShowColumn = this.columnSize;
    this.sequanceChangeModel.DropShowColumn = data.ShowColumn;
    if (this.dragRowId !== event.currentTarget.id) {
      this.spinnerService.show();
      this.musService.SequenceChangeOfContent(this.appSettingService.getBaseUrl() + 'MUS/SequenceChangeOfContent', this.sequanceChangeModel).subscribe(data => {
        if (data.StatusCode == 200) {
          this.diagLoginDelete.onNoClick();
          this.GetMUSContents();
        }
        else {
          this.toastr.error("Error Something went wrong !!!");
          this.spinnerService.hide();
        }
      }, error => {
        this.toastr.error('Something went wrong');
        this.spinnerService.hide();
      });
      let dataTransfer = event.dataTransfer.getData('data');
    }
    event.preventDefault();
  }

  allowDrop(event) {
    event.preventDefault();
  }

  readmore(id, title) {
    localStorage.removeItem('isViewPage');
    localStorage.setItem('isContent', 'true');
    localStorage.setItem('contentId', id);
    // title =  (title.replace(/\s/g , "-"));
    this.router.navigate(['/mus-module/readmorecontent/' + id, title]);
  }
}
