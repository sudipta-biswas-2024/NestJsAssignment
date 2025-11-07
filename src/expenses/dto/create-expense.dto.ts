export class CreateExpenseDto {
  title: string;
  amount: number;
  category?: string;
  date: Date;
  notes?: string;
}
