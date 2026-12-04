export const id = 100;
export const ids = [100, 250];
export const modules = {
  36591: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF,
      g: () => oF,
      j: () => rF,
      m: () => GF
    });
    var KF = IF(3950),
      sF = IF(3957),
      AF = IF(1600),
      uF = IF(1393),
      iF = IF(1316),
      bF = IF(1490);

    function oF(FF, cF) {
      return null === FF ? null : {
        collected: new Set(FF.collected),
        ownedPacks: cF
      }
    }

    function rF(FF, cF, IF) {
      return null !== FF && !(0, KF.e)(sF.b, cF, IF, FF.collected, FF.ownedPacks)
    }

    function GF(FF, cF) {
      return Object.entries(cF).some((cF => {
        let [IF, KF] = cF;
        return rF(FF, IF, KF)
      }))
    }

    function kF(FF) {
      let {
        locked: cF,
        children: IF
      } = FF;
      return cF ? (0, bF.jsx)(QF, {
        children: IF
      }) : IF
    }

    function QF(FF) {
      var cF;
      let {
        children: IF
      } = FF;
      const {
        t: KF
      } = (0, uF.F)(), {
        userContext: sF
      } = (0, iF.e)(), oF = null !== (cF = sF.dailyDrop) && void 0 !== cF && cF.hidden ? KF("dailyDrop:lockedFromHidden") : KF("dailyDrop:lockedFrom");
      return (0, bF.jsx)(AF.h, {
        tooltipInner: (0, bF.jsx)(bF.Fragment, {
          children: oF
        }),
        children: IF
      })
    }
  },
  36281: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      EverythingMenu: () => GQ
    });
    var KF = IF(83),
      sF = IF(103),
      AF = IF(1294),
      uF = IF.n(AF),
      iF = IF(1625),
      bF = IF(1393),
      oF = IF(2508),
      rF = IF(1714),
      GF = IF(1307),
      kF = IF(1490);

    function QF(FF) {
      return !!FF.iconElement || !!FF.faIcon
    }

    function YF(FF) {
      var cF;
      let {
        items: IF,
        link: KF,
        onClick: sF,
        selectedItemId: AF,
        className: YF,
        padStartsOnTab: zF = !0
      } = FF;
      const {
        t: BF
      } = (0, bF.F)(), JF = (0, GF.k)(), SF = [];
      for (const uF of IF) {
        var VF;
        const FF = SF[SF.length - 1];
        var tF;
        if (FF && FF.title === (null !== (VF = uF.section) && void 0 !== VF ? VF : null)) FF.items.push(uF);
        else SF.push({
          title: null !== (tF = uF.section) && void 0 !== tF ? tF : null,
          items: [uF]
        })
      }
      const RF = JF && IF.every(QF);
      return (0, kF.jsxs)("div", {
        className: uF()("MenuSideBarBody", YF),
        "data-pad-tabs": "2",
        children: [SF.map(((FF, cF) => {
          var IF;
          return (0, kF.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [FF.title && (0, kF.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: BF(FF.title)
            }), FF.items.map((FF => {
              var cF;
              const IF = QF(FF);
              return (0, kF.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": AF === FF.id ? "true" : void 0,
                "data-pad-default-focus": zF && AF === FF.id || void 0,
                className: uF()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: AF === FF.id
                }),
                onClick: () => {
                  sF(FF.id)
                },
                children: [IF && (0, kF.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (cF = FF.iconElement) && void 0 !== cF ? cF : (0, kF.jsx)(iF.b, {
                    name: FF.faIcon
                  })
                }), (!JF || !IF) && (0, kF.jsx)("div", {
                  children: BF(FF.title)
                }), FF.redDot && (0, kF.jsx)(oF.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, FF.id)
            }))]
          }, null !== (IF = FF.title) && void 0 !== IF ? IF : cF)
        })), KF && (0, kF.jsxs)("div", {
          ...(0, rF.Y)(),
          "data-pad-destructive": null === (cF = KF.padDestructive) || void 0 === cF || cF || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": RF ? BF(KF.title) : void 0,
          title: RF ? BF(KF.title) : void 0,
          onClick: KF.onClick,
          children: [(0, kF.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, kF.jsx)(iF.b, {
              name: KF.faIcon
            })
          }), !RF && (0, kF.jsx)("div", {
            children: BF(KF.title)
          }), !RF && (0, kF.jsx)(iF.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var zF = IF(5901);

    function BF(FF) {
      let {
        columnRef: cF,
        shown: IF = !0,
        ...sF
      } = FF;
      const AF = (0, KF.useRef)(null),
        {
          before: bF,
          after: oF
        } = (0, zF.f)(AF, "y");
      return (0, KF.useLayoutEffect)((() => {
        const FF = AF.current,
          cF = FF.querySelector(".ActiveMenuSideBarBodyTab");
        if (!cF || 0 === FF.clientHeight) return;
        const IF = parseFloat(getComputedStyle(FF).scrollPaddingTop) || 0,
          KF = FF.getBoundingClientRect(),
          sF = cF.getBoundingClientRect();
        sF.top < KF.top + IF ? FF.scrollTop -= KF.top + IF - sF.top : sF.bottom > KF.bottom - IF && (FF.scrollTop += sF.bottom - (KF.bottom - IF))
      }), [sF.selectedItemId, IF]), (0, kF.jsxs)("div", {
        ref: cF,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, kF.jsx)("div", {
          ref: AF,
          className: uF()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: bF,
            MenuSidebarScrollMoreBelow: oF
          }),
          children: (0, kF.jsx)(YF, {
            ...sF
          })
        }), oF && (0, kF.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, kF.jsx)(iF.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var JF = IF(3361),
      SF = IF(1316),
      VF = IF(3761),
      tF = IF(4905),
      RF = IF(120),
      pF = IF(2300),
      fF = IF(3621),
      MF = IF(3623),
      eF = IF(1955),
      DF = IF(1722),
      LF = IF(6714),
      CF = IF(26),
      xF = IF(36289);

    function aF(FF) {
      let {
        setApplySettingsCallback: cF
      } = FF;
      const {
        clientEscMenuOptions: IF
      } = (0, CF.n)(["clientEscMenuOptions"]), [sF, AF] = (0, KF.useState)(!1), [uF, iF] = (0, KF.useState)(!1), [bF, oF] = (0, KF.useState)(6400), [GF, QF] = (0, KF.useState)(3600), [YF, zF] = (0, KF.useState)(!1), [BF, JF] = (0, KF.useState)(!1);

      function SF(FF) {
        const cF = "screenshot" === FF ? iF : AF;
        cF(!0);
        const IF = YF ? "normals" : BF ? "depth" : null;
        xF.devTools.downloadScene(FF, {
          width: bF,
          height: GF,
          colouring: IF
        }).catch((FF => {
          console.error("Couldn't download the scene", FF)
        })).finally((() => {
          cF(!1)
        }))
      }
      return (0, kF.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, kF.jsx)(LF.c, {
          label: "Disable Ambient Occlusion",
          checked: IF.disableAmbientOcclusion,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              disableAmbientOcclusion: FF
            }), cF((() => LF.i))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), xF.devTools.supports("ambientLight") && (0, kF.jsx)(LF.h, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: IF.ambientLightIntensity,
          onChange: FF => {
            xF.devTools.setAmbientLightIntensity(FF).then((() => {
              CF.c.setClientEscMenuOptions({
                ambientLightIntensity: FF
              })
            })).catch((FF => {
              console.error("Couldn't set the ambient light", FF)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), xF.devTools.supports("weaponRaycasts") && (0, kF.jsx)(LF.c, {
          label: "Show Weapon Raycasts",
          checked: IF.showWeaponRaycasts,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              showWeaponRaycasts: FF
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), xF.devTools.supports("sceneDownload") && (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, kF.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, kF.jsx)(LF.c, {
              label: "Apply normal-based coloring",
              checked: YF,
              onClick: FF => {
                zF(FF), FF && JF(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, kF.jsx)(LF.c, {
              label: "Apply depth-based coloring",
              checked: BF,
              onClick: FF => {
                JF(FF), FF && zF(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, kF.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, kF.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, kF.jsx)(eF.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (FF, cF) => {
                  const IF = parseInt(FF) || 6400;
                  oF(IF)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: bF.toString()
              }), (0, kF.jsx)("span", {
                children: "X"
              }), (0, kF.jsx)(eF.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (FF, cF) => {
                  const IF = parseInt(FF) || 3600;
                  QF(IF)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: GF.toString()
              })]
            }), (0, kF.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, kF.jsxs)(rF.e, {
                onClick: () => {
                  SF("screenshot")
                },
                disabled: uF,
                children: [uF && (0, kF.jsx)(DF.b, {}), "Download Screenshot"]
              }), (0, kF.jsxs)(rF.e, {
                onClick: () => {
                  SF("glb")
                },
                disabled: sF,
                children: [sF && (0, kF.jsx)(DF.b, {}), "Download GLB"]
              })]
            })]
          }), (0, kF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var qF = IF(10926),
      PF = IF(810),
      TF = IF(1322),
      dF = IF(6019),
      XF = IF(36305),
      yF = IF(4711),
      lF = IF(4826),
      HF = IF(1775),
      OF = IF(1467),
      UF = IF(769),
      hF = IF(2470),
      mF = IF(2574),
      nF = IF(1756),
      ZF = IF(450),
      jF = IF(709),
      NF = IF(3629),
      wF = IF(2421);
    const EF = "store:retiredRankEnds";

    function gF(FF) {
      let {
        until: cF,
        className: IF
      } = FF;
      const {
        t: KF,
        selectedLanguage: sF
      } = (0, bF.F)(), AF = new Date(cF).toLocaleDateString((0, bF.n)(sF.code, EF), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, kF.jsx)("span", {
        className: IF,
        children: KF(EF, {
          date: AF
        })
      })
    }
    var WF = IF(727),
      vF = IF(4847),
      Fc = IF(1590),
      cc = IF(4029),
      Ic = IF(4844);

    function Kc(FF) {
      let {
        preview: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), KF = (0, Ic.g)(cF, "store:retiredRankRefundText");
      return (0, kF.jsx)(kF.Fragment, {
        children: IF("store:retiredRankRefundText", {
          time: KF,
          amount: cF.premiumCurrency.toLocaleString()
        })
      })
    }

    function sc(FF, cF) {
      Fc.NotificationProvider.showAlertPopup({
        title: FF,
        textOpts: cF,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Ac(FF, cF, IF) {
      const KF = cF instanceof WF.d ? cF.errorMessageForUser : null;
      null === KF && console.error(`Retired rank refund: ${FF} failed:`, cF), sc(null !== KF && void 0 !== KF ? KF : IF)
    }

    function uc(FF) {
      let {
        className: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), [sF, AF] = (0, KF.useState)(!1);
      return (0, kF.jsx)(rF.h, {
        className: cF,
        loading: sF,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          AF(!0), async function() {
            let FF;
            try {
              FF = await (0, vF.i)()
            } catch (cF) {
              return void Ac("loading the preview", cF, "store:rankCheckFailed")
            }
            if (!0 === await Fc.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, kF.jsx)(Kc, {
                  preview: FF
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const FF = await (0, vF.n)();
              (await TF.userContextManager.getCurrentUserContext()).setRanks(FF.ranks), cc.premiumCurrencyWalletStore.refresh(), sc("store:retiredRankRefunded", {
                title: {
                  amount: FF.premiumCurrency.toLocaleString()
                }
              })
            } catch (cF) {
              Ac("refunding", cF, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            AF(!1)
          }))
        },
        children: IF("store:retiredRankRefund")
      })
    }
    var ic = IF(4849),
      bc = IF(2387),
      oc = IF(4259),
      rc = IF(2402),
      Gc = IF(1180),
      kc = IF(4252);
    const Qc = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function Yc(FF, cF) {
      return null !== cF && void 0 !== cF ? cF : oc.i[FF]
    }

    function zc(FF, cF) {
      let {
        store: IF,
        managementUrl: KF
      } = FF;
      if (!(0, oc.d)(IF)) return null;
      return {
        store: IF,
        url: IF === cF || !(0, rc.d)(cF) ? Yc(IF, KF) : null
      }
    }
    async function Bc() {
      try {
        return function(FF) {
          const cF = new Map;
          for (const {
              store: IF,
              status: KF,
              autoRenewStatus: sF,
              managementUrl: AF
            }
            of Object.values(FF.subscriptions)) !(0, oc.d)(IF) || (0, oc.f)(KF) || "willNotRenew" === sF || cF.has(IF) || cF.set(IF, Yc(IF, AF));
          return Array.from(cF, (FF => {
            let [cF, IF] = FF;
            return {
              store: cF,
              managementUrl: IF
            }
          }))
        }(await (0, Gc.i)((0, kc.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (FF) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", FF), null
      }
    }
    var Jc = IF(4247),
      Sc = IF(147),
      Vc = IF(2564),
      tc = IF(1910),
      Rc = IF(1442),
      pc = IF(4737);

    function fc(FF, cF, IF) {
      const KF = jF.m[(0, jF.i)(jF.m, cF)],
        sF = void 0 === KF ? void 0 : (0, Sc.d)(FF.entitlements, KF.entitlementId);
      return void 0 === sF || null === sF.expiresAt || (0, oc.c)(sF) <= IF ? null : sF.willRenew && null === sF.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(sF.expiresAt, IF)
      } : {
        renews: !1,
        at: (0, oc.c)(sF)
      }
    }
    var Mc = IF(4724);
    const ec = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function Dc() {
      (0, Vc.f)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function Lc() {
      try {
        var FF;
        const {
          offering: cF
        } = await (0, kc.getBillingClient)().getOfferings((0, NF.r)(jF.f.id).placementId);
        return null !== (FF = null === cF || void 0 === cF ? void 0 : cF.packages.find(Mc.isPricedPackage)) && void 0 !== FF ? FF : null
      } catch (cF) {
        return console.warn("Billing: loading the rank plan's price failed:", cF), null
      }
    }

    function Cc(FF) {
      const {
        userContext: cF
      } = (0, SF.e)(), {
        superRankInfo: IF
      } = cF, sF = (0, bc.usePurchasesAllowed)(), AF = (0, ZF.Rc)(IF), uF = FF && sF && (AF || cF.ranksMayChange), [iF, bF] = (0, KF.useState)(null), [oF, rF] = (0, KF.useState)(!1), [GF, kF] = (0, KF.useState)(!1), [QF, YF] = (0, KF.useState)(null);
      (0, KF.useEffect)((() => {
        if (!uF) return;
        let FF = !1;
        const IF = () => {
          Promise.all([(0, kc.getBillingClient)().getSubscriptions(), Lc()]).then((IF => {
            let [KF, sF] = IF;
            FF || (bF({
              for: cF,
              answer: KF,
              pkg: sF
            }), rF(!1))
          }), (cF => {
            console.error("Billing: loading the player's subscriptions failed:", cF), FF || rF(!0)
          }))
        };
        IF();
        const KF = tc.e.addRefetchListener("billing", IF);
        return () => {
          FF = !0, KF()
        }
      }), [uF, cF]);
      const zF = uF && AF && null !== iF && iF.for === cF ? function(FF, cF, IF, KF) {
        var sF;
        const {
          customerInfo: AF,
          actions: uF
        } = FF, iF = jF.m[(0, jF.i)(jF.m, cF)], bF = void 0 === iF ? void 0 : (0, Sc.d)(AF.entitlements, iF.entitlementId), oF = fc(AF, cF, KF);
        if (void 0 === bF || null === oF) return null;
        const rF = Object.entries(AF.subscriptions).find((FF => {
          let [, cF] = FF;
          return cF.productId === bF.productId && cF.store === bF.store && !(0, oc.f)(cF.status)
        }));
        if (void 0 === rF) return null;
        const [GF, kF] = rF, QF = (0, bc.getBillingStore)(), YF = (null === IF || void 0 === IF ? void 0 : IF.productId) === kF.productId && kF.store === QF;
        return {
          key: GF,
          tierId: cF,
          info: kF,
          actions: null !== (sF = (0, Sc.d)(uF, GF)) && void 0 !== sF ? sF : ec,
          date: oF,
          pkg: YF ? IF : null,
          storePage: zc(kF, QF)
        }
      }(iF.answer, IF.tier, iF.pkg, Date.now()) : null;

      function BF() {
        return !(0, bc.sessionActsForAccount)(cF) && (Dc(), !0)
      }

      function JF(FF) {
        FF instanceof Jc.d && "loginRequired" === FF.code ? Dc() : YF(function(FF) {
          return FF instanceof Jc.d && "storeUnavailable" === FF.code ? (console.warn("Billing: the store didn't take a subscription change:", FF), "store:subscriptionStoreUnavailable") : FF instanceof Jc.d && "subscriptionActionUnavailable" === FF.code ? (console.warn("Billing: a subscription action billing no longer offers:", FF), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", FF), "store:subscriptionChangeFailed")
        }(FF))
      }
      return {
        subscription: zF,
        loadFailed: uF && AF && oF,
        busy: GF,
        errorKey: QF,
        change: async function(FF, IF) {
          if (null === zF || GF || BF()) return;
          if (void 0 !== IF && !await IF()) return;
          kF(!0), YF(null);
          const KF = (0, kc.getBillingClient)();
          try {
            const IF = await ("cancel" === FF ? KF.cancelSubscription(zF.key) : KF.resumeSubscription(zF.key));
            bF({
              for: cF,
              answer: IF,
              pkg: zF.pkg
            }), (0, pc.d)()
          } catch (sF) {
            JF(sF)
          } finally {
            kF(!1)
          }
        },
        openManagePage: async function() {
          if (null === zF || GF || BF()) return;
          const FF = window.open("", "_blank");
          kF(!0), YF(null);
          try {
            const cF = await (0, kc.getBillingClient)().subscriptionManagementUrl(zF.key, Rc.h.get().getCurrentLanguageCode());
            null === FF ? window.open(cF, "_blank", "noopener") : (FF.opener = null, FF.location.href = cF)
          } catch (cF) {
            null === FF || void 0 === FF || FF.close(), JF(cF)
          } finally {
            kF(!1)
          }
        }
      }
    }
    var xc = IF(4772);

    function ac(FF, cF) {
      return new Date(FF).toLocaleDateString(cF, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function qc(FF) {
      var cF;
      let {
        showing: IF,
        className: KF
      } = FF;
      const {
        t: sF,
        selectedLanguage: AF
      } = (0, bF.F)(), {
        subscription: oF,
        loadFailed: GF,
        busy: QF,
        errorKey: YF,
        change: zF,
        openManagePage: BF
      } = Cc(IF);
      if (GF) return (0, kF.jsx)("div", {
        className: uF()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", KF),
        children: sF("store:subscriptionLoadFailed")
      });
      if (null === oF) return null;
      const {
        date: JF,
        info: SF,
        actions: VF,
        pkg: tF,
        storePage: RF
      } = oF, pF = JF.renews ? "store:renewsOn" : "store:endsOn", fF = ac(JF.at, (0, bF.n)(AF.code, pF)), MF = sF((0, NF.r)(oF.tierId).nameKey), eF = null !== SF.billingIssueDetectedAt, DF = null === RF ? null : sF("store:manageInStore", {
        store: Qc[RF.store]
      }), LF = null !== (cF = null === RF || void 0 === RF ? void 0 : RF.url) && void 0 !== cF ? cF : null;
      return (0, kF.jsxs)("div", {
        className: uF()("RankSubscriptionManage", KF),
        children: [(0, kF.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [sF(pF, {
            date: fF
          }), JF.renews && null !== tF && (0, bc.subscriptionsSold)() && (0, kF.jsxs)(kF.Fragment, {
            children: [" \xb7 ", sF("store:pricePerMonth", {
              price: (0, xc.f)(tF)
            })]
          })]
        }), eF && (0, kF.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, kF.jsx)(iF.b, {
            name: "triangle-exclamation"
          }), " ", sF("store:paymentFailing", {
            rank: MF
          })]
        }), null !== DF && null === LF && (0, kF.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: DF
        }), (0, kF.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== LF && (0, kF.jsx)(rF.h, {
            onClick: () => {
              window.open(LF, "_blank", "noopener")
            },
            children: DF
          }), VF.manage && (0, kF.jsx)(rF.h, {
            disabled: QF,
            onClick: () => {
              BF()
            },
            children: sF(eF ? "store:updatePayment" : "payments:manageSubscription")
          }), VF.resume && (0, kF.jsx)(rF.e, {
            loading: QF,
            onClick: () => {
              zF("resume")
            },
            children: sF("store:resumeSubscription")
          }), VF.cancel && (0, kF.jsx)(rF.J, {
            loading: QF,
            onClick: () => {
              zF("cancel", (() => async function(FF, cF, IF) {
                const KF = Date.now() >= FF.info.currentPeriodEnd;
                return !0 === await Fc.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: KF ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: cF
                    },
                    subtitle: {
                      rank: cF,
                      date: IF
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(oF, MF, ac(SF.currentPeriodEnd, (0, bF.n)(AF.code, "store:cancelKeepsUntil")))))
            },
            children: sF("store:cancelSubscription")
          })]
        }), null !== YF && (0, kF.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: sF(YF)
        })]
      })
    }
    var Pc = IF(3368),
      Tc = IF(4033);

    function dc(FF) {
      const {
        t: cF,
        selectedLanguage: IF
      } = (0, bF.F)(), {
        userContext: sF
      } = (0, SF.e)(), {
        superRankInfo: AF
      } = sF, uF = (0, bc.usePurchasesAllowed)(), iF = FF && ((0, ZF.Rc)(AF) || sF.ranksMayChange) && uF, {
        accountId: oF,
        data: rF
      } = (0, Tc.k)(pc.b, iF);
      if ((0, KF.useEffect)((() => {
          if (iF) return pc.b.watchAccount(), tc.e.addRefetchListener("billing", ((FF, cF) => {
            "reconnected" === FF ? pc.b.refreshAfterReconnect(cF) : pc.b.refresh()
          }))
        }), [iF]), !iF || !(0, ZF.Rc)(AF) || null === rF || oF !== sF.whamm) return null;
      const GF = fc(rF, AF.tier, Date.now());
      if (null === GF) return null;
      const kF = GF.renews ? "store:renewsOn" : "store:endsOn",
        QF = (0, bF.g)(IF.code, kF, GF.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        YF = (0, bc.getBillingStore)(),
        zF = null !== YF && (0, oc.d)(YF) ? function(FF, cF) {
          const IF = Object.values(FF.subscriptions).find((FF => FF.store === cF && !(0, oc.f)(FF.status)));
          return void 0 === IF ? null : Yc(cF, IF.managementUrl)
        }(rF, YF) : null;
      return {
        text: cF(kF, {
          date: QF
        }),
        manageUrl: zF
      }
    }
    var Xc = IF(1417),
      yc = IF(36314),
      lc = IF(1745),
      Hc = IF(4265),
      Oc = IF(3719);

    function Uc(FF) {
      let {
        showing: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        data: KF,
        failed: sF
      } = (0, Tc.k)(Hc.f, cF);
      return 0 === (null === KF || void 0 === KF ? void 0 : KF.length) || null === KF && !sF ? null : (0, kF.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, kF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: IF("paymentHistory:title")
        }), null === KF && sF && (0, kF.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: IF("paymentHistory:loadFailed")
        }), null !== KF && (0, kF.jsx)("ul", {
          className: "PaymentHistoryList",
          children: KF.map((FF => (0, kF.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, kF.jsx)(Oc.e, {
              entry: FF
            }), (0, kF.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, kF.jsx)("div", {
                children: (0, Oc.h)(IF, FF)
              }), (0, kF.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(FF.at).toLocaleDateString(), "number" === typeof FF.orderId && ` \xb7 ${IF("paymentHistory:order",{orderId:FF.orderId})}`]
              })]
            })]
          }, (0, Hc.d)(FF))))
        })]
      })
    }
    var hc = IF(11260),
      mc = IF(1434),
      nc = IF(1400),
      Zc = IF(1576),
      jc = IF(440),
      Nc = IF(3887);
    const wc = {
      appStore: {
        name: Qc.appStore,
        ...jc.jc.appStore
      },
      googlePlay: {
        name: Qc.googlePlay,
        ...jc.jc.googlePlay
      },
      discord: {
        name: Qc.discord,
        ...jc.jc.discord
      }
    };

    function Ec(FF) {
      let {
        warning: cF,
        subscriptions: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return null !== IF && 0 === IF.length ? (0, kF.jsx)(kF.Fragment, {
        children: KF(cF)
      }) : (0, kF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [KF(cF), null === IF && (0, kF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: KF("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== IF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: KF("auth:deleteAccountStoreSubscriptions")
          }), (0, kF.jsx)(Nc.e, {
            className: "DeleteAccountSubtitleLinks",
            links: IF.map((FF => {
              let {
                store: cF,
                managementUrl: IF
              } = FF;
              return {
                ...wc[cF],
                url: IF
              }
            }))
          })]
        })]
      })
    }

    function gc(FF) {
      let {
        deletion: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, bF.F)(), sF = FF => null === FF ? "" : (0, bF.g)(KF.code, cF.message, FF, {
        dateStyle: "medium"
      });
      return (0, kF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [IF(cF.message, {
          date: sF(cF.erasesAt),
          until: sF(cF.keptUntil),
          reviewDate: sF(cF.reviewAt)
        }), (0, kF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: IF("auth:accountDeletionFooter")
        })]
      })
    }
    var Wc = IF(6042);

    function vc(FF) {
      let {
        showing: cF
      } = FF;
      const {
        userContext: IF,
        isUserContextUpdating: sF
      } = (0, SF.e)(), {
        t: AF
      } = (0, bF.F)(), [uF, iF] = (0, KF.useState)(!1), [oF, GF] = (0, KF.useState)(null), QF = (0, KF.useRef)(cF);
      (0, KF.useEffect)((() => (QF.current = cF, () => {
        QF.current = !1
      })), [cF]);
      const YF = sF || uF;
      return (0, kF.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, kF.jsxs)(rF.J, {
          onClick: async function() {
            if (!uF) {
              iF(!0);
              try {
                const FF = await async function() {
                  const [FF, cF] = await Promise.all([Bc(), cI(IF)]);
                  if (!QF.current) return mc.b.ok();
                  const KF = (0, OF.d)(IF.getPlayerName(), !RF.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Fc.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: KF
                        }
                      },
                      subtitle: (0, kF.jsx)(Ec, {
                        warning: FI(IF.hasLogin(), cF),
                        subscriptions: FF
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: cF ? AF("auth:deleteAccountTypedConfirm", {
                        playerName: KF
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return mc.b.ok();
                  const sF = await (0, TF.postJsonWithMetricsCookiesAndJsonResponse)(`${nc.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: CF.c.get("gameState")
                  }, {
                    retries: 3
                  }, IF.getMetricsCookies());
                  if (sF.error) return mc.b.error(sF.error);
                  const {
                    deletion: uF
                  } = sF;
                  await Fc.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, kF.jsx)(gc, {
                      deletion: uF
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, PF.isDiscordClient)() && (await Zc.j.discordActivity()).exit("User deleted their account");
                  return Wc.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, dF.f)(IF.whamm, {
                    keepStoredGuest: !0
                  }), mc.b.ok()
                }(), cF = FF.isError() ? FF.asError().message : null;
                GF(cF)
              } catch (FF) {
                console.error("Failed to delete account:", FF), GF(AF("auth:genericDeleteAccountError"))
              }
              iF(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: YF,
          children: [YF && (0, kF.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, kF.jsx)(DF.b, {})
          }), AF("auth:deleteAccount")]
        }), oF && (0, kF.jsx)("div", {
          className: "DeleteAccountError",
          children: oF
        })]
      })
    }

    function FI(FF, cF) {
      return (0, PF.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : FF ? "auth:deleteAccountLossWarning" : cF ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function cI(FF) {
      try {
        const {
          accountCreatedAt: cF
        } = await (0, Gc.i)(nF.d.getPlayerProfile(FF, {
          lowerCaseName: FF.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== cF && Date.now() - cF >= 7 * ZF.f
      } catch (cF) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", cF), !0
      }
    }
    var II = IF(5391),
      KI = IF(5407),
      sI = IF(5402);

    function AI(FF) {
      let {
        showing: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        data: KF,
        failed: sF
      } = (0, Tc.k)(II.b, cF), AF = null === KF ? null : (0, II.f)(KF);
      return (0, kF.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, kF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: IF("settingsMenu:blockedAndIgnoredPlayers")
        }), null === AF && !sF && (0, kF.jsx)(DF.b, {}), null === AF && sF && (0, kF.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [IF("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, kF.jsx)(rF.e, {
            className: "SmallTextLight",
            onClick: () => {
              II.b.refresh()
            },
            children: IF("general:tryAgain")
          })]
        }), 0 === (null === AF || void 0 === AF ? void 0 : AF.length) && (0, kF.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: IF("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== AF && AF.length > 0 && (0, kF.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: AF.map((FF => {
            let {
              name: cF,
              exclusion: KF
            } = FF;
            const sF = sI.d[KF];
            return (0, kF.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, kF.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: cF
              }), (0, kF.jsx)(rF.h, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, KI.f)(sF, cF, {
                    chatMessage: null
                  })
                },
                children: IF(sI.g[sF].text)
              })]
            }, cF)
          }))
        })]
      })
    }
    const uI = (0, KF.memo)((function(FF) {
      var cF, IF;
      let {
        showing: sF,
        inGame: AF
      } = FF;
      const {
        t: oF,
        selectedLanguage: GF
      } = (0, bF.F)(), {
        hideSocialLocationFrom: QF
      } = (0, CF.n)(["hideSocialLocationFrom"]), YF = (0, bc.usePurchasesAllowed)(), zF = (0, hc.k)();
      (0, ic.k)();
      const BF = (0, JF.e)(),
        {
          userContext: VF,
          isUserContextUpdating: tF
        } = (0, SF.e)(),
        [pF, fF] = (0, KF.useState)(null !== (cF = VF.getPlayerName()) && void 0 !== cF ? cF : ""),
        [MF, xF] = (0, KF.useState)(null),
        aF = (0, ZF.yc)((0, bF.n)(GF.code, "general:timeLeft"), VF.superRankInfo),
        EF = null === (IF = dc(sF)) || void 0 === IF ? void 0 : IF.text,
        WF = Date.now(),
        vF = (0, wF.m)(WF),
        Fc = (0, NF.y)(WF),
        cc = (0, wF.i)(WF),
        Ic = (0, NF.r)(vF.id),
        {
          purchasing: Kc,
          error: sc,
          purchase: Ac
        } = (0, yF.b)(lF.e),
        oc = cc && (0, kF.jsxs)(rF.m, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, Pc.o)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, kF.jsx)(NF.k, {}), oF(Ic.giftKey)]
        }),
        rc = (0, NF.n)(VF.getPlayerRanks(), WF),
        Gc = (0, NF.t)(VF.superRankInfo, WF),
        kc = vF.id !== jF.n.id || (0, ZF.Rc)(VF.superRankInfo),
        Qc = kc && !rc && (0, ZF.Rc)(VF.superRankInfo) ? VF.superRankInfo : null,
        Yc = aF ? oF("general:timeLeft", {
          time: aF
        }) : !(kc && YF) && EF,
        [zc, Bc] = (0, KF.useState)(!1),
        [Jc, Sc] = (0, KF.useState)(!1),
        Vc = (0, KF.useRef)(null),
        tc = (0, KF.useRef)(null);
      (0, qF.b)(tc, AF);
      const Rc = (0, KF.useRef)(null),
        pc = (0, hF.c)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        fc = VF !== TF.NULL_USER_CONTEXT && !VF.isLoggedIn(),
        Mc = fc && 0 !== (null === pc || void 0 === pc ? void 0 : pc.length),
        ec = fc && !VF.hasLogin(),
        [Dc, Lc] = (0, KF.useState)([]),
        [Cc, xc] = (0, KF.useState)(!1),
        ac = VF.playerHasRank("youtuber"),
        Tc = (0, KF.useCallback)((() => nF.d.getPlayerProfile(VF, {
          lowerCaseName: VF.getPlayerName().toLowerCase()
        }).then((FF => {
          Lc(FF.socialLinks)
        })).catch((FF => {
          console.error("Failed to refresh social links", FF)
        }))), [VF]);

      function Hc(FF) {
        FF !== pF && ((0, OF.l)(FF) ? (FF = (0, OF.p)(FF), xF(oF("homePage:nameCharacters"))) : xF(null), Vc.current && (Vc.current.value = FF), fF(FF))
      }
      return (0, KF.useEffect)((() => (!0 === sF ? (clearInterval(Rc.current), Rc.current = setInterval(BF, 1e3)) : clearInterval(Rc.current), () => {
        clearInterval(Rc.current)
      })), [sF, BF]), (0, KF.useEffect)((() => {
        var FF;
        fF(null !== (FF = VF.getPlayerName()) && void 0 !== FF ? FF : "")
      }), [VF]), (0, KF.useEffect)((() => {
        if (!sF || !ac || tF) return;
        let FF = !1;
        return xc(!0), Lc([]), nF.d.getPlayerProfile(VF, {
          lowerCaseName: VF.getPlayerName().toLowerCase()
        }).then((cF => {
          FF || Lc(cF.socialLinks)
        })).catch((FF => {
          console.error("Failed to load social links", FF)
        })).finally((() => {
          FF || xc(!1)
        })), () => {
          FF = !0
        }
      }), [sF, ac, tF, VF]), (0, kF.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [AF && (0, kF.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: oF("settingsMenu:accountSettingsInGameWarning")
        }), (0, kF.jsxs)("div", {
          ref: tc,
          className: uF()("AccountSettingsLockable", {
            AccountSettingsLocked: AF
          }),
          "data-pad-ignore": AF || void 0,
          children: [(0, kF.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, kF.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [oF("homePage:discordNamePopupTitle"), (0, kF.jsxs)(HF.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, UF.h)({
                  name: VF.getPlayerName()
                }),
                onClick: () => {
                  CF.c.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, kF.jsx)(iF.b, {
                  name: "arrow-up-right-from-square"
                }), " ", oF("profileCard:viewProfile")]
              })]
            }), (0, kF.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, kF.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [RF.featureFlags.canChangeName && (0, kF.jsx)(eF.b, {
                  className: "EnterName",
                  placeholderText: oF("homePage:enterName"),
                  maxLength: OF.g,
                  defaultValue: pF,
                  onValueChange: FF => {
                    Hc(FF)
                  },
                  forcedText: zc || !RF.featureFlags.canChangeName ? pF : null,
                  blurOnEnter: !0,
                  domRef: Vc
                }), (0, kF.jsx)(rF.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Hc((0, OF.e)())
                  },
                  children: (0, kF.jsx)(iF.b, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !RF.featureFlags.canChangeName && (0, kF.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, OF.d)(pF, !RF.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, kF.jsx)(rF.e, {
                className: "ChooseNameButton",
                disabled: zc || pF === VF.getPlayerName(),
                onClick: () => {
                  pF.length < OF.i ? xF(oF("homePage:changeNameMinLengthError", {
                    length: OF.i
                  })) : pF.length > OF.g ? xF(oF("homePage:changeNameMaxLengthError", {
                    length: OF.g
                  })) : (Bc(!0), xF(null), (0, XF.i)(VF, pF).then((FF => {
                    Bc(!1), "taken" === FF.outcome ? xF(oF("homePage:nameTaken")) : "refused" === FF.outcome ? xF(FF.message) : "failed" === FF.outcome && xF(oF((0, XF.f)(FF.failure)))
                  })))
                },
                children: oF("general:choose")
              })]
            }), MF && (0, kF.jsx)("div", {
              className: "ChooseAccNameError",
              children: MF
            })]
          }), (0, kF.jsx)(LF.c, {
            label: (() => {
              if ((0, Xc.n)(QF)) {
                const FF = (0, bF.n)(GF.code, "general:timeLeft"),
                  cF = (0, ZF.pb)(FF, Date.now(), QF + Xc.m);
                return `${oF("settingsMenu:hideSocialLocation")} (${oF("general:timeLeft",{time:cF})})`
              }
              return oF("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const FF = !(0, Xc.n)(QF);
              (0, lc.reportAnalyticsClick)({
                id: "social.hide_location",
                value: FF ? "on" : "off"
              }), Sc(!0), nF.d.setHideSocialLocation(VF, FF).then((() => {
                CF.c.set({
                  hideSocialLocationFrom: FF ? Date.now() : null
                })
              })).finally((() => {
                Sc(!1)
              }))
            },
            checked: (0, Xc.n)(QF),
            disabled: Jc
          }), ac && (0, kF.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, kF.jsx)("div", {
              className: "AccountSettingsLabel",
              children: oF("settingsMenu:socialLinks")
            }), Cc && (0, kF.jsx)(DF.b, {}), !Cc && (0, kF.jsx)(yc.b, {
              socialLinks: Dc,
              editable: !0,
              userContext: VF,
              onLinksUpdated: Tc
            })]
          }), (0, kF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, kF.jsx)("div", {
              className: "AccountSettingsLabel",
              children: oF(Mc ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, kF.jsx)(mF.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), RF.featureFlags.useLogin && (null !== VF.loggedInInfo || VF.isLoggedIn()) && (0, kF.jsxs)(kF.Fragment, {
              children: [(0, kF.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, kF.jsxs)(rF.J, {
                onClick: () => {
                  (0, dF.f)(VF.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: VF.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, kF.jsx)(iF.b, {
                  name: "right-from-bracket"
                }), oF("auth:signOut")]
              })]
            })]
          }), null !== Qc && (0, kF.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, kF.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, kF.jsx)(NF.g, {
                tierId: Qc.tier
              })
            }), (0, kF.jsx)(qc, {
              showing: sF
            })]
          }), !rc && YF && (0, kF.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, kF.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, kF.jsx)(NF.g, {
                tierId: vF.id
              })
            }), null !== Gc && (0, kF.jsx)(gF, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: Gc
            }), (0, kF.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, kF.jsxs)(rF.m, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, Pc.o)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, kF.jsx)(NF.k, {}), oF(null !== Gc ? "store:upgradeToHyperRank" : Ic.getKey)]
              }), null !== Gc && (0, kF.jsx)(uc, {
                className: "AccountSettingsSuperRankProlong"
              }), oc]
            }), (0, kF.jsx)(hc.e, {
              ...zF
            })]
          }), rc && (0, kF.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, kF.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, kF.jsx)(NF.g, {
                tierId: vF.id
              }), Yc && (0, kF.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", Yc, ")"]
              })]
            }), kc && (0, kF.jsx)(qc, {
              showing: sF
            }), YF && cc && (0, kF.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, ZF.Rc)(VF.superRankInfo) && (0, kF.jsxs)(rF.m, {
                className: "AccountSettingsSuperRankProlong",
                loading: Kc,
                onClick: () => {
                  Ac(Fc.id, "accountSettings")
                },
                children: [(0, kF.jsx)(NF.k, {}), oF("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: Fc.product.days,
                  price: Fc.price
                })]
              }), oc]
            }), sc && (0, kF.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: oF(sc)
            }), (0, kF.jsx)(hc.e, {
              ...zF
            })]
          }), (0, kF.jsx)(Uc, {
            showing: sF
          }), RF.featureFlags.useSocialFeatures && (0, kF.jsx)(AI, {
            showing: sF
          }), (0, kF.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, kF.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, kF.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: oF(iI(ec, Mc))
              }), (0, PF.isDiscordClient)() && (0, kF.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: oF("auth:discordActivityKickWarning")
              }), (0, kF.jsx)(vc, {
                showing: sF
              })]
            }), (0, kF.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: oF(ec ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function iI(FF, cF) {
      return FF ? cF ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var bI = IF(36318),
      oI = IF(4942),
      rI = IF(1692),
      GI = IF(2361),
      kI = IF(10886),
      QI = IF(36325);

    function YI() {
      const {
        t: FF
      } = (0, bF.F)();
      return (0, GI.h)("localPlayerAlive") ? (0, kF.jsx)(kI.b, {
        icon: "camera-alt",
        title: FF("screenshotMode:title"),
        sub: FF("screenshotMode:entrySub"),
        onClick: QI.d
      }) : null
    }
    var zI = IF(36344);
    const BI = (0, KF.memo)((function(FF) {
        let {
          inGame: cF
        } = FF;
        const {
          t: IF,
          selectedLanguage: KF
        } = (0, bF.F)(), {
          clientEscMenuOptions: sF,
          showDebugOverlay: AF,
          isTouchScreen: uF
        } = (0, CF.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), iF = (0, VF.e)("hideCoordinates");
        let oF = "settingsMenu:showCoordinates",
          rF = "settingsMenu:showChunkCoordinates";

        function GF(FF) {
          const cF = new Intl.DisplayNames([FF], {
            type: "language"
          }).of(FF);
          return cF.charAt(0).toUpperCase() + cF.slice(1)
        }
        return iF && (oF = "settingsMenu:showCoordinatesHidden", rF = "settingsMenu:showChunkCoordinatesHidden"), (0, kF.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [cF && RF.featureFlags.canUseInviteLinks && (0, kF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, kF.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: IF("settingsMenu:inviteLink")
            }), (0, kF.jsx)(bI.f, {})]
          }), (0, kF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, kF.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: IF("settingsMenu:language")
            }), (0, kF.jsx)(oI.e, {
              options: Object.entries(bF.j).map((FF => {
                let [cF, IF] = FF;
                return {
                  label: (0, kF.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, kF.jsx)("img", {
                      src: IF.flagImg,
                      alt: "flag"
                    }), (0, kF.jsxs)("span", {
                      children: [GF(cF), " ", (0, kF.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", cF, ")"]
                      })]
                    })]
                  }),
                  value: cF
                }
              })),
              value: KF.code,
              onChange: FF => {
                Rc.h.get().setCurrentLanguage(FF.value)
              }
            })]
          }), cF && uF && (0, zI.e)() && (0, kF.jsx)(YI, {}), !(0, RF.isMobileApp)() && (0, rI.l)() && RF.featureFlags.useForceRotateForceFullscreenOverlay && (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:disableFullscreenMode"),
            checked: sF.disableFullscreen,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                disableFullscreen: FF
              })
            }
          }), (0, kF.jsx)(LF.c, {
            label: IF(oF),
            checked: sF.showCoordinates,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showCoordinates: FF
              })
            },
            disabled: iF
          }), (0, kF.jsx)(LF.c, {
            label: IF(rF),
            checked: sF.showChunkCoordinates,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showChunkCoordinates: FF
              })
            },
            disabled: iF
          }), (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:showFps"),
            checked: sF.showFPS,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showFPS: FF
              })
            }
          }), (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:disableBunnyHopping"),
            checked: sF.disableBunnyHopping,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                disableBunnyHopping: FF
              })
            }
          }), (0, Zc.z)() && (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:showChat"),
            checked: sF.showChat,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showChat: FF
              })
            }
          }), (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:showDebugOverlay"),
            checked: AF,
            onClick: FF => {
              CF.c.set({
                showDebugOverlay: FF
              })
            }
          }), RF.featureFlags.useSocialFeatures && (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:showFriendOnlineToasts"),
            checked: sF.showFriendOnlineToasts,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showFriendOnlineToasts: FF
              })
            }
          }), (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:showNewItemIndicator"),
            checked: sF.showNewItemIndicator,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showNewItemIndicator: FF
              })
            }
          }), (0, kF.jsx)(LF.c, {
            label: IF("settingsMenu:showTeamSymbols"),
            checked: sF.showTeamSymbols,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showTeamSymbols: FF
              })
            },
            circleInfoText: IF("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      JI = (0, KF.memo)((function() {
        const {
          t: FF
        } = (0, bF.F)(), {
          soundVolume: cF,
          musicVolume: IF,
          clientEscMenuOptions: KF
        } = (0, CF.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, kF.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, kF.jsx)(LF.h, {
            name: FF("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: IF,
            onChange: FF => {
              CF.c.set({
                musicVolume: Math.round(100 * FF) / 100
              })
            },
            format: FF => FF.toFixed(2)
          }), (0, kF.jsx)(LF.h, {
            name: FF("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: cF,
            onChange: FF => {
              CF.c.set({
                soundVolume: Math.round(100 * FF) / 100
              })
            },
            format: FF => FF.toFixed(2)
          }), (0, kF.jsx)(LF.c, {
            label: FF("settingsMenu:showSoundDirections"),
            checked: KF.showSoundDirections,
            onClick: FF => {
              CF.c.setClientEscMenuOptions({
                showSoundDirections: FF
              })
            },
            circleInfoText: FF("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var SI = IF(1150),
      VI = IF(1710),
      tI = IF(3714),
      RI = IF(3701),
      pI = IF(2607);
    const fI = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function MI() {
      const {
        t: FF
      } = (0, bF.F)(), cF = (0, pI.c)(), {
        mobilePushNotificationsCanAsk: IF
      } = (0, CF.n)(["mobilePushNotificationsCanAsk"]), [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(!1), [oF, GF] = (0, KF.useState)(null), [QF, YF] = (0, KF.useState)(!1), zF = (0, KF.useCallback)((() => {
        (0, tI.b)().then((FF => {
          cF.current && (AF(FF), iF(!1))
        })).catch((FF => {
          console.error("Failed to load push notification targets:", FF), cF.current && iF(!0)
        }))
      }), [cF]), BF = (0, KF.useCallback)((() => {
        (0, RI.f)().then((FF => {
          cF.current && GF((() => FF))
        }))
      }), [cF]);
      (0, KF.useEffect)((() => {
        zF()
      }), [zF]), (0, KF.useEffect)((() => {
        BF()
      }), [BF, IF]), (0, VI.e)(tI.f, zF);
      const JF = null === sF ? [] : Object.keys(fI).filter((FF => sF[FF] > 0));
      return (0, kF.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, kF.jsx)("div", {
          className: "SliderText",
          children: FF("notificationSettings:pushNotifications")
        }), null === sF && uF && (0, kF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: FF("notificationSettings:pushTargetsLoadFailed")
        }), null !== sF && 0 === JF.length && (0, kF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: FF("notificationSettings:pushTargetsNone")
        }), JF.length > 0 && (0, kF.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: JF.map((cF => {
            var IF;
            return (0, kF.jsx)("li", {
              children: FF(fI[cF], {
                count: null !== (IF = null === sF || void 0 === sF ? void 0 : sF[cF]) && void 0 !== IF ? IF : 0
              })
            }, cF)
          }))
        }), null !== oF && (0, kF.jsx)(rF.e, {
          className: "PushNotificationSettingsButton",
          loading: QF,
          onClick: () => {
            YF(!0), oF().catch((FF => {
              console.error("Failed to turn on push notifications:", FF)
            })).finally((() => {
              cF.current && (YF(!1), BF())
            }))
          },
          children: FF("notificationSettings:pushTurnOn")
        })]
      })
    }
    var eI = IF(3943),
      DI = IF(3689),
      LI = IF(2196),
      CI = IF(49);
    async function xI() {
      return "dailyDropReminderAsked_" + (await TF.userContextManager.getCurrentUserContext()).whamm
    }

    function aI(FF) {
      return async function(FF) {
        if (FF.remindersOn || (0, CF.d)(CF.c.get("gameState"))) return null;
        const cF = await xI();
        if (null !== CI.g.getItem(cF)) return null;
        const [IF, KF] = await Promise.all([(0, RI.f)().catch((FF => (console.error("Couldn't tell whether this device can take push notifications:", FF), null))), qI()]);
        if (null === IF && !KF) return null;
        if (null !== IF && ((0, DI.d)() || (0, RI.i)())) return null;
        return {
          askedKey: cF,
          requester: IF
        }
      }(FF).catch((FF => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", FF), null)))
    }

    function qI() {
      return (0, tI.b)().then((FF => FF.app + FF.browser + FF.msnPlay > 0), (FF => (console.error("Couldn't tell where push notifications reach this account:", FF), !0)))
    }
    async function PI(FF) {
      const cF = (0, eI.u)({
          remindersOn: !0
        }),
        IF = null === FF ? Promise.resolve() : FF(),
        [KF, sF] = await Promise.allSettled([cF, IF]);
      "rejected" === KF.status && console.error("Failed to turn on Lucky Skin Block reminders:", KF.reason), "rejected" === sF.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sF.reason), "rejected" !== KF.status && "rejected" !== sF.status || LI.j.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const TI = {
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
      dI = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function XI(FF) {
      let {
        setting: cF,
        value: IF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), AF = (0, pI.c)(), [iF, oF] = (0, KF.useState)(null), [rF, GF] = (0, KF.useState)(!1), [QF, YF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        "remindersOn" === cF && (0, RI.f)().then((FF => {
          AF.current && YF((() => FF))
        }), (FF => {
          console.error("Couldn't tell whether this device can take push notifications:", FF)
        }))
      }), [cF, AF]), (0, kF.jsx)(LF.c, {
        className: uF()({
          DailyDropSettingFailed: rF
        }),
        label: sF(dI[cF].label),
        checked: null !== iF && void 0 !== iF ? iF : IF,
        note: rF ? sF("dailyDrop:settingFailed") : void 0,
        onClick: FF => {
          null === iF && (oF(FF), GF(!1), FF && null !== QF && QF().catch((FF => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", FF)
          })), (0, eI.s)("daily_drop.setting", `${dI[cF].reportAs}_${FF?"on":"off"}`), "remindersOn" === cF && xI().then((FF => {
            CI.g.setItem(FF, !0)
          }), (FF => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", FF)
          })), (0, eI.u)("hidden" === cF ? {
            hidden: FF
          } : {
            remindersOn: FF
          }).catch((FF => {
            console.error(`Failed to save the Lucky Skin Block's ${cF} setting:`, FF), AF.current && GF(!0)
          })).finally((() => {
            AF.current && oF(null)
          })))
        }
      })
    }
    const yI = (0, KF.memo)((function() {
      const {
        t: FF
      } = (0, bF.F)(), {
        clientEscMenuOptions: cF
      } = (0, CF.n)(["clientEscMenuOptions"]), {
        userContext: IF
      } = (0, SF.e)(), KF = IF.dailyDrop;
      return (0, kF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [RF.featureFlags.useSocialFeatures && (0, kF.jsx)(LF.g, {
          label: FF("notificationSettings:friendRequests"),
          options: SI.e.map((cF => ({
            value: cF,
            label: FF(TI[cF].label)
          }))),
          value: cF.friendRequestNotifications,
          onChange: FF => {
            CF.c.setClientEscMenuOptions({
              friendRequestNotifications: FF
            })
          },
          circleInfoText: (0, kF.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: SI.e.map((cF => (0, kF.jsxs)("div", {
              children: [(0, kF.jsx)("b", {
                children: FF(TI[cF].label)
              }), ": ", FF(TI[cF].info)]
            }, cF)))
          })
        }), null !== KF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(XI, {
            setting: "remindersOn",
            value: KF.remindersOn
          }), (0, kF.jsx)(XI, {
            setting: "hidden",
            value: KF.hidden
          })]
        }), (0, kF.jsx)(MI, {})]
      })
    }));
    var lI = IF(5832),
      HI = IF(879),
      OI = IF(988),
      UI = IF(1122),
      hI = IF(4461),
      mI = IF(4453),
      nI = IF(36347),
      ZI = IF(741),
      jI = IF(34),
      NI = IF(1186),
      wI = IF(1203),
      EI = IF(1191);

    function gI() {
      const {
        t: FF
      } = (0, bF.F)(), {
        clientEscMenuOptions: cF
      } = (0, CF.n)(["clientEscMenuOptions"]), IF = (0, EI.s)(NI.u), sF = (0, KF.useRef)({
        landscape: !1,
        portrait: !1
      });
      sF.current.landscape ||= (0, wI.b)(), sF.current.portrait ||= (0, wI.e)();
      const AF = function(FF, cF, IF) {
        return FF ? cF ? ["portrait", "landscape"] : ["portrait"] : IF ? ["landscape", "portrait"] : ["landscape"]
      }(IF, sF.current.landscape, sF.current.portrait);
      return (0, kF.jsx)(kF.Fragment, {
        children: AF.map((IF => {
          const KF = function(FF) {
              return "portrait" === FF ? "cameraFOVPortrait" : "cameraFOV"
            }(IF),
            sF = "portrait" === IF || AF.length > 1,
            uF = FF("portrait" === IF ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, kF.jsx)(LF.h, {
            name: sF ? `${FF("settingsMenu:fieldOfView")} (${uF})` : FF("settingsMenu:fieldOfView"),
            min: NI.f,
            max: NI.e,
            step: 1,
            initValue: cF[KF],
            onChange: FF => {
              CF.c.setClientEscMenuOptions("cameraFOVPortrait" === KF ? {
                cameraFOVPortrait: FF
              } : {
                cameraFOV: FF
              })
            }
          }, IF)
        }))
      })
    }
    var WI = IF(1032),
      vI = IF(2240),
      FK = IF(5744),
      cK = IF(5636);
    const IK = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function KK(FF) {
      return IK.has(FF) ? pF.gameBridge.lookup("lV", null) : null
    }

    function sK(FF) {
      if (!(0, ZI.y)(CF.c.get("clientEscMenuOptions")[FF])) return CF.c.get("clientEscMenuOptions")[FF];
      const cF = KK(FF);
      return null !== cF ? cF[IK.get(FF)] : CI.g.getItem(FF)
    }

    function AK(FF) {
      let cF, IF = null;
      const KF = {
        own(KF) {
          const sF = function(FF, cF) {
            if ((0, ZI.y)(CI.g.getItem(FF))) return null;
            const IF = "vertical" === IK.get(FF) ? 1 : 0;
            return (0, vI.e)((0, FK.i)()[IF], cF[IF], (0, lI.g)(cF)[IF])
          }(FF, KF);
          return void 0 !== cF && sF === cF || (IF = sF), IF
        },
        toSave(FF, IF, sF) {
          const AF = KF.own(sF);
          return cF = function(FF, cF, IF) {
            return null !== IF && FF >= cF && IF > FF
          }(FF, IF, AF) ? AF : FF, cF
        }
      };
      return KF
    }

    function uK(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF;
      if ("useTouchControls" === FF) return void(0, cK.c)(cF);
      FF in CF.c.get("clientEscMenuOptions") && CF.c.setClientEscMenuOptions({
        [FF]: cF
      });
      const KF = KK(FF);
      null !== KF && pF.gameBridge.send("setChunkAddDistance", {
        ...KF,
        [IK.get(FF)]: cF
      }), CI.g.setItem(FF, IF)
    }
    var iK = IF(5753),
      bK = IF(36356);

    function oK() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), {
        clientEscMenuOptions: IF
      } = (0, CF.n)(["clientEscMenuOptions"]), [sF, AF] = (0, KF.useState)(!1), [uF, iF] = (0, KF.useState)(!1), oF = () => {
        AF((0, bK.v)()), iF((0, iK.i)("pixelScale"))
      };
      let rF;
      if ((0, KF.useEffect)((() => (oF(), (0, bK.A)(oF))), []), (0, VI.e)("appManagerUpdated|clientEscMenuOptions", oF), WI.D) {
        rF = IF.pixelSmoothing && (uF || sF) ? (0, kF.jsx)(rK, {
          on: !uF
        }) : null
      }
      return (0, kF.jsx)(LF.h, {
        name: cF("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (FF = IF.pixelScale) && void 0 !== FF ? FF : 1,
        onChange: FF => {
          const cF = FF !== CF.c.get("clientEscMenuOptions").pixelScale || (0, bK.u)();
          cF && (0, iK.l)("pixelScale"), CF.c.setClientEscMenuOptions({
            pixelScale: FF
          }), cF && (0, bK.g)()
        },
        circleInfoText: cF("settingsMenu:pixelScaleInfo"),
        note: sF ? cF("settingsMenu:pixelScaleLowered") : void 0,
        format: FF => `${FF}x`,
        labelAction: rF
      })
    }

    function rK(FF) {
      let {
        on: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)();
      return (0, kF.jsx)(rF.T, {
        ariaLabel: IF("settingsMenu:pixelScaleAutoLabel"),
        active: cF,
        pressed: cF,
        onClick: () => {
          cF ? (0, iK.l)("pixelScale") : ((0, iK.e)("pixelScale"), CF.c.setClientEscMenuOptions({
            pixelScale: (0, RF.getDeviceDefaultPixelScale)()
          })), (0, bK.g)()
        },
        children: IF("settingsMenu:pixelScaleAuto")
      })
    }
    var GK = IF(36373),
      kK = IF(5823),
      QK = IF(36377);

    function YK(FF) {
      let {
        hitFreeze: cF,
        hitFreezeFull: IF
      } = FF;
      return cF ? IF ? "full" : "light" : "off"
    }

    function zK(FF) {
      var cF, sF, AF;
      let {
        minChunkAddDist: iF,
        getValue: oF,
        onChange: rF,
        setApplySettingsCallback: GF
      } = FF;
      const {
        t: QF
      } = (0, bF.F)(), {
        clientEscMenuOptions: YF
      } = (0, CF.n)(["clientEscMenuOptions", "showDistantNametags"]), zF = (0, KF.useRef)(oF("showFog")), BF = (0, KF.useRef)(YF.antiAliasing), JF = (0, KF.useRef)(YF.useWebGpu), [SF, tF] = (0, KF.useState)(null), [pF, fF] = (0, KF.useState)(!1), [MF, eF] = (0, KF.useState)((() => (0, mI.g)(RF.featureFlags.settings.canUseShaderPacks))), [DF] = (0, KF.useState)((() => CF.c.isWebGpuDefaultOff())), [aF] = (0, KF.useState)(OI.j), [qF] = (0, KF.useState)(UI.i), [PF] = (0, KF.useState)((() => !0 === CI.g.getItem(jc.tc))), [TF] = (0, KF.useState)((() => CF.c.isWebGpuOnStored()));
      (0, KF.useEffect)((() => {
        let FF = !1;
        return (0, RF.hasUsableWebGpuAdapter)().then((async cF => {
          const IF = PF || TF,
            KF = !cF && WI.D && await (0, QK.h)(IF);
          FF || (tF(cF || KF), fF(KF))
        })), (0, mI.j)(RF.featureFlags.settings.canUseShaderPacks) && (0, hI.i)().then((async cF => {
          const KF = null !== cF && await async function(FF) {
            const [{
              isShaderPackActive: cF
            }, {
              loadPageShaderPackCompiler: KF
            }] = await Promise.all([IF.e(162).then((() => IF(8463))), Promise.all([IF.e(99), IF.e(158)]).then((() => IF(8422)))]);
            return cF(FF, await KF())
          }(cF);
          FF || eF(KF)
        })), () => {
          FF = !0
        }
      }), [PF, TF]);
      const dF = (!(MF && !PF) || !pF) && SF,
        XF = function(FF, cF, IF, KF, sF, AF) {
          return AF ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, nI.e)(IF, KF) && !0 === cF ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== cF ? "settingsMenu:newWebGpu" : sF ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: FF && !1 !== cF,
            disabled: !0 !== cF
          }
        }(YF.useWebGpu, dF, MF, DF, aF, qF),
        yF = (YF.useWebGpu || (0, nI.e)(MF, DF)) && MF && !0 === dF,
        lF = (0, VF.e)("lightingOverride"),
        HF = !(0, ZI.y)(lF);
      let OF = "settingsMenu:enableLighting";
      HF && (OF = lF ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const UF = FF => {
          var cF, IF, KF;
          const sF = null !== (cF = FF.showFog) && void 0 !== cF ? cF : oF("showFog"),
            AF = null !== (IF = FF.antiAliasing) && void 0 !== IF ? IF : YF.antiAliasing,
            uF = null !== (KF = FF.useWebGpu) && void 0 !== KF ? KF : YF.useWebGpu,
            iF = !WI.D && sF !== zF.current || AF !== BF.current || uF !== JF.current;
          GF(iF ? () => LF.i : null)
        },
        hF = (0, VF.e)("fogChunkDistanceOverride"),
        mF = (0, VF.e)("fogBlockDistanceOverride"),
        nF = !(0, ZI.y)(hF) || !(0, ZI.y)(mF),
        ZF = nF ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [jF, NF] = (0, lI.g)(iF),
        [wF, EF] = (0, kK.h)(iF),
        gF = QF("settingsMenu:chunkLoadDistanceDeviceLimit"),
        WF = wF < jF,
        vF = Math.min(null !== (cF = oF("chunkHorizAddDist")) && void 0 !== cF ? cF : iF[0], wF),
        [Fc] = (0, KF.useState)((() => AK("chunkHorizAddDist"))),
        [cc] = (0, KF.useState)((() => AK("chunkVertAddDist"))),
        Ic = !nF && function(FF, cF) {
          return !0 === FF.showFog && FF.fogChunkDistance > cF
        }(YF, vF);
      return (0, kF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, kF.jsx)(LF.h, {
          name: QF("settingsMenu:horizontalChunkLoadDistance"),
          min: iF[0],
          max: jF,
          selectableMax: wF,
          cappedNote: gF,
          step: 1,
          initValue: vF,
          onChange: FF => {
            !0 === oF("showFog") && FF < oF("fogChunkDistance") && rF("fogChunkDistance", FF), rF("chunkHorizAddDist", FF, Fc.toSave(FF, wF, iF)), jI.k.YG("updatedChunkLoadDist")
          },
          circleInfoText: QF("settingsMenu:chunkLoadDistanceInfo")
        }), (0, kF.jsx)(LF.h, {
          name: QF("settingsMenu:verticalChunkLoadDistance"),
          min: iF[1],
          max: NF,
          selectableMax: EF,
          cappedNote: WF ? void 0 : gF,
          step: 1,
          initValue: Math.min(null !== (sF = oF("chunkVertAddDist")) && void 0 !== sF ? sF : iF[1], EF),
          onChange: FF => {
            rF("chunkVertAddDist", FF, cc.toSave(FF, EF, iF)), jI.k.YG("updatedChunkLoadDist")
          },
          circleInfoText: QF("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, kF.jsx)(LF.c, {
          label: QF("settingsMenu:chunkFadeIn"),
          checked: YF.chunkFadeIn,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              chunkFadeIn: FF
            })
          },
          circleInfoText: QF("settingsMenu:chunkFadeInInfo")
        }), xF.devTools.supports("chunkBorders") && (0, kF.jsx)(LF.c, {
          label: QF("settingsMenu:showChunkBorders"),
          checked: YF.showChunkBorders,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              showChunkBorders: FF
            })
          },
          circleInfoText: QF("settingsMenu:showChunkBordersInfo")
        }), (0, kF.jsx)(LF.c, {
          label: QF(OF),
          checked: YF.enableLighting,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              enableLighting: FF
            })
          },
          disabled: HF
        }), (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, kF.jsx)(LF.c, {
            label: QF(ZF),
            checked: YF.showFog,
            onClick: FF => {
              UF({
                showFog: FF
              }), CF.c.setClientEscMenuOptions({
                showFog: FF
              })
            },
            disabled: nF,
            className: uF()({
              SettingBoxWarning: Ic
            })
          }), (0, kF.jsx)(LF.h, {
            name: QF("settingsMenu:fogChunkDistance"),
            min: iF[0],
            max: HI.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (AF = YF.fogChunkDistance) && void 0 !== AF ? AF : iF[0],
            onChange: FF => {
              CF.c.setClientEscMenuOptions({
                fogChunkDistance: FF
              }), jI.k.YG("fogChunkDistanceChanged", FF)
            },
            circleInfoText: QF("settingsMenu:fogChunkDistanceInfo"),
            disabled: nF || !1 === oF("showFog"),
            className: uF()({
              SettingBoxWarning: Ic
            })
          }), Ic && (0, kF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: QF("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !WI.D && (0, kF.jsx)(LF.c, {
          label: QF(yF ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !yF && YF.disableTexAtlas,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              disableTexAtlas: FF
            })
          },
          circleInfoText: QF("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: yF
        }), (0, kF.jsx)(gI, {}), (0, kF.jsx)(LF.c, {
          label: QF("settingsMenu:disableViewBobbing"),
          checked: YF.disableBobbing,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              disableBobbing: FF
            })
          },
          circleInfoText: QF("settingsMenu:disableViewBobbingInfo")
        }), WI.D && (0, kF.jsx)(LF.g, {
          label: QF("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: QF("general:off")
          }, {
            value: "light",
            label: QF("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: QF("settingsMenu:hitFreezeFull")
          }],
          value: YK(YF),
          onChange: FF => {
            CF.c.setClientEscMenuOptions({
              hitFreeze: "off" !== FF,
              hitFreezeFull: "full" === FF
            })
          },
          circleInfoText: QF("settingsMenu:hitFreezeInfo")
        }), (0, kF.jsx)(LF.c, {
          label: QF("settingsMenu:antiAliasing"),
          checked: YF.antiAliasing,
          onClick: FF => {
            UF({
              antiAliasing: FF
            }), (0, iK.l)("antiAliasing"), CF.c.setClientEscMenuOptions({
              antiAliasing: FF
            })
          },
          circleInfoText: QF("settingsMenu:antiAliasingInfo")
        }), (0, kF.jsx)(oK, {}), (0, kF.jsx)(LF.c, {
          label: QF("settingsMenu:pixelSmoothing"),
          checked: YF.pixelSmoothing,
          onClick: FF => {
            CF.c.setClientEscMenuOptions({
              pixelSmoothing: FF
            })
          },
          circleInfoText: QF("settingsMenu:pixelSmoothingInfo")
        }), WI.D && (0, kF.jsx)(LF.c, {
          label: QF("settingsMenu:distantNametags"),
          checked: (0, GK.b)(),
          onClick: FF => {
            CF.c.set({
              showDistantNametags: FF
            })
          },
          circleInfoText: QF("settingsMenu:distantNametagsInfo")
        }), (0, kF.jsx)(LF.c, {
          label: QF(XF.translationKey),
          checked: XF.checked,
          onClick: FF => {
            UF({
              useWebGpu: FF
            }), CF.c.setClientEscMenuOptions({
              useWebGpu: FF
            })
          },
          circleInfoText: QF("settingsMenu:newWebGpuInfo"),
          disabled: XF.disabled
        })]
      })
    }
    var BK = IF(10854),
      JK = IF(36380),
      SK = IF(10872),
      VK = IF(10933),
      tK = IF(36388);
    const RK = {
        color: 16777215,
        name: "white"
      },
      pK = {
        color: 0,
        name: "black"
      },
      fK = [RK, {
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
      }, pK],
      MK = [pK, RK];

    function eK(FF) {
      return `${FF} px`
    }

    function DK(FF) {
      return `${FF}%`
    }

    function LK(FF) {
      let {
        settings: cF,
        onChange: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)(), sF = (FF, KF) => {
        IF((0, tK.s)(cF, FF, KF))
      }, AF = function(FF, IF) {
        let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eK;
        const {
          min: AF,
          max: uF,
          step: iF
        } = tK.e[FF];
        return (0, kF.jsx)(LF.h, {
          name: IF,
          min: AF,
          max: uF,
          step: iF,
          initValue: cF[FF],
          format: KF,
          onChange: cF => {
            sF(FF, cF)
          }
        }, FF)
      }, uF = (FF, IF, AF) => (0, kF.jsx)(VK.e, {
        label: FF,
        value: (0, tK.l)(cF[IF]),
        swatches: AF.map((FF => {
          let {
            color: cF,
            name: IF
          } = FF;
          return {
            colour: (0, tK.l)(cF),
            label: KF(`crosshairSettings:color_${IF}`)
          }
        })),
        customLabel: KF("crosshairSettings:customColor"),
        onChange: FF => {
          const cF = (0, tK.n)(FF);
          null !== cF && sF(IF, cF)
        }
      }), iF = ["lines", "dot", "circle"].filter((FF => cF[FF])), oF = (FF, IF, KF) => (0, kF.jsx)(LF.c, {
        label: IF,
        checked: cF[FF],
        disabled: 1 === iF.length && iF[0] === FF,
        circleInfoText: KF,
        onClick: cF => {
          sF(FF, cF)
        }
      }, FF), rF = "shapes" === cF.style;
      return (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(LF.g, {
          label: KF("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: KF("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: KF("crosshairSettings:styleShapes")
          }],
          value: cF.style,
          onChange: FF => {
            sF("style", FF)
          }
        }), uF(KF("crosshairSettings:color"), "color", fK), AF("opacity", KF("crosshairSettings:opacity"), DK), !rF && AF("size", KF("crosshairSettings:size"), DK), rF && (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oF("lines", KF("crosshairSettings:lines")), cF.lines && AF("lineLength", KF("crosshairSettings:lineLength")), cF.lines && AF("lineThickness", KF("crosshairSettings:lineThickness")), cF.lines && AF("gap", KF("crosshairSettings:gap")), cF.lines && oF("tStyle", KF("crosshairSettings:tStyle"))]
        }), rF && (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oF("dot", KF("crosshairSettings:dot")), cF.dot && AF("dotSize", KF("crosshairSettings:dotSize"))]
        }), rF && (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [oF("circle", KF("crosshairSettings:circle")), cF.circle && AF("circleRadius", KF("crosshairSettings:circleRadius")), cF.circle && AF("circleThickness", KF("crosshairSettings:circleThickness"))]
        }), (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [AF("outline", KF("crosshairSettings:outline"), (FF => FF > 0 ? eK(FF) : KF("crosshairSettings:off"))), cF.outline > 0 && uF(KF("crosshairSettings:outlineColor"), "outlineColor", MK)]
        }), oF("growOnClick", KF("crosshairSettings:growOnClick")), rF && oF("forGuns", KF("crosshairSettings:forGuns"), KF("crosshairSettings:forGunsInfo"))]
      })
    }
    var CK = IF(1473),
      xK = IF(6139),
      aK = IF(6259),
      qK = IF(6305),
      PK = IF(6315);
    const TK = ["sky", "grass", "stone", "sand", "snow", "night"],
      dK = "4rem";

    function XK(FF) {
      return {
        backgroundImage: `url(${FF})`,
        backgroundSize: `${dK} ${dK}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function yK(FF) {
      return {
        ...(() => {
          switch (FF) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return XK(xK);
            case "stone":
              return XK(aK);
            case "sand":
              return XK(qK);
            case "snow":
              return XK(PK);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function lK(FF) {
      return Object.freeze({
        ...tK.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...FF
      })
    }
    const HK = [{
        id: "default",
        settings: tK.f
      }, {
        id: "cross",
        settings: lK({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: lK({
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
        settings: lK({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: lK({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: lK({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: lK({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: lK({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      OK = ["growOnClick", "forGuns"];
    var UK = IF(36397);

    function hK(FF) {
      let {
        label: cF,
        selected: IF,
        onClick: KF,
        className: sF,
        style: AF,
        children: iF
      } = FF;
      return (0, kF.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": IF,
        title: cF,
        "aria-label": cF,
        "data-pad-focusable": !0,
        className: uF()("CrosshairBackdropSwatch", sF, {
          Selected: IF
        }),
        style: AF,
        onClick: KF,
        children: iF
      })
    }

    function mK(FF) {
      let {
        backdrop: cF,
        onChange: IF,
        game: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)();
      return (0, kF.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": sF("crosshairSettings:background"),
        children: [KF && (0, kF.jsx)(hK, {
          label: sF("crosshairSettings:bg_game"),
          selected: KF.selected,
          onClick: KF.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, kF.jsx)(iF.b, {
            name: "cube"
          })
        }), TK.map((FF => (0, kF.jsx)(hK, {
          label: sF(`crosshairSettings:bg_${FF}`),
          selected: !(null !== KF && void 0 !== KF && KF.selected) && FF === cF,
          style: yK(FF),
          onClick: () => {
            IF(FF)
          }
        }, FF)))]
      })
    }

    function nK(FF) {
      let {
        settings: cF,
        touch: IF,
        backdrop: KF,
        onChange: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), iF = function(FF) {
        var cF;
        return null !== (cF = HK.find((cF => (0, tK.r)(cF.settings, FF, OK)))) && void 0 !== cF ? cF : null
      }(cF);
      return (0, kF.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": AF("crosshairSettings:presets"),
        children: HK.map((FF => {
          const bF = (null === iF || void 0 === iF ? void 0 : iF.id) === FF.id;
          return (0, kF.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": bF,
            "data-pad-focusable": !0,
            className: uF()("CrosshairPreset", {
              Selected: bF
            }),
            onClick: () => {
              sF(function(FF, cF) {
                return {
                  ...cF.settings,
                  growOnClick: FF.growOnClick,
                  forGuns: FF.forGuns
                }
              }(cF, FF))
            },
            children: [(0, kF.jsx)("div", {
              className: "CrosshairPresetStage",
              style: yK(KF),
              children: (0, kF.jsx)(UK.e, {
                settings: FF.settings,
                touch: IF,
                inPreview: !0
              })
            }), (0, kF.jsx)("div", {
              className: "CrosshairPresetName",
              children: AF(`crosshairSettings:preset_${FF.id}`)
            })]
          }, FF.id)
        }))
      })
    }
    var ZK = IF(1953);

    function jK(FF, cF) {
      const [IF, sF] = (0, KF.useState)(!1), AF = () => {
        sF(!1)
      }, [uF, iF] = (0, KF.useState)(!1), bF = (0, KF.useRef)({
        growOnClick: FF.growOnClick,
        forGuns: FF.forGuns
      });
      (0, KF.useEffect)((() => {
        const cF = bF.current;
        bF.current = {
          growOnClick: FF.growOnClick,
          forGuns: FF.forGuns
        }, (FF.growOnClick && !cF.growOnClick || FF.forGuns && !cF.forGuns) && iF(!0)
      }), [FF.growOnClick, FF.forGuns]), (0, KF.useEffect)((() => {
        if (!uF) return;
        const FF = setTimeout((() => {
          iF(!1)
        }), 600);
        return () => {
          clearTimeout(FF)
        }
      }), [uF]);
      const oF = IF || uF;
      return {
        view: {
          pressed: oF,
          spread: oF && FF.forGuns && !FF.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: FF => {
            !FF.target.closest(cF) && (0, ZK.b)(FF.currentTarget, FF.pointerId) && sF(!0)
          },
          onPointerUp: AF,
          onPointerCancel: AF,
          onLostPointerCapture: AF
        }
      }
    }

    function NK(FF) {
      let {
        settings: cF,
        touch: IF,
        backdrop: KF,
        className: sF,
        children: AF,
        label: iF
      } = FF;
      const bF = jK(cF, ".CrosshairStageControls");
      return (0, kF.jsxs)("div", {
        className: uF()("CrosshairStage", sF),
        style: yK(KF),
        ...bF.handlers,
        children: [(0, kF.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": iF,
          children: (0, kF.jsx)(UK.e, {
            settings: cF,
            touch: IF,
            inPreview: !0,
            ...bF.view
          })
        }), AF]
      })
    }
    const wK = "crosshairFullScreen";

    function EK(FF) {
      let {
        settings: cF,
        touch: IF,
        backdrop: AF,
        onBackdrop: oF,
        inGame: GF,
        onChange: QF,
        onClose: YF
      } = FF;
      const {
        t: zF
      } = (0, bF.F)(), BF = (0, KF.useRef)(null);
      (0, CK.u)("popup", BF, YF),
      function(FF) {
        const cF = (0, KF.useRef)(FF);
        cF.current = FF, (0, KF.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [wK]: !0
          }, "");
          let FF = !1;
          const IF = () => {
            FF = !0, cF.current()
          };
          return window.addEventListener("popstate", IF), () => {
            var cF;
            window.removeEventListener("popstate", IF), !FF && null !== (cF = window.history.state) && void 0 !== cF && cF[wK] && window.history.back()
          }
        }), [])
      }(YF);
      const JF = (0, KF.useRef)(YF);
      JF.current = YF, (0, KF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), JF.current())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), []);
      const SF = jK(cF, ".CrosshairFullScreenPanel"),
        [VF, tF] = (0, KF.useState)(!0),
        RF = VF && GF;
      (0, KF.useEffect)((() => {
        if (RF) return CF.c.set({
          crosshairGameView: !0
        }), () => {
          CF.c.set({
            crosshairGameView: !1
          })
        }
      }), [RF]);
      const [pF, fF] = (0, KF.useState)(!0);
      return (0, sF.createPortal)((0, kF.jsxs)("div", {
        ref: BF,
        className: "CrosshairFullScreen",
        style: RF ? void 0 : yK(AF),
        ...SF.handlers,
        children: [(0, kF.jsx)(UK.e, {
          settings: cF,
          touch: IF,
          inEditor: !0,
          ...SF.view
        }), (0, kF.jsxs)("div", {
          className: uF()("CrosshairFullScreenPanel", {
            Collapsed: !pF
          }),
          children: [(0, kF.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, kF.jsx)(mK, {
              backdrop: AF,
              onChange: FF => {
                tF(!1), oF(FF)
              },
              game: GF ? {
                selected: RF,
                onSelect: () => {
                  tF(!0)
                }
              } : void 0
            }), (0, kF.jsx)(rF.T, {
              className: "CrosshairPanelToggle",
              ariaLabel: zF(pF ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                fF(!pF)
              },
              children: (0, kF.jsx)(iF.b, {
                name: pF ? "caret-up" : "pen"
              })
            }), (0, kF.jsx)(rF.e, {
              className: "CrosshairFullScreenDone",
              onClick: YF,
              padDefaultFocus: !0,
              children: zF("crosshairSettings:done")
            })]
          }), pF && (0, kF.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, kF.jsx)(nK, {
              settings: cF,
              touch: IF,
              backdrop: AF,
              onChange: QF
            }), (0, kF.jsx)(LK, {
              settings: cF,
              onChange: QF
            })]
          })]
        })]
      }), document.body)
    }
    var gK = IF(4160),
      WK = IF(36412);

    function vK(FF) {
      let {
        settings: cF,
        onChange: IF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), AF = (0, WK.h)(cF), [oF, GF] = (0, gK.j)(), [QF, YF] = (0, KF.useState)(!1), zF = (0, KF.useRef)(null), [BF, JF] = (0, gK.j)(), [SF, VF] = (0, KF.useState)(!1);
      return (0, kF.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, kF.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, kF.jsxs)(rF.T, {
            className: uF()("CrosshairCopy", {
              ActiveSecondaryButton: oF
            }),
            onClick: () => {
              (0, gK.g)(AF, {
                useShareSheet: !1,
                onOutcome: FF => {
                  YF("failed" === FF), "copied" === FF && GF()
                }
              })
            },
            children: [(0, kF.jsx)(iF.b, {
              name: oF ? "check" : "copy"
            }), " ", sF(oF ? "general:copied" : "crosshairSettings:copy")]
          }), (0, kF.jsx)(eF.b, {
            className: "CrosshairPaste",
            domRef: zF,
            ariaLabel: sF("crosshairSettings:paste"),
            placeholderText: sF("crosshairSettings:paste"),
            onValueChange: FF => {
              const cF = (0, WK.g)(FF);
              VF(!cF && FF.trim().length >= WK.d), cF && (IF(cF), zF.current.value = "", JF())
            }
          })]
        }), QF && (0, kF.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: AF,
          "aria-label": sF("crosshairSettings:copy"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, kF.jsxs)("div", {
          "aria-live": "polite",
          children: [SF && (0, kF.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: sF("crosshairSettings:pasteInvalid")
          }), BF && !SF && (0, kF.jsx)("div", {
            className: "CrosshairShareNote",
            children: sF("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Fs = IF(36420);
    let cs = "sky";

    function Is(FF) {
      let {
        showing: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        isTouchScreen: sF,
        gameState: AF,
        clientEscMenuOptions: uF
      } = (0, CF.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), oF = (0, Fs.g)(), [GF, QF] = (0, KF.useState)(cs), YF = FF => {
        cs = FF, QF(FF)
      }, [zF, BF] = (0, KF.useState)(!1);
      return (0, KF.useEffect)((() => {
        cF || BF(!1)
      }), [cF]), (0, kF.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, kF.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, kF.jsx)(NK, {
            className: "CrosshairPreviewStage",
            settings: oF,
            touch: sF,
            backdrop: GF,
            label: IF("crosshairSettings:preview"),
            children: (0, kF.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, kF.jsx)(mK, {
                backdrop: GF,
                onChange: YF
              }), (0, kF.jsxs)(rF.T, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  BF(!0)
                },
                children: [(0, kF.jsx)(iF.b, {
                  name: "expand"
                }), " ", IF("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, kF.jsx)("div", {
          className: "SettingBox",
          children: (0, kF.jsx)(nK, {
            settings: oF,
            touch: sF,
            backdrop: GF,
            onChange: Fs.c
          })
        }), (0, kF.jsx)(vK, {
          settings: oF,
          onChange: Fs.c
        }), sF && (0, kF.jsx)(SK.e, {
          note: (0, JK.e)(sF, uF.touchActionButtons) ? IF("crosshairSettings:touchNote") : void 0
        }), (0, kF.jsx)(LK, {
          settings: oF,
          onChange: Fs.c
        }), zF && (0, kF.jsx)(EK, {
          settings: oF,
          touch: sF,
          backdrop: GF,
          onBackdrop: YF,
          inGame: "inGame" === AF,
          onChange: Fs.c,
          onClose: () => {
            BF(!1)
          }
        })]
      })
    }
    var Ks = IF(10863),
      ss = IF(1659),
      As = IF(6706),
      us = IF(36422),
      is = IF(5457),
      bs = IF(2257),
      os = IF(36428),
      rs = IF(10967),
      Gs = IF(1159);
    const ks = (0, KF.memo)((function() {
      const {
        clientEscMenuOptions: FF
      } = (0, CF.n)(["clientEscMenuOptions"]), {
        recording: cF,
        clipping: IF,
        hasClipBuffer: sF
      } = (0, GI.h)("replayRecorder"), AF = (0, GI.d)("connectedGame", (FF => FF.replay)), iF = (0, is.l)(), bF = !1 === (0, VF.e)("canRecordReplays"), oF = !(0, os.h)();
      (0, KF.useEffect)((() => {
        pF.gameBridge.send("setRecorderPrefs", {
          clipping: FF.enableClipping,
          clipSeconds: FF.clipDurationSeconds
        })
      }), [FF.enableClipping, FF.clipDurationSeconds]);
      const GF = iF || AF,
        QF = !GF && !bF && !oF,
        YF = cF || QF,
        zF = QF,
        BF = zF && IF && !cF;

      function JF() {
        YF && pF.gameBridge.send("toggleRecording", null)
      }
      return (0, kF.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, kF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, kF.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: cF ? (0, kF.jsxs)(kF.Fragment, {
              children: [(0, kF.jsxs)(rF.J, {
                className: "ReplayViewerCategoryButton",
                onClick: JF,
                disabled: !YF,
                children: [(0, kF.jsx)("span", {
                  children: "Stop Recording"
                }), (0, kF.jsx)(bs.d, {
                  noaAction: "recordGame"
                })]
              }), (0, kF.jsx)(us.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, kF.jsxs)(rF.e, {
              className: "ReplayViewerCategoryButton",
              onClick: JF,
              disabled: !YF,
              children: [(0, kF.jsx)("span", {
                children: "Start Recording"
              }), (0, kF.jsx)(bs.d, {
                noaAction: "recordGame"
              })]
            })
          }), oF && (0, kF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: rs.b.appCantSave.text
          }), bF && !oF && (0, kF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), GF && !cF && !oF && (0, kF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, kF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, kF.jsx)(LF.c, {
            label: "Enable clipping",
            checked: FF.enableClipping,
            disabled: !zF,
            onClick: function(FF) {
              zF && CF.c.setClientEscMenuOptions({
                enableClipping: FF
              })
            },
            className: uF()({
              SettingBoxDisabled: !zF
            })
          }), (0, kF.jsx)(LF.h, {
            name: "Clip duration (seconds)",
            min: Gs.p,
            max: Gs.l,
            step: Gs.e,
            initValue: FF.clipDurationSeconds,
            onChange: function(FF) {
              CF.c.setClientEscMenuOptions({
                clipDurationSeconds: FF
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !zF || !FF.enableClipping
          })]
        }), (0, kF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, kF.jsxs)(rF.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              BF && pF.gameBridge.send("saveClip", null)
            },
            disabled: !BF,
            children: [(0, kF.jsx)("span", {
              children: "Record clip"
            }), (0, kF.jsx)(bs.d, {
              noaAction: "recordClip"
            })]
          }), FF.enableClipping && !sF && zF && !cF && (0, kF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), cF && (0, kF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, kF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, kF.jsxs)(rF.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, is.k)(!0), CF.c.set({
                openEverythingMenuName: null
              })
            },
            disabled: iF,
            children: [(0, kF.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, kF.jsx)(bs.d, {
              noaAction: "replayViewerOpen"
            })]
          }), iF && (0, kF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, kF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, kF.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, kF.jsx)("iframe", {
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
    var Qs = IF(4852);

    function Ys() {
      return Promise.all([IF.e(99), IF.e(158), IF.e(156), IF.e(152)]).then((() => IF(44435))).then((FF => ({
        default: FF.ShaderPackCategory
      })), (FF => (console.error("Failed to load the shader pack settings", FF), {
        default: zs
      })))
    }

    function zs() {
      const {
        t: FF
      } = (0, bF.F)();
      return (0, kF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: FF("shaderPack:tabLoadFailed")
      })
    }
    var Bs = IF(1649),
      Ss = IF(867);
    const Vs = /party\s*voice/i;
    let ts = !1;

    function Rs(FF) {
      return Object.keys(FF).some((FF => FF.startsWith("__reactFiber$")))
    }
    const ps = ".MenuSideBarBody, .MenuSideBarSection";

    function fs(FF) {
      var cF;
      return (null !== (cF = FF.textContent) && void 0 !== cF ? cF : "").replace(/\s+/g, " ").trim()
    }

    function Ms(FF) {
      for (const cF of function(FF) {
          const cF = new Set;
          for (const IF of FF.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) cF.add(IF);
          for (const IF of [FF, ...FF.querySelectorAll(ps)])
            for (const FF of IF.children) cF.add(FF);
          return [...cF]
        }(FF))
        if (!Rs(cF) || !cF.matches(ps) && Vs.test(fs(cF))) return cF;
      return null
    }

    function es(FF) {
      return FF.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Ds = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Ls(FF) {
      const cF = document.createTreeWalker(FF, NodeFilter.SHOW_TEXT, {
        acceptNode: FF => {
          var cF, IF;
          return Ds.has(null !== (cF = null === (IF = FF.parentElement) || void 0 === IF ? void 0 : IF.tagName.toUpperCase()) && void 0 !== cF ? cF : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let AF = cF.nextNode(); null !== AF; AF = cF.nextNode()) {
        var IF;
        const FF = (null !== (IF = AF.textContent) && void 0 !== IF ? IF : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== FF) {
          var KF, sF;
          return (null !== (KF = null === (sF = FF.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sF ? void 0 : sF[0]) && void 0 !== KF ? KF : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Cs(FF, cF) {
      const IF = es(cF).slice(0, 40) || "blank";
      return `${(es(FF.toLowerCase())||"none").slice(0,Math.max(23,Ss.U-1-IF.length))}:${IF}`.slice(0, Ss.U)
    }

    function xs(FF, cF) {
      const IF = 10 ** cF;
      return Math.round(FF * IF) / IF
    }

    function as(FF, cF) {
      return `${xs(FF,1)}x${xs(cF,1)}`
    }

    function qs(FF, cF, IF, KF) {
      return `${as(FF,cF)}+${xs(IF,1)}+${xs(KF,1)}`
    }

    function Ps() {
      var FF, cF;
      const IF = [`inner ${as(window.innerWidth,window.innerHeight)}`, `screen ${as(window.screen.width,window.screen.height)}`],
        KF = window.visualViewport;
      KF && IF.push(`visual ${qs(KF.width,KF.height,KF.offsetLeft,KF.offsetTop)}@${xs(KF.scale,2)}`), IF.push(`dpr ${xs(window.devicePixelRatio,2)}`, "fullscreen " + ((0, rI.q)() ? "yes" : "no"));
      const sF = null === (FF = window.screen.orientation) || void 0 === FF ? void 0 : FF.type;
      sF && IF.push(`orientation ${sF}`);
      const AF = null !== (cF = document.getElementById("wasm-game-canvas")) && void 0 !== cF ? cF : document.getElementById("noa-canvas");
      if (AF) {
        const FF = AF.getBoundingClientRect(),
          cF = "hidden" === getComputedStyle(AF).visibility ? " hidden" : "";
        IF.push(`canvas ${qs(FF.width,FF.height,FF.left,FF.top)}${cF}`)
      } else IF.push("canvas none");
      return IF.join(" ")
    }
    let Ts = null;
    const ds = ["bug", "feedback"],
      Xs = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      ys = ["idea", "balance", "like", "dislike", "other"],
      ls = {
        bug: Xs,
        feedback: ys
      },
      Hs = ["minor", "moderate", "urgent"],
      Os = ["image/png", "image/jpeg", "image/webp"],
      Us = [...Os, "video/mp4", "video/webm"];
    const hs = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      ms = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var ns = IF(36433),
      Zs = IF(1413);
    const Ns = 1024 * Number.parseInt("32KB", 10),
      ws = ["recentErrors", "deviceLines"];

    function Es(FF) {
      var cF;
      return (new TextEncoder).encode(null !== (cF = JSON.stringify(FF)) && void 0 !== cF ? cF : "").length
    }

    function gs(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var FF, cF;
          const IF = null !== (FF = null === (cF = TF.userContextManager.peekCurrentUserContext()) || void 0 === cF ? void 0 : cF.getMetricsCookies()) && void 0 !== FF ? FF : null;
          return Ns - (null === IF ? 4096 : Es(IF) + 512)
        }(),
        IF = FF;
      for (const KF of ws) {
        if (Es(IF) <= cF) break;
        const FF = {
          ...IF.context
        };
        delete FF[KF], IF = {
          ...IF,
          context: FF
        }
      }
      return IF
    }
    var Ws = IF(750),
      vs = IF(432),
      FA = IF(1747),
      cA = IF(1967),
      IA = IF(4689),
      KA = IF(1582),
      sA = IF(1062);
    async function AA(FF, cF) {
      let IF;
      const KF = new Promise((FF => {
        IF = setTimeout((() => {
          FF(!1)
        }), cF)
      }));
      try {
        return await Promise.race([FF.then((() => !0)), KF])
      } finally {
        clearTimeout(IF)
      }
    }
    var uA = IF(1048),
      iA = IF(1584),
      bA = IF(2090);
    async function oA(FF) {
      const cF = hs,
        KF = (0, sA.g)(),
        sF = {
          build: "" === KF ? String(Ws.e) : `${Ws.e}+${KF}`,
          client: WI.t.client,
          site: PF.siteUsed,
          userAgent: navigator.userAgent.slice(0, cF.userAgentLength),
          language: Rc.h.get().getCurrentLanguageCode()
        },
        AF = (0, uA.peekVisitSessionId)();
      null !== AF && (sF.visitSessionId = AF);
      const uF = (0, FA.b)().route.slice(0, cF.routeLength);
      "" !== uF && (sF.route = uF), sF.viewport = function() {
        var FF;
        return null !== (FF = Ts) && void 0 !== FF ? FF : Ps()
      }().slice(0, cF.stringLength);
      const iF = (0, IA.h)();
      null !== iF && (sF.replayRecordingId = iF);
      const bF = cA.appBridge.appHello;
      if (bF) {
        sF.app = {
          platform: bF.platform
        };
        const FF = [bF.appVersion, "" === bF.build ? "" : `(${bF.build})`].filter(Boolean).join(" ");
        "" !== FF && (sF.app.version = FF.slice(0, cF.stringLength))
      }
      const oF = (0, iA.h)();
      null !== oF.renderBackend && (sF.renderBackend = oF.renderBackend.slice(0, cF.stringLength));
      const rF = (0, KA.e)();
      if (null !== rF.gameNameWithVariation) {
        sF.game = rF.gameNameWithVariation, null !== rF.lobbyName && (sF.lobby = (0, vs.J)(rF.lobbyName) ? String(rF.lobbyName) : "private");
        const FF = function(FF) {
          if (null !== FF) try {
            return new URL(FF).host || void 0
          } catch {
            return
          }
        }(rF.websocketUrl);
        void 0 !== FF && (sF.serverId = FF.slice(0, cF.stringLength)), null !== oF.fps && (sF.fps = Math.round(10 * oF.fps) / 10), null !== oF.pingMs && (sF.pingMs = Math.round(oF.pingMs))
      } else void 0 !== FF && "" !== FF && (sF.game = FF.slice(0, cF.stringLength));
      const GF = function() {
        const FF = hs.recentErrorFieldLength;
        return (0, bA.l)().slice(-hs.recentErrors).map((cF => {
          let {
            atMs: IF,
            kind: KF,
            code: sF,
            message: AF,
            fingerprint: uF
          } = cF;
          const iF = {
            atMs: Math.round(IF),
            kind: KF.slice(0, FF),
            code: sF.slice(0, FF),
            message: AF
          };
          return null !== uF && (iF.fingerprint = uF), iF
        }))
      }();
      GF.length > 0 && (sF.recentErrors = GF);
      const kF = await async function() {
        let FF;
        return await AA((async () => {
          const cF = await IF.e(38).then((() => IF(36188)));
          await AA(cF.clientHintsRead, 300), FF = cF.debugDeviceLines().slice(0, hs.deviceLines).map((FF => FF.slice(0, hs.deviceLineLength)))
        })().catch((FF => {
          console.warn("The player report's device lines didn't load", FF)
        })), 1500), FF
      }();
      return void 0 !== kF && (sF.deviceLines = kF), sF
    }
    var rA = IF(975),
      GA = IF(1544);
    let kA = null,
      QA = !1,
      YA = null,
      zA = 0;
    const BA = new Set;

    function JA() {
      return !0 === kA && !QA
    }

    function SA() {
      for (const cF of [...BA]) try {
        cF()
      } catch (FF) {
        console.warn("A player report listener threw", FF)
      }
    }

    function VA() {
      return null !== YA || null !== kA || performance.now() < zA || (YA = (0, GA.i)(rA.p).catch((FF => (console.warn("The player reports flag couldn't be read", FF), null))).then((FF => {
        if (YA = null, null === FF) return void(zA = performance.now() + 6e4);
        const cF = JA();
        kA = FF, JA() !== cF && SA()
      }))), JA()
    }

    function tA(FF) {
      const {
        maxAttachments: cF,
        contentTypes: IF
      } = function(FF) {
        return FF ? {
          maxAttachments: 2,
          contentTypes: Os
        } : {
          maxAttachments: 5,
          contentTypes: Us
        }
      }(FF);
      return {
        maxFiles: cF,
        contentTypes: IF,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function RA() {
      return tA(function() {
        var FF;
        const cF = null === (FF = TF.userContextManager.peekCurrentUserContext()) || void 0 === FF ? void 0 : FF.signedInAccountId();
        return void 0 === cF || null === cF
      }())
    }
    async function pA(FF, cF) {
      const IF = new Set,
        KF = new Set;
      return await Promise.all(FF.map((async FF => {
        const sF = cF[FF.index];
        void 0 === sF || KF.has(FF.index) || (KF.add(FF.index), await async function(FF, cF) {
          try {
            const IF = await fetch(FF.uploadUrl, {
                method: "PUT",
                headers: FF.headers,
                body: cF,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Zs.A)(ns.s + (0, ns.v)(cF.size))
              }),
              KF = IF.ok || 412 === IF.status;
            return KF || console.warn(`A player report attachment's upload was answered ${IF.status}`), KF
          } catch (IF) {
            return console.warn("A player report attachment didn't upload", IF instanceof Error ? IF.name : ""), !1
          }
        }(FF, sF) && IF.add(FF.index))
      }))), cF.flatMap(((FF, cF) => IF.has(cF) ? [] : [cF]))
    }

    function fA(FF) {
      if (!(FF instanceof WF.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === FF.httpCode) {
        const cF = FF.responseBody,
          IF = function(FF) {
            return "string" === typeof FF && ms.includes(FF)
          }(null === cF || void 0 === cF ? void 0 : cF.reason) ? cF.reason : "invalid";
        return "disabled" === IF ? (function() {
          const FF = JA();
          QA = !0, FF && SA()
        }(), {
          ok: !1,
          reason: IF
        }) : "rateLimited" === IF ? {
          ok: !1,
          reason: IF
        } : {
          ok: !1,
          reason: "refused",
          refusal: IF
        }
      }
      return 429 === FF.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === FF.httpCode || 400 === FF.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function MA(FF) {
      return (0, TF.postJsonWithMetricsCookiesAndJsonResponse)(`${nc.clientSideServerUrls.indexUrl}/index/player-report/submit`, FF, {
        retries: 0
      })
    }
    async function eA(FF) {
      try {
        if (!1 === kA || QA) return {
          ok: !1,
          reason: "disabled"
        };
        const IF = {
            ...FF,
            text: FF.text.trim(),
            files: [...FF.files]
          },
          KF = function(FF, cF) {
            let {
              kind: IF,
              category: KF,
              severity: sF,
              text: AF,
              files: uF
            } = FF;
            if (!(IF in ls)) return "invalid";
            if (!ls[IF].includes(KF)) return "badCategory";
            if ("bug" === IF && (void 0 === sF || !Hs.includes(sF))) return "badSeverity";
            if (AF.length < cF.minTextLength) return "textTooShort";
            if (AF.length > cF.maxTextLength) return "textTooLong";
            if (uF.length > cF.maxFiles) return "tooManyAttachments";
            for (const iF of uF) {
              if (!cF.contentTypes.includes(iF.type)) return "attachmentTypeNotAllowed";
              if (iF.size < 1) return "invalid";
              if (iF.size > cF.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(IF, RA());
        if (null !== KF) return {
          ok: !1,
          reason: "refused",
          refusal: KF
        };
        const sF = IF.files.map((FF => ({
            contentType: FF.type,
            byteLength: FF.size
          }))),
          AF = await oA(IF.game).catch((FF => (console.warn("A player report's context couldn't be read", FF), {}))),
          uF = {
            kind: IF.kind,
            category: IF.category,
            text: IF.text,
            attachments: sF,
            context: AF
          };
        let iF;
        "bug" === IF.kind && (uF.severity = IF.severity);
        try {
          iF = await async function(FF) {
            const cF = gs(FF);
            try {
              return await MA(cF)
            } catch (IF) {
              const KF = gs(FF, 0);
              if (!(IF instanceof WF.d) || 413 !== IF.httpCode || JSON.stringify(KF) === JSON.stringify(cF)) throw IF;
              return await MA(KF)
            }
          }(uF)
        } catch (cF) {
          return fA(cF)
        }
        const bF = !0 === iF.attachmentsRefused,
          oF = bF ? [] : await pA(Array.isArray(iF.uploads) ? iF.uploads : [], IF.files);
        return {
          ok: !0,
          reportId: String(iF.reportId),
          attachmentsFailed: oF.length,
          attachmentsRefused: bF
        }
      } catch (IF) {
        return console.warn("A player report couldn't be sent", IF instanceof Error ? IF.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var DA = IF(1598),
      LA = IF(4794);
    const CA = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let xA = CA,
      aA = null,
      qA = 0;

    function PA() {
      var FF;
      const cF = TF.userContextManager.peekCurrentUserContextOwner();
      return null === cF ? null : null !== (FF = cF.signedInAccountId()) && void 0 !== FF ? FF : "guest"
    }

    function TA(FF, cF) {
      return FF.kind === cF.kind && FF.categories.bug === cF.categories.bug && FF.categories.feedback === cF.categories.feedback && FF.severity === cF.severity && FF.text === cF.text && FF.game === cF.game
    }

    function dA() {
      const FF = PA();
      return null !== FF && null !== aA && FF !== aA && yA(), {
        opened: xA,
        owner: null !== FF && void 0 !== FF ? FF : aA,
        confirmedSends: qA
      }
    }

    function XA(FF, cF) {
      xA = function(FF) {
        let {
          categories: cF,
          text: IF,
          game: KF
        } = FF;
        return null === cF.bug && null === cF.feedback && "" === IF && "" === KF
      }(FF) ? CA : FF, aA = null !== cF && void 0 !== cF ? cF : PA()
    }

    function yA() {
      xA = CA, aA = null
    }
    const lA = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      HA = {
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
      OA = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      UA = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      hA = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      mA = 1048576;

    function nA(FF) {
      return FF.contentTypes.some((FF => FF.startsWith("video/")))
    }

    function ZA(FF) {
      return {
        min: String(FF.minTextLength),
        max: String(FF.maxFiles),
        size: String(Math.floor(FF.maxFileBytes / mA))
      }
    }
    const jA = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function NA(FF, cF) {
      return "attachmentTypeNotAllowed" !== FF || nA(cF) ? jA[FF] : "feedback:fileTypeImages"
    }
    var wA = IF(4950);
    const EA = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function gA(FF) {
      var cF;
      const IF = null === (cF = /\.([a-z0-9]+)$/i.exec(FF.name)) || void 0 === cF ? void 0 : cF[1].toLowerCase(),
        KF = "" === FF.type && void 0 !== IF ? EA[IF] : void 0;
      return void 0 === KF ? FF : new File([FF], FF.name, {
        type: KF,
        lastModified: FF.lastModified
      })
    }

    function WA(FF, cF) {
      return FF.contentTypes.some((FF => FF === cF))
    }

    function vA(FF) {
      let {
        files: cF,
        onChange: IF,
        limits: sF,
        disabled: AF
      } = FF;
      const {
        t: uF
      } = (0, bF.F)(), oF = (0, KF.useRef)(null), [GF, QF] = (0, KF.useState)(null), YF = ZA(sF);
      return (0, kF.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, kF.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, kF.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [nA(sF) && uF("feedback:attachHintClips", YF), !nA(sF) && uF("feedback:attachHintImages", YF)]
          }), (0, kF.jsx)("input", {
            ref: oF,
            type: "file",
            accept: sF.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: FF => {
              var KF;
              const AF = Array.from(null !== (KF = FF.target.files) && void 0 !== KF ? KF : []);
              FF.target.value = "";
              const uF = function(FF, cF, IF) {
                const KF = [...FF];
                let sF = null;
                for (const AF of cF.map(gA)) {
                  let FF = null;
                  WA(IF, AF.type) ? 0 === AF.size ? FF = "invalid" : AF.size > IF.maxFileBytes ? FF = "attachmentTooLarge" : KF.length >= IF.maxFiles && (FF = "tooManyAttachments") : FF = "attachmentTypeNotAllowed", null === FF ? KF.push(AF) : sF ??= FF
                }
                return {
                  files: KF,
                  refusal: sF
                }
              }(cF, AF, sF);
              QF(uF.refusal), IF(uF.files)
            }
          }), (0, kF.jsx)(rF.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: AF || cF.length >= sF.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, wA.e)(oF.current)
            },
            children: uF("feedback:attach")
          })]
        }), cF.length > 0 && (0, kF.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: cF.map(((FF, KF) => {
            return (0, kF.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, kF.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: FF.name
              }), (0, kF.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (sF = FF.size, sF >= mA ? `${(sF/mA).toFixed(1)} MB` : `${Math.max(1,Math.round(sF/1024))} KB`)
              }), (0, kF.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": uF("feedback:removeFile", {
                  name: FF.name
                }),
                onClick: () => {
                  QF(null), IF(cF.filter(((FF, cF) => cF !== KF)))
                },
                children: (0, kF.jsx)(iF.b, {
                  name: "xmark"
                })
              })]
            }, `${KF}:${FF.name}`);
            var sF
          }))
        }), null !== GF && (0, kF.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: uF(NA(GF, sF), YF)
        })]
      })
    }

    function Fu(FF, cF) {
      return FF.attachmentsRefused && cF > 0 ? "feedback:sentWithoutAttachments" : FF.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function cu(FF) {
      let {
        close: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        gameState: sF
      } = (0, CF.n)(["gameState"]), AF = RA(), [uF] = (0, KF.useState)(dA), {
        opened: iF
      } = uF, [oF, rF] = (0, KF.useState)(iF.kind), [GF, QF] = (0, KF.useState)(iF.categories), [YF, zF] = (0, KF.useState)(iF.severity), [BF, JF] = (0, KF.useState)(iF.text), [SF, VF] = (0, KF.useState)(iF.game), [tF, pF] = (0, KF.useState)([]), [fF, MF] = (0, KF.useState)(!1), [DF, LF] = (0, KF.useState)(null), xF = (0, KF.useRef)(!0), aF = (0, KF.useRef)(!1), qF = (0, KF.useRef)(iF);
      qF.current = {
        kind: oF,
        categories: GF,
        severity: YF,
        text: BF,
        game: SF
      }, (0, KF.useEffect)((() => () => {
        xF.current = !1, aF.current || function(FF, cF) {
          cF.confirmedSends !== qA && TA(FF, cF.opened) || XA(FF, cF.owner)
        }(qF.current, uF)
      }), [uF]);
      const PF = "bug" === oF,
        TF = GF[oF],
        dF = BF.trim(),
        XF = dF.length >= AF.minTextLength,
        yF = null !== TF && XF && !fF,
        lF = "inGame" !== sF,
        HF = !(0, RF.isMobileApp)(),
        OF = ZA(AF),
        UF = async () => {
          if (null === TF || !yF) return;
          MF(!0), LF(null);
          const FF = SF.trim(),
            IF = {
              kind: oF,
              category: TF,
              ...PF ? {
                severity: YF
              } : {},
              text: dF,
              files: tF,
              ...lF && "" !== FF ? {
                game: FF
              } : {}
            },
            KF = qF.current;
          let sF;
          aF.current = !0, XA(KF, uF.owner);
          try {
            sF = await eA(IF)
          } catch (bF) {
            console.warn("The feedback form's report threw", bF), sF = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === sF.ok) return qA++, TA(xA, KF) && yA(), LI.j.showMessage({
            translationKey: Fu(sF, tF.length)
          }), void cF();
          if (!xF.current) {
            const FF = "disabled" === sF.reason ? "feedback:disabled" : function(FF) {
              const cF = PA();
              return TA(xA, FF) && (null === cF || null === aA || cF === aA)
            }(KF) ? "feedback:failedKept" : "feedback:failed";
            return void LI.j.showMessage({
              translationKey: FF
            })
          }
          const iF = function(FF, cF) {
            switch (FF.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return NA(FF.refusal, cF);
              default:
                return "feedback:failed"
            }
          }(sF, AF);
          aF.current = !1, MF(!1), LF(iF)
        }, hF = PF ? Xs.map((FF => ({
          value: FF,
          label: IF(HA[FF])
        }))) : ys.map((FF => ({
          value: FF,
          label: IF(OA[FF])
        })));
      return (0, kF.jsxs)(DA.f, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            UF()
          },
          disabled: !yF,
          loading: fF
        },
        cancel: {
          text: "feedback:close",
          onClick: cF
        },
        padStartsOn: "content",
        children: [(0, kF.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: fF,
          children: (0, kF.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, kF.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, kF.jsx)(LA.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: IF("feedback:title"),
                options: ds.map((FF => ({
                  value: FF,
                  label: IF(lA[FF])
                }))),
                value: oF,
                onChange: rF,
                padTabs: "1"
              })
            }), (0, kF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, kF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: IF("feedback:type")
              }), (0, kF.jsx)(oI.e, {
                options: hF,
                value: null !== TF && void 0 !== TF ? TF : "",
                placeholder: IF("feedback:chooseType"),
                disabled: fF,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: FF => {
                  QF(PF ? {
                    ...GF,
                    bug: FF.value
                  } : {
                    ...GF,
                    feedback: FF.value
                  })
                }
              }, oF)]
            }), PF && (0, kF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, kF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: IF("feedback:howBad")
              }), (0, kF.jsx)(LA.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: IF("feedback:howBad"),
                options: Hs.map((FF => ({
                  value: FF,
                  label: IF(UA[FF])
                }))),
                value: YF,
                onChange: zF
              })]
            }), lF && (0, kF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, kF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: IF("general:game")
              }), (0, kF.jsx)(eF.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: iF.game,
                placeholderText: IF("feedback:gamePlaceholder"),
                ariaLabel: IF("feedback:gamePlaceholder"),
                onValueChange: VF
              })]
            }), (0, kF.jsx)(eF.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: AF.maxTextLength,
              defaultValue: iF.text,
              placeholderText: IF(hA[oF]),
              ariaLabel: IF(hA[oF]),
              onValueChange: JF
            }), (0, kF.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, kF.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!XF && IF("feedback:tooShort", OF), XF && null === TF && IF("feedback:chooseTypeToSend")]
              }), (0, kF.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${BF.length} / ${AF.maxTextLength}`
              })]
            }), HF && (0, kF.jsx)(vA, {
              files: tF,
              onChange: pF,
              limits: AF,
              disabled: fF
            }), PF && (0, kF.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: IF("feedback:playerReportNote")
            })]
          })
        }), null !== DF && (0, kF.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: IF(DF, OF)
        })]
      })
    }

    function Iu() {
      const [FF, cF] = (0, KF.useState)(VA);
      return (0, KF.useEffect)((() => {
        const FF = () => {
          cF(VA())
        };
        return FF(), IF = FF, BA.add(IF), () => {
          BA.delete(IF)
        };
        var IF
      }), []), FF
    }

    function Ku() {
      ! function() {
        try {
          Ts = Ps()
        } catch (FF) {
          Ts = null, console.warn("The player report's viewport wasn't read", FF)
        }
      }(), Fc.NotificationProvider.showCustomPopup({
        body: FF => (0, kF.jsx)(cu, {
          close: FF
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const su = (0, KF.lazy)((() => IF.e(338).then((() => IF(44419))).then((FF => ({
        default: FF.BloxdInformation
      }))))),
      Au = (0, KF.lazy)(Ys);

    function uu(FF) {
      return FF ? "general" : "account"
    }
    const iu = new Map,
      bu = (0, KF.memo)((function(FF) {
        let {
          show: cF,
          setBeforeResumeCallback: IF
        } = FF;
        (0, tF.e)();
        const {
          gameState: sF,
          openSettingsCategory: AF
        } = (0, CF.n)(["gameState", "openSettingsCategory"]), {
          userContext: uF
        } = (0, SF.e)(), {
          t: oF
        } = (0, bF.F)(), GF = (0, JF.e)(), QF = function() {
          if (Iu()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: Ku,
            padDestructive: !1
          }
        }(), YF = (0, VF.e)("minChunkAddDist"), zF = "inGame" === sF, [eF, DF] = (0, KF.useState)(uu(zF)), [LF, xF] = (0, KF.useState)(null), [qF, TF] = (0, KF.useState)([]), dF = (0, KF.useRef)(function() {
          const FF = new Date,
            cF = 6 * (FF.getMonth() + FF.getDate()) % jc.E.length;
          return [...jc.E, ...jc.E].slice(cF, cF + 6)
        }()), XF = (0, KF.useRef)(null), yF = (0, KF.useRef)(null), lF = (0, VI.g)(ss.j, (0, ss.d)()), HF = Object.keys(Qs.d).filter((FF => {
          switch (FF) {
            case "replayViewer":
              return zF;
            case "developerTools":
              return uF.playerHasRank("developer") || !1;
            case "texturePack":
              return RF.featureFlags.settings.canChangeTexturePack;
            case "xY":
              return RF.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return RF.featureFlags.useSocialFeatures || null !== uF.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== PF.siteUsed;
            case "controller":
              return RF.featureFlags.useControllerSupport && (lF || "controller" === eF);
            default:
              return !0
          }
        }));
        (0, VI.e)("toggleFullCoordinateOverlay", (() => {
          const FF = sK("showCoordinates") && sK("showChunkCoordinates") && sK("showFPS");
          uK("showCoordinates", !FF), uK("showChunkCoordinates", !FF), uK("showFPS", !FF), GF()
        })), (0, VI.e)("updatedChunkLoadDist", (() => {
          GF()
        })), (0, KF.useEffect)((() => {
          if (xF(null), null === CF.c.get("openSettingsCategory")) {
            const FF = (0, Bs.h)() ? iu.get(zF) : void 0;
            DF(FF && HF.includes(FF) ? FF : uu(zF))
          }
        }), [cF]), (0, KF.useEffect)((() => {
          if (cF && yF.current) return function(FF) {
            if (ts) return () => {};
            let cF = null,
              IF = null;
            const KF = () => {
                var FF;
                null !== IF && (clearTimeout(IF), IF = null), null === (FF = cF) || void 0 === FF || FF.disconnect(), cF = null
              },
              sF = () => {
                const cF = Ms(FF);
                null !== cF && (ts = !0, KF(), (0, lc.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Cs(window.location.hostname, Ls(cF))
                }))
              };
            return IF = setTimeout((() => {
              IF = null, sF(), ts || (cF = new MutationObserver(sF), cF.observe(FF, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), KF
          }(yF.current)
        }), [cF]), (0, KF.useEffect)((() => {
          null !== AF && (DF(AF), iu.set(zF, AF), CF.c.set({
            openSettingsCategory: null
          }))
        }), [AF, zF]), (0, KF.useLayoutEffect)((() => {
          XF.current && (XF.current.scrollTop = 0)
        }), [eF, cF]), (0, KF.useEffect)((() => {
          "updateLog" === eF && (0, MF.e)().then(TF)
        }), [eF]), (0, KF.useEffect)((() => {
          if ((0, ZI.y)(YF)) return;
          const [FF, cF] = (0, FK.i)(), [IF, KF] = (0, lI.g)(YF), sF = (0, vI.e)(YF[0], FF, IF), AF = (0, vI.e)(YF[1], cF, KF);
          pF.gameBridge.send("setChunkAddDistance", {
            horizontal: sF,
            vertical: AF
          })
        }), [YF]);
        const OF = (0, KF.useCallback)((async () => {
          LF && (await LF(), xF(null))
        }), [LF]);

        function UF() {
          CF.c.set({
            openEverythingMenuName: null
          })
        }
        return (0, KF.useEffect)((() => {
          IF((() => OF))
        }), [OF, IF]), (0, kF.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: cF ? {} : {
            display: "none"
          },
          children: [(0, kF.jsx)(BF, {
            columnRef: yF,
            shown: cF,
            items: HF.map((FF => {
              const cF = Qs.d[FF].icon;
              return {
                id: FF,
                faIcon: "string" === typeof cF ? cF : void 0,
                iconElement: "string" === typeof cF ? void 0 : (0, kF.jsx)(cF, {}),
                title: oF(Qs.d[FF].displayName),
                redDot: !1
              }
            })),
            link: QF,
            selectedItemId: eF,
            onClick: FF => {
              !async function(FF) {
                await OF(), DF(FF), iu.set(zF, FF)
              }(FF)
            }
          }), (0, kF.jsxs)("div", {
            ref: XF,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === eF && (0, kF.jsx)(uI, {
              showing: cF,
              inGame: zF
            }), "general" === eF && (0, kF.jsx)(BI, {
              inGame: zF
            }), "audio" === eF && (0, kF.jsx)(JI, {}), "notifications" === eF && (0, kF.jsx)(yI, {}), "graphics" === eF && (0, kF.jsx)(zK, {
              minChunkAddDist: null !== YF && void 0 !== YF ? YF : [2, 2],
              getValue: sK,
              onChange: uK,
              setApplySettingsCallback: xF
            }), "controls" === eF && (0, kF.jsx)(BK.g, {}), "crosshair" === eF && (0, kF.jsx)(Is, {
              showing: cF
            }), "controller" === eF && RF.featureFlags.useControllerSupport && (0, kF.jsx)(Ks.d, {}), RF.featureFlags.settings.canChangeTexturePack && "texturePack" === eF && (0, kF.jsx)(As.b, {
              setApplySettingsCallback: xF
            }), RF.featureFlags.settings.canUseShaderPacks && "xY" === eF && (0, kF.jsx)(KF.Suspense, {
              fallback: null,
              children: (0, kF.jsx)(Au, {
                setApplySettingsCallback: xF
              })
            }), "updateLog" === eF && (0, kF.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, kF.jsx)("div", {
                className: "UpdateLogsContainer",
                children: qF.map(((FF, cF) => (0, kF.jsx)(fF.d, {
                  updateLog: FF,
                  index: cF,
                  close: UF
                }, cF)))
              })
            }), "information" === eF && (0, kF.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, kF.jsx)(KF.Suspense, {
                fallback: null,
                children: (0, kF.jsx)(su, {})
              })
            }), "alternativeDomains" === eF && (0, kF.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, kF.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: oF("settingsMenu:unblockedDomainsDescription")
              }), (0, kF.jsx)("div", {
                className: "AlternativeDomainsList",
                children: dF.current.map((FF => (0, kF.jsxs)(rF.e, {
                  onClick: () => {
                    window.open(`https://${FF}`)
                  },
                  children: [(0, kF.jsx)(iF.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", FF]
                }, FF)))
              })]
            }), "replayViewer" === eF && (0, kF.jsx)(ks, {}), "developerTools" === eF && (0, kF.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, kF.jsx)(aF, {
                setApplySettingsCallback: xF
              })
            }), null !== LF && (0, kF.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, kF.jsx)(rF.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: OF,
                children: oF("general:apply")
              })
            })]
          })]
        })
      }));
    var ou = IF(4086),
      ru = IF(1835),
      Gu = IF(3440),
      ku = IF(5624);
    const Qu = (0, KF.lazy)((() => Promise.resolve().then((() => IF(6026))).then((FF => (FF.needGameClientAfterPaint(), (0, ou.d)((FF => FF.loadCharacterCustomisationUI()), (FF => FF.CharacterCustomisationUI))))))),
      Yu = "openCustomisationTab";

    function zu(FF) {
      var cF, IF, sF;
      let {
        show: AF
      } = FF;
      const {
        userContext: uF
      } = (0, SF.e)(), iF = (0, bc.usePurchasesAllowed)(), bF = (0, KF.useRef)(null);
      var oF, rF;
      uF !== TF.NULL_USER_CONTEXT && (null === (cF = bF.current) || void 0 === cF ? void 0 : cF.whamm) !== uF.whamm && (bF.current = {
        whamm: uF.whamm,
        mountKey: (null !== (oF = null === (rF = bF.current) || void 0 === rF ? void 0 : rF.mountKey) && void 0 !== oF ? oF : -1) + 1
      });
      const [GF, QF] = (0, KF.useState)("characters");
      if ((0, VI.e)(Yu, QF), !AF) return null;
      const YF = null !== (0, ru.i)(Date.now()),
        zF = uF.getOwnedCosmeticPacks(),
        JF = jc.ac.filter((FF => "pet" === FF || "aura" === FF || "hands" === FF ? YF || (0, Gu.p)(FF).some((cF => cF !== `${FF}_none` && (0, Gu.A)(FF, cF, zF))) : "cape" !== FF && "nameColour" !== FF || ((0, jF.c)(uF.getPlayerRanks()) || iF || "cape" === FF && (0, Gu.p)(FF).some((cF => !(0, Gu.t)(FF, cF) && (0, Gu.A)(FF, cF, zF)))))).map((FF => ({
          id: FF,
          faIcon: jc.P[FF],
          title: jc.Q[FF],
          redDot: !1
        })));
      return (0, kF.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, kF.jsx)(BF, {
          items: JF,
          selectedItemId: GF,
          onClick: FF => {
            QF(FF)
          }
        }), (0, kF.jsx)("div", {
          className: "MenuBody",
          children: (0, kF.jsx)(KF.Suspense, {
            fallback: (0, kF.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, kF.jsx)(DF.b, {})
            }),
            children: (0, kF.jsx)(Qu, {
              selectedTab: GF,
              noWebGlFallback: Ju
            }, null !== (IF = null === (sF = bF.current) || void 0 === sF ? void 0 : sF.mountKey) && void 0 !== IF ? IF : 0)
          })
        })]
      })
    }

    function Bu() {
      const {
        t: FF
      } = (0, bF.F)();
      return (0, kF.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: FF((0, ku.f)((0, ku.b)()))
      })
    }
    const Ju = (0, kF.jsx)(Bu, {});
    var Su = IF(1731),
      Vu = IF(1740),
      tu = IF(36439),
      Ru = IF(5858),
      pu = IF(5191),
      fu = IF(5289),
      Mu = IF(10763),
      eu = IF(36441),
      Du = IF(36453),
      Lu = IF(2441),
      Cu = IF(6604);

    function xu(FF) {
      let {
        item: cF,
        size: IF
      } = FF;
      const {
        image: KF,
        schematicId: sF,
        imageColour: AF
      } = cF;
      if (sF) return (0, kF.jsx)("div", {
        className: "ShopSchematic",
        style: IF && {
          width: `${IF.width}rem`,
          height: `${IF.height}rem`
        },
        children: (0, kF.jsx)(Cu.e, {
          game: {
            schematicId: sF
          }
        })
      });
      var uF, bF, oF;
      if ((0, Lu.e)(KF)) return IF ? (0, kF.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${IF.width}rem`,
          height: "0",
          minHeight: `${IF.height}rem`
        },
        children: (0, kF.jsx)(Lu.c, {
          itemName: KF,
          amount: null !== (uF = cF.amount) && void 0 !== uF ? uF : 0,
          amountFontSize: IF.height / 4 + "rem",
          enchantmentTier: null === (bF = cF.enchant) || void 0 === bF ? void 0 : bF.tier
        })
      }) : (0, kF.jsx)(Lu.c, {
        itemName: KF,
        amount: 0,
        enchantmentTier: null === (oF = cF.enchant) || void 0 === oF ? void 0 : oF.tier
      });
      const rF = KF.slice(-4);
      return ".jpg" === rF || ".png" === rF ? (0, kF.jsx)(au, {
        image: KF,
        width: null === IF || void 0 === IF ? void 0 : IF.width
      }) : (0, kF.jsx)(iF.b, {
        name: KF,
        className: "SelectedItemImage",
        style: {
          color: AF
        }
      })
    }

    function au(FF) {
      let {
        image: cF,
        width: IF
      } = FF;
      const {
        gameNameWithVariation: KF
      } = (0, GI.h)("connectedGame"), sF = cF.endsWith(".jpg");
      return (0, kF.jsx)("img", {
        className: uF()({
          ShopPixelImage: !sF
        }),
        style: void 0 === IF ? void 0 : {
          width: `${sF?1.6*IF:IF}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,ZF.hc)(KF)}/${cF}`,
        alt: cF,
        draggable: !1
      })
    }
    var qu = IF(2249),
      Pu = IF(36460),
      Tu = IF(1460),
      du = IF(1945),
      Xu = IF(10842),
      yu = IF(3774),
      lu = IF(3778),
      Hu = IF(36466);
    const Ou = [{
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

    function Uu(FF) {
      for (const {
          threshold: cF,
          suffix: IF
        }
        of Ou)
        if (FF >= cF) {
          const KF = FF / cF;
          return KF >= 100 ? `${Math.floor(KF)}${IF}` : KF >= 10 ? `${KF.toFixed(1).replace(/\.0$/,"")}${IF}` : `${KF.toFixed(2).replace(/\.?0+$/,"")}${IF}`
        } return String(FF)
    }
    const hu = {
        normal: "0.8em",
        big: "1em"
      },
      mu = (0, KF.memo)((function(FF) {
        let {
          item: cF,
          amount: IF = 0,
          size: KF = "normal",
          tier: sF = null
        } = FF;
        return (0, kF.jsx)("div", {
          className: uF()("SmpSlot", `SmpSlot-${KF}`),
          children: cF && (0, kF.jsx)(Lu.c, {
            itemName: cF,
            amount: IF > 1 ? IF : 0,
            amountFontSize: hu[KF],
            enchantmentTier: sF
          })
        })
      }));

    function nu(FF) {
      let {
        amount: cF,
        exact: IF = !1,
        className: KF
      } = FF;
      return (0, kF.jsxs)("span", {
        className: uF()("SmpGold", KF),
        children: [(0, kF.jsx)("span", {
          className: "SmpCoin",
          children: (0, kF.jsx)(Lu.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), IF ? cF.toLocaleString("en-US") : Uu(cF)]
      })
    }

    function Zu(FF) {
      let {
        count: cF = 5,
        grid: IF = !1
      } = FF;
      return (0, kF.jsx)("div", {
        className: IF ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: cF
        }, ((FF, cF) => (0, kF.jsxs)("div", {
          className: uF()(IF ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, kF.jsx)("div", {
            className: uF()("SmpSlot", IF ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, kF.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, kF.jsx)("b", {}), (0, kF.jsx)("small", {})]
          }), (0, kF.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, cF)))
      })
    }

    function ju(FF) {
      let {
        title: cF,
        children: IF
      } = FF;
      return (0, kF.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, kF.jsx)("b", {
          children: cF
        }), IF && (0, kF.jsx)("small", {
          children: IF
        })]
      })
    }

    function Nu(FF) {
      let {
        entry: cF
      } = FF;
      return (0, kF.jsx)(ju, {
        title: (0, kF.jsx)(qu.d, {
          text: cF.item.customTitle
        }),
        children: (0, kF.jsx)(qu.d, {
          text: cF.item.description
        })
      })
    }

    function wu(FF) {
      return (0, kF.jsx)(LA.e, {
        ...FF,
        className: uF()("SmpChoice", FF.className),
        reselectable: !0
      })
    }

    function Eu() {
      return (0, kF.jsx)("span", {
        className: "SmpLoader",
        children: (0, kF.jsx)(DF.b, {})
      })
    }

    function gu(FF) {
      let {
        value: cF,
        onChange: IF,
        min: sF = 1,
        max: AF,
        step: uF = 1,
        label: iF
      } = FF;
      const bF = (0, KF.useRef)(null),
        oF = (0, KF.useRef)(cF);
      oF.current = cF;
      const [rF, GF] = (0, KF.useState)(null), QF = FF => Math.max(sF, Math.min(AF, Math.floor(FF))), YF = FF => {
        const cF = oF.current,
          KF = "function" === typeof uF ? uF(cF, FF) : uF,
          sF = QF(cF + KF * FF);
        oF.current = sF, IF(sF)
      };
      (0, KF.useEffect)((() => {
        if (null === rF) return;
        let FF;
        const cF = () => {
            GF(null)
          },
          IF = setTimeout((() => {
            FF = setInterval((() => {
              YF(rF);
              const FF = oF.current;
              (rF > 0 ? FF >= AF : FF <= sF) && cF()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", cF), window.addEventListener("pointercancel", cF), window.addEventListener("blur", cF), () => {
          clearTimeout(IF), clearInterval(FF), window.removeEventListener("pointerup", cF), window.removeEventListener("pointercancel", cF), window.removeEventListener("blur", cF)
        }
      }), [rF]), (0, KF.useEffect)((() => {
        const FF = bF.current;
        FF && document.activeElement !== FF && FF.value !== String(cF) && (FF.value = String(cF))
      }), [cF]), (0, KF.useEffect)((() => {
        const FF = bF.current;
        if (!FF) return;
        const cF = () => {
          FF.value = String(oF.current)
        };
        return FF.addEventListener("blur", cF), () => {
          FF.removeEventListener("blur", cF)
        }
      }), []);
      const zF = FF => (0, kF.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${FF>0?"More":"Less"} ${iF}`,
        disabled: FF > 0 ? cF >= AF : cF <= sF,
        onPointerDown: cF => {
          0 === cF.button && (YF(FF), GF(FF))
        },
        onKeyDown: cF => {
          "Enter" !== cF.key && " " !== cF.key || YF(FF)
        },
        onContextMenu: FF => {
          FF.preventDefault()
        },
        children: FF > 0 ? "+" : "\u2212"
      });
      return (0, kF.jsxs)("div", {
        className: "SmpStepper",
        children: [zF(-1), (0, kF.jsx)(eF.b, {
          className: "SmpStepperInput",
          domRef: bF,
          defaultValue: String(cF),
          ariaLabel: iF,
          type: "text",
          blurOnEnter: !0,
          onValueChange: FF => {
            const cF = FF.replace(/[^\d]/g, "");
            bF.current && cF !== FF && (bF.current.value = cF), "" !== cF && IF(QF(Number(cF)))
          }
        }), zF(1)]
      })
    }

    function Wu(FF) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, FF))) - 1))
    }
    var vu = IF(36473),
      Fi = IF(771);
    const ci = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Fi.x, ZF.Zc.length;
    new Map;
    var Ii = IF(5076);

    function Ki(FF, cF) {
      var IF;
      return cF && (null === (IF = FF[cF]) || void 0 === IF ? void 0 : IF.smp) || null
    }

    function si(FF, cF) {
      const IF = [];
      for (const sF of (0, Hu.p)(FF)) {
        var KF;
        const AF = FF[sF];
        (null === (KF = AF.smp) || void 0 === KF ? void 0 : KF.kind) === cF && IF.push({
          key: sF,
          item: AF,
          meta: AF.smp
        })
      }
      return IF
    }

    function Ai(FF, cF) {
      var IF;
      return null !== (IF = si(FF, cF)[0]) && void 0 !== IF ? IF : null
    }
    const ui = "50% 0% 50% 0%",
      ii = [{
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

    function bi(FF) {
      const cF = FF - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: IF,
          suffix: KF
        }
        of ii)
        if (cF >= IF) return `${Math.floor(cF/IF)}${KF}`;
      return "<1s"
    }

    function oi(FF) {
      const cF = FF.map(Mu.d),
        IF = [];
      return cF.forEach(((FF, KF) => {
        const sF = function(FF) {
            const cF = FF.match(/\d+/);
            return cF ? Number(cF[0]) : 0
          }(FF),
          AF = KF === cF.length - 1;
        (AF || 1 === sF || 10 === sF || 100 === sF) && IF.push({
          label: FF,
          quantity: sF,
          isAll: AF
        })
      })), IF
    }
    let ri = null;

    function Gi(FF, cF) {
      const IF = cF.trim().toLowerCase();
      if (!IF) return [];
      const KF = FF => {
          if (FF === IF) return 0;
          if (FF.startsWith(IF)) return 1;
          const cF = FF.indexOf(IF);
          return -1 === cF ? -1 : 2 + cF
        },
        sF = [];
      for (const iF of FF) {
        const FF = [KF(iF.lowerLabel), KF(iF.lowerName)].filter((FF => -1 !== FF));
        FF.length && sF.push({
          item: iF,
          rank: Math.min(...FF)
        })
      }
      if (sF.length > 0) return sF.sort(((FF, cF) => FF.rank - cF.rank)).map((FF => FF.item));
      const AF = [...IF],
        uF = FF => {
          let cF = 0;
          for (const IF of AF) {
            if (cF = FF.indexOf(IF, cF), -1 === cF) return !1;
            cF++
          }
          return !0
        };
      return FF.filter((FF => uF(FF.lowerLabel) || uF(FF.lowerName)))
    }

    function ki(FF, cF) {
      var IF;
      return null !== (IF = null === FF || void 0 === FF ? void 0 : FF[cF]) && void 0 !== IF ? IF : cF
    }

    function Qi(FF, cF) {
      const IF = FF.userInput;
      return void 0 !== cF && "dropdown" === (null === IF || void 0 === IF ? void 0 : IF.type) && IF.dropdownOptions.map(Mu.d).includes(cF) ? cF : function(FF) {
        const cF = FF.userInput;
        if ("dropdown" !== (null === cF || void 0 === cF ? void 0 : cF.type) || 0 === cF.dropdownOptions.length) return null;
        const IF = cF.dropdownOptions.map(Mu.d);
        return cF.initialValue && IF.includes(cF.initialValue) ? cF.initialValue : IF[IF.length - 1]
      }(FF)
    }

    function Yi(FF) {
      return void 0 === FF ? "" : JSON.stringify(FF)
    }
    const zi = (0, KF.createContext)(null);

    function Bi() {
      return (0, KF.useContext)(zi)
    }
    var Ji = IF(4162);
    const Si = (0, KF.memo)((function(FF) {
        let {
          name: cF,
          label: IF,
          onPick: KF
        } = FF;
        return (0, kF.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: IF,
          onClick: () => {
            KF(cF)
          },
          children: [(0, kF.jsx)(mu, {
            item: cF,
            size: "big"
          }), (0, kF.jsx)("span", {
            children: IF
          })]
        })
      })),
      Vi = (0, KF.memo)((function(FF) {
        let {
          items: cF,
          query: IF,
          onPick: sF
        } = FF;
        const {
          t: AF
        } = (0, bF.F)(), [uF, iF] = (0, KF.useState)(new Set), oF = (0, KF.useMemo)((() => function(FF) {
          const cF = new Map;
          for (const IF of FF) {
            let FF = cF.get(IF.category);
            FF || (FF = [], cF.set(IF.category, FF)), FF.push(IF)
          }
          return [...ci, "other"].filter((FF => cF.has(FF))).map((FF => ({
            category: FF,
            items: cF.get(FF)
          })))
        }(cF)), [cF]), rF = (0, KF.useMemo)((() => Gi(cF, IF).slice(0, 60)), [cF, IF]);
        return IF.trim() ? 0 === rF.length ? (0, kF.jsx)(ju, {
          title: AF("smpShop:noItemsFound", {
            query: IF.trim()
          }),
          children: AF("smpShop:tryShorterName")
        }) : (0, kF.jsx)(Ji.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: ui,
          observerUpdateDeps: [IF],
          children: rF.map((FF => (0, kF.jsx)(Si, {
            name: FF.name,
            label: FF.label,
            onPick: sF
          }, FF.name)))
        }) : (0, kF.jsx)(kF.Fragment, {
          children: oF.map((FF => {
            let {
              category: cF,
              items: IF
            } = FF;
            const KF = uF.has(cF) || IF.length <= 48,
              bF = KF ? IF : IF.slice(0, 48);
            return (0, kF.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, kF.jsxs)("h4", {
                children: [AF("other" === cF ? "smpShop:otherItems" : `creativeInventory:${cF}`), !KF && (0, kF.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    iF(new Set([...uF, cF]))
                  },
                  children: AF("smpShop:showAll", {
                    count: IF.length
                  })
                })]
              }), (0, kF.jsx)(Ji.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: ui,
                observerUpdateDeps: [KF],
                children: bF.map((FF => (0, kF.jsx)(Si, {
                  name: FF.name,
                  label: FF.label,
                  onPick: sF
                }, FF.name)))
              })]
            }, cF)
          }))
        })
      }));

    function ti(FF, cF) {
      const {
        searched: IF,
        shown: sF,
        searchFor: AF,
        loading: uF
      } = function(FF, cF) {
        var IF;
        const sF = Bi(),
          [AF, uF] = (0, KF.useState)(void 0),
          iF = (0, KF.useRef)(void 0),
          bF = (0, KF.useRef)(0),
          oF = (0, KF.useRef)(void 0),
          rF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.meta.item) && void 0 !== IF ? IF : null,
          GF = !!FF && sF.isPending(FF.key);
        (0, KF.useEffect)((() => {
          if (!FF || GF || !cF || void 0 === AF || AF === rF) return;
          const IF = AF === iF.current && sF.gaveUpAt(FF.key) > bF.current && oF.current !== AF;
          (AF !== iF.current || IF) && sF.act(FF.key, null !== AF && void 0 !== AF ? AF : "*", IF) && (IF && (oF.current = AF), iF.current = AF, bF.current = Date.now())
        }), [FF, GF, cF, AF, rF, sF]);
        const kF = (0, KF.useCallback)((FF => {
            iF.current = void 0, oF.current = void 0, uF(FF)
          }), []),
          QF = void 0 !== AF && AF !== rF && (GF || iF.current !== AF);
        return {
          searched: rF,
          shown: QF ? AF : rF,
          searchFor: kF,
          loading: QF || GF || null !== rF && !cF
        }
      }(FF, cF), iF = (0, KF.useMemo)((() => function() {
        var FF;
        let cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const sF = `${(0,Ii.i)()}\x1f${cF.join("\x1e")}\x1f${IF.join("\x1e")}\x1f${JSON.stringify(KF)}`;
        if ((null === (FF = ri) || void 0 === FF ? void 0 : FF.key) === sF) return ri.items;
        const AF = new Set(IF),
          uF = new Set,
          iF = [],
          bF = (FF, cF) => {
            var IF;
            if (!FF || uF.has(FF) || AF.has(FF)) return;
            uF.add(FF);
            const sF = null !== (IF = KF[FF]) && void 0 !== IF ? IF : FF;
            iF.push({
              name: FF,
              label: sF,
              lowerLabel: sF.toLowerCase(),
              lowerName: FF.toLowerCase(),
              category: cF
            })
          };
        for (const rF of (0, vu.creativeItemIds)()) {
          var oF;
          (0, vu.itemIsDisabled)(rF, !0, !0, !1) || (0, vu.showOnlyInCreativeSearch)(rF) || bF((0, Ii.f)(rF), null !== (oF = (0, vu.creativeCategoryOf)(rF)) && void 0 !== oF ? oF : "other")
        }
        for (const rF of cF) bF(rF, "other");
        return ri = {
          key: sF,
          items: iF
        }, iF
      }(null === FF || void 0 === FF ? void 0 : FF.meta.extra, null === FF || void 0 === FF ? void 0 : FF.meta.excluded, null === FF || void 0 === FF ? void 0 : FF.meta.names)), [null === FF || void 0 === FF ? void 0 : FF.meta.extra, null === FF || void 0 === FF ? void 0 : FF.meta.excluded, null === FF || void 0 === FF ? void 0 : FF.meta.names]), [bF, oF] = (0, KF.useState)(""), [rF, GF] = (0, KF.useState)(0), [kF, QF] = (0, KF.useState)("recent"), YF = (0, KF.useCallback)((FF => {
        oF(""), GF((FF => FF + 1)), AF(FF)
      }), [AF]), zF = "browse" === kF || "" !== bF.trim();
      return {
        searched: IF,
        shown: sF,
        searchFor: AF,
        loading: uF,
        catalogue: iF,
        names: null === FF || void 0 === FF ? void 0 : FF.meta.names,
        query: bF,
        setQuery: oF,
        searchBoxKey: rF,
        pickItem: YF,
        setView: QF,
        browsing: zF
      }
    }

    function Ri(FF) {
      let {
        browser: cF,
        children: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)(), sF = Bi();
      return (0, kF.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, kF.jsx)("div", {
          className: "SmpSearch",
          children: (0, kF.jsx)(eF.b, {
            className: "SmpSearchInput",
            placeholderText: KF("smpShop:searchPlaceholder"),
            defaultValue: cF.query,
            onValueChange: FF => {
              cF.setQuery(FF), cF.searched && FF.trim() && cF.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const FF = Gi(cF.catalogue, cF.query)[0];
              FF ? cF.pickItem(FF.name) : cF.query.trim() && sF.notify(KF("smpShop:noItemsFound", {
                query: cF.query.trim()
              }))
            }
          }, cF.searchBoxKey)
        }), IF]
      })
    }

    function fi(FF) {
      let {
        browser: cF,
        recentLabel: IF,
        children: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)();
      return (0, kF.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, kF.jsx)(wu, {
          options: [{
            value: "recent",
            label: IF
          }, {
            value: "browse",
            label: sF("smpShop:browseItems")
          }],
          value: cF.browsing ? "browse" : "recent",
          onChange: cF.setView,
          ariaLabel: sF("smpShop:show")
        }), !cF.browsing && KF]
      })
    }

    function Mi(FF) {
      let {
        item: cF,
        names: IF,
        summary: KF,
        onBack: sF,
        children: AF
      } = FF;
      const {
        t: uF
      } = (0, bF.F)();
      return (0, kF.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, kF.jsx)(rF.d, {
          className: "SmpBackButton",
          onClick: sF,
          children: uF("general:back")
        }), (0, kF.jsx)(mu, {
          item: cF,
          size: "big"
        }), (0, kF.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, kF.jsx)("b", {
            children: ki(IF, cF)
          }), KF && (0, kF.jsx)("small", {
            children: KF
          })]
        }), AF]
      })
    }

    function ei(FF) {
      let {
        browser: cF,
        className: IF,
        action: KF,
        above: sF,
        list: AF,
        summary: iF,
        recentLabel: bF,
        listControls: oF,
        onBack: rF
      } = FF;
      return (0, kF.jsxs)("div", {
        className: uF()("SmpScreen", IF),
        children: [(0, kF.jsx)(Ri, {
          browser: cF,
          children: KF
        }), cF.shown && (0, kF.jsx)(Mi, {
          item: cF.shown,
          names: cF.names,
          summary: !cF.loading && iF,
          onBack: () => {
            null === rF || void 0 === rF || rF(), cF.searchFor(null)
          },
          children: oF
        }), sF, cF.shown ? AF : (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(fi, {
            browser: cF,
            recentLabel: bF,
            children: oF
          }), cF.browsing ? (0, kF.jsx)(Vi, {
            items: cF.catalogue,
            query: cF.query,
            onPick: cF.pickItem
          }) : AF]
        })]
      })
    }

    function Di(FF, cF) {
      const IF = FF.map((FF => {
        let {
          meta: cF
        } = FF;
        return cF.pricePerItem
      }));
      return "min" === cF ? Math.min(...IF) : Math.max(...IF)
    }
    var Li = IF(8393);
    const Ci = (0, KF.memo)((function(FF) {
      var cF;
      const {
        t: IF
      } = (0, bF.F)(), KF = null === FF.seller, sF = FF.quantity * FF.pricePerItem;
      return (0, kF.jsxs)("div", {
        className: FF.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, kF.jsx)(mu, {
          item: FF.item,
          amount: FF.quantity,
          size: FF.grid ? "big" : "normal",
          tier: FF.tier
        }), (0, kF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, kF.jsx)("b", {
            children: (0, kF.jsx)(qu.d, {
              text: null !== (cF = FF.title) && void 0 !== cF ? cF : `${FF.quantity}x ${FF.item}`
            })
          }), (0, kF.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, kF.jsx)("span", {
              children: KF ? IF("smpShop:you") : (0, kF.jsx)(qu.d, {
                text: [{
                  entityName: FF.seller
                }]
              })
            }), (0, kF.jsx)("span", {
              children: IF("smpShop:timeLeft", {
                time: bi(FF.expiresAt)
              })
            })]
          })]
        }), (0, kF.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, kF.jsx)(nu, {
            amount: FF.pricePerItem
          }), (0, kF.jsx)("small", {
            children: IF("smpShop:each")
          })]
        }), (0, kF.jsx)(rF.e, {
          className: "SmpBuyButton",
          disabled: KF || !FF.canAfford && !FF.busy,
          loading: FF.busy,
          onClick: () => {
            FF.onBuy(FF.itemKey)
          },
          children: KF ? IF("smpShop:yours") : (0, kF.jsx)(nu, {
            amount: sF
          })
        })]
      })
    }));

    function xi(FF) {
      let {
        view: cF,
        onChange: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return (0, kF.jsx)(LA.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: KF("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, kF.jsx)(iF.b, {
            name: "list"
          }),
          ariaLabel: KF("smpShop:listView")
        }, {
          value: "grid",
          label: (0, kF.jsx)(iF.b, {
            name: "grid-2"
          }),
          ariaLabel: KF("smpShop:gridView")
        }],
        value: cF,
        onChange: IF
      })
    }

    function ai(FF) {
      let {
        entries: cF,
        view: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)(), sF = Bi(), AF = "grid" === IF;
      return (0, kF.jsxs)(kF.Fragment, {
        children: [!AF && (0, kF.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, kF.jsx)("span", {}), (0, kF.jsx)("span", {
            children: KF("smpShop:columnItem")
          }), (0, kF.jsx)("span", {
            children: KF("smpShop:columnPriceEach")
          }), (0, kF.jsx)("span", {
            children: KF("smpShop:columnTotal")
          })]
        }), (0, kF.jsx)(Ji.b, {
          lazyLoadedClassName: AF ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ui,
          observerUpdateDeps: [cF.length],
          children: cF.map((FF => {
            var cF, IF;
            let {
              key: KF,
              item: uF,
              meta: iF
            } = FF;
            const bF = iF.quantity * iF.pricePerItem;
            return (0, kF.jsx)(Ci, {
              itemKey: KF,
              item: iF.item,
              title: uF.customTitle,
              quantity: iF.quantity,
              pricePerItem: iF.pricePerItem,
              seller: iF.seller,
              expiresAt: iF.expiresAt,
              tier: null !== (cF = null === (IF = uF.enchant) || void 0 === IF ? void 0 : IF.tier) && void 0 !== cF ? cF : null,
              busy: sF.isPending(KF) || null !== iF.seller && !1 === uF.canBuy,
              canAfford: sF.canAfford(uF, bF),
              grid: AF,
              onBuy: sF.act
            }, KF)
          }))
        }, IF)]
      })
    }
    const qi = [1, 10, 100],
      Pi = [1, 10, 100, 999];

    function Ti(FF) {
      var cF, IF, sF, AF, oF, GF, QF, YF, zF, BF;
      const {
        t: JF
      } = (0, bF.F)(), SF = Bi(), {
        creator: VF,
        mode: tF
      } = FF, [RF, pF] = (0, KF.useState)(null !== (cF = null === VF || void 0 === VF ? void 0 : VF.meta.item) && void 0 !== cF ? cF : null), [fF, MF] = (0, KF.useState)(1), [DF, LF] = (0, KF.useState)(0), [CF, xF] = (0, KF.useState)(""), [aF, qF] = (0, KF.useState)(0), PF = (0, KF.useRef)(RF), TF = (0, KF.useRef)(!1), [dF, XF] = (0, KF.useState)(!1), yF = null !== (IF = null === VF || void 0 === VF ? void 0 : VF.meta.item) && void 0 !== IF ? IF : null, lF = null !== (sF = null === VF || void 0 === VF ? void 0 : VF.meta.owned) && void 0 !== sF ? sF : 0;
      (0, KF.useEffect)((() => {
        FF.searching || null === yF || yF === PF.current || (PF.current = yF, TF.current = !1, pF(yF), LF(0), MF("list" === tF ? Math.max(1, lF) : 1))
      }), [yF, FF.searching]);
      const HF = !!VF && !!RF && VF.meta.item === RF,
        OF = HF ? VF.meta.owned : null !== (AF = null === (oF = FF.inventory) || void 0 === oF || null === (GF = oF.find((FF => FF.item === RF))) || void 0 === GF ? void 0 : GF.quantity) && void 0 !== AF ? AF : 0,
        UF = "list" === tF ? Math.max(1, OF) : 45954,
        hF = null !== (QF = FF.prices[0]) && void 0 !== QF ? QF : null,
        mF = FF.prices.length ? Math.round(FF.prices.reduce(((FF, cF) => FF + cF), 0) / FF.prices.length) : null,
        nF = null === (YF = FF.inventory) || void 0 === YF || null === (zF = YF.find((FF => FF.item === RF))) || void 0 === zF ? void 0 : zF.sellPrice;
      (0, KF.useEffect)((() => {
        var FF;
        HF && (MF((FF => "list" === tF ? Math.min(Math.max(1, FF), Math.max(1, OF)) : FF)), TF.current || LF(null !== (FF = null !== hF && void 0 !== hF ? hF : mF) && void 0 !== FF ? FF : Math.max(1, null !== nF && void 0 !== nF ? nF : 1)))
      }), [HF, OF, RF, hF, mF]);
      const ZF = FF => {
          TF.current = !0, LF(FF)
        },
        jF = cF => {
          var IF, KF, sF;
          PF.current = cF, TF.current = !1, XF(!1), xF(""), qF((FF => FF + 1)), pF(cF), LF(0), MF("list" === tF && null !== (IF = null === (KF = FF.inventory) || void 0 === KF || null === (sF = KF.find((FF => FF.item === cF))) || void 0 === sF ? void 0 : sF.quantity) && void 0 !== IF ? IF : 1), (null === VF || void 0 === VF ? void 0 : VF.meta.item) !== cF && FF.onPickItem(cF)
        },
        NF = fF * DF,
        wF = "list" === tF && null !== VF && void 0 !== VF && VF.meta.fee ? function(FF, cF) {
          const IF = Math.max(0, cF - FF.taxFreeAllowance);
          return Math.ceil(Math.round(IF * FF.rate * 1e6) / 1e6)
        }(VF.meta.fee, NF) : 0,
        EF = !!VF && SF.isPending(VF.key),
        gF = HF && !FF.searching && fF >= 1 && DF >= 1 && ("order" === tF || OF >= fF) && !EF,
        WF = !!RF && !HF && !FF.searching && fF >= 1 && DF >= 1,
        vF = () => {
          gF ? SF.act(VF.key, `${fF}|${DF}`) : WF && (FF.onPickItem(RF), XF(!0))
        };
      (0, KF.useEffect)((() => {
        dF && HF && !FF.searching && (XF(!1), vF())
      }), [dF, HF, FF.searching]);
      const Fc = !!RF && !HF && (FF.searching || dF),
        cc = RF ? ki(FF.names, RF) : "",
        Ic = (0, KF.useMemo)((() => Gi(FF.catalogue, CF).slice(0, 8)), [FF.catalogue, CF]),
        Kc = ("list" === tF ? qi.filter((FF => FF < OF)) : Pi).map((FF => ({
          value: FF,
          label: String(FF)
        })));
      "list" === tF && OF > 0 && Kc.push({
        value: OF,
        label: JF("smpShop:all", {
          count: OF
        })
      });
      const sc = [];
      return null !== hF && (hF > 1 && sc.push({
        value: hF - 1,
        label: JF("smpShop:undercut", {
          price: Uu(hF - 1)
        })
      }), sc.push({
        value: hF,
        label: JF("smpShop:lowest", {
          price: Uu(hF)
        })
      })), null !== mF && mF !== hF && sc.push({
        value: mF,
        label: JF("smpShop:average", {
          price: Uu(mF)
        })
      }), (0, kF.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, kF.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, kF.jsx)("b", {
            children: JF("list" === tF ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, kF.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": JF("smpShop:close"),
            onClick: FF.onClose,
            children: (0, kF.jsx)(iF.b, {
              name: "xmark"
            })
          })]
        }), "list" === tF && (0, kF.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (BF = FF.inventory) && void 0 !== BF && BF.length ? FF.inventory.map((FF => {
            let {
              item: cF,
              quantity: IF
            } = FF;
            return (0, kF.jsx)("button", {
              type: "button",
              title: cF,
              className: uF()("SmpPickerSlot", {
                SmpPickerSlotOn: cF === RF
              }),
              onClick: () => {
                jF(cF)
              },
              children: (0, kF.jsx)(mu, {
                item: cF,
                amount: IF
              })
            }, cF)
          })) : (0, kF.jsx)("span", {
            className: "SmpMuted",
            children: JF("smpShop:nothingToList")
          })
        }), ("list" === tF || !RF) && (0, kF.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, kF.jsx)(eF.b, {
            className: "SmpSearchInput",
            placeholderText: JF("list" === tF ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: CF,
            onValueChange: xF,
            blurOnEnter: !0,
            onEnter: () => {
              Ic[0] && jF(Ic[0].name)
            }
          }, aF), Ic.length > 0 && (0, kF.jsx)("div", {
            className: "SmpPicker",
            children: Ic.map((FF => {
              let {
                name: cF
              } = FF;
              return (0, kF.jsx)("button", {
                type: "button",
                title: cF,
                className: uF()("SmpPickerSlot", {
                  SmpPickerSlotOn: cF === RF
                }),
                onClick: () => {
                  jF(cF)
                },
                children: (0, kF.jsx)(mu, {
                  item: cF
                })
              }, cF)
            }))
          })]
        }), RF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsxs)("div", {
            className: "SmpPickedName",
            children: [cc, Fc && (0, kF.jsx)(Eu, {})]
          }), (0, kF.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, kF.jsxs)("div", {
              className: "SmpField",
              children: [(0, kF.jsxs)("span", {
                children: [JF("smpShop:quantity"), "list" === tF && HF && (0, kF.jsx)("small", {
                  children: JF("smpShop:youHave", {
                    count: OF
                  })
                })]
              }), (0, kF.jsx)(gu, {
                value: fF,
                onChange: MF,
                max: UF,
                label: JF("smpShop:quantity")
              }), (0, kF.jsx)(wu, {
                options: Kc,
                value: fF,
                onChange: MF,
                ariaLabel: JF("smpShop:quantity")
              })]
            }), (0, kF.jsxs)("div", {
              className: "SmpField",
              children: [(0, kF.jsx)("span", {
                children: JF("smpShop:pricePerItem")
              }), (0, kF.jsx)(gu, {
                value: Math.max(1, DF),
                onChange: ZF,
                max: 9999999,
                step: Wu,
                label: JF("smpShop:pricePerItem")
              }), (0, kF.jsx)(wu, {
                options: sc,
                value: DF,
                onChange: ZF,
                ariaLabel: JF("smpShop:pricePerItem")
              })]
            })]
          }), "list" === tF && (0, kF.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, kF.jsxs)("span", {
              children: [JF("smpShop:youGet"), " ", (0, kF.jsx)(nu, {
                amount: Math.max(0, NF - wF),
                exact: !0
              })]
            }), (0, kF.jsx)("small", {
              children: wF > 0 ? JF("smpShop:listingFee", {
                fee: wF.toLocaleString("en-US")
              }) : JF("smpShop:listingRules")
            })]
          }), (0, kF.jsx)(rF.p, {
            className: "SmpSubmit",
            disabled: !gF && !WF && !EF,
            loading: EF || Fc || HF && FF.searching,
            onClick: vF,
            children: "list" === tF ? JF("smpShop:listButton", {
              count: fF,
              item: cc
            }) : (0, kF.jsxs)(kF.Fragment, {
              children: [JF("smpShop:orderButton", {
                count: fF,
                item: cc
              }), " ", DF >= 1 && (0, kF.jsx)(nu, {
                amount: NF
              })]
            })
          })]
        })]
      })
    }

    function di() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), IF = Bi(), sF = null === (FF = IF.shopInfo[IF.categoryKey]) || void 0 === FF ? void 0 : FF.items, AF = Ai(sF, "search"), uF = Ai(sF, "creator"), iF = si(sF, "enchantedCreator"), oF = si(sF, "listing"), GF = Ai(sF, "empty"), QF = ti(AF, oF.length > 0 || null !== GF), {
        searched: YF,
        shown: zF,
        loading: BF
      } = QF, [JF, SF] = (0, KF.useState)(!1), [VF, tF] = function() {
        const [FF, cF] = (0, Li.c)("smpMarketView", "list");
        return ["grid" === FF ? "grid" : "list", cF]
      }(), RF = "grid" === VF, pF = (0, KF.useMemo)((() => oF.filter((FF => {
        let {
          meta: cF
        } = FF;
        return null !== cF.seller && cF.item === YF
      })).map((FF => {
        let {
          meta: cF
        } = FF;
        return cF.pricePerItem
      })).sort(((FF, cF) => FF - cF))), [oF, YF]), fF = (0, KF.useMemo)((() => {
        const FF = new Set(QF.catalogue.map((FF => {
          let {
            name: cF
          } = FF;
          return cF
        })));
        return function(FF) {
          for (const cF in FF)
            if ("sell" === FF[cF].smp) return si(FF[cF].items, "sell").filter((FF => {
              let {
                item: cF
              } = FF;
              return !cF.enchant
            })).map((FF => {
              let {
                meta: cF
              } = FF;
              return {
                item: cF.item,
                quantity: cF.quantity,
                sellPrice: cF.pricePerItem
              }
            }));
          return []
        }(IF.shopInfo).filter((cF => {
          let {
            item: IF
          } = cF;
          return FF.has(IF)
        }))
      }), [IF.shopInfo, QF.catalogue]);
      return (0, kF.jsx)(ei, {
        browser: QF,
        className: "SmpMarketTab",
        recentLabel: cF("smpShop:recentlyListed"),
        action: (0, kF.jsx)(rF.p, {
          className: "SmpSellButton",
          onClick: () => {
            SF((FF => !FF))
          },
          children: cF("smpShop:sell")
        }),
        above: JF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(Ti, {
            mode: "list",
            creator: uF,
            inventory: fF,
            catalogue: QF.catalogue,
            names: QF.names,
            searching: BF,
            prices: pF,
            onPickItem: QF.searchFor,
            onClose: () => {
              SF(!1)
            }
          }), iF.length > 0 && (0, kF.jsx)(Xi, {
            entries: iF
          })]
        }),
        listControls: (0, kF.jsx)(xi, {
          view: VF,
          onChange: tF
        }),
        summary: zF && (oF.length > 0 ? cF(1 === oF.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: oF.length,
          price: Uu(Di(oF, "min"))
        }) : cF("smpShop:noOneSelling", {
          item: ki(QF.names, zF)
        })),
        list: BF ? (0, kF.jsx)(Zu, {
          grid: RF
        }) : oF.length > 0 ? (0, kF.jsx)(ai, {
          entries: oF,
          view: VF
        }) : GF ? (0, kF.jsx)(Nu, {
          entry: GF
        }) : (0, kF.jsx)(Zu, {
          count: 3,
          grid: RF
        })
      })
    }

    function Xi(FF) {
      let {
        entries: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), sF = Bi(), [AF, uF] = (0, KF.useState)({});
      return (0, kF.jsx)("div", {
        className: "SmpList",
        children: cF.map((FF => {
          var cF, KF, iF;
          let {
            key: bF,
            item: oF,
            meta: GF
          } = FF;
          const QF = null !== (cF = AF[bF]) && void 0 !== cF ? cF : 1;
          return (0, kF.jsxs)("div", {
            className: "SmpRow",
            children: [(0, kF.jsx)(mu, {
              item: GF.item,
              amount: GF.quantity,
              tier: null !== (KF = null === (iF = oF.enchant) || void 0 === iF ? void 0 : iF.tier) && void 0 !== KF ? KF : null
            }), (0, kF.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, kF.jsx)("b", {
                children: (0, kF.jsx)(qu.d, {
                  text: oF.customTitle
                })
              }), (0, kF.jsx)("small", {
                children: IF("smpShop:enchantedListing")
              })]
            }), (0, kF.jsx)(gu, {
              value: QF,
              onChange: FF => {
                uF({
                  ...AF,
                  [bF]: FF
                })
              },
              max: 9999999,
              step: Wu,
              label: IF("smpShop:pricePerItem")
            }), (0, kF.jsxs)(rF.p, {
              loading: sF.isPending(bF),
              onClick: () => {
                sF.act(bF, String(QF))
              },
              children: [IF("smpShop:list"), " ", (0, kF.jsx)(nu, {
                amount: QF
              })]
            })]
          }, bF)
        }))
      })
    }
    const yi = (0, KF.memo)((function(FF) {
      let {
        itemKey: cF,
        item: IF,
        quantity: KF,
        pricePerItem: sF,
        tier: AF,
        selected: iF,
        onSelect: bF
      } = FF;
      return (0, kF.jsxs)("button", {
        type: "button",
        className: uF()("SmpInventorySlot", {
          SmpInventorySlotOn: iF
        }),
        title: IF,
        onClick: () => {
          bF(cF)
        },
        children: [(0, kF.jsx)(mu, {
          item: IF,
          amount: KF,
          tier: AF
        }), (0, kF.jsx)(nu, {
          amount: sF
        })]
      })
    }));

    function li() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), IF = Bi(), sF = null === (FF = IF.shopInfo[IF.categoryKey]) || void 0 === FF ? void 0 : FF.items, AF = si(sF, "sell"), iF = Ai(sF, "empty"), [oF, rF] = (0, KF.useState)(null), [GF, QF] = (0, KF.useState)({}), YF = AF.find((FF => {
        let {
          key: cF
        } = FF;
        return cF === oF
      }));
      return 0 === AF.length ? (0, kF.jsx)("div", {
        className: "SmpScreen",
        children: (0, kF.jsx)(ju, {
          title: iF ? (0, kF.jsx)(qu.d, {
            text: iF.item.customTitle
          }) : cF("smpShop:nothingToSell"),
          children: iF && (0, kF.jsx)(qu.d, {
            text: iF.item.description
          })
        })
      }) : (0, kF.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, kF.jsx)("div", {
          className: "SmpInventoryGrid",
          children: AF.map((FF => {
            var cF, IF;
            let {
              key: KF,
              item: sF,
              meta: AF
            } = FF;
            return (0, kF.jsx)(yi, {
              itemKey: KF,
              item: AF.item,
              quantity: AF.quantity,
              pricePerItem: AF.pricePerItem,
              tier: null !== (cF = null === (IF = sF.enchant) || void 0 === IF ? void 0 : IF.tier) && void 0 !== cF ? cF : null,
              selected: KF === oF,
              onSelect: rF
            }, KF)
          }))
        }), (0, kF.jsx)("div", {
          className: uF()("SmpSellBar", {
            SmpSellBarIdle: !YF
          }),
          children: YF ? (0, kF.jsx)(Hi, {
            entry: YF,
            choice: Qi(YF.item, GF[YF.key]),
            onChoose: FF => {
              QF({
                ...GF,
                [YF.key]: FF
              })
            }
          }) : (0, kF.jsx)("span", {
            className: "SmpMuted",
            children: cF("smpShop:tapToSell")
          })
        })]
      })
    }

    function Hi(FF) {
      var cF, IF, KF, sF;
      let {
        entry: AF,
        choice: uF,
        onChoose: iF
      } = FF;
      const {
        t: oF
      } = (0, bF.F)(), GF = Bi(), {
        key: QF,
        item: YF,
        meta: zF
      } = AF, BF = oi("dropdown" === (null === (cF = YF.userInput) || void 0 === cF ? void 0 : cF.type) ? YF.userInput.dropdownOptions : []), JF = null === uF ? 0 : -(0, Mu.c)(YF, uF);
      return (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(mu, {
          item: zF.item,
          amount: zF.quantity,
          tier: null !== (IF = null === (KF = YF.enchant) || void 0 === KF ? void 0 : KF.tier) && void 0 !== IF ? IF : null
        }), (0, kF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, kF.jsx)("b", {
            children: (0, kF.jsx)(qu.d, {
              text: null !== (sF = YF.customTitle) && void 0 !== sF ? sF : zF.item
            })
          }), (0, kF.jsx)("small", {
            children: oF("smpShop:sellEach", {
              count: zF.quantity
            })
          })]
        }), (0, kF.jsx)(wu, {
          options: BF.map((FF => {
            let {
              label: cF,
              quantity: IF,
              isAll: KF
            } = FF;
            return {
              value: cF,
              label: KF ? oF("smpShop:all", {
                count: IF
              }) : String(IF)
            }
          })),
          value: uF,
          onChange: iF,
          ariaLabel: oF("smpShop:quantity")
        }), (0, kF.jsxs)(rF.p, {
          loading: GF.isPending(QF),
          disabled: null === uF,
          onClick: () => {
            GF.act(QF, uF)
          },
          children: [oF("smpShop:sellButton"), " ", (0, kF.jsx)(nu, {
            amount: JF
          })]
        })]
      })
    }
    var Oi = IF(3473),
      Ui = IF(2460),
      mi = IF(2381),
      ni = IF(3365);

    function Zi(FF) {
      let {
        count: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), KF = (0, SF.e)().userContext.getPlayerRanks().includes(jF.f.rank), sF = (0, mi.e)(), AF = KF ? Oi.k : Oi.h;
      return (0, kF.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [IF(cF > AF ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: cF,
          limit: AF
        }), !KF && sF && (0, kF.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, ni.q)("smpListings", "hyperLimit")
          },
          children: [(0, kF.jsx)(Ui.e, {}), " ", IF("smpShop:hyperRankUpTo", {
            count: Oi.k
          })]
        })]
      })
    }

    function ji() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), IF = Bi(), KF = null === (FF = IF.shopInfo[IF.categoryKey]) || void 0 === FF ? void 0 : FF.items, sF = si(KF, "collect"), AF = si(KF, "myListing"), uF = (FF, cF) => IF.isPending(FF) || !1 === cF.canBuy;
      return (0, kF.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, kF.jsx)("h3", {
          className: "SmpSectionTitle",
          children: cF("smpShop:readyToCollect")
        }), sF.length > 0 ? (0, kF.jsx)("div", {
          className: "SmpList",
          children: sF.map((FF => {
            var KF, sF;
            let {
              key: AF,
              item: iF,
              meta: bF
            } = FF;
            return (0, kF.jsxs)("div", {
              className: "SmpRow",
              children: [(0, kF.jsx)(mu, {
                item: "sold" === bF.type ? "Gold Coin" : bF.item,
                amount: "sold" === bF.type ? 0 : bF.quantity,
                tier: null !== (KF = null === (sF = iF.enchant) || void 0 === sF ? void 0 : sF.tier) && void 0 !== KF ? KF : null
              }), (0, kF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, kF.jsx)("b", {
                  children: (0, kF.jsx)(qu.d, {
                    text: iF.customTitle
                  })
                }), (0, kF.jsx)("small", {
                  children: (0, kF.jsx)(qu.d, {
                    text: iF.description
                  })
                })]
              }), (0, kF.jsx)(rF.m, {
                loading: uF(AF, iF),
                onClick: () => {
                  IF.act(AF)
                },
                children: cF("smpShop:collect")
              })]
            }, AF)
          }))
        }) : (0, kF.jsx)(ju, {
          title: cF("smpShop:nothingToCollect"),
          children: cF("smpShop:nothingToCollectHint")
        }), (0, kF.jsx)(Zi, {
          count: AF.length
        }), AF.length > 0 ? (0, kF.jsx)("div", {
          className: "SmpList",
          children: AF.map((FF => {
            var KF, sF;
            let {
              key: AF,
              item: iF,
              meta: bF
            } = FF;
            return (0, kF.jsxs)("div", {
              className: "SmpRow",
              children: [(0, kF.jsx)(mu, {
                item: bF.item,
                amount: bF.quantity,
                tier: null !== (KF = null === (sF = iF.enchant) || void 0 === sF ? void 0 : sF.tier) && void 0 !== KF ? KF : null
              }), (0, kF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, kF.jsx)("b", {
                  children: (0, kF.jsx)(qu.d, {
                    text: iF.customTitle
                  })
                }), (0, kF.jsx)("small", {
                  children: cF("smpShop:timeLeft", {
                    time: bi(bF.expiresAt)
                  })
                })]
              }), (0, kF.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, kF.jsx)(nu, {
                  amount: bF.pricePerItem
                }), (0, kF.jsx)("small", {
                  children: cF("smpShop:each")
                })]
              }), (0, kF.jsx)(rF.J, {
                loading: uF(AF, iF),
                onClick: () => {
                  IF.act(AF)
                },
                children: cF("smpShop:cancel")
              })]
            }, AF)
          }))
        }) : (0, kF.jsx)(ju, {
          title: cF("smpShop:noActiveListings"),
          children: cF("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Ni(FF) {
      let {
        done: cF,
        of: IF
      } = FF;
      return (0, kF.jsx)("span", {
        className: "SmpProgress",
        children: (0, kF.jsx)("i", {
          style: {
            width: `${Math.min(100,cF/Math.max(1,IF)*100)}%`
          }
        })
      })
    }

    function wi(FF) {
      var cF, IF, KF;
      let {
        entry: sF,
        choice: AF,
        onChoose: uF
      } = FF;
      const {
        t: iF
      } = (0, bF.F)(), oF = Bi(), {
        key: GF,
        item: QF,
        meta: YF
      } = sF, zF = "dropdown" === (null === (cF = QF.userInput) || void 0 === cF ? void 0 : cF.type) ? QF.userInput.dropdownOptions : [], BF = !0 === YF.processing, JF = null !== YF.creator && (YF.owned > 0 || BF), SF = JF && YF.owned > 0 ? oi(zF) : [], VF = null === AF ? 0 : null !== (IF = null === (KF = SF.find((FF => FF.label === AF))) || void 0 === KF ? void 0 : KF.quantity) && void 0 !== IF ? IF : 0;
      return (0, kF.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, kF.jsx)(mu, {
          item: YF.item
        }), (0, kF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, kF.jsx)("b", {
            children: (0, kF.jsx)(qu.d, {
              text: QF.customTitle
            })
          }), (0, kF.jsxs)("small", {
            children: [(0, kF.jsx)(nu, {
              amount: YF.pricePerItem
            }), " ", iF("smpShop:each"), " \xb7", " ", null === YF.creator ? iF("smpShop:you") : (0, kF.jsx)(qu.d, {
              text: [{
                entityName: YF.creator
              }]
            })]
          }), (0, kF.jsx)(Ni, {
            done: YF.delivered,
            of: YF.wanted
          })]
        }), JF ? (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(wu, {
            options: SF.map((FF => {
              let {
                label: cF,
                quantity: IF,
                isAll: KF
              } = FF;
              return {
                value: cF,
                label: KF ? iF("smpShop:max", {
                  count: IF
                }) : String(IF)
              }
            })),
            value: AF,
            onChange: uF,
            ariaLabel: iF("smpShop:quantity")
          }), (0, kF.jsxs)(rF.p, {
            loading: oF.isPending(GF) || BF,
            disabled: null === AF,
            onClick: () => {
              oF.act(GF, AF)
            },
            children: [iF("smpShop:deliver"), " ", (0, kF.jsx)(nu, {
              amount: VF * YF.pricePerItem
            })]
          })]
        }) : (0, kF.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === YF.creator ? iF("smpShop:yourOrder") : iF("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Ei() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), IF = Bi(), sF = null === (FF = IF.shopInfo[IF.categoryKey]) || void 0 === FF ? void 0 : FF.items, AF = Ai(sF, "search"), uF = Ai(sF, "creator"), iF = si(sF, "order"), oF = Ai(sF, "empty"), GF = ti(AF, iF.length > 0 || null !== oF), [QF, YF] = (0, KF.useState)(!1), [zF, BF] = (0, KF.useState)({});
      return (0, kF.jsx)(ei, {
        browser: GF,
        recentLabel: cF("smpShop:recentOrders"),
        action: (0, kF.jsx)(rF.p, {
          onClick: () => {
            YF((FF => !FF))
          },
          children: cF("smpShop:createOrder")
        }),
        above: QF && (0, kF.jsx)(Ti, {
          mode: "order",
          creator: uF,
          catalogue: GF.catalogue,
          names: GF.names,
          searching: GF.loading,
          prices: [],
          onPickItem: GF.searchFor,
          onClose: () => {
            YF(!1)
          }
        }),
        onBack: () => {
          YF(!1)
        },
        summary: iF.length > 0 && cF(1 === iF.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: iF.length,
          price: Uu(Di(iF, "max"))
        }),
        list: GF.loading ? (0, kF.jsx)(Zu, {}) : iF.length > 0 ? (0, kF.jsx)(Ji.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ui,
          observerUpdateDeps: [iF.length],
          children: iF.map((FF => (0, kF.jsx)(wi, {
            entry: FF,
            choice: Qi(FF.item, zF[FF.key]),
            onChoose: cF => {
              BF({
                ...zF,
                [FF.key]: cF
              })
            }
          }, FF.key)))
        }) : oF ? (0, kF.jsx)(Nu, {
          entry: oF
        }) : (0, kF.jsx)(Zu, {
          count: 3
        })
      })
    }

    function gi() {
      var FF;
      const {
        t: cF
      } = (0, bF.F)(), IF = Bi(), KF = si(null === (FF = IF.shopInfo[IF.categoryKey]) || void 0 === FF ? void 0 : FF.items, "myOrder");
      return 0 === KF.length ? (0, kF.jsx)("div", {
        className: "SmpScreen",
        children: (0, kF.jsx)(ju, {
          title: cF("smpShop:noOrders"),
          children: cF("smpShop:noOrdersHint")
        })
      }) : (0, kF.jsx)("div", {
        className: "SmpScreen",
        children: (0, kF.jsx)("div", {
          className: "SmpList",
          children: KF.map((FF => {
            let {
              key: KF,
              item: sF,
              meta: AF
            } = FF;
            const uF = IF.isPending(KF) || !1 === sF.canBuy;
            return (0, kF.jsxs)("div", {
              className: "SmpRow",
              children: [(0, kF.jsx)(mu, {
                item: AF.item,
                amount: AF.collectable
              }), (0, kF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, kF.jsx)("b", {
                  children: (0, kF.jsx)(qu.d, {
                    text: sF.customTitle
                  })
                }), (0, kF.jsxs)("small", {
                  children: [(0, kF.jsx)(nu, {
                    amount: AF.pricePerItem
                  }), " ", cF("smpShop:each"), AF.collectable > 0 && ` \xb7 ${cF("smpShop:readyCount",{count:AF.collectable})}`]
                }), (0, kF.jsx)(Ni, {
                  done: AF.delivered,
                  of: AF.wanted
                })]
              }), AF.collectable > 0 ? (0, kF.jsx)(rF.m, {
                loading: uF,
                onClick: () => {
                  IF.act(KF)
                },
                children: cF("smpShop:collectCount", {
                  count: AF.collectable
                })
              }) : (0, kF.jsx)(rF.J, {
                loading: uF,
                onClick: () => {
                  IF.act(KF)
                },
                children: cF("smpShop:cancel")
              })]
            }, KF)
          }))
        })
      })
    }
    const Wi = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      vi = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Fb(FF, cF) {
      let IF = !1;
      const KF = {};
      for (const sF in FF) cF(sF, FF[sF]) ? KF[sF] = FF[sF] : IF = !0;
      return IF ? KF : FF
    }

    function cb(FF) {
      var cF, IF, sF, AF;
      const {
        show: oF,
        shopInfo: rF,
        selectedCategoryKey: GF
      } = FF, {
        t: QF
      } = (0, bF.F)(), YF = null !== GF && void 0 !== GF ? GF : "", zF = Ki(rF, YF), BF = null === (cF = rF[YF]) || void 0 === cF ? void 0 : cF.items, JF = null !== zF, [SF, VF] = (0, KF.useState)({}), [tF, RF] = (0, KF.useState)([]), [pF, fF] = (0, KF.useState)(!1), [MF, eF] = (0, KF.useState)(null), [, DF] = (0, KF.useState)(0), LF = (0, KF.useRef)(0), CF = (0, KF.useRef)({}), xF = (0, KF.useRef)({
        items: BF,
        pending: SF,
        shopInfo: rF,
        active: JF,
        show: oF,
        canAfford: FF.canAfford,
        buy: FF.buy
      });
      xF.current = {
        items: BF,
        pending: SF,
        shopInfo: rF,
        active: JF,
        show: oF,
        canAfford: FF.canAfford,
        buy: FF.buy
      };
      const aF = (0, KF.useCallback)((FF => {
        LF.current++;
        const cF = LF.current;
        RF((IF => [{
          id: cF,
          text: FF
        }, ...IF].slice(0, 8))), eF(cF)
      }), []);
      (0, KF.useEffect)((() => {
        if (null === MF) return;
        const FF = setTimeout((() => {
          eF(null)
        }), Hu.d);
        return () => {
          clearTimeout(FF)
        }
      }), [MF]), (0, KF.useEffect)((() => {
        const cF = FF.message;
        if (!cF) return;
        const {
          shopInfo: IF,
          active: KF,
          items: sF
        } = xF.current, AF = null !== cF.categoryKey ? null !== Ki(IF, cF.categoryKey) : KF;
        (AF || KF) && aF(cF.text), AF && VF((FF => Fb(FF, (FF => {
          var cF, IF;
          return !Wi.has(null === sF || void 0 === sF || null === (cF = sF[FF]) || void 0 === cF || null === (IF = cF.smp) || void 0 === IF ? void 0 : IF.kind)
        }))))
      }), [FF.message, aF]), (0, KF.useEffect)((() => {
        VF((FF => Fb(FF, ((FF, cF) => Yi(null === BF || void 0 === BF ? void 0 : BF[FF]) === cF.snapshot))))
      }), [rF, BF]);
      const qF = Object.keys(SF).length > 0;
      (0, KF.useEffect)((() => {
        if (!qF) return;
        const FF = setInterval((() => {
          const {
            pending: FF,
            items: cF,
            show: IF
          } = xF.current;
          if (!IF) return;
          DF((FF => FF + 1));
          const KF = Date.now(),
            sF = Object.keys(FF).filter((IF => KF - FF[IF].at >= 12e3 && Yi(null === cF || void 0 === cF ? void 0 : cF[IF]) === FF[IF].snapshot));
          if (0 === sF.length) return;
          const AF = sF.some((IF => {
            var KF, sF;
            return "search" !== (null === cF || void 0 === cF || null === (KF = cF[IF]) || void 0 === KF || null === (sF = KF.smp) || void 0 === sF ? void 0 : sF.kind) || FF[IF].resend
          }));
          for (const uF of sF) CF.current[uF] = KF;
          VF((FF => Fb(FF, (FF => !sF.includes(FF))))), AF && aF(QF("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(FF)
        }
      }), [qF]), (0, KF.useEffect)((() => {
        VF({})
      }), [YF]), (0, KF.useEffect)((() => {
        oF || fF(!1)
      }), [oF]);
      const PF = (0, KF.useCallback)((function(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: KF,
            pending: sF,
            canAfford: AF,
            buy: uF
          } = xF.current, iF = null === KF || void 0 === KF ? void 0 : KF[FF];
          if (!iF || FF in sF || !1 === iF.canBuy) return !1;
          if (!AF(iF, (0, Mu.c)(iF, cF))) return !1;
          uF(FF, iF, cF);
          const bF = {
            snapshot: Yi(iF),
            at: Date.now(),
            resend: IF
          };
          return xF.current.pending = {
            ...xF.current.pending,
            [FF]: bF
          }, VF((cF => ({
            ...cF,
            [FF]: bF
          }))), !0
        }), []),
        TF = (0, KF.useMemo)((() => ({
          shopInfo: rF,
          categoryKey: YF,
          canAfford: FF.canAfford,
          isPending: FF => FF in SF,
          gaveUpAt: FF => {
            var cF;
            return null !== (cF = CF.current[FF]) && void 0 !== cF ? cF : 0
          },
          act: PF,
          notify: aF
        })), [rF, YF, FF.canAfford, SF, PF, aF]),
        dF = Math.min(...Object.values(SF).map((FF => FF.at))),
        XF = qF && Date.now() - dF > 1500,
        yF = tF.length > 1,
        lF = null !== (IF = null === (sF = rF[YF]) || void 0 === sF ? void 0 : sF.customTitle) && void 0 !== IF ? IF : YF,
        HF = null === (AF = rF[YF]) || void 0 === AF ? void 0 : AF.description;
      let OF = null;
      return "market" === zF ? OF = (0, kF.jsx)(di, {}) : "sell" === zF ? OF = (0, kF.jsx)(li, {}) : "collect" === zF ? OF = (0, kF.jsx)(ji, {}) : "orders" === zF ? OF = (0, kF.jsx)(Ei, {}) : "myOrders" === zF && (OF = (0, kF.jsx)(gi, {})), (0, kF.jsx)(zi.Provider, {
        value: TF,
        children: (0, kF.jsx)("div", {
          className: "SmpShopHost",
          hidden: !JF,
          children: (0, kF.jsxs)("div", {
            className: "SmpShop",
            children: [(0, kF.jsx)("header", {
              className: "SmpHeader",
              children: (0, kF.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, kF.jsxs)("h2", {
                  children: [zF && (0, kF.jsx)(iF.b, {
                    name: vi[zF]
                  }), QF(lF)]
                }), HF && (0, kF.jsx)("p", {
                  children: (0, kF.jsx)(qu.d, {
                    text: HF
                  })
                })]
              })
            }), (0, kF.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: oF && OF
            }), (0, kF.jsxs)("button", {
              type: "button",
              className: uF()("SmpStatus", {
                SmpStatusWaiting: qF,
                SmpStatusFresh: !qF && null !== MF,
                SmpStatusHasHistory: yF
              }),
              "aria-live": "polite",
              "aria-expanded": yF ? pF : void 0,
              onClick: () => {
                yF && fF((FF => !FF))
              },
              children: [qF ? (0, kF.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, kF.jsx)(Eu, {}), QF(XF ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : tF[0] ? (0, kF.jsx)("span", {
                className: "SmpStatusText",
                children: (0, kF.jsx)(qu.d, {
                  text: tF[0].text
                })
              }, tF[0].id) : (0, kF.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: QF("smpShop:ready")
              }), yF && (0, kF.jsx)("small", {
                children: QF("smpShop:recentMessages", {
                  count: tF.length
                })
              })]
            }), pF && yF && (0, kF.jsx)("div", {
              className: "SmpStatusHistory",
              children: tF.map((FF => (0, kF.jsx)("div", {
                children: (0, kF.jsx)(qu.d, {
                  text: FF.text
                })
              }, FF.id)))
            })]
          })
        })
      })
    }
    var Ib = IF(2331),
      Kb = IF(36481);
    const sb = "\x1floadout";

    function Ab(FF) {
      const cF = [];
      for (const IF in FF) {
        const KF = FF[IF].loadout;
        KF && cF.push({
          categoryKey: IF,
          config: KF
        })
      }
      return cF.sort(((FF, cF) => ub(FF.config) - ub(cF.config)))
    }

    function ub(FF) {
      return "gun" === FF.slot ? 0 : FF.tier
    }

    function ib(FF) {
      const cF = [];
      for (const IF of (0, Hu.p)(FF)) FF[IF].loadout ? cF.includes(sb) || cF.push(sb) : cF.push(IF);
      return cF
    }

    function bb(FF, cF) {
      const IF = [];
      for (const KF in FF) {
        const sF = FF[KF].loadout;
        (null === sF || void 0 === sF ? void 0 : sF.kind) === cF && IF.push({
          key: KF,
          item: FF[KF],
          meta: sF
        })
      }
      return IF.sort(((FF, cF) => {
        const IF = rb(FF.meta) - rb(cF.meta);
        return 0 !== IF ? IF : FF.meta.free !== cF.meta.free ? FF.meta.free ? -1 : 1 : FF.key.localeCompare(cF.key)
      }))
    }
    const ob = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function rb(FF) {
      return "gun" === FF.kind ? ob.indexOf(FF.gunClass) : 0
    }
    const Gb = ["damage", "fireRate", "accuracy"];

    function kb(FF, cF) {
      var IF, KF, sF;
      const AF = Kb.b[FF];
      if (!AF) return null;
      const uF = {
        ...AF,
        ...cF
      };
      return {
        damage: uF.damage * (null !== (IF = uF.shotPelletCount) && void 0 !== IF ? IF : 1),
        fireRate: Qb(uF.fireRate, null !== (KF = uF.burstCount) && void 0 !== KF ? KF : 1, null !== (sF = uF.burstDelay) && void 0 !== sF ? sF : 0),
        accuracy: -(uF.altInaccuracyStanding + uF.altInaccuracyFromShot),
        clipSize: uF.clipSize
      }
    }

    function Qb(FF, cF, IF) {
      return 6e4 * cF / (6e4 / FF + (cF - 1) * IF)
    }

    function Yb(FF, cF, IF, KF) {
      if ("accuracy" !== FF) return IF <= 0 ? 1 : cF / IF;
      const sF = Math.sqrt(-KF) - Math.sqrt(-IF);
      return sF <= 0 ? 1 : 1 - (Math.sqrt(-cF) - Math.sqrt(-IF)) / sF * .94
    }

    function zb(FF) {
      let {
        iconName: cF
      } = FF;
      return pF.gameBridge.lookup("isItemName", cF) ? (0, kF.jsx)(Lu.c, {
        itemName: cF,
        amount: 1
      }) : (0, kF.jsx)(iF.b, {
        name: cF,
        className: "2x"
      })
    }

    function Bb(FF) {
      let {
        currency: cF,
        className: IF,
        iconRef: KF
      } = FF;
      return (0, kF.jsx)("span", {
        ref: KF,
        className: IF,
        style: {
          color: cF.iconColour
        },
        children: (0, kF.jsx)(zb, {
          iconName: cF.icon
        })
      })
    }
    const Jb = {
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

    function Sb(FF) {
      let {
        entry: cF,
        stats: IF,
        bars: KF,
        compared: sF,
        buy: AF,
        canAfford: oF,
        currency: rF
      } = FF;
      const {
        t: GF
      } = (0, bF.F)(), {
        meta: QF
      } = cF;
      return (0, kF.jsxs)("div", {
        className: uF()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: QF.equipped,
          LoadoutCardLocked: !QF.unlocked
        }),
        children: [!QF.unlocked && (0, kF.jsx)(iF.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, kF.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, kF.jsx)(Lu.c, {
            itemName: QF.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, kF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, kF.jsx)("b", {
            children: cF.key
          }), (0, kF.jsxs)("small", {
            children: [GF(Jb[QF.gunClass]), IF && (0, kF.jsxs)(kF.Fragment, {
              children: [" \xb7 ", GF("loadoutShop:rounds", {
                count: IF.clipSize
              })]
            })]
          })]
        }), IF && KF && (0, kF.jsx)("div", {
          className: "LoadoutStats",
          children: Gb.map((FF => {
            const cF = sF ? function(FF, cF) {
              const IF = Math.max(Math.abs(FF), Math.abs(cF), 1);
              return Math.abs(FF - cF) / IF < .05 ? null : FF > cF ? "better" : "worse"
            }(IF[FF], sF[FF]) : null;
            return (0, kF.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, kF.jsx)("span", {
                children: GF(`loadoutShop:${FF}`)
              }), (0, kF.jsx)("div", {
                className: "LoadoutBar",
                children: (0, kF.jsx)("i", {
                  className: uF()({
                    LoadoutBarBetter: "better" === cF,
                    LoadoutBarWorse: "worse" === cF
                  }),
                  style: {
                    width: 100 * KF[FF] + "%"
                  }
                })
              })]
            }, FF)
          }))
        }), (0, kF.jsx)(tb, {
          entry: cF,
          buy: AF,
          canAfford: oF,
          currency: rF
        })]
      })
    }

    function Vb(FF) {
      let {
        entry: cF,
        buy: IF,
        canAfford: KF,
        currency: sF
      } = FF;
      const {
        meta: AF
      } = cF;
      return (0, kF.jsxs)("div", {
        className: uF()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: AF.equipped,
          LoadoutCardLocked: !AF.unlocked
        }),
        children: [!AF.unlocked && (0, kF.jsx)(iF.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, kF.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, kF.jsx)(iF.b, {
            name: AF.icon
          })
        }), (0, kF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, kF.jsx)("b", {
            children: cF.key
          }), (0, kF.jsx)("small", {
            children: AF.description
          })]
        }), (0, kF.jsx)(tb, {
          entry: cF,
          buy: IF,
          canAfford: KF,
          currency: sF
        })]
      })
    }

    function tb(FF) {
      let {
        entry: cF,
        buy: IF,
        canAfford: KF,
        currency: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), {
        meta: oF,
        item: GF
      } = cF, QF = () => {
        IF(cF.key, GF)
      };
      return (0, kF.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [oF.equipped && (0, kF.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, kF.jsx)(iF.b, {
            name: "check"
          }), AF("loadoutShop:equipped")]
        }), oF.unlocked && !oF.equipped && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)("span", {
            className: "LoadoutCardState",
            children: oF.free ? AF("loadoutShop:free") : AF("loadoutShop:owned")
          }), (0, kF.jsx)(rF.e, {
            className: "LoadoutCardButton",
            disabled: !KF,
            onClick: QF,
            children: AF("loadoutShop:equip")
          })]
        }), !oF.unlocked && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsxs)("span", {
            className: uF()("LoadoutPrice", {
              LoadoutPriceShort: !KF
            }),
            children: [sF && (0, kF.jsx)(Bb, {
              currency: sF,
              className: "LoadoutPriceIcon"
            }), GF.cost]
          }), (0, kF.jsx)(rF.m, {
            className: "LoadoutCardButton",
            disabled: !KF,
            onClick: QF,
            children: AF("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Rb(FF) {
      let {
        shopInfo: cF,
        selectedCategoryKey: IF,
        selectCategory: sF,
        buy: AF,
        canAfford: uF,
        currencyAmounts: iF
      } = FF;
      const {
        t: oF
      } = (0, bF.F)(), rF = Ab(cF), {
        loadout: GF,
        items: QF
      } = cF[IF], YF = FF => uF(FF, (0, Mu.c)(FF, null)), zF = {
        buy: (FF, cF) => {
          YF(cF) && AF(FF, cF)
        },
        affordable: YF,
        currencyAmounts: iF
      };
      return (0, kF.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, kF.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, kF.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, kF.jsx)("h2", {
              children: oF("loadoutShop:title")
            }), (0, kF.jsx)("p", {
              children: oF("loadoutShop:subtitle")
            })]
          }), (0, kF.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: rF.map((FF => {
              var AF, uF;
              const {
                config: bF
              } = FF;
              return (0, kF.jsxs)(KF.Fragment, {
                children: ["perk" === bF.slot && (0, kF.jsx)(fb, {
                  points: bF.points,
                  reached: (null !== (AF = null === iF || void 0 === iF || null === (uF = iF[bF.pointsCurrency]) || void 0 === uF ? void 0 : uF.amount) && void 0 !== AF ? AF : 0) >= bF.points
                }), (0, kF.jsx)(Mb, {
                  slot: FF,
                  items: cF[FF.categoryKey].items,
                  selected: FF.categoryKey === IF,
                  onClick: () => {
                    sF(FF.categoryKey)
                  }
                })]
              }, FF.categoryKey)
            }))
          }), (0, kF.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === GF || void 0 === GF ? void 0 : GF.slot) && (0, kF.jsx)(Db, {
              items: QF,
              ...zF
            }), "perk" === (null === GF || void 0 === GF ? void 0 : GF.slot) && (0, kF.jsxs)(kF.Fragment, {
              children: [(0, kF.jsx)("p", {
                className: "LoadoutPickerNote",
                children: oF("loadoutShop:tierPicker", {
                  tier: GF.tier,
                  points: GF.points
                })
              }), (0, kF.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: bb(QF, "perk").map((FF => (0, kF.jsx)(Vb, {
                  entry: FF,
                  buy: zF.buy,
                  canAfford: YF(FF.item),
                  currency: pb(iF, FF.item)
                }, FF.key)))
              })]
            })]
          })]
        })
      })
    }

    function pb(FF, cF) {
      return cF.currency ? null === FF || void 0 === FF ? void 0 : FF[cF.currency] : void 0
    }

    function fb(FF) {
      let {
        points: cF,
        reached: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return (0, kF.jsxs)("div", {
        className: uF()("LoadoutStep", {
          LoadoutStepReached: IF
        }),
        title: KF("loadoutShop:pointsTooltip", {
          points: cF
        }),
        children: [(0, kF.jsx)(iF.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, kF.jsxs)("span", {
          children: [IF && (0, kF.jsx)(iF.b, {
            name: "check"
          }), KF("loadoutShop:points", {
            points: cF
          })]
        })]
      })
    }

    function Mb(FF) {
      let {
        slot: cF,
        items: IF,
        selected: KF,
        onClick: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), {
        config: oF
      } = cF, rF = "gun" === oF.slot ? eb(bb(IF, "gun")) : eb(bb(IF, "perk")), GF = "gun" === oF.slot ? AF("loadoutShop:gun") : AF("loadoutShop:tier", {
        tier: oF.tier
      });
      return (0, kF.jsxs)("button", {
        type: "button",
        className: uF()("LoadoutSlot", {
          LoadoutSlotSelected: KF,
          LoadoutSlotEmpty: !rF
        }),
        "data-pad-tab": !0,
        "data-pad-selected": KF ? "true" : void 0,
        "aria-pressed": KF,
        onClick: sF,
        children: [(0, kF.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === rF || void 0 === rF ? void 0 : rF.meta.kind) && (0, kF.jsx)(Lu.c, {
            itemName: rF.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === rF || void 0 === rF ? void 0 : rF.meta.kind) && (0, kF.jsx)(iF.b, {
            name: rF.meta.icon
          }), !rF && (0, kF.jsx)(iF.b, {
            name: "plus"
          })]
        }), (0, kF.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, kF.jsx)("small", {
            children: GF
          }), (0, kF.jsx)("b", {
            children: rF ? rF.key : AF("gun" === oF.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function eb(FF) {
      var cF;
      return null !== (cF = FF.find((FF => FF.meta.equipped))) && void 0 !== cF ? cF : null
    }

    function Db(FF) {
      let {
        items: cF,
        buy: IF,
        affordable: KF,
        currencyAmounts: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), uF = bb(cF, "gun"), iF = eb(uF), oF = {};
      for (const {
          meta: bF
        }
        of uF) {
        const FF = Ib.b.get(`${bF.gun}GunStats`),
          cF = kb(bF.gun, FF);
        cF && (oF[bF.gun] = cF)
      }
      const rF = function(FF) {
          const cF = {},
            IF = {};
          for (const sF of Gb) {
            cF[sF] = -1 / 0, IF[sF] = 1 / 0;
            for (const KF in FF) cF[sF] = Math.max(cF[sF], FF[KF][sF]), IF[sF] = Math.min(IF[sF], FF[KF][sF])
          }
          const KF = {};
          for (const sF in FF) {
            KF[sF] = {};
            for (const AF of Gb) KF[sF][AF] = Math.max(.06, Yb(AF, FF[sF][AF], cF[AF], IF[AF]))
          }
          return KF
        }(oF),
        GF = iF ? oF[iF.meta.gun] : void 0,
        [QF, YF] = AF("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, kF.jsxs)(kF.Fragment, {
        children: [iF && (0, kF.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [QF, (0, kF.jsx)("b", {
            className: "LoadoutGold",
            children: iF.key
          }), YF]
        }), (0, kF.jsx)("div", {
          className: "LoadoutGunGrid",
          children: uF.map((FF => (0, kF.jsx)(Sb, {
            entry: FF,
            stats: oF[FF.meta.gun],
            bars: rF[FF.meta.gun],
            compared: FF.meta.equipped ? void 0 : GF,
            buy: IF,
            canAfford: KF(FF.item),
            currency: pb(sF, FF.item)
          }, FF.key)))
        })]
      })
    }
    var Lb = IF(2029);
    const Cb = (0, KF.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var xb = IF(5189),
      ab = IF(36489);

    function qb(FF, cF, IF) {
      const KF = FF.filter((FF => FF !== cF));
      return KF.splice(IF, 0, cF), KF
    }

    function Pb(FF, cF) {
      return FF.length === cF.length && FF.every(((FF, IF) => FF === cF[IF]))
    }
    var Tb = IF(36494);

    function db(FF) {
      let {
        count: cF,
        max: IF,
        canReset: sF,
        onReset: AF,
        onDone: oF
      } = FF;
      const {
        t: rF
      } = (0, bF.F)(), [GF, QF] = (0, KF.useState)(!1);
      return (0, KF.useEffect)((() => {
        if (!GF) return;
        const FF = window.setTimeout((() => {
          QF(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(FF)
        }
      }), [GF]), (0, kF.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, kF.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: rF("bedwarsShop:editing")
        }), (0, kF.jsxs)("span", {
          className: uF()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: cF >= IF
          }),
          title: rF("bedwarsShop:pinnedCount", {
            pinned: cF,
            max: IF
          }),
          children: [(0, kF.jsx)(iF.b, {
            name: "thumbs-up"
          }), cF, "/", IF]
        }), (0, kF.jsxs)("button", {
          type: "button",
          className: uF()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: GF
          }),
          disabled: !sF,
          "aria-label": rF("bedwarsShop:resetQuickBuy"),
          title: rF("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            GF ? (QF(!1), AF()) : QF(!0)
          },
          children: [(0, kF.jsx)(iF.b, {
            name: "rotate-left"
          }), GF && rF("bedwarsShop:resetConfirm")]
        }), (0, kF.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: oF,
          children: [(0, kF.jsx)(iF.b, {
            name: "check"
          }), rF("bedwarsShop:done")]
        })]
      })
    }
    var Xb = IF(36503);

    function yb(FF) {
      let {
        item: cF,
        state: IF,
        currency: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)();
      if ("done" === IF || "lost" === IF) {
        var AF;
        const FF = null === (AF = cF.bedwars) || void 0 === AF ? void 0 : AF.tiers,
          KF = void 0 !== FF && FF.owned >= FF.total;
        return (0, kF.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, kF.jsx)(iF.b, {
            name: "done" === IF ? "check" : "xmark"
          }), KF && sF("bedwarsShop:max"), !KF && cF.buyButtonText && (0, kF.jsx)(qu.d, {
            text: cF.buyButtonText
          })]
        })
      }
      return (0, kF.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [KF && (0, kF.jsx)(Bb, {
          currency: KF,
          className: "BedwarsTilePriceIcon"
        }), (0, kF.jsx)("b", {
          children: (0, Mu.c)(cF, null)
        }), "short" === IF && (0, kF.jsx)(iF.b, {
          name: "lock"
        })]
      })
    }

    function lb(FF) {
      var cF;
      let {
        item: IF
      } = FF;
      return (0, kF.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, kF.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [IF.image && (0, kF.jsx)(xu, {
            item: IF
          }), (null !== (cF = IF.amount) && void 0 !== cF ? cF : 0) > 1 && (0, kF.jsx)("b", {
            className: "BedwarsTileAmount",
            children: IF.amount
          })]
        })
      })
    }

    function Hb(FF) {
      var cF, IF, sF, AF, oF;
      let {
        itemKey: rF,
        keyCode: GF,
        touch: QF,
        item: YF,
        state: zF,
        currency: BF,
        waiting: JF,
        actions: SF
      } = FF;
      const {
        t: VF
      } = (0, bF.F)(), tF = (0, KF.useRef)(null), RF = (0, KF.useRef)({
        itemKey: rF,
        state: zF,
        actions: SF
      });
      RF.current = {
        itemKey: rF,
        state: zF,
        actions: SF
      };
      const pF = (0, KF.useRef)(null),
        fF = (0, KF.useRef)(0),
        MF = (0, KF.useRef)(0),
        eF = (0, KF.useRef)(null),
        DF = (0, KF.useRef)(!1),
        LF = !0 === (null === (cF = YF.bedwars) || void 0 === cF ? void 0 : cF.stackable),
        CF = null === (IF = YF.bedwars) || void 0 === IF ? void 0 : IF.board,
        xF = () => {
          var FF, cF;
          window.clearTimeout(fF.current), window.clearInterval(MF.current), null === (FF = eF.current) || void 0 === FF || FF.abort(), eF.current = null, pF.current = null, null === (cF = tF.current) || void 0 === cF || cF.classList.remove("BedwarsTileHolding")
        };
      (0, KF.useEffect)((() => xF), []);
      return (0, kF.jsxs)("button", {
        ref: tF,
        type: "button",
        className: uF()("BedwarsTile", `BedwarsTile-${zF}`, {
          BedwarsTileBoard: CF
        }),
        "data-key-code": null !== GF && void 0 !== GF ? GF : void 0,
        "aria-disabled": "done" === zF || "lost" === zF || void 0,
        "data-pad-repeat": null !== (sF = (0, Xu.b)(YF)) && void 0 !== sF ? sF : void 0,
        "data-pad-repeat-wait": JF || void 0,
        onPointerDown: FF => {
          if (FF.button > 0 || (0, du.v)(FF.nativeEvent)) return;
          xF(), DF.current = !1, pF.current = {
            x: FF.clientX,
            y: FF.clientY
          };
          const cF = "mouse" !== FF.pointerType;
          fF.current = window.setTimeout((() => {
            (FF => {
              const cF = tF.current;
              if (!pF.current || !cF) return;
              const IF = LF && "buy" === RF.current.state;
              if ((IF || FF && !CF) && (DF.current = !0, FF && !CF && RF.current.actions.showTip(RF.current.itemKey, cF), IF && RF.current.actions.attempt(RF.current.itemKey, cF, !1))) {
                cF.classList.add("BedwarsTileHolding");
                const FF = new AbortController;
                window.addEventListener("pointerdown", xF, {
                  capture: !0,
                  signal: FF.signal
                }), window.addEventListener("blur", xF, {
                  signal: FF.signal
                }), document.addEventListener("visibilitychange", xF, {
                  signal: FF.signal
                }), eF.current = FF;
                let IF = 0;
                MF.current = window.setInterval((() => {
                  (++IF > 16 || !RF.current.actions.attempt(RF.current.itemKey, cF, !0)) && xF()
                }), 250)
              }
            })(cF)
          }), 380)
        },
        onPointerMove: FF => {
          const cF = pF.current;
          !cF || DF.current || (0, Vu.d)(cF, FF) || window.clearTimeout(fF.current)
        },
        onPointerUp: xF,
        onPointerCancel: xF,
        onPointerLeave: FF => {
          xF(), "mouse" === FF.pointerType && SF.showTip(null, null)
        },
        onPointerEnter: FF => {
          "mouse" === FF.pointerType && !CF && tF.current && SF.showTip(rF, tF.current)
        },
        onContextMenu: FF => {
          FF.preventDefault()
        },
        onClick: FF => {
          const cF = DF.current && FF.detail > 0;
          FF.detail > 0 && (DF.current = !1), cF || tF.current && SF.attempt(rF, tF.current, !1)
        },
        children: [(GF || QF && !CF || YF.badge) && (0, kF.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [GF && (0, kF.jsx)(bs.d, {
            keyCode: GF,
            padHidesKey: !0
          }), QF && !CF && (0, kF.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: FF => {
              FF.stopPropagation()
            },
            onClick: FF => {
              FF.stopPropagation(), SF.showTip(rF, tF.current)
            },
            children: (0, kF.jsx)(iF.b, {
              name: "circle-info"
            })
          }), YF.badge && (0, kF.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, kF.jsx)(qu.d, {
              text: YF.badge.text
            })
          })]
        }), (null === (AF = YF.bedwars) || void 0 === AF ? void 0 : AF.tiers) && (0, kF.jsx)(Xb.e, {
          owned: YF.bedwars.tiers.owned,
          total: YF.bedwars.tiers.total
        }), (0, kF.jsx)(lb, {
          item: YF
        }), (0, kF.jsxs)("span", {
          className: "BedwarsTileName",
          children: [CF && VF(`bedwarsShop:${CF}`), !CF && (0, kF.jsx)(qu.d, {
            text: null !== (oF = YF.customTitle) && void 0 !== oF ? oF : rF
          })]
        }), CF && (0, kF.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, kF.jsx)(qu.d, {
            text: YF.description
          })
        }), (0, kF.jsx)(yb, {
          item: YF,
          state: zF,
          currency: BF
        })]
      })
    }

    function Ob(FF) {
      FF.animate([{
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
      })
    }

    function Ub(FF) {
      var cF, IF;
      let {
        itemKey: KF,
        item: sF,
        className: AF,
        corner: iF,
        extra: bF,
        bar: oF,
        ...rF
      } = FF;
      return (0, kF.jsxs)("button", {
        type: "button",
        className: uF()("BedwarsTile", "BedwarsEditTile", AF),
        onContextMenu: FF => {
          FF.preventDefault()
        },
        ...rF,
        children: [(0, kF.jsx)("span", {
          className: "BedwarsTileCorner",
          children: iF
        }), bF, (null === (cF = sF.bedwars) || void 0 === cF ? void 0 : cF.tiers) && (0, kF.jsx)(Xb.e, {
          owned: sF.bedwars.tiers.owned,
          total: sF.bedwars.tiers.total
        }), (0, kF.jsx)(lb, {
          item: sF
        }), (0, kF.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, kF.jsx)(qu.d, {
            text: null !== (IF = sF.customTitle) && void 0 !== IF ? IF : KF
          })
        }), oF]
      })
    }

    function hb(FF) {
      let {
        shopInfo: cF,
        categoryKey: IF,
        editable: sF,
        draft: AF,
        setDraft: oF,
        touch: rF,
        tileStateOf: GF,
        currencyOf: QF,
        keyCodes: YF
      } = FF;
      const {
        t: zF
      } = (0, bF.F)(), BF = sF.maxPins, [JF, SF] = (0, KF.useState)(null), VF = null !== JF && AF.includes(JF) ? JF : null, tF = function(FF) {
        const [cF, IF] = (0, KF.useState)(null), sF = (0, KF.useRef)(null), AF = (0, KF.useRef)(null), uF = (0, KF.useRef)(!1), iF = (0, KF.useRef)(FF);
        return iF.current = FF, (0, KF.useEffect)((() => () => {
          var FF;
          null === (FF = AF.current) || void 0 === FF || FF.abort()
        }), []), {
          dragging: cF,
          ghostRef: sF,
          onPointerDown: (FF, cF) => {
            var KF;
            if (uF.current = !1, cF.button > 0 || (0, du.v)(cF.nativeEvent)) return;
            null === (KF = AF.current) || void 0 === KF || KF.abort();
            const bF = new AbortController;
            AF.current = bF;
            const oF = {
                x: cF.clientX,
                y: cF.clientY
              },
              rF = cF.pointerId;
            let GF = !1;
            window.addEventListener("pointermove", (cF => {
              if (cF.pointerId !== rF || !GF && (0, Vu.d)(oF, cF)) return;
              GF || (GF = !0, IF({
                pin: FF,
                x: cF.clientX,
                y: cF.clientY
              }));
              const KF = sF.current;
              KF && (KF.style.left = `${cF.clientX}px`, KF.style.top = `${cF.clientY}px`), iF.current(FF, cF.clientX, cF.clientY)
            }), {
              signal: bF.signal
            });
            const kF = FF => {
              FF.pointerId === rF && (bF.abort(), GF && (uF.current = !0, IF(null)))
            };
            window.addEventListener("pointerup", kF, {
              signal: bF.signal
            }), window.addEventListener("pointercancel", kF, {
              signal: bF.signal
            })
          },
          endsDrag: () => {
            const FF = uF.current;
            return uF.current = !1, FF
          }
        }
      }(((FF, cF, IF) => {
        var KF;
        const sF = null === (KF = document.elementFromPoint(cF, IF)) || void 0 === KF ? void 0 : KF.closest("[data-qb-slot]"),
          uF = sF ? Math.min(Number(sF.dataset.qbSlot), AF.length - 1) : -1; - 1 !== uF && AF[uF] !== FF && oF(qb(AF, FF, uF))
      })), RF = cF[IF].items;
      if (IF !== sF.categoryKey) return (0, kF.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, ab.z)(RF).map((FF => {
          var cF;
          const IF = RF[FF],
            KF = null === (cF = IF.bedwars) || void 0 === cF ? void 0 : cF.pin,
            sF = void 0 !== KF && AF.includes(KF);
          return (0, kF.jsx)(Ub, {
            itemKey: FF,
            item: IF,
            className: uF()({
              BedwarsEditTilePinned: sF,
              BedwarsEditTileOff: void 0 === KF || !sF && AF.length >= BF
            }),
            "aria-disabled": void 0 === KF || void 0,
            "aria-pressed": sF,
            corner: null,
            bar: (0, kF.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, kF.jsx)(iF.b, {
                name: sF ? "check" : "plus"
              }), zF(sF ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: FF => {
              const cF = void 0 === KF ? null : function(FF, cF, IF) {
                return FF.includes(cF) ? FF.filter((FF => FF !== cF)) : FF.length < IF ? [...FF, cF] : null
              }(AF, KF, BF);
              cF ? oF(cF) : Ob(FF.currentTarget)
            }
          }, FF)
        }))
      });
      const pF = function(FF) {
          const cF = new Map;
          for (const {
              categoryKey: KF,
              tab: sF
            }
            of(0, ab.j)(FF)) {
            if (null === sF || "quickBuy" === sF) continue;
            const AF = FF[KF].items;
            for (const FF in AF) {
              var IF;
              const sF = null === (IF = AF[FF].bedwars) || void 0 === IF ? void 0 : IF.pin;
              void 0 === sF || cF.has(sF) || cF.set(sF, {
                categoryKey: KF,
                itemKey: FF
              })
            }
          }
          return cF
        }(cF),
        fF = AF.flatMap((FF => {
          const IF = pF.get(FF);
          return IF ? [{
            pin: FF,
            ...IF,
            item: cF[IF.categoryKey].items[IF.itemKey]
          }] : []
        })),
        MF = function(FF) {
          return (0, ab.z)(FF).filter((cF => {
            var IF;
            return void 0 === (null === (IF = FF[cF].bedwars) || void 0 === IF ? void 0 : IF.pin)
          }))
        }(RF),
        eF = Math.max(0, BF - fF.length),
        DF = tF.dragging && pF.get(tF.dragging.pin),
        LF = FF => {
          null !== VF && oF(qb(AF, VF, Math.min(FF, AF.length - 1))), SF(null)
        };
      return (0, kF.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [fF.map(((FF, cF) => {
          var IF, KF;
          let {
            pin: sF,
            itemKey: bF,
            item: BF
          } = FF;
          const JF = rF ? null : null !== (IF = YF[cF]) && void 0 !== IF ? IF : null;
          return (0, kF.jsx)(Ub, {
            itemKey: bF,
            item: BF,
            className: uF()("BedwarsEditTileMovable", `BedwarsTile-${GF(BF)}`, {
              BedwarsEditTileSelected: VF === sF,
              BedwarsEditTileDragging: (null === (KF = tF.dragging) || void 0 === KF ? void 0 : KF.pin) === sF
            }),
            "data-qb-slot": cF,
            "data-pad-key": `quickBuy-${sF}`,
            "aria-pressed": VF === sF,
            corner: (0, kF.jsxs)(kF.Fragment, {
              children: [JF && (0, kF.jsx)(bs.d, {
                keyCode: JF,
                padHidesKey: !0
              }), rF && (0, kF.jsx)(iF.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, kF.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": zF("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: FF => {
                FF.stopPropagation()
              },
              onClick: FF => {
                FF.stopPropagation(), SF(null), oF(AF.filter((FF => FF !== sF)))
              },
              children: (0, kF.jsx)(iF.b, {
                name: "xmark"
              })
            }),
            bar: (0, kF.jsx)(yb, {
              item: BF,
              state: GF(BF),
              currency: QF(BF)
            }),
            onPointerDown: FF => {
              tF.onPointerDown(sF, FF)
            },
            onClick: () => {
              tF.endsDrag() || (null === VF || VF === sF ? SF(VF === sF ? null : sF) : LF(cF))
            }
          }, sF)
        })), MF.map(((FF, cF) => {
          var IF;
          const KF = RF[FF],
            sF = rF ? null : null !== (IF = YF[fF.length + cF]) && void 0 !== IF ? IF : null;
          return (0, kF.jsx)(Ub, {
            itemKey: FF,
            item: KF,
            className: uF()("BedwarsEditTileLocked", `BedwarsTile-${GF(KF)}`),
            "data-qb-slot": fF.length + cF,
            title: zF("bedwarsShop:luckyLocked"),
            corner: (0, kF.jsxs)(kF.Fragment, {
              children: [sF && (0, kF.jsx)(bs.d, {
                keyCode: sF,
                padHidesKey: !0
              }), KF.badge && (0, kF.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, kF.jsx)(qu.d, {
                  text: KF.badge.text
                })
              })]
            }),
            extra: (0, kF.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, kF.jsx)(iF.b, {
                name: "lock"
              })
            }),
            bar: (0, kF.jsx)(yb, {
              item: KF,
              state: GF(KF),
              currency: QF(KF)
            }),
            onClick: FF => {
              null === VF ? Ob(FF.currentTarget) : LF(AF.length - 1)
            }
          }, FF)
        })), Array.from({
          length: eF
        }, ((FF, cF) => (0, kF.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": fF.length + MF.length + cF,
          children: (0, kF.jsx)(iF.b, {
            name: "plus"
          })
        }, cF))), tF.dragging && DF && (0, kF.jsx)("span", {
          ref: tF.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: tF.dragging.x,
            top: tF.dragging.y
          },
          children: (0, kF.jsx)(xu, {
            item: cF[DF.categoryKey].items[DF.itemKey]
          })
        })]
      })
    }
    var mb = IF(2338);
    const nb = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      Zb = new Map([
        [mb.g, "shield-halved"],
        [mb.k, "gavel"],
        [mb.m, "hammer"]
      ]);

    function jb(FF) {
      let {
        tabs: cF,
        labels: IF,
        named: KF,
        selectedCategoryKey: sF,
        selectCategory: AF,
        quickBuyDot: rF,
        disabled: GF,
        editKey: QF,
        manageLobby: YF
      } = FF;
      const {
        t: zF
      } = (0, bF.F)();
      return (0, kF.jsxs)("nav", {
        className: uF()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: KF
        }),
        "data-pad-tabs": "2",
        children: [cF.map(((FF, cF) => {
          var bF;
          const {
            categoryKey: QF,
            tab: YF
          } = FF, zF = QF === sF, BF = IF[cF];
          return (0, kF.jsxs)("button", {
            type: "button",
            className: uF()("BedwarsShopTab", {
              BedwarsShopTabSelected: zF
            }),
            "aria-label": KF ? void 0 : BF,
            title: KF ? void 0 : BF,
            "aria-pressed": zF,
            disabled: GF(FF),
            "data-pad-tab": !0,
            "data-pad-selected": zF ? "true" : void 0,
            "data-pad-default-focus": zF && (0, Xu.d)(QF) || void 0,
            onClick: () => {
              AF(QF)
            },
            children: [(0, kF.jsx)(iF.b, {
              name: null === YF ? null !== (bF = Zb.get(QF)) && void 0 !== bF ? bF : "list" : nb[YF]
            }), KF && (0, kF.jsx)("span", {
              className: "BedwarsShopTabName",
              children: BF
            }), "quickBuy" === YF && !zF && rF && (0, kF.jsx)(oF.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, QF)
        })), QF && (0, kF.jsx)("button", {
          type: "button",
          className: uF()("BedwarsShopTab", {
            BedwarsShopTabSelected: QF.editing
          }),
          "aria-label": zF(QF.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: zF(QF.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": QF.editing,
          disabled: QF.disabled,
          onClick: QF.toggle,
          children: (0, kF.jsx)(iF.b, {
            name: QF.editing ? "check" : "pen"
          })
        }), YF && (0, kF.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": zF("lobbyManageEntry:manageLobby"),
          title: zF("lobbyManageEntry:manageLobby"),
          onClick: YF,
          "data-pad-destructive": !0,
          children: (0, kF.jsx)(iF.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function Nb(FF) {
      var cF;
      const IF = function(FF) {
          var cF;
          const IF = (0, ab.j)(FF).find((FF => {
              let {
                tab: cF
              } = FF;
              return "quickBuy" === cF
            })),
            KF = IF && (null === (cF = FF[IF.categoryKey].bedwars) || void 0 === cF ? void 0 : cF.quickBuy);
          return IF && KF ? {
            categoryKey: IF.categoryKey,
            ...KF
          } : null
        }(FF),
        [sF, AF] = (0, KF.useState)(null),
        uF = (0, KF.useRef)(sF);
      uF.current = sF;
      const iF = null === IF || void 0 === IF ? void 0 : IF.pins,
        bF = (0, KF.useRef)(iF);
      bF.current = iF;
      const [oF, rF] = (0, KF.useState)(null), GF = () => {
        var FF;
        const cF = uF.current;
        if (!cF) return null;
        const IF = null !== (FF = bF.current) && void 0 !== FF ? FF : cF.from;
        return Pb(cF.pins, cF.from) || Pb(cF.pins, IF) ? null : (pF.gameBridge.send("saveBedwarsQuickBuy", {
          pins: cF.pins
        }), IF)
      }, kF = () => {
        const FF = GF();
        FF && rF(FF), AF(null)
      }, QF = null !== IF;
      (0, KF.useEffect)((() => {
        !QF && uF.current && kF()
      }), [QF]), (0, KF.useEffect)((() => () => {
        GF()
      }), []);
      const YF = null !== oF && void 0 !== iF && Pb(iF, oF);
      return oF && !YF && rF(null), {
        editable: IF,
        saving: YF,
        draft: null !== (cF = null === sF || void 0 === sF ? void 0 : sF.pins) && void 0 !== cF ? cF : null,
        setDraft: FF => {
          AF((cF => cF && {
            from: cF.from,
            pins: FF
          }))
        },
        start: () => {
          IF && AF({
            from: IF.pins,
            pins: [...IF.pins]
          })
        },
        finish: kF
      }
    }

    function wb(FF) {
      let {
        scrollerRef: cF
      } = FF;
      const IF = (0, KF.useRef)(null),
        sF = (0, KF.useRef)(null);
      (0, KF.useEffect)((() => {
        const FF = cF.current,
          KF = IF.current,
          AF = sF.current;
        if (!FF || !KF || !AF) return;
        const uF = () => {
          const cF = FF.clientHeight / Math.max(1, FF.scrollHeight);
          KF.classList.toggle("BedwarsShopScrollbarIdle", FF.scrollHeight - FF.clientHeight <= 1);
          const IF = Math.max(28, Math.round(KF.clientHeight * Math.min(1, cF))),
            sF = Math.max(1, FF.scrollHeight - FF.clientHeight);
          AF.style.height = `${IF}px`, AF.style.transform = `translateY(${Math.round((KF.clientHeight-IF)*FF.scrollTop/sF)}px)`
        };
        uF(), FF.addEventListener("scroll", uF, {
          passive: !0
        });
        const iF = new ResizeObserver(uF);
        return iF.observe(FF), FF.firstElementChild && iF.observe(FF.firstElementChild), () => {
          FF.removeEventListener("scroll", uF), iF.disconnect()
        }
      }), [cF]);
      return (0, kF.jsx)("div", {
        ref: IF,
        className: "BedwarsShopScrollbar",
        onPointerDown: FF => {
          const IF = cF.current,
            KF = sF.current;
          if (!IF || !KF || FF.target !== FF.currentTarget) return;
          const AF = FF.clientY < KF.getBoundingClientRect().top;
          IF.scrollBy({
            top: (AF ? -1 : 1) * IF.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, kF.jsx)("div", {
          ref: sF,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: FF => {
            const KF = cF.current,
              AF = IF.current,
              uF = sF.current;
            if (!KF || !AF || !uF) return;
            FF.preventDefault(), FF.stopPropagation(), uF.setPointerCapture(FF.pointerId);
            const iF = FF.clientY,
              bF = KF.scrollTop,
              oF = (KF.scrollHeight - KF.clientHeight) / Math.max(1, AF.clientHeight - uF.offsetHeight),
              rF = FF => {
                KF.scrollTop = bF + (FF.clientY - iF) * oF
              },
              GF = () => {
                uF.removeEventListener("pointermove", rF), uF.removeEventListener("pointerup", GF), uF.removeEventListener("pointercancel", GF)
              };
            uF.addEventListener("pointermove", rF), uF.addEventListener("pointerup", GF), uF.addEventListener("pointercancel", GF)
          }
        })
      })
    }
    var Eb = IF(36521),
      gb = IF(36511),
      Wb = IF(36513);

    function vb(FF) {
      let {
        currencyAmounts: cF,
        fx: IF,
        onFxEnd: KF
      } = FF;
      return (0, kF.jsx)("div", {
        className: "BedwarsShopWallet",
        children: cF && Fo(Object.keys(cF)).map((FF => {
          const sF = cF[FF];
          return sF.hidden ? null : (0, kF.jsx)(co, {
            currency: FF,
            info: sF,
            fx: IF.filter((cF => cF.currency === FF)),
            onFxEnd: KF
          }, FF)
        }))
      })
    }

    function Fo(FF) {
      const cF = FF => {
        const cF = Wb.c.indexOf(FF);
        return -1 === cF ? Wb.c.length : cF
      };
      return [...FF].sort(((FF, IF) => cF(FF) - cF(IF)))
    }

    function co(FF) {
      var cF;
      let {
        currency: IF,
        info: sF,
        fx: AF,
        onFxEnd: iF
      } = FF;
      const bF = (0, KF.useRef)(null),
        oF = (0, KF.useRef)(null);
      (0, gb.g)(IF, oF);
      const rF = (0, gb.k)(IF, sF.amount),
        GF = null === (cF = AF.findLast((FF => null === FF.amount))) || void 0 === cF ? void 0 : cF.id;
      return (0, KF.useEffect)((() => {
        var FF;
        void 0 !== GF && (null === (FF = bF.current) || void 0 === FF || FF.animate([{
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
      }), [GF]), (0, kF.jsxs)("span", {
        ref: bF,
        className: uF()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === rF
        }),
        title: IF,
        children: [(0, kF.jsx)(Bb, {
          currency: sF,
          className: "BedwarsShopChipIcon",
          iconRef: oF
        }), (0, kF.jsx)("b", {
          children: (0, Eb.d)(rF, 4)
        }), AF.map((FF => (0, kF.jsx)("i", {
          className: null === FF.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            iF(FF.id)
          },
          children: null !== FF.amount && `-${FF.amount}`
        }, FF.id)))]
      })
    }
    const Io = ["upgrades", "luckyUpgrades"],
      Ko = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function so(FF) {
      var cF, IF, sF;
      const {
        shopInfo: AF,
        selectedCategoryKey: iF,
        selectCategory: oF,
        canAfford: rF,
        currencyAmounts: QF,
        awaitingPurchase: YF,
        message: zF,
        renderCategoryRows: BF,
        manageLobby: JF
      } = FF, {
        t: SF
      } = (0, bF.F)(), {
        isTouchScreen: VF
      } = (0, CF.n)(["isTouchScreen"]), tF = !0 === (null === (cF = (0, Tb.f)()) || void 0 === cF ? void 0 : cF.goldDot), RF = (0, KF.useContext)(Cb), pF = (0, EI.s)(GF.h) ? ab.d : ab.g, fF = (0, ab.r)(AF, pF), MF = fF > pF.maxRows, eF = (0, KF.useRef)(null), DF = (0, KF.useRef)(0), [LF, xF] = (0, KF.useState)(null), [aF, qF] = (0, KF.useState)([]), [PF, TF] = (0, KF.useState)([]), dF = Nb(AF), XF = dF.draft, yF = (0, ab.j)(AF), lF = (0, KF.useRef)(null), HF = yF.map((FF => {
        var cF;
        let {
          categoryKey: IF,
          tab: KF
        } = FF;
        return SF(null === KF ? null !== (cF = AF[IF].customTitle) && void 0 !== cF ? cF : IF : `bedwarsShop:${KF}`)
      })), OF = function(FF, cF) {
        const [IF, sF] = (0, KF.useState)(""), [AF, uF] = (0, KF.useState)("measureIcons"), iF = (0, KF.useRef)(0);
        return (0, KF.useLayoutEffect)((() => {
          const cF = FF.current,
            IF = null === cF || void 0 === cF ? void 0 : cF.querySelector(".BedwarsShopWallet");
          if (!cF || !IF) return;
          const KF = new ResizeObserver((() => {
            sF(`${cF.offsetWidth}:${IF.offsetWidth}`)
          }));
          return KF.observe(cF), KF.observe(IF), () => {
            KF.disconnect()
          }
        }), [FF]), (0, KF.useLayoutEffect)((() => {
          uF("measureIcons")
        }), [IF, cF]), (0, KF.useLayoutEffect)((() => {
          const cF = FF.current;
          cF && 0 !== cF.offsetWidth && ("measureIcons" === AF ? (iF.current = cF.offsetHeight, uF("measureNames")) : "measureNames" === AF && uF(cF.offsetHeight > iF.current || cF.scrollWidth > cF.clientWidth + 1 ? "icons" : "names"))
        }), [AF, IF, FF]), "names" === AF || "measureNames" === AF
      }(lF, [...HF, JF && "manageLobby", dF.editable && "editQuickBuy", XF && "editing"].join()), UF = null === (IF = yF.find((FF => FF.categoryKey === iF))) || void 0 === IF ? void 0 : IF.tab, hF = null === UF, mF = AF[iF].items, nF = (0, ab.n)(mF), ZF = FF => rF(FF, (0, Mu.c)(FF, null)), jF = FF => FF.currency ? null === QF || void 0 === QF ? void 0 : QF[FF.currency] : void 0, NF = (0, KF.useRef)({
        props: FF,
        items: mF,
        selectedTab: UF
      });
      NF.current = {
        props: FF,
        items: mF,
        selectedTab: UF
      }, (0, KF.useEffect)((() => {
        var FF;
        null === (FF = eF.current) || void 0 === FF || FF.scrollTo({
          top: 0
        }), xF(null)
      }), [iF]), (0, xb.d)((FF => !VF && Ko.includes(FF.code) && !FF.ctrlKey && !FF.altKey && !FF.metaKey && !(0, Lb.isTypingInInput)()), (FF => {
        var cF, IF;
        (FF.stopPropagation(), FF.repeat) || (null === (cF = eF.current) || void 0 === cF || null === (IF = cF.querySelector(`.BedwarsTile[data-key-code="${FF.code}"]`)) || void 0 === IF || IF.click())
      }));
      const wF = FF => {
          qF((cF => [...cF, FF]))
        },
        EF = {
          attempt: (FF, cF, IF) => {
            const {
              props: KF,
              items: sF,
              selectedTab: AF
            } = NF.current, uF = sF[FF];
            if (!uF) return !1;
            if (IF && KF.awaitingPurchase) return !0;
            const iF = (0, Mu.c)(uF, null),
              bF = (0, ab.D)(uF, KF.canAfford(uF, iF));
            if ("buy" !== bF) return cF.animate([{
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
            }), "short" === bF && uF.currency && wF({
              id: DF.current++,
              currency: uF.currency,
              amount: null
            }), !1;
            KF.buy(FF, uF), cF.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), uF.currency && iF > 0 && wF({
              id: DF.current++,
              currency: uF.currency,
              amount: iF
            });
            const oF = cF.querySelector(".BedwarsTileArtBox");
            if (oF && AF && !Io.includes(AF)) {
              const FF = oF.getBoundingClientRect(),
                cF = {
                  id: DF.current++,
                  item: uF,
                  left: FF.left,
                  top: FF.top,
                  size: FF.width,
                  drop: window.innerHeight - FF.top
                };
              TF((FF => [...FF, cF]))
            }
            return !0
          },
          showTip: (FF, cF) => {
            if (null === FF || null === cF) return void xF(null);
            const IF = cF.getBoundingClientRect();
            xF({
              itemKey: FF,
              left: IF.left + IF.width / 2,
              top: IF.top,
              bottom: IF.bottom
            })
          }
        },
        gF = (FF, cF, IF) => {
          var KF;
          const sF = mF[cF];
          return (0, kF.jsx)(Hb, {
            itemKey: cF,
            keyCode: null !== (KF = Ko[IF]) && void 0 !== KF ? KF : null,
            touch: VF,
            item: sF,
            state: (0, ab.D)(sF, ZF(sF)),
            currency: jF(sF),
            waiting: YF,
            actions: EF
          }, FF)
        },
        WF = dF.editable,
        vF = WF && {
          editing: null !== XF,
          disabled: dF.saving,
          toggle: () => {
            null === XF ? dF.start() : dF.finish(), oF(WF.categoryKey)
          }
        },
        Fc = LF ? mF[LF.itemKey] : void 0,
        cc = {
          "--bwRows": Math.min(pF.maxRows, fF),
          "--bwCols": pF.columns,
          "--bwRepeat": "250ms"
        };
      return (0, kF.jsxs)("div", {
        className: uF()("BedwarsShopHost", {
          BedwarsShopTouch: VF,
          BedwarsShopScrolls: MF
        }),
        style: cc,
        onPointerDownCapture: () => {
          xF(null)
        },
        children: [(0, kF.jsxs)("div", {
          className: uF()("BedwarsShop", {
            BedwarsShopEditing: XF
          }),
          children: [(0, kF.jsx)("div", {
            ref: RF,
            className: "BedwarsShopClose"
          }), (0, kF.jsxs)("header", {
            ref: lF,
            className: "BedwarsShopHead",
            children: [(0, kF.jsx)(jb, {
              tabs: yF,
              labels: HF,
              named: OF,
              selectedCategoryKey: iF,
              selectCategory: oF,
              quickBuyDot: tF,
              disabled: FF => {
                let {
                  categoryKey: cF,
                  tab: IF
                } = FF;
                return null !== XF && ! function(FF, cF) {
                  return "quickBuy" === FF || Object.values(cF).some((FF => {
                    var cF;
                    return void 0 !== (null === (cF = FF.bedwars) || void 0 === cF ? void 0 : cF.pin)
                  }))
                }(IF, AF[cF].items)
              },
              editKey: vF,
              manageLobby: JF
            }), XF && WF && vF && (0, kF.jsx)(db, {
              count: XF.length,
              max: WF.maxPins,
              canReset: !Pb(XF, WF.defaults),
              onReset: () => {
                dF.setDraft([...WF.defaults])
              },
              onDone: vF.toggle
            }), !XF && (0, kF.jsx)(vb, {
              currencyAmounts: QF,
              fx: aF,
              onFxEnd: FF => {
                qF((cF => cF.filter((cF => cF.id !== FF))))
              }
            })]
          }), (0, kF.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, kF.jsx)("div", {
              ref: eF,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                xF(null)
              },
              children: (0, kF.jsxs)("div", {
                className: uF()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: nF.length > 0
                }),
                children: [hF && (0, kF.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: BF()
                }), nF.length > 0 && (0, kF.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": nF.length
                  },
                  children: nF.map(((FF, cF) => {
                    let {
                      stat: IF,
                      itemKey: KF
                    } = FF;
                    return gF(IF, KF, cF)
                  }))
                }), nF.length > 0 && (0, kF.jsx)("div", {
                  className: "BedwarsShopBoardLabel",
                  children: SF("bedwarsShop:teamUpgrades")
                }), XF && WF && !hF && (0, kF.jsx)(hb, {
                  shopInfo: AF,
                  categoryKey: iF,
                  editable: WF,
                  draft: XF,
                  setDraft: dF.setDraft,
                  touch: VF,
                  tileStateOf: FF => (0, ab.D)(FF, ZF(FF)),
                  currencyOf: jF,
                  keyCodes: Ko
                }, iF), !XF && !hF && (0, kF.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, ab.z)(mF).map(((FF, cF) => gF(FF, FF, nF.length + cF)))
                })]
              })
            }), (0, kF.jsx)(wb, {
              scrollerRef: eF
            })]
          }), zF]
        }), LF && Fc && (0, kF.jsxs)("div", {
          className: uF()("BedwarsShopTip", {
            BedwarsShopTipBelow: LF.top < 120
          }),
          style: {
            "--bwTipX": `${LF.left}px`,
            top: LF.top < 120 ? LF.bottom : LF.top
          },
          children: [(0, kF.jsx)("b", {
            children: (0, kF.jsx)(qu.d, {
              text: null !== (sF = Fc.customTitle) && void 0 !== sF ? sF : LF.itemKey
            })
          }), (0, kF.jsx)(qu.d, {
            text: Fc.description
          })]
        }), PF.map((FF => (0, kF.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: FF.left,
            top: FF.top,
            width: FF.size,
            height: FF.size,
            "--bwDrop": `${FF.drop}px`
          },
          onAnimationEnd: () => {
            TF((cF => cF.filter((cF => cF.id !== FF.id))))
          },
          children: FF.item.image && (0, kF.jsx)(xu, {
            item: FF.item
          })
        }, FF.id)))]
      })
    }

    function Ao(FF) {
      let {
        currency: cF,
        info: IF,
        smaller: sF,
        show: AF
      } = FF;
      const iF = (0, KF.useRef)(null);
      (0, gb.g)(cF, iF, AF);
      const bF = (0, gb.k)(cF, IF.amount);
      return (0, kF.jsxs)("div", {
        className: uF()("ShopCurrencyDiv", {
          SmallText: sF
        }),
        children: [(0, kF.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, kF.jsx)("div", {
            ref: iF,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: IF.iconColour
            },
            children: (0, kF.jsx)(zb, {
              iconName: IF.icon
            })
          }), "\xa0", (0, Eb.d)(bF, 6)]
        }), void 0 !== IF.subtext && IF.subtext.length > 0 && (0, kF.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, kF.jsx)(qu.d, {
            text: IF.subtext
          })
        })]
      })
    }
    class uo {
      constructor(FF) {
        this.info = FF
      }
      static fromShopInfo(FF) {
        const cF = {};
        for (const IF in FF) {
          const KF = !0 === FF[IF].redDot && !0 !== FF[IF].forceRemoveRedDot;
          cF[IF] = {
            redDot: KF,
            items: {}
          };
          for (const sF in FF[IF].items) {
            const KF = FF[IF].items[sF],
              AF = !0 === KF.redDot && !0 !== KF.forceRemoveRedDot;
            cF[IF].items[sF] = {
              redDot: AF
            }
          }
        }
        return new uo(cF)
      }
      anyCategoryHasRedDots() {
        for (const FF in this.info)
          if (this.categoryHasRedDot(FF)) return !0;
        return !1
      }
      doesCategoryExist(FF) {
        return !(0, ZI.y)(this.info[FF])
      }
      categoryHasRedDot(FF) {
        return !0 === this.info[FF].redDot
      }
      updateCategoryRedDot(FF, cF) {
        this.info[FF].redDot = cF
      }
      doesItemExist(FF, cF) {
        return this.doesCategoryExist(FF) && !(0, ZI.y)(this.info[FF].items[cF])
      }
      itemHasRedDot(FF, cF) {
        return !0 === this.info[FF].items[cF].redDot
      }
      updateItemRedDot(FF, cF, IF) {
        this.info[FF].items[cF].redDot = IF
      }
      shallowCopy() {
        return new uo(this.info)
      }
    }

    function io(FF, cF) {
      return `${FF}\x1f${cF}`
    }

    function bo(FF, cF, IF) {
      const KF = uo.fromShopInfo(FF);
      for (const iF in FF) {
        var sF;
        if (IF.doesCategoryExist(iF)) {
          (null === (sF = cF[iF]) || void 0 === sF ? void 0 : sF.redDot) === FF[iF].redDot && KF.updateCategoryRedDot(iF, IF.categoryHasRedDot(iF));
          for (const sF in FF[iF].items) {
            var AF, uF;
            IF.doesItemExist(iF, sF) && ((null === (AF = cF[iF]) || void 0 === AF || null === (uF = AF.items[sF]) || void 0 === uF ? void 0 : uF.redDot) === FF[iF].items[sF].redDot && KF.updateItemRedDot(iF, sF, IF.itemHasRedDot(iF, sF)))
          }
        }
      }
      return KF
    }

    function oo(FF, cF, IF, KF, sF) {
      if (null !== cF && !KF) return cF;
      if (null === IF || !FF[IF] || sF && !KF) {
        const cF = (0, ab.o)(FF);
        return cF.length > 0 ? cF[0] : null
      }
      return IF
    }

    function ro(FF, cF, IF) {
      if ((0, ZI.y)(FF) || 0 === Object.keys(FF).length) return {
        shopInfo: {},
        redDotInfo: uo.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: KF,
        autoSelectCategory: sF
      } = function(FF) {
        const cF = PF.siteUsedData[PF.siteUsed].adConfig.showRewardedAds,
          IF = {};
        let KF = null;
        for (const sF in FF) {
          const AF = FF[sF],
            uF = {};
          let iF = !1;
          for (const FF in AF.items) {
            const IF = AF.items[FF];
            (0, Mu.k)(IF, cF) && (uF[FF] = IF, iF = !0)
          }
          iF && (IF[sF] = {
            ...AF,
            items: uF
          }, !0 === AF.autoSelectCategory && (KF = sF))
        }
        return {
          shopInfo: IF,
          autoSelectCategory: KF
        }
      }(FF);
      return {
        shopInfo: KF,
        redDotInfo: bo(KF, cF.shopInfo, cF.redDotInfo),
        selectedCategoryKey: oo(KF, sF, cF.selectedCategoryKey, IF, (0, ab.p)(KF) && !(0, ab.p)(cF.shopInfo))
      }
    }

    function Go(FF, cF, IF, KF, sF) {
      const AF = {},
        uF = (FF, cF, uF, iF) => {
          var bF, oF;
          const rF = io(FF, cF),
            GF = null !== (bF = IF[rF]) && void 0 !== bF ? bF : IF[cF];
          if (null !== (oF = iF.userInput) && void 0 !== oF && oF.type) switch (iF.userInput.type) {
            case "dropdown": {
              var kF;
              const FF = !GF || !iF.userInput.dropdownOptions.some((FF => (0, Mu.d)(FF) === GF)),
                cF = iF.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === uF || void 0 === uF || null === (kF = uF.userInput) || void 0 === kF ? void 0 : kF.type) || JSON.stringify(uF.userInput.dropdownOptions) !== JSON.stringify(iF.userInput.dropdownOptions)),
                IF = iF.userInput,
                KF = !(0, ZI.y)(IF.initialValue) && IF.dropdownOptions.some((FF => (0, Mu.d)(FF) === IF.initialValue));
              var QF;
              if (FF || cF)
                if (KF) AF[rF] = null !== (QF = iF.userInput.initialValue) && void 0 !== QF ? QF : null;
                else iF.userInput.dropdownOptions.length > 0 ? AF[rF] = (0, Mu.d)(iF.userInput.dropdownOptions[0]) : AF[rF] = null;
              else AF[rF] = GF;
              return
            }
            case "text":
            case "number":
              var YF, zF, BF;
              if ((null === uF || void 0 === uF ? void 0 : uF.userInput) !== iF.userInput) AF[rF] = null !== (YF = null !== (zF = iF.userInput.initialValue) && void 0 !== zF ? zF : GF) && void 0 !== YF ? YF : "";
              else AF[rF] = null !== (BF = null !== GF && void 0 !== GF ? GF : iF.userInput.initialValue) && void 0 !== BF ? BF : "";
              return;
            case "color":
              var JF, SF, VF;
              if ((null === uF || void 0 === uF ? void 0 : uF.userInput) !== iF.userInput) AF[rF] = null !== (JF = null !== (SF = iF.userInput.initialValue) && void 0 !== SF ? SF : GF) && void 0 !== JF ? JF : "#000000";
              else AF[rF] = null !== (VF = null !== GF && void 0 !== GF ? GF : iF.userInput.initialValue) && void 0 !== VF ? VF : "#000000";
              return;
            case "player": {
              const FF = (0, Mu.h)(KF, sF, iF.userInput);
              return void(GF && FF.includes(GF) ? AF[rF] = GF : AF[rF] = FF.length > 0 ? FF[0] : null)
            }
          }
        };
      for (const bF in FF)
        for (const IF in FF[bF].items) {
          var iF;
          const KF = FF[bF].items[IF];
          uF(bF, IF, null === (iF = cF[bF]) || void 0 === iF ? void 0 : iF.items[IF], KF)
        }
      return AF
    }
    const ko = (0, KF.memo)((function(FF) {
      let {
        show: cF
      } = FF;
      const IF = (0, GI.d)("players", Bo),
        sF = (0, GI.d)("players", Jo),
        AF = (0, yu.d)(),
        [iF, bF] = (0, KF.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: uo.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        GF = (0, KF.useRef)(""),
        QF = (0, KF.useRef)(null),
        zF = (0, KF.useRef)(0),
        BF = (0, KF.useRef)(void 0),
        JF = (0, KF.useRef)(null),
        SF = (0, KF.useRef)(iF),
        tF = (0, KF.useRef)(null),
        RF = (0, KF.useRef)(!1),
        fF = iF.redDotInfo.anyCategoryHasRedDots(),
        [MF, eF] = (0, KF.useState)(null),
        DF = (0, KF.useRef)(!1);
      let LF = !1,
        xF = 0,
        aF = 0;
      if (iF.currencyAmounts) {
        for (const FF in iF.currencyAmounts) {
          var qF;
          const cF = iF.currencyAmounts[FF];
          cF.hidden || (xF++, (null === (qF = cF.subtext) || void 0 === qF ? void 0 : qF.length) > 0 && aF++)
        }
        LF = xF + aF > 4
      }(0, KF.useEffect)((() => {
        jI.k.YG("showShopIconRedDot", fF, !0)
      }), [fF]), (0, KF.useEffect)((() => {
        pF.gameBridge.send("setShopOpen", cF), cF || (clearTimeout(BF.current), bF((FF => FF.awaitingPurchase ? {
          ...FF,
          awaitingPurchase: !1
        } : FF)))
      }), [cF]), (0, KF.useEffect)((() => () => {
        pF.gameBridge.send("setShopOpen", !1), clearTimeout(BF.current)
      }), []), (0, KF.useEffect)((() => {
        var FF;
        SF.current = iF, (0, Tb.d)((null !== (FF = tF.current) && void 0 !== FF ? FF : iF).shopInfo, iF.currencyAmounts)
      }), [iF]), (0, KF.useEffect)((() => {
        if (null === MF) return;
        return (0, du.e)("pointerdown", (FF => {
          const cF = FF.target;
          null !== cF && void 0 !== cF && cF.closest(".ShopItem") || eF(null)
        }))
      }), [MF]);
      const PF = FF => {
          bF((cF => ({
            ...cF,
            ...FF
          })))
        },
        TF = FF => {
          var cF;
          clearTimeout(null === (cF = iF.onBoughtInfo) || void 0 === cF ? void 0 : cF.timeout);
          const IF = setTimeout((() => {
            PF({
              onBoughtInfo: null
            })
          }), Hu.d);
          GF.current = FF, PF({
            onBoughtInfo: {
              text: FF,
              timeout: IF,
              categoryKey: QF.current
            }
          })
        },
        dF = FF => {
          const cF = ro(FF, iF, !0);
          return (0 === Object.keys(cF.shopInfo).length || RF.current && !(0, ab.p)(cF.shopInfo)) && CF.c.set({
            openEverythingMenuName: null
          }), {
            ...cF,
            userInputsPerItem: Go(cF.shopInfo, iF.shopInfo, iF.userInputsPerItem, IF, sF)
          }
        },
        XF = () => {
          var FF;
          return null !== (FF = tF.current) && void 0 !== FF ? FF : iF
        },
        yF = FF => {
          const cF = XF(),
            IF = ro(FF, cF, !1);
          tF.current = IF, (0, Tb.d)(IF.shopInfo, SF.current.currencyAmounts);
          const KF = IF.redDotInfo.anyCategoryHasRedDots();
          KF !== cF.redDotInfo.anyCategoryHasRedDots() && jI.k.YG("showShopIconRedDot", KF, !0)
        },
        lF = () => {
          const FF = tF.current;
          null !== FF && (tF.current = null, bF((cF => {
            const KF = Go(FF.shopInfo, cF.shopInfo, cF.userInputsPerItem, IF, sF);
            return {
              ...cF,
              ...FF,
              userInputsPerItem: KF
            }
          })))
        },
        HF = (FF, cF, IF) => {
          const KF = iF.selectedCategoryKey,
            sF = io(KF, FF),
            AF = null !== IF && void 0 !== IF ? IF : iF.userInputsPerItem[sF],
            uF = {
              categoryKey: KF,
              itemKey: FF,
              userInput: AF
            };
          if (QF.current = KF, cF.isRewardedAd) {
            if (Date.now() - zF.current < 5e3) return;
            (0, Zc.Y)((() => {
              var IF, KF, AF;
              console.log("bought rewarded ad");
              const iF = tF.current,
                bF = (null !== iF && void 0 !== iF ? iF : SF.current).shopInfo,
                oF = uF.categoryKey ? null === (IF = bF[uF.categoryKey]) || void 0 === IF ? void 0 : IF.items[FF] : null;
              if (!oF || !oF.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (KF = cF.userInput) || void 0 === KF ? void 0 : KF.type) === (null === oF || void 0 === oF || null === (AF = oF.userInput) || void 0 === AF ? void 0 : AF.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: rF,
                userInputsPerItem: GF
              } = SF.current, kF = hF.current;
              uF.userInput = (null === iF ? GF : Go(iF.shopInfo, rF, GF, kF.playerIds, kF.localPlayerId))[sF], pF.gameBridge.send("buyShopItem", uF), cF.onBoughtMessage && TF(cF.onBoughtMessage)
            })), zF.current = Date.now()
          } else {
            pF.gameBridge.send("buyShopItem", uF), PF({
              awaitingPurchase: !0
            }), clearTimeout(BF.current), BF.current = setTimeout((() => {
              JF.current = null, PF({
                awaitingPurchase: !1
              })
            }), 1e3);
            const FF = (0, Mu.c)(cF, AF);
            if (JF.current = null, !isNaN(FF) && (0, Hu.k)(iF.currencyAmounts, cF.currency)) {
              0 !== FF && (JF.current = {
                currency: cF.currency,
                amountBefore: iF.currencyAmounts[cF.currency].amount
              });
              const IF = {
                ...iF.currencyAmounts
              };
              IF[cF.currency].amount -= FF, PF({
                currencyAmounts: IF
              })
            }
            cF.onBoughtMessage && TF(cF.onBoughtMessage)
          }
        },
        OF = (FF, cF) => {
          if (null === cF || !FF.shopInfo[cF]) return FF;
          let IF = FF.redDotInfo;
          return IF.categoryHasRedDot(cF) && (IF.updateCategoryRedDot(cF, !1), IF = IF.shallowCopy()), {
            ...FF,
            selectedCategoryKey: cF,
            redDotInfo: IF
          }
        },
        UF = FF => {
          lF(), bF((cF => OF(cF, FF)))
        };
      (0, VI.e)(Xu.i, (() => {
        lF(), bF((FF => {
          const cF = (0, Xu.m)((0, ab.o)(FF.shopInfo), FF.selectedCategoryKey, (cF => (0, Xu.h)(FF.shopInfo[cF].items)));
          return cF === FF.selectedCategoryKey ? FF : OF(FF, cF)
        }))
      })), (0, VI.e)("showShopFromServer", (FF => {
        let {
          toggle: IF,
          Bc: KF
        } = FF;
        const sF = 0 !== Object.keys(XF().shopInfo).length;
        KF && UF(KF), !sF || IF && cF ? CF.c.set({
          openEverythingMenuName: null
        }) : CF.c.set({
          openEverythingMenuName: jc.q.SHOP
        })
      })), (0, VI.e)(Hu.m, (FF => {
        UF(FF), CF.c.set({
          openEverythingMenuName: jc.q.SHOP
        })
      })), (0, VI.e)("closeShopOnDamaged", (() => {
        cF && CF.c.set({
          openEverythingMenuName: null
        })
      })), (0, VI.e)("overShopInfo", (FF => {
        TF(FF)
      })), (0, VF.d)("currencyAmounts", (FF => {
        var cF;
        const IF = JF.current;
        IF && (null === FF || void 0 === FF || null === (cF = FF[IF.currency]) || void 0 === cF ? void 0 : cF.amount) === IF.amountBefore ? PF({
          currencyAmounts: FF
        }) : (JF.current = null, PF({
          currencyAmounts: FF,
          awaitingPurchase: !1
        }))
      })), (0, VF.d)("shopInfo", (FF => {
        cF ? PF({
          ...dF(FF),
          awaitingPurchase: !1
        }) : yF(FF)
      })), (0, KF.useLayoutEffect)((() => {
        cF && (RF.current = (0, ab.p)(XF().shopInfo), lF())
      }), [cF]);
      const hF = (0, KF.useRef)({
        playerIds: IF,
        localPlayerId: sF
      });
      (0, KF.useEffect)((() => {
        hF.current.playerIds === IF && hF.current.localPlayerId === sF || (hF.current = {
          playerIds: IF,
          localPlayerId: sF
        }, cF ? bF((FF => {
          const cF = dF(FF.shopInfo);
          return {
            ...FF,
            ...cF
          }
        })) : yF(XF().shopInfo))
      }), [IF, sF]);
      const mF = iF.selectedCategoryKey,
        nF = (0, mi.e)(),
        jF = (FF, cF) => (0, Hu.h)(iF.currencyAmounts, FF, cF),
        NF = (FF, cF) => {
          var IF, KF, sF;
          const AF = io(mF, FF),
            bF = iF.shopInfo[mF].items[FF],
            GF = nF ? bF : function(FF) {
              var cF, IF, KF, sF, AF;
              const uF = FF.ifHyperRankUnsold;
              if (!uF) return FF;
              return {
                ...FF,
                canBuy: null !== (cF = uF.canBuy) && void 0 !== cF ? cF : FF.canBuy,
                buyButtonText: null !== (IF = uF.buyButtonText) && void 0 !== IF ? IF : FF.buyButtonText,
                customTitle: null !== (KF = uF.customTitle) && void 0 !== KF ? KF : FF.customTitle,
                description: null !== (sF = uF.description) && void 0 !== sF ? sF : FF.description,
                hidden: null !== (AF = uF.hidden) && void 0 !== AF ? AF : FF.hidden
              }
            }(bF);
          if (GF.hidden) return null;
          const QF = iF.userInputsPerItem[AF],
            YF = (0, Mu.c)(GF, QF),
            zF = jF(GF, YF),
            BF = GF.enchant,
            JF = BF ? (0, ZF.Hb)(null !== (IF = GF.customTitle) && void 0 !== IF ? IF : FF, {
              colour: ZF.yb[BF.tier]
            }) : null !== (KF = GF.customTitle) && void 0 !== KF ? KF : FF,
            SF = cF => {
              const IF = null !== cF && void 0 !== cF ? cF : QF,
                KF = void 0 !== cF ? (0, Mu.c)(GF, cF) : YF;
              jF(GF, KF) && null !== IF && HF(FF, GF, cF);
              let sF = iF.redDotInfo;
              sF.itemHasRedDot(mF, FF) && (sF.updateItemRedDot(mF, FF, !1), sF = sF.shallowCopy()), PF({
                redDotInfo: sF
              })
            };
          return GF.hyperRankOffer && !GF.userInput ? (0, kF.jsx)(Pu.d, {
            title: JF,
            buttonText: GF.buyButtonText,
            onClick: () => {
              SF()
            }
          }, AF) : (0, kF.jsxs)("div", {
            className: uF()("ShopItem", {
              ShopItemNoInput: !GF.userInput,
              ShopItemNoInputCanBuy: !GF.userInput && zF,
              ShopItemNoInputSelected: GF.isSelected,
              ShopItemEnchant: !!BF
            }),
            "data-pad-focusable": !GF.userInput || void 0,
            "data-pad-unavailable": !GF.userInput && !zF || void 0,
            "data-pad-repeat": null !== (sF = (0, Xu.b)(GF)) && void 0 !== sF ? sF : void 0,
            "data-pad-repeat-wait": iF.awaitingPurchase || void 0,
            onClick: () => {
              if (BF && DF.current) {
                if (MF !== AF) return void eF(AF);
                eF(null)
              }
              GF.userInput || SF()
            },
            onPointerDown: FF => {
              BF && (DF.current = (0, Du.v)(FF))
            },
            onPointerEnter: FF => {
              BF && !(0, Du.v)(FF) && eF(AF)
            },
            onPointerLeave: FF => {
              BF && !(0, Du.v)(FF) && eF((FF => FF === AF ? null : FF))
            },
            style: {
              zIndex: Object.keys(iF.shopInfo[mF].items).length - cF
            },
            children: [iF.redDotInfo.itemHasRedDot(mF, FF) && (0, kF.jsx)(oF.d, {
              top: "-6px",
              right: "-6px"
            }), GF.badge && (0, kF.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, kF.jsx)("div", {
                className: uF()("ShopBadgeMain", GF.badge.type),
                children: (0, kF.jsx)(qu.d, {
                  text: GF.badge.text
                })
              })
            }), (0, kF.jsx)("div", {
              className: "ShopItemLeft",
              children: GF.image && (0, kF.jsx)(xu, {
                item: GF,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, kF.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, kF.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, kF.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, kF.jsx)(qu.d, {
                    text: JF
                  })
                }), (0, kF.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, kF.jsx)(qu.d, {
                    text: GF.description
                  })
                })]
              }), GF.userInput && (0, kF.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: FF => {
                  FF.stopPropagation()
                },
                children: [(0, kF.jsx)(Yo, {
                  item: GF,
                  currInput: QF,
                  updateInput: cF => {
                    ((FF, cF, IF) => {
                      const KF = io(FF, cF),
                        sF = {
                          ...iF.userInputsPerItem
                        };
                      sF[KF] = IF, PF({
                        userInputsPerItem: sF
                      })
                    })(mF, FF, cF)
                  },
                  onSubmit: FF => {
                    SF(FF)
                  }
                }), ("dropdown" !== GF.userInput.type || !GF.userInput.autoSubmit) && (0, kF.jsx)(rF.e, {
                  className: "ItemCostButton",
                  disabled: !zF && null !== QF,
                  onClick: () => {
                    SF()
                  },
                  children: (0, kF.jsx)(Qo, {
                    item: GF,
                    cost: YF,
                    currencyAmounts: iF.currencyAmounts
                  })
                })]
              })]
            }), !GF.userInput && (0, kF.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, kF.jsx)(Qo, {
                item: GF,
                cost: YF,
                currencyAmounts: iF.currencyAmounts
              })
            }), BF && MF === AF && (0, kF.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, kF.jsx)(qu.d, {
                text: JF
              }), (0, kF.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, kF.jsx)(qu.d, {
                  text: (0, eu.c)("", BF.enchantments, BF.enchantmentData)
                })
              })]
            })]
          }, AF)
        },
        wF = function(FF) {
          for (const cF in FF)
            if (FF[cF].smp) return !0;
          return !1
        }(iF.shopInfo),
        EF = Ki(iF.shopInfo, mF),
        gF = function(FF, cF) {
          var IF;
          return !!cF && !(null === (IF = FF[cF]) || void 0 === IF || !IF.loadout)
        }(iF.shopInfo, mF),
        WF = () => {
          (0, lu.f)({
            page: (0, lu.b)(),
            source: "shop"
          })
        },
        vF = (0, ab.p)(iF.shopInfo),
        Fc = vF && cF,
        cc = () => {
          var FF, IF;
          return (0, kF.jsxs)(kF.Fragment, {
            children: [(null === (FF = iF.shopInfo[mF]) || void 0 === FF ? void 0 : FF.description) && (0, kF.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, kF.jsx)(qu.d, {
                text: iF.shopInfo[mF].description
              })
            }), cF && (0, kF.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Hu.p)(null === (IF = iF.shopInfo[mF]) || void 0 === IF ? void 0 : IF.items).map(((FF, cF) => NF(FF, cF)))
            })]
          })
        },
        Ic = (0, kF.jsx)("div", {
          className: uF()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== iF.onBoughtInfo
          }),
          children: (0, kF.jsx)(qu.d, {
            text: GF.current
          })
        });
      return (0, kF.jsxs)(pu.d, {
        className: uF()("Menu ShopBody", {
          ShopBodyBedwars: Fc
        }),
        show: cF,
        children: [Fc && iF.shopInfo[mF] && (0, kF.jsx)(so, {
          shopInfo: iF.shopInfo,
          selectedCategoryKey: mF,
          selectCategory: UF,
          buy: HF,
          canAfford: jF,
          currencyAmounts: iF.currencyAmounts,
          awaitingPurchase: iF.awaitingPurchase,
          message: Ic,
          renderCategoryRows: cc,
          manageLobby: AF ? WF : null
        }), 0 !== Object.keys(iF.shopInfo).length && !vF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, kF.jsx)(YF, {
              items: ib(iF.shopInfo).map((FF => {
                var cF;
                return FF === sb ? {
                  id: FF,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: FF,
                  title: null !== (cF = iF.shopInfo[FF].customTitle) && void 0 !== cF ? cF : FF,
                  redDot: iF.redDotInfo.categoryHasRedDot(FF)
                }
              })),
              link: AF ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: WF
              } : void 0,
              selectedItemId: gF ? sb : mF,
              onClick: FF => {
                FF !== sb ? UF(FF) : gF || UF(Ab(iF.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Xu.d)(mF)
            }), (0, kF.jsx)("div", {
              className: "MenuSideBarFooter",
              children: iF.currencyAmounts && Object.keys(iF.currencyAmounts).map((FF => {
                const IF = iF.currencyAmounts[FF];
                return IF.hidden ? null : (0, kF.jsx)(Ao, {
                  currency: FF,
                  info: IF,
                  smaller: LF,
                  show: cF
                }, FF)
              }))
            })]
          }), (0, kF.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [wF && (0, kF.jsx)(cb, {
              show: cF,
              shopInfo: iF.shopInfo,
              selectedCategoryKey: mF,
              buy: (FF, cF, IF) => {
                HF(FF, cF, IF)
              },
              canAfford: jF,
              message: iF.onBoughtInfo
            }), gF && cF && (0, kF.jsxs)(kF.Fragment, {
              children: [Ic, (0, kF.jsx)(Rb, {
                shopInfo: iF.shopInfo,
                selectedCategoryKey: mF,
                selectCategory: UF,
                buy: HF,
                canAfford: jF,
                currencyAmounts: iF.currencyAmounts
              })]
            }), null === EF && !gF && (0, kF.jsxs)(kF.Fragment, {
              children: [Ic, (0, kF.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, kF.jsx)("div", {
                  className: "ShopItemsInner",
                  children: cc()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Qo(FF) {
      let {
        item: cF,
        cost: IF,
        currencyAmounts: KF
      } = FF;
      const sF = !isNaN(IF) && 0 !== IF && (0, Hu.k)(KF, cF.currency);
      let AF = null;
      return cF.buyButtonText ? AF = cF.buyButtonText : sF ? (AF = IF, cF.sell && (AF = -1 * IF), AF = AF.toString()) : 0 === IF ? AF = "Free" : cF.isRewardedAd && (AF = "Watch ad"), (0, ZI.y)(AF) || " " === AF ? null : (0, kF.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [sF && (0, kF.jsx)("div", {
          style: {
            color: KF[cF.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, kF.jsx)(zb, {
            iconName: KF[cF.currency].icon
          })
        }), (0, kF.jsx)("div", {
          className: "BuyItemCost",
          children: (0, kF.jsx)(qu.d, {
            text: AF
          })
        })]
      })
    }

    function Yo(FF) {
      let {
        item: cF,
        currInput: IF,
        updateInput: sF,
        onSubmit: AF
      } = FF;
      const {
        t: uF
      } = (0, bF.F)(), iF = (0, KF.useRef)(null);
      if ((0, KF.useEffect)((() => {
          const FF = iF.current;
          FF && FF.value !== IF && document.activeElement !== FF && (FF.value = null !== IF && void 0 !== IF ? IF : "")
        }), [IF]), !cF.userInput) return null;
      let oF = cF.userInput;
      if (RF.featureFlags.sanitizeShopInput && "text" === cF.userInput.type && (oF = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === oF.type || "number" === oF.type) {
        var rF, GF;
        console.assert(void 0 !== IF, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(cF)}`);
        const FF = "text" === oF.type && oF.wordCharsOnly;
        return (0, kF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, kF.jsx)(eF.b, {
            className: "ShopItemUserInputText",
            placeholderText: uF(oF.placeholderText),
            defaultValue: IF,
            domRef: iF,
            onValueChange: (cF, IF) => {
              !0 === FF && (cF = (0, vs.hb)(cF)), iF.current.value = cF, sF(cF)
            },
            onEnter: AF,
            type: oF.type
          }, (null !== (rF = oF.initialValue) && void 0 !== rF ? rF : "") + (null !== (GF = oF.placeholderText) && void 0 !== GF ? GF : ""))
        })
      }
      if ("dropdown" === oF.type) {
        console.assert(void 0 !== IF, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(cF)}`);
        const FF = oF.autoSubmit;
        return (0, kF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, kF.jsx)(oI.e, {
            revealOnOpen: !0,
            options: oF.dropdownOptions.map((FF => (0, Mu.d)(FF))),
            value: IF,
            onChange: cF => {
              let {
                value: IF
              } = cF;
              sF(IF), FF && AF(IF)
            }
          })
        })
      }
      return "player" === oF.type ? (0, kF.jsx)(zo, {
        userInput: oF,
        currInput: IF,
        updateInput: sF
      }) : "color" === oF.type ? (0, kF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, kF.jsx)("input", {
          type: "color",
          value: IF,
          onChange: FF => {
            sF(FF.target.value)
          }
        })
      }) : null
    }

    function zo(FF) {
      let {
        userInput: cF,
        currInput: IF,
        updateInput: KF
      } = FF;
      const sF = (0, GI.h)("players"),
        AF = (0, GI.h)("hiddenPlayerNames"),
        uF = (0, Mu.h)(sF.ids, sF.localId, cF);
      return (0, kF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, kF.jsx)(oI.e, {
          revealOnOpen: !0,
          options: uF.map((FF => {
            const {
              name: cF
            } = sF.byId[FF];
            return {
              value: FF,
              label: null === cF ? "" : (0, Tu.g)(cF, AF)
            }
          })),
          value: IF,
          onChange: FF => {
            let {
              value: cF
            } = FF;
            KF(cF)
          }
        })
      })
    }

    function Bo(FF) {
      let {
        ids: cF
      } = FF;
      return cF
    }

    function Jo(FF) {
      let {
        localId: cF
      } = FF;
      return cF
    }
    var So = IF(1905);
    const Vo = (0, IF(1661).i)((FF => FF.PadLobbyShortcuts)),
      to = (0, KF.lazy)((() => Promise.resolve().then((() => IF(6026))).then((FF => ({
        default: FF.Lobbyleaderboard
      }))))),
      Ro = (0, KF.lazy)((() => IF.e(283).then((() => IF(44441))).then((FF => ({
        default: FF.LobbyManageView
      })))));

    function po(FF) {
      let {
        show: cF
      } = FF;
      return cF ? (0, kF.jsx)(fo, {}) : null
    }

    function fo() {
      const FF = (0, yu.d)();
      return (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(Vo, {}), (0, kF.jsxs)(KF.Suspense, {
          fallback: (0, kF.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, kF.jsx)(DF.b, {})
          }),
          children: [FF && (0, kF.jsx)(Ro, {
            leaderboard: (0, kF.jsx)(to, {})
          }), !FF && (0, kF.jsx)(to, {})]
        })]
      })
    }
    var Mo = IF(1821),
      eo = IF(3633),
      Do = IF(4763),
      Lo = IF(1716),
      Co = IF(4706),
      xo = IF(4718),
      ao = IF(4820),
      qo = IF(3470);
    const Po = "storeRecentGiftRecipients",
      To = new Map;

    function Xo() {
      try {
        const FF = CI.g.getItem(Po);
        return Array.isArray(FF) ? FF.filter((FF => "string" === typeof(null === FF || void 0 === FF ? void 0 : FF.name) && FF.name.length > 0)).map((FF => ({
          name: FF.name,
          cosmetics: FF.cosmetics && "object" === typeof FF.cosmetics ? FF.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function yo(FF, cF) {
      var IF;
      const [sF, AF] = (0, KF.useState)(""), [uF, iF] = (0, KF.useState)("search"), [bF, oF] = (0, KF.useState)(null), [rF, GF] = (0, KF.useState)(null), kF = (0, KF.useRef)(null), QF = (0, KF.useRef)(null);
      (0, KF.useEffect)((() => () => {
        kF.current && clearTimeout(kF.current)
      }), []), (0, KF.useEffect)((() => {
        cF || BF()
      }), [cF]);
      const YF = null !== (IF = null === bF || void 0 === bF ? void 0 : bF.name) && void 0 !== IF ? IF : null;

      function zF() {
        kF.current && (clearTimeout(kF.current), kF.current = null)
      }

      function BF() {
        zF(), AF(""), iF("search"), oF(null)
      }(0, KF.useEffect)((() => {
        if (null === YF || FF === TF.NULL_USER_CONTEXT) return;
        const cF = YF.toLowerCase();
        if (cF === FF.getPlayerName().toLowerCase()) return void GF({
          name: YF,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const IF = To.get(cF);
        if (IF) return void GF({
          name: YF,
          result: IF
        });
        let KF = !1;
        return async function(FF, cF) {
          try {
            const IF = await (0, TF.postJsonWithMetricsCookiesAndJsonResponse)(`${nc.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: cF
            }, {
              retries: 1
            }, FF.getMetricsCookies());
            if ("boolean" !== typeof(null === IF || void 0 === IF ? void 0 : IF.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(IF)}`);
            return IF
          } catch (IF) {
            return console.error("Failed to look up gift recipient:", IF), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(FF, YF).catch((FF => (console.error("Gift recipient lookup failed:", FF), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((FF => {
          !0 !== FF.giftRecipientFound && "store:giftRecipientLookupFailed" === FF.giftRecipientError || To.set(cF, FF), KF || GF({
            name: YF,
            result: FF
          })
        })), () => {
          KF = !0
        }
      }), [YF, FF]);
      const JF = (0, KF.useMemo)((() => {
        const FF = sF.trim();
        if (!FF) return {
          status: "none"
        };
        if (!bF || bF.name !== FF || (null === rF || void 0 === rF ? void 0 : rF.name) !== bF.name) return {
          status: "pending",
          name: FF
        };
        const cF = rF.result;
        return !1 === cF.giftRecipientFound ? {
          status: "error",
          name: bF.name,
          error: cF.giftRecipientError
        } : {
          status: "found",
          name: cF.giftRecipientName,
          ownedPacks: cF.giftRecipientOwnedPacks,
          hasSuperRank: cF.giftRecipientHasSuperRank,
          isSubscriber: cF.giftRecipientIsSubscriber
        }
      }), [sF, bF, rF]);
      (0, KF.useEffect)((() => {
        "found" === JF.status && "typed" === (null === bF || void 0 === bF ? void 0 : bF.source) && QF.current !== JF.name && (QF.current = JF.name, (0, lc.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [JF, bF]);
      const SF = (null === rF || void 0 === rF ? void 0 : rF.name) === (null === bF || void 0 === bF ? void 0 : bF.name) ? null === rF || void 0 === rF ? void 0 : rF.result : null,
        VF = !0 === (null === SF || void 0 === SF ? void 0 : SF.giftRecipientFound) ? SF.giftRecipientCosmetics : null;
      return {
        query: sF,
        via: uF,
        recipient: JF,
        recipientCosmetics: VF,
        type: function(FF) {
          AF(FF), iF("search"), zF();
          const cF = FF.trim();
          cF ? kF.current = setTimeout((() => {
            oF({
              name: cF,
              source: "typed"
            })
          }), 400) : oF(null)
        },
        choose: function(FF, cF) {
          zF(), AF(FF), iF("typed" === cF ? "search" : "prefilled" === cF ? "prefilled" : "suggestion"), oF({
            name: FF,
            source: cF
          }), "typed" !== cF && "prefilled" !== cF && (0, lc.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: cF
          })
        },
        clear: BF,
        recordGift: function(FF, cF) {
          ! function(FF) {
            To.delete(FF.toLowerCase())
          }(FF), GF((IF => {
            if (!IF || IF.name.toLowerCase() !== FF.toLowerCase() || !0 !== IF.result.giftRecipientFound || "superRank" === cF) return IF;
            const KF = IF.result.giftRecipientOwnedPacks;
            return {
              ...IF,
              result: {
                ...IF.result,
                giftRecipientOwnedPacks: KF.includes(cF) ? KF : [...KF, cF]
              }
            }
          }))
        }
      }
    }
    var Ho = IF(3465),
      Oo = IF(6036),
      Uo = IF(907),
      ho = IF(4285);
    const mo = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var no = IF(3377),
      Zo = IF(718),
      jo = IF(4312),
      No = IF(3675),
      wo = IF(4070);

    function Eo(FF) {
      let {
        className: cF,
        placeholderText: IF,
        giftRecipient: sF,
        inputRef: AF,
        text: uF
      } = FF;
      return (0, KF.useEffect)((() => {
        AF.current && AF.current.value !== uF && (AF.current.value = uF)
      }), [AF, uF]), (0, kF.jsx)(eF.b, {
        className: cF,
        domRef: AF,
        placeholderText: IF,
        defaultValue: uF,
        maxLength: OF.g,
        onValueChange: FF => {
          "gift" !== (0, qo.q)(sF.query) && FF.trim() && (0, lc.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), sF.type(FF)
        },
        onEnter: () => {
          var FF;
          const cF = null === (FF = AF.current) || void 0 === FF ? void 0 : FF.value.trim();
          cF && sF.choose(cF, "typed")
        },
        blurOnEnter: !0
      })
    }

    function go(FF) {
      let {
        cosmetics: cF
      } = FF;
      return (0, kF.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, kF.jsx)(No.b, {
          cosmetics: cF
        })
      })
    }

    function Wo(FF, cF) {
      var IF, KF;
      const sF = null !== (IF = FF.friend) && void 0 !== IF ? IF : {
        isError: !1,
        name: FF.name,
        ranks: [],
        cosmetics: null !== (KF = FF.cosmetics) && void 0 !== KF ? KF : {},
        nameColour: Zo.e,
        location: {
          status: "noGamePlayed"
        }
      };
      return cF ? {
        ...sF,
        cosmetics: cF
      } : sF
    }

    function vo(FF) {
      let {
        pending: cF
      } = FF;
      return (0, kF.jsx)("span", {
        className: "StoreRecipientLoader",
        children: cF && (0, kF.jsx)(DF.b, {})
      })
    }

    function Fr(FF) {
      var cF;
      let {
        selfName: IF,
        giftRecipient: sF,
        suggestionsVersion: AF,
        pulseSignal: oF,
        disabled: GF
      } = FF;
      const {
        t: QF
      } = (0, bF.F)(), YF = (0, tc.o)(), zF = (0, KF.useRef)(null), BF = (0, KF.useRef)(null), JF = (0, jo.e)(((FF, cF) => {
        cF.scrollLeft -= FF
      }), {
        mouseOnly: !0
      }), {
        query: SF,
        via: VF,
        recipient: tF,
        recipientCosmetics: pF
      } = sF, fF = (0, qo.q)(SF), MF = (0, KF.useMemo)((() => {
        const FF = RF.featureFlags.useSocialFeatures ? YF.friends.filter((FF => !FF.isError)) : [];
        return (0, qo.k)({
          onlineFriends: (0, tc.i)(FF),
          recentRecipients: Xo(),
          friends: FF,
          selfName: IF,
          max: 8
        })
      }), [YF.friends, IF, AF]), eF = SF.trim().toLowerCase(), DF = "search" !== VF && eF ? MF.find((FF => FF.name.toLowerCase() === eF)) : void 0, LF = DF && "prefilled" === VF ? [DF, ...MF.filter((FF => FF !== DF))] : MF, CF = "" !== eF && !DF, xF = CF ? SF : "", aF = LF.length > 0;
      (0, KF.useEffect)((() => {
        zF.current && (zF.current.disabled = GF)
      }), [GF, oF]);
      const qF = (0, KF.useRef)(0);

      function PF() {
        "self" !== fF && (0, lc.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), sF.clear()
      }

      function TF(FF) {
        var cF, IF;
        if (GF) return;
        if (" " === FF.key || "Enter" === FF.key) return FF.preventDefault(), void FF.currentTarget.click();
        const KF = Array.from(null !== (cF = null === (IF = BF.current) || void 0 === IF ? void 0 : IF.querySelectorAll("[role=radio]")) && void 0 !== cF ? cF : []),
          sF = KF.indexOf(FF.currentTarget);
        let AF;
        "ArrowRight" === FF.key || "ArrowDown" === FF.key ? AF = KF[(sF + 1) % KF.length] : "ArrowLeft" === FF.key || "ArrowUp" === FF.key ? AF = KF[(sF - 1 + KF.length) % KF.length] : "Home" === FF.key ? AF = KF[0] : "End" === FF.key && (AF = KF[KF.length - 1]), AF && (FF.preventDefault(), AF.focus(), AF.click())
      }(0, KF.useEffect)((() => {
        var FF;
        oF > qF.current && !GF && (qF.current = oF, null === (FF = zF.current) || void 0 === FF || FF.focus())
      }), [oF, GF]);
      const dF = "self" === fF,
        XF = null !== (cF = null === DF || void 0 === DF ? void 0 : DF.name) && void 0 !== cF ? cF : null,
        yF = "error" === tF.status ? tF.error : null,
        lF = "store:giftRecipientLookupFailed" === yF;
      return (0, kF.jsxs)("div", {
        className: uF()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: GF,
          StoreRecipientStripNoChips: !aF
        }),
        children: [(0, kF.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: QF("store:buyingFor")
        }), (0, kF.jsxs)("div", {
          ref: BF,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": QF("store:whoIsItFor"),
          children: [(0, kF.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": dF,
            tabIndex: GF || !dF && null !== XF ? -1 : 0,
            className: uF()("StoreRecipientMe", {
              StoreRecipientChecked: dF
            }),
            onClick: () => {
              GF || PF()
            },
            onKeyDown: TF,
            children: [(0, kF.jsx)(iF.b, {
              name: "user"
            }), " ", QF("store:me")]
          }), aF && (0, kF.jsx)("div", {
            className: "StoreRecipientChips",
            ...JF,
            children: LF.map((FF => {
              const cF = FF === DF;
              return (0, kF.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": cF,
                tabIndex: !GF && cF ? 0 : -1,
                title: FF.name,
                className: uF()("StoreRecipientChip", {
                  StoreRecipientChecked: cF
                }),
                onClick: () => {
                  GF || function(FF) {
                    "gift" !== fF && (0, lc.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), sF.choose(FF.name, FF.kind)
                  }(FF)
                },
                onKeyDown: TF,
                children: (0, kF.jsx)(wo.f, {
                  playerSocialPreview: Wo(FF, cF ? pF : null),
                  opensProfileCard: !1,
                  isFriend: null !== FF.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== FF.friend,
                  status: null === FF.friend ? null : void 0,
                  trailing: cF ? (0, kF.jsx)(vo, {
                    pending: "pending" === tF.status
                  }) : void 0
                })
              }, FF.name)
            }))
          })]
        }), (0, kF.jsxs)("div", {
          className: uF()("StoreRecipientSearch", {
            StoreRecipientChecked: CF,
            StoreRecipientSearchPulse: oF > 0 && !CF,
            StoreRecipientSearchError: null !== yF && !lF
          }),
          onClick: () => {
            var FF;
            null === (FF = zF.current) || void 0 === FF || FF.focus()
          },
          children: [CF && "found" === tF.status && pF && (0, kF.jsx)(go, {
            cosmetics: pF
          }), !(CF && "found" === tF.status && pF) && (0, kF.jsx)(iF.b, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, kF.jsx)(Eo, {
            className: "StoreRecipientSearchInput",
            placeholderText: QF("store:searchName"),
            giftRecipient: sF,
            inputRef: zF,
            text: xF
          }), CF && (0, kF.jsx)(vo, {
            pending: "pending" === tF.status
          }), CF && (0, kF.jsx)("div", {
            ...(0, rF.Y)({
              disabled: GF
            }),
            "aria-label": QF("store:clearRecipient"),
            title: QF("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: FF => {
              FF.stopPropagation(), GF || PF()
            },
            children: (0, kF.jsx)(iF.b, {
              name: "xmark"
            })
          })]
        }, oF), yF && (0, kF.jsx)("div", {
          className: uF()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: lF
          }),
          role: "status",
          children: QF(yF)
        })]
      })
    }
    var cr = IF(11266),
      Ir = IF(1829),
      Kr = IF(5384),
      sr = IF(4921),
      Ar = IF(4280);

    function ur(FF) {
      let {
        wearer: cF
      } = FF;
      return (0, kF.jsx)(Ar.e, {
        className: "HyperRankShowcase",
        wearer: cF,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var ir = IF(11263),
      br = IF(3404);
    const or = IF.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function rr() {
      (0, br.g)(or, {
        lowPriority: !1
      })
    }

    function Gr() {
      const {
        t: FF
      } = (0, bF.F)(), [cF, IF] = (0, KF.useState)("starting"), sF = (0, KF.useRef)(null), AF = (0, pI.c)(), uF = (0, KF.useRef)(null), oF = (0, KF.useCallback)((() => {
        const FF = sF.current;
        null !== FF.error && FF.load();
        const cF = FF.play();
        uF.current = cF, cF.catch((FF => {
          (0, Kr.c)("Failed to play Super Rank video", FF), AF.current && uF.current === cF && IF("failed")
        }))
      }), [AF]);
      return (0, KF.useEffect)((() => {
        const FF = sF.current;
        let cF;

        function IF() {
          clearTimeout(cF), cF = setTimeout(oF, 3e3)
        }
        return oF(), FF.addEventListener("ended", IF), () => {
          clearTimeout(cF), FF.removeEventListener("ended", IF)
        }
      }), [oF]), (0, kF.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, kF.jsx)("video", {
          ref: sF,
          src: `${nc.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: or,
          muted: !0,
          playsInline: !0,
          controls: "playing" === cF,
          onPlaying: () => {
            IF("playing")
          },
          onError: () => {
            IF("failed")
          }
        }), ("failed" === cF || "loading" === cF) && (0, kF.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, kF.jsx)(rF.e, {
            ariaLabel: FF("general:play"),
            loading: "loading" === cF,
            onClick: () => {
              IF("loading"), oF()
            },
            touchPressOn: "pointerup",
            children: (0, kF.jsx)(iF.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function kr(FF) {
      let {
        tierId: cF,
        wearer: IF,
        onBack: KF,
        cta: sF,
        recipient: AF,
        afterCta: iF
      } = FF;
      const {
        t: oF
      } = (0, bF.F)(), GF = "hyper" === (0, NF.r)(cF).look;
      return (0, kF.jsxs)("div", {
        className: uF()("StoreSuperRankDetail", {
          StoreHyperRankDetail: GF
        }),
        children: [(0, kF.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, kF.jsx)(rF.d, {
            className: "StoreDetailBackButton",
            onClick: KF,
            padBack: !0,
            children: oF("general:back")
          }), (0, kF.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, kF.jsx)(NF.g, {
              tierId: cF
            })
          }), AF]
        }), (0, kF.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [GF && (0, kF.jsx)(ur, {
            wearer: IF
          }), !GF && (0, kF.jsx)(Gr, {}), (0, kF.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [GF && (0, kF.jsx)(ir.c, {}), !GF && (0, kF.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, kF.jsx)(sr.e, {
                tierId: cF
              })
            }), (0, kF.jsxs)("div", {
              className: "StoreTileActions",
              children: [sF, iF]
            })]
          })]
        })]
      })
    }
    var Qr = IF(11253);

    function Yr() {
      const {
        t: FF
      } = (0, bF.F)();
      return (0, kF.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, kF.jsxs)("li", {
          children: [(0, kF.jsx)(iF.b, {
            name: "check"
          }), (0, kF.jsx)(cr.h, {
            text: FF("store:colourfulNames")
          })]
        }), (0, kF.jsxs)("li", {
          children: [(0, kF.jsx)(iF.b, {
            name: "check"
          }), FF("store:perkCapes")]
        }), (0, kF.jsxs)("li", {
          children: [(0, kF.jsx)(iF.b, {
            name: "check"
          }), FF("store:perkNoAdverts")]
        }), (0, kF.jsxs)("li", {
          children: [(0, kF.jsx)(iF.b, {
            name: "check"
          }), FF("store:perkFriends", {
            count: (0, Xc.d)(["super"])
          })]
        })]
      })
    }

    function zr(FF, cF) {
      return 1 === cF ? FF("store:oneDayLeft") : FF("store:daysLeft", {
        days: cF
      })
    }

    function Br(FF) {
      let {
        daysLeft: cF,
        totalDays: IF,
        urgent: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), AF = IF > 0 ? Math.min(1, Math.max(.03, cF / IF)) : 1;
      return (0, kF.jsxs)("div", {
        className: uF()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: KF
        }),
        children: [(0, kF.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: zr(sF, cF)
        }), (0, kF.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, kF.jsx)("i", {
            style: {
              width: 100 * AF + "%"
            }
          })
        })]
      })
    }

    function Jr(FF) {
      var cF;
      let {
        state: IF,
        urgent: sF,
        daysLeft: AF,
        totalDays: iF,
        recipientHasSuperRank: oF,
        busy: rF,
        highlight: GF,
        onOpen: QF,
        onAct: YF,
        onNeedRecipient: zF,
        wearer: BF,
        live: JF
      } = FF;
      const {
        t: SF
      } = (0, bF.F)(), VF = Date.now(), tF = (0, NF.x)(VF), pF = "hyper" === tF.look, fF = pF ? void 0 : rr, MF = (0, cr.o)(IF), eF = (0, NF.y)(VF), {
        days: DF
      } = eF.product, LF = SF("store:recipientHasSuperRank", {
        giftDays: DF
      }), CF = null === (cF = dc("subscribed" === IF)) || void 0 === cF ? void 0 : cF.text, xF = pF && !MF && "subscribed" !== IF && "pending" !== IF && (0, bc.subscriptionsSold)() && !(0, RF.isMobileApp)(), [aF, qF] = (0, KF.useState)(!0);
      return (0, kF.jsxs)("div", {
        className: uF()("StoreTile StoreSuperRankTile", {
          StoreTileGift: MF,
          StoreSuperRankTileUrgent: "recharge" === IF && sF,
          StoreSuperRankTileWithChip: oF,
          StoreSuperRankTileGiftReady: "gift" === IF,
          StoreHyperRankTile: pF
        }),
        ...(0, cr.l)(SF(tF.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: fF,
        onFocus: fF,
        onClick: QF,
        children: [pF && (0, kF.jsx)(Ar.e, {
          className: "StoreHyperRankTileStage",
          wearer: BF,
          active: JF,
          turnable: !0
        }), !pF && (0, kF.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${tF.artUrl})`
          }
        }), MF && (0, kF.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, kF.jsxs)("div", {
          className: "StoreTileContent",
          children: [oF && (0, kF.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: LF,
            children: LF
          }), (0, kF.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, kF.jsx)(NF.g, {
              tierId: (0, wF.m)(VF).id
            })
          }), MF && (0, kF.jsx)("div", {
            className: "StoreTilePitch",
            children: SF("store:giftPitch", {
              days: DF
            })
          }), "recharge" === IF && (0, kF.jsx)(Br, {
            daysLeft: AF,
            totalDays: iF,
            urgent: sF
          }), CF && (0, kF.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, kF.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: CF
            })
          }), pF && (0, kF.jsx)(ir.e, {}), !pF && (0, kF.jsx)(Yr, {}), (0, kF.jsxs)("div", {
            className: "StoreTileActions",
            children: [xF && (0, kF.jsx)(Qr.c, {
              onOfferedChange: qF
            }), (0, Ir.e)(eF.product.tierId, VF) && (0, kF.jsx)(cr.i, {
              state: IF,
              item: "superRank",
              price: eF.price,
              busy: rF,
              highlight: GF,
              secondary: xF && aF,
              onAct: YF,
              onNeedRecipient: zF
            }), "needsRecipient" === IF && (0, kF.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: SF("store:pickRecipientFirst")
            }), "recharge" === IF && sF && (0, kF.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === AF ? SF("store:endsInOneDay") : SF("store:endsInDays", {
                days: AF
              })
            })]
          })]
        })]
      })
    }
    var Sr = IF(1813),
      Vr = IF(1728),
      tr = IF(4320),
      Rr = IF(5376);

    function pr() {
      return (0, kF.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var fr = IF(1725),
      Mr = IF(1826),
      er = IF(36535),
      Dr = IF(4084);

    function Lr(FF) {
      let {
        character: cF,
        drawn: IF,
        onDrawn: sF
      } = FF;
      const AF = (0, KF.useRef)(null),
        iF = (0, er.f)(cF);
      return (0, kF.jsx)("div", {
        className: uF()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: IF
        }),
        children: (0, kF.jsx)(KF.Suspense, {
          fallback: null,
          children: (0, kF.jsx)(Dr.c, {
            ref: AF,
            framing: "store",
            turntableFromYaw: IF ? iF.yaw : null,
            onReady: () => {
              var FF, IF;
              null === (FF = AF.current) || void 0 === FF || FF.setOrbit(iF), null === (IF = AF.current) || void 0 === IF || IF.setAllCosmetics(Mr.c[cF].cosmetics)
            },
            onDrawn: sF
          })
        })
      })
    }
    var Cr = IF(4893),
      xr = IF(4832),
      ar = IF(4835);
    const qr = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Pr = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Tr(FF) {
      var cF;
      let {
        tile: IF,
        design: sF,
        seasonPass: AF,
        canGoLive: oF,
        live: rF,
        busy: GF,
        highlight: QF,
        onLiveStart: YF,
        onLiveEnd: zF,
        onOpen: BF,
        onAct: JF,
        onNeedRecipient: SF
      } = FF;
      const {
        t: VF
      } = (0, bF.F)(), {
        pack: tF,
        state: RF
      } = IF, pF = Mo.c[tF], fF = (0, Mo.f)(tF), MF = (0, no.o)(tF), eF = Co.h[MF], DF = Pr.has(MF), {
        tier: LF
      } = pF, CF = (0, ar.e)(tF), xF = "legendary" === LF || "mythic" === LF || "ultra" === LF, aF = (0, KF.useRef)(null);
      (0, fr.e)(aF, "epic" === LF || xF || DF);
      const [qF, PF] = (0, KF.useState)(!1);
      return !rF && qF && PF(!1), (0, kF.jsxs)("div", {
        ref: aF,
        className: uF()("StoreCharacterCard", `StoreCharacterCard${sF}`, qr[LF], {
          StoreCharacterCardOwned: "owned" === RF || "recipientOwns" === RF,
          StoreCharacterCardGift: (0, cr.o)(RF),
          StoreCharacterCardItem: void 0 === fF
        }),
        onPointerMove: FF => {
          "mouse" !== FF.pointerType || 0 === FF.movementX && 0 === FF.movementY || !oF || rF || void 0 === fF || YF()
        },
        onPointerLeave: zF,
        children: [(0, kF.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: eF && (0, kF.jsx)(eF, {
            simple: !0
          })
        }), xF && (0, kF.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, kF.jsxs)(HF.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Sr.e)({
            kind: "pack",
            pack: tF
          }, Date.now()),
          "data-store-item": tF,
          onClick: FF => {
            (0, Vr.c)(FF) && (FF.preventDefault(), BF())
          },
          children: [(0, kF.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, kF.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, kF.jsx)("div", {
              className: uF()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: qF
              }),
              style: {
                backgroundImage: `url(${(0,no.w)(tF)})`
              }
            }), rF && void 0 !== fF && (0, kF.jsx)(Lr, {
              character: fF,
              drawn: qF,
              onDrawn: () => {
                PF(!0)
              }
            })]
          }), (0, kF.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (cF = pF.displayName) && void 0 !== cF ? cF : tF
          }), (0, kF.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, kF.jsx)(Cr.c, {
              tier: LF
            }), CF && (0, kF.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, kF.jsx)(iF.b, {
                name: "film"
              }), VF("packPerks:badgeAnimated")]
            }), null !== AF && (0, tr.G)(AF, tF) && (0, kF.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: VF("store:inBlockPass", {
                emoji: AF.emoji
              })
            })]
          })]
        }), (0, kF.jsx)("div", {
          className: "StoreCharacterScrim"
        }), DF && (0, kF.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, kF.jsx)(pr, {})
        }), (0, kF.jsx)(xr.e, {
          pack: tF,
          iconOnly: !0,
          className: uF()({
            PackAnimatedBadgeBelowOwned: "owned" === RF
          })
        }), "owned" === RF && (0, kF.jsx)("span", {
          className: "StoreCharacterOwned",
          title: VF("general:owned"),
          "aria-label": VF("general:owned"),
          children: (0, kF.jsx)(iF.b, {
            name: "check"
          })
        }), (0, kF.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, kF.jsx)(cr.i, {
            state: RF,
            item: tF,
            price: (0, eo.f)(tF),
            busy: GF,
            highlight: QF,
            onAct: JF,
            onNeedRecipient: SF
          })
        })]
      })
    }

    function dr(FF) {
      let {
        tiles: cF,
        busy: IF,
        highlightItem: sF,
        onOpen: AF,
        onAct: uF,
        onNeedRecipient: iF,
        livePack: bF,
        setLivePack: oF
      } = FF;
      const rF = (0, Rr.o)("storeCharacterCardFoil"),
        GF = (0, Rr.o)("storeCharacterCardSpotlight"),
        QF = rF ? "Foil" : GF ? "Spotlight" : "Showcase",
        [YF] = (0, KF.useState)(ho.l),
        zF = (0, ru.f)(Date.now());
      return (0, kF.jsx)("div", {
        className: "StoreCharacterGrid",
        children: cF.map((FF => (0, kF.jsx)(Tr, {
          tile: FF,
          design: QF,
          seasonPass: zF,
          canGoLive: !YF,
          live: bF === FF.pack,
          busy: IF,
          highlight: sF === FF.pack,
          onLiveStart: () => {
            oF(FF.pack)
          },
          onLiveEnd: () => {
            oF((cF => cF === FF.pack ? null : cF))
          },
          onOpen: () => {
            AF(FF.pack)
          },
          onAct: () => {
            uF(FF.pack)
          },
          onNeedRecipient: iF
        }, FF.pack)))
      })
    }
    var Xr = IF(36549);

    function yr(FF) {
      let {
        title: cF
      } = FF;
      return (0, kF.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, kF.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: cF
        })
      })
    }

    function lr(FF) {
      let {
        mountAtOnce: cF,
        children: IF
      } = FF;
      const sF = (0, KF.useRef)(null),
        [AF, uF] = (0, KF.useState)(cF),
        iF = (0, Xr.d)();
      return (0, KF.useLayoutEffect)((() => {
        const FF = sF.current;
        FF && FF.getBoundingClientRect().top < FF.parentElement.getBoundingClientRect().bottom && uF(!0)
      }), []), AF || iF ? (0, kF.jsx)(kF.Fragment, {
        children: IF
      }) : (0, kF.jsx)("div", {
        ref: sF
      })
    }

    function Hr(FF) {
      let {
        layout: cF,
        mountAtOnce: IF,
        bundleGift: sF,
        superRankTotalDays: AF,
        busy: uF,
        highlightItem: iF,
        onOpen: oF,
        onAct: rF,
        onNeedRecipient: GF,
        dailyDropTile: QF,
        dealBanner: YF,
        rankWearer: zF
      } = FF;
      const {
        t: BF
      } = (0, bF.F)(), JF = cF.packs.filter((FF => void 0 === (0, Mo.f)(FF.pack) && !(0, Mo.i)(FF.pack))), SF = cF.packs.filter((FF => void 0 !== (0, Mo.f)(FF.pack))), VF = cF.packs.filter((FF => (0, Mo.i)(FF.pack))), [tF, RF] = (0, KF.useState)(null), pF = null === tF;
      return (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)(xc.b, {
          className: "StoreSuperGems",
          gift: sF,
          highlightSku: iF,
          leadingTile: QF,
          afterLeadingTile: YF
        }), null !== cF.superRank && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(yr, {
            title: BF("store:rank")
          }), (0, kF.jsx)(Jr, {
            state: cF.superRank.state,
            urgent: cF.superRank.urgent,
            daysLeft: cF.superRankDaysLeft,
            totalDays: AF,
            recipientHasSuperRank: cF.recipientHasSuperRank,
            wearer: zF,
            live: pF,
            busy: uF,
            highlight: "superRank" === iF,
            onOpen: () => {
              oF("superRank")
            },
            onAct: () => {
              rF("superRank")
            },
            onNeedRecipient: GF
          })]
        }), (0, kF.jsxs)(lr, {
          mountAtOnce: IF,
          children: [(0, kF.jsx)(yr, {
            title: BF("store:bundles")
          }), (0, kF.jsx)("div", {
            className: "StorePackGrid",
            children: JF.map((FF => (0, kF.jsx)(cr.d, {
              pack: FF.pack,
              state: FF.state,
              busy: uF,
              onOpen: () => {
                oF(FF.pack)
              },
              onAct: () => {
                rF(FF.pack)
              },
              onNeedRecipient: GF
            }, FF.pack)))
          }), (0, kF.jsxs)(lr, {
            mountAtOnce: IF,
            children: [(0, kF.jsx)(yr, {
              title: BF("store:characters")
            }), (0, kF.jsx)(dr, {
              tiles: SF,
              busy: uF,
              highlightItem: iF,
              onOpen: oF,
              onAct: rF,
              onNeedRecipient: GF,
              livePack: tF,
              setLivePack: RF
            }), VF.length > 0 && (0, kF.jsxs)(kF.Fragment, {
              children: [(0, kF.jsx)(yr, {
                title: BF("store:premiumItems")
              }), (0, kF.jsx)(dr, {
                tiles: VF,
                busy: uF,
                highlightItem: iF,
                onOpen: oF,
                onAct: rF,
                onNeedRecipient: GF,
                livePack: tF,
                setLivePack: RF
              })]
            })]
          })]
        })]
      })
    }

    function Or(FF) {
      let {
        giftName: cF,
        onChooseRecipient: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return cF ? (0, kF.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: KF("store:giftFor", {
          name: cF
        }),
        children: [qo.d, " ", KF("store:giftFor", {
          name: cF
        })]
      }) : (0, kF.jsxs)("div", {
        ...(0, rF.Y)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: IF,
        children: [qo.d, " ", KF("store:chooseRecipient")]
      })
    }

    function Ur(FF) {
      return (0, wF.e)(Date.now()) ? (0, kF.jsx)(mr, {
        ...FF
      }) : (0, kF.jsx)(hr, {
        ...FF
      })
    }

    function hr(FF) {
      let {
        state: cF,
        wearer: IF,
        mode: KF,
        giftName: sF,
        busy: AF,
        highlight: uF,
        purchaseError: iF,
        onBack: oF,
        onChooseRecipient: rF,
        onAct: GF
      } = FF;
      const {
        t: QF
      } = (0, bF.F)(), YF = dc("gift" !== KF);
      return (0, kF.jsx)(kr, {
        tierId: jF.n.id,
        wearer: IF,
        onBack: oF,
        recipient: "gift" === KF && (0, kF.jsx)(Or, {
          giftName: sF,
          onChooseRecipient: rF
        }),
        cta: (0, kF.jsx)(cr.i, {
          state: cF,
          item: "superRank",
          price: (0, NF.y)(Date.now()).price,
          busy: AF,
          highlight: uF,
          onAct: GF,
          onNeedRecipient: rF
        }),
        afterCta: (0, kF.jsxs)(kF.Fragment, {
          children: [YF && (0, kF.jsx)("span", {
            className: "StoreTileNote",
            children: YF.text
          }), (null === YF || void 0 === YF ? void 0 : YF.manageUrl) && (0, kF.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: YF.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: QF("payments:manageSubscription")
          }), iF && (0, kF.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: QF(iF)
          })]
        })
      })
    }

    function mr(FF) {
      let {
        state: cF,
        daysLeft: IF,
        wearer: sF,
        mode: AF,
        giftName: uF,
        busy: iF,
        highlight: oF,
        purchaseError: rF,
        onBack: GF,
        onChooseRecipient: QF,
        onAct: YF
      } = FF;
      const {
        t: zF
      } = (0, bF.F)(), BF = Date.now(), JF = "gift" !== AF, SF = JF && "subscribed" === cF, VF = JF && !SF && "pending" !== cF && (0, bc.subscriptionsSold)(), [tF, RF] = (0, KF.useState)(!0);
      return (0, kF.jsx)(kr, {
        tierId: jF.f.id,
        wearer: sF,
        onBack: GF,
        recipient: !JF && (0, kF.jsx)(Or, {
          giftName: uF,
          onChooseRecipient: QF
        }),
        cta: (0, kF.jsxs)(kF.Fragment, {
          children: ["recharge" === cF && IF > 0 && (0, kF.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: zr(zF, IF)
          }), VF && (0, kF.jsx)(Qr.c, {
            onOfferedChange: RF
          }), JF && (0, kF.jsx)(qc, {
            showing: !0
          }), !SF && (0, Ir.e)(jF.f.id, BF) && (0, kF.jsx)(cr.i, {
            state: cF,
            item: "superRank",
            price: (0, NF.y)(BF).price,
            busy: iF,
            highlight: oF,
            secondary: VF && tF,
            onAct: YF,
            onNeedRecipient: QF
          })]
        }),
        afterCta: rF && (0, kF.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: zF(rF)
        })
      })
    }
    var nr = IF(4860);
    var Zr = IF(3964);

    function jr(FF) {
      let {
        state: cF,
        view: IF,
        claiming: sF,
        onOpen: AF
      } = FF;
      const {
        t: iF
      } = (0, bF.F)(), GF = (0, KF.useRef)(null), QF = "ready" === IF.kind;
      return (0, fr.e)(GF, QF), (0, kF.jsxs)("div", {
        ref: GF,
        className: uF()("DailyDropTile", {
          DailyDropTileReady: QF
        }),
        children: [QF && (0, kF.jsx)(oF.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, kF.jsx)("div", {
          className: "DailyDropTileTitle",
          children: iF("dailyDrop:name")
        }), (0, kF.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, kF.jsx)(Zr.e, {
            className: "DailyDropTileBlock"
          }), (0, kF.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, kF.jsx)("span", {
              children: iF("dailyDrop:basicItems")
            }), " ", (0, kF.jsx)("span", {
              children: iF("dailyDrop:collected", {
                count: cF.collected.length,
                total: cF.total
              })
            })]
          })]
        }), "ready" === IF.kind && (0, kF.jsx)(rF.m, {
          className: "DailyDropTileOpen",
          onClick: AF,
          loading: sF,
          children: iF("dailyDrop:open")
        }), "waiting" === IF.kind && (0, kF.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: iF("dailyDrop:nextIn", {
            count: IF.hours
          })
        })]
      })
    }
    var Nr = IF(3444),
      wr = IF(2578);
    const Er = Math.PI / 180;

    function gr(FF) {
      return FF / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Wr(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const KF = (FF / (2 * Math.PI / IF) % IF + IF) % IF;
      let sF = null,
        AF = 1 / 0;
      for (let uF = 0; uF < IF; uF++) {
        if (!cF[uF]) continue;
        const FF = Math.abs(uF - KF),
          iF = Math.min(FF, IF - FF);
        iF < AF && (sF = uF, AF = iF)
      }
      return sF
    }

    function vr(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const KF = Wr(FF, cF, IF);
      if (null === KF) return FF;
      const sF = gr(KF, IF) - FF;
      return FF + sF - 2 * Math.PI * Math.round(sF / (2 * Math.PI))
    }
    const FG = 32;

    function cG(FF) {
      if (0 === FF.width || 0 === FF.height) return !0;
      const cF = document.createElement("canvas");
      cF.width = FG, cF.height = FG;
      const IF = cF.getContext("2d", {
        willReadFrequently: !0
      });
      if (!IF) return !0;
      IF.drawImage(FF, 0, 0, FG, FG);
      const {
        data: KF
      } = IF.getImageData(0, 0, FG, FG);
      for (let sF = 3; sF < KF.length; sF += 4)
        if (KF[sF] > 0) return !1;
      return !0
    }

    function IG(FF) {
      FF.width = 0, FF.height = 0
    }

    function KG() {
      return "hidden" === document.visibilityState
    }
    async function sG(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (KG() ? new Promise((FF => {
          const cF = () => {
            KG() || (document.removeEventListener("visibilitychange", cF), FF())
          };
          document.addEventListener("visibilitychange", cF)
        })) : Promise.resolve());
        const IF = Math.min(cF(), 1e3);
        if (IF <= 0) return null;
        const KF = await FF.captureFrame(IF);
        if (null !== KF || !KG()) return null !== KF && cG(KF) ? (IG(KF), null) : KF
      }
    }
    async function AG(FF, cF) {
      const IF = performance.now();
      let KF = 0,
        sF = KG() ? IF : null;
      const AF = () => {
          KG() ? sF ??= performance.now() : null !== sF && (KF += performance.now() - sF, sF = null)
        },
        uF = () => {
          const FF = performance.now();
          return 3e3 - (FF - IF - KF - (null === sF ? 0 : FF - sF))
        };
      document.addEventListener("visibilitychange", AF);
      try {
        let IF = await sG(FF);
        for (; null === IF && cF() && uF() > 0;) IF = await sG(FF, uF);
        return IF
      } finally {
        document.removeEventListener("visibilitychange", AF)
      }
    }

    function uG(FF) {
      let {
        cosmetics: cF
      } = FF;
      return (0, kF.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, kF.jsx)(No.b, {
          cosmetics: cF
        })
      })
    }

    function iG(FF) {
      let {
        worn: cF,
        HI: IF,
        OI: sF,
        prompting: AF,
        className: oF
      } = FF;
      const {
        t: rF
      } = (0, bF.F)(), GF = (0, KF.useRef)(null), [QF, YF] = (0, KF.useState)(null), [zF, BF] = (0, KF.useState)(!1), [JF, SF] = (0, KF.useState)(!1), VF = (0, KF.useRef)([]), tF = (0, KF.useRef)(null), RF = (0, KF.useRef)(0), pF = (0, KF.useRef)(null), fF = (0, KF.useRef)(!0), MF = (0, KF.useCallback)((() => {
        const FF = tF.current,
          cF = VF.current,
          IF = Wr(RF.current, cF),
          KF = null === IF ? null : cF[IF],
          sF = null === FF || void 0 === FF ? void 0 : FF.getContext("2d");
        FF && KF && sF && (FF.width === KF.width && FF.height === KF.height || (FF.width = KF.width, FF.height = KF.height), sF.clearRect(0, 0, FF.width, FF.height), sF.drawImage(KF, 0, 0))
      }), []);
      async function eF(FF, cF) {
        const IF = performance.now(),
          KF = () => GF.current === FF;
        let sF = 0;
        for (const AF of function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const cF = [],
              IF = new Set;
            for (let KF = FF / 2; KF >= 1 && Number.isInteger(KF); KF /= 2)
              for (let sF = 0; sF < FF; sF += KF) IF.has(sF) || (IF.add(sF), cF.push(sF));
            for (let KF = 0; KF < FF; KF++) IF.has(KF) || cF.push(KF);
            return cF
          }()) {
          if (!KF()) break;
          FF.turnCamera(gr(AF));
          const IF = 0 === AF ? await AG(cF, KF) : await sG(cF);
          if (!KF()) {
            null !== IF && IG(IF);
            break
          }
          if (null !== IF) VF.current[AF] = IF, sF++, 0 === AF && YF("stills");
          else if (0 === AF) break
        }
        sF > 0 && console.info(`Lucky Skin Block's Before: ${sF} stills in ${Math.round(performance.now()-IF)} ms`)
      }

      function LF(FF) {
        var cF, IF;
        (null === (cF = pF.current) || void 0 === cF ? void 0 : cF.pointerId) === FF.pointerId && (pF.current = null, fF.current || (RF.current = vr(RF.current, VF.current), MF(), null === (IF = GF.current) || void 0 === IF || IF.turnCamera(RF.current)))
      }(0, KF.useEffect)((() => {
        "stills" === QF && MF()
      }), [QF, MF]), (0, KF.useEffect)((() => () => {
        for (const FF of VF.current) FF && IG(FF);
        VF.current = []
      }), []);
      const CF = AF && !JF,
        xF = CF ? {
          onPointerDown: FF => {
            null === pF.current && (FF.currentTarget.setPointerCapture(FF.pointerId), pF.current = {
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startTurn: RF.current
            })
          },
          onPointerMove: FF => {
            const cF = pF.current;
            var IF;
            null !== cF && cF.pointerId === FF.pointerId && (RF.current = cF.startTurn - (FF.clientX - cF.startX) * Er, MF(), fF.current || null === (IF = GF.current) || void 0 === IF || IF.turnCamera(RF.current))
          },
          onPointerUp: LF,
          onPointerCancel: LF
        } : {};
      return (0, kF.jsxs)("div", {
        className: uF()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: CF
        }, oF),
        children: [(0, kF.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, kF.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...xF,
            children: ["stills" === QF && (0, kF.jsx)("canvas", {
              ref: tF,
              className: "DailyDropRevealBeforeStill"
            }), "head" === QF && (0, kF.jsx)(uG, {
              cosmetics: cF
            }), null === QF && (0, kF.jsx)(DF.b, {})]
          }), (0, kF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: rF("dailyDrop:before")
          })]
        }), (0, kF.jsx)(iF.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, kF.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, kF.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, kF.jsx)("div", {
              className: uF()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: zF
              }),
              children: (0, kF.jsx)(KF.Suspense, {
                fallback: null,
                children: (0, kF.jsx)(Dr.c, {
                  onNoWebGl: () => {
                    YF("head"), SF(!0)
                  },
                  ref: GF,
                  onReady: () => {
                    var FF, IF;
                    null === (FF = GF.current) || void 0 === FF || FF.resetCamera(), null === (IF = GF.current) || void 0 === IF || IF.setAllCosmetics(cF)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const FF = GF.current;
                        if (!FF) return;
                        const cF = FF.getDevTools();
                        try {
                          cF && await eF(FF, cF)
                        } catch (AF) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", AF)
                        } finally {
                          fF.current = !1
                        }
                        if (GF.current !== FF) return;
                        VF.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, eI.s)("daily_drop.before_head", "no_front_still"), YF("head")), null === pF.current && (RF.current = vr(RF.current, VF.current)), FF.turnCamera(RF.current), MF(), FF.updateCosmetic(IF, sF);
                        const KF = new Promise((FF => {
                          setTimeout(FF, 1e4)
                        }));
                        await Promise.race([FF.ensureReadyForCapture(IF), KF]).catch((FF => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", FF)
                        })), GF.current === FF && BF(!0)
                      }()
                    }))
                  }
                })
              })
            }), JF && (Fi.N.includes(IF) ? (0, kF.jsx)(uG, {
              cosmetics: {
                ...cF,
                [IF]: sF
              }
            }) : (0, kF.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Nr.j)(IF,sF).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !zF && !JF && (0, kF.jsx)(DF.b, {}), (0, kF.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...xF
            })]
          }), (0, kF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: rF("dailyDrop:after")
          })]
        })]
      })
    }
    const bG = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      oG = {
        opening: 900,
        shrinking: 700
      };

    function rG(FF) {
      let {
        drop: cF,
        onClose: IF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), {
        userContext: AF
      } = (0, SF.e)(), {
        state: oF,
        view: GF
      } = (0, eI.x)(), [QF, YF] = (0, KF.useState)("closed"), [zF] = (0, KF.useState)((() => ({
        ...AF.getPlayerCosmetics()
      }))), [BF] = (0, KF.useState)((() => (0, eI.h)(cF, zF))), [JF, VF] = (0, KF.useState)(!1), [tF, RF] = (0, KF.useState)(!1), [pF] = (0, KF.useState)((() => null === oF ? Promise.resolve(null) : aI(oF))), [fF, MF] = (0, KF.useState)(null), eF = (0, pI.c)(), {
        gameState: DF
      } = (0, CF.n)(["gameState"]);
      async function LF() {
        const FF = await pF;
        eF.current && (null === FF ? (IF(), async function(FF) {
          let cF = null;
          try {
            const IF = await xI();
            null === FF || FF.remindersOn || null !== CI.g.getItem(IF) || (cF = IF)
          } catch (KF) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", KF)
          }
          if (null === cF) return void await (0, DI.j)("dailyDrop");
          const IF = cF;
          await (0, DI.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              CI.g.setItem(IF, !0), PI(null)
            }
          })
        }(oF)) : ((0, DI.e)(), MF(FF), YF("remind")))
      }

      function xF(FF) {
        null !== fF && function(FF, cF) {
          CI.g.setItem(FF.askedKey, !0), (0, RI.l)(), (0, eI.s)("daily_drop.remind", cF ? "yes" : "no"), cF && PI(FF.requester)
        }(fF, FF), IF()
      }(0, KF.useEffect)((() => {
        (0, eI.s)("daily_drop.reveal_step", QF)
      }), [QF]), (0, KF.useEffect)((() => {
        const FF = oG[QF];
        if (void 0 === FF) return;
        const cF = setTimeout((() => {
          YF(bG[QF])
        }), FF);
        return () => {
          clearTimeout(cF)
        }
      }), [QF]);
      const aF = sF(`dailyDrop:kind_${BF.HI}`),
        qF = oF && sF("dailyDrop:collected", {
          count: oF.collected.length,
          total: oF.total
        }),
        PF = "revealed" === QF || "shrinking" === QF,
        TF = "equip" !== QF && "remind" !== QF;
      return (0, kF.jsx)(Ru.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === QF ? () => {
          xF(!1)
        } : IF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, kF.jsxs)("div", {
          className: uF()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === QF,
            DailyDropRevealShrinking: "shrinking" === QF,
            DailyDropRevealFiguresShown: "shrinking" === QF || "equip" === QF || "remind" === QF
          }),
          children: [(0, kF.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, kF.jsx)(iG, {
              className: "DailyDropRevealStageFigures",
              worn: zF,
              HI: BF.HI,
              OI: BF.OI,
              prompting: !TF
            }), ("closed" === QF || "opening" === QF) && (0, kF.jsx)(Zr.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === QF
            }), PF && (0, kF.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, kF.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Nr.j)(BF.HI,BF.OI).previewTex}.png`,
                alt: aF,
                draggable: !1
              })
            })]
          }), TF && (0, kF.jsxs)(kF.Fragment, {
            children: [(0, kF.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, kF.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: PF ? aF : sF("dailyDrop:name")
              }), "closed" === QF && (0, kF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sF("dailyDrop:tapToOpen")
              }), "revealed" === QF && (0, kF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: sF("dailyDrop:tapToContinue")
              })]
            }), (0, kF.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": sF("closed" === QF ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                YF(bG[QF])
              }
            })]
          }), "equip" === QF && (0, kF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, kF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: aF
            }), (0, kF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sF("dailyDrop:equipQuestion")
            }), (0, kF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, kF.jsx)(rF.e, {
                className: "DailyDropRevealButton",
                disabled: JF,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, eI.s)("daily_drop.not_now", cF), LF()
                },
                children: sF("dailyDrop:notNow")
              }), (0, kF.jsx)(rF.e, {
                className: "DailyDropRevealButton",
                loading: JF,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, eI.s)("daily_drop.equip", cF), VF(!0), RF(!1);
                    try {
                      await (0, eI.g)(AF, BF.HI, BF.OI)
                    } catch (FF) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", FF), VF(!1), void RF(!0)
                    }
                    await LF()
                  }()
                },
                children: sF("dailyDrop:equip")
              })]
            }), tF && (0, kF.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: sF("dailyDrop:equipFailed")
            }), !(0, CF.d)(DF) && (0, kF.jsxs)(wr.d, {
              disabled: JF,
              onClick: () => {
                var FF;
                (0, eI.s)("daily_drop.customise", cF), FF = BF.HI, jI.k.YG(Yu, FF), CF.c.set({
                  openEverythingMenuName: jc.q.CUSTOMISATION
                }), IF()
              },
              children: [sF("dailyDrop:customise"), " ", (0, kF.jsx)(iF.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), qF && (0, kF.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [qF, "waiting" === (null === GF || void 0 === GF ? void 0 : GF.kind) && ` \xb7 ${sF("dailyDrop:nextInInline",{count:GF.hours})}`]
            })]
          }), "remind" === QF && (0, kF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, kF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: sF("dailyDrop:remindTitle")
            }), (0, kF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: sF("dailyDrop:remindSubtitle")
            }), (0, kF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, kF.jsx)(rF.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  xF(!1)
                },
                children: sF("dailyDrop:remindNo")
              }), (0, kF.jsx)(rF.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  xF(!0)
                },
                children: sF("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function GG(FF, cF) {
      const {
        t: IF
      } = (0, bF.F)(), sF = function(FF, cF) {
        const {
          state: IF,
          view: sF
        } = (0, eI.x)(), [AF, uF] = (0, KF.useState)(!1), [iF, bF] = (0, KF.useState)(!1), [oF, rF] = (0, KF.useState)(null), GF = (0, KF.useRef)(null), kF = (0, KF.useRef)(!1), QF = cF && "ready" === (null === sF || void 0 === sF ? void 0 : sF.kind);
        (0, KF.useEffect)((() => {
          FF ? QF && !kF.current && (kF.current = !0, (0, eI.s)("daily_drop.shown", "tile")) : kF.current = !1
        }), [FF, QF]), (0, KF.useEffect)((() => {
          FF || (JF(), bF(!1))
        }), [FF]);
        const YF = FF && null === oF && !(0, eI.q)(sF);
        (0, KF.useEffect)((() => {
          YF && CF.c.set({
            openEverythingMenuName: jc.q.CUSTOMISATION
          })
        }), [YF]);
        const zF = (0, KF.useRef)(!1),
          BF = (0, KF.useRef)(FF);

        function JF() {
          null !== GF.current && (GF.current = null, rF(null))
        }
        return BF.current = FF, {
          state: IF,
          view: sF,
          claiming: AF,
          claimFailed: iF,
          reveal: oF,
          open: async function() {
            if (!zF.current) {
              zF.current = !0, uF(!0), bF(!1);
              try {
                const {
                  state: FF,
                  drop: cF
                } = await (0, eI.c)();
                if (null === FF || null === cF) return;
                if (!BF.current) return;
                (0, eI.s)("daily_drop.open", cF), GF.current = {
                  state: FF,
                  drop: cF
                }, rF(GF.current)
              } catch (FF) {
                console.error("Failed to claim the Lucky Skin Block", FF), BF.current && bF(!0)
              } finally {
                zF.current = !1, uF(!1)
              }
            }
          },
          closeReveal: JF
        }
      }(FF, cF);
      return {
        shown: (0, eI.q)(sF.view) || null !== sF.reveal,
        tile: sF.state && sF.view && (0, kF.jsx)(jr, {
          state: sF.state,
          view: sF.view,
          claiming: sF.claiming,
          onOpen: sF.open
        }),
        claimFailed: sF.claimFailed && (0, kF.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: IF("dailyDrop:claimFailed")
        }),
        reveal: sF.reveal && (0, kF.jsx)(rG, {
          drop: sF.reveal.drop,
          onClose: sF.closeReveal
        })
      }
    }

    function kG(FF) {
      let {
        show: cF
      } = FF;
      const IF = GG(cF, cF);
      return (0, Pc.G)(cF && IF.shown, (0, Pc.I)(), (FF => {
        (0, eI.s)("daily_drop.store_only_open", FF)
      })), cF && IF.shown ? (0, kF.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [IF.claimFailed, IF.tile && (0, kF.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: IF.tile
        }), IF.reveal]
      }) : null
    }
    var QG = IF(3972),
      YG = IF(4774),
      zG = IF(36554),
      BG = IF(36571);

    function JG(FF) {
      let {
        view: cF,
        highlight: IF,
        scrollSignal: sF,
        onScrolledIntoView: AF
      } = FF;
      const {
        t: uF
      } = (0, bF.F)(), {
        purchaseUnderWay: iF,
        notice: oF,
        needsLogin: rF,
        buyPack: GF
      } = (0, BG.c)("banner");
      (0, QG.K)(cF.arm, "banner");
      const QF = (0, KF.useRef)(null);
      return (0, KF.useEffect)((() => {
        var FF;
        sF > 0 && (null === (FF = QF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }), AF())
      }), [sF]), (0, kF.jsxs)("div", {
        ref: QF,
        className: "NewPlayerDealBanner",
        children: [(0, kF.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, kF.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: uF("newPlayerDeal:title")
          }), (0, kF.jsx)(zG.d, {
            endsAt: cF.endsAt
          })]
        }), (0, kF.jsx)(zG.g, {
          view: cF,
          needsLogin: rF,
          busy: iF,
          highlight: IF,
          onBuy: FF => {
            GF(cF, FF)
          }
        }), (0, kF.jsx)(YG.e, {
          notice: oF,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    IF(36562);
    var SG = IF(3722),
      VG = IF(3976);

    function tG(FF) {
      let {
        wallet: cF,
        close: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return (0, kF.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, kF.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, kF.jsx)("span", {
            children: KF("newPlayerDeal:giftable")
          }), (0, kF.jsx)(SG.e, {
            amount: (0, cc.getGiftableBalance)(cF)
          }), (0, kF.jsx)("span", {
            children: KF("newPlayerDeal:ungiftable")
          }), (0, kF.jsx)(SG.e, {
            amount: cF.ungiftable
          })]
        }), (0, kF.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: KF("newPlayerDeal:ungiftableWhy")
        }), (0, kF.jsx)(rF.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: IF,
          children: KF("general:ok")
        })]
      })
    }

    function RG(FF) {
      Fc.NotificationProvider.showCustomPopup({
        body: cF => (0, kF.jsx)(tG, {
          wallet: FF,
          close: cF
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const pG = {
      kind: "board"
    };
    let fG = !1;

    function MG(FF) {
      return "found" === FF.status || "error" === FF.status && "store:giftRecipientLookupFailed" === FF.error ? FF.name : null
    }(0, Pc.u)(Mc.prefetchBillingOfferings);
    const eG = (0, KF.memo)((function(FF) {
      var cF;
      let {
        show: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), {
        userContext: iF
      } = (0, SF.e)(), oF = (0, bc.usePurchasesAllowed)(), rF = iF !== TF.NULL_USER_CONTEXT, GF = yo(iF, sF), [QF, YF] = (0, tF.e)(), {
        page: zF,
        urlMode: BF,
        goTo: JF
      } = (0, Ho.c)(), VF = function(FF) {
        return "superRank" === FF.kind ? "superRank" : "pack" === FF.kind ? FF.pack : null
      }(zF), {
        openEverythingMenuName: RF,
        gameState: pF
      } = (0, CF.n)(["openEverythingMenuName", "gameState"]), fF = null !== RF, MF = "landingPage" === pF;
      ! function(FF, cF) {
        const [sF] = (0, KF.useState)(ho.l), [AF, uF] = (0, KF.useState)(!1);
        sF && cF && !AF && uF(!0);
        const iF = (0, Bs.u)(),
          bF = sF && AF && FF && !iF;
        (0, KF.useEffect)((() => {
          if (!bF) return;
          let FF = null,
            cF = null,
            KF = null;
          const sF = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, kc.getBillingClient)().purchaseUnderWay,
            AF = () => {
              var IF;
              null === (IF = KF) || void 0 === IF || IF(), KF = null, null !== FF && (clearTimeout(FF), FF = null), null !== cF && (clearTimeout(cF), cF = null)
            },
            uF = () => {
              (0, Oo.p)(!1), (0, Oo.o)(!1), AF(), FF = setTimeout((() => {
                FF = null, KF = (0, Uo.e)((() => {
                  KF = null, sF() ? uF() : ((0, Oo.p)(!0), cF = setTimeout((() => {
                    cF = null, KF = (0, Uo.e)((() => {
                      KF = null, sF() ? uF() : (0, Oo.o)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => IF(6026))).then((FF => {
                    FF.startBackgroundGameSetup()
                  }), (FF => {
                    console.warn("Background game setup: its chunk failed to load", FF)
                  })))
                }))
              }), 2e3)
            };
          for (const IF of mo) window.addEventListener(IF, uF, {
            capture: !0,
            passive: !0
          });
          return uF(), () => {
            for (const FF of mo) window.removeEventListener(FF, uF, {
              capture: !0
            });
            AF(), (0, Oo.p)(!1), (0, Oo.o)(!1)
          }
        }), [bF])
      }(sF && fF && MF, "pack" === zF.kind), (0, ic.k)(sF), (0, KF.useEffect)((() => {
        fF && (0, Mc.prefetchBillingOfferings)()
      }), [fF]), (0, KF.useEffect)((() => {
        fF && !sF && MF && (0, no.y)()
      }), [fF, sF, MF]);
      const [eF, DF] = (0, KF.useState)(0), [LF, xF] = (0, KF.useState)(null), [aF, qF] = (0, KF.useState)(null), [PF, dF] = (0, KF.useState)(null), [XF, yF] = (0, KF.useState)(null), [HF, OF] = (0, KF.useState)(0), UF = (0, KF.useRef)(null), hF = (0, KF.useRef)(null), mF = (0, KF.useRef)(null), nF = (0, KF.useRef)(null), ZF = (0, KF.useRef)(!1), jF = (0, Pc.I)(), wF = (0, KF.useRef)(0);

      function EF() {
        DF((FF => FF + 1))
      }(0, KF.useEffect)((() => {
        if (sF) {
          if (fG = !0, (0, Pc.k)(), jF && jF.seq !== wF.current) {
            var FF;
            wF.current = jF.seq, "loginResume" !== jF.source && (0, Pc.C)();
            const cF = (0, Pc.b)(jF);
            BF || JF(cF), yF(null !== (FF = jF.highlight) && void 0 !== FF ? FF : null);
            const IF = "newPlayerDeal" === jF.source || "loginResume" === jF.source && void 0 !== jF.highlight && (0, QG.d)(iF).includes(jF.highlight);
            OF((FF => IF ? FF + 1 : 0)), qF(null), "gift" === jF.mode && jF.giftRecipientName ? GF.choose(jF.giftRecipientName, "prefilled") : GF.clear(), "gift" !== jF.mode || jF.giftRecipientName || EF()
          }
        } else OF(0)
      }), [sF, jF]), (0, Pc.G)(sF, jF, (FF => {
        (0, lc.reportAnalyticsClick)({
          id: "store.open",
          value: FF
        })
      }));
      const gF = (0, QG.I)(),
        WF = null !== XF && null === gF && null === (0, QG.e)((0, QG.c)(iF)) && (0, QG.d)(iF).includes(XF);
      (0, KF.useEffect)((() => {
        if (!XF) return;
        const FF = setTimeout((() => {
          yF(null)
        }), WF ? 15e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [XF, WF]), (0, KF.useLayoutEffect)((() => {
        const FF = UF.current;
        if (!sF || !FF) return mF.current = null, void(nF.current = null);
        var cF;
        if (VF) mF.current = VF, null === (cF = FF.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === cF || cF.focus();
        else if (mF.current) {
          const cF = nF.current;
          null !== cF && (FF.scrollTop = cF);
          const IF = FF.querySelector(`[data-store-item="${mF.current}"]`);
          if (IF) {
            const KF = IF.getBoundingClientRect(),
              sF = FF.getBoundingClientRect();
            IF.focus({
              preventScroll: null !== cF && KF.bottom > sF.top && KF.top < sF.bottom
            })
          }
          mF.current = null
        }
      }), [VF, sF]), (0, KF.useEffect)((() => {
        qF(null)
      }), [GF.query, VF]), (0, KF.useEffect)((() => {
        if (!PF) return;
        const FF = setTimeout((() => {
          dF(null)
        }), 8e3);
        return () => {
          clearTimeout(FF)
        }
      }), [PF]);
      const vF = iF.superRankInfo,
        Fc = iF.getOwnedCosmeticPacks(),
        Ic = (0, qo.q)(GF.query),
        Kc = (0, qo.h)({
          mode: Ic,
          playerKnown: rF,
          superRankInfo: vF,
          soldTierId: (0, NF.y)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Fc,
          packs: Mo.s,
          recipient: GF.recipient
        }),
        sc = iF.isLoggedIn();
      (0, KF.useEffect)((() => {
        if (!sc || !sF) return;
        const FF = (0, QG.d)(iF),
          cF = (0, Pc.C)((cF => !0 !== cF.newPlayerDeal && !FF.includes(cF.item))),
          IF = cF && (0, qo.n)(cF, Mo.s);
        cF && IF && ((0, lc.reportAnalyticsClick)({
          id: "store.login_resume",
          value: cF.item
        }), (0, Pc.o)(IF))
      }), [sc, sF]);
      const Ac = sF && "gift" === Ic,
        uc = (0, KF.useRef)(Ac);
      uc.current = Ac;
      const oc = "none" !== GF.recipient.status,
        rc = (0, KF.useRef)(!1);
      (0, KF.useEffect)((() => {
        Ac ? oc && !rc.current && (rc.current = !0, async function(FF) {
          var cF;
          if ("gift" === (null === (cF = (0, VG.k)()) || void 0 === cF ? void 0 : cF.show)) return void RG(VG.e);
          const IF = await (0, cc.getPremiumCurrencyWallet)();
          null !== IF && IF.ungiftable > 0 && FF() && RG(IF)
        }((() => uc.current))) : rc.current = !1
      }), [Ac, oc]);
      const Gc = (0, qo.t)({
        superRankDaysLeft: Kc.superRankDaysLeft,
        openedThisSession: fG || sF,
        seenNewItems: (0, Pc.j)()
      });
      (0, KF.useEffect)((() => {
        (0, Pc.y)(Gc)
      }), [Gc]);
      const Qc = "self" === Ic,
        Yc = GG(sF, sF && Qc && "board" === zF.kind);
      if (!sF || !oF) return null;
      const zc = YF > QF && QF <= 700,
        Bc = !zc && YF <= 420,
        Jc = "gift" === Ic ? MG(GF.recipient) : null,
        Sc = null !== LF,
        Vc = "gift" === Ic ? {
          name: Jc,
          cosmetics: GF.recipientCosmetics,
          gift: !0
        } : {
          name: rF && iF.getPlayerName() || null,
          cosmetics: iF.getPlayerCosmetics(),
          gift: !1
        };

      function tc(FF, cF) {
        (0, lc.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${cF?"gift":"self"}:${FF}`
        }), cF && (GF.recordGift(cF.name, FF), Rc(cF))
      }

      function Rc(FF) {
        ! function(FF) {
          try {
            CI.g.setItem(Po, (0, qo.y)(Xo(), FF))
          } catch {}
        }({
          name: FF.name,
          cosmetics: FF.cosmetics
        }), JF(pG), dF((cF => {
          var IF;
          return {
            name: FF.name,
            seq: (null !== (IF = null === cF || void 0 === cF ? void 0 : cF.seq) && void 0 !== IF ? IF : 0) + 1
          }
        }))
      }
      async function pc(FF) {
        var cF, IF;
        if (ZF.current) return;
        qF(null), yF(null);
        const KF = "gift" === Ic ? {
          name: MG(GF.recipient),
          cosmetics: GF.recipientCosmetics
        } : null;
        if (KF && !KF.name) return void EF();
        const sF = "superRank" === FF ? (0, NF.y)(Date.now()).id : (0, eo.d)(FF),
          AF = (0, Pc.f)();
        ZF.current = !0;
        const uF = await (0, xo.e)(sF, null !== (cF = null === KF || void 0 === KF ? void 0 : KF.name) && void 0 !== cF ? cF : null, lF.h, AF);
        if (ZF.current = !1, !uF) return;
        xF(FF);
        const iF = await cc.premiumCurrencyWalletStore.purchase(sF, null !== (IF = null === KF || void 0 === KF ? void 0 : KF.name) && void 0 !== IF ? IF : null, uF, AF);
        if (xF(null), iF) return iF === Do.e.rankTierNotSold && (0, ic.e)(sF), void qF(iF);
        tc(FF, KF), KF ? (0, ao.h)(sF, uF, KF.name) : (0, nr.c)(sF)
      }
      const fc = uF()("Store", {
        StoreGift: "gift" === Ic,
        StorePortrait: zc,
        StoreCompact: Bc
      });
      if ("pack" === zF.kind) {
        const FF = zF.pack,
          cF = Kc.packs.find((cF => cF.pack === FF)),
          IF = "error" === GF.recipient.status ? GF.recipient.error : null,
          KF = null !== aF && void 0 !== aF ? aF : IF;
        return (0, kF.jsx)("div", {
          ref: UF,
          className: "CosmeticShopContainer",
          children: (0, kF.jsx)(Co.f, {
            pack: FF,
            onBack: () => {
              JF(pG)
            },
            onPurchased: () => {
              tc(FF, null)
            },
            giftCta: cF && (0, kF.jsx)(cr.i, {
              state: "gift" === Ic ? cF.state : "needsRecipient",
              item: FF,
              price: (ec = FF, "superRank" === ec ? (0, NF.y)(Date.now()).price : (0, eo.f)(ec)),
              busy: Sc,
              onAct: () => {
                pc(FF)
              },
              onNeedRecipient: () => {
                hF.current ? hF.current.focus() : (JF(pG), EF())
              },
              highlight: XF === FF
            }),
            giftNote: KF && AF(KF),
            recipientInput: (0, kF.jsx)(Eo, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: AF("socialBar:enterPlayerName"),
              giftRecipient: GF,
              inputRef: hF,
              text: GF.query
            }),
            onBuyForYourself: GF.clear,
            ownedPacks: Fc,
            startAsGift: "gift" === Ic,
            highlightCta: XF === FF
          }, FF)
        })
      }
      var ec;
      return "superRank" === zF.kind && null !== Kc.superRank ? (0, kF.jsx)("div", {
        ref: UF,
        className: uF()(fc, "StoreDetailView"),
        children: (0, kF.jsx)(Ur, {
          state: Kc.superRank.state,
          daysLeft: Kc.superRankDaysLeft,
          wearer: Vc,
          mode: Ic,
          giftName: Jc,
          busy: Sc,
          highlight: "superRank" === XF,
          purchaseError: aF,
          onBack: () => {
            JF(pG)
          },
          onChooseRecipient: () => {
            JF(pG), EF()
          },
          onAct: () => {
            pc("superRank")
          }
        })
      }) : (0, kF.jsxs)("div", {
        ref: UF,
        className: fc,
        onScroll: FF => {
          nF.current = FF.currentTarget.scrollTop
        },
        children: [(0, kF.jsx)("div", {
          className: "StoreTopRow",
          children: (0, kF.jsx)(Fr, {
            selfName: rF ? iF.getPlayerName() : "",
            giftRecipient: GF,
            suggestionsVersion: null !== (cF = null === PF || void 0 === PF ? void 0 : PF.seq) && void 0 !== cF ? cF : 0,
            pulseSignal: eF,
            disabled: Sc || !rF
          })
        }), PF && (0, kF.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            dF(null)
          },
          children: [(0, kF.jsx)(Lo.d, {
            showSignal: PF.seq
          }), qo.d, " ", AF("store:giftSent", {
            name: PF.name
          })]
        }, PF.seq), !PF && aF && (0, kF.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: AF(aF)
        }), Qc && Yc.claimFailed, (0, kF.jsx)(Hr, {
          layout: Kc,
          mountAtOnce: null !== mF.current,
          bundleGift: "gift" === Ic ? {
            recipientName: Jc,
            lookingUp: "pending" === GF.recipient.status,
            busy: Sc,
            onNeedRecipient: EF,
            onSent: FF => {
              (0, lc.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), Rc({
                name: FF,
                cosmetics: GF.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, qo.v)(vF),
          busy: Sc,
          highlightItem: XF,
          onOpen: function(FF) {
            (0, lc.reportAnalyticsClick)({
              id: "store.item_open",
              value: FF
            }), JF((0, Pc.e)(FF))
          },
          onAct: pc,
          onNeedRecipient: EF,
          dailyDropTile: Qc && Yc.tile,
          rankWearer: Vc,
          dealBanner: "self" === Ic && null !== gF && (0, kF.jsx)(JG, {
            view: gF,
            highlight: XF,
            scrollSignal: HF,
            onScrolledIntoView: () => {
              OF(0)
            }
          })
        }), Yc.reveal]
      })
    }));
    var DG = IF(4021),
      LG = IF(10837),
      CG = IF(10658),
      xG = IF(4382),
      aG = IF(4008),
      qG = IF(1600),
      PG = IF(4112),
      TG = IF(4121),
      dG = IF(4123),
      XG = IF(4130),
      yG = IF(4198),
      lG = IF(4173),
      HG = IF(3660),
      OG = IF(3724),
      UG = IF(3678),
      hG = IF(2367),
      mG = IF(4142),
      nG = IF(4938),
      ZG = IF(3729),
      jG = IF(1237);

    function NG(FF) {
      let {
        show: cF
      } = FF;
      return cF ? (0, kF.jsx)(wG, {}) : null
    }

    function wG() {
      const {
        t: FF
      } = (0, bF.F)(), {
        followsLeader: cF
      } = (0, aG.g)(), {
        loading: IF,
        friends: sF,
        requests: AF,
        invites: oF,
        sameNetwork: GF
      } = (0, tc.o)(), {
        userContext: QF
      } = (0, SF.e)(), {
        hideSocialLocationFrom: YF
      } = (0, CF.n)(["hideSocialLocationFrom"]), zF = jG.i && (0, Xc.n)(YF), [BF, JF] = (0, KF.useState)(ZG.l);
      (0, KF.useEffect)((() => {
        (0, ZG.e)()
      }), []);
      const VF = AF.map((FF => FF.name)),
        {
          state: tF,
          recentRequesters: RF
        } = (0, lG.j)(),
        pF = new Map([...("loaded" === tF.status ? tF.recentPlayers : []).map((FF => [FF.preview.name, FF])), ...RF.map((FF => [FF.name, FF]))]);
      return (0, kF.jsx)("div", {
        className: "SocialMenu",
        children: (0, kF.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, kF.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, kF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, kF.jsx)(XG.c, {
                label: FF("socialBar:addFriend")
              }), (0, kF.jsx)(nG.e, {
                analyticsValue: "social_menu"
              }), (0, kF.jsx)(mG.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), oF.length > 0 && (0, kF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, kF.jsx)(XG.c, {
                label: FF("socialBar:invites"),
                meta: oF.length
              }), oF.map((cF => (0, kF.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, kF.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, kF.jsx)(HG.b, {
                    invite: cF
                  })
                }), (0, kF.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, kF.jsx)(HG.c, {
                    invite: cF
                  })
                }), (0, kF.jsx)(rF.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, OG.i)(cF)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${cF.destination.kind}`
                  },
                  children: FF("general:join")
                }), (0, kF.jsx)(qG.h, {
                  tooltipInner: (0, kF.jsx)(kF.Fragment, {
                    children: FF("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, kF.jsx)(rF.h, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === BF || void 0 === BF ? void 0 : BF.kind) && BF.inviteId === cF.id,
                    onClick: () => {
                      tc.e.declineInvite(cF.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${cF.destination.kind}`
                    },
                    children: (0, kF.jsx)(iF.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, cF.id)))]
            }), (0, kF.jsxs)("div", {
              className: uF()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !IF && 0 === AF.length
              }),
              children: [(0, kF.jsx)(XG.c, {
                label: (0, kF.jsxs)(kF.Fragment, {
                  children: [(0, kF.jsx)(iF.b, {
                    name: hG.d
                  }), " ", FF("socialBar:requests")]
                }),
                meta: (0, kF.jsxs)(kF.Fragment, {
                  children: [AF.length, AF.length === Xc.q && (0, kF.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: FF("socialBar:limitReached")
                  })]
                })
              }), IF && (0, kF.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, kF.jsx)(DF.b, {})
              }), !IF && 0 === AF.length && (0, kF.jsx)("div", {
                className: "SocialMenuEmpty",
                children: FF("socialBar:noFriendRequests")
              }), !IF && AF.length > 0 && (0, kF.jsx)("div", {
                className: "PlayerRows",
                children: (0, kF.jsx)(Ji.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [AF],
                  children: AF.map(((cF, IF) => {
                    const KF = pF.get(cF.name);
                    return (0, kF.jsxs)(TG.g, {
                      playerSocialPreview: cF,
                      zIndex: AF.length - IF,
                      padDefaultFocus: (0, ZG.j)(BF, cF.name, IF),
                      status: KF && (0, kF.jsx)(yG.d, {
                        gameNameWithVariation: KF.gameNameWithVariation,
                        isPrivateLobby: KF.isPrivateLobby
                      }),
                      children: [(0, kF.jsx)(qG.h, {
                        tooltipInner: (0, kF.jsx)(kF.Fragment, {
                          children: FF("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, kF.jsx)(rF.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            JF((0, ZG.g)(VF, IF)), (0, UG.h)(cF.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, kF.jsx)(iF.b, {
                            name: "check"
                          })
                        })
                      }), (0, kF.jsx)(qG.h, {
                        tooltipInner: (0, kF.jsx)(kF.Fragment, {
                          children: FF("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, kF.jsx)(rF.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            JF((0, ZG.g)(VF, IF)), (0, UG.h)(cF.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, kF.jsx)(iF.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${cF.name}_${cF.isError}`)
                  }))
                })
              })]
            }), (0, kF.jsx)(yG.h, {})]
          }), (0, kF.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, kF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, kF.jsx)(XG.c, {
                label: FF("socialBar:party")
              }), (0, kF.jsx)(PG.c, {})]
            }), jG.i && !IF && GF.length > 0 && (0, kF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, kF.jsx)(XG.c, {
                label: (0, kF.jsxs)(kF.Fragment, {
                  children: [(0, kF.jsx)(iF.b, {
                    name: "wifi"
                  }), " ", FF("socialBar:sameNetwork")]
                }),
                meta: GF.length
              }), (0, kF.jsx)(dG.e, {
                players: GF,
                friends: sF,
                followsLeader: cF
              })]
            }), (0, kF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [zF && (0, kF.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, kF.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, kF.jsx)(iF.b, {
                    name: "info-circle"
                  })
                }), (0, kF.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: FF("socialBar:locationIsHidden")
                })]
              }), (0, kF.jsx)(XG.c, {
                label: (0, kF.jsxs)(kF.Fragment, {
                  children: [(0, kF.jsx)(iF.b, {
                    name: hG.c
                  }), " ", FF("socialBar:friends")]
                }),
                meta: (0, kF.jsxs)(kF.Fragment, {
                  children: [sF.length, sF.length >= (0, Xc.d)(QF.getPlayerRanks()) && (0, kF.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: FF("socialBar:limitReached")
                  })]
                })
              }), IF && (0, kF.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, kF.jsx)(DF.b, {})
              }), !IF && 0 === sF.length && (0, kF.jsx)("div", {
                className: "SocialMenuEmpty",
                children: FF("socialBar:noFriends")
              }), !IF && sF.length > 0 && (0, kF.jsx)("div", {
                className: "PlayerRows",
                children: (0, kF.jsx)(Ji.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [sF],
                  children: sF.map(((FF, IF) => (0, kF.jsx)(TG.g, {
                    playerSocialPreview: FF,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: FF => {
                      tc.e.removeFriendFromState(FF)
                    },
                    zIndex: sF.length - IF,
                    children: (0, kF.jsx)(TG.d, {
                      friend: FF,
                      followsLeader: cF,
                      analyticsSurface: "social_menu"
                    })
                  }, `${FF.name}_${FF.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var EG = IF(3928),
      gG = IF(3648),
      WG = IF(5414),
      vG = IF(5418),
      Fk = IF(36578),
      ck = IF(1384),
      Ik = IF(4329);

    function Kk(FF) {
      let {
        count: cF,
        claiming: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return 0 === cF ? null : (0, kF.jsx)(rF.m, {
        className: "SeasonPassClaimAllButton",
        loading: IF,
        onClick: () => {
          WG.e.claimAll().catch((FF => {
            console.error("Failed to claim all season pass rewards", FF)
          }))
        },
        children: KF("seasonPass:claimAll", {
          count: cF
        })
      })
    }

    function sk(FF) {
      let {
        view: cF,
        claiming: IF,
        tabs: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), {
        userContext: AF
      } = (0, SF.e)(), {
        config: oF,
        state: rF,
        tier: GF,
        xpIntoTier: QF,
        xpForNextTier: YF
      } = cF, zF = Date.now(), BF = (0, vG.k)(cF, zF), JF = GF >= oF.tierCount, VF = BF && !JF && YF > 0, tF = YF > 0 && !JF ? Math.min(100, QF / YF * 100) : 100, RF = null !== cF.xpBoost && cF.xpBoost.endsAtMs > zF ? cF.xpBoost : null;
      return (0, kF.jsxs)("header", {
        className: uF()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== KF
        }),
        children: [(0, kF.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, kF.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, kF.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: sF("seasonPass:titleSeason", {
                season: (0, tr.z)(sF, rF.seasonId)
              })
            }), (0, kF.jsx)(qG.d, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, kF.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, kF.jsx)("li", {
                  children: sF("seasonPass:infoEarnXp", {
                    xp: Fk.b
                  })
                }), (0, kF.jsx)("li", {
                  children: sF("seasonPass:infoTiers", {
                    xp: oF.xpPerTier,
                    tiers: oF.tierCount
                  })
                }), (0, kF.jsx)("li", {
                  children: sF("seasonPass:infoTracks")
                }), (0, kF.jsx)("li", {
                  children: sF("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, kF.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, kF.jsx)(iF.b, {
              name: "hourglass"
            }), " ", BF ? sF("seasonPass:endsIn", {
              time: (0, Ik.d)((cF.endsAtMs - zF) / 6e4)
            }) : (0, tr.c)(cF.claimEndsAtMs, sF, zF)]
          })]
        }), (0, kF.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, kF.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, kF.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: sF("seasonPass:tier"),
              "aria-label": `${sF("seasonPass:tier")} ${GF}`,
              children: GF
            }), (0, kF.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(tF),
              children: [(0, kF.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${tF}%`
                }
              }), (0, kF.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [JF && sF("seasonPass:passComplete"), VF && sF("seasonPass:xpProgress", {
                  xp: QF,
                  xpForNextTier: YF
                })]
              })]
            }), VF && (0, kF.jsxs)(kF.Fragment, {
              children: [(0, kF.jsx)(iF.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, kF.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: GF + 1
              })]
            })]
          }), (0, kF.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [BF && !JF && RF && (0, kF.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, kF.jsx)(iF.b, {
                name: "angles-up"
              }), " ", sF("seasonPass:xpBoostActive", {
                multiplier: RF.multiplier,
                time: (0, Ik.d)(Math.ceil((RF.endsAtMs - zF) / 6e4))
              })]
            }), BF && !JF && !RF && (0, kF.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: sF("seasonPass:playToEarn")
            }), AF.type === ck.d.ANONYMOUS && (0, kF.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: sF("seasonPass:logInToKeep")
            })]
          })]
        }), (0, kF.jsx)(Kk, {
          count: cF.claimable.length,
          claiming: IF
        }), null !== KF && (0, kF.jsx)(LA.e, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: sF("seasonPass:title"),
          options: [{
            value: "pass",
            label: sF("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${sF("seasonPass:giftingTab")}`
          }],
          value: KF.value,
          onChange: KF.onChange,
          padTabs: "2"
        })]
      })
    }
    var Ak = IF(5482),
      uk = IF(4272),
      ik = IF(4355),
      bk = IF(36544);
    var rk = IF(5310),
      Gk = IF(4868),
      kk = IF(4876),
      Qk = IF(36580),
      Yk = IF(36583),
      zk = IF(36591);

    function Bk(FF) {
      let {
        reward: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        userContext: KF
      } = (0, SF.e)(), sF = (0, JF.e)(), AF = KF.getOwnedCosmeticPacks(), uF = (0, tr.u)(cF);
      if ("cosmetic" !== cF.kind || null === cF.pack || !AF.includes(cF.pack) || null === uF) return null;
      if (0 === Object.keys(uF.cosmetics).length) return null;
      const oF = (0, zk.g)(KF.dailyDrop, AF),
        GF = (0, Yk.i)(uF.cosmetics, KF.getPlayerCosmetics(), AF, ((FF, cF) => (0, zk.j)(oF, FF, cF))),
        QF = 0 === GF.length;
      return (0, kF.jsxs)(rF.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: QF,
        onClick: () => {
          (0, Qk.e)(KF, GF), sF()
        },
        children: [QF && (0, kF.jsx)(iF.b, {
          name: "check"
        }), IF(QF ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function Jk(FF, cF, IF, KF) {
      const sF = (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, kF.jsx)(Ak.c, {
            reward: cF
          })
        }), (0, kF.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, kF.jsx)("b", {
            children: FF("seasonPass:skipCardTitle", {
              tier: IF
            })
          }), (0, kF.jsx)("span", {
            children: FF("seasonPass:skipCardDetail", {
              reward: (0, tr.m)(cF, FF)
            })
          })]
        })]
      });
      return (0, xo.f)(FF("seasonPass:skipTitle"), sF, KF, "seasonPassSkip")
    }
    async function Sk(FF, cF) {
      const IF = await WG.e.skipToTier(FF, cF);
      return cc.premiumCurrencyWalletStore.refresh(), null === IF && (0, lc.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${FF}:${cF}`
      }), IF
    }

    function Vk(FF) {
      let {
        reward: cF,
        rewardKey: IF,
        tileState: sF,
        claiming: AF,
        hasHyperRank: uF,
        skipPrice: oF,
        confirmedSkipPrice: GF,
        onClaim: QF,
        closePreview: YF,
        reopenPreview: zF
      } = FF;
      const {
        t: BF
      } = (0, bF.F)(), JF = (0, bc.usePurchasesAllowed)(), [SF, VF] = (0, KF.useState)(!1), [tF, RF] = (0, KF.useState)(null), pF = (0, KF.useRef)(!1), fF = (0, KF.useRef)(!0), {
        tier: MF
      } = IF;
      (0, KF.useEffect)((() => (fF.current = !0, () => {
        fF.current = !1
      })), []), (0, KF.useEffect)((() => {
        null === GF || pF.current || (pF.current = !0, VF(!0), Sk(MF, GF).then((FF => {
          fF.current ? (VF(!1), RF(FF)) : null !== FF && LI.j.showMessage({
            translationKey: FF
          })
        })))
      }), [GF, MF]);
      return (0, kF.jsxs)(kF.Fragment, {
        children: [(0, kF.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === sF && (0, kF.jsx)(Bk, {
            reward: cF
          }), "claimable" === sF && (0, kF.jsx)(rF.m, {
            loading: AF,
            padDefaultFocus: !0,
            onClick: QF,
            children: BF("seasonPass:claimShort")
          }), (null !== oF || SF) && (0, kF.jsx)(rF.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: SF,
            padDefaultFocus: !0,
            onClick: () => {
              null !== oF && (async FF => {
                YF();
                const IF = await Jk(BF, cF, MF, FF);
                zF(IF ? FF : null)
              })(oF)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${MF}:${oF}`
            },
            children: (0, kF.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [BF("seasonPass:skipToTier", {
                tier: MF
              }), (0, kF.jsx)("span", {
                children: "\xb7"
              }), (0, kF.jsx)(SG.e, {
                amount: null !== oF && void 0 !== oF ? oF : GF
              })]
            })
          }), !uF && JF && (0, kF.jsxs)(rF.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              YF(), (0, Pc.o)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === cF.kind ? cF.id : cF.kind
            },
            children: [(0, kF.jsx)(Ui.e, {}), " ", BF("homePage:getHyperRank")]
          })]
        }), null !== tF && (0, kF.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, kF.jsx)(iF.b, {
            name: "triangle-exclamation"
          }), " ", BF(tF)]
        })]
      })
    }
    let tk = null;

    function Rk(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      pk((0, kF.jsx)(ek, {
        reward: FF,
        rewardKey: cF,
        confirmedSkipPrice: IF
      }))
    }

    function pk(FF) {
      const cF = Fc.NotificationProvider.showCustomPopup({
        body: FF
      });
      tk = cF, cF.getResult().finally((() => {
        tk === cF && (tk = null)
      }))
    }

    function fk() {
      var FF;
      null === (FF = tk) || void 0 === FF || FF.tearDownNotification()
    }
    const Mk = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function ek(FF) {
      var cF;
      let {
        reward: IF,
        rewardKey: sF,
        confirmedSkipPrice: AF
      } = FF;
      const {
        t: oF
      } = (0, bF.F)(), {
        userContext: rF
      } = (0, SF.e)(), GF = (0, WG.g)("listen"), QF = "loaded" === GF.status ? GF.view : null, YF = (0, tr.x)(IF), zF = (0, KF.useMemo)((() => null === YF ? (0, tr.u)(IF) : null), [IF, YF]), {
        tier: BF,
        track: JF
      } = sF, VF = null !== QF && BF === QF.config.tierCount, tF = null !== (cF = null === QF || void 0 === QF ? void 0 : QF.tileState(sF)) && void 0 !== cF ? cF : null, RF = (0, rk.f)((0, tr.o)(IF));
      return (0, kF.jsxs)("div", {
        className: uF()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${JF}`, {
          SeasonPassRewardPreviewFinal: VF
        }),
        children: [(0, kF.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, kF.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: oF("seasonPass:previewTier", {
              tier: BF
            })
          }), (0, kF.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === JF ? (0, kF.jsx)(Ui.e, {}) : (0, kF.jsx)(iF.b, {
              name: "star"
            }), oF("hyper" === JF ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), VF && (0, kF.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: oF("seasonPass:finalReward")
          })]
        }), (0, kF.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, tr.m)(IF, oF)
        }), (0, kF.jsxs)("div", {
          className: uF()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== RF.src
          }),
          style: null !== RF.src ? {
            "--previewGameArt": `url("${RF.src}")`
          } : void 0,
          children: [null !== YF && (0, kF.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, kF.jsx)(Gk.d, {
              profileEffect: YF,
              name: rF.getPlayerName(),
              cosmetics: rF.getPlayerCosmetics()
            })
          }), null !== zF && (0, kF.jsx)(Ck, {
            outfit: zF
          }), null === YF && null === zF && (0, kF.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, kF.jsx)(Ak.c, {
              reward: IF
            })
          })]
        }), null !== QF && null !== tF && "empty" !== tF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsxs)("div", {
            className: uF()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${tF}`),
            children: [(0, kF.jsx)(iF.b, {
              name: Mk[tF]
            }), Dk(oF, QF, sF, tF)]
          }), (0, kF.jsx)(Vk, {
            reward: IF,
            rewardKey: sF,
            tileState: tF,
            claiming: "loaded" === GF.status && GF.claimingKeys.has((0, vG.n)(sF)),
            hasHyperRank: QF.state.hasHyperRank,
            skipPrice: (0, vG.k)(QF) && ("free" === JF || QF.state.hasHyperRank) ? (0, ik.g)(QF.config, QF.state.xp, BF) : null,
            confirmedSkipPrice: AF,
            onClaim: () => {
              WG.e.claim(sF)
            },
            closePreview: fk,
            reopenPreview: FF => {
              Rk(IF, sF, FF)
            }
          })]
        })]
      })
    }

    function Dk(FF, cF, IF, KF) {
      let {
        tier: sF,
        track: AF
      } = IF;
      const uF = "hyper" === AF && !cF.state.hasHyperRank;
      switch (KF) {
        case "claimed":
          return FF("seasonPass:claimed");
        case "claimable":
          return FF("seasonPass:previewClaimable");
        case "needsHyper":
          return FF("seasonPass:previewNeedsHyper");
        default:
          return (0, vG.k)(cF) ? FF(uF ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: sF
          }) : FF("seasonPass:seasonOver")
      }
    }

    function Lk(FF) {
      return void 0 !== FF && !((cF = FF).endsWith("_none") || cF === Zo.i);
      var cF
    }

    function Ck(FF) {
      let {
        outfit: cF
      } = FF;
      const {
        userContext: IF
      } = (0, SF.e)(), sF = (0, KF.useRef)(null), {
        previewEmote: AF,
        playEmote: uF
      } = (0, kk.c)(), iF = cF.emote;
      return (0, kF.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, kF.jsx)(KF.Suspense, {
          fallback: (0, kF.jsx)(DF.b, {}),
          children: (0, kF.jsx)(Dr.c, {
            ref: sF,
            framing: "showcase",
            forcedCosmetics: cF.cosmetics,
            turntableFromYaw: Lk(cF.cosmetics.cape) || Lk(cF.cosmetics.back) ? bk.d.showcase.yaw : null,
            Mi: AF.id,
            emotePlaySeq: AF.seq,
            onReady: () => {
              var FF, cF;
              null === (FF = sF.current) || void 0 === FF || FF.resetCamera(), null === (cF = sF.current) || void 0 === cF || cF.setAllCosmetics(IF.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== iF && uF(iF)
            }
          })
        })
      })
    }

    function xk(FF) {
      let {
        waitingCount: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)();
      return (0, bc.usePurchasesAllowed)(), (0, ic.k)(), (0, ni.l)() ? (0, kF.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [cF > 0 && (0, kF.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === cF ? IF("seasonPass:hyperRewardWaiting") : IF("seasonPass:hyperRewardsWaiting", {
            count: cF
          })
        }), (0, kF.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, kF.jsxs)(rF.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, Pc.o)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, kF.jsx)(Ui.e, {}), " ", IF("homePage:getHyperRank")]
          }), cF > 0 && (0, kF.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: cF
          })]
        })]
      }) : null
    }

    function ak(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF
      } = (0, bF.F)(), {
        config: sF,
        state: AF
      } = cF, uF = sF.tierCount, iF = (0, vG.k)(cF) ? (0, ik.g)(sF, AF.xp, uF) : null, [oF, GF] = (0, KF.useState)(null), QF = (0, KF.useRef)(!0);
      if ((0, KF.useEffect)((() => (QF.current = !0, () => {
          QF.current = !1
        })), []), null === iF && null === oF) return null;
      return (0, kF.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, kF.jsx)(qG.h, {
          tooltipInner: (0, kF.jsx)("div", {
            className: "CircleInfoTooltip",
            children: IF(AF.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, kF.jsx)(rF.m, {
            loading: null !== oF,
            onClick: () => {
              null !== iF && null === oF && (async FF => {
                const cF = (0, ik.f)(sF, {
                  tier: uF,
                  track: AF.hasHyperRank ? "hyper" : "free"
                });
                if (!await Jk(IF, cF, uF, FF)) return;
                GF(FF);
                const KF = await Sk(uF, FF);
                QF.current && GF(null), null !== KF && LI.j.showMessage({
                  translationKey: KF
                })
              })(iF)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${uF}:${iF}`
            },
            children: (0, kF.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [IF("seasonPass:unlockAll"), (0, kF.jsx)("span", {
                children: "\xb7"
              }), (0, kF.jsx)(SG.e, {
                amount: null !== iF && void 0 !== iF ? iF : oF
              })]
            })
          })
        })
      })
    }
    var qk = IF(36597);

    function Pk(FF) {
      var cF, IF;
      let {
        view: sF,
        claimingKeys: AF,
        hyperWaitingCount: iF,
        onClaim: oF
      } = FF;
      const {
        t: rF
      } = (0, bF.F)(), GF = (0, KF.useRef)(null), QF = (0, KF.useRef)(null);
      (0, fr.e)(QF);
      const {
        config: YF,
        tier: zF,
        xpIntoTier: BF,
        xpForNextTier: JF,
        state: VF
      } = sF, tF = (0, SF.e)().userContext.getOwnedCosmeticPacks(), RF = (0, vG.k)(sF), pF = (0, KF.useRef)(!1), fF = null !== (cF = null === (IF = sF.claimable[0]) || void 0 === IF ? void 0 : IF.tier) && void 0 !== cF ? cF : Math.min(zF + 1, YF.tierCount);
      (0, KF.useLayoutEffect)((() => {
        if (pF.current) return;
        const FF = GF.current,
          cF = FF.querySelector(`[data-tier="${fF}"]`).getBoundingClientRect(),
          IF = FF.getBoundingClientRect();
        FF.scrollLeft += cF.left - IF.left - .3 * FF.clientWidth, FF.scrollTop += cF.top - IF.top - .3 * FF.clientHeight
      }), [fF]), (0, KF.useEffect)((() => {
        const FF = GF.current;

        function cF(cF) {
          pF.current = !0, Math.abs(cF.deltaY) <= Math.abs(cF.deltaX) || FF.scrollWidth <= FF.clientWidth || (cF.preventDefault(), FF.scrollLeft += cF.deltaY)
        }
        return FF.addEventListener("wheel", cF, {
          passive: !1
        }), () => {
          FF.removeEventListener("wheel", cF)
        }
      }), []);
      const MF = JF > 0 ? BF / JF : 1;
      return (0, kF.jsxs)("div", {
        className: uF()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !VF.hasHyperRank
        }),
        children: [(0, kF.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, kF.jsxs)("div", {
            className: uF()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !VF.hasHyperRank
            }),
            ref: QF,
            children: [(0, kF.jsx)(uk.c, {
              track: "hyper",
              name: rF("seasonPass:hyperTrack"),
              locked: !VF.hasHyperRank
            }), !VF.hasHyperRank && (0, kF.jsx)(xk, {
              waitingCount: iF
            })]
          }), (0, kF.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, kF.jsx)(uk.c, {
              track: "free",
              name: rF("seasonPass:freeTrack")
            })
          })]
        }), (0, kF.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: GF,
          onPointerDown: () => {
            pF.current = !0
          },
          children: (0, kF.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [YF.tiers.map((FF => {
              const cF = FF.tier,
                IF = function(FF, cF, IF) {
                  if (FF <= cF) return "reached";
                  return IF && FF === cF + 1 ? "earning" : "locked"
                }(cF, zF, RF),
                KF = "earning" === IF;
              return (0, kF.jsx)(Tk, {
                tierRewards: FF,
                final: cF === YF.tierCount,
                nodeState: IF,
                progress: KF ? MF : 0,
                freeState: sF.tileState({
                  tier: cF,
                  track: "free"
                }),
                hyperState: sF.tileState({
                  tier: cF,
                  track: "hyper"
                }),
                freeClaiming: AF.has((0, vG.n)({
                  tier: cF,
                  track: "free"
                })),
                hyperClaiming: AF.has((0, vG.n)({
                  tier: cF,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, tr.g)(YF, {
                  tier: cF,
                  track: "free"
                }, tF),
                hyperOwnedSuperGems: (0, tr.g)(YF, {
                  tier: cF,
                  track: "hyper"
                }, tF),
                hasHyperRank: VF.hasHyperRank,
                onClaim: oF
              }, cF)
            })), (0, kF.jsx)(ak, {
              view: sF
            })]
          })
        })]
      })
    }
    const Tk = (0, KF.memo)((function(FF) {
      let {
        tierRewards: cF,
        final: IF,
        nodeState: KF,
        progress: sF,
        freeState: AF,
        hyperState: iF,
        freeClaiming: bF,
        hyperClaiming: oF,
        freeOwnedSuperGems: rF,
        hyperOwnedSuperGems: GF,
        hasHyperRank: QF,
        onClaim: YF
      } = FF;
      const {
        tier: zF
      } = cF;
      return (0, kF.jsxs)("div", {
        className: uF()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: IF
        }),
        "data-tier": zF,
        children: [(0, kF.jsx)(Xk, {
          tier: zF,
          track: "hyper",
          reward: cF.hyper,
          tileState: iF,
          claiming: oF,
          ownedSuperGems: GF,
          hyperMark: dk(QF, iF),
          final: IF,
          onClaim: YF
        }), (0, kF.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, kF.jsx)("span", {
            className: uF()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === KF
            }),
            children: "earning" === KF && (0, kF.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * sF + "%"
              }
            })
          }), (0, kF.jsx)("span", {
            className: uF()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === KF
            })
          }), (0, kF.jsx)(qk.c, {
            tier: zF,
            state: KF,
            progress: sF
          })]
        }), (0, kF.jsx)(Xk, {
          tier: zF,
          track: "free",
          reward: cF.free,
          tileState: AF,
          claiming: bF,
          ownedSuperGems: rF,
          hyperMark: null,
          final: IF,
          onClaim: YF
        })]
      })
    }));

    function dk(FF, cF) {
      return FF ? null : "claimed" === cF ? "bolt" : "padlock"
    }

    function Xk(FF) {
      let {
        tier: cF,
        track: IF,
        reward: KF,
        tileState: sF,
        claiming: AF,
        ownedSuperGems: uF,
        hyperMark: iF,
        final: oF,
        onClaim: rF
      } = FF;
      const {
        t: GF
      } = (0, bF.F)();
      return KF ? (0, kF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${IF}`,
        children: (0, kF.jsx)(Ak.d, {
          reward: KF,
          tileState: sF,
          track: IF,
          size: "large",
          onClaim: () => {
            rF({
              tier: cF,
              track: IF
            })
          },
          claiming: AF,
          hyperMark: iF,
          ownedSuperGems: uF,
          onPreview: () => {
            Rk(KF, {
              tier: cF,
              track: IF
            })
          },
          children: oF && (0, kF.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: GF("seasonPass:finalReward")
          })
        })
      }) : (0, kF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${IF}`
      })
    }
    var yk = IF(5988),
      lk = IF(4323);

    function Hk(FF, cF) {
      return null === FF ? {
        name: cF("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ok(FF)
    }

    function Ok(FF) {
      var cF;
      return {
        name: null !== (cF = Mo.c[FF].displayName) && void 0 !== cF ? cF : FF,
        previewUrl: (0, lk.c)(FF)
      }
    }

    function Uk(FF) {
      let {
        className: cF,
        onBeforeOpen: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return (0, bc.usePurchasesAllowed)() ? (0, kF.jsxs)(rF.m, {
        className: cF,
        onClick: () => {
          null === IF || void 0 === IF || IF(), (0, Pc.o)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, kF.jsx)(iF.b, {
          name: "gift"
        }), " ", KF("store:sendGift")]
      }) : null
    }

    function hk(FF, cF, IF) {
      let KF = null;
      return null !== IF && (KF = IF.unlocked[cF] ? 0 : FF.superGems - IF.superGems), {
        pack: FF.pack,
        earnedBy: (0, kF.jsx)(SG.e, {
          amount: FF.superGems
        }),
        toGo: KF
      }
    }

    function mk(FF, cF) {
      pk((0, kF.jsx)(nk, {
        prize: FF,
        accruing: cF
      }))
    }

    function nk(FF) {
      let {
        prize: {
          pack: cF,
          earnedBy: IF,
          toGo: sF
        },
        accruing: AF
      } = FF;
      const {
        t: oF
      } = (0, bF.F)(), rF = Hk(cF, oF), GF = (0, KF.useMemo)((() => null === cF ? null : (0, tr.k)(cF)), [cF]), QF = function(FF, cF, IF) {
        if (null === cF) return null;
        if (0 === cF) return FF("seasonPass:giftingUnlocked");
        return IF ? FF("seasonPass:giftingPreviewLocked", {
          superGems: cF.toLocaleString()
        }) : FF("seasonPass:seasonOver")
      }(oF, sF, AF);
      return (0, kF.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, kF.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, kF.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: IF
          }), (0, kF.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, kF.jsx)(iF.b, {
              name: "gift"
            }), oF("seasonPass:giftingTab")]
          })]
        }), (0, kF.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: rF.name
        }), (0, kF.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== GF && (0, kF.jsx)(Ck, {
            outfit: GF
          }), null === GF && (0, kF.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, kF.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== rF.previewUrl && (0, kF.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: rF.previewUrl,
                alt: "",
                draggable: !1
              }), null === rF.previewUrl && (0, kF.jsx)(iF.b, {
                name: "crown"
              })]
            })
          })]
        }), null === cF && (0, kF.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: oF("seasonPass:giftingUltraCharacterText")
        }), null !== QF && (0, kF.jsxs)("div", {
          className: uF()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === sF
          }),
          children: [(0, kF.jsx)(iF.b, {
            name: 0 === sF ? "check" : "lock"
          }), QF]
        }), 0 !== sF && AF && (0, kF.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, kF.jsx)(Uk, {
            onBeforeOpen: fk
          })
        })]
      })
    }

    function Zk(FF) {
      let {
        config: cF,
        own: IF,
        accruing: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)();
      return (0, kF.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, kF.jsxs)("div", {
          children: [(0, kF.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, kF.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: sF("seasonPass:giftingExplainerTitle")
            }), (0, kF.jsx)(qG.d, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, kF.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, kF.jsx)("li", {
                  children: sF("seasonPass:giftingUltraCharacterText")
                }), (0, kF.jsx)("li", {
                  children: sF("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, kF.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: sF("seasonPass:giftingExplainerText")
          })]
        }), (0, kF.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [cF.tiers.map(((FF, cF) => (0, kF.jsx)(jk, {
            prize: hk(FF, cF, IF),
            accruing: KF
          }, FF.pack))), (0, kF.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), (0, kF.jsx)(jk, {
            prize: {
              pack: cF.topPack,
              earnedBy: sF("seasonPass:giftingTopPlaces", {
                places: cF.topPackPlaces
              }),
              toGo: null !== IF && void 0 !== IF && IF.topPackOwned ? 0 : null
            },
            accruing: KF
          }), (0, kF.jsx)(jk, {
            prize: {
              pack: null,
              earnedBy: sF("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: KF
          })]
        }), KF && (0, kF.jsx)(Uk, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function jk(FF) {
      let {
        prize: cF,
        accruing: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)(), sF = Hk(cF.pack, KF);
      return (0, kF.jsxs)("button", {
        type: "button",
        className: uF()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === cF.pack
        }),
        onClick: () => {
          mk(cF, IF)
        },
        children: [(0, kF.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== sF.previewUrl && (0, kF.jsx)("img", {
            src: sF.previewUrl,
            alt: "",
            draggable: !1
          }), null === sF.previewUrl && (0, kF.jsx)(iF.b, {
            name: "crown"
          })]
        }), (0, kF.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: sF.name
        }), (0, kF.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: cF.earnedBy
        })]
      })
    }
    var Nk = IF(5995),
      wk = IF(4348);

    function Ek(FF) {
      let {
        leaderboard: cF,
        config: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)(), sF = (0, yk.e)(cF), AF = (0, lk.c)(IF.topPack), oF = (0, Nk.g)(IF.tiers, cF.own.superGems) ? cF.own.superGems : null, rF = IF.tiers.length;
      return (0, kF.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, kF.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: KF("seasonPass:giftingLeaderboard")
        }), 0 === cF.entries.length && (0, kF.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: KF("seasonPass:giftingEmpty")
        }), cF.entries.length > 0 && (0, kF.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: cF.entries.map((FF => (0, kF.jsxs)("li", {
            className: uF()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: FF.isOwn,
              SeasonGiftingRowTop: null !== FF.topPlace
            }),
            children: [(0, kF.jsx)("span", {
              className: "SeasonGiftingRank",
              children: FF.rank
            }), (0, kF.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, kF.jsx)(wo.f, {
                playerSocialPreview: {
                  ...FF.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === FF.topPlace && (0, kF.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: KF("seasonPass:giftingWinsCharacter"),
              "aria-label": KF("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, kF.jsx)(iF.b, {
                name: "crown"
              })
            }), null !== FF.topPlace && null !== AF && (0, kF.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: AF,
              alt: KF("seasonPass:giftingWinsCape"),
              title: KF("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, kF.jsx)(gk, {
              superGems: FF.superGems,
              lastTier: rF
            })]
          }, FF.player.name)))
        }), null !== sF && (0, kF.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof sF && (0, kF.jsxs)(kF.Fragment, {
            children: [(0, kF.jsx)("span", {
              className: "SeasonGiftingRank",
              children: sF.toLocaleString()
            }), (0, kF.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: KF("seasonPass:giftingYou")
            })]
          }), "unnumbered" === sF && (0, kF.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: KF("seasonPass:giftingYou")
          }), "unranked" === sF && (0, kF.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: KF("seasonPass:giftingNotRanked", {
              places: wk.g.toLocaleString()
            })
          }), (0, kF.jsx)(gk, {
            superGems: oF,
            lastTier: rF
          })]
        })]
      })
    }

    function gk(FF) {
      let {
        superGems: cF,
        lastTier: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return null === cF ? (0, kF.jsx)(qG.d, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: KF("seasonPass:giftingTotalsHidden", {
          tier: IF
        })
      }) : (0, kF.jsx)(SG.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: cF
      })
    }

    function Wk(FF) {
      let {
        config: cF,
        own: IF,
        accruing: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), {
        superGems: oF,
        unlocked: rF
      } = IF, GF = cF.tiers[cF.tiers.length - 1], QF = rF.every(Boolean), YF = Math.min((0, Nk.e)(cF.tiers, oF), cF.tiers.length - 1);
      return (0, kF.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, kF.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, kF.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: AF("seasonPass:giftingYourGifts")
          }), QF && sF && (0, kF.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: AF("seasonPass:giftingAllUnlocked")
          }), !sF && (0, kF.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: AF("seasonPass:seasonOver")
          })]
        }), (0, kF.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": AF("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": GF.superGems,
          "aria-valuenow": Math.min(oF, GF.superGems),
          "aria-valuetext": AF("seasonPass:giftingTotalA11y", {
            superGems: oF.toLocaleString()
          })
        }), (0, kF.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: cF.tiers.map(((FF, bF) => {
            const GF = Ok(FF.pack),
              QF = (0, yk.b)(cF.tiers, bF, oF);
            return (0, kF.jsxs)(KF.Fragment, {
              children: [(0, kF.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, kF.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * QF + "%"
                  }
                }), bF === YF && (0, kF.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": QF
                  },
                  children: (0, kF.jsx)(SG.e, {
                    amount: oF
                  })
                })]
              }), (0, kF.jsxs)("button", {
                type: "button",
                className: uF()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: rF[bF]
                }),
                onClick: () => {
                  mk(hk(FF, bF, IF), sF)
                },
                children: [(0, kF.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, kF.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: AF("seasonPass:previewTier", {
                      tier: bF + 1
                    })
                  }), null !== GF.previewUrl && (0, kF.jsx)("img", {
                    src: GF.previewUrl,
                    alt: "",
                    draggable: !1
                  }), rF[bF] && (0, kF.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: AF("seasonPass:giftingUnlocked"),
                    children: (0, kF.jsx)(iF.b, {
                      name: "check"
                    })
                  })]
                }), (0, kF.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: GF.name
                }), (0, kF.jsx)(SG.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: FF.superGems
                })]
              })]
            }, FF.pack)
          }))
        })]
      })
    }
    var vk = IF(6002);

    function FQ(FF) {
      let {
        seasonId: cF,
        config: IF,
        accruing: KF
      } = FF;
      const {
        t: sF
      } = (0, bF.F)(), {
        state: AF,
        retry: uF
      } = (0, vk.e)(cF, !0), iF = (0, SF.e)().userContext.getOwnedCosmeticPacks(), oF = "loaded" === AF.status ? {
        superGems: AF.leaderboard.own.superGems,
        unlocked: (0, yk.g)(IF.tiers, AF.leaderboard.own.superGems, iF),
        topPackOwned: iF.includes(IF.topPack)
      } : null;
      return (0, kF.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, kF.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === AF.status && (0, kF.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, kF.jsx)(DF.b, {})
          }), "error" === AF.status && (0, kF.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, kF.jsxs)("div", {
              className: "SeasonPassScreenNotice",
              children: [(0, kF.jsx)("p", {
                className: "SeasonPassScreenMessage",
                children: sF("seasonPass:errorLoadGifting")
              }), (0, kF.jsx)(rF.e, {
                className: "SeasonPassScreenRetry",
                onClick: uF,
                children: sF("seasonPass:retry")
              })]
            })
          }), "loaded" === AF.status && null !== oF && (0, kF.jsxs)(kF.Fragment, {
            children: [(0, kF.jsx)(Wk, {
              config: IF,
              own: oF,
              accruing: KF
            }), (0, kF.jsx)(Ek, {
              leaderboard: AF.leaderboard,
              config: IF
            })]
          })]
        }), (0, kF.jsx)(Zk, {
          config: IF,
          own: oF,
          accruing: KF
        })]
      })
    }

    function cQ(FF) {
      let {
        show: cF
      } = FF;
      return cF ? (0, kF.jsx)(IQ, {}) : null
    }

    function IQ() {
      const {
        t: FF
      } = (0, bF.F)(), cF = (0, WG.g)();
      (0, KF.useEffect)((() => fk), []);
      const [IF, sF] = (0, gG.e)((FF => {
        (0, lc.reportAnalyticsClick)({
          id: "season_pass.open",
          value: FF
        })
      }));
      return (0, kF.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === cF.status && (0, kF.jsx)(DF.b, {}), "error" === cF.status && (0, kF.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, kF.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: FF("seasonPass:errorLoad")
          }), (0, kF.jsx)(rF.e, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              WG.e.retry()
            },
            children: FF("seasonPass:retry")
          })]
        }), "noSeason" === cF.status && (0, kF.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, kF.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, tr.e)(FF)
          })
        }), "loaded" === cF.status && (0, kF.jsx)(KQ, {
          view: cF.view,
          claimingKeys: cF.claimingKeys,
          tab: IF,
          onTabChange: sF
        })]
      })
    }

    function KQ(FF) {
      let {
        view: cF,
        claimingKeys: IF,
        tab: KF,
        onTabChange: sF
      } = FF;
      const {
        t: AF
      } = (0, bF.F)(), iF = cF.config.gifting, oF = null !== iF && "gifting" === KF, rF = cF.config.tiers.filter((FF => "needsHyper" === cF.tileState({
        tier: FF.tier,
        track: "hyper"
      }))).length, GF = IF.size > 0;
      return (0, kF.jsxs)("div", {
        className: uF()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: oF
        }),
        children: [(0, kF.jsx)(sk, {
          view: cF,
          claiming: GF,
          tabs: null !== iF ? {
            value: KF,
            onChange: sF
          } : null
        }), oF && (0, kF.jsx)(FQ, {
          seasonId: cF.state.seasonId,
          config: iF,
          accruing: (0, vG.k)(cF)
        }, cF.state.seasonId), !oF && (0, kF.jsxs)(kF.Fragment, {
          children: [(0, kF.jsx)(Pk, {
            view: cF,
            claimingKeys: IF,
            hyperWaitingCount: rF,
            onClaim: sQ
          }), (0, kF.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, kF.jsx)(Kk, {
              count: cF.claimable.length,
              claiming: GF
            }), !cF.state.hasHyperRank && (0, kF.jsx)(xk, {
              waitingCount: rF
            })]
          })]
        })]
      })
    }

    function sQ(FF) {
      WG.e.claim(FF).catch((FF => {
        console.error("Failed to claim season pass reward", FF)
      }))
    }
    var AQ = IF(3604),
      uQ = IF(6380);
    var iQ = IF(4624),
      bQ = IF(36600);
    const oQ = (0, IF(3895).b)() ? {
        Label: (0, KF.lazy)((() => Promise.all([IF.e(277), IF.e(336), IF.e(276), IF.e(278), IF.e(337), IF.e(335)]).then((() => IF(44292))).then((FF => ({
          default: FF.AchievementsTabLabel
        }))))),
        Shown: (0, KF.lazy)((() => Promise.all([IF.e(277), IF.e(336), IF.e(276), IF.e(278), IF.e(337), IF.e(335)]).then((() => IF(44292))).then((FF => ({
          default: FF.AchievementsTabShown
        }))))),
        Body: (0, KF.lazy)((() => Promise.all([IF.e(277), IF.e(336), IF.e(276), IF.e(278), IF.e(337), IF.e(335)]).then((() => IF(44292)))))
      } : null,
      rQ = FF => {
        let {
          action: cF,
          padAction: IF
        } = FF;
        const {
          isTouchScreen: KF
        } = (0, CF.n)(["isTouchScreen"]), sF = (0, Bs.u)();
        return KF && !sF ? null : (0, kF.jsx)(bs.d, {
          className: "EverythingMenuTabKey",
          noaAction: cF,
          padHidesKey: !0,
          padMenuShortcut: IF
        })
      },
      GQ = (0, KF.memo)((function() {
        const {
          t: FF
        } = (0, bF.F)(), {
          gameState: cF,
          openEverythingMenuName: IF,
          crosshairGameView: AF,
          everythingMenuOverLoadingScreen: iF
        } = (0, CF.n)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: oF
        } = (0, SF.e)(), GF = (0, ru.i)(Date.now()), QF = (0, bc.usePurchasesAllowed)(), YF = (0, Pc.L)(), {
          view: zF
        } = (0, eI.x)(), BF = "dot" === YF || null === YF && "ready" === (null === zF || void 0 === zF ? void 0 : zF.kind), JF = (FF, cF) => (0, kF.jsx)(rQ, {
          action: FF,
          padAction: cF
        }), [VF, tF] = (0, KF.useState)(null), [pF, fF] = (0, KF.useState)(null), MF = (0, KF.useRef)(null), eF = (0, KF.useRef)(null);
        (0, KF.useEffect)((() => {
          var FF;
          const cF = null === (FF = eF.current) || void 0 === FF ? void 0 : FF.querySelector(".EverythingMenuTabActive");
          null === cF || void 0 === cF || cF.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [IF]);
        const DF = {
            ..."inGame" === cF ? {} : (0, rF.Y)({
              focusOnClick: !1
            }),
            ...Su.e
          },
          LF = FF => {
            const cF = (0, Vu.h)((cF => {
              (0, rF.V)(cF.currentTarget), CF.c.set({
                openEverythingMenuName: FF
              })
            }), "pointerup");
            return {
              ...DF,
              onPointerDown: FF => {
                DF.onPointerDown(FF), cF.onPointerDown(FF)
              },
              onPointerUp: FF => {
                DF.onPointerUp(FF), cF.onPointerUp(FF)
              },
              onClick: cF.onClick
            }
          },
          xF = oQ && (0, kF.jsx)("div", {
            ...LF(jc.B),
            "data-pad-tab": !0,
            "data-pad-selected": IF === jc.B ? "true" : void 0,
            className: uF()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: IF === jc.B
            }),
            children: (0, kF.jsx)(KF.Suspense, {
              fallback: null,
              children: (0, kF.jsx)(oQ.Label, {})
            })
          }),
          aF = null !== IF;
        (0, KF.useEffect)((() => {
          IF === jc.q.CUSTOMISATION ? (0, lc.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, AQ.g)()
          }) : null === IF && CF.c.get("everythingMenuOverLoadingScreen") && CF.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [IF]);
        const qF = IF !== jc.q.COSMETIC_SHOP && !AF,
          TF = IF === jc.q.SHOP;
        async function dF() {
          await async function() {
            if (!VF) return;
            await VF(), tF(null)
          }(), CF.c.set({
            openEverythingMenuName: null
          })
        }
        const XF = (0, KF.useRef)(null),
          yF = (0, KF.useCallback)((() => null !== XF.current && (0, CG.g)(XF.current)), []);

        function lF() {
          yF() || dF()
        }(0, KF.useEffect)((() => (0, So.z)(yF)), [yF]);
        const HF = (0, KF.useMemo)((() => "inGame" === cF ? {
            text: FF("settingsMenu:exitGame"),
            onClick: () => {
              (0, LG.e)()
            }
          } : (0, PF.isDiscordClient)() ? {
            text: FF("settingsMenu:exitGame"),
            onClick: () => {
              Zc.j.discordActivity().then((FF => {
                FF.exit("User exited the game")
              }))
            }
          } : null), [cF, FF]),
          OF = aF && !AF,
          UF = "inGame" !== cF,
          hF = OF && UF,
          mF = UF || IF === jc.B;
        (0, KF.useLayoutEffect)((() => {
          if (hF) return CF.c.set({
            menuCoversPage: !0
          }), () => {
            CF.c.set({
              menuCoversPage: !1
            })
          }
        }), [hF]);
        const nF = (0, KF.useRef)(null);
        ! function(FF, cF) {
          (0, KF.useEffect)((() => {
            var IF;
            const KF = (0, uQ.f)();
            if (!cF || null === KF || !(0, uQ.b)({
                site: PF.siteUsed,
                isMobileApp: (0, RF.isMobileApp)(),
                isTouchScreen: CF.c.get("isTouchScreen")
              })) return;
            const sF = null === (IF = FF.current) || void 0 === IF ? void 0 : IF.querySelector(".EverythingMenuBackButton");
            return sF ? KF(sF) : void 0
          }), [FF, cF])
        }(nF, OF && !(0, So.i)(IF) && "inGame" === cF);
        const ZF = (0, kF.jsx)("div", {
          className: uF()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== pF
          }),
          onClick: lF,
          children: (0, kF.jsx)(rF.j, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, kF.jsx)(tu.e, {
          showing: aF,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: TF,
          doGameplayStartStopOnShow: "inGame" === cF,
          children: (0, kF.jsx)(pu.d, {
            className: uF()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: iF
            }),
            show: OF,
            children: (0, kF.jsx)(Ru.c, {
              close: lF,
              togglePointerLock: !1,
              children: (0, kF.jsxs)("div", {
                className: "EverythingMenu",
                ref: nF,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": mF ? "1" : "0.85"
                },
                children: [!(0, So.i)(IF) && (0, kF.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, kF.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [HF && (0, kF.jsx)(rF.d, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        HF.onClick()
                      },
                      children: HF.text
                    }), aF && QF && (0, kF.jsx)("div", {
                      ...DF,
                      className: "EverythingMenuWallet",
                      title: FF("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Pc.o)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, kF.jsx)(DG.i, {})
                    })]
                  }), (0, kF.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: eF,
                    "data-pad-tabs": "1",
                    children: [(0, kF.jsxs)("div", {
                      ...LF(jc.q.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": IF === jc.q.SETTINGS ? "true" : void 0,
                      className: uF()("EverythingMenuTab", {
                        EverythingMenuTabActive: IF === jc.q.SETTINGS
                      }),
                      children: [FF("general:settings"), JF("OpenSettings", "pause")]
                    }), (0, kF.jsxs)("div", {
                      ...LF(jc.q.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": IF === jc.q.CUSTOMISATION ? "true" : void 0,
                      className: uF()("EverythingMenuTab", {
                        EverythingMenuTabActive: IF === jc.q.CUSTOMISATION
                      }),
                      children: [FF("general:player"), JF("OpenCharacterCustomization")]
                    }), RF.featureFlags.useSocialFeatures && (0, kF.jsxs)("div", {
                      ...LF(jc.q.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": IF === jc.q.SOCIAL ? "true" : void 0,
                      className: uF()("EverythingMenuTab", {
                        EverythingMenuTabActive: IF === jc.q.SOCIAL
                      }),
                      ...(0, lc.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, IF === jc.q.SOCIAL),
                      children: [FF("socialBar:social"), (0, kF.jsx)(EG.c, {})]
                    }), GF && (0, kF.jsx)("div", {
                      ...LF(jc.q.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": IF === jc.q.SEASON_PASS ? "true" : void 0,
                      className: uF()("EverythingMenuTab", {
                        EverythingMenuTabActive: IF === jc.q.SEASON_PASS
                      }),
                      children: (0, tr.z)(FF, GF.seasonId)
                    }), xF && oQ && (0, kF.jsx)(KF.Suspense, {
                      fallback: xF,
                      children: (0, kF.jsx)(oQ.Shown, {
                        children: xF
                      })
                    }), (0, eI.q)(zF) && (0, kF.jsxs)("div", {
                      ...LF(jc.q.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": IF === jc.q.COSMETIC_SHOP ? "true" : void 0,
                      className: uF()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: IF === jc.q.COSMETIC_SHOP
                      }),
                      children: [(0, kF.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: FF("store:title")
                      }), "new" === YF && (0, kF.jsx)(pr, {}), BF && (0, kF.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === cF && (0, kF.jsxs)("div", {
                      ...LF(jc.q.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": IF === jc.q.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: uF()("EverythingMenuTab", {
                        EverythingMenuTabActive: IF === jc.q.LOBBY_LEADERBOARD
                      }),
                      children: [FF("general:lobby"), JF("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, kF.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: ZF
                  })]
                }), (0, So.i)(IF) && null === pF && ZF, (0, So.i)(IF) && null !== pF && (0, sF.createPortal)(ZF, pF), (0, kF.jsxs)("div", {
                  ref: XF,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, kF.jsx)(bu, {
                    show: IF === jc.q.SETTINGS,
                    setBeforeResumeCallback: tF
                  }), (0, kF.jsx)(zu, {
                    show: IF === jc.q.CUSTOMISATION
                  }), (0, kF.jsx)(Cb.Provider, {
                    value: fF,
                    children: (0, kF.jsx)(KF.Suspense, {
                      fallback: null,
                      children: (0, kF.jsx)(ko, {
                        show: IF === jc.q.SHOP
                      })
                    })
                  }), (0, kF.jsx)(po, {
                    show: IF === jc.q.LOBBY_LEADERBOARD
                  }), QF && (0, kF.jsx)(eG, {
                    show: IF === jc.q.COSMETIC_SHOP
                  }), !QF && (0, kF.jsx)(kG, {
                    show: IF === jc.q.COSMETIC_SHOP
                  }), (0, kF.jsx)(NG, {
                    show: IF === jc.q.SOCIAL
                  }), (0, kF.jsx)(cQ, {
                    show: IF === jc.q.SEASON_PASS
                  }), oQ && IF === jc.B && (0, kF.jsx)(KF.Suspense, {
                    fallback: null,
                    children: (0, kF.jsx)(oQ.Body, {})
                  })]
                }), (0, kF.jsx)(KF.Suspense, {
                  fallback: null,
                  children: (0, kF.jsx)(bQ.d, {})
                }), !(0, RF.isMobileApp)() && (0, iQ.k)() && (0, fu.f)(oF.getPlayerRanks()) && (0, kF.jsx)(pu.d, {
                  ref: MF,
                  className: uF()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: TF
                  }),
                  show: qF,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, kF.jsx)(xG.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: MF
                    },
                    showing: aF && qF,
                    verticalAlign: "center",
                    horizontalAlign: TF ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36554: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => YF,
      g: () => BF
    });
    IF(36562);
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1393),
      iF = IF(1714),
      bF = IF(4e3),
      oF = IF(1625),
      rF = IF(3722),
      GF = IF(4772),
      kF = IF(3377),
      QF = IF(1490);

    function YF(FF) {
      let {
        endsAt: cF,
        className: IF,
        children: KF
      } = FF;
      return (0, QF.jsxs)("span", {
        className: AF()("NewPlayerDealClock", IF),
        children: [(0, QF.jsx)(oF.b, {
          name: "hourglass"
        }), (0, QF.jsx)(bF.f, {
          toTime: cF
        }), KF]
      })
    }

    function zF(FF) {
      let {
        offered: cF,
        needsLogin: IF,
        busy: KF,
        highlight: sF,
        lit: bF,
        onBuy: oF
      } = FF;
      const {
        t: YF
      } = (0, uF.F)(), {
        pack: zF
      } = cF, BF = (0, GF.f)(cF.package);
      return (0, QF.jsxs)("div", {
        className: AF()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: sF
        }),
        children: [(0, QF.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [bF && (0, QF.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, QF.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, QF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, QF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, QF.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, QF.jsx)("img", {
            src: kF.c[cF.tier],
            alt: "",
            draggable: !1
          }), (0, QF.jsx)("span", {
            className: "NewPlayerDealTag",
            children: YF("newPlayerDeal:tag")
          })]
        }), (0, QF.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, QF.jsx)(rF.e, {
            className: "NewPlayerDealPackAmount",
            amount: zF.gems
          }), (0, QF.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: YF("newPlayerDeal:split", {
              usual: zF.usualGems.toLocaleString(),
              bonus: (zF.gems - zF.usualGems).toLocaleString()
            })
          })]
        }), (0, QF.jsx)(iF.m, {
          className: "NewPlayerDealBuy",
          loading: KF,
          onClick: oF,
          ariaLabel: YF("newPlayerDeal:buyLabel", {
            amount: zF.gems.toLocaleString(),
            price: BF
          }),
          children: YF(IF ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: BF
          })
        })]
      })
    }

    function BF(FF) {
      let {
        view: cF,
        needsLogin: IF,
        busy: sF,
        highlight: iF,
        lit: bF = !1,
        limitBelow: oF = !0,
        onBuy: rF
      } = FF;
      const {
        t: GF
      } = (0, uF.F)();
      return (0, QF.jsxs)("div", {
        className: AF()("NewPlayerDealPacks", cF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [cF.packs.map(((FF, cF) => (0, QF.jsxs)(KF.Fragment, {
          children: [cF > 0 && (0, QF.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, QF.jsx)("i", {})
          }), (0, QF.jsx)(zF, {
            offered: FF,
            needsLogin: IF,
            busy: sF,
            highlight: iF === FF.pack.packageId,
            lit: bF,
            onBuy: () => {
              rF(FF)
            }
          })]
        }, FF.pack.packageId))), oF && (0, QF.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, QF.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: GF("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36571: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => pF,
      c: () => MF
    });
    IF(36562);
    var KF = IF(4763),
      sF = IF(1745),
      AF = IF(4752),
      uF = IF(4728),
      iF = IF(4243),
      bF = IF(4252),
      oF = IF(1393),
      rF = IF(1590),
      GF = IF(1316),
      kF = IF(1714),
      QF = IF(1625),
      YF = IF(3722),
      zF = IF(4029),
      BF = IF(3972),
      JF = IF(3976),
      SF = IF(3985),
      VF = IF(1490);
    const tF = new iF.d(bF.getBillingClient, bF.addPurchaseRecordListener);

    function RF(FF, cF) {
      null !== FF && (0, BF.l)(FF) || ((0, sF.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${cF.pack.packageId}`
      }), null !== FF && (0, BF.q)(FF), pF(cF.pack.gems))
    }

    function pF(FF) {
      rF.NotificationProvider.showCustomPopup({
        body: cF => (0, VF.jsx)(fF, {
          gems: FF,
          close: cF
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function fF(FF) {
      let {
        gems: cF,
        close: IF
      } = FF;
      const {
        t: KF
      } = (0, oF.F)();
      return (0, VF.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, VF.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, VF.jsx)(QF.b, {
            name: "circle-check"
          }), (0, VF.jsx)(YF.e, {
            amount: cF
          }), (0, VF.jsx)("span", {
            children: KF("newPlayerDeal:added")
          })]
        }), (0, VF.jsx)(kF.m, {
          className: "NewPlayerDealAddedOk",
          onClick: IF,
          children: KF("general:ok")
        })]
      })
    }

    function MF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: IF
      } = (0, GF.e)(), sF = (FF, IF) => {
        cF(), (0, AF.b)(FF, IF, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: iF,
        notice: oF,
        buy: rF
      } = (0, uF.d)(sF), kF = (0, bF.usePageBillingEligible)(IF), QF = (0, JF.k)(), YF = null === QF ? !kF : QF.guest && !IF.isLoggedIn();
      return {
        purchaseUnderWay: iF,
        notice: oF,
        needsLogin: YF,
        buyPack: function(cF, AF) {
          (0, BF.y)("new_player_deal.buy", (0, SF.c)(cF.arm, FF, AF.pack.packageId)), null === QF ? rF(function(FF) {
            return {
              sku: FF.pack.packageId,
              tier: FF.tier,
              amount: FF.pack.gems,
              bonusPercent: 0,
              package: FF.package
            }
          }(AF), null, "newPlayerDeal", {
            followPending: !1
          }).then((FF => {
            ! function(FF, cF, IF) {
              const sF = (0, BF.c)(cF);
              switch (FF.kind) {
                case "completed":
                  RF(sF, IF);
                  break;
                case "pending":
                case "blocked":
                  tF.followForPage(FF.intentId, (() => {
                    zF.premiumCurrencyWalletStore.refresh(), RF(sF, IF)
                  }));
                  break;
                case "unknownPackage":
                  (0, BF.D)(cF, null);
                  break;
                case "failed":
                  FF.errorKey === KF.e.newPlayerDealUnavailable && (0, BF.D)(cF, null)
              }
            }(FF, IF, AF)
          })) : YF ? sF(AF.pack.packageId, null) : RF((0, BF.c)(IF), AF)
        }
      }
    }
  },
  36460: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF
    });
    var KF = IF(1745),
      sF = IF(1740),
      AF = IF(2460),
      uF = IF(2249),
      iF = IF(1490);

    function bF(FF) {
      return Array.isArray(FF) ? FF.map((FF => "object" === typeof FF && "style" in FF && FF.style ? {
        ...FF,
        style: {
          ...FF.style,
          colour: void 0,
          color: void 0
        }
      } : FF)) : FF
    }

    function oF(FF) {
      var cF, IF;
      let {
        title: oF,
        buttonText: rF,
        onClick: GF,
        analyticsClick: kF,
        touchPressOn: QF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, KF.getAnalyticsClickAttributes)(kF),
        ...QF ? (0, sF.h)(GF, QF) : {
          onClick: GF
        },
        children: [(0, iF.jsx)(AF.e, {
          className: "ShopHyperOfferLogo"
        }), (0, iF.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, iF.jsx)(uF.d, {
            text: null !== (cF = bF(oF)) && void 0 !== cF ? cF : ""
          })
        }), (0, iF.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, iF.jsx)(uF.d, {
            text: null !== (IF = bF(rF)) && void 0 !== IF ? IF : ""
          })
        })]
      })
    }
  },
  36314: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(5962),
      uF = IF(1393),
      iF = IF(1625),
      bF = IF(1714),
      oF = IF(1756),
      rF = IF(1590),
      GF = IF(3890),
      kF = IF(1490);
    const QF = {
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

    function YF(FF) {
      let {
        platform: cF
      } = FF;
      const IF = "youtube" === cF;
      return (0, kF.jsxs)("span", {
        className: sF()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: IF
        }),
        children: [IF && (0, kF.jsx)(GF.b, {
          variant: "white"
        }), !IF && (0, kF.jsx)(iF.b, {
          name: QF[cF].icon,
          kit: "brands"
        })]
      })
    }

    function zF(FF) {
      let {
        platform: cF,
        link: IF,
        editable: KF,
        userContext: sF,
        onLinksUpdated: GF
      } = FF;
      const {
        t: zF
      } = (0, uF.F)(), BF = QF[cF];
      if (!IF && !KF) return null;

      function JF() {
        var FF;
        if (!sF || !GF) return;
        rF.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: BF.name
            }
          },
          prefixText: AF.w[cF],
          placeholderText: "playBloxd",
          initialValue: null !== (FF = null === IF || void 0 === IF ? void 0 : IF.handle) && void 0 !== FF ? FF : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: IF ? "general:remove" : void 0
        }).getResult().then((async FF => {
          if ("notificationTornDown" !== FF && null !== FF) try {
            "submit" === FF.type ? await oF.d.setSocialLink(sF, cF, FF.value) : await oF.d.clearSocialLink(sF, cF), GF()
          } catch (IF) {
            console.error("Failed to update social link", IF), rF.NotificationProvider.showAlertPopup({
              title: IF.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (IF) {
        const FF = `@${IF.handle}`;
        return (0, kF.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: BF.color
          },
          href: IF.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, kF.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, kF.jsx)(YF, {
              platform: cF
            }), (0, kF.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, kF.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: FF
              })
            })]
          }), KF && (0, kF.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, bF.Y)({
              stopPropagation: !0
            }),
            onClick: FF => {
              FF.stopPropagation(), FF.preventDefault(), JF()
            },
            children: (0, kF.jsx)(iF.b, {
              name: "pen-to-square"
            })
          }), !KF && (0, kF.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, kF.jsx)(iF.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, kF.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: BF.color
        },
        ...(0, bF.Y)(),
        onClick: () => {
          JF()
        },
        children: [(0, kF.jsx)(YF, {
          platform: cF
        }), (0, kF.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, kF.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: BF.name
          }), (0, kF.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: zF("homePage:profileSocialLinkAdd")
          })]
        }), (0, kF.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, kF.jsx)(iF.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function BF(FF) {
      let {
        socialLinks: cF,
        editable: IF = !1,
        userContext: KF,
        onLinksUpdated: sF
      } = FF;
      if (!IF && 0 === cF.length) return null;
      const uF = new Map(cF.map((FF => [FF.platform, FF]))),
        iF = IF ? AF.t : cF.map((FF => FF.platform));
      return (0, kF.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, kF.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: iF.map((FF => (0, kF.jsx)(zF, {
            platform: FF,
            link: uF.get(FF),
            editable: IF,
            userContext: KF,
            onLinksUpdated: sF
          }, FF)))
        })
      })
    }
  },
  36503: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1490);

    function uF(FF) {
      let {
        owned: cF,
        total: IF
      } = FF;
      return IF <= 1 ? null : (0, AF.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: IF
        }, ((FF, IF) => (0, AF.jsx)("span", {
          className: sF()("TierPip", {
            Filled: IF < cF
          })
        }, IF)))
      })
    }
  },
  36549: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(83),
      sF = IF(5212);

    function AF() {
      const [FF, cF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        let FF = !0;
        return (0, sF.g)().then((() => {
          FF && cF(!0)
        })), () => {
          FF = !1
        }
      }), []), FF
    }
  },
  36580: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(2300),
      sF = IF(1756);
    const AF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(FF, cF) {
        FF !== this.userContext && this.sendHeld(), this.userContext = FF;
        for (const [KF, sF] of cF) this.pending.set(KF, sF);
        if (null !== this.timer) return;
        const IF = this.lastSentAt + 1100 - Date.now();
        IF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), IF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const cF = Array.from(this.pending, (FF => {
          let [cF, IF] = FF;
          return {
            HI: cF,
            OI: IF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sF.d.updateCosmetics(FF, cF).catch((FF => {
          console.error("Failed to update cosmetics", FF)
        }))
      }
    };

    function uF(FF, cF) {
      for (const [IF, KF] of cF) FF.setPlayerCosmetics(IF, KF);
      if (null === KF.gameBridge.latest("connectedGame").websocketUrl) AF.save(FF, cF);
      else
        for (const [IF, sF] of cF) KF.gameBridge.send("updateMyCosmetic", {
          HI: IF,
          OI: sF
        })
    }
  },
  36583: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF,
      f: () => YF,
      i: () => rF,
      k: () => JF,
      m: () => oF,
      o: () => GF,
      s: () => zF,
      t: () => QF
    });
    var KF = IF(3440),
      sF = IF(1821),
      AF = IF(3444),
      uF = IF(1826),
      iF = IF(36585),
      bF = IF(771);

    function oF(FF, cF, IF) {
      return !(0, KF.t)(FF, cF) && !(0, KF.A)(FF, cF, IF)
    }

    function rF(FF, cF, IF, KF) {
      return Object.entries(FF).filter((FF => {
        let [sF, AF] = FF;
        return cF[sF] !== AF && !oF(sF, AF, IF) && !KF(sF, AF)
      }))
    }

    function GF(FF, cF) {
      return !(0, KF.x)(FF, cF)
    }

    function kF(FF) {
      return Object.entries(FF).filter((FF => {
        let [cF, IF] = FF;
        return !(0, KF.t)(cF, IF)
      }))
    }

    function QF(FF, cF) {
      return GF(FF, cF) && kF(FF).some((FF => {
        let [IF, sF] = FF;
        return (0, KF.A)(IF, sF, cF)
      }))
    }

    function YF(FF) {
      return sF.m.find((cF => (0, sF.f)(cF) === FF))
    }

    function zF(FF, cF) {
      return sF.s.includes(FF) && null === (0, KF.n)(FF, cF)
    }

    function BF(FF, cF, IF) {
      var sF;
      if (!oF(FF, cF, IF)) return null;
      const uF = (0, AF.j)(FF, cF).cosmeticPack;
      return zF(uF, IF) ? uF : null !== (sF = (0, KF.f)(FF, cF).find((FF => zF(FF, IF)))) && void 0 !== sF ? sF : null
    }

    function JF(FF, cF, IF) {
      const AF = function(FF, cF) {
          for (const [sF, AF] of Object.entries(uF.c)) {
            var IF;
            if (!(0, iF.f)(AF.cosmetics, FF) || !GF(AF.cosmetics, cF)) continue;
            const uF = null !== (IF = YF(sF)) && void 0 !== IF ? IF : AF.cosmeticPack;
            if (Object.entries(AF.cosmetics).every((FF => {
                let [IF, sF] = FF;
                return !oF(IF, sF, cF) || (0, KF.c)(uF, IF, sF)
              })) && zF(uF, cF)) return uF
          }
          return null
        }(cF, IF),
        rF = null === AF ? [] : [{
          kind: "characters",
          pack: AF
        }],
        kF = "characters" === FF ? bF.w : [FF, ...bF.w.filter((cF => cF !== FF))];
      for (const uF of kF) {
        const FF = cF[uF];
        if (void 0 === FF || null !== AF && (0, KF.c)(AF, uF, FF)) continue;
        const iF = BF(uF, FF, IF);
        if (null === iF) continue;
        const bF = void 0 === (0, sF.f)(iF) ? -1 : rF.findIndex((FF => FF.pack === iF)); - 1 === bF ? rF.push({
          kind: uF,
          pack: iF
        }) : rF[bF] = {
          kind: "characters",
          pack: iF
        }
      }
      return rF
    }
  },
  36397: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      i: () => YF
    });
    IF(36405);
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(36388);

    function iF(FF, cF) {
      return Math.max(1, Math.round(FF * cF))
    }

    function bF(FF, cF) {
      const IF = cF * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        KF = function(FF, cF) {
          if (FF.lines) return iF(FF.lineThickness, cF) % 2;
          if (FF.dot) return iF(FF.dotSize, cF) % 2;
          return oF(FF, cF) % 2
        }(FF, cF),
        sF = rF(FF.lineThickness * IF, KF),
        AF = iF(FF.lineLength, IF),
        uF = Math.round(FF.gap * IF),
        bF = FF.outline > 0 ? iF(FF.outline, IF) : 0,
        kF = [];
      if (FF.lines && (kF.push({
          x: sF + uF,
          y: 0,
          w: AF,
          h: sF,
          arm: "right"
        }), kF.push({
          x: -uF - AF,
          y: 0,
          w: AF,
          h: sF,
          arm: "left"
        }), kF.push({
          x: 0,
          y: sF + uF,
          w: sF,
          h: AF,
          arm: "down"
        }), FF.tStyle || kF.push({
          x: 0,
          y: -uF - AF,
          w: sF,
          h: AF,
          arm: "up"
        }), 0 === uF && kF.push({
          x: 0,
          y: 0,
          w: sF,
          h: sF
        })), FF.dot) {
        const cF = rF(FF.dotSize * IF, KF),
          AF = FF.lines && 0 === uF && FF.dotSize > FF.lineThickness ? Math.max(cF, sF + 2) : cF,
          iF = (sF - AF) / 2;
        kF.push({
          x: iF,
          y: iF,
          w: AF,
          h: AF
        })
      }
      const QF = kF.map((FF => ({
        ...FF,
        x: FF.x - bF,
        y: FF.y - bF,
        w: FF.w + 2 * bF,
        h: FF.h + 2 * bF
      })));
      let YF = null,
        zF = null;
      if (FF.circle) {
        const cF = iF(FF.circleThickness, IF),
          AF = function(FF, cF) {
            return FF + (FF % 2 === cF ? 0 : 1)
          }(oF(FF, IF), KF),
          uF = (sF - AF) / 2;
        YF = GF(uF, AF, cF), bF > 0 && (zF = GF(uF - bF, AF + 2 * bF, cF + 2 * bF))
      }
      return {
        cell: sF,
        fills: kF,
        outlines: bF > 0 ? QF : [],
        ring: YF,
        ringOutline: zF
      }
    }

    function oF(FF, cF) {
      return Math.round(FF.circleRadius * cF * 2 + iF(FF.circleThickness, cF))
    }

    function rF(FF, cF) {
      return Math.max(2 - cF, 2 * Math.round((FF - cF) / 2) + cF)
    }

    function GF(FF, cF, IF) {
      const KF = 2 * IF >= cF - 1;
      return {
        x: FF,
        y: FF,
        size: cF,
        border: Math.min(IF, Math.floor(cF / 2)),
        filled: KF
      }
    }
    var kF = IF(1490);
    const QF = 1.4;

    function YF(FF, cF) {
      return FF && cF ? `scale(${QF})` : "scale(1)"
    }

    function zF(FF) {
      return "classic" === FF.settings.style ? (0, kF.jsx)(SF, {
        ...FF
      }) : (0, kF.jsx)(eF, {
        ...FF
      })
    }
    const BF = .125;

    function JF(FF, cF) {
      const IF = {};
      if (FF.color !== uF.f.color && (IF.color = (0, uF.l)(FF.color)), FF.opacity !== uF.f.opacity && (IF.opacity = FF.opacity / 100), FF.outline !== uF.f.outline || FF.outlineColor !== uF.f.outlineColor) {
        const cF = FF.outline,
          KF = (0, uF.l)(FF.outlineColor);
        IF.textShadow = cF > 0 ? `-${cF}px 0 ${KF}, 0 ${cF}px ${KF}, ${cF}px 0 ${KF}, 0 -${cF}px ${KF}` : "none"
      }
      if (FF.size !== uF.f.size) {
        const KF = FF.size / 100;
        IF.fontSize = cF ? `calc(max(1.3rem, 18px) * ${KF})` : `calc(1.3rem * ${KF})`, IF.marginTop = `-${BF}em`, IF.transformOrigin = `50% calc(50% + ${BF}em)`
      }
      return IF
    }

    function SF(FF) {
      let {
        settings: cF,
        touch: IF,
        inPreview: KF,
        inEditor: AF,
        pressed: uF = !1,
        pressRef: iF
      } = FF;
      return (0, kF.jsx)("div", {
        className: sF()("Crosshair", {
          Touch: IF,
          CrosshairInPreview: KF,
          CrosshairInEditor: AF || KF
        }),
        ref: iF,
        style: {
          transform: YF(uF, cF.growOnClick),
          ...JF(cF, IF)
        },
        children: "+"
      })
    }

    function VF(FF, cF) {
      return FF / cF + "px"
    }

    function tF(FF, cF, IF, KF) {
      return {
        ...fF(FF, cF, IF),
        width: VF(FF.w, IF),
        height: VF(FF.h, IF),
        background: KF
      }
    }

    function RF(FF, cF, IF) {
      return {
        left: VF(FF.x, cF),
        top: VF(FF.y, cF),
        width: VF(FF.size, cF),
        height: VF(FF.size, cF),
        borderWidth: VF(FF.border, cF),
        borderColor: IF,
        background: FF.filled ? IF : void 0
      }
    }
    const pF = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function fF(FF, cF, IF) {
      const [KF, sF] = FF.arm ? pF[FF.arm] : [0, 0], AF = Math.round(cF * IF);
      return {
        left: VF(FF.x + KF * AF, IF),
        top: VF(FF.y + sF * AF, IF)
      }
    }

    function MF(FF) {
      return FF.arm ? {
        "data-arm": FF.arm,
        "data-x": FF.x,
        "data-y": FF.y
      } : {}
    }

    function eF(FF) {
      let {
        settings: cF,
        inPreview: IF,
        inEditor: KF,
        pressed: iF = !1,
        spread: oF,
        spreadRef: rF
      } = FF;
      const GF = (0, AF.useRef)(null),
        {
          box: YF,
          dpr: zF
        } = function(FF) {
          const [cF, IF] = (0, AF.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, AF.useLayoutEffect)((() => {
            const cF = FF.current;
            if (!cF) return;
            const KF = () => {
              const FF = cF.getBoundingClientRect(),
                KF = window.devicePixelRatio || 1;
              IF((cF => cF.dpr === KF && cF.box.left === FF.left && cF.box.top === FF.top && cF.box.width === FF.width && cF.box.height === FF.height ? cF : {
                box: {
                  left: FF.left,
                  top: FF.top,
                  width: FF.width,
                  height: FF.height
                },
                dpr: KF
              }))
            };
            KF();
            const sF = new ResizeObserver(KF);
            return sF.observe(cF), window.addEventListener("resize", KF), window.addEventListener("scroll", KF, !0), () => {
              sF.disconnect(), window.removeEventListener("resize", KF), window.removeEventListener("scroll", KF, !0)
            }
          }), [FF]), cF
        }(GF),
        BF = (0, AF.useRef)(zF);
      BF.current = zF;
      const JF = bF(cF, zF, iF && cF.growOnClick ? QF : 1),
        SF = function(FF, cF, IF) {
          const KF = Math.round((FF.left + FF.width / 2) * IF - cF / 2),
            sF = Math.round((FF.top + FF.height / 2) * IF - cF / 2);
          return {
            x: KF / IF - FF.left,
            y: sF / IF - FF.top
          }
        }(YF, JF.cell, zF),
        VF = (0, uF.l)(cF.color),
        pF = (0, uF.l)(cF.outlineColor),
        eF = (0, AF.useRef)(0);
      (0, AF.useLayoutEffect)((() => {
        if (rF) return rF.current = FF => {
          var cF;
          eF.current = FF, null === (cF = GF.current) || void 0 === cF || cF.querySelectorAll("[data-arm]").forEach((cF => {
            Object.assign(cF.style, fF(function(FF) {
              return {
                x: Number(FF.dataset.x),
                y: Number(FF.dataset.y),
                arm: FF.dataset.arm
              }
            }(cF), FF, BF.current))
          }))
        }, () => {
          rF.current = null
        }
      }), [rF]);
      const DF = null !== oF && void 0 !== oF ? oF : eF.current;
      return (0, kF.jsx)("div", {
        ref: GF,
        className: sF()("CrosshairShapes", {
          CrosshairInPreview: IF,
          CrosshairInEditor: KF || IF,
          CrosshairSpreads: void 0 !== rF
        }),
        children: (0, kF.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: SF.x,
            top: SF.y,
            opacity: cF.opacity / 100
          },
          children: (0, kF.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [JF.ringOutline && (0, kF.jsx)("div", {
              className: "CrosshairRing",
              style: RF(JF.ringOutline, zF, pF)
            }), JF.outlines.map(((FF, cF) => (0, kF.jsx)("div", {
              className: "CrosshairPart",
              ...MF(FF),
              style: tF(FF, DF, zF, pF)
            }, `o${cF}`))), JF.ring && (0, kF.jsx)("div", {
              className: "CrosshairRing",
              style: RF(JF.ring, zF, VF)
            }), JF.fills.map(((FF, cF) => (0, kF.jsx)("div", {
              className: "CrosshairPart",
              ...MF(FF),
              style: tF(FF, DF, zF, VF)
            }, `f${cF}`)))]
          })
        })
      })
    }
  },
  36412: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      g: () => BF,
      h: () => zF
    });
    var KF = IF(36388);
    const sF = "XH1-",
      AF = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      uF = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      iF = ["color", "outlineColor"],
      bF = 1 + 3 * iF.length + uF.length + 1,
      oF = Math.ceil(8 * bF / Math.log2(62)),
      rF = sF.length + oF;

    function GF(FF) {
      let cF = 90;
      for (const IF of FF) cF = 31 * cF + IF & 255;
      return cF
    }
    const kF = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      QF = BigInt(kF.length);

    function YF(FF, cF) {
      let IF = 0n;
      for (const sF of FF) {
        const FF = kF.indexOf(sF);
        if (FF < 0) return null;
        IF = IF * QF + BigInt(FF)
      }
      if (IF >> BigInt(8 * cF) !== 0n) return null;
      const KF = [];
      for (let sF = 0; sF < cF; sF++) KF.unshift(Number(0xffn & IF)), IF >>= 8n;
      return KF
    }

    function zF(FF) {
      let cF = "shapes" === FF.style ? 1 : 0;
      AF.forEach(((IF, KF) => {
        FF[IF] && (cF |= 1 << KF + 1)
      }));
      const IF = [cF];
      for (const sF of iF) {
        const cF = (0, KF.j)(sF, FF[sF]);
        IF.push(cF >> 16 & 255, cF >> 8 & 255, 255 & cF)
      }
      for (const sF of uF) {
        const {
          min: cF,
          step: AF
        } = KF.e[sF];
        IF.push(Math.round(((0, KF.j)(sF, FF[sF]) - cF) / AF))
      }
      return IF.push(GF(IF)), sF + function(FF, cF) {
        let IF = 0n;
        for (const sF of FF) IF = IF << 8n | BigInt(sF);
        let KF = "";
        for (let sF = 0; sF < cF; sF++) KF = kF[Number(IF % QF)] + KF, IF /= QF;
        return KF
      }(IF, oF)
    }

    function BF(FF) {
      for (const cF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${oF}})`, "gi"))) {
        const FF = JF(YF(cF[1], bF));
        if (FF) return FF
      }
      return null
    }

    function JF(FF) {
      if (!FF || FF.length !== bF || GF(FF.slice(0, -1)) !== FF[FF.length - 1]) return null;
      const cF = FF[0],
        IF = {
          ...KF.f,
          style: 1 & cF ? "shapes" : "classic"
        };
      AF.forEach(((FF, KF) => {
        IF[FF] = 0 !== (cF & 1 << KF + 1)
      }));
      let sF = 1;
      for (const KF of iF) IF[KF] = FF[sF] << 16 | FF[sF + 1] << 8 | FF[sF + 2], sF += 3;
      for (const AF of uF) {
        const {
          min: cF,
          step: uF
        } = KF.e[AF];
        IF[AF] = (0, KF.j)(AF, cF + FF[sF] * uF), sF++
      }
      return IF
    }
  },
  36388: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      f: () => sF,
      j: () => AF,
      l: () => oF,
      m: () => bF,
      n: () => rF,
      r: () => iF,
      s: () => uF
    });
    const KF = {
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
      sF = Object.freeze({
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

    function AF(FF, cF) {
      var IF;
      const {
        min: AF,
        max: uF,
        step: iF
      } = KF[FF];
      if (!Number.isFinite(cF)) return sF[FF];
      const bF = (null !== (IF = String(iF).split(".")[1]) && void 0 !== IF ? IF : "").length,
        oF = Number((Math.round(cF / iF) * iF).toFixed(bF));
      return Math.min(uF, Math.max(AF, oF))
    }

    function uF(FF, cF, IF) {
      const KF = "number" === typeof IF ? AF(cF, IF) : IF;
      return {
        ...FF,
        [cF]: KF
      }
    }

    function iF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sF).every((KF => IF.includes(KF) || FF[KF] === cF[KF]))
    }

    function bF(FF) {
      return iF(FF, sF)
    }

    function oF(FF) {
      return `#${FF.toString(16).padStart(6,"0")}`
    }

    function rF(FF) {
      const cF = /^#?([0-9a-f]{6})$/i.exec(FF.trim());
      return cF ? parseInt(cF[1], 16) : null
    }
  },
  36420: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => GF,
      g: () => kF
    });
    var KF = IF(83),
      sF = IF(49),
      AF = IF(36412),
      uF = IF(36388);
    const iF = "crosshairCode";
    let bF = null;
    const oF = new Set;

    function rF() {
      if (null === bF) {
        var FF;
        const cF = sF.g.getItem(iF);
        bF = null !== (FF = "string" === typeof cF ? (0, AF.g)(cF) : null) && void 0 !== FF ? FF : uF.f
      }
      return bF
    }

    function GF(FF) {
      bF = FF, (0, uF.m)(FF) ? sF.g.removeItem(iF) : sF.g.setItem(iF, (0, AF.h)(FF));
      for (const cF of oF) cF()
    }

    function kF() {
      const [FF, cF] = (0, KF.useState)(rF);
      return (0, KF.useEffect)((() => {
        const FF = () => {
          cF(rF())
        };
        return FF(), IF = FF, oF.add(IF), () => {
          oF.delete(IF)
        };
        var IF
      }), []), FF
    }
  },
  36511: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      g: () => uF,
      k: () => AF
    });
    var KF = IF(83);
    const sF = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(FF) {
        var cF;
        return null !== (cF = this.inFlight.get(FF)) && void 0 !== cF ? cF : 0
      }
      setInFlight(FF, cF) {
        this.getInFlight(FF) !== cF && (this.inFlight.set(FF, cF), this.notify())
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      getLanding(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = this.landings.get(FF)) || void 0 === IF ? void 0 : IF.at(-1)) && void 0 !== cF ? cF : null
      }
      hasLanding(FF, cF) {
        var IF, KF;
        return null !== (IF = null === (KF = this.landings.get(FF)) || void 0 === KF ? void 0 : KF.includes(cF)) && void 0 !== IF && IF
      }
      addLanding(FF, cF) {
        var IF;
        const KF = null !== (IF = this.landings.get(FF)) && void 0 !== IF ? IF : [];
        return this.landings.set(FF, [...KF, cF]), this.notify(), () => {
          this.landings.set(FF, this.landings.get(FF).filter((FF => FF !== cF))), this.notify()
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    };

    function AF(FF, cF) {
      const [IF, AF] = (0, KF.useState)((() => sF.getInFlight(FF)));
      return (0, KF.useLayoutEffect)((() => {
        const cF = () => {
          AF(sF.getInFlight(FF))
        };
        return cF(), sF.subscribe(cF)
      }), [FF]), Math.max(0, cF - IF)
    }

    function uF(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, KF.useLayoutEffect)((() => {
        if (IF) return sF.addLanding(FF, cF.current)
      }), [FF, cF, IF])
    }
  },
  36428: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      f: () => uF,
      h: () => bF,
      i: () => oF,
      j: () => iF
    });
    var KF = IF(120),
      sF = IF(2044);
    const AF = ".bloxdreplay",
      uF = "application/octet-stream";

    function iF() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${AF}`
    }

    function bF() {
      return !(0, KF.isMobileApp)()
    }

    function oF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF();
      return (0, sF.d)(new Blob([FF], {
        type: uF
      }), cF), cF
    }
  },
  36628: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => AF
    });
    var KF = IF(10967);
    let sF = {
      open: async () => {
        throw new Error(KF.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function AF(FF) {
      sF = FF
    }

    function uF() {
      return sF
    }
  },
  10967: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => oF,
      j: () => rF,
      k: () => bF
    });
    var KF = IF(34);
    const sF = 1500,
      AF = 1e3,
      uF = {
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
      iF = new Set(Object.values(uF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function bF(FF) {
      return FF instanceof Error && iF.has(FF.message) ? FF.message : void 0
    }

    function oF(FF) {
      KF.k.YG("hideBottomMessage", FF.text)
    }

    function rF(FF) {
      var cF;
      const IF = null !== (cF = FF.timeoutMs) && void 0 !== cF ? cF : "Error" === FF.type ? sF : AF;
      KF.k.YG("showBottomMessage", {
        message: FF.text,
        timeoutLength: IF,
        type: FF.type
      })
    }
  },
  36380: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      e: () => sF
    });
    var KF = IF(26);

    function sF(FF, cF) {
      return FF && !cF
    }

    function AF() {
      return sF(KF.c.get("isTouchScreen"), KF.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6380: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => AF,
      g: () => sF
    });
    let KF = null;

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }

    function uF(FF) {
      return "bloxd" === FF.site && !FF.isMobileApp && !FF.isTouchScreen
    }
  },
  36513: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => bF,
      F: () => rF,
      J: () => JF,
      c: () => AF,
      g: () => sF,
      j: () => iF,
      l: () => GF,
      m: () => oF,
      n: () => uF,
      o: () => YF,
      r: () => zF,
      v: () => SF,
      z: () => kF
    });
    var KF = IF(450);
    const sF = "bedwarsHud:",
      AF = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function uF(FF) {
      if ("" !== FF) return {
        "--team": (0, KF.db)(FF),
        "--teamText": (0, KF.fb)(FF)
      }
    }

    function iF(FF) {
      return `${(0,KF.$)(FF)} Bed`
    }

    function bF(FF) {
      const cF = /^_?(\w+) Bed$/.exec(FF);
      return cF ? (0, KF.Q)(cF[1]) : null
    }

    function oF(FF, cF) {
      return FF(`${sF}team_${cF}`)
    }

    function rF(FF, cF) {
      return [...FF.filter((FF => {
        let [IF] = FF;
        return IF === cF
      })), ...FF.filter((FF => {
        let [IF] = FF;
        return IF !== cF
      }))]
    }

    function GF(FF, cF) {
      return FF(`${sF}phase_${cF}`)
    }

    function kF(FF) {
      switch (FF) {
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
    const QF = new Set(["armour", "damage", "generator"]);

    function YF(FF, cF, IF) {
      return QF.has(cF) ? FF(`${sF}upgrade_${cF}`, {
        level: (0, KF.R)(IF)
      }) : FF("alarm" === cF && IF >= 2 ? `${sF}upgrade_recallAlarm` : `${sF}upgrade_${cF}`)
    }

    function zF(FF) {
      return FF.chest ? null : AF.map((cF => {
        let IF = 0;
        for (const sF of FF.player) {
          var KF;
          if ((null === sF || void 0 === sF ? void 0 : sF.name) === cF) IF += null !== (KF = sF.amount) && void 0 !== KF ? KF : 1
        }
        return IF
      })).join(",")
    }

    function BF(FF) {
      return FF.split(",").map(Number)
    }

    function JF(FF, cF) {
      const IF = null === cF ? void 0 : BF(cF);
      return Object.fromEntries(AF.map(((cF, KF) => {
        var sF;
        const AF = FF[cF],
          uF = null !== (sF = null === AF || void 0 === AF ? void 0 : AF.amount) && void 0 !== sF ? sF : 0,
          iF = null === AF || void 0 === AF ? void 0 : AF.inventoryAmount;
        return [cF, IF && void 0 !== iF ? Math.max(0, uF + IF[KF] - iF) : uF]
      })))
    }

    function SF(FF, cF) {
      const IF = BF(cF);
      return AF.every(((cF, KF) => {
        var sF;
        return (null === (sF = FF[cF]) || void 0 === sF ? void 0 : sF.inventoryAmount) === IF[KF]
      }))
    }
  },
  36347: (FF, cF, IF) => {
    function KF(FF, cF) {
      return FF && !cF
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  36367: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(1516);

    function sF() {
      var FF, cF;
      return null !== (FF = null === (cF = screen.orientation) || void 0 === cF ? void 0 : cF.type) && void 0 !== FF ? FF : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const AF = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sF() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sF(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, KF.nz)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const FF of this.resizers) FF()
          }
        }), 1e3)
      }
      heldSizer(FF) {
        let cF = !1;
        return () => {
          if (cF && this.isHeld()) return null;
          const IF = FF();
          return cF ||= null !== IF, IF
        }
      }
      onRelease(FF) {
        return this.resizers.add(FF), () => {
          this.resizers.delete(FF)
        }
      }
    }
  },
  36305: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => SF,
      f: () => oF,
      i: () => zF,
      j: () => YF
    });
    var KF = IF(727),
      sF = IF(1467),
      AF = IF(1400),
      uF = IF(1322),
      iF = IF(2025);
    const bF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function oF(FF) {
      return bF[FF]
    }

    function rF(FF) {
      return (0, iF.e)(FF) ? "outdated" : FF instanceof KF.d ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function GF(FF, cF, IF) {
      return (0, uF.postJsonWithMetricsCookiesAndJsonResponse)(`${AF.clientSideServerUrls.indexUrl}${cF}`, IF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", cF, FF), {
        outcome: "failed",
        failure: rF(FF)
      })))
    }

    function kF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function QF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function YF(FF) {
      const cF = await GF(FF, "/index/name/random", {});
      return kF(cF) ? cF : "err" in cF ? QF(cF.err) : (FF.setPlayerName(cF.name), {
        outcome: "changed",
        name: cF.name
      })
    }
    async function zF(FF, cF) {
      const IF = await GF(FF, "/index/name/update", {
        name: cF
      });
      return kF(IF) ? IF : "err" in IF ? QF(IF.err) : IF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(cF), {
        outcome: "changed",
        name: cF
      })
    }

    function BF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const KF = 1 === cF ? 1 : 10 ** (cF - 1),
        AF = String(KF + Math.floor(IF() * (10 ** cF - KF)));
      return `${FF.slice(0,sF.g-cF)}${AF}`
    }
    const JF = [1, 2, 3, 4];
    async function SF(FF, cF) {
      const IF = await zF(FF, cF);
      if ("taken" !== IF.outcome) return IF;
      for (const KF of JF) {
        const IF = BF(cF, KF),
          sF = await zF(FF, IF);
        if ("taken" !== sF.outcome) return sF
      }
      return {
        outcome: "taken"
      }
    }
  },
  36373: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      f: () => bF
    });
    var KF = IF(26);
    const sF = 24,
      AF = "farNametags",
      uF = 1e5;

    function iF() {
      var FF;
      return null === (FF = KF.c.get("showDistantNametags")) || void 0 === FF || FF
    }

    function bF() {
      var FF;
      return null !== (FF = function() {
        const FF = new URLSearchParams(window.location.search).get(AF),
          cF = null === FF || "" === FF ? NaN : Number(FF);
        return Number.isFinite(cF) && cF >= 0 ? Math.min(cF, uF) : null
      }()) && void 0 !== FF ? FF : iF() ? 0 : sF
    }
  },
  36377: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      h: () => rF,
      l: () => oF
    });
    var KF = IF(922),
      sF = IF(120),
      AF = IF(796),
      uF = IF(1018);
    const iF = new Set(["mali_bifrost"]);

    function bF() {
      if (uF.f) return;
      const FF = (0, sF.pageOperatingSystem)();
      if ("android" !== FF && "windows" !== FF) return;
      if ("windows" === FF) {
        if ((0, uF.c)("webgl_default")) return;
        return FF => "qualcomm" === (0, sF.normaliseGpuVendor)((0, AF.c)(FF).vendor)
      }
      const cF = (0, KF.r)();
      return null !== cF && iF.has(cF) && !(0, uF.c)("bifrost_webgl2") ? FF => (0, KF.p)((0, AF.c)(FF).vendor, cF) : void 0
    }

    function oF(FF, cF) {
      return FF ? () => !0 : cF()
    }
    async function rF(FF) {
      try {
        const cF = oF(FF, bF),
          IF = navigator.gpu;
        if (void 0 === cF || void 0 === IF) return !1;
        const KF = await (0, AF.m)(IF, {
          seed: !1,
          compatibility: cF
        });
        return "string" !== typeof KF && KF.compatibility && !(0, AF.i)(KF.adapter)
      } catch (cF) {
        return console.error("WebGPU compatibility-mode adapter request failed.", cF), !1
      }
    }
  },
  36521: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      e: () => uF
    });
    const KF = [{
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

    function sF(FF) {
      let cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const cF = FF < 0 ? "-" : "",
            IF = Math.abs(FF);
          return IF >= 10 ? `${cF}${IF.toFixed(1).replace(/\.0$/,"")}` : `${cF}${IF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        cF = BigInt(Math.floor(FF))
      } else cF = FF;
      const sF = cF < 0n ? -cF : cF,
        AF = cF < 0n ? "-" : "",
        uF = sF.toString();
      if (uF.length <= IF) return `${AF}${uF}`;
      const iF = 3 * Math.floor((uF.length - 1) / 3);
      if (iF < 3) return `${AF}${uF}`;
      if (iF > 3 * KF.length) {
        const FF = uF[0],
          cF = uF.slice(1, 3).replace(/0+$/, "");
        return `${AF}${cF?`${FF}.${cF}`:FF}e${uF.length-1}`
      }
      const {
        threshold: bF,
        suffix: oF
      } = KF[KF.length - iF / 3], rF = sF / bF, GF = Number(1000n * (sF % bF) / bF), kF = Number(rF) + GF / 1e3;
      let QF;
      return QF = kF >= 100 ? Math.floor(kF).toString() : kF >= 10 ? kF.toFixed(1).replace(/\.0$/, "") : kF.toFixed(2).replace(/\.?0+$/, ""), `${AF}${QF}${oF}`
    }
    const AF = KF.map((FF => {
      let {
        threshold: cF,
        suffix: IF
      } = FF;
      return {
        threshold: Number(cF),
        suffix: IF
      }
    })).filter((FF => {
      let {
        threshold: cF
      } = FF;
      return Number.isFinite(cF)
    }));

    function uF(FF) {
      const cF = Math.abs(FF),
        IF = FF < 0 ? "-" : "";
      for (const {
          threshold: KF,
          suffix: sF
        }
        of AF)
        if (cF >= KF) {
          const FF = cF / KF;
          if (FF >= 1e3) return `${IF}${cF.toExponential(2).replace("e+","e")}`;
          let AF;
          return AF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${IF}${AF}${sF}`
        } return `${IF}${cF}`
    }
  },
  36450: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      h: () => kF,
      j: () => GF,
      m: () => uF,
      q: () => oF,
      t: () => bF
    });
    var KF = IF(450);
    const sF = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      AF = {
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

    function uF(FF) {
      var cF;
      return null !== (cF = AF[FF]) && void 0 !== cF ? cF : {
        translationKey: ""
      }
    }
    const iF = {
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

    function bF(FF) {
      return sF.includes(FF)
    }

    function oF(FF) {
      var cF;
      return !0 === (null === FF || void 0 === FF || null === (cF = FF.customAttributes) || void 0 === cF ? void 0 : cF.cannotEnchant)
    }

    function rF(FF, cF) {
      const {
        max: IF
      } = iF[FF].at(-1);
      return cF <= IF
    }

    function GF(FF) {
      const cF = Math.sin(FF / 80),
        IF = FF => {
          if (FF <= 0) return 0;
          if (FF > 1) return 1;
          let cF = 0;
          const IF = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let KF = 0; KF < IF.length; KF++) {
            cF += (KF % 2 === 0 ? 1 : -1) * IF[KF] * Math.pow(FF, 2 + KF) / (2 + KF)
          }
          return 72 * cF
        },
        KF = .3 - .78 * cF,
        sF = .5 - .78 * cF,
        AF = .6 - .7 * cF,
        uF = .8 - .6 * cF;
      let iF = IF(KF),
        bF = IF(sF) - iF,
        oF = IF(AF) - bF - iF,
        rF = IF(uF) - oF - bF - iF;
      KF < .041 && (bF /= 1 - iF, oF /= 1 - iF, rF /= 1 - iF, iF = 0), sF < .041 && (iF /= 1 - bF, oF /= 1 - bF, rF /= 1 - bF, bF = 0), AF < .041 && (iF /= 1 - oF, bF /= 1 - oF, rF /= 1 - oF, oF = 0), uF < .041 && (iF /= 1 - rF, bF /= 1 - rF, oF /= 1 - rF, rF = 0);
      return {
        commonProb: iF,
        uncommonProb: bF,
        rareProb: oF,
        epicProb: rF,
        legendaryProb: 1 - (rF + oF + bF + iF)
      }
    }

    function kF(FF, cF) {
      const {
        min: IF,
        max: sF
      } = iF[FF][cF], AF = KF.d.sampleUniformIntDistribution(IF, sF, "includeMax");
      return {
        ...GF(AF),
        level: AF
      }
    }
  },
  36578: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = 10
  },
  36437: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF,
      c: () => sF,
      e: () => iF,
      f: () => AF,
      g: () => uF
    });
    const KF = 4194304,
      sF = 16777216,
      AF = 25,
      uF = 4096,
      iF = 8192
  },
  36433: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      h: () => bF,
      j: () => sF,
      k: () => iF,
      o: () => uF,
      p: () => rF,
      s: () => oF,
      v: () => GF
    });
    var KF = IF(36437);
    const sF = "/v1/part",
      AF = "/v1/finish",
      uF = "/v1/release",
      iF = "/v1/relay",
      bF = KF.b,
      oF = 6e4,
      rF = 15e3;

    function GF(FF) {
      return Math.ceil(FF / 16384 * 1e3)
    }
  },
  36405: () => {},
  36562: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);