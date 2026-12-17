import { describe, expect, test } from 'vitest'
import { cleanSections } from './sections'

const section = (label: string, ...settings: string[]) => ({ label, settings })

describe('cleanSections', () => {
    test('remove a seção de suporte', () =>
        expect(
            cleanSections([
                section('Conta', 'ACCOUNT'),
                section(
                    'Suporte',
                    'SUPPORT',
                    'UPLOAD_DEBUG_LOGS',
                    'ACKNOWLEDGEMENTS',
                ),
            ]),
        ).toEqual([section('Conta', 'ACCOUNT')]))

    test('remove a seção de staff', () =>
        expect(
            cleanSections([
                section('Staff Settings', 'SHOW_DEV_TOOLS', 'DESIGN_SYSTEM'),
                section('Conta', 'ACCOUNT'),
            ]),
        ).toEqual([section('Conta', 'ACCOUNT')]))

    test('deixa só a versão do app na seção de desenvolvedor', () =>
        expect(
            cleanSections([
                section(
                    'Desenvolvedor',
                    'APP_VERSION',
                    'DEVICE_INFO',
                    'CACHE_ACTIONS',
                    'REACT_COMPILER',
                ),
            ]),
        ).toEqual([section('Desenvolvedor', 'APP_VERSION')]))

    test('mantém as outras seções intactas', () => {
        const sections = [
            section('Conta', 'ACCOUNT'),
            section('HueCord', 'HueCord'),
        ]
        expect(cleanSections(sections)).toEqual(sections)
    })

    test('não altera a lista original', () => {
        const developer = section('Desenvolvedor', 'APP_VERSION', 'DEVICE_INFO')
        cleanSections([developer])
        expect(developer.settings).toEqual(['APP_VERSION', 'DEVICE_INFO'])
    })
})
