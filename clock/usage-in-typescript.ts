// TypeScript 中使用时钟组件的示例

// 方式1: 直接在HTML中使用
const htmlExample = `
<clock-component 
  outer-ring-distance="-120"
  inner-ring-distance="70"
  main-numbers-distance="100"
  outer-dot-distance="-300"
  inner-dot-distance="-70">
</clock-component>
`;

// 方式2: 通过JavaScript/TypeScript动态创建
function createClockComponent(): void {
  // 创建时钟组件实例
  const clockComponent = document.createElement('clock-component');
  
  // 设置属性
  clockComponent.setAttribute('outer-ring-distance', '-120');
  clockComponent.setAttribute('inner-ring-distance', '70');
  clockComponent.setAttribute('main-numbers-distance', '100');
  clockComponent.setAttribute('outer-dot-distance', '-300');
  clockComponent.setAttribute('inner-dot-distance', '-70');
  
  // 添加到DOM中
  document.body.appendChild(clockComponent);
}

// 方式3: 使用类型断言访问组件属性
function customizeClockComponent(): void {
  const clockComponent = document.querySelector('clock-component');
  
  if (clockComponent) {
    // 使用类型断言确保TypeScript知道这是ClockComponent类型
    const typedComponent = clockComponent as HTMLElement & {
      outerRingDistance: string | number;
      innerRingDistance: string | number;
      mainNumbersDistance: string | number;
      outerDotDistance: string | number;
      innerDotDistance: string | number;
    };
    
    // 直接设置属性值
    typedComponent.outerRingDistance = -120;
    typedComponent.innerRingDistance = 70;
    typedComponent.mainNumbersDistance = 100;
    typedComponent.outerDotDistance = -300;
    typedComponent.innerDotDistance = -70;
  }
}

// 方式4: 在React TypeScript项目中使用
/*
import React from 'react';

interface ClockComponentProps {
  outerRingDistance?: string | number;
  innerRingDistance?: string | number;
  mainNumbersDistance?: string | number;
  outerDotDistance?: string | number;
  innerDotDistance?: string | number;
}

const ClockComponent: React.FC<ClockComponentProps> = (props) => {
  return (
    <clock-component
      outer-ring-distance={props.outerRingDistance}
      inner-ring-distance={props.innerRingDistance}
      main-numbers-distance={props.mainNumbersDistance}
      outer-dot-distance={props.outerDotDistance}
      inner-dot-distance={props.innerDotDistance}
    />
  );
};

export default ClockComponent;
*/

// 使用示例
document.addEventListener('DOMContentLoaded', () => {
  createClockComponent();
  customizeClockComponent();
});