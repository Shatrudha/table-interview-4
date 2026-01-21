import { useSelector } from "react-redux";
import { useMemo, useState } from "react";
import * as XLSX from "xlsx";

export default function DataTable() {
  const data = useSelector((state) => state.table.data);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({ key: null, dir: "asc" });

  const pageSize = 10;

  const filtered = useMemo(() => {
    return data.filter((row) =>
      Object.values(row)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [data, search]);

  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    return [...filtered].sort((a, b) => {
      if (a[sort.key] < b[sort.key]) return sort.dir === "asc" ? -1 : 1;
      if (a[sort.key] > b[sort.key]) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sort]);

  const paginated = sorted.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const toggleSort = (key) => {
    setSort((prev) => ({
      key,
      dir: prev.dir === "asc" ? "desc" : "asc",
    }));
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(sorted);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, "table-data.xlsx");
  };

  return (
    <div className="bg-white p-4 rounded shadow overflow-x-auto">
      <div className="flex flex-col md:flex-row gap-2 mb-3">
        <input
          className="border p-2 rounded w-full"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={downloadExcel}
          className="bg-green-600 text-white px-4 rounded"
        >
          Download Excel
        </button>
      </div>

      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            {["name", "email", "phone", "industry"].map((col) => (
              <th
                key={col}
                onClick={() => toggleSort(col)}
                className="p-2 border cursor-pointer"
              >
                {col.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginated.map((row) => (
            <tr key={row.id}>
              <td className="p-2 border">{row.name}</td>
              <td className="p-2 border">{row.email}</td>
              <td className="p-2 border">{row.phone}</td>
              <td className="p-2 border">{row.industry}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-wrap gap-2 mt-3">
        {Array.from({ length: Math.ceil(sorted.length / pageSize) }).map(
          (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border rounded ${
                page === i + 1 ? "bg-blue-600 text-white" : ""
              }`}
            >
              {i + 1}
            </button>
          )
        )}
      </div>
    </div>
  );
}
