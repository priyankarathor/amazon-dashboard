"use client";

import { useState } from "react";

export default function DynamicForm({ fields = [], onSubmit }) {
  const initialState = {};

  fields.forEach((field) => {
    initialState[field.name] = field.defaultValue || "";
  });

  const [formData, setFormData] = useState(initialState);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {fields.map((field) => {
        switch (field.type) {

          case "text":
          case "number":
            return (
              <div key={field.name}>
                <label className="block text-sm font-bold mb-1">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>
            );

          case "textarea":
            return (
              <div key={field.name}>
                <label className="block text-sm font-bold mb-1">
                  {field.label}
                </label>
                <textarea
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full border rounded-xl px-4 py-2"
                />
              </div>
            );

          case "select":
            return (
              <div key={field.name}>
                <label className="block text-sm font-bold mb-1">
                  {field.label}
                </label>
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-2"
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            );

          case "checkbox":
            return (
              <div key={field.name} className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  name={field.name}
                  checked={formData[field.name]}
                  onChange={handleChange}
                />
                <label>{field.label}</label>
              </div>
            );

          default:
            return null;
        }
      })}

      <button
        type="submit"
        className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
      >
        Submit
      </button>
    </form>
  );
}