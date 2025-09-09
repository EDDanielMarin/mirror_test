export class MenuAux {
    title: string;
    component: string;
    submenus: SubMenuAux[];
    constructor(title: string, component: string) {
        this.title = title;
        this.component = component;
    }
  }
  
export class SubMenuAux {
    title: string;
    component: string;
    constructor(title: string, component: string) {
        this.title = title;
        this.component = component;
    }
}