<script setup lang="ts">
import VitraButton from './components/Button/VitraButton.vue'
</script>

<template>
  <div class="showcase-wrapper">
    <h1>Vitra Button 状态演示</h1>

    <section>
      <h2>基础类型</h2>
      <div class="row">
        <VitraButton type="primary">Primary</VitraButton>
        <VitraButton type="success">Success</VitraButton>
        <VitraButton type="warning">Warning</VitraButton>
        <VitraButton type="danger">Danger</VitraButton>
        <VitraButton type="info">Info</VitraButton>
      </div>
    </section>

    <section>
      <h2>Plain 变体</h2>
      <div class="row">
        <VitraButton type="primary" plain>Primary</VitraButton>
        <VitraButton type="success" plain>Success</VitraButton>
        <VitraButton type="warning" plain>Warning</VitraButton>
        <VitraButton type="danger" plain>Danger</VitraButton>
        <VitraButton type="info" plain>Info</VitraButton>
      </div>
    </section>

    <section>
      <h2>Round / Circle / Disabled</h2>
      <div class="row">
        <VitraButton type="primary" round>Round</VitraButton>
        <VitraButton type="success" circle>✓</VitraButton>
        <VitraButton type="warning" disabled>Disabled</VitraButton>
      </div>
    </section>

    <section>
      <h2>Hover / Active / Focus</h2>
      <p>
        请将鼠标移到按钮上以查看 hover 效果，按下按钮查看 active 状态，Tab 键聚焦查看
        focus-visible。
      </p>
      <div class="row">
        <VitraButton type="primary">Hover Demo</VitraButton>
        <VitraButton type="warning" plain>Plain Hover</VitraButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.showcase-wrapper {
  padding: 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
}
.row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-top: 0.8rem;
}
section {
  margin-bottom: 1.4rem;
}
h1 {
  margin-bottom: 1rem;
}
h2 {
  margin: 0;
  font-size: 1.05rem;
}
</style>
