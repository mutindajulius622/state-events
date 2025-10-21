import React, { useState } from "react";

function NewTaskForm({ categories, onTaskFormSubmit }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState(categories[1]); // Start with first non-"All" category

  // Function to handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    
    // Create new task object
    const newTask = {
      text: text,
      category: category
    };
    
    // Call the callback function passed from App
    onTaskFormSubmit(newTask);
    
    // Reset form
    setText("");
    setCategory(categories[1]);
  };

  // Function to handle text input changes
  const handleTextChange = (event) => {
    setText(event.target.value);
  };

  // Function to handle category selection changes
  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
  };

  // Filter out "All" category for the dropdown
  const filteredCategories = categories.filter(cat => cat !== "All");

  return (
    <form className="new-task-form" onSubmit={handleSubmit}>
      <label>
        Details
        <input 
          type="text" 
          name="text" 
          value={text}
          onChange={handleTextChange}
        />
      </label>
      <label>
        Category
        <select 
          name="category" 
          value={category}
          onChange={handleCategoryChange}
        >
          {filteredCategories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>
      <input type="submit" value="Add task" />
    </form>
  );
}

export default NewTaskForm;