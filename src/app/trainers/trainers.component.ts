import { Component } from '@angular/core';
import { trainingCenters } from '../data/training-centers';
import { trainers } from '../data/trainers';

@Component({selector:'app-trainers', standalone:true, imports:[], templateUrl:'./trainers.component.html', styleUrl:'./trainers.component.css'})
export class TrainersComponent {
query = '';
onSearch(event: Event): void { this.query = (event.target as HTMLInputElement).value; }
centerName(id: number): string { return trainingCenters.find(center => center.id === id)?.name ?? ''; }
get filtered() { return trainers.filter(item => item.accreditationStatus === 'Active' && item.name.toLowerCase().includes(this.query.trim().toLowerCase()) && trainingCenters.some(center => center.id === item.trainingCenterId && center.accreditationStatus === 'Active')); }
}
