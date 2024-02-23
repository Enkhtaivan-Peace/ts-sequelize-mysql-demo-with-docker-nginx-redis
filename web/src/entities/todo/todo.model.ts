import { Table, Model, Column, DataType, Length, DeletedAt } from 'sequelize-typescript'

@Table({
    timestamps: true,
    tableName: 'todo',
    paranoid: true
})
export class Todo extends Model {
	@Length({ msg: 'Сургалтын нэрний урт 3-255 урттай байх ёстой', min: 3, max: 255})
	@Column({
	    type: DataType.STRING(255),
	    allowNull: false,
	})
	    name!: string
	
	@Column({
	    type: DataType.STRING(255),
	    allowNull: true,
	    defaultValue: 'no-photo.jpg'
	})
	    photo!:string

	@Length({ msg: 'Сургалтын тайлбарын урт 2-10000 урттай байх ёстой', min: 2, max: 10000 })
	@Column({
	    type: DataType.TEXT,
	    allowNull: false,
	})
	    description!: string
	
	@Column({
	    type: DataType.BOOLEAN,
	    allowNull: false,
	    defaultValue: false
	})
	    isCompleted!: boolean
	
	@DeletedAt
	    deletionDate!: Date
}