<?php
/**
 * Template Name: Contact
 *
 * @package First_A_Sports
 */

get_header();

$fas_brand    = fas_mod('brand_name');
$fas_phone    = fas_mod('whatsapp_number');
$fas_email    = fas_mod('email');
$fas_ig_handle = fas_mod('instagram_handle');
$fas_ig_url   = fas_mod('instagram_url');
$fas_maps_url = fas_mod('maps_url');
$fas_embed    = fas_mod('maps_embed_url');
$fas_location = fas_mod('location_label');
?>

<section class="fas-dark-band">
    <div class="fas-container">
        <div class="fas-hero-rise" style="max-width:640px;">
            <p class="fas-eyebrow">Get in Touch</p>
            <h1 class="fas-display" style="margin:0 0 12px;font-size:clamp(36px,6vw,60px);font-weight:800;text-transform:uppercase;line-height:1;">Contact <?php echo esc_html($fas_brand); ?></h1>
            <p style="margin:0;font-size:15px;line-height:1.6;color:rgba(255,255,255,0.78);">
                Reach out directly on WhatsApp, send an email, or follow our Instagram for new drops in sportswear, gymwear, and casual fashion wear.
            </p>
        </div>
    </div>
</section>

<section class="fas-section" style="border-top:0;">
    <div class="fas-container">
        <div class="fas-contact-grid">
            <div style="display:flex;flex-direction:column;gap:24px;" class="fas-reveal">
                <div class="fas-box">
                    <h2 class="fas-display" style="margin:0 0 20px;font-size:24px;text-transform:uppercase;">Contact Details</h2>

                    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid #F0F0F0;">
                        <div>
                            <div style="font-size:12px;color:#525252;">WhatsApp Number</div>
                            <a href="<?php echo esc_url(fas_whatsapp_url()); ?>" target="_blank" rel="noopener noreferrer" style="font-size:16px;font-weight:600;"><?php echo esc_html($fas_phone); ?></a>
                        </div>
                        <button type="button" data-copy="<?php echo esc_attr($fas_phone); ?>" class="fas-btn-outline" style="min-height:36px;padding:6px 12px;font-size:11px;">Copy</button>
                    </div>

                    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid #F0F0F0;">
                        <div style="min-width:0;">
                            <div style="font-size:12px;color:#525252;">Email Address</div>
                            <a href="mailto:<?php echo esc_attr($fas_email); ?>" style="font-size:16px;font-weight:600;word-break:break-all;"><?php echo esc_html($fas_email); ?></a>
                        </div>
                        <button type="button" data-copy="<?php echo esc_attr($fas_email); ?>" class="fas-btn-outline" style="min-height:36px;padding:6px 12px;font-size:11px;">Copy</button>
                    </div>

                    <div style="padding:14px 0 20px;">
                        <div style="font-size:12px;color:#525252;">Instagram</div>
                        <a href="<?php echo esc_url($fas_ig_url); ?>" target="_blank" rel="noopener noreferrer" style="font-size:16px;font-weight:600;"><?php echo esc_html($fas_ig_handle); ?></a>
                    </div>

                    <a href="<?php echo esc_url(fas_whatsapp_url()); ?>" target="_blank" rel="noopener noreferrer" class="fas-drawer-wa" style="border-radius:0;">
                        <?php echo fas_whatsapp_icon_svg('fas-wa-svg'); ?>
                        <span>Chat Directly on WhatsApp</span>
                    </a>
                </div>

                <div class="fas-box-dark">
                    <h2 class="fas-display" style="margin:0 0 12px;font-size:24px;text-transform:uppercase;">Location &amp; Orders</h2>
                    <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.75);">
                        <?php echo esc_html($fas_brand); ?> is located in <?php echo esc_html($fas_location); ?>, with direct order fulfillment nationwide. Open our location on Google Maps below or message us on WhatsApp for pickup directions and dispatch schedules.
                    </p>
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
                        <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Owner: <?php echo esc_html(fas_mod('owner_name')); ?></span>
                        <a href="<?php echo esc_url($fas_maps_url); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-white" style="min-height:40px;padding:8px 16px;font-size:11px;">Open in Maps</a>
                    </div>
                </div>
            </div>

            <div class="fas-box-stone fas-reveal">
                <h2 class="fas-display" style="margin:0 0 8px;font-size:24px;text-transform:uppercase;">Send an Inquiry</h2>
                <p style="margin:0 0 24px;font-size:14px;color:#525252;">Fill in your details below to send your message directly to our WhatsApp inbox.</p>

                <form id="fas-inquiry-form">
                    <div class="fas-two-col" style="gap:18px;">
                        <div class="fas-field">
                            <label for="fas-name">Your Name</label>
                            <input id="fas-name" name="name" type="text" required placeholder="Enter your full name" />
                        </div>
                        <div class="fas-field">
                            <label for="fas-contact">Phone or Email</label>
                            <input id="fas-contact" name="contact" type="text" required placeholder="WhatsApp number or email" />
                        </div>
                    </div>

                    <div class="fas-field">
                        <label for="fas-cat">Interested In</label>
                        <select id="fas-cat" name="category">
                            <option value="Sportswear">Sportswear (Football, Kits, Jerseys)</option>
                            <option value="Gymwear">Gymwear (Gloves, Trousers, Shorts)</option>
                            <option value="Casual Garments">Casual Garments (Hoodies, Shirts, Shorts)</option>
                            <option value="Sports Bags & Gym Equipment">Sports Bags &amp; Gym Equipment</option>
                            <option value="Bulk / Team Order">Bulk or Team Order</option>
                        </select>
                    </div>

                    <div class="fas-field">
                        <label for="fas-msg">Message</label>
                        <textarea id="fas-msg" name="message" rows="5" required placeholder="Tell us the items, sizes, or questions you have..."></textarea>
                    </div>

                    <button type="submit" class="fas-btn-dark">
                        <?php echo fas_whatsapp_icon_svg('fas-wa-svg fas-wa-bright'); ?>
                        <span>Send Inquiry on WhatsApp</span>
                    </button>

                    <p id="fas-inquiry-status" hidden style="margin-top:16px;padding:12px 16px;background:#F0FDF4;border:1px solid #BBF7D0;color:#15803D;font-size:14px;">
                        Your message is ready on WhatsApp. If the chat did not open automatically, tap the green WhatsApp button or message <?php echo esc_html($fas_phone); ?>.
                    </p>
                </form>
            </div>
        </div>
    </div>
</section>

<section class="fas-section fas-section-stone">
    <div class="fas-container fas-reveal">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:20px;">
            <div>
                <p class="fas-eyebrow" style="color:#525252;margin-bottom:6px;">Visit Us</p>
                <h2 class="fas-display" style="margin:0 0 4px;font-size:clamp(26px,3.5vw,38px);font-weight:800;text-transform:uppercase;">Find <?php echo esc_html($fas_brand); ?> on Google Maps</h2>
                <p style="margin:0;font-size:14px;color:#525252;"><?php echo esc_html($fas_brand . ' · ' . $fas_location); ?></p>
            </div>
            <a href="<?php echo esc_url($fas_maps_url); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-dark">Get Directions</a>
        </div>

        <div class="fas-map-frame">
            <iframe title="<?php echo esc_attr($fas_brand); ?> Location on Google Maps" src="<?php echo esc_url($fas_embed); ?>" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
    </div>
</section>

<?php get_footer(); ?>
