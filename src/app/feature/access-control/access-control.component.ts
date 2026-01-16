import { Component, HostListener, ElementRef, ViewChild} from '@angular/core';
import { FormGroup, FormArray, FormBuilder, Validators } from '@angular/forms';


export interface accessControls {
  casteCategory: string,
  CasteSubCategory: string,
  fieldName: string,
  accesstype: string,
  maskingPreview: string
}

export interface accessControlTypes {
  id: number,
  name: string
}

export interface caseCategories {
  id: number,
  name: string
}

export interface caseSubCategories {
  id: number,
  name: string
}

@Component({
  selector: 'app-access-control',
  templateUrl: './access-control.component.html',
  styleUrls: ['./access-control.component.scss']
})


export class AccessControlComponent {
  @ViewChild('caseCategoryWrapper', { static: false }) caseCategoryWrapper!: ElementRef;
  @ViewChild('caseSubCategoryWrapper', { static: false }) caseSubCategoryWrapper!: ElementRef;

  public SearchCriteriaForm: any;
  public accessControls:accessControls[] = [
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },{
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    },
    {
      casteCategory: 'NRI',
      CasteSubCategory: 'Address Update',
      fieldName: 'Address',
      accesstype: "No Access",
      maskingPreview: "XXXX XXXXXXXXX XXXXXXXX"
    }
  ]
  public accessControlTypes: accessControlTypes[] = [
    { id: 1, name: 'Field Level' },
    { id: 2, name: 'Record Level' },
    { id: 3, name: 'System Level' }
  ]
  public caseCategories: caseCategories[] = [
    { id: 1, name: 'Case Category 1' },
    { id: 2, name: 'Case Category 2' },
    { id: 3, name: 'Case Category 3' }
  ]
  public caseSubCategories: caseSubCategories[] = [
    { id: 1, name: 'Case Sub Category 1' },
    { id: 2, name: 'Case Sub Category 2' },
    { id: 3, name: 'Case Sub Category 3' }
  ]
  public isFileterApplied: boolean = false;
  isCaseCategoryOpen: boolean = false;
  isCaseSubCategoryOpen: boolean = false;

  constructor(private fb:FormBuilder, private elementRef: ElementRef) {
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.caseCategoryWrapper && !this.caseCategoryWrapper.nativeElement.contains(event.target)) {
      this.isCaseCategoryOpen = false;
    }
    if(this.caseSubCategoryWrapper && !this.caseSubCategoryWrapper.nativeElement.contains(event.target)) {
      this.isCaseSubCategoryOpen = false;
    }
  }

  ngOnInit() {
    this.initializeForm();
  }

  /* initialize form */
  initializeForm(): void {
    this.SearchCriteriaForm = this.fb.group({
      role: ['', Validators.required],
      accessControlType: ['', Validators.required],
      caseCategory: this.fb.array([]),
      caseSubCategory: this.fb.array([])
    });
  }

 /** Getter for FormArray */
  get caseCategory(): FormArray {
    return this.SearchCriteriaForm.get('caseCategory') as FormArray;
  }
  get caseSubCategory(): FormArray {
    return this.SearchCriteriaForm.get('caseSubCategory') as FormArray;
  }


  getCriteriaValue(): void {
    if(this.SearchCriteriaForm.valid) {
      const payload = {
        role: this.SearchCriteriaForm.value.role,
        accessControlType: this.SearchCriteriaForm.value.accessControlType,
        caseCategory: this.caseCategory.value,
        caseSubCategory: this.caseSubCategory.value
      }
      this.isFileterApplied = true;
      console.log(payload);
    }
    else {
      alert('Please fill all the required fields');
    }
  }

  clearCriteria(): void {
    this.SearchCriteriaForm.reset();
    this.isFileterApplied = false;
  }

  onChangeCaseCategory(event: any, index: number): void {
    event.stopPropagation();
    const value = event.target.value;
    if (event.target.checked) {
      this.caseCategory.push(this.fb.control(value));
    } else {
      const index = this.caseCategory.controls.findIndex(ctrl => ctrl.value === value);
      if (index !== -1) {
        this.caseCategory.removeAt(index);
      }
    }
  }

  onChangeCaseSubCategory(event: any, index: number): void {
    event.stopPropagation();
    const value = event?.target?.value;
    if (event.target.checked) {
      this.caseSubCategory.push(this.fb.control(value));
    } else {
      const index = this.caseSubCategory.controls.findIndex(ctrl => ctrl.value === value);
      if (index !== -1) {
        this.caseSubCategory.removeAt(index);
      }
    }
}

  toggleCaseCategoryDropdown(): void {
    if(!this.isCaseCategoryOpen) {
      this.isCaseCategoryOpen = true;
    }
    this.isCaseSubCategoryOpen = false;
  }

  toggleCaseSubCategoryDropdown(): void {
    if(!this.isCaseSubCategoryOpen) {
      this.isCaseSubCategoryOpen = true;
    }
    this.isCaseCategoryOpen = false;
  }

  onOkCaseCategory(event: any): void {
    event.stopPropagation();
    this.isCaseCategoryOpen = false;
    this.isCaseSubCategoryOpen = false;
  }

  onViewAccessControl(event: any, accessControl: accessControls): void {
    event.stopPropagation();
    alert('view clicked');
  }

  onEditAccessControl(event: any, accessControl: accessControls): void {
    event.stopPropagation();
    alert('edit clicked');
  }

  onRemoveCaseCategory(index: number): void {
    this.caseCategory.removeAt(index);
  }

  getCaseCategoryName(id: number | string): string {
    const numericId = Number(id);
  
    const category = this.caseCategories.find(
      c => Number(c.id) === numericId
    );
  
    return category?.name ?? '';
  }

  getCaseSubCategoryName(id: number | string): string {
    const numericId = Number(id);
    const subCategory = this.caseSubCategories.find(
      c => Number(c.id) === numericId
    );
    return subCategory?.name ?? '';
  }

  onRemoveCaseSubCategory(index: number): void {
    this.caseSubCategory.removeAt(index);
  }


  isCaseCategorySelected(id: number | string): boolean {
    const numericId = Number(id);
    return this.caseCategory.controls.some(
      ctrl => Number(ctrl.value) === numericId
    );
  }

  isCaseSubCategorySelected(id: number | string): boolean {
    const numericId = Number(id);
    return this.caseSubCategory.controls.some(
      ctrl => Number(ctrl.value) === numericId
    );
  }
  
}
