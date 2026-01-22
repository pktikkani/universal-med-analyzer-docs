import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import { Callout, Steps, Tabs, Cards } from 'nextra/components'

const docsComponents = getDocsMDXComponents()

export const useMDXComponents = (components?: Record<string, React.ComponentType>) => ({
  ...docsComponents,
  Callout,
  Steps,
  Tabs,
  Cards,
  ...components
})
