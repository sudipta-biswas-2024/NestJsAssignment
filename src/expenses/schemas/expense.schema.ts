import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Expense extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, type: Number })
  amount: number;

  @Prop()
  category: string;

  @Prop({ type: Date, required: true })
  date: Date;

  @Prop()
  notes: string;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
