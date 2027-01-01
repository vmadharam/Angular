import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-temperature-converter',
  imports: [FormsModule, CommonModule],
  templateUrl: './temperature-converter.component.html',
  styleUrl: './temperature-converter.component.scss'
})
export class TemperatureConverterComponent {
  fahrenheit: number | null = null;
  celsius: number | null = null;

  convertToCelsius() {
    if (this.fahrenheit !== null) {
      this.celsius = ((this.fahrenheit - 32) * 5) / 9;
      this.celsius = parseFloat(this.celsius.toFixed(2)); // Round to 2 decimal places
    } else {
      this.celsius = null;
    }
  }
}