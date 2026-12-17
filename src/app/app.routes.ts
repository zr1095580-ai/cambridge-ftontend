import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TrainingCentersComponent } from './training-centers/training-centers.component';
import { TrainersComponent } from './trainers/trainers.component';
import { NotFoundComponent } from './not-found/not-found.component';
export const routes: Routes = [{path:'',component:HomeComponent,pathMatch:'full'},{path:'training-centers',component:TrainingCentersComponent},{path:'trainers',component:TrainersComponent},{path:'**',component:NotFoundComponent}];