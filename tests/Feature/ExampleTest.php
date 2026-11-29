<?php

use Database\Seeders\MotorsportContentSeeder;

it('returns a successful response', function () {
    $this->seed(MotorsportContentSeeder::class);

    $response = $this->get('/');

    $response->assertOk();
});
