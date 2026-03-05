import { Component, inject, signal } from '@angular/core';
import { APIService } from '../services/api.service';
import { PostModel } from '../models/post.model';


@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  posts = signal<PostModel[]>([]);
  postService = inject(APIService);
  constructor(){
    
  }
  getPosts(){
    this.postService.apiGetPosts().subscribe({
      next:(data:any)=>{
        this.posts.set(data?.posts || []);
        console.log(this.posts)
      },
      error:(err)=>{
        console.error(err.message);
      },
      complete:()=>{
        console.log("I am complete")
      }
    })
  }
}