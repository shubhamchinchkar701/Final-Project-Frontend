import { Component, OnInit } from '@angular/core';
import { IProduct, ProductService } from '../../../Services/product.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule, CurrencyPipe, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, FormsModule, JsonPipe,  RouterModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent  implements OnInit{
 product!: IProduct;
  selectedImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.loadProduct(+id);
    }
  }

  loadProduct(id: number) {
    this.productService.getById(id).subscribe({
      next: (res: IProduct) => {
        this.product = res;
        this.selectedImage = res.images?.[0]?.imageUrl || '';
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  getProductImage(): string {
    return this.product?.images?.[0]?.imageUrl || 'assets/no-image.png';
  }

  selectImage(img: string) {
    this.selectedImage = img;
  }

}