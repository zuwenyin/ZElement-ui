<template>
  <h1 class="row-title">普通引入</h1>
  <div class="row">
    <Z-Icon icon="user-secret" />
    <Z-Icon icon="bars" />
    <Z-Icon icon="shield-halved" />
    <Z-Icon icon="file" />
    <Z-Icon icon="filter" />
    <Z-Icon icon="gear" />
    <Z-Icon icon="barcode" />
    <Z-Icon icon="folder" />
    <Z-Icon icon="folder-open" />
  </div>
  <h1 class="row-title">设置不同的大小</h1>
  <div class="row">
    <Z-Icon icon="user-secret" size="2xs" />
    <Z-Icon icon="bars" size="xs" />
    <Z-Icon icon="shield-halved" size="sm" />
    <Z-Icon icon="file" size="lg" />
    <Z-Icon icon="filter" size="xl" />
    <Z-Icon icon="gear" size="2xl" />
    <Z-Icon icon="barcode" size="2x" />
    <Z-Icon icon="folder" size="3x" />
    <Z-Icon icon="folder-open" size="4x" />
  </div>
  <h1 class="row-title">旋转与翻转</h1>
  <div class="row">
    <Z-Icon icon="user-secret" rotation="90" size="xl" />
    <Z-Icon icon="bars" rotation="270" size="xl" />
    <Z-Icon icon="shield-halved" rotation="180" size="xl" />
    <Z-Icon icon="file" flip="horizontal" size="xl" />
    <Z-Icon icon="filter" flip="vertical" size="xl" />
    <Z-Icon icon="folder-open" flip="both" size="xl" />
  </div>
  <h1 class="row-title">动画效果</h1>
  <div class="row">
    <Z-Icon icon="user-secret" size="xl" beat />
    <Z-Icon icon="bars" size="xl" beat-fade />
    <Z-Icon icon="shield-halved" size="xl" bounce />
    <Z-Icon icon="file" size="xl" fade />
    <Z-Icon icon="filter" size="xl" flip />
    <Z-Icon icon="gear" size="xl" shake />
    <Z-Icon icon="barcode" size="xl" spin />
    <Z-Icon icon="folder" size="xl" spin spin-reverse />
    <Z-Icon icon="folder-open" size="xl" spin-pulse />
  </div>
  <h1 class="row-title">添加自定义属性</h1>
  <div class="row">
    <Z-Icon icon="user-secret" size="xl" type="primary" />
    <Z-Icon icon="bars" size="xl" type="success" />
    <Z-Icon icon="shield-halved" size="xl" type="info" />
    <Z-Icon icon="file" size="xl" type="warning" />
    <Z-Icon icon="filter" size="xl" type="danger" />
    <Z-Icon icon="gear" size="xl" color="#e47412" />
    <Z-Icon icon="barcode" size="xl" color="#7ec102" />
    <Z-Icon icon="folder" size="xl" color="skyblue" />
    <Z-Icon icon="folder-open" size="xl" color="rgba(122, 122, 122, .5)" />
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped></style>
