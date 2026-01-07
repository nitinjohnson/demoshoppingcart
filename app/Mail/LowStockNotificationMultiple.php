<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Collection;

class LowStockNotificationMultiple extends Mailable
{
    use Queueable, SerializesModels;

    public $products;
    public $orderNumber;

    /**
     * Create a new message instance.
     */
    public function __construct(Collection $products, ?string $orderNumber = null)
    {
        $this->products = $products->load('category');
        $this->orderNumber = $orderNumber;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $count = $this->products->count();
        $subject = $count === 1 
            ? 'Low Stock Alert - ' . $this->products->first()->name
            : "Low Stock Alert - {$count} Products";
        
        return new Envelope(
            subject: $subject,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.low-stock-notification-multiple',
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
