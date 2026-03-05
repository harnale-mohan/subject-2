import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Iblog } from '../models/blog';
import { map, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  BASE_URL : string = environment.BASE_URL
  BLOG_URL : string = `${this.BASE_URL}/blogs.json`

  constructor(
    private _http : HttpClient
  ) { }

  private addBlogSub$ : Subject<Iblog> = new Subject<Iblog>()
  addBlogObs$ : Observable<Iblog> =this.addBlogSub$.asObservable()

  private removeBlogSub$ : Subject<string> = new Subject<string>()
  removeBlogObs$ : Observable<string> = this.removeBlogSub$.asObservable()

  private editBlogSub$ : Subject<Iblog> = new Subject<Iblog>()
  editBlogObs$ : Observable<Iblog> = this.editBlogSub$.asObservable()

  private upadteBlogSub$ : Subject<Iblog> = new Subject<Iblog>()
  upadteBlogObs$ : Observable<Iblog> = this.upadteBlogSub$.asObservable()

  setNewBlog(blog : Iblog){
    this.addBlogSub$.next(blog)
  }

  setRemoveBlog(id : string){
    this.removeBlogSub$.next(id)
  }

  setEditBlog(blog : Iblog){
    this.editBlogSub$.next(blog)
  }

  setUpdateBlog(blog : Iblog){
    this.upadteBlogSub$.next(blog)
  }

  fetchAllBlogs() : Observable<any>{
    return this._http.get<any>(this.BLOG_URL)
                                              .pipe(
                                                map(obj =>{
                                                  let blogArr = []
                                                  for(const key in obj){
                                                    blogArr.push({...obj[key], id : key})
                                                  }
                                                  return blogArr
                                                })
                                              )
  }

  onNewAdd(blog : Iblog) : Observable<any>{
    return this._http.post<any>(this.BLOG_URL, blog)
  }

  onBlogRemove(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/blogs/${id}.json`
    return this._http.delete<Iblog>(REMOVE_URL)
  }

  onBlogUpdate(blog: Iblog) : Observable<Iblog>{
    let UPDATE_URL = `${this.BASE_URL}/blogs/${blog.id}.json`
    return this._http.patch<Iblog>(UPDATE_URL, blog)
  }




}
