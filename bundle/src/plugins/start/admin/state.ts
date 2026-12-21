import type { Session } from './api'

export interface AdminSnapshot {
    userId: string | null
    visible: boolean
    session: Session | null
}

interface Options {
    sessions: Record<string, Session>
    save(sessions: Record<string, Session>): void
}

export function createAdminState({ sessions: initial, save }: Options) {
    let sessions = { ...initial }
    const staff = new Map<string, boolean>()
    let userId: string | null = null
    let snapshot: AdminSnapshot = { userId, visible: false, session: null }
    const listeners = new Set<() => void>()

    function update() {
        const session = (userId && sessions[userId]) || null
        const visible = Boolean(userId && (session || staff.get(userId)))
        if (
            snapshot.userId === userId &&
            snapshot.visible === visible &&
            snapshot.session === session
        )
            return
        snapshot = { userId, visible, session }
        for (const listener of listeners) listener()
    }

    function writeSessions(next: Record<string, Session>) {
        sessions = next
        save(next)
    }

    return {
        get: () => snapshot,
        subscribe(listener: () => void) {
            listeners.add(listener)
            return () => void listeners.delete(listener)
        },
        setUser(id: string | null) {
            userId = id
            update()
        },
        setStaff(id: string, isStaff: boolean) {
            staff.set(id, isStaff)
            if (!isStaff && sessions[id]) {
                const { [id]: _, ...rest } = sessions
                writeSessions(rest)
            }
            update()
        },
        saveSession(session: Session) {
            staff.set(session.userId, true)
            writeSessions({ ...sessions, [session.userId]: session })
            update()
        },
        clearSession(id: string) {
            if (!sessions[id]) return
            const { [id]: _, ...rest } = sessions
            writeSessions(rest)
            update()
        },
    }
}

export type AdminState = ReturnType<typeof createAdminState>
