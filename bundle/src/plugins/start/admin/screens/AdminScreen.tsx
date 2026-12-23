import Page from '@huecord/components/Page'
import { Design } from '@huecord/discord/design'
import { useRef, useState } from 'react'
import { ScrollView } from 'react-native'
import { AdminApiError } from '../api'
import { IconTile } from '../components/AssetIcon'
import { roleLabel } from '../format'
import { errorText, usePanel } from '../hooks'
import { client, instance } from '../instance'
import { authorizeInApp, authorizeInBrowser } from '../login'
import { ErrorText, Muted, toast } from '../ui'
import Dashboard from './Dashboard'
import type { Session } from '../api'

const { Button, Card, Stack, Text, TextInput } = Design

type Busy = null | 'app' | 'browser' | 'confirming'

function LoginView({ userId }: { userId: string | null }) {
    const [busy, setBusy] = useState<Busy>(null)
    const [error, setError] = useState<string | null>(null)
    const [verifier, setVerifier] = useState<string | null>(null)
    const [code, setCode] = useState('')
    const attempt = useRef<AbortController | null>(null)

    async function finish(session: Session) {
        if (session.userId !== userId) {
            await client
                .panel(session.token)
                .logout()
                .catch(() => {})
            throw new Error(
                'Você autorizou com outra conta do Discord. Entre com a conta que está aberta no app',
            )
        }
        instance.state?.saveSession(session)
        toast(`Você entrou como ${roleLabel(session.role)}`)
    }

    async function login(mode: 'app' | 'browser') {
        attempt.current?.abort()
        const controller = new AbortController()
        attempt.current = controller
        setBusy(mode)
        setError(null)
        setVerifier(null)
        setCode('')
        try {
            const config = await client.loginConfig()
            const inApp = mode === 'app' ? authorizeInApp(config) : null
            if (inApp) {
                const authorized = await inApp
                if (controller.signal.aborted) return
                if (!authorized) throw new Error('A autorização foi cancelada')
                await finish(await client.login(authorized))
                return
            }
            setBusy('browser')
            const ready = await authorizeInBrowser(
                client,
                config,
                controller.signal,
            )
            if (!controller.signal.aborted) setVerifier(ready)
        } catch (failure) {
            if (!controller.signal.aborted) setError(errorText(failure))
        } finally {
            if (attempt.current === controller) {
                attempt.current = null
                setBusy(null)
            }
        }
    }

    async function confirmCode() {
        if (!verifier) return
        setBusy('confirming')
        setError(null)
        try {
            await finish(await client.confirmBrowserLogin(verifier, code))
        } catch (failure) {
            setError(errorText(failure))
            if (
                failure instanceof AdminApiError &&
                failure.code !== 'WRONG_CODE' &&
                failure.code !== 'NETWORK'
            )
                setVerifier(null)
        } finally {
            setBusy(null)
        }
    }

    const cancel = () => {
        attempt.current?.abort()
        attempt.current = null
        setBusy(null)
        setVerifier(null)
    }

    return (
        <ScrollView keyboardShouldPersistTaps="handled">
            <Page>
                <Card>
                    <Stack spacing={12}>
                        <IconTile name="ShieldUserIcon" />
                        <Text variant="heading-lg/bold" color="text-strong">
                            Painel de administração
                        </Text>
                        <Text variant="text-md/medium" color="text-default">
                            Para sua segurança, confirme que esta conta é sua
                            entrando com o Discord. O HueCord recebe só o seu ID
                            e o seu nome de usuário. A sessão vale por 30 dias
                            neste aparelho.
                        </Text>
                        {busy === 'browser' && (
                            <Muted>
                                Autorize no navegador e volte para cá. A página
                                vai mostrar um código para você digitar aqui.
                            </Muted>
                        )}
                        {error && <ErrorText>{error}</ErrorText>}
                        {verifier ? (
                            <>
                                <TextInput
                                    label="Código mostrado no navegador"
                                    placeholder="XXXX-XXXX"
                                    value={code}
                                    onChange={setCode}
                                    maxLength={9}
                                    autoFocus
                                />
                                <Muted>
                                    Só digite um código que você mesmo viu no
                                    navegador. Ninguém da equipe vai pedir esse
                                    código.
                                </Muted>
                                <Button
                                    text="Confirmar"
                                    loading={busy === 'confirming'}
                                    disabled={
                                        busy === 'confirming' ||
                                        code.replace(/[^A-Za-z0-9]/g, '')
                                            .length !== 8
                                    }
                                    onPress={() => void confirmCode()}
                                />
                                <Button
                                    variant="secondary"
                                    text="Cancelar"
                                    onPress={cancel}
                                />
                            </>
                        ) : busy ? (
                            <Button
                                variant="secondary"
                                text="Cancelar"
                                onPress={cancel}
                            />
                        ) : (
                            <>
                                <Button
                                    text="Entrar com o Discord"
                                    onPress={() => void login('app')}
                                />
                                <Button
                                    variant="secondary"
                                    text="Entrar pelo navegador"
                                    onPress={() => void login('browser')}
                                />
                            </>
                        )}
                    </Stack>
                </Card>
            </Page>
        </ScrollView>
    )
}

export default function AdminScreen() {
    const { snapshot, session } = usePanel()
    return session ? (
        <Dashboard session={session} />
    ) : (
        <LoginView userId={snapshot.userId} />
    )
}
