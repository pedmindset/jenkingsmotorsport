<?php

test('registration stays closed while the feature is disabled', function () {
    $this->get('/register')->assertNotFound();
});

test('registration attempts are rejected while the feature is disabled', function () {
    $this->post('/register', [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ])->assertNotFound();

    $this->assertGuest();
});
