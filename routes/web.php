<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\ChampionshipPageController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\DriverPageController;
use App\Http\Controllers\GalleryPageController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LegacyPageController;
use App\Http\Controllers\LeMansPageController;
use App\Http\Controllers\MachinePageController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\PartnershipPageController;
use App\Http\Controllers\PressKitPageController;
use App\Http\Controllers\SeasonPageController;
use App\Http\Controllers\SitemapController;
use App\Models\Season;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', HomeController::class)->name('home');

Route::get('/legacy', LegacyPageController::class)->name('legacy');

Route::get('/the-machine', MachinePageController::class)->name('the-machine');

Route::get('/partners', PartnershipPageController::class)->name('partners');

Route::get('/season', function () {
    $season = Season::resolveForPublicRedirect();

    return redirect()->route('season.show', ['season' => $season->slug]);
})->name('season');

Route::get('/season/{season:slug}', SeasonPageController::class)->name('season.show');

Route::get('/le-mans', LeMansPageController::class)->name('le-mans');

Route::get('/championship', ChampionshipPageController::class)->name('championship');

Route::get('/contact', [ContactController::class, 'show'])->name('contact');
Route::post('/contact', [ContactController::class, 'storeContact'])->name('contact.store');
Route::post('/sponsorship', [ContactController::class, 'storeSponsorship'])->name('sponsorship.store');
Route::post('/newsletter/subscribe', [NewsletterController::class, 'subscribe'])->name('newsletter.subscribe');

Route::get('/privacy-policy', function () {
    return Inertia::render('PrivacyPolicy');
})->name('privacy-policy');

Route::get('/terms-of-service', function () {
    return Inertia::render('TermsOfService');
})->name('terms-of-service');

Route::get('/cookie-policy', function () {
    return Inertia::render('CookiePolicy');
})->name('cookie-policy');

Route::get('/gallery', GalleryPageController::class)->name('gallery');

Route::get('/press', PressKitPageController::class)->name('press');

Route::get('/drivers/{driver:slug}', DriverPageController::class)->name('drivers.show');

Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/category/{category:slug}', [BlogController::class, 'showByCategory'])->name('blog.category');
Route::get('/blog/tag/{tag:slug}', [BlogController::class, 'showByTag'])->name('blog.tag');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

require __DIR__.'/settings.php';
