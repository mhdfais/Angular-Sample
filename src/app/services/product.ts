import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly http=inject(HttpClient)
  private readonly apiUrl='https://fakestoreapi.com/products'

  getFeaturedProducts(){
    return this.http.get<Product[]>(`${this.apiUrl}?limit=8`).pipe(
      catchError((err)=>{
        console.error('error fetching product: ',err)

        return throwError(()=> new Error("failed to load products, try again later"))
      })
    )
  }
}
