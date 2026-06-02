import { Component, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from '../../models/pro';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
ProductArr !: Iproduct[]
ProductEnum = IEnumProduct
  constructor( private productservice : ProductService) { }

  ngOnInit(): void {
    this.productservice.fetchproducts()
    .subscribe({
      next : data => {
        this.ProductArr = data
      }
    })
  }

  onPstatusChange(pId : string ,Productstatus : IEnumProduct){
    this.productservice.statuschange(pId,Productstatus)

  }

  trackByFun(index : number, product : Iproduct){
    return product.pId
  }

}
