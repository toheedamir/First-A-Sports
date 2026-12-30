<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<?php
$fas_brand      = fas_mod('brand_name');
$fas_home_url   = home_url('/');
$fas_shop_url   = fas_catalog_url();
$fas_about_url  = fas_page_url('about');
$fas_contact_url = fas_page_url('contact');
$fas_wa_url     = fas_whatsapp_url();

$fas_nav = array(
    array('label' => 'Home',     'url' => $fas_home_url,    'active' => is_front_page()),
    array('label' => 'Shop',     'url' => $fas_shop_url,    'active' => is_page('products') || is_post_type_archive('fas_product') || is_singular('fas_product')),
    array('label' => 'About Us', 'url' => $fas_about_url,   'active' => is_page('about')),
    array('label' => 'Contact',  'url' => $fas_contact_url, 'active' => is_page('contact')),
);
$fas_collections = array(
    array('slug' => 'sportswear', 'label' => 'Sportswear'),
    array('slug' => 'gymwear',    'label' => 'Gymwear'),
    array('slug' => 'casual',     'label' => 'Casual Garments'),
);
?>

<div class="fas-announcement">
    <div class="fas-container"><?php echo esc_html(fas_mod('announcement_text')); ?></div>
</div>

<header class="fas-header">
    <div class="fas-header-bg" aria-hidden="true">
        <img src="<?php echo fas_media_url('header-bg.jpg'); ?>" alt="" />
        <div class="fas-header-scrim"></div>
    </div>

    <div class="fas-container fas-header-inner">
        <a href="<?php echo esc_url($fas_home_url); ?>" class="fas-logo-link">
            <img src="<?php echo fas_media_url('logo-first-a-sports.png'); ?>" alt="<?php echo esc_attr($fas_brand); ?> logo" class="fas-logo-img" />
            <span class="fas-logo-text"><?php echo esc_html($fas_brand); ?></span>
        </a>

        <nav class="fas-desktop-nav" aria-label="<?php esc_attr_e('Primary Navigation', 'first-a-sports'); ?>">
            <?php foreach ($fas_nav as $item): ?>
                <a href="<?php echo esc_url($item['url']); ?>" class="fas-nav-link<?php echo $item['active'] ? ' is-active' : ''; ?>">
                    <?php echo esc_html($item['label']); ?>
                </a>
            <?php endforeach; ?>
        </nav>

        <div class="fas-header-actions">
            <a href="<?php echo esc_url($fas_wa_url); ?>" target="_blank" rel="noopener noreferrer" class="fas-btn-header-wa">
                <?php echo fas_whatsapp_icon_svg('fas-wa-svg fas-wa-green'); ?>
                <span>WhatsApp</span>
            </a>

            <button type="button" id="fas-drawer-open" class="fas-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <line x1="4" y1="7" x2="20" y2="7"></line>
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                    <line x1="4" y1="17" x2="20" y2="17"></line>
                </svg>
            </button>
        </div>
    </div>
</header>

<div id="fas-drawer" class="fas-drawer-root" aria-hidden="true">
    <button type="button" id="fas-drawer-backdrop" class="fas-drawer-backdrop" aria-label="Close navigation sidebar"></button>

    <aside class="fas-drawer-panel" role="dialog" aria-label="Mobile navigation">
        <div class="fas-drawer-head">
            <div style="display:flex;align-items:center;gap:12px;">
                <img src="<?php echo fas_media_url('logo-first-a-sports.png'); ?>" alt="<?php echo esc_attr($fas_brand); ?>" style="height:40px;width:auto;" />
                <div>
                    <div class="fas-display" style="font-size:15px;font-weight:800;color:#fff;text-transform:uppercase;letter-spacing:0.06em;"><?php echo esc_html($fas_brand); ?></div>
                    <div style="font-size:10px;color:rgba(255,255,255,0.5);text-transform:uppercase;letter-spacing:0.14em;">Menu</div>
                </div>
            </div>
            <button type="button" id="fas-drawer-close" class="fas-drawer-close" aria-label="Close menu">&times;</button>
        </div>

        <nav class="fas-drawer-nav">
            <?php foreach ($fas_nav as $idx => $item): ?>
                <a href="<?php echo esc_url($item['url']); ?>"
                   class="fas-drawer-link<?php echo $item['active'] ? ' is-active' : ''; ?>"
                   style="transition-delay: <?php echo (int) (80 + $idx * 55); ?>ms;">
                    <span><?php echo esc_html($item['label']); ?></span>
                    <span aria-hidden="true">&rsaquo;</span>
                </a>
            <?php endforeach; ?>
        </nav>

        <div class="fas-drawer-collections">
            <p class="fas-drawer-label">Collections</p>
            <div class="fas-drawer-chips">
                <?php foreach ($fas_collections as $col): ?>
                    <a href="<?php echo esc_url(fas_catalog_url(array('collection' => $col['slug']))); ?>" class="fas-drawer-chip">
                        <?php echo esc_html($col['label']); ?>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>

        <div class="fas-drawer-footer">
            <a href="<?php echo esc_url($fas_wa_url); ?>" target="_blank" rel="noopener noreferrer" class="fas-drawer-wa">
                <?php echo fas_whatsapp_icon_svg('fas-wa-svg'); ?>
                <span>Order on WhatsApp</span>
            </a>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:rgba(255,255,255,0.5);">
                <span>Owner: <?php echo esc_html(fas_mod('owner_name')); ?></span>
                <a href="<?php echo esc_url(fas_mod('instagram_url')); ?>" target="_blank" rel="noopener noreferrer" style="color:rgba(255,255,255,0.8);">Instagram</a>
            </div>
        </div>
    </aside>
</div>

<main class="fas-page-enter">
