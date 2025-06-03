import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { supabase } from '../services/supabaseClient';
import { Task } from '../types';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/use-toast';

const ToolsPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [createdAt] = useState<Date>(new Date());
  const [processingTaskId, setProcessingTaskId] = useState<string | null>(null); // For individual item operations

  const { user } = useSelector((state: RootState) => state.auth);
  const { toast } = useToast();

  const fetchTasks = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      console.log("Fetching tasks for user ID:", user.id);
      
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', `${user.id}`);

      if (error) {
        console.error("Supabase query error:", error);
        throw error;
      }
      
      console.log("Tasks fetched successfully:", data?.length || 0, "tasks");
      setTasks(data || []);
    } catch (error: any) {
      console.error("Error in fetchTasks:", error);
      toast({ title: 'Error Fetching Tasks', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, toast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleFormSubmit = async (taskData: Omit<Task, 'id' | 'user_id' | 'created_at'>, taskId?: string) => {
    if (!user) return;
    setProcessingTaskId(taskId || 'form-submission'); // Indicate general form submission if not specific task ID
    
    try {
      if (taskId) {
        const { error } = await supabase
          .from('tasks')
          .update({ ...taskData, user_id: user.id })
          .eq('id', taskId)
          .eq('user_id', user.id) 
          .eq('created_at', createdAt);
        if (error) throw error;
        toast({ title: 'Task Updated', description: `Task "${taskData.title}" has been updated.` });
      } else {
        const { error } = await supabase
          .from('tasks')
          .insert([{ ...taskData, user_id: user.id}]);
        if (error) throw error;
        toast({ title: 'Task Created', description: `Task "${taskData.title}" has been added.` });
      }
      setShowForm(false);
      setEditingTask(null);
      fetchTasks();
    } catch (error: any) {
      toast({ title: taskId ? 'Error Updating Task' : 'Error Creating Task', description: error.message, variant: 'destructive' });
    } finally {
      setProcessingTaskId(null);
    }
  };

  const handleToggleComplete = async (taskId: string, currentStatus: boolean) => {
    if (!user) return;
    setProcessingTaskId(taskId);
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ is_completed: !currentStatus })
        .eq('id', taskId)
        .eq('user_id', user.id);
      if (error) throw error;
      setTasks(prevTasks => prevTasks.map(t => t.id === taskId ? {...t, is_completed: !currentStatus} : t));
      toast({ title: 'Task Status Updated', description: `Task marked as ${!currentStatus ? 'complete' : 'incomplete'}.` });
    } catch (error: any) {
      toast({ title: 'Error Updating Status', description: error.message, variant: 'destructive' });
    } finally {
      setProcessingTaskId(null);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!user) return;
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    setProcessingTaskId(taskId);
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)
        .eq('user_id', user.id);
      if (error) throw error;
      toast({ title: 'Task Deleted', description: 'The task has been successfully deleted.' });
      fetchTasks(); // Refresh list
    } catch (error: any) {
      toast({ title: 'Error Deleting Task', description: error.message, variant: 'destructive' });
    } finally {
      setProcessingTaskId(null);
    }
  };

  const openNewTaskForm = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Task Manager</h1>
        {!showForm && (
          <Button onClick={openNewTaskForm}>
            <PlusIcon className="mr-2 h-4 w-4" /> Add New Task
          </Button>
        )}
      </div>

      {showForm && (
        <TaskForm
          taskToEdit={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={() => { setShowForm(false); setEditingTask(null); }}
          isLoading={processingTaskId === 'form-submission' || (editingTask !== null && processingTaskId === editingTask.id)}
        />
      )}

      {loading && !tasks.length && <p>Loading tasks...</p>}
      {!loading && !tasks.length && !showForm && (
        <div className="text-center py-10">
            <p className="text-muted-foreground text-lg">You have no tasks yet.</p>
            <Button onClick={openNewTaskForm} className="mt-4">Create Your First Task</Button>
        </div>
      )}

      {!showForm && tasks.length > 0 && (
        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              isProcessing={processingTaskId === task.id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default ToolsPage;
