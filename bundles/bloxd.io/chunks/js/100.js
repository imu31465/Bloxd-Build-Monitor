export const id = 100;
export const ids = [100, 250];
export const modules = {
  36652: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      e: () => hs,
      i: () => ps,
      j: () => xs
    });
    var ks = ts(4049),
      os = ts(4056),
      Es = ts(1649),
      Ps = ts(1428),
      Os = ts(1343),
      zs = ts(1516);

    function hs(ss, Cs) {
      return null === ss ? null : {
        collected: new Set(ss.collected),
        ownedPacks: Cs
      }
    }

    function ps(ss, Cs, ts) {
      return null !== ss && !(0, ks.g)(os.d, Cs, ts, ss.collected, ss.ownedPacks)
    }

    function xs(ss, Cs) {
      return Object.entries(Cs).some((Cs => {
        let [ts, ks] = Cs;
        return ps(ss, ts, ks)
      }))
    }

    function Ds(ss) {
      let {
        locked: Cs,
        children: ts
      } = ss;
      return Cs ? (0, zs.jsx)(qs, {
        children: ts
      }) : ts
    }

    function qs(ss) {
      var Cs;
      let {
        children: ts
      } = ss;
      const {
        t: ks
      } = (0, Ps.F)(), {
        userContext: os
      } = (0, Os.b)(), hs = null !== (Cs = os.dailyDrop) && void 0 !== Cs && Cs.hidden ? ks("dailyDrop:lockedFromHidden") : ks("dailyDrop:lockedFrom");
      return (0, zs.jsx)(Es.g, {
        tooltipInner: (0, zs.jsx)(zs.Fragment, {
          children: hs
        }),
        children: ts
      })
    }
  },
  36357: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      EverythingMenu: () => xq
    });
    var ks = ts(49),
      os = ts(66),
      Es = ts(1325),
      Ps = ts.n(Es),
      Os = ts(1679),
      zs = ts(1428),
      hs = ts(2555),
      ps = ts(1766),
      xs = ts(1334),
      Ds = ts(1516);

    function qs(ss) {
      return !!ss.iconElement || !!ss.faIcon
    }

    function fs(ss) {
      var Cs;
      let {
        items: ts,
        link: ks,
        onClick: os,
        selectedItemId: Es,
        className: fs,
        padStartsOnTab: Hs = !0
      } = ss;
      const {
        t: Ts
      } = (0, zs.F)(), Ms = (0, xs.k)(), ws = [];
      for (const Ps of ts) {
        var Xs;
        const ss = ws[ws.length - 1];
        var As;
        if (ss && ss.title === (null !== (Xs = Ps.section) && void 0 !== Xs ? Xs : null)) ss.items.push(Ps);
        else ws.push({
          title: null !== (As = Ps.section) && void 0 !== As ? As : null,
          items: [Ps]
        })
      }
      const Ss = Ms && ts.every(qs);
      return (0, Ds.jsxs)("div", {
        className: Ps()("MenuSideBarBody", fs),
        "data-pad-tabs": "2",
        children: [ws.map(((ss, Cs) => {
          var ts;
          return (0, Ds.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ss.title && (0, Ds.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Ts(ss.title)
            }), ss.items.map((ss => {
              var Cs;
              const ts = qs(ss);
              return (0, Ds.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Es === ss.id ? "true" : void 0,
                "data-pad-default-focus": Hs && Es === ss.id || void 0,
                className: Ps()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Es === ss.id
                }),
                onClick: () => {
                  os(ss.id)
                },
                children: [ts && (0, Ds.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Cs = ss.iconElement) && void 0 !== Cs ? Cs : (0, Ds.jsx)(Os.c, {
                    name: ss.faIcon
                  })
                }), (!Ms || !ts) && (0, Ds.jsx)("div", {
                  children: Ts(ss.title)
                }), ss.redDot && (0, Ds.jsx)(hs.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ss.id)
            }))]
          }, null !== (ts = ss.title) && void 0 !== ts ? ts : Cs)
        })), ks && (0, Ds.jsxs)("div", {
          ...(0, ps.X)(),
          "data-pad-destructive": null === (Cs = ks.padDestructive) || void 0 === Cs || Cs || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": Ss ? Ts(ks.title) : void 0,
          title: Ss ? Ts(ks.title) : void 0,
          onClick: ks.onClick,
          children: [(0, Ds.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Ds.jsx)(Os.c, {
              name: ks.faIcon
            })
          }), !Ss && (0, Ds.jsx)("div", {
            children: Ts(ks.title)
          }), !Ss && (0, Ds.jsx)(Os.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Hs = ts(6018);

    function Ts(ss) {
      let {
        columnRef: Cs,
        shown: ts = !0,
        ...os
      } = ss;
      const Es = (0, ks.useRef)(null),
        {
          before: zs,
          after: hs
        } = (0, Hs.e)(Es, "y");
      return (0, ks.useLayoutEffect)((() => {
        const ss = Es.current,
          Cs = ss.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Cs || 0 === ss.clientHeight) return;
        const ts = parseFloat(getComputedStyle(ss).scrollPaddingTop) || 0,
          ks = ss.getBoundingClientRect(),
          os = Cs.getBoundingClientRect();
        os.top < ks.top + ts ? ss.scrollTop -= ks.top + ts - os.top : os.bottom > ks.bottom - ts && (ss.scrollTop += os.bottom - (ks.bottom - ts))
      }), [os.selectedItemId, ts]), (0, Ds.jsxs)("div", {
        ref: Cs,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, Ds.jsx)("div", {
          ref: Es,
          className: Ps()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: zs,
            MenuSidebarScrollMoreBelow: hs
          }),
          children: (0, Ds.jsx)(fs, {
            ...os
          })
        }), hs && (0, Ds.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, Ds.jsx)(Os.c, {
            name: "angle-down"
          })
        })]
      })
    }
    var Ms = ts(3423),
      ws = ts(1343),
      Xs = ts(3846),
      As = ts(5037),
      Ss = ts(91),
      us = ts(2347),
      ns = ts(3686),
      vs = ts(3695),
      ls = ts(2025),
      Vs = ts(1778),
      Gs = ts(6876),
      as = ts(12),
      Fs = ts(36361);

    function Bs(ss) {
      let {
        setApplySettingsCallback: Cs
      } = ss;
      const {
        clientEscMenuOptions: ts
      } = (0, as.j)(["clientEscMenuOptions"]), [os, Es] = (0, ks.useState)(!1), [Ps, Os] = (0, ks.useState)(!1), [zs, hs] = (0, ks.useState)(6400), [xs, qs] = (0, ks.useState)(3600), [fs, Hs] = (0, ks.useState)(!1), [Ts, Ms] = (0, ks.useState)(!1);

      function ws(ss) {
        const Cs = "screenshot" === ss ? Os : Es;
        Cs(!0);
        const ts = fs ? "normals" : Ts ? "depth" : null;
        Fs.devTools.downloadScene(ss, {
          width: zs,
          height: xs,
          colouring: ts
        }).catch((ss => {
          console.error("Couldn't download the scene", ss)
        })).finally((() => {
          Cs(!1)
        }))
      }
      return (0, Ds.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Ds.jsx)(Gs.d, {
          label: "Disable Ambient Occlusion",
          checked: ts.disableAmbientOcclusion,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              disableAmbientOcclusion: ss
            }), Cs((() => Gs.k))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Fs.devTools.supports("ambientLight") && (0, Ds.jsx)(Gs.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: ts.ambientLightIntensity,
          onChange: ss => {
            Fs.devTools.setAmbientLightIntensity(ss).then((() => {
              as.c.setClientEscMenuOptions({
                ambientLightIntensity: ss
              })
            })).catch((ss => {
              console.error("Couldn't set the ambient light", ss)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Fs.devTools.supports("weaponRaycasts") && (0, Ds.jsx)(Gs.d, {
          label: "Show Weapon Raycasts",
          checked: ts.showWeaponRaycasts,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              showWeaponRaycasts: ss
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), Fs.devTools.supports("sceneDownload") && (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ds.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Ds.jsx)(Gs.d, {
              label: "Apply normal-based coloring",
              checked: fs,
              onClick: ss => {
                Hs(ss), ss && Ms(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Ds.jsx)(Gs.d, {
              label: "Apply depth-based coloring",
              checked: Ts,
              onClick: ss => {
                Ms(ss), ss && Hs(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Ds.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Ds.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Ds.jsx)(ls.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, Cs) => {
                  const ts = parseInt(ss) || 6400;
                  hs(ts)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: zs.toString()
              }), (0, Ds.jsx)("span", {
                children: "X"
              }), (0, Ds.jsx)(ls.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, Cs) => {
                  const ts = parseInt(ss) || 3600;
                  qs(ts)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: xs.toString()
              })]
            }), (0, Ds.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Ds.jsxs)(ps.c, {
                onClick: () => {
                  ws("screenshot")
                },
                disabled: Ps,
                children: [Ps && (0, Ds.jsx)(Vs.b, {}), "Download Screenshot"]
              }), (0, Ds.jsxs)(ps.c, {
                onClick: () => {
                  ws("glb")
                },
                disabled: os,
                children: [os && (0, Ds.jsx)(Vs.b, {}), "Download GLB"]
              })]
            })]
          }), (0, Ds.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var bs = ts(11134),
      cs = ts(763),
      Ks = ts(1350),
      Rs = ts(6151),
      Ls = ts(36372),
      gs = ts(4816),
      Us = ts(4954),
      ys = ts(1839),
      Ws = ts(1478),
      is = ts(724),
      rs = ts(2517),
      Zs = ts(2649),
      Qs = ts(1824),
      Is = ts(404),
      Ys = ts(676),
      ds = ts(3702),
      es = ts(2465);
    const Ns = "store:retiredRankEnds";

    function ms(ss) {
      let {
        until: Cs,
        className: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: os
      } = (0, zs.F)(), Es = new Date(Cs).toLocaleDateString((0, zs.q)(os.code, Ns), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, Ds.jsx)("span", {
        className: ts,
        children: ks(Ns, {
          date: Es
        })
      })
    }
    var sC = ts(692),
      CC = ts(4983),
      tC = ts(1636),
      kC = ts(4117),
      oC = ts(4980);

    function EC(ss) {
      let {
        preview: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), ks = (0, oC.c)(Cs, "store:retiredRankRefundText");
      return (0, Ds.jsx)(Ds.Fragment, {
        children: ts("store:retiredRankRefundText", {
          time: ks,
          amount: Cs.premiumCurrency.toLocaleString()
        })
      })
    }

    function PC(ss, Cs) {
      tC.NotificationProvider.showAlertPopup({
        title: ss,
        textOpts: Cs,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function OC(ss, Cs, ts) {
      const ks = Cs instanceof sC.b ? Cs.errorMessageForUser : null;
      null === ks && console.error(`Retired rank refund: ${ss} failed:`, Cs), PC(null !== ks && void 0 !== ks ? ks : ts)
    }

    function zC(ss) {
      let {
        className: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), [os, Es] = (0, ks.useState)(!1);
      return (0, Ds.jsx)(ps.d, {
        className: Cs,
        loading: os,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Es(!0), async function() {
            let ss;
            try {
              ss = await (0, CC.h)()
            } catch (Cs) {
              return void OC("loading the preview", Cs, "store:rankCheckFailed")
            }
            if (!0 === await tC.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Ds.jsx)(EC, {
                  preview: ss
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ss = await (0, CC.l)();
              (await Ks.userContextManager.getCurrentUserContext()).setRanks(ss.ranks), kC.premiumCurrencyWalletStore.refresh(), PC("store:retiredRankRefunded", {
                title: {
                  amount: ss.premiumCurrency.toLocaleString()
                }
              })
            } catch (Cs) {
              OC("refunding", Cs, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Es(!1)
          }))
        },
        children: ts("store:retiredRankRefund")
      })
    }
    var hC = ts(4992),
      pC = ts(2445),
      xC = ts(4363),
      DC = ts(2450),
      qC = ts(1170),
      fC = ts(4359);
    const HC = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function TC(ss, Cs) {
      return null !== Cs && void 0 !== Cs ? Cs : xC.n[ss]
    }

    function MC(ss, Cs) {
      let {
        store: ts,
        managementUrl: ks
      } = ss;
      if (!(0, xC.j)(ts)) return null;
      return {
        store: ts,
        url: ts === Cs || !(0, DC.c)(Cs) ? TC(ts, ks) : null
      }
    }
    async function wC() {
      try {
        return function(ss) {
          const Cs = new Map;
          for (const {
              store: ts,
              status: ks,
              autoRenewStatus: os,
              managementUrl: Es
            }
            of Object.values(ss.subscriptions)) !(0, xC.j)(ts) || (0, xC.k)(ks) || "willNotRenew" === os || Cs.has(ts) || Cs.set(ts, TC(ts, Es));
          return Array.from(Cs, (ss => {
            let [Cs, ts] = ss;
            return {
              store: Cs,
              managementUrl: ts
            }
          }))
        }(await (0, qC.k)((0, fC.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ss) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ss), null
      }
    }
    var XC = ts(4352),
      AC = ts(110),
      SC = ts(2635),
      uC = ts(1978),
      nC = ts(1464),
      vC = ts(4851);

    function lC(ss, Cs, ts) {
      const ks = Ys.r[(0, Ys.l)(Ys.r, Cs)],
        os = void 0 === ks ? void 0 : (0, AC.b)(ss.entitlements, ks.entitlementId);
      return void 0 === os || null === os.expiresAt || (0, xC.f)(os) <= ts ? null : os.willRenew && null === os.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(os.expiresAt, ts)
      } : {
        renews: !1,
        at: (0, xC.f)(os)
      }
    }
    var VC = ts(4833);
    const GC = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function aC() {
      (0, SC.g)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function FC() {
      try {
        var ss;
        const {
          offering: Cs
        } = await (0, fC.getBillingClient)().getOfferings((0, ds.m)(Ys.g.id).placementId);
        return null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.packages.find(VC.isPricedPackage)) && void 0 !== ss ? ss : null
      } catch (Cs) {
        return console.warn("Billing: loading the rank plan's price failed:", Cs), null
      }
    }

    function BC(ss) {
      const {
        userContext: Cs
      } = (0, ws.b)(), {
        superRankInfo: ts
      } = Cs, os = (0, pC.usePurchasesAllowed)(), Es = (0, Is._c)(ts), Ps = ss && os && (Es || Cs.ranksMayChange), [Os, zs] = (0, ks.useState)(null), [hs, ps] = (0, ks.useState)(!1), [xs, Ds] = (0, ks.useState)(!1), [qs, fs] = (0, ks.useState)(null);
      (0, ks.useEffect)((() => {
        if (!Ps) return;
        let ss = !1;
        const ts = () => {
          Promise.all([(0, fC.getBillingClient)().getSubscriptions(), FC()]).then((ts => {
            let [ks, os] = ts;
            ss || (zs({
              for: Cs,
              answer: ks,
              pkg: os
            }), ps(!1))
          }), (Cs => {
            console.error("Billing: loading the player's subscriptions failed:", Cs), ss || ps(!0)
          }))
        };
        ts();
        const ks = uC.b.addRefetchListener("billing", ts);
        return () => {
          ss = !0, ks()
        }
      }), [Ps, Cs]);
      const Hs = Ps && Es && null !== Os && Os.for === Cs ? function(ss, Cs, ts, ks) {
        var os;
        const {
          customerInfo: Es,
          actions: Ps
        } = ss, Os = Ys.r[(0, Ys.l)(Ys.r, Cs)], zs = void 0 === Os ? void 0 : (0, AC.b)(Es.entitlements, Os.entitlementId), hs = lC(Es, Cs, ks);
        if (void 0 === zs || null === hs) return null;
        const ps = Object.entries(Es.subscriptions).find((ss => {
          let [, Cs] = ss;
          return Cs.productId === zs.productId && Cs.store === zs.store && !(0, xC.k)(Cs.status)
        }));
        if (void 0 === ps) return null;
        const [xs, Ds] = ps, qs = (0, pC.getBillingStore)(), fs = (null === ts || void 0 === ts ? void 0 : ts.productId) === Ds.productId && Ds.store === qs;
        return {
          key: xs,
          tierId: Cs,
          info: Ds,
          actions: null !== (os = (0, AC.b)(Ps, xs)) && void 0 !== os ? os : GC,
          date: hs,
          pkg: fs ? ts : null,
          storePage: MC(Ds, qs)
        }
      }(Os.answer, ts.tier, Os.pkg, Date.now()) : null;

      function Ts() {
        return !(0, pC.sessionActsForAccount)(Cs) && (aC(), !0)
      }

      function Ms(ss) {
        ss instanceof XC.b && "loginRequired" === ss.code ? aC() : fs(function(ss) {
          return ss instanceof XC.b && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof XC.b && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing: a subscription action billing no longer offers:", ss), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ss), "store:subscriptionChangeFailed")
        }(ss))
      }
      return {
        subscription: Hs,
        loadFailed: Ps && Es && hs,
        busy: xs,
        errorKey: qs,
        change: async function(ss, ts) {
          if (null === Hs || xs || Ts()) return;
          if (void 0 !== ts && !await ts()) return;
          Ds(!0), fs(null);
          const ks = (0, fC.getBillingClient)();
          try {
            const ts = await ("cancel" === ss ? ks.cancelSubscription(Hs.key) : ks.resumeSubscription(Hs.key));
            zs({
              for: Cs,
              answer: ts,
              pkg: Hs.pkg
            }), (0, vC.g)()
          } catch (os) {
            Ms(os)
          } finally {
            Ds(!1)
          }
        },
        openManagePage: async function() {
          if (null === Hs || xs || Ts()) return;
          const ss = window.open("", "_blank");
          Ds(!0), fs(null);
          try {
            const Cs = await (0, fC.getBillingClient)().subscriptionManagementUrl(Hs.key, nC.g.get().getCurrentLanguageCode());
            null === ss ? window.open(Cs, "_blank", "noopener") : (ss.opener = null, ss.location.href = Cs)
          } catch (Cs) {
            null === ss || void 0 === ss || ss.close(), Ms(Cs)
          } finally {
            Ds(!1)
          }
        }
      }
    }
    var bC = ts(4884);

    function cC(ss, Cs) {
      return new Date(ss).toLocaleDateString(Cs, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function KC(ss) {
      var Cs;
      let {
        showing: ts,
        className: ks
      } = ss;
      const {
        t: os,
        selectedLanguage: Es
      } = (0, zs.F)(), {
        subscription: hs,
        loadFailed: xs,
        busy: qs,
        errorKey: fs,
        change: Hs,
        openManagePage: Ts
      } = BC(ts);
      if (xs) return (0, Ds.jsx)("div", {
        className: Ps()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", ks),
        children: os("store:subscriptionLoadFailed")
      });
      if (null === hs) return null;
      const {
        date: Ms,
        info: ws,
        actions: Xs,
        pkg: As,
        storePage: Ss
      } = hs, us = Ms.renews ? "store:renewsOn" : "store:endsOn", ns = cC(Ms.at, (0, zs.q)(Es.code, us)), vs = os((0, ds.m)(hs.tierId).nameKey), ls = null !== ws.billingIssueDetectedAt, Vs = null === Ss ? null : os("store:manageInStore", {
        store: HC[Ss.store]
      }), Gs = null !== (Cs = null === Ss || void 0 === Ss ? void 0 : Ss.url) && void 0 !== Cs ? Cs : null;
      return (0, Ds.jsxs)("div", {
        className: Ps()("RankSubscriptionManage", ks),
        children: [(0, Ds.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [os(us, {
            date: ns
          }), Ms.renews && null !== As && (0, pC.subscriptionsSold)() && (0, Ds.jsxs)(Ds.Fragment, {
            children: [" \xb7 ", os("store:pricePerMonth", {
              price: (0, bC.f)(As)
            })]
          })]
        }), ls && (0, Ds.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Ds.jsx)(Os.c, {
            name: "triangle-exclamation"
          }), " ", os("store:paymentFailing", {
            rank: vs
          })]
        }), null !== Vs && null === Gs && (0, Ds.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Vs
        }), (0, Ds.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Gs && (0, Ds.jsx)(ps.d, {
            onClick: () => {
              window.open(Gs, "_blank", "noopener")
            },
            children: Vs
          }), Xs.manage && (0, Ds.jsx)(ps.d, {
            disabled: qs,
            onClick: () => {
              Ts()
            },
            children: os(ls ? "store:updatePayment" : "payments:manageSubscription")
          }), Xs.resume && (0, Ds.jsx)(ps.c, {
            loading: qs,
            onClick: () => {
              Hs("resume")
            },
            children: os("store:resumeSubscription")
          }), Xs.cancel && (0, Ds.jsx)(ps.H, {
            loading: qs,
            onClick: () => {
              Hs("cancel", (() => async function(ss, Cs, ts) {
                const ks = Date.now() >= ss.info.currentPeriodEnd;
                return !0 === await tC.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: ks ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Cs
                    },
                    subtitle: {
                      rank: Cs,
                      date: ts
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(hs, vs, cC(ws.currentPeriodEnd, (0, zs.q)(Es.code, "store:cancelKeepsUntil")))))
            },
            children: os("store:cancelSubscription")
          })]
        }), null !== fs && (0, Ds.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: os(fs)
        })]
      })
    }
    var RC = ts(3432),
      LC = ts(4124);

    function gC(ss) {
      const {
        t: Cs,
        selectedLanguage: ts
      } = (0, zs.F)(), {
        userContext: os
      } = (0, ws.b)(), {
        superRankInfo: Es
      } = os, Ps = (0, pC.usePurchasesAllowed)(), Os = ss && ((0, Is._c)(Es) || os.ranksMayChange) && Ps, {
        accountId: hs,
        data: ps
      } = (0, LC.h)(vC.c, Os);
      if ((0, ks.useEffect)((() => {
          if (Os) return vC.c.watchAccount(), uC.b.addRefetchListener("billing", ((ss, Cs) => {
            "reconnected" === ss ? vC.c.refreshAfterReconnect(Cs) : vC.c.refresh()
          }))
        }), [Os]), !Os || !(0, Is._c)(Es) || null === ps || hs !== os.whamm) return null;
      const xs = lC(ps, Es.tier, Date.now());
      if (null === xs) return null;
      const Ds = xs.renews ? "store:renewsOn" : "store:endsOn",
        qs = (0, zs.d)(ts.code, Ds, xs.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        fs = (0, pC.getBillingStore)(),
        Hs = null !== fs && (0, xC.j)(fs) ? function(ss, Cs) {
          const ts = Object.values(ss.subscriptions).find((ss => ss.store === Cs && !(0, xC.k)(ss.status)));
          return void 0 === ts ? null : TC(Cs, ts.managementUrl)
        }(ps, fs) : null;
      return {
        text: Cs(Ds, {
          date: qs
        }),
        manageUrl: Hs
      }
    }
    var UC = ts(1447),
      yC = ts(36376),
      WC = ts(1803),
      iC = ts(4367),
      rC = ts(3781);

    function ZC(ss) {
      let {
        showing: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        data: ks,
        failed: os
      } = (0, LC.h)(iC.d, Cs);
      return 0 === (null === ks || void 0 === ks ? void 0 : ks.length) || null === ks && !os ? null : (0, Ds.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Ds.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ts("paymentHistory:title")
        }), null === ks && os && (0, Ds.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ts("paymentHistory:loadFailed")
        }), null !== ks && (0, Ds.jsx)("ul", {
          className: "PaymentHistoryList",
          children: ks.map((ss => (0, Ds.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Ds.jsx)(rC.e, {
              entry: ss
            }), (0, Ds.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Ds.jsx)("div", {
                children: (0, rC.j)(ts, ss)
              }), (0, Ds.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ss.at).toLocaleDateString(), "number" === typeof ss.orderId && ` \xb7 ${ts("paymentHistory:order",{orderId:ss.orderId})}`]
              })]
            })]
          }, (0, iC.c)(ss))))
        })]
      })
    }
    var QC = ts(11524),
      JC = ts(1455),
      IC = ts(1438),
      YC = ts(1610),
      dC = ts(392),
      eC = ts(3977);
    const NC = {
      appStore: {
        name: HC.appStore,
        ...dC.hc.appStore
      },
      googlePlay: {
        name: HC.googlePlay,
        ...dC.hc.googlePlay
      },
      discord: {
        name: HC.discord,
        ...dC.hc.discord
      }
    };

    function mC(ss) {
      let {
        warning: Cs,
        subscriptions: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return null !== ts && 0 === ts.length ? (0, Ds.jsx)(Ds.Fragment, {
        children: ks(Cs)
      }) : (0, Ds.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [ks(Cs), null === ts && (0, Ds.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: ks("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== ts && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: ks("auth:deleteAccountStoreSubscriptions")
          }), (0, Ds.jsx)(eC.c, {
            className: "DeleteAccountSubtitleLinks",
            links: ts.map((ss => {
              let {
                store: Cs,
                managementUrl: ts
              } = ss;
              return {
                ...NC[Cs],
                url: ts
              }
            }))
          })]
        })]
      })
    }

    function jC(ss) {
      let {
        deletion: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, zs.F)(), os = ss => null === ss ? "" : (0, zs.d)(ks.code, Cs.message, ss, {
        dateStyle: "medium"
      });
      return (0, Ds.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [ts(Cs.message, {
          date: os(Cs.erasesAt),
          until: os(Cs.keptUntil),
          reviewDate: os(Cs.reviewAt)
        }), (0, Ds.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: ts("auth:accountDeletionFooter")
        })]
      })
    }
    var st = ts(6168);

    function Ct(ss) {
      let {
        showing: Cs
      } = ss;
      const {
        userContext: ts,
        isUserContextUpdating: os
      } = (0, ws.b)(), {
        t: Es
      } = (0, zs.F)(), [Ps, Os] = (0, ks.useState)(!1), [hs, xs] = (0, ks.useState)(null), qs = (0, ks.useRef)(Cs);
      (0, ks.useEffect)((() => (qs.current = Cs, () => {
        qs.current = !1
      })), [Cs]);
      const fs = os || Ps;
      return (0, Ds.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Ds.jsxs)(ps.H, {
          onClick: async function() {
            if (!Ps) {
              Os(!0);
              try {
                const ss = await async function() {
                  const [ss, Cs] = await Promise.all([wC(), kt(ts)]);
                  if (!qs.current) return JC.e.ok();
                  const ks = (0, Ws.d)(ts.getPlayerName(), !Ss.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await tC.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: ks
                        }
                      },
                      subtitle: (0, Ds.jsx)(mC, {
                        warning: tt(ts.hasLogin(), Cs),
                        subscriptions: ss
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Cs ? Es("auth:deleteAccountTypedConfirm", {
                        playerName: ks
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return JC.e.ok();
                  const os = await (0, Ks.postJsonWithMetricsCookiesAndJsonResponse)(`${IC.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: as.c.get("gameState")
                  }, {
                    retries: 3
                  }, ts.getMetricsCookies());
                  if (os.error) return JC.e.error(os.error);
                  const {
                    deletion: Ps
                  } = os;
                  await tC.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Ds.jsx)(jC, {
                      deletion: Ps
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, cs.isDiscordClient)() && (await YC.l.discordActivity()).exit("User deleted their account");
                  return st.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, Rs.c)(ts.whamm, {
                    keepStoredGuest: !0
                  }), JC.e.ok()
                }(), Cs = ss.isError() ? ss.asError().message : null;
                xs(Cs)
              } catch (ss) {
                console.error("Failed to delete account:", ss), xs(Es("auth:genericDeleteAccountError"))
              }
              Os(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: fs,
          children: [fs && (0, Ds.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Ds.jsx)(Vs.b, {})
          }), Es("auth:deleteAccount")]
        }), hs && (0, Ds.jsx)("div", {
          className: "DeleteAccountError",
          children: hs
        })]
      })
    }

    function tt(ss, Cs) {
      return (0, cs.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ss ? "auth:deleteAccountLossWarning" : Cs ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function kt(ss) {
      try {
        const {
          accountCreatedAt: Cs
        } = await (0, qC.k)(Qs.e.getPlayerProfile(ss, {
          lowerCaseName: ss.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Cs && Date.now() - Cs >= 7 * Is.h
      } catch (Cs) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Cs), !0
      }
    }
    var ot = ts(5516),
      Et = ts(5534),
      Pt = ts(5527);

    function Ot(ss) {
      let {
        showing: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        data: ks,
        failed: os
      } = (0, LC.h)(ot.e, Cs), Es = null === ks ? null : (0, ot.f)(ks);
      return (0, Ds.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Ds.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ts("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Es && !os && (0, Ds.jsx)(Vs.b, {}), null === Es && os && (0, Ds.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [ts("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Ds.jsx)(ps.c, {
            className: "SmallTextLight",
            onClick: () => {
              ot.e.refresh()
            },
            children: ts("general:tryAgain")
          })]
        }), 0 === (null === Es || void 0 === Es ? void 0 : Es.length) && (0, Ds.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: ts("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Es && Es.length > 0 && (0, Ds.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Es.map((ss => {
            let {
              name: Cs,
              exclusion: ks
            } = ss;
            const os = Pt.g[ks];
            return (0, Ds.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Ds.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Cs
              }), (0, Ds.jsx)(ps.d, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Et.c)(os, Cs, {
                    chatMessage: null
                  })
                },
                children: ts(Pt.k[os].text)
              })]
            }, Cs)
          }))
        })]
      })
    }
    const zt = (0, ks.memo)((function(ss) {
      var Cs, ts;
      let {
        showing: os,
        inGame: Es
      } = ss;
      const {
        t: hs,
        selectedLanguage: xs
      } = (0, zs.F)(), {
        hideSocialLocationFrom: qs
      } = (0, as.j)(["hideSocialLocationFrom"]), fs = (0, pC.usePurchasesAllowed)(), Hs = (0, QC.l)();
      (0, hC.j)();
      const Ts = (0, Ms.e)(),
        {
          userContext: Xs,
          isUserContextUpdating: As
        } = (0, ws.b)(),
        [us, ns] = (0, ks.useState)(null !== (Cs = Xs.getPlayerName()) && void 0 !== Cs ? Cs : ""),
        [vs, Fs] = (0, ks.useState)(null),
        Bs = (0, Is.Jc)((0, zs.q)(xs.code, "general:timeLeft"), Xs.superRankInfo),
        Ns = null === (ts = gC(os)) || void 0 === ts ? void 0 : ts.text,
        sC = Date.now(),
        CC = (0, es.j)(sC),
        tC = (0, ds.u)(sC),
        kC = (0, es.f)(sC),
        oC = (0, ds.m)(CC.id),
        {
          purchasing: EC,
          error: PC,
          purchase: OC
        } = (0, gs.b)(Us.e),
        xC = kC && (0, Ds.jsxs)(ps.h, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, RC.m)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, Ds.jsx)(ds.k, {}), hs(oC.giftKey)]
        }),
        DC = (0, ds.l)(Xs.getPlayerRanks(), sC),
        qC = (0, ds.p)(Xs.superRankInfo, sC),
        fC = CC.id !== Ys.v.id || (0, Is._c)(Xs.superRankInfo),
        HC = fC && !DC && (0, Is._c)(Xs.superRankInfo) ? Xs.superRankInfo : null,
        TC = Bs ? hs("general:timeLeft", {
          time: Bs
        }) : !(fC && fs) && Ns,
        [MC, wC] = (0, ks.useState)(!1),
        [XC, AC] = (0, ks.useState)(!1),
        SC = (0, ks.useRef)(null),
        uC = (0, ks.useRef)(null);
      (0, bs.c)(uC, Es);
      const nC = (0, ks.useRef)(null),
        vC = (0, rs.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        lC = Xs !== Ks.NULL_USER_CONTEXT && !Xs.isLoggedIn(),
        VC = lC && 0 !== (null === vC || void 0 === vC ? void 0 : vC.length),
        GC = lC && !Xs.hasLogin(),
        [aC, FC] = (0, ks.useState)([]),
        [BC, bC] = (0, ks.useState)(!1),
        cC = Xs.playerHasRank("youtuber"),
        LC = (0, ks.useCallback)((() => Qs.e.getPlayerProfile(Xs, {
          lowerCaseName: Xs.getPlayerName().toLowerCase()
        }).then((ss => {
          FC(ss.socialLinks)
        })).catch((ss => {
          console.error("Failed to refresh social links", ss)
        }))), [Xs]);

      function iC(ss) {
        ss !== us && ((0, Ws.m)(ss) ? (ss = (0, Ws.n)(ss), Fs(hs("homePage:nameCharacters"))) : Fs(null), SC.current && (SC.current.value = ss), ns(ss))
      }
      return (0, ks.useEffect)((() => (!0 === os ? (clearInterval(nC.current), nC.current = setInterval(Ts, 1e3)) : clearInterval(nC.current), () => {
        clearInterval(nC.current)
      })), [os, Ts]), (0, ks.useEffect)((() => {
        var ss;
        ns(null !== (ss = Xs.getPlayerName()) && void 0 !== ss ? ss : "")
      }), [Xs]), (0, ks.useEffect)((() => {
        if (!os || !cC || As) return;
        let ss = !1;
        return bC(!0), FC([]), Qs.e.getPlayerProfile(Xs, {
          lowerCaseName: Xs.getPlayerName().toLowerCase()
        }).then((Cs => {
          ss || FC(Cs.socialLinks)
        })).catch((ss => {
          console.error("Failed to load social links", ss)
        })).finally((() => {
          ss || bC(!1)
        })), () => {
          ss = !0
        }
      }), [os, cC, As, Xs]), (0, Ds.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Es && (0, Ds.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: hs("settingsMenu:accountSettingsInGameWarning")
        }), (0, Ds.jsxs)("div", {
          ref: uC,
          className: Ps()("AccountSettingsLockable", {
            AccountSettingsLocked: Es
          }),
          "data-pad-ignore": Es || void 0,
          children: [(0, Ds.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, Ds.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [hs("homePage:discordNamePopupTitle"), (0, Ds.jsxs)(ys.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, is.k)({
                  name: Xs.getPlayerName()
                }),
                onClick: () => {
                  as.c.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, Ds.jsx)(Os.c, {
                  name: "arrow-up-right-from-square"
                }), " ", hs("profileCard:viewProfile")]
              })]
            }), (0, Ds.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, Ds.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [Ss.featureFlags.canChangeName && (0, Ds.jsx)(ls.c, {
                  className: "EnterName",
                  placeholderText: hs("homePage:enterName"),
                  maxLength: Ws.i,
                  defaultValue: us,
                  onValueChange: ss => {
                    iC(ss)
                  },
                  forcedText: MC || !Ss.featureFlags.canChangeName ? us : null,
                  blurOnEnter: !0,
                  domRef: SC
                }), (0, Ds.jsx)(ps.c, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    iC((0, Ws.g)())
                  },
                  children: (0, Ds.jsx)(Os.c, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !Ss.featureFlags.canChangeName && (0, Ds.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Ws.d)(us, !Ss.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, Ds.jsx)(ps.c, {
                className: "ChooseNameButton",
                disabled: MC || us === Xs.getPlayerName(),
                onClick: () => {
                  us.length < Ws.k ? Fs(hs("homePage:changeNameMinLengthError", {
                    length: Ws.k
                  })) : us.length > Ws.i ? Fs(hs("homePage:changeNameMaxLengthError", {
                    length: Ws.i
                  })) : (wC(!0), Fs(null), (0, Ls.i)(Xs, us).then((ss => {
                    wC(!1), "taken" === ss.outcome ? Fs(hs("homePage:nameTaken")) : "refused" === ss.outcome ? Fs(ss.message) : "failed" === ss.outcome && Fs(hs((0, Ls.e)(ss.failure)))
                  })))
                },
                children: hs("general:choose")
              })]
            }), vs && (0, Ds.jsx)("div", {
              className: "ChooseAccNameError",
              children: vs
            })]
          }), (0, Ds.jsx)(Gs.d, {
            label: (() => {
              if ((0, UC.m)(qs)) {
                const ss = (0, zs.q)(xs.code, "general:timeLeft"),
                  Cs = (0, Is.nb)(ss, Date.now(), qs + UC.i);
                return `${hs("settingsMenu:hideSocialLocation")} (${hs("general:timeLeft",{time:Cs})})`
              }
              return hs("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ss = !(0, UC.m)(qs);
              (0, WC.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ss ? "on" : "off"
              }), AC(!0), Qs.e.setHideSocialLocation(Xs, ss).then((() => {
                as.c.set({
                  hideSocialLocationFrom: ss ? Date.now() : null
                })
              })).finally((() => {
                AC(!1)
              }))
            },
            checked: (0, UC.m)(qs),
            disabled: XC
          }), cC && (0, Ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Ds.jsx)("div", {
              className: "AccountSettingsLabel",
              children: hs("settingsMenu:socialLinks")
            }), BC && (0, Ds.jsx)(Vs.b, {}), !BC && (0, Ds.jsx)(yC.e, {
              socialLinks: aC,
              editable: !0,
              userContext: Xs,
              onLinksUpdated: LC
            })]
          }), (0, Ds.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ds.jsx)("div", {
              className: "AccountSettingsLabel",
              children: hs(VC ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Ds.jsx)(Zs.e, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), Ss.featureFlags.useLogin && (null !== Xs.loggedInInfo || Xs.isLoggedIn()) && (0, Ds.jsxs)(Ds.Fragment, {
              children: [(0, Ds.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Ds.jsxs)(ps.H, {
                onClick: () => {
                  (0, Rs.c)(Xs.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: Xs.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, Ds.jsx)(Os.c, {
                  name: "right-from-bracket"
                }), hs("auth:signOut")]
              })]
            })]
          }), null !== HC && (0, Ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ds.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Ds.jsx)(ds.g, {
                tierId: HC.tier
              })
            }), (0, Ds.jsx)(KC, {
              showing: os
            })]
          }), !DC && fs && (0, Ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ds.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Ds.jsx)(ds.g, {
                tierId: CC.id
              })
            }), null !== qC && (0, Ds.jsx)(ms, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: qC
            }), (0, Ds.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, Ds.jsxs)(ps.h, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, RC.m)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Ds.jsx)(ds.k, {}), hs(null !== qC ? "store:upgradeToHyperRank" : oC.getKey)]
              }), null !== qC && (0, Ds.jsx)(zC, {
                className: "AccountSettingsSuperRankProlong"
              }), xC]
            }), (0, Ds.jsx)(QC.e, {
              ...Hs
            })]
          }), DC && (0, Ds.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ds.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, Ds.jsx)(ds.g, {
                tierId: CC.id
              }), TC && (0, Ds.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", TC, ")"]
              })]
            }), fC && (0, Ds.jsx)(KC, {
              showing: os
            }), fs && kC && (0, Ds.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Is._c)(Xs.superRankInfo) && (0, Ds.jsxs)(ps.h, {
                className: "AccountSettingsSuperRankProlong",
                loading: EC,
                onClick: () => {
                  OC(tC.id, "accountSettings")
                },
                children: [(0, Ds.jsx)(ds.k, {}), hs("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: tC.product.days,
                  price: tC.price
                })]
              }), xC]
            }), PC && (0, Ds.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: hs(PC)
            }), (0, Ds.jsx)(QC.e, {
              ...Hs
            })]
          }), (0, Ds.jsx)(ZC, {
            showing: os
          }), Ss.featureFlags.useSocialFeatures && (0, Ds.jsx)(Ot, {
            showing: os
          }), (0, Ds.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Ds.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Ds.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: hs(ht(GC, VC))
              }), (0, cs.isDiscordClient)() && (0, Ds.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: hs("auth:discordActivityKickWarning")
              }), (0, Ds.jsx)(Ct, {
                showing: os
              })]
            }), (0, Ds.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: hs(GC ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function ht(ss, Cs) {
      return ss ? Cs ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var pt = ts(36378),
      xt = ts(5070),
      Dt = ts(1746),
      qt = ts(2418),
      ft = ts(11095),
      Ht = ts(36387);

    function Tt() {
      const {
        t: ss
      } = (0, zs.F)();
      return (0, qt.g)("localPlayerAlive") ? (0, Ds.jsx)(ft.d, {
        icon: "camera-alt",
        title: ss("screenshotMode:title"),
        sub: ss("screenshotMode:entrySub"),
        onClick: Ht.f
      }) : null
    }
    var Mt = ts(36401);
    const wt = (0, ks.memo)((function(ss) {
        let {
          inGame: Cs
        } = ss;
        const {
          t: ts,
          selectedLanguage: ks
        } = (0, zs.F)(), {
          clientEscMenuOptions: os,
          showDebugOverlay: Es,
          isTouchScreen: Ps
        } = (0, as.j)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Os = (0, Xs.i)("hideCoordinates");
        let hs = "settingsMenu:showCoordinates",
          ps = "settingsMenu:showChunkCoordinates";

        function xs(ss) {
          const Cs = new Intl.DisplayNames([ss], {
            type: "language"
          }).of(ss);
          return Cs.charAt(0).toUpperCase() + Cs.slice(1)
        }
        return Os && (hs = "settingsMenu:showCoordinatesHidden", ps = "settingsMenu:showChunkCoordinatesHidden"), (0, Ds.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Cs && Ss.featureFlags.canUseInviteLinks && (0, Ds.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ds.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: ts("settingsMenu:inviteLink")
            }), (0, Ds.jsx)(pt.g, {})]
          }), (0, Ds.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ds.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: ts("settingsMenu:language")
            }), (0, Ds.jsx)(xt.b, {
              options: Object.entries(zs.j).map((ss => {
                let [Cs, ts] = ss;
                return {
                  label: (0, Ds.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Ds.jsx)("img", {
                      src: ts.flagImg,
                      alt: "flag"
                    }), (0, Ds.jsxs)("span", {
                      children: [xs(Cs), " ", (0, Ds.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Cs, ")"]
                      })]
                    })]
                  }),
                  value: Cs
                }
              })),
              value: ks.code,
              onChange: ss => {
                nC.g.get().setCurrentLanguage(ss.value)
              }
            })]
          }), Cs && Ps && (0, Mt.c)() && (0, Ds.jsx)(Tt, {}), !(0, Ss.isMobileApp)() && (0, Dt.i)() && Ss.featureFlags.useForceRotateForceFullscreenOverlay && (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:disableFullscreenMode"),
            checked: os.disableFullscreen,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                disableFullscreen: ss
              })
            }
          }), (0, Ds.jsx)(Gs.d, {
            label: ts(hs),
            checked: os.showCoordinates,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showCoordinates: ss
              })
            },
            disabled: Os
          }), (0, Ds.jsx)(Gs.d, {
            label: ts(ps),
            checked: os.showChunkCoordinates,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showChunkCoordinates: ss
              })
            },
            disabled: Os
          }), (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:showFps"),
            checked: os.showFPS,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showFPS: ss
              })
            }
          }), (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:disableBunnyHopping"),
            checked: os.disableBunnyHopping,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                disableBunnyHopping: ss
              })
            }
          }), (0, YC.s)() && (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:showChat"),
            checked: os.showChat,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showChat: ss
              })
            }
          }), (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:showDebugOverlay"),
            checked: Es,
            onClick: ss => {
              as.c.set({
                showDebugOverlay: ss
              })
            }
          }), Ss.featureFlags.useSocialFeatures && (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:showFriendOnlineToasts"),
            checked: os.showFriendOnlineToasts,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showFriendOnlineToasts: ss
              })
            }
          }), (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:showNewItemIndicator"),
            checked: os.showNewItemIndicator,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showNewItemIndicator: ss
              })
            }
          }), (0, Ds.jsx)(Gs.d, {
            label: ts("settingsMenu:showTeamSymbols"),
            checked: os.showTeamSymbols,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showTeamSymbols: ss
              })
            },
            circleInfoText: ts("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Xt = (0, ks.memo)((function() {
        const {
          t: ss
        } = (0, zs.F)(), {
          soundVolume: Cs,
          musicVolume: ts,
          clientEscMenuOptions: ks
        } = (0, as.j)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Ds.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Ds.jsx)(Gs.j, {
            name: ss("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ts,
            onChange: ss => {
              as.c.set({
                musicVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Ds.jsx)(Gs.j, {
            name: ss("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Cs,
            onChange: ss => {
              as.c.set({
                soundVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Ds.jsx)(Gs.d, {
            label: ss("settingsMenu:showSoundDirections"),
            checked: ks.showSoundDirections,
            onClick: ss => {
              as.c.setClientEscMenuOptions({
                showSoundDirections: ss
              })
            },
            circleInfoText: ss("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var At = ts(1145),
      St = ts(1762),
      ut = ts(3777),
      nt = ts(3760),
      vt = ts(2693);
    const lt = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Vt() {
      const {
        t: ss
      } = (0, zs.F)(), Cs = (0, vt.e)(), {
        mobilePushNotificationsCanAsk: ts
      } = (0, as.j)(["mobilePushNotificationsCanAsk"]), [os, Es] = (0, ks.useState)(null), [Ps, Os] = (0, ks.useState)(!1), [hs, xs] = (0, ks.useState)(null), [qs, fs] = (0, ks.useState)(!1), Hs = (0, ks.useCallback)((() => {
        (0, ut.b)().then((ss => {
          Cs.current && (Es(ss), Os(!1))
        })).catch((ss => {
          console.error("Failed to load push notification targets:", ss), Cs.current && Os(!0)
        }))
      }), [Cs]), Ts = (0, ks.useCallback)((() => {
        (0, nt.d)().then((ss => {
          Cs.current && xs((() => ss))
        }))
      }), [Cs]);
      (0, ks.useEffect)((() => {
        Hs()
      }), [Hs]), (0, ks.useEffect)((() => {
        Ts()
      }), [Ts, ts]), (0, St.e)(ut.i, Hs);
      const Ms = null === os ? [] : Object.keys(lt).filter((ss => os[ss] > 0));
      return (0, Ds.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Ds.jsx)("div", {
          className: "SliderText",
          children: ss("notificationSettings:pushNotifications")
        }), null === os && Ps && (0, Ds.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsLoadFailed")
        }), null !== os && 0 === Ms.length && (0, Ds.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsNone")
        }), Ms.length > 0 && (0, Ds.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Ms.map((Cs => {
            var ts;
            return (0, Ds.jsx)("li", {
              children: ss(lt[Cs], {
                count: null !== (ts = null === os || void 0 === os ? void 0 : os[Cs]) && void 0 !== ts ? ts : 0
              })
            }, Cs)
          }))
        }), null !== hs && (0, Ds.jsx)(ps.c, {
          className: "PushNotificationSettingsButton",
          loading: qs,
          onClick: () => {
            fs(!0), hs().catch((ss => {
              console.error("Failed to turn on push notifications:", ss)
            })).finally((() => {
              Cs.current && (fs(!1), Ts())
            }))
          },
          children: ss("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Gt = ts(4047),
      Ft = ts(3751),
      Bt = ts(2249),
      bt = ts(21);
    async function ct() {
      return "dailyDropReminderAsked_" + (await Ks.userContextManager.getCurrentUserContext()).whamm
    }

    function Kt(ss) {
      return async function(ss) {
        if (ss.remindersOn || (0, as.d)(as.c.get("gameState"))) return null;
        const Cs = await ct();
        if (null !== bt.i.getItem(Cs)) return null;
        const [ts, ks] = await Promise.all([(0, nt.d)().catch((ss => (console.error("Couldn't tell whether this device can take push notifications:", ss), null))), Rt()]);
        if (null === ts && !ks) return null;
        if (null !== ts && ((0, Ft.d)() || (0, nt.g)())) return null;
        return {
          askedKey: Cs,
          requester: ts
        }
      }(ss).catch((ss => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ss), null)))
    }

    function Rt() {
      return (0, ut.b)().then((ss => ss.app + ss.browser + ss.msnPlay > 0), (ss => (console.error("Couldn't tell where push notifications reach this account:", ss), !0)))
    }
    async function Lt(ss) {
      const Cs = (0, Gt.w)({
          remindersOn: !0
        }),
        ts = null === ss ? Promise.resolve() : ss(),
        [ks, os] = await Promise.allSettled([Cs, ts]);
      "rejected" === ks.status && console.error("Failed to turn on Lucky Skin Block reminders:", ks.reason), "rejected" === os.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", os.reason), "rejected" !== ks.status && "rejected" !== os.status || Bt.j.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const gt = {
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
      Ut = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function yt(ss) {
      let {
        setting: Cs,
        value: ts
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), Es = (0, vt.e)(), [Os, hs] = (0, ks.useState)(null), [ps, xs] = (0, ks.useState)(!1), [qs, fs] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        "remindersOn" === Cs && (0, nt.d)().then((ss => {
          Es.current && fs((() => ss))
        }), (ss => {
          console.error("Couldn't tell whether this device can take push notifications:", ss)
        }))
      }), [Cs, Es]), (0, Ds.jsx)(Gs.d, {
        className: Ps()({
          DailyDropSettingFailed: ps
        }),
        label: os(Ut[Cs].label),
        checked: null !== Os && void 0 !== Os ? Os : ts,
        note: ps ? os("dailyDrop:settingFailed") : void 0,
        onClick: ss => {
          null === Os && (hs(ss), xs(!1), ss && null !== qs && qs().catch((ss => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ss)
          })), (0, Gt.u)("daily_drop.setting", `${Ut[Cs].reportAs}_${ss?"on":"off"}`), "remindersOn" === Cs && ct().then((ss => {
            bt.i.setItem(ss, !0)
          }), (ss => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ss)
          })), (0, Gt.w)("hidden" === Cs ? {
            hidden: ss
          } : {
            remindersOn: ss
          }).catch((ss => {
            console.error(`Failed to save the Lucky Skin Block's ${Cs} setting:`, ss), Es.current && xs(!0)
          })).finally((() => {
            Es.current && hs(null)
          })))
        }
      })
    }
    const Wt = (0, ks.memo)((function() {
      const {
        t: ss
      } = (0, zs.F)(), {
        clientEscMenuOptions: Cs
      } = (0, as.j)(["clientEscMenuOptions"]), {
        userContext: ts
      } = (0, ws.b)(), ks = ts.dailyDrop;
      return (0, Ds.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Ss.featureFlags.useSocialFeatures && (0, Ds.jsx)(Gs.f, {
          label: ss("notificationSettings:friendRequests"),
          options: At.e.map((Cs => ({
            value: Cs,
            label: ss(gt[Cs].label)
          }))),
          value: Cs.friendRequestNotifications,
          onChange: ss => {
            as.c.setClientEscMenuOptions({
              friendRequestNotifications: ss
            })
          },
          circleInfoText: (0, Ds.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: At.e.map((Cs => (0, Ds.jsxs)("div", {
              children: [(0, Ds.jsx)("b", {
                children: ss(gt[Cs].label)
              }), ": ", ss(gt[Cs].info)]
            }, Cs)))
          })
        }), null !== ks && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(yt, {
            setting: "remindersOn",
            value: ks.remindersOn
          }), (0, Ds.jsx)(yt, {
            setting: "hidden",
            value: ks.hidden
          })]
        }), (0, Ds.jsx)(Vt, {})]
      })
    }));
    var it = ts(5943),
      rt = ts(831),
      Zt = ts(955),
      Qt = ts(1101),
      Jt = ts(4570),
      It = ts(4562),
      Yt = ts(36406),
      dt = ts(707),
      et = ts(14),
      Nt = ts(1176),
      mt = ts(1193),
      jt = ts(1182);

    function sk() {
      const {
        t: ss
      } = (0, zs.F)(), {
        clientEscMenuOptions: Cs
      } = (0, as.j)(["clientEscMenuOptions"]), ts = (0, jt.r)(Nt.w), os = (0, ks.useRef)({
        landscape: !1,
        portrait: !1
      });
      os.current.landscape ||= (0, mt.c)(), os.current.portrait ||= (0, mt.g)();
      const Es = function(ss, Cs, ts) {
        return ss ? Cs ? ["portrait", "landscape"] : ["portrait"] : ts ? ["landscape", "portrait"] : ["landscape"]
      }(ts, os.current.landscape, os.current.portrait);
      return (0, Ds.jsx)(Ds.Fragment, {
        children: Es.map((ts => {
          const ks = function(ss) {
              return "portrait" === ss ? "cameraFOVPortrait" : "cameraFOV"
            }(ts),
            os = "portrait" === ts || Es.length > 1,
            Ps = ss("portrait" === ts ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Ds.jsx)(Gs.j, {
            name: os ? `${ss("settingsMenu:fieldOfView")} (${Ps})` : ss("settingsMenu:fieldOfView"),
            min: Nt.h,
            max: Nt.f,
            step: 1,
            initValue: Cs[ks],
            onChange: ss => {
              as.c.setClientEscMenuOptions("cameraFOVPortrait" === ks ? {
                cameraFOVPortrait: ss
              } : {
                cameraFOV: ss
              })
            }
          }, ts)
        }))
      })
    }
    var Ck = ts(994),
      tk = ts(2291),
      kk = ts(5857),
      Ek = ts(5749);
    const Pk = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Ok(ss) {
      return Pk.has(ss) ? us.gameBridge.lookup("YV", null) : null
    }

    function zk(ss) {
      if (!(0, dt.N)(as.c.get("clientEscMenuOptions")[ss])) return as.c.get("clientEscMenuOptions")[ss];
      const Cs = Ok(ss);
      return null !== Cs ? Cs[Pk.get(ss)] : bt.i.getItem(ss)
    }

    function hk(ss) {
      let Cs, ts = null;
      const ks = {
        own(ks) {
          const os = function(ss, Cs) {
            if ((0, dt.N)(bt.i.getItem(ss))) return null;
            const ts = "vertical" === Pk.get(ss) ? 1 : 0;
            return (0, tk.d)((0, kk.h)()[ts], Cs[ts], (0, it.c)(Cs)[ts])
          }(ss, ks);
          return void 0 !== Cs && os === Cs || (ts = os), ts
        },
        toSave(ss, ts, os) {
          const Es = ks.own(os);
          return Cs = function(ss, Cs, ts) {
            return null !== ts && ss >= Cs && ts > ss
          }(ss, ts, Es) ? Es : ss, Cs
        }
      };
      return ks
    }

    function pk(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs;
      if ("useTouchControls" === ss) return void(0, Ek.c)(Cs);
      ss in as.c.get("clientEscMenuOptions") && as.c.setClientEscMenuOptions({
        [ss]: Cs
      });
      const ks = Ok(ss);
      null !== ks && us.gameBridge.send("setChunkAddDistance", {
        ...ks,
        [Pk.get(ss)]: Cs
      }), bt.i.setItem(ss, ts)
    }
    var xk = ts(5863),
      Dk = ts(36414);

    function qk() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), {
        clientEscMenuOptions: ts
      } = (0, as.j)(["clientEscMenuOptions"]), [os, Es] = (0, ks.useState)(!1), [Ps, Os] = (0, ks.useState)(!1), hs = () => {
        Es((0, Dk.r)()), Os((0, xk.d)("pixelScale"))
      };
      let ps;
      if ((0, ks.useEffect)((() => (hs(), (0, Dk.y)(hs))), []), (0, St.e)("appManagerUpdated|clientEscMenuOptions", hs), Ck.G) {
        ps = ts.pixelSmoothing && (Ps || os) ? (0, Ds.jsx)(fk, {
          on: !Ps
        }) : null
      }
      return (0, Ds.jsx)(Gs.j, {
        name: Cs("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ss = ts.pixelScale) && void 0 !== ss ? ss : 1,
        onChange: ss => {
          const Cs = ss !== as.c.get("clientEscMenuOptions").pixelScale || (0, Dk.p)();
          Cs && (0, xk.f)("pixelScale"), as.c.setClientEscMenuOptions({
            pixelScale: ss
          }), Cs && (0, Dk.e)()
        },
        circleInfoText: Cs("settingsMenu:pixelScaleInfo"),
        note: os ? Cs("settingsMenu:pixelScaleLowered") : void 0,
        format: ss => `${ss}x`,
        labelAction: ps
      })
    }

    function fk(ss) {
      let {
        on: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)();
      return (0, Ds.jsx)(ps.P, {
        ariaLabel: ts("settingsMenu:pixelScaleAutoLabel"),
        active: Cs,
        pressed: Cs,
        onClick: () => {
          Cs ? (0, xk.f)("pixelScale") : ((0, xk.c)("pixelScale"), as.c.setClientEscMenuOptions({
            pixelScale: (0, Ss.getDeviceDefaultPixelScale)()
          })), (0, Dk.e)()
        },
        children: ts("settingsMenu:pixelScaleAuto")
      })
    }
    var Hk = ts(36436),
      Tk = ts(5937),
      Mk = ts(36444);

    function wk(ss) {
      let {
        hitFreeze: Cs,
        hitFreezeFull: ts
      } = ss;
      return Cs ? ts ? "full" : "light" : "off"
    }

    function Xk(ss) {
      var Cs, os, Es;
      let {
        minChunkAddDist: Os,
        getValue: hs,
        onChange: ps,
        setApplySettingsCallback: xs
      } = ss;
      const {
        t: qs
      } = (0, zs.F)(), {
        clientEscMenuOptions: fs
      } = (0, as.j)(["clientEscMenuOptions", "showDistantNametags"]), Hs = (0, ks.useRef)(hs("showFog")), Ts = (0, ks.useRef)(fs.antiAliasing), Ms = (0, ks.useRef)(fs.useWebGpu), [ws, As] = (0, ks.useState)(null), [us, ns] = (0, ks.useState)(!1), [vs, ls] = (0, ks.useState)((() => (0, It.f)(Ss.featureFlags.settings.canUseShaderPacks))), [Vs] = (0, ks.useState)((() => as.c.isWebGpuDefaultOff())), [Bs] = (0, ks.useState)(Zt.n), [bs] = (0, ks.useState)(Qt.f), [cs] = (0, ks.useState)((() => !0 === bt.i.getItem(dC.xc))), [Ks] = (0, ks.useState)((() => as.c.isWebGpuOnStored()));
      (0, ks.useEffect)((() => {
        let ss = !1;
        return (0, Ss.hasUsableWebGpuAdapter)().then((async Cs => {
          const ts = cs || Ks,
            ks = !Cs && Ck.G && await (0, Mk.d)(ts);
          ss || (As(Cs || ks), ns(ks))
        })), (0, It.i)(Ss.featureFlags.settings.canUseShaderPacks) && (0, Jt.g)().then((async Cs => {
          const ks = null !== Cs && await async function(ss) {
            const [{
              isShaderPackActive: Cs
            }, {
              loadPageShaderPackCompiler: ks
            }] = await Promise.all([ts.e(162).then((() => ts(8592))), Promise.all([ts.e(99), ts.e(158)]).then((() => ts(8550)))]);
            return Cs(ss, await ks())
          }(Cs);
          ss || ls(ks)
        })), () => {
          ss = !0
        }
      }), [cs, Ks]);
      const Rs = (!(vs && !cs) || !us) && ws,
        Ls = function(ss, Cs, ts, ks, os, Es) {
          return Es ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, Yt.b)(ts, ks) && !0 === Cs ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Cs ? "settingsMenu:newWebGpu" : os ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ss && !1 !== Cs,
            disabled: !0 !== Cs
          }
        }(fs.useWebGpu, Rs, vs, Vs, Bs, bs),
        gs = (fs.useWebGpu || (0, Yt.b)(vs, Vs)) && vs && !0 === Rs,
        Us = (0, Xs.i)("lightingOverride"),
        ys = !(0, dt.N)(Us);
      let Ws = "settingsMenu:enableLighting";
      ys && (Ws = Us ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const is = ss => {
          var Cs, ts, ks;
          const os = null !== (Cs = ss.showFog) && void 0 !== Cs ? Cs : hs("showFog"),
            Es = null !== (ts = ss.antiAliasing) && void 0 !== ts ? ts : fs.antiAliasing,
            Ps = null !== (ks = ss.useWebGpu) && void 0 !== ks ? ks : fs.useWebGpu,
            Os = !Ck.G && os !== Hs.current || Es !== Ts.current || Ps !== Ms.current;
          xs(Os ? () => Gs.k : null)
        },
        rs = (0, Xs.i)("fogChunkDistanceOverride"),
        Zs = (0, Xs.i)("fogBlockDistanceOverride"),
        Qs = !(0, dt.N)(rs) || !(0, dt.N)(Zs),
        Is = Qs ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Ys, ds] = (0, it.c)(Os),
        [es, Ns] = (0, Tk.g)(Os),
        ms = qs("settingsMenu:chunkLoadDistanceDeviceLimit"),
        sC = es < Ys,
        CC = Math.min(null !== (Cs = hs("chunkHorizAddDist")) && void 0 !== Cs ? Cs : Os[0], es),
        [tC] = (0, ks.useState)((() => hk("chunkHorizAddDist"))),
        [kC] = (0, ks.useState)((() => hk("chunkVertAddDist"))),
        oC = !Qs && function(ss, Cs) {
          return !0 === ss.showFog && ss.fogChunkDistance > Cs
        }(fs, CC);
      return (0, Ds.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Ds.jsx)(Gs.j, {
          name: qs("settingsMenu:horizontalChunkLoadDistance"),
          min: Os[0],
          max: Ys,
          selectableMax: es,
          cappedNote: ms,
          step: 1,
          initValue: CC,
          onChange: ss => {
            !0 === hs("showFog") && ss < hs("fogChunkDistance") && ps("fogChunkDistance", ss), ps("chunkHorizAddDist", ss, tC.toSave(ss, es, Os)), et.j.vx("updatedChunkLoadDist")
          },
          circleInfoText: qs("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Ds.jsx)(Gs.j, {
          name: qs("settingsMenu:verticalChunkLoadDistance"),
          min: Os[1],
          max: ds,
          selectableMax: Ns,
          cappedNote: sC ? void 0 : ms,
          step: 1,
          initValue: Math.min(null !== (os = hs("chunkVertAddDist")) && void 0 !== os ? os : Os[1], Ns),
          onChange: ss => {
            ps("chunkVertAddDist", ss, kC.toSave(ss, Ns, Os)), et.j.vx("updatedChunkLoadDist")
          },
          circleInfoText: qs("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Ds.jsx)(Gs.d, {
          label: qs("settingsMenu:chunkFadeIn"),
          checked: fs.chunkFadeIn,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              chunkFadeIn: ss
            })
          },
          circleInfoText: qs("settingsMenu:chunkFadeInInfo")
        }), Fs.devTools.supports("chunkBorders") && (0, Ds.jsx)(Gs.d, {
          label: qs("settingsMenu:showChunkBorders"),
          checked: fs.showChunkBorders,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              showChunkBorders: ss
            })
          },
          circleInfoText: qs("settingsMenu:showChunkBordersInfo")
        }), (0, Ds.jsx)(Gs.d, {
          label: qs(Ws),
          checked: fs.enableLighting,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              enableLighting: ss
            })
          },
          disabled: ys
        }), (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ds.jsx)(Gs.d, {
            label: qs(Is),
            checked: fs.showFog,
            onClick: ss => {
              is({
                showFog: ss
              }), as.c.setClientEscMenuOptions({
                showFog: ss
              })
            },
            disabled: Qs,
            className: Ps()({
              SettingBoxWarning: oC
            })
          }), (0, Ds.jsx)(Gs.j, {
            name: qs("settingsMenu:fogChunkDistance"),
            min: Os[0],
            max: rt.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Es = fs.fogChunkDistance) && void 0 !== Es ? Es : Os[0],
            onChange: ss => {
              as.c.setClientEscMenuOptions({
                fogChunkDistance: ss
              }), et.j.vx("fogChunkDistanceChanged", ss)
            },
            circleInfoText: qs("settingsMenu:fogChunkDistanceInfo"),
            disabled: Qs || !1 === hs("showFog"),
            className: Ps()({
              SettingBoxWarning: oC
            })
          }), oC && (0, Ds.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: qs("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !Ck.G && (0, Ds.jsx)(Gs.d, {
          label: qs(gs ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !gs && fs.disableTexAtlas,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              disableTexAtlas: ss
            })
          },
          circleInfoText: qs("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: gs
        }), (0, Ds.jsx)(sk, {}), (0, Ds.jsx)(Gs.d, {
          label: qs("settingsMenu:disableViewBobbing"),
          checked: fs.disableBobbing,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              disableBobbing: ss
            })
          },
          circleInfoText: qs("settingsMenu:disableViewBobbingInfo")
        }), Ck.G && (0, Ds.jsx)(Gs.f, {
          label: qs("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: qs("general:off")
          }, {
            value: "light",
            label: qs("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: qs("settingsMenu:hitFreezeFull")
          }],
          value: wk(fs),
          onChange: ss => {
            as.c.setClientEscMenuOptions({
              hitFreeze: "off" !== ss,
              hitFreezeFull: "full" === ss
            })
          },
          circleInfoText: qs("settingsMenu:hitFreezeInfo")
        }), (0, Ds.jsx)(Gs.d, {
          label: qs("settingsMenu:antiAliasing"),
          checked: fs.antiAliasing,
          onClick: ss => {
            is({
              antiAliasing: ss
            }), (0, xk.f)("antiAliasing"), as.c.setClientEscMenuOptions({
              antiAliasing: ss
            })
          },
          circleInfoText: qs("settingsMenu:antiAliasingInfo")
        }), (0, Ds.jsx)(qk, {}), (0, Ds.jsx)(Gs.d, {
          label: qs("settingsMenu:pixelSmoothing"),
          checked: fs.pixelSmoothing,
          onClick: ss => {
            as.c.setClientEscMenuOptions({
              pixelSmoothing: ss
            })
          },
          circleInfoText: qs("settingsMenu:pixelSmoothingInfo")
        }), Ck.G && (0, Ds.jsx)(Gs.d, {
          label: qs("settingsMenu:distantNametags"),
          checked: (0, Hk.b)(),
          onClick: ss => {
            as.c.set({
              showDistantNametags: ss
            })
          },
          circleInfoText: qs("settingsMenu:distantNametagsInfo")
        }), (0, Ds.jsx)(Gs.d, {
          label: qs(Ls.translationKey),
          checked: Ls.checked,
          onClick: ss => {
            is({
              useWebGpu: ss
            }), as.c.setClientEscMenuOptions({
              useWebGpu: ss
            })
          },
          circleInfoText: qs("settingsMenu:newWebGpuInfo"),
          disabled: Ls.disabled
        })]
      })
    }
    var Ak = ts(11063),
      Sk = ts(36448),
      uk = ts(11076),
      nk = ts(11143),
      vk = ts(36453);
    const lk = {
        color: 16777215,
        name: "white"
      },
      Vk = {
        color: 0,
        name: "black"
      },
      Gk = [lk, {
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
      }, Vk],
      ak = [Vk, lk];

    function Fk(ss) {
      return `${ss} px`
    }

    function Bk(ss) {
      return `${ss}%`
    }

    function bk(ss) {
      let {
        settings: Cs,
        onChange: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)(), os = (ss, ks) => {
        ts((0, vk.w)(Cs, ss, ks))
      }, Es = function(ss, ts) {
        let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fk;
        const {
          min: Es,
          max: Ps,
          step: Os
        } = vk.d[ss];
        return (0, Ds.jsx)(Gs.j, {
          name: ts,
          min: Es,
          max: Ps,
          step: Os,
          initValue: Cs[ss],
          format: ks,
          onChange: Cs => {
            os(ss, Cs)
          }
        }, ss)
      }, Ps = (ss, ts, Es) => (0, Ds.jsx)(nk.e, {
        label: ss,
        value: (0, vk.l)(Cs[ts]),
        swatches: Es.map((ss => {
          let {
            color: Cs,
            name: ts
          } = ss;
          return {
            colour: (0, vk.l)(Cs),
            label: ks(`crosshairSettings:color_${ts}`)
          }
        })),
        customLabel: ks("crosshairSettings:customColor"),
        onChange: ss => {
          const Cs = (0, vk.p)(ss);
          null !== Cs && os(ts, Cs)
        }
      }), Os = ["lines", "dot", "circle"].filter((ss => Cs[ss])), hs = (ss, ts, ks) => (0, Ds.jsx)(Gs.d, {
        label: ts,
        checked: Cs[ss],
        disabled: 1 === Os.length && Os[0] === ss,
        circleInfoText: ks,
        onClick: Cs => {
          os(ss, Cs)
        }
      }, ss), ps = "shapes" === Cs.style;
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)(Gs.f, {
          label: ks("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: ks("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: ks("crosshairSettings:styleShapes")
          }],
          value: Cs.style,
          onChange: ss => {
            os("style", ss)
          }
        }), Ps(ks("crosshairSettings:color"), "color", Gk), Es("opacity", ks("crosshairSettings:opacity"), Bk), !ps && Es("size", ks("crosshairSettings:size"), Bk), ps && (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [hs("lines", ks("crosshairSettings:lines")), Cs.lines && Es("lineLength", ks("crosshairSettings:lineLength")), Cs.lines && Es("lineThickness", ks("crosshairSettings:lineThickness")), Cs.lines && Es("gap", ks("crosshairSettings:gap")), Cs.lines && hs("tStyle", ks("crosshairSettings:tStyle"))]
        }), ps && (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [hs("dot", ks("crosshairSettings:dot")), Cs.dot && Es("dotSize", ks("crosshairSettings:dotSize"))]
        }), ps && (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [hs("circle", ks("crosshairSettings:circle")), Cs.circle && Es("circleRadius", ks("crosshairSettings:circleRadius")), Cs.circle && Es("circleThickness", ks("crosshairSettings:circleThickness"))]
        }), (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Es("outline", ks("crosshairSettings:outline"), (ss => ss > 0 ? Fk(ss) : ks("crosshairSettings:off"))), Cs.outline > 0 && Ps(ks("crosshairSettings:outlineColor"), "outlineColor", ak)]
        }), hs("growOnClick", ks("crosshairSettings:growOnClick")), ps && hs("forGuns", ks("crosshairSettings:forGuns"), ks("crosshairSettings:forGunsInfo"))]
      })
    }
    var ck = ts(1489),
      Kk = ts(6279),
      Rk = ts(6392),
      Lk = ts(6432),
      gk = ts(6443);
    const Uk = ["sky", "grass", "stone", "sand", "snow", "night"],
      yk = "4rem";

    function Wk(ss) {
      return {
        backgroundImage: `url(${ss})`,
        backgroundSize: `${yk} ${yk}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function ik(ss) {
      return {
        ...(() => {
          switch (ss) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Wk(Kk);
            case "stone":
              return Wk(Rk);
            case "sand":
              return Wk(Lk);
            case "snow":
              return Wk(gk);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function rk(ss) {
      return Object.freeze({
        ...vk.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ss
      })
    }
    const Zk = [{
        id: "default",
        settings: vk.f
      }, {
        id: "cross",
        settings: rk({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: rk({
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
        settings: rk({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: rk({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: rk({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: rk({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: rk({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Qk = ["growOnClick", "forGuns"];
    var Jk = ts(36459);

    function Ik(ss) {
      let {
        label: Cs,
        selected: ts,
        onClick: ks,
        className: os,
        style: Es,
        children: Os
      } = ss;
      return (0, Ds.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": ts,
        title: Cs,
        "aria-label": Cs,
        "data-pad-focusable": !0,
        className: Ps()("CrosshairBackdropSwatch", os, {
          Selected: ts
        }),
        style: Es,
        onClick: ks,
        children: Os
      })
    }

    function Yk(ss) {
      let {
        backdrop: Cs,
        onChange: ts,
        game: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)();
      return (0, Ds.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": os("crosshairSettings:background"),
        children: [ks && (0, Ds.jsx)(Ik, {
          label: os("crosshairSettings:bg_game"),
          selected: ks.selected,
          onClick: ks.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Ds.jsx)(Os.c, {
            name: "cube"
          })
        }), Uk.map((ss => (0, Ds.jsx)(Ik, {
          label: os(`crosshairSettings:bg_${ss}`),
          selected: !(null !== ks && void 0 !== ks && ks.selected) && ss === Cs,
          style: ik(ss),
          onClick: () => {
            ts(ss)
          }
        }, ss)))]
      })
    }

    function dk(ss) {
      let {
        settings: Cs,
        touch: ts,
        backdrop: ks,
        onChange: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), Os = function(ss) {
        var Cs;
        return null !== (Cs = Zk.find((Cs => (0, vk.t)(Cs.settings, ss, Qk)))) && void 0 !== Cs ? Cs : null
      }(Cs);
      return (0, Ds.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Es("crosshairSettings:presets"),
        children: Zk.map((ss => {
          const zs = (null === Os || void 0 === Os ? void 0 : Os.id) === ss.id;
          return (0, Ds.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": zs,
            "data-pad-focusable": !0,
            className: Ps()("CrosshairPreset", {
              Selected: zs
            }),
            onClick: () => {
              os(function(ss, Cs) {
                return {
                  ...Cs.settings,
                  growOnClick: ss.growOnClick,
                  forGuns: ss.forGuns
                }
              }(Cs, ss))
            },
            children: [(0, Ds.jsx)("div", {
              className: "CrosshairPresetStage",
              style: ik(ks),
              children: (0, Ds.jsx)(Jk.d, {
                settings: ss.settings,
                touch: ts,
                inPreview: !0
              })
            }), (0, Ds.jsx)("div", {
              className: "CrosshairPresetName",
              children: Es(`crosshairSettings:preset_${ss.id}`)
            })]
          }, ss.id)
        }))
      })
    }
    var ek = ts(2021);

    function Nk(ss, Cs) {
      const [ts, os] = (0, ks.useState)(!1), Es = () => {
        os(!1)
      }, [Ps, Os] = (0, ks.useState)(!1), zs = (0, ks.useRef)({
        growOnClick: ss.growOnClick,
        forGuns: ss.forGuns
      });
      (0, ks.useEffect)((() => {
        const Cs = zs.current;
        zs.current = {
          growOnClick: ss.growOnClick,
          forGuns: ss.forGuns
        }, (ss.growOnClick && !Cs.growOnClick || ss.forGuns && !Cs.forGuns) && Os(!0)
      }), [ss.growOnClick, ss.forGuns]), (0, ks.useEffect)((() => {
        if (!Ps) return;
        const ss = setTimeout((() => {
          Os(!1)
        }), 600);
        return () => {
          clearTimeout(ss)
        }
      }), [Ps]);
      const hs = ts || Ps;
      return {
        view: {
          pressed: hs,
          spread: hs && ss.forGuns && !ss.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ss => {
            !ss.target.closest(Cs) && (0, ek.b)(ss.currentTarget, ss.pointerId) && os(!0)
          },
          onPointerUp: Es,
          onPointerCancel: Es,
          onLostPointerCapture: Es
        }
      }
    }

    function mk(ss) {
      let {
        settings: Cs,
        touch: ts,
        backdrop: ks,
        className: os,
        children: Es,
        label: Os
      } = ss;
      const zs = Nk(Cs, ".CrosshairStageControls");
      return (0, Ds.jsxs)("div", {
        className: Ps()("CrosshairStage", os),
        style: ik(ks),
        ...zs.handlers,
        children: [(0, Ds.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Os,
          children: (0, Ds.jsx)(Jk.d, {
            settings: Cs,
            touch: ts,
            inPreview: !0,
            ...zs.view
          })
        }), Es]
      })
    }
    const jk = "crosshairFullScreen";

    function so(ss) {
      let {
        settings: Cs,
        touch: ts,
        backdrop: Es,
        onBackdrop: hs,
        inGame: xs,
        onChange: qs,
        onClose: fs
      } = ss;
      const {
        t: Hs
      } = (0, zs.F)(), Ts = (0, ks.useRef)(null);
      (0, ck.n)("popup", Ts, fs),
      function(ss) {
        const Cs = (0, ks.useRef)(ss);
        Cs.current = ss, (0, ks.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [jk]: !0
          }, "");
          let ss = !1;
          const ts = () => {
            ss = !0, Cs.current()
          };
          return window.addEventListener("popstate", ts), () => {
            var Cs;
            window.removeEventListener("popstate", ts), !ss && null !== (Cs = window.history.state) && void 0 !== Cs && Cs[jk] && window.history.back()
          }
        }), [])
      }(fs);
      const Ms = (0, ks.useRef)(fs);
      Ms.current = fs, (0, ks.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Ms.current())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), []);
      const ws = Nk(Cs, ".CrosshairFullScreenPanel"),
        [Xs, As] = (0, ks.useState)(!0),
        Ss = Xs && xs;
      (0, ks.useEffect)((() => {
        if (Ss) return as.c.set({
          crosshairGameView: !0
        }), () => {
          as.c.set({
            crosshairGameView: !1
          })
        }
      }), [Ss]);
      const [us, ns] = (0, ks.useState)(!0);
      return (0, os.createPortal)((0, Ds.jsxs)("div", {
        ref: Ts,
        className: "CrosshairFullScreen",
        style: Ss ? void 0 : ik(Es),
        ...ws.handlers,
        children: [(0, Ds.jsx)(Jk.d, {
          settings: Cs,
          touch: ts,
          inEditor: !0,
          ...ws.view
        }), (0, Ds.jsxs)("div", {
          className: Ps()("CrosshairFullScreenPanel", {
            Collapsed: !us
          }),
          children: [(0, Ds.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Ds.jsx)(Yk, {
              backdrop: Es,
              onChange: ss => {
                As(!1), hs(ss)
              },
              game: xs ? {
                selected: Ss,
                onSelect: () => {
                  As(!0)
                }
              } : void 0
            }), (0, Ds.jsx)(ps.P, {
              className: "CrosshairPanelToggle",
              ariaLabel: Hs(us ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                ns(!us)
              },
              children: (0, Ds.jsx)(Os.c, {
                name: us ? "caret-up" : "pen"
              })
            }), (0, Ds.jsx)(ps.c, {
              className: "CrosshairFullScreenDone",
              onClick: fs,
              padDefaultFocus: !0,
              children: Hs("crosshairSettings:done")
            })]
          }), us && (0, Ds.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Ds.jsx)(dk, {
              settings: Cs,
              touch: ts,
              backdrop: Es,
              onChange: qs
            }), (0, Ds.jsx)(bk, {
              settings: Cs,
              onChange: qs
            })]
          })]
        })]
      }), document.body)
    }
    var Co = ts(4248),
      to = ts(36470);

    function ko(ss) {
      let {
        settings: Cs,
        onChange: ts
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), Es = (0, to.j)(Cs), [hs, xs] = (0, Co.g)(), [qs, fs] = (0, ks.useState)(!1), Hs = (0, ks.useRef)(null), [Ts, Ms] = (0, Co.g)(), [ws, Xs] = (0, ks.useState)(!1);
      return (0, Ds.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Ds.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Ds.jsxs)(ps.P, {
            className: Ps()("CrosshairCopy", {
              ActiveSecondaryButton: hs
            }),
            onClick: () => {
              (0, Co.f)(Es, {
                useShareSheet: !1,
                onOutcome: ss => {
                  fs("failed" === ss), "copied" === ss && xs()
                }
              })
            },
            children: [(0, Ds.jsx)(Os.c, {
              name: hs ? "check" : "copy"
            }), " ", os(hs ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Ds.jsx)(ls.c, {
            className: "CrosshairPaste",
            domRef: Hs,
            ariaLabel: os("crosshairSettings:paste"),
            placeholderText: os("crosshairSettings:paste"),
            onValueChange: ss => {
              const Cs = (0, to.g)(ss);
              Xs(!Cs && ss.trim().length >= to.d), Cs && (ts(Cs), Hs.current.value = "", Ms())
            }
          })]
        }), qs && (0, Ds.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Es,
          "aria-label": os("crosshairSettings:copy"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Ds.jsxs)("div", {
          "aria-live": "polite",
          children: [ws && (0, Ds.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: os("crosshairSettings:pasteInvalid")
          }), Ts && !ws && (0, Ds.jsx)("div", {
            className: "CrosshairShareNote",
            children: os("crosshairSettings:applied")
          })]
        })]
      })
    }
    var oo = ts(36474);
    let Eo = "sky";

    function Po(ss) {
      let {
        showing: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        isTouchScreen: os,
        gameState: Es,
        clientEscMenuOptions: Ps
      } = (0, as.j)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), hs = (0, oo.d)(), [xs, qs] = (0, ks.useState)(Eo), fs = ss => {
        Eo = ss, qs(ss)
      }, [Hs, Ts] = (0, ks.useState)(!1);
      return (0, ks.useEffect)((() => {
        Cs || Ts(!1)
      }), [Cs]), (0, Ds.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Ds.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Ds.jsx)(mk, {
            className: "CrosshairPreviewStage",
            settings: hs,
            touch: os,
            backdrop: xs,
            label: ts("crosshairSettings:preview"),
            children: (0, Ds.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Ds.jsx)(Yk, {
                backdrop: xs,
                onChange: fs
              }), (0, Ds.jsxs)(ps.P, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ts(!0)
                },
                children: [(0, Ds.jsx)(Os.c, {
                  name: "expand"
                }), " ", ts("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Ds.jsx)("div", {
          className: "SettingBox",
          children: (0, Ds.jsx)(dk, {
            settings: hs,
            touch: os,
            backdrop: xs,
            onChange: oo.c
          })
        }), (0, Ds.jsx)(ko, {
          settings: hs,
          onChange: oo.c
        }), os && (0, Ds.jsx)(uk.e, {
          note: (0, Sk.d)(os, Ps.touchActionButtons) ? ts("crosshairSettings:touchNote") : void 0
        }), (0, Ds.jsx)(bk, {
          settings: hs,
          onChange: oo.c
        }), Hs && (0, Ds.jsx)(so, {
          settings: hs,
          touch: os,
          backdrop: xs,
          onBackdrop: fs,
          inGame: "inGame" === Es,
          onChange: oo.c,
          onClose: () => {
            Ts(!1)
          }
        })]
      })
    }
    var Oo = ts(11072),
      zo = ts(1714),
      ho = ts(6867),
      po = ts(36482),
      xo = ts(5568),
      Do = ts(2301),
      qo = ts(36484),
      fo = ts(11169),
      Ho = ts(1150);
    const To = (0, ks.memo)((function() {
      const {
        clientEscMenuOptions: ss
      } = (0, as.j)(["clientEscMenuOptions"]), {
        recording: Cs,
        clipping: ts,
        hasClipBuffer: os
      } = (0, qt.g)("replayRecorder"), Es = (0, qt.d)("connectedGame", (ss => ss.replay)), Os = (0, xo.m)(), zs = !1 === (0, Xs.i)("canRecordReplays"), hs = !(0, qo.g)();
      (0, ks.useEffect)((() => {
        us.gameBridge.send("setRecorderPrefs", {
          clipping: ss.enableClipping,
          clipSeconds: ss.clipDurationSeconds
        })
      }), [ss.enableClipping, ss.clipDurationSeconds]);
      const xs = Os || Es,
        qs = !xs && !zs && !hs,
        fs = Cs || qs,
        Hs = qs,
        Ts = Hs && ts && !Cs;

      function Ms() {
        fs && us.gameBridge.send("toggleRecording", null)
      }
      return (0, Ds.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Cs ? (0, Ds.jsxs)(Ds.Fragment, {
              children: [(0, Ds.jsxs)(ps.H, {
                className: "ReplayViewerCategoryButton",
                onClick: Ms,
                disabled: !fs,
                children: [(0, Ds.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Ds.jsx)(Do.e, {
                  noaAction: "recordGame"
                })]
              }), (0, Ds.jsx)(po.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Ds.jsxs)(ps.c, {
              className: "ReplayViewerCategoryButton",
              onClick: Ms,
              disabled: !fs,
              children: [(0, Ds.jsx)("span", {
                children: "Start Recording"
              }), (0, Ds.jsx)(Do.e, {
                noaAction: "recordGame"
              })]
            })
          }), hs && (0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: fo.b.appCantSave.text
          }), zs && !hs && (0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), xs && !Cs && !hs && (0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ds.jsx)(Gs.d, {
            label: "Enable clipping",
            checked: ss.enableClipping,
            disabled: !Hs,
            onClick: function(ss) {
              Hs && as.c.setClientEscMenuOptions({
                enableClipping: ss
              })
            },
            className: Ps()({
              SettingBoxDisabled: !Hs
            })
          }), (0, Ds.jsx)(Gs.j, {
            name: "Clip duration (seconds)",
            min: Ho.j,
            max: Ho.f,
            step: Ho.b,
            initValue: ss.clipDurationSeconds,
            onChange: function(ss) {
              as.c.setClientEscMenuOptions({
                clipDurationSeconds: ss
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Hs || !ss.enableClipping
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ds.jsxs)(ps.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Ts && us.gameBridge.send("saveClip", null)
            },
            disabled: !Ts,
            children: [(0, Ds.jsx)("span", {
              children: "Record clip"
            }), (0, Ds.jsx)(Do.e, {
              noaAction: "recordClip"
            })]
          }), ss.enableClipping && !os && Hs && !Cs && (0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Cs && (0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ds.jsxs)(ps.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, xo.j)(!0), as.c.set({
                openEverythingMenuName: null
              })
            },
            disabled: Os,
            children: [(0, Ds.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Ds.jsx)(Do.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Os && (0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ds.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Ds.jsx)("iframe", {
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
    var Mo = ts(4997);

    function wo() {
      return Promise.all([ts.e(99), ts.e(158), ts.e(156), ts.e(152)]).then((() => ts(44604))).then((ss => ({
        default: ss.ShaderPackCategory
      })), (ss => (console.error("Failed to load the shader pack settings", ss), {
        default: Xo
      })))
    }

    function Xo() {
      const {
        t: ss
      } = (0, zs.F)();
      return (0, Ds.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ss("shaderPack:tabLoadFailed")
      })
    }
    var Ao = ts(1705),
      So = ts(818);
    const uo = /party\s*voice/i;
    let no = !1;

    function vo(ss) {
      return Object.keys(ss).some((ss => ss.startsWith("__reactFiber$")))
    }
    const Vo = ".MenuSideBarBody, .MenuSideBarSection";

    function Go(ss) {
      var Cs;
      return (null !== (Cs = ss.textContent) && void 0 !== Cs ? Cs : "").replace(/\s+/g, " ").trim()
    }

    function ao(ss) {
      for (const Cs of function(ss) {
          const Cs = new Set;
          for (const ts of ss.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Cs.add(ts);
          for (const ts of [ss, ...ss.querySelectorAll(Vo)])
            for (const ss of ts.children) Cs.add(ss);
          return [...Cs]
        }(ss))
        if (!vo(Cs) || !Cs.matches(Vo) && uo.test(Go(Cs))) return Cs;
      return null
    }

    function Fo(ss) {
      return ss.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Bo = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function bo(ss) {
      const Cs = document.createTreeWalker(ss, NodeFilter.SHOW_TEXT, {
        acceptNode: ss => {
          var Cs, ts;
          return Bo.has(null !== (Cs = null === (ts = ss.parentElement) || void 0 === ts ? void 0 : ts.tagName.toUpperCase()) && void 0 !== Cs ? Cs : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Es = Cs.nextNode(); null !== Es; Es = Cs.nextNode()) {
        var ts;
        const ss = (null !== (ts = Es.textContent) && void 0 !== ts ? ts : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ss) {
          var ks, os;
          return (null !== (ks = null === (os = ss.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === os ? void 0 : os[0]) && void 0 !== ks ? ks : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function co(ss, Cs) {
      const ts = Fo(Cs).slice(0, 40) || "blank";
      return `${(Fo(ss.toLowerCase())||"none").slice(0,Math.max(23,So.$-1-ts.length))}:${ts}`.slice(0, So.$)
    }

    function Ko(ss, Cs) {
      const ts = 10 ** Cs;
      return Math.round(ss * ts) / ts
    }

    function Ro(ss, Cs) {
      return `${Ko(ss,1)}x${Ko(Cs,1)}`
    }

    function Lo(ss, Cs, ts, ks) {
      return `${Ro(ss,Cs)}+${Ko(ts,1)}+${Ko(ks,1)}`
    }

    function go() {
      var ss, Cs;
      const ts = [`inner ${Ro(window.innerWidth,window.innerHeight)}`, `screen ${Ro(window.screen.width,window.screen.height)}`],
        ks = window.visualViewport;
      ks && ts.push(`visual ${Lo(ks.width,ks.height,ks.offsetLeft,ks.offsetTop)}@${Ko(ks.scale,2)}`), ts.push(`dpr ${Ko(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Dt.r)() ? "yes" : "no"));
      const os = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.type;
      os && ts.push(`orientation ${os}`);
      const Es = null !== (Cs = document.getElementById("wasm-game-canvas")) && void 0 !== Cs ? Cs : document.getElementById("noa-canvas");
      if (Es) {
        const ss = Es.getBoundingClientRect(),
          Cs = "hidden" === getComputedStyle(Es).visibility ? " hidden" : "";
        ts.push(`canvas ${Lo(ss.width,ss.height,ss.left,ss.top)}${Cs}`)
      } else ts.push("canvas none");
      return ts.join(" ")
    }
    let Uo = null;
    const yo = ["bug", "feedback"],
      Wo = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      io = ["idea", "balance", "like", "dislike", "other"],
      ro = {
        bug: Wo,
        feedback: io
      },
      Zo = ["minor", "moderate", "urgent"],
      Qo = ["image/png", "image/jpeg", "image/webp"],
      Jo = [...Qo, "video/mp4", "video/webm"];
    const Io = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Yo = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var eo = ts(36492),
      No = ts(1444);
    const mo = 1024 * Number.parseInt("32KB", 10),
      jo = ["recentErrors", "deviceLines"];

    function sE(ss) {
      var Cs;
      return (new TextEncoder).encode(null !== (Cs = JSON.stringify(ss)) && void 0 !== Cs ? Cs : "").length
    }

    function CE(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ss, Cs;
          const ts = null !== (ss = null === (Cs = Ks.userContextManager.peekCurrentUserContext()) || void 0 === Cs ? void 0 : Cs.getMetricsCookies()) && void 0 !== ss ? ss : null;
          return mo - (null === ts ? 4096 : sE(ts) + 512)
        }(),
        ts = ss;
      for (const ks of jo) {
        if (sE(ts) <= Cs) break;
        const ss = {
          ...ts.context
        };
        delete ss[ks], ts = {
          ...ts,
          context: ss
        }
      }
      return ts
    }
    var tE = ts(715),
      kE = ts(380),
      oE = ts(1808),
      EE = ts(2030),
      PE = ts(4794),
      OE = ts(1619),
      zE = ts(1022);
    async function hE(ss, Cs) {
      let ts;
      const ks = new Promise((ss => {
        ts = setTimeout((() => {
          ss(!1)
        }), Cs)
      }));
      try {
        return await Promise.race([ss.then((() => !0)), ks])
      } finally {
        clearTimeout(ts)
      }
    }
    var pE = ts(1016),
      xE = ts(1622),
      DE = ts(2149);
    async function qE(ss) {
      const Cs = Io,
        ks = (0, zE.e)(),
        os = {
          build: "" === ks ? String(tE.e) : `${tE.e}+${ks}`,
          client: Ck.t.client,
          site: cs.siteUsed,
          userAgent: navigator.userAgent.slice(0, Cs.userAgentLength),
          language: nC.g.get().getCurrentLanguageCode()
        },
        Es = (0, pE.peekVisitSessionId)();
      null !== Es && (os.visitSessionId = Es);
      const Ps = (0, oE.d)().route.slice(0, Cs.routeLength);
      "" !== Ps && (os.route = Ps), os.viewport = function() {
        var ss;
        return null !== (ss = Uo) && void 0 !== ss ? ss : go()
      }().slice(0, Cs.stringLength);
      const Os = (0, PE.k)();
      null !== Os && (os.replayRecordingId = Os);
      const zs = EE.appBridge.appHello;
      if (zs) {
        os.app = {
          platform: zs.platform
        };
        const ss = [zs.appVersion, "" === zs.build ? "" : `(${zs.build})`].filter(Boolean).join(" ");
        "" !== ss && (os.app.version = ss.slice(0, Cs.stringLength))
      }
      const hs = (0, xE.m)();
      null !== hs.renderBackend && (os.renderBackend = hs.renderBackend.slice(0, Cs.stringLength));
      const ps = (0, OE.b)();
      if (null !== ps.gameNameWithVariation) {
        os.game = ps.gameNameWithVariation, null !== ps.lobbyName && (os.lobby = (0, kE.z)(ps.lobbyName) ? String(ps.lobbyName) : "private");
        const ss = function(ss) {
          if (null !== ss) try {
            return new URL(ss).host || void 0
          } catch {
            return
          }
        }(ps.websocketUrl);
        void 0 !== ss && (os.serverId = ss.slice(0, Cs.stringLength)), null !== hs.fps && (os.fps = Math.round(10 * hs.fps) / 10), null !== hs.pingMs && (os.pingMs = Math.round(hs.pingMs))
      } else void 0 !== ss && "" !== ss && (os.game = ss.slice(0, Cs.stringLength));
      const xs = function() {
        const ss = Io.recentErrorFieldLength;
        return (0, DE.m)().slice(-Io.recentErrors).map((Cs => {
          let {
            atMs: ts,
            kind: ks,
            code: os,
            message: Es,
            fingerprint: Ps
          } = Cs;
          const Os = {
            atMs: Math.round(ts),
            kind: ks.slice(0, ss),
            code: os.slice(0, ss),
            message: Es
          };
          return null !== Ps && (Os.fingerprint = Ps), Os
        }))
      }();
      xs.length > 0 && (os.recentErrors = xs);
      const Ds = await async function() {
        let ss;
        return await hE((async () => {
          const Cs = await ts.e(38).then((() => ts(36272)));
          await hE(Cs.clientHintsRead, 300), ss = Cs.debugDeviceLines().slice(0, Io.deviceLines).map((ss => ss.slice(0, Io.deviceLineLength)))
        })().catch((ss => {
          console.warn("The player report's device lines didn't load", ss)
        })), 1500), ss
      }();
      return void 0 !== Ds && (os.deviceLines = Ds), os
    }
    var fE = ts(934),
      HE = ts(1580);
    let TE = null,
      ME = !1,
      wE = null,
      XE = 0;
    const AE = new Set;

    function SE() {
      return !0 === TE && !ME
    }

    function uE() {
      for (const Cs of [...AE]) try {
        Cs()
      } catch (ss) {
        console.warn("A player report listener threw", ss)
      }
    }

    function nE() {
      return null !== wE || null !== TE || performance.now() < XE || (wE = (0, HE.k)(fE.r).catch((ss => (console.warn("The player reports flag couldn't be read", ss), null))).then((ss => {
        if (wE = null, null === ss) return void(XE = performance.now() + 6e4);
        const Cs = SE();
        TE = ss, SE() !== Cs && uE()
      }))), SE()
    }

    function vE(ss) {
      const {
        maxAttachments: Cs,
        contentTypes: ts
      } = function(ss) {
        return ss ? {
          maxAttachments: 2,
          contentTypes: Qo
        } : {
          maxAttachments: 5,
          contentTypes: Jo
        }
      }(ss);
      return {
        maxFiles: Cs,
        contentTypes: ts,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function lE() {
      return vE(function() {
        var ss;
        const Cs = null === (ss = Ks.userContextManager.peekCurrentUserContext()) || void 0 === ss ? void 0 : ss.signedInAccountId();
        return void 0 === Cs || null === Cs
      }())
    }
    async function VE(ss, Cs) {
      const ts = new Set,
        ks = new Set;
      return await Promise.all(ss.map((async ss => {
        const os = Cs[ss.index];
        void 0 === os || ks.has(ss.index) || (ks.add(ss.index), await async function(ss, Cs) {
          try {
            const ts = await fetch(ss.uploadUrl, {
                method: "PUT",
                headers: ss.headers,
                body: Cs,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, No.A)(eo.t + (0, eo.x)(Cs.size))
              }),
              ks = ts.ok || 412 === ts.status;
            return ks || console.warn(`A player report attachment's upload was answered ${ts.status}`), ks
          } catch (ts) {
            return console.warn("A player report attachment didn't upload", ts instanceof Error ? ts.name : ""), !1
          }
        }(ss, os) && ts.add(ss.index))
      }))), Cs.flatMap(((ss, Cs) => ts.has(Cs) ? [] : [Cs]))
    }

    function GE(ss) {
      if (!(ss instanceof sC.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ss.httpCode) {
        const Cs = ss.responseBody,
          ts = function(ss) {
            return "string" === typeof ss && Yo.includes(ss)
          }(null === Cs || void 0 === Cs ? void 0 : Cs.reason) ? Cs.reason : "invalid";
        return "disabled" === ts ? (function() {
          const ss = SE();
          ME = !0, ss && uE()
        }(), {
          ok: !1,
          reason: ts
        }) : "rateLimited" === ts ? {
          ok: !1,
          reason: ts
        } : {
          ok: !1,
          reason: "refused",
          refusal: ts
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

    function aE(ss) {
      return (0, Ks.postJsonWithMetricsCookiesAndJsonResponse)(`${IC.clientSideServerUrls.indexUrl}/index/player-report/submit`, ss, {
        retries: 0
      })
    }
    async function FE(ss) {
      try {
        if (!1 === TE || ME) return {
          ok: !1,
          reason: "disabled"
        };
        const ts = {
            ...ss,
            text: ss.text.trim(),
            files: [...ss.files]
          },
          ks = function(ss, Cs) {
            let {
              kind: ts,
              category: ks,
              severity: os,
              text: Es,
              files: Ps
            } = ss;
            if (!(ts in ro)) return "invalid";
            if (!ro[ts].includes(ks)) return "badCategory";
            if ("bug" === ts && (void 0 === os || !Zo.includes(os))) return "badSeverity";
            if (Es.length < Cs.minTextLength) return "textTooShort";
            if (Es.length > Cs.maxTextLength) return "textTooLong";
            if (Ps.length > Cs.maxFiles) return "tooManyAttachments";
            for (const Os of Ps) {
              if (!Cs.contentTypes.includes(Os.type)) return "attachmentTypeNotAllowed";
              if (Os.size < 1) return "invalid";
              if (Os.size > Cs.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(ts, lE());
        if (null !== ks) return {
          ok: !1,
          reason: "refused",
          refusal: ks
        };
        const os = ts.files.map((ss => ({
            contentType: ss.type,
            byteLength: ss.size
          }))),
          Es = await qE(ts.game).catch((ss => (console.warn("A player report's context couldn't be read", ss), {}))),
          Ps = {
            kind: ts.kind,
            category: ts.category,
            text: ts.text,
            attachments: os,
            context: Es
          };
        let Os;
        "bug" === ts.kind && (Ps.severity = ts.severity);
        try {
          Os = await async function(ss) {
            const Cs = CE(ss);
            try {
              return await aE(Cs)
            } catch (ts) {
              const ks = CE(ss, 0);
              if (!(ts instanceof sC.b) || 413 !== ts.httpCode || JSON.stringify(ks) === JSON.stringify(Cs)) throw ts;
              return await aE(ks)
            }
          }(Ps)
        } catch (Cs) {
          return GE(Cs)
        }
        const zs = !0 === Os.attachmentsRefused,
          hs = zs ? [] : await VE(Array.isArray(Os.uploads) ? Os.uploads : [], ts.files);
        return {
          ok: !0,
          reportId: String(Os.reportId),
          attachmentsFailed: hs.length,
          attachmentsRefused: zs
        }
      } catch (ts) {
        return console.warn("A player report couldn't be sent", ts instanceof Error ? ts.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var BE = ts(1645),
      bE = ts(4910);
    const cE = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let KE = cE,
      RE = null,
      LE = 0;

    function gE() {
      var ss;
      const Cs = Ks.userContextManager.peekCurrentUserContextOwner();
      return null === Cs ? null : null !== (ss = Cs.signedInAccountId()) && void 0 !== ss ? ss : "guest"
    }

    function UE(ss, Cs) {
      return ss.kind === Cs.kind && ss.categories.bug === Cs.categories.bug && ss.categories.feedback === Cs.categories.feedback && ss.severity === Cs.severity && ss.text === Cs.text && ss.game === Cs.game
    }

    function yE() {
      const ss = gE();
      return null !== ss && null !== RE && ss !== RE && iE(), {
        opened: KE,
        owner: null !== ss && void 0 !== ss ? ss : RE,
        confirmedSends: LE
      }
    }

    function WE(ss, Cs) {
      KE = function(ss) {
        let {
          categories: Cs,
          text: ts,
          game: ks
        } = ss;
        return null === Cs.bug && null === Cs.feedback && "" === ts && "" === ks
      }(ss) ? cE : ss, RE = null !== Cs && void 0 !== Cs ? Cs : gE()
    }

    function iE() {
      KE = cE, RE = null
    }
    const rE = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      ZE = {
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
      QE = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      JE = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      IE = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      YE = 1048576;

    function dE(ss) {
      return ss.contentTypes.some((ss => ss.startsWith("video/")))
    }

    function eE(ss) {
      return {
        min: String(ss.minTextLength),
        max: String(ss.maxFiles),
        size: String(Math.floor(ss.maxFileBytes / YE))
      }
    }
    const NE = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function mE(ss, Cs) {
      return "attachmentTypeNotAllowed" !== ss || dE(Cs) ? NE[ss] : "feedback:fileTypeImages"
    }
    var jE = ts(5076);
    const sP = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function CP(ss) {
      var Cs;
      const ts = null === (Cs = /\.([a-z0-9]+)$/i.exec(ss.name)) || void 0 === Cs ? void 0 : Cs[1].toLowerCase(),
        ks = "" === ss.type && void 0 !== ts ? sP[ts] : void 0;
      return void 0 === ks ? ss : new File([ss], ss.name, {
        type: ks,
        lastModified: ss.lastModified
      })
    }

    function tP(ss, Cs) {
      return ss.contentTypes.some((ss => ss === Cs))
    }

    function kP(ss) {
      let {
        files: Cs,
        onChange: ts,
        limits: os,
        disabled: Es
      } = ss;
      const {
        t: Ps
      } = (0, zs.F)(), hs = (0, ks.useRef)(null), [xs, qs] = (0, ks.useState)(null), fs = eE(os);
      return (0, Ds.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Ds.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Ds.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [dE(os) && Ps("feedback:attachHintClips", fs), !dE(os) && Ps("feedback:attachHintImages", fs)]
          }), (0, Ds.jsx)("input", {
            ref: hs,
            type: "file",
            accept: os.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ss => {
              var ks;
              const Es = Array.from(null !== (ks = ss.target.files) && void 0 !== ks ? ks : []);
              ss.target.value = "";
              const Ps = function(ss, Cs, ts) {
                const ks = [...ss];
                let os = null;
                for (const Es of Cs.map(CP)) {
                  let ss = null;
                  tP(ts, Es.type) ? 0 === Es.size ? ss = "invalid" : Es.size > ts.maxFileBytes ? ss = "attachmentTooLarge" : ks.length >= ts.maxFiles && (ss = "tooManyAttachments") : ss = "attachmentTypeNotAllowed", null === ss ? ks.push(Es) : os ??= ss
                }
                return {
                  files: ks,
                  refusal: os
                }
              }(Cs, Es, os);
              qs(Ps.refusal), ts(Ps.files)
            }
          }), (0, Ds.jsx)(ps.c, {
            className: "PlayerFeedbackAttachButton",
            disabled: Es || Cs.length >= os.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, jE.e)(hs.current)
            },
            children: Ps("feedback:attach")
          })]
        }), Cs.length > 0 && (0, Ds.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Cs.map(((ss, ks) => {
            return (0, Ds.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, Ds.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ss.name
              }), (0, Ds.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (os = ss.size, os >= YE ? `${(os/YE).toFixed(1)} MB` : `${Math.max(1,Math.round(os/1024))} KB`)
              }), (0, Ds.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Ps("feedback:removeFile", {
                  name: ss.name
                }),
                onClick: () => {
                  qs(null), ts(Cs.filter(((ss, Cs) => Cs !== ks)))
                },
                children: (0, Ds.jsx)(Os.c, {
                  name: "xmark"
                })
              })]
            }, `${ks}:${ss.name}`);
            var os
          }))
        }), null !== xs && (0, Ds.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Ps(mE(xs, os), fs)
        })]
      })
    }

    function oP(ss, Cs) {
      return ss.attachmentsRefused && Cs > 0 ? "feedback:sentWithoutAttachments" : ss.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function EP(ss) {
      let {
        close: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        gameState: os
      } = (0, as.j)(["gameState"]), Es = lE(), [Ps] = (0, ks.useState)(yE), {
        opened: Os
      } = Ps, [hs, ps] = (0, ks.useState)(Os.kind), [xs, qs] = (0, ks.useState)(Os.categories), [fs, Hs] = (0, ks.useState)(Os.severity), [Ts, Ms] = (0, ks.useState)(Os.text), [ws, Xs] = (0, ks.useState)(Os.game), [As, us] = (0, ks.useState)([]), [ns, vs] = (0, ks.useState)(!1), [Vs, Gs] = (0, ks.useState)(null), Fs = (0, ks.useRef)(!0), Bs = (0, ks.useRef)(!1), bs = (0, ks.useRef)(Os);
      bs.current = {
        kind: hs,
        categories: xs,
        severity: fs,
        text: Ts,
        game: ws
      }, (0, ks.useEffect)((() => () => {
        Fs.current = !1, Bs.current || function(ss, Cs) {
          Cs.confirmedSends !== LE && UE(ss, Cs.opened) || WE(ss, Cs.owner)
        }(bs.current, Ps)
      }), [Ps]);
      const cs = "bug" === hs,
        Ks = xs[hs],
        Rs = Ts.trim(),
        Ls = Rs.length >= Es.minTextLength,
        gs = null !== Ks && Ls && !ns,
        Us = "inGame" !== os,
        ys = !(0, Ss.isMobileApp)(),
        Ws = eE(Es),
        is = async () => {
          if (null === Ks || !gs) return;
          vs(!0), Gs(null);
          const ss = ws.trim(),
            ts = {
              kind: hs,
              category: Ks,
              ...cs ? {
                severity: fs
              } : {},
              text: Rs,
              files: As,
              ...Us && "" !== ss ? {
                game: ss
              } : {}
            },
            ks = bs.current;
          let os;
          Bs.current = !0, WE(ks, Ps.owner);
          try {
            os = await FE(ts)
          } catch (zs) {
            console.warn("The feedback form's report threw", zs), os = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === os.ok) return LE++, UE(KE, ks) && iE(), Bt.j.showMessage({
            translationKey: oP(os, As.length)
          }), void Cs();
          if (!Fs.current) {
            const ss = "disabled" === os.reason ? "feedback:disabled" : function(ss) {
              const Cs = gE();
              return UE(KE, ss) && (null === Cs || null === RE || Cs === RE)
            }(ks) ? "feedback:failedKept" : "feedback:failed";
            return void Bt.j.showMessage({
              translationKey: ss
            })
          }
          const Os = function(ss, Cs) {
            switch (ss.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return mE(ss.refusal, Cs);
              default:
                return "feedback:failed"
            }
          }(os, Es);
          Bs.current = !1, vs(!1), Gs(Os)
        }, rs = cs ? Wo.map((ss => ({
          value: ss,
          label: ts(ZE[ss])
        }))) : io.map((ss => ({
          value: ss,
          label: ts(QE[ss])
        })));
      return (0, Ds.jsxs)(BE.g, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            is()
          },
          disabled: !gs,
          loading: ns
        },
        cancel: {
          text: "feedback:close",
          onClick: Cs
        },
        padStartsOn: "content",
        children: [(0, Ds.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ns,
          children: (0, Ds.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Ds.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Ds.jsx)(bE.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: ts("feedback:title"),
                options: yo.map((ss => ({
                  value: ss,
                  label: ts(rE[ss])
                }))),
                value: hs,
                onChange: ps,
                padTabs: "1"
              })
            }), (0, Ds.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ds.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ts("feedback:type")
              }), (0, Ds.jsx)(xt.b, {
                options: rs,
                value: null !== Ks && void 0 !== Ks ? Ks : "",
                placeholder: ts("feedback:chooseType"),
                disabled: ns,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ss => {
                  qs(cs ? {
                    ...xs,
                    bug: ss.value
                  } : {
                    ...xs,
                    feedback: ss.value
                  })
                }
              }, hs)]
            }), cs && (0, Ds.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ds.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ts("feedback:howBad")
              }), (0, Ds.jsx)(bE.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: ts("feedback:howBad"),
                options: Zo.map((ss => ({
                  value: ss,
                  label: ts(JE[ss])
                }))),
                value: fs,
                onChange: Hs
              })]
            }), Us && (0, Ds.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ds.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ts("general:game")
              }), (0, Ds.jsx)(ls.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Os.game,
                placeholderText: ts("feedback:gamePlaceholder"),
                ariaLabel: ts("feedback:gamePlaceholder"),
                onValueChange: Xs
              })]
            }), (0, Ds.jsx)(ls.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Es.maxTextLength,
              defaultValue: Os.text,
              placeholderText: ts(IE[hs]),
              ariaLabel: ts(IE[hs]),
              onValueChange: Ms
            }), (0, Ds.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Ds.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Ls && ts("feedback:tooShort", Ws), Ls && null === Ks && ts("feedback:chooseTypeToSend")]
              }), (0, Ds.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Ts.length} / ${Es.maxTextLength}`
              })]
            }), ys && (0, Ds.jsx)(kP, {
              files: As,
              onChange: us,
              limits: Es,
              disabled: ns
            }), cs && (0, Ds.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: ts("feedback:playerReportNote")
            })]
          })
        }), null !== Vs && (0, Ds.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: ts(Vs, Ws)
        })]
      })
    }

    function PP() {
      const [ss, Cs] = (0, ks.useState)(nE);
      return (0, ks.useEffect)((() => {
        const ss = () => {
          Cs(nE())
        };
        return ss(), ts = ss, AE.add(ts), () => {
          AE.delete(ts)
        };
        var ts
      }), []), ss
    }

    function OP() {
      ! function() {
        try {
          Uo = go()
        } catch (ss) {
          Uo = null, console.warn("The player report's viewport wasn't read", ss)
        }
      }(), tC.NotificationProvider.showCustomPopup({
        body: ss => (0, Ds.jsx)(EP, {
          close: ss
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const zP = (0, ks.lazy)((() => ts.e(338).then((() => ts(44587))).then((ss => ({
        default: ss.BloxdInformation
      }))))),
      hP = (0, ks.lazy)(wo);

    function pP(ss) {
      return ss ? "general" : "account"
    }
    const xP = new Map,
      DP = (0, ks.memo)((function(ss) {
        let {
          show: Cs,
          setBeforeResumeCallback: ts
        } = ss;
        (0, As.b)();
        const {
          gameState: os,
          openSettingsCategory: Es
        } = (0, as.j)(["gameState", "openSettingsCategory"]), {
          userContext: Ps
        } = (0, ws.b)(), {
          t: hs
        } = (0, zs.F)(), xs = (0, Ms.e)(), qs = function() {
          if (PP()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: OP,
            padDestructive: !1
          }
        }(), fs = (0, Xs.i)("minChunkAddDist"), Hs = "inGame" === os, [ls, Vs] = (0, ks.useState)(pP(Hs)), [Gs, Fs] = (0, ks.useState)(null), [bs, Ks] = (0, ks.useState)([]), Rs = (0, ks.useRef)(function() {
          const ss = new Date,
            Cs = 6 * (ss.getMonth() + ss.getDate()) % dC.w.length;
          return [...dC.w, ...dC.w].slice(Cs, Cs + 6)
        }()), Ls = (0, ks.useRef)(null), gs = (0, ks.useRef)(null), Us = (0, St.g)(zo.m, (0, zo.e)()), ys = Object.keys(Mo.b).filter((ss => {
          switch (ss) {
            case "replayViewer":
              return Hs;
            case "developerTools":
              return Ps.playerHasRank("developer") || !1;
            case "texturePack":
              return Ss.featureFlags.settings.canChangeTexturePack;
            case "Wf":
              return Ss.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Ss.featureFlags.useSocialFeatures || null !== Ps.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== cs.siteUsed;
            case "controller":
              return Ss.featureFlags.useControllerSupport && (Us || "controller" === ls);
            default:
              return !0
          }
        }));
        (0, St.e)("toggleFullCoordinateOverlay", (() => {
          const ss = zk("showCoordinates") && zk("showChunkCoordinates") && zk("showFPS");
          pk("showCoordinates", !ss), pk("showChunkCoordinates", !ss), pk("showFPS", !ss), xs()
        })), (0, St.e)("updatedChunkLoadDist", (() => {
          xs()
        })), (0, ks.useEffect)((() => {
          if (Fs(null), null === as.c.get("openSettingsCategory")) {
            const ss = (0, Ao.m)() ? xP.get(Hs) : void 0;
            Vs(ss && ys.includes(ss) ? ss : pP(Hs))
          }
        }), [Cs]), (0, ks.useEffect)((() => {
          if (Cs && gs.current) return function(ss) {
            if (no) return () => {};
            let Cs = null,
              ts = null;
            const ks = () => {
                var ss;
                null !== ts && (clearTimeout(ts), ts = null), null === (ss = Cs) || void 0 === ss || ss.disconnect(), Cs = null
              },
              os = () => {
                const Cs = ao(ss);
                null !== Cs && (no = !0, ks(), (0, WC.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: co(window.location.hostname, bo(Cs))
                }))
              };
            return ts = setTimeout((() => {
              ts = null, os(), no || (Cs = new MutationObserver(os), Cs.observe(ss, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), ks
          }(gs.current)
        }), [Cs]), (0, ks.useEffect)((() => {
          null !== Es && (Vs(Es), xP.set(Hs, Es), as.c.set({
            openSettingsCategory: null
          }))
        }), [Es, Hs]), (0, ks.useLayoutEffect)((() => {
          Ls.current && (Ls.current.scrollTop = 0)
        }), [ls, Cs]), (0, ks.useEffect)((() => {
          "updateLog" === ls && (0, vs.b)().then(Ks)
        }), [ls]), (0, ks.useEffect)((() => {
          if ((0, dt.N)(fs)) return;
          const [ss, Cs] = (0, kk.h)(), [ts, ks] = (0, it.c)(fs), os = (0, tk.d)(fs[0], ss, ts), Es = (0, tk.d)(fs[1], Cs, ks);
          us.gameBridge.send("setChunkAddDistance", {
            horizontal: os,
            vertical: Es
          })
        }), [fs]);
        const Ws = (0, ks.useCallback)((async () => {
          Gs && (await Gs(), Fs(null))
        }), [Gs]);

        function is() {
          as.c.set({
            openEverythingMenuName: null
          })
        }
        return (0, ks.useEffect)((() => {
          ts((() => Ws))
        }), [Ws, ts]), (0, Ds.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Cs ? {} : {
            display: "none"
          },
          children: [(0, Ds.jsx)(Ts, {
            columnRef: gs,
            shown: Cs,
            items: ys.map((ss => {
              const Cs = Mo.b[ss].icon;
              return {
                id: ss,
                faIcon: "string" === typeof Cs ? Cs : void 0,
                iconElement: "string" === typeof Cs ? void 0 : (0, Ds.jsx)(Cs, {}),
                title: hs(Mo.b[ss].displayName),
                redDot: !1
              }
            })),
            link: qs,
            selectedItemId: ls,
            onClick: ss => {
              !async function(ss) {
                await Ws(), Vs(ss), xP.set(Hs, ss)
              }(ss)
            }
          }), (0, Ds.jsxs)("div", {
            ref: Ls,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === ls && (0, Ds.jsx)(zt, {
              showing: Cs,
              inGame: Hs
            }), "general" === ls && (0, Ds.jsx)(wt, {
              inGame: Hs
            }), "audio" === ls && (0, Ds.jsx)(Xt, {}), "notifications" === ls && (0, Ds.jsx)(Wt, {}), "graphics" === ls && (0, Ds.jsx)(Xk, {
              minChunkAddDist: null !== fs && void 0 !== fs ? fs : [2, 2],
              getValue: zk,
              onChange: pk,
              setApplySettingsCallback: Fs
            }), "controls" === ls && (0, Ds.jsx)(Ak.d, {}), "crosshair" === ls && (0, Ds.jsx)(Po, {
              showing: Cs
            }), "controller" === ls && Ss.featureFlags.useControllerSupport && (0, Ds.jsx)(Oo.d, {}), Ss.featureFlags.settings.canChangeTexturePack && "texturePack" === ls && (0, Ds.jsx)(ho.d, {
              setApplySettingsCallback: Fs
            }), Ss.featureFlags.settings.canUseShaderPacks && "Wf" === ls && (0, Ds.jsx)(ks.Suspense, {
              fallback: null,
              children: (0, Ds.jsx)(hP, {
                setApplySettingsCallback: Fs
              })
            }), "updateLog" === ls && (0, Ds.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ds.jsx)("div", {
                className: "UpdateLogsContainer",
                children: bs.map(((ss, Cs) => (0, Ds.jsx)(ns.c, {
                  updateLog: ss,
                  index: Cs,
                  close: is
                }, Cs)))
              })
            }), "information" === ls && (0, Ds.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ds.jsx)(ks.Suspense, {
                fallback: null,
                children: (0, Ds.jsx)(zP, {})
              })
            }), "alternativeDomains" === ls && (0, Ds.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Ds.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: hs("settingsMenu:unblockedDomainsDescription")
              }), (0, Ds.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Rs.current.map((ss => (0, Ds.jsxs)(ps.c, {
                  onClick: () => {
                    window.open(`https://${ss}`)
                  },
                  children: [(0, Ds.jsx)(Os.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", ss]
                }, ss)))
              })]
            }), "replayViewer" === ls && (0, Ds.jsx)(To, {}), "developerTools" === ls && (0, Ds.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ds.jsx)(Bs, {
                setApplySettingsCallback: Fs
              })
            }), null !== Gs && (0, Ds.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Ds.jsx)(ps.c, {
                className: "SettingsMenuRightFooterButton",
                onClick: Ws,
                children: hs("general:apply")
              })
            })]
          })]
        })
      }));
    var qP = ts(4184),
      fP = ts(1914),
      HP = ts(3505),
      TP = ts(5734);
    const MP = (0, ks.lazy)((() => Promise.resolve().then((() => ts(6155))).then((ss => (ss.needGameClientAfterPaint(), (0, qP.b)((ss => ss.loadCharacterCustomisationUI()), (ss => ss.CharacterCustomisationUI))))))),
      wP = "openCustomisationTab";

    function XP(ss) {
      var Cs, ts, os;
      let {
        show: Es
      } = ss;
      const {
        userContext: Ps
      } = (0, ws.b)(), Os = (0, pC.usePurchasesAllowed)(), zs = (0, ks.useRef)(null);
      var hs, ps;
      Ps !== Ks.NULL_USER_CONTEXT && (null === (Cs = zs.current) || void 0 === Cs ? void 0 : Cs.whamm) !== Ps.whamm && (zs.current = {
        whamm: Ps.whamm,
        mountKey: (null !== (hs = null === (ps = zs.current) || void 0 === ps ? void 0 : ps.mountKey) && void 0 !== hs ? hs : -1) + 1
      });
      const [xs, qs] = (0, ks.useState)("characters");
      if ((0, St.e)(wP, qs), !Es) return null;
      const fs = null !== (0, fP.l)(Date.now()),
        Hs = Ps.getOwnedCosmeticPacks(),
        Ms = dC.Zb.filter((ss => "pet" === ss || "aura" === ss || "hands" === ss ? fs || (0, HP.t)(ss).some((Cs => Cs !== `${ss}_none` && (0, HP.K)(ss, Cs, Hs))) : "cape" !== ss && "nameColour" !== ss || ((0, Ys.e)(Ps.getPlayerRanks()) || Os || "cape" === ss && (0, HP.t)(ss).some((Cs => !(0, HP.z)(ss, Cs) && (0, HP.K)(ss, Cs, Hs)))))).map((ss => ({
          id: ss,
          faIcon: dC.D[ss],
          title: dC.F[ss],
          redDot: !1
        })));
      return (0, Ds.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Ds.jsx)(Ts, {
          items: Ms,
          selectedItemId: xs,
          onClick: ss => {
            qs(ss)
          }
        }), (0, Ds.jsx)("div", {
          className: "MenuBody",
          children: (0, Ds.jsx)(ks.Suspense, {
            fallback: (0, Ds.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Ds.jsx)(Vs.b, {})
            }),
            children: (0, Ds.jsx)(MP, {
              selectedTab: xs,
              noWebGlFallback: SP
            }, null !== (ts = null === (os = zs.current) || void 0 === os ? void 0 : os.mountKey) && void 0 !== ts ? ts : 0)
          })
        })]
      })
    }

    function AP() {
      const {
        t: ss
      } = (0, zs.F)();
      return (0, Ds.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ss((0, TP.f)((0, TP.e)()))
      })
    }
    const SP = (0, Ds.jsx)(AP, {});
    var uP = ts(1795),
      nP = ts(1801),
      vP = ts(36505),
      lP = ts(5972),
      VP = ts(5340),
      GP = ts(5424),
      aP = ts(10961),
      FP = ts(36513),
      BP = ts(36528),
      bP = ts(2477),
      cP = ts(6763);

    function KP(ss) {
      let {
        item: Cs,
        size: ts
      } = ss;
      const {
        image: ks,
        schematicId: os,
        imageColour: Es
      } = Cs;
      if (os) return (0, Ds.jsx)("div", {
        className: "ShopSchematic",
        style: ts && {
          width: `${ts.width}rem`,
          height: `${ts.height}rem`
        },
        children: (0, Ds.jsx)(cP.c, {
          game: {
            schematicId: os
          }
        })
      });
      var Ps, zs, hs;
      if ((0, bP.g)(ks)) return ts ? (0, Ds.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${ts.width}rem`,
          height: "0",
          minHeight: `${ts.height}rem`
        },
        children: (0, Ds.jsx)(bP.c, {
          itemName: ks,
          amount: null !== (Ps = Cs.amount) && void 0 !== Ps ? Ps : 0,
          amountFontSize: ts.height / 4 + "rem",
          enchantmentTier: null === (zs = Cs.enchant) || void 0 === zs ? void 0 : zs.tier
        })
      }) : (0, Ds.jsx)(bP.c, {
        itemName: ks,
        amount: 0,
        enchantmentTier: null === (hs = Cs.enchant) || void 0 === hs ? void 0 : hs.tier
      });
      const ps = ks.slice(-4);
      return ".jpg" === ps || ".png" === ps ? (0, Ds.jsx)(RP, {
        image: ks,
        width: null === ts || void 0 === ts ? void 0 : ts.width
      }) : (0, Ds.jsx)(Os.c, {
        name: ks,
        className: "SelectedItemImage",
        style: {
          color: Es
        }
      })
    }

    function RP(ss) {
      let {
        image: Cs,
        width: ts
      } = ss;
      const {
        gameNameWithVariation: ks
      } = (0, qt.g)("connectedGame"), os = Cs.endsWith(".jpg");
      return (0, Ds.jsx)("img", {
        className: Ps()({
          ShopPixelImage: !os
        }),
        style: void 0 === ts ? void 0 : {
          width: `${os?1.6*ts:ts}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Is.mc)(ks)}/${Cs}`,
        alt: Cs,
        draggable: !1
      })
    }
    var LP = ts(2295),
      gP = ts(36532),
      UP = ts(1469),
      yP = ts(2018),
      WP = ts(11039),
      iP = ts(3851),
      rP = ts(3859),
      ZP = ts(36535);
    const QP = [{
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

    function JP(ss) {
      for (const {
          threshold: Cs,
          suffix: ts
        }
        of QP)
        if (ss >= Cs) {
          const ks = ss / Cs;
          return ks >= 100 ? `${Math.floor(ks)}${ts}` : ks >= 10 ? `${ks.toFixed(1).replace(/\.0$/,"")}${ts}` : `${ks.toFixed(2).replace(/\.?0+$/,"")}${ts}`
        } return String(ss)
    }
    const IP = {
        normal: "0.8em",
        big: "1em"
      },
      YP = (0, ks.memo)((function(ss) {
        let {
          item: Cs,
          amount: ts = 0,
          size: ks = "normal",
          tier: os = null
        } = ss;
        return (0, Ds.jsx)("div", {
          className: Ps()("SmpSlot", `SmpSlot-${ks}`),
          children: Cs && (0, Ds.jsx)(bP.c, {
            itemName: Cs,
            amount: ts > 1 ? ts : 0,
            amountFontSize: IP[ks],
            enchantmentTier: os
          })
        })
      }));

    function dP(ss) {
      let {
        amount: Cs,
        exact: ts = !1,
        className: ks
      } = ss;
      return (0, Ds.jsxs)("span", {
        className: Ps()("SmpGold", ks),
        children: [(0, Ds.jsx)("span", {
          className: "SmpCoin",
          children: (0, Ds.jsx)(bP.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), ts ? Cs.toLocaleString("en-US") : JP(Cs)]
      })
    }

    function eP(ss) {
      let {
        count: Cs = 5,
        grid: ts = !1
      } = ss;
      return (0, Ds.jsx)("div", {
        className: ts ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Cs
        }, ((ss, Cs) => (0, Ds.jsxs)("div", {
          className: Ps()(ts ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Ds.jsx)("div", {
            className: Ps()("SmpSlot", ts ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Ds.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Ds.jsx)("b", {}), (0, Ds.jsx)("small", {})]
          }), (0, Ds.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Cs)))
      })
    }

    function NP(ss) {
      let {
        title: Cs,
        children: ts
      } = ss;
      return (0, Ds.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Ds.jsx)("b", {
          children: Cs
        }), ts && (0, Ds.jsx)("small", {
          children: ts
        })]
      })
    }

    function mP(ss) {
      let {
        entry: Cs
      } = ss;
      return (0, Ds.jsx)(NP, {
        title: (0, Ds.jsx)(LP.c, {
          text: Cs.item.customTitle
        }),
        children: (0, Ds.jsx)(LP.c, {
          text: Cs.item.description
        })
      })
    }

    function jP(ss) {
      return (0, Ds.jsx)(bE.c, {
        ...ss,
        className: Ps()("SmpChoice", ss.className),
        reselectable: !0
      })
    }

    function sO() {
      return (0, Ds.jsx)("span", {
        className: "SmpLoader",
        children: (0, Ds.jsx)(Vs.b, {})
      })
    }

    function CO(ss) {
      let {
        value: Cs,
        onChange: ts,
        min: os = 1,
        max: Es,
        step: Ps = 1,
        label: Os
      } = ss;
      const zs = (0, ks.useRef)(null),
        hs = (0, ks.useRef)(Cs);
      hs.current = Cs;
      const [ps, xs] = (0, ks.useState)(null), qs = ss => Math.max(os, Math.min(Es, Math.floor(ss))), fs = ss => {
        const Cs = hs.current,
          ks = "function" === typeof Ps ? Ps(Cs, ss) : Ps,
          os = qs(Cs + ks * ss);
        hs.current = os, ts(os)
      };
      (0, ks.useEffect)((() => {
        if (null === ps) return;
        let ss;
        const Cs = () => {
            xs(null)
          },
          ts = setTimeout((() => {
            ss = setInterval((() => {
              fs(ps);
              const ss = hs.current;
              (ps > 0 ? ss >= Es : ss <= os) && Cs()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Cs), window.addEventListener("pointercancel", Cs), window.addEventListener("blur", Cs), () => {
          clearTimeout(ts), clearInterval(ss), window.removeEventListener("pointerup", Cs), window.removeEventListener("pointercancel", Cs), window.removeEventListener("blur", Cs)
        }
      }), [ps]), (0, ks.useEffect)((() => {
        const ss = zs.current;
        ss && document.activeElement !== ss && ss.value !== String(Cs) && (ss.value = String(Cs))
      }), [Cs]), (0, ks.useEffect)((() => {
        const ss = zs.current;
        if (!ss) return;
        const Cs = () => {
          ss.value = String(hs.current)
        };
        return ss.addEventListener("blur", Cs), () => {
          ss.removeEventListener("blur", Cs)
        }
      }), []);
      const Hs = ss => (0, Ds.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ss>0?"More":"Less"} ${Os}`,
        disabled: ss > 0 ? Cs >= Es : Cs <= os,
        onPointerDown: Cs => {
          0 === Cs.button && (fs(ss), xs(ss))
        },
        onKeyDown: Cs => {
          "Enter" !== Cs.key && " " !== Cs.key || fs(ss)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        children: ss > 0 ? "+" : "\u2212"
      });
      return (0, Ds.jsxs)("div", {
        className: "SmpStepper",
        children: [Hs(-1), (0, Ds.jsx)(ls.c, {
          className: "SmpStepperInput",
          domRef: zs,
          defaultValue: String(Cs),
          ariaLabel: Os,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ss => {
            const Cs = ss.replace(/[^\d]/g, "");
            zs.current && Cs !== ss && (zs.current.value = Cs), "" !== Cs && ts(qs(Number(Cs)))
          }
        }), Hs(1)]
      })
    }

    function tO(ss) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ss))) - 1))
    }
    var kO = ts(36541),
      oO = ts(727);
    const EO = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    oO.D, Is.ed.length;
    new Map;
    var PO = ts(5215);

    function OO(ss, Cs) {
      var ts;
      return Cs && (null === (ts = ss[Cs]) || void 0 === ts ? void 0 : ts.smp) || null
    }

    function zO(ss, Cs) {
      const ts = [];
      for (const os of (0, ZP.l)(ss)) {
        var ks;
        const Es = ss[os];
        (null === (ks = Es.smp) || void 0 === ks ? void 0 : ks.kind) === Cs && ts.push({
          key: os,
          item: Es,
          meta: Es.smp
        })
      }
      return ts
    }

    function hO(ss, Cs) {
      var ts;
      return null !== (ts = zO(ss, Cs)[0]) && void 0 !== ts ? ts : null
    }
    const pO = "50% 0% 50% 0%",
      xO = [{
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

    function DO(ss) {
      const Cs = ss - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: ts,
          suffix: ks
        }
        of xO)
        if (Cs >= ts) return `${Math.floor(Cs/ts)}${ks}`;
      return "<1s"
    }

    function qO(ss) {
      const Cs = ss.map(aP.f),
        ts = [];
      return Cs.forEach(((ss, ks) => {
        const os = function(ss) {
            const Cs = ss.match(/\d+/);
            return Cs ? Number(Cs[0]) : 0
          }(ss),
          Es = ks === Cs.length - 1;
        (Es || 1 === os || 10 === os || 100 === os) && ts.push({
          label: ss,
          quantity: os,
          isAll: Es
        })
      })), ts
    }
    let fO = null;

    function HO(ss, Cs) {
      const ts = Cs.trim().toLowerCase();
      if (!ts) return [];
      const ks = ss => {
          if (ss === ts) return 0;
          if (ss.startsWith(ts)) return 1;
          const Cs = ss.indexOf(ts);
          return -1 === Cs ? -1 : 2 + Cs
        },
        os = [];
      for (const Os of ss) {
        const ss = [ks(Os.lowerLabel), ks(Os.lowerName)].filter((ss => -1 !== ss));
        ss.length && os.push({
          item: Os,
          rank: Math.min(...ss)
        })
      }
      if (os.length > 0) return os.sort(((ss, Cs) => ss.rank - Cs.rank)).map((ss => ss.item));
      const Es = [...ts],
        Ps = ss => {
          let Cs = 0;
          for (const ts of Es) {
            if (Cs = ss.indexOf(ts, Cs), -1 === Cs) return !1;
            Cs++
          }
          return !0
        };
      return ss.filter((ss => Ps(ss.lowerLabel) || Ps(ss.lowerName)))
    }

    function TO(ss, Cs) {
      var ts;
      return null !== (ts = null === ss || void 0 === ss ? void 0 : ss[Cs]) && void 0 !== ts ? ts : Cs
    }

    function MO(ss, Cs) {
      const ts = ss.userInput;
      return void 0 !== Cs && "dropdown" === (null === ts || void 0 === ts ? void 0 : ts.type) && ts.dropdownOptions.map(aP.f).includes(Cs) ? Cs : function(ss) {
        const Cs = ss.userInput;
        if ("dropdown" !== (null === Cs || void 0 === Cs ? void 0 : Cs.type) || 0 === Cs.dropdownOptions.length) return null;
        const ts = Cs.dropdownOptions.map(aP.f);
        return Cs.initialValue && ts.includes(Cs.initialValue) ? Cs.initialValue : ts[ts.length - 1]
      }(ss)
    }

    function wO(ss) {
      return void 0 === ss ? "" : JSON.stringify(ss)
    }
    const XO = (0, ks.createContext)(null);

    function AO() {
      return (0, ks.useContext)(XO)
    }
    var SO = ts(4256);
    const uO = (0, ks.memo)((function(ss) {
        let {
          name: Cs,
          label: ts,
          onPick: ks
        } = ss;
        return (0, Ds.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: ts,
          onClick: () => {
            ks(Cs)
          },
          children: [(0, Ds.jsx)(YP, {
            item: Cs,
            size: "big"
          }), (0, Ds.jsx)("span", {
            children: ts
          })]
        })
      })),
      nO = (0, ks.memo)((function(ss) {
        let {
          items: Cs,
          query: ts,
          onPick: os
        } = ss;
        const {
          t: Es
        } = (0, zs.F)(), [Ps, Os] = (0, ks.useState)(new Set), hs = (0, ks.useMemo)((() => function(ss) {
          const Cs = new Map;
          for (const ts of ss) {
            let ss = Cs.get(ts.category);
            ss || (ss = [], Cs.set(ts.category, ss)), ss.push(ts)
          }
          return [...EO, "other"].filter((ss => Cs.has(ss))).map((ss => ({
            category: ss,
            items: Cs.get(ss)
          })))
        }(Cs)), [Cs]), ps = (0, ks.useMemo)((() => HO(Cs, ts).slice(0, 60)), [Cs, ts]);
        return ts.trim() ? 0 === ps.length ? (0, Ds.jsx)(NP, {
          title: Es("smpShop:noItemsFound", {
            query: ts.trim()
          }),
          children: Es("smpShop:tryShorterName")
        }) : (0, Ds.jsx)(SO.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: pO,
          observerUpdateDeps: [ts],
          children: ps.map((ss => (0, Ds.jsx)(uO, {
            name: ss.name,
            label: ss.label,
            onPick: os
          }, ss.name)))
        }) : (0, Ds.jsx)(Ds.Fragment, {
          children: hs.map((ss => {
            let {
              category: Cs,
              items: ts
            } = ss;
            const ks = Ps.has(Cs) || ts.length <= 48,
              zs = ks ? ts : ts.slice(0, 48);
            return (0, Ds.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Ds.jsxs)("h4", {
                children: [Es("other" === Cs ? "smpShop:otherItems" : `creativeInventory:${Cs}`), !ks && (0, Ds.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Os(new Set([...Ps, Cs]))
                  },
                  children: Es("smpShop:showAll", {
                    count: ts.length
                  })
                })]
              }), (0, Ds.jsx)(SO.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: pO,
                observerUpdateDeps: [ks],
                children: zs.map((ss => (0, Ds.jsx)(uO, {
                  name: ss.name,
                  label: ss.label,
                  onPick: os
                }, ss.name)))
              })]
            }, Cs)
          }))
        })
      }));

    function vO(ss, Cs) {
      const {
        searched: ts,
        shown: os,
        searchFor: Es,
        loading: Ps
      } = function(ss, Cs) {
        var ts;
        const os = AO(),
          [Es, Ps] = (0, ks.useState)(void 0),
          Os = (0, ks.useRef)(void 0),
          zs = (0, ks.useRef)(0),
          hs = (0, ks.useRef)(void 0),
          ps = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.meta.item) && void 0 !== ts ? ts : null,
          xs = !!ss && os.isPending(ss.key);
        (0, ks.useEffect)((() => {
          if (!ss || xs || !Cs || void 0 === Es || Es === ps) return;
          const ts = Es === Os.current && os.gaveUpAt(ss.key) > zs.current && hs.current !== Es;
          (Es !== Os.current || ts) && os.act(ss.key, null !== Es && void 0 !== Es ? Es : "*", ts) && (ts && (hs.current = Es), Os.current = Es, zs.current = Date.now())
        }), [ss, xs, Cs, Es, ps, os]);
        const Ds = (0, ks.useCallback)((ss => {
            Os.current = void 0, hs.current = void 0, Ps(ss)
          }), []),
          qs = void 0 !== Es && Es !== ps && (xs || Os.current !== Es);
        return {
          searched: ps,
          shown: qs ? Es : ps,
          searchFor: Ds,
          loading: qs || xs || null !== ps && !Cs
        }
      }(ss, Cs), Os = (0, ks.useMemo)((() => function() {
        var ss;
        let Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const os = `${(0,PO.g)()}\x1f${Cs.join("\x1e")}\x1f${ts.join("\x1e")}\x1f${JSON.stringify(ks)}`;
        if ((null === (ss = fO) || void 0 === ss ? void 0 : ss.key) === os) return fO.items;
        const Es = new Set(ts),
          Ps = new Set,
          Os = [],
          zs = (ss, Cs) => {
            var ts;
            if (!ss || Ps.has(ss) || Es.has(ss)) return;
            Ps.add(ss);
            const os = null !== (ts = ks[ss]) && void 0 !== ts ? ts : ss;
            Os.push({
              name: ss,
              label: os,
              lowerLabel: os.toLowerCase(),
              lowerName: ss.toLowerCase(),
              category: Cs
            })
          };
        for (const ps of (0, kO.creativeItemIds)()) {
          var hs;
          (0, kO.itemIsDisabled)(ps, !0, !0, !1) || (0, kO.showOnlyInCreativeSearch)(ps) || zs((0, PO.e)(ps), null !== (hs = (0, kO.creativeCategoryOf)(ps)) && void 0 !== hs ? hs : "other")
        }
        for (const ps of Cs) zs(ps, "other");
        return fO = {
          key: os,
          items: Os
        }, Os
      }(null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names)), [null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names]), [zs, hs] = (0, ks.useState)(""), [ps, xs] = (0, ks.useState)(0), [Ds, qs] = (0, ks.useState)("recent"), fs = (0, ks.useCallback)((ss => {
        hs(""), xs((ss => ss + 1)), Es(ss)
      }), [Es]), Hs = "browse" === Ds || "" !== zs.trim();
      return {
        searched: ts,
        shown: os,
        searchFor: Es,
        loading: Ps,
        catalogue: Os,
        names: null === ss || void 0 === ss ? void 0 : ss.meta.names,
        query: zs,
        setQuery: hs,
        searchBoxKey: ps,
        pickItem: fs,
        setView: qs,
        browsing: Hs
      }
    }

    function lO(ss) {
      let {
        browser: Cs,
        children: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)(), os = AO();
      return (0, Ds.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Ds.jsx)("div", {
          className: "SmpSearch",
          children: (0, Ds.jsx)(ls.c, {
            className: "SmpSearchInput",
            placeholderText: ks("smpShop:searchPlaceholder"),
            defaultValue: Cs.query,
            onValueChange: ss => {
              Cs.setQuery(ss), Cs.searched && ss.trim() && Cs.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ss = HO(Cs.catalogue, Cs.query)[0];
              ss ? Cs.pickItem(ss.name) : Cs.query.trim() && os.notify(ks("smpShop:noItemsFound", {
                query: Cs.query.trim()
              }))
            }
          }, Cs.searchBoxKey)
        }), ts]
      })
    }

    function VO(ss) {
      let {
        browser: Cs,
        recentLabel: ts,
        children: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)();
      return (0, Ds.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Ds.jsx)(jP, {
          options: [{
            value: "recent",
            label: ts
          }, {
            value: "browse",
            label: os("smpShop:browseItems")
          }],
          value: Cs.browsing ? "browse" : "recent",
          onChange: Cs.setView,
          ariaLabel: os("smpShop:show")
        }), !Cs.browsing && ks]
      })
    }

    function GO(ss) {
      let {
        item: Cs,
        names: ts,
        summary: ks,
        onBack: os,
        children: Es
      } = ss;
      const {
        t: Ps
      } = (0, zs.F)();
      return (0, Ds.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Ds.jsx)(ps.b, {
          className: "SmpBackButton",
          onClick: os,
          children: Ps("general:back")
        }), (0, Ds.jsx)(YP, {
          item: Cs,
          size: "big"
        }), (0, Ds.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Ds.jsx)("b", {
            children: TO(ts, Cs)
          }), ks && (0, Ds.jsx)("small", {
            children: ks
          })]
        }), Es]
      })
    }

    function aO(ss) {
      let {
        browser: Cs,
        className: ts,
        action: ks,
        above: os,
        list: Es,
        summary: Os,
        recentLabel: zs,
        listControls: hs,
        onBack: ps
      } = ss;
      return (0, Ds.jsxs)("div", {
        className: Ps()("SmpScreen", ts),
        children: [(0, Ds.jsx)(lO, {
          browser: Cs,
          children: ks
        }), Cs.shown && (0, Ds.jsx)(GO, {
          item: Cs.shown,
          names: Cs.names,
          summary: !Cs.loading && Os,
          onBack: () => {
            null === ps || void 0 === ps || ps(), Cs.searchFor(null)
          },
          children: hs
        }), os, Cs.shown ? Es : (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(VO, {
            browser: Cs,
            recentLabel: zs,
            children: hs
          }), Cs.browsing ? (0, Ds.jsx)(nO, {
            items: Cs.catalogue,
            query: Cs.query,
            onPick: Cs.pickItem
          }) : Es]
        })]
      })
    }

    function FO(ss, Cs) {
      const ts = ss.map((ss => {
        let {
          meta: Cs
        } = ss;
        return Cs.pricePerItem
      }));
      return "min" === Cs ? Math.min(...ts) : Math.max(...ts)
    }
    var BO = ts(8504);
    const bO = (0, ks.memo)((function(ss) {
      var Cs;
      const {
        t: ts
      } = (0, zs.F)(), ks = null === ss.seller, os = ss.quantity * ss.pricePerItem;
      return (0, Ds.jsxs)("div", {
        className: ss.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Ds.jsx)(YP, {
          item: ss.item,
          amount: ss.quantity,
          size: ss.grid ? "big" : "normal",
          tier: ss.tier
        }), (0, Ds.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ds.jsx)("b", {
            children: (0, Ds.jsx)(LP.c, {
              text: null !== (Cs = ss.title) && void 0 !== Cs ? Cs : `${ss.quantity}x ${ss.item}`
            })
          }), (0, Ds.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Ds.jsx)("span", {
              children: ks ? ts("smpShop:you") : (0, Ds.jsx)(LP.c, {
                text: [{
                  entityName: ss.seller
                }]
              })
            }), (0, Ds.jsx)("span", {
              children: ts("smpShop:timeLeft", {
                time: DO(ss.expiresAt)
              })
            })]
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Ds.jsx)(dP, {
            amount: ss.pricePerItem
          }), (0, Ds.jsx)("small", {
            children: ts("smpShop:each")
          })]
        }), (0, Ds.jsx)(ps.c, {
          className: "SmpBuyButton",
          disabled: ks || !ss.canAfford && !ss.busy,
          loading: ss.busy,
          onClick: () => {
            ss.onBuy(ss.itemKey)
          },
          children: ks ? ts("smpShop:yours") : (0, Ds.jsx)(dP, {
            amount: os
          })
        })]
      })
    }));

    function cO(ss) {
      let {
        view: Cs,
        onChange: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return (0, Ds.jsx)(bE.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: ks("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Ds.jsx)(Os.c, {
            name: "list"
          }),
          ariaLabel: ks("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Ds.jsx)(Os.c, {
            name: "grid-2"
          }),
          ariaLabel: ks("smpShop:gridView")
        }],
        value: Cs,
        onChange: ts
      })
    }

    function KO(ss) {
      let {
        entries: Cs,
        view: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)(), os = AO(), Es = "grid" === ts;
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [!Es && (0, Ds.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Ds.jsx)("span", {}), (0, Ds.jsx)("span", {
            children: ks("smpShop:columnItem")
          }), (0, Ds.jsx)("span", {
            children: ks("smpShop:columnPriceEach")
          }), (0, Ds.jsx)("span", {
            children: ks("smpShop:columnTotal")
          })]
        }), (0, Ds.jsx)(SO.b, {
          lazyLoadedClassName: Es ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: pO,
          observerUpdateDeps: [Cs.length],
          children: Cs.map((ss => {
            var Cs, ts;
            let {
              key: ks,
              item: Ps,
              meta: Os
            } = ss;
            const zs = Os.quantity * Os.pricePerItem;
            return (0, Ds.jsx)(bO, {
              itemKey: ks,
              item: Os.item,
              title: Ps.customTitle,
              quantity: Os.quantity,
              pricePerItem: Os.pricePerItem,
              seller: Os.seller,
              expiresAt: Os.expiresAt,
              tier: null !== (Cs = null === (ts = Ps.enchant) || void 0 === ts ? void 0 : ts.tier) && void 0 !== Cs ? Cs : null,
              busy: os.isPending(ks) || null !== Os.seller && !1 === Ps.canBuy,
              canAfford: os.canAfford(Ps, zs),
              grid: Es,
              onBuy: os.act
            }, ks)
          }))
        }, ts)]
      })
    }
    const RO = [1, 10, 100],
      LO = [1, 10, 100, 999];

    function gO(ss) {
      var Cs, ts, os, Es, hs, xs, qs, fs, Hs, Ts;
      const {
        t: Ms
      } = (0, zs.F)(), ws = AO(), {
        creator: Xs,
        mode: As
      } = ss, [Ss, us] = (0, ks.useState)(null !== (Cs = null === Xs || void 0 === Xs ? void 0 : Xs.meta.item) && void 0 !== Cs ? Cs : null), [ns, vs] = (0, ks.useState)(1), [Vs, Gs] = (0, ks.useState)(0), [as, Fs] = (0, ks.useState)(""), [Bs, bs] = (0, ks.useState)(0), cs = (0, ks.useRef)(Ss), Ks = (0, ks.useRef)(!1), [Rs, Ls] = (0, ks.useState)(!1), gs = null !== (ts = null === Xs || void 0 === Xs ? void 0 : Xs.meta.item) && void 0 !== ts ? ts : null, Us = null !== (os = null === Xs || void 0 === Xs ? void 0 : Xs.meta.owned) && void 0 !== os ? os : 0;
      (0, ks.useEffect)((() => {
        ss.searching || null === gs || gs === cs.current || (cs.current = gs, Ks.current = !1, us(gs), Gs(0), vs("list" === As ? Math.max(1, Us) : 1))
      }), [gs, ss.searching]);
      const ys = !!Xs && !!Ss && Xs.meta.item === Ss,
        Ws = ys ? Xs.meta.owned : null !== (Es = null === (hs = ss.inventory) || void 0 === hs || null === (xs = hs.find((ss => ss.item === Ss))) || void 0 === xs ? void 0 : xs.quantity) && void 0 !== Es ? Es : 0,
        is = "list" === As ? Math.max(1, Ws) : 45954,
        rs = null !== (qs = ss.prices[0]) && void 0 !== qs ? qs : null,
        Zs = ss.prices.length ? Math.round(ss.prices.reduce(((ss, Cs) => ss + Cs), 0) / ss.prices.length) : null,
        Qs = null === (fs = ss.inventory) || void 0 === fs || null === (Hs = fs.find((ss => ss.item === Ss))) || void 0 === Hs ? void 0 : Hs.sellPrice;
      (0, ks.useEffect)((() => {
        var ss;
        ys && (vs((ss => "list" === As ? Math.min(Math.max(1, ss), Math.max(1, Ws)) : ss)), Ks.current || Gs(null !== (ss = null !== rs && void 0 !== rs ? rs : Zs) && void 0 !== ss ? ss : Math.max(1, null !== Qs && void 0 !== Qs ? Qs : 1)))
      }), [ys, Ws, Ss, rs, Zs]);
      const Is = ss => {
          Ks.current = !0, Gs(ss)
        },
        Ys = Cs => {
          var ts, ks, os;
          cs.current = Cs, Ks.current = !1, Ls(!1), Fs(""), bs((ss => ss + 1)), us(Cs), Gs(0), vs("list" === As && null !== (ts = null === (ks = ss.inventory) || void 0 === ks || null === (os = ks.find((ss => ss.item === Cs))) || void 0 === os ? void 0 : os.quantity) && void 0 !== ts ? ts : 1), (null === Xs || void 0 === Xs ? void 0 : Xs.meta.item) !== Cs && ss.onPickItem(Cs)
        },
        ds = ns * Vs,
        es = "list" === As && null !== Xs && void 0 !== Xs && Xs.meta.fee ? function(ss, Cs) {
          const ts = Math.max(0, Cs - ss.taxFreeAllowance);
          return Math.ceil(Math.round(ts * ss.rate * 1e6) / 1e6)
        }(Xs.meta.fee, ds) : 0,
        Ns = !!Xs && ws.isPending(Xs.key),
        ms = ys && !ss.searching && ns >= 1 && Vs >= 1 && ("order" === As || Ws >= ns) && !Ns,
        sC = !!Ss && !ys && !ss.searching && ns >= 1 && Vs >= 1,
        CC = () => {
          ms ? ws.act(Xs.key, `${ns}|${Vs}`) : sC && (ss.onPickItem(Ss), Ls(!0))
        };
      (0, ks.useEffect)((() => {
        Rs && ys && !ss.searching && (Ls(!1), CC())
      }), [Rs, ys, ss.searching]);
      const tC = !!Ss && !ys && (ss.searching || Rs),
        kC = Ss ? TO(ss.names, Ss) : "",
        oC = (0, ks.useMemo)((() => HO(ss.catalogue, as).slice(0, 8)), [ss.catalogue, as]),
        EC = ("list" === As ? RO.filter((ss => ss < Ws)) : LO).map((ss => ({
          value: ss,
          label: String(ss)
        })));
      "list" === As && Ws > 0 && EC.push({
        value: Ws,
        label: Ms("smpShop:all", {
          count: Ws
        })
      });
      const PC = [];
      return null !== rs && (rs > 1 && PC.push({
        value: rs - 1,
        label: Ms("smpShop:undercut", {
          price: JP(rs - 1)
        })
      }), PC.push({
        value: rs,
        label: Ms("smpShop:lowest", {
          price: JP(rs)
        })
      })), null !== Zs && Zs !== rs && PC.push({
        value: Zs,
        label: Ms("smpShop:average", {
          price: JP(Zs)
        })
      }), (0, Ds.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Ds.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Ds.jsx)("b", {
            children: Ms("list" === As ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Ds.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Ms("smpShop:close"),
            onClick: ss.onClose,
            children: (0, Ds.jsx)(Os.c, {
              name: "xmark"
            })
          })]
        }), "list" === As && (0, Ds.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Ts = ss.inventory) && void 0 !== Ts && Ts.length ? ss.inventory.map((ss => {
            let {
              item: Cs,
              quantity: ts
            } = ss;
            return (0, Ds.jsx)("button", {
              type: "button",
              title: Cs,
              className: Ps()("SmpPickerSlot", {
                SmpPickerSlotOn: Cs === Ss
              }),
              onClick: () => {
                Ys(Cs)
              },
              children: (0, Ds.jsx)(YP, {
                item: Cs,
                amount: ts
              })
            }, Cs)
          })) : (0, Ds.jsx)("span", {
            className: "SmpMuted",
            children: Ms("smpShop:nothingToList")
          })
        }), ("list" === As || !Ss) && (0, Ds.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Ds.jsx)(ls.c, {
            className: "SmpSearchInput",
            placeholderText: Ms("list" === As ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: as,
            onValueChange: Fs,
            blurOnEnter: !0,
            onEnter: () => {
              oC[0] && Ys(oC[0].name)
            }
          }, Bs), oC.length > 0 && (0, Ds.jsx)("div", {
            className: "SmpPicker",
            children: oC.map((ss => {
              let {
                name: Cs
              } = ss;
              return (0, Ds.jsx)("button", {
                type: "button",
                title: Cs,
                className: Ps()("SmpPickerSlot", {
                  SmpPickerSlotOn: Cs === Ss
                }),
                onClick: () => {
                  Ys(Cs)
                },
                children: (0, Ds.jsx)(YP, {
                  item: Cs
                })
              }, Cs)
            }))
          })]
        }), Ss && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsxs)("div", {
            className: "SmpPickedName",
            children: [kC, tC && (0, Ds.jsx)(sO, {})]
          }), (0, Ds.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Ds.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ds.jsxs)("span", {
                children: [Ms("smpShop:quantity"), "list" === As && ys && (0, Ds.jsx)("small", {
                  children: Ms("smpShop:youHave", {
                    count: Ws
                  })
                })]
              }), (0, Ds.jsx)(CO, {
                value: ns,
                onChange: vs,
                max: is,
                label: Ms("smpShop:quantity")
              }), (0, Ds.jsx)(jP, {
                options: EC,
                value: ns,
                onChange: vs,
                ariaLabel: Ms("smpShop:quantity")
              })]
            }), (0, Ds.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ds.jsx)("span", {
                children: Ms("smpShop:pricePerItem")
              }), (0, Ds.jsx)(CO, {
                value: Math.max(1, Vs),
                onChange: Is,
                max: 9999999,
                step: tO,
                label: Ms("smpShop:pricePerItem")
              }), (0, Ds.jsx)(jP, {
                options: PC,
                value: Vs,
                onChange: Is,
                ariaLabel: Ms("smpShop:pricePerItem")
              })]
            })]
          }), "list" === As && (0, Ds.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Ds.jsxs)("span", {
              children: [Ms("smpShop:youGet"), " ", (0, Ds.jsx)(dP, {
                amount: Math.max(0, ds - es),
                exact: !0
              })]
            }), (0, Ds.jsx)("small", {
              children: es > 0 ? Ms("smpShop:listingFee", {
                fee: es.toLocaleString("en-US")
              }) : Ms("smpShop:listingRules")
            })]
          }), (0, Ds.jsx)(ps.o, {
            className: "SmpSubmit",
            disabled: !ms && !sC && !Ns,
            loading: Ns || tC || ys && ss.searching,
            onClick: CC,
            children: "list" === As ? Ms("smpShop:listButton", {
              count: ns,
              item: kC
            }) : (0, Ds.jsxs)(Ds.Fragment, {
              children: [Ms("smpShop:orderButton", {
                count: ns,
                item: kC
              }), " ", Vs >= 1 && (0, Ds.jsx)(dP, {
                amount: ds
              })]
            })
          })]
        })]
      })
    }

    function UO() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), ts = AO(), os = null === (ss = ts.shopInfo[ts.categoryKey]) || void 0 === ss ? void 0 : ss.items, Es = hO(os, "search"), Ps = hO(os, "creator"), Os = zO(os, "enchantedCreator"), hs = zO(os, "listing"), xs = hO(os, "empty"), qs = vO(Es, hs.length > 0 || null !== xs), {
        searched: fs,
        shown: Hs,
        loading: Ts
      } = qs, [Ms, ws] = (0, ks.useState)(!1), [Xs, As] = function() {
        const [ss, Cs] = (0, BO.e)("smpMarketView", "list");
        return ["grid" === ss ? "grid" : "list", Cs]
      }(), Ss = "grid" === Xs, us = (0, ks.useMemo)((() => hs.filter((ss => {
        let {
          meta: Cs
        } = ss;
        return null !== Cs.seller && Cs.item === fs
      })).map((ss => {
        let {
          meta: Cs
        } = ss;
        return Cs.pricePerItem
      })).sort(((ss, Cs) => ss - Cs))), [hs, fs]), ns = (0, ks.useMemo)((() => {
        const ss = new Set(qs.catalogue.map((ss => {
          let {
            name: Cs
          } = ss;
          return Cs
        })));
        return function(ss) {
          for (const Cs in ss)
            if ("sell" === ss[Cs].smp) return zO(ss[Cs].items, "sell").filter((ss => {
              let {
                item: Cs
              } = ss;
              return !Cs.enchant
            })).map((ss => {
              let {
                meta: Cs
              } = ss;
              return {
                item: Cs.item,
                quantity: Cs.quantity,
                sellPrice: Cs.pricePerItem
              }
            }));
          return []
        }(ts.shopInfo).filter((Cs => {
          let {
            item: ts
          } = Cs;
          return ss.has(ts)
        }))
      }), [ts.shopInfo, qs.catalogue]);
      return (0, Ds.jsx)(aO, {
        browser: qs,
        className: "SmpMarketTab",
        recentLabel: Cs("smpShop:recentlyListed"),
        action: (0, Ds.jsx)(ps.o, {
          className: "SmpSellButton",
          onClick: () => {
            ws((ss => !ss))
          },
          children: Cs("smpShop:sell")
        }),
        above: Ms && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(gO, {
            mode: "list",
            creator: Ps,
            inventory: ns,
            catalogue: qs.catalogue,
            names: qs.names,
            searching: Ts,
            prices: us,
            onPickItem: qs.searchFor,
            onClose: () => {
              ws(!1)
            }
          }), Os.length > 0 && (0, Ds.jsx)(yO, {
            entries: Os
          })]
        }),
        listControls: (0, Ds.jsx)(cO, {
          view: Xs,
          onChange: As
        }),
        summary: Hs && (hs.length > 0 ? Cs(1 === hs.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: hs.length,
          price: JP(FO(hs, "min"))
        }) : Cs("smpShop:noOneSelling", {
          item: TO(qs.names, Hs)
        })),
        list: Ts ? (0, Ds.jsx)(eP, {
          grid: Ss
        }) : hs.length > 0 ? (0, Ds.jsx)(KO, {
          entries: hs,
          view: Xs
        }) : xs ? (0, Ds.jsx)(mP, {
          entry: xs
        }) : (0, Ds.jsx)(eP, {
          count: 3,
          grid: Ss
        })
      })
    }

    function yO(ss) {
      let {
        entries: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), os = AO(), [Es, Ps] = (0, ks.useState)({});
      return (0, Ds.jsx)("div", {
        className: "SmpList",
        children: Cs.map((ss => {
          var Cs, ks, Os;
          let {
            key: zs,
            item: hs,
            meta: xs
          } = ss;
          const qs = null !== (Cs = Es[zs]) && void 0 !== Cs ? Cs : 1;
          return (0, Ds.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Ds.jsx)(YP, {
              item: xs.item,
              amount: xs.quantity,
              tier: null !== (ks = null === (Os = hs.enchant) || void 0 === Os ? void 0 : Os.tier) && void 0 !== ks ? ks : null
            }), (0, Ds.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Ds.jsx)("b", {
                children: (0, Ds.jsx)(LP.c, {
                  text: hs.customTitle
                })
              }), (0, Ds.jsx)("small", {
                children: ts("smpShop:enchantedListing")
              })]
            }), (0, Ds.jsx)(CO, {
              value: qs,
              onChange: ss => {
                Ps({
                  ...Es,
                  [zs]: ss
                })
              },
              max: 9999999,
              step: tO,
              label: ts("smpShop:pricePerItem")
            }), (0, Ds.jsxs)(ps.o, {
              loading: os.isPending(zs),
              onClick: () => {
                os.act(zs, String(qs))
              },
              children: [ts("smpShop:list"), " ", (0, Ds.jsx)(dP, {
                amount: qs
              })]
            })]
          }, zs)
        }))
      })
    }
    const WO = (0, ks.memo)((function(ss) {
      let {
        itemKey: Cs,
        item: ts,
        quantity: ks,
        pricePerItem: os,
        tier: Es,
        selected: Os,
        onSelect: zs
      } = ss;
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: Ps()("SmpInventorySlot", {
          SmpInventorySlotOn: Os
        }),
        title: ts,
        onClick: () => {
          zs(Cs)
        },
        children: [(0, Ds.jsx)(YP, {
          item: ts,
          amount: ks,
          tier: Es
        }), (0, Ds.jsx)(dP, {
          amount: os
        })]
      })
    }));

    function iO() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), ts = AO(), os = null === (ss = ts.shopInfo[ts.categoryKey]) || void 0 === ss ? void 0 : ss.items, Es = zO(os, "sell"), Os = hO(os, "empty"), [hs, ps] = (0, ks.useState)(null), [xs, qs] = (0, ks.useState)({}), fs = Es.find((ss => {
        let {
          key: Cs
        } = ss;
        return Cs === hs
      }));
      return 0 === Es.length ? (0, Ds.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ds.jsx)(NP, {
          title: Os ? (0, Ds.jsx)(LP.c, {
            text: Os.item.customTitle
          }) : Cs("smpShop:nothingToSell"),
          children: Os && (0, Ds.jsx)(LP.c, {
            text: Os.item.description
          })
        })
      }) : (0, Ds.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Ds.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Es.map((ss => {
            var Cs, ts;
            let {
              key: ks,
              item: os,
              meta: Es
            } = ss;
            return (0, Ds.jsx)(WO, {
              itemKey: ks,
              item: Es.item,
              quantity: Es.quantity,
              pricePerItem: Es.pricePerItem,
              tier: null !== (Cs = null === (ts = os.enchant) || void 0 === ts ? void 0 : ts.tier) && void 0 !== Cs ? Cs : null,
              selected: ks === hs,
              onSelect: ps
            }, ks)
          }))
        }), (0, Ds.jsx)("div", {
          className: Ps()("SmpSellBar", {
            SmpSellBarIdle: !fs
          }),
          children: fs ? (0, Ds.jsx)(rO, {
            entry: fs,
            choice: MO(fs.item, xs[fs.key]),
            onChoose: ss => {
              qs({
                ...xs,
                [fs.key]: ss
              })
            }
          }) : (0, Ds.jsx)("span", {
            className: "SmpMuted",
            children: Cs("smpShop:tapToSell")
          })
        })]
      })
    }

    function rO(ss) {
      var Cs, ts, ks, os;
      let {
        entry: Es,
        choice: Ps,
        onChoose: Os
      } = ss;
      const {
        t: hs
      } = (0, zs.F)(), xs = AO(), {
        key: qs,
        item: fs,
        meta: Hs
      } = Es, Ts = qO("dropdown" === (null === (Cs = fs.userInput) || void 0 === Cs ? void 0 : Cs.type) ? fs.userInput.dropdownOptions : []), Ms = null === Ps ? 0 : -(0, aP.d)(fs, Ps);
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)(YP, {
          item: Hs.item,
          amount: Hs.quantity,
          tier: null !== (ts = null === (ks = fs.enchant) || void 0 === ks ? void 0 : ks.tier) && void 0 !== ts ? ts : null
        }), (0, Ds.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ds.jsx)("b", {
            children: (0, Ds.jsx)(LP.c, {
              text: null !== (os = fs.customTitle) && void 0 !== os ? os : Hs.item
            })
          }), (0, Ds.jsx)("small", {
            children: hs("smpShop:sellEach", {
              count: Hs.quantity
            })
          })]
        }), (0, Ds.jsx)(jP, {
          options: Ts.map((ss => {
            let {
              label: Cs,
              quantity: ts,
              isAll: ks
            } = ss;
            return {
              value: Cs,
              label: ks ? hs("smpShop:all", {
                count: ts
              }) : String(ts)
            }
          })),
          value: Ps,
          onChange: Os,
          ariaLabel: hs("smpShop:quantity")
        }), (0, Ds.jsxs)(ps.o, {
          loading: xs.isPending(qs),
          disabled: null === Ps,
          onClick: () => {
            xs.act(qs, Ps)
          },
          children: [hs("smpShop:sellButton"), " ", (0, Ds.jsx)(dP, {
            amount: Ms
          })]
        })]
      })
    }
    var ZO = ts(3542),
      QO = ts(2500),
      JO = ts(2438),
      IO = ts(3426);

    function YO(ss) {
      let {
        count: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), ks = (0, ws.b)().userContext.getPlayerRanks().includes(Ys.g.rank), os = (0, JO.c)(), Es = ks ? ZO.j : ZO.f;
      return (0, Ds.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [ts(Cs > Es ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Cs,
          limit: Es
        }), !ks && os && (0, Ds.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, IO.s)("smpListings", "hyperLimit")
          },
          children: [(0, Ds.jsx)(QO.c, {}), " ", ts("smpShop:hyperRankUpTo", {
            count: ZO.j
          })]
        })]
      })
    }

    function dO() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), ts = AO(), ks = null === (ss = ts.shopInfo[ts.categoryKey]) || void 0 === ss ? void 0 : ss.items, os = zO(ks, "collect"), Es = zO(ks, "myListing"), Ps = (ss, Cs) => ts.isPending(ss) || !1 === Cs.canBuy;
      return (0, Ds.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Ds.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Cs("smpShop:readyToCollect")
        }), os.length > 0 ? (0, Ds.jsx)("div", {
          className: "SmpList",
          children: os.map((ss => {
            var ks, os;
            let {
              key: Es,
              item: Os,
              meta: zs
            } = ss;
            return (0, Ds.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ds.jsx)(YP, {
                item: "sold" === zs.type ? "Gold Coin" : zs.item,
                amount: "sold" === zs.type ? 0 : zs.quantity,
                tier: null !== (ks = null === (os = Os.enchant) || void 0 === os ? void 0 : os.tier) && void 0 !== ks ? ks : null
              }), (0, Ds.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ds.jsx)("b", {
                  children: (0, Ds.jsx)(LP.c, {
                    text: Os.customTitle
                  })
                }), (0, Ds.jsx)("small", {
                  children: (0, Ds.jsx)(LP.c, {
                    text: Os.description
                  })
                })]
              }), (0, Ds.jsx)(ps.h, {
                loading: Ps(Es, Os),
                onClick: () => {
                  ts.act(Es)
                },
                children: Cs("smpShop:collect")
              })]
            }, Es)
          }))
        }) : (0, Ds.jsx)(NP, {
          title: Cs("smpShop:nothingToCollect"),
          children: Cs("smpShop:nothingToCollectHint")
        }), (0, Ds.jsx)(YO, {
          count: Es.length
        }), Es.length > 0 ? (0, Ds.jsx)("div", {
          className: "SmpList",
          children: Es.map((ss => {
            var ks, os;
            let {
              key: Es,
              item: Os,
              meta: zs
            } = ss;
            return (0, Ds.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ds.jsx)(YP, {
                item: zs.item,
                amount: zs.quantity,
                tier: null !== (ks = null === (os = Os.enchant) || void 0 === os ? void 0 : os.tier) && void 0 !== ks ? ks : null
              }), (0, Ds.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ds.jsx)("b", {
                  children: (0, Ds.jsx)(LP.c, {
                    text: Os.customTitle
                  })
                }), (0, Ds.jsx)("small", {
                  children: Cs("smpShop:timeLeft", {
                    time: DO(zs.expiresAt)
                  })
                })]
              }), (0, Ds.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Ds.jsx)(dP, {
                  amount: zs.pricePerItem
                }), (0, Ds.jsx)("small", {
                  children: Cs("smpShop:each")
                })]
              }), (0, Ds.jsx)(ps.H, {
                loading: Ps(Es, Os),
                onClick: () => {
                  ts.act(Es)
                },
                children: Cs("smpShop:cancel")
              })]
            }, Es)
          }))
        }) : (0, Ds.jsx)(NP, {
          title: Cs("smpShop:noActiveListings"),
          children: Cs("smpShop:noActiveListingsHint")
        })]
      })
    }

    function eO(ss) {
      let {
        done: Cs,
        of: ts
      } = ss;
      return (0, Ds.jsx)("span", {
        className: "SmpProgress",
        children: (0, Ds.jsx)("i", {
          style: {
            width: `${Math.min(100,Cs/Math.max(1,ts)*100)}%`
          }
        })
      })
    }

    function NO(ss) {
      var Cs, ts, ks;
      let {
        entry: os,
        choice: Es,
        onChoose: Ps
      } = ss;
      const {
        t: Os
      } = (0, zs.F)(), hs = AO(), {
        key: xs,
        item: qs,
        meta: fs
      } = os, Hs = "dropdown" === (null === (Cs = qs.userInput) || void 0 === Cs ? void 0 : Cs.type) ? qs.userInput.dropdownOptions : [], Ts = !0 === fs.processing, Ms = null !== fs.creator && (fs.owned > 0 || Ts), ws = Ms && fs.owned > 0 ? qO(Hs) : [], Xs = null === Es ? 0 : null !== (ts = null === (ks = ws.find((ss => ss.label === Es))) || void 0 === ks ? void 0 : ks.quantity) && void 0 !== ts ? ts : 0;
      return (0, Ds.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Ds.jsx)(YP, {
          item: fs.item
        }), (0, Ds.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ds.jsx)("b", {
            children: (0, Ds.jsx)(LP.c, {
              text: qs.customTitle
            })
          }), (0, Ds.jsxs)("small", {
            children: [(0, Ds.jsx)(dP, {
              amount: fs.pricePerItem
            }), " ", Os("smpShop:each"), " \xb7", " ", null === fs.creator ? Os("smpShop:you") : (0, Ds.jsx)(LP.c, {
              text: [{
                entityName: fs.creator
              }]
            })]
          }), (0, Ds.jsx)(eO, {
            done: fs.delivered,
            of: fs.wanted
          })]
        }), Ms ? (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(jP, {
            options: ws.map((ss => {
              let {
                label: Cs,
                quantity: ts,
                isAll: ks
              } = ss;
              return {
                value: Cs,
                label: ks ? Os("smpShop:max", {
                  count: ts
                }) : String(ts)
              }
            })),
            value: Es,
            onChange: Ps,
            ariaLabel: Os("smpShop:quantity")
          }), (0, Ds.jsxs)(ps.o, {
            loading: hs.isPending(xs) || Ts,
            disabled: null === Es,
            onClick: () => {
              hs.act(xs, Es)
            },
            children: [Os("smpShop:deliver"), " ", (0, Ds.jsx)(dP, {
              amount: Xs * fs.pricePerItem
            })]
          })]
        }) : (0, Ds.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === fs.creator ? Os("smpShop:yourOrder") : Os("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function mO() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), ts = AO(), os = null === (ss = ts.shopInfo[ts.categoryKey]) || void 0 === ss ? void 0 : ss.items, Es = hO(os, "search"), Ps = hO(os, "creator"), Os = zO(os, "order"), hs = hO(os, "empty"), xs = vO(Es, Os.length > 0 || null !== hs), [qs, fs] = (0, ks.useState)(!1), [Hs, Ts] = (0, ks.useState)({});
      return (0, Ds.jsx)(aO, {
        browser: xs,
        recentLabel: Cs("smpShop:recentOrders"),
        action: (0, Ds.jsx)(ps.o, {
          onClick: () => {
            fs((ss => !ss))
          },
          children: Cs("smpShop:createOrder")
        }),
        above: qs && (0, Ds.jsx)(gO, {
          mode: "order",
          creator: Ps,
          catalogue: xs.catalogue,
          names: xs.names,
          searching: xs.loading,
          prices: [],
          onPickItem: xs.searchFor,
          onClose: () => {
            fs(!1)
          }
        }),
        onBack: () => {
          fs(!1)
        },
        summary: Os.length > 0 && Cs(1 === Os.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Os.length,
          price: JP(FO(Os, "max"))
        }),
        list: xs.loading ? (0, Ds.jsx)(eP, {}) : Os.length > 0 ? (0, Ds.jsx)(SO.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: pO,
          observerUpdateDeps: [Os.length],
          children: Os.map((ss => (0, Ds.jsx)(NO, {
            entry: ss,
            choice: MO(ss.item, Hs[ss.key]),
            onChoose: Cs => {
              Ts({
                ...Hs,
                [ss.key]: Cs
              })
            }
          }, ss.key)))
        }) : hs ? (0, Ds.jsx)(mP, {
          entry: hs
        }) : (0, Ds.jsx)(eP, {
          count: 3
        })
      })
    }

    function jO() {
      var ss;
      const {
        t: Cs
      } = (0, zs.F)(), ts = AO(), ks = zO(null === (ss = ts.shopInfo[ts.categoryKey]) || void 0 === ss ? void 0 : ss.items, "myOrder");
      return 0 === ks.length ? (0, Ds.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ds.jsx)(NP, {
          title: Cs("smpShop:noOrders"),
          children: Cs("smpShop:noOrdersHint")
        })
      }) : (0, Ds.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ds.jsx)("div", {
          className: "SmpList",
          children: ks.map((ss => {
            let {
              key: ks,
              item: os,
              meta: Es
            } = ss;
            const Ps = ts.isPending(ks) || !1 === os.canBuy;
            return (0, Ds.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ds.jsx)(YP, {
                item: Es.item,
                amount: Es.collectable
              }), (0, Ds.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ds.jsx)("b", {
                  children: (0, Ds.jsx)(LP.c, {
                    text: os.customTitle
                  })
                }), (0, Ds.jsxs)("small", {
                  children: [(0, Ds.jsx)(dP, {
                    amount: Es.pricePerItem
                  }), " ", Cs("smpShop:each"), Es.collectable > 0 && ` \xb7 ${Cs("smpShop:readyCount",{count:Es.collectable})}`]
                }), (0, Ds.jsx)(eO, {
                  done: Es.delivered,
                  of: Es.wanted
                })]
              }), Es.collectable > 0 ? (0, Ds.jsx)(ps.h, {
                loading: Ps,
                onClick: () => {
                  ts.act(ks)
                },
                children: Cs("smpShop:collectCount", {
                  count: Es.collectable
                })
              }) : (0, Ds.jsx)(ps.H, {
                loading: Ps,
                onClick: () => {
                  ts.act(ks)
                },
                children: Cs("smpShop:cancel")
              })]
            }, ks)
          }))
        })
      })
    }
    const sz = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Cz = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function tz(ss, Cs) {
      let ts = !1;
      const ks = {};
      for (const os in ss) Cs(os, ss[os]) ? ks[os] = ss[os] : ts = !0;
      return ts ? ks : ss
    }

    function kz(ss) {
      var Cs, ts, os, Es;
      const {
        show: hs,
        shopInfo: ps,
        selectedCategoryKey: xs
      } = ss, {
        t: qs
      } = (0, zs.F)(), fs = null !== xs && void 0 !== xs ? xs : "", Hs = OO(ps, fs), Ts = null === (Cs = ps[fs]) || void 0 === Cs ? void 0 : Cs.items, Ms = null !== Hs, [ws, Xs] = (0, ks.useState)({}), [As, Ss] = (0, ks.useState)([]), [us, ns] = (0, ks.useState)(!1), [vs, ls] = (0, ks.useState)(null), [, Vs] = (0, ks.useState)(0), Gs = (0, ks.useRef)(0), as = (0, ks.useRef)({}), Fs = (0, ks.useRef)({
        items: Ts,
        pending: ws,
        shopInfo: ps,
        active: Ms,
        show: hs,
        canAfford: ss.canAfford,
        buy: ss.buy
      });
      Fs.current = {
        items: Ts,
        pending: ws,
        shopInfo: ps,
        active: Ms,
        show: hs,
        canAfford: ss.canAfford,
        buy: ss.buy
      };
      const Bs = (0, ks.useCallback)((ss => {
        Gs.current++;
        const Cs = Gs.current;
        Ss((ts => [{
          id: Cs,
          text: ss
        }, ...ts].slice(0, 8))), ls(Cs)
      }), []);
      (0, ks.useEffect)((() => {
        if (null === vs) return;
        const ss = setTimeout((() => {
          ls(null)
        }), ZP.b);
        return () => {
          clearTimeout(ss)
        }
      }), [vs]), (0, ks.useEffect)((() => {
        const Cs = ss.message;
        if (!Cs) return;
        const {
          shopInfo: ts,
          active: ks,
          items: os
        } = Fs.current, Es = null !== Cs.categoryKey ? null !== OO(ts, Cs.categoryKey) : ks;
        (Es || ks) && Bs(Cs.text), Es && Xs((ss => tz(ss, (ss => {
          var Cs, ts;
          return !sz.has(null === os || void 0 === os || null === (Cs = os[ss]) || void 0 === Cs || null === (ts = Cs.smp) || void 0 === ts ? void 0 : ts.kind)
        }))))
      }), [ss.message, Bs]), (0, ks.useEffect)((() => {
        Xs((ss => tz(ss, ((ss, Cs) => wO(null === Ts || void 0 === Ts ? void 0 : Ts[ss]) === Cs.snapshot))))
      }), [ps, Ts]);
      const bs = Object.keys(ws).length > 0;
      (0, ks.useEffect)((() => {
        if (!bs) return;
        const ss = setInterval((() => {
          const {
            pending: ss,
            items: Cs,
            show: ts
          } = Fs.current;
          if (!ts) return;
          Vs((ss => ss + 1));
          const ks = Date.now(),
            os = Object.keys(ss).filter((ts => ks - ss[ts].at >= 12e3 && wO(null === Cs || void 0 === Cs ? void 0 : Cs[ts]) === ss[ts].snapshot));
          if (0 === os.length) return;
          const Es = os.some((ts => {
            var ks, os;
            return "search" !== (null === Cs || void 0 === Cs || null === (ks = Cs[ts]) || void 0 === ks || null === (os = ks.smp) || void 0 === os ? void 0 : os.kind) || ss[ts].resend
          }));
          for (const Ps of os) as.current[Ps] = ks;
          Xs((ss => tz(ss, (ss => !os.includes(ss))))), Es && Bs(qs("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ss)
        }
      }), [bs]), (0, ks.useEffect)((() => {
        Xs({})
      }), [fs]), (0, ks.useEffect)((() => {
        hs || ns(!1)
      }), [hs]);
      const cs = (0, ks.useCallback)((function(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: ks,
            pending: os,
            canAfford: Es,
            buy: Ps
          } = Fs.current, Os = null === ks || void 0 === ks ? void 0 : ks[ss];
          if (!Os || ss in os || !1 === Os.canBuy) return !1;
          if (!Es(Os, (0, aP.d)(Os, Cs))) return !1;
          Ps(ss, Os, Cs);
          const zs = {
            snapshot: wO(Os),
            at: Date.now(),
            resend: ts
          };
          return Fs.current.pending = {
            ...Fs.current.pending,
            [ss]: zs
          }, Xs((Cs => ({
            ...Cs,
            [ss]: zs
          }))), !0
        }), []),
        Ks = (0, ks.useMemo)((() => ({
          shopInfo: ps,
          categoryKey: fs,
          canAfford: ss.canAfford,
          isPending: ss => ss in ws,
          gaveUpAt: ss => {
            var Cs;
            return null !== (Cs = as.current[ss]) && void 0 !== Cs ? Cs : 0
          },
          act: cs,
          notify: Bs
        })), [ps, fs, ss.canAfford, ws, cs, Bs]),
        Rs = Math.min(...Object.values(ws).map((ss => ss.at))),
        Ls = bs && Date.now() - Rs > 1500,
        gs = As.length > 1,
        Us = null !== (ts = null === (os = ps[fs]) || void 0 === os ? void 0 : os.customTitle) && void 0 !== ts ? ts : fs,
        ys = null === (Es = ps[fs]) || void 0 === Es ? void 0 : Es.description;
      let Ws = null;
      return "market" === Hs ? Ws = (0, Ds.jsx)(UO, {}) : "sell" === Hs ? Ws = (0, Ds.jsx)(iO, {}) : "collect" === Hs ? Ws = (0, Ds.jsx)(dO, {}) : "orders" === Hs ? Ws = (0, Ds.jsx)(mO, {}) : "myOrders" === Hs && (Ws = (0, Ds.jsx)(jO, {})), (0, Ds.jsx)(XO.Provider, {
        value: Ks,
        children: (0, Ds.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Ms,
          children: (0, Ds.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Ds.jsx)("header", {
              className: "SmpHeader",
              children: (0, Ds.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Ds.jsxs)("h2", {
                  children: [Hs && (0, Ds.jsx)(Os.c, {
                    name: Cz[Hs]
                  }), qs(Us)]
                }), ys && (0, Ds.jsx)("p", {
                  children: (0, Ds.jsx)(LP.c, {
                    text: ys
                  })
                })]
              })
            }), (0, Ds.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: hs && Ws
            }), (0, Ds.jsxs)("button", {
              type: "button",
              className: Ps()("SmpStatus", {
                SmpStatusWaiting: bs,
                SmpStatusFresh: !bs && null !== vs,
                SmpStatusHasHistory: gs
              }),
              "aria-live": "polite",
              "aria-expanded": gs ? us : void 0,
              onClick: () => {
                gs && ns((ss => !ss))
              },
              children: [bs ? (0, Ds.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Ds.jsx)(sO, {}), qs(Ls ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : As[0] ? (0, Ds.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Ds.jsx)(LP.c, {
                  text: As[0].text
                })
              }, As[0].id) : (0, Ds.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: qs("smpShop:ready")
              }), gs && (0, Ds.jsx)("small", {
                children: qs("smpShop:recentMessages", {
                  count: As.length
                })
              })]
            }), us && gs && (0, Ds.jsx)("div", {
              className: "SmpStatusHistory",
              children: As.map((ss => (0, Ds.jsx)("div", {
                children: (0, Ds.jsx)(LP.c, {
                  text: ss.text
                })
              }, ss.id)))
            })]
          })
        })
      })
    }
    var oz = ts(2380),
      Ez = ts(36550);
    const Pz = "\x1floadout";

    function Oz(ss) {
      const Cs = [];
      for (const ts in ss) {
        const ks = ss[ts].loadout;
        ks && Cs.push({
          categoryKey: ts,
          config: ks
        })
      }
      return Cs.sort(((ss, Cs) => zz(ss.config) - zz(Cs.config)))
    }

    function zz(ss) {
      return "gun" === ss.slot ? 0 : ss.tier
    }

    function hz(ss) {
      const Cs = [];
      for (const ts of (0, ZP.l)(ss)) ss[ts].loadout ? Cs.includes(Pz) || Cs.push(Pz) : Cs.push(ts);
      return Cs
    }

    function pz(ss, Cs) {
      const ts = [];
      for (const ks in ss) {
        const os = ss[ks].loadout;
        (null === os || void 0 === os ? void 0 : os.kind) === Cs && ts.push({
          key: ks,
          item: ss[ks],
          meta: os
        })
      }
      return ts.sort(((ss, Cs) => {
        const ts = Dz(ss.meta) - Dz(Cs.meta);
        return 0 !== ts ? ts : ss.meta.free !== Cs.meta.free ? ss.meta.free ? -1 : 1 : ss.key.localeCompare(Cs.key)
      }))
    }
    const xz = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Dz(ss) {
      return "gun" === ss.kind ? xz.indexOf(ss.gunClass) : 0
    }
    const qz = ["damage", "fireRate", "accuracy"];

    function fz(ss, Cs) {
      var ts, ks, os;
      const Es = Ez.e[ss];
      if (!Es) return null;
      const Ps = {
        ...Es,
        ...Cs
      };
      return {
        damage: Ps.damage * (null !== (ts = Ps.shotPelletCount) && void 0 !== ts ? ts : 1),
        fireRate: Hz(Ps.fireRate, null !== (ks = Ps.burstCount) && void 0 !== ks ? ks : 1, null !== (os = Ps.burstDelay) && void 0 !== os ? os : 0),
        accuracy: -(Ps.altInaccuracyStanding + Ps.altInaccuracyFromShot),
        clipSize: Ps.clipSize
      }
    }

    function Hz(ss, Cs, ts) {
      return 6e4 * Cs / (6e4 / ss + (Cs - 1) * ts)
    }

    function Tz(ss, Cs, ts, ks) {
      if ("accuracy" !== ss) return ts <= 0 ? 1 : Cs / ts;
      const os = Math.sqrt(-ks) - Math.sqrt(-ts);
      return os <= 0 ? 1 : 1 - (Math.sqrt(-Cs) - Math.sqrt(-ts)) / os * .94
    }

    function Mz(ss) {
      let {
        iconName: Cs
      } = ss;
      return us.gameBridge.lookup("isItemName", Cs) ? (0, Ds.jsx)(bP.c, {
        itemName: Cs,
        amount: 1
      }) : (0, Ds.jsx)(Os.c, {
        name: Cs,
        className: "2x"
      })
    }

    function wz(ss) {
      let {
        currency: Cs,
        className: ts,
        iconRef: ks
      } = ss;
      return (0, Ds.jsx)("span", {
        ref: ks,
        className: ts,
        style: {
          color: Cs.iconColour
        },
        children: (0, Ds.jsx)(Mz, {
          iconName: Cs.icon
        })
      })
    }
    const Xz = {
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

    function Az(ss) {
      let {
        entry: Cs,
        stats: ts,
        bars: ks,
        compared: os,
        buy: Es,
        canAfford: hs,
        currency: ps
      } = ss;
      const {
        t: xs
      } = (0, zs.F)(), {
        meta: qs
      } = Cs;
      return (0, Ds.jsxs)("div", {
        className: Ps()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: qs.equipped,
          LoadoutCardLocked: !qs.unlocked
        }),
        children: [!qs.unlocked && (0, Ds.jsx)(Os.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ds.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Ds.jsx)(bP.c, {
            itemName: qs.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Ds.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ds.jsx)("b", {
            children: Cs.key
          }), (0, Ds.jsxs)("small", {
            children: [xs(Xz[qs.gunClass]), ts && (0, Ds.jsxs)(Ds.Fragment, {
              children: [" \xb7 ", xs("loadoutShop:rounds", {
                count: ts.clipSize
              })]
            })]
          })]
        }), ts && ks && (0, Ds.jsx)("div", {
          className: "LoadoutStats",
          children: qz.map((ss => {
            const Cs = os ? function(ss, Cs) {
              const ts = Math.max(Math.abs(ss), Math.abs(Cs), 1);
              return Math.abs(ss - Cs) / ts < .05 ? null : ss > Cs ? "better" : "worse"
            }(ts[ss], os[ss]) : null;
            return (0, Ds.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Ds.jsx)("span", {
                children: xs(`loadoutShop:${ss}`)
              }), (0, Ds.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Ds.jsx)("i", {
                  className: Ps()({
                    LoadoutBarBetter: "better" === Cs,
                    LoadoutBarWorse: "worse" === Cs
                  }),
                  style: {
                    width: 100 * ks[ss] + "%"
                  }
                })
              })]
            }, ss)
          }))
        }), (0, Ds.jsx)(uz, {
          entry: Cs,
          buy: Es,
          canAfford: hs,
          currency: ps
        })]
      })
    }

    function Sz(ss) {
      let {
        entry: Cs,
        buy: ts,
        canAfford: ks,
        currency: os
      } = ss;
      const {
        meta: Es
      } = Cs;
      return (0, Ds.jsxs)("div", {
        className: Ps()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Es.equipped,
          LoadoutCardLocked: !Es.unlocked
        }),
        children: [!Es.unlocked && (0, Ds.jsx)(Os.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ds.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Ds.jsx)(Os.c, {
            name: Es.icon
          })
        }), (0, Ds.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ds.jsx)("b", {
            children: Cs.key
          }), (0, Ds.jsx)("small", {
            children: Es.description
          })]
        }), (0, Ds.jsx)(uz, {
          entry: Cs,
          buy: ts,
          canAfford: ks,
          currency: os
        })]
      })
    }

    function uz(ss) {
      let {
        entry: Cs,
        buy: ts,
        canAfford: ks,
        currency: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), {
        meta: hs,
        item: xs
      } = Cs, qs = () => {
        ts(Cs.key, xs)
      };
      return (0, Ds.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [hs.equipped && (0, Ds.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Ds.jsx)(Os.c, {
            name: "check"
          }), Es("loadoutShop:equipped")]
        }), hs.unlocked && !hs.equipped && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)("span", {
            className: "LoadoutCardState",
            children: hs.free ? Es("loadoutShop:free") : Es("loadoutShop:owned")
          }), (0, Ds.jsx)(ps.c, {
            className: "LoadoutCardButton",
            disabled: !ks,
            onClick: qs,
            children: Es("loadoutShop:equip")
          })]
        }), !hs.unlocked && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsxs)("span", {
            className: Ps()("LoadoutPrice", {
              LoadoutPriceShort: !ks
            }),
            children: [os && (0, Ds.jsx)(wz, {
              currency: os,
              className: "LoadoutPriceIcon"
            }), xs.cost]
          }), (0, Ds.jsx)(ps.h, {
            className: "LoadoutCardButton",
            disabled: !ks,
            onClick: qs,
            children: Es("loadoutShop:unlock")
          })]
        })]
      })
    }

    function nz(ss) {
      let {
        shopInfo: Cs,
        selectedCategoryKey: ts,
        selectCategory: os,
        buy: Es,
        canAfford: Ps,
        currencyAmounts: Os
      } = ss;
      const {
        t: hs
      } = (0, zs.F)(), ps = Oz(Cs), {
        loadout: xs,
        items: qs
      } = Cs[ts], fs = ss => Ps(ss, (0, aP.d)(ss, null)), Hs = {
        buy: (ss, Cs) => {
          fs(Cs) && Es(ss, Cs)
        },
        affordable: fs,
        currencyAmounts: Os
      };
      return (0, Ds.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Ds.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Ds.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Ds.jsx)("h2", {
              children: hs("loadoutShop:title")
            }), (0, Ds.jsx)("p", {
              children: hs("loadoutShop:subtitle")
            })]
          }), (0, Ds.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: ps.map((ss => {
              var Es, Ps;
              const {
                config: zs
              } = ss;
              return (0, Ds.jsxs)(ks.Fragment, {
                children: ["perk" === zs.slot && (0, Ds.jsx)(lz, {
                  points: zs.points,
                  reached: (null !== (Es = null === Os || void 0 === Os || null === (Ps = Os[zs.pointsCurrency]) || void 0 === Ps ? void 0 : Ps.amount) && void 0 !== Es ? Es : 0) >= zs.points
                }), (0, Ds.jsx)(Vz, {
                  slot: ss,
                  items: Cs[ss.categoryKey].items,
                  selected: ss.categoryKey === ts,
                  onClick: () => {
                    os(ss.categoryKey)
                  }
                })]
              }, ss.categoryKey)
            }))
          }), (0, Ds.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === xs || void 0 === xs ? void 0 : xs.slot) && (0, Ds.jsx)(az, {
              items: qs,
              ...Hs
            }), "perk" === (null === xs || void 0 === xs ? void 0 : xs.slot) && (0, Ds.jsxs)(Ds.Fragment, {
              children: [(0, Ds.jsx)("p", {
                className: "LoadoutPickerNote",
                children: hs("loadoutShop:tierPicker", {
                  tier: xs.tier,
                  points: xs.points
                })
              }), (0, Ds.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: pz(qs, "perk").map((ss => (0, Ds.jsx)(Sz, {
                  entry: ss,
                  buy: Hs.buy,
                  canAfford: fs(ss.item),
                  currency: vz(Os, ss.item)
                }, ss.key)))
              })]
            })]
          })]
        })
      })
    }

    function vz(ss, Cs) {
      return Cs.currency ? null === ss || void 0 === ss ? void 0 : ss[Cs.currency] : void 0
    }

    function lz(ss) {
      let {
        points: Cs,
        reached: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return (0, Ds.jsxs)("div", {
        className: Ps()("LoadoutStep", {
          LoadoutStepReached: ts
        }),
        title: ks("loadoutShop:pointsTooltip", {
          points: Cs
        }),
        children: [(0, Ds.jsx)(Os.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Ds.jsxs)("span", {
          children: [ts && (0, Ds.jsx)(Os.c, {
            name: "check"
          }), ks("loadoutShop:points", {
            points: Cs
          })]
        })]
      })
    }

    function Vz(ss) {
      let {
        slot: Cs,
        items: ts,
        selected: ks,
        onClick: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), {
        config: hs
      } = Cs, ps = "gun" === hs.slot ? Gz(pz(ts, "gun")) : Gz(pz(ts, "perk")), xs = "gun" === hs.slot ? Es("loadoutShop:gun") : Es("loadoutShop:tier", {
        tier: hs.tier
      });
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: Ps()("LoadoutSlot", {
          LoadoutSlotSelected: ks,
          LoadoutSlotEmpty: !ps
        }),
        "data-pad-tab": !0,
        "data-pad-selected": ks ? "true" : void 0,
        "aria-pressed": ks,
        onClick: os,
        children: [(0, Ds.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === ps || void 0 === ps ? void 0 : ps.meta.kind) && (0, Ds.jsx)(bP.c, {
            itemName: ps.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === ps || void 0 === ps ? void 0 : ps.meta.kind) && (0, Ds.jsx)(Os.c, {
            name: ps.meta.icon
          }), !ps && (0, Ds.jsx)(Os.c, {
            name: "plus"
          })]
        }), (0, Ds.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Ds.jsx)("small", {
            children: xs
          }), (0, Ds.jsx)("b", {
            children: ps ? ps.key : Es("gun" === hs.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Gz(ss) {
      var Cs;
      return null !== (Cs = ss.find((ss => ss.meta.equipped))) && void 0 !== Cs ? Cs : null
    }

    function az(ss) {
      let {
        items: Cs,
        buy: ts,
        affordable: ks,
        currencyAmounts: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), Ps = pz(Cs, "gun"), Os = Gz(Ps), hs = {};
      for (const {
          meta: zs
        }
        of Ps) {
        const ss = oz.e.get(`${zs.gun}GunStats`),
          Cs = fz(zs.gun, ss);
        Cs && (hs[zs.gun] = Cs)
      }
      const ps = function(ss) {
          const Cs = {},
            ts = {};
          for (const os of qz) {
            Cs[os] = -1 / 0, ts[os] = 1 / 0;
            for (const ks in ss) Cs[os] = Math.max(Cs[os], ss[ks][os]), ts[os] = Math.min(ts[os], ss[ks][os])
          }
          const ks = {};
          for (const os in ss) {
            ks[os] = {};
            for (const Es of qz) ks[os][Es] = Math.max(.06, Tz(Es, ss[os][Es], Cs[Es], ts[Es]))
          }
          return ks
        }(hs),
        xs = Os ? hs[Os.meta.gun] : void 0,
        [qs, fs] = Es("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [Os && (0, Ds.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [qs, (0, Ds.jsx)("b", {
            className: "LoadoutGold",
            children: Os.key
          }), fs]
        }), (0, Ds.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Ps.map((ss => (0, Ds.jsx)(Az, {
            entry: ss,
            stats: hs[ss.meta.gun],
            bars: ps[ss.meta.gun],
            compared: ss.meta.equipped ? void 0 : xs,
            buy: ts,
            canAfford: ks(ss.item),
            currency: vz(os, ss.item)
          }, ss.key)))
        })]
      })
    }
    var Fz = ts(2083);
    const Bz = (0, ks.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var bz = ts(5336),
      cz = ts(36558);

    function Kz(ss, Cs, ts) {
      const ks = ss.filter((ss => ss !== Cs));
      return ks.splice(ts, 0, Cs), ks
    }

    function Rz(ss, Cs) {
      return ss.length === Cs.length && ss.every(((ss, ts) => ss === Cs[ts]))
    }
    var Lz = ts(36568);

    function gz(ss) {
      let {
        count: Cs,
        max: ts,
        canReset: os,
        onReset: Es,
        onDone: hs
      } = ss;
      const {
        t: ps
      } = (0, zs.F)(), [xs, qs] = (0, ks.useState)(!1);
      return (0, ks.useEffect)((() => {
        if (!xs) return;
        const ss = window.setTimeout((() => {
          qs(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ss)
        }
      }), [xs]), (0, Ds.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Ds.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: ps("bedwarsShop:editing")
        }), (0, Ds.jsxs)("span", {
          className: Ps()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Cs >= ts
          }),
          title: ps("bedwarsShop:pinnedCount", {
            pinned: Cs,
            max: ts
          }),
          children: [(0, Ds.jsx)(Os.c, {
            name: "thumbs-up"
          }), Cs, "/", ts]
        }), (0, Ds.jsxs)("button", {
          type: "button",
          className: Ps()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: xs
          }),
          disabled: !os,
          "aria-label": ps("bedwarsShop:resetQuickBuy"),
          title: ps("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            xs ? (qs(!1), Es()) : qs(!0)
          },
          children: [(0, Ds.jsx)(Os.c, {
            name: "rotate-left"
          }), xs && ps("bedwarsShop:resetConfirm")]
        }), (0, Ds.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: hs,
          children: [(0, Ds.jsx)(Os.c, {
            name: "check"
          }), ps("bedwarsShop:done")]
        })]
      })
    }
    var Uz = ts(36572);

    function yz(ss) {
      let {
        item: Cs,
        state: ts,
        currency: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)();
      if ("done" === ts || "lost" === ts) {
        var Es;
        const ss = null === (Es = Cs.bedwars) || void 0 === Es ? void 0 : Es.tiers,
          ks = void 0 !== ss && ss.owned >= ss.total;
        return (0, Ds.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Ds.jsx)(Os.c, {
            name: "done" === ts ? "check" : "xmark"
          }), ks && os("bedwarsShop:max"), !ks && Cs.buyButtonText && (0, Ds.jsx)(LP.c, {
            text: Cs.buyButtonText
          })]
        })
      }
      return (0, Ds.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [ks && (0, Ds.jsx)(wz, {
          currency: ks,
          className: "BedwarsTilePriceIcon"
        }), (0, Ds.jsx)("b", {
          children: (0, aP.d)(Cs, null)
        }), "short" === ts && (0, Ds.jsx)(Os.c, {
          name: "lock"
        })]
      })
    }

    function Wz(ss) {
      var Cs;
      let {
        item: ts
      } = ss;
      return (0, Ds.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Ds.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [ts.image && (0, Ds.jsx)(KP, {
            item: ts
          }), (null !== (Cs = ts.amount) && void 0 !== Cs ? Cs : 0) > 1 && (0, Ds.jsx)("b", {
            className: "BedwarsTileAmount",
            children: ts.amount
          })]
        })
      })
    }

    function iz(ss) {
      var Cs, ts, os, Es, hs;
      let {
        itemKey: ps,
        keyCode: xs,
        touch: qs,
        item: fs,
        state: Hs,
        currency: Ts,
        waiting: Ms,
        actions: ws
      } = ss;
      const {
        t: Xs
      } = (0, zs.F)(), As = (0, ks.useRef)(null), Ss = (0, ks.useRef)({
        itemKey: ps,
        state: Hs,
        actions: ws
      });
      Ss.current = {
        itemKey: ps,
        state: Hs,
        actions: ws
      };
      const us = (0, ks.useRef)(null),
        ns = (0, ks.useRef)(0),
        vs = (0, ks.useRef)(0),
        ls = (0, ks.useRef)(null),
        Vs = (0, ks.useRef)(!1),
        Gs = !0 === (null === (Cs = fs.bedwars) || void 0 === Cs ? void 0 : Cs.stackable),
        as = null === (ts = fs.bedwars) || void 0 === ts ? void 0 : ts.board,
        Fs = () => {
          var ss, Cs;
          window.clearTimeout(ns.current), window.clearInterval(vs.current), null === (ss = ls.current) || void 0 === ss || ss.abort(), ls.current = null, us.current = null, null === (Cs = As.current) || void 0 === Cs || Cs.classList.remove("BedwarsTileHolding")
        };
      (0, ks.useEffect)((() => Fs), []);
      return (0, Ds.jsxs)("button", {
        ref: As,
        type: "button",
        className: Ps()("BedwarsTile", `BedwarsTile-${Hs}`, {
          BedwarsTileBoard: as
        }),
        "data-key-code": null !== xs && void 0 !== xs ? xs : void 0,
        "aria-disabled": "done" === Hs || "lost" === Hs || void 0,
        "data-pad-repeat": null !== (os = (0, WP.d)(fs)) && void 0 !== os ? os : void 0,
        "data-pad-repeat-wait": Ms || void 0,
        onPointerDown: ss => {
          if (ss.button > 0 || (0, yP.x)(ss.nativeEvent)) return;
          Fs(), Vs.current = !1, us.current = {
            x: ss.clientX,
            y: ss.clientY
          };
          const Cs = "mouse" !== ss.pointerType;
          ns.current = window.setTimeout((() => {
            (ss => {
              const Cs = As.current;
              if (!us.current || !Cs) return;
              const ts = Gs && "buy" === Ss.current.state;
              if ((ts || ss && !as) && (Vs.current = !0, ss && !as && Ss.current.actions.showTip(Ss.current.itemKey, Cs), ts && Ss.current.actions.attempt(Ss.current.itemKey, Cs, !1))) {
                Cs.classList.add("BedwarsTileHolding");
                const ss = new AbortController;
                window.addEventListener("pointerdown", Fs, {
                  capture: !0,
                  signal: ss.signal
                }), window.addEventListener("blur", Fs, {
                  signal: ss.signal
                }), document.addEventListener("visibilitychange", Fs, {
                  signal: ss.signal
                }), ls.current = ss;
                let ts = 0;
                vs.current = window.setInterval((() => {
                  (++ts > 16 || !Ss.current.actions.attempt(Ss.current.itemKey, Cs, !0)) && Fs()
                }), 250)
              }
            })(Cs)
          }), 380)
        },
        onPointerMove: ss => {
          const Cs = us.current;
          !Cs || Vs.current || (0, nP.e)(Cs, ss) || window.clearTimeout(ns.current)
        },
        onPointerUp: Fs,
        onPointerCancel: Fs,
        onPointerLeave: ss => {
          Fs(), "mouse" === ss.pointerType && ws.showTip(null, null)
        },
        onPointerEnter: ss => {
          "mouse" === ss.pointerType && !as && As.current && ws.showTip(ps, As.current)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        onClick: ss => {
          const Cs = Vs.current && ss.detail > 0;
          ss.detail > 0 && (Vs.current = !1), Cs || As.current && ws.attempt(ps, As.current, !1)
        },
        children: [(xs || qs && !as || fs.badge) && (0, Ds.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [xs && (0, Ds.jsx)(Do.e, {
            keyCode: xs,
            padHidesKey: !0
          }), qs && !as && (0, Ds.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ss => {
              ss.stopPropagation()
            },
            onClick: ss => {
              ss.stopPropagation(), ws.showTip(ps, As.current)
            },
            children: (0, Ds.jsx)(Os.c, {
              name: "circle-info"
            })
          }), fs.badge && (0, Ds.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Ds.jsx)(LP.c, {
              text: fs.badge.text
            })
          })]
        }), (null === (Es = fs.bedwars) || void 0 === Es ? void 0 : Es.tiers) && (0, Ds.jsx)(Uz.e, {
          owned: fs.bedwars.tiers.owned,
          total: fs.bedwars.tiers.total
        }), (0, Ds.jsx)(Wz, {
          item: fs
        }), (0, Ds.jsxs)("span", {
          className: "BedwarsTileName",
          children: [as && Xs(`bedwarsShop:${as}`), !as && (0, Ds.jsx)(LP.c, {
            text: null !== (hs = fs.customTitle) && void 0 !== hs ? hs : ps
          })]
        }), as && (0, Ds.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Ds.jsx)(LP.c, {
            text: fs.description
          })
        }), (0, Ds.jsx)(yz, {
          item: fs,
          state: Hs,
          currency: Ts
        })]
      })
    }

    function rz(ss) {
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

    function Zz(ss) {
      var Cs, ts;
      let {
        itemKey: ks,
        item: os,
        className: Es,
        corner: Os,
        extra: zs,
        bar: hs,
        ...ps
      } = ss;
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: Ps()("BedwarsTile", "BedwarsEditTile", Es),
        onContextMenu: ss => {
          ss.preventDefault()
        },
        ...ps,
        children: [(0, Ds.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Os
        }), zs, (null === (Cs = os.bedwars) || void 0 === Cs ? void 0 : Cs.tiers) && (0, Ds.jsx)(Uz.e, {
          owned: os.bedwars.tiers.owned,
          total: os.bedwars.tiers.total
        }), (0, Ds.jsx)(Wz, {
          item: os
        }), (0, Ds.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Ds.jsx)(LP.c, {
            text: null !== (ts = os.customTitle) && void 0 !== ts ? ts : ks
          })
        }), hs]
      })
    }

    function Qz(ss) {
      let {
        shopInfo: Cs,
        categoryKey: ts,
        editable: os,
        draft: Es,
        setDraft: hs,
        touch: ps,
        tileStateOf: xs,
        currencyOf: qs,
        keyCodes: fs
      } = ss;
      const {
        t: Hs
      } = (0, zs.F)(), Ts = os.maxPins, [Ms, ws] = (0, ks.useState)(null), Xs = null !== Ms && Es.includes(Ms) ? Ms : null, As = function(ss) {
        const [Cs, ts] = (0, ks.useState)(null), os = (0, ks.useRef)(null), Es = (0, ks.useRef)(null), Ps = (0, ks.useRef)(!1), Os = (0, ks.useRef)(ss);
        return Os.current = ss, (0, ks.useEffect)((() => () => {
          var ss;
          null === (ss = Es.current) || void 0 === ss || ss.abort()
        }), []), {
          dragging: Cs,
          ghostRef: os,
          onPointerDown: (ss, Cs) => {
            var ks;
            if (Ps.current = !1, Cs.button > 0 || (0, yP.x)(Cs.nativeEvent)) return;
            null === (ks = Es.current) || void 0 === ks || ks.abort();
            const zs = new AbortController;
            Es.current = zs;
            const hs = {
                x: Cs.clientX,
                y: Cs.clientY
              },
              ps = Cs.pointerId;
            let xs = !1;
            window.addEventListener("pointermove", (Cs => {
              if (Cs.pointerId !== ps || !xs && (0, nP.e)(hs, Cs)) return;
              xs || (xs = !0, ts({
                pin: ss,
                x: Cs.clientX,
                y: Cs.clientY
              }));
              const ks = os.current;
              ks && (ks.style.left = `${Cs.clientX}px`, ks.style.top = `${Cs.clientY}px`), Os.current(ss, Cs.clientX, Cs.clientY)
            }), {
              signal: zs.signal
            });
            const Ds = ss => {
              ss.pointerId === ps && (zs.abort(), xs && (Ps.current = !0, ts(null)))
            };
            window.addEventListener("pointerup", Ds, {
              signal: zs.signal
            }), window.addEventListener("pointercancel", Ds, {
              signal: zs.signal
            })
          },
          endsDrag: () => {
            const ss = Ps.current;
            return Ps.current = !1, ss
          }
        }
      }(((ss, Cs, ts) => {
        var ks;
        const os = null === (ks = document.elementFromPoint(Cs, ts)) || void 0 === ks ? void 0 : ks.closest("[data-qb-slot]"),
          Ps = os ? Math.min(Number(os.dataset.qbSlot), Es.length - 1) : -1; - 1 !== Ps && Es[Ps] !== ss && hs(Kz(Es, ss, Ps))
      })), Ss = Cs[ts].items;
      if (ts !== os.categoryKey) return (0, Ds.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, cz.B)(Ss).map((ss => {
          var Cs;
          const ts = Ss[ss],
            ks = null === (Cs = ts.bedwars) || void 0 === Cs ? void 0 : Cs.pin,
            os = void 0 !== ks && Es.includes(ks);
          return (0, Ds.jsx)(Zz, {
            itemKey: ss,
            item: ts,
            className: Ps()({
              BedwarsEditTilePinned: os,
              BedwarsEditTileOff: void 0 === ks || !os && Es.length >= Ts
            }),
            "aria-disabled": void 0 === ks || void 0,
            "aria-pressed": os,
            corner: null,
            bar: (0, Ds.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Ds.jsx)(Os.c, {
                name: os ? "check" : "plus"
              }), Hs(os ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ss => {
              const Cs = void 0 === ks ? null : function(ss, Cs, ts) {
                return ss.includes(Cs) ? ss.filter((ss => ss !== Cs)) : ss.length < ts ? [...ss, Cs] : null
              }(Es, ks, Ts);
              Cs ? hs(Cs) : rz(ss.currentTarget)
            }
          }, ss)
        }))
      });
      const us = function(ss) {
          const Cs = new Map;
          for (const {
              categoryKey: ks,
              tab: os
            }
            of(0, cz.i)(ss)) {
            if (null === os || "quickBuy" === os) continue;
            const Es = ss[ks].items;
            for (const ss in Es) {
              var ts;
              const os = null === (ts = Es[ss].bedwars) || void 0 === ts ? void 0 : ts.pin;
              void 0 === os || Cs.has(os) || Cs.set(os, {
                categoryKey: ks,
                itemKey: ss
              })
            }
          }
          return Cs
        }(Cs),
        ns = Es.flatMap((ss => {
          const ts = us.get(ss);
          return ts ? [{
            pin: ss,
            ...ts,
            item: Cs[ts.categoryKey].items[ts.itemKey]
          }] : []
        })),
        vs = function(ss) {
          return (0, cz.B)(ss).filter((Cs => {
            var ts;
            return void 0 === (null === (ts = ss[Cs].bedwars) || void 0 === ts ? void 0 : ts.pin)
          }))
        }(Ss),
        ls = Math.max(0, Ts - ns.length),
        Vs = As.dragging && us.get(As.dragging.pin),
        Gs = ss => {
          null !== Xs && hs(Kz(Es, Xs, Math.min(ss, Es.length - 1))), ws(null)
        };
      return (0, Ds.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [ns.map(((ss, Cs) => {
          var ts, ks;
          let {
            pin: os,
            itemKey: zs,
            item: Ts
          } = ss;
          const Ms = ps ? null : null !== (ts = fs[Cs]) && void 0 !== ts ? ts : null;
          return (0, Ds.jsx)(Zz, {
            itemKey: zs,
            item: Ts,
            className: Ps()("BedwarsEditTileMovable", `BedwarsTile-${xs(Ts)}`, {
              BedwarsEditTileSelected: Xs === os,
              BedwarsEditTileDragging: (null === (ks = As.dragging) || void 0 === ks ? void 0 : ks.pin) === os
            }),
            "data-qb-slot": Cs,
            "data-pad-key": `quickBuy-${os}`,
            "aria-pressed": Xs === os,
            corner: (0, Ds.jsxs)(Ds.Fragment, {
              children: [Ms && (0, Ds.jsx)(Do.e, {
                keyCode: Ms,
                padHidesKey: !0
              }), ps && (0, Ds.jsx)(Os.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Ds.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": Hs("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ss => {
                ss.stopPropagation()
              },
              onClick: ss => {
                ss.stopPropagation(), ws(null), hs(Es.filter((ss => ss !== os)))
              },
              children: (0, Ds.jsx)(Os.c, {
                name: "xmark"
              })
            }),
            bar: (0, Ds.jsx)(yz, {
              item: Ts,
              state: xs(Ts),
              currency: qs(Ts)
            }),
            onPointerDown: ss => {
              As.onPointerDown(os, ss)
            },
            onClick: () => {
              As.endsDrag() || (null === Xs || Xs === os ? ws(Xs === os ? null : os) : Gs(Cs))
            }
          }, os)
        })), vs.map(((ss, Cs) => {
          var ts;
          const ks = Ss[ss],
            os = ps ? null : null !== (ts = fs[ns.length + Cs]) && void 0 !== ts ? ts : null;
          return (0, Ds.jsx)(Zz, {
            itemKey: ss,
            item: ks,
            className: Ps()("BedwarsEditTileLocked", `BedwarsTile-${xs(ks)}`),
            "data-qb-slot": ns.length + Cs,
            title: Hs("bedwarsShop:luckyLocked"),
            corner: (0, Ds.jsxs)(Ds.Fragment, {
              children: [os && (0, Ds.jsx)(Do.e, {
                keyCode: os,
                padHidesKey: !0
              }), ks.badge && (0, Ds.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Ds.jsx)(LP.c, {
                  text: ks.badge.text
                })
              })]
            }),
            extra: (0, Ds.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Ds.jsx)(Os.c, {
                name: "lock"
              })
            }),
            bar: (0, Ds.jsx)(yz, {
              item: ks,
              state: xs(ks),
              currency: qs(ks)
            }),
            onClick: ss => {
              null === Xs ? rz(ss.currentTarget) : Gs(Es.length - 1)
            }
          }, ss)
        })), Array.from({
          length: ls
        }, ((ss, Cs) => (0, Ds.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": ns.length + vs.length + Cs,
          children: (0, Ds.jsx)(Os.c, {
            name: "plus"
          })
        }, Cs))), As.dragging && Vs && (0, Ds.jsx)("span", {
          ref: As.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: As.dragging.x,
            top: As.dragging.y
          },
          children: (0, Ds.jsx)(KP, {
            item: Cs[Vs.categoryKey].items[Vs.itemKey]
          })
        })]
      })
    }
    var Jz = ts(2389);
    const Iz = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      Yz = new Map([
        [Jz.k, "shield-halved"],
        [Jz.o, "gavel"],
        [Jz.r, "hammer"]
      ]);

    function dz(ss) {
      let {
        tabs: Cs,
        labels: ts,
        named: ks,
        selectedCategoryKey: os,
        selectCategory: Es,
        quickBuyDot: ps,
        disabled: xs,
        editKey: qs,
        manageLobby: fs
      } = ss;
      const {
        t: Hs
      } = (0, zs.F)();
      return (0, Ds.jsxs)("nav", {
        className: Ps()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: ks
        }),
        "data-pad-tabs": "2",
        children: [Cs.map(((ss, Cs) => {
          var zs;
          const {
            categoryKey: qs,
            tab: fs
          } = ss, Hs = qs === os, Ts = ts[Cs];
          return (0, Ds.jsxs)("button", {
            type: "button",
            className: Ps()("BedwarsShopTab", {
              BedwarsShopTabSelected: Hs
            }),
            "aria-label": ks ? void 0 : Ts,
            title: ks ? void 0 : Ts,
            "aria-pressed": Hs,
            disabled: xs(ss),
            "data-pad-tab": !0,
            "data-pad-selected": Hs ? "true" : void 0,
            "data-pad-default-focus": Hs && (0, WP.h)(qs) || void 0,
            onClick: () => {
              Es(qs)
            },
            children: [(0, Ds.jsx)(Os.c, {
              name: null === fs ? null !== (zs = Yz.get(qs)) && void 0 !== zs ? zs : "list" : Iz[fs]
            }), ks && (0, Ds.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Ts
            }), "quickBuy" === fs && !Hs && ps && (0, Ds.jsx)(hs.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, qs)
        })), qs && (0, Ds.jsx)("button", {
          type: "button",
          className: Ps()("BedwarsShopTab", {
            BedwarsShopTabSelected: qs.editing
          }),
          "aria-label": Hs(qs.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Hs(qs.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": qs.editing,
          disabled: qs.disabled,
          onClick: qs.toggle,
          children: (0, Ds.jsx)(Os.c, {
            name: qs.editing ? "check" : "pen"
          })
        }), fs && (0, Ds.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Hs("lobbyManageEntry:manageLobby"),
          title: Hs("lobbyManageEntry:manageLobby"),
          onClick: fs,
          "data-pad-destructive": !0,
          children: (0, Ds.jsx)(Os.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function ez(ss) {
      var Cs;
      const ts = function(ss) {
          var Cs;
          const ts = (0, cz.i)(ss).find((ss => {
              let {
                tab: Cs
              } = ss;
              return "quickBuy" === Cs
            })),
            ks = ts && (null === (Cs = ss[ts.categoryKey].bedwars) || void 0 === Cs ? void 0 : Cs.quickBuy);
          return ts && ks ? {
            categoryKey: ts.categoryKey,
            ...ks
          } : null
        }(ss),
        [os, Es] = (0, ks.useState)(null),
        Ps = (0, ks.useRef)(os);
      Ps.current = os;
      const Os = null === ts || void 0 === ts ? void 0 : ts.pins,
        zs = (0, ks.useRef)(Os);
      zs.current = Os;
      const [hs, ps] = (0, ks.useState)(null), xs = () => {
        var ss;
        const Cs = Ps.current;
        if (!Cs) return null;
        const ts = null !== (ss = zs.current) && void 0 !== ss ? ss : Cs.from;
        return Rz(Cs.pins, Cs.from) || Rz(Cs.pins, ts) ? null : (us.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Cs.pins
        }), ts)
      }, Ds = () => {
        const ss = xs();
        ss && ps(ss), Es(null)
      }, qs = null !== ts;
      (0, ks.useEffect)((() => {
        !qs && Ps.current && Ds()
      }), [qs]), (0, ks.useEffect)((() => () => {
        xs()
      }), []);
      const fs = null !== hs && void 0 !== Os && Rz(Os, hs);
      return hs && !fs && ps(null), {
        editable: ts,
        saving: fs,
        draft: null !== (Cs = null === os || void 0 === os ? void 0 : os.pins) && void 0 !== Cs ? Cs : null,
        setDraft: ss => {
          Es((Cs => Cs && {
            from: Cs.from,
            pins: ss
          }))
        },
        start: () => {
          ts && Es({
            from: ts.pins,
            pins: [...ts.pins]
          })
        },
        finish: Ds
      }
    }

    function Nz(ss) {
      let {
        scrollerRef: Cs
      } = ss;
      const ts = (0, ks.useRef)(null),
        os = (0, ks.useRef)(null);
      (0, ks.useEffect)((() => {
        const ss = Cs.current,
          ks = ts.current,
          Es = os.current;
        if (!ss || !ks || !Es) return;
        const Ps = () => {
          const Cs = ss.clientHeight / Math.max(1, ss.scrollHeight);
          ks.classList.toggle("BedwarsShopScrollbarIdle", ss.scrollHeight - ss.clientHeight <= 1);
          const ts = Math.max(28, Math.round(ks.clientHeight * Math.min(1, Cs))),
            os = Math.max(1, ss.scrollHeight - ss.clientHeight);
          Es.style.height = `${ts}px`, Es.style.transform = `translateY(${Math.round((ks.clientHeight-ts)*ss.scrollTop/os)}px)`
        };
        Ps(), ss.addEventListener("scroll", Ps, {
          passive: !0
        });
        const Os = new ResizeObserver(Ps);
        return Os.observe(ss), ss.firstElementChild && Os.observe(ss.firstElementChild), () => {
          ss.removeEventListener("scroll", Ps), Os.disconnect()
        }
      }), [Cs]);
      return (0, Ds.jsx)("div", {
        ref: ts,
        className: "BedwarsShopScrollbar",
        onPointerDown: ss => {
          const ts = Cs.current,
            ks = os.current;
          if (!ts || !ks || ss.target !== ss.currentTarget) return;
          const Es = ss.clientY < ks.getBoundingClientRect().top;
          ts.scrollBy({
            top: (Es ? -1 : 1) * ts.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Ds.jsx)("div", {
          ref: os,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ss => {
            const ks = Cs.current,
              Es = ts.current,
              Ps = os.current;
            if (!ks || !Es || !Ps) return;
            ss.preventDefault(), ss.stopPropagation(), Ps.setPointerCapture(ss.pointerId);
            const Os = ss.clientY,
              zs = ks.scrollTop,
              hs = (ks.scrollHeight - ks.clientHeight) / Math.max(1, Es.clientHeight - Ps.offsetHeight),
              ps = ss => {
                ks.scrollTop = zs + (ss.clientY - Os) * hs
              },
              xs = () => {
                Ps.removeEventListener("pointermove", ps), Ps.removeEventListener("pointerup", xs), Ps.removeEventListener("pointercancel", xs)
              };
            Ps.addEventListener("pointermove", ps), Ps.addEventListener("pointerup", xs), Ps.addEventListener("pointercancel", xs)
          }
        })
      })
    }
    var mz = ts(36585),
      jz = ts(36580),
      sh = ts(36582);

    function Ch(ss) {
      let {
        currencyAmounts: Cs,
        fx: ts,
        onFxEnd: ks
      } = ss;
      return (0, Ds.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Cs && th(Object.keys(Cs)).map((ss => {
          const os = Cs[ss];
          return os.hidden ? null : (0, Ds.jsx)(kh, {
            currency: ss,
            info: os,
            fx: ts.filter((Cs => Cs.currency === ss)),
            onFxEnd: ks
          }, ss)
        }))
      })
    }

    function th(ss) {
      const Cs = ss => {
        const Cs = sh.c.indexOf(ss);
        return -1 === Cs ? sh.c.length : Cs
      };
      return [...ss].sort(((ss, ts) => Cs(ss) - Cs(ts)))
    }

    function kh(ss) {
      var Cs;
      let {
        currency: ts,
        info: os,
        fx: Es,
        onFxEnd: Os
      } = ss;
      const zs = (0, ks.useRef)(null),
        hs = (0, ks.useRef)(null);
      (0, jz.e)(ts, hs);
      const ps = (0, jz.h)(ts, os.amount),
        xs = null === (Cs = Es.findLast((ss => null === ss.amount))) || void 0 === Cs ? void 0 : Cs.id;
      return (0, ks.useEffect)((() => {
        var ss;
        void 0 !== xs && (null === (ss = zs.current) || void 0 === ss || ss.animate([{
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
      }), [xs]), (0, Ds.jsxs)("span", {
        ref: zs,
        className: Ps()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === ps
        }),
        title: ts,
        children: [(0, Ds.jsx)(wz, {
          currency: os,
          className: "BedwarsShopChipIcon",
          iconRef: hs
        }), (0, Ds.jsx)("b", {
          children: (0, mz.e)(ps, 4)
        }), Es.map((ss => (0, Ds.jsx)("i", {
          className: null === ss.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Os(ss.id)
          },
          children: null !== ss.amount && `-${ss.amount}`
        }, ss.id)))]
      })
    }
    const oh = ["upgrades", "luckyUpgrades"],
      Eh = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Ph(ss) {
      var Cs, ts, os;
      const {
        shopInfo: Es,
        selectedCategoryKey: Os,
        selectCategory: hs,
        canAfford: ps,
        currencyAmounts: qs,
        awaitingPurchase: fs,
        message: Hs,
        renderCategoryRows: Ts,
        manageLobby: Ms
      } = ss, {
        t: ws
      } = (0, zs.F)(), {
        isTouchScreen: Xs
      } = (0, as.j)(["isTouchScreen"]), As = !0 === (null === (Cs = (0, Lz.g)()) || void 0 === Cs ? void 0 : Cs.goldDot), Ss = (0, ks.useContext)(Bz), us = (0, jt.r)(xs.h) ? cz.d : cz.e, ns = (0, cz.u)(Es, us), vs = ns > us.maxRows, ls = (0, ks.useRef)(null), Vs = (0, ks.useRef)(0), [Gs, Fs] = (0, ks.useState)(null), [Bs, bs] = (0, ks.useState)([]), [cs, Ks] = (0, ks.useState)([]), Rs = ez(Es), Ls = Rs.draft, gs = (0, cz.i)(Es), Us = (0, ks.useRef)(null), ys = gs.map((ss => {
        var Cs;
        let {
          categoryKey: ts,
          tab: ks
        } = ss;
        return ws(null === ks ? null !== (Cs = Es[ts].customTitle) && void 0 !== Cs ? Cs : ts : `bedwarsShop:${ks}`)
      })), Ws = function(ss, Cs) {
        const [ts, os] = (0, ks.useState)(""), [Es, Ps] = (0, ks.useState)("measureIcons"), Os = (0, ks.useRef)(0);
        return (0, ks.useLayoutEffect)((() => {
          const Cs = ss.current,
            ts = null === Cs || void 0 === Cs ? void 0 : Cs.querySelector(".BedwarsShopWallet");
          if (!Cs || !ts) return;
          const ks = new ResizeObserver((() => {
            os(`${Cs.offsetWidth}:${ts.offsetWidth}`)
          }));
          return ks.observe(Cs), ks.observe(ts), () => {
            ks.disconnect()
          }
        }), [ss]), (0, ks.useLayoutEffect)((() => {
          Ps("measureIcons")
        }), [ts, Cs]), (0, ks.useLayoutEffect)((() => {
          const Cs = ss.current;
          Cs && 0 !== Cs.offsetWidth && ("measureIcons" === Es ? (Os.current = Cs.offsetHeight, Ps("measureNames")) : "measureNames" === Es && Ps(Cs.offsetHeight > Os.current || Cs.scrollWidth > Cs.clientWidth + 1 ? "icons" : "names"))
        }), [Es, ts, ss]), "names" === Es || "measureNames" === Es
      }(Us, [...ys, Ms && "manageLobby", Rs.editable && "editQuickBuy", Ls && "editing"].join()), is = null === (ts = gs.find((ss => ss.categoryKey === Os))) || void 0 === ts ? void 0 : ts.tab, rs = null === is, Zs = Es[Os].items, Qs = (0, cz.l)(Zs), Is = ss => ps(ss, (0, aP.d)(ss, null)), Ys = ss => ss.currency ? null === qs || void 0 === qs ? void 0 : qs[ss.currency] : void 0, ds = (0, ks.useRef)({
        props: ss,
        items: Zs,
        selectedTab: is
      });
      ds.current = {
        props: ss,
        items: Zs,
        selectedTab: is
      }, (0, ks.useEffect)((() => {
        var ss;
        null === (ss = ls.current) || void 0 === ss || ss.scrollTo({
          top: 0
        }), Fs(null)
      }), [Os]), (0, bz.c)((ss => !Xs && Eh.includes(ss.code) && !ss.ctrlKey && !ss.altKey && !ss.metaKey && !(0, Fz.isTypingInInput)()), (ss => {
        var Cs, ts;
        (ss.stopPropagation(), ss.repeat) || (null === (Cs = ls.current) || void 0 === Cs || null === (ts = Cs.querySelector(`.BedwarsTile[data-key-code="${ss.code}"]`)) || void 0 === ts || ts.click())
      }));
      const es = ss => {
          bs((Cs => [...Cs, ss]))
        },
        Ns = {
          attempt: (ss, Cs, ts) => {
            const {
              props: ks,
              items: os,
              selectedTab: Es
            } = ds.current, Ps = os[ss];
            if (!Ps) return !1;
            if (ts && ks.awaitingPurchase) return !0;
            const Os = (0, aP.d)(Ps, null),
              zs = (0, cz.C)(Ps, ks.canAfford(Ps, Os));
            if ("buy" !== zs) return Cs.animate([{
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
            }), "short" === zs && Ps.currency && es({
              id: Vs.current++,
              currency: Ps.currency,
              amount: null
            }), !1;
            ks.buy(ss, Ps), Cs.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Ps.currency && Os > 0 && es({
              id: Vs.current++,
              currency: Ps.currency,
              amount: Os
            });
            const hs = Cs.querySelector(".BedwarsTileArtBox");
            if (hs && Es && !oh.includes(Es)) {
              const ss = hs.getBoundingClientRect(),
                Cs = {
                  id: Vs.current++,
                  item: Ps,
                  left: ss.left,
                  top: ss.top,
                  size: ss.width,
                  drop: window.innerHeight - ss.top
                };
              Ks((ss => [...ss, Cs]))
            }
            return !0
          },
          showTip: (ss, Cs) => {
            if (null === ss || null === Cs) return void Fs(null);
            const ts = Cs.getBoundingClientRect();
            Fs({
              itemKey: ss,
              left: ts.left + ts.width / 2,
              top: ts.top,
              bottom: ts.bottom
            })
          }
        },
        ms = (ss, Cs, ts) => {
          var ks;
          const os = Zs[Cs];
          return (0, Ds.jsx)(iz, {
            itemKey: Cs,
            keyCode: null !== (ks = Eh[ts]) && void 0 !== ks ? ks : null,
            touch: Xs,
            item: os,
            state: (0, cz.C)(os, Is(os)),
            currency: Ys(os),
            waiting: fs,
            actions: Ns
          }, ss)
        },
        sC = Rs.editable,
        CC = sC && {
          editing: null !== Ls,
          disabled: Rs.saving,
          toggle: () => {
            null === Ls ? Rs.start() : Rs.finish(), hs(sC.categoryKey)
          }
        },
        tC = Gs ? Zs[Gs.itemKey] : void 0,
        kC = {
          "--bwRows": Math.min(us.maxRows, ns),
          "--bwCols": us.columns,
          "--bwRepeat": "250ms"
        };
      return (0, Ds.jsxs)("div", {
        className: Ps()("BedwarsShopHost", {
          BedwarsShopTouch: Xs,
          BedwarsShopScrolls: vs
        }),
        style: kC,
        onPointerDownCapture: () => {
          Fs(null)
        },
        children: [(0, Ds.jsxs)("div", {
          className: Ps()("BedwarsShop", {
            BedwarsShopEditing: Ls
          }),
          children: [(0, Ds.jsx)("div", {
            ref: Ss,
            className: "BedwarsShopClose"
          }), (0, Ds.jsxs)("header", {
            ref: Us,
            className: "BedwarsShopHead",
            children: [(0, Ds.jsx)(dz, {
              tabs: gs,
              labels: ys,
              named: Ws,
              selectedCategoryKey: Os,
              selectCategory: hs,
              quickBuyDot: As,
              disabled: ss => {
                let {
                  categoryKey: Cs,
                  tab: ts
                } = ss;
                return null !== Ls && ! function(ss, Cs) {
                  return "quickBuy" === ss || Object.values(Cs).some((ss => {
                    var Cs;
                    return void 0 !== (null === (Cs = ss.bedwars) || void 0 === Cs ? void 0 : Cs.pin)
                  }))
                }(ts, Es[Cs].items)
              },
              editKey: CC,
              manageLobby: Ms
            }), Ls && sC && CC && (0, Ds.jsx)(gz, {
              count: Ls.length,
              max: sC.maxPins,
              canReset: !Rz(Ls, sC.defaults),
              onReset: () => {
                Rs.setDraft([...sC.defaults])
              },
              onDone: CC.toggle
            }), !Ls && (0, Ds.jsx)(Ch, {
              currencyAmounts: qs,
              fx: Bs,
              onFxEnd: ss => {
                bs((Cs => Cs.filter((Cs => Cs.id !== ss))))
              }
            })]
          }), (0, Ds.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, Ds.jsx)("div", {
              ref: ls,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Fs(null)
              },
              children: (0, Ds.jsxs)("div", {
                className: Ps()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: Qs.length > 0
                }),
                children: [rs && (0, Ds.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Ts()
                }), Qs.length > 0 && (0, Ds.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Qs.length
                  },
                  children: Qs.map(((ss, Cs) => {
                    let {
                      stat: ts,
                      itemKey: ks
                    } = ss;
                    return ms(ts, ks, Cs)
                  }))
                }), Qs.length > 0 && (0, Ds.jsx)("div", {
                  className: "BedwarsShopBoardLabel",
                  children: ws("bedwarsShop:teamUpgrades")
                }), Ls && sC && !rs && (0, Ds.jsx)(Qz, {
                  shopInfo: Es,
                  categoryKey: Os,
                  editable: sC,
                  draft: Ls,
                  setDraft: Rs.setDraft,
                  touch: Xs,
                  tileStateOf: ss => (0, cz.C)(ss, Is(ss)),
                  currencyOf: Ys,
                  keyCodes: Eh
                }, Os), !Ls && !rs && (0, Ds.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, cz.B)(Zs).map(((ss, Cs) => ms(ss, ss, Qs.length + Cs)))
                })]
              })
            }), (0, Ds.jsx)(Nz, {
              scrollerRef: ls
            })]
          }), Hs]
        }), Gs && tC && (0, Ds.jsxs)("div", {
          className: Ps()("BedwarsShopTip", {
            BedwarsShopTipBelow: Gs.top < 120
          }),
          style: {
            "--bwTipX": `${Gs.left}px`,
            top: Gs.top < 120 ? Gs.bottom : Gs.top
          },
          children: [(0, Ds.jsx)("b", {
            children: (0, Ds.jsx)(LP.c, {
              text: null !== (os = tC.customTitle) && void 0 !== os ? os : Gs.itemKey
            })
          }), (0, Ds.jsx)(LP.c, {
            text: tC.description
          })]
        }), cs.map((ss => (0, Ds.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ss.left,
            top: ss.top,
            width: ss.size,
            height: ss.size,
            "--bwDrop": `${ss.drop}px`
          },
          onAnimationEnd: () => {
            Ks((Cs => Cs.filter((Cs => Cs.id !== ss.id))))
          },
          children: ss.item.image && (0, Ds.jsx)(KP, {
            item: ss.item
          })
        }, ss.id)))]
      })
    }

    function Oh(ss) {
      let {
        currency: Cs,
        info: ts,
        smaller: os,
        show: Es
      } = ss;
      const Os = (0, ks.useRef)(null);
      (0, jz.e)(Cs, Os, Es);
      const zs = (0, jz.h)(Cs, ts.amount);
      return (0, Ds.jsxs)("div", {
        className: Ps()("ShopCurrencyDiv", {
          SmallText: os
        }),
        children: [(0, Ds.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Ds.jsx)("div", {
            ref: Os,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: ts.iconColour
            },
            children: (0, Ds.jsx)(Mz, {
              iconName: ts.icon
            })
          }), "\xa0", (0, mz.e)(zs, 6)]
        }), void 0 !== ts.subtext && ts.subtext.length > 0 && (0, Ds.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Ds.jsx)(LP.c, {
            text: ts.subtext
          })
        })]
      })
    }
    class zh {
      constructor(ss) {
        this.info = ss
      }
      static fromShopInfo(ss) {
        const Cs = {};
        for (const ts in ss) {
          const ks = !0 === ss[ts].redDot && !0 !== ss[ts].forceRemoveRedDot;
          Cs[ts] = {
            redDot: ks,
            items: {}
          };
          for (const os in ss[ts].items) {
            const ks = ss[ts].items[os],
              Es = !0 === ks.redDot && !0 !== ks.forceRemoveRedDot;
            Cs[ts].items[os] = {
              redDot: Es
            }
          }
        }
        return new zh(Cs)
      }
      anyCategoryHasRedDots() {
        for (const ss in this.info)
          if (this.categoryHasRedDot(ss)) return !0;
        return !1
      }
      doesCategoryExist(ss) {
        return !(0, dt.N)(this.info[ss])
      }
      categoryHasRedDot(ss) {
        return !0 === this.info[ss].redDot
      }
      updateCategoryRedDot(ss, Cs) {
        this.info[ss].redDot = Cs
      }
      doesItemExist(ss, Cs) {
        return this.doesCategoryExist(ss) && !(0, dt.N)(this.info[ss].items[Cs])
      }
      itemHasRedDot(ss, Cs) {
        return !0 === this.info[ss].items[Cs].redDot
      }
      updateItemRedDot(ss, Cs, ts) {
        this.info[ss].items[Cs].redDot = ts
      }
      shallowCopy() {
        return new zh(this.info)
      }
    }

    function hh(ss, Cs) {
      return `${ss}\x1f${Cs}`
    }

    function ph(ss, Cs, ts) {
      const ks = zh.fromShopInfo(ss);
      for (const Os in ss) {
        var os;
        if (ts.doesCategoryExist(Os)) {
          (null === (os = Cs[Os]) || void 0 === os ? void 0 : os.redDot) === ss[Os].redDot && ks.updateCategoryRedDot(Os, ts.categoryHasRedDot(Os));
          for (const os in ss[Os].items) {
            var Es, Ps;
            ts.doesItemExist(Os, os) && ((null === (Es = Cs[Os]) || void 0 === Es || null === (Ps = Es.items[os]) || void 0 === Ps ? void 0 : Ps.redDot) === ss[Os].items[os].redDot && ks.updateItemRedDot(Os, os, ts.itemHasRedDot(Os, os)))
          }
        }
      }
      return ks
    }

    function xh(ss, Cs, ts, ks, os) {
      if (null !== Cs && !ks) return Cs;
      if (null === ts || !ss[ts] || os && !ks) {
        const Cs = (0, cz.n)(ss);
        return Cs.length > 0 ? Cs[0] : null
      }
      return ts
    }

    function Dh(ss, Cs, ts) {
      if ((0, dt.N)(ss) || 0 === Object.keys(ss).length) return {
        shopInfo: {},
        redDotInfo: zh.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: ks,
        autoSelectCategory: os
      } = function(ss) {
        const Cs = cs.siteUsedData[cs.siteUsed].adConfig.showRewardedAds,
          ts = {};
        let ks = null;
        for (const os in ss) {
          const Es = ss[os],
            Ps = {};
          let Os = !1;
          for (const ss in Es.items) {
            const ts = Es.items[ss];
            (0, aP.m)(ts, Cs) && (Ps[ss] = ts, Os = !0)
          }
          Os && (ts[os] = {
            ...Es,
            items: Ps
          }, !0 === Es.autoSelectCategory && (ks = os))
        }
        return {
          shopInfo: ts,
          autoSelectCategory: ks
        }
      }(ss);
      return {
        shopInfo: ks,
        redDotInfo: ph(ks, Cs.shopInfo, Cs.redDotInfo),
        selectedCategoryKey: xh(ks, os, Cs.selectedCategoryKey, ts, (0, cz.r)(ks) && !(0, cz.r)(Cs.shopInfo))
      }
    }

    function qh(ss, Cs, ts, ks, os) {
      const Es = {},
        Ps = (ss, Cs, Ps, Os) => {
          var zs, hs;
          const ps = hh(ss, Cs),
            xs = null !== (zs = ts[ps]) && void 0 !== zs ? zs : ts[Cs];
          if (null !== (hs = Os.userInput) && void 0 !== hs && hs.type) switch (Os.userInput.type) {
            case "dropdown": {
              var Ds;
              const ss = !xs || !Os.userInput.dropdownOptions.some((ss => (0, aP.f)(ss) === xs)),
                Cs = Os.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Ps || void 0 === Ps || null === (Ds = Ps.userInput) || void 0 === Ds ? void 0 : Ds.type) || JSON.stringify(Ps.userInput.dropdownOptions) !== JSON.stringify(Os.userInput.dropdownOptions)),
                ts = Os.userInput,
                ks = !(0, dt.N)(ts.initialValue) && ts.dropdownOptions.some((ss => (0, aP.f)(ss) === ts.initialValue));
              var qs;
              if (ss || Cs)
                if (ks) Es[ps] = null !== (qs = Os.userInput.initialValue) && void 0 !== qs ? qs : null;
                else Os.userInput.dropdownOptions.length > 0 ? Es[ps] = (0, aP.f)(Os.userInput.dropdownOptions[0]) : Es[ps] = null;
              else Es[ps] = xs;
              return
            }
            case "text":
            case "number":
              var fs, Hs, Ts;
              if ((null === Ps || void 0 === Ps ? void 0 : Ps.userInput) !== Os.userInput) Es[ps] = null !== (fs = null !== (Hs = Os.userInput.initialValue) && void 0 !== Hs ? Hs : xs) && void 0 !== fs ? fs : "";
              else Es[ps] = null !== (Ts = null !== xs && void 0 !== xs ? xs : Os.userInput.initialValue) && void 0 !== Ts ? Ts : "";
              return;
            case "color":
              var Ms, ws, Xs;
              if ((null === Ps || void 0 === Ps ? void 0 : Ps.userInput) !== Os.userInput) Es[ps] = null !== (Ms = null !== (ws = Os.userInput.initialValue) && void 0 !== ws ? ws : xs) && void 0 !== Ms ? Ms : "#000000";
              else Es[ps] = null !== (Xs = null !== xs && void 0 !== xs ? xs : Os.userInput.initialValue) && void 0 !== Xs ? Xs : "#000000";
              return;
            case "player": {
              const ss = (0, aP.j)(ks, os, Os.userInput);
              return void(xs && ss.includes(xs) ? Es[ps] = xs : Es[ps] = ss.length > 0 ? ss[0] : null)
            }
          }
        };
      for (const zs in ss)
        for (const ts in ss[zs].items) {
          var Os;
          const ks = ss[zs].items[ts];
          Ps(zs, ts, null === (Os = Cs[zs]) || void 0 === Os ? void 0 : Os.items[ts], ks)
        }
      return Es
    }
    const fh = (0, ks.memo)((function(ss) {
      let {
        show: Cs
      } = ss;
      const ts = (0, qt.d)("players", wh),
        os = (0, qt.d)("players", Xh),
        Es = (0, iP.e)(),
        [Os, zs] = (0, ks.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: zh.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        xs = (0, ks.useRef)(""),
        qs = (0, ks.useRef)(null),
        Hs = (0, ks.useRef)(0),
        Ts = (0, ks.useRef)(void 0),
        Ms = (0, ks.useRef)(null),
        ws = (0, ks.useRef)(Os),
        As = (0, ks.useRef)(null),
        Ss = (0, ks.useRef)(!1),
        ns = Os.redDotInfo.anyCategoryHasRedDots(),
        [vs, ls] = (0, ks.useState)(null),
        Vs = (0, ks.useRef)(!1);
      let Gs = !1,
        Fs = 0,
        Bs = 0;
      if (Os.currencyAmounts) {
        for (const ss in Os.currencyAmounts) {
          var bs;
          const Cs = Os.currencyAmounts[ss];
          Cs.hidden || (Fs++, (null === (bs = Cs.subtext) || void 0 === bs ? void 0 : bs.length) > 0 && Bs++)
        }
        Gs = Fs + Bs > 4
      }(0, ks.useEffect)((() => {
        et.j.vx("showShopIconRedDot", ns, !0)
      }), [ns]), (0, ks.useEffect)((() => {
        us.gameBridge.send("setShopOpen", Cs), Cs || (clearTimeout(Ts.current), zs((ss => ss.awaitingPurchase ? {
          ...ss,
          awaitingPurchase: !1
        } : ss)))
      }), [Cs]), (0, ks.useEffect)((() => () => {
        us.gameBridge.send("setShopOpen", !1), clearTimeout(Ts.current)
      }), []), (0, ks.useEffect)((() => {
        var ss;
        ws.current = Os, (0, Lz.d)((null !== (ss = As.current) && void 0 !== ss ? ss : Os).shopInfo, Os.currencyAmounts)
      }), [Os]), (0, ks.useEffect)((() => {
        if (null === vs) return;
        return (0, yP.d)("pointerdown", (ss => {
          const Cs = ss.target;
          null !== Cs && void 0 !== Cs && Cs.closest(".ShopItem") || ls(null)
        }))
      }), [vs]);
      const cs = ss => {
          zs((Cs => ({
            ...Cs,
            ...ss
          })))
        },
        Ks = ss => {
          var Cs;
          clearTimeout(null === (Cs = Os.onBoughtInfo) || void 0 === Cs ? void 0 : Cs.timeout);
          const ts = setTimeout((() => {
            cs({
              onBoughtInfo: null
            })
          }), ZP.b);
          xs.current = ss, cs({
            onBoughtInfo: {
              text: ss,
              timeout: ts,
              categoryKey: qs.current
            }
          })
        },
        Rs = ss => {
          const Cs = Dh(ss, Os, !0);
          return (0 === Object.keys(Cs.shopInfo).length || Ss.current && !(0, cz.r)(Cs.shopInfo)) && as.c.set({
            openEverythingMenuName: null
          }), {
            ...Cs,
            userInputsPerItem: qh(Cs.shopInfo, Os.shopInfo, Os.userInputsPerItem, ts, os)
          }
        },
        Ls = () => {
          var ss;
          return null !== (ss = As.current) && void 0 !== ss ? ss : Os
        },
        gs = ss => {
          const Cs = Ls(),
            ts = Dh(ss, Cs, !1);
          As.current = ts, (0, Lz.d)(ts.shopInfo, ws.current.currencyAmounts);
          const ks = ts.redDotInfo.anyCategoryHasRedDots();
          ks !== Cs.redDotInfo.anyCategoryHasRedDots() && et.j.vx("showShopIconRedDot", ks, !0)
        },
        Us = () => {
          const ss = As.current;
          null !== ss && (As.current = null, zs((Cs => {
            const ks = qh(ss.shopInfo, Cs.shopInfo, Cs.userInputsPerItem, ts, os);
            return {
              ...Cs,
              ...ss,
              userInputsPerItem: ks
            }
          })))
        },
        ys = (ss, Cs, ts) => {
          const ks = Os.selectedCategoryKey,
            os = hh(ks, ss),
            Es = null !== ts && void 0 !== ts ? ts : Os.userInputsPerItem[os],
            Ps = {
              categoryKey: ks,
              itemKey: ss,
              userInput: Es
            };
          if (qs.current = ks, Cs.isRewardedAd) {
            if (Date.now() - Hs.current < 5e3) return;
            (0, YC.Z)((() => {
              var ts, ks, Es;
              console.log("bought rewarded ad");
              const Os = As.current,
                zs = (null !== Os && void 0 !== Os ? Os : ws.current).shopInfo,
                hs = Ps.categoryKey ? null === (ts = zs[Ps.categoryKey]) || void 0 === ts ? void 0 : ts.items[ss] : null;
              if (!hs || !hs.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (ks = Cs.userInput) || void 0 === ks ? void 0 : ks.type) === (null === hs || void 0 === hs || null === (Es = hs.userInput) || void 0 === Es ? void 0 : Es.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: ps,
                userInputsPerItem: xs
              } = ws.current, Ds = rs.current;
              Ps.userInput = (null === Os ? xs : qh(Os.shopInfo, ps, xs, Ds.playerIds, Ds.localPlayerId))[os], us.gameBridge.send("buyShopItem", Ps), Cs.onBoughtMessage && Ks(Cs.onBoughtMessage)
            })), Hs.current = Date.now()
          } else {
            us.gameBridge.send("buyShopItem", Ps), cs({
              awaitingPurchase: !0
            }), clearTimeout(Ts.current), Ts.current = setTimeout((() => {
              Ms.current = null, cs({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ss = (0, aP.d)(Cs, Es);
            if (Ms.current = null, !isNaN(ss) && (0, ZP.f)(Os.currencyAmounts, Cs.currency)) {
              0 !== ss && (Ms.current = {
                currency: Cs.currency,
                amountBefore: Os.currencyAmounts[Cs.currency].amount
              });
              const ts = {
                ...Os.currencyAmounts
              };
              ts[Cs.currency].amount -= ss, cs({
                currencyAmounts: ts
              })
            }
            Cs.onBoughtMessage && Ks(Cs.onBoughtMessage)
          }
        },
        Ws = (ss, Cs) => {
          if (null === Cs || !ss.shopInfo[Cs]) return ss;
          let ts = ss.redDotInfo;
          return ts.categoryHasRedDot(Cs) && (ts.updateCategoryRedDot(Cs, !1), ts = ts.shallowCopy()), {
            ...ss,
            selectedCategoryKey: Cs,
            redDotInfo: ts
          }
        },
        is = ss => {
          Us(), zs((Cs => Ws(Cs, ss)))
        };
      (0, St.e)(WP.m, (() => {
        Us(), zs((ss => {
          const Cs = (0, WP.p)((0, cz.n)(ss.shopInfo), ss.selectedCategoryKey, (Cs => (0, WP.k)(ss.shopInfo[Cs].items)));
          return Cs === ss.selectedCategoryKey ? ss : Ws(ss, Cs)
        }))
      })), (0, St.e)("showShopFromServer", (ss => {
        let {
          toggle: ts,
          lC: ks
        } = ss;
        const os = 0 !== Object.keys(Ls().shopInfo).length;
        ks && is(ks), !os || ts && Cs ? as.c.set({
          openEverythingMenuName: null
        }) : as.c.set({
          openEverythingMenuName: dC.l.SHOP
        })
      })), (0, St.e)(ZP.j, (ss => {
        is(ss), as.c.set({
          openEverythingMenuName: dC.l.SHOP
        })
      })), (0, St.e)("closeShopOnDamaged", (() => {
        Cs && as.c.set({
          openEverythingMenuName: null
        })
      })), (0, St.e)("overShopInfo", (ss => {
        Ks(ss)
      })), (0, Xs.f)("currencyAmounts", (ss => {
        var Cs;
        const ts = Ms.current;
        ts && (null === ss || void 0 === ss || null === (Cs = ss[ts.currency]) || void 0 === Cs ? void 0 : Cs.amount) === ts.amountBefore ? cs({
          currencyAmounts: ss
        }) : (Ms.current = null, cs({
          currencyAmounts: ss,
          awaitingPurchase: !1
        }))
      })), (0, Xs.f)("shopInfo", (ss => {
        Cs ? cs({
          ...Rs(ss),
          awaitingPurchase: !1
        }) : gs(ss)
      })), (0, ks.useLayoutEffect)((() => {
        Cs && (Ss.current = (0, cz.r)(Ls().shopInfo), Us())
      }), [Cs]);
      const rs = (0, ks.useRef)({
        playerIds: ts,
        localPlayerId: os
      });
      (0, ks.useEffect)((() => {
        rs.current.playerIds === ts && rs.current.localPlayerId === os || (rs.current = {
          playerIds: ts,
          localPlayerId: os
        }, Cs ? zs((ss => {
          const Cs = Rs(ss.shopInfo);
          return {
            ...ss,
            ...Cs
          }
        })) : gs(Ls().shopInfo))
      }), [ts, os]);
      const Zs = Os.selectedCategoryKey,
        Qs = (0, JO.c)(),
        Ys = (ss, Cs) => (0, ZP.c)(Os.currencyAmounts, ss, Cs),
        ds = (ss, Cs) => {
          var ts, ks, os;
          const Es = hh(Zs, ss),
            zs = Os.shopInfo[Zs].items[ss],
            xs = Qs ? zs : function(ss) {
              var Cs, ts, ks, os, Es;
              const Ps = ss.ifHyperRankUnsold;
              if (!Ps) return ss;
              return {
                ...ss,
                canBuy: null !== (Cs = Ps.canBuy) && void 0 !== Cs ? Cs : ss.canBuy,
                buyButtonText: null !== (ts = Ps.buyButtonText) && void 0 !== ts ? ts : ss.buyButtonText,
                customTitle: null !== (ks = Ps.customTitle) && void 0 !== ks ? ks : ss.customTitle,
                description: null !== (os = Ps.description) && void 0 !== os ? os : ss.description,
                hidden: null !== (Es = Ps.hidden) && void 0 !== Es ? Es : ss.hidden
              }
            }(zs);
          if (xs.hidden) return null;
          const qs = Os.userInputsPerItem[Es],
            fs = (0, aP.d)(xs, qs),
            Hs = Ys(xs, fs),
            Ts = xs.enchant,
            Ms = Ts ? (0, Is.Qb)(null !== (ts = xs.customTitle) && void 0 !== ts ? ts : ss, {
              colour: Is.Eb[Ts.tier]
            }) : null !== (ks = xs.customTitle) && void 0 !== ks ? ks : ss,
            ws = Cs => {
              const ts = null !== Cs && void 0 !== Cs ? Cs : qs,
                ks = void 0 !== Cs ? (0, aP.d)(xs, Cs) : fs;
              Ys(xs, ks) && null !== ts && ys(ss, xs, Cs);
              let os = Os.redDotInfo;
              os.itemHasRedDot(Zs, ss) && (os.updateItemRedDot(Zs, ss, !1), os = os.shallowCopy()), cs({
                redDotInfo: os
              })
            };
          return xs.hyperRankOffer && !xs.userInput ? (0, Ds.jsx)(gP.c, {
            title: Ms,
            buttonText: xs.buyButtonText,
            onClick: () => {
              ws()
            }
          }, Es) : (0, Ds.jsxs)("div", {
            className: Ps()("ShopItem", {
              ShopItemNoInput: !xs.userInput,
              ShopItemNoInputCanBuy: !xs.userInput && Hs,
              ShopItemNoInputSelected: xs.isSelected,
              ShopItemEnchant: !!Ts
            }),
            "data-pad-focusable": !xs.userInput || void 0,
            "data-pad-unavailable": !xs.userInput && !Hs || void 0,
            "data-pad-repeat": null !== (os = (0, WP.d)(xs)) && void 0 !== os ? os : void 0,
            "data-pad-repeat-wait": Os.awaitingPurchase || void 0,
            onClick: () => {
              if (Ts && Vs.current) {
                if (vs !== Es) return void ls(Es);
                ls(null)
              }
              xs.userInput || ws()
            },
            onPointerDown: ss => {
              Ts && (Vs.current = (0, BP.x)(ss))
            },
            onPointerEnter: ss => {
              Ts && !(0, BP.x)(ss) && ls(Es)
            },
            onPointerLeave: ss => {
              Ts && !(0, BP.x)(ss) && ls((ss => ss === Es ? null : ss))
            },
            style: {
              zIndex: Object.keys(Os.shopInfo[Zs].items).length - Cs
            },
            children: [Os.redDotInfo.itemHasRedDot(Zs, ss) && (0, Ds.jsx)(hs.e, {
              top: "-6px",
              right: "-6px"
            }), xs.badge && (0, Ds.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Ds.jsx)("div", {
                className: Ps()("ShopBadgeMain", xs.badge.type),
                children: (0, Ds.jsx)(LP.c, {
                  text: xs.badge.text
                })
              })
            }), (0, Ds.jsx)("div", {
              className: "ShopItemLeft",
              children: xs.image && (0, Ds.jsx)(KP, {
                item: xs,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Ds.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Ds.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Ds.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Ds.jsx)(LP.c, {
                    text: Ms
                  })
                }), (0, Ds.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Ds.jsx)(LP.c, {
                    text: xs.description
                  })
                })]
              }), xs.userInput && (0, Ds.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ss => {
                  ss.stopPropagation()
                },
                children: [(0, Ds.jsx)(Th, {
                  item: xs,
                  currInput: qs,
                  updateInput: Cs => {
                    ((ss, Cs, ts) => {
                      const ks = hh(ss, Cs),
                        os = {
                          ...Os.userInputsPerItem
                        };
                      os[ks] = ts, cs({
                        userInputsPerItem: os
                      })
                    })(Zs, ss, Cs)
                  },
                  onSubmit: ss => {
                    ws(ss)
                  }
                }), ("dropdown" !== xs.userInput.type || !xs.userInput.autoSubmit) && (0, Ds.jsx)(ps.c, {
                  className: "ItemCostButton",
                  disabled: !Hs && null !== qs,
                  onClick: () => {
                    ws()
                  },
                  children: (0, Ds.jsx)(Hh, {
                    item: xs,
                    cost: fs,
                    currencyAmounts: Os.currencyAmounts
                  })
                })]
              })]
            }), !xs.userInput && (0, Ds.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Ds.jsx)(Hh, {
                item: xs,
                cost: fs,
                currencyAmounts: Os.currencyAmounts
              })
            }), Ts && vs === Es && (0, Ds.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Ds.jsx)(LP.c, {
                text: Ms
              }), (0, Ds.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Ds.jsx)(LP.c, {
                  text: (0, FP.b)("", Ts.enchantments, Ts.enchantmentData)
                })
              })]
            })]
          }, Es)
        },
        es = function(ss) {
          for (const Cs in ss)
            if (ss[Cs].smp) return !0;
          return !1
        }(Os.shopInfo),
        Ns = OO(Os.shopInfo, Zs),
        ms = function(ss, Cs) {
          var ts;
          return !!Cs && !(null === (ts = ss[Cs]) || void 0 === ts || !ts.loadout)
        }(Os.shopInfo, Zs),
        sC = () => {
          (0, rP.i)({
            page: (0, rP.e)(),
            source: "shop"
          })
        },
        CC = (0, cz.r)(Os.shopInfo),
        tC = CC && Cs,
        kC = () => {
          var ss, ts;
          return (0, Ds.jsxs)(Ds.Fragment, {
            children: [(null === (ss = Os.shopInfo[Zs]) || void 0 === ss ? void 0 : ss.description) && (0, Ds.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, Ds.jsx)(LP.c, {
                text: Os.shopInfo[Zs].description
              })
            }), Cs && (0, Ds.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, ZP.l)(null === (ts = Os.shopInfo[Zs]) || void 0 === ts ? void 0 : ts.items).map(((ss, Cs) => ds(ss, Cs)))
            })]
          })
        },
        oC = (0, Ds.jsx)("div", {
          className: Ps()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Os.onBoughtInfo
          }),
          children: (0, Ds.jsx)(LP.c, {
            text: xs.current
          })
        });
      return (0, Ds.jsxs)(VP.b, {
        className: Ps()("Menu ShopBody", {
          ShopBodyBedwars: tC
        }),
        show: Cs,
        children: [tC && Os.shopInfo[Zs] && (0, Ds.jsx)(Ph, {
          shopInfo: Os.shopInfo,
          selectedCategoryKey: Zs,
          selectCategory: is,
          buy: ys,
          canAfford: Ys,
          currencyAmounts: Os.currencyAmounts,
          awaitingPurchase: Os.awaitingPurchase,
          message: oC,
          renderCategoryRows: kC,
          manageLobby: Es ? sC : null
        }), 0 !== Object.keys(Os.shopInfo).length && !CC && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Ds.jsx)(fs, {
              items: hz(Os.shopInfo).map((ss => {
                var Cs;
                return ss === Pz ? {
                  id: ss,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ss,
                  title: null !== (Cs = Os.shopInfo[ss].customTitle) && void 0 !== Cs ? Cs : ss,
                  redDot: Os.redDotInfo.categoryHasRedDot(ss)
                }
              })),
              link: Es ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: sC
              } : void 0,
              selectedItemId: ms ? Pz : Zs,
              onClick: ss => {
                ss !== Pz ? is(ss) : ms || is(Oz(Os.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, WP.h)(Zs)
            }), (0, Ds.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Os.currencyAmounts && Object.keys(Os.currencyAmounts).map((ss => {
                const ts = Os.currencyAmounts[ss];
                return ts.hidden ? null : (0, Ds.jsx)(Oh, {
                  currency: ss,
                  info: ts,
                  smaller: Gs,
                  show: Cs
                }, ss)
              }))
            })]
          }), (0, Ds.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [es && (0, Ds.jsx)(kz, {
              show: Cs,
              shopInfo: Os.shopInfo,
              selectedCategoryKey: Zs,
              buy: (ss, Cs, ts) => {
                ys(ss, Cs, ts)
              },
              canAfford: Ys,
              message: Os.onBoughtInfo
            }), ms && Cs && (0, Ds.jsxs)(Ds.Fragment, {
              children: [oC, (0, Ds.jsx)(nz, {
                shopInfo: Os.shopInfo,
                selectedCategoryKey: Zs,
                selectCategory: is,
                buy: ys,
                canAfford: Ys,
                currencyAmounts: Os.currencyAmounts
              })]
            }), null === Ns && !ms && (0, Ds.jsxs)(Ds.Fragment, {
              children: [oC, (0, Ds.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Ds.jsx)("div", {
                  className: "ShopItemsInner",
                  children: kC()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Hh(ss) {
      let {
        item: Cs,
        cost: ts,
        currencyAmounts: ks
      } = ss;
      const os = !isNaN(ts) && 0 !== ts && (0, ZP.f)(ks, Cs.currency);
      let Es = null;
      return Cs.buyButtonText ? Es = Cs.buyButtonText : os ? (Es = ts, Cs.sell && (Es = -1 * ts), Es = Es.toString()) : 0 === ts ? Es = "Free" : Cs.isRewardedAd && (Es = "Watch ad"), (0, dt.N)(Es) || " " === Es ? null : (0, Ds.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [os && (0, Ds.jsx)("div", {
          style: {
            color: ks[Cs.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Ds.jsx)(Mz, {
            iconName: ks[Cs.currency].icon
          })
        }), (0, Ds.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Ds.jsx)(LP.c, {
            text: Es
          })
        })]
      })
    }

    function Th(ss) {
      let {
        item: Cs,
        currInput: ts,
        updateInput: os,
        onSubmit: Es
      } = ss;
      const {
        t: Ps
      } = (0, zs.F)(), Os = (0, ks.useRef)(null);
      if ((0, ks.useEffect)((() => {
          const ss = Os.current;
          ss && ss.value !== ts && document.activeElement !== ss && (ss.value = null !== ts && void 0 !== ts ? ts : "")
        }), [ts]), !Cs.userInput) return null;
      let hs = Cs.userInput;
      if (Ss.featureFlags.sanitizeShopInput && "text" === Cs.userInput.type && (hs = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === hs.type || "number" === hs.type) {
        var ps, xs;
        console.assert(void 0 !== ts, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Cs)}`);
        const ss = "text" === hs.type && hs.wordCharsOnly;
        return (0, Ds.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Ds.jsx)(ls.c, {
            className: "ShopItemUserInputText",
            placeholderText: Ps(hs.placeholderText),
            defaultValue: ts,
            domRef: Os,
            onValueChange: (Cs, ts) => {
              !0 === ss && (Cs = (0, kE._)(Cs)), Os.current.value = Cs, os(Cs)
            },
            onEnter: Es,
            type: hs.type
          }, (null !== (ps = hs.initialValue) && void 0 !== ps ? ps : "") + (null !== (xs = hs.placeholderText) && void 0 !== xs ? xs : ""))
        })
      }
      if ("dropdown" === hs.type) {
        console.assert(void 0 !== ts, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Cs)}`);
        const ss = hs.autoSubmit;
        return (0, Ds.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Ds.jsx)(xt.b, {
            revealOnOpen: !0,
            options: hs.dropdownOptions.map((ss => (0, aP.f)(ss))),
            value: ts,
            onChange: Cs => {
              let {
                value: ts
              } = Cs;
              os(ts), ss && Es(ts)
            }
          })
        })
      }
      return "player" === hs.type ? (0, Ds.jsx)(Mh, {
        userInput: hs,
        currInput: ts,
        updateInput: os
      }) : "color" === hs.type ? (0, Ds.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Ds.jsx)("input", {
          type: "color",
          value: ts,
          onChange: ss => {
            os(ss.target.value)
          }
        })
      }) : null
    }

    function Mh(ss) {
      let {
        userInput: Cs,
        currInput: ts,
        updateInput: ks
      } = ss;
      const os = (0, qt.g)("players"),
        Es = (0, qt.g)("hiddenPlayerNames"),
        Ps = (0, aP.j)(os.ids, os.localId, Cs);
      return (0, Ds.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Ds.jsx)(xt.b, {
          revealOnOpen: !0,
          options: Ps.map((ss => {
            const {
              name: Cs
            } = os.byId[ss];
            return {
              value: ss,
              label: null === Cs ? "" : (0, UP.e)(Cs, Es)
            }
          })),
          value: ts,
          onChange: ss => {
            let {
              value: Cs
            } = ss;
            ks(Cs)
          }
        })
      })
    }

    function wh(ss) {
      let {
        ids: Cs
      } = ss;
      return Cs
    }

    function Xh(ss) {
      let {
        localId: Cs
      } = ss;
      return Cs
    }
    var Ah = ts(1974);
    const Sh = (0, ts(1717).f)((ss => ss.PadLobbyShortcuts)),
      uh = (0, ks.lazy)((() => Promise.resolve().then((() => ts(6155))).then((ss => ({
        default: ss.Lobbyleaderboard
      }))))),
      nh = (0, ks.lazy)((() => ts.e(283).then((() => ts(44607))).then((ss => ({
        default: ss.LobbyManageView
      })))));

    function vh(ss) {
      let {
        show: Cs
      } = ss;
      return Cs ? (0, Ds.jsx)(lh, {}) : null
    }

    function lh() {
      const ss = (0, iP.e)();
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)(Sh, {}), (0, Ds.jsxs)(ks.Suspense, {
          fallback: (0, Ds.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Ds.jsx)(Vs.b, {})
          }),
          children: [ss && (0, Ds.jsx)(nh, {
            leaderboard: (0, Ds.jsx)(uh, {})
          }), !ss && (0, Ds.jsx)(uh, {})]
        })]
      })
    }
    var Vh = ts(1893),
      Gh = ts(3704),
      ah = ts(4873),
      Fh = ts(1775),
      Bh = ts(4808),
      bh = ts(4821),
      ch = ts(4952),
      Kh = ts(3536);
    const Rh = "storeRecentGiftRecipients",
      Lh = new Map;

    function gh() {
      try {
        const ss = bt.i.getItem(Rh);
        return Array.isArray(ss) ? ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && ss.name.length > 0)).map((ss => ({
          name: ss.name,
          cosmetics: ss.cosmetics && "object" === typeof ss.cosmetics ? ss.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function Uh(ss, Cs) {
      var ts;
      const [os, Es] = (0, ks.useState)(""), [Ps, Os] = (0, ks.useState)("search"), [zs, hs] = (0, ks.useState)(null), [ps, xs] = (0, ks.useState)(null), Ds = (0, ks.useRef)(null), qs = (0, ks.useRef)(null);
      (0, ks.useEffect)((() => () => {
        Ds.current && clearTimeout(Ds.current)
      }), []), (0, ks.useEffect)((() => {
        Cs || Ts()
      }), [Cs]);
      const fs = null !== (ts = null === zs || void 0 === zs ? void 0 : zs.name) && void 0 !== ts ? ts : null;

      function Hs() {
        Ds.current && (clearTimeout(Ds.current), Ds.current = null)
      }

      function Ts() {
        Hs(), Es(""), Os("search"), hs(null)
      }(0, ks.useEffect)((() => {
        if (null === fs || ss === Ks.NULL_USER_CONTEXT) return;
        const Cs = fs.toLowerCase();
        if (Cs === ss.getPlayerName().toLowerCase()) return void xs({
          name: fs,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const ts = Lh.get(Cs);
        if (ts) return void xs({
          name: fs,
          result: ts
        });
        let ks = !1;
        return async function(ss, Cs) {
          try {
            const ts = await (0, Ks.postJsonWithMetricsCookiesAndJsonResponse)(`${IC.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: Cs
            }, {
              retries: 1
            }, ss.getMetricsCookies());
            if ("boolean" !== typeof(null === ts || void 0 === ts ? void 0 : ts.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(ts)}`);
            return ts
          } catch (ts) {
            return console.error("Failed to look up gift recipient:", ts), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(ss, fs).catch((ss => (console.error("Gift recipient lookup failed:", ss), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((ss => {
          !0 !== ss.giftRecipientFound && "store:giftRecipientLookupFailed" === ss.giftRecipientError || Lh.set(Cs, ss), ks || xs({
            name: fs,
            result: ss
          })
        })), () => {
          ks = !0
        }
      }), [fs, ss]);
      const Ms = (0, ks.useMemo)((() => {
        const ss = os.trim();
        if (!ss) return {
          status: "none"
        };
        if (!zs || zs.name !== ss || (null === ps || void 0 === ps ? void 0 : ps.name) !== zs.name) return {
          status: "pending",
          name: ss
        };
        const Cs = ps.result;
        return !1 === Cs.giftRecipientFound ? {
          status: "error",
          name: zs.name,
          error: Cs.giftRecipientError
        } : {
          status: "found",
          name: Cs.giftRecipientName,
          ownedPacks: Cs.giftRecipientOwnedPacks,
          hasSuperRank: Cs.giftRecipientHasSuperRank,
          isSubscriber: Cs.giftRecipientIsSubscriber
        }
      }), [os, zs, ps]);
      (0, ks.useEffect)((() => {
        "found" === Ms.status && "typed" === (null === zs || void 0 === zs ? void 0 : zs.source) && qs.current !== Ms.name && (qs.current = Ms.name, (0, WC.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [Ms, zs]);
      const ws = (null === ps || void 0 === ps ? void 0 : ps.name) === (null === zs || void 0 === zs ? void 0 : zs.name) ? null === ps || void 0 === ps ? void 0 : ps.result : null,
        Xs = !0 === (null === ws || void 0 === ws ? void 0 : ws.giftRecipientFound) ? ws.giftRecipientCosmetics : null;
      return {
        query: os,
        via: Ps,
        recipient: Ms,
        recipientCosmetics: Xs,
        type: function(ss) {
          Es(ss), Os("search"), Hs();
          const Cs = ss.trim();
          Cs ? Ds.current = setTimeout((() => {
            hs({
              name: Cs,
              source: "typed"
            })
          }), 400) : hs(null)
        },
        choose: function(ss, Cs) {
          Hs(), Es(ss), Os("typed" === Cs ? "search" : "prefilled" === Cs ? "prefilled" : "suggestion"), hs({
            name: ss,
            source: Cs
          }), "typed" !== Cs && "prefilled" !== Cs && (0, WC.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: Cs
          })
        },
        clear: Ts,
        recordGift: function(ss, Cs) {
          ! function(ss) {
            Lh.delete(ss.toLowerCase())
          }(ss), xs((ts => {
            if (!ts || ts.name.toLowerCase() !== ss.toLowerCase() || !0 !== ts.result.giftRecipientFound || "superRank" === Cs) return ts;
            const ks = ts.result.giftRecipientOwnedPacks;
            return {
              ...ts,
              result: {
                ...ts.result,
                giftRecipientOwnedPacks: ks.includes(Cs) ? ks : [...ks, Cs]
              }
            }
          }))
        }
      }
    }
    var yh = ts(3533),
      Wh = ts(6163),
      ih = ts(857),
      rh = ts(4388);
    const Zh = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Qh = ts(3435),
      Jh = ts(685),
      Ih = ts(4416),
      Yh = ts(3733),
      dh = ts(4168);

    function eh(ss) {
      let {
        className: Cs,
        placeholderText: ts,
        giftRecipient: os,
        inputRef: Es,
        text: Ps
      } = ss;
      return (0, ks.useEffect)((() => {
        Es.current && Es.current.value !== Ps && (Es.current.value = Ps)
      }), [Es, Ps]), (0, Ds.jsx)(ls.c, {
        className: Cs,
        domRef: Es,
        placeholderText: ts,
        defaultValue: Ps,
        maxLength: Ws.i,
        onValueChange: ss => {
          "gift" !== (0, Kh.n)(os.query) && ss.trim() && (0, WC.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), os.type(ss)
        },
        onEnter: () => {
          var ss;
          const Cs = null === (ss = Es.current) || void 0 === ss ? void 0 : ss.value.trim();
          Cs && os.choose(Cs, "typed")
        },
        blurOnEnter: !0
      })
    }

    function Nh(ss) {
      let {
        cosmetics: Cs
      } = ss;
      return (0, Ds.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, Ds.jsx)(Yh.b, {
          cosmetics: Cs
        })
      })
    }

    function mh(ss, Cs) {
      var ts, ks;
      const os = null !== (ts = ss.friend) && void 0 !== ts ? ts : {
        isError: !1,
        name: ss.name,
        ranks: [],
        cosmetics: null !== (ks = ss.cosmetics) && void 0 !== ks ? ks : {},
        nameColour: Jh.b,
        location: {
          status: "noGamePlayed"
        }
      };
      return Cs ? {
        ...os,
        cosmetics: Cs
      } : os
    }

    function jh(ss) {
      let {
        pending: Cs
      } = ss;
      return (0, Ds.jsx)("span", {
        className: "StoreRecipientLoader",
        children: Cs && (0, Ds.jsx)(Vs.b, {})
      })
    }

    function sp(ss) {
      var Cs;
      let {
        selfName: ts,
        giftRecipient: os,
        suggestionsVersion: Es,
        pulseSignal: hs,
        disabled: xs
      } = ss;
      const {
        t: qs
      } = (0, zs.F)(), fs = (0, uC.i)(), Hs = (0, ks.useRef)(null), Ts = (0, ks.useRef)(null), Ms = (0, Ih.b)(((ss, Cs) => {
        Cs.scrollLeft -= ss
      }), {
        mouseOnly: !0
      }), {
        query: ws,
        via: Xs,
        recipient: As,
        recipientCosmetics: us
      } = os, ns = (0, Kh.n)(ws), vs = (0, ks.useMemo)((() => {
        const ss = Ss.featureFlags.useSocialFeatures ? fs.friends.filter((ss => !ss.isError)) : [];
        return (0, Kh.j)({
          onlineFriends: (0, uC.c)(ss),
          recentRecipients: gh(),
          friends: ss,
          selfName: ts,
          max: 8
        })
      }), [fs.friends, ts, Es]), ls = ws.trim().toLowerCase(), Vs = "search" !== Xs && ls ? vs.find((ss => ss.name.toLowerCase() === ls)) : void 0, Gs = Vs && "prefilled" === Xs ? [Vs, ...vs.filter((ss => ss !== Vs))] : vs, as = "" !== ls && !Vs, Fs = as ? ws : "", Bs = Gs.length > 0;
      (0, ks.useEffect)((() => {
        Hs.current && (Hs.current.disabled = xs)
      }), [xs, hs]);
      const bs = (0, ks.useRef)(0);

      function cs() {
        "self" !== ns && (0, WC.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), os.clear()
      }

      function Ks(ss) {
        var Cs, ts;
        if (xs) return;
        if (" " === ss.key || "Enter" === ss.key) return ss.preventDefault(), void ss.currentTarget.click();
        const ks = Array.from(null !== (Cs = null === (ts = Ts.current) || void 0 === ts ? void 0 : ts.querySelectorAll("[role=radio]")) && void 0 !== Cs ? Cs : []),
          os = ks.indexOf(ss.currentTarget);
        let Es;
        "ArrowRight" === ss.key || "ArrowDown" === ss.key ? Es = ks[(os + 1) % ks.length] : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? Es = ks[(os - 1 + ks.length) % ks.length] : "Home" === ss.key ? Es = ks[0] : "End" === ss.key && (Es = ks[ks.length - 1]), Es && (ss.preventDefault(), Es.focus(), Es.click())
      }(0, ks.useEffect)((() => {
        var ss;
        hs > bs.current && !xs && (bs.current = hs, null === (ss = Hs.current) || void 0 === ss || ss.focus())
      }), [hs, xs]);
      const Rs = "self" === ns,
        Ls = null !== (Cs = null === Vs || void 0 === Vs ? void 0 : Vs.name) && void 0 !== Cs ? Cs : null,
        gs = "error" === As.status ? As.error : null,
        Us = "store:giftRecipientLookupFailed" === gs;
      return (0, Ds.jsxs)("div", {
        className: Ps()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: xs,
          StoreRecipientStripNoChips: !Bs
        }),
        children: [(0, Ds.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: qs("store:buyingFor")
        }), (0, Ds.jsxs)("div", {
          ref: Ts,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": qs("store:whoIsItFor"),
          children: [(0, Ds.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": Rs,
            tabIndex: xs || !Rs && null !== Ls ? -1 : 0,
            className: Ps()("StoreRecipientMe", {
              StoreRecipientChecked: Rs
            }),
            onClick: () => {
              xs || cs()
            },
            onKeyDown: Ks,
            children: [(0, Ds.jsx)(Os.c, {
              name: "user"
            }), " ", qs("store:me")]
          }), Bs && (0, Ds.jsx)("div", {
            className: "StoreRecipientChips",
            ...Ms,
            children: Gs.map((ss => {
              const Cs = ss === Vs;
              return (0, Ds.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": Cs,
                tabIndex: !xs && Cs ? 0 : -1,
                title: ss.name,
                className: Ps()("StoreRecipientChip", {
                  StoreRecipientChecked: Cs
                }),
                onClick: () => {
                  xs || function(ss) {
                    "gift" !== ns && (0, WC.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), os.choose(ss.name, ss.kind)
                  }(ss)
                },
                onKeyDown: Ks,
                children: (0, Ds.jsx)(dh.e, {
                  playerSocialPreview: mh(ss, Cs ? us : null),
                  opensProfileCard: !1,
                  isFriend: null !== ss.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== ss.friend,
                  status: null === ss.friend ? null : void 0,
                  trailing: Cs ? (0, Ds.jsx)(jh, {
                    pending: "pending" === As.status
                  }) : void 0
                })
              }, ss.name)
            }))
          })]
        }), (0, Ds.jsxs)("div", {
          className: Ps()("StoreRecipientSearch", {
            StoreRecipientChecked: as,
            StoreRecipientSearchPulse: hs > 0 && !as,
            StoreRecipientSearchError: null !== gs && !Us
          }),
          onClick: () => {
            var ss;
            null === (ss = Hs.current) || void 0 === ss || ss.focus()
          },
          children: [as && "found" === As.status && us && (0, Ds.jsx)(Nh, {
            cosmetics: us
          }), !(as && "found" === As.status && us) && (0, Ds.jsx)(Os.c, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, Ds.jsx)(eh, {
            className: "StoreRecipientSearchInput",
            placeholderText: qs("store:searchName"),
            giftRecipient: os,
            inputRef: Hs,
            text: Fs
          }), as && (0, Ds.jsx)(jh, {
            pending: "pending" === As.status
          }), as && (0, Ds.jsx)("div", {
            ...(0, ps.X)({
              disabled: xs
            }),
            "aria-label": qs("store:clearRecipient"),
            title: qs("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: ss => {
              ss.stopPropagation(), xs || cs()
            },
            children: (0, Ds.jsx)(Os.c, {
              name: "xmark"
            })
          })]
        }, hs), gs && (0, Ds.jsx)("div", {
          className: Ps()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: Us
          }),
          role: "status",
          children: qs(gs)
        })]
      })
    }
    var Cp = ts(11538),
      tp = ts(1907),
      kp = ts(5508),
      op = ts(5049),
      Ep = ts(4379);

    function Pp(ss) {
      let {
        wearer: Cs
      } = ss;
      return (0, Ds.jsx)(Ep.d, {
        className: "HyperRankShowcase",
        wearer: Cs,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Op = ts(11529),
      zp = ts(3455);
    const hp = ts.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function pp() {
      (0, zp.g)(hp, {
        lowPriority: !1
      })
    }

    function xp() {
      const {
        t: ss
      } = (0, zs.F)(), [Cs, ts] = (0, ks.useState)("starting"), os = (0, ks.useRef)(null), Es = (0, vt.e)(), Ps = (0, ks.useRef)(null), hs = (0, ks.useCallback)((() => {
        const ss = os.current;
        null !== ss.error && ss.load();
        const Cs = ss.play();
        Ps.current = Cs, Cs.catch((ss => {
          (0, kp.e)("Failed to play Super Rank video", ss), Es.current && Ps.current === Cs && ts("failed")
        }))
      }), [Es]);
      return (0, ks.useEffect)((() => {
        const ss = os.current;
        let Cs;

        function ts() {
          clearTimeout(Cs), Cs = setTimeout(hs, 3e3)
        }
        return hs(), ss.addEventListener("ended", ts), () => {
          clearTimeout(Cs), ss.removeEventListener("ended", ts)
        }
      }), [hs]), (0, Ds.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Ds.jsx)("video", {
          ref: os,
          src: `${IC.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: hp,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Cs,
          onPlaying: () => {
            ts("playing")
          },
          onError: () => {
            ts("failed")
          }
        }), ("failed" === Cs || "loading" === Cs) && (0, Ds.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Ds.jsx)(ps.c, {
            ariaLabel: ss("general:play"),
            loading: "loading" === Cs,
            onClick: () => {
              ts("loading"), hs()
            },
            touchPressOn: "pointerup",
            children: (0, Ds.jsx)(Os.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function Dp(ss) {
      let {
        tierId: Cs,
        wearer: ts,
        onBack: ks,
        cta: os,
        recipient: Es,
        afterCta: Os
      } = ss;
      const {
        t: hs
      } = (0, zs.F)(), xs = "hyper" === (0, ds.m)(Cs).look;
      return (0, Ds.jsxs)("div", {
        className: Ps()("StoreSuperRankDetail", {
          StoreHyperRankDetail: xs
        }),
        children: [(0, Ds.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Ds.jsx)(ps.b, {
            className: "StoreDetailBackButton",
            onClick: ks,
            padBack: !0,
            children: hs("general:back")
          }), (0, Ds.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ds.jsx)(ds.g, {
              tierId: Cs
            })
          }), Es]
        }), (0, Ds.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [xs && (0, Ds.jsx)(Pp, {
            wearer: ts
          }), !xs && (0, Ds.jsx)(xp, {}), (0, Ds.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [xs && (0, Ds.jsx)(Op.d, {}), !xs && (0, Ds.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Ds.jsx)(op.d, {
                tierId: Cs
              })
            }), (0, Ds.jsxs)("div", {
              className: "StoreTileActions",
              children: [os, Os]
            })]
          })]
        })]
      })
    }
    var qp = ts(11518);

    function fp() {
      const {
        t: ss
      } = (0, zs.F)();
      return (0, Ds.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Ds.jsxs)("li", {
          children: [(0, Ds.jsx)(Os.c, {
            name: "check"
          }), (0, Ds.jsx)(Cp.h, {
            text: ss("store:colourfulNames")
          })]
        }), (0, Ds.jsxs)("li", {
          children: [(0, Ds.jsx)(Os.c, {
            name: "check"
          }), ss("store:perkCapes")]
        }), (0, Ds.jsxs)("li", {
          children: [(0, Ds.jsx)(Os.c, {
            name: "check"
          }), ss("store:perkNoAdverts")]
        }), (0, Ds.jsxs)("li", {
          children: [(0, Ds.jsx)(Os.c, {
            name: "check"
          }), ss("store:perkFriends", {
            count: (0, UC.c)(["super"])
          })]
        })]
      })
    }

    function Hp(ss, Cs) {
      return 1 === Cs ? ss("store:oneDayLeft") : ss("store:daysLeft", {
        days: Cs
      })
    }

    function Tp(ss) {
      let {
        daysLeft: Cs,
        totalDays: ts,
        urgent: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), Es = ts > 0 ? Math.min(1, Math.max(.03, Cs / ts)) : 1;
      return (0, Ds.jsxs)("div", {
        className: Ps()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: ks
        }),
        children: [(0, Ds.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Hp(os, Cs)
        }), (0, Ds.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Ds.jsx)("i", {
            style: {
              width: 100 * Es + "%"
            }
          })
        })]
      })
    }

    function Mp(ss) {
      var Cs;
      let {
        state: ts,
        urgent: os,
        daysLeft: Es,
        totalDays: Os,
        recipientHasSuperRank: hs,
        busy: ps,
        highlight: xs,
        onOpen: qs,
        onAct: fs,
        onNeedRecipient: Hs,
        wearer: Ts,
        live: Ms
      } = ss;
      const {
        t: ws
      } = (0, zs.F)(), Xs = Date.now(), As = (0, ds.t)(Xs), us = "hyper" === As.look, ns = us ? void 0 : pp, vs = (0, Cp.o)(ts), ls = (0, ds.u)(Xs), {
        days: Vs
      } = ls.product, Gs = ws("store:recipientHasSuperRank", {
        giftDays: Vs
      }), as = null === (Cs = gC("subscribed" === ts)) || void 0 === Cs ? void 0 : Cs.text, Fs = us && !vs && "subscribed" !== ts && "pending" !== ts && (0, pC.subscriptionsSold)() && !(0, Ss.isMobileApp)(), [Bs, bs] = (0, ks.useState)(!0);
      return (0, Ds.jsxs)("div", {
        className: Ps()("StoreTile StoreSuperRankTile", {
          StoreTileGift: vs,
          StoreSuperRankTileUrgent: "recharge" === ts && os,
          StoreSuperRankTileWithChip: hs,
          StoreSuperRankTileGiftReady: "gift" === ts,
          StoreHyperRankTile: us
        }),
        ...(0, Cp.m)(ws(As.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: ns,
        onFocus: ns,
        onClick: qs,
        children: [us && (0, Ds.jsx)(Ep.d, {
          className: "StoreHyperRankTileStage",
          wearer: Ts,
          active: Ms,
          turnable: !0
        }), !us && (0, Ds.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${As.artUrl})`
          }
        }), vs && (0, Ds.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Ds.jsxs)("div", {
          className: "StoreTileContent",
          children: [hs && (0, Ds.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Gs,
            children: Gs
          }), (0, Ds.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ds.jsx)(ds.g, {
              tierId: (0, es.j)(Xs).id
            })
          }), vs && (0, Ds.jsx)("div", {
            className: "StoreTilePitch",
            children: ws("store:giftPitch", {
              days: Vs
            })
          }), "recharge" === ts && (0, Ds.jsx)(Tp, {
            daysLeft: Es,
            totalDays: Os,
            urgent: os
          }), as && (0, Ds.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Ds.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: as
            })
          }), us && (0, Ds.jsx)(Op.f, {}), !us && (0, Ds.jsx)(fp, {}), (0, Ds.jsxs)("div", {
            className: "StoreTileActions",
            children: [Fs && (0, Ds.jsx)(qp.b, {
              onOfferedChange: bs
            }), (0, tp.e)(ls.product.tierId, Xs) && (0, Ds.jsx)(Cp.j, {
              state: ts,
              item: "superRank",
              price: ls.price,
              busy: ps,
              highlight: xs,
              secondary: Fs && Bs,
              onAct: fs,
              onNeedRecipient: Hs
            }), "needsRecipient" === ts && (0, Ds.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: ws("store:pickRecipientFirst")
            }), "recharge" === ts && os && (0, Ds.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Es ? ws("store:endsInOneDay") : ws("store:endsInDays", {
                days: Es
              })
            })]
          })]
        })]
      })
    }
    var wp = ts(1887),
      Xp = ts(1789),
      Ap = ts(4428),
      Sp = ts(5500);

    function np() {
      return (0, Ds.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var vp = ts(1786),
      lp = ts(1902),
      Vp = ts(36597),
      Gp = ts(4182);

    function ap(ss) {
      let {
        character: Cs,
        drawn: ts,
        onDrawn: os
      } = ss;
      const Es = (0, ks.useRef)(null),
        Os = (0, Vp.f)(Cs);
      return (0, Ds.jsx)("div", {
        className: Ps()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: ts
        }),
        children: (0, Ds.jsx)(ks.Suspense, {
          fallback: null,
          children: (0, Ds.jsx)(Gp.c, {
            ref: Es,
            framing: "store",
            turntableFromYaw: ts ? Os.yaw : null,
            onReady: () => {
              var ss, ts;
              null === (ss = Es.current) || void 0 === ss || ss.setOrbit(Os), null === (ts = Es.current) || void 0 === ts || ts.setAllCosmetics(lp.d[Cs].cosmetics)
            },
            onDrawn: os
          })
        })
      })
    }
    var Fp = ts(5025),
      Bp = ts(4959),
      bp = ts(4965);
    const cp = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Kp = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Rp(ss) {
      var Cs;
      let {
        tile: ts,
        design: os,
        seasonPass: Es,
        canGoLive: hs,
        live: ps,
        busy: xs,
        highlight: qs,
        onLiveStart: fs,
        onLiveEnd: Hs,
        onOpen: Ts,
        onAct: Ms,
        onNeedRecipient: ws
      } = ss;
      const {
        t: Xs
      } = (0, zs.F)(), {
        pack: As,
        state: Ss
      } = ts, us = Vh.c[As], ns = (0, Vh.e)(As), vs = (0, Qh.n)(As), ls = Bh.j[vs], Vs = Kp.has(vs), {
        tier: Gs
      } = us, as = (0, bp.f)(As), Fs = "legendary" === Gs || "mythic" === Gs || "ultra" === Gs, Bs = (0, ks.useRef)(null);
      (0, vp.c)(Bs, "epic" === Gs || Fs || Vs);
      const [bs, cs] = (0, ks.useState)(!1);
      return !ps && bs && cs(!1), (0, Ds.jsxs)("div", {
        ref: Bs,
        className: Ps()("StoreCharacterCard", `StoreCharacterCard${os}`, cp[Gs], {
          StoreCharacterCardOwned: "owned" === Ss || "recipientOwns" === Ss,
          StoreCharacterCardGift: (0, Cp.o)(Ss),
          StoreCharacterCardItem: void 0 === ns
        }),
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || !hs || ps || void 0 === ns || fs()
        },
        onPointerLeave: Hs,
        children: [(0, Ds.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: ls && (0, Ds.jsx)(ls, {
            simple: !0
          })
        }), Fs && (0, Ds.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Ds.jsxs)(ys.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, wp.e)({
            kind: "pack",
            pack: As
          }, Date.now()),
          "data-store-item": As,
          onClick: ss => {
            (0, Xp.b)(ss) && (ss.preventDefault(), Ts())
          },
          children: [(0, Ds.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Ds.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Ds.jsx)("div", {
              className: Ps()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: bs
              }),
              style: {
                backgroundImage: `url(${(0,Qh.v)(As)})`
              }
            }), ps && void 0 !== ns && (0, Ds.jsx)(ap, {
              character: ns,
              drawn: bs,
              onDrawn: () => {
                cs(!0)
              }
            })]
          }), (0, Ds.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Cs = us.displayName) && void 0 !== Cs ? Cs : As
          }), (0, Ds.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Ds.jsx)(Fp.e, {
              tier: Gs
            }), as && (0, Ds.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Ds.jsx)(Os.c, {
                name: "film"
              }), Xs("packPerks:badgeAnimated")]
            }), null !== Es && (0, Ap.C)(Es, As) && (0, Ds.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: Xs("store:inBlockPass", {
                emoji: Es.emoji
              })
            })]
          })]
        }), (0, Ds.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Vs && (0, Ds.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Ds.jsx)(np, {})
        }), (0, Ds.jsx)(Bp.d, {
          pack: As,
          iconOnly: !0,
          className: Ps()({
            PackAnimatedBadgeBelowOwned: "owned" === Ss
          })
        }), "owned" === Ss && (0, Ds.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Xs("general:owned"),
          "aria-label": Xs("general:owned"),
          children: (0, Ds.jsx)(Os.c, {
            name: "check"
          })
        }), (0, Ds.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Ds.jsx)(Cp.j, {
            state: Ss,
            item: As,
            price: (0, Gh.g)(As),
            busy: xs,
            highlight: qs,
            onAct: Ms,
            onNeedRecipient: ws
          })
        })]
      })
    }

    function Lp(ss) {
      let {
        tiles: Cs,
        busy: ts,
        highlightItem: os,
        onOpen: Es,
        onAct: Ps,
        onNeedRecipient: Os,
        livePack: zs,
        setLivePack: hs
      } = ss;
      const ps = (0, Sp.r)("storeCharacterCardFoil"),
        xs = (0, Sp.r)("storeCharacterCardSpotlight"),
        qs = ps ? "Foil" : xs ? "Spotlight" : "Showcase",
        [fs] = (0, ks.useState)(rh.j),
        Hs = (0, fP.h)(Date.now());
      return (0, Ds.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Cs.map((ss => (0, Ds.jsx)(Rp, {
          tile: ss,
          design: qs,
          seasonPass: Hs,
          canGoLive: !fs,
          live: zs === ss.pack,
          busy: ts,
          highlight: os === ss.pack,
          onLiveStart: () => {
            hs(ss.pack)
          },
          onLiveEnd: () => {
            hs((Cs => Cs === ss.pack ? null : Cs))
          },
          onOpen: () => {
            Es(ss.pack)
          },
          onAct: () => {
            Ps(ss.pack)
          },
          onNeedRecipient: Os
        }, ss.pack)))
      })
    }
    var gp = ts(36619);

    function Up(ss) {
      let {
        title: Cs
      } = ss;
      return (0, Ds.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Ds.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Cs
        })
      })
    }

    function yp(ss) {
      let {
        mountAtOnce: Cs,
        children: ts
      } = ss;
      const os = (0, ks.useRef)(null),
        [Es, Ps] = (0, ks.useState)(Cs),
        Os = (0, gp.d)();
      return (0, ks.useLayoutEffect)((() => {
        const ss = os.current;
        ss && ss.getBoundingClientRect().top < ss.parentElement.getBoundingClientRect().bottom && Ps(!0)
      }), []), Es || Os ? (0, Ds.jsx)(Ds.Fragment, {
        children: ts
      }) : (0, Ds.jsx)("div", {
        ref: os
      })
    }

    function Wp(ss) {
      let {
        layout: Cs,
        mountAtOnce: ts,
        bundleGift: os,
        superRankTotalDays: Es,
        busy: Ps,
        highlightItem: Os,
        onOpen: hs,
        onAct: ps,
        onNeedRecipient: xs,
        dailyDropTile: qs,
        dealBanner: fs,
        rankWearer: Hs
      } = ss;
      const {
        t: Ts
      } = (0, zs.F)(), Ms = Cs.packs.filter((ss => void 0 === (0, Vh.e)(ss.pack) && !(0, Vh.k)(ss.pack))), ws = Cs.packs.filter((ss => void 0 !== (0, Vh.e)(ss.pack))), Xs = Cs.packs.filter((ss => (0, Vh.k)(ss.pack))), [As, Ss] = (0, ks.useState)(null), us = null === As;
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)(bC.e, {
          className: "StoreSuperGems",
          gift: os,
          highlightSku: Os,
          leadingTile: qs,
          afterLeadingTile: fs
        }), null !== Cs.superRank && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(Up, {
            title: Ts("store:rank")
          }), (0, Ds.jsx)(Mp, {
            state: Cs.superRank.state,
            urgent: Cs.superRank.urgent,
            daysLeft: Cs.superRankDaysLeft,
            totalDays: Es,
            recipientHasSuperRank: Cs.recipientHasSuperRank,
            wearer: Hs,
            live: us,
            busy: Ps,
            highlight: "superRank" === Os,
            onOpen: () => {
              hs("superRank")
            },
            onAct: () => {
              ps("superRank")
            },
            onNeedRecipient: xs
          })]
        }), (0, Ds.jsxs)(yp, {
          mountAtOnce: ts,
          children: [(0, Ds.jsx)(Up, {
            title: Ts("store:bundles")
          }), (0, Ds.jsx)("div", {
            className: "StorePackGrid",
            children: Ms.map((ss => (0, Ds.jsx)(Cp.e, {
              pack: ss.pack,
              state: ss.state,
              busy: Ps,
              onOpen: () => {
                hs(ss.pack)
              },
              onAct: () => {
                ps(ss.pack)
              },
              onNeedRecipient: xs
            }, ss.pack)))
          }), (0, Ds.jsxs)(yp, {
            mountAtOnce: ts,
            children: [(0, Ds.jsx)(Up, {
              title: Ts("store:characters")
            }), (0, Ds.jsx)(Lp, {
              tiles: ws,
              busy: Ps,
              highlightItem: Os,
              onOpen: hs,
              onAct: ps,
              onNeedRecipient: xs,
              livePack: As,
              setLivePack: Ss
            }), Xs.length > 0 && (0, Ds.jsxs)(Ds.Fragment, {
              children: [(0, Ds.jsx)(Up, {
                title: Ts("store:premiumItems")
              }), (0, Ds.jsx)(Lp, {
                tiles: Xs,
                busy: Ps,
                highlightItem: Os,
                onOpen: hs,
                onAct: ps,
                onNeedRecipient: xs,
                livePack: As,
                setLivePack: Ss
              })]
            })]
          })]
        })]
      })
    }

    function ip(ss) {
      let {
        giftName: Cs,
        onChooseRecipient: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return Cs ? (0, Ds.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: ks("store:giftFor", {
          name: Cs
        }),
        children: [Kh.d, " ", ks("store:giftFor", {
          name: Cs
        })]
      }) : (0, Ds.jsxs)("div", {
        ...(0, ps.X)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: ts,
        children: [Kh.d, " ", ks("store:chooseRecipient")]
      })
    }

    function rp(ss) {
      return (0, es.e)(Date.now()) ? (0, Ds.jsx)(Qp, {
        ...ss
      }) : (0, Ds.jsx)(Zp, {
        ...ss
      })
    }

    function Zp(ss) {
      let {
        state: Cs,
        wearer: ts,
        mode: ks,
        giftName: os,
        busy: Es,
        highlight: Ps,
        purchaseError: Os,
        onBack: hs,
        onChooseRecipient: ps,
        onAct: xs
      } = ss;
      const {
        t: qs
      } = (0, zs.F)(), fs = gC("gift" !== ks);
      return (0, Ds.jsx)(Dp, {
        tierId: Ys.v.id,
        wearer: ts,
        onBack: hs,
        recipient: "gift" === ks && (0, Ds.jsx)(ip, {
          giftName: os,
          onChooseRecipient: ps
        }),
        cta: (0, Ds.jsx)(Cp.j, {
          state: Cs,
          item: "superRank",
          price: (0, ds.u)(Date.now()).price,
          busy: Es,
          highlight: Ps,
          onAct: xs,
          onNeedRecipient: ps
        }),
        afterCta: (0, Ds.jsxs)(Ds.Fragment, {
          children: [fs && (0, Ds.jsx)("span", {
            className: "StoreTileNote",
            children: fs.text
          }), (null === fs || void 0 === fs ? void 0 : fs.manageUrl) && (0, Ds.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: fs.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: qs("payments:manageSubscription")
          }), Os && (0, Ds.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: qs(Os)
          })]
        })
      })
    }

    function Qp(ss) {
      let {
        state: Cs,
        daysLeft: ts,
        wearer: os,
        mode: Es,
        giftName: Ps,
        busy: Os,
        highlight: hs,
        purchaseError: ps,
        onBack: xs,
        onChooseRecipient: qs,
        onAct: fs
      } = ss;
      const {
        t: Hs
      } = (0, zs.F)(), Ts = Date.now(), Ms = "gift" !== Es, ws = Ms && "subscribed" === Cs, Xs = Ms && !ws && "pending" !== Cs && (0, pC.subscriptionsSold)(), [As, Ss] = (0, ks.useState)(!0);
      return (0, Ds.jsx)(Dp, {
        tierId: Ys.g.id,
        wearer: os,
        onBack: xs,
        recipient: !Ms && (0, Ds.jsx)(ip, {
          giftName: Ps,
          onChooseRecipient: qs
        }),
        cta: (0, Ds.jsxs)(Ds.Fragment, {
          children: ["recharge" === Cs && ts > 0 && (0, Ds.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Hp(Hs, ts)
          }), Xs && (0, Ds.jsx)(qp.b, {
            onOfferedChange: Ss
          }), Ms && (0, Ds.jsx)(KC, {
            showing: !0
          }), !ws && (0, tp.e)(Ys.g.id, Ts) && (0, Ds.jsx)(Cp.j, {
            state: Cs,
            item: "superRank",
            price: (0, ds.u)(Ts).price,
            busy: Os,
            highlight: hs,
            secondary: Xs && As,
            onAct: fs,
            onNeedRecipient: qs
          })]
        }),
        afterCta: ps && (0, Ds.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Hs(ps)
        })
      })
    }
    var Jp = ts(5e3);
    var Ip = ts(4068);

    function Yp(ss) {
      let {
        state: Cs,
        view: ts,
        claiming: os,
        onOpen: Es
      } = ss;
      const {
        t: Os
      } = (0, zs.F)(), xs = (0, ks.useRef)(null), qs = "ready" === ts.kind;
      return (0, vp.c)(xs, qs), (0, Ds.jsxs)("div", {
        ref: xs,
        className: Ps()("DailyDropTile", {
          DailyDropTileReady: qs
        }),
        children: [qs && (0, Ds.jsx)(hs.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Ds.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Os("dailyDrop:name")
        }), (0, Ds.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Ds.jsx)(Ip.d, {
            className: "DailyDropTileBlock"
          }), (0, Ds.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Ds.jsx)("span", {
              children: Os("dailyDrop:basicItems")
            }), " ", (0, Ds.jsx)("span", {
              children: Os("dailyDrop:collected", {
                count: Cs.collected.length,
                total: Cs.total
              })
            })]
          })]
        }), "ready" === ts.kind && (0, Ds.jsx)(ps.h, {
          className: "DailyDropTileOpen",
          onClick: Es,
          loading: os,
          children: Os("dailyDrop:open")
        }), "waiting" === ts.kind && (0, Ds.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Os("dailyDrop:nextIn", {
            count: ts.hours
          })
        })]
      })
    }
    var dp = ts(3507),
      ep = ts(2652);
    const Np = Math.PI / 180;

    function mp(ss) {
      return ss / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function jp(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const ks = (ss / (2 * Math.PI / ts) % ts + ts) % ts;
      let os = null,
        Es = 1 / 0;
      for (let Ps = 0; Ps < ts; Ps++) {
        if (!Cs[Ps]) continue;
        const ss = Math.abs(Ps - ks),
          Os = Math.min(ss, ts - ss);
        Os < Es && (os = Ps, Es = Os)
      }
      return os
    }

    function sx(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const ks = jp(ss, Cs, ts);
      if (null === ks) return ss;
      const os = mp(ks, ts) - ss;
      return ss + os - 2 * Math.PI * Math.round(os / (2 * Math.PI))
    }
    const Cx = 32;

    function tx(ss) {
      if (0 === ss.width || 0 === ss.height) return !0;
      const Cs = document.createElement("canvas");
      Cs.width = Cx, Cs.height = Cx;
      const ts = Cs.getContext("2d", {
        willReadFrequently: !0
      });
      if (!ts) return !0;
      ts.drawImage(ss, 0, 0, Cx, Cx);
      const {
        data: ks
      } = ts.getImageData(0, 0, Cx, Cx);
      for (let os = 3; os < ks.length; os += 4)
        if (ks[os] > 0) return !1;
      return !0
    }

    function kx(ss) {
      ss.width = 0, ss.height = 0
    }

    function ox() {
      return "hidden" === document.visibilityState
    }
    async function Ex(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (ox() ? new Promise((ss => {
          const Cs = () => {
            ox() || (document.removeEventListener("visibilitychange", Cs), ss())
          };
          document.addEventListener("visibilitychange", Cs)
        })) : Promise.resolve());
        const ts = Math.min(Cs(), 1e3);
        if (ts <= 0) return null;
        const ks = await ss.captureFrame(ts);
        if (null !== ks || !ox()) return null !== ks && tx(ks) ? (kx(ks), null) : ks
      }
    }
    async function Px(ss, Cs) {
      const ts = performance.now();
      let ks = 0,
        os = ox() ? ts : null;
      const Es = () => {
          ox() ? os ??= performance.now() : null !== os && (ks += performance.now() - os, os = null)
        },
        Ps = () => {
          const ss = performance.now();
          return 3e3 - (ss - ts - ks - (null === os ? 0 : ss - os))
        };
      document.addEventListener("visibilitychange", Es);
      try {
        let ts = await Ex(ss);
        for (; null === ts && Cs() && Ps() > 0;) ts = await Ex(ss, Ps);
        return ts
      } finally {
        document.removeEventListener("visibilitychange", Es)
      }
    }

    function Ox(ss) {
      let {
        cosmetics: Cs
      } = ss;
      return (0, Ds.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Ds.jsx)(Yh.b, {
          cosmetics: Cs
        })
      })
    }

    function zx(ss) {
      let {
        worn: Cs,
        sk: ts,
        Ck: os,
        prompting: Es,
        className: hs
      } = ss;
      const {
        t: ps
      } = (0, zs.F)(), xs = (0, ks.useRef)(null), [qs, fs] = (0, ks.useState)(null), [Hs, Ts] = (0, ks.useState)(!1), [Ms, ws] = (0, ks.useState)(!1), Xs = (0, ks.useRef)([]), As = (0, ks.useRef)(null), Ss = (0, ks.useRef)(0), us = (0, ks.useRef)(null), ns = (0, ks.useRef)(!0), vs = (0, ks.useCallback)((() => {
        const ss = As.current,
          Cs = Xs.current,
          ts = jp(Ss.current, Cs),
          ks = null === ts ? null : Cs[ts],
          os = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
        ss && ks && os && (ss.width === ks.width && ss.height === ks.height || (ss.width = ks.width, ss.height = ks.height), os.clearRect(0, 0, ss.width, ss.height), os.drawImage(ks, 0, 0))
      }), []);
      async function ls(ss, Cs) {
        const ts = performance.now(),
          ks = () => xs.current === ss;
        let os = 0;
        for (const Es of function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Cs = [],
              ts = new Set;
            for (let ks = ss / 2; ks >= 1 && Number.isInteger(ks); ks /= 2)
              for (let os = 0; os < ss; os += ks) ts.has(os) || (ts.add(os), Cs.push(os));
            for (let ks = 0; ks < ss; ks++) ts.has(ks) || Cs.push(ks);
            return Cs
          }()) {
          if (!ks()) break;
          ss.turnCamera(mp(Es));
          const ts = 0 === Es ? await Px(Cs, ks) : await Ex(Cs);
          if (!ks()) {
            null !== ts && kx(ts);
            break
          }
          if (null !== ts) Xs.current[Es] = ts, os++, 0 === Es && fs("stills");
          else if (0 === Es) break
        }
        os > 0 && console.info(`Lucky Skin Block's Before: ${os} stills in ${Math.round(performance.now()-ts)} ms`)
      }

      function Gs(ss) {
        var Cs, ts;
        (null === (Cs = us.current) || void 0 === Cs ? void 0 : Cs.pointerId) === ss.pointerId && (us.current = null, ns.current || (Ss.current = sx(Ss.current, Xs.current), vs(), null === (ts = xs.current) || void 0 === ts || ts.turnCamera(Ss.current)))
      }(0, ks.useEffect)((() => {
        "stills" === qs && vs()
      }), [qs, vs]), (0, ks.useEffect)((() => () => {
        for (const ss of Xs.current) ss && kx(ss);
        Xs.current = []
      }), []);
      const as = Es && !Ms,
        Fs = as ? {
          onPointerDown: ss => {
            null === us.current && (ss.currentTarget.setPointerCapture(ss.pointerId), us.current = {
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startTurn: Ss.current
            })
          },
          onPointerMove: ss => {
            const Cs = us.current;
            var ts;
            null !== Cs && Cs.pointerId === ss.pointerId && (Ss.current = Cs.startTurn - (ss.clientX - Cs.startX) * Np, vs(), ns.current || null === (ts = xs.current) || void 0 === ts || ts.turnCamera(Ss.current))
          },
          onPointerUp: Gs,
          onPointerCancel: Gs
        } : {};
      return (0, Ds.jsxs)("div", {
        className: Ps()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: as
        }, hs),
        children: [(0, Ds.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Ds.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Fs,
            children: ["stills" === qs && (0, Ds.jsx)("canvas", {
              ref: As,
              className: "DailyDropRevealBeforeStill"
            }), "head" === qs && (0, Ds.jsx)(Ox, {
              cosmetics: Cs
            }), null === qs && (0, Ds.jsx)(Vs.b, {})]
          }), (0, Ds.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: ps("dailyDrop:before")
          })]
        }), (0, Ds.jsx)(Os.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Ds.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Ds.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Ds.jsx)("div", {
              className: Ps()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Hs
              }),
              children: (0, Ds.jsx)(ks.Suspense, {
                fallback: null,
                children: (0, Ds.jsx)(Gp.c, {
                  onNoWebGl: () => {
                    fs("head"), ws(!0)
                  },
                  ref: xs,
                  onReady: () => {
                    var ss, ts;
                    null === (ss = xs.current) || void 0 === ss || ss.resetCamera(), null === (ts = xs.current) || void 0 === ts || ts.setAllCosmetics(Cs)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ss = xs.current;
                        if (!ss) return;
                        const Cs = ss.getDevTools();
                        try {
                          Cs && await ls(ss, Cs)
                        } catch (Es) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Es)
                        } finally {
                          ns.current = !1
                        }
                        if (xs.current !== ss) return;
                        Xs.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Gt.u)("daily_drop.before_head", "no_front_still"), fs("head")), null === us.current && (Ss.current = sx(Ss.current, Xs.current)), ss.turnCamera(Ss.current), vs(), ss.updateCosmetic(ts, os);
                        const ks = new Promise((ss => {
                          setTimeout(ss, 1e4)
                        }));
                        await Promise.race([ss.ensureReadyForCapture(ts), ks]).catch((ss => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ss)
                        })), xs.current === ss && Ts(!0)
                      }()
                    }))
                  }
                })
              })
            }), Ms && (oO.S.includes(ts) ? (0, Ds.jsx)(Ox, {
              cosmetics: {
                ...Cs,
                [ts]: os
              }
            }) : (0, Ds.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,dp.j)(ts,os).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !Hs && !Ms && (0, Ds.jsx)(Vs.b, {}), (0, Ds.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Fs
            })]
          }), (0, Ds.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: ps("dailyDrop:after")
          })]
        })]
      })
    }
    const hx = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      px = {
        opening: 900,
        shrinking: 700
      };

    function xx(ss) {
      let {
        drop: Cs,
        onClose: ts
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), {
        userContext: Es
      } = (0, ws.b)(), {
        state: hs,
        view: xs
      } = (0, Gt.x)(), [qs, fs] = (0, ks.useState)("closed"), [Hs] = (0, ks.useState)((() => ({
        ...Es.getPlayerCosmetics()
      }))), [Ts] = (0, ks.useState)((() => (0, Gt.i)(Cs, Hs))), [Ms, Xs] = (0, ks.useState)(!1), [As, Ss] = (0, ks.useState)(!1), [us] = (0, ks.useState)((() => null === hs ? Promise.resolve(null) : Kt(hs))), [ns, vs] = (0, ks.useState)(null), ls = (0, vt.e)(), {
        gameState: Vs
      } = (0, as.j)(["gameState"]);
      async function Gs() {
        const ss = await us;
        ls.current && (null === ss ? (ts(), async function(ss) {
          let Cs = null;
          try {
            const ts = await ct();
            null === ss || ss.remindersOn || null !== bt.i.getItem(ts) || (Cs = ts)
          } catch (ks) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", ks)
          }
          if (null === Cs) return void await (0, Ft.i)("dailyDrop");
          const ts = Cs;
          await (0, Ft.i)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              bt.i.setItem(ts, !0), Lt(null)
            }
          })
        }(hs)) : ((0, Ft.f)(), vs(ss), fs("remind")))
      }

      function Fs(ss) {
        null !== ns && function(ss, Cs) {
          bt.i.setItem(ss.askedKey, !0), (0, nt.j)(), (0, Gt.u)("daily_drop.remind", Cs ? "yes" : "no"), Cs && Lt(ss.requester)
        }(ns, ss), ts()
      }(0, ks.useEffect)((() => {
        (0, Gt.u)("daily_drop.reveal_step", qs)
      }), [qs]), (0, ks.useEffect)((() => {
        const ss = px[qs];
        if (void 0 === ss) return;
        const Cs = setTimeout((() => {
          fs(hx[qs])
        }), ss);
        return () => {
          clearTimeout(Cs)
        }
      }), [qs]);
      const Bs = os(`dailyDrop:kind_${Ts.sk}`),
        bs = hs && os("dailyDrop:collected", {
          count: hs.collected.length,
          total: hs.total
        }),
        cs = "revealed" === qs || "shrinking" === qs,
        Ks = "equip" !== qs && "remind" !== qs;
      return (0, Ds.jsx)(lP.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === qs ? () => {
          Fs(!1)
        } : ts,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Ds.jsxs)("div", {
          className: Ps()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === qs,
            DailyDropRevealShrinking: "shrinking" === qs,
            DailyDropRevealFiguresShown: "shrinking" === qs || "equip" === qs || "remind" === qs
          }),
          children: [(0, Ds.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Ds.jsx)(zx, {
              className: "DailyDropRevealStageFigures",
              worn: Hs,
              sk: Ts.sk,
              Ck: Ts.Ck,
              prompting: !Ks
            }), ("closed" === qs || "opening" === qs) && (0, Ds.jsx)(Ip.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === qs
            }), cs && (0, Ds.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Ds.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,dp.j)(Ts.sk,Ts.Ck).previewTex}.png`,
                alt: Bs,
                draggable: !1
              })
            })]
          }), Ks && (0, Ds.jsxs)(Ds.Fragment, {
            children: [(0, Ds.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Ds.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: cs ? Bs : os("dailyDrop:name")
              }), "closed" === qs && (0, Ds.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: os("dailyDrop:tapToOpen")
              }), "revealed" === qs && (0, Ds.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: os("dailyDrop:tapToContinue")
              })]
            }), (0, Ds.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": os("closed" === qs ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                fs(hx[qs])
              }
            })]
          }), "equip" === qs && (0, Ds.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ds.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Bs
            }), (0, Ds.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: os("dailyDrop:equipQuestion")
            }), (0, Ds.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ds.jsx)(ps.c, {
                className: "DailyDropRevealButton",
                disabled: Ms,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Gt.u)("daily_drop.not_now", Cs), Gs()
                },
                children: os("dailyDrop:notNow")
              }), (0, Ds.jsx)(ps.c, {
                className: "DailyDropRevealButton",
                loading: Ms,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Gt.u)("daily_drop.equip", Cs), Xs(!0), Ss(!1);
                    try {
                      await (0, Gt.f)(Es, Ts.sk, Ts.Ck)
                    } catch (ss) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ss), Xs(!1), void Ss(!0)
                    }
                    await Gs()
                  }()
                },
                children: os("dailyDrop:equip")
              })]
            }), As && (0, Ds.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: os("dailyDrop:equipFailed")
            }), !(0, as.d)(Vs) && (0, Ds.jsxs)(ep.d, {
              disabled: Ms,
              onClick: () => {
                var ss;
                (0, Gt.u)("daily_drop.customise", Cs), ss = Ts.sk, et.j.vx(wP, ss), as.c.set({
                  openEverythingMenuName: dC.l.CUSTOMISATION
                }), ts()
              },
              children: [os("dailyDrop:customise"), " ", (0, Ds.jsx)(Os.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), bs && (0, Ds.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [bs, "waiting" === (null === xs || void 0 === xs ? void 0 : xs.kind) && ` \xb7 ${os("dailyDrop:nextInInline",{count:xs.hours})}`]
            })]
          }), "remind" === qs && (0, Ds.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ds.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: os("dailyDrop:remindTitle")
            }), (0, Ds.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: os("dailyDrop:remindSubtitle")
            }), (0, Ds.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ds.jsx)(ps.c, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Fs(!1)
                },
                children: os("dailyDrop:remindNo")
              }), (0, Ds.jsx)(ps.h, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Fs(!0)
                },
                children: os("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function Dx(ss, Cs) {
      const {
        t: ts
      } = (0, zs.F)(), os = function(ss, Cs) {
        const {
          state: ts,
          view: os
        } = (0, Gt.x)(), [Es, Ps] = (0, ks.useState)(!1), [Os, zs] = (0, ks.useState)(!1), [hs, ps] = (0, ks.useState)(null), xs = (0, ks.useRef)(null), Ds = (0, ks.useRef)(!1), qs = Cs && "ready" === (null === os || void 0 === os ? void 0 : os.kind);
        (0, ks.useEffect)((() => {
          ss ? qs && !Ds.current && (Ds.current = !0, (0, Gt.u)("daily_drop.shown", "tile")) : Ds.current = !1
        }), [ss, qs]), (0, ks.useEffect)((() => {
          ss || (Ms(), zs(!1))
        }), [ss]);
        const fs = ss && null === hs && !(0, Gt.t)(os);
        (0, ks.useEffect)((() => {
          fs && as.c.set({
            openEverythingMenuName: dC.l.CUSTOMISATION
          })
        }), [fs]);
        const Hs = (0, ks.useRef)(!1),
          Ts = (0, ks.useRef)(ss);

        function Ms() {
          null !== xs.current && (xs.current = null, ps(null))
        }
        return Ts.current = ss, {
          state: ts,
          view: os,
          claiming: Es,
          claimFailed: Os,
          reveal: hs,
          open: async function() {
            if (!Hs.current) {
              Hs.current = !0, Ps(!0), zs(!1);
              try {
                const {
                  state: ss,
                  drop: Cs
                } = await (0, Gt.e)();
                if (null === ss || null === Cs) return;
                if (!Ts.current) return;
                (0, Gt.u)("daily_drop.open", Cs), xs.current = {
                  state: ss,
                  drop: Cs
                }, ps(xs.current)
              } catch (ss) {
                console.error("Failed to claim the Lucky Skin Block", ss), Ts.current && zs(!0)
              } finally {
                Hs.current = !1, Ps(!1)
              }
            }
          },
          closeReveal: Ms
        }
      }(ss, Cs);
      return {
        shown: (0, Gt.t)(os.view) || null !== os.reveal,
        tile: os.state && os.view && (0, Ds.jsx)(Yp, {
          state: os.state,
          view: os.view,
          claiming: os.claiming,
          onOpen: os.open
        }),
        claimFailed: os.claimFailed && (0, Ds.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: ts("dailyDrop:claimFailed")
        }),
        reveal: os.reveal && (0, Ds.jsx)(xx, {
          drop: os.reveal.drop,
          onClose: os.closeReveal
        })
      }
    }

    function qx(ss) {
      let {
        show: Cs
      } = ss;
      const ts = Dx(Cs, Cs);
      return (0, RC.B)(Cs && ts.shown, (0, RC.F)(), (ss => {
        (0, Gt.u)("daily_drop.store_only_open", ss)
      })), Cs && ts.shown ? (0, Ds.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [ts.claimFailed, ts.tile && (0, Ds.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: ts.tile
        }), ts.reveal]
      }) : null
    }
    var fx = ts(4076),
      Hx = ts(4886),
      Tx = ts(36621),
      Mx = ts(36627);

    function wx(ss) {
      let {
        view: Cs,
        highlight: ts,
        scrollSignal: os,
        onScrolledIntoView: Es
      } = ss;
      const {
        t: Ps
      } = (0, zs.F)(), {
        purchaseUnderWay: Os,
        notice: hs,
        needsLogin: ps,
        buyPack: xs
      } = (0, Mx.d)("banner");
      (0, fx.I)(Cs.arm, "banner");
      const qs = (0, ks.useRef)(null);
      return (0, ks.useEffect)((() => {
        var ss;
        os > 0 && (null === (ss = qs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }), Es())
      }), [os]), (0, Ds.jsxs)("div", {
        ref: qs,
        className: "NewPlayerDealBanner",
        children: [(0, Ds.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Ds.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Ps("newPlayerDeal:title")
          }), (0, Ds.jsx)(Tx.d, {
            endsAt: Cs.endsAt
          })]
        }), (0, Ds.jsx)(Tx.f, {
          view: Cs,
          needsLogin: ps,
          busy: Os,
          highlight: ts,
          onBuy: ss => {
            xs(Cs, ss)
          }
        }), (0, Ds.jsx)(Hx.i, {
          notice: hs,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    ts(36624);
    var Xx = ts(3790),
      Ax = ts(4081);

    function Sx(ss) {
      let {
        wallet: Cs,
        close: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return (0, Ds.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Ds.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Ds.jsx)("span", {
            children: ks("newPlayerDeal:giftable")
          }), (0, Ds.jsx)(Xx.b, {
            amount: (0, kC.getGiftableBalance)(Cs)
          }), (0, Ds.jsx)("span", {
            children: ks("newPlayerDeal:ungiftable")
          }), (0, Ds.jsx)(Xx.b, {
            amount: Cs.ungiftable
          })]
        }), (0, Ds.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: ks("newPlayerDeal:ungiftableWhy")
        }), (0, Ds.jsx)(ps.h, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: ts,
          children: ks("general:ok")
        })]
      })
    }

    function ux(ss) {
      tC.NotificationProvider.showCustomPopup({
        body: Cs => (0, Ds.jsx)(Sx, {
          wallet: ss,
          close: Cs
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const nx = {
      kind: "board"
    };
    let vx = !1;

    function lx(ss) {
      return "found" === ss.status || "error" === ss.status && "store:giftRecipientLookupFailed" === ss.error ? ss.name : null
    }(0, RC.t)(VC.prefetchBillingOfferings);
    const Vx = (0, ks.memo)((function(ss) {
      var Cs;
      let {
        show: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), {
        userContext: Os
      } = (0, ws.b)(), hs = (0, pC.usePurchasesAllowed)(), ps = Os !== Ks.NULL_USER_CONTEXT, xs = Uh(Os, os), [qs, fs] = (0, As.b)(), {
        page: Hs,
        urlMode: Ts,
        goTo: Ms
      } = (0, yh.f)(), Xs = function(ss) {
        return "superRank" === ss.kind ? "superRank" : "pack" === ss.kind ? ss.pack : null
      }(Hs), {
        openEverythingMenuName: Ss,
        gameState: us
      } = (0, as.j)(["openEverythingMenuName", "gameState"]), ns = null !== Ss, vs = "landingPage" === us;
      ! function(ss, Cs) {
        const [os] = (0, ks.useState)(rh.j), [Es, Ps] = (0, ks.useState)(!1);
        os && Cs && !Es && Ps(!0);
        const Os = (0, Ao.z)(),
          zs = os && Es && ss && !Os;
        (0, ks.useEffect)((() => {
          if (!zs) return;
          let ss = null,
            Cs = null,
            ks = null;
          const os = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, fC.getBillingClient)().purchaseUnderWay,
            Es = () => {
              var ts;
              null === (ts = ks) || void 0 === ts || ts(), ks = null, null !== ss && (clearTimeout(ss), ss = null), null !== Cs && (clearTimeout(Cs), Cs = null)
            },
            Ps = () => {
              (0, Wh.m)(!1), (0, Wh.k)(!1), Es(), ss = setTimeout((() => {
                ss = null, ks = (0, ih.d)((() => {
                  ks = null, os() ? Ps() : ((0, Wh.m)(!0), Cs = setTimeout((() => {
                    Cs = null, ks = (0, ih.d)((() => {
                      ks = null, os() ? Ps() : (0, Wh.k)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => ts(6155))).then((ss => {
                    ss.startBackgroundGameSetup()
                  }), (ss => {
                    console.warn("Background game setup: its chunk failed to load", ss)
                  })))
                }))
              }), 2e3)
            };
          for (const ts of Zh) window.addEventListener(ts, Ps, {
            capture: !0,
            passive: !0
          });
          return Ps(), () => {
            for (const ss of Zh) window.removeEventListener(ss, Ps, {
              capture: !0
            });
            Es(), (0, Wh.m)(!1), (0, Wh.k)(!1)
          }
        }), [zs])
      }(os && ns && vs, "pack" === Hs.kind), (0, hC.j)(os), (0, ks.useEffect)((() => {
        ns && (0, VC.prefetchBillingOfferings)()
      }), [ns]), (0, ks.useEffect)((() => {
        ns && !os && vs && (0, Qh.x)()
      }), [ns, os, vs]);
      const [ls, Vs] = (0, ks.useState)(0), [Gs, Fs] = (0, ks.useState)(null), [Bs, bs] = (0, ks.useState)(null), [cs, Rs] = (0, ks.useState)(null), [Ls, gs] = (0, ks.useState)(null), [ys, Ws] = (0, ks.useState)(0), is = (0, ks.useRef)(null), rs = (0, ks.useRef)(null), Zs = (0, ks.useRef)(null), Qs = (0, ks.useRef)(null), Is = (0, ks.useRef)(!1), Ys = (0, RC.F)(), es = (0, ks.useRef)(0);

      function Ns() {
        Vs((ss => ss + 1))
      }(0, ks.useEffect)((() => {
        if (os) {
          if (vx = !0, (0, RC.l)(), Ys && Ys.seq !== es.current) {
            var ss;
            es.current = Ys.seq, "loginResume" !== Ys.source && (0, RC.y)();
            const Cs = (0, RC.d)(Ys);
            Ts || Ms(Cs), gs(null !== (ss = Ys.highlight) && void 0 !== ss ? ss : null);
            const ts = "newPlayerDeal" === Ys.source || "loginResume" === Ys.source && void 0 !== Ys.highlight && (0, fx.e)(Os).includes(Ys.highlight);
            Ws((ss => ts ? ss + 1 : 0)), bs(null), "gift" === Ys.mode && Ys.giftRecipientName ? xs.choose(Ys.giftRecipientName, "prefilled") : xs.clear(), "gift" !== Ys.mode || Ys.giftRecipientName || Ns()
          }
        } else Ws(0)
      }), [os, Ys]), (0, RC.B)(os, Ys, (ss => {
        (0, WC.reportAnalyticsClick)({
          id: "store.open",
          value: ss
        })
      }));
      const ms = (0, fx.F)(),
        sC = null !== Ls && null === ms && null === (0, fx.g)((0, fx.d)(Os)) && (0, fx.e)(Os).includes(Ls);
      (0, ks.useEffect)((() => {
        if (!Ls) return;
        const ss = setTimeout((() => {
          gs(null)
        }), sC ? 15e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [Ls, sC]), (0, ks.useLayoutEffect)((() => {
        const ss = is.current;
        if (!os || !ss) return Zs.current = null, void(Qs.current = null);
        var Cs;
        if (Xs) Zs.current = Xs, null === (Cs = ss.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Cs || Cs.focus();
        else if (Zs.current) {
          const Cs = Qs.current;
          null !== Cs && (ss.scrollTop = Cs);
          const ts = ss.querySelector(`[data-store-item="${Zs.current}"]`);
          if (ts) {
            const ks = ts.getBoundingClientRect(),
              os = ss.getBoundingClientRect();
            ts.focus({
              preventScroll: null !== Cs && ks.bottom > os.top && ks.top < os.bottom
            })
          }
          Zs.current = null
        }
      }), [Xs, os]), (0, ks.useEffect)((() => {
        bs(null)
      }), [xs.query, Xs]), (0, ks.useEffect)((() => {
        if (!cs) return;
        const ss = setTimeout((() => {
          Rs(null)
        }), 8e3);
        return () => {
          clearTimeout(ss)
        }
      }), [cs]);
      const CC = Os.superRankInfo,
        tC = Os.getOwnedCosmeticPacks(),
        oC = (0, Kh.n)(xs.query),
        EC = (0, Kh.h)({
          mode: oC,
          playerKnown: ps,
          superRankInfo: CC,
          soldTierId: (0, ds.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: tC,
          packs: Vh.u,
          recipient: xs.recipient
        }),
        PC = Os.isLoggedIn();
      (0, ks.useEffect)((() => {
        if (!PC || !os) return;
        const ss = (0, fx.e)(Os),
          Cs = (0, RC.y)((Cs => !0 !== Cs.newPlayerDeal && !ss.includes(Cs.item))),
          ts = Cs && (0, Kh.m)(Cs, Vh.u);
        Cs && ts && ((0, WC.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Cs.item
        }), (0, RC.m)(ts))
      }), [PC, os]);
      const OC = os && "gift" === oC,
        zC = (0, ks.useRef)(OC);
      zC.current = OC;
      const xC = "none" !== xs.recipient.status,
        DC = (0, ks.useRef)(!1);
      (0, ks.useEffect)((() => {
        OC ? xC && !DC.current && (DC.current = !0, async function(ss) {
          var Cs;
          if ("gift" === (null === (Cs = (0, Ax.j)()) || void 0 === Cs ? void 0 : Cs.show)) return void ux(Ax.b);
          const ts = await (0, kC.getPremiumCurrencyWallet)();
          null !== ts && ts.ungiftable > 0 && ss() && ux(ts)
        }((() => zC.current))) : DC.current = !1
      }), [OC, xC]);
      const qC = (0, Kh.o)({
        superRankDaysLeft: EC.superRankDaysLeft,
        openedThisSession: vx || os,
        seenNewItems: (0, RC.k)()
      });
      (0, ks.useEffect)((() => {
        (0, RC.w)(qC)
      }), [qC]);
      const HC = "self" === oC,
        TC = Dx(os, os && HC && "board" === Hs.kind);
      if (!os || !hs) return null;
      const MC = fs > qs && qs <= 700,
        wC = !MC && fs <= 420,
        XC = "gift" === oC ? lx(xs.recipient) : null,
        AC = null !== Gs,
        SC = "gift" === oC ? {
          name: XC,
          cosmetics: xs.recipientCosmetics,
          gift: !0
        } : {
          name: ps && Os.getPlayerName() || null,
          cosmetics: Os.getPlayerCosmetics(),
          gift: !1
        };

      function uC(ss, Cs) {
        (0, WC.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Cs?"gift":"self"}:${ss}`
        }), Cs && (xs.recordGift(Cs.name, ss), nC(Cs))
      }

      function nC(ss) {
        ! function(ss) {
          try {
            bt.i.setItem(Rh, (0, Kh.x)(gh(), ss))
          } catch {}
        }({
          name: ss.name,
          cosmetics: ss.cosmetics
        }), Ms(nx), Rs((Cs => {
          var ts;
          return {
            name: ss.name,
            seq: (null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.seq) && void 0 !== ts ? ts : 0) + 1
          }
        }))
      }
      async function vC(ss) {
        var Cs, ts;
        if (Is.current) return;
        bs(null), gs(null);
        const ks = "gift" === oC ? {
          name: lx(xs.recipient),
          cosmetics: xs.recipientCosmetics
        } : null;
        if (ks && !ks.name) return void Ns();
        const os = "superRank" === ss ? (0, ds.u)(Date.now()).id : (0, Gh.d)(ss),
          Es = (0, RC.j)();
        Is.current = !0;
        const Ps = await (0, bh.c)(os, null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.name) && void 0 !== Cs ? Cs : null, Us.h, Es);
        if (Is.current = !1, !Ps) return;
        Fs(ss);
        const Os = await kC.premiumCurrencyWalletStore.purchase(os, null !== (ts = null === ks || void 0 === ks ? void 0 : ks.name) && void 0 !== ts ? ts : null, Ps, Es);
        if (Fs(null), Os) return Os === ah.e.rankTierNotSold && (0, hC.b)(os), void bs(Os);
        uC(ss, ks), ks ? (0, ch.f)(os, Ps, ks.name) : (0, Jp.b)(os)
      }
      const lC = Ps()("Store", {
        StoreGift: "gift" === oC,
        StorePortrait: MC,
        StoreCompact: wC
      });
      if ("pack" === Hs.kind) {
        const ss = Hs.pack,
          Cs = EC.packs.find((Cs => Cs.pack === ss)),
          ts = "error" === xs.recipient.status ? xs.recipient.error : null,
          ks = null !== Bs && void 0 !== Bs ? Bs : ts;
        return (0, Ds.jsx)("div", {
          ref: is,
          className: "CosmeticShopContainer",
          children: (0, Ds.jsx)(Bh.g, {
            pack: ss,
            onBack: () => {
              Ms(nx)
            },
            onPurchased: () => {
              uC(ss, null)
            },
            giftCta: Cs && (0, Ds.jsx)(Cp.j, {
              state: "gift" === oC ? Cs.state : "needsRecipient",
              item: ss,
              price: (GC = ss, "superRank" === GC ? (0, ds.u)(Date.now()).price : (0, Gh.g)(GC)),
              busy: AC,
              onAct: () => {
                vC(ss)
              },
              onNeedRecipient: () => {
                rs.current ? rs.current.focus() : (Ms(nx), Ns())
              },
              highlight: Ls === ss
            }),
            giftNote: ks && Es(ks),
            recipientInput: (0, Ds.jsx)(eh, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Es("socialBar:enterPlayerName"),
              giftRecipient: xs,
              inputRef: rs,
              text: xs.query
            }),
            onBuyForYourself: xs.clear,
            ownedPacks: tC,
            startAsGift: "gift" === oC,
            highlightCta: Ls === ss
          }, ss)
        })
      }
      var GC;
      return "superRank" === Hs.kind && null !== EC.superRank ? (0, Ds.jsx)("div", {
        ref: is,
        className: Ps()(lC, "StoreDetailView"),
        children: (0, Ds.jsx)(rp, {
          state: EC.superRank.state,
          daysLeft: EC.superRankDaysLeft,
          wearer: SC,
          mode: oC,
          giftName: XC,
          busy: AC,
          highlight: "superRank" === Ls,
          purchaseError: Bs,
          onBack: () => {
            Ms(nx)
          },
          onChooseRecipient: () => {
            Ms(nx), Ns()
          },
          onAct: () => {
            vC("superRank")
          }
        })
      }) : (0, Ds.jsxs)("div", {
        ref: is,
        className: lC,
        onScroll: ss => {
          Qs.current = ss.currentTarget.scrollTop
        },
        children: [(0, Ds.jsx)("div", {
          className: "StoreTopRow",
          children: (0, Ds.jsx)(sp, {
            selfName: ps ? Os.getPlayerName() : "",
            giftRecipient: xs,
            suggestionsVersion: null !== (Cs = null === cs || void 0 === cs ? void 0 : cs.seq) && void 0 !== Cs ? Cs : 0,
            pulseSignal: ls,
            disabled: AC || !ps
          })
        }), cs && (0, Ds.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Rs(null)
          },
          children: [(0, Ds.jsx)(Fh.e, {
            showSignal: cs.seq
          }), Kh.d, " ", Es("store:giftSent", {
            name: cs.name
          })]
        }, cs.seq), !cs && Bs && (0, Ds.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Es(Bs)
        }), HC && TC.claimFailed, (0, Ds.jsx)(Wp, {
          layout: EC,
          mountAtOnce: null !== Zs.current,
          bundleGift: "gift" === oC ? {
            recipientName: XC,
            lookingUp: "pending" === xs.recipient.status,
            busy: AC,
            onNeedRecipient: Ns,
            onSent: ss => {
              (0, WC.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), nC({
                name: ss,
                cosmetics: xs.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, Kh.r)(CC),
          busy: AC,
          highlightItem: Ls,
          onOpen: function(ss) {
            (0, WC.reportAnalyticsClick)({
              id: "store.item_open",
              value: ss
            }), Ms((0, RC.h)(ss))
          },
          onAct: vC,
          onNeedRecipient: Ns,
          dailyDropTile: HC && TC.tile,
          rankWearer: SC,
          dealBanner: "self" === oC && null !== ms && (0, Ds.jsx)(wx, {
            view: ms,
            highlight: Ls,
            scrollSignal: ys,
            onScrolledIntoView: () => {
              Ws(0)
            }
          })
        }), TC.reveal]
      })
    }));
    var Gx = ts(4110),
      ax = ts(11031),
      Fx = ts(10850),
      Bx = ts(4491),
      bx = ts(4099),
      cx = ts(1649),
      Kx = ts(4206),
      Rx = ts(4219),
      Lx = ts(4222),
      gx = ts(4224),
      Ux = ts(4285),
      yx = ts(4264),
      Wx = ts(3723),
      ix = ts(3799),
      rx = ts(3735),
      Zx = ts(2425),
      Qx = ts(4231),
      Jx = ts(5066),
      Ix = ts(3803),
      Yx = ts(1241);

    function dx(ss) {
      let {
        show: Cs
      } = ss;
      return Cs ? (0, Ds.jsx)(ex, {}) : null
    }

    function ex() {
      const {
        t: ss
      } = (0, zs.F)(), {
        followsLeader: Cs
      } = (0, bx.d)(), {
        loading: ts,
        friends: os,
        requests: Es,
        invites: hs,
        sameNetwork: xs
      } = (0, uC.i)(), {
        userContext: qs
      } = (0, ws.b)(), {
        hideSocialLocationFrom: fs
      } = (0, as.j)(["hideSocialLocationFrom"]), Hs = Yx.l && (0, UC.m)(fs), [Ts, Ms] = (0, ks.useState)(Ix.m);
      (0, ks.useEffect)((() => {
        (0, Ix.e)()
      }), []);
      const Xs = Es.map((ss => ss.name)),
        {
          state: As,
          recentRequesters: Ss
        } = (0, yx.r)(),
        us = new Map([...("loaded" === As.status ? As.recentPlayers : []).map((ss => [ss.preview.name, ss])), ...Ss.map((ss => [ss.name, ss]))]);
      return (0, Ds.jsx)("div", {
        className: "SocialMenu",
        children: (0, Ds.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Ds.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Ds.jsx)(gx.c, {
                label: ss("socialBar:addFriend")
              }), (0, Ds.jsx)(Jx.e, {
                analyticsValue: "social_menu"
              }), (0, Ds.jsx)(Qx.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), hs.length > 0 && (0, Ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Ds.jsx)(gx.c, {
                label: ss("socialBar:invites"),
                meta: hs.length
              }), hs.map((Cs => (0, Ds.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Ds.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Ds.jsx)(Wx.c, {
                    invite: Cs
                  })
                }), (0, Ds.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Ds.jsx)(Wx.e, {
                    invite: Cs
                  })
                }), (0, Ds.jsx)(ps.h, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, ix.d)(Cs)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Cs.destination.kind}`
                  },
                  children: ss("general:join")
                }), (0, Ds.jsx)(cx.g, {
                  tooltipInner: (0, Ds.jsx)(Ds.Fragment, {
                    children: ss("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Ds.jsx)(ps.d, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Ts || void 0 === Ts ? void 0 : Ts.kind) && Ts.inviteId === Cs.id,
                    onClick: () => {
                      uC.b.declineInvite(Cs.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Cs.destination.kind}`
                    },
                    children: (0, Ds.jsx)(Os.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, Cs.id)))]
            }), (0, Ds.jsxs)("div", {
              className: Ps()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !ts && 0 === Es.length
              }),
              children: [(0, Ds.jsx)(gx.c, {
                label: (0, Ds.jsxs)(Ds.Fragment, {
                  children: [(0, Ds.jsx)(Os.c, {
                    name: Zx.f
                  }), " ", ss("socialBar:requests")]
                }),
                meta: (0, Ds.jsxs)(Ds.Fragment, {
                  children: [Es.length, Es.length === UC.p && (0, Ds.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), ts && (0, Ds.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Ds.jsx)(Vs.b, {})
              }), !ts && 0 === Es.length && (0, Ds.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriendRequests")
              }), !ts && Es.length > 0 && (0, Ds.jsx)("div", {
                className: "PlayerRows",
                children: (0, Ds.jsx)(SO.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Es],
                  children: Es.map(((Cs, ts) => {
                    const ks = us.get(Cs.name);
                    return (0, Ds.jsxs)(Rx.d, {
                      playerSocialPreview: Cs,
                      zIndex: Es.length - ts,
                      padDefaultFocus: (0, Ix.i)(Ts, Cs.name, ts),
                      status: ks && (0, Ds.jsx)(Ux.d, {
                        gameNameWithVariation: ks.gameNameWithVariation,
                        isPrivateLobby: ks.isPrivateLobby
                      }),
                      children: [(0, Ds.jsx)(cx.g, {
                        tooltipInner: (0, Ds.jsx)(Ds.Fragment, {
                          children: ss("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Ds.jsx)(ps.c, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Ms((0, Ix.g)(Xs, ts)), (0, rx.d)(Cs.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Ds.jsx)(Os.c, {
                            name: "check"
                          })
                        })
                      }), (0, Ds.jsx)(cx.g, {
                        tooltipInner: (0, Ds.jsx)(Ds.Fragment, {
                          children: ss("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Ds.jsx)(ps.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Ms((0, Ix.g)(Xs, ts)), (0, rx.d)(Cs.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Ds.jsx)(Os.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Cs.name}_${Cs.isError}`)
                  }))
                })
              })]
            }), (0, Ds.jsx)(Ux.i, {})]
          }), (0, Ds.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Ds.jsx)(gx.c, {
                label: ss("socialBar:party")
              }), (0, Ds.jsx)(Kx.e, {})]
            }), Yx.l && !ts && xs.length > 0 && (0, Ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Ds.jsx)(gx.c, {
                label: (0, Ds.jsxs)(Ds.Fragment, {
                  children: [(0, Ds.jsx)(Os.c, {
                    name: "wifi"
                  }), " ", ss("socialBar:sameNetwork")]
                }),
                meta: xs.length
              }), (0, Ds.jsx)(Lx.b, {
                players: xs,
                friends: os,
                followsLeader: Cs
              })]
            }), (0, Ds.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Hs && (0, Ds.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, Ds.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, Ds.jsx)(Os.c, {
                    name: "info-circle"
                  })
                }), (0, Ds.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ss("socialBar:locationIsHidden")
                })]
              }), (0, Ds.jsx)(gx.c, {
                label: (0, Ds.jsxs)(Ds.Fragment, {
                  children: [(0, Ds.jsx)(Os.c, {
                    name: Zx.d
                  }), " ", ss("socialBar:friends")]
                }),
                meta: (0, Ds.jsxs)(Ds.Fragment, {
                  children: [os.length, os.length >= (0, UC.c)(qs.getPlayerRanks()) && (0, Ds.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), ts && (0, Ds.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Ds.jsx)(Vs.b, {})
              }), !ts && 0 === os.length && (0, Ds.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriends")
              }), !ts && os.length > 0 && (0, Ds.jsx)("div", {
                className: "PlayerRows",
                children: (0, Ds.jsx)(SO.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [os],
                  children: os.map(((ss, ts) => (0, Ds.jsx)(Rx.d, {
                    playerSocialPreview: ss,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ss => {
                      uC.b.removeFriendFromState(ss)
                    },
                    zIndex: os.length - ts,
                    children: (0, Ds.jsx)(Rx.b, {
                      friend: ss,
                      followsLeader: Cs,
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
    var Nx = ts(4025),
      mx = ts(3717),
      jx = ts(5536),
      sD = ts(5540),
      CD = ts(36629),
      tD = ts(1419),
      kD = ts(4441);

    function oD(ss) {
      let {
        count: Cs,
        claiming: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return 0 === Cs ? null : (0, Ds.jsx)(ps.h, {
        className: "SeasonPassClaimAllButton",
        loading: ts,
        onClick: () => {
          jx.c.claimAll().catch((ss => {
            console.error("Failed to claim all season pass rewards", ss)
          }))
        },
        children: ks("seasonPass:claimAll", {
          count: Cs
        })
      })
    }

    function ED(ss) {
      let {
        view: Cs,
        claiming: ts,
        tabs: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), {
        userContext: Es
      } = (0, ws.b)(), {
        config: hs,
        state: ps,
        tier: xs,
        xpIntoTier: qs,
        xpForNextTier: fs
      } = Cs, Hs = Date.now(), Ts = (0, sD.j)(Cs, Hs), Ms = xs >= hs.tierCount, Xs = Ts && !Ms && fs > 0, As = fs > 0 && !Ms ? Math.min(100, qs / fs * 100) : 100, Ss = null !== Cs.xpBoost && Cs.xpBoost.endsAtMs > Hs ? Cs.xpBoost : null;
      return (0, Ds.jsxs)("header", {
        className: Ps()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== ks
        }),
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Ds.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Ds.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: os("seasonPass:titleSeason", {
                season: (0, Ap.z)(os, ps.seasonId)
              })
            }), (0, Ds.jsx)(cx.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Ds.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ds.jsx)("li", {
                  children: os("seasonPass:infoEarnXp", {
                    xp: CD.e
                  })
                }), (0, Ds.jsx)("li", {
                  children: os("seasonPass:infoTiers", {
                    xp: hs.xpPerTier,
                    tiers: hs.tierCount
                  })
                }), (0, Ds.jsx)("li", {
                  children: os("seasonPass:infoTracks")
                }), (0, Ds.jsx)("li", {
                  children: os("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Ds.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Ds.jsx)(Os.c, {
              name: "hourglass"
            }), " ", Ts ? os("seasonPass:endsIn", {
              time: (0, kD.c)((Cs.endsAtMs - Hs) / 6e4)
            }) : (0, Ap.d)(Cs.claimEndsAtMs, os, Hs)]
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Ds.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Ds.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: os("seasonPass:tier"),
              "aria-label": `${os("seasonPass:tier")} ${xs}`,
              children: xs
            }), (0, Ds.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(As),
              children: [(0, Ds.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${As}%`
                }
              }), (0, Ds.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [Ms && os("seasonPass:passComplete"), Xs && os("seasonPass:xpProgress", {
                  xp: qs,
                  xpForNextTier: fs
                })]
              })]
            }), Xs && (0, Ds.jsxs)(Ds.Fragment, {
              children: [(0, Ds.jsx)(Os.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Ds.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: xs + 1
              })]
            })]
          }), (0, Ds.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Ts && !Ms && Ss && (0, Ds.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Ds.jsx)(Os.c, {
                name: "angles-up"
              }), " ", os("seasonPass:xpBoostActive", {
                multiplier: Ss.multiplier,
                time: (0, kD.c)(Math.ceil((Ss.endsAtMs - Hs) / 6e4))
              })]
            }), Ts && !Ms && !Ss && (0, Ds.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: os("seasonPass:playToEarn")
            }), Es.type === tD.d.ANONYMOUS && (0, Ds.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: os("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Ds.jsx)(oD, {
          count: Cs.claimable.length,
          claiming: ts
        }), null !== ks && (0, Ds.jsx)(bE.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: os("seasonPass:title"),
          options: [{
            value: "pass",
            label: os("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${os("seasonPass:giftingTab")}`
          }],
          value: ks.value,
          onChange: ks.onChange,
          padTabs: "2"
        })]
      })
    }
    var PD = ts(5590),
      OD = ts(4375),
      zD = ts(4458),
      hD = ts(36610);
    var pD = ts(5448),
      xD = ts(5005),
      DD = ts(5008),
      qD = ts(36636),
      fD = ts(36643),
      HD = ts(36652);

    function TD(ss) {
      let {
        reward: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        userContext: ks
      } = (0, ws.b)(), os = (0, Ms.e)(), Es = ks.getOwnedCosmeticPacks(), Ps = (0, Ap.t)(Cs);
      if ("cosmetic" !== Cs.kind || null === Cs.pack || !Es.includes(Cs.pack) || null === Ps) return null;
      if (0 === Object.keys(Ps.cosmetics).length) return null;
      const hs = (0, HD.e)(ks.dailyDrop, Es),
        xs = (0, fD.g)(Ps.cosmetics, ks.getPlayerCosmetics(), Es, ((ss, Cs) => (0, HD.i)(hs, ss, Cs))),
        qs = 0 === xs.length;
      return (0, Ds.jsxs)(ps.c, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: qs,
        onClick: () => {
          (0, qD.e)(ks, xs), os()
        },
        children: [qs && (0, Ds.jsx)(Os.c, {
          name: "check"
        }), ts(qs ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function MD(ss, Cs, ts, ks) {
      const os = (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Ds.jsx)(PD.b, {
            reward: Cs
          })
        }), (0, Ds.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Ds.jsx)("b", {
            children: ss("seasonPass:skipCardTitle", {
              tier: ts
            })
          }), (0, Ds.jsx)("span", {
            children: ss("seasonPass:skipCardDetail", {
              reward: (0, Ap.l)(Cs, ss)
            })
          })]
        })]
      });
      return (0, bh.f)(ss("seasonPass:skipTitle"), os, ks, "seasonPassSkip")
    }
    async function wD(ss, Cs) {
      const ts = await jx.c.skipToTier(ss, Cs);
      return kC.premiumCurrencyWalletStore.refresh(), null === ts && (0, WC.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ss}:${Cs}`
      }), ts
    }

    function XD(ss) {
      let {
        reward: Cs,
        rewardKey: ts,
        tileState: os,
        claiming: Es,
        hasHyperRank: Ps,
        skipPrice: hs,
        confirmedSkipPrice: xs,
        onClaim: qs,
        closePreview: fs,
        reopenPreview: Hs
      } = ss;
      const {
        t: Ts
      } = (0, zs.F)(), Ms = (0, pC.usePurchasesAllowed)(), [ws, Xs] = (0, ks.useState)(!1), [As, Ss] = (0, ks.useState)(null), us = (0, ks.useRef)(!1), ns = (0, ks.useRef)(!0), {
        tier: vs
      } = ts;
      (0, ks.useEffect)((() => (ns.current = !0, () => {
        ns.current = !1
      })), []), (0, ks.useEffect)((() => {
        null === xs || us.current || (us.current = !0, Xs(!0), wD(vs, xs).then((ss => {
          ns.current ? (Xs(!1), Ss(ss)) : null !== ss && Bt.j.showMessage({
            translationKey: ss
          })
        })))
      }), [xs, vs]);
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === os && (0, Ds.jsx)(TD, {
            reward: Cs
          }), "claimable" === os && (0, Ds.jsx)(ps.h, {
            loading: Es,
            padDefaultFocus: !0,
            onClick: qs,
            children: Ts("seasonPass:claimShort")
          }), (null !== hs || ws) && (0, Ds.jsx)(ps.h, {
            className: "SeasonPassRewardPreviewSkip",
            loading: ws,
            padDefaultFocus: !0,
            onClick: () => {
              null !== hs && (async ss => {
                fs();
                const ts = await MD(Ts, Cs, vs, ss);
                Hs(ts ? ss : null)
              })(hs)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${vs}:${hs}`
            },
            children: (0, Ds.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Ts("seasonPass:skipToTier", {
                tier: vs
              }), (0, Ds.jsx)("span", {
                children: "\xb7"
              }), (0, Ds.jsx)(Xx.b, {
                amount: null !== hs && void 0 !== hs ? hs : xs
              })]
            })
          }), !Ps && Ms && (0, Ds.jsxs)(ps.q, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              fs(), (0, RC.m)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Cs.kind ? Cs.id : Cs.kind
            },
            children: [(0, Ds.jsx)(QO.c, {}), " ", Ts("homePage:getHyperRank")]
          })]
        }), null !== As && (0, Ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Ds.jsx)(Os.c, {
            name: "triangle-exclamation"
          }), " ", Ts(As)]
        })]
      })
    }
    let AD = null;

    function SD(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      uD((0, Ds.jsx)(lD, {
        reward: ss,
        rewardKey: Cs,
        confirmedSkipPrice: ts
      }))
    }

    function uD(ss) {
      const Cs = tC.NotificationProvider.showCustomPopup({
        body: ss
      });
      AD = Cs, Cs.getResult().finally((() => {
        AD === Cs && (AD = null)
      }))
    }

    function nD() {
      var ss;
      null === (ss = AD) || void 0 === ss || ss.tearDownNotification()
    }
    const vD = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function lD(ss) {
      var Cs;
      let {
        reward: ts,
        rewardKey: os,
        confirmedSkipPrice: Es
      } = ss;
      const {
        t: hs
      } = (0, zs.F)(), {
        userContext: ps
      } = (0, ws.b)(), xs = (0, jx.g)("listen"), qs = "loaded" === xs.status ? xs.view : null, fs = (0, Ap.y)(ts), Hs = (0, ks.useMemo)((() => null === fs ? (0, Ap.t)(ts) : null), [ts, fs]), {
        tier: Ts,
        track: Ms
      } = os, Xs = null !== qs && Ts === qs.config.tierCount, As = null !== (Cs = null === qs || void 0 === qs ? void 0 : qs.tileState(os)) && void 0 !== Cs ? Cs : null, Ss = (0, pD.f)((0, Ap.m)(ts));
      return (0, Ds.jsxs)("div", {
        className: Ps()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Ms}`, {
          SeasonPassRewardPreviewFinal: Xs
        }),
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ds.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: hs("seasonPass:previewTier", {
              tier: Ts
            })
          }), (0, Ds.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Ms ? (0, Ds.jsx)(QO.c, {}) : (0, Ds.jsx)(Os.c, {
              name: "star"
            }), hs("hyper" === Ms ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Xs && (0, Ds.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: hs("seasonPass:finalReward")
          })]
        }), (0, Ds.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Ap.l)(ts, hs)
        }), (0, Ds.jsxs)("div", {
          className: Ps()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Ss.src
          }),
          style: null !== Ss.src ? {
            "--previewGameArt": `url("${Ss.src}")`
          } : void 0,
          children: [null !== fs && (0, Ds.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Ds.jsx)(xD.d, {
              profileEffect: fs,
              name: ps.getPlayerName(),
              cosmetics: ps.getPlayerCosmetics()
            })
          }), null !== Hs && (0, Ds.jsx)(aD, {
            outfit: Hs
          }), null === fs && null === Hs && (0, Ds.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ds.jsx)(PD.b, {
              reward: ts
            })
          })]
        }), null !== qs && null !== As && "empty" !== As && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsxs)("div", {
            className: Ps()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${As}`),
            children: [(0, Ds.jsx)(Os.c, {
              name: vD[As]
            }), VD(hs, qs, os, As)]
          }), (0, Ds.jsx)(XD, {
            reward: ts,
            rewardKey: os,
            tileState: As,
            claiming: "loaded" === xs.status && xs.claimingKeys.has((0, sD.m)(os)),
            hasHyperRank: qs.state.hasHyperRank,
            skipPrice: (0, sD.j)(qs) && ("free" === Ms || qs.state.hasHyperRank) ? (0, zD.f)(qs.config, qs.state.xp, Ts) : null,
            confirmedSkipPrice: Es,
            onClaim: () => {
              jx.c.claim(os)
            },
            closePreview: nD,
            reopenPreview: ss => {
              SD(ts, os, ss)
            }
          })]
        })]
      })
    }

    function VD(ss, Cs, ts, ks) {
      let {
        tier: os,
        track: Es
      } = ts;
      const Ps = "hyper" === Es && !Cs.state.hasHyperRank;
      switch (ks) {
        case "claimed":
          return ss("seasonPass:claimed");
        case "claimable":
          return ss("seasonPass:previewClaimable");
        case "needsHyper":
          return ss("seasonPass:previewNeedsHyper");
        default:
          return (0, sD.j)(Cs) ? ss(Ps ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: os
          }) : ss("seasonPass:seasonOver")
      }
    }

    function GD(ss) {
      return void 0 !== ss && !((Cs = ss).endsWith("_none") || Cs === Jh.e);
      var Cs
    }

    function aD(ss) {
      let {
        outfit: Cs
      } = ss;
      const {
        userContext: ts
      } = (0, ws.b)(), os = (0, ks.useRef)(null), {
        previewEmote: Es,
        playEmote: Ps
      } = (0, DD.b)(), Os = Cs.emote;
      return (0, Ds.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Ds.jsx)(ks.Suspense, {
          fallback: (0, Ds.jsx)(Vs.b, {}),
          children: (0, Ds.jsx)(Gp.c, {
            ref: os,
            framing: "showcase",
            forcedCosmetics: Cs.cosmetics,
            turntableFromYaw: GD(Cs.cosmetics.cape) || GD(Cs.cosmetics.back) ? hD.d.showcase.yaw : null,
            iO: Es.id,
            emotePlaySeq: Es.seq,
            onReady: () => {
              var ss, Cs;
              null === (ss = os.current) || void 0 === ss || ss.resetCamera(), null === (Cs = os.current) || void 0 === Cs || Cs.setAllCosmetics(ts.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Os && Ps(Os)
            }
          })
        })
      })
    }

    function FD(ss) {
      let {
        waitingCount: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)();
      return (0, pC.usePurchasesAllowed)(), (0, hC.j)(), (0, IO.m)() ? (0, Ds.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Cs > 0 && (0, Ds.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Cs ? ts("seasonPass:hyperRewardWaiting") : ts("seasonPass:hyperRewardsWaiting", {
            count: Cs
          })
        }), (0, Ds.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Ds.jsxs)(ps.q, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, RC.m)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, Ds.jsx)(QO.c, {}), " ", ts("homePage:getHyperRank")]
          }), Cs > 0 && (0, Ds.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Cs
          })]
        })]
      }) : null
    }

    function BD(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)(), {
        config: os,
        state: Es
      } = Cs, Ps = os.tierCount, Os = (0, sD.j)(Cs) ? (0, zD.f)(os, Es.xp, Ps) : null, [hs, xs] = (0, ks.useState)(null), qs = (0, ks.useRef)(!0);
      if ((0, ks.useEffect)((() => (qs.current = !0, () => {
          qs.current = !1
        })), []), null === Os && null === hs) return null;
      return (0, Ds.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Ds.jsx)(cx.g, {
          tooltipInner: (0, Ds.jsx)("div", {
            className: "CircleInfoTooltip",
            children: ts(Es.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Ds.jsx)(ps.h, {
            loading: null !== hs,
            onClick: () => {
              null !== Os && null === hs && (async ss => {
                const Cs = (0, zD.e)(os, {
                  tier: Ps,
                  track: Es.hasHyperRank ? "hyper" : "free"
                });
                if (!await MD(ts, Cs, Ps, ss)) return;
                xs(ss);
                const ks = await wD(Ps, ss);
                qs.current && xs(null), null !== ks && Bt.j.showMessage({
                  translationKey: ks
                })
              })(Os)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ps}:${Os}`
            },
            children: (0, Ds.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [ts("seasonPass:unlockAll"), (0, Ds.jsx)("span", {
                children: "\xb7"
              }), (0, Ds.jsx)(Xx.b, {
                amount: null !== Os && void 0 !== Os ? Os : hs
              })]
            })
          })
        })
      })
    }
    var bD = ts(36660);

    function cD(ss) {
      var Cs, ts;
      let {
        view: os,
        claimingKeys: Es,
        hyperWaitingCount: Os,
        onClaim: hs
      } = ss;
      const {
        t: ps
      } = (0, zs.F)(), xs = (0, ks.useRef)(null), qs = (0, ks.useRef)(null);
      (0, vp.c)(qs);
      const {
        config: fs,
        tier: Hs,
        xpIntoTier: Ts,
        xpForNextTier: Ms,
        state: Xs
      } = os, As = (0, ws.b)().userContext.getOwnedCosmeticPacks(), Ss = (0, sD.j)(os), us = (0, ks.useRef)(!1), ns = null !== (Cs = null === (ts = os.claimable[0]) || void 0 === ts ? void 0 : ts.tier) && void 0 !== Cs ? Cs : Math.min(Hs + 1, fs.tierCount);
      (0, ks.useLayoutEffect)((() => {
        if (us.current) return;
        const ss = xs.current,
          Cs = ss.querySelector(`[data-tier="${ns}"]`).getBoundingClientRect(),
          ts = ss.getBoundingClientRect();
        ss.scrollLeft += Cs.left - ts.left - .3 * ss.clientWidth, ss.scrollTop += Cs.top - ts.top - .3 * ss.clientHeight
      }), [ns]), (0, ks.useEffect)((() => {
        const ss = xs.current;

        function Cs(Cs) {
          us.current = !0, Math.abs(Cs.deltaY) <= Math.abs(Cs.deltaX) || ss.scrollWidth <= ss.clientWidth || (Cs.preventDefault(), ss.scrollLeft += Cs.deltaY)
        }
        return ss.addEventListener("wheel", Cs, {
          passive: !1
        }), () => {
          ss.removeEventListener("wheel", Cs)
        }
      }), []);
      const vs = Ms > 0 ? Ts / Ms : 1;
      return (0, Ds.jsxs)("div", {
        className: Ps()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Xs.hasHyperRank
        }),
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Ds.jsxs)("div", {
            className: Ps()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Xs.hasHyperRank
            }),
            ref: qs,
            children: [(0, Ds.jsx)(OD.c, {
              track: "hyper",
              name: ps("seasonPass:hyperTrack"),
              locked: !Xs.hasHyperRank
            }), !Xs.hasHyperRank && (0, Ds.jsx)(FD, {
              waitingCount: Os
            })]
          }), (0, Ds.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Ds.jsx)(OD.c, {
              track: "free",
              name: ps("seasonPass:freeTrack")
            })
          })]
        }), (0, Ds.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: xs,
          onPointerDown: () => {
            us.current = !0
          },
          children: (0, Ds.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [fs.tiers.map((ss => {
              const Cs = ss.tier,
                ts = function(ss, Cs, ts) {
                  if (ss <= Cs) return "reached";
                  return ts && ss === Cs + 1 ? "earning" : "locked"
                }(Cs, Hs, Ss),
                ks = "earning" === ts;
              return (0, Ds.jsx)(KD, {
                tierRewards: ss,
                final: Cs === fs.tierCount,
                nodeState: ts,
                progress: ks ? vs : 0,
                freeState: os.tileState({
                  tier: Cs,
                  track: "free"
                }),
                hyperState: os.tileState({
                  tier: Cs,
                  track: "hyper"
                }),
                freeClaiming: Es.has((0, sD.m)({
                  tier: Cs,
                  track: "free"
                })),
                hyperClaiming: Es.has((0, sD.m)({
                  tier: Cs,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Ap.g)(fs, {
                  tier: Cs,
                  track: "free"
                }, As),
                hyperOwnedSuperGems: (0, Ap.g)(fs, {
                  tier: Cs,
                  track: "hyper"
                }, As),
                hasHyperRank: Xs.hasHyperRank,
                onClaim: hs
              }, Cs)
            })), (0, Ds.jsx)(BD, {
              view: os
            })]
          })
        })]
      })
    }
    const KD = (0, ks.memo)((function(ss) {
      let {
        tierRewards: Cs,
        final: ts,
        nodeState: ks,
        progress: os,
        freeState: Es,
        hyperState: Os,
        freeClaiming: zs,
        hyperClaiming: hs,
        freeOwnedSuperGems: ps,
        hyperOwnedSuperGems: xs,
        hasHyperRank: qs,
        onClaim: fs
      } = ss;
      const {
        tier: Hs
      } = Cs;
      return (0, Ds.jsxs)("div", {
        className: Ps()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: ts
        }),
        "data-tier": Hs,
        children: [(0, Ds.jsx)(LD, {
          tier: Hs,
          track: "hyper",
          reward: Cs.hyper,
          tileState: Os,
          claiming: hs,
          ownedSuperGems: xs,
          hyperMark: RD(qs, Os),
          final: ts,
          onClaim: fs
        }), (0, Ds.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Ds.jsx)("span", {
            className: Ps()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === ks
            }),
            children: "earning" === ks && (0, Ds.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * os + "%"
              }
            })
          }), (0, Ds.jsx)("span", {
            className: Ps()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === ks
            })
          }), (0, Ds.jsx)(bD.e, {
            tier: Hs,
            state: ks,
            progress: os
          })]
        }), (0, Ds.jsx)(LD, {
          tier: Hs,
          track: "free",
          reward: Cs.free,
          tileState: Es,
          claiming: zs,
          ownedSuperGems: ps,
          hyperMark: null,
          final: ts,
          onClaim: fs
        })]
      })
    }));

    function RD(ss, Cs) {
      return ss ? null : "claimed" === Cs ? "bolt" : "padlock"
    }

    function LD(ss) {
      let {
        tier: Cs,
        track: ts,
        reward: ks,
        tileState: os,
        claiming: Es,
        ownedSuperGems: Ps,
        hyperMark: Os,
        final: hs,
        onClaim: ps
      } = ss;
      const {
        t: xs
      } = (0, zs.F)();
      return ks ? (0, Ds.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${ts}`,
        children: (0, Ds.jsx)(PD.c, {
          reward: ks,
          tileState: os,
          track: ts,
          size: "large",
          onClaim: () => {
            ps({
              tier: Cs,
              track: ts
            })
          },
          claiming: Es,
          hyperMark: Os,
          ownedSuperGems: Ps,
          onPreview: () => {
            SD(ks, {
              tier: Cs,
              track: ts
            })
          },
          children: hs && (0, Ds.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: xs("seasonPass:finalReward")
          })
        })
      }) : (0, Ds.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${ts}`
      })
    }
    var gD = ts(6118),
      UD = ts(4434);

    function yD(ss, Cs) {
      return null === ss ? {
        name: Cs("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : WD(ss)
    }

    function WD(ss) {
      var Cs;
      return {
        name: null !== (Cs = Vh.c[ss].displayName) && void 0 !== Cs ? Cs : ss,
        previewUrl: (0, UD.e)(ss)
      }
    }

    function iD(ss) {
      let {
        className: Cs,
        onBeforeOpen: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return (0, pC.usePurchasesAllowed)() ? (0, Ds.jsxs)(ps.h, {
        className: Cs,
        onClick: () => {
          null === ts || void 0 === ts || ts(), (0, RC.m)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Ds.jsx)(Os.c, {
          name: "gift"
        }), " ", ks("store:sendGift")]
      }) : null
    }

    function rD(ss, Cs, ts) {
      let ks = null;
      return null !== ts && (ks = ts.unlocked[Cs] ? 0 : ss.superGems - ts.superGems), {
        pack: ss.pack,
        earnedBy: (0, Ds.jsx)(Xx.b, {
          amount: ss.superGems
        }),
        toGo: ks
      }
    }

    function ZD(ss, Cs) {
      uD((0, Ds.jsx)(QD, {
        prize: ss,
        accruing: Cs
      }))
    }

    function QD(ss) {
      let {
        prize: {
          pack: Cs,
          earnedBy: ts,
          toGo: os
        },
        accruing: Es
      } = ss;
      const {
        t: hs
      } = (0, zs.F)(), ps = yD(Cs, hs), xs = (0, ks.useMemo)((() => null === Cs ? null : (0, Ap.i)(Cs)), [Cs]), qs = function(ss, Cs, ts) {
        if (null === Cs) return null;
        if (0 === Cs) return ss("seasonPass:giftingUnlocked");
        return ts ? ss("seasonPass:giftingPreviewLocked", {
          superGems: Cs.toLocaleString()
        }) : ss("seasonPass:seasonOver")
      }(hs, os, Es);
      return (0, Ds.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ds.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: ts
          }), (0, Ds.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Ds.jsx)(Os.c, {
              name: "gift"
            }), hs("seasonPass:giftingTab")]
          })]
        }), (0, Ds.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: ps.name
        }), (0, Ds.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== xs && (0, Ds.jsx)(aD, {
            outfit: xs
          }), null === xs && (0, Ds.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ds.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== ps.previewUrl && (0, Ds.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: ps.previewUrl,
                alt: "",
                draggable: !1
              }), null === ps.previewUrl && (0, Ds.jsx)(Os.c, {
                name: "crown"
              })]
            })
          })]
        }), null === Cs && (0, Ds.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: hs("seasonPass:giftingUltraCharacterText")
        }), null !== qs && (0, Ds.jsxs)("div", {
          className: Ps()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === os
          }),
          children: [(0, Ds.jsx)(Os.c, {
            name: 0 === os ? "check" : "lock"
          }), qs]
        }), 0 !== os && Es && (0, Ds.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Ds.jsx)(iD, {
            onBeforeOpen: nD
          })
        })]
      })
    }

    function JD(ss) {
      let {
        config: Cs,
        own: ts,
        accruing: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)();
      return (0, Ds.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Ds.jsxs)("div", {
          children: [(0, Ds.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Ds.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: os("seasonPass:giftingExplainerTitle")
            }), (0, Ds.jsx)(cx.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Ds.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ds.jsx)("li", {
                  children: os("seasonPass:giftingUltraCharacterText")
                }), (0, Ds.jsx)("li", {
                  children: os("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Ds.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: os("seasonPass:giftingExplainerText")
          })]
        }), (0, Ds.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Cs.tiers.map(((ss, Cs) => (0, Ds.jsx)(ID, {
            prize: rD(ss, Cs, ts),
            accruing: ks
          }, ss.pack))), (0, Ds.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), (0, Ds.jsx)(ID, {
            prize: {
              pack: Cs.topPack,
              earnedBy: os("seasonPass:giftingTopPlaces", {
                places: Cs.topPackPlaces
              }),
              toGo: null !== ts && void 0 !== ts && ts.topPackOwned ? 0 : null
            },
            accruing: ks
          }), (0, Ds.jsx)(ID, {
            prize: {
              pack: null,
              earnedBy: os("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: ks
          })]
        }), ks && (0, Ds.jsx)(iD, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function ID(ss) {
      let {
        prize: Cs,
        accruing: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)(), os = yD(Cs.pack, ks);
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: Ps()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Cs.pack
        }),
        onClick: () => {
          ZD(Cs, ts)
        },
        children: [(0, Ds.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== os.previewUrl && (0, Ds.jsx)("img", {
            src: os.previewUrl,
            alt: "",
            draggable: !1
          }), null === os.previewUrl && (0, Ds.jsx)(Os.c, {
            name: "crown"
          })]
        }), (0, Ds.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: os.name
        }), (0, Ds.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Cs.earnedBy
        })]
      })
    }
    var YD = ts(6122),
      dD = ts(4455);

    function eD(ss) {
      let {
        leaderboard: Cs,
        config: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)(), os = (0, gD.e)(Cs), Es = (0, UD.e)(ts.topPack), hs = (0, YD.h)(ts.tiers, Cs.own.superGems) ? Cs.own.superGems : null, ps = ts.tiers.length;
      return (0, Ds.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Ds.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: ks("seasonPass:giftingLeaderboard")
        }), 0 === Cs.entries.length && (0, Ds.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: ks("seasonPass:giftingEmpty")
        }), Cs.entries.length > 0 && (0, Ds.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Cs.entries.map((ss => (0, Ds.jsxs)("li", {
            className: Ps()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: ss.isOwn,
              SeasonGiftingRowTop: null !== ss.topPlace
            }),
            children: [(0, Ds.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ss.rank
            }), (0, Ds.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, Ds.jsx)(dh.e, {
                playerSocialPreview: {
                  ...ss.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === ss.topPlace && (0, Ds.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: ks("seasonPass:giftingWinsCharacter"),
              "aria-label": ks("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, Ds.jsx)(Os.c, {
                name: "crown"
              })
            }), null !== ss.topPlace && null !== Es && (0, Ds.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Es,
              alt: ks("seasonPass:giftingWinsCape"),
              title: ks("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, Ds.jsx)(ND, {
              superGems: ss.superGems,
              lastTier: ps
            })]
          }, ss.player.name)))
        }), null !== os && (0, Ds.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof os && (0, Ds.jsxs)(Ds.Fragment, {
            children: [(0, Ds.jsx)("span", {
              className: "SeasonGiftingRank",
              children: os.toLocaleString()
            }), (0, Ds.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: ks("seasonPass:giftingYou")
            })]
          }), "unnumbered" === os && (0, Ds.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ks("seasonPass:giftingYou")
          }), "unranked" === os && (0, Ds.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ks("seasonPass:giftingNotRanked", {
              places: dD.e.toLocaleString()
            })
          }), (0, Ds.jsx)(ND, {
            superGems: hs,
            lastTier: ps
          })]
        })]
      })
    }

    function ND(ss) {
      let {
        superGems: Cs,
        lastTier: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return null === Cs ? (0, Ds.jsx)(cx.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: ks("seasonPass:giftingTotalsHidden", {
          tier: ts
        })
      }) : (0, Ds.jsx)(Xx.b, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Cs
      })
    }

    function mD(ss) {
      let {
        config: Cs,
        own: ts,
        accruing: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), {
        superGems: hs,
        unlocked: ps
      } = ts, xs = Cs.tiers[Cs.tiers.length - 1], qs = ps.every(Boolean), fs = Math.min((0, YD.e)(Cs.tiers, hs), Cs.tiers.length - 1);
      return (0, Ds.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Ds.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Es("seasonPass:giftingYourGifts")
          }), qs && os && (0, Ds.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Es("seasonPass:giftingAllUnlocked")
          }), !os && (0, Ds.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Es("seasonPass:seasonOver")
          })]
        }), (0, Ds.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Es("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": xs.superGems,
          "aria-valuenow": Math.min(hs, xs.superGems),
          "aria-valuetext": Es("seasonPass:giftingTotalA11y", {
            superGems: hs.toLocaleString()
          })
        }), (0, Ds.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Cs.tiers.map(((ss, zs) => {
            const xs = WD(ss.pack),
              qs = (0, gD.b)(Cs.tiers, zs, hs);
            return (0, Ds.jsxs)(ks.Fragment, {
              children: [(0, Ds.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Ds.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * qs + "%"
                  }
                }), zs === fs && (0, Ds.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": qs
                  },
                  children: (0, Ds.jsx)(Xx.b, {
                    amount: hs
                  })
                })]
              }), (0, Ds.jsxs)("button", {
                type: "button",
                className: Ps()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: ps[zs]
                }),
                onClick: () => {
                  ZD(rD(ss, zs, ts), os)
                },
                children: [(0, Ds.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Ds.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Es("seasonPass:previewTier", {
                      tier: zs + 1
                    })
                  }), null !== xs.previewUrl && (0, Ds.jsx)("img", {
                    src: xs.previewUrl,
                    alt: "",
                    draggable: !1
                  }), ps[zs] && (0, Ds.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Es("seasonPass:giftingUnlocked"),
                    children: (0, Ds.jsx)(Os.c, {
                      name: "check"
                    })
                  })]
                }), (0, Ds.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: xs.name
                }), (0, Ds.jsx)(Xx.b, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ss.superGems
                })]
              })]
            }, ss.pack)
          }))
        })]
      })
    }
    var jD = ts(6129);

    function sq(ss) {
      let {
        seasonId: Cs,
        config: ts,
        accruing: ks
      } = ss;
      const {
        t: os
      } = (0, zs.F)(), {
        state: Es,
        retry: Ps
      } = (0, jD.d)(Cs, !0), Os = (0, ws.b)().userContext.getOwnedCosmeticPacks(), hs = "loaded" === Es.status ? {
        superGems: Es.leaderboard.own.superGems,
        unlocked: (0, gD.f)(ts.tiers, Es.leaderboard.own.superGems, Os),
        topPackOwned: Os.includes(ts.topPack)
      } : null;
      return (0, Ds.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Ds.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Es.status && (0, Ds.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Ds.jsx)(Vs.b, {})
          }), "error" === Es.status && (0, Ds.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Ds.jsxs)("div", {
              className: "SeasonPassScreenNotice",
              children: [(0, Ds.jsx)("p", {
                className: "SeasonPassScreenMessage",
                children: os("seasonPass:errorLoadGifting")
              }), (0, Ds.jsx)(ps.c, {
                className: "SeasonPassScreenRetry",
                onClick: Ps,
                children: os("seasonPass:retry")
              })]
            })
          }), "loaded" === Es.status && null !== hs && (0, Ds.jsxs)(Ds.Fragment, {
            children: [(0, Ds.jsx)(mD, {
              config: ts,
              own: hs,
              accruing: ks
            }), (0, Ds.jsx)(eD, {
              leaderboard: Es.leaderboard,
              config: ts
            })]
          })]
        }), (0, Ds.jsx)(JD, {
          config: ts,
          own: hs,
          accruing: ks
        })]
      })
    }

    function Cq(ss) {
      let {
        show: Cs
      } = ss;
      return Cs ? (0, Ds.jsx)(tq, {}) : null
    }

    function tq() {
      const {
        t: ss
      } = (0, zs.F)(), Cs = (0, jx.g)();
      (0, ks.useEffect)((() => nD), []);
      const [ts, os] = (0, mx.f)((ss => {
        (0, WC.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ss
        })
      }));
      return (0, Ds.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Cs.status && (0, Ds.jsx)(Vs.b, {}), "error" === Cs.status && (0, Ds.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, Ds.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: ss("seasonPass:errorLoad")
          }), (0, Ds.jsx)(ps.c, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              jx.c.retry()
            },
            children: ss("seasonPass:retry")
          })]
        }), "noSeason" === Cs.status && (0, Ds.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Ds.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Ap.f)(ss)
          })
        }), "loaded" === Cs.status && (0, Ds.jsx)(kq, {
          view: Cs.view,
          claimingKeys: Cs.claimingKeys,
          tab: ts,
          onTabChange: os
        })]
      })
    }

    function kq(ss) {
      let {
        view: Cs,
        claimingKeys: ts,
        tab: ks,
        onTabChange: os
      } = ss;
      const {
        t: Es
      } = (0, zs.F)(), Os = Cs.config.gifting, hs = null !== Os && "gifting" === ks, ps = Cs.config.tiers.filter((ss => "needsHyper" === Cs.tileState({
        tier: ss.tier,
        track: "hyper"
      }))).length, xs = ts.size > 0;
      return (0, Ds.jsxs)("div", {
        className: Ps()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: hs
        }),
        children: [(0, Ds.jsx)(ED, {
          view: Cs,
          claiming: xs,
          tabs: null !== Os ? {
            value: ks,
            onChange: os
          } : null
        }), hs && (0, Ds.jsx)(sq, {
          seasonId: Cs.state.seasonId,
          config: Os,
          accruing: (0, sD.j)(Cs)
        }, Cs.state.seasonId), !hs && (0, Ds.jsxs)(Ds.Fragment, {
          children: [(0, Ds.jsx)(cD, {
            view: Cs,
            claimingKeys: ts,
            hyperWaitingCount: ps,
            onClaim: oq
          }), (0, Ds.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, Ds.jsx)(oD, {
              count: Cs.claimable.length,
              claiming: xs
            }), !Cs.state.hasHyperRank && (0, Ds.jsx)(FD, {
              waitingCount: ps
            })]
          })]
        })]
      })
    }

    function oq(ss) {
      jx.c.claim(ss).catch((ss => {
        console.error("Failed to claim season pass reward", ss)
      }))
    }
    var Eq = ts(3667),
      Pq = ts(6536);
    var Oq = ts(4736),
      zq = ts(36664);
    const hq = (0, ts(3995).c)() ? {
        Label: (0, ks.lazy)((() => Promise.all([ts.e(277), ts.e(336), ts.e(276), ts.e(278), ts.e(337), ts.e(335)]).then((() => ts(44451))).then((ss => ({
          default: ss.AchievementsTabLabel
        }))))),
        Shown: (0, ks.lazy)((() => Promise.all([ts.e(277), ts.e(336), ts.e(276), ts.e(278), ts.e(337), ts.e(335)]).then((() => ts(44451))).then((ss => ({
          default: ss.AchievementsTabShown
        }))))),
        Body: (0, ks.lazy)((() => Promise.all([ts.e(277), ts.e(336), ts.e(276), ts.e(278), ts.e(337), ts.e(335)]).then((() => ts(44451)))))
      } : null,
      pq = ss => {
        let {
          action: Cs,
          padAction: ts
        } = ss;
        const {
          isTouchScreen: ks
        } = (0, as.j)(["isTouchScreen"]), os = (0, Ao.z)();
        return ks && !os ? null : (0, Ds.jsx)(Do.e, {
          className: "EverythingMenuTabKey",
          noaAction: Cs,
          padHidesKey: !0,
          padMenuShortcut: ts
        })
      },
      xq = (0, ks.memo)((function() {
        const {
          t: ss
        } = (0, zs.F)(), {
          gameState: Cs,
          openEverythingMenuName: ts,
          crosshairGameView: Es,
          everythingMenuOverLoadingScreen: Os
        } = (0, as.j)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: hs
        } = (0, ws.b)(), xs = (0, fP.l)(Date.now()), qs = (0, pC.usePurchasesAllowed)(), fs = (0, RC.H)(), {
          view: Hs
        } = (0, Gt.x)(), Ts = "dot" === fs || null === fs && "ready" === (null === Hs || void 0 === Hs ? void 0 : Hs.kind), Ms = (ss, Cs) => (0, Ds.jsx)(pq, {
          action: ss,
          padAction: Cs
        }), [Xs, As] = (0, ks.useState)(null), [us, ns] = (0, ks.useState)(null), vs = (0, ks.useRef)(null), ls = (0, ks.useRef)(null);
        (0, ks.useEffect)((() => {
          var ss;
          const Cs = null === (ss = ls.current) || void 0 === ss ? void 0 : ss.querySelector(".EverythingMenuTabActive");
          null === Cs || void 0 === Cs || Cs.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [ts]);
        const Vs = {
            ..."inGame" === Cs ? {} : (0, ps.X)({
              focusOnClick: !1
            }),
            ...uP.f
          },
          Gs = ss => {
            const Cs = (0, nP.i)((Cs => {
              (0, ps.T)(Cs.currentTarget), as.c.set({
                openEverythingMenuName: ss
              })
            }), "pointerup");
            return {
              ...Vs,
              onPointerDown: ss => {
                Vs.onPointerDown(ss), Cs.onPointerDown(ss)
              },
              onPointerUp: ss => {
                Vs.onPointerUp(ss), Cs.onPointerUp(ss)
              },
              onClick: Cs.onClick
            }
          },
          Fs = hq && (0, Ds.jsx)("div", {
            ...Gs(dC.s),
            "data-pad-tab": !0,
            "data-pad-selected": ts === dC.s ? "true" : void 0,
            className: Ps()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: ts === dC.s
            }),
            children: (0, Ds.jsx)(ks.Suspense, {
              fallback: null,
              children: (0, Ds.jsx)(hq.Label, {})
            })
          }),
          Bs = null !== ts;
        (0, ks.useEffect)((() => {
          ts === dC.l.CUSTOMISATION ? (0, WC.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Eq.f)()
          }) : null === ts && as.c.get("everythingMenuOverLoadingScreen") && as.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [ts]);
        const bs = ts !== dC.l.COSMETIC_SHOP && !Es,
          Ks = ts === dC.l.SHOP;
        async function Rs() {
          await async function() {
            if (!Xs) return;
            await Xs(), As(null)
          }(), as.c.set({
            openEverythingMenuName: null
          })
        }
        const Ls = (0, ks.useRef)(null),
          gs = (0, ks.useCallback)((() => null !== Ls.current && (0, Fx.f)(Ls.current)), []);

        function Us() {
          gs() || Rs()
        }(0, ks.useEffect)((() => (0, Ah.H)(gs)), [gs]);
        const ys = (0, ks.useMemo)((() => "inGame" === Cs ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              (0, ax.b)()
            }
          } : (0, cs.isDiscordClient)() ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              YC.l.discordActivity().then((ss => {
                ss.exit("User exited the game")
              }))
            }
          } : null), [Cs, ss]),
          Ws = Bs && !Es,
          is = "inGame" !== Cs,
          rs = Ws && is,
          Zs = is || ts === dC.s;
        (0, ks.useLayoutEffect)((() => {
          if (rs) return as.c.set({
            menuCoversPage: !0
          }), () => {
            as.c.set({
              menuCoversPage: !1
            })
          }
        }), [rs]);
        const Qs = (0, ks.useRef)(null);
        ! function(ss, Cs) {
          (0, ks.useEffect)((() => {
            var ts;
            const ks = (0, Pq.f)();
            if (!Cs || null === ks || !(0, Pq.b)({
                site: cs.siteUsed,
                isMobileApp: (0, Ss.isMobileApp)(),
                isTouchScreen: as.c.get("isTouchScreen")
              })) return;
            const os = null === (ts = ss.current) || void 0 === ts ? void 0 : ts.querySelector(".EverythingMenuBackButton");
            return os ? ks(os) : void 0
          }), [ss, Cs])
        }(Qs, Ws && !(0, Ah.k)(ts) && "inGame" === Cs);
        const Is = (0, Ds.jsx)("div", {
          className: Ps()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== us
          }),
          onClick: Us,
          children: (0, Ds.jsx)(ps.e, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Ds.jsx)(vP.b, {
          showing: Bs,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: Ks,
          doGameplayStartStopOnShow: "inGame" === Cs,
          children: (0, Ds.jsx)(VP.b, {
            className: Ps()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Os
            }),
            show: Ws,
            children: (0, Ds.jsx)(lP.c, {
              close: Us,
              togglePointerLock: !1,
              children: (0, Ds.jsxs)("div", {
                className: "EverythingMenu",
                ref: Qs,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Zs ? "1" : "0.85"
                },
                children: [!(0, Ah.k)(ts) && (0, Ds.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Ds.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [ys && (0, Ds.jsx)(ps.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        ys.onClick()
                      },
                      children: ys.text
                    }), Bs && qs && (0, Ds.jsx)("div", {
                      ...Vs,
                      className: "EverythingMenuWallet",
                      title: ss("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, RC.m)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Ds.jsx)(Gx.e, {})
                    })]
                  }), (0, Ds.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: ls,
                    "data-pad-tabs": "1",
                    children: [(0, Ds.jsxs)("div", {
                      ...Gs(dC.l.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": ts === dC.l.SETTINGS ? "true" : void 0,
                      className: Ps()("EverythingMenuTab", {
                        EverythingMenuTabActive: ts === dC.l.SETTINGS
                      }),
                      children: [ss("general:settings"), Ms("OpenSettings", "pause")]
                    }), (0, Ds.jsxs)("div", {
                      ...Gs(dC.l.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": ts === dC.l.CUSTOMISATION ? "true" : void 0,
                      className: Ps()("EverythingMenuTab", {
                        EverythingMenuTabActive: ts === dC.l.CUSTOMISATION
                      }),
                      children: [ss("general:player"), Ms("OpenCharacterCustomization")]
                    }), Ss.featureFlags.useSocialFeatures && (0, Ds.jsxs)("div", {
                      ...Gs(dC.l.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": ts === dC.l.SOCIAL ? "true" : void 0,
                      className: Ps()("EverythingMenuTab", {
                        EverythingMenuTabActive: ts === dC.l.SOCIAL
                      }),
                      ...(0, WC.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, ts === dC.l.SOCIAL),
                      children: [ss("socialBar:social"), (0, Ds.jsx)(Nx.b, {})]
                    }), xs && (0, Ds.jsx)("div", {
                      ...Gs(dC.l.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": ts === dC.l.SEASON_PASS ? "true" : void 0,
                      className: Ps()("EverythingMenuTab", {
                        EverythingMenuTabActive: ts === dC.l.SEASON_PASS
                      }),
                      children: (0, Ap.z)(ss, xs.seasonId)
                    }), Fs && hq && (0, Ds.jsx)(ks.Suspense, {
                      fallback: Fs,
                      children: (0, Ds.jsx)(hq.Shown, {
                        children: Fs
                      })
                    }), (0, Gt.t)(Hs) && (0, Ds.jsxs)("div", {
                      ...Gs(dC.l.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": ts === dC.l.COSMETIC_SHOP ? "true" : void 0,
                      className: Ps()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: ts === dC.l.COSMETIC_SHOP
                      }),
                      children: [(0, Ds.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ss("store:title")
                      }), "new" === fs && (0, Ds.jsx)(np, {}), Ts && (0, Ds.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Cs && (0, Ds.jsxs)("div", {
                      ...Gs(dC.l.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": ts === dC.l.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Ps()("EverythingMenuTab", {
                        EverythingMenuTabActive: ts === dC.l.LOBBY_LEADERBOARD
                      }),
                      children: [ss("general:lobby"), Ms("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Ds.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Is
                  })]
                }), (0, Ah.k)(ts) && null === us && Is, (0, Ah.k)(ts) && null !== us && (0, os.createPortal)(Is, us), (0, Ds.jsxs)("div", {
                  ref: Ls,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, Ds.jsx)(DP, {
                    show: ts === dC.l.SETTINGS,
                    setBeforeResumeCallback: As
                  }), (0, Ds.jsx)(XP, {
                    show: ts === dC.l.CUSTOMISATION
                  }), (0, Ds.jsx)(Bz.Provider, {
                    value: ns,
                    children: (0, Ds.jsx)(ks.Suspense, {
                      fallback: null,
                      children: (0, Ds.jsx)(fh, {
                        show: ts === dC.l.SHOP
                      })
                    })
                  }), (0, Ds.jsx)(vh, {
                    show: ts === dC.l.LOBBY_LEADERBOARD
                  }), qs && (0, Ds.jsx)(Vx, {
                    show: ts === dC.l.COSMETIC_SHOP
                  }), !qs && (0, Ds.jsx)(qx, {
                    show: ts === dC.l.COSMETIC_SHOP
                  }), (0, Ds.jsx)(dx, {
                    show: ts === dC.l.SOCIAL
                  }), (0, Ds.jsx)(Cq, {
                    show: ts === dC.l.SEASON_PASS
                  }), hq && ts === dC.s && (0, Ds.jsx)(ks.Suspense, {
                    fallback: null,
                    children: (0, Ds.jsx)(hq.Body, {})
                  })]
                }), (0, Ds.jsx)(ks.Suspense, {
                  fallback: null,
                  children: (0, Ds.jsx)(zq.h, {})
                }), !(0, Ss.isMobileApp)() && (0, Oq.g)() && (0, GP.e)(hs.getPlayerRanks()) && (0, Ds.jsx)(VP.b, {
                  ref: vs,
                  className: Ps()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Ks
                  }),
                  show: bs,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Ds.jsx)(Bx.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: vs
                    },
                    showing: Bs && bs,
                    verticalAlign: "center",
                    horizontalAlign: Ks ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36621: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs,
      f: () => Ts
    });
    ts(36624);
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1428),
      Os = ts(1766),
      zs = ts(4093),
      hs = ts(1679),
      ps = ts(3790),
      xs = ts(4884),
      Ds = ts(3435),
      qs = ts(1516);

    function fs(ss) {
      let {
        endsAt: Cs,
        className: ts,
        children: ks
      } = ss;
      return (0, qs.jsxs)("span", {
        className: Es()("NewPlayerDealClock", ts),
        children: [(0, qs.jsx)(hs.c, {
          name: "hourglass"
        }), (0, qs.jsx)(zs.g, {
          toTime: Cs
        }), ks]
      })
    }

    function Hs(ss) {
      let {
        offered: Cs,
        needsLogin: ts,
        busy: ks,
        highlight: os,
        lit: zs,
        onBuy: hs
      } = ss;
      const {
        t: fs
      } = (0, Ps.F)(), {
        pack: Hs
      } = Cs, Ts = (0, xs.f)(Cs.package);
      return (0, qs.jsxs)("div", {
        className: Es()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: os
        }),
        children: [(0, qs.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [zs && (0, qs.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, qs.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, qs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, qs.jsx)("img", {
            src: Ds.c[Cs.tier],
            alt: "",
            draggable: !1
          }), (0, qs.jsx)("span", {
            className: "NewPlayerDealTag",
            children: fs("newPlayerDeal:tag")
          })]
        }), (0, qs.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, qs.jsx)(ps.b, {
            className: "NewPlayerDealPackAmount",
            amount: Hs.gems
          }), (0, qs.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: fs("newPlayerDeal:split", {
              usual: Hs.usualGems.toLocaleString(),
              bonus: (Hs.gems - Hs.usualGems).toLocaleString()
            })
          })]
        }), (0, qs.jsx)(Os.h, {
          className: "NewPlayerDealBuy",
          loading: ks,
          onClick: hs,
          ariaLabel: fs("newPlayerDeal:buyLabel", {
            amount: Hs.gems.toLocaleString(),
            price: Ts
          }),
          children: fs(ts ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Ts
          })
        })]
      })
    }

    function Ts(ss) {
      let {
        view: Cs,
        needsLogin: ts,
        busy: os,
        highlight: Os,
        lit: zs = !1,
        limitBelow: hs = !0,
        onBuy: ps
      } = ss;
      const {
        t: xs
      } = (0, Ps.F)();
      return (0, qs.jsxs)("div", {
        className: Es()("NewPlayerDealPacks", Cs.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Cs.packs.map(((ss, Cs) => (0, qs.jsxs)(ks.Fragment, {
          children: [Cs > 0 && (0, qs.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, qs.jsx)("i", {})
          }), (0, qs.jsx)(Hs, {
            offered: ss,
            needsLogin: ts,
            busy: os,
            highlight: Os === ss.pack.packageId,
            lit: zs,
            onBuy: () => {
              ps(ss)
            }
          })]
        }, ss.pack.packageId))), hs && (0, qs.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, qs.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: xs("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36627: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => us,
      d: () => vs
    });
    ts(36624);
    var ks = ts(4873),
      os = ts(1803),
      Es = ts(4862),
      Ps = ts(4839),
      Os = ts(4345),
      zs = ts(4359),
      hs = ts(1428),
      ps = ts(1636),
      xs = ts(1343),
      Ds = ts(1766),
      qs = ts(1679),
      fs = ts(3790),
      Hs = ts(4117),
      Ts = ts(4076),
      Ms = ts(4081),
      ws = ts(4085),
      Xs = ts(1516);
    const As = new Os.d(zs.getBillingClient, zs.addPurchaseRecordListener);

    function Ss(ss, Cs) {
      null !== ss && (0, Ts.m)(ss) || ((0, os.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Cs.pack.packageId}`
      }), null !== ss && (0, Ts.p)(ss), us(Cs.pack.gems))
    }

    function us(ss) {
      ps.NotificationProvider.showCustomPopup({
        body: Cs => (0, Xs.jsx)(ns, {
          gems: ss,
          close: Cs
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ns(ss) {
      let {
        gems: Cs,
        close: ts
      } = ss;
      const {
        t: ks
      } = (0, hs.F)();
      return (0, Xs.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Xs.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Xs.jsx)(qs.c, {
            name: "circle-check"
          }), (0, Xs.jsx)(fs.b, {
            amount: Cs
          }), (0, Xs.jsx)("span", {
            children: ks("newPlayerDeal:added")
          })]
        }), (0, Xs.jsx)(Ds.h, {
          className: "NewPlayerDealAddedOk",
          onClick: ts,
          children: ks("general:ok")
        })]
      })
    }

    function vs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: ts
      } = (0, xs.b)(), os = (ss, ts) => {
        Cs(), (0, Es.b)(ss, ts, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Os,
        notice: hs,
        buy: ps
      } = (0, Ps.c)(os), Ds = (0, zs.usePageBillingEligible)(ts), qs = (0, Ms.j)(), fs = null === qs ? !Ds : qs.guest && !ts.isLoggedIn();
      return {
        purchaseUnderWay: Os,
        notice: hs,
        needsLogin: fs,
        buyPack: function(Cs, Es) {
          (0, Ts.u)("new_player_deal.buy", (0, ws.d)(Cs.arm, ss, Es.pack.packageId)), null === qs ? ps(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(Es), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, Cs, ts) {
              const os = (0, Ts.d)(Cs);
              switch (ss.kind) {
                case "completed":
                  Ss(os, ts);
                  break;
                case "pending":
                case "blocked":
                  As.followForPage(ss.intentId, (() => {
                    Hs.premiumCurrencyWalletStore.refresh(), Ss(os, ts)
                  }));
                  break;
                case "unknownPackage":
                  (0, Ts.C)(Cs, null);
                  break;
                case "failed":
                  ss.errorKey === ks.e.newPlayerDealUnavailable && (0, Ts.C)(Cs, null)
              }
            }(ss, ts, Es)
          })) : fs ? os(Es.pack.packageId, null) : Ss((0, Ts.d)(ts), Es)
        }
      }
    }
  },
  36532: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(1803),
      os = ts(1801),
      Es = ts(2500),
      Ps = ts(2295),
      Os = ts(1516);

    function zs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function hs(ss) {
      var Cs, ts;
      let {
        title: hs,
        buttonText: ps,
        onClick: xs,
        analyticsClick: Ds,
        touchPressOn: qs
      } = ss;
      return (0, Os.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, ks.getAnalyticsClickAttributes)(Ds),
        ...qs ? (0, os.i)(xs, qs) : {
          onClick: xs
        },
        children: [(0, Os.jsx)(Es.c, {
          className: "ShopHyperOfferLogo"
        }), (0, Os.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Os.jsx)(Ps.c, {
            text: null !== (Cs = zs(hs)) && void 0 !== Cs ? Cs : ""
          })
        }), (0, Os.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Os.jsx)(Ps.c, {
            text: null !== (ts = zs(ps)) && void 0 !== ts ? ts : ""
          })
        })]
      })
    }
  },
  36376: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ts
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(6086),
      Ps = ts(1428),
      Os = ts(1679),
      zs = ts(1766),
      hs = ts(1824),
      ps = ts(1636),
      xs = ts(3980),
      Ds = ts(1516);
    const qs = {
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

    function fs(ss) {
      let {
        platform: Cs
      } = ss;
      const ts = "youtube" === Cs;
      return (0, Ds.jsxs)("span", {
        className: os()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: ts
        }),
        children: [ts && (0, Ds.jsx)(xs.b, {
          variant: "white"
        }), !ts && (0, Ds.jsx)(Os.c, {
          name: qs[Cs].icon,
          kit: "brands"
        })]
      })
    }

    function Hs(ss) {
      let {
        platform: Cs,
        link: ts,
        editable: ks,
        userContext: os,
        onLinksUpdated: xs
      } = ss;
      const {
        t: Hs
      } = (0, Ps.F)(), Ts = qs[Cs];
      if (!ts && !ks) return null;

      function Ms() {
        var ss;
        if (!os || !xs) return;
        ps.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ts.name
            }
          },
          prefixText: Es.r[Cs],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === ts || void 0 === ts ? void 0 : ts.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: ts ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await hs.e.setSocialLink(os, Cs, ss.value) : await hs.e.clearSocialLink(os, Cs), xs()
          } catch (ts) {
            console.error("Failed to update social link", ts), ps.NotificationProvider.showAlertPopup({
              title: ts.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (ts) {
        const ss = `@${ts.handle}`;
        return (0, Ds.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ts.color
          },
          href: ts.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ds.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ds.jsx)(fs, {
              platform: Cs
            }), (0, Ds.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ds.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), ks && (0, Ds.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, zs.X)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), Ms()
            },
            children: (0, Ds.jsx)(Os.c, {
              name: "pen-to-square"
            })
          }), !ks && (0, Ds.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ds.jsx)(Os.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ts.color
        },
        ...(0, zs.X)(),
        onClick: () => {
          Ms()
        },
        children: [(0, Ds.jsx)(fs, {
          platform: Cs
        }), (0, Ds.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ds.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ts.name
          }), (0, Ds.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Hs("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ds.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ds.jsx)(Os.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ts(ss) {
      let {
        socialLinks: Cs,
        editable: ts = !1,
        userContext: ks,
        onLinksUpdated: os
      } = ss;
      if (!ts && 0 === Cs.length) return null;
      const Ps = new Map(Cs.map((ss => [ss.platform, ss]))),
        Os = ts ? Es.n : Cs.map((ss => ss.platform));
      return (0, Ds.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ds.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Os.map((ss => (0, Ds.jsx)(Hs, {
            platform: ss,
            link: Ps.get(ss),
            editable: ts,
            userContext: ks,
            onLinksUpdated: os
          }, ss)))
        })
      })
    }
  },
  36572: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1516);

    function Ps(ss) {
      let {
        owned: Cs,
        total: ts
      } = ss;
      return ts <= 1 ? null : (0, Es.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: ts
        }, ((ss, ts) => (0, Es.jsx)("span", {
          className: os()("TierPip", {
            Filled: ts < Cs
          })
        }, ts)))
      })
    }
  },
  36619: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(49),
      os = ts(5368);

    function Es() {
      const [ss, Cs] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        let ss = !0;
        return (0, os.e)().then((() => {
          ss && Cs(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  36636: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(2347),
      os = ts(1824);
    const Es = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Cs) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [ks, os] of Cs) this.pending.set(ks, os);
        if (null !== this.timer) return;
        const ts = this.lastSentAt + 1100 - Date.now();
        ts <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), ts), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Cs = Array.from(this.pending, (ss => {
          let [Cs, ts] = ss;
          return {
            sk: Cs,
            Ck: ts
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), os.e.updateCosmetics(ss, Cs).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ps(ss, Cs) {
      for (const [ts, ks] of Cs) ss.setPlayerCosmetics(ts, ks);
      if (null === ks.gameBridge.latest("connectedGame").websocketUrl) Es.save(ss, Cs);
      else
        for (const [ts, os] of Cs) ks.gameBridge.send("updateMyCosmetic", {
          sk: ts,
          Ck: os
        })
    }
  },
  36643: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      e: () => fs,
      g: () => ps,
      h: () => Ms,
      l: () => hs,
      n: () => xs,
      r: () => Hs,
      v: () => qs
    });
    var ks = ts(3505),
      os = ts(1893),
      Es = ts(3507),
      Ps = ts(1902),
      Os = ts(36646),
      zs = ts(727);

    function hs(ss, Cs, ts) {
      return !(0, ks.z)(ss, Cs) && !(0, ks.K)(ss, Cs, ts)
    }

    function ps(ss, Cs, ts, ks) {
      return Object.entries(ss).filter((ss => {
        let [os, Es] = ss;
        return Cs[os] !== Es && !hs(os, Es, ts) && !ks(os, Es)
      }))
    }

    function xs(ss, Cs) {
      return !(0, ks.I)(ss, Cs)
    }

    function Ds(ss) {
      return Object.entries(ss).filter((ss => {
        let [Cs, ts] = ss;
        return !(0, ks.z)(Cs, ts)
      }))
    }

    function qs(ss, Cs) {
      return xs(ss, Cs) && Ds(ss).some((ss => {
        let [ts, os] = ss;
        return (0, ks.K)(ts, os, Cs)
      }))
    }

    function fs(ss) {
      return os.o.find((Cs => (0, os.e)(Cs) === ss))
    }

    function Hs(ss, Cs) {
      return os.u.includes(ss) && null === (0, ks.q)(ss, Cs)
    }

    function Ts(ss, Cs, ts) {
      var os;
      if (!hs(ss, Cs, ts)) return null;
      const Ps = (0, Es.j)(ss, Cs).cosmeticPack;
      return Hs(Ps, ts) ? Ps : null !== (os = (0, ks.f)(ss, Cs).find((ss => Hs(ss, ts)))) && void 0 !== os ? os : null
    }

    function Ms(ss, Cs, ts) {
      const Es = function(ss, Cs) {
          for (const [os, Es] of Object.entries(Ps.d)) {
            var ts;
            if (!(0, Os.h)(Es.cosmetics, ss) || !xs(Es.cosmetics, Cs)) continue;
            const Ps = null !== (ts = fs(os)) && void 0 !== ts ? ts : Es.cosmeticPack;
            if (Object.entries(Es.cosmetics).every((ss => {
                let [ts, os] = ss;
                return !hs(ts, os, Cs) || (0, ks.b)(Ps, ts, os)
              })) && Hs(Ps, Cs)) return Ps
          }
          return null
        }(Cs, ts),
        ps = null === Es ? [] : [{
          kind: "characters",
          pack: Es
        }],
        Ds = "characters" === ss ? zs.z : [ss, ...zs.z.filter((Cs => Cs !== ss))];
      for (const Ps of Ds) {
        const ss = Cs[Ps];
        if (void 0 === ss || null !== Es && (0, ks.b)(Es, Ps, ss)) continue;
        const Os = Ts(Ps, ss, ts);
        if (null === Os) continue;
        const zs = void 0 === (0, os.e)(Os) ? -1 : ps.findIndex((ss => ss.pack === Os)); - 1 === zs ? ps.push({
          kind: Ps,
          pack: Os
        }) : ps[zs] = {
          kind: "characters",
          pack: Os
        }
      }
      return ps
    }
  },
  36459: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Hs,
      f: () => fs
    });
    ts(36467);
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(36453);

    function Os(ss, Cs) {
      return Math.max(1, Math.round(ss * Cs))
    }

    function zs(ss, Cs) {
      const ts = Cs * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        ks = function(ss, Cs) {
          if (ss.lines) return Os(ss.lineThickness, Cs) % 2;
          if (ss.dot) return Os(ss.dotSize, Cs) % 2;
          return hs(ss, Cs) % 2
        }(ss, Cs),
        os = ps(ss.lineThickness * ts, ks),
        Es = Os(ss.lineLength, ts),
        Ps = Math.round(ss.gap * ts),
        zs = ss.outline > 0 ? Os(ss.outline, ts) : 0,
        Ds = [];
      if (ss.lines && (Ds.push({
          x: os + Ps,
          y: 0,
          w: Es,
          h: os,
          arm: "right"
        }), Ds.push({
          x: -Ps - Es,
          y: 0,
          w: Es,
          h: os,
          arm: "left"
        }), Ds.push({
          x: 0,
          y: os + Ps,
          w: os,
          h: Es,
          arm: "down"
        }), ss.tStyle || Ds.push({
          x: 0,
          y: -Ps - Es,
          w: os,
          h: Es,
          arm: "up"
        }), 0 === Ps && Ds.push({
          x: 0,
          y: 0,
          w: os,
          h: os
        })), ss.dot) {
        const Cs = ps(ss.dotSize * ts, ks),
          Es = ss.lines && 0 === Ps && ss.dotSize > ss.lineThickness ? Math.max(Cs, os + 2) : Cs,
          Os = (os - Es) / 2;
        Ds.push({
          x: Os,
          y: Os,
          w: Es,
          h: Es
        })
      }
      const qs = Ds.map((ss => ({
        ...ss,
        x: ss.x - zs,
        y: ss.y - zs,
        w: ss.w + 2 * zs,
        h: ss.h + 2 * zs
      })));
      let fs = null,
        Hs = null;
      if (ss.circle) {
        const Cs = Os(ss.circleThickness, ts),
          Es = function(ss, Cs) {
            return ss + (ss % 2 === Cs ? 0 : 1)
          }(hs(ss, ts), ks),
          Ps = (os - Es) / 2;
        fs = xs(Ps, Es, Cs), zs > 0 && (Hs = xs(Ps - zs, Es + 2 * zs, Cs + 2 * zs))
      }
      return {
        cell: os,
        fills: Ds,
        outlines: zs > 0 ? qs : [],
        ring: fs,
        ringOutline: Hs
      }
    }

    function hs(ss, Cs) {
      return Math.round(ss.circleRadius * Cs * 2 + Os(ss.circleThickness, Cs))
    }

    function ps(ss, Cs) {
      return Math.max(2 - Cs, 2 * Math.round((ss - Cs) / 2) + Cs)
    }

    function xs(ss, Cs, ts) {
      const ks = 2 * ts >= Cs - 1;
      return {
        x: ss,
        y: ss,
        size: Cs,
        border: Math.min(ts, Math.floor(Cs / 2)),
        filled: ks
      }
    }
    var Ds = ts(1516);
    const qs = 1.4;

    function fs(ss, Cs) {
      return ss && Cs ? `scale(${qs})` : "scale(1)"
    }

    function Hs(ss) {
      return "classic" === ss.settings.style ? (0, Ds.jsx)(ws, {
        ...ss
      }) : (0, Ds.jsx)(ls, {
        ...ss
      })
    }
    const Ts = .125;

    function Ms(ss, Cs) {
      const ts = {};
      if (ss.color !== Ps.f.color && (ts.color = (0, Ps.l)(ss.color)), ss.opacity !== Ps.f.opacity && (ts.opacity = ss.opacity / 100), ss.outline !== Ps.f.outline || ss.outlineColor !== Ps.f.outlineColor) {
        const Cs = ss.outline,
          ks = (0, Ps.l)(ss.outlineColor);
        ts.textShadow = Cs > 0 ? `-${Cs}px 0 ${ks}, 0 ${Cs}px ${ks}, ${Cs}px 0 ${ks}, 0 -${Cs}px ${ks}` : "none"
      }
      if (ss.size !== Ps.f.size) {
        const ks = ss.size / 100;
        ts.fontSize = Cs ? `calc(max(1.3rem, 18px) * ${ks})` : `calc(1.3rem * ${ks})`, ts.marginTop = `-${Ts}em`, ts.transformOrigin = `50% calc(50% + ${Ts}em)`
      }
      return ts
    }

    function ws(ss) {
      let {
        settings: Cs,
        touch: ts,
        inPreview: ks,
        inEditor: Es,
        pressed: Ps = !1,
        pressRef: Os
      } = ss;
      return (0, Ds.jsx)("div", {
        className: os()("Crosshair", {
          Touch: ts,
          CrosshairInPreview: ks,
          CrosshairInEditor: Es || ks
        }),
        ref: Os,
        style: {
          transform: fs(Ps, Cs.growOnClick),
          ...Ms(Cs, ts)
        },
        children: "+"
      })
    }

    function Xs(ss, Cs) {
      return ss / Cs + "px"
    }

    function As(ss, Cs, ts, ks) {
      return {
        ...ns(ss, Cs, ts),
        width: Xs(ss.w, ts),
        height: Xs(ss.h, ts),
        background: ks
      }
    }

    function Ss(ss, Cs, ts) {
      return {
        left: Xs(ss.x, Cs),
        top: Xs(ss.y, Cs),
        width: Xs(ss.size, Cs),
        height: Xs(ss.size, Cs),
        borderWidth: Xs(ss.border, Cs),
        borderColor: ts,
        background: ss.filled ? ts : void 0
      }
    }
    const us = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function ns(ss, Cs, ts) {
      const [ks, os] = ss.arm ? us[ss.arm] : [0, 0], Es = Math.round(Cs * ts);
      return {
        left: Xs(ss.x + ks * Es, ts),
        top: Xs(ss.y + os * Es, ts)
      }
    }

    function vs(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function ls(ss) {
      let {
        settings: Cs,
        inPreview: ts,
        inEditor: ks,
        pressed: Os = !1,
        spread: hs,
        spreadRef: ps
      } = ss;
      const xs = (0, Es.useRef)(null),
        {
          box: fs,
          dpr: Hs
        } = function(ss) {
          const [Cs, ts] = (0, Es.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Es.useLayoutEffect)((() => {
            const Cs = ss.current;
            if (!Cs) return;
            const ks = () => {
              const ss = Cs.getBoundingClientRect(),
                ks = window.devicePixelRatio || 1;
              ts((Cs => Cs.dpr === ks && Cs.box.left === ss.left && Cs.box.top === ss.top && Cs.box.width === ss.width && Cs.box.height === ss.height ? Cs : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: ks
              }))
            };
            ks();
            const os = new ResizeObserver(ks);
            return os.observe(Cs), window.addEventListener("resize", ks), window.addEventListener("scroll", ks, !0), () => {
              os.disconnect(), window.removeEventListener("resize", ks), window.removeEventListener("scroll", ks, !0)
            }
          }), [ss]), Cs
        }(xs),
        Ts = (0, Es.useRef)(Hs);
      Ts.current = Hs;
      const Ms = zs(Cs, Hs, Os && Cs.growOnClick ? qs : 1),
        ws = function(ss, Cs, ts) {
          const ks = Math.round((ss.left + ss.width / 2) * ts - Cs / 2),
            os = Math.round((ss.top + ss.height / 2) * ts - Cs / 2);
          return {
            x: ks / ts - ss.left,
            y: os / ts - ss.top
          }
        }(fs, Ms.cell, Hs),
        Xs = (0, Ps.l)(Cs.color),
        us = (0, Ps.l)(Cs.outlineColor),
        ls = (0, Es.useRef)(0);
      (0, Es.useLayoutEffect)((() => {
        if (ps) return ps.current = ss => {
          var Cs;
          ls.current = ss, null === (Cs = xs.current) || void 0 === Cs || Cs.querySelectorAll("[data-arm]").forEach((Cs => {
            Object.assign(Cs.style, ns(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(Cs), ss, Ts.current))
          }))
        }, () => {
          ps.current = null
        }
      }), [ps]);
      const Vs = null !== hs && void 0 !== hs ? hs : ls.current;
      return (0, Ds.jsx)("div", {
        ref: xs,
        className: os()("CrosshairShapes", {
          CrosshairInPreview: ts,
          CrosshairInEditor: ks || ts,
          CrosshairSpreads: void 0 !== ps
        }),
        children: (0, Ds.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ws.x,
            top: ws.y,
            opacity: Cs.opacity / 100
          },
          children: (0, Ds.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ms.ringOutline && (0, Ds.jsx)("div", {
              className: "CrosshairRing",
              style: Ss(Ms.ringOutline, Hs, us)
            }), Ms.outlines.map(((ss, Cs) => (0, Ds.jsx)("div", {
              className: "CrosshairPart",
              ...vs(ss),
              style: As(ss, Vs, Hs, us)
            }, `o${Cs}`))), Ms.ring && (0, Ds.jsx)("div", {
              className: "CrosshairRing",
              style: Ss(Ms.ring, Hs, Xs)
            }), Ms.fills.map(((ss, Cs) => (0, Ds.jsx)("div", {
              className: "CrosshairPart",
              ...vs(ss),
              style: As(ss, Vs, Hs, Xs)
            }, `f${Cs}`)))]
          })
        })
      })
    }
  },
  36470: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      g: () => Ts,
      j: () => Hs
    });
    var ks = ts(36453);
    const os = "XH1-",
      Es = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ps = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Os = ["color", "outlineColor"],
      zs = 1 + 3 * Os.length + Ps.length + 1,
      hs = Math.ceil(8 * zs / Math.log2(62)),
      ps = os.length + hs;

    function xs(ss) {
      let Cs = 90;
      for (const ts of ss) Cs = 31 * Cs + ts & 255;
      return Cs
    }
    const Ds = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      qs = BigInt(Ds.length);

    function fs(ss, Cs) {
      let ts = 0n;
      for (const os of ss) {
        const ss = Ds.indexOf(os);
        if (ss < 0) return null;
        ts = ts * qs + BigInt(ss)
      }
      if (ts >> BigInt(8 * Cs) !== 0n) return null;
      const ks = [];
      for (let os = 0; os < Cs; os++) ks.unshift(Number(0xffn & ts)), ts >>= 8n;
      return ks
    }

    function Hs(ss) {
      let Cs = "shapes" === ss.style ? 1 : 0;
      Es.forEach(((ts, ks) => {
        ss[ts] && (Cs |= 1 << ks + 1)
      }));
      const ts = [Cs];
      for (const os of Os) {
        const Cs = (0, ks.j)(os, ss[os]);
        ts.push(Cs >> 16 & 255, Cs >> 8 & 255, 255 & Cs)
      }
      for (const os of Ps) {
        const {
          min: Cs,
          step: Es
        } = ks.d[os];
        ts.push(Math.round(((0, ks.j)(os, ss[os]) - Cs) / Es))
      }
      return ts.push(xs(ts)), os + function(ss, Cs) {
        let ts = 0n;
        for (const os of ss) ts = ts << 8n | BigInt(os);
        let ks = "";
        for (let os = 0; os < Cs; os++) ks = Ds[Number(ts % qs)] + ks, ts /= qs;
        return ks
      }(ts, hs)
    }

    function Ts(ss) {
      for (const Cs of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${hs}})`, "gi"))) {
        const ss = Ms(fs(Cs[1], zs));
        if (ss) return ss
      }
      return null
    }

    function Ms(ss) {
      if (!ss || ss.length !== zs || xs(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const Cs = ss[0],
        ts = {
          ...ks.f,
          style: 1 & Cs ? "shapes" : "classic"
        };
      Es.forEach(((ss, ks) => {
        ts[ss] = 0 !== (Cs & 1 << ks + 1)
      }));
      let os = 1;
      for (const ks of Os) ts[ks] = ss[os] << 16 | ss[os + 1] << 8 | ss[os + 2], os += 3;
      for (const Es of Ps) {
        const {
          min: Cs,
          step: Ps
        } = ks.d[Es];
        ts[Es] = (0, ks.j)(Es, Cs + ss[os] * Ps), os++
      }
      return ts
    }
  },
  36453: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      f: () => os,
      j: () => Es,
      l: () => hs,
      o: () => zs,
      p: () => ps,
      t: () => Os,
      w: () => Ps
    });
    const ks = {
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
      os = Object.freeze({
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

    function Es(ss, Cs) {
      var ts;
      const {
        min: Es,
        max: Ps,
        step: Os
      } = ks[ss];
      if (!Number.isFinite(Cs)) return os[ss];
      const zs = (null !== (ts = String(Os).split(".")[1]) && void 0 !== ts ? ts : "").length,
        hs = Number((Math.round(Cs / Os) * Os).toFixed(zs));
      return Math.min(Ps, Math.max(Es, hs))
    }

    function Ps(ss, Cs, ts) {
      const ks = "number" === typeof ts ? Es(Cs, ts) : ts;
      return {
        ...ss,
        [Cs]: ks
      }
    }

    function Os(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(os).every((ks => ts.includes(ks) || ss[ks] === Cs[ks]))
    }

    function zs(ss) {
      return Os(ss, os)
    }

    function hs(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function ps(ss) {
      const Cs = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return Cs ? parseInt(Cs[1], 16) : null
    }
  },
  36474: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      d: () => Ds
    });
    var ks = ts(49),
      os = ts(21),
      Es = ts(36470),
      Ps = ts(36453);
    const Os = "crosshairCode";
    let zs = null;
    const hs = new Set;

    function ps() {
      if (null === zs) {
        var ss;
        const Cs = os.i.getItem(Os);
        zs = null !== (ss = "string" === typeof Cs ? (0, Es.g)(Cs) : null) && void 0 !== ss ? ss : Ps.f
      }
      return zs
    }

    function xs(ss) {
      zs = ss, (0, Ps.o)(ss) ? os.i.removeItem(Os) : os.i.setItem(Os, (0, Es.j)(ss));
      for (const Cs of hs) Cs()
    }

    function Ds() {
      const [ss, Cs] = (0, ks.useState)(ps);
      return (0, ks.useEffect)((() => {
        const ss = () => {
          Cs(ps())
        };
        return ss(), ts = ss, hs.add(ts), () => {
          hs.delete(ts)
        };
        var ts
      }), []), ss
    }
  },
  36580: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Ps,
      h: () => Es
    });
    var ks = ts(49);
    const os = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var Cs;
        return null !== (Cs = this.inFlight.get(ss)) && void 0 !== Cs ? Cs : 0
      }
      setInFlight(ss, Cs) {
        this.getInFlight(ss) !== Cs && (this.inFlight.set(ss, Cs), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = this.landings.get(ss)) || void 0 === ts ? void 0 : ts.at(-1)) && void 0 !== Cs ? Cs : null
      }
      hasLanding(ss, Cs) {
        var ts, ks;
        return null !== (ts = null === (ks = this.landings.get(ss)) || void 0 === ks ? void 0 : ks.includes(Cs)) && void 0 !== ts && ts
      }
      addLanding(ss, Cs) {
        var ts;
        const ks = null !== (ts = this.landings.get(ss)) && void 0 !== ts ? ts : [];
        return this.landings.set(ss, [...ks, Cs]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Cs))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Es(ss, Cs) {
      const [ts, Es] = (0, ks.useState)((() => os.getInFlight(ss)));
      return (0, ks.useLayoutEffect)((() => {
        const Cs = () => {
          Es(os.getInFlight(ss))
        };
        return Cs(), os.subscribe(Cs)
      }), [ss]), Math.max(0, Cs - ts)
    }

    function Ps(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, ks.useLayoutEffect)((() => {
        if (ts) return os.addLanding(ss, Cs.current)
      }), [ss, Cs, ts])
    }
  },
  36484: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => Ps,
      g: () => zs,
      k: () => hs,
      l: () => Os
    });
    var ks = ts(91),
      os = ts(2097);
    const Es = ".bloxdreplay",
      Ps = "application/octet-stream";

    function Os() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Es}`
    }

    function zs() {
      return !(0, ks.isMobileApp)()
    }

    function hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os();
      return (0, os.c)(new Blob([ss], {
        type: Ps
      }), Cs), Cs
    }
  },
  36691: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      h: () => Es
    });
    var ks = ts(11169);
    let os = {
      open: async () => {
        throw new Error(ks.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Es(ss) {
      os = ss
    }

    function Ps() {
      return os
    }
  },
  11169: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      f: () => hs,
      g: () => ps,
      h: () => zs
    });
    var ks = ts(14);
    const os = 1500,
      Es = 1e3,
      Ps = {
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
      Os = new Set(Object.values(Ps).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function zs(ss) {
      return ss instanceof Error && Os.has(ss.message) ? ss.message : void 0
    }

    function hs(ss) {
      ks.j.vx("hideBottomMessage", ss.text)
    }

    function ps(ss) {
      var Cs;
      const ts = null !== (Cs = ss.timeoutMs) && void 0 !== Cs ? Cs : "Error" === ss.type ? os : Es;
      ks.j.vx("showBottomMessage", {
        message: ss.text,
        timeoutLength: ts,
        type: ss.type
      })
    }
  },
  36448: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => os
    });
    var ks = ts(12);

    function os(ss, Cs) {
      return ss && !Cs
    }

    function Es() {
      return os(ks.c.get("isTouchScreen"), ks.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6536: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      f: () => Es,
      h: () => os
    });
    let ks = null;

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }

    function Ps(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  },
  36582: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => ps,
      C: () => Ms,
      c: () => Es,
      d: () => os,
      f: () => Os,
      g: () => xs,
      i: () => hs,
      j: () => Ps,
      m: () => fs,
      n: () => Hs,
      q: () => ws,
      u: () => Ds,
      w: () => zs
    });
    var ks = ts(404);
    const os = "bedwarsHud:",
      Es = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Ps(ss) {
      if ("" !== ss) return {
        "--team": (0, ks.db)(ss),
        "--teamText": (0, ks.fb)(ss)
      }
    }

    function Os(ss) {
      return `${(0,ks.ab)(ss)} Bed`
    }

    function zs(ss) {
      const Cs = /^_?(\w+) Bed$/.exec(ss);
      return Cs ? (0, ks.P)(Cs[1]) : null
    }

    function hs(ss, Cs) {
      return ss(`${os}team_${Cs}`)
    }

    function ps(ss, Cs) {
      return [...ss.filter((ss => {
        let [ts] = ss;
        return ts === Cs
      })), ...ss.filter((ss => {
        let [ts] = ss;
        return ts !== Cs
      }))]
    }

    function xs(ss, Cs) {
      return ss(`${os}phase_${Cs}`)
    }

    function Ds(ss) {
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
    const qs = new Set(["armour", "damage", "generator"]);

    function fs(ss, Cs, ts) {
      return qs.has(Cs) ? ss(`${os}upgrade_${Cs}`, {
        level: (0, ks.T)(ts)
      }) : ss("alarm" === Cs && ts >= 2 ? `${os}upgrade_recallAlarm` : `${os}upgrade_${Cs}`)
    }

    function Hs(ss) {
      return ss.chest ? null : Es.map((Cs => {
        let ts = 0;
        for (const os of ss.player) {
          var ks;
          if ((null === os || void 0 === os ? void 0 : os.name) === Cs) ts += null !== (ks = os.amount) && void 0 !== ks ? ks : 1
        }
        return ts
      })).join(",")
    }

    function Ts(ss) {
      return ss.split(",").map(Number)
    }

    function Ms(ss, Cs) {
      const ts = null === Cs ? void 0 : Ts(Cs);
      return Object.fromEntries(Es.map(((Cs, ks) => {
        var os;
        const Es = ss[Cs],
          Ps = null !== (os = null === Es || void 0 === Es ? void 0 : Es.amount) && void 0 !== os ? os : 0,
          Os = null === Es || void 0 === Es ? void 0 : Es.inventoryAmount;
        return [Cs, ts && void 0 !== Os ? Math.max(0, Ps + ts[ks] - Os) : Ps]
      })))
    }

    function ws(ss, Cs) {
      const ts = Ts(Cs);
      return Es.every(((Cs, ks) => {
        var os;
        return (null === (os = ss[Cs]) || void 0 === os ? void 0 : os.inventoryAmount) === ts[ks]
      }))
    }
  },
  36406: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return ss && !Cs
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  36431: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(1544);

    function os() {
      var ss, Cs;
      return null !== (ss = null === (Cs = screen.orientation) || void 0 === Cs ? void 0 : Cs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Es = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && os() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = os(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, ks.mH)(new Error("Game view size held for 60 s"))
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
        let Cs = !1;
        return () => {
          if (Cs && this.isHeld()) return null;
          const ts = ss();
          return Cs ||= null !== ts, ts
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  36372: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ws,
      e: () => hs,
      i: () => Hs,
      m: () => fs
    });
    var ks = ts(692),
      os = ts(1478),
      Es = ts(1438),
      Ps = ts(1350),
      Os = ts(2080);
    const zs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function hs(ss) {
      return zs[ss]
    }

    function ps(ss) {
      return (0, Os.e)(ss) ? "outdated" : ss instanceof ks.b ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function xs(ss, Cs, ts) {
      return (0, Ps.postJsonWithMetricsCookiesAndJsonResponse)(`${Es.clientSideServerUrls.indexUrl}${Cs}`, ts, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", Cs, ss), {
        outcome: "failed",
        failure: ps(ss)
      })))
    }

    function Ds(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function qs(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function fs(ss) {
      const Cs = await xs(ss, "/index/name/random", {});
      return Ds(Cs) ? Cs : "err" in Cs ? qs(Cs.err) : (ss.setPlayerName(Cs.name), {
        outcome: "changed",
        name: Cs.name
      })
    }
    async function Hs(ss, Cs) {
      const ts = await xs(ss, "/index/name/update", {
        name: Cs
      });
      return Ds(ts) ? ts : "err" in ts ? qs(ts.err) : ts.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(Cs), {
        outcome: "changed",
        name: Cs
      })
    }

    function Ts(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const ks = 1 === Cs ? 1 : 10 ** (Cs - 1),
        Es = String(ks + Math.floor(ts() * (10 ** Cs - ks)));
      return `${ss.slice(0,os.i-Cs)}${Es}`
    }
    const Ms = [1, 2, 3, 4];
    async function ws(ss, Cs) {
      const ts = await Hs(ss, Cs);
      if ("taken" !== ts.outcome) return ts;
      for (const ks of Ms) {
        const ts = Ts(Cs, ks),
          os = await Hs(ss, ts);
        if ("taken" !== os.outcome) return os
      }
      return {
        outcome: "taken"
      }
    }
  },
  36436: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      e: () => zs
    });
    var ks = ts(12);
    const os = 24,
      Es = "farNametags",
      Ps = 1e5;

    function Os() {
      var ss;
      return null === (ss = ks.c.get("showDistantNametags")) || void 0 === ss || ss
    }

    function zs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Es),
          Cs = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(Cs) && Cs >= 0 ? Math.min(Cs, Ps) : null
      }()) && void 0 !== ss ? ss : Os() ? 0 : os
    }
  },
  36444: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => ps,
      e: () => hs
    });
    var ks = ts(870),
      os = ts(91),
      Es = ts(752),
      Ps = ts(978);
    const Os = new Set(["mali_bifrost"]);

    function zs() {
      if (Ps.f) return;
      const ss = (0, os.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, Ps.b)("webgl_default")) return;
        return ss => "qualcomm" === (0, os.normaliseGpuVendor)((0, Es.d)(ss).vendor)
      }
      const Cs = (0, ks.o)();
      return null !== Cs && Os.has(Cs) && !(0, Ps.b)("bifrost_webgl2") ? ss => (0, ks.k)((0, Es.d)(ss).vendor, Cs) : void 0
    }

    function hs(ss, Cs) {
      return ss ? () => !0 : Cs()
    }
    async function ps(ss) {
      try {
        const Cs = hs(ss, zs),
          ts = navigator.gpu;
        if (void 0 === Cs || void 0 === ts) return !1;
        const ks = await (0, Es.p)(ts, {
          seed: !1,
          compatibility: Cs
        });
        return "string" !== typeof ks && ks.compatibility && !(0, Es.k)(ks.adapter)
      } catch (Cs) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Cs), !1
      }
    }
  },
  36585: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      i: () => Ps
    });
    const ks = [{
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

    function os(ss) {
      let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const Cs = ss < 0 ? "-" : "",
            ts = Math.abs(ss);
          return ts >= 10 ? `${Cs}${ts.toFixed(1).replace(/\.0$/,"")}` : `${Cs}${ts.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Cs = BigInt(Math.floor(ss))
      } else Cs = ss;
      const os = Cs < 0n ? -Cs : Cs,
        Es = Cs < 0n ? "-" : "",
        Ps = os.toString();
      if (Ps.length <= ts) return `${Es}${Ps}`;
      const Os = 3 * Math.floor((Ps.length - 1) / 3);
      if (Os < 3) return `${Es}${Ps}`;
      if (Os > 3 * ks.length) {
        const ss = Ps[0],
          Cs = Ps.slice(1, 3).replace(/0+$/, "");
        return `${Es}${Cs?`${ss}.${Cs}`:ss}e${Ps.length-1}`
      }
      const {
        threshold: zs,
        suffix: hs
      } = ks[ks.length - Os / 3], ps = os / zs, xs = Number(1000n * (os % zs) / zs), Ds = Number(ps) + xs / 1e3;
      let qs;
      return qs = Ds >= 100 ? Math.floor(Ds).toString() : Ds >= 10 ? Ds.toFixed(1).replace(/\.0$/, "") : Ds.toFixed(2).replace(/\.?0+$/, ""), `${Es}${qs}${hs}`
    }
    const Es = ks.map((ss => {
      let {
        threshold: Cs,
        suffix: ts
      } = ss;
      return {
        threshold: Number(Cs),
        suffix: ts
      }
    })).filter((ss => {
      let {
        threshold: Cs
      } = ss;
      return Number.isFinite(Cs)
    }));

    function Ps(ss) {
      const Cs = Math.abs(ss),
        ts = ss < 0 ? "-" : "";
      for (const {
          threshold: ks,
          suffix: os
        }
        of Es)
        if (Cs >= ks) {
          const ss = Cs / ks;
          if (ss >= 1e3) return `${ts}${Cs.toExponential(2).replace("e+","e")}`;
          let Es;
          return Es = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${ts}${Es}${os}`
        } return `${ts}${Cs}`
    }
  },
  36519: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      e: () => Ds,
      f: () => xs,
      g: () => Ps,
      j: () => hs,
      n: () => zs
    });
    var ks = ts(404);
    const os = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Es = {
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

    function Ps(ss) {
      var Cs;
      return null !== (Cs = Es[ss]) && void 0 !== Cs ? Cs : {
        translationKey: ""
      }
    }
    const Os = {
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

    function zs(ss) {
      return os.includes(ss)
    }

    function hs(ss) {
      var Cs;
      return !0 === (null === ss || void 0 === ss || null === (Cs = ss.customAttributes) || void 0 === Cs ? void 0 : Cs.cannotEnchant)
    }

    function ps(ss, Cs) {
      const {
        max: ts
      } = Os[ss].at(-1);
      return Cs <= ts
    }

    function xs(ss) {
      const Cs = Math.sin(ss / 80),
        ts = ss => {
          if (ss <= 0) return 0;
          if (ss > 1) return 1;
          let Cs = 0;
          const ts = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let ks = 0; ks < ts.length; ks++) {
            Cs += (ks % 2 === 0 ? 1 : -1) * ts[ks] * Math.pow(ss, 2 + ks) / (2 + ks)
          }
          return 72 * Cs
        },
        ks = .3 - .78 * Cs,
        os = .5 - .78 * Cs,
        Es = .6 - .7 * Cs,
        Ps = .8 - .6 * Cs;
      let Os = ts(ks),
        zs = ts(os) - Os,
        hs = ts(Es) - zs - Os,
        ps = ts(Ps) - hs - zs - Os;
      ks < .041 && (zs /= 1 - Os, hs /= 1 - Os, ps /= 1 - Os, Os = 0), os < .041 && (Os /= 1 - zs, hs /= 1 - zs, ps /= 1 - zs, zs = 0), Es < .041 && (Os /= 1 - hs, zs /= 1 - hs, ps /= 1 - hs, hs = 0), Ps < .041 && (Os /= 1 - ps, zs /= 1 - ps, hs /= 1 - ps, ps = 0);
      return {
        commonProb: Os,
        uncommonProb: zs,
        rareProb: hs,
        epicProb: ps,
        legendaryProb: 1 - (ps + hs + zs + Os)
      }
    }

    function Ds(ss, Cs) {
      const {
        min: ts,
        max: os
      } = Os[ss][Cs], Es = ks.d.sampleUniformIntDistribution(ts, os, "includeMax");
      return {
        ...xs(Es),
        level: Es
      }
    }
  },
  36629: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = 10
  },
  36499: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      e: () => os,
      g: () => Os,
      j: () => Es,
      l: () => Ps
    });
    const ks = 4194304,
      os = 16777216,
      Es = 25,
      Ps = 4096,
      Os = 8192
  },
  36492: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => zs,
      j: () => os,
      m: () => Os,
      o: () => Ps,
      s: () => ps,
      t: () => hs,
      x: () => xs
    });
    var ks = ts(36499);
    const os = "/v1/part",
      Es = "/v1/finish",
      Ps = "/v1/release",
      Os = "/v1/relay",
      zs = ks.c,
      hs = 6e4,
      ps = 15e3;

    function xs(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  36467: () => {},
  36624: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);