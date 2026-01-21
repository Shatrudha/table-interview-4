import DataForm from "./components/DataForm";
import DataTable from "./components/DataTable";

export default function App() {
  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">React Table Assignment</h1>
      <DataForm />
      <DataTable />
    </div>
  );
}
