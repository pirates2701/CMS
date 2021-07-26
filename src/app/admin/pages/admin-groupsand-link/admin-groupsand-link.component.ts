import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { AppSettingsService } from '../../../Services/App-settings.Service';
import { AdminService } from '../../../Services/AdminService';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { AddStripeCoupon, AddGroupPractices, ActivateDeactivateGroupPractices, EditGroupPractices } from '../../../Models/AdminModel';
import { MatTableDataSource, MatPaginator, MatSort, MatSortHeader } from '@angular/material';
@Component({
  selector: 'app-admin-groupsand-link',
  templateUrl: './admin-groupsand-link.component.html',
  styleUrls: ['./admin-groupsand-link.component.scss']
})
export class AdminGroupsandLinkComponent implements OnInit {
  CouponDuration: boolean;
  AddStripeCouponForm: FormGroup;
  AddStripeCoupon: AddStripeCoupon;
  AddGroupPractices: AddGroupPractices;
  AddGroupPracticesForm: FormGroup;
  GroupList = [];
  ELEMENT_DATA: any[];
  dataSource: any;
  pagelength: any = true;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  GroupName: FormControl;
  GroupLink: FormControl;
  GroupDescription: FormControl;
  duration_in_months: FormControl;
  displayedColumns = ['GroupName', 'GroupLink', 'GroupDescription', 'Action'];
  //payLoad = '';
  UserId = localStorage.getItem("LoginUserId");
  ActivateDeactivateGroupPractices: ActivateDeactivateGroupPractices = {};
  EditGroupPracticesModel: EditGroupPractices = {};
  GroupId: string;
  ShowAdd: boolean;
  ShowUpdate: boolean;
  options =
    {
      placeholder: "Edit Me",
      key: 'oE4B3D1C2G2B1rA1C7A6D6E1D4F4E1C10A6euiyzqqtigqeuD-8hxA-21cdbB-9H5lC-7G-7==',
      imageUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaImageUpload',
      videoUploadURL: this.setting.getBaseUrl() + 'ManageTags/FroalaVideoUpload',
      fileUploadURL: this.setting.getBaseUrl() + 'MUS/FroalaFileUpload',
      paragraphMultipleStyles: false,
      pastePlain: true,
      requestWithCORS: false,
      
      //attribution: false,
      toolbarButtons: ['fullscreen',
        'bold',
        'italic',
        'underline',
        '|',
        'fontFamily',
        'fontSize',
        'color',
        'inlineStyle',
        'paragraphStyle',
        'lineHeight',
        '|',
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
        'insertTable',
        '|',
        'fontAwesome',
        'specialCharacters',
        'insertHR',
        'selectAll',
        'clearFormatting',
        '|',
        'print',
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
        style10: 'Code'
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
      }
    }
  constructor(private fb: FormBuilder, private AdminService: AdminService, private setting: AppSettingsService, private spinnerService: Ng4LoadingSpinnerService, private toastr: ToastrService, private router: Router, private toaster: ToastrService) {
    this.initialize();
    this.createForm();
    this.GetGroupList();
    this.ShowAdd = true;
    this.ShowUpdate = false;
  }

  ngOnInit() {
  }

  initialize() {

    // this.AddStripeCouponForm = this.fb.group({
    //   CouponCode: ['', Validators.required],
    //   AmountOff: ['', Validators.required],
    //   CouponDuration: ['', Validators.required],
    //   duration_in_months: ['', [Validators.required, Validators.maxLength(2)]],
    // });
    this.GroupName = new FormControl('', Validators.required);
    this.GroupLink = new FormControl('', Validators.required);
    this.GroupDescription = new FormControl('', Validators.required);
    //this.duration_in_months=new FormControl('', Validators.required);
  }
  createForm() {
    this.AddGroupPracticesForm = new FormGroup({

      GroupName: this.GroupName,
      GroupLink: this.GroupLink,
      GroupDescription: this.GroupDescription,
      //duration_in_months:this.duration_in_months

    });
  }

  formControlValueChanged() {
    const monthsControl = this.AddStripeCouponForm.get('duration_in_months');
    // this.AddStripeCouponForm.get('duration_in_months').valueChanges.subscribe(
    //   (CouponDuration: boolean) => {
    //     console.log(CouponDuration);
    if (this.CouponDuration == true) {
      monthsControl.setValidators([Validators.required]);
    }
    else if (this.CouponDuration == false) {
      monthsControl.clearValidators();
    }
    monthsControl.updateValueAndValidity();
    // }
    // );
  }

  public applySelectFilter(event) {
    // This is to reset dropdown filter to empty/no filter
    if (event.value == "repeating") {
      //event.value = '';
      this.CouponDuration = true;
    }
    else {
      this.CouponDuration = false;
    }

  }
  initalizeModel() {
    this.AddGroupPractices = {
      GroupName: null,
      GroupLink: null,
      GroupDescription: null,
      //duration_in_months:null
    };
    //this.ActivateDeactivateGroupPractices={};
  }
  AddGroupPracticesFormSubmit(model) {
    var obj: any = {};
    this.initalizeModel();
    if (this.AddGroupPracticesForm.valid == true) {
      this.AddGroupPractices.GroupName = model.GroupName;
      this.AddGroupPractices.GroupLink = model.GroupLink;
      this.AddGroupPractices.GroupDescription = model.GroupDescription;
      this.AddGroupPractices.UserId = this.UserId;//'00000000-0000-0000-0000-000000000000';
      //this.PaymentList.push(this.AddGroupPractices)
      this.GetGroupList();
      //this.AddStripeCoupon.duration_in_months=model.duration_in_months;
      this.spinnerService.show();
      this.AdminService.AddGroupPractices(this.setting.getBaseUrl() + 'ManageUser/AddGroupPractices', this.AddGroupPractices).subscribe(

        data => {
          if (data.StatusCode == 200) {
            this.spinnerService.hide();
            this.toastr.success("Group added Successfully");
            this.AddGroupPracticesForm.reset();
            //this.AddGroupPracticesForm.controls.GroupName.setValue(' ');

            this.GroupList = [];
            this.GetGroupList();
            window.scrollTo(350, 350);
          }
          else {
            this.spinnerService.hide();
            this.toastr.error("Something went wrong!!!");
          }
        },
        error => {
        }
      );
    }
    else {
      this.spinnerService.hide();
      this.toastr.error("Please fill the required fields");
    }
  }
  //Grid start
  ngAfterViewInit() {
    if (this.sort == undefined) {
      this.dataSource.sort = this.sort;
    }
  }
  GetGroupList() {
    this.AdminService.GetGroupPractices(this.setting.getBaseUrl() + 'ManageUser/GetGroupPractices').subscribe(response => {
      response.data.GetGroupPracticesList.forEach(element => {

        this.GroupList.push(element)
      });
      this.ELEMENT_DATA = this.GroupList;
      this.dataSource = new MatTableDataSource<AddGroupPractices>(this.ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.spinnerService.hide();
    });
  }
  activeDeActive(event, groupId) {
    this.spinnerService.show();
    this.ActivateDeactivateGroupPractices.Id = groupId;
    this.ActivateDeactivateGroupPractices.IsActive = event.checked;
    this.ActivateDeactivateGroupPractices.UserId = this.UserId;//'00000000-0000-0000-0000-000000000000';
    var activeDeActive = event.checked === true ? 'Activated' : 'De-Activated';
    this.AdminService.ActiveDeActiveGroup(this.setting.getBaseUrl() + 'ManageUser/ActiveDeActiveGroup', this.ActivateDeactivateGroupPractices).subscribe(response => {
      if (response.StatusCode == 200) {
        this.toaster.success('Group ' + activeDeActive + ' successfully');
        this.spinnerService.hide();
      }
      else {
        this.toaster.error('Something went wrong');
        this.spinnerService.hide();
      }
    });
  }
  GetGroupById(Id) {
    window.scrollTo(0, 0);
    this.GroupId = Id;
    this.spinnerService.show();
    this.AdminService.GetGroupById(this.setting.getBaseUrl() + 'ManageUser/GetGroupById?GroupId=' + this.GroupId).subscribe(response => {
      if (response.Boolean == true) {
        this.ShowAdd = false;
        this.ShowUpdate = true;
        // this.annoucementForm = this.fb.group({
        //   addAnnouncement: [response.data.AnnouncementModel.Title, Validators.required],
        //   about: [response.data.AnnouncementModel.Content, Validators.required]
        // });
        this.AddGroupPracticesForm = this.fb.group({

          GroupName: [response.data.GetGroupPracticesById.GroupName, Validators.required],
          GroupLink: [response.data.GetGroupPracticesById.GroupLink, Validators.required],
          GroupDescription: [response.data.GetGroupPracticesById.GroupDescription, Validators.required],
          //duration_in_months:this.duration_in_months

        });
        this.spinnerService.hide();
      }
      else
        this.toaster.error("Something went wrong")
    });
  }
  EditGroupPractices(model) {
    this.spinnerService.show();
    this.EditGroupPracticesModel.Id = this.GroupId;
    this.EditGroupPracticesModel.GroupName = model.GroupName;
    this.EditGroupPracticesModel.GroupLink = model.GroupLink;
    this.EditGroupPracticesModel.GroupDescription = model.GroupDescription;
    this.EditGroupPracticesModel.UserId = this.UserId;
    this.AdminService.EditGroupPractices(this.setting.getBaseUrl() + 'ManageUser/EditGroupPractices', this.EditGroupPracticesModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.ShowAdd = true;
        this.ShowUpdate = false;
        this.AddGroupPracticesForm.reset();
        this.toaster.success('Group updated successfully');
        this.GroupList = [];
        this.GetGroupList();
        window.scrollTo(350, 350);
        this.spinnerService.hide();
      }
      else {
        this.toaster.error('Something went wrong');
        this.spinnerService.hide();
      }
    });
  }
  clear() {
    this.ShowAdd = true;
    this.ShowUpdate = false;
    this.AddGroupPracticesForm.reset();
    window.scrollTo(400, 400);
  }
  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }
  //Grid end
}