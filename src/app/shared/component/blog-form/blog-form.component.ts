import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.scss']
})
export class BlogFormComponent implements OnInit {
  isInEditMode : boolean = false
  editId !: string

  @ViewChild('blogForm') blogForm ! : NgForm
  constructor(
    private _blogService : BlogService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onBlogAdd(){
    let newObj = this.blogForm.value

    this._blogService.onNewAdd(newObj)
      .subscribe({
        next : data=>{
          this._blogService.setNewBlog({...newObj , id : data.name})
        },
        error : err=>{
          console.log(err); 
        }
      })
  }

  patchValue(){
    this._blogService.editBlogObs$
      .subscribe({
        next : data=>{
          this.editId = data.id
          this.isInEditMode = true
          this.blogForm.form.patchValue(data)
        }
      })
  }

  onUpdate(){
    let UPDATED_OBJ = this.blogForm.value

    this._blogService.onBlogUpdate(UPDATED_OBJ)
    .subscribe({
      next : data=>{
        this._blogService.setUpdateBlog({...UPDATED_OBJ, id : this.editId})
        this.blogForm.reset()
        this.isInEditMode = false
      }
    })
  }

}
