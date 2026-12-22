---
layout: page
permalink: /publications/
title: 发表论文
# description: 按年份倒序排列的论文列表，由 jekyll-scholar 自动生成
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- 概览数字由 papers.bib 自动统计，样式与专利页共用 -->

{% capture total %}{% bibliography_count %}{% endcapture %}
{% capture conferences %}{% bibliography_count --query @inproceedings %}{% endcapture %}
{% capture preprints %}{% bibliography_count --query @article[journal=CoRR] %}{% endcapture %}
{% capture articles %}{% bibliography_count --query @article %}{% endcapture %}
{% capture datasets %}{% bibliography_count --query @misc %}{% endcapture %}

<section class="patent-stats" aria-label="论文概览">
  <div class="patent-stat">
    <span class="patent-stat-num">{{ total | strip }}</span>
    <span class="patent-stat-label">全部成果</span>
  </div>
  <div class="patent-stat">
    <span class="patent-stat-num">{{ conferences | strip }}</span>
    <span class="patent-stat-label">会议论文</span>
  </div>
  <div class="patent-stat">
    <span class="patent-stat-num">{{ articles | minus: preprints }}</span>
    <span class="patent-stat-label">期刊论文</span>
  </div>
  <div class="patent-stat">
    <span class="patent-stat-num">{{ preprints | plus: datasets }}</span>
    <span class="patent-stat-label">预印本与数据集</span>
  </div>
</section>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>
