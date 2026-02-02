import { Controller,Get, Post, Put , Delete, Param, Body } from '@nestjs/common';
import { TodoService } from './todo.service';
import { ParseIntPipe } from '@nestjs/common';

@Controller('todo')
export class TodoController {
    constructor(
        private readonly todoService:TodoService
    ){}

    @Get()
    findAll(){
        return this.todoService.findAll()
    }
     
    @Post()
    create(@Body('title') title:string){
        return this.todoService.create(title)   
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id:number, @Body('isCompleted') isCompleted:boolean){
        return this.todoService.update(id, isCompleted)
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id:number){
        return this.todoService.delete(id)
    }
}
