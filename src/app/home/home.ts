import { Component, inject, OnInit } from '@angular/core';
import { Hero } from "../components/hero/hero";
import { catchError, Observable, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product';
import { ProductService } from '../services/product';
import { ProductCard } from '../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [Hero, ProductCard , CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly productService=inject(ProductService)

  products$!: Observable<Product[]>;
  errorMessage: string = '';

  ngOnInit(): void {
    this.products$=this.productService.getFeaturedProducts().pipe(
      catchError((err)=>{
        this.errorMessage=err.message
        return of([])
      })
    )
  }
}
