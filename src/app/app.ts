import { Component} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  num = 0;
  factorial = 1;

  calculate() {
    const n = Math.floor(this.num);
    if (n < 0) {
      this.factorial = 0;
      return;
    }

    let result = 1;
    for (let i = 1; i <= n; i++) {
      result *= i;
    }

    this.factorial = result;
  }
}
