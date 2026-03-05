import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class APIService {
    constructor(private http: HttpClient) {
    }
    apiGetPosts(){
        return this.http.get('https://dummyjson.com/posts');
    }
}