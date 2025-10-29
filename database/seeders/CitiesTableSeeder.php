<?php

namespace Database\Seeders;

use App\Models\City;
use App\Models\Province;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;

class CitiesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $ids = Province::query()->pluck('id');

        $cities = $ids->flatMap(function ($pid) {
            $json = Http::retry(3, 200)
                ->acceptJson()
                ->withHeaders(['key' => config('services.rajaongkir.api_key')])
                ->get(rtrim(config('services.rajaongkir.endpoints.city') . '/' . $pid))
                ->json();

            return collect(data_get($json, 'data', []))
                ->map(fn($c) => [
                    'id' => (int) $c['id'],
                    'province_id' => $pid,
                    'name' => $c['name']
                ]);
        });

        $cities->chunk(500)->each(
            fn($chunk) => City::upsert($chunk->all(), ['id'], ['name', 'province_id'])
        );
    }
}
