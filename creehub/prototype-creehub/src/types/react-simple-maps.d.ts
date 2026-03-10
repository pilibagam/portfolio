declare module "react-simple-maps" {
  import type { FC } from "react"
  export const ComposableMap: FC<{
    projection?: string
    projectionConfig?: { scale?: number }
    children?: React.ReactNode
  }>
  export const Geographies: FC<{
    geography: string
    children: (props: { geographies: Array<{ rsmKey: string; [key: string]: unknown }> }) => React.ReactNode
  }>
  export const Geography: FC<{
    geography: { rsmKey: string; [key: string]: unknown }
    fill?: string
    stroke?: string
  }>
  export const Marker: FC<{
    coordinates: [number, number]
    onClick?: () => void
    children?: React.ReactNode
  }>
}
