import { Component } from '@angular/core';
import { environment } from '@environments/environment'; // ahora, mas practico
//import { environment } from '../../../../environments/environment.development';   //antes

@Component({
  selector: 'gifs-side-menu-header',
  imports: [],
  templateUrl: './side-menu-header.html',
})
export class SideMenuHeader {

  envs = environment;

}
