<?php

namespace App\Filament\Resources\RaceEvents\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Illuminate\Validation\Rules\Unique;

class RaceEventForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Tabs::make()
                    ->columnSpanFull()
                    ->persistTabInQueryString()
                    ->tabs([
                        Tab::make('Identity')
                            ->icon(Heroicon::OutlinedFlag)
                            ->schema([
                                Select::make('season_id')
                                    ->relationship('season', 'title')
                                    ->searchable()
                                    ->preload()
                                    ->required(),
                                TextInput::make('event_code')
                                    ->required()
                                    ->maxLength(8)
                                    ->helperText('Unique within the season (max 8 characters).')
                                    ->unique(
                                        ignoreRecord: true,
                                        modifyRuleUsing: function (Unique $rule, Get $get): Unique {
                                            return $rule->where('season_id', $get('season_id'));
                                        },
                                    ),
                                TextInput::make('title')
                                    ->required()
                                    ->maxLength(255),
                                TextInput::make('sort_order')
                                    ->required()
                                    ->numeric()
                                    ->default(0)
                                    ->helperText('Lower numbers appear first on the calendar.'),
                            ])
                            ->columns(2),
                        Tab::make('Schedule')
                            ->icon(Heroicon::OutlinedCalendar)
                            ->schema([
                                TextInput::make('date_display')
                                    ->required()
                                    ->maxLength(255)
                                    ->helperText('Dates shown on the site, for example 3–4 April.'),
                                DateTimePicker::make('starts_at')
                                    ->required()
                                    ->native(false)
                                    ->helperText('If the session time is unpublished, use midnight on the first calendar day and say so in the description.'),
                                DateTimePicker::make('ends_at')
                                    ->native(false)
                                    ->afterOrEqual('starts_at'),
                                TextInput::make('rounds')
                                    ->required()
                                    ->maxLength(255)
                                    ->helperText('Published race numbers, or an em dash when they are not published.'),
                            ])
                            ->columns(2),
                        Tab::make('Venue and copy')
                            ->icon(Heroicon::OutlinedMapPin)
                            ->schema([
                                TextInput::make('venue')
                                    ->required()
                                    ->maxLength(255),
                                TextInput::make('country')
                                    ->required()
                                    ->maxLength(255),
                                Toggle::make('is_international')
                                    ->label('International round')
                                    ->default(false),
                                TextInput::make('highlight')
                                    ->maxLength(255)
                                    ->helperText('Short badge on the calendar, for example Earlybird tickets.'),
                                Textarea::make('description')
                                    ->required()
                                    ->rows(5)
                                    ->columnSpanFull(),
                                TextInput::make('feature_link')
                                    ->label('Ticket or feature link')
                                    ->maxLength(255)
                                    ->helperText('Absolute ticket URL (https://…) or an internal path such as /le-mans.')
                                    ->rule(function (): \Closure {
                                        return function (string $attribute, mixed $value, \Closure $fail): void {
                                            if (! is_string($value) || trim($value) === '') {
                                                return;
                                            }
                                            $value = trim($value);
                                            if (str_starts_with($value, '/')) {
                                                return;
                                            }
                                            if (filter_var($value, FILTER_VALIDATE_URL) === false) {
                                                $fail('Enter an absolute URL or a path starting with /.');
                                            }
                                        };
                                    })
                                    ->columnSpanFull(),
                            ])
                            ->columns(2),
                    ]),
            ]);
    }
}
