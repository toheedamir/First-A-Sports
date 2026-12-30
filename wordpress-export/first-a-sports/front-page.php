<?php
/**
 * Front Page Template (Home)
 *
 * @package First_A_Sports
 */

get_header();

$fas_cat_tiles = array(
    array('label' => 'HOODIES', 'slug' => 'hoodies', 'image' => 'hoodie_black.jpg'),
    array('label' => 'SHIRTS',  'slug' => 'shirts',  'image' => 'tshirt_black.jpg'),
    array('label' => 'SHORTS',  'slug' => 'shorts',  'image' => 'shorts_slate.jpg'),
    array('label' => 'JERSEYS', 'slug' => 'jerseys', 'image' => 'jersey.jpg'),
);

$fas_collections = array(
    array('slug' => 'sportswear', 'title' => 'Sportswear',       'desc' => 'Match-grade footballs, breathable team kits, jerseys, and athletic match shorts built for serious play.'),
    array('slug' => 'gymwear',    'title' => 'Gymwear',          'desc' => 'Tapered training trousers, flexible workout shorts, padded lifting gloves, gym equipment, and carry bags.'),
    array('slug' => 'casual',     'title' => 'Casual Garments',  'desc' => 'Everyday heavyweight hoodies, crisp shirts, clean crewneck tees, and relaxed fleece shorts.'),
);

$fas_promos = array(
    array('title' => 'NEW DROPS',      'sub' => 'Sportswear & Match Kits',    'slug' => 'sportswear', 'image' => 'football_kit.jpg'),
    array('title' => 'GYM ESSENTIALS', 'sub' => 'Gloves, Trousers & Shirts',  'slug' => 'gymwear',    'image' => 'gym_gloves.jpg'),
    array('title' => 'FASHION WEAR',   'sub' => 'Hoodies, Shirts & Shorts',   'slug' => 'casual',     'image' => 'hoodie_grey.jpg'),
);

$fas_ig_images = array('hoodie_black.jpg', 'football_kit.jpg', 'gym_gloves.jpg', 'hoodie_grey.jpg', 'tshirt_black.jpg', 'jersey.jpg', 'shirt_stone.jpg', 'football.jpg');
?>

<section class="fas-hero">
    <div class="fas-hero-bg" aria-hidden="true">
        <img src="<?php echo fas_media_url('hero-home-bg.jpg'); ?>" alt="" class="fas-image-settle" />
        <div class="fas-hero-scrim"></div>
    </div>
    <div class="fas-container fas-hero-content">
        <div class="fas-hero-box">
            <p class="fas-eyebrow fas-hero-rise" style="animation-delay:60ms;"><?php echo esc_html(fas_mod('hero_eyebrow')); ?></p>
            <h1 class="fas-hero-title fas-hero-rise" style="animation-delay:140ms;"><?php echo nl2br(esc_html(fas_mod('hero_headline'))); ?></h1>
            <p class="fas-hero-desc fas-hero-rise" style="animation-delay:220ms;"><?php echo esc_html(fas_mod('hero_subtitle')); ?></p>
            <div class="fas-hero-rise" style="animation-delay:310ms;">
                <a href="<?php echo esc_url(fas_catalog_url()); ?>" class="fas-btn-white">Shop Now</a>
            </div>
        </div>
    </div>
</section>

<section class="fas-trust">
    <div class="fas-container">
        <div class="fas-trust-grid">
            <div class="fas-trust-item fas-reveal"><h2>Fast Dispatch</h2><p>Direct ordering via WhatsApp</p></div>
            <div class="fas-trust-item fas-reveal"><h2>Checked Quality</h2><p>Clean stitching &amp; durable fabrics</p></div>
            <div class="fas-trust-item fas-reveal"><h2>3 Collections</h2><p>Sportswear, gymwear &amp; casual wear</p></div>
            <div class="fas-trust-item fas-reveal"><h2>Direct Support</h2><p>Speak directly with the owner</p></div>
        </div>
    </div>
</section>

<section class="fas-section" style="border-top:0;">
    <div class="fas-container">
        <div class="fas-section-head fas-reveal">
            <h2 class="fas-section-title">Shop by Category</h2>
        </div>
        <div class="fas-cat-grid">
            <?php foreach ($fas_cat_tiles as $tile): ?>
                <a href="<?php echo esc_url(fas_catalog_url(array('category' => $tile['slug']))); ?>" class="fas-cat-tile fas-reveal">
                    <img src="<?php echo fas_media_url($tile['image']); ?>" alt="<?php echo esc_attr($tile['label']); ?>" loading="lazy" />
                    <div class="fas-cat-overlay">
                        <span class="fas-cat-label"><?php echo esc_html($tile['label']); ?></span>
                        <span class="fas-cat-cta">Shop Now</span>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php foreach ($fas_collections as $idx => $col):
    $query = new WP_Query(array(
        'post_type'      => 'fas_product',
        'posts_per_page' => 8,
        'orderby'        => 'menu_order',
        'order'          => 'ASC',
        'tax_query'      => array(
            array(
                'taxonomy' => 'fas_collection',
                'field'    => 'slug',
                'terms'    => $col['slug'],
            ),
        ),
        'meta_query'     => array(
            array(
                'key'   => '_fas_featured',
                'value' => '1',
            ),
        ),
    ));
    if (!$query->have_posts()) {
        $query = new WP_Query(array(
            'post_type'      => 'fas_product',
            'posts_per_page' => 4,
            'tax_query'      => array(
                array('taxonomy' => 'fas_collection', 'field' => 'slug', 'terms' => $col['slug']),
            ),
        ));
    }
?>
<section class="fas-section<?php echo $idx % 2 === 1 ? ' fas-section-stone' : ''; ?>">
    <div class="fas-container">
        <div class="fas-section-head fas-reveal">
            <h2 class="fas-section-title"><?php echo esc_html($col['title']); ?></h2>
            <p class="fas-section-sub"><?php echo esc_html($col['desc']); ?></p>
        </div>

        <?php if ($query->have_posts()): ?>
            <div class="fas-product-grid">
                <?php $i = 0; while ($query->have_posts()): $query->the_post();
                    get_template_part('template-parts/product-card', null, array('delay_ms' => min($i * 50, 300)));
                    $i++;
                endwhile; wp_reset_postdata(); ?>
            </div>
        <?php endif; ?>

        <div style="text-align:center;margin-top:32px;" class="fas-reveal">
            <a href="<?php echo esc_url(fas_catalog_url(array('collection' => $col['slug']))); ?>" class="fas-btn-outline">
                View All <?php echo esc_html($col['title']); ?> &rarr;
            </a>
        </div>
    </div>
</section>
<?php endforeach; ?>

<section class="fas-section">
    <div class="fas-container">
        <div class="fas-promo-grid">
            <?php foreach ($fas_promos as $card): ?>
                <div class="fas-promo-card fas-reveal">
                    <div>
                        <h3><?php echo esc_html($card['title']); ?></h3>
                        <p><?php echo esc_html($card['sub']); ?></p>
                        <a href="<?php echo esc_url(fas_catalog_url(array('collection' => $card['slug']))); ?>" class="fas-btn-white" style="min-height:38px;padding:8px 20px;font-size:11px;">Explore</a>
                    </div>
                    <div class="fas-promo-thumb">
                        <img src="<?php echo fas_media_url($card['image']); ?>" alt="<?php echo esc_attr($card['title']); ?>" loading="lazy" />
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<section class="fas-ig-strip">
    <div class="fas-container fas-ig-inner">
        <div>
            <h2 class="fas-display" style="margin:0 0 4px;font-size:18px;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;">Follow Us on Instagram</h2>
            <a href="<?php echo esc_url(fas_mod('instagram_url')); ?>" target="_blank" rel="noopener noreferrer" style="font-size:12px;color:rgba(255,255,255,0.75);"><?php echo esc_html(fas_mod('instagram_handle')); ?></a>
        </div>
        <div class="fas-ig-thumbs">
            <?php foreach ($fas_ig_images as $img): ?>
                <a href="<?php echo esc_url(fas_mod('instagram_url')); ?>" target="_blank" rel="noopener noreferrer" class="fas-ig-thumb">
                    <img src="<?php echo fas_media_url($img); ?>" alt="" loading="lazy" />
                </a>
            <?php endforeach; ?>
        </div>
        <a href="<?php echo esc_url(fas_mod('instagram_url')); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-outline-light" style="min-height:42px;padding:8px 16px;">&rarr;</a>
    </div>
</section>

<?php get_footer(); ?>
