import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { todo } from './todo.entity';
import { TodoService } from './todo.service';
import { TodoController } from './todo.controller';

@Module({
    imports: [TypeOrmModule.forFeature([todo])],
    controllers:[TodoController],
    providers:[TodoService]
})

export class TodoModule {}
