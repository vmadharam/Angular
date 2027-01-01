import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';
import { AddressComponent } from '../address/address.component';
import { Address } from '../../models/address';

@Component({
  selector: 'app-address-list',
  imports: [NgFor, AddressComponent],
  templateUrl: './address-list.component.html',
  styleUrl: './address-list.component.scss'
})
export class AddressListComponent {
  @Input() addresses: Address[] = [];
}
