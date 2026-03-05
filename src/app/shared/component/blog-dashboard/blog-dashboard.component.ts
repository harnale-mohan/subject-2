import { Component, Input, OnInit } from '@angular/core';
import { Iblog } from '../../models/blog';
import { BlogService } from '../../services/blog.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-blog-dashboard',
  templateUrl: './blog-dashboard.component.html',
  styleUrls: ['./blog-dashboard.component.scss']
})
export class BlogDashboardComponent implements OnInit {
blogArr !: Iblog[]
  constructor(
    private _blogService : BlogService,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAllBlog()
    this.onNewAdd()
    this.onRemoveBlog()
    this.onUpdate()
  }

  fetchAllBlog(){
    this._blogService.fetchAllBlogs()
      .subscribe({
        next : data =>{
          this.blogArr = data
        }
      }) 
  }

  onNewAdd(){
    this._blogService.addBlogObs$
      .subscribe({
        next : data=>{
          this.blogArr.push(data)
          this._snackBar.openSnackBar(`The Blog With Id ${data.id} is Created Successfully.`)
        },
        error: err=>{
          console.log(err);
        }
      })
  }
  onRemoveBlog(){
    this._blogService.removeBlogObs$
      .subscribe({
        next : data=>{
          let getIndex = this.blogArr.findIndex(b => b.id == data)
          this.blogArr.splice(getIndex,1)
          this._snackBar.openSnackBar(`The Blog With Id ${data} is Reomved Successfully.`)

        }
      })
  }

  onUpdate(){
    this._blogService.upadteBlogObs$
      .subscribe({
        next :data=>{
          let getIndex = this.blogArr.findIndex(b => b.id == data.id)
          this.blogArr[getIndex] = data
          this._snackBar.openSnackBar(`The Blog With Id ${data.id} is Updated Successfully.`)

        }
      })
  }
  

}


