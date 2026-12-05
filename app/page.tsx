
"use client"

import React, { useState, useEffect } from 'react'
import { FaRegTrashAlt } from "react-icons/fa";

interface Task {
    title: string;
    description: string;
}

export default function Home() {

    const [title, setTitle] = useState<string>("")
    const [description, setDescription] = useState<string>("")
    const [mainTask, setMainTask] = useState<Task[]>([]);
    const [isLoaded, setIsLoaded] = useState<boolean>(false);

    // Get tasks from localStorage first
    useEffect(() => {
        const savedTasks = localStorage.getItem("tasks");

        if (savedTasks) {
            setMainTask(JSON.parse(savedTasks) as Task[]);
        }

        setIsLoaded(true);
    }, []);

    // Save tasks whenever mainTask changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("tasks", JSON.stringify(mainTask));
        }
    }, [mainTask, isLoaded]);

    const preventReload = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setMainTask([...mainTask, { title, description }]);

        setTitle('');
        setDescription('');
    }

    const handleDelete = (index: number): void => {
        let copyTask = [...mainTask];
        copyTask.splice(index, 1);
        setMainTask(copyTask);
    };

    let renderTask = <h2>No Task Yet. Make one to Get Started.</h2>

    if (mainTask.length > 0) {
        renderTask = (
            <>
                {mainTask.map((t, index) => {
                    return (
                        <div key={index} className="relative w-64 min-h-52 p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

                            <button
                                type="button"
                                onClick={() => handleDelete(index)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                                title="Delete task"
                            >
                                <FaRegTrashAlt size={18} />
                            </button>

                            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mb-5">
                                <span className="text-amber-600 text-xl">✦</span>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {t.title}
                            </h3>

                            <p className="text-sm text-gray-500 leading-relaxed">
                                {t.description}
                            </p>
                        </div>
                    )
                })}
            </>
        )
    }

    return (
        <>
            <h1 className="bg-black text-white p-5 text-xl font-bold text-center">
                To Do List
            </h1>

            <div className='flex justify-center'>
                <form onSubmit={preventReload} className='text-center mt-5 flex flex-col gap-2'>
                    <input
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                        type="text"
                        className='bg-gray-100 px-2 text-sm border rounded-md py-1'
                        placeholder="Enter Your Task's Title"
                        required
                        value={title}
                    />

                    <input
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)}
                        type="text"
                        className='bg-gray-100 px-2 text-sm border rounded-md py-1'
                        placeholder="Enter Your Task's Description"
                        value={description}
                    />

                    <button
                        type="submit"
                        className="bg-cyan-600 text-white active:scale-95 ease-in-out duration-100"
                    >
                        Done
                    </button>
                </form>
            </div>

            <hr className='my-3' />

            <div className='p-3 bg-zinc-100'>
                <div className="flex flex-wrap justify-center gap-5">
                    {renderTask}
                </div>
            </div>
        </>
    )
}
