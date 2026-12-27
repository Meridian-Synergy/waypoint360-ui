// src/index.ts — waypoint360-ui package entry point

export { default as WpLogo           } from './components/WpLogo/WpLogo.vue'
export { default as WpButton         } from './components/WpButton/WpButton.vue'
export { default as WpDataTable      } from './components/WpDataTable/WpDataTable.vue'
export { default as WpDeleteConfirm  } from './components/WpDeleteConfirm/WpDeleteConfirm.vue'
export type { WpColumn }               from './components/WpDataTable/WpDataTable.vue'
export { default as WpPagination     } from './components/WpPagination/WpPagination.vue'
export { default as WpCarousel       } from './components/WpCarousel/WpCarousel.vue'
export { default as WpBadge          } from './components/WpBadge/WpBadge.vue'
export { default as WpAiMark         } from './components/WpAiMark/WpAiMark.vue'
export { default as WpInput          } from './components/WpInput/WpInput.vue'
export { default as WpField          } from './components/WpField/WpField.vue'
export { default as WpTextarea       } from './components/WpTextarea/WpTextarea.vue'
export { default as WpPhoneInput     } from './components/WpPhoneInput/WpPhoneInput.vue'
export { default as WpSelect         } from './components/WpSelect/WpSelect.vue'
export type { WpSelectOption }         from './components/WpSelect/WpSelect.vue'
export { default as WpCombobox       } from './components/WpCombobox/WpCombobox.vue'
export { filterOptions as filterComboboxOptions, normalizeSearch } from './components/WpCombobox/filter'
export type { WpComboboxOption, WpComboboxMatch } from './components/WpCombobox/filter'
export { default as WpTextDiff       } from './components/WpTextDiff/WpTextDiff.vue'
export { computeTextDiff }             from './components/WpTextDiff/diff'
export type { TextDiffResult, TextDiffParagraph, TextDiffPart, TextDiffPartKind } from './components/WpTextDiff/diff'
export { default as WpRadioGroup     } from './components/WpRadioGroup/WpRadioGroup.vue'
export type { WpRadioOption }          from './components/WpRadioGroup/WpRadioGroup.vue'
export { default as WpCheckbox       } from './components/WpCheckbox/WpCheckbox.vue'
export { default as WpCard           } from './components/WpCard/WpCard.vue'
export { default as WpAlert          } from './components/WpAlert/WpAlert.vue'
export { default as WpModal          } from './components/WpModal/WpModal.vue'
export { default as WpNotice         } from './components/WpNotice/WpNotice.vue'
export { default as WpSpinner        } from './components/WpSpinner/WpSpinner.vue'
export { default as WpLoadingState   } from './components/WpLoadingState/WpLoadingState.vue'
export { default as WpThemeToggle    } from './components/WpThemeToggle/WpThemeToggle.vue'
export { default as WpTextSizeToggle } from './components/WpTextSizeToggle/WpTextSizeToggle.vue'
export { default as WpInstallBanner  } from './components/WpInstallBanner/WpInstallBanner.vue'

export { default as WpLocaleSwitcher } from './components/WpLocaleSwitcher/WpLocaleSwitcher.vue'
export type { LocaleOption }           from './components/WpLocaleSwitcher/WpLocaleSwitcher.vue'

export { default as WpContextSwitcher } from './components/WpContextSwitcher/WpContextSwitcher.vue'
export type { ContextOption, Universe } from './components/WpContextSwitcher/WpContextSwitcher.vue'

export { default as WpTabs           } from './components/WpTabs/WpTabs.vue'
export type { WpTabItem }              from './components/WpTabs/WpTabs.vue'
export { default as WpStepTrail      } from './components/WpStepTrail/WpStepTrail.vue'
export type { WpStep, WpStepState }   from './components/WpStepTrail/WpStepTrail.vue'
export { default as WpSectionNav     } from './components/WpSectionNav/WpSectionNav.vue'
export type { WpSectionNavItem }       from './components/WpSectionNav/WpSectionNav.vue'
export { activeSectionId, initialOpen } from './utils/section-nav'

export { default as WpBreadcrumb     } from './components/WpBreadcrumb/WpBreadcrumb.vue'
export type { BreadcrumbItem }         from './components/WpBreadcrumb/WpBreadcrumb.vue'

export { default as WpContainer      } from './components/WpContainer/WpContainer.vue'

export { default as WpPageHero       } from './components/WpPageHero/WpPageHero.vue'
export { default as WpCtaBanner      } from './components/WpCtaBanner/WpCtaBanner.vue'

export { default as WpSpecGrid       } from './components/WpSpecGrid/WpSpecGrid.vue'
export type { WpSpecItem }             from './components/WpSpecGrid/WpSpecGrid.vue'

export { default as WpValueCard      } from './components/WpValueCard/WpValueCard.vue'

export { default as WpStatCard       } from './components/WpStatCard/WpStatCard.vue'
export type { WpStatTone }             from './components/WpStatCard/WpStatCard.vue'

export { default as WpActionSection  } from './components/WpActionSection/WpActionSection.vue'
export { default as WpActionCard     } from './components/WpActionCard/WpActionCard.vue'
export type { WpActionTone }           from './components/WpActionCard/WpActionCard.vue'

export { default as WpContactBanner  } from './components/WpContactBanner/WpContactBanner.vue'
export type { WpContactAction, WpContactActionType } from './components/WpContactBanner/WpContactBanner.vue'

export { default as WpContactChannel } from './components/WpContactChannel/WpContactChannel.vue'
export type { WpContactChannelType }   from './components/WpContactChannel/WpContactChannel.vue'

export { default as WpSocialCard     } from './components/WpSocialCard/WpSocialCard.vue'

export { default as WpSocialLinks    } from './components/WpSocialLinks/WpSocialLinks.vue'
export type { SocialLinkItem, SocialNetwork } from './components/WpSocialLinks/WpSocialLinks.vue'

export { default as WpCertifications } from './components/WpCertifications/WpCertifications.vue'
export type { WpCertificationsValue, WpCertificationsDateLabels, WpCertCountryOption } from './components/WpCertifications/WpCertifications.vue'
export { certRenderItems } from './components/WpCertifications/certGroups'
export type { WpCertGroup, CertRenderItem } from './components/WpCertifications/certGroups'

export { default as WpPatch          } from './components/WpPatch/WpPatch.vue'
export type { WpPatchShape, WpPatchTier, WpPatchIcon } from './components/WpPatch/WpPatch.vue'

export { default as WpShareButton    } from './components/WpShareButton/WpShareButton.vue'
export { default as WpShareSheet     } from './components/WpShareSheet/WpShareSheet.vue'

export { default as WpTooltip        } from './components/WpTooltip/WpTooltip.vue'
export { computeTooltipPosition }      from './components/WpTooltip/position'
export type { TooltipPlacement, TooltipPosition, TooltipRect, TooltipSize, TooltipViewport } from './components/WpTooltip/position'
export type { ShareNetwork }           from './components/WpShareSheet/WpShareSheet.vue'

// Le seuil du compteur de caractères, exporté pour que l'app n'en garde pas sa
// propre définition : deux quotas qui divergent, c'est un compteur qui ment.
export { wpCharCountLevel, WP_CHAR_WARN_RATIO, type WpCharCountLevel } from './utils/char-count'
export { toE164, formatPhone, phoneCountryMismatch, exempleInternational, DIAL_CODES } from './utils/phone'
export { isEmailShaped, normaliseEmail } from './utils/email'
// Exporté pour les consommateurs qui valident eux-mêmes au `blur` : le piège
// du clic perdu n'est pas propre aux champs du design system.
export { runAfterPointerRelease, createPointerGuard, type PointerGuard } from './utils/pointer-safe'
export { default as WpEmailInput } from './components/WpEmailInput/WpEmailInput.vue'
export { pilotDisplayName, pilotInitials, type NamedPilot } from './utils/pilot-name'
export { resoudreConsentement, nouveauConsentement, estValide,
         WP_CONSENT_COOKIE, WP_CONSENT_TTL_MS,
         type WpConsent, type AncienConsentWeb } from './utils/consent'

// ⚠️ LE MOTEUR GeoPDF VIT ICI POUR LA MÊME RAISON QUE `char-count` : la vitrine
// et l'app le consomment toutes les deux, et deux implémentations divergeraient
// comme `useFaq.ts` a divergé. Ce n'est pas de l'interface, c'est du partagé —
// le paquet en porte déjà (téléphone, e-mail, compteur de caractères).
//
// ⛔ Les imports de `convert` sont DYNAMIQUES : pdf.js et sql.js pèsent 1,1 Mo à
// eux deux. Exporter le module ici ne les charge pas ; seul l'appel le fait.
export {
  readGeoreference, isAxisAligned, pixelFromLonLat, interpolationErrorMetres,
  metresPerPixel, nativeZoom, GeopdfUnreadable,
  type Corner, type Georeference,
} from './geopdf/georeference'
export {
  convert, TILE_SIZE, lonToX, latToY, xToLon, yToLat,
  type Progress, type Result,
} from './geopdf/convert'
