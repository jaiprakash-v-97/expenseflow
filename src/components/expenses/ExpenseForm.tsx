import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Expense, ExpenseCategory } from '../../types';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Textarea } from '../common/Textarea';
import { Button } from '../common/Button';
import { ErrorMessage } from '../common/ErrorMessage';
import { useExpenses } from '../../hooks/useExpenses';
import { useToast } from '../../hooks/useToast';

const expenseSchema = z.object({
  title: z.string().min(1, 'Title is required').min(3, 'Title must be at least 3 characters'),
  amount: z.number({ invalid_type_error: 'Amount is required' }).positive('Amount must be greater than 0'),
  category: z.nativeEnum(ExpenseCategory, {
    errorMap: () => ({ message: 'Please select a category' }),
  }),
  date: z.string().min(1, 'Date is required'),
  notes: z.string().optional(),
});

type ExpenseFormValues = z.infer<typeof expenseSchema>;

interface ExpenseFormProps {
  initialData?: Expense | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const { addExpense, updateExpense } = useExpenses();
  const { success, error: toastError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      title: initialData?.title || '',
      amount: initialData?.amount || undefined,
      category: (initialData?.category || '') as ExpenseCategory,
      date: initialData?.date || new Date().toISOString().split('T')[0],
      notes: initialData?.notes || '',
    }
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        amount: initialData.amount,
        category: initialData.category,
        date: initialData.date,
        notes: initialData.notes || '',
      });
    } else {
      reset({
        title: '',
        amount: undefined,
        category: '' as ExpenseCategory,
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
    }
  }, [initialData, reset]);

  const onSubmit = async (data: ExpenseFormValues) => {
    setIsSubmitting(true);
    setFormError(null);
    try {
      if (initialData) {
        await updateExpense(initialData.id, data);
        success('Expense updated successfully');
      } else {
        await addExpense(data);
        success('Expense added successfully');
      }
      onSuccess();
    } catch (error) {
      console.error('Failed to save expense', error);
      setFormError('Unable to save expense. Please try again.');
      toastError('Failed to save expense');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryOptions = Object.entries(ExpenseCategory).map(([_, value]) => ({
    value: value,
    label: value,
  }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ErrorMessage message={formError} />

      <Input
        label="Title"
        placeholder="e.g., Weekly Groceries"
        {...register('title')}
        error={errors.title?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="amount"
          control={control}
          render={({ field }) => (
            <Input
              label="Amount (₹)"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...field}
              onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
              error={errors.amount?.message}
            />
          )}
        />

        <Input
          label="Date"
          type="date"
          {...register('date')}
          error={errors.date?.message}
        />
      </div>

      <Controller
        name="category"
        control={control}
        render={({ field }) => (
          <Select
            label="Category"
            placeholder="Select Category"
            options={categoryOptions}
            {...field}
            value={field.value || ''}
            error={errors.category?.message}
          />
        )}
      />

      <Textarea
        label="Notes (Optional)"
        placeholder="Add any extra details here..."
        {...register('notes')}
        error={errors.notes?.message}
      />

      <div className="flex justify-end gap-3 pt-6 border-t border-slate-100 dark:border-[#334155]">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting} disabled={isSubmitting}>
          {isSubmitting
            ? initialData ? 'Updating...' : 'Saving...'
            : initialData ? 'Update Expense' : 'Add Expense'}
        </Button>
      </div>
    </form>
  );
};
