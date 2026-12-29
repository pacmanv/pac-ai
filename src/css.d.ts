import 'react'

declare module 'react' {
  /** custom properties used by the motion system (see styles/tokens.css) */
  interface CSSProperties {
    [custom: `--${string}`]: string | number | undefined
  }
}
