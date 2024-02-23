import { Table, Model, Column, DataType, BelongsTo, ForeignKey,  Length, Unique,  DeletedAt, BeforeValidate } from 'sequelize-typescript'
import { slugger } from '../../utils/string'
import { Admin } from '../admin/admin.model'
import { Category } from '../category/category.model'

@Table({
    timestamps: true,
    tableName: 'course',
    paranoid: true
})
export class Course extends Model {
	@Length({ msg: 'Сургалтын нэрний урт 3-255 урттай байх ёстой', min: 3, max: 255})
	@Column({
	    type: DataType.STRING(255),
	    allowNull: false,
	})
	    name!: string

	@Unique({ name: 'slug', msg: 'Code талбарын утга давхардахгүй байх ёстой' })
	@Column({
	    type: DataType.STRING,
	    allowNull: true,
	})
	    code!: string

	@Unique({ name: 'slug', msg: 'Slug талбарын утга давхардахгүй байх ёстой' })
	@Column({
	    type: DataType.STRING,
	    allowNull: true,
	})
	    slug!: string

	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: true,
	    defaultValue: 0
	})
	    initialPrice!: number

	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: false
	})
	    price!: number

	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: true,
	    defaultValue: 0
	 })
	    seen!: number
	
	@Column({
	    type: DataType.STRING(255),
	    allowNull: true,
	    defaultValue: 'no-photo.jpg'
	})
	    photo!:string
	
	@Column({
	    type: DataType.STRING(255),
	    allowNull: false
	})
	    author!: string

	@Column({
	    type: DataType.STRING(45),
	    allowNull: false,
	})
	    video_length!:string

	@Length({ msg: 'Сургалтын тайлбарын урт 2-10000 урттай байх ёстой', min: 2, max: 10000 })
	@Column({
	    type: DataType.TEXT,
	    allowNull: false
	})
	    description!: string
	
	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: true,
	    defaultValue: 0
	})
	    purchaseCount!: number

	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: true,
	    defaultValue: 0
	})
	    lessonCount!: number
	
	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: true,
	    defaultValue: 0
	})
	    avgRate!: number
	
	@Column({
	    type: DataType.INTEGER.UNSIGNED,
	    allowNull: true,
	    defaultValue: 0
	})
	    totalRateCount!: number
	
	@DeletedAt
	    deletionDate!: Date
	
	@ForeignKey(() => Category)
	    categoryId!: number
	
	@BelongsTo(() => Category)
  	    category!: Category

	@ForeignKey(() => Admin)
	    adminId!: number
	@BelongsTo(() => Admin)
  	   admin!: Admin

	@BeforeValidate
	static generateSlug(instance: Course){
	    instance.slug = slugger(instance.name)
	}
}