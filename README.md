# waypoint360-ui

Design system de **Waypoint360** — bibliothèque de composants partagée (Vue 3 + Storybook).

Consommé par `waypoint360-web` et `waypoint360-app` via import direct de la source
(`waypoint360-ui/src/components/...`), avec `transpile: ['waypoint360-ui']` côté Nuxt.

> Itération initiale : fondation du package indépendant (tokens `--wp-*` à iso-charte
> Meridian) + nouveau logo `WpLogo`. La charte propre à Waypoint360 (palette, typo,
> badges) sera définie dans une itération dédiée.

```bash
pnpm install
pnpm storybook   # → localhost:6006
```

## Infobulle : `WpTooltip`

Remplace l'attribut `title`, invisible au toucher et au clavier. S'ouvre au survol (300 ms), au
focus clavier (aussitôt) et à l'appui tactile ; se ferme quand le pointeur quitte la cible **et**
la bulle, à la perte du focus, sur Échap et sur un appui ailleurs. Contenu **non interactif**
seulement (un lien ou un bouton relève de `WpModal`).

```vue
<WpTooltip :text="t('users.usage.lastDay', { date })" placement="top">
  <WpBadge :label="t('users.usage.badge.week')" variant="active" />
</WpTooltip>
```

Props : `text`, `placement` (`top` | `bottom` | `left` | `right`), `disabled`, `openDelay`,
`closeDelay`. Fente `content` pour quelques lignes mises en forme. Un déclencheur qui ne prend pas
le focus (badge, icône) est enveloppé dans un `span` focalisable. Le placement est calculé par
`computeTooltipPosition`, fonction pure exportée (bascule du côté opposé, recalage à 8 px des
bords). Exemples et contrôle a11y : Storybook, `Components/WpTooltip`.
