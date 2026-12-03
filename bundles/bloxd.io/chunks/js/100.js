export const id = 100;
export const ids = [100, 250];
export const modules = {
  36864: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => dU,
      e: () => AU,
      h: () => oU
    });
    var tU = FU(4080),
      aU = FU(4086),
      gU = FU(1679),
      pU = FU(1424),
      nU = FU(1342),
      NU = FU(1548);

    function dU(UU, uU) {
      return null === UU ? null : {
        collected: new Set(UU.collected),
        ownedPacks: uU
      }
    }

    function AU(UU, uU, FU) {
      return null !== UU && !(0, tU.h)(aU.c, uU, FU, UU.collected, UU.ownedPacks)
    }

    function oU(UU, uU) {
      return Object.entries(uU).some((uU => {
        let [FU, tU] = uU;
        return AU(UU, FU, tU)
      }))
    }

    function WU(UU) {
      let {
        locked: uU,
        children: FU
      } = UU;
      return uU ? (0, NU.jsx)(KU, {
        children: FU
      }) : FU
    }

    function KU(UU) {
      var uU;
      let {
        children: FU
      } = UU;
      const {
        t: tU
      } = (0, pU.C)(), {
        userContext: aU
      } = (0, nU.b)(), dU = null !== (uU = aU.dailyDrop) && void 0 !== uU && uU.hidden ? tU("dailyDrop:lockedFromHidden") : tU("dailyDrop:lockedFrom");
      return (0, NU.jsx)(gU.e, {
        tooltipInner: (0, NU.jsx)(NU.Fragment, {
          children: dU
        }),
        children: FU
      })
    }
  },
  36590: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      EverythingMenu: () => IW
    });
    var tU = FU(55),
      aU = FU(76),
      gU = FU(1331),
      pU = FU.n(gU),
      nU = FU(1712),
      NU = FU(1424),
      dU = FU(2611),
      AU = FU(1796),
      oU = FU(1338),
      WU = FU(1548);

    function KU(UU) {
      return !!UU.iconElement || !!UU.faIcon
    }

    function xU(UU) {
      var uU;
      let {
        items: FU,
        link: tU,
        onClick: aU,
        selectedItemId: gU,
        className: xU,
        padStartsOnTab: LU = !0
      } = UU;
      const {
        t: eU
      } = (0, NU.C)(), bU = (0, oU.g)(), qU = [];
      for (const pU of FU) {
        var CU;
        const UU = qU[qU.length - 1];
        var vU;
        if (UU && UU.title === (null !== (CU = pU.section) && void 0 !== CU ? CU : null)) UU.items.push(pU);
        else qU.push({
          title: null !== (vU = pU.section) && void 0 !== vU ? vU : null,
          items: [pU]
        })
      }
      const iU = bU && FU.every(KU);
      return (0, WU.jsxs)("div", {
        className: pU()("MenuSideBarBody", xU),
        "data-pad-tabs": "2",
        children: [qU.map(((UU, uU) => {
          var FU;
          return (0, WU.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [UU.title && (0, WU.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: eU(UU.title)
            }), UU.items.map((UU => {
              var uU;
              const FU = KU(UU);
              return (0, WU.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": gU === UU.id ? "true" : void 0,
                "data-pad-default-focus": LU && gU === UU.id || void 0,
                className: pU()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: gU === UU.id
                }),
                onClick: () => {
                  aU(UU.id)
                },
                children: [FU && (0, WU.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (uU = UU.iconElement) && void 0 !== uU ? uU : (0, WU.jsx)(nU.c, {
                    name: UU.faIcon
                  })
                }), (!bU || !FU) && (0, WU.jsx)("div", {
                  children: eU(UU.title)
                }), UU.redDot && (0, WU.jsx)(dU.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, UU.id)
            }))]
          }, null !== (FU = UU.title) && void 0 !== FU ? FU : uU)
        })), tU && (0, WU.jsxs)("div", {
          ...(0, AU.ib)(),
          "data-pad-destructive": null === (uU = tU.padDestructive) || void 0 === uU || uU || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": iU ? eU(tU.title) : void 0,
          title: iU ? eU(tU.title) : void 0,
          onClick: tU.onClick,
          children: [(0, WU.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, WU.jsx)(nU.c, {
              name: tU.faIcon
            })
          }), !iU && (0, WU.jsx)("div", {
            children: eU(tU.title)
          }), !iU && (0, WU.jsx)(nU.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var LU = FU(6094);

    function eU(UU) {
      let {
        columnRef: uU,
        shown: FU = !0,
        ...aU
      } = UU;
      const gU = (0, tU.useRef)(null),
        {
          before: NU,
          after: dU
        } = (0, LU.f)(gU, "y");
      return (0, tU.useLayoutEffect)((() => {
        const UU = gU.current,
          uU = UU.querySelector(".ActiveMenuSideBarBodyTab");
        if (!uU || 0 === UU.clientHeight) return;
        const FU = parseFloat(getComputedStyle(UU).scrollPaddingTop) || 0,
          tU = UU.getBoundingClientRect(),
          aU = uU.getBoundingClientRect();
        aU.top < tU.top + FU ? UU.scrollTop -= tU.top + FU - aU.top : aU.bottom > tU.bottom - FU && (UU.scrollTop += aU.bottom - (tU.bottom - FU))
      }), [aU.selectedItemId, FU]), (0, WU.jsxs)("div", {
        ref: uU,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, WU.jsx)("div", {
          ref: gU,
          className: pU()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: NU,
            MenuSidebarScrollMoreBelow: dU
          }),
          children: (0, WU.jsx)(xU, {
            ...aU
          })
        }), dU && (0, WU.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, WU.jsx)(nU.c, {
            name: "angle-down"
          })
        })]
      })
    }
    var bU = FU(3450),
      qU = FU(1342),
      CU = FU(3888),
      vU = FU(5075),
      iU = FU(101),
      sU = FU(2400),
      GU = FU(3707),
      PU = FU(3716),
      hU = FU(2075),
      EU = FU(1811),
      yU = FU(6617),
      cU = FU(22),
      zU = FU(36597);

    function JU(UU) {
      let {
        setApplySettingsCallback: uU
      } = UU;
      const {
        clientEscMenuOptions: FU
      } = (0, cU.m)(["clientEscMenuOptions"]), [aU, gU] = (0, tU.useState)(!1), [pU, nU] = (0, tU.useState)(!1), [NU, dU] = (0, tU.useState)(6400), [oU, KU] = (0, tU.useState)(3600), [xU, LU] = (0, tU.useState)(!1), [eU, bU] = (0, tU.useState)(!1);

      function qU(UU) {
        const uU = "screenshot" === UU ? nU : gU;
        uU(!0);
        const FU = xU ? "normals" : eU ? "depth" : null;
        zU.devTools.downloadScene(UU, {
          width: NU,
          height: oU,
          colouring: FU
        }).catch((UU => {
          console.error("Couldn't download the scene", UU)
        })).finally((() => {
          uU(!1)
        }))
      }
      return (0, WU.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, WU.jsx)(yU.c, {
          label: "Disable Ambient Occlusion",
          checked: FU.disableAmbientOcclusion,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              disableAmbientOcclusion: UU
            }), uU((() => yU.k))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), zU.devTools.supports("ambientLight") && (0, WU.jsx)(yU.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: FU.ambientLightIntensity,
          onChange: UU => {
            zU.devTools.setAmbientLightIntensity(UU).then((() => {
              cU.d.setClientEscMenuOptions({
                ambientLightIntensity: UU
              })
            })).catch((UU => {
              console.error("Couldn't set the ambient light", UU)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), zU.devTools.supports("weaponRaycasts") && (0, WU.jsx)(yU.c, {
          label: "Show Weapon Raycasts",
          checked: FU.showWeaponRaycasts,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              showWeaponRaycasts: UU
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), zU.devTools.supports("sceneDownload") && (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WU.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, WU.jsx)(yU.c, {
              label: "Apply normal-based coloring",
              checked: xU,
              onClick: UU => {
                LU(UU), UU && bU(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, WU.jsx)(yU.c, {
              label: "Apply depth-based coloring",
              checked: eU,
              onClick: UU => {
                bU(UU), UU && LU(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, WU.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, WU.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, WU.jsx)(hU.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (UU, uU) => {
                  const FU = parseInt(UU) || 6400;
                  dU(FU)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: NU.toString()
              }), (0, WU.jsx)("span", {
                children: "X"
              }), (0, WU.jsx)(hU.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (UU, uU) => {
                  const FU = parseInt(UU) || 3600;
                  KU(FU)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: oU.toString()
              })]
            }), (0, WU.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, WU.jsxs)(AU.f, {
                onClick: () => {
                  qU("screenshot")
                },
                disabled: pU,
                children: [pU && (0, WU.jsx)(EU.d, {}), "Download Screenshot"]
              }), (0, WU.jsxs)(AU.f, {
                onClick: () => {
                  qU("glb")
                },
                disabled: aU,
                children: [aU && (0, WU.jsx)(EU.d, {}), "Download GLB"]
              })]
            })]
          }), (0, WU.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var SU = FU(10926),
      ZU = FU(147),
      jU = FU(1345),
      QU = FU(6190),
      rU = FU(36608),
      IU = FU(4878),
      kU = FU(5009),
      BU = FU(1862),
      MU = FU(1518),
      XU = FU(1482),
      RU = FU(2570),
      fU = FU(2684),
      lU = FU(1849),
      OU = FU(384),
      TU = FU(692),
      HU = FU(3721),
      mU = FU(2525);
    const wU = "store:retiredRankEnds";

    function YU(UU) {
      let {
        until: uU,
        className: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: aU
      } = (0, NU.C)(), gU = new Date(uU).toLocaleDateString((0, NU.o)(aU.code, wU), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, WU.jsx)("span", {
        className: FU,
        children: tU(wU, {
          date: gU
        })
      })
    }
    var VU = FU(177);
    const DU = Date.UTC(2026, 11, 2),
      Uu = DU + 14 * OU.g;
    var uu = FU(5047),
      Fu = FU(1667),
      tu = FU(4157),
      au = FU(5038);

    function gu(UU) {
      let {
        preview: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), tU = (0, au.c)(uU, "store:retiredRankRefundText");
      return (0, WU.jsx)(WU.Fragment, {
        children: FU("store:retiredRankRefundText", {
          time: tU,
          amount: uU.premiumCurrency.toLocaleString()
        })
      })
    }

    function pu(UU, uU) {
      Fu.NotificationProvider.showAlertPopup({
        title: UU,
        textOpts: uU,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function nu(UU, uU, FU) {
      const tU = uU instanceof VU.c ? uU.errorMessageForUser : null;
      null === tU && console.error(`Retired rank refund: ${UU} failed:`, uU), pu(null !== tU && void 0 !== tU ? tU : FU)
    }

    function Nu(UU) {
      let {
        className: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), [aU, gU] = (0, tU.useState)(!1);
      return (pU = Date.now()) < Uu && pU >= DU ? (0, WU.jsx)(AU.j, {
        className: uU,
        loading: aU,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          gU(!0), async function() {
            let UU;
            try {
              UU = await (0, uu.j)()
            } catch (uU) {
              return void nu("loading the preview", uU, "store:rankCheckFailed")
            }
            if (!0 === await Fu.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, WU.jsx)(gu, {
                  preview: UU
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const UU = await (0, uu.o)();
              (await jU.userContextManager.getCurrentUserContext()).setRanks(UU.ranks), tu.premiumCurrencyWalletStore.refresh(), pu("store:retiredRankRefunded", {
                title: {
                  amount: UU.premiumCurrency.toLocaleString()
                }
              })
            } catch (uU) {
              nu("refunding", uU, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            gU(!1)
          }))
        },
        children: FU("store:retiredRankRefund")
      }) : null;
      var pU
    }
    var du = FU(5050),
      Au = FU(2497),
      ou = FU(4405),
      Wu = FU(2506),
      Ku = FU(888),
      xu = FU(4403);
    const Lu = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function eu(UU, uU) {
      return null !== uU && void 0 !== uU ? uU : ou.o[UU]
    }

    function bu(UU, uU) {
      let {
        store: FU,
        managementUrl: tU
      } = UU;
      if (!(0, ou.i)(FU)) return null;
      return {
        store: FU,
        url: FU === uU || !(0, Wu.e)(uU) ? eu(FU, tU) : null
      }
    }
    async function qu() {
      try {
        return function(UU) {
          const uU = new Map;
          for (const {
              store: FU,
              status: tU,
              autoRenewStatus: aU,
              managementUrl: gU
            }
            of Object.values(UU.subscriptions)) !(0, ou.i)(FU) || (0, ou.m)(tU) || "willNotRenew" === aU || uU.has(FU) || uU.set(FU, eu(FU, gU));
          return Array.from(uU, (UU => {
            let [uU, FU] = UU;
            return {
              store: uU,
              managementUrl: FU
            }
          }))
        }(await (0, Ku.h)((0, xu.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (UU) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", UU), null
      }
    }
    var Cu = FU(4400),
      vu = FU(229),
      iu = FU(2673),
      su = FU(2004),
      Gu = FU(1498),
      Pu = FU(4911);

    function hu(UU, uU, FU) {
      const tU = TU.n[(0, TU.l)(TU.n, uU)],
        aU = void 0 === tU ? void 0 : (0, vu.b)(UU.entitlements, tU.entitlementId);
      return void 0 === aU || null === aU.expiresAt || (0, ou.f)(aU) <= FU ? null : aU.willRenew && null === aU.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(aU.expiresAt, FU)
      } : {
        renews: !1,
        at: (0, ou.f)(aU)
      }
    }
    var Eu = FU(4899);
    const yu = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function cu() {
      (0, iu.b)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function zu() {
      try {
        var UU;
        const {
          offering: uU
        } = await (0, xu.getBillingClient)().getOfferings((0, HU.j)(TU.f.id).placementId);
        return null !== (UU = null === uU || void 0 === uU ? void 0 : uU.packages.find(Eu.isPricedPackage)) && void 0 !== UU ? UU : null
      } catch (uU) {
        return console.warn("Billing: loading the rank plan's price failed:", uU), null
      }
    }

    function Ju(UU) {
      const {
        userContext: uU
      } = (0, qU.b)(), {
        superRankInfo: FU
      } = uU, aU = (0, Au.usePurchasesAllowed)(), gU = (0, OU.Jc)(FU), pU = UU && aU && (gU || uU.ranksMayChange), [nU, NU] = (0, tU.useState)(null), [dU, AU] = (0, tU.useState)(!1), [oU, WU] = (0, tU.useState)(!1), [KU, xU] = (0, tU.useState)(null);
      (0, tU.useEffect)((() => {
        if (!pU) return;
        let UU = !1;
        const FU = () => {
          Promise.all([(0, xu.getBillingClient)().getSubscriptions(), zu()]).then((FU => {
            let [tU, aU] = FU;
            UU || (NU({
              for: uU,
              answer: tU,
              pkg: aU
            }), AU(!1))
          }), (uU => {
            console.error("Billing: loading the player's subscriptions failed:", uU), UU || AU(!0)
          }))
        };
        FU();
        const tU = su.c.addRefetchListener("billing", FU);
        return () => {
          UU = !0, tU()
        }
      }), [pU, uU]);
      const LU = pU && gU && null !== nU && nU.for === uU ? function(UU, uU, FU, tU) {
        var aU;
        const {
          customerInfo: gU,
          actions: pU
        } = UU, nU = TU.n[(0, TU.l)(TU.n, uU)], NU = void 0 === nU ? void 0 : (0, vu.b)(gU.entitlements, nU.entitlementId), dU = hu(gU, uU, tU);
        if (void 0 === NU || null === dU) return null;
        const AU = Object.entries(gU.subscriptions).find((UU => {
          let [, uU] = UU;
          return uU.productId === NU.productId && uU.store === NU.store && !(0, ou.m)(uU.status)
        }));
        if (void 0 === AU) return null;
        const [oU, WU] = AU, KU = (0, Au.getBillingStore)(), xU = (null === FU || void 0 === FU ? void 0 : FU.productId) === WU.productId && WU.store === KU;
        return {
          key: oU,
          tierId: uU,
          info: WU,
          actions: null !== (aU = (0, vu.b)(pU, oU)) && void 0 !== aU ? aU : yu,
          date: dU,
          pkg: xU ? FU : null,
          storePage: bu(WU, KU)
        }
      }(nU.answer, FU.tier, nU.pkg, Date.now()) : null;

      function eU() {
        return !(0, Au.sessionActsForAccount)(uU) && (cu(), !0)
      }

      function bU(UU) {
        UU instanceof Cu.b && "loginRequired" === UU.code ? cu() : xU(function(UU) {
          return UU instanceof Cu.b && "storeUnavailable" === UU.code ? (console.warn("Billing: the store didn't take a subscription change:", UU), "store:subscriptionStoreUnavailable") : UU instanceof Cu.b && "subscriptionActionUnavailable" === UU.code ? (console.warn("Billing: a subscription action billing no longer offers:", UU), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", UU), "store:subscriptionChangeFailed")
        }(UU))
      }
      return {
        subscription: LU,
        loadFailed: pU && gU && dU,
        busy: oU,
        errorKey: KU,
        change: async function(UU, FU) {
          if (null === LU || oU || eU()) return;
          if (void 0 !== FU && !await FU()) return;
          WU(!0), xU(null);
          const tU = (0, xu.getBillingClient)();
          try {
            const FU = await ("cancel" === UU ? tU.cancelSubscription(LU.key) : tU.resumeSubscription(LU.key));
            NU({
              for: uU,
              answer: FU,
              pkg: LU.pkg
            }), (0, Pu.f)()
          } catch (aU) {
            bU(aU)
          } finally {
            WU(!1)
          }
        },
        openManagePage: async function() {
          if (null === LU || oU || eU()) return;
          const UU = window.open("", "_blank");
          WU(!0), xU(null);
          try {
            const uU = await (0, xu.getBillingClient)().subscriptionManagementUrl(LU.key, Gu.h.get().getCurrentLanguageCode());
            null === UU ? window.open(uU, "_blank", "noopener") : (UU.opener = null, UU.location.href = uU)
          } catch (uU) {
            null === UU || void 0 === UU || UU.close(), bU(uU)
          } finally {
            WU(!1)
          }
        }
      }
    }
    var Su = FU(4940);

    function Zu(UU, uU) {
      return new Date(UU).toLocaleDateString(uU, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function ju(UU) {
      var uU;
      let {
        showing: FU,
        className: tU
      } = UU;
      const {
        t: aU,
        selectedLanguage: gU
      } = (0, NU.C)(), {
        subscription: dU,
        loadFailed: oU,
        busy: KU,
        errorKey: xU,
        change: LU,
        openManagePage: eU
      } = Ju(FU);
      if (oU) return (0, WU.jsx)("div", {
        className: pU()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", tU),
        children: aU("store:subscriptionLoadFailed")
      });
      if (null === dU) return null;
      const {
        date: bU,
        info: qU,
        actions: CU,
        pkg: vU,
        storePage: iU
      } = dU, sU = bU.renews ? "store:renewsOn" : "store:endsOn", GU = Zu(bU.at, (0, NU.o)(gU.code, sU)), PU = aU((0, HU.j)(dU.tierId).nameKey), hU = null !== qU.billingIssueDetectedAt, EU = null === iU ? null : aU("store:manageInStore", {
        store: Lu[iU.store]
      }), yU = null !== (uU = null === iU || void 0 === iU ? void 0 : iU.url) && void 0 !== uU ? uU : null;
      return (0, WU.jsxs)("div", {
        className: pU()("RankSubscriptionManage", tU),
        children: [(0, WU.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [aU(sU, {
            date: GU
          }), bU.renews && null !== vU && (0, Au.subscriptionsSold)() && (0, WU.jsxs)(WU.Fragment, {
            children: [" \xb7 ", aU("store:pricePerMonth", {
              price: (0, Su.h)(vU)
            })]
          })]
        }), hU && (0, WU.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, WU.jsx)(nU.c, {
            name: "triangle-exclamation"
          }), " ", aU("store:paymentFailing", {
            rank: PU
          })]
        }), null !== EU && null === yU && (0, WU.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: EU
        }), (0, WU.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== yU && (0, WU.jsx)(AU.j, {
            onClick: () => {
              window.open(yU, "_blank", "noopener")
            },
            children: EU
          }), CU.manage && (0, WU.jsx)(AU.j, {
            disabled: KU,
            onClick: () => {
              eU()
            },
            children: aU(hU ? "store:updatePayment" : "payments:manageSubscription")
          }), CU.resume && (0, WU.jsx)(AU.f, {
            loading: KU,
            onClick: () => {
              LU("resume")
            },
            children: aU("store:resumeSubscription")
          }), CU.cancel && (0, WU.jsx)(AU.W, {
            loading: KU,
            onClick: () => {
              LU("cancel", (() => async function(UU, uU, FU) {
                const tU = Date.now() >= UU.info.currentPeriodEnd;
                return !0 === await Fu.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: tU ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: uU
                    },
                    subtitle: {
                      rank: uU,
                      date: FU
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(dU, PU, Zu(qU.currentPeriodEnd, (0, NU.o)(gU.code, "store:cancelKeepsUntil")))))
            },
            children: aU("store:cancelSubscription")
          })]
        }), null !== xU && (0, WU.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: aU(xU)
        })]
      })
    }
    var Qu = FU(3458),
      ru = FU(4166);

    function Iu(UU) {
      const {
        t: uU,
        selectedLanguage: FU
      } = (0, NU.C)(), {
        userContext: aU
      } = (0, qU.b)(), {
        superRankInfo: gU
      } = aU, pU = (0, Au.usePurchasesAllowed)(), nU = UU && ((0, OU.Jc)(gU) || aU.ranksMayChange) && pU, {
        accountId: dU,
        data: AU
      } = (0, ru.i)(Pu.d, nU);
      if ((0, tU.useEffect)((() => {
          if (nU) return Pu.d.watchAccount(), su.c.addRefetchListener("billing", ((UU, uU) => {
            "reconnected" === UU ? Pu.d.refreshAfterReconnect(uU) : Pu.d.refresh()
          }))
        }), [nU]), !nU || !(0, OU.Jc)(gU) || null === AU || dU !== aU.whamm) return null;
      const oU = hu(AU, gU.tier, Date.now());
      if (null === oU) return null;
      const WU = oU.renews ? "store:renewsOn" : "store:endsOn",
        KU = (0, NU.e)(FU.code, WU, oU.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        xU = (0, Au.getBillingStore)(),
        LU = null !== xU && (0, ou.i)(xU) ? function(UU, uU) {
          const FU = Object.values(UU.subscriptions).find((UU => UU.store === uU && !(0, ou.m)(UU.status)));
          return void 0 === FU ? null : eu(uU, FU.managementUrl)
        }(AU, xU) : null;
      return {
        text: uU(WU, {
          date: KU
        }),
        manageUrl: LU
      }
    }
    var ku = FU(1457),
      Bu = FU(36617),
      Mu = FU(1833),
      Xu = FU(4414),
      Ru = FU(3817);

    function fu(UU) {
      let {
        showing: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        data: tU,
        failed: aU
      } = (0, ru.i)(Xu.f, uU);
      return 0 === (null === tU || void 0 === tU ? void 0 : tU.length) || null === tU && !aU ? null : (0, WU.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, WU.jsx)("div", {
          className: "AccountSettingsLabel",
          children: FU("paymentHistory:title")
        }), null === tU && aU && (0, WU.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: FU("paymentHistory:loadFailed")
        }), null !== tU && (0, WU.jsx)("ul", {
          className: "PaymentHistoryList",
          children: tU.map((UU => (0, WU.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, WU.jsx)(Ru.e, {
              entry: UU
            }), (0, WU.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, WU.jsx)("div", {
                children: (0, Ru.l)(FU, UU)
              }), (0, WU.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(UU.at).toLocaleDateString(), "number" === typeof UU.orderId && ` \xb7 ${FU("paymentHistory:order",{orderId:UU.orderId})}`]
              })]
            })]
          }, (0, Xu.d)(UU))))
        })]
      })
    }
    var lu = FU(11282),
      Ou = FU(1492),
      Tu = FU(1437),
      Hu = FU(1640),
      mu = FU(371),
      wu = FU(4018);
    const Yu = {
      appStore: {
        name: Lu.appStore,
        ...mu.fc.appStore
      },
      googlePlay: {
        name: Lu.googlePlay,
        ...mu.fc.googlePlay
      },
      discord: {
        name: Lu.discord,
        ...mu.fc.discord
      }
    };

    function Vu(UU) {
      let {
        warning: uU,
        subscriptions: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return null !== FU && 0 === FU.length ? (0, WU.jsx)(WU.Fragment, {
        children: tU(uU)
      }) : (0, WU.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [tU(uU), null === FU && (0, WU.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: tU("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== FU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: tU("auth:deleteAccountStoreSubscriptions")
          }), (0, WU.jsx)(wu.d, {
            className: "DeleteAccountSubtitleLinks",
            links: FU.map((UU => {
              let {
                store: uU,
                managementUrl: FU
              } = UU;
              return {
                ...Yu[uU],
                url: FU
              }
            }))
          })]
        })]
      })
    }

    function Du(UU) {
      let {
        deletion: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, NU.C)(), aU = UU => null === UU ? "" : (0, NU.e)(tU.code, uU.message, UU, {
        dateStyle: "medium"
      });
      return (0, WU.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [FU(uU.message, {
          date: aU(uU.erasesAt),
          until: aU(uU.keptUntil),
          reviewDate: aU(uU.reviewAt)
        }), (0, WU.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: FU("auth:accountDeletionFooter")
        })]
      })
    }
    var UF = FU(6215);

    function uF(UU) {
      let {
        showing: uU
      } = UU;
      const {
        userContext: FU,
        isUserContextUpdating: aU
      } = (0, qU.b)(), {
        t: gU
      } = (0, NU.C)(), [pU, nU] = (0, tU.useState)(!1), [dU, oU] = (0, tU.useState)(null), KU = (0, tU.useRef)(uU);
      (0, tU.useEffect)((() => (KU.current = uU, () => {
        KU.current = !1
      })), [uU]);
      const xU = aU || pU;
      return (0, WU.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, WU.jsxs)(AU.W, {
          onClick: async function() {
            if (!pU) {
              nU(!0);
              try {
                const UU = await async function() {
                  const [UU, uU] = await Promise.all([qu(), tF(FU)]);
                  if (!KU.current) return Ou.e.ok();
                  const tU = (0, MU.b)(FU.getPlayerName(), !iU.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Fu.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: tU
                        }
                      },
                      subtitle: (0, WU.jsx)(Vu, {
                        warning: FF(FU.hasLogin(), uU),
                        subscriptions: UU
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: uU ? gU("auth:deleteAccountTypedConfirm", {
                        playerName: tU
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Ou.e.ok();
                  const aU = await (0, jU.postJsonWithMetricsCookiesAndJsonResponse)(`${Tu.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: cU.d.get("gameState")
                  }, {
                    retries: 3
                  }, FU.getMetricsCookies());
                  if (aU.error) return Ou.e.error(aU.error);
                  const {
                    deletion: pU
                  } = aU;
                  await Fu.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, WU.jsx)(Du, {
                      deletion: pU
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, ZU.isDiscordClient)() && (await Hu.i.discordActivity()).exit("User deleted their account");
                  return UF.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, QU.h)(FU.whamm, {
                    keepStoredGuest: !0
                  }), Ou.e.ok()
                }(), uU = UU.isError() ? UU.asError().message : null;
                oU(uU)
              } catch (UU) {
                console.error("Failed to delete account:", UU), oU(gU("auth:genericDeleteAccountError"))
              }
              nU(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: xU,
          children: [xU && (0, WU.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, WU.jsx)(EU.d, {})
          }), gU("auth:deleteAccount")]
        }), dU && (0, WU.jsx)("div", {
          className: "DeleteAccountError",
          children: dU
        })]
      })
    }

    function FF(UU, uU) {
      return (0, ZU.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : UU ? "auth:deleteAccountLossWarning" : uU ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function tF(UU) {
      try {
        const {
          accountCreatedAt: uU
        } = await (0, Ku.h)(lU.e.getPlayerProfile(UU, {
          lowerCaseName: UU.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== uU && Date.now() - uU >= 7 * OU.g
      } catch (uU) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", uU), !0
      }
    }
    var aF = FU(5623),
      gF = FU(5637),
      pF = FU(5629);

    function nF(UU) {
      let {
        showing: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        data: tU,
        failed: aU
      } = (0, ru.i)(aF.e, uU), gU = null === tU ? null : (0, aF.g)(tU);
      return (0, WU.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, WU.jsx)("div", {
          className: "AccountSettingsLabel",
          children: FU("settingsMenu:blockedAndIgnoredPlayers")
        }), null === gU && !aU && (0, WU.jsx)(EU.d, {}), null === gU && aU && (0, WU.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [FU("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, WU.jsx)(AU.f, {
            className: "SmallTextLight",
            onClick: () => {
              aF.e.refresh()
            },
            children: FU("general:tryAgain")
          })]
        }), 0 === (null === gU || void 0 === gU ? void 0 : gU.length) && (0, WU.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: FU("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== gU && gU.length > 0 && (0, WU.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: gU.map((UU => {
            let {
              name: uU,
              exclusion: tU
            } = UU;
            const aU = pF.h[tU];
            return (0, WU.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, WU.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: uU
              }), (0, WU.jsx)(AU.j, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, gF.h)(aU, uU, {
                    chatMessage: null
                  })
                },
                children: FU(pF.k[aU].text)
              })]
            }, uU)
          }))
        })]
      })
    }
    const NF = (0, tU.memo)((function(UU) {
      var uU, FU;
      let {
        showing: aU,
        inGame: gU
      } = UU;
      const {
        t: dU,
        selectedLanguage: oU
      } = (0, NU.C)(), {
        hideSocialLocationFrom: KU
      } = (0, cU.m)(["hideSocialLocationFrom"]), xU = (0, Au.usePurchasesAllowed)(), LU = (0, lu.h)();
      (0, du.h)();
      const eU = (0, bU.d)(),
        {
          userContext: CU,
          isUserContextUpdating: vU
        } = (0, qU.b)(),
        [sU, GU] = (0, tU.useState)(null !== (uU = CU.getPlayerName()) && void 0 !== uU ? uU : ""),
        [PU, zU] = (0, tU.useState)(null),
        JU = (0, OU.rc)((0, NU.o)(oU.code, "general:timeLeft"), CU.superRankInfo),
        wU = null === (FU = Iu(aU)) || void 0 === FU ? void 0 : FU.text,
        VU = Date.now(),
        DU = (0, mU.g)(VU),
        Uu = (0, HU.m)(VU),
        uu = (0, mU.f)(VU),
        Fu = (0, HU.j)(DU.id),
        {
          purchasing: tu,
          outcome: au,
          purchase: gu
        } = (0, IU.b)(kU.b),
        pu = uu && (0, WU.jsxs)(AU.r, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, Qu.p)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, WU.jsx)(HU.f, {}), dU(Fu.giftKey)]
        }),
        nu = (0, HU.h)(CU.getPlayerRanks(), VU),
        ou = (0, HU.k)(CU.superRankInfo, VU),
        Wu = DU.id !== TU.p.id || (0, OU.Jc)(CU.superRankInfo),
        Ku = Wu && !nu && (0, OU.Jc)(CU.superRankInfo) ? CU.superRankInfo : null,
        xu = JU ? dU("general:timeLeft", {
          time: JU
        }) : !(Wu && xU) && wU,
        [Lu, eu] = (0, tU.useState)(!1),
        [bu, qu] = (0, tU.useState)(!1),
        Cu = (0, tU.useRef)(null),
        vu = (0, tU.useRef)(null);
      (0, SU.d)(vu, gU);
      const iu = (0, tU.useRef)(null),
        su = (0, RU.i)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Gu = CU !== jU.NULL_USER_CONTEXT && !CU.isLoggedIn(),
        Pu = Gu && 0 !== (null === su || void 0 === su ? void 0 : su.length),
        hu = Gu && !CU.hasLogin(),
        [Eu, yu] = (0, tU.useState)([]),
        [cu, zu] = (0, tU.useState)(!1),
        Ju = CU.playerHasRank("youtuber"),
        Su = (0, tU.useCallback)((() => lU.e.getPlayerProfile(CU, {
          lowerCaseName: CU.getPlayerName().toLowerCase()
        }).then((UU => {
          yu(UU.socialLinks)
        })).catch((UU => {
          console.error("Failed to refresh social links", UU)
        }))), [CU]);

      function Zu(UU) {
        UU !== sU && ((0, MU.n)(UU) ? (UU = (0, MU.q)(UU), zU(dU("homePage:nameCharacters"))) : zU(null), Cu.current && (Cu.current.value = UU), GU(UU))
      }
      return (0, tU.useEffect)((() => (!0 === aU ? (clearInterval(iu.current), iu.current = setInterval(eU, 1e3)) : clearInterval(iu.current), () => {
        clearInterval(iu.current)
      })), [aU, eU]), (0, tU.useEffect)((() => {
        var UU;
        GU(null !== (UU = CU.getPlayerName()) && void 0 !== UU ? UU : "")
      }), [CU]), (0, tU.useEffect)((() => {
        if (!aU || !Ju || vU) return;
        let UU = !1;
        return zu(!0), yu([]), lU.e.getPlayerProfile(CU, {
          lowerCaseName: CU.getPlayerName().toLowerCase()
        }).then((uU => {
          UU || yu(uU.socialLinks)
        })).catch((UU => {
          console.error("Failed to load social links", UU)
        })).finally((() => {
          UU || zu(!1)
        })), () => {
          UU = !0
        }
      }), [aU, Ju, vU, CU]), (0, WU.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [gU && (0, WU.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: dU("settingsMenu:accountSettingsInGameWarning")
        }), (0, WU.jsxs)("div", {
          ref: vu,
          className: pU()("AccountSettingsLockable", {
            AccountSettingsLocked: gU
          }),
          "data-pad-ignore": gU || void 0,
          children: [(0, WU.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, WU.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [dU("homePage:discordNamePopupTitle"), (0, WU.jsxs)(BU.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, XU.l)({
                  name: CU.getPlayerName()
                }),
                onClick: () => {
                  cU.d.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, WU.jsx)(nU.c, {
                  name: "arrow-up-right-from-square"
                }), " ", dU("profileCard:viewProfile")]
              })]
            }), (0, WU.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, WU.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [iU.featureFlags.canChangeName && (0, WU.jsx)(hU.c, {
                  className: "EnterName",
                  placeholderText: dU("homePage:enterName"),
                  maxLength: MU.g,
                  defaultValue: sU,
                  onValueChange: UU => {
                    Zu(UU)
                  },
                  forcedText: Lu || !iU.featureFlags.canChangeName ? sU : null,
                  blurOnEnter: !0,
                  domRef: Cu
                }), (0, WU.jsx)(AU.f, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Zu((0, MU.c)())
                  },
                  children: (0, WU.jsx)(nU.c, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !iU.featureFlags.canChangeName && (0, WU.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, MU.b)(sU, !iU.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, WU.jsx)(AU.f, {
                className: "ChooseNameButton",
                disabled: Lu || sU === CU.getPlayerName(),
                onClick: () => {
                  sU.length < MU.k ? zU(dU("homePage:changeNameMinLengthError", {
                    length: MU.k
                  })) : sU.length > MU.g ? zU(dU("homePage:changeNameMaxLengthError", {
                    length: MU.g
                  })) : (eu(!0), zU(null), (0, rU.h)(CU, sU).then((UU => {
                    eu(!1), "taken" === UU.outcome ? zU(dU("homePage:nameTaken")) : "refused" === UU.outcome ? zU(UU.message) : "failed" === UU.outcome && zU(dU((0, rU.f)(UU.failure)))
                  })))
                },
                children: dU("general:choose")
              })]
            }), PU && (0, WU.jsx)("div", {
              className: "ChooseAccNameError",
              children: PU
            })]
          }), (0, WU.jsx)(yU.c, {
            label: (() => {
              if ((0, ku.q)(KU)) {
                const UU = (0, NU.o)(oU.code, "general:timeLeft"),
                  uU = (0, OU.cb)(UU, Date.now(), KU + ku.n);
                return `${dU("settingsMenu:hideSocialLocation")} (${dU("general:timeLeft",{time:uU})})`
              }
              return dU("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const UU = !(0, ku.q)(KU);
              (0, Mu.reportAnalyticsClick)({
                id: "social.hide_location",
                value: UU ? "on" : "off"
              }), qu(!0), lU.e.setHideSocialLocation(CU, UU).then((() => {
                cU.d.set({
                  hideSocialLocationFrom: UU ? Date.now() : null
                })
              })).finally((() => {
                qu(!1)
              }))
            },
            checked: (0, ku.q)(KU),
            disabled: bu
          }), Ju && (0, WU.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, WU.jsx)("div", {
              className: "AccountSettingsLabel",
              children: dU("settingsMenu:socialLinks")
            }), cu && (0, WU.jsx)(EU.d, {}), !cu && (0, WU.jsx)(Bu.b, {
              socialLinks: Eu,
              editable: !0,
              userContext: CU,
              onLinksUpdated: Su
            })]
          }), (0, WU.jsxs)("div", {
            className: "SettingBox",
            children: [(0, WU.jsx)("div", {
              className: "AccountSettingsLabel",
              children: dU(Pu ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, WU.jsx)(fU.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), iU.featureFlags.useLogin && (null !== CU.loggedInInfo || CU.isLoggedIn()) && (0, WU.jsxs)(WU.Fragment, {
              children: [(0, WU.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, WU.jsxs)(AU.W, {
                onClick: () => {
                  (0, QU.h)(CU.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: CU.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, WU.jsx)(nU.c, {
                  name: "right-from-bracket"
                }), dU("auth:signOut")]
              })]
            })]
          }), null !== Ku && (0, WU.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, WU.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, WU.jsx)(HU.d, {
                tierId: Ku.tier
              })
            }), (0, WU.jsx)(ju, {
              showing: aU
            })]
          }), !nu && xU && (0, WU.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, WU.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, WU.jsx)(HU.d, {
                tierId: DU.id
              })
            }), null !== ou && (0, WU.jsx)(YU, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: ou
            }), (0, WU.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, WU.jsxs)(AU.r, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, Qu.p)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, WU.jsx)(HU.f, {}), dU(null !== ou ? "store:upgradeToHyperRank" : Fu.getKey)]
              }), null !== ou && (0, WU.jsx)(Nu, {
                className: "AccountSettingsSuperRankProlong"
              }), pu]
            }), (0, WU.jsx)(lu.e, {
              ...LU
            })]
          }), nu && (0, WU.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, WU.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, WU.jsx)(HU.d, {
                tierId: DU.id
              }), xu && (0, WU.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", xu, ")"]
              })]
            }), Wu && (0, WU.jsx)(ju, {
              showing: aU
            }), xU && uu && (0, WU.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, OU.Jc)(CU.superRankInfo) && (0, WU.jsxs)(AU.r, {
                className: "AccountSettingsSuperRankProlong",
                loading: tu,
                onClick: () => {
                  gu(Uu.id, null, "accountSettings")
                },
                children: [(0, WU.jsx)(HU.f, {}), dU("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: Uu.product.days,
                  price: Uu.price
                })]
              }), pu]
            }), au && (0, WU.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: dU(au.translationKey)
            }), (0, WU.jsx)(lu.e, {
              ...LU
            })]
          }), (0, WU.jsx)(fu, {
            showing: aU
          }), iU.featureFlags.useSocialFeatures && (0, WU.jsx)(nF, {
            showing: aU
          }), (0, WU.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, WU.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, WU.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: dU(dF(hu, Pu))
              }), (0, ZU.isDiscordClient)() && (0, WU.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: dU("auth:discordActivityKickWarning")
              }), (0, WU.jsx)(uF, {
                showing: aU
              })]
            }), (0, WU.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: dU(hu ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function dF(UU, uU) {
      return UU ? uU ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var AF = FU(36621),
      oF = FU(5100),
      WF = FU(1772),
      KF = FU(2453),
      xF = FU(10882),
      LF = FU(36626);

    function eF() {
      const {
        t: UU
      } = (0, NU.C)();
      return (0, KF.h)("localPlayerAlive") ? (0, WU.jsx)(xF.b, {
        icon: "camera-alt",
        title: UU("screenshotMode:title"),
        sub: UU("screenshotMode:entrySub"),
        onClick: LF.f
      }) : null
    }
    var bF = FU(36641);
    const qF = (0, tU.memo)((function(UU) {
        let {
          inGame: uU
        } = UU;
        const {
          t: FU,
          selectedLanguage: tU
        } = (0, NU.C)(), {
          clientEscMenuOptions: aU,
          showDebugOverlay: gU,
          isTouchScreen: pU
        } = (0, cU.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), nU = (0, CU.i)("hideCoordinates");
        let dU = "settingsMenu:showCoordinates",
          AU = "settingsMenu:showChunkCoordinates";

        function oU(UU) {
          const uU = new Intl.DisplayNames([UU], {
            type: "language"
          }).of(UU);
          return uU.charAt(0).toUpperCase() + uU.slice(1)
        }
        return nU && (dU = "settingsMenu:showCoordinatesHidden", AU = "settingsMenu:showChunkCoordinatesHidden"), (0, WU.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [uU && iU.featureFlags.canUseInviteLinks && (0, WU.jsxs)("div", {
            className: "SettingBox",
            children: [(0, WU.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: FU("settingsMenu:inviteLink")
            }), (0, WU.jsx)(AF.g, {})]
          }), (0, WU.jsxs)("div", {
            className: "SettingBox",
            children: [(0, WU.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: FU("settingsMenu:language")
            }), (0, WU.jsx)(oF.c, {
              options: Object.entries(NU.j).map((UU => {
                let [uU, FU] = UU;
                return {
                  label: (0, WU.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, WU.jsx)("img", {
                      src: FU.flagImg,
                      alt: "flag"
                    }), (0, WU.jsxs)("span", {
                      children: [oU(uU), " ", (0, WU.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", uU, ")"]
                      })]
                    })]
                  }),
                  value: uU
                }
              })),
              value: tU.code,
              onChange: UU => {
                Gu.h.get().setCurrentLanguage(UU.value)
              }
            })]
          }), uU && pU && (0, bF.e)() && (0, WU.jsx)(eF, {}), !(0, iU.isMobileApp)() && (0, WF.i)() && iU.featureFlags.useForceRotateForceFullscreenOverlay && (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:disableFullscreenMode"),
            checked: aU.disableFullscreen,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                disableFullscreen: UU
              })
            }
          }), (0, WU.jsx)(yU.c, {
            label: FU(dU),
            checked: aU.showCoordinates,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showCoordinates: UU
              })
            },
            disabled: nU
          }), (0, WU.jsx)(yU.c, {
            label: FU(AU),
            checked: aU.showChunkCoordinates,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showChunkCoordinates: UU
              })
            },
            disabled: nU
          }), (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:showFps"),
            checked: aU.showFPS,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showFPS: UU
              })
            }
          }), (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:disableBunnyHopping"),
            checked: aU.disableBunnyHopping,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                disableBunnyHopping: UU
              })
            }
          }), (0, Hu.w)() && (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:showChat"),
            checked: aU.showChat,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showChat: UU
              })
            }
          }), (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:showDebugOverlay"),
            checked: gU,
            onClick: UU => {
              cU.d.set({
                showDebugOverlay: UU
              })
            }
          }), iU.featureFlags.useSocialFeatures && (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:showFriendOnlineToasts"),
            checked: aU.showFriendOnlineToasts,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showFriendOnlineToasts: UU
              })
            }
          }), (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:showNewItemIndicator"),
            checked: aU.showNewItemIndicator,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showNewItemIndicator: UU
              })
            }
          }), (0, WU.jsx)(yU.c, {
            label: FU("settingsMenu:showTeamSymbols"),
            checked: aU.showTeamSymbols,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showTeamSymbols: UU
              })
            },
            circleInfoText: FU("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      CF = (0, tU.memo)((function() {
        const {
          t: UU
        } = (0, NU.C)(), {
          soundVolume: uU,
          musicVolume: FU,
          clientEscMenuOptions: tU
        } = (0, cU.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, WU.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, WU.jsx)(yU.g, {
            name: UU("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: FU,
            onChange: UU => {
              cU.d.set({
                musicVolume: Math.round(100 * UU) / 100
              })
            },
            format: UU => UU.toFixed(2)
          }), (0, WU.jsx)(yU.g, {
            name: UU("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: uU,
            onChange: UU => {
              cU.d.set({
                soundVolume: Math.round(100 * UU) / 100
              })
            },
            format: UU => UU.toFixed(2)
          }), (0, WU.jsx)(yU.c, {
            label: UU("settingsMenu:showSoundDirections"),
            checked: tU.showSoundDirections,
            onClick: UU => {
              cU.d.setClientEscMenuOptions({
                showSoundDirections: UU
              })
            },
            circleInfoText: UU("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var vF = FU(871),
      iF = FU(1789),
      sF = FU(3812),
      GF = FU(3794),
      PF = FU(2734);
    const hF = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function EF() {
      const {
        t: UU
      } = (0, NU.C)(), uU = (0, PF.c)(), {
        mobilePushNotificationsCanAsk: FU
      } = (0, cU.m)(["mobilePushNotificationsCanAsk"]), [aU, gU] = (0, tU.useState)(null), [pU, nU] = (0, tU.useState)(!1), [dU, oU] = (0, tU.useState)(null), [KU, xU] = (0, tU.useState)(!1), LU = (0, tU.useCallback)((() => {
        (0, sF.d)().then((UU => {
          uU.current && (gU(UU), nU(!1))
        })).catch((UU => {
          console.error("Failed to load push notification targets:", UU), uU.current && nU(!0)
        }))
      }), [uU]), eU = (0, tU.useCallback)((() => {
        (0, GF.f)().then((UU => {
          uU.current && oU((() => UU))
        }))
      }), [uU]);
      (0, tU.useEffect)((() => {
        LU()
      }), [LU]), (0, tU.useEffect)((() => {
        eU()
      }), [eU, FU]), (0, iF.d)(sF.l, LU);
      const bU = null === aU ? [] : Object.keys(hF).filter((UU => aU[UU] > 0));
      return (0, WU.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, WU.jsx)("div", {
          className: "SliderText",
          children: UU("notificationSettings:pushNotifications")
        }), null === aU && pU && (0, WU.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: UU("notificationSettings:pushTargetsLoadFailed")
        }), null !== aU && 0 === bU.length && (0, WU.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: UU("notificationSettings:pushTargetsNone")
        }), bU.length > 0 && (0, WU.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: bU.map((uU => {
            var FU;
            return (0, WU.jsx)("li", {
              children: UU(hF[uU], {
                count: null !== (FU = null === aU || void 0 === aU ? void 0 : aU[uU]) && void 0 !== FU ? FU : 0
              })
            }, uU)
          }))
        }), null !== dU && (0, WU.jsx)(AU.f, {
          className: "PushNotificationSettingsButton",
          loading: KU,
          onClick: () => {
            xU(!0), dU().catch((UU => {
              console.error("Failed to turn on push notifications:", UU)
            })).finally((() => {
              uU.current && (xU(!1), eU())
            }))
          },
          children: UU("notificationSettings:pushTurnOn")
        })]
      })
    }
    var yF = FU(4077),
      cF = FU(3783),
      zF = FU(2305),
      JF = FU(34);
    async function SF() {
      return "dailyDropReminderAsked_" + (await jU.userContextManager.getCurrentUserContext()).whamm
    }

    function ZF(UU) {
      return async function(UU) {
        if (UU.remindersOn || (0, cU.e)(cU.d.get("gameState"))) return null;
        const uU = await SF();
        if (null !== JF.g.getItem(uU)) return null;
        const [FU, tU] = await Promise.all([(0, GF.f)().catch((UU => (console.error("Couldn't tell whether this device can take push notifications:", UU), null))), jF()]);
        if (null === FU && !tU) return null;
        if (null !== FU && ((0, cF.c)() || (0, GF.g)())) return null;
        return {
          askedKey: uU,
          requester: FU
        }
      }(UU).catch((UU => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", UU), null)))
    }

    function jF() {
      return (0, sF.d)().then((UU => UU.app + UU.browser + UU.msnPlay > 0), (UU => (console.error("Couldn't tell where push notifications reach this account:", UU), !0)))
    }
    async function QF(UU) {
      const uU = (0, yF.v)({
          remindersOn: !0
        }),
        FU = null === UU ? Promise.resolve() : UU(),
        [tU, aU] = await Promise.allSettled([uU, FU]);
      "rejected" === tU.status && console.error("Failed to turn on Lucky Skin Block reminders:", tU.reason), "rejected" === aU.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", aU.reason), "rejected" !== tU.status && "rejected" !== aU.status || zF.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const rF = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      IF = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function kF(UU) {
      let {
        setting: uU,
        value: FU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)(), gU = (0, PF.c)(), [nU, dU] = (0, tU.useState)(null), [AU, oU] = (0, tU.useState)(!1), [KU, xU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        "remindersOn" === uU && (0, GF.f)().then((UU => {
          gU.current && xU((() => UU))
        }), (UU => {
          console.error("Couldn't tell whether this device can take push notifications:", UU)
        }))
      }), [uU, gU]), (0, WU.jsx)(yU.c, {
        className: pU()({
          DailyDropSettingFailed: AU
        }),
        label: aU(IF[uU].label),
        checked: null !== nU && void 0 !== nU ? nU : FU,
        note: AU ? aU("dailyDrop:settingFailed") : void 0,
        onClick: UU => {
          null === nU && (dU(UU), oU(!1), UU && null !== KU && KU().catch((UU => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", UU)
          })), (0, yF.s)("daily_drop.setting", `${IF[uU].reportAs}_${UU?"on":"off"}`), "remindersOn" === uU && SF().then((UU => {
            JF.g.setItem(UU, !0)
          }), (UU => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", UU)
          })), (0, yF.v)("hidden" === uU ? {
            hidden: UU
          } : {
            remindersOn: UU
          }).catch((UU => {
            console.error(`Failed to save the Lucky Skin Block's ${uU} setting:`, UU), gU.current && oU(!0)
          })).finally((() => {
            gU.current && dU(null)
          })))
        }
      })
    }
    const BF = (0, tU.memo)((function() {
      const {
        t: UU
      } = (0, NU.C)(), {
        clientEscMenuOptions: uU
      } = (0, cU.m)(["clientEscMenuOptions"]), {
        userContext: FU
      } = (0, qU.b)(), tU = FU.dailyDrop;
      return (0, WU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [iU.featureFlags.useSocialFeatures && (0, WU.jsx)(yU.d, {
          label: UU("notificationSettings:friendRequests"),
          options: vF.b.map((uU => ({
            value: uU,
            label: UU(rF[uU].label)
          }))),
          value: uU.friendRequestNotifications,
          onChange: UU => {
            cU.d.setClientEscMenuOptions({
              friendRequestNotifications: UU
            })
          },
          circleInfoText: (0, WU.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: vF.b.map((uU => (0, WU.jsxs)("div", {
              children: [(0, WU.jsx)("b", {
                children: UU(rF[uU].label)
              }), ": ", UU(rF[uU].info)]
            }, uU)))
          })
        }), null !== tU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(kF, {
            setting: "remindersOn",
            value: tU.remindersOn
          }), (0, WU.jsx)(kF, {
            setting: "hidden",
            value: tU.hidden
          })]
        }), (0, WU.jsx)(EF, {})]
      })
    }));
    var MF = FU(6016),
      XF = FU(221),
      RF = FU(359),
      fF = FU(837),
      lF = FU(4616),
      OF = FU(4611),
      TF = FU(36646),
      HF = FU(721),
      mF = FU(25),
      wF = FU(895),
      YF = FU(917),
      VF = FU(904);

    function DF() {
      const {
        t: UU
      } = (0, NU.C)(), {
        clientEscMenuOptions: uU
      } = (0, cU.m)(["clientEscMenuOptions"]), FU = (0, VF.m)(wF.s), aU = (0, tU.useRef)({
        landscape: !1,
        portrait: !1
      });
      aU.current.landscape ||= (0, YF.b)(), aU.current.portrait ||= (0, YF.f)();
      const gU = function(UU, uU, FU) {
        return UU ? uU ? ["portrait", "landscape"] : ["portrait"] : FU ? ["landscape", "portrait"] : ["landscape"]
      }(FU, aU.current.landscape, aU.current.portrait);
      return (0, WU.jsx)(WU.Fragment, {
        children: gU.map((FU => {
          const tU = function(UU) {
              return "portrait" === UU ? "cameraFOVPortrait" : "cameraFOV"
            }(FU),
            aU = "portrait" === FU || gU.length > 1,
            pU = UU("portrait" === FU ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, WU.jsx)(yU.g, {
            name: aU ? `${UU("settingsMenu:fieldOfView")} (${pU})` : UU("settingsMenu:fieldOfView"),
            min: wF.g,
            max: wF.d,
            step: 1,
            initValue: uU[tU],
            onChange: UU => {
              cU.d.setClientEscMenuOptions("cameraFOVPortrait" === tU ? {
                cameraFOVPortrait: UU
              } : {
                cameraFOV: UU
              })
            }
          }, FU)
        }))
      })
    }
    var Ut = FU(755),
      ut = FU(5843);
    const Ft = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function tt(UU) {
      return Ft.has(UU) ? sU.gameBridge.lookup("WG", null) : null
    }

    function gt(UU) {
      if (!(0, HF.Q)(cU.d.get("clientEscMenuOptions")[UU])) return cU.d.get("clientEscMenuOptions")[UU];
      const uU = tt(UU);
      return null !== uU ? uU[Ft.get(UU)] : JF.g.getItem(UU)
    }

    function pt(UU, uU) {
      if ("useTouchControls" === UU) return void(0, ut.c)(uU);
      UU in cU.d.get("clientEscMenuOptions") && cU.d.setClientEscMenuOptions({
        [UU]: uU
      });
      const FU = tt(UU);
      null !== FU && sU.gameBridge.send("setChunkAddDistance", {
        ...FU,
        [Ft.get(UU)]: uU
      }), JF.g.setItem(UU, uU)
    }
    var nt = FU(5949),
      Nt = FU(36652);

    function dt() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), {
        clientEscMenuOptions: FU
      } = (0, cU.m)(["clientEscMenuOptions"]), [aU, gU] = (0, tU.useState)(!1), [pU, nU] = (0, tU.useState)(!1), dU = () => {
        gU((0, Nt.A)()), nU((0, nt.g)("pixelScale"))
      };
      let AU;
      if ((0, tU.useEffect)((() => (dU(), (0, Nt.H)(dU))), []), (0, iF.d)("appManagerUpdated|clientEscMenuOptions", dU), Ut.H) {
        AU = FU.pixelSmoothing && (pU || aU) ? (0, WU.jsx)(At, {
          on: !pU
        }) : null
      }
      return (0, WU.jsx)(yU.g, {
        name: uU("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (UU = FU.pixelScale) && void 0 !== UU ? UU : 1,
        onChange: UU => {
          const uU = UU !== cU.d.get("clientEscMenuOptions").pixelScale || (0, Nt.y)();
          uU && (0, nt.i)("pixelScale"), cU.d.setClientEscMenuOptions({
            pixelScale: UU
          }), uU && (0, Nt.g)()
        },
        circleInfoText: uU("settingsMenu:pixelScaleInfo"),
        note: aU ? uU("settingsMenu:pixelScaleLowered") : void 0,
        format: UU => `${UU}x`,
        labelAction: AU
      })
    }

    function At(UU) {
      let {
        on: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)();
      return (0, WU.jsx)(AU.bb, {
        ariaLabel: FU("settingsMenu:pixelScaleAutoLabel"),
        active: uU,
        pressed: uU,
        onClick: () => {
          uU ? (0, nt.i)("pixelScale") : ((0, nt.e)("pixelScale"), cU.d.setClientEscMenuOptions({
            pixelScale: (0, iU.getDeviceDefaultPixelScale)()
          })), (0, Nt.g)()
        },
        children: FU("settingsMenu:pixelScaleAuto")
      })
    }
    var ot = FU(36669),
      Wt = FU(6014),
      Kt = FU(36677);

    function xt(UU) {
      let {
        hitFreeze: uU,
        hitFreezeFull: FU
      } = UU;
      return uU ? FU ? "full" : "light" : "off"
    }

    function Lt(UU) {
      var uU, aU, gU;
      let {
        minChunkAddDist: nU,
        getValue: dU,
        onChange: AU,
        setApplySettingsCallback: oU
      } = UU;
      const {
        t: KU
      } = (0, NU.C)(), {
        clientEscMenuOptions: xU
      } = (0, cU.m)(["clientEscMenuOptions", "showDistantNametags"]), LU = (0, tU.useRef)(dU("showFog")), eU = (0, tU.useRef)(xU.antiAliasing), bU = (0, tU.useRef)(xU.useWebGpu), [qU, vU] = (0, tU.useState)(null), [sU, GU] = (0, tU.useState)(!1), [PU, hU] = (0, tU.useState)((() => (0, OF.i)(iU.featureFlags.settings.canUseShaderPacks))), [EU] = (0, tU.useState)((() => cU.d.isWebGpuDefaultOff())), [JU] = (0, tU.useState)(RF.m), [SU] = (0, tU.useState)(fF.e), [ZU] = (0, tU.useState)((() => !0 === JF.g.getItem(mu.sc))), [jU] = (0, tU.useState)((() => cU.d.isWebGpuOnStored()));
      (0, tU.useEffect)((() => {
        let UU = !1;
        return (0, iU.hasUsableWebGpuAdapter)().then((async uU => {
          const FU = ZU || jU,
            tU = !uU && Ut.H && await (0, Kt.d)(FU);
          UU || (vU(uU || tU), GU(tU))
        })), (0, OF.p)(iU.featureFlags.settings.canUseShaderPacks) && (0, lF.g)().then((async uU => {
          const tU = null !== uU && await async function(UU) {
            const [{
              isShaderPackActive: uU
            }, {
              loadPageShaderPackCompiler: tU
            }] = await Promise.all([FU.e(162).then((() => FU(8323))), Promise.all([FU.e(99), FU.e(158)]).then((() => FU(8287)))]);
            return uU(UU, await tU())
          }(uU);
          UU || hU(tU)
        })), () => {
          UU = !0
        }
      }), [ZU, jU]);
      const QU = (!(PU && !ZU) || !sU) && qU,
        rU = function(UU, uU, FU, tU, aU, gU) {
          return gU ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, TF.c)(FU, tU) && !0 === uU ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== uU ? "settingsMenu:newWebGpu" : aU ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: UU && !1 !== uU,
            disabled: !0 !== uU
          }
        }(xU.useWebGpu, QU, PU, EU, JU, SU),
        IU = (xU.useWebGpu || (0, TF.c)(PU, EU)) && PU && !0 === QU,
        kU = (0, CU.i)("lightingOverride"),
        BU = !(0, HF.Q)(kU);
      let MU = "settingsMenu:enableLighting";
      BU && (MU = kU ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const XU = UU => {
          var uU, FU, tU;
          const aU = null !== (uU = UU.showFog) && void 0 !== uU ? uU : dU("showFog"),
            gU = null !== (FU = UU.antiAliasing) && void 0 !== FU ? FU : xU.antiAliasing,
            pU = null !== (tU = UU.useWebGpu) && void 0 !== tU ? tU : xU.useWebGpu,
            nU = !Ut.H && aU !== LU.current || gU !== eU.current || pU !== bU.current;
          oU(nU ? () => yU.k : null)
        },
        RU = (0, CU.i)("fogChunkDistanceOverride"),
        fU = (0, CU.i)("fogBlockDistanceOverride"),
        lU = !(0, HF.Q)(RU) || !(0, HF.Q)(fU),
        OU = lU ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [TU, HU] = (0, MF.e)(nU),
        [mU, wU] = (0, Wt.i)(nU),
        YU = KU("settingsMenu:chunkLoadDistanceDeviceLimit"),
        VU = mU < TU,
        DU = Math.min(null !== (uU = dU("chunkHorizAddDist")) && void 0 !== uU ? uU : nU[0], mU),
        Uu = !lU && function(UU, uU) {
          return !0 === UU.showFog && UU.fogChunkDistance > uU
        }(xU, DU);
      return (0, WU.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, WU.jsx)(yU.g, {
          name: KU("settingsMenu:horizontalChunkLoadDistance"),
          min: nU[0],
          max: TU,
          selectableMax: mU,
          cappedNote: YU,
          step: 1,
          initValue: DU,
          onChange: UU => {
            !0 === dU("showFog") && UU < dU("fogChunkDistance") && AU("fogChunkDistance", UU), AU("chunkHorizAddDist", UU), mF.h.ao("updatedChunkLoadDist")
          },
          circleInfoText: KU("settingsMenu:chunkLoadDistanceInfo")
        }), (0, WU.jsx)(yU.g, {
          name: KU("settingsMenu:verticalChunkLoadDistance"),
          min: nU[1],
          max: HU,
          selectableMax: wU,
          cappedNote: VU ? void 0 : YU,
          step: 1,
          initValue: Math.min(null !== (aU = dU("chunkVertAddDist")) && void 0 !== aU ? aU : nU[1], wU),
          onChange: UU => {
            AU("chunkVertAddDist", UU), mF.h.ao("updatedChunkLoadDist")
          },
          circleInfoText: KU("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, WU.jsx)(yU.c, {
          label: KU("settingsMenu:chunkFadeIn"),
          checked: xU.chunkFadeIn,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              chunkFadeIn: UU
            })
          },
          circleInfoText: KU("settingsMenu:chunkFadeInInfo")
        }), zU.devTools.supports("chunkBorders") && (0, WU.jsx)(yU.c, {
          label: KU("settingsMenu:showChunkBorders"),
          checked: xU.showChunkBorders,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              showChunkBorders: UU
            })
          },
          circleInfoText: KU("settingsMenu:showChunkBordersInfo")
        }), (0, WU.jsx)(yU.c, {
          label: KU(MU),
          checked: xU.enableLighting,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              enableLighting: UU
            })
          },
          disabled: BU
        }), (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WU.jsx)(yU.c, {
            label: KU(OU),
            checked: xU.showFog,
            onClick: UU => {
              XU({
                showFog: UU
              }), cU.d.setClientEscMenuOptions({
                showFog: UU
              })
            },
            disabled: lU,
            className: pU()({
              SettingBoxWarning: Uu
            })
          }), (0, WU.jsx)(yU.g, {
            name: KU("settingsMenu:fogChunkDistance"),
            min: nU[0],
            max: XF.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (gU = xU.fogChunkDistance) && void 0 !== gU ? gU : nU[0],
            onChange: UU => {
              cU.d.setClientEscMenuOptions({
                fogChunkDistance: UU
              }), mF.h.ao("fogChunkDistanceChanged", UU)
            },
            circleInfoText: KU("settingsMenu:fogChunkDistanceInfo"),
            disabled: lU || !1 === dU("showFog"),
            className: pU()({
              SettingBoxWarning: Uu
            })
          }), Uu && (0, WU.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: KU("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !Ut.H && (0, WU.jsx)(yU.c, {
          label: KU(IU ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !IU && xU.disableTexAtlas,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              disableTexAtlas: UU
            })
          },
          circleInfoText: KU("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: IU
        }), (0, WU.jsx)(DF, {}), (0, WU.jsx)(yU.c, {
          label: KU("settingsMenu:disableViewBobbing"),
          checked: xU.disableBobbing,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              disableBobbing: UU
            })
          },
          circleInfoText: KU("settingsMenu:disableViewBobbingInfo")
        }), Ut.H && (0, WU.jsx)(yU.d, {
          label: KU("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: KU("general:off")
          }, {
            value: "light",
            label: KU("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: KU("settingsMenu:hitFreezeFull")
          }],
          value: xt(xU),
          onChange: UU => {
            cU.d.setClientEscMenuOptions({
              hitFreeze: "off" !== UU,
              hitFreezeFull: "full" === UU
            })
          },
          circleInfoText: KU("settingsMenu:hitFreezeInfo")
        }), (0, WU.jsx)(yU.c, {
          label: KU("settingsMenu:antiAliasing"),
          checked: xU.antiAliasing,
          onClick: UU => {
            XU({
              antiAliasing: UU
            }), (0, nt.i)("antiAliasing"), cU.d.setClientEscMenuOptions({
              antiAliasing: UU
            })
          },
          circleInfoText: KU("settingsMenu:antiAliasingInfo")
        }), (0, WU.jsx)(dt, {}), (0, WU.jsx)(yU.c, {
          label: KU("settingsMenu:pixelSmoothing"),
          checked: xU.pixelSmoothing,
          onClick: UU => {
            cU.d.setClientEscMenuOptions({
              pixelSmoothing: UU
            })
          },
          circleInfoText: KU("settingsMenu:pixelSmoothingInfo")
        }), Ut.H && (0, WU.jsx)(yU.c, {
          label: KU("settingsMenu:distantNametags"),
          checked: (0, ot.e)(),
          onClick: UU => {
            cU.d.set({
              showDistantNametags: UU
            })
          },
          circleInfoText: KU("settingsMenu:distantNametagsInfo")
        }), (0, WU.jsx)(yU.c, {
          label: KU(rU.translationKey),
          checked: rU.checked,
          onClick: UU => {
            XU({
              useWebGpu: UU
            }), cU.d.setClientEscMenuOptions({
              useWebGpu: UU
            })
          },
          circleInfoText: KU("settingsMenu:newWebGpuInfo"),
          disabled: rU.disabled
        })]
      })
    }
    var et = FU(5940),
      bt = FU(10855),
      qt = FU(36680),
      Ct = FU(10864),
      vt = FU(10931),
      it = FU(36682);
    const st = {
        color: 16777215,
        name: "white"
      },
      Gt = {
        color: 0,
        name: "black"
      },
      Pt = [st, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, Gt],
      ht = [Gt, st];

    function Et(UU) {
      return `${UU} px`
    }

    function yt(UU) {
      return `${UU}%`
    }

    function ct(UU) {
      let {
        settings: uU,
        onChange: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)(), aU = (UU, tU) => {
        FU((0, it.m)(uU, UU, tU))
      }, gU = function(UU, FU) {
        let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Et;
        const {
          min: gU,
          max: pU,
          step: nU
        } = it.b[UU];
        return (0, WU.jsx)(yU.g, {
          name: FU,
          min: gU,
          max: pU,
          step: nU,
          initValue: uU[UU],
          format: tU,
          onChange: uU => {
            aU(UU, uU)
          }
        }, UU)
      }, pU = (UU, FU, gU) => (0, WU.jsx)(vt.e, {
        label: UU,
        value: (0, it.f)(uU[FU]),
        swatches: gU.map((UU => {
          let {
            color: uU,
            name: FU
          } = UU;
          return {
            colour: (0, it.f)(uU),
            label: tU(`crosshairSettings:color_${FU}`)
          }
        })),
        customLabel: tU("crosshairSettings:customColor"),
        onChange: UU => {
          const uU = (0, it.j)(UU);
          null !== uU && aU(FU, uU)
        }
      }), nU = ["lines", "dot", "circle"].filter((UU => uU[UU])), dU = (UU, FU, tU) => (0, WU.jsx)(yU.c, {
        label: FU,
        checked: uU[UU],
        disabled: 1 === nU.length && nU[0] === UU,
        circleInfoText: tU,
        onClick: uU => {
          aU(UU, uU)
        }
      }, UU), AU = "shapes" === uU.style;
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)(yU.d, {
          label: tU("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: tU("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: tU("crosshairSettings:styleShapes")
          }],
          value: uU.style,
          onChange: UU => {
            aU("style", UU)
          }
        }), pU(tU("crosshairSettings:color"), "color", Pt), gU("opacity", tU("crosshairSettings:opacity"), yt), !AU && gU("size", tU("crosshairSettings:size"), yt), AU && (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [dU("lines", tU("crosshairSettings:lines")), uU.lines && gU("lineLength", tU("crosshairSettings:lineLength")), uU.lines && gU("lineThickness", tU("crosshairSettings:lineThickness")), uU.lines && gU("gap", tU("crosshairSettings:gap")), uU.lines && dU("tStyle", tU("crosshairSettings:tStyle"))]
        }), AU && (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [dU("dot", tU("crosshairSettings:dot")), uU.dot && gU("dotSize", tU("crosshairSettings:dotSize"))]
        }), AU && (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [dU("circle", tU("crosshairSettings:circle")), uU.circle && gU("circleRadius", tU("crosshairSettings:circleRadius")), uU.circle && gU("circleThickness", tU("crosshairSettings:circleThickness"))]
        }), (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gU("outline", tU("crosshairSettings:outline"), (UU => UU > 0 ? Et(UU) : tU("crosshairSettings:off"))), uU.outline > 0 && pU(tU("crosshairSettings:outlineColor"), "outlineColor", ht)]
        }), dU("growOnClick", tU("crosshairSettings:growOnClick")), AU && dU("forGuns", tU("crosshairSettings:forGuns"), tU("crosshairSettings:forGunsInfo"))]
      })
    }
    var zt = FU(1530),
      Jt = FU(15051),
      St = FU(16210),
      Zt = FU(17652),
      jt = FU(18159);
    const Qt = ["sky", "grass", "stone", "sand", "snow", "night"],
      rt = "4rem";

    function It(UU) {
      return {
        backgroundImage: `url(${UU})`,
        backgroundSize: `${rt} ${rt}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function kt(UU) {
      return {
        ...(() => {
          switch (UU) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return It(Jt);
            case "stone":
              return It(St);
            case "sand":
              return It(Zt);
            case "snow":
              return It(jt);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Bt(UU) {
      return Object.freeze({
        ...it.d,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...UU
      })
    }
    const Mt = [{
        id: "default",
        settings: it.d
      }, {
        id: "cross",
        settings: Bt({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Bt({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: Bt({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Bt({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Bt({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Bt({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Bt({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Xt = ["growOnClick", "forGuns"];
    var Rt = FU(36691);

    function ft(UU) {
      let {
        label: uU,
        selected: FU,
        onClick: tU,
        className: aU,
        style: gU,
        children: nU
      } = UU;
      return (0, WU.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": FU,
        title: uU,
        "aria-label": uU,
        "data-pad-focusable": !0,
        className: pU()("CrosshairBackdropSwatch", aU, {
          Selected: FU
        }),
        style: gU,
        onClick: tU,
        children: nU
      })
    }

    function lt(UU) {
      let {
        backdrop: uU,
        onChange: FU,
        game: tU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)();
      return (0, WU.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": aU("crosshairSettings:background"),
        children: [tU && (0, WU.jsx)(ft, {
          label: aU("crosshairSettings:bg_game"),
          selected: tU.selected,
          onClick: tU.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, WU.jsx)(nU.c, {
            name: "cube"
          })
        }), Qt.map((UU => (0, WU.jsx)(ft, {
          label: aU(`crosshairSettings:bg_${UU}`),
          selected: !(null !== tU && void 0 !== tU && tU.selected) && UU === uU,
          style: kt(UU),
          onClick: () => {
            FU(UU)
          }
        }, UU)))]
      })
    }

    function Ot(UU) {
      let {
        settings: uU,
        touch: FU,
        backdrop: tU,
        onChange: aU
      } = UU;
      const {
        t: gU
      } = (0, NU.C)(), nU = function(UU) {
        var uU;
        return null !== (uU = Mt.find((uU => (0, it.k)(uU.settings, UU, Xt)))) && void 0 !== uU ? uU : null
      }(uU);
      return (0, WU.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": gU("crosshairSettings:presets"),
        children: Mt.map((UU => {
          const NU = (null === nU || void 0 === nU ? void 0 : nU.id) === UU.id;
          return (0, WU.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": NU,
            "data-pad-focusable": !0,
            className: pU()("CrosshairPreset", {
              Selected: NU
            }),
            onClick: () => {
              aU(function(UU, uU) {
                return {
                  ...uU.settings,
                  growOnClick: UU.growOnClick,
                  forGuns: UU.forGuns
                }
              }(uU, UU))
            },
            children: [(0, WU.jsx)("div", {
              className: "CrosshairPresetStage",
              style: kt(tU),
              children: (0, WU.jsx)(Rt.c, {
                settings: UU.settings,
                touch: FU,
                inPreview: !0
              })
            }), (0, WU.jsx)("div", {
              className: "CrosshairPresetName",
              children: gU(`crosshairSettings:preset_${UU.id}`)
            })]
          }, UU.id)
        }))
      })
    }
    var Tt = FU(2067);

    function Ht(UU, uU) {
      const [FU, aU] = (0, tU.useState)(!1), gU = () => {
        aU(!1)
      }, [pU, nU] = (0, tU.useState)(!1), NU = (0, tU.useRef)({
        growOnClick: UU.growOnClick,
        forGuns: UU.forGuns
      });
      (0, tU.useEffect)((() => {
        const uU = NU.current;
        NU.current = {
          growOnClick: UU.growOnClick,
          forGuns: UU.forGuns
        }, (UU.growOnClick && !uU.growOnClick || UU.forGuns && !uU.forGuns) && nU(!0)
      }), [UU.growOnClick, UU.forGuns]), (0, tU.useEffect)((() => {
        if (!pU) return;
        const UU = setTimeout((() => {
          nU(!1)
        }), 600);
        return () => {
          clearTimeout(UU)
        }
      }), [pU]);
      const dU = FU || pU;
      return {
        view: {
          pressed: dU,
          spread: dU && UU.forGuns && !UU.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: UU => {
            !UU.target.closest(uU) && (0, Tt.e)(UU.currentTarget, UU.pointerId) && aU(!0)
          },
          onPointerUp: gU,
          onPointerCancel: gU,
          onLostPointerCapture: gU
        }
      }
    }

    function mt(UU) {
      let {
        settings: uU,
        touch: FU,
        backdrop: tU,
        className: aU,
        children: gU,
        label: nU
      } = UU;
      const NU = Ht(uU, ".CrosshairStageControls");
      return (0, WU.jsxs)("div", {
        className: pU()("CrosshairStage", aU),
        style: kt(tU),
        ...NU.handlers,
        children: [(0, WU.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": nU,
          children: (0, WU.jsx)(Rt.c, {
            settings: uU,
            touch: FU,
            inPreview: !0,
            ...NU.view
          })
        }), gU]
      })
    }
    const wt = "crosshairFullScreen";

    function Yt(UU) {
      let {
        settings: uU,
        touch: FU,
        backdrop: gU,
        onBackdrop: dU,
        inGame: oU,
        onChange: KU,
        onClose: xU
      } = UU;
      const {
        t: LU
      } = (0, NU.C)(), eU = (0, tU.useRef)(null);
      (0, zt.v)("popup", eU, xU),
      function(UU) {
        const uU = (0, tU.useRef)(UU);
        uU.current = UU, (0, tU.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [wt]: !0
          }, "");
          let UU = !1;
          const FU = () => {
            UU = !0, uU.current()
          };
          return window.addEventListener("popstate", FU), () => {
            var uU;
            window.removeEventListener("popstate", FU), !UU && null !== (uU = window.history.state) && void 0 !== uU && uU[wt] && window.history.back()
          }
        }), [])
      }(xU);
      const bU = (0, tU.useRef)(xU);
      bU.current = xU, (0, tU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), bU.current())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), []);
      const qU = Ht(uU, ".CrosshairFullScreenPanel"),
        [CU, vU] = (0, tU.useState)(!0),
        iU = CU && oU;
      (0, tU.useEffect)((() => {
        if (iU) return cU.d.set({
          crosshairGameView: !0
        }), () => {
          cU.d.set({
            crosshairGameView: !1
          })
        }
      }), [iU]);
      const [sU, GU] = (0, tU.useState)(!0);
      return (0, aU.createPortal)((0, WU.jsxs)("div", {
        ref: eU,
        className: "CrosshairFullScreen",
        style: iU ? void 0 : kt(gU),
        ...qU.handlers,
        children: [(0, WU.jsx)(Rt.c, {
          settings: uU,
          touch: FU,
          inEditor: !0,
          ...qU.view
        }), (0, WU.jsxs)("div", {
          className: pU()("CrosshairFullScreenPanel", {
            Collapsed: !sU
          }),
          children: [(0, WU.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, WU.jsx)(lt, {
              backdrop: gU,
              onChange: UU => {
                vU(!1), dU(UU)
              },
              game: oU ? {
                selected: iU,
                onSelect: () => {
                  vU(!0)
                }
              } : void 0
            }), (0, WU.jsx)(AU.bb, {
              className: "CrosshairPanelToggle",
              ariaLabel: LU(sU ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                GU(!sU)
              },
              children: (0, WU.jsx)(nU.c, {
                name: sU ? "caret-up" : "pen"
              })
            }), (0, WU.jsx)(AU.f, {
              className: "CrosshairFullScreenDone",
              onClick: xU,
              padDefaultFocus: !0,
              children: LU("crosshairSettings:done")
            })]
          }), sU && (0, WU.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, WU.jsx)(Ot, {
              settings: uU,
              touch: FU,
              backdrop: gU,
              onChange: KU
            }), (0, WU.jsx)(ct, {
              settings: uU,
              onChange: KU
            })]
          })]
        })]
      }), document.body)
    }
    var Vt = FU(4308),
      Dt = FU(36700);

    function Ua(UU) {
      let {
        settings: uU,
        onChange: FU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)(), gU = (0, Dt.h)(uU), [dU, oU] = (0, Vt.h)(), [KU, xU] = (0, tU.useState)(!1), LU = (0, tU.useRef)(null), [eU, bU] = (0, Vt.h)(), [qU, CU] = (0, tU.useState)(!1);
      return (0, WU.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, WU.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, WU.jsxs)(AU.bb, {
            className: pU()("CrosshairCopy", {
              ActiveSecondaryButton: dU
            }),
            onClick: () => {
              (0, Vt.e)(gU, {
                useShareSheet: !1,
                onOutcome: UU => {
                  xU("failed" === UU), "copied" === UU && oU()
                }
              })
            },
            children: [(0, WU.jsx)(nU.c, {
              name: dU ? "check" : "copy"
            }), " ", aU(dU ? "general:copied" : "crosshairSettings:copy")]
          }), (0, WU.jsx)(hU.c, {
            className: "CrosshairPaste",
            domRef: LU,
            ariaLabel: aU("crosshairSettings:paste"),
            placeholderText: aU("crosshairSettings:paste"),
            onValueChange: UU => {
              const uU = (0, Dt.e)(UU);
              CU(!uU && UU.trim().length >= Dt.b), uU && (FU(uU), LU.current.value = "", bU())
            }
          })]
        }), KU && (0, WU.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: gU,
          "aria-label": aU("crosshairSettings:copy"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, WU.jsxs)("div", {
          "aria-live": "polite",
          children: [qU && (0, WU.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: aU("crosshairSettings:pasteInvalid")
          }), eU && !qU && (0, WU.jsx)("div", {
            className: "CrosshairShareNote",
            children: aU("crosshairSettings:applied")
          })]
        })]
      })
    }
    var ua = FU(36706);
    let Fa = "sky";

    function ta(UU) {
      let {
        showing: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        isTouchScreen: aU,
        gameState: gU,
        clientEscMenuOptions: pU
      } = (0, cU.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), dU = (0, ua.h)(), [oU, KU] = (0, tU.useState)(Fa), xU = UU => {
        Fa = UU, KU(UU)
      }, [LU, eU] = (0, tU.useState)(!1);
      return (0, tU.useEffect)((() => {
        uU || eU(!1)
      }), [uU]), (0, WU.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, WU.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, WU.jsx)(mt, {
            className: "CrosshairPreviewStage",
            settings: dU,
            touch: aU,
            backdrop: oU,
            label: FU("crosshairSettings:preview"),
            children: (0, WU.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, WU.jsx)(lt, {
                backdrop: oU,
                onChange: xU
              }), (0, WU.jsxs)(AU.bb, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  eU(!0)
                },
                children: [(0, WU.jsx)(nU.c, {
                  name: "expand"
                }), " ", FU("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, WU.jsx)("div", {
          className: "SettingBox",
          children: (0, WU.jsx)(Ot, {
            settings: dU,
            touch: aU,
            backdrop: oU,
            onChange: ua.d
          })
        }), (0, WU.jsx)(Ua, {
          settings: dU,
          onChange: ua.d
        }), aU && (0, WU.jsx)(Ct.e, {
          note: (0, qt.f)(aU, pU.touchActionButtons) ? FU("crosshairSettings:touchNote") : void 0
        }), (0, WU.jsx)(ct, {
          settings: dU,
          onChange: ua.d
        }), LU && (0, WU.jsx)(Yt, {
          settings: dU,
          touch: aU,
          backdrop: oU,
          onBackdrop: xU,
          inGame: "inGame" === gU,
          onChange: ua.d,
          onClose: () => {
            eU(!1)
          }
        })]
      })
    }
    var aa = FU(10859),
      ga = FU(1736),
      pa = FU(6615),
      na = FU(36710),
      Na = FU(5677),
      da = FU(2365),
      Aa = FU(36719),
      oa = FU(10960),
      Wa = FU(876);
    const Ka = (0, tU.memo)((function() {
      const {
        clientEscMenuOptions: UU
      } = (0, cU.m)(["clientEscMenuOptions"]), {
        recording: uU,
        clipping: FU,
        hasClipBuffer: aU
      } = (0, KF.h)("replayRecorder"), gU = (0, KF.g)("connectedGame", (UU => UU.replay)), nU = (0, Na.h)(), NU = !1 === (0, CU.i)("canRecordReplays"), dU = !(0, Aa.k)();
      (0, tU.useEffect)((() => {
        sU.gameBridge.send("setRecorderPrefs", {
          clipping: UU.enableClipping,
          clipSeconds: UU.clipDurationSeconds
        })
      }), [UU.enableClipping, UU.clipDurationSeconds]);
      const oU = nU || gU,
        KU = !oU && !NU && !dU,
        xU = uU || KU,
        LU = KU,
        eU = LU && FU && !uU;

      function bU() {
        xU && sU.gameBridge.send("toggleRecording", null)
      }
      return (0, WU.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, WU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, WU.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: uU ? (0, WU.jsxs)(WU.Fragment, {
              children: [(0, WU.jsxs)(AU.W, {
                className: "ReplayViewerCategoryButton",
                onClick: bU,
                disabled: !xU,
                children: [(0, WU.jsx)("span", {
                  children: "Stop Recording"
                }), (0, WU.jsx)(da.d, {
                  noaAction: "recordGame"
                })]
              }), (0, WU.jsx)(na.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, WU.jsxs)(AU.f, {
              className: "ReplayViewerCategoryButton",
              onClick: bU,
              disabled: !xU,
              children: [(0, WU.jsx)("span", {
                children: "Start Recording"
              }), (0, WU.jsx)(da.d, {
                noaAction: "recordGame"
              })]
            })
          }), dU && (0, WU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: oa.b.appCantSave.text
          }), NU && !dU && (0, WU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), oU && !uU && !dU && (0, WU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, WU.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WU.jsx)(yU.c, {
            label: "Enable clipping",
            checked: UU.enableClipping,
            disabled: !LU,
            onClick: function(UU) {
              LU && cU.d.setClientEscMenuOptions({
                enableClipping: UU
              })
            },
            className: pU()({
              SettingBoxDisabled: !LU
            })
          }), (0, WU.jsx)(yU.g, {
            name: "Clip duration (seconds)",
            min: Wa.j,
            max: Wa.i,
            step: Wa.c,
            initValue: UU.clipDurationSeconds,
            onChange: function(UU) {
              cU.d.setClientEscMenuOptions({
                clipDurationSeconds: UU
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !LU || !UU.enableClipping
          })]
        }), (0, WU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, WU.jsxs)(AU.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              eU && sU.gameBridge.send("saveClip", null)
            },
            disabled: !eU,
            children: [(0, WU.jsx)("span", {
              children: "Record clip"
            }), (0, WU.jsx)(da.d, {
              noaAction: "recordClip"
            })]
          }), UU.enableClipping && !aU && LU && !uU && (0, WU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), uU && (0, WU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, WU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, WU.jsxs)(AU.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Na.f)(!0), cU.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: nU,
            children: [(0, WU.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, WU.jsx)(da.d, {
              noaAction: "replayViewerOpen"
            })]
          }), nU && (0, WU.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, WU.jsxs)("div", {
          className: "SettingBox",
          children: [(0, WU.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, WU.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));
    var xa = FU(2358);
    const La = {
      account: {
        icon: "fa-solid fa-user",
        displayName: "homePage:account"
      },
      general: {
        icon: "fa-solid fa-gear",
        displayName: "settingsMenu:general"
      },
      audio: {
        icon: "fa-solid fa-volume",
        displayName: "settingsMenu:audio"
      },
      notifications: {
        icon: "fa-solid fa-bell",
        displayName: "notificationSettings:notifications"
      },
      graphics: {
        icon: "fa-solid fa-cube",
        displayName: "settingsMenu:graphics"
      },
      controls: {
        icon: () => (0, WU.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, WU.jsx)("path", {
            fill: "currentColor",
            d: "M256 20H384A36 36 0 0 1 420 56V208A36 36 0 0 1 384 244H256A36 36 0 0 1 220 208V56A36 36 0 0 1 256 20ZM262 166L378 166L320 90ZM36 268H164A36 36 0 0 1 200 304V456A36 36 0 0 1 164 492H36A36 36 0 0 1 0 456V304A36 36 0 0 1 36 268ZM134 438L134 322L58 380ZM256 268H384A36 36 0 0 1 420 304V456A36 36 0 0 1 384 492H256A36 36 0 0 1 220 456V304A36 36 0 0 1 256 268ZM378 346L262 346L320 422ZM476 268H604A36 36 0 0 1 640 304V456A36 36 0 0 1 604 492H476A36 36 0 0 1 440 456V304A36 36 0 0 1 476 268ZM506 322L506 438L582 380Z"
          })
        }),
        displayName: "settingsMenu:controls"
      },
      crosshair: {
        icon: "fa-solid fa-crosshairs",
        displayName: "crosshairSettings:tab"
      },
      controller: {
        icon: "fa-solid fa-gamepad",
        displayName: "gamepadSettings:tab"
      },
      texturePack: {
        icon: "fa-solid fa-folder-image",
        displayName: "settingsMenu:texturePack"
      },
      Zx: {
        icon: "fa-solid fa-sparkle",
        displayName: "settingsMenu:shaderPack"
      },
      updateLog: {
        icon: "fa-solid fa-clock-rotate-left",
        displayName: "homePage:updateLog"
      },
      information: {
        icon: "fa-solid fa-circle-info",
        displayName: "homePage:info"
      },
      alternativeDomains: {
        icon: "fa-solid fa-globe",
        displayName: "settingsMenu:unblockedDomains"
      },
      replayViewer: {
        icon: "fa-solid fa-video",
        displayName: "Replay Mode"
      },
      developerTools: {
        icon: "fa-solid fa-terminal",
        displayName: "Developer Tools"
      }
    };

    function ea() {
      return Promise.all([FU.e(99), FU.e(158), FU.e(156), FU.e(152)]).then((() => FU(44838))).then((UU => ({
        default: UU.ShaderPackCategory
      })), (UU => (console.error("Failed to load the shader pack settings", UU), {
        default: ba
      })))
    }

    function ba() {
      const {
        t: UU
      } = (0, NU.C)();
      return (0, WU.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: UU("shaderPack:tabLoadFailed")
      })
    }
    var qa = FU(1727),
      Ca = FU(209);
    const va = /party\s*voice/i;
    let ia = !1;

    function sa(UU) {
      return Object.keys(UU).some((UU => UU.startsWith("__reactFiber$")))
    }
    const Ga = ".MenuSideBarBody, .MenuSideBarSection";

    function Pa(UU) {
      var uU;
      return (null !== (uU = UU.textContent) && void 0 !== uU ? uU : "").replace(/\s+/g, " ").trim()
    }

    function ha(UU) {
      for (const uU of function(UU) {
          const uU = new Set;
          for (const FU of UU.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) uU.add(FU);
          for (const FU of [UU, ...UU.querySelectorAll(Ga)])
            for (const UU of FU.children) uU.add(UU);
          return [...uU]
        }(UU))
        if (!sa(uU) || !uU.matches(Ga) && va.test(Pa(uU))) return uU;
      return null
    }

    function Ea(UU) {
      return UU.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const ya = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function ca(UU) {
      const uU = document.createTreeWalker(UU, NodeFilter.SHOW_TEXT, {
        acceptNode: UU => {
          var uU, FU;
          return ya.has(null !== (uU = null === (FU = UU.parentElement) || void 0 === FU ? void 0 : FU.tagName.toUpperCase()) && void 0 !== uU ? uU : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let gU = uU.nextNode(); null !== gU; gU = uU.nextNode()) {
        var FU;
        const UU = (null !== (FU = gU.textContent) && void 0 !== FU ? FU : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== UU) {
          var tU, aU;
          return (null !== (tU = null === (aU = UU.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === aU ? void 0 : aU[0]) && void 0 !== tU ? tU : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function za(UU, uU) {
      const FU = Ea(uU).slice(0, 40) || "blank";
      return `${(Ea(UU.toLowerCase())||"none").slice(0,Math.max(23,Ca.Y-1-FU.length))}:${FU}`.slice(0, Ca.Y)
    }

    function Ja(UU, uU) {
      const FU = 10 ** uU;
      return Math.round(UU * FU) / FU
    }

    function Sa(UU, uU) {
      return `${Ja(UU,1)}x${Ja(uU,1)}`
    }

    function Za(UU, uU, FU, tU) {
      return `${Sa(UU,uU)}+${Ja(FU,1)}+${Ja(tU,1)}`
    }

    function ja() {
      var UU, uU;
      const FU = [`inner ${Sa(window.innerWidth,window.innerHeight)}`, `screen ${Sa(window.screen.width,window.screen.height)}`],
        tU = window.visualViewport;
      tU && FU.push(`visual ${Za(tU.width,tU.height,tU.offsetLeft,tU.offsetTop)}@${Ja(tU.scale,2)}`), FU.push(`dpr ${Ja(window.devicePixelRatio,2)}`, "fullscreen " + ((0, WF.l)() ? "yes" : "no"));
      const aU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.type;
      aU && FU.push(`orientation ${aU}`);
      const gU = null !== (uU = document.getElementById("wasm-game-canvas")) && void 0 !== uU ? uU : document.getElementById("noa-canvas");
      if (gU) {
        const UU = gU.getBoundingClientRect(),
          uU = "hidden" === getComputedStyle(gU).visibility ? " hidden" : "";
        FU.push(`canvas ${Za(UU.width,UU.height,UU.left,UU.top)}${uU}`)
      } else FU.push("canvas none");
      return FU.join(" ")
    }
    let Qa = null;
    const ra = ["bug", "feedback"],
      Ia = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ka = ["idea", "balance", "like", "dislike", "other"],
      Ba = {
        bug: Ia,
        feedback: ka
      },
      Ma = ["minor", "moderate", "urgent"],
      Xa = ["image/png", "image/jpeg", "image/webp"],
      Ra = [...Xa, "video/mp4", "video/webm"];
    const fa = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      la = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Oa = FU(36722),
      Ta = FU(1448);
    const Ha = 1024 * Number.parseInt("32KB", 10),
      ma = ["recentErrors", "deviceLines"];

    function wa(UU) {
      var uU;
      return (new TextEncoder).encode(null !== (uU = JSON.stringify(UU)) && void 0 !== uU ? uU : "").length
    }

    function Ya(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var UU, uU;
          const FU = null !== (UU = null === (uU = jU.userContextManager.peekCurrentUserContext()) || void 0 === uU ? void 0 : uU.getMetricsCookies()) && void 0 !== UU ? UU : null;
          return Ha - (null === FU ? 4096 : wa(FU) + 512)
        }(),
        FU = UU;
      for (const tU of ma) {
        if (wa(FU) <= uU) break;
        const UU = {
          ...FU.context
        };
        delete UU[tU], FU = {
          ...FU,
          context: UU
        }
      }
      return FU
    }
    var Va = FU(726),
      Da = FU(1471),
      Ug = FU(1836),
      ug = FU(2085),
      Fg = FU(4853),
      tg = FU(1646),
      ag = FU(776);
    async function gg(UU, uU) {
      let FU;
      const tU = new Promise((UU => {
        FU = setTimeout((() => {
          UU(!1)
        }), uU)
      }));
      try {
        return await Promise.race([UU.then((() => !0)), tU])
      } finally {
        clearTimeout(FU)
      }
    }
    var pg = FU(763),
      ng = FU(1648),
      Ng = FU(2218);
    async function dg(UU) {
      const uU = fa,
        tU = (0, ag.g)(),
        aU = {
          build: "" === tU ? String(Va.c) : `${Va.c}+${tU}`,
          client: Ut.x.client,
          site: ZU.siteUsed,
          userAgent: navigator.userAgent.slice(0, uU.userAgentLength),
          language: Gu.h.get().getCurrentLanguageCode()
        },
        gU = (0, pg.peekVisitSessionId)();
      null !== gU && (aU.visitSessionId = gU);
      const pU = (0, Ug.b)().route.slice(0, uU.routeLength);
      "" !== pU && (aU.route = pU), aU.viewport = function() {
        var UU;
        return null !== (UU = Qa) && void 0 !== UU ? UU : ja()
      }().slice(0, uU.stringLength);
      const nU = (0, Fg.f)();
      null !== nU && (aU.replayRecordingId = nU);
      const NU = ug.appBridge.appHello;
      if (NU) {
        aU.app = {
          platform: NU.platform
        };
        const UU = [NU.appVersion, "" === NU.build ? "" : `(${NU.build})`].filter(Boolean).join(" ");
        "" !== UU && (aU.app.version = UU.slice(0, uU.stringLength))
      }
      const dU = (0, ng.i)();
      null !== dU.renderBackend && (aU.renderBackend = dU.renderBackend.slice(0, uU.stringLength));
      const AU = (0, tg.c)();
      if (null !== AU.gameNameWithVariation) {
        aU.game = AU.gameNameWithVariation, null !== AU.lobbyName && (aU.lobby = (0, Da.I)(AU.lobbyName) ? String(AU.lobbyName) : "private");
        const UU = function(UU) {
          if (null !== UU) try {
            return new URL(UU).host || void 0
          } catch {
            return
          }
        }(AU.websocketUrl);
        void 0 !== UU && (aU.serverId = UU.slice(0, uU.stringLength)), null !== dU.fps && (aU.fps = Math.round(10 * dU.fps) / 10), null !== dU.pingMs && (aU.pingMs = Math.round(dU.pingMs))
      } else void 0 !== UU && "" !== UU && (aU.game = UU.slice(0, uU.stringLength));
      const oU = function() {
        const UU = fa.recentErrorFieldLength;
        return (0, Ng.l)().slice(-fa.recentErrors).map((uU => {
          let {
            atMs: FU,
            kind: tU,
            code: aU,
            message: gU,
            fingerprint: pU
          } = uU;
          const nU = {
            atMs: Math.round(FU),
            kind: tU.slice(0, UU),
            code: aU.slice(0, UU),
            message: gU
          };
          return null !== pU && (nU.fingerprint = pU), nU
        }))
      }();
      oU.length > 0 && (aU.recentErrors = oU);
      const WU = await async function() {
        let UU;
        return await gg((async () => {
          const uU = await FU.e(38).then((() => FU(36495)));
          await gg(uU.clientHintsRead, 300), UU = uU.debugDeviceLines().slice(0, fa.deviceLines).map((UU => UU.slice(0, fa.deviceLineLength)))
        })().catch((UU => {
          console.warn("The player report's device lines didn't load", UU)
        })), 1500), UU
      }();
      return void 0 !== WU && (aU.deviceLines = WU), aU
    }
    var Ag = FU(341),
      og = FU(1614);
    let Wg = null,
      Kg = !1,
      xg = null,
      Lg = 0;
    const eg = new Set;

    function bg() {
      return !0 === Wg && !Kg
    }

    function qg() {
      for (const uU of [...eg]) try {
        uU()
      } catch (UU) {
        console.warn("A player report listener threw", UU)
      }
    }

    function Cg() {
      return null !== xg || null !== Wg || performance.now() < Lg || (xg = (0, og.g)(Ag.q).catch((UU => (console.warn("The player reports flag couldn't be read", UU), null))).then((UU => {
        if (xg = null, null === UU) return void(Lg = performance.now() + 6e4);
        const uU = bg();
        Wg = UU, bg() !== uU && qg()
      }))), bg()
    }

    function vg(UU) {
      const {
        maxAttachments: uU,
        contentTypes: FU
      } = function(UU) {
        return UU ? {
          maxAttachments: 2,
          contentTypes: Xa
        } : {
          maxAttachments: 5,
          contentTypes: Ra
        }
      }(UU);
      return {
        maxFiles: uU,
        contentTypes: FU,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function ig() {
      return vg(function() {
        var UU;
        const uU = null === (UU = jU.userContextManager.peekCurrentUserContext()) || void 0 === UU ? void 0 : UU.signedInAccountId();
        return void 0 === uU || null === uU
      }())
    }
    async function sg(UU, uU) {
      const FU = new Set,
        tU = new Set;
      return await Promise.all(UU.map((async UU => {
        const aU = uU[UU.index];
        void 0 === aU || tU.has(UU.index) || (tU.add(UU.index), await async function(UU, uU) {
          try {
            const FU = await fetch(UU.uploadUrl, {
                method: "PUT",
                headers: UU.headers,
                body: uU,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Ta.t)(Oa.r + (0, Oa.s)(uU.size))
              }),
              tU = FU.ok || 412 === FU.status;
            return tU || console.warn(`A player report attachment's upload was answered ${FU.status}`), tU
          } catch (FU) {
            return console.warn("A player report attachment didn't upload", FU instanceof Error ? FU.name : ""), !1
          }
        }(UU, aU) && FU.add(UU.index))
      }))), uU.flatMap(((UU, uU) => FU.has(uU) ? [] : [uU]))
    }

    function Gg(UU) {
      if (!(UU instanceof VU.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === UU.httpCode) {
        const uU = UU.responseBody,
          FU = function(UU) {
            return "string" === typeof UU && la.includes(UU)
          }(null === uU || void 0 === uU ? void 0 : uU.reason) ? uU.reason : "invalid";
        return "disabled" === FU ? (function() {
          const UU = bg();
          Kg = !0, UU && qg()
        }(), {
          ok: !1,
          reason: FU
        }) : "rateLimited" === FU ? {
          ok: !1,
          reason: FU
        } : {
          ok: !1,
          reason: "refused",
          refusal: FU
        }
      }
      return 429 === UU.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === UU.httpCode || 400 === UU.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Pg(UU) {
      return (0, jU.postJsonWithMetricsCookiesAndJsonResponse)(`${Tu.clientSideServerUrls.indexUrl}/index/player-report/submit`, UU, {
        retries: 0
      })
    }
    async function hg(UU) {
      try {
        if (!1 === Wg || Kg) return {
          ok: !1,
          reason: "disabled"
        };
        const FU = {
            ...UU,
            text: UU.text.trim(),
            files: [...UU.files]
          },
          tU = function(UU, uU) {
            let {
              kind: FU,
              category: tU,
              severity: aU,
              text: gU,
              files: pU
            } = UU;
            if (!(FU in Ba)) return "invalid";
            if (!Ba[FU].includes(tU)) return "badCategory";
            if ("bug" === FU && (void 0 === aU || !Ma.includes(aU))) return "badSeverity";
            if (gU.length < uU.minTextLength) return "textTooShort";
            if (gU.length > uU.maxTextLength) return "textTooLong";
            if (pU.length > uU.maxFiles) return "tooManyAttachments";
            for (const nU of pU) {
              if (!uU.contentTypes.includes(nU.type)) return "attachmentTypeNotAllowed";
              if (nU.size < 1) return "invalid";
              if (nU.size > uU.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(FU, ig());
        if (null !== tU) return {
          ok: !1,
          reason: "refused",
          refusal: tU
        };
        const aU = FU.files.map((UU => ({
            contentType: UU.type,
            byteLength: UU.size
          }))),
          gU = await dg(FU.game).catch((UU => (console.warn("A player report's context couldn't be read", UU), {}))),
          pU = {
            kind: FU.kind,
            category: FU.category,
            text: FU.text,
            attachments: aU,
            context: gU
          };
        let nU;
        "bug" === FU.kind && (pU.severity = FU.severity);
        try {
          nU = await async function(UU) {
            const uU = Ya(UU);
            try {
              return await Pg(uU)
            } catch (FU) {
              const tU = Ya(UU, 0);
              if (!(FU instanceof VU.c) || 413 !== FU.httpCode || JSON.stringify(tU) === JSON.stringify(uU)) throw FU;
              return await Pg(tU)
            }
          }(pU)
        } catch (uU) {
          return Gg(uU)
        }
        const NU = !0 === nU.attachmentsRefused,
          dU = NU ? [] : await sg(Array.isArray(nU.uploads) ? nU.uploads : [], FU.files);
        return {
          ok: !0,
          reportId: String(nU.reportId),
          attachmentsFailed: dU.length,
          attachmentsRefused: NU
        }
      } catch (FU) {
        return console.warn("A player report couldn't be sent", FU instanceof Error ? FU.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var Eg = FU(1670),
      yg = FU(4961);
    const cg = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let zg = cg,
      Jg = null,
      Sg = 0;

    function Zg() {
      var UU;
      const uU = jU.userContextManager.peekCurrentUserContextOwner();
      return null === uU ? null : null !== (UU = uU.signedInAccountId()) && void 0 !== UU ? UU : "guest"
    }

    function jg(UU, uU) {
      return UU.kind === uU.kind && UU.categories.bug === uU.categories.bug && UU.categories.feedback === uU.categories.feedback && UU.severity === uU.severity && UU.text === uU.text && UU.game === uU.game
    }

    function Qg() {
      const UU = Zg();
      return null !== UU && null !== Jg && UU !== Jg && Ig(), {
        opened: zg,
        owner: null !== UU && void 0 !== UU ? UU : Jg,
        confirmedSends: Sg
      }
    }

    function rg(UU, uU) {
      zg = function(UU) {
        let {
          categories: uU,
          text: FU,
          game: tU
        } = UU;
        return null === uU.bug && null === uU.feedback && "" === FU && "" === tU
      }(UU) ? cg : UU, Jg = null !== uU && void 0 !== uU ? uU : Zg()
    }

    function Ig() {
      zg = cg, Jg = null
    }
    const kg = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Bg = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      Mg = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Xg = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      Rg = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      fg = 1048576;

    function lg(UU) {
      return UU.contentTypes.some((UU => UU.startsWith("video/")))
    }

    function Og(UU) {
      return {
        min: String(UU.minTextLength),
        max: String(UU.maxFiles),
        size: String(Math.floor(UU.maxFileBytes / fg))
      }
    }
    const Tg = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Hg(UU, uU) {
      return "attachmentTypeNotAllowed" !== UU || lg(uU) ? Tg[UU] : "feedback:fileTypeImages"
    }
    var mg = FU(5112);
    const wg = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Yg(UU) {
      var uU;
      const FU = null === (uU = /\.([a-z0-9]+)$/i.exec(UU.name)) || void 0 === uU ? void 0 : uU[1].toLowerCase(),
        tU = "" === UU.type && void 0 !== FU ? wg[FU] : void 0;
      return void 0 === tU ? UU : new File([UU], UU.name, {
        type: tU,
        lastModified: UU.lastModified
      })
    }

    function Vg(UU, uU) {
      return UU.contentTypes.some((UU => UU === uU))
    }

    function Dg(UU) {
      let {
        files: uU,
        onChange: FU,
        limits: aU,
        disabled: gU
      } = UU;
      const {
        t: pU
      } = (0, NU.C)(), dU = (0, tU.useRef)(null), [oU, KU] = (0, tU.useState)(null), xU = Og(aU);
      return (0, WU.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, WU.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, WU.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [lg(aU) && pU("feedback:attachHintClips", xU), !lg(aU) && pU("feedback:attachHintImages", xU)]
          }), (0, WU.jsx)("input", {
            ref: dU,
            type: "file",
            accept: aU.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: UU => {
              var tU;
              const gU = Array.from(null !== (tU = UU.target.files) && void 0 !== tU ? tU : []);
              UU.target.value = "";
              const pU = function(UU, uU, FU) {
                const tU = [...UU];
                let aU = null;
                for (const gU of uU.map(Yg)) {
                  let UU = null;
                  Vg(FU, gU.type) ? 0 === gU.size ? UU = "invalid" : gU.size > FU.maxFileBytes ? UU = "attachmentTooLarge" : tU.length >= FU.maxFiles && (UU = "tooManyAttachments") : UU = "attachmentTypeNotAllowed", null === UU ? tU.push(gU) : aU ??= UU
                }
                return {
                  files: tU,
                  refusal: aU
                }
              }(uU, gU, aU);
              KU(pU.refusal), FU(pU.files)
            }
          }), (0, WU.jsx)(AU.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: gU || uU.length >= aU.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, mg.d)(dU.current)
            },
            children: pU("feedback:attach")
          })]
        }), uU.length > 0 && (0, WU.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: uU.map(((UU, tU) => {
            return (0, WU.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, WU.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: UU.name
              }), (0, WU.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (aU = UU.size, aU >= fg ? `${(aU/fg).toFixed(1)} MB` : `${Math.max(1,Math.round(aU/1024))} KB`)
              }), (0, WU.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": pU("feedback:removeFile", {
                  name: UU.name
                }),
                onClick: () => {
                  KU(null), FU(uU.filter(((UU, uU) => uU !== tU)))
                },
                children: (0, WU.jsx)(nU.c, {
                  name: "xmark"
                })
              })]
            }, `${tU}:${UU.name}`);
            var aU
          }))
        }), null !== oU && (0, WU.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: pU(Hg(oU, aU), xU)
        })]
      })
    }

    function Up(UU, uU) {
      return UU.attachmentsRefused && uU > 0 ? "feedback:sentWithoutAttachments" : UU.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Fp(UU) {
      let {
        close: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        gameState: aU
      } = (0, cU.m)(["gameState"]), gU = ig(), [pU] = (0, tU.useState)(Qg), {
        opened: nU
      } = pU, [dU, AU] = (0, tU.useState)(nU.kind), [oU, KU] = (0, tU.useState)(nU.categories), [xU, LU] = (0, tU.useState)(nU.severity), [eU, bU] = (0, tU.useState)(nU.text), [qU, CU] = (0, tU.useState)(nU.game), [vU, sU] = (0, tU.useState)([]), [GU, PU] = (0, tU.useState)(!1), [EU, yU] = (0, tU.useState)(null), zU = (0, tU.useRef)(!0), JU = (0, tU.useRef)(!1), SU = (0, tU.useRef)(nU);
      SU.current = {
        kind: dU,
        categories: oU,
        severity: xU,
        text: eU,
        game: qU
      }, (0, tU.useEffect)((() => () => {
        zU.current = !1, JU.current || function(UU, uU) {
          uU.confirmedSends !== Sg && jg(UU, uU.opened) || rg(UU, uU.owner)
        }(SU.current, pU)
      }), [pU]);
      const ZU = "bug" === dU,
        jU = oU[dU],
        QU = eU.trim(),
        rU = QU.length >= gU.minTextLength,
        IU = null !== jU && rU && !GU,
        kU = "inGame" !== aU,
        BU = !(0, iU.isMobileApp)(),
        MU = Og(gU),
        XU = async () => {
          if (null === jU || !IU) return;
          PU(!0), yU(null);
          const UU = qU.trim(),
            FU = {
              kind: dU,
              category: jU,
              ...ZU ? {
                severity: xU
              } : {},
              text: QU,
              files: vU,
              ...kU && "" !== UU ? {
                game: UU
              } : {}
            },
            tU = SU.current;
          let aU;
          JU.current = !0, rg(tU, pU.owner);
          try {
            aU = await hg(FU)
          } catch (NU) {
            console.warn("The feedback form's report threw", NU), aU = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === aU.ok) return Sg++, jg(zg, tU) && Ig(), zF.i.showMessage({
            translationKey: Up(aU, vU.length)
          }), void uU();
          if (!zU.current) {
            const UU = "disabled" === aU.reason ? "feedback:disabled" : function(UU) {
              const uU = Zg();
              return jg(zg, UU) && (null === uU || null === Jg || uU === Jg)
            }(tU) ? "feedback:failedKept" : "feedback:failed";
            return void zF.i.showMessage({
              translationKey: UU
            })
          }
          const nU = function(UU, uU) {
            switch (UU.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return Hg(UU.refusal, uU);
              default:
                return "feedback:failed"
            }
          }(aU, gU);
          JU.current = !1, PU(!1), yU(nU)
        }, RU = ZU ? Ia.map((UU => ({
          value: UU,
          label: FU(Bg[UU])
        }))) : ka.map((UU => ({
          value: UU,
          label: FU(Mg[UU])
        })));
      return (0, WU.jsxs)(Eg.j, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            XU()
          },
          disabled: !IU,
          loading: GU
        },
        cancel: {
          text: "feedback:close",
          onClick: uU
        },
        padStartsOn: "content",
        children: [(0, WU.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: GU,
          children: (0, WU.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, WU.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, WU.jsx)(yg.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: FU("feedback:title"),
                options: ra.map((UU => ({
                  value: UU,
                  label: FU(kg[UU])
                }))),
                value: dU,
                onChange: AU,
                padTabs: "1"
              })
            }), (0, WU.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, WU.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FU("feedback:type")
              }), (0, WU.jsx)(oF.c, {
                options: RU,
                value: null !== jU && void 0 !== jU ? jU : "",
                placeholder: FU("feedback:chooseType"),
                disabled: GU,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: UU => {
                  KU(ZU ? {
                    ...oU,
                    bug: UU.value
                  } : {
                    ...oU,
                    feedback: UU.value
                  })
                }
              }, dU)]
            }), ZU && (0, WU.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, WU.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FU("feedback:howBad")
              }), (0, WU.jsx)(yg.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: FU("feedback:howBad"),
                options: Ma.map((UU => ({
                  value: UU,
                  label: FU(Xg[UU])
                }))),
                value: xU,
                onChange: LU
              })]
            }), kU && (0, WU.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, WU.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: FU("general:game")
              }), (0, WU.jsx)(hU.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: nU.game,
                placeholderText: FU("feedback:gamePlaceholder"),
                ariaLabel: FU("feedback:gamePlaceholder"),
                onValueChange: CU
              })]
            }), (0, WU.jsx)(hU.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: gU.maxTextLength,
              defaultValue: nU.text,
              placeholderText: FU(Rg[dU]),
              ariaLabel: FU(Rg[dU]),
              onValueChange: bU
            }), (0, WU.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, WU.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!rU && FU("feedback:tooShort", MU), rU && null === jU && FU("feedback:chooseTypeToSend")]
              }), (0, WU.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${eU.length} / ${gU.maxTextLength}`
              })]
            }), BU && (0, WU.jsx)(Dg, {
              files: vU,
              onChange: sU,
              limits: gU,
              disabled: GU
            }), ZU && (0, WU.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: FU("feedback:playerReportNote")
            })]
          })
        }), null !== EU && (0, WU.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: FU(EU, MU)
        })]
      })
    }

    function tp() {
      const [UU, uU] = (0, tU.useState)(Cg);
      return (0, tU.useEffect)((() => {
        const UU = () => {
          uU(Cg())
        };
        return UU(), FU = UU, eg.add(FU), () => {
          eg.delete(FU)
        };
        var FU
      }), []), UU
    }

    function ap() {
      ! function() {
        try {
          Qa = ja()
        } catch (UU) {
          Qa = null, console.warn("The player report's viewport wasn't read", UU)
        }
      }(), Fu.NotificationProvider.showCustomPopup({
        body: UU => (0, WU.jsx)(Fp, {
          close: UU
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const gp = (0, tU.lazy)((() => FU.e(339).then((() => FU(44820))).then((UU => ({
        default: UU.BloxdInformation
      }))))),
      pp = (0, tU.lazy)(ea);

    function np(UU) {
      return UU ? "general" : "account"
    }
    const Np = new Map,
      dp = (0, tU.memo)((function(UU) {
        let {
          show: uU,
          setBeforeResumeCallback: FU
        } = UU;
        (0, vU.c)();
        const {
          gameState: aU,
          openSettingsCategory: gU
        } = (0, cU.m)(["gameState", "openSettingsCategory"]), {
          userContext: pU
        } = (0, qU.b)(), {
          t: dU
        } = (0, NU.C)(), oU = (0, bU.d)(), KU = function() {
          if (tp()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: ap,
            padDestructive: !1
          }
        }(), xU = (0, CU.i)("minChunkAddDist"), LU = "inGame" === aU, [hU, EU] = (0, tU.useState)(np(LU)), [yU, zU] = (0, tU.useState)(null), [SU, jU] = (0, tU.useState)([]), QU = (0, tU.useRef)(function() {
          const UU = new Date,
            uU = 6 * (UU.getMonth() + UU.getDate()) % mu.E.length;
          return [...mu.E, ...mu.E].slice(uU, uU + 6)
        }()), rU = (0, tU.useRef)(null), IU = (0, tU.useRef)(null), kU = (0, iF.h)(ga.i, (0, ga.b)()), BU = Object.keys(La).filter((UU => {
          switch (UU) {
            case "replayViewer":
              return LU;
            case "developerTools":
              return pU.playerHasRank("developer") || !1;
            case "texturePack":
              return iU.featureFlags.settings.canChangeTexturePack;
            case "Zx":
              return iU.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return iU.featureFlags.useSocialFeatures || null !== pU.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== ZU.siteUsed;
            case "controller":
              return iU.featureFlags.useControllerSupport && (kU || "controller" === hU);
            default:
              return !0
          }
        }));
        (0, iF.d)("toggleFullCoordinateOverlay", (() => {
          const UU = gt("showCoordinates") && gt("showChunkCoordinates") && gt("showFPS");
          pt("showCoordinates", !UU), pt("showChunkCoordinates", !UU), pt("showFPS", !UU), oU()
        })), (0, iF.d)("updatedChunkLoadDist", (() => {
          oU()
        })), (0, tU.useEffect)((() => {
          if (zU(null), null === cU.d.get("openSettingsCategory")) {
            const UU = (0, qa.m)() ? Np.get(LU) : void 0;
            EU(UU && BU.includes(UU) ? UU : np(LU))
          }
        }), [uU]), (0, tU.useEffect)((() => {
          if (uU && IU.current) return function(UU) {
            if (ia) return () => {};
            let uU = null,
              FU = null;
            const tU = () => {
                var UU;
                null !== FU && (clearTimeout(FU), FU = null), null === (UU = uU) || void 0 === UU || UU.disconnect(), uU = null
              },
              aU = () => {
                const uU = ha(UU);
                null !== uU && (ia = !0, tU(), (0, Mu.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: za(window.location.hostname, ca(uU))
                }))
              };
            return FU = setTimeout((() => {
              FU = null, aU(), ia || (uU = new MutationObserver(aU), uU.observe(UU, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), tU
          }(IU.current)
        }), [uU]), (0, tU.useEffect)((() => {
          null !== gU && (EU(gU), Np.set(LU, gU), cU.d.set({
            openSettingsCategory: null
          }))
        }), [gU, LU]), (0, tU.useLayoutEffect)((() => {
          rU.current && (rU.current.scrollTop = 0)
        }), [hU, uU]), (0, tU.useEffect)((() => {
          "updateLog" === hU && (0, PU.c)().then(jU)
        }), [hU]), (0, tU.useEffect)((() => {
          if ((0, HF.Q)(xU)) return;
          const [UU, uU] = (0, et.f)(), [FU, tU] = (0, MF.e)(xU), aU = (0, xa.i)(xU[0], UU, FU), gU = (0, xa.i)(xU[1], uU, tU);
          sU.gameBridge.send("setChunkAddDistance", {
            horizontal: aU,
            vertical: gU
          })
        }), [xU]);
        const MU = (0, tU.useCallback)((async () => {
          yU && (await yU(), zU(null))
        }), [yU]);

        function XU() {
          cU.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, tU.useEffect)((() => {
          FU((() => MU))
        }), [MU, FU]), (0, WU.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: uU ? {} : {
            display: "none"
          },
          children: [(0, WU.jsx)(eU, {
            columnRef: IU,
            shown: uU,
            items: BU.map((UU => {
              const uU = La[UU].icon;
              return {
                id: UU,
                faIcon: "string" === typeof uU ? uU : void 0,
                iconElement: "string" === typeof uU ? void 0 : (0, WU.jsx)(uU, {}),
                title: dU(La[UU].displayName),
                redDot: !1
              }
            })),
            link: KU,
            selectedItemId: hU,
            onClick: UU => {
              !async function(UU) {
                await MU(), EU(UU), Np.set(LU, UU)
              }(UU)
            }
          }), (0, WU.jsxs)("div", {
            ref: rU,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === hU && (0, WU.jsx)(NF, {
              showing: uU,
              inGame: LU
            }), "general" === hU && (0, WU.jsx)(qF, {
              inGame: LU
            }), "audio" === hU && (0, WU.jsx)(CF, {}), "notifications" === hU && (0, WU.jsx)(BF, {}), "graphics" === hU && (0, WU.jsx)(Lt, {
              minChunkAddDist: null !== xU && void 0 !== xU ? xU : [2, 2],
              getValue: gt,
              onChange: pt,
              setApplySettingsCallback: zU
            }), "controls" === hU && (0, WU.jsx)(bt.d, {}), "crosshair" === hU && (0, WU.jsx)(ta, {
              showing: uU
            }), "controller" === hU && iU.featureFlags.useControllerSupport && (0, WU.jsx)(aa.b, {}), iU.featureFlags.settings.canChangeTexturePack && "texturePack" === hU && (0, WU.jsx)(pa.c, {
              setApplySettingsCallback: zU
            }), iU.featureFlags.settings.canUseShaderPacks && "Zx" === hU && (0, WU.jsx)(tU.Suspense, {
              fallback: null,
              children: (0, WU.jsx)(pp, {
                setApplySettingsCallback: zU
              })
            }), "updateLog" === hU && (0, WU.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, WU.jsx)("div", {
                className: "UpdateLogsContainer",
                children: SU.map(((UU, uU) => (0, WU.jsx)(GU.d, {
                  updateLog: UU,
                  index: uU,
                  close: XU
                }, uU)))
              })
            }), "information" === hU && (0, WU.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, WU.jsx)(tU.Suspense, {
                fallback: null,
                children: (0, WU.jsx)(gp, {})
              })
            }), "alternativeDomains" === hU && (0, WU.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, WU.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: dU("settingsMenu:unblockedDomainsDescription")
              }), (0, WU.jsx)("div", {
                className: "AlternativeDomainsList",
                children: QU.current.map((UU => (0, WU.jsxs)(AU.f, {
                  onClick: () => {
                    window.open(`https://${UU}`)
                  },
                  children: [(0, WU.jsx)(nU.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", UU]
                }, UU)))
              })]
            }), "replayViewer" === hU && (0, WU.jsx)(Ka, {}), "developerTools" === hU && (0, WU.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, WU.jsx)(JU, {
                setApplySettingsCallback: zU
              })
            }), null !== yU && (0, WU.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, WU.jsx)(AU.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: MU,
                children: dU("general:apply")
              })
            })]
          })]
        })
      }));
    var Ap = FU(4222),
      op = FU(1916),
      Wp = FU(3509),
      Kp = FU(5821);
    const xp = (0, tU.lazy)((() => Promise.resolve().then((() => FU(6197))).then((UU => (UU.needGameClientAfterPaint(), (0, Ap.b)((UU => UU.loadCharacterCustomisationUI()), (UU => UU.CharacterCustomisationUI))))))),
      Lp = "openCustomisationTab";

    function ep(UU) {
      var uU, FU, aU;
      let {
        show: gU
      } = UU;
      const {
        userContext: pU
      } = (0, qU.b)(), nU = (0, Au.usePurchasesAllowed)(), NU = (0, tU.useRef)(null);
      var dU, AU;
      pU !== jU.NULL_USER_CONTEXT && (null === (uU = NU.current) || void 0 === uU ? void 0 : uU.whamm) !== pU.whamm && (NU.current = {
        whamm: pU.whamm,
        mountKey: (null !== (dU = null === (AU = NU.current) || void 0 === AU ? void 0 : AU.mountKey) && void 0 !== dU ? dU : -1) + 1
      });
      const [oU, KU] = (0, tU.useState)("characters");
      if ((0, iF.d)(Lp, KU), !gU) return null;
      const xU = null !== (0, op.k)(Date.now()),
        LU = pU.getOwnedCosmeticPacks(),
        bU = mu.Yb.filter((UU => "pet" === UU || "aura" === UU || "hands" === UU ? xU || (0, Wp.p)(UU).some((uU => uU !== `${UU}_none` && (0, Wp.G)(UU, uU, LU))) : "cape" !== UU && "nameColour" !== UU || (0, TU.b)(pU.getPlayerRanks()) || nU)).map((UU => ({
          id: UU,
          faIcon: mu.P[UU],
          title: mu.Q[UU],
          redDot: !1
        })));
      return (0, WU.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, WU.jsx)(eU, {
          items: bU,
          selectedItemId: oU,
          onClick: UU => {
            KU(UU)
          }
        }), (0, WU.jsx)("div", {
          className: "MenuBody",
          children: (0, WU.jsx)(tU.Suspense, {
            fallback: (0, WU.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, WU.jsx)(EU.d, {})
            }),
            children: (0, WU.jsx)(xp, {
              selectedTab: oU,
              noWebGlFallback: qp
            }, null !== (FU = null === (aU = NU.current) || void 0 === aU ? void 0 : aU.mountKey) && void 0 !== FU ? FU : 0)
          })
        })]
      })
    }

    function bp() {
      const {
        t: UU
      } = (0, NU.C)();
      return (0, WU.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: UU((0, Kp.h)((0, Kp.d)()))
      })
    }
    const qp = (0, WU.jsx)(bp, {});
    var Cp = FU(1825),
      vp = FU(1828),
      ip = FU(36733),
      sp = FU(6043),
      Gp = FU(5421),
      Pp = FU(5521),
      hp = FU(10783),
      Ep = FU(36739),
      yp = FU(36745),
      cp = FU(2539),
      zp = FU(6513);

    function Jp(UU) {
      let {
        item: uU,
        size: FU
      } = UU;
      const {
        image: tU,
        schematicId: aU,
        imageColour: gU
      } = uU;
      if (aU) return (0, WU.jsx)("div", {
        className: "ShopSchematic",
        style: FU && {
          width: `${FU.width}rem`,
          height: `${FU.height}rem`
        },
        children: (0, WU.jsx)(zp.b, {
          game: {
            schematicId: aU
          }
        })
      });
      var pU, NU, dU;
      if ((0, cp.f)(tU)) return FU ? (0, WU.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${FU.width}rem`,
          height: "0",
          minHeight: `${FU.height}rem`
        },
        children: (0, WU.jsx)(cp.e, {
          itemName: tU,
          amount: null !== (pU = uU.amount) && void 0 !== pU ? pU : 0,
          amountFontSize: FU.height / 4 + "rem",
          enchantmentTier: null === (NU = uU.enchant) || void 0 === NU ? void 0 : NU.tier
        })
      }) : (0, WU.jsx)(cp.e, {
        itemName: tU,
        amount: 0,
        enchantmentTier: null === (dU = uU.enchant) || void 0 === dU ? void 0 : dU.tier
      });
      const AU = tU.slice(-4);
      return ".jpg" === AU || ".png" === AU ? (0, WU.jsx)(Sp, {
        image: tU,
        width: null === FU || void 0 === FU ? void 0 : FU.width
      }) : (0, WU.jsx)(nU.c, {
        name: tU,
        className: "SelectedItemImage",
        style: {
          color: gU
        }
      })
    }

    function Sp(UU) {
      let {
        image: uU,
        width: FU
      } = UU;
      const {
        gameNameWithVariation: tU
      } = (0, KF.h)("connectedGame"), aU = uU.endsWith(".jpg");
      return (0, WU.jsx)("img", {
        className: pU()({
          ShopPixelImage: !aU
        }),
        style: void 0 === FU ? void 0 : {
          width: `${aU?1.6*FU:FU}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,OU.Yb)(tU)}/${uU}`,
        alt: uU,
        draggable: !1
      })
    }
    var Zp = FU(2363),
      jp = FU(36751),
      Qp = FU(1512),
      rp = FU(2060),
      Ip = FU(10837),
      kp = FU(3898),
      Bp = FU(3905),
      Mp = FU(36760);
    const Xp = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function Rp(UU) {
      for (const {
          threshold: uU,
          suffix: FU
        }
        of Xp)
        if (UU >= uU) {
          const tU = UU / uU;
          return tU >= 100 ? `${Math.floor(tU)}${FU}` : tU >= 10 ? `${tU.toFixed(1).replace(/\.0$/,"")}${FU}` : `${tU.toFixed(2).replace(/\.?0+$/,"")}${FU}`
        } return String(UU)
    }
    const fp = {
        normal: "0.8em",
        big: "1em"
      },
      lp = (0, tU.memo)((function(UU) {
        let {
          item: uU,
          amount: FU = 0,
          size: tU = "normal",
          tier: aU = null
        } = UU;
        return (0, WU.jsx)("div", {
          className: pU()("SmpSlot", `SmpSlot-${tU}`),
          children: uU && (0, WU.jsx)(cp.e, {
            itemName: uU,
            amount: FU > 1 ? FU : 0,
            amountFontSize: fp[tU],
            enchantmentTier: aU
          })
        })
      }));

    function Op(UU) {
      let {
        amount: uU,
        exact: FU = !1,
        className: tU
      } = UU;
      return (0, WU.jsxs)("span", {
        className: pU()("SmpGold", tU),
        children: [(0, WU.jsx)("span", {
          className: "SmpCoin",
          children: (0, WU.jsx)(cp.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), FU ? uU.toLocaleString("en-US") : Rp(uU)]
      })
    }

    function Tp(UU) {
      let {
        count: uU = 5,
        grid: FU = !1
      } = UU;
      return (0, WU.jsx)("div", {
        className: FU ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: uU
        }, ((UU, uU) => (0, WU.jsxs)("div", {
          className: pU()(FU ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, WU.jsx)("div", {
            className: pU()("SmpSlot", FU ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, WU.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, WU.jsx)("b", {}), (0, WU.jsx)("small", {})]
          }), (0, WU.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, uU)))
      })
    }

    function Hp(UU) {
      let {
        title: uU,
        children: FU
      } = UU;
      return (0, WU.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, WU.jsx)("b", {
          children: uU
        }), FU && (0, WU.jsx)("small", {
          children: FU
        })]
      })
    }

    function mp(UU) {
      let {
        entry: uU
      } = UU;
      return (0, WU.jsx)(Hp, {
        title: (0, WU.jsx)(Zp.c, {
          text: uU.item.customTitle
        }),
        children: (0, WU.jsx)(Zp.c, {
          text: uU.item.description
        })
      })
    }

    function wp(UU) {
      return (0, WU.jsx)(yg.b, {
        ...UU,
        className: pU()("SmpChoice", UU.className),
        reselectable: !0
      })
    }

    function Yp() {
      return (0, WU.jsx)("span", {
        className: "SmpLoader",
        children: (0, WU.jsx)(EU.d, {})
      })
    }

    function Vp(UU) {
      let {
        value: uU,
        onChange: FU,
        min: aU = 1,
        max: gU,
        step: pU = 1,
        label: nU
      } = UU;
      const NU = (0, tU.useRef)(null),
        dU = (0, tU.useRef)(uU);
      dU.current = uU;
      const [AU, oU] = (0, tU.useState)(null), KU = UU => Math.max(aU, Math.min(gU, Math.floor(UU))), xU = UU => {
        const uU = dU.current,
          tU = "function" === typeof pU ? pU(uU, UU) : pU,
          aU = KU(uU + tU * UU);
        dU.current = aU, FU(aU)
      };
      (0, tU.useEffect)((() => {
        if (null === AU) return;
        let UU;
        const uU = () => {
            oU(null)
          },
          FU = setTimeout((() => {
            UU = setInterval((() => {
              xU(AU);
              const UU = dU.current;
              (AU > 0 ? UU >= gU : UU <= aU) && uU()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", uU), window.addEventListener("pointercancel", uU), window.addEventListener("blur", uU), () => {
          clearTimeout(FU), clearInterval(UU), window.removeEventListener("pointerup", uU), window.removeEventListener("pointercancel", uU), window.removeEventListener("blur", uU)
        }
      }), [AU]), (0, tU.useEffect)((() => {
        const UU = NU.current;
        UU && document.activeElement !== UU && UU.value !== String(uU) && (UU.value = String(uU))
      }), [uU]), (0, tU.useEffect)((() => {
        const UU = NU.current;
        if (!UU) return;
        const uU = () => {
          UU.value = String(dU.current)
        };
        return UU.addEventListener("blur", uU), () => {
          UU.removeEventListener("blur", uU)
        }
      }), []);
      const LU = UU => (0, WU.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${UU>0?"More":"Less"} ${nU}`,
        disabled: UU > 0 ? uU >= gU : uU <= aU,
        onPointerDown: uU => {
          0 === uU.button && (xU(UU), oU(UU))
        },
        onKeyDown: uU => {
          "Enter" !== uU.key && " " !== uU.key || xU(UU)
        },
        onContextMenu: UU => {
          UU.preventDefault()
        },
        children: UU > 0 ? "+" : "\u2212"
      });
      return (0, WU.jsxs)("div", {
        className: "SmpStepper",
        children: [LU(-1), (0, WU.jsx)(hU.c, {
          className: "SmpStepperInput",
          domRef: NU,
          defaultValue: String(uU),
          ariaLabel: nU,
          type: "text",
          blurOnEnter: !0,
          onValueChange: UU => {
            const uU = UU.replace(/[^\d]/g, "");
            NU.current && uU !== UU && (NU.current.value = uU), "" !== uU && FU(KU(Number(uU)))
          }
        }), LU(1)]
      })
    }

    function Dp(UU) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, UU))) - 1))
    }
    var Un = FU(36762),
      un = FU(1487);
    const Fn = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    un.t, OU.Rc.length;
    new Map;
    var tn = FU(5294);

    function an(UU, uU) {
      var FU;
      return uU && (null === (FU = UU[uU]) || void 0 === FU ? void 0 : FU.smp) || null
    }

    function gn(UU, uU) {
      const FU = [];
      for (const aU of (0, Mp.n)(UU)) {
        var tU;
        const gU = UU[aU];
        (null === (tU = gU.smp) || void 0 === tU ? void 0 : tU.kind) === uU && FU.push({
          key: aU,
          item: gU,
          meta: gU.smp
        })
      }
      return FU
    }

    function pn(UU, uU) {
      var FU;
      return null !== (FU = gn(UU, uU)[0]) && void 0 !== FU ? FU : null
    }
    const nn = "50% 0% 50% 0%",
      Nn = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function dn(UU) {
      const uU = UU - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: FU,
          suffix: tU
        }
        of Nn)
        if (uU >= FU) return `${Math.floor(uU/FU)}${tU}`;
      return "<1s"
    }

    function An(UU) {
      const uU = UU.map(hp.c),
        FU = [];
      return uU.forEach(((UU, tU) => {
        const aU = function(UU) {
            const uU = UU.match(/\d+/);
            return uU ? Number(uU[0]) : 0
          }(UU),
          gU = tU === uU.length - 1;
        (gU || 1 === aU || 10 === aU || 100 === aU) && FU.push({
          label: UU,
          quantity: aU,
          isAll: gU
        })
      })), FU
    }
    let Wn = null;

    function Kn(UU, uU) {
      const FU = uU.trim().toLowerCase();
      if (!FU) return [];
      const tU = UU => {
          if (UU === FU) return 0;
          if (UU.startsWith(FU)) return 1;
          const uU = UU.indexOf(FU);
          return -1 === uU ? -1 : 2 + uU
        },
        aU = [];
      for (const nU of UU) {
        const UU = [tU(nU.lowerLabel), tU(nU.lowerName)].filter((UU => -1 !== UU));
        UU.length && aU.push({
          item: nU,
          rank: Math.min(...UU)
        })
      }
      if (aU.length > 0) return aU.sort(((UU, uU) => UU.rank - uU.rank)).map((UU => UU.item));
      const gU = [...FU],
        pU = UU => {
          let uU = 0;
          for (const FU of gU) {
            if (uU = UU.indexOf(FU, uU), -1 === uU) return !1;
            uU++
          }
          return !0
        };
      return UU.filter((UU => pU(UU.lowerLabel) || pU(UU.lowerName)))
    }

    function xn(UU, uU) {
      var FU;
      return null !== (FU = null === UU || void 0 === UU ? void 0 : UU[uU]) && void 0 !== FU ? FU : uU
    }

    function Ln(UU, uU) {
      const FU = UU.userInput;
      return void 0 !== uU && "dropdown" === (null === FU || void 0 === FU ? void 0 : FU.type) && FU.dropdownOptions.map(hp.c).includes(uU) ? uU : function(UU) {
        const uU = UU.userInput;
        if ("dropdown" !== (null === uU || void 0 === uU ? void 0 : uU.type) || 0 === uU.dropdownOptions.length) return null;
        const FU = uU.dropdownOptions.map(hp.c);
        return uU.initialValue && FU.includes(uU.initialValue) ? uU.initialValue : FU[FU.length - 1]
      }(UU)
    }

    function en(UU) {
      return void 0 === UU ? "" : JSON.stringify(UU)
    }
    const bn = (0, tU.createContext)(null);

    function qn() {
      return (0, tU.useContext)(bn)
    }
    var Cn = FU(4312);
    const vn = (0, tU.memo)((function(UU) {
        let {
          name: uU,
          label: FU,
          onPick: tU
        } = UU;
        return (0, WU.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: FU,
          onClick: () => {
            tU(uU)
          },
          children: [(0, WU.jsx)(lp, {
            item: uU,
            size: "big"
          }), (0, WU.jsx)("span", {
            children: FU
          })]
        })
      })),
      sn = (0, tU.memo)((function(UU) {
        let {
          items: uU,
          query: FU,
          onPick: aU
        } = UU;
        const {
          t: gU
        } = (0, NU.C)(), [pU, nU] = (0, tU.useState)(new Set), dU = (0, tU.useMemo)((() => function(UU) {
          const uU = new Map;
          for (const FU of UU) {
            let UU = uU.get(FU.category);
            UU || (UU = [], uU.set(FU.category, UU)), UU.push(FU)
          }
          return [...Fn, "other"].filter((UU => uU.has(UU))).map((UU => ({
            category: UU,
            items: uU.get(UU)
          })))
        }(uU)), [uU]), AU = (0, tU.useMemo)((() => Kn(uU, FU).slice(0, 60)), [uU, FU]);
        return FU.trim() ? 0 === AU.length ? (0, WU.jsx)(Hp, {
          title: gU("smpShop:noItemsFound", {
            query: FU.trim()
          }),
          children: gU("smpShop:tryShorterName")
        }) : (0, WU.jsx)(Cn.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [FU],
          children: AU.map((UU => (0, WU.jsx)(vn, {
            name: UU.name,
            label: UU.label,
            onPick: aU
          }, UU.name)))
        }) : (0, WU.jsx)(WU.Fragment, {
          children: dU.map((UU => {
            let {
              category: uU,
              items: FU
            } = UU;
            const tU = pU.has(uU) || FU.length <= 48,
              NU = tU ? FU : FU.slice(0, 48);
            return (0, WU.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, WU.jsxs)("h4", {
                children: [gU("other" === uU ? "smpShop:otherItems" : `creativeInventory:${uU}`), !tU && (0, WU.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    nU(new Set([...pU, uU]))
                  },
                  children: gU("smpShop:showAll", {
                    count: FU.length
                  })
                })]
              }), (0, WU.jsx)(Cn.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: nn,
                observerUpdateDeps: [tU],
                children: NU.map((UU => (0, WU.jsx)(vn, {
                  name: UU.name,
                  label: UU.label,
                  onPick: aU
                }, UU.name)))
              })]
            }, uU)
          }))
        })
      }));

    function Gn(UU, uU) {
      const {
        searched: FU,
        shown: aU,
        searchFor: gU,
        loading: pU
      } = function(UU, uU) {
        var FU;
        const aU = qn(),
          [gU, pU] = (0, tU.useState)(void 0),
          nU = (0, tU.useRef)(void 0),
          NU = (0, tU.useRef)(0),
          dU = (0, tU.useRef)(void 0),
          AU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.meta.item) && void 0 !== FU ? FU : null,
          oU = !!UU && aU.isPending(UU.key);
        (0, tU.useEffect)((() => {
          if (!UU || oU || !uU || void 0 === gU || gU === AU) return;
          const FU = gU === nU.current && aU.gaveUpAt(UU.key) > NU.current && dU.current !== gU;
          (gU !== nU.current || FU) && aU.act(UU.key, null !== gU && void 0 !== gU ? gU : "*", FU) && (FU && (dU.current = gU), nU.current = gU, NU.current = Date.now())
        }), [UU, oU, uU, gU, AU, aU]);
        const WU = (0, tU.useCallback)((UU => {
            nU.current = void 0, dU.current = void 0, pU(UU)
          }), []),
          KU = void 0 !== gU && gU !== AU && (oU || nU.current !== gU);
        return {
          searched: AU,
          shown: KU ? gU : AU,
          searchFor: WU,
          loading: KU || oU || null !== AU && !uU
        }
      }(UU, uU), nU = (0, tU.useMemo)((() => function() {
        var UU;
        let uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const aU = `${(0,tn.i)()}\x1f${uU.join("\x1e")}\x1f${FU.join("\x1e")}\x1f${JSON.stringify(tU)}`;
        if ((null === (UU = Wn) || void 0 === UU ? void 0 : UU.key) === aU) return Wn.items;
        const gU = new Set(FU),
          pU = new Set,
          nU = [],
          NU = (UU, uU) => {
            var FU;
            if (!UU || pU.has(UU) || gU.has(UU)) return;
            pU.add(UU);
            const aU = null !== (FU = tU[UU]) && void 0 !== FU ? FU : UU;
            nU.push({
              name: UU,
              label: aU,
              lowerLabel: aU.toLowerCase(),
              lowerName: UU.toLowerCase(),
              category: uU
            })
          };
        for (const AU of (0, Un.creativeItemIds)()) {
          var dU;
          (0, Un.itemIsDisabled)(AU, !0, !0, !1) || (0, Un.showOnlyInCreativeSearch)(AU) || NU((0, tn.f)(AU), null !== (dU = (0, Un.creativeCategoryOf)(AU)) && void 0 !== dU ? dU : "other")
        }
        for (const AU of uU) NU(AU, "other");
        return Wn = {
          key: aU,
          items: nU
        }, nU
      }(null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names)), [null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names]), [NU, dU] = (0, tU.useState)(""), [AU, oU] = (0, tU.useState)(0), [WU, KU] = (0, tU.useState)("recent"), xU = (0, tU.useCallback)((UU => {
        dU(""), oU((UU => UU + 1)), gU(UU)
      }), [gU]), LU = "browse" === WU || "" !== NU.trim();
      return {
        searched: FU,
        shown: aU,
        searchFor: gU,
        loading: pU,
        catalogue: nU,
        names: null === UU || void 0 === UU ? void 0 : UU.meta.names,
        query: NU,
        setQuery: dU,
        searchBoxKey: AU,
        pickItem: xU,
        setView: KU,
        browsing: LU
      }
    }

    function Pn(UU) {
      let {
        browser: uU,
        children: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)(), aU = qn();
      return (0, WU.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, WU.jsx)("div", {
          className: "SmpSearch",
          children: (0, WU.jsx)(hU.c, {
            className: "SmpSearchInput",
            placeholderText: tU("smpShop:searchPlaceholder"),
            defaultValue: uU.query,
            onValueChange: UU => {
              uU.setQuery(UU), uU.searched && UU.trim() && uU.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const UU = Kn(uU.catalogue, uU.query)[0];
              UU ? uU.pickItem(UU.name) : uU.query.trim() && aU.notify(tU("smpShop:noItemsFound", {
                query: uU.query.trim()
              }))
            }
          }, uU.searchBoxKey)
        }), FU]
      })
    }

    function hn(UU) {
      let {
        browser: uU,
        recentLabel: FU,
        children: tU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)();
      return (0, WU.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, WU.jsx)(wp, {
          options: [{
            value: "recent",
            label: FU
          }, {
            value: "browse",
            label: aU("smpShop:browseItems")
          }],
          value: uU.browsing ? "browse" : "recent",
          onChange: uU.setView,
          ariaLabel: aU("smpShop:show")
        }), !uU.browsing && tU]
      })
    }

    function En(UU) {
      let {
        item: uU,
        names: FU,
        summary: tU,
        onBack: aU,
        children: gU
      } = UU;
      const {
        t: pU
      } = (0, NU.C)();
      return (0, WU.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, WU.jsx)(AU.c, {
          className: "SmpBackButton",
          onClick: aU,
          children: pU("general:back")
        }), (0, WU.jsx)(lp, {
          item: uU,
          size: "big"
        }), (0, WU.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, WU.jsx)("b", {
            children: xn(FU, uU)
          }), tU && (0, WU.jsx)("small", {
            children: tU
          })]
        }), gU]
      })
    }

    function yn(UU) {
      let {
        browser: uU,
        className: FU,
        action: tU,
        above: aU,
        list: gU,
        summary: nU,
        recentLabel: NU,
        listControls: dU,
        onBack: AU
      } = UU;
      return (0, WU.jsxs)("div", {
        className: pU()("SmpScreen", FU),
        children: [(0, WU.jsx)(Pn, {
          browser: uU,
          children: tU
        }), uU.shown && (0, WU.jsx)(En, {
          item: uU.shown,
          names: uU.names,
          summary: !uU.loading && nU,
          onBack: () => {
            null === AU || void 0 === AU || AU(), uU.searchFor(null)
          },
          children: dU
        }), aU, uU.shown ? gU : (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(hn, {
            browser: uU,
            recentLabel: NU,
            children: dU
          }), uU.browsing ? (0, WU.jsx)(sn, {
            items: uU.catalogue,
            query: uU.query,
            onPick: uU.pickItem
          }) : gU]
        })]
      })
    }

    function cn(UU, uU) {
      const FU = UU.map((UU => {
        let {
          meta: uU
        } = UU;
        return uU.pricePerItem
      }));
      return "min" === uU ? Math.min(...FU) : Math.max(...FU)
    }
    var zn = FU(8262);
    const Jn = (0, tU.memo)((function(UU) {
      var uU;
      const {
        t: FU
      } = (0, NU.C)(), tU = null === UU.seller, aU = UU.quantity * UU.pricePerItem;
      return (0, WU.jsxs)("div", {
        className: UU.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, WU.jsx)(lp, {
          item: UU.item,
          amount: UU.quantity,
          size: UU.grid ? "big" : "normal",
          tier: UU.tier
        }), (0, WU.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, WU.jsx)("b", {
            children: (0, WU.jsx)(Zp.c, {
              text: null !== (uU = UU.title) && void 0 !== uU ? uU : `${UU.quantity}x ${UU.item}`
            })
          }), (0, WU.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, WU.jsx)("span", {
              children: tU ? FU("smpShop:you") : (0, WU.jsx)(Zp.c, {
                text: [{
                  entityName: UU.seller
                }]
              })
            }), (0, WU.jsx)("span", {
              children: FU("smpShop:timeLeft", {
                time: dn(UU.expiresAt)
              })
            })]
          })]
        }), (0, WU.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, WU.jsx)(Op, {
            amount: UU.pricePerItem
          }), (0, WU.jsx)("small", {
            children: FU("smpShop:each")
          })]
        }), (0, WU.jsx)(AU.f, {
          className: "SmpBuyButton",
          disabled: tU || !UU.canAfford && !UU.busy,
          loading: UU.busy,
          onClick: () => {
            UU.onBuy(UU.itemKey)
          },
          children: tU ? FU("smpShop:yours") : (0, WU.jsx)(Op, {
            amount: aU
          })
        })]
      })
    }));

    function Sn(UU) {
      let {
        view: uU,
        onChange: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return (0, WU.jsx)(yg.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: tU("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, WU.jsx)(nU.c, {
            name: "list"
          }),
          ariaLabel: tU("smpShop:listView")
        }, {
          value: "grid",
          label: (0, WU.jsx)(nU.c, {
            name: "grid-2"
          }),
          ariaLabel: tU("smpShop:gridView")
        }],
        value: uU,
        onChange: FU
      })
    }

    function Zn(UU) {
      let {
        entries: uU,
        view: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)(), aU = qn(), gU = "grid" === FU;
      return (0, WU.jsxs)(WU.Fragment, {
        children: [!gU && (0, WU.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, WU.jsx)("span", {}), (0, WU.jsx)("span", {
            children: tU("smpShop:columnItem")
          }), (0, WU.jsx)("span", {
            children: tU("smpShop:columnPriceEach")
          }), (0, WU.jsx)("span", {
            children: tU("smpShop:columnTotal")
          })]
        }), (0, WU.jsx)(Cn.c, {
          lazyLoadedClassName: gU ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [uU.length],
          children: uU.map((UU => {
            var uU, FU;
            let {
              key: tU,
              item: pU,
              meta: nU
            } = UU;
            const NU = nU.quantity * nU.pricePerItem;
            return (0, WU.jsx)(Jn, {
              itemKey: tU,
              item: nU.item,
              title: pU.customTitle,
              quantity: nU.quantity,
              pricePerItem: nU.pricePerItem,
              seller: nU.seller,
              expiresAt: nU.expiresAt,
              tier: null !== (uU = null === (FU = pU.enchant) || void 0 === FU ? void 0 : FU.tier) && void 0 !== uU ? uU : null,
              busy: aU.isPending(tU) || null !== nU.seller && !1 === pU.canBuy,
              canAfford: aU.canAfford(pU, NU),
              grid: gU,
              onBuy: aU.act
            }, tU)
          }))
        }, FU)]
      })
    }
    const jn = [1, 10, 100],
      Qn = [1, 10, 100, 999];

    function rn(UU) {
      var uU, FU, aU, gU, dU, oU, KU, xU, LU, eU;
      const {
        t: bU
      } = (0, NU.C)(), qU = qn(), {
        creator: CU,
        mode: vU
      } = UU, [iU, sU] = (0, tU.useState)(null !== (uU = null === CU || void 0 === CU ? void 0 : CU.meta.item) && void 0 !== uU ? uU : null), [GU, PU] = (0, tU.useState)(1), [EU, yU] = (0, tU.useState)(0), [cU, zU] = (0, tU.useState)(""), [JU, SU] = (0, tU.useState)(0), ZU = (0, tU.useRef)(iU), jU = (0, tU.useRef)(!1), [QU, rU] = (0, tU.useState)(!1), IU = null !== (FU = null === CU || void 0 === CU ? void 0 : CU.meta.item) && void 0 !== FU ? FU : null, kU = null !== (aU = null === CU || void 0 === CU ? void 0 : CU.meta.owned) && void 0 !== aU ? aU : 0;
      (0, tU.useEffect)((() => {
        UU.searching || null === IU || IU === ZU.current || (ZU.current = IU, jU.current = !1, sU(IU), yU(0), PU("list" === vU ? Math.max(1, kU) : 1))
      }), [IU, UU.searching]);
      const BU = !!CU && !!iU && CU.meta.item === iU,
        MU = BU ? CU.meta.owned : null !== (gU = null === (dU = UU.inventory) || void 0 === dU || null === (oU = dU.find((UU => UU.item === iU))) || void 0 === oU ? void 0 : oU.quantity) && void 0 !== gU ? gU : 0,
        XU = "list" === vU ? Math.max(1, MU) : 45954,
        RU = null !== (KU = UU.prices[0]) && void 0 !== KU ? KU : null,
        fU = UU.prices.length ? Math.round(UU.prices.reduce(((UU, uU) => UU + uU), 0) / UU.prices.length) : null,
        lU = null === (xU = UU.inventory) || void 0 === xU || null === (LU = xU.find((UU => UU.item === iU))) || void 0 === LU ? void 0 : LU.sellPrice;
      (0, tU.useEffect)((() => {
        var UU;
        BU && (PU((UU => "list" === vU ? Math.min(Math.max(1, UU), Math.max(1, MU)) : UU)), jU.current || yU(null !== (UU = null !== RU && void 0 !== RU ? RU : fU) && void 0 !== UU ? UU : Math.max(1, null !== lU && void 0 !== lU ? lU : 1)))
      }), [BU, MU, iU, RU, fU]);
      const OU = UU => {
          jU.current = !0, yU(UU)
        },
        TU = uU => {
          var FU, tU, aU;
          ZU.current = uU, jU.current = !1, rU(!1), zU(""), SU((UU => UU + 1)), sU(uU), yU(0), PU("list" === vU && null !== (FU = null === (tU = UU.inventory) || void 0 === tU || null === (aU = tU.find((UU => UU.item === uU))) || void 0 === aU ? void 0 : aU.quantity) && void 0 !== FU ? FU : 1), (null === CU || void 0 === CU ? void 0 : CU.meta.item) !== uU && UU.onPickItem(uU)
        },
        HU = GU * EU,
        mU = "list" === vU && null !== CU && void 0 !== CU && CU.meta.fee ? function(UU, uU) {
          const FU = Math.max(0, uU - UU.taxFreeAllowance);
          return Math.ceil(Math.round(FU * UU.rate * 1e6) / 1e6)
        }(CU.meta.fee, HU) : 0,
        wU = !!CU && qU.isPending(CU.key),
        YU = BU && !UU.searching && GU >= 1 && EU >= 1 && ("order" === vU || MU >= GU) && !wU,
        VU = !!iU && !BU && !UU.searching && GU >= 1 && EU >= 1,
        DU = () => {
          YU ? qU.act(CU.key, `${GU}|${EU}`) : VU && (UU.onPickItem(iU), rU(!0))
        };
      (0, tU.useEffect)((() => {
        QU && BU && !UU.searching && (rU(!1), DU())
      }), [QU, BU, UU.searching]);
      const Uu = !!iU && !BU && (UU.searching || QU),
        uu = iU ? xn(UU.names, iU) : "",
        Fu = (0, tU.useMemo)((() => Kn(UU.catalogue, cU).slice(0, 8)), [UU.catalogue, cU]),
        tu = ("list" === vU ? jn.filter((UU => UU < MU)) : Qn).map((UU => ({
          value: UU,
          label: String(UU)
        })));
      "list" === vU && MU > 0 && tu.push({
        value: MU,
        label: bU("smpShop:all", {
          count: MU
        })
      });
      const au = [];
      return null !== RU && (RU > 1 && au.push({
        value: RU - 1,
        label: bU("smpShop:undercut", {
          price: Rp(RU - 1)
        })
      }), au.push({
        value: RU,
        label: bU("smpShop:lowest", {
          price: Rp(RU)
        })
      })), null !== fU && fU !== RU && au.push({
        value: fU,
        label: bU("smpShop:average", {
          price: Rp(fU)
        })
      }), (0, WU.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, WU.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, WU.jsx)("b", {
            children: bU("list" === vU ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, WU.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": bU("smpShop:close"),
            onClick: UU.onClose,
            children: (0, WU.jsx)(nU.c, {
              name: "xmark"
            })
          })]
        }), "list" === vU && (0, WU.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (eU = UU.inventory) && void 0 !== eU && eU.length ? UU.inventory.map((UU => {
            let {
              item: uU,
              quantity: FU
            } = UU;
            return (0, WU.jsx)("button", {
              type: "button",
              title: uU,
              className: pU()("SmpPickerSlot", {
                SmpPickerSlotOn: uU === iU
              }),
              onClick: () => {
                TU(uU)
              },
              children: (0, WU.jsx)(lp, {
                item: uU,
                amount: FU
              })
            }, uU)
          })) : (0, WU.jsx)("span", {
            className: "SmpMuted",
            children: bU("smpShop:nothingToList")
          })
        }), ("list" === vU || !iU) && (0, WU.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, WU.jsx)(hU.c, {
            className: "SmpSearchInput",
            placeholderText: bU("list" === vU ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: cU,
            onValueChange: zU,
            blurOnEnter: !0,
            onEnter: () => {
              Fu[0] && TU(Fu[0].name)
            }
          }, JU), Fu.length > 0 && (0, WU.jsx)("div", {
            className: "SmpPicker",
            children: Fu.map((UU => {
              let {
                name: uU
              } = UU;
              return (0, WU.jsx)("button", {
                type: "button",
                title: uU,
                className: pU()("SmpPickerSlot", {
                  SmpPickerSlotOn: uU === iU
                }),
                onClick: () => {
                  TU(uU)
                },
                children: (0, WU.jsx)(lp, {
                  item: uU
                })
              }, uU)
            }))
          })]
        }), iU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsxs)("div", {
            className: "SmpPickedName",
            children: [uu, Uu && (0, WU.jsx)(Yp, {})]
          }), (0, WU.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, WU.jsxs)("div", {
              className: "SmpField",
              children: [(0, WU.jsxs)("span", {
                children: [bU("smpShop:quantity"), "list" === vU && BU && (0, WU.jsx)("small", {
                  children: bU("smpShop:youHave", {
                    count: MU
                  })
                })]
              }), (0, WU.jsx)(Vp, {
                value: GU,
                onChange: PU,
                max: XU,
                label: bU("smpShop:quantity")
              }), (0, WU.jsx)(wp, {
                options: tu,
                value: GU,
                onChange: PU,
                ariaLabel: bU("smpShop:quantity")
              })]
            }), (0, WU.jsxs)("div", {
              className: "SmpField",
              children: [(0, WU.jsx)("span", {
                children: bU("smpShop:pricePerItem")
              }), (0, WU.jsx)(Vp, {
                value: Math.max(1, EU),
                onChange: OU,
                max: 9999999,
                step: Dp,
                label: bU("smpShop:pricePerItem")
              }), (0, WU.jsx)(wp, {
                options: au,
                value: EU,
                onChange: OU,
                ariaLabel: bU("smpShop:pricePerItem")
              })]
            })]
          }), "list" === vU && (0, WU.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, WU.jsxs)("span", {
              children: [bU("smpShop:youGet"), " ", (0, WU.jsx)(Op, {
                amount: Math.max(0, HU - mU),
                exact: !0
              })]
            }), (0, WU.jsx)("small", {
              children: mU > 0 ? bU("smpShop:listingFee", {
                fee: mU.toLocaleString("en-US")
              }) : bU("smpShop:listingRules")
            })]
          }), (0, WU.jsx)(AU.w, {
            className: "SmpSubmit",
            disabled: !YU && !VU && !wU,
            loading: wU || Uu || BU && UU.searching,
            onClick: DU,
            children: "list" === vU ? bU("smpShop:listButton", {
              count: GU,
              item: uu
            }) : (0, WU.jsxs)(WU.Fragment, {
              children: [bU("smpShop:orderButton", {
                count: GU,
                item: uu
              }), " ", EU >= 1 && (0, WU.jsx)(Op, {
                amount: HU
              })]
            })
          })]
        })]
      })
    }

    function In() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), FU = qn(), aU = null === (UU = FU.shopInfo[FU.categoryKey]) || void 0 === UU ? void 0 : UU.items, gU = pn(aU, "search"), pU = pn(aU, "creator"), nU = gn(aU, "enchantedCreator"), dU = gn(aU, "listing"), oU = pn(aU, "empty"), KU = Gn(gU, dU.length > 0 || null !== oU), {
        searched: xU,
        shown: LU,
        loading: eU
      } = KU, [bU, qU] = (0, tU.useState)(!1), [CU, vU] = function() {
        const [UU, uU] = (0, zn.b)("smpMarketView", "list");
        return ["grid" === UU ? "grid" : "list", uU]
      }(), iU = "grid" === CU, sU = (0, tU.useMemo)((() => dU.filter((UU => {
        let {
          meta: uU
        } = UU;
        return null !== uU.seller && uU.item === xU
      })).map((UU => {
        let {
          meta: uU
        } = UU;
        return uU.pricePerItem
      })).sort(((UU, uU) => UU - uU))), [dU, xU]), GU = (0, tU.useMemo)((() => {
        const UU = new Set(KU.catalogue.map((UU => {
          let {
            name: uU
          } = UU;
          return uU
        })));
        return function(UU) {
          for (const uU in UU)
            if ("sell" === UU[uU].smp) return gn(UU[uU].items, "sell").filter((UU => {
              let {
                item: uU
              } = UU;
              return !uU.enchant
            })).map((UU => {
              let {
                meta: uU
              } = UU;
              return {
                item: uU.item,
                quantity: uU.quantity,
                sellPrice: uU.pricePerItem
              }
            }));
          return []
        }(FU.shopInfo).filter((uU => {
          let {
            item: FU
          } = uU;
          return UU.has(FU)
        }))
      }), [FU.shopInfo, KU.catalogue]);
      return (0, WU.jsx)(yn, {
        browser: KU,
        className: "SmpMarketTab",
        recentLabel: uU("smpShop:recentlyListed"),
        action: (0, WU.jsx)(AU.w, {
          className: "SmpSellButton",
          onClick: () => {
            qU((UU => !UU))
          },
          children: uU("smpShop:sell")
        }),
        above: bU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(rn, {
            mode: "list",
            creator: pU,
            inventory: GU,
            catalogue: KU.catalogue,
            names: KU.names,
            searching: eU,
            prices: sU,
            onPickItem: KU.searchFor,
            onClose: () => {
              qU(!1)
            }
          }), nU.length > 0 && (0, WU.jsx)(kn, {
            entries: nU
          })]
        }),
        listControls: (0, WU.jsx)(Sn, {
          view: CU,
          onChange: vU
        }),
        summary: LU && (dU.length > 0 ? uU(1 === dU.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: dU.length,
          price: Rp(cn(dU, "min"))
        }) : uU("smpShop:noOneSelling", {
          item: xn(KU.names, LU)
        })),
        list: eU ? (0, WU.jsx)(Tp, {
          grid: iU
        }) : dU.length > 0 ? (0, WU.jsx)(Zn, {
          entries: dU,
          view: CU
        }) : oU ? (0, WU.jsx)(mp, {
          entry: oU
        }) : (0, WU.jsx)(Tp, {
          count: 3,
          grid: iU
        })
      })
    }

    function kn(UU) {
      let {
        entries: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), aU = qn(), [gU, pU] = (0, tU.useState)({});
      return (0, WU.jsx)("div", {
        className: "SmpList",
        children: uU.map((UU => {
          var uU, tU, nU;
          let {
            key: NU,
            item: dU,
            meta: oU
          } = UU;
          const KU = null !== (uU = gU[NU]) && void 0 !== uU ? uU : 1;
          return (0, WU.jsxs)("div", {
            className: "SmpRow",
            children: [(0, WU.jsx)(lp, {
              item: oU.item,
              amount: oU.quantity,
              tier: null !== (tU = null === (nU = dU.enchant) || void 0 === nU ? void 0 : nU.tier) && void 0 !== tU ? tU : null
            }), (0, WU.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, WU.jsx)("b", {
                children: (0, WU.jsx)(Zp.c, {
                  text: dU.customTitle
                })
              }), (0, WU.jsx)("small", {
                children: FU("smpShop:enchantedListing")
              })]
            }), (0, WU.jsx)(Vp, {
              value: KU,
              onChange: UU => {
                pU({
                  ...gU,
                  [NU]: UU
                })
              },
              max: 9999999,
              step: Dp,
              label: FU("smpShop:pricePerItem")
            }), (0, WU.jsxs)(AU.w, {
              loading: aU.isPending(NU),
              onClick: () => {
                aU.act(NU, String(KU))
              },
              children: [FU("smpShop:list"), " ", (0, WU.jsx)(Op, {
                amount: KU
              })]
            })]
          }, NU)
        }))
      })
    }
    const Bn = (0, tU.memo)((function(UU) {
      let {
        itemKey: uU,
        item: FU,
        quantity: tU,
        pricePerItem: aU,
        tier: gU,
        selected: nU,
        onSelect: NU
      } = UU;
      return (0, WU.jsxs)("button", {
        type: "button",
        className: pU()("SmpInventorySlot", {
          SmpInventorySlotOn: nU
        }),
        title: FU,
        onClick: () => {
          NU(uU)
        },
        children: [(0, WU.jsx)(lp, {
          item: FU,
          amount: tU,
          tier: gU
        }), (0, WU.jsx)(Op, {
          amount: aU
        })]
      })
    }));

    function Mn() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), FU = qn(), aU = null === (UU = FU.shopInfo[FU.categoryKey]) || void 0 === UU ? void 0 : UU.items, gU = gn(aU, "sell"), nU = pn(aU, "empty"), [dU, AU] = (0, tU.useState)(null), [oU, KU] = (0, tU.useState)({}), xU = gU.find((UU => {
        let {
          key: uU
        } = UU;
        return uU === dU
      }));
      return 0 === gU.length ? (0, WU.jsx)("div", {
        className: "SmpScreen",
        children: (0, WU.jsx)(Hp, {
          title: nU ? (0, WU.jsx)(Zp.c, {
            text: nU.item.customTitle
          }) : uU("smpShop:nothingToSell"),
          children: nU && (0, WU.jsx)(Zp.c, {
            text: nU.item.description
          })
        })
      }) : (0, WU.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, WU.jsx)("div", {
          className: "SmpInventoryGrid",
          children: gU.map((UU => {
            var uU, FU;
            let {
              key: tU,
              item: aU,
              meta: gU
            } = UU;
            return (0, WU.jsx)(Bn, {
              itemKey: tU,
              item: gU.item,
              quantity: gU.quantity,
              pricePerItem: gU.pricePerItem,
              tier: null !== (uU = null === (FU = aU.enchant) || void 0 === FU ? void 0 : FU.tier) && void 0 !== uU ? uU : null,
              selected: tU === dU,
              onSelect: AU
            }, tU)
          }))
        }), (0, WU.jsx)("div", {
          className: pU()("SmpSellBar", {
            SmpSellBarIdle: !xU
          }),
          children: xU ? (0, WU.jsx)(Xn, {
            entry: xU,
            choice: Ln(xU.item, oU[xU.key]),
            onChoose: UU => {
              KU({
                ...oU,
                [xU.key]: UU
              })
            }
          }) : (0, WU.jsx)("span", {
            className: "SmpMuted",
            children: uU("smpShop:tapToSell")
          })
        })]
      })
    }

    function Xn(UU) {
      var uU, FU, tU, aU;
      let {
        entry: gU,
        choice: pU,
        onChoose: nU
      } = UU;
      const {
        t: dU
      } = (0, NU.C)(), oU = qn(), {
        key: KU,
        item: xU,
        meta: LU
      } = gU, eU = An("dropdown" === (null === (uU = xU.userInput) || void 0 === uU ? void 0 : uU.type) ? xU.userInput.dropdownOptions : []), bU = null === pU ? 0 : -(0, hp.b)(xU, pU);
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)(lp, {
          item: LU.item,
          amount: LU.quantity,
          tier: null !== (FU = null === (tU = xU.enchant) || void 0 === tU ? void 0 : tU.tier) && void 0 !== FU ? FU : null
        }), (0, WU.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, WU.jsx)("b", {
            children: (0, WU.jsx)(Zp.c, {
              text: null !== (aU = xU.customTitle) && void 0 !== aU ? aU : LU.item
            })
          }), (0, WU.jsx)("small", {
            children: dU("smpShop:sellEach", {
              count: LU.quantity
            })
          })]
        }), (0, WU.jsx)(wp, {
          options: eU.map((UU => {
            let {
              label: uU,
              quantity: FU,
              isAll: tU
            } = UU;
            return {
              value: uU,
              label: tU ? dU("smpShop:all", {
                count: FU
              }) : String(FU)
            }
          })),
          value: pU,
          onChange: nU,
          ariaLabel: dU("smpShop:quantity")
        }), (0, WU.jsxs)(AU.w, {
          loading: oU.isPending(KU),
          disabled: null === pU,
          onClick: () => {
            oU.act(KU, pU)
          },
          children: [dU("smpShop:sellButton"), " ", (0, WU.jsx)(Op, {
            amount: bU
          })]
        })]
      })
    }
    var Rn = FU(3559),
      fn = FU(2557),
      On = FU(2489),
      Tn = FU(3452);

    function Hn(UU) {
      let {
        count: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), tU = (0, qU.b)().userContext.getPlayerRanks().includes(TU.f.rank), aU = (0, On.e)(), gU = tU ? Rn.k : Rn.c;
      return (0, WU.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [FU(uU > gU ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: uU,
          limit: gU
        }), !tU && aU && (0, WU.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, Tn.s)("smpListings", "hyperLimit")
          },
          children: [(0, WU.jsx)(fn.b, {}), " ", FU("smpShop:hyperRankUpTo", {
            count: Rn.k
          })]
        })]
      })
    }

    function mn() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), FU = qn(), tU = null === (UU = FU.shopInfo[FU.categoryKey]) || void 0 === UU ? void 0 : UU.items, aU = gn(tU, "collect"), gU = gn(tU, "myListing"), pU = (UU, uU) => FU.isPending(UU) || !1 === uU.canBuy;
      return (0, WU.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, WU.jsx)("h3", {
          className: "SmpSectionTitle",
          children: uU("smpShop:readyToCollect")
        }), aU.length > 0 ? (0, WU.jsx)("div", {
          className: "SmpList",
          children: aU.map((UU => {
            var tU, aU;
            let {
              key: gU,
              item: nU,
              meta: NU
            } = UU;
            return (0, WU.jsxs)("div", {
              className: "SmpRow",
              children: [(0, WU.jsx)(lp, {
                item: "sold" === NU.type ? "Gold Coin" : NU.item,
                amount: "sold" === NU.type ? 0 : NU.quantity,
                tier: null !== (tU = null === (aU = nU.enchant) || void 0 === aU ? void 0 : aU.tier) && void 0 !== tU ? tU : null
              }), (0, WU.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, WU.jsx)("b", {
                  children: (0, WU.jsx)(Zp.c, {
                    text: nU.customTitle
                  })
                }), (0, WU.jsx)("small", {
                  children: (0, WU.jsx)(Zp.c, {
                    text: nU.description
                  })
                })]
              }), (0, WU.jsx)(AU.r, {
                loading: pU(gU, nU),
                onClick: () => {
                  FU.act(gU)
                },
                children: uU("smpShop:collect")
              })]
            }, gU)
          }))
        }) : (0, WU.jsx)(Hp, {
          title: uU("smpShop:nothingToCollect"),
          children: uU("smpShop:nothingToCollectHint")
        }), (0, WU.jsx)(Hn, {
          count: gU.length
        }), gU.length > 0 ? (0, WU.jsx)("div", {
          className: "SmpList",
          children: gU.map((UU => {
            var tU, aU;
            let {
              key: gU,
              item: nU,
              meta: NU
            } = UU;
            return (0, WU.jsxs)("div", {
              className: "SmpRow",
              children: [(0, WU.jsx)(lp, {
                item: NU.item,
                amount: NU.quantity,
                tier: null !== (tU = null === (aU = nU.enchant) || void 0 === aU ? void 0 : aU.tier) && void 0 !== tU ? tU : null
              }), (0, WU.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, WU.jsx)("b", {
                  children: (0, WU.jsx)(Zp.c, {
                    text: nU.customTitle
                  })
                }), (0, WU.jsx)("small", {
                  children: uU("smpShop:timeLeft", {
                    time: dn(NU.expiresAt)
                  })
                })]
              }), (0, WU.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, WU.jsx)(Op, {
                  amount: NU.pricePerItem
                }), (0, WU.jsx)("small", {
                  children: uU("smpShop:each")
                })]
              }), (0, WU.jsx)(AU.W, {
                loading: pU(gU, nU),
                onClick: () => {
                  FU.act(gU)
                },
                children: uU("smpShop:cancel")
              })]
            }, gU)
          }))
        }) : (0, WU.jsx)(Hp, {
          title: uU("smpShop:noActiveListings"),
          children: uU("smpShop:noActiveListingsHint")
        })]
      })
    }

    function wn(UU) {
      let {
        done: uU,
        of: FU
      } = UU;
      return (0, WU.jsx)("span", {
        className: "SmpProgress",
        children: (0, WU.jsx)("i", {
          style: {
            width: `${Math.min(100,uU/Math.max(1,FU)*100)}%`
          }
        })
      })
    }

    function Yn(UU) {
      var uU, FU, tU;
      let {
        entry: aU,
        choice: gU,
        onChoose: pU
      } = UU;
      const {
        t: nU
      } = (0, NU.C)(), dU = qn(), {
        key: oU,
        item: KU,
        meta: xU
      } = aU, LU = "dropdown" === (null === (uU = KU.userInput) || void 0 === uU ? void 0 : uU.type) ? KU.userInput.dropdownOptions : [], eU = !0 === xU.processing, bU = null !== xU.creator && (xU.owned > 0 || eU), qU = bU && xU.owned > 0 ? An(LU) : [], CU = null === gU ? 0 : null !== (FU = null === (tU = qU.find((UU => UU.label === gU))) || void 0 === tU ? void 0 : tU.quantity) && void 0 !== FU ? FU : 0;
      return (0, WU.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, WU.jsx)(lp, {
          item: xU.item
        }), (0, WU.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, WU.jsx)("b", {
            children: (0, WU.jsx)(Zp.c, {
              text: KU.customTitle
            })
          }), (0, WU.jsxs)("small", {
            children: [(0, WU.jsx)(Op, {
              amount: xU.pricePerItem
            }), " ", nU("smpShop:each"), " \xb7", " ", null === xU.creator ? nU("smpShop:you") : (0, WU.jsx)(Zp.c, {
              text: [{
                entityName: xU.creator
              }]
            })]
          }), (0, WU.jsx)(wn, {
            done: xU.delivered,
            of: xU.wanted
          })]
        }), bU ? (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(wp, {
            options: qU.map((UU => {
              let {
                label: uU,
                quantity: FU,
                isAll: tU
              } = UU;
              return {
                value: uU,
                label: tU ? nU("smpShop:max", {
                  count: FU
                }) : String(FU)
              }
            })),
            value: gU,
            onChange: pU,
            ariaLabel: nU("smpShop:quantity")
          }), (0, WU.jsxs)(AU.w, {
            loading: dU.isPending(oU) || eU,
            disabled: null === gU,
            onClick: () => {
              dU.act(oU, gU)
            },
            children: [nU("smpShop:deliver"), " ", (0, WU.jsx)(Op, {
              amount: CU * xU.pricePerItem
            })]
          })]
        }) : (0, WU.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === xU.creator ? nU("smpShop:yourOrder") : nU("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Vn() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), FU = qn(), aU = null === (UU = FU.shopInfo[FU.categoryKey]) || void 0 === UU ? void 0 : UU.items, gU = pn(aU, "search"), pU = pn(aU, "creator"), nU = gn(aU, "order"), dU = pn(aU, "empty"), oU = Gn(gU, nU.length > 0 || null !== dU), [KU, xU] = (0, tU.useState)(!1), [LU, eU] = (0, tU.useState)({});
      return (0, WU.jsx)(yn, {
        browser: oU,
        recentLabel: uU("smpShop:recentOrders"),
        action: (0, WU.jsx)(AU.w, {
          onClick: () => {
            xU((UU => !UU))
          },
          children: uU("smpShop:createOrder")
        }),
        above: KU && (0, WU.jsx)(rn, {
          mode: "order",
          creator: pU,
          catalogue: oU.catalogue,
          names: oU.names,
          searching: oU.loading,
          prices: [],
          onPickItem: oU.searchFor,
          onClose: () => {
            xU(!1)
          }
        }),
        onBack: () => {
          xU(!1)
        },
        summary: nU.length > 0 && uU(1 === nU.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: nU.length,
          price: Rp(cn(nU, "max"))
        }),
        list: oU.loading ? (0, WU.jsx)(Tp, {}) : nU.length > 0 ? (0, WU.jsx)(Cn.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: nn,
          observerUpdateDeps: [nU.length],
          children: nU.map((UU => (0, WU.jsx)(Yn, {
            entry: UU,
            choice: Ln(UU.item, LU[UU.key]),
            onChoose: uU => {
              eU({
                ...LU,
                [UU.key]: uU
              })
            }
          }, UU.key)))
        }) : dU ? (0, WU.jsx)(mp, {
          entry: dU
        }) : (0, WU.jsx)(Tp, {
          count: 3
        })
      })
    }

    function Dn() {
      var UU;
      const {
        t: uU
      } = (0, NU.C)(), FU = qn(), tU = gn(null === (UU = FU.shopInfo[FU.categoryKey]) || void 0 === UU ? void 0 : UU.items, "myOrder");
      return 0 === tU.length ? (0, WU.jsx)("div", {
        className: "SmpScreen",
        children: (0, WU.jsx)(Hp, {
          title: uU("smpShop:noOrders"),
          children: uU("smpShop:noOrdersHint")
        })
      }) : (0, WU.jsx)("div", {
        className: "SmpScreen",
        children: (0, WU.jsx)("div", {
          className: "SmpList",
          children: tU.map((UU => {
            let {
              key: tU,
              item: aU,
              meta: gU
            } = UU;
            const pU = FU.isPending(tU) || !1 === aU.canBuy;
            return (0, WU.jsxs)("div", {
              className: "SmpRow",
              children: [(0, WU.jsx)(lp, {
                item: gU.item,
                amount: gU.collectable
              }), (0, WU.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, WU.jsx)("b", {
                  children: (0, WU.jsx)(Zp.c, {
                    text: aU.customTitle
                  })
                }), (0, WU.jsxs)("small", {
                  children: [(0, WU.jsx)(Op, {
                    amount: gU.pricePerItem
                  }), " ", uU("smpShop:each"), gU.collectable > 0 && ` \xb7 ${uU("smpShop:readyCount",{count:gU.collectable})}`]
                }), (0, WU.jsx)(wn, {
                  done: gU.delivered,
                  of: gU.wanted
                })]
              }), gU.collectable > 0 ? (0, WU.jsx)(AU.r, {
                loading: pU,
                onClick: () => {
                  FU.act(tU)
                },
                children: uU("smpShop:collectCount", {
                  count: gU.collectable
                })
              }) : (0, WU.jsx)(AU.W, {
                loading: pU,
                onClick: () => {
                  FU.act(tU)
                },
                children: uU("smpShop:cancel")
              })]
            }, tU)
          }))
        })
      })
    }
    const UN = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      uN = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function FN(UU, uU) {
      let FU = !1;
      const tU = {};
      for (const aU in UU) uU(aU, UU[aU]) ? tU[aU] = UU[aU] : FU = !0;
      return FU ? tU : UU
    }

    function tN(UU) {
      var uU, FU, aU, gU;
      const {
        show: dU,
        shopInfo: AU,
        selectedCategoryKey: oU
      } = UU, {
        t: KU
      } = (0, NU.C)(), xU = null !== oU && void 0 !== oU ? oU : "", LU = an(AU, xU), eU = null === (uU = AU[xU]) || void 0 === uU ? void 0 : uU.items, bU = null !== LU, [qU, CU] = (0, tU.useState)({}), [vU, iU] = (0, tU.useState)([]), [sU, GU] = (0, tU.useState)(!1), [PU, hU] = (0, tU.useState)(null), [, EU] = (0, tU.useState)(0), yU = (0, tU.useRef)(0), cU = (0, tU.useRef)({}), zU = (0, tU.useRef)({
        items: eU,
        pending: qU,
        shopInfo: AU,
        active: bU,
        show: dU,
        canAfford: UU.canAfford,
        buy: UU.buy
      });
      zU.current = {
        items: eU,
        pending: qU,
        shopInfo: AU,
        active: bU,
        show: dU,
        canAfford: UU.canAfford,
        buy: UU.buy
      };
      const JU = (0, tU.useCallback)((UU => {
        yU.current++;
        const uU = yU.current;
        iU((FU => [{
          id: uU,
          text: UU
        }, ...FU].slice(0, 8))), hU(uU)
      }), []);
      (0, tU.useEffect)((() => {
        if (null === PU) return;
        const UU = setTimeout((() => {
          hU(null)
        }), Mp.e);
        return () => {
          clearTimeout(UU)
        }
      }), [PU]), (0, tU.useEffect)((() => {
        const uU = UU.message;
        if (!uU) return;
        const {
          shopInfo: FU,
          active: tU,
          items: aU
        } = zU.current, gU = null !== uU.categoryKey ? null !== an(FU, uU.categoryKey) : tU;
        (gU || tU) && JU(uU.text), gU && CU((UU => FN(UU, (UU => {
          var uU, FU;
          return !UN.has(null === aU || void 0 === aU || null === (uU = aU[UU]) || void 0 === uU || null === (FU = uU.smp) || void 0 === FU ? void 0 : FU.kind)
        }))))
      }), [UU.message, JU]), (0, tU.useEffect)((() => {
        CU((UU => FN(UU, ((UU, uU) => en(null === eU || void 0 === eU ? void 0 : eU[UU]) === uU.snapshot))))
      }), [AU, eU]);
      const SU = Object.keys(qU).length > 0;
      (0, tU.useEffect)((() => {
        if (!SU) return;
        const UU = setInterval((() => {
          const {
            pending: UU,
            items: uU,
            show: FU
          } = zU.current;
          if (!FU) return;
          EU((UU => UU + 1));
          const tU = Date.now(),
            aU = Object.keys(UU).filter((FU => tU - UU[FU].at >= 12e3 && en(null === uU || void 0 === uU ? void 0 : uU[FU]) === UU[FU].snapshot));
          if (0 === aU.length) return;
          const gU = aU.some((FU => {
            var tU, aU;
            return "search" !== (null === uU || void 0 === uU || null === (tU = uU[FU]) || void 0 === tU || null === (aU = tU.smp) || void 0 === aU ? void 0 : aU.kind) || UU[FU].resend
          }));
          for (const pU of aU) cU.current[pU] = tU;
          CU((UU => FN(UU, (UU => !aU.includes(UU))))), gU && JU(KU("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(UU)
        }
      }), [SU]), (0, tU.useEffect)((() => {
        CU({})
      }), [xU]), (0, tU.useEffect)((() => {
        dU || GU(!1)
      }), [dU]);
      const ZU = (0, tU.useCallback)((function(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: tU,
            pending: aU,
            canAfford: gU,
            buy: pU
          } = zU.current, nU = null === tU || void 0 === tU ? void 0 : tU[UU];
          if (!nU || UU in aU || !1 === nU.canBuy) return !1;
          if (!gU(nU, (0, hp.b)(nU, uU))) return !1;
          pU(UU, nU, uU);
          const NU = {
            snapshot: en(nU),
            at: Date.now(),
            resend: FU
          };
          return zU.current.pending = {
            ...zU.current.pending,
            [UU]: NU
          }, CU((uU => ({
            ...uU,
            [UU]: NU
          }))), !0
        }), []),
        jU = (0, tU.useMemo)((() => ({
          shopInfo: AU,
          categoryKey: xU,
          canAfford: UU.canAfford,
          isPending: UU => UU in qU,
          gaveUpAt: UU => {
            var uU;
            return null !== (uU = cU.current[UU]) && void 0 !== uU ? uU : 0
          },
          act: ZU,
          notify: JU
        })), [AU, xU, UU.canAfford, qU, ZU, JU]),
        QU = Math.min(...Object.values(qU).map((UU => UU.at))),
        rU = SU && Date.now() - QU > 1500,
        IU = vU.length > 1,
        kU = null !== (FU = null === (aU = AU[xU]) || void 0 === aU ? void 0 : aU.customTitle) && void 0 !== FU ? FU : xU,
        BU = null === (gU = AU[xU]) || void 0 === gU ? void 0 : gU.description;
      let MU = null;
      return "market" === LU ? MU = (0, WU.jsx)(In, {}) : "sell" === LU ? MU = (0, WU.jsx)(Mn, {}) : "collect" === LU ? MU = (0, WU.jsx)(mn, {}) : "orders" === LU ? MU = (0, WU.jsx)(Vn, {}) : "myOrders" === LU && (MU = (0, WU.jsx)(Dn, {})), (0, WU.jsx)(bn.Provider, {
        value: jU,
        children: (0, WU.jsx)("div", {
          className: "SmpShopHost",
          hidden: !bU,
          children: (0, WU.jsxs)("div", {
            className: "SmpShop",
            children: [(0, WU.jsx)("header", {
              className: "SmpHeader",
              children: (0, WU.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, WU.jsxs)("h2", {
                  children: [LU && (0, WU.jsx)(nU.c, {
                    name: uN[LU]
                  }), KU(kU)]
                }), BU && (0, WU.jsx)("p", {
                  children: (0, WU.jsx)(Zp.c, {
                    text: BU
                  })
                })]
              })
            }), (0, WU.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: dU && MU
            }), (0, WU.jsxs)("button", {
              type: "button",
              className: pU()("SmpStatus", {
                SmpStatusWaiting: SU,
                SmpStatusFresh: !SU && null !== PU,
                SmpStatusHasHistory: IU
              }),
              "aria-live": "polite",
              "aria-expanded": IU ? sU : void 0,
              onClick: () => {
                IU && GU((UU => !UU))
              },
              children: [SU ? (0, WU.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, WU.jsx)(Yp, {}), KU(rU ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : vU[0] ? (0, WU.jsx)("span", {
                className: "SmpStatusText",
                children: (0, WU.jsx)(Zp.c, {
                  text: vU[0].text
                })
              }, vU[0].id) : (0, WU.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: KU("smpShop:ready")
              }), IU && (0, WU.jsx)("small", {
                children: KU("smpShop:recentMessages", {
                  count: vU.length
                })
              })]
            }), sU && IU && (0, WU.jsx)("div", {
              className: "SmpStatusHistory",
              children: vU.map((UU => (0, WU.jsx)("div", {
                children: (0, WU.jsx)(Zp.c, {
                  text: UU.text
                })
              }, UU.id)))
            })]
          })
        })
      })
    }
    var aN = FU(2430),
      gN = FU(36764);
    const pN = "\x1floadout";

    function nN(UU) {
      const uU = [];
      for (const FU in UU) {
        const tU = UU[FU].loadout;
        tU && uU.push({
          categoryKey: FU,
          config: tU
        })
      }
      return uU.sort(((UU, uU) => NN(UU.config) - NN(uU.config)))
    }

    function NN(UU) {
      return "gun" === UU.slot ? 0 : UU.tier
    }

    function dN(UU) {
      const uU = [];
      for (const FU of (0, Mp.n)(UU)) UU[FU].loadout ? uU.includes(pN) || uU.push(pN) : uU.push(FU);
      return uU
    }

    function AN(UU, uU) {
      const FU = [];
      for (const tU in UU) {
        const aU = UU[tU].loadout;
        (null === aU || void 0 === aU ? void 0 : aU.kind) === uU && FU.push({
          key: tU,
          item: UU[tU],
          meta: aU
        })
      }
      return FU.sort(((UU, uU) => {
        const FU = WN(UU.meta) - WN(uU.meta);
        return 0 !== FU ? FU : UU.meta.free !== uU.meta.free ? UU.meta.free ? -1 : 1 : UU.key.localeCompare(uU.key)
      }))
    }
    const oN = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function WN(UU) {
      return "gun" === UU.kind ? oN.indexOf(UU.gunClass) : 0
    }
    const KN = ["damage", "fireRate", "accuracy"];

    function xN(UU, uU) {
      var FU, tU, aU;
      const gU = gN.e[UU];
      if (!gU) return null;
      const pU = {
        ...gU,
        ...uU
      };
      return {
        damage: pU.damage * (null !== (FU = pU.shotPelletCount) && void 0 !== FU ? FU : 1),
        fireRate: LN(pU.fireRate, null !== (tU = pU.burstCount) && void 0 !== tU ? tU : 1, null !== (aU = pU.burstDelay) && void 0 !== aU ? aU : 0),
        accuracy: -(pU.altInaccuracyStanding + pU.altInaccuracyFromShot),
        clipSize: pU.clipSize
      }
    }

    function LN(UU, uU, FU) {
      return 6e4 * uU / (6e4 / UU + (uU - 1) * FU)
    }

    function eN(UU, uU, FU, tU) {
      if ("accuracy" !== UU) return FU <= 0 ? 1 : uU / FU;
      const aU = Math.sqrt(-tU) - Math.sqrt(-FU);
      return aU <= 0 ? 1 : 1 - (Math.sqrt(-uU) - Math.sqrt(-FU)) / aU * .94
    }

    function bN(UU) {
      let {
        iconName: uU
      } = UU;
      return sU.gameBridge.lookup("isItemName", uU) ? (0, WU.jsx)(cp.e, {
        itemName: uU,
        amount: 1
      }) : (0, WU.jsx)(nU.c, {
        name: uU,
        className: "2x"
      })
    }

    function qN(UU) {
      let {
        currency: uU,
        className: FU,
        iconRef: tU
      } = UU;
      return (0, WU.jsx)("span", {
        ref: tU,
        className: FU,
        style: {
          color: uU.iconColour
        },
        children: (0, WU.jsx)(bN, {
          iconName: uU.icon
        })
      })
    }
    const CN = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function vN(UU) {
      let {
        entry: uU,
        stats: FU,
        bars: tU,
        compared: aU,
        buy: gU,
        canAfford: dU,
        currency: AU
      } = UU;
      const {
        t: oU
      } = (0, NU.C)(), {
        meta: KU
      } = uU;
      return (0, WU.jsxs)("div", {
        className: pU()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: KU.equipped,
          LoadoutCardLocked: !KU.unlocked
        }),
        children: [!KU.unlocked && (0, WU.jsx)(nU.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, WU.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, WU.jsx)(cp.e, {
            itemName: KU.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, WU.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, WU.jsx)("b", {
            children: uU.key
          }), (0, WU.jsxs)("small", {
            children: [oU(CN[KU.gunClass]), FU && (0, WU.jsxs)(WU.Fragment, {
              children: [" \xb7 ", oU("loadoutShop:rounds", {
                count: FU.clipSize
              })]
            })]
          })]
        }), FU && tU && (0, WU.jsx)("div", {
          className: "LoadoutStats",
          children: KN.map((UU => {
            const uU = aU ? function(UU, uU) {
              const FU = Math.max(Math.abs(UU), Math.abs(uU), 1);
              return Math.abs(UU - uU) / FU < .05 ? null : UU > uU ? "better" : "worse"
            }(FU[UU], aU[UU]) : null;
            return (0, WU.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, WU.jsx)("span", {
                children: oU(`loadoutShop:${UU}`)
              }), (0, WU.jsx)("div", {
                className: "LoadoutBar",
                children: (0, WU.jsx)("i", {
                  className: pU()({
                    LoadoutBarBetter: "better" === uU,
                    LoadoutBarWorse: "worse" === uU
                  }),
                  style: {
                    width: 100 * tU[UU] + "%"
                  }
                })
              })]
            }, UU)
          }))
        }), (0, WU.jsx)(sN, {
          entry: uU,
          buy: gU,
          canAfford: dU,
          currency: AU
        })]
      })
    }

    function iN(UU) {
      let {
        entry: uU,
        buy: FU,
        canAfford: tU,
        currency: aU
      } = UU;
      const {
        meta: gU
      } = uU;
      return (0, WU.jsxs)("div", {
        className: pU()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: gU.equipped,
          LoadoutCardLocked: !gU.unlocked
        }),
        children: [!gU.unlocked && (0, WU.jsx)(nU.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, WU.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, WU.jsx)(nU.c, {
            name: gU.icon
          })
        }), (0, WU.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, WU.jsx)("b", {
            children: uU.key
          }), (0, WU.jsx)("small", {
            children: gU.description
          })]
        }), (0, WU.jsx)(sN, {
          entry: uU,
          buy: FU,
          canAfford: tU,
          currency: aU
        })]
      })
    }

    function sN(UU) {
      let {
        entry: uU,
        buy: FU,
        canAfford: tU,
        currency: aU
      } = UU;
      const {
        t: gU
      } = (0, NU.C)(), {
        meta: dU,
        item: oU
      } = uU, KU = () => {
        FU(uU.key, oU)
      };
      return (0, WU.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [dU.equipped && (0, WU.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, WU.jsx)(nU.c, {
            name: "check"
          }), gU("loadoutShop:equipped")]
        }), dU.unlocked && !dU.equipped && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)("span", {
            className: "LoadoutCardState",
            children: dU.free ? gU("loadoutShop:free") : gU("loadoutShop:owned")
          }), (0, WU.jsx)(AU.f, {
            className: "LoadoutCardButton",
            disabled: !tU,
            onClick: KU,
            children: gU("loadoutShop:equip")
          })]
        }), !dU.unlocked && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsxs)("span", {
            className: pU()("LoadoutPrice", {
              LoadoutPriceShort: !tU
            }),
            children: [aU && (0, WU.jsx)(qN, {
              currency: aU,
              className: "LoadoutPriceIcon"
            }), oU.cost]
          }), (0, WU.jsx)(AU.r, {
            className: "LoadoutCardButton",
            disabled: !tU,
            onClick: KU,
            children: gU("loadoutShop:unlock")
          })]
        })]
      })
    }

    function GN(UU) {
      let {
        shopInfo: uU,
        selectedCategoryKey: FU,
        selectCategory: aU,
        buy: gU,
        canAfford: pU,
        currencyAmounts: nU
      } = UU;
      const {
        t: dU
      } = (0, NU.C)(), AU = nN(uU), {
        loadout: oU,
        items: KU
      } = uU[FU], xU = UU => pU(UU, (0, hp.b)(UU, null)), LU = {
        buy: (UU, uU) => {
          xU(uU) && gU(UU, uU)
        },
        affordable: xU,
        currencyAmounts: nU
      };
      return (0, WU.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, WU.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, WU.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, WU.jsx)("h2", {
              children: dU("loadoutShop:title")
            }), (0, WU.jsx)("p", {
              children: dU("loadoutShop:subtitle")
            })]
          }), (0, WU.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: AU.map((UU => {
              var gU, pU;
              const {
                config: NU
              } = UU;
              return (0, WU.jsxs)(tU.Fragment, {
                children: ["perk" === NU.slot && (0, WU.jsx)(hN, {
                  points: NU.points,
                  reached: (null !== (gU = null === nU || void 0 === nU || null === (pU = nU[NU.pointsCurrency]) || void 0 === pU ? void 0 : pU.amount) && void 0 !== gU ? gU : 0) >= NU.points
                }), (0, WU.jsx)(EN, {
                  slot: UU,
                  items: uU[UU.categoryKey].items,
                  selected: UU.categoryKey === FU,
                  onClick: () => {
                    aU(UU.categoryKey)
                  }
                })]
              }, UU.categoryKey)
            }))
          }), (0, WU.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === oU || void 0 === oU ? void 0 : oU.slot) && (0, WU.jsx)(cN, {
              items: KU,
              ...LU
            }), "perk" === (null === oU || void 0 === oU ? void 0 : oU.slot) && (0, WU.jsxs)(WU.Fragment, {
              children: [(0, WU.jsx)("p", {
                className: "LoadoutPickerNote",
                children: dU("loadoutShop:tierPicker", {
                  tier: oU.tier,
                  points: oU.points
                })
              }), (0, WU.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: AN(KU, "perk").map((UU => (0, WU.jsx)(iN, {
                  entry: UU,
                  buy: LU.buy,
                  canAfford: xU(UU.item),
                  currency: PN(nU, UU.item)
                }, UU.key)))
              })]
            })]
          })]
        })
      })
    }

    function PN(UU, uU) {
      return uU.currency ? null === UU || void 0 === UU ? void 0 : UU[uU.currency] : void 0
    }

    function hN(UU) {
      let {
        points: uU,
        reached: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return (0, WU.jsxs)("div", {
        className: pU()("LoadoutStep", {
          LoadoutStepReached: FU
        }),
        title: tU("loadoutShop:pointsTooltip", {
          points: uU
        }),
        children: [(0, WU.jsx)(nU.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, WU.jsxs)("span", {
          children: [FU && (0, WU.jsx)(nU.c, {
            name: "check"
          }), tU("loadoutShop:points", {
            points: uU
          })]
        })]
      })
    }

    function EN(UU) {
      let {
        slot: uU,
        items: FU,
        selected: tU,
        onClick: aU
      } = UU;
      const {
        t: gU
      } = (0, NU.C)(), {
        config: dU
      } = uU, AU = "gun" === dU.slot ? yN(AN(FU, "gun")) : yN(AN(FU, "perk")), oU = "gun" === dU.slot ? gU("loadoutShop:gun") : gU("loadoutShop:tier", {
        tier: dU.tier
      });
      return (0, WU.jsxs)("button", {
        type: "button",
        className: pU()("LoadoutSlot", {
          LoadoutSlotSelected: tU,
          LoadoutSlotEmpty: !AU
        }),
        "data-pad-tab": !0,
        "data-pad-selected": tU ? "true" : void 0,
        "aria-pressed": tU,
        onClick: aU,
        children: [(0, WU.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === AU || void 0 === AU ? void 0 : AU.meta.kind) && (0, WU.jsx)(cp.e, {
            itemName: AU.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === AU || void 0 === AU ? void 0 : AU.meta.kind) && (0, WU.jsx)(nU.c, {
            name: AU.meta.icon
          }), !AU && (0, WU.jsx)(nU.c, {
            name: "plus"
          })]
        }), (0, WU.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, WU.jsx)("small", {
            children: oU
          }), (0, WU.jsx)("b", {
            children: AU ? AU.key : gU("gun" === dU.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function yN(UU) {
      var uU;
      return null !== (uU = UU.find((UU => UU.meta.equipped))) && void 0 !== uU ? uU : null
    }

    function cN(UU) {
      let {
        items: uU,
        buy: FU,
        affordable: tU,
        currencyAmounts: aU
      } = UU;
      const {
        t: gU
      } = (0, NU.C)(), pU = AN(uU, "gun"), nU = yN(pU), dU = {};
      for (const {
          meta: NU
        }
        of pU) {
        const UU = aN.d.get(`${NU.gun}GunStats`),
          uU = xN(NU.gun, UU);
        uU && (dU[NU.gun] = uU)
      }
      const AU = function(UU) {
          const uU = {},
            FU = {};
          for (const aU of KN) {
            uU[aU] = -1 / 0, FU[aU] = 1 / 0;
            for (const tU in UU) uU[aU] = Math.max(uU[aU], UU[tU][aU]), FU[aU] = Math.min(FU[aU], UU[tU][aU])
          }
          const tU = {};
          for (const aU in UU) {
            tU[aU] = {};
            for (const gU of KN) tU[aU][gU] = Math.max(.06, eN(gU, UU[aU][gU], uU[gU], FU[gU]))
          }
          return tU
        }(dU),
        oU = nU ? dU[nU.meta.gun] : void 0,
        [KU, xU] = gU("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, WU.jsxs)(WU.Fragment, {
        children: [nU && (0, WU.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [KU, (0, WU.jsx)("b", {
            className: "LoadoutGold",
            children: nU.key
          }), xU]
        }), (0, WU.jsx)("div", {
          className: "LoadoutGunGrid",
          children: pU.map((UU => (0, WU.jsx)(vN, {
            entry: UU,
            stats: dU[UU.meta.gun],
            bars: AU[UU.meta.gun],
            compared: UU.meta.equipped ? void 0 : oU,
            buy: FU,
            canAfford: tU(UU.item),
            currency: PN(aU, UU.item)
          }, UU.key)))
        })]
      })
    }
    var zN = FU(2436),
      JN = FU(2155);
    const SN = (0, tU.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var ZN = FU(5415),
      jN = FU(36771),
      QN = FU(36776);

    function rN(UU) {
      let {
        scrollerRef: uU
      } = UU;
      const FU = (0, tU.useRef)(null),
        aU = (0, tU.useRef)(null);
      (0, tU.useEffect)((() => {
        const UU = uU.current,
          tU = FU.current,
          gU = aU.current;
        if (!UU || !tU || !gU) return;
        const pU = () => {
          const uU = UU.clientHeight / Math.max(1, UU.scrollHeight);
          tU.classList.toggle("BedwarsShopScrollbarIdle", UU.scrollHeight - UU.clientHeight <= 1);
          const FU = Math.max(28, Math.round(tU.clientHeight * Math.min(1, uU))),
            aU = Math.max(1, UU.scrollHeight - UU.clientHeight);
          gU.style.height = `${FU}px`, gU.style.transform = `translateY(${Math.round((tU.clientHeight-FU)*UU.scrollTop/aU)}px)`
        };
        pU(), UU.addEventListener("scroll", pU, {
          passive: !0
        });
        const nU = new ResizeObserver(pU);
        return nU.observe(UU), UU.firstElementChild && nU.observe(UU.firstElementChild), () => {
          UU.removeEventListener("scroll", pU), nU.disconnect()
        }
      }), [uU]);
      return (0, WU.jsx)("div", {
        ref: FU,
        className: "BedwarsShopScrollbar",
        onPointerDown: UU => {
          const FU = uU.current,
            tU = aU.current;
          if (!FU || !tU || UU.target !== UU.currentTarget) return;
          const gU = UU.clientY < tU.getBoundingClientRect().top;
          FU.scrollBy({
            top: (gU ? -1 : 1) * FU.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, WU.jsx)("div", {
          ref: aU,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: UU => {
            const tU = uU.current,
              gU = FU.current,
              pU = aU.current;
            if (!tU || !gU || !pU) return;
            UU.preventDefault(), UU.stopPropagation(), pU.setPointerCapture(UU.pointerId);
            const nU = UU.clientY,
              NU = tU.scrollTop,
              dU = (tU.scrollHeight - tU.clientHeight) / Math.max(1, gU.clientHeight - pU.offsetHeight),
              AU = UU => {
                tU.scrollTop = NU + (UU.clientY - nU) * dU
              },
              oU = () => {
                pU.removeEventListener("pointermove", AU), pU.removeEventListener("pointerup", oU), pU.removeEventListener("pointercancel", oU)
              };
            pU.addEventListener("pointermove", AU), pU.addEventListener("pointerup", oU), pU.addEventListener("pointercancel", oU)
          }
        })
      })
    }
    var IN = FU(36780);

    function kN(UU) {
      let {
        item: uU,
        state: FU,
        currency: tU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)();
      if ("done" === FU || "lost" === FU) {
        var gU;
        const UU = null === (gU = uU.bedwars) || void 0 === gU ? void 0 : gU.tiers,
          tU = void 0 !== UU && UU.owned >= UU.total;
        return (0, WU.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, WU.jsx)(nU.c, {
            name: "done" === FU ? "check" : "xmark"
          }), tU && aU("bedwarsShop:max"), !tU && uU.buyButtonText && (0, WU.jsx)(Zp.c, {
            text: uU.buyButtonText
          })]
        })
      }
      return (0, WU.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [tU && (0, WU.jsx)(qN, {
          currency: tU,
          className: "BedwarsTilePriceIcon"
        }), (0, WU.jsx)("b", {
          children: (0, hp.b)(uU, null)
        }), "short" === FU && (0, WU.jsx)(nU.c, {
          name: "lock"
        })]
      })
    }

    function BN(UU) {
      var uU, FU, aU, gU, NU;
      let {
        itemKey: dU,
        keyCode: AU,
        touch: oU,
        item: KU,
        state: xU,
        currency: LU,
        waiting: eU,
        actions: bU
      } = UU;
      const qU = (0, tU.useRef)(null),
        CU = (0, tU.useRef)({
          itemKey: dU,
          state: xU,
          actions: bU
        });
      CU.current = {
        itemKey: dU,
        state: xU,
        actions: bU
      };
      const vU = (0, tU.useRef)(null),
        iU = (0, tU.useRef)(0),
        sU = (0, tU.useRef)(0),
        GU = (0, tU.useRef)(null),
        PU = (0, tU.useRef)(!1),
        hU = !0 === (null === (uU = KU.bedwars) || void 0 === uU ? void 0 : uU.stackable),
        EU = () => {
          var UU, uU;
          window.clearTimeout(iU.current), window.clearInterval(sU.current), null === (UU = GU.current) || void 0 === UU || UU.abort(), GU.current = null, vU.current = null, null === (uU = qU.current) || void 0 === uU || uU.classList.remove("BedwarsTileHolding")
        };
      (0, tU.useEffect)((() => EU), []);
      return (0, WU.jsxs)("button", {
        ref: qU,
        type: "button",
        className: pU()("BedwarsTile", `BedwarsTile-${xU}`),
        "aria-disabled": "done" === xU || "lost" === xU || void 0,
        "data-pad-repeat": null !== (FU = (0, Ip.d)(KU)) && void 0 !== FU ? FU : void 0,
        "data-pad-repeat-wait": eU || void 0,
        onPointerDown: UU => {
          if (UU.button > 0 || (0, rp.p)(UU.nativeEvent)) return;
          EU(), PU.current = !1, vU.current = {
            x: UU.clientX,
            y: UU.clientY
          };
          const uU = "mouse" !== UU.pointerType;
          iU.current = window.setTimeout((() => {
            (UU => {
              const uU = qU.current;
              if (!vU.current || !uU) return;
              const FU = hU && "buy" === CU.current.state;
              if ((FU || UU) && (PU.current = !0, UU && CU.current.actions.showTip(CU.current.itemKey, uU), FU && CU.current.actions.attempt(CU.current.itemKey, uU, !1))) {
                uU.classList.add("BedwarsTileHolding");
                const UU = new AbortController;
                window.addEventListener("pointerdown", EU, {
                  capture: !0,
                  signal: UU.signal
                }), window.addEventListener("blur", EU, {
                  signal: UU.signal
                }), document.addEventListener("visibilitychange", EU, {
                  signal: UU.signal
                }), GU.current = UU;
                let FU = 0;
                sU.current = window.setInterval((() => {
                  (++FU > 16 || !CU.current.actions.attempt(CU.current.itemKey, uU, !0)) && EU()
                }), 250)
              }
            })(uU)
          }), 380)
        },
        onPointerMove: UU => {
          const uU = vU.current;
          !uU || PU.current || (0, vp.b)(uU, UU) || window.clearTimeout(iU.current)
        },
        onPointerUp: EU,
        onPointerCancel: EU,
        onPointerLeave: UU => {
          EU(), "mouse" === UU.pointerType && bU.showTip(null, null)
        },
        onPointerEnter: UU => {
          "mouse" === UU.pointerType && qU.current && bU.showTip(dU, qU.current)
        },
        onContextMenu: UU => {
          UU.preventDefault()
        },
        onClick: UU => {
          const uU = PU.current && UU.detail > 0;
          UU.detail > 0 && (PU.current = !1), uU || qU.current && bU.attempt(dU, qU.current, !1)
        },
        children: [(AU || oU || KU.badge) && (0, WU.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [AU && (0, WU.jsx)(da.d, {
            keyCode: AU,
            padHidesKey: !0
          }), oU && (0, WU.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: UU => {
              UU.stopPropagation()
            },
            onClick: UU => {
              UU.stopPropagation(), bU.showTip(dU, qU.current)
            },
            children: (0, WU.jsx)(nU.c, {
              name: "circle-info"
            })
          }), KU.badge && (0, WU.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, WU.jsx)(Zp.c, {
              text: KU.badge.text
            })
          })]
        }), (null === (aU = KU.bedwars) || void 0 === aU ? void 0 : aU.tiers) && (0, WU.jsx)(IN.b, {
          owned: KU.bedwars.tiers.owned,
          total: KU.bedwars.tiers.total
        }), (0, WU.jsxs)("span", {
          className: "BedwarsTileArt",
          children: [KU.image && (0, WU.jsx)(Jp, {
            item: KU
          }), (null !== (gU = KU.amount) && void 0 !== gU ? gU : 0) > 1 && (0, WU.jsx)("b", {
            className: "BedwarsTileAmount",
            children: KU.amount
          })]
        }), (0, WU.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, WU.jsx)(Zp.c, {
            text: null !== (NU = KU.customTitle) && void 0 !== NU ? NU : dU
          })
        }), (0, WU.jsx)(kN, {
          item: KU,
          state: xU,
          currency: LU
        })]
      })
    }
    var MN = FU(36794),
      XN = FU(36783),
      RN = FU(36788);

    function fN(UU) {
      let {
        currencyAmounts: uU,
        fx: FU,
        onFxEnd: tU
      } = UU;
      return (0, WU.jsx)("div", {
        className: "BedwarsShopWallet",
        children: uU && lN(Object.keys(uU)).map((UU => {
          const aU = uU[UU];
          return aU.hidden ? null : (0, WU.jsx)(ON, {
            currency: UU,
            info: aU,
            fx: FU.filter((uU => uU.currency === UU)),
            onFxEnd: tU
          }, UU)
        }))
      })
    }

    function lN(UU) {
      const uU = UU => {
        const uU = RN.d.indexOf(UU);
        return -1 === uU ? RN.d.length : uU
      };
      return [...UU].sort(((UU, FU) => uU(UU) - uU(FU)))
    }

    function ON(UU) {
      var uU;
      let {
        currency: FU,
        info: aU,
        fx: gU,
        onFxEnd: nU
      } = UU;
      const NU = (0, tU.useRef)(null),
        dU = (0, tU.useRef)(null);
      (0, XN.g)(FU, dU);
      const AU = (0, XN.h)(FU, aU.amount),
        oU = null === (uU = gU.findLast((UU => null === UU.amount))) || void 0 === uU ? void 0 : uU.id;
      return (0, tU.useEffect)((() => {
        var UU;
        void 0 !== oU && (null === (UU = NU.current) || void 0 === UU || UU.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [oU]), (0, WU.jsxs)("span", {
        ref: NU,
        className: pU()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === AU
        }),
        title: FU,
        children: [(0, WU.jsx)(qN, {
          currency: aU,
          className: "BedwarsShopChipIcon",
          iconRef: dU
        }), (0, WU.jsx)("b", {
          children: (0, MN.d)(AU, 4)
        }), gU.map((UU => (0, WU.jsx)("i", {
          className: null === UU.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            nU(UU.id)
          },
          children: null !== UU.amount && `-${UU.amount}`
        }, UU.id)))]
      })
    }

    function TN(UU) {
      let {
        entry: uU,
        actions: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)(), {
        stat: aU,
        itemKey: gU,
        prices: dU,
        owned: AU,
        item: oU,
        state: KU,
        currency: xU
      } = uU;
      return (0, WU.jsxs)("div", {
        className: "BedwarsBoardStat",
        children: [(0, WU.jsxs)("div", {
          className: "BedwarsBoardStatHead",
          children: [(0, WU.jsx)("span", {
            className: "BedwarsBoardStatArt",
            children: oU.image && (0, WU.jsx)(Jp, {
              item: oU
            })
          }), (0, WU.jsx)("b", {
            children: tU(`bedwarsShop:${aU}`)
          }), "done" === KU && (0, WU.jsx)("em", {
            children: tU("bedwarsShop:max")
          })]
        }), (0, WU.jsx)("div", {
          className: "BedwarsBoardSteps",
          style: {
            "--bwSteps": dU.length
          },
          children: dU.map(((UU, uU) => {
            const tU = uU < AU,
              aU = uU === AU;
            return (0, WU.jsxs)("button", {
              type: "button",
              className: pU()("BedwarsBoardStep", {
                BedwarsBoardStepOwned: tU,
                [`BedwarsBoardStep-${KU}`]: aU
              }),
              disabled: !aU,
              onClick: UU => {
                FU.attempt(gU, UU.currentTarget, !1)
              },
              children: [(0, WU.jsx)("b", {
                children: (0, OU.P)(uU + 1)
              }), (0, WU.jsxs)("span", {
                className: "BedwarsBoardStepPrice",
                children: [tU && (0, WU.jsx)(nU.c, {
                  name: "check"
                }), !tU && xU && (0, WU.jsx)(qN, {
                  currency: xU,
                  className: "BedwarsBoardStepIcon"
                }), !tU && UU, aU && "short" === KU && (0, WU.jsx)(nU.c, {
                  name: "lock"
                })]
              })]
            }, uU)
          }))
        }), (0, WU.jsx)("div", {
          className: "BedwarsBoardStatText",
          children: (0, WU.jsx)(Zp.c, {
            text: oU.description
          })
        })]
      })
    }
    const HN = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      mN = new Map([
        [zN.j, "shield-halved"],
        [zN.n, "gavel"],
        [zN.o, "hammer"]
      ]),
      wN = ["upgrades", "luckyUpgrades"],
      YN = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function VN(UU) {
      var uU, FU, aU;
      const {
        shopInfo: gU,
        selectedCategoryKey: AU,
        selectCategory: KU,
        canAfford: xU,
        currencyAmounts: LU,
        awaitingPurchase: eU,
        message: bU,
        renderCategoryRows: qU,
        manageLobby: CU
      } = UU, {
        t: vU
      } = (0, NU.C)(), {
        isTouchScreen: iU
      } = (0, cU.m)(["isTouchScreen"]), sU = !0 === (null === (uU = (0, QN.f)()) || void 0 === uU ? void 0 : uU.goldDot), GU = (0, tU.useContext)(SN), PU = (0, VF.m)(oU.e) ? jN.c : jN.e, hU = (0, jN.u)(gU, PU), EU = hU > PU.maxRows, yU = (0, tU.useRef)(null), zU = (0, tU.useRef)(0), [JU, SU] = (0, tU.useState)(null), [ZU, jU] = (0, tU.useState)([]), [QU, rU] = (0, tU.useState)([]), IU = (0, jN.i)(gU), kU = null === (FU = IU.find((UU => UU.categoryKey === AU))) || void 0 === FU ? void 0 : FU.tab, BU = null === kU, MU = gU[AU].items, XU = (0, jN.k)(MU), RU = UU => xU(UU, (0, hp.b)(UU, null)), fU = UU => UU.currency ? null === LU || void 0 === LU ? void 0 : LU[UU.currency] : void 0, lU = (0, tU.useRef)({
        props: UU,
        items: MU,
        selectedTab: kU
      });
      lU.current = {
        props: UU,
        items: MU,
        selectedTab: kU
      }, (0, tU.useEffect)((() => {
        var UU;
        null === (UU = yU.current) || void 0 === UU || UU.scrollTo({
          top: 0
        }), SU(null)
      }), [AU]), (0, ZN.b)((UU => !iU && YN.includes(UU.code) && !UU.ctrlKey && !UU.altKey && !UU.metaKey && !(0, JN.isTypingInInput)()), (UU => {
        var uU, FU;
        (UU.stopPropagation(), UU.repeat) || (null === (uU = yU.current) || void 0 === uU || null === (FU = uU.querySelectorAll(".BedwarsShopGrid > .BedwarsTile")[YN.indexOf(UU.code)]) || void 0 === FU || FU.click())
      }));
      const OU = UU => {
          jU((uU => [...uU, UU]))
        },
        TU = {
          attempt: (UU, uU, FU) => {
            const {
              props: tU,
              items: aU,
              selectedTab: gU
            } = lU.current, pU = aU[UU];
            if (!pU) return !1;
            if (FU && tU.awaitingPurchase) return !0;
            const nU = (0, hp.b)(pU, null),
              NU = (0, jN.A)(pU, tU.canAfford(pU, nU));
            if ("buy" !== NU) return uU.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === NU && pU.currency && OU({
              id: zU.current++,
              currency: pU.currency,
              amount: null
            }), !1;
            tU.buy(UU, pU), uU.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), pU.currency && nU > 0 && OU({
              id: zU.current++,
              currency: pU.currency,
              amount: nU
            });
            const dU = uU.querySelector(".BedwarsTileArt");
            if (dU && gU && !wN.includes(gU)) {
              const UU = dU.getBoundingClientRect(),
                uU = Math.min(UU.width, UU.height),
                FU = {
                  id: zU.current++,
                  item: pU,
                  left: UU.left + (UU.width - uU) / 2,
                  top: UU.top + (UU.height - uU) / 2,
                  size: uU,
                  drop: window.innerHeight - UU.top
                };
              rU((UU => [...UU, FU]))
            }
            return !0
          },
          showTip: (UU, uU) => {
            if (null === UU || null === uU) return void SU(null);
            const FU = uU.getBoundingClientRect();
            SU({
              itemKey: UU,
              left: FU.left + FU.width / 2,
              top: FU.top,
              bottom: FU.bottom
            })
          }
        },
        HU = JU ? MU[JU.itemKey] : void 0,
        mU = {
          "--bwRows": Math.min(PU.maxRows, hU),
          "--bwCols": PU.columns,
          "--bwRepeat": "250ms"
        };
      return (0, WU.jsxs)("div", {
        className: pU()("BedwarsShopHost", {
          BedwarsShopTouch: iU,
          BedwarsShopScrolls: EU
        }),
        style: mU,
        onPointerDownCapture: () => {
          SU(null)
        },
        children: [(0, WU.jsxs)("div", {
          className: "BedwarsShop",
          children: [(0, WU.jsx)("div", {
            ref: GU,
            className: "BedwarsShopClose"
          }), (0, WU.jsxs)("header", {
            className: "BedwarsShopHead",
            children: [(0, WU.jsxs)("nav", {
              className: "BedwarsShopTabs",
              "data-pad-tabs": "2",
              children: [IU.map((UU => {
                var uU, FU;
                let {
                  categoryKey: tU,
                  tab: aU
                } = UU;
                const NU = tU === AU,
                  oU = vU(null === aU ? null !== (uU = gU[tU].customTitle) && void 0 !== uU ? uU : tU : `bedwarsShop:${aU}`);
                return (0, WU.jsxs)("button", {
                  type: "button",
                  className: pU()("BedwarsShopTab", {
                    BedwarsShopTabSelected: NU
                  }),
                  "aria-pressed": NU,
                  "data-pad-tab": !0,
                  "data-pad-selected": NU ? "true" : void 0,
                  "data-pad-default-focus": NU && (0, Ip.e)(tU) || void 0,
                  onClick: () => {
                    KU(tU)
                  },
                  children: [(0, WU.jsx)(nU.c, {
                    name: null === aU ? null !== (FU = mN.get(tU)) && void 0 !== FU ? FU : "list" : HN[aU]
                  }), (0, WU.jsx)("span", {
                    className: "BedwarsShopTabName",
                    children: oU
                  }), "quickBuy" === aU && !NU && sU && (0, WU.jsx)(dU.d, {
                    gold: !0,
                    top: "-6px",
                    right: "-6px"
                  })]
                }, tU)
              })), CU && (0, WU.jsx)("button", {
                type: "button",
                className: "BedwarsShopTab",
                "aria-label": vU("lobbyManageEntry:manageLobby"),
                title: vU("lobbyManageEntry:manageLobby"),
                onClick: CU,
                "data-pad-destructive": !0,
                children: (0, WU.jsx)(nU.c, {
                  name: "users-gear"
                })
              })]
            }), (0, WU.jsx)(fN, {
              currencyAmounts: LU,
              fx: ZU,
              onFxEnd: UU => {
                jU((uU => uU.filter((uU => uU.id !== UU))))
              }
            })]
          }), (0, WU.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, WU.jsx)("div", {
              ref: yU,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                SU(null)
              },
              children: (0, WU.jsxs)("div", {
                className: pU()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: XU.length > 0
                }),
                children: [BU && (0, WU.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: qU()
                }), XU.length > 0 && (0, WU.jsx)("div", {
                  className: "BedwarsBoard",
                  style: {
                    "--bwStats": XU.length
                  },
                  children: XU.map((UU => {
                    const uU = MU[UU.itemKey];
                    return (0, WU.jsx)(TN, {
                      entry: {
                        ...UU,
                        item: uU,
                        state: (0, jN.A)(uU, RU(uU)),
                        currency: fU(uU)
                      },
                      actions: TU
                    }, UU.itemKey)
                  }))
                }), XU.length > 0 && (0, WU.jsx)("div", {
                  className: "BedwarsBoardLabel",
                  children: vU("bedwarsShop:teamUpgrades")
                }), !BU && (0, WU.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, jN.z)(MU).map(((UU, uU) => {
                    var FU;
                    const tU = MU[UU];
                    return (0, WU.jsx)(BN, {
                      itemKey: UU,
                      keyCode: null !== (FU = YN[uU]) && void 0 !== FU ? FU : null,
                      touch: iU,
                      item: tU,
                      state: (0, jN.A)(tU, RU(tU)),
                      currency: fU(tU),
                      waiting: eU,
                      actions: TU
                    }, UU)
                  }))
                })]
              })
            }), (0, WU.jsx)(rN, {
              scrollerRef: yU
            })]
          }), bU]
        }), JU && HU && (0, WU.jsxs)("div", {
          className: pU()("BedwarsShopTip", {
            BedwarsShopTipBelow: JU.top < 120
          }),
          style: {
            "--bwTipX": `${JU.left}px`,
            top: JU.top < 120 ? JU.bottom : JU.top
          },
          children: [(0, WU.jsx)("b", {
            children: (0, WU.jsx)(Zp.c, {
              text: null !== (aU = HU.customTitle) && void 0 !== aU ? aU : JU.itemKey
            })
          }), (0, WU.jsx)(Zp.c, {
            text: HU.description
          })]
        }), QU.map((UU => (0, WU.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: UU.left,
            top: UU.top,
            width: UU.size,
            height: UU.size,
            "--bwDrop": `${UU.drop}px`
          },
          onAnimationEnd: () => {
            rU((uU => uU.filter((uU => uU.id !== UU.id))))
          },
          children: UU.item.image && (0, WU.jsx)(Jp, {
            item: UU.item
          })
        }, UU.id)))]
      })
    }

    function DN(UU) {
      let {
        currency: uU,
        info: FU,
        smaller: aU,
        show: gU
      } = UU;
      const nU = (0, tU.useRef)(null);
      (0, XN.g)(uU, nU, gU);
      const NU = (0, XN.h)(uU, FU.amount);
      return (0, WU.jsxs)("div", {
        className: pU()("ShopCurrencyDiv", {
          SmallText: aU
        }),
        children: [(0, WU.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, WU.jsx)("div", {
            ref: nU,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: FU.iconColour
            },
            children: (0, WU.jsx)(bN, {
              iconName: FU.icon
            })
          }), "\xa0", (0, MN.d)(NU, 6)]
        }), void 0 !== FU.subtext && FU.subtext.length > 0 && (0, WU.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, WU.jsx)(Zp.c, {
            text: FU.subtext
          })
        })]
      })
    }
    class Ud {
      constructor(UU) {
        this.info = UU
      }
      static fromShopInfo(UU) {
        const uU = {};
        for (const FU in UU) {
          const tU = !0 === UU[FU].redDot && !0 !== UU[FU].forceRemoveRedDot;
          uU[FU] = {
            redDot: tU,
            items: {}
          };
          for (const aU in UU[FU].items) {
            const tU = UU[FU].items[aU],
              gU = !0 === tU.redDot && !0 !== tU.forceRemoveRedDot;
            uU[FU].items[aU] = {
              redDot: gU
            }
          }
        }
        return new Ud(uU)
      }
      anyCategoryHasRedDots() {
        for (const UU in this.info)
          if (this.categoryHasRedDot(UU)) return !0;
        return !1
      }
      doesCategoryExist(UU) {
        return !(0, HF.Q)(this.info[UU])
      }
      categoryHasRedDot(UU) {
        return !0 === this.info[UU].redDot
      }
      updateCategoryRedDot(UU, uU) {
        this.info[UU].redDot = uU
      }
      doesItemExist(UU, uU) {
        return this.doesCategoryExist(UU) && !(0, HF.Q)(this.info[UU].items[uU])
      }
      itemHasRedDot(UU, uU) {
        return !0 === this.info[UU].items[uU].redDot
      }
      updateItemRedDot(UU, uU, FU) {
        this.info[UU].items[uU].redDot = FU
      }
      shallowCopy() {
        return new Ud(this.info)
      }
    }

    function ud(UU, uU) {
      return `${UU}\x1f${uU}`
    }

    function Fd(UU, uU, FU) {
      const tU = Ud.fromShopInfo(UU);
      for (const nU in UU) {
        var aU;
        if (FU.doesCategoryExist(nU)) {
          (null === (aU = uU[nU]) || void 0 === aU ? void 0 : aU.redDot) === UU[nU].redDot && tU.updateCategoryRedDot(nU, FU.categoryHasRedDot(nU));
          for (const aU in UU[nU].items) {
            var gU, pU;
            FU.doesItemExist(nU, aU) && ((null === (gU = uU[nU]) || void 0 === gU || null === (pU = gU.items[aU]) || void 0 === pU ? void 0 : pU.redDot) === UU[nU].items[aU].redDot && tU.updateItemRedDot(nU, aU, FU.itemHasRedDot(nU, aU)))
          }
        }
      }
      return tU
    }

    function td(UU, uU, FU, tU, aU) {
      if (null !== uU && !tU) return uU;
      if (null === FU || !UU[FU] || aU && !tU) {
        const uU = (0, jN.o)(UU);
        return uU.length > 0 ? uU[0] : null
      }
      return FU
    }

    function gd(UU, uU, FU) {
      if ((0, HF.Q)(UU) || 0 === Object.keys(UU).length) return {
        shopInfo: {},
        redDotInfo: Ud.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: tU,
        autoSelectCategory: aU
      } = function(UU) {
        const uU = ZU.siteUsedData[ZU.siteUsed].adConfig.showRewardedAds,
          FU = {};
        let tU = null;
        for (const aU in UU) {
          const gU = UU[aU],
            pU = {};
          let nU = !1;
          for (const UU in gU.items) {
            const FU = gU.items[UU];
            (0, hp.g)(FU, uU) && (pU[UU] = FU, nU = !0)
          }
          nU && (FU[aU] = {
            ...gU,
            items: pU
          }, !0 === gU.autoSelectCategory && (tU = aU))
        }
        return {
          shopInfo: FU,
          autoSelectCategory: tU
        }
      }(UU);
      return {
        shopInfo: tU,
        redDotInfo: Fd(tU, uU.shopInfo, uU.redDotInfo),
        selectedCategoryKey: td(tU, aU, uU.selectedCategoryKey, FU, (0, jN.q)(tU) && !(0, jN.q)(uU.shopInfo))
      }
    }

    function pd(UU, uU, FU, tU, aU) {
      const gU = {},
        pU = (UU, uU, pU, nU) => {
          var NU, dU;
          const AU = ud(UU, uU),
            oU = null !== (NU = FU[AU]) && void 0 !== NU ? NU : FU[uU];
          if (null !== (dU = nU.userInput) && void 0 !== dU && dU.type) switch (nU.userInput.type) {
            case "dropdown": {
              var WU;
              const UU = !oU || !nU.userInput.dropdownOptions.some((UU => (0, hp.c)(UU) === oU)),
                uU = nU.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === pU || void 0 === pU || null === (WU = pU.userInput) || void 0 === WU ? void 0 : WU.type) || JSON.stringify(pU.userInput.dropdownOptions) !== JSON.stringify(nU.userInput.dropdownOptions)),
                FU = nU.userInput,
                tU = !(0, HF.Q)(FU.initialValue) && FU.dropdownOptions.some((UU => (0, hp.c)(UU) === FU.initialValue));
              var KU;
              if (UU || uU)
                if (tU) gU[AU] = null !== (KU = nU.userInput.initialValue) && void 0 !== KU ? KU : null;
                else nU.userInput.dropdownOptions.length > 0 ? gU[AU] = (0, hp.c)(nU.userInput.dropdownOptions[0]) : gU[AU] = null;
              else gU[AU] = oU;
              return
            }
            case "text":
            case "number":
              var xU, LU, eU;
              if ((null === pU || void 0 === pU ? void 0 : pU.userInput) !== nU.userInput) gU[AU] = null !== (xU = null !== (LU = nU.userInput.initialValue) && void 0 !== LU ? LU : oU) && void 0 !== xU ? xU : "";
              else gU[AU] = null !== (eU = null !== oU && void 0 !== oU ? oU : nU.userInput.initialValue) && void 0 !== eU ? eU : "";
              return;
            case "color":
              var bU, qU, CU;
              if ((null === pU || void 0 === pU ? void 0 : pU.userInput) !== nU.userInput) gU[AU] = null !== (bU = null !== (qU = nU.userInput.initialValue) && void 0 !== qU ? qU : oU) && void 0 !== bU ? bU : "#000000";
              else gU[AU] = null !== (CU = null !== oU && void 0 !== oU ? oU : nU.userInput.initialValue) && void 0 !== CU ? CU : "#000000";
              return;
            case "player": {
              const UU = (0, hp.e)(tU, aU, nU.userInput);
              return void(oU && UU.includes(oU) ? gU[AU] = oU : gU[AU] = UU.length > 0 ? UU[0] : null)
            }
          }
        };
      for (const NU in UU)
        for (const FU in UU[NU].items) {
          var nU;
          const tU = UU[NU].items[FU];
          pU(NU, FU, null === (nU = uU[NU]) || void 0 === nU ? void 0 : nU.items[FU], tU)
        }
      return gU
    }
    const nd = (0, tU.memo)((function(UU) {
      let {
        show: uU
      } = UU;
      const FU = (0, KF.g)("players", od),
        aU = (0, KF.g)("players", Wd),
        gU = (0, kp.b)(),
        [nU, NU] = (0, tU.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: Ud.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        oU = (0, tU.useRef)(""),
        KU = (0, tU.useRef)(null),
        LU = (0, tU.useRef)(0),
        eU = (0, tU.useRef)(void 0),
        bU = (0, tU.useRef)(null),
        qU = (0, tU.useRef)(nU),
        vU = (0, tU.useRef)(null),
        iU = (0, tU.useRef)(!1),
        GU = nU.redDotInfo.anyCategoryHasRedDots(),
        [PU, hU] = (0, tU.useState)(null),
        EU = (0, tU.useRef)(!1);
      let yU = !1,
        zU = 0,
        JU = 0;
      if (nU.currencyAmounts) {
        for (const UU in nU.currencyAmounts) {
          var SU;
          const uU = nU.currencyAmounts[UU];
          uU.hidden || (zU++, (null === (SU = uU.subtext) || void 0 === SU ? void 0 : SU.length) > 0 && JU++)
        }
        yU = zU + JU > 4
      }(0, tU.useEffect)((() => {
        mF.h.ao("showShopIconRedDot", GU, !0)
      }), [GU]), (0, tU.useEffect)((() => {
        sU.gameBridge.send("setShopOpen", uU), uU || (clearTimeout(eU.current), NU((UU => UU.awaitingPurchase ? {
          ...UU,
          awaitingPurchase: !1
        } : UU)))
      }), [uU]), (0, tU.useEffect)((() => () => {
        sU.gameBridge.send("setShopOpen", !1), clearTimeout(eU.current)
      }), []), (0, tU.useEffect)((() => {
        var UU;
        qU.current = nU, (0, QN.d)((null !== (UU = vU.current) && void 0 !== UU ? UU : nU).shopInfo, nU.currencyAmounts)
      }), [nU]), (0, tU.useEffect)((() => {
        if (null === PU) return;
        return (0, rp.e)("pointerdown", (UU => {
          const uU = UU.target;
          null !== uU && void 0 !== uU && uU.closest(".ShopItem") || hU(null)
        }))
      }), [PU]);
      const ZU = UU => {
          NU((uU => ({
            ...uU,
            ...UU
          })))
        },
        jU = UU => {
          var uU;
          clearTimeout(null === (uU = nU.onBoughtInfo) || void 0 === uU ? void 0 : uU.timeout);
          const FU = setTimeout((() => {
            ZU({
              onBoughtInfo: null
            })
          }), Mp.e);
          oU.current = UU, ZU({
            onBoughtInfo: {
              text: UU,
              timeout: FU,
              categoryKey: KU.current
            }
          })
        },
        QU = UU => {
          const uU = gd(UU, nU, !0);
          return (0 === Object.keys(uU.shopInfo).length || iU.current && !(0, jN.q)(uU.shopInfo)) && cU.d.set({
            openEverythingMenuName: null
          }), {
            ...uU,
            userInputsPerItem: pd(uU.shopInfo, nU.shopInfo, nU.userInputsPerItem, FU, aU)
          }
        },
        rU = () => {
          var UU;
          return null !== (UU = vU.current) && void 0 !== UU ? UU : nU
        },
        IU = UU => {
          const uU = rU(),
            FU = gd(UU, uU, !1);
          vU.current = FU, (0, QN.d)(FU.shopInfo, qU.current.currencyAmounts);
          const tU = FU.redDotInfo.anyCategoryHasRedDots();
          tU !== uU.redDotInfo.anyCategoryHasRedDots() && mF.h.ao("showShopIconRedDot", tU, !0)
        },
        kU = () => {
          const UU = vU.current;
          null !== UU && (vU.current = null, NU((uU => {
            const tU = pd(UU.shopInfo, uU.shopInfo, uU.userInputsPerItem, FU, aU);
            return {
              ...uU,
              ...UU,
              userInputsPerItem: tU
            }
          })))
        },
        BU = (UU, uU, FU) => {
          const tU = nU.selectedCategoryKey,
            aU = ud(tU, UU),
            gU = null !== FU && void 0 !== FU ? FU : nU.userInputsPerItem[aU],
            pU = {
              categoryKey: tU,
              itemKey: UU,
              userInput: gU
            };
          if (KU.current = tU, uU.isRewardedAd) {
            if (Date.now() - LU.current < 5e3) return;
            (0, Hu.bb)((() => {
              var FU, tU, gU;
              console.log("bought rewarded ad");
              const nU = vU.current,
                NU = (null !== nU && void 0 !== nU ? nU : qU.current).shopInfo,
                dU = pU.categoryKey ? null === (FU = NU[pU.categoryKey]) || void 0 === FU ? void 0 : FU.items[UU] : null;
              if (!dU || !dU.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (tU = uU.userInput) || void 0 === tU ? void 0 : tU.type) === (null === dU || void 0 === dU || null === (gU = dU.userInput) || void 0 === gU ? void 0 : gU.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: AU,
                userInputsPerItem: oU
              } = qU.current, WU = RU.current;
              pU.userInput = (null === nU ? oU : pd(nU.shopInfo, AU, oU, WU.playerIds, WU.localPlayerId))[aU], sU.gameBridge.send("buyShopItem", pU), uU.onBoughtMessage && jU(uU.onBoughtMessage)
            })), LU.current = Date.now()
          } else {
            sU.gameBridge.send("buyShopItem", pU), ZU({
              awaitingPurchase: !0
            }), clearTimeout(eU.current), eU.current = setTimeout((() => {
              bU.current = null, ZU({
                awaitingPurchase: !1
              })
            }), 1e3);
            const UU = (0, hp.b)(uU, gU);
            if (bU.current = null, !isNaN(UU) && (0, Mp.g)(nU.currencyAmounts, uU.currency)) {
              0 !== UU && (bU.current = {
                currency: uU.currency,
                amountBefore: nU.currencyAmounts[uU.currency].amount
              });
              const FU = {
                ...nU.currencyAmounts
              };
              FU[uU.currency].amount -= UU, ZU({
                currencyAmounts: FU
              })
            }
            uU.onBoughtMessage && jU(uU.onBoughtMessage)
          }
        },
        MU = (UU, uU) => {
          if (null === uU || !UU.shopInfo[uU]) return UU;
          let FU = UU.redDotInfo;
          return FU.categoryHasRedDot(uU) && (FU.updateCategoryRedDot(uU, !1), FU = FU.shallowCopy()), {
            ...UU,
            selectedCategoryKey: uU,
            redDotInfo: FU
          }
        },
        XU = UU => {
          kU(), NU((uU => MU(uU, UU)))
        };
      (0, iF.d)(Ip.i, (() => {
        kU(), NU((UU => {
          const uU = (0, Ip.m)((0, jN.o)(UU.shopInfo), UU.selectedCategoryKey, (uU => (0, Ip.f)(UU.shopInfo[uU].items)));
          return uU === UU.selectedCategoryKey ? UU : MU(UU, uU)
        }))
      })), (0, iF.d)("showShopFromServer", (UU => {
        let {
          toggle: FU,
          ht: tU
        } = UU;
        const aU = 0 !== Object.keys(rU().shopInfo).length;
        tU && XU(tU), !aU || FU && uU ? cU.d.set({
          openEverythingMenuName: null
        }) : cU.d.set({
          openEverythingMenuName: mu.q.SHOP
        })
      })), (0, iF.d)(Mp.j, (UU => {
        XU(UU), cU.d.set({
          openEverythingMenuName: mu.q.SHOP
        })
      })), (0, iF.d)("closeShopOnDamaged", (() => {
        uU && cU.d.set({
          openEverythingMenuName: null
        })
      })), (0, iF.d)("overShopInfo", (UU => {
        jU(UU)
      })), (0, CU.f)("currencyAmounts", (UU => {
        var uU;
        const FU = bU.current;
        FU && (null === UU || void 0 === UU || null === (uU = UU[FU.currency]) || void 0 === uU ? void 0 : uU.amount) === FU.amountBefore ? ZU({
          currencyAmounts: UU
        }) : (bU.current = null, ZU({
          currencyAmounts: UU,
          awaitingPurchase: !1
        }))
      })), (0, CU.f)("shopInfo", (UU => {
        uU ? ZU({
          ...QU(UU),
          awaitingPurchase: !1
        }) : IU(UU)
      })), (0, tU.useLayoutEffect)((() => {
        uU && (iU.current = (0, jN.q)(rU().shopInfo), kU())
      }), [uU]);
      const RU = (0, tU.useRef)({
        playerIds: FU,
        localPlayerId: aU
      });
      (0, tU.useEffect)((() => {
        RU.current.playerIds === FU && RU.current.localPlayerId === aU || (RU.current = {
          playerIds: FU,
          localPlayerId: aU
        }, uU ? NU((UU => {
          const uU = QU(UU.shopInfo);
          return {
            ...UU,
            ...uU
          }
        })) : IU(rU().shopInfo))
      }), [FU, aU]);
      const fU = nU.selectedCategoryKey,
        lU = (0, On.e)(),
        TU = (UU, uU) => (0, Mp.f)(nU.currencyAmounts, UU, uU),
        HU = (UU, uU) => {
          var FU, tU, aU;
          const gU = ud(fU, UU),
            NU = nU.shopInfo[fU].items[UU],
            oU = lU ? NU : function(UU) {
              var uU, FU, tU, aU, gU;
              const pU = UU.ifHyperRankUnsold;
              if (!pU) return UU;
              return {
                ...UU,
                canBuy: null !== (uU = pU.canBuy) && void 0 !== uU ? uU : UU.canBuy,
                buyButtonText: null !== (FU = pU.buyButtonText) && void 0 !== FU ? FU : UU.buyButtonText,
                customTitle: null !== (tU = pU.customTitle) && void 0 !== tU ? tU : UU.customTitle,
                description: null !== (aU = pU.description) && void 0 !== aU ? aU : UU.description,
                hidden: null !== (gU = pU.hidden) && void 0 !== gU ? gU : UU.hidden
              }
            }(NU);
          if (oU.hidden) return null;
          const KU = nU.userInputsPerItem[gU],
            xU = (0, hp.b)(oU, KU),
            LU = TU(oU, xU),
            eU = oU.enchant,
            bU = eU ? (0, OU.sb)(null !== (FU = oU.customTitle) && void 0 !== FU ? FU : UU, {
              colour: OU.nb[eU.tier]
            }) : null !== (tU = oU.customTitle) && void 0 !== tU ? tU : UU,
            qU = uU => {
              const FU = null !== uU && void 0 !== uU ? uU : KU,
                tU = void 0 !== uU ? (0, hp.b)(oU, uU) : xU;
              TU(oU, tU) && null !== FU && BU(UU, oU, uU);
              let aU = nU.redDotInfo;
              aU.itemHasRedDot(fU, UU) && (aU.updateItemRedDot(fU, UU, !1), aU = aU.shallowCopy()), ZU({
                redDotInfo: aU
              })
            };
          return oU.hyperRankOffer && !oU.userInput ? (0, WU.jsx)(jp.d, {
            title: bU,
            buttonText: oU.buyButtonText,
            onClick: () => {
              qU()
            }
          }, gU) : (0, WU.jsxs)("div", {
            className: pU()("ShopItem", {
              ShopItemNoInput: !oU.userInput,
              ShopItemNoInputCanBuy: !oU.userInput && LU,
              ShopItemNoInputSelected: oU.isSelected,
              ShopItemEnchant: !!eU
            }),
            "data-pad-focusable": !oU.userInput || void 0,
            "data-pad-unavailable": !oU.userInput && !LU || void 0,
            "data-pad-repeat": null !== (aU = (0, Ip.d)(oU)) && void 0 !== aU ? aU : void 0,
            "data-pad-repeat-wait": nU.awaitingPurchase || void 0,
            onClick: () => {
              if (eU && EU.current) {
                if (PU !== gU) return void hU(gU);
                hU(null)
              }
              oU.userInput || qU()
            },
            onPointerDown: UU => {
              eU && (EU.current = (0, yp.t)(UU))
            },
            onPointerEnter: UU => {
              eU && !(0, yp.t)(UU) && hU(gU)
            },
            onPointerLeave: UU => {
              eU && !(0, yp.t)(UU) && hU((UU => UU === gU ? null : UU))
            },
            style: {
              zIndex: Object.keys(nU.shopInfo[fU].items).length - uU
            },
            children: [nU.redDotInfo.itemHasRedDot(fU, UU) && (0, WU.jsx)(dU.d, {
              top: "-6px",
              right: "-6px"
            }), oU.badge && (0, WU.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, WU.jsx)("div", {
                className: pU()("ShopBadgeMain", oU.badge.type),
                children: (0, WU.jsx)(Zp.c, {
                  text: oU.badge.text
                })
              })
            }), (0, WU.jsx)("div", {
              className: "ShopItemLeft",
              children: oU.image && (0, WU.jsx)(Jp, {
                item: oU,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, WU.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, WU.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, WU.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, WU.jsx)(Zp.c, {
                    text: bU
                  })
                }), (0, WU.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, WU.jsx)(Zp.c, {
                    text: oU.description
                  })
                })]
              }), oU.userInput && (0, WU.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: UU => {
                  UU.stopPropagation()
                },
                children: [(0, WU.jsx)(dd, {
                  item: oU,
                  currInput: KU,
                  updateInput: uU => {
                    ((UU, uU, FU) => {
                      const tU = ud(UU, uU),
                        aU = {
                          ...nU.userInputsPerItem
                        };
                      aU[tU] = FU, ZU({
                        userInputsPerItem: aU
                      })
                    })(fU, UU, uU)
                  },
                  onSubmit: UU => {
                    qU(UU)
                  }
                }), ("dropdown" !== oU.userInput.type || !oU.userInput.autoSubmit) && (0, WU.jsx)(AU.f, {
                  className: "ItemCostButton",
                  disabled: !LU && null !== KU,
                  onClick: () => {
                    qU()
                  },
                  children: (0, WU.jsx)(Nd, {
                    item: oU,
                    cost: xU,
                    currencyAmounts: nU.currencyAmounts
                  })
                })]
              })]
            }), !oU.userInput && (0, WU.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, WU.jsx)(Nd, {
                item: oU,
                cost: xU,
                currencyAmounts: nU.currencyAmounts
              })
            }), eU && PU === gU && (0, WU.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, WU.jsx)(Zp.c, {
                text: bU
              }), (0, WU.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, WU.jsx)(Zp.c, {
                  text: (0, Ep.e)("", eU.enchantments, eU.enchantmentData)
                })
              })]
            })]
          }, gU)
        },
        mU = function(UU) {
          for (const uU in UU)
            if (UU[uU].smp) return !0;
          return !1
        }(nU.shopInfo),
        wU = an(nU.shopInfo, fU),
        YU = function(UU, uU) {
          var FU;
          return !!uU && !(null === (FU = UU[uU]) || void 0 === FU || !FU.loadout)
        }(nU.shopInfo, fU),
        VU = () => {
          (0, Bp.g)({
            page: (0, Bp.d)(),
            source: "shop"
          })
        },
        DU = (0, jN.q)(nU.shopInfo),
        Uu = () => {
          var UU, FU;
          return (0, WU.jsxs)(WU.Fragment, {
            children: [(null === (UU = nU.shopInfo[fU]) || void 0 === UU ? void 0 : UU.description) && (0, WU.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, WU.jsx)(Zp.c, {
                text: nU.shopInfo[fU].description
              })
            }), uU && (0, WU.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Mp.n)(null === (FU = nU.shopInfo[fU]) || void 0 === FU ? void 0 : FU.items).map(((UU, uU) => HU(UU, uU)))
            })]
          })
        },
        uu = (0, WU.jsx)("div", {
          className: pU()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== nU.onBoughtInfo
          }),
          children: (0, WU.jsx)(Zp.c, {
            text: oU.current
          })
        });
      return (0, WU.jsxs)(Gp.c, {
        className: "Menu ShopBody",
        show: uU,
        children: [DU && uU && nU.shopInfo[fU] && (0, WU.jsx)(VN, {
          shopInfo: nU.shopInfo,
          selectedCategoryKey: fU,
          selectCategory: XU,
          buy: BU,
          canAfford: TU,
          currencyAmounts: nU.currencyAmounts,
          awaitingPurchase: nU.awaitingPurchase,
          message: uu,
          renderCategoryRows: Uu,
          manageLobby: gU ? VU : null
        }), 0 !== Object.keys(nU.shopInfo).length && !DU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, WU.jsx)(xU, {
              items: dN(nU.shopInfo).map((UU => {
                var uU;
                return UU === pN ? {
                  id: UU,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: UU,
                  title: null !== (uU = nU.shopInfo[UU].customTitle) && void 0 !== uU ? uU : UU,
                  redDot: nU.redDotInfo.categoryHasRedDot(UU)
                }
              })),
              link: gU ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: VU
              } : void 0,
              selectedItemId: YU ? pN : fU,
              onClick: UU => {
                UU !== pN ? XU(UU) : YU || XU(nN(nU.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Ip.e)(fU)
            }), (0, WU.jsx)("div", {
              className: "MenuSideBarFooter",
              children: nU.currencyAmounts && Object.keys(nU.currencyAmounts).map((UU => {
                const FU = nU.currencyAmounts[UU];
                return FU.hidden ? null : (0, WU.jsx)(DN, {
                  currency: UU,
                  info: FU,
                  smaller: yU,
                  show: uU
                }, UU)
              }))
            })]
          }), (0, WU.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [mU && (0, WU.jsx)(tN, {
              show: uU,
              shopInfo: nU.shopInfo,
              selectedCategoryKey: fU,
              buy: (UU, uU, FU) => {
                BU(UU, uU, FU)
              },
              canAfford: TU,
              message: nU.onBoughtInfo
            }), YU && uU && (0, WU.jsxs)(WU.Fragment, {
              children: [uu, (0, WU.jsx)(GN, {
                shopInfo: nU.shopInfo,
                selectedCategoryKey: fU,
                selectCategory: XU,
                buy: BU,
                canAfford: TU,
                currencyAmounts: nU.currencyAmounts
              })]
            }), null === wU && !YU && (0, WU.jsxs)(WU.Fragment, {
              children: [uu, (0, WU.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, WU.jsx)("div", {
                  className: "ShopItemsInner",
                  children: Uu()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Nd(UU) {
      let {
        item: uU,
        cost: FU,
        currencyAmounts: tU
      } = UU;
      const aU = !isNaN(FU) && 0 !== FU && (0, Mp.g)(tU, uU.currency);
      let gU = null;
      return uU.buyButtonText ? gU = uU.buyButtonText : aU ? (gU = FU, uU.sell && (gU = -1 * FU), gU = gU.toString()) : 0 === FU ? gU = "Free" : uU.isRewardedAd && (gU = "Watch ad"), (0, HF.Q)(gU) || " " === gU ? null : (0, WU.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [aU && (0, WU.jsx)("div", {
          style: {
            color: tU[uU.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, WU.jsx)(bN, {
            iconName: tU[uU.currency].icon
          })
        }), (0, WU.jsx)("div", {
          className: "BuyItemCost",
          children: (0, WU.jsx)(Zp.c, {
            text: gU
          })
        })]
      })
    }

    function dd(UU) {
      let {
        item: uU,
        currInput: FU,
        updateInput: aU,
        onSubmit: gU
      } = UU;
      const {
        t: pU
      } = (0, NU.C)(), nU = (0, tU.useRef)(null);
      if ((0, tU.useEffect)((() => {
          const UU = nU.current;
          UU && UU.value !== FU && document.activeElement !== UU && (UU.value = null !== FU && void 0 !== FU ? FU : "")
        }), [FU]), !uU.userInput) return null;
      let dU = uU.userInput;
      if (iU.featureFlags.sanitizeShopInput && "text" === uU.userInput.type && (dU = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === dU.type || "number" === dU.type) {
        var AU, oU;
        console.assert(void 0 !== FU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(uU)}`);
        const UU = "text" === dU.type && dU.wordCharsOnly;
        return (0, WU.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, WU.jsx)(hU.c, {
            className: "ShopItemUserInputText",
            placeholderText: pU(dU.placeholderText),
            defaultValue: FU,
            domRef: nU,
            onValueChange: (uU, FU) => {
              !0 === UU && (uU = (0, Da.nb)(uU)), nU.current.value = uU, aU(uU)
            },
            onEnter: gU,
            type: dU.type
          }, (null !== (AU = dU.initialValue) && void 0 !== AU ? AU : "") + (null !== (oU = dU.placeholderText) && void 0 !== oU ? oU : ""))
        })
      }
      if ("dropdown" === dU.type) {
        console.assert(void 0 !== FU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(uU)}`);
        const UU = dU.autoSubmit;
        return (0, WU.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, WU.jsx)(oF.c, {
            revealOnOpen: !0,
            options: dU.dropdownOptions.map((UU => (0, hp.c)(UU))),
            value: FU,
            onChange: uU => {
              let {
                value: FU
              } = uU;
              aU(FU), UU && gU(FU)
            }
          })
        })
      }
      return "player" === dU.type ? (0, WU.jsx)(Ad, {
        userInput: dU,
        currInput: FU,
        updateInput: aU
      }) : "color" === dU.type ? (0, WU.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, WU.jsx)("input", {
          type: "color",
          value: FU,
          onChange: UU => {
            aU(UU.target.value)
          }
        })
      }) : null
    }

    function Ad(UU) {
      let {
        userInput: uU,
        currInput: FU,
        updateInput: tU
      } = UU;
      const aU = (0, KF.h)("players"),
        gU = (0, KF.h)("hiddenPlayerNames"),
        pU = (0, hp.e)(aU.ids, aU.localId, uU);
      return (0, WU.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, WU.jsx)(oF.c, {
          revealOnOpen: !0,
          options: pU.map((UU => {
            const {
              name: uU
            } = aU.byId[UU];
            return {
              value: UU,
              label: null === uU ? "" : (0, Qp.g)(uU, gU)
            }
          })),
          value: FU,
          onChange: UU => {
            let {
              value: uU
            } = UU;
            tU(uU)
          }
        })
      })
    }

    function od(UU) {
      let {
        ids: uU
      } = UU;
      return uU
    }

    function Wd(UU) {
      let {
        localId: uU
      } = UU;
      return uU
    }
    var Kd = FU(1999);
    const xd = (0, FU(1740).j)((UU => UU.PadLobbyShortcuts)),
      Ld = (0, tU.lazy)((() => Promise.resolve().then((() => FU(6197))).then((UU => ({
        default: UU.Lobbyleaderboard
      }))))),
      ed = (0, tU.lazy)((() => FU.e(284).then((() => FU(44846))).then((UU => ({
        default: UU.LobbyManageView
      })))));

    function bd(UU) {
      let {
        show: uU
      } = UU;
      return uU ? (0, WU.jsx)(qd, {}) : null
    }

    function qd() {
      const UU = (0, kp.b)();
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)(xd, {}), (0, WU.jsxs)(tU.Suspense, {
          fallback: (0, WU.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, WU.jsx)(EU.d, {})
          }),
          children: [UU && (0, WU.jsx)(ed, {
            leaderboard: (0, WU.jsx)(Ld, {})
          }), !UU && (0, WU.jsx)(Ld, {})]
        })]
      })
    }
    var Cd = FU(1900),
      vd = FU(3728),
      sd = FU(4929),
      Gd = FU(1802),
      Pd = FU(4874),
      hd = FU(4887),
      Ed = FU(5007),
      yd = FU(3547);
    const cd = "storeRecentGiftRecipients",
      zd = new Map;

    function Jd() {
      try {
        const UU = JF.g.getItem(cd);
        return Array.isArray(UU) ? UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && UU.name.length > 0)).map((UU => ({
          name: UU.name,
          cosmetics: UU.cosmetics && "object" === typeof UU.cosmetics ? UU.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function Sd(UU, uU) {
      var FU;
      const [aU, gU] = (0, tU.useState)(""), [pU, nU] = (0, tU.useState)("search"), [NU, dU] = (0, tU.useState)(null), [AU, oU] = (0, tU.useState)(null), WU = (0, tU.useRef)(null), KU = (0, tU.useRef)(null);
      (0, tU.useEffect)((() => () => {
        WU.current && clearTimeout(WU.current)
      }), []), (0, tU.useEffect)((() => {
        uU || eU()
      }), [uU]);
      const xU = null !== (FU = null === NU || void 0 === NU ? void 0 : NU.name) && void 0 !== FU ? FU : null;

      function LU() {
        WU.current && (clearTimeout(WU.current), WU.current = null)
      }

      function eU() {
        LU(), gU(""), nU("search"), dU(null)
      }(0, tU.useEffect)((() => {
        if (null === xU || UU === jU.NULL_USER_CONTEXT) return;
        const uU = xU.toLowerCase();
        if (uU === UU.getPlayerName().toLowerCase()) return void oU({
          name: xU,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const FU = zd.get(uU);
        if (FU) return void oU({
          name: xU,
          result: FU
        });
        let tU = !1;
        return async function(UU, uU) {
          try {
            const FU = await (0, jU.postJsonWithMetricsCookiesAndJsonResponse)(`${Tu.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: uU
            }, {
              retries: 1
            }, UU.getMetricsCookies());
            if ("boolean" !== typeof(null === FU || void 0 === FU ? void 0 : FU.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(FU)}`);
            return FU
          } catch (FU) {
            return console.error("Failed to look up gift recipient:", FU), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(UU, xU).catch((UU => (console.error("Gift recipient lookup failed:", UU), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((UU => {
          !0 !== UU.giftRecipientFound && "store:giftRecipientLookupFailed" === UU.giftRecipientError || zd.set(uU, UU), tU || oU({
            name: xU,
            result: UU
          })
        })), () => {
          tU = !0
        }
      }), [xU, UU]);
      const bU = (0, tU.useMemo)((() => {
        const UU = aU.trim();
        if (!UU) return {
          status: "none"
        };
        if (!NU || NU.name !== UU || (null === AU || void 0 === AU ? void 0 : AU.name) !== NU.name) return {
          status: "pending",
          name: UU
        };
        const uU = AU.result;
        return !1 === uU.giftRecipientFound ? {
          status: "error",
          name: NU.name,
          error: uU.giftRecipientError
        } : {
          status: "found",
          name: uU.giftRecipientName,
          ownedPacks: uU.giftRecipientOwnedPacks,
          hasSuperRank: uU.giftRecipientHasSuperRank,
          isSubscriber: uU.giftRecipientIsSubscriber
        }
      }), [aU, NU, AU]);
      (0, tU.useEffect)((() => {
        "found" === bU.status && "typed" === (null === NU || void 0 === NU ? void 0 : NU.source) && KU.current !== bU.name && (KU.current = bU.name, (0, Mu.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [bU, NU]);
      const qU = (null === AU || void 0 === AU ? void 0 : AU.name) === (null === NU || void 0 === NU ? void 0 : NU.name) ? null === AU || void 0 === AU ? void 0 : AU.result : null,
        CU = !0 === (null === qU || void 0 === qU ? void 0 : qU.giftRecipientFound) ? qU.giftRecipientCosmetics : null;
      return {
        query: aU,
        via: pU,
        recipient: bU,
        recipientCosmetics: CU,
        type: function(UU) {
          gU(UU), nU("search"), LU();
          const uU = UU.trim();
          uU ? WU.current = setTimeout((() => {
            dU({
              name: uU,
              source: "typed"
            })
          }), 400) : dU(null)
        },
        choose: function(UU, uU) {
          LU(), gU(UU), nU("typed" === uU ? "search" : "prefilled" === uU ? "prefilled" : "suggestion"), dU({
            name: UU,
            source: uU
          }), "typed" !== uU && "prefilled" !== uU && (0, Mu.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: uU
          })
        },
        clear: eU,
        recordGift: function(UU, uU) {
          ! function(UU) {
            zd.delete(UU.toLowerCase())
          }(UU), oU((FU => {
            if (!FU || FU.name.toLowerCase() !== UU.toLowerCase() || !0 !== FU.result.giftRecipientFound || "superRank" === uU) return FU;
            const tU = FU.result.giftRecipientOwnedPacks;
            return {
              ...FU,
              result: {
                ...FU.result,
                giftRecipientOwnedPacks: tU.includes(uU) ? tU : [...tU, uU]
              }
            }
          }))
        }
      }
    }
    var Zd = FU(3538),
      jd = FU(6208),
      Qd = FU(281),
      rd = FU(4435);
    const Id = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var kd = FU(3467),
      Bd = FU(703),
      Md = FU(3763),
      Xd = FU(4206);

    function Rd(UU) {
      let {
        cosmetics: uU
      } = UU;
      return (0, WU.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, WU.jsx)(Md.d, {
          cosmetics: uU
        })
      })
    }

    function fd(UU, uU) {
      var FU, tU;
      const aU = null !== (FU = UU.friend) && void 0 !== FU ? FU : {
        isError: !1,
        name: UU.name,
        ranks: [],
        cosmetics: null !== (tU = UU.cosmetics) && void 0 !== tU ? tU : {},
        nameColour: Bd.b,
        location: {
          status: "noGamePlayed"
        }
      };
      return uU ? {
        ...aU,
        cosmetics: uU
      } : aU
    }

    function ld(UU) {
      let {
        pending: uU
      } = UU;
      return (0, WU.jsx)("span", {
        className: "StoreRecipientLoader",
        children: uU && (0, WU.jsx)(EU.d, {})
      })
    }

    function Od(UU) {
      var uU;
      let {
        selfName: FU,
        giftRecipient: aU,
        suggestionsVersion: gU,
        pulseSignal: dU,
        disabled: oU
      } = UU;
      const {
        t: KU
      } = (0, NU.C)(), xU = (0, su.k)(), LU = (0, tU.useRef)(null), eU = (0, tU.useRef)(null), {
        query: bU,
        via: qU,
        recipient: CU,
        recipientCosmetics: vU
      } = aU, sU = (0, yd.k)(bU), GU = (0, tU.useMemo)((() => {
        const UU = iU.featureFlags.useSocialFeatures ? xU.friends.filter((UU => !UU.isError)) : [];
        return (0, yd.f)({
          onlineFriends: (0, su.g)(UU),
          recentRecipients: Jd(),
          friends: UU,
          selfName: FU,
          max: 8
        })
      }), [xU.friends, FU, gU]), PU = bU.trim().toLowerCase(), EU = "search" !== qU && PU ? GU.find((UU => UU.name.toLowerCase() === PU)) : void 0, yU = EU && "prefilled" === qU ? [EU, ...GU.filter((UU => UU !== EU))] : GU, cU = "" !== PU && !EU, zU = cU ? bU : "", JU = yU.length > 0;
      (0, tU.useEffect)((() => {
        LU.current && LU.current.value !== zU && (LU.current.value = zU)
      }), [zU]), (0, tU.useEffect)((() => {
        LU.current && (LU.current.disabled = oU)
      }), [oU, dU]);
      const SU = (0, tU.useRef)(0);

      function ZU() {
        "self" !== sU && (0, Mu.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), aU.clear()
      }

      function jU(UU) {
        var uU, FU;
        if (oU) return;
        if (" " === UU.key || "Enter" === UU.key) return UU.preventDefault(), void UU.currentTarget.click();
        const tU = Array.from(null !== (uU = null === (FU = eU.current) || void 0 === FU ? void 0 : FU.querySelectorAll("[role=radio]")) && void 0 !== uU ? uU : []),
          aU = tU.indexOf(UU.currentTarget);
        let gU;
        "ArrowRight" === UU.key || "ArrowDown" === UU.key ? gU = tU[(aU + 1) % tU.length] : "ArrowLeft" === UU.key || "ArrowUp" === UU.key ? gU = tU[(aU - 1 + tU.length) % tU.length] : "Home" === UU.key ? gU = tU[0] : "End" === UU.key && (gU = tU[tU.length - 1]), gU && (UU.preventDefault(), gU.focus(), gU.click())
      }(0, tU.useEffect)((() => {
        var UU;
        dU > SU.current && !oU && (SU.current = dU, null === (UU = LU.current) || void 0 === UU || UU.focus())
      }), [dU, oU]);
      const QU = "self" === sU,
        rU = null !== (uU = null === EU || void 0 === EU ? void 0 : EU.name) && void 0 !== uU ? uU : null,
        IU = "error" === CU.status ? CU.error : null,
        kU = "store:giftRecipientLookupFailed" === IU;
      return (0, WU.jsxs)("div", {
        className: pU()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: oU,
          StoreRecipientStripNoChips: !JU
        }),
        children: [(0, WU.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: KU("store:buyingFor")
        }), (0, WU.jsxs)("div", {
          ref: eU,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": KU("store:whoIsItFor"),
          children: [(0, WU.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": QU,
            tabIndex: oU || !QU && null !== rU ? -1 : 0,
            className: pU()("StoreRecipientMe", {
              StoreRecipientChecked: QU
            }),
            onClick: () => {
              oU || ZU()
            },
            onKeyDown: jU,
            children: [(0, WU.jsx)(nU.c, {
              name: "user"
            }), " ", KU("store:me")]
          }), JU && (0, WU.jsx)("div", {
            className: "StoreRecipientChips",
            children: yU.map((UU => {
              const uU = UU === EU;
              return (0, WU.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": uU,
                tabIndex: !oU && uU ? 0 : -1,
                title: UU.name,
                className: pU()("StoreRecipientChip", {
                  StoreRecipientChecked: uU
                }),
                onClick: () => {
                  oU || function(UU) {
                    "gift" !== sU && (0, Mu.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), aU.choose(UU.name, UU.kind)
                  }(UU)
                },
                onKeyDown: jU,
                children: (0, WU.jsx)(Xd.d, {
                  playerSocialPreview: fd(UU, uU ? vU : null),
                  opensProfileCard: !1,
                  isFriend: null !== UU.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== UU.friend,
                  status: null === UU.friend ? null : void 0,
                  trailing: uU ? (0, WU.jsx)(ld, {
                    pending: "pending" === CU.status
                  }) : void 0
                })
              }, UU.name)
            }))
          })]
        }), (0, WU.jsxs)("div", {
          className: pU()("StoreRecipientSearch", {
            StoreRecipientChecked: cU,
            StoreRecipientSearchPulse: dU > 0 && !cU,
            StoreRecipientSearchError: null !== IU && !kU
          }),
          onClick: () => {
            var UU;
            null === (UU = LU.current) || void 0 === UU || UU.focus()
          },
          children: [cU && "found" === CU.status && vU && (0, WU.jsx)(Rd, {
            cosmetics: vU
          }), !(cU && "found" === CU.status && vU) && (0, WU.jsx)(nU.c, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, WU.jsx)(hU.c, {
            className: "StoreRecipientSearchInput",
            domRef: LU,
            placeholderText: KU("store:searchName"),
            defaultValue: zU,
            maxLength: MU.g,
            onValueChange: function(UU) {
              "gift" !== sU && UU.trim() && (0, Mu.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), aU.type(UU)
            },
            onEnter: () => {
              var UU;
              const uU = null === (UU = LU.current) || void 0 === UU ? void 0 : UU.value.trim();
              uU && aU.choose(uU, "typed")
            },
            blurOnEnter: !0
          }), cU && (0, WU.jsx)(ld, {
            pending: "pending" === CU.status
          }), cU && (0, WU.jsx)("div", {
            ...(0, AU.ib)({
              disabled: oU
            }),
            "aria-label": KU("store:clearRecipient"),
            title: KU("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: UU => {
              UU.stopPropagation(), oU || ZU()
            },
            children: (0, WU.jsx)(nU.c, {
              name: "xmark"
            })
          })]
        }, dU), IU && (0, WU.jsx)("div", {
          className: pU()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: kU
          }),
          role: "status",
          children: KU(IU)
        })]
      })
    }
    var Td = FU(11293),
      Hd = FU(1908),
      md = FU(5617),
      wd = FU(5082),
      Yd = FU(4430);

    function Vd(UU) {
      let {
        wearer: uU
      } = UU;
      return (0, WU.jsx)(Yd.d, {
        className: "HyperRankShowcase",
        wearer: uU,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Dd = FU(11288),
      UA = FU(3472);
    const uA = FU.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function FA() {
      (0, UA.f)(uA, {
        lowPriority: !1
      })
    }

    function tA() {
      const {
        t: UU
      } = (0, NU.C)(), [uU, FU] = (0, tU.useState)("starting"), aU = (0, tU.useRef)(null), gU = (0, PF.c)(), pU = (0, tU.useRef)(null), dU = (0, tU.useCallback)((() => {
        const UU = aU.current;
        null !== UU.error && UU.load();
        const uU = UU.play();
        pU.current = uU, uU.catch((UU => {
          (0, md.b)("Failed to play Super Rank video", UU), gU.current && pU.current === uU && FU("failed")
        }))
      }), [gU]);
      return (0, tU.useEffect)((() => {
        const UU = aU.current;
        let uU;

        function FU() {
          clearTimeout(uU), uU = setTimeout(dU, 3e3)
        }
        return dU(), UU.addEventListener("ended", FU), () => {
          clearTimeout(uU), UU.removeEventListener("ended", FU)
        }
      }), [dU]), (0, WU.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, WU.jsx)("video", {
          ref: aU,
          src: `${Tu.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: uA,
          muted: !0,
          playsInline: !0,
          controls: "playing" === uU,
          onPlaying: () => {
            FU("playing")
          },
          onError: () => {
            FU("failed")
          }
        }), ("failed" === uU || "loading" === uU) && (0, WU.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, WU.jsx)(AU.f, {
            ariaLabel: UU("general:play"),
            loading: "loading" === uU,
            onClick: () => {
              FU("loading"), dU()
            },
            touchPressOn: "pointerup",
            children: (0, WU.jsx)(nU.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function aA(UU) {
      let {
        tierId: uU,
        wearer: FU,
        onBack: tU,
        cta: aU,
        recipient: gU,
        afterCta: nU
      } = UU;
      const {
        t: dU
      } = (0, NU.C)(), oU = "hyper" === (0, HU.j)(uU).look;
      return (0, WU.jsxs)("div", {
        className: pU()("StoreSuperRankDetail", {
          StoreHyperRankDetail: oU
        }),
        children: [(0, WU.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, WU.jsx)(AU.c, {
            className: "StoreDetailBackButton",
            onClick: tU,
            padBack: !0,
            children: dU("general:back")
          }), (0, WU.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, WU.jsx)(HU.d, {
              tierId: uU
            })
          }), gU]
        }), (0, WU.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [oU && (0, WU.jsx)(Vd, {
            wearer: FU
          }), !oU && (0, WU.jsx)(tA, {}), (0, WU.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [oU && (0, WU.jsx)(Dd.c, {}), !oU && (0, WU.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, WU.jsx)(wd.e, {
                tierId: uU
              })
            }), (0, WU.jsxs)("div", {
              className: "StoreTileActions",
              children: [aU, nU]
            })]
          })]
        })]
      })
    }
    var gA = FU(11276);

    function pA() {
      const {
        t: UU
      } = (0, NU.C)();
      return (0, WU.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, WU.jsxs)("li", {
          children: [(0, WU.jsx)(nU.c, {
            name: "check"
          }), (0, WU.jsx)(Td.d, {
            text: UU("store:colourfulNames")
          })]
        }), (0, WU.jsxs)("li", {
          children: [(0, WU.jsx)(nU.c, {
            name: "check"
          }), UU("store:perkCapes")]
        }), (0, WU.jsxs)("li", {
          children: [(0, WU.jsx)(nU.c, {
            name: "check"
          }), UU("store:perkNoAdverts")]
        }), (0, WU.jsxs)("li", {
          children: [(0, WU.jsx)(nU.c, {
            name: "check"
          }), UU("store:perkFriends", {
            count: (0, ku.e)(["super"])
          })]
        })]
      })
    }

    function nA(UU, uU) {
      return 1 === uU ? UU("store:oneDayLeft") : UU("store:daysLeft", {
        days: uU
      })
    }

    function NA(UU) {
      let {
        daysLeft: uU,
        totalDays: FU,
        urgent: tU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)(), gU = FU > 0 ? Math.min(1, Math.max(.03, uU / FU)) : 1;
      return (0, WU.jsxs)("div", {
        className: pU()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: tU
        }),
        children: [(0, WU.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: nA(aU, uU)
        }), (0, WU.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, WU.jsx)("i", {
            style: {
              width: 100 * gU + "%"
            }
          })
        })]
      })
    }

    function dA(UU) {
      var uU;
      let {
        state: FU,
        urgent: aU,
        daysLeft: gU,
        totalDays: nU,
        recipientHasSuperRank: dU,
        busy: AU,
        highlight: oU,
        onOpen: KU,
        onAct: xU,
        onNeedRecipient: LU,
        wearer: eU,
        live: bU
      } = UU;
      const {
        t: qU
      } = (0, NU.C)(), CU = Date.now(), vU = (0, HU.l)(CU), sU = "hyper" === vU.look, GU = sU ? void 0 : FA, PU = (0, Td.j)(FU), hU = (0, HU.m)(CU), {
        days: EU
      } = hU.product, yU = qU("store:recipientHasSuperRank", {
        giftDays: EU
      }), cU = null === (uU = Iu("subscribed" === FU)) || void 0 === uU ? void 0 : uU.text, zU = sU && !PU && "subscribed" !== FU && "pending" !== FU && (0, Au.subscriptionsSold)() && !(0, iU.isMobileApp)(), [JU, SU] = (0, tU.useState)(!0);
      return (0, WU.jsxs)("div", {
        className: pU()("StoreTile StoreSuperRankTile", {
          StoreTileGift: PU,
          StoreSuperRankTileUrgent: "recharge" === FU && aU,
          StoreSuperRankTileWithChip: dU,
          StoreSuperRankTileGiftReady: "gift" === FU,
          StoreHyperRankTile: sU
        }),
        ...(0, Td.i)(qU(vU.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: GU,
        onFocus: GU,
        onClick: KU,
        children: [sU && (0, WU.jsx)(Yd.d, {
          className: "StoreHyperRankTileStage",
          wearer: eU,
          active: bU
        }), !sU && (0, WU.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${vU.artUrl})`
          }
        }), PU && (0, WU.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, WU.jsxs)("div", {
          className: "StoreTileContent",
          children: [dU && (0, WU.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: yU,
            children: yU
          }), (0, WU.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, WU.jsx)(HU.d, {
              tierId: (0, mU.g)(CU).id
            })
          }), PU && (0, WU.jsx)("div", {
            className: "StoreTilePitch",
            children: qU("store:giftPitch", {
              days: EU
            })
          }), "recharge" === FU && (0, WU.jsx)(NA, {
            daysLeft: gU,
            totalDays: nU,
            urgent: aU
          }), cU && (0, WU.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, WU.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: cU
            })
          }), sU && (0, WU.jsx)(Dd.d, {}), !sU && (0, WU.jsx)(pA, {}), (0, WU.jsxs)("div", {
            className: "StoreTileActions",
            children: [zU && (0, WU.jsx)(gA.d, {
              onOfferedChange: SU
            }), (0, Hd.f)(hU.product.tierId, CU) && (0, WU.jsx)(Td.e, {
              state: FU,
              item: "superRank",
              price: hU.price,
              busy: AU,
              highlight: oU,
              secondary: zU && JU,
              onAct: xU,
              onNeedRecipient: LU
            }), "needsRecipient" === FU && (0, WU.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: qU("store:pickRecipientFirst")
            }), "recharge" === FU && aU && (0, WU.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === gU ? qU("store:endsInOneDay") : qU("store:endsInDays", {
                days: gU
              })
            })]
          })]
        })]
      })
    }
    var AA = FU(1896),
      oA = FU(1823),
      WA = FU(4459),
      KA = FU(5605);

    function xA() {
      return (0, WU.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var LA = FU(1816),
      eA = FU(1906),
      bA = FU(36805),
      qA = FU(4220);

    function CA(UU) {
      let {
        character: uU,
        drawn: FU,
        onDrawn: aU
      } = UU;
      const gU = (0, tU.useRef)(null),
        nU = (0, bA.g)(uU);
      return (0, WU.jsx)("div", {
        className: pU()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: FU
        }),
        children: (0, WU.jsx)(tU.Suspense, {
          fallback: null,
          children: (0, WU.jsx)(qA.b, {
            ref: gU,
            framing: "store",
            turntableFromYaw: FU ? nU.yaw : null,
            onReady: () => {
              var UU, FU;
              null === (UU = gU.current) || void 0 === UU || UU.setOrbit(nU), null === (FU = gU.current) || void 0 === FU || FU.setAllCosmetics(eA.e[uU].cosmetics)
            },
            onDrawn: aU
          })
        })
      })
    }
    var vA = FU(5069),
      iA = FU(5017),
      sA = FU(5024);
    const GA = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      PA = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function hA(UU) {
      var uU;
      let {
        tile: FU,
        design: aU,
        seasonPass: gU,
        canGoLive: dU,
        live: AU,
        busy: oU,
        highlight: KU,
        onLiveStart: xU,
        onLiveEnd: LU,
        onOpen: eU,
        onAct: bU,
        onNeedRecipient: qU
      } = UU;
      const {
        t: CU
      } = (0, NU.C)(), {
        pack: vU,
        state: iU
      } = FU, sU = Cd.e[vU], GU = (0, Cd.i)(vU), PU = (0, kd.o)(vU), hU = Pd.l[PU], EU = PA.has(PU), {
        tier: yU
      } = sU, cU = (0, sA.h)(vU), zU = "legendary" === yU || "mythic" === yU, JU = (0, tU.useRef)(null);
      (0, LA.d)(JU, "epic" === yU || zU || EU);
      const [SU, ZU] = (0, tU.useState)(!1);
      return !AU && SU && ZU(!1), (0, WU.jsxs)("div", {
        ref: JU,
        className: pU()("StoreCharacterCard", `StoreCharacterCard${aU}`, GA[yU], {
          StoreCharacterCardOwned: "owned" === iU || "recipientOwns" === iU,
          StoreCharacterCardGift: (0, Td.j)(iU),
          StoreCharacterCardItem: void 0 === GU
        }),
        onPointerMove: UU => {
          "mouse" !== UU.pointerType || 0 === UU.movementX && 0 === UU.movementY || !dU || AU || void 0 === GU || xU()
        },
        onPointerLeave: LU,
        children: [(0, WU.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: hU && (0, WU.jsx)(hU, {
            simple: !0
          })
        }), zU && (0, WU.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, WU.jsxs)(BU.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, AA.f)({
            kind: "pack",
            pack: vU
          }, Date.now()),
          "data-store-item": vU,
          onClick: UU => {
            (0, oA.e)(UU) && (UU.preventDefault(), eU())
          },
          children: [(0, WU.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, WU.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, WU.jsx)("div", {
              className: pU()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: SU
              }),
              style: {
                backgroundImage: `url(${(0,kd.w)(vU)})`
              }
            }), AU && void 0 !== GU && (0, WU.jsx)(CA, {
              character: GU,
              drawn: SU,
              onDrawn: () => {
                ZU(!0)
              }
            })]
          }), (0, WU.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (uU = sU.displayName) && void 0 !== uU ? uU : vU
          }), (0, WU.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, WU.jsx)(vA.e, {
              tier: yU
            }), cU && (0, WU.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, WU.jsx)(nU.c, {
                name: "film"
              }), CU("packPerks:badgeAnimated")]
            }), null !== gU && (0, WA.R)(gU, vU) && (0, WU.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: CU("store:inBlockPass", {
                emoji: gU.emoji
              })
            })]
          })]
        }), (0, WU.jsx)("div", {
          className: "StoreCharacterScrim"
        }), EU && (0, WU.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, WU.jsx)(xA, {})
        }), (0, WU.jsx)(iA.b, {
          pack: vU,
          iconOnly: !0,
          className: pU()({
            PackAnimatedBadgeBelowOwned: "owned" === iU
          })
        }), "owned" === iU && (0, WU.jsx)("span", {
          className: "StoreCharacterOwned",
          title: CU("general:owned"),
          "aria-label": CU("general:owned"),
          children: (0, WU.jsx)(nU.c, {
            name: "check"
          })
        }), (0, WU.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, WU.jsx)(Td.e, {
            state: iU,
            item: vU,
            price: (0, vd.d)(vU),
            busy: oU,
            highlight: KU,
            onAct: bU,
            onNeedRecipient: qU
          })
        })]
      })
    }

    function EA(UU) {
      let {
        tiles: uU,
        busy: FU,
        highlightItem: aU,
        onOpen: gU,
        onAct: pU,
        onNeedRecipient: nU,
        livePack: NU,
        setLivePack: dU
      } = UU;
      const AU = (0, KA.t)("storeCharacterCardFoil"),
        oU = (0, KA.t)("storeCharacterCardSpotlight"),
        KU = AU ? "Foil" : oU ? "Spotlight" : "Showcase",
        [xU] = (0, tU.useState)(rd.i),
        LU = (0, op.h)(Date.now());
      return (0, WU.jsx)("div", {
        className: "StoreCharacterGrid",
        children: uU.map((UU => (0, WU.jsx)(hA, {
          tile: UU,
          design: KU,
          seasonPass: LU,
          canGoLive: !xU,
          live: NU === UU.pack,
          busy: FU,
          highlight: aU === UU.pack,
          onLiveStart: () => {
            dU(UU.pack)
          },
          onLiveEnd: () => {
            dU((uU => uU === UU.pack ? null : uU))
          },
          onOpen: () => {
            gU(UU.pack)
          },
          onAct: () => {
            pU(UU.pack)
          },
          onNeedRecipient: nU
        }, UU.pack)))
      })
    }
    var yA = FU(36816);

    function cA(UU) {
      let {
        title: uU
      } = UU;
      return (0, WU.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, WU.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: uU
        })
      })
    }

    function zA(UU) {
      let {
        mountAtOnce: uU,
        children: FU
      } = UU;
      const aU = (0, tU.useRef)(null),
        [gU, pU] = (0, tU.useState)(uU),
        nU = (0, yA.e)();
      return (0, tU.useLayoutEffect)((() => {
        const UU = aU.current;
        UU && UU.getBoundingClientRect().top < UU.parentElement.getBoundingClientRect().bottom && pU(!0)
      }), []), gU || nU ? (0, WU.jsx)(WU.Fragment, {
        children: FU
      }) : (0, WU.jsx)("div", {
        ref: aU
      })
    }

    function JA(UU) {
      let {
        layout: uU,
        mountAtOnce: FU,
        bundleGift: aU,
        superRankTotalDays: gU,
        busy: pU,
        highlightItem: nU,
        onOpen: dU,
        onAct: AU,
        onNeedRecipient: oU,
        dailyDropTile: KU,
        dealBanner: xU,
        rankWearer: LU
      } = UU;
      const {
        t: eU
      } = (0, NU.C)(), bU = uU.packs.filter((UU => void 0 === (0, Cd.i)(UU.pack) && !(0, Cd.n)(UU.pack))), qU = uU.packs.filter((UU => void 0 !== (0, Cd.i)(UU.pack))), CU = uU.packs.filter((UU => (0, Cd.n)(UU.pack))), [vU, iU] = (0, tU.useState)(null), sU = null === vU;
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)(Su.e, {
          className: "StoreSuperGems",
          gift: aU,
          highlightSku: nU,
          leadingTile: KU,
          afterLeadingTile: xU
        }), null !== uU.superRank && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsx)(cA, {
            title: eU("store:rank")
          }), (0, WU.jsx)(dA, {
            state: uU.superRank.state,
            urgent: uU.superRank.urgent,
            daysLeft: uU.superRankDaysLeft,
            totalDays: gU,
            recipientHasSuperRank: uU.recipientHasSuperRank,
            wearer: LU,
            live: sU,
            busy: pU,
            highlight: "superRank" === nU,
            onOpen: () => {
              dU("superRank")
            },
            onAct: () => {
              AU("superRank")
            },
            onNeedRecipient: oU
          })]
        }), (0, WU.jsxs)(zA, {
          mountAtOnce: FU,
          children: [(0, WU.jsx)(cA, {
            title: eU("store:bundles")
          }), (0, WU.jsx)("div", {
            className: "StorePackGrid",
            children: bU.map((UU => (0, WU.jsx)(Td.b, {
              pack: UU.pack,
              state: UU.state,
              busy: pU,
              onOpen: () => {
                dU(UU.pack)
              },
              onAct: () => {
                AU(UU.pack)
              },
              onNeedRecipient: oU
            }, UU.pack)))
          }), (0, WU.jsxs)(zA, {
            mountAtOnce: FU,
            children: [(0, WU.jsx)(cA, {
              title: eU("store:characters")
            }), (0, WU.jsx)(EA, {
              tiles: qU,
              busy: pU,
              highlightItem: nU,
              onOpen: dU,
              onAct: AU,
              onNeedRecipient: oU,
              livePack: vU,
              setLivePack: iU
            }), CU.length > 0 && (0, WU.jsxs)(WU.Fragment, {
              children: [(0, WU.jsx)(cA, {
                title: eU("store:premiumItems")
              }), (0, WU.jsx)(EA, {
                tiles: CU,
                busy: pU,
                highlightItem: nU,
                onOpen: dU,
                onAct: AU,
                onNeedRecipient: oU,
                livePack: vU,
                setLivePack: iU
              })]
            })]
          })]
        })]
      })
    }

    function SA(UU) {
      let {
        giftName: uU,
        onChooseRecipient: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return uU ? (0, WU.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: tU("store:giftFor", {
          name: uU
        }),
        children: [yd.b, " ", tU("store:giftFor", {
          name: uU
        })]
      }) : (0, WU.jsxs)("div", {
        ...(0, AU.ib)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: FU,
        children: [yd.b, " ", tU("store:chooseRecipient")]
      })
    }

    function ZA(UU) {
      return (0, mU.c)(Date.now()) ? (0, WU.jsx)(QA, {
        ...UU
      }) : (0, WU.jsx)(jA, {
        ...UU
      })
    }

    function jA(UU) {
      let {
        state: uU,
        wearer: FU,
        mode: tU,
        giftName: aU,
        busy: gU,
        highlight: pU,
        purchaseError: nU,
        onBack: dU,
        onChooseRecipient: AU,
        onAct: oU
      } = UU;
      const {
        t: KU
      } = (0, NU.C)(), xU = Iu("gift" !== tU);
      return (0, WU.jsx)(aA, {
        tierId: TU.p.id,
        wearer: FU,
        onBack: dU,
        recipient: "gift" === tU && (0, WU.jsx)(SA, {
          giftName: aU,
          onChooseRecipient: AU
        }),
        cta: (0, WU.jsx)(Td.e, {
          state: uU,
          item: "superRank",
          price: (0, HU.m)(Date.now()).price,
          busy: gU,
          highlight: pU,
          onAct: oU,
          onNeedRecipient: AU
        }),
        afterCta: (0, WU.jsxs)(WU.Fragment, {
          children: [xU && (0, WU.jsx)("span", {
            className: "StoreTileNote",
            children: xU.text
          }), (null === xU || void 0 === xU ? void 0 : xU.manageUrl) && (0, WU.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: xU.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: KU("payments:manageSubscription")
          }), nU && (0, WU.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: KU(nU)
          })]
        })
      })
    }

    function QA(UU) {
      let {
        state: uU,
        daysLeft: FU,
        wearer: aU,
        mode: gU,
        giftName: pU,
        busy: nU,
        highlight: dU,
        purchaseError: AU,
        onBack: oU,
        onChooseRecipient: KU,
        onAct: xU
      } = UU;
      const {
        t: LU
      } = (0, NU.C)(), eU = Date.now(), bU = "gift" !== gU, qU = bU && "subscribed" === uU, CU = bU && !qU && "pending" !== uU && (0, Au.subscriptionsSold)(), [vU, iU] = (0, tU.useState)(!0);
      return (0, WU.jsx)(aA, {
        tierId: TU.f.id,
        wearer: aU,
        onBack: oU,
        recipient: !bU && (0, WU.jsx)(SA, {
          giftName: pU,
          onChooseRecipient: KU
        }),
        cta: (0, WU.jsxs)(WU.Fragment, {
          children: ["recharge" === uU && FU > 0 && (0, WU.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: nA(LU, FU)
          }), CU && (0, WU.jsx)(gA.d, {
            onOfferedChange: iU
          }), bU && (0, WU.jsx)(ju, {
            showing: !0
          }), !qU && (0, Hd.f)(TU.f.id, eU) && (0, WU.jsx)(Td.e, {
            state: uU,
            item: "superRank",
            price: (0, HU.m)(eU).price,
            busy: nU,
            highlight: dU,
            secondary: CU && vU,
            onAct: xU,
            onNeedRecipient: KU
          })]
        }),
        afterCta: AU && (0, WU.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: LU(AU)
        })
      })
    }
    var rA = FU(5053);
    var IA = FU(4092);

    function kA(UU) {
      let {
        state: uU,
        view: FU,
        claiming: aU,
        onOpen: gU
      } = UU;
      const {
        t: nU
      } = (0, NU.C)(), oU = (0, tU.useRef)(null), KU = "ready" === FU.kind;
      return (0, LA.d)(oU, KU), (0, WU.jsxs)("div", {
        ref: oU,
        className: pU()("DailyDropTile", {
          DailyDropTileReady: KU
        }),
        children: [KU && (0, WU.jsx)(dU.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, WU.jsx)("div", {
          className: "DailyDropTileTitle",
          children: nU("dailyDrop:name")
        }), (0, WU.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, WU.jsx)(IA.c, {
            className: "DailyDropTileBlock"
          }), (0, WU.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, WU.jsx)("span", {
              children: nU("dailyDrop:basicItems")
            }), " ", (0, WU.jsx)("span", {
              children: nU("dailyDrop:collected", {
                count: uU.collected.length,
                total: uU.total
              })
            })]
          })]
        }), "ready" === FU.kind && (0, WU.jsx)(AU.r, {
          className: "DailyDropTileOpen",
          onClick: gU,
          loading: aU,
          children: nU("dailyDrop:open")
        }), "waiting" === FU.kind && (0, WU.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: nU("dailyDrop:nextIn", {
            count: FU.hours
          })
        })]
      })
    }
    var BA = FU(3516),
      MA = FU(2691);
    const XA = Math.PI / 180;

    function RA(UU) {
      return UU / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function fA(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const tU = (UU / (2 * Math.PI / FU) % FU + FU) % FU;
      let aU = null,
        gU = 1 / 0;
      for (let pU = 0; pU < FU; pU++) {
        if (!uU[pU]) continue;
        const UU = Math.abs(pU - tU),
          nU = Math.min(UU, FU - UU);
        nU < gU && (aU = pU, gU = nU)
      }
      return aU
    }

    function lA(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const tU = fA(UU, uU, FU);
      if (null === tU) return UU;
      const aU = RA(tU, FU) - UU;
      return UU + aU - 2 * Math.PI * Math.round(aU / (2 * Math.PI))
    }
    const OA = 32;

    function TA(UU) {
      if (0 === UU.width || 0 === UU.height) return !0;
      const uU = document.createElement("canvas");
      uU.width = OA, uU.height = OA;
      const FU = uU.getContext("2d", {
        willReadFrequently: !0
      });
      if (!FU) return !0;
      FU.drawImage(UU, 0, 0, OA, OA);
      const {
        data: tU
      } = FU.getImageData(0, 0, OA, OA);
      for (let aU = 3; aU < tU.length; aU += 4)
        if (tU[aU] > 0) return !1;
      return !0
    }

    function HA(UU) {
      UU.width = 0, UU.height = 0
    }

    function mA() {
      return "hidden" === document.visibilityState
    }
    async function wA(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (mA() ? new Promise((UU => {
          const uU = () => {
            mA() || (document.removeEventListener("visibilitychange", uU), UU())
          };
          document.addEventListener("visibilitychange", uU)
        })) : Promise.resolve());
        const FU = Math.min(uU(), 1e3);
        if (FU <= 0) return null;
        const tU = await UU.captureFrame(FU);
        if (null !== tU || !mA()) return null !== tU && TA(tU) ? (HA(tU), null) : tU
      }
    }
    async function YA(UU, uU) {
      const FU = performance.now();
      let tU = 0,
        aU = mA() ? FU : null;
      const gU = () => {
          mA() ? aU ??= performance.now() : null !== aU && (tU += performance.now() - aU, aU = null)
        },
        pU = () => {
          const UU = performance.now();
          return 3e3 - (UU - FU - tU - (null === aU ? 0 : UU - aU))
        };
      document.addEventListener("visibilitychange", gU);
      try {
        let FU = await wA(UU);
        for (; null === FU && uU() && pU() > 0;) FU = await wA(UU, pU);
        return FU
      } finally {
        document.removeEventListener("visibilitychange", gU)
      }
    }

    function VA(UU) {
      let {
        cosmetics: uU
      } = UU;
      return (0, WU.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, WU.jsx)(Md.d, {
          cosmetics: uU
        })
      })
    }

    function DA(UU) {
      let {
        worn: uU,
        hU: FU,
        EU: aU,
        prompting: gU,
        className: dU
      } = UU;
      const {
        t: AU
      } = (0, NU.C)(), oU = (0, tU.useRef)(null), [KU, xU] = (0, tU.useState)(null), [LU, eU] = (0, tU.useState)(!1), [bU, qU] = (0, tU.useState)(!1), CU = (0, tU.useRef)([]), vU = (0, tU.useRef)(null), iU = (0, tU.useRef)(0), sU = (0, tU.useRef)(null), GU = (0, tU.useRef)(!0), PU = (0, tU.useCallback)((() => {
        const UU = vU.current,
          uU = CU.current,
          FU = fA(iU.current, uU),
          tU = null === FU ? null : uU[FU],
          aU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
        UU && tU && aU && (UU.width === tU.width && UU.height === tU.height || (UU.width = tU.width, UU.height = tU.height), aU.clearRect(0, 0, UU.width, UU.height), aU.drawImage(tU, 0, 0))
      }), []);
      async function hU(UU, uU) {
        const FU = performance.now(),
          tU = () => oU.current === UU;
        let aU = 0;
        for (const gU of function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const uU = [],
              FU = new Set;
            for (let tU = UU / 2; tU >= 1 && Number.isInteger(tU); tU /= 2)
              for (let aU = 0; aU < UU; aU += tU) FU.has(aU) || (FU.add(aU), uU.push(aU));
            for (let tU = 0; tU < UU; tU++) FU.has(tU) || uU.push(tU);
            return uU
          }()) {
          if (!tU()) break;
          UU.turnCamera(RA(gU));
          const FU = 0 === gU ? await YA(uU, tU) : await wA(uU);
          if (!tU()) {
            null !== FU && HA(FU);
            break
          }
          if (null !== FU) CU.current[gU] = FU, aU++, 0 === gU && xU("stills");
          else if (0 === gU) break
        }
        aU > 0 && console.info(`Lucky Skin Block's Before: ${aU} stills in ${Math.round(performance.now()-FU)} ms`)
      }

      function yU(UU) {
        var uU, FU;
        (null === (uU = sU.current) || void 0 === uU ? void 0 : uU.pointerId) === UU.pointerId && (sU.current = null, GU.current || (iU.current = lA(iU.current, CU.current), PU(), null === (FU = oU.current) || void 0 === FU || FU.turnCamera(iU.current)))
      }(0, tU.useEffect)((() => {
        "stills" === KU && PU()
      }), [KU, PU]), (0, tU.useEffect)((() => () => {
        for (const UU of CU.current) UU && HA(UU);
        CU.current = []
      }), []);
      const cU = gU && !bU,
        zU = cU ? {
          onPointerDown: UU => {
            null === sU.current && (UU.currentTarget.setPointerCapture(UU.pointerId), sU.current = {
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startTurn: iU.current
            })
          },
          onPointerMove: UU => {
            const uU = sU.current;
            var FU;
            null !== uU && uU.pointerId === UU.pointerId && (iU.current = uU.startTurn - (UU.clientX - uU.startX) * XA, PU(), GU.current || null === (FU = oU.current) || void 0 === FU || FU.turnCamera(iU.current))
          },
          onPointerUp: yU,
          onPointerCancel: yU
        } : {};
      return (0, WU.jsxs)("div", {
        className: pU()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: cU
        }, dU),
        children: [(0, WU.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, WU.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...zU,
            children: ["stills" === KU && (0, WU.jsx)("canvas", {
              ref: vU,
              className: "DailyDropRevealBeforeStill"
            }), "head" === KU && (0, WU.jsx)(VA, {
              cosmetics: uU
            }), null === KU && (0, WU.jsx)(EU.d, {})]
          }), (0, WU.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: AU("dailyDrop:before")
          })]
        }), (0, WU.jsx)(nU.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, WU.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, WU.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, WU.jsx)("div", {
              className: pU()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: LU
              }),
              children: (0, WU.jsx)(tU.Suspense, {
                fallback: null,
                children: (0, WU.jsx)(qA.b, {
                  onNoWebGl: () => {
                    xU("head"), qU(!0)
                  },
                  ref: oU,
                  onReady: () => {
                    var UU, FU;
                    null === (UU = oU.current) || void 0 === UU || UU.resetCamera(), null === (FU = oU.current) || void 0 === FU || FU.setAllCosmetics(uU)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const UU = oU.current;
                        if (!UU) return;
                        const uU = UU.getDevTools();
                        try {
                          uU && await hU(UU, uU)
                        } catch (gU) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", gU)
                        } finally {
                          GU.current = !1
                        }
                        if (oU.current !== UU) return;
                        CU.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, yF.s)("daily_drop.before_head", "no_front_still"), xU("head")), null === sU.current && (iU.current = lA(iU.current, CU.current)), UU.turnCamera(iU.current), PU(), UU.updateCosmetic(FU, aU);
                        const tU = new Promise((UU => {
                          setTimeout(UU, 1e4)
                        }));
                        await Promise.race([UU.ensureReadyForCapture(FU), tU]).catch((UU => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", UU)
                        })), oU.current === UU && eU(!0)
                      }()
                    }))
                  }
                })
              })
            }), bU && (un.J.includes(FU) ? (0, WU.jsx)(VA, {
              cosmetics: {
                ...uU,
                [FU]: aU
              }
            }) : (0, WU.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,BA.i)(FU,aU).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !LU && !bU && (0, WU.jsx)(EU.d, {}), (0, WU.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...zU
            })]
          }), (0, WU.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: AU("dailyDrop:after")
          })]
        })]
      })
    }
    const Uo = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      uo = {
        opening: 900,
        shrinking: 700
      };

    function Fo(UU) {
      let {
        drop: uU,
        onClose: FU
      } = UU;
      const {
        t: aU
      } = (0, NU.C)(), {
        userContext: gU
      } = (0, qU.b)(), {
        state: dU,
        view: oU
      } = (0, yF.z)(), [KU, xU] = (0, tU.useState)("closed"), [LU] = (0, tU.useState)((() => ({
        ...gU.getPlayerCosmetics()
      }))), [eU] = (0, tU.useState)((() => (0, yF.h)(uU, LU))), [bU, CU] = (0, tU.useState)(!1), [vU, iU] = (0, tU.useState)(!1), [sU] = (0, tU.useState)((() => null === dU ? Promise.resolve(null) : ZF(dU))), [GU, PU] = (0, tU.useState)(null), hU = (0, PF.c)(), {
        gameState: EU
      } = (0, cU.m)(["gameState"]);
      async function yU() {
        const UU = await sU;
        hU.current && (null === UU ? (FU(), async function(UU) {
          let uU = null;
          try {
            const FU = await SF();
            null === UU || UU.remindersOn || null !== JF.g.getItem(FU) || (uU = FU)
          } catch (tU) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", tU)
          }
          if (null === uU) return void await (0, cF.i)("dailyDrop");
          const FU = uU;
          await (0, cF.i)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              JF.g.setItem(FU, !0), QF(null)
            }
          })
        }(dU)) : ((0, cF.e)(), PU(UU), xU("remind")))
      }

      function zU(UU) {
        null !== GU && function(UU, uU) {
          JF.g.setItem(UU.askedKey, !0), (0, GF.h)(), (0, yF.s)("daily_drop.remind", uU ? "yes" : "no"), uU && QF(UU.requester)
        }(GU, UU), FU()
      }(0, tU.useEffect)((() => {
        (0, yF.s)("daily_drop.reveal_step", KU)
      }), [KU]), (0, tU.useEffect)((() => {
        const UU = uo[KU];
        if (void 0 === UU) return;
        const uU = setTimeout((() => {
          xU(Uo[KU])
        }), UU);
        return () => {
          clearTimeout(uU)
        }
      }), [KU]);
      const JU = aU(`dailyDrop:kind_${eU.hU}`),
        SU = dU && aU("dailyDrop:collected", {
          count: dU.collected.length,
          total: dU.total
        }),
        ZU = "revealed" === KU || "shrinking" === KU,
        jU = "equip" !== KU && "remind" !== KU;
      return (0, WU.jsx)(sp.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === KU ? () => {
          zU(!1)
        } : FU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, WU.jsxs)("div", {
          className: pU()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === KU,
            DailyDropRevealShrinking: "shrinking" === KU,
            DailyDropRevealFiguresShown: "shrinking" === KU || "equip" === KU || "remind" === KU
          }),
          children: [(0, WU.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, WU.jsx)(DA, {
              className: "DailyDropRevealStageFigures",
              worn: LU,
              hU: eU.hU,
              EU: eU.EU,
              prompting: !jU
            }), ("closed" === KU || "opening" === KU) && (0, WU.jsx)(IA.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === KU
            }), ZU && (0, WU.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, WU.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,BA.i)(eU.hU,eU.EU).previewTex}.png`,
                alt: JU,
                draggable: !1
              })
            })]
          }), jU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, WU.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: ZU ? JU : aU("dailyDrop:name")
              }), "closed" === KU && (0, WU.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aU("dailyDrop:tapToOpen")
              }), "revealed" === KU && (0, WU.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: aU("dailyDrop:tapToContinue")
              })]
            }), (0, WU.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": aU("closed" === KU ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                xU(Uo[KU])
              }
            })]
          }), "equip" === KU && (0, WU.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, WU.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: JU
            }), (0, WU.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aU("dailyDrop:equipQuestion")
            }), (0, WU.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, WU.jsx)(AU.f, {
                className: "DailyDropRevealButton",
                disabled: bU,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, yF.s)("daily_drop.not_now", uU), yU()
                },
                children: aU("dailyDrop:notNow")
              }), (0, WU.jsx)(AU.f, {
                className: "DailyDropRevealButton",
                loading: bU,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, yF.s)("daily_drop.equip", uU), CU(!0), iU(!1);
                    try {
                      await (0, yF.g)(gU, eU.hU, eU.EU)
                    } catch (UU) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", UU), CU(!1), void iU(!0)
                    }
                    await yU()
                  }()
                },
                children: aU("dailyDrop:equip")
              })]
            }), vU && (0, WU.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: aU("dailyDrop:equipFailed")
            }), !(0, cU.e)(EU) && (0, WU.jsxs)(MA.d, {
              disabled: bU,
              onClick: () => {
                var UU;
                (0, yF.s)("daily_drop.customise", uU), UU = eU.hU, mF.h.ao(Lp, UU), cU.d.set({
                  openEverythingMenuName: mu.q.CUSTOMISATION
                }), FU()
              },
              children: [aU("dailyDrop:customise"), " ", (0, WU.jsx)(nU.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), SU && (0, WU.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [SU, "waiting" === (null === oU || void 0 === oU ? void 0 : oU.kind) && ` \xb7 ${aU("dailyDrop:nextInInline",{count:oU.hours})}`]
            })]
          }), "remind" === KU && (0, WU.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, WU.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: aU("dailyDrop:remindTitle")
            }), (0, WU.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: aU("dailyDrop:remindSubtitle")
            }), (0, WU.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, WU.jsx)(AU.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  zU(!1)
                },
                children: aU("dailyDrop:remindNo")
              }), (0, WU.jsx)(AU.r, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  zU(!0)
                },
                children: aU("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function to(UU, uU) {
      const {
        t: FU
      } = (0, NU.C)(), aU = function(UU, uU) {
        const {
          state: FU,
          view: aU
        } = (0, yF.z)(), [gU, pU] = (0, tU.useState)(!1), [nU, NU] = (0, tU.useState)(!1), [dU, AU] = (0, tU.useState)(null), oU = (0, tU.useRef)(null), WU = (0, tU.useRef)(!1), KU = uU && "ready" === (null === aU || void 0 === aU ? void 0 : aU.kind);
        (0, tU.useEffect)((() => {
          UU ? KU && !WU.current && (WU.current = !0, (0, yF.s)("daily_drop.shown", "tile")) : WU.current = !1
        }), [UU, KU]), (0, tU.useEffect)((() => {
          UU || (bU(), NU(!1))
        }), [UU]);
        const xU = UU && null === dU && !(0, yF.o)(aU);
        (0, tU.useEffect)((() => {
          xU && cU.d.set({
            openEverythingMenuName: mu.q.CUSTOMISATION
          })
        }), [xU]);
        const LU = (0, tU.useRef)(!1),
          eU = (0, tU.useRef)(UU);

        function bU() {
          null !== oU.current && (oU.current = null, AU(null))
        }
        return eU.current = UU, {
          state: FU,
          view: aU,
          claiming: gU,
          claimFailed: nU,
          reveal: dU,
          open: async function() {
            if (!LU.current) {
              LU.current = !0, pU(!0), NU(!1);
              try {
                const {
                  state: UU,
                  drop: uU
                } = await (0, yF.c)();
                if (null === UU || null === uU) return;
                if (!eU.current) return;
                (0, yF.s)("daily_drop.open", uU), oU.current = {
                  state: UU,
                  drop: uU
                }, AU(oU.current)
              } catch (UU) {
                console.error("Failed to claim the Lucky Skin Block", UU), eU.current && NU(!0)
              } finally {
                LU.current = !1, pU(!1)
              }
            }
          },
          closeReveal: bU
        }
      }(UU, uU);
      return {
        shown: (0, yF.o)(aU.view) || null !== aU.reveal,
        tile: aU.state && aU.view && (0, WU.jsx)(kA, {
          state: aU.state,
          view: aU.view,
          claiming: aU.claiming,
          onOpen: aU.open
        }),
        claimFailed: aU.claimFailed && (0, WU.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: FU("dailyDrop:claimFailed")
        }),
        reveal: aU.reveal && (0, WU.jsx)(Fo, {
          drop: aU.reveal.drop,
          onClose: aU.closeReveal
        })
      }
    }

    function ao(UU) {
      let {
        show: uU
      } = UU;
      const FU = to(uU, uU);
      return (0, Qu.G)(uU && FU.shown, (0, Qu.K)(), (UU => {
        (0, yF.s)("daily_drop.store_only_open", UU)
      })), uU && FU.shown ? (0, WU.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [FU.claimFailed, FU.tile && (0, WU.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: FU.tile
        }), FU.reveal]
      }) : null
    }
    var go = FU(4103),
      po = FU(4946),
      no = FU(36820),
      No = FU(36829);

    function Ao(UU) {
      let {
        view: uU,
        highlight: FU,
        scrollSignal: aU,
        onScrolledIntoView: gU
      } = UU;
      const {
        t: pU
      } = (0, NU.C)(), {
        purchaseUnderWay: nU,
        notice: dU,
        needsLogin: AU,
        buyPack: oU
      } = (0, No.g)("banner");
      (0, go.L)(uU.arm, "banner");
      const KU = (0, tU.useRef)(null);
      return (0, tU.useEffect)((() => {
        var UU;
        aU > 0 && (null === (UU = KU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }), gU())
      }), [aU]), (0, WU.jsxs)("div", {
        ref: KU,
        className: "NewPlayerDealBanner",
        children: [(0, WU.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, WU.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: pU("newPlayerDeal:title")
          }), (0, WU.jsx)(no.d, {
            endsAt: uU.endsAt
          })]
        }), (0, WU.jsx)(no.f, {
          view: uU,
          needsLogin: AU,
          busy: nU,
          highlight: FU,
          onBuy: UU => {
            oU(uU, UU)
          }
        }), (0, WU.jsx)(po.c, {
          notice: dU,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    FU(36825);
    var oo = FU(3826),
      Wo = FU(4112);

    function Ko(UU) {
      let {
        wallet: uU,
        close: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return (0, WU.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, WU.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, WU.jsx)("span", {
            children: tU("newPlayerDeal:giftable")
          }), (0, WU.jsx)(oo.d, {
            amount: (0, tu.getGiftableBalance)(uU)
          }), (0, WU.jsx)("span", {
            children: tU("newPlayerDeal:ungiftable")
          }), (0, WU.jsx)(oo.d, {
            amount: uU.ungiftable
          })]
        }), (0, WU.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: tU("newPlayerDeal:ungiftableWhy")
        }), (0, WU.jsx)(AU.r, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: FU,
          children: tU("general:ok")
        })]
      })
    }

    function xo(UU) {
      Fu.NotificationProvider.showCustomPopup({
        body: uU => (0, WU.jsx)(Ko, {
          wallet: UU,
          close: uU
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Lo = {
      kind: "board"
    };
    let eo = !1;

    function bo(UU) {
      return "found" === UU.status || "error" === UU.status && "store:giftRecipientLookupFailed" === UU.error ? UU.name : null
    }(0, Qu.x)(Eu.prefetchBillingOfferings);
    const qo = (0, tU.memo)((function(UU) {
      var uU;
      let {
        show: aU
      } = UU;
      const {
        t: gU
      } = (0, NU.C)(), {
        userContext: nU
      } = (0, qU.b)(), dU = (0, Au.usePurchasesAllowed)(), AU = nU !== jU.NULL_USER_CONTEXT, oU = Sd(nU, aU), [KU, xU] = (0, vU.c)(), {
        page: LU,
        urlMode: eU,
        goTo: bU
      } = (0, Zd.d)(), CU = function(UU) {
        return "superRank" === UU.kind ? "superRank" : "pack" === UU.kind ? UU.pack : null
      }(LU), {
        openEverythingMenuName: iU,
        gameState: sU
      } = (0, cU.m)(["openEverythingMenuName", "gameState"]), GU = null !== iU, PU = "landingPage" === sU;
      ! function(UU, uU) {
        const [aU] = (0, tU.useState)(rd.i), [gU, pU] = (0, tU.useState)(!1);
        aU && uU && !gU && pU(!0);
        const nU = (0, qa.z)(),
          NU = aU && gU && UU && !nU;
        (0, tU.useEffect)((() => {
          if (!NU) return;
          let UU = null,
            uU = null,
            tU = null;
          const aU = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, xu.getBillingClient)().purchaseUnderWay,
            gU = () => {
              var FU;
              null === (FU = tU) || void 0 === FU || FU(), tU = null, null !== UU && (clearTimeout(UU), UU = null), null !== uU && (clearTimeout(uU), uU = null)
            },
            pU = () => {
              (0, jd.p)(!1), (0, jd.o)(!1), gU(), UU = setTimeout((() => {
                UU = null, tU = (0, Qd.e)((() => {
                  tU = null, aU() ? pU() : ((0, jd.p)(!0), uU = setTimeout((() => {
                    uU = null, tU = (0, Qd.e)((() => {
                      tU = null, aU() ? pU() : (0, jd.o)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => FU(6197))).then((UU => {
                    UU.startBackgroundGameSetup()
                  }), (UU => {
                    console.warn("Background game setup: its chunk failed to load", UU)
                  })))
                }))
              }), 2e3)
            };
          for (const FU of Id) window.addEventListener(FU, pU, {
            capture: !0,
            passive: !0
          });
          return pU(), () => {
            for (const UU of Id) window.removeEventListener(UU, pU, {
              capture: !0
            });
            gU(), (0, jd.p)(!1), (0, jd.o)(!1)
          }
        }), [NU])
      }(aU && GU && PU, "pack" === LU.kind), (0, du.h)(aU), (0, tU.useEffect)((() => {
        GU && (0, Eu.prefetchBillingOfferings)()
      }), [GU]), (0, tU.useEffect)((() => {
        GU && !aU && PU && (0, kd.A)()
      }), [GU, aU, PU]);
      const [hU, EU] = (0, tU.useState)(0), [yU, zU] = (0, tU.useState)(null), [JU, SU] = (0, tU.useState)(null), [ZU, QU] = (0, tU.useState)(null), [rU, IU] = (0, tU.useState)(null), [BU, MU] = (0, tU.useState)(0), XU = (0, tU.useRef)(null), RU = (0, tU.useRef)(null), fU = (0, tU.useRef)(null), lU = (0, tU.useRef)(!1), OU = (0, Qu.K)(), TU = (0, tU.useRef)(0);

      function mU() {
        EU((UU => UU + 1))
      }(0, tU.useEffect)((() => {
        if (aU) {
          if (eo = !0, (0, Qu.l)(), OU && OU.seq !== TU.current) {
            var UU;
            TU.current = OU.seq, "loginResume" !== OU.source && (0, Qu.C)();
            const uU = (0, Qu.c)(OU);
            eU || bU(uU), IU(null !== (UU = OU.highlight) && void 0 !== UU ? UU : null);
            const FU = "newPlayerDeal" === OU.source || "loginResume" === OU.source && void 0 !== OU.highlight && (0, go.f)(nU).includes(OU.highlight);
            MU((UU => FU ? UU + 1 : 0)), SU(null), "gift" === OU.mode && OU.giftRecipientName ? oU.choose(OU.giftRecipientName, "prefilled") : oU.clear(), "gift" !== OU.mode || OU.giftRecipientName || mU()
          }
        } else MU(0)
      }), [aU, OU]), (0, Qu.G)(aU, OU, (UU => {
        (0, Mu.reportAnalyticsClick)({
          id: "store.open",
          value: UU
        })
      }));
      const wU = (0, go.K)(),
        YU = null !== rU && null === wU && null === (0, go.h)((0, go.e)(nU)) && (0, go.f)(nU).includes(rU);
      (0, tU.useEffect)((() => {
        if (!rU) return;
        const UU = setTimeout((() => {
          IU(null)
        }), YU ? 15e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [rU, YU]), (0, tU.useLayoutEffect)((() => {
        const UU = XU.current;
        if (!aU || !UU) return RU.current = null, void(fU.current = null);
        var uU;
        if (CU) RU.current = CU, null === (uU = UU.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === uU || uU.focus();
        else if (RU.current) {
          const uU = fU.current;
          null !== uU && (UU.scrollTop = uU);
          const FU = UU.querySelector(`[data-store-item="${RU.current}"]`);
          if (FU) {
            const tU = FU.getBoundingClientRect(),
              aU = UU.getBoundingClientRect();
            FU.focus({
              preventScroll: null !== uU && tU.bottom > aU.top && tU.top < aU.bottom
            })
          }
          RU.current = null
        }
      }), [CU, aU]), (0, tU.useEffect)((() => {
        SU(null)
      }), [oU.query]), (0, tU.useEffect)((() => {
        if (!ZU) return;
        const UU = setTimeout((() => {
          QU(null)
        }), 8e3);
        return () => {
          clearTimeout(UU)
        }
      }), [ZU]);
      const VU = nU.superRankInfo,
        DU = nU.getOwnedCosmeticPacks(),
        Uu = (0, yd.k)(oU.query),
        uu = (0, yd.c)({
          mode: Uu,
          playerKnown: AU,
          superRankInfo: VU,
          soldTierId: (0, HU.m)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: DU,
          packs: Cd.y,
          recipient: oU.recipient
        }),
        Fu = nU.isLoggedIn();
      (0, tU.useEffect)((() => {
        if (!Fu || !aU) return;
        const UU = (0, go.f)(nU),
          uU = (0, Qu.C)((uU => !0 !== uU.newPlayerDeal && !UU.includes(uU.item))),
          FU = uU && (0, yd.i)(uU, Cd.y);
        uU && FU && ((0, Mu.reportAnalyticsClick)({
          id: "store.login_resume",
          value: uU.item
        }), (0, Qu.p)(FU))
      }), [Fu, aU]);
      const au = aU && "gift" === Uu,
        gu = (0, tU.useRef)(au);
      gu.current = au;
      const pu = "none" !== oU.recipient.status,
        nu = (0, tU.useRef)(!1);
      (0, tU.useEffect)((() => {
        au ? pu && !nu.current && (nu.current = !0, async function(UU) {
          var uU;
          if ("gift" === (null === (uU = (0, Wo.i)()) || void 0 === uU ? void 0 : uU.show)) return void xo(Wo.b);
          const FU = await (0, tu.getPremiumCurrencyWallet)();
          null !== FU && FU.ungiftable > 0 && UU() && xo(FU)
        }((() => gu.current))) : nu.current = !1
      }), [au, pu]);
      const Nu = (0, yd.l)({
        superRankDaysLeft: uu.superRankDaysLeft,
        openedThisSession: eo || aU,
        seenNewItems: (0, Qu.k)()
      });
      (0, tU.useEffect)((() => {
        (0, Qu.y)(Nu)
      }), [Nu]);
      const ou = "self" === Uu,
        Wu = to(aU, aU && ou && "board" === LU.kind);
      if (!aU || !dU) return null;
      const Ku = xU > KU && KU <= 700,
        Lu = !Ku && xU <= 420,
        eu = "gift" === Uu ? bo(oU.recipient) : null,
        bu = null !== yU,
        qu = "gift" === Uu ? {
          name: eu,
          cosmetics: oU.recipientCosmetics,
          gift: !0
        } : {
          name: AU && nU.getPlayerName() || null,
          cosmetics: nU.getPlayerCosmetics(),
          gift: !1
        };

      function Cu(UU, uU) {
        (0, Mu.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${uU?"gift":"self"}:${UU}`
        }), uU && (oU.recordGift(uU.name, UU), vu(uU))
      }

      function vu(UU) {
        ! function(UU) {
          try {
            JF.g.setItem(cd, (0, yd.v)(Jd(), UU))
          } catch {}
        }({
          name: UU.name,
          cosmetics: UU.cosmetics
        }), bU(Lo), QU((uU => {
          var FU;
          return {
            name: UU.name,
            seq: (null !== (FU = null === uU || void 0 === uU ? void 0 : uU.seq) && void 0 !== FU ? FU : 0) + 1
          }
        }))
      }
      async function iu(UU) {
        var uU, FU;
        if (lU.current) return;
        SU(null), IU(null);
        const tU = "gift" === Uu ? {
          name: bo(oU.recipient),
          cosmetics: oU.recipientCosmetics
        } : null;
        if (tU && !tU.name) return void mU();
        const aU = "superRank" === UU ? (0, HU.m)(Date.now()).id : (0, vd.b)(UU),
          gU = (0, Qu.h)();
        lU.current = !0;
        const pU = await (0, hd.c)(aU, null !== (uU = null === tU || void 0 === tU ? void 0 : tU.name) && void 0 !== uU ? uU : null, kU.c, gU);
        if (lU.current = !1, !pU) return;
        zU(UU);
        const nU = await tu.premiumCurrencyWalletStore.purchase(aU, null !== (FU = null === tU || void 0 === tU ? void 0 : tU.name) && void 0 !== FU ? FU : null, pU, gU);
        if (zU(null), nU) return nU === sd.c.rankTierNotSold && (0, du.b)(aU), void SU(nU);
        Cu(UU, tU), tU ? (0, Ed.e)(aU, pU, tU.name) : (0, rA.c)(aU)
      }
      const su = pU()("Store", {
        StoreGift: "gift" === Uu,
        StorePortrait: Ku,
        StoreCompact: Lu
      });
      if ("pack" === LU.kind) {
        const UU = LU.pack,
          uU = uu.packs.find((uU => uU.pack === UU));
        return (0, WU.jsx)("div", {
          ref: XU,
          className: "CosmeticShopContainer",
          children: (0, WU.jsx)(Pd.g, {
            pack: UU,
            onBack: () => {
              bU(Lo)
            },
            onPurchased: uU => {
              Cu(UU, uU ? {
                name: uU,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === Uu && eu && uU && (0, WU.jsxs)(WU.Fragment, {
              children: [(0, WU.jsx)(Td.e, {
                state: uU.state,
                item: UU,
                price: (Gu = UU, "superRank" === Gu ? (0, HU.m)(Date.now()).price : (0, vd.d)(Gu)),
                busy: bu,
                onAct: () => {
                  iu(UU)
                },
                onNeedRecipient: () => {
                  bU(Lo), mU()
                },
                highlight: rU === UU
              }), JU && (0, WU.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: gU(JU)
              })]
            }),
            ownedPacks: DU,
            startAsGift: "gift" === Uu,
            initialGiftRecipient: "gift" === Uu ? null !== eu && void 0 !== eu ? eu : oU.query.trim() : "",
            highlightCta: rU === UU
          }, UU)
        })
      }
      var Gu;
      return "superRank" === LU.kind && null !== uu.superRank ? (0, WU.jsx)("div", {
        ref: XU,
        className: pU()(su, "StoreDetailView"),
        children: (0, WU.jsx)(ZA, {
          state: uu.superRank.state,
          daysLeft: uu.superRankDaysLeft,
          wearer: qu,
          mode: Uu,
          giftName: eu,
          busy: bu,
          highlight: "superRank" === rU,
          purchaseError: JU,
          onBack: () => {
            bU(Lo)
          },
          onChooseRecipient: () => {
            bU(Lo), mU()
          },
          onAct: () => {
            iu("superRank")
          }
        })
      }) : (0, WU.jsxs)("div", {
        ref: XU,
        className: su,
        onScroll: UU => {
          fU.current = UU.currentTarget.scrollTop
        },
        children: [(0, WU.jsx)("div", {
          className: "StoreTopRow",
          children: (0, WU.jsx)(Od, {
            selfName: AU ? nU.getPlayerName() : "",
            giftRecipient: oU,
            suggestionsVersion: null !== (uU = null === ZU || void 0 === ZU ? void 0 : ZU.seq) && void 0 !== uU ? uU : 0,
            pulseSignal: hU,
            disabled: bu || !AU
          })
        }), ZU && (0, WU.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            QU(null)
          },
          children: [(0, WU.jsx)(Gd.e, {
            showSignal: ZU.seq
          }), yd.b, " ", gU("store:giftSent", {
            name: ZU.name
          })]
        }, ZU.seq), !ZU && JU && (0, WU.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: gU(JU)
        }), ou && Wu.claimFailed, (0, WU.jsx)(JA, {
          layout: uu,
          mountAtOnce: null !== RU.current,
          bundleGift: "gift" === Uu ? {
            recipientName: eu,
            lookingUp: "pending" === oU.recipient.status,
            busy: bu,
            onNeedRecipient: mU,
            onSent: UU => {
              (0, Mu.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), vu({
                name: UU,
                cosmetics: oU.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, yd.p)(VU),
          busy: bu,
          highlightItem: rU,
          onOpen: function(UU) {
            (0, Mu.reportAnalyticsClick)({
              id: "store.item_open",
              value: UU
            }), bU((0, Qu.e)(UU))
          },
          onAct: iu,
          onNeedRecipient: mU,
          dailyDropTile: ou && Wu.tile,
          rankWearer: qu,
          dealBanner: "self" === Uu && null !== wU && (0, WU.jsx)(Ao, {
            view: wU,
            highlight: rU,
            scrollSignal: BU,
            onScrolledIntoView: () => {
              MU(0)
            }
          })
        }), Wu.reveal]
      })
    }));
    var Co = FU(4152),
      vo = FU(10833),
      io = FU(10671),
      so = FU(4520),
      Go = FU(4143),
      Po = FU(1679),
      ho = FU(4248),
      Eo = FU(4261),
      yo = FU(4268),
      co = FU(4277),
      zo = FU(4333),
      Jo = FU(4320),
      So = FU(3744),
      Zo = FU(3834),
      jo = FU(3772),
      Qo = FU(2467),
      ro = FU(4288),
      Io = FU(5098),
      ko = FU(3841),
      Bo = FU(973);

    function Mo(UU) {
      let {
        show: uU
      } = UU;
      return uU ? (0, WU.jsx)(Xo, {}) : null
    }

    function Xo() {
      const {
        t: UU
      } = (0, NU.C)(), {
        followsLeader: uU
      } = (0, Go.e)(), {
        loading: FU,
        friends: aU,
        requests: gU,
        invites: dU,
        sameNetwork: oU
      } = (0, su.k)(), {
        userContext: KU
      } = (0, qU.b)(), {
        hideSocialLocationFrom: xU
      } = (0, cU.m)(["hideSocialLocationFrom"]), LU = Bo.m && (0, ku.q)(xU), [eU, bU] = (0, tU.useState)(ko.n);
      (0, tU.useEffect)((() => {
        (0, ko.c)()
      }), []);
      const CU = gU.map((UU => UU.name)),
        {
          state: vU,
          recentRequesters: iU
        } = (0, Jo.l)(),
        sU = new Map([...("loaded" === vU.status ? vU.recentPlayers : []).map((UU => [UU.preview.name, UU])), ...iU.map((UU => [UU.name, UU]))]);
      return (0, WU.jsx)("div", {
        className: "SocialMenu",
        children: (0, WU.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, WU.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, WU.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, WU.jsx)(co.c, {
                label: UU("socialBar:addFriend")
              }), (0, WU.jsx)(Io.e, {
                analyticsValue: "social_menu"
              }), (0, WU.jsx)(ro.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), dU.length > 0 && (0, WU.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, WU.jsx)(co.c, {
                label: UU("socialBar:invites"),
                meta: dU.length
              }), dU.map((uU => (0, WU.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, WU.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, WU.jsx)(So.b, {
                    invite: uU
                  })
                }), (0, WU.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, WU.jsx)(So.e, {
                    invite: uU
                  })
                }), (0, WU.jsx)(AU.r, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Zo.e)(uU)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${uU.destination.kind}`
                  },
                  children: UU("general:join")
                }), (0, WU.jsx)(Po.e, {
                  tooltipInner: (0, WU.jsx)(WU.Fragment, {
                    children: UU("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, WU.jsx)(AU.j, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === eU || void 0 === eU ? void 0 : eU.kind) && eU.inviteId === uU.id,
                    onClick: () => {
                      su.c.declineInvite(uU.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${uU.destination.kind}`
                    },
                    children: (0, WU.jsx)(nU.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, uU.id)))]
            }), (0, WU.jsxs)("div", {
              className: pU()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !FU && 0 === gU.length
              }),
              children: [(0, WU.jsx)(co.c, {
                label: (0, WU.jsxs)(WU.Fragment, {
                  children: [(0, WU.jsx)(nU.c, {
                    name: Qo.g
                  }), " ", UU("socialBar:requests")]
                }),
                meta: (0, WU.jsxs)(WU.Fragment, {
                  children: [gU.length, gU.length === ku.t && (0, WU.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: UU("socialBar:limitReached")
                  })]
                })
              }), FU && (0, WU.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, WU.jsx)(EU.d, {})
              }), !FU && 0 === gU.length && (0, WU.jsx)("div", {
                className: "SocialMenuEmpty",
                children: UU("socialBar:noFriendRequests")
              }), !FU && gU.length > 0 && (0, WU.jsx)("div", {
                className: "PlayerRows",
                children: (0, WU.jsx)(Cn.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [gU],
                  children: gU.map(((uU, FU) => {
                    const tU = sU.get(uU.name);
                    return (0, WU.jsxs)(Eo.g, {
                      playerSocialPreview: uU,
                      zIndex: gU.length - FU,
                      padDefaultFocus: (0, ko.j)(eU, uU.name, FU),
                      status: tU && (0, WU.jsx)(zo.b, {
                        gameNameWithVariation: tU.gameNameWithVariation,
                        isPrivateLobby: tU.isPrivateLobby
                      }),
                      children: [(0, WU.jsx)(Po.e, {
                        tooltipInner: (0, WU.jsx)(WU.Fragment, {
                          children: UU("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, WU.jsx)(AU.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            bU((0, ko.f)(CU, FU)), (0, jo.f)(uU.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, WU.jsx)(nU.c, {
                            name: "check"
                          })
                        })
                      }), (0, WU.jsx)(Po.e, {
                        tooltipInner: (0, WU.jsx)(WU.Fragment, {
                          children: UU("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, WU.jsx)(AU.j, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            bU((0, ko.f)(CU, FU)), (0, jo.f)(uU.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, WU.jsx)(nU.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${uU.name}_${uU.isError}`)
                  }))
                })
              })]
            }), (0, WU.jsx)(zo.f, {})]
          }), (0, WU.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, WU.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, WU.jsx)(co.c, {
                label: UU("socialBar:party")
              }), (0, WU.jsx)(ho.c, {})]
            }), Bo.m && !FU && oU.length > 0 && (0, WU.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, WU.jsx)(co.c, {
                label: (0, WU.jsxs)(WU.Fragment, {
                  children: [(0, WU.jsx)(nU.c, {
                    name: "wifi"
                  }), " ", UU("socialBar:sameNetwork")]
                }),
                meta: oU.length
              }), (0, WU.jsx)(yo.b, {
                players: oU,
                friends: aU,
                followsLeader: uU
              })]
            }), (0, WU.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [LU && (0, WU.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, WU.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, WU.jsx)(nU.c, {
                    name: "info-circle"
                  })
                }), (0, WU.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: UU("socialBar:locationIsHidden")
                })]
              }), (0, WU.jsx)(co.c, {
                label: (0, WU.jsxs)(WU.Fragment, {
                  children: [(0, WU.jsx)(nU.c, {
                    name: Qo.c
                  }), " ", UU("socialBar:friends")]
                }),
                meta: (0, WU.jsxs)(WU.Fragment, {
                  children: [aU.length, aU.length >= (0, ku.e)(KU.getPlayerRanks()) && (0, WU.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: UU("socialBar:limitReached")
                  })]
                })
              }), FU && (0, WU.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, WU.jsx)(EU.d, {})
              }), !FU && 0 === aU.length && (0, WU.jsx)("div", {
                className: "SocialMenuEmpty",
                children: UU("socialBar:noFriends")
              }), !FU && aU.length > 0 && (0, WU.jsx)("div", {
                className: "PlayerRows",
                children: (0, WU.jsx)(Cn.c, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [aU],
                  children: aU.map(((UU, FU) => (0, WU.jsx)(Eo.g, {
                    playerSocialPreview: UU,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: UU => {
                      su.c.removeFriendFromState(UU)
                    },
                    zIndex: aU.length - FU,
                    children: (0, WU.jsx)(Eo.e, {
                      friend: UU,
                      followsLeader: uU,
                      analyticsSurface: "social_menu"
                    })
                  }, `${UU.name}_${UU.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var Ro = FU(4063),
      fo = FU(5697),
      Oo = FU(5645),
      To = FU(36838),
      Ho = FU(1409),
      mo = FU(4468),
      wo = FU(5652);

    function Yo(UU) {
      let {
        count: uU,
        claiming: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return 0 === uU ? null : (0, WU.jsx)(AU.r, {
        className: "SeasonPassClaimAllButton",
        loading: FU,
        onClick: () => {
          Oo.b.claimAll().catch((UU => {
            console.error("Failed to claim all season pass rewards", UU)
          }))
        },
        children: tU("seasonPass:claimAll", {
          count: uU
        })
      })
    }

    function Vo(UU) {
      let {
        view: uU,
        claiming: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)(), {
        userContext: aU
      } = (0, qU.b)(), {
        config: gU,
        state: pU,
        tier: dU,
        xpIntoTier: AU,
        xpForNextTier: oU
      } = uU, KU = Date.now(), xU = (0, wo.n)(uU, KU), LU = dU >= gU.tierCount, eU = xU && !LU && oU > 0, bU = oU > 0 && !LU ? Math.min(100, AU / oU * 100) : 100, CU = null !== uU.xpBoost && uU.xpBoost.endsAtMs > KU ? uU.xpBoost : null;
      return (0, WU.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, WU.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, WU.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: tU("seasonPass:titleSeason", {
              season: (0, WA.J)(tU, pU.seasonId)
            })
          }), (0, WU.jsx)(Po.b, {
            className: "SeasonPassHeaderInfo",
            icon: "circle-question",
            hoverInfo: (0, WU.jsxs)("ul", {
              className: "SeasonPassInfoTooltip",
              children: [(0, WU.jsx)("li", {
                children: tU("seasonPass:infoEarnXp", {
                  xp: To.c
                })
              }), (0, WU.jsx)("li", {
                children: tU("seasonPass:infoTiers", {
                  xp: gU.xpPerTier,
                  tiers: gU.tierCount
                })
              }), (0, WU.jsx)("li", {
                children: tU("seasonPass:infoTracks")
              }), (0, WU.jsx)("li", {
                children: tU("seasonPass:infoHyperLater")
              })]
            })
          })]
        }), (0, WU.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, WU.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, WU.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: tU("seasonPass:tier"),
              "aria-label": `${tU("seasonPass:tier")} ${dU}`,
              children: dU
            }), (0, WU.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(bU),
              children: [(0, WU.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${bU}%`
                }
              }), (0, WU.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [LU && tU("seasonPass:passComplete"), eU && tU("seasonPass:xpProgress", {
                  xp: AU,
                  xpForNextTier: oU
                })]
              })]
            }), eU && (0, WU.jsxs)(WU.Fragment, {
              children: [(0, WU.jsx)(nU.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, WU.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: dU + 1
              })]
            })]
          }), (0, WU.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, WU.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, WU.jsx)(nU.c, {
                name: "hourglass"
              }), " ", xU ? tU("seasonPass:endsIn", {
                time: (0, mo.b)((uU.endsAtMs - KU) / 6e4)
              }) : (0, WA.e)(uU.claimEndsAtMs, tU, KU)]
            }), xU && !LU && CU && (0, WU.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, WU.jsx)(nU.c, {
                name: "angles-up"
              }), " ", tU("seasonPass:xpBoostActive", {
                multiplier: CU.multiplier,
                time: (0, mo.b)(Math.ceil((CU.endsAtMs - KU) / 6e4))
              })]
            }), xU && !LU && !CU && (0, WU.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: tU("seasonPass:playToEarn")
            }), aU.type === Ho.d.ANONYMOUS && (0, WU.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: tU("seasonPass:logInToKeep")
            })]
          })]
        }), (0, WU.jsx)(Yo, {
          count: uU.claimable.length,
          claiming: FU
        })]
      })
    }
    var Do = FU(5703),
      UW = FU(4426),
      uW = FU(4493),
      FW = FU(5548),
      tW = FU(5061),
      aW = FU(5065),
      gW = FU(36846),
      pW = FU(36848),
      nW = FU(36864);

    function NW(UU) {
      let {
        reward: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        userContext: tU
      } = (0, qU.b)(), aU = (0, bU.d)(), gU = tU.getOwnedCosmeticPacks(), pU = (0, WA.x)(uU);
      if ("cosmetic" !== uU.kind || null === uU.pack || !gU.includes(uU.pack) || null === pU) return null;
      if (0 === Object.keys(pU.cosmetics).length) return null;
      const dU = (0, nW.d)(tU.dailyDrop, gU),
        oU = (0, pW.e)(pU.cosmetics, tU.getPlayerCosmetics(), gU, ((UU, uU) => (0, nW.e)(dU, UU, uU))),
        KU = 0 === oU.length;
      return (0, WU.jsxs)(AU.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: KU,
        onClick: () => {
          (0, gW.e)(tU, oU), aU()
        },
        children: [KU && (0, WU.jsx)(nU.c, {
          name: "check"
        }), FU(KU ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function dW(UU, uU, FU, tU) {
      const aU = (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, WU.jsx)(Do.e, {
            reward: uU
          })
        }), (0, WU.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, WU.jsx)("b", {
            children: UU("seasonPass:skipCardTitle", {
              tier: FU
            })
          }), (0, WU.jsx)("span", {
            children: UU("seasonPass:skipCardDetail", {
              reward: (0, WA.o)(uU, UU)
            })
          })]
        })]
      });
      return (0, hd.f)(UU("seasonPass:skipTitle"), aU, tU, "seasonPassSkip")
    }
    async function AW(UU, uU) {
      const FU = await Oo.b.skipToTier(UU, uU);
      return tu.premiumCurrencyWalletStore.refresh(), null === FU && (0, Mu.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${UU}:${uU}`
      }), FU
    }

    function oW(UU) {
      let {
        reward: uU,
        rewardKey: FU,
        tileState: aU,
        claiming: gU,
        hasHyperRank: pU,
        skipPrice: dU,
        confirmedSkipPrice: oU,
        onClaim: KU,
        closePreview: xU,
        reopenPreview: LU
      } = UU;
      const {
        t: eU
      } = (0, NU.C)(), bU = (0, Au.usePurchasesAllowed)(), [qU, CU] = (0, tU.useState)(!1), [vU, iU] = (0, tU.useState)(null), sU = (0, tU.useRef)(!1), GU = (0, tU.useRef)(!0), {
        tier: PU
      } = FU;
      (0, tU.useEffect)((() => (GU.current = !0, () => {
        GU.current = !1
      })), []), (0, tU.useEffect)((() => {
        null === oU || sU.current || (sU.current = !0, CU(!0), AW(PU, oU).then((UU => {
          GU.current ? (CU(!1), iU(UU)) : null !== UU && zF.i.showMessage({
            translationKey: UU
          })
        })))
      }), [oU, PU]);
      return (0, WU.jsxs)(WU.Fragment, {
        children: [(0, WU.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === aU && (0, WU.jsx)(NW, {
            reward: uU
          }), "claimable" === aU && (0, WU.jsx)(AU.r, {
            loading: gU,
            padDefaultFocus: !0,
            onClick: KU,
            children: eU("seasonPass:claimShort")
          }), (null !== dU || qU) && (0, WU.jsx)(AU.r, {
            className: "SeasonPassRewardPreviewSkip",
            loading: qU,
            padDefaultFocus: !0,
            onClick: () => {
              null !== dU && (async UU => {
                xU();
                const FU = await dW(eU, uU, PU, UU);
                LU(FU ? UU : null)
              })(dU)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${PU}:${dU}`
            },
            children: (0, WU.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [eU("seasonPass:skipToTier", {
                tier: PU
              }), (0, WU.jsx)("span", {
                children: "\xb7"
              }), (0, WU.jsx)(oo.d, {
                amount: null !== dU && void 0 !== dU ? dU : oU
              })]
            })
          }), !pU && bU && (0, WU.jsxs)(AU.z, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              xU(), (0, Qu.p)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === uU.kind ? uU.id : uU.kind
            },
            children: [(0, WU.jsx)(fn.b, {}), " ", eU("homePage:getHyperRank")]
          })]
        }), null !== vU && (0, WU.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, WU.jsx)(nU.c, {
            name: "triangle-exclamation"
          }), " ", eU(vU)]
        })]
      })
    }
    let WW = null;

    function KW(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tU = Fu.NotificationProvider.showCustomPopup({
        body: (0, WU.jsx)(eW, {
          reward: UU,
          rewardKey: uU,
          confirmedSkipPrice: FU
        })
      });
      WW = tU, tU.getResult().finally((() => {
        WW === tU && (WW = null)
      }))
    }

    function xW() {
      var UU;
      null === (UU = WW) || void 0 === UU || UU.tearDownNotification()
    }
    const LW = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function eW(UU) {
      var uU;
      let {
        reward: FU,
        rewardKey: tU,
        confirmedSkipPrice: aU
      } = UU;
      const {
        t: gU
      } = (0, NU.C)(), {
        userContext: dU
      } = (0, qU.b)(), AU = (0, Oo.f)("listen"), oU = "loaded" === AU.status ? AU.view : null, KU = (0, WA.F)(FU), xU = null === KU && null !== (0, WA.x)(FU), {
        tier: LU,
        track: eU
      } = tU, bU = null !== oU && LU === oU.config.tierCount, CU = null !== (uU = null === oU || void 0 === oU ? void 0 : oU.tileState(tU)) && void 0 !== uU ? uU : null, vU = (0, FW.g)((0, WA.r)(FU));
      return (0, WU.jsxs)("div", {
        className: pU()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${eU}`, {
          SeasonPassRewardPreviewFinal: bU
        }),
        children: [(0, WU.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, WU.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: gU("seasonPass:previewTier", {
              tier: LU
            })
          }), (0, WU.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === eU ? (0, WU.jsx)(fn.b, {}) : (0, WU.jsx)(nU.c, {
              name: "star"
            }), gU("hyper" === eU ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), bU && (0, WU.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: gU("seasonPass:finalReward")
          })]
        }), (0, WU.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, WA.o)(FU, gU)
        }), (0, WU.jsxs)("div", {
          className: pU()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== vU.src
          }),
          style: null !== vU.src ? {
            "--previewGameArt": `url("${vU.src}")`
          } : void 0,
          children: [null !== KU && (0, WU.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, WU.jsx)(tW.c, {
              profileEffect: KU,
              name: dU.getPlayerName(),
              cosmetics: dU.getPlayerCosmetics()
            })
          }), xU && (0, WU.jsx)(qW, {
            reward: FU
          }), null === KU && !xU && (0, WU.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, WU.jsx)(Do.e, {
              reward: FU
            })
          })]
        }), null !== oU && null !== CU && "empty" !== CU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsxs)("div", {
            className: pU()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${CU}`),
            children: [(0, WU.jsx)(nU.c, {
              name: LW[CU]
            }), bW(gU, oU, tU, CU)]
          }), (0, WU.jsx)(oW, {
            reward: FU,
            rewardKey: tU,
            tileState: CU,
            claiming: "loaded" === AU.status && AU.claimingKeys.has((0, wo.q)(tU)),
            hasHyperRank: oU.state.hasHyperRank,
            skipPrice: (0, wo.n)(oU) && ("free" === eU || oU.state.hasHyperRank) ? (0, uW.g)(oU.config, oU.state.xp, LU) : null,
            confirmedSkipPrice: aU,
            onClaim: () => {
              Oo.b.claim(tU)
            },
            closePreview: xW,
            reopenPreview: UU => {
              KW(FU, tU, UU)
            }
          })]
        })]
      })
    }

    function bW(UU, uU, FU, tU) {
      let {
        tier: aU,
        track: gU
      } = FU;
      const pU = "hyper" === gU && !uU.state.hasHyperRank;
      switch (tU) {
        case "claimed":
          return UU("seasonPass:claimed");
        case "claimable":
          return UU("seasonPass:previewClaimable");
        case "needsHyper":
          return UU("seasonPass:previewNeedsHyper");
        default:
          return (0, wo.n)(uU) ? UU(pU ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: aU
          }) : UU("seasonPass:seasonOver")
      }
    }

    function qW(UU) {
      let {
        reward: uU
      } = UU;
      const {
        userContext: FU
      } = (0, qU.b)(), aU = (0, tU.useRef)(null), {
        previewEmote: gU,
        playEmote: pU
      } = (0, aW.c)(), nU = (0, tU.useMemo)((() => (0, WA.x)(uU)), [uU]), NU = nU.emote;
      return (0, WU.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, WU.jsx)(tU.Suspense, {
          fallback: (0, WU.jsx)(EU.d, {}),
          children: (0, WU.jsx)(qA.b, {
            ref: aU,
            framing: "showcase",
            forcedCosmetics: nU.cosmetics,
            hA: gU.id,
            emotePlaySeq: gU.seq,
            onReady: () => {
              var UU, uU;
              null === (UU = aU.current) || void 0 === UU || UU.resetCamera(), null === (uU = aU.current) || void 0 === uU || uU.setAllCosmetics(FU.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== NU && pU(NU)
            }
          })
        })
      })
    }

    function CW(UU) {
      let {
        waitingCount: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)();
      return (0, Au.usePurchasesAllowed)(), (0, du.h)(), (0, Tn.k)() ? (0, WU.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [uU > 0 && (0, WU.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === uU ? FU("seasonPass:hyperRewardWaiting") : FU("seasonPass:hyperRewardsWaiting", {
            count: uU
          })
        }), (0, WU.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, WU.jsxs)(AU.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, Qu.p)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, WU.jsx)(fn.b, {}), " ", FU("homePage:getHyperRank")]
          }), uU > 0 && (0, WU.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: uU
          })]
        })]
      }) : null
    }

    function vW(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU
      } = (0, NU.C)(), {
        config: aU,
        state: gU
      } = uU, pU = aU.tierCount, nU = (0, wo.n)(uU) ? (0, uW.g)(aU, gU.xp, pU) : null, [dU, oU] = (0, tU.useState)(null), KU = (0, tU.useRef)(!0);
      if ((0, tU.useEffect)((() => (KU.current = !0, () => {
          KU.current = !1
        })), []), null === nU && null === dU) return null;
      return (0, WU.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, WU.jsx)(Po.e, {
          tooltipInner: (0, WU.jsx)("div", {
            className: "CircleInfoTooltip",
            children: FU(gU.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, WU.jsx)(AU.r, {
            loading: null !== dU,
            onClick: () => {
              null !== nU && null === dU && (async UU => {
                const uU = (0, uW.c)(aU, {
                  tier: pU,
                  track: gU.hasHyperRank ? "hyper" : "free"
                });
                if (!await dW(FU, uU, pU, UU)) return;
                oU(UU);
                const tU = await AW(pU, UU);
                KU.current && oU(null), null !== tU && zF.i.showMessage({
                  translationKey: tU
                })
              })(nU)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${pU}:${nU}`
            },
            children: (0, WU.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [FU("seasonPass:unlockAll"), (0, WU.jsx)("span", {
                children: "\xb7"
              }), (0, WU.jsx)(oo.d, {
                amount: null !== nU && void 0 !== nU ? nU : dU
              })]
            })
          })
        })
      })
    }
    var iW = FU(36873);

    function sW(UU) {
      var uU, FU;
      let {
        view: aU,
        claimingKeys: gU,
        hyperWaitingCount: nU,
        onClaim: dU
      } = UU;
      const {
        t: AU
      } = (0, NU.C)(), oU = (0, tU.useRef)(null), KU = (0, tU.useRef)(null);
      (0, LA.d)(KU);
      const {
        config: xU,
        tier: LU,
        xpIntoTier: eU,
        xpForNextTier: bU,
        state: CU
      } = aU, vU = (0, qU.b)().userContext.getOwnedCosmeticPacks(), iU = (0, wo.n)(aU), sU = (0, tU.useRef)(!1), GU = null !== (uU = null === (FU = aU.claimable[0]) || void 0 === FU ? void 0 : FU.tier) && void 0 !== uU ? uU : Math.min(LU + 1, xU.tierCount);
      (0, tU.useLayoutEffect)((() => {
        if (sU.current) return;
        const UU = oU.current,
          uU = UU.querySelector(`[data-tier="${GU}"]`).getBoundingClientRect(),
          FU = UU.getBoundingClientRect();
        UU.scrollLeft += uU.left - FU.left - .3 * UU.clientWidth, UU.scrollTop += uU.top - FU.top - .3 * UU.clientHeight
      }), [GU]), (0, tU.useEffect)((() => {
        const UU = oU.current;

        function uU(uU) {
          sU.current = !0, Math.abs(uU.deltaY) <= Math.abs(uU.deltaX) || UU.scrollWidth <= UU.clientWidth || (uU.preventDefault(), UU.scrollLeft += uU.deltaY)
        }
        return UU.addEventListener("wheel", uU, {
          passive: !1
        }), () => {
          UU.removeEventListener("wheel", uU)
        }
      }), []);
      const PU = bU > 0 ? eU / bU : 1;
      return (0, WU.jsxs)("div", {
        className: pU()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !CU.hasHyperRank
        }),
        children: [(0, WU.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, WU.jsxs)("div", {
            className: pU()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !CU.hasHyperRank
            }),
            ref: KU,
            children: [(0, WU.jsx)(UW.b, {
              track: "hyper",
              name: AU("seasonPass:hyperTrack"),
              locked: !CU.hasHyperRank
            }), !CU.hasHyperRank && (0, WU.jsx)(CW, {
              waitingCount: nU
            })]
          }), (0, WU.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, WU.jsx)(UW.b, {
              track: "free",
              name: AU("seasonPass:freeTrack")
            })
          })]
        }), (0, WU.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: oU,
          onPointerDown: () => {
            sU.current = !0
          },
          children: (0, WU.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [xU.tiers.map((UU => {
              const uU = UU.tier,
                FU = function(UU, uU, FU) {
                  if (UU <= uU) return "reached";
                  return FU && UU === uU + 1 ? "earning" : "locked"
                }(uU, LU, iU),
                tU = "earning" === FU;
              return (0, WU.jsx)(GW, {
                tierRewards: UU,
                final: uU === xU.tierCount,
                nodeState: FU,
                progress: tU ? PU : 0,
                freeState: aU.tileState({
                  tier: uU,
                  track: "free"
                }),
                hyperState: aU.tileState({
                  tier: uU,
                  track: "hyper"
                }),
                freeClaiming: gU.has((0, wo.q)({
                  tier: uU,
                  track: "free"
                })),
                hyperClaiming: gU.has((0, wo.q)({
                  tier: uU,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, WA.l)(xU, {
                  tier: uU,
                  track: "free"
                }, vU),
                hyperOwnedSuperGems: (0, WA.l)(xU, {
                  tier: uU,
                  track: "hyper"
                }, vU),
                hasHyperRank: CU.hasHyperRank,
                onClaim: dU
              }, uU)
            })), (0, WU.jsx)(vW, {
              view: aU
            })]
          })
        })]
      })
    }
    const GW = (0, tU.memo)((function(UU) {
      let {
        tierRewards: uU,
        final: FU,
        nodeState: tU,
        progress: aU,
        freeState: gU,
        hyperState: nU,
        freeClaiming: NU,
        hyperClaiming: dU,
        freeOwnedSuperGems: AU,
        hyperOwnedSuperGems: oU,
        hasHyperRank: KU,
        onClaim: xU
      } = UU;
      const {
        tier: LU
      } = uU;
      return (0, WU.jsxs)("div", {
        className: pU()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: FU
        }),
        "data-tier": LU,
        children: [(0, WU.jsx)(hW, {
          tier: LU,
          track: "hyper",
          reward: uU.hyper,
          tileState: nU,
          claiming: dU,
          ownedSuperGems: oU,
          hyperMark: PW(KU, nU),
          final: FU,
          onClaim: xU
        }), (0, WU.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, WU.jsx)("span", {
            className: pU()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === tU
            }),
            children: "earning" === tU && (0, WU.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * aU + "%"
              }
            })
          }), (0, WU.jsx)("span", {
            className: pU()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === tU
            })
          }), (0, WU.jsx)(iW.e, {
            tier: LU,
            state: tU,
            progress: aU
          })]
        }), (0, WU.jsx)(hW, {
          tier: LU,
          track: "free",
          reward: uU.free,
          tileState: gU,
          claiming: NU,
          ownedSuperGems: AU,
          hyperMark: null,
          final: FU,
          onClaim: xU
        })]
      })
    }));

    function PW(UU, uU) {
      return UU ? null : "claimed" === uU ? "bolt" : "padlock"
    }

    function hW(UU) {
      let {
        tier: uU,
        track: FU,
        reward: tU,
        tileState: aU,
        claiming: gU,
        ownedSuperGems: pU,
        hyperMark: nU,
        final: dU,
        onClaim: AU
      } = UU;
      const {
        t: oU
      } = (0, NU.C)();
      return tU ? (0, WU.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FU}`,
        children: (0, WU.jsx)(Do.f, {
          reward: tU,
          tileState: aU,
          track: FU,
          size: "large",
          onClaim: () => {
            AU({
              tier: uU,
              track: FU
            })
          },
          claiming: gU,
          hyperMark: nU,
          ownedSuperGems: pU,
          onPreview: () => {
            KW(tU, {
              tier: uU,
              track: FU
            })
          },
          children: dU && (0, WU.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: oU("seasonPass:finalReward")
          })
        })
      }) : (0, WU.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${FU}`
      })
    }

    function EW(UU) {
      let {
        show: uU
      } = UU;
      return uU ? (0, WU.jsx)(yW, {}) : null
    }

    function yW() {
      const {
        t: UU
      } = (0, NU.C)(), uU = (0, Oo.f)();
      return (0, tU.useEffect)((() => xW), []), (0, fo.i)((UU => {
        (0, Mu.reportAnalyticsClick)({
          id: "season_pass.open",
          value: UU
        })
      })), (0, WU.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === uU.status && (0, WU.jsx)(EU.d, {}), "error" === uU.status && (0, WU.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, WU.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: UU("seasonPass:errorLoad")
          }), (0, WU.jsx)(AU.f, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              Oo.b.retry()
            },
            children: UU("seasonPass:retry")
          })]
        }), "noSeason" === uU.status && (0, WU.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, WU.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, WA.h)(UU)
          })
        }), "loaded" === uU.status && (0, WU.jsx)(cW, {
          view: uU.view,
          claimingKeys: uU.claimingKeys
        })]
      })
    }

    function cW(UU) {
      let {
        view: uU,
        claimingKeys: FU
      } = UU;
      const tU = uU.config.tiers.filter((UU => "needsHyper" === uU.tileState({
          tier: UU.tier,
          track: "hyper"
        }))).length,
        aU = FU.size > 0;
      return (0, WU.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, WU.jsx)(Vo, {
          view: uU,
          claiming: aU
        }), (0, WU.jsx)(sW, {
          view: uU,
          claimingKeys: FU,
          hyperWaitingCount: tU,
          onClaim: zW
        }), (0, WU.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, WU.jsx)(Yo, {
            count: uU.claimable.length,
            claiming: aU
          }), !uU.state.hasHyperRank && (0, WU.jsx)(CW, {
            waitingCount: tU
          })]
        })]
      })
    }

    function zW(UU) {
      Oo.b.claim(UU).catch((UU => {
        console.error("Failed to claim season pass reward", UU)
      }))
    }
    var JW = FU(3699),
      SW = FU(6311);
    var ZW = FU(4796),
      jW = FU(36878);
    const QW = (0, FU(4036).d)() ? {
        Label: (0, tU.lazy)((() => Promise.all([FU.e(277), FU.e(337), FU.e(276), FU.e(279), FU.e(338), FU.e(336)]).then((() => FU(44691))).then((UU => ({
          default: UU.AchievementsTabLabel
        }))))),
        Shown: (0, tU.lazy)((() => Promise.all([FU.e(277), FU.e(337), FU.e(276), FU.e(279), FU.e(338), FU.e(336)]).then((() => FU(44691))).then((UU => ({
          default: UU.AchievementsTabShown
        }))))),
        Body: (0, tU.lazy)((() => Promise.all([FU.e(277), FU.e(337), FU.e(276), FU.e(279), FU.e(338), FU.e(336)]).then((() => FU(44691)))))
      } : null,
      rW = UU => {
        let {
          action: uU,
          padAction: FU
        } = UU;
        const {
          isTouchScreen: tU
        } = (0, cU.m)(["isTouchScreen"]), aU = (0, qa.z)();
        return tU && !aU ? null : (0, WU.jsx)(da.d, {
          className: "EverythingMenuTabKey",
          noaAction: uU,
          padHidesKey: !0,
          padMenuShortcut: FU
        })
      },
      IW = (0, tU.memo)((function() {
        const {
          t: UU
        } = (0, NU.C)(), {
          gameState: uU,
          openEverythingMenuName: FU,
          crosshairGameView: gU,
          everythingMenuOverLoadingScreen: nU
        } = (0, cU.m)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: dU
        } = (0, qU.b)(), oU = (0, op.k)(Date.now()), KU = (0, Au.usePurchasesAllowed)(), xU = (0, Qu.L)(), {
          view: LU
        } = (0, yF.z)(), eU = "dot" === xU || null === xU && "ready" === (null === LU || void 0 === LU ? void 0 : LU.kind), bU = (UU, uU) => (0, WU.jsx)(rW, {
          action: UU,
          padAction: uU
        }), [CU, vU] = (0, tU.useState)(null), [sU, GU] = (0, tU.useState)(null), PU = (0, tU.useRef)(null), hU = (0, tU.useRef)(null);
        (0, tU.useEffect)((() => {
          var UU;
          const uU = null === (UU = hU.current) || void 0 === UU ? void 0 : UU.querySelector(".EverythingMenuTabActive");
          null === uU || void 0 === uU || uU.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [FU]);
        const EU = {
            ..."inGame" === uU ? {} : (0, AU.ib)({
              focusOnClick: !1
            }),
            ...Cp.g
          },
          yU = UU => {
            const uU = (0, vp.d)((uU => {
              (0, AU.gb)(uU.currentTarget), cU.d.set({
                openEverythingMenuName: UU
              })
            }), "pointerup");
            return {
              ...EU,
              onPointerDown: UU => {
                EU.onPointerDown(UU), uU.onPointerDown(UU)
              },
              onPointerUp: UU => {
                EU.onPointerUp(UU), uU.onPointerUp(UU)
              },
              onClick: uU.onClick
            }
          },
          zU = QW && (0, WU.jsx)("div", {
            ...yU(mu.A),
            "data-pad-tab": !0,
            "data-pad-selected": FU === mu.A ? "true" : void 0,
            className: pU()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: FU === mu.A
            }),
            children: (0, WU.jsx)(tU.Suspense, {
              fallback: null,
              children: (0, WU.jsx)(QW.Label, {})
            })
          }),
          JU = null !== FU;
        (0, tU.useEffect)((() => {
          FU === mu.q.CUSTOMISATION ? (0, Mu.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, JW.h)()
          }) : null === FU && cU.d.get("everythingMenuOverLoadingScreen") && cU.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [FU]);
        const SU = FU !== mu.q.COSMETIC_SHOP && !gU,
          jU = FU === mu.q.SHOP;
        async function QU() {
          await async function() {
            if (!CU) return;
            await CU(), vU(null)
          }(), cU.d.set({
            openEverythingMenuName: null
          })
        }
        const rU = (0, tU.useRef)(null),
          IU = (0, tU.useCallback)((() => null !== rU.current && (0, io.h)(rU.current)), []);

        function kU() {
          IU() || QU()
        }(0, tU.useEffect)((() => (0, Kd.I)(IU)), [IU]);
        const BU = (0, tU.useMemo)((() => "inGame" === uU ? {
            text: UU("settingsMenu:exitGame"),
            onClick: () => {
              (0, vo.d)()
            }
          } : (0, ZU.isDiscordClient)() ? {
            text: UU("settingsMenu:exitGame"),
            onClick: () => {
              Hu.i.discordActivity().then((UU => {
                UU.exit("User exited the game")
              }))
            }
          } : null), [uU, UU]),
          MU = JU && !gU,
          XU = "inGame" !== uU,
          RU = MU && XU,
          fU = XU || FU === mu.A;
        (0, tU.useLayoutEffect)((() => {
          if (RU) return cU.d.set({
            menuCoversPage: !0
          }), () => {
            cU.d.set({
              menuCoversPage: !1
            })
          }
        }), [RU]);
        const lU = (0, tU.useRef)(null);
        ! function(UU, uU) {
          (0, tU.useEffect)((() => {
            var FU;
            const tU = (0, SW.e)();
            if (!uU || null === tU || !(0, SW.b)({
                site: ZU.siteUsed,
                isMobileApp: (0, iU.isMobileApp)(),
                isTouchScreen: cU.d.get("isTouchScreen")
              })) return;
            const aU = null === (FU = UU.current) || void 0 === FU ? void 0 : FU.querySelector(".EverythingMenuBackButton");
            return aU ? tU(aU) : void 0
          }), [UU, uU])
        }(lU, MU && !(0, Kd.j)(FU) && "inGame" === uU);
        const OU = (0, WU.jsx)("div", {
          className: pU()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== sU
          }),
          onClick: kU,
          children: (0, WU.jsx)(AU.n, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, WU.jsx)(ip.e, {
          showing: JU,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: jU,
          doGameplayStartStopOnShow: "inGame" === uU,
          children: (0, WU.jsx)(Gp.c, {
            className: pU()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: nU
            }),
            show: MU,
            children: (0, WU.jsx)(sp.c, {
              close: kU,
              togglePointerLock: !1,
              children: (0, WU.jsxs)("div", {
                className: "EverythingMenu",
                ref: lU,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": fU ? "1" : "0.85"
                },
                children: [!(0, Kd.j)(FU) && (0, WU.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, WU.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [BU && (0, WU.jsx)(AU.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        BU.onClick()
                      },
                      children: BU.text
                    }), JU && KU && (0, WU.jsx)("div", {
                      ...EU,
                      className: "EverythingMenuWallet",
                      title: UU("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Qu.p)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, WU.jsx)(Co.d, {})
                    })]
                  }), (0, WU.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: hU,
                    "data-pad-tabs": "1",
                    children: [(0, WU.jsxs)("div", {
                      ...yU(mu.q.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": FU === mu.q.SETTINGS ? "true" : void 0,
                      className: pU()("EverythingMenuTab", {
                        EverythingMenuTabActive: FU === mu.q.SETTINGS
                      }),
                      children: [UU("general:settings"), bU("OpenSettings", "pause")]
                    }), (0, WU.jsxs)("div", {
                      ...yU(mu.q.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": FU === mu.q.CUSTOMISATION ? "true" : void 0,
                      className: pU()("EverythingMenuTab", {
                        EverythingMenuTabActive: FU === mu.q.CUSTOMISATION
                      }),
                      children: [UU("general:player"), bU("OpenCharacterCustomization")]
                    }), iU.featureFlags.useSocialFeatures && (0, WU.jsxs)("div", {
                      ...yU(mu.q.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": FU === mu.q.SOCIAL ? "true" : void 0,
                      className: pU()("EverythingMenuTab", {
                        EverythingMenuTabActive: FU === mu.q.SOCIAL
                      }),
                      ...(0, Mu.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, FU === mu.q.SOCIAL),
                      children: [UU("socialBar:social"), (0, WU.jsx)(Ro.e, {})]
                    }), oU && (0, WU.jsxs)("div", {
                      ...yU(mu.q.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": FU === mu.q.SEASON_PASS ? "true" : void 0,
                      className: pU()("EverythingMenuTab", {
                        EverythingMenuTabActive: FU === mu.q.SEASON_PASS
                      }),
                      children: [(0, WU.jsx)("span", {
                        children: oU.emoji
                      }), UU("seasonPass:title")]
                    }), zU && QW && (0, WU.jsx)(tU.Suspense, {
                      fallback: zU,
                      children: (0, WU.jsx)(QW.Shown, {
                        children: zU
                      })
                    }), (0, yF.o)(LU) && (0, WU.jsxs)("div", {
                      ...yU(mu.q.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": FU === mu.q.COSMETIC_SHOP ? "true" : void 0,
                      className: pU()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: FU === mu.q.COSMETIC_SHOP
                      }),
                      children: [(0, WU.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: UU("store:title")
                      }), "new" === xU && (0, WU.jsx)(xA, {}), eU && (0, WU.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === uU && (0, WU.jsxs)("div", {
                      ...yU(mu.q.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": FU === mu.q.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: pU()("EverythingMenuTab", {
                        EverythingMenuTabActive: FU === mu.q.LOBBY_LEADERBOARD
                      }),
                      children: [UU("general:lobby"), bU("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, WU.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: OU
                  })]
                }), (0, Kd.j)(FU) && null === sU && OU, (0, Kd.j)(FU) && null !== sU && (0, aU.createPortal)(OU, sU), (0, WU.jsxs)("div", {
                  ref: rU,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, WU.jsx)(dp, {
                    show: FU === mu.q.SETTINGS,
                    setBeforeResumeCallback: vU
                  }), (0, WU.jsx)(ep, {
                    show: FU === mu.q.CUSTOMISATION
                  }), (0, WU.jsx)(SN.Provider, {
                    value: GU,
                    children: (0, WU.jsx)(tU.Suspense, {
                      fallback: null,
                      children: (0, WU.jsx)(nd, {
                        show: FU === mu.q.SHOP
                      })
                    })
                  }), (0, WU.jsx)(bd, {
                    show: FU === mu.q.LOBBY_LEADERBOARD
                  }), KU && (0, WU.jsx)(qo, {
                    show: FU === mu.q.COSMETIC_SHOP
                  }), !KU && (0, WU.jsx)(ao, {
                    show: FU === mu.q.COSMETIC_SHOP
                  }), (0, WU.jsx)(Mo, {
                    show: FU === mu.q.SOCIAL
                  }), (0, WU.jsx)(EW, {
                    show: FU === mu.q.SEASON_PASS
                  }), QW && FU === mu.A && (0, WU.jsx)(tU.Suspense, {
                    fallback: null,
                    children: (0, WU.jsx)(QW.Body, {})
                  })]
                }), (0, WU.jsx)(tU.Suspense, {
                  fallback: null,
                  children: (0, WU.jsx)(jW.h, {})
                }), !(0, iU.isMobileApp)() && (0, ZW.m)() && (0, Pp.h)(dU.getPlayerRanks()) && (0, WU.jsx)(Gp.c, {
                  ref: PU,
                  className: pU()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: jU
                  }),
                  show: SU,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, WU.jsx)(so.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: PU
                    },
                    showing: JU && SU,
                    verticalAlign: "center",
                    horizontalAlign: jU ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36820: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      f: () => eU
    });
    FU(36825);
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1424),
      nU = FU(1796),
      NU = FU(4134),
      dU = FU(1712),
      AU = FU(3826),
      oU = FU(4940),
      WU = FU(3467),
      KU = FU(1548);

    function xU(UU) {
      let {
        endsAt: uU,
        className: FU
      } = UU;
      return (0, KU.jsxs)("span", {
        className: gU()("NewPlayerDealClock", FU),
        children: [(0, KU.jsx)(dU.c, {
          name: "hourglass"
        }), (0, KU.jsx)(NU.g, {
          toTime: uU
        })]
      })
    }

    function LU(UU) {
      let {
        offered: uU,
        needsLogin: FU,
        busy: tU,
        highlight: aU,
        onBuy: NU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)(), {
        pack: xU
      } = uU, LU = (0, oU.h)(uU.package);
      return (0, KU.jsxs)("div", {
        className: gU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: aU
        }),
        children: [(0, KU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, KU.jsx)("img", {
            src: WU.e[uU.tier],
            alt: "",
            draggable: !1
          }), (0, KU.jsx)("span", {
            className: "NewPlayerDealTag",
            children: dU("newPlayerDeal:tag")
          })]
        }), (0, KU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, KU.jsx)(AU.d, {
            className: "NewPlayerDealPackAmount",
            amount: xU.gems
          }), (0, KU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: dU("newPlayerDeal:split", {
              usual: xU.usualGems.toLocaleString(),
              bonus: (xU.gems - xU.usualGems).toLocaleString()
            })
          })]
        }), (0, KU.jsx)(nU.r, {
          className: "NewPlayerDealBuy",
          loading: tU,
          onClick: NU,
          ariaLabel: dU("newPlayerDeal:buyLabel", {
            amount: xU.gems.toLocaleString(),
            price: LU
          }),
          children: dU(FU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: LU
          })
        })]
      })
    }

    function eU(UU) {
      let {
        view: uU,
        needsLogin: FU,
        busy: aU,
        highlight: nU,
        onBuy: NU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)();
      return (0, KU.jsxs)("div", {
        className: gU()("NewPlayerDealPacks", uU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [uU.packs.map(((UU, uU) => (0, KU.jsxs)(tU.Fragment, {
          children: [uU > 0 && (0, KU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, KU.jsx)("i", {})
          }), (0, KU.jsx)(LU, {
            offered: UU,
            needsLogin: FU,
            busy: aU,
            highlight: nU === UU.pack.packageId,
            onBuy: () => {
              NU(UU)
            }
          })]
        }, UU.pack.packageId))), (0, KU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, KU.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: dU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36829: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => sU,
      g: () => PU
    });
    FU(36825);
    var tU = FU(4929),
      aU = FU(1833),
      gU = FU(4918),
      pU = FU(4902),
      nU = FU(4391),
      NU = FU(4403),
      dU = FU(1424),
      AU = FU(1667),
      oU = FU(1342),
      WU = FU(1796),
      KU = FU(1712),
      xU = FU(3826),
      LU = FU(4157),
      eU = FU(4103),
      bU = FU(4112),
      qU = FU(4119),
      CU = FU(1548);
    const vU = new nU.c(NU.getBillingClient, NU.addPurchaseRecordListener);

    function iU(UU, uU) {
      null !== UU && (0, eU.l)(UU) || ((0, aU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${uU.pack.packageId}`
      }), null !== UU && (0, eU.s)(UU), sU(uU.pack.gems))
    }

    function sU(UU) {
      AU.NotificationProvider.showCustomPopup({
        body: uU => (0, CU.jsx)(GU, {
          gems: UU,
          close: uU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function GU(UU) {
      let {
        gems: uU,
        close: FU
      } = UU;
      const {
        t: tU
      } = (0, dU.C)();
      return (0, CU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, CU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, CU.jsx)(KU.c, {
            name: "circle-check"
          }), (0, CU.jsx)(xU.d, {
            amount: uU
          }), (0, CU.jsx)("span", {
            children: tU("newPlayerDeal:added")
          })]
        }), (0, CU.jsx)(WU.r, {
          className: "NewPlayerDealAddedOk",
          onClick: FU,
          children: tU("general:ok")
        })]
      })
    }

    function PU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: FU
      } = (0, oU.b)(), aU = (UU, FU) => {
        uU(), (0, gU.e)(UU, FU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: nU,
        notice: dU,
        buy: AU
      } = (0, pU.c)(aU), WU = (0, NU.usePageBillingEligible)(FU), KU = (0, bU.i)(), xU = null === KU ? !WU : KU.guest && !FU.isLoggedIn();
      return {
        purchaseUnderWay: nU,
        notice: dU,
        needsLogin: xU,
        buyPack: function(uU, gU) {
          (0, eU.B)("new_player_deal.buy", (0, qU.d)(uU.arm, UU, gU.pack.packageId)), null === KU ? AU(function(UU) {
            return {
              sku: UU.pack.packageId,
              tier: UU.tier,
              amount: UU.pack.gems,
              bonusPercent: 0,
              package: UU.package
            }
          }(gU), null, "newPlayerDeal", {
            followPending: !1
          }).then((UU => {
            ! function(UU, uU, FU) {
              const aU = (0, eU.e)(uU);
              switch (UU.kind) {
                case "completed":
                  iU(aU, FU);
                  break;
                case "pending":
                case "blocked":
                  vU.followForPage(UU.intentId, (() => {
                    LU.premiumCurrencyWalletStore.refresh(), iU(aU, FU)
                  }));
                  break;
                case "unknownPackage":
                  (0, eU.F)(uU, null);
                  break;
                case "failed":
                  UU.errorKey === tU.c.newPlayerDealUnavailable && (0, eU.F)(uU, null)
              }
            }(UU, FU, gU)
          })) : xU ? aU(gU.pack.packageId, null) : iU((0, eU.e)(FU), gU)
        }
      }
    }
  },
  36751: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(1833),
      aU = FU(1828),
      gU = FU(2557),
      pU = FU(2363),
      nU = FU(1548);

    function NU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function dU(UU) {
      var uU, FU;
      let {
        title: dU,
        buttonText: AU,
        onClick: oU,
        analyticsClick: WU,
        touchPressOn: KU
      } = UU;
      return (0, nU.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, tU.getAnalyticsClickAttributes)(WU),
        ...KU ? (0, aU.d)(oU, KU) : {
          onClick: oU
        },
        children: [(0, nU.jsx)(gU.b, {
          className: "ShopHyperOfferLogo"
        }), (0, nU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, nU.jsx)(pU.c, {
            text: null !== (uU = NU(dU)) && void 0 !== uU ? uU : ""
          })
        }), (0, nU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, nU.jsx)(pU.c, {
            text: null !== (FU = NU(AU)) && void 0 !== FU ? FU : ""
          })
        })]
      })
    }
  },
  36617: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => eU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(6145),
      pU = FU(1424),
      nU = FU(1712),
      NU = FU(1796),
      dU = FU(1849),
      AU = FU(1667),
      oU = FU(4023),
      WU = FU(1548);
    const KU = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function xU(UU) {
      let {
        platform: uU
      } = UU;
      const FU = "youtube" === uU;
      return (0, WU.jsxs)("span", {
        className: aU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: FU
        }),
        children: [FU && (0, WU.jsx)(oU.c, {
          variant: "white"
        }), !FU && (0, WU.jsx)(nU.c, {
          name: KU[uU].icon,
          kit: "brands"
        })]
      })
    }

    function LU(UU) {
      let {
        platform: uU,
        link: FU,
        editable: tU,
        userContext: aU,
        onLinksUpdated: oU
      } = UU;
      const {
        t: LU
      } = (0, pU.C)(), eU = KU[uU];
      if (!FU && !tU) return null;

      function bU() {
        var UU;
        if (!aU || !oU) return;
        AU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: eU.name
            }
          },
          prefixText: gU.t[uU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === FU || void 0 === FU ? void 0 : FU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: FU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await dU.e.setSocialLink(aU, uU, UU.value) : await dU.e.clearSocialLink(aU, uU), oU()
          } catch (FU) {
            console.error("Failed to update social link", FU), AU.NotificationProvider.showAlertPopup({
              title: FU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (FU) {
        const UU = `@${FU.handle}`;
        return (0, WU.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: eU.color
          },
          href: FU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, WU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, WU.jsx)(xU, {
              platform: uU
            }), (0, WU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, WU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), tU && (0, WU.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, NU.ib)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), bU()
            },
            children: (0, WU.jsx)(nU.c, {
              name: "pen-to-square"
            })
          }), !tU && (0, WU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, WU.jsx)(nU.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, WU.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: eU.color
        },
        ...(0, NU.ib)(),
        onClick: () => {
          bU()
        },
        children: [(0, WU.jsx)(xU, {
          platform: uU
        }), (0, WU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, WU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: eU.name
          }), (0, WU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: LU("homePage:profileSocialLinkAdd")
          })]
        }), (0, WU.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, WU.jsx)(nU.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function eU(UU) {
      let {
        socialLinks: uU,
        editable: FU = !1,
        userContext: tU,
        onLinksUpdated: aU
      } = UU;
      if (!FU && 0 === uU.length) return null;
      const pU = new Map(uU.map((UU => [UU.platform, UU]))),
        nU = FU ? gU.q : uU.map((UU => UU.platform));
      return (0, WU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, WU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: nU.map((UU => (0, WU.jsx)(LU, {
            platform: UU,
            link: pU.get(UU),
            editable: FU,
            userContext: tU,
            onLinksUpdated: aU
          }, UU)))
        })
      })
    }
  },
  36780: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1548);

    function pU(UU) {
      let {
        owned: uU,
        total: FU
      } = UU;
      return FU <= 1 ? null : (0, gU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: FU
        }, ((UU, FU) => (0, gU.jsx)("span", {
          className: aU()("TierPip", {
            Filled: FU < uU
          })
        }, FU)))
      })
    }
  },
  36816: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(55),
      aU = FU(5441);

    function gU() {
      const [UU, uU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        let UU = !0;
        return (0, aU.d)().then((() => {
          UU && uU(!0)
        })), () => {
          UU = !1
        }
      }), []), UU
    }
  },
  36846: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(2400),
      aU = FU(1849);
    const gU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(UU, uU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [tU, aU] of uU) this.pending.set(tU, aU);
        if (null !== this.timer) return;
        const FU = this.lastSentAt + 1100 - Date.now();
        FU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const uU = Array.from(this.pending, (UU => {
          let [uU, FU] = UU;
          return {
            hU: uU,
            EU: FU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aU.e.updateCosmetics(UU, uU).catch((UU => {
          console.error("Failed to update cosmetics", UU)
        }))
      }
    };

    function pU(UU, uU) {
      for (const [FU, tU] of uU) UU.setPlayerCosmetics(FU, tU);
      if (null === tU.gameBridge.latest("connectedGame").websocketUrl) gU.save(UU, uU);
      else
        for (const [FU, aU] of uU) tU.gameBridge.send("updateMyCosmetic", {
          hU: FU,
          EU: aU
        })
    }
  },
  36848: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => xU,
      e: () => AU,
      f: () => bU,
      i: () => dU,
      k: () => oU,
      m: () => LU,
      q: () => KU
    });
    var tU = FU(3509),
      aU = FU(1900),
      gU = FU(3516),
      pU = FU(1906),
      nU = FU(36857),
      NU = FU(1487);

    function dU(UU, uU, FU) {
      return !(0, tU.x)(UU, uU) && !(0, tU.G)(UU, uU, FU)
    }

    function AU(UU, uU, FU, tU) {
      return Object.entries(UU).filter((UU => {
        let [aU, gU] = UU;
        return uU[aU] !== gU && !dU(aU, gU, FU) && !tU(aU, gU)
      }))
    }

    function oU(UU, uU) {
      return !(0, tU.D)(UU, uU)
    }

    function WU(UU) {
      return Object.entries(UU).filter((UU => {
        let [uU, FU] = UU;
        return !(0, tU.x)(uU, FU)
      }))
    }

    function KU(UU, uU) {
      return oU(UU, uU) && WU(UU).some((UU => {
        let [FU, aU] = UU;
        return (0, tU.G)(FU, aU, uU)
      }))
    }

    function xU(UU) {
      return aU.q.find((uU => (0, aU.i)(uU) === UU))
    }

    function LU(UU, uU) {
      return aU.y.includes(UU) && null === (0, tU.n)(UU, uU)
    }

    function eU(UU, uU, FU) {
      var aU;
      if (!dU(UU, uU, FU)) return null;
      const pU = (0, gU.i)(UU, uU).cosmeticPack;
      return LU(pU, FU) ? pU : null !== (aU = (0, tU.h)(UU, uU).find((UU => LU(UU, FU)))) && void 0 !== aU ? aU : null
    }

    function bU(UU, uU, FU) {
      const gU = function(UU, uU) {
          for (const [aU, gU] of Object.entries(pU.e)) {
            var FU;
            if (!(0, nU.f)(gU.cosmetics, UU) || !oU(gU.cosmetics, uU)) continue;
            const pU = null !== (FU = xU(aU)) && void 0 !== FU ? FU : gU.cosmeticPack;
            if (Object.entries(gU.cosmetics).every((UU => {
                let [FU, aU] = UU;
                return !dU(FU, aU, uU) || (0, tU.d)(pU, FU, aU)
              })) && LU(pU, uU)) return pU
          }
          return null
        }(uU, FU),
        AU = null === gU ? [] : [{
          kind: "characters",
          pack: gU
        }],
        WU = "characters" === UU ? NU.r : [UU, ...NU.r.filter((uU => uU !== UU))];
      for (const pU of WU) {
        const UU = uU[pU];
        if (void 0 === UU || null !== gU && (0, tU.d)(gU, pU, UU)) continue;
        const nU = eU(pU, UU, FU);
        if (null === nU) continue;
        const NU = void 0 === (0, aU.i)(nU) ? -1 : AU.findIndex((UU => UU.pack === nU)); - 1 === NU ? AU.push({
          kind: pU,
          pack: nU
        }) : AU[NU] = {
          kind: "characters",
          pack: nU
        }
      }
      return AU
    }
  },
  36691: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => LU,
      f: () => xU
    });
    FU(36698);
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(36682);

    function nU(UU, uU) {
      return Math.max(1, Math.round(UU * uU))
    }

    function NU(UU, uU) {
      const FU = uU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        tU = function(UU, uU) {
          if (UU.lines) return nU(UU.lineThickness, uU) % 2;
          if (UU.dot) return nU(UU.dotSize, uU) % 2;
          return dU(UU, uU) % 2
        }(UU, uU),
        aU = AU(UU.lineThickness * FU, tU),
        gU = nU(UU.lineLength, FU),
        pU = Math.round(UU.gap * FU),
        NU = UU.outline > 0 ? nU(UU.outline, FU) : 0,
        WU = [];
      if (UU.lines && (WU.push({
          x: aU + pU,
          y: 0,
          w: gU,
          h: aU,
          arm: "right"
        }), WU.push({
          x: -pU - gU,
          y: 0,
          w: gU,
          h: aU,
          arm: "left"
        }), WU.push({
          x: 0,
          y: aU + pU,
          w: aU,
          h: gU,
          arm: "down"
        }), UU.tStyle || WU.push({
          x: 0,
          y: -pU - gU,
          w: aU,
          h: gU,
          arm: "up"
        }), 0 === pU && WU.push({
          x: 0,
          y: 0,
          w: aU,
          h: aU
        })), UU.dot) {
        const uU = AU(UU.dotSize * FU, tU),
          gU = UU.lines && 0 === pU && UU.dotSize > UU.lineThickness ? Math.max(uU, aU + 2) : uU,
          nU = (aU - gU) / 2;
        WU.push({
          x: nU,
          y: nU,
          w: gU,
          h: gU
        })
      }
      const KU = WU.map((UU => ({
        ...UU,
        x: UU.x - NU,
        y: UU.y - NU,
        w: UU.w + 2 * NU,
        h: UU.h + 2 * NU
      })));
      let xU = null,
        LU = null;
      if (UU.circle) {
        const uU = nU(UU.circleThickness, FU),
          gU = function(UU, uU) {
            return UU + (UU % 2 === uU ? 0 : 1)
          }(dU(UU, FU), tU),
          pU = (aU - gU) / 2;
        xU = oU(pU, gU, uU), NU > 0 && (LU = oU(pU - NU, gU + 2 * NU, uU + 2 * NU))
      }
      return {
        cell: aU,
        fills: WU,
        outlines: NU > 0 ? KU : [],
        ring: xU,
        ringOutline: LU
      }
    }

    function dU(UU, uU) {
      return Math.round(UU.circleRadius * uU * 2 + nU(UU.circleThickness, uU))
    }

    function AU(UU, uU) {
      return Math.max(2 - uU, 2 * Math.round((UU - uU) / 2) + uU)
    }

    function oU(UU, uU, FU) {
      const tU = 2 * FU >= uU - 1;
      return {
        x: UU,
        y: UU,
        size: uU,
        border: Math.min(FU, Math.floor(uU / 2)),
        filled: tU
      }
    }
    var WU = FU(1548);
    const KU = 1.4;

    function xU(UU, uU) {
      return UU && uU ? `scale(${KU})` : "scale(1)"
    }

    function LU(UU) {
      return "classic" === UU.settings.style ? (0, WU.jsx)(qU, {
        ...UU
      }) : (0, WU.jsx)(hU, {
        ...UU
      })
    }
    const eU = .125;

    function bU(UU, uU) {
      const FU = {};
      if (UU.color !== pU.d.color && (FU.color = (0, pU.f)(UU.color)), UU.opacity !== pU.d.opacity && (FU.opacity = UU.opacity / 100), UU.outline !== pU.d.outline || UU.outlineColor !== pU.d.outlineColor) {
        const uU = UU.outline,
          tU = (0, pU.f)(UU.outlineColor);
        FU.textShadow = uU > 0 ? `-${uU}px 0 ${tU}, 0 ${uU}px ${tU}, ${uU}px 0 ${tU}, 0 -${uU}px ${tU}` : "none"
      }
      if (UU.size !== pU.d.size) {
        const tU = UU.size / 100;
        FU.fontSize = uU ? `calc(max(1.3rem, 18px) * ${tU})` : `calc(1.3rem * ${tU})`, FU.marginTop = `-${eU}em`, FU.transformOrigin = `50% calc(50% + ${eU}em)`
      }
      return FU
    }

    function qU(UU) {
      let {
        settings: uU,
        touch: FU,
        inPreview: tU,
        inEditor: gU,
        pressed: pU = !1,
        pressRef: nU
      } = UU;
      return (0, WU.jsx)("div", {
        className: aU()("Crosshair", {
          Touch: FU,
          CrosshairInPreview: tU,
          CrosshairInEditor: gU || tU
        }),
        ref: nU,
        style: {
          transform: xU(pU, uU.growOnClick),
          ...bU(uU, FU)
        },
        children: "+"
      })
    }

    function CU(UU, uU) {
      return UU / uU + "px"
    }

    function vU(UU, uU, FU, tU) {
      return {
        ...GU(UU, uU, FU),
        width: CU(UU.w, FU),
        height: CU(UU.h, FU),
        background: tU
      }
    }

    function iU(UU, uU, FU) {
      return {
        left: CU(UU.x, uU),
        top: CU(UU.y, uU),
        width: CU(UU.size, uU),
        height: CU(UU.size, uU),
        borderWidth: CU(UU.border, uU),
        borderColor: FU,
        background: UU.filled ? FU : void 0
      }
    }
    const sU = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function GU(UU, uU, FU) {
      const [tU, aU] = UU.arm ? sU[UU.arm] : [0, 0], gU = Math.round(uU * FU);
      return {
        left: CU(UU.x + tU * gU, FU),
        top: CU(UU.y + aU * gU, FU)
      }
    }

    function PU(UU) {
      return UU.arm ? {
        "data-arm": UU.arm,
        "data-x": UU.x,
        "data-y": UU.y
      } : {}
    }

    function hU(UU) {
      let {
        settings: uU,
        inPreview: FU,
        inEditor: tU,
        pressed: nU = !1,
        spread: dU,
        spreadRef: AU
      } = UU;
      const oU = (0, gU.useRef)(null),
        {
          box: xU,
          dpr: LU
        } = function(UU) {
          const [uU, FU] = (0, gU.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, gU.useLayoutEffect)((() => {
            const uU = UU.current;
            if (!uU) return;
            const tU = () => {
              const UU = uU.getBoundingClientRect(),
                tU = window.devicePixelRatio || 1;
              FU((uU => uU.dpr === tU && uU.box.left === UU.left && uU.box.top === UU.top && uU.box.width === UU.width && uU.box.height === UU.height ? uU : {
                box: {
                  left: UU.left,
                  top: UU.top,
                  width: UU.width,
                  height: UU.height
                },
                dpr: tU
              }))
            };
            tU();
            const aU = new ResizeObserver(tU);
            return aU.observe(uU), window.addEventListener("resize", tU), window.addEventListener("scroll", tU, !0), () => {
              aU.disconnect(), window.removeEventListener("resize", tU), window.removeEventListener("scroll", tU, !0)
            }
          }), [UU]), uU
        }(oU),
        eU = (0, gU.useRef)(LU);
      eU.current = LU;
      const bU = NU(uU, LU, nU && uU.growOnClick ? KU : 1),
        qU = function(UU, uU, FU) {
          const tU = Math.round((UU.left + UU.width / 2) * FU - uU / 2),
            aU = Math.round((UU.top + UU.height / 2) * FU - uU / 2);
          return {
            x: tU / FU - UU.left,
            y: aU / FU - UU.top
          }
        }(xU, bU.cell, LU),
        CU = (0, pU.f)(uU.color),
        sU = (0, pU.f)(uU.outlineColor),
        hU = (0, gU.useRef)(0);
      (0, gU.useLayoutEffect)((() => {
        if (AU) return AU.current = UU => {
          var uU;
          hU.current = UU, null === (uU = oU.current) || void 0 === uU || uU.querySelectorAll("[data-arm]").forEach((uU => {
            Object.assign(uU.style, GU(function(UU) {
              return {
                x: Number(UU.dataset.x),
                y: Number(UU.dataset.y),
                arm: UU.dataset.arm
              }
            }(uU), UU, eU.current))
          }))
        }, () => {
          AU.current = null
        }
      }), [AU]);
      const EU = null !== dU && void 0 !== dU ? dU : hU.current;
      return (0, WU.jsx)("div", {
        ref: oU,
        className: aU()("CrosshairShapes", {
          CrosshairInPreview: FU,
          CrosshairInEditor: tU || FU,
          CrosshairSpreads: void 0 !== AU
        }),
        children: (0, WU.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: qU.x,
            top: qU.y,
            opacity: uU.opacity / 100
          },
          children: (0, WU.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [bU.ringOutline && (0, WU.jsx)("div", {
              className: "CrosshairRing",
              style: iU(bU.ringOutline, LU, sU)
            }), bU.outlines.map(((UU, uU) => (0, WU.jsx)("div", {
              className: "CrosshairPart",
              ...PU(UU),
              style: vU(UU, EU, LU, sU)
            }, `o${uU}`))), bU.ring && (0, WU.jsx)("div", {
              className: "CrosshairRing",
              style: iU(bU.ring, LU, CU)
            }), bU.fills.map(((UU, uU) => (0, WU.jsx)("div", {
              className: "CrosshairPart",
              ...PU(UU),
              style: vU(UU, EU, LU, CU)
            }, `f${uU}`)))]
          })
        })
      })
    }
  },
  36700: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU,
      e: () => eU,
      h: () => LU
    });
    var tU = FU(36682);
    const aU = "XH1-",
      gU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      pU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      nU = ["color", "outlineColor"],
      NU = 1 + 3 * nU.length + pU.length + 1,
      dU = Math.ceil(8 * NU / Math.log2(62)),
      AU = aU.length + dU;

    function oU(UU) {
      let uU = 90;
      for (const FU of UU) uU = 31 * uU + FU & 255;
      return uU
    }
    const WU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      KU = BigInt(WU.length);

    function xU(UU, uU) {
      let FU = 0n;
      for (const aU of UU) {
        const UU = WU.indexOf(aU);
        if (UU < 0) return null;
        FU = FU * KU + BigInt(UU)
      }
      if (FU >> BigInt(8 * uU) !== 0n) return null;
      const tU = [];
      for (let aU = 0; aU < uU; aU++) tU.unshift(Number(0xffn & FU)), FU >>= 8n;
      return tU
    }

    function LU(UU) {
      let uU = "shapes" === UU.style ? 1 : 0;
      gU.forEach(((FU, tU) => {
        UU[FU] && (uU |= 1 << tU + 1)
      }));
      const FU = [uU];
      for (const aU of nU) {
        const uU = (0, tU.e)(aU, UU[aU]);
        FU.push(uU >> 16 & 255, uU >> 8 & 255, 255 & uU)
      }
      for (const aU of pU) {
        const {
          min: uU,
          step: gU
        } = tU.b[aU];
        FU.push(Math.round(((0, tU.e)(aU, UU[aU]) - uU) / gU))
      }
      return FU.push(oU(FU)), aU + function(UU, uU) {
        let FU = 0n;
        for (const aU of UU) FU = FU << 8n | BigInt(aU);
        let tU = "";
        for (let aU = 0; aU < uU; aU++) tU = WU[Number(FU % KU)] + tU, FU /= KU;
        return tU
      }(FU, dU)
    }

    function eU(UU) {
      for (const uU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${dU}})`, "gi"))) {
        const UU = bU(xU(uU[1], NU));
        if (UU) return UU
      }
      return null
    }

    function bU(UU) {
      if (!UU || UU.length !== NU || oU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
      const uU = UU[0],
        FU = {
          ...tU.d,
          style: 1 & uU ? "shapes" : "classic"
        };
      gU.forEach(((UU, tU) => {
        FU[UU] = 0 !== (uU & 1 << tU + 1)
      }));
      let aU = 1;
      for (const tU of nU) FU[tU] = UU[aU] << 16 | UU[aU + 1] << 8 | UU[aU + 2], aU += 3;
      for (const gU of pU) {
        const {
          min: uU,
          step: pU
        } = tU.b[gU];
        FU[gU] = (0, tU.e)(gU, uU + UU[aU] * pU), aU++
      }
      return FU
    }
  },
  36682: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      d: () => aU,
      e: () => gU,
      f: () => dU,
      g: () => NU,
      j: () => AU,
      k: () => nU,
      m: () => pU
    });
    const tU = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      aU = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function gU(UU, uU) {
      var FU;
      const {
        min: gU,
        max: pU,
        step: nU
      } = tU[UU];
      if (!Number.isFinite(uU)) return aU[UU];
      const NU = (null !== (FU = String(nU).split(".")[1]) && void 0 !== FU ? FU : "").length,
        dU = Number((Math.round(uU / nU) * nU).toFixed(NU));
      return Math.min(pU, Math.max(gU, dU))
    }

    function pU(UU, uU, FU) {
      const tU = "number" === typeof FU ? gU(uU, FU) : FU;
      return {
        ...UU,
        [uU]: tU
      }
    }

    function nU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aU).every((tU => FU.includes(tU) || UU[tU] === uU[tU]))
    }

    function NU(UU) {
      return nU(UU, aU)
    }

    function dU(UU) {
      return `#${UU.toString(16).padStart(6,"0")}`
    }

    function AU(UU) {
      const uU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
      return uU ? parseInt(uU[1], 16) : null
    }
  },
  36706: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      h: () => WU
    });
    var tU = FU(55),
      aU = FU(34),
      gU = FU(36700),
      pU = FU(36682);
    const nU = "crosshairCode";
    let NU = null;
    const dU = new Set;

    function AU() {
      if (null === NU) {
        var UU;
        const uU = aU.g.getItem(nU);
        NU = null !== (UU = "string" === typeof uU ? (0, gU.e)(uU) : null) && void 0 !== UU ? UU : pU.d
      }
      return NU
    }

    function oU(UU) {
      NU = UU, (0, pU.g)(UU) ? aU.g.removeItem(nU) : aU.g.setItem(nU, (0, gU.h)(UU));
      for (const uU of dU) uU()
    }

    function WU() {
      const [UU, uU] = (0, tU.useState)(AU);
      return (0, tU.useEffect)((() => {
        const UU = () => {
          uU(AU())
        };
        return UU(), FU = UU, dU.add(FU), () => {
          dU.delete(FU)
        };
        var FU
      }), []), UU
    }
  },
  36783: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      g: () => pU,
      h: () => gU
    });
    var tU = FU(55);
    const aU = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(UU) {
        var uU;
        return null !== (uU = this.inFlight.get(UU)) && void 0 !== uU ? uU : 0
      }
      setInFlight(UU, uU) {
        this.getInFlight(UU) !== uU && (this.inFlight.set(UU, uU), this.notify())
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      getLanding(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = this.landings.get(UU)) || void 0 === FU ? void 0 : FU.at(-1)) && void 0 !== uU ? uU : null
      }
      hasLanding(UU, uU) {
        var FU, tU;
        return null !== (FU = null === (tU = this.landings.get(UU)) || void 0 === tU ? void 0 : tU.includes(uU)) && void 0 !== FU && FU
      }
      addLanding(UU, uU) {
        var FU;
        const tU = null !== (FU = this.landings.get(UU)) && void 0 !== FU ? FU : [];
        return this.landings.set(UU, [...tU, uU]), this.notify(), () => {
          this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== uU))), this.notify()
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    };

    function gU(UU, uU) {
      const [FU, gU] = (0, tU.useState)((() => aU.getInFlight(UU)));
      return (0, tU.useLayoutEffect)((() => {
        const uU = () => {
          gU(aU.getInFlight(UU))
        };
        return uU(), aU.subscribe(uU)
      }), [UU]), Math.max(0, uU - FU)
    }

    function pU(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, tU.useLayoutEffect)((() => {
        if (FU) return aU.addLanding(UU, uU.current)
      }), [UU, uU, FU])
    }
  },
  36719: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => pU,
      k: () => NU,
      l: () => dU,
      p: () => nU
    });
    var tU = FU(101),
      aU = FU(2170);
    const gU = ".bloxdreplay",
      pU = "application/octet-stream";

    function nU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${gU}`
    }

    function NU() {
      return !(0, tU.isMobileApp)()
    }

    function dU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU();
      return (0, aU.e)(new Blob([UU], {
        type: pU
      }), uU), uU
    }
  },
  36903: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      f: () => gU
    });
    var tU = FU(10960);
    let aU = {
      open: async () => {
        throw new Error(tU.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function gU(UU) {
      aU = UU
    }

    function pU() {
      return aU
    }
  },
  10960: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => dU,
      f: () => AU,
      i: () => NU
    });
    var tU = FU(25);
    const aU = 1500,
      gU = 1e3,
      pU = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      nU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function NU(UU) {
      return UU instanceof Error && nU.has(UU.message) ? UU.message : void 0
    }

    function dU(UU) {
      tU.h.ao("hideBottomMessage", UU.text)
    }

    function AU(UU) {
      var uU;
      const FU = null !== (uU = UU.timeoutMs) && void 0 !== uU ? uU : "Error" === UU.type ? aU : gU;
      tU.h.ao("showBottomMessage", {
        message: UU.text,
        timeoutLength: FU,
        type: UU.type
      })
    }
  },
  36680: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    var tU = FU(22);

    function aU(UU, uU) {
      return UU && !uU
    }

    function gU() {
      return aU(tU.d.get("isTouchScreen"), tU.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6311: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => gU,
      f: () => aU
    });
    let tU = null;

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }

    function pU(UU) {
      return "bloxd" === UU.site && !UU.isMobileApp && !UU.isTouchScreen
    }
  },
  36788: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => NU,
      D: () => AU,
      G: () => bU,
      d: () => gU,
      g: () => aU,
      i: () => nU,
      l: () => oU,
      m: () => dU,
      n: () => pU,
      r: () => xU,
      t: () => LU,
      v: () => qU,
      z: () => WU
    });
    var tU = FU(384);
    const aU = "bedwarsHud:",
      gU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function pU(UU) {
      if ("" !== UU) return {
        "--team": (0, tU.X)(UU),
        "--teamText": (0, tU.Z)(UU)
      }
    }

    function nU(UU) {
      return `${(0,tU.U)(UU)} Bed`
    }

    function NU(UU) {
      const uU = /^_?(\w+) Bed$/.exec(UU);
      return uU ? (0, tU.M)(uU[1]) : null
    }

    function dU(UU, uU) {
      return UU(`${aU}team_${uU}`)
    }

    function AU(UU, uU) {
      return [...UU.filter((UU => {
        let [FU] = UU;
        return FU === uU
      })), ...UU.filter((UU => {
        let [FU] = UU;
        return FU !== uU
      }))]
    }

    function oU(UU, uU) {
      return UU(`${aU}phase_${uU}`)
    }

    function WU(UU) {
      switch (UU) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
          return null
      }
    }
    const KU = new Set(["armour", "damage", "generator"]);

    function xU(UU, uU, FU) {
      return KU.has(uU) ? UU(`${aU}upgrade_${uU}`, {
        level: (0, tU.P)(FU)
      }) : UU("alarm" === uU && FU >= 2 ? `${aU}upgrade_recallAlarm` : `${aU}upgrade_${uU}`)
    }

    function LU(UU) {
      return UU.chest ? null : gU.map((uU => {
        let FU = 0;
        for (const aU of UU.player) {
          var tU;
          if ((null === aU || void 0 === aU ? void 0 : aU.name) === uU) FU += null !== (tU = aU.amount) && void 0 !== tU ? tU : 1
        }
        return FU
      })).join(",")
    }

    function eU(UU) {
      return UU.split(",").map(Number)
    }

    function bU(UU, uU) {
      const FU = null === uU ? void 0 : eU(uU);
      return Object.fromEntries(gU.map(((uU, tU) => {
        var aU;
        const gU = UU[uU],
          pU = null !== (aU = null === gU || void 0 === gU ? void 0 : gU.amount) && void 0 !== aU ? aU : 0,
          nU = null === gU || void 0 === gU ? void 0 : gU.inventoryAmount;
        return [uU, FU && void 0 !== nU ? Math.max(0, pU + FU[tU] - nU) : pU]
      })))
    }

    function qU(UU, uU) {
      const FU = eU(uU);
      return gU.every(((uU, tU) => {
        var aU;
        return (null === (aU = UU[uU]) || void 0 === aU ? void 0 : aU.inventoryAmount) === FU[tU]
      }))
    }
  },
  36646: (UU, uU, FU) => {
    function tU(UU, uU) {
      return UU && !uU
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  36663: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(1583);

    function aU() {
      var UU, uU;
      return null !== (UU = null === (uU = screen.orientation) || void 0 === uU ? void 0 : uU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const gU = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && aU() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = aU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tU.OL)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const UU of this.resizers) UU()
          }
        }), 1e3)
      }
      heldSizer(UU) {
        let uU = !1;
        return () => {
          if (uU && this.isHeld()) return null;
          const FU = UU();
          return uU ||= null !== FU, FU
        }
      }
      onRelease(UU) {
        return this.resizers.add(UU), () => {
          this.resizers.delete(UU)
        }
      }
    }
  },
  36608: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => qU,
      f: () => dU,
      h: () => LU,
      j: () => xU
    });
    var tU = FU(177),
      aU = FU(1518),
      gU = FU(1437),
      pU = FU(1345),
      nU = FU(2150);
    const NU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function dU(UU) {
      return NU[UU]
    }

    function AU(UU) {
      return (0, nU.e)(UU) ? "outdated" : UU instanceof tU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function oU(UU, uU, FU) {
      return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${gU.clientSideServerUrls.indexUrl}${uU}`, FU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", uU, UU), {
        outcome: "failed",
        failure: AU(UU)
      })))
    }

    function WU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function KU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function xU(UU) {
      const uU = await oU(UU, "/index/name/random", {});
      return WU(uU) ? uU : "err" in uU ? KU(uU.err) : (UU.setPlayerName(uU.name), {
        outcome: "changed",
        name: uU.name
      })
    }
    async function LU(UU, uU) {
      const FU = await oU(UU, "/index/name/update", {
        name: uU
      });
      return WU(FU) ? FU : "err" in FU ? KU(FU.err) : FU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(uU), {
        outcome: "changed",
        name: uU
      })
    }

    function eU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const tU = 1 === uU ? 1 : 10 ** (uU - 1),
        gU = String(tU + Math.floor(FU() * (10 ** uU - tU)));
      return `${UU.slice(0,aU.g-uU)}${gU}`
    }
    const bU = [1, 2, 3, 4];
    async function qU(UU, uU) {
      const FU = await LU(UU, uU);
      if ("taken" !== FU.outcome) return FU;
      for (const tU of bU) {
        const FU = eU(uU, tU),
          aU = await LU(UU, FU);
        if ("taken" !== aU.outcome) return aU
      }
      return {
        outcome: "taken"
      }
    }
  },
  36669: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => NU
    });
    var tU = FU(22);
    const aU = 24,
      gU = "farNametags",
      pU = 1e5;

    function nU() {
      var UU;
      return null === (UU = tU.d.get("showDistantNametags")) || void 0 === UU || UU
    }

    function NU() {
      var UU;
      return null !== (UU = function() {
        const UU = new URLSearchParams(window.location.search).get(gU),
          uU = null === UU || "" === UU ? NaN : Number(UU);
        return Number.isFinite(uU) && uU >= 0 ? Math.min(uU, pU) : null
      }()) && void 0 !== UU ? UU : nU() ? 0 : aU
    }
  },
  36677: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU,
      d: () => oU,
      g: () => AU
    });
    var tU = FU(292),
      aU = FU(101),
      gU = FU(139),
      pU = FU(130),
      nU = FU(743);
    const NU = new Set(["mali_bifrost"]);

    function dU() {
      if (nU.f) return;
      const UU = (0, aU.pageOperatingSystem)();
      if ("android" !== UU && "windows" !== UU || (0, nU.c)("webgl_default")) return;
      if ("windows" === UU) return UU => "qualcomm" === (0, aU.normaliseGpuVendor)((0, pU.c)(UU).vendor);
      const uU = (0, gU.l)(),
        FU = null === uU ? (0, tU.n)() : (0, tU.h)(uU.vendor, uU.renderer);
      return null !== FU && NU.has(FU) ? UU => (0, tU.l)((0, pU.c)(UU).vendor, FU) : void 0
    }

    function AU(UU, uU) {
      return UU ? () => !0 : uU()
    }
    async function oU(UU) {
      try {
        const uU = AU(UU, dU),
          FU = navigator.gpu;
        if (void 0 === uU || void 0 === FU) return !1;
        const tU = await (0, pU.n)(FU, {
          seed: !1,
          compatibility: uU
        });
        return "string" !== typeof tU && tU.compatibility && !(0, pU.h)(tU.adapter)
      } catch (uU) {
        return console.error("WebGPU compatibility-mode adapter request failed.", uU), !1
      }
    }
  },
  36794: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => pU
    });
    const tU = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function aU(UU) {
      let uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const uU = UU < 0 ? "-" : "",
            FU = Math.abs(UU);
          return FU >= 10 ? `${uU}${FU.toFixed(1).replace(/\.0$/,"")}` : `${uU}${FU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        uU = BigInt(Math.floor(UU))
      } else uU = UU;
      const aU = uU < 0n ? -uU : uU,
        gU = uU < 0n ? "-" : "",
        pU = aU.toString();
      if (pU.length <= FU) return `${gU}${pU}`;
      const nU = 3 * Math.floor((pU.length - 1) / 3);
      if (nU < 3) return `${gU}${pU}`;
      if (nU > 3 * tU.length) {
        const UU = pU[0],
          uU = pU.slice(1, 3).replace(/0+$/, "");
        return `${gU}${uU?`${UU}.${uU}`:UU}e${pU.length-1}`
      }
      const {
        threshold: NU,
        suffix: dU
      } = tU[tU.length - nU / 3], AU = aU / NU, oU = Number(1000n * (aU % NU) / NU), WU = Number(AU) + oU / 1e3;
      let KU;
      return KU = WU >= 100 ? Math.floor(WU).toString() : WU >= 10 ? WU.toFixed(1).replace(/\.0$/, "") : WU.toFixed(2).replace(/\.?0+$/, ""), `${gU}${KU}${dU}`
    }
    const gU = tU.map((UU => {
      let {
        threshold: uU,
        suffix: FU
      } = UU;
      return {
        threshold: Number(uU),
        suffix: FU
      }
    })).filter((UU => {
      let {
        threshold: uU
      } = UU;
      return Number.isFinite(uU)
    }));

    function pU(UU) {
      const uU = Math.abs(UU),
        FU = UU < 0 ? "-" : "";
      for (const {
          threshold: tU,
          suffix: aU
        }
        of gU)
        if (uU >= tU) {
          const UU = uU / tU;
          if (UU >= 1e3) return `${FU}${uU.toExponential(2).replace("e+","e")}`;
          let gU;
          return gU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${FU}${gU}${aU}`
        } return `${FU}${uU}`
    }
  },
  36743: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      f: () => WU,
      i: () => oU,
      j: () => pU,
      n: () => dU,
      o: () => NU
    });
    var tU = FU(384);
    const aU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      gU = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function pU(UU) {
      var uU;
      return null !== (uU = gU[UU]) && void 0 !== uU ? uU : {
        translationKey: ""
      }
    }
    const nU = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function NU(UU) {
      return aU.includes(UU)
    }

    function dU(UU) {
      var uU;
      return !0 === (null === UU || void 0 === UU || null === (uU = UU.customAttributes) || void 0 === uU ? void 0 : uU.cannotEnchant)
    }

    function AU(UU, uU) {
      const {
        max: FU
      } = nU[UU].at(-1);
      return uU <= FU
    }

    function oU(UU) {
      const uU = Math.sin(UU / 80),
        FU = UU => {
          if (UU <= 0) return 0;
          if (UU > 1) return 1;
          let uU = 0;
          const FU = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let tU = 0; tU < FU.length; tU++) {
            uU += (tU % 2 === 0 ? 1 : -1) * FU[tU] * Math.pow(UU, 2 + tU) / (2 + tU)
          }
          return 72 * uU
        },
        tU = .3 - .78 * uU,
        aU = .5 - .78 * uU,
        gU = .6 - .7 * uU,
        pU = .8 - .6 * uU;
      let nU = FU(tU),
        NU = FU(aU) - nU,
        dU = FU(gU) - NU - nU,
        AU = FU(pU) - dU - NU - nU;
      tU < .041 && (NU /= 1 - nU, dU /= 1 - nU, AU /= 1 - nU, nU = 0), aU < .041 && (nU /= 1 - NU, dU /= 1 - NU, AU /= 1 - NU, NU = 0), gU < .041 && (nU /= 1 - dU, NU /= 1 - dU, AU /= 1 - dU, dU = 0), pU < .041 && (nU /= 1 - AU, NU /= 1 - AU, dU /= 1 - AU, AU = 0);
      return {
        commonProb: nU,
        uncommonProb: NU,
        rareProb: dU,
        epicProb: AU,
        legendaryProb: 1 - (AU + dU + NU + nU)
      }
    }

    function WU(UU, uU) {
      const {
        min: FU,
        max: aU
      } = nU[UU][uU], gU = tU.c.sampleUniformIntDistribution(FU, aU, "includeMax");
      return {
        ...oU(gU),
        level: gU
      }
    }
  },
  36838: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = 10
  },
  36724: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => aU,
      i: () => nU,
      l: () => gU,
      p: () => pU
    });
    const tU = 4194304,
      aU = 16777216,
      gU = 25,
      pU = 4096,
      nU = 8192
  },
  36722: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => NU,
      g: () => aU,
      k: () => nU,
      m: () => pU,
      o: () => AU,
      r: () => dU,
      s: () => oU
    });
    var tU = FU(36724);
    const aU = "/v1/part",
      gU = "/v1/finish",
      pU = "/v1/release",
      nU = "/v1/relay",
      NU = tU.e,
      dU = 6e4,
      AU = 15e3;

    function oU(UU) {
      return Math.ceil(UU / 16384 * 1e3)
    }
  },
  36698: () => {},
  36825: () => {},
  15051: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  16210: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  17652: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  18159: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);