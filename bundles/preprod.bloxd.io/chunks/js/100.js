export const id = 100;
export const ids = [100, 250];
export const modules = {
  36725: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      c: () => OI,
      f: () => lI,
      h: () => AI
    });
    var WI = sI(4045),
      QI = sI(4049),
      TI = sI(1714),
      eI = sI(1468),
      gI = sI(1388),
      MI = sI(1575);

    function OI(II, RI) {
      return null === II ? null : {
        collected: new Set(II.collected),
        ownedPacks: RI
      }
    }

    function lI(II, RI, sI) {
      return null !== II && !(0, WI.f)(QI.e, RI, sI, II.collected, II.ownedPacks)
    }

    function AI(II, RI) {
      return Object.entries(RI).some((RI => {
        let [sI, WI] = RI;
        return lI(II, sI, WI)
      }))
    }

    function cI(II) {
      let {
        locked: RI,
        children: sI
      } = II;
      return RI ? (0, MI.jsx)(zI, {
        children: sI
      }) : sI
    }

    function zI(II) {
      var RI;
      let {
        children: sI
      } = II;
      const {
        t: WI
      } = (0, eI.H)(), {
        userContext: QI
      } = (0, gI.b)(), OI = null !== (RI = QI.dailyDrop) && void 0 !== RI && RI.hidden ? WI("dailyDrop:lockedFromHidden") : WI("dailyDrop:lockedFrom");
      return (0, MI.jsx)(TI.g, {
        tooltipInner: (0, MI.jsx)(MI.Fragment, {
          children: OI
        }),
        children: sI
      })
    }
  },
  36445: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      EverythingMenu: () => jc
    });
    var WI = sI(73),
      QI = sI(95),
      TI = sI(1368),
      eI = sI.n(TI),
      gI = sI(1747),
      MI = sI(1468),
      OI = sI(2640),
      lI = sI(1829),
      AI = sI(1379),
      cI = sI(1575);

    function zI(II) {
      return !!II.iconElement || !!II.faIcon
    }

    function JI(II) {
      var RI;
      let {
        items: sI,
        link: WI,
        onClick: QI,
        selectedItemId: TI,
        className: JI,
        padStartsOnTab: qI = !0
      } = II;
      const {
        t: XI
      } = (0, MI.H)(), wI = (0, AI.g)(), EI = [];
      for (const eI of sI) {
        var kI;
        const II = EI[EI.length - 1];
        var bI;
        if (II && II.title === (null !== (kI = eI.section) && void 0 !== kI ? kI : null)) II.items.push(eI);
        else EI.push({
          title: null !== (bI = eI.section) && void 0 !== bI ? bI : null,
          items: [eI]
        })
      }
      const xI = wI && sI.every(zI);
      return (0, cI.jsxs)("div", {
        className: eI()("MenuSideBarBody", JI),
        "data-pad-tabs": "2",
        children: [EI.map(((II, RI) => {
          var sI;
          return (0, cI.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [II.title && (0, cI.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: XI(II.title)
            }), II.items.map((II => {
              var RI;
              const sI = zI(II);
              return (0, cI.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": TI === II.id ? "true" : void 0,
                "data-pad-default-focus": qI && TI === II.id || void 0,
                className: eI()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: TI === II.id
                }),
                onClick: () => {
                  QI(II.id)
                },
                children: [sI && (0, cI.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (RI = II.iconElement) && void 0 !== RI ? RI : (0, cI.jsx)(gI.b, {
                    name: II.faIcon
                  })
                }), (!wI || !sI) && (0, cI.jsx)("div", {
                  children: XI(II.title)
                }), II.redDot && (0, cI.jsx)(OI.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, II.id)
            }))]
          }, null !== (sI = II.title) && void 0 !== sI ? sI : RI)
        })), WI && (0, cI.jsxs)("div", {
          ...(0, lI._)(),
          "data-pad-destructive": null === (RI = WI.padDestructive) || void 0 === RI || RI || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": xI ? XI(WI.title) : void 0,
          title: xI ? XI(WI.title) : void 0,
          onClick: WI.onClick,
          children: [(0, cI.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, cI.jsx)(gI.b, {
              name: WI.faIcon
            })
          }), !xI && (0, cI.jsx)("div", {
            children: XI(WI.title)
          }), !xI && (0, cI.jsx)(gI.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var qI = sI(6069);

    function XI(II) {
      let {
        columnRef: RI,
        shown: sI = !0,
        ...QI
      } = II;
      const TI = (0, WI.useRef)(null),
        {
          before: MI,
          after: OI
        } = (0, qI.f)(TI, "y");
      return (0, WI.useLayoutEffect)((() => {
        const II = TI.current,
          RI = II.querySelector(".ActiveMenuSideBarBodyTab");
        if (!RI || 0 === II.clientHeight) return;
        const sI = parseFloat(getComputedStyle(II).scrollPaddingTop) || 0,
          WI = II.getBoundingClientRect(),
          QI = RI.getBoundingClientRect();
        QI.top < WI.top + sI ? II.scrollTop -= WI.top + sI - QI.top : QI.bottom > WI.bottom - sI && (II.scrollTop += QI.bottom - (WI.bottom - sI))
      }), [QI.selectedItemId, sI]), (0, cI.jsxs)("div", {
        ref: RI,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, cI.jsx)("div", {
          ref: TI,
          className: eI()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: MI,
            MenuSidebarScrollMoreBelow: OI
          }),
          children: (0, cI.jsx)(JI, {
            ...QI
          })
        }), OI && (0, cI.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, cI.jsx)(gI.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var wI = sI(3453),
      EI = sI(1388),
      kI = sI(3850),
      bI = sI(5031),
      xI = sI(117),
      SI = sI(2452),
      HI = sI(3701),
      pI = sI(3706),
      vI = sI(2129),
      KI = sI(1845),
      rI = sI(6658),
      dI = sI(30),
      jI = sI(36452);

    function nI(II) {
      let {
        setApplySettingsCallback: RI
      } = II;
      const {
        clientEscMenuOptions: sI
      } = (0, dI.n)(["clientEscMenuOptions"]), [QI, TI] = (0, WI.useState)(!1), [eI, gI] = (0, WI.useState)(!1), [MI, OI] = (0, WI.useState)(6400), [AI, zI] = (0, WI.useState)(3600), [JI, qI] = (0, WI.useState)(!1), [XI, wI] = (0, WI.useState)(!1);

      function EI(II) {
        const RI = "screenshot" === II ? gI : TI;
        RI(!0);
        const sI = JI ? "normals" : XI ? "depth" : null;
        jI.devTools.downloadScene(II, {
          width: MI,
          height: AI,
          colouring: sI
        }).catch((II => {
          console.error("Couldn't download the scene", II)
        })).finally((() => {
          RI(!1)
        }))
      }
      return (0, cI.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, cI.jsx)(rI.e, {
          label: "Disable Ambient Occlusion",
          checked: sI.disableAmbientOcclusion,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              disableAmbientOcclusion: II
            }), RI((() => rI.m))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), jI.devTools.supports("ambientLight") && (0, cI.jsx)(rI.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: sI.ambientLightIntensity,
          onChange: II => {
            jI.devTools.setAmbientLightIntensity(II).then((() => {
              dI.b.setClientEscMenuOptions({
                ambientLightIntensity: II
              })
            })).catch((II => {
              console.error("Couldn't set the ambient light", II)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), jI.devTools.supports("weaponRaycasts") && (0, cI.jsx)(rI.e, {
          label: "Show Weapon Raycasts",
          checked: sI.showWeaponRaycasts,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              showWeaponRaycasts: II
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), jI.devTools.supports("sceneDownload") && (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cI.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, cI.jsx)(rI.e, {
              label: "Apply normal-based coloring",
              checked: JI,
              onClick: II => {
                qI(II), II && wI(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, cI.jsx)(rI.e, {
              label: "Apply depth-based coloring",
              checked: XI,
              onClick: II => {
                wI(II), II && qI(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, cI.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, cI.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, cI.jsx)(vI.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (II, RI) => {
                  const sI = parseInt(II) || 6400;
                  OI(sI)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: MI.toString()
              }), (0, cI.jsx)("span", {
                children: "X"
              }), (0, cI.jsx)(vI.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (II, RI) => {
                  const sI = parseInt(II) || 3600;
                  zI(sI)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: AI.toString()
              })]
            }), (0, cI.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, cI.jsxs)(lI.g, {
                onClick: () => {
                  EI("screenshot")
                },
                disabled: eI,
                children: [eI && (0, cI.jsx)(KI.b, {}), "Download Screenshot"]
              }), (0, cI.jsxs)(lI.g, {
                onClick: () => {
                  EI("glb")
                },
                disabled: QI,
                children: [QI && (0, cI.jsx)(KI.b, {}), "Download GLB"]
              })]
            })]
          }), (0, cI.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var ZI = sI(10920),
      LI = sI(157),
      CI = sI(1394),
      FI = sI(6178),
      iI = sI(36463),
      mI = sI(4790),
      VI = sI(4948),
      DI = sI(1918),
      BI = sI(1541),
      tI = sI(1509),
      fI = sI(2601),
      YI = sI(2719),
      UI = sI(1895),
      GI = sI(421),
      uI = sI(709),
      NI = sI(3711),
      aI = sI(2558);
    const oI = "store:retiredRankEnds";

    function PI(II) {
      let {
        until: RI,
        className: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: QI
      } = (0, MI.H)(), TI = new Date(RI).toLocaleDateString((0, MI.q)(QI.code, oI), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, cI.jsx)("span", {
        className: sI,
        children: WI(oI, {
          date: TI
        })
      })
    }
    var yI = sI(197);
    const hI = Date.UTC(2026, 11, 2),
      IR = hI + 14 * GI.e;
    var RR = sI(4979),
      sR = sI(1703),
      WR = sI(4117),
      QR = sI(4971);

    function TR(II) {
      let {
        preview: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), WI = (0, QR.f)(RI, "store:retiredRankRefundText");
      return (0, cI.jsx)(cI.Fragment, {
        children: sI("store:retiredRankRefundText", {
          time: WI,
          amount: RI.premiumCurrency.toLocaleString()
        })
      })
    }

    function eR(II, RI) {
      sR.NotificationProvider.showAlertPopup({
        title: II,
        textOpts: RI,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function gR(II, RI, sI) {
      const WI = RI instanceof yI.c ? RI.errorMessageForUser : null;
      null === WI && console.error(`Retired rank refund: ${II} failed:`, RI), eR(null !== WI && void 0 !== WI ? WI : sI)
    }

    function MR(II) {
      let {
        className: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), [QI, TI] = (0, WI.useState)(!1);
      return (eI = Date.now()) < IR && eI >= hI ? (0, cI.jsx)(lI.k, {
        className: RI,
        loading: QI,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          TI(!0), async function() {
            let II;
            try {
              II = await (0, RR.h)()
            } catch (RI) {
              return void gR("loading the preview", RI, "store:rankCheckFailed")
            }
            if (!0 === await sR.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, cI.jsx)(TR, {
                  preview: II
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const II = await (0, RR.n)();
              (await CI.userContextManager.getCurrentUserContext()).setRanks(II.ranks), WR.premiumCurrencyWalletStore.refresh(), eR("store:retiredRankRefunded", {
                title: {
                  amount: II.premiumCurrency.toLocaleString()
                }
              })
            } catch (RI) {
              gR("refunding", RI, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            TI(!1)
          }))
        },
        children: sI("store:retiredRankRefund")
      }) : null;
      var eI
    }
    var OR = sI(4986),
      lR = sI(2528),
      AR = sI(4346),
      cR = sI(2543),
      zR = sI(928),
      JR = sI(4340);
    const qR = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function XR(II, RI) {
      return null !== RI && void 0 !== RI ? RI : AR.p[II]
    }

    function wR(II, RI) {
      let {
        store: sI,
        managementUrl: WI
      } = II;
      if (!(0, AR.h)(sI)) return null;
      return {
        store: sI,
        url: sI === RI || !(0, cR.c)(RI) ? XR(sI, WI) : null
      }
    }
    async function ER() {
      try {
        return function(II) {
          const RI = new Map;
          for (const {
              store: sI,
              status: WI,
              autoRenewStatus: QI,
              managementUrl: TI
            }
            of Object.values(II.subscriptions)) !(0, AR.h)(sI) || (0, AR.l)(WI) || "willNotRenew" === QI || RI.has(sI) || RI.set(sI, XR(sI, TI));
          return Array.from(RI, (II => {
            let [RI, sI] = II;
            return {
              store: RI,
              managementUrl: sI
            }
          }))
        }(await (0, zR.o)((0, JR.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (II) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", II), null
      }
    }
    var kR = sI(4338),
      bR = sI(252),
      xR = sI(2707),
      SR = sI(2073),
      HR = sI(1525),
      pR = sI(4827);

    function vR(II, RI, sI) {
      const WI = uI.j[(0, uI.g)(uI.j, RI)],
        QI = void 0 === WI ? void 0 : (0, bR.c)(II.entitlements, WI.entitlementId);
      return void 0 === QI || null === QI.expiresAt || (0, AR.e)(QI) <= sI ? null : QI.willRenew && null === QI.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(QI.expiresAt, sI)
      } : {
        renews: !1,
        at: (0, AR.e)(QI)
      }
    }
    var KR = sI(4806);
    const rR = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function dR() {
      (0, xR.d)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function jR() {
      try {
        var II;
        const {
          offering: RI
        } = await (0, JR.getBillingClient)().getOfferings((0, NI.k)(uI.d.id).placementId);
        return null !== (II = null === RI || void 0 === RI ? void 0 : RI.packages.find(KR.isPricedPackage)) && void 0 !== II ? II : null
      } catch (RI) {
        return console.warn("Billing: loading the rank plan's price failed:", RI), null
      }
    }

    function nR(II) {
      const {
        userContext: RI
      } = (0, EI.b)(), {
        superRankInfo: sI
      } = RI, QI = (0, lR.usePurchasesAllowed)(), TI = (0, GI.Zc)(sI), eI = II && QI && (TI || RI.ranksMayChange), [gI, MI] = (0, WI.useState)(null), [OI, lI] = (0, WI.useState)(!1), [AI, cI] = (0, WI.useState)(!1), [zI, JI] = (0, WI.useState)(null);
      (0, WI.useEffect)((() => {
        if (!eI) return;
        let II = !1;
        const sI = () => {
          Promise.all([(0, JR.getBillingClient)().getSubscriptions(), jR()]).then((sI => {
            let [WI, QI] = sI;
            II || (MI({
              for: RI,
              answer: WI,
              pkg: QI
            }), lI(!1))
          }), (RI => {
            console.error("Billing: loading the player's subscriptions failed:", RI), II || lI(!0)
          }))
        };
        sI();
        const WI = SR.c.addRefetchListener("billing", sI);
        return () => {
          II = !0, WI()
        }
      }), [eI, RI]);
      const qI = eI && TI && null !== gI && gI.for === RI ? function(II, RI, sI, WI) {
        var QI;
        const {
          customerInfo: TI,
          actions: eI
        } = II, gI = uI.j[(0, uI.g)(uI.j, RI)], MI = void 0 === gI ? void 0 : (0, bR.c)(TI.entitlements, gI.entitlementId), OI = vR(TI, RI, WI);
        if (void 0 === MI || null === OI) return null;
        const lI = Object.entries(TI.subscriptions).find((II => {
          let [, RI] = II;
          return RI.productId === MI.productId && RI.store === MI.store && !(0, AR.l)(RI.status)
        }));
        if (void 0 === lI) return null;
        const [AI, cI] = lI, zI = (0, lR.getBillingStore)(), JI = (null === sI || void 0 === sI ? void 0 : sI.productId) === cI.productId && cI.store === zI;
        return {
          key: AI,
          tierId: RI,
          info: cI,
          actions: null !== (QI = (0, bR.c)(eI, AI)) && void 0 !== QI ? QI : rR,
          date: OI,
          pkg: JI ? sI : null,
          storePage: wR(cI, zI)
        }
      }(gI.answer, sI.tier, gI.pkg, Date.now()) : null;

      function XI() {
        return !(0, lR.sessionActsForAccount)(RI) && (dR(), !0)
      }

      function wI(II) {
        II instanceof kR.b && "loginRequired" === II.code ? dR() : JI(function(II) {
          return II instanceof kR.b && "storeUnavailable" === II.code ? (console.warn("Billing: the store didn't take a subscription change:", II), "store:subscriptionStoreUnavailable") : II instanceof kR.b && "subscriptionActionUnavailable" === II.code ? (console.warn("Billing: a subscription action billing no longer offers:", II), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", II), "store:subscriptionChangeFailed")
        }(II))
      }
      return {
        subscription: qI,
        loadFailed: eI && TI && OI,
        busy: AI,
        errorKey: zI,
        change: async function(II, sI) {
          if (null === qI || AI || XI()) return;
          if (void 0 !== sI && !await sI()) return;
          cI(!0), JI(null);
          const WI = (0, JR.getBillingClient)();
          try {
            const sI = await ("cancel" === II ? WI.cancelSubscription(qI.key) : WI.resumeSubscription(qI.key));
            MI({
              for: RI,
              answer: sI,
              pkg: qI.pkg
            }), (0, pR.d)()
          } catch (QI) {
            wI(QI)
          } finally {
            cI(!1)
          }
        },
        openManagePage: async function() {
          if (null === qI || AI || XI()) return;
          const II = window.open("", "_blank");
          cI(!0), JI(null);
          try {
            const RI = await (0, JR.getBillingClient)().subscriptionManagementUrl(qI.key, HR.e.get().getCurrentLanguageCode());
            null === II ? window.open(RI, "_blank", "noopener") : (II.opener = null, II.location.href = RI)
          } catch (RI) {
            null === II || void 0 === II || II.close(), wI(RI)
          } finally {
            cI(!1)
          }
        }
      }
    }
    var ZR = sI(4860);

    function LR(II, RI) {
      return new Date(II).toLocaleDateString(RI, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function CR(II) {
      var RI;
      let {
        showing: sI,
        className: WI
      } = II;
      const {
        t: QI,
        selectedLanguage: TI
      } = (0, MI.H)(), {
        subscription: OI,
        loadFailed: AI,
        busy: zI,
        errorKey: JI,
        change: qI,
        openManagePage: XI
      } = nR(sI);
      if (AI) return (0, cI.jsx)("div", {
        className: eI()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", WI),
        children: QI("store:subscriptionLoadFailed")
      });
      if (null === OI) return null;
      const {
        date: wI,
        info: EI,
        actions: kI,
        pkg: bI,
        storePage: xI
      } = OI, SI = wI.renews ? "store:renewsOn" : "store:endsOn", HI = LR(wI.at, (0, MI.q)(TI.code, SI)), pI = QI((0, NI.k)(OI.tierId).nameKey), vI = null !== EI.billingIssueDetectedAt, KI = null === xI ? null : QI("store:manageInStore", {
        store: qR[xI.store]
      }), rI = null !== (RI = null === xI || void 0 === xI ? void 0 : xI.url) && void 0 !== RI ? RI : null;
      return (0, cI.jsxs)("div", {
        className: eI()("RankSubscriptionManage", WI),
        children: [(0, cI.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [QI(SI, {
            date: HI
          }), wI.renews && null !== bI && (0, lR.subscriptionsSold)() && (0, cI.jsxs)(cI.Fragment, {
            children: [" \xb7 ", QI("store:pricePerMonth", {
              price: (0, ZR.d)(bI)
            })]
          })]
        }), vI && (0, cI.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, cI.jsx)(gI.b, {
            name: "triangle-exclamation"
          }), " ", QI("store:paymentFailing", {
            rank: pI
          })]
        }), null !== KI && null === rI && (0, cI.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: KI
        }), (0, cI.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== rI && (0, cI.jsx)(lI.k, {
            onClick: () => {
              window.open(rI, "_blank", "noopener")
            },
            children: KI
          }), kI.manage && (0, cI.jsx)(lI.k, {
            disabled: zI,
            onClick: () => {
              XI()
            },
            children: QI(vI ? "store:updatePayment" : "payments:manageSubscription")
          }), kI.resume && (0, cI.jsx)(lI.g, {
            loading: zI,
            onClick: () => {
              qI("resume")
            },
            children: QI("store:resumeSubscription")
          }), kI.cancel && (0, cI.jsx)(lI.R, {
            loading: zI,
            onClick: () => {
              qI("cancel", (() => async function(II, RI, sI) {
                const WI = Date.now() >= II.info.currentPeriodEnd;
                return !0 === await sR.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: WI ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: RI
                    },
                    subtitle: {
                      rank: RI,
                      date: sI
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(OI, pI, LR(EI.currentPeriodEnd, (0, MI.q)(TI.code, "store:cancelKeepsUntil")))))
            },
            children: QI("store:cancelSubscription")
          })]
        }), null !== JI && (0, cI.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: QI(JI)
        })]
      })
    }
    var FR = sI(3464),
      iR = sI(4124);

    function mR(II) {
      const {
        t: RI,
        selectedLanguage: sI
      } = (0, MI.H)(), {
        userContext: QI
      } = (0, EI.b)(), {
        superRankInfo: TI
      } = QI, eI = (0, lR.usePurchasesAllowed)(), gI = II && ((0, GI.Zc)(TI) || QI.ranksMayChange) && eI, {
        accountId: OI,
        data: lI
      } = (0, iR.j)(pR.b, gI);
      if ((0, WI.useEffect)((() => {
          if (gI) return pR.b.watchAccount(), SR.c.addRefetchListener("billing", ((II, RI) => {
            "reconnected" === II ? pR.b.refreshAfterReconnect(RI) : pR.b.refresh()
          }))
        }), [gI]), !gI || !(0, GI.Zc)(TI) || null === lI || OI !== QI.whamm) return null;
      const AI = vR(lI, TI.tier, Date.now());
      if (null === AI) return null;
      const cI = AI.renews ? "store:renewsOn" : "store:endsOn",
        zI = (0, MI.f)(sI.code, cI, AI.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        JI = (0, lR.getBillingStore)(),
        qI = null !== JI && (0, AR.h)(JI) ? function(II, RI) {
          const sI = Object.values(II.subscriptions).find((II => II.store === RI && !(0, AR.l)(II.status)));
          return void 0 === sI ? null : XR(RI, sI.managementUrl)
        }(lI, JI) : null;
      return {
        text: RI(cI, {
          date: zI
        }),
        manageUrl: qI
      }
    }
    var VR = sI(1488),
      DR = sI(36465),
      BR = sI(1872),
      tR = sI(4350),
      fR = sI(3800);

    function YR(II) {
      let {
        showing: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        data: WI,
        failed: QI
      } = (0, iR.j)(tR.d, RI);
      return 0 === (null === WI || void 0 === WI ? void 0 : WI.length) || null === WI && !QI ? null : (0, cI.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, cI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: sI("paymentHistory:title")
        }), null === WI && QI && (0, cI.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: sI("paymentHistory:loadFailed")
        }), null !== WI && (0, cI.jsx)("ul", {
          className: "PaymentHistoryList",
          children: WI.map((II => (0, cI.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, cI.jsx)(fR.d, {
              entry: II
            }), (0, cI.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, cI.jsx)("div", {
                children: (0, fR.i)(sI, II)
              }), (0, cI.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(II.at).toLocaleDateString(), "number" === typeof II.orderId && ` \xb7 ${sI("paymentHistory:order",{orderId:II.orderId})}`]
              })]
            })]
          }, (0, tR.c)(II))))
        })]
      })
    }
    var UR = sI(11285),
      GR = sI(1517),
      uR = sI(1475),
      NR = sI(1672),
      aR = sI(406),
      oR = sI(3988);
    const PR = {
      appStore: {
        name: qR.appStore,
        ...aR.oc.appStore
      },
      googlePlay: {
        name: qR.googlePlay,
        ...aR.oc.googlePlay
      },
      discord: {
        name: qR.discord,
        ...aR.oc.discord
      }
    };

    function yR(II) {
      let {
        warning: RI,
        subscriptions: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return null !== sI && 0 === sI.length ? (0, cI.jsx)(cI.Fragment, {
        children: WI(RI)
      }) : (0, cI.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [WI(RI), null === sI && (0, cI.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: WI("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== sI && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: WI("auth:deleteAccountStoreSubscriptions")
          }), (0, cI.jsx)(oR.d, {
            className: "DeleteAccountSubtitleLinks",
            links: sI.map((II => {
              let {
                store: RI,
                managementUrl: sI
              } = II;
              return {
                ...PR[RI],
                url: sI
              }
            }))
          })]
        })]
      })
    }

    function hR(II) {
      let {
        deletion: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, MI.H)(), QI = II => null === II ? "" : (0, MI.f)(WI.code, RI.message, II, {
        dateStyle: "medium"
      });
      return (0, cI.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [sI(RI.message, {
          date: QI(RI.erasesAt),
          until: QI(RI.keptUntil),
          reviewDate: QI(RI.reviewAt)
        }), (0, cI.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: sI("auth:accountDeletionFooter")
        })]
      })
    }
    var Is = sI(6208);

    function Rs(II) {
      let {
        showing: RI
      } = II;
      const {
        userContext: sI,
        isUserContextUpdating: QI
      } = (0, EI.b)(), {
        t: TI
      } = (0, MI.H)(), [eI, gI] = (0, WI.useState)(!1), [OI, AI] = (0, WI.useState)(null), zI = (0, WI.useRef)(RI);
      (0, WI.useEffect)((() => (zI.current = RI, () => {
        zI.current = !1
      })), [RI]);
      const JI = QI || eI;
      return (0, cI.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, cI.jsxs)(lI.R, {
          onClick: async function() {
            if (!eI) {
              gI(!0);
              try {
                const II = await async function() {
                  const [II, RI] = await Promise.all([ER(), Ws(sI)]);
                  if (!zI.current) return GR.b.ok();
                  const WI = (0, BI.b)(sI.getPlayerName(), !xI.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await sR.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: WI
                        }
                      },
                      subtitle: (0, cI.jsx)(yR, {
                        warning: ss(sI.hasLogin(), RI),
                        subscriptions: II
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: RI ? TI("auth:deleteAccountTypedConfirm", {
                        playerName: WI
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return GR.b.ok();
                  const QI = await (0, CI.postJsonWithMetricsCookiesAndJsonResponse)(`${uR.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: dI.b.get("gameState")
                  }, {
                    retries: 3
                  }, sI.getMetricsCookies());
                  if (QI.error) return GR.b.error(QI.error);
                  const {
                    deletion: eI
                  } = QI;
                  await sR.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, cI.jsx)(hR, {
                      deletion: eI
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, LI.isDiscordClient)() && (await NR.j.discordActivity()).exit("User deleted their account");
                  return Is.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, FI.h)(sI.whamm, {
                    keepStoredGuest: !0
                  }), GR.b.ok()
                }(), RI = II.isError() ? II.asError().message : null;
                AI(RI)
              } catch (II) {
                console.error("Failed to delete account:", II), AI(TI("auth:genericDeleteAccountError"))
              }
              gI(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: JI,
          children: [JI && (0, cI.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, cI.jsx)(KI.b, {})
          }), TI("auth:deleteAccount")]
        }), OI && (0, cI.jsx)("div", {
          className: "DeleteAccountError",
          children: OI
        })]
      })
    }

    function ss(II, RI) {
      return (0, LI.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : II ? "auth:deleteAccountLossWarning" : RI ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Ws(II) {
      try {
        const {
          accountCreatedAt: RI
        } = await (0, zR.o)(UI.c.getPlayerProfile(II, {
          lowerCaseName: II.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== RI && Date.now() - RI >= 7 * GI.e
      } catch (RI) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", RI), !0
      }
    }
    var Qs = sI(5560),
      Ts = sI(5578),
      es = sI(5570);

    function gs(II) {
      let {
        showing: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        data: WI,
        failed: QI
      } = (0, iR.j)(Qs.d, RI), TI = null === WI ? null : (0, Qs.f)(WI);
      return (0, cI.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, cI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: sI("settingsMenu:blockedAndIgnoredPlayers")
        }), null === TI && !QI && (0, cI.jsx)(KI.b, {}), null === TI && QI && (0, cI.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [sI("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, cI.jsx)(lI.g, {
            className: "SmallTextLight",
            onClick: () => {
              Qs.d.refresh()
            },
            children: sI("general:tryAgain")
          })]
        }), 0 === (null === TI || void 0 === TI ? void 0 : TI.length) && (0, cI.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: sI("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== TI && TI.length > 0 && (0, cI.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: TI.map((II => {
            let {
              name: RI,
              exclusion: WI
            } = II;
            const QI = es.d[WI];
            return (0, cI.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, cI.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: RI
              }), (0, cI.jsx)(lI.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Ts.e)(QI, RI, {
                    chatMessage: null
                  })
                },
                children: sI(es.e[QI].text)
              })]
            }, RI)
          }))
        })]
      })
    }
    const Ms = (0, WI.memo)((function(II) {
      var RI, sI;
      let {
        showing: QI,
        inGame: TI
      } = II;
      const {
        t: OI,
        selectedLanguage: AI
      } = (0, MI.H)(), {
        hideSocialLocationFrom: zI
      } = (0, dI.n)(["hideSocialLocationFrom"]), JI = (0, lR.usePurchasesAllowed)(), qI = (0, UR.i)();
      (0, OR.h)();
      const XI = (0, wI.c)(),
        {
          userContext: kI,
          isUserContextUpdating: bI
        } = (0, EI.b)(),
        [SI, HI] = (0, WI.useState)(null !== (RI = kI.getPlayerName()) && void 0 !== RI ? RI : ""),
        [pI, jI] = (0, WI.useState)(null),
        nI = (0, GI.zc)((0, MI.q)(AI.code, "general:timeLeft"), kI.superRankInfo),
        oI = null === (sI = mR(QI)) || void 0 === sI ? void 0 : sI.text,
        yI = Date.now(),
        hI = (0, aI.g)(yI),
        IR = (0, NI.r)(yI),
        RR = (0, aI.f)(yI),
        sR = (0, NI.k)(hI.id),
        {
          purchasing: WR,
          outcome: QR,
          purchase: TR
        } = (0, mI.e)(VI.e),
        eR = RR && (0, cI.jsxs)(lI.s, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, FR.t)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, cI.jsx)(NI.f, {}), OI(sR.giftKey)]
        }),
        gR = (0, NI.h)(kI.getPlayerRanks(), yI),
        AR = (0, NI.n)(kI.superRankInfo, yI),
        cR = hI.id !== uI.l.id || (0, GI.Zc)(kI.superRankInfo),
        zR = cR && !gR && (0, GI.Zc)(kI.superRankInfo) ? kI.superRankInfo : null,
        JR = nI ? OI("general:timeLeft", {
          time: nI
        }) : !(cR && JI) && oI,
        [qR, XR] = (0, WI.useState)(!1),
        [wR, ER] = (0, WI.useState)(!1),
        kR = (0, WI.useRef)(null),
        bR = (0, WI.useRef)(null);
      (0, ZI.e)(bR, TI);
      const xR = (0, WI.useRef)(null),
        SR = (0, fI.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        HR = kI !== CI.NULL_USER_CONTEXT && !kI.isLoggedIn(),
        pR = HR && 0 !== (null === SR || void 0 === SR ? void 0 : SR.length),
        vR = HR && !kI.hasLogin(),
        [KR, rR] = (0, WI.useState)([]),
        [dR, jR] = (0, WI.useState)(!1),
        nR = kI.playerHasRank("youtuber"),
        ZR = (0, WI.useCallback)((() => UI.c.getPlayerProfile(kI, {
          lowerCaseName: kI.getPlayerName().toLowerCase()
        }).then((II => {
          rR(II.socialLinks)
        })).catch((II => {
          console.error("Failed to refresh social links", II)
        }))), [kI]);

      function LR(II) {
        II !== SI && ((0, BI.j)(II) ? (II = (0, BI.n)(II), jI(OI("homePage:nameCharacters"))) : jI(null), kR.current && (kR.current.value = II), HI(II))
      }
      return (0, WI.useEffect)((() => (!0 === QI ? (clearInterval(xR.current), xR.current = setInterval(XI, 1e3)) : clearInterval(xR.current), () => {
        clearInterval(xR.current)
      })), [QI, XI]), (0, WI.useEffect)((() => {
        var II;
        HI(null !== (II = kI.getPlayerName()) && void 0 !== II ? II : "")
      }), [kI]), (0, WI.useEffect)((() => {
        if (!QI || !nR || bI) return;
        let II = !1;
        return jR(!0), rR([]), UI.c.getPlayerProfile(kI, {
          lowerCaseName: kI.getPlayerName().toLowerCase()
        }).then((RI => {
          II || rR(RI.socialLinks)
        })).catch((II => {
          console.error("Failed to load social links", II)
        })).finally((() => {
          II || jR(!1)
        })), () => {
          II = !0
        }
      }), [QI, nR, bI, kI]), (0, cI.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [TI && (0, cI.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: OI("settingsMenu:accountSettingsInGameWarning")
        }), (0, cI.jsxs)("div", {
          ref: bR,
          className: eI()("AccountSettingsLockable", {
            AccountSettingsLocked: TI
          }),
          "data-pad-ignore": TI || void 0,
          children: [(0, cI.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, cI.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [OI("homePage:discordNamePopupTitle"), (0, cI.jsxs)(DI.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, tI.j)({
                  name: kI.getPlayerName()
                }),
                onClick: () => {
                  dI.b.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, cI.jsx)(gI.b, {
                  name: "arrow-up-right-from-square"
                }), " ", OI("profileCard:viewProfile")]
              })]
            }), (0, cI.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, cI.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [xI.featureFlags.canChangeName && (0, cI.jsx)(vI.d, {
                  className: "EnterName",
                  placeholderText: OI("homePage:enterName"),
                  maxLength: BI.h,
                  defaultValue: SI,
                  onValueChange: II => {
                    LR(II)
                  },
                  forcedText: qR || !xI.featureFlags.canChangeName ? SI : null,
                  blurOnEnter: !0,
                  domRef: kR
                }), (0, cI.jsx)(lI.g, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    LR((0, BI.f)())
                  },
                  children: (0, cI.jsx)(gI.b, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !xI.featureFlags.canChangeName && (0, cI.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, BI.b)(SI, !xI.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, cI.jsx)(lI.g, {
                className: "ChooseNameButton",
                disabled: qR || SI === kI.getPlayerName(),
                onClick: () => {
                  SI.length < BI.i ? jI(OI("homePage:changeNameMinLengthError", {
                    length: BI.i
                  })) : SI.length > BI.h ? jI(OI("homePage:changeNameMaxLengthError", {
                    length: BI.h
                  })) : (XR(!0), jI(null), (0, iI.m)(kI, SI).then((II => {
                    XR(!1), "taken" === II.outcome ? jI(OI("homePage:nameTaken")) : "refused" === II.outcome ? jI(II.message) : "failed" === II.outcome && jI(OI((0, iI.i)(II.failure)))
                  })))
                },
                children: OI("general:choose")
              })]
            }), pI && (0, cI.jsx)("div", {
              className: "ChooseAccNameError",
              children: pI
            })]
          }), (0, cI.jsx)(rI.e, {
            label: (() => {
              if ((0, VR.o)(zI)) {
                const II = (0, MI.q)(AI.code, "general:timeLeft"),
                  RI = (0, GI.kb)(II, Date.now(), zI + VR.l);
                return `${OI("settingsMenu:hideSocialLocation")} (${OI("general:timeLeft",{time:RI})})`
              }
              return OI("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const II = !(0, VR.o)(zI);
              (0, BR.reportAnalyticsClick)({
                id: "social.hide_location",
                value: II ? "on" : "off"
              }), ER(!0), UI.c.setHideSocialLocation(kI, II).then((() => {
                dI.b.set({
                  hideSocialLocationFrom: II ? Date.now() : null
                })
              })).finally((() => {
                ER(!1)
              }))
            },
            checked: (0, VR.o)(zI),
            disabled: wR
          }), nR && (0, cI.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, cI.jsx)("div", {
              className: "AccountSettingsLabel",
              children: OI("settingsMenu:socialLinks")
            }), dR && (0, cI.jsx)(KI.b, {}), !dR && (0, cI.jsx)(DR.e, {
              socialLinks: KR,
              editable: !0,
              userContext: kI,
              onLinksUpdated: ZR
            })]
          }), (0, cI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, cI.jsx)("div", {
              className: "AccountSettingsLabel",
              children: OI(pR ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, cI.jsx)(YI.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), xI.featureFlags.useLogin && (null !== kI.loggedInInfo || kI.isLoggedIn()) && (0, cI.jsxs)(cI.Fragment, {
              children: [(0, cI.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, cI.jsxs)(lI.R, {
                onClick: () => {
                  (0, FI.h)(kI.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: kI.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, cI.jsx)(gI.b, {
                  name: "right-from-bracket"
                }), OI("auth:signOut")]
              })]
            })]
          }), null !== zR && (0, cI.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, cI.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, cI.jsx)(NI.d, {
                tierId: zR.tier
              })
            }), (0, cI.jsx)(CR, {
              showing: QI
            })]
          }), !gR && JI && (0, cI.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, cI.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, cI.jsx)(NI.d, {
                tierId: hI.id
              })
            }), null !== AR && (0, cI.jsx)(PI, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: AR
            }), (0, cI.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, cI.jsxs)(lI.s, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, FR.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, cI.jsx)(NI.f, {}), OI(null !== AR ? "store:upgradeToHyperRank" : sR.getKey)]
              }), null !== AR && (0, cI.jsx)(MR, {
                className: "AccountSettingsSuperRankProlong"
              }), eR]
            }), (0, cI.jsx)(UR.c, {
              ...qI
            })]
          }), gR && (0, cI.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, cI.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, cI.jsx)(NI.d, {
                tierId: hI.id
              }), JR && (0, cI.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", JR, ")"]
              })]
            }), cR && (0, cI.jsx)(CR, {
              showing: QI
            }), JI && RR && (0, cI.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, GI.Zc)(kI.superRankInfo) && (0, cI.jsxs)(lI.s, {
                className: "AccountSettingsSuperRankProlong",
                loading: WR,
                onClick: () => {
                  TR(IR.id, null, "accountSettings")
                },
                children: [(0, cI.jsx)(NI.f, {}), OI("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: IR.product.days,
                  price: IR.price
                })]
              }), eR]
            }), QR && (0, cI.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: OI(QR.translationKey)
            }), (0, cI.jsx)(UR.c, {
              ...qI
            })]
          }), (0, cI.jsx)(YR, {
            showing: QI
          }), xI.featureFlags.useSocialFeatures && (0, cI.jsx)(gs, {
            showing: QI
          }), (0, cI.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, cI.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, cI.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: OI(Os(vR, pR))
              }), (0, LI.isDiscordClient)() && (0, cI.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: OI("auth:discordActivityKickWarning")
              }), (0, cI.jsx)(Rs, {
                showing: QI
              })]
            }), (0, cI.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: OI(vR ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function Os(II, RI) {
      return II ? RI ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var ls = sI(36472),
      As = sI(5064),
      cs = sI(1813),
      zs = sI(2488),
      qs = sI(10892),
      Xs = sI(36476);

    function ws() {
      const {
        t: II
      } = (0, MI.H)();
      return (0, zs.g)("localPlayerAlive") ? (0, cI.jsx)(qs.e, {
        icon: "camera-alt",
        title: II("screenshotMode:title"),
        sub: II("screenshotMode:entrySub"),
        onClick: Xs.i
      }) : null
    }
    var Es = sI(36492);
    const ks = (0, WI.memo)((function(II) {
        let {
          inGame: RI
        } = II;
        const {
          t: sI,
          selectedLanguage: WI
        } = (0, MI.H)(), {
          clientEscMenuOptions: QI,
          showDebugOverlay: TI,
          isTouchScreen: eI
        } = (0, dI.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), gI = (0, kI.f)("hideCoordinates");
        let OI = "settingsMenu:showCoordinates",
          lI = "settingsMenu:showChunkCoordinates";

        function AI(II) {
          const RI = new Intl.DisplayNames([II], {
            type: "language"
          }).of(II);
          return RI.charAt(0).toUpperCase() + RI.slice(1)
        }
        return gI && (OI = "settingsMenu:showCoordinatesHidden", lI = "settingsMenu:showChunkCoordinatesHidden"), (0, cI.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [RI && xI.featureFlags.canUseInviteLinks && (0, cI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, cI.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: sI("settingsMenu:inviteLink")
            }), (0, cI.jsx)(ls.g, {})]
          }), (0, cI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, cI.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: sI("settingsMenu:language")
            }), (0, cI.jsx)(As.b, {
              options: Object.entries(MI.j).map((II => {
                let [RI, sI] = II;
                return {
                  label: (0, cI.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, cI.jsx)("img", {
                      src: sI.flagImg,
                      alt: "flag"
                    }), (0, cI.jsxs)("span", {
                      children: [AI(RI), " ", (0, cI.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", RI, ")"]
                      })]
                    })]
                  }),
                  value: RI
                }
              })),
              value: WI.code,
              onChange: II => {
                HR.e.get().setCurrentLanguage(II.value)
              }
            })]
          }), RI && eI && (0, Es.b)() && (0, cI.jsx)(ws, {}), !(0, xI.isMobileApp)() && (0, cs.g)() && xI.featureFlags.useForceRotateForceFullscreenOverlay && (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:disableFullscreenMode"),
            checked: QI.disableFullscreen,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                disableFullscreen: II
              })
            }
          }), (0, cI.jsx)(rI.e, {
            label: sI(OI),
            checked: QI.showCoordinates,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showCoordinates: II
              })
            },
            disabled: gI
          }), (0, cI.jsx)(rI.e, {
            label: sI(lI),
            checked: QI.showChunkCoordinates,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showChunkCoordinates: II
              })
            },
            disabled: gI
          }), (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:showFps"),
            checked: QI.showFPS,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showFPS: II
              })
            }
          }), (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:disableBunnyHopping"),
            checked: QI.disableBunnyHopping,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                disableBunnyHopping: II
              })
            }
          }), (0, NR.u)() && (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:showChat"),
            checked: QI.showChat,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showChat: II
              })
            }
          }), (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:showDebugOverlay"),
            checked: TI,
            onClick: II => {
              dI.b.set({
                showDebugOverlay: II
              })
            }
          }), xI.featureFlags.useSocialFeatures && (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:showFriendOnlineToasts"),
            checked: QI.showFriendOnlineToasts,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showFriendOnlineToasts: II
              })
            }
          }), (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:showNewItemIndicator"),
            checked: QI.showNewItemIndicator,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showNewItemIndicator: II
              })
            }
          }), (0, cI.jsx)(rI.e, {
            label: sI("settingsMenu:showTeamSymbols"),
            checked: QI.showTeamSymbols,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showTeamSymbols: II
              })
            },
            circleInfoText: sI("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      bs = (0, WI.memo)((function() {
        const {
          t: II
        } = (0, MI.H)(), {
          soundVolume: RI,
          musicVolume: sI,
          clientEscMenuOptions: WI
        } = (0, dI.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, cI.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, cI.jsx)(rI.j, {
            name: II("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: sI,
            onChange: II => {
              dI.b.set({
                musicVolume: Math.round(100 * II) / 100
              })
            },
            format: II => II.toFixed(2)
          }), (0, cI.jsx)(rI.j, {
            name: II("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: RI,
            onChange: II => {
              dI.b.set({
                soundVolume: Math.round(100 * II) / 100
              })
            },
            format: II => II.toFixed(2)
          }), (0, cI.jsx)(rI.e, {
            label: II("settingsMenu:showSoundDirections"),
            checked: WI.showSoundDirections,
            onClick: II => {
              dI.b.setClientEscMenuOptions({
                showSoundDirections: II
              })
            },
            circleInfoText: II("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var xs = sI(899),
      Ss = sI(1825),
      Hs = sI(3792),
      ps = sI(3775),
      vs = sI(2763);
    const Ks = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function rs() {
      const {
        t: II
      } = (0, MI.H)(), RI = (0, vs.b)(), {
        mobilePushNotificationsCanAsk: sI
      } = (0, dI.n)(["mobilePushNotificationsCanAsk"]), [QI, TI] = (0, WI.useState)(null), [eI, gI] = (0, WI.useState)(!1), [OI, AI] = (0, WI.useState)(null), [zI, JI] = (0, WI.useState)(!1), qI = (0, WI.useCallback)((() => {
        (0, Hs.d)().then((II => {
          RI.current && (TI(II), gI(!1))
        })).catch((II => {
          console.error("Failed to load push notification targets:", II), RI.current && gI(!0)
        }))
      }), [RI]), XI = (0, WI.useCallback)((() => {
        (0, ps.e)().then((II => {
          RI.current && AI((() => II))
        }))
      }), [RI]);
      (0, WI.useEffect)((() => {
        qI()
      }), [qI]), (0, WI.useEffect)((() => {
        XI()
      }), [XI, sI]), (0, Ss.g)(Hs.h, qI);
      const wI = null === QI ? [] : Object.keys(Ks).filter((II => QI[II] > 0));
      return (0, cI.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, cI.jsx)("div", {
          className: "SliderText",
          children: II("notificationSettings:pushNotifications")
        }), null === QI && eI && (0, cI.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: II("notificationSettings:pushTargetsLoadFailed")
        }), null !== QI && 0 === wI.length && (0, cI.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: II("notificationSettings:pushTargetsNone")
        }), wI.length > 0 && (0, cI.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: wI.map((RI => {
            var sI;
            return (0, cI.jsx)("li", {
              children: II(Ks[RI], {
                count: null !== (sI = null === QI || void 0 === QI ? void 0 : QI[RI]) && void 0 !== sI ? sI : 0
              })
            }, RI)
          }))
        }), null !== OI && (0, cI.jsx)(lI.g, {
          className: "PushNotificationSettingsButton",
          loading: zI,
          onClick: () => {
            JI(!0), OI().catch((II => {
              console.error("Failed to turn on push notifications:", II)
            })).finally((() => {
              RI.current && (JI(!1), XI())
            }))
          },
          children: II("notificationSettings:pushTurnOn")
        })]
      })
    }
    var ds = sI(4036),
      ns = sI(3761),
      Zs = sI(2362),
      Ls = sI(43);
    async function Cs() {
      return "dailyDropReminderAsked_" + (await CI.userContextManager.getCurrentUserContext()).whamm
    }

    function Fs(II) {
      return async function(II) {
        if (II.remindersOn || (0, dI.d)(dI.b.get("gameState"))) return null;
        const RI = await Cs();
        if (null !== Ls.j.getItem(RI)) return null;
        const [sI, WI] = await Promise.all([(0, ps.e)().catch((II => (console.error("Couldn't tell whether this device can take push notifications:", II), null))), is()]);
        if (null === sI && !WI) return null;
        if (null !== sI && ((0, ns.d)() || (0, ps.i)())) return null;
        return {
          askedKey: RI,
          requester: sI
        }
      }(II).catch((II => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", II), null)))
    }

    function is() {
      return (0, Hs.d)().then((II => II.app + II.browser + II.msnPlay > 0), (II => (console.error("Couldn't tell where push notifications reach this account:", II), !0)))
    }
    async function ms(II) {
      const RI = (0, ds.q)({
          remindersOn: !0
        }),
        sI = null === II ? Promise.resolve() : II(),
        [WI, QI] = await Promise.allSettled([RI, sI]);
      "rejected" === WI.status && console.error("Failed to turn on Lucky Skin Block reminders:", WI.reason), "rejected" === QI.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", QI.reason), "rejected" !== WI.status && "rejected" !== QI.status || Zs.d.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Vs = {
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
      Ds = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Bs(II) {
      let {
        setting: RI,
        value: sI
      } = II;
      const {
        t: QI
      } = (0, MI.H)(), TI = (0, vs.b)(), [gI, OI] = (0, WI.useState)(null), [lI, AI] = (0, WI.useState)(!1), [zI, JI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        "remindersOn" === RI && (0, ps.e)().then((II => {
          TI.current && JI((() => II))
        }), (II => {
          console.error("Couldn't tell whether this device can take push notifications:", II)
        }))
      }), [RI, TI]), (0, cI.jsx)(rI.e, {
        className: eI()({
          DailyDropSettingFailed: lI
        }),
        label: QI(Ds[RI].label),
        checked: null !== gI && void 0 !== gI ? gI : sI,
        note: lI ? QI("dailyDrop:settingFailed") : void 0,
        onClick: II => {
          null === gI && (OI(II), AI(!1), II && null !== zI && zI().catch((II => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", II)
          })), (0, ds.o)("daily_drop.setting", `${Ds[RI].reportAs}_${II?"on":"off"}`), "remindersOn" === RI && Cs().then((II => {
            Ls.j.setItem(II, !0)
          }), (II => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", II)
          })), (0, ds.q)("hidden" === RI ? {
            hidden: II
          } : {
            remindersOn: II
          }).catch((II => {
            console.error(`Failed to save the Lucky Skin Block's ${RI} setting:`, II), TI.current && AI(!0)
          })).finally((() => {
            TI.current && OI(null)
          })))
        }
      })
    }
    const ts = (0, WI.memo)((function() {
      const {
        t: II
      } = (0, MI.H)(), {
        clientEscMenuOptions: RI
      } = (0, dI.n)(["clientEscMenuOptions"]), {
        userContext: sI
      } = (0, EI.b)(), WI = sI.dailyDrop;
      return (0, cI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [xI.featureFlags.useSocialFeatures && (0, cI.jsx)(rI.g, {
          label: II("notificationSettings:friendRequests"),
          options: xs.d.map((RI => ({
            value: RI,
            label: II(Vs[RI].label)
          }))),
          value: RI.friendRequestNotifications,
          onChange: II => {
            dI.b.setClientEscMenuOptions({
              friendRequestNotifications: II
            })
          },
          circleInfoText: (0, cI.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: xs.d.map((RI => (0, cI.jsxs)("div", {
              children: [(0, cI.jsx)("b", {
                children: II(Vs[RI].label)
              }), ": ", II(Vs[RI].info)]
            }, RI)))
          })
        }), null !== WI && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)(Bs, {
            setting: "remindersOn",
            value: WI.remindersOn
          }), (0, cI.jsx)(Bs, {
            setting: "hidden",
            value: WI.hidden
          })]
        }), (0, cI.jsx)(rs, {})]
      })
    }));
    var fs = sI(6005),
      Ys = sI(237),
      Us = sI(397),
      Gs = sI(873),
      us = sI(4544),
      Ns = sI(4537),
      as = sI(36501),
      os = sI(744),
      Ps = sI(35),
      ys = sI(936),
      hs = sI(952),
      IW = sI(944);

    function RW() {
      const {
        t: II
      } = (0, MI.H)(), {
        clientEscMenuOptions: RI
      } = (0, dI.n)(["clientEscMenuOptions"]), sI = (0, IW.m)(ys.B), QI = (0, WI.useRef)({
        landscape: !1,
        portrait: !1
      });
      QI.current.landscape ||= (0, hs.b)(), QI.current.portrait ||= (0, hs.c)();
      const TI = function(II, RI, sI) {
        return II ? RI ? ["portrait", "landscape"] : ["portrait"] : sI ? ["landscape", "portrait"] : ["landscape"]
      }(sI, QI.current.landscape, QI.current.portrait);
      return (0, cI.jsx)(cI.Fragment, {
        children: TI.map((sI => {
          const WI = function(II) {
              return "portrait" === II ? "cameraFOVPortrait" : "cameraFOV"
            }(sI),
            QI = "portrait" === sI || TI.length > 1,
            eI = II("portrait" === sI ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, cI.jsx)(rI.j, {
            name: QI ? `${II("settingsMenu:fieldOfView")} (${eI})` : II("settingsMenu:fieldOfView"),
            min: ys.h,
            max: ys.g,
            step: 1,
            initValue: RI[WI],
            onChange: II => {
              dI.b.setClientEscMenuOptions("cameraFOVPortrait" === WI ? {
                cameraFOVPortrait: II
              } : {
                cameraFOV: II
              })
            }
          }, sI)
        }))
      })
    }
    var sW = sI(777),
      WW = sI(5786);
    const QW = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function TW(II) {
      return QW.has(II) ? SI.gameBridge.lookup("Hx", null) : null
    }

    function eW(II) {
      if (!(0, os.L)(dI.b.get("clientEscMenuOptions")[II])) return dI.b.get("clientEscMenuOptions")[II];
      const RI = TW(II);
      return null !== RI ? RI[QW.get(II)] : Ls.j.getItem(II)
    }

    function gW(II, RI) {
      if ("useTouchControls" === II) return void(0, WW.e)(RI);
      II in dI.b.get("clientEscMenuOptions") && dI.b.setClientEscMenuOptions({
        [II]: RI
      });
      const sI = TW(II);
      null !== sI && SI.gameBridge.send("setChunkAddDistance", {
        ...sI,
        [QW.get(II)]: RI
      }), Ls.j.setItem(II, RI)
    }
    var MW = sI(5916),
      OW = sI(36510);

    function lW() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), {
        clientEscMenuOptions: sI
      } = (0, dI.n)(["clientEscMenuOptions"]), [QI, TI] = (0, WI.useState)(!1), [eI, gI] = (0, WI.useState)(!1), OI = () => {
        TI((0, OW.q)()), gI((0, MW.d)("pixelScale"))
      };
      let lI;
      if ((0, WI.useEffect)((() => (OI(), (0, OW.z)(OI))), []), (0, Ss.g)("appManagerUpdated|clientEscMenuOptions", OI), sW.H) {
        lI = sI.pixelSmoothing && (eI || QI) ? (0, cI.jsx)(AW, {
          on: !eI
        }) : null
      }
      return (0, cI.jsx)(rI.j, {
        name: RI("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (II = sI.pixelScale) && void 0 !== II ? II : 1,
        onChange: II => {
          const RI = II !== dI.b.get("clientEscMenuOptions").pixelScale || (0, OW.p)();
          RI && (0, MW.h)("pixelScale"), dI.b.setClientEscMenuOptions({
            pixelScale: II
          }), RI && (0, OW.e)()
        },
        circleInfoText: RI("settingsMenu:pixelScaleInfo"),
        note: QI ? RI("settingsMenu:pixelScaleLowered") : void 0,
        format: II => `${II}x`,
        labelAction: lI
      })
    }

    function AW(II) {
      let {
        on: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)();
      return (0, cI.jsx)(lI.V, {
        ariaLabel: sI("settingsMenu:pixelScaleAutoLabel"),
        active: RI,
        pressed: RI,
        onClick: () => {
          RI ? (0, MW.h)("pixelScale") : ((0, MW.c)("pixelScale"), dI.b.setClientEscMenuOptions({
            pixelScale: (0, xI.getDeviceDefaultPixelScale)()
          })), (0, OW.e)()
        },
        children: sI("settingsMenu:pixelScaleAuto")
      })
    }
    var cW = sI(36525),
      zW = sI(6003),
      JW = sI(36531);

    function qW(II) {
      let {
        hitFreeze: RI,
        hitFreezeFull: sI
      } = II;
      return RI ? sI ? "full" : "light" : "off"
    }

    function XW(II) {
      var RI, QI, TI;
      let {
        minChunkAddDist: gI,
        getValue: OI,
        onChange: lI,
        setApplySettingsCallback: AI
      } = II;
      const {
        t: zI
      } = (0, MI.H)(), {
        clientEscMenuOptions: JI
      } = (0, dI.n)(["clientEscMenuOptions", "showDistantNametags"]), qI = (0, WI.useRef)(OI("showFog")), XI = (0, WI.useRef)(JI.antiAliasing), wI = (0, WI.useRef)(JI.useWebGpu), [EI, bI] = (0, WI.useState)(null), [SI, HI] = (0, WI.useState)(!1), [pI, vI] = (0, WI.useState)((() => (0, Ns.d)(xI.featureFlags.settings.canUseShaderPacks))), [KI] = (0, WI.useState)((() => dI.b.isWebGpuDefaultOff())), [nI] = (0, WI.useState)(Us.i), [ZI] = (0, WI.useState)(Gs.d), [LI] = (0, WI.useState)((() => !0 === Ls.j.getItem(aR.Dc))), [CI] = (0, WI.useState)((() => dI.b.isWebGpuOnStored()));
      (0, WI.useEffect)((() => {
        let II = !1;
        return (0, xI.hasUsableWebGpuAdapter)().then((async RI => {
          const sI = LI || CI,
            WI = !RI && sW.H && await (0, JW.e)(sI);
          II || (bI(RI || WI), HI(WI))
        })), (0, Ns.g)(xI.featureFlags.settings.canUseShaderPacks) && (0, us.h)().then((async RI => {
          const WI = null !== RI && await async function(II) {
            const [{
              isShaderPackActive: RI
            }, {
              loadPageShaderPackCompiler: WI
            }] = await Promise.all([sI.e(162).then((() => sI(8425))), Promise.all([sI.e(99), sI.e(158)]).then((() => sI(8387)))]);
            return RI(II, await WI())
          }(RI);
          II || vI(WI)
        })), () => {
          II = !0
        }
      }), [LI, CI]);
      const FI = (!(pI && !LI) || !SI) && EI,
        iI = function(II, RI, sI, WI, QI, TI) {
          return TI ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, as.e)(sI, WI) && !0 === RI ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== RI ? "settingsMenu:newWebGpu" : QI ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: II && !1 !== RI,
            disabled: !0 !== RI
          }
        }(JI.useWebGpu, FI, pI, KI, nI, ZI),
        mI = (JI.useWebGpu || (0, as.e)(pI, KI)) && pI && !0 === FI,
        VI = (0, kI.f)("lightingOverride"),
        DI = !(0, os.L)(VI);
      let BI = "settingsMenu:enableLighting";
      DI && (BI = VI ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const tI = II => {
          var RI, sI, WI;
          const QI = null !== (RI = II.showFog) && void 0 !== RI ? RI : OI("showFog"),
            TI = null !== (sI = II.antiAliasing) && void 0 !== sI ? sI : JI.antiAliasing,
            eI = null !== (WI = II.useWebGpu) && void 0 !== WI ? WI : JI.useWebGpu,
            gI = !sW.H && QI !== qI.current || TI !== XI.current || eI !== wI.current;
          AI(gI ? () => rI.m : null)
        },
        fI = (0, kI.f)("fogChunkDistanceOverride"),
        YI = (0, kI.f)("fogBlockDistanceOverride"),
        UI = !(0, os.L)(fI) || !(0, os.L)(YI),
        GI = UI ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [uI, NI] = (0, fs.d)(gI),
        [aI, oI] = (0, zW.j)(gI),
        PI = zI("settingsMenu:chunkLoadDistanceDeviceLimit"),
        yI = aI < uI,
        hI = Math.min(null !== (RI = OI("chunkHorizAddDist")) && void 0 !== RI ? RI : gI[0], aI),
        IR = !UI && function(II, RI) {
          return !0 === II.showFog && II.fogChunkDistance > RI
        }(JI, hI);
      return (0, cI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, cI.jsx)(rI.j, {
          name: zI("settingsMenu:horizontalChunkLoadDistance"),
          min: gI[0],
          max: uI,
          selectableMax: aI,
          cappedNote: PI,
          step: 1,
          initValue: hI,
          onChange: II => {
            !0 === OI("showFog") && II < OI("fogChunkDistance") && lI("fogChunkDistance", II), lI("chunkHorizAddDist", II), Ps.m.QA("updatedChunkLoadDist")
          },
          circleInfoText: zI("settingsMenu:chunkLoadDistanceInfo")
        }), (0, cI.jsx)(rI.j, {
          name: zI("settingsMenu:verticalChunkLoadDistance"),
          min: gI[1],
          max: NI,
          selectableMax: oI,
          cappedNote: yI ? void 0 : PI,
          step: 1,
          initValue: Math.min(null !== (QI = OI("chunkVertAddDist")) && void 0 !== QI ? QI : gI[1], oI),
          onChange: II => {
            lI("chunkVertAddDist", II), Ps.m.QA("updatedChunkLoadDist")
          },
          circleInfoText: zI("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, cI.jsx)(rI.e, {
          label: zI("settingsMenu:chunkFadeIn"),
          checked: JI.chunkFadeIn,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              chunkFadeIn: II
            })
          },
          circleInfoText: zI("settingsMenu:chunkFadeInInfo")
        }), jI.devTools.supports("chunkBorders") && (0, cI.jsx)(rI.e, {
          label: zI("settingsMenu:showChunkBorders"),
          checked: JI.showChunkBorders,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              showChunkBorders: II
            })
          },
          circleInfoText: zI("settingsMenu:showChunkBordersInfo")
        }), (0, cI.jsx)(rI.e, {
          label: zI(BI),
          checked: JI.enableLighting,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              enableLighting: II
            })
          },
          disabled: DI
        }), (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cI.jsx)(rI.e, {
            label: zI(GI),
            checked: JI.showFog,
            onClick: II => {
              tI({
                showFog: II
              }), dI.b.setClientEscMenuOptions({
                showFog: II
              })
            },
            disabled: UI,
            className: eI()({
              SettingBoxWarning: IR
            })
          }), (0, cI.jsx)(rI.j, {
            name: zI("settingsMenu:fogChunkDistance"),
            min: gI[0],
            max: Ys.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (TI = JI.fogChunkDistance) && void 0 !== TI ? TI : gI[0],
            onChange: II => {
              dI.b.setClientEscMenuOptions({
                fogChunkDistance: II
              }), Ps.m.QA("fogChunkDistanceChanged", II)
            },
            circleInfoText: zI("settingsMenu:fogChunkDistanceInfo"),
            disabled: UI || !1 === OI("showFog"),
            className: eI()({
              SettingBoxWarning: IR
            })
          }), IR && (0, cI.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: zI("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !sW.H && (0, cI.jsx)(rI.e, {
          label: zI(mI ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !mI && JI.disableTexAtlas,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              disableTexAtlas: II
            })
          },
          circleInfoText: zI("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: mI
        }), (0, cI.jsx)(RW, {}), (0, cI.jsx)(rI.e, {
          label: zI("settingsMenu:disableViewBobbing"),
          checked: JI.disableBobbing,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              disableBobbing: II
            })
          },
          circleInfoText: zI("settingsMenu:disableViewBobbingInfo")
        }), sW.H && (0, cI.jsx)(rI.g, {
          label: zI("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: zI("general:off")
          }, {
            value: "light",
            label: zI("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: zI("settingsMenu:hitFreezeFull")
          }],
          value: qW(JI),
          onChange: II => {
            dI.b.setClientEscMenuOptions({
              hitFreeze: "off" !== II,
              hitFreezeFull: "full" === II
            })
          },
          circleInfoText: zI("settingsMenu:hitFreezeInfo")
        }), (0, cI.jsx)(rI.e, {
          label: zI("settingsMenu:antiAliasing"),
          checked: JI.antiAliasing,
          onClick: II => {
            tI({
              antiAliasing: II
            }), (0, MW.h)("antiAliasing"), dI.b.setClientEscMenuOptions({
              antiAliasing: II
            })
          },
          circleInfoText: zI("settingsMenu:antiAliasingInfo")
        }), (0, cI.jsx)(lW, {}), (0, cI.jsx)(rI.e, {
          label: zI("settingsMenu:pixelSmoothing"),
          checked: JI.pixelSmoothing,
          onClick: II => {
            dI.b.setClientEscMenuOptions({
              pixelSmoothing: II
            })
          },
          circleInfoText: zI("settingsMenu:pixelSmoothingInfo")
        }), sW.H && (0, cI.jsx)(rI.e, {
          label: zI("settingsMenu:distantNametags"),
          checked: (0, cW.d)(),
          onClick: II => {
            dI.b.set({
              showDistantNametags: II
            })
          },
          circleInfoText: zI("settingsMenu:distantNametagsInfo")
        }), (0, cI.jsx)(rI.e, {
          label: zI(iI.translationKey),
          checked: iI.checked,
          onClick: II => {
            tI({
              useWebGpu: II
            }), dI.b.setClientEscMenuOptions({
              useWebGpu: II
            })
          },
          circleInfoText: zI("settingsMenu:newWebGpuInfo"),
          disabled: iI.disabled
        })]
      })
    }
    var wW = sI(5909),
      EW = sI(10867),
      kW = sI(36537),
      bW = sI(10875),
      xW = sI(10929),
      SW = sI(36546);
    const HW = {
        color: 16777215,
        name: "white"
      },
      pW = {
        color: 0,
        name: "black"
      },
      vW = [HW, {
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
      }, pW],
      KW = [pW, HW];

    function rW(II) {
      return `${II} px`
    }

    function dW(II) {
      return `${II}%`
    }

    function jW(II) {
      let {
        settings: RI,
        onChange: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)(), QI = (II, WI) => {
        sI((0, SW.q)(RI, II, WI))
      }, TI = function(II, sI) {
        let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rW;
        const {
          min: TI,
          max: eI,
          step: gI
        } = SW.e[II];
        return (0, cI.jsx)(rI.j, {
          name: sI,
          min: TI,
          max: eI,
          step: gI,
          initValue: RI[II],
          format: WI,
          onChange: RI => {
            QI(II, RI)
          }
        }, II)
      }, eI = (II, sI, TI) => (0, cI.jsx)(xW.b, {
        label: II,
        value: (0, SW.j)(RI[sI]),
        swatches: TI.map((II => {
          let {
            color: RI,
            name: sI
          } = II;
          return {
            colour: (0, SW.j)(RI),
            label: WI(`crosshairSettings:color_${sI}`)
          }
        })),
        customLabel: WI("crosshairSettings:customColor"),
        onChange: II => {
          const RI = (0, SW.m)(II);
          null !== RI && QI(sI, RI)
        }
      }), gI = ["lines", "dot", "circle"].filter((II => RI[II])), OI = (II, sI, WI) => (0, cI.jsx)(rI.e, {
        label: sI,
        checked: RI[II],
        disabled: 1 === gI.length && gI[0] === II,
        circleInfoText: WI,
        onClick: RI => {
          QI(II, RI)
        }
      }, II), lI = "shapes" === RI.style;
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(rI.g, {
          label: WI("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: WI("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: WI("crosshairSettings:styleShapes")
          }],
          value: RI.style,
          onChange: II => {
            QI("style", II)
          }
        }), eI(WI("crosshairSettings:color"), "color", vW), TI("opacity", WI("crosshairSettings:opacity"), dW), !lI && TI("size", WI("crosshairSettings:size"), dW), lI && (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [OI("lines", WI("crosshairSettings:lines")), RI.lines && TI("lineLength", WI("crosshairSettings:lineLength")), RI.lines && TI("lineThickness", WI("crosshairSettings:lineThickness")), RI.lines && TI("gap", WI("crosshairSettings:gap")), RI.lines && OI("tStyle", WI("crosshairSettings:tStyle"))]
        }), lI && (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [OI("dot", WI("crosshairSettings:dot")), RI.dot && TI("dotSize", WI("crosshairSettings:dotSize"))]
        }), lI && (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [OI("circle", WI("crosshairSettings:circle")), RI.circle && TI("circleRadius", WI("crosshairSettings:circleRadius")), RI.circle && TI("circleThickness", WI("crosshairSettings:circleThickness"))]
        }), (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [TI("outline", WI("crosshairSettings:outline"), (II => II > 0 ? rW(II) : WI("crosshairSettings:off"))), RI.outline > 0 && eI(WI("crosshairSettings:outlineColor"), "outlineColor", KW)]
        }), OI("growOnClick", WI("crosshairSettings:growOnClick")), lI && OI("forGuns", WI("crosshairSettings:forGuns"), WI("crosshairSettings:forGunsInfo"))]
      })
    }
    var nW = sI(1557),
      ZW = sI(14872),
      LW = sI(16070),
      CW = sI(17585),
      FW = sI(18103);
    const iW = ["sky", "grass", "stone", "sand", "snow", "night"],
      mW = "4rem";

    function VW(II) {
      return {
        backgroundImage: `url(${II})`,
        backgroundSize: `${mW} ${mW}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function DW(II) {
      return {
        ...(() => {
          switch (II) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return VW(ZW);
            case "stone":
              return VW(LW);
            case "sand":
              return VW(CW);
            case "snow":
              return VW(FW);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function BW(II) {
      return Object.freeze({
        ...SW.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...II
      })
    }
    const tW = [{
        id: "default",
        settings: SW.g
      }, {
        id: "cross",
        settings: BW({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: BW({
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
        settings: BW({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: BW({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: BW({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: BW({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: BW({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      fW = ["growOnClick", "forGuns"];
    var YW = sI(36549);

    function UW(II) {
      let {
        label: RI,
        selected: sI,
        onClick: WI,
        className: QI,
        style: TI,
        children: gI
      } = II;
      return (0, cI.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": sI,
        title: RI,
        "aria-label": RI,
        "data-pad-focusable": !0,
        className: eI()("CrosshairBackdropSwatch", QI, {
          Selected: sI
        }),
        style: TI,
        onClick: WI,
        children: gI
      })
    }

    function GW(II) {
      let {
        backdrop: RI,
        onChange: sI,
        game: WI
      } = II;
      const {
        t: QI
      } = (0, MI.H)();
      return (0, cI.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": QI("crosshairSettings:background"),
        children: [WI && (0, cI.jsx)(UW, {
          label: QI("crosshairSettings:bg_game"),
          selected: WI.selected,
          onClick: WI.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, cI.jsx)(gI.b, {
            name: "cube"
          })
        }), iW.map((II => (0, cI.jsx)(UW, {
          label: QI(`crosshairSettings:bg_${II}`),
          selected: !(null !== WI && void 0 !== WI && WI.selected) && II === RI,
          style: DW(II),
          onClick: () => {
            sI(II)
          }
        }, II)))]
      })
    }

    function uW(II) {
      let {
        settings: RI,
        touch: sI,
        backdrop: WI,
        onChange: QI
      } = II;
      const {
        t: TI
      } = (0, MI.H)(), gI = function(II) {
        var RI;
        return null !== (RI = tW.find((RI => (0, SW.p)(RI.settings, II, fW)))) && void 0 !== RI ? RI : null
      }(RI);
      return (0, cI.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": TI("crosshairSettings:presets"),
        children: tW.map((II => {
          const MI = (null === gI || void 0 === gI ? void 0 : gI.id) === II.id;
          return (0, cI.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": MI,
            "data-pad-focusable": !0,
            className: eI()("CrosshairPreset", {
              Selected: MI
            }),
            onClick: () => {
              QI(function(II, RI) {
                return {
                  ...RI.settings,
                  growOnClick: II.growOnClick,
                  forGuns: II.forGuns
                }
              }(RI, II))
            },
            children: [(0, cI.jsx)("div", {
              className: "CrosshairPresetStage",
              style: DW(WI),
              children: (0, cI.jsx)(YW.c, {
                settings: II.settings,
                touch: sI,
                inPreview: !0
              })
            }), (0, cI.jsx)("div", {
              className: "CrosshairPresetName",
              children: TI(`crosshairSettings:preset_${II.id}`)
            })]
          }, II.id)
        }))
      })
    }
    var NW = sI(2121);

    function aW(II, RI) {
      const [sI, QI] = (0, WI.useState)(!1), TI = () => {
        QI(!1)
      }, [eI, gI] = (0, WI.useState)(!1), MI = (0, WI.useRef)({
        growOnClick: II.growOnClick,
        forGuns: II.forGuns
      });
      (0, WI.useEffect)((() => {
        const RI = MI.current;
        MI.current = {
          growOnClick: II.growOnClick,
          forGuns: II.forGuns
        }, (II.growOnClick && !RI.growOnClick || II.forGuns && !RI.forGuns) && gI(!0)
      }), [II.growOnClick, II.forGuns]), (0, WI.useEffect)((() => {
        if (!eI) return;
        const II = setTimeout((() => {
          gI(!1)
        }), 600);
        return () => {
          clearTimeout(II)
        }
      }), [eI]);
      const OI = sI || eI;
      return {
        view: {
          pressed: OI,
          spread: OI && II.forGuns && !II.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: II => {
            !II.target.closest(RI) && (0, NW.d)(II.currentTarget, II.pointerId) && QI(!0)
          },
          onPointerUp: TI,
          onPointerCancel: TI,
          onLostPointerCapture: TI
        }
      }
    }

    function oW(II) {
      let {
        settings: RI,
        touch: sI,
        backdrop: WI,
        className: QI,
        children: TI,
        label: gI
      } = II;
      const MI = aW(RI, ".CrosshairStageControls");
      return (0, cI.jsxs)("div", {
        className: eI()("CrosshairStage", QI),
        style: DW(WI),
        ...MI.handlers,
        children: [(0, cI.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": gI,
          children: (0, cI.jsx)(YW.c, {
            settings: RI,
            touch: sI,
            inPreview: !0,
            ...MI.view
          })
        }), TI]
      })
    }
    const PW = "crosshairFullScreen";

    function yW(II) {
      let {
        settings: RI,
        touch: sI,
        backdrop: TI,
        onBackdrop: OI,
        inGame: AI,
        onChange: zI,
        onClose: JI
      } = II;
      const {
        t: qI
      } = (0, MI.H)(), XI = (0, WI.useRef)(null);
      (0, nW.s)("popup", XI, JI),
      function(II) {
        const RI = (0, WI.useRef)(II);
        RI.current = II, (0, WI.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [PW]: !0
          }, "");
          let II = !1;
          const sI = () => {
            II = !0, RI.current()
          };
          return window.addEventListener("popstate", sI), () => {
            var RI;
            window.removeEventListener("popstate", sI), !II && null !== (RI = window.history.state) && void 0 !== RI && RI[PW] && window.history.back()
          }
        }), [])
      }(JI);
      const wI = (0, WI.useRef)(JI);
      wI.current = JI, (0, WI.useEffect)((() => {
        function II(II) {
          "Escape" === II.key && (II.stopPropagation(), wI.current())
        }
        return window.addEventListener("keydown", II, !0), () => {
          window.removeEventListener("keydown", II, !0)
        }
      }), []);
      const EI = aW(RI, ".CrosshairFullScreenPanel"),
        [kI, bI] = (0, WI.useState)(!0),
        xI = kI && AI;
      (0, WI.useEffect)((() => {
        if (xI) return dI.b.set({
          crosshairGameView: !0
        }), () => {
          dI.b.set({
            crosshairGameView: !1
          })
        }
      }), [xI]);
      const [SI, HI] = (0, WI.useState)(!0);
      return (0, QI.createPortal)((0, cI.jsxs)("div", {
        ref: XI,
        className: "CrosshairFullScreen",
        style: xI ? void 0 : DW(TI),
        ...EI.handlers,
        children: [(0, cI.jsx)(YW.c, {
          settings: RI,
          touch: sI,
          inEditor: !0,
          ...EI.view
        }), (0, cI.jsxs)("div", {
          className: eI()("CrosshairFullScreenPanel", {
            Collapsed: !SI
          }),
          children: [(0, cI.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, cI.jsx)(GW, {
              backdrop: TI,
              onChange: II => {
                bI(!1), OI(II)
              },
              game: AI ? {
                selected: xI,
                onSelect: () => {
                  bI(!0)
                }
              } : void 0
            }), (0, cI.jsx)(lI.V, {
              className: "CrosshairPanelToggle",
              ariaLabel: qI(SI ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                HI(!SI)
              },
              children: (0, cI.jsx)(gI.b, {
                name: SI ? "caret-up" : "pen"
              })
            }), (0, cI.jsx)(lI.g, {
              className: "CrosshairFullScreenDone",
              onClick: JI,
              padDefaultFocus: !0,
              children: qI("crosshairSettings:done")
            })]
          }), SI && (0, cI.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, cI.jsx)(uW, {
              settings: RI,
              touch: sI,
              backdrop: TI,
              onChange: zI
            }), (0, cI.jsx)(jW, {
              settings: RI,
              onChange: zI
            })]
          })]
        })]
      }), document.body)
    }
    var hW = sI(4252),
      IQ = sI(36557);

    function RQ(II) {
      let {
        settings: RI,
        onChange: sI
      } = II;
      const {
        t: QI
      } = (0, MI.H)(), TI = (0, IQ.i)(RI), [OI, AI] = (0, hW.i)(), [zI, JI] = (0, WI.useState)(!1), qI = (0, WI.useRef)(null), [XI, wI] = (0, hW.i)(), [EI, kI] = (0, WI.useState)(!1);
      return (0, cI.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, cI.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, cI.jsxs)(lI.V, {
            className: eI()("CrosshairCopy", {
              ActiveSecondaryButton: OI
            }),
            onClick: () => {
              (0, hW.e)(TI, {
                useShareSheet: !1,
                onOutcome: II => {
                  JI("failed" === II), "copied" === II && AI()
                }
              })
            },
            children: [(0, cI.jsx)(gI.b, {
              name: OI ? "check" : "copy"
            }), " ", QI(OI ? "general:copied" : "crosshairSettings:copy")]
          }), (0, cI.jsx)(vI.d, {
            className: "CrosshairPaste",
            domRef: qI,
            ariaLabel: QI("crosshairSettings:paste"),
            placeholderText: QI("crosshairSettings:paste"),
            onValueChange: II => {
              const RI = (0, IQ.g)(II);
              kI(!RI && II.trim().length >= IQ.d), RI && (sI(RI), qI.current.value = "", wI())
            }
          })]
        }), zI && (0, cI.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: TI,
          "aria-label": QI("crosshairSettings:copy"),
          onFocus: II => {
            II.currentTarget.select()
          }
        }), (0, cI.jsxs)("div", {
          "aria-live": "polite",
          children: [EI && (0, cI.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: QI("crosshairSettings:pasteInvalid")
          }), XI && !EI && (0, cI.jsx)("div", {
            className: "CrosshairShareNote",
            children: QI("crosshairSettings:applied")
          })]
        })]
      })
    }
    var sQ = sI(36566);
    let WQ = "sky";

    function QQ(II) {
      let {
        showing: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        isTouchScreen: QI,
        gameState: TI,
        clientEscMenuOptions: eI
      } = (0, dI.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), OI = (0, sQ.h)(), [AI, zI] = (0, WI.useState)(WQ), JI = II => {
        WQ = II, zI(II)
      }, [qI, XI] = (0, WI.useState)(!1);
      return (0, WI.useEffect)((() => {
        RI || XI(!1)
      }), [RI]), (0, cI.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, cI.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, cI.jsx)(oW, {
            className: "CrosshairPreviewStage",
            settings: OI,
            touch: QI,
            backdrop: AI,
            label: sI("crosshairSettings:preview"),
            children: (0, cI.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, cI.jsx)(GW, {
                backdrop: AI,
                onChange: JI
              }), (0, cI.jsxs)(lI.V, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  XI(!0)
                },
                children: [(0, cI.jsx)(gI.b, {
                  name: "expand"
                }), " ", sI("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, cI.jsx)("div", {
          className: "SettingBox",
          children: (0, cI.jsx)(uW, {
            settings: OI,
            touch: QI,
            backdrop: AI,
            onChange: sQ.d
          })
        }), (0, cI.jsx)(RQ, {
          settings: OI,
          onChange: sQ.d
        }), QI && (0, cI.jsx)(bW.b, {
          note: (0, kW.g)(QI, eI.touchActionButtons) ? sI("crosshairSettings:touchNote") : void 0
        }), (0, cI.jsx)(jW, {
          settings: OI,
          onChange: sQ.d
        }), qI && (0, cI.jsx)(yW, {
          settings: OI,
          touch: QI,
          backdrop: AI,
          onBackdrop: JI,
          inGame: "inGame" === TI,
          onChange: sQ.d,
          onClose: () => {
            XI(!1)
          }
        })]
      })
    }
    var TQ = sI(10872),
      eQ = sI(1772),
      gQ = sI(6649),
      MQ = sI(36573),
      OQ = sI(5626),
      lQ = sI(2412),
      AQ = sI(36578),
      cQ = sI(10966),
      zQ = sI(903);
    const JQ = (0, WI.memo)((function() {
      const {
        clientEscMenuOptions: II
      } = (0, dI.n)(["clientEscMenuOptions"]), {
        recording: RI,
        clipping: sI,
        hasClipBuffer: QI
      } = (0, zs.g)("replayRecorder"), TI = (0, zs.e)("connectedGame", (II => II.replay)), gI = (0, OQ.k)(), MI = !1 === (0, kI.f)("canRecordReplays"), OI = !(0, AQ.j)();
      (0, WI.useEffect)((() => {
        SI.gameBridge.send("setRecorderPrefs", {
          clipping: II.enableClipping,
          clipSeconds: II.clipDurationSeconds
        })
      }), [II.enableClipping, II.clipDurationSeconds]);
      const AI = gI || TI,
        zI = !AI && !MI && !OI,
        JI = RI || zI,
        qI = zI,
        XI = qI && sI && !RI;

      function wI() {
        JI && SI.gameBridge.send("toggleRecording", null)
      }
      return (0, cI.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, cI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cI.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: RI ? (0, cI.jsxs)(cI.Fragment, {
              children: [(0, cI.jsxs)(lI.R, {
                className: "ReplayViewerCategoryButton",
                onClick: wI,
                disabled: !JI,
                children: [(0, cI.jsx)("span", {
                  children: "Stop Recording"
                }), (0, cI.jsx)(lQ.e, {
                  noaAction: "recordGame"
                })]
              }), (0, cI.jsx)(MQ.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, cI.jsxs)(lI.g, {
              className: "ReplayViewerCategoryButton",
              onClick: wI,
              disabled: !JI,
              children: [(0, cI.jsx)("span", {
                children: "Start Recording"
              }), (0, cI.jsx)(lQ.e, {
                noaAction: "recordGame"
              })]
            })
          }), OI && (0, cI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: cQ.d.appCantSave.text
          }), MI && !OI && (0, cI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), AI && !RI && !OI && (0, cI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, cI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, cI.jsx)(rI.e, {
            label: "Enable clipping",
            checked: II.enableClipping,
            disabled: !qI,
            onClick: function(II) {
              qI && dI.b.setClientEscMenuOptions({
                enableClipping: II
              })
            },
            className: eI()({
              SettingBoxDisabled: !qI
            })
          }), (0, cI.jsx)(rI.j, {
            name: "Clip duration (seconds)",
            min: zQ.i,
            max: zQ.g,
            step: zQ.d,
            initValue: II.clipDurationSeconds,
            onChange: function(II) {
              dI.b.setClientEscMenuOptions({
                clipDurationSeconds: II
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !qI || !II.enableClipping
          })]
        }), (0, cI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cI.jsxs)(lI.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              XI && SI.gameBridge.send("saveClip", null)
            },
            disabled: !XI,
            children: [(0, cI.jsx)("span", {
              children: "Record clip"
            }), (0, cI.jsx)(lQ.e, {
              noaAction: "recordClip"
            })]
          }), II.enableClipping && !QI && qI && !RI && (0, cI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), RI && (0, cI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, cI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cI.jsxs)(lI.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, OQ.h)(!0), dI.b.set({
                openEverythingMenuName: null
              })
            },
            disabled: gI,
            children: [(0, cI.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, cI.jsx)(lQ.e, {
              noaAction: "replayViewerOpen"
            })]
          }), gI && (0, cI.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, cI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, cI.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, cI.jsx)("iframe", {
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
    var qQ = sI(2399);
    const XQ = {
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
        icon: () => (0, cI.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, cI.jsx)("path", {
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
      XJ: {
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

    function wQ() {
      return Promise.all([sI.e(99), sI.e(158), sI.e(156), sI.e(152)]).then((() => sI(44663))).then((II => ({
        default: II.ShaderPackCategory
      })), (II => (console.error("Failed to load the shader pack settings", II), {
        default: EQ
      })))
    }

    function EQ() {
      const {
        t: II
      } = (0, MI.H)();
      return (0, cI.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: II("shaderPack:tabLoadFailed")
      })
    }
    var kQ = sI(1766),
      bQ = sI(226);
    const xQ = /party\s*voice/i;
    let SQ = !1;

    function HQ(II) {
      return Object.keys(II).some((II => II.startsWith("__reactFiber$")))
    }
    const pQ = ".MenuSideBarBody, .MenuSideBarSection";

    function vQ(II) {
      var RI;
      return (null !== (RI = II.textContent) && void 0 !== RI ? RI : "").replace(/\s+/g, " ").trim()
    }

    function KQ(II) {
      for (const RI of function(II) {
          const RI = new Set;
          for (const sI of II.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) RI.add(sI);
          for (const sI of [II, ...II.querySelectorAll(pQ)])
            for (const II of sI.children) RI.add(II);
          return [...RI]
        }(II))
        if (!HQ(RI) || !RI.matches(pQ) && xQ.test(vQ(RI))) return RI;
      return null
    }

    function rQ(II) {
      return II.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const dQ = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function jQ(II) {
      const RI = document.createTreeWalker(II, NodeFilter.SHOW_TEXT, {
        acceptNode: II => {
          var RI, sI;
          return dQ.has(null !== (RI = null === (sI = II.parentElement) || void 0 === sI ? void 0 : sI.tagName.toUpperCase()) && void 0 !== RI ? RI : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let TI = RI.nextNode(); null !== TI; TI = RI.nextNode()) {
        var sI;
        const II = (null !== (sI = TI.textContent) && void 0 !== sI ? sI : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== II) {
          var WI, QI;
          return (null !== (WI = null === (QI = II.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === QI ? void 0 : QI[0]) && void 0 !== WI ? WI : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function nQ(II, RI) {
      const sI = rQ(RI).slice(0, 40) || "blank";
      return `${(rQ(II.toLowerCase())||"none").slice(0,Math.max(23,bQ.Z-1-sI.length))}:${sI}`.slice(0, bQ.Z)
    }

    function ZQ(II, RI) {
      const sI = 10 ** RI;
      return Math.round(II * sI) / sI
    }

    function LQ(II, RI) {
      return `${ZQ(II,1)}x${ZQ(RI,1)}`
    }

    function CQ(II, RI, sI, WI) {
      return `${LQ(II,RI)}+${ZQ(sI,1)}+${ZQ(WI,1)}`
    }

    function FQ() {
      var II, RI;
      const sI = [`inner ${LQ(window.innerWidth,window.innerHeight)}`, `screen ${LQ(window.screen.width,window.screen.height)}`],
        WI = window.visualViewport;
      WI && sI.push(`visual ${CQ(WI.width,WI.height,WI.offsetLeft,WI.offsetTop)}@${ZQ(WI.scale,2)}`), sI.push(`dpr ${ZQ(window.devicePixelRatio,2)}`, "fullscreen " + ((0, cs.s)() ? "yes" : "no"));
      const QI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.type;
      QI && sI.push(`orientation ${QI}`);
      const TI = null !== (RI = document.getElementById("wasm-game-canvas")) && void 0 !== RI ? RI : document.getElementById("noa-canvas");
      if (TI) {
        const II = TI.getBoundingClientRect(),
          RI = "hidden" === getComputedStyle(TI).visibility ? " hidden" : "";
        sI.push(`canvas ${CQ(II.width,II.height,II.left,II.top)}${RI}`)
      } else sI.push("canvas none");
      return sI.join(" ")
    }
    let iQ = null;
    const mQ = ["bug", "feedback"],
      VQ = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      DQ = ["idea", "balance", "like", "dislike", "other"],
      BQ = {
        bug: VQ,
        feedback: DQ
      },
      tQ = ["minor", "moderate", "urgent"],
      fQ = ["image/png", "image/jpeg", "image/webp"],
      YQ = [...fQ, "video/mp4", "video/webm"];
    const UQ = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      GQ = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var uQ = sI(36586),
      NQ = sI(1485);
    const aQ = 1024 * Number.parseInt("32KB", 10),
      oQ = ["recentErrors", "deviceLines"];

    function PQ(II) {
      var RI;
      return (new TextEncoder).encode(null !== (RI = JSON.stringify(II)) && void 0 !== RI ? RI : "").length
    }

    function yQ(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var II, RI;
          const sI = null !== (II = null === (RI = CI.userContextManager.peekCurrentUserContext()) || void 0 === RI ? void 0 : RI.getMetricsCookies()) && void 0 !== II ? II : null;
          return aQ - (null === sI ? 4096 : PQ(sI) + 512)
        }(),
        sI = II;
      for (const WI of oQ) {
        if (PQ(sI) <= RI) break;
        const II = {
          ...sI.context
        };
        delete II[WI], sI = {
          ...sI,
          context: II
        }
      }
      return sI
    }
    var hQ = sI(747),
      IT = sI(1498),
      RT = sI(1875),
      sT = sI(2134),
      WT = sI(4768),
      QT = sI(1686),
      TT = sI(811);
    async function eT(II, RI) {
      let sI;
      const WI = new Promise((II => {
        sI = setTimeout((() => {
          II(!1)
        }), RI)
      }));
      try {
        return await Promise.race([II.then((() => !0)), WI])
      } finally {
        clearTimeout(sI)
      }
    }
    var gT = sI(795),
      MT = sI(1688),
      OT = sI(2276);
    async function lT(II) {
      const RI = UQ,
        WI = (0, TT.e)(),
        QI = {
          build: "" === WI ? String(hQ.e) : `${hQ.e}+${WI}`,
          client: sW.v.client,
          site: LI.siteUsed,
          userAgent: navigator.userAgent.slice(0, RI.userAgentLength),
          language: HR.e.get().getCurrentLanguageCode()
        },
        TI = (0, gT.peekVisitSessionId)();
      null !== TI && (QI.visitSessionId = TI);
      const eI = (0, RT.d)().route.slice(0, RI.routeLength);
      "" !== eI && (QI.route = eI), QI.viewport = function() {
        var II;
        return null !== (II = iQ) && void 0 !== II ? II : FQ()
      }().slice(0, RI.stringLength);
      const gI = (0, WT.j)();
      null !== gI && (QI.replayRecordingId = gI);
      const MI = sT.appBridge.appHello;
      if (MI) {
        QI.app = {
          platform: MI.platform
        };
        const II = [MI.appVersion, "" === MI.build ? "" : `(${MI.build})`].filter(Boolean).join(" ");
        "" !== II && (QI.app.version = II.slice(0, RI.stringLength))
      }
      const OI = (0, MT.m)();
      null !== OI.renderBackend && (QI.renderBackend = OI.renderBackend.slice(0, RI.stringLength));
      const lI = (0, QT.b)();
      if (null !== lI.gameNameWithVariation) {
        QI.game = lI.gameNameWithVariation, null !== lI.lobbyName && (QI.lobby = (0, IT.L)(lI.lobbyName) ? String(lI.lobbyName) : "private");
        const II = function(II) {
          if (null !== II) try {
            return new URL(II).host || void 0
          } catch {
            return
          }
        }(lI.websocketUrl);
        void 0 !== II && (QI.serverId = II.slice(0, RI.stringLength)), null !== OI.fps && (QI.fps = Math.round(10 * OI.fps) / 10), null !== OI.pingMs && (QI.pingMs = Math.round(OI.pingMs))
      } else void 0 !== II && "" !== II && (QI.game = II.slice(0, RI.stringLength));
      const AI = function() {
        const II = UQ.recentErrorFieldLength;
        return (0, OT.h)().slice(-UQ.recentErrors).map((RI => {
          let {
            atMs: sI,
            kind: WI,
            code: QI,
            message: TI,
            fingerprint: eI
          } = RI;
          const gI = {
            atMs: Math.round(sI),
            kind: WI.slice(0, II),
            code: QI.slice(0, II),
            message: TI
          };
          return null !== eI && (gI.fingerprint = eI), gI
        }))
      }();
      AI.length > 0 && (QI.recentErrors = AI);
      const cI = await async function() {
        let II;
        return await eT((async () => {
          const RI = await sI.e(38).then((() => sI(36358)));
          await eT(RI.clientHintsRead, 300), II = RI.debugDeviceLines().slice(0, UQ.deviceLines).map((II => II.slice(0, UQ.deviceLineLength)))
        })().catch((II => {
          console.warn("The player report's device lines didn't load", II)
        })), 1500), II
      }();
      return void 0 !== cI && (QI.deviceLines = cI), QI
    }
    var AT = sI(381),
      cT = sI(1650);
    let zT = null,
      JT = !1,
      qT = null,
      XT = 0;
    const wT = new Set;

    function ET() {
      return !0 === zT && !JT
    }

    function kT() {
      for (const RI of [...wT]) try {
        RI()
      } catch (II) {
        console.warn("A player report listener threw", II)
      }
    }

    function bT() {
      return null !== qT || null !== zT || performance.now() < XT || (qT = (0, cT.h)(AT.p).catch((II => (console.warn("The player reports flag couldn't be read", II), null))).then((II => {
        if (qT = null, null === II) return void(XT = performance.now() + 6e4);
        const RI = ET();
        zT = II, ET() !== RI && kT()
      }))), ET()
    }

    function xT(II) {
      const {
        maxAttachments: RI,
        contentTypes: sI
      } = function(II) {
        return II ? {
          maxAttachments: 2,
          contentTypes: fQ
        } : {
          maxAttachments: 5,
          contentTypes: YQ
        }
      }(II);
      return {
        maxFiles: RI,
        contentTypes: sI,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function ST() {
      return xT(function() {
        var II;
        const RI = null === (II = CI.userContextManager.peekCurrentUserContext()) || void 0 === II ? void 0 : II.signedInAccountId();
        return void 0 === RI || null === RI
      }())
    }
    async function HT(II, RI) {
      const sI = new Set,
        WI = new Set;
      return await Promise.all(II.map((async II => {
        const QI = RI[II.index];
        void 0 === QI || WI.has(II.index) || (WI.add(II.index), await async function(II, RI) {
          try {
            const sI = await fetch(II.uploadUrl, {
                method: "PUT",
                headers: II.headers,
                body: RI,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, NQ.C)(uQ.n + (0, uQ.r)(RI.size))
              }),
              WI = sI.ok || 412 === sI.status;
            return WI || console.warn(`A player report attachment's upload was answered ${sI.status}`), WI
          } catch (sI) {
            return console.warn("A player report attachment didn't upload", sI instanceof Error ? sI.name : ""), !1
          }
        }(II, QI) && sI.add(II.index))
      }))), RI.flatMap(((II, RI) => sI.has(RI) ? [] : [RI]))
    }

    function pT(II) {
      if (!(II instanceof yI.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === II.httpCode) {
        const RI = II.responseBody,
          sI = function(II) {
            return "string" === typeof II && GQ.includes(II)
          }(null === RI || void 0 === RI ? void 0 : RI.reason) ? RI.reason : "invalid";
        return "disabled" === sI ? (function() {
          const II = ET();
          JT = !0, II && kT()
        }(), {
          ok: !1,
          reason: sI
        }) : "rateLimited" === sI ? {
          ok: !1,
          reason: sI
        } : {
          ok: !1,
          reason: "refused",
          refusal: sI
        }
      }
      return 429 === II.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === II.httpCode || 400 === II.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function vT(II) {
      return (0, CI.postJsonWithMetricsCookiesAndJsonResponse)(`${uR.clientSideServerUrls.indexUrl}/index/player-report/submit`, II, {
        retries: 0
      })
    }
    async function KT(II) {
      try {
        if (!1 === zT || JT) return {
          ok: !1,
          reason: "disabled"
        };
        const sI = {
            ...II,
            text: II.text.trim(),
            files: [...II.files]
          },
          WI = function(II, RI) {
            let {
              kind: sI,
              category: WI,
              severity: QI,
              text: TI,
              files: eI
            } = II;
            if (!(sI in BQ)) return "invalid";
            if (!BQ[sI].includes(WI)) return "badCategory";
            if ("bug" === sI && (void 0 === QI || !tQ.includes(QI))) return "badSeverity";
            if (TI.length < RI.minTextLength) return "textTooShort";
            if (TI.length > RI.maxTextLength) return "textTooLong";
            if (eI.length > RI.maxFiles) return "tooManyAttachments";
            for (const gI of eI) {
              if (!RI.contentTypes.includes(gI.type)) return "attachmentTypeNotAllowed";
              if (gI.size < 1) return "invalid";
              if (gI.size > RI.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(sI, ST());
        if (null !== WI) return {
          ok: !1,
          reason: "refused",
          refusal: WI
        };
        const QI = sI.files.map((II => ({
            contentType: II.type,
            byteLength: II.size
          }))),
          TI = await lT(sI.game).catch((II => (console.warn("A player report's context couldn't be read", II), {}))),
          eI = {
            kind: sI.kind,
            category: sI.category,
            text: sI.text,
            attachments: QI,
            context: TI
          };
        let gI;
        "bug" === sI.kind && (eI.severity = sI.severity);
        try {
          gI = await async function(II) {
            const RI = yQ(II);
            try {
              return await vT(RI)
            } catch (sI) {
              const WI = yQ(II, 0);
              if (!(sI instanceof yI.c) || 413 !== sI.httpCode || JSON.stringify(WI) === JSON.stringify(RI)) throw sI;
              return await vT(WI)
            }
          }(eI)
        } catch (RI) {
          return pT(RI)
        }
        const MI = !0 === gI.attachmentsRefused,
          OI = MI ? [] : await HT(Array.isArray(gI.uploads) ? gI.uploads : [], sI.files);
        return {
          ok: !0,
          reportId: String(gI.reportId),
          attachmentsFailed: OI.length,
          attachmentsRefused: MI
        }
      } catch (sI) {
        return console.warn("A player report couldn't be sent", sI instanceof Error ? sI.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var rT = sI(1710),
      dT = sI(4885);
    const jT = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let nT = jT,
      ZT = null,
      LT = 0;

    function CT() {
      var II;
      const RI = CI.userContextManager.peekCurrentUserContextOwner();
      return null === RI ? null : null !== (II = RI.signedInAccountId()) && void 0 !== II ? II : "guest"
    }

    function FT(II, RI) {
      return II.kind === RI.kind && II.categories.bug === RI.categories.bug && II.categories.feedback === RI.categories.feedback && II.severity === RI.severity && II.text === RI.text && II.game === RI.game
    }

    function iT() {
      const II = CT();
      return null !== II && null !== ZT && II !== ZT && VT(), {
        opened: nT,
        owner: null !== II && void 0 !== II ? II : ZT,
        confirmedSends: LT
      }
    }

    function mT(II, RI) {
      nT = function(II) {
        let {
          categories: RI,
          text: sI,
          game: WI
        } = II;
        return null === RI.bug && null === RI.feedback && "" === sI && "" === WI
      }(II) ? jT : II, ZT = null !== RI && void 0 !== RI ? RI : CT()
    }

    function VT() {
      nT = jT, ZT = null
    }
    const DT = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      BT = {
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
      tT = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      fT = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      YT = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      UT = 1048576;

    function GT(II) {
      return II.contentTypes.some((II => II.startsWith("video/")))
    }

    function uT(II) {
      return {
        min: String(II.minTextLength),
        max: String(II.maxFiles),
        size: String(Math.floor(II.maxFileBytes / UT))
      }
    }
    const NT = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function aT(II, RI) {
      return "attachmentTypeNotAllowed" !== II || GT(RI) ? NT[II] : "feedback:fileTypeImages"
    }
    var oT = sI(5075);
    const PT = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function yT(II) {
      var RI;
      const sI = null === (RI = /\.([a-z0-9]+)$/i.exec(II.name)) || void 0 === RI ? void 0 : RI[1].toLowerCase(),
        WI = "" === II.type && void 0 !== sI ? PT[sI] : void 0;
      return void 0 === WI ? II : new File([II], II.name, {
        type: WI,
        lastModified: II.lastModified
      })
    }

    function hT(II, RI) {
      return II.contentTypes.some((II => II === RI))
    }

    function Ie(II) {
      let {
        files: RI,
        onChange: sI,
        limits: QI,
        disabled: TI
      } = II;
      const {
        t: eI
      } = (0, MI.H)(), OI = (0, WI.useRef)(null), [AI, zI] = (0, WI.useState)(null), JI = uT(QI);
      return (0, cI.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, cI.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, cI.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [GT(QI) && eI("feedback:attachHintClips", JI), !GT(QI) && eI("feedback:attachHintImages", JI)]
          }), (0, cI.jsx)("input", {
            ref: OI,
            type: "file",
            accept: QI.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: II => {
              var WI;
              const TI = Array.from(null !== (WI = II.target.files) && void 0 !== WI ? WI : []);
              II.target.value = "";
              const eI = function(II, RI, sI) {
                const WI = [...II];
                let QI = null;
                for (const TI of RI.map(yT)) {
                  let II = null;
                  hT(sI, TI.type) ? 0 === TI.size ? II = "invalid" : TI.size > sI.maxFileBytes ? II = "attachmentTooLarge" : WI.length >= sI.maxFiles && (II = "tooManyAttachments") : II = "attachmentTypeNotAllowed", null === II ? WI.push(TI) : QI ??= II
                }
                return {
                  files: WI,
                  refusal: QI
                }
              }(RI, TI, QI);
              zI(eI.refusal), sI(eI.files)
            }
          }), (0, cI.jsx)(lI.g, {
            className: "PlayerFeedbackAttachButton",
            disabled: TI || RI.length >= QI.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, oT.g)(OI.current)
            },
            children: eI("feedback:attach")
          })]
        }), RI.length > 0 && (0, cI.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: RI.map(((II, WI) => {
            return (0, cI.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, cI.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: II.name
              }), (0, cI.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (QI = II.size, QI >= UT ? `${(QI/UT).toFixed(1)} MB` : `${Math.max(1,Math.round(QI/1024))} KB`)
              }), (0, cI.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": eI("feedback:removeFile", {
                  name: II.name
                }),
                onClick: () => {
                  zI(null), sI(RI.filter(((II, RI) => RI !== WI)))
                },
                children: (0, cI.jsx)(gI.b, {
                  name: "xmark"
                })
              })]
            }, `${WI}:${II.name}`);
            var QI
          }))
        }), null !== AI && (0, cI.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: eI(aT(AI, QI), JI)
        })]
      })
    }

    function Re(II, RI) {
      return II.attachmentsRefused && RI > 0 ? "feedback:sentWithoutAttachments" : II.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function se(II) {
      let {
        close: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        gameState: QI
      } = (0, dI.n)(["gameState"]), TI = ST(), [eI] = (0, WI.useState)(iT), {
        opened: gI
      } = eI, [OI, lI] = (0, WI.useState)(gI.kind), [AI, zI] = (0, WI.useState)(gI.categories), [JI, qI] = (0, WI.useState)(gI.severity), [XI, wI] = (0, WI.useState)(gI.text), [EI, kI] = (0, WI.useState)(gI.game), [bI, SI] = (0, WI.useState)([]), [HI, pI] = (0, WI.useState)(!1), [KI, rI] = (0, WI.useState)(null), jI = (0, WI.useRef)(!0), nI = (0, WI.useRef)(!1), ZI = (0, WI.useRef)(gI);
      ZI.current = {
        kind: OI,
        categories: AI,
        severity: JI,
        text: XI,
        game: EI
      }, (0, WI.useEffect)((() => () => {
        jI.current = !1, nI.current || function(II, RI) {
          RI.confirmedSends !== LT && FT(II, RI.opened) || mT(II, RI.owner)
        }(ZI.current, eI)
      }), [eI]);
      const LI = "bug" === OI,
        CI = AI[OI],
        FI = XI.trim(),
        iI = FI.length >= TI.minTextLength,
        mI = null !== CI && iI && !HI,
        VI = "inGame" !== QI,
        DI = !(0, xI.isMobileApp)(),
        BI = uT(TI),
        tI = async () => {
          if (null === CI || !mI) return;
          pI(!0), rI(null);
          const II = EI.trim(),
            sI = {
              kind: OI,
              category: CI,
              ...LI ? {
                severity: JI
              } : {},
              text: FI,
              files: bI,
              ...VI && "" !== II ? {
                game: II
              } : {}
            },
            WI = ZI.current;
          let QI;
          nI.current = !0, mT(WI, eI.owner);
          try {
            QI = await KT(sI)
          } catch (MI) {
            console.warn("The feedback form's report threw", MI), QI = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === QI.ok) return LT++, FT(nT, WI) && VT(), Zs.d.showMessage({
            translationKey: Re(QI, bI.length)
          }), void RI();
          if (!jI.current) {
            const II = "disabled" === QI.reason ? "feedback:disabled" : function(II) {
              const RI = CT();
              return FT(nT, II) && (null === RI || null === ZT || RI === ZT)
            }(WI) ? "feedback:failedKept" : "feedback:failed";
            return void Zs.d.showMessage({
              translationKey: II
            })
          }
          const gI = function(II, RI) {
            switch (II.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return aT(II.refusal, RI);
              default:
                return "feedback:failed"
            }
          }(QI, TI);
          nI.current = !1, pI(!1), rI(gI)
        }, fI = LI ? VQ.map((II => ({
          value: II,
          label: sI(BT[II])
        }))) : DQ.map((II => ({
          value: II,
          label: sI(tT[II])
        })));
      return (0, cI.jsxs)(rT.k, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            tI()
          },
          disabled: !mI,
          loading: HI
        },
        cancel: {
          text: "feedback:close",
          onClick: RI
        },
        padStartsOn: "content",
        children: [(0, cI.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: HI,
          children: (0, cI.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, cI.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, cI.jsx)(dT.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: sI("feedback:title"),
                options: mQ.map((II => ({
                  value: II,
                  label: sI(DT[II])
                }))),
                value: OI,
                onChange: lI,
                padTabs: "1"
              })
            }), (0, cI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: sI("feedback:type")
              }), (0, cI.jsx)(As.b, {
                options: fI,
                value: null !== CI && void 0 !== CI ? CI : "",
                placeholder: sI("feedback:chooseType"),
                disabled: HI,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: II => {
                  zI(LI ? {
                    ...AI,
                    bug: II.value
                  } : {
                    ...AI,
                    feedback: II.value
                  })
                }
              }, OI)]
            }), LI && (0, cI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: sI("feedback:howBad")
              }), (0, cI.jsx)(dT.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: sI("feedback:howBad"),
                options: tQ.map((II => ({
                  value: II,
                  label: sI(fT[II])
                }))),
                value: JI,
                onChange: qI
              })]
            }), VI && (0, cI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, cI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: sI("general:game")
              }), (0, cI.jsx)(vI.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: gI.game,
                placeholderText: sI("feedback:gamePlaceholder"),
                ariaLabel: sI("feedback:gamePlaceholder"),
                onValueChange: kI
              })]
            }), (0, cI.jsx)(vI.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: TI.maxTextLength,
              defaultValue: gI.text,
              placeholderText: sI(YT[OI]),
              ariaLabel: sI(YT[OI]),
              onValueChange: wI
            }), (0, cI.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, cI.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!iI && sI("feedback:tooShort", BI), iI && null === CI && sI("feedback:chooseTypeToSend")]
              }), (0, cI.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${XI.length} / ${TI.maxTextLength}`
              })]
            }), DI && (0, cI.jsx)(Ie, {
              files: bI,
              onChange: SI,
              limits: TI,
              disabled: HI
            }), LI && (0, cI.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: sI("feedback:playerReportNote")
            })]
          })
        }), null !== KI && (0, cI.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: sI(KI, BI)
        })]
      })
    }

    function We() {
      const [II, RI] = (0, WI.useState)(bT);
      return (0, WI.useEffect)((() => {
        const II = () => {
          RI(bT())
        };
        return II(), sI = II, wT.add(sI), () => {
          wT.delete(sI)
        };
        var sI
      }), []), II
    }

    function Qe() {
      ! function() {
        try {
          iQ = FQ()
        } catch (II) {
          iQ = null, console.warn("The player report's viewport wasn't read", II)
        }
      }(), sR.NotificationProvider.showCustomPopup({
        body: II => (0, cI.jsx)(se, {
          close: II
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const Te = (0, WI.lazy)((() => sI.e(339).then((() => sI(44650))).then((II => ({
        default: II.BloxdInformation
      }))))),
      ee = (0, WI.lazy)(wQ);

    function ge(II) {
      return II ? "general" : "account"
    }
    const Me = new Map,
      Oe = (0, WI.memo)((function(II) {
        let {
          show: RI,
          setBeforeResumeCallback: sI
        } = II;
        (0, bI.c)();
        const {
          gameState: QI,
          openSettingsCategory: TI
        } = (0, dI.n)(["gameState", "openSettingsCategory"]), {
          userContext: eI
        } = (0, EI.b)(), {
          t: OI
        } = (0, MI.H)(), AI = (0, wI.c)(), zI = function() {
          if (We()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: Qe,
            padDestructive: !1
          }
        }(), JI = (0, kI.f)("minChunkAddDist"), qI = "inGame" === QI, [vI, KI] = (0, WI.useState)(ge(qI)), [rI, jI] = (0, WI.useState)(null), [ZI, CI] = (0, WI.useState)([]), FI = (0, WI.useRef)(function() {
          const II = new Date,
            RI = 6 * (II.getMonth() + II.getDate()) % aR.F.length;
          return [...aR.F, ...aR.F].slice(RI, RI + 6)
        }()), iI = (0, WI.useRef)(null), mI = (0, WI.useRef)(null), VI = (0, Ss.i)(eQ.j, (0, eQ.e)()), DI = Object.keys(XQ).filter((II => {
          switch (II) {
            case "replayViewer":
              return qI;
            case "developerTools":
              return eI.playerHasRank("developer") || !1;
            case "texturePack":
              return xI.featureFlags.settings.canChangeTexturePack;
            case "XJ":
              return xI.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return xI.featureFlags.useSocialFeatures || null !== eI.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== LI.siteUsed;
            case "controller":
              return xI.featureFlags.useControllerSupport && (VI || "controller" === vI);
            default:
              return !0
          }
        }));
        (0, Ss.g)("toggleFullCoordinateOverlay", (() => {
          const II = eW("showCoordinates") && eW("showChunkCoordinates") && eW("showFPS");
          gW("showCoordinates", !II), gW("showChunkCoordinates", !II), gW("showFPS", !II), AI()
        })), (0, Ss.g)("updatedChunkLoadDist", (() => {
          AI()
        })), (0, WI.useEffect)((() => {
          if (jI(null), null === dI.b.get("openSettingsCategory")) {
            const II = (0, kQ.h)() ? Me.get(qI) : void 0;
            KI(II && DI.includes(II) ? II : ge(qI))
          }
        }), [RI]), (0, WI.useEffect)((() => {
          if (RI && mI.current) return function(II) {
            if (SQ) return () => {};
            let RI = null,
              sI = null;
            const WI = () => {
                var II;
                null !== sI && (clearTimeout(sI), sI = null), null === (II = RI) || void 0 === II || II.disconnect(), RI = null
              },
              QI = () => {
                const RI = KQ(II);
                null !== RI && (SQ = !0, WI(), (0, BR.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: nQ(window.location.hostname, jQ(RI))
                }))
              };
            return sI = setTimeout((() => {
              sI = null, QI(), SQ || (RI = new MutationObserver(QI), RI.observe(II, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), WI
          }(mI.current)
        }), [RI]), (0, WI.useEffect)((() => {
          null !== TI && (KI(TI), Me.set(qI, TI), dI.b.set({
            openSettingsCategory: null
          }))
        }), [TI, qI]), (0, WI.useLayoutEffect)((() => {
          iI.current && (iI.current.scrollTop = 0)
        }), [vI, RI]), (0, WI.useEffect)((() => {
          "updateLog" === vI && (0, pI.c)().then(CI)
        }), [vI]), (0, WI.useEffect)((() => {
          if ((0, os.L)(JI)) return;
          const [II, RI] = (0, wW.d)(), [sI, WI] = (0, fs.d)(JI), QI = (0, qQ.f)(JI[0], II, sI), TI = (0, qQ.f)(JI[1], RI, WI);
          SI.gameBridge.send("setChunkAddDistance", {
            horizontal: QI,
            vertical: TI
          })
        }), [JI]);
        const BI = (0, WI.useCallback)((async () => {
          rI && (await rI(), jI(null))
        }), [rI]);

        function tI() {
          dI.b.set({
            openEverythingMenuName: null
          })
        }
        return (0, WI.useEffect)((() => {
          sI((() => BI))
        }), [BI, sI]), (0, cI.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: RI ? {} : {
            display: "none"
          },
          children: [(0, cI.jsx)(XI, {
            columnRef: mI,
            shown: RI,
            items: DI.map((II => {
              const RI = XQ[II].icon;
              return {
                id: II,
                faIcon: "string" === typeof RI ? RI : void 0,
                iconElement: "string" === typeof RI ? void 0 : (0, cI.jsx)(RI, {}),
                title: OI(XQ[II].displayName),
                redDot: !1
              }
            })),
            link: zI,
            selectedItemId: vI,
            onClick: II => {
              !async function(II) {
                await BI(), KI(II), Me.set(qI, II)
              }(II)
            }
          }), (0, cI.jsxs)("div", {
            ref: iI,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === vI && (0, cI.jsx)(Ms, {
              showing: RI,
              inGame: qI
            }), "general" === vI && (0, cI.jsx)(ks, {
              inGame: qI
            }), "audio" === vI && (0, cI.jsx)(bs, {}), "notifications" === vI && (0, cI.jsx)(ts, {}), "graphics" === vI && (0, cI.jsx)(XW, {
              minChunkAddDist: null !== JI && void 0 !== JI ? JI : [2, 2],
              getValue: eW,
              onChange: gW,
              setApplySettingsCallback: jI
            }), "controls" === vI && (0, cI.jsx)(EW.f, {}), "crosshair" === vI && (0, cI.jsx)(QQ, {
              showing: RI
            }), "controller" === vI && xI.featureFlags.useControllerSupport && (0, cI.jsx)(TQ.e, {}), xI.featureFlags.settings.canChangeTexturePack && "texturePack" === vI && (0, cI.jsx)(gQ.c, {
              setApplySettingsCallback: jI
            }), xI.featureFlags.settings.canUseShaderPacks && "XJ" === vI && (0, cI.jsx)(WI.Suspense, {
              fallback: null,
              children: (0, cI.jsx)(ee, {
                setApplySettingsCallback: jI
              })
            }), "updateLog" === vI && (0, cI.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, cI.jsx)("div", {
                className: "UpdateLogsContainer",
                children: ZI.map(((II, RI) => (0, cI.jsx)(HI.b, {
                  updateLog: II,
                  index: RI,
                  close: tI
                }, RI)))
              })
            }), "information" === vI && (0, cI.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, cI.jsx)(WI.Suspense, {
                fallback: null,
                children: (0, cI.jsx)(Te, {})
              })
            }), "alternativeDomains" === vI && (0, cI.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, cI.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: OI("settingsMenu:unblockedDomainsDescription")
              }), (0, cI.jsx)("div", {
                className: "AlternativeDomainsList",
                children: FI.current.map((II => (0, cI.jsxs)(lI.g, {
                  onClick: () => {
                    window.open(`https://${II}`)
                  },
                  children: [(0, cI.jsx)(gI.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", II]
                }, II)))
              })]
            }), "replayViewer" === vI && (0, cI.jsx)(JQ, {}), "developerTools" === vI && (0, cI.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, cI.jsx)(nI, {
                setApplySettingsCallback: jI
              })
            }), null !== rI && (0, cI.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, cI.jsx)(lI.g, {
                className: "SettingsMenuRightFooterButton",
                onClick: BI,
                children: OI("general:apply")
              })
            })]
          })]
        })
      }));
    var le = sI(4184),
      Ae = sI(1989),
      ce = sI(3503),
      ze = sI(5772);
    const Je = (0, WI.lazy)((() => Promise.resolve().then((() => sI(6187))).then((II => (II.needGameClientAfterPaint(), (0, le.e)((II => II.loadCharacterCustomisationUI()), (II => II.CharacterCustomisationUI))))))),
      qe = "openCustomisationTab";

    function Xe(II) {
      var RI, sI, QI;
      let {
        show: TI
      } = II;
      const {
        userContext: eI
      } = (0, EI.b)(), gI = (0, lR.usePurchasesAllowed)(), MI = (0, WI.useRef)(null);
      var OI, lI;
      eI !== CI.NULL_USER_CONTEXT && (null === (RI = MI.current) || void 0 === RI ? void 0 : RI.whamm) !== eI.whamm && (MI.current = {
        whamm: eI.whamm,
        mountKey: (null !== (OI = null === (lI = MI.current) || void 0 === lI ? void 0 : lI.mountKey) && void 0 !== OI ? OI : -1) + 1
      });
      const [AI, zI] = (0, WI.useState)("characters");
      if ((0, Ss.g)(qe, zI), !TI) return null;
      const JI = null !== (0, Ae.h)(Date.now()),
        qI = eI.getOwnedCosmeticPacks(),
        wI = aR.dc.filter((II => "pet" === II || "aura" === II || "hands" === II ? JI || (0, ce.n)(II).some((RI => RI !== `${II}_none` && (0, ce.z)(II, RI, qI))) : "cape" !== II && "nameColour" !== II || (0, uI.c)(eI.getPlayerRanks()) || gI)).map((II => ({
          id: II,
          faIcon: aR.O[II],
          title: aR.Q[II],
          redDot: !1
        })));
      return (0, cI.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, cI.jsx)(XI, {
          items: wI,
          selectedItemId: AI,
          onClick: II => {
            zI(II)
          }
        }), (0, cI.jsx)("div", {
          className: "MenuBody",
          children: (0, cI.jsx)(WI.Suspense, {
            fallback: (0, cI.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, cI.jsx)(KI.b, {})
            }),
            children: (0, cI.jsx)(Je, {
              selectedTab: AI,
              noWebGlFallback: Ee
            }, null !== (sI = null === (QI = MI.current) || void 0 === QI ? void 0 : QI.mountKey) && void 0 !== sI ? sI : 0)
          })
        })]
      })
    }

    function we() {
      const {
        t: II
      } = (0, MI.H)();
      return (0, cI.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: II((0, ze.g)((0, ze.e)()))
      })
    }
    const Ee = (0, cI.jsx)(we, {});
    var ke = sI(1860),
      be = sI(1867),
      xe = sI(36594),
      Se = sI(6030),
      He = sI(5355),
      pe = sI(5450),
      ve = sI(10795),
      Ke = sI(36597),
      re = sI(36609),
      de = sI(2579),
      je = sI(6546);

    function ne(II) {
      let {
        item: RI,
        size: sI
      } = II;
      const {
        image: WI,
        schematicId: QI,
        imageColour: TI
      } = RI;
      if (QI) return (0, cI.jsx)("div", {
        className: "ShopSchematic",
        style: sI && {
          width: `${sI.width}rem`,
          height: `${sI.height}rem`
        },
        children: (0, cI.jsx)(je.e, {
          game: {
            schematicId: QI
          }
        })
      });
      var eI, MI, OI;
      if ((0, de.h)(WI)) return sI ? (0, cI.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${sI.width}rem`,
          height: "0",
          minHeight: `${sI.height}rem`
        },
        children: (0, cI.jsx)(de.d, {
          itemName: WI,
          amount: null !== (eI = RI.amount) && void 0 !== eI ? eI : 0,
          amountFontSize: sI.height / 4 + "rem",
          enchantmentTier: null === (MI = RI.enchant) || void 0 === MI ? void 0 : MI.tier
        })
      }) : (0, cI.jsx)(de.d, {
        itemName: WI,
        amount: 0,
        enchantmentTier: null === (OI = RI.enchant) || void 0 === OI ? void 0 : OI.tier
      });
      const lI = WI.slice(-4);
      return ".jpg" === lI || ".png" === lI ? (0, cI.jsx)(Ze, {
        image: WI,
        width: null === sI || void 0 === sI ? void 0 : sI.width
      }) : (0, cI.jsx)(gI.b, {
        name: WI,
        className: "SelectedItemImage",
        style: {
          color: TI
        }
      })
    }

    function Ze(II) {
      let {
        image: RI,
        width: sI
      } = II;
      const {
        gameNameWithVariation: WI
      } = (0, zs.g)("connectedGame"), QI = RI.endsWith(".jpg");
      return (0, cI.jsx)("img", {
        className: eI()({
          ShopPixelImage: !QI
        }),
        style: void 0 === sI ? void 0 : {
          width: `${QI?1.6*sI:sI}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,GI.gc)(WI)}/${RI}`,
        alt: RI,
        draggable: !1
      })
    }
    var Le = sI(2405),
      Ce = sI(36615),
      Fe = sI(1535),
      ie = sI(2113),
      me = sI(10848),
      Ve = sI(3865),
      De = sI(3869),
      Be = sI(36619);
    const te = [{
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

    function fe(II) {
      for (const {
          threshold: RI,
          suffix: sI
        }
        of te)
        if (II >= RI) {
          const WI = II / RI;
          return WI >= 100 ? `${Math.floor(WI)}${sI}` : WI >= 10 ? `${WI.toFixed(1).replace(/\.0$/,"")}${sI}` : `${WI.toFixed(2).replace(/\.?0+$/,"")}${sI}`
        } return String(II)
    }
    const Ye = {
        normal: "0.8em",
        big: "1em"
      },
      Ue = (0, WI.memo)((function(II) {
        let {
          item: RI,
          amount: sI = 0,
          size: WI = "normal",
          tier: QI = null
        } = II;
        return (0, cI.jsx)("div", {
          className: eI()("SmpSlot", `SmpSlot-${WI}`),
          children: RI && (0, cI.jsx)(de.d, {
            itemName: RI,
            amount: sI > 1 ? sI : 0,
            amountFontSize: Ye[WI],
            enchantmentTier: QI
          })
        })
      }));

    function Ge(II) {
      let {
        amount: RI,
        exact: sI = !1,
        className: WI
      } = II;
      return (0, cI.jsxs)("span", {
        className: eI()("SmpGold", WI),
        children: [(0, cI.jsx)("span", {
          className: "SmpCoin",
          children: (0, cI.jsx)(de.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), sI ? RI.toLocaleString("en-US") : fe(RI)]
      })
    }

    function ue(II) {
      let {
        count: RI = 5,
        grid: sI = !1
      } = II;
      return (0, cI.jsx)("div", {
        className: sI ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: RI
        }, ((II, RI) => (0, cI.jsxs)("div", {
          className: eI()(sI ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, cI.jsx)("div", {
            className: eI()("SmpSlot", sI ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, cI.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, cI.jsx)("b", {}), (0, cI.jsx)("small", {})]
          }), (0, cI.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, RI)))
      })
    }

    function Ne(II) {
      let {
        title: RI,
        children: sI
      } = II;
      return (0, cI.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, cI.jsx)("b", {
          children: RI
        }), sI && (0, cI.jsx)("small", {
          children: sI
        })]
      })
    }

    function ae(II) {
      let {
        entry: RI
      } = II;
      return (0, cI.jsx)(Ne, {
        title: (0, cI.jsx)(Le.c, {
          text: RI.item.customTitle
        }),
        children: (0, cI.jsx)(Le.c, {
          text: RI.item.description
        })
      })
    }

    function oe(II) {
      return (0, cI.jsx)(dT.c, {
        ...II,
        className: eI()("SmpChoice", II.className),
        reselectable: !0
      })
    }

    function Pe() {
      return (0, cI.jsx)("span", {
        className: "SmpLoader",
        children: (0, cI.jsx)(KI.b, {})
      })
    }

    function ye(II) {
      let {
        value: RI,
        onChange: sI,
        min: QI = 1,
        max: TI,
        step: eI = 1,
        label: gI
      } = II;
      const MI = (0, WI.useRef)(null),
        OI = (0, WI.useRef)(RI);
      OI.current = RI;
      const [lI, AI] = (0, WI.useState)(null), zI = II => Math.max(QI, Math.min(TI, Math.floor(II))), JI = II => {
        const RI = OI.current,
          WI = "function" === typeof eI ? eI(RI, II) : eI,
          QI = zI(RI + WI * II);
        OI.current = QI, sI(QI)
      };
      (0, WI.useEffect)((() => {
        if (null === lI) return;
        let II;
        const RI = () => {
            AI(null)
          },
          sI = setTimeout((() => {
            II = setInterval((() => {
              JI(lI);
              const II = OI.current;
              (lI > 0 ? II >= TI : II <= QI) && RI()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", RI), window.addEventListener("pointercancel", RI), window.addEventListener("blur", RI), () => {
          clearTimeout(sI), clearInterval(II), window.removeEventListener("pointerup", RI), window.removeEventListener("pointercancel", RI), window.removeEventListener("blur", RI)
        }
      }), [lI]), (0, WI.useEffect)((() => {
        const II = MI.current;
        II && document.activeElement !== II && II.value !== String(RI) && (II.value = String(RI))
      }), [RI]), (0, WI.useEffect)((() => {
        const II = MI.current;
        if (!II) return;
        const RI = () => {
          II.value = String(OI.current)
        };
        return II.addEventListener("blur", RI), () => {
          II.removeEventListener("blur", RI)
        }
      }), []);
      const qI = II => (0, cI.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${II>0?"More":"Less"} ${gI}`,
        disabled: II > 0 ? RI >= TI : RI <= QI,
        onPointerDown: RI => {
          0 === RI.button && (JI(II), AI(II))
        },
        onKeyDown: RI => {
          "Enter" !== RI.key && " " !== RI.key || JI(II)
        },
        onContextMenu: II => {
          II.preventDefault()
        },
        children: II > 0 ? "+" : "\u2212"
      });
      return (0, cI.jsxs)("div", {
        className: "SmpStepper",
        children: [qI(-1), (0, cI.jsx)(vI.d, {
          className: "SmpStepperInput",
          domRef: MI,
          defaultValue: String(RI),
          ariaLabel: gI,
          type: "text",
          blurOnEnter: !0,
          onValueChange: II => {
            const RI = II.replace(/[^\d]/g, "");
            MI.current && RI !== II && (MI.current.value = RI), "" !== RI && sI(zI(Number(RI)))
          }
        }), qI(1)]
      })
    }

    function he(II) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, II))) - 1))
    }
    var Ig = sI(36625),
      Rg = sI(1511);
    const sg = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Rg.t, GI.fd.length;
    new Map;
    var Wg = sI(5214);

    function Qg(II, RI) {
      var sI;
      return RI && (null === (sI = II[RI]) || void 0 === sI ? void 0 : sI.smp) || null
    }

    function Tg(II, RI) {
      const sI = [];
      for (const QI of (0, Be.j)(II)) {
        var WI;
        const TI = II[QI];
        (null === (WI = TI.smp) || void 0 === WI ? void 0 : WI.kind) === RI && sI.push({
          key: QI,
          item: TI,
          meta: TI.smp
        })
      }
      return sI
    }

    function eg(II, RI) {
      var sI;
      return null !== (sI = Tg(II, RI)[0]) && void 0 !== sI ? sI : null
    }
    const gg = "50% 0% 50% 0%",
      Mg = [{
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

    function Og(II) {
      const RI = II - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: sI,
          suffix: WI
        }
        of Mg)
        if (RI >= sI) return `${Math.floor(RI/sI)}${WI}`;
      return "<1s"
    }

    function lg(II) {
      const RI = II.map(ve.e),
        sI = [];
      return RI.forEach(((II, WI) => {
        const QI = function(II) {
            const RI = II.match(/\d+/);
            return RI ? Number(RI[0]) : 0
          }(II),
          TI = WI === RI.length - 1;
        (TI || 1 === QI || 10 === QI || 100 === QI) && sI.push({
          label: II,
          quantity: QI,
          isAll: TI
        })
      })), sI
    }
    let Ag = null;

    function cg(II, RI) {
      const sI = RI.trim().toLowerCase();
      if (!sI) return [];
      const WI = II => {
          if (II === sI) return 0;
          if (II.startsWith(sI)) return 1;
          const RI = II.indexOf(sI);
          return -1 === RI ? -1 : 2 + RI
        },
        QI = [];
      for (const gI of II) {
        const II = [WI(gI.lowerLabel), WI(gI.lowerName)].filter((II => -1 !== II));
        II.length && QI.push({
          item: gI,
          rank: Math.min(...II)
        })
      }
      if (QI.length > 0) return QI.sort(((II, RI) => II.rank - RI.rank)).map((II => II.item));
      const TI = [...sI],
        eI = II => {
          let RI = 0;
          for (const sI of TI) {
            if (RI = II.indexOf(sI, RI), -1 === RI) return !1;
            RI++
          }
          return !0
        };
      return II.filter((II => eI(II.lowerLabel) || eI(II.lowerName)))
    }

    function zg(II, RI) {
      var sI;
      return null !== (sI = null === II || void 0 === II ? void 0 : II[RI]) && void 0 !== sI ? sI : RI
    }

    function Jg(II, RI) {
      const sI = II.userInput;
      return void 0 !== RI && "dropdown" === (null === sI || void 0 === sI ? void 0 : sI.type) && sI.dropdownOptions.map(ve.e).includes(RI) ? RI : function(II) {
        const RI = II.userInput;
        if ("dropdown" !== (null === RI || void 0 === RI ? void 0 : RI.type) || 0 === RI.dropdownOptions.length) return null;
        const sI = RI.dropdownOptions.map(ve.e);
        return RI.initialValue && sI.includes(RI.initialValue) ? RI.initialValue : sI[sI.length - 1]
      }(II)
    }

    function qg(II) {
      return void 0 === II ? "" : JSON.stringify(II)
    }
    const Xg = (0, WI.createContext)(null);

    function wg() {
      return (0, WI.useContext)(Xg)
    }
    var Eg = sI(4256);
    const kg = (0, WI.memo)((function(II) {
        let {
          name: RI,
          label: sI,
          onPick: WI
        } = II;
        return (0, cI.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: sI,
          onClick: () => {
            WI(RI)
          },
          children: [(0, cI.jsx)(Ue, {
            item: RI,
            size: "big"
          }), (0, cI.jsx)("span", {
            children: sI
          })]
        })
      })),
      bg = (0, WI.memo)((function(II) {
        let {
          items: RI,
          query: sI,
          onPick: QI
        } = II;
        const {
          t: TI
        } = (0, MI.H)(), [eI, gI] = (0, WI.useState)(new Set), OI = (0, WI.useMemo)((() => function(II) {
          const RI = new Map;
          for (const sI of II) {
            let II = RI.get(sI.category);
            II || (II = [], RI.set(sI.category, II)), II.push(sI)
          }
          return [...sg, "other"].filter((II => RI.has(II))).map((II => ({
            category: II,
            items: RI.get(II)
          })))
        }(RI)), [RI]), lI = (0, WI.useMemo)((() => cg(RI, sI).slice(0, 60)), [RI, sI]);
        return sI.trim() ? 0 === lI.length ? (0, cI.jsx)(Ne, {
          title: TI("smpShop:noItemsFound", {
            query: sI.trim()
          }),
          children: TI("smpShop:tryShorterName")
        }) : (0, cI.jsx)(Eg.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: gg,
          observerUpdateDeps: [sI],
          children: lI.map((II => (0, cI.jsx)(kg, {
            name: II.name,
            label: II.label,
            onPick: QI
          }, II.name)))
        }) : (0, cI.jsx)(cI.Fragment, {
          children: OI.map((II => {
            let {
              category: RI,
              items: sI
            } = II;
            const WI = eI.has(RI) || sI.length <= 48,
              MI = WI ? sI : sI.slice(0, 48);
            return (0, cI.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, cI.jsxs)("h4", {
                children: [TI("other" === RI ? "smpShop:otherItems" : `creativeInventory:${RI}`), !WI && (0, cI.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    gI(new Set([...eI, RI]))
                  },
                  children: TI("smpShop:showAll", {
                    count: sI.length
                  })
                })]
              }), (0, cI.jsx)(Eg.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: gg,
                observerUpdateDeps: [WI],
                children: MI.map((II => (0, cI.jsx)(kg, {
                  name: II.name,
                  label: II.label,
                  onPick: QI
                }, II.name)))
              })]
            }, RI)
          }))
        })
      }));

    function xg(II, RI) {
      const {
        searched: sI,
        shown: QI,
        searchFor: TI,
        loading: eI
      } = function(II, RI) {
        var sI;
        const QI = wg(),
          [TI, eI] = (0, WI.useState)(void 0),
          gI = (0, WI.useRef)(void 0),
          MI = (0, WI.useRef)(0),
          OI = (0, WI.useRef)(void 0),
          lI = null !== (sI = null === II || void 0 === II ? void 0 : II.meta.item) && void 0 !== sI ? sI : null,
          AI = !!II && QI.isPending(II.key);
        (0, WI.useEffect)((() => {
          if (!II || AI || !RI || void 0 === TI || TI === lI) return;
          const sI = TI === gI.current && QI.gaveUpAt(II.key) > MI.current && OI.current !== TI;
          (TI !== gI.current || sI) && QI.act(II.key, null !== TI && void 0 !== TI ? TI : "*", sI) && (sI && (OI.current = TI), gI.current = TI, MI.current = Date.now())
        }), [II, AI, RI, TI, lI, QI]);
        const cI = (0, WI.useCallback)((II => {
            gI.current = void 0, OI.current = void 0, eI(II)
          }), []),
          zI = void 0 !== TI && TI !== lI && (AI || gI.current !== TI);
        return {
          searched: lI,
          shown: zI ? TI : lI,
          searchFor: cI,
          loading: zI || AI || null !== lI && !RI
        }
      }(II, RI), gI = (0, WI.useMemo)((() => function() {
        var II;
        let RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const QI = `${(0,Wg.h)()}\x1f${RI.join("\x1e")}\x1f${sI.join("\x1e")}\x1f${JSON.stringify(WI)}`;
        if ((null === (II = Ag) || void 0 === II ? void 0 : II.key) === QI) return Ag.items;
        const TI = new Set(sI),
          eI = new Set,
          gI = [],
          MI = (II, RI) => {
            var sI;
            if (!II || eI.has(II) || TI.has(II)) return;
            eI.add(II);
            const QI = null !== (sI = WI[II]) && void 0 !== sI ? sI : II;
            gI.push({
              name: II,
              label: QI,
              lowerLabel: QI.toLowerCase(),
              lowerName: II.toLowerCase(),
              category: RI
            })
          };
        for (const lI of (0, Ig.creativeItemIds)()) {
          var OI;
          (0, Ig.itemIsDisabled)(lI, !0, !0, !1) || (0, Ig.showOnlyInCreativeSearch)(lI) || MI((0, Wg.f)(lI), null !== (OI = (0, Ig.creativeCategoryOf)(lI)) && void 0 !== OI ? OI : "other")
        }
        for (const lI of RI) MI(lI, "other");
        return Ag = {
          key: QI,
          items: gI
        }, gI
      }(null === II || void 0 === II ? void 0 : II.meta.extra, null === II || void 0 === II ? void 0 : II.meta.excluded, null === II || void 0 === II ? void 0 : II.meta.names)), [null === II || void 0 === II ? void 0 : II.meta.extra, null === II || void 0 === II ? void 0 : II.meta.excluded, null === II || void 0 === II ? void 0 : II.meta.names]), [MI, OI] = (0, WI.useState)(""), [lI, AI] = (0, WI.useState)(0), [cI, zI] = (0, WI.useState)("recent"), JI = (0, WI.useCallback)((II => {
        OI(""), AI((II => II + 1)), TI(II)
      }), [TI]), qI = "browse" === cI || "" !== MI.trim();
      return {
        searched: sI,
        shown: QI,
        searchFor: TI,
        loading: eI,
        catalogue: gI,
        names: null === II || void 0 === II ? void 0 : II.meta.names,
        query: MI,
        setQuery: OI,
        searchBoxKey: lI,
        pickItem: JI,
        setView: zI,
        browsing: qI
      }
    }

    function Sg(II) {
      let {
        browser: RI,
        children: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)(), QI = wg();
      return (0, cI.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, cI.jsx)("div", {
          className: "SmpSearch",
          children: (0, cI.jsx)(vI.d, {
            className: "SmpSearchInput",
            placeholderText: WI("smpShop:searchPlaceholder"),
            defaultValue: RI.query,
            onValueChange: II => {
              RI.setQuery(II), RI.searched && II.trim() && RI.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const II = cg(RI.catalogue, RI.query)[0];
              II ? RI.pickItem(II.name) : RI.query.trim() && QI.notify(WI("smpShop:noItemsFound", {
                query: RI.query.trim()
              }))
            }
          }, RI.searchBoxKey)
        }), sI]
      })
    }

    function Hg(II) {
      let {
        browser: RI,
        recentLabel: sI,
        children: WI
      } = II;
      const {
        t: QI
      } = (0, MI.H)();
      return (0, cI.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, cI.jsx)(oe, {
          options: [{
            value: "recent",
            label: sI
          }, {
            value: "browse",
            label: QI("smpShop:browseItems")
          }],
          value: RI.browsing ? "browse" : "recent",
          onChange: RI.setView,
          ariaLabel: QI("smpShop:show")
        }), !RI.browsing && WI]
      })
    }

    function pg(II) {
      let {
        item: RI,
        names: sI,
        summary: WI,
        onBack: QI,
        children: TI
      } = II;
      const {
        t: eI
      } = (0, MI.H)();
      return (0, cI.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, cI.jsx)(lI.c, {
          className: "SmpBackButton",
          onClick: QI,
          children: eI("general:back")
        }), (0, cI.jsx)(Ue, {
          item: RI,
          size: "big"
        }), (0, cI.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, cI.jsx)("b", {
            children: zg(sI, RI)
          }), WI && (0, cI.jsx)("small", {
            children: WI
          })]
        }), TI]
      })
    }

    function vg(II) {
      let {
        browser: RI,
        className: sI,
        action: WI,
        above: QI,
        list: TI,
        summary: gI,
        recentLabel: MI,
        listControls: OI,
        onBack: lI
      } = II;
      return (0, cI.jsxs)("div", {
        className: eI()("SmpScreen", sI),
        children: [(0, cI.jsx)(Sg, {
          browser: RI,
          children: WI
        }), RI.shown && (0, cI.jsx)(pg, {
          item: RI.shown,
          names: RI.names,
          summary: !RI.loading && gI,
          onBack: () => {
            null === lI || void 0 === lI || lI(), RI.searchFor(null)
          },
          children: OI
        }), QI, RI.shown ? TI : (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)(Hg, {
            browser: RI,
            recentLabel: MI,
            children: OI
          }), RI.browsing ? (0, cI.jsx)(bg, {
            items: RI.catalogue,
            query: RI.query,
            onPick: RI.pickItem
          }) : TI]
        })]
      })
    }

    function Kg(II, RI) {
      const sI = II.map((II => {
        let {
          meta: RI
        } = II;
        return RI.pricePerItem
      }));
      return "min" === RI ? Math.min(...sI) : Math.max(...sI)
    }
    var rg = sI(8346);
    const dg = (0, WI.memo)((function(II) {
      var RI;
      const {
        t: sI
      } = (0, MI.H)(), WI = null === II.seller, QI = II.quantity * II.pricePerItem;
      return (0, cI.jsxs)("div", {
        className: II.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, cI.jsx)(Ue, {
          item: II.item,
          amount: II.quantity,
          size: II.grid ? "big" : "normal",
          tier: II.tier
        }), (0, cI.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cI.jsx)("b", {
            children: (0, cI.jsx)(Le.c, {
              text: null !== (RI = II.title) && void 0 !== RI ? RI : `${II.quantity}x ${II.item}`
            })
          }), (0, cI.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, cI.jsx)("span", {
              children: WI ? sI("smpShop:you") : (0, cI.jsx)(Le.c, {
                text: [{
                  entityName: II.seller
                }]
              })
            }), (0, cI.jsx)("span", {
              children: sI("smpShop:timeLeft", {
                time: Og(II.expiresAt)
              })
            })]
          })]
        }), (0, cI.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, cI.jsx)(Ge, {
            amount: II.pricePerItem
          }), (0, cI.jsx)("small", {
            children: sI("smpShop:each")
          })]
        }), (0, cI.jsx)(lI.g, {
          className: "SmpBuyButton",
          disabled: WI || !II.canAfford && !II.busy,
          loading: II.busy,
          onClick: () => {
            II.onBuy(II.itemKey)
          },
          children: WI ? sI("smpShop:yours") : (0, cI.jsx)(Ge, {
            amount: QI
          })
        })]
      })
    }));

    function jg(II) {
      let {
        view: RI,
        onChange: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return (0, cI.jsx)(dT.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: WI("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, cI.jsx)(gI.b, {
            name: "list"
          }),
          ariaLabel: WI("smpShop:listView")
        }, {
          value: "grid",
          label: (0, cI.jsx)(gI.b, {
            name: "grid-2"
          }),
          ariaLabel: WI("smpShop:gridView")
        }],
        value: RI,
        onChange: sI
      })
    }

    function ng(II) {
      let {
        entries: RI,
        view: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)(), QI = wg(), TI = "grid" === sI;
      return (0, cI.jsxs)(cI.Fragment, {
        children: [!TI && (0, cI.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, cI.jsx)("span", {}), (0, cI.jsx)("span", {
            children: WI("smpShop:columnItem")
          }), (0, cI.jsx)("span", {
            children: WI("smpShop:columnPriceEach")
          }), (0, cI.jsx)("span", {
            children: WI("smpShop:columnTotal")
          })]
        }), (0, cI.jsx)(Eg.b, {
          lazyLoadedClassName: TI ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: gg,
          observerUpdateDeps: [RI.length],
          children: RI.map((II => {
            var RI, sI;
            let {
              key: WI,
              item: eI,
              meta: gI
            } = II;
            const MI = gI.quantity * gI.pricePerItem;
            return (0, cI.jsx)(dg, {
              itemKey: WI,
              item: gI.item,
              title: eI.customTitle,
              quantity: gI.quantity,
              pricePerItem: gI.pricePerItem,
              seller: gI.seller,
              expiresAt: gI.expiresAt,
              tier: null !== (RI = null === (sI = eI.enchant) || void 0 === sI ? void 0 : sI.tier) && void 0 !== RI ? RI : null,
              busy: QI.isPending(WI) || null !== gI.seller && !1 === eI.canBuy,
              canAfford: QI.canAfford(eI, MI),
              grid: TI,
              onBuy: QI.act
            }, WI)
          }))
        }, sI)]
      })
    }
    const Zg = [1, 10, 100],
      Lg = [1, 10, 100, 999];

    function Cg(II) {
      var RI, sI, QI, TI, OI, AI, zI, JI, qI, XI;
      const {
        t: wI
      } = (0, MI.H)(), EI = wg(), {
        creator: kI,
        mode: bI
      } = II, [xI, SI] = (0, WI.useState)(null !== (RI = null === kI || void 0 === kI ? void 0 : kI.meta.item) && void 0 !== RI ? RI : null), [HI, pI] = (0, WI.useState)(1), [KI, rI] = (0, WI.useState)(0), [dI, jI] = (0, WI.useState)(""), [nI, ZI] = (0, WI.useState)(0), LI = (0, WI.useRef)(xI), CI = (0, WI.useRef)(!1), [FI, iI] = (0, WI.useState)(!1), mI = null !== (sI = null === kI || void 0 === kI ? void 0 : kI.meta.item) && void 0 !== sI ? sI : null, VI = null !== (QI = null === kI || void 0 === kI ? void 0 : kI.meta.owned) && void 0 !== QI ? QI : 0;
      (0, WI.useEffect)((() => {
        II.searching || null === mI || mI === LI.current || (LI.current = mI, CI.current = !1, SI(mI), rI(0), pI("list" === bI ? Math.max(1, VI) : 1))
      }), [mI, II.searching]);
      const DI = !!kI && !!xI && kI.meta.item === xI,
        BI = DI ? kI.meta.owned : null !== (TI = null === (OI = II.inventory) || void 0 === OI || null === (AI = OI.find((II => II.item === xI))) || void 0 === AI ? void 0 : AI.quantity) && void 0 !== TI ? TI : 0,
        tI = "list" === bI ? Math.max(1, BI) : 45954,
        fI = null !== (zI = II.prices[0]) && void 0 !== zI ? zI : null,
        YI = II.prices.length ? Math.round(II.prices.reduce(((II, RI) => II + RI), 0) / II.prices.length) : null,
        UI = null === (JI = II.inventory) || void 0 === JI || null === (qI = JI.find((II => II.item === xI))) || void 0 === qI ? void 0 : qI.sellPrice;
      (0, WI.useEffect)((() => {
        var II;
        DI && (pI((II => "list" === bI ? Math.min(Math.max(1, II), Math.max(1, BI)) : II)), CI.current || rI(null !== (II = null !== fI && void 0 !== fI ? fI : YI) && void 0 !== II ? II : Math.max(1, null !== UI && void 0 !== UI ? UI : 1)))
      }), [DI, BI, xI, fI, YI]);
      const GI = II => {
          CI.current = !0, rI(II)
        },
        uI = RI => {
          var sI, WI, QI;
          LI.current = RI, CI.current = !1, iI(!1), jI(""), ZI((II => II + 1)), SI(RI), rI(0), pI("list" === bI && null !== (sI = null === (WI = II.inventory) || void 0 === WI || null === (QI = WI.find((II => II.item === RI))) || void 0 === QI ? void 0 : QI.quantity) && void 0 !== sI ? sI : 1), (null === kI || void 0 === kI ? void 0 : kI.meta.item) !== RI && II.onPickItem(RI)
        },
        NI = HI * KI,
        aI = "list" === bI && null !== kI && void 0 !== kI && kI.meta.fee ? function(II, RI) {
          const sI = Math.max(0, RI - II.taxFreeAllowance);
          return Math.ceil(Math.round(sI * II.rate * 1e6) / 1e6)
        }(kI.meta.fee, NI) : 0,
        oI = !!kI && EI.isPending(kI.key),
        PI = DI && !II.searching && HI >= 1 && KI >= 1 && ("order" === bI || BI >= HI) && !oI,
        yI = !!xI && !DI && !II.searching && HI >= 1 && KI >= 1,
        hI = () => {
          PI ? EI.act(kI.key, `${HI}|${KI}`) : yI && (II.onPickItem(xI), iI(!0))
        };
      (0, WI.useEffect)((() => {
        FI && DI && !II.searching && (iI(!1), hI())
      }), [FI, DI, II.searching]);
      const IR = !!xI && !DI && (II.searching || FI),
        RR = xI ? zg(II.names, xI) : "",
        sR = (0, WI.useMemo)((() => cg(II.catalogue, dI).slice(0, 8)), [II.catalogue, dI]),
        WR = ("list" === bI ? Zg.filter((II => II < BI)) : Lg).map((II => ({
          value: II,
          label: String(II)
        })));
      "list" === bI && BI > 0 && WR.push({
        value: BI,
        label: wI("smpShop:all", {
          count: BI
        })
      });
      const QR = [];
      return null !== fI && (fI > 1 && QR.push({
        value: fI - 1,
        label: wI("smpShop:undercut", {
          price: fe(fI - 1)
        })
      }), QR.push({
        value: fI,
        label: wI("smpShop:lowest", {
          price: fe(fI)
        })
      })), null !== YI && YI !== fI && QR.push({
        value: YI,
        label: wI("smpShop:average", {
          price: fe(YI)
        })
      }), (0, cI.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, cI.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, cI.jsx)("b", {
            children: wI("list" === bI ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, cI.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": wI("smpShop:close"),
            onClick: II.onClose,
            children: (0, cI.jsx)(gI.b, {
              name: "xmark"
            })
          })]
        }), "list" === bI && (0, cI.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (XI = II.inventory) && void 0 !== XI && XI.length ? II.inventory.map((II => {
            let {
              item: RI,
              quantity: sI
            } = II;
            return (0, cI.jsx)("button", {
              type: "button",
              title: RI,
              className: eI()("SmpPickerSlot", {
                SmpPickerSlotOn: RI === xI
              }),
              onClick: () => {
                uI(RI)
              },
              children: (0, cI.jsx)(Ue, {
                item: RI,
                amount: sI
              })
            }, RI)
          })) : (0, cI.jsx)("span", {
            className: "SmpMuted",
            children: wI("smpShop:nothingToList")
          })
        }), ("list" === bI || !xI) && (0, cI.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, cI.jsx)(vI.d, {
            className: "SmpSearchInput",
            placeholderText: wI("list" === bI ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: dI,
            onValueChange: jI,
            blurOnEnter: !0,
            onEnter: () => {
              sR[0] && uI(sR[0].name)
            }
          }, nI), sR.length > 0 && (0, cI.jsx)("div", {
            className: "SmpPicker",
            children: sR.map((II => {
              let {
                name: RI
              } = II;
              return (0, cI.jsx)("button", {
                type: "button",
                title: RI,
                className: eI()("SmpPickerSlot", {
                  SmpPickerSlotOn: RI === xI
                }),
                onClick: () => {
                  uI(RI)
                },
                children: (0, cI.jsx)(Ue, {
                  item: RI
                })
              }, RI)
            }))
          })]
        }), xI && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsxs)("div", {
            className: "SmpPickedName",
            children: [RR, IR && (0, cI.jsx)(Pe, {})]
          }), (0, cI.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, cI.jsxs)("div", {
              className: "SmpField",
              children: [(0, cI.jsxs)("span", {
                children: [wI("smpShop:quantity"), "list" === bI && DI && (0, cI.jsx)("small", {
                  children: wI("smpShop:youHave", {
                    count: BI
                  })
                })]
              }), (0, cI.jsx)(ye, {
                value: HI,
                onChange: pI,
                max: tI,
                label: wI("smpShop:quantity")
              }), (0, cI.jsx)(oe, {
                options: WR,
                value: HI,
                onChange: pI,
                ariaLabel: wI("smpShop:quantity")
              })]
            }), (0, cI.jsxs)("div", {
              className: "SmpField",
              children: [(0, cI.jsx)("span", {
                children: wI("smpShop:pricePerItem")
              }), (0, cI.jsx)(ye, {
                value: Math.max(1, KI),
                onChange: GI,
                max: 9999999,
                step: he,
                label: wI("smpShop:pricePerItem")
              }), (0, cI.jsx)(oe, {
                options: QR,
                value: KI,
                onChange: GI,
                ariaLabel: wI("smpShop:pricePerItem")
              })]
            })]
          }), "list" === bI && (0, cI.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, cI.jsxs)("span", {
              children: [wI("smpShop:youGet"), " ", (0, cI.jsx)(Ge, {
                amount: Math.max(0, NI - aI),
                exact: !0
              })]
            }), (0, cI.jsx)("small", {
              children: aI > 0 ? wI("smpShop:listingFee", {
                fee: aI.toLocaleString("en-US")
              }) : wI("smpShop:listingRules")
            })]
          }), (0, cI.jsx)(lI.w, {
            className: "SmpSubmit",
            disabled: !PI && !yI && !oI,
            loading: oI || IR || DI && II.searching,
            onClick: hI,
            children: "list" === bI ? wI("smpShop:listButton", {
              count: HI,
              item: RR
            }) : (0, cI.jsxs)(cI.Fragment, {
              children: [wI("smpShop:orderButton", {
                count: HI,
                item: RR
              }), " ", KI >= 1 && (0, cI.jsx)(Ge, {
                amount: NI
              })]
            })
          })]
        })]
      })
    }

    function Fg() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), sI = wg(), QI = null === (II = sI.shopInfo[sI.categoryKey]) || void 0 === II ? void 0 : II.items, TI = eg(QI, "search"), eI = eg(QI, "creator"), gI = Tg(QI, "enchantedCreator"), OI = Tg(QI, "listing"), AI = eg(QI, "empty"), zI = xg(TI, OI.length > 0 || null !== AI), {
        searched: JI,
        shown: qI,
        loading: XI
      } = zI, [wI, EI] = (0, WI.useState)(!1), [kI, bI] = function() {
        const [II, RI] = (0, rg.d)("smpMarketView", "list");
        return ["grid" === II ? "grid" : "list", RI]
      }(), xI = "grid" === kI, SI = (0, WI.useMemo)((() => OI.filter((II => {
        let {
          meta: RI
        } = II;
        return null !== RI.seller && RI.item === JI
      })).map((II => {
        let {
          meta: RI
        } = II;
        return RI.pricePerItem
      })).sort(((II, RI) => II - RI))), [OI, JI]), HI = (0, WI.useMemo)((() => {
        const II = new Set(zI.catalogue.map((II => {
          let {
            name: RI
          } = II;
          return RI
        })));
        return function(II) {
          for (const RI in II)
            if ("sell" === II[RI].smp) return Tg(II[RI].items, "sell").filter((II => {
              let {
                item: RI
              } = II;
              return !RI.enchant
            })).map((II => {
              let {
                meta: RI
              } = II;
              return {
                item: RI.item,
                quantity: RI.quantity,
                sellPrice: RI.pricePerItem
              }
            }));
          return []
        }(sI.shopInfo).filter((RI => {
          let {
            item: sI
          } = RI;
          return II.has(sI)
        }))
      }), [sI.shopInfo, zI.catalogue]);
      return (0, cI.jsx)(vg, {
        browser: zI,
        className: "SmpMarketTab",
        recentLabel: RI("smpShop:recentlyListed"),
        action: (0, cI.jsx)(lI.w, {
          className: "SmpSellButton",
          onClick: () => {
            EI((II => !II))
          },
          children: RI("smpShop:sell")
        }),
        above: wI && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)(Cg, {
            mode: "list",
            creator: eI,
            inventory: HI,
            catalogue: zI.catalogue,
            names: zI.names,
            searching: XI,
            prices: SI,
            onPickItem: zI.searchFor,
            onClose: () => {
              EI(!1)
            }
          }), gI.length > 0 && (0, cI.jsx)(ig, {
            entries: gI
          })]
        }),
        listControls: (0, cI.jsx)(jg, {
          view: kI,
          onChange: bI
        }),
        summary: qI && (OI.length > 0 ? RI(1 === OI.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: OI.length,
          price: fe(Kg(OI, "min"))
        }) : RI("smpShop:noOneSelling", {
          item: zg(zI.names, qI)
        })),
        list: XI ? (0, cI.jsx)(ue, {
          grid: xI
        }) : OI.length > 0 ? (0, cI.jsx)(ng, {
          entries: OI,
          view: kI
        }) : AI ? (0, cI.jsx)(ae, {
          entry: AI
        }) : (0, cI.jsx)(ue, {
          count: 3,
          grid: xI
        })
      })
    }

    function ig(II) {
      let {
        entries: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), QI = wg(), [TI, eI] = (0, WI.useState)({});
      return (0, cI.jsx)("div", {
        className: "SmpList",
        children: RI.map((II => {
          var RI, WI, gI;
          let {
            key: MI,
            item: OI,
            meta: AI
          } = II;
          const zI = null !== (RI = TI[MI]) && void 0 !== RI ? RI : 1;
          return (0, cI.jsxs)("div", {
            className: "SmpRow",
            children: [(0, cI.jsx)(Ue, {
              item: AI.item,
              amount: AI.quantity,
              tier: null !== (WI = null === (gI = OI.enchant) || void 0 === gI ? void 0 : gI.tier) && void 0 !== WI ? WI : null
            }), (0, cI.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, cI.jsx)("b", {
                children: (0, cI.jsx)(Le.c, {
                  text: OI.customTitle
                })
              }), (0, cI.jsx)("small", {
                children: sI("smpShop:enchantedListing")
              })]
            }), (0, cI.jsx)(ye, {
              value: zI,
              onChange: II => {
                eI({
                  ...TI,
                  [MI]: II
                })
              },
              max: 9999999,
              step: he,
              label: sI("smpShop:pricePerItem")
            }), (0, cI.jsxs)(lI.w, {
              loading: QI.isPending(MI),
              onClick: () => {
                QI.act(MI, String(zI))
              },
              children: [sI("smpShop:list"), " ", (0, cI.jsx)(Ge, {
                amount: zI
              })]
            })]
          }, MI)
        }))
      })
    }
    const mg = (0, WI.memo)((function(II) {
      let {
        itemKey: RI,
        item: sI,
        quantity: WI,
        pricePerItem: QI,
        tier: TI,
        selected: gI,
        onSelect: MI
      } = II;
      return (0, cI.jsxs)("button", {
        type: "button",
        className: eI()("SmpInventorySlot", {
          SmpInventorySlotOn: gI
        }),
        title: sI,
        onClick: () => {
          MI(RI)
        },
        children: [(0, cI.jsx)(Ue, {
          item: sI,
          amount: WI,
          tier: TI
        }), (0, cI.jsx)(Ge, {
          amount: QI
        })]
      })
    }));

    function Vg() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), sI = wg(), QI = null === (II = sI.shopInfo[sI.categoryKey]) || void 0 === II ? void 0 : II.items, TI = Tg(QI, "sell"), gI = eg(QI, "empty"), [OI, lI] = (0, WI.useState)(null), [AI, zI] = (0, WI.useState)({}), JI = TI.find((II => {
        let {
          key: RI
        } = II;
        return RI === OI
      }));
      return 0 === TI.length ? (0, cI.jsx)("div", {
        className: "SmpScreen",
        children: (0, cI.jsx)(Ne, {
          title: gI ? (0, cI.jsx)(Le.c, {
            text: gI.item.customTitle
          }) : RI("smpShop:nothingToSell"),
          children: gI && (0, cI.jsx)(Le.c, {
            text: gI.item.description
          })
        })
      }) : (0, cI.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, cI.jsx)("div", {
          className: "SmpInventoryGrid",
          children: TI.map((II => {
            var RI, sI;
            let {
              key: WI,
              item: QI,
              meta: TI
            } = II;
            return (0, cI.jsx)(mg, {
              itemKey: WI,
              item: TI.item,
              quantity: TI.quantity,
              pricePerItem: TI.pricePerItem,
              tier: null !== (RI = null === (sI = QI.enchant) || void 0 === sI ? void 0 : sI.tier) && void 0 !== RI ? RI : null,
              selected: WI === OI,
              onSelect: lI
            }, WI)
          }))
        }), (0, cI.jsx)("div", {
          className: eI()("SmpSellBar", {
            SmpSellBarIdle: !JI
          }),
          children: JI ? (0, cI.jsx)(Dg, {
            entry: JI,
            choice: Jg(JI.item, AI[JI.key]),
            onChoose: II => {
              zI({
                ...AI,
                [JI.key]: II
              })
            }
          }) : (0, cI.jsx)("span", {
            className: "SmpMuted",
            children: RI("smpShop:tapToSell")
          })
        })]
      })
    }

    function Dg(II) {
      var RI, sI, WI, QI;
      let {
        entry: TI,
        choice: eI,
        onChoose: gI
      } = II;
      const {
        t: OI
      } = (0, MI.H)(), AI = wg(), {
        key: zI,
        item: JI,
        meta: qI
      } = TI, XI = lg("dropdown" === (null === (RI = JI.userInput) || void 0 === RI ? void 0 : RI.type) ? JI.userInput.dropdownOptions : []), wI = null === eI ? 0 : -(0, ve.d)(JI, eI);
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(Ue, {
          item: qI.item,
          amount: qI.quantity,
          tier: null !== (sI = null === (WI = JI.enchant) || void 0 === WI ? void 0 : WI.tier) && void 0 !== sI ? sI : null
        }), (0, cI.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cI.jsx)("b", {
            children: (0, cI.jsx)(Le.c, {
              text: null !== (QI = JI.customTitle) && void 0 !== QI ? QI : qI.item
            })
          }), (0, cI.jsx)("small", {
            children: OI("smpShop:sellEach", {
              count: qI.quantity
            })
          })]
        }), (0, cI.jsx)(oe, {
          options: XI.map((II => {
            let {
              label: RI,
              quantity: sI,
              isAll: WI
            } = II;
            return {
              value: RI,
              label: WI ? OI("smpShop:all", {
                count: sI
              }) : String(sI)
            }
          })),
          value: eI,
          onChange: gI,
          ariaLabel: OI("smpShop:quantity")
        }), (0, cI.jsxs)(lI.w, {
          loading: AI.isPending(zI),
          disabled: null === eI,
          onClick: () => {
            AI.act(zI, eI)
          },
          children: [OI("smpShop:sellButton"), " ", (0, cI.jsx)(Ge, {
            amount: wI
          })]
        })]
      })
    }
    var Bg = sI(3550),
      tg = sI(2596),
      fg = sI(2526),
      Yg = sI(3462);

    function Ug(II) {
      let {
        count: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), WI = (0, EI.b)().userContext.getPlayerRanks().includes(uI.d.rank), QI = (0, fg.g)(), TI = WI ? Bg.i : Bg.e;
      return (0, cI.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [sI(RI > TI ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: RI,
          limit: TI
        }), !WI && QI && (0, cI.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, Yg.o)("smpListings", "hyperLimit")
          },
          children: [(0, cI.jsx)(tg.e, {}), " ", sI("smpShop:hyperRankUpTo", {
            count: Bg.i
          })]
        })]
      })
    }

    function Gg() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), sI = wg(), WI = null === (II = sI.shopInfo[sI.categoryKey]) || void 0 === II ? void 0 : II.items, QI = Tg(WI, "collect"), TI = Tg(WI, "myListing"), eI = (II, RI) => sI.isPending(II) || !1 === RI.canBuy;
      return (0, cI.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, cI.jsx)("h3", {
          className: "SmpSectionTitle",
          children: RI("smpShop:readyToCollect")
        }), QI.length > 0 ? (0, cI.jsx)("div", {
          className: "SmpList",
          children: QI.map((II => {
            var WI, QI;
            let {
              key: TI,
              item: gI,
              meta: MI
            } = II;
            return (0, cI.jsxs)("div", {
              className: "SmpRow",
              children: [(0, cI.jsx)(Ue, {
                item: "sold" === MI.type ? "Gold Coin" : MI.item,
                amount: "sold" === MI.type ? 0 : MI.quantity,
                tier: null !== (WI = null === (QI = gI.enchant) || void 0 === QI ? void 0 : QI.tier) && void 0 !== WI ? WI : null
              }), (0, cI.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cI.jsx)("b", {
                  children: (0, cI.jsx)(Le.c, {
                    text: gI.customTitle
                  })
                }), (0, cI.jsx)("small", {
                  children: (0, cI.jsx)(Le.c, {
                    text: gI.description
                  })
                })]
              }), (0, cI.jsx)(lI.s, {
                loading: eI(TI, gI),
                onClick: () => {
                  sI.act(TI)
                },
                children: RI("smpShop:collect")
              })]
            }, TI)
          }))
        }) : (0, cI.jsx)(Ne, {
          title: RI("smpShop:nothingToCollect"),
          children: RI("smpShop:nothingToCollectHint")
        }), (0, cI.jsx)(Ug, {
          count: TI.length
        }), TI.length > 0 ? (0, cI.jsx)("div", {
          className: "SmpList",
          children: TI.map((II => {
            var WI, QI;
            let {
              key: TI,
              item: gI,
              meta: MI
            } = II;
            return (0, cI.jsxs)("div", {
              className: "SmpRow",
              children: [(0, cI.jsx)(Ue, {
                item: MI.item,
                amount: MI.quantity,
                tier: null !== (WI = null === (QI = gI.enchant) || void 0 === QI ? void 0 : QI.tier) && void 0 !== WI ? WI : null
              }), (0, cI.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cI.jsx)("b", {
                  children: (0, cI.jsx)(Le.c, {
                    text: gI.customTitle
                  })
                }), (0, cI.jsx)("small", {
                  children: RI("smpShop:timeLeft", {
                    time: Og(MI.expiresAt)
                  })
                })]
              }), (0, cI.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, cI.jsx)(Ge, {
                  amount: MI.pricePerItem
                }), (0, cI.jsx)("small", {
                  children: RI("smpShop:each")
                })]
              }), (0, cI.jsx)(lI.R, {
                loading: eI(TI, gI),
                onClick: () => {
                  sI.act(TI)
                },
                children: RI("smpShop:cancel")
              })]
            }, TI)
          }))
        }) : (0, cI.jsx)(Ne, {
          title: RI("smpShop:noActiveListings"),
          children: RI("smpShop:noActiveListingsHint")
        })]
      })
    }

    function ug(II) {
      let {
        done: RI,
        of: sI
      } = II;
      return (0, cI.jsx)("span", {
        className: "SmpProgress",
        children: (0, cI.jsx)("i", {
          style: {
            width: `${Math.min(100,RI/Math.max(1,sI)*100)}%`
          }
        })
      })
    }

    function Ng(II) {
      var RI, sI, WI;
      let {
        entry: QI,
        choice: TI,
        onChoose: eI
      } = II;
      const {
        t: gI
      } = (0, MI.H)(), OI = wg(), {
        key: AI,
        item: zI,
        meta: JI
      } = QI, qI = "dropdown" === (null === (RI = zI.userInput) || void 0 === RI ? void 0 : RI.type) ? zI.userInput.dropdownOptions : [], XI = !0 === JI.processing, wI = null !== JI.creator && (JI.owned > 0 || XI), EI = wI && JI.owned > 0 ? lg(qI) : [], kI = null === TI ? 0 : null !== (sI = null === (WI = EI.find((II => II.label === TI))) || void 0 === WI ? void 0 : WI.quantity) && void 0 !== sI ? sI : 0;
      return (0, cI.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, cI.jsx)(Ue, {
          item: JI.item
        }), (0, cI.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, cI.jsx)("b", {
            children: (0, cI.jsx)(Le.c, {
              text: zI.customTitle
            })
          }), (0, cI.jsxs)("small", {
            children: [(0, cI.jsx)(Ge, {
              amount: JI.pricePerItem
            }), " ", gI("smpShop:each"), " \xb7", " ", null === JI.creator ? gI("smpShop:you") : (0, cI.jsx)(Le.c, {
              text: [{
                entityName: JI.creator
              }]
            })]
          }), (0, cI.jsx)(ug, {
            done: JI.delivered,
            of: JI.wanted
          })]
        }), wI ? (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)(oe, {
            options: EI.map((II => {
              let {
                label: RI,
                quantity: sI,
                isAll: WI
              } = II;
              return {
                value: RI,
                label: WI ? gI("smpShop:max", {
                  count: sI
                }) : String(sI)
              }
            })),
            value: TI,
            onChange: eI,
            ariaLabel: gI("smpShop:quantity")
          }), (0, cI.jsxs)(lI.w, {
            loading: OI.isPending(AI) || XI,
            disabled: null === TI,
            onClick: () => {
              OI.act(AI, TI)
            },
            children: [gI("smpShop:deliver"), " ", (0, cI.jsx)(Ge, {
              amount: kI * JI.pricePerItem
            })]
          })]
        }) : (0, cI.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === JI.creator ? gI("smpShop:yourOrder") : gI("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function ag() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), sI = wg(), QI = null === (II = sI.shopInfo[sI.categoryKey]) || void 0 === II ? void 0 : II.items, TI = eg(QI, "search"), eI = eg(QI, "creator"), gI = Tg(QI, "order"), OI = eg(QI, "empty"), AI = xg(TI, gI.length > 0 || null !== OI), [zI, JI] = (0, WI.useState)(!1), [qI, XI] = (0, WI.useState)({});
      return (0, cI.jsx)(vg, {
        browser: AI,
        recentLabel: RI("smpShop:recentOrders"),
        action: (0, cI.jsx)(lI.w, {
          onClick: () => {
            JI((II => !II))
          },
          children: RI("smpShop:createOrder")
        }),
        above: zI && (0, cI.jsx)(Cg, {
          mode: "order",
          creator: eI,
          catalogue: AI.catalogue,
          names: AI.names,
          searching: AI.loading,
          prices: [],
          onPickItem: AI.searchFor,
          onClose: () => {
            JI(!1)
          }
        }),
        onBack: () => {
          JI(!1)
        },
        summary: gI.length > 0 && RI(1 === gI.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: gI.length,
          price: fe(Kg(gI, "max"))
        }),
        list: AI.loading ? (0, cI.jsx)(ue, {}) : gI.length > 0 ? (0, cI.jsx)(Eg.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: gg,
          observerUpdateDeps: [gI.length],
          children: gI.map((II => (0, cI.jsx)(Ng, {
            entry: II,
            choice: Jg(II.item, qI[II.key]),
            onChoose: RI => {
              XI({
                ...qI,
                [II.key]: RI
              })
            }
          }, II.key)))
        }) : OI ? (0, cI.jsx)(ae, {
          entry: OI
        }) : (0, cI.jsx)(ue, {
          count: 3
        })
      })
    }

    function og() {
      var II;
      const {
        t: RI
      } = (0, MI.H)(), sI = wg(), WI = Tg(null === (II = sI.shopInfo[sI.categoryKey]) || void 0 === II ? void 0 : II.items, "myOrder");
      return 0 === WI.length ? (0, cI.jsx)("div", {
        className: "SmpScreen",
        children: (0, cI.jsx)(Ne, {
          title: RI("smpShop:noOrders"),
          children: RI("smpShop:noOrdersHint")
        })
      }) : (0, cI.jsx)("div", {
        className: "SmpScreen",
        children: (0, cI.jsx)("div", {
          className: "SmpList",
          children: WI.map((II => {
            let {
              key: WI,
              item: QI,
              meta: TI
            } = II;
            const eI = sI.isPending(WI) || !1 === QI.canBuy;
            return (0, cI.jsxs)("div", {
              className: "SmpRow",
              children: [(0, cI.jsx)(Ue, {
                item: TI.item,
                amount: TI.collectable
              }), (0, cI.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, cI.jsx)("b", {
                  children: (0, cI.jsx)(Le.c, {
                    text: QI.customTitle
                  })
                }), (0, cI.jsxs)("small", {
                  children: [(0, cI.jsx)(Ge, {
                    amount: TI.pricePerItem
                  }), " ", RI("smpShop:each"), TI.collectable > 0 && ` \xb7 ${RI("smpShop:readyCount",{count:TI.collectable})}`]
                }), (0, cI.jsx)(ug, {
                  done: TI.delivered,
                  of: TI.wanted
                })]
              }), TI.collectable > 0 ? (0, cI.jsx)(lI.s, {
                loading: eI,
                onClick: () => {
                  sI.act(WI)
                },
                children: RI("smpShop:collectCount", {
                  count: TI.collectable
                })
              }) : (0, cI.jsx)(lI.R, {
                loading: eI,
                onClick: () => {
                  sI.act(WI)
                },
                children: RI("smpShop:cancel")
              })]
            }, WI)
          }))
        })
      })
    }
    const Pg = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      yg = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function hg(II, RI) {
      let sI = !1;
      const WI = {};
      for (const QI in II) RI(QI, II[QI]) ? WI[QI] = II[QI] : sI = !0;
      return sI ? WI : II
    }

    function IM(II) {
      var RI, sI, QI, TI;
      const {
        show: OI,
        shopInfo: lI,
        selectedCategoryKey: AI
      } = II, {
        t: zI
      } = (0, MI.H)(), JI = null !== AI && void 0 !== AI ? AI : "", qI = Qg(lI, JI), XI = null === (RI = lI[JI]) || void 0 === RI ? void 0 : RI.items, wI = null !== qI, [EI, kI] = (0, WI.useState)({}), [bI, xI] = (0, WI.useState)([]), [SI, HI] = (0, WI.useState)(!1), [pI, vI] = (0, WI.useState)(null), [, KI] = (0, WI.useState)(0), rI = (0, WI.useRef)(0), dI = (0, WI.useRef)({}), jI = (0, WI.useRef)({
        items: XI,
        pending: EI,
        shopInfo: lI,
        active: wI,
        show: OI,
        canAfford: II.canAfford,
        buy: II.buy
      });
      jI.current = {
        items: XI,
        pending: EI,
        shopInfo: lI,
        active: wI,
        show: OI,
        canAfford: II.canAfford,
        buy: II.buy
      };
      const nI = (0, WI.useCallback)((II => {
        rI.current++;
        const RI = rI.current;
        xI((sI => [{
          id: RI,
          text: II
        }, ...sI].slice(0, 8))), vI(RI)
      }), []);
      (0, WI.useEffect)((() => {
        if (null === pI) return;
        const II = setTimeout((() => {
          vI(null)
        }), Be.c);
        return () => {
          clearTimeout(II)
        }
      }), [pI]), (0, WI.useEffect)((() => {
        const RI = II.message;
        if (!RI) return;
        const {
          shopInfo: sI,
          active: WI,
          items: QI
        } = jI.current, TI = null !== RI.categoryKey ? null !== Qg(sI, RI.categoryKey) : WI;
        (TI || WI) && nI(RI.text), TI && kI((II => hg(II, (II => {
          var RI, sI;
          return !Pg.has(null === QI || void 0 === QI || null === (RI = QI[II]) || void 0 === RI || null === (sI = RI.smp) || void 0 === sI ? void 0 : sI.kind)
        }))))
      }), [II.message, nI]), (0, WI.useEffect)((() => {
        kI((II => hg(II, ((II, RI) => qg(null === XI || void 0 === XI ? void 0 : XI[II]) === RI.snapshot))))
      }), [lI, XI]);
      const ZI = Object.keys(EI).length > 0;
      (0, WI.useEffect)((() => {
        if (!ZI) return;
        const II = setInterval((() => {
          const {
            pending: II,
            items: RI,
            show: sI
          } = jI.current;
          if (!sI) return;
          KI((II => II + 1));
          const WI = Date.now(),
            QI = Object.keys(II).filter((sI => WI - II[sI].at >= 12e3 && qg(null === RI || void 0 === RI ? void 0 : RI[sI]) === II[sI].snapshot));
          if (0 === QI.length) return;
          const TI = QI.some((sI => {
            var WI, QI;
            return "search" !== (null === RI || void 0 === RI || null === (WI = RI[sI]) || void 0 === WI || null === (QI = WI.smp) || void 0 === QI ? void 0 : QI.kind) || II[sI].resend
          }));
          for (const eI of QI) dI.current[eI] = WI;
          kI((II => hg(II, (II => !QI.includes(II))))), TI && nI(zI("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(II)
        }
      }), [ZI]), (0, WI.useEffect)((() => {
        kI({})
      }), [JI]), (0, WI.useEffect)((() => {
        OI || HI(!1)
      }), [OI]);
      const LI = (0, WI.useCallback)((function(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: WI,
            pending: QI,
            canAfford: TI,
            buy: eI
          } = jI.current, gI = null === WI || void 0 === WI ? void 0 : WI[II];
          if (!gI || II in QI || !1 === gI.canBuy) return !1;
          if (!TI(gI, (0, ve.d)(gI, RI))) return !1;
          eI(II, gI, RI);
          const MI = {
            snapshot: qg(gI),
            at: Date.now(),
            resend: sI
          };
          return jI.current.pending = {
            ...jI.current.pending,
            [II]: MI
          }, kI((RI => ({
            ...RI,
            [II]: MI
          }))), !0
        }), []),
        CI = (0, WI.useMemo)((() => ({
          shopInfo: lI,
          categoryKey: JI,
          canAfford: II.canAfford,
          isPending: II => II in EI,
          gaveUpAt: II => {
            var RI;
            return null !== (RI = dI.current[II]) && void 0 !== RI ? RI : 0
          },
          act: LI,
          notify: nI
        })), [lI, JI, II.canAfford, EI, LI, nI]),
        FI = Math.min(...Object.values(EI).map((II => II.at))),
        iI = ZI && Date.now() - FI > 1500,
        mI = bI.length > 1,
        VI = null !== (sI = null === (QI = lI[JI]) || void 0 === QI ? void 0 : QI.customTitle) && void 0 !== sI ? sI : JI,
        DI = null === (TI = lI[JI]) || void 0 === TI ? void 0 : TI.description;
      let BI = null;
      return "market" === qI ? BI = (0, cI.jsx)(Fg, {}) : "sell" === qI ? BI = (0, cI.jsx)(Vg, {}) : "collect" === qI ? BI = (0, cI.jsx)(Gg, {}) : "orders" === qI ? BI = (0, cI.jsx)(ag, {}) : "myOrders" === qI && (BI = (0, cI.jsx)(og, {})), (0, cI.jsx)(Xg.Provider, {
        value: CI,
        children: (0, cI.jsx)("div", {
          className: "SmpShopHost",
          hidden: !wI,
          children: (0, cI.jsxs)("div", {
            className: "SmpShop",
            children: [(0, cI.jsx)("header", {
              className: "SmpHeader",
              children: (0, cI.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, cI.jsxs)("h2", {
                  children: [qI && (0, cI.jsx)(gI.b, {
                    name: yg[qI]
                  }), zI(VI)]
                }), DI && (0, cI.jsx)("p", {
                  children: (0, cI.jsx)(Le.c, {
                    text: DI
                  })
                })]
              })
            }), (0, cI.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: OI && BI
            }), (0, cI.jsxs)("button", {
              type: "button",
              className: eI()("SmpStatus", {
                SmpStatusWaiting: ZI,
                SmpStatusFresh: !ZI && null !== pI,
                SmpStatusHasHistory: mI
              }),
              "aria-live": "polite",
              "aria-expanded": mI ? SI : void 0,
              onClick: () => {
                mI && HI((II => !II))
              },
              children: [ZI ? (0, cI.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, cI.jsx)(Pe, {}), zI(iI ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : bI[0] ? (0, cI.jsx)("span", {
                className: "SmpStatusText",
                children: (0, cI.jsx)(Le.c, {
                  text: bI[0].text
                })
              }, bI[0].id) : (0, cI.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: zI("smpShop:ready")
              }), mI && (0, cI.jsx)("small", {
                children: zI("smpShop:recentMessages", {
                  count: bI.length
                })
              })]
            }), SI && mI && (0, cI.jsx)("div", {
              className: "SmpStatusHistory",
              children: bI.map((II => (0, cI.jsx)("div", {
                children: (0, cI.jsx)(Le.c, {
                  text: II.text
                })
              }, II.id)))
            })]
          })
        })
      })
    }
    var RM = sI(2473),
      sM = sI(36628);
    const WM = "\x1floadout";

    function QM(II) {
      const RI = [];
      for (const sI in II) {
        const WI = II[sI].loadout;
        WI && RI.push({
          categoryKey: sI,
          config: WI
        })
      }
      return RI.sort(((II, RI) => TM(II.config) - TM(RI.config)))
    }

    function TM(II) {
      return "gun" === II.slot ? 0 : II.tier
    }

    function eM(II) {
      const RI = [];
      for (const sI of (0, Be.j)(II)) II[sI].loadout ? RI.includes(WM) || RI.push(WM) : RI.push(sI);
      return RI
    }

    function gM(II, RI) {
      const sI = [];
      for (const WI in II) {
        const QI = II[WI].loadout;
        (null === QI || void 0 === QI ? void 0 : QI.kind) === RI && sI.push({
          key: WI,
          item: II[WI],
          meta: QI
        })
      }
      return sI.sort(((II, RI) => {
        const sI = OM(II.meta) - OM(RI.meta);
        return 0 !== sI ? sI : II.meta.free !== RI.meta.free ? II.meta.free ? -1 : 1 : II.key.localeCompare(RI.key)
      }))
    }
    const MM = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function OM(II) {
      return "gun" === II.kind ? MM.indexOf(II.gunClass) : 0
    }
    const lM = ["damage", "fireRate", "accuracy"];

    function AM(II, RI) {
      var sI, WI, QI;
      const TI = sM.d[II];
      if (!TI) return null;
      const eI = {
        ...TI,
        ...RI
      };
      return {
        damage: eI.damage * (null !== (sI = eI.shotPelletCount) && void 0 !== sI ? sI : 1),
        fireRate: cM(eI.fireRate, null !== (WI = eI.burstCount) && void 0 !== WI ? WI : 1, null !== (QI = eI.burstDelay) && void 0 !== QI ? QI : 0),
        accuracy: -(eI.altInaccuracyStanding + eI.altInaccuracyFromShot),
        clipSize: eI.clipSize
      }
    }

    function cM(II, RI, sI) {
      return 6e4 * RI / (6e4 / II + (RI - 1) * sI)
    }

    function zM(II, RI, sI, WI) {
      if ("accuracy" !== II) return sI <= 0 ? 1 : RI / sI;
      const QI = Math.sqrt(-WI) - Math.sqrt(-sI);
      return QI <= 0 ? 1 : 1 - (Math.sqrt(-RI) - Math.sqrt(-sI)) / QI * .94
    }

    function JM(II) {
      let {
        iconName: RI
      } = II;
      return SI.gameBridge.lookup("isItemName", RI) ? (0, cI.jsx)(de.d, {
        itemName: RI,
        amount: 1
      }) : (0, cI.jsx)(gI.b, {
        name: RI,
        className: "2x"
      })
    }

    function qM(II) {
      let {
        currency: RI,
        className: sI,
        iconRef: WI
      } = II;
      return (0, cI.jsx)("span", {
        ref: WI,
        className: sI,
        style: {
          color: RI.iconColour
        },
        children: (0, cI.jsx)(JM, {
          iconName: RI.icon
        })
      })
    }
    const XM = {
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

    function wM(II) {
      let {
        entry: RI,
        stats: sI,
        bars: WI,
        compared: QI,
        buy: TI,
        canAfford: OI,
        currency: lI
      } = II;
      const {
        t: AI
      } = (0, MI.H)(), {
        meta: zI
      } = RI;
      return (0, cI.jsxs)("div", {
        className: eI()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: zI.equipped,
          LoadoutCardLocked: !zI.unlocked
        }),
        children: [!zI.unlocked && (0, cI.jsx)(gI.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, cI.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, cI.jsx)(de.d, {
            itemName: zI.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, cI.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, cI.jsx)("b", {
            children: RI.key
          }), (0, cI.jsxs)("small", {
            children: [AI(XM[zI.gunClass]), sI && (0, cI.jsxs)(cI.Fragment, {
              children: [" \xb7 ", AI("loadoutShop:rounds", {
                count: sI.clipSize
              })]
            })]
          })]
        }), sI && WI && (0, cI.jsx)("div", {
          className: "LoadoutStats",
          children: lM.map((II => {
            const RI = QI ? function(II, RI) {
              const sI = Math.max(Math.abs(II), Math.abs(RI), 1);
              return Math.abs(II - RI) / sI < .05 ? null : II > RI ? "better" : "worse"
            }(sI[II], QI[II]) : null;
            return (0, cI.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, cI.jsx)("span", {
                children: AI(`loadoutShop:${II}`)
              }), (0, cI.jsx)("div", {
                className: "LoadoutBar",
                children: (0, cI.jsx)("i", {
                  className: eI()({
                    LoadoutBarBetter: "better" === RI,
                    LoadoutBarWorse: "worse" === RI
                  }),
                  style: {
                    width: 100 * WI[II] + "%"
                  }
                })
              })]
            }, II)
          }))
        }), (0, cI.jsx)(kM, {
          entry: RI,
          buy: TI,
          canAfford: OI,
          currency: lI
        })]
      })
    }

    function EM(II) {
      let {
        entry: RI,
        buy: sI,
        canAfford: WI,
        currency: QI
      } = II;
      const {
        meta: TI
      } = RI;
      return (0, cI.jsxs)("div", {
        className: eI()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: TI.equipped,
          LoadoutCardLocked: !TI.unlocked
        }),
        children: [!TI.unlocked && (0, cI.jsx)(gI.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, cI.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, cI.jsx)(gI.b, {
            name: TI.icon
          })
        }), (0, cI.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, cI.jsx)("b", {
            children: RI.key
          }), (0, cI.jsx)("small", {
            children: TI.description
          })]
        }), (0, cI.jsx)(kM, {
          entry: RI,
          buy: sI,
          canAfford: WI,
          currency: QI
        })]
      })
    }

    function kM(II) {
      let {
        entry: RI,
        buy: sI,
        canAfford: WI,
        currency: QI
      } = II;
      const {
        t: TI
      } = (0, MI.H)(), {
        meta: OI,
        item: AI
      } = RI, zI = () => {
        sI(RI.key, AI)
      };
      return (0, cI.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [OI.equipped && (0, cI.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, cI.jsx)(gI.b, {
            name: "check"
          }), TI("loadoutShop:equipped")]
        }), OI.unlocked && !OI.equipped && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)("span", {
            className: "LoadoutCardState",
            children: OI.free ? TI("loadoutShop:free") : TI("loadoutShop:owned")
          }), (0, cI.jsx)(lI.g, {
            className: "LoadoutCardButton",
            disabled: !WI,
            onClick: zI,
            children: TI("loadoutShop:equip")
          })]
        }), !OI.unlocked && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsxs)("span", {
            className: eI()("LoadoutPrice", {
              LoadoutPriceShort: !WI
            }),
            children: [QI && (0, cI.jsx)(qM, {
              currency: QI,
              className: "LoadoutPriceIcon"
            }), AI.cost]
          }), (0, cI.jsx)(lI.s, {
            className: "LoadoutCardButton",
            disabled: !WI,
            onClick: zI,
            children: TI("loadoutShop:unlock")
          })]
        })]
      })
    }

    function bM(II) {
      let {
        shopInfo: RI,
        selectedCategoryKey: sI,
        selectCategory: QI,
        buy: TI,
        canAfford: eI,
        currencyAmounts: gI
      } = II;
      const {
        t: OI
      } = (0, MI.H)(), lI = QM(RI), {
        loadout: AI,
        items: zI
      } = RI[sI], JI = II => eI(II, (0, ve.d)(II, null)), qI = {
        buy: (II, RI) => {
          JI(RI) && TI(II, RI)
        },
        affordable: JI,
        currencyAmounts: gI
      };
      return (0, cI.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, cI.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, cI.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, cI.jsx)("h2", {
              children: OI("loadoutShop:title")
            }), (0, cI.jsx)("p", {
              children: OI("loadoutShop:subtitle")
            })]
          }), (0, cI.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: lI.map((II => {
              var TI, eI;
              const {
                config: MI
              } = II;
              return (0, cI.jsxs)(WI.Fragment, {
                children: ["perk" === MI.slot && (0, cI.jsx)(SM, {
                  points: MI.points,
                  reached: (null !== (TI = null === gI || void 0 === gI || null === (eI = gI[MI.pointsCurrency]) || void 0 === eI ? void 0 : eI.amount) && void 0 !== TI ? TI : 0) >= MI.points
                }), (0, cI.jsx)(HM, {
                  slot: II,
                  items: RI[II.categoryKey].items,
                  selected: II.categoryKey === sI,
                  onClick: () => {
                    QI(II.categoryKey)
                  }
                })]
              }, II.categoryKey)
            }))
          }), (0, cI.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === AI || void 0 === AI ? void 0 : AI.slot) && (0, cI.jsx)(vM, {
              items: zI,
              ...qI
            }), "perk" === (null === AI || void 0 === AI ? void 0 : AI.slot) && (0, cI.jsxs)(cI.Fragment, {
              children: [(0, cI.jsx)("p", {
                className: "LoadoutPickerNote",
                children: OI("loadoutShop:tierPicker", {
                  tier: AI.tier,
                  points: AI.points
                })
              }), (0, cI.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: gM(zI, "perk").map((II => (0, cI.jsx)(EM, {
                  entry: II,
                  buy: qI.buy,
                  canAfford: JI(II.item),
                  currency: xM(gI, II.item)
                }, II.key)))
              })]
            })]
          })]
        })
      })
    }

    function xM(II, RI) {
      return RI.currency ? null === II || void 0 === II ? void 0 : II[RI.currency] : void 0
    }

    function SM(II) {
      let {
        points: RI,
        reached: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return (0, cI.jsxs)("div", {
        className: eI()("LoadoutStep", {
          LoadoutStepReached: sI
        }),
        title: WI("loadoutShop:pointsTooltip", {
          points: RI
        }),
        children: [(0, cI.jsx)(gI.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, cI.jsxs)("span", {
          children: [sI && (0, cI.jsx)(gI.b, {
            name: "check"
          }), WI("loadoutShop:points", {
            points: RI
          })]
        })]
      })
    }

    function HM(II) {
      let {
        slot: RI,
        items: sI,
        selected: WI,
        onClick: QI
      } = II;
      const {
        t: TI
      } = (0, MI.H)(), {
        config: OI
      } = RI, lI = "gun" === OI.slot ? pM(gM(sI, "gun")) : pM(gM(sI, "perk")), AI = "gun" === OI.slot ? TI("loadoutShop:gun") : TI("loadoutShop:tier", {
        tier: OI.tier
      });
      return (0, cI.jsxs)("button", {
        type: "button",
        className: eI()("LoadoutSlot", {
          LoadoutSlotSelected: WI,
          LoadoutSlotEmpty: !lI
        }),
        "data-pad-tab": !0,
        "data-pad-selected": WI ? "true" : void 0,
        "aria-pressed": WI,
        onClick: QI,
        children: [(0, cI.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === lI || void 0 === lI ? void 0 : lI.meta.kind) && (0, cI.jsx)(de.d, {
            itemName: lI.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === lI || void 0 === lI ? void 0 : lI.meta.kind) && (0, cI.jsx)(gI.b, {
            name: lI.meta.icon
          }), !lI && (0, cI.jsx)(gI.b, {
            name: "plus"
          })]
        }), (0, cI.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, cI.jsx)("small", {
            children: AI
          }), (0, cI.jsx)("b", {
            children: lI ? lI.key : TI("gun" === OI.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function pM(II) {
      var RI;
      return null !== (RI = II.find((II => II.meta.equipped))) && void 0 !== RI ? RI : null
    }

    function vM(II) {
      let {
        items: RI,
        buy: sI,
        affordable: WI,
        currencyAmounts: QI
      } = II;
      const {
        t: TI
      } = (0, MI.H)(), eI = gM(RI, "gun"), gI = pM(eI), OI = {};
      for (const {
          meta: MI
        }
        of eI) {
        const II = RM.c.get(`${MI.gun}GunStats`),
          RI = AM(MI.gun, II);
        RI && (OI[MI.gun] = RI)
      }
      const lI = function(II) {
          const RI = {},
            sI = {};
          for (const QI of lM) {
            RI[QI] = -1 / 0, sI[QI] = 1 / 0;
            for (const WI in II) RI[QI] = Math.max(RI[QI], II[WI][QI]), sI[QI] = Math.min(sI[QI], II[WI][QI])
          }
          const WI = {};
          for (const QI in II) {
            WI[QI] = {};
            for (const TI of lM) WI[QI][TI] = Math.max(.06, zM(TI, II[QI][TI], RI[TI], sI[TI]))
          }
          return WI
        }(OI),
        AI = gI ? OI[gI.meta.gun] : void 0,
        [zI, JI] = TI("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, cI.jsxs)(cI.Fragment, {
        children: [gI && (0, cI.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [zI, (0, cI.jsx)("b", {
            className: "LoadoutGold",
            children: gI.key
          }), JI]
        }), (0, cI.jsx)("div", {
          className: "LoadoutGunGrid",
          children: eI.map((II => (0, cI.jsx)(wM, {
            entry: II,
            stats: OI[II.meta.gun],
            bars: lI[II.meta.gun],
            compared: II.meta.equipped ? void 0 : AI,
            buy: sI,
            canAfford: WI(II.item),
            currency: xM(QI, II.item)
          }, II.key)))
        })]
      })
    }
    var KM = sI(2475),
      rM = sI(2200);
    const dM = (0, WI.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var jM = sI(5352),
      nM = sI(36636),
      ZM = sI(36638);

    function LM(II) {
      let {
        scrollerRef: RI
      } = II;
      const sI = (0, WI.useRef)(null),
        QI = (0, WI.useRef)(null);
      (0, WI.useEffect)((() => {
        const II = RI.current,
          WI = sI.current,
          TI = QI.current;
        if (!II || !WI || !TI) return;
        const eI = () => {
          const RI = II.clientHeight / Math.max(1, II.scrollHeight);
          WI.classList.toggle("BedwarsShopScrollbarIdle", II.scrollHeight - II.clientHeight <= 1);
          const sI = Math.max(28, Math.round(WI.clientHeight * Math.min(1, RI))),
            QI = Math.max(1, II.scrollHeight - II.clientHeight);
          TI.style.height = `${sI}px`, TI.style.transform = `translateY(${Math.round((WI.clientHeight-sI)*II.scrollTop/QI)}px)`
        };
        eI(), II.addEventListener("scroll", eI, {
          passive: !0
        });
        const gI = new ResizeObserver(eI);
        return gI.observe(II), II.firstElementChild && gI.observe(II.firstElementChild), () => {
          II.removeEventListener("scroll", eI), gI.disconnect()
        }
      }), [RI]);
      return (0, cI.jsx)("div", {
        ref: sI,
        className: "BedwarsShopScrollbar",
        onPointerDown: II => {
          const sI = RI.current,
            WI = QI.current;
          if (!sI || !WI || II.target !== II.currentTarget) return;
          const TI = II.clientY < WI.getBoundingClientRect().top;
          sI.scrollBy({
            top: (TI ? -1 : 1) * sI.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, cI.jsx)("div", {
          ref: QI,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: II => {
            const WI = RI.current,
              TI = sI.current,
              eI = QI.current;
            if (!WI || !TI || !eI) return;
            II.preventDefault(), II.stopPropagation(), eI.setPointerCapture(II.pointerId);
            const gI = II.clientY,
              MI = WI.scrollTop,
              OI = (WI.scrollHeight - WI.clientHeight) / Math.max(1, TI.clientHeight - eI.offsetHeight),
              lI = II => {
                WI.scrollTop = MI + (II.clientY - gI) * OI
              },
              AI = () => {
                eI.removeEventListener("pointermove", lI), eI.removeEventListener("pointerup", AI), eI.removeEventListener("pointercancel", AI)
              };
            eI.addEventListener("pointermove", lI), eI.addEventListener("pointerup", AI), eI.addEventListener("pointercancel", AI)
          }
        })
      })
    }
    var CM = sI(36641);

    function FM(II) {
      let {
        item: RI,
        state: sI,
        currency: WI
      } = II;
      const {
        t: QI
      } = (0, MI.H)();
      if ("done" === sI || "lost" === sI) {
        var TI;
        const II = null === (TI = RI.bedwars) || void 0 === TI ? void 0 : TI.tiers,
          WI = void 0 !== II && II.owned >= II.total;
        return (0, cI.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, cI.jsx)(gI.b, {
            name: "done" === sI ? "check" : "xmark"
          }), WI && QI("bedwarsShop:max"), !WI && RI.buyButtonText && (0, cI.jsx)(Le.c, {
            text: RI.buyButtonText
          })]
        })
      }
      return (0, cI.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [WI && (0, cI.jsx)(qM, {
          currency: WI,
          className: "BedwarsTilePriceIcon"
        }), (0, cI.jsx)("b", {
          children: (0, ve.d)(RI, null)
        }), "short" === sI && (0, cI.jsx)(gI.b, {
          name: "lock"
        })]
      })
    }

    function iM(II) {
      var RI, sI, QI, TI, MI;
      let {
        itemKey: OI,
        keyCode: lI,
        touch: AI,
        item: zI,
        state: JI,
        currency: qI,
        waiting: XI,
        actions: wI
      } = II;
      const EI = (0, WI.useRef)(null),
        kI = (0, WI.useRef)({
          itemKey: OI,
          state: JI,
          actions: wI
        });
      kI.current = {
        itemKey: OI,
        state: JI,
        actions: wI
      };
      const bI = (0, WI.useRef)(null),
        xI = (0, WI.useRef)(0),
        SI = (0, WI.useRef)(0),
        HI = (0, WI.useRef)(null),
        pI = (0, WI.useRef)(!1),
        vI = !0 === (null === (RI = zI.bedwars) || void 0 === RI ? void 0 : RI.stackable),
        KI = () => {
          var II, RI;
          window.clearTimeout(xI.current), window.clearInterval(SI.current), null === (II = HI.current) || void 0 === II || II.abort(), HI.current = null, bI.current = null, null === (RI = EI.current) || void 0 === RI || RI.classList.remove("BedwarsTileHolding")
        };
      (0, WI.useEffect)((() => KI), []);
      return (0, cI.jsxs)("button", {
        ref: EI,
        type: "button",
        className: eI()("BedwarsTile", `BedwarsTile-${JI}`),
        "aria-disabled": "done" === JI || "lost" === JI || void 0,
        "data-pad-repeat": null !== (sI = (0, me.c)(zI)) && void 0 !== sI ? sI : void 0,
        "data-pad-repeat-wait": XI || void 0,
        onPointerDown: II => {
          if (II.button > 0 || (0, ie.v)(II.nativeEvent)) return;
          KI(), pI.current = !1, bI.current = {
            x: II.clientX,
            y: II.clientY
          };
          const RI = "mouse" !== II.pointerType;
          xI.current = window.setTimeout((() => {
            (II => {
              const RI = EI.current;
              if (!bI.current || !RI) return;
              const sI = vI && "buy" === kI.current.state;
              if ((sI || II) && (pI.current = !0, II && kI.current.actions.showTip(kI.current.itemKey, RI), sI && kI.current.actions.attempt(kI.current.itemKey, RI, !1))) {
                RI.classList.add("BedwarsTileHolding");
                const II = new AbortController;
                window.addEventListener("pointerdown", KI, {
                  capture: !0,
                  signal: II.signal
                }), window.addEventListener("blur", KI, {
                  signal: II.signal
                }), document.addEventListener("visibilitychange", KI, {
                  signal: II.signal
                }), HI.current = II;
                let sI = 0;
                SI.current = window.setInterval((() => {
                  (++sI > 16 || !kI.current.actions.attempt(kI.current.itemKey, RI, !0)) && KI()
                }), 250)
              }
            })(RI)
          }), 380)
        },
        onPointerMove: II => {
          const RI = bI.current;
          !RI || pI.current || (0, be.b)(RI, II) || window.clearTimeout(xI.current)
        },
        onPointerUp: KI,
        onPointerCancel: KI,
        onPointerLeave: II => {
          KI(), "mouse" === II.pointerType && wI.showTip(null, null)
        },
        onPointerEnter: II => {
          "mouse" === II.pointerType && EI.current && wI.showTip(OI, EI.current)
        },
        onContextMenu: II => {
          II.preventDefault()
        },
        onClick: II => {
          const RI = pI.current && II.detail > 0;
          II.detail > 0 && (pI.current = !1), RI || EI.current && wI.attempt(OI, EI.current, !1)
        },
        children: [(lI || AI || zI.badge) && (0, cI.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [lI && (0, cI.jsx)(lQ.e, {
            keyCode: lI,
            padHidesKey: !0
          }), AI && (0, cI.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: II => {
              II.stopPropagation()
            },
            onClick: II => {
              II.stopPropagation(), wI.showTip(OI, EI.current)
            },
            children: (0, cI.jsx)(gI.b, {
              name: "circle-info"
            })
          }), zI.badge && (0, cI.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, cI.jsx)(Le.c, {
              text: zI.badge.text
            })
          })]
        }), (null === (QI = zI.bedwars) || void 0 === QI ? void 0 : QI.tiers) && (0, cI.jsx)(CM.b, {
          owned: zI.bedwars.tiers.owned,
          total: zI.bedwars.tiers.total
        }), (0, cI.jsxs)("span", {
          className: "BedwarsTileArt",
          children: [zI.image && (0, cI.jsx)(ne, {
            item: zI
          }), (null !== (TI = zI.amount) && void 0 !== TI ? TI : 0) > 1 && (0, cI.jsx)("b", {
            className: "BedwarsTileAmount",
            children: zI.amount
          })]
        }), (0, cI.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, cI.jsx)(Le.c, {
            text: null !== (MI = zI.customTitle) && void 0 !== MI ? MI : OI
          })
        }), (0, cI.jsx)(FM, {
          item: zI,
          state: JI,
          currency: qI
        })]
      })
    }
    var mM = sI(36657),
      VM = sI(36647),
      DM = sI(36654);

    function BM(II) {
      let {
        currencyAmounts: RI,
        fx: sI,
        onFxEnd: WI
      } = II;
      return (0, cI.jsx)("div", {
        className: "BedwarsShopWallet",
        children: RI && tM(Object.keys(RI)).map((II => {
          const QI = RI[II];
          return QI.hidden ? null : (0, cI.jsx)(fM, {
            currency: II,
            info: QI,
            fx: sI.filter((RI => RI.currency === II)),
            onFxEnd: WI
          }, II)
        }))
      })
    }

    function tM(II) {
      const RI = II => {
        const RI = DM.b.indexOf(II);
        return -1 === RI ? DM.b.length : RI
      };
      return [...II].sort(((II, sI) => RI(II) - RI(sI)))
    }

    function fM(II) {
      var RI;
      let {
        currency: sI,
        info: QI,
        fx: TI,
        onFxEnd: gI
      } = II;
      const MI = (0, WI.useRef)(null),
        OI = (0, WI.useRef)(null);
      (0, VM.e)(sI, OI);
      const lI = (0, VM.i)(sI, QI.amount),
        AI = null === (RI = TI.findLast((II => null === II.amount))) || void 0 === RI ? void 0 : RI.id;
      return (0, WI.useEffect)((() => {
        var II;
        void 0 !== AI && (null === (II = MI.current) || void 0 === II || II.animate([{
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
      }), [AI]), (0, cI.jsxs)("span", {
        ref: MI,
        className: eI()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === lI
        }),
        title: sI,
        children: [(0, cI.jsx)(qM, {
          currency: QI,
          className: "BedwarsShopChipIcon",
          iconRef: OI
        }), (0, cI.jsx)("b", {
          children: (0, mM.b)(lI, 4)
        }), TI.map((II => (0, cI.jsx)("i", {
          className: null === II.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            gI(II.id)
          },
          children: null !== II.amount && `-${II.amount}`
        }, II.id)))]
      })
    }

    function YM(II) {
      let {
        entry: RI,
        actions: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)(), {
        stat: QI,
        itemKey: TI,
        prices: OI,
        owned: lI,
        item: AI,
        state: zI,
        currency: JI
      } = RI;
      return (0, cI.jsxs)("div", {
        className: "BedwarsBoardStat",
        children: [(0, cI.jsxs)("div", {
          className: "BedwarsBoardStatHead",
          children: [(0, cI.jsx)("span", {
            className: "BedwarsBoardStatArt",
            children: AI.image && (0, cI.jsx)(ne, {
              item: AI
            })
          }), (0, cI.jsx)("b", {
            children: WI(`bedwarsShop:${QI}`)
          }), "done" === zI && (0, cI.jsx)("em", {
            children: WI("bedwarsShop:max")
          })]
        }), (0, cI.jsx)("div", {
          className: "BedwarsBoardSteps",
          style: {
            "--bwSteps": OI.length
          },
          children: OI.map(((II, RI) => {
            const WI = RI < lI,
              QI = RI === lI;
            return (0, cI.jsxs)("button", {
              type: "button",
              className: eI()("BedwarsBoardStep", {
                BedwarsBoardStepOwned: WI,
                [`BedwarsBoardStep-${zI}`]: QI
              }),
              disabled: !QI,
              onClick: II => {
                sI.attempt(TI, II.currentTarget, !1)
              },
              children: [(0, cI.jsx)("b", {
                children: (0, GI.Z)(RI + 1)
              }), (0, cI.jsxs)("span", {
                className: "BedwarsBoardStepPrice",
                children: [WI && (0, cI.jsx)(gI.b, {
                  name: "check"
                }), !WI && JI && (0, cI.jsx)(qM, {
                  currency: JI,
                  className: "BedwarsBoardStepIcon"
                }), !WI && II, QI && "short" === zI && (0, cI.jsx)(gI.b, {
                  name: "lock"
                })]
              })]
            }, RI)
          }))
        }), (0, cI.jsx)("div", {
          className: "BedwarsBoardStatText",
          children: (0, cI.jsx)(Le.c, {
            text: AI.description
          })
        })]
      })
    }
    const UM = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      GM = new Map([
        [KM.h, "shield-halved"],
        [KM.l, "gavel"],
        [KM.p, "hammer"]
      ]),
      uM = ["upgrades", "luckyUpgrades"],
      NM = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function aM(II) {
      var RI, sI, QI;
      const {
        shopInfo: TI,
        selectedCategoryKey: lI,
        selectCategory: zI,
        canAfford: JI,
        currencyAmounts: qI,
        awaitingPurchase: XI,
        message: wI,
        renderCategoryRows: EI,
        manageLobby: kI
      } = II, {
        t: bI
      } = (0, MI.H)(), {
        isTouchScreen: xI
      } = (0, dI.n)(["isTouchScreen"]), SI = !0 === (null === (RI = (0, ZM.f)()) || void 0 === RI ? void 0 : RI.goldDot), HI = (0, WI.useContext)(dM), pI = (0, IW.m)(AI.e) ? nM.d : nM.h, vI = (0, nM.t)(TI, pI), KI = vI > pI.maxRows, rI = (0, WI.useRef)(null), jI = (0, WI.useRef)(0), [nI, ZI] = (0, WI.useState)(null), [LI, CI] = (0, WI.useState)([]), [FI, iI] = (0, WI.useState)([]), mI = (0, nM.l)(TI), VI = null === (sI = mI.find((II => II.categoryKey === lI))) || void 0 === sI ? void 0 : sI.tab, DI = null === VI, BI = TI[lI].items, tI = (0, nM.n)(BI), fI = II => JI(II, (0, ve.d)(II, null)), YI = II => II.currency ? null === qI || void 0 === qI ? void 0 : qI[II.currency] : void 0, UI = (0, WI.useRef)({
        props: II,
        items: BI,
        selectedTab: VI
      });
      UI.current = {
        props: II,
        items: BI,
        selectedTab: VI
      }, (0, WI.useEffect)((() => {
        var II;
        null === (II = rI.current) || void 0 === II || II.scrollTo({
          top: 0
        }), ZI(null)
      }), [lI]), (0, jM.c)((II => !xI && NM.includes(II.code) && !II.ctrlKey && !II.altKey && !II.metaKey && !(0, rM.isTypingInInput)()), (II => {
        var RI, sI;
        (II.stopPropagation(), II.repeat) || (null === (RI = rI.current) || void 0 === RI || null === (sI = RI.querySelectorAll(".BedwarsShopGrid > .BedwarsTile")[NM.indexOf(II.code)]) || void 0 === sI || sI.click())
      }));
      const GI = II => {
          CI((RI => [...RI, II]))
        },
        uI = {
          attempt: (II, RI, sI) => {
            const {
              props: WI,
              items: QI,
              selectedTab: TI
            } = UI.current, eI = QI[II];
            if (!eI) return !1;
            if (sI && WI.awaitingPurchase) return !0;
            const gI = (0, ve.d)(eI, null),
              MI = (0, nM.E)(eI, WI.canAfford(eI, gI));
            if ("buy" !== MI) return RI.animate([{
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
            }), "short" === MI && eI.currency && GI({
              id: jI.current++,
              currency: eI.currency,
              amount: null
            }), !1;
            WI.buy(II, eI), RI.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), eI.currency && gI > 0 && GI({
              id: jI.current++,
              currency: eI.currency,
              amount: gI
            });
            const OI = RI.querySelector(".BedwarsTileArt");
            if (OI && TI && !uM.includes(TI)) {
              const II = OI.getBoundingClientRect(),
                RI = Math.min(II.width, II.height),
                sI = {
                  id: jI.current++,
                  item: eI,
                  left: II.left + (II.width - RI) / 2,
                  top: II.top + (II.height - RI) / 2,
                  size: RI,
                  drop: window.innerHeight - II.top
                };
              iI((II => [...II, sI]))
            }
            return !0
          },
          showTip: (II, RI) => {
            if (null === II || null === RI) return void ZI(null);
            const sI = RI.getBoundingClientRect();
            ZI({
              itemKey: II,
              left: sI.left + sI.width / 2,
              top: sI.top,
              bottom: sI.bottom
            })
          }
        },
        NI = nI ? BI[nI.itemKey] : void 0,
        aI = {
          "--bwRows": Math.min(pI.maxRows, vI),
          "--bwCols": pI.columns,
          "--bwRepeat": "250ms"
        };
      return (0, cI.jsxs)("div", {
        className: eI()("BedwarsShopHost", {
          BedwarsShopTouch: xI,
          BedwarsShopScrolls: KI
        }),
        style: aI,
        onPointerDownCapture: () => {
          ZI(null)
        },
        children: [(0, cI.jsxs)("div", {
          className: "BedwarsShop",
          children: [(0, cI.jsx)("div", {
            ref: HI,
            className: "BedwarsShopClose"
          }), (0, cI.jsxs)("header", {
            className: "BedwarsShopHead",
            children: [(0, cI.jsxs)("nav", {
              className: "BedwarsShopTabs",
              "data-pad-tabs": "2",
              children: [mI.map((II => {
                var RI, sI;
                let {
                  categoryKey: WI,
                  tab: QI
                } = II;
                const MI = WI === lI,
                  AI = bI(null === QI ? null !== (RI = TI[WI].customTitle) && void 0 !== RI ? RI : WI : `bedwarsShop:${QI}`);
                return (0, cI.jsxs)("button", {
                  type: "button",
                  className: eI()("BedwarsShopTab", {
                    BedwarsShopTabSelected: MI
                  }),
                  "aria-pressed": MI,
                  "data-pad-tab": !0,
                  "data-pad-selected": MI ? "true" : void 0,
                  "data-pad-default-focus": MI && (0, me.d)(WI) || void 0,
                  onClick: () => {
                    zI(WI)
                  },
                  children: [(0, cI.jsx)(gI.b, {
                    name: null === QI ? null !== (sI = GM.get(WI)) && void 0 !== sI ? sI : "list" : UM[QI]
                  }), (0, cI.jsx)("span", {
                    className: "BedwarsShopTabName",
                    children: AI
                  }), "quickBuy" === QI && !MI && SI && (0, cI.jsx)(OI.e, {
                    gold: !0,
                    top: "-6px",
                    right: "-6px"
                  })]
                }, WI)
              })), kI && (0, cI.jsx)("button", {
                type: "button",
                className: "BedwarsShopTab",
                "aria-label": bI("lobbyManageEntry:manageLobby"),
                title: bI("lobbyManageEntry:manageLobby"),
                onClick: kI,
                "data-pad-destructive": !0,
                children: (0, cI.jsx)(gI.b, {
                  name: "users-gear"
                })
              })]
            }), (0, cI.jsx)(BM, {
              currencyAmounts: qI,
              fx: LI,
              onFxEnd: II => {
                CI((RI => RI.filter((RI => RI.id !== II))))
              }
            })]
          }), (0, cI.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, cI.jsx)("div", {
              ref: rI,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                ZI(null)
              },
              children: (0, cI.jsxs)("div", {
                className: eI()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: tI.length > 0
                }),
                children: [DI && (0, cI.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: EI()
                }), tI.length > 0 && (0, cI.jsx)("div", {
                  className: "BedwarsBoard",
                  style: {
                    "--bwStats": tI.length
                  },
                  children: tI.map((II => {
                    const RI = BI[II.itemKey];
                    return (0, cI.jsx)(YM, {
                      entry: {
                        ...II,
                        item: RI,
                        state: (0, nM.E)(RI, fI(RI)),
                        currency: YI(RI)
                      },
                      actions: uI
                    }, II.itemKey)
                  }))
                }), tI.length > 0 && (0, cI.jsx)("div", {
                  className: "BedwarsBoardLabel",
                  children: bI("bedwarsShop:teamUpgrades")
                }), !DI && (0, cI.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, nM.A)(BI).map(((II, RI) => {
                    var sI;
                    const WI = BI[II];
                    return (0, cI.jsx)(iM, {
                      itemKey: II,
                      keyCode: null !== (sI = NM[RI]) && void 0 !== sI ? sI : null,
                      touch: xI,
                      item: WI,
                      state: (0, nM.E)(WI, fI(WI)),
                      currency: YI(WI),
                      waiting: XI,
                      actions: uI
                    }, II)
                  }))
                })]
              })
            }), (0, cI.jsx)(LM, {
              scrollerRef: rI
            })]
          }), wI]
        }), nI && NI && (0, cI.jsxs)("div", {
          className: eI()("BedwarsShopTip", {
            BedwarsShopTipBelow: nI.top < 120
          }),
          style: {
            "--bwTipX": `${nI.left}px`,
            top: nI.top < 120 ? nI.bottom : nI.top
          },
          children: [(0, cI.jsx)("b", {
            children: (0, cI.jsx)(Le.c, {
              text: null !== (QI = NI.customTitle) && void 0 !== QI ? QI : nI.itemKey
            })
          }), (0, cI.jsx)(Le.c, {
            text: NI.description
          })]
        }), FI.map((II => (0, cI.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: II.left,
            top: II.top,
            width: II.size,
            height: II.size,
            "--bwDrop": `${II.drop}px`
          },
          onAnimationEnd: () => {
            iI((RI => RI.filter((RI => RI.id !== II.id))))
          },
          children: II.item.image && (0, cI.jsx)(ne, {
            item: II.item
          })
        }, II.id)))]
      })
    }

    function oM(II) {
      let {
        currency: RI,
        info: sI,
        smaller: QI,
        show: TI
      } = II;
      const gI = (0, WI.useRef)(null);
      (0, VM.e)(RI, gI, TI);
      const MI = (0, VM.i)(RI, sI.amount);
      return (0, cI.jsxs)("div", {
        className: eI()("ShopCurrencyDiv", {
          SmallText: QI
        }),
        children: [(0, cI.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, cI.jsx)("div", {
            ref: gI,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: sI.iconColour
            },
            children: (0, cI.jsx)(JM, {
              iconName: sI.icon
            })
          }), "\xa0", (0, mM.b)(MI, 6)]
        }), void 0 !== sI.subtext && sI.subtext.length > 0 && (0, cI.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, cI.jsx)(Le.c, {
            text: sI.subtext
          })
        })]
      })
    }
    class PM {
      constructor(II) {
        this.info = II
      }
      static fromShopInfo(II) {
        const RI = {};
        for (const sI in II) {
          const WI = !0 === II[sI].redDot && !0 !== II[sI].forceRemoveRedDot;
          RI[sI] = {
            redDot: WI,
            items: {}
          };
          for (const QI in II[sI].items) {
            const WI = II[sI].items[QI],
              TI = !0 === WI.redDot && !0 !== WI.forceRemoveRedDot;
            RI[sI].items[QI] = {
              redDot: TI
            }
          }
        }
        return new PM(RI)
      }
      anyCategoryHasRedDots() {
        for (const II in this.info)
          if (this.categoryHasRedDot(II)) return !0;
        return !1
      }
      doesCategoryExist(II) {
        return !(0, os.L)(this.info[II])
      }
      categoryHasRedDot(II) {
        return !0 === this.info[II].redDot
      }
      updateCategoryRedDot(II, RI) {
        this.info[II].redDot = RI
      }
      doesItemExist(II, RI) {
        return this.doesCategoryExist(II) && !(0, os.L)(this.info[II].items[RI])
      }
      itemHasRedDot(II, RI) {
        return !0 === this.info[II].items[RI].redDot
      }
      updateItemRedDot(II, RI, sI) {
        this.info[II].items[RI].redDot = sI
      }
      shallowCopy() {
        return new PM(this.info)
      }
    }

    function yM(II, RI) {
      return `${II}\x1f${RI}`
    }

    function hM(II, RI, sI) {
      const WI = PM.fromShopInfo(II);
      for (const gI in II) {
        var QI;
        if (sI.doesCategoryExist(gI)) {
          (null === (QI = RI[gI]) || void 0 === QI ? void 0 : QI.redDot) === II[gI].redDot && WI.updateCategoryRedDot(gI, sI.categoryHasRedDot(gI));
          for (const QI in II[gI].items) {
            var TI, eI;
            sI.doesItemExist(gI, QI) && ((null === (TI = RI[gI]) || void 0 === TI || null === (eI = TI.items[QI]) || void 0 === eI ? void 0 : eI.redDot) === II[gI].items[QI].redDot && WI.updateItemRedDot(gI, QI, sI.itemHasRedDot(gI, QI)))
          }
        }
      }
      return WI
    }

    function IO(II, RI, sI, WI, QI) {
      if (null !== RI && !WI) return RI;
      if (null === sI || !II[sI] || QI && !WI) {
        const RI = (0, nM.p)(II);
        return RI.length > 0 ? RI[0] : null
      }
      return sI
    }

    function RO(II, RI, sI) {
      if ((0, os.L)(II) || 0 === Object.keys(II).length) return {
        shopInfo: {},
        redDotInfo: PM.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: WI,
        autoSelectCategory: QI
      } = function(II) {
        const RI = LI.siteUsedData[LI.siteUsed].adConfig.showRewardedAds,
          sI = {};
        let WI = null;
        for (const QI in II) {
          const TI = II[QI],
            eI = {};
          let gI = !1;
          for (const II in TI.items) {
            const sI = TI.items[II];
            (0, ve.j)(sI, RI) && (eI[II] = sI, gI = !0)
          }
          gI && (sI[QI] = {
            ...TI,
            items: eI
          }, !0 === TI.autoSelectCategory && (WI = QI))
        }
        return {
          shopInfo: sI,
          autoSelectCategory: WI
        }
      }(II);
      return {
        shopInfo: WI,
        redDotInfo: hM(WI, RI.shopInfo, RI.redDotInfo),
        selectedCategoryKey: IO(WI, QI, RI.selectedCategoryKey, sI, (0, nM.q)(WI) && !(0, nM.q)(RI.shopInfo))
      }
    }

    function sO(II, RI, sI, WI, QI) {
      const TI = {},
        eI = (II, RI, eI, gI) => {
          var MI, OI;
          const lI = yM(II, RI),
            AI = null !== (MI = sI[lI]) && void 0 !== MI ? MI : sI[RI];
          if (null !== (OI = gI.userInput) && void 0 !== OI && OI.type) switch (gI.userInput.type) {
            case "dropdown": {
              var cI;
              const II = !AI || !gI.userInput.dropdownOptions.some((II => (0, ve.e)(II) === AI)),
                RI = gI.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === eI || void 0 === eI || null === (cI = eI.userInput) || void 0 === cI ? void 0 : cI.type) || JSON.stringify(eI.userInput.dropdownOptions) !== JSON.stringify(gI.userInput.dropdownOptions)),
                sI = gI.userInput,
                WI = !(0, os.L)(sI.initialValue) && sI.dropdownOptions.some((II => (0, ve.e)(II) === sI.initialValue));
              var zI;
              if (II || RI)
                if (WI) TI[lI] = null !== (zI = gI.userInput.initialValue) && void 0 !== zI ? zI : null;
                else gI.userInput.dropdownOptions.length > 0 ? TI[lI] = (0, ve.e)(gI.userInput.dropdownOptions[0]) : TI[lI] = null;
              else TI[lI] = AI;
              return
            }
            case "text":
            case "number":
              var JI, qI, XI;
              if ((null === eI || void 0 === eI ? void 0 : eI.userInput) !== gI.userInput) TI[lI] = null !== (JI = null !== (qI = gI.userInput.initialValue) && void 0 !== qI ? qI : AI) && void 0 !== JI ? JI : "";
              else TI[lI] = null !== (XI = null !== AI && void 0 !== AI ? AI : gI.userInput.initialValue) && void 0 !== XI ? XI : "";
              return;
            case "color":
              var wI, EI, kI;
              if ((null === eI || void 0 === eI ? void 0 : eI.userInput) !== gI.userInput) TI[lI] = null !== (wI = null !== (EI = gI.userInput.initialValue) && void 0 !== EI ? EI : AI) && void 0 !== wI ? wI : "#000000";
              else TI[lI] = null !== (kI = null !== AI && void 0 !== AI ? AI : gI.userInput.initialValue) && void 0 !== kI ? kI : "#000000";
              return;
            case "player": {
              const II = (0, ve.h)(WI, QI, gI.userInput);
              return void(AI && II.includes(AI) ? TI[lI] = AI : TI[lI] = II.length > 0 ? II[0] : null)
            }
          }
        };
      for (const MI in II)
        for (const sI in II[MI].items) {
          var gI;
          const WI = II[MI].items[sI];
          eI(MI, sI, null === (gI = RI[MI]) || void 0 === gI ? void 0 : gI.items[sI], WI)
        }
      return TI
    }
    const WO = (0, WI.memo)((function(II) {
      let {
        show: RI
      } = II;
      const sI = (0, zs.e)("players", gO),
        QI = (0, zs.e)("players", MO),
        TI = (0, Ve.d)(),
        [gI, MI] = (0, WI.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: PM.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        AI = (0, WI.useRef)(""),
        zI = (0, WI.useRef)(null),
        qI = (0, WI.useRef)(0),
        XI = (0, WI.useRef)(void 0),
        wI = (0, WI.useRef)(null),
        EI = (0, WI.useRef)(gI),
        bI = (0, WI.useRef)(null),
        xI = (0, WI.useRef)(!1),
        HI = gI.redDotInfo.anyCategoryHasRedDots(),
        [pI, vI] = (0, WI.useState)(null),
        KI = (0, WI.useRef)(!1);
      let rI = !1,
        jI = 0,
        nI = 0;
      if (gI.currencyAmounts) {
        for (const II in gI.currencyAmounts) {
          var ZI;
          const RI = gI.currencyAmounts[II];
          RI.hidden || (jI++, (null === (ZI = RI.subtext) || void 0 === ZI ? void 0 : ZI.length) > 0 && nI++)
        }
        rI = jI + nI > 4
      }(0, WI.useEffect)((() => {
        Ps.m.QA("showShopIconRedDot", HI, !0)
      }), [HI]), (0, WI.useEffect)((() => {
        SI.gameBridge.send("setShopOpen", RI), RI || (clearTimeout(XI.current), MI((II => II.awaitingPurchase ? {
          ...II,
          awaitingPurchase: !1
        } : II)))
      }), [RI]), (0, WI.useEffect)((() => () => {
        SI.gameBridge.send("setShopOpen", !1), clearTimeout(XI.current)
      }), []), (0, WI.useEffect)((() => {
        var II;
        EI.current = gI, (0, ZM.e)((null !== (II = bI.current) && void 0 !== II ? II : gI).shopInfo, gI.currencyAmounts)
      }), [gI]), (0, WI.useEffect)((() => {
        if (null === pI) return;
        return (0, ie.c)("pointerdown", (II => {
          const RI = II.target;
          null !== RI && void 0 !== RI && RI.closest(".ShopItem") || vI(null)
        }))
      }), [pI]);
      const LI = II => {
          MI((RI => ({
            ...RI,
            ...II
          })))
        },
        CI = II => {
          var RI;
          clearTimeout(null === (RI = gI.onBoughtInfo) || void 0 === RI ? void 0 : RI.timeout);
          const sI = setTimeout((() => {
            LI({
              onBoughtInfo: null
            })
          }), Be.c);
          AI.current = II, LI({
            onBoughtInfo: {
              text: II,
              timeout: sI,
              categoryKey: zI.current
            }
          })
        },
        FI = II => {
          const RI = RO(II, gI, !0);
          return (0 === Object.keys(RI.shopInfo).length || xI.current && !(0, nM.q)(RI.shopInfo)) && dI.b.set({
            openEverythingMenuName: null
          }), {
            ...RI,
            userInputsPerItem: sO(RI.shopInfo, gI.shopInfo, gI.userInputsPerItem, sI, QI)
          }
        },
        iI = () => {
          var II;
          return null !== (II = bI.current) && void 0 !== II ? II : gI
        },
        mI = II => {
          const RI = iI(),
            sI = RO(II, RI, !1);
          bI.current = sI, (0, ZM.e)(sI.shopInfo, EI.current.currencyAmounts);
          const WI = sI.redDotInfo.anyCategoryHasRedDots();
          WI !== RI.redDotInfo.anyCategoryHasRedDots() && Ps.m.QA("showShopIconRedDot", WI, !0)
        },
        VI = () => {
          const II = bI.current;
          null !== II && (bI.current = null, MI((RI => {
            const WI = sO(II.shopInfo, RI.shopInfo, RI.userInputsPerItem, sI, QI);
            return {
              ...RI,
              ...II,
              userInputsPerItem: WI
            }
          })))
        },
        DI = (II, RI, sI) => {
          const WI = gI.selectedCategoryKey,
            QI = yM(WI, II),
            TI = null !== sI && void 0 !== sI ? sI : gI.userInputsPerItem[QI],
            eI = {
              categoryKey: WI,
              itemKey: II,
              userInput: TI
            };
          if (zI.current = WI, RI.isRewardedAd) {
            if (Date.now() - qI.current < 5e3) return;
            (0, NR.Z)((() => {
              var sI, WI, TI;
              console.log("bought rewarded ad");
              const gI = bI.current,
                MI = (null !== gI && void 0 !== gI ? gI : EI.current).shopInfo,
                OI = eI.categoryKey ? null === (sI = MI[eI.categoryKey]) || void 0 === sI ? void 0 : sI.items[II] : null;
              if (!OI || !OI.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (WI = RI.userInput) || void 0 === WI ? void 0 : WI.type) === (null === OI || void 0 === OI || null === (TI = OI.userInput) || void 0 === TI ? void 0 : TI.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: lI,
                userInputsPerItem: AI
              } = EI.current, cI = fI.current;
              eI.userInput = (null === gI ? AI : sO(gI.shopInfo, lI, AI, cI.playerIds, cI.localPlayerId))[QI], SI.gameBridge.send("buyShopItem", eI), RI.onBoughtMessage && CI(RI.onBoughtMessage)
            })), qI.current = Date.now()
          } else {
            SI.gameBridge.send("buyShopItem", eI), LI({
              awaitingPurchase: !0
            }), clearTimeout(XI.current), XI.current = setTimeout((() => {
              wI.current = null, LI({
                awaitingPurchase: !1
              })
            }), 1e3);
            const II = (0, ve.d)(RI, TI);
            if (wI.current = null, !isNaN(II) && (0, Be.f)(gI.currencyAmounts, RI.currency)) {
              0 !== II && (wI.current = {
                currency: RI.currency,
                amountBefore: gI.currencyAmounts[RI.currency].amount
              });
              const sI = {
                ...gI.currencyAmounts
              };
              sI[RI.currency].amount -= II, LI({
                currencyAmounts: sI
              })
            }
            RI.onBoughtMessage && CI(RI.onBoughtMessage)
          }
        },
        BI = (II, RI) => {
          if (null === RI || !II.shopInfo[RI]) return II;
          let sI = II.redDotInfo;
          return sI.categoryHasRedDot(RI) && (sI.updateCategoryRedDot(RI, !1), sI = sI.shallowCopy()), {
            ...II,
            selectedCategoryKey: RI,
            redDotInfo: sI
          }
        },
        tI = II => {
          VI(), MI((RI => BI(RI, II)))
        };
      (0, Ss.g)(me.g, (() => {
        VI(), MI((II => {
          const RI = (0, me.h)((0, nM.p)(II.shopInfo), II.selectedCategoryKey, (RI => (0, me.e)(II.shopInfo[RI].items)));
          return RI === II.selectedCategoryKey ? II : BI(II, RI)
        }))
      })), (0, Ss.g)("showShopFromServer", (II => {
        let {
          toggle: sI,
          LW: WI
        } = II;
        const QI = 0 !== Object.keys(iI().shopInfo).length;
        WI && tI(WI), !QI || sI && RI ? dI.b.set({
          openEverythingMenuName: null
        }) : dI.b.set({
          openEverythingMenuName: aR.p.SHOP
        })
      })), (0, Ss.g)(Be.i, (II => {
        tI(II), dI.b.set({
          openEverythingMenuName: aR.p.SHOP
        })
      })), (0, Ss.g)("closeShopOnDamaged", (() => {
        RI && dI.b.set({
          openEverythingMenuName: null
        })
      })), (0, Ss.g)("overShopInfo", (II => {
        CI(II)
      })), (0, kI.e)("currencyAmounts", (II => {
        var RI;
        const sI = wI.current;
        sI && (null === II || void 0 === II || null === (RI = II[sI.currency]) || void 0 === RI ? void 0 : RI.amount) === sI.amountBefore ? LI({
          currencyAmounts: II
        }) : (wI.current = null, LI({
          currencyAmounts: II,
          awaitingPurchase: !1
        }))
      })), (0, kI.e)("shopInfo", (II => {
        RI ? LI({
          ...FI(II),
          awaitingPurchase: !1
        }) : mI(II)
      })), (0, WI.useLayoutEffect)((() => {
        RI && (xI.current = (0, nM.q)(iI().shopInfo), VI())
      }), [RI]);
      const fI = (0, WI.useRef)({
        playerIds: sI,
        localPlayerId: QI
      });
      (0, WI.useEffect)((() => {
        fI.current.playerIds === sI && fI.current.localPlayerId === QI || (fI.current = {
          playerIds: sI,
          localPlayerId: QI
        }, RI ? MI((II => {
          const RI = FI(II.shopInfo);
          return {
            ...II,
            ...RI
          }
        })) : mI(iI().shopInfo))
      }), [sI, QI]);
      const YI = gI.selectedCategoryKey,
        UI = (0, fg.g)(),
        uI = (II, RI) => (0, Be.e)(gI.currencyAmounts, II, RI),
        NI = (II, RI) => {
          var sI, WI, QI;
          const TI = yM(YI, II),
            MI = gI.shopInfo[YI].items[II],
            AI = UI ? MI : function(II) {
              var RI, sI, WI, QI, TI;
              const eI = II.ifHyperRankUnsold;
              if (!eI) return II;
              return {
                ...II,
                canBuy: null !== (RI = eI.canBuy) && void 0 !== RI ? RI : II.canBuy,
                buyButtonText: null !== (sI = eI.buyButtonText) && void 0 !== sI ? sI : II.buyButtonText,
                customTitle: null !== (WI = eI.customTitle) && void 0 !== WI ? WI : II.customTitle,
                description: null !== (QI = eI.description) && void 0 !== QI ? QI : II.description,
                hidden: null !== (TI = eI.hidden) && void 0 !== TI ? TI : II.hidden
              }
            }(MI);
          if (AI.hidden) return null;
          const zI = gI.userInputsPerItem[TI],
            JI = (0, ve.d)(AI, zI),
            qI = uI(AI, JI),
            XI = AI.enchant,
            wI = XI ? (0, GI.Hb)(null !== (sI = AI.customTitle) && void 0 !== sI ? sI : II, {
              colour: GI.yb[XI.tier]
            }) : null !== (WI = AI.customTitle) && void 0 !== WI ? WI : II,
            EI = RI => {
              const sI = null !== RI && void 0 !== RI ? RI : zI,
                WI = void 0 !== RI ? (0, ve.d)(AI, RI) : JI;
              uI(AI, WI) && null !== sI && DI(II, AI, RI);
              let QI = gI.redDotInfo;
              QI.itemHasRedDot(YI, II) && (QI.updateItemRedDot(YI, II, !1), QI = QI.shallowCopy()), LI({
                redDotInfo: QI
              })
            };
          return AI.hyperRankOffer && !AI.userInput ? (0, cI.jsx)(Ce.c, {
            title: wI,
            buttonText: AI.buyButtonText,
            onClick: () => {
              EI()
            }
          }, TI) : (0, cI.jsxs)("div", {
            className: eI()("ShopItem", {
              ShopItemNoInput: !AI.userInput,
              ShopItemNoInputCanBuy: !AI.userInput && qI,
              ShopItemNoInputSelected: AI.isSelected,
              ShopItemEnchant: !!XI
            }),
            "data-pad-focusable": !AI.userInput || void 0,
            "data-pad-unavailable": !AI.userInput && !qI || void 0,
            "data-pad-repeat": null !== (QI = (0, me.c)(AI)) && void 0 !== QI ? QI : void 0,
            "data-pad-repeat-wait": gI.awaitingPurchase || void 0,
            onClick: () => {
              if (XI && KI.current) {
                if (pI !== TI) return void vI(TI);
                vI(null)
              }
              AI.userInput || EI()
            },
            onPointerDown: II => {
              XI && (KI.current = (0, re.x)(II))
            },
            onPointerEnter: II => {
              XI && !(0, re.x)(II) && vI(TI)
            },
            onPointerLeave: II => {
              XI && !(0, re.x)(II) && vI((II => II === TI ? null : II))
            },
            style: {
              zIndex: Object.keys(gI.shopInfo[YI].items).length - RI
            },
            children: [gI.redDotInfo.itemHasRedDot(YI, II) && (0, cI.jsx)(OI.e, {
              top: "-6px",
              right: "-6px"
            }), AI.badge && (0, cI.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, cI.jsx)("div", {
                className: eI()("ShopBadgeMain", AI.badge.type),
                children: (0, cI.jsx)(Le.c, {
                  text: AI.badge.text
                })
              })
            }), (0, cI.jsx)("div", {
              className: "ShopItemLeft",
              children: AI.image && (0, cI.jsx)(ne, {
                item: AI,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, cI.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, cI.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, cI.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, cI.jsx)(Le.c, {
                    text: wI
                  })
                }), (0, cI.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, cI.jsx)(Le.c, {
                    text: AI.description
                  })
                })]
              }), AI.userInput && (0, cI.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: II => {
                  II.stopPropagation()
                },
                children: [(0, cI.jsx)(TO, {
                  item: AI,
                  currInput: zI,
                  updateInput: RI => {
                    ((II, RI, sI) => {
                      const WI = yM(II, RI),
                        QI = {
                          ...gI.userInputsPerItem
                        };
                      QI[WI] = sI, LI({
                        userInputsPerItem: QI
                      })
                    })(YI, II, RI)
                  },
                  onSubmit: II => {
                    EI(II)
                  }
                }), ("dropdown" !== AI.userInput.type || !AI.userInput.autoSubmit) && (0, cI.jsx)(lI.g, {
                  className: "ItemCostButton",
                  disabled: !qI && null !== zI,
                  onClick: () => {
                    EI()
                  },
                  children: (0, cI.jsx)(QO, {
                    item: AI,
                    cost: JI,
                    currencyAmounts: gI.currencyAmounts
                  })
                })]
              })]
            }), !AI.userInput && (0, cI.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, cI.jsx)(QO, {
                item: AI,
                cost: JI,
                currencyAmounts: gI.currencyAmounts
              })
            }), XI && pI === TI && (0, cI.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, cI.jsx)(Le.c, {
                text: wI
              }), (0, cI.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, cI.jsx)(Le.c, {
                  text: (0, Ke.d)("", XI.enchantments, XI.enchantmentData)
                })
              })]
            })]
          }, TI)
        },
        aI = function(II) {
          for (const RI in II)
            if (II[RI].smp) return !0;
          return !1
        }(gI.shopInfo),
        oI = Qg(gI.shopInfo, YI),
        PI = function(II, RI) {
          var sI;
          return !!RI && !(null === (sI = II[RI]) || void 0 === sI || !sI.loadout)
        }(gI.shopInfo, YI),
        yI = () => {
          (0, De.d)({
            page: (0, De.c)(),
            source: "shop"
          })
        },
        hI = (0, nM.q)(gI.shopInfo),
        IR = () => {
          var II, sI;
          return (0, cI.jsxs)(cI.Fragment, {
            children: [(null === (II = gI.shopInfo[YI]) || void 0 === II ? void 0 : II.description) && (0, cI.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, cI.jsx)(Le.c, {
                text: gI.shopInfo[YI].description
              })
            }), RI && (0, cI.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Be.j)(null === (sI = gI.shopInfo[YI]) || void 0 === sI ? void 0 : sI.items).map(((II, RI) => NI(II, RI)))
            })]
          })
        },
        RR = (0, cI.jsx)("div", {
          className: eI()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== gI.onBoughtInfo
          }),
          children: (0, cI.jsx)(Le.c, {
            text: AI.current
          })
        });
      return (0, cI.jsxs)(He.e, {
        className: "Menu ShopBody",
        show: RI,
        children: [hI && RI && gI.shopInfo[YI] && (0, cI.jsx)(aM, {
          shopInfo: gI.shopInfo,
          selectedCategoryKey: YI,
          selectCategory: tI,
          buy: DI,
          canAfford: uI,
          currencyAmounts: gI.currencyAmounts,
          awaitingPurchase: gI.awaitingPurchase,
          message: RR,
          renderCategoryRows: IR,
          manageLobby: TI ? yI : null
        }), 0 !== Object.keys(gI.shopInfo).length && !hI && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, cI.jsx)(JI, {
              items: eM(gI.shopInfo).map((II => {
                var RI;
                return II === WM ? {
                  id: II,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: II,
                  title: null !== (RI = gI.shopInfo[II].customTitle) && void 0 !== RI ? RI : II,
                  redDot: gI.redDotInfo.categoryHasRedDot(II)
                }
              })),
              link: TI ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: yI
              } : void 0,
              selectedItemId: PI ? WM : YI,
              onClick: II => {
                II !== WM ? tI(II) : PI || tI(QM(gI.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, me.d)(YI)
            }), (0, cI.jsx)("div", {
              className: "MenuSideBarFooter",
              children: gI.currencyAmounts && Object.keys(gI.currencyAmounts).map((II => {
                const sI = gI.currencyAmounts[II];
                return sI.hidden ? null : (0, cI.jsx)(oM, {
                  currency: II,
                  info: sI,
                  smaller: rI,
                  show: RI
                }, II)
              }))
            })]
          }), (0, cI.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [aI && (0, cI.jsx)(IM, {
              show: RI,
              shopInfo: gI.shopInfo,
              selectedCategoryKey: YI,
              buy: (II, RI, sI) => {
                DI(II, RI, sI)
              },
              canAfford: uI,
              message: gI.onBoughtInfo
            }), PI && RI && (0, cI.jsxs)(cI.Fragment, {
              children: [RR, (0, cI.jsx)(bM, {
                shopInfo: gI.shopInfo,
                selectedCategoryKey: YI,
                selectCategory: tI,
                buy: DI,
                canAfford: uI,
                currencyAmounts: gI.currencyAmounts
              })]
            }), null === oI && !PI && (0, cI.jsxs)(cI.Fragment, {
              children: [RR, (0, cI.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, cI.jsx)("div", {
                  className: "ShopItemsInner",
                  children: IR()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function QO(II) {
      let {
        item: RI,
        cost: sI,
        currencyAmounts: WI
      } = II;
      const QI = !isNaN(sI) && 0 !== sI && (0, Be.f)(WI, RI.currency);
      let TI = null;
      return RI.buyButtonText ? TI = RI.buyButtonText : QI ? (TI = sI, RI.sell && (TI = -1 * sI), TI = TI.toString()) : 0 === sI ? TI = "Free" : RI.isRewardedAd && (TI = "Watch ad"), (0, os.L)(TI) || " " === TI ? null : (0, cI.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [QI && (0, cI.jsx)("div", {
          style: {
            color: WI[RI.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, cI.jsx)(JM, {
            iconName: WI[RI.currency].icon
          })
        }), (0, cI.jsx)("div", {
          className: "BuyItemCost",
          children: (0, cI.jsx)(Le.c, {
            text: TI
          })
        })]
      })
    }

    function TO(II) {
      let {
        item: RI,
        currInput: sI,
        updateInput: QI,
        onSubmit: TI
      } = II;
      const {
        t: eI
      } = (0, MI.H)(), gI = (0, WI.useRef)(null);
      if ((0, WI.useEffect)((() => {
          const II = gI.current;
          II && II.value !== sI && document.activeElement !== II && (II.value = null !== sI && void 0 !== sI ? sI : "")
        }), [sI]), !RI.userInput) return null;
      let OI = RI.userInput;
      if (xI.featureFlags.sanitizeShopInput && "text" === RI.userInput.type && (OI = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === OI.type || "number" === OI.type) {
        var lI, AI;
        console.assert(void 0 !== sI, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(RI)}`);
        const II = "text" === OI.type && OI.wordCharsOnly;
        return (0, cI.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, cI.jsx)(vI.d, {
            className: "ShopItemUserInputText",
            placeholderText: eI(OI.placeholderText),
            defaultValue: sI,
            domRef: gI,
            onValueChange: (RI, sI) => {
              !0 === II && (RI = (0, IT.fb)(RI)), gI.current.value = RI, QI(RI)
            },
            onEnter: TI,
            type: OI.type
          }, (null !== (lI = OI.initialValue) && void 0 !== lI ? lI : "") + (null !== (AI = OI.placeholderText) && void 0 !== AI ? AI : ""))
        })
      }
      if ("dropdown" === OI.type) {
        console.assert(void 0 !== sI, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(RI)}`);
        const II = OI.autoSubmit;
        return (0, cI.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, cI.jsx)(As.b, {
            revealOnOpen: !0,
            options: OI.dropdownOptions.map((II => (0, ve.e)(II))),
            value: sI,
            onChange: RI => {
              let {
                value: sI
              } = RI;
              QI(sI), II && TI(sI)
            }
          })
        })
      }
      return "player" === OI.type ? (0, cI.jsx)(eO, {
        userInput: OI,
        currInput: sI,
        updateInput: QI
      }) : "color" === OI.type ? (0, cI.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, cI.jsx)("input", {
          type: "color",
          value: sI,
          onChange: II => {
            QI(II.target.value)
          }
        })
      }) : null
    }

    function eO(II) {
      let {
        userInput: RI,
        currInput: sI,
        updateInput: WI
      } = II;
      const QI = (0, zs.g)("players"),
        TI = (0, zs.g)("hiddenPlayerNames"),
        eI = (0, ve.h)(QI.ids, QI.localId, RI);
      return (0, cI.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, cI.jsx)(As.b, {
          revealOnOpen: !0,
          options: eI.map((II => {
            const {
              name: RI
            } = QI.byId[II];
            return {
              value: II,
              label: null === RI ? "" : (0, Fe.e)(RI, TI)
            }
          })),
          value: sI,
          onChange: II => {
            let {
              value: RI
            } = II;
            WI(RI)
          }
        })
      })
    }

    function gO(II) {
      let {
        ids: RI
      } = II;
      return RI
    }

    function MO(II) {
      let {
        localId: RI
      } = II;
      return RI
    }
    var OO = sI(2068);
    const lO = (0, sI(1779).l)((II => II.PadLobbyShortcuts)),
      AO = (0, WI.lazy)((() => Promise.resolve().then((() => sI(6187))).then((II => ({
        default: II.Lobbyleaderboard
      }))))),
      cO = (0, WI.lazy)((() => sI.e(284).then((() => sI(44670))).then((II => ({
        default: II.LobbyManageView
      })))));

    function zO(II) {
      let {
        show: RI
      } = II;
      return RI ? (0, cI.jsx)(JO, {}) : null
    }

    function JO() {
      const II = (0, Ve.d)();
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(lO, {}), (0, cI.jsxs)(WI.Suspense, {
          fallback: (0, cI.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, cI.jsx)(KI.b, {})
          }),
          children: [II && (0, cI.jsx)(cO, {
            leaderboard: (0, cI.jsx)(AO, {})
          }), !II && (0, cI.jsx)(AO, {})]
        })]
      })
    }
    var qO = sI(1969),
      XO = sI(3714),
      wO = sI(4842),
      EO = sI(1838),
      kO = sI(4788),
      bO = sI(4792),
      xO = sI(4943),
      SO = sI(3533);
    const HO = "storeRecentGiftRecipients",
      pO = new Map;

    function vO() {
      try {
        const II = Ls.j.getItem(HO);
        return Array.isArray(II) ? II.filter((II => "string" === typeof(null === II || void 0 === II ? void 0 : II.name) && II.name.length > 0)).map((II => ({
          name: II.name,
          cosmetics: II.cosmetics && "object" === typeof II.cosmetics ? II.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function KO(II, RI) {
      var sI;
      const [QI, TI] = (0, WI.useState)(""), [eI, gI] = (0, WI.useState)("search"), [MI, OI] = (0, WI.useState)(null), [lI, AI] = (0, WI.useState)(null), cI = (0, WI.useRef)(null), zI = (0, WI.useRef)(null);
      (0, WI.useEffect)((() => () => {
        cI.current && clearTimeout(cI.current)
      }), []), (0, WI.useEffect)((() => {
        RI || XI()
      }), [RI]);
      const JI = null !== (sI = null === MI || void 0 === MI ? void 0 : MI.name) && void 0 !== sI ? sI : null;

      function qI() {
        cI.current && (clearTimeout(cI.current), cI.current = null)
      }

      function XI() {
        qI(), TI(""), gI("search"), OI(null)
      }(0, WI.useEffect)((() => {
        if (null === JI || II === CI.NULL_USER_CONTEXT) return;
        const RI = JI.toLowerCase();
        if (RI === II.getPlayerName().toLowerCase()) return void AI({
          name: JI,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const sI = pO.get(RI);
        if (sI) return void AI({
          name: JI,
          result: sI
        });
        let WI = !1;
        return async function(II, RI) {
          try {
            const sI = await (0, CI.postJsonWithMetricsCookiesAndJsonResponse)(`${uR.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: RI
            }, {
              retries: 1
            }, II.getMetricsCookies());
            if ("boolean" !== typeof(null === sI || void 0 === sI ? void 0 : sI.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(sI)}`);
            return sI
          } catch (sI) {
            return console.error("Failed to look up gift recipient:", sI), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(II, JI).catch((II => (console.error("Gift recipient lookup failed:", II), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((II => {
          !0 !== II.giftRecipientFound && "store:giftRecipientLookupFailed" === II.giftRecipientError || pO.set(RI, II), WI || AI({
            name: JI,
            result: II
          })
        })), () => {
          WI = !0
        }
      }), [JI, II]);
      const wI = (0, WI.useMemo)((() => {
        const II = QI.trim();
        if (!II) return {
          status: "none"
        };
        if (!MI || MI.name !== II || (null === lI || void 0 === lI ? void 0 : lI.name) !== MI.name) return {
          status: "pending",
          name: II
        };
        const RI = lI.result;
        return !1 === RI.giftRecipientFound ? {
          status: "error",
          name: MI.name,
          error: RI.giftRecipientError
        } : {
          status: "found",
          name: RI.giftRecipientName,
          ownedPacks: RI.giftRecipientOwnedPacks,
          hasSuperRank: RI.giftRecipientHasSuperRank,
          isSubscriber: RI.giftRecipientIsSubscriber
        }
      }), [QI, MI, lI]);
      (0, WI.useEffect)((() => {
        "found" === wI.status && "typed" === (null === MI || void 0 === MI ? void 0 : MI.source) && zI.current !== wI.name && (zI.current = wI.name, (0, BR.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [wI, MI]);
      const EI = (null === lI || void 0 === lI ? void 0 : lI.name) === (null === MI || void 0 === MI ? void 0 : MI.name) ? null === lI || void 0 === lI ? void 0 : lI.result : null,
        kI = !0 === (null === EI || void 0 === EI ? void 0 : EI.giftRecipientFound) ? EI.giftRecipientCosmetics : null;
      return {
        query: QI,
        via: eI,
        recipient: wI,
        recipientCosmetics: kI,
        type: function(II) {
          TI(II), gI("search"), qI();
          const RI = II.trim();
          RI ? cI.current = setTimeout((() => {
            OI({
              name: RI,
              source: "typed"
            })
          }), 400) : OI(null)
        },
        choose: function(II, RI) {
          qI(), TI(II), gI("typed" === RI ? "search" : "prefilled" === RI ? "prefilled" : "suggestion"), OI({
            name: II,
            source: RI
          }), "typed" !== RI && "prefilled" !== RI && (0, BR.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: RI
          })
        },
        clear: XI,
        recordGift: function(II, RI) {
          ! function(II) {
            pO.delete(II.toLowerCase())
          }(II), AI((sI => {
            if (!sI || sI.name.toLowerCase() !== II.toLowerCase() || !0 !== sI.result.giftRecipientFound || "superRank" === RI) return sI;
            const WI = sI.result.giftRecipientOwnedPacks;
            return {
              ...sI,
              result: {
                ...sI.result,
                giftRecipientOwnedPacks: WI.includes(RI) ? WI : [...WI, RI]
              }
            }
          }))
        }
      }
    }
    var rO = sI(3526),
      dO = sI(6201),
      jO = sI(299),
      nO = sI(4369);
    const ZO = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var LO = sI(3467),
      CO = sI(724),
      FO = sI(3742),
      iO = sI(4161);

    function mO(II) {
      let {
        cosmetics: RI
      } = II;
      return (0, cI.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, cI.jsx)(FO.d, {
          cosmetics: RI
        })
      })
    }

    function VO(II, RI) {
      var sI, WI;
      const QI = null !== (sI = II.friend) && void 0 !== sI ? sI : {
        isError: !1,
        name: II.name,
        ranks: [],
        cosmetics: null !== (WI = II.cosmetics) && void 0 !== WI ? WI : {},
        nameColour: CO.c,
        location: {
          status: "noGamePlayed"
        }
      };
      return RI ? {
        ...QI,
        cosmetics: RI
      } : QI
    }

    function DO(II) {
      let {
        pending: RI
      } = II;
      return (0, cI.jsx)("span", {
        className: "StoreRecipientLoader",
        children: RI && (0, cI.jsx)(KI.b, {})
      })
    }

    function BO(II) {
      var RI;
      let {
        selfName: sI,
        giftRecipient: QI,
        suggestionsVersion: TI,
        pulseSignal: OI,
        disabled: AI
      } = II;
      const {
        t: zI
      } = (0, MI.H)(), JI = (0, SR.i)(), qI = (0, WI.useRef)(null), XI = (0, WI.useRef)(null), {
        query: wI,
        via: EI,
        recipient: kI,
        recipientCosmetics: bI
      } = QI, SI = (0, SO.n)(wI), HI = (0, WI.useMemo)((() => {
        const II = xI.featureFlags.useSocialFeatures ? JI.friends.filter((II => !II.isError)) : [];
        return (0, SO.j)({
          onlineFriends: (0, SR.d)(II),
          recentRecipients: vO(),
          friends: II,
          selfName: sI,
          max: 8
        })
      }), [JI.friends, sI, TI]), pI = wI.trim().toLowerCase(), KI = "search" !== EI && pI ? HI.find((II => II.name.toLowerCase() === pI)) : void 0, rI = KI && "prefilled" === EI ? [KI, ...HI.filter((II => II !== KI))] : HI, dI = "" !== pI && !KI, jI = dI ? wI : "", nI = rI.length > 0;
      (0, WI.useEffect)((() => {
        qI.current && qI.current.value !== jI && (qI.current.value = jI)
      }), [jI]), (0, WI.useEffect)((() => {
        qI.current && (qI.current.disabled = AI)
      }), [AI, OI]);
      const ZI = (0, WI.useRef)(0);

      function LI() {
        "self" !== SI && (0, BR.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), QI.clear()
      }

      function CI(II) {
        var RI, sI;
        if (AI) return;
        if (" " === II.key || "Enter" === II.key) return II.preventDefault(), void II.currentTarget.click();
        const WI = Array.from(null !== (RI = null === (sI = XI.current) || void 0 === sI ? void 0 : sI.querySelectorAll("[role=radio]")) && void 0 !== RI ? RI : []),
          QI = WI.indexOf(II.currentTarget);
        let TI;
        "ArrowRight" === II.key || "ArrowDown" === II.key ? TI = WI[(QI + 1) % WI.length] : "ArrowLeft" === II.key || "ArrowUp" === II.key ? TI = WI[(QI - 1 + WI.length) % WI.length] : "Home" === II.key ? TI = WI[0] : "End" === II.key && (TI = WI[WI.length - 1]), TI && (II.preventDefault(), TI.focus(), TI.click())
      }(0, WI.useEffect)((() => {
        var II;
        OI > ZI.current && !AI && (ZI.current = OI, null === (II = qI.current) || void 0 === II || II.focus())
      }), [OI, AI]);
      const FI = "self" === SI,
        iI = null !== (RI = null === KI || void 0 === KI ? void 0 : KI.name) && void 0 !== RI ? RI : null,
        mI = "error" === kI.status ? kI.error : null,
        VI = "store:giftRecipientLookupFailed" === mI;
      return (0, cI.jsxs)("div", {
        className: eI()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: AI,
          StoreRecipientStripNoChips: !nI
        }),
        children: [(0, cI.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: zI("store:buyingFor")
        }), (0, cI.jsxs)("div", {
          ref: XI,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": zI("store:whoIsItFor"),
          children: [(0, cI.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": FI,
            tabIndex: AI || !FI && null !== iI ? -1 : 0,
            className: eI()("StoreRecipientMe", {
              StoreRecipientChecked: FI
            }),
            onClick: () => {
              AI || LI()
            },
            onKeyDown: CI,
            children: [(0, cI.jsx)(gI.b, {
              name: "user"
            }), " ", zI("store:me")]
          }), nI && (0, cI.jsx)("div", {
            className: "StoreRecipientChips",
            children: rI.map((II => {
              const RI = II === KI;
              return (0, cI.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": RI,
                tabIndex: !AI && RI ? 0 : -1,
                title: II.name,
                className: eI()("StoreRecipientChip", {
                  StoreRecipientChecked: RI
                }),
                onClick: () => {
                  AI || function(II) {
                    "gift" !== SI && (0, BR.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), QI.choose(II.name, II.kind)
                  }(II)
                },
                onKeyDown: CI,
                children: (0, cI.jsx)(iO.e, {
                  playerSocialPreview: VO(II, RI ? bI : null),
                  opensProfileCard: !1,
                  isFriend: null !== II.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== II.friend,
                  status: null === II.friend ? null : void 0,
                  trailing: RI ? (0, cI.jsx)(DO, {
                    pending: "pending" === kI.status
                  }) : void 0
                })
              }, II.name)
            }))
          })]
        }), (0, cI.jsxs)("div", {
          className: eI()("StoreRecipientSearch", {
            StoreRecipientChecked: dI,
            StoreRecipientSearchPulse: OI > 0 && !dI,
            StoreRecipientSearchError: null !== mI && !VI
          }),
          onClick: () => {
            var II;
            null === (II = qI.current) || void 0 === II || II.focus()
          },
          children: [dI && "found" === kI.status && bI && (0, cI.jsx)(mO, {
            cosmetics: bI
          }), !(dI && "found" === kI.status && bI) && (0, cI.jsx)(gI.b, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, cI.jsx)(vI.d, {
            className: "StoreRecipientSearchInput",
            domRef: qI,
            placeholderText: zI("store:searchName"),
            defaultValue: jI,
            maxLength: BI.h,
            onValueChange: function(II) {
              "gift" !== SI && II.trim() && (0, BR.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), QI.type(II)
            },
            onEnter: () => {
              var II;
              const RI = null === (II = qI.current) || void 0 === II ? void 0 : II.value.trim();
              RI && QI.choose(RI, "typed")
            },
            blurOnEnter: !0
          }), dI && (0, cI.jsx)(DO, {
            pending: "pending" === kI.status
          }), dI && (0, cI.jsx)("div", {
            ...(0, lI._)({
              disabled: AI
            }),
            "aria-label": zI("store:clearRecipient"),
            title: zI("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: II => {
              II.stopPropagation(), AI || LI()
            },
            children: (0, cI.jsx)(gI.b, {
              name: "xmark"
            })
          })]
        }, OI), mI && (0, cI.jsx)("div", {
          className: eI()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: VI
          }),
          role: "status",
          children: zI(mI)
        })]
      })
    }
    var tO = sI(11294),
      fO = sI(1981),
      YO = sI(5556),
      UO = sI(5041),
      GO = sI(4365);

    function uO(II) {
      let {
        wearer: RI
      } = II;
      return (0, cI.jsx)(GO.c, {
        className: "HyperRankShowcase",
        wearer: RI,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var NO = sI(11288),
      aO = sI(3469);
    const oO = sI.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function PO() {
      (0, aO.i)(oO, {
        lowPriority: !1
      })
    }

    function yO() {
      const {
        t: II
      } = (0, MI.H)(), [RI, sI] = (0, WI.useState)("starting"), QI = (0, WI.useRef)(null), TI = (0, vs.b)(), eI = (0, WI.useRef)(null), OI = (0, WI.useCallback)((() => {
        const II = QI.current;
        null !== II.error && II.load();
        const RI = II.play();
        eI.current = RI, RI.catch((II => {
          (0, YO.c)("Failed to play Super Rank video", II), TI.current && eI.current === RI && sI("failed")
        }))
      }), [TI]);
      return (0, WI.useEffect)((() => {
        const II = QI.current;
        let RI;

        function sI() {
          clearTimeout(RI), RI = setTimeout(OI, 3e3)
        }
        return OI(), II.addEventListener("ended", sI), () => {
          clearTimeout(RI), II.removeEventListener("ended", sI)
        }
      }), [OI]), (0, cI.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, cI.jsx)("video", {
          ref: QI,
          src: `${uR.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: oO,
          muted: !0,
          playsInline: !0,
          controls: "playing" === RI,
          onPlaying: () => {
            sI("playing")
          },
          onError: () => {
            sI("failed")
          }
        }), ("failed" === RI || "loading" === RI) && (0, cI.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, cI.jsx)(lI.g, {
            ariaLabel: II("general:play"),
            loading: "loading" === RI,
            onClick: () => {
              sI("loading"), OI()
            },
            touchPressOn: "pointerup",
            children: (0, cI.jsx)(gI.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function hO(II) {
      let {
        tierId: RI,
        wearer: sI,
        onBack: WI,
        cta: QI,
        recipient: TI,
        afterCta: gI
      } = II;
      const {
        t: OI
      } = (0, MI.H)(), AI = "hyper" === (0, NI.k)(RI).look;
      return (0, cI.jsxs)("div", {
        className: eI()("StoreSuperRankDetail", {
          StoreHyperRankDetail: AI
        }),
        children: [(0, cI.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, cI.jsx)(lI.c, {
            className: "StoreDetailBackButton",
            onClick: WI,
            padBack: !0,
            children: OI("general:back")
          }), (0, cI.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, cI.jsx)(NI.d, {
              tierId: RI
            })
          }), TI]
        }), (0, cI.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [AI && (0, cI.jsx)(uO, {
            wearer: sI
          }), !AI && (0, cI.jsx)(yO, {}), (0, cI.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [AI && (0, cI.jsx)(NO.b, {}), !AI && (0, cI.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, cI.jsx)(UO.b, {
                tierId: RI
              })
            }), (0, cI.jsxs)("div", {
              className: "StoreTileActions",
              children: [QI, gI]
            })]
          })]
        })]
      })
    }
    var Il = sI(11278);

    function Rl() {
      const {
        t: II
      } = (0, MI.H)();
      return (0, cI.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, cI.jsxs)("li", {
          children: [(0, cI.jsx)(gI.b, {
            name: "check"
          }), (0, cI.jsx)(tO.g, {
            text: II("store:colourfulNames")
          })]
        }), (0, cI.jsxs)("li", {
          children: [(0, cI.jsx)(gI.b, {
            name: "check"
          }), II("store:perkCapes")]
        }), (0, cI.jsxs)("li", {
          children: [(0, cI.jsx)(gI.b, {
            name: "check"
          }), II("store:perkNoAdverts")]
        }), (0, cI.jsxs)("li", {
          children: [(0, cI.jsx)(gI.b, {
            name: "check"
          }), II("store:perkFriends", {
            count: (0, VR.b)(["super"])
          })]
        })]
      })
    }

    function sl(II, RI) {
      return 1 === RI ? II("store:oneDayLeft") : II("store:daysLeft", {
        days: RI
      })
    }

    function Wl(II) {
      let {
        daysLeft: RI,
        totalDays: sI,
        urgent: WI
      } = II;
      const {
        t: QI
      } = (0, MI.H)(), TI = sI > 0 ? Math.min(1, Math.max(.03, RI / sI)) : 1;
      return (0, cI.jsxs)("div", {
        className: eI()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: WI
        }),
        children: [(0, cI.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: sl(QI, RI)
        }), (0, cI.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, cI.jsx)("i", {
            style: {
              width: 100 * TI + "%"
            }
          })
        })]
      })
    }

    function Ql(II) {
      var RI;
      let {
        state: sI,
        urgent: QI,
        daysLeft: TI,
        totalDays: gI,
        recipientHasSuperRank: OI,
        busy: lI,
        highlight: AI,
        onOpen: zI,
        onAct: JI,
        onNeedRecipient: qI,
        wearer: XI,
        live: wI
      } = II;
      const {
        t: EI
      } = (0, MI.H)(), kI = Date.now(), bI = (0, NI.p)(kI), SI = "hyper" === bI.look, HI = SI ? void 0 : PO, pI = (0, tO.o)(sI), vI = (0, NI.r)(kI), {
        days: KI
      } = vI.product, rI = EI("store:recipientHasSuperRank", {
        giftDays: KI
      }), dI = null === (RI = mR("subscribed" === sI)) || void 0 === RI ? void 0 : RI.text, jI = SI && !pI && "subscribed" !== sI && "pending" !== sI && (0, lR.subscriptionsSold)() && !(0, xI.isMobileApp)(), [nI, ZI] = (0, WI.useState)(!0);
      return (0, cI.jsxs)("div", {
        className: eI()("StoreTile StoreSuperRankTile", {
          StoreTileGift: pI,
          StoreSuperRankTileUrgent: "recharge" === sI && QI,
          StoreSuperRankTileWithChip: OI,
          StoreSuperRankTileGiftReady: "gift" === sI,
          StoreHyperRankTile: SI
        }),
        ...(0, tO.m)(EI(bI.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: HI,
        onFocus: HI,
        onClick: zI,
        children: [SI && (0, cI.jsx)(GO.c, {
          className: "StoreHyperRankTileStage",
          wearer: XI,
          active: wI
        }), !SI && (0, cI.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${bI.artUrl})`
          }
        }), pI && (0, cI.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, cI.jsxs)("div", {
          className: "StoreTileContent",
          children: [OI && (0, cI.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: rI,
            children: rI
          }), (0, cI.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, cI.jsx)(NI.d, {
              tierId: (0, aI.g)(kI).id
            })
          }), pI && (0, cI.jsx)("div", {
            className: "StoreTilePitch",
            children: EI("store:giftPitch", {
              days: KI
            })
          }), "recharge" === sI && (0, cI.jsx)(Wl, {
            daysLeft: TI,
            totalDays: gI,
            urgent: QI
          }), dI && (0, cI.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, cI.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: dI
            })
          }), SI && (0, cI.jsx)(NO.d, {}), !SI && (0, cI.jsx)(Rl, {}), (0, cI.jsxs)("div", {
            className: "StoreTileActions",
            children: [jI && (0, cI.jsx)(Il.c, {
              onOfferedChange: ZI
            }), (0, fO.e)(vI.product.tierId, kI) && (0, cI.jsx)(tO.k, {
              state: sI,
              item: "superRank",
              price: vI.price,
              busy: lI,
              highlight: AI,
              secondary: jI && nI,
              onAct: JI,
              onNeedRecipient: qI
            }), "needsRecipient" === sI && (0, cI.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: EI("store:pickRecipientFirst")
            }), "recharge" === sI && QI && (0, cI.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === TI ? EI("store:endsInOneDay") : EI("store:endsInDays", {
                days: TI
              })
            })]
          })]
        })]
      })
    }
    var Tl = sI(1962),
      el = sI(1851),
      gl = sI(4393),
      Ml = sI(5538);

    function Ol() {
      return (0, cI.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var ll = sI(1848),
      Al = sI(1976),
      cl = sI(36667),
      zl = sI(4177);

    function Jl(II) {
      let {
        character: RI,
        drawn: sI,
        onDrawn: QI
      } = II;
      const TI = (0, WI.useRef)(null),
        gI = (0, cl.e)(RI);
      return (0, cI.jsx)("div", {
        className: eI()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: sI
        }),
        children: (0, cI.jsx)(WI.Suspense, {
          fallback: null,
          children: (0, cI.jsx)(zl.c, {
            ref: TI,
            framing: "store",
            turntableFromYaw: sI ? gI.yaw : null,
            onReady: () => {
              var II, sI;
              null === (II = TI.current) || void 0 === II || II.setOrbit(gI), null === (sI = TI.current) || void 0 === sI || sI.setAllCosmetics(Al.d[RI].cosmetics)
            },
            onDrawn: QI
          })
        })
      })
    }
    var ql = sI(5023),
      Xl = sI(4952),
      wl = sI(4961);
    const El = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      kl = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function bl(II) {
      var RI;
      let {
        tile: sI,
        design: QI,
        seasonPass: TI,
        canGoLive: OI,
        live: lI,
        busy: AI,
        highlight: zI,
        onLiveStart: JI,
        onLiveEnd: qI,
        onOpen: XI,
        onAct: wI,
        onNeedRecipient: EI
      } = II;
      const {
        t: kI
      } = (0, MI.H)(), {
        pack: bI,
        state: xI
      } = sI, SI = qO.e[bI], HI = (0, qO.h)(bI), pI = (0, LO.j)(bI), vI = kO.k[pI], KI = kl.has(pI), {
        tier: rI
      } = SI, dI = (0, wl.g)(bI), jI = "legendary" === rI || "mythic" === rI, nI = (0, WI.useRef)(null);
      (0, ll.c)(nI, "epic" === rI || jI || KI);
      const [ZI, LI] = (0, WI.useState)(!1);
      return !lI && ZI && LI(!1), (0, cI.jsxs)("div", {
        ref: nI,
        className: eI()("StoreCharacterCard", `StoreCharacterCard${QI}`, El[rI], {
          StoreCharacterCardOwned: "owned" === xI || "recipientOwns" === xI,
          StoreCharacterCardGift: (0, tO.o)(xI),
          StoreCharacterCardItem: void 0 === HI
        }),
        onPointerMove: II => {
          "mouse" !== II.pointerType || 0 === II.movementX && 0 === II.movementY || !OI || lI || void 0 === HI || JI()
        },
        onPointerLeave: qI,
        children: [(0, cI.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: vI && (0, cI.jsx)(vI, {
            simple: !0
          })
        }), jI && (0, cI.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, cI.jsxs)(DI.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Tl.f)({
            kind: "pack",
            pack: bI
          }, Date.now()),
          "data-store-item": bI,
          onClick: II => {
            (0, el.d)(II) && (II.preventDefault(), XI())
          },
          children: [(0, cI.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, cI.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, cI.jsx)("div", {
              className: eI()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: ZI
              }),
              style: {
                backgroundImage: `url(${(0,LO.u)(bI)})`
              }
            }), lI && void 0 !== HI && (0, cI.jsx)(Jl, {
              character: HI,
              drawn: ZI,
              onDrawn: () => {
                LI(!0)
              }
            })]
          }), (0, cI.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (RI = SI.displayName) && void 0 !== RI ? RI : bI
          }), (0, cI.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, cI.jsx)(ql.d, {
              tier: rI
            }), dI && (0, cI.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, cI.jsx)(gI.b, {
                name: "film"
              }), kI("packPerks:badgeAnimated")]
            }), null !== TI && (0, gl.z)(TI, bI) && (0, cI.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: kI("store:inBlockPass", {
                emoji: TI.emoji
              })
            })]
          })]
        }), (0, cI.jsx)("div", {
          className: "StoreCharacterScrim"
        }), KI && (0, cI.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, cI.jsx)(Ol, {})
        }), (0, cI.jsx)(Xl.c, {
          pack: bI,
          iconOnly: !0,
          className: eI()({
            PackAnimatedBadgeBelowOwned: "owned" === xI
          })
        }), "owned" === xI && (0, cI.jsx)("span", {
          className: "StoreCharacterOwned",
          title: kI("general:owned"),
          "aria-label": kI("general:owned"),
          children: (0, cI.jsx)(gI.b, {
            name: "check"
          })
        }), (0, cI.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, cI.jsx)(tO.k, {
            state: xI,
            item: bI,
            price: (0, XO.f)(bI),
            busy: AI,
            highlight: zI,
            onAct: wI,
            onNeedRecipient: EI
          })
        })]
      })
    }

    function xl(II) {
      let {
        tiles: RI,
        busy: sI,
        highlightItem: QI,
        onOpen: TI,
        onAct: eI,
        onNeedRecipient: gI,
        livePack: MI,
        setLivePack: OI
      } = II;
      const lI = (0, Ml.r)("storeCharacterCardFoil"),
        AI = (0, Ml.r)("storeCharacterCardSpotlight"),
        zI = lI ? "Foil" : AI ? "Spotlight" : "Showcase",
        [JI] = (0, WI.useState)(nO.i),
        qI = (0, Ae.f)(Date.now());
      return (0, cI.jsx)("div", {
        className: "StoreCharacterGrid",
        children: RI.map((II => (0, cI.jsx)(bl, {
          tile: II,
          design: zI,
          seasonPass: qI,
          canGoLive: !JI,
          live: MI === II.pack,
          busy: sI,
          highlight: QI === II.pack,
          onLiveStart: () => {
            OI(II.pack)
          },
          onLiveEnd: () => {
            OI((RI => RI === II.pack ? null : RI))
          },
          onOpen: () => {
            TI(II.pack)
          },
          onAct: () => {
            eI(II.pack)
          },
          onNeedRecipient: gI
        }, II.pack)))
      })
    }
    var Sl = sI(36677);

    function Hl(II) {
      let {
        title: RI
      } = II;
      return (0, cI.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, cI.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: RI
        })
      })
    }

    function pl(II) {
      let {
        mountAtOnce: RI,
        children: sI
      } = II;
      const QI = (0, WI.useRef)(null),
        [TI, eI] = (0, WI.useState)(RI),
        gI = (0, Sl.b)();
      return (0, WI.useLayoutEffect)((() => {
        const II = QI.current;
        II && II.getBoundingClientRect().top < II.parentElement.getBoundingClientRect().bottom && eI(!0)
      }), []), TI || gI ? (0, cI.jsx)(cI.Fragment, {
        children: sI
      }) : (0, cI.jsx)("div", {
        ref: QI
      })
    }

    function vl(II) {
      let {
        layout: RI,
        mountAtOnce: sI,
        bundleGift: QI,
        superRankTotalDays: TI,
        busy: eI,
        highlightItem: gI,
        onOpen: OI,
        onAct: lI,
        onNeedRecipient: AI,
        dailyDropTile: zI,
        dealBanner: JI,
        rankWearer: qI
      } = II;
      const {
        t: XI
      } = (0, MI.H)(), wI = RI.packs.filter((II => void 0 === (0, qO.h)(II.pack) && !(0, qO.m)(II.pack))), EI = RI.packs.filter((II => void 0 !== (0, qO.h)(II.pack))), kI = RI.packs.filter((II => (0, qO.m)(II.pack))), [bI, xI] = (0, WI.useState)(null), SI = null === bI;
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(ZR.c, {
          className: "StoreSuperGems",
          gift: QI,
          highlightSku: gI,
          leadingTile: zI,
          afterLeadingTile: JI
        }), null !== RI.superRank && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)(Hl, {
            title: XI("store:rank")
          }), (0, cI.jsx)(Ql, {
            state: RI.superRank.state,
            urgent: RI.superRank.urgent,
            daysLeft: RI.superRankDaysLeft,
            totalDays: TI,
            recipientHasSuperRank: RI.recipientHasSuperRank,
            wearer: qI,
            live: SI,
            busy: eI,
            highlight: "superRank" === gI,
            onOpen: () => {
              OI("superRank")
            },
            onAct: () => {
              lI("superRank")
            },
            onNeedRecipient: AI
          })]
        }), (0, cI.jsxs)(pl, {
          mountAtOnce: sI,
          children: [(0, cI.jsx)(Hl, {
            title: XI("store:bundles")
          }), (0, cI.jsx)("div", {
            className: "StorePackGrid",
            children: wI.map((II => (0, cI.jsx)(tO.c, {
              pack: II.pack,
              state: II.state,
              busy: eI,
              onOpen: () => {
                OI(II.pack)
              },
              onAct: () => {
                lI(II.pack)
              },
              onNeedRecipient: AI
            }, II.pack)))
          }), (0, cI.jsxs)(pl, {
            mountAtOnce: sI,
            children: [(0, cI.jsx)(Hl, {
              title: XI("store:characters")
            }), (0, cI.jsx)(xl, {
              tiles: EI,
              busy: eI,
              highlightItem: gI,
              onOpen: OI,
              onAct: lI,
              onNeedRecipient: AI,
              livePack: bI,
              setLivePack: xI
            }), kI.length > 0 && (0, cI.jsxs)(cI.Fragment, {
              children: [(0, cI.jsx)(Hl, {
                title: XI("store:premiumItems")
              }), (0, cI.jsx)(xl, {
                tiles: kI,
                busy: eI,
                highlightItem: gI,
                onOpen: OI,
                onAct: lI,
                onNeedRecipient: AI,
                livePack: bI,
                setLivePack: xI
              })]
            })]
          })]
        })]
      })
    }

    function Kl(II) {
      let {
        giftName: RI,
        onChooseRecipient: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return RI ? (0, cI.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: WI("store:giftFor", {
          name: RI
        }),
        children: [SO.d, " ", WI("store:giftFor", {
          name: RI
        })]
      }) : (0, cI.jsxs)("div", {
        ...(0, lI._)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: sI,
        children: [SO.d, " ", WI("store:chooseRecipient")]
      })
    }

    function rl(II) {
      return (0, aI.e)(Date.now()) ? (0, cI.jsx)(jl, {
        ...II
      }) : (0, cI.jsx)(dl, {
        ...II
      })
    }

    function dl(II) {
      let {
        state: RI,
        wearer: sI,
        mode: WI,
        giftName: QI,
        busy: TI,
        highlight: eI,
        purchaseError: gI,
        onBack: OI,
        onChooseRecipient: lI,
        onAct: AI
      } = II;
      const {
        t: zI
      } = (0, MI.H)(), JI = mR("gift" !== WI);
      return (0, cI.jsx)(hO, {
        tierId: uI.l.id,
        wearer: sI,
        onBack: OI,
        recipient: "gift" === WI && (0, cI.jsx)(Kl, {
          giftName: QI,
          onChooseRecipient: lI
        }),
        cta: (0, cI.jsx)(tO.k, {
          state: RI,
          item: "superRank",
          price: (0, NI.r)(Date.now()).price,
          busy: TI,
          highlight: eI,
          onAct: AI,
          onNeedRecipient: lI
        }),
        afterCta: (0, cI.jsxs)(cI.Fragment, {
          children: [JI && (0, cI.jsx)("span", {
            className: "StoreTileNote",
            children: JI.text
          }), (null === JI || void 0 === JI ? void 0 : JI.manageUrl) && (0, cI.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: JI.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: zI("payments:manageSubscription")
          }), gI && (0, cI.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: zI(gI)
          })]
        })
      })
    }

    function jl(II) {
      let {
        state: RI,
        daysLeft: sI,
        wearer: QI,
        mode: TI,
        giftName: eI,
        busy: gI,
        highlight: OI,
        purchaseError: lI,
        onBack: AI,
        onChooseRecipient: zI,
        onAct: JI
      } = II;
      const {
        t: qI
      } = (0, MI.H)(), XI = Date.now(), wI = "gift" !== TI, EI = wI && "subscribed" === RI, kI = wI && !EI && "pending" !== RI && (0, lR.subscriptionsSold)(), [bI, xI] = (0, WI.useState)(!0);
      return (0, cI.jsx)(hO, {
        tierId: uI.d.id,
        wearer: QI,
        onBack: AI,
        recipient: !wI && (0, cI.jsx)(Kl, {
          giftName: eI,
          onChooseRecipient: zI
        }),
        cta: (0, cI.jsxs)(cI.Fragment, {
          children: ["recharge" === RI && sI > 0 && (0, cI.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: sl(qI, sI)
          }), kI && (0, cI.jsx)(Il.c, {
            onOfferedChange: xI
          }), wI && (0, cI.jsx)(CR, {
            showing: !0
          }), !EI && (0, fO.e)(uI.d.id, XI) && (0, cI.jsx)(tO.k, {
            state: RI,
            item: "superRank",
            price: (0, NI.r)(XI).price,
            busy: gI,
            highlight: OI,
            secondary: kI && bI,
            onAct: JI,
            onNeedRecipient: zI
          })]
        }),
        afterCta: lI && (0, cI.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: qI(lI)
        })
      })
    }
    var nl = sI(4995);
    var Zl = sI(4061);

    function Ll(II) {
      let {
        state: RI,
        view: sI,
        claiming: QI,
        onOpen: TI
      } = II;
      const {
        t: gI
      } = (0, MI.H)(), AI = (0, WI.useRef)(null), zI = "ready" === sI.kind;
      return (0, ll.c)(AI, zI), (0, cI.jsxs)("div", {
        ref: AI,
        className: eI()("DailyDropTile", {
          DailyDropTileReady: zI
        }),
        children: [zI && (0, cI.jsx)(OI.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, cI.jsx)("div", {
          className: "DailyDropTileTitle",
          children: gI("dailyDrop:name")
        }), (0, cI.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, cI.jsx)(Zl.d, {
            className: "DailyDropTileBlock"
          }), (0, cI.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, cI.jsx)("span", {
              children: gI("dailyDrop:basicItems")
            }), " ", (0, cI.jsx)("span", {
              children: gI("dailyDrop:collected", {
                count: RI.collected.length,
                total: RI.total
              })
            })]
          })]
        }), "ready" === sI.kind && (0, cI.jsx)(lI.s, {
          className: "DailyDropTileOpen",
          onClick: TI,
          loading: QI,
          children: gI("dailyDrop:open")
        }), "waiting" === sI.kind && (0, cI.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: gI("dailyDrop:nextIn", {
            count: sI.hours
          })
        })]
      })
    }
    var Cl = sI(3506),
      Fl = sI(2726);
    const il = Math.PI / 180;

    function ml(II) {
      return II / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Vl(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const WI = (II / (2 * Math.PI / sI) % sI + sI) % sI;
      let QI = null,
        TI = 1 / 0;
      for (let eI = 0; eI < sI; eI++) {
        if (!RI[eI]) continue;
        const II = Math.abs(eI - WI),
          gI = Math.min(II, sI - II);
        gI < TI && (QI = eI, TI = gI)
      }
      return QI
    }

    function Dl(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const WI = Vl(II, RI, sI);
      if (null === WI) return II;
      const QI = ml(WI, sI) - II;
      return II + QI - 2 * Math.PI * Math.round(QI / (2 * Math.PI))
    }
    const Bl = 32;

    function tl(II) {
      if (0 === II.width || 0 === II.height) return !0;
      const RI = document.createElement("canvas");
      RI.width = Bl, RI.height = Bl;
      const sI = RI.getContext("2d", {
        willReadFrequently: !0
      });
      if (!sI) return !0;
      sI.drawImage(II, 0, 0, Bl, Bl);
      const {
        data: WI
      } = sI.getImageData(0, 0, Bl, Bl);
      for (let QI = 3; QI < WI.length; QI += 4)
        if (WI[QI] > 0) return !1;
      return !0
    }

    function fl(II) {
      II.width = 0, II.height = 0
    }

    function Yl() {
      return "hidden" === document.visibilityState
    }
    async function Ul(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Yl() ? new Promise((II => {
          const RI = () => {
            Yl() || (document.removeEventListener("visibilitychange", RI), II())
          };
          document.addEventListener("visibilitychange", RI)
        })) : Promise.resolve());
        const sI = Math.min(RI(), 1e3);
        if (sI <= 0) return null;
        const WI = await II.captureFrame(sI);
        if (null !== WI || !Yl()) return null !== WI && tl(WI) ? (fl(WI), null) : WI
      }
    }
    async function Gl(II, RI) {
      const sI = performance.now();
      let WI = 0,
        QI = Yl() ? sI : null;
      const TI = () => {
          Yl() ? QI ??= performance.now() : null !== QI && (WI += performance.now() - QI, QI = null)
        },
        eI = () => {
          const II = performance.now();
          return 3e3 - (II - sI - WI - (null === QI ? 0 : II - QI))
        };
      document.addEventListener("visibilitychange", TI);
      try {
        let sI = await Ul(II);
        for (; null === sI && RI() && eI() > 0;) sI = await Ul(II, eI);
        return sI
      } finally {
        document.removeEventListener("visibilitychange", TI)
      }
    }

    function ul(II) {
      let {
        cosmetics: RI
      } = II;
      return (0, cI.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, cI.jsx)(FO.d, {
          cosmetics: RI
        })
      })
    }

    function Nl(II) {
      let {
        worn: RI,
        vI: sI,
        KI: QI,
        prompting: TI,
        className: OI
      } = II;
      const {
        t: lI
      } = (0, MI.H)(), AI = (0, WI.useRef)(null), [zI, JI] = (0, WI.useState)(null), [qI, XI] = (0, WI.useState)(!1), [wI, EI] = (0, WI.useState)(!1), kI = (0, WI.useRef)([]), bI = (0, WI.useRef)(null), xI = (0, WI.useRef)(0), SI = (0, WI.useRef)(null), HI = (0, WI.useRef)(!0), pI = (0, WI.useCallback)((() => {
        const II = bI.current,
          RI = kI.current,
          sI = Vl(xI.current, RI),
          WI = null === sI ? null : RI[sI],
          QI = null === II || void 0 === II ? void 0 : II.getContext("2d");
        II && WI && QI && (II.width === WI.width && II.height === WI.height || (II.width = WI.width, II.height = WI.height), QI.clearRect(0, 0, II.width, II.height), QI.drawImage(WI, 0, 0))
      }), []);
      async function vI(II, RI) {
        const sI = performance.now(),
          WI = () => AI.current === II;
        let QI = 0;
        for (const TI of function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const RI = [],
              sI = new Set;
            for (let WI = II / 2; WI >= 1 && Number.isInteger(WI); WI /= 2)
              for (let QI = 0; QI < II; QI += WI) sI.has(QI) || (sI.add(QI), RI.push(QI));
            for (let WI = 0; WI < II; WI++) sI.has(WI) || RI.push(WI);
            return RI
          }()) {
          if (!WI()) break;
          II.turnCamera(ml(TI));
          const sI = 0 === TI ? await Gl(RI, WI) : await Ul(RI);
          if (!WI()) {
            null !== sI && fl(sI);
            break
          }
          if (null !== sI) kI.current[TI] = sI, QI++, 0 === TI && JI("stills");
          else if (0 === TI) break
        }
        QI > 0 && console.info(`Lucky Skin Block's Before: ${QI} stills in ${Math.round(performance.now()-sI)} ms`)
      }

      function rI(II) {
        var RI, sI;
        (null === (RI = SI.current) || void 0 === RI ? void 0 : RI.pointerId) === II.pointerId && (SI.current = null, HI.current || (xI.current = Dl(xI.current, kI.current), pI(), null === (sI = AI.current) || void 0 === sI || sI.turnCamera(xI.current)))
      }(0, WI.useEffect)((() => {
        "stills" === zI && pI()
      }), [zI, pI]), (0, WI.useEffect)((() => () => {
        for (const II of kI.current) II && fl(II);
        kI.current = []
      }), []);
      const dI = TI && !wI,
        jI = dI ? {
          onPointerDown: II => {
            null === SI.current && (II.currentTarget.setPointerCapture(II.pointerId), SI.current = {
              pointerId: II.pointerId,
              startX: II.clientX,
              startTurn: xI.current
            })
          },
          onPointerMove: II => {
            const RI = SI.current;
            var sI;
            null !== RI && RI.pointerId === II.pointerId && (xI.current = RI.startTurn - (II.clientX - RI.startX) * il, pI(), HI.current || null === (sI = AI.current) || void 0 === sI || sI.turnCamera(xI.current))
          },
          onPointerUp: rI,
          onPointerCancel: rI
        } : {};
      return (0, cI.jsxs)("div", {
        className: eI()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: dI
        }, OI),
        children: [(0, cI.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, cI.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...jI,
            children: ["stills" === zI && (0, cI.jsx)("canvas", {
              ref: bI,
              className: "DailyDropRevealBeforeStill"
            }), "head" === zI && (0, cI.jsx)(ul, {
              cosmetics: RI
            }), null === zI && (0, cI.jsx)(KI.b, {})]
          }), (0, cI.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: lI("dailyDrop:before")
          })]
        }), (0, cI.jsx)(gI.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, cI.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, cI.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, cI.jsx)("div", {
              className: eI()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: qI
              }),
              children: (0, cI.jsx)(WI.Suspense, {
                fallback: null,
                children: (0, cI.jsx)(zl.c, {
                  onNoWebGl: () => {
                    JI("head"), EI(!0)
                  },
                  ref: AI,
                  onReady: () => {
                    var II, sI;
                    null === (II = AI.current) || void 0 === II || II.resetCamera(), null === (sI = AI.current) || void 0 === sI || sI.setAllCosmetics(RI)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const II = AI.current;
                        if (!II) return;
                        const RI = II.getDevTools();
                        try {
                          RI && await vI(II, RI)
                        } catch (TI) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", TI)
                        } finally {
                          HI.current = !1
                        }
                        if (AI.current !== II) return;
                        kI.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, ds.o)("daily_drop.before_head", "no_front_still"), JI("head")), null === SI.current && (xI.current = Dl(xI.current, kI.current)), II.turnCamera(xI.current), pI(), II.updateCosmetic(sI, QI);
                        const WI = new Promise((II => {
                          setTimeout(II, 1e4)
                        }));
                        await Promise.race([II.ensureReadyForCapture(sI), WI]).catch((II => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", II)
                        })), AI.current === II && XI(!0)
                      }()
                    }))
                  }
                })
              })
            }), wI && (Rg.K.includes(sI) ? (0, cI.jsx)(ul, {
              cosmetics: {
                ...RI,
                [sI]: QI
              }
            }) : (0, cI.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Cl.m)(sI,QI).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !qI && !wI && (0, cI.jsx)(KI.b, {}), (0, cI.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...jI
            })]
          }), (0, cI.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: lI("dailyDrop:after")
          })]
        })]
      })
    }
    const al = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      ol = {
        opening: 900,
        shrinking: 700
      };

    function Pl(II) {
      let {
        drop: RI,
        onClose: sI
      } = II;
      const {
        t: QI
      } = (0, MI.H)(), {
        userContext: TI
      } = (0, EI.b)(), {
        state: OI,
        view: AI
      } = (0, ds.r)(), [zI, JI] = (0, WI.useState)("closed"), [qI] = (0, WI.useState)((() => ({
        ...TI.getPlayerCosmetics()
      }))), [XI] = (0, WI.useState)((() => (0, ds.f)(RI, qI))), [wI, kI] = (0, WI.useState)(!1), [bI, xI] = (0, WI.useState)(!1), [SI] = (0, WI.useState)((() => null === OI ? Promise.resolve(null) : Fs(OI))), [HI, pI] = (0, WI.useState)(null), vI = (0, vs.b)(), {
        gameState: KI
      } = (0, dI.n)(["gameState"]);
      async function rI() {
        const II = await SI;
        vI.current && (null === II ? (sI(), async function(II) {
          let RI = null;
          try {
            const sI = await Cs();
            null === II || II.remindersOn || null !== Ls.j.getItem(sI) || (RI = sI)
          } catch (WI) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", WI)
          }
          if (null === RI) return void await (0, ns.k)("dailyDrop");
          const sI = RI;
          await (0, ns.k)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Ls.j.setItem(sI, !0), ms(null)
            }
          })
        }(OI)) : ((0, ns.e)(), pI(II), JI("remind")))
      }

      function jI(II) {
        null !== HI && function(II, RI) {
          Ls.j.setItem(II.askedKey, !0), (0, ps.j)(), (0, ds.o)("daily_drop.remind", RI ? "yes" : "no"), RI && ms(II.requester)
        }(HI, II), sI()
      }(0, WI.useEffect)((() => {
        (0, ds.o)("daily_drop.reveal_step", zI)
      }), [zI]), (0, WI.useEffect)((() => {
        const II = ol[zI];
        if (void 0 === II) return;
        const RI = setTimeout((() => {
          JI(al[zI])
        }), II);
        return () => {
          clearTimeout(RI)
        }
      }), [zI]);
      const nI = QI(`dailyDrop:kind_${XI.vI}`),
        ZI = OI && QI("dailyDrop:collected", {
          count: OI.collected.length,
          total: OI.total
        }),
        LI = "revealed" === zI || "shrinking" === zI,
        CI = "equip" !== zI && "remind" !== zI;
      return (0, cI.jsx)(Se.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === zI ? () => {
          jI(!1)
        } : sI,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, cI.jsxs)("div", {
          className: eI()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === zI,
            DailyDropRevealShrinking: "shrinking" === zI,
            DailyDropRevealFiguresShown: "shrinking" === zI || "equip" === zI || "remind" === zI
          }),
          children: [(0, cI.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, cI.jsx)(Nl, {
              className: "DailyDropRevealStageFigures",
              worn: qI,
              vI: XI.vI,
              KI: XI.KI,
              prompting: !CI
            }), ("closed" === zI || "opening" === zI) && (0, cI.jsx)(Zl.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === zI
            }), LI && (0, cI.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, cI.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Cl.m)(XI.vI,XI.KI).previewTex}.png`,
                alt: nI,
                draggable: !1
              })
            })]
          }), CI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, cI.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: LI ? nI : QI("dailyDrop:name")
              }), "closed" === zI && (0, cI.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: QI("dailyDrop:tapToOpen")
              }), "revealed" === zI && (0, cI.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: QI("dailyDrop:tapToContinue")
              })]
            }), (0, cI.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": QI("closed" === zI ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                JI(al[zI])
              }
            })]
          }), "equip" === zI && (0, cI.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, cI.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: nI
            }), (0, cI.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: QI("dailyDrop:equipQuestion")
            }), (0, cI.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, cI.jsx)(lI.g, {
                className: "DailyDropRevealButton",
                disabled: wI,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, ds.o)("daily_drop.not_now", RI), rI()
                },
                children: QI("dailyDrop:notNow")
              }), (0, cI.jsx)(lI.g, {
                className: "DailyDropRevealButton",
                loading: wI,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, ds.o)("daily_drop.equip", RI), kI(!0), xI(!1);
                    try {
                      await (0, ds.e)(TI, XI.vI, XI.KI)
                    } catch (II) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", II), kI(!1), void xI(!0)
                    }
                    await rI()
                  }()
                },
                children: QI("dailyDrop:equip")
              })]
            }), bI && (0, cI.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: QI("dailyDrop:equipFailed")
            }), !(0, dI.d)(KI) && (0, cI.jsxs)(Fl.e, {
              disabled: wI,
              onClick: () => {
                var II;
                (0, ds.o)("daily_drop.customise", RI), II = XI.vI, Ps.m.QA(qe, II), dI.b.set({
                  openEverythingMenuName: aR.p.CUSTOMISATION
                }), sI()
              },
              children: [QI("dailyDrop:customise"), " ", (0, cI.jsx)(gI.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), ZI && (0, cI.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [ZI, "waiting" === (null === AI || void 0 === AI ? void 0 : AI.kind) && ` \xb7 ${QI("dailyDrop:nextInInline",{count:AI.hours})}`]
            })]
          }), "remind" === zI && (0, cI.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, cI.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: QI("dailyDrop:remindTitle")
            }), (0, cI.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: QI("dailyDrop:remindSubtitle")
            }), (0, cI.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, cI.jsx)(lI.g, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  jI(!1)
                },
                children: QI("dailyDrop:remindNo")
              }), (0, cI.jsx)(lI.s, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  jI(!0)
                },
                children: QI("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function yl(II, RI) {
      const {
        t: sI
      } = (0, MI.H)(), QI = function(II, RI) {
        const {
          state: sI,
          view: QI
        } = (0, ds.r)(), [TI, eI] = (0, WI.useState)(!1), [gI, MI] = (0, WI.useState)(!1), [OI, lI] = (0, WI.useState)(null), AI = (0, WI.useRef)(null), cI = (0, WI.useRef)(!1), zI = RI && "ready" === (null === QI || void 0 === QI ? void 0 : QI.kind);
        (0, WI.useEffect)((() => {
          II ? zI && !cI.current && (cI.current = !0, (0, ds.o)("daily_drop.shown", "tile")) : cI.current = !1
        }), [II, zI]), (0, WI.useEffect)((() => {
          II || (wI(), MI(!1))
        }), [II]);
        const JI = II && null === OI && !(0, ds.n)(QI);
        (0, WI.useEffect)((() => {
          JI && dI.b.set({
            openEverythingMenuName: aR.p.CUSTOMISATION
          })
        }), [JI]);
        const qI = (0, WI.useRef)(!1),
          XI = (0, WI.useRef)(II);

        function wI() {
          null !== AI.current && (AI.current = null, lI(null))
        }
        return XI.current = II, {
          state: sI,
          view: QI,
          claiming: TI,
          claimFailed: gI,
          reveal: OI,
          open: async function() {
            if (!qI.current) {
              qI.current = !0, eI(!0), MI(!1);
              try {
                const {
                  state: II,
                  drop: RI
                } = await (0, ds.d)();
                if (null === II || null === RI) return;
                if (!XI.current) return;
                (0, ds.o)("daily_drop.open", RI), AI.current = {
                  state: II,
                  drop: RI
                }, lI(AI.current)
              } catch (II) {
                console.error("Failed to claim the Lucky Skin Block", II), XI.current && MI(!0)
              } finally {
                qI.current = !1, eI(!1)
              }
            }
          },
          closeReveal: wI
        }
      }(II, RI);
      return {
        shown: (0, ds.n)(QI.view) || null !== QI.reveal,
        tile: QI.state && QI.view && (0, cI.jsx)(Ll, {
          state: QI.state,
          view: QI.view,
          claiming: QI.claiming,
          onOpen: QI.open
        }),
        claimFailed: QI.claimFailed && (0, cI.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: sI("dailyDrop:claimFailed")
        }),
        reveal: QI.reveal && (0, cI.jsx)(Pl, {
          drop: QI.reveal.drop,
          onClose: QI.closeReveal
        })
      }
    }

    function hl(II) {
      let {
        show: RI
      } = II;
      const sI = yl(RI, RI);
      return (0, FR.J)(RI && sI.shown, (0, FR.N)(), (II => {
        (0, ds.o)("daily_drop.store_only_open", II)
      })), RI && sI.shown ? (0, cI.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [sI.claimFailed, sI.tile && (0, cI.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: sI.tile
        }), sI.reveal]
      }) : null
    }
    var IA = sI(4074),
      RA = sI(4865),
      sA = sI(36683),
      WA = sI(36694);

    function QA(II) {
      let {
        view: RI,
        highlight: sI,
        scrollSignal: QI,
        onScrolledIntoView: TI
      } = II;
      const {
        t: eI
      } = (0, MI.H)(), {
        purchaseUnderWay: gI,
        notice: OI,
        needsLogin: lI,
        buyPack: AI
      } = (0, WA.d)("banner");
      (0, IA.O)(RI.arm, "banner");
      const zI = (0, WI.useRef)(null);
      return (0, WI.useEffect)((() => {
        var II;
        QI > 0 && (null === (II = zI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }), TI())
      }), [QI]), (0, cI.jsxs)("div", {
        ref: zI,
        className: "NewPlayerDealBanner",
        children: [(0, cI.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, cI.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: eI("newPlayerDeal:title")
          }), (0, cI.jsx)(sA.b, {
            endsAt: RI.endsAt
          })]
        }), (0, cI.jsx)(sA.e, {
          view: RI,
          needsLogin: lI,
          busy: gI,
          highlight: sI,
          onBuy: II => {
            AI(RI, II)
          }
        }), (0, cI.jsx)(RA.f, {
          notice: OI,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    sI(36690);
    var TA = sI(3807),
      eA = sI(4078);

    function gA(II) {
      let {
        wallet: RI,
        close: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return (0, cI.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, cI.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, cI.jsx)("span", {
            children: WI("newPlayerDeal:giftable")
          }), (0, cI.jsx)(TA.c, {
            amount: (0, WR.getGiftableBalance)(RI)
          }), (0, cI.jsx)("span", {
            children: WI("newPlayerDeal:ungiftable")
          }), (0, cI.jsx)(TA.c, {
            amount: RI.ungiftable
          })]
        }), (0, cI.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: WI("newPlayerDeal:ungiftableWhy")
        }), (0, cI.jsx)(lI.s, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: sI,
          children: WI("general:ok")
        })]
      })
    }

    function MA(II) {
      sR.NotificationProvider.showCustomPopup({
        body: RI => (0, cI.jsx)(gA, {
          wallet: II,
          close: RI
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const OA = {
      kind: "board"
    };
    let lA = !1;

    function AA(II) {
      return "found" === II.status || "error" === II.status && "store:giftRecipientLookupFailed" === II.error ? II.name : null
    }(0, FR.C)(KR.prefetchBillingOfferings);
    const cA = (0, WI.memo)((function(II) {
      var RI;
      let {
        show: QI
      } = II;
      const {
        t: TI
      } = (0, MI.H)(), {
        userContext: gI
      } = (0, EI.b)(), OI = (0, lR.usePurchasesAllowed)(), lI = gI !== CI.NULL_USER_CONTEXT, AI = KO(gI, QI), [zI, JI] = (0, bI.c)(), {
        page: qI,
        urlMode: XI,
        goTo: wI
      } = (0, rO.c)(), kI = function(II) {
        return "superRank" === II.kind ? "superRank" : "pack" === II.kind ? II.pack : null
      }(qI), {
        openEverythingMenuName: xI,
        gameState: SI
      } = (0, dI.n)(["openEverythingMenuName", "gameState"]), HI = null !== xI, pI = "landingPage" === SI;
      ! function(II, RI) {
        const [QI] = (0, WI.useState)(nO.i), [TI, eI] = (0, WI.useState)(!1);
        QI && RI && !TI && eI(!0);
        const gI = (0, kQ.v)(),
          MI = QI && TI && II && !gI;
        (0, WI.useEffect)((() => {
          if (!MI) return;
          let II = null,
            RI = null,
            WI = null;
          const QI = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, JR.getBillingClient)().purchaseUnderWay,
            TI = () => {
              var sI;
              null === (sI = WI) || void 0 === sI || sI(), WI = null, null !== II && (clearTimeout(II), II = null), null !== RI && (clearTimeout(RI), RI = null)
            },
            eI = () => {
              (0, dO.n)(!1), (0, dO.l)(!1), TI(), II = setTimeout((() => {
                II = null, WI = (0, jO.e)((() => {
                  WI = null, QI() ? eI() : ((0, dO.n)(!0), RI = setTimeout((() => {
                    RI = null, WI = (0, jO.e)((() => {
                      WI = null, QI() ? eI() : (0, dO.l)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => sI(6187))).then((II => {
                    II.startBackgroundGameSetup()
                  }), (II => {
                    console.warn("Background game setup: its chunk failed to load", II)
                  })))
                }))
              }), 2e3)
            };
          for (const sI of ZO) window.addEventListener(sI, eI, {
            capture: !0,
            passive: !0
          });
          return eI(), () => {
            for (const II of ZO) window.removeEventListener(II, eI, {
              capture: !0
            });
            TI(), (0, dO.n)(!1), (0, dO.l)(!1)
          }
        }), [MI])
      }(QI && HI && pI, "pack" === qI.kind), (0, OR.h)(QI), (0, WI.useEffect)((() => {
        HI && (0, KR.prefetchBillingOfferings)()
      }), [HI]), (0, WI.useEffect)((() => {
        HI && !QI && pI && (0, LO.w)()
      }), [HI, QI, pI]);
      const [vI, KI] = (0, WI.useState)(0), [rI, jI] = (0, WI.useState)(null), [nI, ZI] = (0, WI.useState)(null), [LI, FI] = (0, WI.useState)(null), [iI, mI] = (0, WI.useState)(null), [DI, BI] = (0, WI.useState)(0), tI = (0, WI.useRef)(null), fI = (0, WI.useRef)(null), YI = (0, WI.useRef)(null), UI = (0, WI.useRef)(!1), GI = (0, FR.N)(), uI = (0, WI.useRef)(0);

      function aI() {
        KI((II => II + 1))
      }(0, WI.useEffect)((() => {
        if (QI) {
          if (lA = !0, (0, FR.p)(), GI && GI.seq !== uI.current) {
            var II;
            uI.current = GI.seq, "loginResume" !== GI.source && (0, FR.F)();
            const RI = (0, FR.e)(GI);
            XI || wI(RI), mI(null !== (II = GI.highlight) && void 0 !== II ? II : null);
            const sI = "newPlayerDeal" === GI.source || "loginResume" === GI.source && void 0 !== GI.highlight && (0, IA.g)(gI).includes(GI.highlight);
            BI((II => sI ? II + 1 : 0)), ZI(null), "gift" === GI.mode && GI.giftRecipientName ? AI.choose(GI.giftRecipientName, "prefilled") : AI.clear(), "gift" !== GI.mode || GI.giftRecipientName || aI()
          }
        } else BI(0)
      }), [QI, GI]), (0, FR.J)(QI, GI, (II => {
        (0, BR.reportAnalyticsClick)({
          id: "store.open",
          value: II
        })
      }));
      const oI = (0, IA.K)(),
        PI = null !== iI && null === oI && null === (0, IA.j)((0, IA.d)(gI)) && (0, IA.g)(gI).includes(iI);
      (0, WI.useEffect)((() => {
        if (!iI) return;
        const II = setTimeout((() => {
          mI(null)
        }), PI ? 15e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [iI, PI]), (0, WI.useLayoutEffect)((() => {
        const II = tI.current;
        if (!QI || !II) return fI.current = null, void(YI.current = null);
        var RI;
        if (kI) fI.current = kI, null === (RI = II.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === RI || RI.focus();
        else if (fI.current) {
          const RI = YI.current;
          null !== RI && (II.scrollTop = RI);
          const sI = II.querySelector(`[data-store-item="${fI.current}"]`);
          if (sI) {
            const WI = sI.getBoundingClientRect(),
              QI = II.getBoundingClientRect();
            sI.focus({
              preventScroll: null !== RI && WI.bottom > QI.top && WI.top < QI.bottom
            })
          }
          fI.current = null
        }
      }), [kI, QI]), (0, WI.useEffect)((() => {
        ZI(null)
      }), [AI.query]), (0, WI.useEffect)((() => {
        if (!LI) return;
        const II = setTimeout((() => {
          FI(null)
        }), 8e3);
        return () => {
          clearTimeout(II)
        }
      }), [LI]);
      const yI = gI.superRankInfo,
        hI = gI.getOwnedCosmeticPacks(),
        IR = (0, SO.n)(AI.query),
        RR = (0, SO.g)({
          mode: IR,
          playerKnown: lI,
          superRankInfo: yI,
          soldTierId: (0, NI.r)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: hI,
          packs: qO.q,
          recipient: AI.recipient
        }),
        sR = gI.isLoggedIn();
      (0, WI.useEffect)((() => {
        if (!sR || !QI) return;
        const II = (0, IA.g)(gI),
          RI = (0, FR.F)((RI => !0 !== RI.newPlayerDeal && !II.includes(RI.item))),
          sI = RI && (0, SO.l)(RI, qO.q);
        RI && sI && ((0, BR.reportAnalyticsClick)({
          id: "store.login_resume",
          value: RI.item
        }), (0, FR.t)(sI))
      }), [sR, QI]);
      const QR = QI && "gift" === IR,
        TR = (0, WI.useRef)(QR);
      TR.current = QR;
      const eR = "none" !== AI.recipient.status,
        gR = (0, WI.useRef)(!1);
      (0, WI.useEffect)((() => {
        QR ? eR && !gR.current && (gR.current = !0, async function(II) {
          var RI;
          if ("gift" === (null === (RI = (0, eA.o)()) || void 0 === RI ? void 0 : RI.show)) return void MA(eA.d);
          const sI = await (0, WR.getPremiumCurrencyWallet)();
          null !== sI && sI.ungiftable > 0 && II() && MA(sI)
        }((() => TR.current))) : gR.current = !1
      }), [QR, eR]);
      const MR = (0, SO.p)({
        superRankDaysLeft: RR.superRankDaysLeft,
        openedThisSession: lA || QI,
        seenNewItems: (0, FR.m)()
      });
      (0, WI.useEffect)((() => {
        (0, FR.E)(MR)
      }), [MR]);
      const AR = "self" === IR,
        cR = yl(QI, QI && AR && "board" === qI.kind);
      if (!QI || !OI) return null;
      const zR = JI > zI && zI <= 700,
        qR = !zR && JI <= 420,
        XR = "gift" === IR ? AA(AI.recipient) : null,
        wR = null !== rI,
        ER = "gift" === IR ? {
          name: XR,
          cosmetics: AI.recipientCosmetics,
          gift: !0
        } : {
          name: lI && gI.getPlayerName() || null,
          cosmetics: gI.getPlayerCosmetics(),
          gift: !1
        };

      function kR(II, RI) {
        (0, BR.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${RI?"gift":"self"}:${II}`
        }), RI && (AI.recordGift(RI.name, II), bR(RI))
      }

      function bR(II) {
        ! function(II) {
          try {
            Ls.j.setItem(HO, (0, SO.w)(vO(), II))
          } catch {}
        }({
          name: II.name,
          cosmetics: II.cosmetics
        }), wI(OA), FI((RI => {
          var sI;
          return {
            name: II.name,
            seq: (null !== (sI = null === RI || void 0 === RI ? void 0 : RI.seq) && void 0 !== sI ? sI : 0) + 1
          }
        }))
      }
      async function xR(II) {
        var RI, sI;
        if (UI.current) return;
        ZI(null), mI(null);
        const WI = "gift" === IR ? {
          name: AA(AI.recipient),
          cosmetics: AI.recipientCosmetics
        } : null;
        if (WI && !WI.name) return void aI();
        const QI = "superRank" === II ? (0, NI.r)(Date.now()).id : (0, XO.b)(II),
          TI = (0, FR.j)();
        UI.current = !0;
        const eI = await (0, bO.d)(QI, null !== (RI = null === WI || void 0 === WI ? void 0 : WI.name) && void 0 !== RI ? RI : null, VI.h, TI);
        if (UI.current = !1, !eI) return;
        jI(II);
        const gI = await WR.premiumCurrencyWalletStore.purchase(QI, null !== (sI = null === WI || void 0 === WI ? void 0 : WI.name) && void 0 !== sI ? sI : null, eI, TI);
        if (jI(null), gI) return gI === wO.b.rankTierNotSold && (0, OR.c)(QI), void ZI(gI);
        kR(II, WI), WI ? (0, xO.h)(QI, eI, WI.name) : (0, nl.b)(QI)
      }
      const SR = eI()("Store", {
        StoreGift: "gift" === IR,
        StorePortrait: zR,
        StoreCompact: qR
      });
      if ("pack" === qI.kind) {
        const II = qI.pack,
          RI = RR.packs.find((RI => RI.pack === II));
        return (0, cI.jsx)("div", {
          ref: tI,
          className: "CosmeticShopContainer",
          children: (0, cI.jsx)(kO.f, {
            pack: II,
            onBack: () => {
              wI(OA)
            },
            onPurchased: RI => {
              kR(II, RI ? {
                name: RI,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === IR && XR && RI && (0, cI.jsxs)(cI.Fragment, {
              children: [(0, cI.jsx)(tO.k, {
                state: RI.state,
                item: II,
                price: (HR = II, "superRank" === HR ? (0, NI.r)(Date.now()).price : (0, XO.f)(HR)),
                busy: wR,
                onAct: () => {
                  xR(II)
                },
                onNeedRecipient: () => {
                  wI(OA), aI()
                },
                highlight: iI === II
              }), nI && (0, cI.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: TI(nI)
              })]
            }),
            ownedPacks: hI,
            startAsGift: "gift" === IR,
            initialGiftRecipient: "gift" === IR ? null !== XR && void 0 !== XR ? XR : AI.query.trim() : "",
            highlightCta: iI === II
          }, II)
        })
      }
      var HR;
      return "superRank" === qI.kind && null !== RR.superRank ? (0, cI.jsx)("div", {
        ref: tI,
        className: eI()(SR, "StoreDetailView"),
        children: (0, cI.jsx)(rl, {
          state: RR.superRank.state,
          daysLeft: RR.superRankDaysLeft,
          wearer: ER,
          mode: IR,
          giftName: XR,
          busy: wR,
          highlight: "superRank" === iI,
          purchaseError: nI,
          onBack: () => {
            wI(OA)
          },
          onChooseRecipient: () => {
            wI(OA), aI()
          },
          onAct: () => {
            xR("superRank")
          }
        })
      }) : (0, cI.jsxs)("div", {
        ref: tI,
        className: SR,
        onScroll: II => {
          YI.current = II.currentTarget.scrollTop
        },
        children: [(0, cI.jsx)("div", {
          className: "StoreTopRow",
          children: (0, cI.jsx)(BO, {
            selfName: lI ? gI.getPlayerName() : "",
            giftRecipient: AI,
            suggestionsVersion: null !== (RI = null === LI || void 0 === LI ? void 0 : LI.seq) && void 0 !== RI ? RI : 0,
            pulseSignal: vI,
            disabled: wR || !lI
          })
        }), LI && (0, cI.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            FI(null)
          },
          children: [(0, cI.jsx)(EO.b, {
            showSignal: LI.seq
          }), SO.d, " ", TI("store:giftSent", {
            name: LI.name
          })]
        }, LI.seq), !LI && nI && (0, cI.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: TI(nI)
        }), AR && cR.claimFailed, (0, cI.jsx)(vl, {
          layout: RR,
          mountAtOnce: null !== fI.current,
          bundleGift: "gift" === IR ? {
            recipientName: XR,
            lookingUp: "pending" === AI.recipient.status,
            busy: wR,
            onNeedRecipient: aI,
            onSent: II => {
              (0, BR.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), bR({
                name: II,
                cosmetics: AI.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, SO.q)(yI),
          busy: wR,
          highlightItem: iI,
          onOpen: function(II) {
            (0, BR.reportAnalyticsClick)({
              id: "store.item_open",
              value: II
            }), wI((0, FR.f)(II))
          },
          onAct: xR,
          onNeedRecipient: aI,
          dailyDropTile: AR && cR.tile,
          rankWearer: ER,
          dealBanner: "self" === IR && null !== oI && (0, cI.jsx)(QA, {
            view: oI,
            highlight: iI,
            scrollSignal: DI,
            onScrolledIntoView: () => {
              BI(0)
            }
          })
        }), cR.reveal]
      })
    }));
    var zA = sI(4115),
      JA = sI(10843),
      qA = sI(10665),
      XA = sI(4467),
      wA = sI(4104),
      EA = sI(1714),
      kA = sI(4202),
      bA = sI(4209),
      xA = sI(4214),
      SA = sI(4223),
      HA = sI(4278),
      pA = sI(4266),
      vA = sI(3728),
      KA = sI(3815),
      rA = sI(3747),
      dA = sI(2506),
      jA = sI(4234),
      nA = sI(5057),
      ZA = sI(3821),
      LA = sI(991);

    function CA(II) {
      let {
        show: RI
      } = II;
      return RI ? (0, cI.jsx)(FA, {}) : null
    }

    function FA() {
      const {
        t: II
      } = (0, MI.H)(), {
        followsLeader: RI
      } = (0, wA.f)(), {
        loading: sI,
        friends: QI,
        requests: TI,
        invites: OI,
        sameNetwork: AI
      } = (0, SR.i)(), {
        userContext: zI
      } = (0, EI.b)(), {
        hideSocialLocationFrom: JI
      } = (0, dI.n)(["hideSocialLocationFrom"]), qI = LA.k && (0, VR.o)(JI), [XI, wI] = (0, WI.useState)(ZA.h);
      (0, WI.useEffect)((() => {
        (0, ZA.d)()
      }), []);
      const kI = TI.map((II => II.name)),
        {
          state: bI,
          recentRequesters: xI
        } = (0, pA.p)(),
        SI = new Map([...("loaded" === bI.status ? bI.recentPlayers : []).map((II => [II.preview.name, II])), ...xI.map((II => [II.name, II]))]);
      return (0, cI.jsx)("div", {
        className: "SocialMenu",
        children: (0, cI.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, cI.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, cI.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, cI.jsx)(SA.e, {
                label: II("socialBar:addFriend")
              }), (0, cI.jsx)(nA.e, {
                analyticsValue: "social_menu"
              }), (0, cI.jsx)(jA.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), OI.length > 0 && (0, cI.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, cI.jsx)(SA.e, {
                label: II("socialBar:invites"),
                meta: OI.length
              }), OI.map((RI => (0, cI.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, cI.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, cI.jsx)(vA.c, {
                    invite: RI
                  })
                }), (0, cI.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, cI.jsx)(vA.g, {
                    invite: RI
                  })
                }), (0, cI.jsx)(lI.s, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, KA.d)(RI)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${RI.destination.kind}`
                  },
                  children: II("general:join")
                }), (0, cI.jsx)(EA.g, {
                  tooltipInner: (0, cI.jsx)(cI.Fragment, {
                    children: II("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, cI.jsx)(lI.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === XI || void 0 === XI ? void 0 : XI.kind) && XI.inviteId === RI.id,
                    onClick: () => {
                      SR.c.declineInvite(RI.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${RI.destination.kind}`
                    },
                    children: (0, cI.jsx)(gI.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, RI.id)))]
            }), (0, cI.jsxs)("div", {
              className: eI()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !sI && 0 === TI.length
              }),
              children: [(0, cI.jsx)(SA.e, {
                label: (0, cI.jsxs)(cI.Fragment, {
                  children: [(0, cI.jsx)(gI.b, {
                    name: dA.f
                  }), " ", II("socialBar:requests")]
                }),
                meta: (0, cI.jsxs)(cI.Fragment, {
                  children: [TI.length, TI.length === VR.r && (0, cI.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: II("socialBar:limitReached")
                  })]
                })
              }), sI && (0, cI.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, cI.jsx)(KI.b, {})
              }), !sI && 0 === TI.length && (0, cI.jsx)("div", {
                className: "SocialMenuEmpty",
                children: II("socialBar:noFriendRequests")
              }), !sI && TI.length > 0 && (0, cI.jsx)("div", {
                className: "PlayerRows",
                children: (0, cI.jsx)(Eg.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [TI],
                  children: TI.map(((RI, sI) => {
                    const WI = SI.get(RI.name);
                    return (0, cI.jsxs)(bA.f, {
                      playerSocialPreview: RI,
                      zIndex: TI.length - sI,
                      padDefaultFocus: (0, ZA.g)(XI, RI.name, sI),
                      status: WI && (0, cI.jsx)(HA.c, {
                        gameNameWithVariation: WI.gameNameWithVariation,
                        isPrivateLobby: WI.isPrivateLobby
                      }),
                      children: [(0, cI.jsx)(EA.g, {
                        tooltipInner: (0, cI.jsx)(cI.Fragment, {
                          children: II("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, cI.jsx)(lI.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            wI((0, ZA.e)(kI, sI)), (0, rA.g)(RI.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, cI.jsx)(gI.b, {
                            name: "check"
                          })
                        })
                      }), (0, cI.jsx)(EA.g, {
                        tooltipInner: (0, cI.jsx)(cI.Fragment, {
                          children: II("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, cI.jsx)(lI.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            wI((0, ZA.e)(kI, sI)), (0, rA.g)(RI.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, cI.jsx)(gI.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${RI.name}_${RI.isError}`)
                  }))
                })
              })]
            }), (0, cI.jsx)(HA.i, {})]
          }), (0, cI.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, cI.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, cI.jsx)(SA.e, {
                label: II("socialBar:party")
              }), (0, cI.jsx)(kA.b, {})]
            }), LA.k && !sI && AI.length > 0 && (0, cI.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, cI.jsx)(SA.e, {
                label: (0, cI.jsxs)(cI.Fragment, {
                  children: [(0, cI.jsx)(gI.b, {
                    name: "wifi"
                  }), " ", II("socialBar:sameNetwork")]
                }),
                meta: AI.length
              }), (0, cI.jsx)(xA.b, {
                players: AI,
                friends: QI,
                followsLeader: RI
              })]
            }), (0, cI.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [qI && (0, cI.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, cI.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, cI.jsx)(gI.b, {
                    name: "info-circle"
                  })
                }), (0, cI.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: II("socialBar:locationIsHidden")
                })]
              }), (0, cI.jsx)(SA.e, {
                label: (0, cI.jsxs)(cI.Fragment, {
                  children: [(0, cI.jsx)(gI.b, {
                    name: dA.e
                  }), " ", II("socialBar:friends")]
                }),
                meta: (0, cI.jsxs)(cI.Fragment, {
                  children: [QI.length, QI.length >= (0, VR.b)(zI.getPlayerRanks()) && (0, cI.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: II("socialBar:limitReached")
                  })]
                })
              }), sI && (0, cI.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, cI.jsx)(KI.b, {})
              }), !sI && 0 === QI.length && (0, cI.jsx)("div", {
                className: "SocialMenuEmpty",
                children: II("socialBar:noFriends")
              }), !sI && QI.length > 0 && (0, cI.jsx)("div", {
                className: "PlayerRows",
                children: (0, cI.jsx)(Eg.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [QI],
                  children: QI.map(((II, sI) => (0, cI.jsx)(bA.f, {
                    playerSocialPreview: II,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: II => {
                      SR.c.removeFriendFromState(II)
                    },
                    zIndex: QI.length - sI,
                    children: (0, cI.jsx)(bA.c, {
                      friend: II,
                      followsLeader: RI,
                      analyticsSurface: "social_menu"
                    })
                  }, `${II.name}_${II.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var iA = sI(4023),
      mA = sI(5649),
      VA = sI(5587),
      DA = sI(36703),
      BA = sI(1458),
      tA = sI(4404),
      fA = sI(5591);

    function YA(II) {
      let {
        count: RI,
        claiming: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return 0 === RI ? null : (0, cI.jsx)(lI.s, {
        className: "SeasonPassClaimAllButton",
        loading: sI,
        onClick: () => {
          VA.c.claimAll().catch((II => {
            console.error("Failed to claim all season pass rewards", II)
          }))
        },
        children: WI("seasonPass:claimAll", {
          count: RI
        })
      })
    }

    function UA(II) {
      let {
        view: RI,
        claiming: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)(), {
        userContext: QI
      } = (0, EI.b)(), {
        config: TI,
        state: eI,
        tier: OI,
        xpIntoTier: lI,
        xpForNextTier: AI
      } = RI, zI = Date.now(), JI = (0, fA.j)(RI, zI), qI = OI >= TI.tierCount, XI = JI && !qI && AI > 0, wI = AI > 0 && !qI ? Math.min(100, lI / AI * 100) : 100, kI = null !== RI.xpBoost && RI.xpBoost.endsAtMs > zI ? RI.xpBoost : null;
      return (0, cI.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, cI.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, cI.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: WI("seasonPass:titleSeason", {
              season: (0, gl.u)(WI, eI.seasonId)
            })
          }), (0, cI.jsx)(EA.d, {
            className: "SeasonPassHeaderInfo",
            icon: "circle-question",
            hoverInfo: (0, cI.jsxs)("ul", {
              className: "SeasonPassInfoTooltip",
              children: [(0, cI.jsx)("li", {
                children: WI("seasonPass:infoEarnXp", {
                  xp: DA.c
                })
              }), (0, cI.jsx)("li", {
                children: WI("seasonPass:infoTiers", {
                  xp: TI.xpPerTier,
                  tiers: TI.tierCount
                })
              }), (0, cI.jsx)("li", {
                children: WI("seasonPass:infoTracks")
              }), (0, cI.jsx)("li", {
                children: WI("seasonPass:infoHyperLater")
              })]
            })
          })]
        }), (0, cI.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, cI.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, cI.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: WI("seasonPass:tier"),
              "aria-label": `${WI("seasonPass:tier")} ${OI}`,
              children: OI
            }), (0, cI.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(wI),
              children: [(0, cI.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${wI}%`
                }
              }), (0, cI.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [qI && WI("seasonPass:passComplete"), XI && WI("seasonPass:xpProgress", {
                  xp: lI,
                  xpForNextTier: AI
                })]
              })]
            }), XI && (0, cI.jsxs)(cI.Fragment, {
              children: [(0, cI.jsx)(gI.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, cI.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: OI + 1
              })]
            })]
          }), (0, cI.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, cI.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, cI.jsx)(gI.b, {
                name: "hourglass"
              }), " ", JI ? WI("seasonPass:endsIn", {
                time: (0, tA.c)((RI.endsAtMs - zI) / 6e4)
              }) : (0, gl.b)(RI.claimEndsAtMs, WI, zI)]
            }), JI && !qI && kI && (0, cI.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, cI.jsx)(gI.b, {
                name: "angles-up"
              }), " ", WI("seasonPass:xpBoostActive", {
                multiplier: kI.multiplier,
                time: (0, tA.c)(Math.ceil((kI.endsAtMs - zI) / 6e4))
              })]
            }), JI && !qI && !kI && (0, cI.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: WI("seasonPass:playToEarn")
            }), QI.type === BA.c.ANONYMOUS && (0, cI.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: WI("seasonPass:logInToKeep")
            })]
          })]
        }), (0, cI.jsx)(YA, {
          count: RI.claimable.length,
          claiming: sI
        })]
      })
    }
    var GA = sI(5656),
      uA = sI(4356),
      NA = sI(4428),
      aA = sI(5471),
      oA = sI(5004),
      PA = sI(5010),
      yA = sI(36710),
      hA = sI(36714),
      Ic = sI(36725);

    function Rc(II) {
      let {
        reward: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        userContext: WI
      } = (0, EI.b)(), QI = (0, wI.c)(), TI = WI.getOwnedCosmeticPacks(), eI = (0, gl.n)(RI);
      if ("cosmetic" !== RI.kind || null === RI.pack || !TI.includes(RI.pack) || null === eI) return null;
      if (0 === Object.keys(eI.cosmetics).length) return null;
      const OI = (0, Ic.c)(WI.dailyDrop, TI),
        AI = (0, hA.j)(eI.cosmetics, WI.getPlayerCosmetics(), TI, ((II, RI) => (0, Ic.f)(OI, II, RI))),
        zI = 0 === AI.length;
      return (0, cI.jsxs)(lI.g, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: zI,
        onClick: () => {
          (0, yA.b)(WI, AI), QI()
        },
        children: [zI && (0, cI.jsx)(gI.b, {
          name: "check"
        }), sI(zI ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function sc(II, RI, sI, WI) {
      const QI = (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, cI.jsx)(GA.c, {
            reward: RI
          })
        }), (0, cI.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, cI.jsx)("b", {
            children: II("seasonPass:skipCardTitle", {
              tier: sI
            })
          }), (0, cI.jsx)("span", {
            children: II("seasonPass:skipCardDetail", {
              reward: (0, gl.h)(RI, II)
            })
          })]
        })]
      });
      return (0, bO.e)(II("seasonPass:skipTitle"), QI, WI, "seasonPassSkip")
    }
    async function Wc(II, RI) {
      const sI = await VA.c.skipToTier(II, RI);
      return WR.premiumCurrencyWalletStore.refresh(), null === sI && (0, BR.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${II}:${RI}`
      }), sI
    }

    function Qc(II) {
      let {
        reward: RI,
        rewardKey: sI,
        tileState: QI,
        claiming: TI,
        hasHyperRank: eI,
        skipPrice: OI,
        confirmedSkipPrice: AI,
        onClaim: zI,
        closePreview: JI,
        reopenPreview: qI
      } = II;
      const {
        t: XI
      } = (0, MI.H)(), wI = (0, lR.usePurchasesAllowed)(), [EI, kI] = (0, WI.useState)(!1), [bI, xI] = (0, WI.useState)(null), SI = (0, WI.useRef)(!1), HI = (0, WI.useRef)(!0), {
        tier: pI
      } = sI;
      (0, WI.useEffect)((() => (HI.current = !0, () => {
        HI.current = !1
      })), []), (0, WI.useEffect)((() => {
        null === AI || SI.current || (SI.current = !0, kI(!0), Wc(pI, AI).then((II => {
          HI.current ? (kI(!1), xI(II)) : null !== II && Zs.d.showMessage({
            translationKey: II
          })
        })))
      }), [AI, pI]);
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === QI && (0, cI.jsx)(Rc, {
            reward: RI
          }), "claimable" === QI && (0, cI.jsx)(lI.s, {
            loading: TI,
            padDefaultFocus: !0,
            onClick: zI,
            children: XI("seasonPass:claimShort")
          }), (null !== OI || EI) && (0, cI.jsx)(lI.s, {
            className: "SeasonPassRewardPreviewSkip",
            loading: EI,
            padDefaultFocus: !0,
            onClick: () => {
              null !== OI && (async II => {
                JI();
                const sI = await sc(XI, RI, pI, II);
                qI(sI ? II : null)
              })(OI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${pI}:${OI}`
            },
            children: (0, cI.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [XI("seasonPass:skipToTier", {
                tier: pI
              }), (0, cI.jsx)("span", {
                children: "\xb7"
              }), (0, cI.jsx)(TA.c, {
                amount: null !== OI && void 0 !== OI ? OI : AI
              })]
            })
          }), !eI && wI && (0, cI.jsxs)(lI.z, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              JI(), (0, FR.t)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === RI.kind ? RI.id : RI.kind
            },
            children: [(0, cI.jsx)(tg.e, {}), " ", XI("homePage:getHyperRank")]
          })]
        }), null !== bI && (0, cI.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, cI.jsx)(gI.b, {
            name: "triangle-exclamation"
          }), " ", XI(bI)]
        })]
      })
    }
    let Tc = null;

    function ec(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const WI = sR.NotificationProvider.showCustomPopup({
        body: (0, cI.jsx)(Oc, {
          reward: II,
          rewardKey: RI,
          confirmedSkipPrice: sI
        })
      });
      Tc = WI, WI.getResult().finally((() => {
        Tc === WI && (Tc = null)
      }))
    }

    function gc() {
      var II;
      null === (II = Tc) || void 0 === II || II.tearDownNotification()
    }
    const Mc = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Oc(II) {
      var RI;
      let {
        reward: sI,
        rewardKey: WI,
        confirmedSkipPrice: QI
      } = II;
      const {
        t: TI
      } = (0, MI.H)(), {
        userContext: OI
      } = (0, EI.b)(), lI = (0, VA.f)("listen"), AI = "loaded" === lI.status ? lI.view : null, zI = (0, gl.s)(sI), JI = null === zI && null !== (0, gl.n)(sI), {
        tier: qI,
        track: XI
      } = WI, wI = null !== AI && qI === AI.config.tierCount, kI = null !== (RI = null === AI || void 0 === AI ? void 0 : AI.tileState(WI)) && void 0 !== RI ? RI : null, bI = (0, aA.f)((0, gl.k)(sI));
      return (0, cI.jsxs)("div", {
        className: eI()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${XI}`, {
          SeasonPassRewardPreviewFinal: wI
        }),
        children: [(0, cI.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, cI.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: TI("seasonPass:previewTier", {
              tier: qI
            })
          }), (0, cI.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === XI ? (0, cI.jsx)(tg.e, {}) : (0, cI.jsx)(gI.b, {
              name: "star"
            }), TI("hyper" === XI ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), wI && (0, cI.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: TI("seasonPass:finalReward")
          })]
        }), (0, cI.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, gl.h)(sI, TI)
        }), (0, cI.jsxs)("div", {
          className: eI()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== bI.src
          }),
          style: null !== bI.src ? {
            "--previewGameArt": `url("${bI.src}")`
          } : void 0,
          children: [null !== zI && (0, cI.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, cI.jsx)(oA.b, {
              profileEffect: zI,
              name: OI.getPlayerName(),
              cosmetics: OI.getPlayerCosmetics()
            })
          }), JI && (0, cI.jsx)(Ac, {
            reward: sI
          }), null === zI && !JI && (0, cI.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, cI.jsx)(GA.c, {
              reward: sI
            })
          })]
        }), null !== AI && null !== kI && "empty" !== kI && (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsxs)("div", {
            className: eI()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${kI}`),
            children: [(0, cI.jsx)(gI.b, {
              name: Mc[kI]
            }), lc(TI, AI, WI, kI)]
          }), (0, cI.jsx)(Qc, {
            reward: sI,
            rewardKey: WI,
            tileState: kI,
            claiming: "loaded" === lI.status && lI.claimingKeys.has((0, fA.m)(WI)),
            hasHyperRank: AI.state.hasHyperRank,
            skipPrice: (0, fA.j)(AI) && ("free" === XI || AI.state.hasHyperRank) ? (0, NA.g)(AI.config, AI.state.xp, qI) : null,
            confirmedSkipPrice: QI,
            onClaim: () => {
              VA.c.claim(WI)
            },
            closePreview: gc,
            reopenPreview: II => {
              ec(sI, WI, II)
            }
          })]
        })]
      })
    }

    function lc(II, RI, sI, WI) {
      let {
        tier: QI,
        track: TI
      } = sI;
      const eI = "hyper" === TI && !RI.state.hasHyperRank;
      switch (WI) {
        case "claimed":
          return II("seasonPass:claimed");
        case "claimable":
          return II("seasonPass:previewClaimable");
        case "needsHyper":
          return II("seasonPass:previewNeedsHyper");
        default:
          return (0, fA.j)(RI) ? II(eI ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: QI
          }) : II("seasonPass:seasonOver")
      }
    }

    function Ac(II) {
      let {
        reward: RI
      } = II;
      const {
        userContext: sI
      } = (0, EI.b)(), QI = (0, WI.useRef)(null), {
        previewEmote: TI,
        playEmote: eI
      } = (0, PA.b)(), gI = (0, WI.useMemo)((() => (0, gl.n)(RI)), [RI]), MI = gI.emote;
      return (0, cI.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, cI.jsx)(WI.Suspense, {
          fallback: (0, cI.jsx)(KI.b, {}),
          children: (0, cI.jsx)(zl.c, {
            ref: QI,
            framing: "showcase",
            forcedCosmetics: gI.cosmetics,
            rl: TI.id,
            emotePlaySeq: TI.seq,
            onReady: () => {
              var II, RI;
              null === (II = QI.current) || void 0 === II || II.resetCamera(), null === (RI = QI.current) || void 0 === RI || RI.setAllCosmetics(sI.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== MI && eI(MI)
            }
          })
        })
      })
    }

    function cc(II) {
      let {
        waitingCount: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)();
      return (0, lR.usePurchasesAllowed)(), (0, OR.h)(), (0, Yg.j)() ? (0, cI.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [RI > 0 && (0, cI.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === RI ? sI("seasonPass:hyperRewardWaiting") : sI("seasonPass:hyperRewardsWaiting", {
            count: RI
          })
        }), (0, cI.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, cI.jsxs)(lI.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, FR.t)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, cI.jsx)(tg.e, {}), " ", sI("homePage:getHyperRank")]
          }), RI > 0 && (0, cI.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: RI
          })]
        })]
      }) : null
    }

    function zc(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI
      } = (0, MI.H)(), {
        config: QI,
        state: TI
      } = RI, eI = QI.tierCount, gI = (0, fA.j)(RI) ? (0, NA.g)(QI, TI.xp, eI) : null, [OI, AI] = (0, WI.useState)(null), zI = (0, WI.useRef)(!0);
      if ((0, WI.useEffect)((() => (zI.current = !0, () => {
          zI.current = !1
        })), []), null === gI && null === OI) return null;
      return (0, cI.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, cI.jsx)(EA.g, {
          tooltipInner: (0, cI.jsx)("div", {
            className: "CircleInfoTooltip",
            children: sI(TI.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, cI.jsx)(lI.s, {
            loading: null !== OI,
            onClick: () => {
              null !== gI && null === OI && (async II => {
                const RI = (0, NA.c)(QI, {
                  tier: eI,
                  track: TI.hasHyperRank ? "hyper" : "free"
                });
                if (!await sc(sI, RI, eI, II)) return;
                AI(II);
                const WI = await Wc(eI, II);
                zI.current && AI(null), null !== WI && Zs.d.showMessage({
                  translationKey: WI
                })
              })(gI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${eI}:${gI}`
            },
            children: (0, cI.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [sI("seasonPass:unlockAll"), (0, cI.jsx)("span", {
                children: "\xb7"
              }), (0, cI.jsx)(TA.c, {
                amount: null !== gI && void 0 !== gI ? gI : OI
              })]
            })
          })
        })
      })
    }
    var Jc = sI(36734);

    function qc(II) {
      var RI, sI;
      let {
        view: QI,
        claimingKeys: TI,
        hyperWaitingCount: gI,
        onClaim: OI
      } = II;
      const {
        t: lI
      } = (0, MI.H)(), AI = (0, WI.useRef)(null), zI = (0, WI.useRef)(null);
      (0, ll.c)(zI);
      const {
        config: JI,
        tier: qI,
        xpIntoTier: XI,
        xpForNextTier: wI,
        state: kI
      } = QI, bI = (0, EI.b)().userContext.getOwnedCosmeticPacks(), xI = (0, fA.j)(QI), SI = (0, WI.useRef)(!1), HI = null !== (RI = null === (sI = QI.claimable[0]) || void 0 === sI ? void 0 : sI.tier) && void 0 !== RI ? RI : Math.min(qI + 1, JI.tierCount);
      (0, WI.useLayoutEffect)((() => {
        if (SI.current) return;
        const II = AI.current,
          RI = II.querySelector(`[data-tier="${HI}"]`).getBoundingClientRect(),
          sI = II.getBoundingClientRect();
        II.scrollLeft += RI.left - sI.left - .3 * II.clientWidth, II.scrollTop += RI.top - sI.top - .3 * II.clientHeight
      }), [HI]), (0, WI.useEffect)((() => {
        const II = AI.current;

        function RI(RI) {
          SI.current = !0, Math.abs(RI.deltaY) <= Math.abs(RI.deltaX) || II.scrollWidth <= II.clientWidth || (RI.preventDefault(), II.scrollLeft += RI.deltaY)
        }
        return II.addEventListener("wheel", RI, {
          passive: !1
        }), () => {
          II.removeEventListener("wheel", RI)
        }
      }), []);
      const pI = wI > 0 ? XI / wI : 1;
      return (0, cI.jsxs)("div", {
        className: eI()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !kI.hasHyperRank
        }),
        children: [(0, cI.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, cI.jsxs)("div", {
            className: eI()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !kI.hasHyperRank
            }),
            ref: zI,
            children: [(0, cI.jsx)(uA.b, {
              track: "hyper",
              name: lI("seasonPass:hyperTrack"),
              locked: !kI.hasHyperRank
            }), !kI.hasHyperRank && (0, cI.jsx)(cc, {
              waitingCount: gI
            })]
          }), (0, cI.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, cI.jsx)(uA.b, {
              track: "free",
              name: lI("seasonPass:freeTrack")
            })
          })]
        }), (0, cI.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: AI,
          onPointerDown: () => {
            SI.current = !0
          },
          children: (0, cI.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [JI.tiers.map((II => {
              const RI = II.tier,
                sI = function(II, RI, sI) {
                  if (II <= RI) return "reached";
                  return sI && II === RI + 1 ? "earning" : "locked"
                }(RI, qI, xI),
                WI = "earning" === sI;
              return (0, cI.jsx)(Xc, {
                tierRewards: II,
                final: RI === JI.tierCount,
                nodeState: sI,
                progress: WI ? pI : 0,
                freeState: QI.tileState({
                  tier: RI,
                  track: "free"
                }),
                hyperState: QI.tileState({
                  tier: RI,
                  track: "hyper"
                }),
                freeClaiming: TI.has((0, fA.m)({
                  tier: RI,
                  track: "free"
                })),
                hyperClaiming: TI.has((0, fA.m)({
                  tier: RI,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, gl.e)(JI, {
                  tier: RI,
                  track: "free"
                }, bI),
                hyperOwnedSuperGems: (0, gl.e)(JI, {
                  tier: RI,
                  track: "hyper"
                }, bI),
                hasHyperRank: kI.hasHyperRank,
                onClaim: OI
              }, RI)
            })), (0, cI.jsx)(zc, {
              view: QI
            })]
          })
        })]
      })
    }
    const Xc = (0, WI.memo)((function(II) {
      let {
        tierRewards: RI,
        final: sI,
        nodeState: WI,
        progress: QI,
        freeState: TI,
        hyperState: gI,
        freeClaiming: MI,
        hyperClaiming: OI,
        freeOwnedSuperGems: lI,
        hyperOwnedSuperGems: AI,
        hasHyperRank: zI,
        onClaim: JI
      } = II;
      const {
        tier: qI
      } = RI;
      return (0, cI.jsxs)("div", {
        className: eI()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: sI
        }),
        "data-tier": qI,
        children: [(0, cI.jsx)(Ec, {
          tier: qI,
          track: "hyper",
          reward: RI.hyper,
          tileState: gI,
          claiming: OI,
          ownedSuperGems: AI,
          hyperMark: wc(zI, gI),
          final: sI,
          onClaim: JI
        }), (0, cI.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, cI.jsx)("span", {
            className: eI()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === WI
            }),
            children: "earning" === WI && (0, cI.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * QI + "%"
              }
            })
          }), (0, cI.jsx)("span", {
            className: eI()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === WI
            })
          }), (0, cI.jsx)(Jc.c, {
            tier: qI,
            state: WI,
            progress: QI
          })]
        }), (0, cI.jsx)(Ec, {
          tier: qI,
          track: "free",
          reward: RI.free,
          tileState: TI,
          claiming: MI,
          ownedSuperGems: lI,
          hyperMark: null,
          final: sI,
          onClaim: JI
        })]
      })
    }));

    function wc(II, RI) {
      return II ? null : "claimed" === RI ? "bolt" : "padlock"
    }

    function Ec(II) {
      let {
        tier: RI,
        track: sI,
        reward: WI,
        tileState: QI,
        claiming: TI,
        ownedSuperGems: eI,
        hyperMark: gI,
        final: OI,
        onClaim: lI
      } = II;
      const {
        t: AI
      } = (0, MI.H)();
      return WI ? (0, cI.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${sI}`,
        children: (0, cI.jsx)(GA.e, {
          reward: WI,
          tileState: QI,
          track: sI,
          size: "large",
          onClaim: () => {
            lI({
              tier: RI,
              track: sI
            })
          },
          claiming: TI,
          hyperMark: gI,
          ownedSuperGems: eI,
          onPreview: () => {
            ec(WI, {
              tier: RI,
              track: sI
            })
          },
          children: OI && (0, cI.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: AI("seasonPass:finalReward")
          })
        })
      }) : (0, cI.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${sI}`
      })
    }

    function kc(II) {
      let {
        show: RI
      } = II;
      return RI ? (0, cI.jsx)(bc, {}) : null
    }

    function bc() {
      const {
        t: II
      } = (0, MI.H)(), RI = (0, VA.f)();
      return (0, WI.useEffect)((() => gc), []), (0, mA.d)((II => {
        (0, BR.reportAnalyticsClick)({
          id: "season_pass.open",
          value: II
        })
      })), (0, cI.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === RI.status && (0, cI.jsx)(KI.b, {}), "error" === RI.status && (0, cI.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, cI.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: II("seasonPass:errorLoad")
          }), (0, cI.jsx)(lI.g, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              VA.c.retry()
            },
            children: II("seasonPass:retry")
          })]
        }), "noSeason" === RI.status && (0, cI.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, cI.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, gl.c)(II)
          })
        }), "loaded" === RI.status && (0, cI.jsx)(xc, {
          view: RI.view,
          claimingKeys: RI.claimingKeys
        })]
      })
    }

    function xc(II) {
      let {
        view: RI,
        claimingKeys: sI
      } = II;
      const WI = RI.config.tiers.filter((II => "needsHyper" === RI.tileState({
          tier: II.tier,
          track: "hyper"
        }))).length,
        QI = sI.size > 0;
      return (0, cI.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, cI.jsx)(UA, {
          view: RI,
          claiming: QI
        }), (0, cI.jsx)(qc, {
          view: RI,
          claimingKeys: sI,
          hyperWaitingCount: WI,
          onClaim: Sc
        }), (0, cI.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, cI.jsx)(YA, {
            count: RI.claimable.length,
            claiming: QI
          }), !RI.state.hasHyperRank && (0, cI.jsx)(cc, {
            waitingCount: WI
          })]
        })]
      })
    }

    function Sc(II) {
      VA.c.claim(II).catch((II => {
        console.error("Failed to claim season pass reward", II)
      }))
    }
    var Hc = sI(3681),
      pc = sI(6307);
    var vc = sI(4692),
      Kc = sI(36740);
    const rc = (0, sI(3999).d)() ? {
        Label: (0, WI.lazy)((() => Promise.all([sI.e(277), sI.e(337), sI.e(276), sI.e(279), sI.e(338), sI.e(336)]).then((() => sI(44497))).then((II => ({
          default: II.AchievementsTabLabel
        }))))),
        Shown: (0, WI.lazy)((() => Promise.all([sI.e(277), sI.e(337), sI.e(276), sI.e(279), sI.e(338), sI.e(336)]).then((() => sI(44497))).then((II => ({
          default: II.AchievementsTabShown
        }))))),
        Body: (0, WI.lazy)((() => Promise.all([sI.e(277), sI.e(337), sI.e(276), sI.e(279), sI.e(338), sI.e(336)]).then((() => sI(44497)))))
      } : null,
      dc = II => {
        let {
          action: RI,
          padAction: sI
        } = II;
        const {
          isTouchScreen: WI
        } = (0, dI.n)(["isTouchScreen"]), QI = (0, kQ.v)();
        return WI && !QI ? null : (0, cI.jsx)(lQ.e, {
          className: "EverythingMenuTabKey",
          noaAction: RI,
          padHidesKey: !0,
          padMenuShortcut: sI
        })
      },
      jc = (0, WI.memo)((function() {
        const {
          t: II
        } = (0, MI.H)(), {
          gameState: RI,
          openEverythingMenuName: sI,
          crosshairGameView: TI,
          everythingMenuOverLoadingScreen: gI
        } = (0, dI.n)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: OI
        } = (0, EI.b)(), AI = (0, Ae.h)(Date.now()), zI = (0, lR.usePurchasesAllowed)(), JI = (0, FR.Q)(), {
          view: qI
        } = (0, ds.r)(), XI = "dot" === JI || null === JI && "ready" === (null === qI || void 0 === qI ? void 0 : qI.kind), wI = (II, RI) => (0, cI.jsx)(dc, {
          action: II,
          padAction: RI
        }), [kI, bI] = (0, WI.useState)(null), [SI, HI] = (0, WI.useState)(null), pI = (0, WI.useRef)(null), vI = (0, WI.useRef)(null);
        (0, WI.useEffect)((() => {
          var II;
          const RI = null === (II = vI.current) || void 0 === II ? void 0 : II.querySelector(".EverythingMenuTabActive");
          null === RI || void 0 === RI || RI.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [sI]);
        const KI = {
            ..."inGame" === RI ? {} : (0, lI._)({
              focusOnClick: !1
            }),
            ...ke.e
          },
          rI = II => {
            const RI = (0, be.c)((RI => {
              (0, lI.X)(RI.currentTarget), dI.b.set({
                openEverythingMenuName: II
              })
            }), "pointerup");
            return {
              ...KI,
              onPointerDown: II => {
                KI.onPointerDown(II), RI.onPointerDown(II)
              },
              onPointerUp: II => {
                KI.onPointerUp(II), RI.onPointerUp(II)
              },
              onClick: RI.onClick
            }
          },
          jI = rc && (0, cI.jsx)("div", {
            ...rI(aR.B),
            "data-pad-tab": !0,
            "data-pad-selected": sI === aR.B ? "true" : void 0,
            className: eI()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: sI === aR.B
            }),
            children: (0, cI.jsx)(WI.Suspense, {
              fallback: null,
              children: (0, cI.jsx)(rc.Label, {})
            })
          }),
          nI = null !== sI;
        (0, WI.useEffect)((() => {
          sI === aR.p.CUSTOMISATION ? (0, BR.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Hc.e)()
          }) : null === sI && dI.b.get("everythingMenuOverLoadingScreen") && dI.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [sI]);
        const ZI = sI !== aR.p.COSMETIC_SHOP && !TI,
          CI = sI === aR.p.SHOP;
        async function FI() {
          await async function() {
            if (!kI) return;
            await kI(), bI(null)
          }(), dI.b.set({
            openEverythingMenuName: null
          })
        }
        const iI = (0, WI.useRef)(null),
          mI = (0, WI.useCallback)((() => null !== iI.current && (0, qA.h)(iI.current)), []);

        function VI() {
          mI() || FI()
        }(0, WI.useEffect)((() => (0, OO.A)(mI)), [mI]);
        const DI = (0, WI.useMemo)((() => "inGame" === RI ? {
            text: II("settingsMenu:exitGame"),
            onClick: () => {
              (0, JA.b)()
            }
          } : (0, LI.isDiscordClient)() ? {
            text: II("settingsMenu:exitGame"),
            onClick: () => {
              NR.j.discordActivity().then((II => {
                II.exit("User exited the game")
              }))
            }
          } : null), [RI, II]),
          BI = nI && !TI,
          tI = "inGame" !== RI,
          fI = BI && tI,
          YI = tI || sI === aR.B;
        (0, WI.useLayoutEffect)((() => {
          if (fI) return dI.b.set({
            menuCoversPage: !0
          }), () => {
            dI.b.set({
              menuCoversPage: !1
            })
          }
        }), [fI]);
        const UI = (0, WI.useRef)(null);
        ! function(II, RI) {
          (0, WI.useEffect)((() => {
            var sI;
            const WI = (0, pc.e)();
            if (!RI || null === WI || !(0, pc.b)({
                site: LI.siteUsed,
                isMobileApp: (0, xI.isMobileApp)(),
                isTouchScreen: dI.b.get("isTouchScreen")
              })) return;
            const QI = null === (sI = II.current) || void 0 === sI ? void 0 : sI.querySelector(".EverythingMenuBackButton");
            return QI ? WI(QI) : void 0
          }), [II, RI])
        }(UI, BI && !(0, OO.h)(sI) && "inGame" === RI);
        const GI = (0, cI.jsx)("div", {
          className: eI()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== SI
          }),
          onClick: VI,
          children: (0, cI.jsx)(lI.o, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, cI.jsx)(xe.b, {
          showing: nI,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: CI,
          doGameplayStartStopOnShow: "inGame" === RI,
          children: (0, cI.jsx)(He.e, {
            className: eI()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: gI
            }),
            show: BI,
            children: (0, cI.jsx)(Se.c, {
              close: VI,
              togglePointerLock: !1,
              children: (0, cI.jsxs)("div", {
                className: "EverythingMenu",
                ref: UI,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": YI ? "1" : "0.85"
                },
                children: [!(0, OO.h)(sI) && (0, cI.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, cI.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [DI && (0, cI.jsx)(lI.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        DI.onClick()
                      },
                      children: DI.text
                    }), nI && zI && (0, cI.jsx)("div", {
                      ...KI,
                      className: "EverythingMenuWallet",
                      title: II("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, FR.t)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, cI.jsx)(zA.c, {})
                    })]
                  }), (0, cI.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: vI,
                    "data-pad-tabs": "1",
                    children: [(0, cI.jsxs)("div", {
                      ...rI(aR.p.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": sI === aR.p.SETTINGS ? "true" : void 0,
                      className: eI()("EverythingMenuTab", {
                        EverythingMenuTabActive: sI === aR.p.SETTINGS
                      }),
                      children: [II("general:settings"), wI("OpenSettings", "pause")]
                    }), (0, cI.jsxs)("div", {
                      ...rI(aR.p.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": sI === aR.p.CUSTOMISATION ? "true" : void 0,
                      className: eI()("EverythingMenuTab", {
                        EverythingMenuTabActive: sI === aR.p.CUSTOMISATION
                      }),
                      children: [II("general:player"), wI("OpenCharacterCustomization")]
                    }), xI.featureFlags.useSocialFeatures && (0, cI.jsxs)("div", {
                      ...rI(aR.p.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": sI === aR.p.SOCIAL ? "true" : void 0,
                      className: eI()("EverythingMenuTab", {
                        EverythingMenuTabActive: sI === aR.p.SOCIAL
                      }),
                      ...(0, BR.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, sI === aR.p.SOCIAL),
                      children: [II("socialBar:social"), (0, cI.jsx)(iA.d, {})]
                    }), AI && (0, cI.jsxs)("div", {
                      ...rI(aR.p.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": sI === aR.p.SEASON_PASS ? "true" : void 0,
                      className: eI()("EverythingMenuTab", {
                        EverythingMenuTabActive: sI === aR.p.SEASON_PASS
                      }),
                      children: [(0, cI.jsx)("span", {
                        children: AI.emoji
                      }), II("seasonPass:title")]
                    }), jI && rc && (0, cI.jsx)(WI.Suspense, {
                      fallback: jI,
                      children: (0, cI.jsx)(rc.Shown, {
                        children: jI
                      })
                    }), (0, ds.n)(qI) && (0, cI.jsxs)("div", {
                      ...rI(aR.p.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": sI === aR.p.COSMETIC_SHOP ? "true" : void 0,
                      className: eI()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: sI === aR.p.COSMETIC_SHOP
                      }),
                      children: [(0, cI.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: II("store:title")
                      }), "new" === JI && (0, cI.jsx)(Ol, {}), XI && (0, cI.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === RI && (0, cI.jsxs)("div", {
                      ...rI(aR.p.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": sI === aR.p.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: eI()("EverythingMenuTab", {
                        EverythingMenuTabActive: sI === aR.p.LOBBY_LEADERBOARD
                      }),
                      children: [II("general:lobby"), wI("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, cI.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: GI
                  })]
                }), (0, OO.h)(sI) && null === SI && GI, (0, OO.h)(sI) && null !== SI && (0, QI.createPortal)(GI, SI), (0, cI.jsxs)("div", {
                  ref: iI,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, cI.jsx)(Oe, {
                    show: sI === aR.p.SETTINGS,
                    setBeforeResumeCallback: bI
                  }), (0, cI.jsx)(Xe, {
                    show: sI === aR.p.CUSTOMISATION
                  }), (0, cI.jsx)(dM.Provider, {
                    value: HI,
                    children: (0, cI.jsx)(WI.Suspense, {
                      fallback: null,
                      children: (0, cI.jsx)(WO, {
                        show: sI === aR.p.SHOP
                      })
                    })
                  }), (0, cI.jsx)(zO, {
                    show: sI === aR.p.LOBBY_LEADERBOARD
                  }), zI && (0, cI.jsx)(cA, {
                    show: sI === aR.p.COSMETIC_SHOP
                  }), !zI && (0, cI.jsx)(hl, {
                    show: sI === aR.p.COSMETIC_SHOP
                  }), (0, cI.jsx)(CA, {
                    show: sI === aR.p.SOCIAL
                  }), (0, cI.jsx)(kc, {
                    show: sI === aR.p.SEASON_PASS
                  }), rc && sI === aR.B && (0, cI.jsx)(WI.Suspense, {
                    fallback: null,
                    children: (0, cI.jsx)(rc.Body, {})
                  })]
                }), (0, cI.jsx)(WI.Suspense, {
                  fallback: null,
                  children: (0, cI.jsx)(Kc.i, {})
                }), !(0, xI.isMobileApp)() && (0, vc.j)() && (0, pe.f)(OI.getPlayerRanks()) && (0, cI.jsx)(He.e, {
                  ref: pI,
                  className: eI()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: CI
                  }),
                  show: ZI,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, cI.jsx)(XA.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: pI
                    },
                    showing: nI && ZI,
                    verticalAlign: "center",
                    horizontalAlign: CI ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36683: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI,
      e: () => XI
    });
    sI(36690);
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1468),
      gI = sI(1829),
      MI = sI(4102),
      OI = sI(1747),
      lI = sI(3807),
      AI = sI(4860),
      cI = sI(3467),
      zI = sI(1575);

    function JI(II) {
      let {
        endsAt: RI,
        className: sI
      } = II;
      return (0, zI.jsxs)("span", {
        className: TI()("NewPlayerDealClock", sI),
        children: [(0, zI.jsx)(OI.b, {
          name: "hourglass"
        }), (0, zI.jsx)(MI.g, {
          toTime: RI
        })]
      })
    }

    function qI(II) {
      let {
        offered: RI,
        needsLogin: sI,
        busy: WI,
        highlight: QI,
        onBuy: MI
      } = II;
      const {
        t: OI
      } = (0, eI.H)(), {
        pack: JI
      } = RI, qI = (0, AI.d)(RI.package);
      return (0, zI.jsxs)("div", {
        className: TI()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: QI
        }),
        children: [(0, zI.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, zI.jsx)("img", {
            src: cI.c[RI.tier],
            alt: "",
            draggable: !1
          }), (0, zI.jsx)("span", {
            className: "NewPlayerDealTag",
            children: OI("newPlayerDeal:tag")
          })]
        }), (0, zI.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, zI.jsx)(lI.c, {
            className: "NewPlayerDealPackAmount",
            amount: JI.gems
          }), (0, zI.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: OI("newPlayerDeal:split", {
              usual: JI.usualGems.toLocaleString(),
              bonus: (JI.gems - JI.usualGems).toLocaleString()
            })
          })]
        }), (0, zI.jsx)(gI.s, {
          className: "NewPlayerDealBuy",
          loading: WI,
          onClick: MI,
          ariaLabel: OI("newPlayerDeal:buyLabel", {
            amount: JI.gems.toLocaleString(),
            price: qI
          }),
          children: OI(sI ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: qI
          })
        })]
      })
    }

    function XI(II) {
      let {
        view: RI,
        needsLogin: sI,
        busy: QI,
        highlight: gI,
        onBuy: MI
      } = II;
      const {
        t: OI
      } = (0, eI.H)();
      return (0, zI.jsxs)("div", {
        className: TI()("NewPlayerDealPacks", RI.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [RI.packs.map(((II, RI) => (0, zI.jsxs)(WI.Fragment, {
          children: [RI > 0 && (0, zI.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, zI.jsx)("i", {})
          }), (0, zI.jsx)(qI, {
            offered: II,
            needsLogin: sI,
            busy: QI,
            highlight: gI === II.pack.packageId,
            onBuy: () => {
              MI(II)
            }
          })]
        }, II.pack.packageId))), (0, zI.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, zI.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: OI("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36694: (II, RI, sI) => {
    sI.d(RI, {
      c: () => SI,
      d: () => pI
    });
    sI(36690);
    var WI = sI(4842),
      QI = sI(1872),
      TI = sI(4833),
      eI = sI(4811),
      gI = sI(4333),
      MI = sI(4340),
      OI = sI(1468),
      lI = sI(1703),
      AI = sI(1388),
      cI = sI(1829),
      zI = sI(1747),
      JI = sI(3807),
      qI = sI(4117),
      XI = sI(4074),
      wI = sI(4078),
      EI = sI(4087),
      kI = sI(1575);
    const bI = new gI.d(MI.getBillingClient, MI.addPurchaseRecordListener);

    function xI(II, RI) {
      null !== II && (0, XI.o)(II) || ((0, QI.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${RI.pack.packageId}`
      }), null !== II && (0, XI.s)(II), SI(RI.pack.gems))
    }

    function SI(II) {
      lI.NotificationProvider.showCustomPopup({
        body: RI => (0, kI.jsx)(HI, {
          gems: II,
          close: RI
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function HI(II) {
      let {
        gems: RI,
        close: sI
      } = II;
      const {
        t: WI
      } = (0, OI.H)();
      return (0, kI.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, kI.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, kI.jsx)(zI.b, {
            name: "circle-check"
          }), (0, kI.jsx)(JI.c, {
            amount: RI
          }), (0, kI.jsx)("span", {
            children: WI("newPlayerDeal:added")
          })]
        }), (0, kI.jsx)(cI.s, {
          className: "NewPlayerDealAddedOk",
          onClick: sI,
          children: WI("general:ok")
        })]
      })
    }

    function pI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: sI
      } = (0, AI.b)(), QI = (II, sI) => {
        RI(), (0, TI.b)(II, sI, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gI,
        notice: OI,
        buy: lI
      } = (0, eI.e)(QI), cI = (0, MI.usePageBillingEligible)(sI), zI = (0, wI.o)(), JI = null === zI ? !cI : zI.guest && !sI.isLoggedIn();
      return {
        purchaseUnderWay: gI,
        notice: OI,
        needsLogin: JI,
        buyPack: function(RI, TI) {
          (0, XI.A)("new_player_deal.buy", (0, EI.c)(RI.arm, II, TI.pack.packageId)), null === zI ? lI(function(II) {
            return {
              sku: II.pack.packageId,
              tier: II.tier,
              amount: II.pack.gems,
              bonusPercent: 0,
              package: II.package
            }
          }(TI), null, "newPlayerDeal", {
            followPending: !1
          }).then((II => {
            ! function(II, RI, sI) {
              const QI = (0, XI.d)(RI);
              switch (II.kind) {
                case "completed":
                  xI(QI, sI);
                  break;
                case "pending":
                case "blocked":
                  bI.followForPage(II.intentId, (() => {
                    qI.premiumCurrencyWalletStore.refresh(), xI(QI, sI)
                  }));
                  break;
                case "unknownPackage":
                  (0, XI.E)(RI, null);
                  break;
                case "failed":
                  II.errorKey === WI.b.newPlayerDealUnavailable && (0, XI.E)(RI, null)
              }
            }(II, sI, TI)
          })) : JI ? QI(TI.pack.packageId, null) : xI((0, XI.d)(sI), TI)
        }
      }
    }
  },
  36615: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(1872),
      QI = sI(1867),
      TI = sI(2596),
      eI = sI(2405),
      gI = sI(1575);

    function MI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function OI(II) {
      var RI, sI;
      let {
        title: OI,
        buttonText: lI,
        onClick: AI,
        analyticsClick: cI,
        touchPressOn: zI
      } = II;
      return (0, gI.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, WI.getAnalyticsClickAttributes)(cI),
        ...zI ? (0, QI.c)(AI, zI) : {
          onClick: AI
        },
        children: [(0, gI.jsx)(TI.e, {
          className: "ShopHyperOfferLogo"
        }), (0, gI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gI.jsx)(eI.c, {
            text: null !== (RI = MI(OI)) && void 0 !== RI ? RI : ""
          })
        }), (0, gI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gI.jsx)(eI.c, {
            text: null !== (sI = MI(lI)) && void 0 !== sI ? sI : ""
          })
        })]
      })
    }
  },
  36465: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(6142),
      eI = sI(1468),
      gI = sI(1747),
      MI = sI(1829),
      OI = sI(1895),
      lI = sI(1703),
      AI = sI(3990),
      cI = sI(1575);
    const zI = {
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

    function JI(II) {
      let {
        platform: RI
      } = II;
      const sI = "youtube" === RI;
      return (0, cI.jsxs)("span", {
        className: QI()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: sI
        }),
        children: [sI && (0, cI.jsx)(AI.d, {
          variant: "white"
        }), !sI && (0, cI.jsx)(gI.b, {
          name: zI[RI].icon,
          kit: "brands"
        })]
      })
    }

    function qI(II) {
      let {
        platform: RI,
        link: sI,
        editable: WI,
        userContext: QI,
        onLinksUpdated: AI
      } = II;
      const {
        t: qI
      } = (0, eI.H)(), XI = zI[RI];
      if (!sI && !WI) return null;

      function wI() {
        var II;
        if (!QI || !AI) return;
        lI.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: XI.name
            }
          },
          prefixText: TI.w[RI],
          placeholderText: "playBloxd",
          initialValue: null !== (II = null === sI || void 0 === sI ? void 0 : sI.handle) && void 0 !== II ? II : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: sI ? "general:remove" : void 0
        }).getResult().then((async II => {
          if ("notificationTornDown" !== II && null !== II) try {
            "submit" === II.type ? await OI.c.setSocialLink(QI, RI, II.value) : await OI.c.clearSocialLink(QI, RI), AI()
          } catch (sI) {
            console.error("Failed to update social link", sI), lI.NotificationProvider.showAlertPopup({
              title: sI.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (sI) {
        const II = `@${sI.handle}`;
        return (0, cI.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: XI.color
          },
          href: sI.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, cI.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, cI.jsx)(JI, {
              platform: RI
            }), (0, cI.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, cI.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: II
              })
            })]
          }), WI && (0, cI.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, MI._)({
              stopPropagation: !0
            }),
            onClick: II => {
              II.stopPropagation(), II.preventDefault(), wI()
            },
            children: (0, cI.jsx)(gI.b, {
              name: "pen-to-square"
            })
          }), !WI && (0, cI.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, cI.jsx)(gI.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, cI.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: XI.color
        },
        ...(0, MI._)(),
        onClick: () => {
          wI()
        },
        children: [(0, cI.jsx)(JI, {
          platform: RI
        }), (0, cI.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, cI.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: XI.name
          }), (0, cI.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: qI("homePage:profileSocialLinkAdd")
          })]
        }), (0, cI.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, cI.jsx)(gI.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function XI(II) {
      let {
        socialLinks: RI,
        editable: sI = !1,
        userContext: WI,
        onLinksUpdated: QI
      } = II;
      if (!sI && 0 === RI.length) return null;
      const eI = new Map(RI.map((II => [II.platform, II]))),
        gI = sI ? TI.u : RI.map((II => II.platform));
      return (0, cI.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, cI.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gI.map((II => (0, cI.jsx)(qI, {
            platform: II,
            link: eI.get(II),
            editable: sI,
            userContext: WI,
            onLinksUpdated: QI
          }, II)))
        })
      })
    }
  },
  36641: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1575);

    function eI(II) {
      let {
        owned: RI,
        total: sI
      } = II;
      return sI <= 1 ? null : (0, TI.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: sI
        }, ((II, sI) => (0, TI.jsx)("span", {
          className: QI()("TierPip", {
            Filled: sI < RI
          })
        }, sI)))
      })
    }
  },
  36677: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(73),
      QI = sI(5379);

    function TI() {
      const [II, RI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        let II = !0;
        return (0, QI.d)().then((() => {
          II && RI(!0)
        })), () => {
          II = !1
        }
      }), []), II
    }
  },
  36710: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(2452),
      QI = sI(1895);
    const TI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(II, RI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [WI, QI] of RI) this.pending.set(WI, QI);
        if (null !== this.timer) return;
        const sI = this.lastSentAt + 1100 - Date.now();
        sI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), sI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const RI = Array.from(this.pending, (II => {
          let [RI, sI] = II;
          return {
            vI: RI,
            KI: sI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), QI.c.updateCosmetics(II, RI).catch((II => {
          console.error("Failed to update cosmetics", II)
        }))
      }
    };

    function eI(II, RI) {
      for (const [sI, WI] of RI) II.setPlayerCosmetics(sI, WI);
      if (null === WI.gameBridge.latest("connectedGame").websocketUrl) TI.save(II, RI);
      else
        for (const [sI, QI] of RI) WI.gameBridge.send("updateMyCosmetic", {
          vI: sI,
          KI: QI
        })
    }
  },
  36714: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      i: () => JI,
      j: () => lI,
      l: () => wI,
      p: () => OI,
      r: () => AI,
      t: () => qI,
      w: () => zI
    });
    var WI = sI(3503),
      QI = sI(1969),
      TI = sI(3506),
      eI = sI(1976),
      gI = sI(36719),
      MI = sI(1511);

    function OI(II, RI, sI) {
      return !(0, WI.t)(II, RI) && !(0, WI.z)(II, RI, sI)
    }

    function lI(II, RI, sI, WI) {
      return Object.entries(II).filter((II => {
        let [QI, TI] = II;
        return RI[QI] !== TI && !OI(QI, TI, sI) && !WI(QI, TI)
      }))
    }

    function AI(II, RI) {
      return !(0, WI.y)(II, RI)
    }

    function cI(II) {
      return Object.entries(II).filter((II => {
        let [RI, sI] = II;
        return !(0, WI.t)(RI, sI)
      }))
    }

    function zI(II, RI) {
      return AI(II, RI) && cI(II).some((II => {
        let [sI, QI] = II;
        return (0, WI.z)(sI, QI, RI)
      }))
    }

    function JI(II) {
      return QI.n.find((RI => (0, QI.h)(RI) === II))
    }

    function qI(II, RI) {
      return QI.q.includes(II) && null === (0, WI.m)(II, RI)
    }

    function XI(II, RI, sI) {
      var QI;
      if (!OI(II, RI, sI)) return null;
      const eI = (0, TI.m)(II, RI).cosmeticPack;
      return qI(eI, sI) ? eI : null !== (QI = (0, WI.d)(II, RI).find((II => qI(II, sI)))) && void 0 !== QI ? QI : null
    }

    function wI(II, RI, sI) {
      const TI = function(II, RI) {
          for (const [QI, TI] of Object.entries(eI.d)) {
            var sI;
            if (!(0, gI.d)(TI.cosmetics, II) || !AI(TI.cosmetics, RI)) continue;
            const eI = null !== (sI = JI(QI)) && void 0 !== sI ? sI : TI.cosmeticPack;
            if (Object.entries(TI.cosmetics).every((II => {
                let [sI, QI] = II;
                return !OI(sI, QI, RI) || (0, WI.c)(eI, sI, QI)
              })) && qI(eI, RI)) return eI
          }
          return null
        }(RI, sI),
        lI = null === TI ? [] : [{
          kind: "characters",
          pack: TI
        }],
        cI = "characters" === II ? MI.s : [II, ...MI.s.filter((RI => RI !== II))];
      for (const eI of cI) {
        const II = RI[eI];
        if (void 0 === II || null !== TI && (0, WI.c)(TI, eI, II)) continue;
        const gI = XI(eI, II, sI);
        if (null === gI) continue;
        const MI = void 0 === (0, QI.h)(gI) ? -1 : lI.findIndex((II => II.pack === gI)); - 1 === MI ? lI.push({
          kind: eI,
          pack: gI
        }) : lI[MI] = {
          kind: "characters",
          pack: gI
        }
      }
      return lI
    }
  },
  36549: (II, RI, sI) => {
    sI.d(RI, {
      c: () => qI,
      g: () => JI
    });
    sI(36555);
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(36546);

    function gI(II, RI) {
      return Math.max(1, Math.round(II * RI))
    }

    function MI(II, RI) {
      const sI = RI * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        WI = function(II, RI) {
          if (II.lines) return gI(II.lineThickness, RI) % 2;
          if (II.dot) return gI(II.dotSize, RI) % 2;
          return OI(II, RI) % 2
        }(II, RI),
        QI = lI(II.lineThickness * sI, WI),
        TI = gI(II.lineLength, sI),
        eI = Math.round(II.gap * sI),
        MI = II.outline > 0 ? gI(II.outline, sI) : 0,
        cI = [];
      if (II.lines && (cI.push({
          x: QI + eI,
          y: 0,
          w: TI,
          h: QI,
          arm: "right"
        }), cI.push({
          x: -eI - TI,
          y: 0,
          w: TI,
          h: QI,
          arm: "left"
        }), cI.push({
          x: 0,
          y: QI + eI,
          w: QI,
          h: TI,
          arm: "down"
        }), II.tStyle || cI.push({
          x: 0,
          y: -eI - TI,
          w: QI,
          h: TI,
          arm: "up"
        }), 0 === eI && cI.push({
          x: 0,
          y: 0,
          w: QI,
          h: QI
        })), II.dot) {
        const RI = lI(II.dotSize * sI, WI),
          TI = II.lines && 0 === eI && II.dotSize > II.lineThickness ? Math.max(RI, QI + 2) : RI,
          gI = (QI - TI) / 2;
        cI.push({
          x: gI,
          y: gI,
          w: TI,
          h: TI
        })
      }
      const zI = cI.map((II => ({
        ...II,
        x: II.x - MI,
        y: II.y - MI,
        w: II.w + 2 * MI,
        h: II.h + 2 * MI
      })));
      let JI = null,
        qI = null;
      if (II.circle) {
        const RI = gI(II.circleThickness, sI),
          TI = function(II, RI) {
            return II + (II % 2 === RI ? 0 : 1)
          }(OI(II, sI), WI),
          eI = (QI - TI) / 2;
        JI = AI(eI, TI, RI), MI > 0 && (qI = AI(eI - MI, TI + 2 * MI, RI + 2 * MI))
      }
      return {
        cell: QI,
        fills: cI,
        outlines: MI > 0 ? zI : [],
        ring: JI,
        ringOutline: qI
      }
    }

    function OI(II, RI) {
      return Math.round(II.circleRadius * RI * 2 + gI(II.circleThickness, RI))
    }

    function lI(II, RI) {
      return Math.max(2 - RI, 2 * Math.round((II - RI) / 2) + RI)
    }

    function AI(II, RI, sI) {
      const WI = 2 * sI >= RI - 1;
      return {
        x: II,
        y: II,
        size: RI,
        border: Math.min(sI, Math.floor(RI / 2)),
        filled: WI
      }
    }
    var cI = sI(1575);
    const zI = 1.4;

    function JI(II, RI) {
      return II && RI ? `scale(${zI})` : "scale(1)"
    }

    function qI(II) {
      return "classic" === II.settings.style ? (0, cI.jsx)(EI, {
        ...II
      }) : (0, cI.jsx)(vI, {
        ...II
      })
    }
    const XI = .125;

    function wI(II, RI) {
      const sI = {};
      if (II.color !== eI.g.color && (sI.color = (0, eI.j)(II.color)), II.opacity !== eI.g.opacity && (sI.opacity = II.opacity / 100), II.outline !== eI.g.outline || II.outlineColor !== eI.g.outlineColor) {
        const RI = II.outline,
          WI = (0, eI.j)(II.outlineColor);
        sI.textShadow = RI > 0 ? `-${RI}px 0 ${WI}, 0 ${RI}px ${WI}, ${RI}px 0 ${WI}, 0 -${RI}px ${WI}` : "none"
      }
      if (II.size !== eI.g.size) {
        const WI = II.size / 100;
        sI.fontSize = RI ? `calc(max(1.3rem, 18px) * ${WI})` : `calc(1.3rem * ${WI})`, sI.marginTop = `-${XI}em`, sI.transformOrigin = `50% calc(50% + ${XI}em)`
      }
      return sI
    }

    function EI(II) {
      let {
        settings: RI,
        touch: sI,
        inPreview: WI,
        inEditor: TI,
        pressed: eI = !1,
        pressRef: gI
      } = II;
      return (0, cI.jsx)("div", {
        className: QI()("Crosshair", {
          Touch: sI,
          CrosshairInPreview: WI,
          CrosshairInEditor: TI || WI
        }),
        ref: gI,
        style: {
          transform: JI(eI, RI.growOnClick),
          ...wI(RI, sI)
        },
        children: "+"
      })
    }

    function kI(II, RI) {
      return II / RI + "px"
    }

    function bI(II, RI, sI, WI) {
      return {
        ...HI(II, RI, sI),
        width: kI(II.w, sI),
        height: kI(II.h, sI),
        background: WI
      }
    }

    function xI(II, RI, sI) {
      return {
        left: kI(II.x, RI),
        top: kI(II.y, RI),
        width: kI(II.size, RI),
        height: kI(II.size, RI),
        borderWidth: kI(II.border, RI),
        borderColor: sI,
        background: II.filled ? sI : void 0
      }
    }
    const SI = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function HI(II, RI, sI) {
      const [WI, QI] = II.arm ? SI[II.arm] : [0, 0], TI = Math.round(RI * sI);
      return {
        left: kI(II.x + WI * TI, sI),
        top: kI(II.y + QI * TI, sI)
      }
    }

    function pI(II) {
      return II.arm ? {
        "data-arm": II.arm,
        "data-x": II.x,
        "data-y": II.y
      } : {}
    }

    function vI(II) {
      let {
        settings: RI,
        inPreview: sI,
        inEditor: WI,
        pressed: gI = !1,
        spread: OI,
        spreadRef: lI
      } = II;
      const AI = (0, TI.useRef)(null),
        {
          box: JI,
          dpr: qI
        } = function(II) {
          const [RI, sI] = (0, TI.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, TI.useLayoutEffect)((() => {
            const RI = II.current;
            if (!RI) return;
            const WI = () => {
              const II = RI.getBoundingClientRect(),
                WI = window.devicePixelRatio || 1;
              sI((RI => RI.dpr === WI && RI.box.left === II.left && RI.box.top === II.top && RI.box.width === II.width && RI.box.height === II.height ? RI : {
                box: {
                  left: II.left,
                  top: II.top,
                  width: II.width,
                  height: II.height
                },
                dpr: WI
              }))
            };
            WI();
            const QI = new ResizeObserver(WI);
            return QI.observe(RI), window.addEventListener("resize", WI), window.addEventListener("scroll", WI, !0), () => {
              QI.disconnect(), window.removeEventListener("resize", WI), window.removeEventListener("scroll", WI, !0)
            }
          }), [II]), RI
        }(AI),
        XI = (0, TI.useRef)(qI);
      XI.current = qI;
      const wI = MI(RI, qI, gI && RI.growOnClick ? zI : 1),
        EI = function(II, RI, sI) {
          const WI = Math.round((II.left + II.width / 2) * sI - RI / 2),
            QI = Math.round((II.top + II.height / 2) * sI - RI / 2);
          return {
            x: WI / sI - II.left,
            y: QI / sI - II.top
          }
        }(JI, wI.cell, qI),
        kI = (0, eI.j)(RI.color),
        SI = (0, eI.j)(RI.outlineColor),
        vI = (0, TI.useRef)(0);
      (0, TI.useLayoutEffect)((() => {
        if (lI) return lI.current = II => {
          var RI;
          vI.current = II, null === (RI = AI.current) || void 0 === RI || RI.querySelectorAll("[data-arm]").forEach((RI => {
            Object.assign(RI.style, HI(function(II) {
              return {
                x: Number(II.dataset.x),
                y: Number(II.dataset.y),
                arm: II.dataset.arm
              }
            }(RI), II, XI.current))
          }))
        }, () => {
          lI.current = null
        }
      }), [lI]);
      const KI = null !== OI && void 0 !== OI ? OI : vI.current;
      return (0, cI.jsx)("div", {
        ref: AI,
        className: QI()("CrosshairShapes", {
          CrosshairInPreview: sI,
          CrosshairInEditor: WI || sI,
          CrosshairSpreads: void 0 !== lI
        }),
        children: (0, cI.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: EI.x,
            top: EI.y,
            opacity: RI.opacity / 100
          },
          children: (0, cI.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [wI.ringOutline && (0, cI.jsx)("div", {
              className: "CrosshairRing",
              style: xI(wI.ringOutline, qI, SI)
            }), wI.outlines.map(((II, RI) => (0, cI.jsx)("div", {
              className: "CrosshairPart",
              ...pI(II),
              style: bI(II, KI, qI, SI)
            }, `o${RI}`))), wI.ring && (0, cI.jsx)("div", {
              className: "CrosshairRing",
              style: xI(wI.ring, qI, kI)
            }), wI.fills.map(((II, RI) => (0, cI.jsx)("div", {
              className: "CrosshairPart",
              ...pI(II),
              style: bI(II, KI, qI, kI)
            }, `f${RI}`)))]
          })
        })
      })
    }
  },
  36557: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      g: () => XI,
      i: () => qI
    });
    var WI = sI(36546);
    const QI = "XH1-",
      TI = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      eI = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      gI = ["color", "outlineColor"],
      MI = 1 + 3 * gI.length + eI.length + 1,
      OI = Math.ceil(8 * MI / Math.log2(62)),
      lI = QI.length + OI;

    function AI(II) {
      let RI = 90;
      for (const sI of II) RI = 31 * RI + sI & 255;
      return RI
    }
    const cI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      zI = BigInt(cI.length);

    function JI(II, RI) {
      let sI = 0n;
      for (const QI of II) {
        const II = cI.indexOf(QI);
        if (II < 0) return null;
        sI = sI * zI + BigInt(II)
      }
      if (sI >> BigInt(8 * RI) !== 0n) return null;
      const WI = [];
      for (let QI = 0; QI < RI; QI++) WI.unshift(Number(0xffn & sI)), sI >>= 8n;
      return WI
    }

    function qI(II) {
      let RI = "shapes" === II.style ? 1 : 0;
      TI.forEach(((sI, WI) => {
        II[sI] && (RI |= 1 << WI + 1)
      }));
      const sI = [RI];
      for (const QI of gI) {
        const RI = (0, WI.i)(QI, II[QI]);
        sI.push(RI >> 16 & 255, RI >> 8 & 255, 255 & RI)
      }
      for (const QI of eI) {
        const {
          min: RI,
          step: TI
        } = WI.e[QI];
        sI.push(Math.round(((0, WI.i)(QI, II[QI]) - RI) / TI))
      }
      return sI.push(AI(sI)), QI + function(II, RI) {
        let sI = 0n;
        for (const QI of II) sI = sI << 8n | BigInt(QI);
        let WI = "";
        for (let QI = 0; QI < RI; QI++) WI = cI[Number(sI % zI)] + WI, sI /= zI;
        return WI
      }(sI, OI)
    }

    function XI(II) {
      for (const RI of II.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${OI}})`, "gi"))) {
        const II = wI(JI(RI[1], MI));
        if (II) return II
      }
      return null
    }

    function wI(II) {
      if (!II || II.length !== MI || AI(II.slice(0, -1)) !== II[II.length - 1]) return null;
      const RI = II[0],
        sI = {
          ...WI.g,
          style: 1 & RI ? "shapes" : "classic"
        };
      TI.forEach(((II, WI) => {
        sI[II] = 0 !== (RI & 1 << WI + 1)
      }));
      let QI = 1;
      for (const WI of gI) sI[WI] = II[QI] << 16 | II[QI + 1] << 8 | II[QI + 2], QI += 3;
      for (const TI of eI) {
        const {
          min: RI,
          step: eI
        } = WI.e[TI];
        sI[TI] = (0, WI.i)(TI, RI + II[QI] * eI), QI++
      }
      return sI
    }
  },
  36546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      g: () => QI,
      i: () => TI,
      j: () => OI,
      l: () => MI,
      m: () => lI,
      p: () => gI,
      q: () => eI
    });
    const WI = {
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
      QI = Object.freeze({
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

    function TI(II, RI) {
      var sI;
      const {
        min: TI,
        max: eI,
        step: gI
      } = WI[II];
      if (!Number.isFinite(RI)) return QI[II];
      const MI = (null !== (sI = String(gI).split(".")[1]) && void 0 !== sI ? sI : "").length,
        OI = Number((Math.round(RI / gI) * gI).toFixed(MI));
      return Math.min(eI, Math.max(TI, OI))
    }

    function eI(II, RI, sI) {
      const WI = "number" === typeof sI ? TI(RI, sI) : sI;
      return {
        ...II,
        [RI]: WI
      }
    }

    function gI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(QI).every((WI => sI.includes(WI) || II[WI] === RI[WI]))
    }

    function MI(II) {
      return gI(II, QI)
    }

    function OI(II) {
      return `#${II.toString(16).padStart(6,"0")}`
    }

    function lI(II) {
      const RI = /^#?([0-9a-f]{6})$/i.exec(II.trim());
      return RI ? parseInt(RI[1], 16) : null
    }
  },
  36566: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI,
      h: () => cI
    });
    var WI = sI(73),
      QI = sI(43),
      TI = sI(36557),
      eI = sI(36546);
    const gI = "crosshairCode";
    let MI = null;
    const OI = new Set;

    function lI() {
      if (null === MI) {
        var II;
        const RI = QI.j.getItem(gI);
        MI = null !== (II = "string" === typeof RI ? (0, TI.g)(RI) : null) && void 0 !== II ? II : eI.g
      }
      return MI
    }

    function AI(II) {
      MI = II, (0, eI.l)(II) ? QI.j.removeItem(gI) : QI.j.setItem(gI, (0, TI.i)(II));
      for (const RI of OI) RI()
    }

    function cI() {
      const [II, RI] = (0, WI.useState)(lI);
      return (0, WI.useEffect)((() => {
        const II = () => {
          RI(lI())
        };
        return II(), sI = II, OI.add(sI), () => {
          OI.delete(sI)
        };
        var sI
      }), []), II
    }
  },
  36647: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      e: () => eI,
      i: () => TI
    });
    var WI = sI(73);
    const QI = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(II) {
        var RI;
        return null !== (RI = this.inFlight.get(II)) && void 0 !== RI ? RI : 0
      }
      setInFlight(II, RI) {
        this.getInFlight(II) !== RI && (this.inFlight.set(II, RI), this.notify())
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      getLanding(II) {
        var RI, sI;
        return null !== (RI = null === (sI = this.landings.get(II)) || void 0 === sI ? void 0 : sI.at(-1)) && void 0 !== RI ? RI : null
      }
      hasLanding(II, RI) {
        var sI, WI;
        return null !== (sI = null === (WI = this.landings.get(II)) || void 0 === WI ? void 0 : WI.includes(RI)) && void 0 !== sI && sI
      }
      addLanding(II, RI) {
        var sI;
        const WI = null !== (sI = this.landings.get(II)) && void 0 !== sI ? sI : [];
        return this.landings.set(II, [...WI, RI]), this.notify(), () => {
          this.landings.set(II, this.landings.get(II).filter((II => II !== RI))), this.notify()
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
    };

    function TI(II, RI) {
      const [sI, TI] = (0, WI.useState)((() => QI.getInFlight(II)));
      return (0, WI.useLayoutEffect)((() => {
        const RI = () => {
          TI(QI.getInFlight(II))
        };
        return RI(), QI.subscribe(RI)
      }), [II]), Math.max(0, RI - sI)
    }

    function eI(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, WI.useLayoutEffect)((() => {
        if (sI) return QI.addLanding(II, RI.current)
      }), [II, RI, sI])
    }
  },
  36578: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => eI,
      j: () => MI,
      l: () => OI,
      m: () => gI
    });
    var WI = sI(117),
      QI = sI(2212);
    const TI = ".bloxdreplay",
      eI = "application/octet-stream";

    function gI() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${TI}`
    }

    function MI() {
      return !(0, WI.isMobileApp)()
    }

    function OI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI();
      return (0, QI.d)(new Blob([II], {
        type: eI
      }), RI), RI
    }
  },
  36759: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      h: () => TI
    });
    var WI = sI(10966);
    let QI = {
      open: async () => {
        throw new Error(WI.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function TI(II) {
      QI = II
    }

    function eI() {
      return QI
    }
  },
  10966: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => OI,
      h: () => lI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = 1500,
      TI = 1e3,
      eI = {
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
      gI = new Set(Object.values(eI).filter((II => "Error" === II.type)).map((II => II.text)));

    function MI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function OI(II) {
      WI.m.QA("hideBottomMessage", II.text)
    }

    function lI(II) {
      var RI;
      const sI = null !== (RI = II.timeoutMs) && void 0 !== RI ? RI : "Error" === II.type ? QI : TI;
      WI.m.QA("showBottomMessage", {
        message: II.text,
        timeoutLength: sI,
        type: II.type
      })
    }
  },
  36537: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => QI
    });
    var WI = sI(30);

    function QI(II, RI) {
      return II && !RI
    }

    function TI() {
      return QI(WI.b.get("isTouchScreen"), WI.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6307: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => TI,
      h: () => QI
    });
    let WI = null;

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }

    function eI(II) {
      return "bloxd" === II.site && !II.isMobileApp && !II.isTouchScreen
    }
  },
  36654: (II, RI, sI) => {
    sI.d(RI, {
      B: () => MI,
      C: () => lI,
      D: () => wI,
      b: () => TI,
      f: () => QI,
      j: () => gI,
      l: () => AI,
      m: () => OI,
      q: () => eI,
      r: () => JI,
      s: () => qI,
      t: () => EI,
      x: () => cI
    });
    var WI = sI(421);
    const QI = "bedwarsHud:",
      TI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function eI(II) {
      if ("" !== II) return {
        "--team": (0, WI.db)(II),
        "--teamText": (0, WI.hb)(II)
      }
    }

    function gI(II) {
      return `${(0,WI.bb)(II)} Bed`
    }

    function MI(II) {
      const RI = /^_?(\w+) Bed$/.exec(II);
      return RI ? (0, WI.V)(RI[1]) : null
    }

    function OI(II, RI) {
      return II(`${QI}team_${RI}`)
    }

    function lI(II, RI) {
      return [...II.filter((II => {
        let [sI] = II;
        return sI === RI
      })), ...II.filter((II => {
        let [sI] = II;
        return sI !== RI
      }))]
    }

    function AI(II, RI) {
      return II(`${QI}phase_${RI}`)
    }

    function cI(II) {
      switch (II) {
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
    const zI = new Set(["armour", "damage", "generator"]);

    function JI(II, RI, sI) {
      return zI.has(RI) ? II(`${QI}upgrade_${RI}`, {
        level: (0, WI.Z)(sI)
      }) : II("alarm" === RI && sI >= 2 ? `${QI}upgrade_recallAlarm` : `${QI}upgrade_${RI}`)
    }

    function qI(II) {
      return II.chest ? null : TI.map((RI => {
        let sI = 0;
        for (const QI of II.player) {
          var WI;
          if ((null === QI || void 0 === QI ? void 0 : QI.name) === RI) sI += null !== (WI = QI.amount) && void 0 !== WI ? WI : 1
        }
        return sI
      })).join(",")
    }

    function XI(II) {
      return II.split(",").map(Number)
    }

    function wI(II, RI) {
      const sI = null === RI ? void 0 : XI(RI);
      return Object.fromEntries(TI.map(((RI, WI) => {
        var QI;
        const TI = II[RI],
          eI = null !== (QI = null === TI || void 0 === TI ? void 0 : TI.amount) && void 0 !== QI ? QI : 0,
          gI = null === TI || void 0 === TI ? void 0 : TI.inventoryAmount;
        return [RI, sI && void 0 !== gI ? Math.max(0, eI + sI[WI] - gI) : eI]
      })))
    }

    function EI(II, RI) {
      const sI = XI(RI);
      return TI.every(((RI, WI) => {
        var QI;
        return (null === (QI = II[RI]) || void 0 === QI ? void 0 : QI.inventoryAmount) === sI[WI]
      }))
    }
  },
  36501: (II, RI, sI) => {
    function WI(II, RI) {
      return II && !RI
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  36521: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(1611);

    function QI() {
      var II, RI;
      return null !== (II = null === (RI = screen.orientation) || void 0 === RI ? void 0 : RI.type) && void 0 !== II ? II : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const TI = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && QI() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = QI(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, WI.rq)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const II of this.resizers) II()
          }
        }), 1e3)
      }
      heldSizer(II) {
        let RI = !1;
        return () => {
          if (RI && this.isHeld()) return null;
          const sI = II();
          return RI ||= null !== sI, sI
        }
      }
      onRelease(II) {
        return this.resizers.add(II), () => {
          this.resizers.delete(II)
        }
      }
    }
  },
  36463: (II, RI, sI) => {
    sI.d(RI, {
      e: () => EI,
      i: () => OI,
      m: () => qI,
      n: () => JI
    });
    var WI = sI(197),
      QI = sI(1541),
      TI = sI(1475),
      eI = sI(1394),
      gI = sI(2192);
    const MI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function OI(II) {
      return MI[II]
    }

    function lI(II) {
      return (0, gI.b)(II) ? "outdated" : II instanceof WI.c ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function AI(II, RI, sI) {
      return (0, eI.postJsonWithMetricsCookiesAndJsonResponse)(`${TI.clientSideServerUrls.indexUrl}${RI}`, sI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", RI, II), {
        outcome: "failed",
        failure: lI(II)
      })))
    }

    function cI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function zI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function JI(II) {
      const RI = await AI(II, "/index/name/random", {});
      return cI(RI) ? RI : "err" in RI ? zI(RI.err) : (II.setPlayerName(RI.name), {
        outcome: "changed",
        name: RI.name
      })
    }
    async function qI(II, RI) {
      const sI = await AI(II, "/index/name/update", {
        name: RI
      });
      return cI(sI) ? sI : "err" in sI ? zI(sI.err) : sI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(RI), {
        outcome: "changed",
        name: RI
      })
    }

    function XI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const WI = 1 === RI ? 1 : 10 ** (RI - 1),
        TI = String(WI + Math.floor(sI() * (10 ** RI - WI)));
      return `${II.slice(0,QI.h-RI)}${TI}`
    }
    const wI = [1, 2, 3, 4];
    async function EI(II, RI) {
      const sI = await qI(II, RI);
      if ("taken" !== sI.outcome) return sI;
      for (const WI of wI) {
        const sI = XI(RI, WI),
          QI = await qI(II, sI);
        if ("taken" !== QI.outcome) return QI
      }
      return {
        outcome: "taken"
      }
    }
  },
  36525: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => MI
    });
    var WI = sI(30);
    const QI = 24,
      TI = "farNametags",
      eI = 1e5;

    function gI() {
      var II;
      return null === (II = WI.b.get("showDistantNametags")) || void 0 === II || II
    }

    function MI() {
      var II;
      return null !== (II = function() {
        const II = new URLSearchParams(window.location.search).get(TI),
          RI = null === II || "" === II ? NaN : Number(II);
        return Number.isFinite(RI) && RI >= 0 ? Math.min(RI, eI) : null
      }()) && void 0 !== II ? II : gI() ? 0 : QI
    }
  },
  36531: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      e: () => AI,
      i: () => lI
    });
    var WI = sI(316),
      QI = sI(117),
      TI = sI(155),
      eI = sI(148),
      gI = sI(766);
    const MI = new Set(["mali_bifrost"]);

    function OI() {
      if (gI.g) return;
      const II = (0, QI.pageOperatingSystem)();
      if ("android" !== II && "windows" !== II || (0, gI.c)("webgl_default")) return;
      if ("windows" === II) return II => "qualcomm" === (0, QI.normaliseGpuVendor)((0, eI.d)(II).vendor);
      const RI = (0, TI.m)(),
        sI = null === RI ? (0, WI.p)() : (0, WI.e)(RI.vendor, RI.renderer);
      return null !== sI && MI.has(sI) ? II => (0, WI.k)((0, eI.d)(II).vendor, sI) : void 0
    }

    function lI(II, RI) {
      return II ? () => !0 : RI()
    }
    async function AI(II) {
      try {
        const RI = lI(II, OI),
          sI = navigator.gpu;
        if (void 0 === RI || void 0 === sI) return !1;
        const WI = await (0, eI.n)(sI, {
          seed: !1,
          compatibility: RI
        });
        return "string" !== typeof WI && WI.compatibility && !(0, eI.g)(WI.adapter)
      } catch (RI) {
        return console.error("WebGPU compatibility-mode adapter request failed.", RI), !1
      }
    }
  },
  36657: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      d: () => eI
    });
    const WI = [{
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

    function QI(II) {
      let RI, sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const RI = II < 0 ? "-" : "",
            sI = Math.abs(II);
          return sI >= 10 ? `${RI}${sI.toFixed(1).replace(/\.0$/,"")}` : `${RI}${sI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        RI = BigInt(Math.floor(II))
      } else RI = II;
      const QI = RI < 0n ? -RI : RI,
        TI = RI < 0n ? "-" : "",
        eI = QI.toString();
      if (eI.length <= sI) return `${TI}${eI}`;
      const gI = 3 * Math.floor((eI.length - 1) / 3);
      if (gI < 3) return `${TI}${eI}`;
      if (gI > 3 * WI.length) {
        const II = eI[0],
          RI = eI.slice(1, 3).replace(/0+$/, "");
        return `${TI}${RI?`${II}.${RI}`:II}e${eI.length-1}`
      }
      const {
        threshold: MI,
        suffix: OI
      } = WI[WI.length - gI / 3], lI = QI / MI, AI = Number(1000n * (QI % MI) / MI), cI = Number(lI) + AI / 1e3;
      let zI;
      return zI = cI >= 100 ? Math.floor(cI).toString() : cI >= 10 ? cI.toFixed(1).replace(/\.0$/, "") : cI.toFixed(2).replace(/\.?0+$/, ""), `${TI}${zI}${OI}`
    }
    const TI = WI.map((II => {
      let {
        threshold: RI,
        suffix: sI
      } = II;
      return {
        threshold: Number(RI),
        suffix: sI
      }
    })).filter((II => {
      let {
        threshold: RI
      } = II;
      return Number.isFinite(RI)
    }));

    function eI(II) {
      const RI = Math.abs(II),
        sI = II < 0 ? "-" : "";
      for (const {
          threshold: WI,
          suffix: QI
        }
        of TI)
        if (RI >= WI) {
          const II = RI / WI;
          if (II >= 1e3) return `${sI}${RI.toExponential(2).replace("e+","e")}`;
          let TI;
          return TI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${sI}${TI}${QI}`
        } return `${sI}${RI}`
    }
  },
  36604: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      h: () => cI,
      k: () => AI,
      n: () => eI,
      o: () => OI,
      s: () => MI
    });
    var WI = sI(421);
    const QI = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      TI = {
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

    function eI(II) {
      var RI;
      return null !== (RI = TI[II]) && void 0 !== RI ? RI : {
        translationKey: ""
      }
    }
    const gI = {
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

    function MI(II) {
      return QI.includes(II)
    }

    function OI(II) {
      var RI;
      return !0 === (null === II || void 0 === II || null === (RI = II.customAttributes) || void 0 === RI ? void 0 : RI.cannotEnchant)
    }

    function lI(II, RI) {
      const {
        max: sI
      } = gI[II].at(-1);
      return RI <= sI
    }

    function AI(II) {
      const RI = Math.sin(II / 80),
        sI = II => {
          if (II <= 0) return 0;
          if (II > 1) return 1;
          let RI = 0;
          const sI = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let WI = 0; WI < sI.length; WI++) {
            RI += (WI % 2 === 0 ? 1 : -1) * sI[WI] * Math.pow(II, 2 + WI) / (2 + WI)
          }
          return 72 * RI
        },
        WI = .3 - .78 * RI,
        QI = .5 - .78 * RI,
        TI = .6 - .7 * RI,
        eI = .8 - .6 * RI;
      let gI = sI(WI),
        MI = sI(QI) - gI,
        OI = sI(TI) - MI - gI,
        lI = sI(eI) - OI - MI - gI;
      WI < .041 && (MI /= 1 - gI, OI /= 1 - gI, lI /= 1 - gI, gI = 0), QI < .041 && (gI /= 1 - MI, OI /= 1 - MI, lI /= 1 - MI, MI = 0), TI < .041 && (gI /= 1 - OI, MI /= 1 - OI, lI /= 1 - OI, OI = 0), eI < .041 && (gI /= 1 - lI, MI /= 1 - lI, OI /= 1 - lI, lI = 0);
      return {
        commonProb: gI,
        uncommonProb: MI,
        rareProb: OI,
        epicProb: lI,
        legendaryProb: 1 - (lI + OI + MI + gI)
      }
    }

    function cI(II, RI) {
      const {
        min: sI,
        max: QI
      } = gI[II][RI], TI = WI.b.sampleUniformIntDistribution(sI, QI, "includeMax");
      return {
        ...AI(TI),
        level: TI
      }
    }
  },
  36703: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = 10
  },
  36592: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI,
      i: () => QI,
      j: () => gI,
      m: () => TI,
      q: () => eI
    });
    const WI = 4194304,
      QI = 16777216,
      TI = 25,
      eI = 4096,
      gI = 8192
  },
  36586: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => MI,
      f: () => QI,
      i: () => gI,
      j: () => eI,
      m: () => lI,
      n: () => OI,
      r: () => AI
    });
    var WI = sI(36592);
    const QI = "/v1/part",
      TI = "/v1/finish",
      eI = "/v1/release",
      gI = "/v1/relay",
      MI = WI.e,
      OI = 6e4,
      lI = 15e3;

    function AI(II) {
      return Math.ceil(II / 16384 * 1e3)
    }
  },
  36555: () => {},
  36690: () => {},
  14872: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  16070: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  17585: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  18103: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);