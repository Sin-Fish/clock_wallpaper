declare global {
  namespace JSX {
    interface IntrinsicElements {
      'clock-component': ClockComponentAttributes;
    }
  }

  interface HTMLElementTagNameMap {
    'clock-component': ClockComponent;
  }
}

interface ClockComponent extends HTMLElement {
  /**
   * 外圈数字距离圆心的距离
   */
  outerRingDistance: string | number;
  
  /**
   * 内圈数字距离圆心的距离
   */
  innerRingDistance: string | number;
  
  /**
   * 四个最大数字（III、VI、IX、XII）距离圆心的距离
   */
  mainNumbersDistance: string | number;
  
  /**
   * 外圈方点距离圆心的距离
   */
  outerDotDistance: string | number;
  
  /**
   * 内圈方点距离圆心的距离
   */
  innerDotDistance: string | number;
}

interface ClockComponentAttributes extends Partial<ClockComponent> {
  /**
   * 外圈数字距离圆心的距离
   */
  'outer-ring-distance'?: string | number;
  
  /**
   * 内圈数字距离圆心的距离
   */
  'inner-ring-distance'?: string | number;
  
  /**
   * 四个最大数字（III、VI、IX、XII）距离圆心的距离
   */
  'main-numbers-distance'?: string | number;
  
  /**
   * 外圈方点距离圆心的距离
   */
  'outer-dot-distance'?: string | number;
  
  /**
   * 内圈方点距离圆心的距离
   */
  'inner-dot-distance'?: string | number;
}

export { ClockComponent, ClockComponentAttributes };

// 为了让TypeScript知道这是一个模块
export {};