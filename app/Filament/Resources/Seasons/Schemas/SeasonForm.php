<?php

namespace App\Filament\Resources\Seasons\Schemas;

use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Str;

/**
 * Season admin form, split so calendar copy is not one long page.
 */
class SeasonForm
{
    /**
     * @return Schema Form with identity, public copy, and objectives on separate tabs.
     */
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Tabs::make()
                    ->columnSpanFull()
                    ->persistTabInQueryString()
                    ->tabs([
                        Tab::make('Identity')
                            ->icon(Heroicon::OutlinedIdentification)
                            ->schema([
                                TextInput::make('title')
                                    ->required()
                                    ->maxLength(255)
                                    ->live(onBlur: true)
                                    ->afterStateUpdated(function (string $operation, $state, Set $set): void {
                                        if ($operation === 'create' && is_string($state) && $state !== '') {
                                            $set('slug', Str::slug($state));
                                        }
                                    }),
                                TextInput::make('slug')
                                    ->required()
                                    ->maxLength(255)
                                    ->unique(ignoreRecord: true)
                                    ->helperText('Used in the public URL: /season/{slug}'),
                                TextInput::make('year')
                                    ->required()
                                    ->numeric()
                                    ->minValue(1980)
                                    ->maxValue(2100),
                                Toggle::make('is_active')
                                    ->label('Active season')
                                    ->helperText('The active season is what /season redirects to, and what the homepage countdown uses.')
                                    ->default(false),
                                Textarea::make('summary')
                                    ->rows(3)
                                    ->columnSpanFull(),
                            ])
                            ->columns(2),
                        Tab::make('Public page')
                            ->icon(Heroicon::OutlinedDocumentText)
                            ->schema([
                                TextInput::make('meta.page_title')
                                    ->label('Page title')
                                    ->maxLength(255),
                                Textarea::make('meta.page_description')
                                    ->label('Meta description')
                                    ->rows(3)
                                    ->columnSpanFull(),
                                TextInput::make('meta.hero.headline_primary')
                                    ->label('Hero line')
                                    ->maxLength(255),
                                TextInput::make('meta.hero.headline_accent')
                                    ->label('Hero accent')
                                    ->maxLength(255),
                                Textarea::make('meta.hero.intro')
                                    ->label('Hero intro')
                                    ->rows(3)
                                    ->columnSpanFull(),
                                Textarea::make('meta.countdown_note')
                                    ->label('Countdown note')
                                    ->rows(2)
                                    ->helperText('Shown under the next-race clock. Say when the clock is a calendar date rather than a session time.')
                                    ->columnSpanFull(),
                                Toggle::make('meta.show_champion_recap')
                                    ->label('Show the 2026 champion recap blocks')
                                    ->helperText('Leave off for a future season. Those blocks talk about the title already being won.')
                                    ->columnSpanFull(),
                                TextInput::make('previous_season_banner.eyebrow')
                                    ->label('Previous season eyebrow')
                                    ->maxLength(255),
                                TextInput::make('previous_season_banner.title')
                                    ->label('Previous season title')
                                    ->maxLength(255),
                                Textarea::make('previous_season_banner.body')
                                    ->label('Previous season body')
                                    ->rows(3)
                                    ->columnSpanFull(),
                                TextInput::make('meta.result_banner.eyebrow')
                                    ->label('Result banner eyebrow')
                                    ->maxLength(255),
                                TextInput::make('meta.result_banner.title')
                                    ->label('Result banner title')
                                    ->maxLength(255),
                                Textarea::make('meta.result_banner.body')
                                    ->label('Result banner body')
                                    ->rows(3)
                                    ->columnSpanFull(),
                                TextInput::make('meta.result_banner.link')
                                    ->label('Result banner link')
                                    ->maxLength(255),
                                TextInput::make('meta.result_banner.link_label')
                                    ->label('Result banner link label')
                                    ->maxLength(255),
                                TextInput::make('meta.result_banner.next_up')
                                    ->label('Result banner next line')
                                    ->maxLength(255)
                                    ->columnSpanFull(),
                            ])
                            ->columns(2),
                        Tab::make('Objectives')
                            ->icon(Heroicon::OutlinedFlag)
                            ->schema([
                                Repeater::make('objectives')
                                    ->schema([
                                        TextInput::make('title')
                                            ->required()
                                            ->maxLength(255),
                                        TextInput::make('icon')
                                            ->required()
                                            ->maxLength(64)
                                            ->helperText('Lucide name, for example Trophy, Flag, Wrench.'),
                                        Textarea::make('description')
                                            ->required()
                                            ->rows(3)
                                            ->columnSpanFull(),
                                    ])
                                    ->columns(2)
                                    ->collapsible()
                                    ->itemLabel(fn (?array $state): ?string => $state['title'] ?? null)
                                    ->addActionLabel('Add objective')
                                    ->columnSpanFull(),
                            ]),
                    ]),
            ]);
    }
}
