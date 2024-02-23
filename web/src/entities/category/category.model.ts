import { Table, Model, Column, DataType, Length, Unique, HasMany, DeletedAt } from 'sequelize-typescript'
import { Course } from '../course/course.model'

@Table({
    timestamps: true,
    tableName: 'category',
	 freezeTableName: true,
	 paranoid: true
})
export class Category extends Model {

  @Length({ msg: 'Нэрний урт 3-30 урттай байх ёстой', min: 3, max: 30})
  @Column({
  	  type: DataType.STRING(55),
  	  allowNull: false,
  })
   	name!: string
 
  @Unique({ name: 'slug', msg: 'Энэ талбарын утга давхардахгүй байх ёстой' })
  @Column({
  	type: DataType.STRING,
  	allowNull: true,
  })
  	   slug!: string

   @Length({ msg: 'Тайлбар дээд тал нь 5000 урттай байх ёстой', min: 0, max: 5000})
   @Column({
       type: DataType.TEXT,
       allowNull: false,
   })
       description!:string

   @Column({
       type: DataType.STRING(255),
       allowNull: false,
       defaultValue: 'no-photo.jpg'
   })
       photo!: string

   @DeletedAt
       deletionDate!: Date
   
   @HasMany(() => Course)
       courses!: Course[]

}