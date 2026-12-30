<?php
/**
 * Reusable Product Card Template Part
 *
 * @package First_A_Sports
 */

$post_id     = get_the_ID();
$title       = get_the_title($post_id);
$subtitle    = (string) get_post_meta($post_id, '_fas_subtitle', true);
if ($subtitle === '') {
    $subtitle = wp_strip_all_tags(get_the_excerpt($post_id));
}
$cats        = get_the_terms($post_id, 'fas_category');
$cols        = get_the_terms($post_id, 'fas_collection');
$cat_label   = (!is_wp_error($cats) && !empty($cats)) ? $cats[0]->name : 'Apparel';
$col_label   = (!is_wp_error($cols) && !empty($cols)) ? $cols[0]->name : '';
$img_url     = fas_product_image_url($post_id);
$order_url   = fas_whatsapp_order_url($title, $cat_label);
$delay_ms    = isset($args['delay_ms']) ? (int) $args['delay_ms'] : 0;
?>
<article class="fas-card fas-card-enter"<?php echo $delay_ms > 0 ? ' style="animation-delay:' . $delay_ms . 'ms;"' : ''; ?>>
    <a href="<?php the_permalink(); ?>" class="fas-card-media">
        <div class="fas-card-img-wrap">
            <img src="<?php echo esc_url($img_url); ?>" alt="<?php echo esc_attr($title . ' — ' . $cat_label); ?>" loading="lazy" />
        </div>
    </a>

    <div class="fas-card-body">
        <p class="fas-card-meta">
            <?php echo esc_html($cat_label); ?><?php echo $col_label !== '' ? ' · ' . esc_html($col_label) : ''; ?>
        </p>

        <h3 class="fas-card-title">
            <a href="<?php the_permalink(); ?>"><?php echo esc_html($title); ?></a>
        </h3>

        <?php if ($subtitle !== ''): ?>
            <p class="fas-card-sub"><?php echo esc_html($subtitle); ?></p>
        <?php endif; ?>

        <a href="<?php echo esc_url($order_url); ?>" target="_blank" rel="noopener noreferrer" class="fas-card-wa">
            <?php echo fas_whatsapp_icon_svg('fas-wa-svg fas-wa-bright'); ?>
            <span class="fas-wa-label-mobile">Order</span>
            <span class="fas-wa-label-desktop">Order on WhatsApp</span>
        </a>
    </div>
</article>
