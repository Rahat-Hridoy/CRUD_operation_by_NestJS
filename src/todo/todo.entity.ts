import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class todo{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    title:string

    @Column({default:false})
    isCompleted: boolean

}