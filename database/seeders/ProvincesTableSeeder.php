<?php

namespace Database\Seeders;

use App\Models\Province;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;

class ProvincesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $json = Http::retry(3, 200)
            ->acceptJson()
            ->withHeaders(['key' => config('services.rajaongkir.api_key')])
            ->get(config('services.rajaongkir.endpoints.province'))
            ->json();

        $provinces = collect(data_get($json, 'data', []))
            ->map(fn($p) => [
                'id' => (int) $p['id'],
                'name' => $p['name']
            ]);

        $provinces->chunk(500)->each(
            fn($chunk) => Province::upsert($chunk->all(), ['id'], ['name'])
        );
    }
}
