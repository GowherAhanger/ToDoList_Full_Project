export class  Task {
    id: number=0;
    name: string='';
    status: boolean=false;

    constructor(id: number, name: string, status: boolean) {
      this.id = id;
      this.name = name;
      this.status=status;
    }
  }