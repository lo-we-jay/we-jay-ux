import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'wj-header',
  imports: [RouterLink],
  template: `
  <div class="navbar bg-base-100 shadow-sm sticky top-0 z-10">
  <div class="flex-none">
    <button class="btn btn-square btn-ghost">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block h-5 w-5 stroke-current"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
    </button>
  </div>
  <div class="flex-1">
    <a class="btn btn-ghost text-xl" [routerLink]="['']">WeJay</a>
  </div>
  <div class="flex-none">
        <button class="btn btn-square btn-ghost" [routerLink]="['/guest']">
      Guest
    </button>
        <button class="btn btn-square btn-ghost" [routerLink]="['/dj']">
      DJ
    </button>
    <button class="btn btn-square btn-ghost" [routerLink]="['/login']">
      Login
    </button>
  </div>
</div>
`,
})
export class Header {

}
