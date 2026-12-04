export const id = 100;
export const ids = [100, 250];
export const modules = {
  36552: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      i: () => Fs,
      l: () => zs,
      m: () => Xs
    });
    var Ps = qs(4008),
      as = qs(4010),
      Ys = qs(1679),
      bs = qs(1467),
      gs = qs(1368),
      vs = qs(1552);

    function Fs(ss, Ms) {
      return null === ss ? null : {
        collected: new Set(ss.collected),
        ownedPacks: Ms
      }
    }

    function zs(ss, Ms, qs) {
      return null !== ss && !(0, Ps.g)(as.d, Ms, qs, ss.collected, ss.ownedPacks)
    }

    function Xs(ss, Ms) {
      return Object.entries(Ms).some((Ms => {
        let [qs, Ps] = Ms;
        return zs(ss, qs, Ps)
      }))
    }

    function ds(ss) {
      let {
        locked: Ms,
        children: qs
      } = ss;
      return Ms ? (0, vs.jsx)(os, {
        children: qs
      }) : qs
    }

    function os(ss) {
      var Ms;
      let {
        children: qs
      } = ss;
      const {
        t: Ps
      } = (0, bs.H)(), {
        userContext: as
      } = (0, gs.b)(), Fs = null !== (Ms = as.dailyDrop) && void 0 !== Ms && Ms.hidden ? Ps("dailyDrop:lockedFromHidden") : Ps("dailyDrop:lockedFrom");
      return (0, vs.jsx)(Ys.f, {
        tooltipInner: (0, vs.jsx)(vs.Fragment, {
          children: Fs
        }),
        children: qs
      })
    }
  },
  36284: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      EverythingMenu: () => vo
    });
    var Ps = qs(60),
      as = qs(74),
      Ys = qs(1345),
      bs = qs.n(Ys),
      gs = qs(1713),
      vs = qs(1467),
      Fs = qs(2562),
      zs = qs(1785),
      Xs = qs(1359),
      ds = qs(1552);

    function os(ss) {
      return !!ss.iconElement || !!ss.faIcon
    }

    function Bs(ss) {
      var Ms;
      let {
        items: qs,
        link: Ps,
        onClick: as,
        selectedItemId: Ys,
        className: Bs,
        padStartsOnTab: Os = !0
      } = ss;
      const {
        t: is
      } = (0, vs.H)(), Ds = (0, Xs.j)(), ts = [];
      for (const bs of qs) {
        var Gs;
        const ss = ts[ts.length - 1];
        var Zs;
        if (ss && ss.title === (null !== (Gs = bs.section) && void 0 !== Gs ? Gs : null)) ss.items.push(bs);
        else ts.push({
          title: null !== (Zs = bs.section) && void 0 !== Zs ? Zs : null,
          items: [bs]
        })
      }
      const Us = Ds && qs.every(os);
      return (0, ds.jsxs)("div", {
        className: bs()("MenuSideBarBody", Bs),
        "data-pad-tabs": "2",
        children: [ts.map(((ss, Ms) => {
          var qs;
          return (0, ds.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ss.title && (0, ds.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: is(ss.title)
            }), ss.items.map((ss => {
              var Ms;
              const qs = os(ss);
              return (0, ds.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Ys === ss.id ? "true" : void 0,
                "data-pad-default-focus": Os && Ys === ss.id || void 0,
                className: bs()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Ys === ss.id
                }),
                onClick: () => {
                  as(ss.id)
                },
                children: [qs && (0, ds.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Ms = ss.iconElement) && void 0 !== Ms ? Ms : (0, ds.jsx)(gs.c, {
                    name: ss.faIcon
                  })
                }), (!Ds || !qs) && (0, ds.jsx)("div", {
                  children: is(ss.title)
                }), ss.redDot && (0, ds.jsx)(Fs.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ss.id)
            }))]
          }, null !== (qs = ss.title) && void 0 !== qs ? qs : Ms)
        })), Ps && (0, ds.jsxs)("div", {
          ...(0, zs.X)(),
          "data-pad-destructive": null === (Ms = Ps.padDestructive) || void 0 === Ms || Ms || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": Us ? is(Ps.title) : void 0,
          title: Us ? is(Ps.title) : void 0,
          onClick: Ps.onClick,
          children: [(0, ds.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, ds.jsx)(gs.c, {
              name: Ps.faIcon
            })
          }), !Us && (0, ds.jsx)("div", {
            children: is(Ps.title)
          }), !Us && (0, ds.jsx)(gs.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Os = qs(5912);

    function is(ss) {
      let {
        columnRef: Ms,
        shown: qs = !0,
        ...as
      } = ss;
      const Ys = (0, Ps.useRef)(null),
        {
          before: vs,
          after: Fs
        } = (0, Os.f)(Ys, "y");
      return (0, Ps.useLayoutEffect)((() => {
        const ss = Ys.current,
          Ms = ss.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Ms || 0 === ss.clientHeight) return;
        const qs = parseFloat(getComputedStyle(ss).scrollPaddingTop) || 0,
          Ps = ss.getBoundingClientRect(),
          as = Ms.getBoundingClientRect();
        as.top < Ps.top + qs ? ss.scrollTop -= Ps.top + qs - as.top : as.bottom > Ps.bottom - qs && (ss.scrollTop += as.bottom - (Ps.bottom - qs))
      }), [as.selectedItemId, qs]), (0, ds.jsxs)("div", {
        ref: Ms,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, ds.jsx)("div", {
          ref: Ys,
          className: bs()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: vs,
            MenuSidebarScrollMoreBelow: Fs
          }),
          children: (0, ds.jsx)(Bs, {
            ...as
          })
        }), Fs && (0, ds.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, ds.jsx)(gs.c, {
            name: "angle-down"
          })
        })]
      })
    }
    var Ds = qs(3391),
      ts = qs(1368),
      Gs = qs(3819),
      Zs = qs(4921),
      Us = qs(90),
      Qs = qs(2375),
      Ws = qs(3670),
      Es = qs(3675),
      cs = qs(2052),
      Ss = qs(1796),
      ps = qs(6707),
      Hs = qs(25),
      Ks = qs(36286);

    function ns(ss) {
      let {
        setApplySettingsCallback: Ms
      } = ss;
      const {
        clientEscMenuOptions: qs
      } = (0, Hs.p)(["clientEscMenuOptions"]), [as, Ys] = (0, Ps.useState)(!1), [bs, gs] = (0, Ps.useState)(!1), [vs, Fs] = (0, Ps.useState)(6400), [Xs, os] = (0, Ps.useState)(3600), [Bs, Os] = (0, Ps.useState)(!1), [is, Ds] = (0, Ps.useState)(!1);

      function ts(ss) {
        const Ms = "screenshot" === ss ? gs : Ys;
        Ms(!0);
        const qs = Bs ? "normals" : is ? "depth" : null;
        Ks.devTools.downloadScene(ss, {
          width: vs,
          height: Xs,
          colouring: qs
        }).catch((ss => {
          console.error("Couldn't download the scene", ss)
        })).finally((() => {
          Ms(!1)
        }))
      }
      return (0, ds.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, ds.jsx)(ps.b, {
          label: "Disable Ambient Occlusion",
          checked: qs.disableAmbientOcclusion,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ss
            }), Ms((() => ps.h))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Ks.devTools.supports("ambientLight") && (0, ds.jsx)(ps.e, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: qs.ambientLightIntensity,
          onChange: ss => {
            Ks.devTools.setAmbientLightIntensity(ss).then((() => {
              Hs.d.setClientEscMenuOptions({
                ambientLightIntensity: ss
              })
            })).catch((ss => {
              console.error("Couldn't set the ambient light", ss)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Ks.devTools.supports("weaponRaycasts") && (0, ds.jsx)(ps.b, {
          label: "Show Weapon Raycasts",
          checked: qs.showWeaponRaycasts,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              showWeaponRaycasts: ss
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), Ks.devTools.supports("sceneDownload") && (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ds.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, ds.jsx)(ps.b, {
              label: "Apply normal-based coloring",
              checked: Bs,
              onClick: ss => {
                Os(ss), ss && Ds(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, ds.jsx)(ps.b, {
              label: "Apply depth-based coloring",
              checked: is,
              onClick: ss => {
                Ds(ss), ss && Os(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, ds.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, ds.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, ds.jsx)(cs.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, Ms) => {
                  const qs = parseInt(ss) || 6400;
                  Fs(qs)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: vs.toString()
              }), (0, ds.jsx)("span", {
                children: "X"
              }), (0, ds.jsx)(cs.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, Ms) => {
                  const qs = parseInt(ss) || 3600;
                  os(qs)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Xs.toString()
              })]
            }), (0, ds.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, ds.jsxs)(zs.c, {
                onClick: () => {
                  ts("screenshot")
                },
                disabled: bs,
                children: [bs && (0, ds.jsx)(Ss.c, {}), "Download Screenshot"]
              }), (0, ds.jsxs)(zs.c, {
                onClick: () => {
                  ts("glb")
                },
                disabled: as,
                children: [as && (0, ds.jsx)(Ss.c, {}), "Download GLB"]
              })]
            })]
          }), (0, ds.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Is = qs(10885),
      ks = qs(830),
      xs = qs(1377),
      Ls = qs(6031),
      Ts = qs(36299),
      ls = qs(4720),
      As = qs(4853),
      fs = qs(1855),
      Rs = qs(1528),
      ys = qs(787),
      Cs = qs(2528),
      es = qs(2623),
      hs = qs(1831),
      Ns = qs(450),
      us = qs(740),
      Vs = qs(3684),
      ws = qs(2488);
    const rs = "store:retiredRankEnds";

    function ms(ss) {
      let {
        until: Ms,
        className: qs
      } = ss;
      const {
        t: Ps,
        selectedLanguage: as
      } = (0, vs.H)(), Ys = new Date(Ms).toLocaleDateString((0, vs.p)(as.code, rs), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, ds.jsx)("span", {
        className: qs,
        children: Ps(rs, {
          date: Ys
        })
      })
    }
    var sM = qs(753),
      MM = qs(4876),
      qM = qs(1666),
      PM = qs(4068),
      aM = qs(4870);

    function YM(ss) {
      let {
        preview: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), Ps = (0, aM.f)(Ms, "store:retiredRankRefundText");
      return (0, ds.jsx)(ds.Fragment, {
        children: qs("store:retiredRankRefundText", {
          time: Ps,
          amount: Ms.premiumCurrency.toLocaleString()
        })
      })
    }

    function bM(ss, Ms) {
      qM.NotificationProvider.showAlertPopup({
        title: ss,
        textOpts: Ms,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function gM(ss, Ms, qs) {
      const Ps = Ms instanceof sM.b ? Ms.errorMessageForUser : null;
      null === Ps && console.error(`Retired rank refund: ${ss} failed:`, Ms), bM(null !== Ps && void 0 !== Ps ? Ps : qs)
    }

    function vM(ss) {
      let {
        className: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), [as, Ys] = (0, Ps.useState)(!1);
      return (0, ds.jsx)(zs.d, {
        className: Ms,
        loading: as,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Ys(!0), async function() {
            let ss;
            try {
              ss = await (0, MM.j)()
            } catch (Ms) {
              return void gM("loading the preview", Ms, "store:rankCheckFailed")
            }
            if (!0 === await qM.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, ds.jsx)(YM, {
                  preview: ss
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ss = await (0, MM.n)();
              (await xs.userContextManager.getCurrentUserContext()).setRanks(ss.ranks), PM.premiumCurrencyWalletStore.refresh(), bM("store:retiredRankRefunded", {
                title: {
                  amount: ss.premiumCurrency.toLocaleString()
                }
              })
            } catch (Ms) {
              gM("refunding", Ms, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Ys(!1)
          }))
        },
        children: qs("store:retiredRankRefund")
      })
    }
    var FM = qs(4882),
      zM = qs(2461),
      XM = qs(4279),
      dM = qs(2475),
      oM = qs(1191),
      BM = qs(4276);
    const OM = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function JM(ss, Ms) {
      return null !== Ms && void 0 !== Ms ? Ms : XM.m[ss]
    }

    function iM(ss, Ms) {
      let {
        store: qs,
        managementUrl: Ps
      } = ss;
      if (!(0, XM.f)(qs)) return null;
      return {
        store: qs,
        url: qs === Ms || !(0, dM.c)(Ms) ? JM(qs, Ps) : null
      }
    }
    async function DM() {
      try {
        return function(ss) {
          const Ms = new Map;
          for (const {
              store: qs,
              status: Ps,
              autoRenewStatus: as,
              managementUrl: Ys
            }
            of Object.values(ss.subscriptions)) !(0, XM.f)(qs) || (0, XM.j)(Ps) || "willNotRenew" === as || Ms.has(qs) || Ms.set(qs, JM(qs, Ys));
          return Array.from(Ms, (ss => {
            let [Ms, qs] = ss;
            return {
              store: Ms,
              managementUrl: qs
            }
          }))
        }(await (0, oM.l)((0, BM.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ss) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ss), null
      }
    }
    var tM = qs(4273),
      GM = qs(110),
      ZM = qs(2615),
      UM = qs(1991),
      QM = qs(1511),
      WM = qs(4756);

    function EM(ss, Ms, qs) {
      const Ps = us.o[(0, us.j)(us.o, Ms)],
        as = void 0 === Ps ? void 0 : (0, GM.b)(ss.entitlements, Ps.entitlementId);
      return void 0 === as || null === as.expiresAt || (0, XM.c)(as) <= qs ? null : as.willRenew && null === as.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(as.expiresAt, qs)
      } : {
        renews: !1,
        at: (0, XM.c)(as)
      }
    }
    var cM = qs(4735);
    const SM = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function pM() {
      (0, ZM.g)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function HM() {
      try {
        var ss;
        const {
          offering: Ms
        } = await (0, BM.getBillingClient)().getOfferings((0, Vs.o)(us.e.id).placementId);
        return null !== (ss = null === Ms || void 0 === Ms ? void 0 : Ms.packages.find(cM.isPricedPackage)) && void 0 !== ss ? ss : null
      } catch (Ms) {
        return console.warn("Billing: loading the rank plan's price failed:", Ms), null
      }
    }

    function KM(ss) {
      const {
        userContext: Ms
      } = (0, ts.b)(), {
        superRankInfo: qs
      } = Ms, as = (0, zM.usePurchasesAllowed)(), Ys = (0, Ns.Xc)(qs), bs = ss && as && (Ys || Ms.ranksMayChange), [gs, vs] = (0, Ps.useState)(null), [Fs, zs] = (0, Ps.useState)(!1), [Xs, ds] = (0, Ps.useState)(!1), [os, Bs] = (0, Ps.useState)(null);
      (0, Ps.useEffect)((() => {
        if (!bs) return;
        let ss = !1;
        const qs = () => {
          Promise.all([(0, BM.getBillingClient)().getSubscriptions(), HM()]).then((qs => {
            let [Ps, as] = qs;
            ss || (vs({
              for: Ms,
              answer: Ps,
              pkg: as
            }), zs(!1))
          }), (Ms => {
            console.error("Billing: loading the player's subscriptions failed:", Ms), ss || zs(!0)
          }))
        };
        qs();
        const Ps = UM.e.addRefetchListener("billing", qs);
        return () => {
          ss = !0, Ps()
        }
      }), [bs, Ms]);
      const Os = bs && Ys && null !== gs && gs.for === Ms ? function(ss, Ms, qs, Ps) {
        var as;
        const {
          customerInfo: Ys,
          actions: bs
        } = ss, gs = us.o[(0, us.j)(us.o, Ms)], vs = void 0 === gs ? void 0 : (0, GM.b)(Ys.entitlements, gs.entitlementId), Fs = EM(Ys, Ms, Ps);
        if (void 0 === vs || null === Fs) return null;
        const zs = Object.entries(Ys.subscriptions).find((ss => {
          let [, Ms] = ss;
          return Ms.productId === vs.productId && Ms.store === vs.store && !(0, XM.j)(Ms.status)
        }));
        if (void 0 === zs) return null;
        const [Xs, ds] = zs, os = (0, zM.getBillingStore)(), Bs = (null === qs || void 0 === qs ? void 0 : qs.productId) === ds.productId && ds.store === os;
        return {
          key: Xs,
          tierId: Ms,
          info: ds,
          actions: null !== (as = (0, GM.b)(bs, Xs)) && void 0 !== as ? as : SM,
          date: Fs,
          pkg: Bs ? qs : null,
          storePage: iM(ds, os)
        }
      }(gs.answer, qs.tier, gs.pkg, Date.now()) : null;

      function is() {
        return !(0, zM.sessionActsForAccount)(Ms) && (pM(), !0)
      }

      function Ds(ss) {
        ss instanceof tM.c && "loginRequired" === ss.code ? pM() : Bs(function(ss) {
          return ss instanceof tM.c && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof tM.c && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing: a subscription action billing no longer offers:", ss), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ss), "store:subscriptionChangeFailed")
        }(ss))
      }
      return {
        subscription: Os,
        loadFailed: bs && Ys && Fs,
        busy: Xs,
        errorKey: os,
        change: async function(ss, qs) {
          if (null === Os || Xs || is()) return;
          if (void 0 !== qs && !await qs()) return;
          ds(!0), Bs(null);
          const Ps = (0, BM.getBillingClient)();
          try {
            const qs = await ("cancel" === ss ? Ps.cancelSubscription(Os.key) : Ps.resumeSubscription(Os.key));
            vs({
              for: Ms,
              answer: qs,
              pkg: Os.pkg
            }), (0, WM.g)()
          } catch (as) {
            Ds(as)
          } finally {
            ds(!1)
          }
        },
        openManagePage: async function() {
          if (null === Os || Xs || is()) return;
          const ss = window.open("", "_blank");
          ds(!0), Bs(null);
          try {
            const Ms = await (0, BM.getBillingClient)().subscriptionManagementUrl(Os.key, QM.f.get().getCurrentLanguageCode());
            null === ss ? window.open(Ms, "_blank", "noopener") : (ss.opener = null, ss.location.href = Ms)
          } catch (Ms) {
            null === ss || void 0 === ss || ss.close(), Ds(Ms)
          } finally {
            ds(!1)
          }
        }
      }
    }
    var nM = qs(4792);

    function IM(ss, Ms) {
      return new Date(ss).toLocaleDateString(Ms, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function kM(ss) {
      var Ms;
      let {
        showing: qs,
        className: Ps
      } = ss;
      const {
        t: as,
        selectedLanguage: Ys
      } = (0, vs.H)(), {
        subscription: Fs,
        loadFailed: Xs,
        busy: os,
        errorKey: Bs,
        change: Os,
        openManagePage: is
      } = KM(qs);
      if (Xs) return (0, ds.jsx)("div", {
        className: bs()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Ps),
        children: as("store:subscriptionLoadFailed")
      });
      if (null === Fs) return null;
      const {
        date: Ds,
        info: ts,
        actions: Gs,
        pkg: Zs,
        storePage: Us
      } = Fs, Qs = Ds.renews ? "store:renewsOn" : "store:endsOn", Ws = IM(Ds.at, (0, vs.p)(Ys.code, Qs)), Es = as((0, Vs.o)(Fs.tierId).nameKey), cs = null !== ts.billingIssueDetectedAt, Ss = null === Us ? null : as("store:manageInStore", {
        store: OM[Us.store]
      }), ps = null !== (Ms = null === Us || void 0 === Us ? void 0 : Us.url) && void 0 !== Ms ? Ms : null;
      return (0, ds.jsxs)("div", {
        className: bs()("RankSubscriptionManage", Ps),
        children: [(0, ds.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [as(Qs, {
            date: Ws
          }), Ds.renews && null !== Zs && (0, zM.subscriptionsSold)() && (0, ds.jsxs)(ds.Fragment, {
            children: [" \xb7 ", as("store:pricePerMonth", {
              price: (0, nM.f)(Zs)
            })]
          })]
        }), cs && (0, ds.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, ds.jsx)(gs.c, {
            name: "triangle-exclamation"
          }), " ", as("store:paymentFailing", {
            rank: Es
          })]
        }), null !== Ss && null === ps && (0, ds.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Ss
        }), (0, ds.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== ps && (0, ds.jsx)(zs.d, {
            onClick: () => {
              window.open(ps, "_blank", "noopener")
            },
            children: Ss
          }), Gs.manage && (0, ds.jsx)(zs.d, {
            disabled: os,
            onClick: () => {
              is()
            },
            children: as(cs ? "store:updatePayment" : "payments:manageSubscription")
          }), Gs.resume && (0, ds.jsx)(zs.c, {
            loading: os,
            onClick: () => {
              Os("resume")
            },
            children: as("store:resumeSubscription")
          }), Gs.cancel && (0, ds.jsx)(zs.J, {
            loading: os,
            onClick: () => {
              Os("cancel", (() => async function(ss, Ms, qs) {
                const Ps = Date.now() >= ss.info.currentPeriodEnd;
                return !0 === await qM.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Ps ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Ms
                    },
                    subtitle: {
                      rank: Ms,
                      date: qs
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(Fs, Es, IM(ts.currentPeriodEnd, (0, vs.p)(Ys.code, "store:cancelKeepsUntil")))))
            },
            children: as("store:cancelSubscription")
          })]
        }), null !== Bs && (0, ds.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: as(Bs)
        })]
      })
    }
    var xM = qs(3404),
      LM = qs(4075);

    function TM(ss) {
      const {
        t: Ms,
        selectedLanguage: qs
      } = (0, vs.H)(), {
        userContext: as
      } = (0, ts.b)(), {
        superRankInfo: Ys
      } = as, bs = (0, zM.usePurchasesAllowed)(), gs = ss && ((0, Ns.Xc)(Ys) || as.ranksMayChange) && bs, {
        accountId: Fs,
        data: zs
      } = (0, LM.h)(WM.c, gs);
      if ((0, Ps.useEffect)((() => {
          if (gs) return WM.c.watchAccount(), UM.e.addRefetchListener("billing", ((ss, Ms) => {
            "reconnected" === ss ? WM.c.refreshAfterReconnect(Ms) : WM.c.refresh()
          }))
        }), [gs]), !gs || !(0, Ns.Xc)(Ys) || null === zs || Fs !== as.whamm) return null;
      const Xs = EM(zs, Ys.tier, Date.now());
      if (null === Xs) return null;
      const ds = Xs.renews ? "store:renewsOn" : "store:endsOn",
        os = (0, vs.e)(qs.code, ds, Xs.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Bs = (0, zM.getBillingStore)(),
        Os = null !== Bs && (0, XM.f)(Bs) ? function(ss, Ms) {
          const qs = Object.values(ss.subscriptions).find((ss => ss.store === Ms && !(0, XM.j)(ss.status)));
          return void 0 === qs ? null : JM(Ms, qs.managementUrl)
        }(zs, Bs) : null;
      return {
        text: Ms(ds, {
          date: os
        }),
        manageUrl: Os
      }
    }
    var lM = qs(1498),
      AM = qs(36308),
      fM = qs(1814),
      RM = qs(4287),
      yM = qs(3763);

    function CM(ss) {
      let {
        showing: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        data: Ps,
        failed: as
      } = (0, LM.h)(RM.h, Ms);
      return 0 === (null === Ps || void 0 === Ps ? void 0 : Ps.length) || null === Ps && !as ? null : (0, ds.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, ds.jsx)("div", {
          className: "AccountSettingsLabel",
          children: qs("paymentHistory:title")
        }), null === Ps && as && (0, ds.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: qs("paymentHistory:loadFailed")
        }), null !== Ps && (0, ds.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Ps.map((ss => (0, ds.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, ds.jsx)(yM.b, {
              entry: ss
            }), (0, ds.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, ds.jsx)("div", {
                children: (0, yM.g)(qs, ss)
              }), (0, ds.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ss.at).toLocaleDateString(), "number" === typeof ss.orderId && ` \xb7 ${qs("paymentHistory:order",{orderId:ss.orderId})}`]
              })]
            })]
          }, (0, RM.e)(ss))))
        })]
      })
    }
    var eM = qs(11252),
      hM = qs(1504),
      NM = qs(1480),
      uM = qs(1644),
      VM = qs(436),
      wM = qs(3952);
    const rM = {
      appStore: {
        name: OM.appStore,
        ...VM.gc.appStore
      },
      googlePlay: {
        name: OM.googlePlay,
        ...VM.gc.googlePlay
      },
      discord: {
        name: OM.discord,
        ...VM.gc.discord
      }
    };

    function jM(ss) {
      let {
        warning: Ms,
        subscriptions: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return null !== qs && 0 === qs.length ? (0, ds.jsx)(ds.Fragment, {
        children: Ps(Ms)
      }) : (0, ds.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Ps(Ms), null === qs && (0, ds.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Ps("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== qs && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Ps("auth:deleteAccountStoreSubscriptions")
          }), (0, ds.jsx)(wM.b, {
            className: "DeleteAccountSubtitleLinks",
            links: qs.map((ss => {
              let {
                store: Ms,
                managementUrl: qs
              } = ss;
              return {
                ...rM[Ms],
                url: qs
              }
            }))
          })]
        })]
      })
    }

    function mM(ss) {
      let {
        deletion: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, vs.H)(), as = ss => null === ss ? "" : (0, vs.e)(Ps.code, Ms.message, ss, {
        dateStyle: "medium"
      });
      return (0, ds.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [qs(Ms.message, {
          date: as(Ms.erasesAt),
          until: as(Ms.keptUntil),
          reviewDate: as(Ms.reviewAt)
        }), (0, ds.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: qs("auth:accountDeletionFooter")
        })]
      })
    }
    var sq = qs(6048);

    function Mq(ss) {
      let {
        showing: Ms
      } = ss;
      const {
        userContext: qs,
        isUserContextUpdating: as
      } = (0, ts.b)(), {
        t: Ys
      } = (0, vs.H)(), [bs, gs] = (0, Ps.useState)(!1), [Fs, Xs] = (0, Ps.useState)(null), os = (0, Ps.useRef)(Ms);
      (0, Ps.useEffect)((() => (os.current = Ms, () => {
        os.current = !1
      })), [Ms]);
      const Bs = as || bs;
      return (0, ds.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, ds.jsxs)(zs.J, {
          onClick: async function() {
            if (!bs) {
              gs(!0);
              try {
                const ss = await async function() {
                  const [ss, Ms] = await Promise.all([DM(), Pq(qs)]);
                  if (!os.current) return hM.b.ok();
                  const Ps = (0, Rs.e)(qs.getPlayerName(), !Us.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await qM.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Ps
                        }
                      },
                      subtitle: (0, ds.jsx)(jM, {
                        warning: qq(qs.hasLogin(), Ms),
                        subscriptions: ss
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Ms ? Ys("auth:deleteAccountTypedConfirm", {
                        playerName: Ps
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return hM.b.ok();
                  const as = await (0, xs.postJsonWithMetricsCookiesAndJsonResponse)(`${NM.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Hs.d.get("gameState")
                  }, {
                    retries: 3
                  }, qs.getMetricsCookies());
                  if (as.error) return hM.b.error(as.error);
                  const {
                    deletion: bs
                  } = as;
                  await qM.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, ds.jsx)(mM, {
                      deletion: bs
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, ks.isDiscordClient)() && (await uM.m.discordActivity()).exit("User deleted their account");
                  return sq.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, Ls.h)(qs.whamm, {
                    keepStoredGuest: !0
                  }), hM.b.ok()
                }(), Ms = ss.isError() ? ss.asError().message : null;
                Xs(Ms)
              } catch (ss) {
                console.error("Failed to delete account:", ss), Xs(Ys("auth:genericDeleteAccountError"))
              }
              gs(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Bs,
          children: [Bs && (0, ds.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, ds.jsx)(Ss.c, {})
          }), Ys("auth:deleteAccount")]
        }), Fs && (0, ds.jsx)("div", {
          className: "DeleteAccountError",
          children: Fs
        })]
      })
    }

    function qq(ss, Ms) {
      return (0, ks.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ss ? "auth:deleteAccountLossWarning" : Ms ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Pq(ss) {
      try {
        const {
          accountCreatedAt: Ms
        } = await (0, oM.l)(hs.e.getPlayerProfile(ss, {
          lowerCaseName: ss.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Ms && Date.now() - Ms >= 7 * Ns.i
      } catch (Ms) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Ms), !0
      }
    }
    var aq = qs(5432),
      Yq = qs(5449),
      bq = qs(5446);

    function gq(ss) {
      let {
        showing: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        data: Ps,
        failed: as
      } = (0, LM.h)(aq.b, Ms), Ys = null === Ps ? null : (0, aq.f)(Ps);
      return (0, ds.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, ds.jsx)("div", {
          className: "AccountSettingsLabel",
          children: qs("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Ys && !as && (0, ds.jsx)(Ss.c, {}), null === Ys && as && (0, ds.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [qs("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, ds.jsx)(zs.c, {
            className: "SmallTextLight",
            onClick: () => {
              aq.b.refresh()
            },
            children: qs("general:tryAgain")
          })]
        }), 0 === (null === Ys || void 0 === Ys ? void 0 : Ys.length) && (0, ds.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: qs("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Ys && Ys.length > 0 && (0, ds.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Ys.map((ss => {
            let {
              name: Ms,
              exclusion: Ps
            } = ss;
            const as = bq.f[Ps];
            return (0, ds.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, ds.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Ms
              }), (0, ds.jsx)(zs.d, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Yq.h)(as, Ms, {
                    chatMessage: null
                  })
                },
                children: qs(bq.i[as].text)
              })]
            }, Ms)
          }))
        })]
      })
    }
    const vq = (0, Ps.memo)((function(ss) {
      var Ms, qs;
      let {
        showing: as,
        inGame: Ys
      } = ss;
      const {
        t: Fs,
        selectedLanguage: Xs
      } = (0, vs.H)(), {
        hideSocialLocationFrom: os
      } = (0, Hs.p)(["hideSocialLocationFrom"]), Bs = (0, zM.usePurchasesAllowed)(), Os = (0, eM.f)();
      (0, FM.k)();
      const is = (0, Ds.b)(),
        {
          userContext: Gs,
          isUserContextUpdating: Zs
        } = (0, ts.b)(),
        [Qs, Ws] = (0, Ps.useState)(null !== (Ms = Gs.getPlayerName()) && void 0 !== Ms ? Ms : ""),
        [Es, Ks] = (0, Ps.useState)(null),
        ns = (0, Ns.Dc)((0, vs.p)(Xs.code, "general:timeLeft"), Gs.superRankInfo),
        rs = null === (qs = TM(as)) || void 0 === qs ? void 0 : qs.text,
        sM = Date.now(),
        MM = (0, ws.i)(sM),
        qM = (0, Vs.s)(sM),
        PM = (0, ws.h)(sM),
        aM = (0, Vs.o)(MM.id),
        {
          purchasing: YM,
          error: bM,
          purchase: gM
        } = (0, ls.b)(As.b),
        XM = PM && (0, ds.jsxs)(zs.j, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, xM.p)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, ds.jsx)(Vs.i, {}), Fs(aM.giftKey)]
        }),
        dM = (0, Vs.l)(Gs.getPlayerRanks(), sM),
        oM = (0, Vs.q)(Gs.superRankInfo, sM),
        BM = MM.id !== us.p.id || (0, Ns.Xc)(Gs.superRankInfo),
        OM = BM && !dM && (0, Ns.Xc)(Gs.superRankInfo) ? Gs.superRankInfo : null,
        JM = ns ? Fs("general:timeLeft", {
          time: ns
        }) : !(BM && Bs) && rs,
        [iM, DM] = (0, Ps.useState)(!1),
        [tM, GM] = (0, Ps.useState)(!1),
        ZM = (0, Ps.useRef)(null),
        UM = (0, Ps.useRef)(null);
      (0, Is.e)(UM, Ys);
      const QM = (0, Ps.useRef)(null),
        WM = (0, Cs.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        EM = Gs !== xs.NULL_USER_CONTEXT && !Gs.isLoggedIn(),
        cM = EM && 0 !== (null === WM || void 0 === WM ? void 0 : WM.length),
        SM = EM && !Gs.hasLogin(),
        [pM, HM] = (0, Ps.useState)([]),
        [KM, nM] = (0, Ps.useState)(!1),
        IM = Gs.playerHasRank("youtuber"),
        LM = (0, Ps.useCallback)((() => hs.e.getPlayerProfile(Gs, {
          lowerCaseName: Gs.getPlayerName().toLowerCase()
        }).then((ss => {
          HM(ss.socialLinks)
        })).catch((ss => {
          console.error("Failed to refresh social links", ss)
        }))), [Gs]);

      function RM(ss) {
        ss !== Qs && ((0, Rs.p)(ss) ? (ss = (0, Rs.q)(ss), Ks(Fs("homePage:nameCharacters"))) : Ks(null), ZM.current && (ZM.current.value = ss), Ws(ss))
      }
      return (0, Ps.useEffect)((() => (!0 === as ? (clearInterval(QM.current), QM.current = setInterval(is, 1e3)) : clearInterval(QM.current), () => {
        clearInterval(QM.current)
      })), [as, is]), (0, Ps.useEffect)((() => {
        var ss;
        Ws(null !== (ss = Gs.getPlayerName()) && void 0 !== ss ? ss : "")
      }), [Gs]), (0, Ps.useEffect)((() => {
        if (!as || !IM || Zs) return;
        let ss = !1;
        return nM(!0), HM([]), hs.e.getPlayerProfile(Gs, {
          lowerCaseName: Gs.getPlayerName().toLowerCase()
        }).then((Ms => {
          ss || HM(Ms.socialLinks)
        })).catch((ss => {
          console.error("Failed to load social links", ss)
        })).finally((() => {
          ss || nM(!1)
        })), () => {
          ss = !0
        }
      }), [as, IM, Zs, Gs]), (0, ds.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Ys && (0, ds.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: Fs("settingsMenu:accountSettingsInGameWarning")
        }), (0, ds.jsxs)("div", {
          ref: UM,
          className: bs()("AccountSettingsLockable", {
            AccountSettingsLocked: Ys
          }),
          "data-pad-ignore": Ys || void 0,
          children: [(0, ds.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, ds.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [Fs("homePage:discordNamePopupTitle"), (0, ds.jsxs)(fs.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, ys.i)({
                  name: Gs.getPlayerName()
                }),
                onClick: () => {
                  Hs.d.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, ds.jsx)(gs.c, {
                  name: "arrow-up-right-from-square"
                }), " ", Fs("profileCard:viewProfile")]
              })]
            }), (0, ds.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, ds.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [Us.featureFlags.canChangeName && (0, ds.jsx)(cs.e, {
                  className: "EnterName",
                  placeholderText: Fs("homePage:enterName"),
                  maxLength: Rs.i,
                  defaultValue: Qs,
                  onValueChange: ss => {
                    RM(ss)
                  },
                  forcedText: iM || !Us.featureFlags.canChangeName ? Qs : null,
                  blurOnEnter: !0,
                  domRef: ZM
                }), (0, ds.jsx)(zs.c, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    RM((0, Rs.g)())
                  },
                  children: (0, ds.jsx)(gs.c, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !Us.featureFlags.canChangeName && (0, ds.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Rs.e)(Qs, !Us.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, ds.jsx)(zs.c, {
                className: "ChooseNameButton",
                disabled: iM || Qs === Gs.getPlayerName(),
                onClick: () => {
                  Qs.length < Rs.l ? Ks(Fs("homePage:changeNameMinLengthError", {
                    length: Rs.l
                  })) : Qs.length > Rs.i ? Ks(Fs("homePage:changeNameMaxLengthError", {
                    length: Rs.i
                  })) : (DM(!0), Ks(null), (0, Ts.i)(Gs, Qs).then((ss => {
                    DM(!1), "taken" === ss.outcome ? Ks(Fs("homePage:nameTaken")) : "refused" === ss.outcome ? Ks(ss.message) : "failed" === ss.outcome && Ks(Fs((0, Ts.f)(ss.failure)))
                  })))
                },
                children: Fs("general:choose")
              })]
            }), Es && (0, ds.jsx)("div", {
              className: "ChooseAccNameError",
              children: Es
            })]
          }), (0, ds.jsx)(ps.b, {
            label: (() => {
              if ((0, lM.k)(os)) {
                const ss = (0, vs.p)(Xs.code, "general:timeLeft"),
                  Ms = (0, Ns.jb)(ss, Date.now(), os + lM.j);
                return `${Fs("settingsMenu:hideSocialLocation")} (${Fs("general:timeLeft",{time:Ms})})`
              }
              return Fs("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ss = !(0, lM.k)(os);
              (0, fM.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ss ? "on" : "off"
              }), GM(!0), hs.e.setHideSocialLocation(Gs, ss).then((() => {
                Hs.d.set({
                  hideSocialLocationFrom: ss ? Date.now() : null
                })
              })).finally((() => {
                GM(!1)
              }))
            },
            checked: (0, lM.k)(os),
            disabled: tM
          }), IM && (0, ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, ds.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Fs("settingsMenu:socialLinks")
            }), KM && (0, ds.jsx)(Ss.c, {}), !KM && (0, ds.jsx)(AM.b, {
              socialLinks: pM,
              editable: !0,
              userContext: Gs,
              onLinksUpdated: LM
            })]
          }), (0, ds.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ds.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Fs(cM ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, ds.jsx)(es.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), Us.featureFlags.useLogin && (null !== Gs.loggedInInfo || Gs.isLoggedIn()) && (0, ds.jsxs)(ds.Fragment, {
              children: [(0, ds.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, ds.jsxs)(zs.J, {
                onClick: () => {
                  (0, Ls.h)(Gs.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: Gs.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, ds.jsx)(gs.c, {
                  name: "right-from-bracket"
                }), Fs("auth:signOut")]
              })]
            })]
          }), null !== OM && (0, ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ds.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, ds.jsx)(Vs.f, {
                tierId: OM.tier
              })
            }), (0, ds.jsx)(kM, {
              showing: as
            })]
          }), !dM && Bs && (0, ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ds.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, ds.jsx)(Vs.f, {
                tierId: MM.id
              })
            }), null !== oM && (0, ds.jsx)(ms, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: oM
            }), (0, ds.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, ds.jsxs)(zs.j, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, xM.p)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, ds.jsx)(Vs.i, {}), Fs(null !== oM ? "store:upgradeToHyperRank" : aM.getKey)]
              }), null !== oM && (0, ds.jsx)(vM, {
                className: "AccountSettingsSuperRankProlong"
              }), XM]
            }), (0, ds.jsx)(eM.c, {
              ...Os
            })]
          }), dM && (0, ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, ds.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, ds.jsx)(Vs.f, {
                tierId: MM.id
              }), JM && (0, ds.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", JM, ")"]
              })]
            }), BM && (0, ds.jsx)(kM, {
              showing: as
            }), Bs && PM && (0, ds.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Ns.Xc)(Gs.superRankInfo) && (0, ds.jsxs)(zs.j, {
                className: "AccountSettingsSuperRankProlong",
                loading: YM,
                onClick: () => {
                  gM(qM.id, "accountSettings")
                },
                children: [(0, ds.jsx)(Vs.i, {}), Fs("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: qM.product.days,
                  price: qM.price
                })]
              }), XM]
            }), bM && (0, ds.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: Fs(bM)
            }), (0, ds.jsx)(eM.c, {
              ...Os
            })]
          }), (0, ds.jsx)(CM, {
            showing: as
          }), Us.featureFlags.useSocialFeatures && (0, ds.jsx)(gq, {
            showing: as
          }), (0, ds.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, ds.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, ds.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Fs(Fq(SM, cM))
              }), (0, ks.isDiscordClient)() && (0, ds.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Fs("auth:discordActivityKickWarning")
              }), (0, ds.jsx)(Mq, {
                showing: as
              })]
            }), (0, ds.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: Fs(SM ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function Fq(ss, Ms) {
      return ss ? Ms ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var zq = qs(36313),
      Xq = qs(4947),
      dq = qs(1770),
      oq = qs(2431),
      Bq = qs(10850),
      Oq = qs(36317);

    function Jq() {
      const {
        t: ss
      } = (0, vs.H)();
      return (0, oq.h)("localPlayerAlive") ? (0, ds.jsx)(Bq.c, {
        icon: "camera-alt",
        title: ss("screenshotMode:title"),
        sub: ss("screenshotMode:entrySub"),
        onClick: Oq.e
      }) : null
    }
    var iq = qs(36331);
    const Dq = (0, Ps.memo)((function(ss) {
        let {
          inGame: Ms
        } = ss;
        const {
          t: qs,
          selectedLanguage: Ps
        } = (0, vs.H)(), {
          clientEscMenuOptions: as,
          showDebugOverlay: Ys,
          isTouchScreen: bs
        } = (0, Hs.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), gs = (0, Gs.i)("hideCoordinates");
        let Fs = "settingsMenu:showCoordinates",
          zs = "settingsMenu:showChunkCoordinates";

        function Xs(ss) {
          const Ms = new Intl.DisplayNames([ss], {
            type: "language"
          }).of(ss);
          return Ms.charAt(0).toUpperCase() + Ms.slice(1)
        }
        return gs && (Fs = "settingsMenu:showCoordinatesHidden", zs = "settingsMenu:showChunkCoordinatesHidden"), (0, ds.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Ms && Us.featureFlags.canUseInviteLinks && (0, ds.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ds.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: qs("settingsMenu:inviteLink")
            }), (0, ds.jsx)(zq.h, {})]
          }), (0, ds.jsxs)("div", {
            className: "SettingBox",
            children: [(0, ds.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: qs("settingsMenu:language")
            }), (0, ds.jsx)(Xq.d, {
              options: Object.entries(vs.k).map((ss => {
                let [Ms, qs] = ss;
                return {
                  label: (0, ds.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, ds.jsx)("img", {
                      src: qs.flagImg,
                      alt: "flag"
                    }), (0, ds.jsxs)("span", {
                      children: [Xs(Ms), " ", (0, ds.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Ms, ")"]
                      })]
                    })]
                  }),
                  value: Ms
                }
              })),
              value: Ps.code,
              onChange: ss => {
                QM.f.get().setCurrentLanguage(ss.value)
              }
            })]
          }), Ms && bs && (0, iq.d)() && (0, ds.jsx)(Jq, {}), !(0, Us.isMobileApp)() && (0, dq.j)() && Us.featureFlags.useForceRotateForceFullscreenOverlay && (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:disableFullscreenMode"),
            checked: as.disableFullscreen,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                disableFullscreen: ss
              })
            }
          }), (0, ds.jsx)(ps.b, {
            label: qs(Fs),
            checked: as.showCoordinates,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showCoordinates: ss
              })
            },
            disabled: gs
          }), (0, ds.jsx)(ps.b, {
            label: qs(zs),
            checked: as.showChunkCoordinates,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showChunkCoordinates: ss
              })
            },
            disabled: gs
          }), (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:showFps"),
            checked: as.showFPS,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showFPS: ss
              })
            }
          }), (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:disableBunnyHopping"),
            checked: as.disableBunnyHopping,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                disableBunnyHopping: ss
              })
            }
          }), (0, uM.y)() && (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:showChat"),
            checked: as.showChat,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showChat: ss
              })
            }
          }), (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:showDebugOverlay"),
            checked: Ys,
            onClick: ss => {
              Hs.d.set({
                showDebugOverlay: ss
              })
            }
          }), Us.featureFlags.useSocialFeatures && (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:showFriendOnlineToasts"),
            checked: as.showFriendOnlineToasts,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showFriendOnlineToasts: ss
              })
            }
          }), (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:showNewItemIndicator"),
            checked: as.showNewItemIndicator,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showNewItemIndicator: ss
              })
            }
          }), (0, ds.jsx)(ps.b, {
            label: qs("settingsMenu:showTeamSymbols"),
            checked: as.showTeamSymbols,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showTeamSymbols: ss
              })
            },
            circleInfoText: qs("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      tq = (0, Ps.memo)((function() {
        const {
          t: ss
        } = (0, vs.H)(), {
          soundVolume: Ms,
          musicVolume: qs,
          clientEscMenuOptions: Ps
        } = (0, Hs.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, ds.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, ds.jsx)(ps.e, {
            name: ss("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: qs,
            onChange: ss => {
              Hs.d.set({
                musicVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, ds.jsx)(ps.e, {
            name: ss("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Ms,
            onChange: ss => {
              Hs.d.set({
                soundVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, ds.jsx)(ps.b, {
            label: ss("settingsMenu:showSoundDirections"),
            checked: Ps.showSoundDirections,
            onClick: ss => {
              Hs.d.setClientEscMenuOptions({
                showSoundDirections: ss
              })
            },
            circleInfoText: ss("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var Gq = qs(1168),
      Zq = qs(1777),
      Uq = qs(3755),
      Qq = qs(3750),
      Wq = qs(2673);
    const Eq = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function cq() {
      const {
        t: ss
      } = (0, vs.H)(), Ms = (0, Wq.c)(), {
        mobilePushNotificationsCanAsk: qs
      } = (0, Hs.p)(["mobilePushNotificationsCanAsk"]), [as, Ys] = (0, Ps.useState)(null), [bs, gs] = (0, Ps.useState)(!1), [Fs, Xs] = (0, Ps.useState)(null), [os, Bs] = (0, Ps.useState)(!1), Os = (0, Ps.useCallback)((() => {
        (0, Uq.e)().then((ss => {
          Ms.current && (Ys(ss), gs(!1))
        })).catch((ss => {
          console.error("Failed to load push notification targets:", ss), Ms.current && gs(!0)
        }))
      }), [Ms]), is = (0, Ps.useCallback)((() => {
        (0, Qq.e)().then((ss => {
          Ms.current && Xs((() => ss))
        }))
      }), [Ms]);
      (0, Ps.useEffect)((() => {
        Os()
      }), [Os]), (0, Ps.useEffect)((() => {
        is()
      }), [is, qs]), (0, Zq.f)(Uq.j, Os);
      const Ds = null === as ? [] : Object.keys(Eq).filter((ss => as[ss] > 0));
      return (0, ds.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, ds.jsx)("div", {
          className: "SliderText",
          children: ss("notificationSettings:pushNotifications")
        }), null === as && bs && (0, ds.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsLoadFailed")
        }), null !== as && 0 === Ds.length && (0, ds.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsNone")
        }), Ds.length > 0 && (0, ds.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Ds.map((Ms => {
            var qs;
            return (0, ds.jsx)("li", {
              children: ss(Eq[Ms], {
                count: null !== (qs = null === as || void 0 === as ? void 0 : as[Ms]) && void 0 !== qs ? qs : 0
              })
            }, Ms)
          }))
        }), null !== Fs && (0, ds.jsx)(zs.c, {
          className: "PushNotificationSettingsButton",
          loading: os,
          onClick: () => {
            Bs(!0), Fs().catch((ss => {
              console.error("Failed to turn on push notifications:", ss)
            })).finally((() => {
              Ms.current && (Bs(!1), is())
            }))
          },
          children: ss("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Sq = qs(4003),
      pq = qs(3745),
      Hq = qs(2297),
      Kq = qs(36);
    async function nq() {
      return "dailyDropReminderAsked_" + (await xs.userContextManager.getCurrentUserContext()).whamm
    }

    function Iq(ss) {
      return async function(ss) {
        if (ss.remindersOn || (0, Hs.g)(Hs.d.get("gameState"))) return null;
        const Ms = await nq();
        if (null !== Kq.h.getItem(Ms)) return null;
        const [qs, Ps] = await Promise.all([(0, Qq.e)().catch((ss => (console.error("Couldn't tell whether this device can take push notifications:", ss), null))), kq()]);
        if (null === qs && !Ps) return null;
        if (null !== qs && ((0, pq.b)() || (0, Qq.f)())) return null;
        return {
          askedKey: Ms,
          requester: qs
        }
      }(ss).catch((ss => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ss), null)))
    }

    function kq() {
      return (0, Uq.e)().then((ss => ss.app + ss.browser + ss.msnPlay > 0), (ss => (console.error("Couldn't tell where push notifications reach this account:", ss), !0)))
    }
    async function xq(ss) {
      const Ms = (0, Sq.t)({
          remindersOn: !0
        }),
        qs = null === ss ? Promise.resolve() : ss(),
        [Ps, as] = await Promise.allSettled([Ms, qs]);
      "rejected" === Ps.status && console.error("Failed to turn on Lucky Skin Block reminders:", Ps.reason), "rejected" === as.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", as.reason), "rejected" !== Ps.status && "rejected" !== as.status || Hq.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Lq = {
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
      Tq = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function lq(ss) {
      let {
        setting: Ms,
        value: qs
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), Ys = (0, Wq.c)(), [gs, Fs] = (0, Ps.useState)(null), [zs, Xs] = (0, Ps.useState)(!1), [os, Bs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        "remindersOn" === Ms && (0, Qq.e)().then((ss => {
          Ys.current && Bs((() => ss))
        }), (ss => {
          console.error("Couldn't tell whether this device can take push notifications:", ss)
        }))
      }), [Ms, Ys]), (0, ds.jsx)(ps.b, {
        className: bs()({
          DailyDropSettingFailed: zs
        }),
        label: as(Tq[Ms].label),
        checked: null !== gs && void 0 !== gs ? gs : qs,
        note: zs ? as("dailyDrop:settingFailed") : void 0,
        onClick: ss => {
          null === gs && (Fs(ss), Xs(!1), ss && null !== os && os().catch((ss => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ss)
          })), (0, Sq.p)("daily_drop.setting", `${Tq[Ms].reportAs}_${ss?"on":"off"}`), "remindersOn" === Ms && nq().then((ss => {
            Kq.h.setItem(ss, !0)
          }), (ss => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ss)
          })), (0, Sq.t)("hidden" === Ms ? {
            hidden: ss
          } : {
            remindersOn: ss
          }).catch((ss => {
            console.error(`Failed to save the Lucky Skin Block's ${Ms} setting:`, ss), Ys.current && Xs(!0)
          })).finally((() => {
            Ys.current && Fs(null)
          })))
        }
      })
    }
    const Aq = (0, Ps.memo)((function() {
      const {
        t: ss
      } = (0, vs.H)(), {
        clientEscMenuOptions: Ms
      } = (0, Hs.p)(["clientEscMenuOptions"]), {
        userContext: qs
      } = (0, ts.b)(), Ps = qs.dailyDrop;
      return (0, ds.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Us.featureFlags.useSocialFeatures && (0, ds.jsx)(ps.c, {
          label: ss("notificationSettings:friendRequests"),
          options: Gq.d.map((Ms => ({
            value: Ms,
            label: ss(Lq[Ms].label)
          }))),
          value: Ms.friendRequestNotifications,
          onChange: ss => {
            Hs.d.setClientEscMenuOptions({
              friendRequestNotifications: ss
            })
          },
          circleInfoText: (0, ds.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Gq.d.map((Ms => (0, ds.jsxs)("div", {
              children: [(0, ds.jsx)("b", {
                children: ss(Lq[Ms].label)
              }), ": ", ss(Lq[Ms].info)]
            }, Ms)))
          })
        }), null !== Ps && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(lq, {
            setting: "remindersOn",
            value: Ps.remindersOn
          }), (0, ds.jsx)(lq, {
            setting: "hidden",
            value: Ps.hidden
          })]
        }), (0, ds.jsx)(cq, {})]
      })
    }));
    var fq = qs(5854),
      Rq = qs(902),
      yq = qs(1011),
      Cq = qs(1133),
      eq = qs(4481),
      hq = qs(4478),
      Nq = qs(36335),
      uq = qs(766),
      Vq = qs(28),
      wq = qs(1200),
      rq = qs(1222),
      jq = qs(1208);

    function mq() {
      const {
        t: ss
      } = (0, vs.H)(), {
        clientEscMenuOptions: Ms
      } = (0, Hs.p)(["clientEscMenuOptions"]), qs = (0, jq.p)(wq.w), as = (0, Ps.useRef)({
        landscape: !1,
        portrait: !1
      });
      as.current.landscape ||= (0, rq.e)(), as.current.portrait ||= (0, rq.h)();
      const Ys = function(ss, Ms, qs) {
        return ss ? Ms ? ["portrait", "landscape"] : ["portrait"] : qs ? ["landscape", "portrait"] : ["landscape"]
      }(qs, as.current.landscape, as.current.portrait);
      return (0, ds.jsx)(ds.Fragment, {
        children: Ys.map((qs => {
          const Ps = function(ss) {
              return "portrait" === ss ? "cameraFOVPortrait" : "cameraFOV"
            }(qs),
            as = "portrait" === qs || Ys.length > 1,
            bs = ss("portrait" === qs ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, ds.jsx)(ps.e, {
            name: as ? `${ss("settingsMenu:fieldOfView")} (${bs})` : ss("settingsMenu:fieldOfView"),
            min: wq.i,
            max: wq.f,
            step: 1,
            initValue: Ms[Ps],
            onChange: ss => {
              Hs.d.setClientEscMenuOptions("cameraFOVPortrait" === Ps ? {
                cameraFOVPortrait: ss
              } : {
                cameraFOV: ss
              })
            }
          }, qs)
        }))
      })
    }
    var sP = qs(1048),
      MP = qs(2326),
      qP = qs(5764),
      PP = qs(5660);
    const aP = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function YP(ss) {
      return aP.has(ss) ? Qs.gameBridge.lookup("bZ", null) : null
    }

    function bP(ss) {
      if (!(0, uq.F)(Hs.d.get("clientEscMenuOptions")[ss])) return Hs.d.get("clientEscMenuOptions")[ss];
      const Ms = YP(ss);
      return null !== Ms ? Ms[aP.get(ss)] : Kq.h.getItem(ss)
    }

    function gP(ss) {
      let Ms, qs = null;
      const Ps = {
        own(Ps) {
          const as = function(ss, Ms) {
            if ((0, uq.F)(Kq.h.getItem(ss))) return null;
            const qs = "vertical" === aP.get(ss) ? 1 : 0;
            return (0, MP.e)((0, qP.d)()[qs], Ms[qs], (0, fq.e)(Ms)[qs])
          }(ss, Ps);
          return void 0 !== Ms && as === Ms || (qs = as), qs
        },
        toSave(ss, qs, as) {
          const Ys = Ps.own(as);
          return Ms = function(ss, Ms, qs) {
            return null !== qs && ss >= Ms && qs > ss
          }(ss, qs, Ys) ? Ys : ss, Ms
        }
      };
      return Ps
    }

    function vP(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms;
      if ("useTouchControls" === ss) return void(0, PP.e)(Ms);
      ss in Hs.d.get("clientEscMenuOptions") && Hs.d.setClientEscMenuOptions({
        [ss]: Ms
      });
      const Ps = YP(ss);
      null !== Ps && Qs.gameBridge.send("setChunkAddDistance", {
        ...Ps,
        [aP.get(ss)]: Ms
      }), Kq.h.setItem(ss, qs)
    }
    var FP = qs(5768),
      zP = qs(36339);

    function XP() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), {
        clientEscMenuOptions: qs
      } = (0, Hs.p)(["clientEscMenuOptions"]), [as, Ys] = (0, Ps.useState)(!1), [bs, gs] = (0, Ps.useState)(!1), Fs = () => {
        Ys((0, zP.l)()), gs((0, FP.i)("pixelScale"))
      };
      let zs;
      if ((0, Ps.useEffect)((() => (Fs(), (0, zP.s)(Fs))), []), (0, Zq.f)("appManagerUpdated|clientEscMenuOptions", Fs), sP.J) {
        zs = qs.pixelSmoothing && (bs || as) ? (0, ds.jsx)(dP, {
          on: !bs
        }) : null
      }
      return (0, ds.jsx)(ps.e, {
        name: Ms("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ss = qs.pixelScale) && void 0 !== ss ? ss : 1,
        onChange: ss => {
          const Ms = ss !== Hs.d.get("clientEscMenuOptions").pixelScale || (0, zP.j)();
          Ms && (0, FP.m)("pixelScale"), Hs.d.setClientEscMenuOptions({
            pixelScale: ss
          }), Ms && (0, zP.c)()
        },
        circleInfoText: Ms("settingsMenu:pixelScaleInfo"),
        note: as ? Ms("settingsMenu:pixelScaleLowered") : void 0,
        format: ss => `${ss}x`,
        labelAction: zs
      })
    }

    function dP(ss) {
      let {
        on: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)();
      return (0, ds.jsx)(zs.P, {
        ariaLabel: qs("settingsMenu:pixelScaleAutoLabel"),
        active: Ms,
        pressed: Ms,
        onClick: () => {
          Ms ? (0, FP.m)("pixelScale") : ((0, FP.e)("pixelScale"), Hs.d.setClientEscMenuOptions({
            pixelScale: (0, Us.getDeviceDefaultPixelScale)()
          })), (0, zP.c)()
        },
        children: qs("settingsMenu:pixelScaleAuto")
      })
    }
    var oP = qs(36355),
      BP = qs(5849),
      OP = qs(36361);

    function JP(ss) {
      let {
        hitFreeze: Ms,
        hitFreezeFull: qs
      } = ss;
      return Ms ? qs ? "full" : "light" : "off"
    }

    function iP(ss) {
      var Ms, as, Ys;
      let {
        minChunkAddDist: gs,
        getValue: Fs,
        onChange: zs,
        setApplySettingsCallback: Xs
      } = ss;
      const {
        t: os
      } = (0, vs.H)(), {
        clientEscMenuOptions: Bs
      } = (0, Hs.p)(["clientEscMenuOptions", "showDistantNametags"]), Os = (0, Ps.useRef)(Fs("showFog")), is = (0, Ps.useRef)(Bs.antiAliasing), Ds = (0, Ps.useRef)(Bs.useWebGpu), [ts, Zs] = (0, Ps.useState)(null), [Qs, Ws] = (0, Ps.useState)(!1), [Es, cs] = (0, Ps.useState)((() => (0, hq.f)(Us.featureFlags.settings.canUseShaderPacks))), [Ss] = (0, Ps.useState)((() => Hs.d.isWebGpuDefaultOff())), [ns] = (0, Ps.useState)(yq.h), [Is] = (0, Ps.useState)(Cq.d), [ks] = (0, Ps.useState)((() => !0 === Kq.h.getItem(VM.uc))), [xs] = (0, Ps.useState)((() => Hs.d.isWebGpuOnStored()));
      (0, Ps.useEffect)((() => {
        let ss = !1;
        return (0, Us.hasUsableWebGpuAdapter)().then((async Ms => {
          const qs = ks || xs,
            Ps = !Ms && sP.J && await (0, OP.f)(qs);
          ss || (Zs(Ms || Ps), Ws(Ps))
        })), (0, hq.l)(Us.featureFlags.settings.canUseShaderPacks) && (0, eq.c)().then((async Ms => {
          const Ps = null !== Ms && await async function(ss) {
            const [{
              isShaderPackActive: Ms
            }, {
              loadPageShaderPackCompiler: Ps
            }] = await Promise.all([qs.e(162).then((() => qs(8366))), Promise.all([qs.e(99), qs.e(158)]).then((() => qs(8328)))]);
            return Ms(ss, await Ps())
          }(Ms);
          ss || cs(Ps)
        })), () => {
          ss = !0
        }
      }), [ks, xs]);
      const Ls = (!(Es && !ks) || !Qs) && ts,
        Ts = function(ss, Ms, qs, Ps, as, Ys) {
          return Ys ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, Nq.c)(qs, Ps) && !0 === Ms ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Ms ? "settingsMenu:newWebGpu" : as ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ss && !1 !== Ms,
            disabled: !0 !== Ms
          }
        }(Bs.useWebGpu, Ls, Es, Ss, ns, Is),
        ls = (Bs.useWebGpu || (0, Nq.c)(Es, Ss)) && Es && !0 === Ls,
        As = (0, Gs.i)("lightingOverride"),
        fs = !(0, uq.F)(As);
      let Rs = "settingsMenu:enableLighting";
      fs && (Rs = As ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const ys = ss => {
          var Ms, qs, Ps;
          const as = null !== (Ms = ss.showFog) && void 0 !== Ms ? Ms : Fs("showFog"),
            Ys = null !== (qs = ss.antiAliasing) && void 0 !== qs ? qs : Bs.antiAliasing,
            bs = null !== (Ps = ss.useWebGpu) && void 0 !== Ps ? Ps : Bs.useWebGpu,
            gs = !sP.J && as !== Os.current || Ys !== is.current || bs !== Ds.current;
          Xs(gs ? () => ps.h : null)
        },
        Cs = (0, Gs.i)("fogChunkDistanceOverride"),
        es = (0, Gs.i)("fogBlockDistanceOverride"),
        hs = !(0, uq.F)(Cs) || !(0, uq.F)(es),
        Ns = hs ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [us, Vs] = (0, fq.e)(gs),
        [ws, rs] = (0, BP.j)(gs),
        ms = os("settingsMenu:chunkLoadDistanceDeviceLimit"),
        sM = ws < us,
        MM = Math.min(null !== (Ms = Fs("chunkHorizAddDist")) && void 0 !== Ms ? Ms : gs[0], ws),
        [qM] = (0, Ps.useState)((() => gP("chunkHorizAddDist"))),
        [PM] = (0, Ps.useState)((() => gP("chunkVertAddDist"))),
        aM = !hs && function(ss, Ms) {
          return !0 === ss.showFog && ss.fogChunkDistance > Ms
        }(Bs, MM);
      return (0, ds.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, ds.jsx)(ps.e, {
          name: os("settingsMenu:horizontalChunkLoadDistance"),
          min: gs[0],
          max: us,
          selectableMax: ws,
          cappedNote: ms,
          step: 1,
          initValue: MM,
          onChange: ss => {
            !0 === Fs("showFog") && ss < Fs("fogChunkDistance") && zs("fogChunkDistance", ss), zs("chunkHorizAddDist", ss, qM.toSave(ss, ws, gs)), Vq.l.ez("updatedChunkLoadDist")
          },
          circleInfoText: os("settingsMenu:chunkLoadDistanceInfo")
        }), (0, ds.jsx)(ps.e, {
          name: os("settingsMenu:verticalChunkLoadDistance"),
          min: gs[1],
          max: Vs,
          selectableMax: rs,
          cappedNote: sM ? void 0 : ms,
          step: 1,
          initValue: Math.min(null !== (as = Fs("chunkVertAddDist")) && void 0 !== as ? as : gs[1], rs),
          onChange: ss => {
            zs("chunkVertAddDist", ss, PM.toSave(ss, rs, gs)), Vq.l.ez("updatedChunkLoadDist")
          },
          circleInfoText: os("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, ds.jsx)(ps.b, {
          label: os("settingsMenu:chunkFadeIn"),
          checked: Bs.chunkFadeIn,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              chunkFadeIn: ss
            })
          },
          circleInfoText: os("settingsMenu:chunkFadeInInfo")
        }), Ks.devTools.supports("chunkBorders") && (0, ds.jsx)(ps.b, {
          label: os("settingsMenu:showChunkBorders"),
          checked: Bs.showChunkBorders,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              showChunkBorders: ss
            })
          },
          circleInfoText: os("settingsMenu:showChunkBordersInfo")
        }), (0, ds.jsx)(ps.b, {
          label: os(Rs),
          checked: Bs.enableLighting,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              enableLighting: ss
            })
          },
          disabled: fs
        }), (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ds.jsx)(ps.b, {
            label: os(Ns),
            checked: Bs.showFog,
            onClick: ss => {
              ys({
                showFog: ss
              }), Hs.d.setClientEscMenuOptions({
                showFog: ss
              })
            },
            disabled: hs,
            className: bs()({
              SettingBoxWarning: aM
            })
          }), (0, ds.jsx)(ps.e, {
            name: os("settingsMenu:fogChunkDistance"),
            min: gs[0],
            max: Rq.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Ys = Bs.fogChunkDistance) && void 0 !== Ys ? Ys : gs[0],
            onChange: ss => {
              Hs.d.setClientEscMenuOptions({
                fogChunkDistance: ss
              }), Vq.l.ez("fogChunkDistanceChanged", ss)
            },
            circleInfoText: os("settingsMenu:fogChunkDistanceInfo"),
            disabled: hs || !1 === Fs("showFog"),
            className: bs()({
              SettingBoxWarning: aM
            })
          }), aM && (0, ds.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: os("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !sP.J && (0, ds.jsx)(ps.b, {
          label: os(ls ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !ls && Bs.disableTexAtlas,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              disableTexAtlas: ss
            })
          },
          circleInfoText: os("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: ls
        }), (0, ds.jsx)(mq, {}), (0, ds.jsx)(ps.b, {
          label: os("settingsMenu:disableViewBobbing"),
          checked: Bs.disableBobbing,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              disableBobbing: ss
            })
          },
          circleInfoText: os("settingsMenu:disableViewBobbingInfo")
        }), sP.J && (0, ds.jsx)(ps.c, {
          label: os("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: os("general:off")
          }, {
            value: "light",
            label: os("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: os("settingsMenu:hitFreezeFull")
          }],
          value: JP(Bs),
          onChange: ss => {
            Hs.d.setClientEscMenuOptions({
              hitFreeze: "off" !== ss,
              hitFreezeFull: "full" === ss
            })
          },
          circleInfoText: os("settingsMenu:hitFreezeInfo")
        }), (0, ds.jsx)(ps.b, {
          label: os("settingsMenu:antiAliasing"),
          checked: Bs.antiAliasing,
          onClick: ss => {
            ys({
              antiAliasing: ss
            }), (0, FP.m)("antiAliasing"), Hs.d.setClientEscMenuOptions({
              antiAliasing: ss
            })
          },
          circleInfoText: os("settingsMenu:antiAliasingInfo")
        }), (0, ds.jsx)(XP, {}), (0, ds.jsx)(ps.b, {
          label: os("settingsMenu:pixelSmoothing"),
          checked: Bs.pixelSmoothing,
          onClick: ss => {
            Hs.d.setClientEscMenuOptions({
              pixelSmoothing: ss
            })
          },
          circleInfoText: os("settingsMenu:pixelSmoothingInfo")
        }), sP.J && (0, ds.jsx)(ps.b, {
          label: os("settingsMenu:distantNametags"),
          checked: (0, oP.c)(),
          onClick: ss => {
            Hs.d.set({
              showDistantNametags: ss
            })
          },
          circleInfoText: os("settingsMenu:distantNametagsInfo")
        }), (0, ds.jsx)(ps.b, {
          label: os(Ts.translationKey),
          checked: Ts.checked,
          onClick: ss => {
            ys({
              useWebGpu: ss
            }), Hs.d.setClientEscMenuOptions({
              useWebGpu: ss
            })
          },
          circleInfoText: os("settingsMenu:newWebGpuInfo"),
          disabled: Ts.disabled
        })]
      })
    }
    var DP = qs(10814),
      tP = qs(36368),
      GP = qs(10825),
      ZP = qs(10894),
      UP = qs(36377);
    const QP = {
        color: 16777215,
        name: "white"
      },
      WP = {
        color: 0,
        name: "black"
      },
      EP = [QP, {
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
      }, WP],
      cP = [WP, QP];

    function SP(ss) {
      return `${ss} px`
    }

    function pP(ss) {
      return `${ss}%`
    }

    function HP(ss) {
      let {
        settings: Ms,
        onChange: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)(), as = (ss, Ps) => {
        qs((0, UP.u)(Ms, ss, Ps))
      }, Ys = function(ss, qs) {
        let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SP;
        const {
          min: Ys,
          max: bs,
          step: gs
        } = UP.d[ss];
        return (0, ds.jsx)(ps.e, {
          name: qs,
          min: Ys,
          max: bs,
          step: gs,
          initValue: Ms[ss],
          format: Ps,
          onChange: Ms => {
            as(ss, Ms)
          }
        }, ss)
      }, bs = (ss, qs, Ys) => (0, ds.jsx)(ZP.d, {
        label: ss,
        value: (0, UP.l)(Ms[qs]),
        swatches: Ys.map((ss => {
          let {
            color: Ms,
            name: qs
          } = ss;
          return {
            colour: (0, UP.l)(Ms),
            label: Ps(`crosshairSettings:color_${qs}`)
          }
        })),
        customLabel: Ps("crosshairSettings:customColor"),
        onChange: ss => {
          const Ms = (0, UP.p)(ss);
          null !== Ms && as(qs, Ms)
        }
      }), gs = ["lines", "dot", "circle"].filter((ss => Ms[ss])), Fs = (ss, qs, Ps) => (0, ds.jsx)(ps.b, {
        label: qs,
        checked: Ms[ss],
        disabled: 1 === gs.length && gs[0] === ss,
        circleInfoText: Ps,
        onClick: Ms => {
          as(ss, Ms)
        }
      }, ss), zs = "shapes" === Ms.style;
      return (0, ds.jsxs)(ds.Fragment, {
        children: [(0, ds.jsx)(ps.c, {
          label: Ps("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Ps("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Ps("crosshairSettings:styleShapes")
          }],
          value: Ms.style,
          onChange: ss => {
            as("style", ss)
          }
        }), bs(Ps("crosshairSettings:color"), "color", EP), Ys("opacity", Ps("crosshairSettings:opacity"), pP), !zs && Ys("size", Ps("crosshairSettings:size"), pP), zs && (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Fs("lines", Ps("crosshairSettings:lines")), Ms.lines && Ys("lineLength", Ps("crosshairSettings:lineLength")), Ms.lines && Ys("lineThickness", Ps("crosshairSettings:lineThickness")), Ms.lines && Ys("gap", Ps("crosshairSettings:gap")), Ms.lines && Fs("tStyle", Ps("crosshairSettings:tStyle"))]
        }), zs && (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Fs("dot", Ps("crosshairSettings:dot")), Ms.dot && Ys("dotSize", Ps("crosshairSettings:dotSize"))]
        }), zs && (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Fs("circle", Ps("crosshairSettings:circle")), Ms.circle && Ys("circleRadius", Ps("crosshairSettings:circleRadius")), Ms.circle && Ys("circleThickness", Ps("crosshairSettings:circleThickness"))]
        }), (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ys("outline", Ps("crosshairSettings:outline"), (ss => ss > 0 ? SP(ss) : Ps("crosshairSettings:off"))), Ms.outline > 0 && bs(Ps("crosshairSettings:outlineColor"), "outlineColor", cP)]
        }), Fs("growOnClick", Ps("crosshairSettings:growOnClick")), zs && Fs("forGuns", Ps("crosshairSettings:forGuns"), Ps("crosshairSettings:forGunsInfo"))]
      })
    }
    var KP = qs(1534),
      nP = qs(6152),
      IP = qs(6261),
      kP = qs(6300),
      xP = qs(6309);
    const LP = ["sky", "grass", "stone", "sand", "snow", "night"],
      TP = "4rem";

    function lP(ss) {
      return {
        backgroundImage: `url(${ss})`,
        backgroundSize: `${TP} ${TP}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function AP(ss) {
      return {
        ...(() => {
          switch (ss) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return lP(nP);
            case "stone":
              return lP(IP);
            case "sand":
              return lP(kP);
            case "snow":
              return lP(xP);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function fP(ss) {
      return Object.freeze({
        ...UP.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ss
      })
    }
    const RP = [{
        id: "default",
        settings: UP.e
      }, {
        id: "cross",
        settings: fP({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: fP({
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
        settings: fP({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: fP({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: fP({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: fP({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: fP({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      yP = ["growOnClick", "forGuns"];
    var CP = qs(36381);

    function eP(ss) {
      let {
        label: Ms,
        selected: qs,
        onClick: Ps,
        className: as,
        style: Ys,
        children: gs
      } = ss;
      return (0, ds.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": qs,
        title: Ms,
        "aria-label": Ms,
        "data-pad-focusable": !0,
        className: bs()("CrosshairBackdropSwatch", as, {
          Selected: qs
        }),
        style: Ys,
        onClick: Ps,
        children: gs
      })
    }

    function hP(ss) {
      let {
        backdrop: Ms,
        onChange: qs,
        game: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)();
      return (0, ds.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": as("crosshairSettings:background"),
        children: [Ps && (0, ds.jsx)(eP, {
          label: as("crosshairSettings:bg_game"),
          selected: Ps.selected,
          onClick: Ps.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, ds.jsx)(gs.c, {
            name: "cube"
          })
        }), LP.map((ss => (0, ds.jsx)(eP, {
          label: as(`crosshairSettings:bg_${ss}`),
          selected: !(null !== Ps && void 0 !== Ps && Ps.selected) && ss === Ms,
          style: AP(ss),
          onClick: () => {
            qs(ss)
          }
        }, ss)))]
      })
    }

    function NP(ss) {
      let {
        settings: Ms,
        touch: qs,
        backdrop: Ps,
        onChange: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), gs = function(ss) {
        var Ms;
        return null !== (Ms = RP.find((Ms => (0, UP.r)(Ms.settings, ss, yP)))) && void 0 !== Ms ? Ms : null
      }(Ms);
      return (0, ds.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Ys("crosshairSettings:presets"),
        children: RP.map((ss => {
          const vs = (null === gs || void 0 === gs ? void 0 : gs.id) === ss.id;
          return (0, ds.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": vs,
            "data-pad-focusable": !0,
            className: bs()("CrosshairPreset", {
              Selected: vs
            }),
            onClick: () => {
              as(function(ss, Ms) {
                return {
                  ...Ms.settings,
                  growOnClick: ss.growOnClick,
                  forGuns: ss.forGuns
                }
              }(Ms, ss))
            },
            children: [(0, ds.jsx)("div", {
              className: "CrosshairPresetStage",
              style: AP(Ps),
              children: (0, ds.jsx)(CP.c, {
                settings: ss.settings,
                touch: qs,
                inPreview: !0
              })
            }), (0, ds.jsx)("div", {
              className: "CrosshairPresetName",
              children: Ys(`crosshairSettings:preset_${ss.id}`)
            })]
          }, ss.id)
        }))
      })
    }
    var uP = qs(2044);

    function VP(ss, Ms) {
      const [qs, as] = (0, Ps.useState)(!1), Ys = () => {
        as(!1)
      }, [bs, gs] = (0, Ps.useState)(!1), vs = (0, Ps.useRef)({
        growOnClick: ss.growOnClick,
        forGuns: ss.forGuns
      });
      (0, Ps.useEffect)((() => {
        const Ms = vs.current;
        vs.current = {
          growOnClick: ss.growOnClick,
          forGuns: ss.forGuns
        }, (ss.growOnClick && !Ms.growOnClick || ss.forGuns && !Ms.forGuns) && gs(!0)
      }), [ss.growOnClick, ss.forGuns]), (0, Ps.useEffect)((() => {
        if (!bs) return;
        const ss = setTimeout((() => {
          gs(!1)
        }), 600);
        return () => {
          clearTimeout(ss)
        }
      }), [bs]);
      const Fs = qs || bs;
      return {
        view: {
          pressed: Fs,
          spread: Fs && ss.forGuns && !ss.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ss => {
            !ss.target.closest(Ms) && (0, uP.b)(ss.currentTarget, ss.pointerId) && as(!0)
          },
          onPointerUp: Ys,
          onPointerCancel: Ys,
          onLostPointerCapture: Ys
        }
      }
    }

    function wP(ss) {
      let {
        settings: Ms,
        touch: qs,
        backdrop: Ps,
        className: as,
        children: Ys,
        label: gs
      } = ss;
      const vs = VP(Ms, ".CrosshairStageControls");
      return (0, ds.jsxs)("div", {
        className: bs()("CrosshairStage", as),
        style: AP(Ps),
        ...vs.handlers,
        children: [(0, ds.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": gs,
          children: (0, ds.jsx)(CP.c, {
            settings: Ms,
            touch: qs,
            inPreview: !0,
            ...vs.view
          })
        }), Ys]
      })
    }
    const rP = "crosshairFullScreen";

    function jP(ss) {
      let {
        settings: Ms,
        touch: qs,
        backdrop: Ys,
        onBackdrop: Fs,
        inGame: Xs,
        onChange: os,
        onClose: Bs
      } = ss;
      const {
        t: Os
      } = (0, vs.H)(), is = (0, Ps.useRef)(null);
      (0, KP.r)("popup", is, Bs),
      function(ss) {
        const Ms = (0, Ps.useRef)(ss);
        Ms.current = ss, (0, Ps.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [rP]: !0
          }, "");
          let ss = !1;
          const qs = () => {
            ss = !0, Ms.current()
          };
          return window.addEventListener("popstate", qs), () => {
            var Ms;
            window.removeEventListener("popstate", qs), !ss && null !== (Ms = window.history.state) && void 0 !== Ms && Ms[rP] && window.history.back()
          }
        }), [])
      }(Bs);
      const Ds = (0, Ps.useRef)(Bs);
      Ds.current = Bs, (0, Ps.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Ds.current())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), []);
      const ts = VP(Ms, ".CrosshairFullScreenPanel"),
        [Gs, Zs] = (0, Ps.useState)(!0),
        Us = Gs && Xs;
      (0, Ps.useEffect)((() => {
        if (Us) return Hs.d.set({
          crosshairGameView: !0
        }), () => {
          Hs.d.set({
            crosshairGameView: !1
          })
        }
      }), [Us]);
      const [Qs, Ws] = (0, Ps.useState)(!0);
      return (0, as.createPortal)((0, ds.jsxs)("div", {
        ref: is,
        className: "CrosshairFullScreen",
        style: Us ? void 0 : AP(Ys),
        ...ts.handlers,
        children: [(0, ds.jsx)(CP.c, {
          settings: Ms,
          touch: qs,
          inEditor: !0,
          ...ts.view
        }), (0, ds.jsxs)("div", {
          className: bs()("CrosshairFullScreenPanel", {
            Collapsed: !Qs
          }),
          children: [(0, ds.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, ds.jsx)(hP, {
              backdrop: Ys,
              onChange: ss => {
                Zs(!1), Fs(ss)
              },
              game: Xs ? {
                selected: Us,
                onSelect: () => {
                  Zs(!0)
                }
              } : void 0
            }), (0, ds.jsx)(zs.P, {
              className: "CrosshairPanelToggle",
              ariaLabel: Os(Qs ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Ws(!Qs)
              },
              children: (0, ds.jsx)(gs.c, {
                name: Qs ? "caret-up" : "pen"
              })
            }), (0, ds.jsx)(zs.c, {
              className: "CrosshairFullScreenDone",
              onClick: Bs,
              padDefaultFocus: !0,
              children: Os("crosshairSettings:done")
            })]
          }), Qs && (0, ds.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, ds.jsx)(NP, {
              settings: Ms,
              touch: qs,
              backdrop: Ys,
              onChange: os
            }), (0, ds.jsx)(HP, {
              settings: Ms,
              onChange: os
            })]
          })]
        })]
      }), document.body)
    }
    var mP = qs(4198),
      sa = qs(36394);

    function Ma(ss) {
      let {
        settings: Ms,
        onChange: qs
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), Ys = (0, sa.l)(Ms), [Fs, Xs] = (0, mP.h)(), [os, Bs] = (0, Ps.useState)(!1), Os = (0, Ps.useRef)(null), [is, Ds] = (0, mP.h)(), [ts, Gs] = (0, Ps.useState)(!1);
      return (0, ds.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, ds.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, ds.jsxs)(zs.P, {
            className: bs()("CrosshairCopy", {
              ActiveSecondaryButton: Fs
            }),
            onClick: () => {
              (0, mP.g)(Ys, {
                useShareSheet: !1,
                onOutcome: ss => {
                  Bs("failed" === ss), "copied" === ss && Xs()
                }
              })
            },
            children: [(0, ds.jsx)(gs.c, {
              name: Fs ? "check" : "copy"
            }), " ", as(Fs ? "general:copied" : "crosshairSettings:copy")]
          }), (0, ds.jsx)(cs.e, {
            className: "CrosshairPaste",
            domRef: Os,
            ariaLabel: as("crosshairSettings:paste"),
            placeholderText: as("crosshairSettings:paste"),
            onValueChange: ss => {
              const Ms = (0, sa.h)(ss);
              Gs(!Ms && ss.trim().length >= sa.d), Ms && (qs(Ms), Os.current.value = "", Ds())
            }
          })]
        }), os && (0, ds.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Ys,
          "aria-label": as("crosshairSettings:copy"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, ds.jsxs)("div", {
          "aria-live": "polite",
          children: [ts && (0, ds.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: as("crosshairSettings:pasteInvalid")
          }), is && !ts && (0, ds.jsx)("div", {
            className: "CrosshairShareNote",
            children: as("crosshairSettings:applied")
          })]
        })]
      })
    }
    var qa = qs(36396);
    let Pa = "sky";

    function aa(ss) {
      let {
        showing: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        isTouchScreen: as,
        gameState: Ys,
        clientEscMenuOptions: bs
      } = (0, Hs.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Fs = (0, qa.d)(), [Xs, os] = (0, Ps.useState)(Pa), Bs = ss => {
        Pa = ss, os(ss)
      }, [Os, is] = (0, Ps.useState)(!1);
      return (0, Ps.useEffect)((() => {
        Ms || is(!1)
      }), [Ms]), (0, ds.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, ds.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, ds.jsx)(wP, {
            className: "CrosshairPreviewStage",
            settings: Fs,
            touch: as,
            backdrop: Xs,
            label: qs("crosshairSettings:preview"),
            children: (0, ds.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, ds.jsx)(hP, {
                backdrop: Xs,
                onChange: Bs
              }), (0, ds.jsxs)(zs.P, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  is(!0)
                },
                children: [(0, ds.jsx)(gs.c, {
                  name: "expand"
                }), " ", qs("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, ds.jsx)("div", {
          className: "SettingBox",
          children: (0, ds.jsx)(NP, {
            settings: Fs,
            touch: as,
            backdrop: Xs,
            onChange: qa.c
          })
        }), (0, ds.jsx)(Ma, {
          settings: Fs,
          onChange: qa.c
        }), as && (0, ds.jsx)(GP.b, {
          note: (0, tP.e)(as, bs.touchActionButtons) ? qs("crosshairSettings:touchNote") : void 0
        }), (0, ds.jsx)(HP, {
          settings: Fs,
          onChange: qa.c
        }), Os && (0, ds.jsx)(jP, {
          settings: Fs,
          touch: as,
          backdrop: Xs,
          onBackdrop: Bs,
          inGame: "inGame" === Ys,
          onChange: qa.c,
          onClose: () => {
            is(!1)
          }
        })]
      })
    }
    var Ya = qs(10821),
      ba = qs(1747),
      ga = qs(6700),
      va = qs(36400),
      Fa = qs(5506),
      za = qs(2336),
      Xa = qs(36407),
      da = qs(10933),
      oa = qs(1171);
    const Ba = (0, Ps.memo)((function() {
      const {
        clientEscMenuOptions: ss
      } = (0, Hs.p)(["clientEscMenuOptions"]), {
        recording: Ms,
        clipping: qs,
        hasClipBuffer: as
      } = (0, oq.h)("replayRecorder"), Ys = (0, oq.f)("connectedGame", (ss => ss.replay)), gs = (0, Fa.m)(), vs = !1 === (0, Gs.i)("canRecordReplays"), Fs = !(0, Xa.j)();
      (0, Ps.useEffect)((() => {
        Qs.gameBridge.send("setRecorderPrefs", {
          clipping: ss.enableClipping,
          clipSeconds: ss.clipDurationSeconds
        })
      }), [ss.enableClipping, ss.clipDurationSeconds]);
      const Xs = gs || Ys,
        os = !Xs && !vs && !Fs,
        Bs = Ms || os,
        Os = os,
        is = Os && qs && !Ms;

      function Ds() {
        Bs && Qs.gameBridge.send("toggleRecording", null)
      }
      return (0, ds.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ds.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Ms ? (0, ds.jsxs)(ds.Fragment, {
              children: [(0, ds.jsxs)(zs.J, {
                className: "ReplayViewerCategoryButton",
                onClick: Ds,
                disabled: !Bs,
                children: [(0, ds.jsx)("span", {
                  children: "Stop Recording"
                }), (0, ds.jsx)(za.e, {
                  noaAction: "recordGame"
                })]
              }), (0, ds.jsx)(va.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, ds.jsxs)(zs.c, {
              className: "ReplayViewerCategoryButton",
              onClick: Ds,
              disabled: !Bs,
              children: [(0, ds.jsx)("span", {
                children: "Start Recording"
              }), (0, ds.jsx)(za.e, {
                noaAction: "recordGame"
              })]
            })
          }), Fs && (0, ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: da.b.appCantSave.text
          }), vs && !Fs && (0, ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Xs && !Ms && !Fs && (0, ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, ds.jsx)(ps.b, {
            label: "Enable clipping",
            checked: ss.enableClipping,
            disabled: !Os,
            onClick: function(ss) {
              Os && Hs.d.setClientEscMenuOptions({
                enableClipping: ss
              })
            },
            className: bs()({
              SettingBoxDisabled: !Os
            })
          }), (0, ds.jsx)(ps.e, {
            name: "Clip duration (seconds)",
            min: oa.k,
            max: oa.g,
            step: oa.b,
            initValue: ss.clipDurationSeconds,
            onChange: function(ss) {
              Hs.d.setClientEscMenuOptions({
                clipDurationSeconds: ss
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Os || !ss.enableClipping
          })]
        }), (0, ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ds.jsxs)(zs.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              is && Qs.gameBridge.send("saveClip", null)
            },
            disabled: !is,
            children: [(0, ds.jsx)("span", {
              children: "Record clip"
            }), (0, ds.jsx)(za.e, {
              noaAction: "recordClip"
            })]
          }), ss.enableClipping && !as && Os && !Ms && (0, ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Ms && (0, ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ds.jsxs)(zs.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Fa.i)(!0), Hs.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: gs,
            children: [(0, ds.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, ds.jsx)(za.e, {
              noaAction: "replayViewerOpen"
            })]
          }), gs && (0, ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, ds.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, ds.jsx)("iframe", {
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
    var Oa = qs(4889);

    function Ja() {
      return Promise.all([qs.e(99), qs.e(158), qs.e(156), qs.e(152)]).then((() => qs(44547))).then((ss => ({
        default: ss.ShaderPackCategory
      })), (ss => (console.error("Failed to load the shader pack settings", ss), {
        default: ia
      })))
    }

    function ia() {
      const {
        t: ss
      } = (0, vs.H)();
      return (0, ds.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ss("shaderPack:tabLoadFailed")
      })
    }
    var Da = qs(1740),
      ta = qs(891);
    const Ga = /party\s*voice/i;
    let Za = !1;

    function Ua(ss) {
      return Object.keys(ss).some((ss => ss.startsWith("__reactFiber$")))
    }
    const Qa = ".MenuSideBarBody, .MenuSideBarSection";

    function Wa(ss) {
      var Ms;
      return (null !== (Ms = ss.textContent) && void 0 !== Ms ? Ms : "").replace(/\s+/g, " ").trim()
    }

    function Ea(ss) {
      for (const Ms of function(ss) {
          const Ms = new Set;
          for (const qs of ss.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Ms.add(qs);
          for (const qs of [ss, ...ss.querySelectorAll(Qa)])
            for (const ss of qs.children) Ms.add(ss);
          return [...Ms]
        }(ss))
        if (!Ua(Ms) || !Ms.matches(Qa) && Ga.test(Wa(Ms))) return Ms;
      return null
    }

    function ca(ss) {
      return ss.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Sa = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function pa(ss) {
      const Ms = document.createTreeWalker(ss, NodeFilter.SHOW_TEXT, {
        acceptNode: ss => {
          var Ms, qs;
          return Sa.has(null !== (Ms = null === (qs = ss.parentElement) || void 0 === qs ? void 0 : qs.tagName.toUpperCase()) && void 0 !== Ms ? Ms : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Ys = Ms.nextNode(); null !== Ys; Ys = Ms.nextNode()) {
        var qs;
        const ss = (null !== (qs = Ys.textContent) && void 0 !== qs ? qs : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ss) {
          var Ps, as;
          return (null !== (Ps = null === (as = ss.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === as ? void 0 : as[0]) && void 0 !== Ps ? Ps : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Ha(ss, Ms) {
      const qs = ca(Ms).slice(0, 40) || "blank";
      return `${(ca(ss.toLowerCase())||"none").slice(0,Math.max(23,ta.L-1-qs.length))}:${qs}`.slice(0, ta.L)
    }

    function Ka(ss, Ms) {
      const qs = 10 ** Ms;
      return Math.round(ss * qs) / qs
    }

    function na(ss, Ms) {
      return `${Ka(ss,1)}x${Ka(Ms,1)}`
    }

    function Ia(ss, Ms, qs, Ps) {
      return `${na(ss,Ms)}+${Ka(qs,1)}+${Ka(Ps,1)}`
    }

    function ka() {
      var ss, Ms;
      const qs = [`inner ${na(window.innerWidth,window.innerHeight)}`, `screen ${na(window.screen.width,window.screen.height)}`],
        Ps = window.visualViewport;
      Ps && qs.push(`visual ${Ia(Ps.width,Ps.height,Ps.offsetLeft,Ps.offsetTop)}@${Ka(Ps.scale,2)}`), qs.push(`dpr ${Ka(window.devicePixelRatio,2)}`, "fullscreen " + ((0, dq.p)() ? "yes" : "no"));
      const as = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.type;
      as && qs.push(`orientation ${as}`);
      const Ys = null !== (Ms = document.getElementById("wasm-game-canvas")) && void 0 !== Ms ? Ms : document.getElementById("noa-canvas");
      if (Ys) {
        const ss = Ys.getBoundingClientRect(),
          Ms = "hidden" === getComputedStyle(Ys).visibility ? " hidden" : "";
        qs.push(`canvas ${Ia(ss.width,ss.height,ss.left,ss.top)}${Ms}`)
      } else qs.push("canvas none");
      return qs.join(" ")
    }
    let xa = null;
    const La = ["bug", "feedback"],
      Ta = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      la = ["idea", "balance", "like", "dislike", "other"],
      Aa = {
        bug: Ta,
        feedback: la
      },
      fa = ["minor", "moderate", "urgent"],
      Ra = ["image/png", "image/jpeg", "image/webp"],
      ya = [...Ra, "video/mp4", "video/webm"];
    const Ca = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      ea = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var ha = qs(36409),
      Na = qs(1492);
    const ua = 1024 * Number.parseInt("32KB", 10),
      Va = ["recentErrors", "deviceLines"];

    function wa(ss) {
      var Ms;
      return (new TextEncoder).encode(null !== (Ms = JSON.stringify(ss)) && void 0 !== Ms ? Ms : "").length
    }

    function ra(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ss, Ms;
          const qs = null !== (ss = null === (Ms = xs.userContextManager.peekCurrentUserContext()) || void 0 === Ms ? void 0 : Ms.getMetricsCookies()) && void 0 !== ss ? ss : null;
          return ua - (null === qs ? 4096 : wa(qs) + 512)
        }(),
        qs = ss;
      for (const Ps of Va) {
        if (wa(qs) <= Ms) break;
        const ss = {
          ...qs.context
        };
        delete ss[Ps], qs = {
          ...qs,
          context: ss
        }
      }
      return qs
    }
    var ja = qs(774),
      ma = qs(422),
      sY = qs(1817),
      MY = qs(2059),
      qY = qs(4697),
      PY = qs(1654),
      aY = qs(1079);
    async function YY(ss, Ms) {
      let qs;
      const Ps = new Promise((ss => {
        qs = setTimeout((() => {
          ss(!1)
        }), Ms)
      }));
      try {
        return await Promise.race([ss.then((() => !0)), Ps])
      } finally {
        clearTimeout(qs)
      }
    }
    var bY = qs(1072),
      gY = qs(1660),
      vY = qs(2191);
    async function FY(ss) {
      const Ms = Ca,
        Ps = (0, aY.f)(),
        as = {
          build: "" === Ps ? String(ja.b) : `${ja.b}+${Ps}`,
          client: sP.z.client,
          site: ks.siteUsed,
          userAgent: navigator.userAgent.slice(0, Ms.userAgentLength),
          language: QM.f.get().getCurrentLanguageCode()
        },
        Ys = (0, bY.peekVisitSessionId)();
      null !== Ys && (as.visitSessionId = Ys);
      const bs = (0, sY.c)().route.slice(0, Ms.routeLength);
      "" !== bs && (as.route = bs), as.viewport = function() {
        var ss;
        return null !== (ss = xa) && void 0 !== ss ? ss : ka()
      }().slice(0, Ms.stringLength);
      const gs = (0, qY.i)();
      null !== gs && (as.replayRecordingId = gs);
      const vs = MY.appBridge.appHello;
      if (vs) {
        as.app = {
          platform: vs.platform
        };
        const ss = [vs.appVersion, "" === vs.build ? "" : `(${vs.build})`].filter(Boolean).join(" ");
        "" !== ss && (as.app.version = ss.slice(0, Ms.stringLength))
      }
      const Fs = (0, gY.h)();
      null !== Fs.renderBackend && (as.renderBackend = Fs.renderBackend.slice(0, Ms.stringLength));
      const zs = (0, PY.e)();
      if (null !== zs.gameNameWithVariation) {
        as.game = zs.gameNameWithVariation, null !== zs.lobbyName && (as.lobby = (0, ma.I)(zs.lobbyName) ? String(zs.lobbyName) : "private");
        const ss = function(ss) {
          if (null !== ss) try {
            return new URL(ss).host || void 0
          } catch {
            return
          }
        }(zs.websocketUrl);
        void 0 !== ss && (as.serverId = ss.slice(0, Ms.stringLength)), null !== Fs.fps && (as.fps = Math.round(10 * Fs.fps) / 10), null !== Fs.pingMs && (as.pingMs = Math.round(Fs.pingMs))
      } else void 0 !== ss && "" !== ss && (as.game = ss.slice(0, Ms.stringLength));
      const Xs = function() {
        const ss = Ca.recentErrorFieldLength;
        return (0, vY.n)().slice(-Ca.recentErrors).map((Ms => {
          let {
            atMs: qs,
            kind: Ps,
            code: as,
            message: Ys,
            fingerprint: bs
          } = Ms;
          const gs = {
            atMs: Math.round(qs),
            kind: Ps.slice(0, ss),
            code: as.slice(0, ss),
            message: Ys
          };
          return null !== bs && (gs.fingerprint = bs), gs
        }))
      }();
      Xs.length > 0 && (as.recentErrors = Xs);
      const ds = await async function() {
        let ss;
        return await YY((async () => {
          const Ms = await qs.e(38).then((() => qs(36197)));
          await YY(Ms.clientHintsRead, 300), ss = Ms.debugDeviceLines().slice(0, Ca.deviceLines).map((ss => ss.slice(0, Ca.deviceLineLength)))
        })().catch((ss => {
          console.warn("The player report's device lines didn't load", ss)
        })), 1500), ss
      }();
      return void 0 !== ds && (as.deviceLines = ds), as
    }
    var zY = qs(1001),
      XY = qs(1617);
    let dY = null,
      oY = !1,
      BY = null,
      OY = 0;
    const JY = new Set;

    function iY() {
      return !0 === dY && !oY
    }

    function DY() {
      for (const Ms of [...JY]) try {
        Ms()
      } catch (ss) {
        console.warn("A player report listener threw", ss)
      }
    }

    function tY() {
      return null !== BY || null !== dY || performance.now() < OY || (BY = (0, XY.g)(zY.w).catch((ss => (console.warn("The player reports flag couldn't be read", ss), null))).then((ss => {
        if (BY = null, null === ss) return void(OY = performance.now() + 6e4);
        const Ms = iY();
        dY = ss, iY() !== Ms && DY()
      }))), iY()
    }

    function GY(ss) {
      const {
        maxAttachments: Ms,
        contentTypes: qs
      } = function(ss) {
        return ss ? {
          maxAttachments: 2,
          contentTypes: Ra
        } : {
          maxAttachments: 5,
          contentTypes: ya
        }
      }(ss);
      return {
        maxFiles: Ms,
        contentTypes: qs,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function ZY() {
      return GY(function() {
        var ss;
        const Ms = null === (ss = xs.userContextManager.peekCurrentUserContext()) || void 0 === ss ? void 0 : ss.signedInAccountId();
        return void 0 === Ms || null === Ms
      }())
    }
    async function UY(ss, Ms) {
      const qs = new Set,
        Ps = new Set;
      return await Promise.all(ss.map((async ss => {
        const as = Ms[ss.index];
        void 0 === as || Ps.has(ss.index) || (Ps.add(ss.index), await async function(ss, Ms) {
          try {
            const qs = await fetch(ss.uploadUrl, {
                method: "PUT",
                headers: ss.headers,
                body: Ms,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Na.u)(ha.t + (0, ha.v)(Ms.size))
              }),
              Ps = qs.ok || 412 === qs.status;
            return Ps || console.warn(`A player report attachment's upload was answered ${qs.status}`), Ps
          } catch (qs) {
            return console.warn("A player report attachment didn't upload", qs instanceof Error ? qs.name : ""), !1
          }
        }(ss, as) && qs.add(ss.index))
      }))), Ms.flatMap(((ss, Ms) => qs.has(Ms) ? [] : [Ms]))
    }

    function QY(ss) {
      if (!(ss instanceof sM.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ss.httpCode) {
        const Ms = ss.responseBody,
          qs = function(ss) {
            return "string" === typeof ss && ea.includes(ss)
          }(null === Ms || void 0 === Ms ? void 0 : Ms.reason) ? Ms.reason : "invalid";
        return "disabled" === qs ? (function() {
          const ss = iY();
          oY = !0, ss && DY()
        }(), {
          ok: !1,
          reason: qs
        }) : "rateLimited" === qs ? {
          ok: !1,
          reason: qs
        } : {
          ok: !1,
          reason: "refused",
          refusal: qs
        }
      }
      return 429 === ss.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ss.httpCode || 400 === ss.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function WY(ss) {
      return (0, xs.postJsonWithMetricsCookiesAndJsonResponse)(`${NM.clientSideServerUrls.indexUrl}/index/player-report/submit`, ss, {
        retries: 0
      })
    }
    async function EY(ss) {
      try {
        if (!1 === dY || oY) return {
          ok: !1,
          reason: "disabled"
        };
        const qs = {
            ...ss,
            text: ss.text.trim(),
            files: [...ss.files]
          },
          Ps = function(ss, Ms) {
            let {
              kind: qs,
              category: Ps,
              severity: as,
              text: Ys,
              files: bs
            } = ss;
            if (!(qs in Aa)) return "invalid";
            if (!Aa[qs].includes(Ps)) return "badCategory";
            if ("bug" === qs && (void 0 === as || !fa.includes(as))) return "badSeverity";
            if (Ys.length < Ms.minTextLength) return "textTooShort";
            if (Ys.length > Ms.maxTextLength) return "textTooLong";
            if (bs.length > Ms.maxFiles) return "tooManyAttachments";
            for (const gs of bs) {
              if (!Ms.contentTypes.includes(gs.type)) return "attachmentTypeNotAllowed";
              if (gs.size < 1) return "invalid";
              if (gs.size > Ms.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(qs, ZY());
        if (null !== Ps) return {
          ok: !1,
          reason: "refused",
          refusal: Ps
        };
        const as = qs.files.map((ss => ({
            contentType: ss.type,
            byteLength: ss.size
          }))),
          Ys = await FY(qs.game).catch((ss => (console.warn("A player report's context couldn't be read", ss), {}))),
          bs = {
            kind: qs.kind,
            category: qs.category,
            text: qs.text,
            attachments: as,
            context: Ys
          };
        let gs;
        "bug" === qs.kind && (bs.severity = qs.severity);
        try {
          gs = await async function(ss) {
            const Ms = ra(ss);
            try {
              return await WY(Ms)
            } catch (qs) {
              const Ps = ra(ss, 0);
              if (!(qs instanceof sM.b) || 413 !== qs.httpCode || JSON.stringify(Ps) === JSON.stringify(Ms)) throw qs;
              return await WY(Ps)
            }
          }(bs)
        } catch (Ms) {
          return QY(Ms)
        }
        const vs = !0 === gs.attachmentsRefused,
          Fs = vs ? [] : await UY(Array.isArray(gs.uploads) ? gs.uploads : [], qs.files);
        return {
          ok: !0,
          reportId: String(gs.reportId),
          attachmentsFailed: Fs.length,
          attachmentsRefused: vs
        }
      } catch (qs) {
        return console.warn("A player report couldn't be sent", qs instanceof Error ? qs.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var cY = qs(1673),
      SY = qs(4808);
    const pY = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let HY = pY,
      KY = null,
      nY = 0;

    function IY() {
      var ss;
      const Ms = xs.userContextManager.peekCurrentUserContextOwner();
      return null === Ms ? null : null !== (ss = Ms.signedInAccountId()) && void 0 !== ss ? ss : "guest"
    }

    function kY(ss, Ms) {
      return ss.kind === Ms.kind && ss.categories.bug === Ms.categories.bug && ss.categories.feedback === Ms.categories.feedback && ss.severity === Ms.severity && ss.text === Ms.text && ss.game === Ms.game
    }

    function xY() {
      const ss = IY();
      return null !== ss && null !== KY && ss !== KY && TY(), {
        opened: HY,
        owner: null !== ss && void 0 !== ss ? ss : KY,
        confirmedSends: nY
      }
    }

    function LY(ss, Ms) {
      HY = function(ss) {
        let {
          categories: Ms,
          text: qs,
          game: Ps
        } = ss;
        return null === Ms.bug && null === Ms.feedback && "" === qs && "" === Ps
      }(ss) ? pY : ss, KY = null !== Ms && void 0 !== Ms ? Ms : IY()
    }

    function TY() {
      HY = pY, KY = null
    }
    const lY = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      AY = {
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
      fY = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      RY = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      yY = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      CY = 1048576;

    function eY(ss) {
      return ss.contentTypes.some((ss => ss.startsWith("video/")))
    }

    function hY(ss) {
      return {
        min: String(ss.minTextLength),
        max: String(ss.maxFiles),
        size: String(Math.floor(ss.maxFileBytes / CY))
      }
    }
    const NY = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function uY(ss, Ms) {
      return "attachmentTypeNotAllowed" !== ss || eY(Ms) ? NY[ss] : "feedback:fileTypeImages"
    }
    var VY = qs(4962);
    const wY = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function rY(ss) {
      var Ms;
      const qs = null === (Ms = /\.([a-z0-9]+)$/i.exec(ss.name)) || void 0 === Ms ? void 0 : Ms[1].toLowerCase(),
        Ps = "" === ss.type && void 0 !== qs ? wY[qs] : void 0;
      return void 0 === Ps ? ss : new File([ss], ss.name, {
        type: Ps,
        lastModified: ss.lastModified
      })
    }

    function jY(ss, Ms) {
      return ss.contentTypes.some((ss => ss === Ms))
    }

    function mY(ss) {
      let {
        files: Ms,
        onChange: qs,
        limits: as,
        disabled: Ys
      } = ss;
      const {
        t: bs
      } = (0, vs.H)(), Fs = (0, Ps.useRef)(null), [Xs, os] = (0, Ps.useState)(null), Bs = hY(as);
      return (0, ds.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, ds.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, ds.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [eY(as) && bs("feedback:attachHintClips", Bs), !eY(as) && bs("feedback:attachHintImages", Bs)]
          }), (0, ds.jsx)("input", {
            ref: Fs,
            type: "file",
            accept: as.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ss => {
              var Ps;
              const Ys = Array.from(null !== (Ps = ss.target.files) && void 0 !== Ps ? Ps : []);
              ss.target.value = "";
              const bs = function(ss, Ms, qs) {
                const Ps = [...ss];
                let as = null;
                for (const Ys of Ms.map(rY)) {
                  let ss = null;
                  jY(qs, Ys.type) ? 0 === Ys.size ? ss = "invalid" : Ys.size > qs.maxFileBytes ? ss = "attachmentTooLarge" : Ps.length >= qs.maxFiles && (ss = "tooManyAttachments") : ss = "attachmentTypeNotAllowed", null === ss ? Ps.push(Ys) : as ??= ss
                }
                return {
                  files: Ps,
                  refusal: as
                }
              }(Ms, Ys, as);
              os(bs.refusal), qs(bs.files)
            }
          }), (0, ds.jsx)(zs.c, {
            className: "PlayerFeedbackAttachButton",
            disabled: Ys || Ms.length >= as.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, VY.g)(Fs.current)
            },
            children: bs("feedback:attach")
          })]
        }), Ms.length > 0 && (0, ds.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Ms.map(((ss, Ps) => {
            return (0, ds.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, ds.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ss.name
              }), (0, ds.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (as = ss.size, as >= CY ? `${(as/CY).toFixed(1)} MB` : `${Math.max(1,Math.round(as/1024))} KB`)
              }), (0, ds.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": bs("feedback:removeFile", {
                  name: ss.name
                }),
                onClick: () => {
                  os(null), qs(Ms.filter(((ss, Ms) => Ms !== Ps)))
                },
                children: (0, ds.jsx)(gs.c, {
                  name: "xmark"
                })
              })]
            }, `${Ps}:${ss.name}`);
            var as
          }))
        }), null !== Xs && (0, ds.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: bs(uY(Xs, as), Bs)
        })]
      })
    }

    function sb(ss, Ms) {
      return ss.attachmentsRefused && Ms > 0 ? "feedback:sentWithoutAttachments" : ss.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Mb(ss) {
      let {
        close: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        gameState: as
      } = (0, Hs.p)(["gameState"]), Ys = ZY(), [bs] = (0, Ps.useState)(xY), {
        opened: gs
      } = bs, [Fs, zs] = (0, Ps.useState)(gs.kind), [Xs, os] = (0, Ps.useState)(gs.categories), [Bs, Os] = (0, Ps.useState)(gs.severity), [is, Ds] = (0, Ps.useState)(gs.text), [ts, Gs] = (0, Ps.useState)(gs.game), [Zs, Qs] = (0, Ps.useState)([]), [Ws, Es] = (0, Ps.useState)(!1), [Ss, ps] = (0, Ps.useState)(null), Ks = (0, Ps.useRef)(!0), ns = (0, Ps.useRef)(!1), Is = (0, Ps.useRef)(gs);
      Is.current = {
        kind: Fs,
        categories: Xs,
        severity: Bs,
        text: is,
        game: ts
      }, (0, Ps.useEffect)((() => () => {
        Ks.current = !1, ns.current || function(ss, Ms) {
          Ms.confirmedSends !== nY && kY(ss, Ms.opened) || LY(ss, Ms.owner)
        }(Is.current, bs)
      }), [bs]);
      const ks = "bug" === Fs,
        xs = Xs[Fs],
        Ls = is.trim(),
        Ts = Ls.length >= Ys.minTextLength,
        ls = null !== xs && Ts && !Ws,
        As = "inGame" !== as,
        fs = !(0, Us.isMobileApp)(),
        Rs = hY(Ys),
        ys = async () => {
          if (null === xs || !ls) return;
          Es(!0), ps(null);
          const ss = ts.trim(),
            qs = {
              kind: Fs,
              category: xs,
              ...ks ? {
                severity: Bs
              } : {},
              text: Ls,
              files: Zs,
              ...As && "" !== ss ? {
                game: ss
              } : {}
            },
            Ps = Is.current;
          let as;
          ns.current = !0, LY(Ps, bs.owner);
          try {
            as = await EY(qs)
          } catch (vs) {
            console.warn("The feedback form's report threw", vs), as = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === as.ok) return nY++, kY(HY, Ps) && TY(), Hq.i.showMessage({
            translationKey: sb(as, Zs.length)
          }), void Ms();
          if (!Ks.current) {
            const ss = "disabled" === as.reason ? "feedback:disabled" : function(ss) {
              const Ms = IY();
              return kY(HY, ss) && (null === Ms || null === KY || Ms === KY)
            }(Ps) ? "feedback:failedKept" : "feedback:failed";
            return void Hq.i.showMessage({
              translationKey: ss
            })
          }
          const gs = function(ss, Ms) {
            switch (ss.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return uY(ss.refusal, Ms);
              default:
                return "feedback:failed"
            }
          }(as, Ys);
          ns.current = !1, Es(!1), ps(gs)
        }, Cs = ks ? Ta.map((ss => ({
          value: ss,
          label: qs(AY[ss])
        }))) : la.map((ss => ({
          value: ss,
          label: qs(fY[ss])
        })));
      return (0, ds.jsxs)(cY.i, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            ys()
          },
          disabled: !ls,
          loading: Ws
        },
        cancel: {
          text: "feedback:close",
          onClick: Ms
        },
        padStartsOn: "content",
        children: [(0, ds.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Ws,
          children: (0, ds.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, ds.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, ds.jsx)(SY.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: qs("feedback:title"),
                options: La.map((ss => ({
                  value: ss,
                  label: qs(lY[ss])
                }))),
                value: Fs,
                onChange: zs,
                padTabs: "1"
              })
            }), (0, ds.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ds.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: qs("feedback:type")
              }), (0, ds.jsx)(Xq.d, {
                options: Cs,
                value: null !== xs && void 0 !== xs ? xs : "",
                placeholder: qs("feedback:chooseType"),
                disabled: Ws,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ss => {
                  os(ks ? {
                    ...Xs,
                    bug: ss.value
                  } : {
                    ...Xs,
                    feedback: ss.value
                  })
                }
              }, Fs)]
            }), ks && (0, ds.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ds.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: qs("feedback:howBad")
              }), (0, ds.jsx)(SY.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: qs("feedback:howBad"),
                options: fa.map((ss => ({
                  value: ss,
                  label: qs(RY[ss])
                }))),
                value: Bs,
                onChange: Os
              })]
            }), As && (0, ds.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, ds.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: qs("general:game")
              }), (0, ds.jsx)(cs.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: gs.game,
                placeholderText: qs("feedback:gamePlaceholder"),
                ariaLabel: qs("feedback:gamePlaceholder"),
                onValueChange: Gs
              })]
            }), (0, ds.jsx)(cs.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Ys.maxTextLength,
              defaultValue: gs.text,
              placeholderText: qs(yY[Fs]),
              ariaLabel: qs(yY[Fs]),
              onValueChange: Ds
            }), (0, ds.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, ds.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Ts && qs("feedback:tooShort", Rs), Ts && null === xs && qs("feedback:chooseTypeToSend")]
              }), (0, ds.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${is.length} / ${Ys.maxTextLength}`
              })]
            }), fs && (0, ds.jsx)(mY, {
              files: Zs,
              onChange: Qs,
              limits: Ys,
              disabled: Ws
            }), ks && (0, ds.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: qs("feedback:playerReportNote")
            })]
          })
        }), null !== Ss && (0, ds.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: qs(Ss, Rs)
        })]
      })
    }

    function qb() {
      const [ss, Ms] = (0, Ps.useState)(tY);
      return (0, Ps.useEffect)((() => {
        const ss = () => {
          Ms(tY())
        };
        return ss(), qs = ss, JY.add(qs), () => {
          JY.delete(qs)
        };
        var qs
      }), []), ss
    }

    function Pb() {
      ! function() {
        try {
          xa = ka()
        } catch (ss) {
          xa = null, console.warn("The player report's viewport wasn't read", ss)
        }
      }(), qM.NotificationProvider.showCustomPopup({
        body: ss => (0, ds.jsx)(Mb, {
          close: ss
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const ab = (0, Ps.lazy)((() => qs.e(338).then((() => qs(44535))).then((ss => ({
        default: ss.BloxdInformation
      }))))),
      Yb = (0, Ps.lazy)(Ja);

    function bb(ss) {
      return ss ? "general" : "account"
    }
    const gb = new Map,
      vb = (0, Ps.memo)((function(ss) {
        let {
          show: Ms,
          setBeforeResumeCallback: qs
        } = ss;
        (0, Zs.d)();
        const {
          gameState: as,
          openSettingsCategory: Ys
        } = (0, Hs.p)(["gameState", "openSettingsCategory"]), {
          userContext: bs
        } = (0, ts.b)(), {
          t: Fs
        } = (0, vs.H)(), Xs = (0, Ds.b)(), os = function() {
          if (qb()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: Pb,
            padDestructive: !1
          }
        }(), Bs = (0, Gs.i)("minChunkAddDist"), Os = "inGame" === as, [cs, Ss] = (0, Ps.useState)(bb(Os)), [ps, Ks] = (0, Ps.useState)(null), [Is, xs] = (0, Ps.useState)([]), Ls = (0, Ps.useRef)(function() {
          const ss = new Date,
            Ms = 6 * (ss.getMonth() + ss.getDate()) % VM.H.length;
          return [...VM.H, ...VM.H].slice(Ms, Ms + 6)
        }()), Ts = (0, Ps.useRef)(null), ls = (0, Ps.useRef)(null), As = (0, Zq.i)(ba.l, (0, ba.d)()), fs = Object.keys(Oa.c).filter((ss => {
          switch (ss) {
            case "replayViewer":
              return Os;
            case "developerTools":
              return bs.playerHasRank("developer") || !1;
            case "texturePack":
              return Us.featureFlags.settings.canChangeTexturePack;
            case "WB":
              return Us.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Us.featureFlags.useSocialFeatures || null !== bs.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== ks.siteUsed;
            case "controller":
              return Us.featureFlags.useControllerSupport && (As || "controller" === cs);
            default:
              return !0
          }
        }));
        (0, Zq.f)("toggleFullCoordinateOverlay", (() => {
          const ss = bP("showCoordinates") && bP("showChunkCoordinates") && bP("showFPS");
          vP("showCoordinates", !ss), vP("showChunkCoordinates", !ss), vP("showFPS", !ss), Xs()
        })), (0, Zq.f)("updatedChunkLoadDist", (() => {
          Xs()
        })), (0, Ps.useEffect)((() => {
          if (Ks(null), null === Hs.d.get("openSettingsCategory")) {
            const ss = (0, Da.n)() ? gb.get(Os) : void 0;
            Ss(ss && fs.includes(ss) ? ss : bb(Os))
          }
        }), [Ms]), (0, Ps.useEffect)((() => {
          if (Ms && ls.current) return function(ss) {
            if (Za) return () => {};
            let Ms = null,
              qs = null;
            const Ps = () => {
                var ss;
                null !== qs && (clearTimeout(qs), qs = null), null === (ss = Ms) || void 0 === ss || ss.disconnect(), Ms = null
              },
              as = () => {
                const Ms = Ea(ss);
                null !== Ms && (Za = !0, Ps(), (0, fM.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Ha(window.location.hostname, pa(Ms))
                }))
              };
            return qs = setTimeout((() => {
              qs = null, as(), Za || (Ms = new MutationObserver(as), Ms.observe(ss, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Ps
          }(ls.current)
        }), [Ms]), (0, Ps.useEffect)((() => {
          null !== Ys && (Ss(Ys), gb.set(Os, Ys), Hs.d.set({
            openSettingsCategory: null
          }))
        }), [Ys, Os]), (0, Ps.useLayoutEffect)((() => {
          Ts.current && (Ts.current.scrollTop = 0)
        }), [cs, Ms]), (0, Ps.useEffect)((() => {
          "updateLog" === cs && (0, Es.e)().then(xs)
        }), [cs]), (0, Ps.useEffect)((() => {
          if ((0, uq.F)(Bs)) return;
          const [ss, Ms] = (0, qP.d)(), [qs, Ps] = (0, fq.e)(Bs), as = (0, MP.e)(Bs[0], ss, qs), Ys = (0, MP.e)(Bs[1], Ms, Ps);
          Qs.gameBridge.send("setChunkAddDistance", {
            horizontal: as,
            vertical: Ys
          })
        }), [Bs]);
        const Rs = (0, Ps.useCallback)((async () => {
          ps && (await ps(), Ks(null))
        }), [ps]);

        function ys() {
          Hs.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, Ps.useEffect)((() => {
          qs((() => Rs))
        }), [Rs, qs]), (0, ds.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Ms ? {} : {
            display: "none"
          },
          children: [(0, ds.jsx)(is, {
            columnRef: ls,
            shown: Ms,
            items: fs.map((ss => {
              const Ms = Oa.c[ss].icon;
              return {
                id: ss,
                faIcon: "string" === typeof Ms ? Ms : void 0,
                iconElement: "string" === typeof Ms ? void 0 : (0, ds.jsx)(Ms, {}),
                title: Fs(Oa.c[ss].displayName),
                redDot: !1
              }
            })),
            link: os,
            selectedItemId: cs,
            onClick: ss => {
              !async function(ss) {
                await Rs(), Ss(ss), gb.set(Os, ss)
              }(ss)
            }
          }), (0, ds.jsxs)("div", {
            ref: Ts,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === cs && (0, ds.jsx)(vq, {
              showing: Ms,
              inGame: Os
            }), "general" === cs && (0, ds.jsx)(Dq, {
              inGame: Os
            }), "audio" === cs && (0, ds.jsx)(tq, {}), "notifications" === cs && (0, ds.jsx)(Aq, {}), "graphics" === cs && (0, ds.jsx)(iP, {
              minChunkAddDist: null !== Bs && void 0 !== Bs ? Bs : [2, 2],
              getValue: bP,
              onChange: vP,
              setApplySettingsCallback: Ks
            }), "controls" === cs && (0, ds.jsx)(DP.f, {}), "crosshair" === cs && (0, ds.jsx)(aa, {
              showing: Ms
            }), "controller" === cs && Us.featureFlags.useControllerSupport && (0, ds.jsx)(Ya.d, {}), Us.featureFlags.settings.canChangeTexturePack && "texturePack" === cs && (0, ds.jsx)(ga.d, {
              setApplySettingsCallback: Ks
            }), Us.featureFlags.settings.canUseShaderPacks && "WB" === cs && (0, ds.jsx)(Ps.Suspense, {
              fallback: null,
              children: (0, ds.jsx)(Yb, {
                setApplySettingsCallback: Ks
              })
            }), "updateLog" === cs && (0, ds.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ds.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Is.map(((ss, Ms) => (0, ds.jsx)(Ws.b, {
                  updateLog: ss,
                  index: Ms,
                  close: ys
                }, Ms)))
              })
            }), "information" === cs && (0, ds.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ds.jsx)(Ps.Suspense, {
                fallback: null,
                children: (0, ds.jsx)(ab, {})
              })
            }), "alternativeDomains" === cs && (0, ds.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, ds.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Fs("settingsMenu:unblockedDomainsDescription")
              }), (0, ds.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Ls.current.map((ss => (0, ds.jsxs)(zs.c, {
                  onClick: () => {
                    window.open(`https://${ss}`)
                  },
                  children: [(0, ds.jsx)(gs.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", ss]
                }, ss)))
              })]
            }), "replayViewer" === cs && (0, ds.jsx)(Ba, {}), "developerTools" === cs && (0, ds.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, ds.jsx)(ns, {
                setApplySettingsCallback: Ks
              })
            }), null !== ps && (0, ds.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, ds.jsx)(zs.c, {
                className: "SettingsMenuRightFooterButton",
                onClick: Rs,
                children: Fs("general:apply")
              })
            })]
          })]
        })
      }));
    var Fb = qs(4129),
      zb = qs(1917),
      Xb = qs(3479),
      db = qs(5645);
    const ob = (0, Ps.lazy)((() => Promise.resolve().then((() => qs(6033))).then((ss => (ss.needGameClientAfterPaint(), (0, Fb.c)((ss => ss.loadCharacterCustomisationUI()), (ss => ss.CharacterCustomisationUI))))))),
      Bb = "openCustomisationTab";

    function Ob(ss) {
      var Ms, qs, as;
      let {
        show: Ys
      } = ss;
      const {
        userContext: bs
      } = (0, ts.b)(), gs = (0, zM.usePurchasesAllowed)(), vs = (0, Ps.useRef)(null);
      var Fs, zs;
      bs !== xs.NULL_USER_CONTEXT && (null === (Ms = vs.current) || void 0 === Ms ? void 0 : Ms.whamm) !== bs.whamm && (vs.current = {
        whamm: bs.whamm,
        mountKey: (null !== (Fs = null === (zs = vs.current) || void 0 === zs ? void 0 : zs.mountKey) && void 0 !== Fs ? Fs : -1) + 1
      });
      const [Xs, os] = (0, Ps.useState)("characters");
      if ((0, Zq.f)(Bb, os), !Ys) return null;
      const Bs = null !== (0, zb.i)(Date.now()),
        Os = bs.getOwnedCosmeticPacks(),
        Ds = VM.Zb.filter((ss => "pet" === ss || "aura" === ss || "hands" === ss ? Bs || (0, Xb.s)(ss).some((Ms => Ms !== `${ss}_none` && (0, Xb.E)(ss, Ms, Os))) : "cape" !== ss && "nameColour" !== ss || ((0, us.d)(bs.getPlayerRanks()) || gs || "cape" === ss && (0, Xb.s)(ss).some((Ms => !(0, Xb.w)(ss, Ms) && (0, Xb.E)(ss, Ms, Os)))))).map((ss => ({
          id: ss,
          faIcon: VM.N[ss],
          title: VM.Q[ss],
          redDot: !1
        })));
      return (0, ds.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, ds.jsx)(is, {
          items: Ds,
          selectedItemId: Xs,
          onClick: ss => {
            os(ss)
          }
        }), (0, ds.jsx)("div", {
          className: "MenuBody",
          children: (0, ds.jsx)(Ps.Suspense, {
            fallback: (0, ds.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, ds.jsx)(Ss.c, {})
            }),
            children: (0, ds.jsx)(ob, {
              selectedTab: Xs,
              noWebGlFallback: ib
            }, null !== (qs = null === (as = vs.current) || void 0 === as ? void 0 : as.mountKey) && void 0 !== qs ? qs : 0)
          })
        })]
      })
    }

    function Jb() {
      const {
        t: ss
      } = (0, vs.H)();
      return (0, ds.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ss((0, db.e)((0, db.d)()))
      })
    }
    const ib = (0, ds.jsx)(Jb, {});
    var Db = qs(1808),
      tb = qs(1812),
      Gb = qs(36418),
      Zb = qs(5876),
      Ub = qs(5236),
      Qb = qs(5334),
      Wb = qs(10728),
      Eb = qs(36420),
      cb = qs(36429),
      Sb = qs(2500),
      pb = qs(6597);

    function Hb(ss) {
      let {
        item: Ms,
        size: qs
      } = ss;
      const {
        image: Ps,
        schematicId: as,
        imageColour: Ys
      } = Ms;
      if (as) return (0, ds.jsx)("div", {
        className: "ShopSchematic",
        style: qs && {
          width: `${qs.width}rem`,
          height: `${qs.height}rem`
        },
        children: (0, ds.jsx)(pb.e, {
          game: {
            schematicId: as
          }
        })
      });
      var bs, vs, Fs;
      if ((0, Sb.f)(Ps)) return qs ? (0, ds.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${qs.width}rem`,
          height: "0",
          minHeight: `${qs.height}rem`
        },
        children: (0, ds.jsx)(Sb.b, {
          itemName: Ps,
          amount: null !== (bs = Ms.amount) && void 0 !== bs ? bs : 0,
          amountFontSize: qs.height / 4 + "rem",
          enchantmentTier: null === (vs = Ms.enchant) || void 0 === vs ? void 0 : vs.tier
        })
      }) : (0, ds.jsx)(Sb.b, {
        itemName: Ps,
        amount: 0,
        enchantmentTier: null === (Fs = Ms.enchant) || void 0 === Fs ? void 0 : Fs.tier
      });
      const zs = Ps.slice(-4);
      return ".jpg" === zs || ".png" === zs ? (0, ds.jsx)(Kb, {
        image: Ps,
        width: null === qs || void 0 === qs ? void 0 : qs.width
      }) : (0, ds.jsx)(gs.c, {
        name: Ps,
        className: "SelectedItemImage",
        style: {
          color: Ys
        }
      })
    }

    function Kb(ss) {
      let {
        image: Ms,
        width: qs
      } = ss;
      const {
        gameNameWithVariation: Ps
      } = (0, oq.h)("connectedGame"), as = Ms.endsWith(".jpg");
      return (0, ds.jsx)("img", {
        className: bs()({
          ShopPixelImage: !as
        }),
        style: void 0 === qs ? void 0 : {
          width: `${as?1.6*qs:qs}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Ns.mc)(Ps)}/${Ms}`,
        alt: Ms,
        draggable: !1
      })
    }
    var nb = qs(2334),
      Ib = qs(36435),
      kb = qs(1519),
      xb = qs(2036),
      Lb = qs(10806),
      Tb = qs(3830),
      lb = qs(3834),
      Ab = qs(36444);
    const fb = [{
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

    function Rb(ss) {
      for (const {
          threshold: Ms,
          suffix: qs
        }
        of fb)
        if (ss >= Ms) {
          const Ps = ss / Ms;
          return Ps >= 100 ? `${Math.floor(Ps)}${qs}` : Ps >= 10 ? `${Ps.toFixed(1).replace(/\.0$/,"")}${qs}` : `${Ps.toFixed(2).replace(/\.?0+$/,"")}${qs}`
        } return String(ss)
    }
    const yb = {
        normal: "0.8em",
        big: "1em"
      },
      Cb = (0, Ps.memo)((function(ss) {
        let {
          item: Ms,
          amount: qs = 0,
          size: Ps = "normal",
          tier: as = null
        } = ss;
        return (0, ds.jsx)("div", {
          className: bs()("SmpSlot", `SmpSlot-${Ps}`),
          children: Ms && (0, ds.jsx)(Sb.b, {
            itemName: Ms,
            amount: qs > 1 ? qs : 0,
            amountFontSize: yb[Ps],
            enchantmentTier: as
          })
        })
      }));

    function eb(ss) {
      let {
        amount: Ms,
        exact: qs = !1,
        className: Ps
      } = ss;
      return (0, ds.jsxs)("span", {
        className: bs()("SmpGold", Ps),
        children: [(0, ds.jsx)("span", {
          className: "SmpCoin",
          children: (0, ds.jsx)(Sb.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), qs ? Ms.toLocaleString("en-US") : Rb(Ms)]
      })
    }

    function hb(ss) {
      let {
        count: Ms = 5,
        grid: qs = !1
      } = ss;
      return (0, ds.jsx)("div", {
        className: qs ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Ms
        }, ((ss, Ms) => (0, ds.jsxs)("div", {
          className: bs()(qs ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, ds.jsx)("div", {
            className: bs()("SmpSlot", qs ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, ds.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, ds.jsx)("b", {}), (0, ds.jsx)("small", {})]
          }), (0, ds.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Ms)))
      })
    }

    function Nb(ss) {
      let {
        title: Ms,
        children: qs
      } = ss;
      return (0, ds.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, ds.jsx)("b", {
          children: Ms
        }), qs && (0, ds.jsx)("small", {
          children: qs
        })]
      })
    }

    function ub(ss) {
      let {
        entry: Ms
      } = ss;
      return (0, ds.jsx)(Nb, {
        title: (0, ds.jsx)(nb.c, {
          text: Ms.item.customTitle
        }),
        children: (0, ds.jsx)(nb.c, {
          text: Ms.item.description
        })
      })
    }

    function Vb(ss) {
      return (0, ds.jsx)(SY.c, {
        ...ss,
        className: bs()("SmpChoice", ss.className),
        reselectable: !0
      })
    }

    function wb() {
      return (0, ds.jsx)("span", {
        className: "SmpLoader",
        children: (0, ds.jsx)(Ss.c, {})
      })
    }

    function rb(ss) {
      let {
        value: Ms,
        onChange: qs,
        min: as = 1,
        max: Ys,
        step: bs = 1,
        label: gs
      } = ss;
      const vs = (0, Ps.useRef)(null),
        Fs = (0, Ps.useRef)(Ms);
      Fs.current = Ms;
      const [zs, Xs] = (0, Ps.useState)(null), os = ss => Math.max(as, Math.min(Ys, Math.floor(ss))), Bs = ss => {
        const Ms = Fs.current,
          Ps = "function" === typeof bs ? bs(Ms, ss) : bs,
          as = os(Ms + Ps * ss);
        Fs.current = as, qs(as)
      };
      (0, Ps.useEffect)((() => {
        if (null === zs) return;
        let ss;
        const Ms = () => {
            Xs(null)
          },
          qs = setTimeout((() => {
            ss = setInterval((() => {
              Bs(zs);
              const ss = Fs.current;
              (zs > 0 ? ss >= Ys : ss <= as) && Ms()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Ms), window.addEventListener("pointercancel", Ms), window.addEventListener("blur", Ms), () => {
          clearTimeout(qs), clearInterval(ss), window.removeEventListener("pointerup", Ms), window.removeEventListener("pointercancel", Ms), window.removeEventListener("blur", Ms)
        }
      }), [zs]), (0, Ps.useEffect)((() => {
        const ss = vs.current;
        ss && document.activeElement !== ss && ss.value !== String(Ms) && (ss.value = String(Ms))
      }), [Ms]), (0, Ps.useEffect)((() => {
        const ss = vs.current;
        if (!ss) return;
        const Ms = () => {
          ss.value = String(Fs.current)
        };
        return ss.addEventListener("blur", Ms), () => {
          ss.removeEventListener("blur", Ms)
        }
      }), []);
      const Os = ss => (0, ds.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ss>0?"More":"Less"} ${gs}`,
        disabled: ss > 0 ? Ms >= Ys : Ms <= as,
        onPointerDown: Ms => {
          0 === Ms.button && (Bs(ss), Xs(ss))
        },
        onKeyDown: Ms => {
          "Enter" !== Ms.key && " " !== Ms.key || Bs(ss)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        children: ss > 0 ? "+" : "\u2212"
      });
      return (0, ds.jsxs)("div", {
        className: "SmpStepper",
        children: [Os(-1), (0, ds.jsx)(cs.e, {
          className: "SmpStepperInput",
          domRef: vs,
          defaultValue: String(Ms),
          ariaLabel: gs,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ss => {
            const Ms = ss.replace(/[^\d]/g, "");
            vs.current && Ms !== ss && (vs.current.value = Ms), "" !== Ms && qs(os(Number(Ms)))
          }
        }), Os(1)]
      })
    }

    function jb(ss) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ss))) - 1))
    }
    var mb = qs(36453),
      sg = qs(789);
    const Mg = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    sg.v, Ns.ed.length;
    new Map;
    var qg = qs(5124);

    function Pg(ss, Ms) {
      var qs;
      return Ms && (null === (qs = ss[Ms]) || void 0 === qs ? void 0 : qs.smp) || null
    }

    function ag(ss, Ms) {
      const qs = [];
      for (const as of(0, Ab.n)(ss)) {
        var Ps;
        const Ys = ss[as];
        (null === (Ps = Ys.smp) || void 0 === Ps ? void 0 : Ps.kind) === Ms && qs.push({
          key: as,
          item: Ys,
          meta: Ys.smp
        })
      }
      return qs
    }

    function Yg(ss, Ms) {
      var qs;
      return null !== (qs = ag(ss, Ms)[0]) && void 0 !== qs ? qs : null
    }
    const bg = "50% 0% 50% 0%",
      gg = [{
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

    function vg(ss) {
      const Ms = ss - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: qs,
          suffix: Ps
        }
        of gg)
        if (Ms >= qs) return `${Math.floor(Ms/qs)}${Ps}`;
      return "<1s"
    }

    function Fg(ss) {
      const Ms = ss.map(Wb.h),
        qs = [];
      return Ms.forEach(((ss, Ps) => {
        const as = function(ss) {
            const Ms = ss.match(/\d+/);
            return Ms ? Number(Ms[0]) : 0
          }(ss),
          Ys = Ps === Ms.length - 1;
        (Ys || 1 === as || 10 === as || 100 === as) && qs.push({
          label: ss,
          quantity: as,
          isAll: Ys
        })
      })), qs
    }
    let zg = null;

    function Xg(ss, Ms) {
      const qs = Ms.trim().toLowerCase();
      if (!qs) return [];
      const Ps = ss => {
          if (ss === qs) return 0;
          if (ss.startsWith(qs)) return 1;
          const Ms = ss.indexOf(qs);
          return -1 === Ms ? -1 : 2 + Ms
        },
        as = [];
      for (const gs of ss) {
        const ss = [Ps(gs.lowerLabel), Ps(gs.lowerName)].filter((ss => -1 !== ss));
        ss.length && as.push({
          item: gs,
          rank: Math.min(...ss)
        })
      }
      if (as.length > 0) return as.sort(((ss, Ms) => ss.rank - Ms.rank)).map((ss => ss.item));
      const Ys = [...qs],
        bs = ss => {
          let Ms = 0;
          for (const qs of Ys) {
            if (Ms = ss.indexOf(qs, Ms), -1 === Ms) return !1;
            Ms++
          }
          return !0
        };
      return ss.filter((ss => bs(ss.lowerLabel) || bs(ss.lowerName)))
    }

    function dg(ss, Ms) {
      var qs;
      return null !== (qs = null === ss || void 0 === ss ? void 0 : ss[Ms]) && void 0 !== qs ? qs : Ms
    }

    function og(ss, Ms) {
      const qs = ss.userInput;
      return void 0 !== Ms && "dropdown" === (null === qs || void 0 === qs ? void 0 : qs.type) && qs.dropdownOptions.map(Wb.h).includes(Ms) ? Ms : function(ss) {
        const Ms = ss.userInput;
        if ("dropdown" !== (null === Ms || void 0 === Ms ? void 0 : Ms.type) || 0 === Ms.dropdownOptions.length) return null;
        const qs = Ms.dropdownOptions.map(Wb.h);
        return Ms.initialValue && qs.includes(Ms.initialValue) ? Ms.initialValue : qs[qs.length - 1]
      }(ss)
    }

    function Bg(ss) {
      return void 0 === ss ? "" : JSON.stringify(ss)
    }
    const Og = (0, Ps.createContext)(null);

    function Jg() {
      return (0, Ps.useContext)(Og)
    }
    var ig = qs(4200);
    const Dg = (0, Ps.memo)((function(ss) {
        let {
          name: Ms,
          label: qs,
          onPick: Ps
        } = ss;
        return (0, ds.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: qs,
          onClick: () => {
            Ps(Ms)
          },
          children: [(0, ds.jsx)(Cb, {
            item: Ms,
            size: "big"
          }), (0, ds.jsx)("span", {
            children: qs
          })]
        })
      })),
      tg = (0, Ps.memo)((function(ss) {
        let {
          items: Ms,
          query: qs,
          onPick: as
        } = ss;
        const {
          t: Ys
        } = (0, vs.H)(), [bs, gs] = (0, Ps.useState)(new Set), Fs = (0, Ps.useMemo)((() => function(ss) {
          const Ms = new Map;
          for (const qs of ss) {
            let ss = Ms.get(qs.category);
            ss || (ss = [], Ms.set(qs.category, ss)), ss.push(qs)
          }
          return [...Mg, "other"].filter((ss => Ms.has(ss))).map((ss => ({
            category: ss,
            items: Ms.get(ss)
          })))
        }(Ms)), [Ms]), zs = (0, Ps.useMemo)((() => Xg(Ms, qs).slice(0, 60)), [Ms, qs]);
        return qs.trim() ? 0 === zs.length ? (0, ds.jsx)(Nb, {
          title: Ys("smpShop:noItemsFound", {
            query: qs.trim()
          }),
          children: Ys("smpShop:tryShorterName")
        }) : (0, ds.jsx)(ig.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: bg,
          observerUpdateDeps: [qs],
          children: zs.map((ss => (0, ds.jsx)(Dg, {
            name: ss.name,
            label: ss.label,
            onPick: as
          }, ss.name)))
        }) : (0, ds.jsx)(ds.Fragment, {
          children: Fs.map((ss => {
            let {
              category: Ms,
              items: qs
            } = ss;
            const Ps = bs.has(Ms) || qs.length <= 48,
              vs = Ps ? qs : qs.slice(0, 48);
            return (0, ds.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, ds.jsxs)("h4", {
                children: [Ys("other" === Ms ? "smpShop:otherItems" : `creativeInventory:${Ms}`), !Ps && (0, ds.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    gs(new Set([...bs, Ms]))
                  },
                  children: Ys("smpShop:showAll", {
                    count: qs.length
                  })
                })]
              }), (0, ds.jsx)(ig.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: bg,
                observerUpdateDeps: [Ps],
                children: vs.map((ss => (0, ds.jsx)(Dg, {
                  name: ss.name,
                  label: ss.label,
                  onPick: as
                }, ss.name)))
              })]
            }, Ms)
          }))
        })
      }));

    function Gg(ss, Ms) {
      const {
        searched: qs,
        shown: as,
        searchFor: Ys,
        loading: bs
      } = function(ss, Ms) {
        var qs;
        const as = Jg(),
          [Ys, bs] = (0, Ps.useState)(void 0),
          gs = (0, Ps.useRef)(void 0),
          vs = (0, Ps.useRef)(0),
          Fs = (0, Ps.useRef)(void 0),
          zs = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.meta.item) && void 0 !== qs ? qs : null,
          Xs = !!ss && as.isPending(ss.key);
        (0, Ps.useEffect)((() => {
          if (!ss || Xs || !Ms || void 0 === Ys || Ys === zs) return;
          const qs = Ys === gs.current && as.gaveUpAt(ss.key) > vs.current && Fs.current !== Ys;
          (Ys !== gs.current || qs) && as.act(ss.key, null !== Ys && void 0 !== Ys ? Ys : "*", qs) && (qs && (Fs.current = Ys), gs.current = Ys, vs.current = Date.now())
        }), [ss, Xs, Ms, Ys, zs, as]);
        const ds = (0, Ps.useCallback)((ss => {
            gs.current = void 0, Fs.current = void 0, bs(ss)
          }), []),
          os = void 0 !== Ys && Ys !== zs && (Xs || gs.current !== Ys);
        return {
          searched: zs,
          shown: os ? Ys : zs,
          searchFor: ds,
          loading: os || Xs || null !== zs && !Ms
        }
      }(ss, Ms), gs = (0, Ps.useMemo)((() => function() {
        var ss;
        let Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const as = `${(0,qg.i)()}\x1f${Ms.join("\x1e")}\x1f${qs.join("\x1e")}\x1f${JSON.stringify(Ps)}`;
        if ((null === (ss = zg) || void 0 === ss ? void 0 : ss.key) === as) return zg.items;
        const Ys = new Set(qs),
          bs = new Set,
          gs = [],
          vs = (ss, Ms) => {
            var qs;
            if (!ss || bs.has(ss) || Ys.has(ss)) return;
            bs.add(ss);
            const as = null !== (qs = Ps[ss]) && void 0 !== qs ? qs : ss;
            gs.push({
              name: ss,
              label: as,
              lowerLabel: as.toLowerCase(),
              lowerName: ss.toLowerCase(),
              category: Ms
            })
          };
        for (const zs of (0, mb.creativeItemIds)()) {
          var Fs;
          (0, mb.itemIsDisabled)(zs, !0, !0, !1) || (0, mb.showOnlyInCreativeSearch)(zs) || vs((0, qg.g)(zs), null !== (Fs = (0, mb.creativeCategoryOf)(zs)) && void 0 !== Fs ? Fs : "other")
        }
        for (const zs of Ms) vs(zs, "other");
        return zg = {
          key: as,
          items: gs
        }, gs
      }(null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names)), [null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names]), [vs, Fs] = (0, Ps.useState)(""), [zs, Xs] = (0, Ps.useState)(0), [ds, os] = (0, Ps.useState)("recent"), Bs = (0, Ps.useCallback)((ss => {
        Fs(""), Xs((ss => ss + 1)), Ys(ss)
      }), [Ys]), Os = "browse" === ds || "" !== vs.trim();
      return {
        searched: qs,
        shown: as,
        searchFor: Ys,
        loading: bs,
        catalogue: gs,
        names: null === ss || void 0 === ss ? void 0 : ss.meta.names,
        query: vs,
        setQuery: Fs,
        searchBoxKey: zs,
        pickItem: Bs,
        setView: os,
        browsing: Os
      }
    }

    function Zg(ss) {
      let {
        browser: Ms,
        children: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)(), as = Jg();
      return (0, ds.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, ds.jsx)("div", {
          className: "SmpSearch",
          children: (0, ds.jsx)(cs.e, {
            className: "SmpSearchInput",
            placeholderText: Ps("smpShop:searchPlaceholder"),
            defaultValue: Ms.query,
            onValueChange: ss => {
              Ms.setQuery(ss), Ms.searched && ss.trim() && Ms.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ss = Xg(Ms.catalogue, Ms.query)[0];
              ss ? Ms.pickItem(ss.name) : Ms.query.trim() && as.notify(Ps("smpShop:noItemsFound", {
                query: Ms.query.trim()
              }))
            }
          }, Ms.searchBoxKey)
        }), qs]
      })
    }

    function Ug(ss) {
      let {
        browser: Ms,
        recentLabel: qs,
        children: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)();
      return (0, ds.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, ds.jsx)(Vb, {
          options: [{
            value: "recent",
            label: qs
          }, {
            value: "browse",
            label: as("smpShop:browseItems")
          }],
          value: Ms.browsing ? "browse" : "recent",
          onChange: Ms.setView,
          ariaLabel: as("smpShop:show")
        }), !Ms.browsing && Ps]
      })
    }

    function Qg(ss) {
      let {
        item: Ms,
        names: qs,
        summary: Ps,
        onBack: as,
        children: Ys
      } = ss;
      const {
        t: bs
      } = (0, vs.H)();
      return (0, ds.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, ds.jsx)(zs.b, {
          className: "SmpBackButton",
          onClick: as,
          children: bs("general:back")
        }), (0, ds.jsx)(Cb, {
          item: Ms,
          size: "big"
        }), (0, ds.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, ds.jsx)("b", {
            children: dg(qs, Ms)
          }), Ps && (0, ds.jsx)("small", {
            children: Ps
          })]
        }), Ys]
      })
    }

    function Wg(ss) {
      let {
        browser: Ms,
        className: qs,
        action: Ps,
        above: as,
        list: Ys,
        summary: gs,
        recentLabel: vs,
        listControls: Fs,
        onBack: zs
      } = ss;
      return (0, ds.jsxs)("div", {
        className: bs()("SmpScreen", qs),
        children: [(0, ds.jsx)(Zg, {
          browser: Ms,
          children: Ps
        }), Ms.shown && (0, ds.jsx)(Qg, {
          item: Ms.shown,
          names: Ms.names,
          summary: !Ms.loading && gs,
          onBack: () => {
            null === zs || void 0 === zs || zs(), Ms.searchFor(null)
          },
          children: Fs
        }), as, Ms.shown ? Ys : (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(Ug, {
            browser: Ms,
            recentLabel: vs,
            children: Fs
          }), Ms.browsing ? (0, ds.jsx)(tg, {
            items: Ms.catalogue,
            query: Ms.query,
            onPick: Ms.pickItem
          }) : Ys]
        })]
      })
    }

    function Eg(ss, Ms) {
      const qs = ss.map((ss => {
        let {
          meta: Ms
        } = ss;
        return Ms.pricePerItem
      }));
      return "min" === Ms ? Math.min(...qs) : Math.max(...qs)
    }
    var cg = qs(8289);
    const Sg = (0, Ps.memo)((function(ss) {
      var Ms;
      const {
        t: qs
      } = (0, vs.H)(), Ps = null === ss.seller, as = ss.quantity * ss.pricePerItem;
      return (0, ds.jsxs)("div", {
        className: ss.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, ds.jsx)(Cb, {
          item: ss.item,
          amount: ss.quantity,
          size: ss.grid ? "big" : "normal",
          tier: ss.tier
        }), (0, ds.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ds.jsx)("b", {
            children: (0, ds.jsx)(nb.c, {
              text: null !== (Ms = ss.title) && void 0 !== Ms ? Ms : `${ss.quantity}x ${ss.item}`
            })
          }), (0, ds.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, ds.jsx)("span", {
              children: Ps ? qs("smpShop:you") : (0, ds.jsx)(nb.c, {
                text: [{
                  entityName: ss.seller
                }]
              })
            }), (0, ds.jsx)("span", {
              children: qs("smpShop:timeLeft", {
                time: vg(ss.expiresAt)
              })
            })]
          })]
        }), (0, ds.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, ds.jsx)(eb, {
            amount: ss.pricePerItem
          }), (0, ds.jsx)("small", {
            children: qs("smpShop:each")
          })]
        }), (0, ds.jsx)(zs.c, {
          className: "SmpBuyButton",
          disabled: Ps || !ss.canAfford && !ss.busy,
          loading: ss.busy,
          onClick: () => {
            ss.onBuy(ss.itemKey)
          },
          children: Ps ? qs("smpShop:yours") : (0, ds.jsx)(eb, {
            amount: as
          })
        })]
      })
    }));

    function pg(ss) {
      let {
        view: Ms,
        onChange: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return (0, ds.jsx)(SY.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Ps("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, ds.jsx)(gs.c, {
            name: "list"
          }),
          ariaLabel: Ps("smpShop:listView")
        }, {
          value: "grid",
          label: (0, ds.jsx)(gs.c, {
            name: "grid-2"
          }),
          ariaLabel: Ps("smpShop:gridView")
        }],
        value: Ms,
        onChange: qs
      })
    }

    function Hg(ss) {
      let {
        entries: Ms,
        view: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)(), as = Jg(), Ys = "grid" === qs;
      return (0, ds.jsxs)(ds.Fragment, {
        children: [!Ys && (0, ds.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, ds.jsx)("span", {}), (0, ds.jsx)("span", {
            children: Ps("smpShop:columnItem")
          }), (0, ds.jsx)("span", {
            children: Ps("smpShop:columnPriceEach")
          }), (0, ds.jsx)("span", {
            children: Ps("smpShop:columnTotal")
          })]
        }), (0, ds.jsx)(ig.c, {
          lazyLoadedClassName: Ys ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: bg,
          observerUpdateDeps: [Ms.length],
          children: Ms.map((ss => {
            var Ms, qs;
            let {
              key: Ps,
              item: bs,
              meta: gs
            } = ss;
            const vs = gs.quantity * gs.pricePerItem;
            return (0, ds.jsx)(Sg, {
              itemKey: Ps,
              item: gs.item,
              title: bs.customTitle,
              quantity: gs.quantity,
              pricePerItem: gs.pricePerItem,
              seller: gs.seller,
              expiresAt: gs.expiresAt,
              tier: null !== (Ms = null === (qs = bs.enchant) || void 0 === qs ? void 0 : qs.tier) && void 0 !== Ms ? Ms : null,
              busy: as.isPending(Ps) || null !== gs.seller && !1 === bs.canBuy,
              canAfford: as.canAfford(bs, vs),
              grid: Ys,
              onBuy: as.act
            }, Ps)
          }))
        }, qs)]
      })
    }
    const Kg = [1, 10, 100],
      ng = [1, 10, 100, 999];

    function Ig(ss) {
      var Ms, qs, as, Ys, Fs, Xs, os, Bs, Os, is;
      const {
        t: Ds
      } = (0, vs.H)(), ts = Jg(), {
        creator: Gs,
        mode: Zs
      } = ss, [Us, Qs] = (0, Ps.useState)(null !== (Ms = null === Gs || void 0 === Gs ? void 0 : Gs.meta.item) && void 0 !== Ms ? Ms : null), [Ws, Es] = (0, Ps.useState)(1), [Ss, ps] = (0, Ps.useState)(0), [Hs, Ks] = (0, Ps.useState)(""), [ns, Is] = (0, Ps.useState)(0), ks = (0, Ps.useRef)(Us), xs = (0, Ps.useRef)(!1), [Ls, Ts] = (0, Ps.useState)(!1), ls = null !== (qs = null === Gs || void 0 === Gs ? void 0 : Gs.meta.item) && void 0 !== qs ? qs : null, As = null !== (as = null === Gs || void 0 === Gs ? void 0 : Gs.meta.owned) && void 0 !== as ? as : 0;
      (0, Ps.useEffect)((() => {
        ss.searching || null === ls || ls === ks.current || (ks.current = ls, xs.current = !1, Qs(ls), ps(0), Es("list" === Zs ? Math.max(1, As) : 1))
      }), [ls, ss.searching]);
      const fs = !!Gs && !!Us && Gs.meta.item === Us,
        Rs = fs ? Gs.meta.owned : null !== (Ys = null === (Fs = ss.inventory) || void 0 === Fs || null === (Xs = Fs.find((ss => ss.item === Us))) || void 0 === Xs ? void 0 : Xs.quantity) && void 0 !== Ys ? Ys : 0,
        ys = "list" === Zs ? Math.max(1, Rs) : 45954,
        Cs = null !== (os = ss.prices[0]) && void 0 !== os ? os : null,
        es = ss.prices.length ? Math.round(ss.prices.reduce(((ss, Ms) => ss + Ms), 0) / ss.prices.length) : null,
        hs = null === (Bs = ss.inventory) || void 0 === Bs || null === (Os = Bs.find((ss => ss.item === Us))) || void 0 === Os ? void 0 : Os.sellPrice;
      (0, Ps.useEffect)((() => {
        var ss;
        fs && (Es((ss => "list" === Zs ? Math.min(Math.max(1, ss), Math.max(1, Rs)) : ss)), xs.current || ps(null !== (ss = null !== Cs && void 0 !== Cs ? Cs : es) && void 0 !== ss ? ss : Math.max(1, null !== hs && void 0 !== hs ? hs : 1)))
      }), [fs, Rs, Us, Cs, es]);
      const Ns = ss => {
          xs.current = !0, ps(ss)
        },
        us = Ms => {
          var qs, Ps, as;
          ks.current = Ms, xs.current = !1, Ts(!1), Ks(""), Is((ss => ss + 1)), Qs(Ms), ps(0), Es("list" === Zs && null !== (qs = null === (Ps = ss.inventory) || void 0 === Ps || null === (as = Ps.find((ss => ss.item === Ms))) || void 0 === as ? void 0 : as.quantity) && void 0 !== qs ? qs : 1), (null === Gs || void 0 === Gs ? void 0 : Gs.meta.item) !== Ms && ss.onPickItem(Ms)
        },
        Vs = Ws * Ss,
        ws = "list" === Zs && null !== Gs && void 0 !== Gs && Gs.meta.fee ? function(ss, Ms) {
          const qs = Math.max(0, Ms - ss.taxFreeAllowance);
          return Math.ceil(Math.round(qs * ss.rate * 1e6) / 1e6)
        }(Gs.meta.fee, Vs) : 0,
        rs = !!Gs && ts.isPending(Gs.key),
        ms = fs && !ss.searching && Ws >= 1 && Ss >= 1 && ("order" === Zs || Rs >= Ws) && !rs,
        sM = !!Us && !fs && !ss.searching && Ws >= 1 && Ss >= 1,
        MM = () => {
          ms ? ts.act(Gs.key, `${Ws}|${Ss}`) : sM && (ss.onPickItem(Us), Ts(!0))
        };
      (0, Ps.useEffect)((() => {
        Ls && fs && !ss.searching && (Ts(!1), MM())
      }), [Ls, fs, ss.searching]);
      const qM = !!Us && !fs && (ss.searching || Ls),
        PM = Us ? dg(ss.names, Us) : "",
        aM = (0, Ps.useMemo)((() => Xg(ss.catalogue, Hs).slice(0, 8)), [ss.catalogue, Hs]),
        YM = ("list" === Zs ? Kg.filter((ss => ss < Rs)) : ng).map((ss => ({
          value: ss,
          label: String(ss)
        })));
      "list" === Zs && Rs > 0 && YM.push({
        value: Rs,
        label: Ds("smpShop:all", {
          count: Rs
        })
      });
      const bM = [];
      return null !== Cs && (Cs > 1 && bM.push({
        value: Cs - 1,
        label: Ds("smpShop:undercut", {
          price: Rb(Cs - 1)
        })
      }), bM.push({
        value: Cs,
        label: Ds("smpShop:lowest", {
          price: Rb(Cs)
        })
      })), null !== es && es !== Cs && bM.push({
        value: es,
        label: Ds("smpShop:average", {
          price: Rb(es)
        })
      }), (0, ds.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, ds.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, ds.jsx)("b", {
            children: Ds("list" === Zs ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, ds.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Ds("smpShop:close"),
            onClick: ss.onClose,
            children: (0, ds.jsx)(gs.c, {
              name: "xmark"
            })
          })]
        }), "list" === Zs && (0, ds.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (is = ss.inventory) && void 0 !== is && is.length ? ss.inventory.map((ss => {
            let {
              item: Ms,
              quantity: qs
            } = ss;
            return (0, ds.jsx)("button", {
              type: "button",
              title: Ms,
              className: bs()("SmpPickerSlot", {
                SmpPickerSlotOn: Ms === Us
              }),
              onClick: () => {
                us(Ms)
              },
              children: (0, ds.jsx)(Cb, {
                item: Ms,
                amount: qs
              })
            }, Ms)
          })) : (0, ds.jsx)("span", {
            className: "SmpMuted",
            children: Ds("smpShop:nothingToList")
          })
        }), ("list" === Zs || !Us) && (0, ds.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, ds.jsx)(cs.e, {
            className: "SmpSearchInput",
            placeholderText: Ds("list" === Zs ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Hs,
            onValueChange: Ks,
            blurOnEnter: !0,
            onEnter: () => {
              aM[0] && us(aM[0].name)
            }
          }, ns), aM.length > 0 && (0, ds.jsx)("div", {
            className: "SmpPicker",
            children: aM.map((ss => {
              let {
                name: Ms
              } = ss;
              return (0, ds.jsx)("button", {
                type: "button",
                title: Ms,
                className: bs()("SmpPickerSlot", {
                  SmpPickerSlotOn: Ms === Us
                }),
                onClick: () => {
                  us(Ms)
                },
                children: (0, ds.jsx)(Cb, {
                  item: Ms
                })
              }, Ms)
            }))
          })]
        }), Us && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsxs)("div", {
            className: "SmpPickedName",
            children: [PM, qM && (0, ds.jsx)(wb, {})]
          }), (0, ds.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, ds.jsxs)("div", {
              className: "SmpField",
              children: [(0, ds.jsxs)("span", {
                children: [Ds("smpShop:quantity"), "list" === Zs && fs && (0, ds.jsx)("small", {
                  children: Ds("smpShop:youHave", {
                    count: Rs
                  })
                })]
              }), (0, ds.jsx)(rb, {
                value: Ws,
                onChange: Es,
                max: ys,
                label: Ds("smpShop:quantity")
              }), (0, ds.jsx)(Vb, {
                options: YM,
                value: Ws,
                onChange: Es,
                ariaLabel: Ds("smpShop:quantity")
              })]
            }), (0, ds.jsxs)("div", {
              className: "SmpField",
              children: [(0, ds.jsx)("span", {
                children: Ds("smpShop:pricePerItem")
              }), (0, ds.jsx)(rb, {
                value: Math.max(1, Ss),
                onChange: Ns,
                max: 9999999,
                step: jb,
                label: Ds("smpShop:pricePerItem")
              }), (0, ds.jsx)(Vb, {
                options: bM,
                value: Ss,
                onChange: Ns,
                ariaLabel: Ds("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Zs && (0, ds.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, ds.jsxs)("span", {
              children: [Ds("smpShop:youGet"), " ", (0, ds.jsx)(eb, {
                amount: Math.max(0, Vs - ws),
                exact: !0
              })]
            }), (0, ds.jsx)("small", {
              children: ws > 0 ? Ds("smpShop:listingFee", {
                fee: ws.toLocaleString("en-US")
              }) : Ds("smpShop:listingRules")
            })]
          }), (0, ds.jsx)(zs.p, {
            className: "SmpSubmit",
            disabled: !ms && !sM && !rs,
            loading: rs || qM || fs && ss.searching,
            onClick: MM,
            children: "list" === Zs ? Ds("smpShop:listButton", {
              count: Ws,
              item: PM
            }) : (0, ds.jsxs)(ds.Fragment, {
              children: [Ds("smpShop:orderButton", {
                count: Ws,
                item: PM
              }), " ", Ss >= 1 && (0, ds.jsx)(eb, {
                amount: Vs
              })]
            })
          })]
        })]
      })
    }

    function kg() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), qs = Jg(), as = null === (ss = qs.shopInfo[qs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Ys = Yg(as, "search"), bs = Yg(as, "creator"), gs = ag(as, "enchantedCreator"), Fs = ag(as, "listing"), Xs = Yg(as, "empty"), os = Gg(Ys, Fs.length > 0 || null !== Xs), {
        searched: Bs,
        shown: Os,
        loading: is
      } = os, [Ds, ts] = (0, Ps.useState)(!1), [Gs, Zs] = function() {
        const [ss, Ms] = (0, cg.d)("smpMarketView", "list");
        return ["grid" === ss ? "grid" : "list", Ms]
      }(), Us = "grid" === Gs, Qs = (0, Ps.useMemo)((() => Fs.filter((ss => {
        let {
          meta: Ms
        } = ss;
        return null !== Ms.seller && Ms.item === Bs
      })).map((ss => {
        let {
          meta: Ms
        } = ss;
        return Ms.pricePerItem
      })).sort(((ss, Ms) => ss - Ms))), [Fs, Bs]), Ws = (0, Ps.useMemo)((() => {
        const ss = new Set(os.catalogue.map((ss => {
          let {
            name: Ms
          } = ss;
          return Ms
        })));
        return function(ss) {
          for (const Ms in ss)
            if ("sell" === ss[Ms].smp) return ag(ss[Ms].items, "sell").filter((ss => {
              let {
                item: Ms
              } = ss;
              return !Ms.enchant
            })).map((ss => {
              let {
                meta: Ms
              } = ss;
              return {
                item: Ms.item,
                quantity: Ms.quantity,
                sellPrice: Ms.pricePerItem
              }
            }));
          return []
        }(qs.shopInfo).filter((Ms => {
          let {
            item: qs
          } = Ms;
          return ss.has(qs)
        }))
      }), [qs.shopInfo, os.catalogue]);
      return (0, ds.jsx)(Wg, {
        browser: os,
        className: "SmpMarketTab",
        recentLabel: Ms("smpShop:recentlyListed"),
        action: (0, ds.jsx)(zs.p, {
          className: "SmpSellButton",
          onClick: () => {
            ts((ss => !ss))
          },
          children: Ms("smpShop:sell")
        }),
        above: Ds && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(Ig, {
            mode: "list",
            creator: bs,
            inventory: Ws,
            catalogue: os.catalogue,
            names: os.names,
            searching: is,
            prices: Qs,
            onPickItem: os.searchFor,
            onClose: () => {
              ts(!1)
            }
          }), gs.length > 0 && (0, ds.jsx)(xg, {
            entries: gs
          })]
        }),
        listControls: (0, ds.jsx)(pg, {
          view: Gs,
          onChange: Zs
        }),
        summary: Os && (Fs.length > 0 ? Ms(1 === Fs.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Fs.length,
          price: Rb(Eg(Fs, "min"))
        }) : Ms("smpShop:noOneSelling", {
          item: dg(os.names, Os)
        })),
        list: is ? (0, ds.jsx)(hb, {
          grid: Us
        }) : Fs.length > 0 ? (0, ds.jsx)(Hg, {
          entries: Fs,
          view: Gs
        }) : Xs ? (0, ds.jsx)(ub, {
          entry: Xs
        }) : (0, ds.jsx)(hb, {
          count: 3,
          grid: Us
        })
      })
    }

    function xg(ss) {
      let {
        entries: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), as = Jg(), [Ys, bs] = (0, Ps.useState)({});
      return (0, ds.jsx)("div", {
        className: "SmpList",
        children: Ms.map((ss => {
          var Ms, Ps, gs;
          let {
            key: vs,
            item: Fs,
            meta: Xs
          } = ss;
          const os = null !== (Ms = Ys[vs]) && void 0 !== Ms ? Ms : 1;
          return (0, ds.jsxs)("div", {
            className: "SmpRow",
            children: [(0, ds.jsx)(Cb, {
              item: Xs.item,
              amount: Xs.quantity,
              tier: null !== (Ps = null === (gs = Fs.enchant) || void 0 === gs ? void 0 : gs.tier) && void 0 !== Ps ? Ps : null
            }), (0, ds.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, ds.jsx)("b", {
                children: (0, ds.jsx)(nb.c, {
                  text: Fs.customTitle
                })
              }), (0, ds.jsx)("small", {
                children: qs("smpShop:enchantedListing")
              })]
            }), (0, ds.jsx)(rb, {
              value: os,
              onChange: ss => {
                bs({
                  ...Ys,
                  [vs]: ss
                })
              },
              max: 9999999,
              step: jb,
              label: qs("smpShop:pricePerItem")
            }), (0, ds.jsxs)(zs.p, {
              loading: as.isPending(vs),
              onClick: () => {
                as.act(vs, String(os))
              },
              children: [qs("smpShop:list"), " ", (0, ds.jsx)(eb, {
                amount: os
              })]
            })]
          }, vs)
        }))
      })
    }
    const Lg = (0, Ps.memo)((function(ss) {
      let {
        itemKey: Ms,
        item: qs,
        quantity: Ps,
        pricePerItem: as,
        tier: Ys,
        selected: gs,
        onSelect: vs
      } = ss;
      return (0, ds.jsxs)("button", {
        type: "button",
        className: bs()("SmpInventorySlot", {
          SmpInventorySlotOn: gs
        }),
        title: qs,
        onClick: () => {
          vs(Ms)
        },
        children: [(0, ds.jsx)(Cb, {
          item: qs,
          amount: Ps,
          tier: Ys
        }), (0, ds.jsx)(eb, {
          amount: as
        })]
      })
    }));

    function Tg() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), qs = Jg(), as = null === (ss = qs.shopInfo[qs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Ys = ag(as, "sell"), gs = Yg(as, "empty"), [Fs, zs] = (0, Ps.useState)(null), [Xs, os] = (0, Ps.useState)({}), Bs = Ys.find((ss => {
        let {
          key: Ms
        } = ss;
        return Ms === Fs
      }));
      return 0 === Ys.length ? (0, ds.jsx)("div", {
        className: "SmpScreen",
        children: (0, ds.jsx)(Nb, {
          title: gs ? (0, ds.jsx)(nb.c, {
            text: gs.item.customTitle
          }) : Ms("smpShop:nothingToSell"),
          children: gs && (0, ds.jsx)(nb.c, {
            text: gs.item.description
          })
        })
      }) : (0, ds.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, ds.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Ys.map((ss => {
            var Ms, qs;
            let {
              key: Ps,
              item: as,
              meta: Ys
            } = ss;
            return (0, ds.jsx)(Lg, {
              itemKey: Ps,
              item: Ys.item,
              quantity: Ys.quantity,
              pricePerItem: Ys.pricePerItem,
              tier: null !== (Ms = null === (qs = as.enchant) || void 0 === qs ? void 0 : qs.tier) && void 0 !== Ms ? Ms : null,
              selected: Ps === Fs,
              onSelect: zs
            }, Ps)
          }))
        }), (0, ds.jsx)("div", {
          className: bs()("SmpSellBar", {
            SmpSellBarIdle: !Bs
          }),
          children: Bs ? (0, ds.jsx)(lg, {
            entry: Bs,
            choice: og(Bs.item, Xs[Bs.key]),
            onChoose: ss => {
              os({
                ...Xs,
                [Bs.key]: ss
              })
            }
          }) : (0, ds.jsx)("span", {
            className: "SmpMuted",
            children: Ms("smpShop:tapToSell")
          })
        })]
      })
    }

    function lg(ss) {
      var Ms, qs, Ps, as;
      let {
        entry: Ys,
        choice: bs,
        onChoose: gs
      } = ss;
      const {
        t: Fs
      } = (0, vs.H)(), Xs = Jg(), {
        key: os,
        item: Bs,
        meta: Os
      } = Ys, is = Fg("dropdown" === (null === (Ms = Bs.userInput) || void 0 === Ms ? void 0 : Ms.type) ? Bs.userInput.dropdownOptions : []), Ds = null === bs ? 0 : -(0, Wb.e)(Bs, bs);
      return (0, ds.jsxs)(ds.Fragment, {
        children: [(0, ds.jsx)(Cb, {
          item: Os.item,
          amount: Os.quantity,
          tier: null !== (qs = null === (Ps = Bs.enchant) || void 0 === Ps ? void 0 : Ps.tier) && void 0 !== qs ? qs : null
        }), (0, ds.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ds.jsx)("b", {
            children: (0, ds.jsx)(nb.c, {
              text: null !== (as = Bs.customTitle) && void 0 !== as ? as : Os.item
            })
          }), (0, ds.jsx)("small", {
            children: Fs("smpShop:sellEach", {
              count: Os.quantity
            })
          })]
        }), (0, ds.jsx)(Vb, {
          options: is.map((ss => {
            let {
              label: Ms,
              quantity: qs,
              isAll: Ps
            } = ss;
            return {
              value: Ms,
              label: Ps ? Fs("smpShop:all", {
                count: qs
              }) : String(qs)
            }
          })),
          value: bs,
          onChange: gs,
          ariaLabel: Fs("smpShop:quantity")
        }), (0, ds.jsxs)(zs.p, {
          loading: Xs.isPending(os),
          disabled: null === bs,
          onClick: () => {
            Xs.act(os, bs)
          },
          children: [Fs("smpShop:sellButton"), " ", (0, ds.jsx)(eb, {
            amount: Ds
          })]
        })]
      })
    }
    var Ag = qs(3513),
      fg = qs(2522),
      Rg = qs(2453),
      yg = qs(3396);

    function Cg(ss) {
      let {
        count: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), Ps = (0, ts.b)().userContext.getPlayerRanks().includes(us.e.rank), as = (0, Rg.g)(), Ys = Ps ? Ag.g : Ag.d;
      return (0, ds.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [qs(Ms > Ys ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Ms,
          limit: Ys
        }), !Ps && as && (0, ds.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, yg.p)("smpListings", "hyperLimit")
          },
          children: [(0, ds.jsx)(fg.b, {}), " ", qs("smpShop:hyperRankUpTo", {
            count: Ag.g
          })]
        })]
      })
    }

    function eg() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), qs = Jg(), Ps = null === (ss = qs.shopInfo[qs.categoryKey]) || void 0 === ss ? void 0 : ss.items, as = ag(Ps, "collect"), Ys = ag(Ps, "myListing"), bs = (ss, Ms) => qs.isPending(ss) || !1 === Ms.canBuy;
      return (0, ds.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, ds.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Ms("smpShop:readyToCollect")
        }), as.length > 0 ? (0, ds.jsx)("div", {
          className: "SmpList",
          children: as.map((ss => {
            var Ps, as;
            let {
              key: Ys,
              item: gs,
              meta: vs
            } = ss;
            return (0, ds.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ds.jsx)(Cb, {
                item: "sold" === vs.type ? "Gold Coin" : vs.item,
                amount: "sold" === vs.type ? 0 : vs.quantity,
                tier: null !== (Ps = null === (as = gs.enchant) || void 0 === as ? void 0 : as.tier) && void 0 !== Ps ? Ps : null
              }), (0, ds.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ds.jsx)("b", {
                  children: (0, ds.jsx)(nb.c, {
                    text: gs.customTitle
                  })
                }), (0, ds.jsx)("small", {
                  children: (0, ds.jsx)(nb.c, {
                    text: gs.description
                  })
                })]
              }), (0, ds.jsx)(zs.j, {
                loading: bs(Ys, gs),
                onClick: () => {
                  qs.act(Ys)
                },
                children: Ms("smpShop:collect")
              })]
            }, Ys)
          }))
        }) : (0, ds.jsx)(Nb, {
          title: Ms("smpShop:nothingToCollect"),
          children: Ms("smpShop:nothingToCollectHint")
        }), (0, ds.jsx)(Cg, {
          count: Ys.length
        }), Ys.length > 0 ? (0, ds.jsx)("div", {
          className: "SmpList",
          children: Ys.map((ss => {
            var Ps, as;
            let {
              key: Ys,
              item: gs,
              meta: vs
            } = ss;
            return (0, ds.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ds.jsx)(Cb, {
                item: vs.item,
                amount: vs.quantity,
                tier: null !== (Ps = null === (as = gs.enchant) || void 0 === as ? void 0 : as.tier) && void 0 !== Ps ? Ps : null
              }), (0, ds.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ds.jsx)("b", {
                  children: (0, ds.jsx)(nb.c, {
                    text: gs.customTitle
                  })
                }), (0, ds.jsx)("small", {
                  children: Ms("smpShop:timeLeft", {
                    time: vg(vs.expiresAt)
                  })
                })]
              }), (0, ds.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, ds.jsx)(eb, {
                  amount: vs.pricePerItem
                }), (0, ds.jsx)("small", {
                  children: Ms("smpShop:each")
                })]
              }), (0, ds.jsx)(zs.J, {
                loading: bs(Ys, gs),
                onClick: () => {
                  qs.act(Ys)
                },
                children: Ms("smpShop:cancel")
              })]
            }, Ys)
          }))
        }) : (0, ds.jsx)(Nb, {
          title: Ms("smpShop:noActiveListings"),
          children: Ms("smpShop:noActiveListingsHint")
        })]
      })
    }

    function hg(ss) {
      let {
        done: Ms,
        of: qs
      } = ss;
      return (0, ds.jsx)("span", {
        className: "SmpProgress",
        children: (0, ds.jsx)("i", {
          style: {
            width: `${Math.min(100,Ms/Math.max(1,qs)*100)}%`
          }
        })
      })
    }

    function Ng(ss) {
      var Ms, qs, Ps;
      let {
        entry: as,
        choice: Ys,
        onChoose: bs
      } = ss;
      const {
        t: gs
      } = (0, vs.H)(), Fs = Jg(), {
        key: Xs,
        item: os,
        meta: Bs
      } = as, Os = "dropdown" === (null === (Ms = os.userInput) || void 0 === Ms ? void 0 : Ms.type) ? os.userInput.dropdownOptions : [], is = !0 === Bs.processing, Ds = null !== Bs.creator && (Bs.owned > 0 || is), ts = Ds && Bs.owned > 0 ? Fg(Os) : [], Gs = null === Ys ? 0 : null !== (qs = null === (Ps = ts.find((ss => ss.label === Ys))) || void 0 === Ps ? void 0 : Ps.quantity) && void 0 !== qs ? qs : 0;
      return (0, ds.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, ds.jsx)(Cb, {
          item: Bs.item
        }), (0, ds.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, ds.jsx)("b", {
            children: (0, ds.jsx)(nb.c, {
              text: os.customTitle
            })
          }), (0, ds.jsxs)("small", {
            children: [(0, ds.jsx)(eb, {
              amount: Bs.pricePerItem
            }), " ", gs("smpShop:each"), " \xb7", " ", null === Bs.creator ? gs("smpShop:you") : (0, ds.jsx)(nb.c, {
              text: [{
                entityName: Bs.creator
              }]
            })]
          }), (0, ds.jsx)(hg, {
            done: Bs.delivered,
            of: Bs.wanted
          })]
        }), Ds ? (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(Vb, {
            options: ts.map((ss => {
              let {
                label: Ms,
                quantity: qs,
                isAll: Ps
              } = ss;
              return {
                value: Ms,
                label: Ps ? gs("smpShop:max", {
                  count: qs
                }) : String(qs)
              }
            })),
            value: Ys,
            onChange: bs,
            ariaLabel: gs("smpShop:quantity")
          }), (0, ds.jsxs)(zs.p, {
            loading: Fs.isPending(Xs) || is,
            disabled: null === Ys,
            onClick: () => {
              Fs.act(Xs, Ys)
            },
            children: [gs("smpShop:deliver"), " ", (0, ds.jsx)(eb, {
              amount: Gs * Bs.pricePerItem
            })]
          })]
        }) : (0, ds.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Bs.creator ? gs("smpShop:yourOrder") : gs("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function ug() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), qs = Jg(), as = null === (ss = qs.shopInfo[qs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Ys = Yg(as, "search"), bs = Yg(as, "creator"), gs = ag(as, "order"), Fs = Yg(as, "empty"), Xs = Gg(Ys, gs.length > 0 || null !== Fs), [os, Bs] = (0, Ps.useState)(!1), [Os, is] = (0, Ps.useState)({});
      return (0, ds.jsx)(Wg, {
        browser: Xs,
        recentLabel: Ms("smpShop:recentOrders"),
        action: (0, ds.jsx)(zs.p, {
          onClick: () => {
            Bs((ss => !ss))
          },
          children: Ms("smpShop:createOrder")
        }),
        above: os && (0, ds.jsx)(Ig, {
          mode: "order",
          creator: bs,
          catalogue: Xs.catalogue,
          names: Xs.names,
          searching: Xs.loading,
          prices: [],
          onPickItem: Xs.searchFor,
          onClose: () => {
            Bs(!1)
          }
        }),
        onBack: () => {
          Bs(!1)
        },
        summary: gs.length > 0 && Ms(1 === gs.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: gs.length,
          price: Rb(Eg(gs, "max"))
        }),
        list: Xs.loading ? (0, ds.jsx)(hb, {}) : gs.length > 0 ? (0, ds.jsx)(ig.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: bg,
          observerUpdateDeps: [gs.length],
          children: gs.map((ss => (0, ds.jsx)(Ng, {
            entry: ss,
            choice: og(ss.item, Os[ss.key]),
            onChoose: Ms => {
              is({
                ...Os,
                [ss.key]: Ms
              })
            }
          }, ss.key)))
        }) : Fs ? (0, ds.jsx)(ub, {
          entry: Fs
        }) : (0, ds.jsx)(hb, {
          count: 3
        })
      })
    }

    function Vg() {
      var ss;
      const {
        t: Ms
      } = (0, vs.H)(), qs = Jg(), Ps = ag(null === (ss = qs.shopInfo[qs.categoryKey]) || void 0 === ss ? void 0 : ss.items, "myOrder");
      return 0 === Ps.length ? (0, ds.jsx)("div", {
        className: "SmpScreen",
        children: (0, ds.jsx)(Nb, {
          title: Ms("smpShop:noOrders"),
          children: Ms("smpShop:noOrdersHint")
        })
      }) : (0, ds.jsx)("div", {
        className: "SmpScreen",
        children: (0, ds.jsx)("div", {
          className: "SmpList",
          children: Ps.map((ss => {
            let {
              key: Ps,
              item: as,
              meta: Ys
            } = ss;
            const bs = qs.isPending(Ps) || !1 === as.canBuy;
            return (0, ds.jsxs)("div", {
              className: "SmpRow",
              children: [(0, ds.jsx)(Cb, {
                item: Ys.item,
                amount: Ys.collectable
              }), (0, ds.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, ds.jsx)("b", {
                  children: (0, ds.jsx)(nb.c, {
                    text: as.customTitle
                  })
                }), (0, ds.jsxs)("small", {
                  children: [(0, ds.jsx)(eb, {
                    amount: Ys.pricePerItem
                  }), " ", Ms("smpShop:each"), Ys.collectable > 0 && ` \xb7 ${Ms("smpShop:readyCount",{count:Ys.collectable})}`]
                }), (0, ds.jsx)(hg, {
                  done: Ys.delivered,
                  of: Ys.wanted
                })]
              }), Ys.collectable > 0 ? (0, ds.jsx)(zs.j, {
                loading: bs,
                onClick: () => {
                  qs.act(Ps)
                },
                children: Ms("smpShop:collectCount", {
                  count: Ys.collectable
                })
              }) : (0, ds.jsx)(zs.J, {
                loading: bs,
                onClick: () => {
                  qs.act(Ps)
                },
                children: Ms("smpShop:cancel")
              })]
            }, Ps)
          }))
        })
      })
    }
    const wg = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      rg = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function jg(ss, Ms) {
      let qs = !1;
      const Ps = {};
      for (const as in ss) Ms(as, ss[as]) ? Ps[as] = ss[as] : qs = !0;
      return qs ? Ps : ss
    }

    function mg(ss) {
      var Ms, qs, as, Ys;
      const {
        show: Fs,
        shopInfo: zs,
        selectedCategoryKey: Xs
      } = ss, {
        t: os
      } = (0, vs.H)(), Bs = null !== Xs && void 0 !== Xs ? Xs : "", Os = Pg(zs, Bs), is = null === (Ms = zs[Bs]) || void 0 === Ms ? void 0 : Ms.items, Ds = null !== Os, [ts, Gs] = (0, Ps.useState)({}), [Zs, Us] = (0, Ps.useState)([]), [Qs, Ws] = (0, Ps.useState)(!1), [Es, cs] = (0, Ps.useState)(null), [, Ss] = (0, Ps.useState)(0), ps = (0, Ps.useRef)(0), Hs = (0, Ps.useRef)({}), Ks = (0, Ps.useRef)({
        items: is,
        pending: ts,
        shopInfo: zs,
        active: Ds,
        show: Fs,
        canAfford: ss.canAfford,
        buy: ss.buy
      });
      Ks.current = {
        items: is,
        pending: ts,
        shopInfo: zs,
        active: Ds,
        show: Fs,
        canAfford: ss.canAfford,
        buy: ss.buy
      };
      const ns = (0, Ps.useCallback)((ss => {
        ps.current++;
        const Ms = ps.current;
        Us((qs => [{
          id: Ms,
          text: ss
        }, ...qs].slice(0, 8))), cs(Ms)
      }), []);
      (0, Ps.useEffect)((() => {
        if (null === Es) return;
        const ss = setTimeout((() => {
          cs(null)
        }), Ab.c);
        return () => {
          clearTimeout(ss)
        }
      }), [Es]), (0, Ps.useEffect)((() => {
        const Ms = ss.message;
        if (!Ms) return;
        const {
          shopInfo: qs,
          active: Ps,
          items: as
        } = Ks.current, Ys = null !== Ms.categoryKey ? null !== Pg(qs, Ms.categoryKey) : Ps;
        (Ys || Ps) && ns(Ms.text), Ys && Gs((ss => jg(ss, (ss => {
          var Ms, qs;
          return !wg.has(null === as || void 0 === as || null === (Ms = as[ss]) || void 0 === Ms || null === (qs = Ms.smp) || void 0 === qs ? void 0 : qs.kind)
        }))))
      }), [ss.message, ns]), (0, Ps.useEffect)((() => {
        Gs((ss => jg(ss, ((ss, Ms) => Bg(null === is || void 0 === is ? void 0 : is[ss]) === Ms.snapshot))))
      }), [zs, is]);
      const Is = Object.keys(ts).length > 0;
      (0, Ps.useEffect)((() => {
        if (!Is) return;
        const ss = setInterval((() => {
          const {
            pending: ss,
            items: Ms,
            show: qs
          } = Ks.current;
          if (!qs) return;
          Ss((ss => ss + 1));
          const Ps = Date.now(),
            as = Object.keys(ss).filter((qs => Ps - ss[qs].at >= 12e3 && Bg(null === Ms || void 0 === Ms ? void 0 : Ms[qs]) === ss[qs].snapshot));
          if (0 === as.length) return;
          const Ys = as.some((qs => {
            var Ps, as;
            return "search" !== (null === Ms || void 0 === Ms || null === (Ps = Ms[qs]) || void 0 === Ps || null === (as = Ps.smp) || void 0 === as ? void 0 : as.kind) || ss[qs].resend
          }));
          for (const bs of as) Hs.current[bs] = Ps;
          Gs((ss => jg(ss, (ss => !as.includes(ss))))), Ys && ns(os("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ss)
        }
      }), [Is]), (0, Ps.useEffect)((() => {
        Gs({})
      }), [Bs]), (0, Ps.useEffect)((() => {
        Fs || Ws(!1)
      }), [Fs]);
      const ks = (0, Ps.useCallback)((function(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Ps,
            pending: as,
            canAfford: Ys,
            buy: bs
          } = Ks.current, gs = null === Ps || void 0 === Ps ? void 0 : Ps[ss];
          if (!gs || ss in as || !1 === gs.canBuy) return !1;
          if (!Ys(gs, (0, Wb.e)(gs, Ms))) return !1;
          bs(ss, gs, Ms);
          const vs = {
            snapshot: Bg(gs),
            at: Date.now(),
            resend: qs
          };
          return Ks.current.pending = {
            ...Ks.current.pending,
            [ss]: vs
          }, Gs((Ms => ({
            ...Ms,
            [ss]: vs
          }))), !0
        }), []),
        xs = (0, Ps.useMemo)((() => ({
          shopInfo: zs,
          categoryKey: Bs,
          canAfford: ss.canAfford,
          isPending: ss => ss in ts,
          gaveUpAt: ss => {
            var Ms;
            return null !== (Ms = Hs.current[ss]) && void 0 !== Ms ? Ms : 0
          },
          act: ks,
          notify: ns
        })), [zs, Bs, ss.canAfford, ts, ks, ns]),
        Ls = Math.min(...Object.values(ts).map((ss => ss.at))),
        Ts = Is && Date.now() - Ls > 1500,
        ls = Zs.length > 1,
        As = null !== (qs = null === (as = zs[Bs]) || void 0 === as ? void 0 : as.customTitle) && void 0 !== qs ? qs : Bs,
        fs = null === (Ys = zs[Bs]) || void 0 === Ys ? void 0 : Ys.description;
      let Rs = null;
      return "market" === Os ? Rs = (0, ds.jsx)(kg, {}) : "sell" === Os ? Rs = (0, ds.jsx)(Tg, {}) : "collect" === Os ? Rs = (0, ds.jsx)(eg, {}) : "orders" === Os ? Rs = (0, ds.jsx)(ug, {}) : "myOrders" === Os && (Rs = (0, ds.jsx)(Vg, {})), (0, ds.jsx)(Og.Provider, {
        value: xs,
        children: (0, ds.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Ds,
          children: (0, ds.jsxs)("div", {
            className: "SmpShop",
            children: [(0, ds.jsx)("header", {
              className: "SmpHeader",
              children: (0, ds.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, ds.jsxs)("h2", {
                  children: [Os && (0, ds.jsx)(gs.c, {
                    name: rg[Os]
                  }), os(As)]
                }), fs && (0, ds.jsx)("p", {
                  children: (0, ds.jsx)(nb.c, {
                    text: fs
                  })
                })]
              })
            }), (0, ds.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Fs && Rs
            }), (0, ds.jsxs)("button", {
              type: "button",
              className: bs()("SmpStatus", {
                SmpStatusWaiting: Is,
                SmpStatusFresh: !Is && null !== Es,
                SmpStatusHasHistory: ls
              }),
              "aria-live": "polite",
              "aria-expanded": ls ? Qs : void 0,
              onClick: () => {
                ls && Ws((ss => !ss))
              },
              children: [Is ? (0, ds.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, ds.jsx)(wb, {}), os(Ts ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Zs[0] ? (0, ds.jsx)("span", {
                className: "SmpStatusText",
                children: (0, ds.jsx)(nb.c, {
                  text: Zs[0].text
                })
              }, Zs[0].id) : (0, ds.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: os("smpShop:ready")
              }), ls && (0, ds.jsx)("small", {
                children: os("smpShop:recentMessages", {
                  count: Zs.length
                })
              })]
            }), Qs && ls && (0, ds.jsx)("div", {
              className: "SmpStatusHistory",
              children: Zs.map((ss => (0, ds.jsx)("div", {
                children: (0, ds.jsx)(nb.c, {
                  text: ss.text
                })
              }, ss.id)))
            })]
          })
        })
      })
    }
    var sv = qs(2402),
      Mv = qs(36457);
    const qv = "\x1floadout";

    function Pv(ss) {
      const Ms = [];
      for (const qs in ss) {
        const Ps = ss[qs].loadout;
        Ps && Ms.push({
          categoryKey: qs,
          config: Ps
        })
      }
      return Ms.sort(((ss, Ms) => av(ss.config) - av(Ms.config)))
    }

    function av(ss) {
      return "gun" === ss.slot ? 0 : ss.tier
    }

    function Yv(ss) {
      const Ms = [];
      for (const qs of (0, Ab.n)(ss)) ss[qs].loadout ? Ms.includes(qv) || Ms.push(qv) : Ms.push(qs);
      return Ms
    }

    function bv(ss, Ms) {
      const qs = [];
      for (const Ps in ss) {
        const as = ss[Ps].loadout;
        (null === as || void 0 === as ? void 0 : as.kind) === Ms && qs.push({
          key: Ps,
          item: ss[Ps],
          meta: as
        })
      }
      return qs.sort(((ss, Ms) => {
        const qs = vv(ss.meta) - vv(Ms.meta);
        return 0 !== qs ? qs : ss.meta.free !== Ms.meta.free ? ss.meta.free ? -1 : 1 : ss.key.localeCompare(Ms.key)
      }))
    }
    const gv = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function vv(ss) {
      return "gun" === ss.kind ? gv.indexOf(ss.gunClass) : 0
    }
    const Fv = ["damage", "fireRate", "accuracy"];

    function zv(ss, Ms) {
      var qs, Ps, as;
      const Ys = Mv.d[ss];
      if (!Ys) return null;
      const bs = {
        ...Ys,
        ...Ms
      };
      return {
        damage: bs.damage * (null !== (qs = bs.shotPelletCount) && void 0 !== qs ? qs : 1),
        fireRate: Xv(bs.fireRate, null !== (Ps = bs.burstCount) && void 0 !== Ps ? Ps : 1, null !== (as = bs.burstDelay) && void 0 !== as ? as : 0),
        accuracy: -(bs.altInaccuracyStanding + bs.altInaccuracyFromShot),
        clipSize: bs.clipSize
      }
    }

    function Xv(ss, Ms, qs) {
      return 6e4 * Ms / (6e4 / ss + (Ms - 1) * qs)
    }

    function dv(ss, Ms, qs, Ps) {
      if ("accuracy" !== ss) return qs <= 0 ? 1 : Ms / qs;
      const as = Math.sqrt(-Ps) - Math.sqrt(-qs);
      return as <= 0 ? 1 : 1 - (Math.sqrt(-Ms) - Math.sqrt(-qs)) / as * .94
    }

    function ov(ss) {
      let {
        iconName: Ms
      } = ss;
      return Qs.gameBridge.lookup("isItemName", Ms) ? (0, ds.jsx)(Sb.b, {
        itemName: Ms,
        amount: 1
      }) : (0, ds.jsx)(gs.c, {
        name: Ms,
        className: "2x"
      })
    }

    function Bv(ss) {
      let {
        currency: Ms,
        className: qs,
        iconRef: Ps
      } = ss;
      return (0, ds.jsx)("span", {
        ref: Ps,
        className: qs,
        style: {
          color: Ms.iconColour
        },
        children: (0, ds.jsx)(ov, {
          iconName: Ms.icon
        })
      })
    }
    const Ov = {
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

    function Jv(ss) {
      let {
        entry: Ms,
        stats: qs,
        bars: Ps,
        compared: as,
        buy: Ys,
        canAfford: Fs,
        currency: zs
      } = ss;
      const {
        t: Xs
      } = (0, vs.H)(), {
        meta: os
      } = Ms;
      return (0, ds.jsxs)("div", {
        className: bs()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: os.equipped,
          LoadoutCardLocked: !os.unlocked
        }),
        children: [!os.unlocked && (0, ds.jsx)(gs.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ds.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, ds.jsx)(Sb.b, {
            itemName: os.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, ds.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ds.jsx)("b", {
            children: Ms.key
          }), (0, ds.jsxs)("small", {
            children: [Xs(Ov[os.gunClass]), qs && (0, ds.jsxs)(ds.Fragment, {
              children: [" \xb7 ", Xs("loadoutShop:rounds", {
                count: qs.clipSize
              })]
            })]
          })]
        }), qs && Ps && (0, ds.jsx)("div", {
          className: "LoadoutStats",
          children: Fv.map((ss => {
            const Ms = as ? function(ss, Ms) {
              const qs = Math.max(Math.abs(ss), Math.abs(Ms), 1);
              return Math.abs(ss - Ms) / qs < .05 ? null : ss > Ms ? "better" : "worse"
            }(qs[ss], as[ss]) : null;
            return (0, ds.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, ds.jsx)("span", {
                children: Xs(`loadoutShop:${ss}`)
              }), (0, ds.jsx)("div", {
                className: "LoadoutBar",
                children: (0, ds.jsx)("i", {
                  className: bs()({
                    LoadoutBarBetter: "better" === Ms,
                    LoadoutBarWorse: "worse" === Ms
                  }),
                  style: {
                    width: 100 * Ps[ss] + "%"
                  }
                })
              })]
            }, ss)
          }))
        }), (0, ds.jsx)(Dv, {
          entry: Ms,
          buy: Ys,
          canAfford: Fs,
          currency: zs
        })]
      })
    }

    function iv(ss) {
      let {
        entry: Ms,
        buy: qs,
        canAfford: Ps,
        currency: as
      } = ss;
      const {
        meta: Ys
      } = Ms;
      return (0, ds.jsxs)("div", {
        className: bs()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Ys.equipped,
          LoadoutCardLocked: !Ys.unlocked
        }),
        children: [!Ys.unlocked && (0, ds.jsx)(gs.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, ds.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, ds.jsx)(gs.c, {
            name: Ys.icon
          })
        }), (0, ds.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, ds.jsx)("b", {
            children: Ms.key
          }), (0, ds.jsx)("small", {
            children: Ys.description
          })]
        }), (0, ds.jsx)(Dv, {
          entry: Ms,
          buy: qs,
          canAfford: Ps,
          currency: as
        })]
      })
    }

    function Dv(ss) {
      let {
        entry: Ms,
        buy: qs,
        canAfford: Ps,
        currency: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), {
        meta: Fs,
        item: Xs
      } = Ms, os = () => {
        qs(Ms.key, Xs)
      };
      return (0, ds.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Fs.equipped && (0, ds.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, ds.jsx)(gs.c, {
            name: "check"
          }), Ys("loadoutShop:equipped")]
        }), Fs.unlocked && !Fs.equipped && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)("span", {
            className: "LoadoutCardState",
            children: Fs.free ? Ys("loadoutShop:free") : Ys("loadoutShop:owned")
          }), (0, ds.jsx)(zs.c, {
            className: "LoadoutCardButton",
            disabled: !Ps,
            onClick: os,
            children: Ys("loadoutShop:equip")
          })]
        }), !Fs.unlocked && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsxs)("span", {
            className: bs()("LoadoutPrice", {
              LoadoutPriceShort: !Ps
            }),
            children: [as && (0, ds.jsx)(Bv, {
              currency: as,
              className: "LoadoutPriceIcon"
            }), Xs.cost]
          }), (0, ds.jsx)(zs.j, {
            className: "LoadoutCardButton",
            disabled: !Ps,
            onClick: os,
            children: Ys("loadoutShop:unlock")
          })]
        })]
      })
    }

    function tv(ss) {
      let {
        shopInfo: Ms,
        selectedCategoryKey: qs,
        selectCategory: as,
        buy: Ys,
        canAfford: bs,
        currencyAmounts: gs
      } = ss;
      const {
        t: Fs
      } = (0, vs.H)(), zs = Pv(Ms), {
        loadout: Xs,
        items: os
      } = Ms[qs], Bs = ss => bs(ss, (0, Wb.e)(ss, null)), Os = {
        buy: (ss, Ms) => {
          Bs(Ms) && Ys(ss, Ms)
        },
        affordable: Bs,
        currencyAmounts: gs
      };
      return (0, ds.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, ds.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, ds.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, ds.jsx)("h2", {
              children: Fs("loadoutShop:title")
            }), (0, ds.jsx)("p", {
              children: Fs("loadoutShop:subtitle")
            })]
          }), (0, ds.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: zs.map((ss => {
              var Ys, bs;
              const {
                config: vs
              } = ss;
              return (0, ds.jsxs)(Ps.Fragment, {
                children: ["perk" === vs.slot && (0, ds.jsx)(Zv, {
                  points: vs.points,
                  reached: (null !== (Ys = null === gs || void 0 === gs || null === (bs = gs[vs.pointsCurrency]) || void 0 === bs ? void 0 : bs.amount) && void 0 !== Ys ? Ys : 0) >= vs.points
                }), (0, ds.jsx)(Uv, {
                  slot: ss,
                  items: Ms[ss.categoryKey].items,
                  selected: ss.categoryKey === qs,
                  onClick: () => {
                    as(ss.categoryKey)
                  }
                })]
              }, ss.categoryKey)
            }))
          }), (0, ds.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Xs || void 0 === Xs ? void 0 : Xs.slot) && (0, ds.jsx)(Wv, {
              items: os,
              ...Os
            }), "perk" === (null === Xs || void 0 === Xs ? void 0 : Xs.slot) && (0, ds.jsxs)(ds.Fragment, {
              children: [(0, ds.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Fs("loadoutShop:tierPicker", {
                  tier: Xs.tier,
                  points: Xs.points
                })
              }), (0, ds.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: bv(os, "perk").map((ss => (0, ds.jsx)(iv, {
                  entry: ss,
                  buy: Os.buy,
                  canAfford: Bs(ss.item),
                  currency: Gv(gs, ss.item)
                }, ss.key)))
              })]
            })]
          })]
        })
      })
    }

    function Gv(ss, Ms) {
      return Ms.currency ? null === ss || void 0 === ss ? void 0 : ss[Ms.currency] : void 0
    }

    function Zv(ss) {
      let {
        points: Ms,
        reached: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return (0, ds.jsxs)("div", {
        className: bs()("LoadoutStep", {
          LoadoutStepReached: qs
        }),
        title: Ps("loadoutShop:pointsTooltip", {
          points: Ms
        }),
        children: [(0, ds.jsx)(gs.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, ds.jsxs)("span", {
          children: [qs && (0, ds.jsx)(gs.c, {
            name: "check"
          }), Ps("loadoutShop:points", {
            points: Ms
          })]
        })]
      })
    }

    function Uv(ss) {
      let {
        slot: Ms,
        items: qs,
        selected: Ps,
        onClick: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), {
        config: Fs
      } = Ms, zs = "gun" === Fs.slot ? Qv(bv(qs, "gun")) : Qv(bv(qs, "perk")), Xs = "gun" === Fs.slot ? Ys("loadoutShop:gun") : Ys("loadoutShop:tier", {
        tier: Fs.tier
      });
      return (0, ds.jsxs)("button", {
        type: "button",
        className: bs()("LoadoutSlot", {
          LoadoutSlotSelected: Ps,
          LoadoutSlotEmpty: !zs
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Ps ? "true" : void 0,
        "aria-pressed": Ps,
        onClick: as,
        children: [(0, ds.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === zs || void 0 === zs ? void 0 : zs.meta.kind) && (0, ds.jsx)(Sb.b, {
            itemName: zs.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === zs || void 0 === zs ? void 0 : zs.meta.kind) && (0, ds.jsx)(gs.c, {
            name: zs.meta.icon
          }), !zs && (0, ds.jsx)(gs.c, {
            name: "plus"
          })]
        }), (0, ds.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, ds.jsx)("small", {
            children: Xs
          }), (0, ds.jsx)("b", {
            children: zs ? zs.key : Ys("gun" === Fs.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Qv(ss) {
      var Ms;
      return null !== (Ms = ss.find((ss => ss.meta.equipped))) && void 0 !== Ms ? Ms : null
    }

    function Wv(ss) {
      let {
        items: Ms,
        buy: qs,
        affordable: Ps,
        currencyAmounts: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), bs = bv(Ms, "gun"), gs = Qv(bs), Fs = {};
      for (const {
          meta: vs
        }
        of bs) {
        const ss = sv.d.get(`${vs.gun}GunStats`),
          Ms = zv(vs.gun, ss);
        Ms && (Fs[vs.gun] = Ms)
      }
      const zs = function(ss) {
          const Ms = {},
            qs = {};
          for (const as of Fv) {
            Ms[as] = -1 / 0, qs[as] = 1 / 0;
            for (const Ps in ss) Ms[as] = Math.max(Ms[as], ss[Ps][as]), qs[as] = Math.min(qs[as], ss[Ps][as])
          }
          const Ps = {};
          for (const as in ss) {
            Ps[as] = {};
            for (const Ys of Fv) Ps[as][Ys] = Math.max(.06, dv(Ys, ss[as][Ys], Ms[Ys], qs[Ys]))
          }
          return Ps
        }(Fs),
        Xs = gs ? Fs[gs.meta.gun] : void 0,
        [os, Bs] = Ys("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, ds.jsxs)(ds.Fragment, {
        children: [gs && (0, ds.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [os, (0, ds.jsx)("b", {
            className: "LoadoutGold",
            children: gs.key
          }), Bs]
        }), (0, ds.jsx)("div", {
          className: "LoadoutGunGrid",
          children: bs.map((ss => (0, ds.jsx)(Jv, {
            entry: ss,
            stats: Fs[ss.meta.gun],
            bars: zs[ss.meta.gun],
            compared: ss.meta.equipped ? void 0 : Xs,
            buy: qs,
            canAfford: Ps(ss.item),
            currency: Gv(as, ss.item)
          }, ss.key)))
        })]
      })
    }
    var Ev = qs(2114);
    const cv = (0, Ps.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Sv = qs(5234),
      pv = qs(36460);

    function Hv(ss, Ms, qs) {
      const Ps = ss.filter((ss => ss !== Ms));
      return Ps.splice(qs, 0, Ms), Ps
    }

    function Kv(ss, Ms) {
      return ss.length === Ms.length && ss.every(((ss, qs) => ss === Ms[qs]))
    }
    var nv = qs(36473);

    function Iv(ss) {
      let {
        count: Ms,
        max: qs,
        canReset: as,
        onReset: Ys,
        onDone: Fs
      } = ss;
      const {
        t: zs
      } = (0, vs.H)(), [Xs, os] = (0, Ps.useState)(!1);
      return (0, Ps.useEffect)((() => {
        if (!Xs) return;
        const ss = window.setTimeout((() => {
          os(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Xs]), (0, ds.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, ds.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: zs("bedwarsShop:editing")
        }), (0, ds.jsxs)("span", {
          className: bs()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Ms >= qs
          }),
          title: zs("bedwarsShop:pinnedCount", {
            pinned: Ms,
            max: qs
          }),
          children: [(0, ds.jsx)(gs.c, {
            name: "thumbs-up"
          }), Ms, "/", qs]
        }), (0, ds.jsxs)("button", {
          type: "button",
          className: bs()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Xs
          }),
          disabled: !as,
          "aria-label": zs("bedwarsShop:resetQuickBuy"),
          title: zs("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Xs ? (os(!1), Ys()) : os(!0)
          },
          children: [(0, ds.jsx)(gs.c, {
            name: "rotate-left"
          }), Xs && zs("bedwarsShop:resetConfirm")]
        }), (0, ds.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: Fs,
          children: [(0, ds.jsx)(gs.c, {
            name: "check"
          }), zs("bedwarsShop:done")]
        })]
      })
    }
    var kv = qs(36476);

    function xv(ss) {
      let {
        item: Ms,
        state: qs,
        currency: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)();
      if ("done" === qs || "lost" === qs) {
        var Ys;
        const ss = null === (Ys = Ms.bedwars) || void 0 === Ys ? void 0 : Ys.tiers,
          Ps = void 0 !== ss && ss.owned >= ss.total;
        return (0, ds.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, ds.jsx)(gs.c, {
            name: "done" === qs ? "check" : "xmark"
          }), Ps && as("bedwarsShop:max"), !Ps && Ms.buyButtonText && (0, ds.jsx)(nb.c, {
            text: Ms.buyButtonText
          })]
        })
      }
      return (0, ds.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Ps && (0, ds.jsx)(Bv, {
          currency: Ps,
          className: "BedwarsTilePriceIcon"
        }), (0, ds.jsx)("b", {
          children: (0, Wb.e)(Ms, null)
        }), "short" === qs && (0, ds.jsx)(gs.c, {
          name: "lock"
        })]
      })
    }

    function Lv(ss) {
      var Ms;
      let {
        item: qs
      } = ss;
      return (0, ds.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, ds.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [qs.image && (0, ds.jsx)(Hb, {
            item: qs
          }), (null !== (Ms = qs.amount) && void 0 !== Ms ? Ms : 0) > 1 && (0, ds.jsx)("b", {
            className: "BedwarsTileAmount",
            children: qs.amount
          })]
        })
      })
    }

    function Tv(ss) {
      var Ms, qs, as, Ys, Fs;
      let {
        itemKey: zs,
        keyCode: Xs,
        touch: os,
        item: Bs,
        state: Os,
        currency: is,
        waiting: Ds,
        actions: ts
      } = ss;
      const {
        t: Gs
      } = (0, vs.H)(), Zs = (0, Ps.useRef)(null), Us = (0, Ps.useRef)({
        itemKey: zs,
        state: Os,
        actions: ts
      });
      Us.current = {
        itemKey: zs,
        state: Os,
        actions: ts
      };
      const Qs = (0, Ps.useRef)(null),
        Ws = (0, Ps.useRef)(0),
        Es = (0, Ps.useRef)(0),
        cs = (0, Ps.useRef)(null),
        Ss = (0, Ps.useRef)(!1),
        ps = !0 === (null === (Ms = Bs.bedwars) || void 0 === Ms ? void 0 : Ms.stackable),
        Hs = null === (qs = Bs.bedwars) || void 0 === qs ? void 0 : qs.board,
        Ks = () => {
          var ss, Ms;
          window.clearTimeout(Ws.current), window.clearInterval(Es.current), null === (ss = cs.current) || void 0 === ss || ss.abort(), cs.current = null, Qs.current = null, null === (Ms = Zs.current) || void 0 === Ms || Ms.classList.remove("BedwarsTileHolding")
        };
      (0, Ps.useEffect)((() => Ks), []);
      return (0, ds.jsxs)("button", {
        ref: Zs,
        type: "button",
        className: bs()("BedwarsTile", `BedwarsTile-${Os}`, {
          BedwarsTileBoard: Hs
        }),
        "data-key-code": null !== Xs && void 0 !== Xs ? Xs : void 0,
        "aria-disabled": "done" === Os || "lost" === Os || void 0,
        "data-pad-repeat": null !== (as = (0, Lb.b)(Bs)) && void 0 !== as ? as : void 0,
        "data-pad-repeat-wait": Ds || void 0,
        onPointerDown: ss => {
          if (ss.button > 0 || (0, xb.t)(ss.nativeEvent)) return;
          Ks(), Ss.current = !1, Qs.current = {
            x: ss.clientX,
            y: ss.clientY
          };
          const Ms = "mouse" !== ss.pointerType;
          Ws.current = window.setTimeout((() => {
            (ss => {
              const Ms = Zs.current;
              if (!Qs.current || !Ms) return;
              const qs = ps && "buy" === Us.current.state;
              if ((qs || ss && !Hs) && (Ss.current = !0, ss && !Hs && Us.current.actions.showTip(Us.current.itemKey, Ms), qs && Us.current.actions.attempt(Us.current.itemKey, Ms, !1))) {
                Ms.classList.add("BedwarsTileHolding");
                const ss = new AbortController;
                window.addEventListener("pointerdown", Ks, {
                  capture: !0,
                  signal: ss.signal
                }), window.addEventListener("blur", Ks, {
                  signal: ss.signal
                }), document.addEventListener("visibilitychange", Ks, {
                  signal: ss.signal
                }), cs.current = ss;
                let qs = 0;
                Es.current = window.setInterval((() => {
                  (++qs > 16 || !Us.current.actions.attempt(Us.current.itemKey, Ms, !0)) && Ks()
                }), 250)
              }
            })(Ms)
          }), 380)
        },
        onPointerMove: ss => {
          const Ms = Qs.current;
          !Ms || Ss.current || (0, tb.e)(Ms, ss) || window.clearTimeout(Ws.current)
        },
        onPointerUp: Ks,
        onPointerCancel: Ks,
        onPointerLeave: ss => {
          Ks(), "mouse" === ss.pointerType && ts.showTip(null, null)
        },
        onPointerEnter: ss => {
          "mouse" === ss.pointerType && !Hs && Zs.current && ts.showTip(zs, Zs.current)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        onClick: ss => {
          const Ms = Ss.current && ss.detail > 0;
          ss.detail > 0 && (Ss.current = !1), Ms || Zs.current && ts.attempt(zs, Zs.current, !1)
        },
        children: [(Xs || os && !Hs || Bs.badge) && (0, ds.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Xs && (0, ds.jsx)(za.e, {
            keyCode: Xs,
            padHidesKey: !0
          }), os && !Hs && (0, ds.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ss => {
              ss.stopPropagation()
            },
            onClick: ss => {
              ss.stopPropagation(), ts.showTip(zs, Zs.current)
            },
            children: (0, ds.jsx)(gs.c, {
              name: "circle-info"
            })
          }), Bs.badge && (0, ds.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, ds.jsx)(nb.c, {
              text: Bs.badge.text
            })
          })]
        }), (null === (Ys = Bs.bedwars) || void 0 === Ys ? void 0 : Ys.tiers) && (0, ds.jsx)(kv.b, {
          owned: Bs.bedwars.tiers.owned,
          total: Bs.bedwars.tiers.total
        }), (0, ds.jsx)(Lv, {
          item: Bs
        }), (0, ds.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Hs && Gs(`bedwarsShop:${Hs}`), !Hs && (0, ds.jsx)(nb.c, {
            text: null !== (Fs = Bs.customTitle) && void 0 !== Fs ? Fs : zs
          })]
        }), Hs && (0, ds.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, ds.jsx)(nb.c, {
            text: Bs.description
          })
        }), (0, ds.jsx)(xv, {
          item: Bs,
          state: Os,
          currency: is
        })]
      })
    }

    function lv(ss) {
      ss.animate([{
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

    function Av(ss) {
      var Ms, qs;
      let {
        itemKey: Ps,
        item: as,
        className: Ys,
        corner: gs,
        extra: vs,
        bar: Fs,
        ...zs
      } = ss;
      return (0, ds.jsxs)("button", {
        type: "button",
        className: bs()("BedwarsTile", "BedwarsEditTile", Ys),
        onContextMenu: ss => {
          ss.preventDefault()
        },
        ...zs,
        children: [(0, ds.jsx)("span", {
          className: "BedwarsTileCorner",
          children: gs
        }), vs, (null === (Ms = as.bedwars) || void 0 === Ms ? void 0 : Ms.tiers) && (0, ds.jsx)(kv.b, {
          owned: as.bedwars.tiers.owned,
          total: as.bedwars.tiers.total
        }), (0, ds.jsx)(Lv, {
          item: as
        }), (0, ds.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, ds.jsx)(nb.c, {
            text: null !== (qs = as.customTitle) && void 0 !== qs ? qs : Ps
          })
        }), Fs]
      })
    }

    function fv(ss) {
      let {
        shopInfo: Ms,
        categoryKey: qs,
        editable: as,
        draft: Ys,
        setDraft: Fs,
        touch: zs,
        tileStateOf: Xs,
        currencyOf: os,
        keyCodes: Bs
      } = ss;
      const {
        t: Os
      } = (0, vs.H)(), is = as.maxPins, [Ds, ts] = (0, Ps.useState)(null), Gs = null !== Ds && Ys.includes(Ds) ? Ds : null, Zs = function(ss) {
        const [Ms, qs] = (0, Ps.useState)(null), as = (0, Ps.useRef)(null), Ys = (0, Ps.useRef)(null), bs = (0, Ps.useRef)(!1), gs = (0, Ps.useRef)(ss);
        return gs.current = ss, (0, Ps.useEffect)((() => () => {
          var ss;
          null === (ss = Ys.current) || void 0 === ss || ss.abort()
        }), []), {
          dragging: Ms,
          ghostRef: as,
          onPointerDown: (ss, Ms) => {
            var Ps;
            if (bs.current = !1, Ms.button > 0 || (0, xb.t)(Ms.nativeEvent)) return;
            null === (Ps = Ys.current) || void 0 === Ps || Ps.abort();
            const vs = new AbortController;
            Ys.current = vs;
            const Fs = {
                x: Ms.clientX,
                y: Ms.clientY
              },
              zs = Ms.pointerId;
            let Xs = !1;
            window.addEventListener("pointermove", (Ms => {
              if (Ms.pointerId !== zs || !Xs && (0, tb.e)(Fs, Ms)) return;
              Xs || (Xs = !0, qs({
                pin: ss,
                x: Ms.clientX,
                y: Ms.clientY
              }));
              const Ps = as.current;
              Ps && (Ps.style.left = `${Ms.clientX}px`, Ps.style.top = `${Ms.clientY}px`), gs.current(ss, Ms.clientX, Ms.clientY)
            }), {
              signal: vs.signal
            });
            const ds = ss => {
              ss.pointerId === zs && (vs.abort(), Xs && (bs.current = !0, qs(null)))
            };
            window.addEventListener("pointerup", ds, {
              signal: vs.signal
            }), window.addEventListener("pointercancel", ds, {
              signal: vs.signal
            })
          },
          endsDrag: () => {
            const ss = bs.current;
            return bs.current = !1, ss
          }
        }
      }(((ss, Ms, qs) => {
        var Ps;
        const as = null === (Ps = document.elementFromPoint(Ms, qs)) || void 0 === Ps ? void 0 : Ps.closest("[data-qb-slot]"),
          bs = as ? Math.min(Number(as.dataset.qbSlot), Ys.length - 1) : -1; - 1 !== bs && Ys[bs] !== ss && Fs(Hv(Ys, ss, bs))
      })), Us = Ms[qs].items;
      if (qs !== as.categoryKey) return (0, ds.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, pv.p)(Us).map((ss => {
          var Ms;
          const qs = Us[ss],
            Ps = null === (Ms = qs.bedwars) || void 0 === Ms ? void 0 : Ms.pin,
            as = void 0 !== Ps && Ys.includes(Ps);
          return (0, ds.jsx)(Av, {
            itemKey: ss,
            item: qs,
            className: bs()({
              BedwarsEditTilePinned: as,
              BedwarsEditTileOff: void 0 === Ps || !as && Ys.length >= is
            }),
            "aria-disabled": void 0 === Ps || void 0,
            "aria-pressed": as,
            corner: null,
            bar: (0, ds.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, ds.jsx)(gs.c, {
                name: as ? "check" : "plus"
              }), Os(as ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ss => {
              const Ms = void 0 === Ps ? null : function(ss, Ms, qs) {
                return ss.includes(Ms) ? ss.filter((ss => ss !== Ms)) : ss.length < qs ? [...ss, Ms] : null
              }(Ys, Ps, is);
              Ms ? Fs(Ms) : lv(ss.currentTarget)
            }
          }, ss)
        }))
      });
      const Qs = function(ss) {
          const Ms = new Map;
          for (const {
              categoryKey: Ps,
              tab: as
            }
            of(0, pv.f)(ss)) {
            if (null === as || "quickBuy" === as) continue;
            const Ys = ss[Ps].items;
            for (const ss in Ys) {
              var qs;
              const as = null === (qs = Ys[ss].bedwars) || void 0 === qs ? void 0 : qs.pin;
              void 0 === as || Ms.has(as) || Ms.set(as, {
                categoryKey: Ps,
                itemKey: ss
              })
            }
          }
          return Ms
        }(Ms),
        Ws = Ys.flatMap((ss => {
          const qs = Qs.get(ss);
          return qs ? [{
            pin: ss,
            ...qs,
            item: Ms[qs.categoryKey].items[qs.itemKey]
          }] : []
        })),
        Es = function(ss) {
          return (0, pv.p)(ss).filter((Ms => {
            var qs;
            return void 0 === (null === (qs = ss[Ms].bedwars) || void 0 === qs ? void 0 : qs.pin)
          }))
        }(Us),
        cs = Math.max(0, is - Ws.length),
        Ss = Zs.dragging && Qs.get(Zs.dragging.pin),
        ps = ss => {
          null !== Gs && Fs(Hv(Ys, Gs, Math.min(ss, Ys.length - 1))), ts(null)
        };
      return (0, ds.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Ws.map(((ss, Ms) => {
          var qs, Ps;
          let {
            pin: as,
            itemKey: vs,
            item: is
          } = ss;
          const Ds = zs ? null : null !== (qs = Bs[Ms]) && void 0 !== qs ? qs : null;
          return (0, ds.jsx)(Av, {
            itemKey: vs,
            item: is,
            className: bs()("BedwarsEditTileMovable", `BedwarsTile-${Xs(is)}`, {
              BedwarsEditTileSelected: Gs === as,
              BedwarsEditTileDragging: (null === (Ps = Zs.dragging) || void 0 === Ps ? void 0 : Ps.pin) === as
            }),
            "data-qb-slot": Ms,
            "data-pad-key": `quickBuy-${as}`,
            "aria-pressed": Gs === as,
            corner: (0, ds.jsxs)(ds.Fragment, {
              children: [Ds && (0, ds.jsx)(za.e, {
                keyCode: Ds,
                padHidesKey: !0
              }), zs && (0, ds.jsx)(gs.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, ds.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": Os("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ss => {
                ss.stopPropagation()
              },
              onClick: ss => {
                ss.stopPropagation(), ts(null), Fs(Ys.filter((ss => ss !== as)))
              },
              children: (0, ds.jsx)(gs.c, {
                name: "xmark"
              })
            }),
            bar: (0, ds.jsx)(xv, {
              item: is,
              state: Xs(is),
              currency: os(is)
            }),
            onPointerDown: ss => {
              Zs.onPointerDown(as, ss)
            },
            onClick: () => {
              Zs.endsDrag() || (null === Gs || Gs === as ? ts(Gs === as ? null : as) : ps(Ms))
            }
          }, as)
        })), Es.map(((ss, Ms) => {
          var qs;
          const Ps = Us[ss],
            as = zs ? null : null !== (qs = Bs[Ws.length + Ms]) && void 0 !== qs ? qs : null;
          return (0, ds.jsx)(Av, {
            itemKey: ss,
            item: Ps,
            className: bs()("BedwarsEditTileLocked", `BedwarsTile-${Xs(Ps)}`),
            "data-qb-slot": Ws.length + Ms,
            title: Os("bedwarsShop:luckyLocked"),
            corner: (0, ds.jsxs)(ds.Fragment, {
              children: [as && (0, ds.jsx)(za.e, {
                keyCode: as,
                padHidesKey: !0
              }), Ps.badge && (0, ds.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, ds.jsx)(nb.c, {
                  text: Ps.badge.text
                })
              })]
            }),
            extra: (0, ds.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, ds.jsx)(gs.c, {
                name: "lock"
              })
            }),
            bar: (0, ds.jsx)(xv, {
              item: Ps,
              state: Xs(Ps),
              currency: os(Ps)
            }),
            onClick: ss => {
              null === Gs ? lv(ss.currentTarget) : ps(Ys.length - 1)
            }
          }, ss)
        })), Array.from({
          length: cs
        }, ((ss, Ms) => (0, ds.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Ws.length + Es.length + Ms,
          children: (0, ds.jsx)(gs.c, {
            name: "plus"
          })
        }, Ms))), Zs.dragging && Ss && (0, ds.jsx)("span", {
          ref: Zs.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Zs.dragging.x,
            top: Zs.dragging.y
          },
          children: (0, ds.jsx)(Hb, {
            item: Ms[Ss.categoryKey].items[Ss.itemKey]
          })
        })]
      })
    }
    var Rv = qs(2409);
    const yv = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      Cv = new Map([
        [Rv.f, "shield-halved"],
        [Rv.h, "gavel"],
        [Rv.l, "hammer"]
      ]);

    function ev(ss) {
      let {
        tabs: Ms,
        labels: qs,
        named: Ps,
        selectedCategoryKey: as,
        selectCategory: Ys,
        quickBuyDot: zs,
        disabled: Xs,
        editKey: os,
        manageLobby: Bs
      } = ss;
      const {
        t: Os
      } = (0, vs.H)();
      return (0, ds.jsxs)("nav", {
        className: bs()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Ps
        }),
        "data-pad-tabs": "2",
        children: [Ms.map(((ss, Ms) => {
          var vs;
          const {
            categoryKey: os,
            tab: Bs
          } = ss, Os = os === as, is = qs[Ms];
          return (0, ds.jsxs)("button", {
            type: "button",
            className: bs()("BedwarsShopTab", {
              BedwarsShopTabSelected: Os
            }),
            "aria-label": Ps ? void 0 : is,
            title: Ps ? void 0 : is,
            "aria-pressed": Os,
            disabled: Xs(ss),
            "data-pad-tab": !0,
            "data-pad-selected": Os ? "true" : void 0,
            "data-pad-default-focus": Os && (0, Lb.c)(os) || void 0,
            onClick: () => {
              Ys(os)
            },
            children: [(0, ds.jsx)(gs.c, {
              name: null === Bs ? null !== (vs = Cv.get(os)) && void 0 !== vs ? vs : "list" : yv[Bs]
            }), Ps && (0, ds.jsx)("span", {
              className: "BedwarsShopTabName",
              children: is
            }), "quickBuy" === Bs && !Os && zs && (0, ds.jsx)(Fs.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, os)
        })), os && (0, ds.jsx)("button", {
          type: "button",
          className: bs()("BedwarsShopTab", {
            BedwarsShopTabSelected: os.editing
          }),
          "aria-label": Os(os.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Os(os.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": os.editing,
          disabled: os.disabled,
          onClick: os.toggle,
          children: (0, ds.jsx)(gs.c, {
            name: os.editing ? "check" : "pen"
          })
        }), Bs && (0, ds.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Os("lobbyManageEntry:manageLobby"),
          title: Os("lobbyManageEntry:manageLobby"),
          onClick: Bs,
          "data-pad-destructive": !0,
          children: (0, ds.jsx)(gs.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function hv(ss) {
      var Ms;
      const qs = function(ss) {
          var Ms;
          const qs = (0, pv.f)(ss).find((ss => {
              let {
                tab: Ms
              } = ss;
              return "quickBuy" === Ms
            })),
            Ps = qs && (null === (Ms = ss[qs.categoryKey].bedwars) || void 0 === Ms ? void 0 : Ms.quickBuy);
          return qs && Ps ? {
            categoryKey: qs.categoryKey,
            ...Ps
          } : null
        }(ss),
        [as, Ys] = (0, Ps.useState)(null),
        bs = (0, Ps.useRef)(as);
      bs.current = as;
      const gs = null === qs || void 0 === qs ? void 0 : qs.pins,
        vs = (0, Ps.useRef)(gs);
      vs.current = gs;
      const [Fs, zs] = (0, Ps.useState)(null), Xs = () => {
        var ss;
        const Ms = bs.current;
        if (!Ms) return null;
        const qs = null !== (ss = vs.current) && void 0 !== ss ? ss : Ms.from;
        return Kv(Ms.pins, Ms.from) || Kv(Ms.pins, qs) ? null : (Qs.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Ms.pins
        }), qs)
      }, ds = () => {
        const ss = Xs();
        ss && zs(ss), Ys(null)
      }, os = null !== qs;
      (0, Ps.useEffect)((() => {
        !os && bs.current && ds()
      }), [os]), (0, Ps.useEffect)((() => () => {
        Xs()
      }), []);
      const Bs = null !== Fs && void 0 !== gs && Kv(gs, Fs);
      return Fs && !Bs && zs(null), {
        editable: qs,
        saving: Bs,
        draft: null !== (Ms = null === as || void 0 === as ? void 0 : as.pins) && void 0 !== Ms ? Ms : null,
        setDraft: ss => {
          Ys((Ms => Ms && {
            from: Ms.from,
            pins: ss
          }))
        },
        start: () => {
          qs && Ys({
            from: qs.pins,
            pins: [...qs.pins]
          })
        },
        finish: ds
      }
    }

    function Nv(ss) {
      let {
        scrollerRef: Ms
      } = ss;
      const qs = (0, Ps.useRef)(null),
        as = (0, Ps.useRef)(null);
      (0, Ps.useEffect)((() => {
        const ss = Ms.current,
          Ps = qs.current,
          Ys = as.current;
        if (!ss || !Ps || !Ys) return;
        const bs = () => {
          const Ms = ss.clientHeight / Math.max(1, ss.scrollHeight);
          Ps.classList.toggle("BedwarsShopScrollbarIdle", ss.scrollHeight - ss.clientHeight <= 1);
          const qs = Math.max(28, Math.round(Ps.clientHeight * Math.min(1, Ms))),
            as = Math.max(1, ss.scrollHeight - ss.clientHeight);
          Ys.style.height = `${qs}px`, Ys.style.transform = `translateY(${Math.round((Ps.clientHeight-qs)*ss.scrollTop/as)}px)`
        };
        bs(), ss.addEventListener("scroll", bs, {
          passive: !0
        });
        const gs = new ResizeObserver(bs);
        return gs.observe(ss), ss.firstElementChild && gs.observe(ss.firstElementChild), () => {
          ss.removeEventListener("scroll", bs), gs.disconnect()
        }
      }), [Ms]);
      return (0, ds.jsx)("div", {
        ref: qs,
        className: "BedwarsShopScrollbar",
        onPointerDown: ss => {
          const qs = Ms.current,
            Ps = as.current;
          if (!qs || !Ps || ss.target !== ss.currentTarget) return;
          const Ys = ss.clientY < Ps.getBoundingClientRect().top;
          qs.scrollBy({
            top: (Ys ? -1 : 1) * qs.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, ds.jsx)("div", {
          ref: as,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ss => {
            const Ps = Ms.current,
              Ys = qs.current,
              bs = as.current;
            if (!Ps || !Ys || !bs) return;
            ss.preventDefault(), ss.stopPropagation(), bs.setPointerCapture(ss.pointerId);
            const gs = ss.clientY,
              vs = Ps.scrollTop,
              Fs = (Ps.scrollHeight - Ps.clientHeight) / Math.max(1, Ys.clientHeight - bs.offsetHeight),
              zs = ss => {
                Ps.scrollTop = vs + (ss.clientY - gs) * Fs
              },
              Xs = () => {
                bs.removeEventListener("pointermove", zs), bs.removeEventListener("pointerup", Xs), bs.removeEventListener("pointercancel", Xs)
              };
            bs.addEventListener("pointermove", zs), bs.addEventListener("pointerup", Xs), bs.addEventListener("pointercancel", Xs)
          }
        })
      })
    }
    var uv = qs(36488),
      Vv = qs(36479),
      wv = qs(36485);

    function rv(ss) {
      let {
        currencyAmounts: Ms,
        fx: qs,
        onFxEnd: Ps
      } = ss;
      return (0, ds.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Ms && jv(Object.keys(Ms)).map((ss => {
          const as = Ms[ss];
          return as.hidden ? null : (0, ds.jsx)(mv, {
            currency: ss,
            info: as,
            fx: qs.filter((Ms => Ms.currency === ss)),
            onFxEnd: Ps
          }, ss)
        }))
      })
    }

    function jv(ss) {
      const Ms = ss => {
        const Ms = wv.c.indexOf(ss);
        return -1 === Ms ? wv.c.length : Ms
      };
      return [...ss].sort(((ss, qs) => Ms(ss) - Ms(qs)))
    }

    function mv(ss) {
      var Ms;
      let {
        currency: qs,
        info: as,
        fx: Ys,
        onFxEnd: gs
      } = ss;
      const vs = (0, Ps.useRef)(null),
        Fs = (0, Ps.useRef)(null);
      (0, Vv.f)(qs, Fs);
      const zs = (0, Vv.i)(qs, as.amount),
        Xs = null === (Ms = Ys.findLast((ss => null === ss.amount))) || void 0 === Ms ? void 0 : Ms.id;
      return (0, Ps.useEffect)((() => {
        var ss;
        void 0 !== Xs && (null === (ss = vs.current) || void 0 === ss || ss.animate([{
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
      }), [Xs]), (0, ds.jsxs)("span", {
        ref: vs,
        className: bs()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === zs
        }),
        title: qs,
        children: [(0, ds.jsx)(Bv, {
          currency: as,
          className: "BedwarsShopChipIcon",
          iconRef: Fs
        }), (0, ds.jsx)("b", {
          children: (0, uv.d)(zs, 4)
        }), Ys.map((ss => (0, ds.jsx)("i", {
          className: null === ss.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            gs(ss.id)
          },
          children: null !== ss.amount && `-${ss.amount}`
        }, ss.id)))]
      })
    }
    const sF = ["upgrades", "luckyUpgrades"],
      MF = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function qF(ss) {
      var Ms, qs, as;
      const {
        shopInfo: Ys,
        selectedCategoryKey: gs,
        selectCategory: Fs,
        canAfford: zs,
        currencyAmounts: os,
        awaitingPurchase: Bs,
        message: Os,
        renderCategoryRows: is,
        manageLobby: Ds
      } = ss, {
        t: ts
      } = (0, vs.H)(), {
        isTouchScreen: Gs
      } = (0, Hs.p)(["isTouchScreen"]), Zs = !0 === (null === (Ms = (0, nv.e)()) || void 0 === Ms ? void 0 : Ms.goldDot), Us = (0, Ps.useContext)(cv), Qs = (0, jq.p)(Xs.g) ? pv.b : pv.d, Ws = (0, pv.m)(Ys, Qs), Es = Ws > Qs.maxRows, cs = (0, Ps.useRef)(null), Ss = (0, Ps.useRef)(0), [ps, Ks] = (0, Ps.useState)(null), [ns, Is] = (0, Ps.useState)([]), [ks, xs] = (0, Ps.useState)([]), Ls = hv(Ys), Ts = Ls.draft, ls = (0, pv.f)(Ys), As = (0, Ps.useRef)(null), fs = ls.map((ss => {
        var Ms;
        let {
          categoryKey: qs,
          tab: Ps
        } = ss;
        return ts(null === Ps ? null !== (Ms = Ys[qs].customTitle) && void 0 !== Ms ? Ms : qs : `bedwarsShop:${Ps}`)
      })), Rs = function(ss, Ms) {
        const [qs, as] = (0, Ps.useState)(""), [Ys, bs] = (0, Ps.useState)("measureIcons"), gs = (0, Ps.useRef)(0);
        return (0, Ps.useLayoutEffect)((() => {
          const Ms = ss.current,
            qs = null === Ms || void 0 === Ms ? void 0 : Ms.querySelector(".BedwarsShopWallet");
          if (!Ms || !qs) return;
          const Ps = new ResizeObserver((() => {
            as(`${Ms.offsetWidth}:${qs.offsetWidth}`)
          }));
          return Ps.observe(Ms), Ps.observe(qs), () => {
            Ps.disconnect()
          }
        }), [ss]), (0, Ps.useLayoutEffect)((() => {
          bs("measureIcons")
        }), [qs, Ms]), (0, Ps.useLayoutEffect)((() => {
          const Ms = ss.current;
          Ms && 0 !== Ms.offsetWidth && ("measureIcons" === Ys ? (gs.current = Ms.offsetHeight, bs("measureNames")) : "measureNames" === Ys && bs(Ms.offsetHeight > gs.current || Ms.scrollWidth > Ms.clientWidth + 1 ? "icons" : "names"))
        }), [Ys, qs, ss]), "names" === Ys || "measureNames" === Ys
      }(As, [...fs, Ds && "manageLobby", Ls.editable && "editQuickBuy", Ts && "editing"].join()), ys = null === (qs = ls.find((ss => ss.categoryKey === gs))) || void 0 === qs ? void 0 : qs.tab, Cs = null === ys, es = Ys[gs].items, hs = (0, pv.g)(es), Ns = ss => zs(ss, (0, Wb.e)(ss, null)), us = ss => ss.currency ? null === os || void 0 === os ? void 0 : os[ss.currency] : void 0, Vs = (0, Ps.useRef)({
        props: ss,
        items: es,
        selectedTab: ys
      });
      Vs.current = {
        props: ss,
        items: es,
        selectedTab: ys
      }, (0, Ps.useEffect)((() => {
        var ss;
        null === (ss = cs.current) || void 0 === ss || ss.scrollTo({
          top: 0
        }), Ks(null)
      }), [gs]), (0, Sv.e)((ss => !Gs && MF.includes(ss.code) && !ss.ctrlKey && !ss.altKey && !ss.metaKey && !(0, Ev.isTypingInInput)()), (ss => {
        var Ms, qs;
        (ss.stopPropagation(), ss.repeat) || (null === (Ms = cs.current) || void 0 === Ms || null === (qs = Ms.querySelector(`.BedwarsTile[data-key-code="${ss.code}"]`)) || void 0 === qs || qs.click())
      }));
      const ws = ss => {
          Is((Ms => [...Ms, ss]))
        },
        rs = {
          attempt: (ss, Ms, qs) => {
            const {
              props: Ps,
              items: as,
              selectedTab: Ys
            } = Vs.current, bs = as[ss];
            if (!bs) return !1;
            if (qs && Ps.awaitingPurchase) return !0;
            const gs = (0, Wb.e)(bs, null),
              vs = (0, pv.q)(bs, Ps.canAfford(bs, gs));
            if ("buy" !== vs) return Ms.animate([{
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
            }), "short" === vs && bs.currency && ws({
              id: Ss.current++,
              currency: bs.currency,
              amount: null
            }), !1;
            Ps.buy(ss, bs), Ms.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), bs.currency && gs > 0 && ws({
              id: Ss.current++,
              currency: bs.currency,
              amount: gs
            });
            const Fs = Ms.querySelector(".BedwarsTileArtBox");
            if (Fs && Ys && !sF.includes(Ys)) {
              const ss = Fs.getBoundingClientRect(),
                Ms = {
                  id: Ss.current++,
                  item: bs,
                  left: ss.left,
                  top: ss.top,
                  size: ss.width,
                  drop: window.innerHeight - ss.top
                };
              xs((ss => [...ss, Ms]))
            }
            return !0
          },
          showTip: (ss, Ms) => {
            if (null === ss || null === Ms) return void Ks(null);
            const qs = Ms.getBoundingClientRect();
            Ks({
              itemKey: ss,
              left: qs.left + qs.width / 2,
              top: qs.top,
              bottom: qs.bottom
            })
          }
        },
        ms = (ss, Ms, qs) => {
          var Ps;
          const as = es[Ms];
          return (0, ds.jsx)(Tv, {
            itemKey: Ms,
            keyCode: null !== (Ps = MF[qs]) && void 0 !== Ps ? Ps : null,
            touch: Gs,
            item: as,
            state: (0, pv.q)(as, Ns(as)),
            currency: us(as),
            waiting: Bs,
            actions: rs
          }, ss)
        },
        sM = Ls.editable,
        MM = sM && {
          editing: null !== Ts,
          disabled: Ls.saving,
          toggle: () => {
            null === Ts ? Ls.start() : Ls.finish(), Fs(sM.categoryKey)
          }
        },
        qM = ps ? es[ps.itemKey] : void 0,
        PM = {
          "--bwRows": Math.min(Qs.maxRows, Ws),
          "--bwCols": Qs.columns,
          "--bwRepeat": "250ms"
        };
      return (0, ds.jsxs)("div", {
        className: bs()("BedwarsShopHost", {
          BedwarsShopTouch: Gs,
          BedwarsShopScrolls: Es
        }),
        style: PM,
        onPointerDownCapture: () => {
          Ks(null)
        },
        children: [(0, ds.jsxs)("div", {
          className: bs()("BedwarsShop", {
            BedwarsShopEditing: Ts
          }),
          children: [(0, ds.jsx)("div", {
            ref: Us,
            className: "BedwarsShopClose"
          }), (0, ds.jsxs)("header", {
            ref: As,
            className: "BedwarsShopHead",
            children: [(0, ds.jsx)(ev, {
              tabs: ls,
              labels: fs,
              named: Rs,
              selectedCategoryKey: gs,
              selectCategory: Fs,
              quickBuyDot: Zs,
              disabled: ss => {
                let {
                  categoryKey: Ms,
                  tab: qs
                } = ss;
                return null !== Ts && ! function(ss, Ms) {
                  return "quickBuy" === ss || Object.values(Ms).some((ss => {
                    var Ms;
                    return void 0 !== (null === (Ms = ss.bedwars) || void 0 === Ms ? void 0 : Ms.pin)
                  }))
                }(qs, Ys[Ms].items)
              },
              editKey: MM,
              manageLobby: Ds
            }), Ts && sM && MM && (0, ds.jsx)(Iv, {
              count: Ts.length,
              max: sM.maxPins,
              canReset: !Kv(Ts, sM.defaults),
              onReset: () => {
                Ls.setDraft([...sM.defaults])
              },
              onDone: MM.toggle
            }), !Ts && (0, ds.jsx)(rv, {
              currencyAmounts: os,
              fx: ns,
              onFxEnd: ss => {
                Is((Ms => Ms.filter((Ms => Ms.id !== ss))))
              }
            })]
          }), (0, ds.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, ds.jsx)("div", {
              ref: cs,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Ks(null)
              },
              children: (0, ds.jsxs)("div", {
                className: bs()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: hs.length > 0
                }),
                children: [Cs && (0, ds.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: is()
                }), hs.length > 0 && (0, ds.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": hs.length
                  },
                  children: hs.map(((ss, Ms) => {
                    let {
                      stat: qs,
                      itemKey: Ps
                    } = ss;
                    return ms(qs, Ps, Ms)
                  }))
                }), hs.length > 0 && (0, ds.jsx)("div", {
                  className: "BedwarsShopBoardLabel",
                  children: ts("bedwarsShop:teamUpgrades")
                }), Ts && sM && !Cs && (0, ds.jsx)(fv, {
                  shopInfo: Ys,
                  categoryKey: gs,
                  editable: sM,
                  draft: Ts,
                  setDraft: Ls.setDraft,
                  touch: Gs,
                  tileStateOf: ss => (0, pv.q)(ss, Ns(ss)),
                  currencyOf: us,
                  keyCodes: MF
                }, gs), !Ts && !Cs && (0, ds.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, pv.p)(es).map(((ss, Ms) => ms(ss, ss, hs.length + Ms)))
                })]
              })
            }), (0, ds.jsx)(Nv, {
              scrollerRef: cs
            })]
          }), Os]
        }), ps && qM && (0, ds.jsxs)("div", {
          className: bs()("BedwarsShopTip", {
            BedwarsShopTipBelow: ps.top < 120
          }),
          style: {
            "--bwTipX": `${ps.left}px`,
            top: ps.top < 120 ? ps.bottom : ps.top
          },
          children: [(0, ds.jsx)("b", {
            children: (0, ds.jsx)(nb.c, {
              text: null !== (as = qM.customTitle) && void 0 !== as ? as : ps.itemKey
            })
          }), (0, ds.jsx)(nb.c, {
            text: qM.description
          })]
        }), ks.map((ss => (0, ds.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ss.left,
            top: ss.top,
            width: ss.size,
            height: ss.size,
            "--bwDrop": `${ss.drop}px`
          },
          onAnimationEnd: () => {
            xs((Ms => Ms.filter((Ms => Ms.id !== ss.id))))
          },
          children: ss.item.image && (0, ds.jsx)(Hb, {
            item: ss.item
          })
        }, ss.id)))]
      })
    }

    function PF(ss) {
      let {
        currency: Ms,
        info: qs,
        smaller: as,
        show: Ys
      } = ss;
      const gs = (0, Ps.useRef)(null);
      (0, Vv.f)(Ms, gs, Ys);
      const vs = (0, Vv.i)(Ms, qs.amount);
      return (0, ds.jsxs)("div", {
        className: bs()("ShopCurrencyDiv", {
          SmallText: as
        }),
        children: [(0, ds.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, ds.jsx)("div", {
            ref: gs,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: qs.iconColour
            },
            children: (0, ds.jsx)(ov, {
              iconName: qs.icon
            })
          }), "\xa0", (0, uv.d)(vs, 6)]
        }), void 0 !== qs.subtext && qs.subtext.length > 0 && (0, ds.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, ds.jsx)(nb.c, {
            text: qs.subtext
          })
        })]
      })
    }
    class aF {
      constructor(ss) {
        this.info = ss
      }
      static fromShopInfo(ss) {
        const Ms = {};
        for (const qs in ss) {
          const Ps = !0 === ss[qs].redDot && !0 !== ss[qs].forceRemoveRedDot;
          Ms[qs] = {
            redDot: Ps,
            items: {}
          };
          for (const as in ss[qs].items) {
            const Ps = ss[qs].items[as],
              Ys = !0 === Ps.redDot && !0 !== Ps.forceRemoveRedDot;
            Ms[qs].items[as] = {
              redDot: Ys
            }
          }
        }
        return new aF(Ms)
      }
      anyCategoryHasRedDots() {
        for (const ss in this.info)
          if (this.categoryHasRedDot(ss)) return !0;
        return !1
      }
      doesCategoryExist(ss) {
        return !(0, uq.F)(this.info[ss])
      }
      categoryHasRedDot(ss) {
        return !0 === this.info[ss].redDot
      }
      updateCategoryRedDot(ss, Ms) {
        this.info[ss].redDot = Ms
      }
      doesItemExist(ss, Ms) {
        return this.doesCategoryExist(ss) && !(0, uq.F)(this.info[ss].items[Ms])
      }
      itemHasRedDot(ss, Ms) {
        return !0 === this.info[ss].items[Ms].redDot
      }
      updateItemRedDot(ss, Ms, qs) {
        this.info[ss].items[Ms].redDot = qs
      }
      shallowCopy() {
        return new aF(this.info)
      }
    }

    function YF(ss, Ms) {
      return `${ss}\x1f${Ms}`
    }

    function bF(ss, Ms, qs) {
      const Ps = aF.fromShopInfo(ss);
      for (const gs in ss) {
        var as;
        if (qs.doesCategoryExist(gs)) {
          (null === (as = Ms[gs]) || void 0 === as ? void 0 : as.redDot) === ss[gs].redDot && Ps.updateCategoryRedDot(gs, qs.categoryHasRedDot(gs));
          for (const as in ss[gs].items) {
            var Ys, bs;
            qs.doesItemExist(gs, as) && ((null === (Ys = Ms[gs]) || void 0 === Ys || null === (bs = Ys.items[as]) || void 0 === bs ? void 0 : bs.redDot) === ss[gs].items[as].redDot && Ps.updateItemRedDot(gs, as, qs.itemHasRedDot(gs, as)))
          }
        }
      }
      return Ps
    }

    function gF(ss, Ms, qs, Ps, as) {
      if (null !== Ms && !Ps) return Ms;
      if (null === qs || !ss[qs] || as && !Ps) {
        const Ms = (0, pv.h)(ss);
        return Ms.length > 0 ? Ms[0] : null
      }
      return qs
    }

    function vF(ss, Ms, qs) {
      if ((0, uq.F)(ss) || 0 === Object.keys(ss).length) return {
        shopInfo: {},
        redDotInfo: aF.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Ps,
        autoSelectCategory: as
      } = function(ss) {
        const Ms = ks.siteUsedData[ks.siteUsed].adConfig.showRewardedAds,
          qs = {};
        let Ps = null;
        for (const as in ss) {
          const Ys = ss[as],
            bs = {};
          let gs = !1;
          for (const ss in Ys.items) {
            const qs = Ys.items[ss];
            (0, Wb.l)(qs, Ms) && (bs[ss] = qs, gs = !0)
          }
          gs && (qs[as] = {
            ...Ys,
            items: bs
          }, !0 === Ys.autoSelectCategory && (Ps = as))
        }
        return {
          shopInfo: qs,
          autoSelectCategory: Ps
        }
      }(ss);
      return {
        shopInfo: Ps,
        redDotInfo: bF(Ps, Ms.shopInfo, Ms.redDotInfo),
        selectedCategoryKey: gF(Ps, as, Ms.selectedCategoryKey, qs, (0, pv.k)(Ps) && !(0, pv.k)(Ms.shopInfo))
      }
    }

    function FF(ss, Ms, qs, Ps, as) {
      const Ys = {},
        bs = (ss, Ms, bs, gs) => {
          var vs, Fs;
          const zs = YF(ss, Ms),
            Xs = null !== (vs = qs[zs]) && void 0 !== vs ? vs : qs[Ms];
          if (null !== (Fs = gs.userInput) && void 0 !== Fs && Fs.type) switch (gs.userInput.type) {
            case "dropdown": {
              var ds;
              const ss = !Xs || !gs.userInput.dropdownOptions.some((ss => (0, Wb.h)(ss) === Xs)),
                Ms = gs.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === bs || void 0 === bs || null === (ds = bs.userInput) || void 0 === ds ? void 0 : ds.type) || JSON.stringify(bs.userInput.dropdownOptions) !== JSON.stringify(gs.userInput.dropdownOptions)),
                qs = gs.userInput,
                Ps = !(0, uq.F)(qs.initialValue) && qs.dropdownOptions.some((ss => (0, Wb.h)(ss) === qs.initialValue));
              var os;
              if (ss || Ms)
                if (Ps) Ys[zs] = null !== (os = gs.userInput.initialValue) && void 0 !== os ? os : null;
                else gs.userInput.dropdownOptions.length > 0 ? Ys[zs] = (0, Wb.h)(gs.userInput.dropdownOptions[0]) : Ys[zs] = null;
              else Ys[zs] = Xs;
              return
            }
            case "text":
            case "number":
              var Bs, Os, is;
              if ((null === bs || void 0 === bs ? void 0 : bs.userInput) !== gs.userInput) Ys[zs] = null !== (Bs = null !== (Os = gs.userInput.initialValue) && void 0 !== Os ? Os : Xs) && void 0 !== Bs ? Bs : "";
              else Ys[zs] = null !== (is = null !== Xs && void 0 !== Xs ? Xs : gs.userInput.initialValue) && void 0 !== is ? is : "";
              return;
            case "color":
              var Ds, ts, Gs;
              if ((null === bs || void 0 === bs ? void 0 : bs.userInput) !== gs.userInput) Ys[zs] = null !== (Ds = null !== (ts = gs.userInput.initialValue) && void 0 !== ts ? ts : Xs) && void 0 !== Ds ? Ds : "#000000";
              else Ys[zs] = null !== (Gs = null !== Xs && void 0 !== Xs ? Xs : gs.userInput.initialValue) && void 0 !== Gs ? Gs : "#000000";
              return;
            case "player": {
              const ss = (0, Wb.j)(Ps, as, gs.userInput);
              return void(Xs && ss.includes(Xs) ? Ys[zs] = Xs : Ys[zs] = ss.length > 0 ? ss[0] : null)
            }
          }
        };
      for (const vs in ss)
        for (const qs in ss[vs].items) {
          var gs;
          const Ps = ss[vs].items[qs];
          bs(vs, qs, null === (gs = Ms[vs]) || void 0 === gs ? void 0 : gs.items[qs], Ps)
        }
      return Ys
    }
    const zF = (0, Ps.memo)((function(ss) {
      let {
        show: Ms
      } = ss;
      const qs = (0, oq.f)("players", BF),
        as = (0, oq.f)("players", OF),
        Ys = (0, Tb.b)(),
        [gs, vs] = (0, Ps.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: aF.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        Xs = (0, Ps.useRef)(""),
        os = (0, Ps.useRef)(null),
        Os = (0, Ps.useRef)(0),
        is = (0, Ps.useRef)(void 0),
        Ds = (0, Ps.useRef)(null),
        ts = (0, Ps.useRef)(gs),
        Zs = (0, Ps.useRef)(null),
        Us = (0, Ps.useRef)(!1),
        Ws = gs.redDotInfo.anyCategoryHasRedDots(),
        [Es, cs] = (0, Ps.useState)(null),
        Ss = (0, Ps.useRef)(!1);
      let ps = !1,
        Ks = 0,
        ns = 0;
      if (gs.currencyAmounts) {
        for (const ss in gs.currencyAmounts) {
          var Is;
          const Ms = gs.currencyAmounts[ss];
          Ms.hidden || (Ks++, (null === (Is = Ms.subtext) || void 0 === Is ? void 0 : Is.length) > 0 && ns++)
        }
        ps = Ks + ns > 4
      }(0, Ps.useEffect)((() => {
        Vq.l.ez("showShopIconRedDot", Ws, !0)
      }), [Ws]), (0, Ps.useEffect)((() => {
        Qs.gameBridge.send("setShopOpen", Ms), Ms || (clearTimeout(is.current), vs((ss => ss.awaitingPurchase ? {
          ...ss,
          awaitingPurchase: !1
        } : ss)))
      }), [Ms]), (0, Ps.useEffect)((() => () => {
        Qs.gameBridge.send("setShopOpen", !1), clearTimeout(is.current)
      }), []), (0, Ps.useEffect)((() => {
        var ss;
        ts.current = gs, (0, nv.c)((null !== (ss = Zs.current) && void 0 !== ss ? ss : gs).shopInfo, gs.currencyAmounts)
      }), [gs]), (0, Ps.useEffect)((() => {
        if (null === Es) return;
        return (0, xb.b)("pointerdown", (ss => {
          const Ms = ss.target;
          null !== Ms && void 0 !== Ms && Ms.closest(".ShopItem") || cs(null)
        }))
      }), [Es]);
      const ks = ss => {
          vs((Ms => ({
            ...Ms,
            ...ss
          })))
        },
        xs = ss => {
          var Ms;
          clearTimeout(null === (Ms = gs.onBoughtInfo) || void 0 === Ms ? void 0 : Ms.timeout);
          const qs = setTimeout((() => {
            ks({
              onBoughtInfo: null
            })
          }), Ab.c);
          Xs.current = ss, ks({
            onBoughtInfo: {
              text: ss,
              timeout: qs,
              categoryKey: os.current
            }
          })
        },
        Ls = ss => {
          const Ms = vF(ss, gs, !0);
          return (0 === Object.keys(Ms.shopInfo).length || Us.current && !(0, pv.k)(Ms.shopInfo)) && Hs.d.set({
            openEverythingMenuName: null
          }), {
            ...Ms,
            userInputsPerItem: FF(Ms.shopInfo, gs.shopInfo, gs.userInputsPerItem, qs, as)
          }
        },
        Ts = () => {
          var ss;
          return null !== (ss = Zs.current) && void 0 !== ss ? ss : gs
        },
        ls = ss => {
          const Ms = Ts(),
            qs = vF(ss, Ms, !1);
          Zs.current = qs, (0, nv.c)(qs.shopInfo, ts.current.currencyAmounts);
          const Ps = qs.redDotInfo.anyCategoryHasRedDots();
          Ps !== Ms.redDotInfo.anyCategoryHasRedDots() && Vq.l.ez("showShopIconRedDot", Ps, !0)
        },
        As = () => {
          const ss = Zs.current;
          null !== ss && (Zs.current = null, vs((Ms => {
            const Ps = FF(ss.shopInfo, Ms.shopInfo, Ms.userInputsPerItem, qs, as);
            return {
              ...Ms,
              ...ss,
              userInputsPerItem: Ps
            }
          })))
        },
        fs = (ss, Ms, qs) => {
          const Ps = gs.selectedCategoryKey,
            as = YF(Ps, ss),
            Ys = null !== qs && void 0 !== qs ? qs : gs.userInputsPerItem[as],
            bs = {
              categoryKey: Ps,
              itemKey: ss,
              userInput: Ys
            };
          if (os.current = Ps, Ms.isRewardedAd) {
            if (Date.now() - Os.current < 5e3) return;
            (0, uM.bb)((() => {
              var qs, Ps, Ys;
              console.log("bought rewarded ad");
              const gs = Zs.current,
                vs = (null !== gs && void 0 !== gs ? gs : ts.current).shopInfo,
                Fs = bs.categoryKey ? null === (qs = vs[bs.categoryKey]) || void 0 === qs ? void 0 : qs.items[ss] : null;
              if (!Fs || !Fs.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Ps = Ms.userInput) || void 0 === Ps ? void 0 : Ps.type) === (null === Fs || void 0 === Fs || null === (Ys = Fs.userInput) || void 0 === Ys ? void 0 : Ys.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: zs,
                userInputsPerItem: Xs
              } = ts.current, ds = Cs.current;
              bs.userInput = (null === gs ? Xs : FF(gs.shopInfo, zs, Xs, ds.playerIds, ds.localPlayerId))[as], Qs.gameBridge.send("buyShopItem", bs), Ms.onBoughtMessage && xs(Ms.onBoughtMessage)
            })), Os.current = Date.now()
          } else {
            Qs.gameBridge.send("buyShopItem", bs), ks({
              awaitingPurchase: !0
            }), clearTimeout(is.current), is.current = setTimeout((() => {
              Ds.current = null, ks({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ss = (0, Wb.e)(Ms, Ys);
            if (Ds.current = null, !isNaN(ss) && (0, Ab.g)(gs.currencyAmounts, Ms.currency)) {
              0 !== ss && (Ds.current = {
                currency: Ms.currency,
                amountBefore: gs.currencyAmounts[Ms.currency].amount
              });
              const qs = {
                ...gs.currencyAmounts
              };
              qs[Ms.currency].amount -= ss, ks({
                currencyAmounts: qs
              })
            }
            Ms.onBoughtMessage && xs(Ms.onBoughtMessage)
          }
        },
        Rs = (ss, Ms) => {
          if (null === Ms || !ss.shopInfo[Ms]) return ss;
          let qs = ss.redDotInfo;
          return qs.categoryHasRedDot(Ms) && (qs.updateCategoryRedDot(Ms, !1), qs = qs.shallowCopy()), {
            ...ss,
            selectedCategoryKey: Ms,
            redDotInfo: qs
          }
        },
        ys = ss => {
          As(), vs((Ms => Rs(Ms, ss)))
        };
      (0, Zq.f)(Lb.e, (() => {
        As(), vs((ss => {
          const Ms = (0, Lb.i)((0, pv.h)(ss.shopInfo), ss.selectedCategoryKey, (Ms => (0, Lb.d)(ss.shopInfo[Ms].items)));
          return Ms === ss.selectedCategoryKey ? ss : Rs(ss, Ms)
        }))
      })), (0, Zq.f)("showShopFromServer", (ss => {
        let {
          toggle: qs,
          QM: Ps
        } = ss;
        const as = 0 !== Object.keys(Ts().shopInfo).length;
        Ps && ys(Ps), !as || qs && Ms ? Hs.d.set({
          openEverythingMenuName: null
        }) : Hs.d.set({
          openEverythingMenuName: VM.q.SHOP
        })
      })), (0, Zq.f)(Ab.j, (ss => {
        ys(ss), Hs.d.set({
          openEverythingMenuName: VM.q.SHOP
        })
      })), (0, Zq.f)("closeShopOnDamaged", (() => {
        Ms && Hs.d.set({
          openEverythingMenuName: null
        })
      })), (0, Zq.f)("overShopInfo", (ss => {
        xs(ss)
      })), (0, Gs.h)("currencyAmounts", (ss => {
        var Ms;
        const qs = Ds.current;
        qs && (null === ss || void 0 === ss || null === (Ms = ss[qs.currency]) || void 0 === Ms ? void 0 : Ms.amount) === qs.amountBefore ? ks({
          currencyAmounts: ss
        }) : (Ds.current = null, ks({
          currencyAmounts: ss,
          awaitingPurchase: !1
        }))
      })), (0, Gs.h)("shopInfo", (ss => {
        Ms ? ks({
          ...Ls(ss),
          awaitingPurchase: !1
        }) : ls(ss)
      })), (0, Ps.useLayoutEffect)((() => {
        Ms && (Us.current = (0, pv.k)(Ts().shopInfo), As())
      }), [Ms]);
      const Cs = (0, Ps.useRef)({
        playerIds: qs,
        localPlayerId: as
      });
      (0, Ps.useEffect)((() => {
        Cs.current.playerIds === qs && Cs.current.localPlayerId === as || (Cs.current = {
          playerIds: qs,
          localPlayerId: as
        }, Ms ? vs((ss => {
          const Ms = Ls(ss.shopInfo);
          return {
            ...ss,
            ...Ms
          }
        })) : ls(Ts().shopInfo))
      }), [qs, as]);
      const es = gs.selectedCategoryKey,
        hs = (0, Rg.g)(),
        us = (ss, Ms) => (0, Ab.d)(gs.currencyAmounts, ss, Ms),
        Vs = (ss, Ms) => {
          var qs, Ps, as;
          const Ys = YF(es, ss),
            vs = gs.shopInfo[es].items[ss],
            Xs = hs ? vs : function(ss) {
              var Ms, qs, Ps, as, Ys;
              const bs = ss.ifHyperRankUnsold;
              if (!bs) return ss;
              return {
                ...ss,
                canBuy: null !== (Ms = bs.canBuy) && void 0 !== Ms ? Ms : ss.canBuy,
                buyButtonText: null !== (qs = bs.buyButtonText) && void 0 !== qs ? qs : ss.buyButtonText,
                customTitle: null !== (Ps = bs.customTitle) && void 0 !== Ps ? Ps : ss.customTitle,
                description: null !== (as = bs.description) && void 0 !== as ? as : ss.description,
                hidden: null !== (Ys = bs.hidden) && void 0 !== Ys ? Ys : ss.hidden
              }
            }(vs);
          if (Xs.hidden) return null;
          const os = gs.userInputsPerItem[Ys],
            Bs = (0, Wb.e)(Xs, os),
            Os = us(Xs, Bs),
            is = Xs.enchant,
            Ds = is ? (0, Ns.Hb)(null !== (qs = Xs.customTitle) && void 0 !== qs ? qs : ss, {
              colour: Ns.yb[is.tier]
            }) : null !== (Ps = Xs.customTitle) && void 0 !== Ps ? Ps : ss,
            ts = Ms => {
              const qs = null !== Ms && void 0 !== Ms ? Ms : os,
                Ps = void 0 !== Ms ? (0, Wb.e)(Xs, Ms) : Bs;
              us(Xs, Ps) && null !== qs && fs(ss, Xs, Ms);
              let as = gs.redDotInfo;
              as.itemHasRedDot(es, ss) && (as.updateItemRedDot(es, ss, !1), as = as.shallowCopy()), ks({
                redDotInfo: as
              })
            };
          return Xs.hyperRankOffer && !Xs.userInput ? (0, ds.jsx)(Ib.d, {
            title: Ds,
            buttonText: Xs.buyButtonText,
            onClick: () => {
              ts()
            }
          }, Ys) : (0, ds.jsxs)("div", {
            className: bs()("ShopItem", {
              ShopItemNoInput: !Xs.userInput,
              ShopItemNoInputCanBuy: !Xs.userInput && Os,
              ShopItemNoInputSelected: Xs.isSelected,
              ShopItemEnchant: !!is
            }),
            "data-pad-focusable": !Xs.userInput || void 0,
            "data-pad-unavailable": !Xs.userInput && !Os || void 0,
            "data-pad-repeat": null !== (as = (0, Lb.b)(Xs)) && void 0 !== as ? as : void 0,
            "data-pad-repeat-wait": gs.awaitingPurchase || void 0,
            onClick: () => {
              if (is && Ss.current) {
                if (Es !== Ys) return void cs(Ys);
                cs(null)
              }
              Xs.userInput || ts()
            },
            onPointerDown: ss => {
              is && (Ss.current = (0, cb.w)(ss))
            },
            onPointerEnter: ss => {
              is && !(0, cb.w)(ss) && cs(Ys)
            },
            onPointerLeave: ss => {
              is && !(0, cb.w)(ss) && cs((ss => ss === Ys ? null : ss))
            },
            style: {
              zIndex: Object.keys(gs.shopInfo[es].items).length - Ms
            },
            children: [gs.redDotInfo.itemHasRedDot(es, ss) && (0, ds.jsx)(Fs.d, {
              top: "-6px",
              right: "-6px"
            }), Xs.badge && (0, ds.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, ds.jsx)("div", {
                className: bs()("ShopBadgeMain", Xs.badge.type),
                children: (0, ds.jsx)(nb.c, {
                  text: Xs.badge.text
                })
              })
            }), (0, ds.jsx)("div", {
              className: "ShopItemLeft",
              children: Xs.image && (0, ds.jsx)(Hb, {
                item: Xs,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, ds.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, ds.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, ds.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, ds.jsx)(nb.c, {
                    text: Ds
                  })
                }), (0, ds.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, ds.jsx)(nb.c, {
                    text: Xs.description
                  })
                })]
              }), Xs.userInput && (0, ds.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ss => {
                  ss.stopPropagation()
                },
                children: [(0, ds.jsx)(dF, {
                  item: Xs,
                  currInput: os,
                  updateInput: Ms => {
                    ((ss, Ms, qs) => {
                      const Ps = YF(ss, Ms),
                        as = {
                          ...gs.userInputsPerItem
                        };
                      as[Ps] = qs, ks({
                        userInputsPerItem: as
                      })
                    })(es, ss, Ms)
                  },
                  onSubmit: ss => {
                    ts(ss)
                  }
                }), ("dropdown" !== Xs.userInput.type || !Xs.userInput.autoSubmit) && (0, ds.jsx)(zs.c, {
                  className: "ItemCostButton",
                  disabled: !Os && null !== os,
                  onClick: () => {
                    ts()
                  },
                  children: (0, ds.jsx)(XF, {
                    item: Xs,
                    cost: Bs,
                    currencyAmounts: gs.currencyAmounts
                  })
                })]
              })]
            }), !Xs.userInput && (0, ds.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, ds.jsx)(XF, {
                item: Xs,
                cost: Bs,
                currencyAmounts: gs.currencyAmounts
              })
            }), is && Es === Ys && (0, ds.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, ds.jsx)(nb.c, {
                text: Ds
              }), (0, ds.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, ds.jsx)(nb.c, {
                  text: (0, Eb.c)("", is.enchantments, is.enchantmentData)
                })
              })]
            })]
          }, Ys)
        },
        ws = function(ss) {
          for (const Ms in ss)
            if (ss[Ms].smp) return !0;
          return !1
        }(gs.shopInfo),
        rs = Pg(gs.shopInfo, es),
        ms = function(ss, Ms) {
          var qs;
          return !!Ms && !(null === (qs = ss[Ms]) || void 0 === qs || !qs.loadout)
        }(gs.shopInfo, es),
        sM = () => {
          (0, lb.c)({
            page: (0, lb.b)(),
            source: "shop"
          })
        },
        MM = (0, pv.k)(gs.shopInfo),
        qM = MM && Ms,
        PM = () => {
          var ss, qs;
          return (0, ds.jsxs)(ds.Fragment, {
            children: [(null === (ss = gs.shopInfo[es]) || void 0 === ss ? void 0 : ss.description) && (0, ds.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, ds.jsx)(nb.c, {
                text: gs.shopInfo[es].description
              })
            }), Ms && (0, ds.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Ab.n)(null === (qs = gs.shopInfo[es]) || void 0 === qs ? void 0 : qs.items).map(((ss, Ms) => Vs(ss, Ms)))
            })]
          })
        },
        aM = (0, ds.jsx)("div", {
          className: bs()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== gs.onBoughtInfo
          }),
          children: (0, ds.jsx)(nb.c, {
            text: Xs.current
          })
        });
      return (0, ds.jsxs)(Ub.e, {
        className: bs()("Menu ShopBody", {
          ShopBodyBedwars: qM
        }),
        show: Ms,
        children: [qM && gs.shopInfo[es] && (0, ds.jsx)(qF, {
          shopInfo: gs.shopInfo,
          selectedCategoryKey: es,
          selectCategory: ys,
          buy: fs,
          canAfford: us,
          currencyAmounts: gs.currencyAmounts,
          awaitingPurchase: gs.awaitingPurchase,
          message: aM,
          renderCategoryRows: PM,
          manageLobby: Ys ? sM : null
        }), 0 !== Object.keys(gs.shopInfo).length && !MM && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, ds.jsx)(Bs, {
              items: Yv(gs.shopInfo).map((ss => {
                var Ms;
                return ss === qv ? {
                  id: ss,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ss,
                  title: null !== (Ms = gs.shopInfo[ss].customTitle) && void 0 !== Ms ? Ms : ss,
                  redDot: gs.redDotInfo.categoryHasRedDot(ss)
                }
              })),
              link: Ys ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: sM
              } : void 0,
              selectedItemId: ms ? qv : es,
              onClick: ss => {
                ss !== qv ? ys(ss) : ms || ys(Pv(gs.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, Lb.c)(es)
            }), (0, ds.jsx)("div", {
              className: "MenuSideBarFooter",
              children: gs.currencyAmounts && Object.keys(gs.currencyAmounts).map((ss => {
                const qs = gs.currencyAmounts[ss];
                return qs.hidden ? null : (0, ds.jsx)(PF, {
                  currency: ss,
                  info: qs,
                  smaller: ps,
                  show: Ms
                }, ss)
              }))
            })]
          }), (0, ds.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [ws && (0, ds.jsx)(mg, {
              show: Ms,
              shopInfo: gs.shopInfo,
              selectedCategoryKey: es,
              buy: (ss, Ms, qs) => {
                fs(ss, Ms, qs)
              },
              canAfford: us,
              message: gs.onBoughtInfo
            }), ms && Ms && (0, ds.jsxs)(ds.Fragment, {
              children: [aM, (0, ds.jsx)(tv, {
                shopInfo: gs.shopInfo,
                selectedCategoryKey: es,
                selectCategory: ys,
                buy: fs,
                canAfford: us,
                currencyAmounts: gs.currencyAmounts
              })]
            }), null === rs && !ms && (0, ds.jsxs)(ds.Fragment, {
              children: [aM, (0, ds.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, ds.jsx)("div", {
                  className: "ShopItemsInner",
                  children: PM()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function XF(ss) {
      let {
        item: Ms,
        cost: qs,
        currencyAmounts: Ps
      } = ss;
      const as = !isNaN(qs) && 0 !== qs && (0, Ab.g)(Ps, Ms.currency);
      let Ys = null;
      return Ms.buyButtonText ? Ys = Ms.buyButtonText : as ? (Ys = qs, Ms.sell && (Ys = -1 * qs), Ys = Ys.toString()) : 0 === qs ? Ys = "Free" : Ms.isRewardedAd && (Ys = "Watch ad"), (0, uq.F)(Ys) || " " === Ys ? null : (0, ds.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [as && (0, ds.jsx)("div", {
          style: {
            color: Ps[Ms.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, ds.jsx)(ov, {
            iconName: Ps[Ms.currency].icon
          })
        }), (0, ds.jsx)("div", {
          className: "BuyItemCost",
          children: (0, ds.jsx)(nb.c, {
            text: Ys
          })
        })]
      })
    }

    function dF(ss) {
      let {
        item: Ms,
        currInput: qs,
        updateInput: as,
        onSubmit: Ys
      } = ss;
      const {
        t: bs
      } = (0, vs.H)(), gs = (0, Ps.useRef)(null);
      if ((0, Ps.useEffect)((() => {
          const ss = gs.current;
          ss && ss.value !== qs && document.activeElement !== ss && (ss.value = null !== qs && void 0 !== qs ? qs : "")
        }), [qs]), !Ms.userInput) return null;
      let Fs = Ms.userInput;
      if (Us.featureFlags.sanitizeShopInput && "text" === Ms.userInput.type && (Fs = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Fs.type || "number" === Fs.type) {
        var zs, Xs;
        console.assert(void 0 !== qs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Ms)}`);
        const ss = "text" === Fs.type && Fs.wordCharsOnly;
        return (0, ds.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, ds.jsx)(cs.e, {
            className: "ShopItemUserInputText",
            placeholderText: bs(Fs.placeholderText),
            defaultValue: qs,
            domRef: gs,
            onValueChange: (Ms, qs) => {
              !0 === ss && (Ms = (0, ma.nb)(Ms)), gs.current.value = Ms, as(Ms)
            },
            onEnter: Ys,
            type: Fs.type
          }, (null !== (zs = Fs.initialValue) && void 0 !== zs ? zs : "") + (null !== (Xs = Fs.placeholderText) && void 0 !== Xs ? Xs : ""))
        })
      }
      if ("dropdown" === Fs.type) {
        console.assert(void 0 !== qs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Ms)}`);
        const ss = Fs.autoSubmit;
        return (0, ds.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, ds.jsx)(Xq.d, {
            revealOnOpen: !0,
            options: Fs.dropdownOptions.map((ss => (0, Wb.h)(ss))),
            value: qs,
            onChange: Ms => {
              let {
                value: qs
              } = Ms;
              as(qs), ss && Ys(qs)
            }
          })
        })
      }
      return "player" === Fs.type ? (0, ds.jsx)(oF, {
        userInput: Fs,
        currInput: qs,
        updateInput: as
      }) : "color" === Fs.type ? (0, ds.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, ds.jsx)("input", {
          type: "color",
          value: qs,
          onChange: ss => {
            as(ss.target.value)
          }
        })
      }) : null
    }

    function oF(ss) {
      let {
        userInput: Ms,
        currInput: qs,
        updateInput: Ps
      } = ss;
      const as = (0, oq.h)("players"),
        Ys = (0, oq.h)("hiddenPlayerNames"),
        bs = (0, Wb.j)(as.ids, as.localId, Ms);
      return (0, ds.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, ds.jsx)(Xq.d, {
          revealOnOpen: !0,
          options: bs.map((ss => {
            const {
              name: Ms
            } = as.byId[ss];
            return {
              value: ss,
              label: null === Ms ? "" : (0, kb.d)(Ms, Ys)
            }
          })),
          value: qs,
          onChange: ss => {
            let {
              value: Ms
            } = ss;
            Ps(Ms)
          }
        })
      })
    }

    function BF(ss) {
      let {
        ids: Ms
      } = ss;
      return Ms
    }

    function OF(ss) {
      let {
        localId: Ms
      } = ss;
      return Ms
    }
    var JF = qs(1985);
    const iF = (0, qs(1755).g)((ss => ss.PadLobbyShortcuts)),
      DF = (0, Ps.lazy)((() => Promise.resolve().then((() => qs(6033))).then((ss => ({
        default: ss.Lobbyleaderboard
      }))))),
      tF = (0, Ps.lazy)((() => qs.e(283).then((() => qs(44550))).then((ss => ({
        default: ss.LobbyManageView
      })))));

    function GF(ss) {
      let {
        show: Ms
      } = ss;
      return Ms ? (0, ds.jsx)(ZF, {}) : null
    }

    function ZF() {
      const ss = (0, Tb.b)();
      return (0, ds.jsxs)(ds.Fragment, {
        children: [(0, ds.jsx)(iF, {}), (0, ds.jsxs)(Ps.Suspense, {
          fallback: (0, ds.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, ds.jsx)(Ss.c, {})
          }),
          children: [ss && (0, ds.jsx)(tF, {
            leaderboard: (0, ds.jsx)(DF, {})
          }), !ss && (0, ds.jsx)(DF, {})]
        })]
      })
    }
    var UF = qs(1894),
      QF = qs(3693),
      WF = qs(4781),
      EF = qs(1793),
      cF = qs(4717),
      SF = qs(4724),
      pF = qs(4846),
      HF = qs(3508);
    const KF = "storeRecentGiftRecipients",
      nF = new Map;

    function IF() {
      try {
        const ss = Kq.h.getItem(KF);
        return Array.isArray(ss) ? ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && ss.name.length > 0)).map((ss => ({
          name: ss.name,
          cosmetics: ss.cosmetics && "object" === typeof ss.cosmetics ? ss.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function kF(ss, Ms) {
      var qs;
      const [as, Ys] = (0, Ps.useState)(""), [bs, gs] = (0, Ps.useState)("search"), [vs, Fs] = (0, Ps.useState)(null), [zs, Xs] = (0, Ps.useState)(null), ds = (0, Ps.useRef)(null), os = (0, Ps.useRef)(null);
      (0, Ps.useEffect)((() => () => {
        ds.current && clearTimeout(ds.current)
      }), []), (0, Ps.useEffect)((() => {
        Ms || is()
      }), [Ms]);
      const Bs = null !== (qs = null === vs || void 0 === vs ? void 0 : vs.name) && void 0 !== qs ? qs : null;

      function Os() {
        ds.current && (clearTimeout(ds.current), ds.current = null)
      }

      function is() {
        Os(), Ys(""), gs("search"), Fs(null)
      }(0, Ps.useEffect)((() => {
        if (null === Bs || ss === xs.NULL_USER_CONTEXT) return;
        const Ms = Bs.toLowerCase();
        if (Ms === ss.getPlayerName().toLowerCase()) return void Xs({
          name: Bs,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const qs = nF.get(Ms);
        if (qs) return void Xs({
          name: Bs,
          result: qs
        });
        let Ps = !1;
        return async function(ss, Ms) {
          try {
            const qs = await (0, xs.postJsonWithMetricsCookiesAndJsonResponse)(`${NM.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: Ms
            }, {
              retries: 1
            }, ss.getMetricsCookies());
            if ("boolean" !== typeof(null === qs || void 0 === qs ? void 0 : qs.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(qs)}`);
            return qs
          } catch (qs) {
            return console.error("Failed to look up gift recipient:", qs), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(ss, Bs).catch((ss => (console.error("Gift recipient lookup failed:", ss), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((ss => {
          !0 !== ss.giftRecipientFound && "store:giftRecipientLookupFailed" === ss.giftRecipientError || nF.set(Ms, ss), Ps || Xs({
            name: Bs,
            result: ss
          })
        })), () => {
          Ps = !0
        }
      }), [Bs, ss]);
      const Ds = (0, Ps.useMemo)((() => {
        const ss = as.trim();
        if (!ss) return {
          status: "none"
        };
        if (!vs || vs.name !== ss || (null === zs || void 0 === zs ? void 0 : zs.name) !== vs.name) return {
          status: "pending",
          name: ss
        };
        const Ms = zs.result;
        return !1 === Ms.giftRecipientFound ? {
          status: "error",
          name: vs.name,
          error: Ms.giftRecipientError
        } : {
          status: "found",
          name: Ms.giftRecipientName,
          ownedPacks: Ms.giftRecipientOwnedPacks,
          hasSuperRank: Ms.giftRecipientHasSuperRank,
          isSubscriber: Ms.giftRecipientIsSubscriber
        }
      }), [as, vs, zs]);
      (0, Ps.useEffect)((() => {
        "found" === Ds.status && "typed" === (null === vs || void 0 === vs ? void 0 : vs.source) && os.current !== Ds.name && (os.current = Ds.name, (0, fM.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [Ds, vs]);
      const ts = (null === zs || void 0 === zs ? void 0 : zs.name) === (null === vs || void 0 === vs ? void 0 : vs.name) ? null === zs || void 0 === zs ? void 0 : zs.result : null,
        Gs = !0 === (null === ts || void 0 === ts ? void 0 : ts.giftRecipientFound) ? ts.giftRecipientCosmetics : null;
      return {
        query: as,
        via: bs,
        recipient: Ds,
        recipientCosmetics: Gs,
        type: function(ss) {
          Ys(ss), gs("search"), Os();
          const Ms = ss.trim();
          Ms ? ds.current = setTimeout((() => {
            Fs({
              name: Ms,
              source: "typed"
            })
          }), 400) : Fs(null)
        },
        choose: function(ss, Ms) {
          Os(), Ys(ss), gs("typed" === Ms ? "search" : "prefilled" === Ms ? "prefilled" : "suggestion"), Fs({
            name: ss,
            source: Ms
          }), "typed" !== Ms && "prefilled" !== Ms && (0, fM.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: Ms
          })
        },
        clear: is,
        recordGift: function(ss, Ms) {
          ! function(ss) {
            nF.delete(ss.toLowerCase())
          }(ss), Xs((qs => {
            if (!qs || qs.name.toLowerCase() !== ss.toLowerCase() || !0 !== qs.result.giftRecipientFound || "superRank" === Ms) return qs;
            const Ps = qs.result.giftRecipientOwnedPacks;
            return {
              ...qs,
              result: {
                ...qs.result,
                giftRecipientOwnedPacks: Ps.includes(Ms) ? Ps : [...Ps, Ms]
              }
            }
          }))
        }
      }
    }
    var xF = qs(3500),
      LF = qs(6045),
      TF = qs(933),
      lF = qs(4312);
    const AF = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var fF = qs(3408),
      RF = qs(747),
      yF = qs(4339),
      CF = qs(3729),
      eF = qs(4109);

    function hF(ss) {
      let {
        className: Ms,
        placeholderText: qs,
        giftRecipient: as,
        inputRef: Ys,
        text: bs
      } = ss;
      return (0, Ps.useEffect)((() => {
        Ys.current && Ys.current.value !== bs && (Ys.current.value = bs)
      }), [Ys, bs]), (0, ds.jsx)(cs.e, {
        className: Ms,
        domRef: Ys,
        placeholderText: qs,
        defaultValue: bs,
        maxLength: Rs.i,
        onValueChange: ss => {
          "gift" !== (0, HF.m)(as.query) && ss.trim() && (0, fM.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), as.type(ss)
        },
        onEnter: () => {
          var ss;
          const Ms = null === (ss = Ys.current) || void 0 === ss ? void 0 : ss.value.trim();
          Ms && as.choose(Ms, "typed")
        },
        blurOnEnter: !0
      })
    }

    function NF(ss) {
      let {
        cosmetics: Ms
      } = ss;
      return (0, ds.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, ds.jsx)(CF.c, {
          cosmetics: Ms
        })
      })
    }

    function uF(ss, Ms) {
      var qs, Ps;
      const as = null !== (qs = ss.friend) && void 0 !== qs ? qs : {
        isError: !1,
        name: ss.name,
        ranks: [],
        cosmetics: null !== (Ps = ss.cosmetics) && void 0 !== Ps ? Ps : {},
        nameColour: RF.c,
        location: {
          status: "noGamePlayed"
        }
      };
      return Ms ? {
        ...as,
        cosmetics: Ms
      } : as
    }

    function VF(ss) {
      let {
        pending: Ms
      } = ss;
      return (0, ds.jsx)("span", {
        className: "StoreRecipientLoader",
        children: Ms && (0, ds.jsx)(Ss.c, {})
      })
    }

    function wF(ss) {
      var Ms;
      let {
        selfName: qs,
        giftRecipient: as,
        suggestionsVersion: Ys,
        pulseSignal: Fs,
        disabled: Xs
      } = ss;
      const {
        t: os
      } = (0, vs.H)(), Bs = (0, UM.o)(), Os = (0, Ps.useRef)(null), is = (0, Ps.useRef)(null), Ds = (0, yF.e)(((ss, Ms) => {
        Ms.scrollLeft -= ss
      }), {
        mouseOnly: !0
      }), {
        query: ts,
        via: Gs,
        recipient: Zs,
        recipientCosmetics: Qs
      } = as, Ws = (0, HF.m)(ts), Es = (0, Ps.useMemo)((() => {
        const ss = Us.featureFlags.useSocialFeatures ? Bs.friends.filter((ss => !ss.isError)) : [];
        return (0, HF.i)({
          onlineFriends: (0, UM.i)(ss),
          recentRecipients: IF(),
          friends: ss,
          selfName: qs,
          max: 8
        })
      }), [Bs.friends, qs, Ys]), cs = ts.trim().toLowerCase(), Ss = "search" !== Gs && cs ? Es.find((ss => ss.name.toLowerCase() === cs)) : void 0, ps = Ss && "prefilled" === Gs ? [Ss, ...Es.filter((ss => ss !== Ss))] : Es, Hs = "" !== cs && !Ss, Ks = Hs ? ts : "", ns = ps.length > 0;
      (0, Ps.useEffect)((() => {
        Os.current && (Os.current.disabled = Xs)
      }), [Xs, Fs]);
      const Is = (0, Ps.useRef)(0);

      function ks() {
        "self" !== Ws && (0, fM.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), as.clear()
      }

      function xs(ss) {
        var Ms, qs;
        if (Xs) return;
        if (" " === ss.key || "Enter" === ss.key) return ss.preventDefault(), void ss.currentTarget.click();
        const Ps = Array.from(null !== (Ms = null === (qs = is.current) || void 0 === qs ? void 0 : qs.querySelectorAll("[role=radio]")) && void 0 !== Ms ? Ms : []),
          as = Ps.indexOf(ss.currentTarget);
        let Ys;
        "ArrowRight" === ss.key || "ArrowDown" === ss.key ? Ys = Ps[(as + 1) % Ps.length] : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? Ys = Ps[(as - 1 + Ps.length) % Ps.length] : "Home" === ss.key ? Ys = Ps[0] : "End" === ss.key && (Ys = Ps[Ps.length - 1]), Ys && (ss.preventDefault(), Ys.focus(), Ys.click())
      }(0, Ps.useEffect)((() => {
        var ss;
        Fs > Is.current && !Xs && (Is.current = Fs, null === (ss = Os.current) || void 0 === ss || ss.focus())
      }), [Fs, Xs]);
      const Ls = "self" === Ws,
        Ts = null !== (Ms = null === Ss || void 0 === Ss ? void 0 : Ss.name) && void 0 !== Ms ? Ms : null,
        ls = "error" === Zs.status ? Zs.error : null,
        As = "store:giftRecipientLookupFailed" === ls;
      return (0, ds.jsxs)("div", {
        className: bs()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: Xs,
          StoreRecipientStripNoChips: !ns
        }),
        children: [(0, ds.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: os("store:buyingFor")
        }), (0, ds.jsxs)("div", {
          ref: is,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": os("store:whoIsItFor"),
          children: [(0, ds.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": Ls,
            tabIndex: Xs || !Ls && null !== Ts ? -1 : 0,
            className: bs()("StoreRecipientMe", {
              StoreRecipientChecked: Ls
            }),
            onClick: () => {
              Xs || ks()
            },
            onKeyDown: xs,
            children: [(0, ds.jsx)(gs.c, {
              name: "user"
            }), " ", os("store:me")]
          }), ns && (0, ds.jsx)("div", {
            className: "StoreRecipientChips",
            ...Ds,
            children: ps.map((ss => {
              const Ms = ss === Ss;
              return (0, ds.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": Ms,
                tabIndex: !Xs && Ms ? 0 : -1,
                title: ss.name,
                className: bs()("StoreRecipientChip", {
                  StoreRecipientChecked: Ms
                }),
                onClick: () => {
                  Xs || function(ss) {
                    "gift" !== Ws && (0, fM.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), as.choose(ss.name, ss.kind)
                  }(ss)
                },
                onKeyDown: xs,
                children: (0, ds.jsx)(eF.g, {
                  playerSocialPreview: uF(ss, Ms ? Qs : null),
                  opensProfileCard: !1,
                  isFriend: null !== ss.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== ss.friend,
                  status: null === ss.friend ? null : void 0,
                  trailing: Ms ? (0, ds.jsx)(VF, {
                    pending: "pending" === Zs.status
                  }) : void 0
                })
              }, ss.name)
            }))
          })]
        }), (0, ds.jsxs)("div", {
          className: bs()("StoreRecipientSearch", {
            StoreRecipientChecked: Hs,
            StoreRecipientSearchPulse: Fs > 0 && !Hs,
            StoreRecipientSearchError: null !== ls && !As
          }),
          onClick: () => {
            var ss;
            null === (ss = Os.current) || void 0 === ss || ss.focus()
          },
          children: [Hs && "found" === Zs.status && Qs && (0, ds.jsx)(NF, {
            cosmetics: Qs
          }), !(Hs && "found" === Zs.status && Qs) && (0, ds.jsx)(gs.c, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, ds.jsx)(hF, {
            className: "StoreRecipientSearchInput",
            placeholderText: os("store:searchName"),
            giftRecipient: as,
            inputRef: Os,
            text: Ks
          }), Hs && (0, ds.jsx)(VF, {
            pending: "pending" === Zs.status
          }), Hs && (0, ds.jsx)("div", {
            ...(0, zs.X)({
              disabled: Xs
            }),
            "aria-label": os("store:clearRecipient"),
            title: os("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: ss => {
              ss.stopPropagation(), Xs || ks()
            },
            children: (0, ds.jsx)(gs.c, {
              name: "xmark"
            })
          })]
        }, Fs), ls && (0, ds.jsx)("div", {
          className: bs()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: As
          }),
          role: "status",
          children: os(ls)
        })]
      })
    }
    var rF = qs(11260),
      jF = qs(1909),
      mF = qs(5427),
      sz = qs(4933),
      Mz = qs(4303);

    function qz(ss) {
      let {
        wearer: Ms
      } = ss;
      return (0, ds.jsx)(Mz.c, {
        className: "HyperRankShowcase",
        wearer: Ms,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Pz = qs(11255),
      az = qs(3427);
    const Yz = qs.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function bz() {
      (0, az.i)(Yz, {
        lowPriority: !1
      })
    }

    function gz() {
      const {
        t: ss
      } = (0, vs.H)(), [Ms, qs] = (0, Ps.useState)("starting"), as = (0, Ps.useRef)(null), Ys = (0, Wq.c)(), bs = (0, Ps.useRef)(null), Fs = (0, Ps.useCallback)((() => {
        const ss = as.current;
        null !== ss.error && ss.load();
        const Ms = ss.play();
        bs.current = Ms, Ms.catch((ss => {
          (0, mF.e)("Failed to play Super Rank video", ss), Ys.current && bs.current === Ms && qs("failed")
        }))
      }), [Ys]);
      return (0, Ps.useEffect)((() => {
        const ss = as.current;
        let Ms;

        function qs() {
          clearTimeout(Ms), Ms = setTimeout(Fs, 3e3)
        }
        return Fs(), ss.addEventListener("ended", qs), () => {
          clearTimeout(Ms), ss.removeEventListener("ended", qs)
        }
      }), [Fs]), (0, ds.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, ds.jsx)("video", {
          ref: as,
          src: `${NM.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Yz,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Ms,
          onPlaying: () => {
            qs("playing")
          },
          onError: () => {
            qs("failed")
          }
        }), ("failed" === Ms || "loading" === Ms) && (0, ds.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, ds.jsx)(zs.c, {
            ariaLabel: ss("general:play"),
            loading: "loading" === Ms,
            onClick: () => {
              qs("loading"), Fs()
            },
            touchPressOn: "pointerup",
            children: (0, ds.jsx)(gs.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function vz(ss) {
      let {
        tierId: Ms,
        wearer: qs,
        onBack: Ps,
        cta: as,
        recipient: Ys,
        afterCta: gs
      } = ss;
      const {
        t: Fs
      } = (0, vs.H)(), Xs = "hyper" === (0, Vs.o)(Ms).look;
      return (0, ds.jsxs)("div", {
        className: bs()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Xs
        }),
        children: [(0, ds.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, ds.jsx)(zs.b, {
            className: "StoreDetailBackButton",
            onClick: Ps,
            padBack: !0,
            children: Fs("general:back")
          }), (0, ds.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ds.jsx)(Vs.f, {
              tierId: Ms
            })
          }), Ys]
        }), (0, ds.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Xs && (0, ds.jsx)(qz, {
            wearer: qs
          }), !Xs && (0, ds.jsx)(gz, {}), (0, ds.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Xs && (0, ds.jsx)(Pz.e, {}), !Xs && (0, ds.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, ds.jsx)(sz.e, {
                tierId: Ms
              })
            }), (0, ds.jsxs)("div", {
              className: "StoreTileActions",
              children: [as, gs]
            })]
          })]
        })]
      })
    }
    var Fz = qs(11248);

    function zz() {
      const {
        t: ss
      } = (0, vs.H)();
      return (0, ds.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, ds.jsxs)("li", {
          children: [(0, ds.jsx)(gs.c, {
            name: "check"
          }), (0, ds.jsx)(rF.f, {
            text: ss("store:colourfulNames")
          })]
        }), (0, ds.jsxs)("li", {
          children: [(0, ds.jsx)(gs.c, {
            name: "check"
          }), ss("store:perkCapes")]
        }), (0, ds.jsxs)("li", {
          children: [(0, ds.jsx)(gs.c, {
            name: "check"
          }), ss("store:perkNoAdverts")]
        }), (0, ds.jsxs)("li", {
          children: [(0, ds.jsx)(gs.c, {
            name: "check"
          }), ss("store:perkFriends", {
            count: (0, lM.b)(["super"])
          })]
        })]
      })
    }

    function Xz(ss, Ms) {
      return 1 === Ms ? ss("store:oneDayLeft") : ss("store:daysLeft", {
        days: Ms
      })
    }

    function dz(ss) {
      let {
        daysLeft: Ms,
        totalDays: qs,
        urgent: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), Ys = qs > 0 ? Math.min(1, Math.max(.03, Ms / qs)) : 1;
      return (0, ds.jsxs)("div", {
        className: bs()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Ps
        }),
        children: [(0, ds.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Xz(as, Ms)
        }), (0, ds.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, ds.jsx)("i", {
            style: {
              width: 100 * Ys + "%"
            }
          })
        })]
      })
    }

    function oz(ss) {
      var Ms;
      let {
        state: qs,
        urgent: as,
        daysLeft: Ys,
        totalDays: gs,
        recipientHasSuperRank: Fs,
        busy: zs,
        highlight: Xs,
        onOpen: os,
        onAct: Bs,
        onNeedRecipient: Os,
        wearer: is,
        live: Ds
      } = ss;
      const {
        t: ts
      } = (0, vs.H)(), Gs = Date.now(), Zs = (0, Vs.r)(Gs), Qs = "hyper" === Zs.look, Ws = Qs ? void 0 : bz, Es = (0, rF.n)(qs), cs = (0, Vs.s)(Gs), {
        days: Ss
      } = cs.product, ps = ts("store:recipientHasSuperRank", {
        giftDays: Ss
      }), Hs = null === (Ms = TM("subscribed" === qs)) || void 0 === Ms ? void 0 : Ms.text, Ks = Qs && !Es && "subscribed" !== qs && "pending" !== qs && (0, zM.subscriptionsSold)() && !(0, Us.isMobileApp)(), [ns, Is] = (0, Ps.useState)(!0);
      return (0, ds.jsxs)("div", {
        className: bs()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Es,
          StoreSuperRankTileUrgent: "recharge" === qs && as,
          StoreSuperRankTileWithChip: Fs,
          StoreSuperRankTileGiftReady: "gift" === qs,
          StoreHyperRankTile: Qs
        }),
        ...(0, rF.j)(ts(Zs.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Ws,
        onFocus: Ws,
        onClick: os,
        children: [Qs && (0, ds.jsx)(Mz.c, {
          className: "StoreHyperRankTileStage",
          wearer: is,
          active: Ds,
          turnable: !0
        }), !Qs && (0, ds.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Zs.artUrl})`
          }
        }), Es && (0, ds.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ds.jsxs)("div", {
          className: "StoreTileContent",
          children: [Fs && (0, ds.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: ps,
            children: ps
          }), (0, ds.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, ds.jsx)(Vs.f, {
              tierId: (0, ws.i)(Gs).id
            })
          }), Es && (0, ds.jsx)("div", {
            className: "StoreTilePitch",
            children: ts("store:giftPitch", {
              days: Ss
            })
          }), "recharge" === qs && (0, ds.jsx)(dz, {
            daysLeft: Ys,
            totalDays: gs,
            urgent: as
          }), Hs && (0, ds.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, ds.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Hs
            })
          }), Qs && (0, ds.jsx)(Pz.h, {}), !Qs && (0, ds.jsx)(zz, {}), (0, ds.jsxs)("div", {
            className: "StoreTileActions",
            children: [Ks && (0, ds.jsx)(Fz.d, {
              onOfferedChange: Is
            }), (0, jF.d)(cs.product.tierId, Gs) && (0, ds.jsx)(rF.i, {
              state: qs,
              item: "superRank",
              price: cs.price,
              busy: zs,
              highlight: Xs,
              secondary: Ks && ns,
              onAct: Bs,
              onNeedRecipient: Os
            }), "needsRecipient" === qs && (0, ds.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: ts("store:pickRecipientFirst")
            }), "recharge" === qs && as && (0, ds.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Ys ? ts("store:endsInOneDay") : ts("store:endsInDays", {
                days: Ys
              })
            })]
          })]
        })]
      })
    }
    var Bz = qs(1891),
      Oz = qs(1803),
      Jz = qs(4350),
      iz = qs(5413);

    function Dz() {
      return (0, ds.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var tz = qs(1800),
      Gz = qs(1900),
      Zz = qs(36498),
      Uz = qs(4123);

    function Qz(ss) {
      let {
        character: Ms,
        drawn: qs,
        onDrawn: as
      } = ss;
      const Ys = (0, Ps.useRef)(null),
        gs = (0, Zz.e)(Ms);
      return (0, ds.jsx)("div", {
        className: bs()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: qs
        }),
        children: (0, ds.jsx)(Ps.Suspense, {
          fallback: null,
          children: (0, ds.jsx)(Uz.c, {
            ref: Ys,
            framing: "store",
            turntableFromYaw: qs ? gs.yaw : null,
            onReady: () => {
              var ss, qs;
              null === (ss = Ys.current) || void 0 === ss || ss.setOrbit(gs), null === (qs = Ys.current) || void 0 === qs || qs.setAllCosmetics(Gz.b[Ms].cosmetics)
            },
            onDrawn: as
          })
        })
      })
    }
    var Wz = qs(4911),
      Ez = qs(4860),
      cz = qs(4862);
    const Sz = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      pz = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Hz(ss) {
      var Ms;
      let {
        tile: qs,
        design: as,
        seasonPass: Ys,
        canGoLive: Fs,
        live: zs,
        busy: Xs,
        highlight: os,
        onLiveStart: Bs,
        onLiveEnd: Os,
        onOpen: is,
        onAct: Ds,
        onNeedRecipient: ts
      } = ss;
      const {
        t: Gs
      } = (0, vs.H)(), {
        pack: Zs,
        state: Us
      } = qs, Qs = UF.e[Zs], Ws = (0, UF.i)(Zs), Es = (0, fF.s)(Zs), cs = cF.f[Es], Ss = pz.has(Es), {
        tier: ps
      } = Qs, Hs = (0, cz.g)(Zs), Ks = "legendary" === ps || "mythic" === ps || "ultra" === ps, ns = (0, Ps.useRef)(null);
      (0, tz.b)(ns, "epic" === ps || Ks || Ss);
      const [Is, ks] = (0, Ps.useState)(!1);
      return !zs && Is && ks(!1), (0, ds.jsxs)("div", {
        ref: ns,
        className: bs()("StoreCharacterCard", `StoreCharacterCard${as}`, Sz[ps], {
          StoreCharacterCardOwned: "owned" === Us || "recipientOwns" === Us,
          StoreCharacterCardGift: (0, rF.n)(Us),
          StoreCharacterCardItem: void 0 === Ws
        }),
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || !Fs || zs || void 0 === Ws || Bs()
        },
        onPointerLeave: Os,
        children: [(0, ds.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: cs && (0, ds.jsx)(cs, {
            simple: !0
          })
        }), Ks && (0, ds.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, ds.jsxs)(fs.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Bz.h)({
            kind: "pack",
            pack: Zs
          }, Date.now()),
          "data-store-item": Zs,
          onClick: ss => {
            (0, Oz.b)(ss) && (ss.preventDefault(), is())
          },
          children: [(0, ds.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, ds.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, ds.jsx)("div", {
              className: bs()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Is
              }),
              style: {
                backgroundImage: `url(${(0,fF.w)(Zs)})`
              }
            }), zs && void 0 !== Ws && (0, ds.jsx)(Qz, {
              character: Ws,
              drawn: Is,
              onDrawn: () => {
                ks(!0)
              }
            })]
          }), (0, ds.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Ms = Qs.displayName) && void 0 !== Ms ? Ms : Zs
          }), (0, ds.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, ds.jsx)(Wz.b, {
              tier: ps
            }), Hs && (0, ds.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, ds.jsx)(gs.c, {
                name: "film"
              }), Gs("packPerks:badgeAnimated")]
            }), null !== Ys && (0, Jz.G)(Ys, Zs) && (0, ds.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: Gs("store:inBlockPass", {
                emoji: Ys.emoji
              })
            })]
          })]
        }), (0, ds.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Ss && (0, ds.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, ds.jsx)(Dz, {})
        }), (0, ds.jsx)(Ez.c, {
          pack: Zs,
          iconOnly: !0,
          className: bs()({
            PackAnimatedBadgeBelowOwned: "owned" === Us
          })
        }), "owned" === Us && (0, ds.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Gs("general:owned"),
          "aria-label": Gs("general:owned"),
          children: (0, ds.jsx)(gs.c, {
            name: "check"
          })
        }), (0, ds.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, ds.jsx)(rF.i, {
            state: Us,
            item: Zs,
            price: (0, QF.c)(Zs),
            busy: Xs,
            highlight: os,
            onAct: Ds,
            onNeedRecipient: ts
          })
        })]
      })
    }

    function Kz(ss) {
      let {
        tiles: Ms,
        busy: qs,
        highlightItem: as,
        onOpen: Ys,
        onAct: bs,
        onNeedRecipient: gs,
        livePack: vs,
        setLivePack: Fs
      } = ss;
      const zs = (0, iz.q)("storeCharacterCardFoil"),
        Xs = (0, iz.q)("storeCharacterCardSpotlight"),
        os = zs ? "Foil" : Xs ? "Spotlight" : "Showcase",
        [Bs] = (0, Ps.useState)(lF.e),
        Os = (0, zb.f)(Date.now());
      return (0, ds.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Ms.map((ss => (0, ds.jsx)(Hz, {
          tile: ss,
          design: os,
          seasonPass: Os,
          canGoLive: !Bs,
          live: vs === ss.pack,
          busy: qs,
          highlight: as === ss.pack,
          onLiveStart: () => {
            Fs(ss.pack)
          },
          onLiveEnd: () => {
            Fs((Ms => Ms === ss.pack ? null : Ms))
          },
          onOpen: () => {
            Ys(ss.pack)
          },
          onAct: () => {
            bs(ss.pack)
          },
          onNeedRecipient: gs
        }, ss.pack)))
      })
    }
    var nz = qs(36514);

    function Iz(ss) {
      let {
        title: Ms
      } = ss;
      return (0, ds.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, ds.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Ms
        })
      })
    }

    function kz(ss) {
      let {
        mountAtOnce: Ms,
        children: qs
      } = ss;
      const as = (0, Ps.useRef)(null),
        [Ys, bs] = (0, Ps.useState)(Ms),
        gs = (0, nz.b)();
      return (0, Ps.useLayoutEffect)((() => {
        const ss = as.current;
        ss && ss.getBoundingClientRect().top < ss.parentElement.getBoundingClientRect().bottom && bs(!0)
      }), []), Ys || gs ? (0, ds.jsx)(ds.Fragment, {
        children: qs
      }) : (0, ds.jsx)("div", {
        ref: as
      })
    }

    function xz(ss) {
      let {
        layout: Ms,
        mountAtOnce: qs,
        bundleGift: as,
        superRankTotalDays: Ys,
        busy: bs,
        highlightItem: gs,
        onOpen: Fs,
        onAct: zs,
        onNeedRecipient: Xs,
        dailyDropTile: os,
        dealBanner: Bs,
        rankWearer: Os
      } = ss;
      const {
        t: is
      } = (0, vs.H)(), Ds = Ms.packs.filter((ss => void 0 === (0, UF.i)(ss.pack) && !(0, UF.m)(ss.pack))), ts = Ms.packs.filter((ss => void 0 !== (0, UF.i)(ss.pack))), Gs = Ms.packs.filter((ss => (0, UF.m)(ss.pack))), [Zs, Us] = (0, Ps.useState)(null), Qs = null === Zs;
      return (0, ds.jsxs)(ds.Fragment, {
        children: [(0, ds.jsx)(nM.d, {
          className: "StoreSuperGems",
          gift: as,
          highlightSku: gs,
          leadingTile: os,
          afterLeadingTile: Bs
        }), null !== Ms.superRank && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(Iz, {
            title: is("store:rank")
          }), (0, ds.jsx)(oz, {
            state: Ms.superRank.state,
            urgent: Ms.superRank.urgent,
            daysLeft: Ms.superRankDaysLeft,
            totalDays: Ys,
            recipientHasSuperRank: Ms.recipientHasSuperRank,
            wearer: Os,
            live: Qs,
            busy: bs,
            highlight: "superRank" === gs,
            onOpen: () => {
              Fs("superRank")
            },
            onAct: () => {
              zs("superRank")
            },
            onNeedRecipient: Xs
          })]
        }), (0, ds.jsxs)(kz, {
          mountAtOnce: qs,
          children: [(0, ds.jsx)(Iz, {
            title: is("store:bundles")
          }), (0, ds.jsx)("div", {
            className: "StorePackGrid",
            children: Ds.map((ss => (0, ds.jsx)(rF.b, {
              pack: ss.pack,
              state: ss.state,
              busy: bs,
              onOpen: () => {
                Fs(ss.pack)
              },
              onAct: () => {
                zs(ss.pack)
              },
              onNeedRecipient: Xs
            }, ss.pack)))
          }), (0, ds.jsxs)(kz, {
            mountAtOnce: qs,
            children: [(0, ds.jsx)(Iz, {
              title: is("store:characters")
            }), (0, ds.jsx)(Kz, {
              tiles: ts,
              busy: bs,
              highlightItem: gs,
              onOpen: Fs,
              onAct: zs,
              onNeedRecipient: Xs,
              livePack: Zs,
              setLivePack: Us
            }), Gs.length > 0 && (0, ds.jsxs)(ds.Fragment, {
              children: [(0, ds.jsx)(Iz, {
                title: is("store:premiumItems")
              }), (0, ds.jsx)(Kz, {
                tiles: Gs,
                busy: bs,
                highlightItem: gs,
                onOpen: Fs,
                onAct: zs,
                onNeedRecipient: Xs,
                livePack: Zs,
                setLivePack: Us
              })]
            })]
          })]
        })]
      })
    }

    function Lz(ss) {
      let {
        giftName: Ms,
        onChooseRecipient: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return Ms ? (0, ds.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Ps("store:giftFor", {
          name: Ms
        }),
        children: [HF.d, " ", Ps("store:giftFor", {
          name: Ms
        })]
      }) : (0, ds.jsxs)("div", {
        ...(0, zs.X)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: qs,
        children: [HF.d, " ", Ps("store:chooseRecipient")]
      })
    }

    function Tz(ss) {
      return (0, ws.d)(Date.now()) ? (0, ds.jsx)(Az, {
        ...ss
      }) : (0, ds.jsx)(lz, {
        ...ss
      })
    }

    function lz(ss) {
      let {
        state: Ms,
        wearer: qs,
        mode: Ps,
        giftName: as,
        busy: Ys,
        highlight: bs,
        purchaseError: gs,
        onBack: Fs,
        onChooseRecipient: zs,
        onAct: Xs
      } = ss;
      const {
        t: os
      } = (0, vs.H)(), Bs = TM("gift" !== Ps);
      return (0, ds.jsx)(vz, {
        tierId: us.p.id,
        wearer: qs,
        onBack: Fs,
        recipient: "gift" === Ps && (0, ds.jsx)(Lz, {
          giftName: as,
          onChooseRecipient: zs
        }),
        cta: (0, ds.jsx)(rF.i, {
          state: Ms,
          item: "superRank",
          price: (0, Vs.s)(Date.now()).price,
          busy: Ys,
          highlight: bs,
          onAct: Xs,
          onNeedRecipient: zs
        }),
        afterCta: (0, ds.jsxs)(ds.Fragment, {
          children: [Bs && (0, ds.jsx)("span", {
            className: "StoreTileNote",
            children: Bs.text
          }), (null === Bs || void 0 === Bs ? void 0 : Bs.manageUrl) && (0, ds.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Bs.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: os("payments:manageSubscription")
          }), gs && (0, ds.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: os(gs)
          })]
        })
      })
    }

    function Az(ss) {
      let {
        state: Ms,
        daysLeft: qs,
        wearer: as,
        mode: Ys,
        giftName: bs,
        busy: gs,
        highlight: Fs,
        purchaseError: zs,
        onBack: Xs,
        onChooseRecipient: os,
        onAct: Bs
      } = ss;
      const {
        t: Os
      } = (0, vs.H)(), is = Date.now(), Ds = "gift" !== Ys, ts = Ds && "subscribed" === Ms, Gs = Ds && !ts && "pending" !== Ms && (0, zM.subscriptionsSold)(), [Zs, Us] = (0, Ps.useState)(!0);
      return (0, ds.jsx)(vz, {
        tierId: us.e.id,
        wearer: as,
        onBack: Xs,
        recipient: !Ds && (0, ds.jsx)(Lz, {
          giftName: bs,
          onChooseRecipient: os
        }),
        cta: (0, ds.jsxs)(ds.Fragment, {
          children: ["recharge" === Ms && qs > 0 && (0, ds.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Xz(Os, qs)
          }), Gs && (0, ds.jsx)(Fz.d, {
            onOfferedChange: Us
          }), Ds && (0, ds.jsx)(kM, {
            showing: !0
          }), !ts && (0, jF.d)(us.e.id, is) && (0, ds.jsx)(rF.i, {
            state: Ms,
            item: "superRank",
            price: (0, Vs.s)(is).price,
            busy: gs,
            highlight: Fs,
            secondary: Gs && Zs,
            onAct: Bs,
            onNeedRecipient: os
          })]
        }),
        afterCta: zs && (0, ds.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Os(zs)
        })
      })
    }
    var fz = qs(4891);
    var Rz = qs(4024);

    function yz(ss) {
      let {
        state: Ms,
        view: qs,
        claiming: as,
        onOpen: Ys
      } = ss;
      const {
        t: gs
      } = (0, vs.H)(), Xs = (0, Ps.useRef)(null), os = "ready" === qs.kind;
      return (0, tz.b)(Xs, os), (0, ds.jsxs)("div", {
        ref: Xs,
        className: bs()("DailyDropTile", {
          DailyDropTileReady: os
        }),
        children: [os && (0, ds.jsx)(Fs.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, ds.jsx)("div", {
          className: "DailyDropTileTitle",
          children: gs("dailyDrop:name")
        }), (0, ds.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, ds.jsx)(Rz.e, {
            className: "DailyDropTileBlock"
          }), (0, ds.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, ds.jsx)("span", {
              children: gs("dailyDrop:basicItems")
            }), " ", (0, ds.jsx)("span", {
              children: gs("dailyDrop:collected", {
                count: Ms.collected.length,
                total: Ms.total
              })
            })]
          })]
        }), "ready" === qs.kind && (0, ds.jsx)(zs.j, {
          className: "DailyDropTileOpen",
          onClick: Ys,
          loading: as,
          children: gs("dailyDrop:open")
        }), "waiting" === qs.kind && (0, ds.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: gs("dailyDrop:nextIn", {
            count: qs.hours
          })
        })]
      })
    }
    var Cz = qs(3482),
      ez = qs(2632);
    const hz = Math.PI / 180;

    function Nz(ss) {
      return ss / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function uz(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Ps = (ss / (2 * Math.PI / qs) % qs + qs) % qs;
      let as = null,
        Ys = 1 / 0;
      for (let bs = 0; bs < qs; bs++) {
        if (!Ms[bs]) continue;
        const ss = Math.abs(bs - Ps),
          gs = Math.min(ss, qs - ss);
        gs < Ys && (as = bs, Ys = gs)
      }
      return as
    }

    function Vz(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Ps = uz(ss, Ms, qs);
      if (null === Ps) return ss;
      const as = Nz(Ps, qs) - ss;
      return ss + as - 2 * Math.PI * Math.round(as / (2 * Math.PI))
    }
    const wz = 32;

    function rz(ss) {
      if (0 === ss.width || 0 === ss.height) return !0;
      const Ms = document.createElement("canvas");
      Ms.width = wz, Ms.height = wz;
      const qs = Ms.getContext("2d", {
        willReadFrequently: !0
      });
      if (!qs) return !0;
      qs.drawImage(ss, 0, 0, wz, wz);
      const {
        data: Ps
      } = qs.getImageData(0, 0, wz, wz);
      for (let as = 3; as < Ps.length; as += 4)
        if (Ps[as] > 0) return !1;
      return !0
    }

    function jz(ss) {
      ss.width = 0, ss.height = 0
    }

    function mz() {
      return "hidden" === document.visibilityState
    }
    async function sX(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (mz() ? new Promise((ss => {
          const Ms = () => {
            mz() || (document.removeEventListener("visibilitychange", Ms), ss())
          };
          document.addEventListener("visibilitychange", Ms)
        })) : Promise.resolve());
        const qs = Math.min(Ms(), 1e3);
        if (qs <= 0) return null;
        const Ps = await ss.captureFrame(qs);
        if (null !== Ps || !mz()) return null !== Ps && rz(Ps) ? (jz(Ps), null) : Ps
      }
    }
    async function MX(ss, Ms) {
      const qs = performance.now();
      let Ps = 0,
        as = mz() ? qs : null;
      const Ys = () => {
          mz() ? as ??= performance.now() : null !== as && (Ps += performance.now() - as, as = null)
        },
        bs = () => {
          const ss = performance.now();
          return 3e3 - (ss - qs - Ps - (null === as ? 0 : ss - as))
        };
      document.addEventListener("visibilitychange", Ys);
      try {
        let qs = await sX(ss);
        for (; null === qs && Ms() && bs() > 0;) qs = await sX(ss, bs);
        return qs
      } finally {
        document.removeEventListener("visibilitychange", Ys)
      }
    }

    function qX(ss) {
      let {
        cosmetics: Ms
      } = ss;
      return (0, ds.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, ds.jsx)(CF.c, {
          cosmetics: Ms
        })
      })
    }

    function PX(ss) {
      let {
        worn: Ms,
        Cq: qs,
        eq: as,
        prompting: Ys,
        className: Fs
      } = ss;
      const {
        t: zs
      } = (0, vs.H)(), Xs = (0, Ps.useRef)(null), [os, Bs] = (0, Ps.useState)(null), [Os, is] = (0, Ps.useState)(!1), [Ds, ts] = (0, Ps.useState)(!1), Gs = (0, Ps.useRef)([]), Zs = (0, Ps.useRef)(null), Us = (0, Ps.useRef)(0), Qs = (0, Ps.useRef)(null), Ws = (0, Ps.useRef)(!0), Es = (0, Ps.useCallback)((() => {
        const ss = Zs.current,
          Ms = Gs.current,
          qs = uz(Us.current, Ms),
          Ps = null === qs ? null : Ms[qs],
          as = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
        ss && Ps && as && (ss.width === Ps.width && ss.height === Ps.height || (ss.width = Ps.width, ss.height = Ps.height), as.clearRect(0, 0, ss.width, ss.height), as.drawImage(Ps, 0, 0))
      }), []);
      async function cs(ss, Ms) {
        const qs = performance.now(),
          Ps = () => Xs.current === ss;
        let as = 0;
        for (const Ys of function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Ms = [],
              qs = new Set;
            for (let Ps = ss / 2; Ps >= 1 && Number.isInteger(Ps); Ps /= 2)
              for (let as = 0; as < ss; as += Ps) qs.has(as) || (qs.add(as), Ms.push(as));
            for (let Ps = 0; Ps < ss; Ps++) qs.has(Ps) || Ms.push(Ps);
            return Ms
          }()) {
          if (!Ps()) break;
          ss.turnCamera(Nz(Ys));
          const qs = 0 === Ys ? await MX(Ms, Ps) : await sX(Ms);
          if (!Ps()) {
            null !== qs && jz(qs);
            break
          }
          if (null !== qs) Gs.current[Ys] = qs, as++, 0 === Ys && Bs("stills");
          else if (0 === Ys) break
        }
        as > 0 && console.info(`Lucky Skin Block's Before: ${as} stills in ${Math.round(performance.now()-qs)} ms`)
      }

      function ps(ss) {
        var Ms, qs;
        (null === (Ms = Qs.current) || void 0 === Ms ? void 0 : Ms.pointerId) === ss.pointerId && (Qs.current = null, Ws.current || (Us.current = Vz(Us.current, Gs.current), Es(), null === (qs = Xs.current) || void 0 === qs || qs.turnCamera(Us.current)))
      }(0, Ps.useEffect)((() => {
        "stills" === os && Es()
      }), [os, Es]), (0, Ps.useEffect)((() => () => {
        for (const ss of Gs.current) ss && jz(ss);
        Gs.current = []
      }), []);
      const Hs = Ys && !Ds,
        Ks = Hs ? {
          onPointerDown: ss => {
            null === Qs.current && (ss.currentTarget.setPointerCapture(ss.pointerId), Qs.current = {
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startTurn: Us.current
            })
          },
          onPointerMove: ss => {
            const Ms = Qs.current;
            var qs;
            null !== Ms && Ms.pointerId === ss.pointerId && (Us.current = Ms.startTurn - (ss.clientX - Ms.startX) * hz, Es(), Ws.current || null === (qs = Xs.current) || void 0 === qs || qs.turnCamera(Us.current))
          },
          onPointerUp: ps,
          onPointerCancel: ps
        } : {};
      return (0, ds.jsxs)("div", {
        className: bs()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Hs
        }, Fs),
        children: [(0, ds.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, ds.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Ks,
            children: ["stills" === os && (0, ds.jsx)("canvas", {
              ref: Zs,
              className: "DailyDropRevealBeforeStill"
            }), "head" === os && (0, ds.jsx)(qX, {
              cosmetics: Ms
            }), null === os && (0, ds.jsx)(Ss.c, {})]
          }), (0, ds.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: zs("dailyDrop:before")
          })]
        }), (0, ds.jsx)(gs.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, ds.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, ds.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, ds.jsx)("div", {
              className: bs()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Os
              }),
              children: (0, ds.jsx)(Ps.Suspense, {
                fallback: null,
                children: (0, ds.jsx)(Uz.c, {
                  onNoWebGl: () => {
                    Bs("head"), ts(!0)
                  },
                  ref: Xs,
                  onReady: () => {
                    var ss, qs;
                    null === (ss = Xs.current) || void 0 === ss || ss.resetCamera(), null === (qs = Xs.current) || void 0 === qs || qs.setAllCosmetics(Ms)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ss = Xs.current;
                        if (!ss) return;
                        const Ms = ss.getDevTools();
                        try {
                          Ms && await cs(ss, Ms)
                        } catch (Ys) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Ys)
                        } finally {
                          Ws.current = !1
                        }
                        if (Xs.current !== ss) return;
                        Gs.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Sq.p)("daily_drop.before_head", "no_front_still"), Bs("head")), null === Qs.current && (Us.current = Vz(Us.current, Gs.current)), ss.turnCamera(Us.current), Es(), ss.updateCosmetic(qs, as);
                        const Ps = new Promise((ss => {
                          setTimeout(ss, 1e4)
                        }));
                        await Promise.race([ss.ensureReadyForCapture(qs), Ps]).catch((ss => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ss)
                        })), Xs.current === ss && is(!0)
                      }()
                    }))
                  }
                })
              })
            }), Ds && (sg.N.includes(qs) ? (0, ds.jsx)(qX, {
              cosmetics: {
                ...Ms,
                [qs]: as
              }
            }) : (0, ds.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Cz.k)(qs,as).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !Os && !Ds && (0, ds.jsx)(Ss.c, {}), (0, ds.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Ks
            })]
          }), (0, ds.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: zs("dailyDrop:after")
          })]
        })]
      })
    }
    const aX = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      YX = {
        opening: 900,
        shrinking: 700
      };

    function bX(ss) {
      let {
        drop: Ms,
        onClose: qs
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), {
        userContext: Ys
      } = (0, ts.b)(), {
        state: Fs,
        view: Xs
      } = (0, Sq.x)(), [os, Bs] = (0, Ps.useState)("closed"), [Os] = (0, Ps.useState)((() => ({
        ...Ys.getPlayerCosmetics()
      }))), [is] = (0, Ps.useState)((() => (0, Sq.h)(Ms, Os))), [Ds, Gs] = (0, Ps.useState)(!1), [Zs, Us] = (0, Ps.useState)(!1), [Qs] = (0, Ps.useState)((() => null === Fs ? Promise.resolve(null) : Iq(Fs))), [Ws, Es] = (0, Ps.useState)(null), cs = (0, Wq.c)(), {
        gameState: Ss
      } = (0, Hs.p)(["gameState"]);
      async function ps() {
        const ss = await Qs;
        cs.current && (null === ss ? (qs(), async function(ss) {
          let Ms = null;
          try {
            const qs = await nq();
            null === ss || ss.remindersOn || null !== Kq.h.getItem(qs) || (Ms = qs)
          } catch (Ps) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Ps)
          }
          if (null === Ms) return void await (0, pq.f)("dailyDrop");
          const qs = Ms;
          await (0, pq.f)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Kq.h.setItem(qs, !0), xq(null)
            }
          })
        }(Fs)) : ((0, pq.c)(), Es(ss), Bs("remind")))
      }

      function Ks(ss) {
        null !== Ws && function(ss, Ms) {
          Kq.h.setItem(ss.askedKey, !0), (0, Qq.h)(), (0, Sq.p)("daily_drop.remind", Ms ? "yes" : "no"), Ms && xq(ss.requester)
        }(Ws, ss), qs()
      }(0, Ps.useEffect)((() => {
        (0, Sq.p)("daily_drop.reveal_step", os)
      }), [os]), (0, Ps.useEffect)((() => {
        const ss = YX[os];
        if (void 0 === ss) return;
        const Ms = setTimeout((() => {
          Bs(aX[os])
        }), ss);
        return () => {
          clearTimeout(Ms)
        }
      }), [os]);
      const ns = as(`dailyDrop:kind_${is.Cq}`),
        Is = Fs && as("dailyDrop:collected", {
          count: Fs.collected.length,
          total: Fs.total
        }),
        ks = "revealed" === os || "shrinking" === os,
        xs = "equip" !== os && "remind" !== os;
      return (0, ds.jsx)(Zb.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === os ? () => {
          Ks(!1)
        } : qs,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, ds.jsxs)("div", {
          className: bs()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === os,
            DailyDropRevealShrinking: "shrinking" === os,
            DailyDropRevealFiguresShown: "shrinking" === os || "equip" === os || "remind" === os
          }),
          children: [(0, ds.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, ds.jsx)(PX, {
              className: "DailyDropRevealStageFigures",
              worn: Os,
              Cq: is.Cq,
              eq: is.eq,
              prompting: !xs
            }), ("closed" === os || "opening" === os) && (0, ds.jsx)(Rz.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === os
            }), ks && (0, ds.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, ds.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Cz.k)(is.Cq,is.eq).previewTex}.png`,
                alt: ns,
                draggable: !1
              })
            })]
          }), xs && (0, ds.jsxs)(ds.Fragment, {
            children: [(0, ds.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, ds.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: ks ? ns : as("dailyDrop:name")
              }), "closed" === os && (0, ds.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: as("dailyDrop:tapToOpen")
              }), "revealed" === os && (0, ds.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: as("dailyDrop:tapToContinue")
              })]
            }), (0, ds.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": as("closed" === os ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Bs(aX[os])
              }
            })]
          }), "equip" === os && (0, ds.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ds.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ns
            }), (0, ds.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: as("dailyDrop:equipQuestion")
            }), (0, ds.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ds.jsx)(zs.c, {
                className: "DailyDropRevealButton",
                disabled: Ds,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Sq.p)("daily_drop.not_now", Ms), ps()
                },
                children: as("dailyDrop:notNow")
              }), (0, ds.jsx)(zs.c, {
                className: "DailyDropRevealButton",
                loading: Ds,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Sq.p)("daily_drop.equip", Ms), Gs(!0), Us(!1);
                    try {
                      await (0, Sq.f)(Ys, is.Cq, is.eq)
                    } catch (ss) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ss), Gs(!1), void Us(!0)
                    }
                    await ps()
                  }()
                },
                children: as("dailyDrop:equip")
              })]
            }), Zs && (0, ds.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: as("dailyDrop:equipFailed")
            }), !(0, Hs.g)(Ss) && (0, ds.jsxs)(ez.b, {
              disabled: Ds,
              onClick: () => {
                var ss;
                (0, Sq.p)("daily_drop.customise", Ms), ss = is.Cq, Vq.l.ez(Bb, ss), Hs.d.set({
                  openEverythingMenuName: VM.q.CUSTOMISATION
                }), qs()
              },
              children: [as("dailyDrop:customise"), " ", (0, ds.jsx)(gs.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Is && (0, ds.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Is, "waiting" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && ` \xb7 ${as("dailyDrop:nextInInline",{count:Xs.hours})}`]
            })]
          }), "remind" === os && (0, ds.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ds.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: as("dailyDrop:remindTitle")
            }), (0, ds.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: as("dailyDrop:remindSubtitle")
            }), (0, ds.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ds.jsx)(zs.c, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Ks(!1)
                },
                children: as("dailyDrop:remindNo")
              }), (0, ds.jsx)(zs.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Ks(!0)
                },
                children: as("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function gX(ss, Ms) {
      const {
        t: qs
      } = (0, vs.H)(), as = function(ss, Ms) {
        const {
          state: qs,
          view: as
        } = (0, Sq.x)(), [Ys, bs] = (0, Ps.useState)(!1), [gs, vs] = (0, Ps.useState)(!1), [Fs, zs] = (0, Ps.useState)(null), Xs = (0, Ps.useRef)(null), ds = (0, Ps.useRef)(!1), os = Ms && "ready" === (null === as || void 0 === as ? void 0 : as.kind);
        (0, Ps.useEffect)((() => {
          ss ? os && !ds.current && (ds.current = !0, (0, Sq.p)("daily_drop.shown", "tile")) : ds.current = !1
        }), [ss, os]), (0, Ps.useEffect)((() => {
          ss || (Ds(), vs(!1))
        }), [ss]);
        const Bs = ss && null === Fs && !(0, Sq.o)(as);
        (0, Ps.useEffect)((() => {
          Bs && Hs.d.set({
            openEverythingMenuName: VM.q.CUSTOMISATION
          })
        }), [Bs]);
        const Os = (0, Ps.useRef)(!1),
          is = (0, Ps.useRef)(ss);

        function Ds() {
          null !== Xs.current && (Xs.current = null, zs(null))
        }
        return is.current = ss, {
          state: qs,
          view: as,
          claiming: Ys,
          claimFailed: gs,
          reveal: Fs,
          open: async function() {
            if (!Os.current) {
              Os.current = !0, bs(!0), vs(!1);
              try {
                const {
                  state: ss,
                  drop: Ms
                } = await (0, Sq.e)();
                if (null === ss || null === Ms) return;
                if (!is.current) return;
                (0, Sq.p)("daily_drop.open", Ms), Xs.current = {
                  state: ss,
                  drop: Ms
                }, zs(Xs.current)
              } catch (ss) {
                console.error("Failed to claim the Lucky Skin Block", ss), is.current && vs(!0)
              } finally {
                Os.current = !1, bs(!1)
              }
            }
          },
          closeReveal: Ds
        }
      }(ss, Ms);
      return {
        shown: (0, Sq.o)(as.view) || null !== as.reveal,
        tile: as.state && as.view && (0, ds.jsx)(yz, {
          state: as.state,
          view: as.view,
          claiming: as.claiming,
          onOpen: as.open
        }),
        claimFailed: as.claimFailed && (0, ds.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: qs("dailyDrop:claimFailed")
        }),
        reveal: as.reveal && (0, ds.jsx)(bX, {
          drop: as.reveal.drop,
          onClose: as.closeReveal
        })
      }
    }

    function vX(ss) {
      let {
        show: Ms
      } = ss;
      const qs = gX(Ms, Ms);
      return (0, xM.B)(Ms && qs.shown, (0, xM.D)(), (ss => {
        (0, Sq.p)("daily_drop.store_only_open", ss)
      })), Ms && qs.shown ? (0, ds.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [qs.claimFailed, qs.tile && (0, ds.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: qs.tile
        }), qs.reveal]
      }) : null
    }
    var FX = qs(4037),
      zX = qs(4794),
      XX = qs(36516),
      dX = qs(36528);

    function oX(ss) {
      let {
        view: Ms,
        highlight: qs,
        scrollSignal: as,
        onScrolledIntoView: Ys
      } = ss;
      const {
        t: bs
      } = (0, vs.H)(), {
        purchaseUnderWay: gs,
        notice: Fs,
        needsLogin: zs,
        buyPack: Xs
      } = (0, dX.f)("banner");
      (0, FX.P)(Ms.arm, "banner");
      const os = (0, Ps.useRef)(null);
      return (0, Ps.useEffect)((() => {
        var ss;
        as > 0 && (null === (ss = os.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }), Ys())
      }), [as]), (0, ds.jsxs)("div", {
        ref: os,
        className: "NewPlayerDealBanner",
        children: [(0, ds.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, ds.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: bs("newPlayerDeal:title")
          }), (0, ds.jsx)(XX.e, {
            endsAt: Ms.endsAt
          })]
        }), (0, ds.jsx)(XX.f, {
          view: Ms,
          needsLogin: zs,
          busy: gs,
          highlight: qs,
          onBuy: ss => {
            Xs(Ms, ss)
          }
        }), (0, ds.jsx)(zX.f, {
          notice: Fs,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    qs(36520);
    var BX = qs(3769),
      OX = qs(4046);

    function JX(ss) {
      let {
        wallet: Ms,
        close: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return (0, ds.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, ds.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, ds.jsx)("span", {
            children: Ps("newPlayerDeal:giftable")
          }), (0, ds.jsx)(BX.e, {
            amount: (0, PM.getGiftableBalance)(Ms)
          }), (0, ds.jsx)("span", {
            children: Ps("newPlayerDeal:ungiftable")
          }), (0, ds.jsx)(BX.e, {
            amount: Ms.ungiftable
          })]
        }), (0, ds.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Ps("newPlayerDeal:ungiftableWhy")
        }), (0, ds.jsx)(zs.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: qs,
          children: Ps("general:ok")
        })]
      })
    }

    function iX(ss) {
      qM.NotificationProvider.showCustomPopup({
        body: Ms => (0, ds.jsx)(JX, {
          wallet: ss,
          close: Ms
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const DX = {
      kind: "board"
    };
    let tX = !1;

    function GX(ss) {
      return "found" === ss.status || "error" === ss.status && "store:giftRecipientLookupFailed" === ss.error ? ss.name : null
    }(0, xM.w)(cM.prefetchBillingOfferings);
    const ZX = (0, Ps.memo)((function(ss) {
      var Ms;
      let {
        show: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), {
        userContext: gs
      } = (0, ts.b)(), Fs = (0, zM.usePurchasesAllowed)(), zs = gs !== xs.NULL_USER_CONTEXT, Xs = kF(gs, as), [os, Bs] = (0, Zs.d)(), {
        page: Os,
        urlMode: is,
        goTo: Ds
      } = (0, xF.d)(), Gs = function(ss) {
        return "superRank" === ss.kind ? "superRank" : "pack" === ss.kind ? ss.pack : null
      }(Os), {
        openEverythingMenuName: Us,
        gameState: Qs
      } = (0, Hs.p)(["openEverythingMenuName", "gameState"]), Ws = null !== Us, Es = "landingPage" === Qs;
      ! function(ss, Ms) {
        const [as] = (0, Ps.useState)(lF.e), [Ys, bs] = (0, Ps.useState)(!1);
        as && Ms && !Ys && bs(!0);
        const gs = (0, Da.B)(),
          vs = as && Ys && ss && !gs;
        (0, Ps.useEffect)((() => {
          if (!vs) return;
          let ss = null,
            Ms = null,
            Ps = null;
          const as = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, BM.getBillingClient)().purchaseUnderWay,
            Ys = () => {
              var qs;
              null === (qs = Ps) || void 0 === qs || qs(), Ps = null, null !== ss && (clearTimeout(ss), ss = null), null !== Ms && (clearTimeout(Ms), Ms = null)
            },
            bs = () => {
              (0, LF.q)(!1), (0, LF.m)(!1), Ys(), ss = setTimeout((() => {
                ss = null, Ps = (0, TF.c)((() => {
                  Ps = null, as() ? bs() : ((0, LF.q)(!0), Ms = setTimeout((() => {
                    Ms = null, Ps = (0, TF.c)((() => {
                      Ps = null, as() ? bs() : (0, LF.m)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => qs(6033))).then((ss => {
                    ss.startBackgroundGameSetup()
                  }), (ss => {
                    console.warn("Background game setup: its chunk failed to load", ss)
                  })))
                }))
              }), 2e3)
            };
          for (const qs of AF) window.addEventListener(qs, bs, {
            capture: !0,
            passive: !0
          });
          return bs(), () => {
            for (const ss of AF) window.removeEventListener(ss, bs, {
              capture: !0
            });
            Ys(), (0, LF.q)(!1), (0, LF.m)(!1)
          }
        }), [vs])
      }(as && Ws && Es, "pack" === Os.kind), (0, FM.k)(as), (0, Ps.useEffect)((() => {
        Ws && (0, cM.prefetchBillingOfferings)()
      }), [Ws]), (0, Ps.useEffect)((() => {
        Ws && !as && Es && (0, fF.y)()
      }), [Ws, as, Es]);
      const [cs, Ss] = (0, Ps.useState)(0), [ps, Ks] = (0, Ps.useState)(null), [ns, Is] = (0, Ps.useState)(null), [ks, Ls] = (0, Ps.useState)(null), [Ts, ls] = (0, Ps.useState)(null), [fs, Rs] = (0, Ps.useState)(0), ys = (0, Ps.useRef)(null), Cs = (0, Ps.useRef)(null), es = (0, Ps.useRef)(null), hs = (0, Ps.useRef)(null), Ns = (0, Ps.useRef)(!1), us = (0, xM.D)(), ws = (0, Ps.useRef)(0);

      function rs() {
        Ss((ss => ss + 1))
      }(0, Ps.useEffect)((() => {
        if (as) {
          if (tX = !0, (0, xM.l)(), us && us.seq !== ws.current) {
            var ss;
            ws.current = us.seq, "loginResume" !== us.source && (0, xM.A)();
            const Ms = (0, xM.b)(us);
            is || Ds(Ms), ls(null !== (ss = us.highlight) && void 0 !== ss ? ss : null);
            const qs = "newPlayerDeal" === us.source || "loginResume" === us.source && void 0 !== us.highlight && (0, FX.h)(gs).includes(us.highlight);
            Rs((ss => qs ? ss + 1 : 0)), Is(null), "gift" === us.mode && us.giftRecipientName ? Xs.choose(us.giftRecipientName, "prefilled") : Xs.clear(), "gift" !== us.mode || us.giftRecipientName || rs()
          }
        } else Rs(0)
      }), [as, us]), (0, xM.B)(as, us, (ss => {
        (0, fM.reportAnalyticsClick)({
          id: "store.open",
          value: ss
        })
      }));
      const ms = (0, FX.O)(),
        sM = null !== Ts && null === ms && null === (0, FX.j)((0, FX.d)(gs)) && (0, FX.h)(gs).includes(Ts);
      (0, Ps.useEffect)((() => {
        if (!Ts) return;
        const ss = setTimeout((() => {
          ls(null)
        }), sM ? 15e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [Ts, sM]), (0, Ps.useLayoutEffect)((() => {
        const ss = ys.current;
        if (!as || !ss) return es.current = null, void(hs.current = null);
        var Ms;
        if (Gs) es.current = Gs, null === (Ms = ss.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Ms || Ms.focus();
        else if (es.current) {
          const Ms = hs.current;
          null !== Ms && (ss.scrollTop = Ms);
          const qs = ss.querySelector(`[data-store-item="${es.current}"]`);
          if (qs) {
            const Ps = qs.getBoundingClientRect(),
              as = ss.getBoundingClientRect();
            qs.focus({
              preventScroll: null !== Ms && Ps.bottom > as.top && Ps.top < as.bottom
            })
          }
          es.current = null
        }
      }), [Gs, as]), (0, Ps.useEffect)((() => {
        Is(null)
      }), [Xs.query, Gs]), (0, Ps.useEffect)((() => {
        if (!ks) return;
        const ss = setTimeout((() => {
          Ls(null)
        }), 8e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ks]);
      const MM = gs.superRankInfo,
        qM = gs.getOwnedCosmeticPacks(),
        aM = (0, HF.m)(Xs.query),
        YM = (0, HF.g)({
          mode: aM,
          playerKnown: zs,
          superRankInfo: MM,
          soldTierId: (0, Vs.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: qM,
          packs: UF.t,
          recipient: Xs.recipient
        }),
        bM = gs.isLoggedIn();
      (0, Ps.useEffect)((() => {
        if (!bM || !as) return;
        const ss = (0, FX.h)(gs),
          Ms = (0, xM.A)((Ms => !0 !== Ms.newPlayerDeal && !ss.includes(Ms.item))),
          qs = Ms && (0, HF.l)(Ms, UF.t);
        Ms && qs && ((0, fM.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Ms.item
        }), (0, xM.p)(qs))
      }), [bM, as]);
      const gM = as && "gift" === aM,
        vM = (0, Ps.useRef)(gM);
      vM.current = gM;
      const XM = "none" !== Xs.recipient.status,
        dM = (0, Ps.useRef)(!1);
      (0, Ps.useEffect)((() => {
        gM ? XM && !dM.current && (dM.current = !0, async function(ss) {
          var Ms;
          if ("gift" === (null === (Ms = (0, OX.j)()) || void 0 === Ms ? void 0 : Ms.show)) return void iX(OX.d);
          const qs = await (0, PM.getPremiumCurrencyWallet)();
          null !== qs && qs.ungiftable > 0 && ss() && iX(qs)
        }((() => vM.current))) : dM.current = !1
      }), [gM, XM]);
      const oM = (0, HF.q)({
        superRankDaysLeft: YM.superRankDaysLeft,
        openedThisSession: tX || as,
        seenNewItems: (0, xM.i)()
      });
      (0, Ps.useEffect)((() => {
        (0, xM.y)(oM)
      }), [oM]);
      const OM = "self" === aM,
        JM = gX(as, as && OM && "board" === Os.kind);
      if (!as || !Fs) return null;
      const iM = Bs > os && os <= 700,
        DM = !iM && Bs <= 420,
        tM = "gift" === aM ? GX(Xs.recipient) : null,
        GM = null !== ps,
        ZM = "gift" === aM ? {
          name: tM,
          cosmetics: Xs.recipientCosmetics,
          gift: !0
        } : {
          name: zs && gs.getPlayerName() || null,
          cosmetics: gs.getPlayerCosmetics(),
          gift: !1
        };

      function UM(ss, Ms) {
        (0, fM.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Ms?"gift":"self"}:${ss}`
        }), Ms && (Xs.recordGift(Ms.name, ss), QM(Ms))
      }

      function QM(ss) {
        ! function(ss) {
          try {
            Kq.h.setItem(KF, (0, HF.w)(IF(), ss))
          } catch {}
        }({
          name: ss.name,
          cosmetics: ss.cosmetics
        }), Ds(DX), Ls((Ms => {
          var qs;
          return {
            name: ss.name,
            seq: (null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.seq) && void 0 !== qs ? qs : 0) + 1
          }
        }))
      }
      async function WM(ss) {
        var Ms, qs;
        if (Ns.current) return;
        Is(null), ls(null);
        const Ps = "gift" === aM ? {
          name: GX(Xs.recipient),
          cosmetics: Xs.recipientCosmetics
        } : null;
        if (Ps && !Ps.name) return void rs();
        const as = "superRank" === ss ? (0, Vs.s)(Date.now()).id : (0, QF.b)(ss),
          Ys = (0, xM.e)();
        Ns.current = !0;
        const bs = await (0, SF.c)(as, null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.name) && void 0 !== Ms ? Ms : null, As.c, Ys);
        if (Ns.current = !1, !bs) return;
        Ks(ss);
        const gs = await PM.premiumCurrencyWalletStore.purchase(as, null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.name) && void 0 !== qs ? qs : null, bs, Ys);
        if (Ks(null), gs) return gs === WF.c.rankTierNotSold && (0, FM.e)(as), void Is(gs);
        UM(ss, Ps), Ps ? (0, pF.e)(as, bs, Ps.name) : (0, fz.c)(as)
      }
      const EM = bs()("Store", {
        StoreGift: "gift" === aM,
        StorePortrait: iM,
        StoreCompact: DM
      });
      if ("pack" === Os.kind) {
        const ss = Os.pack,
          Ms = YM.packs.find((Ms => Ms.pack === ss)),
          qs = "error" === Xs.recipient.status ? Xs.recipient.error : null,
          Ps = null !== ns && void 0 !== ns ? ns : qs;
        return (0, ds.jsx)("div", {
          ref: ys,
          className: "CosmeticShopContainer",
          children: (0, ds.jsx)(cF.d, {
            pack: ss,
            onBack: () => {
              Ds(DX)
            },
            onPurchased: () => {
              UM(ss, null)
            },
            giftCta: Ms && (0, ds.jsx)(rF.i, {
              state: "gift" === aM ? Ms.state : "needsRecipient",
              item: ss,
              price: (SM = ss, "superRank" === SM ? (0, Vs.s)(Date.now()).price : (0, QF.c)(SM)),
              busy: GM,
              onAct: () => {
                WM(ss)
              },
              onNeedRecipient: () => {
                Cs.current ? Cs.current.focus() : (Ds(DX), rs())
              },
              highlight: Ts === ss
            }),
            giftNote: Ps && Ys(Ps),
            recipientInput: (0, ds.jsx)(hF, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Ys("socialBar:enterPlayerName"),
              giftRecipient: Xs,
              inputRef: Cs,
              text: Xs.query
            }),
            onBuyForYourself: Xs.clear,
            ownedPacks: qM,
            startAsGift: "gift" === aM,
            highlightCta: Ts === ss
          }, ss)
        })
      }
      var SM;
      return "superRank" === Os.kind && null !== YM.superRank ? (0, ds.jsx)("div", {
        ref: ys,
        className: bs()(EM, "StoreDetailView"),
        children: (0, ds.jsx)(Tz, {
          state: YM.superRank.state,
          daysLeft: YM.superRankDaysLeft,
          wearer: ZM,
          mode: aM,
          giftName: tM,
          busy: GM,
          highlight: "superRank" === Ts,
          purchaseError: ns,
          onBack: () => {
            Ds(DX)
          },
          onChooseRecipient: () => {
            Ds(DX), rs()
          },
          onAct: () => {
            WM("superRank")
          }
        })
      }) : (0, ds.jsxs)("div", {
        ref: ys,
        className: EM,
        onScroll: ss => {
          hs.current = ss.currentTarget.scrollTop
        },
        children: [(0, ds.jsx)("div", {
          className: "StoreTopRow",
          children: (0, ds.jsx)(wF, {
            selfName: zs ? gs.getPlayerName() : "",
            giftRecipient: Xs,
            suggestionsVersion: null !== (Ms = null === ks || void 0 === ks ? void 0 : ks.seq) && void 0 !== Ms ? Ms : 0,
            pulseSignal: cs,
            disabled: GM || !zs
          })
        }), ks && (0, ds.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Ls(null)
          },
          children: [(0, ds.jsx)(EF.c, {
            showSignal: ks.seq
          }), HF.d, " ", Ys("store:giftSent", {
            name: ks.name
          })]
        }, ks.seq), !ks && ns && (0, ds.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Ys(ns)
        }), OM && JM.claimFailed, (0, ds.jsx)(xz, {
          layout: YM,
          mountAtOnce: null !== es.current,
          bundleGift: "gift" === aM ? {
            recipientName: tM,
            lookingUp: "pending" === Xs.recipient.status,
            busy: GM,
            onNeedRecipient: rs,
            onSent: ss => {
              (0, fM.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), QM({
                name: ss,
                cosmetics: Xs.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, HF.s)(MM),
          busy: GM,
          highlightItem: Ts,
          onOpen: function(ss) {
            (0, fM.reportAnalyticsClick)({
              id: "store.item_open",
              value: ss
            }), Ds((0, xM.c)(ss))
          },
          onAct: WM,
          onNeedRecipient: rs,
          dailyDropTile: OM && JM.tile,
          rankWearer: ZM,
          dealBanner: "self" === aM && null !== ms && (0, ds.jsx)(oX, {
            view: ms,
            highlight: Ts,
            scrollSignal: fs,
            onScrolledIntoView: () => {
              Rs(0)
            }
          })
        }), JM.reveal]
      })
    }));
    var UX = qs(4065),
      QX = qs(10798),
      WX = qs(10601),
      EX = qs(4400),
      cX = qs(4061),
      SX = qs(1679),
      pX = qs(4145),
      HX = qs(4157),
      KX = qs(4166),
      nX = qs(4171),
      IX = qs(4219),
      kX = qs(4209),
      xX = qs(3711),
      LX = qs(3773),
      TX = qs(3732),
      lX = qs(2443),
      AX = qs(4183),
      fX = qs(4945),
      RX = qs(3776),
      yX = qs(1266);

    function CX(ss) {
      let {
        show: Ms
      } = ss;
      return Ms ? (0, ds.jsx)(eX, {}) : null
    }

    function eX() {
      const {
        t: ss
      } = (0, vs.H)(), {
        followsLeader: Ms
      } = (0, cX.i)(), {
        loading: qs,
        friends: as,
        requests: Ys,
        invites: Fs,
        sameNetwork: Xs
      } = (0, UM.o)(), {
        userContext: os
      } = (0, ts.b)(), {
        hideSocialLocationFrom: Bs
      } = (0, Hs.p)(["hideSocialLocationFrom"]), Os = yX.o && (0, lM.k)(Bs), [is, Ds] = (0, Ps.useState)(RX.g);
      (0, Ps.useEffect)((() => {
        (0, RX.c)()
      }), []);
      const Gs = Ys.map((ss => ss.name)),
        {
          state: Zs,
          recentRequesters: Us
        } = (0, kX.n)(),
        Qs = new Map([...("loaded" === Zs.status ? Zs.recentPlayers : []).map((ss => [ss.preview.name, ss])), ...Us.map((ss => [ss.name, ss]))]);
      return (0, ds.jsx)("div", {
        className: "SocialMenu",
        children: (0, ds.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, ds.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, ds.jsx)(nX.e, {
                label: ss("socialBar:addFriend")
              }), (0, ds.jsx)(fX.d, {
                analyticsValue: "social_menu"
              }), (0, ds.jsx)(AX.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Fs.length > 0 && (0, ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, ds.jsx)(nX.e, {
                label: ss("socialBar:invites"),
                meta: Fs.length
              }), Fs.map((Ms => (0, ds.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, ds.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, ds.jsx)(xX.e, {
                    invite: Ms
                  })
                }), (0, ds.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, ds.jsx)(xX.g, {
                    invite: Ms
                  })
                }), (0, ds.jsx)(zs.j, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, LX.i)(Ms)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Ms.destination.kind}`
                  },
                  children: ss("general:join")
                }), (0, ds.jsx)(SX.f, {
                  tooltipInner: (0, ds.jsx)(ds.Fragment, {
                    children: ss("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, ds.jsx)(zs.d, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === is || void 0 === is ? void 0 : is.kind) && is.inviteId === Ms.id,
                    onClick: () => {
                      UM.e.declineInvite(Ms.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Ms.destination.kind}`
                    },
                    children: (0, ds.jsx)(gs.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, Ms.id)))]
            }), (0, ds.jsxs)("div", {
              className: bs()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !qs && 0 === Ys.length
              }),
              children: [(0, ds.jsx)(nX.e, {
                label: (0, ds.jsxs)(ds.Fragment, {
                  children: [(0, ds.jsx)(gs.c, {
                    name: lX.h
                  }), " ", ss("socialBar:requests")]
                }),
                meta: (0, ds.jsxs)(ds.Fragment, {
                  children: [Ys.length, Ys.length === lM.m && (0, ds.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), qs && (0, ds.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ds.jsx)(Ss.c, {})
              }), !qs && 0 === Ys.length && (0, ds.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriendRequests")
              }), !qs && Ys.length > 0 && (0, ds.jsx)("div", {
                className: "PlayerRows",
                children: (0, ds.jsx)(ig.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Ys],
                  children: Ys.map(((Ms, qs) => {
                    const Ps = Qs.get(Ms.name);
                    return (0, ds.jsxs)(HX.e, {
                      playerSocialPreview: Ms,
                      zIndex: Ys.length - qs,
                      padDefaultFocus: (0, RX.f)(is, Ms.name, qs),
                      status: Ps && (0, ds.jsx)(IX.e, {
                        gameNameWithVariation: Ps.gameNameWithVariation,
                        isPrivateLobby: Ps.isPrivateLobby
                      }),
                      children: [(0, ds.jsx)(SX.f, {
                        tooltipInner: (0, ds.jsx)(ds.Fragment, {
                          children: ss("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, ds.jsx)(zs.c, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Ds((0, RX.d)(Gs, qs)), (0, TX.f)(Ms.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ds.jsx)(gs.c, {
                            name: "check"
                          })
                        })
                      }), (0, ds.jsx)(SX.f, {
                        tooltipInner: (0, ds.jsx)(ds.Fragment, {
                          children: ss("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, ds.jsx)(zs.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Ds((0, RX.d)(Gs, qs)), (0, TX.f)(Ms.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, ds.jsx)(gs.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Ms.name}_${Ms.isError}`)
                  }))
                })
              })]
            }), (0, ds.jsx)(IX.k, {})]
          }), (0, ds.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, ds.jsx)(nX.e, {
                label: ss("socialBar:party")
              }), (0, ds.jsx)(pX.e, {})]
            }), yX.o && !qs && Xs.length > 0 && (0, ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, ds.jsx)(nX.e, {
                label: (0, ds.jsxs)(ds.Fragment, {
                  children: [(0, ds.jsx)(gs.c, {
                    name: "wifi"
                  }), " ", ss("socialBar:sameNetwork")]
                }),
                meta: Xs.length
              }), (0, ds.jsx)(KX.e, {
                players: Xs,
                friends: as,
                followsLeader: Ms
              })]
            }), (0, ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Os && (0, ds.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, ds.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, ds.jsx)(gs.c, {
                    name: "info-circle"
                  })
                }), (0, ds.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ss("socialBar:locationIsHidden")
                })]
              }), (0, ds.jsx)(nX.e, {
                label: (0, ds.jsxs)(ds.Fragment, {
                  children: [(0, ds.jsx)(gs.c, {
                    name: lX.d
                  }), " ", ss("socialBar:friends")]
                }),
                meta: (0, ds.jsxs)(ds.Fragment, {
                  children: [as.length, as.length >= (0, lM.b)(os.getPlayerRanks()) && (0, ds.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), qs && (0, ds.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, ds.jsx)(Ss.c, {})
              }), !qs && 0 === as.length && (0, ds.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriends")
              }), !qs && as.length > 0 && (0, ds.jsx)("div", {
                className: "PlayerRows",
                children: (0, ds.jsx)(ig.c, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [as],
                  children: as.map(((ss, qs) => (0, ds.jsx)(HX.e, {
                    playerSocialPreview: ss,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ss => {
                      UM.e.removeFriendFromState(ss)
                    },
                    zIndex: as.length - qs,
                    children: (0, ds.jsx)(HX.d, {
                      friend: ss,
                      followsLeader: Ms,
                      analyticsSurface: "social_menu"
                    })
                  }, `${ss.name}_${ss.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var hX = qs(3993),
      NX = qs(3702),
      uX = qs(5458),
      VX = qs(5465),
      wX = qs(36531),
      rX = qs(1459),
      jX = qs(4362);

    function mX(ss) {
      let {
        count: Ms,
        claiming: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return 0 === Ms ? null : (0, ds.jsx)(zs.j, {
        className: "SeasonPassClaimAllButton",
        loading: qs,
        onClick: () => {
          uX.b.claimAll().catch((ss => {
            console.error("Failed to claim all season pass rewards", ss)
          }))
        },
        children: Ps("seasonPass:claimAll", {
          count: Ms
        })
      })
    }

    function sd(ss) {
      let {
        view: Ms,
        claiming: qs,
        tabs: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), {
        userContext: Ys
      } = (0, ts.b)(), {
        config: Fs,
        state: zs,
        tier: Xs,
        xpIntoTier: os,
        xpForNextTier: Bs
      } = Ms, Os = Date.now(), is = (0, VX.g)(Ms, Os), Ds = Xs >= Fs.tierCount, Gs = is && !Ds && Bs > 0, Zs = Bs > 0 && !Ds ? Math.min(100, os / Bs * 100) : 100, Us = null !== Ms.xpBoost && Ms.xpBoost.endsAtMs > Os ? Ms.xpBoost : null;
      return (0, ds.jsxs)("header", {
        className: bs()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Ps
        }),
        children: [(0, ds.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, ds.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, ds.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: as("seasonPass:titleSeason", {
                season: (0, Jz.C)(as, zs.seasonId)
              })
            }), (0, ds.jsx)(SX.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, ds.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ds.jsx)("li", {
                  children: as("seasonPass:infoEarnXp", {
                    xp: wX.d
                  })
                }), (0, ds.jsx)("li", {
                  children: as("seasonPass:infoTiers", {
                    xp: Fs.xpPerTier,
                    tiers: Fs.tierCount
                  })
                }), (0, ds.jsx)("li", {
                  children: as("seasonPass:infoTracks")
                }), (0, ds.jsx)("li", {
                  children: as("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, ds.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, ds.jsx)(gs.c, {
              name: "hourglass"
            }), " ", is ? as("seasonPass:endsIn", {
              time: (0, jX.e)((Ms.endsAtMs - Os) / 6e4)
            }) : (0, Jz.c)(Ms.claimEndsAtMs, as, Os)]
          })]
        }), (0, ds.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, ds.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, ds.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: as("seasonPass:tier"),
              "aria-label": `${as("seasonPass:tier")} ${Xs}`,
              children: Xs
            }), (0, ds.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(Zs),
              children: [(0, ds.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Zs}%`
                }
              }), (0, ds.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [Ds && as("seasonPass:passComplete"), Gs && as("seasonPass:xpProgress", {
                  xp: os,
                  xpForNextTier: Bs
                })]
              })]
            }), Gs && (0, ds.jsxs)(ds.Fragment, {
              children: [(0, ds.jsx)(gs.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, ds.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Xs + 1
              })]
            })]
          }), (0, ds.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [is && !Ds && Us && (0, ds.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, ds.jsx)(gs.c, {
                name: "angles-up"
              }), " ", as("seasonPass:xpBoostActive", {
                multiplier: Us.multiplier,
                time: (0, jX.e)(Math.ceil((Us.endsAtMs - Os) / 6e4))
              })]
            }), is && !Ds && !Us && (0, ds.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: as("seasonPass:playToEarn")
            }), Ys.type === rX.b.ANONYMOUS && (0, ds.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: as("seasonPass:logInToKeep")
            })]
          })]
        }), (0, ds.jsx)(mX, {
          count: Ms.claimable.length,
          claiming: qs
        }), null !== Ps && (0, ds.jsx)(SY.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: as("seasonPass:title"),
          options: [{
            value: "pass",
            label: as("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${as("seasonPass:giftingTab")}`
          }],
          value: Ps.value,
          onChange: Ps.onChange,
          padTabs: "2"
        })]
      })
    }
    var Md = qs(5527),
      qd = qs(4294),
      Pd = qs(4376),
      Yd = qs(36511);
    var bd = qs(5353),
      gd = qs(4897),
      vd = qs(4902),
      Fd = qs(36535),
      zd = qs(36543),
      Xd = qs(36552);

    function dd(ss) {
      let {
        reward: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        userContext: Ps
      } = (0, ts.b)(), as = (0, Ds.b)(), Ys = Ps.getOwnedCosmeticPacks(), bs = (0, Jz.t)(Ms);
      if ("cosmetic" !== Ms.kind || null === Ms.pack || !Ys.includes(Ms.pack) || null === bs) return null;
      if (0 === Object.keys(bs.cosmetics).length) return null;
      const Fs = (0, Xd.i)(Ps.dailyDrop, Ys),
        Xs = (0, zd.g)(bs.cosmetics, Ps.getPlayerCosmetics(), Ys, ((ss, Ms) => (0, Xd.l)(Fs, ss, Ms))),
        os = 0 === Xs.length;
      return (0, ds.jsxs)(zs.c, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: os,
        onClick: () => {
          (0, Fd.d)(Ps, Xs), as()
        },
        children: [os && (0, ds.jsx)(gs.c, {
          name: "check"
        }), qs(os ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function od(ss, Ms, qs, Ps) {
      const as = (0, ds.jsxs)(ds.Fragment, {
        children: [(0, ds.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, ds.jsx)(Md.e, {
            reward: Ms
          })
        }), (0, ds.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, ds.jsx)("b", {
            children: ss("seasonPass:skipCardTitle", {
              tier: qs
            })
          }), (0, ds.jsx)("span", {
            children: ss("seasonPass:skipCardDetail", {
              reward: (0, Jz.n)(Ms, ss)
            })
          })]
        })]
      });
      return (0, SF.e)(ss("seasonPass:skipTitle"), as, Ps, "seasonPassSkip")
    }
    async function Bd(ss, Ms) {
      const qs = await uX.b.skipToTier(ss, Ms);
      return PM.premiumCurrencyWalletStore.refresh(), null === qs && (0, fM.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ss}:${Ms}`
      }), qs
    }

    function Od(ss) {
      let {
        reward: Ms,
        rewardKey: qs,
        tileState: as,
        claiming: Ys,
        hasHyperRank: bs,
        skipPrice: Fs,
        confirmedSkipPrice: Xs,
        onClaim: os,
        closePreview: Bs,
        reopenPreview: Os
      } = ss;
      const {
        t: is
      } = (0, vs.H)(), Ds = (0, zM.usePurchasesAllowed)(), [ts, Gs] = (0, Ps.useState)(!1), [Zs, Us] = (0, Ps.useState)(null), Qs = (0, Ps.useRef)(!1), Ws = (0, Ps.useRef)(!0), {
        tier: Es
      } = qs;
      (0, Ps.useEffect)((() => (Ws.current = !0, () => {
        Ws.current = !1
      })), []), (0, Ps.useEffect)((() => {
        null === Xs || Qs.current || (Qs.current = !0, Gs(!0), Bd(Es, Xs).then((ss => {
          Ws.current ? (Gs(!1), Us(ss)) : null !== ss && Hq.i.showMessage({
            translationKey: ss
          })
        })))
      }), [Xs, Es]);
      return (0, ds.jsxs)(ds.Fragment, {
        children: [(0, ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === as && (0, ds.jsx)(dd, {
            reward: Ms
          }), "claimable" === as && (0, ds.jsx)(zs.j, {
            loading: Ys,
            padDefaultFocus: !0,
            onClick: os,
            children: is("seasonPass:claimShort")
          }), (null !== Fs || ts) && (0, ds.jsx)(zs.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: ts,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Fs && (async ss => {
                Bs();
                const qs = await od(is, Ms, Es, ss);
                Os(qs ? ss : null)
              })(Fs)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Es}:${Fs}`
            },
            children: (0, ds.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [is("seasonPass:skipToTier", {
                tier: Es
              }), (0, ds.jsx)("span", {
                children: "\xb7"
              }), (0, ds.jsx)(BX.e, {
                amount: null !== Fs && void 0 !== Fs ? Fs : Xs
              })]
            })
          }), !bs && Ds && (0, ds.jsxs)(zs.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Bs(), (0, xM.p)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Ms.kind ? Ms.id : Ms.kind
            },
            children: [(0, ds.jsx)(fg.b, {}), " ", is("homePage:getHyperRank")]
          })]
        }), null !== Zs && (0, ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, ds.jsx)(gs.c, {
            name: "triangle-exclamation"
          }), " ", is(Zs)]
        })]
      })
    }
    let Jd = null;

    function Dd(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      td((0, ds.jsx)(Ud, {
        reward: ss,
        rewardKey: Ms,
        confirmedSkipPrice: qs
      }))
    }

    function td(ss) {
      const Ms = qM.NotificationProvider.showCustomPopup({
        body: ss
      });
      Jd = Ms, Ms.getResult().finally((() => {
        Jd === Ms && (Jd = null)
      }))
    }

    function Gd() {
      var ss;
      null === (ss = Jd) || void 0 === ss || ss.tearDownNotification()
    }
    const Zd = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ud(ss) {
      var Ms;
      let {
        reward: qs,
        rewardKey: as,
        confirmedSkipPrice: Ys
      } = ss;
      const {
        t: Fs
      } = (0, vs.H)(), {
        userContext: zs
      } = (0, ts.b)(), Xs = (0, uX.e)("listen"), os = "loaded" === Xs.status ? Xs.view : null, Bs = (0, Jz.B)(qs), Os = (0, Ps.useMemo)((() => null === Bs ? (0, Jz.t)(qs) : null), [qs, Bs]), {
        tier: is,
        track: Ds
      } = as, Gs = null !== os && is === os.config.tierCount, Zs = null !== (Ms = null === os || void 0 === os ? void 0 : os.tileState(as)) && void 0 !== Ms ? Ms : null, Us = (0, bd.g)((0, Jz.q)(qs));
      return (0, ds.jsxs)("div", {
        className: bs()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Ds}`, {
          SeasonPassRewardPreviewFinal: Gs
        }),
        children: [(0, ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ds.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Fs("seasonPass:previewTier", {
              tier: is
            })
          }), (0, ds.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Ds ? (0, ds.jsx)(fg.b, {}) : (0, ds.jsx)(gs.c, {
              name: "star"
            }), Fs("hyper" === Ds ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Gs && (0, ds.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Fs("seasonPass:finalReward")
          })]
        }), (0, ds.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Jz.n)(qs, Fs)
        }), (0, ds.jsxs)("div", {
          className: bs()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Us.src
          }),
          style: null !== Us.src ? {
            "--previewGameArt": `url("${Us.src}")`
          } : void 0,
          children: [null !== Bs && (0, ds.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, ds.jsx)(gd.b, {
              profileEffect: Bs,
              name: zs.getPlayerName(),
              cosmetics: zs.getPlayerCosmetics()
            })
          }), null !== Os && (0, ds.jsx)(Ed, {
            outfit: Os
          }), null === Bs && null === Os && (0, ds.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ds.jsx)(Md.e, {
              reward: qs
            })
          })]
        }), null !== os && null !== Zs && "empty" !== Zs && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsxs)("div", {
            className: bs()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Zs}`),
            children: [(0, ds.jsx)(gs.c, {
              name: Zd[Zs]
            }), Qd(Fs, os, as, Zs)]
          }), (0, ds.jsx)(Od, {
            reward: qs,
            rewardKey: as,
            tileState: Zs,
            claiming: "loaded" === Xs.status && Xs.claimingKeys.has((0, VX.i)(as)),
            hasHyperRank: os.state.hasHyperRank,
            skipPrice: (0, VX.g)(os) && ("free" === Ds || os.state.hasHyperRank) ? (0, Pd.l)(os.config, os.state.xp, is) : null,
            confirmedSkipPrice: Ys,
            onClaim: () => {
              uX.b.claim(as)
            },
            closePreview: Gd,
            reopenPreview: ss => {
              Dd(qs, as, ss)
            }
          })]
        })]
      })
    }

    function Qd(ss, Ms, qs, Ps) {
      let {
        tier: as,
        track: Ys
      } = qs;
      const bs = "hyper" === Ys && !Ms.state.hasHyperRank;
      switch (Ps) {
        case "claimed":
          return ss("seasonPass:claimed");
        case "claimable":
          return ss("seasonPass:previewClaimable");
        case "needsHyper":
          return ss("seasonPass:previewNeedsHyper");
        default:
          return (0, VX.g)(Ms) ? ss(bs ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: as
          }) : ss("seasonPass:seasonOver")
      }
    }

    function Wd(ss) {
      return void 0 !== ss && !((Ms = ss).endsWith("_none") || Ms === RF.g);
      var Ms
    }

    function Ed(ss) {
      let {
        outfit: Ms
      } = ss;
      const {
        userContext: qs
      } = (0, ts.b)(), as = (0, Ps.useRef)(null), {
        previewEmote: Ys,
        playEmote: bs
      } = (0, vd.d)(), gs = Ms.emote;
      return (0, ds.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, ds.jsx)(Ps.Suspense, {
          fallback: (0, ds.jsx)(Ss.c, {}),
          children: (0, ds.jsx)(Uz.c, {
            ref: as,
            framing: "showcase",
            forcedCosmetics: Ms.cosmetics,
            turntableFromYaw: Wd(Ms.cosmetics.cape) || Wd(Ms.cosmetics.back) ? Yd.b.showcase.yaw : null,
            ig: Ys.id,
            emotePlaySeq: Ys.seq,
            onReady: () => {
              var ss, Ms;
              null === (ss = as.current) || void 0 === ss || ss.resetCamera(), null === (Ms = as.current) || void 0 === Ms || Ms.setAllCosmetics(qs.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== gs && bs(gs)
            }
          })
        })
      })
    }

    function cd(ss) {
      let {
        waitingCount: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)();
      return (0, zM.usePurchasesAllowed)(), (0, FM.k)(), (0, yg.k)() ? (0, ds.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Ms > 0 && (0, ds.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Ms ? qs("seasonPass:hyperRewardWaiting") : qs("seasonPass:hyperRewardsWaiting", {
            count: Ms
          })
        }), (0, ds.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, ds.jsxs)(zs.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, xM.p)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, ds.jsx)(fg.b, {}), " ", qs("homePage:getHyperRank")]
          }), Ms > 0 && (0, ds.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Ms
          })]
        })]
      }) : null
    }

    function Sd(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)(), {
        config: as,
        state: Ys
      } = Ms, bs = as.tierCount, gs = (0, VX.g)(Ms) ? (0, Pd.l)(as, Ys.xp, bs) : null, [Fs, Xs] = (0, Ps.useState)(null), os = (0, Ps.useRef)(!0);
      if ((0, Ps.useEffect)((() => (os.current = !0, () => {
          os.current = !1
        })), []), null === gs && null === Fs) return null;
      return (0, ds.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, ds.jsx)(SX.f, {
          tooltipInner: (0, ds.jsx)("div", {
            className: "CircleInfoTooltip",
            children: qs(Ys.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, ds.jsx)(zs.j, {
            loading: null !== Fs,
            onClick: () => {
              null !== gs && null === Fs && (async ss => {
                const Ms = (0, Pd.i)(as, {
                  tier: bs,
                  track: Ys.hasHyperRank ? "hyper" : "free"
                });
                if (!await od(qs, Ms, bs, ss)) return;
                Xs(ss);
                const Ps = await Bd(bs, ss);
                os.current && Xs(null), null !== Ps && Hq.i.showMessage({
                  translationKey: Ps
                })
              })(gs)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${bs}:${gs}`
            },
            children: (0, ds.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [qs("seasonPass:unlockAll"), (0, ds.jsx)("span", {
                children: "\xb7"
              }), (0, ds.jsx)(BX.e, {
                amount: null !== gs && void 0 !== gs ? gs : Fs
              })]
            })
          })
        })
      })
    }
    var pd = qs(36558);

    function Hd(ss) {
      var Ms, qs;
      let {
        view: as,
        claimingKeys: Ys,
        hyperWaitingCount: gs,
        onClaim: Fs
      } = ss;
      const {
        t: zs
      } = (0, vs.H)(), Xs = (0, Ps.useRef)(null), os = (0, Ps.useRef)(null);
      (0, tz.b)(os);
      const {
        config: Bs,
        tier: Os,
        xpIntoTier: is,
        xpForNextTier: Ds,
        state: Gs
      } = as, Zs = (0, ts.b)().userContext.getOwnedCosmeticPacks(), Us = (0, VX.g)(as), Qs = (0, Ps.useRef)(!1), Ws = null !== (Ms = null === (qs = as.claimable[0]) || void 0 === qs ? void 0 : qs.tier) && void 0 !== Ms ? Ms : Math.min(Os + 1, Bs.tierCount);
      (0, Ps.useLayoutEffect)((() => {
        if (Qs.current) return;
        const ss = Xs.current,
          Ms = ss.querySelector(`[data-tier="${Ws}"]`).getBoundingClientRect(),
          qs = ss.getBoundingClientRect();
        ss.scrollLeft += Ms.left - qs.left - .3 * ss.clientWidth, ss.scrollTop += Ms.top - qs.top - .3 * ss.clientHeight
      }), [Ws]), (0, Ps.useEffect)((() => {
        const ss = Xs.current;

        function Ms(Ms) {
          Qs.current = !0, Math.abs(Ms.deltaY) <= Math.abs(Ms.deltaX) || ss.scrollWidth <= ss.clientWidth || (Ms.preventDefault(), ss.scrollLeft += Ms.deltaY)
        }
        return ss.addEventListener("wheel", Ms, {
          passive: !1
        }), () => {
          ss.removeEventListener("wheel", Ms)
        }
      }), []);
      const Es = Ds > 0 ? is / Ds : 1;
      return (0, ds.jsxs)("div", {
        className: bs()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Gs.hasHyperRank
        }),
        children: [(0, ds.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, ds.jsxs)("div", {
            className: bs()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Gs.hasHyperRank
            }),
            ref: os,
            children: [(0, ds.jsx)(qd.e, {
              track: "hyper",
              name: zs("seasonPass:hyperTrack"),
              locked: !Gs.hasHyperRank
            }), !Gs.hasHyperRank && (0, ds.jsx)(cd, {
              waitingCount: gs
            })]
          }), (0, ds.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, ds.jsx)(qd.e, {
              track: "free",
              name: zs("seasonPass:freeTrack")
            })
          })]
        }), (0, ds.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Xs,
          onPointerDown: () => {
            Qs.current = !0
          },
          children: (0, ds.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Bs.tiers.map((ss => {
              const Ms = ss.tier,
                qs = function(ss, Ms, qs) {
                  if (ss <= Ms) return "reached";
                  return qs && ss === Ms + 1 ? "earning" : "locked"
                }(Ms, Os, Us),
                Ps = "earning" === qs;
              return (0, ds.jsx)(Kd, {
                tierRewards: ss,
                final: Ms === Bs.tierCount,
                nodeState: qs,
                progress: Ps ? Es : 0,
                freeState: as.tileState({
                  tier: Ms,
                  track: "free"
                }),
                hyperState: as.tileState({
                  tier: Ms,
                  track: "hyper"
                }),
                freeClaiming: Ys.has((0, VX.i)({
                  tier: Ms,
                  track: "free"
                })),
                hyperClaiming: Ys.has((0, VX.i)({
                  tier: Ms,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Jz.k)(Bs, {
                  tier: Ms,
                  track: "free"
                }, Zs),
                hyperOwnedSuperGems: (0, Jz.k)(Bs, {
                  tier: Ms,
                  track: "hyper"
                }, Zs),
                hasHyperRank: Gs.hasHyperRank,
                onClaim: Fs
              }, Ms)
            })), (0, ds.jsx)(Sd, {
              view: as
            })]
          })
        })]
      })
    }
    const Kd = (0, Ps.memo)((function(ss) {
      let {
        tierRewards: Ms,
        final: qs,
        nodeState: Ps,
        progress: as,
        freeState: Ys,
        hyperState: gs,
        freeClaiming: vs,
        hyperClaiming: Fs,
        freeOwnedSuperGems: zs,
        hyperOwnedSuperGems: Xs,
        hasHyperRank: os,
        onClaim: Bs
      } = ss;
      const {
        tier: Os
      } = Ms;
      return (0, ds.jsxs)("div", {
        className: bs()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: qs
        }),
        "data-tier": Os,
        children: [(0, ds.jsx)(Id, {
          tier: Os,
          track: "hyper",
          reward: Ms.hyper,
          tileState: gs,
          claiming: Fs,
          ownedSuperGems: Xs,
          hyperMark: nd(os, gs),
          final: qs,
          onClaim: Bs
        }), (0, ds.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, ds.jsx)("span", {
            className: bs()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Ps
            }),
            children: "earning" === Ps && (0, ds.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * as + "%"
              }
            })
          }), (0, ds.jsx)("span", {
            className: bs()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Ps
            })
          }), (0, ds.jsx)(pd.e, {
            tier: Os,
            state: Ps,
            progress: as
          })]
        }), (0, ds.jsx)(Id, {
          tier: Os,
          track: "free",
          reward: Ms.free,
          tileState: Ys,
          claiming: vs,
          ownedSuperGems: zs,
          hyperMark: null,
          final: qs,
          onClaim: Bs
        })]
      })
    }));

    function nd(ss, Ms) {
      return ss ? null : "claimed" === Ms ? "bolt" : "padlock"
    }

    function Id(ss) {
      let {
        tier: Ms,
        track: qs,
        reward: Ps,
        tileState: as,
        claiming: Ys,
        ownedSuperGems: bs,
        hyperMark: gs,
        final: Fs,
        onClaim: zs
      } = ss;
      const {
        t: Xs
      } = (0, vs.H)();
      return Ps ? (0, ds.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${qs}`,
        children: (0, ds.jsx)(Md.f, {
          reward: Ps,
          tileState: as,
          track: qs,
          size: "large",
          onClaim: () => {
            zs({
              tier: Ms,
              track: qs
            })
          },
          claiming: Ys,
          hyperMark: gs,
          ownedSuperGems: bs,
          onPreview: () => {
            Dd(Ps, {
              tier: Ms,
              track: qs
            })
          },
          children: Fs && (0, ds.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Xs("seasonPass:finalReward")
          })
        })
      }) : (0, ds.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${qs}`
      })
    }
    var kd = qs(5989),
      xd = qs(4354);

    function Ld(ss, Ms) {
      return null === ss ? {
        name: Ms("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Td(ss)
    }

    function Td(ss) {
      var Ms;
      return {
        name: null !== (Ms = UF.e[ss].displayName) && void 0 !== Ms ? Ms : ss,
        previewUrl: (0, xd.d)(ss)
      }
    }

    function ld(ss) {
      let {
        className: Ms,
        onBeforeOpen: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return (0, zM.usePurchasesAllowed)() ? (0, ds.jsxs)(zs.j, {
        className: Ms,
        onClick: () => {
          null === qs || void 0 === qs || qs(), (0, xM.p)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, ds.jsx)(gs.c, {
          name: "gift"
        }), " ", Ps("store:sendGift")]
      }) : null
    }

    function Ad(ss, Ms, qs) {
      let Ps = null;
      return null !== qs && (Ps = qs.unlocked[Ms] ? 0 : ss.superGems - qs.superGems), {
        pack: ss.pack,
        earnedBy: (0, ds.jsx)(BX.e, {
          amount: ss.superGems
        }),
        toGo: Ps
      }
    }

    function fd(ss, Ms) {
      td((0, ds.jsx)(Rd, {
        prize: ss,
        accruing: Ms
      }))
    }

    function Rd(ss) {
      let {
        prize: {
          pack: Ms,
          earnedBy: qs,
          toGo: as
        },
        accruing: Ys
      } = ss;
      const {
        t: Fs
      } = (0, vs.H)(), zs = Ld(Ms, Fs), Xs = (0, Ps.useMemo)((() => null === Ms ? null : (0, Jz.l)(Ms)), [Ms]), os = function(ss, Ms, qs) {
        if (null === Ms) return null;
        if (0 === Ms) return ss("seasonPass:giftingUnlocked");
        return qs ? ss("seasonPass:giftingPreviewLocked", {
          superGems: Ms.toLocaleString()
        }) : ss("seasonPass:seasonOver")
      }(Fs, as, Ys);
      return (0, ds.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, ds.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: qs
          }), (0, ds.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, ds.jsx)(gs.c, {
              name: "gift"
            }), Fs("seasonPass:giftingTab")]
          })]
        }), (0, ds.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: zs.name
        }), (0, ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Xs && (0, ds.jsx)(Ed, {
            outfit: Xs
          }), null === Xs && (0, ds.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, ds.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== zs.previewUrl && (0, ds.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: zs.previewUrl,
                alt: "",
                draggable: !1
              }), null === zs.previewUrl && (0, ds.jsx)(gs.c, {
                name: "crown"
              })]
            })
          })]
        }), null === Ms && (0, ds.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Fs("seasonPass:giftingUltraCharacterText")
        }), null !== os && (0, ds.jsxs)("div", {
          className: bs()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === as
          }),
          children: [(0, ds.jsx)(gs.c, {
            name: 0 === as ? "check" : "lock"
          }), os]
        }), 0 !== as && Ys && (0, ds.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, ds.jsx)(ld, {
            onBeforeOpen: Gd
          })
        })]
      })
    }

    function yd(ss) {
      let {
        config: Ms,
        own: qs,
        accruing: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)();
      return (0, ds.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, ds.jsxs)("div", {
          children: [(0, ds.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, ds.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: as("seasonPass:giftingExplainerTitle")
            }), (0, ds.jsx)(SX.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, ds.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, ds.jsx)("li", {
                  children: as("seasonPass:giftingUltraCharacterText")
                }), (0, ds.jsx)("li", {
                  children: as("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, ds.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: as("seasonPass:giftingExplainerText")
          })]
        }), (0, ds.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Ms.tiers.map(((ss, Ms) => (0, ds.jsx)(Cd, {
            prize: Ad(ss, Ms, qs),
            accruing: Ps
          }, ss.pack))), (0, ds.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), (0, ds.jsx)(Cd, {
            prize: {
              pack: Ms.topPack,
              earnedBy: as("seasonPass:giftingTopPlaces", {
                places: Ms.topPackPlaces
              }),
              toGo: null !== qs && void 0 !== qs && qs.topPackOwned ? 0 : null
            },
            accruing: Ps
          }), (0, ds.jsx)(Cd, {
            prize: {
              pack: null,
              earnedBy: as("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Ps
          })]
        }), Ps && (0, ds.jsx)(ld, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function Cd(ss) {
      let {
        prize: Ms,
        accruing: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)(), as = Ld(Ms.pack, Ps);
      return (0, ds.jsxs)("button", {
        type: "button",
        className: bs()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Ms.pack
        }),
        onClick: () => {
          fd(Ms, qs)
        },
        children: [(0, ds.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== as.previewUrl && (0, ds.jsx)("img", {
            src: as.previewUrl,
            alt: "",
            draggable: !1
          }), null === as.previewUrl && (0, ds.jsx)(gs.c, {
            name: "crown"
          })]
        }), (0, ds.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: as.name
        }), (0, ds.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Ms.earnedBy
        })]
      })
    }
    var ed = qs(5996),
      hd = qs(4372);

    function Nd(ss) {
      let {
        leaderboard: Ms,
        config: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)(), as = (0, kd.i)(Ms), Ys = (0, xd.d)(qs.topPack), Fs = (0, ed.h)(qs.tiers, Ms.own.superGems) ? Ms.own.superGems : null, zs = qs.tiers.length;
      return (0, ds.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, ds.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Ps("seasonPass:giftingLeaderboard")
        }), 0 === Ms.entries.length && (0, ds.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Ps("seasonPass:giftingEmpty")
        }), Ms.entries.length > 0 && (0, ds.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Ms.entries.map((ss => (0, ds.jsxs)("li", {
            className: bs()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: ss.isOwn,
              SeasonGiftingRowTop: null !== ss.topPlace
            }),
            children: [(0, ds.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ss.rank
            }), (0, ds.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, ds.jsx)(eF.g, {
                playerSocialPreview: {
                  ...ss.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === ss.topPlace && (0, ds.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: Ps("seasonPass:giftingWinsCharacter"),
              "aria-label": Ps("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, ds.jsx)(gs.c, {
                name: "crown"
              })
            }), null !== ss.topPlace && null !== Ys && (0, ds.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Ys,
              alt: Ps("seasonPass:giftingWinsCape"),
              title: Ps("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, ds.jsx)(ud, {
              superGems: ss.superGems,
              lastTier: zs
            })]
          }, ss.player.name)))
        }), null !== as && (0, ds.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof as && (0, ds.jsxs)(ds.Fragment, {
            children: [(0, ds.jsx)("span", {
              className: "SeasonGiftingRank",
              children: as.toLocaleString()
            }), (0, ds.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Ps("seasonPass:giftingYou")
            })]
          }), "unnumbered" === as && (0, ds.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Ps("seasonPass:giftingYou")
          }), "unranked" === as && (0, ds.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Ps("seasonPass:giftingNotRanked", {
              places: hd.h.toLocaleString()
            })
          }), (0, ds.jsx)(ud, {
            superGems: Fs,
            lastTier: zs
          })]
        })]
      })
    }

    function ud(ss) {
      let {
        superGems: Ms,
        lastTier: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return null === Ms ? (0, ds.jsx)(SX.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Ps("seasonPass:giftingTotalsHidden", {
          tier: qs
        })
      }) : (0, ds.jsx)(BX.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Ms
      })
    }

    function Vd(ss) {
      let {
        config: Ms,
        own: qs,
        accruing: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), {
        superGems: Fs,
        unlocked: zs
      } = qs, Xs = Ms.tiers[Ms.tiers.length - 1], os = zs.every(Boolean), Bs = Math.min((0, ed.e)(Ms.tiers, Fs), Ms.tiers.length - 1);
      return (0, ds.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, ds.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, ds.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Ys("seasonPass:giftingYourGifts")
          }), os && as && (0, ds.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Ys("seasonPass:giftingAllUnlocked")
          }), !as && (0, ds.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Ys("seasonPass:seasonOver")
          })]
        }), (0, ds.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Ys("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Xs.superGems,
          "aria-valuenow": Math.min(Fs, Xs.superGems),
          "aria-valuetext": Ys("seasonPass:giftingTotalA11y", {
            superGems: Fs.toLocaleString()
          })
        }), (0, ds.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Ms.tiers.map(((ss, vs) => {
            const Xs = Td(ss.pack),
              os = (0, kd.e)(Ms.tiers, vs, Fs);
            return (0, ds.jsxs)(Ps.Fragment, {
              children: [(0, ds.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, ds.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * os + "%"
                  }
                }), vs === Bs && (0, ds.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": os
                  },
                  children: (0, ds.jsx)(BX.e, {
                    amount: Fs
                  })
                })]
              }), (0, ds.jsxs)("button", {
                type: "button",
                className: bs()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: zs[vs]
                }),
                onClick: () => {
                  fd(Ad(ss, vs, qs), as)
                },
                children: [(0, ds.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, ds.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Ys("seasonPass:previewTier", {
                      tier: vs + 1
                    })
                  }), null !== Xs.previewUrl && (0, ds.jsx)("img", {
                    src: Xs.previewUrl,
                    alt: "",
                    draggable: !1
                  }), zs[vs] && (0, ds.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Ys("seasonPass:giftingUnlocked"),
                    children: (0, ds.jsx)(gs.c, {
                      name: "check"
                    })
                  })]
                }), (0, ds.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Xs.name
                }), (0, ds.jsx)(BX.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ss.superGems
                })]
              })]
            }, ss.pack)
          }))
        })]
      })
    }
    var wd = qs(6004);

    function rd(ss) {
      let {
        seasonId: Ms,
        config: qs,
        accruing: Ps
      } = ss;
      const {
        t: as
      } = (0, vs.H)(), {
        state: Ys,
        retry: bs
      } = (0, wd.c)(Ms, !0), gs = (0, ts.b)().userContext.getOwnedCosmeticPacks(), Fs = "loaded" === Ys.status ? {
        superGems: Ys.leaderboard.own.superGems,
        unlocked: (0, kd.m)(qs.tiers, Ys.leaderboard.own.superGems, gs),
        topPackOwned: gs.includes(qs.topPack)
      } : null;
      return (0, ds.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, ds.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Ys.status && (0, ds.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, ds.jsx)(Ss.c, {})
          }), "error" === Ys.status && (0, ds.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, ds.jsxs)("div", {
              className: "SeasonPassScreenNotice",
              children: [(0, ds.jsx)("p", {
                className: "SeasonPassScreenMessage",
                children: as("seasonPass:errorLoadGifting")
              }), (0, ds.jsx)(zs.c, {
                className: "SeasonPassScreenRetry",
                onClick: bs,
                children: as("seasonPass:retry")
              })]
            })
          }), "loaded" === Ys.status && null !== Fs && (0, ds.jsxs)(ds.Fragment, {
            children: [(0, ds.jsx)(Vd, {
              config: qs,
              own: Fs,
              accruing: Ps
            }), (0, ds.jsx)(Nd, {
              leaderboard: Ys.leaderboard,
              config: qs
            })]
          })]
        }), (0, ds.jsx)(yd, {
          config: qs,
          own: Fs,
          accruing: Ps
        })]
      })
    }

    function jd(ss) {
      let {
        show: Ms
      } = ss;
      return Ms ? (0, ds.jsx)(md, {}) : null
    }

    function md() {
      const {
        t: ss
      } = (0, vs.H)(), Ms = (0, uX.e)();
      (0, Ps.useEffect)((() => Gd), []);
      const [qs, as] = (0, NX.h)((ss => {
        (0, fM.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ss
        })
      }));
      return (0, ds.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Ms.status && (0, ds.jsx)(Ss.c, {}), "error" === Ms.status && (0, ds.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, ds.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: ss("seasonPass:errorLoad")
          }), (0, ds.jsx)(zs.c, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              uX.b.retry()
            },
            children: ss("seasonPass:retry")
          })]
        }), "noSeason" === Ms.status && (0, ds.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, ds.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Jz.g)(ss)
          })
        }), "loaded" === Ms.status && (0, ds.jsx)(so, {
          view: Ms.view,
          claimingKeys: Ms.claimingKeys,
          tab: qs,
          onTabChange: as
        })]
      })
    }

    function so(ss) {
      let {
        view: Ms,
        claimingKeys: qs,
        tab: Ps,
        onTabChange: as
      } = ss;
      const {
        t: Ys
      } = (0, vs.H)(), gs = Ms.config.gifting, Fs = null !== gs && "gifting" === Ps, zs = Ms.config.tiers.filter((ss => "needsHyper" === Ms.tileState({
        tier: ss.tier,
        track: "hyper"
      }))).length, Xs = qs.size > 0;
      return (0, ds.jsxs)("div", {
        className: bs()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Fs
        }),
        children: [(0, ds.jsx)(sd, {
          view: Ms,
          claiming: Xs,
          tabs: null !== gs ? {
            value: Ps,
            onChange: as
          } : null
        }), Fs && (0, ds.jsx)(rd, {
          seasonId: Ms.state.seasonId,
          config: gs,
          accruing: (0, VX.g)(Ms)
        }, Ms.state.seasonId), !Fs && (0, ds.jsxs)(ds.Fragment, {
          children: [(0, ds.jsx)(Hd, {
            view: Ms,
            claimingKeys: qs,
            hyperWaitingCount: zs,
            onClaim: Mo
          }), (0, ds.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, ds.jsx)(mX, {
              count: Ms.claimable.length,
              claiming: Xs
            }), !Ms.state.hasHyperRank && (0, ds.jsx)(cd, {
              waitingCount: zs
            })]
          })]
        })]
      })
    }

    function Mo(ss) {
      uX.b.claim(ss).catch((ss => {
        console.error("Failed to claim season pass reward", ss)
      }))
    }
    var qo = qs(3653),
      Po = qs(6389);
    var ao = qs(4644),
      Yo = qs(36563);
    const bo = (0, qs(3968).b)() ? {
        Label: (0, Ps.lazy)((() => Promise.all([qs.e(277), qs.e(336), qs.e(276), qs.e(278), qs.e(337), qs.e(335)]).then((() => qs(44397))).then((ss => ({
          default: ss.AchievementsTabLabel
        }))))),
        Shown: (0, Ps.lazy)((() => Promise.all([qs.e(277), qs.e(336), qs.e(276), qs.e(278), qs.e(337), qs.e(335)]).then((() => qs(44397))).then((ss => ({
          default: ss.AchievementsTabShown
        }))))),
        Body: (0, Ps.lazy)((() => Promise.all([qs.e(277), qs.e(336), qs.e(276), qs.e(278), qs.e(337), qs.e(335)]).then((() => qs(44397)))))
      } : null,
      go = ss => {
        let {
          action: Ms,
          padAction: qs
        } = ss;
        const {
          isTouchScreen: Ps
        } = (0, Hs.p)(["isTouchScreen"]), as = (0, Da.B)();
        return Ps && !as ? null : (0, ds.jsx)(za.e, {
          className: "EverythingMenuTabKey",
          noaAction: Ms,
          padHidesKey: !0,
          padMenuShortcut: qs
        })
      },
      vo = (0, Ps.memo)((function() {
        const {
          t: ss
        } = (0, vs.H)(), {
          gameState: Ms,
          openEverythingMenuName: qs,
          crosshairGameView: Ys,
          everythingMenuOverLoadingScreen: gs
        } = (0, Hs.p)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: Fs
        } = (0, ts.b)(), Xs = (0, zb.i)(Date.now()), os = (0, zM.usePurchasesAllowed)(), Bs = (0, xM.H)(), {
          view: Os
        } = (0, Sq.x)(), is = "dot" === Bs || null === Bs && "ready" === (null === Os || void 0 === Os ? void 0 : Os.kind), Ds = (ss, Ms) => (0, ds.jsx)(go, {
          action: ss,
          padAction: Ms
        }), [Gs, Zs] = (0, Ps.useState)(null), [Qs, Ws] = (0, Ps.useState)(null), Es = (0, Ps.useRef)(null), cs = (0, Ps.useRef)(null);
        (0, Ps.useEffect)((() => {
          var ss;
          const Ms = null === (ss = cs.current) || void 0 === ss ? void 0 : ss.querySelector(".EverythingMenuTabActive");
          null === Ms || void 0 === Ms || Ms.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [qs]);
        const Ss = {
            ..."inGame" === Ms ? {} : (0, zs.X)({
              focusOnClick: !1
            }),
            ...Db.h
          },
          ps = ss => {
            const Ms = (0, tb.h)((Ms => {
              (0, zs.U)(Ms.currentTarget), Hs.d.set({
                openEverythingMenuName: ss
              })
            }), "pointerup");
            return {
              ...Ss,
              onPointerDown: ss => {
                Ss.onPointerDown(ss), Ms.onPointerDown(ss)
              },
              onPointerUp: ss => {
                Ss.onPointerUp(ss), Ms.onPointerUp(ss)
              },
              onClick: Ms.onClick
            }
          },
          Ks = bo && (0, ds.jsx)("div", {
            ...ps(VM.D),
            "data-pad-tab": !0,
            "data-pad-selected": qs === VM.D ? "true" : void 0,
            className: bs()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: qs === VM.D
            }),
            children: (0, ds.jsx)(Ps.Suspense, {
              fallback: null,
              children: (0, ds.jsx)(bo.Label, {})
            })
          }),
          ns = null !== qs;
        (0, Ps.useEffect)((() => {
          qs === VM.q.CUSTOMISATION ? (0, fM.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, qo.f)()
          }) : null === qs && Hs.d.get("everythingMenuOverLoadingScreen") && Hs.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [qs]);
        const Is = qs !== VM.q.COSMETIC_SHOP && !Ys,
          xs = qs === VM.q.SHOP;
        async function Ls() {
          await async function() {
            if (!Gs) return;
            await Gs(), Zs(null)
          }(), Hs.d.set({
            openEverythingMenuName: null
          })
        }
        const Ts = (0, Ps.useRef)(null),
          ls = (0, Ps.useCallback)((() => null !== Ts.current && (0, WX.d)(Ts.current)), []);

        function As() {
          ls() || Ls()
        }(0, Ps.useEffect)((() => (0, JF.L)(ls)), [ls]);
        const fs = (0, Ps.useMemo)((() => "inGame" === Ms ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              (0, QX.e)()
            }
          } : (0, ks.isDiscordClient)() ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              uM.m.discordActivity().then((ss => {
                ss.exit("User exited the game")
              }))
            }
          } : null), [Ms, ss]),
          Rs = ns && !Ys,
          ys = "inGame" !== Ms,
          Cs = Rs && ys,
          es = ys || qs === VM.D;
        (0, Ps.useLayoutEffect)((() => {
          if (Cs) return Hs.d.set({
            menuCoversPage: !0
          }), () => {
            Hs.d.set({
              menuCoversPage: !1
            })
          }
        }), [Cs]);
        const hs = (0, Ps.useRef)(null);
        ! function(ss, Ms) {
          (0, Ps.useEffect)((() => {
            var qs;
            const Ps = (0, Po.f)();
            if (!Ms || null === Ps || !(0, Po.d)({
                site: ks.siteUsed,
                isMobileApp: (0, Us.isMobileApp)(),
                isTouchScreen: Hs.d.get("isTouchScreen")
              })) return;
            const as = null === (qs = ss.current) || void 0 === qs ? void 0 : qs.querySelector(".EverythingMenuBackButton");
            return as ? Ps(as) : void 0
          }), [ss, Ms])
        }(hs, Rs && !(0, JF.l)(qs) && "inGame" === Ms);
        const Ns = (0, ds.jsx)("div", {
          className: bs()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Qs
          }),
          onClick: As,
          children: (0, ds.jsx)(zs.f, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, ds.jsx)(Gb.b, {
          showing: ns,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: xs,
          doGameplayStartStopOnShow: "inGame" === Ms,
          children: (0, ds.jsx)(Ub.e, {
            className: bs()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: gs
            }),
            show: Rs,
            children: (0, ds.jsx)(Zb.b, {
              close: As,
              togglePointerLock: !1,
              children: (0, ds.jsxs)("div", {
                className: "EverythingMenu",
                ref: hs,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": es ? "1" : "0.85"
                },
                children: [!(0, JF.l)(qs) && (0, ds.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, ds.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [fs && (0, ds.jsx)(zs.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        fs.onClick()
                      },
                      children: fs.text
                    }), ns && os && (0, ds.jsx)("div", {
                      ...Ss,
                      className: "EverythingMenuWallet",
                      title: ss("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, xM.p)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, ds.jsx)(UX.e, {})
                    })]
                  }), (0, ds.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: cs,
                    "data-pad-tabs": "1",
                    children: [(0, ds.jsxs)("div", {
                      ...ps(VM.q.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": qs === VM.q.SETTINGS ? "true" : void 0,
                      className: bs()("EverythingMenuTab", {
                        EverythingMenuTabActive: qs === VM.q.SETTINGS
                      }),
                      children: [ss("general:settings"), Ds("OpenSettings", "pause")]
                    }), (0, ds.jsxs)("div", {
                      ...ps(VM.q.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": qs === VM.q.CUSTOMISATION ? "true" : void 0,
                      className: bs()("EverythingMenuTab", {
                        EverythingMenuTabActive: qs === VM.q.CUSTOMISATION
                      }),
                      children: [ss("general:player"), Ds("OpenCharacterCustomization")]
                    }), Us.featureFlags.useSocialFeatures && (0, ds.jsxs)("div", {
                      ...ps(VM.q.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": qs === VM.q.SOCIAL ? "true" : void 0,
                      className: bs()("EverythingMenuTab", {
                        EverythingMenuTabActive: qs === VM.q.SOCIAL
                      }),
                      ...(0, fM.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, qs === VM.q.SOCIAL),
                      children: [ss("socialBar:social"), (0, ds.jsx)(hX.d, {})]
                    }), Xs && (0, ds.jsx)("div", {
                      ...ps(VM.q.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": qs === VM.q.SEASON_PASS ? "true" : void 0,
                      className: bs()("EverythingMenuTab", {
                        EverythingMenuTabActive: qs === VM.q.SEASON_PASS
                      }),
                      children: (0, Jz.C)(ss, Xs.seasonId)
                    }), Ks && bo && (0, ds.jsx)(Ps.Suspense, {
                      fallback: Ks,
                      children: (0, ds.jsx)(bo.Shown, {
                        children: Ks
                      })
                    }), (0, Sq.o)(Os) && (0, ds.jsxs)("div", {
                      ...ps(VM.q.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": qs === VM.q.COSMETIC_SHOP ? "true" : void 0,
                      className: bs()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: qs === VM.q.COSMETIC_SHOP
                      }),
                      children: [(0, ds.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ss("store:title")
                      }), "new" === Bs && (0, ds.jsx)(Dz, {}), is && (0, ds.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Ms && (0, ds.jsxs)("div", {
                      ...ps(VM.q.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": qs === VM.q.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: bs()("EverythingMenuTab", {
                        EverythingMenuTabActive: qs === VM.q.LOBBY_LEADERBOARD
                      }),
                      children: [ss("general:lobby"), Ds("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, ds.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Ns
                  })]
                }), (0, JF.l)(qs) && null === Qs && Ns, (0, JF.l)(qs) && null !== Qs && (0, as.createPortal)(Ns, Qs), (0, ds.jsxs)("div", {
                  ref: Ts,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, ds.jsx)(vb, {
                    show: qs === VM.q.SETTINGS,
                    setBeforeResumeCallback: Zs
                  }), (0, ds.jsx)(Ob, {
                    show: qs === VM.q.CUSTOMISATION
                  }), (0, ds.jsx)(cv.Provider, {
                    value: Ws,
                    children: (0, ds.jsx)(Ps.Suspense, {
                      fallback: null,
                      children: (0, ds.jsx)(zF, {
                        show: qs === VM.q.SHOP
                      })
                    })
                  }), (0, ds.jsx)(GF, {
                    show: qs === VM.q.LOBBY_LEADERBOARD
                  }), os && (0, ds.jsx)(ZX, {
                    show: qs === VM.q.COSMETIC_SHOP
                  }), !os && (0, ds.jsx)(vX, {
                    show: qs === VM.q.COSMETIC_SHOP
                  }), (0, ds.jsx)(CX, {
                    show: qs === VM.q.SOCIAL
                  }), (0, ds.jsx)(jd, {
                    show: qs === VM.q.SEASON_PASS
                  }), bo && qs === VM.D && (0, ds.jsx)(Ps.Suspense, {
                    fallback: null,
                    children: (0, ds.jsx)(bo.Body, {})
                  })]
                }), (0, ds.jsx)(Ps.Suspense, {
                  fallback: null,
                  children: (0, ds.jsx)(Yo.f, {})
                }), !(0, Us.isMobileApp)() && (0, ao.l)() && (0, Qb.e)(Fs.getPlayerRanks()) && (0, ds.jsx)(Ub.e, {
                  ref: Es,
                  className: bs()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: xs
                  }),
                  show: Is,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, ds.jsx)(EX.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Es
                    },
                    showing: ns && Is,
                    verticalAlign: "center",
                    horizontalAlign: xs ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36516: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      f: () => is
    });
    qs(36520);
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1467),
      gs = qs(1785),
      vs = qs(4056),
      Fs = qs(1713),
      zs = qs(3769),
      Xs = qs(4792),
      ds = qs(3408),
      os = qs(1552);

    function Bs(ss) {
      let {
        endsAt: Ms,
        className: qs,
        children: Ps
      } = ss;
      return (0, os.jsxs)("span", {
        className: Ys()("NewPlayerDealClock", qs),
        children: [(0, os.jsx)(Fs.c, {
          name: "hourglass"
        }), (0, os.jsx)(vs.h, {
          toTime: Ms
        }), Ps]
      })
    }

    function Os(ss) {
      let {
        offered: Ms,
        needsLogin: qs,
        busy: Ps,
        highlight: as,
        lit: vs,
        onBuy: Fs
      } = ss;
      const {
        t: Bs
      } = (0, bs.H)(), {
        pack: Os
      } = Ms, is = (0, Xs.f)(Ms.package);
      return (0, os.jsxs)("div", {
        className: Ys()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: as
        }),
        children: [(0, os.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [vs && (0, os.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, os.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, os.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, os.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, os.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, os.jsx)("img", {
            src: ds.e[Ms.tier],
            alt: "",
            draggable: !1
          }), (0, os.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Bs("newPlayerDeal:tag")
          })]
        }), (0, os.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, os.jsx)(zs.e, {
            className: "NewPlayerDealPackAmount",
            amount: Os.gems
          }), (0, os.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Bs("newPlayerDeal:split", {
              usual: Os.usualGems.toLocaleString(),
              bonus: (Os.gems - Os.usualGems).toLocaleString()
            })
          })]
        }), (0, os.jsx)(gs.j, {
          className: "NewPlayerDealBuy",
          loading: Ps,
          onClick: Fs,
          ariaLabel: Bs("newPlayerDeal:buyLabel", {
            amount: Os.gems.toLocaleString(),
            price: is
          }),
          children: Bs(qs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: is
          })
        })]
      })
    }

    function is(ss) {
      let {
        view: Ms,
        needsLogin: qs,
        busy: as,
        highlight: gs,
        lit: vs = !1,
        limitBelow: Fs = !0,
        onBuy: zs
      } = ss;
      const {
        t: Xs
      } = (0, bs.H)();
      return (0, os.jsxs)("div", {
        className: Ys()("NewPlayerDealPacks", Ms.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Ms.packs.map(((ss, Ms) => (0, os.jsxs)(Ps.Fragment, {
          children: [Ms > 0 && (0, os.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, os.jsx)("i", {})
          }), (0, os.jsx)(Os, {
            offered: ss,
            needsLogin: qs,
            busy: as,
            highlight: gs === ss.pack.packageId,
            lit: vs,
            onBuy: () => {
              zs(ss)
            }
          })]
        }, ss.pack.packageId))), Fs && (0, os.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, os.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Xs("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36528: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Qs,
      f: () => Es
    });
    qs(36520);
    var Ps = qs(4781),
      as = qs(1814),
      Ys = qs(4766),
      bs = qs(4741),
      gs = qs(4267),
      vs = qs(4276),
      Fs = qs(1467),
      zs = qs(1666),
      Xs = qs(1368),
      ds = qs(1785),
      os = qs(1713),
      Bs = qs(3769),
      Os = qs(4068),
      is = qs(4037),
      Ds = qs(4046),
      ts = qs(4049),
      Gs = qs(1552);
    const Zs = new gs.c(vs.getBillingClient, vs.addPurchaseRecordListener);

    function Us(ss, Ms) {
      null !== ss && (0, is.q)(ss) || ((0, as.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Ms.pack.packageId}`
      }), null !== ss && (0, is.v)(ss), Qs(Ms.pack.gems))
    }

    function Qs(ss) {
      zs.NotificationProvider.showCustomPopup({
        body: Ms => (0, Gs.jsx)(Ws, {
          gems: ss,
          close: Ms
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Ws(ss) {
      let {
        gems: Ms,
        close: qs
      } = ss;
      const {
        t: Ps
      } = (0, Fs.H)();
      return (0, Gs.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Gs.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Gs.jsx)(os.c, {
            name: "circle-check"
          }), (0, Gs.jsx)(Bs.e, {
            amount: Ms
          }), (0, Gs.jsx)("span", {
            children: Ps("newPlayerDeal:added")
          })]
        }), (0, Gs.jsx)(ds.j, {
          className: "NewPlayerDealAddedOk",
          onClick: qs,
          children: Ps("general:ok")
        })]
      })
    }

    function Es(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: qs
      } = (0, Xs.b)(), as = (ss, qs) => {
        Ms(), (0, Ys.c)(ss, qs, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: gs,
        notice: Fs,
        buy: zs
      } = (0, bs.c)(as), ds = (0, vs.usePageBillingEligible)(qs), os = (0, Ds.j)(), Bs = null === os ? !ds : os.guest && !qs.isLoggedIn();
      return {
        purchaseUnderWay: gs,
        notice: Fs,
        needsLogin: Bs,
        buyPack: function(Ms, Ys) {
          (0, is.D)("new_player_deal.buy", (0, ts.d)(Ms.arm, ss, Ys.pack.packageId)), null === os ? zs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(Ys), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, Ms, qs) {
              const as = (0, is.d)(Ms);
              switch (ss.kind) {
                case "completed":
                  Us(as, qs);
                  break;
                case "pending":
                case "blocked":
                  Zs.followForPage(ss.intentId, (() => {
                    Os.premiumCurrencyWalletStore.refresh(), Us(as, qs)
                  }));
                  break;
                case "unknownPackage":
                  (0, is.L)(Ms, null);
                  break;
                case "failed":
                  ss.errorKey === Ps.c.newPlayerDealUnavailable && (0, is.L)(Ms, null)
              }
            }(ss, qs, Ys)
          })) : Bs ? as(Ys.pack.packageId, null) : Us((0, is.d)(qs), Ys)
        }
      }
    }
  },
  36435: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1814),
      as = qs(1812),
      Ys = qs(2522),
      bs = qs(2334),
      gs = qs(1552);

    function vs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Fs(ss) {
      var Ms, qs;
      let {
        title: Fs,
        buttonText: zs,
        onClick: Xs,
        analyticsClick: ds,
        touchPressOn: os
      } = ss;
      return (0, gs.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, Ps.getAnalyticsClickAttributes)(ds),
        ...os ? (0, as.h)(Xs, os) : {
          onClick: Xs
        },
        children: [(0, gs.jsx)(Ys.b, {
          className: "ShopHyperOfferLogo"
        }), (0, gs.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gs.jsx)(bs.c, {
            text: null !== (Ms = vs(Fs)) && void 0 !== Ms ? Ms : ""
          })
        }), (0, gs.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gs.jsx)(bs.c, {
            text: null !== (qs = vs(zs)) && void 0 !== qs ? qs : ""
          })
        })]
      })
    }
  },
  36308: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(5964),
      bs = qs(1467),
      gs = qs(1713),
      vs = qs(1785),
      Fs = qs(1831),
      zs = qs(1666),
      Xs = qs(3960),
      ds = qs(1552);
    const os = {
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

    function Bs(ss) {
      let {
        platform: Ms
      } = ss;
      const qs = "youtube" === Ms;
      return (0, ds.jsxs)("span", {
        className: as()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: qs
        }),
        children: [qs && (0, ds.jsx)(Xs.e, {
          variant: "white"
        }), !qs && (0, ds.jsx)(gs.c, {
          name: os[Ms].icon,
          kit: "brands"
        })]
      })
    }

    function Os(ss) {
      let {
        platform: Ms,
        link: qs,
        editable: Ps,
        userContext: as,
        onLinksUpdated: Xs
      } = ss;
      const {
        t: Os
      } = (0, bs.H)(), is = os[Ms];
      if (!qs && !Ps) return null;

      function Ds() {
        var ss;
        if (!as || !Xs) return;
        zs.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: is.name
            }
          },
          prefixText: Ys.q[Ms],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === qs || void 0 === qs ? void 0 : qs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: qs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await Fs.e.setSocialLink(as, Ms, ss.value) : await Fs.e.clearSocialLink(as, Ms), Xs()
          } catch (qs) {
            console.error("Failed to update social link", qs), zs.NotificationProvider.showAlertPopup({
              title: qs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (qs) {
        const ss = `@${qs.handle}`;
        return (0, ds.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: is.color
          },
          href: qs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ds.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ds.jsx)(Bs, {
              platform: Ms
            }), (0, ds.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ds.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), Ps && (0, ds.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, vs.X)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), Ds()
            },
            children: (0, ds.jsx)(gs.c, {
              name: "pen-to-square"
            })
          }), !Ps && (0, ds.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ds.jsx)(gs.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ds.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: is.color
        },
        ...(0, vs.X)(),
        onClick: () => {
          Ds()
        },
        children: [(0, ds.jsx)(Bs, {
          platform: Ms
        }), (0, ds.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ds.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: is.name
          }), (0, ds.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Os("homePage:profileSocialLinkAdd")
          })]
        }), (0, ds.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ds.jsx)(gs.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function is(ss) {
      let {
        socialLinks: Ms,
        editable: qs = !1,
        userContext: Ps,
        onLinksUpdated: as
      } = ss;
      if (!qs && 0 === Ms.length) return null;
      const bs = new Map(Ms.map((ss => [ss.platform, ss]))),
        gs = qs ? Ys.n : Ms.map((ss => ss.platform));
      return (0, ds.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ds.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: gs.map((ss => (0, ds.jsx)(Os, {
            platform: ss,
            link: bs.get(ss),
            editable: qs,
            userContext: Ps,
            onLinksUpdated: as
          }, ss)))
        })
      })
    }
  },
  36476: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1552);

    function bs(ss) {
      let {
        owned: Ms,
        total: qs
      } = ss;
      return qs <= 1 ? null : (0, Ys.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: qs
        }, ((ss, qs) => (0, Ys.jsx)("span", {
          className: as()("TierPip", {
            Filled: qs < Ms
          })
        }, qs)))
      })
    }
  },
  36514: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(60),
      as = qs(5257);

    function Ys() {
      const [ss, Ms] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        let ss = !0;
        return (0, as.f)().then((() => {
          ss && Ms(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  36535: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(2375),
      as = qs(1831);
    const Ys = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Ms) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [Ps, as] of Ms) this.pending.set(Ps, as);
        if (null !== this.timer) return;
        const qs = this.lastSentAt + 1100 - Date.now();
        qs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), qs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Ms = Array.from(this.pending, (ss => {
          let [Ms, qs] = ss;
          return {
            Cq: Ms,
            eq: qs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), as.e.updateCosmetics(ss, Ms).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function bs(ss, Ms) {
      for (const [qs, Ps] of Ms) ss.setPlayerCosmetics(qs, Ps);
      if (null === Ps.gameBridge.latest("connectedGame").websocketUrl) Ys.save(ss, Ms);
      else
        for (const [qs, as] of Ms) Ps.gameBridge.send("updateMyCosmetic", {
          Cq: qs,
          eq: as
        })
    }
  },
  36543: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      d: () => Bs,
      g: () => zs,
      h: () => Ds,
      l: () => Fs,
      n: () => Xs,
      r: () => Os,
      t: () => os
    });
    var Ps = qs(3479),
      as = qs(1894),
      Ys = qs(3482),
      bs = qs(1900),
      gs = qs(36550),
      vs = qs(789);

    function Fs(ss, Ms, qs) {
      return !(0, Ps.w)(ss, Ms) && !(0, Ps.E)(ss, Ms, qs)
    }

    function zs(ss, Ms, qs, Ps) {
      return Object.entries(ss).filter((ss => {
        let [as, Ys] = ss;
        return Ms[as] !== Ys && !Fs(as, Ys, qs) && !Ps(as, Ys)
      }))
    }

    function Xs(ss, Ms) {
      return !(0, Ps.D)(ss, Ms)
    }

    function ds(ss) {
      return Object.entries(ss).filter((ss => {
        let [Ms, qs] = ss;
        return !(0, Ps.w)(Ms, qs)
      }))
    }

    function os(ss, Ms) {
      return Xs(ss, Ms) && ds(ss).some((ss => {
        let [qs, as] = ss;
        return (0, Ps.E)(qs, as, Ms)
      }))
    }

    function Bs(ss) {
      return as.n.find((Ms => (0, as.i)(Ms) === ss))
    }

    function Os(ss, Ms) {
      return as.t.includes(ss) && null === (0, Ps.p)(ss, Ms)
    }

    function is(ss, Ms, qs) {
      var as;
      if (!Fs(ss, Ms, qs)) return null;
      const bs = (0, Ys.k)(ss, Ms).cosmeticPack;
      return Os(bs, qs) ? bs : null !== (as = (0, Ps.f)(ss, Ms).find((ss => Os(ss, qs)))) && void 0 !== as ? as : null
    }

    function Ds(ss, Ms, qs) {
      const Ys = function(ss, Ms) {
          for (const [as, Ys] of Object.entries(bs.b)) {
            var qs;
            if (!(0, gs.d)(Ys.cosmetics, ss) || !Xs(Ys.cosmetics, Ms)) continue;
            const bs = null !== (qs = Bs(as)) && void 0 !== qs ? qs : Ys.cosmeticPack;
            if (Object.entries(Ys.cosmetics).every((ss => {
                let [qs, as] = ss;
                return !Fs(qs, as, Ms) || (0, Ps.b)(bs, qs, as)
              })) && Os(bs, Ms)) return bs
          }
          return null
        }(Ms, qs),
        zs = null === Ys ? [] : [{
          kind: "characters",
          pack: Ys
        }],
        ds = "characters" === ss ? vs.t : [ss, ...vs.t.filter((Ms => Ms !== ss))];
      for (const bs of ds) {
        const ss = Ms[bs];
        if (void 0 === ss || null !== Ys && (0, Ps.b)(Ys, bs, ss)) continue;
        const gs = is(bs, ss, qs);
        if (null === gs) continue;
        const vs = void 0 === (0, as.i)(gs) ? -1 : zs.findIndex((ss => ss.pack === gs)); - 1 === vs ? zs.push({
          kind: bs,
          pack: gs
        }) : zs[vs] = {
          kind: "characters",
          pack: gs
        }
      }
      return zs
    }
  },
  36381: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Os,
      e: () => Bs
    });
    qs(36387);
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(36377);

    function gs(ss, Ms) {
      return Math.max(1, Math.round(ss * Ms))
    }

    function vs(ss, Ms) {
      const qs = Ms * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Ps = function(ss, Ms) {
          if (ss.lines) return gs(ss.lineThickness, Ms) % 2;
          if (ss.dot) return gs(ss.dotSize, Ms) % 2;
          return Fs(ss, Ms) % 2
        }(ss, Ms),
        as = zs(ss.lineThickness * qs, Ps),
        Ys = gs(ss.lineLength, qs),
        bs = Math.round(ss.gap * qs),
        vs = ss.outline > 0 ? gs(ss.outline, qs) : 0,
        ds = [];
      if (ss.lines && (ds.push({
          x: as + bs,
          y: 0,
          w: Ys,
          h: as,
          arm: "right"
        }), ds.push({
          x: -bs - Ys,
          y: 0,
          w: Ys,
          h: as,
          arm: "left"
        }), ds.push({
          x: 0,
          y: as + bs,
          w: as,
          h: Ys,
          arm: "down"
        }), ss.tStyle || ds.push({
          x: 0,
          y: -bs - Ys,
          w: as,
          h: Ys,
          arm: "up"
        }), 0 === bs && ds.push({
          x: 0,
          y: 0,
          w: as,
          h: as
        })), ss.dot) {
        const Ms = zs(ss.dotSize * qs, Ps),
          Ys = ss.lines && 0 === bs && ss.dotSize > ss.lineThickness ? Math.max(Ms, as + 2) : Ms,
          gs = (as - Ys) / 2;
        ds.push({
          x: gs,
          y: gs,
          w: Ys,
          h: Ys
        })
      }
      const os = ds.map((ss => ({
        ...ss,
        x: ss.x - vs,
        y: ss.y - vs,
        w: ss.w + 2 * vs,
        h: ss.h + 2 * vs
      })));
      let Bs = null,
        Os = null;
      if (ss.circle) {
        const Ms = gs(ss.circleThickness, qs),
          Ys = function(ss, Ms) {
            return ss + (ss % 2 === Ms ? 0 : 1)
          }(Fs(ss, qs), Ps),
          bs = (as - Ys) / 2;
        Bs = Xs(bs, Ys, Ms), vs > 0 && (Os = Xs(bs - vs, Ys + 2 * vs, Ms + 2 * vs))
      }
      return {
        cell: as,
        fills: ds,
        outlines: vs > 0 ? os : [],
        ring: Bs,
        ringOutline: Os
      }
    }

    function Fs(ss, Ms) {
      return Math.round(ss.circleRadius * Ms * 2 + gs(ss.circleThickness, Ms))
    }

    function zs(ss, Ms) {
      return Math.max(2 - Ms, 2 * Math.round((ss - Ms) / 2) + Ms)
    }

    function Xs(ss, Ms, qs) {
      const Ps = 2 * qs >= Ms - 1;
      return {
        x: ss,
        y: ss,
        size: Ms,
        border: Math.min(qs, Math.floor(Ms / 2)),
        filled: Ps
      }
    }
    var ds = qs(1552);
    const os = 1.4;

    function Bs(ss, Ms) {
      return ss && Ms ? `scale(${os})` : "scale(1)"
    }

    function Os(ss) {
      return "classic" === ss.settings.style ? (0, ds.jsx)(ts, {
        ...ss
      }) : (0, ds.jsx)(cs, {
        ...ss
      })
    }
    const is = .125;

    function Ds(ss, Ms) {
      const qs = {};
      if (ss.color !== bs.e.color && (qs.color = (0, bs.l)(ss.color)), ss.opacity !== bs.e.opacity && (qs.opacity = ss.opacity / 100), ss.outline !== bs.e.outline || ss.outlineColor !== bs.e.outlineColor) {
        const Ms = ss.outline,
          Ps = (0, bs.l)(ss.outlineColor);
        qs.textShadow = Ms > 0 ? `-${Ms}px 0 ${Ps}, 0 ${Ms}px ${Ps}, ${Ms}px 0 ${Ps}, 0 -${Ms}px ${Ps}` : "none"
      }
      if (ss.size !== bs.e.size) {
        const Ps = ss.size / 100;
        qs.fontSize = Ms ? `calc(max(1.3rem, 18px) * ${Ps})` : `calc(1.3rem * ${Ps})`, qs.marginTop = `-${is}em`, qs.transformOrigin = `50% calc(50% + ${is}em)`
      }
      return qs
    }

    function ts(ss) {
      let {
        settings: Ms,
        touch: qs,
        inPreview: Ps,
        inEditor: Ys,
        pressed: bs = !1,
        pressRef: gs
      } = ss;
      return (0, ds.jsx)("div", {
        className: as()("Crosshair", {
          Touch: qs,
          CrosshairInPreview: Ps,
          CrosshairInEditor: Ys || Ps
        }),
        ref: gs,
        style: {
          transform: Bs(bs, Ms.growOnClick),
          ...Ds(Ms, qs)
        },
        children: "+"
      })
    }

    function Gs(ss, Ms) {
      return ss / Ms + "px"
    }

    function Zs(ss, Ms, qs, Ps) {
      return {
        ...Ws(ss, Ms, qs),
        width: Gs(ss.w, qs),
        height: Gs(ss.h, qs),
        background: Ps
      }
    }

    function Us(ss, Ms, qs) {
      return {
        left: Gs(ss.x, Ms),
        top: Gs(ss.y, Ms),
        width: Gs(ss.size, Ms),
        height: Gs(ss.size, Ms),
        borderWidth: Gs(ss.border, Ms),
        borderColor: qs,
        background: ss.filled ? qs : void 0
      }
    }
    const Qs = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Ws(ss, Ms, qs) {
      const [Ps, as] = ss.arm ? Qs[ss.arm] : [0, 0], Ys = Math.round(Ms * qs);
      return {
        left: Gs(ss.x + Ps * Ys, qs),
        top: Gs(ss.y + as * Ys, qs)
      }
    }

    function Es(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function cs(ss) {
      let {
        settings: Ms,
        inPreview: qs,
        inEditor: Ps,
        pressed: gs = !1,
        spread: Fs,
        spreadRef: zs
      } = ss;
      const Xs = (0, Ys.useRef)(null),
        {
          box: Bs,
          dpr: Os
        } = function(ss) {
          const [Ms, qs] = (0, Ys.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ys.useLayoutEffect)((() => {
            const Ms = ss.current;
            if (!Ms) return;
            const Ps = () => {
              const ss = Ms.getBoundingClientRect(),
                Ps = window.devicePixelRatio || 1;
              qs((Ms => Ms.dpr === Ps && Ms.box.left === ss.left && Ms.box.top === ss.top && Ms.box.width === ss.width && Ms.box.height === ss.height ? Ms : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: Ps
              }))
            };
            Ps();
            const as = new ResizeObserver(Ps);
            return as.observe(Ms), window.addEventListener("resize", Ps), window.addEventListener("scroll", Ps, !0), () => {
              as.disconnect(), window.removeEventListener("resize", Ps), window.removeEventListener("scroll", Ps, !0)
            }
          }), [ss]), Ms
        }(Xs),
        is = (0, Ys.useRef)(Os);
      is.current = Os;
      const Ds = vs(Ms, Os, gs && Ms.growOnClick ? os : 1),
        ts = function(ss, Ms, qs) {
          const Ps = Math.round((ss.left + ss.width / 2) * qs - Ms / 2),
            as = Math.round((ss.top + ss.height / 2) * qs - Ms / 2);
          return {
            x: Ps / qs - ss.left,
            y: as / qs - ss.top
          }
        }(Bs, Ds.cell, Os),
        Gs = (0, bs.l)(Ms.color),
        Qs = (0, bs.l)(Ms.outlineColor),
        cs = (0, Ys.useRef)(0);
      (0, Ys.useLayoutEffect)((() => {
        if (zs) return zs.current = ss => {
          var Ms;
          cs.current = ss, null === (Ms = Xs.current) || void 0 === Ms || Ms.querySelectorAll("[data-arm]").forEach((Ms => {
            Object.assign(Ms.style, Ws(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(Ms), ss, is.current))
          }))
        }, () => {
          zs.current = null
        }
      }), [zs]);
      const Ss = null !== Fs && void 0 !== Fs ? Fs : cs.current;
      return (0, ds.jsx)("div", {
        ref: Xs,
        className: as()("CrosshairShapes", {
          CrosshairInPreview: qs,
          CrosshairInEditor: Ps || qs,
          CrosshairSpreads: void 0 !== zs
        }),
        children: (0, ds.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ts.x,
            top: ts.y,
            opacity: Ms.opacity / 100
          },
          children: (0, ds.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ds.ringOutline && (0, ds.jsx)("div", {
              className: "CrosshairRing",
              style: Us(Ds.ringOutline, Os, Qs)
            }), Ds.outlines.map(((ss, Ms) => (0, ds.jsx)("div", {
              className: "CrosshairPart",
              ...Es(ss),
              style: Zs(ss, Ss, Os, Qs)
            }, `o${Ms}`))), Ds.ring && (0, ds.jsx)("div", {
              className: "CrosshairRing",
              style: Us(Ds.ring, Os, Gs)
            }), Ds.fills.map(((ss, Ms) => (0, ds.jsx)("div", {
              className: "CrosshairPart",
              ...Es(ss),
              style: Zs(ss, Ss, Os, Gs)
            }, `f${Ms}`)))]
          })
        })
      })
    }
  },
  36394: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      h: () => is,
      l: () => Os
    });
    var Ps = qs(36377);
    const as = "XH1-",
      Ys = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      bs = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      gs = ["color", "outlineColor"],
      vs = 1 + 3 * gs.length + bs.length + 1,
      Fs = Math.ceil(8 * vs / Math.log2(62)),
      zs = as.length + Fs;

    function Xs(ss) {
      let Ms = 90;
      for (const qs of ss) Ms = 31 * Ms + qs & 255;
      return Ms
    }
    const ds = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      os = BigInt(ds.length);

    function Bs(ss, Ms) {
      let qs = 0n;
      for (const as of ss) {
        const ss = ds.indexOf(as);
        if (ss < 0) return null;
        qs = qs * os + BigInt(ss)
      }
      if (qs >> BigInt(8 * Ms) !== 0n) return null;
      const Ps = [];
      for (let as = 0; as < Ms; as++) Ps.unshift(Number(0xffn & qs)), qs >>= 8n;
      return Ps
    }

    function Os(ss) {
      let Ms = "shapes" === ss.style ? 1 : 0;
      Ys.forEach(((qs, Ps) => {
        ss[qs] && (Ms |= 1 << Ps + 1)
      }));
      const qs = [Ms];
      for (const as of gs) {
        const Ms = (0, Ps.h)(as, ss[as]);
        qs.push(Ms >> 16 & 255, Ms >> 8 & 255, 255 & Ms)
      }
      for (const as of bs) {
        const {
          min: Ms,
          step: Ys
        } = Ps.d[as];
        qs.push(Math.round(((0, Ps.h)(as, ss[as]) - Ms) / Ys))
      }
      return qs.push(Xs(qs)), as + function(ss, Ms) {
        let qs = 0n;
        for (const as of ss) qs = qs << 8n | BigInt(as);
        let Ps = "";
        for (let as = 0; as < Ms; as++) Ps = ds[Number(qs % os)] + Ps, qs /= os;
        return Ps
      }(qs, Fs)
    }

    function is(ss) {
      for (const Ms of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Fs}})`, "gi"))) {
        const ss = Ds(Bs(Ms[1], vs));
        if (ss) return ss
      }
      return null
    }

    function Ds(ss) {
      if (!ss || ss.length !== vs || Xs(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const Ms = ss[0],
        qs = {
          ...Ps.e,
          style: 1 & Ms ? "shapes" : "classic"
        };
      Ys.forEach(((ss, Ps) => {
        qs[ss] = 0 !== (Ms & 1 << Ps + 1)
      }));
      let as = 1;
      for (const Ps of gs) qs[Ps] = ss[as] << 16 | ss[as + 1] << 8 | ss[as + 2], as += 3;
      for (const Ys of bs) {
        const {
          min: Ms,
          step: bs
        } = Ps.d[Ys];
        qs[Ys] = (0, Ps.h)(Ys, Ms + ss[as] * bs), as++
      }
      return qs
    }
  },
  36377: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      e: () => as,
      h: () => Ys,
      l: () => Fs,
      o: () => vs,
      p: () => zs,
      r: () => gs,
      u: () => bs
    });
    const Ps = {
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
      as = Object.freeze({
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

    function Ys(ss, Ms) {
      var qs;
      const {
        min: Ys,
        max: bs,
        step: gs
      } = Ps[ss];
      if (!Number.isFinite(Ms)) return as[ss];
      const vs = (null !== (qs = String(gs).split(".")[1]) && void 0 !== qs ? qs : "").length,
        Fs = Number((Math.round(Ms / gs) * gs).toFixed(vs));
      return Math.min(bs, Math.max(Ys, Fs))
    }

    function bs(ss, Ms, qs) {
      const Ps = "number" === typeof qs ? Ys(Ms, qs) : qs;
      return {
        ...ss,
        [Ms]: Ps
      }
    }

    function gs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(as).every((Ps => qs.includes(Ps) || ss[Ps] === Ms[Ps]))
    }

    function vs(ss) {
      return gs(ss, as)
    }

    function Fs(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function zs(ss) {
      const Ms = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return Ms ? parseInt(Ms[1], 16) : null
    }
  },
  36396: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      d: () => ds
    });
    var Ps = qs(60),
      as = qs(36),
      Ys = qs(36394),
      bs = qs(36377);
    const gs = "crosshairCode";
    let vs = null;
    const Fs = new Set;

    function zs() {
      if (null === vs) {
        var ss;
        const Ms = as.h.getItem(gs);
        vs = null !== (ss = "string" === typeof Ms ? (0, Ys.h)(Ms) : null) && void 0 !== ss ? ss : bs.e
      }
      return vs
    }

    function Xs(ss) {
      vs = ss, (0, bs.o)(ss) ? as.h.removeItem(gs) : as.h.setItem(gs, (0, Ys.l)(ss));
      for (const Ms of Fs) Ms()
    }

    function ds() {
      const [ss, Ms] = (0, Ps.useState)(zs);
      return (0, Ps.useEffect)((() => {
        const ss = () => {
          Ms(zs())
        };
        return ss(), qs = ss, Fs.add(qs), () => {
          Fs.delete(qs)
        };
        var qs
      }), []), ss
    }
  },
  36479: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      f: () => bs,
      i: () => Ys
    });
    var Ps = qs(60);
    const as = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var Ms;
        return null !== (Ms = this.inFlight.get(ss)) && void 0 !== Ms ? Ms : 0
      }
      setInFlight(ss, Ms) {
        this.getInFlight(ss) !== Ms && (this.inFlight.set(ss, Ms), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = this.landings.get(ss)) || void 0 === qs ? void 0 : qs.at(-1)) && void 0 !== Ms ? Ms : null
      }
      hasLanding(ss, Ms) {
        var qs, Ps;
        return null !== (qs = null === (Ps = this.landings.get(ss)) || void 0 === Ps ? void 0 : Ps.includes(Ms)) && void 0 !== qs && qs
      }
      addLanding(ss, Ms) {
        var qs;
        const Ps = null !== (qs = this.landings.get(ss)) && void 0 !== qs ? qs : [];
        return this.landings.set(ss, [...Ps, Ms]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Ms))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Ys(ss, Ms) {
      const [qs, Ys] = (0, Ps.useState)((() => as.getInFlight(ss)));
      return (0, Ps.useLayoutEffect)((() => {
        const Ms = () => {
          Ys(as.getInFlight(ss))
        };
        return Ms(), as.subscribe(Ms)
      }), [ss]), Math.max(0, Ms - qs)
    }

    function bs(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Ps.useLayoutEffect)((() => {
        if (qs) return as.addLanding(ss, Ms.current)
      }), [ss, Ms, qs])
    }
  },
  36407: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => bs,
      j: () => vs,
      n: () => Fs,
      p: () => gs
    });
    var Ps = qs(90),
      as = qs(2126);
    const Ys = ".bloxdreplay",
      bs = "application/octet-stream";

    function gs() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Ys}`
    }

    function vs() {
      return !(0, Ps.isMobileApp)()
    }

    function Fs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs();
      return (0, as.d)(new Blob([ss], {
        type: bs
      }), Ms), Ms
    }
  },
  36582: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      e: () => Ys
    });
    var Ps = qs(10933);
    let as = {
      open: async () => {
        throw new Error(Ps.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Ys(ss) {
      as = ss
    }

    function bs() {
      return as
    }
  },
  10933: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      e: () => Fs,
      i: () => zs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = 1500,
      Ys = 1e3,
      bs = {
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
      gs = new Set(Object.values(bs).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function vs(ss) {
      return ss instanceof Error && gs.has(ss.message) ? ss.message : void 0
    }

    function Fs(ss) {
      Ps.l.ez("hideBottomMessage", ss.text)
    }

    function zs(ss) {
      var Ms;
      const qs = null !== (Ms = ss.timeoutMs) && void 0 !== Ms ? Ms : "Error" === ss.type ? as : Ys;
      Ps.l.ez("showBottomMessage", {
        message: ss.text,
        timeoutLength: qs,
        type: ss.type
      })
    }
  },
  36368: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      e: () => as
    });
    var Ps = qs(25);

    function as(ss, Ms) {
      return ss && !Ms
    }

    function Ys() {
      return as(Ps.d.get("isTouchScreen"), Ps.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6389: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      f: () => Ys,
      h: () => as
    });
    let Ps = null;

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }

    function bs(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  },
  36485: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => vs,
      D: () => zs,
      H: () => Ds,
      c: () => Ys,
      f: () => as,
      j: () => gs,
      m: () => Xs,
      p: () => Fs,
      s: () => bs,
      t: () => Bs,
      x: () => Os,
      y: () => ts,
      z: () => ds
    });
    var Ps = qs(450);
    const as = "bedwarsHud:",
      Ys = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function bs(ss) {
      if ("" !== ss) return {
        "--team": (0, Ps.$)(ss),
        "--teamText": (0, Ps.db)(ss)
      }
    }

    function gs(ss) {
      return `${(0,Ps.Y)(ss)} Bed`
    }

    function vs(ss) {
      const Ms = /^_?(\w+) Bed$/.exec(ss);
      return Ms ? (0, Ps.O)(Ms[1]) : null
    }

    function Fs(ss, Ms) {
      return ss(`${as}team_${Ms}`)
    }

    function zs(ss, Ms) {
      return [...ss.filter((ss => {
        let [qs] = ss;
        return qs === Ms
      })), ...ss.filter((ss => {
        let [qs] = ss;
        return qs !== Ms
      }))]
    }

    function Xs(ss, Ms) {
      return ss(`${as}phase_${Ms}`)
    }

    function ds(ss) {
      switch (ss) {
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
    const os = new Set(["armour", "damage", "generator"]);

    function Bs(ss, Ms, qs) {
      return os.has(Ms) ? ss(`${as}upgrade_${Ms}`, {
        level: (0, Ps.R)(qs)
      }) : ss("alarm" === Ms && qs >= 2 ? `${as}upgrade_recallAlarm` : `${as}upgrade_${Ms}`)
    }

    function Os(ss) {
      return ss.chest ? null : Ys.map((Ms => {
        let qs = 0;
        for (const as of ss.player) {
          var Ps;
          if ((null === as || void 0 === as ? void 0 : as.name) === Ms) qs += null !== (Ps = as.amount) && void 0 !== Ps ? Ps : 1
        }
        return qs
      })).join(",")
    }

    function is(ss) {
      return ss.split(",").map(Number)
    }

    function Ds(ss, Ms) {
      const qs = null === Ms ? void 0 : is(Ms);
      return Object.fromEntries(Ys.map(((Ms, Ps) => {
        var as;
        const Ys = ss[Ms],
          bs = null !== (as = null === Ys || void 0 === Ys ? void 0 : Ys.amount) && void 0 !== as ? as : 0,
          gs = null === Ys || void 0 === Ys ? void 0 : Ys.inventoryAmount;
        return [Ms, qs && void 0 !== gs ? Math.max(0, bs + qs[Ps] - gs) : bs]
      })))
    }

    function ts(ss, Ms) {
      const qs = is(Ms);
      return Ys.every(((Ms, Ps) => {
        var as;
        return (null === (as = ss[Ms]) || void 0 === as ? void 0 : as.inventoryAmount) === qs[Ps]
      }))
    }
  },
  36335: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return ss && !Ms
    }
    qs.d(Ms, {
      c: () => Ps
    })
  },
  36346: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(1578);

    function as() {
      var ss, Ms;
      return null !== (ss = null === (Ms = screen.orientation) || void 0 === Ms ? void 0 : Ms.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ys = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && as() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = as(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Ps.xO)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ss of this.resizers) ss()
          }
        }), 1e3)
      }
      heldSizer(ss) {
        let Ms = !1;
        return () => {
          if (Ms && this.isHeld()) return null;
          const qs = ss();
          return Ms ||= null !== qs, qs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  36299: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ts,
      f: () => Fs,
      i: () => Os,
      l: () => Bs
    });
    var Ps = qs(753),
      as = qs(1528),
      Ys = qs(1480),
      bs = qs(1377),
      gs = qs(2111);
    const vs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Fs(ss) {
      return vs[ss]
    }

    function zs(ss) {
      return (0, gs.e)(ss) ? "outdated" : ss instanceof Ps.b ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Xs(ss, Ms, qs) {
      return (0, bs.postJsonWithMetricsCookiesAndJsonResponse)(`${Ys.clientSideServerUrls.indexUrl}${Ms}`, qs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", Ms, ss), {
        outcome: "failed",
        failure: zs(ss)
      })))
    }

    function ds(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function os(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function Bs(ss) {
      const Ms = await Xs(ss, "/index/name/random", {});
      return ds(Ms) ? Ms : "err" in Ms ? os(Ms.err) : (ss.setPlayerName(Ms.name), {
        outcome: "changed",
        name: Ms.name
      })
    }
    async function Os(ss, Ms) {
      const qs = await Xs(ss, "/index/name/update", {
        name: Ms
      });
      return ds(qs) ? qs : "err" in qs ? os(qs.err) : qs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(Ms), {
        outcome: "changed",
        name: Ms
      })
    }

    function is(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Ps = 1 === Ms ? 1 : 10 ** (Ms - 1),
        Ys = String(Ps + Math.floor(qs() * (10 ** Ms - Ps)));
      return `${ss.slice(0,as.i-Ms)}${Ys}`
    }
    const Ds = [1, 2, 3, 4];
    async function ts(ss, Ms) {
      const qs = await Os(ss, Ms);
      if ("taken" !== qs.outcome) return qs;
      for (const Ps of Ds) {
        const qs = is(Ms, Ps),
          as = await Os(ss, qs);
        if ("taken" !== as.outcome) return as
      }
      return {
        outcome: "taken"
      }
    }
  },
  36355: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs
    });
    var Ps = qs(25);
    const as = 24,
      Ys = "farNametags",
      bs = 1e5;

    function gs() {
      var ss;
      return null === (ss = Ps.d.get("showDistantNametags")) || void 0 === ss || ss
    }

    function vs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Ys),
          Ms = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(Ms) && Ms >= 0 ? Math.min(Ms, bs) : null
      }()) && void 0 !== ss ? ss : gs() ? 0 : as
    }
  },
  36361: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => zs,
      j: () => Fs
    });
    var Ps = qs(951),
      as = qs(90),
      Ys = qs(813),
      bs = qs(1037);
    const gs = new Set(["mali_bifrost"]);

    function vs() {
      if (bs.h) return;
      const ss = (0, as.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, bs.e)("webgl_default")) return;
        return ss => "qualcomm" === (0, as.normaliseGpuVendor)((0, Ys.c)(ss).vendor)
      }
      const Ms = (0, Ps.m)();
      return null !== Ms && gs.has(Ms) && !(0, bs.e)("bifrost_webgl2") ? ss => (0, Ps.l)((0, Ys.c)(ss).vendor, Ms) : void 0
    }

    function Fs(ss, Ms) {
      return ss ? () => !0 : Ms()
    }
    async function zs(ss) {
      try {
        const Ms = Fs(ss, vs),
          qs = navigator.gpu;
        if (void 0 === Ms || void 0 === qs) return !1;
        const Ps = await (0, Ys.q)(qs, {
          seed: !1,
          compatibility: Ms
        });
        return "string" !== typeof Ps && Ps.compatibility && !(0, Ys.k)(Ps.adapter)
      } catch (Ms) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Ms), !1
      }
    }
  },
  36488: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => bs
    });
    const Ps = [{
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

    function as(ss) {
      let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const Ms = ss < 0 ? "-" : "",
            qs = Math.abs(ss);
          return qs >= 10 ? `${Ms}${qs.toFixed(1).replace(/\.0$/,"")}` : `${Ms}${qs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Ms = BigInt(Math.floor(ss))
      } else Ms = ss;
      const as = Ms < 0n ? -Ms : Ms,
        Ys = Ms < 0n ? "-" : "",
        bs = as.toString();
      if (bs.length <= qs) return `${Ys}${bs}`;
      const gs = 3 * Math.floor((bs.length - 1) / 3);
      if (gs < 3) return `${Ys}${bs}`;
      if (gs > 3 * Ps.length) {
        const ss = bs[0],
          Ms = bs.slice(1, 3).replace(/0+$/, "");
        return `${Ys}${Ms?`${ss}.${Ms}`:ss}e${bs.length-1}`
      }
      const {
        threshold: vs,
        suffix: Fs
      } = Ps[Ps.length - gs / 3], zs = as / vs, Xs = Number(1000n * (as % vs) / vs), ds = Number(zs) + Xs / 1e3;
      let os;
      return os = ds >= 100 ? Math.floor(ds).toString() : ds >= 10 ? ds.toFixed(1).replace(/\.0$/, "") : ds.toFixed(2).replace(/\.?0+$/, ""), `${Ys}${os}${Fs}`
    }
    const Ys = Ps.map((ss => {
      let {
        threshold: Ms,
        suffix: qs
      } = ss;
      return {
        threshold: Number(Ms),
        suffix: qs
      }
    })).filter((ss => {
      let {
        threshold: Ms
      } = ss;
      return Number.isFinite(Ms)
    }));

    function bs(ss) {
      const Ms = Math.abs(ss),
        qs = ss < 0 ? "-" : "";
      for (const {
          threshold: Ps,
          suffix: as
        }
        of Ys)
        if (Ms >= Ps) {
          const ss = Ms / Ps;
          if (ss >= 1e3) return `${qs}${Ms.toExponential(2).replace("e+","e")}`;
          let Ys;
          return Ys = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${qs}${Ys}${as}`
        } return `${qs}${Ms}`
    }
  },
  36423: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      g: () => ds,
      j: () => Xs,
      m: () => bs,
      o: () => Fs,
      s: () => vs
    });
    var Ps = qs(450);
    const as = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Ys = {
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

    function bs(ss) {
      var Ms;
      return null !== (Ms = Ys[ss]) && void 0 !== Ms ? Ms : {
        translationKey: ""
      }
    }
    const gs = {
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

    function vs(ss) {
      return as.includes(ss)
    }

    function Fs(ss) {
      var Ms;
      return !0 === (null === ss || void 0 === ss || null === (Ms = ss.customAttributes) || void 0 === Ms ? void 0 : Ms.cannotEnchant)
    }

    function zs(ss, Ms) {
      const {
        max: qs
      } = gs[ss].at(-1);
      return Ms <= qs
    }

    function Xs(ss) {
      const Ms = Math.sin(ss / 80),
        qs = ss => {
          if (ss <= 0) return 0;
          if (ss > 1) return 1;
          let Ms = 0;
          const qs = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Ps = 0; Ps < qs.length; Ps++) {
            Ms += (Ps % 2 === 0 ? 1 : -1) * qs[Ps] * Math.pow(ss, 2 + Ps) / (2 + Ps)
          }
          return 72 * Ms
        },
        Ps = .3 - .78 * Ms,
        as = .5 - .78 * Ms,
        Ys = .6 - .7 * Ms,
        bs = .8 - .6 * Ms;
      let gs = qs(Ps),
        vs = qs(as) - gs,
        Fs = qs(Ys) - vs - gs,
        zs = qs(bs) - Fs - vs - gs;
      Ps < .041 && (vs /= 1 - gs, Fs /= 1 - gs, zs /= 1 - gs, gs = 0), as < .041 && (gs /= 1 - vs, Fs /= 1 - vs, zs /= 1 - vs, vs = 0), Ys < .041 && (gs /= 1 - Fs, vs /= 1 - Fs, zs /= 1 - Fs, Fs = 0), bs < .041 && (gs /= 1 - zs, vs /= 1 - zs, Fs /= 1 - zs, zs = 0);
      return {
        commonProb: gs,
        uncommonProb: vs,
        rareProb: Fs,
        epicProb: zs,
        legendaryProb: 1 - (zs + Fs + vs + gs)
      }
    }

    function ds(ss, Ms) {
      const {
        min: qs,
        max: as
      } = gs[ss][Ms], Ys = Ps.e.sampleUniformIntDistribution(qs, as, "includeMax");
      return {
        ...Xs(Ys),
        level: Ys
      }
    }
  },
  36531: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = 10
  },
  36415: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      d: () => as,
      e: () => gs,
      i: () => Ys,
      k: () => bs
    });
    const Ps = 4194304,
      as = 16777216,
      Ys = 25,
      bs = 4096,
      gs = 8192
  },
  36409: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      i: () => vs,
      k: () => as,
      n: () => gs,
      r: () => bs,
      s: () => zs,
      t: () => Fs,
      v: () => Xs
    });
    var Ps = qs(36415);
    const as = "/v1/part",
      Ys = "/v1/finish",
      bs = "/v1/release",
      gs = "/v1/relay",
      vs = Ps.c,
      Fs = 6e4,
      zs = 15e3;

    function Xs(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  36387: () => {},
  36520: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);