<?php
/**
 * First A Sports Theme Functions
 *
 * @package First_A_Sports
 */

if (!defined('ABSPATH')) {
    exit;
}

define('FAS_THEME_VERSION', '1.0.0');
define('FAS_THEME_DIR', get_template_directory());
define('FAS_THEME_URI', get_template_directory_uri());

/**
 * Theme defaults — editable anytime in Appearance → Customize → First A Sports Settings
 */
function fas_defaults(): array {
    return array(
        'brand_name'             => 'First A Sports',
        'owner_name'             => 'Abubaker Khalid',
        'developer_name'         => 'Huzaifa Chand',
        'developer_phone'        => '+923460414535',
        'copyright_text'         => '© 2026 First A Sports. All Rights Reserved.',
        'whatsapp_number'        => '+923187230218',
        'email'                  => 'firstasports@gmail.com',
        'instagram_handle'       => '@first_a_sports_mg',
        'instagram_url'          => 'https://www.instagram.com/first_a_sports_mg?cnvx=YjFpMzZoa2dmMDh3',
        'maps_url'               => 'https://maps.app.goo.gl/bJMMKfWv4qWBKJKc7?g_st=aw',
        'maps_embed_url'         => 'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s11471094509592084000',
        'location_label'         => 'Sialkot, Pakistan',
        'announcement_text'      => 'Direct WhatsApp Ordering · Sportswear, Gymwear & Casual Garments',
        'hero_eyebrow'           => 'New Arrivals · First A Sports',
        'hero_headline'          => "Sportswear.\nCurated.",
        'hero_subtitle'          => 'Clean athletic kits, gymwear, and everyday fashion garments. Handpicked for quality and ordered directly on WhatsApp.',
        'about_video_eyebrow'    => 'Our Making Unit',
        'about_video_headline'   => 'Crafted Inside First A Sports',
        'about_video_subtitle'   => 'Take a look inside our garment manufacturing unit—from fabric cutting and sublimated jersey panels to precision stitching and packed bulk orders.',
    );
}

function fas_mod(string $key): string {
    $defaults = fas_defaults();
    $fallback = $defaults[$key] ?? '';
    return (string) get_theme_mod('fas_' . $key, $fallback);
}

function fas_media_url(string $filename): string {
    return esc_url(FAS_THEME_URI . '/assets/media/' . ltrim($filename, '/'));
}

function fas_whatsapp_digits(string $phone): string {
    return preg_replace('/\D+/', '', $phone) ?: '923187230218';
}

function fas_whatsapp_url(string $text = ''): string {
    $base = 'https://wa.me/' . fas_whatsapp_digits(fas_mod('whatsapp_number'));
    return $text !== '' ? $base . '?text=' . rawurlencode($text) : $base;
}

function fas_whatsapp_order_url(string $product_name, string $category_label): string {
    $message = sprintf(
        'Assalam-o-Alaikum %s, I would like to order "%s" (%s). Please share availability, sizes, and delivery details.',
        fas_mod('brand_name'),
        $product_name,
        $category_label
    );
    return fas_whatsapp_url($message);
}

function fas_whatsapp_icon_svg(string $class = 'fas-wa-svg'): string {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="' . esc_attr($class) . '"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
}

/**
 * Theme Setup
 */
function fas_setup(): void {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', array(
        'height'      => 120,
        'width'       => 120,
        'flex-height' => true,
        'flex-width'  => true,
    ));
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));

    register_nav_menus(array(
        'primary' => __('Primary Navigation', 'first-a-sports'),
        'footer'  => __('Footer Company Links', 'first-a-sports'),
    ));
}
add_action('after_setup_theme', 'fas_setup');

/**
 * Enqueue Styles & Scripts
 */
function fas_enqueue_assets(): void {
    wp_enqueue_style(
        'fas-google-fonts',
        'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap',
        array(),
        null
    );

    wp_enqueue_style(
        'fas-theme-style',
        FAS_THEME_URI . '/assets/css/theme.css',
        array('fas-google-fonts'),
        FAS_THEME_VERSION
    );

    wp_enqueue_script(
        'fas-theme-script',
        FAS_THEME_URI . '/assets/js/theme.js',
        array(),
        FAS_THEME_VERSION,
        true
    );

    wp_localize_script('fas-theme-script', 'fasData', array(
        'whatsappUrl' => fas_whatsapp_url(),
        'brandName'   => fas_mod('brand_name'),
    ));
}
add_action('wp_enqueue_scripts', 'fas_enqueue_assets');

/**
 * Register Custom Post Type: Products (fas_product) & Taxonomies
 */
function fas_register_catalog_types(): void {
    register_post_type('fas_product', array(
        'labels' => array(
            'name'          => __('Products', 'first-a-sports'),
            'singular_name' => __('Product', 'first-a-sports'),
            'add_new_item'  => __('Add New Product', 'first-a-sports'),
            'edit_item'     => __('Edit Product', 'first-a-sports'),
            'all_items'     => __('All Products', 'first-a-sports'),
            'menu_name'     => __('Products', 'first-a-sports'),
        ),
        'public'        => true,
        'has_archive'   => 'catalog',
        'rewrite'       => array('slug' => 'product'),
        'menu_icon'     => 'dashicons-store',
        'menu_position' => 5,
        'supports'      => array('title', 'editor', 'thumbnail', 'excerpt', 'page-attributes'),
        'show_in_rest'  => true,
    ));

    register_taxonomy('fas_collection', array('fas_product'), array(
        'labels' => array(
            'name'          => __('Collections', 'first-a-sports'),
            'singular_name' => __('Collection', 'first-a-sports'),
        ),
        'hierarchical'      => true,
        'public'            => true,
        'show_admin_column' => true,
        'show_in_rest'      => true,
        'rewrite'           => array('slug' => 'collection'),
    ));

    register_taxonomy('fas_category', array('fas_product'), array(
        'labels' => array(
            'name'          => __('Categories', 'first-a-sports'),
            'singular_name' => __('Category', 'first-a-sports'),
        ),
        'hierarchical'      => true,
        'public'            => true,
        'show_admin_column' => true,
        'show_in_rest'      => true,
        'rewrite'           => array('slug' => 'product-category'),
    ));
}
add_action('init', 'fas_register_catalog_types');

/**
 * Product Meta Boxes (Subtitle, Featured on Home, Bundled Image Fallback)
 */
function fas_add_product_meta_boxes(): void {
    add_meta_box(
        'fas_product_details',
        __('Product Details', 'first-a-sports'),
        'fas_render_product_meta_box',
        'fas_product',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'fas_add_product_meta_boxes');

function fas_render_product_meta_box(WP_Post $post): void {
    wp_nonce_field('fas_save_product_meta', 'fas_product_meta_nonce');
    $subtitle   = (string) get_post_meta($post->ID, '_fas_subtitle', true);
    $featured   = (string) get_post_meta($post->ID, '_fas_featured', true);
    $image_file = (string) get_post_meta($post->ID, '_fas_image_file', true);
    ?>
    <p>
        <label for="fas_subtitle"><strong><?php esc_html_e('Short Subtitle / Fabric Note', 'first-a-sports'); ?></strong></label><br />
        <input type="text" id="fas_subtitle" name="fas_subtitle" value="<?php echo esc_attr($subtitle); ?>" class="large-text" placeholder="e.g. Heavyweight fleece pullover hoodie with clean finish" />
    </p>
    <p>
        <label>
            <input type="checkbox" name="fas_featured" value="1" <?php checked($featured, '1'); ?> />
            <strong><?php esc_html_e('Show this product on the Home Page', 'first-a-sports'); ?></strong>
        </label>
    </p>
    <p>
        <label for="fas_image_file"><strong><?php esc_html_e('Bundled Theme Image Filename (used if no Featured Image is uploaded)', 'first-a-sports'); ?></strong></label><br />
        <input type="text" id="fas_image_file" name="fas_image_file" value="<?php echo esc_attr($image_file); ?>" class="regular-text" />
    </p>
    <?php
}

function fas_save_product_meta(int $post_id): void {
    if (!isset($_POST['fas_product_meta_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['fas_product_meta_nonce'])), 'fas_save_product_meta')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    if (isset($_POST['fas_subtitle'])) {
        update_post_meta($post_id, '_fas_subtitle', sanitize_text_field(wp_unslash($_POST['fas_subtitle'])));
    }
    update_post_meta($post_id, '_fas_featured', isset($_POST['fas_featured']) ? '1' : '0');
    if (isset($_POST['fas_image_file'])) {
        update_post_meta($post_id, '_fas_image_file', sanitize_file_name(wp_unslash($_POST['fas_image_file'])));
    }
}
add_action('save_post_fas_product', 'fas_save_product_meta');

/**
 * Product Image URL helper (WordPress Featured Image first, bundled media fallback second)
 */
function fas_product_image_url(int $post_id): string {
    if (has_post_thumbnail($post_id)) {
        $url = get_the_post_thumbnail_url($post_id, 'large');
        if ($url) {
            return esc_url($url);
        }
    }
    $file = (string) get_post_meta($post_id, '_fas_image_file', true);
    if ($file !== '') {
        return fas_media_url($file);
    }
    return fas_media_url('jersey.jpg');
}

/**
 * Safe Catalog URL helper (uses Shop page if created, else CPT archive)
 */
function fas_catalog_url(array $args = array()): string {
    $shop_page = get_page_by_path('products');
    $base = $shop_page ? get_permalink($shop_page->ID) : get_post_type_archive_link('fas_product');
    if (!$base) {
        $base = home_url('/products/');
    }
    return !empty($args) ? add_query_arg($args, $base) : $base;
}

function fas_page_url(string $slug): string {
    if ($slug === 'home') {
        return home_url('/');
    }
    $page = get_page_by_path($slug);
    return $page ? get_permalink($page->ID) : home_url('/' . trim($slug, '/') . '/');
}

/**
 * Category & Collection banner images in Shop
 */
function fas_get_banner_config(string $collection = '', string $category = ''): ?array {
    $cat_banners = array(
        'jerseys' => array(
            'image'    => fas_media_url('banner-jerseys.jpg'),
            'position' => 'center 28%',
            'opacity'  => '0.75',
        ),
        'hoodies' => array(
            'image'    => fas_media_url('banner-hoodies.jpg'),
            'position' => 'center center',
            'opacity'  => '0.85',
        ),
        'shirts'  => array(
            'image'    => fas_media_url('banner-shirts.jpg'),
            'position' => 'center 35%',
            'opacity'  => '0.80',
        ),
    );
    $col_banners = array(
        'gymwear' => array(
            'image'    => fas_media_url('banner-gymwear.jpg'),
            'position' => 'center 22%',
            'opacity'  => '0.80',
        ),
    );

    if ($category !== '' && isset($cat_banners[$category])) {
        return $cat_banners[$category];
    }
    if ($collection !== '' && isset($col_banners[$collection])) {
        return $col_banners[$collection];
    }
    return null;
}

/**
 * WordPress Customizer Settings (Appearance → Customize → First A Sports Settings)
 */
function fas_customize_register(WP_Customize_Manager $wp_customize): void {
    $wp_customize->add_section('fas_brand_section', array(
        'title'    => __('First A Sports Settings', 'first-a-sports'),
        'priority' => 30,
    ));

    $fields = array(
        'brand_name'           => array('Brand Name', 'text'),
        'owner_name'           => array('Owner Name', 'text'),
        'developer_name'       => array('Developer Name', 'text'),
        'developer_phone'      => array('Developer Phone / WhatsApp', 'text'),
        'copyright_text'       => array('Copyright Text', 'text'),
        'whatsapp_number'      => array('Store WhatsApp Number', 'text'),
        'email'                => array('Email Address', 'email'),
        'instagram_handle'     => array('Instagram Handle', 'text'),
        'instagram_url'        => array('Instagram URL', 'url'),
        'maps_url'             => array('Google Maps Link', 'url'),
        'maps_embed_url'       => array('Google Maps Embed URL', 'url'),
        'location_label'       => array('City / Country Label', 'text'),
        'announcement_text'    => array('Top Announcement Strip Text', 'text'),
        'hero_eyebrow'         => array('Home Hero Eyebrow', 'text'),
        'hero_headline'        => array('Home Hero Headline', 'textarea'),
        'hero_subtitle'        => array('Home Hero Subtitle', 'textarea'),
        'about_video_eyebrow'  => array('About Video Eyebrow', 'text'),
        'about_video_headline' => array('About Video Headline', 'text'),
        'about_video_subtitle' => array('About Video Subtitle', 'textarea'),
    );

    $defaults = fas_defaults();
    foreach ($fields as $key => $meta) {
        $wp_customize->add_setting('fas_' . $key, array(
            'default'           => $defaults[$key] ?? '',
            'sanitize_callback' => $meta[1] === 'url' ? 'esc_url_raw' : 'sanitize_textarea_field',
        ));
        $wp_customize->add_control('fas_' . $key, array(
            'label'   => __($meta[0], 'first-a-sports'),
            'section' => 'fas_brand_section',
            'type'    => $meta[1],
        ));
    }
}
add_action('customize_register', 'fas_customize_register');

/**
 * One-Click Catalog & Pages Importer inside Tools → First A Sports Setup
 */
function fas_register_setup_page(): void {
    add_management_page(
        __('First A Sports Setup', 'first-a-sports'),
        __('First A Sports Setup', 'first-a-sports'),
        'manage_options',
        'fas-setup',
        'fas_render_setup_page'
    );
}
add_action('admin_menu', 'fas_register_setup_page');

function fas_import_catalog_data(): array {
    $json_path = FAS_THEME_DIR . '/data/products.json';
    if (!file_exists($json_path)) {
        return array('error' => 'data/products.json not found in theme folder.');
    }
    $raw = file_get_contents($json_path);
    $data = json_decode((string) $raw, true);
    if (!is_array($data)) {
        return array('error' => 'Could not parse data/products.json.');
    }

    $created_terms = 0;
    foreach ($data['collections'] ?? array() as $col) {
        if (!term_exists($col['id'], 'fas_collection')) {
            wp_insert_term($col['title'], 'fas_collection', array(
                'slug'        => $col['id'],
                'description' => $col['description'],
            ));
            $created_terms++;
        }
    }
    foreach ($data['categories'] ?? array() as $cat) {
        if (!term_exists($cat['id'], 'fas_category')) {
            wp_insert_term($cat['label'], 'fas_category', array(
                'slug'        => $cat['id'],
                'description' => $cat['description'],
            ));
            $created_terms++;
        }
    }

    $page_defs = array(
        'home'     => array('title' => 'Home', 'template' => ''),
        'products' => array('title' => 'Shop', 'template' => 'page-products.php'),
        'about'    => array('title' => 'About Us', 'template' => 'page-about.php'),
        'contact'  => array('title' => 'Contact', 'template' => 'page-contact.php'),
    );
    $page_ids = array();
    foreach ($page_defs as $slug => $meta) {
        $existing = get_page_by_path($slug);
        if ($existing) {
            $page_ids[$slug] = $existing->ID;
        } else {
            $pid = wp_insert_post(array(
                'post_title'  => $meta['title'],
                'post_name'   => $slug,
                'post_type'   => 'page',
                'post_status' => 'publish',
            ));
            if ($pid && !is_wp_error($pid)) {
                $page_ids[$slug] = $pid;
                if ($meta['template'] !== '') {
                    update_post_meta($pid, '_wp_page_template', $meta['template']);
                }
            }
        }
    }
    if (!empty($page_ids['home'])) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $page_ids['home']);
    }

    $created_products = 0;
    foreach ($data['products'] ?? array() as $idx => $p) {
        $existing = get_page_by_path($p['id'], OBJECT, 'fas_product');
        if ($existing) {
            continue;
        }
        $pid = wp_insert_post(array(
            'post_title'   => $p['name'],
            'post_name'    => $p['id'],
            'post_content' => $p['subtitle'],
            'post_excerpt' => $p['subtitle'],
            'post_type'    => 'fas_product',
            'post_status'  => 'publish',
            'menu_order'   => $idx,
        ));
        if ($pid && !is_wp_error($pid)) {
            update_post_meta($pid, '_fas_subtitle', $p['subtitle']);
            update_post_meta($pid, '_fas_featured', !empty($p['featuredOnHome']) ? '1' : '0');
            update_post_meta($pid, '_fas_image_file', $p['imageFile']);
            wp_set_object_terms($pid, array($p['collection']), 'fas_collection');
            wp_set_object_terms($pid, array($p['category']), 'fas_category');
            $created_products++;
        }
    }

    flush_rewrite_rules();

    return array(
        'terms'    => $created_terms,
        'products' => $created_products,
        'pages'    => count($page_ids),
    );
}

function fas_render_setup_page(): void {
    if (!current_user_can('manage_options')) {
        return;
    }
    $result = null;
    if (isset($_POST['fas_run_import']) && check_admin_referer('fas_run_import_nonce')) {
        $result = fas_import_catalog_data();
    }
    ?>
    <div class="wrap">
        <h1><?php esc_html_e('First A Sports — One-Click Setup', 'first-a-sports'); ?></h1>
        <p><?php esc_html_e('Click the button below to automatically create the Home, Shop, About Us, and Contact pages, all 3 Collections, all 9 Categories, and import all 91 products with their bundled images.', 'first-a-sports'); ?></p>
        <?php if (is_array($result)): ?>
            <?php if (!empty($result['error'])): ?>
                <div class="notice notice-error"><p><?php echo esc_html($result['error']); ?></p></div>
            <?php else: ?>
                <div class="notice notice-success"><p>
                    <?php
                    echo esc_html(sprintf(
                        'Setup complete! %d pages ready, %d new terms created, %d new products imported. Visit Settings → Permalinks and click Save if any link needs refreshing.',
                        $result['pages'],
                        $result['terms'],
                        $result['products']
                    ));
                    ?>
                </p></div>
            <?php endif; ?>
        <?php endif; ?>
        <form method="post">
            <?php wp_nonce_field('fas_run_import_nonce'); ?>
            <p><button type="submit" name="fas_run_import" class="button button-primary button-hero">
                <?php esc_html_e('Import Pages, Categories & All 91 Products', 'first-a-sports'); ?>
            </button></p>
        </form>
        <hr />
        <p><strong><?php esc_html_e('How to edit your site:', 'first-a-sports'); ?></strong></p>
        <ul>
            <li><?php esc_html_e('• Products → Edit any product name, photo, subtitle, category, or Home Page featured toggle.', 'first-a-sports'); ?></li>
            <li><?php esc_html_e('• Appearance → Customize → First A Sports Settings → Edit brand text, WhatsApp number, email, Instagram, Google Maps, owner & developer details.', 'first-a-sports'); ?></li>
        </ul>
    </div>
    <?php
}
