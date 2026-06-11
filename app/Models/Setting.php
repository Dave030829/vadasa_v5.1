<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $primaryKey = 'key';

    protected $keyType = 'string';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = ['key', 'value'];

    public static function get(string $key, mixed $default = null): mixed
    {
        return static::where('key', $key)->value('value') ?? $default;
    }

    public static function set(string $key, mixed $value): void
    {
        static::updateOrCreate(['key' => $key], ['value' => $value]);
    }

    /** @return string[] */
    public static function enabledPaymentMethods(): array
    {
        $methods = [];

        if (static::get('payment_bank_transfer_enabled', 'true') === 'true') {
            $methods[] = 'bank_transfer';
        }

        if (static::get('payment_card_enabled', 'false') === 'true') {
            $methods[] = 'card';
        }

        return $methods;
    }
}
