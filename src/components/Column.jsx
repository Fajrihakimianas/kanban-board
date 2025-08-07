import React from "react";

const Column = ({ item, draggedItem, onDragStart, onDragOver, onDrop }) => {
  // buatkan switch case color berdasarkan status
  const getColorClass = (status) => {
    switch (status) {
      case "Stuck":
        return "bg-blue-500";
      case "In Progress":
        return "bg-yellow-500";
      case "Done":
        return "bg-green-500";
      case "Ready to start":
        return "bg-red-500";
      case "Waiting for review":
        return "bg-purple-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div
      key={item.id}
      className="flex flex-col w-full md:w-72 bg-gray-300 rounded-lg overflow-hidden shadow-md"
    >
      {/* Bg sesuaikan dengan status */}
      <div
        className={`${getColorClass(
          item.title
        )} text-white p-2 font-semibold flex-shrink-0`}
      >
        {item.title} ({item.items.length})
      </div>

      <div
        onDragOver={onDragOver}
        onDrop={() => onDrop(item.id)}
        className="p-4 flex-grow overflow-y-auto"
      >
        {item.items.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={() => onDragStart(task)}
            className={`${
              draggedItem && draggedItem.id === task.id ? "opacity-50" : ""
            } bg-white p-4 space-y-4 rounded-lg mb-4 shadow-md cursor-pointer`}
          >
            <h2 className="text-sm font-semibold">{task.title}</h2>

            <div className="border-l-rose-600 border-l-4 rounded bg-gray-200 p-2 w-full">
              <p className="text-xs font-semibold">{task.type}</p>
            </div>

            {/* Avatar. hanya ambil awalan pada teks. contoh 'alicia' hanya ambil 'a' */}
            <div className="rounded-full w-8 h-8 bg-orange-700 flex items-center justify-center">
              <span className="text-white text-xs">
                {task.developer.split(" ")[0].charAt(0)}
              </span>
            </div>
          </div>
        ))}
      </div>
      {draggedItem && <div className="task-placeholder"></div>}
    </div>
  );
};

export default Column;
