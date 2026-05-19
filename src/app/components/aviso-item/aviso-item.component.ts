import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Aviso } from '../../models/aviso.model';

@Component({
  selector: 'app-aviso-item',
  templateUrl: './aviso-item.component.html',
  styleUrls: ['./aviso-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class AvisoItemComponent {
  
  @Input() aviso!: Aviso;

  
  @Output() onDelete = new EventEmitter<void>();

  
  notificarEliminacion() {
    this.onDelete.emit();
  }
}
