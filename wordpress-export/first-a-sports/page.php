<?php
/**
 * Standard Page Template
 *
 * @package First_A_Sports
 */

get_header();
?>
<section class="fas-section" style="border-top:0;">
    <div class="fas-container" style="max-width:860px;">
        <?php while (have_posts()): the_post(); ?>
            <h1 class="fas-display" style="margin:0 0 20px;font-size:clamp(32px,5vw,48px);font-weight:800;text-transform:uppercase;"><?php the_title(); ?></h1>
            <div style="font-size:15px;line-height:1.7;color:#525252;">
                <?php the_content(); ?>
            </div>
        <?php endwhile; ?>
    </div>
</section>
<?php get_footer(); ?>
