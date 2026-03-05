import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import { BlogDashboardComponent } from './shared/component/blog-dashboard/blog-dashboard.component';
import { BlogFormComponent } from './shared/component/blog-form/blog-form.component';
import { BlogCardComponent } from './shared/component/blog-card/blog-card.component';
import { MaterialModule } from './shared/modules/material/material.module';
import { FormsModule } from '@angular/forms'
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http'
import { SpinnerInterceptor } from './shared/interceptor/spinner.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    GetconfirmComponent,
    BlogDashboardComponent,
    BlogFormComponent,
    BlogCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass : SpinnerInterceptor,
      multi : true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
