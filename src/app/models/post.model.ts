export class PostModel {
    id: number = 0;
    title: string = '';
    body: string = '';
    tags: string='';
    reactions = { likes: 0, dislikes: 0 };
    views:number=0;
    userId:number=0;
}