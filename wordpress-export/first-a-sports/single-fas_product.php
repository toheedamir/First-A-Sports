<?php
/**
 * Single Product Template
 *
 * @package First_A_Sports
 */

get_header();

while (have_posts()): the_post();
    $post_id   = get_the_ID();
    $title     = get_the_title($post_id);
    $subtitle  = (string) get_post_meta($post_id, '_fas_subtitle', true);
    $cats      = get_the_terms($post_id, 'fas_category');
    $cols      = get_the_terms($post_id, 'fas_collection');
    $cat_label = (!is_wp_error($cats) && !empty($cats)) ? $cats[0]->name : 'Apparel';
    $col_label = (!is_wp_error($cols) && !empty($cols)) ? $cols[0]->name : '';
    $img_url   = fas_product_image_url($post_id);
    $order_url = fas_whatsapp_order_url($title, $cat_label);
?>
<section class="fas-section" style="border-top:0;">
    <div class="fas-container">
        <p style="margin:0 0 24px;font-size:12px;color:#525252;text-transform:uppercase;letter-spacing:0.08em;">
            <a href="<?php echo esc_url(fas_catalog_url()); ?>">&larr; Back to Catalog</a>
        </p>

        <div class="fas-single-grid">
            <div class="fas-box" style="padding:24px;">
                <div class="fas-card-img-wrap" style="aspect-ratio:1/1;">
                    <img src="<?php echo esc_url($img_url); ?>" alt="<?php echo esc_attr($title); ?>" />
                </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:16px;">
                <p class="fas-eyebrow" style="color:#525252;margin:0;">
                    <?php echo esc_html($cat_label); ?><?php echo $col_label !== '' ? ' · ' . esc_html($col_label) : ''; ?>
                </p>
                <h1 class="fas-display" style="margin:0;font-size:clamp(28px,4vw,44px);font-weight:800;text-transform:uppercase;line-height:1.05;"><?php echo esc_html($title); ?></h1>
                <?php if ($subtitle !== ''): ?>
                    <p style="margin:0;font-size:15px;line-height:1.65;color:#525252;"><?php echo esc_html($subtitle); ?></p>
                <?php endif; ?>
                <div style="font-size:14px;line-height:1.65;color:#525252;">
                    <?php the_content(); ?>
                </div>
                <div style="padding-top:12px;">
                    <a href="<?php echo esc_url($order_url); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-dark" style="min-height:48px;padding:12px 28px;">
                        <?php echo fas_whatsapp_icon_svg('fas-wa-svg fas-wa-bright'); ?>
                        <span>Order on WhatsApp</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
<?php endwhile; get_footer(); ?>
