import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatSort, MatTableDataSource, MatDialog } from '@angular/material';
import { AppSettingsService } from '../../../../Services/App-settings.Service';
import { ProviderService } from '../../../../Services/Provider.Service';
import { CreatenewsiteComponent } from '../createnewsite/createnewsite.component';
import { Ng4LoadingSpinnerService } from 'ng4-loading-spinner';
import { smallDialogComponent } from '../../../../components/Dialog/small-dialog/small-dialog.component';
import { deleteSiteModel, ActiveDeActiveSiteModel, DomainRegisterModel } from '../viewModel/musmodel';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { ImportantNoteComponent } from '../../../../mus/Components/important-note/important-note.component';

@Component({
  selector: 'app-musdashboard',
  templateUrl: './musdashboard.component.html',
  styleUrls: ['./musdashboard.component.scss']
})
export class MusdashboardComponent implements OnInit {

  displayedColumns = ['DomainName', 'Action'];
  dataSource: any;
  isImportantMessage = false;
  pagelength = true;
  ELEMENT_DATA: Element[];
  deleteSiteModel: deleteSiteModel;
  registerSiteModel: DomainRegisterModel = {};
  siteId: string;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('DeletePopUp') diagLoginDelete: smallDialogComponent;
  activeDeActiveSiteModel: ActiveDeActiveSiteModel = {};
  constructor(private setting: AppSettingsService, private providerService: ProviderService, public dialog: MatDialog, private spinnerService: Ng4LoadingSpinnerService, private toaster: ToastrService, private router: Router) {
    this.deleteSiteModel = {
      Id: null,
      DeleteById: null
    }
  }

  ngOnInit() {
    this.spinnerService.show();
    this.GetAllNewSite();
  }

  ngAfterViewInit() {
    if (this.sort == undefined) {
      this.dataSource.sort = this.sort;
    }
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  GetAllNewSite() {
    this.providerService.GetAllNewSite(this.setting.getBaseUrl() + 'GetAllNewSite?ProviderId=' + localStorage.getItem("providerUserId")).subscribe(response => {
      var newsitelist = response.data.MusTableList;
      debugger
      this.pagelength = true;
      if (response.data.MusTableList !== null) {
        if (response.data.MusTableList.length === 0) {
          this.pagelength = false;
        }

        this.ELEMENT_DATA = newsitelist;
        this.dataSource = new MatTableDataSource<Element>(this.ELEMENT_DATA);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      }
      else {
        this.pagelength = false;
      }
      this.spinnerService.hide();
    });

  }

  createNewSite() {

    const dialogRef = this.dialog.open(CreatenewsiteComponent, {
      disableClose: false,
      width: '600px',
      height: '300px',
      data: {},
    });



    dialogRef.afterClosed().subscribe(result => {
      if (result == 'success') {
        this.GetAllNewSite();
      }
    });
  }
  remainopen(e) {
    e.stopPropagation();
  }
  editSite(sitedetails) {
    const dialogRef = this.dialog.open(CreatenewsiteComponent, {
      disableClose: false,
      width: '600px',
      height: '300px',
      data: { siteDetails: sitedetails },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result == 'success') {
        this.GetAllNewSite();
      }
    });
  }

  deleteSite(id) {
    this.siteId = id;
    this.diagLoginDelete.openDialog();
  }

  Yes() {
    this.spinnerService.show();
    this.deleteSiteModel.Id = this.siteId;
    this.deleteSiteModel.DeleteById = localStorage.getItem("LoginUserId");

    this.providerService.DeleteSite(this.setting.getBaseUrl() + 'DeleteNewSite', this.deleteSiteModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.toaster.success('Site details deleted successfully');
        this.GetAllNewSite();
        this.diagLoginDelete.onNoClick();
      }
      else if (response.StatusCode == 204) {
        this.toaster.warning('Something went wrong.');
        this.spinnerService.hide();
      }
      else {
        this.toaster.error('Something went wrong');
        this.spinnerService.hide();
      }
    })
  }

  No() {
    this.diagLoginDelete.onNoClick();
  }

  createWebsite(id, domainname) {
    debugger
    //this.router.navigate(['/dbmodule/createwebsite/' + id]);
    localStorage.setItem('musSiteId', id);
    localStorage.setItem('domainName', domainname);
    this.router.navigate(['/mus-module/musdasbhoard/']);
  }

  activeDeActive(event, siteId, IsMUSImportant) {
  //activeDeActive(event, siteId) {
    debugger
    this.spinnerService.show();
    this.isImportantMessage = IsMUSImportant;
    this.activeDeActiveSiteModel.Id = siteId;
    this.activeDeActiveSiteModel.isActive = event.checked;
    var activeDeActive = event.checked === true ? 'Activated' : 'De-Activated';
    this.providerService.ActiveDeActiveSite(this.setting.getBaseUrl() + 'ActiveDeActiveSite', this.activeDeActiveSiteModel).subscribe(response => {
      if (response.StatusCode == 200 && event.checked === true) {
        //comment for isimportant
        //  this.toaster.success('Site ' + activeDeActive + ' successfully');
        //  this.spinnerService.hide();
        //comment for isimportant
        //uncomment for isimportant
        if (this.isImportantMessage === false) {
          this.showImportantNote(siteId);
          this.spinnerService.hide();
        }
        else if (this.isImportantMessage === true) {
          this.toaster.success('Site ' + activeDeActive + ' successfully');
          this.spinnerService.hide();
        }
        //uncomment for isimportant
      }

      else if (response.StatusCode == 200 && event.checked === false) {
        this.toaster.success('Site ' + activeDeActive + ' successfully');
        this.spinnerService.hide();
      }
      else if (response.StatusCode == 201) {
        this.toaster.warning('Domain Name already exist.');
        this.spinnerService.hide();
      }
      else {
        this.toaster.error('Something went wrong');
        this.spinnerService.hide();
      }

    });

  }


  // Donot Display Again Note
  
  showImportantNote(siteId) {
    const dialogRef = this.dialog.open(ImportantNoteComponent, {
      disableClose: false,
      width: '600px',
      height: '600px',
      data: { siteId: siteId },
    });

    dialogRef.afterClosed().subscribe(result => {     
        this.GetAllNewSite();
    });
  }

  // Send Mail to Register Domain

  SendRequest(siteId, DomainName) {
    debugger
    // this.spinnerService.show();
    this.registerSiteModel.Id = siteId;
    this.registerSiteModel.DomainName = DomainName;
    this.providerService.SendDomainRegisterRequest(this.setting.getBaseUrl() + 'SendDomainRegisterRequest', this.registerSiteModel).subscribe(response => {
      if (response.StatusCode == 200) {
        this.toaster.success("Message sent successfully.");
      }
      else {
        this.toaster.error('Something went wrong');
        this.spinnerService.hide();
      }
    });
  }


}
