<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    /**
     * Bootstrap the application for testing.
     */
    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }
}
