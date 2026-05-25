import { Component } from '@angular/core';

import { PostsGridComponent } from '../../features/profile/components/posts-grid/posts-grid.component';
import { HeroSectionComponent } from '../../features/profile/components/hero-section/hero-section.component';
import { AboutComponent } from '../../features/profile/components/bio-section/about.component';
import { TabsComponent } from '../../features/profile/components/tabs/tabs.component';
import { StatsCardComponent } from '../../features/profile/components/stats-card/stats-card.component';

@Component({
  selector: 'app-perfil',
  standalone:true,

  imports:[
    HeroSectionComponent,
    AboutComponent,
    StatsCardComponent,
    TabsComponent,
    PostsGridComponent
  ],

  templateUrl:'./perfil.component.html'
})
export class PerfilComponent {

}