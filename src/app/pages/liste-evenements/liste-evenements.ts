import { Component, inject,signal} from'@angular/core';
import{FormsModule}from'@angular/forms';
import { EvenementsService}from'../../services/evenements.service';
import {DatePipe } from '@angular/common';
import {RouterLink } from '@angular/router';
import { CarteEvenement} from '../../composants/carte-evenement/carte-evenement';
import{FiltreEvenementsPipe}from'../../pipes/filtre-evenements-pipe';
import{TriEvenementsPipe}from'../../pipes/tri-evenements-pipe';
@Component({
  selector: 'app-liste-evenements',  // 组件的选择器，用于在HTML模板中引用此组件
  imports: [DatePipe, RouterLink,CarteEvenement,FormsModule,FiltreEvenementsPipe,TriEvenementsPipe],   // 导入的依赖模块，包括日期管道和路由链接
  templateUrl: './liste-evenements.html',  // 组件的HTML模板文件路径
  styleUrl: './liste-evenements.css'      // 组件的CSS样式文件路径
})
export class ListeEvenements {
  private service=inject(EvenementsService);  // 使用inject函数注入EvenementsService服务
  evenements=this.service.evenements;  
  nombreFavoris = signal(0);
  ajouterFavori() {
    this.nombreFavoris.update(n => n + 1);

  }
  recherche = '';
  categorieSelectionnee = '';
  triSelectionne= '';
}
