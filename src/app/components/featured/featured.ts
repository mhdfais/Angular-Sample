import { Component, input } from '@angular/core';
import { Product } from '../../models/product';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-featured',
  imports: [DecimalPipe],
  templateUrl: './featured.html',
  styleUrl: './featured.css',
})
export class Featured {
  products=input<Product[]>([])
}
