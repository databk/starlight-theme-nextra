import { nextraPlugin } from './meta-plugin/index'
import type { StarlightPlugin } from '@astrojs/starlight/types'
import type { NextraPluginOptions } from './meta-plugin/index'

export function nextra(options?: NextraPluginOptions): StarlightPlugin {
  return nextraPlugin(options)
}


export default nextra
