import {AgGridReact} from 'ag-grid-react';
import { useState } from 'react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import type { ColDef, ICellRendererParams, RowSelectedEvent, ValueGetterParams, ValueFormatterParams, GetRowIdParams, SelectionChangedEvent  } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { Snackbar } from '@mui/material';
import Footer from '../../organisms/Footer';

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
    status?: AttendanceStatus;
};

function editStatusRenderer(params: ICellRendererParams<AttendanceRow, AttendanceStatus>) {
    const status = params.value || "Pending";

    function handleStatusChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const nextStatus = event.target.value as AttendanceStatus;
        params.node.setDataValue("status", nextStatus);
        params.node.setSelected(nextStatus !== "Pending");
    }

    return (
        <select
            aria-label={`Attendance status for ${params.data?.employeeName ?? "employee"}`}
            className={`approval_table__status-select approval_table__status-select--${status.toLowerCase()}`}
            onChange={handleStatusChange}
            value={status}
        >
            <option value="Pending">Pending</option>
            <option value="Approved">Approve</option>
            <option value="Rejected">Reject</option>
        </select>
    );
}
const initialRows: AttendanceRow[] = [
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

];

function createInitialRows(): AttendanceRow[] {
    return initialRows.map(copyAttendanceRow);
}

function copyAttendanceRow(row: AttendanceRow): AttendanceRow {
    return { ...row, status: row.status ?? "Pending" };
}

function handleRowSelected({ node }: RowSelectedEvent<AttendanceRow>) {
    if (!node.data) return;

    if (!node.isSelected()) {
        node.setDataValue("status", "Pending");
    } else if (!node.data.status || node.data.status === "Pending") {
        node.setDataValue("status", "Approved");
    }
}

function getAttendanceRowId({ data }: GetRowIdParams<AttendanceRow>): string {
    return String(data.id);
}

function getInTime({ data }: ValueGetterParams<AttendanceRow>): string {
    return data?.inTime || "-";
}

function getOutTime({ data }: ValueGetterParams<AttendanceRow>): string {
    return data?.outTime || "-";
}

function formatHours({ value }: ValueFormatterParams<AttendanceRow, number>): string {
    return value?.toFixed(2) ?? "-";
}

const colDefs: ColDef<AttendanceRow>[] = [
        { 
            field: "employeeId", 
            headerName: "E ID",
            minWidth: 80,
            maxWidth: 100, 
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
            valueGetter: getInTime
        },
        { 
            field: "outTime", 
            headerName: "Out Time",
            minWidth: 100,
            maxWidth: 100,
            valueGetter: getOutTime
        },
        { 
            field: "hours", 
            headerName: "Hours",
            minWidth: 100,
            maxWidth: 100,
            valueFormatter: formatHours
        },
        { 
            field: "status", 
            headerName: "Status",
            minWidth: 100,
            // maxWidth: 130,
            cellRenderer: editStatusRenderer
        },
];

const rowSelection = {
    mode: "multiRow" as const,
    checkboxes: true,
    headerCheckbox: true,
    selectAll: "currentPage" as const,
    enableClickSelection: false,
};



export default function ApprovalTable() {
    const [rowData] = useState(createInitialRows);

    const [state, setState] = useState({open: false});
    const [message, setMessage] = useState("");

    const handleClose = () => {
        setState({ ...state, open: false });
    };

    function handleSelectionChanged(event: SelectionChangedEvent<AttendanceRow>) {
        if (
            event.source === "uiSelectAll" ||
            event.source === "uiSelectAllFiltered" ||
            event.source === "uiSelectAllCurrentPage"
        ) {
            const rowsSelected = event.selectedNodes?.length;
            if(rowsSelected){
                setMessage(`${rowsSelected} rows are selected.`);                
            }
            else{
                setMessage("All the selections are removed.");
            }
            setState({...state, open: true});
        }
    }

    return(
        <div className="approval-table">
            <Snackbar
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={state.open}
                onClose={handleClose}
                message={message}
            />
            <div className="ag-theme-alpine attendance-grid">
                <AgGridReact
                    theme="legacy"
                    rowData={rowData}
                    columnDefs={colDefs}
                    getRowId={getAttendanceRowId}
                    rowSelection={rowSelection}
                    onRowSelected={handleRowSelected}
                    onSelectionChanged={handleSelectionChanged}
                    rowHeight={40}
                    pagination={true}
                    paginationPageSize={10}
                    paginationPageSizeSelector={[10, 20, 50]}
                />
            </div>

            <Footer/>
            
        </div>
    )
}
