import { Component } from '@angular/core';
import { trainingCenters } from '../data/training-centers';

@Component({selector:'app-training-centers', standalone:true, imports:[], templateUrl:'./training-centers.component.html', styleUrl:'./training-centers.component.css'})
export class TrainingCentersComponent {
query = '';
onSearch(event: Event): void { this.query = (event.target as HTMLInputElement).value; }
get filtered() { return trainingCenters.filter(item => item.accreditationStatus === 'Active' && item.name.toLowerCase().includes(this.query.trim().toLowerCase())); }
}
