import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button'
import { MatSnackBarModule} from '@angular/material/snack-bar'
import { MatIconModule } from '@angular/material/icon'
import { MatCardModule } from '@angular/material/card'
import { MatDialogModule } from '@angular/material/dialog'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'


let MatArr = [MatButtonModule, MatSnackBarModule, MatIconModule, MatCardModule, MatDialogModule, MatProgressSpinnerModule]

@NgModule({
  imports: [...MatArr],
  exports : [...MatArr]
})
export class MaterialModule { }
