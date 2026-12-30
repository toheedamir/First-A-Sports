<?php
/**
 * Fallback Index Template
 *
 * @package First_A_Sports
 */

get_header();
?>
<section class="fas-section" style="border-top:0;">
    <div class="fas-container">
        <?php if (have_posts()): while (have_posts()): the_post(); ?>
            <article style="margin-bottom:32px;">
                <h2 class="fas-display" style="margin:0 0 8px;text-transform:uppercase;"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
                <div style="font-size:14px;line-height:1.6;color:#525252;"><?php the_excerpt(); ?></div>
            </article>
        <?php endwhile; else: ?>
            <p><?php esc_html_e('No content found.', 'first-a-sports'); ?></p>
        <?php endif; ?>
    </div>
</section>
<?php get_footer(); ?>
