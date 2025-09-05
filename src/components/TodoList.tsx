"use client";
import { useState } from "react";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import { Calendar } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";
import { CalendarIcon, Plus, Trash2 } from "lucide-react";
import { format } from "date-fns";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  // Initial todos array
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: "1",
      text: "Review project requirements",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "2",
      text: "Design user interface mockups",
      completed: true,
      createdAt: new Date(),
    },
    {
      id: "3",
      text: "Implement authentication system",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "4",
      text: "Write unit tests",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "5",
      text: "Deploy to staging environment",
      completed: true,
      createdAt: new Date(),
    },
    {
      id: "6",
      text: "Conduct code review",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "7",
      text: "Update documentation",
      completed: false,
      createdAt: new Date(),
    },
    {
      id: "8",
      text: "Prepare demo presentation",
      completed: false,
      createdAt: new Date(),
    },
  ]);

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo: Todo = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTodos([todo, ...todos]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Animated Header */}
      <div
        className="text-center transform transition-all duration-700 hover:scale-105"
        style={{ animation: "fadeInDown 0.8s ease-out" }}
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-800 bg-clip-text text-transparent mb-3">
          Todo List
        </h1>
        <p className="text-gray-600 text-lg">
          Stay organized and productive ✨
        </p>
      </div>

      {/* Animated Date Picker */}
      <div
        className="transform transition-all duration-500"
        style={{ animation: "slideInLeft 0.6s ease-out 0.2s both" }}
      >
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full h-14 bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 hover:from-purple-100 hover:to-indigo-100 transition-all duration-300 transform hover:scale-102 hover:shadow-lg group"
            >
              <CalendarIcon className="mr-3 h-5 w-5 text-purple-600 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-purple-700 font-semibold text-lg">
                {date ? format(date, "PPP") : "Pick A Date"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 w-auto shadow-2xl border-purple-200 animate-in slide-in-from-top-2 duration-200">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(date) => {
                setDate(date);
                setOpen(false);
              }}
              className="rounded-lg"
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Animated Add Todo Input */}
      <div
        className="transform transition-all duration-500"
        style={{ animation: "slideInRight 0.6s ease-out 0.4s both" }}
      >
        <div className="flex gap-3">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new todo..."
            className="flex-1 h-14 px-5 rounded-xl border-2 border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gradient-to-r from-purple-50/50 to-indigo-50/50 placeholder-gray-500 transition-all duration-300 text-lg font-medium hover:shadow-md focus:shadow-lg"
          />
          <Button
            onClick={addTodo}
            className="h-14 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl group rounded-xl"
          >
            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-200" />
          </Button>
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div
        className="transform transition-all duration-500"
        style={{ animation: "fadeIn 0.6s ease-out 0.6s both" }}
      >
        <div className="bg-gray-100 rounded-full h-3 mb-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${
                todos.length > 0
                  ? (todos.filter((todo) => todo.completed).length /
                      todos.length) *
                    100
                  : 0
              }%`,
            }}
          ></div>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600 font-medium">
            {todos.filter((todo) => !todo.completed).length} of {todos.length}{" "}
            tasks remaining
          </span>
          <div className="flex gap-4">
            <span className="flex items-center gap-2 text-purple-600">
              <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse"></div>
              Pending
            </span>
            <span className="flex items-center gap-2 text-green-600">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
              Completed
            </span>
          </div>
        </div>
      </div>

      {/* Animated Todo List */}
      <ScrollArea className="h-[400px] pr-2 overflow-y-auto">
        <div className="flex flex-col gap-3">
          {todos.map((todo, index) => (
            <Card
              key={todo.id}
              className={`group p-5 transition-all duration-500 hover:shadow-xl transform hover:scale-102 border-l-4 cursor-pointer ${
                todo.completed
                  ? "bg-gradient-to-r from-green-50/70 to-emerald-50/70 border-l-green-400 scale-95 opacity-75"
                  : "bg-gradient-to-r from-purple-900 to-indigo-500 border-l-purple-400 hover:border-l-indigo-500 hover:from-purple-100/60 hover:to-indigo-100/60"
              }`}
              style={{
                animation: `slideInUp 0.6s ease-out ${index * 0.1 + 0.8}s both`,
                transformOrigin: "bottom",
              }}
            >
              <div className="flex items-center gap-4">
                <Checkbox
                  id={todo.id}
                  checked={todo.completed}
                  onCheckedChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-indigo-500 data-[state=checked]:border-purple-500 transition-all duration-300 hover:scale-110"
                />
                <label
                  htmlFor={todo.id}
                  className={`flex-1 cursor-pointer transition-all duration-300 text-base font-medium ${
                    todo.completed
                      ? "text-gray-500 line-through transform scale-95"
                      : "text-gray-800 hover:text-purple-700"
                  }`}
                >
                  {todo.text}
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-gray-400 hover:text-red-500 hover:bg-red-50 transform hover:scale-110 hover:rotate-12"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}

          {todos.length === 0 && (
            <div
              className="text-center py-16 text-gray-500 transform transition-all duration-500"
              style={{ animation: "bounceIn 0.8s ease-out" }}
            >
              <div className="text-6xl mb-4 animate-bounce">📝</div>
              <p className="text-xl mb-3 font-semibold text-gray-600">
                No todos yet
              </p>
              <p className="text-base text-gray-500">
                Add your first task above to get started!
              </p>
            </div>
          )}
        </div>
      </ScrollArea>

      <style jsx>{`
        @keyframes fadeInDown {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          0% {
            opacity: 0;
            transform: translateX(-50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          0% {
            opacity: 0;
            transform: translateX(50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInUp {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default TodoList;
