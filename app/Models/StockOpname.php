<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockOpname extends Model
{
    protected $guarded = ['id', 'created_at', 'updated_at'];

    /**
     * Get the stock opname details associated with the stock opname.
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function details()
    {
        return $this->hasMany(StockOpnameDetail::class);
    }
}
