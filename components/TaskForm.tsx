
import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/Checkbox';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/Card';

interface TaskFormProps {
  taskToEdit?: Task | null;
  onSubmit: (taskData: Omit<Task, 'id' | 'user_id' | 'created_at'>, taskId?: string) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({ taskToEdit, onSubmit, onCancel, isLoading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setIsCompleted(taskToEdit.is_completed);
    } else {
      setTitle('');
      setDescription('');
      setIsCompleted(false);
    }
  }, [taskToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
        alert("Title cannot be empty.");
        return;
    }
    onSubmit({ title, description, is_completed: isCompleted }, taskToEdit?.id);
  };

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>{taskToEdit ? 'Edit Task' : 'Create New Task'}</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="task-title">Title</Label>
            <Input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g., Buy groceries"
            />
          </div>
          <div>
            <Label htmlFor="task-description">Description (Optional)</Label>
            <Textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Milk, eggs, bread"
            />
          </div>
          {taskToEdit && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="task-completed"
                checked={isCompleted}
                onCheckedChange={(checked) => setIsCompleted(!!checked)}
              />
              <Label htmlFor="task-completed">Mark as completed</Label>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (taskToEdit ? 'Saving...' : 'Creating...') : (taskToEdit ? 'Save Changes' : 'Create Task')}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default TaskForm;
