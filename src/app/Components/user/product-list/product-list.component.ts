import { Component } from '@angular/core';
import { IProduct, ProductService } from '../../../Services/product.service';
import { CommonModule, CurrencyPipe, JsonPipe } from '@angular/common';
import { CategoryService, ICategory } from '../../../Services/category.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe,FormsModule,JsonPipe,RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  productList: IProduct[] = [];
  categories: ICategory[] = [];
 selectedCategory: ICategory | null = null; 

  constructor(private productService: ProductService, 
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();

  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (res) => {
        this.categories = res;
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (res: any) => {
        this.productList = res;
        console.log(res);
      },
      error: (err: any) => {
        console.error(err);
      }

    })

  }
  selectCategory(c: ICategory) {
    this.productService.getByCategoryId(c.id!).subscribe({
      next: (res) => {
        this.productList = res;
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    });
    console.log("Selected:", c);
  }


}





