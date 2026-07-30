import logo from "./logo.svg";
import "./App.css";
import Dashboard from "./Dashboard";
import data from "./data/sample.json";

const columnDefs = Object.keys(data.employees[0]).map((key) => ({
  field: key,
  headerName: key.charAt(0).toUpperCase() + key.slice(1), // Optional: Prettify header names
  sortable: true,
  filter: true,
  ...(key === "isActive" && {
    cellDataType: false,
    cellRenderer: (params) =>
      params.value ? (
        <input type="checkbox" checked />
      ) : (
        <input type="checkbox" disabled />
      ),
  }),
}));

function App() {
  return (
    <div className="ag-theme-quartz">
      <Dashboard rowData={data.employees} columnDefs={columnDefs} />
    </div>
  );
}

export default App;
