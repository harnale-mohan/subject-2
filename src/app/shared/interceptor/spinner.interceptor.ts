import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../services/spinner.service';

@Injectable()
export class SpinnerInterceptor implements HttpInterceptor {

  constructor(
    private _spinner : SpinnerService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._spinner.setSpinnerSrtatus(true)
    const  modifiedReq = request.clone({
      setHeaders : {
        "auth" : 'JWT Token from LS'
      }
    })
    return next.handle(modifiedReq)
                          .pipe(
                            finalize(() =>{
                              this._spinner.setSpinnerSrtatus(false)
                            })
                          )
  }
}
