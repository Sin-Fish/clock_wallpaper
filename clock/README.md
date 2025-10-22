# Clock Component 时钟组件

这是一个可复用的时钟Web组件，可以轻松地集成到任何Web应用中。

## 文件说明

- `clock-component.js`: 主要的时钟组件文件（Web Components实现）
- `clock-component.d.ts`: TypeScript声明文件
- `usage-in-typescript.ts`: TypeScript使用示例
- `example-usage.html`: 使用示例
- `clock.js`: 原始版本的时钟JavaScript代码
- `clockStyle.css`: 时钟主体样式
- `clock_face.css`: 表盘样式
- `index.html`: 原始版本的时钟页面

## 使用方法

### 基本使用

1. 将 `clock-component.js` 文件复制到你的项目中
2. 在HTML文件中引入该JavaScript文件:

```html
<script src="path/to/clock-component.js"></script>
```

3. 在需要显示时钟的地方添加自定义元素标签:

```html
<clock-component></clock-component>
```

### 设置时钟大小

时钟组件会自动适应其容器大小，你可以通过CSS设置容器的尺寸:

```html
<div style="width: 300px; height: 300px;">
  <clock-component></clock-component>
</div>
```

### 百分比尺寸

组件也支持使用百分比单位定义的容器:

```html
<div style="width: 50%; height: 400px;">
  <clock-component></clock-component>
</div>
```

### 自定义参数

可以通过自定义属性来调整时钟的外观参数：

```html
<clock-component 
    outer-ring-distance="-120"
    inner-ring-distance="70"
    main-numbers-distance="100"
    dot-numbers-distance="-70"
    outer-dot-distance="-300"
    inner-dot-distance="-70">
</clock-component>
```

可用的自定义属性：
- `outer-ring-distance`: 外圈数字距离圆心的距离（默认：-110）
- `inner-ring-distance`: 内圈数字距离圆心的距离（默认：60）
- `main-numbers-distance`: 四个最大数字（III、VI、IX、XII）距离圆心的距离（默认：90）
- `dot-numbers-distance`: 内圈方点距离圆心的距离（默认：-60）
- `outer-dot-distance`: 外圈方点距离圆心的距离（默认：-290）
- `inner-dot-distance`: 内圈方点距离圆心的距离（默认：-60）

### 多个实例

你可以在同一页面上使用多个时钟实例:

```html
<clock-component></clock-component>
<clock-component></clock-component>
```

每个实例都是独立运行的。

## 在TypeScript项目中使用

### 安装和导入

1. 将 `clock-component.js` 和 `clock-component.d.ts` 文件复制到你的项目中
2. 在项目的入口文件中导入JavaScript文件:

```typescript
import './path/to/clock-component.js';
```

或者在HTML文件中引入:

```html
<script src="path/to/clock-component.js"></script>
```

### 类型定义

项目包含TypeScript声明文件 `clock-component.d.ts`，提供了完整的类型定义，包括：
- 组件属性的类型定义
- JSX元素的类型定义
- DOM元素类型映射

### 使用示例

在TypeScript中使用时钟组件有多种方式：

#### 1. 直接在HTML中使用
```html
<clock-component 
  outer-ring-distance="-120"
  inner-ring-distance="70">
</clock-component>
```

#### 2. 通过JavaScript/TypeScript动态创建
```typescript
const clockComponent = document.createElement('clock-component');
clockComponent.setAttribute('outer-ring-distance', '-120');
document.body.appendChild(clockComponent);
```

#### 3. 在React TypeScript项目中使用
```typescript
import React from 'react';

const ClockComponent: React.FC = () => {
  return (
    <clock-component 
      outer-ring-distance="-120"
      inner-ring-distance="70" />
  );
};

export default ClockComponent;
```

更多使用示例请查看 `usage-in-typescript.ts` 文件。

## 特性

- 显示当前时间（时、分、秒）
- 平滑的动画过渡效果
- 可拖拽调整时间
- 响应式设计，可适应不同容器尺寸
- 基于Web Components，封装性好，易于集成
- 改进了定位系统，使用相对单位而非绝对定位
- 内外两圈罗马数字显示
- 外圈数字更大更突出（III、VI、IX、XII）
- 内外圈都有空心方点装饰
- 支持自定义参数调整外观
- 支持TypeScript项目使用

## 浏览器兼容性

需要支持Web Components的浏览器（现代浏览器基本都支持）：
- Chrome 53+
- Firefox 63+
- Safari 10.1+
- Edge 79+

## 示例

查看 `example-usage.html` 文件了解详细使用方法。