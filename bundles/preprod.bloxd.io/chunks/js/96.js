export const id = 96;
export const ids = [96];
export const modules = {
  36554: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => jV,
      h: () => ZV,
      j: () => cV
    });
    var tV = PV(3924),
      pV = PV(3926),
      fV = PV(1646),
      IV = PV(1338),
      SV = PV(1270),
      gV = PV(1452);

    function jV(VV, XV) {
      return null === VV ? null : {
        collected: new Set(VV.collected),
        ownedPacks: XV
      }
    }

    function ZV(VV, XV, PV) {
      return null !== VV && !(0, tV.c)(pV.c, XV, PV, VV.collected, VV.ownedPacks)
    }

    function cV(VV, XV) {
      return Object.entries(XV).some((XV => {
        let [PV, tV] = XV;
        return ZV(VV, PV, tV)
      }))
    }

    function bV(VV) {
      let {
        locked: XV,
        children: PV
      } = VV;
      return XV ? (0, gV.jsx)(kV, {
        children: PV
      }) : PV
    }

    function kV(VV) {
      var XV;
      let {
        children: PV
      } = VV;
      const {
        t: tV
      } = (0, IV.F)(), {
        userContext: pV
      } = (0, SV.d)(), jV = null !== (XV = pV.dailyDrop) && void 0 !== XV && XV.hidden ? tV("dailyDrop:lockedFromHidden") : tV("dailyDrop:lockedFrom");
      return (0, gV.jsx)(fV.h, {
        tooltipInner: (0, gV.jsx)(gV.Fragment, {
          children: jV
        }),
        children: PV
      })
    }
  },
  36281: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      EverythingMenu: () => nb
    });
    var tV = PV(70),
      pV = PV(87),
      fV = PV(1250),
      IV = PV.n(fV),
      SV = PV(1596),
      gV = PV(1338),
      jV = PV(2498),
      ZV = PV(1736),
      cV = PV(1267),
      bV = PV(1452);

    function kV(VV) {
      return !!VV.iconElement || !!VV.faIcon
    }

    function LV(VV) {
      var XV;
      let {
        items: PV,
        link: tV,
        onClick: pV,
        selectedItemId: fV,
        className: LV,
        padStartsOnTab: TV = !0
      } = VV;
      const {
        t: wV
      } = (0, gV.F)(), nV = (0, cV.k)(), eV = [];
      for (const IV of PV) {
        var sV;
        const VV = eV[eV.length - 1];
        var YV;
        if (VV && VV.title === (null !== (sV = IV.section) && void 0 !== sV ? sV : null)) VV.items.push(IV);
        else eV.push({
          title: null !== (YV = IV.section) && void 0 !== YV ? YV : null,
          items: [IV]
        })
      }
      const UV = nV && PV.every(kV);
      return (0, bV.jsxs)("div", {
        className: IV()("MenuSideBarBody", LV),
        "data-pad-tabs": "2",
        children: [eV.map(((VV, XV) => {
          var PV;
          return (0, bV.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [VV.title && (0, bV.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: wV(VV.title)
            }), VV.items.map((VV => {
              var XV;
              const PV = kV(VV);
              return (0, bV.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": fV === VV.id ? "true" : void 0,
                "data-pad-default-focus": TV && fV === VV.id || void 0,
                className: IV()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: fV === VV.id
                }),
                onClick: () => {
                  pV(VV.id)
                },
                children: [PV && (0, bV.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (XV = VV.iconElement) && void 0 !== XV ? XV : (0, bV.jsx)(SV.e, {
                    name: VV.faIcon
                  })
                }), (!nV || !PV) && (0, bV.jsx)("div", {
                  children: wV(VV.title)
                }), VV.redDot && (0, bV.jsx)(jV.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, VV.id)
            }))]
          }, null !== (PV = VV.title) && void 0 !== PV ? PV : XV)
        })), tV && (0, bV.jsxs)("div", {
          ...(0, ZV.W)(),
          "data-pad-destructive": null === (XV = tV.padDestructive) || void 0 === XV || XV || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": UV ? wV(tV.title) : void 0,
          title: UV ? wV(tV.title) : void 0,
          onClick: tV.onClick,
          children: [(0, bV.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, bV.jsx)(SV.e, {
              name: tV.faIcon
            })
          }), !UV && (0, bV.jsx)("div", {
            children: wV(tV.title)
          }), !UV && (0, bV.jsx)(SV.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var TV = PV(5895);

    function wV(VV) {
      let {
        columnRef: XV,
        shown: PV = !0,
        ...pV
      } = VV;
      const fV = (0, tV.useRef)(null),
        {
          before: gV,
          after: jV
        } = (0, TV.d)(fV, "y");
      return (0, tV.useLayoutEffect)((() => {
        const VV = fV.current,
          XV = VV.querySelector(".ActiveMenuSideBarBodyTab");
        if (!XV || 0 === VV.clientHeight) return;
        const PV = parseFloat(getComputedStyle(VV).scrollPaddingTop) || 0,
          tV = VV.getBoundingClientRect(),
          pV = XV.getBoundingClientRect();
        pV.top < tV.top + PV ? VV.scrollTop -= tV.top + PV - pV.top : pV.bottom > tV.bottom - PV && (VV.scrollTop += pV.bottom - (tV.bottom - PV))
      }), [pV.selectedItemId, PV]), (0, bV.jsxs)("div", {
        ref: XV,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, bV.jsx)("div", {
          ref: fV,
          className: IV()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: gV,
            MenuSidebarScrollMoreBelow: jV
          }),
          children: (0, bV.jsx)(LV, {
            ...pV
          })
        }), jV && (0, bV.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, bV.jsx)(SV.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var nV = PV(3354),
      eV = PV(1270),
      sV = PV(3727),
      YV = PV(4906),
      UV = PV(112),
      CV = PV(2298),
      lV = PV(3586),
      EV = PV(3589),
      OV = PV(1982),
      FV = PV(1593),
      KV = PV(6442),
      rV = PV(24),
      WV = PV(36286);

    function dV(VV) {
      let {
        setApplySettingsCallback: XV
      } = VV;
      const {
        clientEscMenuOptions: PV
      } = (0, rV.k)(["clientEscMenuOptions"]), [pV, fV] = (0, tV.useState)(!1), [IV, SV] = (0, tV.useState)(!1), [gV, jV] = (0, tV.useState)(6400), [cV, kV] = (0, tV.useState)(3600), [LV, TV] = (0, tV.useState)(!1), [wV, nV] = (0, tV.useState)(!1);

      function eV(VV) {
        const XV = "screenshot" === VV ? SV : fV;
        XV(!0);
        const PV = LV ? "normals" : wV ? "depth" : null;
        WV.devTools.downloadScene(VV, {
          width: gV,
          height: cV,
          colouring: PV
        }).catch((VV => {
          console.error("Couldn't download the scene", VV)
        })).finally((() => {
          XV(!1)
        }))
      }
      return (0, bV.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, bV.jsx)(KV.b, {
          label: "Disable Ambient Occlusion",
          checked: PV.disableAmbientOcclusion,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              disableAmbientOcclusion: VV
            }), XV((() => KV.j))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), WV.devTools.supports("ambientLight") && (0, bV.jsx)(KV.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: PV.ambientLightIntensity,
          onChange: VV => {
            WV.devTools.setAmbientLightIntensity(VV).then((() => {
              rV.b.setClientEscMenuOptions({
                ambientLightIntensity: VV
              })
            })).catch((VV => {
              console.error("Couldn't set the ambient light", VV)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), WV.devTools.supports("weaponRaycasts") && (0, bV.jsx)(KV.b, {
          label: "Show Weapon Raycasts",
          checked: PV.showWeaponRaycasts,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              showWeaponRaycasts: VV
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), WV.devTools.supports("sceneDownload") && (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, bV.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, bV.jsx)(KV.b, {
              label: "Apply normal-based coloring",
              checked: LV,
              onClick: VV => {
                TV(VV), VV && nV(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, bV.jsx)(KV.b, {
              label: "Apply depth-based coloring",
              checked: wV,
              onClick: VV => {
                nV(VV), VV && TV(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, bV.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, bV.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, bV.jsx)(OV.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (VV, XV) => {
                  const PV = parseInt(VV) || 6400;
                  jV(PV)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: gV.toString()
              }), (0, bV.jsx)("span", {
                children: "X"
              }), (0, bV.jsx)(OV.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (VV, XV) => {
                  const PV = parseInt(VV) || 3600;
                  kV(PV)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: cV.toString()
              })]
            }), (0, bV.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, bV.jsxs)(ZV.d, {
                onClick: () => {
                  eV("screenshot")
                },
                disabled: IV,
                children: [IV && (0, bV.jsx)(FV.d, {}), "Download Screenshot"]
              }), (0, bV.jsxs)(ZV.d, {
                onClick: () => {
                  eV("glb")
                },
                disabled: pV,
                children: [pV && (0, bV.jsx)(FV.d, {}), "Download GLB"]
              })]
            })]
          }), (0, bV.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var aV = PV(10675),
      iV = PV(146),
      zV = PV(1272),
      uV = PV(6003),
      vV = PV(36299),
      DV = PV(4687),
      BV = PV(4834),
      QV = PV(1799),
      oV = PV(1427),
      hV = PV(1391),
      qV = PV(2455),
      GV = PV(2566),
      JV = PV(1786),
      NV = PV(411),
      RV = PV(653),
      MV = PV(3596),
      AV = PV(2445);
    const yV = "store:retiredRankEnds";

    function xV(VV) {
      let {
        until: XV,
        className: PV
      } = VV;
      const {
        t: tV,
        selectedLanguage: pV
      } = (0, gV.F)(), fV = new Date(XV).toLocaleDateString((0, gV.u)(pV.code, yV), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, bV.jsx)("span", {
        className: PV,
        children: tV(yV, {
          date: fV
        })
      })
    }
    var HV = PV(4872),
      mV = PV(2421),
      VX = PV(4239),
      XX = PV(2432),
      PX = PV(873),
      tX = PV(4237);
    const pX = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function fX(VV, XV) {
      return null !== XV && void 0 !== XV ? XV : VX.o[VV]
    }

    function IX(VV, XV) {
      let {
        store: PV,
        managementUrl: tV
      } = VV;
      if (!(0, VX.i)(PV)) return null;
      return {
        store: PV,
        url: PV === XV || !(0, XX.d)(XV) ? fX(PV, tV) : null
      }
    }
    async function SX() {
      try {
        return function(VV) {
          const XV = new Map;
          for (const {
              store: PV,
              status: tV,
              autoRenewStatus: pV,
              managementUrl: fV
            }
            of Object.values(VV.subscriptions)) !(0, VX.i)(PV) || (0, VX.l)(tV) || "willNotRenew" === pV || XV.has(PV) || XV.set(PV, fX(PV, fV));
          return Array.from(XV, (VV => {
            let [XV, PV] = VV;
            return {
              store: XV,
              managementUrl: PV
            }
          }))
        }(await (0, PX.i)((0, tX.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (VV) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", VV), null
      }
    }
    var gX = PV(4229),
      jX = PV(230),
      ZX = PV(2552),
      cX = PV(1953),
      bX = PV(1406),
      kX = PV(4728);

    function LX(VV, XV, PV) {
      const tV = RV.q[(0, RV.l)(RV.q, XV)],
        pV = void 0 === tV ? void 0 : (0, jX.b)(VV.entitlements, tV.entitlementId);
      return void 0 === pV || null === pV.expiresAt || (0, VX.h)(pV) <= PV ? null : pV.willRenew && null === pV.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(pV.expiresAt, PV)
      } : {
        renews: !1,
        at: (0, VX.h)(pV)
      }
    }
    var TX = PV(4709);
    const wX = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function nX() {
      (0, ZX.b)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function eX() {
      try {
        var VV;
        const {
          offering: XV
        } = await (0, tX.getBillingClient)().getOfferings((0, MV.m)(RV.h.id).placementId);
        return null !== (VV = null === XV || void 0 === XV ? void 0 : XV.packages.find(TX.isPricedPackage)) && void 0 !== VV ? VV : null
      } catch (XV) {
        return console.warn("Billing: loading the rank plan's price failed:", XV), null
      }
    }

    function sX(VV) {
      const {
        userContext: XV
      } = (0, eV.d)(), {
        superRankInfo: PV
      } = XV, pV = (0, mV.usePurchasesAllowed)(), fV = (0, NV.Rc)(PV), IV = VV && pV && (fV || XV.ranksMayChange), [SV, gV] = (0, tV.useState)(null), [jV, ZV] = (0, tV.useState)(!1), [cV, bV] = (0, tV.useState)(!1), [kV, LV] = (0, tV.useState)(null);
      (0, tV.useEffect)((() => {
        if (!IV) return;
        let VV = !1;
        const PV = () => {
          Promise.all([(0, tX.getBillingClient)().getSubscriptions(), eX()]).then((PV => {
            let [tV, pV] = PV;
            VV || (gV({
              for: XV,
              answer: tV,
              pkg: pV
            }), ZV(!1))
          }), (XV => {
            console.error("Billing: loading the player's subscriptions failed:", XV), VV || ZV(!0)
          }))
        };
        PV();
        const tV = cX.e.addRefetchListener("billing", PV);
        return () => {
          VV = !0, tV()
        }
      }), [IV, XV]);
      const TV = IV && fV && null !== SV && SV.for === XV ? function(VV, XV, PV, tV) {
        var pV;
        const {
          customerInfo: fV,
          actions: IV
        } = VV, SV = RV.q[(0, RV.l)(RV.q, XV)], gV = void 0 === SV ? void 0 : (0, jX.b)(fV.entitlements, SV.entitlementId), jV = LX(fV, XV, tV);
        if (void 0 === gV || null === jV) return null;
        const ZV = Object.entries(fV.subscriptions).find((VV => {
          let [, XV] = VV;
          return XV.productId === gV.productId && XV.store === gV.store && !(0, VX.l)(XV.status)
        }));
        if (void 0 === ZV) return null;
        const [cV, bV] = ZV, kV = (0, mV.getBillingStore)(), LV = (null === PV || void 0 === PV ? void 0 : PV.productId) === bV.productId && bV.store === kV;
        return {
          key: cV,
          tierId: XV,
          info: bV,
          actions: null !== (pV = (0, jX.b)(IV, cV)) && void 0 !== pV ? pV : wX,
          date: jV,
          pkg: LV ? PV : null,
          storePage: IX(bV, kV)
        }
      }(SV.answer, PV.tier, SV.pkg, Date.now()) : null;

      function wV() {
        return !(0, mV.sessionActsForAccount)(XV) && (nX(), !0)
      }

      function nV(VV) {
        VV instanceof gX.d && "loginRequired" === VV.code ? nX() : LV(function(VV) {
          return VV instanceof gX.d && "storeUnavailable" === VV.code ? (console.warn("Billing: the store didn't take a subscription change:", VV), "store:subscriptionStoreUnavailable") : VV instanceof gX.d && "subscriptionActionUnavailable" === VV.code ? (console.warn("Billing: a subscription action billing no longer offers:", VV), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", VV), "store:subscriptionChangeFailed")
        }(VV))
      }
      return {
        subscription: TV,
        loadFailed: IV && fV && jV,
        busy: cV,
        errorKey: kV,
        change: async function(VV, PV) {
          if (null === TV || cV || wV()) return;
          if (void 0 !== PV && !await PV()) return;
          bV(!0), LV(null);
          const tV = (0, tX.getBillingClient)();
          try {
            const PV = await ("cancel" === VV ? tV.cancelSubscription(TV.key) : tV.resumeSubscription(TV.key));
            gV({
              for: XV,
              answer: PV,
              pkg: TV.pkg
            }), (0, kX.f)()
          } catch (pV) {
            nV(pV)
          } finally {
            bV(!1)
          }
        },
        openManagePage: async function() {
          if (null === TV || cV || wV()) return;
          const VV = window.open("", "_blank");
          bV(!0), LV(null);
          try {
            const XV = await (0, tX.getBillingClient)().subscriptionManagementUrl(TV.key, bX.h.get().getCurrentLanguageCode());
            null === VV ? window.open(XV, "_blank", "noopener") : (VV.opener = null, VV.location.href = XV)
          } catch (XV) {
            null === VV || void 0 === VV || VV.close(), nV(XV)
          } finally {
            bV(!1)
          }
        }
      }
    }
    var YX = PV(1634),
      UX = PV(4763);

    function CX(VV, XV) {
      return new Date(VV).toLocaleDateString(XV, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function lX(VV) {
      var XV;
      let {
        showing: PV,
        className: tV
      } = VV;
      const {
        t: pV,
        selectedLanguage: fV
      } = (0, gV.F)(), {
        subscription: jV,
        loadFailed: cV,
        busy: kV,
        errorKey: LV,
        change: TV,
        openManagePage: wV
      } = sX(PV);
      if (cV) return (0, bV.jsx)("div", {
        className: IV()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", tV),
        children: pV("store:subscriptionLoadFailed")
      });
      if (null === jV) return null;
      const {
        date: nV,
        info: eV,
        actions: sV,
        pkg: YV,
        storePage: UV
      } = jV, CV = nV.renews ? "store:renewsOn" : "store:endsOn", lV = CX(nV.at, (0, gV.u)(fV.code, CV)), EV = pV((0, MV.m)(jV.tierId).nameKey), OV = null !== eV.billingIssueDetectedAt, FV = null === UV ? null : pV("store:manageInStore", {
        store: pX[UV.store]
      }), KV = null !== (XV = null === UV || void 0 === UV ? void 0 : UV.url) && void 0 !== XV ? XV : null;
      return (0, bV.jsxs)("div", {
        className: IV()("RankSubscriptionManage", tV),
        children: [(0, bV.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [pV(CV, {
            date: lV
          }), nV.renews && null !== YV && (0, mV.subscriptionsSold)() && (0, bV.jsxs)(bV.Fragment, {
            children: [" \xb7 ", pV("store:pricePerMonth", {
              price: (0, UX.f)(YV)
            })]
          })]
        }), OV && (0, bV.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, bV.jsx)(SV.e, {
            name: "triangle-exclamation"
          }), " ", pV("store:paymentFailing", {
            rank: EV
          })]
        }), null !== FV && null === KV && (0, bV.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: FV
        }), (0, bV.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== KV && (0, bV.jsx)(ZV.e, {
            onClick: () => {
              window.open(KV, "_blank", "noopener")
            },
            children: FV
          }), sV.manage && (0, bV.jsx)(ZV.e, {
            disabled: kV,
            onClick: () => {
              wV()
            },
            children: pV(OV ? "store:updatePayment" : "payments:manageSubscription")
          }), sV.resume && (0, bV.jsx)(ZV.d, {
            loading: kV,
            onClick: () => {
              TV("resume")
            },
            children: pV("store:resumeSubscription")
          }), sV.cancel && (0, bV.jsx)(ZV.I, {
            loading: kV,
            onClick: () => {
              TV("cancel", (() => async function(VV, XV, PV) {
                const tV = Date.now() >= VV.info.currentPeriodEnd;
                return !0 === await YX.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: tV ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: XV
                    },
                    subtitle: {
                      rank: XV,
                      date: PV
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(jV, EV, CX(eV.currentPeriodEnd, (0, gV.u)(fV.code, "store:cancelKeepsUntil")))))
            },
            children: pV("store:cancelSubscription")
          })]
        }), null !== LV && (0, bV.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: pV(LV)
        })]
      })
    }
    var EX = PV(3360),
      OX = PV(4004);

    function FX(VV) {
      const {
        t: XV,
        selectedLanguage: PV
      } = (0, gV.F)(), {
        userContext: pV
      } = (0, eV.d)(), {
        superRankInfo: fV
      } = pV, IV = (0, mV.usePurchasesAllowed)(), SV = VV && ((0, NV.Rc)(fV) || pV.ranksMayChange) && IV, {
        accountId: jV,
        data: ZV
      } = (0, OX.f)(kX.d, SV);
      if ((0, tV.useEffect)((() => {
          if (SV) return kX.d.watchAccount(), cX.e.addRefetchListener("billing", ((VV, XV) => {
            "reconnected" === VV ? kX.d.refreshAfterReconnect(XV) : kX.d.refresh()
          }))
        }), [SV]), !SV || !(0, NV.Rc)(fV) || null === ZV || jV !== pV.whamm) return null;
      const cV = LX(ZV, fV.tier, Date.now());
      if (null === cV) return null;
      const bV = cV.renews ? "store:renewsOn" : "store:endsOn",
        kV = (0, gV.f)(PV.code, bV, cV.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        LV = (0, mV.getBillingStore)(),
        TV = null !== LV && (0, VX.i)(LV) ? function(VV, XV) {
          const PV = Object.values(VV.subscriptions).find((VV => VV.store === XV && !(0, VX.l)(VV.status)));
          return void 0 === PV ? null : fX(XV, PV.managementUrl)
        }(ZV, LV) : null;
      return {
        text: XV(bV, {
          date: kV
        }),
        manageUrl: TV
      }
    }
    var KX = PV(1369),
      rX = PV(36308),
      WX = PV(1763),
      dX = PV(4245),
      aX = PV(3679);

    function iX(VV) {
      let {
        showing: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        data: tV,
        failed: pV
      } = (0, OX.f)(dX.f, XV);
      return 0 === (null === tV || void 0 === tV ? void 0 : tV.length) || null === tV && !pV ? null : (0, bV.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, bV.jsx)("div", {
          className: "AccountSettingsLabel",
          children: PV("paymentHistory:title")
        }), null === tV && pV && (0, bV.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: PV("paymentHistory:loadFailed")
        }), null !== tV && (0, bV.jsx)("ul", {
          className: "PaymentHistoryList",
          children: tV.map((VV => (0, bV.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, bV.jsx)(aX.b, {
              entry: VV
            }), (0, bV.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, bV.jsx)("div", {
                children: (0, aX.i)(PV, VV)
              }), (0, bV.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(VV.at).toLocaleDateString(), "number" === typeof VV.orderId && ` \xb7 ${PV("paymentHistory:order",{orderId:VV.orderId})}`]
              })]
            })]
          }, (0, dX.e)(VV))))
        })]
      })
    }
    var zX = PV(11041),
      uX = PV(1403),
      vX = PV(1351),
      DX = PV(1551),
      BX = PV(396),
      QX = PV(3878);
    const oX = {
      appStore: {
        name: pX.appStore,
        ...BX.Ub.appStore
      },
      googlePlay: {
        name: pX.googlePlay,
        ...BX.Ub.googlePlay
      },
      discord: {
        name: pX.discord,
        ...BX.Ub.discord
      }
    };

    function hX(VV) {
      let {
        warning: XV,
        subscriptions: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return null !== PV && 0 === PV.length ? (0, bV.jsx)(bV.Fragment, {
        children: tV(XV)
      }) : (0, bV.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [tV(XV), null === PV && (0, bV.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: tV("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== PV && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: tV("auth:deleteAccountStoreSubscriptions")
          }), (0, bV.jsx)(QX.d, {
            className: "DeleteAccountSubtitleLinks",
            links: PV.map((VV => {
              let {
                store: XV,
                managementUrl: PV
              } = VV;
              return {
                ...oX[XV],
                url: PV
              }
            }))
          })]
        })]
      })
    }
    var qX = PV(6021);

    function GX(VV) {
      let {
        showing: XV
      } = VV;
      const {
        userContext: PV,
        isUserContextUpdating: pV
      } = (0, eV.d)(), {
        t: fV
      } = (0, gV.F)(), [IV, SV] = (0, tV.useState)(!1), [jV, cV] = (0, tV.useState)(null), kV = (0, tV.useRef)(XV);
      (0, tV.useEffect)((() => (kV.current = XV, () => {
        kV.current = !1
      })), [XV]);
      const LV = pV || IV;
      return (0, bV.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, bV.jsxs)(ZV.I, {
          onClick: async function() {
            if (!IV) {
              SV(!0);
              try {
                const VV = await async function() {
                  const [VV, XV] = await Promise.all([SX(), NX(PV)]);
                  if (!kV.current) return uX.b.ok();
                  const tV = (0, oV.c)(PV.getPlayerName(), !UV.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await YX.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: tV
                        }
                      },
                      subtitle: (0, bV.jsx)(hX, {
                        warning: JX(PV.hasLogin(), XV),
                        subscriptions: VV
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: XV ? fV("auth:deleteAccountTypedConfirm", {
                        playerName: tV
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return uX.b.ok();
                  const pV = await (0, zV.postJsonWithMetricsCookiesAndJsonResponse)(`${vX.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: rV.b.get("gameState")
                  }, {
                    retries: 3
                  }, PV.getMetricsCookies());
                  if (pV.error) return uX.b.error(pV.error);
                  (0, iV.isDiscordClient)() && (await DX.l.discordActivity()).exit("User deleted their account");
                  return qX.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, uV.f)(PV.whamm), uX.b.ok()
                }(), XV = VV.isError() ? VV.asError().message : null;
                cV(XV)
              } catch (VV) {
                console.error("Failed to delete account:", VV), cV(fV("auth:genericDeleteAccountError"))
              }
              SV(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: LV,
          children: [LV && (0, bV.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, bV.jsx)(FV.d, {})
          }), fV("auth:deleteAccount")]
        }), jV && (0, bV.jsx)("div", {
          className: "DeleteAccountError",
          children: jV
        })]
      })
    }

    function JX(VV, XV) {
      return (0, iV.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : VV ? "auth:deleteAccountLossWarning" : XV ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function NX(VV) {
      try {
        const {
          accountCreatedAt: XV
        } = await (0, PX.i)(JV.e.getPlayerProfile(VV, {
          lowerCaseName: VV.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== XV && Date.now() - XV >= 7 * NV.j
      } catch (XV) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", XV), !0
      }
    }
    var RX = PV(5422),
      MX = PV(5433),
      AX = PV(5431);

    function yX(VV) {
      let {
        showing: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        data: tV,
        failed: pV
      } = (0, OX.f)(RX.c, XV), fV = null === tV ? null : (0, RX.f)(tV);
      return (0, bV.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, bV.jsx)("div", {
          className: "AccountSettingsLabel",
          children: PV("settingsMenu:blockedAndIgnoredPlayers")
        }), null === fV && !pV && (0, bV.jsx)(FV.d, {}), null === fV && pV && (0, bV.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [PV("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, bV.jsx)(ZV.d, {
            className: "SmallTextLight",
            onClick: () => {
              RX.c.refresh()
            },
            children: PV("general:tryAgain")
          })]
        }), 0 === (null === fV || void 0 === fV ? void 0 : fV.length) && (0, bV.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: PV("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== fV && fV.length > 0 && (0, bV.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: fV.map((VV => {
            let {
              name: XV,
              exclusion: tV
            } = VV;
            const pV = AX.f[tV];
            return (0, bV.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, bV.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: XV
              }), (0, bV.jsx)(ZV.e, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, MX.f)(pV, XV, {
                    chatMessage: null
                  })
                },
                children: PV(AX.g[pV].text)
              })]
            }, XV)
          }))
        })]
      })
    }
    const xX = (0, tV.memo)((function(VV) {
      var XV, PV;
      let {
        showing: pV,
        inGame: fV
      } = VV;
      const {
        t: jV,
        selectedLanguage: cV
      } = (0, gV.F)(), {
        hideSocialLocationFrom: kV
      } = (0, rV.k)(["hideSocialLocationFrom"]), LV = (0, mV.usePurchasesAllowed)(), TV = (0, zX.j)();
      (0, HV.k)();
      const wV = (0, nV.c)(),
        {
          userContext: sV,
          isUserContextUpdating: YV
        } = (0, eV.d)(),
        [CV, lV] = (0, tV.useState)(null !== (XV = sV.getPlayerName()) && void 0 !== XV ? XV : ""),
        [EV, WV] = (0, tV.useState)(null),
        dV = (0, NV.wc)((0, gV.u)(cV.code, "general:timeLeft"), sV.superRankInfo),
        yV = null === (PV = FX(pV)) || void 0 === PV ? void 0 : PV.text,
        VX = Date.now(),
        XX = (0, AV.i)(VX),
        PX = (0, MV.t)(VX),
        tX = (0, AV.e)(VX),
        pX = (0, MV.m)(XX.id),
        {
          purchasing: fX,
          outcome: IX,
          purchase: SX
        } = (0, DV.b)(BV.d),
        gX = tX && (0, bV.jsxs)(ZV.k, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, EX.q)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, bV.jsx)(MV.j, {}), jV(pX.giftKey)]
        }),
        jX = (0, MV.k)(sV.getPlayerRanks(), VX),
        ZX = (0, MV.p)(sV.superRankInfo, VX),
        cX = XX.id !== RV.t.id || (0, NV.Rc)(sV.superRankInfo),
        bX = cX && !jX && (0, NV.Rc)(sV.superRankInfo) ? sV.superRankInfo : null,
        kX = dV ? jV("general:timeLeft", {
          time: dV
        }) : !(cX && LV) && yV,
        [LX, TX] = (0, tV.useState)(!1),
        [wX, nX] = (0, tV.useState)(!1),
        eX = (0, tV.useRef)(null),
        sX = (0, tV.useRef)(null);
      (0, aV.d)(sX, fV);
      const YX = (0, tV.useRef)(null),
        UX = (0, qV.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        CX = sV !== zV.NULL_USER_CONTEXT && !sV.isLoggedIn(),
        OX = CX && 0 !== (null === UX || void 0 === UX ? void 0 : UX.length),
        dX = CX && !sV.hasLogin(),
        [aX, uX] = (0, tV.useState)([]),
        [vX, DX] = (0, tV.useState)(!1),
        BX = sV.playerHasRank("youtuber"),
        QX = (0, tV.useCallback)((() => JV.e.getPlayerProfile(sV, {
          lowerCaseName: sV.getPlayerName().toLowerCase()
        }).then((VV => {
          uX(VV.socialLinks)
        })).catch((VV => {
          console.error("Failed to refresh social links", VV)
        }))), [sV]);

      function oX(VV) {
        VV !== CV && ((0, oV.m)(VV) ? (VV = (0, oV.q)(VV), WV(jV("homePage:nameCharacters"))) : WV(null), eX.current && (eX.current.value = VV), lV(VV))
      }
      return (0, tV.useEffect)((() => (!0 === pV ? (clearInterval(YX.current), YX.current = setInterval(wV, 1e3)) : clearInterval(YX.current), () => {
        clearInterval(YX.current)
      })), [pV, wV]), (0, tV.useEffect)((() => {
        var VV;
        lV(null !== (VV = sV.getPlayerName()) && void 0 !== VV ? VV : "")
      }), [sV]), (0, tV.useEffect)((() => {
        if (!pV || !BX || YV) return;
        let VV = !1;
        return DX(!0), uX([]), JV.e.getPlayerProfile(sV, {
          lowerCaseName: sV.getPlayerName().toLowerCase()
        }).then((XV => {
          VV || uX(XV.socialLinks)
        })).catch((VV => {
          console.error("Failed to load social links", VV)
        })).finally((() => {
          VV || DX(!1)
        })), () => {
          VV = !0
        }
      }), [pV, BX, YV, sV]), (0, bV.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [fV && (0, bV.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: jV("settingsMenu:accountSettingsInGameWarning")
        }), (0, bV.jsxs)("div", {
          ref: sX,
          className: IV()("AccountSettingsLockable", {
            AccountSettingsLocked: fV
          }),
          "data-pad-ignore": fV || void 0,
          children: [(0, bV.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, bV.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [jV("homePage:discordNamePopupTitle"), (0, bV.jsxs)(QV.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, hV.j)({
                  name: sV.getPlayerName()
                }),
                onClick: () => {
                  rV.b.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, bV.jsx)(SV.e, {
                  name: "arrow-up-right-from-square"
                }), " ", jV("profileCard:viewProfile")]
              })]
            }), (0, bV.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, bV.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [UV.featureFlags.canChangeName && (0, bV.jsx)(OV.c, {
                  className: "EnterName",
                  placeholderText: jV("homePage:enterName"),
                  maxLength: oV.e,
                  defaultValue: CV,
                  onValueChange: VV => {
                    oX(VV)
                  },
                  forcedText: LX || !UV.featureFlags.canChangeName ? CV : null,
                  blurOnEnter: !0,
                  domRef: eX
                }), (0, bV.jsx)(ZV.d, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    oX((0, oV.d)())
                  },
                  children: (0, bV.jsx)(SV.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !UV.featureFlags.canChangeName && (0, bV.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, oV.c)(CV, !UV.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, bV.jsx)(ZV.d, {
                className: "ChooseNameButton",
                disabled: LX || CV === sV.getPlayerName(),
                onClick: () => {
                  CV.length < oV.i ? WV(jV("homePage:changeNameMinLengthError", {
                    length: oV.i
                  })) : CV.length > oV.e ? WV(jV("homePage:changeNameMaxLengthError", {
                    length: oV.e
                  })) : (TX(!0), WV(null), (0, vV.h)(sV, CV).then((VV => {
                    TX(!1), "taken" === VV.outcome ? WV(jV("homePage:nameTaken")) : "refused" === VV.outcome ? WV(VV.message) : "failed" === VV.outcome && WV(jV((0, vV.f)(VV.failure)))
                  })))
                },
                children: jV("general:choose")
              })]
            }), EV && (0, bV.jsx)("div", {
              className: "ChooseAccNameError",
              children: EV
            })]
          }), (0, bV.jsx)(KV.b, {
            label: (() => {
              if ((0, KX.j)(kV)) {
                const VV = (0, gV.u)(cV.code, "general:timeLeft"),
                  XV = (0, NV.kb)(VV, Date.now(), kV + KX.i);
                return `${jV("settingsMenu:hideSocialLocation")} (${jV("general:timeLeft",{time:XV})})`
              }
              return jV("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const VV = !(0, KX.j)(kV);
              (0, WX.reportAnalyticsClick)({
                id: "social.hide_location",
                value: VV ? "on" : "off"
              }), nX(!0), JV.e.setHideSocialLocation(sV, VV).then((() => {
                rV.b.set({
                  hideSocialLocationFrom: VV ? Date.now() : null
                })
              })).finally((() => {
                nX(!1)
              }))
            },
            checked: (0, KX.j)(kV),
            disabled: wX
          }), BX && (0, bV.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, bV.jsx)("div", {
              className: "AccountSettingsLabel",
              children: jV("settingsMenu:socialLinks")
            }), vX && (0, bV.jsx)(FV.d, {}), !vX && (0, bV.jsx)(rX.e, {
              socialLinks: aX,
              editable: !0,
              userContext: sV,
              onLinksUpdated: QX
            })]
          }), (0, bV.jsxs)("div", {
            className: "SettingBox",
            children: [(0, bV.jsx)("div", {
              className: "AccountSettingsLabel",
              children: jV(OX ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, bV.jsx)(GV.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), UV.featureFlags.useLogin && (null !== sV.loggedInInfo || sV.isLoggedIn()) && (0, bV.jsxs)(bV.Fragment, {
              children: [(0, bV.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, bV.jsxs)(ZV.I, {
                onClick: () => {
                  (0, uV.f)(sV.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: sV.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, bV.jsx)(SV.e, {
                  name: "right-from-bracket"
                }), jV("auth:signOut")]
              })]
            })]
          }), null !== bX && (0, bV.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, bV.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, bV.jsx)(MV.g, {
                tierId: bX.tier
              })
            }), (0, bV.jsx)(lX, {
              showing: pV
            })]
          }), !jX && LV && (0, bV.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, bV.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, bV.jsx)(MV.g, {
                tierId: XX.id
              })
            }), null !== ZX && (0, bV.jsx)(xV, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: ZX
            }), (0, bV.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, bV.jsxs)(ZV.k, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, EX.q)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, bV.jsx)(MV.j, {}), jV(null !== ZX ? "store:upgradeToHyperRank" : pX.getKey)]
              }), gX]
            }), (0, bV.jsx)(zX.d, {
              ...TV
            })]
          }), jX && (0, bV.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, bV.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, bV.jsx)(MV.g, {
                tierId: XX.id
              }), kX && (0, bV.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", kX, ")"]
              })]
            }), cX && (0, bV.jsx)(lX, {
              showing: pV
            }), LV && tX && (0, bV.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, NV.Rc)(sV.superRankInfo) && (0, bV.jsxs)(ZV.k, {
                className: "AccountSettingsSuperRankProlong",
                loading: fX,
                onClick: () => {
                  SX(PX.id, null)
                },
                children: [(0, bV.jsx)(MV.j, {}), jV("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: PX.product.days,
                  price: PX.price
                })]
              }), gX]
            }), IX && (0, bV.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: jV(IX.translationKey)
            }), (0, bV.jsx)(zX.d, {
              ...TV
            })]
          }), (0, bV.jsx)(iX, {
            showing: pV
          }), UV.featureFlags.useSocialFeatures && (0, bV.jsx)(yX, {
            showing: pV
          }), (0, bV.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, bV.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, bV.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: jV(HX(dX, OX))
              }), (0, iV.isDiscordClient)() && (0, bV.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: jV("auth:discordActivityKickWarning")
              }), (0, bV.jsx)(GX, {
                showing: pV
              })]
            }), (0, bV.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: jV(dX ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function HX(VV, XV) {
      return VV ? XV ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var mX = PV(36313),
      VP = PV(4935),
      XP = PV(1712),
      PP = PV(2337),
      tP = PV(10641),
      pP = PV(36322);

    function fP() {
      const {
        t: VV
      } = (0, gV.F)();
      return (0, PP.h)("localPlayerAlive") ? (0, bV.jsx)(tP.b, {
        icon: "camera-alt",
        title: VV("screenshotMode:title"),
        sub: VV("screenshotMode:entrySub"),
        onClick: pP.d
      }) : null
    }
    var IP = PV(36341);
    const SP = (0, tV.memo)((function(VV) {
        let {
          inGame: XV
        } = VV;
        const {
          t: PV,
          selectedLanguage: tV
        } = (0, gV.F)(), {
          clientEscMenuOptions: pV,
          showDebugOverlay: fV,
          isTouchScreen: IV
        } = (0, rV.k)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), SV = (0, sV.k)("hideCoordinates");
        let jV = "settingsMenu:showCoordinates",
          ZV = "settingsMenu:showChunkCoordinates";

        function cV(VV) {
          const XV = new Intl.DisplayNames([VV], {
            type: "language"
          }).of(VV);
          return XV.charAt(0).toUpperCase() + XV.slice(1)
        }
        return SV && (jV = "settingsMenu:showCoordinatesHidden", ZV = "settingsMenu:showChunkCoordinatesHidden"), (0, bV.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [XV && UV.featureFlags.canUseInviteLinks && (0, bV.jsxs)("div", {
            className: "SettingBox",
            children: [(0, bV.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: PV("settingsMenu:inviteLink")
            }), (0, bV.jsx)(mX.d, {})]
          }), (0, bV.jsxs)("div", {
            className: "SettingBox",
            children: [(0, bV.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: PV("settingsMenu:language")
            }), (0, bV.jsx)(VP.c, {
              options: Object.entries(gV.n).map((VV => {
                let [XV, PV] = VV;
                return {
                  label: (0, bV.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, bV.jsx)("img", {
                      src: PV.flagImg,
                      alt: "flag"
                    }), (0, bV.jsxs)("span", {
                      children: [cV(XV), " ", (0, bV.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", XV, ")"]
                      })]
                    })]
                  }),
                  value: XV
                }
              })),
              value: tV.code,
              onChange: VV => {
                bX.h.get().setCurrentLanguage(VV.value)
              }
            })]
          }), XV && IV && (0, IP.e)() && (0, bV.jsx)(fP, {}), !(0, UV.isMobileApp)() && (0, XP.l)() && UV.featureFlags.useForceRotateForceFullscreenOverlay && (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:disableFullscreenMode"),
            checked: pV.disableFullscreen,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                disableFullscreen: VV
              })
            }
          }), (0, bV.jsx)(KV.b, {
            label: PV(jV),
            checked: pV.showCoordinates,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showCoordinates: VV
              })
            },
            disabled: SV
          }), (0, bV.jsx)(KV.b, {
            label: PV(ZV),
            checked: pV.showChunkCoordinates,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showChunkCoordinates: VV
              })
            },
            disabled: SV
          }), (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:showFps"),
            checked: pV.showFPS,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showFPS: VV
              })
            }
          }), (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:disableBunnyHopping"),
            checked: pV.disableBunnyHopping,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                disableBunnyHopping: VV
              })
            }
          }), (0, DX.z)() && (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:showChat"),
            checked: pV.showChat,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showChat: VV
              })
            }
          }), (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:showDebugOverlay"),
            checked: fV,
            onClick: VV => {
              rV.b.set({
                showDebugOverlay: VV
              })
            }
          }), UV.featureFlags.useSocialFeatures && (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:showFriendOnlineToasts"),
            checked: pV.showFriendOnlineToasts,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showFriendOnlineToasts: VV
              })
            }
          }), (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:showNewItemIndicator"),
            checked: pV.showNewItemIndicator,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showNewItemIndicator: VV
              })
            }
          }), (0, bV.jsx)(KV.b, {
            label: PV("settingsMenu:showTeamSymbols"),
            checked: pV.showTeamSymbols,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showTeamSymbols: VV
              })
            },
            circleInfoText: PV("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      gP = (0, tV.memo)((function() {
        const {
          t: VV
        } = (0, gV.F)(), {
          soundVolume: XV,
          musicVolume: PV,
          clientEscMenuOptions: tV
        } = (0, rV.k)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, bV.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, bV.jsx)(KV.f, {
            name: VV("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: PV,
            onChange: VV => {
              rV.b.set({
                musicVolume: Math.round(100 * VV) / 100
              })
            },
            format: VV => VV.toFixed(2)
          }), (0, bV.jsx)(KV.f, {
            name: VV("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: XV,
            onChange: VV => {
              rV.b.set({
                soundVolume: Math.round(100 * VV) / 100
              })
            },
            format: VV => VV.toFixed(2)
          }), (0, bV.jsx)(KV.b, {
            label: VV("settingsMenu:showSoundDirections"),
            checked: tV.showSoundDirections,
            onClick: VV => {
              rV.b.setClientEscMenuOptions({
                showSoundDirections: VV
              })
            },
            circleInfoText: VV("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var jP = PV(844),
      ZP = PV(1728),
      cP = PV(3670),
      bP = PV(3660),
      kP = PV(2609);
    const LP = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function TP() {
      const {
        t: VV
      } = (0, gV.F)(), XV = (0, kP.b)(), {
        mobilePushNotificationsCanAsk: PV
      } = (0, rV.k)(["mobilePushNotificationsCanAsk"]), [pV, fV] = (0, tV.useState)(null), [IV, SV] = (0, tV.useState)(!1), [jV, cV] = (0, tV.useState)(null), [kV, LV] = (0, tV.useState)(!1), TV = (0, tV.useCallback)((() => {
        (0, cP.e)().then((VV => {
          XV.current && (fV(VV), SV(!1))
        })).catch((VV => {
          console.error("Failed to load push notification targets:", VV), XV.current && SV(!0)
        }))
      }), [XV]), wV = (0, tV.useCallback)((() => {
        (0, bP.f)().then((VV => {
          XV.current && cV((() => VV))
        }))
      }), [XV]);
      (0, tV.useEffect)((() => {
        TV()
      }), [TV]), (0, tV.useEffect)((() => {
        wV()
      }), [wV, PV]), (0, ZP.f)(cP.g, TV);
      const nV = null === pV ? [] : Object.keys(LP).filter((VV => pV[VV] > 0));
      return (0, bV.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, bV.jsx)("div", {
          className: "SliderText",
          children: VV("notificationSettings:pushNotifications")
        }), null === pV && IV && (0, bV.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: VV("notificationSettings:pushTargetsLoadFailed")
        }), null !== pV && 0 === nV.length && (0, bV.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: VV("notificationSettings:pushTargetsNone")
        }), nV.length > 0 && (0, bV.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: nV.map((XV => {
            var PV;
            return (0, bV.jsx)("li", {
              children: VV(LP[XV], {
                count: null !== (PV = null === pV || void 0 === pV ? void 0 : pV[XV]) && void 0 !== PV ? PV : 0
              })
            }, XV)
          }))
        }), null !== jV && (0, bV.jsx)(ZV.d, {
          className: "PushNotificationSettingsButton",
          loading: kV,
          onClick: () => {
            LV(!0), jV().catch((VV => {
              console.error("Failed to turn on push notifications:", VV)
            })).finally((() => {
              XV.current && (LV(!1), wV())
            }))
          },
          children: VV("notificationSettings:pushTurnOn")
        })]
      })
    }
    var wP = PV(3922),
      nP = PV(3644),
      eP = PV(2219),
      sP = PV(42);
    async function YP() {
      return "dailyDropReminderAsked_" + (await zV.userContextManager.getCurrentUserContext()).whamm
    }

    function UP(VV) {
      return async function(VV) {
        if (VV.remindersOn || (0, rV.e)(rV.b.get("gameState"))) return null;
        const XV = await YP();
        if (null !== sP.l.getItem(XV)) return null;
        const [PV, tV] = await Promise.all([(0, bP.f)().catch((VV => (console.error("Couldn't tell whether this device can take push notifications:", VV), null))), CP()]);
        if (null === PV && !tV) return null;
        if (null !== PV && ((0, nP.c)() || (0, bP.h)())) return null;
        return {
          askedKey: XV,
          requester: PV
        }
      }(VV).catch((VV => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", VV), null)))
    }

    function CP() {
      return (0, cP.e)().then((VV => VV.app + VV.browser + VV.msnPlay > 0), (VV => (console.error("Couldn't tell where push notifications reach this account:", VV), !0)))
    }
    async function lP(VV) {
      const XV = (0, wP.s)({
          remindersOn: !0
        }),
        PV = null === VV ? Promise.resolve() : VV(),
        [tV, pV] = await Promise.allSettled([XV, PV]);
      "rejected" === tV.status && console.error("Failed to turn on Lucky Skin Block reminders:", tV.reason), "rejected" === pV.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", pV.reason), "rejected" !== tV.status && "rejected" !== pV.status || eP.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const EP = {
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
      OP = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function FP(VV) {
      let {
        setting: XV,
        value: PV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)(), fV = (0, kP.b)(), [SV, jV] = (0, tV.useState)(null), [ZV, cV] = (0, tV.useState)(!1), [kV, LV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        "remindersOn" === XV && (0, bP.f)().then((VV => {
          fV.current && LV((() => VV))
        }), (VV => {
          console.error("Couldn't tell whether this device can take push notifications:", VV)
        }))
      }), [XV, fV]), (0, bV.jsx)(KV.b, {
        className: IV()({
          DailyDropSettingFailed: ZV
        }),
        label: pV(OP[XV].label),
        checked: null !== SV && void 0 !== SV ? SV : PV,
        note: ZV ? pV("dailyDrop:settingFailed") : void 0,
        onClick: VV => {
          null === SV && (jV(VV), cV(!1), VV && null !== kV && kV().catch((VV => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", VV)
          })), (0, wP.r)("daily_drop.setting", `${OP[XV].reportAs}_${VV?"on":"off"}`), "remindersOn" === XV && YP().then((VV => {
            sP.l.setItem(VV, !0)
          }), (VV => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", VV)
          })), (0, wP.s)("hidden" === XV ? {
            hidden: VV
          } : {
            remindersOn: VV
          }).catch((VV => {
            console.error(`Failed to save the Lucky Skin Block's ${XV} setting:`, VV), fV.current && cV(!0)
          })).finally((() => {
            fV.current && jV(null)
          })))
        }
      })
    }
    const KP = (0, tV.memo)((function() {
      const {
        t: VV
      } = (0, gV.F)(), {
        clientEscMenuOptions: XV
      } = (0, rV.k)(["clientEscMenuOptions"]), {
        userContext: PV
      } = (0, eV.d)(), tV = PV.dailyDrop;
      return (0, bV.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [UV.featureFlags.useSocialFeatures && (0, bV.jsx)(KV.d, {
          label: VV("notificationSettings:friendRequests"),
          options: jP.e.map((XV => ({
            value: XV,
            label: VV(EP[XV].label)
          }))),
          value: XV.friendRequestNotifications,
          onChange: VV => {
            rV.b.setClientEscMenuOptions({
              friendRequestNotifications: VV
            })
          },
          circleInfoText: (0, bV.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: jP.e.map((XV => (0, bV.jsxs)("div", {
              children: [(0, bV.jsx)("b", {
                children: VV(EP[XV].label)
              }), ": ", VV(EP[XV].info)]
            }, XV)))
          })
        }), null !== tV && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)(FP, {
            setting: "remindersOn",
            value: tV.remindersOn
          }), (0, bV.jsx)(FP, {
            setting: "hidden",
            value: tV.hidden
          })]
        }), (0, bV.jsx)(TP, {})]
      })
    }));
    var rP = PV(5814),
      WP = PV(219),
      dP = PV(385),
      aP = PV(800),
      iP = PV(4422),
      zP = PV(4417),
      uP = PV(36347),
      vP = PV(674),
      DP = PV(32),
      BP = PV(882),
      QP = PV(899),
      oP = PV(888);

    function hP() {
      const {
        t: VV
      } = (0, gV.F)(), {
        clientEscMenuOptions: XV
      } = (0, rV.k)(["clientEscMenuOptions"]), PV = (0, oP.l)(BP.y), pV = (0, tV.useRef)({
        landscape: !1,
        portrait: !1
      });
      pV.current.landscape ||= (0, QP.c)(), pV.current.portrait ||= (0, QP.e)();
      const fV = function(VV, XV, PV) {
        return VV ? XV ? ["portrait", "landscape"] : ["portrait"] : PV ? ["landscape", "portrait"] : ["landscape"]
      }(PV, pV.current.landscape, pV.current.portrait);
      return (0, bV.jsx)(bV.Fragment, {
        children: fV.map((PV => {
          const tV = function(VV) {
              return "portrait" === VV ? "cameraFOVPortrait" : "cameraFOV"
            }(PV),
            pV = "portrait" === PV || fV.length > 1,
            IV = VV("portrait" === PV ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, bV.jsx)(KV.f, {
            name: pV ? `${VV("settingsMenu:fieldOfView")} (${IV})` : VV("settingsMenu:fieldOfView"),
            min: BP.g,
            max: BP.f,
            step: 1,
            initValue: XV[tV],
            onChange: VV => {
              rV.b.setClientEscMenuOptions("cameraFOVPortrait" === tV ? {
                cameraFOVPortrait: VV
              } : {
                cameraFOV: VV
              })
            }
          }, PV)
        }))
      })
    }
    var qP = PV(701),
      GP = PV(5607);
    const JP = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function NP(VV) {
      return JP.has(VV) ? CV.gameBridge.lookup("vU", null) : null
    }

    function RP(VV) {
      if (!(0, vP.K)(rV.b.get("clientEscMenuOptions")[VV])) return rV.b.get("clientEscMenuOptions")[VV];
      const XV = NP(VV);
      return null !== XV ? XV[JP.get(VV)] : sP.l.getItem(VV)
    }

    function MP(VV, XV) {
      if ("useTouchControls" === VV) return void(0, GP.c)(XV);
      VV in rV.b.get("clientEscMenuOptions") && rV.b.setClientEscMenuOptions({
        [VV]: XV
      });
      const PV = NP(VV);
      null !== PV && CV.gameBridge.send("setChunkAddDistance", {
        ...PV,
        [JP.get(VV)]: XV
      }), sP.l.setItem(VV, XV)
    }
    var AP = PV(5724),
      yP = PV(36353);

    function xP() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), {
        clientEscMenuOptions: PV
      } = (0, rV.k)(["clientEscMenuOptions"]), [pV, fV] = (0, tV.useState)(!1), [IV, SV] = (0, tV.useState)(!1), jV = () => {
        fV((0, yP.q)()), SV((0, AP.d)("pixelScale"))
      };
      let ZV;
      if ((0, tV.useEffect)((() => (jV(), (0, yP.z)(jV))), []), (0, ZP.f)("appManagerUpdated|clientEscMenuOptions", jV), qP.F) {
        ZV = PV.pixelSmoothing && (IV || pV) ? (0, bV.jsx)(HP, {
          on: !IV
        }) : null
      }
      return (0, bV.jsx)(KV.f, {
        name: XV("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (VV = PV.pixelScale) && void 0 !== VV ? VV : 1,
        onChange: VV => {
          const XV = VV !== rV.b.get("clientEscMenuOptions").pixelScale || (0, yP.p)();
          XV && (0, AP.e)("pixelScale"), rV.b.setClientEscMenuOptions({
            pixelScale: VV
          }), XV && (0, yP.c)()
        },
        circleInfoText: XV("settingsMenu:pixelScaleInfo"),
        note: pV ? XV("settingsMenu:pixelScaleLowered") : void 0,
        format: VV => `${VV}x`,
        labelAction: ZV
      })
    }

    function HP(VV) {
      let {
        on: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)();
      return (0, bV.jsx)(ZV.N, {
        ariaLabel: PV("settingsMenu:pixelScaleAutoLabel"),
        active: XV,
        pressed: XV,
        onClick: () => {
          XV ? (0, AP.e)("pixelScale") : ((0, AP.c)("pixelScale"), rV.b.setClientEscMenuOptions({
            pixelScale: (0, UV.getDeviceDefaultPixelScale)()
          })), (0, yP.c)()
        },
        children: PV("settingsMenu:pixelScaleAuto")
      })
    }
    var mP = PV(36370),
      Vt = PV(5809),
      Xt = PV(36372);

    function Pt(VV) {
      let {
        hitFreeze: XV,
        hitFreezeFull: PV
      } = VV;
      return XV ? PV ? "full" : "light" : "off"
    }

    function tt(VV) {
      var XV, pV, fV;
      let {
        minChunkAddDist: SV,
        getValue: jV,
        onChange: ZV,
        setApplySettingsCallback: cV
      } = VV;
      const {
        t: kV
      } = (0, gV.F)(), {
        clientEscMenuOptions: LV
      } = (0, rV.k)(["clientEscMenuOptions", "showDistantNametags"]), TV = (0, tV.useRef)(jV("showFog")), wV = (0, tV.useRef)(LV.antiAliasing), nV = (0, tV.useRef)(LV.useWebGpu), [eV, YV] = (0, tV.useState)(null), [CV, lV] = (0, tV.useState)(!1), [EV, OV] = (0, tV.useState)((() => (0, zP.e)(UV.featureFlags.settings.canUseShaderPacks))), [FV] = (0, tV.useState)((() => rV.b.isWebGpuDefaultOff())), [dV] = (0, tV.useState)(dP.k), [aV] = (0, tV.useState)(aP.g), [iV] = (0, tV.useState)((() => !0 === sP.l.getItem(BX.ic))), [zV] = (0, tV.useState)((() => rV.b.isWebGpuOnStored()));
      (0, tV.useEffect)((() => {
        let VV = !1;
        return (0, UV.hasUsableWebGpuAdapter)().then((async XV => {
          const PV = iV || zV,
            tV = !XV && qP.F && await (0, Xt.g)(PV);
          VV || (YV(XV || tV), lV(tV))
        })), (0, zP.m)(UV.featureFlags.settings.canUseShaderPacks) && (0, iP.f)().then((async XV => {
          const tV = null !== XV && await async function(VV) {
            const [{
              isShaderPackActive: XV
            }, {
              loadPageShaderPackCompiler: tV
            }] = await Promise.all([PV.e(160).then((() => PV(8130))), Promise.all([PV.e(95), PV.e(155)]).then((() => PV(8105)))]);
            return XV(VV, await tV())
          }(XV);
          VV || OV(tV)
        })), () => {
          VV = !0
        }
      }), [iV, zV]);
      const uV = (!(EV && !iV) || !CV) && eV,
        vV = function(VV, XV, PV, tV, pV, fV) {
          return fV ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, uP.b)(PV, tV) && !0 === XV ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== XV ? "settingsMenu:newWebGpu" : pV ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: VV && !1 !== XV,
            disabled: !0 !== XV
          }
        }(LV.useWebGpu, uV, EV, FV, dV, aV),
        DV = (LV.useWebGpu || (0, uP.b)(EV, FV)) && EV && !0 === uV,
        BV = (0, sV.k)("lightingOverride"),
        QV = !(0, vP.K)(BV);
      let oV = "settingsMenu:enableLighting";
      QV && (oV = BV ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const hV = VV => {
          var XV, PV, tV;
          const pV = null !== (XV = VV.showFog) && void 0 !== XV ? XV : jV("showFog"),
            fV = null !== (PV = VV.antiAliasing) && void 0 !== PV ? PV : LV.antiAliasing,
            IV = null !== (tV = VV.useWebGpu) && void 0 !== tV ? tV : LV.useWebGpu,
            SV = !qP.F && pV !== TV.current || fV !== wV.current || IV !== nV.current;
          cV(SV ? () => KV.j : null)
        },
        qV = (0, sV.k)("fogChunkDistanceOverride"),
        GV = (0, sV.k)("fogBlockDistanceOverride"),
        JV = !(0, vP.K)(qV) || !(0, vP.K)(GV),
        NV = JV ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [RV, MV] = (0, rP.e)(SV),
        [AV, yV] = (0, Vt.h)(SV),
        xV = kV("settingsMenu:chunkLoadDistanceDeviceLimit"),
        HV = AV < RV,
        mV = Math.min(null !== (XV = jV("chunkHorizAddDist")) && void 0 !== XV ? XV : SV[0], AV),
        VX = !JV && function(VV, XV) {
          return !0 === VV.showFog && VV.fogChunkDistance > XV
        }(LV, mV);
      return (0, bV.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, bV.jsx)(KV.f, {
          name: kV("settingsMenu:horizontalChunkLoadDistance"),
          min: SV[0],
          max: RV,
          selectableMax: AV,
          cappedNote: xV,
          step: 1,
          initValue: mV,
          onChange: VV => {
            !0 === jV("showFog") && VV < jV("fogChunkDistance") && ZV("fogChunkDistance", VV), ZV("chunkHorizAddDist", VV), DP.j.mZ("updatedChunkLoadDist")
          },
          circleInfoText: kV("settingsMenu:chunkLoadDistanceInfo")
        }), (0, bV.jsx)(KV.f, {
          name: kV("settingsMenu:verticalChunkLoadDistance"),
          min: SV[1],
          max: MV,
          selectableMax: yV,
          cappedNote: HV ? void 0 : xV,
          step: 1,
          initValue: Math.min(null !== (pV = jV("chunkVertAddDist")) && void 0 !== pV ? pV : SV[1], yV),
          onChange: VV => {
            ZV("chunkVertAddDist", VV), DP.j.mZ("updatedChunkLoadDist")
          },
          circleInfoText: kV("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, bV.jsx)(KV.b, {
          label: kV("settingsMenu:chunkFadeIn"),
          checked: LV.chunkFadeIn,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              chunkFadeIn: VV
            })
          },
          circleInfoText: kV("settingsMenu:chunkFadeInInfo")
        }), WV.devTools.supports("chunkBorders") && (0, bV.jsx)(KV.b, {
          label: kV("settingsMenu:showChunkBorders"),
          checked: LV.showChunkBorders,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              showChunkBorders: VV
            })
          },
          circleInfoText: kV("settingsMenu:showChunkBordersInfo")
        }), (0, bV.jsx)(KV.b, {
          label: kV(oV),
          checked: LV.enableLighting,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              enableLighting: VV
            })
          },
          disabled: QV
        }), (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, bV.jsx)(KV.b, {
            label: kV(NV),
            checked: LV.showFog,
            onClick: VV => {
              hV({
                showFog: VV
              }), rV.b.setClientEscMenuOptions({
                showFog: VV
              })
            },
            disabled: JV,
            className: IV()({
              SettingBoxWarning: VX
            })
          }), (0, bV.jsx)(KV.f, {
            name: kV("settingsMenu:fogChunkDistance"),
            min: SV[0],
            max: WP.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (fV = LV.fogChunkDistance) && void 0 !== fV ? fV : SV[0],
            onChange: VV => {
              rV.b.setClientEscMenuOptions({
                fogChunkDistance: VV
              }), DP.j.mZ("fogChunkDistanceChanged", VV)
            },
            circleInfoText: kV("settingsMenu:fogChunkDistanceInfo"),
            disabled: JV || !1 === jV("showFog"),
            className: IV()({
              SettingBoxWarning: VX
            })
          }), VX && (0, bV.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: kV("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !qP.F && (0, bV.jsx)(KV.b, {
          label: kV(DV ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !DV && LV.disableTexAtlas,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              disableTexAtlas: VV
            })
          },
          circleInfoText: kV("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: DV
        }), (0, bV.jsx)(hP, {}), (0, bV.jsx)(KV.b, {
          label: kV("settingsMenu:disableViewBobbing"),
          checked: LV.disableBobbing,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              disableBobbing: VV
            })
          },
          circleInfoText: kV("settingsMenu:disableViewBobbingInfo")
        }), qP.F && (0, bV.jsx)(KV.d, {
          label: kV("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: kV("general:off")
          }, {
            value: "light",
            label: kV("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: kV("settingsMenu:hitFreezeFull")
          }],
          value: Pt(LV),
          onChange: VV => {
            rV.b.setClientEscMenuOptions({
              hitFreeze: "off" !== VV,
              hitFreezeFull: "full" === VV
            })
          },
          circleInfoText: kV("settingsMenu:hitFreezeInfo")
        }), (0, bV.jsx)(KV.b, {
          label: kV("settingsMenu:antiAliasing"),
          checked: LV.antiAliasing,
          onClick: VV => {
            hV({
              antiAliasing: VV
            }), (0, AP.e)("antiAliasing"), rV.b.setClientEscMenuOptions({
              antiAliasing: VV
            })
          },
          circleInfoText: kV("settingsMenu:antiAliasingInfo")
        }), (0, bV.jsx)(xP, {}), (0, bV.jsx)(KV.b, {
          label: kV("settingsMenu:pixelSmoothing"),
          checked: LV.pixelSmoothing,
          onClick: VV => {
            rV.b.setClientEscMenuOptions({
              pixelSmoothing: VV
            })
          },
          circleInfoText: kV("settingsMenu:pixelSmoothingInfo")
        }), qP.F && (0, bV.jsx)(KV.b, {
          label: kV("settingsMenu:distantNametags"),
          checked: (0, mP.c)(),
          onClick: VV => {
            rV.b.set({
              showDistantNametags: VV
            })
          },
          circleInfoText: kV("settingsMenu:distantNametagsInfo")
        }), (0, bV.jsx)(KV.b, {
          label: kV(vV.translationKey),
          checked: vV.checked,
          onClick: VV => {
            hV({
              useWebGpu: VV
            }), rV.b.setClientEscMenuOptions({
              useWebGpu: VV
            })
          },
          circleInfoText: kV("settingsMenu:newWebGpuInfo"),
          disabled: vV.disabled
        })]
      })
    }
    var pt = PV(5719),
      ft = PV(10606),
      It = PV(36374),
      St = PV(10617),
      gt = PV(10680),
      jt = PV(36379);
    const Zt = {
        color: 16777215,
        name: "white"
      },
      ct = {
        color: 0,
        name: "black"
      },
      bt = [Zt, {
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
      }, ct],
      kt = [ct, Zt];

    function Lt(VV) {
      return `${VV} px`
    }

    function Tt(VV) {
      return `${VV}%`
    }

    function wt(VV) {
      let {
        settings: XV,
        onChange: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)(), pV = (VV, tV) => {
        PV((0, jt.z)(XV, VV, tV))
      }, fV = function(VV, PV) {
        let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt;
        const {
          min: fV,
          max: IV,
          step: SV
        } = jt.d[VV];
        return (0, bV.jsx)(KV.f, {
          name: PV,
          min: fV,
          max: IV,
          step: SV,
          initValue: XV[VV],
          format: tV,
          onChange: XV => {
            pV(VV, XV)
          }
        }, VV)
      }, IV = (VV, PV, fV) => (0, bV.jsx)(gt.c, {
        label: VV,
        value: (0, jt.l)(XV[PV]),
        swatches: fV.map((VV => {
          let {
            color: XV,
            name: PV
          } = VV;
          return {
            colour: (0, jt.l)(XV),
            label: tV(`crosshairSettings:color_${PV}`)
          }
        })),
        customLabel: tV("crosshairSettings:customColor"),
        onChange: VV => {
          const XV = (0, jt.s)(VV);
          null !== XV && pV(PV, XV)
        }
      }), SV = ["lines", "dot", "circle"].filter((VV => XV[VV])), jV = (VV, PV, tV) => (0, bV.jsx)(KV.b, {
        label: PV,
        checked: XV[VV],
        disabled: 1 === SV.length && SV[0] === VV,
        circleInfoText: tV,
        onClick: XV => {
          pV(VV, XV)
        }
      }, VV), ZV = "shapes" === XV.style;
      return (0, bV.jsxs)(bV.Fragment, {
        children: [(0, bV.jsx)(KV.d, {
          label: tV("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: tV("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: tV("crosshairSettings:styleShapes")
          }],
          value: XV.style,
          onChange: VV => {
            pV("style", VV)
          }
        }), IV(tV("crosshairSettings:color"), "color", bt), fV("opacity", tV("crosshairSettings:opacity"), Tt), !ZV && fV("size", tV("crosshairSettings:size"), Tt), ZV && (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [jV("lines", tV("crosshairSettings:lines")), XV.lines && fV("lineLength", tV("crosshairSettings:lineLength")), XV.lines && fV("lineThickness", tV("crosshairSettings:lineThickness")), XV.lines && fV("gap", tV("crosshairSettings:gap")), XV.lines && jV("tStyle", tV("crosshairSettings:tStyle"))]
        }), ZV && (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [jV("dot", tV("crosshairSettings:dot")), XV.dot && fV("dotSize", tV("crosshairSettings:dotSize"))]
        }), ZV && (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [jV("circle", tV("crosshairSettings:circle")), XV.circle && fV("circleRadius", tV("crosshairSettings:circleRadius")), XV.circle && fV("circleThickness", tV("crosshairSettings:circleThickness"))]
        }), (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [fV("outline", tV("crosshairSettings:outline"), (VV => VV > 0 ? Lt(VV) : tV("crosshairSettings:off"))), XV.outline > 0 && IV(tV("crosshairSettings:outlineColor"), "outlineColor", kt)]
        }), jV("growOnClick", tV("crosshairSettings:growOnClick")), ZV && jV("forGuns", tV("crosshairSettings:forGuns"), tV("crosshairSettings:forGunsInfo"))]
      })
    }
    var nt = PV(1439),
      et = PV(14713),
      st = PV(15977),
      Yt = PV(17428),
      Ut = PV(17931);
    const Ct = ["sky", "grass", "stone", "sand", "snow", "night"],
      lt = "4rem";

    function Et(VV) {
      return {
        backgroundImage: `url(${VV})`,
        backgroundSize: `${lt} ${lt}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Ot(VV) {
      return {
        ...(() => {
          switch (VV) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Et(et);
            case "stone":
              return Et(st);
            case "sand":
              return Et(Yt);
            case "snow":
              return Et(Ut);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Ft(VV) {
      return Object.freeze({
        ...jt.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...VV
      })
    }
    const Kt = [{
        id: "default",
        settings: jt.f
      }, {
        id: "cross",
        settings: Ft({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Ft({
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
        settings: Ft({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Ft({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Ft({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Ft({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Ft({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      rt = ["growOnClick", "forGuns"];
    var Wt = PV(36385);

    function dt(VV) {
      let {
        label: XV,
        selected: PV,
        onClick: tV,
        className: pV,
        style: fV,
        children: SV
      } = VV;
      return (0, bV.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": PV,
        title: XV,
        "aria-label": XV,
        "data-pad-focusable": !0,
        className: IV()("CrosshairBackdropSwatch", pV, {
          Selected: PV
        }),
        style: fV,
        onClick: tV,
        children: SV
      })
    }

    function it(VV) {
      let {
        backdrop: XV,
        onChange: PV,
        game: tV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)();
      return (0, bV.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": pV("crosshairSettings:background"),
        children: [tV && (0, bV.jsx)(dt, {
          label: pV("crosshairSettings:bg_game"),
          selected: tV.selected,
          onClick: tV.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, bV.jsx)(SV.e, {
            name: "cube"
          })
        }), Ct.map((VV => (0, bV.jsx)(dt, {
          label: pV(`crosshairSettings:bg_${VV}`),
          selected: !(null !== tV && void 0 !== tV && tV.selected) && VV === XV,
          style: Ot(VV),
          onClick: () => {
            PV(VV)
          }
        }, VV)))]
      })
    }

    function zt(VV) {
      let {
        settings: XV,
        touch: PV,
        backdrop: tV,
        onChange: pV
      } = VV;
      const {
        t: fV
      } = (0, gV.F)(), SV = function(VV) {
        var XV;
        return null !== (XV = Kt.find((XV => (0, jt.v)(XV.settings, VV, rt)))) && void 0 !== XV ? XV : null
      }(XV);
      return (0, bV.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": fV("crosshairSettings:presets"),
        children: Kt.map((VV => {
          const gV = (null === SV || void 0 === SV ? void 0 : SV.id) === VV.id;
          return (0, bV.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": gV,
            "data-pad-focusable": !0,
            className: IV()("CrosshairPreset", {
              Selected: gV
            }),
            onClick: () => {
              pV(function(VV, XV) {
                return {
                  ...XV.settings,
                  growOnClick: VV.growOnClick,
                  forGuns: VV.forGuns
                }
              }(XV, VV))
            },
            children: [(0, bV.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Ot(tV),
              children: (0, bV.jsx)(Wt.c, {
                settings: VV.settings,
                touch: PV,
                inPreview: !0
              })
            }), (0, bV.jsx)("div", {
              className: "CrosshairPresetName",
              children: fV(`crosshairSettings:preset_${VV.id}`)
            })]
          }, VV.id)
        }))
      })
    }
    var ut = PV(1979);

    function vt(VV, XV) {
      const [PV, pV] = (0, tV.useState)(!1), fV = () => {
        pV(!1)
      }, [IV, SV] = (0, tV.useState)(!1), gV = (0, tV.useRef)({
        growOnClick: VV.growOnClick,
        forGuns: VV.forGuns
      });
      (0, tV.useEffect)((() => {
        const XV = gV.current;
        gV.current = {
          growOnClick: VV.growOnClick,
          forGuns: VV.forGuns
        }, (VV.growOnClick && !XV.growOnClick || VV.forGuns && !XV.forGuns) && SV(!0)
      }), [VV.growOnClick, VV.forGuns]), (0, tV.useEffect)((() => {
        if (!IV) return;
        const VV = setTimeout((() => {
          SV(!1)
        }), 600);
        return () => {
          clearTimeout(VV)
        }
      }), [IV]);
      const jV = PV || IV;
      return {
        view: {
          pressed: jV,
          spread: jV && VV.forGuns && !VV.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: VV => {
            !VV.target.closest(XV) && (0, ut.d)(VV.currentTarget, VV.pointerId) && pV(!0)
          },
          onPointerUp: fV,
          onPointerCancel: fV,
          onLostPointerCapture: fV
        }
      }
    }

    function Dt(VV) {
      let {
        settings: XV,
        touch: PV,
        backdrop: tV,
        className: pV,
        children: fV,
        label: SV
      } = VV;
      const gV = vt(XV, ".CrosshairStageControls");
      return (0, bV.jsxs)("div", {
        className: IV()("CrosshairStage", pV),
        style: Ot(tV),
        ...gV.handlers,
        children: [(0, bV.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": SV,
          children: (0, bV.jsx)(Wt.c, {
            settings: XV,
            touch: PV,
            inPreview: !0,
            ...gV.view
          })
        }), fV]
      })
    }
    const Bt = "crosshairFullScreen";

    function Qt(VV) {
      let {
        settings: XV,
        touch: PV,
        backdrop: fV,
        onBackdrop: jV,
        inGame: cV,
        onChange: kV,
        onClose: LV
      } = VV;
      const {
        t: TV
      } = (0, gV.F)(), wV = (0, tV.useRef)(null);
      (0, nt.l)("popup", wV, LV),
      function(VV) {
        const XV = (0, tV.useRef)(VV);
        XV.current = VV, (0, tV.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Bt]: !0
          }, "");
          let VV = !1;
          const PV = () => {
            VV = !0, XV.current()
          };
          return window.addEventListener("popstate", PV), () => {
            var XV;
            window.removeEventListener("popstate", PV), !VV && null !== (XV = window.history.state) && void 0 !== XV && XV[Bt] && window.history.back()
          }
        }), [])
      }(LV);
      const nV = (0, tV.useRef)(LV);
      nV.current = LV, (0, tV.useEffect)((() => {
        function VV(VV) {
          "Escape" === VV.key && (VV.stopPropagation(), nV.current())
        }
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), []);
      const eV = vt(XV, ".CrosshairFullScreenPanel"),
        [sV, YV] = (0, tV.useState)(!0),
        UV = sV && cV;
      (0, tV.useEffect)((() => {
        if (UV) return rV.b.set({
          crosshairGameView: !0
        }), () => {
          rV.b.set({
            crosshairGameView: !1
          })
        }
      }), [UV]);
      const [CV, lV] = (0, tV.useState)(!0);
      return (0, pV.createPortal)((0, bV.jsxs)("div", {
        ref: wV,
        className: "CrosshairFullScreen",
        style: UV ? void 0 : Ot(fV),
        ...eV.handlers,
        children: [(0, bV.jsx)(Wt.c, {
          settings: XV,
          touch: PV,
          inEditor: !0,
          ...eV.view
        }), (0, bV.jsxs)("div", {
          className: IV()("CrosshairFullScreenPanel", {
            Collapsed: !CV
          }),
          children: [(0, bV.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, bV.jsx)(it, {
              backdrop: fV,
              onChange: VV => {
                YV(!1), jV(VV)
              },
              game: cV ? {
                selected: UV,
                onSelect: () => {
                  YV(!0)
                }
              } : void 0
            }), (0, bV.jsx)(ZV.N, {
              className: "CrosshairPanelToggle",
              ariaLabel: TV(CV ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                lV(!CV)
              },
              children: (0, bV.jsx)(SV.e, {
                name: CV ? "caret-up" : "pen"
              })
            }), (0, bV.jsx)(ZV.d, {
              className: "CrosshairFullScreenDone",
              onClick: LV,
              padDefaultFocus: !0,
              children: TV("crosshairSettings:done")
            })]
          }), CV && (0, bV.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, bV.jsx)(zt, {
              settings: XV,
              touch: PV,
              backdrop: fV,
              onChange: kV
            }), (0, bV.jsx)(wt, {
              settings: XV,
              onChange: kV
            })]
          })]
        })]
      }), document.body)
    }
    var ot = PV(4132),
      ht = PV(36399);

    function qt(VV) {
      let {
        settings: XV,
        onChange: PV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)(), fV = (0, ht.i)(XV), [jV, cV] = (0, ot.h)(), [kV, LV] = (0, tV.useState)(!1), TV = (0, tV.useRef)(null), [wV, nV] = (0, ot.h)(), [eV, sV] = (0, tV.useState)(!1);
      return (0, bV.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, bV.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, bV.jsxs)(ZV.N, {
            className: IV()("CrosshairCopy", {
              ActiveSecondaryButton: jV
            }),
            onClick: () => {
              (0, ot.f)(fV, {
                useShareSheet: !1,
                onOutcome: VV => {
                  LV("failed" === VV), "copied" === VV && cV()
                }
              })
            },
            children: [(0, bV.jsx)(SV.e, {
              name: jV ? "check" : "copy"
            }), " ", pV(jV ? "general:copied" : "crosshairSettings:copy")]
          }), (0, bV.jsx)(OV.c, {
            className: "CrosshairPaste",
            domRef: TV,
            ariaLabel: pV("crosshairSettings:paste"),
            placeholderText: pV("crosshairSettings:paste"),
            onValueChange: VV => {
              const XV = (0, ht.e)(VV);
              sV(!XV && VV.trim().length >= ht.b), XV && (PV(XV), TV.current.value = "", nV())
            }
          })]
        }), kV && (0, bV.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: fV,
          "aria-label": pV("crosshairSettings:copy"),
          onFocus: VV => {
            VV.currentTarget.select()
          }
        }), (0, bV.jsxs)("div", {
          "aria-live": "polite",
          children: [eV && (0, bV.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: pV("crosshairSettings:pasteInvalid")
          }), wV && !eV && (0, bV.jsx)("div", {
            className: "CrosshairShareNote",
            children: pV("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Gt = PV(36406);
    let Jt = "sky";

    function Nt(VV) {
      let {
        showing: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        isTouchScreen: pV,
        gameState: fV,
        clientEscMenuOptions: IV
      } = (0, rV.k)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), jV = (0, Gt.e)(), [cV, kV] = (0, tV.useState)(Jt), LV = VV => {
        Jt = VV, kV(VV)
      }, [TV, wV] = (0, tV.useState)(!1);
      return (0, tV.useEffect)((() => {
        XV || wV(!1)
      }), [XV]), (0, bV.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, bV.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, bV.jsx)(Dt, {
            className: "CrosshairPreviewStage",
            settings: jV,
            touch: pV,
            backdrop: cV,
            label: PV("crosshairSettings:preview"),
            children: (0, bV.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, bV.jsx)(it, {
                backdrop: cV,
                onChange: LV
              }), (0, bV.jsxs)(ZV.N, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  wV(!0)
                },
                children: [(0, bV.jsx)(SV.e, {
                  name: "expand"
                }), " ", PV("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, bV.jsx)("div", {
          className: "SettingBox",
          children: (0, bV.jsx)(zt, {
            settings: jV,
            touch: pV,
            backdrop: cV,
            onChange: Gt.c
          })
        }), (0, bV.jsx)(qt, {
          settings: jV,
          onChange: Gt.c
        }), pV && (0, bV.jsx)(St.d, {
          note: (0, It.e)(pV, IV.touchActionButtons) ? PV("crosshairSettings:touchNote") : void 0
        }), (0, bV.jsx)(wt, {
          settings: jV,
          onChange: Gt.c
        }), TV && (0, bV.jsx)(Qt, {
          settings: jV,
          touch: pV,
          backdrop: cV,
          onBackdrop: LV,
          inGame: "inGame" === fV,
          onChange: Gt.c,
          onClose: () => {
            wV(!1)
          }
        })]
      })
    }
    var Rt = PV(10610),
      Mt = PV(1677),
      At = PV(6438),
      yt = PV(36410),
      xt = PV(5478),
      Ht = PV(2349),
      mt = PV(36414),
      Vp = PV(10712),
      Xp = PV(851);
    const Pp = (0, tV.memo)((function() {
      const {
        clientEscMenuOptions: VV
      } = (0, rV.k)(["clientEscMenuOptions"]), {
        recording: XV,
        clipping: PV,
        hasClipBuffer: pV
      } = (0, PP.h)("replayRecorder"), fV = (0, PP.d)("connectedGame", (VV => VV.replay)), SV = (0, xt.k)(), gV = !1 === (0, sV.k)("canRecordReplays"), jV = !(0, mt.j)();
      (0, tV.useEffect)((() => {
        CV.gameBridge.send("setRecorderPrefs", {
          clipping: VV.enableClipping,
          clipSeconds: VV.clipDurationSeconds
        })
      }), [VV.enableClipping, VV.clipDurationSeconds]);
      const cV = SV || fV,
        kV = !cV && !gV && !jV,
        LV = XV || kV,
        TV = kV,
        wV = TV && PV && !XV;

      function nV() {
        LV && CV.gameBridge.send("toggleRecording", null)
      }
      return (0, bV.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, bV.jsxs)("div", {
          className: "SettingBox",
          children: [(0, bV.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: XV ? (0, bV.jsxs)(bV.Fragment, {
              children: [(0, bV.jsxs)(ZV.I, {
                className: "ReplayViewerCategoryButton",
                onClick: nV,
                disabled: !LV,
                children: [(0, bV.jsx)("span", {
                  children: "Stop Recording"
                }), (0, bV.jsx)(Ht.d, {
                  noaAction: "recordGame"
                })]
              }), (0, bV.jsx)(yt.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, bV.jsxs)(ZV.d, {
              className: "ReplayViewerCategoryButton",
              onClick: nV,
              disabled: !LV,
              children: [(0, bV.jsx)("span", {
                children: "Start Recording"
              }), (0, bV.jsx)(Ht.d, {
                noaAction: "recordGame"
              })]
            })
          }), jV && (0, bV.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Vp.e.appCantSave.text
          }), gV && !jV && (0, bV.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), cV && !XV && !jV && (0, bV.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, bV.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, bV.jsx)(KV.b, {
            label: "Enable clipping",
            checked: VV.enableClipping,
            disabled: !TV,
            onClick: function(VV) {
              TV && rV.b.setClientEscMenuOptions({
                enableClipping: VV
              })
            },
            className: IV()({
              SettingBoxDisabled: !TV
            })
          }), (0, bV.jsx)(KV.f, {
            name: "Clip duration (seconds)",
            min: Xp.i,
            max: Xp.g,
            step: Xp.d,
            initValue: VV.clipDurationSeconds,
            onChange: function(VV) {
              rV.b.setClientEscMenuOptions({
                clipDurationSeconds: VV
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !TV || !VV.enableClipping
          })]
        }), (0, bV.jsxs)("div", {
          className: "SettingBox",
          children: [(0, bV.jsxs)(ZV.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              wV && CV.gameBridge.send("saveClip", null)
            },
            disabled: !wV,
            children: [(0, bV.jsx)("span", {
              children: "Record clip"
            }), (0, bV.jsx)(Ht.d, {
              noaAction: "recordClip"
            })]
          }), VV.enableClipping && !pV && TV && !XV && (0, bV.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), XV && (0, bV.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, bV.jsxs)("div", {
          className: "SettingBox",
          children: [(0, bV.jsxs)(ZV.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, xt.h)(!0), rV.b.set({
                openEverythingMenuName: null
              })
            },
            disabled: SV,
            children: [(0, bV.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, bV.jsx)(Ht.d, {
              noaAction: "replayViewerOpen"
            })]
          }), SV && (0, bV.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, bV.jsxs)("div", {
          className: "SettingBox",
          children: [(0, bV.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, bV.jsx)("iframe", {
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
    var tp = PV(2263);
    const pp = {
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
        icon: () => (0, bV.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, bV.jsx)("path", {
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
      sL: {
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

    function fp() {
      return Promise.all([PV.e(95), PV.e(155), PV.e(152), PV.e(148)]).then((() => PV(44165))).then((VV => ({
        default: VV.ShaderPackCategory
      })), (VV => (console.error("Failed to load the shader pack settings", VV), {
        default: Ip
      })))
    }

    function Ip() {
      const {
        t: VV
      } = (0, gV.F)();
      return (0, bV.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: VV("shaderPack:tabLoadFailed")
      })
    }
    var Sp = PV(1669),
      gp = PV(207);
    const jp = /party\s*voice/i;
    let Zp = !1;

    function cp(VV) {
      return Object.keys(VV).some((VV => VV.startsWith("__reactFiber$")))
    }
    const bp = ".MenuSideBarBody, .MenuSideBarSection";

    function kp(VV) {
      var XV;
      return (null !== (XV = VV.textContent) && void 0 !== XV ? XV : "").replace(/\s+/g, " ").trim()
    }

    function Lp(VV) {
      for (const XV of function(VV) {
          const XV = new Set;
          for (const PV of VV.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) XV.add(PV);
          for (const PV of [VV, ...VV.querySelectorAll(bp)])
            for (const VV of PV.children) XV.add(VV);
          return [...XV]
        }(VV))
        if (!cp(XV) || !XV.matches(bp) && jp.test(kp(XV))) return XV;
      return null
    }

    function Tp(VV) {
      return VV.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const wp = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function np(VV) {
      const XV = document.createTreeWalker(VV, NodeFilter.SHOW_TEXT, {
        acceptNode: VV => {
          var XV, PV;
          return wp.has(null !== (XV = null === (PV = VV.parentElement) || void 0 === PV ? void 0 : PV.tagName.toUpperCase()) && void 0 !== XV ? XV : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let fV = XV.nextNode(); null !== fV; fV = XV.nextNode()) {
        var PV;
        const VV = (null !== (PV = fV.textContent) && void 0 !== PV ? PV : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== VV) {
          var tV, pV;
          return (null !== (tV = null === (pV = VV.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === pV ? void 0 : pV[0]) && void 0 !== tV ? tV : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function ep(VV, XV) {
      const PV = Tp(XV).slice(0, 40) || "blank";
      return `${(Tp(VV.toLowerCase())||"none").slice(0,Math.max(23,gp.X-1-PV.length))}:${PV}`.slice(0, gp.X)
    }

    function sp(VV, XV) {
      const PV = 10 ** XV;
      return Math.round(VV * PV) / PV
    }

    function Yp(VV, XV) {
      return `${sp(VV,1)}x${sp(XV,1)}`
    }

    function Up(VV, XV, PV, tV) {
      return `${Yp(VV,XV)}+${sp(PV,1)}+${sp(tV,1)}`
    }

    function Cp() {
      var VV, XV;
      const PV = [`inner ${Yp(window.innerWidth,window.innerHeight)}`, `screen ${Yp(window.screen.width,window.screen.height)}`],
        tV = window.visualViewport;
      tV && PV.push(`visual ${Up(tV.width,tV.height,tV.offsetLeft,tV.offsetTop)}@${sp(tV.scale,2)}`), PV.push(`dpr ${sp(window.devicePixelRatio,2)}`, "fullscreen " + ((0, XP.s)() ? "yes" : "no"));
      const pV = null === (VV = window.screen.orientation) || void 0 === VV ? void 0 : VV.type;
      pV && PV.push(`orientation ${pV}`);
      const fV = null !== (XV = document.getElementById("wasm-game-canvas")) && void 0 !== XV ? XV : document.getElementById("noa-canvas");
      if (fV) {
        const VV = fV.getBoundingClientRect(),
          XV = "hidden" === getComputedStyle(fV).visibility ? " hidden" : "";
        PV.push(`canvas ${Up(VV.width,VV.height,VV.left,VV.top)}${XV}`)
      } else PV.push("canvas none");
      return PV.join(" ")
    }
    let lp = null;
    const Ep = ["bug", "feedback"],
      Op = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Fp = ["idea", "balance", "like", "dislike", "other"],
      Kp = {
        bug: Op,
        feedback: Fp
      },
      rp = ["minor", "moderate", "urgent"],
      Wp = ["image/png", "image/jpeg", "image/webp"],
      dp = [...Wp, "video/mp4", "video/webm"];
    const ap = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      ip = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var zp = PV(36418),
      vp = PV(185),
      Dp = PV(1360);
    const Bp = 1024 * Number.parseInt("32KB", 10),
      Qp = ["recentErrors", "deviceLines"];

    function op(VV) {
      var XV;
      return (new TextEncoder).encode(null !== (XV = JSON.stringify(VV)) && void 0 !== XV ? XV : "").length
    }

    function hp(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var VV, XV;
          const PV = null !== (VV = null === (XV = zV.userContextManager.peekCurrentUserContext()) || void 0 === XV ? void 0 : XV.getMetricsCookies()) && void 0 !== VV ? VV : null;
          return Bp - (null === PV ? 4096 : op(PV) + 512)
        }(),
        PV = VV;
      for (const tV of Qp) {
        if (op(PV) <= XV) break;
        const VV = {
          ...PV.context
        };
        delete VV[tV], PV = {
          ...PV,
          context: VV
        }
      }
      return PV
    }
    var qp = PV(676),
      Gp = PV(1379),
      Jp = PV(1768),
      Np = PV(1999),
      Rp = PV(4663),
      Mp = PV(1559),
      Ap = PV(731);
    async function yp(VV, XV) {
      let PV;
      const tV = new Promise((VV => {
        PV = setTimeout((() => {
          VV(!1)
        }), XV)
      }));
      try {
        return await Promise.race([VV.then((() => !0)), tV])
      } finally {
        clearTimeout(PV)
      }
    }
    var xp = PV(717),
      Hp = PV(1565),
      mp = PV(2134);
    async function Vf(VV) {
      const XV = ap,
        tV = (0, Ap.f)(),
        pV = {
          build: "" === tV ? String(qp.c) : `${qp.c}+${tV}`,
          client: qP.v.client,
          site: iV.siteUsed,
          userAgent: navigator.userAgent.slice(0, XV.userAgentLength),
          language: bX.h.get().getCurrentLanguageCode()
        },
        fV = (0, xp.peekVisitSessionId)();
      null !== fV && (pV.visitSessionId = fV);
      const IV = (0, Jp.d)().route.slice(0, XV.routeLength);
      "" !== IV && (pV.route = IV), pV.viewport = function() {
        var VV;
        return null !== (VV = lp) && void 0 !== VV ? VV : Cp()
      }().slice(0, XV.stringLength);
      const SV = (0, Rp.i)();
      null !== SV && (pV.replayRecordingId = SV);
      const gV = Np.appBridge.appHello;
      if (gV) {
        pV.app = {
          platform: gV.platform
        };
        const VV = [gV.appVersion, "" === gV.build ? "" : `(${gV.build})`].filter(Boolean).join(" ");
        "" !== VV && (pV.app.version = VV.slice(0, XV.stringLength))
      }
      const jV = (0, Hp.l)();
      null !== jV.renderBackend && (pV.renderBackend = jV.renderBackend.slice(0, XV.stringLength));
      const ZV = (0, Mp.d)();
      if (null !== ZV.gameNameWithVariation) {
        pV.game = ZV.gameNameWithVariation, null !== ZV.lobbyName && (pV.lobby = (0, Gp.G)(ZV.lobbyName) ? String(ZV.lobbyName) : "private");
        const VV = function(VV) {
          if (null !== VV) try {
            return new URL(VV).host || void 0
          } catch {
            return
          }
        }(ZV.websocketUrl);
        void 0 !== VV && (pV.serverId = VV.slice(0, XV.stringLength)), null !== jV.fps && (pV.fps = Math.round(10 * jV.fps) / 10), null !== jV.pingMs && (pV.pingMs = Math.round(jV.pingMs))
      } else void 0 !== VV && "" !== VV && (pV.game = VV.slice(0, XV.stringLength));
      const cV = function() {
        const VV = ap.recentErrorFieldLength;
        return (0, mp.p)().slice(-ap.recentErrors).map((XV => {
          let {
            atMs: PV,
            kind: tV,
            code: pV,
            message: fV,
            fingerprint: IV
          } = XV;
          const SV = {
            atMs: Math.round(PV),
            kind: tV.slice(0, VV),
            code: pV.slice(0, VV),
            message: fV
          };
          return null !== IV && (SV.fingerprint = IV), SV
        }))
      }();
      cV.length > 0 && (pV.recentErrors = cV);
      const bV = await async function() {
        let VV;
        return await yp((async () => {
          const XV = await PV.e(37).then((() => PV(36193)));
          await yp(XV.clientHintsRead, 300), VV = XV.debugDeviceLines().slice(0, ap.deviceLines).map((VV => VV.slice(0, ap.deviceLineLength)))
        })().catch((VV => {
          console.warn("The player report's device lines didn't load", VV)
        })), 1500), VV
      }();
      return void 0 !== bV && (pV.deviceLines = bV), pV
    }
    var Xf = PV(366),
      Pf = PV(1516);
    let tf = null,
      pf = !1,
      ff = null,
      If = 0;
    const Sf = new Set;

    function gf() {
      return !0 === tf && !pf
    }

    function jf() {
      for (const XV of [...Sf]) try {
        XV()
      } catch (VV) {
        console.warn("A player report listener threw", VV)
      }
    }

    function Zf() {
      return null !== ff || null !== tf || performance.now() < If || (ff = (0, Pf.k)(Xf.w).catch((VV => (console.warn("The player reports flag couldn't be read", VV), null))).then((VV => {
        if (ff = null, null === VV) return void(If = performance.now() + 6e4);
        const XV = gf();
        tf = VV, gf() !== XV && jf()
      }))), gf()
    }

    function bf(VV) {
      const {
        maxAttachments: XV,
        contentTypes: PV
      } = function(VV) {
        return VV ? {
          maxAttachments: 2,
          contentTypes: Wp
        } : {
          maxAttachments: 5,
          contentTypes: dp
        }
      }(VV);
      return {
        maxFiles: XV,
        contentTypes: PV,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function kf() {
      return bf(function() {
        var VV;
        const XV = null === (VV = zV.userContextManager.peekCurrentUserContext()) || void 0 === VV ? void 0 : VV.signedInAccountId();
        return void 0 === XV || null === XV
      }())
    }
    async function Lf(VV, XV) {
      const PV = new Set,
        tV = new Set;
      return await Promise.all(VV.map((async VV => {
        const pV = XV[VV.index];
        void 0 === pV || tV.has(VV.index) || (tV.add(VV.index), await async function(VV, XV) {
          try {
            const PV = await fetch(VV.uploadUrl, {
                method: "PUT",
                headers: VV.headers,
                body: XV,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Dp.z)(zp.p + (0, zp.s)(XV.size))
              }),
              tV = PV.ok || 412 === PV.status;
            return tV || console.warn(`A player report attachment's upload was answered ${PV.status}`), tV
          } catch (PV) {
            return console.warn("A player report attachment didn't upload", PV instanceof Error ? PV.name : ""), !1
          }
        }(VV, pV) && PV.add(VV.index))
      }))), XV.flatMap(((VV, XV) => PV.has(XV) ? [] : [XV]))
    }

    function Tf(VV) {
      if (!(VV instanceof vp.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === VV.httpCode) {
        const XV = VV.responseBody,
          PV = function(VV) {
            return "string" === typeof VV && ip.includes(VV)
          }(null === XV || void 0 === XV ? void 0 : XV.reason) ? XV.reason : "invalid";
        return "disabled" === PV ? (function() {
          const VV = gf();
          pf = !0, VV && jf()
        }(), {
          ok: !1,
          reason: PV
        }) : "rateLimited" === PV ? {
          ok: !1,
          reason: PV
        } : {
          ok: !1,
          reason: "refused",
          refusal: PV
        }
      }
      return 429 === VV.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === VV.httpCode || 400 === VV.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function wf(VV) {
      return (0, zV.postJsonWithMetricsCookiesAndJsonResponse)(`${vX.clientSideServerUrls.indexUrl}/index/player-report/submit`, VV, {
        retries: 0
      })
    }
    async function nf(VV) {
      try {
        if (!1 === tf || pf) return {
          ok: !1,
          reason: "disabled"
        };
        const PV = {
            ...VV,
            text: VV.text.trim(),
            files: [...VV.files]
          },
          tV = function(VV, XV) {
            let {
              kind: PV,
              category: tV,
              severity: pV,
              text: fV,
              files: IV
            } = VV;
            if (!(PV in Kp)) return "invalid";
            if (!Kp[PV].includes(tV)) return "badCategory";
            if ("bug" === PV && (void 0 === pV || !rp.includes(pV))) return "badSeverity";
            if (fV.length < XV.minTextLength) return "textTooShort";
            if (fV.length > XV.maxTextLength) return "textTooLong";
            if (IV.length > XV.maxFiles) return "tooManyAttachments";
            for (const SV of IV) {
              if (!XV.contentTypes.includes(SV.type)) return "attachmentTypeNotAllowed";
              if (SV.size < 1) return "invalid";
              if (SV.size > XV.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(PV, kf());
        if (null !== tV) return {
          ok: !1,
          reason: "refused",
          refusal: tV
        };
        const pV = PV.files.map((VV => ({
            contentType: VV.type,
            byteLength: VV.size
          }))),
          fV = await Vf(PV.game).catch((VV => (console.warn("A player report's context couldn't be read", VV), {}))),
          IV = {
            kind: PV.kind,
            category: PV.category,
            text: PV.text,
            attachments: pV,
            context: fV
          };
        let SV;
        "bug" === PV.kind && (IV.severity = PV.severity);
        try {
          SV = await async function(VV) {
            const XV = hp(VV);
            try {
              return await wf(XV)
            } catch (PV) {
              const tV = hp(VV, 0);
              if (!(PV instanceof vp.e) || 413 !== PV.httpCode || JSON.stringify(tV) === JSON.stringify(XV)) throw PV;
              return await wf(tV)
            }
          }(IV)
        } catch (XV) {
          return Tf(XV)
        }
        const gV = !0 === SV.attachmentsRefused,
          jV = gV ? [] : await Lf(Array.isArray(SV.uploads) ? SV.uploads : [], PV.files);
        return {
          ok: !0,
          reportId: String(SV.reportId),
          attachmentsFailed: jV.length,
          attachmentsRefused: gV
        }
      } catch (PV) {
        return console.warn("A player report couldn't be sent", PV instanceof Error ? PV.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var ef = PV(1639),
      sf = PV(4786);
    const Yf = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let Uf = Yf,
      Cf = null,
      lf = 0;

    function Ef() {
      var VV;
      const XV = zV.userContextManager.peekCurrentUserContextOwner();
      return null === XV ? null : null !== (VV = XV.signedInAccountId()) && void 0 !== VV ? VV : "guest"
    }

    function Of(VV, XV) {
      return VV.kind === XV.kind && VV.categories.bug === XV.categories.bug && VV.categories.feedback === XV.categories.feedback && VV.severity === XV.severity && VV.text === XV.text && VV.game === XV.game
    }

    function Ff() {
      const VV = Ef();
      return null !== VV && null !== Cf && VV !== Cf && rf(), {
        opened: Uf,
        owner: null !== VV && void 0 !== VV ? VV : Cf,
        confirmedSends: lf
      }
    }

    function Kf(VV, XV) {
      Uf = function(VV) {
        let {
          categories: XV,
          text: PV,
          game: tV
        } = VV;
        return null === XV.bug && null === XV.feedback && "" === PV && "" === tV
      }(VV) ? Yf : VV, Cf = null !== XV && void 0 !== XV ? XV : Ef()
    }

    function rf() {
      Uf = Yf, Cf = null
    }
    const Wf = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      df = {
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
      af = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      zf = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      uf = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      vf = 1048576;

    function Df(VV) {
      return VV.contentTypes.some((VV => VV.startsWith("video/")))
    }

    function Bf(VV) {
      return {
        min: String(VV.minTextLength),
        max: String(VV.maxFiles),
        size: String(Math.floor(VV.maxFileBytes / vf))
      }
    }
    const Qf = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function of(VV, XV) {
      return "attachmentTypeNotAllowed" !== VV || Df(XV) ? Qf[VV] : "feedback:fileTypeImages"
    }
    var hf = PV(4945);
    const qf = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Gf(VV) {
      var XV;
      const PV = null === (XV = /\.([a-z0-9]+)$/i.exec(VV.name)) || void 0 === XV ? void 0 : XV[1].toLowerCase(),
        tV = "" === VV.type && void 0 !== PV ? qf[PV] : void 0;
      return void 0 === tV ? VV : new File([VV], VV.name, {
        type: tV,
        lastModified: VV.lastModified
      })
    }

    function Jf(VV, XV) {
      return VV.contentTypes.some((VV => VV === XV))
    }

    function Nf(VV) {
      let {
        files: XV,
        onChange: PV,
        limits: pV,
        disabled: fV
      } = VV;
      const {
        t: IV
      } = (0, gV.F)(), jV = (0, tV.useRef)(null), [cV, kV] = (0, tV.useState)(null), LV = Bf(pV);
      return (0, bV.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, bV.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, bV.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [Df(pV) && IV("feedback:attachHintClips", LV), !Df(pV) && IV("feedback:attachHintImages", LV)]
          }), (0, bV.jsx)("input", {
            ref: jV,
            type: "file",
            accept: pV.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: VV => {
              var tV;
              const fV = Array.from(null !== (tV = VV.target.files) && void 0 !== tV ? tV : []);
              VV.target.value = "";
              const IV = function(VV, XV, PV) {
                const tV = [...VV];
                let pV = null;
                for (const fV of XV.map(Gf)) {
                  let VV = null;
                  Jf(PV, fV.type) ? 0 === fV.size ? VV = "invalid" : fV.size > PV.maxFileBytes ? VV = "attachmentTooLarge" : tV.length >= PV.maxFiles && (VV = "tooManyAttachments") : VV = "attachmentTypeNotAllowed", null === VV ? tV.push(fV) : pV ??= VV
                }
                return {
                  files: tV,
                  refusal: pV
                }
              }(XV, fV, pV);
              kV(IV.refusal), PV(IV.files)
            }
          }), (0, bV.jsx)(ZV.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: fV || XV.length >= pV.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, hf.g)(jV.current)
            },
            children: IV("feedback:attach")
          })]
        }), XV.length > 0 && (0, bV.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: XV.map(((VV, tV) => {
            return (0, bV.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, bV.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: VV.name
              }), (0, bV.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (pV = VV.size, pV >= vf ? `${(pV/vf).toFixed(1)} MB` : `${Math.max(1,Math.round(pV/1024))} KB`)
              }), (0, bV.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": IV("feedback:removeFile", {
                  name: VV.name
                }),
                onClick: () => {
                  kV(null), PV(XV.filter(((VV, XV) => XV !== tV)))
                },
                children: (0, bV.jsx)(SV.e, {
                  name: "xmark"
                })
              })]
            }, `${tV}:${VV.name}`);
            var pV
          }))
        }), null !== cV && (0, bV.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: IV(of(cV, pV), LV)
        })]
      })
    }

    function Rf(VV, XV) {
      return VV.attachmentsRefused && XV > 0 ? "feedback:sentWithoutAttachments" : VV.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Mf(VV) {
      let {
        close: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        gameState: pV
      } = (0, rV.k)(["gameState"]), fV = kf(), [IV] = (0, tV.useState)(Ff), {
        opened: SV
      } = IV, [jV, ZV] = (0, tV.useState)(SV.kind), [cV, kV] = (0, tV.useState)(SV.categories), [LV, TV] = (0, tV.useState)(SV.severity), [wV, nV] = (0, tV.useState)(SV.text), [eV, sV] = (0, tV.useState)(SV.game), [YV, CV] = (0, tV.useState)([]), [lV, EV] = (0, tV.useState)(!1), [FV, KV] = (0, tV.useState)(null), WV = (0, tV.useRef)(!0), dV = (0, tV.useRef)(!1), aV = (0, tV.useRef)(SV);
      aV.current = {
        kind: jV,
        categories: cV,
        severity: LV,
        text: wV,
        game: eV
      }, (0, tV.useEffect)((() => () => {
        WV.current = !1, dV.current || function(VV, XV) {
          XV.confirmedSends !== lf && Of(VV, XV.opened) || Kf(VV, XV.owner)
        }(aV.current, IV)
      }), [IV]);
      const iV = "bug" === jV,
        zV = cV[jV],
        uV = wV.trim(),
        vV = uV.length >= fV.minTextLength,
        DV = null !== zV && vV && !lV,
        BV = "inGame" !== pV,
        QV = !(0, UV.isMobileApp)(),
        oV = Bf(fV),
        hV = async () => {
          if (null === zV || !DV) return;
          EV(!0), KV(null);
          const VV = eV.trim(),
            PV = {
              kind: jV,
              category: zV,
              ...iV ? {
                severity: LV
              } : {},
              text: uV,
              files: YV,
              ...BV && "" !== VV ? {
                game: VV
              } : {}
            },
            tV = aV.current;
          let pV;
          dV.current = !0, Kf(tV, IV.owner);
          try {
            pV = await nf(PV)
          } catch (gV) {
            console.warn("The feedback form's report threw", gV), pV = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === pV.ok) return lf++, Of(Uf, tV) && rf(), eP.i.showMessage({
            translationKey: Rf(pV, YV.length)
          }), void XV();
          if (!WV.current) {
            const VV = "disabled" === pV.reason ? "feedback:disabled" : function(VV) {
              const XV = Ef();
              return Of(Uf, VV) && (null === XV || null === Cf || XV === Cf)
            }(tV) ? "feedback:failedKept" : "feedback:failed";
            return void eP.i.showMessage({
              translationKey: VV
            })
          }
          const SV = function(VV, XV) {
            switch (VV.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return of(VV.refusal, XV);
              default:
                return "feedback:failed"
            }
          }(pV, fV);
          dV.current = !1, EV(!1), KV(SV)
        }, qV = iV ? Op.map((VV => ({
          value: VV,
          label: PV(df[VV])
        }))) : Fp.map((VV => ({
          value: VV,
          label: PV(af[VV])
        })));
      return (0, bV.jsxs)(ef.i, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            hV()
          },
          disabled: !DV,
          loading: lV
        },
        cancel: {
          text: "feedback:close",
          onClick: XV
        },
        padStartsOn: "content",
        children: [(0, bV.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: lV,
          children: (0, bV.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, bV.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, bV.jsx)(sf.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: PV("feedback:title"),
                options: Ep.map((VV => ({
                  value: VV,
                  label: PV(Wf[VV])
                }))),
                value: jV,
                onChange: ZV,
                padTabs: "1"
              })
            }), (0, bV.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, bV.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: PV("feedback:type")
              }), (0, bV.jsx)(VP.c, {
                options: qV,
                value: null !== zV && void 0 !== zV ? zV : "",
                placeholder: PV("feedback:chooseType"),
                disabled: lV,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: VV => {
                  kV(iV ? {
                    ...cV,
                    bug: VV.value
                  } : {
                    ...cV,
                    feedback: VV.value
                  })
                }
              }, jV)]
            }), iV && (0, bV.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, bV.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: PV("feedback:howBad")
              }), (0, bV.jsx)(sf.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: PV("feedback:howBad"),
                options: rp.map((VV => ({
                  value: VV,
                  label: PV(zf[VV])
                }))),
                value: LV,
                onChange: TV
              })]
            }), BV && (0, bV.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, bV.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: PV("general:game")
              }), (0, bV.jsx)(OV.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: SV.game,
                placeholderText: PV("feedback:gamePlaceholder"),
                ariaLabel: PV("feedback:gamePlaceholder"),
                onValueChange: sV
              })]
            }), (0, bV.jsx)(OV.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: fV.maxTextLength,
              defaultValue: SV.text,
              placeholderText: PV(uf[jV]),
              ariaLabel: PV(uf[jV]),
              onValueChange: nV
            }), (0, bV.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, bV.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!vV && PV("feedback:tooShort", oV), vV && null === zV && PV("feedback:chooseTypeToSend")]
              }), (0, bV.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${wV.length} / ${fV.maxTextLength}`
              })]
            }), QV && (0, bV.jsx)(Nf, {
              files: YV,
              onChange: CV,
              limits: fV,
              disabled: lV
            }), iV && (0, bV.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: PV("feedback:playerReportNote")
            })]
          })
        }), null !== FV && (0, bV.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: PV(FV, oV)
        })]
      })
    }

    function Af() {
      const [VV, XV] = (0, tV.useState)(Zf);
      return (0, tV.useEffect)((() => {
        const VV = () => {
          XV(Zf())
        };
        return VV(), PV = VV, Sf.add(PV), () => {
          Sf.delete(PV)
        };
        var PV
      }), []), VV
    }

    function yf() {
      ! function() {
        try {
          lp = Cp()
        } catch (VV) {
          lp = null, console.warn("The player report's viewport wasn't read", VV)
        }
      }(), YX.NotificationProvider.showCustomPopup({
        body: VV => (0, bV.jsx)(Mf, {
          close: VV
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const xf = (0, tV.lazy)((() => PV.e(323).then((() => PV(44152))).then((VV => ({
        default: VV.BloxdInformation
      }))))),
      Hf = (0, tV.lazy)(fp);

    function mf(VV) {
      return VV ? "general" : "account"
    }
    const VI = new Map,
      XI = (0, tV.memo)((function(VV) {
        let {
          show: XV,
          setBeforeResumeCallback: PV
        } = VV;
        (0, YV.b)();
        const {
          gameState: pV,
          openSettingsCategory: fV
        } = (0, rV.k)(["gameState", "openSettingsCategory"]), {
          userContext: IV
        } = (0, eV.d)(), {
          t: jV
        } = (0, gV.F)(), cV = (0, nV.c)(), kV = function() {
          if (Af()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: yf,
            padDestructive: !1
          }
        }(), LV = (0, sV.k)("minChunkAddDist"), TV = "inGame" === pV, [OV, FV] = (0, tV.useState)(mf(TV)), [KV, WV] = (0, tV.useState)(null), [aV, zV] = (0, tV.useState)([]), uV = (0, tV.useRef)(function() {
          const VV = new Date,
            XV = 6 * (VV.getMonth() + VV.getDate()) % BX.w.length;
          return [...BX.w, ...BX.w].slice(XV, XV + 6)
        }()), vV = (0, tV.useRef)(null), DV = (0, tV.useRef)(null), BV = (0, ZP.j)(Mt.h, (0, Mt.c)()), QV = Object.keys(pp).filter((VV => {
          switch (VV) {
            case "replayViewer":
              return TV;
            case "developerTools":
              return IV.playerHasRank("developer") || !1;
            case "texturePack":
              return UV.featureFlags.settings.canChangeTexturePack;
            case "sL":
              return UV.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return UV.featureFlags.useSocialFeatures || null !== IV.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== iV.siteUsed;
            case "controller":
              return UV.featureFlags.useControllerSupport && (BV || "controller" === OV);
            default:
              return !0
          }
        }));
        (0, ZP.f)("toggleFullCoordinateOverlay", (() => {
          const VV = RP("showCoordinates") && RP("showChunkCoordinates") && RP("showFPS");
          MP("showCoordinates", !VV), MP("showChunkCoordinates", !VV), MP("showFPS", !VV), cV()
        })), (0, ZP.f)("updatedChunkLoadDist", (() => {
          cV()
        })), (0, tV.useEffect)((() => {
          if (WV(null), null === rV.b.get("openSettingsCategory")) {
            const VV = (0, Sp.i)() ? VI.get(TV) : void 0;
            FV(VV && QV.includes(VV) ? VV : mf(TV))
          }
        }), [XV]), (0, tV.useEffect)((() => {
          if (XV && DV.current) return function(VV) {
            if (Zp) return () => {};
            let XV = null,
              PV = null;
            const tV = () => {
                var VV;
                null !== PV && (clearTimeout(PV), PV = null), null === (VV = XV) || void 0 === VV || VV.disconnect(), XV = null
              },
              pV = () => {
                const XV = Lp(VV);
                null !== XV && (Zp = !0, tV(), (0, WX.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: ep(window.location.hostname, np(XV))
                }))
              };
            return PV = setTimeout((() => {
              PV = null, pV(), Zp || (XV = new MutationObserver(pV), XV.observe(VV, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), tV
          }(DV.current)
        }), [XV]), (0, tV.useEffect)((() => {
          null !== fV && (FV(fV), VI.set(TV, fV), rV.b.set({
            openSettingsCategory: null
          }))
        }), [fV, TV]), (0, tV.useLayoutEffect)((() => {
          vV.current && (vV.current.scrollTop = 0)
        }), [OV, XV]), (0, tV.useEffect)((() => {
          "updateLog" === OV && (0, EV.b)().then(zV)
        }), [OV]), (0, tV.useEffect)((() => {
          if ((0, vP.K)(LV)) return;
          const [VV, XV] = (0, pt.g)(), [PV, tV] = (0, rP.e)(LV), pV = (0, tp.f)(LV[0], VV, PV), fV = (0, tp.f)(LV[1], XV, tV);
          CV.gameBridge.send("setChunkAddDistance", {
            horizontal: pV,
            vertical: fV
          })
        }), [LV]);
        const oV = (0, tV.useCallback)((async () => {
          KV && (await KV(), WV(null))
        }), [KV]);

        function hV() {
          rV.b.set({
            openEverythingMenuName: null
          })
        }
        return (0, tV.useEffect)((() => {
          PV((() => oV))
        }), [oV, PV]), (0, bV.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: XV ? {} : {
            display: "none"
          },
          children: [(0, bV.jsx)(wV, {
            columnRef: DV,
            shown: XV,
            items: QV.map((VV => {
              const XV = pp[VV].icon;
              return {
                id: VV,
                faIcon: "string" === typeof XV ? XV : void 0,
                iconElement: "string" === typeof XV ? void 0 : (0, bV.jsx)(XV, {}),
                title: jV(pp[VV].displayName),
                redDot: !1
              }
            })),
            link: kV,
            selectedItemId: OV,
            onClick: VV => {
              !async function(VV) {
                await oV(), FV(VV), VI.set(TV, VV)
              }(VV)
            }
          }), (0, bV.jsxs)("div", {
            ref: vV,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === OV && (0, bV.jsx)(xX, {
              showing: XV,
              inGame: TV
            }), "general" === OV && (0, bV.jsx)(SP, {
              inGame: TV
            }), "audio" === OV && (0, bV.jsx)(gP, {}), "notifications" === OV && (0, bV.jsx)(KP, {}), "graphics" === OV && (0, bV.jsx)(tt, {
              minChunkAddDist: null !== LV && void 0 !== LV ? LV : [2, 2],
              getValue: RP,
              onChange: MP,
              setApplySettingsCallback: WV
            }), "controls" === OV && (0, bV.jsx)(ft.e, {}), "crosshair" === OV && (0, bV.jsx)(Nt, {
              showing: XV
            }), "controller" === OV && UV.featureFlags.useControllerSupport && (0, bV.jsx)(Rt.d, {}), UV.featureFlags.settings.canChangeTexturePack && "texturePack" === OV && (0, bV.jsx)(At.b, {
              setApplySettingsCallback: WV
            }), UV.featureFlags.settings.canUseShaderPacks && "sL" === OV && (0, bV.jsx)(tV.Suspense, {
              fallback: null,
              children: (0, bV.jsx)(Hf, {
                setApplySettingsCallback: WV
              })
            }), "updateLog" === OV && (0, bV.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, bV.jsx)("div", {
                className: "UpdateLogsContainer",
                children: aV.map(((VV, XV) => (0, bV.jsx)(lV.c, {
                  updateLog: VV,
                  index: XV,
                  close: hV
                }, XV)))
              })
            }), "information" === OV && (0, bV.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, bV.jsx)(tV.Suspense, {
                fallback: null,
                children: (0, bV.jsx)(xf, {})
              })
            }), "alternativeDomains" === OV && (0, bV.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, bV.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: jV("settingsMenu:unblockedDomainsDescription")
              }), (0, bV.jsx)("div", {
                className: "AlternativeDomainsList",
                children: uV.current.map((VV => (0, bV.jsxs)(ZV.d, {
                  onClick: () => {
                    window.open(`https://${VV}`)
                  },
                  children: [(0, bV.jsx)(SV.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", VV]
                }, VV)))
              })]
            }), "replayViewer" === OV && (0, bV.jsx)(Pp, {}), "developerTools" === OV && (0, bV.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, bV.jsx)(dV, {
                setApplySettingsCallback: WV
              })
            }), null !== KV && (0, bV.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, bV.jsx)(ZV.d, {
                className: "SettingsMenuRightFooterButton",
                onClick: oV,
                children: jV("general:apply")
              })
            })]
          })]
        })
      }));
    var PI = PV(4062),
      tI = PV(1866),
      pI = PV(3407),
      fI = PV(5598);
    const II = (0, tV.lazy)((() => Promise.resolve().then((() => PV(6012))).then((VV => (VV.needGameClientAfterPaint(), (0, PI.c)((VV => VV.loadCharacterCustomisationUI()), (VV => VV.CharacterCustomisationUI))))))),
      SI = "openCustomisationTab";

    function gI(VV) {
      var XV, PV, pV;
      let {
        show: fV
      } = VV;
      const {
        userContext: IV
      } = (0, eV.d)(), SV = (0, mV.usePurchasesAllowed)(), gV = (0, tV.useRef)(null);
      var jV, ZV;
      IV !== zV.NULL_USER_CONTEXT && (null === (XV = gV.current) || void 0 === XV ? void 0 : XV.whamm) !== IV.whamm && (gV.current = {
        whamm: IV.whamm,
        mountKey: (null !== (jV = null === (ZV = gV.current) || void 0 === ZV ? void 0 : ZV.mountKey) && void 0 !== jV ? jV : -1) + 1
      });
      const [cV, kV] = (0, tV.useState)("characters");
      if ((0, ZP.f)(SI, kV), !fV) return null;
      const LV = null !== (0, tI.j)(Date.now()),
        TV = IV.getOwnedCosmeticPacks(),
        nV = BX.Mb.filter((VV => "pet" === VV || "aura" === VV || "hands" === VV ? LV || (0, pI.p)(VV).some((XV => XV !== `${VV}_none` && (0, pI.G)(VV, XV, TV))) : "cape" !== VV && "nameColour" !== VV || (0, RV.d)(IV.getPlayerRanks()) || SV)).map((VV => ({
          id: VV,
          faIcon: BX.E[VV],
          title: BX.F[VV],
          redDot: !1
        })));
      return (0, bV.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, bV.jsx)(wV, {
          items: nV,
          selectedItemId: cV,
          onClick: VV => {
            kV(VV)
          }
        }), (0, bV.jsx)("div", {
          className: "MenuBody",
          children: (0, bV.jsx)(tV.Suspense, {
            fallback: (0, bV.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, bV.jsx)(FV.d, {})
            }),
            children: (0, bV.jsx)(II, {
              selectedTab: cV,
              noWebGlFallback: ZI
            }, null !== (PV = null === (pV = gV.current) || void 0 === pV ? void 0 : pV.mountKey) && void 0 !== PV ? PV : 0)
          })
        })]
      })
    }

    function jI() {
      const {
        t: VV
      } = (0, gV.F)();
      return (0, bV.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: VV((0, fI.f)((0, fI.d)()))
      })
    }
    const ZI = (0, bV.jsx)(jI, {});
    var cI = PV(1750),
      bI = PV(1759),
      kI = PV(36429),
      LI = PV(5843),
      TI = PV(5226),
      wI = PV(5314),
      nI = PV(10516),
      eI = PV(36431),
      sI = PV(36445),
      YI = PV(2288),
      UI = PV(6345);

    function CI(VV) {
      let {
        item: XV,
        size: PV
      } = VV;
      const {
        image: tV,
        schematicId: pV,
        imageColour: fV
      } = XV;
      if (pV) return (0, bV.jsx)("div", {
        className: "ShopSchematic",
        style: PV && {
          width: `${PV.width}rem`,
          height: `${PV.height}rem`
        },
        children: (0, bV.jsx)(UI.d, {
          game: {
            schematicId: pV
          }
        })
      });
      var IV, gV, jV;
      if ((0, YI.i)(tV)) return PV ? (0, bV.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${PV.width}rem`,
          height: "0",
          minHeight: `${PV.height}rem`
        },
        children: (0, bV.jsx)(YI.e, {
          itemName: tV,
          amount: null !== (IV = XV.amount) && void 0 !== IV ? IV : 0,
          amountFontSize: PV.height / 4 + "rem",
          enchantmentTier: null === (gV = XV.enchant) || void 0 === gV ? void 0 : gV.tier
        })
      }) : (0, bV.jsx)(YI.e, {
        itemName: tV,
        amount: 0,
        enchantmentTier: null === (jV = XV.enchant) || void 0 === jV ? void 0 : jV.tier
      });
      const ZV = tV.slice(-4);
      return ".jpg" === ZV || ".png" === ZV ? (0, bV.jsx)(lI, {
        image: tV,
        width: null === PV || void 0 === PV ? void 0 : PV.width
      }) : (0, bV.jsx)(SV.e, {
        name: tV,
        className: "SelectedItemImage",
        style: {
          color: fV
        }
      })
    }

    function lI(VV) {
      let {
        image: XV,
        width: PV
      } = VV;
      const {
        gameNameWithVariation: tV
      } = (0, PP.h)("connectedGame"), pV = XV.endsWith(".jpg");
      return (0, bV.jsx)("img", {
        className: IV()({
          ShopPixelImage: !pV
        }),
        style: void 0 === PV ? void 0 : {
          width: `${pV?1.6*PV:PV}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,NV.bc)(tV)}/${XV}`,
        alt: XV,
        draggable: !1
      })
    }
    var EI = PV(2271),
      OI = PV(2448);

    function FI(VV) {
      return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
        ...VV,
        style: {
          ...VV.style,
          colour: void 0,
          color: void 0
        }
      } : VV)) : VV
    }

    function KI(VV) {
      var XV, PV;
      let {
        title: tV,
        buttonText: pV,
        onClick: fV
      } = VV;
      return (0, bV.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        onClick: fV,
        children: [(0, bV.jsx)(OI.c, {
          className: "ShopHyperOfferLogo"
        }), (0, bV.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, bV.jsx)(EI.b, {
            text: null !== (XV = FI(tV)) && void 0 !== XV ? XV : ""
          })
        }), (0, bV.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, bV.jsx)(EI.b, {
            text: null !== (PV = FI(pV)) && void 0 !== PV ? PV : ""
          })
        })]
      })
    }
    var rI = PV(1422),
      WI = PV(1975),
      dI = PV(10597),
      aI = PV(3738),
      iI = PV(3743),
      zI = PV(36448);
    const uI = [{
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

    function vI(VV) {
      for (const {
          threshold: XV,
          suffix: PV
        }
        of uI)
        if (VV >= XV) {
          const tV = VV / XV;
          return tV >= 100 ? `${Math.floor(tV)}${PV}` : tV >= 10 ? `${tV.toFixed(1).replace(/\.0$/,"")}${PV}` : `${tV.toFixed(2).replace(/\.?0+$/,"")}${PV}`
        } return String(VV)
    }
    const DI = {
        normal: "0.8em",
        big: "1em"
      },
      BI = (0, tV.memo)((function(VV) {
        let {
          item: XV,
          amount: PV = 0,
          size: tV = "normal",
          tier: pV = null
        } = VV;
        return (0, bV.jsx)("div", {
          className: IV()("SmpSlot", `SmpSlot-${tV}`),
          children: XV && (0, bV.jsx)(YI.e, {
            itemName: XV,
            amount: PV > 1 ? PV : 0,
            amountFontSize: DI[tV],
            enchantmentTier: pV
          })
        })
      }));

    function QI(VV) {
      let {
        amount: XV,
        exact: PV = !1,
        className: tV
      } = VV;
      return (0, bV.jsxs)("span", {
        className: IV()("SmpGold", tV),
        children: [(0, bV.jsx)("span", {
          className: "SmpCoin",
          children: (0, bV.jsx)(YI.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), PV ? XV.toLocaleString("en-US") : vI(XV)]
      })
    }

    function oI(VV) {
      let {
        count: XV = 5,
        grid: PV = !1
      } = VV;
      return (0, bV.jsx)("div", {
        className: PV ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: XV
        }, ((VV, XV) => (0, bV.jsxs)("div", {
          className: IV()(PV ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, bV.jsx)("div", {
            className: IV()("SmpSlot", PV ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, bV.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, bV.jsx)("b", {}), (0, bV.jsx)("small", {})]
          }), (0, bV.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, XV)))
      })
    }

    function hI(VV) {
      let {
        title: XV,
        children: PV
      } = VV;
      return (0, bV.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, bV.jsx)("b", {
          children: XV
        }), PV && (0, bV.jsx)("small", {
          children: PV
        })]
      })
    }

    function qI(VV) {
      let {
        entry: XV
      } = VV;
      return (0, bV.jsx)(hI, {
        title: (0, bV.jsx)(EI.b, {
          text: XV.item.customTitle
        }),
        children: (0, bV.jsx)(EI.b, {
          text: XV.item.description
        })
      })
    }

    function GI(VV) {
      return (0, bV.jsx)(sf.d, {
        ...VV,
        className: IV()("SmpChoice", VV.className),
        reselectable: !0
      })
    }

    function JI() {
      return (0, bV.jsx)("span", {
        className: "SmpLoader",
        children: (0, bV.jsx)(FV.d, {})
      })
    }

    function NI(VV) {
      let {
        value: XV,
        onChange: PV,
        min: pV = 1,
        max: fV,
        step: IV = 1,
        label: SV
      } = VV;
      const gV = (0, tV.useRef)(null),
        jV = (0, tV.useRef)(XV);
      jV.current = XV;
      const [ZV, cV] = (0, tV.useState)(null), kV = VV => Math.max(pV, Math.min(fV, Math.floor(VV))), LV = VV => {
        const XV = jV.current,
          tV = "function" === typeof IV ? IV(XV, VV) : IV,
          pV = kV(XV + tV * VV);
        jV.current = pV, PV(pV)
      };
      (0, tV.useEffect)((() => {
        if (null === ZV) return;
        let VV;
        const XV = () => {
            cV(null)
          },
          PV = setTimeout((() => {
            VV = setInterval((() => {
              LV(ZV);
              const VV = jV.current;
              (ZV > 0 ? VV >= fV : VV <= pV) && XV()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", XV), window.addEventListener("pointercancel", XV), window.addEventListener("blur", XV), () => {
          clearTimeout(PV), clearInterval(VV), window.removeEventListener("pointerup", XV), window.removeEventListener("pointercancel", XV), window.removeEventListener("blur", XV)
        }
      }), [ZV]), (0, tV.useEffect)((() => {
        const VV = gV.current;
        VV && document.activeElement !== VV && VV.value !== String(XV) && (VV.value = String(XV))
      }), [XV]), (0, tV.useEffect)((() => {
        const VV = gV.current;
        if (!VV) return;
        const XV = () => {
          VV.value = String(jV.current)
        };
        return VV.addEventListener("blur", XV), () => {
          VV.removeEventListener("blur", XV)
        }
      }), []);
      const TV = VV => (0, bV.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${VV>0?"More":"Less"} ${SV}`,
        disabled: VV > 0 ? XV >= fV : XV <= pV,
        onPointerDown: XV => {
          0 === XV.button && (LV(VV), cV(VV))
        },
        onKeyDown: XV => {
          "Enter" !== XV.key && " " !== XV.key || LV(VV)
        },
        onContextMenu: VV => {
          VV.preventDefault()
        },
        children: VV > 0 ? "+" : "\u2212"
      });
      return (0, bV.jsxs)("div", {
        className: "SmpStepper",
        children: [TV(-1), (0, bV.jsx)(OV.c, {
          className: "SmpStepperInput",
          domRef: gV,
          defaultValue: String(XV),
          ariaLabel: SV,
          type: "text",
          blurOnEnter: !0,
          onValueChange: VV => {
            const XV = VV.replace(/[^\d]/g, "");
            gV.current && XV !== VV && (gV.current.value = XV), "" !== XV && PV(kV(Number(XV)))
          }
        }), TV(1)]
      })
    }

    function RI(VV) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, VV))) - 1))
    }
    var MI = PV(36454),
      AI = PV(1400);
    const yI = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    AI.C, NV.Zc.length;
    new Map;
    var xI = PV(5095);

    function HI(VV, XV) {
      var PV;
      return XV && (null === (PV = VV[XV]) || void 0 === PV ? void 0 : PV.smp) || null
    }

    function mI(VV, XV) {
      const PV = [];
      for (const pV of (0, zI.q)(VV)) {
        var tV;
        const fV = VV[pV];
        (null === (tV = fV.smp) || void 0 === tV ? void 0 : tV.kind) === XV && PV.push({
          key: pV,
          item: fV,
          meta: fV.smp
        })
      }
      return PV
    }

    function VS(VV, XV) {
      var PV;
      return null !== (PV = mI(VV, XV)[0]) && void 0 !== PV ? PV : null
    }
    const XS = "50% 0% 50% 0%",
      PS = [{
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

    function tS(VV) {
      const XV = VV - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: PV,
          suffix: tV
        }
        of PS)
        if (XV >= PV) return `${Math.floor(XV/PV)}${tV}`;
      return "<1s"
    }

    function pS(VV) {
      const XV = VV.map(nI.e),
        PV = [];
      return XV.forEach(((VV, tV) => {
        const pV = function(VV) {
            const XV = VV.match(/\d+/);
            return XV ? Number(XV[0]) : 0
          }(VV),
          fV = tV === XV.length - 1;
        (fV || 1 === pV || 10 === pV || 100 === pV) && PV.push({
          label: VV,
          quantity: pV,
          isAll: fV
        })
      })), PV
    }
    let fS = null;

    function IS(VV, XV) {
      const PV = XV.trim().toLowerCase();
      if (!PV) return [];
      const tV = VV => {
          if (VV === PV) return 0;
          if (VV.startsWith(PV)) return 1;
          const XV = VV.indexOf(PV);
          return -1 === XV ? -1 : 2 + XV
        },
        pV = [];
      for (const SV of VV) {
        const VV = [tV(SV.lowerLabel), tV(SV.lowerName)].filter((VV => -1 !== VV));
        VV.length && pV.push({
          item: SV,
          rank: Math.min(...VV)
        })
      }
      if (pV.length > 0) return pV.sort(((VV, XV) => VV.rank - XV.rank)).map((VV => VV.item));
      const fV = [...PV],
        IV = VV => {
          let XV = 0;
          for (const PV of fV) {
            if (XV = VV.indexOf(PV, XV), -1 === XV) return !1;
            XV++
          }
          return !0
        };
      return VV.filter((VV => IV(VV.lowerLabel) || IV(VV.lowerName)))
    }

    function SS(VV, XV) {
      var PV;
      return null !== (PV = null === VV || void 0 === VV ? void 0 : VV[XV]) && void 0 !== PV ? PV : XV
    }

    function gS(VV, XV) {
      const PV = VV.userInput;
      return void 0 !== XV && "dropdown" === (null === PV || void 0 === PV ? void 0 : PV.type) && PV.dropdownOptions.map(nI.e).includes(XV) ? XV : function(VV) {
        const XV = VV.userInput;
        if ("dropdown" !== (null === XV || void 0 === XV ? void 0 : XV.type) || 0 === XV.dropdownOptions.length) return null;
        const PV = XV.dropdownOptions.map(nI.e);
        return XV.initialValue && PV.includes(XV.initialValue) ? XV.initialValue : PV[PV.length - 1]
      }(VV)
    }

    function jS(VV) {
      return void 0 === VV ? "" : JSON.stringify(VV)
    }
    const ZS = (0, tV.createContext)(null);

    function cS() {
      return (0, tV.useContext)(ZS)
    }
    var bS = PV(4137);
    const kS = (0, tV.memo)((function(VV) {
        let {
          name: XV,
          label: PV,
          onPick: tV
        } = VV;
        return (0, bV.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: PV,
          onClick: () => {
            tV(XV)
          },
          children: [(0, bV.jsx)(BI, {
            item: XV,
            size: "big"
          }), (0, bV.jsx)("span", {
            children: PV
          })]
        })
      })),
      LS = (0, tV.memo)((function(VV) {
        let {
          items: XV,
          query: PV,
          onPick: pV
        } = VV;
        const {
          t: fV
        } = (0, gV.F)(), [IV, SV] = (0, tV.useState)(new Set), jV = (0, tV.useMemo)((() => function(VV) {
          const XV = new Map;
          for (const PV of VV) {
            let VV = XV.get(PV.category);
            VV || (VV = [], XV.set(PV.category, VV)), VV.push(PV)
          }
          return [...yI, "other"].filter((VV => XV.has(VV))).map((VV => ({
            category: VV,
            items: XV.get(VV)
          })))
        }(XV)), [XV]), ZV = (0, tV.useMemo)((() => IS(XV, PV).slice(0, 60)), [XV, PV]);
        return PV.trim() ? 0 === ZV.length ? (0, bV.jsx)(hI, {
          title: fV("smpShop:noItemsFound", {
            query: PV.trim()
          }),
          children: fV("smpShop:tryShorterName")
        }) : (0, bV.jsx)(bS.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: XS,
          observerUpdateDeps: [PV],
          children: ZV.map((VV => (0, bV.jsx)(kS, {
            name: VV.name,
            label: VV.label,
            onPick: pV
          }, VV.name)))
        }) : (0, bV.jsx)(bV.Fragment, {
          children: jV.map((VV => {
            let {
              category: XV,
              items: PV
            } = VV;
            const tV = IV.has(XV) || PV.length <= 48,
              gV = tV ? PV : PV.slice(0, 48);
            return (0, bV.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, bV.jsxs)("h4", {
                children: [fV("other" === XV ? "smpShop:otherItems" : `creativeInventory:${XV}`), !tV && (0, bV.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    SV(new Set([...IV, XV]))
                  },
                  children: fV("smpShop:showAll", {
                    count: PV.length
                  })
                })]
              }), (0, bV.jsx)(bS.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: XS,
                observerUpdateDeps: [tV],
                children: gV.map((VV => (0, bV.jsx)(kS, {
                  name: VV.name,
                  label: VV.label,
                  onPick: pV
                }, VV.name)))
              })]
            }, XV)
          }))
        })
      }));

    function TS(VV, XV) {
      const {
        searched: PV,
        shown: pV,
        searchFor: fV,
        loading: IV
      } = function(VV, XV) {
        var PV;
        const pV = cS(),
          [fV, IV] = (0, tV.useState)(void 0),
          SV = (0, tV.useRef)(void 0),
          gV = (0, tV.useRef)(0),
          jV = (0, tV.useRef)(void 0),
          ZV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.meta.item) && void 0 !== PV ? PV : null,
          cV = !!VV && pV.isPending(VV.key);
        (0, tV.useEffect)((() => {
          if (!VV || cV || !XV || void 0 === fV || fV === ZV) return;
          const PV = fV === SV.current && pV.gaveUpAt(VV.key) > gV.current && jV.current !== fV;
          (fV !== SV.current || PV) && pV.act(VV.key, null !== fV && void 0 !== fV ? fV : "*", PV) && (PV && (jV.current = fV), SV.current = fV, gV.current = Date.now())
        }), [VV, cV, XV, fV, ZV, pV]);
        const bV = (0, tV.useCallback)((VV => {
            SV.current = void 0, jV.current = void 0, IV(VV)
          }), []),
          kV = void 0 !== fV && fV !== ZV && (cV || SV.current !== fV);
        return {
          searched: ZV,
          shown: kV ? fV : ZV,
          searchFor: bV,
          loading: kV || cV || null !== ZV && !XV
        }
      }(VV, XV), SV = (0, tV.useMemo)((() => function() {
        var VV;
        let XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pV = `${(0,xI.i)()}\x1f${XV.join("\x1e")}\x1f${PV.join("\x1e")}\x1f${JSON.stringify(tV)}`;
        if ((null === (VV = fS) || void 0 === VV ? void 0 : VV.key) === pV) return fS.items;
        const fV = new Set(PV),
          IV = new Set,
          SV = [],
          gV = (VV, XV) => {
            var PV;
            if (!VV || IV.has(VV) || fV.has(VV)) return;
            IV.add(VV);
            const pV = null !== (PV = tV[VV]) && void 0 !== PV ? PV : VV;
            SV.push({
              name: VV,
              label: pV,
              lowerLabel: pV.toLowerCase(),
              lowerName: VV.toLowerCase(),
              category: XV
            })
          };
        for (const ZV of (0, MI.creativeItemIds)()) {
          var jV;
          (0, MI.itemIsDisabled)(ZV, !0, !0, !1) || (0, MI.showOnlyInCreativeSearch)(ZV) || gV((0, xI.e)(ZV), null !== (jV = (0, MI.creativeCategoryOf)(ZV)) && void 0 !== jV ? jV : "other")
        }
        for (const ZV of XV) gV(ZV, "other");
        return fS = {
          key: pV,
          items: SV
        }, SV
      }(null === VV || void 0 === VV ? void 0 : VV.meta.extra, null === VV || void 0 === VV ? void 0 : VV.meta.excluded, null === VV || void 0 === VV ? void 0 : VV.meta.names)), [null === VV || void 0 === VV ? void 0 : VV.meta.extra, null === VV || void 0 === VV ? void 0 : VV.meta.excluded, null === VV || void 0 === VV ? void 0 : VV.meta.names]), [gV, jV] = (0, tV.useState)(""), [ZV, cV] = (0, tV.useState)(0), [bV, kV] = (0, tV.useState)("recent"), LV = (0, tV.useCallback)((VV => {
        jV(""), cV((VV => VV + 1)), fV(VV)
      }), [fV]), TV = "browse" === bV || "" !== gV.trim();
      return {
        searched: PV,
        shown: pV,
        searchFor: fV,
        loading: IV,
        catalogue: SV,
        names: null === VV || void 0 === VV ? void 0 : VV.meta.names,
        query: gV,
        setQuery: jV,
        searchBoxKey: ZV,
        pickItem: LV,
        setView: kV,
        browsing: TV
      }
    }

    function wS(VV) {
      let {
        browser: XV,
        children: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)(), pV = cS();
      return (0, bV.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, bV.jsx)("div", {
          className: "SmpSearch",
          children: (0, bV.jsx)(OV.c, {
            className: "SmpSearchInput",
            placeholderText: tV("smpShop:searchPlaceholder"),
            defaultValue: XV.query,
            onValueChange: VV => {
              XV.setQuery(VV), XV.searched && VV.trim() && XV.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const VV = IS(XV.catalogue, XV.query)[0];
              VV ? XV.pickItem(VV.name) : XV.query.trim() && pV.notify(tV("smpShop:noItemsFound", {
                query: XV.query.trim()
              }))
            }
          }, XV.searchBoxKey)
        }), PV]
      })
    }

    function nS(VV) {
      let {
        browser: XV,
        recentLabel: PV,
        children: tV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)();
      return (0, bV.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, bV.jsx)(GI, {
          options: [{
            value: "recent",
            label: PV
          }, {
            value: "browse",
            label: pV("smpShop:browseItems")
          }],
          value: XV.browsing ? "browse" : "recent",
          onChange: XV.setView,
          ariaLabel: pV("smpShop:show")
        }), !XV.browsing && tV]
      })
    }

    function eS(VV) {
      let {
        item: XV,
        names: PV,
        summary: tV,
        onBack: pV,
        children: fV
      } = VV;
      const {
        t: IV
      } = (0, gV.F)();
      return (0, bV.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, bV.jsx)(ZV.c, {
          className: "SmpBackButton",
          onClick: pV,
          children: IV("general:back")
        }), (0, bV.jsx)(BI, {
          item: XV,
          size: "big"
        }), (0, bV.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, bV.jsx)("b", {
            children: SS(PV, XV)
          }), tV && (0, bV.jsx)("small", {
            children: tV
          })]
        }), fV]
      })
    }

    function sS(VV) {
      let {
        browser: XV,
        className: PV,
        action: tV,
        above: pV,
        list: fV,
        summary: SV,
        recentLabel: gV,
        listControls: jV,
        onBack: ZV
      } = VV;
      return (0, bV.jsxs)("div", {
        className: IV()("SmpScreen", PV),
        children: [(0, bV.jsx)(wS, {
          browser: XV,
          children: tV
        }), XV.shown && (0, bV.jsx)(eS, {
          item: XV.shown,
          names: XV.names,
          summary: !XV.loading && SV,
          onBack: () => {
            null === ZV || void 0 === ZV || ZV(), XV.searchFor(null)
          },
          children: jV
        }), pV, XV.shown ? fV : (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)(nS, {
            browser: XV,
            recentLabel: gV,
            children: jV
          }), XV.browsing ? (0, bV.jsx)(LS, {
            items: XV.catalogue,
            query: XV.query,
            onPick: XV.pickItem
          }) : fV]
        })]
      })
    }

    function YS(VV, XV) {
      const PV = VV.map((VV => {
        let {
          meta: XV
        } = VV;
        return XV.pricePerItem
      }));
      return "min" === XV ? Math.min(...PV) : Math.max(...PV)
    }
    var US = PV(8062);
    const CS = (0, tV.memo)((function(VV) {
      var XV;
      const {
        t: PV
      } = (0, gV.F)(), tV = null === VV.seller, pV = VV.quantity * VV.pricePerItem;
      return (0, bV.jsxs)("div", {
        className: VV.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, bV.jsx)(BI, {
          item: VV.item,
          amount: VV.quantity,
          size: VV.grid ? "big" : "normal",
          tier: VV.tier
        }), (0, bV.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, bV.jsx)("b", {
            children: (0, bV.jsx)(EI.b, {
              text: null !== (XV = VV.title) && void 0 !== XV ? XV : `${VV.quantity}x ${VV.item}`
            })
          }), (0, bV.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, bV.jsx)("span", {
              children: tV ? PV("smpShop:you") : (0, bV.jsx)(EI.b, {
                text: [{
                  entityName: VV.seller
                }]
              })
            }), (0, bV.jsx)("span", {
              children: PV("smpShop:timeLeft", {
                time: tS(VV.expiresAt)
              })
            })]
          })]
        }), (0, bV.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, bV.jsx)(QI, {
            amount: VV.pricePerItem
          }), (0, bV.jsx)("small", {
            children: PV("smpShop:each")
          })]
        }), (0, bV.jsx)(ZV.d, {
          className: "SmpBuyButton",
          disabled: tV || !VV.canAfford && !VV.busy,
          loading: VV.busy,
          onClick: () => {
            VV.onBuy(VV.itemKey)
          },
          children: tV ? PV("smpShop:yours") : (0, bV.jsx)(QI, {
            amount: pV
          })
        })]
      })
    }));

    function lS(VV) {
      let {
        view: XV,
        onChange: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return (0, bV.jsx)(sf.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: tV("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, bV.jsx)(SV.e, {
            name: "list"
          }),
          ariaLabel: tV("smpShop:listView")
        }, {
          value: "grid",
          label: (0, bV.jsx)(SV.e, {
            name: "grid-2"
          }),
          ariaLabel: tV("smpShop:gridView")
        }],
        value: XV,
        onChange: PV
      })
    }

    function ES(VV) {
      let {
        entries: XV,
        view: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)(), pV = cS(), fV = "grid" === PV;
      return (0, bV.jsxs)(bV.Fragment, {
        children: [!fV && (0, bV.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, bV.jsx)("span", {}), (0, bV.jsx)("span", {
            children: tV("smpShop:columnItem")
          }), (0, bV.jsx)("span", {
            children: tV("smpShop:columnPriceEach")
          }), (0, bV.jsx)("span", {
            children: tV("smpShop:columnTotal")
          })]
        }), (0, bV.jsx)(bS.e, {
          lazyLoadedClassName: fV ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: XS,
          observerUpdateDeps: [XV.length],
          children: XV.map((VV => {
            var XV, PV;
            let {
              key: tV,
              item: IV,
              meta: SV
            } = VV;
            const gV = SV.quantity * SV.pricePerItem;
            return (0, bV.jsx)(CS, {
              itemKey: tV,
              item: SV.item,
              title: IV.customTitle,
              quantity: SV.quantity,
              pricePerItem: SV.pricePerItem,
              seller: SV.seller,
              expiresAt: SV.expiresAt,
              tier: null !== (XV = null === (PV = IV.enchant) || void 0 === PV ? void 0 : PV.tier) && void 0 !== XV ? XV : null,
              busy: pV.isPending(tV) || null !== SV.seller && !1 === IV.canBuy,
              canAfford: pV.canAfford(IV, gV),
              grid: fV,
              onBuy: pV.act
            }, tV)
          }))
        }, PV)]
      })
    }
    const OS = [1, 10, 100],
      FS = [1, 10, 100, 999];

    function KS(VV) {
      var XV, PV, pV, fV, jV, cV, kV, LV, TV, wV;
      const {
        t: nV
      } = (0, gV.F)(), eV = cS(), {
        creator: sV,
        mode: YV
      } = VV, [UV, CV] = (0, tV.useState)(null !== (XV = null === sV || void 0 === sV ? void 0 : sV.meta.item) && void 0 !== XV ? XV : null), [lV, EV] = (0, tV.useState)(1), [FV, KV] = (0, tV.useState)(0), [rV, WV] = (0, tV.useState)(""), [dV, aV] = (0, tV.useState)(0), iV = (0, tV.useRef)(UV), zV = (0, tV.useRef)(!1), [uV, vV] = (0, tV.useState)(!1), DV = null !== (PV = null === sV || void 0 === sV ? void 0 : sV.meta.item) && void 0 !== PV ? PV : null, BV = null !== (pV = null === sV || void 0 === sV ? void 0 : sV.meta.owned) && void 0 !== pV ? pV : 0;
      (0, tV.useEffect)((() => {
        VV.searching || null === DV || DV === iV.current || (iV.current = DV, zV.current = !1, CV(DV), KV(0), EV("list" === YV ? Math.max(1, BV) : 1))
      }), [DV, VV.searching]);
      const QV = !!sV && !!UV && sV.meta.item === UV,
        oV = QV ? sV.meta.owned : null !== (fV = null === (jV = VV.inventory) || void 0 === jV || null === (cV = jV.find((VV => VV.item === UV))) || void 0 === cV ? void 0 : cV.quantity) && void 0 !== fV ? fV : 0,
        hV = "list" === YV ? Math.max(1, oV) : 45954,
        qV = null !== (kV = VV.prices[0]) && void 0 !== kV ? kV : null,
        GV = VV.prices.length ? Math.round(VV.prices.reduce(((VV, XV) => VV + XV), 0) / VV.prices.length) : null,
        JV = null === (LV = VV.inventory) || void 0 === LV || null === (TV = LV.find((VV => VV.item === UV))) || void 0 === TV ? void 0 : TV.sellPrice;
      (0, tV.useEffect)((() => {
        var VV;
        QV && (EV((VV => "list" === YV ? Math.min(Math.max(1, VV), Math.max(1, oV)) : VV)), zV.current || KV(null !== (VV = null !== qV && void 0 !== qV ? qV : GV) && void 0 !== VV ? VV : Math.max(1, null !== JV && void 0 !== JV ? JV : 1)))
      }), [QV, oV, UV, qV, GV]);
      const NV = VV => {
          zV.current = !0, KV(VV)
        },
        RV = XV => {
          var PV, tV, pV;
          iV.current = XV, zV.current = !1, vV(!1), WV(""), aV((VV => VV + 1)), CV(XV), KV(0), EV("list" === YV && null !== (PV = null === (tV = VV.inventory) || void 0 === tV || null === (pV = tV.find((VV => VV.item === XV))) || void 0 === pV ? void 0 : pV.quantity) && void 0 !== PV ? PV : 1), (null === sV || void 0 === sV ? void 0 : sV.meta.item) !== XV && VV.onPickItem(XV)
        },
        MV = lV * FV,
        AV = "list" === YV && null !== sV && void 0 !== sV && sV.meta.fee ? function(VV, XV) {
          const PV = Math.max(0, XV - VV.taxFreeAllowance);
          return Math.ceil(Math.round(PV * VV.rate * 1e6) / 1e6)
        }(sV.meta.fee, MV) : 0,
        yV = !!sV && eV.isPending(sV.key),
        xV = QV && !VV.searching && lV >= 1 && FV >= 1 && ("order" === YV || oV >= lV) && !yV,
        HV = !!UV && !QV && !VV.searching && lV >= 1 && FV >= 1,
        mV = () => {
          xV ? eV.act(sV.key, `${lV}|${FV}`) : HV && (VV.onPickItem(UV), vV(!0))
        };
      (0, tV.useEffect)((() => {
        uV && QV && !VV.searching && (vV(!1), mV())
      }), [uV, QV, VV.searching]);
      const VX = !!UV && !QV && (VV.searching || uV),
        XX = UV ? SS(VV.names, UV) : "",
        PX = (0, tV.useMemo)((() => IS(VV.catalogue, rV).slice(0, 8)), [VV.catalogue, rV]),
        tX = ("list" === YV ? OS.filter((VV => VV < oV)) : FS).map((VV => ({
          value: VV,
          label: String(VV)
        })));
      "list" === YV && oV > 0 && tX.push({
        value: oV,
        label: nV("smpShop:all", {
          count: oV
        })
      });
      const pX = [];
      return null !== qV && (qV > 1 && pX.push({
        value: qV - 1,
        label: nV("smpShop:undercut", {
          price: vI(qV - 1)
        })
      }), pX.push({
        value: qV,
        label: nV("smpShop:lowest", {
          price: vI(qV)
        })
      })), null !== GV && GV !== qV && pX.push({
        value: GV,
        label: nV("smpShop:average", {
          price: vI(GV)
        })
      }), (0, bV.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, bV.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, bV.jsx)("b", {
            children: nV("list" === YV ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, bV.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": nV("smpShop:close"),
            onClick: VV.onClose,
            children: (0, bV.jsx)(SV.e, {
              name: "xmark"
            })
          })]
        }), "list" === YV && (0, bV.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (wV = VV.inventory) && void 0 !== wV && wV.length ? VV.inventory.map((VV => {
            let {
              item: XV,
              quantity: PV
            } = VV;
            return (0, bV.jsx)("button", {
              type: "button",
              title: XV,
              className: IV()("SmpPickerSlot", {
                SmpPickerSlotOn: XV === UV
              }),
              onClick: () => {
                RV(XV)
              },
              children: (0, bV.jsx)(BI, {
                item: XV,
                amount: PV
              })
            }, XV)
          })) : (0, bV.jsx)("span", {
            className: "SmpMuted",
            children: nV("smpShop:nothingToList")
          })
        }), ("list" === YV || !UV) && (0, bV.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, bV.jsx)(OV.c, {
            className: "SmpSearchInput",
            placeholderText: nV("list" === YV ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: rV,
            onValueChange: WV,
            blurOnEnter: !0,
            onEnter: () => {
              PX[0] && RV(PX[0].name)
            }
          }, dV), PX.length > 0 && (0, bV.jsx)("div", {
            className: "SmpPicker",
            children: PX.map((VV => {
              let {
                name: XV
              } = VV;
              return (0, bV.jsx)("button", {
                type: "button",
                title: XV,
                className: IV()("SmpPickerSlot", {
                  SmpPickerSlotOn: XV === UV
                }),
                onClick: () => {
                  RV(XV)
                },
                children: (0, bV.jsx)(BI, {
                  item: XV
                })
              }, XV)
            }))
          })]
        }), UV && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsxs)("div", {
            className: "SmpPickedName",
            children: [XX, VX && (0, bV.jsx)(JI, {})]
          }), (0, bV.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, bV.jsxs)("div", {
              className: "SmpField",
              children: [(0, bV.jsxs)("span", {
                children: [nV("smpShop:quantity"), "list" === YV && QV && (0, bV.jsx)("small", {
                  children: nV("smpShop:youHave", {
                    count: oV
                  })
                })]
              }), (0, bV.jsx)(NI, {
                value: lV,
                onChange: EV,
                max: hV,
                label: nV("smpShop:quantity")
              }), (0, bV.jsx)(GI, {
                options: tX,
                value: lV,
                onChange: EV,
                ariaLabel: nV("smpShop:quantity")
              })]
            }), (0, bV.jsxs)("div", {
              className: "SmpField",
              children: [(0, bV.jsx)("span", {
                children: nV("smpShop:pricePerItem")
              }), (0, bV.jsx)(NI, {
                value: Math.max(1, FV),
                onChange: NV,
                max: 9999999,
                step: RI,
                label: nV("smpShop:pricePerItem")
              }), (0, bV.jsx)(GI, {
                options: pX,
                value: FV,
                onChange: NV,
                ariaLabel: nV("smpShop:pricePerItem")
              })]
            })]
          }), "list" === YV && (0, bV.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, bV.jsxs)("span", {
              children: [nV("smpShop:youGet"), " ", (0, bV.jsx)(QI, {
                amount: Math.max(0, MV - AV),
                exact: !0
              })]
            }), (0, bV.jsx)("small", {
              children: AV > 0 ? nV("smpShop:listingFee", {
                fee: AV.toLocaleString("en-US")
              }) : nV("smpShop:listingRules")
            })]
          }), (0, bV.jsx)(ZV.o, {
            className: "SmpSubmit",
            disabled: !xV && !HV && !yV,
            loading: yV || VX || QV && VV.searching,
            onClick: mV,
            children: "list" === YV ? nV("smpShop:listButton", {
              count: lV,
              item: XX
            }) : (0, bV.jsxs)(bV.Fragment, {
              children: [nV("smpShop:orderButton", {
                count: lV,
                item: XX
              }), " ", FV >= 1 && (0, bV.jsx)(QI, {
                amount: MV
              })]
            })
          })]
        })]
      })
    }

    function rS() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), PV = cS(), pV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, fV = VS(pV, "search"), IV = VS(pV, "creator"), SV = mI(pV, "enchantedCreator"), jV = mI(pV, "listing"), cV = VS(pV, "empty"), kV = TS(fV, jV.length > 0 || null !== cV), {
        searched: LV,
        shown: TV,
        loading: wV
      } = kV, [nV, eV] = (0, tV.useState)(!1), [sV, YV] = function() {
        const [VV, XV] = (0, US.d)("smpMarketView", "list");
        return ["grid" === VV ? "grid" : "list", XV]
      }(), UV = "grid" === sV, CV = (0, tV.useMemo)((() => jV.filter((VV => {
        let {
          meta: XV
        } = VV;
        return null !== XV.seller && XV.item === LV
      })).map((VV => {
        let {
          meta: XV
        } = VV;
        return XV.pricePerItem
      })).sort(((VV, XV) => VV - XV))), [jV, LV]), lV = (0, tV.useMemo)((() => {
        const VV = new Set(kV.catalogue.map((VV => {
          let {
            name: XV
          } = VV;
          return XV
        })));
        return function(VV) {
          for (const XV in VV)
            if ("sell" === VV[XV].smp) return mI(VV[XV].items, "sell").filter((VV => {
              let {
                item: XV
              } = VV;
              return !XV.enchant
            })).map((VV => {
              let {
                meta: XV
              } = VV;
              return {
                item: XV.item,
                quantity: XV.quantity,
                sellPrice: XV.pricePerItem
              }
            }));
          return []
        }(PV.shopInfo).filter((XV => {
          let {
            item: PV
          } = XV;
          return VV.has(PV)
        }))
      }), [PV.shopInfo, kV.catalogue]);
      return (0, bV.jsx)(sS, {
        browser: kV,
        className: "SmpMarketTab",
        recentLabel: XV("smpShop:recentlyListed"),
        action: (0, bV.jsx)(ZV.o, {
          className: "SmpSellButton",
          onClick: () => {
            eV((VV => !VV))
          },
          children: XV("smpShop:sell")
        }),
        above: nV && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)(KS, {
            mode: "list",
            creator: IV,
            inventory: lV,
            catalogue: kV.catalogue,
            names: kV.names,
            searching: wV,
            prices: CV,
            onPickItem: kV.searchFor,
            onClose: () => {
              eV(!1)
            }
          }), SV.length > 0 && (0, bV.jsx)(WS, {
            entries: SV
          })]
        }),
        listControls: (0, bV.jsx)(lS, {
          view: sV,
          onChange: YV
        }),
        summary: TV && (jV.length > 0 ? XV(1 === jV.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: jV.length,
          price: vI(YS(jV, "min"))
        }) : XV("smpShop:noOneSelling", {
          item: SS(kV.names, TV)
        })),
        list: wV ? (0, bV.jsx)(oI, {
          grid: UV
        }) : jV.length > 0 ? (0, bV.jsx)(ES, {
          entries: jV,
          view: sV
        }) : cV ? (0, bV.jsx)(qI, {
          entry: cV
        }) : (0, bV.jsx)(oI, {
          count: 3,
          grid: UV
        })
      })
    }

    function WS(VV) {
      let {
        entries: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), pV = cS(), [fV, IV] = (0, tV.useState)({});
      return (0, bV.jsx)("div", {
        className: "SmpList",
        children: XV.map((VV => {
          var XV, tV, SV;
          let {
            key: gV,
            item: jV,
            meta: cV
          } = VV;
          const kV = null !== (XV = fV[gV]) && void 0 !== XV ? XV : 1;
          return (0, bV.jsxs)("div", {
            className: "SmpRow",
            children: [(0, bV.jsx)(BI, {
              item: cV.item,
              amount: cV.quantity,
              tier: null !== (tV = null === (SV = jV.enchant) || void 0 === SV ? void 0 : SV.tier) && void 0 !== tV ? tV : null
            }), (0, bV.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, bV.jsx)("b", {
                children: (0, bV.jsx)(EI.b, {
                  text: jV.customTitle
                })
              }), (0, bV.jsx)("small", {
                children: PV("smpShop:enchantedListing")
              })]
            }), (0, bV.jsx)(NI, {
              value: kV,
              onChange: VV => {
                IV({
                  ...fV,
                  [gV]: VV
                })
              },
              max: 9999999,
              step: RI,
              label: PV("smpShop:pricePerItem")
            }), (0, bV.jsxs)(ZV.o, {
              loading: pV.isPending(gV),
              onClick: () => {
                pV.act(gV, String(kV))
              },
              children: [PV("smpShop:list"), " ", (0, bV.jsx)(QI, {
                amount: kV
              })]
            })]
          }, gV)
        }))
      })
    }
    const dS = (0, tV.memo)((function(VV) {
      let {
        itemKey: XV,
        item: PV,
        quantity: tV,
        pricePerItem: pV,
        tier: fV,
        selected: SV,
        onSelect: gV
      } = VV;
      return (0, bV.jsxs)("button", {
        type: "button",
        className: IV()("SmpInventorySlot", {
          SmpInventorySlotOn: SV
        }),
        title: PV,
        onClick: () => {
          gV(XV)
        },
        children: [(0, bV.jsx)(BI, {
          item: PV,
          amount: tV,
          tier: fV
        }), (0, bV.jsx)(QI, {
          amount: pV
        })]
      })
    }));

    function aS() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), PV = cS(), pV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, fV = mI(pV, "sell"), SV = VS(pV, "empty"), [jV, ZV] = (0, tV.useState)(null), [cV, kV] = (0, tV.useState)({}), LV = fV.find((VV => {
        let {
          key: XV
        } = VV;
        return XV === jV
      }));
      return 0 === fV.length ? (0, bV.jsx)("div", {
        className: "SmpScreen",
        children: (0, bV.jsx)(hI, {
          title: SV ? (0, bV.jsx)(EI.b, {
            text: SV.item.customTitle
          }) : XV("smpShop:nothingToSell"),
          children: SV && (0, bV.jsx)(EI.b, {
            text: SV.item.description
          })
        })
      }) : (0, bV.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, bV.jsx)("div", {
          className: "SmpInventoryGrid",
          children: fV.map((VV => {
            var XV, PV;
            let {
              key: tV,
              item: pV,
              meta: fV
            } = VV;
            return (0, bV.jsx)(dS, {
              itemKey: tV,
              item: fV.item,
              quantity: fV.quantity,
              pricePerItem: fV.pricePerItem,
              tier: null !== (XV = null === (PV = pV.enchant) || void 0 === PV ? void 0 : PV.tier) && void 0 !== XV ? XV : null,
              selected: tV === jV,
              onSelect: ZV
            }, tV)
          }))
        }), (0, bV.jsx)("div", {
          className: IV()("SmpSellBar", {
            SmpSellBarIdle: !LV
          }),
          children: LV ? (0, bV.jsx)(iS, {
            entry: LV,
            choice: gS(LV.item, cV[LV.key]),
            onChoose: VV => {
              kV({
                ...cV,
                [LV.key]: VV
              })
            }
          }) : (0, bV.jsx)("span", {
            className: "SmpMuted",
            children: XV("smpShop:tapToSell")
          })
        })]
      })
    }

    function iS(VV) {
      var XV, PV, tV, pV;
      let {
        entry: fV,
        choice: IV,
        onChoose: SV
      } = VV;
      const {
        t: jV
      } = (0, gV.F)(), cV = cS(), {
        key: kV,
        item: LV,
        meta: TV
      } = fV, wV = pS("dropdown" === (null === (XV = LV.userInput) || void 0 === XV ? void 0 : XV.type) ? LV.userInput.dropdownOptions : []), nV = null === IV ? 0 : -(0, nI.b)(LV, IV);
      return (0, bV.jsxs)(bV.Fragment, {
        children: [(0, bV.jsx)(BI, {
          item: TV.item,
          amount: TV.quantity,
          tier: null !== (PV = null === (tV = LV.enchant) || void 0 === tV ? void 0 : tV.tier) && void 0 !== PV ? PV : null
        }), (0, bV.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, bV.jsx)("b", {
            children: (0, bV.jsx)(EI.b, {
              text: null !== (pV = LV.customTitle) && void 0 !== pV ? pV : TV.item
            })
          }), (0, bV.jsx)("small", {
            children: jV("smpShop:sellEach", {
              count: TV.quantity
            })
          })]
        }), (0, bV.jsx)(GI, {
          options: wV.map((VV => {
            let {
              label: XV,
              quantity: PV,
              isAll: tV
            } = VV;
            return {
              value: XV,
              label: tV ? jV("smpShop:all", {
                count: PV
              }) : String(PV)
            }
          })),
          value: IV,
          onChange: SV,
          ariaLabel: jV("smpShop:quantity")
        }), (0, bV.jsxs)(ZV.o, {
          loading: cV.isPending(kV),
          disabled: null === IV,
          onClick: () => {
            cV.act(kV, IV)
          },
          children: [jV("smpShop:sellButton"), " ", (0, bV.jsx)(QI, {
            amount: nV
          })]
        })]
      })
    }
    var zS = PV(3441),
      uS = PV(2419),
      vS = PV(3357);

    function DS(VV) {
      let {
        count: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), tV = (0, eV.d)().userContext.getPlayerRanks().includes(RV.h.rank), pV = (0, uS.g)(), fV = tV ? zS.m : zS.h;
      return (0, bV.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [PV(XV > fV ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: XV,
          limit: fV
        }), !tV && pV && (0, bV.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, vS.t)("smpListings", "hyperLimit")
          },
          children: [(0, bV.jsx)(OI.c, {}), " ", PV("smpShop:hyperRankUpTo", {
            count: zS.m
          })]
        })]
      })
    }

    function BS() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), PV = cS(), tV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, pV = mI(tV, "collect"), fV = mI(tV, "myListing"), IV = (VV, XV) => PV.isPending(VV) || !1 === XV.canBuy;
      return (0, bV.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, bV.jsx)("h3", {
          className: "SmpSectionTitle",
          children: XV("smpShop:readyToCollect")
        }), pV.length > 0 ? (0, bV.jsx)("div", {
          className: "SmpList",
          children: pV.map((VV => {
            var tV, pV;
            let {
              key: fV,
              item: SV,
              meta: gV
            } = VV;
            return (0, bV.jsxs)("div", {
              className: "SmpRow",
              children: [(0, bV.jsx)(BI, {
                item: "sold" === gV.type ? "Gold Coin" : gV.item,
                amount: "sold" === gV.type ? 0 : gV.quantity,
                tier: null !== (tV = null === (pV = SV.enchant) || void 0 === pV ? void 0 : pV.tier) && void 0 !== tV ? tV : null
              }), (0, bV.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, bV.jsx)("b", {
                  children: (0, bV.jsx)(EI.b, {
                    text: SV.customTitle
                  })
                }), (0, bV.jsx)("small", {
                  children: (0, bV.jsx)(EI.b, {
                    text: SV.description
                  })
                })]
              }), (0, bV.jsx)(ZV.k, {
                loading: IV(fV, SV),
                onClick: () => {
                  PV.act(fV)
                },
                children: XV("smpShop:collect")
              })]
            }, fV)
          }))
        }) : (0, bV.jsx)(hI, {
          title: XV("smpShop:nothingToCollect"),
          children: XV("smpShop:nothingToCollectHint")
        }), (0, bV.jsx)(DS, {
          count: fV.length
        }), fV.length > 0 ? (0, bV.jsx)("div", {
          className: "SmpList",
          children: fV.map((VV => {
            var tV, pV;
            let {
              key: fV,
              item: SV,
              meta: gV
            } = VV;
            return (0, bV.jsxs)("div", {
              className: "SmpRow",
              children: [(0, bV.jsx)(BI, {
                item: gV.item,
                amount: gV.quantity,
                tier: null !== (tV = null === (pV = SV.enchant) || void 0 === pV ? void 0 : pV.tier) && void 0 !== tV ? tV : null
              }), (0, bV.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, bV.jsx)("b", {
                  children: (0, bV.jsx)(EI.b, {
                    text: SV.customTitle
                  })
                }), (0, bV.jsx)("small", {
                  children: XV("smpShop:timeLeft", {
                    time: tS(gV.expiresAt)
                  })
                })]
              }), (0, bV.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, bV.jsx)(QI, {
                  amount: gV.pricePerItem
                }), (0, bV.jsx)("small", {
                  children: XV("smpShop:each")
                })]
              }), (0, bV.jsx)(ZV.I, {
                loading: IV(fV, SV),
                onClick: () => {
                  PV.act(fV)
                },
                children: XV("smpShop:cancel")
              })]
            }, fV)
          }))
        }) : (0, bV.jsx)(hI, {
          title: XV("smpShop:noActiveListings"),
          children: XV("smpShop:noActiveListingsHint")
        })]
      })
    }

    function QS(VV) {
      let {
        done: XV,
        of: PV
      } = VV;
      return (0, bV.jsx)("span", {
        className: "SmpProgress",
        children: (0, bV.jsx)("i", {
          style: {
            width: `${Math.min(100,XV/Math.max(1,PV)*100)}%`
          }
        })
      })
    }

    function oS(VV) {
      var XV, PV, tV;
      let {
        entry: pV,
        choice: fV,
        onChoose: IV
      } = VV;
      const {
        t: SV
      } = (0, gV.F)(), jV = cS(), {
        key: cV,
        item: kV,
        meta: LV
      } = pV, TV = "dropdown" === (null === (XV = kV.userInput) || void 0 === XV ? void 0 : XV.type) ? kV.userInput.dropdownOptions : [], wV = !0 === LV.processing, nV = null !== LV.creator && (LV.owned > 0 || wV), eV = nV && LV.owned > 0 ? pS(TV) : [], sV = null === fV ? 0 : null !== (PV = null === (tV = eV.find((VV => VV.label === fV))) || void 0 === tV ? void 0 : tV.quantity) && void 0 !== PV ? PV : 0;
      return (0, bV.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, bV.jsx)(BI, {
          item: LV.item
        }), (0, bV.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, bV.jsx)("b", {
            children: (0, bV.jsx)(EI.b, {
              text: kV.customTitle
            })
          }), (0, bV.jsxs)("small", {
            children: [(0, bV.jsx)(QI, {
              amount: LV.pricePerItem
            }), " ", SV("smpShop:each"), " \xb7", " ", null === LV.creator ? SV("smpShop:you") : (0, bV.jsx)(EI.b, {
              text: [{
                entityName: LV.creator
              }]
            })]
          }), (0, bV.jsx)(QS, {
            done: LV.delivered,
            of: LV.wanted
          })]
        }), nV ? (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)(GI, {
            options: eV.map((VV => {
              let {
                label: XV,
                quantity: PV,
                isAll: tV
              } = VV;
              return {
                value: XV,
                label: tV ? SV("smpShop:max", {
                  count: PV
                }) : String(PV)
              }
            })),
            value: fV,
            onChange: IV,
            ariaLabel: SV("smpShop:quantity")
          }), (0, bV.jsxs)(ZV.o, {
            loading: jV.isPending(cV) || wV,
            disabled: null === fV,
            onClick: () => {
              jV.act(cV, fV)
            },
            children: [SV("smpShop:deliver"), " ", (0, bV.jsx)(QI, {
              amount: sV * LV.pricePerItem
            })]
          })]
        }) : (0, bV.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === LV.creator ? SV("smpShop:yourOrder") : SV("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function hS() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), PV = cS(), pV = null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, fV = VS(pV, "search"), IV = VS(pV, "creator"), SV = mI(pV, "order"), jV = VS(pV, "empty"), cV = TS(fV, SV.length > 0 || null !== jV), [kV, LV] = (0, tV.useState)(!1), [TV, wV] = (0, tV.useState)({});
      return (0, bV.jsx)(sS, {
        browser: cV,
        recentLabel: XV("smpShop:recentOrders"),
        action: (0, bV.jsx)(ZV.o, {
          onClick: () => {
            LV((VV => !VV))
          },
          children: XV("smpShop:createOrder")
        }),
        above: kV && (0, bV.jsx)(KS, {
          mode: "order",
          creator: IV,
          catalogue: cV.catalogue,
          names: cV.names,
          searching: cV.loading,
          prices: [],
          onPickItem: cV.searchFor,
          onClose: () => {
            LV(!1)
          }
        }),
        onBack: () => {
          LV(!1)
        },
        summary: SV.length > 0 && XV(1 === SV.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: SV.length,
          price: vI(YS(SV, "max"))
        }),
        list: cV.loading ? (0, bV.jsx)(oI, {}) : SV.length > 0 ? (0, bV.jsx)(bS.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: XS,
          observerUpdateDeps: [SV.length],
          children: SV.map((VV => (0, bV.jsx)(oS, {
            entry: VV,
            choice: gS(VV.item, TV[VV.key]),
            onChoose: XV => {
              wV({
                ...TV,
                [VV.key]: XV
              })
            }
          }, VV.key)))
        }) : jV ? (0, bV.jsx)(qI, {
          entry: jV
        }) : (0, bV.jsx)(oI, {
          count: 3
        })
      })
    }

    function qS() {
      var VV;
      const {
        t: XV
      } = (0, gV.F)(), PV = cS(), tV = mI(null === (VV = PV.shopInfo[PV.categoryKey]) || void 0 === VV ? void 0 : VV.items, "myOrder");
      return 0 === tV.length ? (0, bV.jsx)("div", {
        className: "SmpScreen",
        children: (0, bV.jsx)(hI, {
          title: XV("smpShop:noOrders"),
          children: XV("smpShop:noOrdersHint")
        })
      }) : (0, bV.jsx)("div", {
        className: "SmpScreen",
        children: (0, bV.jsx)("div", {
          className: "SmpList",
          children: tV.map((VV => {
            let {
              key: tV,
              item: pV,
              meta: fV
            } = VV;
            const IV = PV.isPending(tV) || !1 === pV.canBuy;
            return (0, bV.jsxs)("div", {
              className: "SmpRow",
              children: [(0, bV.jsx)(BI, {
                item: fV.item,
                amount: fV.collectable
              }), (0, bV.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, bV.jsx)("b", {
                  children: (0, bV.jsx)(EI.b, {
                    text: pV.customTitle
                  })
                }), (0, bV.jsxs)("small", {
                  children: [(0, bV.jsx)(QI, {
                    amount: fV.pricePerItem
                  }), " ", XV("smpShop:each"), fV.collectable > 0 && ` \xb7 ${XV("smpShop:readyCount",{count:fV.collectable})}`]
                }), (0, bV.jsx)(QS, {
                  done: fV.delivered,
                  of: fV.wanted
                })]
              }), fV.collectable > 0 ? (0, bV.jsx)(ZV.k, {
                loading: IV,
                onClick: () => {
                  PV.act(tV)
                },
                children: XV("smpShop:collectCount", {
                  count: fV.collectable
                })
              }) : (0, bV.jsx)(ZV.I, {
                loading: IV,
                onClick: () => {
                  PV.act(tV)
                },
                children: XV("smpShop:cancel")
              })]
            }, tV)
          }))
        })
      })
    }
    const GS = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      JS = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function NS(VV, XV) {
      let PV = !1;
      const tV = {};
      for (const pV in VV) XV(pV, VV[pV]) ? tV[pV] = VV[pV] : PV = !0;
      return PV ? tV : VV
    }

    function RS(VV) {
      var XV, PV, pV, fV;
      const {
        show: jV,
        shopInfo: ZV,
        selectedCategoryKey: cV
      } = VV, {
        t: kV
      } = (0, gV.F)(), LV = null !== cV && void 0 !== cV ? cV : "", TV = HI(ZV, LV), wV = null === (XV = ZV[LV]) || void 0 === XV ? void 0 : XV.items, nV = null !== TV, [eV, sV] = (0, tV.useState)({}), [YV, UV] = (0, tV.useState)([]), [CV, lV] = (0, tV.useState)(!1), [EV, OV] = (0, tV.useState)(null), [, FV] = (0, tV.useState)(0), KV = (0, tV.useRef)(0), rV = (0, tV.useRef)({}), WV = (0, tV.useRef)({
        items: wV,
        pending: eV,
        shopInfo: ZV,
        active: nV,
        show: jV,
        canAfford: VV.canAfford,
        buy: VV.buy
      });
      WV.current = {
        items: wV,
        pending: eV,
        shopInfo: ZV,
        active: nV,
        show: jV,
        canAfford: VV.canAfford,
        buy: VV.buy
      };
      const dV = (0, tV.useCallback)((VV => {
        KV.current++;
        const XV = KV.current;
        UV((PV => [{
          id: XV,
          text: VV
        }, ...PV].slice(0, 8))), OV(XV)
      }), []);
      (0, tV.useEffect)((() => {
        if (null === EV) return;
        const VV = setTimeout((() => {
          OV(null)
        }), zI.e);
        return () => {
          clearTimeout(VV)
        }
      }), [EV]), (0, tV.useEffect)((() => {
        const XV = VV.message;
        if (!XV) return;
        const {
          shopInfo: PV,
          active: tV,
          items: pV
        } = WV.current, fV = null !== XV.categoryKey ? null !== HI(PV, XV.categoryKey) : tV;
        (fV || tV) && dV(XV.text), fV && sV((VV => NS(VV, (VV => {
          var XV, PV;
          return !GS.has(null === pV || void 0 === pV || null === (XV = pV[VV]) || void 0 === XV || null === (PV = XV.smp) || void 0 === PV ? void 0 : PV.kind)
        }))))
      }), [VV.message, dV]), (0, tV.useEffect)((() => {
        sV((VV => NS(VV, ((VV, XV) => jS(null === wV || void 0 === wV ? void 0 : wV[VV]) === XV.snapshot))))
      }), [ZV, wV]);
      const aV = Object.keys(eV).length > 0;
      (0, tV.useEffect)((() => {
        if (!aV) return;
        const VV = setInterval((() => {
          const {
            pending: VV,
            items: XV,
            show: PV
          } = WV.current;
          if (!PV) return;
          FV((VV => VV + 1));
          const tV = Date.now(),
            pV = Object.keys(VV).filter((PV => tV - VV[PV].at >= 12e3 && jS(null === XV || void 0 === XV ? void 0 : XV[PV]) === VV[PV].snapshot));
          if (0 === pV.length) return;
          const fV = pV.some((PV => {
            var tV, pV;
            return "search" !== (null === XV || void 0 === XV || null === (tV = XV[PV]) || void 0 === tV || null === (pV = tV.smp) || void 0 === pV ? void 0 : pV.kind) || VV[PV].resend
          }));
          for (const IV of pV) rV.current[IV] = tV;
          sV((VV => NS(VV, (VV => !pV.includes(VV))))), fV && dV(kV("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(VV)
        }
      }), [aV]), (0, tV.useEffect)((() => {
        sV({})
      }), [LV]), (0, tV.useEffect)((() => {
        jV || lV(!1)
      }), [jV]);
      const iV = (0, tV.useCallback)((function(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: tV,
            pending: pV,
            canAfford: fV,
            buy: IV
          } = WV.current, SV = null === tV || void 0 === tV ? void 0 : tV[VV];
          if (!SV || VV in pV || !1 === SV.canBuy) return !1;
          if (!fV(SV, (0, nI.b)(SV, XV))) return !1;
          IV(VV, SV, XV);
          const gV = {
            snapshot: jS(SV),
            at: Date.now(),
            resend: PV
          };
          return WV.current.pending = {
            ...WV.current.pending,
            [VV]: gV
          }, sV((XV => ({
            ...XV,
            [VV]: gV
          }))), !0
        }), []),
        zV = (0, tV.useMemo)((() => ({
          shopInfo: ZV,
          categoryKey: LV,
          canAfford: VV.canAfford,
          isPending: VV => VV in eV,
          gaveUpAt: VV => {
            var XV;
            return null !== (XV = rV.current[VV]) && void 0 !== XV ? XV : 0
          },
          act: iV,
          notify: dV
        })), [ZV, LV, VV.canAfford, eV, iV, dV]),
        uV = Math.min(...Object.values(eV).map((VV => VV.at))),
        vV = aV && Date.now() - uV > 1500,
        DV = YV.length > 1,
        BV = null !== (PV = null === (pV = ZV[LV]) || void 0 === pV ? void 0 : pV.customTitle) && void 0 !== PV ? PV : LV,
        QV = null === (fV = ZV[LV]) || void 0 === fV ? void 0 : fV.description;
      let oV = null;
      return "market" === TV ? oV = (0, bV.jsx)(rS, {}) : "sell" === TV ? oV = (0, bV.jsx)(aS, {}) : "collect" === TV ? oV = (0, bV.jsx)(BS, {}) : "orders" === TV ? oV = (0, bV.jsx)(hS, {}) : "myOrders" === TV && (oV = (0, bV.jsx)(qS, {})), (0, bV.jsx)(ZS.Provider, {
        value: zV,
        children: (0, bV.jsx)("div", {
          className: "SmpShopHost",
          hidden: !nV,
          children: (0, bV.jsxs)("div", {
            className: "SmpShop",
            children: [(0, bV.jsx)("header", {
              className: "SmpHeader",
              children: (0, bV.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, bV.jsxs)("h2", {
                  children: [TV && (0, bV.jsx)(SV.e, {
                    name: JS[TV]
                  }), kV(BV)]
                }), QV && (0, bV.jsx)("p", {
                  children: (0, bV.jsx)(EI.b, {
                    text: QV
                  })
                })]
              })
            }), (0, bV.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: jV && oV
            }), (0, bV.jsxs)("button", {
              type: "button",
              className: IV()("SmpStatus", {
                SmpStatusWaiting: aV,
                SmpStatusFresh: !aV && null !== EV,
                SmpStatusHasHistory: DV
              }),
              "aria-live": "polite",
              "aria-expanded": DV ? CV : void 0,
              onClick: () => {
                DV && lV((VV => !VV))
              },
              children: [aV ? (0, bV.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, bV.jsx)(JI, {}), kV(vV ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : YV[0] ? (0, bV.jsx)("span", {
                className: "SmpStatusText",
                children: (0, bV.jsx)(EI.b, {
                  text: YV[0].text
                })
              }, YV[0].id) : (0, bV.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: kV("smpShop:ready")
              }), DV && (0, bV.jsx)("small", {
                children: kV("smpShop:recentMessages", {
                  count: YV.length
                })
              })]
            }), CV && DV && (0, bV.jsx)("div", {
              className: "SmpStatusHistory",
              children: YV.map((VV => (0, bV.jsx)("div", {
                children: (0, bV.jsx)(EI.b, {
                  text: VV.text
                })
              }, VV.id)))
            })]
          })
        })
      })
    }
    var MS = PV(2323),
      AS = PV(36457);
    const yS = "\x1floadout";

    function xS(VV) {
      const XV = [];
      for (const PV in VV) {
        const tV = VV[PV].loadout;
        tV && XV.push({
          categoryKey: PV,
          config: tV
        })
      }
      return XV.sort(((VV, XV) => HS(VV.config) - HS(XV.config)))
    }

    function HS(VV) {
      return "gun" === VV.slot ? 0 : VV.tier
    }

    function mS(VV) {
      const XV = [];
      for (const PV of (0, zI.q)(VV)) VV[PV].loadout ? XV.includes(yS) || XV.push(yS) : XV.push(PV);
      return XV
    }

    function Vg(VV, XV) {
      const PV = [];
      for (const tV in VV) {
        const pV = VV[tV].loadout;
        (null === pV || void 0 === pV ? void 0 : pV.kind) === XV && PV.push({
          key: tV,
          item: VV[tV],
          meta: pV
        })
      }
      return PV.sort(((VV, XV) => {
        const PV = Pg(VV.meta) - Pg(XV.meta);
        return 0 !== PV ? PV : VV.meta.free !== XV.meta.free ? VV.meta.free ? -1 : 1 : VV.key.localeCompare(XV.key)
      }))
    }
    const Xg = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Pg(VV) {
      return "gun" === VV.kind ? Xg.indexOf(VV.gunClass) : 0
    }
    const tg = ["damage", "fireRate", "accuracy"];

    function pg(VV, XV) {
      var PV, tV, pV;
      const fV = AS.e[VV];
      if (!fV) return null;
      const IV = {
        ...fV,
        ...XV
      };
      return {
        damage: IV.damage * (null !== (PV = IV.shotPelletCount) && void 0 !== PV ? PV : 1),
        fireRate: fg(IV.fireRate, null !== (tV = IV.burstCount) && void 0 !== tV ? tV : 1, null !== (pV = IV.burstDelay) && void 0 !== pV ? pV : 0),
        accuracy: -(IV.altInaccuracyStanding + IV.altInaccuracyFromShot),
        clipSize: IV.clipSize
      }
    }

    function fg(VV, XV, PV) {
      return 6e4 * XV / (6e4 / VV + (XV - 1) * PV)
    }

    function Ig(VV, XV, PV, tV) {
      if ("accuracy" !== VV) return PV <= 0 ? 1 : XV / PV;
      const pV = Math.sqrt(-tV) - Math.sqrt(-PV);
      return pV <= 0 ? 1 : 1 - (Math.sqrt(-XV) - Math.sqrt(-PV)) / pV * .94
    }

    function Sg(VV) {
      let {
        iconName: XV
      } = VV;
      return CV.gameBridge.lookup("isItemName", XV) ? (0, bV.jsx)(YI.e, {
        itemName: XV,
        amount: 1
      }) : (0, bV.jsx)(SV.e, {
        name: XV,
        className: "2x"
      })
    }

    function gg(VV) {
      let {
        currency: XV,
        className: PV,
        iconRef: tV
      } = VV;
      return (0, bV.jsx)("span", {
        ref: tV,
        className: PV,
        style: {
          color: XV.iconColour
        },
        children: (0, bV.jsx)(Sg, {
          iconName: XV.icon
        })
      })
    }
    const jg = {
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

    function Zg(VV) {
      let {
        entry: XV,
        stats: PV,
        bars: tV,
        compared: pV,
        buy: fV,
        canAfford: jV,
        currency: ZV
      } = VV;
      const {
        t: cV
      } = (0, gV.F)(), {
        meta: kV
      } = XV;
      return (0, bV.jsxs)("div", {
        className: IV()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: kV.equipped,
          LoadoutCardLocked: !kV.unlocked
        }),
        children: [!kV.unlocked && (0, bV.jsx)(SV.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, bV.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, bV.jsx)(YI.e, {
            itemName: kV.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, bV.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, bV.jsx)("b", {
            children: XV.key
          }), (0, bV.jsxs)("small", {
            children: [cV(jg[kV.gunClass]), PV && (0, bV.jsxs)(bV.Fragment, {
              children: [" \xb7 ", cV("loadoutShop:rounds", {
                count: PV.clipSize
              })]
            })]
          })]
        }), PV && tV && (0, bV.jsx)("div", {
          className: "LoadoutStats",
          children: tg.map((VV => {
            const XV = pV ? function(VV, XV) {
              const PV = Math.max(Math.abs(VV), Math.abs(XV), 1);
              return Math.abs(VV - XV) / PV < .05 ? null : VV > XV ? "better" : "worse"
            }(PV[VV], pV[VV]) : null;
            return (0, bV.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, bV.jsx)("span", {
                children: cV(`loadoutShop:${VV}`)
              }), (0, bV.jsx)("div", {
                className: "LoadoutBar",
                children: (0, bV.jsx)("i", {
                  className: IV()({
                    LoadoutBarBetter: "better" === XV,
                    LoadoutBarWorse: "worse" === XV
                  }),
                  style: {
                    width: 100 * tV[VV] + "%"
                  }
                })
              })]
            }, VV)
          }))
        }), (0, bV.jsx)(bg, {
          entry: XV,
          buy: fV,
          canAfford: jV,
          currency: ZV
        })]
      })
    }

    function cg(VV) {
      let {
        entry: XV,
        buy: PV,
        canAfford: tV,
        currency: pV
      } = VV;
      const {
        meta: fV
      } = XV;
      return (0, bV.jsxs)("div", {
        className: IV()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: fV.equipped,
          LoadoutCardLocked: !fV.unlocked
        }),
        children: [!fV.unlocked && (0, bV.jsx)(SV.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, bV.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, bV.jsx)(SV.e, {
            name: fV.icon
          })
        }), (0, bV.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, bV.jsx)("b", {
            children: XV.key
          }), (0, bV.jsx)("small", {
            children: fV.description
          })]
        }), (0, bV.jsx)(bg, {
          entry: XV,
          buy: PV,
          canAfford: tV,
          currency: pV
        })]
      })
    }

    function bg(VV) {
      let {
        entry: XV,
        buy: PV,
        canAfford: tV,
        currency: pV
      } = VV;
      const {
        t: fV
      } = (0, gV.F)(), {
        meta: jV,
        item: cV
      } = XV, kV = () => {
        PV(XV.key, cV)
      };
      return (0, bV.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [jV.equipped && (0, bV.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, bV.jsx)(SV.e, {
            name: "check"
          }), fV("loadoutShop:equipped")]
        }), jV.unlocked && !jV.equipped && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)("span", {
            className: "LoadoutCardState",
            children: jV.free ? fV("loadoutShop:free") : fV("loadoutShop:owned")
          }), (0, bV.jsx)(ZV.d, {
            className: "LoadoutCardButton",
            disabled: !tV,
            onClick: kV,
            children: fV("loadoutShop:equip")
          })]
        }), !jV.unlocked && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsxs)("span", {
            className: IV()("LoadoutPrice", {
              LoadoutPriceShort: !tV
            }),
            children: [pV && (0, bV.jsx)(gg, {
              currency: pV,
              className: "LoadoutPriceIcon"
            }), cV.cost]
          }), (0, bV.jsx)(ZV.k, {
            className: "LoadoutCardButton",
            disabled: !tV,
            onClick: kV,
            children: fV("loadoutShop:unlock")
          })]
        })]
      })
    }

    function kg(VV) {
      let {
        shopInfo: XV,
        selectedCategoryKey: PV,
        selectCategory: pV,
        buy: fV,
        canAfford: IV,
        currencyAmounts: SV
      } = VV;
      const {
        t: jV
      } = (0, gV.F)(), ZV = xS(XV), {
        loadout: cV,
        items: kV
      } = XV[PV], LV = VV => IV(VV, (0, nI.b)(VV, null)), TV = {
        buy: (VV, XV) => {
          LV(XV) && fV(VV, XV)
        },
        affordable: LV,
        currencyAmounts: SV
      };
      return (0, bV.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, bV.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, bV.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, bV.jsx)("h2", {
              children: jV("loadoutShop:title")
            }), (0, bV.jsx)("p", {
              children: jV("loadoutShop:subtitle")
            })]
          }), (0, bV.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: ZV.map((VV => {
              var fV, IV;
              const {
                config: gV
              } = VV;
              return (0, bV.jsxs)(tV.Fragment, {
                children: ["perk" === gV.slot && (0, bV.jsx)(Tg, {
                  points: gV.points,
                  reached: (null !== (fV = null === SV || void 0 === SV || null === (IV = SV[gV.pointsCurrency]) || void 0 === IV ? void 0 : IV.amount) && void 0 !== fV ? fV : 0) >= gV.points
                }), (0, bV.jsx)(wg, {
                  slot: VV,
                  items: XV[VV.categoryKey].items,
                  selected: VV.categoryKey === PV,
                  onClick: () => {
                    pV(VV.categoryKey)
                  }
                })]
              }, VV.categoryKey)
            }))
          }), (0, bV.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === cV || void 0 === cV ? void 0 : cV.slot) && (0, bV.jsx)(eg, {
              items: kV,
              ...TV
            }), "perk" === (null === cV || void 0 === cV ? void 0 : cV.slot) && (0, bV.jsxs)(bV.Fragment, {
              children: [(0, bV.jsx)("p", {
                className: "LoadoutPickerNote",
                children: jV("loadoutShop:tierPicker", {
                  tier: cV.tier,
                  points: cV.points
                })
              }), (0, bV.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Vg(kV, "perk").map((VV => (0, bV.jsx)(cg, {
                  entry: VV,
                  buy: TV.buy,
                  canAfford: LV(VV.item),
                  currency: Lg(SV, VV.item)
                }, VV.key)))
              })]
            })]
          })]
        })
      })
    }

    function Lg(VV, XV) {
      return XV.currency ? null === VV || void 0 === VV ? void 0 : VV[XV.currency] : void 0
    }

    function Tg(VV) {
      let {
        points: XV,
        reached: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return (0, bV.jsxs)("div", {
        className: IV()("LoadoutStep", {
          LoadoutStepReached: PV
        }),
        title: tV("loadoutShop:pointsTooltip", {
          points: XV
        }),
        children: [(0, bV.jsx)(SV.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, bV.jsxs)("span", {
          children: [PV && (0, bV.jsx)(SV.e, {
            name: "check"
          }), tV("loadoutShop:points", {
            points: XV
          })]
        })]
      })
    }

    function wg(VV) {
      let {
        slot: XV,
        items: PV,
        selected: tV,
        onClick: pV
      } = VV;
      const {
        t: fV
      } = (0, gV.F)(), {
        config: jV
      } = XV, ZV = "gun" === jV.slot ? ng(Vg(PV, "gun")) : ng(Vg(PV, "perk")), cV = "gun" === jV.slot ? fV("loadoutShop:gun") : fV("loadoutShop:tier", {
        tier: jV.tier
      });
      return (0, bV.jsxs)("button", {
        type: "button",
        className: IV()("LoadoutSlot", {
          LoadoutSlotSelected: tV,
          LoadoutSlotEmpty: !ZV
        }),
        "data-pad-tab": !0,
        "data-pad-selected": tV ? "true" : void 0,
        "aria-pressed": tV,
        onClick: pV,
        children: [(0, bV.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === ZV || void 0 === ZV ? void 0 : ZV.meta.kind) && (0, bV.jsx)(YI.e, {
            itemName: ZV.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === ZV || void 0 === ZV ? void 0 : ZV.meta.kind) && (0, bV.jsx)(SV.e, {
            name: ZV.meta.icon
          }), !ZV && (0, bV.jsx)(SV.e, {
            name: "plus"
          })]
        }), (0, bV.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, bV.jsx)("small", {
            children: cV
          }), (0, bV.jsx)("b", {
            children: ZV ? ZV.key : fV("gun" === jV.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function ng(VV) {
      var XV;
      return null !== (XV = VV.find((VV => VV.meta.equipped))) && void 0 !== XV ? XV : null
    }

    function eg(VV) {
      let {
        items: XV,
        buy: PV,
        affordable: tV,
        currencyAmounts: pV
      } = VV;
      const {
        t: fV
      } = (0, gV.F)(), IV = Vg(XV, "gun"), SV = ng(IV), jV = {};
      for (const {
          meta: gV
        }
        of IV) {
        const VV = MS.c.get(`${gV.gun}GunStats`),
          XV = pg(gV.gun, VV);
        XV && (jV[gV.gun] = XV)
      }
      const ZV = function(VV) {
          const XV = {},
            PV = {};
          for (const pV of tg) {
            XV[pV] = -1 / 0, PV[pV] = 1 / 0;
            for (const tV in VV) XV[pV] = Math.max(XV[pV], VV[tV][pV]), PV[pV] = Math.min(PV[pV], VV[tV][pV])
          }
          const tV = {};
          for (const pV in VV) {
            tV[pV] = {};
            for (const fV of tg) tV[pV][fV] = Math.max(.06, Ig(fV, VV[pV][fV], XV[fV], PV[fV]))
          }
          return tV
        }(jV),
        cV = SV ? jV[SV.meta.gun] : void 0,
        [kV, LV] = fV("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, bV.jsxs)(bV.Fragment, {
        children: [SV && (0, bV.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [kV, (0, bV.jsx)("b", {
            className: "LoadoutGold",
            children: SV.key
          }), LV]
        }), (0, bV.jsx)("div", {
          className: "LoadoutGunGrid",
          children: IV.map((VV => (0, bV.jsx)(Zg, {
            entry: VV,
            stats: jV[VV.meta.gun],
            bars: ZV[VV.meta.gun],
            compared: VV.meta.equipped ? void 0 : cV,
            buy: PV,
            canAfford: tV(VV.item),
            currency: Lg(pV, VV.item)
          }, VV.key)))
        })]
      })
    }
    var sg = PV(2329);
    const Yg = (0, tV.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Ug = PV(36463),
      Cg = PV(36471);

    function lg(VV) {
      let {
        scrollerRef: XV
      } = VV;
      const PV = (0, tV.useRef)(null),
        pV = (0, tV.useRef)(null);
      (0, tV.useEffect)((() => {
        const VV = XV.current,
          tV = PV.current,
          fV = pV.current;
        if (!VV || !tV || !fV) return;
        const IV = () => {
          const XV = VV.clientHeight / Math.max(1, VV.scrollHeight);
          tV.classList.toggle("BedwarsShopScrollbarIdle", VV.scrollHeight - VV.clientHeight <= 1);
          const PV = Math.max(28, Math.round(tV.clientHeight * Math.min(1, XV))),
            pV = Math.max(1, VV.scrollHeight - VV.clientHeight);
          fV.style.height = `${PV}px`, fV.style.transform = `translateY(${Math.round((tV.clientHeight-PV)*VV.scrollTop/pV)}px)`
        };
        IV(), VV.addEventListener("scroll", IV, {
          passive: !0
        });
        const SV = new ResizeObserver(IV);
        return SV.observe(VV), VV.firstElementChild && SV.observe(VV.firstElementChild), () => {
          VV.removeEventListener("scroll", IV), SV.disconnect()
        }
      }), [XV]);
      return (0, bV.jsx)("div", {
        ref: PV,
        className: "BedwarsShopScrollbar",
        onPointerDown: VV => {
          const PV = XV.current,
            tV = pV.current;
          if (!PV || !tV || VV.target !== VV.currentTarget) return;
          const fV = VV.clientY < tV.getBoundingClientRect().top;
          PV.scrollBy({
            top: (fV ? -1 : 1) * PV.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, bV.jsx)("div", {
          ref: pV,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: VV => {
            const tV = XV.current,
              fV = PV.current,
              IV = pV.current;
            if (!tV || !fV || !IV) return;
            VV.preventDefault(), VV.stopPropagation(), IV.setPointerCapture(VV.pointerId);
            const SV = VV.clientY,
              gV = tV.scrollTop,
              jV = (tV.scrollHeight - tV.clientHeight) / Math.max(1, fV.clientHeight - IV.offsetHeight),
              ZV = VV => {
                tV.scrollTop = gV + (VV.clientY - SV) * jV
              },
              cV = () => {
                IV.removeEventListener("pointermove", ZV), IV.removeEventListener("pointerup", cV), IV.removeEventListener("pointercancel", cV)
              };
            IV.addEventListener("pointermove", ZV), IV.addEventListener("pointerup", cV), IV.addEventListener("pointercancel", cV)
          }
        })
      })
    }
    var Eg = PV(36475);

    function Og(VV) {
      let {
        item: XV,
        state: PV,
        currency: tV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)();
      if ("done" === PV || "lost" === PV) {
        var fV;
        const VV = null === (fV = XV.bedwars) || void 0 === fV ? void 0 : fV.tiers,
          tV = void 0 !== VV && VV.owned >= VV.total;
        return (0, bV.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, bV.jsx)(SV.e, {
            name: "done" === PV ? "check" : "xmark"
          }), tV && pV("bedwarsShop:max"), !tV && XV.buyButtonText && (0, bV.jsx)(EI.b, {
            text: XV.buyButtonText
          })]
        })
      }
      return (0, bV.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [tV && (0, bV.jsx)(gg, {
          currency: tV,
          className: "BedwarsTilePriceIcon"
        }), (0, bV.jsx)("b", {
          children: (0, nI.b)(XV, null)
        }), "short" === PV && (0, bV.jsx)(SV.e, {
          name: "lock"
        })]
      })
    }

    function Fg(VV) {
      var XV, PV, pV, fV, SV;
      let {
        itemKey: gV,
        item: jV,
        state: ZV,
        currency: cV,
        waiting: kV,
        actions: LV
      } = VV;
      const TV = (0, tV.useRef)(null),
        wV = (0, tV.useRef)({
          itemKey: gV,
          state: ZV,
          actions: LV
        });
      wV.current = {
        itemKey: gV,
        state: ZV,
        actions: LV
      };
      const nV = (0, tV.useRef)(null),
        eV = (0, tV.useRef)(0),
        sV = (0, tV.useRef)(0),
        YV = (0, tV.useRef)(null),
        UV = (0, tV.useRef)(!1),
        CV = !0 === (null === (XV = jV.bedwars) || void 0 === XV ? void 0 : XV.stackable),
        lV = () => {
          var VV, XV;
          window.clearTimeout(eV.current), window.clearInterval(sV.current), null === (VV = YV.current) || void 0 === VV || VV.abort(), YV.current = null, nV.current = null, null === (XV = TV.current) || void 0 === XV || XV.classList.remove("BedwarsTileHolding")
        };
      (0, tV.useEffect)((() => lV), []);
      return (0, bV.jsxs)("button", {
        ref: TV,
        type: "button",
        className: IV()("BedwarsTile", `BedwarsTile-${ZV}`),
        "aria-disabled": "done" === ZV || "lost" === ZV || void 0,
        "data-pad-repeat": null !== (PV = (0, dI.e)(jV)) && void 0 !== PV ? PV : void 0,
        "data-pad-repeat-wait": kV || void 0,
        onPointerDown: VV => {
          if (VV.button > 0 || (0, WI.q)(VV.nativeEvent)) return;
          lV(), UV.current = !1, nV.current = {
            x: VV.clientX,
            y: VV.clientY
          };
          const XV = "mouse" !== VV.pointerType;
          eV.current = window.setTimeout((() => {
            (VV => {
              const XV = TV.current;
              if (!nV.current || !XV) return;
              const PV = CV && "buy" === wV.current.state;
              if ((PV || VV) && (UV.current = !0, VV && wV.current.actions.showTip(wV.current.itemKey, XV), PV && wV.current.actions.attempt(wV.current.itemKey, XV, !1))) {
                XV.classList.add("BedwarsTileHolding");
                const VV = new AbortController;
                window.addEventListener("pointerdown", lV, {
                  capture: !0,
                  signal: VV.signal
                }), window.addEventListener("blur", lV, {
                  signal: VV.signal
                }), document.addEventListener("visibilitychange", lV, {
                  signal: VV.signal
                }), YV.current = VV;
                let PV = 0;
                sV.current = window.setInterval((() => {
                  (++PV > 16 || !wV.current.actions.attempt(wV.current.itemKey, XV, !0)) && lV()
                }), 250)
              }
            })(XV)
          }), 380)
        },
        onPointerMove: VV => {
          const XV = nV.current;
          !XV || UV.current || (0, bI.b)(XV, VV) || window.clearTimeout(eV.current)
        },
        onPointerUp: lV,
        onPointerCancel: lV,
        onPointerLeave: VV => {
          lV(), "mouse" === VV.pointerType && LV.showTip(null, null)
        },
        onPointerEnter: VV => {
          "mouse" === VV.pointerType && TV.current && LV.showTip(gV, TV.current)
        },
        onContextMenu: VV => {
          VV.preventDefault()
        },
        onClick: VV => {
          const XV = UV.current && VV.detail > 0;
          UV.current = !1, XV || TV.current && LV.attempt(gV, TV.current, !1)
        },
        children: [jV.badge && (0, bV.jsx)("span", {
          className: "BedwarsTileBadge",
          children: (0, bV.jsx)(EI.b, {
            text: jV.badge.text
          })
        }), (null === (pV = jV.bedwars) || void 0 === pV ? void 0 : pV.tiers) && (0, bV.jsx)(Eg.c, {
          owned: jV.bedwars.tiers.owned,
          total: jV.bedwars.tiers.total
        }), (0, bV.jsxs)("span", {
          className: "BedwarsTileArt",
          children: [jV.image && (0, bV.jsx)(CI, {
            item: jV
          }), (null !== (fV = jV.amount) && void 0 !== fV ? fV : 0) > 1 && (0, bV.jsx)("b", {
            className: "BedwarsTileAmount",
            children: jV.amount
          })]
        }), (0, bV.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, bV.jsx)(EI.b, {
            text: null !== (SV = jV.customTitle) && void 0 !== SV ? SV : gV
          })
        }), (0, bV.jsx)(Og, {
          item: jV,
          state: ZV,
          currency: cV
        })]
      })
    }
    var Kg = PV(36489),
      rg = PV(36479),
      Wg = PV(36484);

    function dg(VV) {
      let {
        currencyAmounts: XV,
        fx: PV,
        onFxEnd: tV
      } = VV;
      return (0, bV.jsx)("div", {
        className: "BedwarsShopWallet",
        children: XV && ag(Object.keys(XV)).map((VV => {
          const pV = XV[VV];
          return pV.hidden ? null : (0, bV.jsx)(ig, {
            currency: VV,
            info: pV,
            fx: PV.filter((XV => XV.currency === VV)),
            onFxEnd: tV
          }, VV)
        }))
      })
    }

    function ag(VV) {
      const XV = VV => {
        const XV = Wg.b.indexOf(VV);
        return -1 === XV ? Wg.b.length : XV
      };
      return [...VV].sort(((VV, PV) => XV(VV) - XV(PV)))
    }

    function ig(VV) {
      var XV;
      let {
        currency: PV,
        info: pV,
        fx: fV,
        onFxEnd: SV
      } = VV;
      const gV = (0, tV.useRef)(null),
        jV = (0, tV.useRef)(null);
      (0, rg.i)(PV, jV);
      const ZV = (0, rg.j)(PV, pV.amount),
        cV = null === (XV = fV.findLast((VV => null === VV.amount))) || void 0 === XV ? void 0 : XV.id;
      return (0, tV.useEffect)((() => {
        var VV;
        void 0 !== cV && (null === (VV = gV.current) || void 0 === VV || VV.animate([{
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
      }), [cV]), (0, bV.jsxs)("span", {
        ref: gV,
        className: IV()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === ZV
        }),
        title: PV,
        children: [(0, bV.jsx)(gg, {
          currency: pV,
          className: "BedwarsShopChipIcon",
          iconRef: jV
        }), (0, bV.jsx)("b", {
          children: (0, Kg.b)(ZV, 4)
        }), fV.map((VV => (0, bV.jsx)("i", {
          className: null === VV.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            SV(VV.id)
          },
          children: null !== VV.amount && `-${VV.amount}`
        }, VV.id)))]
      })
    }

    function zg(VV) {
      let {
        entry: XV,
        actions: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)(), {
        stat: pV,
        itemKey: fV,
        prices: jV,
        owned: ZV,
        item: cV,
        state: kV,
        currency: LV
      } = XV;
      return (0, bV.jsxs)("div", {
        className: "BedwarsBoardStat",
        children: [(0, bV.jsxs)("div", {
          className: "BedwarsBoardStatHead",
          children: [(0, bV.jsx)("span", {
            className: "BedwarsBoardStatArt",
            children: cV.image && (0, bV.jsx)(CI, {
              item: cV
            })
          }), (0, bV.jsx)("b", {
            children: tV(`bedwarsShop:${pV}`)
          }), "done" === kV && (0, bV.jsx)("em", {
            children: tV("bedwarsShop:max")
          })]
        }), (0, bV.jsx)("div", {
          className: "BedwarsBoardSteps",
          style: {
            "--bwSteps": jV.length
          },
          children: jV.map(((VV, XV) => {
            const tV = XV < ZV,
              pV = XV === ZV;
            return (0, bV.jsxs)("button", {
              type: "button",
              className: IV()("BedwarsBoardStep", {
                BedwarsBoardStepOwned: tV,
                [`BedwarsBoardStep-${kV}`]: pV
              }),
              disabled: !pV,
              onClick: VV => {
                PV.attempt(fV, VV.currentTarget, !1)
              },
              children: [(0, bV.jsx)("b", {
                children: (0, NV.U)(XV + 1)
              }), (0, bV.jsxs)("span", {
                className: "BedwarsBoardStepPrice",
                children: [tV && (0, bV.jsx)(SV.e, {
                  name: "check"
                }), !tV && LV && (0, bV.jsx)(gg, {
                  currency: LV,
                  className: "BedwarsBoardStepIcon"
                }), !tV && VV, pV && "short" === kV && (0, bV.jsx)(SV.e, {
                  name: "lock"
                })]
              })]
            }, XV)
          }))
        }), (0, bV.jsx)("div", {
          className: "BedwarsBoardStatText",
          children: (0, bV.jsx)(EI.b, {
            text: cV.description
          })
        })]
      })
    }
    const ug = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      vg = new Map([
        [sg.f, "shield-halved"],
        [sg.i, "gavel"],
        [sg.m, "hammer"]
      ]),
      Dg = ["upgrades", "luckyUpgrades"];

    function Bg(VV) {
      var XV, PV, pV;
      const {
        shopInfo: fV,
        selectedCategoryKey: ZV,
        selectCategory: kV,
        canAfford: LV,
        currencyAmounts: TV,
        awaitingPurchase: wV,
        message: nV,
        renderCategoryRows: eV,
        manageLobby: sV
      } = VV, {
        t: YV
      } = (0, gV.F)(), {
        isTouchScreen: UV
      } = (0, rV.k)(["isTouchScreen"]), CV = !0 === (null === (XV = (0, Cg.f)()) || void 0 === XV ? void 0 : XV.goldDot), lV = (0, tV.useContext)(Yg), EV = (0, oP.l)(cV.h) ? Ug.d : Ug.e, OV = (0, Ug.p)(fV, EV), FV = OV > EV.maxRows, KV = (0, tV.useRef)(null), WV = (0, tV.useRef)(0), [dV, aV] = (0, tV.useState)(null), [iV, zV] = (0, tV.useState)([]), [uV, vV] = (0, tV.useState)([]), DV = (0, Ug.h)(fV), BV = null === (PV = DV.find((VV => VV.categoryKey === ZV))) || void 0 === PV ? void 0 : PV.tab, QV = null === BV, oV = fV[ZV].items, hV = (0, Ug.i)(oV), qV = VV => LV(VV, (0, nI.b)(VV, null)), GV = VV => VV.currency ? null === TV || void 0 === TV ? void 0 : TV[VV.currency] : void 0, JV = (0, tV.useRef)({
        props: VV,
        items: oV,
        selectedTab: BV
      });
      JV.current = {
        props: VV,
        items: oV,
        selectedTab: BV
      }, (0, tV.useEffect)((() => {
        var VV;
        null === (VV = KV.current) || void 0 === VV || VV.scrollTo({
          top: 0
        }), aV(null)
      }), [ZV]);
      const NV = VV => {
          zV((XV => [...XV, VV]))
        },
        RV = {
          attempt: (VV, XV, PV) => {
            const {
              props: tV,
              items: pV,
              selectedTab: fV
            } = JV.current, IV = pV[VV];
            if (!IV) return !1;
            if (PV && tV.awaitingPurchase) return !0;
            const SV = (0, nI.b)(IV, null),
              gV = (0, Ug.w)(IV, tV.canAfford(IV, SV));
            if ("buy" !== gV) return XV.animate([{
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
            }), "short" === gV && IV.currency && NV({
              id: WV.current++,
              currency: IV.currency,
              amount: null
            }), !1;
            tV.buy(VV, IV), XV.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), IV.currency && SV > 0 && NV({
              id: WV.current++,
              currency: IV.currency,
              amount: SV
            });
            const jV = XV.querySelector(".BedwarsTileArt");
            if (jV && fV && !Dg.includes(fV)) {
              const VV = jV.getBoundingClientRect(),
                XV = Math.min(VV.width, VV.height),
                PV = {
                  id: WV.current++,
                  item: IV,
                  left: VV.left + (VV.width - XV) / 2,
                  top: VV.top + (VV.height - XV) / 2,
                  size: XV,
                  drop: window.innerHeight - VV.top
                };
              vV((VV => [...VV, PV]))
            }
            return !0
          },
          showTip: (VV, XV) => {
            if (null === VV || null === XV) return void aV(null);
            const PV = XV.getBoundingClientRect();
            aV({
              itemKey: VV,
              left: PV.left + PV.width / 2,
              top: PV.top,
              bottom: PV.bottom
            })
          }
        },
        MV = dV ? oV[dV.itemKey] : void 0,
        AV = {
          "--bwRows": Math.min(EV.maxRows, OV),
          "--bwCols": EV.columns,
          "--bwRepeat": "250ms"
        };
      return (0, bV.jsxs)("div", {
        className: IV()("BedwarsShopHost", {
          BedwarsShopTouch: UV,
          BedwarsShopScrolls: FV
        }),
        style: AV,
        onPointerDownCapture: () => {
          aV(null)
        },
        children: [(0, bV.jsxs)("div", {
          className: "BedwarsShop",
          children: [(0, bV.jsx)("div", {
            ref: lV,
            className: "BedwarsShopClose"
          }), (0, bV.jsxs)("header", {
            className: "BedwarsShopHead",
            children: [(0, bV.jsxs)("nav", {
              className: "BedwarsShopTabs",
              "data-pad-tabs": "2",
              children: [DV.map((VV => {
                var XV, PV;
                let {
                  categoryKey: tV,
                  tab: pV
                } = VV;
                const gV = tV === ZV,
                  cV = YV(null === pV ? null !== (XV = fV[tV].customTitle) && void 0 !== XV ? XV : tV : `bedwarsShop:${pV}`);
                return (0, bV.jsxs)("button", {
                  type: "button",
                  className: IV()("BedwarsShopTab", {
                    BedwarsShopTabSelected: gV
                  }),
                  "aria-label": cV,
                  title: cV,
                  "aria-pressed": gV,
                  "data-pad-tab": !0,
                  "data-pad-selected": gV ? "true" : void 0,
                  "data-pad-default-focus": gV && (0, dI.g)(tV) || void 0,
                  onClick: () => {
                    kV(tV)
                  },
                  children: [(0, bV.jsx)(SV.e, {
                    name: null === pV ? null !== (PV = vg.get(tV)) && void 0 !== PV ? PV : "list" : ug[pV]
                  }), "quickBuy" === pV && !gV && CV && (0, bV.jsx)(jV.d, {
                    gold: !0,
                    top: "-6px",
                    right: "-6px"
                  })]
                }, tV)
              })), sV && (0, bV.jsx)("button", {
                type: "button",
                className: "BedwarsShopTab",
                "aria-label": YV("lobbyManageEntry:manageLobby"),
                title: YV("lobbyManageEntry:manageLobby"),
                onClick: sV,
                "data-pad-destructive": !0,
                children: (0, bV.jsx)(SV.e, {
                  name: "users-gear"
                })
              })]
            }), (0, bV.jsx)(dg, {
              currencyAmounts: TV,
              fx: iV,
              onFxEnd: VV => {
                zV((XV => XV.filter((XV => XV.id !== VV))))
              }
            })]
          }), (0, bV.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, bV.jsx)("div", {
              ref: KV,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                aV(null)
              },
              children: (0, bV.jsxs)("div", {
                className: IV()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: hV.length > 0
                }),
                children: [QV && (0, bV.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: eV()
                }), hV.length > 0 && (0, bV.jsx)("div", {
                  className: "BedwarsBoard",
                  style: {
                    "--bwStats": hV.length
                  },
                  children: hV.map((VV => {
                    const XV = oV[VV.itemKey];
                    return (0, bV.jsx)(zg, {
                      entry: {
                        ...VV,
                        item: XV,
                        state: (0, Ug.w)(XV, qV(XV)),
                        currency: GV(XV)
                      },
                      actions: RV
                    }, VV.itemKey)
                  }))
                }), hV.length > 0 && (0, bV.jsx)("div", {
                  className: "BedwarsBoardLabel",
                  children: YV("bedwarsShop:teamUpgrades")
                }), !QV && (0, bV.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, Ug.v)(oV).map((VV => {
                    const XV = oV[VV];
                    return (0, bV.jsx)(Fg, {
                      itemKey: VV,
                      item: XV,
                      state: (0, Ug.w)(XV, qV(XV)),
                      currency: GV(XV),
                      waiting: wV,
                      actions: RV
                    }, VV)
                  }))
                })]
              })
            }), (0, bV.jsx)(lg, {
              scrollerRef: KV
            })]
          }), nV]
        }), dV && MV && (0, bV.jsxs)("div", {
          className: IV()("BedwarsShopTip", {
            BedwarsShopTipBelow: dV.top < 120
          }),
          style: {
            left: dV.left,
            top: dV.top < 120 ? dV.bottom : dV.top
          },
          children: [(0, bV.jsx)("b", {
            children: (0, bV.jsx)(EI.b, {
              text: null !== (pV = MV.customTitle) && void 0 !== pV ? pV : dV.itemKey
            })
          }), (0, bV.jsx)(EI.b, {
            text: MV.description
          })]
        }), uV.map((VV => (0, bV.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: VV.left,
            top: VV.top,
            width: VV.size,
            height: VV.size,
            "--bwDrop": `${VV.drop}px`
          },
          onAnimationEnd: () => {
            vV((XV => XV.filter((XV => XV.id !== VV.id))))
          },
          children: VV.item.image && (0, bV.jsx)(CI, {
            item: VV.item
          })
        }, VV.id)))]
      })
    }

    function Qg(VV) {
      let {
        currency: XV,
        info: PV,
        smaller: pV,
        show: fV
      } = VV;
      const SV = (0, tV.useRef)(null);
      (0, rg.i)(XV, SV, fV);
      const gV = (0, rg.j)(XV, PV.amount);
      return (0, bV.jsxs)("div", {
        className: IV()("ShopCurrencyDiv", {
          SmallText: pV
        }),
        children: [(0, bV.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, bV.jsx)("div", {
            ref: SV,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: PV.iconColour
            },
            children: (0, bV.jsx)(Sg, {
              iconName: PV.icon
            })
          }), "\xa0", (0, Kg.b)(gV, 6)]
        }), void 0 !== PV.subtext && PV.subtext.length > 0 && (0, bV.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, bV.jsx)(EI.b, {
            text: PV.subtext
          })
        })]
      })
    }
    class og {
      constructor(VV) {
        this.info = VV
      }
      static fromShopInfo(VV) {
        const XV = {};
        for (const PV in VV) {
          const tV = !0 === VV[PV].redDot && !0 !== VV[PV].forceRemoveRedDot;
          XV[PV] = {
            redDot: tV,
            items: {}
          };
          for (const pV in VV[PV].items) {
            const tV = VV[PV].items[pV],
              fV = !0 === tV.redDot && !0 !== tV.forceRemoveRedDot;
            XV[PV].items[pV] = {
              redDot: fV
            }
          }
        }
        return new og(XV)
      }
      anyCategoryHasRedDots() {
        for (const VV in this.info)
          if (this.categoryHasRedDot(VV)) return !0;
        return !1
      }
      doesCategoryExist(VV) {
        return !(0, vP.K)(this.info[VV])
      }
      categoryHasRedDot(VV) {
        return !0 === this.info[VV].redDot
      }
      updateCategoryRedDot(VV, XV) {
        this.info[VV].redDot = XV
      }
      doesItemExist(VV, XV) {
        return this.doesCategoryExist(VV) && !(0, vP.K)(this.info[VV].items[XV])
      }
      itemHasRedDot(VV, XV) {
        return !0 === this.info[VV].items[XV].redDot
      }
      updateItemRedDot(VV, XV, PV) {
        this.info[VV].items[XV].redDot = PV
      }
      shallowCopy() {
        return new og(this.info)
      }
    }

    function hg(VV, XV) {
      return `${VV}\x1f${XV}`
    }

    function qg(VV, XV, PV) {
      const tV = og.fromShopInfo(VV);
      for (const SV in VV) {
        var pV;
        if (PV.doesCategoryExist(SV)) {
          (null === (pV = XV[SV]) || void 0 === pV ? void 0 : pV.redDot) === VV[SV].redDot && tV.updateCategoryRedDot(SV, PV.categoryHasRedDot(SV));
          for (const pV in VV[SV].items) {
            var fV, IV;
            PV.doesItemExist(SV, pV) && ((null === (fV = XV[SV]) || void 0 === fV || null === (IV = fV.items[pV]) || void 0 === IV ? void 0 : IV.redDot) === VV[SV].items[pV].redDot && tV.updateItemRedDot(SV, pV, PV.itemHasRedDot(SV, pV)))
          }
        }
      }
      return tV
    }

    function Gg(VV, XV, PV, tV, pV) {
      if (null !== XV && !tV) return XV;
      if (null === PV || !VV[PV] || pV && !tV) {
        const XV = (0, Ug.j)(VV);
        return XV.length > 0 ? XV[0] : null
      }
      return PV
    }

    function Jg(VV, XV, PV) {
      if ((0, vP.K)(VV) || 0 === Object.keys(VV).length) return {
        shopInfo: {},
        redDotInfo: og.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: tV,
        autoSelectCategory: pV
      } = function(VV) {
        const XV = iV.siteUsedData[iV.siteUsed].adConfig.showRewardedAds,
          PV = {};
        let tV = null;
        for (const pV in VV) {
          const fV = VV[pV],
            IV = {};
          let SV = !1;
          for (const VV in fV.items) {
            const PV = fV.items[VV];
            (0, nI.i)(PV, XV) && (IV[VV] = PV, SV = !0)
          }
          SV && (PV[pV] = {
            ...fV,
            items: IV
          }, !0 === fV.autoSelectCategory && (tV = pV))
        }
        return {
          shopInfo: PV,
          autoSelectCategory: tV
        }
      }(VV);
      return {
        shopInfo: tV,
        redDotInfo: qg(tV, XV.shopInfo, XV.redDotInfo),
        selectedCategoryKey: Gg(tV, pV, XV.selectedCategoryKey, PV, (0, Ug.l)(tV) && !(0, Ug.l)(XV.shopInfo))
      }
    }

    function Ng(VV, XV, PV, tV, pV) {
      const fV = {},
        IV = (VV, XV, IV, SV) => {
          var gV, jV;
          const ZV = hg(VV, XV),
            cV = null !== (gV = PV[ZV]) && void 0 !== gV ? gV : PV[XV];
          if (null !== (jV = SV.userInput) && void 0 !== jV && jV.type) switch (SV.userInput.type) {
            case "dropdown": {
              var bV;
              const VV = !cV || !SV.userInput.dropdownOptions.some((VV => (0, nI.e)(VV) === cV)),
                XV = SV.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === IV || void 0 === IV || null === (bV = IV.userInput) || void 0 === bV ? void 0 : bV.type) || JSON.stringify(IV.userInput.dropdownOptions) !== JSON.stringify(SV.userInput.dropdownOptions)),
                PV = SV.userInput,
                tV = !(0, vP.K)(PV.initialValue) && PV.dropdownOptions.some((VV => (0, nI.e)(VV) === PV.initialValue));
              var kV;
              if (VV || XV)
                if (tV) fV[ZV] = null !== (kV = SV.userInput.initialValue) && void 0 !== kV ? kV : null;
                else SV.userInput.dropdownOptions.length > 0 ? fV[ZV] = (0, nI.e)(SV.userInput.dropdownOptions[0]) : fV[ZV] = null;
              else fV[ZV] = cV;
              return
            }
            case "text":
            case "number":
              var LV, TV, wV;
              if ((null === IV || void 0 === IV ? void 0 : IV.userInput) !== SV.userInput) fV[ZV] = null !== (LV = null !== (TV = SV.userInput.initialValue) && void 0 !== TV ? TV : cV) && void 0 !== LV ? LV : "";
              else fV[ZV] = null !== (wV = null !== cV && void 0 !== cV ? cV : SV.userInput.initialValue) && void 0 !== wV ? wV : "";
              return;
            case "color":
              var nV, eV, sV;
              if ((null === IV || void 0 === IV ? void 0 : IV.userInput) !== SV.userInput) fV[ZV] = null !== (nV = null !== (eV = SV.userInput.initialValue) && void 0 !== eV ? eV : cV) && void 0 !== nV ? nV : "#000000";
              else fV[ZV] = null !== (sV = null !== cV && void 0 !== cV ? cV : SV.userInput.initialValue) && void 0 !== sV ? sV : "#000000";
              return;
            case "player": {
              const VV = (0, nI.h)(tV, pV, SV.userInput);
              return void(cV && VV.includes(cV) ? fV[ZV] = cV : fV[ZV] = VV.length > 0 ? VV[0] : null)
            }
          }
        };
      for (const gV in VV)
        for (const PV in VV[gV].items) {
          var SV;
          const tV = VV[gV].items[PV];
          IV(gV, PV, null === (SV = XV[gV]) || void 0 === SV ? void 0 : SV.items[PV], tV)
        }
      return fV
    }
    const Rg = (0, tV.memo)((function(VV) {
      let {
        show: XV
      } = VV;
      const PV = (0, PP.d)("players", xg),
        pV = (0, PP.d)("players", Hg),
        fV = (0, aI.c)(),
        [SV, gV] = (0, tV.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: og.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        cV = (0, tV.useRef)(""),
        kV = (0, tV.useRef)(null),
        TV = (0, tV.useRef)(0),
        wV = (0, tV.useRef)(void 0),
        nV = (0, tV.useRef)(null),
        eV = (0, tV.useRef)(SV),
        YV = (0, tV.useRef)(null),
        UV = (0, tV.useRef)(!1),
        lV = SV.redDotInfo.anyCategoryHasRedDots(),
        [EV, OV] = (0, tV.useState)(null),
        FV = (0, tV.useRef)(!1);
      let KV = !1,
        WV = 0,
        dV = 0;
      if (SV.currencyAmounts) {
        for (const VV in SV.currencyAmounts) {
          var aV;
          const XV = SV.currencyAmounts[VV];
          XV.hidden || (WV++, (null === (aV = XV.subtext) || void 0 === aV ? void 0 : aV.length) > 0 && dV++)
        }
        KV = WV + dV > 4
      }(0, tV.useEffect)((() => {
        DP.j.mZ("showShopIconRedDot", lV, !0)
      }), [lV]), (0, tV.useEffect)((() => {
        CV.gameBridge.send("setShopOpen", XV), XV || (clearTimeout(wV.current), gV((VV => VV.awaitingPurchase ? {
          ...VV,
          awaitingPurchase: !1
        } : VV)))
      }), [XV]), (0, tV.useEffect)((() => () => {
        CV.gameBridge.send("setShopOpen", !1), clearTimeout(wV.current)
      }), []), (0, tV.useEffect)((() => {
        var VV;
        eV.current = SV, (0, Cg.e)((null !== (VV = YV.current) && void 0 !== VV ? VV : SV).shopInfo, SV.currencyAmounts)
      }), [SV]), (0, tV.useEffect)((() => {
        if (null === EV) return;
        return (0, WI.d)("pointerdown", (VV => {
          const XV = VV.target;
          null !== XV && void 0 !== XV && XV.closest(".ShopItem") || OV(null)
        }))
      }), [EV]);
      const iV = VV => {
          gV((XV => ({
            ...XV,
            ...VV
          })))
        },
        zV = VV => {
          var XV;
          clearTimeout(null === (XV = SV.onBoughtInfo) || void 0 === XV ? void 0 : XV.timeout);
          const PV = setTimeout((() => {
            iV({
              onBoughtInfo: null
            })
          }), zI.e);
          cV.current = VV, iV({
            onBoughtInfo: {
              text: VV,
              timeout: PV,
              categoryKey: kV.current
            }
          })
        },
        uV = VV => {
          const XV = Jg(VV, SV, !0);
          return (0 === Object.keys(XV.shopInfo).length || UV.current && !(0, Ug.l)(XV.shopInfo)) && rV.b.set({
            openEverythingMenuName: null
          }), {
            ...XV,
            userInputsPerItem: Ng(XV.shopInfo, SV.shopInfo, SV.userInputsPerItem, PV, pV)
          }
        },
        vV = () => {
          var VV;
          return null !== (VV = YV.current) && void 0 !== VV ? VV : SV
        },
        DV = VV => {
          const XV = vV(),
            PV = Jg(VV, XV, !1);
          YV.current = PV, (0, Cg.e)(PV.shopInfo, eV.current.currencyAmounts);
          const tV = PV.redDotInfo.anyCategoryHasRedDots();
          tV !== XV.redDotInfo.anyCategoryHasRedDots() && DP.j.mZ("showShopIconRedDot", tV, !0)
        },
        BV = () => {
          const VV = YV.current;
          null !== VV && (YV.current = null, gV((XV => {
            const tV = Ng(VV.shopInfo, XV.shopInfo, XV.userInputsPerItem, PV, pV);
            return {
              ...XV,
              ...VV,
              userInputsPerItem: tV
            }
          })))
        },
        QV = (VV, XV, PV) => {
          const tV = SV.selectedCategoryKey,
            pV = hg(tV, VV),
            fV = null !== PV && void 0 !== PV ? PV : SV.userInputsPerItem[pV],
            IV = {
              categoryKey: tV,
              itemKey: VV,
              userInput: fV
            };
          if (kV.current = tV, XV.isRewardedAd) {
            if (Date.now() - TV.current < 5e3) return;
            (0, DX.bb)((() => {
              var PV, tV, fV;
              console.log("bought rewarded ad");
              const SV = YV.current,
                gV = (null !== SV && void 0 !== SV ? SV : eV.current).shopInfo,
                jV = IV.categoryKey ? null === (PV = gV[IV.categoryKey]) || void 0 === PV ? void 0 : PV.items[VV] : null;
              if (!jV || !jV.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (tV = XV.userInput) || void 0 === tV ? void 0 : tV.type) === (null === jV || void 0 === jV || null === (fV = jV.userInput) || void 0 === fV ? void 0 : fV.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: ZV,
                userInputsPerItem: cV
              } = eV.current, bV = qV.current;
              IV.userInput = (null === SV ? cV : Ng(SV.shopInfo, ZV, cV, bV.playerIds, bV.localPlayerId))[pV], CV.gameBridge.send("buyShopItem", IV), XV.onBoughtMessage && zV(XV.onBoughtMessage)
            })), TV.current = Date.now()
          } else {
            CV.gameBridge.send("buyShopItem", IV), iV({
              awaitingPurchase: !0
            }), clearTimeout(wV.current), wV.current = setTimeout((() => {
              nV.current = null, iV({
                awaitingPurchase: !1
              })
            }), 1e3);
            const VV = (0, nI.b)(XV, fV);
            if (nV.current = null, !isNaN(VV) && (0, zI.l)(SV.currencyAmounts, XV.currency)) {
              0 !== VV && (nV.current = {
                currency: XV.currency,
                amountBefore: SV.currencyAmounts[XV.currency].amount
              });
              const PV = {
                ...SV.currencyAmounts
              };
              PV[XV.currency].amount -= VV, iV({
                currencyAmounts: PV
              })
            }
            XV.onBoughtMessage && zV(XV.onBoughtMessage)
          }
        },
        oV = (VV, XV) => {
          if (null === XV || !VV.shopInfo[XV]) return VV;
          let PV = VV.redDotInfo;
          return PV.categoryHasRedDot(XV) && (PV.updateCategoryRedDot(XV, !1), PV = PV.shallowCopy()), {
            ...VV,
            selectedCategoryKey: XV,
            redDotInfo: PV
          }
        },
        hV = VV => {
          BV(), gV((XV => oV(XV, VV)))
        };
      (0, ZP.f)(dI.k, (() => {
        BV(), gV((VV => {
          const XV = (0, dI.n)((0, Ug.j)(VV.shopInfo), VV.selectedCategoryKey, (XV => (0, dI.j)(VV.shopInfo[XV].items)));
          return XV === VV.selectedCategoryKey ? VV : oV(VV, XV)
        }))
      })), (0, ZP.f)("showShopFromServer", (VV => {
        let {
          toggle: PV,
          uV: tV
        } = VV;
        const pV = 0 !== Object.keys(vV().shopInfo).length;
        tV && hV(tV), !pV || PV && XV ? rV.b.set({
          openEverythingMenuName: null
        }) : rV.b.set({
          openEverythingMenuName: BX.m.SHOP
        })
      })), (0, ZP.f)(zI.o, (VV => {
        hV(VV), rV.b.set({
          openEverythingMenuName: BX.m.SHOP
        })
      })), (0, ZP.f)("closeShopOnDamaged", (() => {
        XV && rV.b.set({
          openEverythingMenuName: null
        })
      })), (0, ZP.f)("overShopInfo", (VV => {
        zV(VV)
      })), (0, sV.g)("currencyAmounts", (VV => {
        var XV;
        const PV = nV.current;
        PV && (null === VV || void 0 === VV || null === (XV = VV[PV.currency]) || void 0 === XV ? void 0 : XV.amount) === PV.amountBefore ? iV({
          currencyAmounts: VV
        }) : (nV.current = null, iV({
          currencyAmounts: VV,
          awaitingPurchase: !1
        }))
      })), (0, sV.g)("shopInfo", (VV => {
        XV ? iV({
          ...uV(VV),
          awaitingPurchase: !1
        }) : DV(VV)
      })), (0, tV.useLayoutEffect)((() => {
        XV && (UV.current = (0, Ug.l)(vV().shopInfo), BV())
      }), [XV]);
      const qV = (0, tV.useRef)({
        playerIds: PV,
        localPlayerId: pV
      });
      (0, tV.useEffect)((() => {
        qV.current.playerIds === PV && qV.current.localPlayerId === pV || (qV.current = {
          playerIds: PV,
          localPlayerId: pV
        }, XV ? gV((VV => {
          const XV = uV(VV.shopInfo);
          return {
            ...VV,
            ...XV
          }
        })) : DV(vV().shopInfo))
      }), [PV, pV]);
      const GV = SV.selectedCategoryKey,
        JV = (0, uS.g)(),
        RV = (VV, XV) => (0, zI.h)(SV.currencyAmounts, VV, XV),
        MV = (VV, XV) => {
          var PV, tV, pV;
          const fV = hg(GV, VV),
            gV = SV.shopInfo[GV].items[VV],
            cV = JV ? gV : function(VV) {
              var XV, PV, tV, pV, fV;
              const IV = VV.ifHyperRankUnsold;
              if (!IV) return VV;
              return {
                ...VV,
                canBuy: null !== (XV = IV.canBuy) && void 0 !== XV ? XV : VV.canBuy,
                buyButtonText: null !== (PV = IV.buyButtonText) && void 0 !== PV ? PV : VV.buyButtonText,
                customTitle: null !== (tV = IV.customTitle) && void 0 !== tV ? tV : VV.customTitle,
                description: null !== (pV = IV.description) && void 0 !== pV ? pV : VV.description,
                hidden: null !== (fV = IV.hidden) && void 0 !== fV ? fV : VV.hidden
              }
            }(gV);
          if (cV.hidden) return null;
          const kV = SV.userInputsPerItem[fV],
            LV = (0, nI.b)(cV, kV),
            TV = RV(cV, LV),
            wV = cV.enchant,
            nV = wV ? (0, NV.Cb)(null !== (PV = cV.customTitle) && void 0 !== PV ? PV : VV, {
              colour: NV.vb[wV.tier]
            }) : null !== (tV = cV.customTitle) && void 0 !== tV ? tV : VV,
            eV = XV => {
              const PV = null !== XV && void 0 !== XV ? XV : kV,
                tV = void 0 !== XV ? (0, nI.b)(cV, XV) : LV;
              RV(cV, tV) && null !== PV && QV(VV, cV, XV);
              let pV = SV.redDotInfo;
              pV.itemHasRedDot(GV, VV) && (pV.updateItemRedDot(GV, VV, !1), pV = pV.shallowCopy()), iV({
                redDotInfo: pV
              })
            };
          return cV.hyperRankOffer && !cV.userInput ? (0, bV.jsx)(KI, {
            title: nV,
            buttonText: cV.buyButtonText,
            onClick: () => {
              eV()
            }
          }, fV) : (0, bV.jsxs)("div", {
            className: IV()("ShopItem", {
              ShopItemNoInput: !cV.userInput,
              ShopItemNoInputCanBuy: !cV.userInput && TV,
              ShopItemNoInputSelected: cV.isSelected,
              ShopItemEnchant: !!wV
            }),
            "data-pad-focusable": !cV.userInput || void 0,
            "data-pad-unavailable": !cV.userInput && !TV || void 0,
            "data-pad-repeat": null !== (pV = (0, dI.e)(cV)) && void 0 !== pV ? pV : void 0,
            "data-pad-repeat-wait": SV.awaitingPurchase || void 0,
            onClick: () => {
              if (wV && FV.current) {
                if (EV !== fV) return void OV(fV);
                OV(null)
              }
              cV.userInput || eV()
            },
            onPointerDown: VV => {
              wV && (FV.current = (0, sI.p)(VV))
            },
            onPointerEnter: VV => {
              wV && !(0, sI.p)(VV) && OV(fV)
            },
            onPointerLeave: VV => {
              wV && !(0, sI.p)(VV) && OV((VV => VV === fV ? null : VV))
            },
            style: {
              zIndex: Object.keys(SV.shopInfo[GV].items).length - XV
            },
            children: [SV.redDotInfo.itemHasRedDot(GV, VV) && (0, bV.jsx)(jV.d, {
              top: "-6px",
              right: "-6px"
            }), cV.badge && (0, bV.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, bV.jsx)("div", {
                className: IV()("ShopBadgeMain", cV.badge.type),
                children: (0, bV.jsx)(EI.b, {
                  text: cV.badge.text
                })
              })
            }), (0, bV.jsx)("div", {
              className: "ShopItemLeft",
              children: cV.image && (0, bV.jsx)(CI, {
                item: cV,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, bV.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, bV.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, bV.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, bV.jsx)(EI.b, {
                    text: nV
                  })
                }), (0, bV.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, bV.jsx)(EI.b, {
                    text: cV.description
                  })
                })]
              }), cV.userInput && (0, bV.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: VV => {
                  VV.stopPropagation()
                },
                children: [(0, bV.jsx)(Ag, {
                  item: cV,
                  currInput: kV,
                  updateInput: XV => {
                    ((VV, XV, PV) => {
                      const tV = hg(VV, XV),
                        pV = {
                          ...SV.userInputsPerItem
                        };
                      pV[tV] = PV, iV({
                        userInputsPerItem: pV
                      })
                    })(GV, VV, XV)
                  },
                  onSubmit: VV => {
                    eV(VV)
                  }
                }), ("dropdown" !== cV.userInput.type || !cV.userInput.autoSubmit) && (0, bV.jsx)(ZV.d, {
                  className: "ItemCostButton",
                  disabled: !TV && null !== kV,
                  onClick: () => {
                    eV()
                  },
                  children: (0, bV.jsx)(Mg, {
                    item: cV,
                    cost: LV,
                    currencyAmounts: SV.currencyAmounts
                  })
                })]
              })]
            }), !cV.userInput && (0, bV.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, bV.jsx)(Mg, {
                item: cV,
                cost: LV,
                currencyAmounts: SV.currencyAmounts
              })
            }), wV && EV === fV && (0, bV.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, bV.jsx)(EI.b, {
                text: nV
              }), (0, bV.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, bV.jsx)(EI.b, {
                  text: (0, eI.e)("", wV.enchantments, wV.enchantmentData)
                })
              })]
            })]
          }, fV)
        },
        AV = function(VV) {
          for (const XV in VV)
            if (VV[XV].smp) return !0;
          return !1
        }(SV.shopInfo),
        yV = HI(SV.shopInfo, GV),
        xV = function(VV, XV) {
          var PV;
          return !!XV && !(null === (PV = VV[XV]) || void 0 === PV || !PV.loadout)
        }(SV.shopInfo, GV),
        HV = () => {
          (0, iI.g)({
            page: (0, iI.d)(),
            source: "shop"
          })
        },
        mV = (0, Ug.l)(SV.shopInfo),
        VX = () => {
          var VV, PV;
          return (0, bV.jsxs)(bV.Fragment, {
            children: [(null === (VV = SV.shopInfo[GV]) || void 0 === VV ? void 0 : VV.description) && (0, bV.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, bV.jsx)(EI.b, {
                text: SV.shopInfo[GV].description
              })
            }), XV && (0, bV.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, zI.q)(null === (PV = SV.shopInfo[GV]) || void 0 === PV ? void 0 : PV.items).map(((VV, XV) => MV(VV, XV)))
            })]
          })
        },
        XX = (0, bV.jsx)("div", {
          className: IV()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== SV.onBoughtInfo
          }),
          children: (0, bV.jsx)(EI.b, {
            text: cV.current
          })
        });
      return (0, bV.jsxs)(TI.e, {
        className: "Menu ShopBody",
        show: XV,
        children: [mV && XV && SV.shopInfo[GV] && (0, bV.jsx)(Bg, {
          shopInfo: SV.shopInfo,
          selectedCategoryKey: GV,
          selectCategory: hV,
          buy: QV,
          canAfford: RV,
          currencyAmounts: SV.currencyAmounts,
          awaitingPurchase: SV.awaitingPurchase,
          message: XX,
          renderCategoryRows: VX,
          manageLobby: fV ? HV : null
        }), 0 !== Object.keys(SV.shopInfo).length && !mV && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, bV.jsx)(LV, {
              items: mS(SV.shopInfo).map((VV => {
                var XV;
                return VV === yS ? {
                  id: VV,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: VV,
                  title: null !== (XV = SV.shopInfo[VV].customTitle) && void 0 !== XV ? XV : VV,
                  redDot: SV.redDotInfo.categoryHasRedDot(VV)
                }
              })),
              link: fV ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: HV
              } : void 0,
              selectedItemId: xV ? yS : GV,
              onClick: VV => {
                VV !== yS ? hV(VV) : xV || hV(xS(SV.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, dI.g)(GV)
            }), (0, bV.jsx)("div", {
              className: "MenuSideBarFooter",
              children: SV.currencyAmounts && Object.keys(SV.currencyAmounts).map((VV => {
                const PV = SV.currencyAmounts[VV];
                return PV.hidden ? null : (0, bV.jsx)(Qg, {
                  currency: VV,
                  info: PV,
                  smaller: KV,
                  show: XV
                }, VV)
              }))
            })]
          }), (0, bV.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [AV && (0, bV.jsx)(RS, {
              show: XV,
              shopInfo: SV.shopInfo,
              selectedCategoryKey: GV,
              buy: (VV, XV, PV) => {
                QV(VV, XV, PV)
              },
              canAfford: RV,
              message: SV.onBoughtInfo
            }), xV && XV && (0, bV.jsxs)(bV.Fragment, {
              children: [XX, (0, bV.jsx)(kg, {
                shopInfo: SV.shopInfo,
                selectedCategoryKey: GV,
                selectCategory: hV,
                buy: QV,
                canAfford: RV,
                currencyAmounts: SV.currencyAmounts
              })]
            }), null === yV && !xV && (0, bV.jsxs)(bV.Fragment, {
              children: [XX, (0, bV.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, bV.jsx)("div", {
                  className: "ShopItemsInner",
                  children: VX()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Mg(VV) {
      let {
        item: XV,
        cost: PV,
        currencyAmounts: tV
      } = VV;
      const pV = !isNaN(PV) && 0 !== PV && (0, zI.l)(tV, XV.currency);
      let fV = null;
      return XV.buyButtonText ? fV = XV.buyButtonText : pV ? (fV = PV, XV.sell && (fV = -1 * PV), fV = fV.toString()) : 0 === PV ? fV = "Free" : XV.isRewardedAd && (fV = "Watch ad"), (0, vP.K)(fV) || " " === fV ? null : (0, bV.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [pV && (0, bV.jsx)("div", {
          style: {
            color: tV[XV.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, bV.jsx)(Sg, {
            iconName: tV[XV.currency].icon
          })
        }), (0, bV.jsx)("div", {
          className: "BuyItemCost",
          children: (0, bV.jsx)(EI.b, {
            text: fV
          })
        })]
      })
    }

    function Ag(VV) {
      let {
        item: XV,
        currInput: PV,
        updateInput: pV,
        onSubmit: fV
      } = VV;
      const {
        t: IV
      } = (0, gV.F)(), SV = (0, tV.useRef)(null);
      if ((0, tV.useEffect)((() => {
          const VV = SV.current;
          VV && VV.value !== PV && document.activeElement !== VV && (VV.value = null !== PV && void 0 !== PV ? PV : "")
        }), [PV]), !XV.userInput) return null;
      let jV = XV.userInput;
      if (UV.featureFlags.sanitizeShopInput && "text" === XV.userInput.type && (jV = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === jV.type || "number" === jV.type) {
        var ZV, cV;
        console.assert(void 0 !== PV, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(XV)}`);
        const VV = "text" === jV.type && jV.wordCharsOnly;
        return (0, bV.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, bV.jsx)(OV.c, {
            className: "ShopItemUserInputText",
            placeholderText: IV(jV.placeholderText),
            defaultValue: PV,
            domRef: SV,
            onValueChange: (XV, PV) => {
              !0 === VV && (XV = (0, Gp.cb)(XV)), SV.current.value = XV, pV(XV)
            },
            onEnter: fV,
            type: jV.type
          }, (null !== (ZV = jV.initialValue) && void 0 !== ZV ? ZV : "") + (null !== (cV = jV.placeholderText) && void 0 !== cV ? cV : ""))
        })
      }
      if ("dropdown" === jV.type) {
        console.assert(void 0 !== PV, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(XV)}`);
        const VV = jV.autoSubmit;
        return (0, bV.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, bV.jsx)(VP.c, {
            revealOnOpen: !0,
            options: jV.dropdownOptions.map((VV => (0, nI.e)(VV))),
            value: PV,
            onChange: XV => {
              let {
                value: PV
              } = XV;
              pV(PV), VV && fV(PV)
            }
          })
        })
      }
      return "player" === jV.type ? (0, bV.jsx)(yg, {
        userInput: jV,
        currInput: PV,
        updateInput: pV
      }) : "color" === jV.type ? (0, bV.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, bV.jsx)("input", {
          type: "color",
          value: PV,
          onChange: VV => {
            pV(VV.target.value)
          }
        })
      }) : null
    }

    function yg(VV) {
      let {
        userInput: XV,
        currInput: PV,
        updateInput: tV
      } = VV;
      const pV = (0, PP.h)("players"),
        fV = (0, PP.h)("hiddenPlayerNames"),
        IV = (0, nI.h)(pV.ids, pV.localId, XV);
      return (0, bV.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, bV.jsx)(VP.c, {
          revealOnOpen: !0,
          options: IV.map((VV => {
            const {
              name: XV
            } = pV.byId[VV];
            return {
              value: VV,
              label: null === XV ? "" : (0, rI.g)(XV, fV)
            }
          })),
          value: PV,
          onChange: VV => {
            let {
              value: XV
            } = VV;
            tV(XV)
          }
        })
      })
    }

    function xg(VV) {
      let {
        ids: XV
      } = VV;
      return XV
    }

    function Hg(VV) {
      let {
        localId: XV
      } = VV;
      return XV
    }
    var mg = PV(1949);
    const Vj = (0, PV(1682).l)((VV => VV.PadLobbyShortcuts)),
      Xj = (0, tV.lazy)((() => Promise.resolve().then((() => PV(6012))).then((VV => ({
        default: VV.Lobbyleaderboard
      }))))),
      Pj = (0, tV.lazy)((() => PV.e(270).then((() => PV(44174))).then((VV => ({
        default: VV.LobbyManageView
      })))));

    function tj(VV) {
      let {
        show: XV
      } = VV;
      return XV ? (0, bV.jsx)(pj, {}) : null
    }

    function pj() {
      const VV = (0, aI.c)();
      return (0, bV.jsxs)(bV.Fragment, {
        children: [(0, bV.jsx)(Vj, {}), (0, bV.jsxs)(tV.Suspense, {
          fallback: (0, bV.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, bV.jsx)(FV.d, {})
          }),
          children: [VV && (0, bV.jsx)(Pj, {
            leaderboard: (0, bV.jsx)(Xj, {})
          }), !VV && (0, bV.jsx)(Xj, {})]
        })]
      })
    }
    var fj = PV(1845),
      Ij = PV(3601),
      Sj = PV(4753),
      gj = PV(3997),
      jj = PV(1740),
      Zj = PV(4682),
      cj = PV(4694),
      bj = PV(4831),
      kj = PV(3432);
    const Lj = "storeRecentGiftRecipients",
      Tj = new Map;

    function wj() {
      try {
        const VV = sP.l.getItem(Lj);
        return Array.isArray(VV) ? VV.filter((VV => "string" === typeof(null === VV || void 0 === VV ? void 0 : VV.name) && VV.name.length > 0)).map((VV => ({
          name: VV.name,
          cosmetics: VV.cosmetics && "object" === typeof VV.cosmetics ? VV.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function nj(VV, XV) {
      var PV;
      const [pV, fV] = (0, tV.useState)(""), [IV, SV] = (0, tV.useState)("search"), [gV, jV] = (0, tV.useState)(null), [ZV, cV] = (0, tV.useState)(null), bV = (0, tV.useRef)(null), kV = (0, tV.useRef)(null);
      (0, tV.useEffect)((() => () => {
        bV.current && clearTimeout(bV.current)
      }), []), (0, tV.useEffect)((() => {
        XV || wV()
      }), [XV]);
      const LV = null !== (PV = null === gV || void 0 === gV ? void 0 : gV.name) && void 0 !== PV ? PV : null;

      function TV() {
        bV.current && (clearTimeout(bV.current), bV.current = null)
      }

      function wV() {
        TV(), fV(""), SV("search"), jV(null)
      }(0, tV.useEffect)((() => {
        if (null === LV || VV === zV.NULL_USER_CONTEXT) return;
        const XV = LV.toLowerCase();
        if (XV === VV.getPlayerName().toLowerCase()) return void cV({
          name: LV,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const PV = Tj.get(XV);
        if (PV) return void cV({
          name: LV,
          result: PV
        });
        let tV = !1;
        return async function(VV, XV) {
          try {
            const PV = await (0, zV.postJsonWithMetricsCookiesAndJsonResponse)(`${vX.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: XV
            }, {
              retries: 1
            }, VV.getMetricsCookies());
            if ("boolean" !== typeof(null === PV || void 0 === PV ? void 0 : PV.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(PV)}`);
            return PV
          } catch (PV) {
            return console.error("Failed to look up gift recipient:", PV), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(VV, LV).catch((VV => (console.error("Gift recipient lookup failed:", VV), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((VV => {
          !0 !== VV.giftRecipientFound && "store:giftRecipientLookupFailed" === VV.giftRecipientError || Tj.set(XV, VV), tV || cV({
            name: LV,
            result: VV
          })
        })), () => {
          tV = !0
        }
      }), [LV, VV]);
      const nV = (0, tV.useMemo)((() => {
        const VV = pV.trim();
        if (!VV) return {
          status: "none"
        };
        if (!gV || gV.name !== VV || (null === ZV || void 0 === ZV ? void 0 : ZV.name) !== gV.name) return {
          status: "pending",
          name: VV
        };
        const XV = ZV.result;
        return !1 === XV.giftRecipientFound ? {
          status: "error",
          name: gV.name,
          error: XV.giftRecipientError
        } : {
          status: "found",
          name: XV.giftRecipientName,
          ownedPacks: XV.giftRecipientOwnedPacks,
          hasSuperRank: XV.giftRecipientHasSuperRank,
          isSubscriber: XV.giftRecipientIsSubscriber
        }
      }), [pV, gV, ZV]);
      (0, tV.useEffect)((() => {
        "found" === nV.status && "typed" === (null === gV || void 0 === gV ? void 0 : gV.source) && kV.current !== nV.name && (kV.current = nV.name, (0, WX.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [nV, gV]);
      const eV = (null === ZV || void 0 === ZV ? void 0 : ZV.name) === (null === gV || void 0 === gV ? void 0 : gV.name) ? null === ZV || void 0 === ZV ? void 0 : ZV.result : null,
        sV = !0 === (null === eV || void 0 === eV ? void 0 : eV.giftRecipientFound) ? eV.giftRecipientCosmetics : null;
      return {
        query: pV,
        via: IV,
        recipient: nV,
        recipientCosmetics: sV,
        type: function(VV) {
          fV(VV), SV("search"), TV();
          const XV = VV.trim();
          XV ? bV.current = setTimeout((() => {
            jV({
              name: XV,
              source: "typed"
            })
          }), 400) : jV(null)
        },
        choose: function(VV, XV) {
          TV(), fV(VV), SV("typed" === XV ? "search" : "prefilled" === XV ? "prefilled" : "suggestion"), jV({
            name: VV,
            source: XV
          }), "typed" !== XV && "prefilled" !== XV && (0, WX.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: XV
          })
        },
        clear: wV,
        recordGift: function(VV, XV) {
          ! function(VV) {
            Tj.delete(VV.toLowerCase())
          }(VV), cV((PV => {
            if (!PV || PV.name.toLowerCase() !== VV.toLowerCase() || !0 !== PV.result.giftRecipientFound || "superRank" === XV) return PV;
            const tV = PV.result.giftRecipientOwnedPacks;
            return {
              ...PV,
              result: {
                ...PV.result,
                giftRecipientOwnedPacks: tV.includes(XV) ? tV : [...tV, XV]
              }
            }
          }))
        }
      }
    }
    var ej = PV(3425),
      sj = PV(6017),
      Yj = PV(278),
      Uj = PV(4261);
    const Cj = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var lj = PV(3364),
      Ej = PV(663),
      Oj = PV(3633),
      Fj = PV(4042);

    function Kj(VV) {
      let {
        cosmetics: XV
      } = VV;
      return (0, bV.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, bV.jsx)(Oj.b, {
          cosmetics: XV
        })
      })
    }

    function rj(VV, XV) {
      var PV, tV;
      const pV = null !== (PV = VV.friend) && void 0 !== PV ? PV : {
        isError: !1,
        name: VV.name,
        ranks: [],
        cosmetics: null !== (tV = VV.cosmetics) && void 0 !== tV ? tV : {},
        nameColour: Ej.c,
        location: {
          status: "noGamePlayed"
        }
      };
      return XV ? {
        ...pV,
        cosmetics: XV
      } : pV
    }

    function Wj(VV) {
      let {
        pending: XV
      } = VV;
      return (0, bV.jsx)("span", {
        className: "StoreRecipientLoader",
        children: XV && (0, bV.jsx)(FV.d, {})
      })
    }

    function dj(VV) {
      var XV;
      let {
        selfName: PV,
        giftRecipient: pV,
        suggestionsVersion: fV,
        pulseSignal: jV,
        disabled: cV
      } = VV;
      const {
        t: kV
      } = (0, gV.F)(), LV = (0, cX.k)(), TV = (0, tV.useRef)(null), wV = (0, tV.useRef)(null), {
        query: nV,
        via: eV,
        recipient: sV,
        recipientCosmetics: YV
      } = pV, CV = (0, kj.o)(nV), lV = (0, tV.useMemo)((() => {
        const VV = UV.featureFlags.useSocialFeatures ? LV.friends.filter((VV => !VV.isError)) : [];
        return (0, kj.k)({
          onlineFriends: (0, cX.h)(VV),
          recentRecipients: wj(),
          friends: VV,
          selfName: PV,
          max: 8
        })
      }), [LV.friends, PV, fV]), EV = nV.trim().toLowerCase(), FV = "search" !== eV && EV ? lV.find((VV => VV.name.toLowerCase() === EV)) : void 0, KV = FV && "prefilled" === eV ? [FV, ...lV.filter((VV => VV !== FV))] : lV, rV = "" !== EV && !FV, WV = rV ? nV : "", dV = KV.length > 0;
      (0, tV.useEffect)((() => {
        TV.current && TV.current.value !== WV && (TV.current.value = WV)
      }), [WV]), (0, tV.useEffect)((() => {
        TV.current && (TV.current.disabled = cV)
      }), [cV, jV]);
      const aV = (0, tV.useRef)(0);

      function iV() {
        "self" !== CV && (0, WX.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), pV.clear()
      }

      function zV(VV) {
        var XV, PV;
        if (cV) return;
        if (" " === VV.key || "Enter" === VV.key) return VV.preventDefault(), void VV.currentTarget.click();
        const tV = Array.from(null !== (XV = null === (PV = wV.current) || void 0 === PV ? void 0 : PV.querySelectorAll("[role=radio]")) && void 0 !== XV ? XV : []),
          pV = tV.indexOf(VV.currentTarget);
        let fV;
        "ArrowRight" === VV.key || "ArrowDown" === VV.key ? fV = tV[(pV + 1) % tV.length] : "ArrowLeft" === VV.key || "ArrowUp" === VV.key ? fV = tV[(pV - 1 + tV.length) % tV.length] : "Home" === VV.key ? fV = tV[0] : "End" === VV.key && (fV = tV[tV.length - 1]), fV && (VV.preventDefault(), fV.focus(), fV.click())
      }(0, tV.useEffect)((() => {
        var VV;
        jV > aV.current && !cV && (aV.current = jV, null === (VV = TV.current) || void 0 === VV || VV.focus())
      }), [jV, cV]);
      const uV = "self" === CV,
        vV = null !== (XV = null === FV || void 0 === FV ? void 0 : FV.name) && void 0 !== XV ? XV : null,
        DV = "error" === sV.status ? sV.error : null,
        BV = "store:giftRecipientLookupFailed" === DV;
      return (0, bV.jsxs)("div", {
        className: IV()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: cV,
          StoreRecipientStripNoChips: !dV
        }),
        children: [(0, bV.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: kV("store:buyingFor")
        }), (0, bV.jsxs)("div", {
          ref: wV,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": kV("store:whoIsItFor"),
          children: [(0, bV.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": uV,
            tabIndex: cV || !uV && null !== vV ? -1 : 0,
            className: IV()("StoreRecipientMe", {
              StoreRecipientChecked: uV
            }),
            onClick: () => {
              cV || iV()
            },
            onKeyDown: zV,
            children: [(0, bV.jsx)(SV.e, {
              name: "user"
            }), " ", kV("store:me")]
          }), dV && (0, bV.jsx)("div", {
            className: "StoreRecipientChips",
            children: KV.map((VV => {
              const XV = VV === FV;
              return (0, bV.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": XV,
                tabIndex: !cV && XV ? 0 : -1,
                title: VV.name,
                className: IV()("StoreRecipientChip", {
                  StoreRecipientChecked: XV
                }),
                onClick: () => {
                  cV || function(VV) {
                    "gift" !== CV && (0, WX.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), pV.choose(VV.name, VV.kind)
                  }(VV)
                },
                onKeyDown: zV,
                children: (0, bV.jsx)(Fj.g, {
                  playerSocialPreview: rj(VV, XV ? YV : null),
                  opensProfileCard: !1,
                  isFriend: null !== VV.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== VV.friend,
                  status: null === VV.friend ? null : void 0,
                  trailing: XV ? (0, bV.jsx)(Wj, {
                    pending: "pending" === sV.status
                  }) : void 0
                })
              }, VV.name)
            }))
          })]
        }), (0, bV.jsxs)("div", {
          className: IV()("StoreRecipientSearch", {
            StoreRecipientChecked: rV,
            StoreRecipientSearchPulse: jV > 0 && !rV,
            StoreRecipientSearchError: null !== DV && !BV
          }),
          onClick: () => {
            var VV;
            null === (VV = TV.current) || void 0 === VV || VV.focus()
          },
          children: [rV && "found" === sV.status && YV && (0, bV.jsx)(Kj, {
            cosmetics: YV
          }), !(rV && "found" === sV.status && YV) && (0, bV.jsx)(SV.e, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, bV.jsx)(OV.c, {
            className: "StoreRecipientSearchInput",
            domRef: TV,
            placeholderText: kV("store:searchName"),
            defaultValue: WV,
            maxLength: oV.e,
            onValueChange: function(VV) {
              "gift" !== CV && VV.trim() && (0, WX.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), pV.type(VV)
            },
            onEnter: () => {
              var VV;
              const XV = null === (VV = TV.current) || void 0 === VV ? void 0 : VV.value.trim();
              XV && pV.choose(XV, "typed")
            },
            blurOnEnter: !0
          }), rV && (0, bV.jsx)(Wj, {
            pending: "pending" === sV.status
          }), rV && (0, bV.jsx)("div", {
            ...(0, ZV.W)({
              disabled: cV
            }),
            "aria-label": kV("store:clearRecipient"),
            title: kV("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: VV => {
              VV.stopPropagation(), cV || iV()
            },
            children: (0, bV.jsx)(SV.e, {
              name: "xmark"
            })
          })]
        }, jV), DV && (0, bV.jsx)("div", {
          className: IV()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: BV
          }),
          role: "status",
          children: kV(DV)
        })]
      })
    }
    var aj = PV(11048),
      ij = PV(1857),
      zj = PV(5414),
      uj = PV(4912),
      vj = PV(4254);

    function Dj(VV) {
      let {
        wearer: XV
      } = VV;
      return (0, bV.jsx)(vj.d, {
        className: "HyperRankShowcase",
        wearer: XV,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Bj = PV(11046),
      Qj = PV(3369);
    const oj = PV.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function hj() {
      (0, Qj.h)(oj, {
        lowPriority: !1
      })
    }

    function qj() {
      const {
        t: VV
      } = (0, gV.F)(), [XV, PV] = (0, tV.useState)("starting"), pV = (0, tV.useRef)(null), fV = (0, kP.b)(), IV = (0, tV.useRef)(null), jV = (0, tV.useCallback)((() => {
        const VV = pV.current;
        null !== VV.error && VV.load();
        const XV = VV.play();
        IV.current = XV, XV.catch((VV => {
          (0, zj.c)("Failed to play Super Rank video", VV), fV.current && IV.current === XV && PV("failed")
        }))
      }), [fV]);
      return (0, tV.useEffect)((() => {
        const VV = pV.current;
        let XV;

        function PV() {
          clearTimeout(XV), XV = setTimeout(jV, 3e3)
        }
        return jV(), VV.addEventListener("ended", PV), () => {
          clearTimeout(XV), VV.removeEventListener("ended", PV)
        }
      }), [jV]), (0, bV.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, bV.jsx)("video", {
          ref: pV,
          src: `${vX.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: oj,
          muted: !0,
          playsInline: !0,
          controls: "playing" === XV,
          onPlaying: () => {
            PV("playing")
          },
          onError: () => {
            PV("failed")
          }
        }), ("failed" === XV || "loading" === XV) && (0, bV.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, bV.jsx)(ZV.d, {
            ariaLabel: VV("general:play"),
            loading: "loading" === XV,
            onClick: () => {
              PV("loading"), jV()
            },
            touchPressOn: "pointerup",
            children: (0, bV.jsx)(SV.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function Gj(VV) {
      let {
        tierId: XV,
        wearer: PV,
        onBack: tV,
        cta: pV,
        recipient: fV,
        afterCta: SV
      } = VV;
      const {
        t: jV
      } = (0, gV.F)(), cV = "hyper" === (0, MV.m)(XV).look;
      return (0, bV.jsxs)("div", {
        className: IV()("StoreSuperRankDetail", {
          StoreHyperRankDetail: cV
        }),
        children: [(0, bV.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, bV.jsx)(ZV.c, {
            className: "StoreDetailBackButton",
            onClick: tV,
            padBack: !0,
            children: jV("general:back")
          }), (0, bV.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, bV.jsx)(MV.g, {
              tierId: XV
            })
          }), fV]
        }), (0, bV.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [cV && (0, bV.jsx)(Dj, {
            wearer: PV
          }), !cV && (0, bV.jsx)(qj, {}), (0, bV.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [cV && (0, bV.jsx)(Bj.c, {}), !cV && (0, bV.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, bV.jsx)(uj.b, {
                tierId: XV
              })
            }), (0, bV.jsxs)("div", {
              className: "StoreTileActions",
              children: [pV, SV]
            })]
          })]
        })]
      })
    }
    var Jj = PV(11033);

    function Nj() {
      const {
        t: VV
      } = (0, gV.F)();
      return (0, bV.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, bV.jsxs)("li", {
          children: [(0, bV.jsx)(SV.e, {
            name: "check"
          }), (0, bV.jsx)(aj.d, {
            text: VV("store:colourfulNames")
          })]
        }), (0, bV.jsxs)("li", {
          children: [(0, bV.jsx)(SV.e, {
            name: "check"
          }), VV("store:perkCapes")]
        }), (0, bV.jsxs)("li", {
          children: [(0, bV.jsx)(SV.e, {
            name: "check"
          }), VV("store:perkNoAdverts")]
        }), (0, bV.jsxs)("li", {
          children: [(0, bV.jsx)(SV.e, {
            name: "check"
          }), VV("store:perkFriends", {
            count: (0, KX.c)(["super"])
          })]
        })]
      })
    }

    function Rj(VV, XV) {
      return 1 === XV ? VV("store:oneDayLeft") : VV("store:daysLeft", {
        days: XV
      })
    }

    function Mj(VV) {
      let {
        daysLeft: XV,
        totalDays: PV,
        urgent: tV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)(), fV = PV > 0 ? Math.min(1, Math.max(.03, XV / PV)) : 1;
      return (0, bV.jsxs)("div", {
        className: IV()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: tV
        }),
        children: [(0, bV.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Rj(pV, XV)
        }), (0, bV.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, bV.jsx)("i", {
            style: {
              width: 100 * fV + "%"
            }
          })
        })]
      })
    }

    function Aj(VV) {
      var XV;
      let {
        state: PV,
        urgent: pV,
        daysLeft: fV,
        totalDays: SV,
        recipientHasSuperRank: jV,
        busy: ZV,
        highlight: cV,
        onOpen: kV,
        onAct: LV,
        onNeedRecipient: TV,
        wearer: wV,
        live: nV
      } = VV;
      const {
        t: eV
      } = (0, gV.F)(), sV = Date.now(), YV = (0, MV.r)(sV), CV = "hyper" === YV.look, lV = CV ? void 0 : hj, EV = (0, aj.m)(PV), OV = (0, MV.t)(sV), {
        days: FV
      } = OV.product, KV = eV("store:recipientHasSuperRank", {
        giftDays: FV
      }), rV = null === (XV = FX("subscribed" === PV)) || void 0 === XV ? void 0 : XV.text, WV = CV && !EV && "subscribed" !== PV && "pending" !== PV && (0, mV.subscriptionsSold)() && !(0, UV.isMobileApp)(), [dV, aV] = (0, tV.useState)(!0);
      return (0, bV.jsxs)("div", {
        className: IV()("StoreTile StoreSuperRankTile", {
          StoreTileGift: EV,
          StoreSuperRankTileUrgent: "recharge" === PV && pV,
          StoreSuperRankTileWithChip: jV,
          StoreSuperRankTileGiftReady: "gift" === PV,
          StoreHyperRankTile: CV
        }),
        ...(0, aj.i)(eV(YV.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: lV,
        onFocus: lV,
        onClick: kV,
        children: [CV && (0, bV.jsx)(vj.d, {
          className: "StoreHyperRankTileStage",
          wearer: wV,
          active: nV
        }), !CV && (0, bV.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${YV.artUrl})`
          }
        }), EV && (0, bV.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, bV.jsxs)("div", {
          className: "StoreTileContent",
          children: [jV && (0, bV.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: KV,
            children: KV
          }), (0, bV.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, bV.jsx)(MV.g, {
              tierId: (0, AV.i)(sV).id
            })
          }), EV && (0, bV.jsx)("div", {
            className: "StoreTilePitch",
            children: eV("store:giftPitch", {
              days: FV
            })
          }), "recharge" === PV && (0, bV.jsx)(Mj, {
            daysLeft: fV,
            totalDays: SV,
            urgent: pV
          }), rV && (0, bV.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, bV.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: rV
            })
          }), CV && (0, bV.jsx)(Bj.d, {}), !CV && (0, bV.jsx)(Nj, {}), (0, bV.jsxs)("div", {
            className: "StoreTileActions",
            children: [WV && (0, bV.jsx)(Jj.b, {
              onOfferedChange: aV
            }), (0, ij.h)(OV.product.tierId, sV) && (0, bV.jsx)(aj.h, {
              state: PV,
              item: "superRank",
              price: OV.price,
              busy: ZV,
              highlight: cV,
              secondary: WV && dV,
              onAct: LV,
              onNeedRecipient: TV
            }), "needsRecipient" === PV && (0, bV.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: eV("store:pickRecipientFirst")
            }), "recharge" === PV && pV && (0, bV.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === fV ? eV("store:endsInOneDay") : eV("store:endsInDays", {
                days: fV
              })
            })]
          })]
        })]
      })
    }
    var yj = PV(1836),
      xj = PV(1743),
      Hj = PV(4285),
      mj = PV(5404);

    function VZ() {
      return (0, bV.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var XZ = PV(1625),
      PZ = PV(1850),
      tZ = PV(36497),
      pZ = PV(4057);

    function fZ(VV) {
      let {
        character: XV,
        drawn: PV,
        onDrawn: pV
      } = VV;
      const fV = (0, tV.useRef)(null),
        SV = (0, tZ.f)(XV);
      return (0, bV.jsx)("div", {
        className: IV()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: PV
        }),
        children: (0, bV.jsx)(tV.Suspense, {
          fallback: null,
          children: (0, bV.jsx)(pZ.c, {
            ref: fV,
            framing: "store",
            turntableFromYaw: PV ? SV.yaw : null,
            onReady: () => {
              var VV, PV;
              null === (VV = fV.current) || void 0 === VV || VV.setOrbit(SV), null === (PV = fV.current) || void 0 === PV || PV.setAllCosmetics(PZ.c[XV].cosmetics)
            },
            onDrawn: pV
          })
        })
      })
    }
    var IZ = PV(4898),
      SZ = PV(4843),
      gZ = PV(4852);
    const jZ = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      ZZ = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function cZ(VV) {
      var XV;
      let {
        tile: PV,
        design: pV,
        seasonPass: fV,
        canGoLive: jV,
        live: ZV,
        busy: cV,
        highlight: kV,
        onLiveStart: LV,
        onLiveEnd: TV,
        onOpen: wV,
        onAct: nV,
        onNeedRecipient: eV
      } = VV;
      const {
        t: sV
      } = (0, gV.F)(), {
        pack: YV,
        state: UV
      } = PV, CV = fj.e[YV], lV = (0, fj.h)(YV), EV = (0, lj.p)(YV), OV = Zj.i[EV], FV = ZZ.has(EV), {
        tier: KV
      } = CV, rV = (0, gZ.f)(YV), WV = "legendary" === KV || "mythic" === KV, dV = (0, tV.useRef)(null);
      (0, XZ.e)(dV, "epic" === KV || WV || FV);
      const [aV, iV] = (0, tV.useState)(!1);
      return !ZV && aV && iV(!1), (0, bV.jsxs)("div", {
        ref: dV,
        className: IV()("StoreCharacterCard", `StoreCharacterCard${pV}`, jZ[KV], {
          StoreCharacterCardOwned: "owned" === UV || "recipientOwns" === UV,
          StoreCharacterCardGift: (0, aj.m)(UV),
          StoreCharacterCardItem: void 0 === lV
        }),
        onPointerMove: VV => {
          "mouse" !== VV.pointerType || 0 === VV.movementX && 0 === VV.movementY || !jV || ZV || void 0 === lV || LV()
        },
        onPointerLeave: TV,
        children: [(0, bV.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: OV && (0, bV.jsx)(OV, {
            simple: !0
          })
        }), WV && (0, bV.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, bV.jsxs)(QV.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, yj.e)({
            kind: "pack",
            pack: YV
          }, Date.now()),
          "data-store-item": YV,
          onClick: VV => {
            (0, xj.d)(VV) && (VV.preventDefault(), wV())
          },
          children: [(0, bV.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, bV.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, bV.jsx)("div", {
              className: IV()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: aV
              }),
              style: {
                backgroundImage: `url(${(0,lj.w)(YV)})`
              }
            }), ZV && void 0 !== lV && (0, bV.jsx)(fZ, {
              character: lV,
              drawn: aV,
              onDrawn: () => {
                iV(!0)
              }
            })]
          }), (0, bV.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (XV = CV.displayName) && void 0 !== XV ? XV : YV
          }), (0, bV.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, bV.jsx)(IZ.b, {
              tier: KV
            }), rV && (0, bV.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, bV.jsx)(SV.e, {
                name: "film"
              }), sV("packPerks:badgeAnimated")]
            }), null !== fV && (0, Hj.F)(fV, YV) && (0, bV.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: sV("store:inBlockPass", {
                emoji: fV.emoji
              })
            })]
          })]
        }), (0, bV.jsx)("div", {
          className: "StoreCharacterScrim"
        }), FV && (0, bV.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, bV.jsx)(VZ, {})
        }), (0, bV.jsx)(SZ.b, {
          pack: YV,
          iconOnly: !0,
          className: IV()({
            PackAnimatedBadgeBelowOwned: "owned" === UV
          })
        }), "owned" === UV && (0, bV.jsx)("span", {
          className: "StoreCharacterOwned",
          title: sV("general:owned"),
          "aria-label": sV("general:owned"),
          children: (0, bV.jsx)(SV.e, {
            name: "check"
          })
        }), (0, bV.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, bV.jsx)(aj.h, {
            state: UV,
            item: YV,
            price: (0, Ij.d)(YV),
            busy: cV,
            highlight: kV,
            onAct: nV,
            onNeedRecipient: eV
          })
        })]
      })
    }

    function bZ(VV) {
      let {
        tiles: XV,
        busy: PV,
        highlightItem: pV,
        onOpen: fV,
        onAct: IV,
        onNeedRecipient: SV,
        livePack: gV,
        setLivePack: jV
      } = VV;
      const ZV = (0, mj.t)("storeCharacterCardFoil"),
        cV = (0, mj.t)("storeCharacterCardSpotlight"),
        kV = ZV ? "Foil" : cV ? "Spotlight" : "Showcase",
        [LV] = (0, tV.useState)(Uj.l),
        TV = (0, tI.g)(Date.now());
      return (0, bV.jsx)("div", {
        className: "StoreCharacterGrid",
        children: XV.map((VV => (0, bV.jsx)(cZ, {
          tile: VV,
          design: kV,
          seasonPass: TV,
          canGoLive: !LV,
          live: gV === VV.pack,
          busy: PV,
          highlight: pV === VV.pack,
          onLiveStart: () => {
            jV(VV.pack)
          },
          onLiveEnd: () => {
            jV((XV => XV === VV.pack ? null : XV))
          },
          onOpen: () => {
            fV(VV.pack)
          },
          onAct: () => {
            IV(VV.pack)
          },
          onNeedRecipient: SV
        }, VV.pack)))
      })
    }
    var kZ = PV(36501);

    function LZ(VV) {
      let {
        title: XV
      } = VV;
      return (0, bV.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, bV.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: XV
        })
      })
    }

    function TZ(VV) {
      let {
        mountAtOnce: XV,
        children: PV
      } = VV;
      const pV = (0, tV.useRef)(null),
        [fV, IV] = (0, tV.useState)(XV),
        SV = (0, kZ.b)();
      return (0, tV.useLayoutEffect)((() => {
        const VV = pV.current;
        VV && VV.getBoundingClientRect().top < VV.parentElement.getBoundingClientRect().bottom && IV(!0)
      }), []), fV || SV ? (0, bV.jsx)(bV.Fragment, {
        children: PV
      }) : (0, bV.jsx)("div", {
        ref: pV
      })
    }

    function wZ(VV) {
      let {
        layout: XV,
        mountAtOnce: PV,
        bundleGift: pV,
        superRankTotalDays: fV,
        busy: IV,
        highlightItem: SV,
        onOpen: jV,
        onAct: ZV,
        onNeedRecipient: cV,
        dailyDropTile: kV,
        dealBanner: LV,
        rankWearer: TV
      } = VV;
      const {
        t: wV
      } = (0, gV.F)(), nV = XV.packs.filter((VV => void 0 === (0, fj.h)(VV.pack) && !(0, fj.n)(VV.pack))), eV = XV.packs.filter((VV => void 0 !== (0, fj.h)(VV.pack))), sV = XV.packs.filter((VV => (0, fj.n)(VV.pack))), [YV, UV] = (0, tV.useState)(null), CV = null === YV;
      return (0, bV.jsxs)(bV.Fragment, {
        children: [(0, bV.jsx)(UX.e, {
          className: "StoreSuperGems",
          gift: pV,
          highlightSku: SV,
          leadingTile: kV,
          afterLeadingTile: LV
        }), null !== XV.superRank && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsx)(LZ, {
            title: wV("store:rank")
          }), (0, bV.jsx)(Aj, {
            state: XV.superRank.state,
            urgent: XV.superRank.urgent,
            daysLeft: XV.superRankDaysLeft,
            totalDays: fV,
            recipientHasSuperRank: XV.recipientHasSuperRank,
            wearer: TV,
            live: CV,
            busy: IV,
            highlight: "superRank" === SV,
            onOpen: () => {
              jV("superRank")
            },
            onAct: () => {
              ZV("superRank")
            },
            onNeedRecipient: cV
          })]
        }), (0, bV.jsxs)(TZ, {
          mountAtOnce: PV,
          children: [(0, bV.jsx)(LZ, {
            title: wV("store:bundles")
          }), (0, bV.jsx)("div", {
            className: "StorePackGrid",
            children: nV.map((VV => (0, bV.jsx)(aj.b, {
              pack: VV.pack,
              state: VV.state,
              busy: IV,
              onOpen: () => {
                jV(VV.pack)
              },
              onAct: () => {
                ZV(VV.pack)
              },
              onNeedRecipient: cV
            }, VV.pack)))
          }), (0, bV.jsxs)(TZ, {
            mountAtOnce: PV,
            children: [(0, bV.jsx)(LZ, {
              title: wV("store:characters")
            }), (0, bV.jsx)(bZ, {
              tiles: eV,
              busy: IV,
              highlightItem: SV,
              onOpen: jV,
              onAct: ZV,
              onNeedRecipient: cV,
              livePack: YV,
              setLivePack: UV
            }), sV.length > 0 && (0, bV.jsxs)(bV.Fragment, {
              children: [(0, bV.jsx)(LZ, {
                title: wV("store:premiumItems")
              }), (0, bV.jsx)(bZ, {
                tiles: sV,
                busy: IV,
                highlightItem: SV,
                onOpen: jV,
                onAct: ZV,
                onNeedRecipient: cV,
                livePack: YV,
                setLivePack: UV
              })]
            })]
          })]
        })]
      })
    }

    function nZ(VV) {
      let {
        giftName: XV,
        onChooseRecipient: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return XV ? (0, bV.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: tV("store:giftFor", {
          name: XV
        }),
        children: [kj.e, " ", tV("store:giftFor", {
          name: XV
        })]
      }) : (0, bV.jsxs)("div", {
        ...(0, ZV.W)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: PV,
        children: [kj.e, " ", tV("store:chooseRecipient")]
      })
    }

    function eZ(VV) {
      return (0, AV.d)(Date.now()) ? (0, bV.jsx)(YZ, {
        ...VV
      }) : (0, bV.jsx)(sZ, {
        ...VV
      })
    }

    function sZ(VV) {
      let {
        state: XV,
        wearer: PV,
        mode: tV,
        giftName: pV,
        busy: fV,
        highlight: IV,
        purchaseError: SV,
        onBack: jV,
        onChooseRecipient: ZV,
        onAct: cV
      } = VV;
      const {
        t: kV
      } = (0, gV.F)(), LV = FX("gift" !== tV);
      return (0, bV.jsx)(Gj, {
        tierId: RV.t.id,
        wearer: PV,
        onBack: jV,
        recipient: "gift" === tV && (0, bV.jsx)(nZ, {
          giftName: pV,
          onChooseRecipient: ZV
        }),
        cta: (0, bV.jsx)(aj.h, {
          state: XV,
          item: "superRank",
          price: (0, MV.t)(Date.now()).price,
          busy: fV,
          highlight: IV,
          onAct: cV,
          onNeedRecipient: ZV
        }),
        afterCta: (0, bV.jsxs)(bV.Fragment, {
          children: [LV && (0, bV.jsx)("span", {
            className: "StoreTileNote",
            children: LV.text
          }), (null === LV || void 0 === LV ? void 0 : LV.manageUrl) && (0, bV.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: LV.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: kV("payments:manageSubscription")
          }), SV && (0, bV.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: kV(SV)
          })]
        })
      })
    }

    function YZ(VV) {
      let {
        state: XV,
        daysLeft: PV,
        wearer: pV,
        mode: fV,
        giftName: IV,
        busy: SV,
        highlight: jV,
        purchaseError: ZV,
        onBack: cV,
        onChooseRecipient: kV,
        onAct: LV
      } = VV;
      const {
        t: TV
      } = (0, gV.F)(), wV = Date.now(), nV = "gift" !== fV, eV = nV && "subscribed" === XV, sV = nV && !eV && "pending" !== XV && (0, mV.subscriptionsSold)(), [YV, UV] = (0, tV.useState)(!0);
      return (0, bV.jsx)(Gj, {
        tierId: RV.h.id,
        wearer: pV,
        onBack: cV,
        recipient: !nV && (0, bV.jsx)(nZ, {
          giftName: IV,
          onChooseRecipient: kV
        }),
        cta: (0, bV.jsxs)(bV.Fragment, {
          children: ["recharge" === XV && PV > 0 && (0, bV.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Rj(TV, PV)
          }), sV && (0, bV.jsx)(Jj.b, {
            onOfferedChange: UV
          }), nV && (0, bV.jsx)(lX, {
            showing: !0
          }), !eV && (0, ij.h)(RV.h.id, wV) && (0, bV.jsx)(aj.h, {
            state: XV,
            item: "superRank",
            price: (0, MV.t)(wV).price,
            busy: SV,
            highlight: jV,
            secondary: sV && YV,
            onAct: LV,
            onNeedRecipient: kV
          })]
        }),
        afterCta: ZV && (0, bV.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: TV(ZV)
        })
      })
    }
    var UZ = PV(4877);
    var CZ = PV(3934);

    function lZ(VV) {
      let {
        state: XV,
        view: PV,
        claiming: pV,
        onOpen: fV
      } = VV;
      const {
        t: SV
      } = (0, gV.F)(), cV = (0, tV.useRef)(null), kV = "ready" === PV.kind;
      return (0, XZ.e)(cV, kV), (0, bV.jsxs)("div", {
        ref: cV,
        className: IV()("DailyDropTile", {
          DailyDropTileReady: kV
        }),
        children: [kV && (0, bV.jsx)(jV.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, bV.jsx)("div", {
          className: "DailyDropTileTitle",
          children: SV("dailyDrop:name")
        }), (0, bV.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, bV.jsx)(CZ.e, {
            className: "DailyDropTileBlock"
          }), (0, bV.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, bV.jsx)("span", {
              children: SV("dailyDrop:basicItems")
            }), " ", (0, bV.jsx)("span", {
              children: SV("dailyDrop:collected", {
                count: XV.collected.length,
                total: XV.total
              })
            })]
          })]
        }), "ready" === PV.kind && (0, bV.jsx)(ZV.k, {
          className: "DailyDropTileOpen",
          onClick: fV,
          loading: pV,
          children: SV("dailyDrop:open")
        }), "waiting" === PV.kind && (0, bV.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: SV("dailyDrop:nextIn", {
            count: PV.hours
          })
        })]
      })
    }
    var EZ = PV(3413),
      OZ = PV(2569);
    const FZ = Math.PI / 180;

    function KZ(VV) {
      return VV / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function rZ(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const tV = (VV / (2 * Math.PI / PV) % PV + PV) % PV;
      let pV = null,
        fV = 1 / 0;
      for (let IV = 0; IV < PV; IV++) {
        if (!XV[IV]) continue;
        const VV = Math.abs(IV - tV),
          SV = Math.min(VV, PV - VV);
        SV < fV && (pV = IV, fV = SV)
      }
      return pV
    }

    function WZ(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const tV = rZ(VV, XV, PV);
      if (null === tV) return VV;
      const pV = KZ(tV, PV) - VV;
      return VV + pV - 2 * Math.PI * Math.round(pV / (2 * Math.PI))
    }
    const dZ = 32;

    function aZ(VV) {
      if (0 === VV.width || 0 === VV.height) return !0;
      const XV = document.createElement("canvas");
      XV.width = dZ, XV.height = dZ;
      const PV = XV.getContext("2d", {
        willReadFrequently: !0
      });
      if (!PV) return !0;
      PV.drawImage(VV, 0, 0, dZ, dZ);
      const {
        data: tV
      } = PV.getImageData(0, 0, dZ, dZ);
      for (let pV = 3; pV < tV.length; pV += 4)
        if (tV[pV] > 0) return !1;
      return !0
    }

    function iZ(VV) {
      VV.width = 0, VV.height = 0
    }

    function zZ() {
      return "hidden" === document.visibilityState
    }
    async function uZ(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (zZ() ? new Promise((VV => {
          const XV = () => {
            zZ() || (document.removeEventListener("visibilitychange", XV), VV())
          };
          document.addEventListener("visibilitychange", XV)
        })) : Promise.resolve());
        const PV = Math.min(XV(), 1e3);
        if (PV <= 0) return null;
        const tV = await VV.captureFrame(PV);
        if (null !== tV || !zZ()) return null !== tV && aZ(tV) ? (iZ(tV), null) : tV
      }
    }
    async function vZ(VV, XV) {
      const PV = performance.now();
      let tV = 0,
        pV = zZ() ? PV : null;
      const fV = () => {
          zZ() ? pV ??= performance.now() : null !== pV && (tV += performance.now() - pV, pV = null)
        },
        IV = () => {
          const VV = performance.now();
          return 3e3 - (VV - PV - tV - (null === pV ? 0 : VV - pV))
        };
      document.addEventListener("visibilitychange", fV);
      try {
        let PV = await uZ(VV);
        for (; null === PV && XV() && IV() > 0;) PV = await uZ(VV, IV);
        return PV
      } finally {
        document.removeEventListener("visibilitychange", fV)
      }
    }

    function DZ(VV) {
      let {
        cosmetics: XV
      } = VV;
      return (0, bV.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, bV.jsx)(Oj.b, {
          cosmetics: XV
        })
      })
    }

    function BZ(VV) {
      let {
        worn: XV,
        af: PV,
        zf: pV,
        prompting: fV,
        className: jV
      } = VV;
      const {
        t: ZV
      } = (0, gV.F)(), cV = (0, tV.useRef)(null), [kV, LV] = (0, tV.useState)(null), [TV, wV] = (0, tV.useState)(!1), [nV, eV] = (0, tV.useState)(!1), sV = (0, tV.useRef)([]), YV = (0, tV.useRef)(null), UV = (0, tV.useRef)(0), CV = (0, tV.useRef)(null), lV = (0, tV.useRef)(!0), EV = (0, tV.useCallback)((() => {
        const VV = YV.current,
          XV = sV.current,
          PV = rZ(UV.current, XV),
          tV = null === PV ? null : XV[PV],
          pV = null === VV || void 0 === VV ? void 0 : VV.getContext("2d");
        VV && tV && pV && (VV.width === tV.width && VV.height === tV.height || (VV.width = tV.width, VV.height = tV.height), pV.clearRect(0, 0, VV.width, VV.height), pV.drawImage(tV, 0, 0))
      }), []);
      async function OV(VV, XV) {
        const PV = performance.now(),
          tV = () => cV.current === VV;
        let pV = 0;
        for (const fV of function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const XV = [],
              PV = new Set;
            for (let tV = VV / 2; tV >= 1 && Number.isInteger(tV); tV /= 2)
              for (let pV = 0; pV < VV; pV += tV) PV.has(pV) || (PV.add(pV), XV.push(pV));
            for (let tV = 0; tV < VV; tV++) PV.has(tV) || XV.push(tV);
            return XV
          }()) {
          if (!tV()) break;
          VV.turnCamera(KZ(fV));
          const PV = 0 === fV ? await vZ(XV, tV) : await uZ(XV);
          if (!tV()) {
            null !== PV && iZ(PV);
            break
          }
          if (null !== PV) sV.current[fV] = PV, pV++, 0 === fV && LV("stills");
          else if (0 === fV) break
        }
        pV > 0 && console.info(`Lucky Skin Block's Before: ${pV} stills in ${Math.round(performance.now()-PV)} ms`)
      }

      function KV(VV) {
        var XV, PV;
        (null === (XV = CV.current) || void 0 === XV ? void 0 : XV.pointerId) === VV.pointerId && (CV.current = null, lV.current || (UV.current = WZ(UV.current, sV.current), EV(), null === (PV = cV.current) || void 0 === PV || PV.turnCamera(UV.current)))
      }(0, tV.useEffect)((() => {
        "stills" === kV && EV()
      }), [kV, EV]), (0, tV.useEffect)((() => () => {
        for (const VV of sV.current) VV && iZ(VV);
        sV.current = []
      }), []);
      const rV = fV && !nV,
        WV = rV ? {
          onPointerDown: VV => {
            null === CV.current && (VV.currentTarget.setPointerCapture(VV.pointerId), CV.current = {
              pointerId: VV.pointerId,
              startX: VV.clientX,
              startTurn: UV.current
            })
          },
          onPointerMove: VV => {
            const XV = CV.current;
            var PV;
            null !== XV && XV.pointerId === VV.pointerId && (UV.current = XV.startTurn - (VV.clientX - XV.startX) * FZ, EV(), lV.current || null === (PV = cV.current) || void 0 === PV || PV.turnCamera(UV.current))
          },
          onPointerUp: KV,
          onPointerCancel: KV
        } : {};
      return (0, bV.jsxs)("div", {
        className: IV()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: rV
        }, jV),
        children: [(0, bV.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, bV.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...WV,
            children: ["stills" === kV && (0, bV.jsx)("canvas", {
              ref: YV,
              className: "DailyDropRevealBeforeStill"
            }), "head" === kV && (0, bV.jsx)(DZ, {
              cosmetics: XV
            }), null === kV && (0, bV.jsx)(FV.d, {})]
          }), (0, bV.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: ZV("dailyDrop:before")
          })]
        }), (0, bV.jsx)(SV.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, bV.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, bV.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, bV.jsx)("div", {
              className: IV()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: TV
              }),
              children: (0, bV.jsx)(tV.Suspense, {
                fallback: null,
                children: (0, bV.jsx)(pZ.c, {
                  onNoWebGl: () => {
                    LV("head"), eV(!0)
                  },
                  ref: cV,
                  onReady: () => {
                    var VV, PV;
                    null === (VV = cV.current) || void 0 === VV || VV.resetCamera(), null === (PV = cV.current) || void 0 === PV || PV.setAllCosmetics(XV)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const VV = cV.current;
                        if (!VV) return;
                        const XV = VV.getDevTools();
                        try {
                          XV && await OV(VV, XV)
                        } catch (fV) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", fV)
                        } finally {
                          lV.current = !1
                        }
                        if (cV.current !== VV) return;
                        sV.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, wP.r)("daily_drop.before_head", "no_front_still"), LV("head")), null === CV.current && (UV.current = WZ(UV.current, sV.current)), VV.turnCamera(UV.current), EV(), VV.updateCosmetic(PV, pV);
                        const tV = new Promise((VV => {
                          setTimeout(VV, 1e4)
                        }));
                        await Promise.race([VV.ensureReadyForCapture(PV), tV]).catch((VV => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", VV)
                        })), cV.current === VV && wV(!0)
                      }()
                    }))
                  }
                })
              })
            }), nV && (AI.S.includes(PV) ? (0, bV.jsx)(DZ, {
              cosmetics: {
                ...XV,
                [PV]: pV
              }
            }) : (0, bV.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,EZ.o)(PV,pV).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !TV && !nV && (0, bV.jsx)(FV.d, {}), (0, bV.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...WV
            })]
          }), (0, bV.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: ZV("dailyDrop:after")
          })]
        })]
      })
    }
    const QZ = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      oZ = {
        opening: 900,
        shrinking: 700
      };

    function hZ(VV) {
      let {
        drop: XV,
        onClose: PV
      } = VV;
      const {
        t: pV
      } = (0, gV.F)(), {
        userContext: fV
      } = (0, eV.d)(), {
        state: jV,
        view: cV
      } = (0, wP.t)(), [kV, LV] = (0, tV.useState)("closed"), [TV] = (0, tV.useState)((() => ({
        ...fV.getPlayerCosmetics()
      }))), [wV] = (0, tV.useState)((() => (0, wP.g)(XV, TV))), [nV, sV] = (0, tV.useState)(!1), [YV, UV] = (0, tV.useState)(!1), [CV] = (0, tV.useState)((() => null === jV ? Promise.resolve(null) : UP(jV))), [lV, EV] = (0, tV.useState)(null), OV = (0, kP.b)(), {
        gameState: FV
      } = (0, rV.k)(["gameState"]);
      async function KV() {
        const VV = await CV;
        OV.current && (null === VV ? (PV(), async function(VV) {
          let XV = null;
          try {
            const PV = await YP();
            null === VV || VV.remindersOn || null !== sP.l.getItem(PV) || (XV = PV)
          } catch (tV) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", tV)
          }
          if (null === XV) return void await (0, nP.i)("dailyDrop");
          const PV = XV;
          await (0, nP.i)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              sP.l.setItem(PV, !0), lP(null)
            }
          })
        }(jV)) : ((0, nP.g)(), EV(VV), LV("remind")))
      }

      function WV(VV) {
        null !== lV && function(VV, XV) {
          sP.l.setItem(VV.askedKey, !0), (0, bP.i)(), (0, wP.r)("daily_drop.remind", XV ? "yes" : "no"), XV && lP(VV.requester)
        }(lV, VV), PV()
      }(0, tV.useEffect)((() => {
        (0, wP.r)("daily_drop.reveal_step", kV)
      }), [kV]), (0, tV.useEffect)((() => {
        const VV = oZ[kV];
        if (void 0 === VV) return;
        const XV = setTimeout((() => {
          LV(QZ[kV])
        }), VV);
        return () => {
          clearTimeout(XV)
        }
      }), [kV]);
      const dV = pV(`dailyDrop:kind_${wV.af}`),
        aV = jV && pV("dailyDrop:collected", {
          count: jV.collected.length,
          total: jV.total
        }),
        iV = "revealed" === kV || "shrinking" === kV,
        zV = "equip" !== kV && "remind" !== kV;
      return (0, bV.jsx)(LI.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === kV ? () => {
          WV(!1)
        } : PV,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, bV.jsxs)("div", {
          className: IV()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === kV,
            DailyDropRevealShrinking: "shrinking" === kV,
            DailyDropRevealFiguresShown: "shrinking" === kV || "equip" === kV || "remind" === kV
          }),
          children: [(0, bV.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, bV.jsx)(BZ, {
              className: "DailyDropRevealStageFigures",
              worn: TV,
              af: wV.af,
              zf: wV.zf,
              prompting: !zV
            }), ("closed" === kV || "opening" === kV) && (0, bV.jsx)(CZ.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === kV
            }), iV && (0, bV.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, bV.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,EZ.o)(wV.af,wV.zf).previewTex}.png`,
                alt: dV,
                draggable: !1
              })
            })]
          }), zV && (0, bV.jsxs)(bV.Fragment, {
            children: [(0, bV.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, bV.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: iV ? dV : pV("dailyDrop:name")
              }), "closed" === kV && (0, bV.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: pV("dailyDrop:tapToOpen")
              }), "revealed" === kV && (0, bV.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: pV("dailyDrop:tapToContinue")
              })]
            }), (0, bV.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": pV("closed" === kV ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                LV(QZ[kV])
              }
            })]
          }), "equip" === kV && (0, bV.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, bV.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: dV
            }), (0, bV.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: pV("dailyDrop:equipQuestion")
            }), (0, bV.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, bV.jsx)(ZV.d, {
                className: "DailyDropRevealButton",
                disabled: nV,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, wP.r)("daily_drop.not_now", XV), KV()
                },
                children: pV("dailyDrop:notNow")
              }), (0, bV.jsx)(ZV.d, {
                className: "DailyDropRevealButton",
                loading: nV,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, wP.r)("daily_drop.equip", XV), sV(!0), UV(!1);
                    try {
                      await (0, wP.e)(fV, wV.af, wV.zf)
                    } catch (VV) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", VV), sV(!1), void UV(!0)
                    }
                    await KV()
                  }()
                },
                children: pV("dailyDrop:equip")
              })]
            }), YV && (0, bV.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: pV("dailyDrop:equipFailed")
            }), !(0, rV.e)(FV) && (0, bV.jsxs)(OZ.c, {
              disabled: nV,
              onClick: () => {
                var VV;
                (0, wP.r)("daily_drop.customise", XV), VV = wV.af, DP.j.mZ(SI, VV), rV.b.set({
                  openEverythingMenuName: BX.m.CUSTOMISATION
                }), PV()
              },
              children: [pV("dailyDrop:customise"), " ", (0, bV.jsx)(SV.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), aV && (0, bV.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [aV, "waiting" === (null === cV || void 0 === cV ? void 0 : cV.kind) && ` \xb7 ${pV("dailyDrop:nextInInline",{count:cV.hours})}`]
            })]
          }), "remind" === kV && (0, bV.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, bV.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: pV("dailyDrop:remindTitle")
            }), (0, bV.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: pV("dailyDrop:remindSubtitle")
            }), (0, bV.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, bV.jsx)(ZV.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  WV(!1)
                },
                children: pV("dailyDrop:remindNo")
              }), (0, bV.jsx)(ZV.k, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  WV(!0)
                },
                children: pV("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function qZ(VV, XV) {
      const {
        t: PV
      } = (0, gV.F)(), pV = function(VV, XV) {
        const {
          state: PV,
          view: pV
        } = (0, wP.t)(), [fV, IV] = (0, tV.useState)(!1), [SV, gV] = (0, tV.useState)(!1), [jV, ZV] = (0, tV.useState)(null), cV = (0, tV.useRef)(null), bV = (0, tV.useRef)(!1), kV = XV && "ready" === (null === pV || void 0 === pV ? void 0 : pV.kind);
        (0, tV.useEffect)((() => {
          VV ? kV && !bV.current && (bV.current = !0, (0, wP.r)("daily_drop.shown", "tile")) : bV.current = !1
        }), [VV, kV]), (0, tV.useEffect)((() => {
          VV || (nV(), gV(!1))
        }), [VV]);
        const LV = VV && null === jV && !(0, wP.p)(pV);
        (0, tV.useEffect)((() => {
          LV && rV.b.set({
            openEverythingMenuName: BX.m.CUSTOMISATION
          })
        }), [LV]);
        const TV = (0, tV.useRef)(!1),
          wV = (0, tV.useRef)(VV);

        function nV() {
          null !== cV.current && (cV.current = null, ZV(null))
        }
        return wV.current = VV, {
          state: PV,
          view: pV,
          claiming: fV,
          claimFailed: SV,
          reveal: jV,
          open: async function() {
            if (!TV.current) {
              TV.current = !0, IV(!0), gV(!1);
              try {
                const {
                  state: VV,
                  drop: XV
                } = await (0, wP.b)();
                if (null === VV || null === XV) return;
                if (!wV.current) return;
                (0, wP.r)("daily_drop.open", XV), cV.current = {
                  state: VV,
                  drop: XV
                }, ZV(cV.current)
              } catch (VV) {
                console.error("Failed to claim the Lucky Skin Block", VV), wV.current && gV(!0)
              } finally {
                TV.current = !1, IV(!1)
              }
            }
          },
          closeReveal: nV
        }
      }(VV, XV);
      return {
        shown: (0, wP.p)(pV.view) || null !== pV.reveal,
        tile: pV.state && pV.view && (0, bV.jsx)(lZ, {
          state: pV.state,
          view: pV.view,
          claiming: pV.claiming,
          onOpen: pV.open
        }),
        claimFailed: pV.claimFailed && (0, bV.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: PV("dailyDrop:claimFailed")
        }),
        reveal: pV.reveal && (0, bV.jsx)(hZ, {
          drop: pV.reveal.drop,
          onClose: pV.closeReveal
        })
      }
    }

    function GZ(VV) {
      let {
        show: XV
      } = VV;
      const PV = qZ(XV, XV);
      return (0, EX.D)(XV && PV.shown, (0, EX.F)(), (VV => {
        (0, wP.r)("daily_drop.store_only_open", VV)
      })), XV && PV.shown ? (0, bV.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [PV.claimFailed, PV.tile && (0, bV.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: PV.tile
        }), PV.reveal]
      }) : null
    }
    var JZ = PV(3945),
      NZ = PV(4766),
      RZ = PV(36508),
      MZ = PV(36524);

    function AZ(VV) {
      let {
        view: XV,
        highlight: PV,
        scrollSignal: pV,
        onScrolledIntoView: fV
      } = VV;
      const {
        t: IV
      } = (0, gV.F)(), {
        purchaseUnderWay: SV,
        notice: jV,
        needsLogin: ZV,
        buyPack: cV
      } = (0, MZ.g)("banner");
      (0, JZ.W)(XV.arm, "banner");
      const kV = (0, tV.useRef)(null);
      return (0, tV.useEffect)((() => {
        var VV;
        pV > 0 && (null === (VV = kV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        }), fV())
      }), [pV]), (0, bV.jsxs)("div", {
        ref: kV,
        className: "NewPlayerDealBanner",
        children: [(0, bV.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, bV.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: IV("newPlayerDeal:title")
          }), (0, bV.jsx)(RZ.d, {
            endsAt: XV.endsAt
          })]
        }), (0, bV.jsx)(RZ.h, {
          view: XV,
          needsLogin: ZV,
          busy: SV,
          highlight: PV,
          onBuy: VV => {
            cV(XV, VV)
          }
        }), (0, bV.jsx)(NZ.c, {
          notice: jV,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    PV(36515);
    var yZ = PV(3688),
      xZ = PV(3954);

    function HZ(VV) {
      let {
        wallet: XV,
        close: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return (0, bV.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, bV.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, bV.jsx)("span", {
            children: tV("newPlayerDeal:giftable")
          }), (0, bV.jsx)(yZ.e, {
            amount: (0, gj.e)(XV)
          }), (0, bV.jsx)("span", {
            children: tV("newPlayerDeal:ungiftable")
          }), (0, bV.jsx)(yZ.e, {
            amount: XV.ungiftable
          })]
        }), (0, bV.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: tV("newPlayerDeal:ungiftableWhy")
        }), (0, bV.jsx)(ZV.k, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: PV,
          children: tV("general:ok")
        })]
      })
    }

    function mZ(VV) {
      YX.NotificationProvider.showCustomPopup({
        body: XV => (0, bV.jsx)(HZ, {
          wallet: VV,
          close: XV
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Vc = {
      kind: "board"
    };
    let Xc = !1;

    function Pc(VV) {
      return "found" === VV.status || "error" === VV.status && "store:giftRecipientLookupFailed" === VV.error ? VV.name : null
    }(0, EX.x)(TX.prefetchBillingOfferings);
    const tc = (0, tV.memo)((function(VV) {
      var XV;
      let {
        show: pV
      } = VV;
      const {
        t: fV
      } = (0, gV.F)(), {
        userContext: SV
      } = (0, eV.d)(), jV = (0, mV.usePurchasesAllowed)(), ZV = SV !== zV.NULL_USER_CONTEXT, cV = nj(SV, pV), [kV, LV] = (0, YV.b)(), {
        page: TV,
        urlMode: wV,
        goTo: nV
      } = (0, ej.c)(), sV = function(VV) {
        return "superRank" === VV.kind ? "superRank" : "pack" === VV.kind ? VV.pack : null
      }(TV), {
        openEverythingMenuName: UV,
        gameState: CV
      } = (0, rV.k)(["openEverythingMenuName", "gameState"]), lV = null !== UV, EV = "landingPage" === CV;
      ! function(VV, XV) {
        const [pV] = (0, tV.useState)(Uj.l), [fV, IV] = (0, tV.useState)(!1);
        pV && XV && !fV && IV(!0);
        const SV = (0, Sp.x)(),
          gV = pV && fV && VV && !SV;
        (0, tV.useEffect)((() => {
          if (!gV) return;
          let VV = null,
            XV = null,
            tV = null;
          const pV = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, tX.getBillingClient)().purchaseUnderWay,
            fV = () => {
              var PV;
              null === (PV = tV) || void 0 === PV || PV(), tV = null, null !== VV && (clearTimeout(VV), VV = null), null !== XV && (clearTimeout(XV), XV = null)
            },
            IV = () => {
              (0, sj.s)(!1), (0, sj.p)(!1), fV(), VV = setTimeout((() => {
                VV = null, tV = (0, Yj.c)((() => {
                  tV = null, pV() ? IV() : ((0, sj.s)(!0), XV = setTimeout((() => {
                    XV = null, tV = (0, Yj.c)((() => {
                      tV = null, pV() ? IV() : (0, sj.p)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => PV(6012))).then((VV => {
                    VV.startBackgroundGameSetup()
                  }), (VV => {
                    console.warn("Background game setup: its chunk failed to load", VV)
                  })))
                }))
              }), 2e3)
            };
          for (const PV of Cj) window.addEventListener(PV, IV, {
            capture: !0,
            passive: !0
          });
          return IV(), () => {
            for (const VV of Cj) window.removeEventListener(VV, IV, {
              capture: !0
            });
            fV(), (0, sj.s)(!1), (0, sj.p)(!1)
          }
        }), [gV])
      }(pV && lV && EV, "pack" === TV.kind), (0, HV.k)(pV), (0, tV.useEffect)((() => {
        lV && (0, TX.prefetchBillingOfferings)()
      }), [lV]), (0, tV.useEffect)((() => {
        lV && !pV && EV && (0, lj.y)()
      }), [lV, pV, EV]);
      const [OV, FV] = (0, tV.useState)(0), [KV, WV] = (0, tV.useState)(null), [dV, aV] = (0, tV.useState)(null), [iV, uV] = (0, tV.useState)(null), [vV, DV] = (0, tV.useState)(null), [QV, oV] = (0, tV.useState)(0), hV = (0, tV.useRef)(null), qV = (0, tV.useRef)(null), GV = (0, tV.useRef)(null), JV = (0, tV.useRef)(!1), NV = (0, EX.F)(), RV = (0, tV.useRef)(0);

      function AV() {
        FV((VV => VV + 1))
      }(0, tV.useEffect)((() => {
        if (pV) {
          if (Xc = !0, (0, EX.n)(), NV && NV.seq !== RV.current) {
            var VV;
            RV.current = NV.seq, "loginResume" !== NV.source && (0, EX.C)();
            const XV = (0, EX.e)(NV);
            wV || nV(XV), DV(null !== (VV = NV.highlight) && void 0 !== VV ? VV : null);
            const PV = "newPlayerDeal" === NV.source || "loginResume" === NV.source && void 0 !== NV.highlight && (0, JZ.h)(SV).includes(NV.highlight);
            oV((VV => PV ? VV + 1 : 0)), aV(null), "gift" === NV.mode && NV.giftRecipientName ? cV.choose(NV.giftRecipientName, "prefilled") : cV.clear(), "gift" !== NV.mode || NV.giftRecipientName || AV()
          }
        } else oV(0)
      }), [pV, NV]), (0, EX.D)(pV, NV, (VV => {
        (0, WX.reportAnalyticsClick)({
          id: "store.open",
          value: VV
        })
      }));
      const yV = (0, JZ.V)(),
        xV = null !== vV && null === yV && null === (0, JZ.l)((0, JZ.d)(SV)) && (0, JZ.h)(SV).includes(vV);
      (0, tV.useEffect)((() => {
        if (!vV) return;
        const VV = setTimeout((() => {
          DV(null)
        }), xV ? 15e3 : 4e3);
        return () => {
          clearTimeout(VV)
        }
      }), [vV, xV]), (0, tV.useLayoutEffect)((() => {
        const VV = hV.current;
        if (!pV || !VV) return qV.current = null, void(GV.current = null);
        var XV;
        if (sV) qV.current = sV, null === (XV = VV.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === XV || XV.focus();
        else if (qV.current) {
          const XV = GV.current;
          null !== XV && (VV.scrollTop = XV);
          const PV = VV.querySelector(`[data-store-item="${qV.current}"]`);
          if (PV) {
            const tV = PV.getBoundingClientRect(),
              pV = VV.getBoundingClientRect();
            PV.focus({
              preventScroll: null !== XV && tV.bottom > pV.top && tV.top < pV.bottom
            })
          }
          qV.current = null
        }
      }), [sV, pV]), (0, tV.useEffect)((() => {
        aV(null)
      }), [cV.query]), (0, tV.useEffect)((() => {
        if (!iV) return;
        const VV = setTimeout((() => {
          uV(null)
        }), 8e3);
        return () => {
          clearTimeout(VV)
        }
      }), [iV]);
      const VX = SV.superRankInfo,
        XX = SV.getOwnedCosmeticPacks(),
        PX = (0, kj.o)(cV.query),
        pX = (0, kj.h)({
          mode: PX,
          playerKnown: ZV,
          superRankInfo: VX,
          soldTierId: (0, MV.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: XX,
          packs: fj.t,
          recipient: cV.recipient
        }),
        fX = SV.isLoggedIn();
      (0, tV.useEffect)((() => {
        if (!fX || !pV) return;
        const VV = (0, JZ.h)(SV),
          XV = (0, EX.C)((XV => !0 !== XV.newPlayerDeal && !VV.includes(XV.item))),
          PV = XV && (0, kj.m)(XV, fj.t);
        XV && PV && ((0, WX.reportAnalyticsClick)({
          id: "store.login_resume",
          value: XV.item
        }), (0, EX.q)(PV))
      }), [fX, pV]);
      const IX = pV && "gift" === PX,
        SX = (0, tV.useRef)(IX);
      SX.current = IX;
      const gX = "none" !== cV.recipient.status,
        jX = (0, tV.useRef)(!1);
      (0, tV.useEffect)((() => {
        IX ? gX && !jX.current && (jX.current = !0, async function(VV) {
          var XV;
          if ("gift" === (null === (XV = (0, xZ.m)()) || void 0 === XV ? void 0 : XV.show)) return void mZ(xZ.c);
          const PV = await (0, gj.h)();
          null !== PV && PV.ungiftable > 0 && VV() && mZ(PV)
        }((() => SX.current))) : jX.current = !1
      }), [IX, gX]);
      const ZX = (0, kj.s)({
        superRankDaysLeft: pX.superRankDaysLeft,
        openedThisSession: Xc || pV,
        seenNewItems: (0, EX.j)()
      });
      (0, tV.useEffect)((() => {
        (0, EX.z)(ZX)
      }), [ZX]);
      const cX = "self" === PX,
        bX = qZ(pV, pV && cX && "board" === TV.kind);
      if (!pV || !jV) return null;
      const kX = LV > kV && kV <= 700,
        LX = !kX && LV <= 420,
        wX = "gift" === PX ? Pc(cV.recipient) : null,
        nX = null !== KV,
        eX = "gift" === PX ? {
          name: wX,
          cosmetics: cV.recipientCosmetics,
          gift: !0
        } : {
          name: ZV && SV.getPlayerName() || null,
          cosmetics: SV.getPlayerCosmetics(),
          gift: !1
        };

      function sX(VV, XV) {
        (0, WX.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${XV?"gift":"self"}:${VV}`
        }), XV && (cV.recordGift(XV.name, VV), YX(XV))
      }

      function YX(VV) {
        ! function(VV) {
          try {
            sP.l.setItem(Lj, (0, kj.z)(wj(), VV))
          } catch {}
        }({
          name: VV.name,
          cosmetics: VV.cosmetics
        }), nV(Vc), uV((XV => {
          var PV;
          return {
            name: VV.name,
            seq: (null !== (PV = null === XV || void 0 === XV ? void 0 : XV.seq) && void 0 !== PV ? PV : 0) + 1
          }
        }))
      }
      async function UX(VV) {
        var XV, PV;
        if (JV.current) return;
        aV(null), DV(null);
        const tV = "gift" === PX ? {
          name: Pc(cV.recipient),
          cosmetics: cV.recipientCosmetics
        } : null;
        if (tV && !tV.name) return void AV();
        const pV = "superRank" === VV ? (0, MV.t)(Date.now()).id : (0, Ij.c)(VV);
        JV.current = !0;
        const fV = await (0, cj.c)(pV, null !== (XV = null === tV || void 0 === tV ? void 0 : tV.name) && void 0 !== XV ? XV : null, BV.f);
        if (JV.current = !1, !fV) return;
        WV(VV);
        const IV = await gj.i.purchase(pV, null !== (PV = null === tV || void 0 === tV ? void 0 : tV.name) && void 0 !== PV ? PV : null, fV);
        if (WV(null), IV) return IV === Sj.c.rankTierNotSold && (0, HV.e)(pV), void aV(IV);
        sX(VV, tV), tV ? (0, bj.g)(pV, fV, tV.name) : (0, UZ.e)(pV)
      }
      const CX = IV()("Store", {
        StoreGift: "gift" === PX,
        StorePortrait: kX,
        StoreCompact: LX
      });
      if ("pack" === TV.kind) {
        const VV = TV.pack,
          XV = pX.packs.find((XV => XV.pack === VV));
        return (0, bV.jsx)("div", {
          ref: hV,
          className: "CosmeticShopContainer",
          children: (0, bV.jsx)(Zj.g, {
            pack: VV,
            onBack: () => {
              nV(Vc)
            },
            onPurchased: XV => {
              sX(VV, XV ? {
                name: XV,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === PX && wX && XV && (0, bV.jsxs)(bV.Fragment, {
              children: [(0, bV.jsx)(aj.h, {
                state: XV.state,
                item: VV,
                price: (lX = VV, "superRank" === lX ? (0, MV.t)(Date.now()).price : (0, Ij.d)(lX)),
                busy: nX,
                onAct: () => {
                  UX(VV)
                },
                onNeedRecipient: () => {
                  nV(Vc), AV()
                },
                highlight: vV === VV
              }), dV && (0, bV.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: fV(dV)
              })]
            }),
            ownedPacks: XX,
            startAsGift: "gift" === PX,
            initialGiftRecipient: "gift" === PX ? null !== wX && void 0 !== wX ? wX : cV.query.trim() : "",
            highlightCta: vV === VV
          }, VV)
        })
      }
      var lX;
      return "superRank" === TV.kind && null !== pX.superRank ? (0, bV.jsx)("div", {
        ref: hV,
        className: IV()(CX, "StoreDetailView"),
        children: (0, bV.jsx)(eZ, {
          state: pX.superRank.state,
          daysLeft: pX.superRankDaysLeft,
          wearer: eX,
          mode: PX,
          giftName: wX,
          busy: nX,
          highlight: "superRank" === vV,
          purchaseError: dV,
          onBack: () => {
            nV(Vc)
          },
          onChooseRecipient: () => {
            nV(Vc), AV()
          },
          onAct: () => {
            UX("superRank")
          }
        })
      }) : (0, bV.jsxs)("div", {
        ref: hV,
        className: CX,
        onScroll: VV => {
          GV.current = VV.currentTarget.scrollTop
        },
        children: [(0, bV.jsx)("div", {
          className: "StoreTopRow",
          children: (0, bV.jsx)(dj, {
            selfName: ZV ? SV.getPlayerName() : "",
            giftRecipient: cV,
            suggestionsVersion: null !== (XV = null === iV || void 0 === iV ? void 0 : iV.seq) && void 0 !== XV ? XV : 0,
            pulseSignal: OV,
            disabled: nX || !ZV
          })
        }), iV && (0, bV.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            uV(null)
          },
          children: [(0, bV.jsx)(jj.b, {
            showSignal: iV.seq
          }), kj.e, " ", fV("store:giftSent", {
            name: iV.name
          })]
        }, iV.seq), !iV && dV && (0, bV.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: fV(dV)
        }), cX && bX.claimFailed, (0, bV.jsx)(wZ, {
          layout: pX,
          mountAtOnce: null !== qV.current,
          bundleGift: "gift" === PX ? {
            recipientName: wX,
            lookingUp: "pending" === cV.recipient.status,
            busy: nX,
            onNeedRecipient: AV,
            onSent: VV => {
              (0, WX.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), YX({
                name: VV,
                cosmetics: cV.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, kj.v)(VX),
          busy: nX,
          highlightItem: vV,
          onOpen: function(VV) {
            (0, WX.reportAnalyticsClick)({
              id: "store.item_open",
              value: VV
            }), nV((0, EX.i)(VV))
          },
          onAct: UX,
          onNeedRecipient: AV,
          dailyDropTile: cX && bX.tile,
          rankWearer: eX,
          dealBanner: "self" === PX && null !== yV && (0, bV.jsx)(AZ, {
            view: yV,
            highlight: vV,
            scrollSignal: QV,
            onScrolledIntoView: () => {
              oV(0)
            }
          })
        }), bX.reveal]
      })
    }));
    var pc = PV(3988),
      fc = PV(10594),
      Ic = PV(10388),
      Sc = PV(4351),
      gc = PV(3981),
      jc = PV(1646),
      Zc = PV(4082),
      cc = PV(4093),
      bc = PV(4101),
      kc = PV(4110),
      Lc = PV(4163),
      Tc = PV(4148),
      wc = PV(3620),
      nc = PV(3691),
      ec = PV(3637),
      sc = PV(2410),
      Yc = PV(4122),
      Uc = PV(4933),
      Cc = PV(3694),
      lc = PV(945);

    function Ec(VV) {
      let {
        show: XV
      } = VV;
      return XV ? (0, bV.jsx)(Oc, {}) : null
    }

    function Oc() {
      const {
        t: VV
      } = (0, gV.F)(), {
        followsLeader: XV
      } = (0, gc.f)(), {
        loading: PV,
        friends: pV,
        requests: fV,
        invites: jV,
        sameNetwork: cV
      } = (0, cX.k)(), {
        userContext: kV
      } = (0, eV.d)(), {
        hideSocialLocationFrom: LV
      } = (0, rV.k)(["hideSocialLocationFrom"]), TV = lc.m && (0, KX.j)(LV), [wV, nV] = (0, tV.useState)(Cc.i);
      (0, tV.useEffect)((() => {
        (0, Cc.b)()
      }), []);
      const sV = fV.map((VV => VV.name)),
        {
          state: YV,
          recentRequesters: UV
        } = (0, Tc.n)(),
        CV = new Map([...("loaded" === YV.status ? YV.recentPlayers : []).map((VV => [VV.preview.name, VV])), ...UV.map((VV => [VV.name, VV]))]);
      return (0, bV.jsx)("div", {
        className: "SocialMenu",
        children: (0, bV.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, bV.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, bV.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, bV.jsx)(kc.d, {
                label: VV("socialBar:addFriend")
              }), (0, bV.jsx)(Uc.b, {
                analyticsValue: "social_menu"
              }), (0, bV.jsx)(Yc.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), jV.length > 0 && (0, bV.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, bV.jsx)(kc.d, {
                label: VV("socialBar:invites"),
                meta: jV.length
              }), jV.map((XV => (0, bV.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, bV.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, bV.jsx)(wc.d, {
                    invite: XV
                  })
                }), (0, bV.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, bV.jsx)(wc.h, {
                    invite: XV
                  })
                }), (0, bV.jsx)(ZV.k, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, nc.d)(XV)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${XV.destination.kind}`
                  },
                  children: VV("general:join")
                }), (0, bV.jsx)(jc.h, {
                  tooltipInner: (0, bV.jsx)(bV.Fragment, {
                    children: VV("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, bV.jsx)(ZV.e, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === wV || void 0 === wV ? void 0 : wV.kind) && wV.inviteId === XV.id,
                    onClick: () => {
                      cX.e.declineInvite(XV.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${XV.destination.kind}`
                    },
                    children: (0, bV.jsx)(SV.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, XV.id)))]
            }), (0, bV.jsxs)("div", {
              className: IV()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !PV && 0 === fV.length
              }),
              children: [(0, bV.jsx)(kc.d, {
                label: (0, bV.jsxs)(bV.Fragment, {
                  children: [(0, bV.jsx)(SV.e, {
                    name: sc.f
                  }), " ", VV("socialBar:requests")]
                }),
                meta: (0, bV.jsxs)(bV.Fragment, {
                  children: [fV.length, fV.length === KX.k && (0, bV.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: VV("socialBar:limitReached")
                  })]
                })
              }), PV && (0, bV.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, bV.jsx)(FV.d, {})
              }), !PV && 0 === fV.length && (0, bV.jsx)("div", {
                className: "SocialMenuEmpty",
                children: VV("socialBar:noFriendRequests")
              }), !PV && fV.length > 0 && (0, bV.jsx)("div", {
                className: "PlayerRows",
                children: (0, bV.jsx)(bS.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [fV],
                  children: fV.map(((XV, PV) => {
                    const tV = CV.get(XV.name);
                    return (0, bV.jsxs)(cc.h, {
                      playerSocialPreview: XV,
                      zIndex: fV.length - PV,
                      padDefaultFocus: (0, Cc.h)(wV, XV.name, PV),
                      status: tV && (0, bV.jsx)(Lc.b, {
                        gameNameWithVariation: tV.gameNameWithVariation,
                        isPrivateLobby: tV.isPrivateLobby
                      }),
                      children: [(0, bV.jsx)(jc.h, {
                        tooltipInner: (0, bV.jsx)(bV.Fragment, {
                          children: VV("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, bV.jsx)(ZV.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            nV((0, Cc.f)(sV, PV)), (0, ec.f)(XV.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, bV.jsx)(SV.e, {
                            name: "check"
                          })
                        })
                      }), (0, bV.jsx)(jc.h, {
                        tooltipInner: (0, bV.jsx)(bV.Fragment, {
                          children: VV("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, bV.jsx)(ZV.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            nV((0, Cc.f)(sV, PV)), (0, ec.f)(XV.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, bV.jsx)(SV.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${XV.name}_${XV.isError}`)
                  }))
                })
              })]
            }), (0, bV.jsx)(Lc.j, {})]
          }), (0, bV.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, bV.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, bV.jsx)(kc.d, {
                label: VV("socialBar:party")
              }), (0, bV.jsx)(Zc.e, {})]
            }), lc.m && !PV && cV.length > 0 && (0, bV.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, bV.jsx)(kc.d, {
                label: (0, bV.jsxs)(bV.Fragment, {
                  children: [(0, bV.jsx)(SV.e, {
                    name: "wifi"
                  }), " ", VV("socialBar:sameNetwork")]
                }),
                meta: cV.length
              }), (0, bV.jsx)(bc.c, {
                players: cV,
                friends: pV,
                followsLeader: XV
              })]
            }), (0, bV.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [TV && (0, bV.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, bV.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, bV.jsx)(SV.e, {
                    name: "info-circle"
                  })
                }), (0, bV.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: VV("socialBar:locationIsHidden")
                })]
              }), (0, bV.jsx)(kc.d, {
                label: (0, bV.jsxs)(bV.Fragment, {
                  children: [(0, bV.jsx)(SV.e, {
                    name: sc.c
                  }), " ", VV("socialBar:friends")]
                }),
                meta: (0, bV.jsxs)(bV.Fragment, {
                  children: [pV.length, pV.length >= (0, KX.c)(kV.getPlayerRanks()) && (0, bV.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: VV("socialBar:limitReached")
                  })]
                })
              }), PV && (0, bV.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, bV.jsx)(FV.d, {})
              }), !PV && 0 === pV.length && (0, bV.jsx)("div", {
                className: "SocialMenuEmpty",
                children: VV("socialBar:noFriends")
              }), !PV && pV.length > 0 && (0, bV.jsx)("div", {
                className: "PlayerRows",
                children: (0, bV.jsx)(bS.e, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [pV],
                  children: pV.map(((VV, PV) => (0, bV.jsx)(cc.h, {
                    playerSocialPreview: VV,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: VV => {
                      cX.e.removeFriendFromState(VV)
                    },
                    zIndex: pV.length - PV,
                    children: (0, bV.jsx)(cc.e, {
                      friend: VV,
                      followsLeader: XV,
                      analyticsSurface: "social_menu"
                    })
                  }, `${VV.name}_${VV.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var Fc = PV(3908),
      Kc = PV(5438);
    var rc = PV(1326),
      Wc = PV(4295),
      dc = PV(5440);

    function ac(VV) {
      let {
        count: XV,
        claiming: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return 0 === XV ? null : (0, bV.jsx)(ZV.k, {
        className: "SeasonPassClaimAllButton",
        loading: PV,
        onClick: () => {
          Kc.f.claimAll().catch((VV => {
            console.error("Failed to claim all season pass rewards", VV)
          }))
        },
        children: tV("seasonPass:claimAll", {
          count: XV
        })
      })
    }

    function ic(VV) {
      let {
        view: XV,
        claiming: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)(), {
        userContext: pV
      } = (0, eV.d)(), {
        config: fV,
        state: IV,
        tier: jV,
        xpIntoTier: ZV,
        xpForNextTier: cV
      } = XV, kV = Date.now(), LV = (0, dc.h)(XV, kV), TV = jV >= fV.tierCount, wV = LV && !TV && cV > 0, nV = cV > 0 && !TV ? Math.min(100, ZV / cV * 100) : 100, sV = null !== XV.xpBoost && XV.xpBoost.endsAtMs > kV ? XV.xpBoost : null;
      return (0, bV.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, bV.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, bV.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: tV("seasonPass:titleSeason", {
              season: (0, Hj.y)(tV, IV.seasonId)
            })
          }), (0, bV.jsx)(jc.d, {
            className: "SeasonPassHeaderInfo",
            icon: "circle-question",
            hoverInfo: (0, bV.jsxs)("ul", {
              className: "SeasonPassInfoTooltip",
              children: [(0, bV.jsx)("li", {
                children: tV("seasonPass:infoEarnXp", {
                  xp: 10
                })
              }), (0, bV.jsx)("li", {
                children: tV("seasonPass:infoTiers", {
                  xp: fV.xpPerTier,
                  tiers: fV.tierCount
                })
              }), (0, bV.jsx)("li", {
                children: tV("seasonPass:infoTracks")
              }), (0, bV.jsx)("li", {
                children: tV("seasonPass:infoHyperLater")
              })]
            })
          })]
        }), (0, bV.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, bV.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, bV.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: tV("seasonPass:tier"),
              "aria-label": `${tV("seasonPass:tier")} ${jV}`,
              children: jV
            }), (0, bV.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(nV),
              children: [(0, bV.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${nV}%`
                }
              }), (0, bV.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [TV && tV("seasonPass:passComplete"), wV && tV("seasonPass:xpProgress", {
                  xp: ZV,
                  xpForNextTier: cV
                })]
              })]
            }), wV && (0, bV.jsxs)(bV.Fragment, {
              children: [(0, bV.jsx)(SV.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, bV.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: jV + 1
              })]
            })]
          }), (0, bV.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, bV.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, bV.jsx)(SV.e, {
                name: "hourglass"
              }), " ", LV ? tV("seasonPass:endsIn", {
                time: (0, Wc.d)((XV.endsAtMs - kV) / 6e4)
              }) : (0, Hj.c)(XV.claimEndsAtMs, tV, kV)]
            }), LV && !TV && sV && (0, bV.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, bV.jsx)(SV.e, {
                name: "angles-up"
              }), " ", tV("seasonPass:xpBoostActive", {
                multiplier: sV.multiplier,
                time: (0, Wc.d)(Math.ceil((sV.endsAtMs - kV) / 6e4))
              })]
            }), LV && !TV && !sV && (0, bV.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: tV("seasonPass:playToEarn")
            }), pV.type === rc.d.ANONYMOUS && (0, bV.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: tV("seasonPass:logInToKeep")
            })]
          })]
        }), (0, bV.jsx)(ac, {
          count: XV.claimable.length,
          claiming: PV
        })]
      })
    }
    var zc = PV(5491),
      uc = PV(4249),
      vc = PV(4326),
      Dc = PV(5337),
      Bc = PV(4883),
      Qc = PV(4885),
      oc = PV(36532),
      hc = PV(36539),
      qc = PV(36554);

    function Gc(VV) {
      let {
        reward: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        userContext: tV
      } = (0, eV.d)(), pV = (0, nV.c)(), fV = tV.getOwnedCosmeticPacks(), IV = (0, Hj.r)(XV);
      if ("cosmetic" !== XV.kind || null === XV.pack || !fV.includes(XV.pack) || null === IV) return null;
      if (0 === Object.keys(IV.cosmetics).length) return null;
      const jV = (0, qc.f)(tV.dailyDrop, fV),
        cV = (0, hc.j)(IV.cosmetics, tV.getPlayerCosmetics(), fV, ((VV, XV) => (0, qc.h)(jV, VV, XV))),
        kV = 0 === cV.length;
      return (0, bV.jsxs)(ZV.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: kV,
        onClick: () => {
          (0, oc.b)(tV, cV), pV()
        },
        children: [kV && (0, bV.jsx)(SV.e, {
          name: "check"
        }), PV(kV ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function Jc(VV, XV, PV, tV) {
      const pV = (0, bV.jsxs)(bV.Fragment, {
        children: [(0, bV.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, bV.jsx)(zc.d, {
            reward: XV
          })
        }), (0, bV.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, bV.jsx)("b", {
            children: VV("seasonPass:skipCardTitle", {
              tier: PV
            })
          }), (0, bV.jsx)("span", {
            children: VV("seasonPass:skipCardDetail", {
              reward: (0, Hj.k)(XV, VV)
            })
          })]
        })]
      });
      return (0, cj.e)(VV("seasonPass:skipTitle"), pV, tV)
    }
    async function Nc(VV, XV) {
      const PV = await Kc.f.skipToTier(VV, XV);
      return gj.i.refresh(), null === PV && (0, WX.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${VV}:${XV}`
      }), PV
    }

    function Rc(VV) {
      let {
        reward: XV,
        rewardKey: PV,
        tileState: pV,
        claiming: fV,
        hasHyperRank: IV,
        skipPrice: jV,
        confirmedSkipPrice: cV,
        onClaim: kV,
        closePreview: LV,
        reopenPreview: TV
      } = VV;
      const {
        t: wV
      } = (0, gV.F)(), nV = (0, mV.usePurchasesAllowed)(), [eV, sV] = (0, tV.useState)(!1), [YV, UV] = (0, tV.useState)(null), CV = (0, tV.useRef)(!1), lV = (0, tV.useRef)(!0), {
        tier: EV
      } = PV;
      (0, tV.useEffect)((() => (lV.current = !0, () => {
        lV.current = !1
      })), []), (0, tV.useEffect)((() => {
        null === cV || CV.current || (CV.current = !0, sV(!0), Nc(EV, cV).then((VV => {
          lV.current ? (sV(!1), UV(VV)) : null !== VV && eP.i.showMessage({
            translationKey: VV
          })
        })))
      }), [cV, EV]);
      return (0, bV.jsxs)(bV.Fragment, {
        children: [(0, bV.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === pV && (0, bV.jsx)(Gc, {
            reward: XV
          }), "claimable" === pV && (0, bV.jsx)(ZV.k, {
            loading: fV,
            padDefaultFocus: !0,
            onClick: kV,
            children: wV("seasonPass:claimShort")
          }), (null !== jV || eV) && (0, bV.jsx)(ZV.k, {
            className: "SeasonPassRewardPreviewSkip",
            loading: eV,
            padDefaultFocus: !0,
            onClick: () => {
              null !== jV && (async VV => {
                LV();
                const PV = await Jc(wV, XV, EV, VV);
                TV(PV ? VV : null)
              })(jV)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${EV}:${jV}`
            },
            children: (0, bV.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [wV("seasonPass:skipToTier", {
                tier: EV
              }), (0, bV.jsx)("span", {
                children: "\xb7"
              }), (0, bV.jsx)(yZ.e, {
                amount: null !== jV && void 0 !== jV ? jV : cV
              })]
            })
          }), !IV && nV && (0, bV.jsxs)(ZV.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              LV(), (0, EX.q)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === XV.kind ? XV.id : XV.kind
            },
            children: [(0, bV.jsx)(OI.c, {}), " ", wV("homePage:getHyperRank")]
          })]
        }), null !== YV && (0, bV.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, bV.jsx)(SV.e, {
            name: "triangle-exclamation"
          }), " ", wV(YV)]
        })]
      })
    }
    let Mc = null;

    function Ac(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tV = YX.NotificationProvider.showCustomPopup({
        body: (0, bV.jsx)(Hc, {
          reward: VV,
          rewardKey: XV,
          confirmedSkipPrice: PV
        })
      });
      Mc = tV, tV.getResult().finally((() => {
        Mc === tV && (Mc = null)
      }))
    }

    function yc() {
      var VV;
      null === (VV = Mc) || void 0 === VV || VV.tearDownNotification()
    }
    const xc = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Hc(VV) {
      var XV;
      let {
        reward: PV,
        rewardKey: tV,
        confirmedSkipPrice: pV
      } = VV;
      const {
        t: fV
      } = (0, gV.F)(), {
        userContext: jV
      } = (0, eV.d)(), ZV = (0, Kc.h)("listen"), cV = "loaded" === ZV.status ? ZV.view : null, kV = (0, Hj.x)(PV), LV = null === kV && null !== (0, Hj.r)(PV), {
        tier: TV,
        track: wV
      } = tV, nV = null !== cV && TV === cV.config.tierCount, sV = null !== (XV = null === cV || void 0 === cV ? void 0 : cV.tileState(tV)) && void 0 !== XV ? XV : null, YV = (0, Dc.d)((0, Hj.m)(PV));
      return (0, bV.jsxs)("div", {
        className: IV()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${wV}`, {
          SeasonPassRewardPreviewFinal: nV
        }),
        children: [(0, bV.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, bV.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: fV("seasonPass:previewTier", {
              tier: TV
            })
          }), (0, bV.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === wV ? (0, bV.jsx)(OI.c, {}) : (0, bV.jsx)(SV.e, {
              name: "star"
            }), fV("hyper" === wV ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), nV && (0, bV.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: fV("seasonPass:finalReward")
          })]
        }), (0, bV.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Hj.k)(PV, fV)
        }), (0, bV.jsxs)("div", {
          className: IV()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== YV.src
          }),
          style: null !== YV.src ? {
            "--previewGameArt": `url("${YV.src}")`
          } : void 0,
          children: [null !== kV && (0, bV.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, bV.jsx)(Bc.b, {
              profileEffect: kV,
              name: jV.getPlayerName(),
              cosmetics: jV.getPlayerCosmetics()
            })
          }), LV && (0, bV.jsx)(Vb, {
            reward: PV
          }), null === kV && !LV && (0, bV.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, bV.jsx)(zc.d, {
              reward: PV
            })
          })]
        }), null !== cV && null !== sV && "empty" !== sV && (0, bV.jsxs)(bV.Fragment, {
          children: [(0, bV.jsxs)("div", {
            className: IV()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${sV}`),
            children: [(0, bV.jsx)(SV.e, {
              name: xc[sV]
            }), mc(fV, cV, tV, sV)]
          }), (0, bV.jsx)(Rc, {
            reward: PV,
            rewardKey: tV,
            tileState: sV,
            claiming: "loaded" === ZV.status && ZV.claimingKeys.has((0, dc.i)(tV)),
            hasHyperRank: cV.state.hasHyperRank,
            skipPrice: (0, dc.h)(cV) && ("free" === wV || cV.state.hasHyperRank) ? (0, vc.l)(cV.config, cV.state.xp, TV) : null,
            confirmedSkipPrice: pV,
            onClaim: () => {
              Kc.f.claim(tV)
            },
            closePreview: yc,
            reopenPreview: VV => {
              Ac(PV, tV, VV)
            }
          })]
        })]
      })
    }

    function mc(VV, XV, PV, tV) {
      let {
        tier: pV,
        track: fV
      } = PV;
      const IV = "hyper" === fV && !XV.state.hasHyperRank;
      switch (tV) {
        case "claimed":
          return VV("seasonPass:claimed");
        case "claimable":
          return VV("seasonPass:previewClaimable");
        case "needsHyper":
          return VV("seasonPass:previewNeedsHyper");
        default:
          return (0, dc.h)(XV) ? VV(IV ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: pV
          }) : VV("seasonPass:seasonOver")
      }
    }

    function Vb(VV) {
      let {
        reward: XV
      } = VV;
      const {
        userContext: PV
      } = (0, eV.d)(), pV = (0, tV.useRef)(null), {
        previewEmote: fV,
        playEmote: IV
      } = (0, Qc.c)(), SV = (0, tV.useMemo)((() => (0, Hj.r)(XV)), [XV]), gV = SV.emote;
      return (0, bV.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, bV.jsx)(tV.Suspense, {
          fallback: (0, bV.jsx)(FV.d, {}),
          children: (0, bV.jsx)(pZ.c, {
            ref: pV,
            framing: "showcase",
            forcedCosmetics: SV.cosmetics,
            og: fV.id,
            emotePlaySeq: fV.seq,
            onReady: () => {
              var VV, XV;
              null === (VV = pV.current) || void 0 === VV || VV.resetCamera(), null === (XV = pV.current) || void 0 === XV || XV.setAllCosmetics(PV.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== gV && IV(gV)
            }
          })
        })
      })
    }

    function Xb(VV) {
      let {
        waitingCount: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)();
      return (0, mV.usePurchasesAllowed)(), (0, HV.k)(), (0, vS.m)() ? (0, bV.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [XV > 0 && (0, bV.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === XV ? PV("seasonPass:hyperRewardWaiting") : PV("seasonPass:hyperRewardsWaiting", {
            count: XV
          })
        }), (0, bV.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, bV.jsxs)(ZV.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, EX.q)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, bV.jsx)(OI.c, {}), " ", PV("homePage:getHyperRank")]
          }), XV > 0 && (0, bV.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: XV
          })]
        })]
      }) : null
    }

    function Pb(VV) {
      let {
        view: XV
      } = VV;
      const {
        t: PV
      } = (0, gV.F)(), {
        config: pV,
        state: fV
      } = XV, IV = pV.tierCount, SV = (0, dc.h)(XV) ? (0, vc.l)(pV, fV.xp, IV) : null, [jV, cV] = (0, tV.useState)(null), kV = (0, tV.useRef)(!0);
      if ((0, tV.useEffect)((() => (kV.current = !0, () => {
          kV.current = !1
        })), []), null === SV && null === jV) return null;
      return (0, bV.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, bV.jsx)(jc.h, {
          tooltipInner: (0, bV.jsx)("div", {
            className: "CircleInfoTooltip",
            children: PV(fV.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, bV.jsx)(ZV.k, {
            loading: null !== jV,
            onClick: () => {
              null !== SV && null === jV && (async VV => {
                const XV = (0, vc.h)(pV, {
                  tier: IV,
                  track: fV.hasHyperRank ? "hyper" : "free"
                });
                if (!await Jc(PV, XV, IV, VV)) return;
                cV(VV);
                const tV = await Nc(IV, VV);
                kV.current && cV(null), null !== tV && eP.i.showMessage({
                  translationKey: tV
                })
              })(SV)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${IV}:${SV}`
            },
            children: (0, bV.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [PV("seasonPass:unlockAll"), (0, bV.jsx)("span", {
                children: "\xb7"
              }), (0, bV.jsx)(yZ.e, {
                amount: null !== SV && void 0 !== SV ? SV : jV
              })]
            })
          })
        })
      })
    }
    var tb = PV(36563);

    function pb(VV) {
      var XV, PV;
      let {
        view: pV,
        claimingKeys: fV,
        hyperWaitingCount: SV,
        onClaim: jV
      } = VV;
      const {
        t: ZV
      } = (0, gV.F)(), cV = (0, tV.useRef)(null), kV = (0, tV.useRef)(null);
      (0, XZ.e)(kV);
      const {
        config: LV,
        tier: TV,
        xpIntoTier: wV,
        xpForNextTier: nV,
        state: sV
      } = pV, YV = (0, eV.d)().userContext.getOwnedCosmeticPacks(), UV = (0, dc.h)(pV), CV = (0, tV.useRef)(!1), lV = null !== (XV = null === (PV = pV.claimable[0]) || void 0 === PV ? void 0 : PV.tier) && void 0 !== XV ? XV : Math.min(TV + 1, LV.tierCount);
      (0, tV.useLayoutEffect)((() => {
        if (CV.current) return;
        const VV = cV.current,
          XV = VV.querySelector(`[data-tier="${lV}"]`).getBoundingClientRect(),
          PV = VV.getBoundingClientRect();
        VV.scrollLeft += XV.left - PV.left - .3 * VV.clientWidth, VV.scrollTop += XV.top - PV.top - .3 * VV.clientHeight
      }), [lV]), (0, tV.useEffect)((() => {
        const VV = cV.current;

        function XV(XV) {
          CV.current = !0, Math.abs(XV.deltaY) <= Math.abs(XV.deltaX) || VV.scrollWidth <= VV.clientWidth || (XV.preventDefault(), VV.scrollLeft += XV.deltaY)
        }
        return VV.addEventListener("wheel", XV, {
          passive: !1
        }), () => {
          VV.removeEventListener("wheel", XV)
        }
      }), []);
      const EV = nV > 0 ? wV / nV : 1;
      return (0, bV.jsxs)("div", {
        className: IV()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !sV.hasHyperRank
        }),
        children: [(0, bV.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, bV.jsxs)("div", {
            className: IV()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !sV.hasHyperRank
            }),
            ref: kV,
            children: [(0, bV.jsx)(uc.b, {
              track: "hyper",
              name: ZV("seasonPass:hyperTrack"),
              locked: !sV.hasHyperRank
            }), !sV.hasHyperRank && (0, bV.jsx)(Xb, {
              waitingCount: SV
            })]
          }), (0, bV.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, bV.jsx)(uc.b, {
              track: "free",
              name: ZV("seasonPass:freeTrack")
            })
          })]
        }), (0, bV.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: cV,
          onPointerDown: () => {
            CV.current = !0
          },
          children: (0, bV.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [LV.tiers.map((VV => {
              const XV = VV.tier,
                PV = function(VV, XV, PV) {
                  if (VV <= XV) return "reached";
                  return PV && VV === XV + 1 ? "earning" : "locked"
                }(XV, TV, UV),
                tV = "earning" === PV;
              return (0, bV.jsx)(fb, {
                tierRewards: VV,
                final: XV === LV.tierCount,
                nodeState: PV,
                progress: tV ? EV : 0,
                freeState: pV.tileState({
                  tier: XV,
                  track: "free"
                }),
                hyperState: pV.tileState({
                  tier: XV,
                  track: "hyper"
                }),
                freeClaiming: fV.has((0, dc.i)({
                  tier: XV,
                  track: "free"
                })),
                hyperClaiming: fV.has((0, dc.i)({
                  tier: XV,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Hj.i)(LV, {
                  tier: XV,
                  track: "free"
                }, YV),
                hyperOwnedSuperGems: (0, Hj.i)(LV, {
                  tier: XV,
                  track: "hyper"
                }, YV),
                hasHyperRank: sV.hasHyperRank,
                onClaim: jV
              }, XV)
            })), (0, bV.jsx)(Pb, {
              view: pV
            })]
          })
        })]
      })
    }
    const fb = (0, tV.memo)((function(VV) {
      let {
        tierRewards: XV,
        final: PV,
        nodeState: tV,
        progress: pV,
        freeState: fV,
        hyperState: SV,
        freeClaiming: gV,
        hyperClaiming: jV,
        freeOwnedSuperGems: ZV,
        hyperOwnedSuperGems: cV,
        hasHyperRank: kV,
        onClaim: LV
      } = VV;
      const {
        tier: TV
      } = XV;
      return (0, bV.jsxs)("div", {
        className: IV()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: PV
        }),
        "data-tier": TV,
        children: [(0, bV.jsx)(Sb, {
          tier: TV,
          track: "hyper",
          reward: XV.hyper,
          tileState: SV,
          claiming: jV,
          ownedSuperGems: cV,
          hyperMark: Ib(kV, SV),
          final: PV,
          onClaim: LV
        }), (0, bV.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, bV.jsx)("span", {
            className: IV()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === tV
            }),
            children: "earning" === tV && (0, bV.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * pV + "%"
              }
            })
          }), (0, bV.jsx)("span", {
            className: IV()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === tV
            })
          }), (0, bV.jsx)(tb.d, {
            tier: TV,
            state: tV,
            progress: pV
          })]
        }), (0, bV.jsx)(Sb, {
          tier: TV,
          track: "free",
          reward: XV.free,
          tileState: fV,
          claiming: gV,
          ownedSuperGems: ZV,
          hyperMark: null,
          final: PV,
          onClaim: LV
        })]
      })
    }));

    function Ib(VV, XV) {
      return VV ? null : "claimed" === XV ? "bolt" : "padlock"
    }

    function Sb(VV) {
      let {
        tier: XV,
        track: PV,
        reward: tV,
        tileState: pV,
        claiming: fV,
        ownedSuperGems: IV,
        hyperMark: SV,
        final: jV,
        onClaim: ZV
      } = VV;
      const {
        t: cV
      } = (0, gV.F)();
      return tV ? (0, bV.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${PV}`,
        children: (0, bV.jsx)(zc.h, {
          reward: tV,
          tileState: pV,
          track: PV,
          size: "large",
          onClaim: () => {
            ZV({
              tier: XV,
              track: PV
            })
          },
          claiming: fV,
          hyperMark: SV,
          ownedSuperGems: IV,
          onPreview: () => {
            Ac(tV, {
              tier: XV,
              track: PV
            })
          },
          children: jV && (0, bV.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: cV("seasonPass:finalReward")
          })
        })
      }) : (0, bV.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${PV}`
      })
    }

    function gb(VV) {
      let {
        show: XV
      } = VV;
      return XV ? (0, bV.jsx)(jb, {}) : null
    }

    function jb() {
      const {
        t: VV
      } = (0, gV.F)(), XV = (0, Kc.h)();
      return (0, tV.useEffect)((() => yc), []), (0, bV.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === XV.status && (0, bV.jsx)(FV.d, {}), "error" === XV.status && (0, bV.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, bV.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: VV("seasonPass:errorLoad")
          }), (0, bV.jsx)(ZV.d, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              Kc.f.retry()
            },
            children: VV("seasonPass:retry")
          })]
        }), "noSeason" === XV.status && (0, bV.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, bV.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Hj.g)(VV)
          })
        }), "loaded" === XV.status && (0, bV.jsx)(Zb, {
          view: XV.view,
          claimingKeys: XV.claimingKeys
        })]
      })
    }

    function Zb(VV) {
      let {
        view: XV,
        claimingKeys: PV
      } = VV;
      const tV = XV.config.tiers.filter((VV => "needsHyper" === XV.tileState({
          tier: VV.tier,
          track: "hyper"
        }))).length,
        pV = PV.size > 0;
      return (0, bV.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, bV.jsx)(ic, {
          view: XV,
          claiming: pV
        }), (0, bV.jsx)(pb, {
          view: XV,
          claimingKeys: PV,
          hyperWaitingCount: tV,
          onClaim: cb
        }), (0, bV.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, bV.jsx)(ac, {
            count: XV.claimable.length,
            claiming: pV
          }), !XV.state.hasHyperRank && (0, bV.jsx)(Xb, {
            waitingCount: tV
          })]
        })]
      })
    }

    function cb(VV) {
      Kc.f.claim(VV).catch((VV => {
        console.error("Failed to claim season pass reward", VV)
      }))
    }
    var bb = PV(3573),
      kb = PV(6108);
    var Lb = PV(4602),
      Tb = PV(36572);
    const wb = VV => {
        let {
          action: XV,
          padAction: PV
        } = VV;
        const {
          isTouchScreen: tV
        } = (0, rV.k)(["isTouchScreen"]), pV = (0, Sp.x)();
        return tV && !pV ? null : (0, bV.jsx)(Ht.d, {
          className: "EverythingMenuTabKey",
          noaAction: XV,
          padHidesKey: !0,
          padMenuShortcut: PV
        })
      },
      nb = (0, tV.memo)((function() {
        const {
          t: VV
        } = (0, gV.F)(), {
          gameState: XV,
          openEverythingMenuName: PV,
          crosshairGameView: fV,
          everythingMenuOverLoadingScreen: SV
        } = (0, rV.k)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: jV
        } = (0, eV.d)(), cV = (0, tI.j)(Date.now()), kV = (0, mV.usePurchasesAllowed)(), LV = (0, EX.I)(), {
          view: TV
        } = (0, wP.t)(), wV = "dot" === LV || null === LV && "ready" === (null === TV || void 0 === TV ? void 0 : TV.kind), nV = (VV, XV) => (0, bV.jsx)(wb, {
          action: VV,
          padAction: XV
        }), [sV, YV] = (0, tV.useState)(null), [CV, lV] = (0, tV.useState)(null), EV = (0, tV.useRef)(null), OV = (0, tV.useRef)(null);
        (0, tV.useEffect)((() => {
          var VV;
          const XV = null === (VV = OV.current) || void 0 === VV ? void 0 : VV.querySelector(".EverythingMenuTabActive");
          null === XV || void 0 === XV || XV.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [PV]);
        const FV = {
            ..."inGame" === XV ? {} : (0, ZV.W)({
              focusOnClick: !1
            }),
            ...cI.d
          },
          KV = VV => {
            const XV = (0, bI.f)((XV => {
              (0, ZV.S)(XV.currentTarget), rV.b.set({
                openEverythingMenuName: VV
              })
            }), "pointerup");
            return {
              ...FV,
              onPointerDown: VV => {
                FV.onPointerDown(VV), XV.onPointerDown(VV)
              },
              onPointerUp: VV => {
                FV.onPointerUp(VV), XV.onPointerUp(VV)
              },
              onClick: XV.onClick
            }
          },
          WV = !1,
          dV = null !== PV;
        (0, tV.useEffect)((() => {
          PV === BX.m.CUSTOMISATION ? (0, WX.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, bb.c)()
          }) : null === PV && rV.b.get("everythingMenuOverLoadingScreen") && rV.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [PV]);
        const aV = PV !== BX.m.COSMETIC_SHOP && !fV,
          zV = PV === BX.m.SHOP;
        async function uV() {
          await async function() {
            if (!sV) return;
            await sV(), YV(null)
          }(), rV.b.set({
            openEverythingMenuName: null
          })
        }
        const vV = (0, tV.useRef)(null),
          DV = (0, tV.useCallback)((() => null !== vV.current && (0, Ic.f)(vV.current)), []);

        function BV() {
          DV() || uV()
        }(0, tV.useEffect)((() => (0, mg.A)(DV)), [DV]);
        const QV = (0, tV.useMemo)((() => "inGame" === XV ? {
            text: VV("settingsMenu:exitGame"),
            onClick: () => {
              (0, fc.d)()
            }
          } : (0, iV.isDiscordClient)() ? {
            text: VV("settingsMenu:exitGame"),
            onClick: () => {
              DX.l.discordActivity().then((VV => {
                VV.exit("User exited the game")
              }))
            }
          } : null), [XV, VV]),
          oV = dV && !fV,
          hV = "inGame" !== XV,
          qV = oV && hV,
          GV = hV || !1;
        (0, tV.useLayoutEffect)((() => {
          if (qV) return rV.b.set({
            menuCoversPage: !0
          }), () => {
            rV.b.set({
              menuCoversPage: !1
            })
          }
        }), [qV]);
        const JV = (0, tV.useRef)(null);
        ! function(VV, XV) {
          (0, tV.useEffect)((() => {
            var PV;
            const tV = (0, kb.h)();
            if (!XV || null === tV || !(0, kb.e)({
                site: iV.siteUsed,
                isMobileApp: (0, UV.isMobileApp)(),
                isTouchScreen: rV.b.get("isTouchScreen")
              })) return;
            const pV = null === (PV = VV.current) || void 0 === PV ? void 0 : PV.querySelector(".EverythingMenuBackButton");
            return pV ? tV(pV) : void 0
          }), [VV, XV])
        }(JV, oV && !(0, mg.g)(PV) && "inGame" === XV);
        const NV = (0, bV.jsx)("div", {
          className: IV()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== CV
          }),
          onClick: BV,
          children: (0, bV.jsx)(ZV.g, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, bV.jsx)(kI.b, {
          showing: dV,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: zV,
          doGameplayStartStopOnShow: "inGame" === XV,
          children: (0, bV.jsx)(TI.e, {
            className: IV()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: SV
            }),
            show: oV,
            children: (0, bV.jsx)(LI.c, {
              close: BV,
              togglePointerLock: !1,
              children: (0, bV.jsxs)("div", {
                className: "EverythingMenu",
                ref: JV,
                children: [!(0, mg.g)(PV) && (0, bV.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, bV.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [QV && (0, bV.jsx)(ZV.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        QV.onClick()
                      },
                      children: QV.text
                    }), dV && kV && (0, bV.jsx)("div", {
                      ...FV,
                      className: "EverythingMenuWallet",
                      title: VV("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, EX.q)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, bV.jsx)(pc.f, {})
                    })]
                  }), (0, bV.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: OV,
                    "data-pad-tabs": "1",
                    children: [(0, bV.jsxs)("div", {
                      ...KV(BX.m.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": PV === BX.m.SETTINGS ? "true" : void 0,
                      className: IV()("EverythingMenuTab", {
                        EverythingMenuTabActive: PV === BX.m.SETTINGS
                      }),
                      children: [VV("general:settings"), nV("OpenSettings", "pause")]
                    }), (0, bV.jsxs)("div", {
                      ...KV(BX.m.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": PV === BX.m.CUSTOMISATION ? "true" : void 0,
                      className: IV()("EverythingMenuTab", {
                        EverythingMenuTabActive: PV === BX.m.CUSTOMISATION
                      }),
                      children: [VV("general:player"), nV("OpenCharacterCustomization")]
                    }), UV.featureFlags.useSocialFeatures && (0, bV.jsxs)("div", {
                      ...KV(BX.m.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": PV === BX.m.SOCIAL ? "true" : void 0,
                      className: IV()("EverythingMenuTab", {
                        EverythingMenuTabActive: PV === BX.m.SOCIAL
                      }),
                      ...(0, WX.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, PV === BX.m.SOCIAL),
                      children: [VV("socialBar:social"), (0, bV.jsx)(Fc.c, {})]
                    }), cV && (0, bV.jsxs)("div", {
                      ...KV(BX.m.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": PV === BX.m.SEASON_PASS ? "true" : void 0,
                      className: IV()("EverythingMenuTab", {
                        EverythingMenuTabActive: PV === BX.m.SEASON_PASS
                      }),
                      children: [(0, bV.jsx)("span", {
                        children: cV.emoji
                      }), VV("seasonPass:title")]
                    }), WV, (0, wP.p)(TV) && (0, bV.jsxs)("div", {
                      ...KV(BX.m.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": PV === BX.m.COSMETIC_SHOP ? "true" : void 0,
                      className: IV()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: PV === BX.m.COSMETIC_SHOP
                      }),
                      children: [(0, bV.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: VV("store:title")
                      }), "new" === LV && (0, bV.jsx)(VZ, {}), wV && (0, bV.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === XV && (0, bV.jsxs)("div", {
                      ...KV(BX.m.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": PV === BX.m.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: IV()("EverythingMenuTab", {
                        EverythingMenuTabActive: PV === BX.m.LOBBY_LEADERBOARD
                      }),
                      children: [VV("general:lobby"), nV("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, bV.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: NV
                  })]
                }), (0, mg.g)(PV) && null === CV && NV, (0, mg.g)(PV) && null !== CV && (0, pV.createPortal)(NV, CV), (0, bV.jsxs)("div", {
                  ref: vV,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": GV ? "1" : "0.85"
                  },
                  children: [(0, bV.jsx)(XI, {
                    show: PV === BX.m.SETTINGS,
                    setBeforeResumeCallback: YV
                  }), (0, bV.jsx)(gI, {
                    show: PV === BX.m.CUSTOMISATION
                  }), (0, bV.jsx)(Yg.Provider, {
                    value: lV,
                    children: (0, bV.jsx)(tV.Suspense, {
                      fallback: null,
                      children: (0, bV.jsx)(Rg, {
                        show: PV === BX.m.SHOP
                      })
                    })
                  }), (0, bV.jsx)(tj, {
                    show: PV === BX.m.LOBBY_LEADERBOARD
                  }), kV && (0, bV.jsx)(tc, {
                    show: PV === BX.m.COSMETIC_SHOP
                  }), !kV && (0, bV.jsx)(GZ, {
                    show: PV === BX.m.COSMETIC_SHOP
                  }), (0, bV.jsx)(Ec, {
                    show: PV === BX.m.SOCIAL
                  }), (0, bV.jsx)(gb, {
                    show: PV === BX.m.SEASON_PASS
                  }), !1]
                }), (0, bV.jsx)(tV.Suspense, {
                  fallback: null,
                  children: (0, bV.jsx)(Tb.e, {})
                }), !(0, UV.isMobileApp)() && (0, Lb.m)() && (0, wI.f)(jV.getPlayerRanks()) && (0, bV.jsx)(TI.e, {
                  ref: EV,
                  className: IV()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: zV
                  }),
                  show: aV,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, bV.jsx)(Sc.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: EV
                    },
                    showing: dV && aV,
                    verticalAlign: "center",
                    horizontalAlign: zV ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36508: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => LV,
      h: () => wV
    });
    PV(36515);
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1338),
      SV = PV(1736),
      gV = PV(3972),
      jV = PV(1596),
      ZV = PV(3688),
      cV = PV(4763),
      bV = PV(3364),
      kV = PV(1452);

    function LV(VV) {
      let {
        endsAt: XV,
        className: PV
      } = VV;
      return (0, kV.jsxs)("span", {
        className: fV()("NewPlayerDealClock", PV),
        children: [(0, kV.jsx)(jV.e, {
          name: "hourglass"
        }), (0, kV.jsx)(gV.d, {
          toTime: XV
        })]
      })
    }

    function TV(VV) {
      let {
        offered: XV,
        needsLogin: PV,
        busy: tV,
        highlight: pV,
        onBuy: gV
      } = VV;
      const {
        t: jV
      } = (0, IV.F)(), {
        pack: LV
      } = XV, TV = (0, cV.f)(XV.package);
      return (0, kV.jsxs)("div", {
        className: fV()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: pV
        }),
        children: [(0, kV.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, kV.jsx)("img", {
            src: bV.c[XV.tier],
            alt: "",
            draggable: !1
          }), (0, kV.jsx)("span", {
            className: "NewPlayerDealTag",
            children: jV("newPlayerDeal:tag")
          })]
        }), (0, kV.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, kV.jsx)(ZV.e, {
            className: "NewPlayerDealPackAmount",
            amount: LV.gems
          }), (0, kV.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: jV("newPlayerDeal:split", {
              usual: LV.usualGems.toLocaleString(),
              bonus: (LV.gems - LV.usualGems).toLocaleString()
            })
          })]
        }), (0, kV.jsx)(SV.k, {
          className: "NewPlayerDealBuy",
          loading: tV,
          onClick: gV,
          ariaLabel: jV("newPlayerDeal:buyLabel", {
            amount: LV.gems.toLocaleString(),
            price: TV
          }),
          children: jV(PV ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: TV
          })
        })]
      })
    }

    function wV(VV) {
      let {
        view: XV,
        needsLogin: PV,
        busy: pV,
        highlight: SV,
        onBuy: gV
      } = VV;
      const {
        t: jV
      } = (0, IV.F)();
      return (0, kV.jsxs)("div", {
        className: fV()("NewPlayerDealPacks", XV.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [XV.packs.map(((VV, XV) => (0, kV.jsxs)(tV.Fragment, {
          children: [XV > 0 && (0, kV.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, kV.jsx)("i", {})
          }), (0, kV.jsx)(TV, {
            offered: VV,
            needsLogin: PV,
            busy: pV,
            highlight: SV === VV.pack.packageId,
            onBuy: () => {
              gV(VV)
            }
          })]
        }, VV.pack.packageId))), (0, kV.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, kV.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: jV("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36524: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => CV,
      g: () => EV
    });
    PV(36515);
    var tV = PV(4753),
      pV = PV(1763),
      fV = PV(4740),
      IV = PV(4718),
      SV = PV(4226),
      gV = PV(4237),
      jV = PV(1338),
      ZV = PV(1634),
      cV = PV(1270),
      bV = PV(1736),
      kV = PV(1596),
      LV = PV(3688),
      TV = PV(3997),
      wV = PV(3945),
      nV = PV(3954),
      eV = PV(3957),
      sV = PV(1452);
    const YV = new SV.b(gV.getBillingClient, gV.addPurchaseRecordListener);

    function UV(VV, XV) {
      null !== VV && (0, wV.r)(VV) || ((0, pV.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${XV.pack.packageId}`
      }), null !== VV && (0, wV.y)(VV), CV(XV.pack.gems))
    }

    function CV(VV) {
      ZV.NotificationProvider.showCustomPopup({
        body: XV => (0, sV.jsx)(lV, {
          gems: VV,
          close: XV
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function lV(VV) {
      let {
        gems: XV,
        close: PV
      } = VV;
      const {
        t: tV
      } = (0, jV.F)();
      return (0, sV.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, sV.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, sV.jsx)(kV.e, {
            name: "circle-check"
          }), (0, sV.jsx)(LV.e, {
            amount: XV
          }), (0, sV.jsx)("span", {
            children: tV("newPlayerDeal:added")
          })]
        }), (0, sV.jsx)(bV.k, {
          className: "NewPlayerDealAddedOk",
          onClick: PV,
          children: tV("general:ok")
        })]
      })
    }

    function EV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: PV
      } = (0, cV.d)(), pV = (VV, PV) => {
        XV(), (0, fV.b)(VV, PV, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: SV,
        notice: jV,
        buy: ZV
      } = (0, IV.c)(pV), bV = (0, gV.usePageBillingEligible)(PV), kV = (0, nV.m)(), LV = null === kV ? !bV : kV.guest && !PV.isLoggedIn();
      return {
        purchaseUnderWay: SV,
        notice: jV,
        needsLogin: LV,
        buyPack: function(XV, fV) {
          (0, wV.F)("new_player_deal.buy", (0, eV.d)(XV.arm, VV, fV.pack.packageId)), null === kV ? ZV(function(VV) {
            return {
              sku: VV.pack.packageId,
              tier: VV.tier,
              amount: VV.pack.gems,
              bonusPercent: 0,
              package: VV.package
            }
          }(fV), null, {
            followPending: !1
          }).then((VV => {
            ! function(VV, XV, PV) {
              const pV = (0, wV.d)(XV);
              switch (VV.kind) {
                case "completed":
                  UV(pV, PV);
                  break;
                case "pending":
                case "blocked":
                  YV.followForPage(VV.intentId, (() => {
                    TV.i.refresh(), UV(pV, PV)
                  }));
                  break;
                case "unknownPackage":
                  (0, wV.O)(XV, null);
                  break;
                case "failed":
                  VV.errorKey === tV.c.newPlayerDealUnavailable && (0, wV.O)(XV, null)
              }
            }(VV, PV, fV)
          })) : LV ? pV(fV.pack.packageId, null) : UV((0, wV.d)(PV), fV)
        }
      }
    }
  },
  36308: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => wV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(5954),
      IV = PV(1338),
      SV = PV(1596),
      gV = PV(1736),
      jV = PV(1786),
      ZV = PV(1634),
      cV = PV(3883),
      bV = PV(1452);
    const kV = {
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

    function LV(VV) {
      let {
        platform: XV
      } = VV;
      const PV = "youtube" === XV;
      return (0, bV.jsxs)("span", {
        className: pV()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: PV
        }),
        children: [PV && (0, bV.jsx)(cV.e, {
          variant: "white"
        }), !PV && (0, bV.jsx)(SV.e, {
          name: kV[XV].icon,
          kit: "brands"
        })]
      })
    }

    function TV(VV) {
      let {
        platform: XV,
        link: PV,
        editable: tV,
        userContext: pV,
        onLinksUpdated: cV
      } = VV;
      const {
        t: TV
      } = (0, IV.F)(), wV = kV[XV];
      if (!PV && !tV) return null;

      function nV() {
        var VV;
        if (!pV || !cV) return;
        ZV.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: wV.name
            }
          },
          prefixText: fV.t[XV],
          placeholderText: "playBloxd",
          initialValue: null !== (VV = null === PV || void 0 === PV ? void 0 : PV.handle) && void 0 !== VV ? VV : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: PV ? "general:remove" : void 0
        }).getResult().then((async VV => {
          if ("notificationTornDown" !== VV && null !== VV) try {
            "submit" === VV.type ? await jV.e.setSocialLink(pV, XV, VV.value) : await jV.e.clearSocialLink(pV, XV), cV()
          } catch (PV) {
            console.error("Failed to update social link", PV), ZV.NotificationProvider.showAlertPopup({
              title: PV.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (PV) {
        const VV = `@${PV.handle}`;
        return (0, bV.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: wV.color
          },
          href: PV.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, bV.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, bV.jsx)(LV, {
              platform: XV
            }), (0, bV.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, bV.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: VV
              })
            })]
          }), tV && (0, bV.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, gV.W)({
              stopPropagation: !0
            }),
            onClick: VV => {
              VV.stopPropagation(), VV.preventDefault(), nV()
            },
            children: (0, bV.jsx)(SV.e, {
              name: "pen-to-square"
            })
          }), !tV && (0, bV.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, bV.jsx)(SV.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, bV.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: wV.color
        },
        ...(0, gV.W)(),
        onClick: () => {
          nV()
        },
        children: [(0, bV.jsx)(LV, {
          platform: XV
        }), (0, bV.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, bV.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: wV.name
          }), (0, bV.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: TV("homePage:profileSocialLinkAdd")
          })]
        }), (0, bV.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, bV.jsx)(SV.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function wV(VV) {
      let {
        socialLinks: XV,
        editable: PV = !1,
        userContext: tV,
        onLinksUpdated: pV
      } = VV;
      if (!PV && 0 === XV.length) return null;
      const IV = new Map(XV.map((VV => [VV.platform, VV]))),
        SV = PV ? fV.r : XV.map((VV => VV.platform));
      return (0, bV.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, bV.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: SV.map((VV => (0, bV.jsx)(TV, {
            platform: VV,
            link: IV.get(VV),
            editable: PV,
            userContext: tV,
            onLinksUpdated: pV
          }, VV)))
        })
      })
    }
  },
  36475: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1452);

    function IV(VV) {
      let {
        owned: XV,
        total: PV
      } = VV;
      return PV <= 1 ? null : (0, fV.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: PV
        }, ((VV, PV) => (0, fV.jsx)("span", {
          className: pV()("TierPip", {
            Filled: PV < XV
          })
        }, PV)))
      })
    }
  },
  36501: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(70),
      pV = PV(5249);

    function fV() {
      const [VV, XV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        let VV = !0;
        return (0, pV.d)().then((() => {
          VV && XV(!0)
        })), () => {
          VV = !1
        }
      }), []), VV
    }
  },
  36532: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(2298),
      pV = PV(1786);
    const fV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(VV, XV) {
        VV !== this.userContext && this.sendHeld(), this.userContext = VV;
        for (const [tV, pV] of XV) this.pending.set(tV, pV);
        if (null !== this.timer) return;
        const PV = this.lastSentAt + 1100 - Date.now();
        PV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), PV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const XV = Array.from(this.pending, (VV => {
          let [XV, PV] = VV;
          return {
            af: XV,
            zf: PV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), pV.e.updateCosmetics(VV, XV).catch((VV => {
          console.error("Failed to update cosmetics", VV)
        }))
      }
    };

    function IV(VV, XV) {
      for (const [PV, tV] of XV) VV.setPlayerCosmetics(PV, tV);
      if (null === tV.gameBridge.latest("connectedGame").websocketUrl) fV.save(VV, XV);
      else
        for (const [PV, pV] of XV) tV.gameBridge.send("updateMyCosmetic", {
          af: PV,
          zf: pV
        })
    }
  },
  36539: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => bV,
      f: () => LV,
      j: () => ZV,
      m: () => nV,
      p: () => jV,
      r: () => cV,
      s: () => TV,
      w: () => kV
    });
    var tV = PV(3407),
      pV = PV(1845),
      fV = PV(3413),
      IV = PV(1850),
      SV = PV(36548),
      gV = PV(1400);

    function jV(VV, XV, PV) {
      return !(0, tV.u)(VV, XV) && !(0, tV.G)(VV, XV, PV)
    }

    function ZV(VV, XV, PV, tV) {
      return Object.entries(VV).filter((VV => {
        let [pV, fV] = VV;
        return XV[pV] !== fV && !jV(pV, fV, PV) && !tV(pV, fV)
      }))
    }

    function cV(VV, XV) {
      return !(0, tV.C)(VV, XV)
    }

    function bV(VV) {
      return Object.entries(VV).filter((VV => {
        let [XV, PV] = VV;
        return !(0, tV.u)(XV, PV)
      }))
    }

    function kV(VV, XV) {
      return cV(VV, XV) && bV(VV).some((VV => {
        let [PV, pV] = VV;
        return (0, tV.G)(PV, pV, XV)
      }))
    }

    function LV(VV) {
      return pV.q.find((XV => (0, pV.h)(XV) === VV))
    }

    function TV(VV, XV) {
      return pV.t.includes(VV) && null === (0, tV.m)(VV, XV)
    }

    function wV(VV, XV, PV) {
      var pV;
      if (!jV(VV, XV, PV)) return null;
      const IV = (0, fV.o)(VV, XV).cosmeticPack;
      return TV(IV, PV) ? IV : null !== (pV = (0, tV.e)(VV, XV).find((VV => TV(VV, PV)))) && void 0 !== pV ? pV : null
    }

    function nV(VV, XV, PV) {
      const fV = function(VV, XV) {
          for (const [pV, fV] of Object.entries(IV.c)) {
            var PV;
            if (!(0, SV.c)(fV.cosmetics, VV) || !cV(fV.cosmetics, XV)) continue;
            const IV = null !== (PV = LV(pV)) && void 0 !== PV ? PV : fV.cosmeticPack;
            if (Object.entries(fV.cosmetics).every((VV => {
                let [PV, pV] = VV;
                return !jV(PV, pV, XV) || (0, tV.c)(IV, PV, pV)
              })) && TV(IV, XV)) return IV
          }
          return null
        }(XV, PV),
        ZV = null === fV ? [] : [{
          kind: "characters",
          pack: fV
        }],
        bV = "characters" === VV ? gV.y : [VV, ...gV.y.filter((XV => XV !== VV))];
      for (const IV of bV) {
        const VV = XV[IV];
        if (void 0 === VV || null !== fV && (0, tV.c)(fV, IV, VV)) continue;
        const SV = wV(IV, VV, PV);
        if (null === SV) continue;
        const gV = void 0 === (0, pV.h)(SV) ? -1 : ZV.findIndex((VV => VV.pack === SV)); - 1 === gV ? ZV.push({
          kind: IV,
          pack: SV
        }) : ZV[gV] = {
          kind: "characters",
          pack: SV
        }
      }
      return ZV
    }
  },
  36385: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TV,
      e: () => LV
    });
    PV(36391);
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(36379);

    function SV(VV, XV) {
      return Math.max(1, Math.round(VV * XV))
    }

    function gV(VV, XV) {
      const PV = XV * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        tV = function(VV, XV) {
          if (VV.lines) return SV(VV.lineThickness, XV) % 2;
          if (VV.dot) return SV(VV.dotSize, XV) % 2;
          return jV(VV, XV) % 2
        }(VV, XV),
        pV = ZV(VV.lineThickness * PV, tV),
        fV = SV(VV.lineLength, PV),
        IV = Math.round(VV.gap * PV),
        gV = VV.outline > 0 ? SV(VV.outline, PV) : 0,
        bV = [];
      if (VV.lines && (bV.push({
          x: pV + IV,
          y: 0,
          w: fV,
          h: pV,
          arm: "right"
        }), bV.push({
          x: -IV - fV,
          y: 0,
          w: fV,
          h: pV,
          arm: "left"
        }), bV.push({
          x: 0,
          y: pV + IV,
          w: pV,
          h: fV,
          arm: "down"
        }), VV.tStyle || bV.push({
          x: 0,
          y: -IV - fV,
          w: pV,
          h: fV,
          arm: "up"
        }), 0 === IV && bV.push({
          x: 0,
          y: 0,
          w: pV,
          h: pV
        })), VV.dot) {
        const XV = ZV(VV.dotSize * PV, tV),
          fV = VV.lines && 0 === IV && VV.dotSize > VV.lineThickness ? Math.max(XV, pV + 2) : XV,
          SV = (pV - fV) / 2;
        bV.push({
          x: SV,
          y: SV,
          w: fV,
          h: fV
        })
      }
      const kV = bV.map((VV => ({
        ...VV,
        x: VV.x - gV,
        y: VV.y - gV,
        w: VV.w + 2 * gV,
        h: VV.h + 2 * gV
      })));
      let LV = null,
        TV = null;
      if (VV.circle) {
        const XV = SV(VV.circleThickness, PV),
          fV = function(VV, XV) {
            return VV + (VV % 2 === XV ? 0 : 1)
          }(jV(VV, PV), tV),
          IV = (pV - fV) / 2;
        LV = cV(IV, fV, XV), gV > 0 && (TV = cV(IV - gV, fV + 2 * gV, XV + 2 * gV))
      }
      return {
        cell: pV,
        fills: bV,
        outlines: gV > 0 ? kV : [],
        ring: LV,
        ringOutline: TV
      }
    }

    function jV(VV, XV) {
      return Math.round(VV.circleRadius * XV * 2 + SV(VV.circleThickness, XV))
    }

    function ZV(VV, XV) {
      return Math.max(2 - XV, 2 * Math.round((VV - XV) / 2) + XV)
    }

    function cV(VV, XV, PV) {
      const tV = 2 * PV >= XV - 1;
      return {
        x: VV,
        y: VV,
        size: XV,
        border: Math.min(PV, Math.floor(XV / 2)),
        filled: tV
      }
    }
    var bV = PV(1452);
    const kV = 1.4;

    function LV(VV, XV) {
      return VV && XV ? `scale(${kV})` : "scale(1)"
    }

    function TV(VV) {
      return "classic" === VV.settings.style ? (0, bV.jsx)(eV, {
        ...VV
      }) : (0, bV.jsx)(OV, {
        ...VV
      })
    }
    const wV = .125;

    function nV(VV, XV) {
      const PV = {};
      if (VV.color !== IV.f.color && (PV.color = (0, IV.l)(VV.color)), VV.opacity !== IV.f.opacity && (PV.opacity = VV.opacity / 100), VV.outline !== IV.f.outline || VV.outlineColor !== IV.f.outlineColor) {
        const XV = VV.outline,
          tV = (0, IV.l)(VV.outlineColor);
        PV.textShadow = XV > 0 ? `-${XV}px 0 ${tV}, 0 ${XV}px ${tV}, ${XV}px 0 ${tV}, 0 -${XV}px ${tV}` : "none"
      }
      if (VV.size !== IV.f.size) {
        const tV = VV.size / 100;
        PV.fontSize = XV ? `calc(max(1.3rem, 18px) * ${tV})` : `calc(1.3rem * ${tV})`, PV.marginTop = `-${wV}em`, PV.transformOrigin = `50% calc(50% + ${wV}em)`
      }
      return PV
    }

    function eV(VV) {
      let {
        settings: XV,
        touch: PV,
        inPreview: tV,
        inEditor: fV,
        pressed: IV = !1,
        pressRef: SV
      } = VV;
      return (0, bV.jsx)("div", {
        className: pV()("Crosshair", {
          Touch: PV,
          CrosshairInPreview: tV,
          CrosshairInEditor: fV || tV
        }),
        ref: SV,
        style: {
          transform: LV(IV, XV.growOnClick),
          ...nV(XV, PV)
        },
        children: "+"
      })
    }

    function sV(VV, XV) {
      return VV / XV + "px"
    }

    function YV(VV, XV, PV, tV) {
      return {
        ...lV(VV, XV, PV),
        width: sV(VV.w, PV),
        height: sV(VV.h, PV),
        background: tV
      }
    }

    function UV(VV, XV, PV) {
      return {
        left: sV(VV.x, XV),
        top: sV(VV.y, XV),
        width: sV(VV.size, XV),
        height: sV(VV.size, XV),
        borderWidth: sV(VV.border, XV),
        borderColor: PV,
        background: VV.filled ? PV : void 0
      }
    }
    const CV = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function lV(VV, XV, PV) {
      const [tV, pV] = VV.arm ? CV[VV.arm] : [0, 0], fV = Math.round(XV * PV);
      return {
        left: sV(VV.x + tV * fV, PV),
        top: sV(VV.y + pV * fV, PV)
      }
    }

    function EV(VV) {
      return VV.arm ? {
        "data-arm": VV.arm,
        "data-x": VV.x,
        "data-y": VV.y
      } : {}
    }

    function OV(VV) {
      let {
        settings: XV,
        inPreview: PV,
        inEditor: tV,
        pressed: SV = !1,
        spread: jV,
        spreadRef: ZV
      } = VV;
      const cV = (0, fV.useRef)(null),
        {
          box: LV,
          dpr: TV
        } = function(VV) {
          const [XV, PV] = (0, fV.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, fV.useLayoutEffect)((() => {
            const XV = VV.current;
            if (!XV) return;
            const tV = () => {
              const VV = XV.getBoundingClientRect(),
                tV = window.devicePixelRatio || 1;
              PV((XV => XV.dpr === tV && XV.box.left === VV.left && XV.box.top === VV.top && XV.box.width === VV.width && XV.box.height === VV.height ? XV : {
                box: {
                  left: VV.left,
                  top: VV.top,
                  width: VV.width,
                  height: VV.height
                },
                dpr: tV
              }))
            };
            tV();
            const pV = new ResizeObserver(tV);
            return pV.observe(XV), window.addEventListener("resize", tV), window.addEventListener("scroll", tV, !0), () => {
              pV.disconnect(), window.removeEventListener("resize", tV), window.removeEventListener("scroll", tV, !0)
            }
          }), [VV]), XV
        }(cV),
        wV = (0, fV.useRef)(TV);
      wV.current = TV;
      const nV = gV(XV, TV, SV && XV.growOnClick ? kV : 1),
        eV = function(VV, XV, PV) {
          const tV = Math.round((VV.left + VV.width / 2) * PV - XV / 2),
            pV = Math.round((VV.top + VV.height / 2) * PV - XV / 2);
          return {
            x: tV / PV - VV.left,
            y: pV / PV - VV.top
          }
        }(LV, nV.cell, TV),
        sV = (0, IV.l)(XV.color),
        CV = (0, IV.l)(XV.outlineColor),
        OV = (0, fV.useRef)(0);
      (0, fV.useLayoutEffect)((() => {
        if (ZV) return ZV.current = VV => {
          var XV;
          OV.current = VV, null === (XV = cV.current) || void 0 === XV || XV.querySelectorAll("[data-arm]").forEach((XV => {
            Object.assign(XV.style, lV(function(VV) {
              return {
                x: Number(VV.dataset.x),
                y: Number(VV.dataset.y),
                arm: VV.dataset.arm
              }
            }(XV), VV, wV.current))
          }))
        }, () => {
          ZV.current = null
        }
      }), [ZV]);
      const FV = null !== jV && void 0 !== jV ? jV : OV.current;
      return (0, bV.jsx)("div", {
        ref: cV,
        className: pV()("CrosshairShapes", {
          CrosshairInPreview: PV,
          CrosshairInEditor: tV || PV,
          CrosshairSpreads: void 0 !== ZV
        }),
        children: (0, bV.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: eV.x,
            top: eV.y,
            opacity: XV.opacity / 100
          },
          children: (0, bV.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [nV.ringOutline && (0, bV.jsx)("div", {
              className: "CrosshairRing",
              style: UV(nV.ringOutline, TV, CV)
            }), nV.outlines.map(((VV, XV) => (0, bV.jsx)("div", {
              className: "CrosshairPart",
              ...EV(VV),
              style: YV(VV, FV, TV, CV)
            }, `o${XV}`))), nV.ring && (0, bV.jsx)("div", {
              className: "CrosshairRing",
              style: UV(nV.ring, TV, sV)
            }), nV.fills.map(((VV, XV) => (0, bV.jsx)("div", {
              className: "CrosshairPart",
              ...EV(VV),
              style: YV(VV, FV, TV, sV)
            }, `f${XV}`)))]
          })
        })
      })
    }
  },
  36399: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      e: () => wV,
      i: () => TV
    });
    var tV = PV(36379);
    const pV = "XH1-",
      fV = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      IV = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      SV = ["color", "outlineColor"],
      gV = 1 + 3 * SV.length + IV.length + 1,
      jV = Math.ceil(8 * gV / Math.log2(62)),
      ZV = pV.length + jV;

    function cV(VV) {
      let XV = 90;
      for (const PV of VV) XV = 31 * XV + PV & 255;
      return XV
    }
    const bV = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      kV = BigInt(bV.length);

    function LV(VV, XV) {
      let PV = 0n;
      for (const pV of VV) {
        const VV = bV.indexOf(pV);
        if (VV < 0) return null;
        PV = PV * kV + BigInt(VV)
      }
      if (PV >> BigInt(8 * XV) !== 0n) return null;
      const tV = [];
      for (let pV = 0; pV < XV; pV++) tV.unshift(Number(0xffn & PV)), PV >>= 8n;
      return tV
    }

    function TV(VV) {
      let XV = "shapes" === VV.style ? 1 : 0;
      fV.forEach(((PV, tV) => {
        VV[PV] && (XV |= 1 << tV + 1)
      }));
      const PV = [XV];
      for (const pV of SV) {
        const XV = (0, tV.j)(pV, VV[pV]);
        PV.push(XV >> 16 & 255, XV >> 8 & 255, 255 & XV)
      }
      for (const pV of IV) {
        const {
          min: XV,
          step: fV
        } = tV.d[pV];
        PV.push(Math.round(((0, tV.j)(pV, VV[pV]) - XV) / fV))
      }
      return PV.push(cV(PV)), pV + function(VV, XV) {
        let PV = 0n;
        for (const pV of VV) PV = PV << 8n | BigInt(pV);
        let tV = "";
        for (let pV = 0; pV < XV; pV++) tV = bV[Number(PV % kV)] + tV, PV /= kV;
        return tV
      }(PV, jV)
    }

    function wV(VV) {
      for (const XV of VV.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${jV}})`, "gi"))) {
        const VV = nV(LV(XV[1], gV));
        if (VV) return VV
      }
      return null
    }

    function nV(VV) {
      if (!VV || VV.length !== gV || cV(VV.slice(0, -1)) !== VV[VV.length - 1]) return null;
      const XV = VV[0],
        PV = {
          ...tV.f,
          style: 1 & XV ? "shapes" : "classic"
        };
      fV.forEach(((VV, tV) => {
        PV[VV] = 0 !== (XV & 1 << tV + 1)
      }));
      let pV = 1;
      for (const tV of SV) PV[tV] = VV[pV] << 16 | VV[pV + 1] << 8 | VV[pV + 2], pV += 3;
      for (const fV of IV) {
        const {
          min: XV,
          step: IV
        } = tV.d[fV];
        PV[fV] = (0, tV.j)(fV, XV + VV[pV] * IV), pV++
      }
      return PV
    }
  },
  36379: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      f: () => pV,
      j: () => fV,
      l: () => jV,
      p: () => gV,
      s: () => ZV,
      v: () => SV,
      z: () => IV
    });
    const tV = {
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
      pV = Object.freeze({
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

    function fV(VV, XV) {
      var PV;
      const {
        min: fV,
        max: IV,
        step: SV
      } = tV[VV];
      if (!Number.isFinite(XV)) return pV[VV];
      const gV = (null !== (PV = String(SV).split(".")[1]) && void 0 !== PV ? PV : "").length,
        jV = Number((Math.round(XV / SV) * SV).toFixed(gV));
      return Math.min(IV, Math.max(fV, jV))
    }

    function IV(VV, XV, PV) {
      const tV = "number" === typeof PV ? fV(XV, PV) : PV;
      return {
        ...VV,
        [XV]: tV
      }
    }

    function SV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(pV).every((tV => PV.includes(tV) || VV[tV] === XV[tV]))
    }

    function gV(VV) {
      return SV(VV, pV)
    }

    function jV(VV) {
      return `#${VV.toString(16).padStart(6,"0")}`
    }

    function ZV(VV) {
      const XV = /^#?([0-9a-f]{6})$/i.exec(VV.trim());
      return XV ? parseInt(XV[1], 16) : null
    }
  },
  36406: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => cV,
      e: () => bV
    });
    var tV = PV(70),
      pV = PV(42),
      fV = PV(36399),
      IV = PV(36379);
    const SV = "crosshairCode";
    let gV = null;
    const jV = new Set;

    function ZV() {
      if (null === gV) {
        var VV;
        const XV = pV.l.getItem(SV);
        gV = null !== (VV = "string" === typeof XV ? (0, fV.e)(XV) : null) && void 0 !== VV ? VV : IV.f
      }
      return gV
    }

    function cV(VV) {
      gV = VV, (0, IV.p)(VV) ? pV.l.removeItem(SV) : pV.l.setItem(SV, (0, fV.i)(VV));
      for (const XV of jV) XV()
    }

    function bV() {
      const [VV, XV] = (0, tV.useState)(ZV);
      return (0, tV.useEffect)((() => {
        const VV = () => {
          XV(ZV())
        };
        return VV(), PV = VV, jV.add(PV), () => {
          jV.delete(PV)
        };
        var PV
      }), []), VV
    }
  },
  36479: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => IV,
      j: () => fV
    });
    var tV = PV(70);
    const pV = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(VV) {
        var XV;
        return null !== (XV = this.inFlight.get(VV)) && void 0 !== XV ? XV : 0
      }
      setInFlight(VV, XV) {
        this.getInFlight(VV) !== XV && (this.inFlight.set(VV, XV), this.notify())
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      getLanding(VV) {
        var XV, PV;
        return null !== (XV = null === (PV = this.landings.get(VV)) || void 0 === PV ? void 0 : PV.at(-1)) && void 0 !== XV ? XV : null
      }
      hasLanding(VV, XV) {
        var PV, tV;
        return null !== (PV = null === (tV = this.landings.get(VV)) || void 0 === tV ? void 0 : tV.includes(XV)) && void 0 !== PV && PV
      }
      addLanding(VV, XV) {
        var PV;
        const tV = null !== (PV = this.landings.get(VV)) && void 0 !== PV ? PV : [];
        return this.landings.set(VV, [...tV, XV]), this.notify(), () => {
          this.landings.set(VV, this.landings.get(VV).filter((VV => VV !== XV))), this.notify()
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    };

    function fV(VV, XV) {
      const [PV, fV] = (0, tV.useState)((() => pV.getInFlight(VV)));
      return (0, tV.useLayoutEffect)((() => {
        const XV = () => {
          fV(pV.getInFlight(VV))
        };
        return XV(), pV.subscribe(XV)
      }), [VV]), Math.max(0, XV - PV)
    }

    function IV(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, tV.useLayoutEffect)((() => {
        if (PV) return pV.addLanding(VV, XV.current)
      }), [VV, XV, PV])
    }
  },
  36414: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      h: () => IV,
      j: () => gV,
      m: () => jV,
      n: () => SV
    });
    var tV = PV(112),
      pV = PV(2082);
    const fV = ".bloxdreplay",
      IV = "application/octet-stream";

    function SV() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${fV}`
    }

    function gV() {
      return !(0, tV.isMobileApp)()
    }

    function jV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SV();
      return (0, pV.d)(new Blob([VV], {
        type: IV
      }), XV), XV
    }
  },
  36592: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => fV
    });
    var tV = PV(10712);
    let pV = {
      open: async () => {
        throw new Error(tV.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function fV(VV) {
      pV = VV
    }

    function IV() {
      return pV
    }
  },
  10712: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      i: () => jV,
      m: () => ZV,
      o: () => gV
    });
    var tV = PV(32);
    const pV = 1500,
      fV = 1e3,
      IV = {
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
      SV = new Set(Object.values(IV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function gV(VV) {
      return VV instanceof Error && SV.has(VV.message) ? VV.message : void 0
    }

    function jV(VV) {
      tV.j.mZ("hideBottomMessage", VV.text)
    }

    function ZV(VV) {
      var XV;
      const PV = null !== (XV = VV.timeoutMs) && void 0 !== XV ? XV : "Error" === VV.type ? pV : fV;
      tV.j.mZ("showBottomMessage", {
        message: VV.text,
        timeoutLength: PV,
        type: VV.type
      })
    }
  },
  36374: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      e: () => pV
    });
    var tV = PV(24);

    function pV(VV, XV) {
      return VV && !XV
    }

    function fV() {
      return pV(tV.b.get("isTouchScreen"), tV.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6108: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      h: () => fV,
      l: () => pV
    });
    let tV = null;

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }

    function IV(VV) {
      return "bloxd" === VV.site && !VV.isMobileApp && !VV.isTouchScreen
    }
  },
  36484: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => gV,
      D: () => ZV,
      F: () => nV,
      b: () => fV,
      f: () => pV,
      i: () => SV,
      j: () => cV,
      n: () => jV,
      o: () => IV,
      q: () => LV,
      t: () => TV,
      u: () => eV,
      y: () => bV
    });
    var tV = PV(411);
    const pV = "bedwarsHud:",
      fV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function IV(VV) {
      if ("" !== VV) return {
        "--team": (0, tV.cb)(VV),
        "--teamText": (0, tV.fb)(VV)
      }
    }

    function SV(VV) {
      return `${(0,tV.$)(VV)} Bed`
    }

    function gV(VV) {
      const XV = /^_?(\w+) Bed$/.exec(VV);
      return XV ? (0, tV.Q)(XV[1]) : null
    }

    function jV(VV, XV) {
      return VV(`${pV}team_${XV}`)
    }

    function ZV(VV, XV) {
      return [...VV.filter((VV => {
        let [PV] = VV;
        return PV === XV
      })), ...VV.filter((VV => {
        let [PV] = VV;
        return PV !== XV
      }))]
    }

    function cV(VV, XV) {
      return VV(`${pV}phase_${XV}`)
    }

    function bV(VV) {
      switch (VV) {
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
    const kV = new Set(["armour", "damage", "generator"]);

    function LV(VV, XV, PV) {
      return kV.has(XV) ? VV(`${pV}upgrade_${XV}`, {
        level: (0, tV.U)(PV)
      }) : VV("alarm" === XV && PV >= 2 ? `${pV}upgrade_recallAlarm` : `${pV}upgrade_${XV}`)
    }

    function TV(VV) {
      return VV.chest ? null : fV.map((XV => {
        let PV = 0;
        for (const pV of VV.player) {
          var tV;
          if ((null === pV || void 0 === pV ? void 0 : pV.name) === XV) PV += null !== (tV = pV.amount) && void 0 !== tV ? tV : 1
        }
        return PV
      })).join(",")
    }

    function wV(VV) {
      return VV.split(",").map(Number)
    }

    function nV(VV, XV) {
      const PV = null === XV ? void 0 : wV(XV);
      return Object.fromEntries(fV.map(((XV, tV) => {
        var pV;
        const fV = VV[XV],
          IV = null !== (pV = null === fV || void 0 === fV ? void 0 : fV.amount) && void 0 !== pV ? pV : 0,
          SV = null === fV || void 0 === fV ? void 0 : fV.inventoryAmount;
        return [XV, PV && void 0 !== SV ? Math.max(0, IV + PV[tV] - SV) : IV]
      })))
    }

    function eV(VV, XV) {
      const PV = wV(XV);
      return fV.every(((XV, tV) => {
        var pV;
        return (null === (pV = VV[XV]) || void 0 === pV ? void 0 : pV.inventoryAmount) === PV[tV]
      }))
    }
  },
  36347: (VV, XV, PV) => {
    function tV(VV, XV) {
      return VV && !XV
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  36363: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(1475);

    function pV() {
      var VV, XV;
      return null !== (VV = null === (XV = screen.orientation) || void 0 === XV ? void 0 : XV.type) && void 0 !== VV ? VV : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const fV = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && pV() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = pV(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, tV.WT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const VV of this.resizers) VV()
          }
        }), 1e3)
      }
      heldSizer(VV) {
        let XV = !1;
        return () => {
          if (XV && this.isHeld()) return null;
          const PV = VV();
          return XV ||= null !== PV, PV
        }
      }
      onRelease(VV) {
        return this.resizers.add(VV), () => {
          this.resizers.delete(VV)
        }
      }
    }
  },
  36299: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => eV,
      f: () => jV,
      h: () => TV,
      i: () => LV
    });
    var tV = PV(185),
      pV = PV(1427),
      fV = PV(1351),
      IV = PV(1272),
      SV = PV(2062);
    const gV = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function jV(VV) {
      return gV[VV]
    }

    function ZV(VV) {
      return (0, SV.d)(VV) ? "outdated" : VV instanceof tV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
    }

    function cV(VV, XV, PV) {
      return (0, IV.postJsonWithMetricsCookiesAndJsonResponse)(`${fV.clientSideServerUrls.indexUrl}${XV}`, PV, {
        retries: 3
      }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", XV, VV), {
        outcome: "failed",
        failure: ZV(VV)
      })))
    }

    function bV(VV) {
      return "outcome" in VV && "failed" === VV.outcome
    }

    function kV(VV) {
      return console.error("Error when trying to get with new name from DB", VV), {
        outcome: "refused",
        message: VV
      }
    }
    async function LV(VV) {
      const XV = await cV(VV, "/index/name/random", {});
      return bV(XV) ? XV : "err" in XV ? kV(XV.err) : (VV.setPlayerName(XV.name), {
        outcome: "changed",
        name: XV.name
      })
    }
    async function TV(VV, XV) {
      const PV = await cV(VV, "/index/name/update", {
        name: XV
      });
      return bV(PV) ? PV : "err" in PV ? kV(PV.err) : PV.nameExists ? {
        outcome: "taken"
      } : (VV.setPlayerName(XV), {
        outcome: "changed",
        name: XV
      })
    }

    function wV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const tV = 1 === XV ? 1 : 10 ** (XV - 1),
        fV = String(tV + Math.floor(PV() * (10 ** XV - tV)));
      return `${VV.slice(0,pV.e-XV)}${fV}`
    }
    const nV = [1, 2, 3, 4];
    async function eV(VV, XV) {
      const PV = await TV(VV, XV);
      if ("taken" !== PV.outcome) return PV;
      for (const tV of nV) {
        const PV = wV(XV, tV),
          pV = await TV(VV, PV);
        if ("taken" !== pV.outcome) return pV
      }
      return {
        outcome: "taken"
      }
    }
  },
  36370: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      e: () => gV
    });
    var tV = PV(24);
    const pV = 24,
      fV = "farNametags",
      IV = 1e5;

    function SV() {
      var VV;
      return null === (VV = tV.b.get("showDistantNametags")) || void 0 === VV || VV
    }

    function gV() {
      var VV;
      return null !== (VV = function() {
        const VV = new URLSearchParams(window.location.search).get(fV),
          XV = null === VV || "" === VV ? NaN : Number(VV);
        return Number.isFinite(XV) && XV >= 0 ? Math.min(XV, IV) : null
      }()) && void 0 !== VV ? VV : SV() ? 0 : pV
    }
  },
  36372: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      g: () => cV,
      i: () => ZV
    });
    var tV = PV(298),
      pV = PV(112),
      fV = PV(143),
      IV = PV(135),
      SV = PV(690);
    const gV = new Set(["mali_bifrost"]);

    function jV() {
      if (SV.f) return;
      const VV = (0, pV.pageOperatingSystem)();
      if ("android" !== VV && "windows" !== VV || (0, SV.c)("webgl_default")) return;
      if ("windows" === VV) return VV => "qualcomm" === (0, pV.normaliseGpuVendor)((0, IV.e)(VV).vendor);
      const XV = (0, fV.l)(),
        PV = null === XV ? (0, tV.p)() : (0, tV.i)(XV.vendor, XV.renderer);
      return null !== PV && gV.has(PV) ? VV => (0, tV.l)((0, IV.e)(VV).vendor, PV) : void 0
    }

    function ZV(VV, XV) {
      return VV ? () => !0 : XV()
    }
    async function cV(VV) {
      try {
        const XV = ZV(VV, jV),
          PV = navigator.gpu;
        if (void 0 === XV || void 0 === PV) return !1;
        const tV = await (0, IV.o)(PV, {
          seed: !1,
          compatibility: XV
        });
        return "string" !== typeof tV && tV.compatibility && !(0, IV.i)(tV.adapter)
      } catch (XV) {
        return console.error("WebGPU compatibility-mode adapter request failed.", XV), !1
      }
    }
  },
  36489: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      c: () => IV
    });
    const tV = [{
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

    function pV(VV) {
      let XV, PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof VV) {
        if (!Number.isFinite(VV)) return "0";
        if (Math.abs(VV) < 100) {
          const XV = VV < 0 ? "-" : "",
            PV = Math.abs(VV);
          return PV >= 10 ? `${XV}${PV.toFixed(1).replace(/\.0$/,"")}` : `${XV}${PV.toFixed(2).replace(/\.?0+$/,"")}`
        }
        XV = BigInt(Math.floor(VV))
      } else XV = VV;
      const pV = XV < 0n ? -XV : XV,
        fV = XV < 0n ? "-" : "",
        IV = pV.toString();
      if (IV.length <= PV) return `${fV}${IV}`;
      const SV = 3 * Math.floor((IV.length - 1) / 3);
      if (SV < 3) return `${fV}${IV}`;
      if (SV > 3 * tV.length) {
        const VV = IV[0],
          XV = IV.slice(1, 3).replace(/0+$/, "");
        return `${fV}${XV?`${VV}.${XV}`:VV}e${IV.length-1}`
      }
      const {
        threshold: gV,
        suffix: jV
      } = tV[tV.length - SV / 3], ZV = pV / gV, cV = Number(1000n * (pV % gV) / gV), bV = Number(ZV) + cV / 1e3;
      let kV;
      return kV = bV >= 100 ? Math.floor(bV).toString() : bV >= 10 ? bV.toFixed(1).replace(/\.0$/, "") : bV.toFixed(2).replace(/\.?0+$/, ""), `${fV}${kV}${jV}`
    }
    const fV = tV.map((VV => {
      let {
        threshold: XV,
        suffix: PV
      } = VV;
      return {
        threshold: Number(XV),
        suffix: PV
      }
    })).filter((VV => {
      let {
        threshold: XV
      } = VV;
      return Number.isFinite(XV)
    }));

    function IV(VV) {
      const XV = Math.abs(VV),
        PV = VV < 0 ? "-" : "";
      for (const {
          threshold: tV,
          suffix: pV
        }
        of fV)
        if (XV >= tV) {
          const VV = XV / tV;
          if (VV >= 1e3) return `${PV}${XV.toExponential(2).replace("e+","e")}`;
          let fV;
          return fV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${PV}${fV}${pV}`
        } return `${PV}${XV}`
    }
  },
  36440: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      c: () => bV,
      f: () => cV,
      i: () => IV,
      m: () => jV,
      n: () => gV
    });
    var tV = PV(411);
    const pV = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      fV = {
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

    function IV(VV) {
      var XV;
      return null !== (XV = fV[VV]) && void 0 !== XV ? XV : {
        translationKey: ""
      }
    }
    const SV = {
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

    function gV(VV) {
      return pV.includes(VV)
    }

    function jV(VV) {
      var XV;
      return !0 === (null === VV || void 0 === VV || null === (XV = VV.customAttributes) || void 0 === XV ? void 0 : XV.cannotEnchant)
    }

    function ZV(VV, XV) {
      const {
        max: PV
      } = SV[VV].at(-1);
      return XV <= PV
    }

    function cV(VV) {
      const XV = Math.sin(VV / 80),
        PV = VV => {
          if (VV <= 0) return 0;
          if (VV > 1) return 1;
          let XV = 0;
          const PV = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let tV = 0; tV < PV.length; tV++) {
            XV += (tV % 2 === 0 ? 1 : -1) * PV[tV] * Math.pow(VV, 2 + tV) / (2 + tV)
          }
          return 72 * XV
        },
        tV = .3 - .78 * XV,
        pV = .5 - .78 * XV,
        fV = .6 - .7 * XV,
        IV = .8 - .6 * XV;
      let SV = PV(tV),
        gV = PV(pV) - SV,
        jV = PV(fV) - gV - SV,
        ZV = PV(IV) - jV - gV - SV;
      tV < .041 && (gV /= 1 - SV, jV /= 1 - SV, ZV /= 1 - SV, SV = 0), pV < .041 && (SV /= 1 - gV, jV /= 1 - gV, ZV /= 1 - gV, gV = 0), fV < .041 && (SV /= 1 - jV, gV /= 1 - jV, ZV /= 1 - jV, jV = 0), IV < .041 && (SV /= 1 - ZV, gV /= 1 - ZV, jV /= 1 - ZV, ZV = 0);
      return {
        commonProb: SV,
        uncommonProb: gV,
        rareProb: jV,
        epicProb: ZV,
        legendaryProb: 1 - (ZV + jV + gV + SV)
      }
    }

    function bV(VV, XV) {
      const {
        min: PV,
        max: pV
      } = SV[VV][XV], fV = tV.e.sampleUniformIntDistribution(PV, pV, "includeMax");
      return {
        ...cV(fV),
        level: fV
      }
    }
  },
  36427: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      c: () => pV,
      e: () => SV,
      i: () => fV,
      j: () => IV
    });
    const tV = 4194304,
      pV = 16777216,
      fV = 25,
      IV = 4096,
      SV = 8192
  },
  36418: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      c: () => gV,
      g: () => pV,
      j: () => SV,
      k: () => IV,
      o: () => ZV,
      p: () => jV,
      s: () => cV
    });
    var tV = PV(36427);
    const pV = "/v1/part",
      fV = "/v1/finish",
      IV = "/v1/release",
      SV = "/v1/relay",
      gV = tV.b,
      jV = 6e4,
      ZV = 15e3;

    function cV(VV) {
      return Math.ceil(VV / 16384 * 1e3)
    }
  },
  36391: () => {},
  36515: () => {},
  14713: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15977: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  17428: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17931: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);