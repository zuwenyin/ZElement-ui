<script setup lang="ts">
</script>

<template>
  <div class="content">
    <div class="title">
      <span>Z-ELement组件展示</span>
    </div>
    <div class="nav">
      <router-link to="/icon">Icon</router-link>
      <router-link to="/button">Button</router-link>
      <router-link to="/card">Card</router-link>
      <router-link to="/dialog">Dialog</router-link>
      <router-link to="/pager">Pager</router-link>
      <router-link to="/collapse">Collapse</router-link>
      <router-link to="/tooltip">Tooltip</router-link>
      <router-link to="/dropdown">Dropdown</router-link>
    </div>
    <div class="display-area">
      <router-view />
    </div>
  </div>

</template>

<style lang="scss" scoped>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;

  .title {
    font-size: 20px;
    color: var(--z-text-color-regular);
  }

  .nav {
    width: 100%;
    display: flex;
    justify-content: space-around;
    margin: 20px 0;

    a {
      text-decoration: none;
      position: relative;
      color: var(--z-color-primary);

      &.active.router-link-exact-active::after {
        content: "";
        background-color: var(--z-color-success);
        width: 80%;
        height: 3px;
        bottom: -3px;
        left: 50%;
        transform: translateX(-50%);
        position: absolute;
        display: block;

      }
    }


  }
}
</style>
