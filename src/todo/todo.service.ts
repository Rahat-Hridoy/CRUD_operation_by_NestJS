import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { todo } from './todo.entity';

@Injectable()
export class TodoService {
    constructor(
        @InjectRepository(todo)
    private todoRepository : Repository<todo>
    ){}

    findAll(){
        return this.todoRepository.find()
    }

    create(title:string){
        const newTodo= new todo()
        newTodo.title = title
        return this.todoRepository.save(newTodo)
    }

    async update(id:number, isCompleted:boolean){
        const updateTodo= await this.todoRepository.findOne({where: {id:id}})
        if(updateTodo){
            updateTodo.isCompleted= isCompleted;
            return this.todoRepository.save(updateTodo)
        }

        return null
    }

    async delete(id:number){
        return await this.todoRepository.delete(id).then(()=>{})
    }
    

}


