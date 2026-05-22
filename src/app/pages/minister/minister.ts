import { Component } from '@angular/core';
import { Card } from "../../component/card/card";
import { ministerdata } from '../../ministerdata';

@Component({
  selector: 'app-minister',
  imports: [Card],
  templateUrl: './minister.html',
  styleUrl: './minister.css',
})
export class Minister {
  items=ministerdata;
}
