import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { IonButton, IonCard, IonCardContent, IonInput } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component ({
    selector: 'app-counter',
    templateUrl: './counter.component.html',
    styleUrls: ['./counter.component.scss'],
    standalone: true,
    imports: [IonInput, IonCardContent, IonCard, IonButton, FormsModule],
})
export class CounterComponent implements OnInit {
    @Input() count = 0
    @Input() name = ''
    @Output() saved = new EventEmitter<{name: string, count: number}>()

    constructor() { }

    ngOnInit() { }

    onIncrement() { 
        console.log('OnIncrement');
        this.count++
    }

    onReset() {
        console.log('Reset');
        this.count = 0
    }

    onSave() {
        this.saved.emit({ name: this.name, count: this.count })

        this.name = ''
        this.count = 0
    }
}