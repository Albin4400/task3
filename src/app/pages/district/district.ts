import { Component } from '@angular/core';
import { Card } from "../../component/card/card";
import { Accordion } from "../../component/accordion/accordion";

@Component({
  selector: 'app-district',
  imports: [Card, Accordion],
  templateUrl: './district.html',
  styleUrl: './district.css',
})
export class District {}
