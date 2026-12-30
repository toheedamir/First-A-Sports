<?php
/**
 * Template Name: Product Catalog
 *
 * @package First_A_Sports
 */

get_header();

$selected_col = isset($_GET['collection']) ? sanitize_title(wp_unslash($_GET['collection'])) : '';
$selected_cat = isset($_GET['category']) ? sanitize_title(wp_unslash($_GET['category'])) : '';

$collections = get_terms(array('taxonomy' => 'fas_collection', 'hide_empty' => false));
$categories  = get_terms(array('taxonomy' => 'fas_category', 'hide_empty' => false));

$heading = 'All Products';
if ($selected_cat !== '' && !is_wp_error($categories)) {
    foreach ($categories as $t) {
        if ($t->slug === $selected_cat) { $heading = $t->name; break; }
    }
} elseif ($selected_col !== '' && !is_wp_error($collections)) {
    foreach ($collections as $t) {
        if ($t->slug === $selected_col) { $heading = $t->name; break; }
    }
}

$banner = fas_get_banner_config($selected_col, $selected_cat);

$tax_query = array();
if ($selected_col !== '') {
    $tax_query[] = array('taxonomy' => 'fas_collection', 'field' => 'slug', 'terms' => $selected_col);
}
if ($selected_cat !== '') {
    $tax_query[] = array('taxonomy' => 'fas_category', 'field' => 'slug', 'terms' => $selected_cat);
}

$query = new WP_Query(array(
    'post_type'      => 'fas_product',
    'posts_per_page' => -1,
    'orderby'        => 'menu_order',
    'order'          => 'ASC',
    'tax_query'      => $tax_query,
));
?>

<section class="fas-catalog-banner<?php echo $banner ? ' has-banner' : ''; ?>">
    <?php if ($banner): ?>
        <div class="fas-catalog-banner-bg" aria-hidden="true">
            <img src="<?php echo esc_url($banner['image']); ?>" alt="" class="fas-image-settle" style="object-position:<?php echo esc_attr($banner['position']); ?>;opacity:<?php echo esc_attr($banner['opacity']); ?>;" />
            <div class="fas-catalog-banner-scrim"></div>
        </div>
    <?php endif; ?>

    <div class="fas-container fas-catalog-inner">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;">
            <div class="fas-hero-rise" style="max-width:640px;">
                <p class="fas-eyebrow" style="<?php echo $banner ? '' : 'color:#525252;'; ?>margin-bottom:8px;">Product Catalog</p>
                <h1 class="fas-display" style="margin:0 0 10px;font-size:clamp(36px,6vw,58px);font-weight:800;text-transform:uppercase;line-height:1;">
                    <?php echo esc_html($heading); ?>
                </h1>
                <p style="margin:0;font-size:15px;line-height:1.6;color:<?php echo $banner ? 'rgba(255,255,255,0.85)' : '#525252'; ?>;">
                    Explore our collection of sportswear, gymwear, and casual fashion garments. Order directly on WhatsApp.
                </p>
            </div>
            <p style="margin:0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:<?php echo $banner ? 'rgba(255,255,255,0.85)' : '#525252'; ?>;">
                <?php echo (int) $query->found_posts; ?> items
            </p>
        </div>

        <div class="fas-filter-row">
            <a href="<?php echo esc_url(fas_catalog_url()); ?>" class="fas-filter-btn<?php echo ($selected_col === '' && $selected_cat === '') ? ' is-active' : ''; ?>">All Collections</a>
            <?php if (!is_wp_error($collections)): foreach ($collections as $col): ?>
                <a href="<?php echo esc_url(fas_catalog_url(array('collection' => $col->slug))); ?>" class="fas-filter-btn<?php echo $selected_col === $col->slug ? ' is-active' : ''; ?>">
                    <?php echo esc_html($col->name); ?>
                </a>
            <?php endforeach; endif; ?>
        </div>

        <div class="fas-cat-pills">
            <a href="<?php echo esc_url(fas_catalog_url($selected_col ? array('collection' => $selected_col) : array())); ?>" class="fas-cat-pill<?php echo $selected_cat === '' ? ' is-active' : ''; ?>">All Categories</a>
            <?php if (!is_wp_error($categories)): foreach ($categories as $cat): ?>
                <a href="<?php echo esc_url(fas_catalog_url(array('category' => $cat->slug))); ?>" class="fas-cat-pill<?php echo $selected_cat === $cat->slug ? ' is-active' : ''; ?>">
                    <?php echo esc_html($cat->name); ?>
                </a>
            <?php endforeach; endif; ?>
        </div>
    </div>
</section>

<section class="fas-section" style="border-top:0;">
    <div class="fas-container">
        <?php if ($query->have_posts()): ?>
            <div class="fas-product-grid">
                <?php $i = 0; while ($query->have_posts()): $query->the_post();
                    get_template_part('template-parts/product-card', null, array('delay_ms' => min(($i % 12) * 35, 385)));
                    $i++;
                endwhile; wp_reset_postdata(); ?>
            </div>
        <?php else: ?>
            <div class="fas-box-stone" style="max-width:480px;margin:24px auto;text-align:center;">
                <h2 class="fas-display" style="margin:0 0 8px;text-transform:uppercase;">No matching items</h2>
                <p style="font-size:14px;color:#525252;">Reset the filter to view the full catalog.</p>
                <a href="<?php echo esc_url(fas_catalog_url()); ?>" class="fas-btn-dark">Show All</a>
            </div>
        <?php endif; ?>

        <div class="fas-box-dark" style="margin-top:48px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
            <div style="max-width:560px;">
                <h2 class="fas-display" style="margin:0 0 8px;font-size:28px;text-transform:uppercase;">Custom Team Kits &amp; Bulk Orders</h2>
                <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.75);">Send us your required items, quantities, or custom designs directly on WhatsApp and we will respond promptly.</p>
            </div>
            <a href="<?php echo esc_url(fas_whatsapp_url()); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-white">
                <?php echo fas_whatsapp_icon_svg('fas-wa-svg fas-wa-green'); ?>
                <span>Message on WhatsApp</span>
            </a>
        </div>
    </div>
</section>

<?php get_footer(); ?>
