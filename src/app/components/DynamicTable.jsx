"use client";

import React, { useState, useMemo } from "react";
import {
  Filter,
  X,
  ChevronRight,
  Inbox,
  Search,
  ArrowLeft,
  ArrowRight
} from "lucide-react";

export default function DynamicTable({
  headers,
  data,
  filterKey = "category",
  title = "Records",
}) {

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  /* ================= CATEGORY LIST ================= */

  const categories = useMemo(() => {
    const unique = Array.from(new Set(data.map((item) => item[filterKey])));
    return ["All", ...unique];
  }, [data, filterKey]);

  /* ================= FILTER DATA ================= */

  const filteredData = useMemo(() => {
    return data
      .filter((item) =>
        selectedCategory === "All"
          ? true
          : item[filterKey] === selectedCategory
      )
      .filter((item) =>
        Object.values(item)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
  }, [selectedCategory, search, data, filterKey]);

  /* ================= PAGINATION ================= */

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, page, rowsPerPage]);

  return (
    <div className="w-full mx-auto space-y-6 p-6 antialiased">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h1>
          <p className="text-sm text-slate-500 mt-1">
            Showing <span className="font-semibold text-slate-700">{paginatedData.length}</span> of {filteredData.length}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">

          {/* SEARCH */}
          <div className="flex items-center border border-slate-200 rounded-xl px-3 bg-white shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
            <Search size={16} className="text-slate-400"/>
            <input
              placeholder="Search..."
              value={search}
              onChange={(e)=>{
                setSearch(e.target.value);
                setPage(1);
              }}
              className="px-2 py-2.5 text-sm outline-none bg-transparent w-40"
            />
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex items-center border border-slate-200 rounded-xl px-3 bg-white shadow-sm hover:border-slate-300 transition-colors">
            <Filter size={16} className="text-slate-400"/>
            <select
              value={selectedCategory}
              onChange={(e)=>{
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
              className="px-2 py-2.5 text-sm font-medium outline-none bg-transparent cursor-pointer text-slate-600"
            >
              {categories.map((cat)=>(
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* ROW FILTER */}
          <select
            value={rowsPerPage}
            onChange={(e)=>{
              setRowsPerPage(Number(e.target.value));
              setPage(1);
            }}
            className="border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium bg-white shadow-sm outline-none hover:border-slate-300 transition-colors text-slate-600"
          >
            <option value={5}>5 rows</option>
            <option value={10}>10 rows</option>
            <option value={20}>20 rows</option>
          </select>

          {/* RESET */}
          {selectedCategory !== "All" && (
            <button
              onClick={()=>setSelectedCategory("All")}
              className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
            >
              <X size={18}/>
            </button>
          )}

        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50">
                {headers.map((header,i)=>(
                  <th
                    key={i}
                    className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400 text-left"
                  >
                    {header}
                  </th>
                ))}
                <th className="px-6 py-4"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedData.length > 0 ? (
                paginatedData.map((row,i)=>(
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    {Object.values(row).map((cell,j)=>(
                      <td key={j} className="px-6 py-4 text-sm text-slate-600">
                        {renderCell(cell)}
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right">
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-500 transition-colors inline-block"/>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={headers.length+1} className="py-24 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-4 bg-slate-50 rounded-full">
                        <Inbox size={40} className="text-slate-200"/>
                      </div>
                      <p className="text-slate-500 font-medium">No records found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center px-6 py-5 bg-slate-50/30 border-t border-slate-100">
          <p className="text-sm font-medium text-slate-500">
            Page <span className="text-slate-900 font-bold">{page}</span> of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={()=>setPage(page-1)}
              className="p-2 border border-slate-200 rounded-lg bg-white shadow-sm disabled:opacity-30 hover:bg-slate-50 transition-all"
            >
              <ArrowLeft size={16} className="text-slate-600"/>
            </button>

            <div className="flex gap-1">
              {[...Array(totalPages)].map((_,i)=>(
                <button
                  key={i}
                  onClick={()=>setPage(i+1)}
                  className={`min-w-[36px] h-9 text-sm font-bold rounded-lg transition-all ${
                    page === i+1
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                      : "text-slate-500 hover:bg-white hover:border-slate-300 border border-transparent"
                  }`}
                >
                  {i+1}
                </button>
              ))}
            </div>

            <button
              disabled={page === totalPages}
              onClick={()=>setPage(page+1)}
              className="p-2 border border-slate-200 rounded-lg bg-white shadow-sm disabled:opacity-30 hover:bg-slate-50 transition-all"
            >
              <ArrowRight size={16} className="text-slate-600"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderCell(value){
  const str = String(value);
  const lowerVal = str.toLowerCase();

  if(lowerVal === "active"){
    return (
      <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-bold bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 uppercase tracking-tighter">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5" />
        {str}
      </span>
    );
  }

  if(lowerVal === "inactive"){
    return (
      <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-bold bg-slate-100 text-slate-500 rounded-full border border-slate-200 uppercase tracking-tighter">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1.5" />
        {str}
      </span>
    );
  }

  return <span className="text-slate-600 font-medium">{str}</span>;
}