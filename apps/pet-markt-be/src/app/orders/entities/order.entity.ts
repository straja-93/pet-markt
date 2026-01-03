import { ObjectType, Field, Float, ID } from '@nestjs/graphql';
import { OrderItem } from './order-item.entity';
import { OrderStatus } from '@org/pet-markt-be/src/generated/prisma/client.js';

@ObjectType()
export class Order {
  @Field(() => ID)
  id!: string;

  @Field(() => [OrderItem])
  items!: OrderItem[];

  @Field(() => Float)
  totalAmount!: number;

  @Field(() => String)
  status!: OrderStatus;

  @Field(() => String, { nullable: true })
  paymentId?: string;

  @Field(() => Date)
  createdAt!: Date;

  @Field(() => Date)
  updatedAt!: Date;
}
