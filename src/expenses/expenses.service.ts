import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Expense } from './schemas/expense.schema';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Injectable()
export class ExpensesService {
  constructor(@InjectModel(Expense.name) private expenseModel: Model<Expense>) {}

  async create(createExpenseDto: CreateExpenseDto): Promise<Expense> {
    const created = new this.expenseModel(createExpenseDto);
    return created.save();
  }

  async findAll(): Promise<Expense[]> {
    return this.expenseModel.find().sort({ date: -1 }).exec();
  }

  async findOne(id: string): Promise<Expense> {
    const doc = await this.expenseModel.findById(id).exec();
    if (!doc) throw new NotFoundException('Expense not found');
    return doc;
  }

  async update(id: string, updateExpenseDto: UpdateExpenseDto): Promise<Expense> {
    const updated = await this.expenseModel.findByIdAndUpdate(id, updateExpenseDto, { new: true }).exec();
    if (!updated) throw new NotFoundException('Expense not found');
    return updated;
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const res = await this.expenseModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Expense not found');
    return { deleted: true };
  }
}
