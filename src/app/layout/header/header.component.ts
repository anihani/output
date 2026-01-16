import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {


  public filterSearchForm: FormGroup;
  public categories: any[] = [
    { id: 1, name: 'Category 1' },
    { id: 2, name: 'Category 2' },
    { id: 3, name: 'Category 3' }
  ];
  
  constructor(private fb: FormBuilder) {
    this.filterSearchForm = this.fb.group({
      category: ['', Validators.required],
      searchTerm: ['', Validators.required]
    });
  }

  onFilterSearch(): void {
    alert('filter search');
  }

}
