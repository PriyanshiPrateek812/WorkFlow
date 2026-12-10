import {useState} from 'react';
import {AgGridReact} from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import type { ICellRendererParams } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

ModuleRegistry.registerModules([AllCommunityModule]);

type AttendanceStatus = "Approved" | "Pending" | "Rejected";

type AttendanceRow = {
    id: number;
    employeeId: string;
    employeeName: string;
    loggedDate: string;
    inTime: string;
    outTime: string;
    hours: number;
    status: AttendanceStatus;
};

function editStatusRenderer(params: ICellRendererParams<AttendanceRow, AttendanceStatus>) {
    const status = params.value || "Pending";

    return (
        <select
            aria-label={`Attendance status for ${params.data?.employeeName ?? "employee"}`}
            className={`approval_table__status-select approval_table__status-select--${status.toLowerCase()}`}
            onChange={(event) => params.node.setDataValue("status", event.target.value)}
            value={status}
        >
            <option value="Pending">Pending</option>
            <option value="Approved">Approve</option>
            <option value="Rejected">Reject</option>
        </select>
    );
}
export default function ApprovalTable() {
    const [rowData] = useState([
        { id: 1, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-31", inTime: "", outTime: "18:00", hours: 9},
        { id: 2, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-30", inTime: "09:05", outTime: "18:10", hours: 9.1},
        { id: 3, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-29", inTime: "08:55", outTime: "17:55", hours: 9},
        { id: 4, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-26", inTime: "09:10", outTime: "18:00", hours: 8.8},
        { id: 5, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-24", inTime: "09:00", outTime: "18:00", hours: 9},
        { id: 6, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-23", inTime: "09:15", outTime: "18:05", hours: 8.8 },
        { id: 7, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-22", inTime: "09:00", outTime: "18:00", hours: 9 },
        { id: 8, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-19", inTime: "09:00", outTime: "18:00", hours: 9 },
        { id: 9, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-18", inTime: "09:20", outTime: "18:00", hours: 8.7},
        { id: 10, employeeId: "10061", employeeName: "Aarav Sharma", loggedDate: "2025-12-17", inTime: "09:00", outTime: "17:30", hours: 8.5},
        { id: 11, employeeId: "10062", employeeName: "Ananya Iyer", loggedDate: "2025-12-31", inTime: "09:10", outTime: "18:10", hours: 9 },
        { id: 12, employeeId: "10062", employeeName: "Ananya Iyer", loggedDate: "2025-12-30", inTime: "08:50", outTime: "17:45", hours: 8.9 },
        { id: 13, employeeId: "10063", employeeName: "Rohan Mehta", loggedDate: "2025-12-31", inTime: "09:00", outTime: "18:00", hours: 9 },
        { id: 14, employeeId: "10063", employeeName: "Rohan Mehta", loggedDate: "2025-12-30", inTime: "09:25", outTime: "18:15", hours: 8.8 },
        { id: 15, employeeId: "10064", employeeName: "Diya Nair", loggedDate: "2025-12-31", inTime: "08:45", outTime: "17:45", hours: 9 },
        { id: 16, employeeId: "10064", employeeName: "Diya Nair", loggedDate: "2025-12-30", inTime: "09:00", outTime: "18:30", hours: 9.5 },
        { id: 17, employeeId: "10065", employeeName: "Kabir Patel", loggedDate: "2025-12-31", inTime: "09:15", outTime: "18:00", hours: 8.8 },
        { id: 18, employeeId: "10065", employeeName: "Kabir Patel", loggedDate: "2025-12-30", inTime: "08:55", outTime: "18:05", hours: 9.2 },
        { id: 19, employeeId: "10066", employeeName: "Meera Shah", loggedDate: "2025-12-31", inTime: "09:05", outTime: "18:00", hours: 8.9 },
        { id: 20, employeeId: "10066", employeeName: "Meera Shah", loggedDate: "2025-12-30", inTime: "09:00", outTime: "17:45", hours: 8.8 },

    ])
    const [colDefs, setColDefs] = useState([
        { 
            field: "employeeId", 
            headerName: "Employee ID",
            minWidth: 100,
            maxWidth: 120, 
        },
        { 
            field: "employeeName", 
            headerName: "Employee Name",
            minWidth: 150,
            maxWidth: 200, 
        },
        { 
            field: "loggedDate", 
            headerName: "Logged Date",
            minWidth: 100,
            maxWidth: 120, 
        },
        { 
            field: "inTime", 
            headerName: "In Time",
            minWidth: 100,
            maxWidth: 100,  
            valueGetter: (params: { data: { inTime: string } }) => {
                const inTime = params.data.inTime;
                return inTime ? inTime : "-";
            }
        },
        { 
            field: "outTime", 
            headerName: "Out Time",
            minWidth: 100,
            maxWidth: 100,
            valueGetter: (params: { data: { outTime: string } }) => {
                const outTime = params.data.outTime;
                return outTime ? outTime : "-";
            }
        },
        { 
            field: "hours", 
            headerName: "Hours",
            minWidth: 100,
            maxWidth: 100,
            valueFormatter: (params: { value: number }) => params.value.toFixed(2)
        },
        { 
            field: "status", 
            headerName: "Status",
            minWidth: 100,
            maxWidth: 130,
            cellRenderer: editStatusRenderer
        },
    ]);
    return(
        <div className="ag-theme-alpine attendance-grid">
            <AgGridReact
                rowData={rowData}
                columnDefs={colDefs}
                rowHeight={40}
                pagination={true}
                paginationPageSize={10}
                paginationPageSizeSelector={[10, 20, 50]}
            />
        </div>
    )
}
