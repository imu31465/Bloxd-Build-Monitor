export const id = 96;
export const ids = [96];
export const modules = {
  36162: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF,
      e: () => zF,
      g: () => CF,
      i: () => qF
    });
    var HF = pF(3753),
      oF = pF(3758),
      vF = pF(1587),
      WF = pF(1314),
      tF = pF(1247),
      KF = pF(1429);

    function zF(FF, jF) {
      return null === FF ? null : {
        collected: new Set(FF.collected),
        ownedPacks: jF
      }
    }

    function CF(FF, jF, pF) {
      return null !== FF && !(0, HF.f)(oF.d, jF, pF, FF.collected, FF.ownedPacks)
    }

    function qF(FF, jF) {
      return Object.entries(jF).some((jF => {
        let [pF, HF] = jF;
        return CF(FF, pF, HF)
      }))
    }

    function gF(FF) {
      let {
        locked: jF,
        children: pF
      } = FF;
      return jF ? (0, KF.jsx)(iF, {
        children: pF
      }) : pF
    }

    function iF(FF) {
      var jF;
      let {
        children: pF
      } = FF;
      const {
        t: HF
      } = (0, WF.C)(), {
        userContext: oF
      } = (0, tF.c)(), zF = null !== (jF = oF.dailyDrop) && void 0 !== jF && jF.hidden ? HF("dailyDrop:lockedFromHidden") : HF("dailyDrop:lockedFrom");
      return (0, KF.jsx)(vF.f, {
        tooltipInner: (0, KF.jsx)(KF.Fragment, {
          children: zF
        }),
        children: pF
      })
    }
  },
  35905: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      EverythingMenu: () => Zg
    });
    var HF = pF(51),
      oF = pF(68),
      vF = pF(1233),
      WF = pF.n(vF),
      tF = pF(1550),
      KF = pF(1314),
      zF = pF(2341),
      CF = pF(1665),
      qF = pF(1239),
      gF = pF(1429);

    function iF(FF) {
      return !!FF.iconElement || !!FF.faIcon
    }

    function lF(FF) {
      var jF;
      let {
        items: pF,
        link: HF,
        onClick: oF,
        selectedItemId: vF,
        className: lF,
        padStartsOnTab: sF = !0
      } = FF;
      const {
        t: ZF
      } = (0, KF.C)(), yF = (0, qF.g)(), JF = [];
      for (const WF of pF) {
        var RF;
        const FF = JF[JF.length - 1];
        var DF;
        if (FF && FF.title === (null !== (RF = WF.section) && void 0 !== RF ? RF : null)) FF.items.push(WF);
        else JF.push({
          title: null !== (DF = WF.section) && void 0 !== DF ? DF : null,
          items: [WF]
        })
      }
      const hF = yF && pF.every(iF);
      return (0, gF.jsxs)("div", {
        className: WF()("MenuSideBarBody", lF),
        "data-pad-tabs": "2",
        children: [JF.map(((FF, jF) => {
          var pF;
          return (0, gF.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [FF.title && (0, gF.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: ZF(FF.title)
            }), FF.items.map((FF => {
              var jF;
              const pF = iF(FF);
              return (0, gF.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": vF === FF.id ? "true" : void 0,
                "data-pad-default-focus": sF && vF === FF.id || void 0,
                className: WF()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: vF === FF.id
                }),
                onClick: () => {
                  oF(FF.id)
                },
                children: [pF && (0, gF.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (jF = FF.iconElement) && void 0 !== jF ? jF : (0, gF.jsx)(tF.e, {
                    name: FF.faIcon
                  })
                }), (!yF || !pF) && (0, gF.jsx)("div", {
                  children: ZF(FF.title)
                }), FF.redDot && (0, gF.jsx)(zF.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, FF.id)
            }))]
          }, null !== (pF = FF.title) && void 0 !== pF ? pF : jF)
        })), HF && (0, gF.jsxs)("div", {
          ...(0, CF.U)(),
          "data-pad-destructive": null === (jF = HF.padDestructive) || void 0 === jF || jF || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": hF ? ZF(HF.title) : void 0,
          title: hF ? ZF(HF.title) : void 0,
          onClick: HF.onClick,
          children: [(0, gF.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, gF.jsx)(tF.e, {
              name: HF.faIcon
            })
          }), !hF && (0, gF.jsx)("div", {
            children: ZF(HF.title)
          }), !hF && (0, gF.jsx)(tF.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var sF = pF(5738);

    function ZF(FF) {
      let {
        columnRef: jF,
        shown: pF = !0,
        ...oF
      } = FF;
      const vF = (0, HF.useRef)(null),
        {
          before: KF,
          after: zF
        } = (0, sF.d)(vF, "y");
      return (0, HF.useLayoutEffect)((() => {
        const FF = vF.current,
          jF = FF.querySelector(".ActiveMenuSideBarBodyTab");
        if (!jF || 0 === FF.clientHeight) return;
        const pF = parseFloat(getComputedStyle(FF).scrollPaddingTop) || 0,
          HF = FF.getBoundingClientRect(),
          oF = jF.getBoundingClientRect();
        oF.top < HF.top + pF ? FF.scrollTop -= HF.top + pF - oF.top : oF.bottom > HF.bottom - pF && (FF.scrollTop += oF.bottom - (HF.bottom - pF))
      }), [oF.selectedItemId, pF]), (0, gF.jsxs)("div", {
        ref: jF,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, gF.jsx)("div", {
          ref: vF,
          className: WF()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: KF,
            MenuSidebarScrollMoreBelow: zF
          }),
          children: (0, gF.jsx)(lF, {
            ...oF
          })
        }), zF && (0, gF.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, gF.jsx)(tF.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var yF = pF(3139),
      JF = pF(1247),
      RF = pF(3549),
      DF = pF(4608),
      hF = pF(84),
      bF = pF(2223),
      OF = pF(3405),
      YF = pF(3410),
      XF = pF(1920),
      QF = pF(1545),
      mF = pF(6274),
      IF = pF(20),
      MF = pF(35911);

    function TF(FF) {
      let {
        setApplySettingsCallback: jF
      } = FF;
      const {
        clientEscMenuOptions: pF
      } = (0, IF.p)(["clientEscMenuOptions"]), [oF, vF] = (0, HF.useState)(!1), [WF, tF] = (0, HF.useState)(!1), [KF, zF] = (0, HF.useState)(6400), [qF, iF] = (0, HF.useState)(3600), [lF, sF] = (0, HF.useState)(!1), [ZF, yF] = (0, HF.useState)(!1);

      function JF(FF) {
        const jF = "screenshot" === FF ? tF : vF;
        jF(!0);
        const pF = lF ? "normals" : ZF ? "depth" : null;
        MF.devTools.downloadScene(FF, {
          width: KF,
          height: qF,
          colouring: pF
        }).catch((FF => {
          console.error("Couldn't download the scene", FF)
        })).finally((() => {
          jF(!1)
        }))
      }
      return (0, gF.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, gF.jsx)(mF.e, {
          label: "Disable Ambient Occlusion",
          checked: pF.disableAmbientOcclusion,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              disableAmbientOcclusion: FF
            }), jF((() => mF.j))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), MF.devTools.supports("ambientLight") && (0, gF.jsx)(mF.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: pF.ambientLightIntensity,
          onChange: FF => {
            MF.devTools.setAmbientLightIntensity(FF).then((() => {
              IF.e.setClientEscMenuOptions({
                ambientLightIntensity: FF
              })
            })).catch((FF => {
              console.error("Couldn't set the ambient light", FF)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), MF.devTools.supports("weaponRaycasts") && (0, gF.jsx)(mF.e, {
          label: "Show Weapon Raycasts",
          checked: pF.showWeaponRaycasts,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              showWeaponRaycasts: FF
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), MF.devTools.supports("sceneDownload") && (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, gF.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, gF.jsx)(mF.e, {
              label: "Apply normal-based coloring",
              checked: lF,
              onClick: FF => {
                sF(FF), FF && yF(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, gF.jsx)(mF.e, {
              label: "Apply depth-based coloring",
              checked: ZF,
              onClick: FF => {
                yF(FF), FF && sF(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, gF.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, gF.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, gF.jsx)(XF.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (FF, jF) => {
                  const pF = parseInt(FF) || 6400;
                  zF(pF)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: KF.toString()
              }), (0, gF.jsx)("span", {
                children: "X"
              }), (0, gF.jsx)(XF.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (FF, jF) => {
                  const pF = parseInt(FF) || 3600;
                  iF(pF)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: qF.toString()
              })]
            }), (0, gF.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, gF.jsxs)(CF.f, {
                onClick: () => {
                  JF("screenshot")
                },
                disabled: WF,
                children: [WF && (0, gF.jsx)(QF.b, {}), "Download Screenshot"]
              }), (0, gF.jsxs)(CF.f, {
                onClick: () => {
                  JF("glb")
                },
                disabled: oF,
                children: [oF && (0, gF.jsx)(QF.b, {}), "Download GLB"]
              })]
            })]
          }), (0, gF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var LF = pF(121),
      xF = pF(1252),
      fF = pF(5840),
      aF = pF(35923),
      VF = pF(4366),
      EF = pF(1730),
      dF = pF(1404),
      nF = pF(1363),
      BF = pF(2305),
      AF = pF(1712),
      UF = pF(362),
      eF = pF(619),
      GF = pF(3412),
      SF = pF(3162);
    const wF = "store:retiredRankEnds";

    function cF(FF) {
      let {
        until: jF,
        className: pF
      } = FF;
      const {
        t: HF,
        selectedLanguage: oF
      } = (0, KF.C)(), vF = new Date(jF).toLocaleDateString((0, KF.p)(oF.code, wF), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, gF.jsx)("span", {
        className: pF,
        children: HF(wF, {
          date: vF
        })
      })
    }
    var uF = pF(4559),
      rF = pF(3143),
      kF = pF(4392),
      PF = pF(3146),
      NF = pF(1897),
      Fj = pF(4389);
    const jj = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function pj(FF, jF) {
      return null !== jF && void 0 !== jF ? jF : kF.t[FF]
    }

    function Hj(FF, jF) {
      let {
        store: pF,
        managementUrl: HF
      } = FF;
      if (!(0, kF.l)(pF)) return null;
      return {
        store: pF,
        url: pF === jF || !(0, PF.d)(jF) ? pj(pF, HF) : null
      }
    }
    async function oj() {
      try {
        return function(FF) {
          const jF = new Map;
          for (const {
              store: pF,
              status: HF,
              autoRenewStatus: oF,
              managementUrl: vF
            }
            of Object.values(FF.subscriptions)) !(0, kF.l)(pF) || (0, kF.p)(HF) || "willNotRenew" === oF || jF.has(pF) || jF.set(pF, pj(pF, vF));
          return Array.from(jF, (FF => {
            let [jF, pF] = FF;
            return {
              store: jF,
              managementUrl: pF
            }
          }))
        }(await (0, NF.f)((0, Fj.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (FF) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", FF), null
      }
    }
    var vj = pF(4401),
      Wj = pF(192),
      tj = pF(1871),
      Kj = pF(1389),
      zj = pF(4411);

    function Cj(FF, jF, pF) {
      const HF = eF.t[(0, eF.o)(eF.t, jF)],
        oF = void 0 === HF ? void 0 : (0, Wj.b)(FF.entitlements, HF.entitlementId);
      return void 0 === oF || null === oF.expiresAt || (0, kF.h)(oF) <= pF ? null : oF.willRenew && null === oF.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(oF.expiresAt, pF)
      } : {
        renews: !1,
        at: (0, kF.h)(oF)
      }
    }
    var qj = pF(4380);
    const gj = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function ij(FF) {
      return FF instanceof vj.b && "storeUnavailable" === FF.code ? (console.warn("Billing: the store didn't take a subscription change:", FF), "store:subscriptionStoreUnavailable") : FF instanceof vj.b && "subscriptionActionUnavailable" === FF.code ? (console.warn("Billing: a subscription action billing no longer offers:", FF), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", FF), "store:subscriptionChangeFailed")
    }
    async function lj() {
      try {
        var FF;
        const {
          offering: jF
        } = await (0, Fj.getBillingClient)().getOfferings((0, GF.j)(eF.h.id).placementId);
        return null !== (FF = null === jF || void 0 === jF ? void 0 : jF.packages.find(qj.isPricedPackage)) && void 0 !== FF ? FF : null
      } catch (jF) {
        return console.warn("Billing: loading the rank plan's price failed:", jF), null
      }
    }

    function sj(FF) {
      const {
        userContext: jF
      } = (0, JF.c)(), {
        superRankInfo: pF
      } = jF, oF = (0, rF.usePurchasesAllowed)(), vF = (0, UF.Mc)(pF), WF = FF && oF && (vF || jF.ranksMayChange), [tF, KF] = (0, HF.useState)(null), [zF, CF] = (0, HF.useState)(!1), [qF, gF] = (0, HF.useState)(!1), [iF, lF] = (0, HF.useState)(null);
      (0, HF.useEffect)((() => {
        if (!WF) return;
        let FF = !1;
        const pF = () => {
          Promise.all([(0, Fj.getBillingClient)().getSubscriptions(), lj()]).then((pF => {
            let [HF, oF] = pF;
            FF || (KF({
              for: jF,
              answer: HF,
              pkg: oF
            }), CF(!1))
          }), (jF => {
            console.error("Billing: loading the player's subscriptions failed:", jF), FF || CF(!0)
          }))
        };
        pF();
        const HF = tj.b.addRefetchListener("billing", pF);
        return () => {
          FF = !0, HF()
        }
      }), [WF, jF]);
      const sF = WF && vF && null !== tF && tF.for === jF ? function(FF, jF, pF, HF) {
        var oF;
        const {
          customerInfo: vF,
          actions: WF
        } = FF, tF = eF.t[(0, eF.o)(eF.t, jF)], KF = void 0 === tF ? void 0 : (0, Wj.b)(vF.entitlements, tF.entitlementId), zF = Cj(vF, jF, HF);
        if (void 0 === KF || null === zF) return null;
        const CF = Object.entries(vF.subscriptions).find((FF => {
          let [, jF] = FF;
          return jF.productId === KF.productId && jF.store === KF.store && !(0, kF.p)(jF.status)
        }));
        if (void 0 === CF) return null;
        const [qF, gF] = CF, iF = (0, rF.getBillingStore)(), lF = (null === pF || void 0 === pF ? void 0 : pF.productId) === gF.productId && gF.store === iF;
        return {
          key: qF,
          tierId: jF,
          info: gF,
          actions: null !== (oF = (0, Wj.b)(WF, qF)) && void 0 !== oF ? oF : gj,
          date: zF,
          pkg: lF ? pF : null,
          storePage: Hj(gF, iF)
        }
      }(tF.answer, pF.tier, tF.pkg, Date.now()) : null;
      return {
        subscription: sF,
        loadFailed: WF && vF && zF,
        busy: qF,
        errorKey: iF,
        change: async function(FF) {
          if (null === sF || qF) return;
          gF(!0), lF(null);
          const pF = (0, Fj.getBillingClient)();
          try {
            const HF = await ("cancel" === FF ? pF.cancelSubscription(sF.key) : pF.resumeSubscription(sF.key));
            KF({
              for: jF,
              answer: HF,
              pkg: sF.pkg
            }), (0, zj.g)()
          } catch (HF) {
            lF(ij(HF))
          } finally {
            gF(!1)
          }
        },
        openManagePage: async function() {
          if (null === sF || qF) return;
          const FF = window.open("", "_blank");
          gF(!0), lF(null);
          try {
            const jF = await (0, Fj.getBillingClient)().subscriptionManagementUrl(sF.key, Kj.h.get().getCurrentLanguageCode());
            null === FF ? window.open(jF, "_blank", "noopener") : (FF.opener = null, FF.location.href = jF)
          } catch (jF) {
            null === FF || void 0 === FF || FF.close(), lF(ij(jF))
          } finally {
            gF(!1)
          }
        }
      }
    }
    var Zj = pF(1571),
      yj = pF(4444);

    function Jj(FF, jF) {
      return new Date(FF).toLocaleDateString(jF, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function Rj(FF) {
      var jF;
      let {
        showing: pF,
        className: HF
      } = FF;
      const {
        t: oF,
        selectedLanguage: vF
      } = (0, KF.C)(), {
        subscription: zF,
        loadFailed: qF,
        busy: iF,
        errorKey: lF,
        change: sF,
        openManagePage: ZF
      } = sj(pF);
      if (qF) return (0, gF.jsx)("div", {
        className: WF()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", HF),
        children: oF("store:subscriptionLoadFailed")
      });
      if (null === zF) return null;
      const {
        date: yF,
        info: JF,
        actions: RF,
        pkg: DF,
        storePage: hF
      } = zF, bF = yF.renews ? "store:renewsOn" : "store:endsOn", OF = Jj(yF.at, (0, KF.p)(vF.code, bF)), YF = oF((0, GF.j)(zF.tierId).nameKey), XF = null !== JF.billingIssueDetectedAt, QF = null === hF ? null : oF("store:manageInStore", {
        store: jj[hF.store]
      }), mF = null !== (jF = null === hF || void 0 === hF ? void 0 : hF.url) && void 0 !== jF ? jF : null;
      return (0, gF.jsxs)("div", {
        className: WF()("RankSubscriptionManage", HF),
        children: [(0, gF.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [oF(bF, {
            date: OF
          }), yF.renews && null !== DF && (0, rF.subscriptionsSold)() && (0, gF.jsxs)(gF.Fragment, {
            children: [" \xb7 ", oF("store:pricePerMonth", {
              price: (0, yj.f)(DF)
            })]
          })]
        }), XF && (0, gF.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, gF.jsx)(tF.e, {
            name: "triangle-exclamation"
          }), " ", oF("store:paymentFailing", {
            rank: YF
          })]
        }), null !== QF && null === mF && (0, gF.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: QF
        }), (0, gF.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== mF && (0, gF.jsx)(CF.g, {
            onClick: () => {
              window.open(mF, "_blank", "noopener")
            },
            children: QF
          }), RF.manage && (0, gF.jsx)(CF.g, {
            disabled: iF,
            onClick: () => {
              ZF()
            },
            children: oF(XF ? "store:updatePayment" : "payments:manageSubscription")
          }), RF.resume && (0, gF.jsx)(CF.f, {
            loading: iF,
            onClick: () => {
              sF("resume")
            },
            children: oF("store:resumeSubscription")
          }), RF.cancel && (0, gF.jsx)(CF.H, {
            loading: iF,
            onClick: () => {
              (async function(FF, jF, pF) {
                const HF = Date.now() >= FF.info.currentPeriodEnd;
                return !0 === await Zj.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: HF ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: jF
                    },
                    subtitle: {
                      rank: jF,
                      date: pF
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(zF, YF, Jj(JF.currentPeriodEnd, (0, KF.p)(vF.code, "store:cancelKeepsUntil"))).then((FF => {
                FF && sF("cancel")
              }))
            },
            children: oF("store:cancelSubscription")
          })]
        }), null !== lF && (0, gF.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: oF(lF)
        })]
      })
    }
    var Dj = pF(3169),
      hj = pF(3823);

    function bj(FF) {
      const {
        t: jF,
        selectedLanguage: pF
      } = (0, KF.C)(), {
        userContext: oF
      } = (0, JF.c)(), {
        superRankInfo: vF
      } = oF, WF = (0, rF.usePurchasesAllowed)(), tF = FF && ((0, UF.Mc)(vF) || oF.ranksMayChange) && WF, {
        accountId: zF,
        data: CF
      } = (0, hj.j)(zj.c, tF);
      if ((0, HF.useEffect)((() => {
          if (tF) return zj.c.watchAccount(), tj.b.addRefetchListener("billing", ((FF, jF) => {
            "reconnected" === FF ? zj.c.refreshAfterReconnect(jF) : zj.c.refresh()
          }))
        }), [tF]), !tF || !(0, UF.Mc)(vF) || null === CF || zF !== oF.whamm) return null;
      const qF = Cj(CF, vF.tier, Date.now());
      if (null === qF) return null;
      const gF = qF.renews ? "store:renewsOn" : "store:endsOn",
        iF = (0, KF.g)(pF.code, gF, qF.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        lF = (0, rF.getBillingStore)(),
        sF = null !== lF && (0, kF.l)(lF) ? function(FF, jF) {
          const pF = Object.values(FF.subscriptions).find((FF => FF.store === jF && !(0, kF.p)(FF.status)));
          return void 0 === pF ? null : pj(jF, pF.managementUrl)
        }(CF, lF) : null;
      return {
        text: jF(gF, {
          date: iF
        }),
        manageUrl: sF
      }
    }
    var Oj = pF(1587),
      Yj = pF(1338),
      Xj = pF(35926),
      Qj = pF(1692),
      mj = pF(5283),
      Ij = pF(3483);

    function Mj(FF) {
      let {
        showing: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        data: HF,
        failed: oF
      } = (0, hj.j)(mj.h, jF);
      return 0 === (null === HF || void 0 === HF ? void 0 : HF.length) || null === HF && !oF ? null : (0, gF.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, gF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: pF("paymentHistory:title")
        }), null === HF && oF && (0, gF.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: pF("paymentHistory:loadFailed")
        }), null !== HF && (0, gF.jsx)("ul", {
          className: "PaymentHistoryList",
          children: HF.map((FF => (0, gF.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, gF.jsx)(Ij.c, {
              entry: FF
            }), (0, gF.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, gF.jsx)("div", {
                children: (0, Ij.f)(pF, FF)
              }), (0, gF.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(FF.at).toLocaleDateString(), "number" === typeof FF.orderId && ` \xb7 ${pF("paymentHistory:order",{orderId:FF.orderId})}`]
              })]
            })]
          }, (0, mj.d)(FF))))
        })]
      })
    }
    var Tj = pF(2403);

    function Lj() {
      (0, Tj.c)({
        titleKey: "payments:logInToRestore"
      })
    }

    function xj(FF) {
      let {
        status: jF
      } = FF;
      switch (jF) {
        case "restored":
          return (0, zj.g)(), {
            key: "payments:purchasesRestored",
            failed: !1
          };
        case "nothingToRestore":
          return {
            key: "payments:nothingToRestore", failed: !1
          };
        case "dismissed":
          return null
      }
    }

    function fj() {
      const FF = (0, Fj.usePageBillingClient)(),
        {
          userContext: jF
        } = (0, JF.c)(),
        [pF, oF] = (0, HF.useState)(!1),
        [vF, WF] = (0, HF.useState)(null);
      return {
        restoring: pF,
        notice: vF,
        restore: () => {
          jF.isLoggedIn() ? (oF(!0), WF(null), FF.restorePurchases().then(xj, (FF => FF instanceof vj.b && "loginRequired" === FF.code ? (Lj(), null) : function(FF) {
            return FF instanceof vj.b && "storeBusy" === FF.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", FF), (0, zj.g)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(FF))).then(WF).finally((() => {
            oF(!1)
          }))) : Lj()
        }
      }
    }

    function aj(FF) {
      let {
        restoring: jF,
        notice: pF,
        restore: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), tF = (0, rF.usePurchasesAllowed)(), zF = (0, rF.getBillingStore)(), qF = (0, HF.useRef)(null);
      return (0, HF.useEffect)((() => {
        var FF;
        null === (FF = qF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        })
      }), [pF]), tF && (0, PF.d)(zF) ? (0, gF.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, gF.jsx)(CF.g, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: jF,
          onClick: oF,
          children: vF("payments:restorePurchases")
        }), null !== pF && (0, gF.jsx)("div", {
          ref: qF,
          className: WF()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: pF.failed
          }),
          children: vF(pF.key)
        })]
      }) : null
    }
    var Vj = pF(2195),
      Ej = pF(1380),
      dj = pF(1324),
      nj = pF(1508),
      Bj = pF(344),
      Aj = pF(3698);
    const Uj = {
      appStore: {
        name: jj.appStore,
        ...Bj.Xb.appStore
      },
      googlePlay: {
        name: jj.googlePlay,
        ...Bj.Xb.googlePlay
      },
      discord: {
        name: jj.discord,
        ...Bj.Xb.discord
      }
    };

    function ej(FF) {
      let {
        warning: jF,
        subscriptions: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return null !== pF && 0 === pF.length ? (0, gF.jsx)(gF.Fragment, {
        children: HF(jF)
      }) : (0, gF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [HF(jF), null === pF && (0, gF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: HF("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== pF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: HF("auth:deleteAccountStoreSubscriptions")
          }), (0, gF.jsx)(Aj.c, {
            className: "DeleteAccountSubtitleLinks",
            links: pF.map((FF => {
              let {
                store: jF,
                managementUrl: pF
              } = FF;
              return {
                ...Uj[jF],
                url: pF
              }
            }))
          })]
        })]
      })
    }
    var Gj = pF(5857);

    function Sj(FF) {
      let {
        showing: jF
      } = FF;
      const {
        userContext: pF,
        isUserContextUpdating: oF
      } = (0, JF.c)(), {
        t: vF
      } = (0, KF.C)(), [WF, tF] = (0, HF.useState)(!1), [zF, qF] = (0, HF.useState)(null), iF = (0, HF.useRef)(jF);
      (0, HF.useEffect)((() => (iF.current = jF, () => {
        iF.current = !1
      })), [jF]);
      const lF = oF || WF;
      return (0, gF.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, gF.jsxs)(CF.H, {
          onClick: async function() {
            if (!WF) {
              tF(!0);
              try {
                const FF = await async function() {
                  const [FF, jF] = await Promise.all([(0, Vj.b)(pF.availableUserContextTypes) ? oj() : [], cj(pF)]);
                  if (!iF.current) return Ej.e.ok();
                  const HF = (0, dF.b)(pF.getPlayerName(), !hF.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Zj.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: HF
                        }
                      },
                      subtitle: (0, gF.jsx)(ej, {
                        warning: wj(pF.isLoggedIn(), jF),
                        subscriptions: FF
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: jF ? vF("auth:deleteAccountTypedConfirm", {
                        playerName: HF
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Ej.e.ok();
                  const oF = await (0, xF.postJsonWithMetricsCookiesAndJsonResponse)(`${dj.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: IF.e.get("gameState")
                  }, {
                    retries: 3
                  }, pF.getMetricsCookies());
                  if (oF.error) return Ej.e.error(oF.error);
                  (0, LF.isDiscordClient)() && (await nj.j.discordActivity()).exit("User deleted their account");
                  return Gj.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, fF.e)(pF.whamm), Ej.e.ok()
                }(), jF = FF.isError() ? FF.asError().message : null;
                qF(jF)
              } catch (FF) {
                console.error("Failed to delete account:", FF), qF(vF("auth:genericDeleteAccountError"))
              }
              tF(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: lF,
          children: [lF && (0, gF.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, gF.jsx)(QF.b, {})
          }), vF("auth:deleteAccount")]
        }), zF && (0, gF.jsx)("div", {
          className: "DeleteAccountError",
          children: zF
        })]
      })
    }

    function wj(FF, jF) {
      return (0, LF.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : FF ? "auth:deleteAccountLossWarning" : jF ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function cj(FF) {
      try {
        const {
          accountCreatedAt: jF
        } = await (0, NF.f)(AF.e.getPlayerProfile(FF, {
          lowerCaseName: FF.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== jF && Date.now() - jF >= 7 * UF.h
      } catch (jF) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", jF), !0
      }
    }
    var uj = pF(5205),
      rj = pF(5219),
      kj = pF(5215);

    function Pj(FF) {
      let {
        showing: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        data: HF,
        failed: oF
      } = (0, hj.j)(uj.d, jF), vF = null === HF ? null : (0, uj.e)(HF);
      return (0, gF.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, gF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: pF("settingsMenu:blockedAndIgnoredPlayers")
        }), null === vF && !oF && (0, gF.jsx)(QF.b, {}), null === vF && oF && (0, gF.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [pF("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, gF.jsx)(CF.f, {
            className: "SmallTextLight",
            onClick: () => {
              uj.d.refresh()
            },
            children: pF("general:tryAgain")
          })]
        }), 0 === (null === vF || void 0 === vF ? void 0 : vF.length) && (0, gF.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: pF("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== vF && vF.length > 0 && (0, gF.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: vF.map((FF => {
            let {
              name: jF,
              exclusion: HF
            } = FF;
            const oF = kj.h[HF];
            return (0, gF.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, gF.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: jF
              }), (0, gF.jsx)(CF.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, rj.e)(oF, jF, {
                    chatMessage: null
                  })
                },
                children: pF(kj.j[oF].text)
              })]
            }, jF)
          }))
        })]
      })
    }
    const Nj = (0, HF.memo)((function(FF) {
      var jF, pF;
      let {
        showing: oF,
        inGame: vF
      } = FF;
      const {
        t: zF,
        selectedLanguage: qF
      } = (0, KF.C)(), {
        hideSocialLocationFrom: iF
      } = (0, IF.p)(["hideSocialLocationFrom"]), lF = (0, rF.usePurchasesAllowed)(), sF = fj();
      (0, uF.i)();
      const ZF = (0, yF.e)(),
        {
          userContext: RF,
          isUserContextUpdating: DF
        } = (0, JF.c)(),
        [bF, OF] = (0, HF.useState)(null !== (jF = RF.getPlayerName()) && void 0 !== jF ? jF : ""),
        [YF, MF] = (0, HF.useState)(null),
        TF = (0, UF.nc)((0, KF.p)(qF.code, "general:timeLeft"), RF.superRankInfo),
        wF = null === (pF = bj(oF)) || void 0 === pF ? void 0 : pF.text,
        kF = Date.now(),
        PF = (0, SF.f)(kF),
        NF = (0, GF.o)(kF),
        Fj = (0, SF.c)(kF),
        jj = (0, GF.j)(PF.id),
        {
          purchasing: pj,
          outcome: Hj,
          purchase: oj
        } = (0, VF.b)(jj.welcomePath),
        vj = Fj && (0, gF.jsxs)(CF.l, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, Dj.q)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, gF.jsx)(GF.g, {}), zF(jj.giftKey)]
        }),
        Wj = (0, GF.h)(RF.getPlayerRanks(), kF),
        tj = (0, GF.k)(RF.superRankInfo, kF),
        Kj = PF.id !== eF.v.id || (0, UF.Mc)(RF.superRankInfo),
        zj = Kj && !Wj && (0, UF.Mc)(RF.superRankInfo) ? RF.superRankInfo : null,
        Cj = TF ? zF("general:timeLeft", {
          time: TF
        }) : !(Kj && lF) && wF,
        [qj, gj] = (0, HF.useState)(!1),
        [ij, lj] = (0, HF.useState)(!1),
        sj = (0, HF.useRef)(null),
        Zj = (0, HF.useRef)(null),
        yj = (0, BF.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Jj = null === yj,
        hj = null !== yj && void 0 !== yj ? yj : [],
        mj = RF !== xF.NULL_USER_CONTEXT && !RF.isLoggedIn(),
        Ij = mj && 0 !== (null === yj || void 0 === yj ? void 0 : yj.length),
        [Tj, Lj] = (0, HF.useState)([]),
        [xj, Vj] = (0, HF.useState)(!1),
        Ej = RF.playerHasRank("youtuber"),
        dj = (0, HF.useCallback)((() => AF.e.getPlayerProfile(RF, {
          lowerCaseName: RF.getPlayerName().toLowerCase()
        }).then((FF => {
          Lj(FF.socialLinks)
        })).catch((FF => {
          console.error("Failed to refresh social links", FF)
        }))), [RF]);

      function nj(FF) {
        FF !== bF && ((0, dF.o)(FF) ? (FF = (0, dF.p)(FF), MF(zF("homePage:nameCharacters"))) : MF(null), sj.current && (sj.current.value = FF), OF(FF))
      }
      return (0, HF.useEffect)((() => (!0 === oF ? (clearInterval(Zj.current), Zj.current = setInterval(ZF, 1e3)) : clearInterval(Zj.current), () => {
        clearInterval(Zj.current)
      })), [oF, ZF]), (0, HF.useEffect)((() => {
        var FF;
        OF(null !== (FF = RF.getPlayerName()) && void 0 !== FF ? FF : "")
      }), [RF]), (0, HF.useEffect)((() => {
        if (!oF || !Ej || DF) return;
        let FF = !1;
        return Vj(!0), Lj([]), AF.e.getPlayerProfile(RF, {
          lowerCaseName: RF.getPlayerName().toLowerCase()
        }).then((jF => {
          FF || Lj(jF.socialLinks)
        })).catch((FF => {
          console.error("Failed to load social links", FF)
        })).finally((() => {
          FF || Vj(!1)
        })), () => {
          FF = !0
        }
      }), [oF, Ej, DF, RF]), (0, gF.jsxs)("div", {
        className: WF()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: vF
        }),
        children: [vF && (0, gF.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: zF("settingsMenu:accountSettingsInGameWarning")
        }), (0, gF.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, gF.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [zF("homePage:discordNamePopupTitle"), (0, gF.jsxs)(EF.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, nF.j)({
                name: RF.getPlayerName()
              }),
              onClick: () => {
                IF.e.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, gF.jsx)(tF.e, {
                name: "arrow-up-right-from-square"
              }), " ", zF("profileCard:viewProfile")]
            })]
          }), (0, gF.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, gF.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [hF.featureFlags.canChangeName && (0, gF.jsx)(XF.e, {
                className: "EnterName",
                placeholderText: zF("homePage:enterName"),
                maxLength: dF.g,
                defaultValue: bF,
                onValueChange: FF => {
                  nj(FF)
                },
                forcedText: qj || !hF.featureFlags.canChangeName ? bF : null,
                blurOnEnter: !0,
                domRef: sj
              }), (0, gF.jsx)(CF.f, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  nj((0, dF.d)())
                },
                children: (0, gF.jsx)(tF.e, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !hF.featureFlags.canChangeName && (0, gF.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, dF.b)(bF, !hF.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, gF.jsx)(CF.f, {
              className: "ChooseNameButton",
              disabled: qj || bF === RF.getPlayerName(),
              onClick: () => {
                bF.length < dF.k ? MF(zF("homePage:changeNameMinLengthError", {
                  length: dF.k
                })) : bF.length > dF.g ? MF(zF("homePage:changeNameMaxLengthError", {
                  length: dF.g
                })) : (gj(!0), MF(null), (0, aF.j)(RF, bF).then((FF => {
                  gj(!1), "taken" === FF.outcome ? MF(zF("homePage:nameTaken")) : "refused" === FF.outcome ? MF(FF.message) : "failed" === FF.outcome && MF(zF((0, aF.i)(FF.failure)))
                })))
              },
              children: zF("general:choose")
            })]
          }), YF && (0, gF.jsx)("div", {
            className: "ChooseAccNameError",
            children: YF
          })]
        }), (0, gF.jsx)(mF.e, {
          label: (() => {
            if ((0, Yj.n)(iF)) {
              const FF = (0, KF.p)(qF.code, "general:timeLeft"),
                jF = (0, UF.jb)(FF, Date.now(), iF + Yj.j);
              return `${zF("settingsMenu:hideSocialLocation")} (${zF("general:timeLeft",{time:jF})})`
            }
            return zF("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const FF = !(0, Yj.n)(iF);
            (0, Qj.reportAnalyticsClick)({
              id: "social.hide_location",
              value: FF ? "on" : "off"
            }), lj(!0), AF.e.setHideSocialLocation(RF, FF).then((() => {
              IF.e.set({
                hideSocialLocationFrom: FF ? Date.now() : null
              })
            })).finally((() => {
              lj(!1)
            }))
          },
          checked: (0, Yj.n)(iF),
          disabled: ij
        }), Ej && (0, gF.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, gF.jsx)("div", {
            className: "AccountSettingsLabel",
            children: zF("settingsMenu:socialLinks")
          }), xj && (0, gF.jsx)(QF.b, {}), !xj && (0, gF.jsx)(Xj.b, {
            socialLinks: Tj,
            editable: !0,
            userContext: RF,
            onLinksUpdated: dj
          })]
        }), (0, gF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, gF.jsx)("div", {
            className: "AccountSettingsLabel",
            children: zF(Ij ? "auth:loginOrSwitchAccount" : "auth:login")
          }), Jj && (0, gF.jsx)(QF.b, {}), !Jj && 0 === hj.length && (0, gF.jsx)("div", {
            className: "NoLoginOptions",
            children: zF("auth:noLoginOptions")
          }), !Jj && hj.length > 0 && "crazygames" !== LF.siteUsed && (0, gF.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: hj
          }), !Jj && hj.length > 0 && "crazygames" === LF.siteUsed && (0, gF.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [hj[0], hj.length > 1 && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, gF.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: zF("auth:legacyLoginOptions")
                }), (0, gF.jsx)(Oj.b, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: zF("auth:legacyLoginOptionsInfo")
                })]
              }), (0, gF.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: hj.slice(1)
              })]
            })]
          }), hF.featureFlags.useLogin && (null !== RF.loggedInInfo || RF.isLoggedIn()) && (0, gF.jsxs)(gF.Fragment, {
            children: [(0, gF.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, gF.jsxs)(CF.H, {
              onClick: () => {
                (0, fF.e)(RF.whamm)
              },
              analyticsClick: {
                id: "auth.sign_out",
                value: RF.type
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, gF.jsx)(tF.e, {
                name: "right-from-bracket"
              }), zF("auth:signOut")]
            })]
          })]
        }), null !== zj && (0, gF.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, gF.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, gF.jsx)(GF.c, {
              tierId: zj.tier
            })
          }), (0, gF.jsx)(Rj, {
            showing: oF
          })]
        }), !Wj && lF && (0, gF.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, gF.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, gF.jsx)(GF.c, {
              tierId: PF.id
            })
          }), null !== tj && (0, gF.jsx)(cF, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: tj
          }), (0, gF.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, gF.jsxs)(CF.l, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, Dj.q)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, gF.jsx)(GF.g, {}), zF(null !== tj ? "store:upgradeToHyperRank" : jj.getKey)]
            }), vj]
          }), (0, gF.jsx)(aj, {
            ...sF
          })]
        }), Wj && (0, gF.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, gF.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, gF.jsx)(GF.c, {
              tierId: PF.id
            }), Cj && (0, gF.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", Cj, ")"]
            })]
          }), Kj && (0, gF.jsx)(Rj, {
            showing: oF
          }), lF && Fj && (0, gF.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, UF.Mc)(RF.superRankInfo) && (0, gF.jsxs)(CF.l, {
              className: "AccountSettingsSuperRankProlong",
              loading: pj,
              onClick: () => {
                oj(NF.id, null)
              },
              children: [(0, gF.jsx)(GF.g, {}), zF("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: NF.product.days,
                price: NF.price
              })]
            }), vj]
          }), Hj && (0, gF.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: zF(Hj.translationKey)
          }), (0, gF.jsx)(aj, {
            ...sF
          })]
        }), (0, gF.jsx)(Mj, {
          showing: oF
        }), hF.featureFlags.useSocialFeatures && (0, gF.jsx)(Pj, {
          showing: oF
        }), (0, gF.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, gF.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, gF.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: zF(Fp(mj, Ij))
            }), (0, LF.isDiscordClient)() && (0, gF.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: zF("auth:discordActivityKickWarning")
            }), (0, gF.jsx)(Sj, {
              showing: oF
            })]
          }), (0, gF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: zF(mj ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function Fp(FF, jF) {
      return FF ? jF ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var jp = pF(35932),
      pp = pF(4638),
      Hp = pF(1644),
      op = pF(2259),
      vp = pF(10441),
      Wp = pF(35936);

    function tp() {
      const {
        t: FF
      } = (0, KF.C)();
      return (0, op.h)("localPlayerAlive") ? (0, gF.jsx)(vp.e, {
        icon: "camera-alt",
        title: FF("screenshotMode:title"),
        sub: FF("screenshotMode:entrySub"),
        onClick: Wp.e
      }) : null
    }
    var Kp = pF(35952);
    const zp = (0, HF.memo)((function(FF) {
        let {
          inGame: jF
        } = FF;
        const {
          t: pF,
          selectedLanguage: HF
        } = (0, KF.C)(), {
          clientEscMenuOptions: oF,
          showDebugOverlay: vF,
          isTouchScreen: WF
        } = (0, IF.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), tF = (0, RF.h)("hideCoordinates");
        let zF = "settingsMenu:showCoordinates",
          CF = "settingsMenu:showChunkCoordinates";

        function qF(FF) {
          const jF = new Intl.DisplayNames([FF], {
            type: "language"
          }).of(FF);
          return jF.charAt(0).toUpperCase() + jF.slice(1)
        }
        return tF && (zF = "settingsMenu:showCoordinatesHidden", CF = "settingsMenu:showChunkCoordinatesHidden"), (0, gF.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [jF && hF.featureFlags.canUseInviteLinks && (0, gF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, gF.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: pF("settingsMenu:inviteLink")
            }), (0, gF.jsx)(jp.g, {})]
          }), (0, gF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, gF.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: pF("settingsMenu:language")
            }), (0, gF.jsx)(pp.e, {
              options: Object.entries(KF.i).map((FF => {
                let [jF, pF] = FF;
                return {
                  label: (0, gF.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, gF.jsx)("img", {
                      src: pF.flagImg,
                      alt: "flag"
                    }), (0, gF.jsxs)("span", {
                      children: [qF(jF), " ", (0, gF.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", jF, ")"]
                      })]
                    })]
                  }),
                  value: jF
                }
              })),
              value: HF.code,
              onChange: FF => {
                Kj.h.get().setCurrentLanguage(FF.value)
              }
            })]
          }), jF && WF && (0, Kp.c)() && (0, gF.jsx)(tp, {}), !(0, hF.isMobileApp)() && (0, Hp.e)() && hF.featureFlags.useForceRotateForceFullscreenOverlay && (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:disableFullscreenMode"),
            checked: oF.disableFullscreen,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                disableFullscreen: FF
              })
            }
          }), (0, gF.jsx)(mF.e, {
            label: pF(zF),
            checked: oF.showCoordinates,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showCoordinates: FF
              })
            },
            disabled: tF
          }), (0, gF.jsx)(mF.e, {
            label: pF(CF),
            checked: oF.showChunkCoordinates,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showChunkCoordinates: FF
              })
            },
            disabled: tF
          }), (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:showFps"),
            checked: oF.showFPS,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showFPS: FF
              })
            }
          }), (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:disableBunnyHopping"),
            checked: oF.disableBunnyHopping,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                disableBunnyHopping: FF
              })
            }
          }), (0, nj.v)() && (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:showChat"),
            checked: oF.showChat,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showChat: FF
              })
            }
          }), (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:showDebugOverlay"),
            checked: vF,
            onClick: FF => {
              IF.e.set({
                showDebugOverlay: FF
              })
            }
          }), hF.featureFlags.useSocialFeatures && (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:showFriendOnlineToasts"),
            checked: oF.showFriendOnlineToasts,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showFriendOnlineToasts: FF
              })
            }
          }), (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:showNewItemIndicator"),
            checked: oF.showNewItemIndicator,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showNewItemIndicator: FF
              })
            }
          }), (0, gF.jsx)(mF.e, {
            label: pF("settingsMenu:showTeamSymbols"),
            checked: oF.showTeamSymbols,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showTeamSymbols: FF
              })
            },
            circleInfoText: pF("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Cp = (0, HF.memo)((function() {
        const {
          t: FF
        } = (0, KF.C)(), {
          soundVolume: jF,
          musicVolume: pF,
          clientEscMenuOptions: HF
        } = (0, IF.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, gF.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, gF.jsx)(mF.g, {
            name: FF("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: pF,
            onChange: FF => {
              IF.e.set({
                musicVolume: Math.round(100 * FF) / 100
              })
            },
            format: FF => FF.toFixed(2)
          }), (0, gF.jsx)(mF.g, {
            name: FF("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: jF,
            onChange: FF => {
              IF.e.set({
                soundVolume: Math.round(100 * FF) / 100
              })
            },
            format: FF => FF.toFixed(2)
          }), (0, gF.jsx)(mF.e, {
            label: FF("settingsMenu:showSoundDirections"),
            checked: HF.showSoundDirections,
            onClick: FF => {
              IF.e.setClientEscMenuOptions({
                showSoundDirections: FF
              })
            },
            circleInfoText: FF("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var qp = pF(832),
      gp = pF(1659),
      ip = pF(3479),
      lp = pF(3466),
      sp = pF(5120);
    const Zp = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function yp() {
      const {
        t: FF
      } = (0, KF.C)(), jF = (0, sp.b)(), {
        mobilePushNotificationsCanAsk: pF
      } = (0, IF.p)(["mobilePushNotificationsCanAsk"]), [oF, vF] = (0, HF.useState)(null), [WF, tF] = (0, HF.useState)(!1), [zF, qF] = (0, HF.useState)(null), [iF, lF] = (0, HF.useState)(!1), sF = (0, HF.useCallback)((() => {
        (0, ip.d)().then((FF => {
          jF.current && (vF(FF), tF(!1))
        })).catch((FF => {
          console.error("Failed to load push notification targets:", FF), jF.current && tF(!0)
        }))
      }), [jF]), ZF = (0, HF.useCallback)((() => {
        (0, lp.d)().then((FF => {
          jF.current && qF((() => FF))
        }))
      }), [jF]);
      (0, HF.useEffect)((() => {
        sF()
      }), [sF]), (0, HF.useEffect)((() => {
        ZF()
      }), [ZF, pF]), (0, gp.h)(ip.i, sF);
      const yF = null === oF ? [] : Object.keys(Zp).filter((FF => oF[FF] > 0));
      return (0, gF.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, gF.jsx)("div", {
          className: "SliderText",
          children: FF("notificationSettings:pushNotifications")
        }), null === oF && WF && (0, gF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: FF("notificationSettings:pushTargetsLoadFailed")
        }), null !== oF && 0 === yF.length && (0, gF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: FF("notificationSettings:pushTargetsNone")
        }), yF.length > 0 && (0, gF.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: yF.map((jF => {
            var pF;
            return (0, gF.jsx)("li", {
              children: FF(Zp[jF], {
                count: null !== (pF = null === oF || void 0 === oF ? void 0 : oF[jF]) && void 0 !== pF ? pF : 0
              })
            }, jF)
          }))
        }), null !== zF && (0, gF.jsx)(CF.f, {
          className: "PushNotificationSettingsButton",
          loading: iF,
          onClick: () => {
            lF(!0), zF().catch((FF => {
              console.error("Failed to turn on push notifications:", FF)
            })).finally((() => {
              jF.current && (lF(!1), ZF())
            }))
          },
          children: FF("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Jp = pF(3751),
      Rp = pF(3461),
      Dp = pF(2150),
      hp = pF(29);
    async function bp() {
      return "dailyDropReminderAsked_" + (await xF.userContextManager.getCurrentUserContext()).whamm
    }

    function Op(FF) {
      return async function(FF) {
        if (FF.remindersOn || (0, IF.i)(IF.e.get("gameState"))) return null;
        const jF = await bp();
        if (null !== hp.j.getItem(jF)) return null;
        const [pF, HF] = await Promise.all([(0, lp.d)().catch((FF => (console.error("Couldn't tell whether this device can take push notifications:", FF), null))), Yp()]);
        if (null === pF && !HF) return null;
        if (null !== pF && ((0, Rp.d)() || (0, lp.e)())) return null;
        return {
          askedKey: jF,
          requester: pF
        }
      }(FF).catch((FF => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", FF), null)))
    }

    function Yp() {
      return (0, ip.d)().then((FF => FF.app + FF.browser + FF.msnPlay > 0), (FF => (console.error("Couldn't tell where push notifications reach this account:", FF), !0)))
    }
    async function Xp(FF) {
      const jF = (0, Jp.u)({
          remindersOn: !0
        }),
        pF = null === FF ? Promise.resolve() : FF(),
        [HF, oF] = await Promise.allSettled([jF, pF]);
      "rejected" === HF.status && console.error("Failed to turn on Lucky Skin Block reminders:", HF.reason), "rejected" === oF.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", oF.reason), "rejected" !== HF.status && "rejected" !== oF.status || Dp.k.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Qp = {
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
      mp = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Ip(FF) {
      let {
        setting: jF,
        value: pF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)(), vF = (0, sp.b)(), [tF, zF] = (0, HF.useState)(null), [CF, qF] = (0, HF.useState)(!1), [iF, lF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        "remindersOn" === jF && (0, lp.d)().then((FF => {
          vF.current && lF((() => FF))
        }), (FF => {
          console.error("Couldn't tell whether this device can take push notifications:", FF)
        }))
      }), [jF, vF]), (0, gF.jsx)(mF.e, {
        className: WF()({
          DailyDropSettingFailed: CF
        }),
        label: oF(mp[jF].label),
        checked: null !== tF && void 0 !== tF ? tF : pF,
        note: CF ? oF("dailyDrop:settingFailed") : void 0,
        onClick: FF => {
          null === tF && (zF(FF), qF(!1), FF && null !== iF && iF().catch((FF => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", FF)
          })), (0, Jp.r)("daily_drop.setting", `${mp[jF].reportAs}_${FF?"on":"off"}`), "remindersOn" === jF && bp().then((FF => {
            hp.j.setItem(FF, !0)
          }), (FF => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", FF)
          })), (0, Jp.u)("hidden" === jF ? {
            hidden: FF
          } : {
            remindersOn: FF
          }).catch((FF => {
            console.error(`Failed to save the Lucky Skin Block's ${jF} setting:`, FF), vF.current && qF(!0)
          })).finally((() => {
            vF.current && zF(null)
          })))
        }
      })
    }
    const Mp = (0, HF.memo)((function() {
      const {
        t: FF
      } = (0, KF.C)(), {
        clientEscMenuOptions: jF
      } = (0, IF.p)(["clientEscMenuOptions"]), {
        userContext: pF
      } = (0, JF.c)(), HF = pF.dailyDrop;
      return (0, gF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [hF.featureFlags.useSocialFeatures && (0, gF.jsx)(mF.f, {
          label: FF("notificationSettings:friendRequests"),
          options: qp.c.map((jF => ({
            value: jF,
            label: FF(Qp[jF].label)
          }))),
          value: jF.friendRequestNotifications,
          onChange: FF => {
            IF.e.setClientEscMenuOptions({
              friendRequestNotifications: FF
            })
          },
          circleInfoText: (0, gF.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: qp.c.map((jF => (0, gF.jsxs)("div", {
              children: [(0, gF.jsx)("b", {
                children: FF(Qp[jF].label)
              }), ": ", FF(Qp[jF].info)]
            }, jF)))
          })
        }), null !== HF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(Ip, {
            setting: "remindersOn",
            value: HF.remindersOn
          }), (0, gF.jsx)(Ip, {
            setting: "hidden",
            value: HF.hidden
          })]
        }), (0, gF.jsx)(yp, {})]
      })
    }));
    var Tp = pF(5662),
      Lp = pF(182),
      xp = pF(332),
      fp = pF(4123),
      ap = pF(4117),
      Vp = pF(35956),
      Ep = pF(654),
      dp = pF(23),
      np = pF(856),
      Bp = pF(877),
      Ap = pF(861);

    function Up() {
      const {
        t: FF
      } = (0, KF.C)(), {
        clientEscMenuOptions: jF
      } = (0, IF.p)(["clientEscMenuOptions"]), pF = (0, Ap.p)(np.z), oF = (0, HF.useRef)({
        landscape: !1,
        portrait: !1
      });
      oF.current.landscape ||= (0, Bp.e)(), oF.current.portrait ||= (0, Bp.i)();
      const vF = function(FF, jF, pF) {
        return FF ? jF ? ["portrait", "landscape"] : ["portrait"] : pF ? ["landscape", "portrait"] : ["landscape"]
      }(pF, oF.current.landscape, oF.current.portrait);
      return (0, gF.jsx)(gF.Fragment, {
        children: vF.map((pF => {
          const HF = function(FF) {
              return "portrait" === FF ? "cameraFOVPortrait" : "cameraFOV"
            }(pF),
            oF = "portrait" === pF || vF.length > 1,
            WF = FF("portrait" === pF ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, gF.jsx)(mF.g, {
            name: oF ? `${FF("settingsMenu:fieldOfView")} (${WF})` : FF("settingsMenu:fieldOfView"),
            min: np.j,
            max: np.g,
            step: 1,
            initValue: jF[HF],
            onChange: FF => {
              IF.e.setClientEscMenuOptions("cameraFOVPortrait" === HF ? {
                cameraFOVPortrait: FF
              } : {
                cameraFOV: FF
              })
            }
          }, pF)
        }))
      })
    }
    var ep = pF(691),
      Gp = pF(5469);
    const Sp = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function wp(FF) {
      return Sp.has(FF) ? bF.gameBridge.lookup("dJ", null) : null
    }

    function cp(FF) {
      if (!(0, Ep.P)(IF.e.get("clientEscMenuOptions")[FF])) return IF.e.get("clientEscMenuOptions")[FF];
      const jF = wp(FF);
      return null !== jF ? jF[Sp.get(FF)] : hp.j.getItem(FF)
    }

    function rp(FF, jF) {
      if ("useTouchControls" === FF) return void(0, Gp.e)(jF);
      FF in IF.e.get("clientEscMenuOptions") && IF.e.setClientEscMenuOptions({
        [FF]: jF
      });
      const pF = wp(FF);
      null !== pF && bF.gameBridge.send("setChunkAddDistance", {
        ...pF,
        [Sp.get(FF)]: jF
      }), hp.j.setItem(FF, jF)
    }
    var kp = pF(5575),
      Pp = pF(35959);

    function Np() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), {
        clientEscMenuOptions: pF
      } = (0, IF.p)(["clientEscMenuOptions"]), [oF, vF] = (0, HF.useState)(!1), [WF, tF] = (0, HF.useState)(!1), zF = () => {
        vF((0, Pp.t)()), tF((0, kp.e)("pixelScale"))
      };
      let CF;
      if ((0, HF.useEffect)((() => (zF(), (0, Pp.C)(zF))), []), (0, gp.h)("appManagerUpdated|clientEscMenuOptions", zF), ep.G) {
        CF = pF.pixelSmoothing && (WF || oF) ? (0, gF.jsx)(FH, {
          on: !WF
        }) : null
      }
      return (0, gF.jsx)(mF.g, {
        name: jF("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (FF = pF.pixelScale) && void 0 !== FF ? FF : 1,
        onChange: FF => {
          const jF = FF !== IF.e.get("clientEscMenuOptions").pixelScale || (0, Pp.p)();
          jF && (0, kp.g)("pixelScale"), IF.e.setClientEscMenuOptions({
            pixelScale: FF
          }), jF && (0, Pp.c)()
        },
        circleInfoText: jF("settingsMenu:pixelScaleInfo"),
        note: oF ? jF("settingsMenu:pixelScaleLowered") : void 0,
        format: FF => `${FF}x`,
        labelAction: CF
      })
    }

    function FH(FF) {
      let {
        on: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)();
      return (0, gF.jsx)(CF.O, {
        ariaLabel: pF("settingsMenu:pixelScaleAutoLabel"),
        active: jF,
        pressed: jF,
        onClick: () => {
          jF ? (0, kp.g)("pixelScale") : ((0, kp.c)("pixelScale"), IF.e.setClientEscMenuOptions({
            pixelScale: (0, hF.getDeviceDefaultPixelScale)()
          })), (0, Pp.c)()
        },
        children: pF("settingsMenu:pixelScaleAuto")
      })
    }
    var jH = pF(35971),
      pH = pF(5656),
      HH = pF(35980);

    function oH(FF) {
      let {
        hitFreeze: jF,
        hitFreezeFull: pF
      } = FF;
      return jF ? pF ? "full" : "light" : "off"
    }

    function vH(FF) {
      var jF, oF, vF;
      let {
        minChunkAddDist: tF,
        getValue: zF,
        onChange: CF,
        setApplySettingsCallback: qF
      } = FF;
      const {
        t: iF
      } = (0, KF.C)(), {
        clientEscMenuOptions: lF
      } = (0, IF.p)(["clientEscMenuOptions", "showDistantNametags"]), sF = (0, HF.useRef)(zF("showFog")), ZF = (0, HF.useRef)(lF.antiAliasing), yF = (0, HF.useRef)(lF.useWebGpu), [JF, DF] = (0, HF.useState)(null), [bF, OF] = (0, HF.useState)(!1), [YF, XF] = (0, HF.useState)((() => (0, ap.d)(hF.featureFlags.settings.canUseShaderPacks))), [QF] = (0, HF.useState)((() => IF.e.isWebGpuDefaultOff())), [TF] = (0, HF.useState)(xp.l), [LF] = (0, HF.useState)((() => !0 === hp.j.getItem(Bj.mc))), [xF] = (0, HF.useState)((() => IF.e.isWebGpuOnStored()));
      (0, HF.useEffect)((() => {
        let FF = !1;
        return (0, hF.hasUsableWebGpuAdapter)().then((async jF => {
          const pF = LF || xF,
            HF = !jF && ep.G && await (0, HH.i)(pF);
          FF || (DF(jF || HF), OF(HF))
        })), (0, ap.i)(hF.featureFlags.settings.canUseShaderPacks) && (0, fp.f)().then((async jF => {
          const HF = null !== jF && await async function(FF) {
            const [{
              isShaderPackActive: jF
            }, {
              loadPageShaderPackCompiler: HF
            }] = await Promise.all([pF.e(163).then((() => pF(7993))), Promise.all([pF.e(95), pF.e(158)]).then((() => pF(7960)))]);
            return jF(FF, await HF())
          }(jF);
          FF || XF(HF)
        })), () => {
          FF = !0
        }
      }), [LF, xF]);
      const fF = (!(YF && !LF) || !bF) && JF,
        aF = function(FF, jF, pF, HF, oF) {
          return (0, Vp.b)(pF, HF) && !0 === jF ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== jF ? "settingsMenu:newWebGpu" : oF ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: FF && !1 !== jF,
            disabled: !0 !== jF
          }
        }(lF.useWebGpu, fF, YF, QF, TF),
        VF = (lF.useWebGpu || (0, Vp.b)(YF, QF)) && YF && !0 === fF,
        EF = (0, RF.h)("lightingOverride"),
        dF = !(0, Ep.P)(EF);
      let nF = "settingsMenu:enableLighting";
      dF && (nF = EF ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const BF = FF => {
          var jF, pF, HF;
          const oF = null !== (jF = FF.showFog) && void 0 !== jF ? jF : zF("showFog"),
            vF = null !== (pF = FF.antiAliasing) && void 0 !== pF ? pF : lF.antiAliasing,
            WF = null !== (HF = FF.useWebGpu) && void 0 !== HF ? HF : lF.useWebGpu,
            tF = !ep.G && oF !== sF.current || vF !== ZF.current || WF !== yF.current;
          qF(tF ? () => mF.j : null)
        },
        AF = (0, RF.h)("fogChunkDistanceOverride"),
        UF = (0, RF.h)("fogBlockDistanceOverride"),
        eF = !(0, Ep.P)(AF) || !(0, Ep.P)(UF),
        GF = eF ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [SF, wF] = (0, Tp.e)(tF),
        [cF, uF] = (0, pH.k)(tF),
        rF = iF("settingsMenu:chunkLoadDistanceDeviceLimit"),
        kF = cF < SF,
        PF = Math.min(null !== (jF = zF("chunkHorizAddDist")) && void 0 !== jF ? jF : tF[0], cF),
        NF = !eF && function(FF, jF) {
          return !0 === FF.showFog && FF.fogChunkDistance > jF
        }(lF, PF);
      return (0, gF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, gF.jsx)(mF.g, {
          name: iF("settingsMenu:horizontalChunkLoadDistance"),
          min: tF[0],
          max: SF,
          selectableMax: cF,
          cappedNote: rF,
          step: 1,
          initValue: PF,
          onChange: FF => {
            !0 === zF("showFog") && FF < zF("fogChunkDistance") && CF("fogChunkDistance", FF), CF("chunkHorizAddDist", FF), dp.l.Hq("updatedChunkLoadDist")
          },
          circleInfoText: iF("settingsMenu:chunkLoadDistanceInfo")
        }), (0, gF.jsx)(mF.g, {
          name: iF("settingsMenu:verticalChunkLoadDistance"),
          min: tF[1],
          max: wF,
          selectableMax: uF,
          cappedNote: kF ? void 0 : rF,
          step: 1,
          initValue: Math.min(null !== (oF = zF("chunkVertAddDist")) && void 0 !== oF ? oF : tF[1], uF),
          onChange: FF => {
            CF("chunkVertAddDist", FF), dp.l.Hq("updatedChunkLoadDist")
          },
          circleInfoText: iF("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, gF.jsx)(mF.e, {
          label: iF("settingsMenu:chunkFadeIn"),
          checked: lF.chunkFadeIn,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              chunkFadeIn: FF
            })
          },
          circleInfoText: iF("settingsMenu:chunkFadeInInfo")
        }), MF.devTools.supports("chunkBorders") && (0, gF.jsx)(mF.e, {
          label: iF("settingsMenu:showChunkBorders"),
          checked: lF.showChunkBorders,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              showChunkBorders: FF
            })
          },
          circleInfoText: iF("settingsMenu:showChunkBordersInfo")
        }), (0, gF.jsx)(mF.e, {
          label: iF(nF),
          checked: lF.enableLighting,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              enableLighting: FF
            })
          },
          disabled: dF
        }), (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, gF.jsx)(mF.e, {
            label: iF(GF),
            checked: lF.showFog,
            onClick: FF => {
              BF({
                showFog: FF
              }), IF.e.setClientEscMenuOptions({
                showFog: FF
              })
            },
            disabled: eF,
            className: WF()({
              SettingBoxWarning: NF
            })
          }), (0, gF.jsx)(mF.g, {
            name: iF("settingsMenu:fogChunkDistance"),
            min: tF[0],
            max: Lp.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (vF = lF.fogChunkDistance) && void 0 !== vF ? vF : tF[0],
            onChange: FF => {
              IF.e.setClientEscMenuOptions({
                fogChunkDistance: FF
              }), dp.l.Hq("fogChunkDistanceChanged", FF)
            },
            circleInfoText: iF("settingsMenu:fogChunkDistanceInfo"),
            disabled: eF || !1 === zF("showFog"),
            className: WF()({
              SettingBoxWarning: NF
            })
          }), NF && (0, gF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: iF("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !ep.G && (0, gF.jsx)(mF.e, {
          label: iF(VF ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !VF && lF.disableTexAtlas,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              disableTexAtlas: FF
            })
          },
          circleInfoText: iF("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: VF
        }), (0, gF.jsx)(Up, {}), (0, gF.jsx)(mF.e, {
          label: iF("settingsMenu:disableViewBobbing"),
          checked: lF.disableBobbing,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              disableBobbing: FF
            })
          },
          circleInfoText: iF("settingsMenu:disableViewBobbingInfo")
        }), ep.G && (0, gF.jsx)(mF.f, {
          label: iF("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: iF("general:off")
          }, {
            value: "light",
            label: iF("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: iF("settingsMenu:hitFreezeFull")
          }],
          value: oH(lF),
          onChange: FF => {
            IF.e.setClientEscMenuOptions({
              hitFreeze: "off" !== FF,
              hitFreezeFull: "full" === FF
            })
          },
          circleInfoText: iF("settingsMenu:hitFreezeInfo")
        }), (0, gF.jsx)(mF.e, {
          label: iF("settingsMenu:antiAliasing"),
          checked: lF.antiAliasing,
          onClick: FF => {
            BF({
              antiAliasing: FF
            }), (0, kp.g)("antiAliasing"), IF.e.setClientEscMenuOptions({
              antiAliasing: FF
            })
          },
          circleInfoText: iF("settingsMenu:antiAliasingInfo")
        }), (0, gF.jsx)(Np, {}), (0, gF.jsx)(mF.e, {
          label: iF("settingsMenu:pixelSmoothing"),
          checked: lF.pixelSmoothing,
          onClick: FF => {
            IF.e.setClientEscMenuOptions({
              pixelSmoothing: FF
            })
          },
          circleInfoText: iF("settingsMenu:pixelSmoothingInfo")
        }), ep.G && (0, gF.jsx)(mF.e, {
          label: iF("settingsMenu:distantNametags"),
          checked: (0, jH.d)(),
          onClick: FF => {
            IF.e.set({
              showDistantNametags: FF
            })
          },
          circleInfoText: iF("settingsMenu:distantNametagsInfo")
        }), (0, gF.jsx)(mF.e, {
          label: iF(aF.translationKey),
          checked: aF.checked,
          onClick: FF => {
            BF({
              useWebGpu: FF
            }), IF.e.setClientEscMenuOptions({
              useWebGpu: FF
            })
          },
          circleInfoText: iF("settingsMenu:newWebGpuInfo"),
          disabled: aF.disabled
        })]
      })
    }
    var WH = pF(5570),
      tH = pF(10402),
      KH = pF(35989),
      zH = pF(10415),
      CH = pF(10471),
      qH = pF(35993);
    const gH = {
        color: 16777215,
        name: "white"
      },
      iH = {
        color: 0,
        name: "black"
      },
      lH = [gH, {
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
      }, iH],
      sH = [iH, gH];

    function ZH(FF) {
      return `${FF} px`
    }

    function yH(FF) {
      return `${FF}%`
    }

    function JH(FF) {
      let {
        settings: jF,
        onChange: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)(), oF = (FF, HF) => {
        pF((0, qH.t)(jF, FF, HF))
      }, vF = function(FF, pF) {
        let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZH;
        const {
          min: vF,
          max: WF,
          step: tF
        } = qH.c[FF];
        return (0, gF.jsx)(mF.g, {
          name: pF,
          min: vF,
          max: WF,
          step: tF,
          initValue: jF[FF],
          format: HF,
          onChange: jF => {
            oF(FF, jF)
          }
        }, FF)
      }, WF = (FF, pF, vF) => (0, gF.jsx)(CH.c, {
        label: FF,
        value: (0, qH.i)(jF[pF]),
        swatches: vF.map((FF => {
          let {
            color: jF,
            name: pF
          } = FF;
          return {
            colour: (0, qH.i)(jF),
            label: HF(`crosshairSettings:color_${pF}`)
          }
        })),
        customLabel: HF("crosshairSettings:customColor"),
        onChange: FF => {
          const jF = (0, qH.n)(FF);
          null !== jF && oF(pF, jF)
        }
      }), tF = ["lines", "dot", "circle"].filter((FF => jF[FF])), zF = (FF, pF, HF) => (0, gF.jsx)(mF.e, {
        label: pF,
        checked: jF[FF],
        disabled: 1 === tF.length && tF[0] === FF,
        circleInfoText: HF,
        onClick: jF => {
          oF(FF, jF)
        }
      }, FF), CF = "shapes" === jF.style;
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(mF.f, {
          label: HF("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: HF("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: HF("crosshairSettings:styleShapes")
          }],
          value: jF.style,
          onChange: FF => {
            oF("style", FF)
          }
        }), WF(HF("crosshairSettings:color"), "color", lH), vF("opacity", HF("crosshairSettings:opacity"), yH), !CF && vF("size", HF("crosshairSettings:size"), yH), CF && (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [zF("lines", HF("crosshairSettings:lines")), jF.lines && vF("lineLength", HF("crosshairSettings:lineLength")), jF.lines && vF("lineThickness", HF("crosshairSettings:lineThickness")), jF.lines && vF("gap", HF("crosshairSettings:gap")), jF.lines && zF("tStyle", HF("crosshairSettings:tStyle"))]
        }), CF && (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [zF("dot", HF("crosshairSettings:dot")), jF.dot && vF("dotSize", HF("crosshairSettings:dotSize"))]
        }), CF && (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [zF("circle", HF("crosshairSettings:circle")), jF.circle && vF("circleRadius", HF("crosshairSettings:circleRadius")), jF.circle && vF("circleThickness", HF("crosshairSettings:circleThickness"))]
        }), (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vF("outline", HF("crosshairSettings:outline"), (FF => FF > 0 ? ZH(FF) : HF("crosshairSettings:off"))), jF.outline > 0 && WF(HF("crosshairSettings:outlineColor"), "outlineColor", sH)]
        }), zF("growOnClick", HF("crosshairSettings:growOnClick")), CF && zF("forGuns", HF("crosshairSettings:forGuns"), HF("crosshairSettings:forGunsInfo"))]
      })
    }
    var RH = pF(1416),
      DH = pF(14471),
      hH = pF(15577),
      bH = pF(16970),
      OH = pF(17491);
    const YH = ["sky", "grass", "stone", "sand", "snow", "night"],
      XH = "4rem";

    function QH(FF) {
      return {
        backgroundImage: `url(${FF})`,
        backgroundSize: `${XH} ${XH}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function mH(FF) {
      return {
        ...(() => {
          switch (FF) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return QH(DH);
            case "stone":
              return QH(hH);
            case "sand":
              return QH(bH);
            case "snow":
              return QH(OH);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function IH(FF) {
      return Object.freeze({
        ...qH.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...FF
      })
    }
    const MH = [{
        id: "default",
        settings: qH.e
      }, {
        id: "cross",
        settings: IH({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: IH({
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
        settings: IH({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: IH({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: IH({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: IH({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: IH({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      TH = ["growOnClick", "forGuns"];
    var LH = pF(35996);

    function xH(FF) {
      let {
        label: jF,
        selected: pF,
        onClick: HF,
        className: oF,
        style: vF,
        children: tF
      } = FF;
      return (0, gF.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": pF,
        title: jF,
        "aria-label": jF,
        "data-pad-focusable": !0,
        className: WF()("CrosshairBackdropSwatch", oF, {
          Selected: pF
        }),
        style: vF,
        onClick: HF,
        children: tF
      })
    }

    function fH(FF) {
      let {
        backdrop: jF,
        onChange: pF,
        game: HF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)();
      return (0, gF.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": oF("crosshairSettings:background"),
        children: [HF && (0, gF.jsx)(xH, {
          label: oF("crosshairSettings:bg_game"),
          selected: HF.selected,
          onClick: HF.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, gF.jsx)(tF.e, {
            name: "cube"
          })
        }), YH.map((FF => (0, gF.jsx)(xH, {
          label: oF(`crosshairSettings:bg_${FF}`),
          selected: !(null !== HF && void 0 !== HF && HF.selected) && FF === jF,
          style: mH(FF),
          onClick: () => {
            pF(FF)
          }
        }, FF)))]
      })
    }

    function aH(FF) {
      let {
        settings: jF,
        touch: pF,
        backdrop: HF,
        onChange: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), tF = function(FF) {
        var jF;
        return null !== (jF = MH.find((jF => (0, qH.q)(jF.settings, FF, TH)))) && void 0 !== jF ? jF : null
      }(jF);
      return (0, gF.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": vF("crosshairSettings:presets"),
        children: MH.map((FF => {
          const KF = (null === tF || void 0 === tF ? void 0 : tF.id) === FF.id;
          return (0, gF.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": KF,
            "data-pad-focusable": !0,
            className: WF()("CrosshairPreset", {
              Selected: KF
            }),
            onClick: () => {
              oF(function(FF, jF) {
                return {
                  ...jF.settings,
                  growOnClick: FF.growOnClick,
                  forGuns: FF.forGuns
                }
              }(jF, FF))
            },
            children: [(0, gF.jsx)("div", {
              className: "CrosshairPresetStage",
              style: mH(HF),
              children: (0, gF.jsx)(LH.e, {
                settings: FF.settings,
                touch: pF,
                inPreview: !0
              })
            }), (0, gF.jsx)("div", {
              className: "CrosshairPresetName",
              children: vF(`crosshairSettings:preset_${FF.id}`)
            })]
          }, FF.id)
        }))
      })
    }
    var VH = pF(1918);

    function EH(FF, jF) {
      const [pF, oF] = (0, HF.useState)(!1), vF = () => {
        oF(!1)
      }, [WF, tF] = (0, HF.useState)(!1), KF = (0, HF.useRef)({
        growOnClick: FF.growOnClick,
        forGuns: FF.forGuns
      });
      (0, HF.useEffect)((() => {
        const jF = KF.current;
        KF.current = {
          growOnClick: FF.growOnClick,
          forGuns: FF.forGuns
        }, (FF.growOnClick && !jF.growOnClick || FF.forGuns && !jF.forGuns) && tF(!0)
      }), [FF.growOnClick, FF.forGuns]), (0, HF.useEffect)((() => {
        if (!WF) return;
        const FF = setTimeout((() => {
          tF(!1)
        }), 600);
        return () => {
          clearTimeout(FF)
        }
      }), [WF]);
      const zF = pF || WF;
      return {
        view: {
          pressed: zF,
          spread: zF && FF.forGuns && !FF.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: FF => {
            !FF.target.closest(jF) && (0, VH.e)(FF.currentTarget, FF.pointerId) && oF(!0)
          },
          onPointerUp: vF,
          onPointerCancel: vF,
          onLostPointerCapture: vF
        }
      }
    }

    function dH(FF) {
      let {
        settings: jF,
        touch: pF,
        backdrop: HF,
        className: oF,
        children: vF,
        label: tF
      } = FF;
      const KF = EH(jF, ".CrosshairStageControls");
      return (0, gF.jsxs)("div", {
        className: WF()("CrosshairStage", oF),
        style: mH(HF),
        ...KF.handlers,
        children: [(0, gF.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": tF,
          children: (0, gF.jsx)(LH.e, {
            settings: jF,
            touch: pF,
            inPreview: !0,
            ...KF.view
          })
        }), vF]
      })
    }
    const nH = "crosshairFullScreen";

    function BH(FF) {
      let {
        settings: jF,
        touch: pF,
        backdrop: vF,
        onBackdrop: zF,
        inGame: qF,
        onChange: iF,
        onClose: lF
      } = FF;
      const {
        t: sF
      } = (0, KF.C)(), ZF = (0, HF.useRef)(null);
      (0, RH.r)("popup", ZF, lF),
      function(FF) {
        const jF = (0, HF.useRef)(FF);
        jF.current = FF, (0, HF.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [nH]: !0
          }, "");
          let FF = !1;
          const pF = () => {
            FF = !0, jF.current()
          };
          return window.addEventListener("popstate", pF), () => {
            var jF;
            window.removeEventListener("popstate", pF), !FF && null !== (jF = window.history.state) && void 0 !== jF && jF[nH] && window.history.back()
          }
        }), [])
      }(lF);
      const yF = (0, HF.useRef)(lF);
      yF.current = lF, (0, HF.useEffect)((() => {
        function FF(FF) {
          "Escape" === FF.key && (FF.stopPropagation(), yF.current())
        }
        return window.addEventListener("keydown", FF, !0), () => {
          window.removeEventListener("keydown", FF, !0)
        }
      }), []);
      const JF = EH(jF, ".CrosshairFullScreenPanel"),
        [RF, DF] = (0, HF.useState)(!0),
        hF = RF && qF;
      (0, HF.useEffect)((() => {
        if (hF) return IF.e.set({
          crosshairGameView: !0
        }), () => {
          IF.e.set({
            crosshairGameView: !1
          })
        }
      }), [hF]);
      const [bF, OF] = (0, HF.useState)(!0);
      return (0, oF.createPortal)((0, gF.jsxs)("div", {
        ref: ZF,
        className: "CrosshairFullScreen",
        style: hF ? void 0 : mH(vF),
        ...JF.handlers,
        children: [(0, gF.jsx)(LH.e, {
          settings: jF,
          touch: pF,
          inEditor: !0,
          ...JF.view
        }), (0, gF.jsxs)("div", {
          className: WF()("CrosshairFullScreenPanel", {
            Collapsed: !bF
          }),
          children: [(0, gF.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, gF.jsx)(fH, {
              backdrop: vF,
              onChange: FF => {
                DF(!1), zF(FF)
              },
              game: qF ? {
                selected: hF,
                onSelect: () => {
                  DF(!0)
                }
              } : void 0
            }), (0, gF.jsx)(CF.O, {
              className: "CrosshairPanelToggle",
              ariaLabel: sF(bF ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                OF(!bF)
              },
              children: (0, gF.jsx)(tF.e, {
                name: bF ? "caret-up" : "pen"
              })
            }), (0, gF.jsx)(CF.f, {
              className: "CrosshairFullScreenDone",
              onClick: lF,
              padDefaultFocus: !0,
              children: sF("crosshairSettings:done")
            })]
          }), bF && (0, gF.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, gF.jsx)(aH, {
              settings: jF,
              touch: pF,
              backdrop: vF,
              onChange: iF
            }), (0, gF.jsx)(JH, {
              settings: jF,
              onChange: iF
            })]
          })]
        })]
      }), document.body)
    }
    var AH = pF(3941),
      UH = pF(36006);

    function eH(FF) {
      let {
        settings: jF,
        onChange: pF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)(), vF = (0, UH.i)(jF), [zF, qF] = (0, AH.h)(), [iF, lF] = (0, HF.useState)(!1), sF = (0, HF.useRef)(null), [ZF, yF] = (0, AH.h)(), [JF, RF] = (0, HF.useState)(!1);
      return (0, gF.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, gF.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, gF.jsxs)(CF.O, {
            className: WF()("CrosshairCopy", {
              ActiveSecondaryButton: zF
            }),
            onClick: () => {
              (0, AH.f)(vF, {
                useShareSheet: !1,
                onOutcome: FF => {
                  lF("failed" === FF), "copied" === FF && qF()
                }
              })
            },
            children: [(0, gF.jsx)(tF.e, {
              name: zF ? "check" : "copy"
            }), " ", oF(zF ? "general:copied" : "crosshairSettings:copy")]
          }), (0, gF.jsx)(XF.e, {
            className: "CrosshairPaste",
            domRef: sF,
            ariaLabel: oF("crosshairSettings:paste"),
            placeholderText: oF("crosshairSettings:paste"),
            onValueChange: FF => {
              const jF = (0, UH.f)(FF);
              RF(!jF && FF.trim().length >= UH.c), jF && (pF(jF), sF.current.value = "", yF())
            }
          })]
        }), iF && (0, gF.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: vF,
          "aria-label": oF("crosshairSettings:copy"),
          onFocus: FF => {
            FF.currentTarget.select()
          }
        }), (0, gF.jsxs)("div", {
          "aria-live": "polite",
          children: [JF && (0, gF.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: oF("crosshairSettings:pasteInvalid")
          }), ZF && !JF && (0, gF.jsx)("div", {
            className: "CrosshairShareNote",
            children: oF("crosshairSettings:applied")
          })]
        })]
      })
    }
    var GH = pF(36010);
    let SH = "sky";

    function wH(FF) {
      let {
        showing: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        isTouchScreen: oF,
        gameState: vF,
        clientEscMenuOptions: WF
      } = (0, IF.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), zF = (0, GH.h)(), [qF, iF] = (0, HF.useState)(SH), lF = FF => {
        SH = FF, iF(FF)
      }, [sF, ZF] = (0, HF.useState)(!1);
      return (0, HF.useEffect)((() => {
        jF || ZF(!1)
      }), [jF]), (0, gF.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, gF.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, gF.jsx)(dH, {
            className: "CrosshairPreviewStage",
            settings: zF,
            touch: oF,
            backdrop: qF,
            label: pF("crosshairSettings:preview"),
            children: (0, gF.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, gF.jsx)(fH, {
                backdrop: qF,
                onChange: lF
              }), (0, gF.jsxs)(CF.O, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  ZF(!0)
                },
                children: [(0, gF.jsx)(tF.e, {
                  name: "expand"
                }), " ", pF("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, gF.jsx)("div", {
          className: "SettingBox",
          children: (0, gF.jsx)(aH, {
            settings: zF,
            touch: oF,
            backdrop: qF,
            onChange: GH.e
          })
        }), (0, gF.jsx)(eH, {
          settings: zF,
          onChange: GH.e
        }), oF && (0, gF.jsx)(zH.b, {
          note: (0, KH.f)(oF, WF.touchActionButtons) ? pF("crosshairSettings:touchNote") : void 0
        }), (0, gF.jsx)(JH, {
          settings: zF,
          onChange: GH.e
        }), sF && (0, gF.jsx)(BH, {
          settings: zF,
          touch: oF,
          backdrop: qF,
          onBackdrop: lF,
          inGame: "inGame" === vF,
          onChange: GH.e,
          onClose: () => {
            ZF(!1)
          }
        })]
      })
    }
    var cH = pF(10408),
      uH = pF(1616),
      rH = pF(6270),
      kH = pF(36015),
      PH = pF(5291),
      NH = pF(2269),
      Fo = pF(835);
    const jo = (0, HF.memo)((function() {
      const {
        clientEscMenuOptions: FF
      } = (0, IF.p)(["clientEscMenuOptions"]), {
        recording: jF,
        clipping: pF,
        hasClipBuffer: oF
      } = (0, op.h)("replayRecorder"), vF = (0, op.g)("connectedGame", (FF => FF.replay)), tF = (0, PH.h)(), KF = !1 === (0, RF.h)("canRecordReplays");
      (0, HF.useEffect)((() => {
        bF.gameBridge.send("setRecorderPrefs", {
          clipping: FF.enableClipping,
          clipSeconds: FF.clipDurationSeconds
        })
      }), [FF.enableClipping, FF.clipDurationSeconds]);
      const zF = tF || vF,
        qF = !zF && !KF,
        iF = jF || qF,
        lF = qF,
        sF = lF && pF && !jF;

      function ZF() {
        iF && bF.gameBridge.send("toggleRecording", null)
      }
      return (0, gF.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, gF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, gF.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: jF ? (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsxs)(CF.H, {
                className: "ReplayViewerCategoryButton",
                onClick: ZF,
                disabled: !iF,
                children: [(0, gF.jsx)("span", {
                  children: "Stop Recording"
                }), (0, gF.jsx)(NH.e, {
                  noaAction: "recordGame"
                })]
              }), (0, gF.jsx)(kH.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, gF.jsxs)(CF.f, {
              className: "ReplayViewerCategoryButton",
              onClick: ZF,
              disabled: !iF,
              children: [(0, gF.jsx)("span", {
                children: "Start Recording"
              }), (0, gF.jsx)(NH.e, {
                noaAction: "recordGame"
              })]
            })
          }), KF && (0, gF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), zF && !jF && (0, gF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, gF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, gF.jsx)(mF.e, {
            label: "Enable clipping",
            checked: FF.enableClipping,
            disabled: !lF,
            onClick: function(FF) {
              lF && IF.e.setClientEscMenuOptions({
                enableClipping: FF
              })
            },
            className: WF()({
              SettingBoxDisabled: !lF
            })
          }), (0, gF.jsx)(mF.g, {
            name: "Clip duration (seconds)",
            min: Fo.k,
            max: Fo.h,
            step: Fo.c,
            initValue: FF.clipDurationSeconds,
            onChange: function(FF) {
              IF.e.setClientEscMenuOptions({
                clipDurationSeconds: FF
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !lF || !FF.enableClipping
          })]
        }), (0, gF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, gF.jsxs)(CF.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              sF && bF.gameBridge.send("saveClip", null)
            },
            disabled: !sF,
            children: [(0, gF.jsx)("span", {
              children: "Record clip"
            }), (0, gF.jsx)(NH.e, {
              noaAction: "recordClip"
            })]
          }), FF.enableClipping && !oF && lF && !jF && (0, gF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), jF && (0, gF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, gF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, gF.jsxs)(CF.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, PH.g)(!0), IF.e.set({
                openEverythingMenuName: null
              })
            },
            disabled: tF,
            children: [(0, gF.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, gF.jsx)(NH.e, {
              noaAction: "replayViewerOpen"
            })]
          }), tF && (0, gF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, gF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, gF.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, gF.jsx)("iframe", {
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
    var po = pF(2197);
    const Ho = {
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
        icon: () => (0, gF.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, gF.jsx)("path", {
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
      Yl: {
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

    function oo() {
      return Promise.all([pF.e(95), pF.e(158), pF.e(155), pF.e(151)]).then((() => pF(43683))).then((FF => ({
        default: FF.ShaderPackCategory
      })), (FF => (console.error("Failed to load the shader pack settings", FF), {
        default: vo
      })))
    }

    function vo() {
      const {
        t: FF
      } = (0, KF.C)();
      return (0, gF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: FF("shaderPack:tabLoadFailed")
      })
    }
    var Wo = pF(1603),
      to = pF(175);
    const Ko = /party\s*voice/i;
    let zo = !1;

    function Co(FF) {
      return Object.keys(FF).some((FF => FF.startsWith("__reactFiber$")))
    }
    const qo = ".MenuSideBarBody, .MenuSideBarSection";

    function go(FF) {
      var jF;
      return (null !== (jF = FF.textContent) && void 0 !== jF ? jF : "").replace(/\s+/g, " ").trim()
    }

    function io(FF) {
      for (const jF of function(FF) {
          const jF = new Set;
          for (const pF of FF.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) jF.add(pF);
          for (const pF of [FF, ...FF.querySelectorAll(qo)])
            for (const FF of pF.children) jF.add(FF);
          return [...jF]
        }(FF))
        if (!Co(jF) || !jF.matches(qo) && Ko.test(go(jF))) return jF;
      return null
    }

    function so(FF) {
      return FF.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Zo = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function yo(FF) {
      const jF = document.createTreeWalker(FF, NodeFilter.SHOW_TEXT, {
        acceptNode: FF => {
          var jF, pF;
          return Zo.has(null !== (jF = null === (pF = FF.parentElement) || void 0 === pF ? void 0 : pF.tagName.toUpperCase()) && void 0 !== jF ? jF : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let vF = jF.nextNode(); null !== vF; vF = jF.nextNode()) {
        var pF;
        const FF = (null !== (pF = vF.textContent) && void 0 !== pF ? pF : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== FF) {
          var HF, oF;
          return (null !== (HF = null === (oF = FF.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === oF ? void 0 : oF[0]) && void 0 !== HF ? HF : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Jo(FF, jF) {
      const pF = so(jF).slice(0, 40) || "blank";
      return `${(so(FF.toLowerCase())||"none").slice(0,Math.max(23,to.V-1-pF.length))}:${pF}`.slice(0, to.V)
    }

    function Ro(FF, jF) {
      const pF = 10 ** jF;
      return Math.round(FF * pF) / pF
    }

    function Do(FF, jF) {
      return `${Ro(FF,1)}x${Ro(jF,1)}`
    }

    function ho(FF, jF, pF, HF) {
      return `${Do(FF,jF)}+${Ro(pF,1)}+${Ro(HF,1)}`
    }

    function bo() {
      var FF, jF;
      const pF = [`inner ${Do(window.innerWidth,window.innerHeight)}`, `screen ${Do(window.screen.width,window.screen.height)}`],
        HF = window.visualViewport;
      HF && pF.push(`visual ${ho(HF.width,HF.height,HF.offsetLeft,HF.offsetTop)}@${Ro(HF.scale,2)}`), pF.push(`dpr ${Ro(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Hp.l)() ? "yes" : "no"));
      const oF = null === (FF = window.screen.orientation) || void 0 === FF ? void 0 : FF.type;
      oF && pF.push(`orientation ${oF}`);
      const vF = null !== (jF = document.getElementById("wasm-game-canvas")) && void 0 !== jF ? jF : document.getElementById("noa-canvas");
      if (vF) {
        const FF = vF.getBoundingClientRect(),
          jF = "hidden" === getComputedStyle(vF).visibility ? " hidden" : "";
        pF.push(`canvas ${ho(FF.width,FF.height,FF.left,FF.top)}${jF}`)
      } else pF.push("canvas none");
      return pF.join(" ")
    }
    let Oo = null;
    const Yo = ["bug", "feedback"],
      Xo = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Qo = ["idea", "balance", "like", "dislike", "other"],
      mo = {
        bug: Xo,
        feedback: Qo
      },
      Io = ["minor", "moderate", "urgent"],
      Mo = ["image/png", "image/jpeg", "image/webp"],
      To = [...Mo, "video/mp4", "video/webm"];
    const Lo = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      xo = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var fo = pF(36023),
      ao = pF(147),
      Vo = pF(1335);
    const Eo = 1024 * Number.parseInt("32KB", 10),
      no = ["recentErrors", "deviceLines"];

    function Bo(FF) {
      var jF;
      return (new TextEncoder).encode(null !== (jF = JSON.stringify(FF)) && void 0 !== jF ? jF : "").length
    }

    function Ao(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var FF, jF;
          const pF = null !== (FF = null === (jF = xF.userContextManager.peekCurrentUserContext()) || void 0 === jF ? void 0 : jF.getMetricsCookies()) && void 0 !== FF ? FF : null;
          return Eo - (null === pF ? 4096 : Bo(pF) + 512)
        }(),
        pF = FF;
      for (const HF of no) {
        if (Bo(pF) <= jF) break;
        const FF = {
          ...pF.context
        };
        delete FF[HF], pF = {
          ...pF,
          context: FF
        }
      }
      return pF
    }
    var Uo = pF(657),
      eo = pF(1348),
      Go = pF(1695),
      So = pF(1937),
      wo = pF(4348),
      co = pF(1518),
      uo = pF(722);
    async function ro(FF, jF) {
      let pF;
      const HF = new Promise((FF => {
        pF = setTimeout((() => {
          FF(!1)
        }), jF)
      }));
      try {
        return await Promise.race([FF.then((() => !0)), HF])
      } finally {
        clearTimeout(pF)
      }
    }
    var ko = pF(708),
      Po = pF(1527),
      No = pF(2055);
    async function Fv(FF) {
      const jF = Lo,
        HF = (0, uo.d)(),
        oF = {
          build: "" === HF ? String(Uo.e) : `${Uo.e}+${HF}`,
          client: ep.t.client,
          site: LF.siteUsed,
          userAgent: navigator.userAgent.slice(0, jF.userAgentLength),
          language: Kj.h.get().getCurrentLanguageCode()
        },
        vF = (0, ko.peekVisitSessionId)();
      null !== vF && (oF.visitSessionId = vF);
      const WF = (0, Go.e)().route.slice(0, jF.routeLength);
      "" !== WF && (oF.route = WF), oF.viewport = function() {
        var FF;
        return null !== (FF = Oo) && void 0 !== FF ? FF : bo()
      }().slice(0, jF.stringLength);
      const tF = (0, wo.j)();
      null !== tF && (oF.replayRecordingId = tF);
      const KF = So.c.appHello;
      if (KF) {
        oF.app = {
          platform: KF.platform
        };
        const FF = [KF.appVersion, "" === KF.build ? "" : `(${KF.build})`].filter(Boolean).join(" ");
        "" !== FF && (oF.app.version = FF.slice(0, jF.stringLength))
      }
      const zF = (0, Po.l)();
      null !== zF.renderBackend && (oF.renderBackend = zF.renderBackend.slice(0, jF.stringLength));
      const CF = (0, co.b)();
      if (null !== CF.gameNameWithVariation) {
        oF.game = CF.gameNameWithVariation, null !== CF.lobbyName && (oF.lobby = (0, eo.K)(CF.lobbyName) ? String(CF.lobbyName) : "private");
        const FF = function(FF) {
          if (null !== FF) try {
            return new URL(FF).host || void 0
          } catch {
            return
          }
        }(CF.websocketUrl);
        void 0 !== FF && (oF.serverId = FF.slice(0, jF.stringLength)), null !== zF.fps && (oF.fps = Math.round(10 * zF.fps) / 10), null !== zF.pingMs && (oF.pingMs = Math.round(zF.pingMs))
      } else void 0 !== FF && "" !== FF && (oF.game = FF.slice(0, jF.stringLength));
      const qF = function() {
        const FF = Lo.recentErrorFieldLength;
        return (0, No.j)().slice(-Lo.recentErrors).map((jF => {
          let {
            atMs: pF,
            kind: HF,
            code: oF,
            message: vF,
            fingerprint: WF
          } = jF;
          const tF = {
            atMs: Math.round(pF),
            kind: HF.slice(0, FF),
            code: oF.slice(0, FF),
            message: vF
          };
          return null !== WF && (tF.fingerprint = WF), tF
        }))
      }();
      qF.length > 0 && (oF.recentErrors = qF);
      const gF = await async function() {
        let FF;
        return await ro((async () => {
          const jF = await pF.e(37).then((() => pF(35901)));
          await ro(jF.clientHintsRead, 300), FF = jF.debugDeviceLines().slice(0, Lo.deviceLines).map((FF => FF.slice(0, Lo.deviceLineLength)))
        })().catch((FF => {
          console.warn("The player report's device lines didn't load", FF)
        })), 1500), FF
      }();
      return void 0 !== gF && (oF.deviceLines = gF), oF
    }
    var jv = pF(312),
      pv = pF(4562);
    let Hv = null,
      ov = !1,
      vv = null,
      Wv = 0;
    const tv = new Set;

    function Kv() {
      return !0 === Hv && !ov
    }

    function zv() {
      for (const jF of [...tv]) try {
        jF()
      } catch (FF) {
        console.warn("A player report listener threw", FF)
      }
    }

    function Cv() {
      return null !== vv || null !== Hv || performance.now() < Wv || (vv = (0, pv.e)(jv.o).catch((FF => (console.warn("The player reports flag couldn't be read", FF), null))).then((FF => {
        if (vv = null, null === FF) return void(Wv = performance.now() + 6e4);
        const jF = Kv();
        Hv = FF, Kv() !== jF && zv()
      }))), Kv()
    }

    function qv(FF) {
      const {
        maxAttachments: jF,
        contentTypes: pF
      } = function(FF) {
        return FF ? {
          maxAttachments: 2,
          contentTypes: Mo
        } : {
          maxAttachments: 5,
          contentTypes: To
        }
      }(FF);
      return {
        maxFiles: jF,
        contentTypes: pF,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function gv() {
      return qv(function() {
        var FF;
        const jF = null === (FF = xF.userContextManager.peekCurrentUserContext()) || void 0 === FF ? void 0 : FF.signedInAccountId();
        return void 0 === jF || null === jF
      }())
    }
    async function iv(FF, jF) {
      const pF = new Set,
        HF = new Set;
      return await Promise.all(FF.map((async FF => {
        const oF = jF[FF.index];
        void 0 === oF || HF.has(FF.index) || (HF.add(FF.index), await async function(FF, jF) {
          try {
            const pF = await fetch(FF.uploadUrl, {
                method: "PUT",
                headers: FF.headers,
                body: jF,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Vo.y)(fo.q + (0, fo.t)(jF.size))
              }),
              HF = pF.ok || 412 === pF.status;
            return HF || console.warn(`A player report attachment's upload was answered ${pF.status}`), HF
          } catch (pF) {
            return console.warn("A player report attachment didn't upload", pF instanceof Error ? pF.name : ""), !1
          }
        }(FF, oF) && pF.add(FF.index))
      }))), jF.flatMap(((FF, jF) => pF.has(jF) ? [] : [jF]))
    }

    function lv(FF) {
      if (!(FF instanceof ao.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === FF.httpCode) {
        const jF = FF.responseBody,
          pF = function(FF) {
            return "string" === typeof FF && xo.includes(FF)
          }(null === jF || void 0 === jF ? void 0 : jF.reason) ? jF.reason : "invalid";
        return "disabled" === pF ? (function() {
          const FF = Kv();
          ov = !0, FF && zv()
        }(), {
          ok: !1,
          reason: pF
        }) : "rateLimited" === pF ? {
          ok: !1,
          reason: pF
        } : {
          ok: !1,
          reason: "refused",
          refusal: pF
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

    function sv(FF) {
      return (0, xF.postJsonWithMetricsCookiesAndJsonResponse)(`${dj.clientSideServerUrls.indexUrl}/index/player-report/submit`, FF, {
        retries: 0
      })
    }
    async function Zv(FF) {
      try {
        if (!1 === Hv || ov) return {
          ok: !1,
          reason: "disabled"
        };
        const pF = {
            ...FF,
            text: FF.text.trim(),
            files: [...FF.files]
          },
          HF = function(FF, jF) {
            let {
              kind: pF,
              category: HF,
              severity: oF,
              text: vF,
              files: WF
            } = FF;
            if (!(pF in mo)) return "invalid";
            if (!mo[pF].includes(HF)) return "badCategory";
            if ("bug" === pF && (void 0 === oF || !Io.includes(oF))) return "badSeverity";
            if (vF.length < jF.minTextLength) return "textTooShort";
            if (vF.length > jF.maxTextLength) return "textTooLong";
            if (WF.length > jF.maxFiles) return "tooManyAttachments";
            for (const tF of WF) {
              if (!jF.contentTypes.includes(tF.type)) return "attachmentTypeNotAllowed";
              if (tF.size < 1) return "invalid";
              if (tF.size > jF.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(pF, gv());
        if (null !== HF) return {
          ok: !1,
          reason: "refused",
          refusal: HF
        };
        const oF = pF.files.map((FF => ({
            contentType: FF.type,
            byteLength: FF.size
          }))),
          vF = await Fv(pF.game).catch((FF => (console.warn("A player report's context couldn't be read", FF), {}))),
          WF = {
            kind: pF.kind,
            category: pF.category,
            text: pF.text,
            attachments: oF,
            context: vF
          };
        let tF;
        "bug" === pF.kind && (WF.severity = pF.severity);
        try {
          tF = await async function(FF) {
            const jF = Ao(FF);
            try {
              return await sv(jF)
            } catch (pF) {
              const HF = Ao(FF, 0);
              if (!(pF instanceof ao.e) || 413 !== pF.httpCode || JSON.stringify(HF) === JSON.stringify(jF)) throw pF;
              return await sv(HF)
            }
          }(WF)
        } catch (jF) {
          return lv(jF)
        }
        const KF = !0 === tF.attachmentsRefused,
          zF = KF ? [] : await iv(Array.isArray(tF.uploads) ? tF.uploads : [], pF.files);
        return {
          ok: !0,
          reportId: String(tF.reportId),
          attachmentsFailed: zF.length,
          attachmentsRefused: KF
        }
      } catch (pF) {
        return console.warn("A player report couldn't be sent", pF instanceof Error ? pF.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var yv = pF(1579),
      Jv = pF(4474);
    const Rv = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let Dv = Rv,
      hv = null,
      bv = 0;

    function Ov() {
      var FF;
      const jF = xF.userContextManager.peekCurrentUserContextOwner();
      return null === jF ? null : null !== (FF = jF.signedInAccountId()) && void 0 !== FF ? FF : "guest"
    }

    function Yv(FF, jF) {
      return FF.kind === jF.kind && FF.categories.bug === jF.categories.bug && FF.categories.feedback === jF.categories.feedback && FF.severity === jF.severity && FF.text === jF.text && FF.game === jF.game
    }

    function Xv() {
      const FF = Ov();
      return null !== FF && null !== hv && FF !== hv && mv(), {
        opened: Dv,
        owner: null !== FF && void 0 !== FF ? FF : hv,
        confirmedSends: bv
      }
    }

    function Qv(FF, jF) {
      Dv = function(FF) {
        let {
          categories: jF,
          text: pF,
          game: HF
        } = FF;
        return null === jF.bug && null === jF.feedback && "" === pF && "" === HF
      }(FF) ? Rv : FF, hv = null !== jF && void 0 !== jF ? jF : Ov()
    }

    function mv() {
      Dv = Rv, hv = null
    }
    const Iv = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Mv = {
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
      Tv = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Lv = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      xv = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      fv = 1048576;

    function av(FF) {
      return FF.contentTypes.some((FF => FF.startsWith("video/")))
    }

    function Vv(FF) {
      return {
        min: String(FF.minTextLength),
        max: String(FF.maxFiles),
        size: String(Math.floor(FF.maxFileBytes / fv))
      }
    }
    const Ev = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function dv(FF, jF) {
      return "attachmentTypeNotAllowed" !== FF || av(jF) ? Ev[FF] : "feedback:fileTypeImages"
    }
    var nv = pF(4651);
    const Bv = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Av(FF) {
      var jF;
      const pF = null === (jF = /\.([a-z0-9]+)$/i.exec(FF.name)) || void 0 === jF ? void 0 : jF[1].toLowerCase(),
        HF = "" === FF.type && void 0 !== pF ? Bv[pF] : void 0;
      return void 0 === HF ? FF : new File([FF], FF.name, {
        type: HF,
        lastModified: FF.lastModified
      })
    }

    function Uv(FF, jF) {
      return FF.contentTypes.some((FF => FF === jF))
    }

    function ev(FF) {
      let {
        files: jF,
        onChange: pF,
        limits: oF,
        disabled: vF
      } = FF;
      const {
        t: WF
      } = (0, KF.C)(), zF = (0, HF.useRef)(null), [qF, iF] = (0, HF.useState)(null), lF = Vv(oF);
      return (0, gF.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, gF.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, gF.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [av(oF) && WF("feedback:attachHintClips", lF), !av(oF) && WF("feedback:attachHintImages", lF)]
          }), (0, gF.jsx)("input", {
            ref: zF,
            type: "file",
            accept: oF.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: FF => {
              var HF;
              const vF = Array.from(null !== (HF = FF.target.files) && void 0 !== HF ? HF : []);
              FF.target.value = "";
              const WF = function(FF, jF, pF) {
                const HF = [...FF];
                let oF = null;
                for (const vF of jF.map(Av)) {
                  let FF = null;
                  Uv(pF, vF.type) ? 0 === vF.size ? FF = "invalid" : vF.size > pF.maxFileBytes ? FF = "attachmentTooLarge" : HF.length >= pF.maxFiles && (FF = "tooManyAttachments") : FF = "attachmentTypeNotAllowed", null === FF ? HF.push(vF) : oF ??= FF
                }
                return {
                  files: HF,
                  refusal: oF
                }
              }(jF, vF, oF);
              iF(WF.refusal), pF(WF.files)
            }
          }), (0, gF.jsx)(CF.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: vF || jF.length >= oF.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, nv.f)(zF.current)
            },
            children: WF("feedback:attach")
          })]
        }), jF.length > 0 && (0, gF.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: jF.map(((FF, HF) => {
            return (0, gF.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, gF.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: FF.name
              }), (0, gF.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (oF = FF.size, oF >= fv ? `${(oF/fv).toFixed(1)} MB` : `${Math.max(1,Math.round(oF/1024))} KB`)
              }), (0, gF.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": WF("feedback:removeFile", {
                  name: FF.name
                }),
                onClick: () => {
                  iF(null), pF(jF.filter(((FF, jF) => jF !== HF)))
                },
                children: (0, gF.jsx)(tF.e, {
                  name: "xmark"
                })
              })]
            }, `${HF}:${FF.name}`);
            var oF
          }))
        }), null !== qF && (0, gF.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: WF(dv(qF, oF), lF)
        })]
      })
    }

    function Gv(FF, jF) {
      return FF.attachmentsRefused && jF > 0 ? "feedback:sentWithoutAttachments" : FF.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Sv(FF) {
      let {
        close: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        gameState: oF
      } = (0, IF.p)(["gameState"]), vF = gv(), [WF] = (0, HF.useState)(Xv), {
        opened: tF
      } = WF, [zF, CF] = (0, HF.useState)(tF.kind), [qF, iF] = (0, HF.useState)(tF.categories), [lF, sF] = (0, HF.useState)(tF.severity), [ZF, yF] = (0, HF.useState)(tF.text), [JF, RF] = (0, HF.useState)(tF.game), [DF, bF] = (0, HF.useState)([]), [OF, YF] = (0, HF.useState)(!1), [QF, mF] = (0, HF.useState)(null), MF = (0, HF.useRef)(!0), TF = (0, HF.useRef)(!1), LF = (0, HF.useRef)(tF);
      LF.current = {
        kind: zF,
        categories: qF,
        severity: lF,
        text: ZF,
        game: JF
      }, (0, HF.useEffect)((() => () => {
        MF.current = !1, TF.current || function(FF, jF) {
          jF.confirmedSends !== bv && Yv(FF, jF.opened) || Qv(FF, jF.owner)
        }(LF.current, WF)
      }), [WF]);
      const xF = "bug" === zF,
        fF = qF[zF],
        aF = ZF.trim(),
        VF = aF.length >= vF.minTextLength,
        EF = null !== fF && VF && !OF,
        dF = "inGame" !== oF,
        nF = !(0, hF.isMobileApp)(),
        BF = Vv(vF),
        AF = async () => {
          if (null === fF || !EF) return;
          YF(!0), mF(null);
          const FF = JF.trim(),
            pF = {
              kind: zF,
              category: fF,
              ...xF ? {
                severity: lF
              } : {},
              text: aF,
              files: DF,
              ...dF && "" !== FF ? {
                game: FF
              } : {}
            },
            HF = LF.current;
          let oF;
          TF.current = !0, Qv(HF, WF.owner);
          try {
            oF = await Zv(pF)
          } catch (KF) {
            console.warn("The feedback form's report threw", KF), oF = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === oF.ok) return bv++, Yv(Dv, HF) && mv(), Dp.k.showMessage({
            translationKey: Gv(oF, DF.length)
          }), void jF();
          if (!MF.current) {
            const FF = "disabled" === oF.reason ? "feedback:disabled" : function(FF) {
              const jF = Ov();
              return Yv(Dv, FF) && (null === jF || null === hv || jF === hv)
            }(HF) ? "feedback:failedKept" : "feedback:failed";
            return void Dp.k.showMessage({
              translationKey: FF
            })
          }
          const tF = function(FF, jF) {
            switch (FF.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return dv(FF.refusal, jF);
              default:
                return "feedback:failed"
            }
          }(oF, vF);
          TF.current = !1, YF(!1), mF(tF)
        }, UF = xF ? Xo.map((FF => ({
          value: FF,
          label: pF(Mv[FF])
        }))) : Qo.map((FF => ({
          value: FF,
          label: pF(Tv[FF])
        })));
      return (0, gF.jsxs)(yv.f, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            AF()
          },
          disabled: !EF,
          loading: OF
        },
        cancel: {
          text: "feedback:close",
          onClick: jF
        },
        padStartsOn: "content",
        children: [(0, gF.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: OF,
          children: (0, gF.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, gF.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, gF.jsx)(Jv.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: pF("feedback:title"),
                options: Yo.map((FF => ({
                  value: FF,
                  label: pF(Iv[FF])
                }))),
                value: zF,
                onChange: CF,
                padTabs: "1"
              })
            }), (0, gF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, gF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: pF("feedback:type")
              }), (0, gF.jsx)(pp.e, {
                options: UF,
                value: null !== fF && void 0 !== fF ? fF : "",
                placeholder: pF("feedback:chooseType"),
                disabled: OF,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: FF => {
                  iF(xF ? {
                    ...qF,
                    bug: FF.value
                  } : {
                    ...qF,
                    feedback: FF.value
                  })
                }
              }, zF)]
            }), xF && (0, gF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, gF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: pF("feedback:howBad")
              }), (0, gF.jsx)(Jv.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: pF("feedback:howBad"),
                options: Io.map((FF => ({
                  value: FF,
                  label: pF(Lv[FF])
                }))),
                value: lF,
                onChange: sF
              })]
            }), dF && (0, gF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, gF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: pF("general:game")
              }), (0, gF.jsx)(XF.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: tF.game,
                placeholderText: pF("feedback:gamePlaceholder"),
                ariaLabel: pF("feedback:gamePlaceholder"),
                onValueChange: RF
              })]
            }), (0, gF.jsx)(XF.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: vF.maxTextLength,
              defaultValue: tF.text,
              placeholderText: pF(xv[zF]),
              ariaLabel: pF(xv[zF]),
              onValueChange: yF
            }), (0, gF.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, gF.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!VF && pF("feedback:tooShort", BF), VF && null === fF && pF("feedback:chooseTypeToSend")]
              }), (0, gF.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${ZF.length} / ${vF.maxTextLength}`
              })]
            }), nF && (0, gF.jsx)(ev, {
              files: DF,
              onChange: bF,
              limits: vF,
              disabled: OF
            }), xF && (0, gF.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: pF("feedback:playerReportNote")
            })]
          })
        }), null !== QF && (0, gF.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: pF(QF, BF)
        })]
      })
    }

    function wv() {
      const [FF, jF] = (0, HF.useState)(Cv);
      return (0, HF.useEffect)((() => {
        const FF = () => {
          jF(Cv())
        };
        return FF(), pF = FF, tv.add(pF), () => {
          tv.delete(pF)
        };
        var pF
      }), []), FF
    }

    function cv() {
      ! function() {
        try {
          Oo = bo()
        } catch (FF) {
          Oo = null, console.warn("The player report's viewport wasn't read", FF)
        }
      }(), Zj.NotificationProvider.showCustomPopup({
        body: FF => (0, gF.jsx)(Sv, {
          close: FF
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const uv = (0, HF.lazy)((() => pF.e(320).then((() => pF(43667))).then((FF => ({
        default: FF.BloxdInformation
      }))))),
      rv = (0, HF.lazy)(oo);

    function kv(FF) {
      return FF ? "general" : "account"
    }
    const Pv = new Map,
      Nv = (0, HF.memo)((function(FF) {
        let {
          show: jF,
          setBeforeResumeCallback: pF
        } = FF;
        (0, DF.c)();
        const {
          gameState: oF,
          openSettingsCategory: vF
        } = (0, IF.p)(["gameState", "openSettingsCategory"]), {
          userContext: WF
        } = (0, JF.c)(), {
          t: zF
        } = (0, KF.C)(), qF = (0, yF.e)(), iF = function() {
          if (wv()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: cv,
            padDestructive: !1
          }
        }(), lF = (0, RF.h)("minChunkAddDist"), sF = "inGame" === oF, [XF, QF] = (0, HF.useState)(kv(sF)), [mF, MF] = (0, HF.useState)(null), [xF, fF] = (0, HF.useState)([]), aF = (0, HF.useRef)(function() {
          const FF = new Date,
            jF = 6 * (FF.getMonth() + FF.getDate()) % Bj.z.length;
          return [...Bj.z, ...Bj.z].slice(jF, jF + 6)
        }()), VF = (0, HF.useRef)(null), EF = (0, HF.useRef)(null), dF = (0, gp.j)(uH.h, (0, uH.b)()), nF = Object.keys(Ho).filter((FF => {
          switch (FF) {
            case "replayViewer":
              return sF;
            case "developerTools":
              return WF.playerHasRank("developer") || !1;
            case "texturePack":
              return hF.featureFlags.settings.canChangeTexturePack;
            case "Yl":
              return hF.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return hF.featureFlags.useSocialFeatures || null !== WF.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== LF.siteUsed;
            case "controller":
              return hF.featureFlags.useControllerSupport && (dF || "controller" === XF);
            default:
              return !0
          }
        }));
        (0, gp.h)("toggleFullCoordinateOverlay", (() => {
          const FF = cp("showCoordinates") && cp("showChunkCoordinates") && cp("showFPS");
          rp("showCoordinates", !FF), rp("showChunkCoordinates", !FF), rp("showFPS", !FF), qF()
        })), (0, gp.h)("updatedChunkLoadDist", (() => {
          qF()
        })), (0, HF.useEffect)((() => {
          if (MF(null), null === IF.e.get("openSettingsCategory")) {
            const FF = (0, Wo.o)() ? Pv.get(sF) : void 0;
            QF(FF && nF.includes(FF) ? FF : kv(sF))
          }
        }), [jF]), (0, HF.useEffect)((() => {
          if (jF && EF.current) return function(FF) {
            if (zo) return () => {};
            let jF = null,
              pF = null;
            const HF = () => {
                var FF;
                null !== pF && (clearTimeout(pF), pF = null), null === (FF = jF) || void 0 === FF || FF.disconnect(), jF = null
              },
              oF = () => {
                const jF = io(FF);
                null !== jF && (zo = !0, HF(), (0, Qj.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Jo(window.location.hostname, yo(jF))
                }))
              };
            return pF = setTimeout((() => {
              pF = null, oF(), zo || (jF = new MutationObserver(oF), jF.observe(FF, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), HF
          }(EF.current)
        }), [jF]), (0, HF.useEffect)((() => {
          null !== vF && (QF(vF), Pv.set(sF, vF), IF.e.set({
            openSettingsCategory: null
          }))
        }), [vF, sF]), (0, HF.useLayoutEffect)((() => {
          VF.current && (VF.current.scrollTop = 0)
        }), [XF, jF]), (0, HF.useEffect)((() => {
          "updateLog" === XF && (0, YF.e)().then(fF)
        }), [XF]), (0, HF.useEffect)((() => {
          if ((0, Ep.P)(lF)) return;
          const [FF, jF] = (0, WH.f)(), [pF, HF] = (0, Tp.e)(lF), oF = (0, po.g)(lF[0], FF, pF), vF = (0, po.g)(lF[1], jF, HF);
          bF.gameBridge.send("setChunkAddDistance", {
            horizontal: oF,
            vertical: vF
          })
        }), [lF]);
        const BF = (0, HF.useCallback)((async () => {
          mF && (await mF(), MF(null))
        }), [mF]);

        function AF() {
          IF.e.set({
            openEverythingMenuName: null
          })
        }
        return (0, HF.useEffect)((() => {
          pF((() => BF))
        }), [BF, pF]), (0, gF.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: jF ? {} : {
            display: "none"
          },
          children: [(0, gF.jsx)(ZF, {
            columnRef: EF,
            shown: jF,
            items: nF.map((FF => {
              const jF = Ho[FF].icon;
              return {
                id: FF,
                faIcon: "string" === typeof jF ? jF : void 0,
                iconElement: "string" === typeof jF ? void 0 : (0, gF.jsx)(jF, {}),
                title: zF(Ho[FF].displayName),
                redDot: !1
              }
            })),
            link: iF,
            selectedItemId: XF,
            onClick: FF => {
              !async function(FF) {
                await BF(), QF(FF), Pv.set(sF, FF)
              }(FF)
            }
          }), (0, gF.jsxs)("div", {
            ref: VF,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === XF && (0, gF.jsx)(Nj, {
              showing: jF,
              inGame: sF
            }), "general" === XF && (0, gF.jsx)(zp, {
              inGame: sF
            }), "audio" === XF && (0, gF.jsx)(Cp, {}), "notifications" === XF && (0, gF.jsx)(Mp, {}), "graphics" === XF && (0, gF.jsx)(vH, {
              minChunkAddDist: null !== lF && void 0 !== lF ? lF : [2, 2],
              getValue: cp,
              onChange: rp,
              setApplySettingsCallback: MF
            }), "controls" === XF && (0, gF.jsx)(tH.c, {}), "crosshair" === XF && (0, gF.jsx)(wH, {
              showing: jF
            }), "controller" === XF && hF.featureFlags.useControllerSupport && (0, gF.jsx)(cH.c, {}), hF.featureFlags.settings.canChangeTexturePack && "texturePack" === XF && (0, gF.jsx)(rH.e, {
              setApplySettingsCallback: MF
            }), hF.featureFlags.settings.canUseShaderPacks && "Yl" === XF && (0, gF.jsx)(HF.Suspense, {
              fallback: null,
              children: (0, gF.jsx)(rv, {
                setApplySettingsCallback: MF
              })
            }), "updateLog" === XF && (0, gF.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, gF.jsx)("div", {
                className: "UpdateLogsContainer",
                children: xF.map(((FF, jF) => (0, gF.jsx)(OF.c, {
                  updateLog: FF,
                  index: jF,
                  close: AF
                }, jF)))
              })
            }), "information" === XF && (0, gF.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, gF.jsx)(HF.Suspense, {
                fallback: null,
                children: (0, gF.jsx)(uv, {})
              })
            }), "alternativeDomains" === XF && (0, gF.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, gF.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: zF("settingsMenu:unblockedDomainsDescription")
              }), (0, gF.jsx)("div", {
                className: "AlternativeDomainsList",
                children: aF.current.map((FF => (0, gF.jsxs)(CF.f, {
                  onClick: () => {
                    window.open(`https://${FF}`)
                  },
                  children: [(0, gF.jsx)(tF.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", FF]
                }, FF)))
              })]
            }), "replayViewer" === XF && (0, gF.jsx)(jo, {}), "developerTools" === XF && (0, gF.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, gF.jsx)(TF, {
                setApplySettingsCallback: MF
              })
            }), null !== mF && (0, gF.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, gF.jsx)(CF.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: BF,
                children: zF("general:apply")
              })
            })]
          })]
        })
      }));
    var FW = pF(3868),
      jW = pF(1784),
      pW = pF(3223),
      HW = pF(5451);
    const oW = (0, HF.lazy)((() => Promise.resolve().then((() => pF(5846))).then((FF => (FF.needGameClientAfterPaint(), (0, FW.d)((FF => FF.loadCharacterCustomisationUI()), (FF => FF.CharacterCustomisationUI))))))),
      vW = "openCustomisationTab";

    function WW(FF) {
      var jF, pF, oF;
      let {
        show: vF
      } = FF;
      const {
        userContext: WF
      } = (0, JF.c)(), tF = (0, rF.usePurchasesAllowed)(), KF = (0, HF.useRef)(null);
      var zF, CF;
      WF !== xF.NULL_USER_CONTEXT && (null === (jF = KF.current) || void 0 === jF ? void 0 : jF.whamm) !== WF.whamm && (KF.current = {
        whamm: WF.whamm,
        mountKey: (null !== (zF = null === (CF = KF.current) || void 0 === CF ? void 0 : CF.mountKey) && void 0 !== zF ? zF : -1) + 1
      });
      const [qF, iF] = (0, HF.useState)("characters");
      if ((0, gp.h)(vW, iF), !vF) return null;
      const lF = null !== (0, jW.k)(Date.now()),
        sF = WF.getOwnedCosmeticPacks(),
        yF = Bj.Sb.filter((FF => "pet" === FF || "aura" === FF || "hands" === FF ? lF || (0, pW.p)(FF).some((jF => jF !== `${FF}_none` && (0, pW.L)(FF, jF, sF))) : "cape" !== FF && "nameColour" !== FF || (0, eF.d)(WF.getPlayerRanks()) || tF)).map((FF => ({
          id: FF,
          faIcon: Bj.G[FF],
          title: Bj.J[FF],
          redDot: !1
        })));
      return (0, gF.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, gF.jsx)(ZF, {
          items: yF,
          selectedItemId: qF,
          onClick: FF => {
            iF(FF)
          }
        }), (0, gF.jsx)("div", {
          className: "MenuBody",
          children: (0, gF.jsx)(HF.Suspense, {
            fallback: (0, gF.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, gF.jsx)(QF.b, {})
            }),
            children: (0, gF.jsx)(oW, {
              selectedTab: qF,
              noWebGlFallback: KW
            }, null !== (pF = null === (oF = KF.current) || void 0 === oF ? void 0 : oF.mountKey) && void 0 !== pF ? pF : 0)
          })
        })]
      })
    }

    function tW() {
      const {
        t: FF
      } = (0, KF.C)();
      return (0, gF.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: FF((0, HW.d)((0, HW.c)()))
      })
    }
    const KW = (0, gF.jsx)(tW, {});
    var zW = pF(1681),
      CW = pF(1688),
      qW = pF(36028),
      gW = pF(5687),
      iW = pF(5e3),
      lW = pF(5106),
      sW = pF(10313),
      ZW = pF(36032),
      yW = pF(36044),
      JW = pF(2211),
      RW = pF(6171);

    function DW(FF) {
      let {
        item: jF,
        size: pF
      } = FF;
      const {
        image: HF,
        schematicId: oF,
        imageColour: vF
      } = jF;
      if (oF) return (0, gF.jsx)("div", {
        className: "ShopSchematic",
        style: pF && {
          width: `${pF.width}rem`,
          height: `${pF.height}rem`
        },
        children: (0, gF.jsx)(RW.c, {
          game: {
            schematicId: oF
          }
        })
      });
      var WF, KF, zF;
      if ((0, JW.e)(HF)) return pF ? (0, gF.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${pF.width}rem`,
          height: "0",
          minHeight: `${pF.height}rem`
        },
        children: (0, gF.jsx)(JW.c, {
          itemName: HF,
          amount: null !== (WF = jF.amount) && void 0 !== WF ? WF : 0,
          amountFontSize: pF.height / 4 + "rem",
          enchantmentTier: null === (KF = jF.enchant) || void 0 === KF ? void 0 : KF.tier
        })
      }) : (0, gF.jsx)(JW.c, {
        itemName: HF,
        amount: 0,
        enchantmentTier: null === (zF = jF.enchant) || void 0 === zF ? void 0 : zF.tier
      });
      const CF = HF.slice(-4);
      return ".jpg" === CF || ".png" === CF ? (0, gF.jsx)(hW, {
        image: HF,
        width: null === pF || void 0 === pF ? void 0 : pF.width
      }) : (0, gF.jsx)(tF.e, {
        name: HF,
        className: "SelectedItemImage",
        style: {
          color: vF
        }
      })
    }

    function hW(FF) {
      let {
        image: jF,
        width: pF
      } = FF;
      const {
        gameNameWithVariation: HF
      } = (0, op.h)("connectedGame"), oF = jF.endsWith(".jpg");
      return (0, gF.jsx)("img", {
        className: WF()({
          ShopPixelImage: !oF
        }),
        style: void 0 === pF ? void 0 : {
          width: `${oF?1.6*pF:pF}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,UF.Yb)(HF)}/${jF}`,
        alt: jF,
        draggable: !1
      })
    }
    var bW = pF(2200),
      OW = pF(1396),
      YW = pF(1912),
      XW = pF(10383),
      QW = pF(3566),
      mW = pF(3572),
      IW = pF(36049);
    const MW = [{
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

    function TW(FF) {
      for (const {
          threshold: jF,
          suffix: pF
        }
        of MW)
        if (FF >= jF) {
          const HF = FF / jF;
          return HF >= 100 ? `${Math.floor(HF)}${pF}` : HF >= 10 ? `${HF.toFixed(1).replace(/\.0$/,"")}${pF}` : `${HF.toFixed(2).replace(/\.?0+$/,"")}${pF}`
        } return String(FF)
    }
    const LW = {
        normal: "0.8em",
        big: "1em"
      },
      xW = (0, HF.memo)((function(FF) {
        let {
          item: jF,
          amount: pF = 0,
          size: HF = "normal",
          tier: oF = null
        } = FF;
        return (0, gF.jsx)("div", {
          className: WF()("SmpSlot", `SmpSlot-${HF}`),
          children: jF && (0, gF.jsx)(JW.c, {
            itemName: jF,
            amount: pF > 1 ? pF : 0,
            amountFontSize: LW[HF],
            enchantmentTier: oF
          })
        })
      }));

    function fW(FF) {
      let {
        amount: jF,
        exact: pF = !1,
        className: HF
      } = FF;
      return (0, gF.jsxs)("span", {
        className: WF()("SmpGold", HF),
        children: [(0, gF.jsx)("span", {
          className: "SmpCoin",
          children: (0, gF.jsx)(JW.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), pF ? jF.toLocaleString("en-US") : TW(jF)]
      })
    }

    function aW(FF) {
      let {
        count: jF = 5,
        grid: pF = !1
      } = FF;
      return (0, gF.jsx)("div", {
        className: pF ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: jF
        }, ((FF, jF) => (0, gF.jsxs)("div", {
          className: WF()(pF ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, gF.jsx)("div", {
            className: WF()("SmpSlot", pF ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, gF.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, gF.jsx)("b", {}), (0, gF.jsx)("small", {})]
          }), (0, gF.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, jF)))
      })
    }

    function VW(FF) {
      let {
        title: jF,
        children: pF
      } = FF;
      return (0, gF.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, gF.jsx)("b", {
          children: jF
        }), pF && (0, gF.jsx)("small", {
          children: pF
        })]
      })
    }

    function EW(FF) {
      let {
        entry: jF
      } = FF;
      return (0, gF.jsx)(VW, {
        title: (0, gF.jsx)(bW.d, {
          text: jF.item.customTitle
        }),
        children: (0, gF.jsx)(bW.d, {
          text: jF.item.description
        })
      })
    }

    function dW(FF) {
      return (0, gF.jsx)(Jv.c, {
        ...FF,
        className: WF()("SmpChoice", FF.className),
        reselectable: !0
      })
    }

    function nW() {
      return (0, gF.jsx)("span", {
        className: "SmpLoader",
        children: (0, gF.jsx)(QF.b, {})
      })
    }

    function BW(FF) {
      let {
        value: jF,
        onChange: pF,
        min: oF = 1,
        max: vF,
        step: WF = 1,
        label: tF
      } = FF;
      const KF = (0, HF.useRef)(null),
        zF = (0, HF.useRef)(jF);
      zF.current = jF;
      const [CF, qF] = (0, HF.useState)(null), iF = FF => Math.max(oF, Math.min(vF, Math.floor(FF))), lF = FF => {
        const jF = zF.current,
          HF = "function" === typeof WF ? WF(jF, FF) : WF,
          oF = iF(jF + HF * FF);
        zF.current = oF, pF(oF)
      };
      (0, HF.useEffect)((() => {
        if (null === CF) return;
        let FF;
        const jF = () => {
            qF(null)
          },
          pF = setTimeout((() => {
            FF = setInterval((() => {
              lF(CF);
              const FF = zF.current;
              (CF > 0 ? FF >= vF : FF <= oF) && jF()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", jF), window.addEventListener("pointercancel", jF), window.addEventListener("blur", jF), () => {
          clearTimeout(pF), clearInterval(FF), window.removeEventListener("pointerup", jF), window.removeEventListener("pointercancel", jF), window.removeEventListener("blur", jF)
        }
      }), [CF]), (0, HF.useEffect)((() => {
        const FF = KF.current;
        FF && document.activeElement !== FF && FF.value !== String(jF) && (FF.value = String(jF))
      }), [jF]), (0, HF.useEffect)((() => {
        const FF = KF.current;
        if (!FF) return;
        const jF = () => {
          FF.value = String(zF.current)
        };
        return FF.addEventListener("blur", jF), () => {
          FF.removeEventListener("blur", jF)
        }
      }), []);
      const sF = FF => (0, gF.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${FF>0?"More":"Less"} ${tF}`,
        disabled: FF > 0 ? jF >= vF : jF <= oF,
        onPointerDown: jF => {
          0 === jF.button && (lF(FF), qF(FF))
        },
        onKeyDown: jF => {
          "Enter" !== jF.key && " " !== jF.key || lF(FF)
        },
        onContextMenu: FF => {
          FF.preventDefault()
        },
        children: FF > 0 ? "+" : "\u2212"
      });
      return (0, gF.jsxs)("div", {
        className: "SmpStepper",
        children: [sF(-1), (0, gF.jsx)(XF.e, {
          className: "SmpStepperInput",
          domRef: KF,
          defaultValue: String(jF),
          ariaLabel: tF,
          type: "text",
          blurOnEnter: !0,
          onValueChange: FF => {
            const jF = FF.replace(/[^\d]/g, "");
            KF.current && jF !== FF && (KF.current.value = jF), "" !== jF && pF(iF(Number(jF)))
          }
        }), sF(1)]
      })
    }

    function AW(FF) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, FF))) - 1))
    }
    var UW = pF(36058),
      eW = pF(1371);
    const GW = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    eW.u, UF.Uc.length;
    new Map;
    var SW = pF(4842);

    function wW(FF, jF) {
      var pF;
      return jF && (null === (pF = FF[jF]) || void 0 === pF ? void 0 : pF.smp) || null
    }

    function cW(FF, jF) {
      const pF = [];
      for (const oF of (0, IW.i)(FF)) {
        var HF;
        const vF = FF[oF];
        (null === (HF = vF.smp) || void 0 === HF ? void 0 : HF.kind) === jF && pF.push({
          key: oF,
          item: vF,
          meta: vF.smp
        })
      }
      return pF
    }

    function uW(FF, jF) {
      var pF;
      return null !== (pF = cW(FF, jF)[0]) && void 0 !== pF ? pF : null
    }
    const rW = "50% 0% 50% 0%",
      kW = [{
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

    function PW(FF) {
      const jF = FF - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: pF,
          suffix: HF
        }
        of kW)
        if (jF >= pF) return `${Math.floor(jF/pF)}${HF}`;
      return "<1s"
    }

    function NW(FF) {
      const jF = FF.map(sW.h),
        pF = [];
      return jF.forEach(((FF, HF) => {
        const oF = function(FF) {
            const jF = FF.match(/\d+/);
            return jF ? Number(jF[0]) : 0
          }(FF),
          vF = HF === jF.length - 1;
        (vF || 1 === oF || 10 === oF || 100 === oF) && pF.push({
          label: FF,
          quantity: oF,
          isAll: vF
        })
      })), pF
    }
    let Ft = null;

    function jt(FF, jF) {
      const pF = jF.trim().toLowerCase();
      if (!pF) return [];
      const HF = FF => {
          if (FF === pF) return 0;
          if (FF.startsWith(pF)) return 1;
          const jF = FF.indexOf(pF);
          return -1 === jF ? -1 : 2 + jF
        },
        oF = [];
      for (const tF of FF) {
        const FF = [HF(tF.lowerLabel), HF(tF.lowerName)].filter((FF => -1 !== FF));
        FF.length && oF.push({
          item: tF,
          rank: Math.min(...FF)
        })
      }
      if (oF.length > 0) return oF.sort(((FF, jF) => FF.rank - jF.rank)).map((FF => FF.item));
      const vF = [...pF],
        WF = FF => {
          let jF = 0;
          for (const pF of vF) {
            if (jF = FF.indexOf(pF, jF), -1 === jF) return !1;
            jF++
          }
          return !0
        };
      return FF.filter((FF => WF(FF.lowerLabel) || WF(FF.lowerName)))
    }

    function pt(FF, jF) {
      var pF;
      return null !== (pF = null === FF || void 0 === FF ? void 0 : FF[jF]) && void 0 !== pF ? pF : jF
    }

    function Ht(FF, jF) {
      const pF = FF.userInput;
      return void 0 !== jF && "dropdown" === (null === pF || void 0 === pF ? void 0 : pF.type) && pF.dropdownOptions.map(sW.h).includes(jF) ? jF : function(FF) {
        const jF = FF.userInput;
        if ("dropdown" !== (null === jF || void 0 === jF ? void 0 : jF.type) || 0 === jF.dropdownOptions.length) return null;
        const pF = jF.dropdownOptions.map(sW.h);
        return jF.initialValue && pF.includes(jF.initialValue) ? jF.initialValue : pF[pF.length - 1]
      }(FF)
    }

    function ot(FF) {
      return void 0 === FF ? "" : JSON.stringify(FF)
    }
    const vt = (0, HF.createContext)(null);

    function Wt() {
      return (0, HF.useContext)(vt)
    }
    var tt = pF(3950);
    const Kt = (0, HF.memo)((function(FF) {
        let {
          name: jF,
          label: pF,
          onPick: HF
        } = FF;
        return (0, gF.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: pF,
          onClick: () => {
            HF(jF)
          },
          children: [(0, gF.jsx)(xW, {
            item: jF,
            size: "big"
          }), (0, gF.jsx)("span", {
            children: pF
          })]
        })
      })),
      zt = (0, HF.memo)((function(FF) {
        let {
          items: jF,
          query: pF,
          onPick: oF
        } = FF;
        const {
          t: vF
        } = (0, KF.C)(), [WF, tF] = (0, HF.useState)(new Set), zF = (0, HF.useMemo)((() => function(FF) {
          const jF = new Map;
          for (const pF of FF) {
            let FF = jF.get(pF.category);
            FF || (FF = [], jF.set(pF.category, FF)), FF.push(pF)
          }
          return [...GW, "other"].filter((FF => jF.has(FF))).map((FF => ({
            category: FF,
            items: jF.get(FF)
          })))
        }(jF)), [jF]), CF = (0, HF.useMemo)((() => jt(jF, pF).slice(0, 60)), [jF, pF]);
        return pF.trim() ? 0 === CF.length ? (0, gF.jsx)(VW, {
          title: vF("smpShop:noItemsFound", {
            query: pF.trim()
          }),
          children: vF("smpShop:tryShorterName")
        }) : (0, gF.jsx)(tt.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: rW,
          observerUpdateDeps: [pF],
          children: CF.map((FF => (0, gF.jsx)(Kt, {
            name: FF.name,
            label: FF.label,
            onPick: oF
          }, FF.name)))
        }) : (0, gF.jsx)(gF.Fragment, {
          children: zF.map((FF => {
            let {
              category: jF,
              items: pF
            } = FF;
            const HF = WF.has(jF) || pF.length <= 48,
              KF = HF ? pF : pF.slice(0, 48);
            return (0, gF.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, gF.jsxs)("h4", {
                children: [vF("other" === jF ? "smpShop:otherItems" : `creativeInventory:${jF}`), !HF && (0, gF.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    tF(new Set([...WF, jF]))
                  },
                  children: vF("smpShop:showAll", {
                    count: pF.length
                  })
                })]
              }), (0, gF.jsx)(tt.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: rW,
                observerUpdateDeps: [HF],
                children: KF.map((FF => (0, gF.jsx)(Kt, {
                  name: FF.name,
                  label: FF.label,
                  onPick: oF
                }, FF.name)))
              })]
            }, jF)
          }))
        })
      }));

    function Ct(FF, jF) {
      const {
        searched: pF,
        shown: oF,
        searchFor: vF,
        loading: WF
      } = function(FF, jF) {
        var pF;
        const oF = Wt(),
          [vF, WF] = (0, HF.useState)(void 0),
          tF = (0, HF.useRef)(void 0),
          KF = (0, HF.useRef)(0),
          zF = (0, HF.useRef)(void 0),
          CF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.meta.item) && void 0 !== pF ? pF : null,
          qF = !!FF && oF.isPending(FF.key);
        (0, HF.useEffect)((() => {
          if (!FF || qF || !jF || void 0 === vF || vF === CF) return;
          const pF = vF === tF.current && oF.gaveUpAt(FF.key) > KF.current && zF.current !== vF;
          (vF !== tF.current || pF) && oF.act(FF.key, null !== vF && void 0 !== vF ? vF : "*", pF) && (pF && (zF.current = vF), tF.current = vF, KF.current = Date.now())
        }), [FF, qF, jF, vF, CF, oF]);
        const gF = (0, HF.useCallback)((FF => {
            tF.current = void 0, zF.current = void 0, WF(FF)
          }), []),
          iF = void 0 !== vF && vF !== CF && (qF || tF.current !== vF);
        return {
          searched: CF,
          shown: iF ? vF : CF,
          searchFor: gF,
          loading: iF || qF || null !== CF && !jF
        }
      }(FF, jF), tF = (0, HF.useMemo)((() => function() {
        var FF;
        let jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const oF = `${(0,SW.j)()}\x1f${jF.join("\x1e")}\x1f${pF.join("\x1e")}\x1f${JSON.stringify(HF)}`;
        if ((null === (FF = Ft) || void 0 === FF ? void 0 : FF.key) === oF) return Ft.items;
        const vF = new Set(pF),
          WF = new Set,
          tF = [],
          KF = (FF, jF) => {
            var pF;
            if (!FF || WF.has(FF) || vF.has(FF)) return;
            WF.add(FF);
            const oF = null !== (pF = HF[FF]) && void 0 !== pF ? pF : FF;
            tF.push({
              name: FF,
              label: oF,
              lowerLabel: oF.toLowerCase(),
              lowerName: FF.toLowerCase(),
              category: jF
            })
          };
        for (const CF of (0, UW.creativeItemIds)()) {
          var zF;
          (0, UW.itemIsDisabled)(CF, !0, !0, !1) || (0, UW.showOnlyInCreativeSearch)(CF) || KF((0, SW.g)(CF), null !== (zF = (0, UW.creativeCategoryOf)(CF)) && void 0 !== zF ? zF : "other")
        }
        for (const CF of jF) KF(CF, "other");
        return Ft = {
          key: oF,
          items: tF
        }, tF
      }(null === FF || void 0 === FF ? void 0 : FF.meta.extra, null === FF || void 0 === FF ? void 0 : FF.meta.excluded, null === FF || void 0 === FF ? void 0 : FF.meta.names)), [null === FF || void 0 === FF ? void 0 : FF.meta.extra, null === FF || void 0 === FF ? void 0 : FF.meta.excluded, null === FF || void 0 === FF ? void 0 : FF.meta.names]), [KF, zF] = (0, HF.useState)(""), [CF, qF] = (0, HF.useState)(0), [gF, iF] = (0, HF.useState)("recent"), lF = (0, HF.useCallback)((FF => {
        zF(""), qF((FF => FF + 1)), vF(FF)
      }), [vF]), sF = "browse" === gF || "" !== KF.trim();
      return {
        searched: pF,
        shown: oF,
        searchFor: vF,
        loading: WF,
        catalogue: tF,
        names: null === FF || void 0 === FF ? void 0 : FF.meta.names,
        query: KF,
        setQuery: zF,
        searchBoxKey: CF,
        pickItem: lF,
        setView: iF,
        browsing: sF
      }
    }

    function qt(FF) {
      let {
        browser: jF,
        children: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)(), oF = Wt();
      return (0, gF.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, gF.jsx)("div", {
          className: "SmpSearch",
          children: (0, gF.jsx)(XF.e, {
            className: "SmpSearchInput",
            placeholderText: HF("smpShop:searchPlaceholder"),
            defaultValue: jF.query,
            onValueChange: FF => {
              jF.setQuery(FF), jF.searched && FF.trim() && jF.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const FF = jt(jF.catalogue, jF.query)[0];
              FF ? jF.pickItem(FF.name) : jF.query.trim() && oF.notify(HF("smpShop:noItemsFound", {
                query: jF.query.trim()
              }))
            }
          }, jF.searchBoxKey)
        }), pF]
      })
    }

    function gt(FF) {
      let {
        browser: jF,
        recentLabel: pF,
        children: HF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)();
      return (0, gF.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, gF.jsx)(dW, {
          options: [{
            value: "recent",
            label: pF
          }, {
            value: "browse",
            label: oF("smpShop:browseItems")
          }],
          value: jF.browsing ? "browse" : "recent",
          onChange: jF.setView,
          ariaLabel: oF("smpShop:show")
        }), !jF.browsing && HF]
      })
    }

    function it(FF) {
      let {
        item: jF,
        names: pF,
        summary: HF,
        onBack: oF,
        children: vF
      } = FF;
      const {
        t: WF
      } = (0, KF.C)();
      return (0, gF.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, gF.jsx)(CF.c, {
          className: "SmpBackButton",
          onClick: oF,
          children: WF("general:back")
        }), (0, gF.jsx)(xW, {
          item: jF,
          size: "big"
        }), (0, gF.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, gF.jsx)("b", {
            children: pt(pF, jF)
          }), HF && (0, gF.jsx)("small", {
            children: HF
          })]
        }), vF]
      })
    }

    function lt(FF) {
      let {
        browser: jF,
        className: pF,
        action: HF,
        above: oF,
        list: vF,
        summary: tF,
        recentLabel: KF,
        listControls: zF,
        onBack: CF
      } = FF;
      return (0, gF.jsxs)("div", {
        className: WF()("SmpScreen", pF),
        children: [(0, gF.jsx)(qt, {
          browser: jF,
          children: HF
        }), jF.shown && (0, gF.jsx)(it, {
          item: jF.shown,
          names: jF.names,
          summary: !jF.loading && tF,
          onBack: () => {
            null === CF || void 0 === CF || CF(), jF.searchFor(null)
          },
          children: zF
        }), oF, jF.shown ? vF : (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(gt, {
            browser: jF,
            recentLabel: KF,
            children: zF
          }), jF.browsing ? (0, gF.jsx)(zt, {
            items: jF.catalogue,
            query: jF.query,
            onPick: jF.pickItem
          }) : vF]
        })]
      })
    }

    function st(FF, jF) {
      const pF = FF.map((FF => {
        let {
          meta: jF
        } = FF;
        return jF.pricePerItem
      }));
      return "min" === jF ? Math.min(...pF) : Math.max(...pF)
    }
    var Zt = pF(7928);
    const yt = (0, HF.memo)((function(FF) {
      var jF;
      const {
        t: pF
      } = (0, KF.C)(), HF = null === FF.seller, oF = FF.quantity * FF.pricePerItem;
      return (0, gF.jsxs)("div", {
        className: FF.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, gF.jsx)(xW, {
          item: FF.item,
          amount: FF.quantity,
          size: FF.grid ? "big" : "normal",
          tier: FF.tier
        }), (0, gF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, gF.jsx)("b", {
            children: (0, gF.jsx)(bW.d, {
              text: null !== (jF = FF.title) && void 0 !== jF ? jF : `${FF.quantity}x ${FF.item}`
            })
          }), (0, gF.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, gF.jsx)("span", {
              children: HF ? pF("smpShop:you") : (0, gF.jsx)(bW.d, {
                text: [{
                  entityName: FF.seller
                }]
              })
            }), (0, gF.jsx)("span", {
              children: pF("smpShop:timeLeft", {
                time: PW(FF.expiresAt)
              })
            })]
          })]
        }), (0, gF.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, gF.jsx)(fW, {
            amount: FF.pricePerItem
          }), (0, gF.jsx)("small", {
            children: pF("smpShop:each")
          })]
        }), (0, gF.jsx)(CF.f, {
          className: "SmpBuyButton",
          disabled: HF || !FF.canAfford && !FF.busy,
          loading: FF.busy,
          onClick: () => {
            FF.onBuy(FF.itemKey)
          },
          children: HF ? pF("smpShop:yours") : (0, gF.jsx)(fW, {
            amount: oF
          })
        })]
      })
    }));

    function Jt(FF) {
      let {
        view: jF,
        onChange: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return (0, gF.jsx)(Jv.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: HF("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, gF.jsx)(tF.e, {
            name: "list"
          }),
          ariaLabel: HF("smpShop:listView")
        }, {
          value: "grid",
          label: (0, gF.jsx)(tF.e, {
            name: "grid-2"
          }),
          ariaLabel: HF("smpShop:gridView")
        }],
        value: jF,
        onChange: pF
      })
    }

    function Rt(FF) {
      let {
        entries: jF,
        view: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)(), oF = Wt(), vF = "grid" === pF;
      return (0, gF.jsxs)(gF.Fragment, {
        children: [!vF && (0, gF.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, gF.jsx)("span", {}), (0, gF.jsx)("span", {
            children: HF("smpShop:columnItem")
          }), (0, gF.jsx)("span", {
            children: HF("smpShop:columnPriceEach")
          }), (0, gF.jsx)("span", {
            children: HF("smpShop:columnTotal")
          })]
        }), (0, gF.jsx)(tt.b, {
          lazyLoadedClassName: vF ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: rW,
          observerUpdateDeps: [jF.length],
          children: jF.map((FF => {
            var jF, pF;
            let {
              key: HF,
              item: WF,
              meta: tF
            } = FF;
            const KF = tF.quantity * tF.pricePerItem;
            return (0, gF.jsx)(yt, {
              itemKey: HF,
              item: tF.item,
              title: WF.customTitle,
              quantity: tF.quantity,
              pricePerItem: tF.pricePerItem,
              seller: tF.seller,
              expiresAt: tF.expiresAt,
              tier: null !== (jF = null === (pF = WF.enchant) || void 0 === pF ? void 0 : pF.tier) && void 0 !== jF ? jF : null,
              busy: oF.isPending(HF) || null !== tF.seller && !1 === WF.canBuy,
              canAfford: oF.canAfford(WF, KF),
              grid: vF,
              onBuy: oF.act
            }, HF)
          }))
        }, pF)]
      })
    }
    const Dt = [1, 10, 100],
      ht = [1, 10, 100, 999];

    function bt(FF) {
      var jF, pF, oF, vF, zF, qF, iF, lF, sF, ZF;
      const {
        t: yF
      } = (0, KF.C)(), JF = Wt(), {
        creator: RF,
        mode: DF
      } = FF, [hF, bF] = (0, HF.useState)(null !== (jF = null === RF || void 0 === RF ? void 0 : RF.meta.item) && void 0 !== jF ? jF : null), [OF, YF] = (0, HF.useState)(1), [QF, mF] = (0, HF.useState)(0), [IF, MF] = (0, HF.useState)(""), [TF, LF] = (0, HF.useState)(0), xF = (0, HF.useRef)(hF), fF = (0, HF.useRef)(!1), [aF, VF] = (0, HF.useState)(!1), EF = null !== (pF = null === RF || void 0 === RF ? void 0 : RF.meta.item) && void 0 !== pF ? pF : null, dF = null !== (oF = null === RF || void 0 === RF ? void 0 : RF.meta.owned) && void 0 !== oF ? oF : 0;
      (0, HF.useEffect)((() => {
        FF.searching || null === EF || EF === xF.current || (xF.current = EF, fF.current = !1, bF(EF), mF(0), YF("list" === DF ? Math.max(1, dF) : 1))
      }), [EF, FF.searching]);
      const nF = !!RF && !!hF && RF.meta.item === hF,
        BF = nF ? RF.meta.owned : null !== (vF = null === (zF = FF.inventory) || void 0 === zF || null === (qF = zF.find((FF => FF.item === hF))) || void 0 === qF ? void 0 : qF.quantity) && void 0 !== vF ? vF : 0,
        AF = "list" === DF ? Math.max(1, BF) : 45954,
        UF = null !== (iF = FF.prices[0]) && void 0 !== iF ? iF : null,
        eF = FF.prices.length ? Math.round(FF.prices.reduce(((FF, jF) => FF + jF), 0) / FF.prices.length) : null,
        GF = null === (lF = FF.inventory) || void 0 === lF || null === (sF = lF.find((FF => FF.item === hF))) || void 0 === sF ? void 0 : sF.sellPrice;
      (0, HF.useEffect)((() => {
        var FF;
        nF && (YF((FF => "list" === DF ? Math.min(Math.max(1, FF), Math.max(1, BF)) : FF)), fF.current || mF(null !== (FF = null !== UF && void 0 !== UF ? UF : eF) && void 0 !== FF ? FF : Math.max(1, null !== GF && void 0 !== GF ? GF : 1)))
      }), [nF, BF, hF, UF, eF]);
      const SF = FF => {
          fF.current = !0, mF(FF)
        },
        wF = jF => {
          var pF, HF, oF;
          xF.current = jF, fF.current = !1, VF(!1), MF(""), LF((FF => FF + 1)), bF(jF), mF(0), YF("list" === DF && null !== (pF = null === (HF = FF.inventory) || void 0 === HF || null === (oF = HF.find((FF => FF.item === jF))) || void 0 === oF ? void 0 : oF.quantity) && void 0 !== pF ? pF : 1), (null === RF || void 0 === RF ? void 0 : RF.meta.item) !== jF && FF.onPickItem(jF)
        },
        cF = OF * QF,
        uF = "list" === DF && null !== RF && void 0 !== RF && RF.meta.fee ? function(FF, jF) {
          const pF = Math.max(0, jF - FF.taxFreeAllowance);
          return Math.ceil(Math.round(pF * FF.rate * 1e6) / 1e6)
        }(RF.meta.fee, cF) : 0,
        rF = !!RF && JF.isPending(RF.key),
        kF = nF && !FF.searching && OF >= 1 && QF >= 1 && ("order" === DF || BF >= OF) && !rF,
        PF = !!hF && !nF && !FF.searching && OF >= 1 && QF >= 1,
        NF = () => {
          kF ? JF.act(RF.key, `${OF}|${QF}`) : PF && (FF.onPickItem(hF), VF(!0))
        };
      (0, HF.useEffect)((() => {
        aF && nF && !FF.searching && (VF(!1), NF())
      }), [aF, nF, FF.searching]);
      const Fj = !!hF && !nF && (FF.searching || aF),
        jj = hF ? pt(FF.names, hF) : "",
        pj = (0, HF.useMemo)((() => jt(FF.catalogue, IF).slice(0, 8)), [FF.catalogue, IF]),
        Hj = ("list" === DF ? Dt.filter((FF => FF < BF)) : ht).map((FF => ({
          value: FF,
          label: String(FF)
        })));
      "list" === DF && BF > 0 && Hj.push({
        value: BF,
        label: yF("smpShop:all", {
          count: BF
        })
      });
      const oj = [];
      return null !== UF && (UF > 1 && oj.push({
        value: UF - 1,
        label: yF("smpShop:undercut", {
          price: TW(UF - 1)
        })
      }), oj.push({
        value: UF,
        label: yF("smpShop:lowest", {
          price: TW(UF)
        })
      })), null !== eF && eF !== UF && oj.push({
        value: eF,
        label: yF("smpShop:average", {
          price: TW(eF)
        })
      }), (0, gF.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, gF.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, gF.jsx)("b", {
            children: yF("list" === DF ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, gF.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": yF("smpShop:close"),
            onClick: FF.onClose,
            children: (0, gF.jsx)(tF.e, {
              name: "xmark"
            })
          })]
        }), "list" === DF && (0, gF.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (ZF = FF.inventory) && void 0 !== ZF && ZF.length ? FF.inventory.map((FF => {
            let {
              item: jF,
              quantity: pF
            } = FF;
            return (0, gF.jsx)("button", {
              type: "button",
              title: jF,
              className: WF()("SmpPickerSlot", {
                SmpPickerSlotOn: jF === hF
              }),
              onClick: () => {
                wF(jF)
              },
              children: (0, gF.jsx)(xW, {
                item: jF,
                amount: pF
              })
            }, jF)
          })) : (0, gF.jsx)("span", {
            className: "SmpMuted",
            children: yF("smpShop:nothingToList")
          })
        }), ("list" === DF || !hF) && (0, gF.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, gF.jsx)(XF.e, {
            className: "SmpSearchInput",
            placeholderText: yF("list" === DF ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: IF,
            onValueChange: MF,
            blurOnEnter: !0,
            onEnter: () => {
              pj[0] && wF(pj[0].name)
            }
          }, TF), pj.length > 0 && (0, gF.jsx)("div", {
            className: "SmpPicker",
            children: pj.map((FF => {
              let {
                name: jF
              } = FF;
              return (0, gF.jsx)("button", {
                type: "button",
                title: jF,
                className: WF()("SmpPickerSlot", {
                  SmpPickerSlotOn: jF === hF
                }),
                onClick: () => {
                  wF(jF)
                },
                children: (0, gF.jsx)(xW, {
                  item: jF
                })
              }, jF)
            }))
          })]
        }), hF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsxs)("div", {
            className: "SmpPickedName",
            children: [jj, Fj && (0, gF.jsx)(nW, {})]
          }), (0, gF.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, gF.jsxs)("div", {
              className: "SmpField",
              children: [(0, gF.jsxs)("span", {
                children: [yF("smpShop:quantity"), "list" === DF && nF && (0, gF.jsx)("small", {
                  children: yF("smpShop:youHave", {
                    count: BF
                  })
                })]
              }), (0, gF.jsx)(BW, {
                value: OF,
                onChange: YF,
                max: AF,
                label: yF("smpShop:quantity")
              }), (0, gF.jsx)(dW, {
                options: Hj,
                value: OF,
                onChange: YF,
                ariaLabel: yF("smpShop:quantity")
              })]
            }), (0, gF.jsxs)("div", {
              className: "SmpField",
              children: [(0, gF.jsx)("span", {
                children: yF("smpShop:pricePerItem")
              }), (0, gF.jsx)(BW, {
                value: Math.max(1, QF),
                onChange: SF,
                max: 9999999,
                step: AW,
                label: yF("smpShop:pricePerItem")
              }), (0, gF.jsx)(dW, {
                options: oj,
                value: QF,
                onChange: SF,
                ariaLabel: yF("smpShop:pricePerItem")
              })]
            })]
          }), "list" === DF && (0, gF.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, gF.jsxs)("span", {
              children: [yF("smpShop:youGet"), " ", (0, gF.jsx)(fW, {
                amount: Math.max(0, cF - uF),
                exact: !0
              })]
            }), (0, gF.jsx)("small", {
              children: uF > 0 ? yF("smpShop:listingFee", {
                fee: uF.toLocaleString("en-US")
              }) : yF("smpShop:listingRules")
            })]
          }), (0, gF.jsx)(CF.o, {
            className: "SmpSubmit",
            disabled: !kF && !PF && !rF,
            loading: rF || Fj || nF && FF.searching,
            onClick: NF,
            children: "list" === DF ? yF("smpShop:listButton", {
              count: OF,
              item: jj
            }) : (0, gF.jsxs)(gF.Fragment, {
              children: [yF("smpShop:orderButton", {
                count: OF,
                item: jj
              }), " ", QF >= 1 && (0, gF.jsx)(fW, {
                amount: cF
              })]
            })
          })]
        })]
      })
    }

    function Ot() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), pF = Wt(), oF = null === (FF = pF.shopInfo[pF.categoryKey]) || void 0 === FF ? void 0 : FF.items, vF = uW(oF, "search"), WF = uW(oF, "creator"), tF = cW(oF, "enchantedCreator"), zF = cW(oF, "listing"), qF = uW(oF, "empty"), iF = Ct(vF, zF.length > 0 || null !== qF), {
        searched: lF,
        shown: sF,
        loading: ZF
      } = iF, [yF, JF] = (0, HF.useState)(!1), [RF, DF] = function() {
        const [FF, jF] = (0, Zt.e)("smpMarketView", "list");
        return ["grid" === FF ? "grid" : "list", jF]
      }(), hF = "grid" === RF, bF = (0, HF.useMemo)((() => zF.filter((FF => {
        let {
          meta: jF
        } = FF;
        return null !== jF.seller && jF.item === lF
      })).map((FF => {
        let {
          meta: jF
        } = FF;
        return jF.pricePerItem
      })).sort(((FF, jF) => FF - jF))), [zF, lF]), OF = (0, HF.useMemo)((() => {
        const FF = new Set(iF.catalogue.map((FF => {
          let {
            name: jF
          } = FF;
          return jF
        })));
        return function(FF) {
          for (const jF in FF)
            if ("sell" === FF[jF].smp) return cW(FF[jF].items, "sell").filter((FF => {
              let {
                item: jF
              } = FF;
              return !jF.enchant
            })).map((FF => {
              let {
                meta: jF
              } = FF;
              return {
                item: jF.item,
                quantity: jF.quantity,
                sellPrice: jF.pricePerItem
              }
            }));
          return []
        }(pF.shopInfo).filter((jF => {
          let {
            item: pF
          } = jF;
          return FF.has(pF)
        }))
      }), [pF.shopInfo, iF.catalogue]);
      return (0, gF.jsx)(lt, {
        browser: iF,
        className: "SmpMarketTab",
        recentLabel: jF("smpShop:recentlyListed"),
        action: (0, gF.jsx)(CF.o, {
          className: "SmpSellButton",
          onClick: () => {
            JF((FF => !FF))
          },
          children: jF("smpShop:sell")
        }),
        above: yF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(bt, {
            mode: "list",
            creator: WF,
            inventory: OF,
            catalogue: iF.catalogue,
            names: iF.names,
            searching: ZF,
            prices: bF,
            onPickItem: iF.searchFor,
            onClose: () => {
              JF(!1)
            }
          }), tF.length > 0 && (0, gF.jsx)(Yt, {
            entries: tF
          })]
        }),
        listControls: (0, gF.jsx)(Jt, {
          view: RF,
          onChange: DF
        }),
        summary: sF && (zF.length > 0 ? jF(1 === zF.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: zF.length,
          price: TW(st(zF, "min"))
        }) : jF("smpShop:noOneSelling", {
          item: pt(iF.names, sF)
        })),
        list: ZF ? (0, gF.jsx)(aW, {
          grid: hF
        }) : zF.length > 0 ? (0, gF.jsx)(Rt, {
          entries: zF,
          view: RF
        }) : qF ? (0, gF.jsx)(EW, {
          entry: qF
        }) : (0, gF.jsx)(aW, {
          count: 3,
          grid: hF
        })
      })
    }

    function Yt(FF) {
      let {
        entries: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), oF = Wt(), [vF, WF] = (0, HF.useState)({});
      return (0, gF.jsx)("div", {
        className: "SmpList",
        children: jF.map((FF => {
          var jF, HF, tF;
          let {
            key: KF,
            item: zF,
            meta: qF
          } = FF;
          const iF = null !== (jF = vF[KF]) && void 0 !== jF ? jF : 1;
          return (0, gF.jsxs)("div", {
            className: "SmpRow",
            children: [(0, gF.jsx)(xW, {
              item: qF.item,
              amount: qF.quantity,
              tier: null !== (HF = null === (tF = zF.enchant) || void 0 === tF ? void 0 : tF.tier) && void 0 !== HF ? HF : null
            }), (0, gF.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, gF.jsx)("b", {
                children: (0, gF.jsx)(bW.d, {
                  text: zF.customTitle
                })
              }), (0, gF.jsx)("small", {
                children: pF("smpShop:enchantedListing")
              })]
            }), (0, gF.jsx)(BW, {
              value: iF,
              onChange: FF => {
                WF({
                  ...vF,
                  [KF]: FF
                })
              },
              max: 9999999,
              step: AW,
              label: pF("smpShop:pricePerItem")
            }), (0, gF.jsxs)(CF.o, {
              loading: oF.isPending(KF),
              onClick: () => {
                oF.act(KF, String(iF))
              },
              children: [pF("smpShop:list"), " ", (0, gF.jsx)(fW, {
                amount: iF
              })]
            })]
          }, KF)
        }))
      })
    }
    const Xt = (0, HF.memo)((function(FF) {
      let {
        itemKey: jF,
        item: pF,
        quantity: HF,
        pricePerItem: oF,
        tier: vF,
        selected: tF,
        onSelect: KF
      } = FF;
      return (0, gF.jsxs)("button", {
        type: "button",
        className: WF()("SmpInventorySlot", {
          SmpInventorySlotOn: tF
        }),
        title: pF,
        onClick: () => {
          KF(jF)
        },
        children: [(0, gF.jsx)(xW, {
          item: pF,
          amount: HF,
          tier: vF
        }), (0, gF.jsx)(fW, {
          amount: oF
        })]
      })
    }));

    function Qt() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), pF = Wt(), oF = null === (FF = pF.shopInfo[pF.categoryKey]) || void 0 === FF ? void 0 : FF.items, vF = cW(oF, "sell"), tF = uW(oF, "empty"), [zF, CF] = (0, HF.useState)(null), [qF, iF] = (0, HF.useState)({}), lF = vF.find((FF => {
        let {
          key: jF
        } = FF;
        return jF === zF
      }));
      return 0 === vF.length ? (0, gF.jsx)("div", {
        className: "SmpScreen",
        children: (0, gF.jsx)(VW, {
          title: tF ? (0, gF.jsx)(bW.d, {
            text: tF.item.customTitle
          }) : jF("smpShop:nothingToSell"),
          children: tF && (0, gF.jsx)(bW.d, {
            text: tF.item.description
          })
        })
      }) : (0, gF.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, gF.jsx)("div", {
          className: "SmpInventoryGrid",
          children: vF.map((FF => {
            var jF, pF;
            let {
              key: HF,
              item: oF,
              meta: vF
            } = FF;
            return (0, gF.jsx)(Xt, {
              itemKey: HF,
              item: vF.item,
              quantity: vF.quantity,
              pricePerItem: vF.pricePerItem,
              tier: null !== (jF = null === (pF = oF.enchant) || void 0 === pF ? void 0 : pF.tier) && void 0 !== jF ? jF : null,
              selected: HF === zF,
              onSelect: CF
            }, HF)
          }))
        }), (0, gF.jsx)("div", {
          className: WF()("SmpSellBar", {
            SmpSellBarIdle: !lF
          }),
          children: lF ? (0, gF.jsx)(mt, {
            entry: lF,
            choice: Ht(lF.item, qF[lF.key]),
            onChoose: FF => {
              iF({
                ...qF,
                [lF.key]: FF
              })
            }
          }) : (0, gF.jsx)("span", {
            className: "SmpMuted",
            children: jF("smpShop:tapToSell")
          })
        })]
      })
    }

    function mt(FF) {
      var jF, pF, HF, oF;
      let {
        entry: vF,
        choice: WF,
        onChoose: tF
      } = FF;
      const {
        t: zF
      } = (0, KF.C)(), qF = Wt(), {
        key: iF,
        item: lF,
        meta: sF
      } = vF, ZF = NW("dropdown" === (null === (jF = lF.userInput) || void 0 === jF ? void 0 : jF.type) ? lF.userInput.dropdownOptions : []), yF = null === WF ? 0 : -(0, sW.e)(lF, WF);
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(xW, {
          item: sF.item,
          amount: sF.quantity,
          tier: null !== (pF = null === (HF = lF.enchant) || void 0 === HF ? void 0 : HF.tier) && void 0 !== pF ? pF : null
        }), (0, gF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, gF.jsx)("b", {
            children: (0, gF.jsx)(bW.d, {
              text: null !== (oF = lF.customTitle) && void 0 !== oF ? oF : sF.item
            })
          }), (0, gF.jsx)("small", {
            children: zF("smpShop:sellEach", {
              count: sF.quantity
            })
          })]
        }), (0, gF.jsx)(dW, {
          options: ZF.map((FF => {
            let {
              label: jF,
              quantity: pF,
              isAll: HF
            } = FF;
            return {
              value: jF,
              label: HF ? zF("smpShop:all", {
                count: pF
              }) : String(pF)
            }
          })),
          value: WF,
          onChange: tF,
          ariaLabel: zF("smpShop:quantity")
        }), (0, gF.jsxs)(CF.o, {
          loading: qF.isPending(iF),
          disabled: null === WF,
          onClick: () => {
            qF.act(iF, WF)
          },
          children: [zF("smpShop:sellButton"), " ", (0, gF.jsx)(fW, {
            amount: yF
          })]
        })]
      })
    }
    var It = pF(3265),
      Mt = pF(2301),
      Tt = pF(36063),
      Lt = pF(3160);

    function xt(FF) {
      let {
        count: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), HF = (0, JF.c)().userContext.getPlayerRanks().includes(eF.h.rank), oF = (0, Tt.g)(), vF = HF ? It.i : It.f;
      return (0, gF.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [pF(jF > vF ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: jF,
          limit: vF
        }), !HF && oF && (0, gF.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, Lt.o)("smpListings", "hyperLimit")
          },
          children: [(0, gF.jsx)(Mt.e, {}), " ", pF("smpShop:hyperRankUpTo", {
            count: It.i
          })]
        })]
      })
    }

    function ft() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), pF = Wt(), HF = null === (FF = pF.shopInfo[pF.categoryKey]) || void 0 === FF ? void 0 : FF.items, oF = cW(HF, "collect"), vF = cW(HF, "myListing"), WF = (FF, jF) => pF.isPending(FF) || !1 === jF.canBuy;
      return (0, gF.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, gF.jsx)("h3", {
          className: "SmpSectionTitle",
          children: jF("smpShop:readyToCollect")
        }), oF.length > 0 ? (0, gF.jsx)("div", {
          className: "SmpList",
          children: oF.map((FF => {
            var HF, oF;
            let {
              key: vF,
              item: tF,
              meta: KF
            } = FF;
            return (0, gF.jsxs)("div", {
              className: "SmpRow",
              children: [(0, gF.jsx)(xW, {
                item: "sold" === KF.type ? "Gold Coin" : KF.item,
                amount: "sold" === KF.type ? 0 : KF.quantity,
                tier: null !== (HF = null === (oF = tF.enchant) || void 0 === oF ? void 0 : oF.tier) && void 0 !== HF ? HF : null
              }), (0, gF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, gF.jsx)("b", {
                  children: (0, gF.jsx)(bW.d, {
                    text: tF.customTitle
                  })
                }), (0, gF.jsx)("small", {
                  children: (0, gF.jsx)(bW.d, {
                    text: tF.description
                  })
                })]
              }), (0, gF.jsx)(CF.l, {
                loading: WF(vF, tF),
                onClick: () => {
                  pF.act(vF)
                },
                children: jF("smpShop:collect")
              })]
            }, vF)
          }))
        }) : (0, gF.jsx)(VW, {
          title: jF("smpShop:nothingToCollect"),
          children: jF("smpShop:nothingToCollectHint")
        }), (0, gF.jsx)(xt, {
          count: vF.length
        }), vF.length > 0 ? (0, gF.jsx)("div", {
          className: "SmpList",
          children: vF.map((FF => {
            var HF, oF;
            let {
              key: vF,
              item: tF,
              meta: KF
            } = FF;
            return (0, gF.jsxs)("div", {
              className: "SmpRow",
              children: [(0, gF.jsx)(xW, {
                item: KF.item,
                amount: KF.quantity,
                tier: null !== (HF = null === (oF = tF.enchant) || void 0 === oF ? void 0 : oF.tier) && void 0 !== HF ? HF : null
              }), (0, gF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, gF.jsx)("b", {
                  children: (0, gF.jsx)(bW.d, {
                    text: tF.customTitle
                  })
                }), (0, gF.jsx)("small", {
                  children: jF("smpShop:timeLeft", {
                    time: PW(KF.expiresAt)
                  })
                })]
              }), (0, gF.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, gF.jsx)(fW, {
                  amount: KF.pricePerItem
                }), (0, gF.jsx)("small", {
                  children: jF("smpShop:each")
                })]
              }), (0, gF.jsx)(CF.H, {
                loading: WF(vF, tF),
                onClick: () => {
                  pF.act(vF)
                },
                children: jF("smpShop:cancel")
              })]
            }, vF)
          }))
        }) : (0, gF.jsx)(VW, {
          title: jF("smpShop:noActiveListings"),
          children: jF("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Vt(FF) {
      let {
        done: jF,
        of: pF
      } = FF;
      return (0, gF.jsx)("span", {
        className: "SmpProgress",
        children: (0, gF.jsx)("i", {
          style: {
            width: `${Math.min(100,jF/Math.max(1,pF)*100)}%`
          }
        })
      })
    }

    function Et(FF) {
      var jF, pF, HF;
      let {
        entry: oF,
        choice: vF,
        onChoose: WF
      } = FF;
      const {
        t: tF
      } = (0, KF.C)(), zF = Wt(), {
        key: qF,
        item: iF,
        meta: lF
      } = oF, sF = "dropdown" === (null === (jF = iF.userInput) || void 0 === jF ? void 0 : jF.type) ? iF.userInput.dropdownOptions : [], ZF = !0 === lF.processing, yF = null !== lF.creator && (lF.owned > 0 || ZF), JF = yF && lF.owned > 0 ? NW(sF) : [], RF = null === vF ? 0 : null !== (pF = null === (HF = JF.find((FF => FF.label === vF))) || void 0 === HF ? void 0 : HF.quantity) && void 0 !== pF ? pF : 0;
      return (0, gF.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, gF.jsx)(xW, {
          item: lF.item
        }), (0, gF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, gF.jsx)("b", {
            children: (0, gF.jsx)(bW.d, {
              text: iF.customTitle
            })
          }), (0, gF.jsxs)("small", {
            children: [(0, gF.jsx)(fW, {
              amount: lF.pricePerItem
            }), " ", tF("smpShop:each"), " \xb7", " ", null === lF.creator ? tF("smpShop:you") : (0, gF.jsx)(bW.d, {
              text: [{
                entityName: lF.creator
              }]
            })]
          }), (0, gF.jsx)(Vt, {
            done: lF.delivered,
            of: lF.wanted
          })]
        }), yF ? (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(dW, {
            options: JF.map((FF => {
              let {
                label: jF,
                quantity: pF,
                isAll: HF
              } = FF;
              return {
                value: jF,
                label: HF ? tF("smpShop:max", {
                  count: pF
                }) : String(pF)
              }
            })),
            value: vF,
            onChange: WF,
            ariaLabel: tF("smpShop:quantity")
          }), (0, gF.jsxs)(CF.o, {
            loading: zF.isPending(qF) || ZF,
            disabled: null === vF,
            onClick: () => {
              zF.act(qF, vF)
            },
            children: [tF("smpShop:deliver"), " ", (0, gF.jsx)(fW, {
              amount: RF * lF.pricePerItem
            })]
          })]
        }) : (0, gF.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === lF.creator ? tF("smpShop:yourOrder") : tF("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function dt() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), pF = Wt(), oF = null === (FF = pF.shopInfo[pF.categoryKey]) || void 0 === FF ? void 0 : FF.items, vF = uW(oF, "search"), WF = uW(oF, "creator"), tF = cW(oF, "order"), zF = uW(oF, "empty"), qF = Ct(vF, tF.length > 0 || null !== zF), [iF, lF] = (0, HF.useState)(!1), [sF, ZF] = (0, HF.useState)({});
      return (0, gF.jsx)(lt, {
        browser: qF,
        recentLabel: jF("smpShop:recentOrders"),
        action: (0, gF.jsx)(CF.o, {
          onClick: () => {
            lF((FF => !FF))
          },
          children: jF("smpShop:createOrder")
        }),
        above: iF && (0, gF.jsx)(bt, {
          mode: "order",
          creator: WF,
          catalogue: qF.catalogue,
          names: qF.names,
          searching: qF.loading,
          prices: [],
          onPickItem: qF.searchFor,
          onClose: () => {
            lF(!1)
          }
        }),
        onBack: () => {
          lF(!1)
        },
        summary: tF.length > 0 && jF(1 === tF.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: tF.length,
          price: TW(st(tF, "max"))
        }),
        list: qF.loading ? (0, gF.jsx)(aW, {}) : tF.length > 0 ? (0, gF.jsx)(tt.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: rW,
          observerUpdateDeps: [tF.length],
          children: tF.map((FF => (0, gF.jsx)(Et, {
            entry: FF,
            choice: Ht(FF.item, sF[FF.key]),
            onChoose: jF => {
              ZF({
                ...sF,
                [FF.key]: jF
              })
            }
          }, FF.key)))
        }) : zF ? (0, gF.jsx)(EW, {
          entry: zF
        }) : (0, gF.jsx)(aW, {
          count: 3
        })
      })
    }

    function nt() {
      var FF;
      const {
        t: jF
      } = (0, KF.C)(), pF = Wt(), HF = cW(null === (FF = pF.shopInfo[pF.categoryKey]) || void 0 === FF ? void 0 : FF.items, "myOrder");
      return 0 === HF.length ? (0, gF.jsx)("div", {
        className: "SmpScreen",
        children: (0, gF.jsx)(VW, {
          title: jF("smpShop:noOrders"),
          children: jF("smpShop:noOrdersHint")
        })
      }) : (0, gF.jsx)("div", {
        className: "SmpScreen",
        children: (0, gF.jsx)("div", {
          className: "SmpList",
          children: HF.map((FF => {
            let {
              key: HF,
              item: oF,
              meta: vF
            } = FF;
            const WF = pF.isPending(HF) || !1 === oF.canBuy;
            return (0, gF.jsxs)("div", {
              className: "SmpRow",
              children: [(0, gF.jsx)(xW, {
                item: vF.item,
                amount: vF.collectable
              }), (0, gF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, gF.jsx)("b", {
                  children: (0, gF.jsx)(bW.d, {
                    text: oF.customTitle
                  })
                }), (0, gF.jsxs)("small", {
                  children: [(0, gF.jsx)(fW, {
                    amount: vF.pricePerItem
                  }), " ", jF("smpShop:each"), vF.collectable > 0 && ` \xb7 ${jF("smpShop:readyCount",{count:vF.collectable})}`]
                }), (0, gF.jsx)(Vt, {
                  done: vF.delivered,
                  of: vF.wanted
                })]
              }), vF.collectable > 0 ? (0, gF.jsx)(CF.l, {
                loading: WF,
                onClick: () => {
                  pF.act(HF)
                },
                children: jF("smpShop:collectCount", {
                  count: vF.collectable
                })
              }) : (0, gF.jsx)(CF.H, {
                loading: WF,
                onClick: () => {
                  pF.act(HF)
                },
                children: jF("smpShop:cancel")
              })]
            }, HF)
          }))
        })
      })
    }
    const Bt = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      At = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Ut(FF, jF) {
      let pF = !1;
      const HF = {};
      for (const oF in FF) jF(oF, FF[oF]) ? HF[oF] = FF[oF] : pF = !0;
      return pF ? HF : FF
    }

    function et(FF) {
      var jF, pF, oF, vF;
      const {
        show: zF,
        shopInfo: CF,
        selectedCategoryKey: qF
      } = FF, {
        t: iF
      } = (0, KF.C)(), lF = null !== qF && void 0 !== qF ? qF : "", sF = wW(CF, lF), ZF = null === (jF = CF[lF]) || void 0 === jF ? void 0 : jF.items, yF = null !== sF, [JF, RF] = (0, HF.useState)({}), [DF, hF] = (0, HF.useState)([]), [bF, OF] = (0, HF.useState)(!1), [YF, XF] = (0, HF.useState)(null), [, QF] = (0, HF.useState)(0), mF = (0, HF.useRef)(0), IF = (0, HF.useRef)({}), MF = (0, HF.useRef)({
        items: ZF,
        pending: JF,
        shopInfo: CF,
        active: yF,
        show: zF,
        canAfford: FF.canAfford,
        buy: FF.buy
      });
      MF.current = {
        items: ZF,
        pending: JF,
        shopInfo: CF,
        active: yF,
        show: zF,
        canAfford: FF.canAfford,
        buy: FF.buy
      };
      const TF = (0, HF.useCallback)((FF => {
        mF.current++;
        const jF = mF.current;
        hF((pF => [{
          id: jF,
          text: FF
        }, ...pF].slice(0, 8))), XF(jF)
      }), []);
      (0, HF.useEffect)((() => {
        if (null === YF) return;
        const FF = setTimeout((() => {
          XF(null)
        }), IW.b);
        return () => {
          clearTimeout(FF)
        }
      }), [YF]), (0, HF.useEffect)((() => {
        const jF = FF.message;
        if (!jF) return;
        const {
          shopInfo: pF,
          active: HF,
          items: oF
        } = MF.current, vF = null !== jF.categoryKey ? null !== wW(pF, jF.categoryKey) : HF;
        (vF || HF) && TF(jF.text), vF && RF((FF => Ut(FF, (FF => {
          var jF, pF;
          return !Bt.has(null === oF || void 0 === oF || null === (jF = oF[FF]) || void 0 === jF || null === (pF = jF.smp) || void 0 === pF ? void 0 : pF.kind)
        }))))
      }), [FF.message, TF]), (0, HF.useEffect)((() => {
        RF((FF => Ut(FF, ((FF, jF) => ot(null === ZF || void 0 === ZF ? void 0 : ZF[FF]) === jF.snapshot))))
      }), [CF, ZF]);
      const LF = Object.keys(JF).length > 0;
      (0, HF.useEffect)((() => {
        if (!LF) return;
        const FF = setInterval((() => {
          const {
            pending: FF,
            items: jF,
            show: pF
          } = MF.current;
          if (!pF) return;
          QF((FF => FF + 1));
          const HF = Date.now(),
            oF = Object.keys(FF).filter((pF => HF - FF[pF].at >= 12e3 && ot(null === jF || void 0 === jF ? void 0 : jF[pF]) === FF[pF].snapshot));
          if (0 === oF.length) return;
          const vF = oF.some((pF => {
            var HF, oF;
            return "search" !== (null === jF || void 0 === jF || null === (HF = jF[pF]) || void 0 === HF || null === (oF = HF.smp) || void 0 === oF ? void 0 : oF.kind) || FF[pF].resend
          }));
          for (const WF of oF) IF.current[WF] = HF;
          RF((FF => Ut(FF, (FF => !oF.includes(FF))))), vF && TF(iF("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(FF)
        }
      }), [LF]), (0, HF.useEffect)((() => {
        RF({})
      }), [lF]), (0, HF.useEffect)((() => {
        zF || OF(!1)
      }), [zF]);
      const xF = (0, HF.useCallback)((function(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: HF,
            pending: oF,
            canAfford: vF,
            buy: WF
          } = MF.current, tF = null === HF || void 0 === HF ? void 0 : HF[FF];
          if (!tF || FF in oF || !1 === tF.canBuy) return !1;
          if (!vF(tF, (0, sW.e)(tF, jF))) return !1;
          WF(FF, tF, jF);
          const KF = {
            snapshot: ot(tF),
            at: Date.now(),
            resend: pF
          };
          return MF.current.pending = {
            ...MF.current.pending,
            [FF]: KF
          }, RF((jF => ({
            ...jF,
            [FF]: KF
          }))), !0
        }), []),
        fF = (0, HF.useMemo)((() => ({
          shopInfo: CF,
          categoryKey: lF,
          canAfford: FF.canAfford,
          isPending: FF => FF in JF,
          gaveUpAt: FF => {
            var jF;
            return null !== (jF = IF.current[FF]) && void 0 !== jF ? jF : 0
          },
          act: xF,
          notify: TF
        })), [CF, lF, FF.canAfford, JF, xF, TF]),
        aF = Math.min(...Object.values(JF).map((FF => FF.at))),
        VF = LF && Date.now() - aF > 1500,
        EF = DF.length > 1,
        dF = null !== (pF = null === (oF = CF[lF]) || void 0 === oF ? void 0 : oF.customTitle) && void 0 !== pF ? pF : lF,
        nF = null === (vF = CF[lF]) || void 0 === vF ? void 0 : vF.description;
      let BF = null;
      return "market" === sF ? BF = (0, gF.jsx)(Ot, {}) : "sell" === sF ? BF = (0, gF.jsx)(Qt, {}) : "collect" === sF ? BF = (0, gF.jsx)(ft, {}) : "orders" === sF ? BF = (0, gF.jsx)(dt, {}) : "myOrders" === sF && (BF = (0, gF.jsx)(nt, {})), (0, gF.jsx)(vt.Provider, {
        value: fF,
        children: (0, gF.jsx)("div", {
          className: "SmpShopHost",
          hidden: !yF,
          children: (0, gF.jsxs)("div", {
            className: "SmpShop",
            children: [(0, gF.jsx)("header", {
              className: "SmpHeader",
              children: (0, gF.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, gF.jsxs)("h2", {
                  children: [sF && (0, gF.jsx)(tF.e, {
                    name: At[sF]
                  }), iF(dF)]
                }), nF && (0, gF.jsx)("p", {
                  children: (0, gF.jsx)(bW.d, {
                    text: nF
                  })
                })]
              })
            }), (0, gF.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: zF && BF
            }), (0, gF.jsxs)("button", {
              type: "button",
              className: WF()("SmpStatus", {
                SmpStatusWaiting: LF,
                SmpStatusFresh: !LF && null !== YF,
                SmpStatusHasHistory: EF
              }),
              "aria-live": "polite",
              "aria-expanded": EF ? bF : void 0,
              onClick: () => {
                EF && OF((FF => !FF))
              },
              children: [LF ? (0, gF.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, gF.jsx)(nW, {}), iF(VF ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : DF[0] ? (0, gF.jsx)("span", {
                className: "SmpStatusText",
                children: (0, gF.jsx)(bW.d, {
                  text: DF[0].text
                })
              }, DF[0].id) : (0, gF.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: iF("smpShop:ready")
              }), EF && (0, gF.jsx)("small", {
                children: iF("smpShop:recentMessages", {
                  count: DF.length
                })
              })]
            }), bF && EF && (0, gF.jsx)("div", {
              className: "SmpStatusHistory",
              children: DF.map((FF => (0, gF.jsx)("div", {
                children: (0, gF.jsx)(bW.d, {
                  text: FF.text
                })
              }, FF.id)))
            })]
          })
        })
      })
    }
    var Gt = pF(2247),
      St = pF(36065);
    const wt = "\x1floadout";

    function ct(FF) {
      const jF = [];
      for (const pF in FF) {
        const HF = FF[pF].loadout;
        HF && jF.push({
          categoryKey: pF,
          config: HF
        })
      }
      return jF.sort(((FF, jF) => ut(FF.config) - ut(jF.config)))
    }

    function ut(FF) {
      return "gun" === FF.slot ? 0 : FF.tier
    }

    function rt(FF) {
      const jF = [];
      for (const pF of (0, IW.i)(FF)) FF[pF].loadout ? jF.includes(wt) || jF.push(wt) : jF.push(pF);
      return jF
    }

    function kt(FF, jF) {
      const pF = [];
      for (const HF in FF) {
        const oF = FF[HF].loadout;
        (null === oF || void 0 === oF ? void 0 : oF.kind) === jF && pF.push({
          key: HF,
          item: FF[HF],
          meta: oF
        })
      }
      return pF.sort(((FF, jF) => {
        const pF = Nt(FF.meta) - Nt(jF.meta);
        return 0 !== pF ? pF : FF.meta.free !== jF.meta.free ? FF.meta.free ? -1 : 1 : FF.key.localeCompare(jF.key)
      }))
    }
    const Pt = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Nt(FF) {
      return "gun" === FF.kind ? Pt.indexOf(FF.gunClass) : 0
    }
    const FK = ["damage", "fireRate", "accuracy"];

    function jK(FF, jF) {
      var pF, HF, oF;
      const vF = St.c[FF];
      if (!vF) return null;
      const WF = {
        ...vF,
        ...jF
      };
      return {
        damage: WF.damage * (null !== (pF = WF.shotPelletCount) && void 0 !== pF ? pF : 1),
        fireRate: pK(WF.fireRate, null !== (HF = WF.burstCount) && void 0 !== HF ? HF : 1, null !== (oF = WF.burstDelay) && void 0 !== oF ? oF : 0),
        accuracy: -(WF.altInaccuracyStanding + WF.altInaccuracyFromShot),
        clipSize: WF.clipSize
      }
    }

    function pK(FF, jF, pF) {
      return 6e4 * jF / (6e4 / FF + (jF - 1) * pF)
    }

    function HK(FF, jF, pF, HF) {
      if ("accuracy" !== FF) return pF <= 0 ? 1 : jF / pF;
      const oF = Math.sqrt(-HF) - Math.sqrt(-pF);
      return oF <= 0 ? 1 : 1 - (Math.sqrt(-jF) - Math.sqrt(-pF)) / oF * .94
    }

    function oK(FF) {
      let {
        iconName: jF
      } = FF;
      return bF.gameBridge.lookup("isItemName", jF) ? (0, gF.jsx)(JW.c, {
        itemName: jF,
        amount: 1
      }) : (0, gF.jsx)(tF.e, {
        name: jF,
        className: "2x"
      })
    }

    function vK(FF) {
      let {
        currency: jF,
        className: pF,
        iconRef: HF
      } = FF;
      return (0, gF.jsx)("span", {
        ref: HF,
        className: pF,
        style: {
          color: jF.iconColour
        },
        children: (0, gF.jsx)(oK, {
          iconName: jF.icon
        })
      })
    }
    const WK = {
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

    function tK(FF) {
      let {
        entry: jF,
        stats: pF,
        bars: HF,
        compared: oF,
        buy: vF,
        canAfford: zF,
        currency: CF
      } = FF;
      const {
        t: qF
      } = (0, KF.C)(), {
        meta: iF
      } = jF;
      return (0, gF.jsxs)("div", {
        className: WF()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: iF.equipped,
          LoadoutCardLocked: !iF.unlocked
        }),
        children: [!iF.unlocked && (0, gF.jsx)(tF.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, gF.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, gF.jsx)(JW.c, {
            itemName: iF.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, gF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, gF.jsx)("b", {
            children: jF.key
          }), (0, gF.jsxs)("small", {
            children: [qF(WK[iF.gunClass]), pF && (0, gF.jsxs)(gF.Fragment, {
              children: [" \xb7 ", qF("loadoutShop:rounds", {
                count: pF.clipSize
              })]
            })]
          })]
        }), pF && HF && (0, gF.jsx)("div", {
          className: "LoadoutStats",
          children: FK.map((FF => {
            const jF = oF ? function(FF, jF) {
              const pF = Math.max(Math.abs(FF), Math.abs(jF), 1);
              return Math.abs(FF - jF) / pF < .05 ? null : FF > jF ? "better" : "worse"
            }(pF[FF], oF[FF]) : null;
            return (0, gF.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, gF.jsx)("span", {
                children: qF(`loadoutShop:${FF}`)
              }), (0, gF.jsx)("div", {
                className: "LoadoutBar",
                children: (0, gF.jsx)("i", {
                  className: WF()({
                    LoadoutBarBetter: "better" === jF,
                    LoadoutBarWorse: "worse" === jF
                  }),
                  style: {
                    width: 100 * HF[FF] + "%"
                  }
                })
              })]
            }, FF)
          }))
        }), (0, gF.jsx)(zK, {
          entry: jF,
          buy: vF,
          canAfford: zF,
          currency: CF
        })]
      })
    }

    function KK(FF) {
      let {
        entry: jF,
        buy: pF,
        canAfford: HF,
        currency: oF
      } = FF;
      const {
        meta: vF
      } = jF;
      return (0, gF.jsxs)("div", {
        className: WF()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: vF.equipped,
          LoadoutCardLocked: !vF.unlocked
        }),
        children: [!vF.unlocked && (0, gF.jsx)(tF.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, gF.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, gF.jsx)(tF.e, {
            name: vF.icon
          })
        }), (0, gF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, gF.jsx)("b", {
            children: jF.key
          }), (0, gF.jsx)("small", {
            children: vF.description
          })]
        }), (0, gF.jsx)(zK, {
          entry: jF,
          buy: pF,
          canAfford: HF,
          currency: oF
        })]
      })
    }

    function zK(FF) {
      let {
        entry: jF,
        buy: pF,
        canAfford: HF,
        currency: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), {
        meta: zF,
        item: qF
      } = jF, iF = () => {
        pF(jF.key, qF)
      };
      return (0, gF.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [zF.equipped && (0, gF.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, gF.jsx)(tF.e, {
            name: "check"
          }), vF("loadoutShop:equipped")]
        }), zF.unlocked && !zF.equipped && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)("span", {
            className: "LoadoutCardState",
            children: zF.free ? vF("loadoutShop:free") : vF("loadoutShop:owned")
          }), (0, gF.jsx)(CF.f, {
            className: "LoadoutCardButton",
            disabled: !HF,
            onClick: iF,
            children: vF("loadoutShop:equip")
          })]
        }), !zF.unlocked && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsxs)("span", {
            className: WF()("LoadoutPrice", {
              LoadoutPriceShort: !HF
            }),
            children: [oF && (0, gF.jsx)(vK, {
              currency: oF,
              className: "LoadoutPriceIcon"
            }), qF.cost]
          }), (0, gF.jsx)(CF.l, {
            className: "LoadoutCardButton",
            disabled: !HF,
            onClick: iF,
            children: vF("loadoutShop:unlock")
          })]
        })]
      })
    }

    function CK(FF) {
      let {
        shopInfo: jF,
        selectedCategoryKey: pF,
        selectCategory: oF,
        buy: vF,
        canAfford: WF,
        currencyAmounts: tF
      } = FF;
      const {
        t: zF
      } = (0, KF.C)(), CF = ct(jF), {
        loadout: qF,
        items: iF
      } = jF[pF], lF = FF => WF(FF, (0, sW.e)(FF, null)), sF = {
        buy: (FF, jF) => {
          lF(jF) && vF(FF, jF)
        },
        affordable: lF,
        currencyAmounts: tF
      };
      return (0, gF.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, gF.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, gF.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, gF.jsx)("h2", {
              children: zF("loadoutShop:title")
            }), (0, gF.jsx)("p", {
              children: zF("loadoutShop:subtitle")
            })]
          }), (0, gF.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: CF.map((FF => {
              var vF, WF;
              const {
                config: KF
              } = FF;
              return (0, gF.jsxs)(HF.Fragment, {
                children: ["perk" === KF.slot && (0, gF.jsx)(gK, {
                  points: KF.points,
                  reached: (null !== (vF = null === tF || void 0 === tF || null === (WF = tF[KF.pointsCurrency]) || void 0 === WF ? void 0 : WF.amount) && void 0 !== vF ? vF : 0) >= KF.points
                }), (0, gF.jsx)(iK, {
                  slot: FF,
                  items: jF[FF.categoryKey].items,
                  selected: FF.categoryKey === pF,
                  onClick: () => {
                    oF(FF.categoryKey)
                  }
                })]
              }, FF.categoryKey)
            }))
          }), (0, gF.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === qF || void 0 === qF ? void 0 : qF.slot) && (0, gF.jsx)(sK, {
              items: iF,
              ...sF
            }), "perk" === (null === qF || void 0 === qF ? void 0 : qF.slot) && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsx)("p", {
                className: "LoadoutPickerNote",
                children: zF("loadoutShop:tierPicker", {
                  tier: qF.tier,
                  points: qF.points
                })
              }), (0, gF.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: kt(iF, "perk").map((FF => (0, gF.jsx)(KK, {
                  entry: FF,
                  buy: sF.buy,
                  canAfford: lF(FF.item),
                  currency: qK(tF, FF.item)
                }, FF.key)))
              })]
            })]
          })]
        })
      })
    }

    function qK(FF, jF) {
      return jF.currency ? null === FF || void 0 === FF ? void 0 : FF[jF.currency] : void 0
    }

    function gK(FF) {
      let {
        points: jF,
        reached: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return (0, gF.jsxs)("div", {
        className: WF()("LoadoutStep", {
          LoadoutStepReached: pF
        }),
        title: HF("loadoutShop:pointsTooltip", {
          points: jF
        }),
        children: [(0, gF.jsx)(tF.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, gF.jsxs)("span", {
          children: [pF && (0, gF.jsx)(tF.e, {
            name: "check"
          }), HF("loadoutShop:points", {
            points: jF
          })]
        })]
      })
    }

    function iK(FF) {
      let {
        slot: jF,
        items: pF,
        selected: HF,
        onClick: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), {
        config: zF
      } = jF, CF = "gun" === zF.slot ? lK(kt(pF, "gun")) : lK(kt(pF, "perk")), qF = "gun" === zF.slot ? vF("loadoutShop:gun") : vF("loadoutShop:tier", {
        tier: zF.tier
      });
      return (0, gF.jsxs)("button", {
        type: "button",
        className: WF()("LoadoutSlot", {
          LoadoutSlotSelected: HF,
          LoadoutSlotEmpty: !CF
        }),
        "data-pad-tab": !0,
        "data-pad-selected": HF ? "true" : void 0,
        "aria-pressed": HF,
        onClick: oF,
        children: [(0, gF.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === CF || void 0 === CF ? void 0 : CF.meta.kind) && (0, gF.jsx)(JW.c, {
            itemName: CF.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === CF || void 0 === CF ? void 0 : CF.meta.kind) && (0, gF.jsx)(tF.e, {
            name: CF.meta.icon
          }), !CF && (0, gF.jsx)(tF.e, {
            name: "plus"
          })]
        }), (0, gF.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, gF.jsx)("small", {
            children: qF
          }), (0, gF.jsx)("b", {
            children: CF ? CF.key : vF("gun" === zF.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function lK(FF) {
      var jF;
      return null !== (jF = FF.find((FF => FF.meta.equipped))) && void 0 !== jF ? jF : null
    }

    function sK(FF) {
      let {
        items: jF,
        buy: pF,
        affordable: HF,
        currencyAmounts: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), WF = kt(jF, "gun"), tF = lK(WF), zF = {};
      for (const {
          meta: KF
        }
        of WF) {
        const FF = Gt.c.get(`${KF.gun}GunStats`),
          jF = jK(KF.gun, FF);
        jF && (zF[KF.gun] = jF)
      }
      const CF = function(FF) {
          const jF = {},
            pF = {};
          for (const oF of FK) {
            jF[oF] = -1 / 0, pF[oF] = 1 / 0;
            for (const HF in FF) jF[oF] = Math.max(jF[oF], FF[HF][oF]), pF[oF] = Math.min(pF[oF], FF[HF][oF])
          }
          const HF = {};
          for (const oF in FF) {
            HF[oF] = {};
            for (const vF of FK) HF[oF][vF] = Math.max(.06, HK(vF, FF[oF][vF], jF[vF], pF[vF]))
          }
          return HF
        }(zF),
        qF = tF ? zF[tF.meta.gun] : void 0,
        [iF, lF] = vF("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, gF.jsxs)(gF.Fragment, {
        children: [tF && (0, gF.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [iF, (0, gF.jsx)("b", {
            className: "LoadoutGold",
            children: tF.key
          }), lF]
        }), (0, gF.jsx)("div", {
          className: "LoadoutGunGrid",
          children: WF.map((FF => (0, gF.jsx)(tK, {
            entry: FF,
            stats: zF[FF.meta.gun],
            bars: CF[FF.meta.gun],
            compared: FF.meta.equipped ? void 0 : qF,
            buy: pF,
            canAfford: HF(FF.item),
            currency: qK(oF, FF.item)
          }, FF.key)))
        })]
      })
    }
    const ZK = (0, HF.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var yK = pF(36071),
      JK = pF(36075);

    function RK(FF) {
      let {
        scrollerRef: jF
      } = FF;
      const pF = (0, HF.useRef)(null),
        oF = (0, HF.useRef)(null);
      (0, HF.useEffect)((() => {
        const FF = jF.current,
          HF = pF.current,
          vF = oF.current;
        if (!FF || !HF || !vF) return;
        const WF = () => {
          const jF = FF.clientHeight / Math.max(1, FF.scrollHeight);
          HF.classList.toggle("BedwarsShopScrollbarIdle", FF.scrollHeight - FF.clientHeight <= 1);
          const pF = Math.max(28, Math.round(HF.clientHeight * Math.min(1, jF))),
            oF = Math.max(1, FF.scrollHeight - FF.clientHeight);
          vF.style.height = `${pF}px`, vF.style.transform = `translateY(${Math.round((HF.clientHeight-pF)*FF.scrollTop/oF)}px)`
        };
        WF(), FF.addEventListener("scroll", WF, {
          passive: !0
        });
        const tF = new ResizeObserver(WF);
        return tF.observe(FF), FF.firstElementChild && tF.observe(FF.firstElementChild), () => {
          FF.removeEventListener("scroll", WF), tF.disconnect()
        }
      }), [jF]);
      return (0, gF.jsx)("div", {
        ref: pF,
        className: "BedwarsShopScrollbar",
        onPointerDown: FF => {
          const pF = jF.current,
            HF = oF.current;
          if (!pF || !HF || FF.target !== FF.currentTarget) return;
          const vF = FF.clientY < HF.getBoundingClientRect().top;
          pF.scrollBy({
            top: (vF ? -1 : 1) * pF.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, gF.jsx)("div", {
          ref: oF,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: FF => {
            const HF = jF.current,
              vF = pF.current,
              WF = oF.current;
            if (!HF || !vF || !WF) return;
            FF.preventDefault(), FF.stopPropagation(), WF.setPointerCapture(FF.pointerId);
            const tF = FF.clientY,
              KF = HF.scrollTop,
              zF = (HF.scrollHeight - HF.clientHeight) / Math.max(1, vF.clientHeight - WF.offsetHeight),
              CF = FF => {
                HF.scrollTop = KF + (FF.clientY - tF) * zF
              },
              qF = () => {
                WF.removeEventListener("pointermove", CF), WF.removeEventListener("pointerup", qF), WF.removeEventListener("pointercancel", qF)
              };
            WF.addEventListener("pointermove", CF), WF.addEventListener("pointerup", qF), WF.addEventListener("pointercancel", qF)
          }
        })
      })
    }
    var DK = pF(36080);

    function hK(FF) {
      let {
        item: jF,
        state: pF,
        currency: HF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)();
      if ("done" === pF || "lost" === pF) {
        var vF;
        const FF = null === (vF = jF.bedwars) || void 0 === vF ? void 0 : vF.tiers,
          HF = void 0 !== FF && FF.owned >= FF.total;
        return (0, gF.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, gF.jsx)(tF.e, {
            name: "done" === pF ? "check" : "xmark"
          }), HF && oF("bedwarsShop:max"), !HF && jF.buyButtonText && (0, gF.jsx)(bW.d, {
            text: jF.buyButtonText
          })]
        })
      }
      return (0, gF.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [HF && (0, gF.jsx)(vK, {
          currency: HF,
          className: "BedwarsTilePriceIcon"
        }), (0, gF.jsx)("b", {
          children: (0, sW.e)(jF, null)
        }), "short" === pF && (0, gF.jsx)(tF.e, {
          name: "lock"
        })]
      })
    }

    function bK(FF) {
      var jF, pF, oF, vF, tF;
      let {
        itemKey: KF,
        item: zF,
        state: CF,
        currency: qF,
        waiting: iF,
        actions: lF
      } = FF;
      const sF = (0, HF.useRef)(null),
        ZF = (0, HF.useRef)({
          itemKey: KF,
          state: CF,
          actions: lF
        });
      ZF.current = {
        itemKey: KF,
        state: CF,
        actions: lF
      };
      const yF = (0, HF.useRef)(null),
        JF = (0, HF.useRef)(0),
        RF = (0, HF.useRef)(0),
        DF = (0, HF.useRef)(null),
        hF = (0, HF.useRef)(!1),
        bF = !0 === (null === (jF = zF.bedwars) || void 0 === jF ? void 0 : jF.stackable),
        OF = () => {
          var FF, jF;
          window.clearTimeout(JF.current), window.clearInterval(RF.current), null === (FF = DF.current) || void 0 === FF || FF.abort(), DF.current = null, yF.current = null, null === (jF = sF.current) || void 0 === jF || jF.classList.remove("BedwarsTileHolding")
        };
      (0, HF.useEffect)((() => OF), []);
      return (0, gF.jsxs)("button", {
        ref: sF,
        type: "button",
        className: WF()("BedwarsTile", `BedwarsTile-${CF}`),
        "aria-disabled": "done" === CF || "lost" === CF || void 0,
        "data-pad-repeat": null !== (pF = (0, XW.e)(zF)) && void 0 !== pF ? pF : void 0,
        "data-pad-repeat-wait": iF || void 0,
        onPointerDown: FF => {
          if (FF.button > 0 || (0, YW.q)(FF.nativeEvent)) return;
          OF(), hF.current = !1, yF.current = {
            x: FF.clientX,
            y: FF.clientY
          };
          const jF = "mouse" !== FF.pointerType;
          JF.current = window.setTimeout((() => {
            (FF => {
              const jF = sF.current;
              if (!yF.current || !jF) return;
              const pF = bF && "buy" === ZF.current.state;
              if ((pF || FF) && (hF.current = !0, FF && ZF.current.actions.showTip(ZF.current.itemKey, jF), pF && ZF.current.actions.attempt(ZF.current.itemKey, jF, !1))) {
                jF.classList.add("BedwarsTileHolding");
                const FF = new AbortController;
                window.addEventListener("pointerdown", OF, {
                  capture: !0,
                  signal: FF.signal
                }), window.addEventListener("blur", OF, {
                  signal: FF.signal
                }), document.addEventListener("visibilitychange", OF, {
                  signal: FF.signal
                }), DF.current = FF;
                let pF = 0;
                RF.current = window.setInterval((() => {
                  (++pF > 16 || !ZF.current.actions.attempt(ZF.current.itemKey, jF, !0)) && OF()
                }), 250)
              }
            })(jF)
          }), 380)
        },
        onPointerMove: FF => {
          const jF = yF.current;
          !jF || hF.current || (0, CW.c)(jF, FF) || window.clearTimeout(JF.current)
        },
        onPointerUp: OF,
        onPointerCancel: OF,
        onPointerLeave: FF => {
          OF(), "mouse" === FF.pointerType && lF.showTip(null, null)
        },
        onPointerEnter: FF => {
          "mouse" === FF.pointerType && sF.current && lF.showTip(KF, sF.current)
        },
        onContextMenu: FF => {
          FF.preventDefault()
        },
        onClick: FF => {
          const jF = hF.current && FF.detail > 0;
          hF.current = !1, jF || sF.current && lF.attempt(KF, sF.current, !1)
        },
        children: [zF.badge && (0, gF.jsx)("span", {
          className: "BedwarsTileBadge",
          children: (0, gF.jsx)(bW.d, {
            text: zF.badge.text
          })
        }), (null === (oF = zF.bedwars) || void 0 === oF ? void 0 : oF.tiers) && (0, gF.jsx)(DK.b, {
          owned: zF.bedwars.tiers.owned,
          total: zF.bedwars.tiers.total
        }), (0, gF.jsxs)("span", {
          className: "BedwarsTileArt",
          children: [zF.image && (0, gF.jsx)(DW, {
            item: zF
          }), (null !== (vF = zF.amount) && void 0 !== vF ? vF : 0) > 1 && (0, gF.jsx)("b", {
            className: "BedwarsTileAmount",
            children: zF.amount
          })]
        }), (0, gF.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, gF.jsx)(bW.d, {
            text: null !== (tF = zF.customTitle) && void 0 !== tF ? tF : KF
          })
        }), (0, gF.jsx)(hK, {
          item: zF,
          state: CF,
          currency: qF
        })]
      })
    }
    var OK = pF(36088),
      YK = pF(36084);

    function XK(FF) {
      let {
        currencyAmounts: jF,
        fx: pF,
        onFxEnd: HF
      } = FF;
      return (0, gF.jsx)("div", {
        className: "BedwarsShopWallet",
        children: jF && Object.keys(jF).map((FF => {
          const oF = jF[FF];
          return oF.hidden ? null : (0, gF.jsx)(QK, {
            currency: FF,
            info: oF,
            fx: pF.filter((jF => jF.currency === FF)),
            onFxEnd: HF
          }, FF)
        }))
      })
    }

    function QK(FF) {
      var jF;
      let {
        currency: pF,
        info: oF,
        fx: vF,
        onFxEnd: tF
      } = FF;
      const KF = (0, HF.useRef)(null),
        zF = (0, HF.useRef)(null);
      (0, YK.c)(pF, zF);
      const CF = (0, YK.f)(pF, oF.amount),
        qF = null === (jF = vF.findLast((FF => null === FF.amount))) || void 0 === jF ? void 0 : jF.id;
      return (0, HF.useEffect)((() => {
        var FF;
        void 0 !== qF && (null === (FF = KF.current) || void 0 === FF || FF.animate([{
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
      }), [qF]), (0, gF.jsxs)("span", {
        ref: KF,
        className: WF()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === CF
        }),
        title: pF,
        children: [(0, gF.jsx)(vK, {
          currency: oF,
          className: "BedwarsShopChipIcon",
          iconRef: zF
        }), (0, gF.jsx)("b", {
          children: (0, OK.e)(CF, 4)
        }), vF.map((FF => (0, gF.jsx)("i", {
          className: null === FF.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            tF(FF.id)
          },
          children: null !== FF.amount && `-${FF.amount}`
        }, FF.id)))]
      })
    }

    function mK(FF) {
      let {
        entry: jF,
        actions: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)(), {
        stat: oF,
        itemKey: vF,
        prices: zF,
        owned: CF,
        item: qF,
        state: iF,
        currency: lF
      } = jF;
      return (0, gF.jsxs)("div", {
        className: "BedwarsBoardStat",
        children: [(0, gF.jsxs)("div", {
          className: "BedwarsBoardStatHead",
          children: [(0, gF.jsx)("span", {
            className: "BedwarsBoardStatArt",
            children: qF.image && (0, gF.jsx)(DW, {
              item: qF
            })
          }), (0, gF.jsx)("b", {
            children: HF(`bedwarsShop:${oF}`)
          }), "done" === iF && (0, gF.jsx)("em", {
            children: HF("bedwarsShop:max")
          })]
        }), (0, gF.jsx)("div", {
          className: "BedwarsBoardSteps",
          style: {
            "--bwSteps": zF.length
          },
          children: zF.map(((FF, jF) => {
            const HF = jF < CF,
              oF = jF === CF;
            return (0, gF.jsxs)("button", {
              type: "button",
              className: WF()("BedwarsBoardStep", {
                BedwarsBoardStepOwned: HF,
                [`BedwarsBoardStep-${iF}`]: oF
              }),
              disabled: !oF,
              onClick: FF => {
                pF.attempt(vF, FF.currentTarget, !1)
              },
              children: [(0, gF.jsx)("b", {
                children: (0, UF.O)(jF + 1)
              }), (0, gF.jsxs)("span", {
                className: "BedwarsBoardStepPrice",
                children: [HF && (0, gF.jsx)(tF.e, {
                  name: "check"
                }), !HF && lF && (0, gF.jsx)(vK, {
                  currency: lF,
                  className: "BedwarsBoardStepIcon"
                }), !HF && FF, oF && "short" === iF && (0, gF.jsx)(tF.e, {
                  name: "lock"
                })]
              })]
            }, jF)
          }))
        }), (0, gF.jsx)("div", {
          className: "BedwarsBoardStatText",
          children: (0, gF.jsx)(bW.d, {
            text: qF.description
          })
        })]
      })
    }
    const IK = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      MK = ["upgrades", "luckyUpgrades"];

    function TK(FF) {
      var jF, pF, oF;
      const {
        shopInfo: vF,
        selectedCategoryKey: CF,
        selectCategory: iF,
        canAfford: lF,
        currencyAmounts: sF,
        awaitingPurchase: ZF,
        message: yF,
        manageLobby: JF
      } = FF, {
        t: RF
      } = (0, KF.C)(), {
        isTouchScreen: DF
      } = (0, IF.p)(["isTouchScreen"]), hF = !0 === (null === (jF = (0, JK.e)()) || void 0 === jF ? void 0 : jF.goldDot), bF = (0, HF.useContext)(ZK), OF = (0, Ap.p)(qF.d) ? yK.d : yK.e, YF = (0, yK.q)(vF, OF), XF = YF > OF.maxRows, QF = (0, HF.useRef)(null), mF = (0, HF.useRef)(0), [MF, TF] = (0, HF.useState)(null), [LF, xF] = (0, HF.useState)([]), [fF, aF] = (0, HF.useState)([]), VF = (0, yK.f)(vF), EF = null === (pF = VF.find((FF => FF.categoryKey === CF))) || void 0 === pF ? void 0 : pF.tab, dF = vF[CF].items, nF = (0, yK.j)(dF), BF = FF => lF(FF, (0, sW.e)(FF, null)), AF = FF => FF.currency ? null === sF || void 0 === sF ? void 0 : sF[FF.currency] : void 0, UF = (0, HF.useRef)({
        props: FF,
        items: dF,
        selectedTab: EF
      });
      UF.current = {
        props: FF,
        items: dF,
        selectedTab: EF
      }, (0, HF.useEffect)((() => {
        var FF;
        null === (FF = QF.current) || void 0 === FF || FF.scrollTo({
          top: 0
        }), TF(null)
      }), [CF]);
      const eF = FF => {
          xF((jF => [...jF, FF]))
        },
        GF = {
          attempt: (FF, jF, pF) => {
            const {
              props: HF,
              items: oF,
              selectedTab: vF
            } = UF.current, WF = oF[FF];
            if (!WF) return !1;
            if (pF && HF.awaitingPurchase) return !0;
            const tF = (0, sW.e)(WF, null),
              KF = (0, yK.w)(WF, HF.canAfford(WF, tF));
            if ("buy" !== KF) return jF.animate([{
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
            }), "short" === KF && WF.currency && eF({
              id: mF.current++,
              currency: WF.currency,
              amount: null
            }), !1;
            HF.buy(FF, WF), jF.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), WF.currency && tF > 0 && eF({
              id: mF.current++,
              currency: WF.currency,
              amount: tF
            });
            const zF = jF.querySelector(".BedwarsTileArt");
            if (zF && vF && !MK.includes(vF)) {
              const FF = zF.getBoundingClientRect(),
                jF = Math.min(FF.width, FF.height),
                pF = {
                  id: mF.current++,
                  item: WF,
                  left: FF.left + (FF.width - jF) / 2,
                  top: FF.top + (FF.height - jF) / 2,
                  size: jF,
                  drop: window.innerHeight - FF.top
                };
              aF((FF => [...FF, pF]))
            }
            return !0
          },
          showTip: (FF, jF) => {
            if (null === FF || null === jF) return void TF(null);
            const pF = jF.getBoundingClientRect();
            TF({
              itemKey: FF,
              left: pF.left + pF.width / 2,
              top: pF.top,
              bottom: pF.bottom
            })
          }
        },
        SF = MF ? dF[MF.itemKey] : void 0,
        wF = {
          "--bwRows": Math.min(OF.maxRows, YF),
          "--bwCols": OF.columns,
          "--bwRepeat": "250ms"
        };
      return (0, gF.jsxs)("div", {
        className: WF()("BedwarsShopHost", {
          BedwarsShopTouch: DF,
          BedwarsShopScrolls: XF
        }),
        style: wF,
        onPointerDownCapture: () => {
          TF(null)
        },
        children: [(0, gF.jsxs)("div", {
          className: "BedwarsShop",
          children: [(0, gF.jsx)("div", {
            ref: bF,
            className: "BedwarsShopClose"
          }), (0, gF.jsxs)("header", {
            className: "BedwarsShopHead",
            children: [(0, gF.jsxs)("nav", {
              className: "BedwarsShopTabs",
              "data-pad-tabs": "2",
              children: [VF.map((FF => {
                let {
                  categoryKey: jF,
                  tab: pF
                } = FF;
                const HF = jF === CF;
                return (0, gF.jsxs)("button", {
                  type: "button",
                  className: WF()("BedwarsShopTab", {
                    BedwarsShopTabSelected: HF
                  }),
                  "aria-label": RF(`bedwarsShop:${pF}`),
                  title: RF(`bedwarsShop:${pF}`),
                  "aria-pressed": HF,
                  "data-pad-tab": !0,
                  "data-pad-selected": HF ? "true" : void 0,
                  onClick: () => {
                    iF(jF)
                  },
                  children: [(0, gF.jsx)(tF.e, {
                    name: IK[pF]
                  }), "quickBuy" === pF && !HF && hF && (0, gF.jsx)(zF.d, {
                    gold: !0,
                    top: "-6px",
                    right: "-6px"
                  })]
                }, jF)
              })), JF && (0, gF.jsx)("button", {
                type: "button",
                className: "BedwarsShopTab",
                "aria-label": RF("lobbyManageEntry:manageLobby"),
                title: RF("lobbyManageEntry:manageLobby"),
                onClick: JF,
                "data-pad-destructive": !0,
                children: (0, gF.jsx)(tF.e, {
                  name: "users-gear"
                })
              })]
            }), (0, gF.jsx)(XK, {
              currencyAmounts: sF,
              fx: LF,
              onFxEnd: FF => {
                xF((jF => jF.filter((jF => jF.id !== FF))))
              }
            })]
          }), (0, gF.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, gF.jsx)("div", {
              ref: QF,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                TF(null)
              },
              children: (0, gF.jsxs)("div", {
                className: WF()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: nF.length > 0
                }),
                children: [nF.length > 0 && (0, gF.jsx)("div", {
                  className: "BedwarsBoard",
                  style: {
                    "--bwStats": nF.length
                  },
                  children: nF.map((FF => {
                    const jF = dF[FF.itemKey];
                    return (0, gF.jsx)(mK, {
                      entry: {
                        ...FF,
                        item: jF,
                        state: (0, yK.w)(jF, BF(jF)),
                        currency: AF(jF)
                      },
                      actions: GF
                    }, FF.itemKey)
                  }))
                }), nF.length > 0 && (0, gF.jsx)("div", {
                  className: "BedwarsBoardLabel",
                  children: RF("bedwarsShop:teamUpgrades")
                }), (0, gF.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, yK.v)(dF).map((FF => {
                    const jF = dF[FF];
                    return (0, gF.jsx)(bK, {
                      itemKey: FF,
                      item: jF,
                      state: (0, yK.w)(jF, BF(jF)),
                      currency: AF(jF),
                      waiting: ZF,
                      actions: GF
                    }, FF)
                  }))
                })]
              })
            }), (0, gF.jsx)(RK, {
              scrollerRef: QF
            })]
          }), yF]
        }), MF && SF && (0, gF.jsxs)("div", {
          className: WF()("BedwarsShopTip", {
            BedwarsShopTipBelow: MF.top < 120
          }),
          style: {
            left: MF.left,
            top: MF.top < 120 ? MF.bottom : MF.top
          },
          children: [(0, gF.jsx)("b", {
            children: (0, gF.jsx)(bW.d, {
              text: null !== (oF = SF.customTitle) && void 0 !== oF ? oF : MF.itemKey
            })
          }), (0, gF.jsx)(bW.d, {
            text: SF.description
          })]
        }), fF.map((FF => (0, gF.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: FF.left,
            top: FF.top,
            width: FF.size,
            height: FF.size,
            "--bwDrop": `${FF.drop}px`
          },
          onAnimationEnd: () => {
            aF((jF => jF.filter((jF => jF.id !== FF.id))))
          },
          children: FF.item.image && (0, gF.jsx)(DW, {
            item: FF.item
          })
        }, FF.id)))]
      })
    }

    function LK(FF) {
      let {
        currency: jF,
        info: pF,
        smaller: oF,
        show: vF
      } = FF;
      const tF = (0, HF.useRef)(null);
      (0, YK.c)(jF, tF, vF);
      const KF = (0, YK.f)(jF, pF.amount);
      return (0, gF.jsxs)("div", {
        className: WF()("ShopCurrencyDiv", {
          SmallText: oF
        }),
        children: [(0, gF.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, gF.jsx)("div", {
            ref: tF,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: pF.iconColour
            },
            children: (0, gF.jsx)(oK, {
              iconName: pF.icon
            })
          }), "\xa0", (0, OK.e)(KF, 6)]
        }), void 0 !== pF.subtext && pF.subtext.length > 0 && (0, gF.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, gF.jsx)(bW.d, {
            text: pF.subtext
          })
        })]
      })
    }
    class xK {
      constructor(FF) {
        this.info = FF
      }
      static fromShopInfo(FF) {
        const jF = {};
        for (const pF in FF) {
          const HF = !0 === FF[pF].redDot && !0 !== FF[pF].forceRemoveRedDot;
          jF[pF] = {
            redDot: HF,
            items: {}
          };
          for (const oF in FF[pF].items) {
            const HF = FF[pF].items[oF],
              vF = !0 === HF.redDot && !0 !== HF.forceRemoveRedDot;
            jF[pF].items[oF] = {
              redDot: vF
            }
          }
        }
        return new xK(jF)
      }
      anyCategoryHasRedDots() {
        for (const FF in this.info)
          if (this.categoryHasRedDot(FF)) return !0;
        return !1
      }
      doesCategoryExist(FF) {
        return !(0, Ep.P)(this.info[FF])
      }
      categoryHasRedDot(FF) {
        return !0 === this.info[FF].redDot
      }
      updateCategoryRedDot(FF, jF) {
        this.info[FF].redDot = jF
      }
      doesItemExist(FF, jF) {
        return this.doesCategoryExist(FF) && !(0, Ep.P)(this.info[FF].items[jF])
      }
      itemHasRedDot(FF, jF) {
        return !0 === this.info[FF].items[jF].redDot
      }
      updateItemRedDot(FF, jF, pF) {
        this.info[FF].items[jF].redDot = pF
      }
      shallowCopy() {
        return new xK(this.info)
      }
    }

    function fK(FF, jF) {
      return `${FF}\x1f${jF}`
    }

    function aK(FF, jF, pF) {
      const HF = xK.fromShopInfo(FF);
      for (const tF in FF) {
        var oF;
        if (pF.doesCategoryExist(tF)) {
          (null === (oF = jF[tF]) || void 0 === oF ? void 0 : oF.redDot) === FF[tF].redDot && HF.updateCategoryRedDot(tF, pF.categoryHasRedDot(tF));
          for (const oF in FF[tF].items) {
            var vF, WF;
            pF.doesItemExist(tF, oF) && ((null === (vF = jF[tF]) || void 0 === vF || null === (WF = vF.items[oF]) || void 0 === WF ? void 0 : WF.redDot) === FF[tF].items[oF].redDot && HF.updateItemRedDot(tF, oF, pF.itemHasRedDot(tF, oF)))
          }
        }
      }
      return HF
    }

    function VK(FF, jF, pF, HF) {
      if (null !== jF && !HF) return jF;
      if (null === pF || !FF[pF]) {
        const jF = (0, IW.i)(FF);
        return jF.length > 0 ? jF[0] : null
      }
      return pF
    }

    function EK(FF, jF, pF) {
      if ((0, Ep.P)(FF) || 0 === Object.keys(FF).length) return {
        shopInfo: {},
        redDotInfo: xK.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: HF,
        autoSelectCategory: oF
      } = function(FF) {
        const jF = LF.siteUsedData[LF.siteUsed].adConfig.showRewardedAds,
          pF = {};
        let HF = null;
        for (const oF in FF) {
          const vF = FF[oF],
            WF = {};
          let tF = !1;
          for (const FF in vF.items) {
            const pF = vF.items[FF];
            (0, sW.m)(pF, jF) && (WF[FF] = pF, tF = !0)
          }
          tF && (pF[oF] = {
            ...vF,
            items: WF
          }, !0 === vF.autoSelectCategory && (HF = oF))
        }
        return {
          shopInfo: pF,
          autoSelectCategory: HF
        }
      }(FF);
      return {
        shopInfo: HF,
        redDotInfo: aK(HF, jF.shopInfo, jF.redDotInfo),
        selectedCategoryKey: VK(HF, oF, jF.selectedCategoryKey, pF)
      }
    }

    function dK(FF, jF, pF, HF, oF) {
      const vF = {},
        WF = (FF, jF, WF, tF) => {
          var KF, zF;
          const CF = fK(FF, jF),
            qF = null !== (KF = pF[CF]) && void 0 !== KF ? KF : pF[jF];
          if (null !== (zF = tF.userInput) && void 0 !== zF && zF.type) switch (tF.userInput.type) {
            case "dropdown": {
              var gF;
              const FF = !qF || !tF.userInput.dropdownOptions.some((FF => (0, sW.h)(FF) === qF)),
                jF = tF.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === WF || void 0 === WF || null === (gF = WF.userInput) || void 0 === gF ? void 0 : gF.type) || JSON.stringify(WF.userInput.dropdownOptions) !== JSON.stringify(tF.userInput.dropdownOptions)),
                pF = tF.userInput,
                HF = !(0, Ep.P)(pF.initialValue) && pF.dropdownOptions.some((FF => (0, sW.h)(FF) === pF.initialValue));
              var iF;
              if (FF || jF)
                if (HF) vF[CF] = null !== (iF = tF.userInput.initialValue) && void 0 !== iF ? iF : null;
                else tF.userInput.dropdownOptions.length > 0 ? vF[CF] = (0, sW.h)(tF.userInput.dropdownOptions[0]) : vF[CF] = null;
              else vF[CF] = qF;
              return
            }
            case "text":
            case "number":
              var lF, sF, ZF;
              if ((null === WF || void 0 === WF ? void 0 : WF.userInput) !== tF.userInput) vF[CF] = null !== (lF = null !== (sF = tF.userInput.initialValue) && void 0 !== sF ? sF : qF) && void 0 !== lF ? lF : "";
              else vF[CF] = null !== (ZF = null !== qF && void 0 !== qF ? qF : tF.userInput.initialValue) && void 0 !== ZF ? ZF : "";
              return;
            case "color":
              var yF, JF, RF;
              if ((null === WF || void 0 === WF ? void 0 : WF.userInput) !== tF.userInput) vF[CF] = null !== (yF = null !== (JF = tF.userInput.initialValue) && void 0 !== JF ? JF : qF) && void 0 !== yF ? yF : "#000000";
              else vF[CF] = null !== (RF = null !== qF && void 0 !== qF ? qF : tF.userInput.initialValue) && void 0 !== RF ? RF : "#000000";
              return;
            case "player": {
              const FF = (0, sW.i)(HF, oF, tF.userInput);
              return void(qF && FF.includes(qF) ? vF[CF] = qF : vF[CF] = FF.length > 0 ? FF[0] : null)
            }
          }
        };
      for (const KF in FF)
        for (const pF in FF[KF].items) {
          var tF;
          const HF = FF[KF].items[pF];
          WF(KF, pF, null === (tF = jF[KF]) || void 0 === tF ? void 0 : tF.items[pF], HF)
        }
      return vF
    }
    const nK = (0, HF.memo)((function(FF) {
      var jF, pF;
      let {
        show: oF
      } = FF;
      const vF = (0, op.g)("players", eK),
        tF = (0, op.g)("players", GK),
        KF = (0, QW.e)(),
        [qF, iF] = (0, HF.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: xK.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        sF = (0, HF.useRef)(""),
        ZF = (0, HF.useRef)(null),
        yF = (0, HF.useRef)(null),
        JF = (0, HF.useRef)(0),
        DF = (0, HF.useRef)(void 0),
        hF = (0, HF.useRef)(null),
        OF = (0, HF.useRef)(qF),
        YF = (0, HF.useRef)(null),
        XF = qF.redDotInfo.anyCategoryHasRedDots(),
        [QF, mF] = (0, HF.useState)(null),
        MF = (0, HF.useRef)(!1);
      let TF = !1,
        LF = 0,
        xF = 0;
      if (qF.currencyAmounts) {
        for (const FF in qF.currencyAmounts) {
          var fF;
          const jF = qF.currencyAmounts[FF];
          jF.hidden || (LF++, (null === (fF = jF.subtext) || void 0 === fF ? void 0 : fF.length) > 0 && xF++)
        }
        TF = LF + xF > 4
      }(0, HF.useEffect)((() => {
        dp.l.Hq("showShopIconRedDot", XF, !0)
      }), [XF]), (0, HF.useEffect)((() => {
        bF.gameBridge.send("setShopOpen", oF), oF || (clearTimeout(DF.current), iF((FF => FF.awaitingPurchase ? {
          ...FF,
          awaitingPurchase: !1
        } : FF)))
      }), [oF]), (0, HF.useEffect)((() => () => {
        bF.gameBridge.send("setShopOpen", !1), clearTimeout(DF.current)
      }), []), (0, HF.useEffect)((() => {
        var FF;
        OF.current = qF, (0, JK.d)((null !== (FF = YF.current) && void 0 !== FF ? FF : qF).shopInfo, qF.currencyAmounts)
      }), [qF]), (0, HF.useEffect)((() => {
        if (null === QF) return;
        return (0, YW.b)("pointerdown", (FF => {
          const jF = FF.target;
          null !== jF && void 0 !== jF && jF.closest(".ShopItem") || mF(null)
        }))
      }), [QF]);
      const aF = FF => {
          iF((jF => ({
            ...jF,
            ...FF
          })))
        },
        VF = FF => {
          var jF;
          clearTimeout(null === (jF = qF.onBoughtInfo) || void 0 === jF ? void 0 : jF.timeout);
          const pF = setTimeout((() => {
            aF({
              onBoughtInfo: null
            })
          }), IW.b);
          sF.current = FF, aF({
            onBoughtInfo: {
              text: FF,
              timeout: pF,
              categoryKey: ZF.current
            }
          })
        },
        EF = FF => {
          const jF = EK(FF, qF, !0);
          return 0 === Object.keys(jF.shopInfo).length && IF.e.set({
            openEverythingMenuName: null
          }), {
            ...jF,
            userInputsPerItem: dK(jF.shopInfo, qF.shopInfo, qF.userInputsPerItem, vF, tF)
          }
        },
        dF = () => {
          var FF;
          return null !== (FF = YF.current) && void 0 !== FF ? FF : qF
        },
        nF = FF => {
          const jF = dF(),
            pF = EK(FF, jF, !1);
          YF.current = pF, (0, JK.d)(pF.shopInfo, OF.current.currencyAmounts);
          const HF = pF.redDotInfo.anyCategoryHasRedDots();
          HF !== jF.redDotInfo.anyCategoryHasRedDots() && dp.l.Hq("showShopIconRedDot", HF, !0)
        },
        BF = () => {
          const FF = YF.current;
          null !== FF && (YF.current = null, iF((jF => {
            const pF = dK(FF.shopInfo, jF.shopInfo, jF.userInputsPerItem, vF, tF);
            return {
              ...jF,
              ...FF,
              userInputsPerItem: pF
            }
          })))
        },
        AF = (FF, jF, pF) => {
          const HF = qF.selectedCategoryKey,
            oF = fK(HF, FF),
            vF = null !== pF && void 0 !== pF ? pF : qF.userInputsPerItem[oF],
            WF = {
              categoryKey: HF,
              itemKey: FF,
              userInput: vF
            };
          if (ZF.current = HF, jF.isRewardedAd) {
            if (Date.now() - JF.current < 5e3) return;
            (0, nj.Y)((() => {
              var pF, HF, vF;
              console.log("bought rewarded ad");
              const tF = YF.current,
                KF = (null !== tF && void 0 !== tF ? tF : OF.current).shopInfo,
                zF = WF.categoryKey ? null === (pF = KF[WF.categoryKey]) || void 0 === pF ? void 0 : pF.items[FF] : null;
              if (!zF || !zF.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (HF = jF.userInput) || void 0 === HF ? void 0 : HF.type) === (null === zF || void 0 === zF || null === (vF = zF.userInput) || void 0 === vF ? void 0 : vF.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: CF,
                userInputsPerItem: qF
              } = OF.current, gF = SF.current;
              WF.userInput = (null === tF ? qF : dK(tF.shopInfo, CF, qF, gF.playerIds, gF.localPlayerId))[oF], bF.gameBridge.send("buyShopItem", WF), jF.onBoughtMessage && VF(jF.onBoughtMessage)
            })), JF.current = Date.now()
          } else {
            bF.gameBridge.send("buyShopItem", WF), aF({
              awaitingPurchase: !0
            }), clearTimeout(DF.current), DF.current = setTimeout((() => {
              hF.current = null, aF({
                awaitingPurchase: !1
              })
            }), 1e3);
            const FF = (0, sW.e)(jF, vF);
            if (hF.current = null, !isNaN(FF) && (0, IW.f)(qF.currencyAmounts, jF.currency)) {
              0 !== FF && (hF.current = {
                currency: jF.currency,
                amountBefore: qF.currencyAmounts[jF.currency].amount
              });
              const pF = {
                ...qF.currencyAmounts
              };
              pF[jF.currency].amount -= FF, aF({
                currencyAmounts: pF
              })
            }
            jF.onBoughtMessage && VF(jF.onBoughtMessage)
          }
        },
        eF = (FF, jF) => {
          if (null === jF || !FF.shopInfo[jF]) return FF;
          let pF = FF.redDotInfo;
          return pF.categoryHasRedDot(jF) && (pF.updateCategoryRedDot(jF, !1), pF = pF.shallowCopy()), {
            ...FF,
            selectedCategoryKey: jF,
            redDotInfo: pF
          }
        },
        GF = FF => {
          BF(), iF((jF => eF(jF, FF)))
        };
      (0, gp.h)(XW.m, (() => {
        BF(), iF((FF => {
          const jF = (0, XW.n)((0, IW.i)(FF.shopInfo), FF.selectedCategoryKey, (jF => (0, XW.l)(FF.shopInfo[jF].items)));
          return jF === FF.selectedCategoryKey ? FF : eF(FF, jF)
        }))
      })), (0, gp.h)("showShopFromServer", (FF => {
        let {
          toggle: jF,
          aF: pF
        } = FF;
        const HF = 0 !== Object.keys(dF().shopInfo).length;
        pF && GF(pF), !HF || jF && oF ? IF.e.set({
          openEverythingMenuName: null
        }) : IF.e.set({
          openEverythingMenuName: Bj.q.SHOP
        })
      })), (0, gp.h)(IW.g, (FF => {
        GF(FF), IF.e.set({
          openEverythingMenuName: Bj.q.SHOP
        })
      })), (0, gp.h)("closeShopOnDamaged", (() => {
        oF && IF.e.set({
          openEverythingMenuName: null
        })
      })), (0, gp.h)("overShopInfo", (FF => {
        VF(FF)
      })), (0, RF.e)("currencyAmounts", (FF => {
        var jF;
        const pF = hF.current;
        pF && (null === FF || void 0 === FF || null === (jF = FF[pF.currency]) || void 0 === jF ? void 0 : jF.amount) === pF.amountBefore ? aF({
          currencyAmounts: FF
        }) : (hF.current = null, aF({
          currencyAmounts: FF,
          awaitingPurchase: !1
        }))
      })), (0, RF.e)("shopInfo", (FF => {
        oF ? aF({
          ...EF(FF),
          awaitingPurchase: !1
        }) : nF(FF)
      })), (0, HF.useLayoutEffect)((() => {
        oF && BF()
      }), [oF]);
      const SF = (0, HF.useRef)({
        playerIds: vF,
        localPlayerId: tF
      });
      (0, HF.useEffect)((() => {
        SF.current.playerIds === vF && SF.current.localPlayerId === tF || (SF.current = {
          playerIds: vF,
          localPlayerId: tF
        }, oF ? iF((FF => {
          const jF = EF(FF.shopInfo);
          return {
            ...FF,
            ...jF
          }
        })) : nF(dF().shopInfo))
      }), [vF, tF]);
      const wF = qF.selectedCategoryKey,
        cF = (0, Tt.g)(),
        uF = (FF, jF) => (0, IW.e)(qF.currencyAmounts, FF, jF),
        rF = (FF, jF) => {
          var pF, HF, oF;
          const vF = fK(wF, FF),
            tF = qF.shopInfo[wF].items[FF],
            KF = cF ? tF : function(FF) {
              var jF, pF, HF, oF, vF;
              const WF = FF.ifHyperRankUnsold;
              if (!WF) return FF;
              return {
                ...FF,
                canBuy: null !== (jF = WF.canBuy) && void 0 !== jF ? jF : FF.canBuy,
                buyButtonText: null !== (pF = WF.buyButtonText) && void 0 !== pF ? pF : FF.buyButtonText,
                customTitle: null !== (HF = WF.customTitle) && void 0 !== HF ? HF : FF.customTitle,
                description: null !== (oF = WF.description) && void 0 !== oF ? oF : FF.description,
                hidden: null !== (vF = WF.hidden) && void 0 !== vF ? vF : FF.hidden
              }
            }(tF);
          if (KF.hidden) return null;
          const iF = qF.userInputsPerItem[vF],
            lF = (0, sW.e)(KF, iF),
            sF = uF(KF, lF),
            ZF = KF.enchant,
            yF = ZF ? (0, UF.Ab)(null !== (pF = KF.customTitle) && void 0 !== pF ? pF : FF, {
              colour: UF.sb[ZF.tier]
            }) : null !== (HF = KF.customTitle) && void 0 !== HF ? HF : FF,
            JF = jF => {
              const pF = null !== jF && void 0 !== jF ? jF : iF,
                HF = void 0 !== jF ? (0, sW.e)(KF, jF) : lF;
              uF(KF, HF) && null !== pF && AF(FF, KF, jF);
              let oF = qF.redDotInfo;
              oF.itemHasRedDot(wF, FF) && (oF.updateItemRedDot(wF, FF, !1), oF = oF.shallowCopy()), aF({
                redDotInfo: oF
              })
            };
          return (0, gF.jsxs)("div", {
            className: WF()("ShopItem", {
              ShopItemNoInput: !KF.userInput,
              ShopItemNoInputCanBuy: !KF.userInput && sF,
              ShopItemNoInputSelected: KF.isSelected,
              ShopItemEnchant: !!ZF
            }),
            "data-pad-focusable": !KF.userInput || void 0,
            "data-pad-unavailable": !KF.userInput && !sF || void 0,
            "data-pad-repeat": null !== (oF = (0, XW.e)(KF)) && void 0 !== oF ? oF : void 0,
            "data-pad-repeat-wait": qF.awaitingPurchase || void 0,
            onClick: () => {
              if (ZF && MF.current) {
                if (QF !== vF) return void mF(vF);
                mF(null)
              }
              KF.userInput || JF()
            },
            onPointerDown: FF => {
              ZF && (MF.current = (0, yW.r)(FF))
            },
            onPointerEnter: FF => {
              ZF && !(0, yW.r)(FF) && mF(vF)
            },
            onPointerLeave: FF => {
              ZF && !(0, yW.r)(FF) && mF((FF => FF === vF ? null : FF))
            },
            style: {
              zIndex: Object.keys(qF.shopInfo[wF].items).length - jF
            },
            children: [qF.redDotInfo.itemHasRedDot(wF, FF) && (0, gF.jsx)(zF.d, {
              top: "-6px",
              right: "-6px"
            }), KF.badge && (0, gF.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, gF.jsx)("div", {
                className: WF()("ShopBadgeMain", KF.badge.type),
                children: (0, gF.jsx)(bW.d, {
                  text: KF.badge.text
                })
              })
            }), (0, gF.jsx)("div", {
              className: "ShopItemLeft",
              children: KF.image && (0, gF.jsx)(DW, {
                item: KF,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, gF.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, gF.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, gF.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, gF.jsx)(bW.d, {
                    text: yF
                  })
                }), (0, gF.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, gF.jsx)(bW.d, {
                    text: KF.description
                  })
                })]
              }), KF.userInput && (0, gF.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: FF => {
                  FF.stopPropagation()
                },
                children: [(0, gF.jsx)(AK, {
                  item: KF,
                  currInput: iF,
                  updateInput: jF => {
                    ((FF, jF, pF) => {
                      const HF = fK(FF, jF),
                        oF = {
                          ...qF.userInputsPerItem
                        };
                      oF[HF] = pF, aF({
                        userInputsPerItem: oF
                      })
                    })(wF, FF, jF)
                  },
                  onSubmit: FF => {
                    JF(FF)
                  }
                }), ("dropdown" !== KF.userInput.type || !KF.userInput.autoSubmit) && (0, gF.jsx)(CF.f, {
                  className: "ItemCostButton",
                  disabled: !sF && null !== iF,
                  onClick: () => {
                    JF()
                  },
                  children: (0, gF.jsx)(BK, {
                    item: KF,
                    cost: lF,
                    currencyAmounts: qF.currencyAmounts
                  })
                })]
              })]
            }), !KF.userInput && (0, gF.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, gF.jsx)(BK, {
                item: KF,
                cost: lF,
                currencyAmounts: qF.currencyAmounts
              })
            }), ZF && QF === vF && (0, gF.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, gF.jsx)(bW.d, {
                text: yF
              }), (0, gF.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, gF.jsx)(bW.d, {
                  text: (0, ZW.d)("", ZF.enchantments, ZF.enchantmentData)
                })
              })]
            })]
          }, vF)
        },
        kF = function(FF) {
          for (const jF in FF)
            if (FF[jF].smp) return !0;
          return !1
        }(qF.shopInfo),
        PF = wW(qF.shopInfo, wF),
        NF = function(FF, jF) {
          var pF;
          return !!jF && !(null === (pF = FF[jF]) || void 0 === pF || !pF.loadout)
        }(qF.shopInfo, wF),
        Fj = () => {
          (0, mW.f)({
            page: (0, mW.d)(),
            source: "shop"
          })
        },
        jj = (0, yK.n)(qF.shopInfo),
        pj = (0, gF.jsx)("div", {
          className: WF()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== qF.onBoughtInfo
          }),
          children: (0, gF.jsx)(bW.d, {
            text: sF.current
          })
        });
      return (0, gF.jsxs)(iW.d, {
        className: "Menu ShopBody",
        show: oF,
        children: [jj && oF && qF.shopInfo[wF] && (0, gF.jsx)(TK, {
          shopInfo: qF.shopInfo,
          selectedCategoryKey: wF,
          selectCategory: GF,
          buy: AF,
          canAfford: uF,
          currencyAmounts: qF.currencyAmounts,
          awaitingPurchase: qF.awaitingPurchase,
          message: pj,
          manageLobby: KF ? Fj : null
        }), 0 !== Object.keys(qF.shopInfo).length && !jj && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, gF.jsx)(lF, {
              items: rt(qF.shopInfo).map((FF => {
                var jF;
                return FF === wt ? {
                  id: FF,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: FF,
                  title: null !== (jF = qF.shopInfo[FF].customTitle) && void 0 !== jF ? jF : FF,
                  redDot: qF.redDotInfo.categoryHasRedDot(FF)
                }
              })),
              link: KF ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Fj
              } : void 0,
              selectedItemId: NF ? wt : wF,
              onClick: FF => {
                FF !== wt ? GF(FF) : NF || GF(ct(qF.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, XW.i)(wF)
            }), (0, gF.jsx)("div", {
              className: "MenuSideBarFooter",
              children: qF.currencyAmounts && Object.keys(qF.currencyAmounts).map((FF => {
                const jF = qF.currencyAmounts[FF];
                return jF.hidden ? null : (0, gF.jsx)(LK, {
                  currency: FF,
                  info: jF,
                  smaller: TF,
                  show: oF
                }, FF)
              }))
            })]
          }), (0, gF.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [kF && (0, gF.jsx)(et, {
              show: oF,
              shopInfo: qF.shopInfo,
              selectedCategoryKey: wF,
              buy: (FF, jF, pF) => {
                AF(FF, jF, pF)
              },
              canAfford: uF,
              message: qF.onBoughtInfo
            }), NF && oF && (0, gF.jsxs)(gF.Fragment, {
              children: [pj, (0, gF.jsx)(CK, {
                shopInfo: qF.shopInfo,
                selectedCategoryKey: wF,
                selectCategory: GF,
                buy: AF,
                canAfford: uF,
                currencyAmounts: qF.currencyAmounts
              })]
            }), null === PF && !NF && (0, gF.jsxs)(gF.Fragment, {
              children: [pj, (0, gF.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, gF.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (jF = qF.shopInfo[wF]) || void 0 === jF ? void 0 : jF.description) && (0, gF.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, gF.jsx)(bW.d, {
                      text: qF.shopInfo[wF].description
                    })
                  }), oF && (0, gF.jsx)("div", {
                    className: "ShopItems",
                    ref: yF,
                    "data-pad-initial-area": !0,
                    children: (0, IW.i)(null === (pF = qF.shopInfo[wF]) || void 0 === pF ? void 0 : pF.items).map(((FF, jF) => rF(FF, jF)))
                  })]
                })
              })]
            })]
          })]
        })]
      })
    }));

    function BK(FF) {
      let {
        item: jF,
        cost: pF,
        currencyAmounts: HF
      } = FF;
      const oF = !isNaN(pF) && 0 !== pF && (0, IW.f)(HF, jF.currency);
      let vF = null;
      return jF.buyButtonText ? vF = jF.buyButtonText : oF ? (vF = pF, jF.sell && (vF = -1 * pF), vF = vF.toString()) : 0 === pF ? vF = "Free" : jF.isRewardedAd && (vF = "Watch ad"), (0, Ep.P)(vF) || " " === vF ? null : (0, gF.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [oF && (0, gF.jsx)("div", {
          style: {
            color: HF[jF.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, gF.jsx)(oK, {
            iconName: HF[jF.currency].icon
          })
        }), (0, gF.jsx)("div", {
          className: "BuyItemCost",
          children: (0, gF.jsx)(bW.d, {
            text: vF
          })
        })]
      })
    }

    function AK(FF) {
      let {
        item: jF,
        currInput: pF,
        updateInput: oF,
        onSubmit: vF
      } = FF;
      const {
        t: WF
      } = (0, KF.C)(), tF = (0, HF.useRef)(null);
      if ((0, HF.useEffect)((() => {
          const FF = tF.current;
          FF && FF.value !== pF && document.activeElement !== FF && (FF.value = null !== pF && void 0 !== pF ? pF : "")
        }), [pF]), !jF.userInput) return null;
      let zF = jF.userInput;
      if (hF.featureFlags.sanitizeShopInput && "text" === jF.userInput.type && (zF = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === zF.type || "number" === zF.type) {
        var CF, qF;
        console.assert(void 0 !== pF, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(jF)}`);
        const FF = "text" === zF.type && zF.wordCharsOnly;
        return (0, gF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, gF.jsx)(XF.e, {
            className: "ShopItemUserInputText",
            placeholderText: WF(zF.placeholderText),
            defaultValue: pF,
            domRef: tF,
            onValueChange: (jF, pF) => {
              !0 === FF && (jF = (0, eo.mb)(jF)), tF.current.value = jF, oF(jF)
            },
            onEnter: vF,
            type: zF.type
          }, (null !== (CF = zF.initialValue) && void 0 !== CF ? CF : "") + (null !== (qF = zF.placeholderText) && void 0 !== qF ? qF : ""))
        })
      }
      if ("dropdown" === zF.type) {
        console.assert(void 0 !== pF, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(jF)}`);
        const FF = zF.autoSubmit;
        return (0, gF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, gF.jsx)(pp.e, {
            options: zF.dropdownOptions.map((FF => (0, sW.h)(FF))),
            value: pF,
            onChange: jF => {
              let {
                value: pF
              } = jF;
              oF(pF), FF && vF(pF)
            }
          })
        })
      }
      return "player" === zF.type ? (0, gF.jsx)(UK, {
        userInput: zF,
        currInput: pF,
        updateInput: oF
      }) : "color" === zF.type ? (0, gF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, gF.jsx)("input", {
          type: "color",
          value: pF,
          onChange: FF => {
            oF(FF.target.value)
          }
        })
      }) : null
    }

    function UK(FF) {
      let {
        userInput: jF,
        currInput: pF,
        updateInput: HF
      } = FF;
      const oF = (0, op.h)("players"),
        vF = (0, op.h)("hiddenPlayerNames"),
        WF = (0, sW.i)(oF.ids, oF.localId, jF);
      return (0, gF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, gF.jsx)(pp.e, {
          options: WF.map((FF => {
            const {
              name: jF
            } = oF.byId[FF];
            return {
              value: FF,
              label: null === jF ? "" : (0, OW.e)(jF, vF)
            }
          })),
          value: pF,
          onChange: FF => {
            let {
              value: jF
            } = FF;
            HF(jF)
          }
        })
      })
    }

    function eK(FF) {
      let {
        ids: jF
      } = FF;
      return jF
    }

    function GK(FF) {
      let {
        localId: jF
      } = FF;
      return jF
    }
    var SK = pF(1866);
    const wK = (0, pF(1625).g)((FF => FF.PadLobbyShortcuts)),
      cK = (0, HF.lazy)((() => Promise.resolve().then((() => pF(5846))).then((FF => ({
        default: FF.Lobbyleaderboard
      }))))),
      uK = (0, HF.lazy)((() => pF.e(269).then((() => pF(43687))).then((FF => ({
        default: FF.LobbyManageView
      })))));

    function rK(FF) {
      let {
        show: jF
      } = FF;
      return jF ? (0, gF.jsx)(kK, {}) : null
    }

    function kK() {
      const FF = (0, QW.e)();
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(wK, {}), (0, gF.jsxs)(HF.Suspense, {
          fallback: (0, gF.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, gF.jsx)(QF.b, {})
          }),
          children: [FF && (0, gF.jsx)(uK, {
            leaderboard: (0, gF.jsx)(cK, {})
          }), !FF && (0, gF.jsx)(cK, {})]
        })]
      })
    }
    var PK = pF(1775),
      NK = pF(3414),
      Fz = pF(4437),
      jz = pF(2007),
      pz = pF(4427),
      Hz = pF(3819),
      oz = pF(1710),
      vz = pF(1668),
      Wz = pF(4362),
      tz = pF(4373),
      Kz = pF(4527),
      zz = pF(3251);
    const Cz = "storeRecentGiftRecipients",
      qz = new Map;

    function gz() {
      try {
        const FF = hp.j.getItem(Cz);
        return Array.isArray(FF) ? FF.filter((FF => "string" === typeof(null === FF || void 0 === FF ? void 0 : FF.name) && FF.name.length > 0)).map((FF => ({
          name: FF.name,
          cosmetics: FF.cosmetics && "object" === typeof FF.cosmetics ? FF.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function iz(FF, jF) {
      var pF;
      const [oF, vF] = (0, HF.useState)(""), [WF, tF] = (0, HF.useState)("search"), [KF, zF] = (0, HF.useState)(null), [CF, qF] = (0, HF.useState)(null), gF = (0, HF.useRef)(null), iF = (0, HF.useRef)(null);
      (0, HF.useEffect)((() => () => {
        gF.current && clearTimeout(gF.current)
      }), []), (0, HF.useEffect)((() => {
        jF || ZF()
      }), [jF]);
      const lF = null !== (pF = null === KF || void 0 === KF ? void 0 : KF.name) && void 0 !== pF ? pF : null;

      function sF() {
        gF.current && (clearTimeout(gF.current), gF.current = null)
      }

      function ZF() {
        sF(), vF(""), tF("search"), zF(null)
      }(0, HF.useEffect)((() => {
        if (null === lF || FF === xF.NULL_USER_CONTEXT) return;
        const jF = lF.toLowerCase();
        if (jF === FF.getPlayerName().toLowerCase()) return void qF({
          name: lF,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const pF = qz.get(jF);
        if (pF) return void qF({
          name: lF,
          result: pF
        });
        let HF = !1;
        return async function(FF, jF) {
          try {
            const pF = await (0, xF.postJsonWithMetricsCookiesAndJsonResponse)(`${dj.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: jF
            }, {
              retries: 1
            }, FF.getMetricsCookies());
            if ("boolean" !== typeof(null === pF || void 0 === pF ? void 0 : pF.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(pF)}`);
            return pF
          } catch (pF) {
            return console.error("Failed to look up gift recipient:", pF), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(FF, lF).catch((FF => (console.error("Gift recipient lookup failed:", FF), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((FF => {
          !0 !== FF.giftRecipientFound && "store:giftRecipientLookupFailed" === FF.giftRecipientError || qz.set(jF, FF), HF || qF({
            name: lF,
            result: FF
          })
        })), () => {
          HF = !0
        }
      }), [lF, FF]);
      const yF = (0, HF.useMemo)((() => {
        const FF = oF.trim();
        if (!FF) return {
          status: "none"
        };
        if (!KF || KF.name !== FF || (null === CF || void 0 === CF ? void 0 : CF.name) !== KF.name) return {
          status: "pending",
          name: FF
        };
        const jF = CF.result;
        return !1 === jF.giftRecipientFound ? {
          status: "error",
          name: KF.name,
          error: jF.giftRecipientError
        } : {
          status: "found",
          name: jF.giftRecipientName,
          ownedPacks: jF.giftRecipientOwnedPacks,
          hasSuperRank: jF.giftRecipientHasSuperRank,
          isSubscriber: jF.giftRecipientIsSubscriber
        }
      }), [oF, KF, CF]);
      (0, HF.useEffect)((() => {
        "found" === yF.status && "typed" === (null === KF || void 0 === KF ? void 0 : KF.source) && iF.current !== yF.name && (iF.current = yF.name, (0, Qj.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [yF, KF]);
      const JF = (null === CF || void 0 === CF ? void 0 : CF.name) === (null === KF || void 0 === KF ? void 0 : KF.name) ? null === CF || void 0 === CF ? void 0 : CF.result : null,
        RF = !0 === (null === JF || void 0 === JF ? void 0 : JF.giftRecipientFound) ? JF.giftRecipientCosmetics : null;
      return {
        query: oF,
        via: WF,
        recipient: yF,
        recipientCosmetics: RF,
        type: function(FF) {
          vF(FF), tF("search"), sF();
          const jF = FF.trim();
          jF ? gF.current = setTimeout((() => {
            zF({
              name: jF,
              source: "typed"
            })
          }), 400) : zF(null)
        },
        choose: function(FF, jF) {
          sF(), vF(FF), tF("typed" === jF ? "search" : "prefilled" === jF ? "prefilled" : "suggestion"), zF({
            name: FF,
            source: jF
          }), "typed" !== jF && "prefilled" !== jF && (0, Qj.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: jF
          })
        },
        clear: ZF,
        recordGift: function(FF, jF) {
          ! function(FF) {
            qz.delete(FF.toLowerCase())
          }(FF), qF((pF => {
            if (!pF || pF.name.toLowerCase() !== FF.toLowerCase() || !0 !== pF.result.giftRecipientFound || "superRank" === jF) return pF;
            const HF = pF.result.giftRecipientOwnedPacks;
            return {
              ...pF,
              result: {
                ...pF.result,
                giftRecipientOwnedPacks: HF.includes(jF) ? HF : [...HF, jF]
              }
            }
          }))
        }
      }
    }
    var lz = pF(3246),
      sz = pF(5852),
      Zz = pF(242),
      yz = pF(4231);
    const Jz = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Rz = pF(3173),
      Dz = pF(632),
      hz = pF(3447),
      bz = pF(3850);

    function Oz(FF) {
      let {
        cosmetics: jF
      } = FF;
      return (0, gF.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, gF.jsx)(hz.d, {
          cosmetics: jF
        })
      })
    }

    function Yz(FF, jF) {
      var pF, HF;
      const oF = null !== (pF = FF.friend) && void 0 !== pF ? pF : {
        isError: !1,
        name: FF.name,
        ranks: [],
        cosmetics: null !== (HF = FF.cosmetics) && void 0 !== HF ? HF : {},
        nameColour: Dz.d,
        location: {
          status: "noGamePlayed"
        }
      };
      return jF ? {
        ...oF,
        cosmetics: jF
      } : oF
    }

    function Xz(FF) {
      let {
        pending: jF
      } = FF;
      return (0, gF.jsx)("span", {
        className: "StoreRecipientLoader",
        children: jF && (0, gF.jsx)(QF.b, {})
      })
    }

    function Qz(FF) {
      var jF;
      let {
        selfName: pF,
        giftRecipient: oF,
        suggestionsVersion: vF,
        pulseSignal: zF,
        disabled: qF
      } = FF;
      const {
        t: iF
      } = (0, KF.C)(), lF = (0, tj.k)(), sF = (0, HF.useRef)(null), ZF = (0, HF.useRef)(null), {
        query: yF,
        via: JF,
        recipient: RF,
        recipientCosmetics: DF
      } = oF, bF = (0, zz.h)(yF), OF = (0, HF.useMemo)((() => {
        const FF = hF.featureFlags.useSocialFeatures ? lF.friends.filter((FF => !FF.isError)) : [];
        return (0, zz.f)({
          onlineFriends: (0, tj.f)(FF),
          recentRecipients: gz(),
          friends: FF,
          selfName: pF,
          max: 8
        })
      }), [lF.friends, pF, vF]), YF = yF.trim().toLowerCase(), QF = "search" !== JF && YF ? OF.find((FF => FF.name.toLowerCase() === YF)) : void 0, mF = QF && "prefilled" === JF ? [QF, ...OF.filter((FF => FF !== QF))] : OF, IF = "" !== YF && !QF, MF = IF ? yF : "", TF = mF.length > 0;
      (0, HF.useEffect)((() => {
        sF.current && sF.current.value !== MF && (sF.current.value = MF)
      }), [MF]), (0, HF.useEffect)((() => {
        sF.current && (sF.current.disabled = qF)
      }), [qF, zF]);
      const LF = (0, HF.useRef)(0);

      function xF() {
        "self" !== bF && (0, Qj.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), oF.clear()
      }

      function fF(FF) {
        var jF, pF;
        if (qF) return;
        if (" " === FF.key || "Enter" === FF.key) return FF.preventDefault(), void FF.currentTarget.click();
        const HF = Array.from(null !== (jF = null === (pF = ZF.current) || void 0 === pF ? void 0 : pF.querySelectorAll("[role=radio]")) && void 0 !== jF ? jF : []),
          oF = HF.indexOf(FF.currentTarget);
        let vF;
        "ArrowRight" === FF.key || "ArrowDown" === FF.key ? vF = HF[(oF + 1) % HF.length] : "ArrowLeft" === FF.key || "ArrowUp" === FF.key ? vF = HF[(oF - 1 + HF.length) % HF.length] : "Home" === FF.key ? vF = HF[0] : "End" === FF.key && (vF = HF[HF.length - 1]), vF && (FF.preventDefault(), vF.focus(), vF.click())
      }(0, HF.useEffect)((() => {
        var FF;
        zF > LF.current && !qF && (LF.current = zF, null === (FF = sF.current) || void 0 === FF || FF.focus())
      }), [zF, qF]);
      const aF = "self" === bF,
        VF = null !== (jF = null === QF || void 0 === QF ? void 0 : QF.name) && void 0 !== jF ? jF : null,
        EF = "error" === RF.status ? RF.error : null,
        nF = "store:giftRecipientLookupFailed" === EF;
      return (0, gF.jsxs)("div", {
        className: WF()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: qF,
          StoreRecipientStripNoChips: !TF
        }),
        children: [(0, gF.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: iF("store:buyingFor")
        }), (0, gF.jsxs)("div", {
          ref: ZF,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": iF("store:whoIsItFor"),
          children: [(0, gF.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": aF,
            tabIndex: qF || !aF && null !== VF ? -1 : 0,
            className: WF()("StoreRecipientMe", {
              StoreRecipientChecked: aF
            }),
            onClick: () => {
              qF || xF()
            },
            onKeyDown: fF,
            children: [(0, gF.jsx)(tF.e, {
              name: "user"
            }), " ", iF("store:me")]
          }), TF && (0, gF.jsx)("div", {
            className: "StoreRecipientChips",
            children: mF.map((FF => {
              const jF = FF === QF;
              return (0, gF.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": jF,
                tabIndex: !qF && jF ? 0 : -1,
                title: FF.name,
                className: WF()("StoreRecipientChip", {
                  StoreRecipientChecked: jF
                }),
                onClick: () => {
                  qF || function(FF) {
                    "gift" !== bF && (0, Qj.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), oF.choose(FF.name, FF.kind)
                  }(FF)
                },
                onKeyDown: fF,
                children: (0, gF.jsx)(bz.d, {
                  playerSocialPreview: Yz(FF, jF ? DF : null),
                  opensProfileCard: !1,
                  isFriend: null !== FF.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== FF.friend,
                  status: null === FF.friend ? null : void 0,
                  trailing: jF ? (0, gF.jsx)(Xz, {
                    pending: "pending" === RF.status
                  }) : void 0
                })
              }, FF.name)
            }))
          })]
        }), (0, gF.jsxs)("div", {
          className: WF()("StoreRecipientSearch", {
            StoreRecipientChecked: IF,
            StoreRecipientSearchPulse: zF > 0 && !IF,
            StoreRecipientSearchError: null !== EF && !nF
          }),
          onClick: () => {
            var FF;
            null === (FF = sF.current) || void 0 === FF || FF.focus()
          },
          children: [IF && "found" === RF.status && DF && (0, gF.jsx)(Oz, {
            cosmetics: DF
          }), !(IF && "found" === RF.status && DF) && (0, gF.jsx)(tF.e, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, gF.jsx)(XF.e, {
            className: "StoreRecipientSearchInput",
            domRef: sF,
            placeholderText: iF("store:searchName"),
            defaultValue: MF,
            maxLength: dF.g,
            onValueChange: function(FF) {
              "gift" !== bF && FF.trim() && (0, Qj.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), oF.type(FF)
            },
            onEnter: () => {
              var FF;
              const jF = null === (FF = sF.current) || void 0 === FF ? void 0 : FF.value.trim();
              jF && oF.choose(jF, "typed")
            },
            blurOnEnter: !0
          }), IF && (0, gF.jsx)(Xz, {
            pending: "pending" === RF.status
          }), IF && (0, gF.jsx)("div", {
            ...(0, CF.U)({
              disabled: qF
            }),
            "aria-label": iF("store:clearRecipient"),
            title: iF("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: FF => {
              FF.stopPropagation(), qF || xF()
            },
            children: (0, gF.jsx)(tF.e, {
              name: "xmark"
            })
          })]
        }, zF), EF && (0, gF.jsx)("div", {
          className: WF()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: nF
          }),
          role: "status",
          children: iF(EF)
        })]
      })
    }
    var mz = pF(7887),
      Iz = pF(1781),
      Mz = pF(5203),
      Tz = pF(4619),
      Lz = pF(36091),
      xz = pF(5225),
      fz = pF(3861),
      az = pF(7892);

    function Vz(FF) {
      var jF, pF;
      let {
        wearer: oF,
        active: vF,
        glow: tF = !0,
        turnable: zF = !1,
        className: CF
      } = FF;
      const {
        t: qF
      } = (0, KF.C)(), iF = (0, HF.useRef)(null), [lF] = (0, HF.useState)(yz.k), [sF] = (0, HF.useState)(az.c), ZF = function(FF) {
        const [jF, pF] = (0, HF.useState)(!1);
        return (0, HF.useEffect)((() => {
          const jF = new IntersectionObserver((FF => {
            pF(FF[FF.length - 1].isIntersecting)
          }));
          return jF.observe(FF.current), () => {
            jF.disconnect()
          }
        }), [FF]), jF
      }(iF), yF = (0, xz.f)("storeRank"), JF = null !== (jF = oF.name) && void 0 !== jF ? jF : qF(oF.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), RF = null !== (pF = oF.cosmetics) && void 0 !== pF ? pF : {}, DF = `${JF}|${JSON.stringify(RF)}`, hF = vF && ZF && !lF && !yF, [bF, OF] = (0, HF.useState)(null);
      hF || null === bF || OF(null);
      const YF = hF && bF === DF;
      return (0, gF.jsxs)("div", {
        ref: iF,
        className: WF()("HyperRankStage", CF, {
          HyperRankStageDrawn: YF
        }),
        children: [tF && (0, gF.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, gF.jsx)(Mt.e, {
          className: "HyperRankStageStandIn"
        }), hF && (0, gF.jsx)(Ez, {
          name: JF,
          cosmetics: RF,
          tryOn: sF,
          turnable: zF,
          onDrawn: () => {
            OF(DF)
          }
        }, DF), (0, gF.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function Ez(FF) {
      let {
        name: jF,
        cosmetics: pF,
        tryOn: oF,
        turnable: vF,
        onDrawn: tF
      } = FF;
      const KF = (0, HF.useRef)(null),
        zF = (0, HF.useRef)(0),
        CF = (0, HF.useRef)(null),
        qF = (0, HF.useMemo)((() => {
          var FF;
          return {
            name: jF,
            ranks: [eF.h.rank],
            nameColour: null !== (FF = pF.nameColour) && void 0 !== FF ? FF : Dz.d
          }
        }), [jF, pF.nameColour]),
        iF = FF => {
          var jF;
          (null === (jF = CF.current) || void 0 === jF ? void 0 : jF.pointerId) === FF.pointerId && (CF.current = null)
        },
        lF = vF ? {
          onPointerDown: FF => {
            0 === FF.button && (CF.current = {
              pointerId: FF.pointerId,
              x: FF.clientX
            }, FF.currentTarget.setPointerCapture(FF.pointerId))
          },
          onPointerMove: FF => {
            var jF;
            const pF = CF.current;
            (null === pF || void 0 === pF ? void 0 : pF.pointerId) === FF.pointerId && (zF.current -= (FF.clientX - pF.x) * Lz.d, pF.x = FF.clientX, null === (jF = KF.current) || void 0 === jF || jF.turnCamera(zF.current))
          },
          onPointerUp: iF,
          onPointerCancel: iF
        } : {};
      return (0, gF.jsx)("div", {
        className: WF()("HyperRankStageLive", {
          HyperRankStageTurnable: vF
        }),
        ...lF,
        children: (0, gF.jsx)(HF.Suspense, {
          fallback: null,
          children: (0, gF.jsx)(fz.d, {
            ref: KF,
            owner: "storeRank",
            framing: "showcase",
            forcedCosmetics: oF,
            nametag: qF,
            onReady: () => {
              var FF;
              null === (FF = KF.current) || void 0 === FF || FF.setAllCosmetics(pF)
            },
            onDrawn: tF
          })
        })
      })
    }

    function dz(FF) {
      let {
        wearer: jF
      } = FF;
      return (0, gF.jsx)(Vz, {
        className: "HyperRankShowcase",
        wearer: jF,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var nz = pF(7879),
      Bz = pF(3177);
    const Az = pF.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Uz() {
      (0, Bz.g)(Az, {
        lowPriority: !1
      })
    }

    function ez() {
      const {
        t: FF
      } = (0, KF.C)(), [jF, pF] = (0, HF.useState)("starting"), oF = (0, HF.useRef)(null), vF = (0, sp.b)(), WF = (0, HF.useRef)(null), zF = (0, HF.useCallback)((() => {
        const FF = oF.current;
        null !== FF.error && FF.load();
        const jF = FF.play();
        WF.current = jF, jF.catch((FF => {
          (0, Mz.c)("Failed to play Super Rank video", FF), vF.current && WF.current === jF && pF("failed")
        }))
      }), [vF]);
      return (0, HF.useEffect)((() => {
        const FF = oF.current;
        let jF;

        function pF() {
          clearTimeout(jF), jF = setTimeout(zF, 3e3)
        }
        return zF(), FF.addEventListener("ended", pF), () => {
          clearTimeout(jF), FF.removeEventListener("ended", pF)
        }
      }), [zF]), (0, gF.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, gF.jsx)("video", {
          ref: oF,
          src: `${dj.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Az,
          muted: !0,
          playsInline: !0,
          controls: "playing" === jF,
          onPlaying: () => {
            pF("playing")
          },
          onError: () => {
            pF("failed")
          }
        }), ("failed" === jF || "loading" === jF) && (0, gF.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, gF.jsx)(CF.f, {
            ariaLabel: FF("general:play"),
            loading: "loading" === jF,
            onClick: () => {
              pF("loading"), zF()
            },
            touchPressOn: "pointerup",
            children: (0, gF.jsx)(tF.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function Gz(FF) {
      let {
        tierId: jF,
        wearer: pF,
        onBack: HF,
        cta: oF,
        recipient: vF,
        afterCta: tF
      } = FF;
      const {
        t: zF
      } = (0, KF.C)(), qF = "hyper" === (0, GF.j)(jF).look;
      return (0, gF.jsxs)("div", {
        className: WF()("StoreSuperRankDetail", {
          StoreHyperRankDetail: qF
        }),
        children: [(0, gF.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, gF.jsx)(CF.c, {
            className: "StoreDetailBackButton",
            onClick: HF,
            padBack: !0,
            children: zF("general:back")
          }), (0, gF.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, gF.jsx)(GF.c, {
              tierId: jF
            })
          }), vF]
        }), (0, gF.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [qF && (0, gF.jsx)(dz, {
            wearer: pF
          }), !qF && (0, gF.jsx)(ez, {}), (0, gF.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [qF && (0, gF.jsx)(nz.e, {}), !qF && (0, gF.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, gF.jsx)(Tz.c, {
                tierId: jF
              })
            }), (0, gF.jsxs)("div", {
              className: "StoreTileActions",
              children: [oF, tF]
            })]
          })]
        })]
      })
    }
    var Sz = pF(36102);

    function wz() {
      const {
        t: FF
      } = (0, KF.C)();
      return (0, gF.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, gF.jsxs)("li", {
          children: [(0, gF.jsx)(tF.e, {
            name: "check"
          }), (0, gF.jsx)(mz.f, {
            text: FF("store:colourfulNames")
          })]
        }), (0, gF.jsxs)("li", {
          children: [(0, gF.jsx)(tF.e, {
            name: "check"
          }), FF("store:perkCapes")]
        }), (0, gF.jsxs)("li", {
          children: [(0, gF.jsx)(tF.e, {
            name: "check"
          }), FF("store:perkNoAdverts")]
        }), (0, gF.jsxs)("li", {
          children: [(0, gF.jsx)(tF.e, {
            name: "check"
          }), FF("store:perkFriends", {
            count: (0, Yj.c)(["super"])
          })]
        })]
      })
    }

    function cz(FF, jF) {
      return 1 === jF ? FF("store:oneDayLeft") : FF("store:daysLeft", {
        days: jF
      })
    }

    function uz(FF) {
      let {
        daysLeft: jF,
        totalDays: pF,
        urgent: HF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)(), vF = pF > 0 ? Math.min(1, Math.max(.03, jF / pF)) : 1;
      return (0, gF.jsxs)("div", {
        className: WF()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: HF
        }),
        children: [(0, gF.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: cz(oF, jF)
        }), (0, gF.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, gF.jsx)("i", {
            style: {
              width: 100 * vF + "%"
            }
          })
        })]
      })
    }

    function rz(FF) {
      var jF;
      let {
        state: pF,
        urgent: oF,
        daysLeft: vF,
        totalDays: tF,
        recipientHasSuperRank: zF,
        busy: CF,
        highlight: qF,
        onOpen: iF,
        onAct: lF,
        onNeedRecipient: sF,
        onLogin: ZF,
        wearer: yF,
        live: JF
      } = FF;
      const {
        t: RF
      } = (0, KF.C)(), DF = Date.now(), bF = (0, GF.n)(DF), OF = "hyper" === bF.look, YF = OF ? void 0 : Uz, XF = (0, mz.n)(pF), QF = (0, GF.o)(DF), {
        days: mF
      } = QF.product, IF = RF("store:recipientHasSuperRank", {
        giftDays: mF
      }), MF = null === (jF = bj("subscribed" === pF)) || void 0 === jF ? void 0 : jF.text, TF = OF && !XF && "subscribed" !== pF && "pending" !== pF && (0, rF.subscriptionsSold)() && !(0, hF.isMobileApp)(), [LF, xF] = (0, HF.useState)(!0);
      return (0, gF.jsxs)("div", {
        className: WF()("StoreTile StoreSuperRankTile", {
          StoreTileGift: XF,
          StoreSuperRankTileUrgent: "recharge" === pF && oF,
          StoreSuperRankTileWithChip: zF,
          StoreSuperRankTileGiftReady: "gift" === pF,
          StoreHyperRankTile: OF
        }),
        ...(0, mz.l)(RF(bF.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: YF,
        onFocus: YF,
        onClick: iF,
        children: [OF && (0, gF.jsx)(Vz, {
          className: "StoreHyperRankTileStage",
          wearer: yF,
          active: JF
        }), !OF && (0, gF.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${bF.artUrl})`
          }
        }), XF && (0, gF.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, gF.jsxs)("div", {
          className: "StoreTileContent",
          children: [zF && (0, gF.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: IF,
            children: IF
          }), (0, gF.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, gF.jsx)(GF.c, {
              tierId: (0, SF.f)(DF).id
            })
          }), XF && (0, gF.jsx)("div", {
            className: "StoreTilePitch",
            children: RF("store:giftPitch", {
              days: mF
            })
          }), "recharge" === pF && (0, gF.jsx)(uz, {
            daysLeft: vF,
            totalDays: tF,
            urgent: oF
          }), MF && (0, gF.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, gF.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: MF
            })
          }), OF && (0, gF.jsx)(nz.i, {}), !OF && (0, gF.jsx)(wz, {}), (0, gF.jsxs)("div", {
            className: "StoreTileActions",
            children: [TF && (0, gF.jsx)(Sz.e, {
              onOfferedChange: xF
            }), (0, Iz.f)(QF.product.tierId, DF) && (0, gF.jsx)(mz.i, {
              state: pF,
              item: "superRank",
              price: QF.price,
              busy: CF,
              highlight: qF,
              secondary: TF && LF,
              onAct: lF,
              onNeedRecipient: sF,
              onLogin: ZF
            }), "needsRecipient" === pF && (0, gF.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: RF("store:pickRecipientFirst")
            }), "recharge" === pF && oF && (0, gF.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === vF ? RF("store:endsInOneDay") : RF("store:endsInDays", {
                days: vF
              })
            })]
          })]
        })]
      })
    }
    var kz = pF(1768),
      Pz = pF(1673),
      Nz = pF(5303),
      FC = pF(5193);

    function jC() {
      return (0, gF.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var pC = pF(1569),
      HC = pF(1777),
      oC = pF(36104);

    function vC(FF) {
      let {
        character: jF,
        drawn: pF,
        onDrawn: oF
      } = FF;
      const vF = (0, HF.useRef)(null),
        tF = (0, oC.e)(jF);
      return (0, gF.jsx)("div", {
        className: WF()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: pF
        }),
        children: (0, gF.jsx)(HF.Suspense, {
          fallback: null,
          children: (0, gF.jsx)(fz.d, {
            ref: vF,
            framing: "store",
            turntableFromYaw: pF ? tF.yaw : null,
            onReady: () => {
              var FF, pF;
              null === (FF = vF.current) || void 0 === FF || FF.setOrbit(tF), null === (pF = vF.current) || void 0 === pF || pF.setAllCosmetics(HC.c[jF].cosmetics)
            },
            onDrawn: oF
          })
        })
      })
    }
    var WC = pF(4582),
      tC = pF(4530),
      KC = pF(4533);
    const zC = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      CC = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function qC(FF) {
      var jF;
      let {
        tile: pF,
        design: oF,
        seasonPass: vF,
        canGoLive: zF,
        live: CF,
        busy: qF,
        highlight: iF,
        onLiveStart: lF,
        onLiveEnd: sF,
        onOpen: ZF,
        onAct: yF,
        onNeedRecipient: JF,
        onLogin: RF
      } = FF;
      const {
        t: DF
      } = (0, KF.C)(), {
        pack: hF,
        state: bF
      } = pF, OF = PK.c[hF], YF = (0, PK.g)(hF), XF = (0, Rz.n)(hF), QF = Wz.k[XF], mF = CC.has(XF), {
        tier: IF
      } = OF, MF = (0, KC.h)(hF), TF = "legendary" === IF || "mythic" === IF, LF = (0, HF.useRef)(null);
      (0, pC.b)(LF, "epic" === IF || TF || mF);
      const [xF, fF] = (0, HF.useState)(!1);
      return !CF && xF && fF(!1), (0, gF.jsxs)("div", {
        ref: LF,
        className: WF()("StoreCharacterCard", `StoreCharacterCard${oF}`, zC[IF], {
          StoreCharacterCardOwned: "owned" === bF || "recipientOwns" === bF,
          StoreCharacterCardGift: (0, mz.n)(bF),
          StoreCharacterCardItem: void 0 === YF
        }),
        onPointerMove: FF => {
          "mouse" !== FF.pointerType || 0 === FF.movementX && 0 === FF.movementY || !zF || CF || void 0 === YF || lF()
        },
        onPointerLeave: sF,
        children: [(0, gF.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: QF && (0, gF.jsx)(QF, {
            simple: !0
          })
        }), TF && (0, gF.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, gF.jsxs)(EF.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, kz.g)({
            kind: "pack",
            pack: hF
          }, Date.now()),
          "data-store-item": hF,
          onClick: FF => {
            (0, Pz.d)(FF) && (FF.preventDefault(), ZF())
          },
          children: [(0, gF.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, gF.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, gF.jsx)("div", {
              className: WF()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: xF
              }),
              style: {
                backgroundImage: `url(${(0,Rz.u)(hF)})`
              }
            }), CF && void 0 !== YF && (0, gF.jsx)(vC, {
              character: YF,
              drawn: xF,
              onDrawn: () => {
                fF(!0)
              }
            })]
          }), (0, gF.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (jF = OF.displayName) && void 0 !== jF ? jF : hF
          }), (0, gF.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, gF.jsx)(WC.d, {
              tier: IF
            }), MF && (0, gF.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, gF.jsx)(tF.e, {
                name: "film"
              }), DF("packPerks:badgeAnimated")]
            }), null !== vF && (0, Nz.H)(vF, hF) && (0, gF.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: DF("store:inBlockPass", {
                emoji: vF.emoji
              })
            })]
          })]
        }), (0, gF.jsx)("div", {
          className: "StoreCharacterScrim"
        }), mF && (0, gF.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, gF.jsx)(jC, {})
        }), (0, gF.jsx)(tC.d, {
          pack: hF,
          iconOnly: !0,
          className: WF()({
            PackAnimatedBadgeBelowOwned: "owned" === bF
          })
        }), "owned" === bF && (0, gF.jsx)("span", {
          className: "StoreCharacterOwned",
          title: DF("general:owned"),
          "aria-label": DF("general:owned"),
          children: (0, gF.jsx)(tF.e, {
            name: "check"
          })
        }), (0, gF.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, gF.jsx)(mz.i, {
            state: bF,
            item: hF,
            price: (0, NK.i)(hF),
            busy: qF,
            highlight: iF,
            onAct: yF,
            onNeedRecipient: JF,
            onLogin: RF
          })
        })]
      })
    }

    function gC(FF) {
      let {
        tiles: jF,
        busy: pF,
        highlightItem: oF,
        onOpen: vF,
        onAct: WF,
        onNeedRecipient: tF,
        onLogin: KF,
        livePack: zF,
        setLivePack: CF
      } = FF;
      const qF = (0, FC.s)("storeCharacterCardFoil"),
        iF = (0, FC.s)("storeCharacterCardSpotlight"),
        lF = qF ? "Foil" : iF ? "Spotlight" : "Showcase",
        [sF] = (0, HF.useState)(yz.k),
        ZF = (0, jW.h)(Date.now());
      return (0, gF.jsx)("div", {
        className: "StoreCharacterGrid",
        children: jF.map((FF => (0, gF.jsx)(qC, {
          tile: FF,
          design: lF,
          seasonPass: ZF,
          canGoLive: !sF,
          live: zF === FF.pack,
          busy: pF,
          highlight: oF === FF.pack,
          onLiveStart: () => {
            CF(FF.pack)
          },
          onLiveEnd: () => {
            CF((jF => jF === FF.pack ? null : jF))
          },
          onOpen: () => {
            vF(FF.pack)
          },
          onAct: () => {
            WF(FF.pack)
          },
          onNeedRecipient: tF,
          onLogin: () => {
            KF(FF.pack)
          }
        }, FF.pack)))
      })
    }
    var iC = pF(36116);

    function lC(FF) {
      let {
        title: jF
      } = FF;
      return (0, gF.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, gF.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: jF
        })
      })
    }

    function sC(FF) {
      let {
        mountAtOnce: jF,
        children: pF
      } = FF;
      const oF = (0, HF.useRef)(null),
        [vF, WF] = (0, HF.useState)(jF),
        tF = (0, iC.c)();
      return (0, HF.useLayoutEffect)((() => {
        const FF = oF.current;
        FF && FF.getBoundingClientRect().top < FF.parentElement.getBoundingClientRect().bottom && WF(!0)
      }), []), vF || tF ? (0, gF.jsx)(gF.Fragment, {
        children: pF
      }) : (0, gF.jsx)("div", {
        ref: oF
      })
    }

    function ZC(FF) {
      let {
        layout: jF,
        mountAtOnce: pF,
        bundleGift: oF,
        superRankTotalDays: vF,
        busy: WF,
        highlightItem: tF,
        onOpen: zF,
        onAct: CF,
        onNeedRecipient: qF,
        onLogin: iF,
        dailyDropTile: lF,
        dealBanner: sF,
        rankWearer: ZF
      } = FF;
      const {
        t: yF
      } = (0, KF.C)(), JF = jF.packs.filter((FF => void 0 === (0, PK.g)(FF.pack) && !(0, PK.m)(FF.pack))), RF = jF.packs.filter((FF => void 0 !== (0, PK.g)(FF.pack))), DF = jF.packs.filter((FF => (0, PK.m)(FF.pack))), [hF, bF] = (0, HF.useState)(null), OF = null === hF;
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(yj.e, {
          className: "StoreSuperGems",
          gift: oF,
          highlightSku: tF,
          leadingTile: lF,
          afterLeadingTile: sF
        }), null !== jF.superRank && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(lC, {
            title: yF("store:rank")
          }), (0, gF.jsx)(rz, {
            state: jF.superRank.state,
            urgent: jF.superRank.urgent,
            daysLeft: jF.superRankDaysLeft,
            totalDays: vF,
            recipientHasSuperRank: jF.recipientHasSuperRank,
            wearer: ZF,
            live: OF,
            busy: WF,
            highlight: "superRank" === tF,
            onOpen: () => {
              zF("superRank")
            },
            onAct: () => {
              CF("superRank")
            },
            onNeedRecipient: qF,
            onLogin: () => {
              iF("superRank")
            }
          })]
        }), (0, gF.jsxs)(sC, {
          mountAtOnce: pF,
          children: [(0, gF.jsx)(lC, {
            title: yF("store:bundles")
          }), (0, gF.jsx)("div", {
            className: "StorePackGrid",
            children: JF.map((FF => (0, gF.jsx)(mz.e, {
              pack: FF.pack,
              state: FF.state,
              busy: WF,
              onOpen: () => {
                zF(FF.pack)
              },
              onAct: () => {
                CF(FF.pack)
              },
              onNeedRecipient: qF,
              onLogin: () => {
                iF(FF.pack)
              }
            }, FF.pack)))
          }), (0, gF.jsxs)(sC, {
            mountAtOnce: pF,
            children: [(0, gF.jsx)(lC, {
              title: yF("store:characters")
            }), (0, gF.jsx)(gC, {
              tiles: RF,
              busy: WF,
              highlightItem: tF,
              onOpen: zF,
              onAct: CF,
              onNeedRecipient: qF,
              onLogin: iF,
              livePack: hF,
              setLivePack: bF
            }), DF.length > 0 && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsx)(lC, {
                title: yF("store:premiumItems")
              }), (0, gF.jsx)(gC, {
                tiles: DF,
                busy: WF,
                highlightItem: tF,
                onOpen: zF,
                onAct: CF,
                onNeedRecipient: qF,
                onLogin: iF,
                livePack: hF,
                setLivePack: bF
              })]
            })]
          })]
        })]
      })
    }

    function yC(FF) {
      let {
        giftName: jF,
        onChooseRecipient: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return jF ? (0, gF.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: HF("store:giftFor", {
          name: jF
        }),
        children: [zz.d, " ", HF("store:giftFor", {
          name: jF
        })]
      }) : (0, gF.jsxs)("div", {
        ...(0, CF.U)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: pF,
        children: [zz.d, " ", HF("store:chooseRecipient")]
      })
    }

    function JC(FF) {
      return (0, SF.b)(Date.now()) ? (0, gF.jsx)(DC, {
        ...FF
      }) : (0, gF.jsx)(RC, {
        ...FF
      })
    }

    function RC(FF) {
      let {
        state: jF,
        wearer: pF,
        mode: HF,
        giftName: oF,
        busy: vF,
        highlight: WF,
        purchaseError: tF,
        onBack: zF,
        onChooseRecipient: CF,
        onAct: qF,
        onLogin: iF
      } = FF;
      const {
        t: lF
      } = (0, KF.C)(), sF = bj("gift" !== HF);
      return (0, gF.jsx)(Gz, {
        tierId: eF.v.id,
        wearer: pF,
        onBack: zF,
        recipient: "gift" === HF && (0, gF.jsx)(yC, {
          giftName: oF,
          onChooseRecipient: CF
        }),
        cta: (0, gF.jsx)(mz.i, {
          state: jF,
          item: "superRank",
          price: (0, GF.o)(Date.now()).price,
          busy: vF,
          highlight: WF,
          onAct: qF,
          onNeedRecipient: CF,
          onLogin: iF
        }),
        afterCta: (0, gF.jsxs)(gF.Fragment, {
          children: [sF && (0, gF.jsx)("span", {
            className: "StoreTileNote",
            children: sF.text
          }), (null === sF || void 0 === sF ? void 0 : sF.manageUrl) && (0, gF.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: sF.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: lF("payments:manageSubscription")
          }), tF && (0, gF.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: lF(tF)
          })]
        })
      })
    }

    function DC(FF) {
      let {
        state: jF,
        daysLeft: pF,
        wearer: oF,
        mode: vF,
        giftName: WF,
        busy: tF,
        highlight: zF,
        purchaseError: CF,
        onBack: qF,
        onChooseRecipient: iF,
        onAct: lF,
        onLogin: sF
      } = FF;
      const {
        t: ZF
      } = (0, KF.C)(), yF = Date.now(), JF = "gift" !== vF, RF = JF && "subscribed" === jF, DF = JF && !RF && "pending" !== jF && (0, rF.subscriptionsSold)(), [hF, bF] = (0, HF.useState)(!0);
      return (0, gF.jsx)(Gz, {
        tierId: eF.h.id,
        wearer: oF,
        onBack: qF,
        recipient: !JF && (0, gF.jsx)(yC, {
          giftName: WF,
          onChooseRecipient: iF
        }),
        cta: (0, gF.jsxs)(gF.Fragment, {
          children: ["recharge" === jF && pF > 0 && (0, gF.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: cz(ZF, pF)
          }), DF && (0, gF.jsx)(Sz.e, {
            onOfferedChange: bF
          }), JF && (0, gF.jsx)(Rj, {
            showing: !0
          }), !RF && (0, Iz.f)(eF.h.id, yF) && (0, gF.jsx)(mz.i, {
            state: jF,
            item: "superRank",
            price: (0, GF.o)(yF).price,
            busy: tF,
            highlight: zF,
            secondary: DF && hF,
            onAct: lF,
            onNeedRecipient: iF,
            onLogin: sF
          })]
        }),
        afterCta: CF && (0, gF.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ZF(CF)
        })
      })
    }

    function hC() {}

    function bC() {
      const {
        userContext: FF
      } = (0, JF.c)();
      return "true" === new URLSearchParams(window.location.search).get("tempSubscription") && FF.playerHasRank("developer") ? (0, gF.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, gF.jsx)(Sz.e, {
          onOfferedChange: hC
        })
      }) : null
    }
    var OC = pF(3764);

    function YC(FF) {
      let {
        state: jF,
        view: pF,
        claiming: oF,
        onOpen: vF
      } = FF;
      const {
        t: tF
      } = (0, KF.C)(), qF = (0, HF.useRef)(null), iF = "ready" === pF.kind;
      return (0, pC.b)(qF, iF), (0, gF.jsxs)("div", {
        ref: qF,
        className: WF()("DailyDropTile", {
          DailyDropTileReady: iF
        }),
        children: [iF && (0, gF.jsx)(zF.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, gF.jsx)("div", {
          className: "DailyDropTileTitle",
          children: tF("dailyDrop:name")
        }), (0, gF.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, gF.jsx)(OC.b, {
            className: "DailyDropTileBlock"
          }), (0, gF.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, gF.jsx)("span", {
              children: tF("dailyDrop:basicItems")
            }), " ", (0, gF.jsx)("span", {
              children: tF("dailyDrop:collected", {
                count: jF.collected.length,
                total: jF.total
              })
            })]
          })]
        }), "ready" === pF.kind && (0, gF.jsx)(CF.l, {
          className: "DailyDropTileOpen",
          onClick: vF,
          loading: oF,
          children: tF("dailyDrop:open")
        }), "waiting" === pF.kind && (0, gF.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: tF("dailyDrop:nextIn", {
            count: pF.hours
          })
        })]
      })
    }
    var XC = pF(3232);
    const QC = Math.PI / 180;

    function mC(FF) {
      return FF / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function IC(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const HF = (FF / (2 * Math.PI / pF) % pF + pF) % pF;
      let oF = null,
        vF = 1 / 0;
      for (let WF = 0; WF < pF; WF++) {
        if (!jF[WF]) continue;
        const FF = Math.abs(WF - HF),
          tF = Math.min(FF, pF - FF);
        tF < vF && (oF = WF, vF = tF)
      }
      return oF
    }

    function MC(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const HF = IC(FF, jF, pF);
      if (null === HF) return FF;
      const oF = mC(HF, pF) - FF;
      return FF + oF - 2 * Math.PI * Math.round(oF / (2 * Math.PI))
    }
    const TC = 32;

    function LC(FF) {
      if (0 === FF.width || 0 === FF.height) return !0;
      const jF = document.createElement("canvas");
      jF.width = TC, jF.height = TC;
      const pF = jF.getContext("2d", {
        willReadFrequently: !0
      });
      if (!pF) return !0;
      pF.drawImage(FF, 0, 0, TC, TC);
      const {
        data: HF
      } = pF.getImageData(0, 0, TC, TC);
      for (let oF = 3; oF < HF.length; oF += 4)
        if (HF[oF] > 0) return !1;
      return !0
    }

    function xC(FF) {
      FF.width = 0, FF.height = 0
    }

    function fC() {
      return "hidden" === document.visibilityState
    }
    async function aC(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (fC() ? new Promise((FF => {
          const jF = () => {
            fC() || (document.removeEventListener("visibilitychange", jF), FF())
          };
          document.addEventListener("visibilitychange", jF)
        })) : Promise.resolve());
        const pF = Math.min(jF(), 1e3);
        if (pF <= 0) return null;
        const HF = await FF.captureFrame(pF);
        if (null !== HF || !fC()) return null !== HF && LC(HF) ? (xC(HF), null) : HF
      }
    }
    async function VC(FF, jF) {
      const pF = performance.now();
      let HF = 0,
        oF = fC() ? pF : null;
      const vF = () => {
          fC() ? oF ??= performance.now() : null !== oF && (HF += performance.now() - oF, oF = null)
        },
        WF = () => {
          const FF = performance.now();
          return 3e3 - (FF - pF - HF - (null === oF ? 0 : FF - oF))
        };
      document.addEventListener("visibilitychange", vF);
      try {
        let pF = await aC(FF);
        for (; null === pF && jF() && WF() > 0;) pF = await aC(FF, WF);
        return pF
      } finally {
        document.removeEventListener("visibilitychange", vF)
      }
    }

    function EC(FF) {
      let {
        cosmetics: jF
      } = FF;
      return (0, gF.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, gF.jsx)(hz.d, {
          cosmetics: jF
        })
      })
    }

    function dC(FF) {
      let {
        worn: jF,
        Vv: pF,
        Ev: oF,
        prompting: vF,
        className: zF
      } = FF;
      const {
        t: CF
      } = (0, KF.C)(), qF = (0, HF.useRef)(null), [iF, lF] = (0, HF.useState)(null), [sF, ZF] = (0, HF.useState)(!1), [yF, JF] = (0, HF.useState)(!1), RF = (0, HF.useRef)([]), DF = (0, HF.useRef)(null), hF = (0, HF.useRef)(0), bF = (0, HF.useRef)(null), OF = (0, HF.useRef)(!0), YF = (0, HF.useCallback)((() => {
        const FF = DF.current,
          jF = RF.current,
          pF = IC(hF.current, jF),
          HF = null === pF ? null : jF[pF],
          oF = null === FF || void 0 === FF ? void 0 : FF.getContext("2d");
        FF && HF && oF && (FF.width === HF.width && FF.height === HF.height || (FF.width = HF.width, FF.height = HF.height), oF.clearRect(0, 0, FF.width, FF.height), oF.drawImage(HF, 0, 0))
      }), []);
      async function XF(FF, jF) {
        const pF = performance.now(),
          HF = () => qF.current === FF;
        let oF = 0;
        for (const vF of function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const jF = [],
              pF = new Set;
            for (let HF = FF / 2; HF >= 1 && Number.isInteger(HF); HF /= 2)
              for (let oF = 0; oF < FF; oF += HF) pF.has(oF) || (pF.add(oF), jF.push(oF));
            for (let HF = 0; HF < FF; HF++) pF.has(HF) || jF.push(HF);
            return jF
          }()) {
          if (!HF()) break;
          FF.turnCamera(mC(vF));
          const pF = 0 === vF ? await VC(jF, HF) : await aC(jF);
          if (!HF()) {
            null !== pF && xC(pF);
            break
          }
          if (null !== pF) RF.current[vF] = pF, oF++, 0 === vF && lF("stills");
          else if (0 === vF) break
        }
        oF > 0 && console.info(`Lucky Skin Block's Before: ${oF} stills in ${Math.round(performance.now()-pF)} ms`)
      }

      function mF(FF) {
        var jF, pF;
        (null === (jF = bF.current) || void 0 === jF ? void 0 : jF.pointerId) === FF.pointerId && (bF.current = null, OF.current || (hF.current = MC(hF.current, RF.current), YF(), null === (pF = qF.current) || void 0 === pF || pF.turnCamera(hF.current)))
      }(0, HF.useEffect)((() => {
        "stills" === iF && YF()
      }), [iF, YF]), (0, HF.useEffect)((() => () => {
        for (const FF of RF.current) FF && xC(FF);
        RF.current = []
      }), []);
      const IF = vF && !yF,
        MF = IF ? {
          onPointerDown: FF => {
            null === bF.current && (FF.currentTarget.setPointerCapture(FF.pointerId), bF.current = {
              pointerId: FF.pointerId,
              startX: FF.clientX,
              startTurn: hF.current
            })
          },
          onPointerMove: FF => {
            const jF = bF.current;
            var pF;
            null !== jF && jF.pointerId === FF.pointerId && (hF.current = jF.startTurn - (FF.clientX - jF.startX) * QC, YF(), OF.current || null === (pF = qF.current) || void 0 === pF || pF.turnCamera(hF.current))
          },
          onPointerUp: mF,
          onPointerCancel: mF
        } : {};
      return (0, gF.jsxs)("div", {
        className: WF()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: IF
        }, zF),
        children: [(0, gF.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, gF.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...MF,
            children: ["stills" === iF && (0, gF.jsx)("canvas", {
              ref: DF,
              className: "DailyDropRevealBeforeStill"
            }), "head" === iF && (0, gF.jsx)(EC, {
              cosmetics: jF
            }), null === iF && (0, gF.jsx)(QF.b, {})]
          }), (0, gF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: CF("dailyDrop:before")
          })]
        }), (0, gF.jsx)(tF.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, gF.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, gF.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, gF.jsx)("div", {
              className: WF()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: sF
              }),
              children: (0, gF.jsx)(HF.Suspense, {
                fallback: null,
                children: (0, gF.jsx)(fz.d, {
                  onNoWebGl: () => {
                    lF("head"), JF(!0)
                  },
                  ref: qF,
                  onReady: () => {
                    var FF, pF;
                    null === (FF = qF.current) || void 0 === FF || FF.resetCamera(), null === (pF = qF.current) || void 0 === pF || pF.setAllCosmetics(jF)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const FF = qF.current;
                        if (!FF) return;
                        const jF = FF.getDevTools();
                        try {
                          jF && await XF(FF, jF)
                        } catch (vF) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", vF)
                        } finally {
                          OF.current = !1
                        }
                        if (qF.current !== FF) return;
                        RF.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Jp.r)("daily_drop.before_head", "no_front_still"), lF("head")), null === bF.current && (hF.current = MC(hF.current, RF.current)), FF.turnCamera(hF.current), YF(), FF.updateCosmetic(pF, oF);
                        const HF = new Promise((FF => {
                          setTimeout(FF, 1e4)
                        }));
                        await Promise.race([FF.ensureReadyForCapture(pF), HF]).catch((FF => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", FF)
                        })), qF.current === FF && ZF(!0)
                      }()
                    }))
                  }
                })
              })
            }), yF && (eW.P.includes(pF) ? (0, gF.jsx)(EC, {
              cosmetics: {
                ...jF,
                [pF]: oF
              }
            }) : (0, gF.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,XC.i)(pF,oF).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !sF && !yF && (0, gF.jsx)(QF.b, {}), (0, gF.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...MF
            })]
          }), (0, gF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: CF("dailyDrop:after")
          })]
        })]
      })
    }
    const nC = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      BC = {
        opening: 900,
        shrinking: 700
      };

    function AC(FF) {
      let {
        drop: jF,
        onClose: pF
      } = FF;
      const {
        t: oF
      } = (0, KF.C)(), {
        userContext: vF
      } = (0, JF.c)(), {
        state: zF,
        view: qF
      } = (0, Jp.w)(), [iF, lF] = (0, HF.useState)("closed"), [sF] = (0, HF.useState)((() => ({
        ...vF.getPlayerCosmetics()
      }))), [ZF] = (0, HF.useState)((() => (0, Jp.h)(jF, sF))), [yF, RF] = (0, HF.useState)(!1), [DF, hF] = (0, HF.useState)(!1), [bF] = (0, HF.useState)((() => null === zF ? Promise.resolve(null) : Op(zF))), [OF, YF] = (0, HF.useState)(null), XF = (0, sp.b)(), {
        gameState: QF
      } = (0, IF.p)(["gameState"]);
      async function mF() {
        const FF = await bF;
        XF.current && (null === FF ? (pF(), async function(FF) {
          let jF = null;
          try {
            const pF = await bp();
            null === FF || FF.remindersOn || null !== hp.j.getItem(pF) || (jF = pF)
          } catch (HF) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", HF)
          }
          if (null === jF) return void await (0, Rp.o)("dailyDrop");
          const pF = jF;
          await (0, Rp.o)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              hp.j.setItem(pF, !0), Xp(null)
            }
          })
        }(zF)) : ((0, Rp.h)(), YF(FF), lF("remind")))
      }

      function MF(FF) {
        null !== OF && function(FF, jF) {
          hp.j.setItem(FF.askedKey, !0), (0, lp.f)(), (0, Jp.r)("daily_drop.remind", jF ? "yes" : "no"), jF && Xp(FF.requester)
        }(OF, FF), pF()
      }(0, HF.useEffect)((() => {
        (0, Jp.r)("daily_drop.reveal_step", iF)
      }), [iF]), (0, HF.useEffect)((() => {
        const FF = BC[iF];
        if (void 0 === FF) return;
        const jF = setTimeout((() => {
          lF(nC[iF])
        }), FF);
        return () => {
          clearTimeout(jF)
        }
      }), [iF]);
      const TF = oF(`dailyDrop:kind_${ZF.Vv}`),
        LF = zF && oF("dailyDrop:collected", {
          count: zF.collected.length,
          total: zF.total
        }),
        xF = "revealed" === iF || "shrinking" === iF,
        fF = "equip" !== iF && "remind" !== iF;
      return (0, gF.jsx)(gW.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === iF ? () => {
          MF(!1)
        } : pF,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, gF.jsxs)("div", {
          className: WF()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === iF,
            DailyDropRevealShrinking: "shrinking" === iF,
            DailyDropRevealFiguresShown: "shrinking" === iF || "equip" === iF || "remind" === iF
          }),
          children: [(0, gF.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, gF.jsx)(dC, {
              className: "DailyDropRevealStageFigures",
              worn: sF,
              Vv: ZF.Vv,
              Ev: ZF.Ev,
              prompting: !fF
            }), ("closed" === iF || "opening" === iF) && (0, gF.jsx)(OC.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === iF
            }), xF && (0, gF.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, gF.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,XC.i)(ZF.Vv,ZF.Ev).previewTex}.png`,
                alt: TF,
                draggable: !1
              })
            })]
          }), fF && (0, gF.jsxs)(gF.Fragment, {
            children: [(0, gF.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, gF.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: xF ? TF : oF("dailyDrop:name")
              }), "closed" === iF && (0, gF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: oF("dailyDrop:tapToOpen")
              }), "revealed" === iF && (0, gF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: oF("dailyDrop:tapToContinue")
              })]
            }), (0, gF.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": oF("closed" === iF ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                lF(nC[iF])
              }
            })]
          }), "equip" === iF && (0, gF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, gF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: TF
            }), (0, gF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: oF("dailyDrop:equipQuestion")
            }), (0, gF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, gF.jsx)(CF.f, {
                className: "DailyDropRevealButton",
                disabled: yF,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Jp.r)("daily_drop.not_now", jF), mF()
                },
                children: oF("dailyDrop:notNow")
              }), (0, gF.jsx)(CF.f, {
                className: "DailyDropRevealButton",
                loading: yF,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Jp.r)("daily_drop.equip", jF), RF(!0), hF(!1);
                    try {
                      await (0, Jp.e)(vF, ZF.Vv, ZF.Ev)
                    } catch (FF) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", FF), RF(!1), void hF(!0)
                    }
                    await mF()
                  }()
                },
                children: oF("dailyDrop:equip")
              })]
            }), DF && (0, gF.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: oF("dailyDrop:equipFailed")
            }), !(0, IF.i)(QF) && (0, gF.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: yF,
              onClick: () => {
                var FF;
                (0, Jp.r)("daily_drop.customise", jF), FF = ZF.Vv, dp.l.Hq(vW, FF), IF.e.set({
                  openEverythingMenuName: Bj.q.CUSTOMISATION
                }), pF()
              },
              children: [oF("dailyDrop:customise"), " ", (0, gF.jsx)(tF.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), LF && (0, gF.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [LF, "waiting" === (null === qF || void 0 === qF ? void 0 : qF.kind) && ` \xb7 ${oF("dailyDrop:nextInInline",{count:qF.hours})}`]
            })]
          }), "remind" === iF && (0, gF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, gF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: oF("dailyDrop:remindTitle")
            }), (0, gF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: oF("dailyDrop:remindSubtitle")
            }), (0, gF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, gF.jsx)(CF.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  MF(!1)
                },
                children: oF("dailyDrop:remindNo")
              }), (0, gF.jsx)(CF.l, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  MF(!0)
                },
                children: oF("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function UC(FF, jF) {
      const {
        t: pF
      } = (0, KF.C)(), oF = function(FF, jF) {
        const {
          state: pF,
          view: oF
        } = (0, Jp.w)(), [vF, WF] = (0, HF.useState)(!1), [tF, KF] = (0, HF.useState)(!1), [zF, CF] = (0, HF.useState)(null), qF = (0, HF.useRef)(null), gF = (0, HF.useRef)(!1), iF = jF && "ready" === (null === oF || void 0 === oF ? void 0 : oF.kind);
        (0, HF.useEffect)((() => {
          FF ? iF && !gF.current && (gF.current = !0, (0, Jp.r)("daily_drop.shown", "tile")) : gF.current = !1
        }), [FF, iF]), (0, HF.useEffect)((() => {
          FF || (yF(), KF(!1))
        }), [FF]);
        const lF = FF && null === zF && !(0, Jp.q)(oF);
        (0, HF.useEffect)((() => {
          lF && IF.e.set({
            openEverythingMenuName: Bj.q.CUSTOMISATION
          })
        }), [lF]);
        const sF = (0, HF.useRef)(!1),
          ZF = (0, HF.useRef)(FF);

        function yF() {
          null !== qF.current && (qF.current = null, CF(null))
        }
        return ZF.current = FF, {
          state: pF,
          view: oF,
          claiming: vF,
          claimFailed: tF,
          reveal: zF,
          open: async function() {
            if (!sF.current) {
              sF.current = !0, WF(!0), KF(!1);
              try {
                const {
                  state: FF,
                  drop: jF
                } = await (0, Jp.d)();
                if (null === FF || null === jF) return;
                if (!ZF.current) return;
                (0, Jp.r)("daily_drop.open", jF), qF.current = {
                  state: FF,
                  drop: jF
                }, CF(qF.current)
              } catch (FF) {
                console.error("Failed to claim the Lucky Skin Block", FF), ZF.current && KF(!0)
              } finally {
                sF.current = !1, WF(!1)
              }
            }
          },
          closeReveal: yF
        }
      }(FF, jF);
      return {
        shown: (0, Jp.q)(oF.view) || null !== oF.reveal,
        tile: oF.state && oF.view && (0, gF.jsx)(YC, {
          state: oF.state,
          view: oF.view,
          claiming: oF.claiming,
          onOpen: oF.open
        }),
        claimFailed: oF.claimFailed && (0, gF.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: pF("dailyDrop:claimFailed")
        }),
        reveal: oF.reveal && (0, gF.jsx)(AC, {
          drop: oF.reveal.drop,
          onClose: oF.closeReveal
        })
      }
    }

    function eC(FF) {
      let {
        show: jF
      } = FF;
      const pF = UC(jF, jF);
      return (0, Dj.C)(jF && pF.shown, (0, Dj.D)(), (FF => {
        (0, Jp.r)("daily_drop.store_only_open", FF)
      })), jF && pF.shown ? (0, gF.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [pF.claimFailed, pF.tile && (0, gF.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: pF.tile
        }), pF.reveal]
      }) : null
    }
    var GC = pF(3779),
      SC = pF(4449),
      wC = pF(36123),
      cC = pF(36139);

    function uC(FF) {
      let {
        view: jF,
        highlight: pF,
        scrollSignal: oF,
        onScrolledIntoView: vF
      } = FF;
      const {
        t: WF
      } = (0, KF.C)(), {
        purchaseUnderWay: tF,
        notice: zF,
        needsLogin: CF,
        buyPack: qF
      } = (0, cC.d)("banner");
      (0, GC.V)(jF.arm, "banner");
      const iF = (0, HF.useRef)(null);
      return (0, HF.useEffect)((() => {
        var FF;
        oF > 0 && (null === (FF = iF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }), vF())
      }), [oF]), (0, gF.jsxs)("div", {
        ref: iF,
        className: "NewPlayerDealBanner",
        children: [(0, gF.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, gF.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: WF("newPlayerDeal:title")
          }), (0, gF.jsx)(wC.e, {
            endsAt: jF.endsAt
          })]
        }), (0, gF.jsx)(wC.i, {
          view: jF,
          needsLogin: CF,
          busy: tF,
          highlight: pF,
          onBuy: FF => {
            qF(jF, FF)
          }
        }), (0, gF.jsx)(SC.f, {
          notice: zF,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    pF(36132);
    var rC = pF(3492),
      kC = pF(3785);

    function PC(FF) {
      let {
        wallet: jF,
        close: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return (0, gF.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, gF.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, gF.jsx)("span", {
            children: HF("newPlayerDeal:giftable")
          }), (0, gF.jsx)(rC.c, {
            amount: (0, Hz.b)(jF)
          }), (0, gF.jsx)("span", {
            children: HF("newPlayerDeal:ungiftable")
          }), (0, gF.jsx)(rC.c, {
            amount: jF.ungiftable
          })]
        }), (0, gF.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: HF("newPlayerDeal:ungiftableWhy")
        }), (0, gF.jsx)(CF.l, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: pF,
          children: HF("general:ok")
        })]
      })
    }

    function NC(FF) {
      Zj.NotificationProvider.showCustomPopup({
        body: jF => (0, gF.jsx)(PC, {
          wallet: FF,
          close: jF
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Fq = {
      kind: "board"
    };
    let jq = !1;

    function pq(FF) {
      return "found" === FF.status || "error" === FF.status && "store:giftRecipientLookupFailed" === FF.error ? FF.name : null
    }(0, Dj.x)(qj.prefetchBillingOfferings);
    const Hq = (0, HF.memo)((function(FF) {
      var jF;
      let {
        show: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), {
        userContext: tF
      } = (0, JF.c)(), zF = (0, rF.usePurchasesAllowed)(), CF = tF !== xF.NULL_USER_CONTEXT, qF = iz(tF, oF), [iF, lF] = (0, DF.c)(), {
        page: sF,
        urlMode: ZF,
        goTo: yF
      } = (0, lz.f)(), RF = function(FF) {
        return "superRank" === FF.kind ? "superRank" : "pack" === FF.kind ? FF.pack : null
      }(sF), {
        openEverythingMenuName: hF,
        gameState: bF
      } = (0, IF.p)(["openEverythingMenuName", "gameState"]), OF = null !== hF, YF = "landingPage" === bF;
      ! function(FF, jF) {
        const [oF] = (0, HF.useState)(yz.k), [vF, WF] = (0, HF.useState)(!1);
        oF && jF && !vF && WF(!0);
        const tF = (0, Wo.x)(),
          KF = oF && vF && FF && !tF;
        (0, HF.useEffect)((() => {
          if (!KF) return;
          let FF = null,
            jF = null,
            HF = null;
          const oF = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Fj.getBillingClient)().purchaseUnderWay,
            vF = () => {
              var pF;
              null === (pF = HF) || void 0 === pF || pF(), HF = null, null !== FF && (clearTimeout(FF), FF = null), null !== jF && (clearTimeout(jF), jF = null)
            },
            WF = () => {
              (0, sz.q)(!1), (0, sz.n)(!1), vF(), FF = setTimeout((() => {
                FF = null, HF = (0, Zz.d)((() => {
                  HF = null, oF() ? WF() : ((0, sz.q)(!0), jF = setTimeout((() => {
                    jF = null, HF = (0, Zz.d)((() => {
                      HF = null, oF() ? WF() : (0, sz.n)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => pF(5846))).then((FF => {
                    FF.startBackgroundGameSetup()
                  }), (FF => {
                    console.warn("Background game setup: its chunk failed to load", FF)
                  })))
                }))
              }), 2e3)
            };
          for (const pF of Jz) window.addEventListener(pF, WF, {
            capture: !0,
            passive: !0
          });
          return WF(), () => {
            for (const FF of Jz) window.removeEventListener(FF, WF, {
              capture: !0
            });
            vF(), (0, sz.q)(!1), (0, sz.n)(!1)
          }
        }), [KF])
      }(oF && OF && YF, "pack" === sF.kind), (0, uF.i)(oF), (0, HF.useEffect)((() => {
        OF && (0, qj.prefetchBillingOfferings)()
      }), [OF]), (0, HF.useEffect)((() => {
        OF && !oF && YF && (0, Rz.y)()
      }), [OF, oF, YF]);
      const [XF, QF] = (0, HF.useState)(0), [mF, MF] = (0, HF.useState)(null), [TF, LF] = (0, HF.useState)(null), [fF, aF] = (0, HF.useState)(null), [VF, EF] = (0, HF.useState)(null), [dF, nF] = (0, HF.useState)(0), BF = (0, HF.useRef)(null), AF = (0, HF.useRef)(null), UF = (0, HF.useRef)(null), eF = (0, HF.useRef)(!1), wF = (0, Dj.D)(), cF = (0, HF.useRef)(0);

      function kF() {
        QF((FF => FF + 1))
      }(0, HF.useEffect)((() => {
        if (oF) {
          if (jq = !0, (0, Dj.n)(), wF && wF.seq !== cF.current) {
            var FF;
            cF.current = wF.seq, "loginResume" !== wF.source && (0, Dj.A)();
            const jF = (0, Dj.e)(wF);
            ZF || yF(jF), EF(null !== (FF = wF.highlight) && void 0 !== FF ? FF : null);
            const pF = "newPlayerDeal" === wF.source || "loginResume" === wF.source && void 0 !== wF.highlight && (0, GC.c)(tF).includes(wF.highlight);
            nF((FF => pF ? FF + 1 : 0)), LF(null), "gift" === wF.mode && wF.giftRecipientName ? qF.choose(wF.giftRecipientName, "prefilled") : qF.clear(), "gift" !== wF.mode || wF.giftRecipientName || kF()
          }
        } else nF(0)
      }), [oF, wF]), (0, Dj.C)(oF, wF, (FF => {
        (0, Qj.reportAnalyticsClick)({
          id: "store.open",
          value: FF
        })
      }));
      const PF = (0, GC.S)(),
        NF = null !== VF && null === PF && null === (0, GC.g)((0, GC.b)(tF)) && (0, GC.c)(tF).includes(VF);
      (0, HF.useEffect)((() => {
        if (!VF) return;
        const FF = setTimeout((() => {
          EF(null)
        }), NF ? 15e3 : 4e3);
        return () => {
          clearTimeout(FF)
        }
      }), [VF, NF]), (0, HF.useLayoutEffect)((() => {
        const FF = BF.current;
        if (!oF || !FF) return AF.current = null, void(UF.current = null);
        var jF;
        if (RF) AF.current = RF, null === (jF = FF.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === jF || jF.focus();
        else if (AF.current) {
          const jF = UF.current;
          null !== jF && (FF.scrollTop = jF);
          const pF = FF.querySelector(`[data-store-item="${AF.current}"]`);
          if (pF) {
            const HF = pF.getBoundingClientRect(),
              oF = FF.getBoundingClientRect();
            pF.focus({
              preventScroll: null !== jF && HF.bottom > oF.top && HF.top < oF.bottom
            })
          }
          AF.current = null
        }
      }), [RF, oF]), (0, HF.useEffect)((() => {
        LF(null)
      }), [qF.query]), (0, HF.useEffect)((() => {
        if (!fF) return;
        const FF = setTimeout((() => {
          aF(null)
        }), 8e3);
        return () => {
          clearTimeout(FF)
        }
      }), [fF]);
      const jj = tF.superRankInfo,
        pj = tF.isLoggedIn() || (0, rF.guestsMayBuy)(),
        Hj = tF.getOwnedCosmeticPacks(),
        oj = (0, zz.h)(qF.query),
        vj = (0, zz.e)({
          mode: oj,
          loggedIn: CF ? pj : null,
          superRankInfo: jj,
          soldTierId: (0, GF.o)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Hj,
          packs: PK.t,
          recipient: qF.recipient
        });
      (0, HF.useEffect)((() => {
        if (!pj || !oF) return;
        const FF = (0, GC.c)(tF),
          jF = (0, Dj.A)((jF => !0 !== jF.newPlayerDeal && !FF.includes(jF.item))),
          pF = jF && (0, zz.g)(jF, PK.t);
        jF && pF && ((0, Qj.reportAnalyticsClick)({
          id: "store.login_resume",
          value: jF.item
        }), (0, Dj.q)(pF))
      }), [pj, oF]);
      const Wj = oF && "gift" === oj,
        tj = (0, HF.useRef)(Wj);
      tj.current = Wj;
      const Kj = "none" !== qF.recipient.status,
        zj = (0, HF.useRef)(!1);
      (0, HF.useEffect)((() => {
        Wj ? Kj && !zj.current && (zj.current = !0, async function(FF) {
          var jF;
          if ("gift" === (null === (jF = (0, kC.g)()) || void 0 === jF ? void 0 : jF.show)) return void NC(kC.c);
          const pF = await (0, Hz.f)();
          null !== pF && pF.ungiftable > 0 && FF() && NC(pF)
        }((() => tj.current))) : zj.current = !1
      }), [Wj, Kj]);
      const Cj = (0, zz.i)({
        superRankDaysLeft: vj.superRankDaysLeft,
        openedThisSession: jq || oF,
        seenNewItems: (0, Dj.k)()
      });
      (0, HF.useEffect)((() => {
        (0, Dj.z)(Cj)
      }), [Cj]);
      const gj = "self" === oj,
        ij = UC(oF, oF && gj && "board" === sF.kind);
      if (!oF || !zF) return null;
      const lj = lF > iF && iF <= 700,
        sj = !lj && lF <= 420,
        Zj = "gift" === oj ? pq(qF.recipient) : null,
        yj = null !== mF,
        Jj = "gift" === oj ? {
          name: Zj,
          cosmetics: qF.recipientCosmetics,
          gift: !0
        } : {
          name: CF && tF.getPlayerName() || null,
          cosmetics: tF.getPlayerCosmetics(),
          gift: !1
        };

      function Rj(FF) {
        (0, pz.c)(FF, "gift" === oj ? qF.query.trim() : null)
      }

      function hj(FF, jF) {
        (0, Qj.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${jF?"gift":"self"}:${FF}`
        }), jF && (qF.recordGift(jF.name, FF), bj(jF))
      }

      function bj(FF) {
        ! function(FF) {
          try {
            hp.j.setItem(Cz, (0, zz.s)(gz(), FF))
          } catch {}
        }({
          name: FF.name,
          cosmetics: FF.cosmetics
        }), yF(Fq), aF((jF => {
          var pF;
          return {
            name: FF.name,
            seq: (null !== (pF = null === jF || void 0 === jF ? void 0 : jF.seq) && void 0 !== pF ? pF : 0) + 1
          }
        }))
      }
      async function Oj(FF) {
        var jF, pF;
        if (eF.current) return;
        if (!pj) return void Rj(FF);
        LF(null), EF(null);
        const HF = "gift" === oj ? {
          name: pq(qF.recipient),
          cosmetics: qF.recipientCosmetics
        } : null;
        if (HF && !HF.name) return void kF();
        const oF = "superRank" === FF ? (0, GF.o)(Date.now()).id : (0, NK.e)(FF);
        eF.current = !0;
        const vF = await (0, tz.d)(oF, null !== (jF = null === HF || void 0 === HF ? void 0 : HF.name) && void 0 !== jF ? jF : null);
        if (eF.current = !1, !vF) return;
        MF(FF);
        const WF = await Hz.i.purchase(oF, null !== (pF = null === HF || void 0 === HF ? void 0 : HF.name) && void 0 !== pF ? pF : null, vF);
        if (MF(null), WF) return WF === Fz.b.rankTierNotSold && (0, uF.d)(oF), void LF(WF);
        if (hj(FF, HF), HF && (0, Kz.h)(oF, vF, HF.name), !HF) {
          await (0, oz.flushClientAnalyticsEvents)();
          const jF = (0, NK.r)(oF);
          (0, jz.refreshWithoutConfirmation)("rankTime" === (null === jF || void 0 === jF ? void 0 : jF.kind) ? (0, GF.j)(jF.tierId).welcomePath : `/pack-welcome/${FF}`)
        }
      }
      const Yj = WF()("Store", {
        StoreGift: "gift" === oj,
        StorePortrait: lj,
        StoreCompact: sj
      });
      if ("pack" === sF.kind) {
        const FF = sF.pack,
          jF = vj.packs.find((jF => jF.pack === FF));
        return (0, gF.jsx)("div", {
          ref: BF,
          className: "CosmeticShopContainer",
          children: (0, gF.jsx)(Wz.i, {
            pack: FF,
            onBack: () => {
              yF(Fq)
            },
            onPurchased: jF => {
              hj(FF, jF ? {
                name: jF,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === oj && Zj && jF && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsx)(mz.i, {
                state: jF.state,
                item: FF,
                price: (Xj = FF, "superRank" === Xj ? (0, GF.o)(Date.now()).price : (0, NK.i)(Xj)),
                busy: yj,
                onAct: () => {
                  Oj(FF)
                },
                onNeedRecipient: () => {
                  yF(Fq), kF()
                },
                onLogin: () => {
                  Rj(FF)
                },
                highlight: VF === FF
              }), TF && (0, gF.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: vF(TF)
              })]
            }),
            ownedPacks: Hj,
            startAsGift: "gift" === oj,
            initialGiftRecipient: "gift" === oj ? null !== Zj && void 0 !== Zj ? Zj : qF.query.trim() : "",
            highlightCta: VF === FF
          }, FF)
        })
      }
      var Xj;
      return "superRank" === sF.kind && null !== vj.superRank ? (0, gF.jsx)("div", {
        ref: BF,
        className: WF()(Yj, "StoreDetailView"),
        children: (0, gF.jsx)(JC, {
          state: vj.superRank.state,
          daysLeft: vj.superRankDaysLeft,
          wearer: Jj,
          mode: oj,
          giftName: Zj,
          busy: yj,
          highlight: "superRank" === VF,
          purchaseError: TF,
          onBack: () => {
            yF(Fq)
          },
          onChooseRecipient: () => {
            yF(Fq), kF()
          },
          onAct: () => {
            Oj("superRank")
          },
          onLogin: () => {
            Rj("superRank")
          }
        })
      }) : (0, gF.jsxs)("div", {
        ref: BF,
        className: Yj,
        onScroll: FF => {
          UF.current = FF.currentTarget.scrollTop
        },
        children: [(0, gF.jsx)("div", {
          className: "StoreTopRow",
          children: (0, gF.jsx)(Qz, {
            selfName: CF ? tF.getPlayerName() : "",
            giftRecipient: qF,
            suggestionsVersion: null !== (jF = null === fF || void 0 === fF ? void 0 : fF.seq) && void 0 !== jF ? jF : 0,
            pulseSignal: XF,
            disabled: yj || !CF
          })
        }), fF && (0, gF.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            aF(null)
          },
          children: [(0, gF.jsx)(vz.d, {
            showSignal: fF.seq
          }), zz.d, " ", vF("store:giftSent", {
            name: fF.name
          })]
        }, fF.seq), !fF && TF && (0, gF.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: vF(TF)
        }), gj && ij.claimFailed, (0, gF.jsx)(ZC, {
          layout: vj,
          mountAtOnce: null !== AF.current,
          bundleGift: "gift" === oj ? {
            recipientName: Zj,
            lookingUp: "pending" === qF.recipient.status,
            busy: yj,
            onNeedRecipient: kF,
            onSent: FF => {
              (0, Qj.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), bj({
                name: FF,
                cosmetics: qF.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, zz.l)(jj),
          busy: yj,
          highlightItem: VF,
          onOpen: function(FF) {
            (0, Qj.reportAnalyticsClick)({
              id: "store.item_open",
              value: FF
            }), yF((0, Dj.g)(FF))
          },
          onAct: Oj,
          onNeedRecipient: kF,
          onLogin: Rj,
          dailyDropTile: gj && ij.tile,
          rankWearer: Jj,
          dealBanner: "self" === oj && null !== PF && (0, gF.jsx)(uC, {
            view: PF,
            highlight: VF,
            scrollSignal: dF,
            onScrolledIntoView: () => {
              nF(0)
            }
          })
        }), "gift" !== oj && !(0, SF.b)(Date.now()) && (0, gF.jsx)(bC, {}), ij.reveal]
      })
    }));
    var oq = pF(3811),
      vq = pF(10381),
      Wq = pF(10200),
      tq = pF(4041),
      Kq = pF(3802),
      zq = pF(3888),
      Cq = pF(3900),
      qq = pF(3904),
      gq = pF(3913),
      iq = pF(3981),
      lq = pF(3964),
      sq = pF(3430),
      Zq = pF(3500),
      yq = pF(3451),
      Jq = pF(2299),
      Rq = pF(3920),
      Dq = pF(4632),
      hq = pF(3509),
      bq = pF(924);

    function Oq(FF) {
      let {
        show: jF
      } = FF;
      return jF ? (0, gF.jsx)(Yq, {}) : null
    }

    function Yq() {
      const {
        t: FF
      } = (0, KF.C)(), {
        followsLeader: jF
      } = (0, Kq.f)(), {
        loading: pF,
        friends: oF,
        requests: vF,
        invites: zF,
        sameNetwork: qF
      } = (0, tj.k)(), {
        userContext: iF
      } = (0, JF.c)(), {
        hideSocialLocationFrom: lF
      } = (0, IF.p)(["hideSocialLocationFrom"]), sF = bq.l && (0, Yj.n)(lF), [ZF, yF] = (0, HF.useState)(hq.j);
      (0, HF.useEffect)((() => {
        (0, hq.b)()
      }), []);
      const RF = vF.map((FF => FF.name)),
        {
          state: DF,
          recentRequesters: hF
        } = (0, lq.m)(),
        bF = new Map([...("loaded" === DF.status ? DF.recentPlayers : []).map((FF => [FF.preview.name, FF])), ...hF.map((FF => [FF.name, FF]))]);
      return (0, gF.jsx)("div", {
        className: "SocialMenu",
        children: (0, gF.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, gF.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, gF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, gF.jsx)(gq.b, {
                label: FF("socialBar:addFriend")
              }), (0, gF.jsx)(Dq.c, {
                analyticsValue: "social_menu"
              }), (0, gF.jsx)(Rq.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), zF.length > 0 && (0, gF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, gF.jsx)(gq.b, {
                label: FF("socialBar:invites"),
                meta: zF.length
              }), zF.map((jF => (0, gF.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, gF.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, gF.jsx)(sq.e, {
                    invite: jF
                  })
                }), (0, gF.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, gF.jsx)(sq.g, {
                    invite: jF
                  })
                }), (0, gF.jsx)(CF.l, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Zq.f)(jF)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${jF.destination.kind}`
                  },
                  children: FF("general:join")
                }), (0, gF.jsx)(Oj.f, {
                  tooltipInner: (0, gF.jsx)(gF.Fragment, {
                    children: FF("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, gF.jsx)(CF.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === ZF || void 0 === ZF ? void 0 : ZF.kind) && ZF.inviteId === jF.id,
                    onClick: () => {
                      tj.b.declineInvite(jF.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${jF.destination.kind}`
                    },
                    children: (0, gF.jsx)(tF.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, jF.id)))]
            }), (0, gF.jsxs)("div", {
              className: WF()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !pF && 0 === vF.length
              }),
              children: [(0, gF.jsx)(gq.b, {
                label: (0, gF.jsxs)(gF.Fragment, {
                  children: [(0, gF.jsx)(tF.e, {
                    name: Jq.f
                  }), " ", FF("socialBar:requests")]
                }),
                meta: (0, gF.jsxs)(gF.Fragment, {
                  children: [vF.length, vF.length === Yj.p && (0, gF.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: FF("socialBar:limitReached")
                  })]
                })
              }), pF && (0, gF.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, gF.jsx)(QF.b, {})
              }), !pF && 0 === vF.length && (0, gF.jsx)("div", {
                className: "SocialMenuEmpty",
                children: FF("socialBar:noFriendRequests")
              }), !pF && vF.length > 0 && (0, gF.jsx)("div", {
                className: "PlayerRows",
                children: (0, gF.jsx)(tt.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [vF],
                  children: vF.map(((jF, pF) => {
                    const HF = bF.get(jF.name);
                    return (0, gF.jsxs)(Cq.d, {
                      playerSocialPreview: jF,
                      zIndex: vF.length - pF,
                      padDefaultFocus: (0, hq.f)(ZF, jF.name, pF),
                      status: HF && (0, gF.jsx)(iq.e, {
                        gameNameWithVariation: HF.gameNameWithVariation,
                        isPrivateLobby: HF.isPrivateLobby
                      }),
                      children: [(0, gF.jsx)(Oj.f, {
                        tooltipInner: (0, gF.jsx)(gF.Fragment, {
                          children: FF("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, gF.jsx)(CF.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            yF((0, hq.c)(RF, pF)), (0, yq.d)(jF.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, gF.jsx)(tF.e, {
                            name: "check"
                          })
                        })
                      }), (0, gF.jsx)(Oj.f, {
                        tooltipInner: (0, gF.jsx)(gF.Fragment, {
                          children: FF("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, gF.jsx)(CF.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            yF((0, hq.c)(RF, pF)), (0, yq.d)(jF.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, gF.jsx)(tF.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${jF.name}_${jF.isError}`)
                  }))
                })
              })]
            }), (0, gF.jsx)(iq.j, {})]
          }), (0, gF.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, gF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, gF.jsx)(gq.b, {
                label: FF("socialBar:party")
              }), (0, gF.jsx)(zq.e, {})]
            }), bq.l && !pF && qF.length > 0 && (0, gF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, gF.jsx)(gq.b, {
                label: (0, gF.jsxs)(gF.Fragment, {
                  children: [(0, gF.jsx)(tF.e, {
                    name: "wifi"
                  }), " ", FF("socialBar:sameNetwork")]
                }),
                meta: qF.length
              }), (0, gF.jsx)(qq.e, {
                players: qF,
                friends: oF,
                followsLeader: jF
              })]
            }), (0, gF.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [sF && (0, gF.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, gF.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, gF.jsx)(tF.e, {
                    name: "info-circle"
                  })
                }), (0, gF.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: FF("socialBar:locationIsHidden")
                })]
              }), (0, gF.jsx)(gq.b, {
                label: (0, gF.jsxs)(gF.Fragment, {
                  children: [(0, gF.jsx)(tF.e, {
                    name: Jq.d
                  }), " ", FF("socialBar:friends")]
                }),
                meta: (0, gF.jsxs)(gF.Fragment, {
                  children: [oF.length, oF.length >= (0, Yj.c)(iF.getPlayerRanks()) && (0, gF.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: FF("socialBar:limitReached")
                  })]
                })
              }), pF && (0, gF.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, gF.jsx)(QF.b, {})
              }), !pF && 0 === oF.length && (0, gF.jsx)("div", {
                className: "SocialMenuEmpty",
                children: FF("socialBar:noFriends")
              }), !pF && oF.length > 0 && (0, gF.jsx)("div", {
                className: "PlayerRows",
                children: (0, gF.jsx)(tt.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [oF],
                  children: oF.map(((FF, pF) => (0, gF.jsx)(Cq.d, {
                    playerSocialPreview: FF,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: FF => {
                      tj.b.removeFriendFromState(FF)
                    },
                    zIndex: oF.length - pF,
                    children: (0, gF.jsx)(Cq.c, {
                      friend: FF,
                      followsLeader: jF,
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
    var Xq = pF(3727),
      Qq = pF(5235),
      mq = pF(1307),
      Iq = pF(5232),
      Mq = pF(5241);

    function Tq(FF) {
      let {
        count: jF,
        claiming: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return 0 === jF ? null : (0, gF.jsx)(CF.l, {
        className: "SeasonPassClaimAllButton",
        loading: pF,
        onClick: () => {
          Qq.d.claimAll().catch((FF => {
            console.error("Failed to claim all season pass rewards", FF)
          }))
        },
        children: HF("seasonPass:claimAll", {
          count: jF
        })
      })
    }

    function Lq(FF) {
      let {
        view: jF,
        claiming: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)(), {
        userContext: oF
      } = (0, JF.c)(), {
        config: vF,
        state: WF,
        tier: zF,
        xpIntoTier: CF,
        xpForNextTier: qF
      } = jF, iF = Date.now(), lF = (0, Mq.j)(jF, iF), sF = zF >= vF.tierCount, ZF = lF && !sF && qF > 0, yF = qF > 0 && !sF ? Math.min(100, CF / qF * 100) : 100, RF = null !== jF.xpBoost && jF.xpBoost.endsAtMs > iF ? jF.xpBoost : null;
      return (0, gF.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, gF.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, gF.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: HF("seasonPass:titleSeason", {
              season: (0, Nz.B)(HF, WF.seasonId)
            })
          })
        }), (0, gF.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, gF.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, gF.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: HF("seasonPass:tier"),
              "aria-label": `${HF("seasonPass:tier")} ${zF}`,
              children: zF
            }), (0, gF.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(yF),
              children: [(0, gF.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${yF}%`
                }
              }), (0, gF.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [sF && HF("seasonPass:passComplete"), ZF && HF("seasonPass:xpProgress", {
                  xp: CF,
                  xpForNextTier: qF
                })]
              })]
            }), ZF && (0, gF.jsxs)(gF.Fragment, {
              children: [(0, gF.jsx)(tF.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, gF.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: zF + 1
              })]
            })]
          }), (0, gF.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, gF.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, gF.jsx)(tF.e, {
                name: "hourglass"
              }), " ", lF ? HF("seasonPass:endsIn", {
                time: (0, Iq.d)((jF.endsAtMs - iF) / 6e4)
              }) : (0, Nz.d)(jF.claimEndsAtMs, HF, iF)]
            }), lF && !sF && RF && (0, gF.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, gF.jsx)(tF.e, {
                name: "angles-up"
              }), " ", HF("seasonPass:xpBoostActive", {
                multiplier: RF.multiplier,
                time: (0, Iq.d)(Math.ceil((RF.endsAtMs - iF) / 6e4))
              })]
            }), lF && !sF && !RF && (0, gF.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: HF("seasonPass:playToEarn")
            }), oF.type === mq.c.ANONYMOUS && (0, gF.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: HF("seasonPass:logInToKeep")
            })]
          })]
        }), (0, gF.jsx)(Tq, {
          count: jF.claimable.length,
          claiming: pF
        })]
      })
    }
    var xq = pF(5310),
      fq = pF(4455),
      aq = pF(5263),
      Vq = pF(5129),
      Eq = pF(4564),
      dq = pF(4571),
      nq = pF(36146),
      Bq = pF(36153),
      Aq = pF(36162);

    function Uq(FF) {
      let {
        reward: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        userContext: HF
      } = (0, JF.c)(), oF = (0, yF.e)(), vF = HF.getOwnedCosmeticPacks(), WF = (0, Nz.v)(jF);
      if ("cosmetic" !== jF.kind || null === jF.pack || !vF.includes(jF.pack) || null === WF) return null;
      if (0 === Object.keys(WF.cosmetics).length) return null;
      const zF = (0, Aq.e)(HF.dailyDrop, vF),
        qF = (0, Bq.i)(WF.cosmetics, HF.getPlayerCosmetics(), vF, ((FF, jF) => (0, Aq.g)(zF, FF, jF))),
        iF = 0 === qF.length;
      return (0, gF.jsxs)(CF.f, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: iF,
        onClick: () => {
          (0, nq.d)(HF, qF), oF()
        },
        children: [iF && (0, gF.jsx)(tF.e, {
          name: "check"
        }), pF(iF ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function eq(FF, jF, pF, HF) {
      const oF = (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, gF.jsx)(xq.e, {
            reward: jF
          })
        }), (0, gF.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, gF.jsx)("b", {
            children: FF("seasonPass:skipCardTitle", {
              tier: pF
            })
          }), (0, gF.jsx)("span", {
            children: FF("seasonPass:skipCardDetail", {
              reward: (0, Nz.k)(jF, FF)
            })
          })]
        })]
      });
      return (0, tz.g)(FF("seasonPass:skipTitle"), oF, HF)
    }
    async function Gq(FF, jF) {
      const pF = await Qq.d.skipToTier(FF, jF);
      return Hz.i.refresh(), null === pF && (0, Qj.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${FF}:${jF}`
      }), pF
    }

    function Sq(FF) {
      let {
        reward: jF,
        rewardKey: pF,
        tileState: oF,
        claiming: vF,
        hasHyperRank: WF,
        skipPrice: zF,
        confirmedSkipPrice: qF,
        onClaim: iF,
        closePreview: lF,
        reopenPreview: sF
      } = FF;
      const {
        t: ZF
      } = (0, KF.C)(), yF = (0, rF.usePurchasesAllowed)(), [JF, RF] = (0, HF.useState)(!1), [DF, hF] = (0, HF.useState)(null), bF = (0, HF.useRef)(!1), OF = (0, HF.useRef)(!0), {
        tier: YF
      } = pF;
      (0, HF.useEffect)((() => (OF.current = !0, () => {
        OF.current = !1
      })), []), (0, HF.useEffect)((() => {
        null === qF || bF.current || (bF.current = !0, RF(!0), Gq(YF, qF).then((FF => {
          OF.current ? (RF(!1), hF(FF)) : null !== FF && Dp.k.showMessage({
            translationKey: FF
          })
        })))
      }), [qF, YF]);
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === oF && (0, gF.jsx)(Uq, {
            reward: jF
          }), "claimable" === oF && (0, gF.jsx)(CF.l, {
            loading: vF,
            padDefaultFocus: !0,
            onClick: iF,
            children: ZF("seasonPass:claimShort")
          }), (null !== zF || JF) && (0, gF.jsx)(CF.l, {
            className: "SeasonPassRewardPreviewSkip",
            loading: JF,
            padDefaultFocus: !0,
            onClick: () => {
              null !== zF && (async FF => {
                lF();
                const pF = await eq(ZF, jF, YF, FF);
                sF(pF ? FF : null)
              })(zF)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${YF}:${zF}`
            },
            children: (0, gF.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [ZF("seasonPass:skipToTier", {
                tier: YF
              }), (0, gF.jsx)("span", {
                children: "\xb7"
              }), (0, gF.jsx)(rC.c, {
                amount: null !== zF && void 0 !== zF ? zF : qF
              })]
            })
          }), !WF && yF && (0, gF.jsxs)(CF.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              lF(), (0, Dj.q)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === jF.kind ? jF.id : jF.kind
            },
            children: [(0, gF.jsx)(Mt.e, {}), " ", ZF("homePage:getHyperRank")]
          })]
        }), null !== DF && (0, gF.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, gF.jsx)(tF.e, {
            name: "triangle-exclamation"
          }), " ", ZF(DF)]
        })]
      })
    }
    let wq = null;

    function cq(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const HF = Zj.NotificationProvider.showCustomPopup({
        body: (0, gF.jsx)(kq, {
          reward: FF,
          rewardKey: jF,
          confirmedSkipPrice: pF
        })
      });
      wq = HF, HF.getResult().finally((() => {
        wq === HF && (wq = null)
      }))
    }

    function uq() {
      var FF;
      null === (FF = wq) || void 0 === FF || FF.tearDownNotification()
    }
    const rq = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function kq(FF) {
      var jF;
      let {
        reward: pF,
        rewardKey: HF,
        confirmedSkipPrice: oF
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), {
        userContext: zF
      } = (0, JF.c)(), CF = (0, Qq.e)("listen"), qF = "loaded" === CF.status ? CF.view : null, iF = (0, Nz.A)(pF), lF = null === iF && null !== (0, Nz.v)(pF), {
        tier: sF,
        track: ZF
      } = HF, yF = null !== qF && sF === qF.config.tierCount, RF = null !== (jF = null === qF || void 0 === qF ? void 0 : qF.tileState(HF)) && void 0 !== jF ? jF : null, DF = (0, Vq.e)((0, Nz.o)(pF));
      return (0, gF.jsxs)("div", {
        className: WF()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${ZF}`, {
          SeasonPassRewardPreviewFinal: yF
        }),
        children: [(0, gF.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, gF.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: vF("seasonPass:previewTier", {
              tier: sF
            })
          }), (0, gF.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === ZF ? (0, gF.jsx)(Mt.e, {}) : (0, gF.jsx)(tF.e, {
              name: "star"
            }), vF("hyper" === ZF ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), yF && (0, gF.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: vF("seasonPass:finalReward")
          })]
        }), (0, gF.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Nz.k)(pF, vF)
        }), (0, gF.jsxs)("div", {
          className: WF()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== DF.src
          }),
          style: null !== DF.src ? {
            "--previewGameArt": `url("${DF.src}")`
          } : void 0,
          children: [null !== iF && (0, gF.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, gF.jsx)(Eq.d, {
              profileEffect: iF,
              name: zF.getPlayerName(),
              cosmetics: zF.getPlayerCosmetics()
            })
          }), lF && (0, gF.jsx)(Nq, {
            reward: pF
          }), null === iF && !lF && (0, gF.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, gF.jsx)(xq.e, {
              reward: pF
            })
          })]
        }), null !== qF && null !== RF && "empty" !== RF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsxs)("div", {
            className: WF()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${RF}`),
            children: [(0, gF.jsx)(tF.e, {
              name: rq[RF]
            }), Pq(vF, qF, HF, RF)]
          }), (0, gF.jsx)(Sq, {
            reward: pF,
            rewardKey: HF,
            tileState: RF,
            claiming: "loaded" === CF.status && CF.claimingKeys.has((0, Mq.n)(HF)),
            hasHyperRank: qF.state.hasHyperRank,
            skipPrice: (0, Mq.j)(qF) && ("free" === ZF || qF.state.hasHyperRank) ? (0, aq.h)(qF.config, qF.state.xp, sF) : null,
            confirmedSkipPrice: oF,
            onClaim: () => {
              Qq.d.claim(HF)
            },
            closePreview: uq,
            reopenPreview: FF => {
              cq(pF, HF, FF)
            }
          })]
        })]
      })
    }

    function Pq(FF, jF, pF, HF) {
      let {
        tier: oF,
        track: vF
      } = pF;
      const WF = "hyper" === vF && !jF.state.hasHyperRank;
      switch (HF) {
        case "claimed":
          return FF("seasonPass:claimed");
        case "claimable":
          return FF("seasonPass:previewClaimable");
        case "needsHyper":
          return FF("seasonPass:previewNeedsHyper");
        default:
          return (0, Mq.j)(jF) ? FF(WF ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: oF
          }) : FF("seasonPass:seasonOver")
      }
    }

    function Nq(FF) {
      let {
        reward: jF
      } = FF;
      const {
        userContext: pF
      } = (0, JF.c)(), oF = (0, HF.useRef)(null), {
        previewEmote: vF,
        playEmote: WF
      } = (0, dq.d)(), tF = (0, HF.useMemo)((() => (0, Nz.v)(jF)), [jF]), KF = tF.emote;
      return (0, gF.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, gF.jsx)(HF.Suspense, {
          fallback: (0, gF.jsx)(QF.b, {}),
          children: (0, gF.jsx)(fz.d, {
            ref: oF,
            framing: "showcase",
            forcedCosmetics: tF.cosmetics,
            dC: vF.id,
            emotePlaySeq: vF.seq,
            onReady: () => {
              var FF, jF;
              null === (FF = oF.current) || void 0 === FF || FF.resetCamera(), null === (jF = oF.current) || void 0 === jF || jF.setAllCosmetics(pF.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== KF && WF(KF)
            }
          })
        })
      })
    }

    function Fg(FF) {
      let {
        waitingCount: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)();
      return (0, rF.usePurchasesAllowed)(), (0, uF.i)(), (0, Lt.f)() ? (0, gF.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [jF > 0 && (0, gF.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === jF ? pF("seasonPass:hyperRewardWaiting") : pF("seasonPass:hyperRewardsWaiting", {
            count: jF
          })
        }), (0, gF.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, gF.jsxs)(CF.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, Dj.q)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, gF.jsx)(Mt.e, {}), " ", pF("homePage:getHyperRank")]
          }), jF > 0 && (0, gF.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: jF
          })]
        })]
      }) : null
    }

    function jg(FF) {
      let {
        view: jF
      } = FF;
      const {
        t: pF
      } = (0, KF.C)(), {
        config: oF,
        state: vF
      } = jF, WF = oF.tierCount, tF = (0, Mq.j)(jF) ? (0, aq.h)(oF, vF.xp, WF) : null, [zF, qF] = (0, HF.useState)(null), iF = (0, HF.useRef)(!0);
      if ((0, HF.useEffect)((() => (iF.current = !0, () => {
          iF.current = !1
        })), []), null === tF && null === zF) return null;
      return (0, gF.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, gF.jsx)(Oj.f, {
          tooltipInner: (0, gF.jsx)("div", {
            className: "CircleInfoTooltip",
            children: pF(vF.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, gF.jsx)(CF.l, {
            loading: null !== zF,
            onClick: () => {
              null !== tF && null === zF && (async FF => {
                const jF = (0, aq.d)(oF, {
                  tier: WF,
                  track: vF.hasHyperRank ? "hyper" : "free"
                });
                if (!await eq(pF, jF, WF, FF)) return;
                qF(FF);
                const HF = await Gq(WF, FF);
                iF.current && qF(null), null !== HF && Dp.k.showMessage({
                  translationKey: HF
                })
              })(tF)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${WF}:${tF}`
            },
            children: (0, gF.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [pF("seasonPass:unlockAll"), (0, gF.jsx)("span", {
                children: "\xb7"
              }), (0, gF.jsx)(rC.c, {
                amount: null !== tF && void 0 !== tF ? tF : zF
              })]
            })
          })
        })
      })
    }
    var pg = pF(36171);

    function Hg(FF) {
      var jF, pF;
      let {
        view: oF,
        claimingKeys: vF,
        hyperWaitingCount: tF,
        onClaim: zF
      } = FF;
      const {
        t: CF
      } = (0, KF.C)(), qF = (0, HF.useRef)(null), iF = (0, HF.useRef)(null);
      (0, pC.b)(iF);
      const {
        config: lF,
        tier: sF,
        xpIntoTier: ZF,
        xpForNextTier: yF,
        state: RF
      } = oF, DF = (0, JF.c)().userContext.getOwnedCosmeticPacks(), hF = (0, Mq.j)(oF), bF = (0, HF.useRef)(!1), OF = null !== (jF = null === (pF = oF.claimable[0]) || void 0 === pF ? void 0 : pF.tier) && void 0 !== jF ? jF : Math.min(sF + 1, lF.tierCount);
      (0, HF.useLayoutEffect)((() => {
        if (bF.current) return;
        const FF = qF.current,
          jF = FF.querySelector(`[data-tier="${OF}"]`).getBoundingClientRect(),
          pF = FF.getBoundingClientRect();
        FF.scrollLeft += jF.left - pF.left - .3 * FF.clientWidth, FF.scrollTop += jF.top - pF.top - .3 * FF.clientHeight
      }), [OF]), (0, HF.useEffect)((() => {
        const FF = qF.current;

        function jF(jF) {
          bF.current = !0, Math.abs(jF.deltaY) <= Math.abs(jF.deltaX) || FF.scrollWidth <= FF.clientWidth || (jF.preventDefault(), FF.scrollLeft += jF.deltaY)
        }
        return FF.addEventListener("wheel", jF, {
          passive: !1
        }), () => {
          FF.removeEventListener("wheel", jF)
        }
      }), []);
      const YF = yF > 0 ? ZF / yF : 1;
      return (0, gF.jsxs)("div", {
        className: WF()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !RF.hasHyperRank
        }),
        children: [(0, gF.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, gF.jsxs)("div", {
            className: WF()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !RF.hasHyperRank
            }),
            ref: iF,
            children: [(0, gF.jsx)(fq.d, {
              track: "hyper",
              kicker: CF("seasonPass:trackTicketPass"),
              name: CF("seasonPass:hyperTrack"),
              locked: !RF.hasHyperRank
            }), !RF.hasHyperRank && (0, gF.jsx)(Fg, {
              waitingCount: tF
            })]
          }), (0, gF.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, gF.jsx)(fq.d, {
              track: "free",
              kicker: CF("seasonPass:trackTicketPass"),
              name: CF("seasonPass:freeTrack")
            })
          })]
        }), (0, gF.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: qF,
          onPointerDown: () => {
            bF.current = !0
          },
          children: (0, gF.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [lF.tiers.map((FF => {
              const jF = FF.tier,
                pF = function(FF, jF, pF) {
                  if (FF <= jF) return "reached";
                  return pF && FF === jF + 1 ? "earning" : "locked"
                }(jF, sF, hF),
                HF = "earning" === pF;
              return (0, gF.jsx)(og, {
                tierRewards: FF,
                final: jF === lF.tierCount,
                nodeState: pF,
                progress: HF ? YF : 0,
                freeState: oF.tileState({
                  tier: jF,
                  track: "free"
                }),
                hyperState: oF.tileState({
                  tier: jF,
                  track: "hyper"
                }),
                freeClaiming: vF.has((0, Mq.n)({
                  tier: jF,
                  track: "free"
                })),
                hyperClaiming: vF.has((0, Mq.n)({
                  tier: jF,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Nz.i)(lF, {
                  tier: jF,
                  track: "free"
                }, DF),
                hyperOwnedSuperGems: (0, Nz.i)(lF, {
                  tier: jF,
                  track: "hyper"
                }, DF),
                hasHyperRank: RF.hasHyperRank,
                onClaim: zF
              }, jF)
            })), (0, gF.jsx)(jg, {
              view: oF
            })]
          })
        })]
      })
    }
    const og = (0, HF.memo)((function(FF) {
      let {
        tierRewards: jF,
        final: pF,
        nodeState: HF,
        progress: oF,
        freeState: vF,
        hyperState: tF,
        freeClaiming: KF,
        hyperClaiming: zF,
        freeOwnedSuperGems: CF,
        hyperOwnedSuperGems: qF,
        hasHyperRank: iF,
        onClaim: lF
      } = FF;
      const {
        tier: sF
      } = jF;
      return (0, gF.jsxs)("div", {
        className: WF()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: pF
        }),
        "data-tier": sF,
        children: [(0, gF.jsx)(Wg, {
          tier: sF,
          track: "hyper",
          reward: jF.hyper,
          tileState: tF,
          claiming: zF,
          ownedSuperGems: qF,
          hyperMark: vg(iF, tF),
          final: pF,
          onClaim: lF
        }), (0, gF.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, gF.jsx)("span", {
            className: WF()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === HF
            }),
            children: "earning" === HF && (0, gF.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * oF + "%"
              }
            })
          }), (0, gF.jsx)("span", {
            className: WF()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === HF
            })
          }), (0, gF.jsx)(pg.d, {
            tier: sF,
            state: HF,
            progress: oF
          })]
        }), (0, gF.jsx)(Wg, {
          tier: sF,
          track: "free",
          reward: jF.free,
          tileState: vF,
          claiming: KF,
          ownedSuperGems: CF,
          hyperMark: null,
          final: pF,
          onClaim: lF
        })]
      })
    }));

    function vg(FF, jF) {
      return FF ? null : "claimed" === jF ? "bolt" : "padlock"
    }

    function Wg(FF) {
      let {
        tier: jF,
        track: pF,
        reward: HF,
        tileState: oF,
        claiming: vF,
        ownedSuperGems: WF,
        hyperMark: tF,
        final: zF,
        onClaim: CF
      } = FF;
      const {
        t: qF
      } = (0, KF.C)();
      return HF ? (0, gF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${pF}`,
        children: (0, gF.jsx)(xq.i, {
          reward: HF,
          tileState: oF,
          track: pF,
          size: "large",
          onClaim: () => {
            CF({
              tier: jF,
              track: pF
            })
          },
          claiming: vF,
          hyperMark: tF,
          ownedSuperGems: WF,
          onPreview: () => {
            cq(HF, {
              tier: jF,
              track: pF
            })
          },
          children: zF && (0, gF.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: qF("seasonPass:finalReward")
          })
        })
      }) : (0, gF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${pF}`
      })
    }

    function tg(FF) {
      let {
        show: jF
      } = FF;
      return jF ? (0, gF.jsx)(Kg, {}) : null
    }

    function Kg() {
      const {
        t: FF
      } = (0, KF.C)(), jF = (0, Qq.e)();
      return (0, HF.useEffect)((() => uq), []), (0, gF.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === jF.status && (0, gF.jsx)(QF.b, {}), "error" === jF.status && (0, gF.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, gF.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: FF("seasonPass:errorLoad")
          }), (0, gF.jsx)(CF.f, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              Qq.d.retry()
            },
            children: FF("seasonPass:retry")
          })]
        }), "noSeason" === jF.status && (0, gF.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, gF.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Nz.f)(FF)
          })
        }), "loaded" === jF.status && (0, gF.jsx)(zg, {
          view: jF.view,
          claimingKeys: jF.claimingKeys
        })]
      })
    }

    function zg(FF) {
      let {
        view: jF,
        claimingKeys: pF
      } = FF;
      const HF = jF.config.tiers.filter((FF => "needsHyper" === jF.tileState({
          tier: FF.tier,
          track: "hyper"
        }))).length,
        oF = pF.size > 0;
      return (0, gF.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, gF.jsx)(Lq, {
          view: jF,
          claiming: oF
        }), (0, gF.jsx)(Hg, {
          view: jF,
          claimingKeys: pF,
          hyperWaitingCount: HF,
          onClaim: Cg
        }), (0, gF.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, gF.jsx)(Tq, {
            count: jF.claimable.length,
            claiming: oF
          }), !jF.state.hasHyperRank && (0, gF.jsx)(Fg, {
            waitingCount: HF
          })]
        })]
      })
    }

    function Cg(FF) {
      Qq.d.claim(FF).catch((FF => {
        console.error("Failed to claim season pass reward", FF)
      }))
    }
    var qg = pF(3393),
      gg = pF(5956);
    var ig = pF(4288),
      lg = pF(36173);
    const sg = FF => {
        let {
          action: jF,
          padAction: pF
        } = FF;
        const {
          isTouchScreen: HF
        } = (0, IF.p)(["isTouchScreen"]), oF = (0, Wo.x)();
        return HF && !oF ? null : (0, gF.jsx)(NH.e, {
          className: "EverythingMenuTabKey",
          noaAction: jF,
          padHidesKey: !0,
          padMenuShortcut: pF
        })
      },
      Zg = (0, HF.memo)((function() {
        const {
          t: FF
        } = (0, KF.C)(), {
          gameState: jF,
          openEverythingMenuName: pF,
          crosshairGameView: vF,
          everythingMenuOverLoadingScreen: tF
        } = (0, IF.p)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: zF
        } = (0, JF.c)(), qF = (0, jW.k)(Date.now()), iF = (0, rF.usePurchasesAllowed)(), lF = (0, Dj.G)(), {
          view: sF
        } = (0, Jp.w)(), ZF = "dot" === lF || null === lF && "ready" === (null === sF || void 0 === sF ? void 0 : sF.kind), yF = (FF, jF) => (0, gF.jsx)(sg, {
          action: FF,
          padAction: jF
        }), [RF, DF] = (0, HF.useState)(null), [bF, OF] = (0, HF.useState)(null), YF = (0, HF.useRef)(null), XF = (0, HF.useRef)(null);
        (0, HF.useEffect)((() => {
          var FF;
          const jF = null === (FF = XF.current) || void 0 === FF ? void 0 : FF.querySelector(".EverythingMenuTabActive");
          null === jF || void 0 === jF || jF.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [pF]);
        const QF = {
            ..."inGame" === jF ? {} : (0, CF.U)({
              focusOnClick: !1
            }),
            ...zW.g
          },
          mF = FF => {
            const jF = (0, CW.f)((jF => {
              (0, CF.R)(jF.currentTarget), IF.e.set({
                openEverythingMenuName: FF
              })
            }), "pointerup");
            return {
              ...QF,
              onPointerDown: FF => {
                QF.onPointerDown(FF), jF.onPointerDown(FF)
              },
              onPointerUp: FF => {
                QF.onPointerUp(FF), jF.onPointerUp(FF)
              },
              onClick: jF.onClick
            }
          },
          MF = !1,
          TF = null !== pF;
        (0, HF.useEffect)((() => {
          pF === Bj.q.CUSTOMISATION ? (0, Qj.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, qg.d)()
          }) : null === pF && IF.e.get("everythingMenuOverLoadingScreen") && IF.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [pF]);
        const xF = pF !== Bj.q.COSMETIC_SHOP && !vF;
        async function fF() {
          await async function() {
            if (!RF) return;
            await RF(), DF(null)
          }(), IF.e.set({
            openEverythingMenuName: null
          })
        }
        const aF = (0, HF.useRef)(null),
          VF = (0, HF.useCallback)((() => null !== aF.current && (0, Wq.c)(aF.current)), []);

        function EF() {
          VF() || fF()
        }(0, HF.useEffect)((() => (0, SK.z)(VF)), [VF]);
        const dF = (0, HF.useMemo)((() => "inGame" === jF ? {
            text: FF("settingsMenu:exitGame"),
            onClick: () => {
              (0, vq.e)()
            }
          } : (0, LF.isDiscordClient)() ? {
            text: FF("settingsMenu:exitGame"),
            onClick: () => {
              nj.j.discordActivity().then((FF => {
                FF.exit("User exited the game")
              }))
            }
          } : null), [jF, FF]),
          nF = TF && !vF,
          BF = "inGame" !== jF,
          AF = nF && BF,
          UF = BF || !1;
        (0, HF.useLayoutEffect)((() => {
          if (AF) return IF.e.set({
            menuCoversPage: !0
          }), () => {
            IF.e.set({
              menuCoversPage: !1
            })
          }
        }), [AF]);
        const eF = (0, HF.useRef)(null);
        ! function(FF, jF) {
          (0, HF.useEffect)((() => {
            var pF;
            const HF = (0, gg.d)();
            if (!jF || null === HF || !(0, gg.c)({
                site: LF.siteUsed,
                isMobileApp: (0, hF.isMobileApp)(),
                isTouchScreen: IF.e.get("isTouchScreen")
              })) return;
            const oF = null === (pF = FF.current) || void 0 === pF ? void 0 : pF.querySelector(".EverythingMenuBackButton");
            return oF ? HF(oF) : void 0
          }), [FF, jF])
        }(eF, nF && !(0, SK.g)(pF) && "inGame" === jF);
        const GF = (0, gF.jsx)("div", {
          className: WF()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== bF
          }),
          onClick: EF,
          children: (0, gF.jsx)(CF.h, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, gF.jsx)(qW.b, {
          showing: TF,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: pF === Bj.q.SHOP,
          doGameplayStartStopOnShow: "inGame" === jF,
          children: (0, gF.jsx)(iW.d, {
            className: WF()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: tF
            }),
            show: nF,
            children: (0, gF.jsx)(gW.b, {
              close: EF,
              togglePointerLock: !1,
              children: (0, gF.jsxs)("div", {
                className: "EverythingMenu",
                ref: eF,
                children: [!(0, SK.g)(pF) && (0, gF.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, gF.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [dF && (0, gF.jsx)(CF.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        dF.onClick()
                      },
                      children: dF.text
                    }), TF && iF && (0, gF.jsx)("div", {
                      ...QF,
                      className: "EverythingMenuWallet",
                      title: FF("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Dj.q)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, gF.jsx)(oq.f, {})
                    })]
                  }), (0, gF.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: XF,
                    "data-pad-tabs": "1",
                    children: [(0, gF.jsxs)("div", {
                      ...mF(Bj.q.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": pF === Bj.q.SETTINGS ? "true" : void 0,
                      className: WF()("EverythingMenuTab", {
                        EverythingMenuTabActive: pF === Bj.q.SETTINGS
                      }),
                      children: [FF("general:settings"), yF("OpenSettings", "pause")]
                    }), (0, gF.jsxs)("div", {
                      ...mF(Bj.q.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": pF === Bj.q.CUSTOMISATION ? "true" : void 0,
                      className: WF()("EverythingMenuTab", {
                        EverythingMenuTabActive: pF === Bj.q.CUSTOMISATION
                      }),
                      children: [FF("general:player"), yF("OpenCharacterCustomization")]
                    }), hF.featureFlags.useSocialFeatures && (0, gF.jsxs)("div", {
                      ...mF(Bj.q.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": pF === Bj.q.SOCIAL ? "true" : void 0,
                      className: WF()("EverythingMenuTab", {
                        EverythingMenuTabActive: pF === Bj.q.SOCIAL
                      }),
                      ...(0, Qj.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, pF === Bj.q.SOCIAL),
                      children: [FF("socialBar:social"), (0, gF.jsx)(Xq.d, {})]
                    }), qF && (0, gF.jsxs)("div", {
                      ...mF(Bj.q.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": pF === Bj.q.SEASON_PASS ? "true" : void 0,
                      className: WF()("EverythingMenuTab", {
                        EverythingMenuTabActive: pF === Bj.q.SEASON_PASS
                      }),
                      children: [(0, gF.jsx)("span", {
                        children: qF.emoji
                      }), FF("seasonPass:title")]
                    }), MF, (0, Jp.q)(sF) && (0, gF.jsxs)("div", {
                      ...mF(Bj.q.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": pF === Bj.q.COSMETIC_SHOP ? "true" : void 0,
                      className: WF()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: pF === Bj.q.COSMETIC_SHOP
                      }),
                      children: [(0, gF.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: FF("store:title")
                      }), "new" === lF && (0, gF.jsx)(jC, {}), ZF && (0, gF.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === jF && (0, gF.jsxs)("div", {
                      ...mF(Bj.q.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": pF === Bj.q.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: WF()("EverythingMenuTab", {
                        EverythingMenuTabActive: pF === Bj.q.LOBBY_LEADERBOARD
                      }),
                      children: [FF("general:lobby"), yF("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, gF.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: GF
                  })]
                }), (0, SK.g)(pF) && null === bF && GF, (0, SK.g)(pF) && null !== bF && (0, oF.createPortal)(GF, bF), (0, gF.jsxs)("div", {
                  ref: aF,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": UF ? "1" : "0.85"
                  },
                  children: [(0, gF.jsx)(Nv, {
                    show: pF === Bj.q.SETTINGS,
                    setBeforeResumeCallback: DF
                  }), (0, gF.jsx)(WW, {
                    show: pF === Bj.q.CUSTOMISATION
                  }), (0, gF.jsx)(ZK.Provider, {
                    value: OF,
                    children: (0, gF.jsx)(HF.Suspense, {
                      fallback: null,
                      children: (0, gF.jsx)(nK, {
                        show: pF === Bj.q.SHOP
                      })
                    })
                  }), (0, gF.jsx)(rK, {
                    show: pF === Bj.q.LOBBY_LEADERBOARD
                  }), iF && (0, gF.jsx)(Hq, {
                    show: pF === Bj.q.COSMETIC_SHOP
                  }), !iF && (0, gF.jsx)(eC, {
                    show: pF === Bj.q.COSMETIC_SHOP
                  }), (0, gF.jsx)(Oq, {
                    show: pF === Bj.q.SOCIAL
                  }), (0, gF.jsx)(tg, {
                    show: pF === Bj.q.SEASON_PASS
                  }), !1]
                }), (0, gF.jsx)(HF.Suspense, {
                  fallback: null,
                  children: (0, gF.jsx)(lg.g, {})
                }), !(0, hF.isMobileApp)() && (0, ig.h)() && (0, lW.e)(zF.getPlayerRanks()) && (0, gF.jsx)(iW.d, {
                  ref: YF,
                  className: "EverythingMenuBannerDiv",
                  show: xF,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, gF.jsx)(tq.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: YF
                    },
                    showing: TF && xF,
                    verticalAlign: "center",
                    horizontalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36123: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      i: () => ZF
    });
    pF(36132);
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1314),
      tF = pF(1665),
      KF = pF(3796),
      zF = pF(1550),
      CF = pF(3492),
      qF = pF(4444),
      gF = pF(3173),
      iF = pF(1429);

    function lF(FF) {
      let {
        endsAt: jF,
        className: pF
      } = FF;
      return (0, iF.jsxs)("span", {
        className: vF()("NewPlayerDealClock", pF),
        children: [(0, iF.jsx)(zF.e, {
          name: "hourglass"
        }), (0, iF.jsx)(KF.e, {
          toTime: jF
        })]
      })
    }

    function sF(FF) {
      let {
        offered: jF,
        needsLogin: pF,
        busy: HF,
        highlight: oF,
        onBuy: KF
      } = FF;
      const {
        t: zF
      } = (0, WF.C)(), {
        pack: lF
      } = jF, sF = (0, qF.f)(jF.package);
      return (0, iF.jsxs)("div", {
        className: vF()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: oF
        }),
        children: [(0, iF.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, iF.jsx)("img", {
            src: gF.d[jF.tier],
            alt: "",
            draggable: !1
          }), (0, iF.jsx)("span", {
            className: "NewPlayerDealTag",
            children: zF("newPlayerDeal:tag")
          })]
        }), (0, iF.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, iF.jsx)(CF.c, {
            className: "NewPlayerDealPackAmount",
            amount: lF.gems
          }), (0, iF.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: zF("newPlayerDeal:split", {
              usual: lF.usualGems.toLocaleString(),
              bonus: (lF.gems - lF.usualGems).toLocaleString()
            })
          })]
        }), (0, iF.jsx)(tF.l, {
          className: "NewPlayerDealBuy",
          loading: HF,
          onClick: KF,
          ariaLabel: zF("newPlayerDeal:buyLabel", {
            amount: lF.gems.toLocaleString(),
            price: sF
          }),
          children: zF(pF ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: sF
          })
        })]
      })
    }

    function ZF(FF) {
      let {
        view: jF,
        needsLogin: pF,
        busy: oF,
        highlight: tF,
        onBuy: KF
      } = FF;
      const {
        t: zF
      } = (0, WF.C)();
      return (0, iF.jsxs)("div", {
        className: vF()("NewPlayerDealPacks", jF.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [jF.packs.map(((FF, jF) => (0, iF.jsxs)(HF.Fragment, {
          children: [jF > 0 && (0, iF.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, iF.jsx)("i", {})
          }), (0, iF.jsx)(sF, {
            offered: FF,
            needsLogin: pF,
            busy: oF,
            highlight: tF === FF.pack.packageId,
            onBuy: () => {
              KF(FF)
            }
          })]
        }, FF.pack.packageId))), (0, iF.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, iF.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: zF("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36139: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => XF,
      d: () => mF
    });
    pF(36132);
    var HF = pF(4437),
      oF = pF(1692),
      vF = pF(3143),
      WF = pF(4427),
      tF = pF(4403),
      KF = pF(4433),
      zF = pF(4389),
      CF = pF(1314),
      qF = pF(1571),
      gF = pF(1247),
      iF = pF(1665),
      lF = pF(1550),
      sF = pF(3492),
      ZF = pF(3819),
      yF = pF(3779),
      JF = pF(3785),
      RF = pF(3788),
      DF = pF(1429);
    const hF = new KF.c(zF.getBillingClient, zF.addPurchaseRecordListener);
    let bF = !1;

    function OF(FF, jF) {
      null !== FF && (0, yF.n)(FF) || ((0, oF.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${jF.pack.packageId}`
      }), null !== FF && (0, yF.t)(FF), XF(jF.pack.gems))
    }

    function YF(FF, jF, pF) {
      const oF = (0, yF.b)(jF);
      switch (FF.kind) {
        case "completed":
          OF(oF, pF);
          break;
        case "pending":
        case "blocked":
          vF = FF.intentId, WF = () => {
            ZF.i.refresh(), OF(oF, pF)
          }, bF || (bF = !0, hF.listen()), hF.follow(vF, WF);
          break;
        case "unknownPackage":
          (0, yF.M)(jF, null);
          break;
        case "failed":
          FF.errorKey === HF.b.newPlayerDealUnavailable && (0, yF.M)(jF, null)
      }
      var vF, WF
    }

    function XF(FF) {
      qF.NotificationProvider.showCustomPopup({
        body: jF => (0, DF.jsx)(QF, {
          gems: FF,
          close: jF
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function QF(FF) {
      let {
        gems: jF,
        close: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)();
      return (0, DF.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, DF.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, DF.jsx)(lF.e, {
            name: "circle-check"
          }), (0, DF.jsx)(sF.c, {
            amount: jF
          }), (0, DF.jsx)("span", {
            children: HF("newPlayerDeal:added")
          })]
        }), (0, DF.jsx)(iF.l, {
          className: "NewPlayerDealAddedOk",
          onClick: pF,
          children: HF("general:ok")
        })]
      })
    }

    function mF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: pF
      } = (0, gF.c)(), HF = (FF, pF) => {
        jF(), (0, WF.c)(FF, pF, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: oF,
        notice: KF,
        buy: zF
      } = (0, tF.e)(HF), CF = (0, JF.g)(), qF = pF.mayBuy() || (0, vF.guestsMayBuy)(), iF = null === CF ? !qF : CF.guest && !pF.isLoggedIn();
      return {
        purchaseUnderWay: oF,
        notice: KF,
        needsLogin: iF,
        buyPack: function(jF, oF) {
          (0, yF.A)("new_player_deal.buy", (0, RF.d)(jF.arm, FF, oF.pack.packageId)), null === CF ? zF(function(FF) {
            return {
              sku: FF.pack.packageId,
              tier: FF.tier,
              amount: FF.pack.gems,
              bonusPercent: 0,
              package: FF.package
            }
          }(oF), null, {
            followPending: !1
          }).then((FF => {
            YF(FF, pF, oF)
          })) : iF ? HF(oF.pack.packageId, null) : OF((0, yF.b)(pF), oF)
        }
      }
    }
  },
  35926: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => ZF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(5796),
      WF = pF(1314),
      tF = pF(1550),
      KF = pF(1665),
      zF = pF(1712),
      CF = pF(1571),
      qF = pF(3700),
      gF = pF(1429);
    const iF = {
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

    function lF(FF) {
      let {
        platform: jF
      } = FF;
      const pF = "youtube" === jF;
      return (0, gF.jsxs)("span", {
        className: oF()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: pF
        }),
        children: [pF && (0, gF.jsx)(qF.b, {
          variant: "white"
        }), !pF && (0, gF.jsx)(tF.e, {
          name: iF[jF].icon,
          kit: "brands"
        })]
      })
    }

    function sF(FF) {
      let {
        platform: jF,
        link: pF,
        editable: HF,
        userContext: oF,
        onLinksUpdated: qF
      } = FF;
      const {
        t: sF
      } = (0, WF.C)(), ZF = iF[jF];
      if (!pF && !HF) return null;

      function yF() {
        var FF;
        if (!oF || !qF) return;
        CF.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ZF.name
            }
          },
          prefixText: vF.u[jF],
          placeholderText: "playBloxd",
          initialValue: null !== (FF = null === pF || void 0 === pF ? void 0 : pF.handle) && void 0 !== FF ? FF : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: pF ? "general:remove" : void 0
        }).getResult().then((async FF => {
          if ("notificationTornDown" !== FF && null !== FF) try {
            "submit" === FF.type ? await zF.e.setSocialLink(oF, jF, FF.value) : await zF.e.clearSocialLink(oF, jF), qF()
          } catch (pF) {
            console.error("Failed to update social link", pF), CF.NotificationProvider.showAlertPopup({
              title: pF.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (pF) {
        const FF = `@${pF.handle}`;
        return (0, gF.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: ZF.color
          },
          href: pF.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, gF.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, gF.jsx)(lF, {
              platform: jF
            }), (0, gF.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, gF.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: FF
              })
            })]
          }), HF && (0, gF.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, KF.U)({
              stopPropagation: !0
            }),
            onClick: FF => {
              FF.stopPropagation(), FF.preventDefault(), yF()
            },
            children: (0, gF.jsx)(tF.e, {
              name: "pen-to-square"
            })
          }), !HF && (0, gF.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, gF.jsx)(tF.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, gF.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: ZF.color
        },
        ...(0, KF.U)(),
        onClick: () => {
          yF()
        },
        children: [(0, gF.jsx)(lF, {
          platform: jF
        }), (0, gF.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, gF.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ZF.name
          }), (0, gF.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: sF("homePage:profileSocialLinkAdd")
          })]
        }), (0, gF.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, gF.jsx)(tF.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ZF(FF) {
      let {
        socialLinks: jF,
        editable: pF = !1,
        userContext: HF,
        onLinksUpdated: oF
      } = FF;
      if (!pF && 0 === jF.length) return null;
      const WF = new Map(jF.map((FF => [FF.platform, FF]))),
        tF = pF ? vF.t : jF.map((FF => FF.platform));
      return (0, gF.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, gF.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: tF.map((FF => (0, gF.jsx)(sF, {
            platform: FF,
            link: WF.get(FF),
            editable: pF,
            userContext: HF,
            onLinksUpdated: oF
          }, FF)))
        })
      })
    }
  },
  36080: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1429);

    function WF(FF) {
      let {
        owned: jF,
        total: pF
      } = FF;
      return pF <= 1 ? null : (0, vF.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: pF
        }, ((FF, pF) => (0, vF.jsx)("span", {
          className: oF()("TierPip", {
            Filled: pF < jF
          })
        }, pF)))
      })
    }
  },
  36116: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(51),
      oF = pF(5023);

    function vF() {
      const [FF, jF] = (0, HF.useState)(!1);
      return (0, HF.useLayoutEffect)((() => {
        let FF = !0;
        return (0, oF.d)().then((() => {
          FF && jF(!0)
        })), () => {
          FF = !1
        }
      }), []), FF
    }
  },
  36146: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(2223),
      oF = pF(1712);
    const vF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(FF, jF) {
        FF !== this.userContext && this.sendHeld(), this.userContext = FF;
        for (const [HF, oF] of jF) this.pending.set(HF, oF);
        if (null !== this.timer) return;
        const pF = this.lastSentAt + 1100 - Date.now();
        pF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), pF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const jF = Array.from(this.pending, (FF => {
          let [jF, pF] = FF;
          return {
            Vv: jF,
            Ev: pF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), oF.e.updateCosmetics(FF, jF).catch((FF => {
          console.error("Failed to update cosmetics", FF)
        }))
      }
    };

    function WF(FF, jF) {
      for (const [pF, HF] of jF) FF.setPlayerCosmetics(pF, HF);
      if (null === HF.gameBridge.latest("connectedGame").websocketUrl) vF.save(FF, jF);
      else
        for (const [pF, oF] of jF) HF.gameBridge.send("updateMyCosmetic", {
          Vv: pF,
          Ev: oF
        })
    }
  },
  36153: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      e: () => lF,
      i: () => CF,
      j: () => yF,
      k: () => zF,
      o: () => qF,
      r: () => sF,
      v: () => iF
    });
    var HF = pF(3223),
      oF = pF(1775),
      vF = pF(3232),
      WF = pF(1777),
      tF = pF(36155),
      KF = pF(1371);

    function zF(FF, jF, pF) {
      return !(0, HF.x)(FF, jF) && !(0, HF.L)(FF, jF, pF)
    }

    function CF(FF, jF, pF, HF) {
      return Object.entries(FF).filter((FF => {
        let [oF, vF] = FF;
        return jF[oF] !== vF && !zF(oF, vF, pF) && !HF(oF, vF)
      }))
    }

    function qF(FF, jF) {
      return !(0, HF.H)(FF, jF)
    }

    function gF(FF) {
      return Object.entries(FF).filter((FF => {
        let [jF, pF] = FF;
        return !(0, HF.x)(jF, pF)
      }))
    }

    function iF(FF, jF) {
      return qF(FF, jF) && gF(FF).some((FF => {
        let [pF, oF] = FF;
        return (0, HF.L)(pF, oF, jF)
      }))
    }

    function lF(FF) {
      return oF.p.find((jF => (0, oF.g)(jF) === FF))
    }

    function sF(FF, jF) {
      return oF.t.includes(FF) && null === (0, HF.m)(FF, jF)
    }

    function ZF(FF, jF, pF) {
      var oF;
      if (!zF(FF, jF, pF)) return null;
      const WF = (0, vF.i)(FF, jF).cosmeticPack;
      return sF(WF, pF) ? WF : null !== (oF = (0, HF.f)(FF, jF).find((FF => sF(FF, pF)))) && void 0 !== oF ? oF : null
    }

    function yF(FF, jF, pF) {
      const vF = function(FF, jF) {
          for (const [oF, vF] of Object.entries(WF.c)) {
            var pF;
            if (!(0, tF.d)(vF.cosmetics, FF) || !qF(vF.cosmetics, jF)) continue;
            const WF = null !== (pF = lF(oF)) && void 0 !== pF ? pF : vF.cosmeticPack;
            if (Object.entries(vF.cosmetics).every((FF => {
                let [pF, oF] = FF;
                return !zF(pF, oF, jF) || (0, HF.b)(WF, pF, oF)
              })) && sF(WF, jF)) return WF
          }
          return null
        }(jF, pF),
        CF = null === vF ? [] : [{
          kind: "characters",
          pack: vF
        }],
        gF = "characters" === FF ? KF.r : [FF, ...KF.r.filter((jF => jF !== FF))];
      for (const WF of gF) {
        const FF = jF[WF];
        if (void 0 === FF || null !== vF && (0, HF.b)(vF, WF, FF)) continue;
        const tF = ZF(WF, FF, pF);
        if (null === tF) continue;
        const KF = void 0 === (0, oF.g)(tF) ? -1 : CF.findIndex((FF => FF.pack === tF)); - 1 === KF ? CF.push({
          kind: WF,
          pack: tF
        }) : CF[KF] = {
          kind: "characters",
          pack: tF
        }
      }
      return CF
    }
  },
  35996: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => sF,
      h: () => lF
    });
    pF(35998);
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(35993);

    function tF(FF, jF) {
      return Math.max(1, Math.round(FF * jF))
    }

    function KF(FF, jF) {
      const pF = jF * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        HF = function(FF, jF) {
          if (FF.lines) return tF(FF.lineThickness, jF) % 2;
          if (FF.dot) return tF(FF.dotSize, jF) % 2;
          return zF(FF, jF) % 2
        }(FF, jF),
        oF = CF(FF.lineThickness * pF, HF),
        vF = tF(FF.lineLength, pF),
        WF = Math.round(FF.gap * pF),
        KF = FF.outline > 0 ? tF(FF.outline, pF) : 0,
        gF = [];
      if (FF.lines && (gF.push({
          x: oF + WF,
          y: 0,
          w: vF,
          h: oF,
          arm: "right"
        }), gF.push({
          x: -WF - vF,
          y: 0,
          w: vF,
          h: oF,
          arm: "left"
        }), gF.push({
          x: 0,
          y: oF + WF,
          w: oF,
          h: vF,
          arm: "down"
        }), FF.tStyle || gF.push({
          x: 0,
          y: -WF - vF,
          w: oF,
          h: vF,
          arm: "up"
        }), 0 === WF && gF.push({
          x: 0,
          y: 0,
          w: oF,
          h: oF
        })), FF.dot) {
        const jF = CF(FF.dotSize * pF, HF),
          vF = FF.lines && 0 === WF && FF.dotSize > FF.lineThickness ? Math.max(jF, oF + 2) : jF,
          tF = (oF - vF) / 2;
        gF.push({
          x: tF,
          y: tF,
          w: vF,
          h: vF
        })
      }
      const iF = gF.map((FF => ({
        ...FF,
        x: FF.x - KF,
        y: FF.y - KF,
        w: FF.w + 2 * KF,
        h: FF.h + 2 * KF
      })));
      let lF = null,
        sF = null;
      if (FF.circle) {
        const jF = tF(FF.circleThickness, pF),
          vF = function(FF, jF) {
            return FF + (FF % 2 === jF ? 0 : 1)
          }(zF(FF, pF), HF),
          WF = (oF - vF) / 2;
        lF = qF(WF, vF, jF), KF > 0 && (sF = qF(WF - KF, vF + 2 * KF, jF + 2 * KF))
      }
      return {
        cell: oF,
        fills: gF,
        outlines: KF > 0 ? iF : [],
        ring: lF,
        ringOutline: sF
      }
    }

    function zF(FF, jF) {
      return Math.round(FF.circleRadius * jF * 2 + tF(FF.circleThickness, jF))
    }

    function CF(FF, jF) {
      return Math.max(2 - jF, 2 * Math.round((FF - jF) / 2) + jF)
    }

    function qF(FF, jF, pF) {
      const HF = 2 * pF >= jF - 1;
      return {
        x: FF,
        y: FF,
        size: jF,
        border: Math.min(pF, Math.floor(jF / 2)),
        filled: HF
      }
    }
    var gF = pF(1429);
    const iF = 1.4;

    function lF(FF, jF) {
      return FF && jF ? `scale(${iF})` : "scale(1)"
    }

    function sF(FF) {
      return "classic" === FF.settings.style ? (0, gF.jsx)(JF, {
        ...FF
      }) : (0, gF.jsx)(XF, {
        ...FF
      })
    }
    const ZF = .125;

    function yF(FF, jF) {
      const pF = {};
      if (FF.color !== WF.e.color && (pF.color = (0, WF.i)(FF.color)), FF.opacity !== WF.e.opacity && (pF.opacity = FF.opacity / 100), FF.outline !== WF.e.outline || FF.outlineColor !== WF.e.outlineColor) {
        const jF = FF.outline,
          HF = (0, WF.i)(FF.outlineColor);
        pF.textShadow = jF > 0 ? `-${jF}px 0 ${HF}, 0 ${jF}px ${HF}, ${jF}px 0 ${HF}, 0 -${jF}px ${HF}` : "none"
      }
      if (FF.size !== WF.e.size) {
        const HF = FF.size / 100;
        pF.fontSize = jF ? `calc(max(1.3rem, 18px) * ${HF})` : `calc(1.3rem * ${HF})`, pF.marginTop = `-${ZF}em`, pF.transformOrigin = `50% calc(50% + ${ZF}em)`
      }
      return pF
    }

    function JF(FF) {
      let {
        settings: jF,
        touch: pF,
        inPreview: HF,
        inEditor: vF,
        pressed: WF = !1,
        pressRef: tF
      } = FF;
      return (0, gF.jsx)("div", {
        className: oF()("Crosshair", {
          Touch: pF,
          CrosshairInPreview: HF,
          CrosshairInEditor: vF || HF
        }),
        ref: tF,
        style: {
          transform: lF(WF, jF.growOnClick),
          ...yF(jF, pF)
        },
        children: "+"
      })
    }

    function RF(FF, jF) {
      return FF / jF + "px"
    }

    function DF(FF, jF, pF, HF) {
      return {
        ...OF(FF, jF, pF),
        width: RF(FF.w, pF),
        height: RF(FF.h, pF),
        background: HF
      }
    }

    function hF(FF, jF, pF) {
      return {
        left: RF(FF.x, jF),
        top: RF(FF.y, jF),
        width: RF(FF.size, jF),
        height: RF(FF.size, jF),
        borderWidth: RF(FF.border, jF),
        borderColor: pF,
        background: FF.filled ? pF : void 0
      }
    }
    const bF = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function OF(FF, jF, pF) {
      const [HF, oF] = FF.arm ? bF[FF.arm] : [0, 0], vF = Math.round(jF * pF);
      return {
        left: RF(FF.x + HF * vF, pF),
        top: RF(FF.y + oF * vF, pF)
      }
    }

    function YF(FF) {
      return FF.arm ? {
        "data-arm": FF.arm,
        "data-x": FF.x,
        "data-y": FF.y
      } : {}
    }

    function XF(FF) {
      let {
        settings: jF,
        inPreview: pF,
        inEditor: HF,
        pressed: tF = !1,
        spread: zF,
        spreadRef: CF
      } = FF;
      const qF = (0, vF.useRef)(null),
        {
          box: lF,
          dpr: sF
        } = function(FF) {
          const [jF, pF] = (0, vF.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, vF.useLayoutEffect)((() => {
            const jF = FF.current;
            if (!jF) return;
            const HF = () => {
              const FF = jF.getBoundingClientRect(),
                HF = window.devicePixelRatio || 1;
              pF((jF => jF.dpr === HF && jF.box.left === FF.left && jF.box.top === FF.top && jF.box.width === FF.width && jF.box.height === FF.height ? jF : {
                box: {
                  left: FF.left,
                  top: FF.top,
                  width: FF.width,
                  height: FF.height
                },
                dpr: HF
              }))
            };
            HF();
            const oF = new ResizeObserver(HF);
            return oF.observe(jF), window.addEventListener("resize", HF), window.addEventListener("scroll", HF, !0), () => {
              oF.disconnect(), window.removeEventListener("resize", HF), window.removeEventListener("scroll", HF, !0)
            }
          }), [FF]), jF
        }(qF),
        ZF = (0, vF.useRef)(sF);
      ZF.current = sF;
      const yF = KF(jF, sF, tF && jF.growOnClick ? iF : 1),
        JF = function(FF, jF, pF) {
          const HF = Math.round((FF.left + FF.width / 2) * pF - jF / 2),
            oF = Math.round((FF.top + FF.height / 2) * pF - jF / 2);
          return {
            x: HF / pF - FF.left,
            y: oF / pF - FF.top
          }
        }(lF, yF.cell, sF),
        RF = (0, WF.i)(jF.color),
        bF = (0, WF.i)(jF.outlineColor),
        XF = (0, vF.useRef)(0);
      (0, vF.useLayoutEffect)((() => {
        if (CF) return CF.current = FF => {
          var jF;
          XF.current = FF, null === (jF = qF.current) || void 0 === jF || jF.querySelectorAll("[data-arm]").forEach((jF => {
            Object.assign(jF.style, OF(function(FF) {
              return {
                x: Number(FF.dataset.x),
                y: Number(FF.dataset.y),
                arm: FF.dataset.arm
              }
            }(jF), FF, ZF.current))
          }))
        }, () => {
          CF.current = null
        }
      }), [CF]);
      const QF = null !== zF && void 0 !== zF ? zF : XF.current;
      return (0, gF.jsx)("div", {
        ref: qF,
        className: oF()("CrosshairShapes", {
          CrosshairInPreview: pF,
          CrosshairInEditor: HF || pF,
          CrosshairSpreads: void 0 !== CF
        }),
        children: (0, gF.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: JF.x,
            top: JF.y,
            opacity: jF.opacity / 100
          },
          children: (0, gF.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [yF.ringOutline && (0, gF.jsx)("div", {
              className: "CrosshairRing",
              style: hF(yF.ringOutline, sF, bF)
            }), yF.outlines.map(((FF, jF) => (0, gF.jsx)("div", {
              className: "CrosshairPart",
              ...YF(FF),
              style: DF(FF, QF, sF, bF)
            }, `o${jF}`))), yF.ring && (0, gF.jsx)("div", {
              className: "CrosshairRing",
              style: hF(yF.ring, sF, RF)
            }), yF.fills.map(((FF, jF) => (0, gF.jsx)("div", {
              className: "CrosshairPart",
              ...YF(FF),
              style: DF(FF, QF, sF, RF)
            }, `f${jF}`)))]
          })
        })
      })
    }
  },
  36006: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF,
      f: () => ZF,
      i: () => sF
    });
    var HF = pF(35993);
    const oF = "XH1-",
      vF = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      WF = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      tF = ["color", "outlineColor"],
      KF = 1 + 3 * tF.length + WF.length + 1,
      zF = Math.ceil(8 * KF / Math.log2(62)),
      CF = oF.length + zF;

    function qF(FF) {
      let jF = 90;
      for (const pF of FF) jF = 31 * jF + pF & 255;
      return jF
    }
    const gF = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      iF = BigInt(gF.length);

    function lF(FF, jF) {
      let pF = 0n;
      for (const oF of FF) {
        const FF = gF.indexOf(oF);
        if (FF < 0) return null;
        pF = pF * iF + BigInt(FF)
      }
      if (pF >> BigInt(8 * jF) !== 0n) return null;
      const HF = [];
      for (let oF = 0; oF < jF; oF++) HF.unshift(Number(0xffn & pF)), pF >>= 8n;
      return HF
    }

    function sF(FF) {
      let jF = "shapes" === FF.style ? 1 : 0;
      vF.forEach(((pF, HF) => {
        FF[pF] && (jF |= 1 << HF + 1)
      }));
      const pF = [jF];
      for (const oF of tF) {
        const jF = (0, HF.g)(oF, FF[oF]);
        pF.push(jF >> 16 & 255, jF >> 8 & 255, 255 & jF)
      }
      for (const oF of WF) {
        const {
          min: jF,
          step: vF
        } = HF.c[oF];
        pF.push(Math.round(((0, HF.g)(oF, FF[oF]) - jF) / vF))
      }
      return pF.push(qF(pF)), oF + function(FF, jF) {
        let pF = 0n;
        for (const oF of FF) pF = pF << 8n | BigInt(oF);
        let HF = "";
        for (let oF = 0; oF < jF; oF++) HF = gF[Number(pF % iF)] + HF, pF /= iF;
        return HF
      }(pF, zF)
    }

    function ZF(FF) {
      for (const jF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${zF}})`, "gi"))) {
        const FF = yF(lF(jF[1], KF));
        if (FF) return FF
      }
      return null
    }

    function yF(FF) {
      if (!FF || FF.length !== KF || qF(FF.slice(0, -1)) !== FF[FF.length - 1]) return null;
      const jF = FF[0],
        pF = {
          ...HF.e,
          style: 1 & jF ? "shapes" : "classic"
        };
      vF.forEach(((FF, HF) => {
        pF[FF] = 0 !== (jF & 1 << HF + 1)
      }));
      let oF = 1;
      for (const HF of tF) pF[HF] = FF[oF] << 16 | FF[oF + 1] << 8 | FF[oF + 2], oF += 3;
      for (const vF of WF) {
        const {
          min: jF,
          step: WF
        } = HF.c[vF];
        pF[vF] = (0, HF.g)(vF, jF + FF[oF] * WF), oF++
      }
      return pF
    }
  },
  35993: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      e: () => oF,
      g: () => vF,
      i: () => zF,
      k: () => KF,
      n: () => CF,
      q: () => tF,
      t: () => WF
    });
    const HF = {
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
      oF = Object.freeze({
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

    function vF(FF, jF) {
      var pF;
      const {
        min: vF,
        max: WF,
        step: tF
      } = HF[FF];
      if (!Number.isFinite(jF)) return oF[FF];
      const KF = (null !== (pF = String(tF).split(".")[1]) && void 0 !== pF ? pF : "").length,
        zF = Number((Math.round(jF / tF) * tF).toFixed(KF));
      return Math.min(WF, Math.max(vF, zF))
    }

    function WF(FF, jF, pF) {
      const HF = "number" === typeof pF ? vF(jF, pF) : pF;
      return {
        ...FF,
        [jF]: HF
      }
    }

    function tF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(oF).every((HF => pF.includes(HF) || FF[HF] === jF[HF]))
    }

    function KF(FF) {
      return tF(FF, oF)
    }

    function zF(FF) {
      return `#${FF.toString(16).padStart(6,"0")}`
    }

    function CF(FF) {
      const jF = /^#?([0-9a-f]{6})$/i.exec(FF.trim());
      return jF ? parseInt(jF[1], 16) : null
    }
  },
  36010: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF,
      h: () => gF
    });
    var HF = pF(51),
      oF = pF(29),
      vF = pF(36006),
      WF = pF(35993);
    const tF = "crosshairCode";
    let KF = null;
    const zF = new Set;

    function CF() {
      if (null === KF) {
        var FF;
        const jF = oF.j.getItem(tF);
        KF = null !== (FF = "string" === typeof jF ? (0, vF.f)(jF) : null) && void 0 !== FF ? FF : WF.e
      }
      return KF
    }

    function qF(FF) {
      KF = FF, (0, WF.k)(FF) ? oF.j.removeItem(tF) : oF.j.setItem(tF, (0, vF.i)(FF));
      for (const jF of zF) jF()
    }

    function gF() {
      const [FF, jF] = (0, HF.useState)(CF);
      return (0, HF.useEffect)((() => {
        const FF = () => {
          jF(CF())
        };
        return FF(), pF = FF, zF.add(pF), () => {
          zF.delete(pF)
        };
        var pF
      }), []), FF
    }
  },
  36084: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      c: () => WF,
      f: () => vF
    });
    var HF = pF(51);
    const oF = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(FF) {
        var jF;
        return null !== (jF = this.inFlight.get(FF)) && void 0 !== jF ? jF : 0
      }
      setInFlight(FF, jF) {
        this.getInFlight(FF) !== jF && (this.inFlight.set(FF, jF), this.notify())
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      getLanding(FF) {
        var jF, pF;
        return null !== (jF = null === (pF = this.landings.get(FF)) || void 0 === pF ? void 0 : pF.at(-1)) && void 0 !== jF ? jF : null
      }
      hasLanding(FF, jF) {
        var pF, HF;
        return null !== (pF = null === (HF = this.landings.get(FF)) || void 0 === HF ? void 0 : HF.includes(jF)) && void 0 !== pF && pF
      }
      addLanding(FF, jF) {
        var pF;
        const HF = null !== (pF = this.landings.get(FF)) && void 0 !== pF ? pF : [];
        return this.landings.set(FF, [...HF, jF]), this.notify(), () => {
          this.landings.set(FF, this.landings.get(FF).filter((FF => FF !== jF))), this.notify()
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    };

    function vF(FF, jF) {
      const [pF, vF] = (0, HF.useState)((() => oF.getInFlight(FF)));
      return (0, HF.useLayoutEffect)((() => {
        const jF = () => {
          vF(oF.getInFlight(FF))
        };
        return jF(), oF.subscribe(jF)
      }), [FF]), Math.max(0, jF - pF)
    }

    function WF(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, HF.useLayoutEffect)((() => {
        if (pF) return oF.addLanding(FF, jF.current)
      }), [FF, jF, pF])
    }
  },
  36190: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      d: () => vF
    });
    var HF = pF(10486);
    let oF = {
      open: async () => {
        throw new Error(HF.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function vF(FF) {
      oF = FF
    }

    function WF() {
      return oF
    }
  },
  10486: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => zF,
      k: () => CF,
      o: () => KF
    });
    var HF = pF(23);
    const oF = 1500,
      vF = 1e3,
      WF = {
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
      tF = new Set(Object.values(WF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function KF(FF) {
      return FF instanceof Error && tF.has(FF.message) ? FF.message : void 0
    }

    function zF(FF) {
      HF.l.Hq("hideBottomMessage", FF.text)
    }

    function CF(FF) {
      var jF;
      const pF = null !== (jF = FF.timeoutMs) && void 0 !== jF ? jF : "Error" === FF.type ? oF : vF;
      HF.l.Hq("showBottomMessage", {
        message: FF.text,
        timeoutLength: pF,
        type: FF.type
      })
    }
  },
  35989: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      f: () => oF
    });
    var HF = pF(20);

    function oF(FF, jF) {
      return FF && !jF
    }

    function vF() {
      return oF(HF.e.get("isTouchScreen"), HF.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5956: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      d: () => vF,
      h: () => oF
    });
    let HF = null;

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }

    function WF(FF) {
      return "bloxd" === FF.site && !FF.isMobileApp && !FF.isTouchScreen
    }
  },
  35956: (FF, jF, pF) => {
    function HF(FF, jF) {
      return FF && !jF
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  35964: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(1451);

    function oF() {
      var FF, jF;
      return null !== (FF = null === (jF = screen.orientation) || void 0 === jF ? void 0 : jF.type) && void 0 !== FF ? FF : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const vF = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && oF() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = oF(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, HF.es)(new Error("Game view size held for 60 s"))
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
        let jF = !1;
        return () => {
          if (jF && this.isHeld()) return null;
          const pF = FF();
          return jF ||= null !== pF, pF
        }
      }
      onRelease(FF) {
        return this.resizers.add(FF), () => {
          this.resizers.delete(FF)
        }
      }
    }
  },
  35923: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => JF,
      i: () => zF,
      j: () => sF,
      k: () => lF
    });
    var HF = pF(147),
      oF = pF(1404),
      vF = pF(1324),
      WF = pF(1252),
      tF = pF(2002);
    const KF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function zF(FF) {
      return KF[FF]
    }

    function CF(FF) {
      return (0, tF.e)(FF) ? "outdated" : FF instanceof HF.e ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function qF(FF, jF, pF) {
      return (0, WF.postJsonWithMetricsCookiesAndJsonResponse)(`${vF.clientSideServerUrls.indexUrl}${jF}`, pF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", jF, FF), {
        outcome: "failed",
        failure: CF(FF)
      })))
    }

    function gF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function iF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function lF(FF) {
      const jF = await qF(FF, "/index/name/random", {});
      return gF(jF) ? jF : "err" in jF ? iF(jF.err) : (FF.setPlayerName(jF.name), {
        outcome: "changed",
        name: jF.name
      })
    }
    async function sF(FF, jF) {
      const pF = await qF(FF, "/index/name/update", {
        name: jF
      });
      return gF(pF) ? pF : "err" in pF ? iF(pF.err) : pF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(jF), {
        outcome: "changed",
        name: jF
      })
    }

    function ZF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const HF = 1 === jF ? 1 : 10 ** (jF - 1),
        vF = String(HF + Math.floor(pF() * (10 ** jF - HF)));
      return `${FF.slice(0,oF.g-jF)}${vF}`
    }
    const yF = [1, 2, 3, 4];
    async function JF(FF, jF) {
      const pF = await sF(FF, jF);
      if ("taken" !== pF.outcome) return pF;
      for (const HF of yF) {
        const pF = ZF(jF, HF),
          oF = await sF(FF, pF);
        if ("taken" !== oF.outcome) return oF
      }
      return {
        outcome: "taken"
      }
    }
  },
  35971: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      h: () => KF
    });
    var HF = pF(20);
    const oF = 24,
      vF = "farNametags",
      WF = 1e5;

    function tF() {
      var FF;
      return null === (FF = HF.e.get("showDistantNametags")) || void 0 === FF || FF
    }

    function KF() {
      var FF;
      return null !== (FF = function() {
        const FF = new URLSearchParams(window.location.search).get(vF),
          jF = null === FF || "" === FF ? NaN : Number(FF);
        return Number.isFinite(jF) && jF >= 0 ? Math.min(jF, WF) : null
      }()) && void 0 !== FF ? FF : tF() ? 0 : oF
    }
  },
  36091: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => qF,
      k: () => CF
    });
    const HF = .01,
      oF = .08,
      vF = .01,
      WF = 5,
      tF = 100,
      KF = 40,
      zF = 800;

    function CF(FF, jF, pF) {
      return {
        ...FF,
        alpha: FF.alpha - jF * HF,
        beta: Math.min(Math.PI - vF, Math.max(vF, FF.beta - pF * HF))
      }
    }

    function qF(FF) {
      const {
        canvas: jF
      } = FF;
      let pF = null;
      const HF = FF => {
          var HF;
          pF = {
            pointer: FF.pointerId,
            x: FF.clientX,
            y: FF.clientY
          }, null === (HF = jF.setPointerCapture) || void 0 === HF || HF.call(jF, FF.pointerId)
        },
        vF = jF => {
          var HF;
          const oF = FF.orbit;
          if ((null === (HF = pF) || void 0 === HF ? void 0 : HF.pointer) !== jF.pointerId || null === oF) return;
          const vF = jF.clientX - pF.x,
            WF = jF.clientY - pF.y;
          pF = {
            ...pF,
            x: jF.clientX,
            y: jF.clientY
          }, FF.setOrbit({
            ...CF(oF, vF, WF),
            radius: oF.radius
          })
        },
        qF = FF => {
          var jF;
          (null === (jF = pF) || void 0 === jF ? void 0 : jF.pointer) === FF.pointerId && (pF = null)
        },
        gF = jF => {
          const pF = FF.orbit;
          if (null === pF) return;
          jF.preventDefault();
          const HF = jF.deltaY * (jF.deltaMode === WheelEvent.DOM_DELTA_LINE ? KF : jF.deltaMode === WheelEvent.DOM_DELTA_PAGE ? zF : 1),
            vF = Math.min(tF, Math.max(WF, pF.radius + HF * oF));
          FF.setOrbit({
            ...pF,
            radius: vF
          })
        };
      return jF.style.touchAction = "none", jF.addEventListener("pointerdown", HF), jF.addEventListener("pointermove", vF), jF.addEventListener("pointerup", qF), jF.addEventListener("pointercancel", qF), jF.addEventListener("wheel", gF, {
        passive: !1
      }), () => {
        jF.removeEventListener("pointerdown", HF), jF.removeEventListener("pointermove", vF), jF.removeEventListener("pointerup", qF), jF.removeEventListener("pointercancel", qF), jF.removeEventListener("wheel", gF)
      }
    }
  },
  35980: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF,
      i: () => qF,
      j: () => CF
    });
    var HF = pF(264),
      oF = pF(84),
      vF = pF(117),
      WF = pF(114),
      tF = pF(678);
    const KF = new Set(["mali_bifrost"]);

    function zF() {
      if (tF.d) return;
      const FF = (0, oF.pageOperatingSystem)();
      if ("android" !== FF && "windows" !== FF || (0, tF.b)("webgl_default")) return;
      if ("windows" === FF) return FF => "qualcomm" === (0, oF.normaliseGpuVendor)((0, WF.d)(FF).vendor);
      const jF = (0, vF.n)(),
        pF = null === jF ? (0, HF.u)() : (0, HF.k)(jF.vendor, jF.renderer);
      return null !== pF && KF.has(pF) ? FF => (0, HF.n)((0, WF.d)(FF).vendor, pF) : void 0
    }

    function CF(FF, jF) {
      return FF ? () => !0 : jF()
    }
    async function qF(FF) {
      try {
        const jF = CF(FF, zF),
          pF = navigator.gpu;
        if (void 0 === jF || void 0 === pF) return !1;
        const HF = await (0, WF.q)(pF, {
          seed: !1,
          compatibility: jF
        });
        return "string" !== typeof HF && HF.compatibility && !(0, WF.l)(HF.adapter)
      } catch (jF) {
        return console.error("WebGPU compatibility-mode adapter request failed.", jF), !1
      }
    }
  },
  36088: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      h: () => WF
    });
    const HF = [{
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

    function oF(FF) {
      let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const jF = FF < 0 ? "-" : "",
            pF = Math.abs(FF);
          return pF >= 10 ? `${jF}${pF.toFixed(1).replace(/\.0$/,"")}` : `${jF}${pF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        jF = BigInt(Math.floor(FF))
      } else jF = FF;
      const oF = jF < 0n ? -jF : jF,
        vF = jF < 0n ? "-" : "",
        WF = oF.toString();
      if (WF.length <= pF) return `${vF}${WF}`;
      const tF = 3 * Math.floor((WF.length - 1) / 3);
      if (tF < 3) return `${vF}${WF}`;
      if (tF > 3 * HF.length) {
        const FF = WF[0],
          jF = WF.slice(1, 3).replace(/0+$/, "");
        return `${vF}${jF?`${FF}.${jF}`:FF}e${WF.length-1}`
      }
      const {
        threshold: KF,
        suffix: zF
      } = HF[HF.length - tF / 3], CF = oF / KF, qF = Number(1000n * (oF % KF) / KF), gF = Number(CF) + qF / 1e3;
      let iF;
      return iF = gF >= 100 ? Math.floor(gF).toString() : gF >= 10 ? gF.toFixed(1).replace(/\.0$/, "") : gF.toFixed(2).replace(/\.?0+$/, ""), `${vF}${iF}${zF}`
    }
    const vF = HF.map((FF => {
      let {
        threshold: jF,
        suffix: pF
      } = FF;
      return {
        threshold: Number(jF),
        suffix: pF
      }
    })).filter((FF => {
      let {
        threshold: jF
      } = FF;
      return Number.isFinite(jF)
    }));

    function WF(FF) {
      const jF = Math.abs(FF),
        pF = FF < 0 ? "-" : "";
      for (const {
          threshold: HF,
          suffix: oF
        }
        of vF)
        if (jF >= HF) {
          const FF = jF / HF;
          if (FF >= 1e3) return `${pF}${jF.toExponential(2).replace("e+","e")}`;
          let vF;
          return vF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${pF}${vF}${oF}`
        } return `${pF}${jF}`
    }
  },
  36040: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF,
      f: () => gF,
      i: () => qF,
      m: () => WF,
      p: () => zF,
      q: () => KF
    });
    var HF = pF(362);
    const oF = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      vF = {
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

    function WF(FF) {
      var jF;
      return null !== (jF = vF[FF]) && void 0 !== jF ? jF : {
        translationKey: ""
      }
    }
    const tF = {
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

    function KF(FF) {
      return oF.includes(FF)
    }

    function zF(FF) {
      var jF;
      return !0 === (null === FF || void 0 === FF || null === (jF = FF.customAttributes) || void 0 === jF ? void 0 : jF.cannotEnchant)
    }

    function CF(FF, jF) {
      const {
        max: pF
      } = tF[FF].at(-1);
      return jF <= pF
    }

    function qF(FF) {
      const jF = Math.sin(FF / 80),
        pF = FF => {
          if (FF <= 0) return 0;
          if (FF > 1) return 1;
          let jF = 0;
          const pF = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let HF = 0; HF < pF.length; HF++) {
            jF += (HF % 2 === 0 ? 1 : -1) * pF[HF] * Math.pow(FF, 2 + HF) / (2 + HF)
          }
          return 72 * jF
        },
        HF = .3 - .78 * jF,
        oF = .5 - .78 * jF,
        vF = .6 - .7 * jF,
        WF = .8 - .6 * jF;
      let tF = pF(HF),
        KF = pF(oF) - tF,
        zF = pF(vF) - KF - tF,
        CF = pF(WF) - zF - KF - tF;
      HF < .041 && (KF /= 1 - tF, zF /= 1 - tF, CF /= 1 - tF, tF = 0), oF < .041 && (tF /= 1 - KF, zF /= 1 - KF, CF /= 1 - KF, KF = 0), vF < .041 && (tF /= 1 - zF, KF /= 1 - zF, CF /= 1 - zF, zF = 0), WF < .041 && (tF /= 1 - CF, KF /= 1 - CF, zF /= 1 - CF, CF = 0);
      return {
        commonProb: tF,
        uncommonProb: KF,
        rareProb: zF,
        epicProb: CF,
        legendaryProb: 1 - (CF + zF + KF + tF)
      }
    }

    function gF(FF, jF) {
      const {
        min: pF,
        max: oF
      } = tF[FF][jF], vF = HF.c.sampleUniformIntDistribution(pF, oF, "includeMax");
      return {
        ...qF(vF),
        level: vF
      }
    }
  },
  36026: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      f: () => oF,
      g: () => tF,
      j: () => vF,
      k: () => WF
    });
    const HF = 4194304,
      oF = 16777216,
      vF = 25,
      WF = 4096,
      tF = 8192
  },
  36023: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => KF,
      h: () => oF,
      i: () => tF,
      m: () => WF,
      o: () => CF,
      q: () => zF,
      t: () => qF
    });
    var HF = pF(36026);
    const oF = "/v1/part",
      vF = "/v1/finish",
      WF = "/v1/release",
      tF = "/v1/relay",
      KF = HF.d,
      zF = 6e4,
      CF = 15e3;

    function qF(FF) {
      return Math.ceil(FF / 16384 * 1e3)
    }
  },
  35998: () => {},
  36132: () => {},
  14471: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15577: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16970: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17491: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);