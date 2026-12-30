<?php
/**
 * Template Name: About Us
 *
 * @package First_A_Sports
 */

get_header();

$fas_brand = fas_mod('brand_name');
$fas_stages = array(
    array(
        'title' => 'Cutting & Pattern Layout',
        'text'  => 'Dedicated cutting tables where team jersey panels, gymwear pieces, and fleece garments are measured and prepared for consistent sizing across every order.',
    ),
    array(
        'title' => 'Sublimation & Design',
        'text'  => 'Full-panel sublimation printing that bonds rich team colors, numbers, and clean athletic graphics directly into breathable performance fabric.',
    ),
    array(
        'title' => 'Stitching & Quality Packing',
        'text'  => 'Industrial overlock stitching, careful thread trimming, and neat folding so every custom uniform, hoodie, and workout piece arrives ready to wear.',
    ),
);
$fas_divisions = array(
    array('title' => 'Sportswear',      'image' => 'football_kit.jpg', 'text' => 'Footballs, matched team kits, breathable jerseys, and athletic shorts prepared for club matches and daily training.'),
    array('title' => 'Gymwear',         'image' => 'gym_gloves.jpg',   'text' => 'Training trousers, flexible workout shorts, mesh shirts, padded lifting gloves, bags, and compact gym equipment.'),
    array('title' => 'Casual Garments', 'image' => 'hoodie_grey.jpg',  'text' => 'Clean heavyweight hoodies, crisp casual shirts, everyday crewneck tees, and relaxed fleece shorts built for modern streetwear.'),
);
?>

<section class="fas-video-hero">
    <video id="fas-about-video" src="<?php echo fas_media_url('about-making-unit.mp4'); ?>" autoplay muted loop playsinline preload="auto" aria-label="<?php echo esc_attr($fas_brand); ?> manufacturing unit video"></video>
    <div class="fas-video-scrim" aria-hidden="true"></div>
    <div class="fas-container fas-video-overlay">
        <div style="max-width:680px;">
            <p class="fas-eyebrow fas-hero-rise" style="animation-delay:60ms;margin-bottom:8px;"><?php echo esc_html(fas_mod('about_video_eyebrow')); ?></p>
            <h1 class="fas-display fas-hero-rise" style="animation-delay:140ms;margin:0 0 12px;font-size:clamp(34px,5.5vw,60px);font-weight:800;text-transform:uppercase;line-height:0.96;">
                <?php echo esc_html(fas_mod('about_video_headline')); ?>
            </h1>
            <p class="fas-hero-rise" style="animation-delay:220ms;margin:0;font-size:15px;line-height:1.6;color:rgba(255,255,255,0.86);">
                <?php echo esc_html(fas_mod('about_video_subtitle')); ?>
            </p>
        </div>
    </div>
</section>

<section class="fas-dark-band">
    <div class="fas-container">
        <div class="fas-two-col">
            <div class="fas-reveal">
                <p class="fas-eyebrow">About <?php echo esc_html($fas_brand); ?></p>
                <h2 class="fas-display" style="margin:0 0 18px;font-size:clamp(32px,4.5vw,48px);font-weight:800;text-transform:uppercase;line-height:0.95;">Sportswear. Gymwear. Fashion.</h2>
                <p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:rgba(255,255,255,0.78);">
                    Founded and owned by <strong style="color:#fff;"><?php echo esc_html(fas_mod('owner_name')); ?></strong>, <?php echo esc_html($fas_brand); ?> brings together reliable football gear, comfortable gymwear, and modern casual fashion garments with straightforward direct ordering.
                </p>
                <p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:rgba(255,255,255,0.78);">
                    Every piece we showcase—from match footballs and team jerseys to heavyweight cotton hoodies and padded lifting gloves—is prepared inside our unit for quality finishing, lasting stitching, and everyday comfort.
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:12px;">
                    <a href="<?php echo esc_url(fas_catalog_url()); ?>" class="fas-btn-white">Explore Catalog &rarr;</a>
                    <a href="<?php echo esc_url(fas_whatsapp_url()); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-outline-light">
                        <?php echo fas_whatsapp_icon_svg('fas-wa-svg fas-wa-bright'); ?>
                        <span>Contact Owner</span>
                    </a>
                </div>
            </div>

            <div class="fas-reveal">
                <p class="fas-eyebrow">Making Unit Process</p>
                <h3 class="fas-display" style="margin:0 0 12px;font-size:28px;font-weight:800;text-transform:uppercase;">From Raw Fabric To Ready Order</h3>
                <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.75);">
                    Our in-house production floor manages custom team orders, gym apparel, and casual garment runs under one roof so quality stays consistent from the first cut to final dispatch.
                </p>
                <div class="fas-stage-list">
                    <?php foreach ($fas_stages as $stage): ?>
                        <div class="fas-stage">
                            <h4><?php echo esc_html($stage['title']); ?></h4>
                            <p><?php echo esc_html($stage['text']); ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="fas-section fas-section-stone">
    <div class="fas-container fas-reveal" style="max-width:780px;margin-left:0;">
        <p class="fas-eyebrow" style="color:#525252;">Leadership</p>
        <h2 class="fas-display" style="margin:0 0 14px;font-size:clamp(30px,4vw,46px);font-weight:800;text-transform:uppercase;line-height:1;">Owner: <?php echo esc_html(fas_mod('owner_name')); ?></h2>
        <p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#525252;">
            <?php echo esc_html(fas_mod('owner_name')); ?> leads <?php echo esc_html($fas_brand); ?> with a focus on personal service and accessible quality. Instead of leaving customers waiting on automated checkouts, every order and inquiry is handled directly through WhatsApp so you get honest guidance on sizing, fabrics, and delivery.
        </p>
        <p style="margin:0;font-size:14px;font-weight:600;color:#0B0B0B;">
            WhatsApp: <?php echo esc_html(fas_mod('whatsapp_number')); ?> &middot; Email: <?php echo esc_html(fas_mod('email')); ?>
        </p>
    </div>
</section>

<section class="fas-section">
    <div class="fas-container">
        <div class="fas-section-head fas-reveal">
            <p class="fas-eyebrow" style="color:#525252;">What We Offer</p>
            <h2 class="fas-section-title">Our Three Collections</h2>
        </div>
        <div class="fas-promo-grid">
            <?php foreach ($fas_divisions as $div): ?>
                <div class="fas-box fas-reveal" style="padding:0;">
                    <div style="padding:16px;border-bottom:1px solid #EAEAEA;">
                        <div class="fas-card-img-wrap">
                            <img src="<?php echo fas_media_url($div['image']); ?>" alt="<?php echo esc_attr($div['title']); ?>" loading="lazy" />
                        </div>
                    </div>
                    <div style="padding:20px;">
                        <h3 style="margin:0 0 8px;font-size:16px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;"><?php echo esc_html($div['title']); ?></h3>
                        <p style="margin:0;font-size:14px;line-height:1.6;color:#525252;"><?php echo esc_html($div['text']); ?></p>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php get_footer(); ?>
