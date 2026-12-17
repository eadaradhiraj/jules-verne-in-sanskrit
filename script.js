document.addEventListener("DOMContentLoaded", () => {
  const tables = document.querySelectorAll(".bilingual-table");

  tables.forEach((table) => {
    const cells = table.querySelectorAll("td");

    const clearHighlights = () => {
      cells.forEach((cell) => {
        cell.classList.remove("is-selected", "is-counterpart");
      });
    };

    const handleSelect = (clickedCell) => {
      const wasSelected = clickedCell.classList.contains("is-selected");
      clearHighlights();

      if (wasSelected) {
        return;
      }

      const colIndex = clickedCell.cellIndex;
      const currentRow = clickedCell.parentElement;

      clickedCell.classList.add("is-selected");

      Array.from(table.rows).forEach((row) => {
        if (row !== currentRow && row.cells[colIndex]) {
          row.cells[colIndex].classList.add("is-counterpart");
        }
      });
    };

    cells.forEach((cell) => {
      cell.setAttribute("tabindex", "0");

      cell.addEventListener("click", () => {
        handleSelect(cell);
      });

      cell.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleSelect(cell);
        }
      });
    });
  });
});
