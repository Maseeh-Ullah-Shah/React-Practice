import React from "react";
import { Plus, Minus, RotateCcw, Hash, Zap } from "lucide-react";
import { useContext } from "react";
import { CounterStore } from "./context/CounterContext";
import { useEffect } from "react";


const Counter = () => {
  const {count,setCount} = useContext(CounterStore);
  useEffect(()=>{
    document.title = `Count-${count}`
  },[count])
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-md">
        {/* Application Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
            <Hash size={28} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Counter Studio
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            A simple and intuitive counter application.
          </p>
        </div>

        {/* Main Counter Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
          {/* Card Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-700">
              Current Counter
            </h2>

            <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              Active
            </span>
          </div>

          {/* Counter Display */}
          <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Current Value
            </p>

            <h1 className="my-4 text-7xl font-bold tabular-nums text-slate-900">
            {count}
            </h1>

            <p className="text-xs text-slate-400">Counter value</p>
          </div>

          {/* Increment and Decrement Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button

            onClick={()=>{
              setCount((prev)=>{
                if(prev>0)
                  return prev - 1
                return prev;
              })
            }}
              type="button"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-4 text-sm font-semibold text-rose-600 transition-all duration-200 hover:bg-rose-100 active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <Minus size={20} />
              Decrement
            </button>

            <button
            onClick={()=>{
              setCount((prev)=>prev + 1)
            }}
              type="button"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-700 active:scale-95"
            >
              <Plus size={20} />
              Increment
            </button>
          </div>

          {/* Quick Actions */}
          <div className="mt-7">
            <div className="mb-3 flex items-center gap-2">
              <Zap size={16} className="text-amber-500" />

              <h3 className="text-sm font-semibold text-slate-700">
                Quick Actions
              </h3>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[-10, -5, 5, 10].map((value) => (
                <button

                  key={value}
                  type="button"
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95"
                >
                  {value > 0 ? `+${value}` : value}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <div className="mt-7 border-t border-slate-200 pt-6">
            <button
            onClick={()=>setCount(0)}
              type="button"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white py-3.5 text-sm font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-100 active:scale-95"
            >
              <RotateCcw size={18} />
              Reset Counter
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-400">
          Simple. Minimal. Productive.
        </p>
      </div>
    </div>
  );
};

export default Counter;
