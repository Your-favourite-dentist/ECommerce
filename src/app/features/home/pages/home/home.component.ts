import { Component } from '@angular/core';
import { SliderComponent } from '../../components/slider/slider.component';
import { ProductSectionComponent } from '../../components/product-section/product-section.component';
import { CategorySectionComponent } from '../../components/category-section/category-section.component';

@Component({
  imports: [SliderComponent,ProductSectionComponent,CategorySectionComponent],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
