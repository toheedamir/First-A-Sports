</main>

<?php
$fas_brand      = fas_mod('brand_name');
$fas_dev_phone  = fas_mod('developer_phone');
$fas_dev_wa     = 'https://wa.me/' . fas_whatsapp_digits($fas_dev_phone);
?>

<footer class="fas-footer">
    <div class="fas-container">
        <div class="fas-footer-grid">
            <div>
                <a href="<?php echo esc_url(home_url('/')); ?>" style="display:inline-flex;align-items:center;gap:12px;margin-bottom:14px;">
                    <img src="<?php echo fas_media_url('logo-first-a-sports.png'); ?>" alt="<?php echo esc_attr($fas_brand); ?> logo" style="height:44px;width:auto;" />
                    <span class="fas-display" style="font-size:24px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;"><?php echo esc_html($fas_brand); ?></span>
                </a>
                <p style="margin:0;font-size:14px;line-height:1.6;color:#525252;max-width:300px;">
                    Curated sportswear, gymwear, and casual fashion garments. Handpicked for everyday wear and direct ordering.
                </p>
            </div>

            <div>
                <h3>Shop</h3>
                <ul>
                    <li><a href="<?php echo esc_url(fas_catalog_url()); ?>">All Products</a></li>
                    <li><a href="<?php echo esc_url(fas_catalog_url(array('collection' => 'sportswear'))); ?>">Sportswear</a></li>
                    <li><a href="<?php echo esc_url(fas_catalog_url(array('collection' => 'gymwear'))); ?>">Gymwear</a></li>
                    <li><a href="<?php echo esc_url(fas_catalog_url(array('collection' => 'casual'))); ?>">Casual Garments</a></li>
                </ul>
            </div>

            <div>
                <h3>Company</h3>
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
                    <li><a href="<?php echo esc_url(fas_page_url('about')); ?>">About Us</a></li>
                    <li><a href="<?php echo esc_url(fas_page_url('contact')); ?>">Contact</a></li>
                </ul>
            </div>

            <div>
                <h3>Direct Contact</h3>
                <ul>
                    <li><a href="<?php echo esc_url(fas_whatsapp_url()); ?>" target="_blank" rel="noopener noreferrer">WhatsApp: <?php echo esc_html(fas_mod('whatsapp_number')); ?></a></li>
                    <li><a href="mailto:<?php echo esc_attr(fas_mod('email')); ?>">Email: <?php echo esc_html(fas_mod('email')); ?></a></li>
                    <li><a href="<?php echo esc_url(fas_mod('instagram_url')); ?>" target="_blank" rel="noopener noreferrer">Instagram: <?php echo esc_html(fas_mod('instagram_handle')); ?></a></li>
                    <li><a href="<?php echo esc_url(fas_mod('maps_url')); ?>" target="_blank" rel="noopener noreferrer">Location: <?php echo esc_html(fas_mod('location_label')); ?></a></li>
                </ul>
            </div>
        </div>

        <div class="fas-footer-bottom">
            <p style="margin:0;"><?php echo esc_html(fas_mod('copyright_text')); ?></p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
                <span>Owner: <?php echo esc_html(fas_mod('owner_name')); ?></span>
                <span>&middot;</span>
                <span>
                    Website Developed By: <?php echo esc_html(fas_mod('developer_name')); ?>
                    (<a href="<?php echo esc_url($fas_dev_wa); ?>" target="_blank" rel="noopener noreferrer" style="font-weight:600;color:#0B0B0B;"><?php echo esc_html($fas_dev_phone); ?></a>)
                </span>
            </div>
        </div>
    </div>
</footer>

<a href="<?php echo esc_url(fas_whatsapp_url()); ?>" target="_blank" rel="noopener noreferrer" class="fas-float-wa" aria-label="Chat with <?php echo esc_attr($fas_brand); ?> on WhatsApp">
    <?php echo fas_whatsapp_icon_svg(''); ?>
</a>

<?php wp_footer(); ?>
</body>
</html>
