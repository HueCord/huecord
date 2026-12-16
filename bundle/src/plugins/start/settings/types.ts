import type { RouteNames } from './constants'

declare module '@huecord/externals/react-navigation' {
    interface ReactNavigationParamList extends HueCordSettingsParamList {}
}

type HueCordSettingsParamList = {
    [K in (typeof RouteNames)[keyof typeof RouteNames]]: object
}
