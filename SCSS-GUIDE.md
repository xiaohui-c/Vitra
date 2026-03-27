# SCSS 集成指南

本项目已成功集成 SCSS，以下是使用说明。

## 安装完成

✅ `sass` 已安装为开发依赖

## 如何在组件中使用 SCSS

### 基础用法

在 Vue 单文件组件中使用 SCSS：

```vue
<template>
  <div class="my-component">
    <h1>Hello SCSS</h1>
  </div>
</template>

<script setup lang="ts">
// Your script
</script>

<style scoped lang="scss">
.my-component {
  h1 {
    color: #333;
    font-size: 24px;
  }
}
</style>
```

### 使用预定义变量

项目提供了全局 SCSS 变量文件 `src/assets/styles/variables.scss`，包含：

- **颜色变量**: `$primary-color`, `$secondary-color`, `$danger-color` 等
- **尺寸变量**: `$spacing-md`, `$border-radius-base` 等
- **字体变量**: `$font-family-base`, `$font-size-base` 等
- **阴影变量**: `$shadow-sm`, `$shadow-md`, `$shadow-lg`
- **过渡变量**: `$transition-base`, `$transition-fade`

### 在组件中导入全局变量

```vue
<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.button {
  background-color: $primary-color;
  padding: $spacing-md;
  border-radius: $border-radius-base;
  transition: $transition-base;
  
  &:hover {
    box-shadow: $shadow-md;
  }
}
</style>
```

## 常用 SCSS 功能

### 1. 嵌套规则

```scss
.navbar {
  background-color: #f5f5f5;
  
  .nav-item {
    color: #333;
    
    &:hover {
      color: $primary-color;
    }
  }
}
```

### 2. 变量

```scss
$primary-color: #409eff;
$spacing: 8px;

.component {
  color: $primary-color;
  padding: $spacing * 2;
}
```

### 3. Mixins（混合）

```scss
// 定义 Mixin
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

// 使用 Mixin
.centered-box {
  @include flex-center;
  height: 100px;
}
```

### 4. 继承

```scss
.button-base {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.button-primary {
  @extend .button-base;
  background-color: $primary-color;
  color: white;
}
```

### 5. 循环

```scss
@for $i from 1 through 5 {
  .mt-#{$i} {
    margin-top: $i * 4px;
  }
}

// 生成: .mt-1 { margin-top: 4px }, .mt-2 { margin-top: 8px }, 等等
```

### 6. 条件语句

```scss
@mixin button-style($type) {
  @if $type == 'primary' {
    background-color: $primary-color;
  } @else if $type == 'danger' {
    background-color: $danger-color;
  }
}
```

## 全局导入 SCSS 变量（可选）

如果想在所有组件中自动导入变量，可配置 Vite：

编辑 `vite.config.ts`：

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/assets/styles/variables.scss";`
      }
    }
  }
})
```

这样就可以在任何组件的 `<style lang="scss">` 中直接使用变量，无需手动导入。

## 示例组件

查看 `src/components/Button/button.vue` 了解完整的 SCSS 使用示例：

- 变量定义和使用
- Mixin 定义和使用
- 嵌套规则
- 循环生成样式类

## 注意事项

1. **scoped 作用域**: 在 `<style scoped lang="scss">` 中定义的样式仅作用于当前组件
2. **导入路径**: 使用 `@` 别名指向 `src` 目录，例如 `@/assets/styles/variables.scss`
3. **浏览器兼容性**: SCSS 在构建时被编译为 CSS，支持所有现代浏览器

## 常见问题

### Q: 如何在全局样式中使用 SCSS？

A: 在 `src/assets/main.css` 中改为 `src/assets/main.scss`，然后在 `main.ts` 中导入：

```typescript
import './assets/main.scss'
```

### Q: 如何创建全局 CSS 类？

A: 创建 `src/assets/styles/global.scss` 文件：

```scss
@import './variables.scss';

body {
  font-family: $font-family-base;
  color: $color-text-primary;
}

/* 其他全局样式 */
```

然后在 `main.ts` 中导入：

```typescript
import './assets/styles/global.scss'
```
