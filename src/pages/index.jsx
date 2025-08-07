import React, { useEffect, useMemo, useState } from "react";
import Column from "../components/Column";

const KanbanBoard = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://mocki.io/v1/282222c9-43cf-4d92-9ba0-0e0d1447f403"
        );
        const result = await response.json();

        const newResult = result.data.reduce((acc, item) => {
          const { status } = item;

          if (!acc[status]) {
            acc[status] = [];
          }

          acc[status].push(item);
          return acc;
        }, {});

        const boardColumns = Object.keys(newResult).map((status) => ({
          id: status.id,
          title: status,
          items: newResult[status] || [],
        }));

        setData(boardColumns);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredBoardData = useMemo(() => {
    if (!search) return data;

    return data.map((column) => ({
      ...column,
      items: column.items.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      ),
    }));
  }, [search, data]);

  const handleDragStart = (task, sourceColumnId) => {
    setDraggedItem({ ...task, sourceColumnId });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (targetColumnId) => {
    if (!draggedItem) return;

    const { sourceColumnId } = draggedItem;
    if (sourceColumnId === targetColumnId) {
      setDraggedItem(null);
      return;
    }

    // Pindahkan item
    setData((prevBoard) => {
      let itemToMove;

      const boardWithoutTask = prevBoard.map((column) => {
        if (column.id === sourceColumnId) {
          itemToMove = column.items.find((item) => item.id === draggedItem.id);
          return {
            ...column,
            items: column.items.filter((item) => item.id !== draggedItem.id),
          };
        }
        return column;
      });

      const finalBoard = boardWithoutTask.map((column) => {
        if (column.id === targetColumnId) {
          const movedItem = { ...itemToMove, status: targetColumnId };
          return { ...column, items: [...column.items, movedItem] };
        }
        return column;
      });

      return finalBoard;
    });

    setDraggedItem(null);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-5 flex flex-col min-h-screen">
      <div className="border-b p-5 border-gray-200">
        <input
          type="search"
          className="border border-gray-300 rounded p-2 w-60"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-col md:flex-row p-5 gap-5 overflow-x-auto flex-grow">
        {filteredBoardData.map((item) => (
          <Column
            key={item.id}
            item={item}
            draggedItem={draggedItem}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
