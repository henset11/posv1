<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Product extends Model
{
    protected $guarded = ['id', 'created_at', 'updated_at'];

    /**
     * Get the product's category.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Get the product's current stock total.
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasOne
     */
    public function stockTotal()
    {
        return $this->hasOne(StockTotal::class);
    }

    /**
     * Get the URL to the product's image.
     *
     * @return \Illuminate\Database\Eloquent\Casts\Attribute
     */
    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn($image) => url('/storage/products/' . $image),
        );
    }
}
