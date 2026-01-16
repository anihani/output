import { Component } from '@angular/core';

export interface sideBarIcons {
  iconvalue: string
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

  sideBarIcons: sideBarIcons[] = [
    { iconvalue: "arrow_forward_ios" },
    { iconvalue: "manage_search" },
    { iconvalue: "add_circle" },
    { iconvalue: "settings_account_box" },
    { iconvalue: "search_gear" },
    { iconvalue: "search_gear" }
  ]

  constructor() {

  }

  triggerSidebaricon(i:number){

    alert('triggered' + i)
  }


}
