import { describe, expect, it } from 'vitest'
import { toAnchorId } from '~/utils/anchorId'

describe('toAnchorId', () => {
  it('convertit en minuscules et remplace les espaces', () => {
    expect(toAnchorId('Fonctionnalités principales')).toBe('fonctionnalites-principales')
  })

  it('normalise les accents', () => {
    expect(toAnchorId('Recherche géographique')).toBe('recherche-geographique')
    expect(toAnchorId('Administration et configuration')).toBe('administration-et-configuration')
    expect(toAnchorId('Délimitation de territoire')).toBe('delimitation-de-territoire')
  })

  it('supprime les caractères non alphanumériques', () => {
    expect(toAnchorId('Vue liste et export')).toBe('vue-liste-et-export')
  })

  it('gère les espaces multiples', () => {
    expect(toAnchorId('a  b')).toBe('a-b')
  })
})
