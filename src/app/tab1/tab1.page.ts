import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonList } from '@ionic/angular/standalone';
import { CounterComponent } from "../components/counter.component";

interface SavedCounter {
  name: string,
  count: number
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonList, IonItem, IonLabel, IonHeader, IonToolbar, IonTitle, IonContent, CounterComponent],
})
export class Tab1Page {

  savedCounters: SavedCounter[] = []

  constructor() {}

  onSave(counter: {name:string, count:number}){
    console.log(counter)
    this.savedCounters.unshift(counter)
  }
}
