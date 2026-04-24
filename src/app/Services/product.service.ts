import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { ICategory } from './category.service';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Ifarmer } from './farmer.service';

export interface IProduct {
  id?: number;
  name: string;
  price: number;
  stock: number;
  available?: boolean;
  category: ICategory;
  images: IProductImage[];
  specifications: ISpecificationDTO[];
  farmer: Ifarmer;
}

export interface ISpecificationDTO {
  name: string;
  value: string;
}

export interface IProductDTO {
  name: string;
  price: number;
  stock: number;
  available?: boolean;
  categoryId: number;
  farmerId: number,
  imageurls: string[];
  specifications: ISpecificationDTO[];
}

export interface IProductImage {
  imageUrl: string;
  isPrimary: boolean;
}


@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${API_BASE_URL}/products`
  constructor(private http: HttpClient) { }

  add(product: IProductDTO): Observable<IProduct> {
    return this.http.post<IProduct>(this.apiUrl, product);
  }

  getAll(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.apiUrl);
  }

  getById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.apiUrl}/${id}`);
  }

  update(id: number, product: IProductDTO): Observable<IProduct> {

    return this.http.put<IProduct>(`${this.apiUrl}/${id}`, product);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`,{responseType:'text' as 'json'});
  }

  getByFarmerId(farmerId: number): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${this.apiUrl}/farmer/${farmerId}`);
  }

  getByCategoryId(categoryId: number): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${this.apiUrl}/categories/${categoryId}`);
  }

}