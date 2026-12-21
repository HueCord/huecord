import { createAdminClient } from './api'
import type { AdminState } from './state'

export const client = createAdminClient()

export const instance: { state?: AdminState } = {}
