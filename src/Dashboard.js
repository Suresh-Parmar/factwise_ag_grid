import React, { useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Dashboard = (props) => {
  const { rowData, columnDefs } = props;

  // Grid Options
  const defaultColDef = {
    flex: 1,
    minWidth: 150,
    resizable: true,
  };

  return (
    <div className="container-fluid vh-100">
      <div className="p-4">
        <h1 className="mb-4">AG Grid Dashboard</h1>
        <div
          className="ag-theme-bootstrap ag-theme-alpine"
          style={{ height: "60vh", width: "100%" }}
        >
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowSelection="multiple"
            pagination={true}
            paginationPageSize={5}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
