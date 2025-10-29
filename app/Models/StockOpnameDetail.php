<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockOpnameDetail extends Model
{
    protected $guarded = ['id', 'created_at', 'updated_at'];

    /**
     * Get the product associated with the stock opname detail.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function product()
    {
        return $this->belongsTo(Product::class);
    }


    /**
     * Get the stock total associated with the stock opname detail.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function stockTotal()
    {
        return $this->belongsTo(StockTotal::class, 'product_id', 'product_id');
    }
}
