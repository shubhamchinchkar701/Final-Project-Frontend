import { CommonModule, JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct, ProductService } from '../../../Services/product.service';
import { ICategory, CategoryService } from '../../../Services/category.service';
import { Ifarmer } from '../../../Services/farmer.service';

@Component({
  selector: 'app-manage-product',
  standalone: true,
  imports: [FormsModule, CommonModule,JsonPipe],
  templateUrl: './manage-product.component.html',
  styleUrl: './manage-product.component.css'
})

export class ManageProductComponent implements OnInit {
  
  products: IProduct[] = [];
  categories: ICategory[] = [];

  farmer!:Ifarmer;
  newProduct: any = this.getEmpatyProduct();
  imagePreview: string | null = null;

  isEdit = false;
  
  getEmpatyProduct() {
    return {
      name: '',
      price: null,
      stock: null,
      categoryId: null,
      farmerId: null,
      imageurls: [],
      specifications: []
    }
  }

  constructor(private categoryService: CategoryService,
    private productService: ProductService
  ) { }

  ngOnInit(): void { 
    const store=localStorage.getItem("farmer");
    if(store){
      const farmerObj = JSON.parse(store);
      this.farmer = farmerObj;
    }
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (res) => {
        console.log("Categories from api", res);
        this.categories = res;
      },
      error: (err) => {
        console.error("error while fetching categories", err);
      }
    })
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (res) => {
        console.log("Products from api", res);
        this.products = res;
      },
      error: (err) => {
        console.error("error while fetching products", err);
      }
    })
  }

  onImageSelected(event: any) {
    const files = event.target.files;

    this.newProduct.imageurls = [];
    this.imagePreview = null;

    if (!files.length) return

    Array.from(files).forEach((file: any) => {
      const reader = new FileReader();
      reader.onload = () => {
        this.newProduct.imageurls.push(reader.result as string);

        if (!this.imagePreview) {
          this.imagePreview = reader.result as string
        }
      };
      reader.readAsDataURL(file);
    });
  }

  addSpecification() {
    this.newProduct.specifications.push({ name: '', value: '' });
  }

  removeSpecification(index: number) {
    this.newProduct.specifications.splice(index, 1);
  }

addProduct() {

  this.newProduct.farmerId = Number(this.farmer?.id);
  this.newProduct.categoryId = Number(this.newProduct.categoryId);
  this.newProduct.price = Number(this.newProduct.price);
  this.newProduct.stock = Number(this.newProduct.stock);

  console.log("FINAL DATA 👉", this.newProduct);

  if (!this.newProduct.farmerId) {
    alert('Farmer ID missing');
    return;
  }


  if (this.newProduct.categoryId === null || 
    this.newProduct.categoryId === undefined) {
  alert('Please select category');
  return;
}

  // if (!this.newProduct.categoryId) {
  //   alert('Category ID missing');
  //   return;
  // }

  console.log("New Product Data:", this.newProduct);
  
  this.productService.add(this.newProduct).subscribe({
    next: () => {
      alert('Product Saved');
      this.resetForm();
      this.loadProducts();
    },


  // addProduct() {
  // this.newProduct.farmerId =Number (this.farmer?.id);
  // //  this.newProduct.categoryId = Number(this.newProduct.categoryId); //changed
 
  //   if (!this.newProduct.farmerId) {
  //   alert('Farmer ID missing');
  //   return;
  // }

  // if (!this.newProduct.categoryId) {
  //   alert('Category ID missing');
  //   return;
  // }

  // console.log("New Product Data:", this.newProduct);

  //   debugger;
  //   console.log(this.newProduct);
  //   this.ProductService.add(this.newProduct).subscribe({
  //     next: ()=>{
  //       alert('Product Saved');
  //       this.resetForm();
  //       this.loadProducts();
  //       console.log();
        
  //      },

      //  error: err =>{
      //   console.error(err);
      //    alert('Error: ' + JSON.stringify(err.error));
      //  }
      error:err =>{ alert('Error '+ (err.error || err.message || JSON.stringify(err)));
        console.error(err);
      

      }
    })
  }

  editProduct(p:IProduct){
    this.isEdit = true;
     this.imagePreview = p.images?.[0].imageUrl || null;

    this.newProduct={
      name:p.name,
      price:p.price,
      stock:p.stock,
      available:p.available,
      // categoryId:p.category?.cid||0,
      // farmerId:p.farmer?.id || 0,
      categoryId:p.category?.id ?? null,
      farmerId:p.farmer?.id ?? null,
      imageurls: p.images?.map(img => img.imageUrl) || [],
     // imageurls:p.images?.[0].imageUrl || [],
    

      specifications: p.specifications ? [...p.specifications] : [],
      id: p.id
  };
  }

  updateProduct(){
    if(!this.newProduct.id) return;

    this.productService.update(this.newProduct.id,this.newProduct).subscribe({
     next:()=>{
        alert('Product Update');
        this.resetForm();
        this.loadProducts();
      },
      error:err => alert('Error '+ (err.error || err.message || JSON.stringify(err)))
    })
  }

  deleteProduct(id:number){
    if(!confirm('Are you sure you want to delete this product?')) return;

    this.productService.delete(id).subscribe({
      next:(res:any)=>{
        alert('Product Deleted..');
        console.log("Delete response:", res);
        this.resetForm();
        this.loadProducts();
      },
      // error:err => alert('Error '+ (err.error || err.message || JSON.stringify(err)))
      
      error:(err)=> {
        alert('Error '+ (err.error || err.message || JSON.stringify(err)))
        console.error('Error deleting product:', err);
      }
    })
  }

  resetForm(){
    this.isEdit=false;
    this.newProduct = this.getEmpatyProduct();
    this.imagePreview=null;
  }

}
