import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'demotask';

  ngOnInit(){
    this.loadFont();
  }

  loadFont(){
    if (document.fonts) {
      document.fonts.ready.then(() => {
        document.documentElement.classList.add('material-icons-loaded');
      });
    }
  }
}
