
import React from 'react';
import { Task } from '../types';
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
import { Card, CardContent, CardFooter, CardTitle, CardDescription } from './ui/Card'; // Added CardTitle & CardDescription

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: string, currentStatus: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  isProcessing: boolean; // To disable buttons during an operation on this item
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onEdit, onDelete, isProcessing }) => {
  return (
    <Card className={`transition-opacity ${task.is_completed ? 'opacity-60' : 'opacity-100'}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center mb-2">
               <Checkbox
                id={`task-complete-${task.id}`}
                checked={task.is_completed}
                onCheckedChange={() => onToggleComplete(task.id, task.is_completed)}
                className="mr-3 h-5 w-5"
                disabled={isProcessing}
              />
              <CardTitle className={`text-lg font-semibold ${task.is_completed ? 'line-through' : ''}`}>
                {task.title}
              </CardTitle>
            </div>
            {task.description && (
              <CardDescription className={`text-sm ml-8 ${task.is_completed ? 'line-through' : ''}`}>
                {task.description}
              </CardDescription>
            )}
          </div>
          <div className="flex space-x-2 flex-shrink-0 ml-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(task)}
              disabled={isProcessing}
              aria-label="Edit task"
            >
              <PencilIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => onDelete(task.id)}
              disabled={isProcessing}
              aria-label="Delete task"
            >
             <TrashIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground p-4 pt-0">
        Created: {new Date(task.created_at).toLocaleDateString()}
      </CardFooter>
    </Card>
  );
};

const PencilIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>
  </svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
  </svg>
);

export default TaskItem;
