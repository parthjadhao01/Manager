"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type Task = {
  _id: string;
  title: string;
  completed: boolean;
};

export default function ProjectDetail() {
  const params = useParams();
  const projectId = params.id as string;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState("");
  const [open, setOpen] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/tasks/${projectId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const handleDeleteTask = async (taskId: string) => {
    try {
      await axios.delete(
        `http://localhost:3000/api/tasks/${projectId}/${taskId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (error) {
      console.error("Error deleting task", error);
    }
  };

  const toggleTask = async (taskId: string) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/tasks/${projectId}/${taskId}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId ? { ...task, completed: res.data.task.completed } : task
        )
      );
    } catch (error) {
      console.error("Error toggling task", error);
    }
  };

  const handleCreateTask = async () => {
    if (!newTask.trim()) return;
    try {
      const res = await axios.post(
        `http://localhost:3000/api/tasks/${projectId}`,
        { title: newTask },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setTasks((prev) => [...prev, res.data.task]);
      setNewTask("");
      setOpen(false);
    } catch (error) {
      console.error("Error creating task", error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Project Tasks</h1>
        <p className="text-gray-600">Manage your project tasks here</p>
      </div>

      {/* Task Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Tasks</h2>
          {/* Create Task Dialog */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Create Task</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add a new Task</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Task title"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
                <Button onClick={handleCreateTask}>Add Task</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task._id}
              className="flex items-center justify-between border rounded p-2"
            >
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task._id)}
                />
                <span
                  className={`${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.title}
                </span>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDeleteTask(task._id)}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
