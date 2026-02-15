import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Dialog } from '@capacitor/dialog';
export interface User {
  id: number;
  name: string;
  lastName: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  public userForm!: FormGroup;
  public name!: FormControl;
  public lastName!: FormControl;
  public email!: FormControl;
  public password!: FormControl;
  public isUpdating: boolean = false;
  public userToEdit!: User | null;
  public users = signal<User[]>([]);

  constructor() {
    this.initForm();
    this.initUsers();
  }

  private initUsers(): void {
    this.users.set([
      {
        id: 1,
        name: 'Cleymer',
        lastName: 'Avila',
        email: 'avilacleymer05@gmail.com',
        password: 'lsjflajs478',
      },
      {
        id: 2,
        name: 'Adolfo',
        lastName: 'Avila',
        email: 'adolfo@gmail.com',
        password: 'lsjflajsdis478',
      },
      {
        id: 3,
        name: 'Yenis Del Carmen',
        lastName: 'Pedroza Cassini',
        email: 'yepedroza@gmail.com',
        password: '9390023945',
      },
    ]);
  }

  private initForm() {
    this.name = new FormControl('', Validators.required);
    this.lastName = new FormControl('', Validators.required);
    this.email = new FormControl('', [Validators.required, Validators.email]);
    this.password = new FormControl('', [
      Validators.required,
      Validators.minLength(8),
    ]);

    this.userForm = new FormGroup({
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
    });
  }

  onSubmit() {
    if (!this.isUpdating) {
      const user = this.userForm.value;
      const newUser: User = {
        id: this.users().length + 1,
        name: user.name,
        lastName: user.lastName,
        email: user.email,
        password: user.password,
      };
      this.saveUser(newUser);
      this.userForm.reset();
    } else {
      this.saveUser(this.userToEdit!);
      this.isUpdating = false;
      this.userForm.reset();
      this.initForm();
    }
  }

  public cancelEditForm(): void {
    this.userForm.reset();
    this.initForm();
    this.userToEdit = null;
    this.isUpdating = false;
  }

  public async showDeleteAlert(userId: number) {
    const {value} = await Dialog.confirm({
      title: 'Confirmar',
      message: 'Estas Seguro que deseas continuar?',
      okButtonTitle: 'Sí, Ok',
      cancelButtonTitle: 'Cancelar'
    });

    if(value){
      this.deleteUser(userId);
    }
  }

  private deleteUser(userId: number) {
    const indice = this.users().findIndex((u) => u.id === userId);
    if (indice !== -1) {
      this.users.update((users) => users.filter((u) => u.id !== userId));
      this.showAlertDialog('Exito', 'Se ha eliminado el usuario con exito')
      console.log('Lista de elementos', this.users());
    }
  }

  public displayUpdateForm(user: User): void {
    this.isUpdating = true;
    this.userToEdit = user;
    this.userForm.removeControl('password');
    this.userForm.setValue({
      name: user?.name,
      lastName: user?.lastName,
      email: user?.email,
    });
  }

  private async showAlertDialog(title: string, message: string) {
    const showAlert = await Dialog.alert({
      title: title,
      message: message
    });
  }

  private saveUser(user: User): void {
    if (!this.isUpdating) {
      if (this.users().some((item) => item.email === user.email)) {
        this.showAlertDialog('Error', 'No se puede realizar el registro email invalido')
        console.log('No se puede realizar el registro, email registrado');
      } else {
        this.users.update((users) => [...users, user]);
        this.showAlertDialog('Exito', 'Usuario registrado con exito!')
        console.log('Lista de usuario: ', this.users());
      }
    } else {
      this.users.update((users) =>
        users.map((u) =>
          u.id === user.id
            ? {
                ...u,
                name: this.userForm.value.name,
                lastName: this.userForm.value.lastName,
                email: this.userForm.value.email,
              }
            : u,
        ),
      );
      this.userToEdit = null;
      this.showAlertDialog('Exito', 'Usuario actualizado con exito')
    }
  }
}
