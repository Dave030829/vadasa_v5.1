<?php

namespace App\Mail;

use App\Models\Guest;
use App\Models\PromoCode;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Collection;

class BookingConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly Collection $bookings,
        public readonly Guest $guest,
        public readonly string $lang = 'hu',
        public readonly ?PromoCode $promo = null,
    ) {}

    public function envelope(): Envelope
    {
        $subject = match ($this->lang) {
            'en' => 'Booking confirmation – ',
            'de' => 'Buchungsbestätigung – ',
            default => 'Foglalás visszaigazolása – ',
        };

        return new Envelope(
            subject: $subject.$this->bookings->first()->confirmation_code,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.booking-confirmation',
        );
    }
}
