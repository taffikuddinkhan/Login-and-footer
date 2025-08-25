import { Component } from '@angular/core';
import { NetflixFooterComponent } from './netflix-footer.component';

@Component({
  selector: 'app-root',
  imports: [NetflixFooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'footer';
}
