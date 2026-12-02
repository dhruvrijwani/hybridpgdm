<?php /** 09 Impact stories: four video testimonials; each card opens its video in a player. @var array $s */ ?>
<section class="sec" id="stories" aria-labelledby="stories-title">
  <div class="wrap">
    <header class="sec-head rv">
      <h2 class="h2" id="stories-title"><?= e($s['title']) ?></h2>
      <p class="lead lead--strong"><?= e($s['lead']) ?></p>
    </header>
    <div class="stories rv">
      <?php foreach ($s['items'] as $st): ?>
        <article class="story">
          <img src="<?= asset('img/' . $st['img']) ?>" alt="" loading="lazy" width="854" height="480">
          <span class="story__title"><?= e($st['title']) ?></span>
          <?php if (!empty($st['video'])): ?>
            <button class="story__play" type="button" data-video="<?= e(asset('video/' . $st['video'], false)) ?>" data-poster="<?= e(asset('img/' . $st['img'])) ?>"
              aria-label="Watch <?= e($st['name']) ?>’s story"><span><?= icon('play-s') ?></span><em>Watch story</em></button>
          <?php endif; ?>
          <div class="story__body">
            <blockquote>“<?= e($st['quote']) ?>”</blockquote>
            <p class="story__who"><b><?= e($st['name']) ?></b><?= e($st['role']) ?></p>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
    <p class="swipe-hint"><?= icon('swipe') ?>Swipe for more stories</p>
    <?= $this->partial('partials/cta', ['label' => $s['cta']]) ?>
  </div>
  <dialog class="vplayer" aria-label="Video testimonial">
    <button class="vplayer__close" type="button" aria-label="Close video"><?= icon('close') ?></button>
    <video class="vplayer__video" controls playsinline preload="none"></video>
  </dialog>
</section>
