import * as echarts from 'echarts'

import chinaJson from './china.json'
import type { GeoJSONSourceInput } from 'echarts/types/src/coord/geo/geoTypes.js'

export const registerChinaMap = (): void => {
  echarts.registerMap('china', chinaJson as GeoJSONSourceInput)
}
