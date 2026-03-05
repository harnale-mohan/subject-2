import { Component, Input, OnInit } from '@angular/core';
import { Iblog } from '../../models/blog';
import { BlogService } from '../../services/blog.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-blog-card',
  templateUrl: './blog-card.component.html',
  styleUrls: ['./blog-card.component.scss']
})
export class BlogCardComponent implements OnInit {
  @Input() blog !: Iblog
  constructor(
    private _blogService: BlogService,
    private _matDialog: MatDialog,
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.data = `Are You Sure Yoou Want To Delete that Blog.`
    matConfig.width = '600px'

    let matDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)
    matDialogRef.afterClosed().subscribe(flag => {
      if (flag) {
        this._blogService.onBlogRemove(id)
          .subscribe({
            next: data => {
              this._blogService.setRemoveBlog(id)
            }
          })
      }
    })
  }

  onEdit(blog : Iblog){
    this._blogService.setEditBlog(blog)
  }

}


