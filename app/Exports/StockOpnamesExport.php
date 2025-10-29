<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class StockOpnamesExport implements FromCollection, WithHeadings
{
    protected $stockOpname;
    protected $row = 1;

    public function __construct($stockOpname)
    {
        $this->stockOpname = $stockOpname;
    }

    public function collection()
    {
        return $this->stockOpname->details->map(function ($detail) {
            return [
                'No.' => $this->row++,
                'Date' => $this->stockOpname->opname_date,
                'Status' => ucfirst($this->stockOpname->status),
                'Product Name' => $detail->product->name ?? 'No product',
                'Physical Quantity' => $detail->physical_quantity ?? 0,
                'System Quantity' => $detail->stockTotal->total_stock ?? 0,
                'Quantity Difference' => $detail->quantity_difference ?? 0,
            ];
        });
    }

    public function headings(): array
    {
        return [
            'No.',
            'Date',
            'Status',
            'Product Name',
            'Physical Quantity',
            'System Quantity',
            'Quantity Difference',
        ];
    }
}
