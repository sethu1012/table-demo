import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { useState, useRef, useEffect } from "react";

type Person = {
  id: number;
  name: string;
  age: number;
  email: string;
  department: string;
  salary: number;
  startDate: string;
  status: "Active" | "Inactive" | "On Leave";
};

const generateDemoData = (): Person[] => [
  {
    id: 1,
    name: "John Doe",
    age: 28,
    email: "john.doe@company.com",
    department: "Engineering",
    salary: 85000,
    startDate: "2022-01-15",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    age: 32,
    email: "jane.smith@company.com",
    department: "Marketing",
    salary: 72000,
    startDate: "2021-03-22",
    status: "Active",
  },
  {
    id: 3,
    name: "Bob Johnson",
    age: 45,
    email: "bob.johnson@company.com",
    department: "Engineering",
    salary: 95000,
    startDate: "2019-07-10",
    status: "Active",
  },
  {
    id: 4,
    name: "Alice Brown",
    age: 29,
    email: "alice.brown@company.com",
    department: "Design",
    salary: 68000,
    startDate: "2023-02-01",
    status: "On Leave",
  },
  {
    id: 5,
    name: "Charlie Wilson",
    age: 38,
    email: "charlie.wilson@company.com",
    department: "Sales",
    salary: 78000,
    startDate: "2020-11-15",
    status: "Active",
  },
  {
    id: 6,
    name: "Diana Martinez",
    age: 26,
    email: "diana.martinez@company.com",
    department: "HR",
    salary: 62000,
    startDate: "2023-05-10",
    status: "Active",
  },
  {
    id: 7,
    name: "Edward Davis",
    age: 41,
    email: "edward.davis@company.com",
    department: "Engineering",
    salary: 110000,
    startDate: "2018-09-05",
    status: "Active",
  },
  {
    id: 8,
    name: "Fiona Garcia",
    age: 33,
    email: "fiona.garcia@company.com",
    department: "Finance",
    salary: 74000,
    startDate: "2021-01-20",
    status: "Inactive",
  },
  {
    id: 9,
    name: "George Miller",
    age: 27,
    email: "george.miller@company.com",
    department: "Marketing",
    salary: 65000,
    startDate: "2023-04-15",
    status: "Active",
  },
  {
    id: 10,
    name: "Hannah Taylor",
    age: 35,
    email: "hannah.taylor@company.com",
    department: "Design",
    salary: 71000,
    startDate: "2020-06-10",
    status: "Active",
  },
];

const EditableCell = ({
  value,
  onChange,
}: {
  value: any;
  onChange: (value: any) => void;
}) => {
  const [currentValue, setCurrentValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleBlur = () => {
    onChange(currentValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onChange(currentValue);
      e.preventDefault();
    } else if (e.key === "Escape") {
      setCurrentValue(value);
    } else if (e.key === "Tab") {
      // Save before tabbing away
      onChange(currentValue);
    }
  };

  useEffect(() => {}, []);

  return (
    <input
      ref={inputRef}
      type="text"
      value={currentValue || ""}
      onChange={(e) => setCurrentValue(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className="w-full px-2 py-1 border border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none rounded"
      autoFocus={false}
    />
  );
};

const SelectCell = ({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) => {
  const [currentValue, setCurrentValue] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setCurrentValue(newValue);
    onChange(newValue);
  };

  return (
    <select
      value={currentValue}
      onChange={handleChange}
      className="w-full px-2 py-1 border border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none rounded"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

const createColumns = (
  updateData: (rowIndex: number, columnId: string, value: any) => void
): ColumnDef<Person>[] => [
  {
    accessorKey: "id",
    header: "ID",
    size: 50,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "id", value)}
        />
      );
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    size: 150,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "name", value)}
        />
      );
    },
  },
  {
    accessorKey: "age",
    header: "Age",
    size: 60,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "age", value)}
        />
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    size: 250,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "email", value)}
        />
      );
    },
  },
  {
    accessorKey: "department",
    header: "Department",
    size: 120,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "department", value)}
        />
      );
    },
  },
  {
    accessorKey: "salary",
    header: "Salary",
    size: 100,
    cell: ({ row, getValue }) => {
      const salary = getValue() as number;
      return (
        <EditableCell
          value={salary}
          onChange={(value) => updateData(row.index, "salary", value)}
        />
      );
    },
  },
  {
    accessorKey: "startDate",
    header: "Start Date",
    size: 100,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "startDate", value)}
        />
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    size: 100,
    cell: ({ row, getValue }) => {
      return (
        <EditableCell
          value={getValue()}
          onChange={(value) => updateData(row.index, "status", value)}
        />
      );
    },
  },
];

export function Table() {
  const [data, setData] = useState<Person[]>(generateDemoData());
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const updateData = (rowIndex: number, columnId: string, value: any) => {
    setData((old) =>
      old.map((row, index) => {
        if (index === rowIndex) {
          // Convert back to numbers for id, age and salary if needed
          let finalValue = value;
          if (columnId === "id" || columnId === "age" || columnId === "salary") {
            finalValue = Number(value) || 0;
          }
          return {
            ...old[rowIndex],
            [columnId]: finalValue,
          };
        }
        return row;
      })
    );
  };

  const columns = createColumns(updateData);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Employee Data Table</h1>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table
          className="min-w-full bg-white border border-gray-200"
          role="table"
        >
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200 cursor-pointer hover:bg-gray-100"
                    onClick={header.column.getToggleSortingHandler()}
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder ? null : (
                      <div className="flex items-center justify-between">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getCanSort() && (
                          <span className="ml-2">
                            {header.column.getIsSorted() === "asc"
                              ? "↑"
                              : header.column.getIsSorted() === "desc"
                              ? "↓"
                              : "↕"}
                          </span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-b border-gray-100"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50">
            {table.getFooterGroups().map((footerGroup) => (
              <tr key={footerGroup.id}>
                {footerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-t border-gray-200"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.footer,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </tfoot>
        </table>
      </div>
    </div>
  );
}
