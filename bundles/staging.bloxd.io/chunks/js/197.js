export const id = 197;
export const ids = [197, 259];
export const modules = {
  37139: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      EverythingMenu: () => eU
    });
    var us = Gs(67),
      ns = Gs(81),
      cs = Gs(1294),
      Es = Gs.n(cs),
      Ks = Gs(1656),
      bs = Gs(1389),
      os = Gs(2516),
      Zs = Gs(1733),
      Us = Gs(1307),
      Ps = Gs(1481);

    function xs(ss) {
      return !!ss.iconElement || !!ss.faIcon
    }

    function qs(ss) {
      let {
        items: ws,
        link: Gs,
        onClick: us,
        selectedItemId: ns,
        className: cs,
        padStartsOnTab: qs = !0
      } = ss;
      const {
        t: ks
      } = (0, bs.B)(), Qs = (0, Us.m)(), Ms = [];
      for (const Es of ws) {
        var ls;
        const ss = Ms[Ms.length - 1];
        var Cs;
        if (ss && ss.title === (null !== (ls = Es.section) && void 0 !== ls ? ls : null)) ss.items.push(Es);
        else Ms.push({
          title: null !== (Cs = Es.section) && void 0 !== Cs ? Cs : null,
          items: [Es]
        })
      }
      const ms = Qs && ws.every(xs);
      return (0, Ps.jsxs)("div", {
        className: Es()("MenuSideBarBody", cs),
        "data-pad-tabs": "2",
        children: [Ms.map(((ss, ws) => {
          var Gs;
          return (0, Ps.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ss.title && (0, Ps.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: ks(ss.title)
            }), ss.items.map((ss => {
              var ws;
              const Gs = xs(ss);
              return (0, Ps.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": ns === ss.id ? "true" : void 0,
                "data-pad-default-focus": qs && ns === ss.id || void 0,
                className: Es()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: ns === ss.id
                }),
                onClick: () => {
                  us(ss.id)
                },
                children: [Gs && (0, Ps.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (ws = ss.iconElement) && void 0 !== ws ? ws : (0, Ps.jsx)(Ks.e, {
                    name: ss.faIcon
                  })
                }), (!Qs || !Gs) && (0, Ps.jsx)("div", {
                  children: ks(ss.title)
                }), ss.redDot && (0, Ps.jsx)(os.d, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ss.id)
            }))]
          }, null !== (Gs = ss.title) && void 0 !== Gs ? Gs : ws)
        })), Gs && (0, Ps.jsxs)("div", {
          ...(0, Zs.lb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": ms ? ks(Gs.title) : void 0,
          title: ms ? ks(Gs.title) : void 0,
          onClick: Gs.onClick,
          children: [(0, Ps.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Ps.jsx)(Ks.e, {
              name: Gs.faIcon
            })
          }), !ms && (0, Ps.jsx)("div", {
            children: ks(Gs.title)
          }), !ms && (0, Ps.jsx)(Ks.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var ks = Gs(6407);

    function Qs(ss) {
      let {
        columnRef: ws,
        shown: Gs = !0,
        ...ns
      } = ss;
      const cs = (0, us.useRef)(null),
        {
          before: bs,
          after: os
        } = (0, ks.d)(cs, "y");
      return (0, us.useLayoutEffect)((() => {
        const ss = cs.current,
          ws = ss.querySelector(".ActiveMenuSideBarBodyTab");
        if (!ws || 0 === ss.clientHeight) return;
        const Gs = parseFloat(getComputedStyle(ss).scrollPaddingTop) || 0,
          us = ss.getBoundingClientRect(),
          ns = ws.getBoundingClientRect();
        ns.top < us.top + Gs ? ss.scrollTop -= us.top + Gs - ns.top : ns.bottom > us.bottom - Gs && (ss.scrollTop += ns.bottom - (us.bottom - Gs))
      }), [ns.selectedItemId, Gs]), (0, Ps.jsxs)("div", {
        ref: ws,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, Ps.jsx)("div", {
          ref: cs,
          className: Es()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: bs,
            MenuSidebarScrollMoreBelow: os
          }),
          children: (0, Ps.jsx)(qs, {
            ...ns
          })
        }), os && (0, Ps.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, Ps.jsx)(Ks.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var Ms = Gs(3624),
      ls = Gs(1311),
      Cs = Gs(3882),
      ms = Gs(4504),
      gs = Gs(100),
      rs = Gs(2309),
      Ds = Gs(3790),
      ys = Gs(3797),
      Fs = Gs(2034),
      zs = Gs(1749),
      Os = Gs(7275),
      Is = Gs(22),
      es = Gs(37145);

    function Bs(ss) {
      let {
        setApplySettingsCallback: ws
      } = ss;
      const {
        clientEscMenuOptions: Gs
      } = (0, Is.t)(["clientEscMenuOptions"]), [ns, cs] = (0, us.useState)(!1), [Es, Ks] = (0, us.useState)(!1), [bs, os] = (0, us.useState)(6400), [Us, xs] = (0, us.useState)(3600), [qs, ks] = (0, us.useState)(!1), [Qs, Ms] = (0, us.useState)(!1);

      function ls(ss) {
        const ws = "screenshot" === ss ? Ks : cs;
        ws(!0);
        const Gs = qs ? "normals" : Qs ? "depth" : null;
        es.devTools.downloadScene(ss, {
          width: bs,
          height: Us,
          colouring: Gs
        }).catch((ss => {
          console.error("Couldn't download the scene", ss)
        })).finally((() => {
          ws(!1)
        }))
      }
      return (0, Ps.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Ps.jsx)(Os.d, {
          label: "Disable Ambient Occlusion",
          checked: Gs.disableAmbientOcclusion,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              disableAmbientOcclusion: ss
            }), ws((() => Os.n))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), es.devTools.supports("ambientLight") && (0, Ps.jsx)(Os.k, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Gs.ambientLightIntensity,
          onChange: ss => {
            es.devTools.setAmbientLightIntensity(ss).then((() => {
              Is.e.setClientEscMenuOptions({
                ambientLightIntensity: ss
              })
            })).catch((ss => {
              console.error("Couldn't set the ambient light", ss)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), es.devTools.supports("weaponRaycasts") && (0, Ps.jsx)(Os.d, {
          label: "Show Weapon Raycasts",
          checked: Gs.showWeaponRaycasts,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              showWeaponRaycasts: ss
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), es.devTools.supports("sceneDownload") && (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ps.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Ps.jsx)(Os.d, {
              label: "Apply normal-based coloring",
              checked: qs,
              onClick: ss => {
                ks(ss), ss && Ms(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Ps.jsx)(Os.d, {
              label: "Apply depth-based coloring",
              checked: Qs,
              onClick: ss => {
                Ms(ss), ss && ks(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Ps.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Ps.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Ps.jsx)(Fs.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, ws) => {
                  const Gs = parseInt(ss) || 6400;
                  os(Gs)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: bs.toString()
              }), (0, Ps.jsx)("span", {
                children: "X"
              }), (0, Ps.jsx)(Fs.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, ws) => {
                  const Gs = parseInt(ss) || 3600;
                  xs(Gs)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Us.toString()
              })]
            }), (0, Ps.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Ps.jsxs)(Zs.h, {
                onClick: () => {
                  ls("screenshot")
                },
                disabled: Es,
                children: [Es && (0, Ps.jsx)(zs.d, {}), "Download Screenshot"]
              }), (0, Ps.jsxs)(Zs.h, {
                onClick: () => {
                  ls("glb")
                },
                disabled: ns,
                children: [ns && (0, Ps.jsx)(zs.d, {}), "Download GLB"]
              })]
            })]
          }), (0, Ps.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Hs = Gs(5111),
      Ts = Gs(763),
      hs = Gs(1315),
      Ss = Gs(6533),
      ts = Gs(37157),
      Rs = Gs(4392),
      Ws = Gs(4407),
      Vs = Gs(1817),
      Ls = Gs(1454),
      ps = Gs(734),
      vs = Gs(2478),
      Ys = Gs(2600),
      as = Gs(1798),
      fs = Gs(418),
      Ns = Gs(669),
      Xs = Gs(3804),
      As = Gs(2424);
    const ds = "store:retiredRankEnds";

    function is(ss) {
      let {
        until: ws,
        className: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: ns
      } = (0, bs.B)(), cs = new Date(ws).toLocaleDateString((0, bs.s)(ns.code, ds), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, Ps.jsx)("span", {
        className: Gs,
        children: us(ds, {
          date: cs
        })
      })
    }
    var sw = Gs(1414),
      ww = Gs(676),
      Gw = Gs(4297),
      uw = Gs(1618),
      nw = Gs(4230),
      Ew = Gs(4572);

    function Jw(ss) {
      let {
        preview: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), us = (0, Ew.h)(ws, "store:retiredRankRefundText"), ns = ws.premiumCurrency.toLocaleString();
      return (0, Ps.jsx)(Ps.Fragment, {
        children: Gs("store:retiredRankRefundText", {
          time: us,
          amount: ns,
          superFriendLimit: (0, sw.b)([Ns.p.rank]),
          friendLimit: (0, sw.b)([])
        })
      })
    }

    function Kw(ss, ws) {
      uw.NotificationProvider.showAlertPopup({
        title: ss,
        textOpts: ws,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function jw(ss, ws, Gs) {
      const us = ws instanceof ww.c ? ws.errorMessageForUser : null;
      null === us && console.error(`Retired rank refund: ${ss} failed:`, ws), Kw(null !== us && void 0 !== us ? us : Gs)
    }

    function bw(ss) {
      let {
        className: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), [ns, cs] = (0, us.useState)(!1);
      return (0, Ps.jsx)(Zs.k, {
        className: ws,
        loading: ns,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          cs(!0), async function() {
            let ss;
            try {
              ss = await (0, Gw.h)()
            } catch (ws) {
              return void jw("loading the preview", ws, "store:rankCheckFailed")
            }
            if (!0 === await uw.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Ps.jsx)(Jw, {
                  preview: ss
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ss = await (0, Gw.o)();
              (await hs.userContextManager.getCurrentUserContext()).setRanks(ss.ranks), nw.premiumCurrencyWalletStore.refresh(), Kw("store:retiredRankRefunded", {
                title: {
                  amount: ss.premiumCurrency.toLocaleString()
                }
              })
            } catch (ws) {
              jw("refunding", ws, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            cs(!1)
          }))
        },
        children: Gs("store:retiredRankRefund")
      })
    }
    var ow = Gs(4397),
      Zw = Gs(2399),
      Uw = Gs(4324),
      Pw = Gs(2410),
      xw = Gs(1145),
      qw = Gs(4318);
    const kw = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function Qw(ss, ws) {
      return null !== ws && void 0 !== ws ? ws : Uw.j[ss]
    }

    function Mw(ss, ws) {
      let {
        store: Gs,
        managementUrl: us
      } = ss;
      if (!(0, Uw.g)(Gs)) return null;
      return {
        store: Gs,
        url: Gs === ws || !(0, Pw.e)(ws) ? Qw(Gs, us) : null
      }
    }
    async function lw() {
      try {
        return function(ss) {
          const ws = new Map;
          for (const {
              store: Gs,
              status: us,
              autoRenewStatus: ns,
              managementUrl: cs
            }
            of Object.values(ss.subscriptions)) !(0, Uw.g)(Gs) || (0, Uw.h)(us) || "willNotRenew" === ns || ws.has(Gs) || ws.set(Gs, Qw(Gs, cs));
          return Array.from(ws, (ss => {
            let [ws, Gs] = ss;
            return {
              store: ws,
              managementUrl: Gs
            }
          }))
        }(await (0, xw.l)((0, qw.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ss) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ss), null
      }
    }
    var Cw = Gs(4333),
      mw = Gs(129),
      gw = Gs(2585),
      rw = Gs(1941),
      Dw = Gs(1436),
      yw = Gs(4103),
      Fw = Gs(4351);

    function zw(ss, ws, Gs) {
      const us = Ns.n[(0, Ns.j)(Ns.n, ws)],
        ns = void 0 === us ? void 0 : (0, mw.b)(ss.entitlements, us.entitlementId);
      return void 0 === ns || null === ns.expiresAt || (0, Uw.f)(ns) <= Gs ? null : ns.willRenew && null === ns.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(ns.expiresAt, Gs)
      } : {
        renews: !1,
        at: (0, Uw.f)(ns)
      }
    }
    var Ow = Gs(4315);
    const Iw = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function ew() {
      (0, gw.e)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function Bw() {
      try {
        var ss;
        const {
          offering: ws
        } = await (0, qw.getBillingClient)().getOfferings((0, Xs.j)(Ns.e.id).placementId);
        return null !== (ss = null === ws || void 0 === ws ? void 0 : ws.packages.find(Ow.isPricedPackage)) && void 0 !== ss ? ss : null
      } catch (ws) {
        return console.warn("Billing: loading the rank plan's price failed:", ws), null
      }
    }

    function Hw(ss) {
      const {
        userContext: ws
      } = (0, ls.d)(), {
        superRankInfo: Gs
      } = ws, ns = (0, Zw.usePurchasesAllowed)(), cs = (0, fs.Pc)(Gs), Es = ss && ns && (cs || ws.ranksMayChange), [Ks, bs] = (0, us.useState)(null), [os, Zs] = (0, us.useState)(!1), [Us, Ps] = (0, us.useState)(!1), [xs, qs] = (0, us.useState)(null);
      (0, us.useEffect)((() => {
        if (!Es) return;
        let ss = !1;
        const Gs = () => {
          Promise.all([(0, qw.getBillingClient)().getSubscriptions(), Bw()]).then((Gs => {
            let [us, ns] = Gs;
            ss || (bs({
              for: ws,
              answer: us,
              pkg: ns
            }), Zs(!1))
          }), (ws => {
            console.error("Billing: loading the player's subscriptions failed:", ws), ss || Zs(!0)
          }))
        };
        Gs();
        const us = rw.e.addRefetchListener("billing", Gs);
        return () => {
          ss = !0, us()
        }
      }), [Es, ws]);
      const ks = Es && cs && null !== Ks && Ks.for === ws ? function(ss, ws, Gs, us) {
        var ns;
        const {
          customerInfo: cs,
          actions: Es
        } = ss, Ks = Ns.n[(0, Ns.j)(Ns.n, ws)], bs = void 0 === Ks ? void 0 : (0, mw.b)(cs.entitlements, Ks.entitlementId), os = zw(cs, ws, us);
        if (void 0 === bs || null === os) return null;
        const Zs = Object.entries(cs.subscriptions).find((ss => {
          let [, ws] = ss;
          return ws.productId === bs.productId && ws.store === bs.store && !(0, Uw.h)(ws.status)
        }));
        if (void 0 === Zs) return null;
        const [Us, Ps] = Zs, xs = (0, Zw.getBillingStore)(), qs = (null === Gs || void 0 === Gs ? void 0 : Gs.productId) === Ps.productId && Ps.store === xs;
        return {
          key: Us,
          tierId: ws,
          info: Ps,
          actions: null !== (ns = (0, mw.b)(Es, Us)) && void 0 !== ns ? ns : Iw,
          date: os,
          pkg: qs ? Gs : null,
          storePage: Mw(Ps, xs)
        }
      }(Ks.answer, Gs.tier, Ks.pkg, Date.now()) : null;

      function Qs() {
        return !(0, Zw.sessionActsForAccount)(ws) && (ew(), !0)
      }

      function Ms(ss) {
        ss instanceof Cw.d && "loginRequired" === ss.code ? ew() : qs(function(ss) {
          return ss instanceof Cw.d && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof Cw.d && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing: a subscription action billing no longer offers:", ss), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ss), "store:subscriptionChangeFailed")
        }(ss))
      }
      return {
        subscription: ks,
        loadFailed: Es && cs && os,
        busy: Us,
        errorKey: xs,
        change: async function(ss, Gs) {
          if (null === ks || Us || Qs()) return;
          if (void 0 !== Gs && !await Gs()) return;
          Ps(!0), qs(null);
          const us = (0, qw.getBillingClient)();
          try {
            const Gs = await ("cancel" === ss ? us.cancelSubscription(ks.key) : us.resumeSubscription(ks.key));
            bs({
              for: ws,
              answer: Gs,
              pkg: ks.pkg
            }), (0, Fw.g)()
          } catch (ns) {
            Ms(ns)
          } finally {
            Ps(!1)
          }
        },
        openManagePage: async function() {
          if (null === ks || Us || Qs()) return;
          const ss = (0, Ts.isDiscordClient)() ? null : window.open("", "_blank");
          Ps(!0), qs(null);
          try {
            const ws = await (0, qw.getBillingClient)().subscriptionManagementUrl(ks.key, Dw.f.get().getCurrentLanguageCode());
            null === ss ? await (0, yw.h)(ws) : (ss.opener = null, ss.location.href = ws)
          } catch (ws) {
            null === ss || void 0 === ss || ss.close(), Ms(ws)
          } finally {
            Ps(!1)
          }
        }
      }
    }
    var Tw = Gs(4513);

    function hw(ss, ws) {
      return new Date(ss).toLocaleDateString(ws, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function Sw(ss) {
      var ws;
      let {
        showing: Gs,
        className: us
      } = ss;
      const {
        t: ns,
        selectedLanguage: cs
      } = (0, bs.B)(), {
        subscription: os,
        loadFailed: Us,
        busy: xs,
        errorKey: qs,
        change: ks,
        openManagePage: Qs
      } = Hw(Gs);
      if (Us) return (0, Ps.jsx)("div", {
        className: Es()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", us),
        children: ns("store:subscriptionLoadFailed")
      });
      if (null === os) return null;
      const {
        date: Ms,
        info: ls,
        actions: Cs,
        pkg: ms,
        storePage: gs
      } = os, rs = Ms.renews ? "store:renewsOn" : "store:endsOn", Ds = hw(Ms.at, (0, bs.s)(cs.code, rs)), ys = ns((0, Xs.j)(os.tierId).nameKey), Fs = null !== ls.billingIssueDetectedAt, zs = null === gs ? null : ns("store:manageInStore", {
        store: kw[gs.store]
      }), Os = null !== (ws = null === gs || void 0 === gs ? void 0 : gs.url) && void 0 !== ws ? ws : null;
      return (0, Ps.jsxs)("div", {
        className: Es()("RankSubscriptionManage", us),
        children: [(0, Ps.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [ns(rs, {
            date: Ds
          }), Ms.renews && null !== ms && (0, Zw.subscriptionsSold)() && (0, Ps.jsxs)(Ps.Fragment, {
            children: [" \xb7 ", ns("store:pricePerMonth", {
              price: (0, Tw.d)(ms)
            })]
          })]
        }), Fs && (0, Ps.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Ps.jsx)(Ks.e, {
            name: "triangle-exclamation"
          }), " ", ns("store:paymentFailing", {
            rank: ys
          })]
        }), null !== zs && null === Os && (0, Ps.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: zs
        }), (0, Ps.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Os && (0, Ps.jsx)(Zs.k, {
            onClick: () => {
              (0, yw.h)(Os).catch((() => {}))
            },
            children: zs
          }), Cs.manage && (0, Ps.jsx)(Zs.k, {
            disabled: xs,
            onClick: () => {
              Qs()
            },
            children: ns(Fs ? "store:updatePayment" : "payments:manageSubscription")
          }), Cs.resume && (0, Ps.jsx)(Zs.h, {
            loading: xs,
            onClick: () => {
              ks("resume")
            },
            children: ns("store:resumeSubscription")
          }), Cs.cancel && (0, Ps.jsx)(Zs.X, {
            loading: xs,
            onClick: () => {
              ks("cancel", (() => async function(ss, ws, Gs) {
                const us = Date.now() >= ss.info.currentPeriodEnd;
                return !0 === await uw.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: us ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: ws
                    },
                    subtitle: {
                      rank: ws,
                      date: Gs
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(os, ys, hw(ls.currentPeriodEnd, (0, bs.s)(cs.code, "store:cancelKeepsUntil")))))
            },
            children: ns("store:cancelSubscription")
          })]
        }), null !== qs && (0, Ps.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: ns(qs)
        })]
      })
    }
    var tw = Gs(2847),
      Rw = Gs(4264),
      Ww = Gs(4233);

    function Vw(ss) {
      const {
        t: ws,
        selectedLanguage: Gs
      } = (0, bs.B)(), {
        userContext: ns
      } = (0, ls.d)(), {
        superRankInfo: cs
      } = ns, Es = (0, Zw.usePurchasesAllowed)(), Ks = ss && ((0, fs.Pc)(cs) || ns.ranksMayChange) && Es, {
        accountId: os,
        data: Zs
      } = (0, Ww.g)(Fw.c, Ks);
      if ((0, us.useEffect)((() => {
          if (Ks) return Fw.c.watchAccount(), rw.e.addRefetchListener("billing", ((ss, ws) => {
            "reconnected" === ss ? Fw.c.refreshAfterReconnect(ws) : Fw.c.refresh()
          }))
        }), [Ks]), !Ks || !(0, fs.Pc)(cs) || null === Zs || os !== ns.whamm) return null;
      const Us = zw(Zs, cs.tier, Date.now());
      if (null === Us) return null;
      const Ps = Us.renews ? "store:renewsOn" : "store:endsOn",
        xs = (0, bs.h)(Gs.code, Ps, Us.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        qs = (0, Zw.getBillingStore)(),
        ks = null !== qs && (0, Uw.g)(qs) ? function(ss, ws) {
          const Gs = Object.values(ss.subscriptions).find((ss => ss.store === ws && !(0, Uw.h)(ss.status)));
          return void 0 === Gs ? null : Qw(ws, Gs.managementUrl)
        }(Zs, qs) : null;
      return {
        text: ws(Ps, {
          date: xs
        }),
        manageUrl: ks
      }
    }
    var Lw = Gs(4652),
      pw = Gs(4698);

    function vw(ss) {
      let {
        subscribable: ws,
        days: Gs,
        price: ns,
        buying: cs,
        onBuyDays: Es
      } = ss;
      const {
        t: Ks
      } = (0, bs.B)(), [os, Us] = (0, us.useState)(Zw.subscriptionsSold), xs = ws && os;
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [ws && (0, Ps.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, Ps.jsx)(pw.c, {
            onOfferedChange: Us,
            source: "accountSettings"
          })
        }), xs && (0, Ps.jsx)(Lw.d, {
          days: Gs,
          price: ns,
          disabled: cs,
          onClick: Es
        }), !xs && (0, Ps.jsxs)(Zs.q, {
          className: "AccountSettingsSuperRankProlong",
          loading: cs,
          onClick: Es,
          children: [(0, Ps.jsx)(Xs.f, {}), Ks("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Gs,
            price: ns
          })]
        })]
      })
    }
    var Yw = Gs(37162),
      aw = Gs(1781),
      fw = Gs(5040),
      Nw = Gs(3847);

    function Xw(ss) {
      let {
        showing: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), {
        data: us,
        failed: ns
      } = (0, Ww.g)(fw.c, ws);
      return 0 === (null === us || void 0 === us ? void 0 : us.length) || null === us && !ns ? null : (0, Ps.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Ps.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Gs("paymentHistory:title")
        }), null === us && ns && (0, Ps.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: Gs("paymentHistory:loadFailed")
        }), null !== us && (0, Ps.jsx)("ul", {
          className: "PaymentHistoryList",
          children: us.map((ss => (0, Ps.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Ps.jsx)(Nw.c, {
              entry: ss
            }), (0, Ps.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Ps.jsx)("div", {
                children: (0, Nw.h)(Gs, ss)
              }), (0, Ps.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ss.at).toLocaleDateString(), "number" === typeof ss.orderId && ` \xb7 ${Gs("paymentHistory:order",{orderId:ss.orderId})}`]
              })]
            })]
          }, (0, fw.b)(ss))))
        })]
      })
    }
    var Aw = Gs(4707),
      dw = Gs(1428),
      iw = Gs(1396),
      sG = Gs(1583),
      wG = Gs(405),
      GG = Gs(4053);
    const uG = {
      appStore: {
        name: kw.appStore,
        ...wG.Xb.appStore
      },
      googlePlay: {
        name: kw.googlePlay,
        ...wG.Xb.googlePlay
      },
      discord: {
        name: kw.discord,
        ...wG.Xb.discord
      }
    };

    function nG(ss) {
      let {
        warning: ws,
        subscriptions: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return null !== Gs && 0 === Gs.length ? (0, Ps.jsx)(Ps.Fragment, {
        children: us(ws)
      }) : (0, Ps.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [us(ws), null === Gs && (0, Ps.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: us("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Gs && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: us("auth:deleteAccountStoreSubscriptions")
          }), (0, Ps.jsx)(GG.e, {
            className: "DeleteAccountSubtitleLinks",
            links: Gs.map((ss => {
              let {
                store: ws,
                managementUrl: Gs
              } = ss;
              return {
                ...uG[ws],
                url: Gs
              }
            }))
          })]
        })]
      })
    }

    function cG(ss) {
      let {
        deletion: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, bs.B)(), ns = ss => null === ss ? "" : (0, bs.h)(us.code, ws.message, ss, {
        dateStyle: "medium"
      });
      return (0, Ps.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Gs(ws.message, {
          date: ns(ws.erasesAt),
          until: ns(ws.keptUntil),
          reviewDate: ns(ws.reviewAt)
        }), (0, Ps.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Gs("auth:accountDeletionFooter")
        })]
      })
    }
    var EG = Gs(6554);

    function JG(ss) {
      let {
        showing: ws
      } = ss;
      const {
        userContext: Gs,
        isUserContextUpdating: ns
      } = (0, ls.d)(), {
        t: cs
      } = (0, bs.B)(), [Es, Ks] = (0, us.useState)(!1), [os, Us] = (0, us.useState)(null), [xs, qs] = (0, us.useState)(null), ks = (0, us.useRef)(ws);
      (0, us.useEffect)((() => (ks.current = ws, () => {
        ks.current = !1
      })), [ws]);
      const Qs = ns || Es,
        Ms = Es || ns && (null === xs || void 0 === xs ? void 0 : xs.account) === Gs.whamm;
      return (0, Ps.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Ps.jsxs)(Zs.X, {
          onClick: async function() {
            if (!Es) {
              Ks(!0);
              try {
                const ss = await async function() {
                  const [ss, ws] = await Promise.all([lw(), jG(Gs)]);
                  if (!ks.current) return dw.b.ok();
                  const us = (0, Ls.c)(Gs.getPlayerName(), !gs.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await uw.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: us
                        }
                      },
                      subtitle: (0, Ps.jsx)(nG, {
                        warning: KG(Gs.hasLogin(), ws),
                        subscriptions: ss
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: ws ? cs("auth:deleteAccountTypedConfirm", {
                        playerName: us
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return dw.b.ok();
                  const ns = await (0, hs.postJsonWithMetricsCookiesAndJsonResponse)(`${iw.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Is.e.get("gameState")
                  }, {
                    retries: 3
                  }, Gs.getMetricsCookies());
                  if (ns.error) return dw.b.error(ns.error);
                  const {
                    deletion: Es
                  } = ns;
                  await uw.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Ps.jsx)(cG, {
                      deletion: Es
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Ts.isDiscordClient)() && (await sG.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return EG.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), qs({
                    account: Gs.whamm
                  }), (0, Ss.f)(Gs.whamm, {
                    keepStoredGuest: !0
                  }), dw.b.ok()
                }(), ws = ss.isError() ? ss.asError().message : null;
                Us(ws)
              } catch (ss) {
                console.error("Failed to delete account:", ss), Us(cs("auth:genericDeleteAccountError"))
              }
              Ks(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Qs,
          children: [Ms && (0, Ps.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Ps.jsx)(zs.d, {})
          }), cs("auth:deleteAccount")]
        }), os && (0, Ps.jsx)("div", {
          className: "DeleteAccountError",
          children: os
        })]
      })
    }

    function KG(ss, ws) {
      return (0, Ts.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ss ? "auth:deleteAccountLossWarning" : ws ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function jG(ss) {
      try {
        const {
          accountCreatedAt: ws
        } = await (0, xw.l)(as.e.getPlayerProfile(ss, {
          lowerCaseName: ss.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== ws && Date.now() - ws >= 7 * fs.g
      } catch (ws) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", ws), !0
      }
    }
    var bG = Gs(4822),
      oG = Gs(5948),
      ZG = Gs(5944);

    function UG(ss) {
      let {
        showing: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), {
        data: us,
        failed: ns
      } = (0, Ww.g)(bG.e, ws), cs = null === us ? null : (0, bG.h)(us);
      return (0, Ps.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Ps.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Gs("settingsMenu:blockedAndIgnoredPlayers")
        }), null === cs && !ns && (0, Ps.jsx)(zs.d, {}), null === cs && ns && (0, Ps.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [Gs("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Ps.jsx)(Zs.h, {
            className: "SmallTextLight",
            onClick: () => {
              bG.e.refresh()
            },
            children: Gs("general:tryAgain")
          })]
        }), 0 === (null === cs || void 0 === cs ? void 0 : cs.length) && (0, Ps.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: Gs("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== cs && cs.length > 0 && (0, Ps.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: cs.map((ss => {
            let {
              name: ws,
              exclusion: us
            } = ss;
            const ns = ZG.g[us];
            return (0, Ps.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Ps.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: ws
              }), (0, Ps.jsx)(Zs.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, oG.e)(ns, ws, {
                    chatMessage: null
                  })
                },
                children: Gs(ZG.k[ns].text)
              })]
            }, ws)
          }))
        })]
      })
    }
    const PG = (0, us.memo)((function(ss) {
      var ws, Gs;
      let {
        showing: ns,
        inGame: cs
      } = ss;
      const {
        t: os,
        selectedLanguage: Us
      } = (0, bs.B)(), {
        hideSocialLocationFrom: xs
      } = (0, Is.t)(["hideSocialLocationFrom"]), qs = (0, Zw.usePurchasesAllowed)(), ks = (0, Aw.h)();
      (0, ow.l)();
      const Qs = (0, Ms.d)(),
        {
          userContext: Cs,
          isUserContextUpdating: ms
        } = (0, ls.d)(),
        [rs, Ds] = (0, us.useState)(null !== (ws = Cs.getPlayerName()) && void 0 !== ws ? ws : ""),
        [ys, es] = (0, us.useState)(null),
        Bs = (0, fs.qc)((0, bs.s)(Us.code, "general:timeLeft"), Cs.superRankInfo),
        ds = null === (Gs = Vw(ns)) || void 0 === Gs ? void 0 : Gs.text,
        ww = Date.now(),
        Gw = (0, As.f)(ww),
        uw = (0, Xs.p)(ww),
        nw = (0, As.e)(ww),
        Ew = (0, Xs.j)(Gw.id),
        {
          purchasing: Jw,
          error: Kw,
          purchase: jw
        } = (0, Rs.d)(Ws.d),
        Uw = nw && (0, Ps.jsxs)(Zs.q, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, Rw.c)({
              productId: uw.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Ps.jsx)(Xs.f, {}), os(Ew.giftKey)]
        }),
        Pw = (0, Xs.i)(Cs.getPlayerRanks(), ww),
        xw = (0, Xs.k)(Cs.superRankInfo, ww),
        qw = Gw.id !== Ns.p.id || (0, fs.Pc)(Cs.superRankInfo),
        kw = qw && !Pw && (0, fs.Pc)(Cs.superRankInfo) ? Cs.superRankInfo : null,
        Qw = Bs ? os("general:timeLeft", {
          time: Bs
        }) : !(qw && qs) && ds,
        [Mw, lw] = (0, us.useState)(!1),
        [Cw, mw] = (0, us.useState)(!1),
        gw = (0, us.useRef)(null),
        rw = (0, us.useRef)(null);
      (0, Hs.c)(rw, cs);
      const Dw = (0, us.useRef)(null),
        yw = (0, vs.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Fw = Cs !== hs.NULL_USER_CONTEXT && !Cs.isLoggedIn(),
        zw = Fw && 0 !== (null === yw || void 0 === yw ? void 0 : yw.length),
        Ow = Fw && !Cs.hasLogin(),
        [Iw, ew] = (0, us.useState)([]),
        [Bw, Hw] = (0, us.useState)(!1),
        Tw = Cs.playerHasRank("youtuber"),
        hw = (0, us.useCallback)((() => as.e.getPlayerProfile(Cs, {
          lowerCaseName: Cs.getPlayerName().toLowerCase()
        }).then((ss => {
          ew(ss.socialLinks)
        })).catch((ss => {
          console.error("Failed to refresh social links", ss)
        }))), [Cs]);

      function Ww(ss) {
        ss !== rs && ((0, Ls.p)(ss) ? (ss = (0, Ls.s)(ss), es(os("homePage:nameCharacters"))) : es(null), gw.current && (gw.current.value = ss), Ds(ss))
      }
      return (0, us.useEffect)((() => (!0 === ns ? (clearInterval(Dw.current), Dw.current = setInterval(Qs, 1e3)) : clearInterval(Dw.current), () => {
        clearInterval(Dw.current)
      })), [ns, Qs]), (0, us.useEffect)((() => {
        var ss;
        Ds(null !== (ss = Cs.getPlayerName()) && void 0 !== ss ? ss : "")
      }), [Cs]), (0, us.useEffect)((() => {
        if (!ns || !Tw || ms) return;
        let ss = !1;
        return Hw(!0), ew([]), as.e.getPlayerProfile(Cs, {
          lowerCaseName: Cs.getPlayerName().toLowerCase()
        }).then((ws => {
          ss || ew(ws.socialLinks)
        })).catch((ss => {
          console.error("Failed to load social links", ss)
        })).finally((() => {
          ss || Hw(!1)
        })), () => {
          ss = !0
        }
      }), [ns, Tw, ms, Cs]), (0, Ps.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [cs && (0, Ps.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: os("settingsMenu:accountSettingsInGameWarning")
        }), (0, Ps.jsxs)("div", {
          ref: rw,
          className: Es()("AccountSettingsLockable", {
            AccountSettingsLocked: cs
          }),
          "data-pad-ignore": cs || void 0,
          children: [(0, Ps.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, Ps.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [os("homePage:discordNamePopupTitle"), (0, Ps.jsxs)(Vs.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, ps.f)({
                  name: Cs.getPlayerName()
                }),
                onClick: () => {
                  Is.e.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, Ps.jsx)(Ks.e, {
                  name: "arrow-up-right-from-square"
                }), " ", os("profileCard:viewProfile")]
              })]
            }), (0, Ps.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, Ps.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [gs.featureFlags.canChangeName && (0, Ps.jsx)(Fs.c, {
                  className: "EnterName",
                  placeholderText: os("homePage:enterName"),
                  maxLength: Ls.i,
                  defaultValue: rs,
                  onValueChange: ss => {
                    Ww(ss)
                  },
                  forcedText: Mw || !gs.featureFlags.canChangeName ? rs : null,
                  blurOnEnter: !0,
                  domRef: gw
                }), (0, Ps.jsx)(Zs.h, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Ww((0, Ls.e)())
                  },
                  children: (0, Ps.jsx)(Ks.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !gs.featureFlags.canChangeName && (0, Ps.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Ls.c)(rs, !gs.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, Ps.jsx)(Zs.h, {
                className: "ChooseNameButton",
                disabled: Mw || rs === Cs.getPlayerName(),
                onClick: () => {
                  rs.length < Ls.l ? es(os("homePage:changeNameMinLengthError", {
                    length: Ls.l
                  })) : rs.length > Ls.i ? es(os("homePage:changeNameMaxLengthError", {
                    length: Ls.i
                  })) : (lw(!0), es(null), (0, ts.g)(Cs, rs).then((ss => {
                    lw(!1), "taken" === ss.outcome ? es(os("homePage:nameTaken")) : "refused" === ss.outcome ? es(ss.message) : "failed" === ss.outcome && es(os((0, ts.f)(ss.failure)))
                  })))
                },
                children: os("general:choose")
              })]
            }), ys && (0, Ps.jsx)("div", {
              className: "ChooseAccNameError",
              children: ys
            })]
          }), (0, Ps.jsx)(Os.d, {
            label: (() => {
              if ((0, sw.m)(xs)) {
                const ss = (0, bs.s)(Us.code, "general:timeLeft"),
                  ws = (0, fs.jb)(ss, Date.now(), xs + sw.j);
                return `${os("settingsMenu:hideSocialLocation")} (${os("general:timeLeft",{time:ws})})`
              }
              return os("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ss = !(0, sw.m)(xs);
              (0, aw.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ss ? "on" : "off"
              }), mw(!0), as.e.setHideSocialLocation(Cs, ss).then((() => {
                Is.e.set({
                  hideSocialLocationFrom: ss ? Date.now() : null
                })
              })).finally((() => {
                mw(!1)
              }))
            },
            checked: (0, sw.m)(xs),
            disabled: Cw
          }), Tw && (0, Ps.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Ps.jsx)("div", {
              className: "AccountSettingsLabel",
              children: os("settingsMenu:socialLinks")
            }), Bw && (0, Ps.jsx)(zs.d, {}), !Bw && (0, Ps.jsx)(Yw.c, {
              socialLinks: Iw,
              editable: !0,
              userContext: Cs,
              onLinksUpdated: hw
            })]
          }), (0, Ps.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ps.jsx)("div", {
              className: "AccountSettingsLabel",
              children: os(zw ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Ps.jsx)(Ys.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), gs.featureFlags.useLogin && (null !== Cs.loggedInInfo || Cs.isLoggedIn()) && (0, Ps.jsxs)(Ps.Fragment, {
              children: [(0, Ps.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Ps.jsxs)(Zs.X, {
                onClick: () => {
                  (0, Ss.f)(Cs.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: Cs.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, Ps.jsx)(Ks.e, {
                  name: "right-from-bracket"
                }), os("auth:signOut")]
              })]
            })]
          }), null !== kw && (0, Ps.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ps.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Ps.jsx)(Xs.c, {
                tierId: kw.tier
              })
            }), (0, Ps.jsx)(Sw, {
              showing: ns
            })]
          }), !Pw && qs && (0, Ps.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ps.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Ps.jsx)(Xs.c, {
                tierId: Gw.id
              })
            }), null !== xw && (0, Ps.jsx)(is, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: xw
            }), (0, Ps.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, Ps.jsxs)(Zs.q, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, tw.n)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Ps.jsx)(Xs.f, {}), os(null !== xw ? "store:upgradeToHyperRank" : Ew.getKey)]
              }), null !== xw && (0, Ps.jsx)(bw, {
                className: "AccountSettingsSuperRankProlong"
              }), Uw]
            }), (0, Ps.jsx)(Aw.d, {
              ...ks
            })]
          }), Pw && (0, Ps.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ps.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, Ps.jsx)(Xs.c, {
                tierId: Gw.id
              }), Qw && (0, Ps.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", Qw, ")"]
              })]
            }), qw && (0, Ps.jsx)(Sw, {
              showing: ns
            }), qs && nw && (0, Ps.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, fs.Pc)(Cs.superRankInfo) && (0, Ps.jsx)(vw, {
                subscribable: Gw.id === Ns.e.id,
                days: uw.product.days,
                price: uw.price,
                buying: Jw,
                onBuyDays: () => {
                  jw(uw.id, "accountSettings")
                }
              }), Uw]
            }), Kw && (0, Ps.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: os(Kw)
            }), (0, Ps.jsx)(Aw.d, {
              ...ks
            })]
          }), (0, Ps.jsx)(Xw, {
            showing: ns
          }), gs.featureFlags.useSocialFeatures && (0, Ps.jsx)(UG, {
            showing: ns
          }), (0, Ps.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Ps.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Ps.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: os(xG(Ow, zw))
              }), (0, Ts.isDiscordClient)() && (0, Ps.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: os("auth:discordActivityKickWarning")
              }), (0, Ps.jsx)(JG, {
                showing: ns
              })]
            }), (0, Ps.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: os(Ow ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function xG(ss, ws) {
      return ss ? ws ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var qG = Gs(37171),
      kG = Gs(5450),
      QG = Gs(1713),
      MG = Gs(2365),
      lG = Gs(11439),
      CG = Gs(37177);

    function mG() {
      const {
        t: ss
      } = (0, bs.B)();
      return (0, MG.f)("localPlayerAlive") ? (0, Ps.jsx)(lG.c, {
        icon: "camera-alt",
        title: ss("screenshotMode:title"),
        sub: ss("screenshotMode:entrySub"),
        onClick: CG.d
      }) : null
    }
    var gG = Gs(37197);
    const rG = (0, us.memo)((function(ss) {
        let {
          inGame: ws
        } = ss;
        const {
          t: Gs,
          selectedLanguage: us
        } = (0, bs.B)(), {
          clientEscMenuOptions: ns,
          showDebugOverlay: cs,
          isTouchScreen: Es
        } = (0, Is.t)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Ks = (0, Cs.i)("hideCoordinates");
        let os = "settingsMenu:showCoordinates",
          Zs = "settingsMenu:showChunkCoordinates";

        function Us(ss) {
          const ws = new Intl.DisplayNames([ss], {
            type: "language"
          }).of(ss);
          return ws.charAt(0).toUpperCase() + ws.slice(1)
        }
        return Ks && (os = "settingsMenu:showCoordinatesHidden", Zs = "settingsMenu:showChunkCoordinatesHidden"), (0, Ps.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [ws && gs.featureFlags.canUseInviteLinks && (0, Ps.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ps.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: Gs("settingsMenu:inviteLink")
            }), (0, Ps.jsx)(qG.e, {})]
          }), (0, Ps.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ps.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: Gs("settingsMenu:language")
            }), (0, Ps.jsx)(kG.b, {
              options: Object.entries(bs.l).map((ss => {
                let [ws, Gs] = ss;
                return {
                  label: (0, Ps.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Ps.jsx)("img", {
                      src: Gs.flagImg,
                      alt: "flag"
                    }), (0, Ps.jsxs)("span", {
                      children: [Us(ws), " ", (0, Ps.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", ws, ")"]
                      })]
                    })]
                  }),
                  value: ws
                }
              })),
              value: us.code,
              onChange: ss => {
                Dw.f.get().setCurrentLanguage(ss.value)
              }
            })]
          }), ws && Es && (0, gG.c)() && (0, Ps.jsx)(mG, {}), !(0, gs.isMobileApp)() && (0, QG.h)() && gs.featureFlags.useForceRotateForceFullscreenOverlay && (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:disableFullscreenMode"),
            checked: ns.disableFullscreen,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                disableFullscreen: ss
              })
            }
          }), (0, Ps.jsx)(Os.d, {
            label: Gs(os),
            checked: ns.showCoordinates,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showCoordinates: ss
              })
            },
            disabled: Ks
          }), (0, Ps.jsx)(Os.d, {
            label: Gs(Zs),
            checked: ns.showChunkCoordinates,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showChunkCoordinates: ss
              })
            },
            disabled: Ks
          }), (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:showFps"),
            checked: ns.showFPS,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showFPS: ss
              })
            }
          }), (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:disableBunnyHopping"),
            checked: ns.disableBunnyHopping,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                disableBunnyHopping: ss
              })
            }
          }), (0, sG.t)() && (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:showChat"),
            checked: ns.showChat,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showChat: ss
              })
            }
          }), (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:showDebugOverlay"),
            checked: cs,
            onClick: ss => {
              Is.e.set({
                showDebugOverlay: ss
              })
            }
          }), gs.featureFlags.useSocialFeatures && (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:showFriendOnlineToasts"),
            checked: ns.showFriendOnlineToasts,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showFriendOnlineToasts: ss
              })
            }
          }), (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:showNewItemIndicator"),
            checked: ns.showNewItemIndicator,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showNewItemIndicator: ss
              })
            }
          }), (0, Ps.jsx)(Os.d, {
            label: Gs("settingsMenu:showTeamSymbols"),
            checked: ns.showTeamSymbols,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showTeamSymbols: ss
              })
            },
            circleInfoText: Gs("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      DG = (0, us.memo)((function() {
        const {
          t: ss
        } = (0, bs.B)(), {
          soundVolume: ws,
          musicVolume: Gs,
          clientEscMenuOptions: us
        } = (0, Is.t)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Ps.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Ps.jsx)(Os.k, {
            name: ss("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Gs,
            onChange: ss => {
              Is.e.set({
                musicVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Ps.jsx)(Os.k, {
            name: ss("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ws,
            onChange: ss => {
              Is.e.set({
                soundVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Ps.jsx)(Os.d, {
            label: ss("settingsMenu:showSoundDirections"),
            checked: us.showSoundDirections,
            onClick: ss => {
              Is.e.setClientEscMenuOptions({
                showSoundDirections: ss
              })
            },
            circleInfoText: ss("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var yG = Gs(1114),
      FG = Gs(1730),
      zG = Gs(2803),
      OG = Gs(2791),
      IG = Gs(2643);
    const eG = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function BG() {
      const {
        t: ss
      } = (0, bs.B)(), ws = (0, IG.e)(), {
        mobilePushNotificationsCanAsk: Gs
      } = (0, Is.t)(["mobilePushNotificationsCanAsk"]), [ns, cs] = (0, us.useState)(null), [Es, Ks] = (0, us.useState)(!1), [os, Us] = (0, us.useState)(null), [xs, qs] = (0, us.useState)(!1), ks = (0, us.useCallback)((() => {
        (0, zG.c)().then((ss => {
          ws.current && (cs(ss), Ks(!1))
        })).catch((ss => {
          console.error("Failed to load push notification targets:", ss), ws.current && Ks(!0)
        }))
      }), [ws]), Qs = (0, us.useCallback)((() => {
        (0, OG.e)().then((ss => {
          ws.current && Us((() => ss))
        }))
      }), [ws]);
      (0, us.useEffect)((() => {
        ks()
      }), [ks]), (0, us.useEffect)((() => {
        Qs()
      }), [Qs, Gs]), (0, FG.i)(zG.h, ks);
      const Ms = null === ns ? [] : Object.keys(eG).filter((ss => ns[ss] > 0));
      return (0, Ps.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Ps.jsx)("div", {
          className: "SliderText",
          children: ss("notificationSettings:pushNotifications")
        }), null === ns && Es && (0, Ps.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsLoadFailed")
        }), null !== ns && 0 === Ms.length && (0, Ps.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsNone")
        }), Ms.length > 0 && (0, Ps.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Ms.map((ws => {
            var Gs;
            return (0, Ps.jsx)("li", {
              children: ss(eG[ws], {
                count: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns[ws]) && void 0 !== Gs ? Gs : 0
              })
            }, ws)
          }))
        }), null !== os && (0, Ps.jsx)(Zs.h, {
          className: "PushNotificationSettingsButton",
          loading: xs,
          onClick: () => {
            qs(!0), os().catch((ss => {
              console.error("Failed to turn on push notifications:", ss)
            })).finally((() => {
              ws.current && (qs(!1), Qs())
            }))
          },
          children: ss("notificationSettings:pushTurnOn")
        })]
      })
    }
    var HG = Gs(4148),
      TG = Gs(2779),
      hG = Gs(1945),
      SG = Gs(41);
    async function tG() {
      return "dailyDropReminderAsked_" + (await hs.userContextManager.getCurrentUserContext()).whamm
    }

    function RG(ss) {
      return async function(ss) {
        if (ss.remindersOn || (0, Is.i)(Is.e.get("gameState"))) return null;
        const ws = await tG();
        if (null !== SG.f.getItem(ws)) return null;
        const [Gs, us] = await Promise.all([(0, OG.e)().catch((ss => (console.error("Couldn't tell whether this device can take push notifications:", ss), null))), WG()]);
        if (null === Gs && !us) return null;
        if (null !== Gs && ((0, TG.e)() || (0, OG.i)())) return null;
        return {
          askedKey: ws,
          requester: Gs
        }
      }(ss).catch((ss => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ss), null)))
    }

    function WG() {
      return (0, zG.c)().then((ss => ss.app + ss.browser + ss.msnPlay > 0), (ss => (console.error("Couldn't tell where push notifications reach this account:", ss), !0)))
    }
    async function VG(ss) {
      const ws = (0, HG.z)({
          remindersOn: !0
        }),
        Gs = null === ss ? Promise.resolve() : ss(),
        [us, ns] = await Promise.allSettled([ws, Gs]);
      "rejected" === us.status && console.error("Failed to turn on Lucky Skin Block reminders:", us.reason), "rejected" === ns.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ns.reason), "rejected" !== us.status && "rejected" !== ns.status || hG.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const LG = {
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
      pG = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function vG(ss) {
      let {
        setting: ws,
        value: Gs
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = (0, IG.e)(), [Ks, os] = (0, us.useState)(null), [Zs, Us] = (0, us.useState)(!1), [xs, qs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        "remindersOn" === ws && (0, OG.e)().then((ss => {
          cs.current && qs((() => ss))
        }), (ss => {
          console.error("Couldn't tell whether this device can take push notifications:", ss)
        }))
      }), [ws, cs]), (0, Ps.jsx)(Os.d, {
        className: Es()({
          DailyDropSettingFailed: Zs
        }),
        label: ns(pG[ws].label),
        checked: null !== Ks && void 0 !== Ks ? Ks : Gs,
        note: Zs ? ns("dailyDrop:settingFailed") : void 0,
        onClick: ss => {
          null === Ks && (os(ss), Us(!1), ss && null !== xs && xs().catch((ss => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ss)
          })), (0, HG.v)("daily_drop.setting", `${pG[ws].reportAs}_${ss?"on":"off"}`), "remindersOn" === ws && tG().then((ss => {
            SG.f.setItem(ss, !0)
          }), (ss => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ss)
          })), (0, HG.z)("hidden" === ws ? {
            hidden: ss
          } : {
            remindersOn: ss
          }).catch((ss => {
            console.error(`Failed to save the Lucky Skin Block's ${ws} setting:`, ss), cs.current && Us(!0)
          })).finally((() => {
            cs.current && os(null)
          })))
        }
      })
    }
    const YG = (0, us.memo)((function() {
      const {
        t: ss
      } = (0, bs.B)(), {
        clientEscMenuOptions: ws
      } = (0, Is.t)(["clientEscMenuOptions"]), {
        userContext: Gs
      } = (0, ls.d)(), us = Gs.dailyDrop;
      return (0, Ps.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [gs.featureFlags.useSocialFeatures && (0, Ps.jsx)(Os.h, {
          label: ss("notificationSettings:friendRequests"),
          options: yG.c.map((ws => ({
            value: ws,
            label: ss(LG[ws].label)
          }))),
          value: ws.friendRequestNotifications,
          onChange: ss => {
            Is.e.setClientEscMenuOptions({
              friendRequestNotifications: ss
            })
          },
          circleInfoText: (0, Ps.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: yG.c.map((ws => (0, Ps.jsxs)("div", {
              children: [(0, Ps.jsx)("b", {
                children: ss(LG[ws].label)
              }), ": ", ss(LG[ws].info)]
            }, ws)))
          })
        }), null !== us && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(vG, {
            setting: "remindersOn",
            value: us.remindersOn
          }), (0, Ps.jsx)(vG, {
            setting: "hidden",
            value: us.hidden
          })]
        }), (0, Ps.jsx)(BG, {})]
      })
    }));
    var aG = Gs(6310),
      fG = Gs(838),
      NG = Gs(950),
      XG = Gs(1083),
      AG = Gs(5180),
      dG = Gs(5177),
      iG = Gs(37202),
      su = Gs(701),
      wu = Gs(25),
      Gu = Gs(1155),
      uu = Gs(1181),
      nu = Gs(1164);

    function cu() {
      const {
        t: ss
      } = (0, bs.B)(), {
        clientEscMenuOptions: ws
      } = (0, Is.t)(["clientEscMenuOptions"]), Gs = (0, nu.p)(Gu.z), ns = (0, us.useRef)({
        landscape: !1,
        portrait: !1
      });
      ns.current.landscape ||= (0, uu.c)(), ns.current.portrait ||= (0, uu.e)();
      const cs = function(ss, ws, Gs) {
        return ss ? ws ? ["portrait", "landscape"] : ["portrait"] : Gs ? ["landscape", "portrait"] : ["landscape"]
      }(Gs, ns.current.landscape, ns.current.portrait);
      return (0, Ps.jsx)(Ps.Fragment, {
        children: cs.map((Gs => {
          const us = function(ss) {
              return "portrait" === ss ? "cameraFOVPortrait" : "cameraFOV"
            }(Gs),
            ns = "portrait" === Gs || cs.length > 1,
            Es = ss("portrait" === Gs ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Ps.jsx)(Os.k, {
            name: ns ? `${ss("settingsMenu:fieldOfView")} (${Es})` : ss("settingsMenu:fieldOfView"),
            min: Gu.j,
            max: Gu.i,
            step: 1,
            initValue: ws[us],
            onChange: ss => {
              Is.e.setClientEscMenuOptions("cameraFOVPortrait" === us ? {
                cameraFOVPortrait: ss
              } : {
                cameraFOV: ss
              })
            }
          }, Gs)
        }))
      })
    }
    var Eu = Gs(987),
      Ju = Gs(2269),
      Ku = Gs(6211),
      ju = Gs(6110);
    const bu = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ou(ss) {
      return bu.has(ss) ? rs.gameBridge.lookup("Jm", null) : null
    }

    function Zu(ss) {
      if (!(0, su.H)(Is.e.get("clientEscMenuOptions")[ss])) return Is.e.get("clientEscMenuOptions")[ss];
      const ws = ou(ss);
      return null !== ws ? ws[bu.get(ss)] : SG.f.getItem(ss)
    }

    function Uu(ss, ws, Gs) {
      return null !== Gs && ss >= ws && Gs > ss
    }

    function Pu(ss) {
      let ws, Gs = null;
      const us = {
        own(us) {
          const ns = function(ss, ws) {
            if ((0, su.H)(SG.f.getItem(ss))) return null;
            const Gs = "vertical" === bu.get(ss) ? 1 : 0;
            return (0, Ju.e)((0, Ku.e)()[Gs], ws[Gs], (0, aG.g)(ws)[Gs])
          }(ss, us);
          return void 0 !== ws && ns === ws || (Gs = ns), Gs
        },
        toSave(ss, Gs, ns) {
          const cs = us.own(ns);
          return ws = Uu(ss, Gs, cs) ? cs : ss, ws
        }
      };
      return us
    }

    function xu(ss, ws, Gs) {
      return us => {
        const ns = ws.own(Gs);
        return Uu(us, ss, ns) ? `\u2066${`${ns}\xa0\u2192\xa0${us}`}\u2069` : String(us)
      }
    }

    function qu(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws;
      if ("useTouchControls" === ss) return void(0, ju.d)(ws);
      ss in Is.e.get("clientEscMenuOptions") && Is.e.setClientEscMenuOptions({
        [ss]: ws
      });
      const us = ou(ss);
      null !== us && rs.gameBridge.send("setChunkAddDistance", {
        ...us,
        [bu.get(ss)]: ws
      }), SG.f.setItem(ss, Gs)
    }
    var ku = Gs(6220),
      Qu = Gs(37211);

    function Mu() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), {
        clientEscMenuOptions: Gs
      } = (0, Is.t)(["clientEscMenuOptions"]), [ns, cs] = (0, us.useState)(!1), [Es, Ks] = (0, us.useState)(!1), os = () => {
        cs((0, Qu.z)()), Ks((0, ku.h)("pixelScale"))
      };
      let Zs;
      if ((0, us.useEffect)((() => (os(), (0, Qu.I)(os))), []), (0, FG.i)("appManagerUpdated|clientEscMenuOptions", os), Eu.B) {
        Zs = Gs.pixelSmoothing && (Es || ns) ? (0, Ps.jsx)(lu, {
          on: !Es
        }) : null
      }
      return (0, Ps.jsx)(Os.k, {
        name: ws("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ss = Gs.pixelScale) && void 0 !== ss ? ss : 1,
        onChange: ss => {
          const ws = ss !== Is.e.get("clientEscMenuOptions").pixelScale || (0, Qu.x)();
          ws && (0, ku.l)("pixelScale"), Is.e.setClientEscMenuOptions({
            pixelScale: ss
          }), ws && (0, Qu.h)()
        },
        circleInfoText: ws("settingsMenu:pixelScaleInfo"),
        note: ns ? ws("settingsMenu:pixelScaleLowered") : void 0,
        format: ss => `${ss}x`,
        labelAction: Zs
      })
    }

    function lu(ss) {
      let {
        on: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)();
      return (0, Ps.jsx)(Zs.cb, {
        ariaLabel: Gs("settingsMenu:pixelScaleAutoLabel"),
        active: ws,
        pressed: ws,
        onClick: () => {
          ws ? (0, ku.l)("pixelScale") : ((0, ku.d)("pixelScale"), Is.e.setClientEscMenuOptions({
            pixelScale: (0, gs.getDeviceDefaultPixelScale)()
          })), (0, Qu.h)()
        },
        children: Gs("settingsMenu:pixelScaleAuto")
      })
    }
    var Cu = Gs(37233),
      mu = Gs(6304),
      gu = Gs(37236);

    function ru(ss) {
      let {
        hitFreeze: ws,
        hitFreezeFull: Gs
      } = ss;
      return ws ? Gs ? "full" : "light" : "off"
    }

    function Du(ss) {
      var ws, ns, cs;
      let {
        minChunkAddDist: Ks,
        getValue: os,
        onChange: Zs,
        setApplySettingsCallback: Us
      } = ss;
      const {
        t: xs
      } = (0, bs.B)(), {
        clientEscMenuOptions: qs
      } = (0, Is.t)(["clientEscMenuOptions", "showDistantNametags"]), ks = (0, us.useRef)(os("showFog")), Qs = (0, us.useRef)(qs.antiAliasing), Ms = (0, us.useRef)(qs.useWebGpu), [ls, ms] = (0, us.useState)(null), [rs, Ds] = (0, us.useState)(!1), [ys, Fs] = (0, us.useState)(!1), [zs, Bs] = (0, us.useState)(!1), [Hs, Ts] = (0, us.useState)((() => (0, dG.e)(gs.featureFlags.settings.canUseShaderPacks))), [hs] = (0, us.useState)((() => Is.e.isWebGpuDefaultOff())), [Ss] = (0, us.useState)(NG.j), [ts] = (0, us.useState)(XG.f), [Rs] = (0, us.useState)((() => {
        const ss = SG.f.getItem(wG.kc);
        return "boolean" === typeof ss ? ss : null
      })), Ws = !0 === Rs, [Vs] = (0, us.useState)((() => Is.e.isWebGpuOnStored()));
      (0, us.useEffect)((() => {
        let ss = !1;
        return (0, gs.hasUsableWebGpuAdapter)().then((async ws => {
          const Gs = Ws || Vs,
            us = !ws && Eu.B && await (0, gu.h)(Gs),
            ns = function(ss, ws, Gs) {
              return ss ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : ws ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: Gs,
                compatibilityOnly: Gs,
                onceTicked: Gs
              }
            }(ws, us, !ws && !us && !Gs && Eu.B && await (0, gu.h)(!0));
          ss || (ms(ns.usable), Ds(ns.compatibilityOnly), Fs(ns.onceTicked))
        })), (0, dG.i)(gs.featureFlags.settings.canUseShaderPacks) && (0, AG.c)().then((async ws => {
          const us = null !== ws && await async function(ss) {
            const [{
              isShaderPackActive: ws
            }, {
              loadPageShaderPackCompiler: us
            }] = await Promise.all([Gs.e(167).then((() => Gs(8924))), Promise.all([Gs.e(101), Gs.e(163)]).then((() => Gs(8875)))]);
            return ws(ss, await us())
          }(ws);
          ss || Ts(us)
        })), () => {
          ss = !0
        }
      }), [Ws, Vs]);
      const Ls = (!(Hs && !Ws) || !rs) && ls,
        ps = ys ? zs : qs.useWebGpu,
        vs = !ys && Ms.current,
        Ys = function(ss, ws, Gs, us, ns, cs) {
          return cs ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, iG.d)(Gs, us) && !0 === ws ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== ws ? "settingsMenu:newWebGpu" : ns ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ss && !1 !== ws,
            disabled: !0 !== ws
          }
        }(ps, Ls, Hs, hs, Ss, ts),
        as = (qs.useWebGpu || (0, iG.d)(Hs, hs)) && Hs && !0 === Ls,
        fs = (0, Cs.i)("lightingOverride"),
        Ns = !(0, su.H)(fs);
      let Xs = "settingsMenu:enableLighting";
      Ns && (Xs = fs ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const As = ss => {
          var ws, Gs, us;
          const ns = null !== (ws = ss.showFog) && void 0 !== ws ? ws : os("showFog"),
            cs = null !== (Gs = ss.antiAliasing) && void 0 !== Gs ? Gs : qs.antiAliasing,
            Es = null !== (us = ss.useWebGpu) && void 0 !== us ? us : ps,
            Ks = !Eu.B && ns !== ks.current || cs !== Qs.current || Es !== vs;
          Us(Ks ? () => Os.n : null)
        },
        ds = (0, Cs.i)("fogChunkDistanceOverride"),
        is = (0, Cs.i)("fogBlockDistanceOverride"),
        sw = !(0, su.H)(ds) || !(0, su.H)(is),
        ww = sw ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Gw, uw] = (0, aG.g)(Ks),
        [nw, Ew] = (0, mu.j)(Ks),
        Jw = xs("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Kw = Math.min(null !== (ws = os("chunkHorizAddDist")) && void 0 !== ws ? ws : Ks[0], nw),
        [jw] = (0, us.useState)((() => Pu("chunkHorizAddDist"))),
        [bw] = (0, us.useState)((() => Pu("chunkVertAddDist"))),
        ow = !sw && function(ss, ws) {
          return !0 === ss.showFog && ss.fogChunkDistance > ws
        }(qs, Kw);
      return (0, Ps.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Ps.jsx)(Os.k, {
          name: xs("settingsMenu:horizontalChunkLoadDistance"),
          min: Ks[0],
          max: Gw,
          selectableMax: nw,
          cappedNote: Jw,
          cappedNoteOnPush: !0,
          formatLabel: xu(nw, jw, Ks),
          step: 1,
          initValue: Kw,
          onChange: ss => {
            !0 === os("showFog") && ss < os("fogChunkDistance") && Zs("fogChunkDistance", ss), Zs("chunkHorizAddDist", ss, jw.toSave(ss, nw, Ks)), wu.j.bo("updatedChunkLoadDist")
          },
          circleInfoText: xs("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Ps.jsx)(Os.k, {
          name: xs("settingsMenu:verticalChunkLoadDistance"),
          min: Ks[1],
          max: uw,
          selectableMax: Ew,
          cappedNote: Jw,
          cappedNoteOnPush: !0,
          formatLabel: xu(Ew, bw, Ks),
          step: 1,
          initValue: Math.min(null !== (ns = os("chunkVertAddDist")) && void 0 !== ns ? ns : Ks[1], Ew),
          onChange: ss => {
            Zs("chunkVertAddDist", ss, bw.toSave(ss, Ew, Ks)), wu.j.bo("updatedChunkLoadDist")
          },
          circleInfoText: xs("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Ps.jsx)(Os.d, {
          label: xs("settingsMenu:chunkFadeIn"),
          checked: qs.chunkFadeIn,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              chunkFadeIn: ss
            })
          },
          circleInfoText: xs("settingsMenu:chunkFadeInInfo")
        }), es.devTools.supports("chunkBorders") && (0, Ps.jsx)(Os.d, {
          label: xs("settingsMenu:showChunkBorders"),
          checked: qs.showChunkBorders,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              showChunkBorders: ss
            })
          },
          circleInfoText: xs("settingsMenu:showChunkBordersInfo")
        }), (0, Ps.jsx)(Os.d, {
          label: xs(Xs),
          checked: qs.enableLighting,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              enableLighting: ss
            })
          },
          disabled: Ns
        }), (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ps.jsx)(Os.d, {
            label: xs(ww),
            checked: qs.showFog,
            onClick: ss => {
              As({
                showFog: ss
              }), Is.e.setClientEscMenuOptions({
                showFog: ss
              })
            },
            disabled: sw,
            className: Es()({
              SettingBoxWarning: ow
            })
          }), (0, Ps.jsx)(Os.k, {
            name: xs("settingsMenu:fogChunkDistance"),
            min: Ks[0],
            max: fG.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (cs = qs.fogChunkDistance) && void 0 !== cs ? cs : Ks[0],
            onChange: ss => {
              Is.e.setClientEscMenuOptions({
                fogChunkDistance: ss
              }), wu.j.bo("fogChunkDistanceChanged", ss)
            },
            circleInfoText: xs("settingsMenu:fogChunkDistanceInfo"),
            disabled: sw || !1 === os("showFog"),
            className: Es()({
              SettingBoxWarning: ow
            })
          }), ow && (0, Ps.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: xs("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !Eu.B && (0, Ps.jsx)(Os.d, {
          label: xs(as ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !as && qs.disableTexAtlas,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              disableTexAtlas: ss
            })
          },
          circleInfoText: xs("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: as
        }), (0, Ps.jsx)(cu, {}), (0, Ps.jsx)(Os.d, {
          label: xs("settingsMenu:disableViewBobbing"),
          checked: qs.disableBobbing,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              disableBobbing: ss
            })
          },
          circleInfoText: xs("settingsMenu:disableViewBobbingInfo")
        }), Eu.B && (0, Ps.jsx)(Os.h, {
          label: xs("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: xs("general:off")
          }, {
            value: "light",
            label: xs("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: xs("settingsMenu:hitFreezeFull")
          }],
          value: ru(qs),
          onChange: ss => {
            Is.e.setClientEscMenuOptions({
              hitFreeze: "off" !== ss,
              hitFreezeFull: "full" === ss
            })
          },
          circleInfoText: xs("settingsMenu:hitFreezeInfo")
        }), (0, Ps.jsx)(Os.d, {
          label: xs("settingsMenu:antiAliasing"),
          checked: qs.antiAliasing,
          onClick: ss => {
            As({
              antiAliasing: ss
            }), (0, ku.l)("antiAliasing"), Is.e.setClientEscMenuOptions({
              antiAliasing: ss
            })
          },
          circleInfoText: xs("settingsMenu:antiAliasingInfo")
        }), (0, Ps.jsx)(Mu, {}), (0, Ps.jsx)(Os.d, {
          label: xs("settingsMenu:pixelSmoothing"),
          checked: qs.pixelSmoothing,
          onClick: ss => {
            Is.e.setClientEscMenuOptions({
              pixelSmoothing: ss
            })
          },
          circleInfoText: xs("settingsMenu:pixelSmoothingInfo")
        }), Eu.B && (0, Ps.jsx)(Os.d, {
          label: xs("settingsMenu:distantNametags"),
          checked: (0, Cu.c)(),
          onClick: ss => {
            Is.e.set({
              showDistantNametags: ss
            })
          },
          circleInfoText: xs("settingsMenu:distantNametagsInfo")
        }), (0, Ps.jsx)(Os.d, {
          label: xs(Ys.translationKey),
          checked: Ys.checked,
          onClick: ss => {
            As({
              useWebGpu: ss
            }), ys ? (Bs(ss), Is.e.storeWebGpuTick(ss, Rs)) : Is.e.setClientEscMenuOptions({
              useWebGpu: ss
            })
          },
          circleInfoText: xs("settingsMenu:newWebGpuInfo"),
          disabled: Ys.disabled
        })]
      })
    }
    var yu = Gs(11414),
      Fu = Gs(37240),
      zu = Gs(11421),
      Ou = Gs(11491),
      Iu = Gs(37246);
    const eu = {
        color: 16777215,
        name: "white"
      },
      Bu = {
        color: 0,
        name: "black"
      },
      Hu = [eu, {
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
      }, Bu],
      Tu = [Bu, eu];

    function hu(ss) {
      return `${ss} px`
    }

    function Su(ss) {
      return `${ss}%`
    }

    function tu(ss) {
      let {
        settings: ws,
        onChange: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)(), ns = (ss, us) => {
        Gs((0, Iu.x)(ws, ss, us))
      }, cs = function(ss, Gs) {
        let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hu;
        const {
          min: cs,
          max: Es,
          step: Ks
        } = Iu.e[ss];
        return (0, Ps.jsx)(Os.k, {
          name: Gs,
          min: cs,
          max: Es,
          step: Ks,
          initValue: ws[ss],
          format: us,
          onChange: ws => {
            ns(ss, ws)
          }
        }, ss)
      }, Es = (ss, Gs, cs) => (0, Ps.jsx)(Ou.b, {
        label: ss,
        value: (0, Iu.m)(ws[Gs]),
        swatches: cs.map((ss => {
          let {
            color: ws,
            name: Gs
          } = ss;
          return {
            colour: (0, Iu.m)(ws),
            label: us(`crosshairSettings:color_${Gs}`)
          }
        })),
        customLabel: us("crosshairSettings:customColor"),
        onChange: ss => {
          const ws = (0, Iu.s)(ss);
          null !== ws && ns(Gs, ws)
        }
      }), Ks = ["lines", "dot", "circle"].filter((ss => ws[ss])), os = (ss, Gs, us) => (0, Ps.jsx)(Os.d, {
        label: Gs,
        checked: ws[ss],
        disabled: 1 === Ks.length && Ks[0] === ss,
        circleInfoText: us,
        onClick: ws => {
          ns(ss, ws)
        }
      }, ss), Zs = "shapes" === ws.style;
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [(0, Ps.jsx)(Os.h, {
          label: us("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: us("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: us("crosshairSettings:styleShapes")
          }],
          value: ws.style,
          onChange: ss => {
            ns("style", ss)
          }
        }), Es(us("crosshairSettings:color"), "color", Hu), cs("opacity", us("crosshairSettings:opacity"), Su), !Zs && cs("size", us("crosshairSettings:size"), Su), Zs && (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [os("lines", us("crosshairSettings:lines")), ws.lines && cs("lineLength", us("crosshairSettings:lineLength")), ws.lines && cs("lineThickness", us("crosshairSettings:lineThickness")), ws.lines && cs("gap", us("crosshairSettings:gap")), ws.lines && os("tStyle", us("crosshairSettings:tStyle"))]
        }), Zs && (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [os("dot", us("crosshairSettings:dot")), ws.dot && cs("dotSize", us("crosshairSettings:dotSize"))]
        }), Zs && (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [os("circle", us("crosshairSettings:circle")), ws.circle && cs("circleRadius", us("crosshairSettings:circleRadius")), ws.circle && cs("circleThickness", us("crosshairSettings:circleThickness"))]
        }), (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [cs("outline", us("crosshairSettings:outline"), (ss => ss > 0 ? hu(ss) : us("crosshairSettings:off"))), ws.outline > 0 && Es(us("crosshairSettings:outlineColor"), "outlineColor", Tu)]
        }), os("growOnClick", us("crosshairSettings:growOnClick")), Zs && os("forGuns", us("crosshairSettings:forGuns"), us("crosshairSettings:forGunsInfo"))]
      })
    }
    var Ru = Gs(1469),
      Wu = Gs(6659),
      Vu = Gs(6786),
      Lu = Gs(6827),
      pu = Gs(6834);
    const vu = ["sky", "grass", "stone", "sand", "snow", "night"],
      Yu = "4rem";

    function au(ss) {
      return {
        backgroundImage: `url(${ss})`,
        backgroundSize: `${Yu} ${Yu}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function fu(ss) {
      return {
        ...(() => {
          switch (ss) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return au(Wu);
            case "stone":
              return au(Vu);
            case "sand":
              return au(Lu);
            case "snow":
              return au(pu);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Nu(ss) {
      return Object.freeze({
        ...Iu.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ss
      })
    }
    const Xu = [{
        id: "default",
        settings: Iu.g
      }, {
        id: "cross",
        settings: Nu({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Nu({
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
        settings: Nu({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Nu({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Nu({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Nu({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Nu({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Au = ["growOnClick", "forGuns"];
    var du = Gs(37255);

    function iu(ss) {
      let {
        label: ws,
        selected: Gs,
        onClick: us,
        className: ns,
        style: cs,
        children: Ks
      } = ss;
      return (0, Ps.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Gs,
        title: ws,
        "aria-label": ws,
        "data-pad-focusable": !0,
        className: Es()("CrosshairBackdropSwatch", ns, {
          Selected: Gs
        }),
        style: cs,
        onClick: us,
        children: Ks
      })
    }

    function sn(ss) {
      let {
        backdrop: ws,
        onChange: Gs,
        game: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)();
      return (0, Ps.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": ns("crosshairSettings:background"),
        children: [us && (0, Ps.jsx)(iu, {
          label: ns("crosshairSettings:bg_game"),
          selected: us.selected,
          onClick: us.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Ps.jsx)(Ks.e, {
            name: "cube"
          })
        }), vu.map((ss => (0, Ps.jsx)(iu, {
          label: ns(`crosshairSettings:bg_${ss}`),
          selected: !(null !== us && void 0 !== us && us.selected) && ss === ws,
          style: fu(ss),
          onClick: () => {
            Gs(ss)
          }
        }, ss)))]
      })
    }

    function wn(ss) {
      let {
        settings: ws,
        touch: Gs,
        backdrop: us,
        onChange: ns
      } = ss;
      const {
        t: cs
      } = (0, bs.B)(), Ks = function(ss) {
        var ws;
        return null !== (ws = Xu.find((ws => (0, Iu.v)(ws.settings, ss, Au)))) && void 0 !== ws ? ws : null
      }(ws);
      return (0, Ps.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": cs("crosshairSettings:presets"),
        children: Xu.map((ss => {
          const bs = (null === Ks || void 0 === Ks ? void 0 : Ks.id) === ss.id;
          return (0, Ps.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": bs,
            "data-pad-focusable": !0,
            className: Es()("CrosshairPreset", {
              Selected: bs
            }),
            onClick: () => {
              ns(function(ss, ws) {
                return {
                  ...ws.settings,
                  growOnClick: ss.growOnClick,
                  forGuns: ss.forGuns
                }
              }(ws, ss))
            },
            children: [(0, Ps.jsx)("div", {
              className: "CrosshairPresetStage",
              style: fu(us),
              children: (0, Ps.jsx)(du.d, {
                settings: ss.settings,
                touch: Gs,
                inPreview: !0
              })
            }), (0, Ps.jsx)("div", {
              className: "CrosshairPresetName",
              children: cs(`crosshairSettings:preset_${ss.id}`)
            })]
          }, ss.id)
        }))
      })
    }
    var Gn = Gs(2025);

    function un(ss, ws) {
      const [Gs, ns] = (0, us.useState)(!1), cs = () => {
        ns(!1)
      }, [Es, Ks] = (0, us.useState)(!1), bs = (0, us.useRef)({
        growOnClick: ss.growOnClick,
        forGuns: ss.forGuns
      });
      (0, us.useEffect)((() => {
        const ws = bs.current;
        bs.current = {
          growOnClick: ss.growOnClick,
          forGuns: ss.forGuns
        }, (ss.growOnClick && !ws.growOnClick || ss.forGuns && !ws.forGuns) && Ks(!0)
      }), [ss.growOnClick, ss.forGuns]), (0, us.useEffect)((() => {
        if (!Es) return;
        const ss = setTimeout((() => {
          Ks(!1)
        }), 600);
        return () => {
          clearTimeout(ss)
        }
      }), [Es]);
      const os = Gs || Es;
      return {
        view: {
          pressed: os,
          spread: os && ss.forGuns && !ss.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ss => {
            !ss.target.closest(ws) && (0, Gn.b)(ss.currentTarget, ss.pointerId) && ns(!0)
          },
          onPointerUp: cs,
          onPointerCancel: cs,
          onLostPointerCapture: cs
        }
      }
    }

    function nn(ss) {
      let {
        settings: ws,
        touch: Gs,
        backdrop: us,
        className: ns,
        children: cs,
        label: Ks
      } = ss;
      const bs = un(ws, ".CrosshairStageControls");
      return (0, Ps.jsxs)("div", {
        className: Es()("CrosshairStage", ns),
        style: fu(us),
        ...bs.handlers,
        children: [(0, Ps.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Ks,
          children: (0, Ps.jsx)(du.d, {
            settings: ws,
            touch: Gs,
            inPreview: !0,
            ...bs.view
          })
        }), cs]
      })
    }
    const cn = "crosshairFullScreen";

    function En(ss) {
      let {
        settings: ws,
        touch: Gs,
        backdrop: cs,
        onBackdrop: os,
        inGame: Us,
        onChange: xs,
        onClose: qs
      } = ss;
      const {
        t: ks
      } = (0, bs.B)(), Qs = (0, us.useRef)(null);
      (0, Ru.m)("popup", Qs, qs),
      function(ss) {
        const ws = (0, us.useRef)(ss);
        ws.current = ss, (0, us.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [cn]: !0
          }, "");
          let ss = !1;
          const Gs = () => {
            ss = !0, ws.current()
          };
          return window.addEventListener("popstate", Gs), () => {
            var ws;
            window.removeEventListener("popstate", Gs), !ss && null !== (ws = window.history.state) && void 0 !== ws && ws[cn] && window.history.back()
          }
        }), [])
      }(qs);
      const Ms = (0, us.useRef)(qs);
      Ms.current = qs, (0, us.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Ms.current())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), []);
      const ls = un(ws, ".CrosshairFullScreenPanel"),
        [Cs, ms] = (0, us.useState)(!0),
        gs = Cs && Us;
      (0, us.useEffect)((() => {
        if (gs) return Is.e.set({
          crosshairGameView: !0
        }), () => {
          Is.e.set({
            crosshairGameView: !1
          })
        }
      }), [gs]);
      const [rs, Ds] = (0, us.useState)(!0);
      return (0, ns.createPortal)((0, Ps.jsxs)("div", {
        ref: Qs,
        className: "CrosshairFullScreen",
        style: gs ? void 0 : fu(cs),
        ...ls.handlers,
        children: [(0, Ps.jsx)(du.d, {
          settings: ws,
          touch: Gs,
          inEditor: !0,
          ...ls.view
        }), (0, Ps.jsxs)("div", {
          className: Es()("CrosshairFullScreenPanel", {
            Collapsed: !rs
          }),
          children: [(0, Ps.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Ps.jsx)(sn, {
              backdrop: cs,
              onChange: ss => {
                ms(!1), os(ss)
              },
              game: Us ? {
                selected: gs,
                onSelect: () => {
                  ms(!0)
                }
              } : void 0
            }), (0, Ps.jsx)(Zs.cb, {
              className: "CrosshairPanelToggle",
              ariaLabel: ks(rs ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Ds(!rs)
              },
              children: (0, Ps.jsx)(Ks.e, {
                name: rs ? "caret-up" : "pen"
              })
            }), (0, Ps.jsx)(Zs.h, {
              className: "CrosshairFullScreenDone",
              onClick: qs,
              padDefaultFocus: !0,
              children: ks("crosshairSettings:done")
            })]
          }), rs && (0, Ps.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Ps.jsx)(wn, {
              settings: ws,
              touch: Gs,
              backdrop: cs,
              onChange: xs
            }), (0, Ps.jsx)(tu, {
              settings: ws,
              onChange: xs
            })]
          })]
        })]
      }), document.body)
    }
    var Jn = Gs(4865),
      Kn = Gs(37267);

    function jn(ss) {
      let {
        settings: ws,
        onChange: Gs
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = (0, Kn.g)(ws), [os, Us] = (0, Jn.h)(), [xs, qs] = (0, us.useState)(!1), ks = (0, us.useRef)(null), [Qs, Ms] = (0, Jn.h)(), [ls, Cs] = (0, us.useState)(!1);
      return (0, Ps.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Ps.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Ps.jsxs)(Zs.cb, {
            className: Es()("CrosshairCopy", {
              ActiveSecondaryButton: os
            }),
            onClick: () => {
              (0, Jn.f)(cs, {
                useShareSheet: !1,
                onOutcome: ss => {
                  qs("failed" === ss), "copied" === ss && Us()
                }
              })
            },
            children: [(0, Ps.jsx)(Ks.e, {
              name: os ? "check" : "copy"
            }), " ", ns(os ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Ps.jsx)(Fs.c, {
            className: "CrosshairPaste",
            domRef: ks,
            ariaLabel: ns("crosshairSettings:paste"),
            placeholderText: ns("crosshairSettings:paste"),
            onValueChange: ss => {
              const ws = (0, Kn.d)(ss);
              Cs(!ws && ss.trim().length >= Kn.b), ws && (Gs(ws), ks.current.value = "", Ms())
            }
          })]
        }), xs && (0, Ps.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: cs,
          "aria-label": ns("crosshairSettings:copy"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Ps.jsxs)("div", {
          "aria-live": "polite",
          children: [ls && (0, Ps.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: ns("crosshairSettings:pasteInvalid")
          }), Qs && !ls && (0, Ps.jsx)("div", {
            className: "CrosshairShareNote",
            children: ns("crosshairSettings:applied")
          })]
        })]
      })
    }
    var bn = Gs(37271);
    let Zn = "sky";

    function Un(ss) {
      let {
        showing: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), {
        isTouchScreen: ns,
        gameState: cs,
        clientEscMenuOptions: Es
      } = (0, Is.t)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), os = (0, bn.m)(), [Us, xs] = (0, us.useState)(Zn), qs = ss => {
        Zn = ss, xs(ss)
      }, [ks, Qs] = (0, us.useState)(!1);
      return (0, us.useEffect)((() => {
        ws || Qs(!1)
      }), [ws]), (0, Ps.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Ps.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Ps.jsx)(nn, {
            className: "CrosshairPreviewStage",
            settings: os,
            touch: ns,
            backdrop: Us,
            label: Gs("crosshairSettings:preview"),
            children: (0, Ps.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Ps.jsx)(sn, {
                backdrop: Us,
                onChange: qs
              }), (0, Ps.jsxs)(Zs.cb, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Qs(!0)
                },
                children: [(0, Ps.jsx)(Ks.e, {
                  name: "expand"
                }), " ", Gs("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Ps.jsx)("div", {
          className: "SettingBox",
          children: (0, Ps.jsx)(wn, {
            settings: os,
            touch: ns,
            backdrop: Us,
            onChange: bn.g
          })
        }), (0, Ps.jsx)(jn, {
          settings: os,
          onChange: bn.g
        }), ns && (0, Ps.jsx)(zu.c, {
          note: (0, Fu.f)(ns, Es.touchActionButtons) ? Gs("crosshairSettings:touchNote") : void 0
        }), (0, Ps.jsx)(tu, {
          settings: os,
          onChange: bn.g
        }), ks && (0, Ps.jsx)(En, {
          settings: os,
          touch: ns,
          backdrop: Us,
          onBackdrop: qs,
          inGame: "inGame" === cs,
          onChange: bn.g,
          onClose: () => {
            Qs(!1)
          }
        })]
      })
    }
    var Pn = Gs(11417),
      xn = Gs(1686),
      qn = Gs(7270),
      kn = Gs(37275),
      Qn = Gs(5969),
      Mn = Gs(2280),
      Cn = Gs(37283),
      mn = Gs(11531),
      gn = Gs(1117);
    const rn = (0, us.memo)((function() {
      const {
        clientEscMenuOptions: ss
      } = (0, Is.t)(["clientEscMenuOptions"]), {
        recording: ws,
        clipping: Gs,
        hasClipBuffer: ns
      } = (0, MG.f)("replayRecorder"), cs = (0, MG.e)("connectedGame", (ss => ss.replay)), Ks = (0, Qn.k)(), bs = !1 === (0, Cs.i)("canRecordReplays"), os = !(0, Cn.i)();
      (0, us.useEffect)((() => {
        rs.gameBridge.send("setRecorderPrefs", {
          clipping: ss.enableClipping,
          clipSeconds: ss.clipDurationSeconds
        })
      }), [ss.enableClipping, ss.clipDurationSeconds]);
      const Us = Ks || cs,
        xs = !Us && !bs && !os,
        qs = ws || xs,
        ks = xs,
        Qs = ks && Gs && !ws;

      function Ms() {
        qs && rs.gameBridge.send("toggleRecording", null)
      }
      return (0, Ps.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Ps.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: ws ? (0, Ps.jsxs)(Ps.Fragment, {
              children: [(0, Ps.jsxs)(Zs.X, {
                className: "ReplayViewerCategoryButton",
                onClick: Ms,
                disabled: !qs,
                children: [(0, Ps.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Ps.jsx)(Mn.c, {
                  noaAction: "recordGame"
                })]
              }), (0, Ps.jsx)(kn.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Ps.jsxs)(Zs.h, {
              className: "ReplayViewerCategoryButton",
              onClick: Ms,
              disabled: !qs,
              children: [(0, Ps.jsx)("span", {
                children: "Start Recording"
              }), (0, Ps.jsx)(Mn.c, {
                noaAction: "recordGame"
              })]
            })
          }), os && (0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: mn.e.appCantSave.text
          }), bs && !os && (0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Us && !ws && !os && (0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ps.jsx)(Os.d, {
            label: "Enable clipping",
            checked: ss.enableClipping,
            disabled: !ks,
            onClick: function(ss) {
              ks && Is.e.setClientEscMenuOptions({
                enableClipping: ss
              })
            },
            className: Es()({
              SettingBoxDisabled: !ks
            })
          }), (0, Ps.jsx)(Os.k, {
            name: "Clip duration (seconds)",
            min: gn.k,
            max: gn.g,
            step: gn.b,
            initValue: ss.clipDurationSeconds,
            onChange: function(ss) {
              Is.e.setClientEscMenuOptions({
                clipDurationSeconds: ss
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !ks || !ss.enableClipping
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ps.jsxs)(Zs.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Qs && rs.gameBridge.send("saveClip", null)
            },
            disabled: !Qs,
            children: [(0, Ps.jsx)("span", {
              children: "Record clip"
            }), (0, Ps.jsx)(Mn.c, {
              noaAction: "recordClip"
            })]
          }), ss.enableClipping && !ns && ks && !ws && (0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), ws && (0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ps.jsxs)(Zs.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Qn.j)(!0), Is.e.set({
                openEverythingMenuName: null
              })
            },
            disabled: Ks,
            children: [(0, Ps.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Ps.jsx)(Mn.c, {
              noaAction: "replayViewerOpen"
            })]
          }), Ks && (0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ps.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Ps.jsx)("iframe", {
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
    var Dn = Gs(4580);

    function yn() {
      return Promise.all([Gs.e(101), Gs.e(163), Gs.e(161), Gs.e(158)]).then((() => Gs(45506))).then((ss => ({
        default: ss.ShaderPackCategory
      })), (ss => (console.error("Failed to load the shader pack settings", ss), {
        default: Fn
      })))
    }

    function Fn() {
      const {
        t: ss
      } = (0, bs.B)();
      return (0, Ps.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ss("shaderPack:tabLoadFailed")
      })
    }
    var zn = Gs(1675),
      On = Gs(824);
    const In = /party\s*voice/i;
    let en = !1;

    function Bn(ss) {
      return Object.keys(ss).some((ss => ss.startsWith("__reactFiber$")))
    }
    const Hn = ".MenuSideBarBody, .MenuSideBarSection";

    function Tn(ss) {
      var ws;
      return (null !== (ws = ss.textContent) && void 0 !== ws ? ws : "").replace(/\s+/g, " ").trim()
    }

    function hn(ss) {
      for (const ws of function(ss) {
          const ws = new Set;
          for (const Gs of ss.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) ws.add(Gs);
          for (const Gs of [ss, ...ss.querySelectorAll(Hn)])
            for (const ss of Gs.children) ws.add(ss);
          return [...ws]
        }(ss))
        if (!Bn(ws) || !ws.matches(Hn) && In.test(Tn(ws))) return ws;
      return null
    }

    function Sn(ss) {
      return ss.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const tn = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Rn(ss) {
      const ws = document.createTreeWalker(ss, NodeFilter.SHOW_TEXT, {
        acceptNode: ss => {
          var ws, Gs;
          return tn.has(null !== (ws = null === (Gs = ss.parentElement) || void 0 === Gs ? void 0 : Gs.tagName.toUpperCase()) && void 0 !== ws ? ws : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let cs = ws.nextNode(); null !== cs; cs = ws.nextNode()) {
        var Gs;
        const ss = (null !== (Gs = cs.textContent) && void 0 !== Gs ? Gs : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ss) {
          var us, ns;
          return (null !== (us = null === (ns = ss.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === ns ? void 0 : ns[0]) && void 0 !== us ? us : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Wn(ss, ws) {
      const Gs = Sn(ws).slice(0, 40) || "blank";
      return `${(Sn(ss.toLowerCase())||"none").slice(0,Math.max(23,On.V-1-Gs.length))}:${Gs}`.slice(0, On.V)
    }

    function Vn(ss, ws) {
      const Gs = 10 ** ws;
      return Math.round(ss * Gs) / Gs
    }

    function Ln(ss, ws) {
      return `${Vn(ss,1)}x${Vn(ws,1)}`
    }

    function pn(ss, ws, Gs, us) {
      return `${Ln(ss,ws)}+${Vn(Gs,1)}+${Vn(us,1)}`
    }

    function vn() {
      var ss, ws;
      const Gs = [`inner ${Ln(window.innerWidth,window.innerHeight)}`, `screen ${Ln(window.screen.width,window.screen.height)}`],
        us = window.visualViewport;
      us && Gs.push(`visual ${pn(us.width,us.height,us.offsetLeft,us.offsetTop)}@${Vn(us.scale,2)}`), Gs.push(`dpr ${Vn(window.devicePixelRatio,2)}`, "fullscreen " + ((0, QG.m)() ? "yes" : "no"));
      const ns = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.type;
      ns && Gs.push(`orientation ${ns}`);
      const cs = null !== (ws = document.getElementById("wasm-game-canvas")) && void 0 !== ws ? ws : document.getElementById("noa-canvas");
      if (cs) {
        const ss = cs.getBoundingClientRect(),
          ws = "hidden" === getComputedStyle(cs).visibility ? " hidden" : "";
        Gs.push(`canvas ${pn(ss.width,ss.height,ss.left,ss.top)}${ws}`)
      } else Gs.push("canvas none");
      return Gs.join(" ")
    }
    let Yn = null;
    const an = ["bug", "feedback"],
      fn = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Nn = ["idea", "balance", "like", "dislike", "other"],
      Xn = {
        bug: fn,
        feedback: Nn
      },
      An = ["minor", "moderate", "urgent"];
    const dn = ["image/png", "image/jpeg", "image/webp"],
      sc = [...dn, "video/mp4", "video/webm"];
    const wc = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Gc = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var uc = Gs(37291),
      nc = Gs(1412);
    const cc = 1024 * Number.parseInt("32KB", 10),
      Ec = ["recentErrors", "deviceLines"];

    function Jc(ss) {
      var ws;
      return (new TextEncoder).encode(null !== (ws = JSON.stringify(ss)) && void 0 !== ws ? ws : "").length
    }

    function Kc(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ss, ws;
          const Gs = null !== (ss = null === (ws = hs.userContextManager.peekCurrentUserContext()) || void 0 === ws ? void 0 : ws.getMetricsCookies()) && void 0 !== ss ? ss : null;
          return cc - (null === Gs ? 4096 : Jc(Gs) + 512)
        }(),
        Gs = ss;
      for (const us of Ec) {
        if (Jc(Gs) <= ws) break;
        const ss = {
          ...Gs.context
        };
        delete ss[us], Gs = {
          ...Gs,
          context: ss
        }
      }
      return Gs
    }
    var jc = Gs(710),
      bc = Gs(394),
      oc = Gs(1784),
      Zc = Gs(2045),
      Uc = Gs(5413),
      Pc = Gs(1593),
      xc = Gs(1013);
    async function qc(ss, ws) {
      let Gs;
      const us = new Promise((ss => {
        Gs = setTimeout((() => {
          ss(!1)
        }), ws)
      }));
      try {
        return await Promise.race([ss.then((() => !0)), us])
      } finally {
        clearTimeout(Gs)
      }
    }
    var kc = Gs(1005),
      Qc = Gs(1601),
      Mc = Gs(2153);
    async function lc(ss) {
      const ws = wc,
        us = (0, xc.f)(),
        ns = {
          build: "" === us ? String(jc.e) : `${jc.e}+${us}`,
          client: Eu.o.client,
          site: Ts.siteUsed,
          userAgent: navigator.userAgent.slice(0, ws.userAgentLength),
          language: Dw.f.get().getCurrentLanguageCode()
        },
        cs = (0, kc.peekVisitSessionId)();
      null !== cs && (ns.visitSessionId = cs);
      const Es = (0, oc.d)().route.slice(0, ws.routeLength);
      "" !== Es && (ns.route = Es), ns.viewport = function() {
        var ss;
        return null !== (ss = Yn) && void 0 !== ss ? ss : vn()
      }().slice(0, ws.stringLength);
      const Ks = (0, Uc.e)();
      null !== Ks && (ns.replayRecordingId = Ks);
      const bs = Zc.appBridge.appHello;
      if (bs) {
        ns.app = {
          platform: bs.platform
        };
        const ss = [bs.appVersion, "" === bs.build ? "" : `(${bs.build})`].filter(Boolean).join(" ");
        "" !== ss && (ns.app.version = ss.slice(0, ws.stringLength))
      }
      const os = (0, Qc.g)();
      null !== os.renderBackend && (ns.renderBackend = os.renderBackend.slice(0, ws.stringLength));
      const Zs = (0, Pc.b)();
      if (null !== Zs.gameNameWithVariation) {
        ns.game = Zs.gameNameWithVariation, null !== Zs.lobbyName && (ns.lobby = (0, bc.C)(Zs.lobbyName) ? String(Zs.lobbyName) : "private");
        const ss = function(ss) {
          if (null !== ss) try {
            return new URL(ss).host || void 0
          } catch {
            return
          }
        }(Zs.websocketUrl);
        void 0 !== ss && (ns.serverId = ss.slice(0, ws.stringLength)), null !== os.fps && (ns.fps = Math.round(10 * os.fps) / 10), null !== os.pingMs && (ns.pingMs = Math.round(os.pingMs))
      } else void 0 !== ss && "" !== ss && (ns.game = ss.slice(0, ws.stringLength));
      const Us = function() {
        const ss = wc.recentErrorFieldLength;
        return (0, Mc.l)().slice(-wc.recentErrors).map((ws => {
          let {
            atMs: Gs,
            kind: us,
            code: ns,
            message: cs,
            fingerprint: Es
          } = ws;
          const Ks = {
            atMs: Math.round(Gs),
            kind: us.slice(0, ss),
            code: ns.slice(0, ss),
            message: cs
          };
          return null !== Es && (Ks.fingerprint = Es), Ks
        }))
      }();
      Us.length > 0 && (ns.recentErrors = Us);
      const Ps = await async function() {
        let ss;
        return await qc((async () => {
          const ws = await Gs.e(38).then((() => Gs(37037)));
          await qc(ws.clientHintsRead, 300), ss = ws.debugDeviceLines().slice(0, wc.deviceLines).map((ss => ss.slice(0, wc.deviceLineLength)))
        })().catch((ss => {
          console.warn("The player report's device lines didn't load", ss)
        })), 1500), ss
      }();
      return void 0 !== Ps && (ns.deviceLines = Ps), ns
    }
    var Cc = Gs(924),
      mc = Gs(1546);
    let gc = null,
      rc = !1,
      Dc = null,
      yc = 0;
    const Fc = new Set;

    function zc() {
      return !0 === gc && !rc
    }

    function Oc() {
      for (const ws of [...Fc]) try {
        ws()
      } catch (ss) {
        console.warn("A player report listener threw", ss)
      }
    }

    function Ic() {
      return null !== Dc || null !== gc || performance.now() < yc || (Dc = (0, mc.m)(Cc.y).catch((ss => (console.warn("The player reports flag couldn't be read", ss), null))).then((ss => {
        if (Dc = null, null === ss) return void(yc = performance.now() + 6e4);
        const ws = zc();
        gc = ss, zc() !== ws && Oc()
      }))), zc()
    }

    function ec(ss) {
      const {
        maxAttachments: ws,
        contentTypes: Gs
      } = function(ss) {
        return ss ? {
          maxAttachments: 2,
          contentTypes: dn
        } : {
          maxAttachments: 5,
          contentTypes: sc
        }
      }(ss);
      return {
        maxFiles: ws,
        contentTypes: Gs,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Bc() {
      return ec(function() {
        var ss;
        const ws = null === (ss = hs.userContextManager.peekCurrentUserContext()) || void 0 === ss ? void 0 : ss.signedInAccountId();
        return void 0 === ws || null === ws
      }())
    }

    function Hc(ss, ws) {
      let {
        kind: Gs,
        category: us,
        severity: ns,
        text: cs,
        files: Es
      } = ss;
      if (!(Gs in Xn)) return "invalid";
      if (!Xn[Gs].includes(us)) return "badCategory";
      if (! function(ss, ws) {
          return void 0 === ws || null === ws ? "bug" !== ss : An.includes(ws)
        }(Gs, ns)) return "badSeverity";
      if (cs.length < ws.minTextLength) return "textTooShort";
      if (cs.length > ws.maxTextLength) return "textTooLong";
      if (Es.length > ws.maxFiles) return "tooManyAttachments";
      for (const Ks of Es) {
        if (!ws.contentTypes.includes(Ks.type)) return "attachmentTypeNotAllowed";
        if (Ks.size < 1) return "invalid";
        if (Ks.size > ws.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Tc(ss, ws) {
      const Gs = new Set,
        us = new Set;
      return await Promise.all(ss.map((async ss => {
        const ns = ws[ss.index];
        void 0 === ns || us.has(ss.index) || (us.add(ss.index), await async function(ss, ws) {
          try {
            const Gs = await fetch(ss.uploadUrl, {
                method: "PUT",
                headers: ss.headers,
                body: ws,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, nc.x)(uc.t + (0, uc.x)(ws.size))
              }),
              us = Gs.ok || 412 === Gs.status;
            return us || console.warn(`A player report attachment's upload was answered ${Gs.status}`), us
          } catch (Gs) {
            return console.warn("A player report attachment didn't upload", Gs instanceof Error ? Gs.name : ""), !1
          }
        }(ss, ns) && Gs.add(ss.index))
      }))), ws.flatMap(((ss, ws) => Gs.has(ws) ? [] : [ws]))
    }

    function hc(ss) {
      if (!(ss instanceof ww.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ss.httpCode) {
        const ws = ss.responseBody,
          Gs = function(ss) {
            return "string" === typeof ss && Gc.includes(ss)
          }(null === ws || void 0 === ws ? void 0 : ws.reason) ? ws.reason : "invalid";
        return "disabled" === Gs ? (function() {
          const ss = zc();
          rc = !0, ss && Oc()
        }(), {
          ok: !1,
          reason: Gs
        }) : "rateLimited" === Gs ? {
          ok: !1,
          reason: Gs
        } : {
          ok: !1,
          reason: "refused",
          refusal: Gs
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

    function Sc(ss) {
      return (0, hs.postJsonWithMetricsCookiesAndJsonResponse)(`${iw.clientSideServerUrls.indexUrl}/index/player-report/submit`, ss, {
        retries: 0
      })
    }
    async function tc(ss) {
      try {
        if (!1 === gc || rc) return {
          ok: !1,
          reason: "disabled"
        };
        const Gs = {
            ...ss,
            text: ss.text.trim(),
            files: [...ss.files]
          },
          us = Hc(Gs, Bc());
        if (null !== us) return {
          ok: !1,
          reason: "refused",
          refusal: us
        };
        const ns = Gs.files.map((ss => ({
            contentType: ss.type,
            byteLength: ss.size
          }))),
          cs = await lc(Gs.game).catch((ss => (console.warn("A player report's context couldn't be read", ss), {}))),
          Es = {
            kind: Gs.kind,
            category: Gs.category,
            text: Gs.text,
            attachments: ns,
            context: cs
          };
        let Ks;
        void 0 !== Gs.severity && (Es.severity = Gs.severity);
        try {
          Ks = await async function(ss) {
            const ws = Kc(ss);
            try {
              return await Sc(ws)
            } catch (Gs) {
              const us = Kc(ss, 0);
              if (!(Gs instanceof ww.c) || 413 !== Gs.httpCode || JSON.stringify(us) === JSON.stringify(ws)) throw Gs;
              return await Sc(us)
            }
          }(Es)
        } catch (ws) {
          return hc(ws)
        }
        const bs = !0 === Ks.attachmentsRefused,
          os = bs ? [] : await Tc(Array.isArray(Ks.uploads) ? Ks.uploads : [], Gs.files);
        return {
          ok: !0,
          reportId: String(Ks.reportId),
          attachmentsFailed: os.length,
          attachmentsRefused: bs
        }
      } catch (Gs) {
        return console.warn("A player report couldn't be sent", Gs instanceof Error ? Gs.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var Rc = Gs(4546);
    const Wc = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severities: {
        bug: "minor",
        feedback: null
      },
      text: "",
      game: ""
    };
    let Vc = Wc,
      Lc = null,
      pc = 0;

    function vc() {
      var ss;
      const ws = hs.userContextManager.peekCurrentUserContextOwner();
      return null === ws ? null : null !== (ss = ws.signedInAccountId()) && void 0 !== ss ? ss : "guest"
    }

    function Yc(ss, ws) {
      return ss.kind === ws.kind && ss.categories.bug === ws.categories.bug && ss.categories.feedback === ws.categories.feedback && ss.severities.bug === ws.severities.bug && ss.severities.feedback === ws.severities.feedback && ss.text === ws.text && ss.game === ws.game
    }

    function ac() {
      const ss = vc();
      return null !== ss && null !== Lc && ss !== Lc && Nc(), {
        opened: Vc,
        owner: null !== ss && void 0 !== ss ? ss : Lc,
        confirmedSends: pc
      }
    }

    function fc(ss, ws) {
      Vc = function(ss) {
        let {
          categories: ws,
          text: Gs,
          game: us
        } = ss;
        return null === ws.bug && null === ws.feedback && "" === Gs && "" === us
      }(ss) ? Wc : ss, Lc = null !== ws && void 0 !== ws ? ws : vc()
    }

    function Nc() {
      Vc = Wc, Lc = null
    }
    const Xc = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Ac = {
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
      dc = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      ic = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      sE = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      wE = 1048576;

    function GE(ss) {
      return ss.contentTypes.some((ss => ss.startsWith("video/")))
    }

    function uE(ss) {
      return {
        min: String(ss.minTextLength),
        max: String(ss.maxFiles),
        size: String(Math.floor(ss.maxFileBytes / wE))
      }
    }
    const nE = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function cE(ss, ws) {
      return "attachmentTypeNotAllowed" !== ss || GE(ws) ? nE[ss] : "feedback:fileTypeImages"
    }
    var EE = Gs(5461);
    const JE = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function KE(ss) {
      var ws;
      const Gs = null === (ws = /\.([a-z0-9]+)$/i.exec(ss.name)) || void 0 === ws ? void 0 : ws[1].toLowerCase(),
        us = "" === ss.type && void 0 !== Gs ? JE[Gs] : void 0;
      return void 0 === us ? ss : new File([ss], ss.name, {
        type: us,
        lastModified: ss.lastModified
      })
    }

    function jE(ss, ws) {
      return ss.contentTypes.some((ss => ss === ws))
    }

    function bE(ss) {
      let {
        files: ws,
        onChange: Gs,
        limits: ns,
        disabled: cs
      } = ss;
      const {
        t: Es
      } = (0, bs.B)(), os = (0, us.useRef)(null), [Us, xs] = (0, us.useState)(null), qs = uE(ns);
      return (0, Ps.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Ps.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Ps.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [GE(ns) && Es("feedback:attachHintClips", qs), !GE(ns) && Es("feedback:attachHintImages", qs)]
          }), (0, Ps.jsx)("input", {
            ref: os,
            type: "file",
            accept: ns.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ss => {
              var us;
              const cs = Array.from(null !== (us = ss.target.files) && void 0 !== us ? us : []);
              ss.target.value = "";
              const Es = function(ss, ws, Gs) {
                const us = [...ss];
                let ns = null;
                for (const cs of ws.map(KE)) {
                  let ss = null;
                  jE(Gs, cs.type) ? 0 === cs.size ? ss = "invalid" : cs.size > Gs.maxFileBytes ? ss = "attachmentTooLarge" : us.length >= Gs.maxFiles && (ss = "tooManyAttachments") : ss = "attachmentTypeNotAllowed", null === ss ? us.push(cs) : ns ??= ss
                }
                return {
                  files: us,
                  refusal: ns
                }
              }(ws, cs, ns);
              xs(Es.refusal), Gs(Es.files)
            }
          }), (0, Ps.jsx)(Zs.h, {
            className: "PlayerFeedbackAttachButton",
            disabled: cs || ws.length >= ns.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, EE.f)(os.current)
            },
            children: Es("feedback:attach")
          })]
        }), ws.length > 0 && (0, Ps.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: ws.map(((ss, us) => {
            return (0, Ps.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, Ps.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ss.name
              }), (0, Ps.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (ns = ss.size, ns >= wE ? `${(ns/wE).toFixed(1)} MB` : `${Math.max(1,Math.round(ns/1024))} KB`)
              }), (0, Ps.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Es("feedback:removeFile", {
                  name: ss.name
                }),
                onClick: () => {
                  xs(null), Gs(ws.filter(((ss, ws) => ws !== us)))
                },
                children: (0, Ps.jsx)(Ks.e, {
                  name: "xmark"
                })
              })]
            }, `${us}:${ss.name}`);
            var ns
          }))
        }), null !== Us && (0, Ps.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Es(cE(Us, ns), qs)
        })]
      })
    }

    function oE(ss, ws) {
      return ss.attachmentsRefused && ws > 0 ? "feedback:sentWithoutAttachments" : ss.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function ZE(ss) {
      let {
        shown: ws,
        onSent: Gs
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), {
        gameState: cs
      } = (0, Is.t)(["gameState"]), Es = Bc(), [Ks] = (0, us.useState)(ac), {
        opened: os
      } = Ks, [Us, xs] = (0, us.useState)(os.kind), [qs, ks] = (0, us.useState)(os.categories), [Qs, Ms] = (0, us.useState)(os.severities), [ls, Cs] = (0, us.useState)(os.text), [ms, rs] = (0, us.useState)(os.game), [Ds, ys] = (0, us.useState)([]), [zs, Os] = (0, us.useState)(!1), [es, Bs] = (0, us.useState)(null), [Hs, Ts] = (0, us.useState)(0), hs = (0, us.useRef)(!0), Ss = (0, us.useRef)(ws);
      Ss.current = ws;
      const ts = (0, us.useRef)(!1),
        Rs = (0, us.useRef)(os);
      Rs.current = {
        kind: Us,
        categories: qs,
        severities: Qs,
        text: ls,
        game: ms
      }, (0, us.useEffect)((() => () => {
        hs.current = !1, ts.current || function(ss, ws) {
          ws.confirmedSends !== pc && Yc(ss, ws.opened) || fc(ss, ws.owner)
        }(Rs.current, Ks)
      }), [Ks]);
      const Ws = "bug" === Us,
        Vs = qs[Us],
        Ls = Qs[Us],
        ps = ls.trim(),
        vs = ps.length >= Es.minTextLength,
        Ys = null !== Vs && vs && !zs,
        as = "inGame" !== cs,
        fs = !(0, gs.isMobileApp)(),
        Ns = uE(Es),
        Xs = async () => {
          if (null === Vs || !Ys) return;
          Os(!0), Bs(null);
          const ss = ms.trim(),
            ws = {
              kind: Us,
              category: Vs,
              ...null === Ls ? {} : {
                severity: Ls
              },
              text: ps,
              files: Ds,
              ...as && "" !== ss ? {
                game: ss
              } : {}
            },
            us = Rs.current;
          let ns;
          ts.current = !0, fc(us, Ks.owner);
          try {
            ns = await tc(ws)
          } catch (bs) {
            console.warn("The feedback form's report threw", bs), ns = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === ns.ok) return pc++, Yc(Vc, us) && Nc(), hG.g.showMessage({
            translationKey: oE(ns, Ds.length)
          }), void Gs();
          if (!hs.current || !Ss.current) {
            const ss = "disabled" === ns.reason ? "feedback:disabled" : function(ss) {
              const ws = vc();
              return Yc(Vc, ss) && (null === ws || null === Lc || ws === Lc)
            }(us) ? "feedback:failedKept" : "feedback:failed";
            hG.g.showMessage({
              translationKey: ss
            })
          }
          if (!hs.current) return;
          const cs = function(ss, ws) {
            switch (ss.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return cE(ss.refusal, ws);
              default:
                return "feedback:failed"
            }
          }(ns, Es);
          ts.current = !1, Os(!1), Bs(cs)
        }, As = Ws ? fn.map((ss => ({
          value: ss,
          label: ns(Ac[ss])
        }))) : Nn.map((ss => ({
          value: ss,
          label: ns(dc[ss])
        })));
      return (0, Ps.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Ps.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: zs,
          children: (0, Ps.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Ps.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Ps.jsx)(Rc.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: ns("feedback:title"),
                options: an.map((ss => ({
                  value: ss,
                  label: ns(Xc[ss])
                }))),
                value: Us,
                onChange: xs
              })
            }), (0, Ps.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ps.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ns("feedback:type")
              }), (0, Ps.jsx)(kG.b, {
                options: As,
                value: null !== Vs && void 0 !== Vs ? Vs : "",
                placeholder: ns("feedback:chooseType"),
                disabled: zs,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ss => {
                  if (Ws && "social" === ss.value) return Ts(Hs + 1), void
                  function(ss) {
                    "inGame" === ss ? (Is.e.set({
                      openEverythingMenuName: wG.u.LOBBY_LEADERBOARD
                    }), hG.g.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : gs.featureFlags.useSocialFeatures ? (Is.e.set({
                      openEverythingMenuName: wG.u.SOCIAL
                    }), hG.g.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : hG.g.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(cs);
                  ks(Ws ? {
                    ...qs,
                    bug: ss.value
                  } : {
                    ...qs,
                    feedback: ss.value
                  })
                }
              }, `${Us}-${Hs}`)]
            }), (0, Ps.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ps.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ns("feedback:howBad")
              }), (0, Ps.jsx)(Rc.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: ns("feedback:howBad"),
                options: An.map((ss => ({
                  value: ss,
                  label: ns(ic[ss])
                }))),
                value: Ls,
                onChange: ss => {
                  Ms({
                    ...Qs,
                    [Us]: ss
                  })
                }
              })]
            }), as && (0, Ps.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ps.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: ns("general:game")
              }), (0, Ps.jsx)(Fs.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: os.game,
                placeholderText: ns("feedback:gamePlaceholder"),
                ariaLabel: ns("feedback:gamePlaceholder"),
                onValueChange: rs
              })]
            }), (0, Ps.jsx)(Fs.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Es.maxTextLength,
              defaultValue: os.text,
              placeholderText: ns(sE[Us]),
              ariaLabel: ns(sE[Us]),
              onValueChange: Cs
            }), (0, Ps.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Ps.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!vs && ns("feedback:tooShort", Ns), vs && null === Vs && ns("feedback:chooseTypeToSend")]
              }), (0, Ps.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${ls.length} / ${Es.maxTextLength}`
              })]
            }), fs && (0, Ps.jsx)(bE, {
              files: Ds,
              onChange: ys,
              limits: Es,
              disabled: zs
            }), Ws && (0, Ps.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: ns("feedback:playerReportNote")
            })]
          })
        }), null !== es && (0, Ps.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: ns(es, Ns)
        }), (0, Ps.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Ps.jsx)(Zs.h, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Xs()
            },
            disabled: !Ys,
            loading: zs,
            children: ns("feedback:send")
          })
        })]
      })
    }

    function UE(ss) {
      let {
        showing: ws
      } = ss;
      const [Gs, ns] = (0, us.useState)(0);
      return (0, us.useEffect)((() => {
        ws && function() {
          try {
            Yn = vn()
          } catch (ss) {
            Yn = null, console.warn("The player report's viewport wasn't read", ss)
          }
        }()
      }), [ws]), (0, Ps.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Ps.jsx)(ZE, {
          shown: ws,
          onSent: () => {
            ns((ss => ss + 1))
          }
        }, Gs)
      })
    }

    function PE() {
      const [ss, ws] = (0, us.useState)(Ic);
      return (0, us.useEffect)((() => {
        const ss = () => {
          ws(Ic())
        };
        return ss(), Gs = ss, Fc.add(Gs), () => {
          Fc.delete(Gs)
        };
        var Gs
      }), []), ss
    }
    const xE = (0, us.lazy)((() => Gs.e(352).then((() => Gs(45491))).then((ss => ({
        default: ss.BloxdInformation
      }))))),
      qE = (0, us.lazy)(yn);

    function kE(ss) {
      return ss ? "general" : "account"
    }
    const QE = new Map,
      ME = (0, us.memo)((function(ss) {
        let {
          show: ws,
          setBeforeResumeCallback: Gs
        } = ss;
        (0, ms.e)();
        const {
          gameState: ns,
          openSettingsCategory: cs
        } = (0, Is.t)(["gameState", "openSettingsCategory"]), {
          userContext: Es
        } = (0, ls.d)(), {
          t: os
        } = (0, bs.B)(), Us = (0, Ms.d)(), xs = PE(), qs = (0, Cs.i)("minChunkAddDist"), ks = "inGame" === ns, [Fs, zs] = (0, us.useState)(kE(ks)), [Os, es] = (0, us.useState)(null), [Hs, hs] = (0, us.useState)([]), Ss = (0, us.useRef)(function() {
          const ss = new Date,
            ws = 6 * (ss.getMonth() + ss.getDate()) % wG.G.length;
          return [...wG.G, ...wG.G].slice(ws, ws + 6)
        }()), ts = (0, us.useRef)(null), Rs = (0, us.useRef)(null), Ws = (0, FG.k)(xn.h, (0, xn.c)()), Vs = Object.keys(Dn.c).filter((ss => {
          switch (ss) {
            case "replayViewer":
              return ks;
            case "developerTools":
              return Es.playerHasRank("developer") || !1;
            case "texturePack":
              return gs.featureFlags.settings.canChangeTexturePack;
            case "zP":
              return gs.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return gs.featureFlags.useSocialFeatures || null !== Es.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Ts.siteUsed;
            case "controller":
              return gs.featureFlags.useControllerSupport && (Ws || "controller" === Fs);
            case "feedback":
              return xs;
            default:
              return !0
          }
        }));
        (0, FG.i)("toggleFullCoordinateOverlay", (() => {
          const ss = Zu("showCoordinates") && Zu("showChunkCoordinates") && Zu("showFPS");
          qu("showCoordinates", !ss), qu("showChunkCoordinates", !ss), qu("showFPS", !ss), Us()
        })), (0, FG.i)("updatedChunkLoadDist", (() => {
          Us()
        })), (0, us.useEffect)((() => {
          if (es(null), null === Is.e.get("openSettingsCategory")) {
            const ss = (0, zn.n)() ? QE.get(ks) : void 0;
            zs(ss && Vs.includes(ss) ? ss : kE(ks))
          }
        }), [ws]), (0, us.useEffect)((() => {
          if (ws && Rs.current) return function(ss) {
            if (en) return () => {};
            let ws = null,
              Gs = null;
            const us = () => {
                var ss;
                null !== Gs && (clearTimeout(Gs), Gs = null), null === (ss = ws) || void 0 === ss || ss.disconnect(), ws = null
              },
              ns = () => {
                const ws = hn(ss);
                null !== ws && (en = !0, us(), (0, aw.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Wn(window.location.hostname, Rn(ws))
                }))
              };
            return Gs = setTimeout((() => {
              Gs = null, ns(), en || (ws = new MutationObserver(ns), ws.observe(ss, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), us
          }(Rs.current)
        }), [ws]), (0, us.useEffect)((() => {
          null !== cs && (zs(cs), QE.set(ks, cs), Is.e.set({
            openSettingsCategory: null
          }))
        }), [cs, ks]), (0, us.useLayoutEffect)((() => {
          ts.current && (ts.current.scrollTop = 0)
        }), [Fs, ws]), (0, us.useEffect)((() => {
          "updateLog" === Fs && (0, ys.b)().then(hs)
        }), [Fs]), (0, us.useEffect)((() => {
          if ((0, su.H)(qs)) return;
          const [ss, ws] = (0, Ku.e)(), [Gs, us] = (0, aG.g)(qs), ns = (0, Ju.e)(qs[0], ss, Gs), cs = (0, Ju.e)(qs[1], ws, us);
          rs.gameBridge.send("setChunkAddDistance", {
            horizontal: ns,
            vertical: cs
          })
        }), [qs]);
        const Ls = (0, us.useCallback)((async () => {
          Os && (await Os(), es(null))
        }), [Os]);

        function ps() {
          Is.e.set({
            openEverythingMenuName: null
          })
        }
        return (0, us.useEffect)((() => {
          Gs((() => Ls))
        }), [Ls, Gs]), (0, Ps.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: ws ? {} : {
            display: "none"
          },
          children: [(0, Ps.jsx)(Qs, {
            columnRef: Rs,
            shown: ws,
            items: Vs.map((ss => {
              const ws = Dn.c[ss].icon;
              return {
                id: ss,
                faIcon: "string" === typeof ws ? ws : void 0,
                iconElement: "string" === typeof ws ? void 0 : (0, Ps.jsx)(ws, {}),
                title: os(Dn.c[ss].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Fs,
            onClick: ss => {
              !async function(ss) {
                await Ls(), zs(ss), QE.set(ks, ss)
              }(ss)
            }
          }), (0, Ps.jsxs)("div", {
            ref: ts,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Fs && (0, Ps.jsx)(PG, {
              showing: ws,
              inGame: ks
            }), "general" === Fs && (0, Ps.jsx)(rG, {
              inGame: ks
            }), "audio" === Fs && (0, Ps.jsx)(DG, {}), "notifications" === Fs && (0, Ps.jsx)(YG, {}), "graphics" === Fs && (0, Ps.jsx)(Du, {
              minChunkAddDist: null !== qs && void 0 !== qs ? qs : [2, 2],
              getValue: Zu,
              onChange: qu,
              setApplySettingsCallback: es
            }), "controls" === Fs && (0, Ps.jsx)(yu.d, {}), "crosshair" === Fs && (0, Ps.jsx)(Un, {
              showing: ws
            }), "controller" === Fs && gs.featureFlags.useControllerSupport && (0, Ps.jsx)(Pn.e, {}), gs.featureFlags.settings.canChangeTexturePack && "texturePack" === Fs && (0, Ps.jsx)(qn.e, {
              setApplySettingsCallback: es
            }), gs.featureFlags.settings.canUseShaderPacks && "zP" === Fs && (0, Ps.jsx)(us.Suspense, {
              fallback: null,
              children: (0, Ps.jsx)(qE, {
                setApplySettingsCallback: es
              })
            }), "updateLog" === Fs && (0, Ps.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ps.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Hs.map(((ss, ws) => (0, Ps.jsx)(Ds.e, {
                  updateLog: ss,
                  index: ws,
                  close: ps
                }, ws)))
              })
            }), "information" === Fs && (0, Ps.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ps.jsx)(us.Suspense, {
                fallback: null,
                children: (0, Ps.jsx)(xE, {})
              })
            }), "alternativeDomains" === Fs && (0, Ps.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Ps.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: os("settingsMenu:unblockedDomainsDescription")
              }), (0, Ps.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Ss.current.map((ss => (0, Ps.jsxs)(Zs.h, {
                  onClick: () => {
                    window.open(`https://${ss}`)
                  },
                  children: [(0, Ps.jsx)(Ks.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", ss]
                }, ss)))
              })]
            }), "replayViewer" === Fs && (0, Ps.jsx)(rn, {}), "developerTools" === Fs && (0, Ps.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ps.jsx)(Bs, {
                setApplySettingsCallback: es
              })
            }), "feedback" === Fs && (0, Ps.jsx)(UE, {
              showing: ws
            }), null !== Os && (0, Ps.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Ps.jsx)(Zs.h, {
                className: "SettingsMenuRightFooterButton",
                onClick: Ls,
                children: os("general:apply")
              })
            })]
          })]
        })
      }));
    var lE = Gs(4425),
      CE = Gs(2921),
      mE = Gs(6100),
      gE = Gs(4759);
    const rE = (0, us.lazy)((() => Promise.resolve().then((() => Gs(6538))).then((ss => (ss.needGameClientAfterPaint(), (0, lE.d)((ss => ss.loadCharacterCustomisationUI()), (ss => ss.CharacterCustomisationUI))))))),
      DE = "openCustomisationTab";

    function yE(ss) {
      var ws, Gs, ns;
      let {
        show: cs
      } = ss;
      const {
        userContext: Es
      } = (0, ls.d)(), Ks = (0, Zw.usePurchasesAllowed)(), bs = (0, us.useRef)(null);
      var os, Zs;
      Es !== hs.NULL_USER_CONTEXT && (null === (ws = bs.current) || void 0 === ws ? void 0 : ws.whamm) !== Es.whamm && (bs.current = {
        whamm: Es.whamm,
        mountKey: (null !== (os = null === (Zs = bs.current) || void 0 === Zs ? void 0 : Zs.mountKey) && void 0 !== os ? os : -1) + 1
      });
      const [Us, xs] = (0, us.useState)("characters"), [qs, ks] = (0, us.useState)({
        tab: "characters",
        seq: 0
      }), Ms = ss => {
        ks((ws => ({
          tab: ss,
          seq: ws.seq + 1
        })))
      };
      (0, FG.i)(DE, Ms);
      const Cs = null !== (0, gE.j)(),
        ms = Es.getOwnedCosmeticPacks(),
        gs = wG.Nb.filter((ss => "pet" === ss || "aura" === ss || "hands" === ss || "walk" === ss ? Cs || (0, CE.w)(ss).some((ws => ws !== `${ss}_none` && (0, CE.J)(ss, ws, ms))) : "cape" !== ss && "nameColour" !== ss || ((0, Ns.b)(Es.getPlayerRanks()) || Ks || "cape" === ss && (0, CE.w)(ss).some((ws => !(0, CE.B)(ss, ws) && (0, CE.J)(ss, ws, ms)))))).join(),
        rs = (0, us.useMemo)((() => gs.split(",")), [gs]);
      if (!cs) return null;
      const Ds = rs.map((ss => ({
        id: ss,
        faIcon: wG.O[ss],
        title: wG.R[ss],
        redDot: !1
      })));
      return (0, Ps.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Ps.jsx)(Qs, {
          items: Ds,
          selectedItemId: Us,
          onClick: ss => {
            Ms(ss)
          }
        }), (0, Ps.jsx)("div", {
          className: "MenuBody",
          children: (0, Ps.jsx)(us.Suspense, {
            fallback: (0, Ps.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Ps.jsx)(zs.d, {})
            }),
            children: (0, Ps.jsx)(rE, {
              sections: rs,
              jump: qs,
              onSectionShown: xs,
              noWebGlFallback: zE
            }, null !== (Gs = null === (ns = bs.current) || void 0 === ns ? void 0 : ns.mountKey) && void 0 !== Gs ? Gs : 0)
          })
        })]
      })
    }

    function FE() {
      const {
        t: ss
      } = (0, bs.B)();
      return (0, Ps.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ss((0, mE.d)((0, mE.b)()))
      })
    }
    const zE = (0, Ps.jsx)(FE, {});
    var OE = Gs(1768),
      IE = Gs(1773),
      eE = Gs(37308),
      BE = Gs(6336),
      HE = Gs(5740),
      TE = Gs(5838),
      hE = Gs(11312),
      SE = Gs(37317),
      tE = Gs(37326),
      RE = Gs(2437),
      WE = Gs(7185);

    function VE(ss) {
      let {
        item: ws,
        size: Gs
      } = ss;
      const {
        image: us,
        schematicId: ns,
        imageColour: cs
      } = ws;
      if (ns) return (0, Ps.jsx)("div", {
        className: "ShopSchematic",
        style: Gs && {
          width: `${Gs.width}rem`,
          height: `${Gs.height}rem`
        },
        children: (0, Ps.jsx)(WE.c, {
          game: {
            schematicId: ns
          }
        })
      });
      var Es, bs, os;
      if ((0, RE.h)(us)) return Gs ? (0, Ps.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Gs.width}rem`,
          height: "0",
          minHeight: `${Gs.height}rem`
        },
        children: (0, Ps.jsx)(RE.e, {
          itemName: us,
          amount: null !== (Es = ws.amount) && void 0 !== Es ? Es : 0,
          amountFontSize: Gs.height / 4 + "rem",
          enchantmentTier: null === (bs = ws.enchant) || void 0 === bs ? void 0 : bs.tier
        })
      }) : (0, Ps.jsx)(RE.e, {
        itemName: us,
        amount: 0,
        enchantmentTier: null === (os = ws.enchant) || void 0 === os ? void 0 : os.tier
      });
      const Zs = us.slice(-4);
      return ".jpg" === Zs || ".png" === Zs ? (0, Ps.jsx)(LE, {
        image: us,
        width: null === Gs || void 0 === Gs ? void 0 : Gs.width
      }) : (0, Ps.jsx)(Ks.e, {
        name: us,
        className: "SelectedItemImage",
        style: {
          color: cs
        }
      })
    }

    function LE(ss) {
      let {
        image: ws,
        width: Gs
      } = ss;
      const {
        gameNameWithVariation: us
      } = (0, MG.f)("connectedGame"), ns = ws.endsWith(".jpg");
      return (0, Ps.jsx)("img", {
        className: Es()({
          ShopPixelImage: !ns
        }),
        style: void 0 === Gs ? void 0 : {
          width: `${ns?1.6*Gs:Gs}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,fs.ac)(us)}/${ws}`,
        alt: ws,
        draggable: !1
      })
    }
    var pE = Gs(2277),
      vE = Gs(37331),
      YE = Gs(1449),
      aE = Gs(2016),
      fE = Gs(11399),
      NE = Gs(3902),
      XE = Gs(3911),
      AE = Gs(37336);
    const dE = [{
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

    function iE(ss) {
      for (const {
          threshold: ws,
          suffix: Gs
        }
        of dE)
        if (ss >= ws) {
          const us = ss / ws;
          return us >= 100 ? `${Math.floor(us)}${Gs}` : us >= 10 ? `${us.toFixed(1).replace(/\.0$/,"")}${Gs}` : `${us.toFixed(2).replace(/\.?0+$/,"")}${Gs}`
        } return String(ss)
    }
    const sJ = {
        normal: "0.8em",
        big: "1em"
      },
      wJ = (0, us.memo)((function(ss) {
        let {
          item: ws,
          amount: Gs = 0,
          size: us = "normal",
          tier: ns = null
        } = ss;
        return (0, Ps.jsx)("div", {
          className: Es()("SmpSlot", `SmpSlot-${us}`),
          children: ws && (0, Ps.jsx)(RE.e, {
            itemName: ws,
            amount: Gs > 1 ? Gs : 0,
            amountFontSize: sJ[us],
            enchantmentTier: ns
          })
        })
      }));

    function GJ(ss) {
      let {
        amount: ws,
        exact: Gs = !1,
        className: us
      } = ss;
      return (0, Ps.jsxs)("span", {
        className: Es()("SmpGold", us),
        children: [(0, Ps.jsx)("span", {
          className: "SmpCoin",
          children: (0, Ps.jsx)(RE.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Gs ? ws.toLocaleString("en-US") : iE(ws)]
      })
    }

    function uJ(ss) {
      let {
        count: ws = 5,
        grid: Gs = !1
      } = ss;
      return (0, Ps.jsx)("div", {
        className: Gs ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: ws
        }, ((ss, ws) => (0, Ps.jsxs)("div", {
          className: Es()(Gs ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Ps.jsx)("div", {
            className: Es()("SmpSlot", Gs ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Ps.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Ps.jsx)("b", {}), (0, Ps.jsx)("small", {})]
          }), (0, Ps.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, ws)))
      })
    }

    function nJ(ss) {
      let {
        title: ws,
        children: Gs
      } = ss;
      return (0, Ps.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Ps.jsx)("b", {
          children: ws
        }), Gs && (0, Ps.jsx)("small", {
          children: Gs
        })]
      })
    }

    function cJ(ss) {
      let {
        entry: ws
      } = ss;
      return (0, Ps.jsx)(nJ, {
        title: (0, Ps.jsx)(pE.b, {
          text: ws.item.customTitle
        }),
        children: (0, Ps.jsx)(pE.b, {
          text: ws.item.description
        })
      })
    }

    function EJ(ss) {
      return (0, Ps.jsx)(Rc.e, {
        ...ss,
        className: Es()("SmpChoice", ss.className),
        reselectable: !0
      })
    }

    function JJ() {
      return (0, Ps.jsx)("span", {
        className: "SmpLoader",
        children: (0, Ps.jsx)(zs.d, {})
      })
    }

    function KJ(ss) {
      let {
        value: ws,
        onChange: Gs,
        min: ns = 1,
        max: cs,
        step: Es = 1,
        label: Ks
      } = ss;
      const bs = (0, us.useRef)(null),
        os = (0, us.useRef)(ws);
      os.current = ws;
      const [Zs, Us] = (0, us.useState)(null), xs = ss => Math.max(ns, Math.min(cs, Math.floor(ss))), qs = ss => {
        const ws = os.current,
          us = "function" === typeof Es ? Es(ws, ss) : Es,
          ns = xs(ws + us * ss);
        os.current = ns, Gs(ns)
      };
      (0, us.useEffect)((() => {
        if (null === Zs) return;
        let ss;
        const ws = () => {
            Us(null)
          },
          Gs = setTimeout((() => {
            ss = setInterval((() => {
              qs(Zs);
              const ss = os.current;
              (Zs > 0 ? ss >= cs : ss <= ns) && ws()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", ws), window.addEventListener("pointercancel", ws), window.addEventListener("blur", ws), () => {
          clearTimeout(Gs), clearInterval(ss), window.removeEventListener("pointerup", ws), window.removeEventListener("pointercancel", ws), window.removeEventListener("blur", ws)
        }
      }), [Zs]), (0, us.useEffect)((() => {
        const ss = bs.current;
        ss && document.activeElement !== ss && ss.value !== String(ws) && (ss.value = String(ws))
      }), [ws]), (0, us.useEffect)((() => {
        const ss = bs.current;
        if (!ss) return;
        const ws = () => {
          ss.value = String(os.current)
        };
        return ss.addEventListener("blur", ws), () => {
          ss.removeEventListener("blur", ws)
        }
      }), []);
      const ks = ss => (0, Ps.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ss>0?"More":"Less"} ${Ks}`,
        disabled: ss > 0 ? ws >= cs : ws <= ns,
        onPointerDown: ws => {
          0 === ws.button && (qs(ss), Us(ss))
        },
        onKeyDown: ws => {
          "Enter" !== ws.key && " " !== ws.key || qs(ss)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        children: ss > 0 ? "+" : "\u2212"
      });
      return (0, Ps.jsxs)("div", {
        className: "SmpStepper",
        children: [ks(-1), (0, Ps.jsx)(Fs.c, {
          className: "SmpStepperInput",
          domRef: bs,
          defaultValue: String(ws),
          ariaLabel: Ks,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ss => {
            const ws = ss.replace(/[^\d]/g, "");
            bs.current && ws !== ss && (bs.current.value = ws), "" !== ws && Gs(xs(Number(ws)))
          }
        }), ks(1)]
      })
    }

    function jJ(ss) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ss))) - 1))
    }
    var bJ = Gs(37345),
      oJ = Gs(743);
    const ZJ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    oJ.s, fs.Yc.length;
    new Map;
    var UJ = Gs(5624);

    function PJ(ss, ws) {
      var Gs;
      return ws && (null === (Gs = ss[ws]) || void 0 === Gs ? void 0 : Gs.smp) || null
    }

    function xJ(ss, ws) {
      const Gs = [];
      for (const ns of (0, AE.n)(ss)) {
        var us;
        const cs = ss[ns];
        (null === (us = cs.smp) || void 0 === us ? void 0 : us.kind) === ws && Gs.push({
          key: ns,
          item: cs,
          meta: cs.smp
        })
      }
      return Gs
    }

    function qJ(ss, ws) {
      var Gs;
      return null !== (Gs = xJ(ss, ws)[0]) && void 0 !== Gs ? Gs : null
    }
    const kJ = "50% 0% 50% 0%",
      QJ = [{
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

    function MJ(ss) {
      const ws = ss - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Gs,
          suffix: us
        }
        of QJ)
        if (ws >= Gs) return `${Math.floor(ws/Gs)}${us}`;
      return "<1s"
    }

    function lJ(ss) {
      const ws = ss.map(hE.h),
        Gs = [];
      return ws.forEach(((ss, us) => {
        const ns = function(ss) {
            const ws = ss.match(/\d+/);
            return ws ? Number(ws[0]) : 0
          }(ss),
          cs = us === ws.length - 1;
        (cs || 1 === ns || 10 === ns || 100 === ns) && Gs.push({
          label: ss,
          quantity: ns,
          isAll: cs
        })
      })), Gs
    }
    let CJ = null;

    function mJ(ss, ws) {
      const Gs = ws.trim().toLowerCase();
      if (!Gs) return [];
      const us = ss => {
          if (ss === Gs) return 0;
          if (ss.startsWith(Gs)) return 1;
          const ws = ss.indexOf(Gs);
          return -1 === ws ? -1 : 2 + ws
        },
        ns = [];
      for (const Ks of ss) {
        const ss = [us(Ks.lowerLabel), us(Ks.lowerName)].filter((ss => -1 !== ss));
        ss.length && ns.push({
          item: Ks,
          rank: Math.min(...ss)
        })
      }
      if (ns.length > 0) return ns.sort(((ss, ws) => ss.rank - ws.rank)).map((ss => ss.item));
      const cs = [...Gs],
        Es = ss => {
          let ws = 0;
          for (const Gs of cs) {
            if (ws = ss.indexOf(Gs, ws), -1 === ws) return !1;
            ws++
          }
          return !0
        };
      return ss.filter((ss => Es(ss.lowerLabel) || Es(ss.lowerName)))
    }

    function gJ(ss, ws) {
      var Gs;
      return null !== (Gs = null === ss || void 0 === ss ? void 0 : ss[ws]) && void 0 !== Gs ? Gs : ws
    }

    function rJ(ss, ws) {
      const Gs = ss.userInput;
      return void 0 !== ws && "dropdown" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && Gs.dropdownOptions.map(hE.h).includes(ws) ? ws : function(ss) {
        const ws = ss.userInput;
        if ("dropdown" !== (null === ws || void 0 === ws ? void 0 : ws.type) || 0 === ws.dropdownOptions.length) return null;
        const Gs = ws.dropdownOptions.map(hE.h);
        return ws.initialValue && Gs.includes(ws.initialValue) ? ws.initialValue : Gs[Gs.length - 1]
      }(ss)
    }

    function DJ(ss) {
      return void 0 === ss ? "" : JSON.stringify(ss)
    }
    const yJ = (0, us.createContext)(null);

    function FJ() {
      return (0, us.useContext)(yJ)
    }
    var zJ = Gs(4930);
    const OJ = (0, us.memo)((function(ss) {
        let {
          name: ws,
          label: Gs,
          onPick: us
        } = ss;
        return (0, Ps.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: Gs,
          onClick: () => {
            us(ws)
          },
          children: [(0, Ps.jsx)(wJ, {
            item: ws,
            size: "big"
          }), (0, Ps.jsx)("span", {
            children: Gs
          })]
        })
      })),
      IJ = (0, us.memo)((function(ss) {
        let {
          items: ws,
          query: Gs,
          onPick: ns
        } = ss;
        const {
          t: cs
        } = (0, bs.B)(), [Es, Ks] = (0, us.useState)(new Set), os = (0, us.useMemo)((() => function(ss) {
          const ws = new Map;
          for (const Gs of ss) {
            let ss = ws.get(Gs.category);
            ss || (ss = [], ws.set(Gs.category, ss)), ss.push(Gs)
          }
          return [...ZJ, "other"].filter((ss => ws.has(ss))).map((ss => ({
            category: ss,
            items: ws.get(ss)
          })))
        }(ws)), [ws]), Zs = (0, us.useMemo)((() => mJ(ws, Gs).slice(0, 60)), [ws, Gs]);
        return Gs.trim() ? 0 === Zs.length ? (0, Ps.jsx)(nJ, {
          title: cs("smpShop:noItemsFound", {
            query: Gs.trim()
          }),
          children: cs("smpShop:tryShorterName")
        }) : (0, Ps.jsx)(zJ.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: kJ,
          observerUpdateDeps: [Gs],
          children: Zs.map((ss => (0, Ps.jsx)(OJ, {
            name: ss.name,
            label: ss.label,
            onPick: ns
          }, ss.name)))
        }) : (0, Ps.jsx)(Ps.Fragment, {
          children: os.map((ss => {
            let {
              category: ws,
              items: Gs
            } = ss;
            const us = Es.has(ws) || Gs.length <= 48,
              bs = us ? Gs : Gs.slice(0, 48);
            return (0, Ps.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Ps.jsxs)("h4", {
                children: [cs("other" === ws ? "smpShop:otherItems" : `creativeInventory:${ws}`), !us && (0, Ps.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Ks(new Set([...Es, ws]))
                  },
                  children: cs("smpShop:showAll", {
                    count: Gs.length
                  })
                })]
              }), (0, Ps.jsx)(zJ.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: kJ,
                observerUpdateDeps: [us],
                children: bs.map((ss => (0, Ps.jsx)(OJ, {
                  name: ss.name,
                  label: ss.label,
                  onPick: ns
                }, ss.name)))
              })]
            }, ws)
          }))
        })
      }));

    function eJ(ss, ws) {
      const {
        searched: Gs,
        shown: ns,
        searchFor: cs,
        loading: Es
      } = function(ss, ws) {
        var Gs;
        const ns = FJ(),
          [cs, Es] = (0, us.useState)(void 0),
          Ks = (0, us.useRef)(void 0),
          bs = (0, us.useRef)(0),
          os = (0, us.useRef)(void 0),
          Zs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.meta.item) && void 0 !== Gs ? Gs : null,
          Us = !!ss && ns.isPending(ss.key);
        (0, us.useEffect)((() => {
          if (!ss || Us || !ws || void 0 === cs || cs === Zs) return;
          const Gs = cs === Ks.current && ns.gaveUpAt(ss.key) > bs.current && os.current !== cs;
          (cs !== Ks.current || Gs) && ns.act(ss.key, null !== cs && void 0 !== cs ? cs : "*", Gs) && (Gs && (os.current = cs), Ks.current = cs, bs.current = Date.now())
        }), [ss, Us, ws, cs, Zs, ns]);
        const Ps = (0, us.useCallback)((ss => {
            Ks.current = void 0, os.current = void 0, Es(ss)
          }), []),
          xs = void 0 !== cs && cs !== Zs && (Us || Ks.current !== cs);
        return {
          searched: Zs,
          shown: xs ? cs : Zs,
          searchFor: Ps,
          loading: xs || Us || null !== Zs && !ws
        }
      }(ss, ws), Ks = (0, us.useMemo)((() => function() {
        var ss;
        let ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ns = `${(0,UJ.g)()}\x1f${ws.join("\x1e")}\x1f${Gs.join("\x1e")}\x1f${JSON.stringify(us)}`;
        if ((null === (ss = CJ) || void 0 === ss ? void 0 : ss.key) === ns) return CJ.items;
        const cs = new Set(Gs),
          Es = new Set,
          Ks = [],
          bs = (ss, ws) => {
            var Gs;
            if (!ss || Es.has(ss) || cs.has(ss)) return;
            Es.add(ss);
            const ns = null !== (Gs = us[ss]) && void 0 !== Gs ? Gs : ss;
            Ks.push({
              name: ss,
              label: ns,
              lowerLabel: ns.toLowerCase(),
              lowerName: ss.toLowerCase(),
              category: ws
            })
          };
        for (const Zs of (0, bJ.creativeItemIds)()) {
          var os;
          (0, bJ.itemIsDisabled)(Zs, !0, !0, !1) || (0, bJ.showOnlyInCreativeSearch)(Zs) || bs((0, UJ.e)(Zs), null !== (os = (0, bJ.creativeCategoryOf)(Zs)) && void 0 !== os ? os : "other")
        }
        for (const Zs of ws) bs(Zs, "other");
        return CJ = {
          key: ns,
          items: Ks
        }, Ks
      }(null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names)), [null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names]), [bs, os] = (0, us.useState)(""), [Zs, Us] = (0, us.useState)(0), [Ps, xs] = (0, us.useState)("recent"), qs = (0, us.useCallback)((ss => {
        os(""), Us((ss => ss + 1)), cs(ss)
      }), [cs]), ks = "browse" === Ps || "" !== bs.trim();
      return {
        searched: Gs,
        shown: ns,
        searchFor: cs,
        loading: Es,
        catalogue: Ks,
        names: null === ss || void 0 === ss ? void 0 : ss.meta.names,
        query: bs,
        setQuery: os,
        searchBoxKey: Zs,
        pickItem: qs,
        setView: xs,
        browsing: ks
      }
    }

    function BJ(ss) {
      let {
        browser: ws,
        children: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)(), ns = FJ();
      return (0, Ps.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Ps.jsx)("div", {
          className: "SmpSearch",
          children: (0, Ps.jsx)(Fs.c, {
            className: "SmpSearchInput",
            placeholderText: us("smpShop:searchPlaceholder"),
            defaultValue: ws.query,
            onValueChange: ss => {
              ws.setQuery(ss), ws.searched && ss.trim() && ws.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ss = mJ(ws.catalogue, ws.query)[0];
              ss ? ws.pickItem(ss.name) : ws.query.trim() && ns.notify(us("smpShop:noItemsFound", {
                query: ws.query.trim()
              }))
            }
          }, ws.searchBoxKey)
        }), Gs]
      })
    }

    function HJ(ss) {
      let {
        browser: ws,
        recentLabel: Gs,
        children: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)();
      return (0, Ps.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Ps.jsx)(EJ, {
          options: [{
            value: "recent",
            label: Gs
          }, {
            value: "browse",
            label: ns("smpShop:browseItems")
          }],
          value: ws.browsing ? "browse" : "recent",
          onChange: ws.setView,
          ariaLabel: ns("smpShop:show")
        }), !ws.browsing && us]
      })
    }

    function TJ(ss) {
      let {
        item: ws,
        names: Gs,
        summary: us,
        onBack: ns,
        children: cs
      } = ss;
      const {
        t: Es
      } = (0, bs.B)();
      return (0, Ps.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Ps.jsx)(Zs.d, {
          className: "SmpBackButton",
          onClick: ns,
          children: Es("general:back")
        }), (0, Ps.jsx)(wJ, {
          item: ws,
          size: "big"
        }), (0, Ps.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Ps.jsx)("b", {
            children: gJ(Gs, ws)
          }), us && (0, Ps.jsx)("small", {
            children: us
          })]
        }), cs]
      })
    }

    function hJ(ss) {
      let {
        browser: ws,
        className: Gs,
        action: us,
        above: ns,
        list: cs,
        summary: Ks,
        recentLabel: bs,
        listControls: os,
        onBack: Zs
      } = ss;
      return (0, Ps.jsxs)("div", {
        className: Es()("SmpScreen", Gs),
        children: [(0, Ps.jsx)(BJ, {
          browser: ws,
          children: us
        }), ws.shown && (0, Ps.jsx)(TJ, {
          item: ws.shown,
          names: ws.names,
          summary: !ws.loading && Ks,
          onBack: () => {
            null === Zs || void 0 === Zs || Zs(), ws.searchFor(null)
          },
          children: os
        }), ns, ws.shown ? cs : (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(HJ, {
            browser: ws,
            recentLabel: bs,
            children: os
          }), ws.browsing ? (0, Ps.jsx)(IJ, {
            items: ws.catalogue,
            query: ws.query,
            onPick: ws.pickItem
          }) : cs]
        })]
      })
    }

    function SJ(ss, ws) {
      const Gs = ss.map((ss => {
        let {
          meta: ws
        } = ss;
        return ws.pricePerItem
      }));
      return "min" === ws ? Math.min(...Gs) : Math.max(...Gs)
    }
    var tJ = Gs(8835);
    const RJ = (0, us.memo)((function(ss) {
      var ws;
      const {
        t: Gs
      } = (0, bs.B)(), us = null === ss.seller, ns = ss.quantity * ss.pricePerItem;
      return (0, Ps.jsxs)("div", {
        className: ss.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Ps.jsx)(wJ, {
          item: ss.item,
          amount: ss.quantity,
          size: ss.grid ? "big" : "normal",
          tier: ss.tier
        }), (0, Ps.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ps.jsx)("b", {
            children: (0, Ps.jsx)(pE.b, {
              text: null !== (ws = ss.title) && void 0 !== ws ? ws : `${ss.quantity}x ${ss.item}`
            })
          }), (0, Ps.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Ps.jsx)("span", {
              children: us ? Gs("smpShop:you") : (0, Ps.jsx)(pE.b, {
                text: [{
                  entityName: ss.seller
                }]
              })
            }), (0, Ps.jsx)("span", {
              children: Gs("smpShop:timeLeft", {
                time: MJ(ss.expiresAt)
              })
            })]
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Ps.jsx)(GJ, {
            amount: ss.pricePerItem
          }), (0, Ps.jsx)("small", {
            children: Gs("smpShop:each")
          })]
        }), (0, Ps.jsx)(Zs.h, {
          className: "SmpBuyButton",
          disabled: us || !ss.canAfford && !ss.busy,
          loading: ss.busy,
          onClick: () => {
            ss.onBuy(ss.itemKey)
          },
          children: us ? Gs("smpShop:yours") : (0, Ps.jsx)(GJ, {
            amount: ns
          })
        })]
      })
    }));

    function WJ(ss) {
      let {
        view: ws,
        onChange: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return (0, Ps.jsx)(Rc.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: us("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Ps.jsx)(Ks.e, {
            name: "list"
          }),
          ariaLabel: us("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Ps.jsx)(Ks.e, {
            name: "grid-2"
          }),
          ariaLabel: us("smpShop:gridView")
        }],
        value: ws,
        onChange: Gs
      })
    }

    function VJ(ss) {
      let {
        entries: ws,
        view: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)(), ns = FJ(), cs = "grid" === Gs;
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [!cs && (0, Ps.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Ps.jsx)("span", {}), (0, Ps.jsx)("span", {
            children: us("smpShop:columnItem")
          }), (0, Ps.jsx)("span", {
            children: us("smpShop:columnPriceEach")
          }), (0, Ps.jsx)("span", {
            children: us("smpShop:columnTotal")
          })]
        }), (0, Ps.jsx)(zJ.d, {
          lazyLoadedClassName: cs ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: kJ,
          observerUpdateDeps: [ws.length],
          children: ws.map((ss => {
            var ws, Gs;
            let {
              key: us,
              item: Es,
              meta: Ks
            } = ss;
            const bs = Ks.quantity * Ks.pricePerItem;
            return (0, Ps.jsx)(RJ, {
              itemKey: us,
              item: Ks.item,
              title: Es.customTitle,
              quantity: Ks.quantity,
              pricePerItem: Ks.pricePerItem,
              seller: Ks.seller,
              expiresAt: Ks.expiresAt,
              tier: null !== (ws = null === (Gs = Es.enchant) || void 0 === Gs ? void 0 : Gs.tier) && void 0 !== ws ? ws : null,
              busy: ns.isPending(us) || null !== Ks.seller && !1 === Es.canBuy,
              canAfford: ns.canAfford(Es, bs),
              grid: cs,
              onBuy: ns.act
            }, us)
          }))
        }, Gs)]
      })
    }
    const LJ = [1, 10, 100],
      pJ = [1, 10, 100, 999];

    function vJ(ss) {
      var ws, Gs, ns, cs, os, Us, xs, qs, ks, Qs;
      const {
        t: Ms
      } = (0, bs.B)(), ls = FJ(), {
        creator: Cs,
        mode: ms
      } = ss, [gs, rs] = (0, us.useState)(null !== (ws = null === Cs || void 0 === Cs ? void 0 : Cs.meta.item) && void 0 !== ws ? ws : null), [Ds, ys] = (0, us.useState)(1), [zs, Os] = (0, us.useState)(0), [Is, es] = (0, us.useState)(""), [Bs, Hs] = (0, us.useState)(0), Ts = (0, us.useRef)(gs), hs = (0, us.useRef)(!1), [Ss, ts] = (0, us.useState)(!1), Rs = null !== (Gs = null === Cs || void 0 === Cs ? void 0 : Cs.meta.item) && void 0 !== Gs ? Gs : null, Ws = null !== (ns = null === Cs || void 0 === Cs ? void 0 : Cs.meta.owned) && void 0 !== ns ? ns : 0;
      (0, us.useEffect)((() => {
        ss.searching || null === Rs || Rs === Ts.current || (Ts.current = Rs, hs.current = !1, rs(Rs), Os(0), ys("list" === ms ? Math.max(1, Ws) : 1))
      }), [Rs, ss.searching]);
      const Vs = !!Cs && !!gs && Cs.meta.item === gs,
        Ls = Vs ? Cs.meta.owned : null !== (cs = null === (os = ss.inventory) || void 0 === os || null === (Us = os.find((ss => ss.item === gs))) || void 0 === Us ? void 0 : Us.quantity) && void 0 !== cs ? cs : 0,
        ps = "list" === ms ? Math.max(1, Ls) : 45954,
        vs = null !== (xs = ss.prices[0]) && void 0 !== xs ? xs : null,
        Ys = ss.prices.length ? Math.round(ss.prices.reduce(((ss, ws) => ss + ws), 0) / ss.prices.length) : null,
        as = null === (qs = ss.inventory) || void 0 === qs || null === (ks = qs.find((ss => ss.item === gs))) || void 0 === ks ? void 0 : ks.sellPrice;
      (0, us.useEffect)((() => {
        var ss;
        Vs && (ys((ss => "list" === ms ? Math.min(Math.max(1, ss), Math.max(1, Ls)) : ss)), hs.current || Os(null !== (ss = null !== vs && void 0 !== vs ? vs : Ys) && void 0 !== ss ? ss : Math.max(1, null !== as && void 0 !== as ? as : 1)))
      }), [Vs, Ls, gs, vs, Ys]);
      const fs = ss => {
          hs.current = !0, Os(ss)
        },
        Ns = ws => {
          var Gs, us, ns;
          Ts.current = ws, hs.current = !1, ts(!1), es(""), Hs((ss => ss + 1)), rs(ws), Os(0), ys("list" === ms && null !== (Gs = null === (us = ss.inventory) || void 0 === us || null === (ns = us.find((ss => ss.item === ws))) || void 0 === ns ? void 0 : ns.quantity) && void 0 !== Gs ? Gs : 1), (null === Cs || void 0 === Cs ? void 0 : Cs.meta.item) !== ws && ss.onPickItem(ws)
        },
        Xs = Ds * zs,
        As = "list" === ms && null !== Cs && void 0 !== Cs && Cs.meta.fee ? function(ss, ws) {
          const Gs = Math.max(0, ws - ss.taxFreeAllowance);
          return Math.ceil(Math.round(Gs * ss.rate * 1e6) / 1e6)
        }(Cs.meta.fee, Xs) : 0,
        ds = !!Cs && ls.isPending(Cs.key),
        is = Vs && !ss.searching && Ds >= 1 && zs >= 1 && ("order" === ms || Ls >= Ds) && !ds,
        sw = !!gs && !Vs && !ss.searching && Ds >= 1 && zs >= 1,
        ww = () => {
          is ? ls.act(Cs.key, `${Ds}|${zs}`) : sw && (ss.onPickItem(gs), ts(!0))
        };
      (0, us.useEffect)((() => {
        Ss && Vs && !ss.searching && (ts(!1), ww())
      }), [Ss, Vs, ss.searching]);
      const Gw = !!gs && !Vs && (ss.searching || Ss),
        uw = gs ? gJ(ss.names, gs) : "",
        nw = (0, us.useMemo)((() => mJ(ss.catalogue, Is).slice(0, 8)), [ss.catalogue, Is]),
        Ew = ("list" === ms ? LJ.filter((ss => ss < Ls)) : pJ).map((ss => ({
          value: ss,
          label: String(ss)
        })));
      "list" === ms && Ls > 0 && Ew.push({
        value: Ls,
        label: Ms("smpShop:all", {
          count: Ls
        })
      });
      const Jw = [];
      return null !== vs && (vs > 1 && Jw.push({
        value: vs - 1,
        label: Ms("smpShop:undercut", {
          price: iE(vs - 1)
        })
      }), Jw.push({
        value: vs,
        label: Ms("smpShop:lowest", {
          price: iE(vs)
        })
      })), null !== Ys && Ys !== vs && Jw.push({
        value: Ys,
        label: Ms("smpShop:average", {
          price: iE(Ys)
        })
      }), (0, Ps.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Ps.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Ps.jsx)("b", {
            children: Ms("list" === ms ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Ps.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": Ms("smpShop:close"),
            onClick: ss.onClose,
            children: (0, Ps.jsx)(Ks.e, {
              name: "xmark"
            })
          })]
        }), "list" === ms && (0, Ps.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Qs = ss.inventory) && void 0 !== Qs && Qs.length ? ss.inventory.map((ss => {
            let {
              item: ws,
              quantity: Gs
            } = ss;
            return (0, Ps.jsx)("button", {
              type: "button",
              title: ws,
              className: Es()("SmpPickerSlot", {
                SmpPickerSlotOn: ws === gs
              }),
              onClick: () => {
                Ns(ws)
              },
              children: (0, Ps.jsx)(wJ, {
                item: ws,
                amount: Gs
              })
            }, ws)
          })) : (0, Ps.jsx)("span", {
            className: "SmpMuted",
            children: Ms("smpShop:nothingToList")
          })
        }), ("list" === ms || !gs) && (0, Ps.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Ps.jsx)(Fs.c, {
            className: "SmpSearchInput",
            placeholderText: Ms("list" === ms ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Is,
            onValueChange: es,
            blurOnEnter: !0,
            onEnter: () => {
              nw[0] && Ns(nw[0].name)
            }
          }, Bs), nw.length > 0 && (0, Ps.jsx)("div", {
            className: "SmpPicker",
            children: nw.map((ss => {
              let {
                name: ws
              } = ss;
              return (0, Ps.jsx)("button", {
                type: "button",
                title: ws,
                className: Es()("SmpPickerSlot", {
                  SmpPickerSlotOn: ws === gs
                }),
                onClick: () => {
                  Ns(ws)
                },
                children: (0, Ps.jsx)(wJ, {
                  item: ws
                })
              }, ws)
            }))
          })]
        }), gs && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsxs)("div", {
            className: "SmpPickedName",
            children: [uw, Gw && (0, Ps.jsx)(JJ, {})]
          }), (0, Ps.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Ps.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ps.jsxs)("span", {
                children: [Ms("smpShop:quantity"), "list" === ms && Vs && (0, Ps.jsx)("small", {
                  children: Ms("smpShop:youHave", {
                    count: Ls
                  })
                })]
              }), (0, Ps.jsx)(KJ, {
                value: Ds,
                onChange: ys,
                max: ps,
                label: Ms("smpShop:quantity")
              }), (0, Ps.jsx)(EJ, {
                options: Ew,
                value: Ds,
                onChange: ys,
                ariaLabel: Ms("smpShop:quantity")
              })]
            }), (0, Ps.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ps.jsx)("span", {
                children: Ms("smpShop:pricePerItem")
              }), (0, Ps.jsx)(KJ, {
                value: Math.max(1, zs),
                onChange: fs,
                max: 9999999,
                step: jJ,
                label: Ms("smpShop:pricePerItem")
              }), (0, Ps.jsx)(EJ, {
                options: Jw,
                value: zs,
                onChange: fs,
                ariaLabel: Ms("smpShop:pricePerItem")
              })]
            })]
          }), "list" === ms && (0, Ps.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Ps.jsxs)("span", {
              children: [Ms("smpShop:youGet"), " ", (0, Ps.jsx)(GJ, {
                amount: Math.max(0, Xs - As),
                exact: !0
              })]
            }), (0, Ps.jsx)("small", {
              children: As > 0 ? Ms("smpShop:listingFee", {
                fee: As.toLocaleString("en-US")
              }) : Ms("smpShop:listingRules")
            })]
          }), (0, Ps.jsx)(Zs.s, {
            className: "SmpSubmit",
            disabled: !is && !sw && !ds,
            loading: ds || Gw || Vs && ss.searching,
            onClick: ww,
            children: "list" === ms ? Ms("smpShop:listButton", {
              count: Ds,
              item: uw
            }) : (0, Ps.jsxs)(Ps.Fragment, {
              children: [Ms("smpShop:orderButton", {
                count: Ds,
                item: uw
              }), " ", zs >= 1 && (0, Ps.jsx)(GJ, {
                amount: Xs
              })]
            })
          })]
        })]
      })
    }

    function YJ() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), Gs = FJ(), ns = null === (ss = Gs.shopInfo[Gs.categoryKey]) || void 0 === ss ? void 0 : ss.items, cs = qJ(ns, "search"), Es = qJ(ns, "creator"), Ks = xJ(ns, "enchantedCreator"), os = xJ(ns, "listing"), Us = qJ(ns, "empty"), xs = eJ(cs, os.length > 0 || null !== Us), {
        searched: qs,
        shown: ks,
        loading: Qs
      } = xs, [Ms, ls] = (0, us.useState)(!1), [Cs, ms] = function() {
        const [ss, ws] = (0, tJ.e)("smpMarketView", "list");
        return ["grid" === ss ? "grid" : "list", ws]
      }(), gs = "grid" === Cs, rs = (0, us.useMemo)((() => os.filter((ss => {
        let {
          meta: ws
        } = ss;
        return null !== ws.seller && ws.item === qs
      })).map((ss => {
        let {
          meta: ws
        } = ss;
        return ws.pricePerItem
      })).sort(((ss, ws) => ss - ws))), [os, qs]), Ds = (0, us.useMemo)((() => {
        const ss = new Set(xs.catalogue.map((ss => {
          let {
            name: ws
          } = ss;
          return ws
        })));
        return function(ss) {
          for (const ws in ss)
            if ("sell" === ss[ws].smp) return xJ(ss[ws].items, "sell").filter((ss => {
              let {
                item: ws
              } = ss;
              return !ws.enchant
            })).map((ss => {
              let {
                meta: ws
              } = ss;
              return {
                item: ws.item,
                quantity: ws.quantity,
                sellPrice: ws.pricePerItem
              }
            }));
          return []
        }(Gs.shopInfo).filter((ws => {
          let {
            item: Gs
          } = ws;
          return ss.has(Gs)
        }))
      }), [Gs.shopInfo, xs.catalogue]);
      return (0, Ps.jsx)(hJ, {
        browser: xs,
        className: "SmpMarketTab",
        recentLabel: ws("smpShop:recentlyListed"),
        action: (0, Ps.jsx)(Zs.s, {
          className: "SmpSellButton",
          onClick: () => {
            ls((ss => !ss))
          },
          children: ws("smpShop:sell")
        }),
        above: Ms && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(vJ, {
            mode: "list",
            creator: Es,
            inventory: Ds,
            catalogue: xs.catalogue,
            names: xs.names,
            searching: Qs,
            prices: rs,
            onPickItem: xs.searchFor,
            onClose: () => {
              ls(!1)
            }
          }), Ks.length > 0 && (0, Ps.jsx)(aJ, {
            entries: Ks
          })]
        }),
        listControls: (0, Ps.jsx)(WJ, {
          view: Cs,
          onChange: ms
        }),
        summary: ks && (os.length > 0 ? ws(1 === os.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: os.length,
          price: iE(SJ(os, "min"))
        }) : ws("smpShop:noOneSelling", {
          item: gJ(xs.names, ks)
        })),
        list: Qs ? (0, Ps.jsx)(uJ, {
          grid: gs
        }) : os.length > 0 ? (0, Ps.jsx)(VJ, {
          entries: os,
          view: Cs
        }) : Us ? (0, Ps.jsx)(cJ, {
          entry: Us
        }) : (0, Ps.jsx)(uJ, {
          count: 3,
          grid: gs
        })
      })
    }

    function aJ(ss) {
      let {
        entries: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), ns = FJ(), [cs, Es] = (0, us.useState)({});
      return (0, Ps.jsx)("div", {
        className: "SmpList",
        children: ws.map((ss => {
          var ws, us, Ks;
          let {
            key: bs,
            item: os,
            meta: Us
          } = ss;
          const xs = null !== (ws = cs[bs]) && void 0 !== ws ? ws : 1;
          return (0, Ps.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Ps.jsx)(wJ, {
              item: Us.item,
              amount: Us.quantity,
              tier: null !== (us = null === (Ks = os.enchant) || void 0 === Ks ? void 0 : Ks.tier) && void 0 !== us ? us : null
            }), (0, Ps.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Ps.jsx)("b", {
                children: (0, Ps.jsx)(pE.b, {
                  text: os.customTitle
                })
              }), (0, Ps.jsx)("small", {
                children: Gs("smpShop:enchantedListing")
              })]
            }), (0, Ps.jsx)(KJ, {
              value: xs,
              onChange: ss => {
                Es({
                  ...cs,
                  [bs]: ss
                })
              },
              max: 9999999,
              step: jJ,
              label: Gs("smpShop:pricePerItem")
            }), (0, Ps.jsxs)(Zs.s, {
              loading: ns.isPending(bs),
              onClick: () => {
                ns.act(bs, String(xs))
              },
              children: [Gs("smpShop:list"), " ", (0, Ps.jsx)(GJ, {
                amount: xs
              })]
            })]
          }, bs)
        }))
      })
    }
    const fJ = (0, us.memo)((function(ss) {
      let {
        itemKey: ws,
        item: Gs,
        quantity: us,
        pricePerItem: ns,
        tier: cs,
        selected: Ks,
        onSelect: bs
      } = ss;
      return (0, Ps.jsxs)("button", {
        type: "button",
        className: Es()("SmpInventorySlot", {
          SmpInventorySlotOn: Ks
        }),
        title: Gs,
        onClick: () => {
          bs(ws)
        },
        children: [(0, Ps.jsx)(wJ, {
          item: Gs,
          amount: us,
          tier: cs
        }), (0, Ps.jsx)(GJ, {
          amount: ns
        })]
      })
    }));

    function NJ() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), Gs = FJ(), ns = null === (ss = Gs.shopInfo[Gs.categoryKey]) || void 0 === ss ? void 0 : ss.items, cs = xJ(ns, "sell"), Ks = qJ(ns, "empty"), [os, Zs] = (0, us.useState)(null), [Us, xs] = (0, us.useState)({}), qs = cs.find((ss => {
        let {
          key: ws
        } = ss;
        return ws === os
      }));
      return 0 === cs.length ? (0, Ps.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ps.jsx)(nJ, {
          title: Ks ? (0, Ps.jsx)(pE.b, {
            text: Ks.item.customTitle
          }) : ws("smpShop:nothingToSell"),
          children: Ks && (0, Ps.jsx)(pE.b, {
            text: Ks.item.description
          })
        })
      }) : (0, Ps.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Ps.jsx)("div", {
          className: "SmpInventoryGrid",
          children: cs.map((ss => {
            var ws, Gs;
            let {
              key: us,
              item: ns,
              meta: cs
            } = ss;
            return (0, Ps.jsx)(fJ, {
              itemKey: us,
              item: cs.item,
              quantity: cs.quantity,
              pricePerItem: cs.pricePerItem,
              tier: null !== (ws = null === (Gs = ns.enchant) || void 0 === Gs ? void 0 : Gs.tier) && void 0 !== ws ? ws : null,
              selected: us === os,
              onSelect: Zs
            }, us)
          }))
        }), (0, Ps.jsx)("div", {
          className: Es()("SmpSellBar", {
            SmpSellBarIdle: !qs
          }),
          children: qs ? (0, Ps.jsx)(XJ, {
            entry: qs,
            choice: rJ(qs.item, Us[qs.key]),
            onChoose: ss => {
              xs({
                ...Us,
                [qs.key]: ss
              })
            }
          }) : (0, Ps.jsx)("span", {
            className: "SmpMuted",
            children: ws("smpShop:tapToSell")
          })
        })]
      })
    }

    function XJ(ss) {
      var ws, Gs, us, ns;
      let {
        entry: cs,
        choice: Es,
        onChoose: Ks
      } = ss;
      const {
        t: os
      } = (0, bs.B)(), Us = FJ(), {
        key: xs,
        item: qs,
        meta: ks
      } = cs, Qs = lJ("dropdown" === (null === (ws = qs.userInput) || void 0 === ws ? void 0 : ws.type) ? qs.userInput.dropdownOptions : []), Ms = null === Es ? 0 : -(0, hE.e)(qs, Es);
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [(0, Ps.jsx)(wJ, {
          item: ks.item,
          amount: ks.quantity,
          tier: null !== (Gs = null === (us = qs.enchant) || void 0 === us ? void 0 : us.tier) && void 0 !== Gs ? Gs : null
        }), (0, Ps.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ps.jsx)("b", {
            children: (0, Ps.jsx)(pE.b, {
              text: null !== (ns = qs.customTitle) && void 0 !== ns ? ns : ks.item
            })
          }), (0, Ps.jsx)("small", {
            children: os("smpShop:sellEach", {
              count: ks.quantity
            })
          })]
        }), (0, Ps.jsx)(EJ, {
          options: Qs.map((ss => {
            let {
              label: ws,
              quantity: Gs,
              isAll: us
            } = ss;
            return {
              value: ws,
              label: us ? os("smpShop:all", {
                count: Gs
              }) : String(Gs)
            }
          })),
          value: Es,
          onChange: Ks,
          ariaLabel: os("smpShop:quantity")
        }), (0, Ps.jsxs)(Zs.s, {
          loading: Us.isPending(xs),
          disabled: null === Es,
          onClick: () => {
            Us.act(xs, Es)
          },
          children: [os("smpShop:sellButton"), " ", (0, Ps.jsx)(GJ, {
            amount: Ms
          })]
        })]
      })
    }
    var AJ = Gs(3634),
      dJ = Gs(2467),
      iJ = Gs(2396),
      sK = Gs(3630);

    function wK(ss) {
      let {
        count: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), us = (0, ls.d)().userContext.getPlayerRanks().includes(Ns.e.rank), ns = (0, iJ.g)(), cs = us ? AJ.l : AJ.i;
      return (0, Ps.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Gs(ws > cs ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: ws,
          limit: cs
        }), !us && ns && (0, Ps.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, sK.s)("smpListings", "hyperLimit")
          },
          children: [(0, Ps.jsx)(dJ.d, {}), " ", Gs("smpShop:hyperRankUpTo", {
            count: AJ.l
          })]
        })]
      })
    }

    function GK() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), Gs = FJ(), us = null === (ss = Gs.shopInfo[Gs.categoryKey]) || void 0 === ss ? void 0 : ss.items, ns = xJ(us, "collect"), cs = xJ(us, "myListing"), Es = (ss, ws) => Gs.isPending(ss) || !1 === ws.canBuy;
      return (0, Ps.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Ps.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ws("smpShop:readyToCollect")
        }), ns.length > 0 ? (0, Ps.jsx)("div", {
          className: "SmpList",
          children: ns.map((ss => {
            var us, ns;
            let {
              key: cs,
              item: Ks,
              meta: bs
            } = ss;
            return (0, Ps.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ps.jsx)(wJ, {
                item: "sold" === bs.type ? "Gold Coin" : bs.item,
                amount: "sold" === bs.type ? 0 : bs.quantity,
                tier: null !== (us = null === (ns = Ks.enchant) || void 0 === ns ? void 0 : ns.tier) && void 0 !== us ? us : null
              }), (0, Ps.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ps.jsx)("b", {
                  children: (0, Ps.jsx)(pE.b, {
                    text: Ks.customTitle
                  })
                }), (0, Ps.jsx)("small", {
                  children: (0, Ps.jsx)(pE.b, {
                    text: Ks.description
                  })
                })]
              }), (0, Ps.jsx)(Zs.q, {
                loading: Es(cs, Ks),
                onClick: () => {
                  Gs.act(cs)
                },
                children: ws("smpShop:collect")
              })]
            }, cs)
          }))
        }) : (0, Ps.jsx)(nJ, {
          title: ws("smpShop:nothingToCollect"),
          children: ws("smpShop:nothingToCollectHint")
        }), (0, Ps.jsx)(wK, {
          count: cs.length
        }), cs.length > 0 ? (0, Ps.jsx)("div", {
          className: "SmpList",
          children: cs.map((ss => {
            var us, ns;
            let {
              key: cs,
              item: Ks,
              meta: bs
            } = ss;
            return (0, Ps.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ps.jsx)(wJ, {
                item: bs.item,
                amount: bs.quantity,
                tier: null !== (us = null === (ns = Ks.enchant) || void 0 === ns ? void 0 : ns.tier) && void 0 !== us ? us : null
              }), (0, Ps.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ps.jsx)("b", {
                  children: (0, Ps.jsx)(pE.b, {
                    text: Ks.customTitle
                  })
                }), (0, Ps.jsx)("small", {
                  children: ws("smpShop:timeLeft", {
                    time: MJ(bs.expiresAt)
                  })
                })]
              }), (0, Ps.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Ps.jsx)(GJ, {
                  amount: bs.pricePerItem
                }), (0, Ps.jsx)("small", {
                  children: ws("smpShop:each")
                })]
              }), (0, Ps.jsx)(Zs.X, {
                loading: Es(cs, Ks),
                onClick: () => {
                  Gs.act(cs)
                },
                children: ws("smpShop:cancel")
              })]
            }, cs)
          }))
        }) : (0, Ps.jsx)(nJ, {
          title: ws("smpShop:noActiveListings"),
          children: ws("smpShop:noActiveListingsHint")
        })]
      })
    }

    function uK(ss) {
      let {
        done: ws,
        of: Gs
      } = ss;
      return (0, Ps.jsx)("span", {
        className: "SmpProgress",
        children: (0, Ps.jsx)("i", {
          style: {
            width: `${Math.min(100,ws/Math.max(1,Gs)*100)}%`
          }
        })
      })
    }

    function nK(ss) {
      var ws, Gs, us;
      let {
        entry: ns,
        choice: cs,
        onChoose: Es
      } = ss;
      const {
        t: Ks
      } = (0, bs.B)(), os = FJ(), {
        key: Us,
        item: xs,
        meta: qs
      } = ns, ks = "dropdown" === (null === (ws = xs.userInput) || void 0 === ws ? void 0 : ws.type) ? xs.userInput.dropdownOptions : [], Qs = !0 === qs.processing, Ms = null !== qs.creator && (qs.owned > 0 || Qs), ls = Ms && qs.owned > 0 ? lJ(ks) : [], Cs = null === cs ? 0 : null !== (Gs = null === (us = ls.find((ss => ss.label === cs))) || void 0 === us ? void 0 : us.quantity) && void 0 !== Gs ? Gs : 0;
      return (0, Ps.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Ps.jsx)(wJ, {
          item: qs.item
        }), (0, Ps.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ps.jsx)("b", {
            children: (0, Ps.jsx)(pE.b, {
              text: xs.customTitle
            })
          }), (0, Ps.jsxs)("small", {
            children: [(0, Ps.jsx)(GJ, {
              amount: qs.pricePerItem
            }), " ", Ks("smpShop:each"), " \xb7", " ", null === qs.creator ? Ks("smpShop:you") : (0, Ps.jsx)(pE.b, {
              text: [{
                entityName: qs.creator
              }]
            })]
          }), (0, Ps.jsx)(uK, {
            done: qs.delivered,
            of: qs.wanted
          })]
        }), Ms ? (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(EJ, {
            options: ls.map((ss => {
              let {
                label: ws,
                quantity: Gs,
                isAll: us
              } = ss;
              return {
                value: ws,
                label: us ? Ks("smpShop:max", {
                  count: Gs
                }) : String(Gs)
              }
            })),
            value: cs,
            onChange: Es,
            ariaLabel: Ks("smpShop:quantity")
          }), (0, Ps.jsxs)(Zs.s, {
            loading: os.isPending(Us) || Qs,
            disabled: null === cs,
            onClick: () => {
              os.act(Us, cs)
            },
            children: [Ks("smpShop:deliver"), " ", (0, Ps.jsx)(GJ, {
              amount: Cs * qs.pricePerItem
            })]
          })]
        }) : (0, Ps.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === qs.creator ? Ks("smpShop:yourOrder") : Ks("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function cK() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), Gs = FJ(), ns = null === (ss = Gs.shopInfo[Gs.categoryKey]) || void 0 === ss ? void 0 : ss.items, cs = qJ(ns, "search"), Es = qJ(ns, "creator"), Ks = xJ(ns, "order"), os = qJ(ns, "empty"), Us = eJ(cs, Ks.length > 0 || null !== os), [xs, qs] = (0, us.useState)(!1), [ks, Qs] = (0, us.useState)({});
      return (0, Ps.jsx)(hJ, {
        browser: Us,
        recentLabel: ws("smpShop:recentOrders"),
        action: (0, Ps.jsx)(Zs.s, {
          onClick: () => {
            qs((ss => !ss))
          },
          children: ws("smpShop:createOrder")
        }),
        above: xs && (0, Ps.jsx)(vJ, {
          mode: "order",
          creator: Es,
          catalogue: Us.catalogue,
          names: Us.names,
          searching: Us.loading,
          prices: [],
          onPickItem: Us.searchFor,
          onClose: () => {
            qs(!1)
          }
        }),
        onBack: () => {
          qs(!1)
        },
        summary: Ks.length > 0 && ws(1 === Ks.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Ks.length,
          price: iE(SJ(Ks, "max"))
        }),
        list: Us.loading ? (0, Ps.jsx)(uJ, {}) : Ks.length > 0 ? (0, Ps.jsx)(zJ.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: kJ,
          observerUpdateDeps: [Ks.length],
          children: Ks.map((ss => (0, Ps.jsx)(nK, {
            entry: ss,
            choice: rJ(ss.item, ks[ss.key]),
            onChoose: ws => {
              Qs({
                ...ks,
                [ss.key]: ws
              })
            }
          }, ss.key)))
        }) : os ? (0, Ps.jsx)(cJ, {
          entry: os
        }) : (0, Ps.jsx)(uJ, {
          count: 3
        })
      })
    }

    function EK() {
      var ss;
      const {
        t: ws
      } = (0, bs.B)(), Gs = FJ(), us = xJ(null === (ss = Gs.shopInfo[Gs.categoryKey]) || void 0 === ss ? void 0 : ss.items, "myOrder");
      return 0 === us.length ? (0, Ps.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ps.jsx)(nJ, {
          title: ws("smpShop:noOrders"),
          children: ws("smpShop:noOrdersHint")
        })
      }) : (0, Ps.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ps.jsx)("div", {
          className: "SmpList",
          children: us.map((ss => {
            let {
              key: us,
              item: ns,
              meta: cs
            } = ss;
            const Es = Gs.isPending(us) || !1 === ns.canBuy;
            return (0, Ps.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ps.jsx)(wJ, {
                item: cs.item,
                amount: cs.collectable
              }), (0, Ps.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ps.jsx)("b", {
                  children: (0, Ps.jsx)(pE.b, {
                    text: ns.customTitle
                  })
                }), (0, Ps.jsxs)("small", {
                  children: [(0, Ps.jsx)(GJ, {
                    amount: cs.pricePerItem
                  }), " ", ws("smpShop:each"), cs.collectable > 0 && ` \xb7 ${ws("smpShop:readyCount",{count:cs.collectable})}`]
                }), (0, Ps.jsx)(uK, {
                  done: cs.delivered,
                  of: cs.wanted
                })]
              }), cs.collectable > 0 ? (0, Ps.jsx)(Zs.q, {
                loading: Es,
                onClick: () => {
                  Gs.act(us)
                },
                children: ws("smpShop:collectCount", {
                  count: cs.collectable
                })
              }) : (0, Ps.jsx)(Zs.X, {
                loading: Es,
                onClick: () => {
                  Gs.act(us)
                },
                children: ws("smpShop:cancel")
              })]
            }, us)
          }))
        })
      })
    }
    const JK = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      KK = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function jK(ss, ws) {
      let Gs = !1;
      const us = {};
      for (const ns in ss) ws(ns, ss[ns]) ? us[ns] = ss[ns] : Gs = !0;
      return Gs ? us : ss
    }

    function bK(ss) {
      var ws, Gs, ns, cs;
      const {
        show: os,
        shopInfo: Zs,
        selectedCategoryKey: Us
      } = ss, {
        t: xs
      } = (0, bs.B)(), qs = null !== Us && void 0 !== Us ? Us : "", ks = PJ(Zs, qs), Qs = null === (ws = Zs[qs]) || void 0 === ws ? void 0 : ws.items, Ms = null !== ks, [ls, Cs] = (0, us.useState)({}), [ms, gs] = (0, us.useState)([]), [rs, Ds] = (0, us.useState)(!1), [ys, Fs] = (0, us.useState)(null), [, zs] = (0, us.useState)(0), Os = (0, us.useRef)(0), Is = (0, us.useRef)({}), es = (0, us.useRef)({
        items: Qs,
        pending: ls,
        shopInfo: Zs,
        active: Ms,
        show: os,
        canAfford: ss.canAfford,
        buy: ss.buy
      });
      es.current = {
        items: Qs,
        pending: ls,
        shopInfo: Zs,
        active: Ms,
        show: os,
        canAfford: ss.canAfford,
        buy: ss.buy
      };
      const Bs = (0, us.useCallback)((ss => {
        Os.current++;
        const ws = Os.current;
        gs((Gs => [{
          id: ws,
          text: ss
        }, ...Gs].slice(0, 8))), Fs(ws)
      }), []);
      (0, us.useEffect)((() => {
        if (null === ys) return;
        const ss = setTimeout((() => {
          Fs(null)
        }), AE.e);
        return () => {
          clearTimeout(ss)
        }
      }), [ys]), (0, us.useEffect)((() => {
        const ws = ss.message;
        if (!ws) return;
        const {
          shopInfo: Gs,
          active: us,
          items: ns
        } = es.current, cs = null !== ws.categoryKey ? null !== PJ(Gs, ws.categoryKey) : us;
        (cs || us) && Bs(ws.text), cs && Cs((ss => jK(ss, (ss => {
          var ws, Gs;
          return !JK.has(null === ns || void 0 === ns || null === (ws = ns[ss]) || void 0 === ws || null === (Gs = ws.smp) || void 0 === Gs ? void 0 : Gs.kind)
        }))))
      }), [ss.message, Bs]), (0, us.useEffect)((() => {
        Cs((ss => jK(ss, ((ss, ws) => DJ(null === Qs || void 0 === Qs ? void 0 : Qs[ss]) === ws.snapshot))))
      }), [Zs, Qs]);
      const Hs = Object.keys(ls).length > 0;
      (0, us.useEffect)((() => {
        if (!Hs) return;
        const ss = setInterval((() => {
          const {
            pending: ss,
            items: ws,
            show: Gs
          } = es.current;
          if (!Gs) return;
          zs((ss => ss + 1));
          const us = Date.now(),
            ns = Object.keys(ss).filter((Gs => us - ss[Gs].at >= 12e3 && DJ(null === ws || void 0 === ws ? void 0 : ws[Gs]) === ss[Gs].snapshot));
          if (0 === ns.length) return;
          const cs = ns.some((Gs => {
            var us, ns;
            return "search" !== (null === ws || void 0 === ws || null === (us = ws[Gs]) || void 0 === us || null === (ns = us.smp) || void 0 === ns ? void 0 : ns.kind) || ss[Gs].resend
          }));
          for (const Es of ns) Is.current[Es] = us;
          Cs((ss => jK(ss, (ss => !ns.includes(ss))))), cs && Bs(xs("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ss)
        }
      }), [Hs]), (0, us.useEffect)((() => {
        Cs({})
      }), [qs]), (0, us.useEffect)((() => {
        os || Ds(!1)
      }), [os]);
      const Ts = (0, us.useCallback)((function(ss, ws) {
          let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: us,
            pending: ns,
            canAfford: cs,
            buy: Es
          } = es.current, Ks = null === us || void 0 === us ? void 0 : us[ss];
          if (!Ks || ss in ns || !1 === Ks.canBuy) return !1;
          if (!cs(Ks, (0, hE.e)(Ks, ws))) return !1;
          Es(ss, Ks, ws);
          const bs = {
            snapshot: DJ(Ks),
            at: Date.now(),
            resend: Gs
          };
          return es.current.pending = {
            ...es.current.pending,
            [ss]: bs
          }, Cs((ws => ({
            ...ws,
            [ss]: bs
          }))), !0
        }), []),
        hs = (0, us.useMemo)((() => ({
          shopInfo: Zs,
          categoryKey: qs,
          canAfford: ss.canAfford,
          isPending: ss => ss in ls,
          gaveUpAt: ss => {
            var ws;
            return null !== (ws = Is.current[ss]) && void 0 !== ws ? ws : 0
          },
          act: Ts,
          notify: Bs
        })), [Zs, qs, ss.canAfford, ls, Ts, Bs]),
        Ss = Math.min(...Object.values(ls).map((ss => ss.at))),
        ts = Hs && Date.now() - Ss > 1500,
        Rs = ms.length > 1,
        Ws = null !== (Gs = null === (ns = Zs[qs]) || void 0 === ns ? void 0 : ns.customTitle) && void 0 !== Gs ? Gs : qs,
        Vs = null === (cs = Zs[qs]) || void 0 === cs ? void 0 : cs.description;
      let Ls = null;
      return "market" === ks ? Ls = (0, Ps.jsx)(YJ, {}) : "sell" === ks ? Ls = (0, Ps.jsx)(NJ, {}) : "collect" === ks ? Ls = (0, Ps.jsx)(GK, {}) : "orders" === ks ? Ls = (0, Ps.jsx)(cK, {}) : "myOrders" === ks && (Ls = (0, Ps.jsx)(EK, {})), (0, Ps.jsx)(yJ.Provider, {
        value: hs,
        children: (0, Ps.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Ms,
          children: (0, Ps.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Ps.jsx)("header", {
              className: "SmpHeader",
              children: (0, Ps.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Ps.jsxs)("h2", {
                  children: [ks && (0, Ps.jsx)(Ks.e, {
                    name: KK[ks]
                  }), xs(Ws)]
                }), Vs && (0, Ps.jsx)("p", {
                  children: (0, Ps.jsx)(pE.b, {
                    text: Vs
                  })
                })]
              })
            }), (0, Ps.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: os && Ls
            }), (0, Ps.jsxs)("button", {
              type: "button",
              className: Es()("SmpStatus", {
                SmpStatusWaiting: Hs,
                SmpStatusFresh: !Hs && null !== ys,
                SmpStatusHasHistory: Rs
              }),
              "aria-live": "polite",
              "aria-expanded": Rs ? rs : void 0,
              onClick: () => {
                Rs && Ds((ss => !ss))
              },
              children: [Hs ? (0, Ps.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Ps.jsx)(JJ, {}), xs(ts ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : ms[0] ? (0, Ps.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Ps.jsx)(pE.b, {
                  text: ms[0].text
                })
              }, ms[0].id) : (0, Ps.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: xs("smpShop:ready")
              }), Rs && (0, Ps.jsx)("small", {
                children: xs("smpShop:recentMessages", {
                  count: ms.length
                })
              })]
            }), rs && Rs && (0, Ps.jsx)("div", {
              className: "SmpStatusHistory",
              children: ms.map((ss => (0, Ps.jsx)("div", {
                children: (0, Ps.jsx)(pE.b, {
                  text: ss.text
                })
              }, ss.id)))
            })]
          })
        })
      })
    }
    var oK = Gs(2335),
      ZK = Gs(37351);
    const UK = "\x1floadout";

    function PK(ss) {
      const ws = [];
      for (const Gs in ss) {
        const us = ss[Gs].loadout;
        us && ws.push({
          categoryKey: Gs,
          config: us
        })
      }
      return ws.sort(((ss, ws) => xK(ss.config) - xK(ws.config)))
    }

    function xK(ss) {
      return "gun" === ss.slot ? 0 : ss.tier
    }

    function qK(ss) {
      const ws = [];
      for (const Gs of (0, AE.n)(ss)) ss[Gs].loadout ? ws.includes(UK) || ws.push(UK) : ws.push(Gs);
      return ws
    }

    function kK(ss, ws) {
      const Gs = [];
      for (const us in ss) {
        const ns = ss[us].loadout;
        (null === ns || void 0 === ns ? void 0 : ns.kind) === ws && Gs.push({
          key: us,
          item: ss[us],
          meta: ns
        })
      }
      return Gs.sort(((ss, ws) => {
        const Gs = MK(ss.meta) - MK(ws.meta);
        return 0 !== Gs ? Gs : ss.meta.free !== ws.meta.free ? ss.meta.free ? -1 : 1 : ss.key.localeCompare(ws.key)
      }))
    }
    const QK = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function MK(ss) {
      return "gun" === ss.kind ? QK.indexOf(ss.gunClass) : 0
    }
    const lK = ["damage", "fireRate", "accuracy"];

    function CK(ss, ws) {
      var Gs, us, ns;
      const cs = ZK.c[ss];
      if (!cs) return null;
      const Es = {
        ...cs,
        ...ws
      };
      return {
        damage: Es.damage * (null !== (Gs = Es.shotPelletCount) && void 0 !== Gs ? Gs : 1),
        fireRate: mK(Es.fireRate, null !== (us = Es.burstCount) && void 0 !== us ? us : 1, null !== (ns = Es.burstDelay) && void 0 !== ns ? ns : 0),
        accuracy: -(Es.altInaccuracyStanding + Es.altInaccuracyFromShot),
        clipSize: Es.clipSize
      }
    }

    function mK(ss, ws, Gs) {
      return 6e4 * ws / (6e4 / ss + (ws - 1) * Gs)
    }

    function gK(ss, ws, Gs, us) {
      if ("accuracy" !== ss) return Gs <= 0 ? 1 : ws / Gs;
      const ns = Math.sqrt(-us) - Math.sqrt(-Gs);
      return ns <= 0 ? 1 : 1 - (Math.sqrt(-ws) - Math.sqrt(-Gs)) / ns * .94
    }

    function rK(ss) {
      let {
        iconName: ws
      } = ss;
      return rs.gameBridge.lookup("isItemName", ws) ? (0, Ps.jsx)(RE.e, {
        itemName: ws,
        amount: 1
      }) : (0, Ps.jsx)(Ks.e, {
        name: ws,
        className: "2x"
      })
    }

    function DK(ss) {
      let {
        currency: ws,
        className: Gs,
        iconRef: us
      } = ss;
      return (0, Ps.jsx)("span", {
        ref: us,
        className: Gs,
        style: {
          color: ws.iconColour
        },
        children: (0, Ps.jsx)(rK, {
          iconName: ws.icon
        })
      })
    }
    const yK = {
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

    function FK(ss) {
      let {
        entry: ws,
        stats: Gs,
        bars: us,
        compared: ns,
        buy: cs,
        canAfford: os,
        currency: Zs
      } = ss;
      const {
        t: Us
      } = (0, bs.B)(), {
        meta: xs
      } = ws;
      return (0, Ps.jsxs)("div", {
        className: Es()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: xs.equipped,
          LoadoutCardLocked: !xs.unlocked
        }),
        children: [!xs.unlocked && (0, Ps.jsx)(Ks.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ps.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Ps.jsx)(RE.e, {
            itemName: xs.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Ps.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ps.jsx)("b", {
            children: ws.key
          }), (0, Ps.jsxs)("small", {
            children: [Us(yK[xs.gunClass]), Gs && (0, Ps.jsxs)(Ps.Fragment, {
              children: [" \xb7 ", Us("loadoutShop:rounds", {
                count: Gs.clipSize
              })]
            })]
          })]
        }), Gs && us && (0, Ps.jsx)("div", {
          className: "LoadoutStats",
          children: lK.map((ss => {
            const ws = ns ? function(ss, ws) {
              const Gs = Math.max(Math.abs(ss), Math.abs(ws), 1);
              return Math.abs(ss - ws) / Gs < .05 ? null : ss > ws ? "better" : "worse"
            }(Gs[ss], ns[ss]) : null;
            return (0, Ps.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Ps.jsx)("span", {
                children: Us(`loadoutShop:${ss}`)
              }), (0, Ps.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Ps.jsx)("i", {
                  className: Es()({
                    LoadoutBarBetter: "better" === ws,
                    LoadoutBarWorse: "worse" === ws
                  }),
                  style: {
                    width: 100 * us[ss] + "%"
                  }
                })
              })]
            }, ss)
          }))
        }), (0, Ps.jsx)(OK, {
          entry: ws,
          buy: cs,
          canAfford: os,
          currency: Zs
        })]
      })
    }

    function zK(ss) {
      let {
        entry: ws,
        buy: Gs,
        canAfford: us,
        currency: ns
      } = ss;
      const {
        meta: cs
      } = ws;
      return (0, Ps.jsxs)("div", {
        className: Es()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: cs.equipped,
          LoadoutCardLocked: !cs.unlocked
        }),
        children: [!cs.unlocked && (0, Ps.jsx)(Ks.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ps.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Ps.jsx)(Ks.e, {
            name: cs.icon
          })
        }), (0, Ps.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ps.jsx)("b", {
            children: ws.key
          }), (0, Ps.jsx)("small", {
            children: cs.description
          })]
        }), (0, Ps.jsx)(OK, {
          entry: ws,
          buy: Gs,
          canAfford: us,
          currency: ns
        })]
      })
    }

    function OK(ss) {
      let {
        entry: ws,
        buy: Gs,
        canAfford: us,
        currency: ns
      } = ss;
      const {
        t: cs
      } = (0, bs.B)(), {
        meta: os,
        item: Us
      } = ws, xs = () => {
        Gs(ws.key, Us)
      };
      return (0, Ps.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [os.equipped && (0, Ps.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Ps.jsx)(Ks.e, {
            name: "check"
          }), cs("loadoutShop:equipped")]
        }), os.unlocked && !os.equipped && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)("span", {
            className: "LoadoutCardState",
            children: os.free ? cs("loadoutShop:free") : cs("loadoutShop:owned")
          }), (0, Ps.jsx)(Zs.h, {
            className: "LoadoutCardButton",
            disabled: !us,
            onClick: xs,
            children: cs("loadoutShop:equip")
          })]
        }), !os.unlocked && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsxs)("span", {
            className: Es()("LoadoutPrice", {
              LoadoutPriceShort: !us
            }),
            children: [ns && (0, Ps.jsx)(DK, {
              currency: ns,
              className: "LoadoutPriceIcon"
            }), Us.cost]
          }), (0, Ps.jsx)(Zs.q, {
            className: "LoadoutCardButton",
            disabled: !us,
            onClick: xs,
            children: cs("loadoutShop:unlock")
          })]
        })]
      })
    }

    function IK(ss) {
      let {
        shopInfo: ws,
        selectedCategoryKey: Gs,
        selectCategory: ns,
        buy: cs,
        canAfford: Es,
        currencyAmounts: Ks
      } = ss;
      const {
        t: os
      } = (0, bs.B)(), Zs = PK(ws), {
        loadout: Us,
        items: xs
      } = ws[Gs], qs = ss => Es(ss, (0, hE.e)(ss, null)), ks = {
        buy: (ss, ws) => {
          qs(ws) && cs(ss, ws)
        },
        affordable: qs,
        currencyAmounts: Ks
      };
      return (0, Ps.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Ps.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Ps.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Ps.jsx)("h2", {
              children: os("loadoutShop:title")
            }), (0, Ps.jsx)("p", {
              children: os("loadoutShop:subtitle")
            })]
          }), (0, Ps.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Zs.map((ss => {
              var cs, Es;
              const {
                config: bs
              } = ss;
              return (0, Ps.jsxs)(us.Fragment, {
                children: ["perk" === bs.slot && (0, Ps.jsx)(BK, {
                  points: bs.points,
                  reached: (null !== (cs = null === Ks || void 0 === Ks || null === (Es = Ks[bs.pointsCurrency]) || void 0 === Es ? void 0 : Es.amount) && void 0 !== cs ? cs : 0) >= bs.points
                }), (0, Ps.jsx)(HK, {
                  slot: ss,
                  items: ws[ss.categoryKey].items,
                  selected: ss.categoryKey === Gs,
                  onClick: () => {
                    ns(ss.categoryKey)
                  }
                })]
              }, ss.categoryKey)
            }))
          }), (0, Ps.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Us || void 0 === Us ? void 0 : Us.slot) && (0, Ps.jsx)(hK, {
              items: xs,
              ...ks
            }), "perk" === (null === Us || void 0 === Us ? void 0 : Us.slot) && (0, Ps.jsxs)(Ps.Fragment, {
              children: [(0, Ps.jsx)("p", {
                className: "LoadoutPickerNote",
                children: os("loadoutShop:tierPicker", {
                  tier: Us.tier,
                  points: Us.points
                })
              }), (0, Ps.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: kK(xs, "perk").map((ss => (0, Ps.jsx)(zK, {
                  entry: ss,
                  buy: ks.buy,
                  canAfford: qs(ss.item),
                  currency: eK(Ks, ss.item)
                }, ss.key)))
              })]
            })]
          })]
        })
      })
    }

    function eK(ss, ws) {
      return ws.currency ? null === ss || void 0 === ss ? void 0 : ss[ws.currency] : void 0
    }

    function BK(ss) {
      let {
        points: ws,
        reached: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return (0, Ps.jsxs)("div", {
        className: Es()("LoadoutStep", {
          LoadoutStepReached: Gs
        }),
        title: us("loadoutShop:pointsTooltip", {
          points: ws
        }),
        children: [(0, Ps.jsx)(Ks.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Ps.jsxs)("span", {
          children: [Gs && (0, Ps.jsx)(Ks.e, {
            name: "check"
          }), us("loadoutShop:points", {
            points: ws
          })]
        })]
      })
    }

    function HK(ss) {
      let {
        slot: ws,
        items: Gs,
        selected: us,
        onClick: ns
      } = ss;
      const {
        t: cs
      } = (0, bs.B)(), {
        config: os
      } = ws, Zs = "gun" === os.slot ? TK(kK(Gs, "gun")) : TK(kK(Gs, "perk")), Us = "gun" === os.slot ? cs("loadoutShop:gun") : cs("loadoutShop:tier", {
        tier: os.tier
      });
      return (0, Ps.jsxs)("button", {
        type: "button",
        className: Es()("LoadoutSlot", {
          LoadoutSlotSelected: us,
          LoadoutSlotEmpty: !Zs
        }),
        "data-pad-tab": !0,
        "data-pad-selected": us ? "true" : void 0,
        "aria-pressed": us,
        onClick: ns,
        children: [(0, Ps.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Zs || void 0 === Zs ? void 0 : Zs.meta.kind) && (0, Ps.jsx)(RE.e, {
            itemName: Zs.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Zs || void 0 === Zs ? void 0 : Zs.meta.kind) && (0, Ps.jsx)(Ks.e, {
            name: Zs.meta.icon
          }), !Zs && (0, Ps.jsx)(Ks.e, {
            name: "plus"
          })]
        }), (0, Ps.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Ps.jsx)("small", {
            children: Us
          }), (0, Ps.jsx)("b", {
            children: Zs ? Zs.key : cs("gun" === os.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function TK(ss) {
      var ws;
      return null !== (ws = ss.find((ss => ss.meta.equipped))) && void 0 !== ws ? ws : null
    }

    function hK(ss) {
      let {
        items: ws,
        buy: Gs,
        affordable: us,
        currencyAmounts: ns
      } = ss;
      const {
        t: cs
      } = (0, bs.B)(), Es = kK(ws, "gun"), Ks = TK(Es), os = {};
      for (const {
          meta: bs
        }
        of Es) {
        const ss = oK.e.get(`${bs.gun}GunStats`),
          ws = CK(bs.gun, ss);
        ws && (os[bs.gun] = ws)
      }
      const Zs = function(ss) {
          const ws = {},
            Gs = {};
          for (const ns of lK) {
            ws[ns] = -1 / 0, Gs[ns] = 1 / 0;
            for (const us in ss) ws[ns] = Math.max(ws[ns], ss[us][ns]), Gs[ns] = Math.min(Gs[ns], ss[us][ns])
          }
          const us = {};
          for (const ns in ss) {
            us[ns] = {};
            for (const cs of lK) us[ns][cs] = Math.max(.06, gK(cs, ss[ns][cs], ws[cs], Gs[cs]))
          }
          return us
        }(os),
        Us = Ks ? os[Ks.meta.gun] : void 0,
        [xs, qs] = cs("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [Ks && (0, Ps.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [xs, (0, Ps.jsx)("b", {
            className: "LoadoutGold",
            children: Ks.key
          }), qs]
        }), (0, Ps.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Es.map((ss => (0, Ps.jsx)(FK, {
            entry: ss,
            stats: os[ss.meta.gun],
            bars: Zs[ss.meta.gun],
            compared: ss.meta.equipped ? void 0 : Us,
            buy: Gs,
            canAfford: us(ss.item),
            currency: eK(ns, ss.item)
          }, ss.key)))
        })]
      })
    }
    var SK = Gs(2090);
    const tK = (0, us.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var RK = Gs(5738),
      WK = Gs(37357);

    function VK(ss, ws, Gs) {
      const us = ss.filter((ss => ss !== ws));
      return us.splice(Gs, 0, ws), us
    }

    function LK(ss, ws) {
      return ss.length === ws.length && ss.every(((ss, Gs) => ss === ws[Gs]))
    }
    var pK = Gs(37369);

    function vK(ss) {
      let {
        count: ws,
        max: Gs,
        canReset: ns,
        onReset: cs,
        onDone: os
      } = ss;
      const {
        t: Zs
      } = (0, bs.B)(), [Us, xs] = (0, us.useState)(!1);
      return (0, us.useEffect)((() => {
        if (!Us) return;
        const ss = window.setTimeout((() => {
          xs(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Us]), (0, Ps.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Ps.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Zs("bedwarsShop:editing")
        }), (0, Ps.jsxs)("span", {
          className: Es()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: ws >= Gs
          }),
          title: Zs("bedwarsShop:pinnedCount", {
            pinned: ws,
            max: Gs
          }),
          children: [(0, Ps.jsx)(Ks.e, {
            name: "thumbs-up"
          }), ws, "/", Gs]
        }), (0, Ps.jsxs)("button", {
          type: "button",
          className: Es()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Us
          }),
          disabled: !ns,
          "aria-label": Zs("bedwarsShop:resetQuickBuy"),
          title: Zs("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Us ? (xs(!1), cs()) : xs(!0)
          },
          children: [(0, Ps.jsx)(Ks.e, {
            name: "rotate-left"
          }), Us && Zs("bedwarsShop:resetConfirm")]
        }), (0, Ps.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: os,
          children: [(0, Ps.jsx)(Ks.e, {
            name: "check"
          }), Zs("bedwarsShop:done")]
        })]
      })
    }
    var YK = Gs(37373);

    function aK(ss) {
      let {
        item: ws,
        state: Gs,
        currency: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)();
      if ("done" === Gs || "lost" === Gs) {
        var cs;
        const ss = null === (cs = ws.bedwars) || void 0 === cs ? void 0 : cs.tiers,
          us = void 0 !== ss && ss.owned >= ss.total;
        return (0, Ps.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Ps.jsx)(Ks.e, {
            name: "done" === Gs ? "check" : "xmark"
          }), us && ns("bedwarsShop:max"), !us && ws.buyButtonText && (0, Ps.jsx)(pE.b, {
            text: ws.buyButtonText
          })]
        })
      }
      return (0, Ps.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [us && (0, Ps.jsx)(DK, {
          currency: us,
          className: "BedwarsTilePriceIcon"
        }), (0, Ps.jsx)("b", {
          children: (0, hE.e)(ws, null)
        }), "short" === Gs && (0, Ps.jsx)(Ks.e, {
          name: "lock"
        })]
      })
    }

    function fK(ss) {
      var ws;
      let {
        item: Gs
      } = ss;
      return (0, Ps.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Ps.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Gs.image && (0, Ps.jsx)(VE, {
            item: Gs
          }), (null !== (ws = Gs.amount) && void 0 !== ws ? ws : 0) > 1 && (0, Ps.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Gs.amount
          })]
        })
      })
    }

    function NK(ss) {
      var ws, Gs, ns, cs, os;
      let {
        itemKey: Zs,
        keyCode: Us,
        touch: xs,
        item: qs,
        state: ks,
        currency: Qs,
        waiting: Ms,
        actions: ls
      } = ss;
      const {
        t: Cs
      } = (0, bs.B)(), ms = (0, us.useRef)(null), gs = (0, us.useRef)({
        itemKey: Zs,
        state: ks,
        actions: ls
      });
      gs.current = {
        itemKey: Zs,
        state: ks,
        actions: ls
      };
      const rs = (0, us.useRef)(null),
        Ds = (0, us.useRef)(0),
        ys = (0, us.useRef)(0),
        Fs = (0, us.useRef)(null),
        zs = (0, us.useRef)(!1),
        Os = !0 === (null === (ws = qs.bedwars) || void 0 === ws ? void 0 : ws.stackable),
        Is = null === (Gs = qs.bedwars) || void 0 === Gs ? void 0 : Gs.board,
        es = () => {
          var ss, ws;
          window.clearTimeout(Ds.current), window.clearInterval(ys.current), null === (ss = Fs.current) || void 0 === ss || ss.abort(), Fs.current = null, rs.current = null, null === (ws = ms.current) || void 0 === ws || ws.classList.remove("BedwarsTileHolding")
        };
      (0, us.useEffect)((() => es), []);
      return (0, Ps.jsxs)("button", {
        ref: ms,
        type: "button",
        className: Es()("BedwarsTile", `BedwarsTile-${ks}`),
        "data-key-code": null !== Us && void 0 !== Us ? Us : void 0,
        "aria-disabled": "done" === ks || "lost" === ks || void 0,
        "data-pad-repeat": null !== (ns = (0, fE.e)(qs)) && void 0 !== ns ? ns : void 0,
        "data-pad-repeat-wait": Ms || void 0,
        onPointerDown: ss => {
          if (ss.button > 0 || (0, aE.t)(ss.nativeEvent)) return;
          es(), zs.current = !1, rs.current = {
            x: ss.clientX,
            y: ss.clientY
          };
          const ws = "mouse" !== ss.pointerType;
          Ds.current = window.setTimeout((() => {
            (ss => {
              const ws = ms.current;
              if (!rs.current || !ws) return;
              const Gs = Os && "buy" === gs.current.state;
              if ((Gs || ss) && (zs.current = !0, ss && gs.current.actions.showTip(gs.current.itemKey, ws), Gs && gs.current.actions.attempt(gs.current.itemKey, ws, !1))) {
                ws.classList.add("BedwarsTileHolding");
                const ss = new AbortController;
                window.addEventListener("pointerdown", es, {
                  capture: !0,
                  signal: ss.signal
                }), window.addEventListener("blur", es, {
                  signal: ss.signal
                }), document.addEventListener("visibilitychange", es, {
                  signal: ss.signal
                }), Fs.current = ss;
                let Gs = 0;
                ys.current = window.setInterval((() => {
                  (++Gs > 16 || !gs.current.actions.attempt(gs.current.itemKey, ws, !0)) && es()
                }), 250)
              }
            })(ws)
          }), 380)
        },
        onPointerMove: ss => {
          const ws = rs.current;
          !ws || zs.current || (0, IE.b)(ws, ss) || window.clearTimeout(Ds.current)
        },
        onPointerUp: es,
        onPointerCancel: es,
        onPointerLeave: ss => {
          es(), "mouse" === ss.pointerType && ls.showTip(null, null)
        },
        onPointerEnter: ss => {
          "mouse" === ss.pointerType && ms.current && ls.showTip(Zs, ms.current)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        onClick: ss => {
          const ws = zs.current && ss.detail > 0;
          ss.detail > 0 && (zs.current = !1), ws || ms.current && ls.attempt(Zs, ms.current, !1)
        },
        children: [(Us || xs || qs.badge) && (0, Ps.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Us && (0, Ps.jsx)(Mn.c, {
            keyCode: Us,
            padHidesKey: !0
          }), xs && (0, Ps.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ss => {
              ss.stopPropagation()
            },
            onClick: ss => {
              ss.stopPropagation(), ls.showTip(Zs, ms.current)
            },
            children: (0, Ps.jsx)(Ks.e, {
              name: "circle-info"
            })
          }), qs.badge && (0, Ps.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Ps.jsx)(pE.b, {
              text: qs.badge.text
            })
          })]
        }), (null === (cs = qs.bedwars) || void 0 === cs ? void 0 : cs.tiers) && (0, Ps.jsx)(YK.c, {
          owned: qs.bedwars.tiers.owned,
          total: qs.bedwars.tiers.total
        }), (0, Ps.jsx)(fK, {
          item: qs
        }), (0, Ps.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Is && Cs(`bedwarsShop:${Is}`), !Is && (0, Ps.jsx)(pE.b, {
            text: null !== (os = qs.customTitle) && void 0 !== os ? os : Zs
          })]
        }), Is && (0, Ps.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Ps.jsx)(pE.b, {
            text: qs.description
          })
        }), (0, Ps.jsx)(aK, {
          item: qs,
          state: ks,
          currency: Qs
        })]
      })
    }

    function XK(ss) {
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

    function AK(ss) {
      var ws, Gs;
      let {
        itemKey: us,
        item: ns,
        className: cs,
        corner: Ks,
        extra: bs,
        bar: os,
        ...Zs
      } = ss;
      return (0, Ps.jsxs)("button", {
        type: "button",
        className: Es()("BedwarsTile", "BedwarsEditTile", cs),
        onContextMenu: ss => {
          ss.preventDefault()
        },
        ...Zs,
        children: [(0, Ps.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Ks
        }), bs, (null === (ws = ns.bedwars) || void 0 === ws ? void 0 : ws.tiers) && (0, Ps.jsx)(YK.c, {
          owned: ns.bedwars.tiers.owned,
          total: ns.bedwars.tiers.total
        }), (0, Ps.jsx)(fK, {
          item: ns
        }), (0, Ps.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Ps.jsx)(pE.b, {
            text: null !== (Gs = ns.customTitle) && void 0 !== Gs ? Gs : us
          })
        }), os]
      })
    }

    function dK(ss) {
      let {
        shopInfo: ws,
        categoryKey: Gs,
        editable: ns,
        draft: cs,
        setDraft: os,
        touch: Zs,
        tileStateOf: Us,
        currencyOf: xs,
        keyCodes: qs
      } = ss;
      const {
        t: ks
      } = (0, bs.B)(), Qs = ns.maxPins, [Ms, ls] = (0, us.useState)(null), Cs = null !== Ms && cs.includes(Ms) ? Ms : null, ms = function(ss) {
        const [ws, Gs] = (0, us.useState)(null), ns = (0, us.useRef)(null), cs = (0, us.useRef)(null), Es = (0, us.useRef)(!1), Ks = (0, us.useRef)(ss);
        return Ks.current = ss, (0, us.useEffect)((() => () => {
          var ss;
          null === (ss = cs.current) || void 0 === ss || ss.abort()
        }), []), {
          dragging: ws,
          ghostRef: ns,
          onPointerDown: (ss, ws) => {
            var us;
            if (Es.current = !1, ws.button > 0 || (0, aE.t)(ws.nativeEvent)) return;
            null === (us = cs.current) || void 0 === us || us.abort();
            const bs = new AbortController;
            cs.current = bs;
            const os = {
                x: ws.clientX,
                y: ws.clientY
              },
              Zs = ws.pointerId;
            let Us = !1;
            window.addEventListener("pointermove", (ws => {
              if (ws.pointerId !== Zs || !Us && (0, IE.b)(os, ws)) return;
              Us || (Us = !0, Gs({
                pin: ss,
                x: ws.clientX,
                y: ws.clientY
              }));
              const us = ns.current;
              us && (us.style.left = `${ws.clientX}px`, us.style.top = `${ws.clientY}px`), Ks.current(ss, ws.clientX, ws.clientY)
            }), {
              signal: bs.signal
            });
            const Ps = ss => {
              ss.pointerId === Zs && (bs.abort(), Us && (Es.current = !0, Gs(null)))
            };
            window.addEventListener("pointerup", Ps, {
              signal: bs.signal
            }), window.addEventListener("pointercancel", Ps, {
              signal: bs.signal
            })
          },
          endsDrag: () => {
            const ss = Es.current;
            return Es.current = !1, ss
          }
        }
      }(((ss, ws, Gs) => {
        var us;
        const ns = null === (us = document.elementFromPoint(ws, Gs)) || void 0 === us ? void 0 : us.closest("[data-qb-slot]"),
          Es = ns ? Math.min(Number(ns.dataset.qbSlot), cs.length - 1) : -1; - 1 !== Es && cs[Es] !== ss && os(VK(cs, ss, Es))
      })), gs = ws[Gs].items;
      if (Gs !== ns.categoryKey) return (0, Ps.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, WK.u)(gs).map((ss => {
          var ws;
          const Gs = gs[ss],
            us = null === (ws = Gs.bedwars) || void 0 === ws ? void 0 : ws.pin,
            ns = void 0 !== us && cs.includes(us);
          return (0, Ps.jsx)(AK, {
            itemKey: ss,
            item: Gs,
            className: Es()({
              BedwarsEditTilePinned: ns,
              BedwarsEditTileOff: void 0 === us || !ns && cs.length >= Qs
            }),
            "aria-disabled": void 0 === us || void 0,
            "aria-pressed": ns,
            corner: null,
            bar: (0, Ps.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Ps.jsx)(Ks.e, {
                name: ns ? "check" : "plus"
              }), ks(ns ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ss => {
              const ws = void 0 === us ? null : function(ss, ws, Gs) {
                return ss.includes(ws) ? ss.filter((ss => ss !== ws)) : ss.length < Gs ? [...ss, ws] : null
              }(cs, us, Qs);
              ws ? os(ws) : XK(ss.currentTarget)
            }
          }, ss)
        }))
      });
      const rs = function(ss) {
          const ws = new Map;
          for (const {
              categoryKey: us,
              tab: ns
            }
            of(0, WK.h)(ss)) {
            if (null === ns || "quickBuy" === ns) continue;
            const cs = ss[us].items;
            for (const ss in cs) {
              var Gs;
              const ns = null === (Gs = cs[ss].bedwars) || void 0 === Gs ? void 0 : Gs.pin;
              void 0 === ns || ws.has(ns) || ws.set(ns, {
                categoryKey: us,
                itemKey: ss
              })
            }
          }
          return ws
        }(ws),
        Ds = cs.flatMap((ss => {
          const Gs = rs.get(ss);
          return Gs ? [{
            pin: ss,
            ...Gs,
            item: ws[Gs.categoryKey].items[Gs.itemKey]
          }] : []
        })),
        ys = function(ss) {
          return (0, WK.u)(ss).filter((ws => {
            var Gs;
            return void 0 === (null === (Gs = ss[ws].bedwars) || void 0 === Gs ? void 0 : Gs.pin)
          }))
        }(gs),
        Fs = Math.max(0, Qs - Ds.length),
        zs = ms.dragging && rs.get(ms.dragging.pin),
        Os = ss => {
          null !== Cs && os(VK(cs, Cs, Math.min(ss, cs.length - 1))), ls(null)
        };
      return (0, Ps.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Ds.map(((ss, ws) => {
          var Gs, us;
          let {
            pin: ns,
            itemKey: bs,
            item: Qs
          } = ss;
          const Ms = Zs ? null : null !== (Gs = qs[ws]) && void 0 !== Gs ? Gs : null;
          return (0, Ps.jsx)(AK, {
            itemKey: bs,
            item: Qs,
            className: Es()("BedwarsEditTileMovable", `BedwarsTile-${Us(Qs)}`, {
              BedwarsEditTileSelected: Cs === ns,
              BedwarsEditTileDragging: (null === (us = ms.dragging) || void 0 === us ? void 0 : us.pin) === ns
            }),
            "data-qb-slot": ws,
            "data-pad-key": `quickBuy-${ns}`,
            "aria-pressed": Cs === ns,
            corner: (0, Ps.jsxs)(Ps.Fragment, {
              children: [Ms && (0, Ps.jsx)(Mn.c, {
                keyCode: Ms,
                padHidesKey: !0
              }), Zs && (0, Ps.jsx)(Ks.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Ps.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": ks("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ss => {
                ss.stopPropagation()
              },
              onClick: ss => {
                ss.stopPropagation(), ls(null), os(cs.filter((ss => ss !== ns)))
              },
              children: (0, Ps.jsx)(Ks.e, {
                name: "xmark"
              })
            }),
            bar: (0, Ps.jsx)(aK, {
              item: Qs,
              state: Us(Qs),
              currency: xs(Qs)
            }),
            onPointerDown: ss => {
              ms.onPointerDown(ns, ss)
            },
            onClick: () => {
              ms.endsDrag() || (null === Cs || Cs === ns ? ls(Cs === ns ? null : ns) : Os(ws))
            }
          }, ns)
        })), ys.map(((ss, ws) => {
          var Gs;
          const us = gs[ss],
            ns = Zs ? null : null !== (Gs = qs[Ds.length + ws]) && void 0 !== Gs ? Gs : null;
          return (0, Ps.jsx)(AK, {
            itemKey: ss,
            item: us,
            className: Es()("BedwarsEditTileLocked", `BedwarsTile-${Us(us)}`),
            "data-qb-slot": Ds.length + ws,
            title: ks("bedwarsShop:luckyLocked"),
            corner: (0, Ps.jsxs)(Ps.Fragment, {
              children: [ns && (0, Ps.jsx)(Mn.c, {
                keyCode: ns,
                padHidesKey: !0
              }), us.badge && (0, Ps.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Ps.jsx)(pE.b, {
                  text: us.badge.text
                })
              })]
            }),
            extra: (0, Ps.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Ps.jsx)(Ks.e, {
                name: "lock"
              })
            }),
            bar: (0, Ps.jsx)(aK, {
              item: us,
              state: Us(us),
              currency: xs(us)
            }),
            onClick: ss => {
              null === Cs ? XK(ss.currentTarget) : Os(cs.length - 1)
            }
          }, ss)
        })), Array.from({
          length: Fs
        }, ((ss, ws) => (0, Ps.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Ds.length + ys.length + ws,
          children: (0, Ps.jsx)(Ks.e, {
            name: "plus"
          })
        }, ws))), ms.dragging && zs && (0, Ps.jsx)("span", {
          ref: ms.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: ms.dragging.x,
            top: ms.dragging.y
          },
          children: (0, Ps.jsx)(VE, {
            item: ws[zs.categoryKey].items[zs.itemKey]
          })
        })]
      })
    }
    var iK = Gs(2344);
    const sj = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      wj = new Map([
        [iK.j, "shield-halved"],
        [iK.l, "gavel"],
        [iK.m, "hammer"]
      ]);

    function Gj(ss) {
      let {
        tabs: ws,
        labels: Gs,
        named: us,
        selectedCategoryKey: ns,
        selectCategory: cs,
        quickBuyDot: Zs,
        disabled: Us,
        editKey: xs,
        manageLobby: qs
      } = ss;
      const {
        t: ks
      } = (0, bs.B)();
      return (0, Ps.jsxs)("nav", {
        className: Es()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: us
        }),
        "data-pad-tabs": "2",
        children: [ws.map(((ss, ws) => {
          var bs;
          const {
            categoryKey: xs,
            tab: qs
          } = ss, ks = xs === ns, Qs = Gs[ws];
          return (0, Ps.jsxs)("button", {
            type: "button",
            className: Es()("BedwarsShopTab", {
              BedwarsShopTabSelected: ks
            }),
            "aria-label": us ? void 0 : Qs,
            title: us ? void 0 : Qs,
            "aria-pressed": ks,
            disabled: Us(ss),
            "data-pad-tab": !0,
            "data-pad-selected": ks ? "true" : void 0,
            "data-pad-default-focus": ks && (0, fE.f)(xs) || void 0,
            onClick: () => {
              cs(xs)
            },
            children: [(0, Ps.jsx)(Ks.e, {
              name: null === qs ? null !== (bs = wj.get(xs)) && void 0 !== bs ? bs : "list" : sj[qs]
            }), us && (0, Ps.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Qs
            }), "quickBuy" === qs && !ks && Zs && (0, Ps.jsx)(os.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, xs)
        })), xs && (0, Ps.jsx)("button", {
          type: "button",
          className: Es()("BedwarsShopTab", {
            BedwarsShopTabSelected: xs.editing
          }),
          "aria-label": ks(xs.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: ks(xs.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": xs.editing,
          disabled: xs.disabled,
          onClick: xs.toggle,
          children: (0, Ps.jsx)(Ks.e, {
            name: xs.editing ? "check" : "pen"
          })
        }), qs && (0, Ps.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": ks("lobbyManageEntry:manageLobby"),
          title: ks("lobbyManageEntry:manageLobby"),
          onClick: qs,
          "data-pad-destructive": !0,
          children: (0, Ps.jsx)(Ks.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function uj(ss) {
      var ws;
      const Gs = function(ss) {
          var ws;
          const Gs = (0, WK.h)(ss).find((ss => {
              let {
                tab: ws
              } = ss;
              return "quickBuy" === ws
            })),
            us = Gs && (null === (ws = ss[Gs.categoryKey].bedwars) || void 0 === ws ? void 0 : ws.quickBuy);
          return Gs && us ? {
            categoryKey: Gs.categoryKey,
            ...us
          } : null
        }(ss),
        [ns, cs] = (0, us.useState)(null),
        Es = (0, us.useRef)(ns);
      Es.current = ns;
      const Ks = null === Gs || void 0 === Gs ? void 0 : Gs.pins,
        bs = (0, us.useRef)(Ks);
      bs.current = Ks;
      const [os, Zs] = (0, us.useState)(null), Us = () => {
        var ss;
        const ws = Es.current;
        if (!ws) return null;
        const Gs = null !== (ss = bs.current) && void 0 !== ss ? ss : ws.from;
        return LK(ws.pins, ws.from) || LK(ws.pins, Gs) ? null : (rs.gameBridge.send("saveBedwarsQuickBuy", {
          pins: ws.pins
        }), Gs)
      }, Ps = () => {
        const ss = Us();
        ss && Zs(ss), cs(null)
      }, xs = null !== Gs;
      (0, us.useEffect)((() => {
        !xs && Es.current && Ps()
      }), [xs]), (0, us.useEffect)((() => () => {
        Us()
      }), []);
      const qs = null !== os && void 0 !== Ks && LK(Ks, os);
      return os && !qs && Zs(null), {
        editable: Gs,
        saving: qs,
        draft: null !== (ws = null === ns || void 0 === ns ? void 0 : ns.pins) && void 0 !== ws ? ws : null,
        setDraft: ss => {
          cs((ws => ws && {
            from: ws.from,
            pins: ss
          }))
        },
        start: () => {
          Gs && cs({
            from: Gs.pins,
            pins: [...Gs.pins]
          })
        },
        finish: Ps
      }
    }

    function nj(ss) {
      let {
        scrollerRef: ws
      } = ss;
      const Gs = (0, us.useRef)(null),
        ns = (0, us.useRef)(null);
      (0, us.useEffect)((() => {
        const ss = ws.current,
          us = Gs.current,
          cs = ns.current;
        if (!ss || !us || !cs) return;
        const Es = () => {
          const ws = ss.clientHeight / Math.max(1, ss.scrollHeight);
          us.classList.toggle("BedwarsShopScrollbarIdle", ss.scrollHeight - ss.clientHeight <= 1);
          const Gs = Math.max(28, Math.round(us.clientHeight * Math.min(1, ws))),
            ns = Math.max(1, ss.scrollHeight - ss.clientHeight);
          cs.style.height = `${Gs}px`, cs.style.transform = `translateY(${Math.round((us.clientHeight-Gs)*ss.scrollTop/ns)}px)`
        };
        Es(), ss.addEventListener("scroll", Es, {
          passive: !0
        });
        const Ks = new ResizeObserver(Es);
        return Ks.observe(ss), ss.firstElementChild && Ks.observe(ss.firstElementChild), () => {
          ss.removeEventListener("scroll", Es), Ks.disconnect()
        }
      }), [ws]);
      return (0, Ps.jsx)("div", {
        ref: Gs,
        className: "BedwarsShopScrollbar",
        onPointerDown: ss => {
          const Gs = ws.current,
            us = ns.current;
          if (!Gs || !us || ss.target !== ss.currentTarget) return;
          const cs = ss.clientY < us.getBoundingClientRect().top;
          Gs.scrollBy({
            top: (cs ? -1 : 1) * Gs.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Ps.jsx)("div", {
          ref: ns,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ss => {
            const us = ws.current,
              cs = Gs.current,
              Es = ns.current;
            if (!us || !cs || !Es) return;
            ss.preventDefault(), ss.stopPropagation(), Es.setPointerCapture(ss.pointerId);
            const Ks = ss.clientY,
              bs = us.scrollTop,
              os = (us.scrollHeight - us.clientHeight) / Math.max(1, cs.clientHeight - Es.offsetHeight),
              Zs = ss => {
                us.scrollTop = bs + (ss.clientY - Ks) * os
              },
              Us = () => {
                Es.removeEventListener("pointermove", Zs), Es.removeEventListener("pointerup", Us), Es.removeEventListener("pointercancel", Us)
              };
            Es.addEventListener("pointermove", Zs), Es.addEventListener("pointerup", Us), Es.addEventListener("pointercancel", Us)
          }
        })
      })
    }
    var cj = Gs(37389),
      Ej = Gs(37375),
      Jj = Gs(37381);

    function Kj(ss) {
      let {
        currencyAmounts: ws,
        fx: Gs,
        onFxEnd: us
      } = ss;
      return (0, Ps.jsx)("div", {
        className: "BedwarsShopWallet",
        children: ws && jj(Object.keys(ws)).map((ss => {
          const ns = ws[ss];
          return ns.hidden ? null : (0, Ps.jsx)(bj, {
            currency: ss,
            info: ns,
            fx: Gs.filter((ws => ws.currency === ss)),
            onFxEnd: us
          }, ss)
        }))
      })
    }

    function jj(ss) {
      const ws = ss => {
        const ws = Jj.d.indexOf(ss);
        return -1 === ws ? Jj.d.length : ws
      };
      return [...ss].sort(((ss, Gs) => ws(ss) - ws(Gs)))
    }

    function bj(ss) {
      var ws;
      let {
        currency: Gs,
        info: ns,
        fx: cs,
        onFxEnd: Ks
      } = ss;
      const bs = (0, us.useRef)(null),
        os = (0, us.useRef)(null);
      (0, Ej.h)(Gs, os);
      const Zs = (0, Ej.k)(Gs, ns.amount),
        Us = null === (ws = cs.findLast((ss => null === ss.amount))) || void 0 === ws ? void 0 : ws.id;
      return (0, us.useEffect)((() => {
        var ss;
        void 0 !== Us && (null === (ss = bs.current) || void 0 === ss || ss.animate([{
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
      }), [Us]), (0, Ps.jsxs)("span", {
        ref: bs,
        className: Es()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Zs
        }),
        title: Gs,
        children: [(0, Ps.jsx)(DK, {
          currency: ns,
          className: "BedwarsShopChipIcon",
          iconRef: os
        }), (0, Ps.jsx)("b", {
          children: (0, cj.b)(Zs, 4)
        }), cs.map((ss => (0, Ps.jsx)("i", {
          className: null === ss.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Ks(ss.id)
          },
          children: null !== ss.amount && `-${ss.amount}`
        }, ss.id)))]
      })
    }
    const oj = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let Zj = !1;

    function Uj() {
      return !Zj
    }
    const Pj = ["upgrades", "luckyUpgrades"],
      xj = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function qj(ss) {
      var ws, Gs, ns;
      const {
        shopInfo: cs,
        selectedCategoryKey: Ks,
        selectCategory: os,
        canAfford: Zs,
        currencyAmounts: xs,
        awaitingPurchase: qs,
        message: ks,
        renderCategoryRows: Qs,
        manageLobby: Ms
      } = ss, {
        t: ls
      } = (0, bs.B)(), {
        isTouchScreen: Cs
      } = (0, Is.t)(["isTouchScreen"]), ms = !0 === (null === (ws = (0, pK.f)()) || void 0 === ws ? void 0 : ws.goldDot), gs = (0, us.useContext)(tK), rs = (0, nu.p)(Us.l) ? WK.b : WK.e, Ds = (0, WK.q)(cs, rs), ys = Ds > rs.maxRows, Fs = (0, us.useRef)(null), zs = (0, us.useRef)(0), [Os, es] = (0, us.useState)(null), [Bs, Hs] = (0, us.useState)([]), [Ts, hs] = (0, us.useState)([]), Ss = uj(cs), ts = Ss.draft, Rs = (0, WK.h)(cs), Ws = (0, us.useRef)(null), Vs = Rs.map((ss => {
        var ws;
        let {
          categoryKey: Gs,
          tab: us
        } = ss;
        return ls(null === us ? null !== (ws = cs[Gs].customTitle) && void 0 !== ws ? ws : Gs : `bedwarsShop:${us}`)
      })), Ls = function(ss, ws) {
        const [Gs, ns] = (0, us.useState)(""), [cs, Es] = (0, us.useState)("measureIcons"), Ks = (0, us.useRef)(0);
        return (0, us.useLayoutEffect)((() => {
          const ws = ss.current,
            Gs = null === ws || void 0 === ws ? void 0 : ws.querySelector(".BedwarsShopWallet");
          if (!ws || !Gs) return;
          const us = new ResizeObserver((() => {
            ns(`${ws.offsetWidth}:${Gs.offsetWidth}`)
          }));
          return us.observe(ws), us.observe(Gs), () => {
            us.disconnect()
          }
        }), [ss]), (0, us.useLayoutEffect)((() => {
          Es("measureIcons")
        }), [Gs, ws]), (0, us.useLayoutEffect)((() => {
          const ws = ss.current;
          ws && 0 !== ws.offsetWidth && ("measureIcons" === cs ? (Ks.current = ws.offsetHeight, Es("measureNames")) : "measureNames" === cs && Es(ws.offsetHeight > Ks.current || ws.scrollWidth > ws.clientWidth + 1 ? "icons" : "names"))
        }), [cs, Gs, ss]), "names" === cs || "measureNames" === cs
      }(Ws, [...Vs, Ms && "manageLobby", Ss.editable && "editQuickBuy", ts && "editing"].join()), ps = null === (Gs = Rs.find((ss => ss.categoryKey === Ks))) || void 0 === Gs ? void 0 : Gs.tab, vs = null === ps, Ys = cs[Ks].items, as = (0, WK.k)(Ys), fs = ss => Zs(ss, (0, hE.e)(ss, null)), Ns = ss => ss.currency ? null === xs || void 0 === xs ? void 0 : xs[ss.currency] : void 0, Xs = (0, us.useRef)({
        props: ss,
        items: Ys,
        selectedTab: ps
      });
      Xs.current = {
        props: ss,
        items: Ys,
        selectedTab: ps
      }, (0, us.useEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.scrollTo({
          top: 0
        }), es(null)
      }), [Ks]), (0, RK.c)((ss => !Cs && xj.includes(ss.code) && !ss.ctrlKey && !ss.altKey && !ss.metaKey && !(0, SK.isTypingInInput)()), (ss => {
        var ws, Gs;
        (ss.stopPropagation(), ss.repeat) || (null === (ws = Fs.current) || void 0 === ws || null === (Gs = ws.querySelector(`.BedwarsTile[data-key-code="${ss.code}"]`)) || void 0 === Gs || Gs.click())
      }));
      const As = ss => {
          Hs((ws => [...ws, ss]))
        },
        ds = {
          attempt: (ss, ws, Gs) => {
            const {
              props: us,
              items: ns,
              selectedTab: cs
            } = Xs.current, Es = ns[ss];
            if (!Es) return !1;
            if (Gs && us.awaitingPurchase) return !0;
            const Ks = (0, hE.e)(Es, null),
              bs = (0, WK.y)(Es, us.canAfford(Es, Ks));
            if ("buy" !== bs) return ws.animate([{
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
            }), "short" === bs && Es.currency && As({
              id: zs.current++,
              currency: Es.currency,
              amount: null
            }), !1;
            us.buy(ss, Es), ws.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Es.currency && Ks > 0 && As({
              id: zs.current++,
              currency: Es.currency,
              amount: Ks
            });
            const os = ws.querySelector(".BedwarsTileArtBox");
            if (os && cs && !Pj.includes(cs)) {
              const ss = os.getBoundingClientRect(),
                ws = {
                  id: zs.current++,
                  item: Es,
                  left: ss.left,
                  top: ss.top,
                  size: ss.width,
                  drop: window.innerHeight - ss.top
                };
              hs((ss => [...ss, ws]))
            }
            return !0
          },
          showTip: (ss, ws) => {
            if (null === ss || null === ws) return void es(null);
            const Gs = ws.getBoundingClientRect();
            es({
              itemKey: ss,
              left: Gs.left + Gs.width / 2,
              top: Gs.top,
              bottom: Gs.bottom
            })
          }
        },
        is = (ss, ws, Gs) => {
          var us;
          const ns = Ys[ws];
          return (0, Ps.jsx)(NK, {
            itemKey: ws,
            keyCode: null !== (us = xj[Gs]) && void 0 !== us ? us : null,
            touch: Cs,
            item: ns,
            state: (0, WK.y)(ns, fs(ns)),
            currency: Ns(ns),
            waiting: qs,
            actions: ds
          }, ss)
        },
        sw = Ss.editable,
        ww = sw && {
          editing: null !== ts,
          disabled: Ss.saving,
          toggle: () => {
            null === ts ? Ss.start() : Ss.finish(), os(sw.categoryKey)
          }
        },
        Gw = Os ? Ys[Os.itemKey] : void 0;
      ! function(ss, ws) {
        const Gs = (0, us.useRef)(ss);
        Gs.current = ss, (0, us.useEffect)((() => {
          const ss = () => {
            Zj = Gs.current, ws(null)
          };
          return window.addEventListener("pointerdown", ss, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ss, {
              capture: !0
            }), Zj = !1
          }
        }), [ws])
      }(void 0 !== Gw, es);
      const uw = {
        "--bwRows": Math.min(rs.maxRows, Ds),
        "--bwCols": rs.columns,
        "--bwRepeat": "250ms"
      };
      return (0, Ps.jsxs)("div", {
        className: Es()("BedwarsShopHost", {
          BedwarsShopTouch: Cs,
          BedwarsShopScrolls: ys
        }),
        style: uw,
        children: [(0, Ps.jsxs)("div", {
          className: Es()("BedwarsShop", {
            BedwarsShopEditing: ts
          }),
          children: [(0, Ps.jsx)("div", {
            ref: gs,
            className: "BedwarsShopClose"
          }), (0, Ps.jsxs)("header", {
            ref: Ws,
            className: "BedwarsShopHead",
            children: [(0, Ps.jsx)(Gj, {
              tabs: Rs,
              labels: Vs,
              named: Ls,
              selectedCategoryKey: Ks,
              selectCategory: os,
              quickBuyDot: ms,
              disabled: ss => {
                let {
                  categoryKey: ws,
                  tab: Gs
                } = ss;
                return null !== ts && ! function(ss, ws) {
                  return "quickBuy" === ss || Object.values(ws).some((ss => {
                    var ws;
                    return void 0 !== (null === (ws = ss.bedwars) || void 0 === ws ? void 0 : ws.pin)
                  }))
                }(Gs, cs[ws].items)
              },
              editKey: ww,
              manageLobby: Ms
            }), ts && sw && ww && (0, Ps.jsx)(vK, {
              count: ts.length,
              max: sw.maxPins,
              canReset: !LK(ts, sw.defaults),
              onReset: () => {
                Ss.setDraft([...sw.defaults])
              },
              onDone: ww.toggle
            }), !ts && (0, Ps.jsx)(Kj, {
              currencyAmounts: xs,
              fx: Bs,
              onFxEnd: ss => {
                Hs((ws => ws.filter((ws => ws.id !== ss))))
              }
            })]
          }), (0, Ps.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, Ps.jsx)("div", {
              ref: Fs,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                es(null)
              },
              children: (0, Ps.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [vs && (0, Ps.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Qs()
                }), as.length > 0 && (0, Ps.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": as.length
                  },
                  children: as.map(((ss, ws) => {
                    let {
                      stat: Gs,
                      itemKey: us
                    } = ss;
                    return is(Gs, us, ws)
                  }))
                }), ts && sw && !vs && (0, Ps.jsx)(dK, {
                  shopInfo: cs,
                  categoryKey: Ks,
                  editable: sw,
                  draft: ts,
                  setDraft: Ss.setDraft,
                  touch: Cs,
                  tileStateOf: ss => (0, WK.y)(ss, fs(ss)),
                  currencyOf: Ns,
                  keyCodes: xj
                }, Ks), !ts && !vs && (0, Ps.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, WK.u)(Ys).map(((ss, ws) => is(ss, ss, as.length + ws)))
                })]
              })
            }), (0, Ps.jsx)(nj, {
              scrollerRef: Fs
            })]
          }), ks]
        }), Os && Gw && (0, Ps.jsxs)("div", {
          className: Es()("BedwarsShopTip", {
            BedwarsShopTipBelow: Os.top < 120
          }),
          style: {
            "--bwTipX": `${Os.left}px`,
            top: Os.top < 120 ? Os.bottom : Os.top
          },
          children: [(0, Ps.jsx)("b", {
            children: (0, Ps.jsx)(pE.b, {
              text: null !== (ns = Gw.customTitle) && void 0 !== ns ? ns : Os.itemKey
            })
          }), (0, Ps.jsx)(pE.b, {
            text: Gw.description
          })]
        }), Ts.map((ss => (0, Ps.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ss.left,
            top: ss.top,
            width: ss.size,
            height: ss.size,
            "--bwDrop": `${ss.drop}px`
          },
          onAnimationEnd: () => {
            hs((ws => ws.filter((ws => ws.id !== ss.id))))
          },
          children: ss.item.image && (0, Ps.jsx)(VE, {
            item: ss.item
          })
        }, ss.id)))]
      })
    }

    function kj(ss) {
      let {
        currency: ws,
        info: Gs,
        smaller: ns,
        show: cs
      } = ss;
      const Ks = (0, us.useRef)(null);
      (0, Ej.h)(ws, Ks, cs);
      const bs = (0, Ej.k)(ws, Gs.amount);
      return (0, Ps.jsxs)("div", {
        className: Es()("ShopCurrencyDiv", {
          SmallText: ns
        }),
        children: [(0, Ps.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Ps.jsx)("div", {
            ref: Ks,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Gs.iconColour
            },
            children: (0, Ps.jsx)(rK, {
              iconName: Gs.icon
            })
          }), "\xa0", (0, cj.b)(bs, 6)]
        }), void 0 !== Gs.subtext && Gs.subtext.length > 0 && (0, Ps.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Ps.jsx)(pE.b, {
            text: Gs.subtext
          })
        })]
      })
    }
    class Qj {
      constructor(ss) {
        this.info = ss
      }
      static fromShopInfo(ss) {
        const ws = {};
        for (const Gs in ss) {
          const us = !0 === ss[Gs].redDot && !0 !== ss[Gs].forceRemoveRedDot;
          ws[Gs] = {
            redDot: us,
            items: {}
          };
          for (const ns in ss[Gs].items) {
            const us = ss[Gs].items[ns],
              cs = !0 === us.redDot && !0 !== us.forceRemoveRedDot;
            ws[Gs].items[ns] = {
              redDot: cs
            }
          }
        }
        return new Qj(ws)
      }
      anyCategoryHasRedDots() {
        for (const ss in this.info)
          if (this.categoryHasRedDot(ss)) return !0;
        return !1
      }
      doesCategoryExist(ss) {
        return !(0, su.H)(this.info[ss])
      }
      categoryHasRedDot(ss) {
        return !0 === this.info[ss].redDot
      }
      updateCategoryRedDot(ss, ws) {
        this.info[ss].redDot = ws
      }
      doesItemExist(ss, ws) {
        return this.doesCategoryExist(ss) && !(0, su.H)(this.info[ss].items[ws])
      }
      itemHasRedDot(ss, ws) {
        return !0 === this.info[ss].items[ws].redDot
      }
      updateItemRedDot(ss, ws, Gs) {
        this.info[ss].items[ws].redDot = Gs
      }
      shallowCopy() {
        return new Qj(this.info)
      }
    }

    function Mj(ss, ws) {
      return `${ss}\x1f${ws}`
    }

    function lj(ss, ws, Gs) {
      const us = Qj.fromShopInfo(ss);
      for (const Ks in ss) {
        var ns;
        if (Gs.doesCategoryExist(Ks)) {
          (null === (ns = ws[Ks]) || void 0 === ns ? void 0 : ns.redDot) === ss[Ks].redDot && us.updateCategoryRedDot(Ks, Gs.categoryHasRedDot(Ks));
          for (const ns in ss[Ks].items) {
            var cs, Es;
            Gs.doesItemExist(Ks, ns) && ((null === (cs = ws[Ks]) || void 0 === cs || null === (Es = cs.items[ns]) || void 0 === Es ? void 0 : Es.redDot) === ss[Ks].items[ns].redDot && us.updateItemRedDot(Ks, ns, Gs.itemHasRedDot(Ks, ns)))
          }
        }
      }
      return us
    }

    function Cj(ss, ws, Gs, us, ns) {
      if (null !== ws && !us) return ws;
      if (null === Gs || !ss[Gs] || ns && !us) {
        const ws = (0, WK.l)(ss);
        return ws.length > 0 ? ws[0] : null
      }
      return Gs
    }

    function mj(ss, ws, Gs) {
      if ((0, su.H)(ss) || 0 === Object.keys(ss).length) return {
        shopInfo: {},
        redDotInfo: Qj.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: us,
        autoSelectCategory: ns
      } = function(ss) {
        const ws = Ts.siteUsedData[Ts.siteUsed].adConfig.showRewardedAds,
          Gs = {};
        let us = null;
        for (const ns in ss) {
          const cs = ss[ns],
            Es = {};
          let Ks = !1;
          for (const ss in cs.items) {
            const Gs = cs.items[ss];
            (0, hE.o)(Gs, ws) && (Es[ss] = Gs, Ks = !0)
          }
          Ks && (Gs[ns] = {
            ...cs,
            items: Es
          }, !0 === cs.autoSelectCategory && (us = ns))
        }
        return {
          shopInfo: Gs,
          autoSelectCategory: us
        }
      }(ss);
      return {
        shopInfo: us,
        redDotInfo: lj(us, ws.shopInfo, ws.redDotInfo),
        selectedCategoryKey: Cj(us, ns, ws.selectedCategoryKey, Gs, (0, WK.p)(us) && !(0, WK.p)(ws.shopInfo))
      }
    }

    function gj(ss, ws, Gs, us, ns) {
      const cs = {},
        Es = (ss, ws, Es, Ks) => {
          var bs, os;
          const Zs = Mj(ss, ws),
            Us = null !== (bs = Gs[Zs]) && void 0 !== bs ? bs : Gs[ws];
          if (null !== (os = Ks.userInput) && void 0 !== os && os.type) switch (Ks.userInput.type) {
            case "dropdown": {
              var Ps;
              const ss = !Us || !Ks.userInput.dropdownOptions.some((ss => (0, hE.h)(ss) === Us)),
                ws = Ks.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Es || void 0 === Es || null === (Ps = Es.userInput) || void 0 === Ps ? void 0 : Ps.type) || JSON.stringify(Es.userInput.dropdownOptions) !== JSON.stringify(Ks.userInput.dropdownOptions)),
                Gs = Ks.userInput,
                us = !(0, su.H)(Gs.initialValue) && Gs.dropdownOptions.some((ss => (0, hE.h)(ss) === Gs.initialValue));
              var xs;
              if (ss || ws)
                if (us) cs[Zs] = null !== (xs = Ks.userInput.initialValue) && void 0 !== xs ? xs : null;
                else Ks.userInput.dropdownOptions.length > 0 ? cs[Zs] = (0, hE.h)(Ks.userInput.dropdownOptions[0]) : cs[Zs] = null;
              else cs[Zs] = Us;
              return
            }
            case "text":
            case "number":
              var qs, ks, Qs;
              if ((null === Es || void 0 === Es ? void 0 : Es.userInput) !== Ks.userInput) cs[Zs] = null !== (qs = null !== (ks = Ks.userInput.initialValue) && void 0 !== ks ? ks : Us) && void 0 !== qs ? qs : "";
              else cs[Zs] = null !== (Qs = null !== Us && void 0 !== Us ? Us : Ks.userInput.initialValue) && void 0 !== Qs ? Qs : "";
              return;
            case "color":
              var Ms, ls, Cs;
              if ((null === Es || void 0 === Es ? void 0 : Es.userInput) !== Ks.userInput) cs[Zs] = null !== (Ms = null !== (ls = Ks.userInput.initialValue) && void 0 !== ls ? ls : Us) && void 0 !== Ms ? Ms : "#000000";
              else cs[Zs] = null !== (Cs = null !== Us && void 0 !== Us ? Us : Ks.userInput.initialValue) && void 0 !== Cs ? Cs : "#000000";
              return;
            case "player": {
              const ss = (0, hE.l)(us, ns, Ks.userInput);
              return void(Us && ss.includes(Us) ? cs[Zs] = Us : cs[Zs] = ss.length > 0 ? ss[0] : null)
            }
          }
        };
      for (const bs in ss)
        for (const Gs in ss[bs].items) {
          var Ks;
          const us = ss[bs].items[Gs];
          Es(bs, Gs, null === (Ks = ws[bs]) || void 0 === Ks ? void 0 : Ks.items[Gs], us)
        }
      return cs
    }
    const rj = (0, us.memo)((function(ss) {
      let {
        show: ws
      } = ss;
      const Gs = (0, MG.e)("players", zj),
        ns = (0, MG.e)("players", Oj),
        cs = (0, NE.b)(),
        [Ks, bs] = (0, us.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: Qj.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        Us = (0, us.useRef)(""),
        xs = (0, us.useRef)(null),
        ks = (0, us.useRef)(0),
        Qs = (0, us.useRef)(void 0),
        Ms = (0, us.useRef)(null),
        ls = (0, us.useRef)(Ks),
        ms = (0, us.useRef)(null),
        gs = (0, us.useRef)(!1),
        Ds = Ks.redDotInfo.anyCategoryHasRedDots(),
        [ys, Fs] = (0, us.useState)(null),
        zs = (0, us.useRef)(!1);
      let Os = !1,
        es = 0,
        Bs = 0;
      if (Ks.currencyAmounts) {
        for (const ss in Ks.currencyAmounts) {
          var Hs;
          const ws = Ks.currencyAmounts[ss];
          ws.hidden || (es++, (null === (Hs = ws.subtext) || void 0 === Hs ? void 0 : Hs.length) > 0 && Bs++)
        }
        Os = es + Bs > 4
      }(0, us.useEffect)((() => {
        wu.j.bo("showShopIconRedDot", Ds, !0)
      }), [Ds]), (0, us.useEffect)((() => {
        rs.gameBridge.send("setShopOpen", ws), ws || (clearTimeout(Qs.current), bs((ss => ss.awaitingPurchase ? {
          ...ss,
          awaitingPurchase: !1
        } : ss)))
      }), [ws]), (0, us.useEffect)((() => () => {
        rs.gameBridge.send("setShopOpen", !1), clearTimeout(Qs.current)
      }), []), (0, us.useEffect)((() => {
        var ss;
        ls.current = Ks, (0, pK.c)((null !== (ss = ms.current) && void 0 !== ss ? ss : Ks).shopInfo, Ks.currencyAmounts)
      }), [Ks]), (0, us.useEffect)((() => {
        if (null === ys) return;
        return (0, aE.d)("pointerdown", (ss => {
          const ws = ss.target;
          null !== ws && void 0 !== ws && ws.closest(".ShopItem") || Fs(null)
        }))
      }), [ys]);
      const Ts = ss => {
          bs((ws => ({
            ...ws,
            ...ss
          })))
        },
        hs = ss => {
          var ws;
          clearTimeout(null === (ws = Ks.onBoughtInfo) || void 0 === ws ? void 0 : ws.timeout);
          const Gs = setTimeout((() => {
            Ts({
              onBoughtInfo: null
            })
          }), AE.e);
          Us.current = ss, Ts({
            onBoughtInfo: {
              text: ss,
              timeout: Gs,
              categoryKey: xs.current
            }
          })
        },
        Ss = ss => {
          const ws = mj(ss, Ks, !0);
          return (0 === Object.keys(ws.shopInfo).length || gs.current && !(0, WK.p)(ws.shopInfo)) && Is.e.set({
            openEverythingMenuName: null
          }), {
            ...ws,
            userInputsPerItem: gj(ws.shopInfo, Ks.shopInfo, Ks.userInputsPerItem, Gs, ns)
          }
        },
        ts = () => {
          var ss;
          return null !== (ss = ms.current) && void 0 !== ss ? ss : Ks
        },
        Rs = ss => {
          const ws = ts(),
            Gs = mj(ss, ws, !1);
          ms.current = Gs, (0, pK.c)(Gs.shopInfo, ls.current.currencyAmounts);
          const us = Gs.redDotInfo.anyCategoryHasRedDots();
          us !== ws.redDotInfo.anyCategoryHasRedDots() && wu.j.bo("showShopIconRedDot", us, !0)
        },
        Ws = () => {
          const ss = ms.current;
          null !== ss && (ms.current = null, bs((ws => {
            const us = gj(ss.shopInfo, ws.shopInfo, ws.userInputsPerItem, Gs, ns);
            return {
              ...ws,
              ...ss,
              userInputsPerItem: us
            }
          })))
        },
        Vs = (ss, ws, Gs) => {
          const us = Ks.selectedCategoryKey,
            ns = Mj(us, ss),
            cs = null !== Gs && void 0 !== Gs ? Gs : Ks.userInputsPerItem[ns],
            Es = {
              categoryKey: us,
              itemKey: ss,
              userInput: cs
            };
          if (xs.current = us, ws.isRewardedAd) {
            if (Date.now() - ks.current < 5e3) return;
            (0, sG.W)((() => {
              var Gs, us, cs;
              console.log("bought rewarded ad");
              const Ks = ms.current,
                bs = (null !== Ks && void 0 !== Ks ? Ks : ls.current).shopInfo,
                os = Es.categoryKey ? null === (Gs = bs[Es.categoryKey]) || void 0 === Gs ? void 0 : Gs.items[ss] : null;
              if (!os || !os.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (us = ws.userInput) || void 0 === us ? void 0 : us.type) === (null === os || void 0 === os || null === (cs = os.userInput) || void 0 === cs ? void 0 : cs.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Zs,
                userInputsPerItem: Us
              } = ls.current, Ps = vs.current;
              Es.userInput = (null === Ks ? Us : gj(Ks.shopInfo, Zs, Us, Ps.playerIds, Ps.localPlayerId))[ns], rs.gameBridge.send("buyShopItem", Es), ws.onBoughtMessage && hs(ws.onBoughtMessage)
            })), ks.current = Date.now()
          } else {
            rs.gameBridge.send("buyShopItem", Es), Ts({
              awaitingPurchase: !0
            }), clearTimeout(Qs.current), Qs.current = setTimeout((() => {
              Ms.current = null, Ts({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ss = (0, hE.e)(ws, cs);
            if (Ms.current = null, !isNaN(ss) && (0, AE.i)(Ks.currencyAmounts, ws.currency)) {
              0 !== ss && (Ms.current = {
                currency: ws.currency,
                amountBefore: Ks.currencyAmounts[ws.currency].amount
              });
              const Gs = {
                ...Ks.currencyAmounts
              };
              Gs[ws.currency].amount -= ss, Ts({
                currencyAmounts: Gs
              })
            }
            ws.onBoughtMessage && hs(ws.onBoughtMessage)
          }
        },
        Ls = (ss, ws) => {
          if (null === ws || !ss.shopInfo[ws]) return ss;
          let Gs = ss.redDotInfo;
          return Gs.categoryHasRedDot(ws) && (Gs.updateCategoryRedDot(ws, !1), Gs = Gs.shallowCopy()), {
            ...ss,
            selectedCategoryKey: ws,
            redDotInfo: Gs
          }
        },
        ps = ss => {
          Ws(), bs((ws => Ls(ws, ss)))
        };
      (0, FG.i)(fE.i, (() => {
        Ws(), bs((ss => {
          const ws = (0, fE.j)((0, WK.l)(ss.shopInfo), ss.selectedCategoryKey, (ws => (0, fE.g)(ss.shopInfo[ws].items)));
          return ws === ss.selectedCategoryKey ? ss : Ls(ss, ws)
        }))
      })), (0, FG.i)("showShopFromServer", (ss => {
        let {
          toggle: Gs,
          pG: us
        } = ss;
        const ns = 0 !== Object.keys(ts().shopInfo).length;
        us && ps(us), !ns || Gs && ws ? Is.e.set({
          openEverythingMenuName: null
        }) : Is.e.set({
          openEverythingMenuName: wG.u.SHOP
        })
      })), (0, FG.i)(AE.l, (ss => {
        ps(ss), Is.e.set({
          openEverythingMenuName: wG.u.SHOP
        })
      })), (0, FG.i)("closeShopOnDamaged", (() => {
        ws && Is.e.set({
          openEverythingMenuName: null
        })
      })), (0, FG.i)("overShopInfo", (ss => {
        hs(ss)
      })), (0, Cs.g)("currencyAmounts", (ss => {
        var ws;
        const Gs = Ms.current;
        Gs && (null === ss || void 0 === ss || null === (ws = ss[Gs.currency]) || void 0 === ws ? void 0 : ws.amount) === Gs.amountBefore ? Ts({
          currencyAmounts: ss
        }) : (Ms.current = null, Ts({
          currencyAmounts: ss,
          awaitingPurchase: !1
        }))
      })), (0, Cs.g)("shopInfo", (ss => {
        ws ? Ts({
          ...Ss(ss),
          awaitingPurchase: !1
        }) : Rs(ss)
      })), (0, us.useLayoutEffect)((() => {
        ws && (gs.current = (0, WK.p)(ts().shopInfo), Ws())
      }), [ws]);
      const vs = (0, us.useRef)({
        playerIds: Gs,
        localPlayerId: ns
      });
      (0, us.useEffect)((() => {
        vs.current.playerIds === Gs && vs.current.localPlayerId === ns || (vs.current = {
          playerIds: Gs,
          localPlayerId: ns
        }, ws ? bs((ss => {
          const ws = Ss(ss.shopInfo);
          return {
            ...ss,
            ...ws
          }
        })) : Rs(ts().shopInfo))
      }), [Gs, ns]);
      const Ys = Ks.selectedCategoryKey,
        as = (0, iJ.g)(),
        Ns = (ss, ws) => (0, AE.h)(Ks.currencyAmounts, ss, ws),
        Xs = (ss, ws) => {
          var Gs, us, ns;
          const cs = Mj(Ys, ss),
            bs = Ks.shopInfo[Ys].items[ss],
            Us = as ? bs : function(ss) {
              var ws, Gs, us, ns, cs;
              const Es = ss.ifHyperRankUnsold;
              if (!Es) return ss;
              return {
                ...ss,
                canBuy: null !== (ws = Es.canBuy) && void 0 !== ws ? ws : ss.canBuy,
                buyButtonText: null !== (Gs = Es.buyButtonText) && void 0 !== Gs ? Gs : ss.buyButtonText,
                customTitle: null !== (us = Es.customTitle) && void 0 !== us ? us : ss.customTitle,
                description: null !== (ns = Es.description) && void 0 !== ns ? ns : ss.description,
                hidden: null !== (cs = Es.hidden) && void 0 !== cs ? cs : ss.hidden
              }
            }(bs);
          if (Us.hidden) return null;
          const xs = Ks.userInputsPerItem[cs],
            qs = (0, hE.e)(Us, xs),
            ks = Ns(Us, qs),
            Qs = Us.enchant,
            Ms = Qs ? (0, fs.Ab)(null !== (Gs = Us.customTitle) && void 0 !== Gs ? Gs : ss, {
              colour: fs.wb[Qs.tier]
            }) : null !== (us = Us.customTitle) && void 0 !== us ? us : ss,
            ls = ws => {
              const Gs = null !== ws && void 0 !== ws ? ws : xs,
                us = void 0 !== ws ? (0, hE.e)(Us, ws) : qs;
              Ns(Us, us) && null !== Gs && Vs(ss, Us, ws);
              let ns = Ks.redDotInfo;
              ns.itemHasRedDot(Ys, ss) && (ns.updateItemRedDot(Ys, ss, !1), ns = ns.shallowCopy()), Ts({
                redDotInfo: ns
              })
            };
          return Us.hyperRankOffer && !Us.userInput ? (0, Ps.jsx)(vE.d, {
            title: Ms,
            buttonText: Us.buyButtonText,
            onClick: () => {
              ls()
            }
          }, cs) : (0, Ps.jsxs)("div", {
            className: Es()("ShopItem", {
              ShopItemNoInput: !Us.userInput,
              ShopItemNoInputCanBuy: !Us.userInput && ks,
              ShopItemNoInputSelected: Us.isSelected,
              ShopItemEnchant: !!Qs
            }),
            "data-pad-focusable": !Us.userInput || void 0,
            "data-pad-unavailable": !Us.userInput && !ks || void 0,
            "data-pad-repeat": null !== (ns = (0, fE.e)(Us)) && void 0 !== ns ? ns : void 0,
            "data-pad-repeat-wait": Ks.awaitingPurchase || void 0,
            onClick: () => {
              if (Qs && zs.current) {
                if (ys !== cs) return void Fs(cs);
                Fs(null)
              }
              Us.userInput || ls()
            },
            onPointerDown: ss => {
              Qs && (zs.current = (0, tE.t)(ss))
            },
            onPointerEnter: ss => {
              Qs && !(0, tE.t)(ss) && Fs(cs)
            },
            onPointerLeave: ss => {
              Qs && !(0, tE.t)(ss) && Fs((ss => ss === cs ? null : ss))
            },
            style: {
              zIndex: Object.keys(Ks.shopInfo[Ys].items).length - ws
            },
            children: [Ks.redDotInfo.itemHasRedDot(Ys, ss) && (0, Ps.jsx)(os.d, {
              top: "-6px",
              right: "-6px"
            }), Us.badge && (0, Ps.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Ps.jsx)("div", {
                className: Es()("ShopBadgeMain", Us.badge.type),
                children: (0, Ps.jsx)(pE.b, {
                  text: Us.badge.text
                })
              })
            }), (0, Ps.jsx)("div", {
              className: "ShopItemLeft",
              children: Us.image && (0, Ps.jsx)(VE, {
                item: Us,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Ps.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Ps.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Ps.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Ps.jsx)(pE.b, {
                    text: Ms
                  })
                }), (0, Ps.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Ps.jsx)(pE.b, {
                    text: Us.description
                  })
                })]
              }), Us.userInput && (0, Ps.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ss => {
                  ss.stopPropagation()
                },
                children: [(0, Ps.jsx)(yj, {
                  item: Us,
                  currInput: xs,
                  updateInput: ws => {
                    ((ss, ws, Gs) => {
                      const us = Mj(ss, ws),
                        ns = {
                          ...Ks.userInputsPerItem
                        };
                      ns[us] = Gs, Ts({
                        userInputsPerItem: ns
                      })
                    })(Ys, ss, ws)
                  },
                  onSubmit: ss => {
                    ls(ss)
                  }
                }), ("dropdown" !== Us.userInput.type || !Us.userInput.autoSubmit) && (0, Ps.jsx)(Zs.h, {
                  className: "ItemCostButton",
                  disabled: !ks && null !== xs,
                  onClick: () => {
                    ls()
                  },
                  children: (0, Ps.jsx)(Dj, {
                    item: Us,
                    cost: qs,
                    currencyAmounts: Ks.currencyAmounts
                  })
                })]
              })]
            }), !Us.userInput && (0, Ps.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Ps.jsx)(Dj, {
                item: Us,
                cost: qs,
                currencyAmounts: Ks.currencyAmounts
              })
            }), Qs && ys === cs && (0, Ps.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Ps.jsx)(pE.b, {
                text: Ms
              }), (0, Ps.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Ps.jsx)(pE.b, {
                  text: (0, SE.d)("", Qs.enchantments, Qs.enchantmentData)
                })
              })]
            })]
          }, cs)
        },
        As = function(ss) {
          for (const ws in ss)
            if (ss[ws].smp) return !0;
          return !1
        }(Ks.shopInfo),
        ds = PJ(Ks.shopInfo, Ys),
        is = function(ss, ws) {
          var Gs;
          return !!ws && !(null === (Gs = ss[ws]) || void 0 === Gs || !Gs.loadout)
        }(Ks.shopInfo, Ys),
        sw = () => {
          (0, XE.e)({
            page: (0, XE.d)(),
            source: "shop"
          })
        },
        ww = (0, WK.p)(Ks.shopInfo),
        Gw = ww && ws,
        uw = () => {
          var ss, Gs;
          return (0, Ps.jsxs)(Ps.Fragment, {
            children: [(null === (ss = Ks.shopInfo[Ys]) || void 0 === ss ? void 0 : ss.description) && (0, Ps.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, Ps.jsx)(pE.b, {
                text: Ks.shopInfo[Ys].description
              })
            }), ws && (0, Ps.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, AE.n)(null === (Gs = Ks.shopInfo[Ys]) || void 0 === Gs ? void 0 : Gs.items).map(((ss, ws) => Xs(ss, ws)))
            })]
          })
        },
        nw = (0, Ps.jsx)("div", {
          className: Es()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Ks.onBoughtInfo
          }),
          children: (0, Ps.jsx)(pE.b, {
            text: Us.current
          })
        });
      return (0, Ps.jsxs)(HE.b, {
        className: Es()("Menu ShopBody", {
          ShopBodyBedwars: Gw
        }),
        show: ws,
        children: [Gw && Ks.shopInfo[Ys] && (0, Ps.jsx)(qj, {
          shopInfo: Ks.shopInfo,
          selectedCategoryKey: Ys,
          selectCategory: ps,
          buy: Vs,
          canAfford: Ns,
          currencyAmounts: Ks.currencyAmounts,
          awaitingPurchase: Ks.awaitingPurchase,
          message: nw,
          renderCategoryRows: uw,
          manageLobby: cs ? sw : null
        }), 0 !== Object.keys(Ks.shopInfo).length && !ww && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Ps.jsx)(qs, {
              items: qK(Ks.shopInfo).map((ss => {
                var ws;
                return ss === UK ? {
                  id: ss,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ss,
                  title: null !== (ws = Ks.shopInfo[ss].customTitle) && void 0 !== ws ? ws : ss,
                  redDot: Ks.redDotInfo.categoryHasRedDot(ss)
                }
              })),
              link: cs ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: sw
              } : void 0,
              selectedItemId: is ? UK : Ys,
              onClick: ss => {
                ss !== UK ? ps(ss) : is || ps(PK(Ks.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, fE.f)(Ys)
            }), (0, Ps.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Ks.currencyAmounts && Object.keys(Ks.currencyAmounts).map((ss => {
                const Gs = Ks.currencyAmounts[ss];
                return Gs.hidden ? null : (0, Ps.jsx)(kj, {
                  currency: ss,
                  info: Gs,
                  smaller: Os,
                  show: ws
                }, ss)
              }))
            })]
          }), (0, Ps.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [As && (0, Ps.jsx)(bK, {
              show: ws,
              shopInfo: Ks.shopInfo,
              selectedCategoryKey: Ys,
              buy: (ss, ws, Gs) => {
                Vs(ss, ws, Gs)
              },
              canAfford: Ns,
              message: Ks.onBoughtInfo
            }), is && ws && (0, Ps.jsxs)(Ps.Fragment, {
              children: [nw, (0, Ps.jsx)(IK, {
                shopInfo: Ks.shopInfo,
                selectedCategoryKey: Ys,
                selectCategory: ps,
                buy: Vs,
                canAfford: Ns,
                currencyAmounts: Ks.currencyAmounts
              })]
            }), null === ds && !is && (0, Ps.jsxs)(Ps.Fragment, {
              children: [nw, (0, Ps.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Ps.jsx)("div", {
                  className: "ShopItemsInner",
                  children: uw()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Dj(ss) {
      let {
        item: ws,
        cost: Gs,
        currencyAmounts: us
      } = ss;
      const ns = !isNaN(Gs) && 0 !== Gs && (0, AE.i)(us, ws.currency);
      let cs = null;
      return ws.buyButtonText ? cs = ws.buyButtonText : ns ? (cs = Gs, ws.sell && (cs = -1 * Gs), cs = cs.toString()) : 0 === Gs ? cs = "Free" : ws.isRewardedAd && (cs = "Watch ad"), (0, su.H)(cs) || " " === cs ? null : (0, Ps.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [ns && (0, Ps.jsx)("div", {
          style: {
            color: us[ws.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Ps.jsx)(rK, {
            iconName: us[ws.currency].icon
          })
        }), (0, Ps.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Ps.jsx)(pE.b, {
            text: cs
          })
        })]
      })
    }

    function yj(ss) {
      let {
        item: ws,
        currInput: Gs,
        updateInput: ns,
        onSubmit: cs
      } = ss;
      const {
        t: Es
      } = (0, bs.B)(), Ks = (0, us.useRef)(null);
      if ((0, us.useEffect)((() => {
          const ss = Ks.current;
          ss && ss.value !== Gs && document.activeElement !== ss && (ss.value = null !== Gs && void 0 !== Gs ? Gs : "")
        }), [Gs]), !ws.userInput) return null;
      let os = ws.userInput;
      if (gs.featureFlags.sanitizeShopInput && "text" === ws.userInput.type && (os = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === os.type || "number" === os.type) {
        var Zs, Us;
        console.assert(void 0 !== Gs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ws)}`);
        const ss = "text" === os.type && os.wordCharsOnly;
        return (0, Ps.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Ps.jsx)(Fs.c, {
            className: "ShopItemUserInputText",
            placeholderText: Es(os.placeholderText),
            defaultValue: Gs,
            domRef: Ks,
            onValueChange: (ws, Gs) => {
              !0 === ss && (ws = (0, bc.bb)(ws)), Ks.current.value = ws, ns(ws)
            },
            onEnter: cs,
            type: os.type
          }, (null !== (Zs = os.initialValue) && void 0 !== Zs ? Zs : "") + (null !== (Us = os.placeholderText) && void 0 !== Us ? Us : ""))
        })
      }
      if ("dropdown" === os.type) {
        console.assert(void 0 !== Gs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ws)}`);
        const ss = os.autoSubmit;
        return (0, Ps.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Ps.jsx)(kG.b, {
            revealOnOpen: !0,
            options: os.dropdownOptions.map((ss => (0, hE.h)(ss))),
            value: Gs,
            onChange: ws => {
              let {
                value: Gs
              } = ws;
              ns(Gs), ss && cs(Gs)
            }
          })
        })
      }
      return "player" === os.type ? (0, Ps.jsx)(Fj, {
        userInput: os,
        currInput: Gs,
        updateInput: ns
      }) : "color" === os.type ? (0, Ps.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Ps.jsx)("input", {
          type: "color",
          value: Gs,
          onChange: ss => {
            ns(ss.target.value)
          }
        })
      }) : null
    }

    function Fj(ss) {
      let {
        userInput: ws,
        currInput: Gs,
        updateInput: us
      } = ss;
      const ns = (0, MG.f)("players"),
        cs = (0, MG.f)("hiddenPlayerNames"),
        Es = (0, hE.l)(ns.ids, ns.localId, ws);
      return (0, Ps.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Ps.jsx)(kG.b, {
          revealOnOpen: !0,
          options: Es.map((ss => {
            const {
              name: ws
            } = ns.byId[ss];
            return {
              value: ss,
              label: null === ws ? "" : (0, YE.g)(ws, cs)
            }
          })),
          value: Gs,
          onChange: ss => {
            let {
              value: ws
            } = ss;
            us(ws)
          }
        })
      })
    }

    function zj(ss) {
      let {
        ids: ws
      } = ss;
      return ws
    }

    function Oj(ss) {
      let {
        localId: ws
      } = ss;
      return ws
    }
    var Ij = Gs(1935);
    const ej = (0, Gs(1690).f)((ss => ss.PadLobbyShortcuts)),
      Bj = (0, us.lazy)((() => Promise.resolve().then((() => Gs(6538))).then((ss => ({
        default: ss.Lobbyleaderboard
      }))))),
      Hj = (0, us.lazy)((() => Gs.e(295).then((() => Gs(45512))).then((ss => ({
        default: ss.LobbyManageView
      })))));

    function Tj(ss) {
      let {
        show: ws
      } = ss;
      return ws ? (0, Ps.jsx)(hj, {}) : null
    }

    function hj() {
      const ss = (0, NE.b)();
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [(0, Ps.jsx)(ej, {}), (0, Ps.jsxs)(us.Suspense, {
          fallback: (0, Ps.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Ps.jsx)(zs.d, {})
          }),
          children: [ss && (0, Ps.jsx)(Hj, {
            leaderboard: (0, Ps.jsx)(Bj, {})
          }), !ss && (0, Ps.jsx)(Bj, {})]
        })]
      })
    }
    Gs(4272);
    var Sj = Gs(1852),
      tj = Gs(3813),
      Rj = Gs(4306),
      Wj = Gs(1740),
      Vj = Gs(4390),
      Lj = Gs(4308),
      pj = Gs(4548),
      vj = Gs(2946),
      Yj = Gs(4675),
      aj = Gs(2944),
      fj = Gs(6547),
      Nj = Gs(868),
      Xj = Gs(2743);
    const Aj = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var dj = Gs(2850),
      ij = Gs(4662),
      sb = Gs(4684),
      wb = Gs(4642),
      Gb = Gs(1862),
      ub = Gs(5926),
      nb = Gs(5434),
      cb = Gs(5048);

    function Eb(ss) {
      let {
        wearer: ws
      } = ss;
      return (0, Ps.jsx)(cb.c, {
        className: "HyperRankShowcase",
        wearer: ws,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Jb = Gs(4623),
      Kb = Gs(2872);
    const jb = Gs.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function bb() {
      (0, Kb.h)(jb, {
        lowPriority: !1
      })
    }

    function ob() {
      const {
        t: ss
      } = (0, bs.B)(), [ws, Gs] = (0, us.useState)("starting"), ns = (0, us.useRef)(null), cs = (0, IG.e)(), Es = (0, us.useRef)(null), os = (0, us.useCallback)((() => {
        const ss = ns.current;
        null !== ss.error && ss.load();
        const ws = ss.play();
        Es.current = ws, ws.catch((ss => {
          (0, ub.d)("Failed to play Super Rank video", ss), cs.current && Es.current === ws && Gs("failed")
        }))
      }), [cs]);
      return (0, us.useEffect)((() => {
        const ss = ns.current;
        let ws;

        function Gs() {
          clearTimeout(ws), ws = setTimeout(os, 3e3)
        }
        return os(), ss.addEventListener("ended", Gs), () => {
          clearTimeout(ws), ss.removeEventListener("ended", Gs)
        }
      }), [os]), (0, Ps.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Ps.jsx)("video", {
          ref: ns,
          src: `${iw.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: jb,
          muted: !0,
          playsInline: !0,
          controls: "playing" === ws,
          onPlaying: () => {
            Gs("playing")
          },
          onError: () => {
            Gs("failed")
          }
        }), ("failed" === ws || "loading" === ws) && (0, Ps.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Ps.jsx)(Zs.h, {
            ariaLabel: ss("general:play"),
            loading: "loading" === ws,
            onClick: () => {
              Gs("loading"), os()
            },
            touchPressOn: "pointerup",
            children: (0, Ps.jsx)(Ks.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function Zb(ss) {
      let {
        tierId: ws,
        wearer: Gs,
        onBack: us,
        cta: ns,
        recipient: cs,
        afterCta: Ks
      } = ss;
      const {
        t: os
      } = (0, bs.B)(), Us = "hyper" === (0, Xs.j)(ws).look;
      return (0, Ps.jsxs)("div", {
        className: Es()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Us
        }),
        children: [(0, Ps.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Ps.jsx)(Zs.d, {
            className: "StoreDetailBackButton",
            onClick: us,
            padBack: !0,
            children: os("general:back")
          }), (0, Ps.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ps.jsx)(Xs.c, {
              tierId: ws
            })
          }), cs]
        }), (0, Ps.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Us && (0, Ps.jsx)(Eb, {
            wearer: Gs
          }), !Us && (0, Ps.jsx)(ob, {}), (0, Ps.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Us && (0, Ps.jsx)(Jb.d, {}), !Us && (0, Ps.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Ps.jsx)(nb.e, {
                tierId: ws
              })
            }), (0, Ps.jsxs)("div", {
              className: "StoreTileActions",
              children: [ns, Ks]
            })]
          })]
        })]
      })
    }

    function Ub() {
      const {
        t: ss
      } = (0, bs.B)();
      return (0, Ps.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Ps.jsxs)("li", {
          children: [(0, Ps.jsx)(Ks.e, {
            name: "check"
          }), (0, Ps.jsx)(wb.f, {
            text: ss("store:colourfulNames")
          })]
        }), (0, Ps.jsxs)("li", {
          children: [(0, Ps.jsx)(Ks.e, {
            name: "check"
          }), ss("store:perkCapes")]
        }), (0, Ps.jsxs)("li", {
          children: [(0, Ps.jsx)(Ks.e, {
            name: "check"
          }), ss("store:perkNoAdverts")]
        }), (0, Ps.jsxs)("li", {
          children: [(0, Ps.jsx)(Ks.e, {
            name: "check"
          }), ss("store:perkFriends", {
            count: (0, sw.b)(["super"])
          })]
        })]
      })
    }

    function Pb(ss, ws) {
      return 1 === ws ? ss("store:oneDayLeft") : ss("store:daysLeft", {
        days: ws
      })
    }

    function xb(ss) {
      let {
        daysLeft: ws,
        totalDays: Gs,
        urgent: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = Gs > 0 ? Math.min(1, Math.max(.03, ws / Gs)) : 1;
      return (0, Ps.jsxs)("div", {
        className: Es()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: us
        }),
        children: [(0, Ps.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Pb(ns, ws)
        }), (0, Ps.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Ps.jsx)("i", {
            style: {
              width: 100 * cs + "%"
            }
          })
        })]
      })
    }

    function qb(ss) {
      var ws;
      let {
        state: Gs,
        urgent: ns,
        daysLeft: cs,
        totalDays: Ks,
        recipientHasSuperRank: os,
        busy: Zs,
        highlight: Us,
        onOpen: xs,
        onAct: qs,
        onNeedRecipient: ks,
        wearer: Qs,
        live: Ms,
        portrait: ls
      } = ss;
      const {
        t: Cs
      } = (0, bs.B)(), ms = Date.now(), rs = (0, Xs.l)(ms), Ds = "hyper" === rs.look, ys = Ds ? void 0 : bb, Fs = (0, wb.p)(Gs), zs = (0, Xs.p)(ms), {
        days: Os
      } = zs.product, Is = Cs("store:recipientHasSuperRank", {
        giftDays: Os
      }), es = null === (ws = Vw("subscribed" === Gs)) || void 0 === ws ? void 0 : ws.text, Bs = Ds && !Fs && "subscribed" !== Gs && "pending" !== Gs && (0, Zw.subscriptionsSold)() && !(0, gs.isMobileApp)(), [Hs, Ts] = (0, us.useState)(!0);
      return (0, Ps.jsxs)("div", {
        className: Es()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Fs,
          StoreSuperRankTileUrgent: "recharge" === Gs && ns,
          StoreSuperRankTileWithChip: os,
          StoreSuperRankTileGiftReady: "gift" === Gs,
          StoreHyperRankTile: Ds
        }),
        ...(0, wb.n)(Cs(rs.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: ys,
        onFocus: ys,
        onClick: xs,
        children: [Ds && (0, Ps.jsx)(cb.c, {
          className: "StoreHyperRankTileStage",
          wearer: Qs,
          active: Ms,
          turnable: !0
        }), !Ds && (0, Ps.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${rs.artUrl})`
          }
        }), Fs && (0, Ps.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Ps.jsxs)("div", {
          className: "StoreTileContent",
          children: [os && (0, Ps.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: Is,
            children: Is
          }), (0, Ps.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ps.jsx)(Xs.c, {
              tierId: (0, As.f)(ms).id
            })
          }), Fs && (0, Ps.jsx)("div", {
            className: "StoreTilePitch",
            children: Cs("store:giftPitch", {
              days: Os
            })
          }), "recharge" === Gs && (0, Ps.jsx)(xb, {
            daysLeft: cs,
            totalDays: Ks,
            urgent: ns
          }), es && (0, Ps.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Ps.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: es
            })
          }), Ds && (0, Ps.jsx)(Jb.g, {
            portrait: ls
          }), !Ds && (0, Ps.jsx)(Ub, {}), (0, Ps.jsxs)("div", {
            className: "StoreTileActions",
            children: [Bs && (0, Ps.jsx)(pw.c, {
              onOfferedChange: Ts
            }), (0, Gb.d)(zs.product.tierId, ms) && (0, Ps.jsx)(wb.j, {
              state: Gs,
              item: "superRank",
              price: zs.price,
              busy: Zs,
              highlight: Us,
              quiet: Bs && Hs,
              onAct: qs,
              onNeedRecipient: ks
            }), "needsRecipient" === Gs && (0, Ps.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: Cs("store:pickRecipientFirst")
            }), "recharge" === Gs && ns && (0, Ps.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === cs ? Cs("store:endsInOneDay") : Cs("store:endsInDays", {
                days: cs
              })
            })]
          })]
        })]
      })
    }
    var kb = Gs(1848),
      Qb = Gs(1760),
      Mb = Gs(4587);

    function lb() {
      return (0, Ps.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var Cb = Gs(1757),
      mb = Gs(1860),
      gb = Gs(37396),
      rb = Gs(4416);

    function Db(ss) {
      let {
        character: ws,
        drawn: Gs,
        onDrawn: ns
      } = ss;
      const cs = (0, us.useRef)(null),
        Ks = (0, gb.e)(ws);
      return (0, Ps.jsx)("div", {
        className: Es()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Gs
        }),
        children: (0, Ps.jsx)(us.Suspense, {
          fallback: null,
          children: (0, Ps.jsx)(rb.e, {
            ref: cs,
            framing: "store",
            turntableFromYaw: Gs ? Ks.yaw : null,
            onReady: () => {
              var ss, Gs;
              null === (ss = cs.current) || void 0 === ss || ss.setOrbit(Ks), null === (Gs = cs.current) || void 0 === Gs || Gs.setAllCosmetics(mb.d[ws].cosmetics)
            },
            onDrawn: ns
          })
        })
      })
    }
    var yb = Gs(4481),
      Fb = Gs(4484),
      zb = Gs(4491),
      Ob = Gs(4604);
    const Ib = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      eb = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Bb(ss) {
      var ws;
      let {
        tile: Gs,
        seasonPass: ns,
        canGoLive: cs,
        live: os,
        busy: Zs,
        highlight: Us,
        onLiveStart: xs,
        onLiveEnd: qs,
        onOpen: ks,
        onAct: Qs,
        onNeedRecipient: Ms
      } = ss;
      const {
        t: ls
      } = (0, bs.B)(), {
        pack: Cs,
        state: ms
      } = Gs, gs = Sj.d[Cs], rs = (0, Sj.e)(Cs), Ds = (0, dj.m)(Cs), ys = Vj.j[Ds], Fs = eb.has(Ds), {
        tier: zs
      } = gs, Os = (0, zb.f)(Cs), Is = "legendary" === zs || "mythic" === zs || "ultra" === zs, es = (0, us.useRef)(null);
      (0, Cb.b)(es, "epic" === zs || Is || Fs);
      const [Bs, Hs] = (0, us.useState)(!1);
      return !os && Bs && Hs(!1), (0, Ps.jsxs)("div", {
        ref: es,
        className: Es()("StoreCharacterCard", Ib[zs], {
          StoreCharacterCardOwned: "owned" === ms || "recipientOwns" === ms,
          StoreCharacterCardGift: (0, wb.p)(ms),
          StoreCharacterCardItem: void 0 === rs
        }),
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || !cs || os || void 0 === rs || xs()
        },
        onPointerLeave: qs,
        children: [(0, Ps.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: ys && (0, Ps.jsx)(ys, {
            simple: !0
          })
        }), Is && (0, Ps.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Ps.jsxs)(Vs.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, kb.d)({
            kind: "pack",
            pack: Cs
          }, Date.now()),
          "data-store-item": Cs,
          onClick: ss => {
            (0, Qb.d)(ss) && (ss.preventDefault(), ks())
          },
          children: [(0, Ps.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Ps.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Ps.jsx)("div", {
              className: Es()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Bs
              }),
              style: {
                backgroundImage: `url(${(0,dj.y)(Cs)})`
              }
            }), os && void 0 !== rs && (0, Ps.jsx)(Db, {
              character: rs,
              drawn: Bs,
              onDrawn: () => {
                Hs(!0)
              }
            })]
          }), (0, Ps.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (ws = gs.displayName) && void 0 !== ws ? ws : Cs
          }), (0, Ps.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Ps.jsx)(yb.d, {
              tier: zs
            }), Os && (0, Ps.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Ps.jsx)(Ks.e, {
                name: "film"
              }), ls("packPerks:badgeAnimated")]
            }), null !== ns && (0, Mb.M)(ns, Cs) && (0, Ps.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: ls("store:inBlockPass", {
                emoji: ns.emoji
              })
            })]
          })]
        }), (0, Ps.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Fs && (0, Ps.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Ps.jsx)(lb, {})
        }), (0, Ps.jsx)(Fb.b, {
          pack: Cs,
          iconOnly: !0,
          className: Es()({
            PackAnimatedBadgeBelowOwned: "owned" === ms
          })
        }), "owned" === ms && (0, Ps.jsx)("span", {
          className: "StoreCharacterOwned",
          title: ls("general:owned"),
          "aria-label": ls("general:owned"),
          children: (0, Ps.jsx)(Ks.e, {
            name: "check"
          })
        }), (0, Ps.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Ps.jsx)(wb.j, {
            state: ms,
            item: Cs,
            price: (0, tj.e)(Cs),
            busy: Zs,
            highlight: Us,
            onAct: Qs,
            onNeedRecipient: Ms
          })
        })]
      })
    }

    function Hb(ss) {
      let {
        tiles: ws,
        busy: Gs,
        highlightItem: ns,
        onOpen: cs,
        onAct: Es,
        onNeedRecipient: Ks,
        livePack: bs,
        setLivePack: os
      } = ss;
      const [Zs] = (0, us.useState)(Xj.h), Us = (0, Ob.e)();
      return (0, Ps.jsx)("div", {
        className: "StoreCharacterGrid",
        children: ws.map((ss => (0, Ps.jsx)(Bb, {
          tile: ss,
          seasonPass: Us,
          canGoLive: !Zs,
          live: bs === ss.pack,
          busy: Gs,
          highlight: ns === ss.pack,
          onLiveStart: () => {
            os(ss.pack)
          },
          onLiveEnd: () => {
            os((ws => ws === ss.pack ? null : ws))
          },
          onOpen: () => {
            cs(ss.pack)
          },
          onAct: () => {
            Es(ss.pack)
          },
          onNeedRecipient: Ks
        }, ss.pack)))
      })
    }
    var Tb = Gs(37412);

    function hb(ss) {
      let {
        title: ws
      } = ss;
      return (0, Ps.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Ps.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ws
        })
      })
    }

    function Sb(ss) {
      let {
        mountAtOnce: ws,
        children: Gs
      } = ss;
      const ns = (0, us.useRef)(null),
        [cs, Es] = (0, us.useState)(ws),
        Ks = (0, Tb.c)();
      return (0, us.useLayoutEffect)((() => {
        const ss = ns.current;
        ss && ss.getBoundingClientRect().top < ss.parentElement.getBoundingClientRect().bottom && Es(!0)
      }), []), cs || Ks ? (0, Ps.jsx)(Ps.Fragment, {
        children: Gs
      }) : (0, Ps.jsx)("div", {
        ref: ns
      })
    }

    function tb(ss) {
      let {
        layout: ws,
        mountAtOnce: Gs,
        bundleGift: ns,
        superRankTotalDays: cs,
        busy: Es,
        highlightItem: Ks,
        onOpen: os,
        onAct: Zs,
        onNeedRecipient: Us,
        dailyDropTile: xs,
        dealBanner: qs,
        rankWearer: ks,
        portrait: Qs
      } = ss;
      const {
        t: Ms
      } = (0, bs.B)(), ls = ws.packs.filter((ss => void 0 === (0, Sj.e)(ss.pack) && !(0, Sj.g)(ss.pack))), Cs = ws.packs.filter((ss => void 0 !== (0, Sj.e)(ss.pack))), ms = ws.packs.filter((ss => (0, Sj.g)(ss.pack))), [gs, rs] = (0, us.useState)(null), Ds = null === gs;
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [(0, Ps.jsx)(Tw.b, {
          className: "StoreSuperGems",
          gift: ns,
          highlightSku: Ks,
          leadingTile: xs,
          afterLeadingTile: qs
        }), null !== ws.superRank && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(hb, {
            title: Ms("store:rank")
          }), (0, Ps.jsx)(qb, {
            state: ws.superRank.state,
            urgent: ws.superRank.urgent,
            daysLeft: ws.superRankDaysLeft,
            totalDays: cs,
            recipientHasSuperRank: ws.recipientHasSuperRank,
            wearer: ks,
            live: Ds,
            portrait: Qs,
            busy: Es,
            highlight: "superRank" === Ks,
            onOpen: () => {
              os("superRank")
            },
            onAct: () => {
              Zs("superRank")
            },
            onNeedRecipient: Us
          })]
        }), (0, Ps.jsxs)(Sb, {
          mountAtOnce: Gs,
          children: [ls.length > 0 && (0, Ps.jsxs)(Ps.Fragment, {
            children: [(0, Ps.jsx)(hb, {
              title: Ms("store:bundles")
            }), (0, Ps.jsx)("div", {
              className: "StorePackGrid",
              children: ls.map((ss => (0, Ps.jsx)(wb.b, {
                pack: ss.pack,
                state: ss.state,
                busy: Es,
                onOpen: () => {
                  os(ss.pack)
                },
                onAct: () => {
                  Zs(ss.pack)
                },
                onNeedRecipient: Us
              }, ss.pack)))
            })]
          }), (0, Ps.jsxs)(Sb, {
            mountAtOnce: Gs,
            children: [(0, Ps.jsx)(hb, {
              title: Ms("store:characters")
            }), (0, Ps.jsx)(Hb, {
              tiles: Cs,
              busy: Es,
              highlightItem: Ks,
              onOpen: os,
              onAct: Zs,
              onNeedRecipient: Us,
              livePack: gs,
              setLivePack: rs
            }), ms.length > 0 && (0, Ps.jsxs)(Ps.Fragment, {
              children: [(0, Ps.jsx)(hb, {
                title: Ms("store:premiumItems")
              }), (0, Ps.jsx)(Hb, {
                tiles: ms,
                busy: Es,
                highlightItem: Ks,
                onOpen: os,
                onAct: Zs,
                onNeedRecipient: Us,
                livePack: gs,
                setLivePack: rs
              })]
            })]
          })]
        })]
      })
    }

    function Rb(ss) {
      let {
        giftName: ws,
        onChooseRecipient: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return ws ? (0, Ps.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: us("store:giftFor", {
          name: ws
        }),
        children: [vj.b, " ", us("store:giftFor", {
          name: ws
        })]
      }) : (0, Ps.jsxs)("div", {
        ...(0, Zs.lb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Gs,
        children: [vj.b, " ", us("store:chooseRecipient")]
      })
    }

    function Wb(ss) {
      return (0, As.c)(Date.now()) ? (0, Ps.jsx)(Lb, {
        ...ss
      }) : (0, Ps.jsx)(Vb, {
        ...ss
      })
    }

    function Vb(ss) {
      let {
        state: ws,
        wearer: Gs,
        mode: us,
        giftName: ns,
        busy: cs,
        highlight: Es,
        purchaseError: Ks,
        onBack: os,
        onChooseRecipient: Zs,
        onAct: Us
      } = ss;
      const {
        t: xs
      } = (0, bs.B)(), qs = Vw("gift" !== us);
      return (0, Ps.jsx)(Zb, {
        tierId: Ns.p.id,
        wearer: Gs,
        onBack: os,
        recipient: "gift" === us && (0, Ps.jsx)(Rb, {
          giftName: ns,
          onChooseRecipient: Zs
        }),
        cta: (0, Ps.jsx)(wb.j, {
          state: ws,
          item: "superRank",
          price: (0, Xs.p)(Date.now()).price,
          busy: cs,
          highlight: Es,
          onAct: Us,
          onNeedRecipient: Zs
        }),
        afterCta: (0, Ps.jsxs)(Ps.Fragment, {
          children: [qs && (0, Ps.jsx)("span", {
            className: "StoreTileNote",
            children: qs.text
          }), (null === qs || void 0 === qs ? void 0 : qs.manageUrl) && (0, Ps.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: qs.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ss => {
              (0, yw.e)(ss, qs.manageUrl)
            },
            children: xs("payments:manageSubscription")
          }), Ks && (0, Ps.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: xs(Ks)
          })]
        })
      })
    }

    function Lb(ss) {
      let {
        state: ws,
        daysLeft: Gs,
        wearer: ns,
        mode: cs,
        giftName: Es,
        busy: Ks,
        highlight: os,
        purchaseError: Zs,
        onBack: Us,
        onChooseRecipient: xs,
        onAct: qs
      } = ss;
      const {
        t: ks
      } = (0, bs.B)(), Qs = Date.now(), Ms = "gift" !== cs, ls = Ms && "subscribed" === ws, Cs = Ms && !ls && "pending" !== ws && (0, Zw.subscriptionsSold)(), [ms, gs] = (0, us.useState)(!0);
      return (0, Ps.jsx)(Zb, {
        tierId: Ns.e.id,
        wearer: ns,
        onBack: Us,
        recipient: !Ms && (0, Ps.jsx)(Rb, {
          giftName: Es,
          onChooseRecipient: xs
        }),
        cta: (0, Ps.jsxs)(Ps.Fragment, {
          children: ["recharge" === ws && Gs > 0 && (0, Ps.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Pb(ks, Gs)
          }), Cs && (0, Ps.jsx)(pw.c, {
            onOfferedChange: gs
          }), Ms && (0, Ps.jsx)(Sw, {
            showing: !0
          }), !ls && (0, Gb.d)(Ns.e.id, Qs) && (0, Ps.jsx)(wb.j, {
            state: ws,
            item: "superRank",
            price: (0, Xs.p)(Qs).price,
            busy: Ks,
            highlight: os,
            quiet: Cs && ms,
            onAct: qs,
            onNeedRecipient: xs
          })]
        }),
        afterCta: Zs && (0, Ps.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ks(Zs)
        })
      })
    }
    var pb = Gs(4402);
    var vb = Gs(4181);

    function Yb(ss) {
      let {
        state: ws,
        view: Gs,
        claiming: ns,
        onOpen: cs
      } = ss;
      const {
        t: Ks
      } = (0, bs.B)(), Us = (0, us.useRef)(null), xs = "ready" === Gs.kind;
      return (0, Cb.b)(Us, xs), (0, Ps.jsxs)("div", {
        ref: Us,
        className: Es()("DailyDropTile", {
          DailyDropTileReady: xs
        }),
        children: [xs && (0, Ps.jsx)(os.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Ps.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Ks("dailyDrop:name")
        }), (0, Ps.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Ps.jsx)(vb.d, {
            className: "DailyDropTileBlock"
          }), (0, Ps.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Ps.jsx)("span", {
              children: Ks("dailyDrop:basicItems")
            }), " ", (0, Ps.jsx)("span", {
              children: Ks("dailyDrop:collected", {
                count: ws.collected.length,
                total: ws.total
              })
            })]
          })]
        }), "ready" === Gs.kind && (0, Ps.jsx)(Zs.q, {
          className: "DailyDropTileOpen",
          onClick: cs,
          loading: ns,
          children: Ks("dailyDrop:open")
        }), "waiting" === Gs.kind && (0, Ps.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Ks("dailyDrop:nextIn", {
            count: Gs.hours
          })
        })]
      })
    }
    var ab = Gs(2930),
      fb = Gs(2608);
    const Nb = Math.PI / 180;

    function Xb(ss) {
      return ss / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Ab(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const us = (ss / (2 * Math.PI / Gs) % Gs + Gs) % Gs;
      let ns = null,
        cs = 1 / 0;
      for (let Es = 0; Es < Gs; Es++) {
        if (!ws[Es]) continue;
        const ss = Math.abs(Es - us),
          Ks = Math.min(ss, Gs - ss);
        Ks < cs && (ns = Es, cs = Ks)
      }
      return ns
    }

    function db(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const us = Ab(ss, ws, Gs);
      if (null === us) return ss;
      const ns = Xb(us, Gs) - ss;
      return ss + ns - 2 * Math.PI * Math.round(ns / (2 * Math.PI))
    }
    const ib = 32;

    function so(ss) {
      if (0 === ss.width || 0 === ss.height) return !0;
      const ws = document.createElement("canvas");
      ws.width = ib, ws.height = ib;
      const Gs = ws.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Gs) return !0;
      Gs.drawImage(ss, 0, 0, ib, ib);
      const {
        data: us
      } = Gs.getImageData(0, 0, ib, ib);
      for (let ns = 3; ns < us.length; ns += 4)
        if (us[ns] > 0) return !1;
      return !0
    }

    function wo(ss) {
      ss.width = 0, ss.height = 0
    }

    function Go() {
      return "hidden" === document.visibilityState
    }
    async function uo(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Go() ? new Promise((ss => {
          const ws = () => {
            Go() || (document.removeEventListener("visibilitychange", ws), ss())
          };
          document.addEventListener("visibilitychange", ws)
        })) : Promise.resolve());
        const Gs = Math.min(ws(), 1e3);
        if (Gs <= 0) return null;
        const us = await ss.captureFrame(Gs);
        if (null !== us || !Go()) return null !== us && so(us) ? (wo(us), null) : us
      }
    }
    async function no(ss, ws) {
      const Gs = performance.now();
      let us = 0,
        ns = Go() ? Gs : null;
      const cs = () => {
          Go() ? ns ??= performance.now() : null !== ns && (us += performance.now() - ns, ns = null)
        },
        Es = () => {
          const ss = performance.now();
          return 3e3 - (ss - Gs - us - (null === ns ? 0 : ss - ns))
        };
      document.addEventListener("visibilitychange", cs);
      try {
        let Gs = await uo(ss);
        for (; null === Gs && ws() && Es() > 0;) Gs = await uo(ss, Es);
        return Gs
      } finally {
        document.removeEventListener("visibilitychange", cs)
      }
    }
    var co = Gs(3841);

    function Eo(ss) {
      let {
        cosmetics: ws
      } = ss;
      return (0, Ps.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Ps.jsx)(co.e, {
          cosmetics: ws
        })
      })
    }

    function Jo(ss) {
      let {
        worn: ws,
        au: Gs,
        fu: ns,
        prompting: cs,
        className: os
      } = ss;
      const {
        t: Zs
      } = (0, bs.B)(), Us = (0, us.useRef)(null), [xs, qs] = (0, us.useState)(null), [ks, Qs] = (0, us.useState)(!1), [Ms, ls] = (0, us.useState)(!1), Cs = (0, us.useRef)([]), ms = (0, us.useRef)(null), gs = (0, us.useRef)(0), rs = (0, us.useRef)(null), Ds = (0, us.useRef)(!0), ys = (0, us.useCallback)((() => {
        const ss = ms.current,
          ws = Cs.current,
          Gs = Ab(gs.current, ws),
          us = null === Gs ? null : ws[Gs],
          ns = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
        ss && us && ns && (ss.width === us.width && ss.height === us.height || (ss.width = us.width, ss.height = us.height), ns.clearRect(0, 0, ss.width, ss.height), ns.drawImage(us, 0, 0))
      }), []);
      async function Fs(ss, ws) {
        const Gs = performance.now(),
          us = () => Us.current === ss;
        let ns = 0;
        for (const cs of function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const ws = [],
              Gs = new Set;
            for (let us = ss / 2; us >= 1 && Number.isInteger(us); us /= 2)
              for (let ns = 0; ns < ss; ns += us) Gs.has(ns) || (Gs.add(ns), ws.push(ns));
            for (let us = 0; us < ss; us++) Gs.has(us) || ws.push(us);
            return ws
          }()) {
          if (!us()) break;
          ss.turnCamera(Xb(cs));
          const Gs = 0 === cs ? await no(ws, us) : await uo(ws);
          if (!us()) {
            null !== Gs && wo(Gs);
            break
          }
          if (null !== Gs) Cs.current[cs] = Gs, ns++, 0 === cs && qs("stills");
          else if (0 === cs) break
        }
        ns > 0 && console.info(`Lucky Skin Block's Before: ${ns} stills in ${Math.round(performance.now()-Gs)} ms`)
      }

      function Os(ss) {
        var ws, Gs;
        (null === (ws = rs.current) || void 0 === ws ? void 0 : ws.pointerId) === ss.pointerId && (rs.current = null, Ds.current || (gs.current = db(gs.current, Cs.current), ys(), null === (Gs = Us.current) || void 0 === Gs || Gs.turnCamera(gs.current)))
      }(0, us.useEffect)((() => {
        "stills" === xs && ys()
      }), [xs, ys]), (0, us.useEffect)((() => () => {
        for (const ss of Cs.current) ss && wo(ss);
        Cs.current = []
      }), []);
      const Is = cs && !Ms,
        es = Is ? {
          onPointerDown: ss => {
            null === rs.current && (ss.currentTarget.setPointerCapture(ss.pointerId), rs.current = {
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startTurn: gs.current
            })
          },
          onPointerMove: ss => {
            const ws = rs.current;
            var Gs;
            null !== ws && ws.pointerId === ss.pointerId && (gs.current = ws.startTurn - (ss.clientX - ws.startX) * Nb, ys(), Ds.current || null === (Gs = Us.current) || void 0 === Gs || Gs.turnCamera(gs.current))
          },
          onPointerUp: Os,
          onPointerCancel: Os
        } : {};
      return (0, Ps.jsxs)("div", {
        className: Es()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Is
        }, os),
        children: [(0, Ps.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Ps.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...es,
            children: ["stills" === xs && (0, Ps.jsx)("canvas", {
              ref: ms,
              className: "DailyDropRevealBeforeStill"
            }), "head" === xs && (0, Ps.jsx)(Eo, {
              cosmetics: ws
            }), null === xs && (0, Ps.jsx)(zs.d, {})]
          }), (0, Ps.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Zs("dailyDrop:before")
          })]
        }), (0, Ps.jsx)(Ks.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Ps.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Ps.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Ps.jsx)("div", {
              className: Es()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: ks
              }),
              children: (0, Ps.jsx)(us.Suspense, {
                fallback: null,
                children: (0, Ps.jsx)(rb.e, {
                  onNoWebGl: () => {
                    qs("head"), ls(!0)
                  },
                  ref: Us,
                  onReady: () => {
                    var ss, Gs;
                    null === (ss = Us.current) || void 0 === ss || ss.resetCamera(), null === (Gs = Us.current) || void 0 === Gs || Gs.setAllCosmetics(ws)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ss = Us.current;
                        if (!ss) return;
                        const ws = ss.getDevTools();
                        try {
                          ws && await Fs(ss, ws)
                        } catch (cs) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", cs)
                        } finally {
                          Ds.current = !1
                        }
                        if (Us.current !== ss) return;
                        Cs.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, HG.v)("daily_drop.before_head", "no_front_still"), qs("head")), null === rs.current && (gs.current = db(gs.current, Cs.current)), ss.turnCamera(gs.current), ys(), ss.updateCosmetic(Gs, ns);
                        const us = new Promise((ss => {
                          setTimeout(ss, 1e4)
                        }));
                        await Promise.race([ss.ensureReadyForCapture(Gs), us]).catch((ss => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ss)
                        })), Us.current === ss && Qs(!0)
                      }()
                    }))
                  }
                })
              })
            }), Ms && (oJ.H.includes(Gs) ? (0, Ps.jsx)(Eo, {
              cosmetics: {
                ...ws,
                [Gs]: ns
              }
            }) : (0, Ps.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,ab.n)(Gs,ns).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !ks && !Ms && (0, Ps.jsx)(zs.d, {}), (0, Ps.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...es
            })]
          }), (0, Ps.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Zs("dailyDrop:after")
          })]
        })]
      })
    }
    const Ko = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      jo = {
        opening: 900,
        shrinking: 700
      };

    function bo(ss) {
      let {
        drop: ws,
        onClose: Gs
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), {
        userContext: cs
      } = (0, ls.d)(), {
        state: os,
        view: Us
      } = (0, HG.B)(), [xs, qs] = (0, us.useState)("closed"), [ks] = (0, us.useState)((() => ({
        ...cs.getPlayerCosmetics()
      }))), [Qs] = (0, us.useState)((() => (0, HG.k)(ws, ks))), [Ms, Cs] = (0, us.useState)(!1), [ms, gs] = (0, us.useState)(!1), [rs] = (0, us.useState)((() => null === os ? Promise.resolve(null) : RG(os))), [Ds, ys] = (0, us.useState)(null), Fs = (0, IG.e)(), {
        gameState: zs
      } = (0, Is.t)(["gameState"]);
      async function Os() {
        const ss = await rs;
        Fs.current && (null === ss ? (Gs(), async function(ss) {
          let ws = null;
          try {
            const Gs = await tG();
            null === ss || ss.remindersOn || null !== SG.f.getItem(Gs) || (ws = Gs)
          } catch (us) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", us)
          }
          if (null === ws) return void await (0, TG.l)("dailyDrop");
          const Gs = ws;
          await (0, TG.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              SG.f.setItem(Gs, !0), VG(null)
            }
          })
        }(os)) : ((0, TG.g)(), ys(ss), qs("remind")))
      }

      function es(ss) {
        null !== Ds && function(ss, ws) {
          SG.f.setItem(ss.askedKey, !0), (0, OG.j)(), (0, HG.v)("daily_drop.remind", ws ? "yes" : "no"), ws && VG(ss.requester)
        }(Ds, ss), Gs()
      }(0, us.useEffect)((() => {
        (0, HG.v)("daily_drop.reveal_step", xs)
      }), [xs]), (0, us.useEffect)((() => {
        const ss = jo[xs];
        if (void 0 === ss) return;
        const ws = setTimeout((() => {
          qs(Ko[xs])
        }), ss);
        return () => {
          clearTimeout(ws)
        }
      }), [xs]);
      const Bs = ns(`dailyDrop:kind_${Qs.au}`),
        Hs = os && ns("dailyDrop:collected", {
          count: os.collected.length,
          total: os.total
        }),
        Ts = "revealed" === xs || "shrinking" === xs,
        hs = "equip" !== xs && "remind" !== xs;
      return (0, Ps.jsx)(BE.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === xs ? () => {
          es(!1)
        } : Gs,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Ps.jsxs)("div", {
          className: Es()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === xs,
            DailyDropRevealShrinking: "shrinking" === xs,
            DailyDropRevealFiguresShown: "shrinking" === xs || "equip" === xs || "remind" === xs
          }),
          children: [(0, Ps.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Ps.jsx)(Jo, {
              className: "DailyDropRevealStageFigures",
              worn: ks,
              au: Qs.au,
              fu: Qs.fu,
              prompting: !hs
            }), ("closed" === xs || "opening" === xs) && (0, Ps.jsx)(vb.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === xs
            }), Ts && (0, Ps.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Ps.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,ab.n)(Qs.au,Qs.fu).previewTex}.png`,
                alt: Bs,
                draggable: !1
              })
            })]
          }), hs && (0, Ps.jsxs)(Ps.Fragment, {
            children: [(0, Ps.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Ps.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Ts ? Bs : ns("dailyDrop:name")
              }), "closed" === xs && (0, Ps.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ns("dailyDrop:tapToOpen")
              }), "revealed" === xs && (0, Ps.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ns("dailyDrop:tapToContinue")
              })]
            }), (0, Ps.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": ns("closed" === xs ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                qs(Ko[xs])
              }
            })]
          }), "equip" === xs && (0, Ps.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ps.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Bs
            }), (0, Ps.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ns("dailyDrop:equipQuestion")
            }), (0, Ps.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ps.jsx)(Zs.h, {
                className: "DailyDropRevealButton",
                disabled: Ms,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, HG.v)("daily_drop.not_now", ws), Os()
                },
                children: ns("dailyDrop:notNow")
              }), (0, Ps.jsx)(Zs.h, {
                className: "DailyDropRevealButton",
                loading: Ms,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, HG.v)("daily_drop.equip", ws), Cs(!0), gs(!1);
                    try {
                      await (0, HG.h)(cs, Qs.au, Qs.fu)
                    } catch (ss) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ss), Cs(!1), void gs(!0)
                    }
                    await Os()
                  }()
                },
                children: ns("dailyDrop:equip")
              })]
            }), ms && (0, Ps.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: ns("dailyDrop:equipFailed")
            }), !(0, Is.i)(zs) && (0, Ps.jsxs)(fb.c, {
              disabled: Ms,
              onClick: () => {
                var ss;
                (0, HG.v)("daily_drop.customise", ws), ss = Qs.au, wu.j.bo(DE, ss), Is.e.set({
                  openEverythingMenuName: wG.u.CUSTOMISATION
                }), Gs()
              },
              children: [ns("dailyDrop:customise"), " ", (0, Ps.jsx)(Ks.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Hs && (0, Ps.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Hs, "waiting" === (null === Us || void 0 === Us ? void 0 : Us.kind) && ` \xb7 ${ns("dailyDrop:nextInInline",{count:Us.hours})}`]
            })]
          }), "remind" === xs && (0, Ps.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ps.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ns("dailyDrop:remindTitle")
            }), (0, Ps.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ns("dailyDrop:remindSubtitle")
            }), (0, Ps.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ps.jsx)(Zs.h, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  es(!1)
                },
                children: ns("dailyDrop:remindNo")
              }), (0, Ps.jsx)(Zs.q, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  es(!0)
                },
                children: ns("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function oo() {
      const ss = null !== Zc.appBridge.appHello && null === (0, Zw.appHelloStore)(),
        [ws, Gs] = (0, us.useState)((() => ss && !0 === (0, mc.h)(Cc.C)));
      return (0, us.useEffect)((() => {
        if (!ss) return;
        let ws = !0;
        return (0, mc.m)(Cc.C).then((ss => {
          ws && null !== ss && Gs(ss)
        })), () => {
          ws = !1
        }
      }), [ss]), ss && ws
    }

    function Zo() {
      const {
        t: ss
      } = (0, bs.B)();
      return oo() ? (0, Ps.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ss("dailyDrop:updateAppToBuy")
      }) : null
    }

    function Uo(ss, ws) {
      const {
        t: Gs
      } = (0, bs.B)(), ns = function(ss, ws) {
        const {
          state: Gs,
          view: ns
        } = (0, HG.B)(), [cs, Es] = (0, us.useState)(!1), [Ks, bs] = (0, us.useState)(!1), [os, Zs] = (0, us.useState)(null), Us = (0, us.useRef)(null), Ps = (0, us.useRef)(!1), xs = ws && "ready" === (null === ns || void 0 === ns ? void 0 : ns.kind);
        (0, us.useEffect)((() => {
          ss ? xs && !Ps.current && (Ps.current = !0, (0, HG.v)("daily_drop.shown", "tile")) : Ps.current = !1
        }), [ss, xs]), (0, us.useEffect)((() => {
          ss || (Ms(), bs(!1))
        }), [ss]);
        const qs = ss && null === os && !(0, HG.s)(ns);
        (0, us.useEffect)((() => {
          qs && Is.e.set({
            openEverythingMenuName: wG.u.CUSTOMISATION
          })
        }), [qs]);
        const ks = (0, us.useRef)(!1),
          Qs = (0, us.useRef)(ss);

        function Ms() {
          null !== Us.current && (Us.current = null, Zs(null))
        }
        return Qs.current = ss, {
          state: Gs,
          view: ns,
          claiming: cs,
          claimFailed: Ks,
          reveal: os,
          open: async function() {
            if (!ks.current) {
              ks.current = !0, Es(!0), bs(!1);
              try {
                const {
                  state: ss,
                  drop: ws
                } = await (0, HG.e)();
                if (null === ss || null === ws) return;
                if (!Qs.current) return;
                (0, HG.v)("daily_drop.open", ws), Us.current = {
                  state: ss,
                  drop: ws
                }, Zs(Us.current)
              } catch (ss) {
                console.error("Failed to claim the Lucky Skin Block", ss), Qs.current && bs(!0)
              } finally {
                ks.current = !1, Es(!1)
              }
            }
          },
          closeReveal: Ms
        }
      }(ss, ws);
      return {
        shown: (0, HG.s)(ns.view) || null !== ns.reveal,
        tile: ns.state && ns.view && (0, Ps.jsx)(Yb, {
          state: ns.state,
          view: ns.view,
          claiming: ns.claiming,
          onOpen: ns.open
        }),
        claimFailed: ns.claimFailed && (0, Ps.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Gs("dailyDrop:claimFailed")
        }),
        reveal: ns.reveal && (0, Ps.jsx)(bo, {
          drop: ns.reveal.drop,
          onClose: ns.closeReveal
        })
      }
    }

    function Po(ss) {
      let {
        show: ws
      } = ss;
      const Gs = Uo(ws, ws);
      return (0, tw.B)(ws && Gs.shown, (0, tw.F)(), (ss => {
        (0, HG.v)("daily_drop.store_only_open", ss)
      })), ws && Gs.shown ? (0, Ps.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [Gs.claimFailed, Gs.tile && (0, Ps.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [Gs.tile, (0, Ps.jsx)(Zo, {})]
        }), Gs.reveal]
      }) : null
    }
    var xo = Gs(4191),
      qo = Gs(4532),
      ko = Gs(37416),
      Qo = Gs(37431);

    function Mo(ss) {
      let {
        view: ws,
        highlight: Gs,
        scrollSignal: ns,
        onScrolledIntoView: cs
      } = ss;
      const {
        t: Es
      } = (0, bs.B)(), {
        purchaseUnderWay: Ks,
        notice: os,
        needsLogin: Zs,
        buyPack: Us
      } = (0, Qo.e)("banner");
      (0, xo.X)(ws.arm, "banner");
      const xs = (0, us.useRef)(null);
      return (0, us.useEffect)((() => {
        var ss;
        ns > 0 && (null === (ss = xs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }), cs())
      }), [ns]), (0, Ps.jsxs)("div", {
        ref: xs,
        className: "NewPlayerDealBanner",
        children: [(0, Ps.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Ps.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Es("newPlayerDeal:title")
          }), (0, Ps.jsx)(ko.e, {
            endsAt: ws.endsAt
          })]
        }), (0, Ps.jsx)(ko.h, {
          view: ws,
          needsLogin: Zs,
          busy: Ks,
          highlight: Gs,
          onBuy: ss => {
            Us(ws, ss)
          }
        }), (0, Ps.jsx)(qo.f, {
          notice: os,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    Gs(37422);
    var Co = Gs(3850),
      mo = Gs(4198);

    function go(ss) {
      let {
        wallet: ws,
        close: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return (0, Ps.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Ps.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Ps.jsx)("span", {
            children: us("newPlayerDeal:giftable")
          }), (0, Ps.jsx)(Co.d, {
            amount: (0, nw.getGiftableBalance)(ws)
          }), (0, Ps.jsx)("span", {
            children: us("newPlayerDeal:ungiftable")
          }), (0, Ps.jsx)(Co.d, {
            amount: ws.ungiftable
          })]
        }), (0, Ps.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: us("newPlayerDeal:ungiftableWhy")
        }), (0, Ps.jsx)(Zs.q, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Gs,
          children: us("general:ok")
        })]
      })
    }

    function ro(ss) {
      uw.NotificationProvider.showCustomPopup({
        body: ws => (0, Ps.jsx)(go, {
          wallet: ss,
          close: ws
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Do = {
      kind: "board"
    };
    let yo = !1;
    (0, tw.v)(Ow.prefetchBillingOfferings);
    const Fo = (0, us.memo)((function(ss) {
      var ws;
      let {
        show: ns
      } = ss;
      const {
        t: cs
      } = (0, bs.B)(), {
        userContext: Ks
      } = (0, ls.d)(), os = (0, Zw.usePurchasesAllowed)(), Zs = Ks !== hs.NULL_USER_CONTEXT, Us = (0, Yj.j)(Ks, ns), [xs, qs] = (0, ms.e)(), {
        page: ks,
        urlMode: Qs,
        goTo: Ms
      } = (0, aj.d)(), Cs = function(ss) {
        return "superRank" === ss.kind ? "superRank" : "pack" === ss.kind ? ss.pack : null
      }(ks), {
        openEverythingMenuName: gs,
        gameState: rs
      } = (0, Is.t)(["openEverythingMenuName", "gameState"]), Ds = null !== gs, ys = "landingPage" === rs;
      ! function(ss, ws) {
        const [ns] = (0, us.useState)(Xj.h), [cs, Es] = (0, us.useState)(!1);
        ns && ws && !cs && Es(!0);
        const Ks = (0, zn.E)(),
          bs = ns && cs && ss && !Ks;
        (0, us.useEffect)((() => {
          if (!bs) return;
          let ss = null,
            ws = null,
            us = null;
          const ns = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, qw.getBillingClient)().purchaseUnderWay,
            cs = () => {
              var Gs;
              null === (Gs = us) || void 0 === Gs || Gs(), us = null, null !== ss && (clearTimeout(ss), ss = null), null !== ws && (clearTimeout(ws), ws = null)
            },
            Es = () => {
              (0, fj.q)(!1), (0, fj.n)(!1), cs(), ss = setTimeout((() => {
                ss = null, us = (0, Nj.e)((() => {
                  us = null, ns() ? Es() : ((0, fj.q)(!0), ws = setTimeout((() => {
                    ws = null, us = (0, Nj.e)((() => {
                      us = null, ns() ? Es() : (0, fj.n)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => Gs(6538))).then((ss => {
                    ss.startBackgroundGameSetup()
                  }), (ss => {
                    console.warn("Background game setup: its chunk failed to load", ss)
                  })))
                }))
              }), 2e3)
            };
          for (const Gs of Aj) window.addEventListener(Gs, Es, {
            capture: !0,
            passive: !0
          });
          return Es(), () => {
            for (const ss of Aj) window.removeEventListener(ss, Es, {
              capture: !0
            });
            cs(), (0, fj.q)(!1), (0, fj.n)(!1)
          }
        }), [bs])
      }(ns && Ds && ys, "pack" === ks.kind), (0, ow.l)(ns), (0, us.useEffect)((() => {
        Ds && (0, Ow.prefetchBillingOfferings)()
      }), [Ds]), (0, us.useEffect)((() => {
        Ds && !ns && ys && (0, dj.z)()
      }), [Ds, ns, ys]);
      const [Fs, zs] = (0, us.useState)(0), [Os, es] = (0, us.useState)(null), [Bs, Hs] = (0, us.useState)(null), [Ts, Ss] = (0, us.useState)(null), [ts, Rs] = (0, us.useState)(null), [Vs, Ls] = (0, us.useState)(0), ps = (0, us.useRef)(null), vs = (0, us.useRef)(null), Ys = (0, us.useRef)(null), as = (0, us.useRef)(null), fs = (0, us.useRef)(!1), Ns = (0, tw.F)(), As = (0, us.useRef)(0);

      function ds() {
        zs((ss => ss + 1))
      }(0, us.useEffect)((() => {
        if (ns) {
          if (yo = !0, (0, tw.l)(), Ns && Ns.seq !== As.current) {
            var ss;
            As.current = Ns.seq, "loginResume" !== Ns.source && (0, tw.z)();
            const ws = (0, tw.c)(Ns);
            Qs || Ms(ws), Rs(null !== (ss = Ns.highlight) && void 0 !== ss ? ss : null);
            const Gs = "newPlayerDeal" === Ns.source || "loginResume" === Ns.source && void 0 !== Ns.highlight && (0, xo.d)(Ks).includes(Ns.highlight);
            Ls((ss => Gs ? ss + 1 : 0)), Hs(null), "gift" === Ns.mode && Ns.giftRecipientName ? Us.choose(Ns.giftRecipientName, "prefilled") : Us.clear(), "gift" !== Ns.mode || Ns.giftRecipientName || ds()
          }
        } else Ls(0)
      }), [ns, Ns]), (0, tw.B)(ns, Ns, (ss => {
        (0, aw.reportAnalyticsClick)({
          id: "store.open",
          value: ss
        })
      }));
      const is = (0, xo.V)(),
        sw = null !== ts && null === is && null === (0, xo.h)((0, xo.c)(Ks)) && (0, xo.d)(Ks).includes(ts);
      (0, us.useEffect)((() => {
        if (!ts) return;
        const ss = setTimeout((() => {
          Rs(null)
        }), sw ? 15e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ts, sw]), (0, us.useLayoutEffect)((() => {
        const ss = ps.current;
        if (!ns || !ss) return Ys.current = null, void(as.current = null);
        var ws;
        if (Cs) Ys.current = Cs, null === (ws = ss.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === ws || ws.focus();
        else if (Ys.current) {
          const ws = as.current;
          null !== ws && (ss.scrollTop = ws);
          const Gs = ss.querySelector(`[data-store-item="${Ys.current}"]`);
          if (Gs) {
            const us = Gs.getBoundingClientRect(),
              ns = ss.getBoundingClientRect();
            Gs.focus({
              preventScroll: null !== ws && us.bottom > ns.top && us.top < ns.bottom
            })
          }
          Ys.current = null
        }
      }), [Cs, ns]), (0, us.useEffect)((() => {
        Hs(null)
      }), [Us.query, Cs]), (0, us.useEffect)((() => {
        if (!Ts) return;
        const ss = setTimeout((() => {
          Ss(null)
        }), 8e3);
        return () => {
          clearTimeout(ss)
        }
      }), [Ts]);
      const ww = Ks.superRankInfo,
        Gw = Ks.getOwnedCosmeticPacks(),
        uw = (0, vj.k)(Us.query),
        Ew = (0, vj.c)({
          mode: uw,
          playerKnown: Zs,
          superRankInfo: ww,
          soldTierId: (0, Xs.p)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Gw,
          packs: Sj.n,
          recipient: Us.recipient
        }),
        Jw = Ks.isLoggedIn();
      (0, us.useEffect)((() => {
        if (!Jw || !ns) return;
        const ss = (0, xo.d)(Ks),
          ws = (0, tw.z)((ws => !0 !== ws.newPlayerDeal && !ss.includes(ws.item))),
          Gs = ws && (0, vj.g)(ws, Sj.n);
        ws && Gs && ((0, aw.reportAnalyticsClick)({
          id: "store.login_resume",
          value: ws.item
        }), (0, tw.n)(Gs))
      }), [Jw, ns]);
      const Kw = ns && "gift" === uw,
        jw = (0, us.useRef)(Kw);
      jw.current = Kw;
      const bw = "none" !== Us.recipient.status,
        Uw = (0, us.useRef)(!1);
      (0, us.useEffect)((() => {
        Kw ? bw && !Uw.current && (Uw.current = !0, async function(ss) {
          var ws;
          if ("gift" === (null === (ws = (0, mo.j)()) || void 0 === ws ? void 0 : ws.show)) return void ro(mo.d);
          const Gs = await (0, nw.getPremiumCurrencyWallet)();
          null !== Gs && Gs.ungiftable > 0 && ss() && ro(Gs)
        }((() => jw.current))) : Uw.current = !1
      }), [Kw, bw]);
      const Pw = (0, vj.o)({
        superRankDaysLeft: Ew.superRankDaysLeft,
        openedThisSession: yo || ns,
        seenNewItems: (0, tw.i)()
      });
      (0, us.useEffect)((() => {
        (0, tw.y)(Pw)
      }), [Pw]);
      const xw = "self" === uw,
        kw = Uo(ns, ns && xw && "board" === ks.kind);
      if (!ns || !os) return null;
      const Qw = qs > xs && xs <= 700,
        Mw = !Qw && qs <= 420,
        lw = "gift" === uw ? (0, vj.e)(Us.recipient) : null,
        Cw = null !== Os,
        mw = "gift" === uw ? {
          name: lw,
          cosmetics: Us.recipientCosmetics,
          gift: !0
        } : {
          name: Zs && Ks.getPlayerName() || null,
          cosmetics: Ks.getPlayerCosmetics(),
          gift: !1
        };

      function gw(ss, ws) {
        (0, aw.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${ws?"gift":"self"}:${ss}`
        }), ws && (Us.recordGift(ws.name, ss), rw(ws))
      }

      function rw(ss) {
        (0, Yj.g)({
          name: ss.name,
          cosmetics: ss.cosmetics
        }), Ms(Do), Ss((ws => {
          var Gs;
          return {
            name: ss.name,
            seq: (null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.seq) && void 0 !== Gs ? Gs : 0) + 1
          }
        }))
      }
      async function Dw(ss) {
        var ws, Gs;
        if (fs.current) return;
        Hs(null), Rs(null);
        const us = "gift" === uw ? {
          name: (0, vj.e)(Us.recipient),
          cosmetics: Us.recipientCosmetics
        } : null;
        if (us && !us.name) return void ds();
        const ns = "superRank" === ss ? (0, Xs.p)(Date.now()).id : (0, tj.d)(ss),
          cs = (0, tw.h)();
        fs.current = !0;
        const Es = await (0, Lj.h)(ns, null !== (ws = null === us || void 0 === us ? void 0 : us.name) && void 0 !== ws ? ws : null, Ws.h, cs);
        if (fs.current = !1, !Es) return;
        es(ss);
        const Ks = await nw.premiumCurrencyWalletStore.purchase(ns, null !== (Gs = null === us || void 0 === us ? void 0 : us.name) && void 0 !== Gs ? Gs : null, Es, cs);
        if (es(null), Ks) return Ks === Rj.c.rankTierNotSold && (0, ow.d)(ns), void Hs(Ks);
        gw(ss, us), us ? (0, pj.g)(Es) : (0, pb.e)(ns)
      }
      const yw = Es()("Store", {
        StoreGift: "gift" === uw,
        StorePortrait: Qw,
        StoreCompact: Mw
      });
      if ("pack" === ks.kind) {
        const ss = ks.pack,
          ws = Ew.packs.find((ws => ws.pack === ss)),
          Gs = "error" === Us.recipient.status ? Us.recipient.error : null,
          us = null !== Bs && void 0 !== Bs ? Bs : Gs;
        return (0, Ps.jsx)("div", {
          ref: ps,
          className: "CosmeticShopContainer",
          children: (0, Ps.jsx)(Vj.c, {
            pack: ss,
            onBack: () => {
              Ms(Do)
            },
            onPurchased: () => {
              gw(ss, null)
            },
            giftCta: ws && (0, Ps.jsx)(wb.j, {
              state: "gift" === uw ? ws.state : "needsRecipient",
              item: ss,
              price: (Fw = ss, "superRank" === Fw ? (0, Xs.p)(Date.now()).price : (0, tj.e)(Fw)),
              busy: Cw,
              onAct: () => {
                Dw(ss)
              },
              onNeedRecipient: () => {
                vs.current ? vs.current.focus() : (Ms(Do), ds())
              },
              highlight: ts === ss
            }),
            giftNote: us && cs(us),
            recipientInput: (0, Ps.jsx)(sb.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: cs("socialBar:enterPlayerName"),
              giftRecipient: Us,
              inputRef: vs,
              text: Us.query
            }),
            onBuyForYourself: Us.clear,
            ownedPacks: Gw,
            startAsGift: "gift" === uw,
            highlightCta: ts === ss
          }, ss)
        })
      }
      var Fw;
      return "superRank" === ks.kind && null !== Ew.superRank ? (0, Ps.jsx)("div", {
        ref: ps,
        className: Es()(yw, "StoreDetailView"),
        children: (0, Ps.jsx)(Wb, {
          state: Ew.superRank.state,
          daysLeft: Ew.superRankDaysLeft,
          wearer: mw,
          mode: uw,
          giftName: lw,
          busy: Cw,
          highlight: "superRank" === ts,
          purchaseError: Bs,
          onBack: () => {
            Ms(Do)
          },
          onChooseRecipient: () => {
            Ms(Do), ds()
          },
          onAct: () => {
            Dw("superRank")
          }
        })
      }) : (0, Ps.jsxs)("div", {
        ref: ps,
        className: yw,
        onScroll: ss => {
          as.current = ss.currentTarget.scrollTop
        },
        children: [(0, Ps.jsx)("div", {
          className: "StoreTopRow",
          children: (0, Ps.jsx)(ij.e, {
            selfName: Zs ? Ks.getPlayerName() : "",
            giftRecipient: Us,
            suggestionsVersion: null !== (ws = null === Ts || void 0 === Ts ? void 0 : Ts.seq) && void 0 !== ws ? ws : 0,
            pulseSignal: Fs,
            disabled: Cw || !Zs
          })
        }), Ts && (0, Ps.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Ss(null)
          },
          children: [(0, Ps.jsx)(Wj.e, {
            showSignal: Ts.seq
          }), vj.b, " ", cs("store:giftSent", {
            name: Ts.name
          })]
        }, Ts.seq), !Ts && Bs && (0, Ps.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: cs(Bs)
        }), xw && kw.claimFailed, (0, Ps.jsx)(tb, {
          layout: Ew,
          mountAtOnce: null !== Ys.current,
          bundleGift: "gift" === uw ? {
            recipientName: lw,
            lookingUp: "pending" === Us.recipient.status,
            busy: Cw,
            onNeedRecipient: ds,
            onSent: ss => {
              (0, aw.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), rw({
                name: ss,
                cosmetics: Us.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, vj.p)(ww),
          busy: Cw,
          highlightItem: ts,
          onOpen: function(ss) {
            (0, aw.reportAnalyticsClick)({
              id: "store.item_open",
              value: ss
            }), Ms((0, tw.g)(ss))
          },
          onAct: Dw,
          onNeedRecipient: ds,
          dailyDropTile: xw && kw.tile,
          rankWearer: mw,
          portrait: Qw,
          dealBanner: "self" === uw && null !== is && (0, Ps.jsx)(Mo, {
            view: is,
            highlight: ts,
            scrollSignal: Vs,
            onScrolledIntoView: () => {
              Ls(0)
            }
          })
        }), kw.reveal]
      })
    }));
    var zo = Gs(4221),
      Oo = Gs(11395),
      Io = Gs(11198),
      eo = Gs(5097),
      Bo = Gs(2728),
      Ho = Gs(1629),
      To = Gs(4793),
      ho = Gs(4921),
      So = Gs(4802),
      to = Gs(4954),
      Ro = Gs(4938),
      Wo = Gs(4987),
      Vo = Gs(4825),
      Lo = Gs(3826),
      po = Gs(2684),
      vo = Gs(2771),
      Yo = Gs(2375),
      ao = Gs(4901),
      fo = Gs(4899),
      No = Gs(2827),
      Xo = Gs(1234);

    function Ao(ss) {
      let {
        show: ws
      } = ss;
      return ws ? (0, Ps.jsx)(io, {}) : null
    }

    function io() {
      const {
        t: ss
      } = (0, bs.B)(), {
        followsLeader: ws,
        partyInformation: Gs
      } = (0, Bo.i)(), {
        loading: ns,
        friends: cs,
        requests: os,
        invites: Us,
        sameNetwork: xs
      } = (0, rw.n)(), {
        userContext: qs
      } = (0, ls.d)(), {
        hideSocialLocationFrom: ks
      } = (0, Is.t)(["hideSocialLocationFrom"]), Qs = Xo.j && (0, sw.m)(ks), [Ms, Cs] = (0, us.useState)(No.o);
      (0, us.useEffect)((() => {
        (0, No.e)()
      }), []);
      const ms = os.map((ss => ss.name)),
        {
          state: gs,
          recentRequesters: rs
        } = (0, Vo.h)(),
        Ds = new Map([...("loaded" === gs.status ? gs.recentPlayers : []).map((ss => [ss.preview.name, ss])), ...rs.map((ss => [ss.name, ss]))]);
      return (0, Ps.jsx)("div", {
        className: "SocialMenu",
        children: (0, Ps.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Ps.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Ps.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Ps.jsx)(Ro.e, {
                label: ss("socialBar:addFriend")
              }), (0, Ps.jsx)(fo.c, {
                analyticsValue: "social_menu"
              }), (0, Ps.jsx)(ao.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Us.length > 0 && (0, Ps.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Ps.jsx)(Ro.e, {
                label: ss("socialBar:invites"),
                meta: Us.length
              }), Us.map((ws => (0, Ps.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Ps.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Ps.jsx)(Lo.b, {
                    invite: ws
                  })
                }), (0, Ps.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Ps.jsx)(Lo.d, {
                    invite: ws
                  })
                }), (0, Ps.jsx)(Zs.q, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, po.f)(ws)
                  },
                  analyticsClick: (0, po.j)(ws, !0, "social_menu"),
                  children: "playRequest" === ws.destination.kind ? ss("general:accept") : ss("general:join")
                }), (0, Ps.jsx)(Ho.e, {
                  tooltipInner: (0, Ps.jsx)(Ps.Fragment, {
                    children: ss("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Ps.jsx)(Zs.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind) && Ms.inviteId === ws.id,
                    onClick: () => {
                      rw.e.declineInvite(ws.id)
                    },
                    analyticsClick: (0, po.j)(ws, !1, "social_menu"),
                    children: (0, Ps.jsx)(Ks.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, ws.id)))]
            }), (0, Ps.jsxs)("div", {
              className: Es()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !ns && 0 === os.length
              }),
              children: [(0, Ps.jsx)(Ro.e, {
                label: (0, Ps.jsxs)(Ps.Fragment, {
                  children: [(0, Ps.jsx)(Ks.e, {
                    name: Yo.g
                  }), " ", ss("socialBar:requests")]
                }),
                meta: (0, Ps.jsxs)(Ps.Fragment, {
                  children: [os.length, os.length === sw.t && (0, Ps.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), ns && (0, Ps.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Ps.jsx)(zs.d, {})
              }), !ns && 0 === os.length && (0, Ps.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriendRequests")
              }), !ns && os.length > 0 && (0, Ps.jsx)("div", {
                className: "PlayerRows",
                children: (0, Ps.jsx)(zJ.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [os],
                  children: os.map(((ws, Gs) => {
                    const us = Ds.get(ws.name);
                    return (0, Ps.jsxs)(So.e, {
                      playerSocialPreview: ws,
                      zIndex: os.length - Gs,
                      padDefaultFocus: (0, No.l)(Ms, ws.name, Gs),
                      status: us && (0, Ps.jsx)(Wo.b, {
                        gameNameWithVariation: us.gameNameWithVariation,
                        isPrivateLobby: us.isPrivateLobby
                      }),
                      children: [(0, Ps.jsx)(Ho.e, {
                        tooltipInner: (0, Ps.jsx)(Ps.Fragment, {
                          children: ss("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Ps.jsx)(Zs.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Cs((0, No.i)(ms, Gs)), (0, vo.d)(ws.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Ps.jsx)(Ks.e, {
                            name: "check"
                          })
                        })
                      }), (0, Ps.jsx)(Ho.e, {
                        tooltipInner: (0, Ps.jsx)(Ps.Fragment, {
                          children: ss("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Ps.jsx)(Zs.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Cs((0, No.i)(ms, Gs)), (0, vo.d)(ws.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Ps.jsx)(Ks.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${ws.name}_${ws.isError}`)
                  }))
                })
              })]
            }), (0, Ps.jsx)(Wo.g, {})]
          }), (0, Ps.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Ps.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Ps.jsx)(Ro.e, {
                label: ss("socialBar:party")
              }), (0, Ps.jsx)(To.d, {}), (0, Ps.jsx)(ho.e, {
                title: ss("socialBar:inviteFriendsToParty"),
                players: (0, ho.j)(cs, Gs),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), Xo.j && !ns && xs.length > 0 && (0, Ps.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Ps.jsx)(Ro.e, {
                label: (0, Ps.jsxs)(Ps.Fragment, {
                  children: [(0, Ps.jsx)(Ks.e, {
                    name: "wifi"
                  }), " ", ss("socialBar:sameNetwork")]
                }),
                meta: xs.length
              }), (0, Ps.jsx)(to.d, {
                players: xs,
                friends: cs,
                followsLeader: ws
              })]
            }), (0, Ps.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Qs && (0, Ps.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, Ps.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, Ps.jsx)(Ks.e, {
                    name: "info-circle"
                  })
                }), (0, Ps.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ss("socialBar:locationIsHidden")
                })]
              }), (0, Ps.jsx)(Ro.e, {
                label: (0, Ps.jsxs)(Ps.Fragment, {
                  children: [(0, Ps.jsx)(Ks.e, {
                    name: Yo.c
                  }), " ", ss("socialBar:friends")]
                }),
                meta: (0, Ps.jsxs)(Ps.Fragment, {
                  children: [cs.length, cs.length >= (0, sw.b)(qs.getPlayerRanks()) && (0, Ps.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), ns && (0, Ps.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Ps.jsx)(zs.d, {})
              }), !ns && 0 === cs.length && (0, Ps.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriends")
              }), !ns && cs.length > 0 && (0, Ps.jsx)("div", {
                className: "PlayerRows",
                children: (0, Ps.jsx)(zJ.d, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [cs],
                  children: cs.map(((ss, Gs) => (0, Ps.jsx)(So.e, {
                    playerSocialPreview: ss,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ss => {
                      rw.e.removeFriendFromState(ss)
                    },
                    zIndex: cs.length - Gs,
                    children: (0, Ps.jsx)(So.b, {
                      friend: ss,
                      followsLeader: ws,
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
    var sZ = Gs(4777),
      wZ = Gs(4129),
      GZ = Gs(2832),
      uZ = Gs(4740),
      nZ = Gs(1864);
    let cZ = null,
      EZ = 0;
    var JZ = Gs(37437),
      KZ = Gs(1375),
      jZ = Gs(4589);

    function bZ(ss) {
      let {
        count: ws,
        claiming: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return 0 === ws ? null : (0, Ps.jsx)(Zs.q, {
        className: "SeasonPassClaimAllButton",
        loading: Gs,
        onClick: () => {
          gE.b.claimAll().catch((ss => {
            console.error("Failed to claim all season pass rewards", ss)
          }))
        },
        children: us("seasonPass:claimAll", {
          count: ws
        })
      })
    }

    function oZ(ss) {
      let {
        view: ws,
        claiming: Gs,
        tabs: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), {
        userContext: cs
      } = (0, ls.d)(), {
        config: os,
        state: Zs,
        tier: Us,
        xpIntoTier: xs,
        xpForNextTier: qs,
        placeholder: ks
      } = ws, Qs = Date.now(), Ms = (0, uZ.l)(ws, Qs), Cs = Us >= os.tierCount, ms = !ks && Ms && !Cs && qs > 0, gs = qs > 0 && !Cs ? Math.min(100, xs / qs * 100) : 100, rs = (0, uZ.f)(ws, Qs);
      return (0, Ps.jsxs)("header", {
        className: Es()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== us
        }),
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Ps.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Ps.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: ns("seasonPass:titleSeason", {
                season: (0, Mb.G)(ns, Zs.seasonId)
              })
            }), (0, Ps.jsx)(Ho.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Ps.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ps.jsx)("li", {
                  children: ns("seasonPass:infoEarnXp", {
                    xp: JZ.d
                  })
                }), (0, Ps.jsx)("li", {
                  children: ns("seasonPass:infoTiers", {
                    xp: os.xpPerTier,
                    tiers: os.tierCount
                  })
                }), (0, Ps.jsx)("li", {
                  children: ns("seasonPass:infoTracks")
                }), (0, Ps.jsx)("li", {
                  children: ns("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Ps.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Ps.jsx)(Ks.e, {
              name: "hourglass"
            }), " ", Ms ? ns("seasonPass:endsIn", {
              time: (0, jZ.c)((ws.endsAtMs - Qs) / 6e4)
            }) : (0, Mb.e)(ws.claimEndsAtMs, ns, Qs)]
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Ps.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Ps.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: ns("seasonPass:tier"),
              "aria-label": ks ? void 0 : `${ns("seasonPass:tier")} ${Us}`,
              children: !ks && Us
            }), (0, Ps.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": ks ? void 0 : Math.round(gs),
              "aria-busy": ks,
              children: [(0, Ps.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${gs}%`
                }
              }), (0, Ps.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!ks && Cs && ns("seasonPass:passComplete"), ms && ns("seasonPass:xpProgress", {
                  xp: xs,
                  xpForNextTier: qs
                })]
              })]
            }), ms && (0, Ps.jsxs)(Ps.Fragment, {
              children: [(0, Ps.jsx)(Ks.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Ps.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Us + 1
              })]
            })]
          }), (0, Ps.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Ms && !Cs && rs && (0, Ps.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Ps.jsx)(Ks.e, {
                name: "angles-up"
              }), " ", ns("seasonPass:xpBoostActive", {
                multiplier: rs.multiplier,
                time: (0, jZ.c)(Math.ceil((rs.endsAtMs - Qs) / 6e4))
              })]
            }), Ms && !Cs && !rs && (0, Ps.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: ns("seasonPass:playToEarn")
            }), cs.type === KZ.b.ANONYMOUS && (0, Ps.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: ns("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Ps.jsx)(bZ, {
          count: ws.claimable.length,
          claiming: Gs
        }), null !== us && (0, Ps.jsx)(Rc.e, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: ns("seasonPass:title"),
          options: [{
            value: "pass",
            label: ns("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${ns("seasonPass:giftingTab")}`
          }],
          value: us.value,
          onChange: us.onChange,
          padTabs: "2"
        })]
      })
    }
    var ZZ = Gs(4628),
      UZ = Gs(4524),
      PZ = Gs(4619),
      xZ = Gs(37408),
      qZ = Gs(674);
    var kZ = Gs(4630),
      QZ = Gs(4431),
      MZ = Gs(4474),
      lZ = Gs(37444),
      CZ = Gs(4151),
      mZ = Gs(4159);

    function gZ(ss) {
      let {
        reward: ws
      } = ss;
      const {
        t: Gs
      } = (0, bs.B)(), {
        userContext: us
      } = (0, ls.d)(), ns = (0, Ms.d)(), cs = us.getOwnedCosmeticPacks(), Es = (0, Mb.y)(ws);
      if ("cosmetic" !== ws.kind || null === ws.pack || !cs.includes(ws.pack) || null === Es) return null;
      const os = function(ss, ws, Gs) {
        if (0 === Object.keys(Gs.cosmetics).length) return null === Gs.emote ? null : (0, CZ.t)(ss).includes(Gs.emote) ? [] : [
          ["emote", (0, CZ.n)(ss, Gs.emote)]
        ];
        const us = (0, mZ.d)(ss.dailyDrop, ws);
        return (0, CZ.p)(Gs.cosmetics, ss.getPlayerCosmetics(), ws, ((ss, ws) => (0, mZ.h)(us, ss, ws)))
      }(us, cs, Es);
      if (null === os) return null;
      const Us = 0 === os.length;
      return (0, Ps.jsxs)(Zs.h, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Us,
        onClick: () => {
          (0, lZ.d)(us, os), ns()
        },
        children: [Us && (0, Ps.jsx)(Ks.e, {
          name: "check"
        }), Gs(Us ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    Gs(4733);

    function rZ(ss, ws, Gs, us, ns) {
      const cs = (0, Ps.jsxs)(Ps.Fragment, {
        children: [(0, Ps.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Ps.jsx)(ZZ.c, {
            reward: Gs
          })
        }), (0, Ps.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Ps.jsx)("b", {
            children: ss("seasonPass:skipCardTitle", {
              tier: us
            })
          }), (0, Ps.jsx)("span", {
            children: ss("seasonPass:skipCardDetail", {
              reward: (0, Mb.r)(Gs, ss, ws)
            })
          })]
        })]
      });
      return (0, Lj.j)(ss("seasonPass:skipTitle"), cs, ns, "seasonPassSkip")
    }
    async function DZ(ss, ws) {
      const Gs = await gE.b.skipToTier(ss, ws);
      return nw.premiumCurrencyWalletStore.refresh(), null === Gs && (0, aw.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ss}:${ws}`
      }), Gs
    }
    var yZ = Gs(4729);

    function FZ(ss, ws) {
      (0, Zw.usePurchasesAllowed)(), (0, ow.l)();
      const Gs = ws && (0, Gb.d)(Ns.e.id, Date.now());
      return (0, sK.j)() && (!ss || Gs)
    }

    function zZ(ss) {
      let {
        waitingCount: ws,
        hasHyperRank: Gs,
        accruing: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = FZ(Gs, us), Ks = us && (0, Gb.d)(Ns.e.id, Date.now()), os = (0, yZ.f)(cs && Ks);
      if (!cs) return null;
      const Us = () => {
          (0, Rw.c)({
            productId: tj.k.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        xs = Es()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: os
        });
      return Gs ? (0, Ps.jsxs)("div", {
        className: xs,
        children: [(0, Ps.jsxs)(Zs.w, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Us,
          children: [vj.b, " ", ns("homePage:giftHyperRank")]
        }), os && (0, Ps.jsx)(yZ.d, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Ps.jsxs)("div", {
        className: xs,
        children: [ws > 0 && (0, Ps.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === ws ? ns("seasonPass:hyperRewardWaiting") : ns("seasonPass:hyperRewardsWaiting", {
            count: ws
          })
        }), (0, Ps.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Ps.jsxs)(Zs.w, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              OZ("seasonPass")
            },
            children: [(0, Ps.jsx)(dJ.d, {}), " ", ns("homePage:getHyperRank")]
          }), ws > 0 && (0, Ps.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: ws
          })]
        }), Ks && (0, Ps.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Ps.jsxs)(Zs.cb, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: ns("homePage:giftHyperRank"),
            onClick: Us,
            children: [vj.b, os ? (0, Ps.jsxs)(Ps.Fragment, {
              children: [(0, Ps.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", ns("homePage:giftHyperRank")]
              }), (0, Ps.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", ns("general:gift")]
              })]
            }) : (0, Ps.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", ns("general:gift")]
            })]
          }), os && (0, Ps.jsx)(yZ.d, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function OZ(ss) {
      (0, Gb.d)(Ns.e.id, Date.now()) ? (0, Rw.c)({
        productId: tj.k.id,
        start: "me",
        source: ss
      }) : (0, tw.n)({
        mode: "self",
        source: ss,
        openItem: "superRank"
      })
    }

    function IZ(ss) {
      let {
        reward: ws,
        rewardKey: Gs,
        tileState: ns,
        claiming: cs,
        hasHyperRank: Es,
        skipPrice: os,
        confirmedSkipPrice: Us,
        onClaim: xs,
        closePreview: qs,
        reopenPreview: ks
      } = ss;
      const {
        t: Qs,
        selectedLanguage: Ms
      } = (0, bs.B)(), ls = (0, Zw.usePurchasesAllowed)(), [Cs, ms] = (0, us.useState)(!1), [gs, rs] = (0, us.useState)(null), Ds = (0, us.useRef)(!1), ys = (0, us.useRef)(!0), {
        tier: Fs
      } = Gs;
      (0, us.useEffect)((() => (ys.current = !0, () => {
        ys.current = !1
      })), []), (0, us.useEffect)((() => {
        null === Us || Ds.current || (Ds.current = !0, ms(!0), DZ(Fs, Us).then((ss => {
          ys.current ? (ms(!1), rs(ss)) : null !== ss && hG.g.showMessage({
            translationKey: ss
          })
        })))
      }), [Us, Fs]);
      return (0, Ps.jsxs)(Ps.Fragment, {
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === ns && (0, Ps.jsx)(gZ, {
            reward: ws
          }), "claimable" === ns && (0, Ps.jsx)(Zs.q, {
            loading: cs,
            padDefaultFocus: !0,
            onClick: xs,
            children: Qs("seasonPass:claimShort")
          }), (null !== os || Cs) && (0, Ps.jsx)(Zs.q, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Cs,
            padDefaultFocus: !0,
            onClick: () => {
              null !== os && (async ss => {
                qs();
                const Gs = await rZ(Qs, Ms.code, ws, Fs, ss);
                ks(Gs ? ss : null)
              })(os)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Fs}:${os}`
            },
            children: (0, Ps.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Qs("seasonPass:skipToTier", {
                tier: Fs
              }), (0, Ps.jsx)("span", {
                children: "\xb7"
              }), (0, Ps.jsx)(Co.d, {
                amount: null !== os && void 0 !== os ? os : Us
              })]
            })
          }), !Es && ls && (0, Ps.jsxs)(Zs.w, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              qs(), OZ("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === ws.kind ? ws.id : ws.kind
            },
            children: [(0, Ps.jsx)(dJ.d, {}), " ", Qs("homePage:getHyperRank")]
          })]
        }), null !== gs && (0, Ps.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Ps.jsx)(Ks.e, {
            name: "triangle-exclamation"
          }), " ", Qs(gs)]
        })]
      })
    }
    let eZ = null;

    function BZ(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      HZ((0, Ps.jsx)(SZ, {
        reward: ss,
        rewardKey: ws,
        confirmedSkipPrice: Gs
      }))
    }

    function HZ(ss) {
      const ws = uw.NotificationProvider.showCustomPopup({
        body: ss
      });
      eZ = ws, ws.getResult().finally((() => {
        eZ === ws && (eZ = null)
      }))
    }

    function TZ() {
      var ss;
      null === (ss = eZ) || void 0 === ss || ss.tearDownNotification()
    }
    const hZ = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function SZ(ss) {
      var ws;
      let {
        reward: Gs,
        rewardKey: ns,
        confirmedSkipPrice: cs
      } = ss;
      const {
        t: os,
        selectedLanguage: Zs
      } = (0, bs.B)(), {
        userContext: Us
      } = (0, ls.d)(), xs = (0, gE.f)("listen"), qs = "loaded" === xs.status ? xs.view : null, ks = (0, Mb.C)(Gs), Qs = (0, us.useMemo)((() => null === ks ? (0, Mb.y)(Gs) : null), [Gs, ks]), {
        tier: Ms,
        track: Cs
      } = ns, ms = null !== qs && Ms === qs.config.tierCount, gs = null !== (ws = null === qs || void 0 === qs ? void 0 : qs.tileState(ns)) && void 0 !== ws ? ws : null, rs = (0, kZ.h)((0, Mb.s)(Gs));
      return (0, Ps.jsxs)("div", {
        className: Es()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Cs}`, {
          SeasonPassRewardPreviewFinal: ms
        }),
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ps.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: os("seasonPass:previewTier", {
              tier: Ms
            })
          }), (0, Ps.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Cs ? (0, Ps.jsx)(dJ.d, {}) : (0, Ps.jsx)(Ks.e, {
              name: "star"
            }), os("hyper" === Cs ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ms && (0, Ps.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: os("seasonPass:finalReward")
          })]
        }), (0, Ps.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Mb.r)(Gs, os, Zs.code)
        }), (0, Ps.jsxs)("div", {
          className: Es()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== rs.src
          }),
          style: null !== rs.src ? {
            "--previewGameArt": `url("${rs.src}")`
          } : void 0,
          children: [null !== ks && (0, Ps.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Ps.jsx)(QZ.d, {
              profileEffect: ks,
              name: Us.getPlayerName(),
              cosmetics: Us.getPlayerCosmetics()
            })
          }), null !== Qs && (0, Ps.jsx)(WZ, {
            outfit: Qs
          }), null === ks && null === Qs && (0, Ps.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ps.jsx)(ZZ.c, {
              reward: Gs
            })
          })]
        }), null !== qs && null !== gs && "empty" !== gs && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsxs)("div", {
            className: Es()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${gs}`),
            children: [(0, Ps.jsx)(Ks.e, {
              name: hZ[gs]
            }), tZ(os, qs, ns, gs)]
          }), (0, Ps.jsx)(IZ, {
            reward: Gs,
            rewardKey: ns,
            tileState: gs,
            claiming: "loaded" === xs.status && xs.claimingKeys.has((0, uZ.p)(ns)),
            hasHyperRank: qs.state.hasHyperRank,
            skipPrice: (0, uZ.l)(qs) && ("free" === Cs || qs.state.hasHyperRank) ? (0, PZ.g)(qs.config, qs.state.xp, Ms) : null,
            confirmedSkipPrice: cs,
            onClaim: () => {
              gE.b.claim(ns)
            },
            closePreview: TZ,
            reopenPreview: ss => {
              BZ(Gs, ns, ss)
            }
          })]
        })]
      })
    }

    function tZ(ss, ws, Gs, us) {
      let {
        tier: ns,
        track: cs
      } = Gs;
      const Es = "hyper" === cs && !ws.state.hasHyperRank;
      switch (us) {
        case "claimed":
          return ss("seasonPass:claimed");
        case "claimable":
          return ss("seasonPass:previewClaimable");
        case "needsHyper":
          return ss("seasonPass:previewNeedsHyper");
        default:
          return (0, uZ.l)(ws) ? ss(Es ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: ns
          }) : ss("seasonPass:seasonOver")
      }
    }

    function RZ(ss) {
      return void 0 !== ss && !((ws = ss).endsWith("_none") || ws === qZ.f);
      var ws
    }

    function WZ(ss) {
      let {
        outfit: ws
      } = ss;
      const {
        userContext: Gs
      } = (0, ls.d)(), ns = (0, us.useRef)(null), {
        previewEmote: cs,
        playEmote: Es
      } = (0, MZ.e)(), Ks = ws.emote;
      return (0, Ps.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Ps.jsx)(us.Suspense, {
          fallback: (0, Ps.jsx)(zs.d, {}),
          children: (0, Ps.jsx)(rb.e, {
            ref: ns,
            framing: "showcase",
            forcedCosmetics: ws.cosmetics,
            turntableFromYaw: RZ(ws.cosmetics.cape) || RZ(ws.cosmetics.back) ? xZ.e.showcase.yaw : null,
            Ab: cs.id,
            emotePlaySeq: cs.seq,
            onReady: () => {
              var ss, ws;
              null === (ss = ns.current) || void 0 === ss || ss.resetCamera(), null === (ws = ns.current) || void 0 === ws || ws.setAllCosmetics(Gs.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Ks && Es(Ks)
            }
          })
        })
      })
    }

    function VZ(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: ns
      } = (0, bs.B)(), {
        config: cs,
        state: Es
      } = ws, Ks = cs.tierCount, os = (0, uZ.l)(ws) ? (0, PZ.g)(cs, Es.xp, Ks) : null, [Us, xs] = (0, us.useState)(null), qs = (0, us.useRef)(!0);
      if ((0, us.useEffect)((() => (qs.current = !0, () => {
          qs.current = !1
        })), []), null === os && null === Us) return null;
      return (0, Ps.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Ps.jsx)(Ho.e, {
          tooltipInner: (0, Ps.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Gs(Es.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Ps.jsx)(Zs.q, {
            loading: null !== Us,
            onClick: () => {
              null !== os && null === Us && (async ss => {
                const ws = (0, PZ.d)(cs, {
                  tier: Ks,
                  track: Es.hasHyperRank ? "hyper" : "free"
                });
                if (!await rZ(Gs, ns.code, ws, Ks, ss)) return;
                xs(ss);
                const us = await DZ(Ks, ss);
                qs.current && xs(null), null !== us && hG.g.showMessage({
                  translationKey: us
                })
              })(os)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ks}:${os}`
            },
            children: (0, Ps.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Gs("seasonPass:unlockAll"), (0, Ps.jsx)("span", {
                children: "\xb7"
              }), (0, Ps.jsx)(Co.d, {
                amount: null !== os && void 0 !== os ? os : Us
              })]
            })
          })
        })
      })
    }
    var LZ = Gs(37451),
      pZ = Gs(37456);

    function vZ(ss) {
      var ws, Gs;
      let {
        view: ns,
        claimingKeys: cs,
        hyperWaitingCount: Ks,
        onClaim: os
      } = ss;
      const {
        t: Zs
      } = (0, bs.B)(), Us = (0, us.useRef)(null), xs = (0, us.useRef)(null);
      (0, Cb.b)(xs);
      const {
        config: qs,
        tier: ks,
        xpIntoTier: Qs,
        xpForNextTier: Ms,
        state: Cs
      } = ns, ms = (0, ls.d)().userContext.getOwnedCosmeticPacks(), gs = (0, uZ.l)(ns), rs = FZ(Cs.hasHyperRank, gs), Ds = (0, us.useRef)(!1);
      (0, us.useLayoutEffect)((() => {
        ns.placeholder || (Ds.current = !1)
      }), [ns.placeholder]);
      const ys = null !== (ws = null === (Gs = ns.claimable[0]) || void 0 === Gs ? void 0 : Gs.tier) && void 0 !== ws ? ws : Math.min(ks + 1, qs.tierCount),
        [Fs, zs] = (0, us.useState)(YZ),
        Os = (0, us.useRef)(!1),
        Is = (0, us.useRef)(null);
      (0, us.useLayoutEffect)((() => {
        const ss = Us.current;
        if (!Ds.current) {
          const ws = ss.querySelector(`[data-tier="${ys}"]`).getBoundingClientRect(),
            Gs = ss.getBoundingClientRect();
          ss.scrollLeft += ws.left - Gs.left - .3 * ss.clientWidth, ss.scrollTop += ws.top - Gs.top - .3 * ss.clientHeight, Is.current = {
            left: ss.scrollLeft,
            top: ss.scrollTop
          }
        }
        if (Os.current) return;
        const ws = function(ss) {
          const ws = ss.getBoundingClientRect();
          let Gs = 1 / 0,
            us = -1 / 0;
          for (const ns of ss.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const ss = ns.getBoundingClientRect();
            if (ss.right > ws.left && ss.left < ws.right && ss.bottom > ws.top && ss.top < ws.bottom) {
              const ss = Number(ns.getAttribute("data-tier"));
              Gs = Math.min(Gs, ss - 1), us = Math.max(us, ss + 1)
            }
          }
          return {
            from: Gs,
            to: us
          }
        }(ss);
        zs((ss => ws.from >= ss.from && ws.to <= ss.to ? ss : {
          from: Math.min(ss.from, ws.from),
          to: Math.max(ss.to, ws.to)
        }))
      }), [ys, ns.placeholder]);
      const es = qs.tierCount;
      (0, pZ.d)((() => {
        let ss, ws = Math.ceil(es / fZ),
          Gs = 0;
        return function us() {
          if (ws--, ws <= 0) return Os.current = !0, void zs(aZ);
          zs((ss => Number.isFinite(ss.from) ? {
            from: ss.from - fZ,
            to: ss.to + fZ
          } : aZ)), Gs = requestAnimationFrame((() => {
            ss = setTimeout(us, 0)
          }))
        }(), () => {
          cancelAnimationFrame(Gs), clearTimeout(ss)
        }
      }), [es]), (0, us.useEffect)((() => {
        const ss = Us.current;

        function ws(ws) {
          Ds.current = !0, Math.abs(ws.deltaY) <= Math.abs(ws.deltaX) || ss.scrollWidth <= ss.clientWidth || (ws.preventDefault(), ss.scrollLeft += ws.deltaY)
        }
        return ss.addEventListener("wheel", ws, {
          passive: !1
        }), () => {
          ss.removeEventListener("wheel", ws)
        }
      }), []);
      const Bs = Ms > 0 ? Qs / Ms : 1;
      return (0, Ps.jsxs)("div", {
        className: Es()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Cs.hasHyperRank
        }),
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Ps.jsxs)("div", {
            className: Es()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Cs.hasHyperRank || rs
            }),
            ref: xs,
            children: [(0, Ps.jsx)(UZ.d, {
              track: "hyper",
              name: Zs("seasonPass:hyperTrack"),
              locked: !Cs.hasHyperRank
            }), (0, Ps.jsx)(zZ, {
              waitingCount: Ks,
              hasHyperRank: Cs.hasHyperRank,
              accruing: gs
            })]
          }), (0, Ps.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Ps.jsx)(UZ.d, {
              track: "free",
              name: Zs("seasonPass:freeTrack")
            })
          })]
        }), (0, Ps.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Us,
          onPointerDown: () => {
            Ds.current = !0
          },
          onScroll: ss => {
            const ws = Is.current,
              {
                scrollLeft: Gs,
                scrollTop: us
              } = ss.currentTarget;
            Os.current || (null === ws || void 0 === ws ? void 0 : ws.left) === Gs && ws.top === us || (Os.current = !0, zs(aZ))
          },
          children: (0, Ps.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [qs.tiers.map((ss => {
              const ws = ss.tier,
                Gs = function(ss, ws, Gs) {
                  if (ss <= ws) return "reached";
                  return Gs && ss === ws + 1 ? "earning" : "locked"
                }(ws, ks, gs),
                us = "earning" === Gs,
                Es = ws === qs.tierCount;
              return (0, Ps.jsx)(NZ, {
                tierRewards: ss,
                final: Es,
                drawTiles: Es || ws >= Fs.from && ws <= Fs.to,
                nodeState: Gs,
                progress: us ? Bs : 0,
                freeState: ns.tileState({
                  tier: ws,
                  track: "free"
                }),
                hyperState: ns.tileState({
                  tier: ws,
                  track: "hyper"
                }),
                freeClaiming: cs.has((0, uZ.p)({
                  tier: ws,
                  track: "free"
                })),
                hyperClaiming: cs.has((0, uZ.p)({
                  tier: ws,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Mb.k)(qs, {
                  tier: ws,
                  track: "free"
                }, ms),
                hyperOwnedSuperGems: (0, Mb.k)(qs, {
                  tier: ws,
                  track: "hyper"
                }, ms),
                hasHyperRank: Cs.hasHyperRank,
                onClaim: os
              }, ws)
            })), !ns.placeholder && (0, Ps.jsx)(VZ, {
              view: ns
            })]
          })
        })]
      })
    }
    const YZ = {
        from: 1 / 0,
        to: -1 / 0
      },
      aZ = {
        from: -1 / 0,
        to: 1 / 0
      },
      fZ = 3;
    const NZ = (0, us.memo)((function(ss) {
      let {
        tierRewards: ws,
        final: Gs,
        drawTiles: us,
        nodeState: ns,
        progress: cs,
        freeState: Ks,
        hyperState: bs,
        freeClaiming: os,
        hyperClaiming: Zs,
        freeOwnedSuperGems: Us,
        hyperOwnedSuperGems: xs,
        hasHyperRank: qs,
        onClaim: ks
      } = ss;
      const {
        tier: Qs
      } = ws;
      return (0, Ps.jsxs)("div", {
        className: Es()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Gs
        }),
        "data-tier": Qs,
        children: [(0, Ps.jsx)(AZ, {
          tier: Qs,
          track: "hyper",
          reward: us ? ws.hyper : null,
          tileState: bs,
          claiming: Zs,
          ownedSuperGems: xs,
          hyperMark: XZ(qs, bs),
          final: Gs,
          onClaim: ks
        }), (0, Ps.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Ps.jsx)("span", {
            className: Es()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === ns
            }),
            children: "earning" === ns && (0, Ps.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * cs + "%"
              }
            })
          }), (0, Ps.jsx)("span", {
            className: Es()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === ns
            })
          }), (0, Ps.jsx)(LZ.d, {
            tier: Qs,
            state: ns,
            progress: cs
          })]
        }), (0, Ps.jsx)(AZ, {
          tier: Qs,
          track: "free",
          reward: us ? ws.free : null,
          tileState: Ks,
          claiming: os,
          ownedSuperGems: Us,
          hyperMark: null,
          final: Gs,
          onClaim: ks
        })]
      })
    }));

    function XZ(ss, ws) {
      return ss ? null : "claimed" === ws ? "bolt" : "padlock"
    }

    function AZ(ss) {
      let {
        tier: ws,
        track: Gs,
        reward: us,
        tileState: ns,
        claiming: cs,
        ownedSuperGems: Es,
        hyperMark: Ks,
        final: os,
        onClaim: Zs
      } = ss;
      const {
        t: Us
      } = (0, bs.B)();
      return us ? (0, Ps.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Gs}`,
        children: (0, Ps.jsx)(ZZ.e, {
          reward: us,
          tileState: ns,
          track: Gs,
          size: "large",
          onClaim: () => {
            Zs({
              tier: ws,
              track: Gs
            })
          },
          claiming: cs,
          hyperMark: Ks,
          ownedSuperGems: Es,
          onPreview: () => {
            BZ(us, {
              tier: ws,
              track: Gs
            })
          },
          children: os && (0, Ps.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Us("seasonPass:finalReward")
          })
        })
      }) : (0, Ps.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Gs}`
      })
    }
    var dZ = Gs(6479),
      iZ = Gs(4495);

    function sU(ss, ws) {
      return null === ss ? {
        name: ws("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : wU(ss)
    }

    function wU(ss) {
      var ws;
      return {
        name: null !== (ws = Sj.d[ss].displayName) && void 0 !== ws ? ws : ss,
        previewUrl: (0, iZ.d)(ss)
      }
    }

    function GU(ss) {
      let {
        className: ws,
        onBeforeOpen: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return (0, Zw.usePurchasesAllowed)() ? (0, Ps.jsxs)(Zs.q, {
        className: ws,
        onClick: () => {
          null === Gs || void 0 === Gs || Gs(), (0, tw.n)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Ps.jsx)(Ks.e, {
          name: "gift"
        }), " ", us("store:sendGift")]
      }) : null
    }

    function uU(ss, ws, Gs) {
      let us = null;
      return null !== Gs && (us = Gs.unlocked[ws] ? 0 : ss.superGems - Gs.superGems), {
        pack: ss.pack,
        earnedBy: (0, Ps.jsx)(Co.d, {
          amount: ss.superGems
        }),
        toGo: us
      }
    }

    function nU(ss, ws) {
      HZ((0, Ps.jsx)(cU, {
        prize: ss,
        accruing: ws
      }))
    }

    function cU(ss) {
      let {
        prize: {
          pack: ws,
          earnedBy: Gs,
          toGo: ns,
          topPlaces: cs
        },
        accruing: os
      } = ss;
      const {
        t: Zs
      } = (0, bs.B)(), Us = sU(ws, Zs), xs = (0, us.useMemo)((() => null === ws ? null : (0, Mb.n)(ws)), [ws]), qs = function(ss, ws, Gs) {
        if (null === ws) return null;
        if (0 === ws) return ss("seasonPass:giftingUnlocked");
        return Gs ? ss("seasonPass:giftingPreviewLocked", {
          superGems: ws.toLocaleString()
        }) : ss("seasonPass:seasonOver")
      }(Zs, ns, os);
      return (0, Ps.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ps.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Gs
          }), (0, Ps.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Ps.jsx)(Ks.e, {
              name: "gift"
            }), Zs("seasonPass:giftingTab")]
          })]
        }), (0, Ps.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Us.name
        }), (0, Ps.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== xs && (0, Ps.jsx)(WZ, {
            outfit: xs
          }), null === xs && (0, Ps.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ps.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Us.previewUrl && (0, Ps.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Us.previewUrl,
                alt: "",
                draggable: !1
              }), null === Us.previewUrl && (0, Ps.jsx)(Ks.e, {
                name: "crown"
              })]
            })
          })]
        }), null === ws && (0, Ps.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Zs("seasonPass:giftingUltraCharacterText")
        }), null !== ws && void 0 !== cs && (0, Ps.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Ps.jsx)(yb.d, {
            tier: Sj.d[ws].tier
          }), Zs("seasonPass:giftingTopPrizeText", {
            places: cs
          })]
        }), null !== qs && (0, Ps.jsxs)("div", {
          className: Es()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === ns
          }),
          children: [(0, Ps.jsx)(Ks.e, {
            name: 0 === ns ? "check" : "lock"
          }), qs]
        }), 0 !== ns && os && (0, Ps.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Ps.jsx)(GU, {
            onBeforeOpen: TZ
          })
        })]
      })
    }

    function EU(ss) {
      let {
        config: ws,
        own: Gs,
        accruing: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = (0, Zw.usePurchasesAllowed)(), Es = (0, yZ.f)(us && cs);
      return (0, Ps.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Ps.jsxs)("div", {
          children: [(0, Ps.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Ps.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: ns("seasonPass:giftingExplainerTitle")
            }), (0, Ps.jsx)(Ho.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Ps.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ps.jsx)("li", {
                  children: ns("seasonPass:giftingUltraCharacterText")
                }), (0, Ps.jsx)("li", {
                  children: ns("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Ps.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: ns("seasonPass:giftingExplainerText")
          })]
        }), (0, Ps.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [ws.tiers.map(((ss, ws) => (0, Ps.jsx)(JU, {
            prize: uU(ss, ws, Gs),
            accruing: us
          }, ss.pack))), (0, Ps.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), ws.topPacks.map(((ss, ws) => {
            let {
              pack: cs,
              places: Es
            } = ss;
            return (0, Ps.jsx)(JU, {
              prize: {
                pack: cs,
                earnedBy: ns("seasonPass:giftingTopPlaces", {
                  places: Es
                }),
                toGo: null !== Gs && void 0 !== Gs && Gs.topPacksOwned[ws] ? 0 : null,
                topPlaces: Es
              },
              accruing: us
            }, cs)
          })), (0, Ps.jsx)(JU, {
            prize: {
              pack: null,
              earnedBy: ns("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: us
          })]
        }), us && (0, Ps.jsx)(GU, {
          className: "SeasonGiftingExplainerCta"
        }), Es && (0, Ps.jsx)(yZ.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function JU(ss) {
      let {
        prize: ws,
        accruing: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)(), ns = sU(ws.pack, us);
      return (0, Ps.jsxs)("button", {
        type: "button",
        className: Es()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === ws.pack
        }),
        onClick: () => {
          nU(ws, Gs)
        },
        children: [(0, Ps.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== ns.previewUrl && (0, Ps.jsx)("img", {
            src: ns.previewUrl,
            alt: "",
            draggable: !1
          }), null === ns.previewUrl && (0, Ps.jsx)(Ks.e, {
            name: "crown"
          })]
        }), (0, Ps.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: ns.name
        }), (0, Ps.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: ws.earnedBy
        })]
      })
    }
    var KU = Gs(6486),
      jU = Gs(4613),
      bU = Gs(4439);

    function oU(ss) {
      let {
        leaderboard: ws,
        config: Gs,
        accruing: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = (0, dZ.f)(ws), os = (0, iZ.d)((0, KU.g)(Gs).pack), {
        userContext: Zs
      } = (0, ls.d)(), Us = (0, KU.j)(Gs.tiers, ws.own.superGems, Zs.playerHasRank("developer"), !0 === ws.totalsForAll) ? ws.own.superGems : null, xs = Gs.tiers.length;
      return (0, Ps.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Ps.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: ns("seasonPass:giftingLeaderboard")
        }), 0 === ws.entries.length && (0, Ps.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: ns("seasonPass:giftingEmpty")
        }), ws.entries.length > 0 && (0, Ps.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: ws.entries.map((ss => (0, Ps.jsxs)("li", {
            className: Es()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: ss.isOwn,
              SeasonGiftingRowTop: null !== ss.topPlace
            }),
            children: [(0, Ps.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ss.rank
            }), (0, Ps.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, Ps.jsx)(bU.f, {
                playerSocialPreview: {
                  ...ss.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), !0 === ws.totalsForAll && (0, Ps.jsx)(UU, {
              topPlace: ss.topPlace,
              config: Gs,
              accruing: us
            }), !0 !== ws.totalsForAll && (0, Ps.jsxs)(Ps.Fragment, {
              children: [1 === ss.topPlace && (0, Ps.jsx)("span", {
                className: "SeasonGiftingRowCrown",
                title: ns("seasonPass:giftingWinsCharacter"),
                "aria-label": ns("seasonPass:giftingWinsCharacter"),
                role: "img",
                children: (0, Ps.jsx)(Ks.e, {
                  name: "crown"
                })
              }), null !== ss.topPlace && null !== os && (0, Ps.jsx)("img", {
                className: "SeasonGiftingRowCape",
                src: os,
                alt: ns("seasonPass:giftingWinsCape"),
                title: ns("seasonPass:giftingWinsCape"),
                draggable: !1
              })]
            }), (0, Ps.jsx)(PU, {
              superGems: ss.superGems,
              lastTier: xs
            })]
          }, ss.player.name)))
        }), null !== cs && (0, Ps.jsxs)("div", {
          className: Es()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === ws.totalsForAll
          }),
          children: ["number" === typeof cs && (0, Ps.jsxs)(Ps.Fragment, {
            children: [(0, Ps.jsx)("span", {
              className: "SeasonGiftingRank",
              children: cs.toLocaleString()
            }), (0, Ps.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: ns("seasonPass:giftingYou")
            })]
          }), "unnumbered" === cs && (0, Ps.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ns("seasonPass:giftingYou")
          }), "unranked" === cs && (0, Ps.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ns("seasonPass:giftingNotRanked", {
              places: jU.g.toLocaleString()
            })
          }), (0, Ps.jsx)(PU, {
            superGems: Us,
            lastTier: xs
          })]
        })]
      })
    }
    const ZU = {
      seasonGifting1GiftBot: "robot"
    };

    function UU(ss) {
      let {
        topPlace: ws,
        config: Gs,
        accruing: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = (0, ls.d)().userContext.getOwnedCosmeticPacks();
      if (null === ws) return null;
      const os = [];
      1 === ws && os.push({
        key: "ultra",
        name: ns("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: ns("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Zs = [...Gs.topPacks].sort(((ss, ws) => ss.places - ws.places));
      for (const {
          pack: Es,
          places: Ks
        }
        of Zs)
        if (ws <= Ks) {
          var Us;
          const ss = wU(Es);
          os.push({
            key: Es,
            name: ss.name,
            previewUrl: ss.previewUrl,
            icon: null !== (Us = ZU[Es]) && void 0 !== Us ? Us : null,
            prize: {
              pack: Es,
              earnedBy: ns("seasonPass:giftingTopPlaces", {
                places: Ks
              }),
              toGo: cs.includes(Es) ? 0 : null,
              topPlaces: Ks
            }
          })
        } return (0, Ps.jsx)(Ps.Fragment, {
        children: os.map((ss => {
          let {
            key: ws,
            name: Gs,
            previewUrl: ns,
            icon: cs,
            prize: bs
          } = ss;
          return (0, Ps.jsxs)("button", {
            type: "button",
            className: Es()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === cs
            }),
            title: Gs,
            "aria-label": Gs,
            onClick: () => {
              nU(bs, us)
            },
            children: [null !== cs && (0, Ps.jsx)(Ks.e, {
              name: cs
            }), null === cs && null !== ns && (0, Ps.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: ns,
              alt: "",
              draggable: !1
            })]
          }, ws)
        }))
      })
    }

    function PU(ss) {
      let {
        superGems: ws,
        lastTier: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return null === ws ? (0, Ps.jsx)(Ho.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: us("seasonPass:giftingTotalsHidden", {
          tier: Gs
        })
      }) : (0, Ps.jsx)(Co.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: ws
      })
    }

    function xU(ss) {
      var ws, Gs;
      let {
        config: ns,
        own: cs,
        accruing: os
      } = ss;
      const {
        t: Zs
      } = (0, bs.B)(), Us = null !== (ws = null === cs || void 0 === cs ? void 0 : cs.superGems) && void 0 !== ws ? ws : 0, xs = null !== (Gs = null === cs || void 0 === cs ? void 0 : cs.unlocked) && void 0 !== Gs ? Gs : [], qs = ns.tiers[ns.tiers.length - 1], ks = null !== cs && xs.every(Boolean), Qs = Math.min((0, KU.d)(ns.tiers, Us), ns.tiers.length - 1);
      return (0, Ps.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Ps.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Zs("seasonPass:giftingYourGifts")
          }), ks && os && (0, Ps.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Zs("seasonPass:giftingAllUnlocked")
          }), !os && (0, Ps.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Zs("seasonPass:seasonOver")
          })]
        }), null !== cs && (0, Ps.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Zs("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": qs.superGems,
          "aria-valuenow": Math.min(Us, qs.superGems),
          "aria-valuetext": Zs("seasonPass:giftingTotalA11y", {
            superGems: Us.toLocaleString()
          })
        }), (0, Ps.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: ns.tiers.map(((ss, ws) => {
            const Gs = wU(ss.pack),
              bs = (0, dZ.b)(ns.tiers, ws, Us);
            return (0, Ps.jsxs)(us.Fragment, {
              children: [(0, Ps.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Ps.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * bs + "%"
                  }
                }), null !== cs && ws === Qs && (0, Ps.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": bs
                  },
                  children: (0, Ps.jsx)(Co.d, {
                    amount: Us
                  })
                })]
              }), (0, Ps.jsxs)("button", {
                type: "button",
                className: Es()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: xs[ws]
                }),
                onClick: () => {
                  nU(uU(ss, ws, cs), os)
                },
                children: [(0, Ps.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Ps.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Zs("seasonPass:previewTier", {
                      tier: ws + 1
                    })
                  }), null !== Gs.previewUrl && (0, Ps.jsx)("img", {
                    src: Gs.previewUrl,
                    alt: "",
                    draggable: !1
                  }), xs[ws] && (0, Ps.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Zs("seasonPass:giftingUnlocked"),
                    children: (0, Ps.jsx)(Ks.e, {
                      name: "check"
                    })
                  })]
                }), (0, Ps.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Gs.name
                }), (0, Ps.jsx)(Co.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ss.superGems
                })]
              })]
            }, ss.pack)
          }))
        })]
      })
    }

    function qU(ss) {
      let {
        message: ws,
        onRetry: Gs
      } = ss;
      const {
        t: us
      } = (0, bs.B)();
      return (0, Ps.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Ps.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: ws
        }), (0, Ps.jsx)(Zs.h, {
          className: "SeasonPassScreenRetry",
          onClick: Gs,
          children: us("seasonPass:retry")
        })]
      })
    }
    var kU = Gs(6488);

    function QU(ss) {
      let {
        seasonId: ws,
        config: Gs,
        accruing: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), {
        state: cs,
        retry: Es
      } = (0, kU.c)(ws, !0), Ks = (0, ls.d)().userContext.getOwnedCosmeticPacks(), os = "loaded" === cs.status ? {
        superGems: cs.leaderboard.own.superGems,
        unlocked: (0, dZ.j)(Gs.tiers, cs.leaderboard.own.superGems, Ks),
        topPacksOwned: Gs.topPacks.map((ss => {
          let {
            pack: ws
          } = ss;
          return Ks.includes(ws)
        }))
      } : null;
      return (0, Ps.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Ps.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === cs.status && (0, Ps.jsxs)(Ps.Fragment, {
            children: [(0, Ps.jsx)(xU, {
              config: Gs,
              own: null,
              accruing: us
            }), (0, Ps.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Ps.jsx)(zs.d, {})
            })]
          }), "error" === cs.status && (0, Ps.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Ps.jsx)(qU, {
              message: ns("seasonPass:errorLoadGifting"),
              onRetry: Es
            })
          }), "loaded" === cs.status && null !== os && (0, Ps.jsxs)(Ps.Fragment, {
            children: [(0, Ps.jsx)(xU, {
              config: Gs,
              own: os,
              accruing: us
            }), (0, Ps.jsx)(oU, {
              leaderboard: cs.leaderboard,
              config: Gs,
              accruing: us
            })]
          })]
        }), (0, Ps.jsx)(EU, {
          config: Gs,
          own: os,
          accruing: us
        })]
      })
    }

    function MU(ss) {
      let {
        show: ws
      } = ss;
      return ws ? (0, Ps.jsx)(lU, {}) : null
    }

    function lU() {
      const {
        t: ss
      } = (0, bs.B)(), ws = (0, gE.f)();
      (0, us.useEffect)((() => TZ), []);
      const [Gs, ns] = (0, GZ.i)((ss => {
        (0, aw.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ss
        })
      })), {
        userContext: cs
      } = (0, ls.d)(), Es = "loaded" === ws.status ? ws.view : "noSeason" === ws.status ? null : function(ss) {
        var ws;
        let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const us = (0, Ob.s)(Gs),
          ns = (0, nZ.j)(us);
        if (null === ns) return null;
        if ((null === (ws = cZ) || void 0 === ws ? void 0 : ws.config) !== ns || cZ.state.hasHyperRank !== ss || EZ !== (0, Ob.g)()) {
          EZ = (0, Ob.g)();
          const ws = {
            seasonId: ns.seasonId,
            seasonNumber: ns.seasonNumber,
            xp: 0,
            endsInMs: ns.endsAtMs - us,
            claimEndsInMs: ns.endsAtMs + ns.claimGraceMs - us,
            hasHyperRank: ss,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          cZ = {
            ...(0, uZ.d)(ns, ws, Gs),
            claimable: [],
            placeholder: !0
          }
        }
        return cZ
      }(cs.getPlayerRanks().includes("hyper"));
      return (0, Ps.jsxs)("div", {
        className: "SeasonPassScreen",
        children: [null === Es && "loading" === ws.status && (0, Ps.jsx)(zs.d, {}), null === Es && "error" === ws.status && (0, Ps.jsx)(CU, {}), "noSeason" === ws.status && (0, Ps.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Ps.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Mb.h)(ss)
          })
        }), null !== Es && (0, Ps.jsx)(gU, {
          view: Es,
          claimingKeys: "loaded" === ws.status ? ws.claimingKeys : mU,
          loadFailed: "error" === ws.status,
          tab: Gs,
          onTabChange: ns
        })]
      })
    }

    function CU() {
      const {
        t: ss
      } = (0, bs.B)();
      return (0, Ps.jsx)(qU, {
        message: ss("seasonPass:errorLoad"),
        onRetry: () => {
          gE.b.retry()
        }
      })
    }
    const mU = new Set;

    function gU(ss) {
      let {
        view: ws,
        claimingKeys: Gs,
        loadFailed: us,
        tab: ns,
        onTabChange: cs
      } = ss;
      const Ks = ws.config.gifting,
        bs = null !== Ks && "gifting" === ns,
        os = ws.config.tiers.filter((ss => "needsHyper" === ws.tileState({
          tier: ss.tier,
          track: "hyper"
        }))).length,
        Zs = Gs.size > 0;
      return (0, Ps.jsxs)("div", {
        className: Es()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: bs,
          SeasonPassScreenPlaceholder: ws.placeholder
        }),
        children: [(0, Ps.jsx)(oZ, {
          view: ws,
          claiming: Zs,
          tabs: null !== Ks ? {
            value: ns,
            onChange: cs
          } : null
        }), bs && (0, Ps.jsx)(QU, {
          seasonId: ws.state.seasonId,
          config: Ks,
          accruing: (0, uZ.l)(ws)
        }, ws.state.seasonId), !bs && us && (0, Ps.jsx)(CU, {}), !bs && !us && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)(vZ, {
            view: ws,
            claimingKeys: Gs,
            hyperWaitingCount: os,
            onClaim: rU
          }), (0, Ps.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, Ps.jsx)(bZ, {
              count: ws.claimable.length,
              claiming: Zs
            }), (0, Ps.jsx)(zZ, {
              waitingCount: os,
              hasHyperRank: ws.state.hasHyperRank,
              accruing: (0, uZ.l)(ws)
            })]
          })]
        })]
      })
    }

    function rU(ss) {
      gE.b.claim(ss).catch((ss => {
        console.error("Failed to claim season pass reward", ss)
      }))
    }
    var DU = Gs(3774),
      yU = Gs(37460),
      FU = Gs(5346),
      zU = Gs(37462);
    const OU = (0, Gs(4096).d)() ? {
        Label: (0, us.lazy)((() => Promise.all([Gs.e(287), Gs.e(350), Gs.e(286), Gs.e(297), Gs.e(351), Gs.e(349)]).then((() => Gs(45341))).then((ss => ({
          default: ss.AchievementsTabLabel
        }))))),
        Shown: (0, us.lazy)((() => Promise.all([Gs.e(287), Gs.e(350), Gs.e(286), Gs.e(297), Gs.e(351), Gs.e(349)]).then((() => Gs(45341))).then((ss => ({
          default: ss.AchievementsTabShown
        }))))),
        Body: (0, us.lazy)((() => Promise.all([Gs.e(287), Gs.e(350), Gs.e(286), Gs.e(297), Gs.e(351), Gs.e(349)]).then((() => Gs(45341)))))
      } : null,
      IU = ss => {
        let {
          action: ws,
          padAction: Gs
        } = ss;
        const {
          isTouchScreen: us
        } = (0, Is.t)(["isTouchScreen"]), ns = (0, zn.E)();
        return us && !ns ? null : (0, Ps.jsx)(Mn.c, {
          className: "EverythingMenuTabKey",
          noaAction: ws,
          padHidesKey: !0,
          padMenuShortcut: Gs
        })
      },
      eU = (0, us.memo)((function() {
        const {
          t: ss
        } = (0, bs.B)(), {
          gameState: ws,
          openEverythingMenuName: Gs,
          crosshairGameView: cs,
          everythingMenuOverLoadingScreen: Ks
        } = (0, Is.t)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: os
        } = (0, ls.d)(), Us = (0, gE.j)(), xs = (0, Zw.usePurchasesAllowed)(), qs = (0, tw.H)(), {
          view: ks
        } = (0, HG.B)(), Qs = "dot" === qs || null === qs && "ready" === (null === ks || void 0 === ks ? void 0 : ks.kind), Ms = (ss, ws) => (0, Ps.jsx)(IU, {
          action: ss,
          padAction: ws
        }), [Cs, ms] = (0, us.useState)(null), [rs, Ds] = (0, us.useState)(null), ys = (0, us.useRef)(null), Fs = (0, us.useRef)(null);
        (0, us.useEffect)((() => {
          var ss;
          const ws = null === (ss = Fs.current) || void 0 === ss ? void 0 : ss.querySelector(".EverythingMenuTabActive");
          null === ws || void 0 === ws || ws.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [Gs]);
        const zs = {
            ..."inGame" === ws ? {} : (0, Zs.lb)({
              focusOnClick: !1
            }),
            ...OE.g
          },
          Os = ss => {
            const ws = (0, IE.f)((ws => {
              (0, Zs.ib)(ws.currentTarget), Is.e.set({
                openEverythingMenuName: ss
              })
            }), "pointerup");
            return {
              ...zs,
              onPointerDown: ss => {
                zs.onPointerDown(ss), ws.onPointerDown(ss)
              },
              onPointerUp: ss => {
                zs.onPointerUp(ss), ws.onPointerUp(ss)
              },
              onClick: ws.onClick
            }
          },
          es = OU && (0, Ps.jsx)("div", {
            ...Os(wG.C),
            "data-pad-tab": !0,
            "data-pad-selected": Gs === wG.C ? "true" : void 0,
            className: Es()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: Gs === wG.C
            }),
            children: (0, Ps.jsx)(us.Suspense, {
              fallback: null,
              children: (0, Ps.jsx)(OU.Label, {})
            })
          }),
          Bs = null !== Gs;
        (0, us.useEffect)((() => {
          Gs === wG.u.CUSTOMISATION ? (0, aw.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, DU.g)()
          }) : null === Gs && Is.e.get("everythingMenuOverLoadingScreen") && Is.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Gs]);
        const Hs = Gs !== wG.u.COSMETIC_SHOP && !cs,
          hs = Gs === wG.u.SHOP;
        async function Ss() {
          await async function() {
            if (!Cs) return;
            await Cs(), ms(null)
          }(), Is.e.set({
            openEverythingMenuName: null
          })
        }
        const ts = (0, us.useRef)(null),
          Rs = (0, us.useCallback)((() => null !== ts.current && (0, Io.d)(ts.current)), []);

        function Ws() {
          Rs() || Ss()
        }(0, us.useEffect)((() => (0, Ij.F)(Rs)), [Rs]);
        const Vs = (0, us.useMemo)((() => "inGame" === ws ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              (0, Oo.b)()
            }
          } : (0, Ts.isDiscordClient)() ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              sG.bloxdSdkManager.discordActivity().then((ss => {
                ss.exit("User exited the game")
              }))
            }
          } : null), [ws, ss]),
          Ls = Bs && !cs,
          ps = "inGame" !== ws,
          vs = Ls && ps,
          Ys = ps || Gs === wG.C;
        (0, us.useLayoutEffect)((() => {
          if (vs) return Is.e.set({
            menuCoversPage: !0
          }), () => {
            Is.e.set({
              menuCoversPage: !1
            })
          }
        }), [vs]);
        const as = (0, us.useRef)(null),
          fs = Ls && !(0, Ij.f)(Gs) && "inGame" === ws;
        (0, yU.h)(as, fs, ".EverythingMenuBackButton", "leave"), (0, yU.h)(as, fs, ".EverythingMenuBody", "menu");
        const Ns = (0, Ps.jsx)("div", {
          className: Es()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== rs
          }),
          onClick: Ws,
          children: (0, Ps.jsx)(Zs.n, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Ps.jsx)(eE.e, {
          showing: Bs,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: hs,
          doGameplayStartStopOnShow: "inGame" === ws,
          children: (0, Ps.jsx)(HE.b, {
            className: Es()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Ks
            }),
            show: Ls,
            children: (0, Ps.jsx)(BE.b, {
              close: Ws,
              togglePointerLock: !1,
              closeClassnameList: null !== rs ? oj : void 0,
              closeOnPressBackground: Uj,
              children: (0, Ps.jsxs)("div", {
                className: "EverythingMenu",
                ref: as,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Ys ? "1" : "0.85"
                },
                children: [!(0, Ij.f)(Gs) && (0, Ps.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Ps.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Vs && (0, Ps.jsx)(Zs.d, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: Vs.onClick,
                      children: Vs.text
                    }), (0, Ps.jsx)(sZ.i, {}), Bs && xs && (0, Ps.jsx)("div", {
                      ...zs,
                      className: "EverythingMenuWallet",
                      title: ss("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, tw.n)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Ps.jsx)(zo.h, {})
                    })]
                  }), (0, Ps.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Fs,
                    "data-pad-tabs": "1",
                    children: [(0, Ps.jsxs)("div", {
                      ...Os(wG.u.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Gs === wG.u.SETTINGS ? "true" : void 0,
                      className: Es()("EverythingMenuTab", {
                        EverythingMenuTabActive: Gs === wG.u.SETTINGS
                      }),
                      children: [ss("general:settings"), Ms("OpenSettings", "pause")]
                    }), (0, Ps.jsxs)("div", {
                      ...Os(wG.u.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": Gs === wG.u.CUSTOMISATION ? "true" : void 0,
                      className: Es()("EverythingMenuTab", {
                        EverythingMenuTabActive: Gs === wG.u.CUSTOMISATION
                      }),
                      children: [ss("general:player"), Ms("OpenCharacterCustomization")]
                    }), gs.featureFlags.useSocialFeatures && (0, Ps.jsxs)("div", {
                      ...Os(wG.u.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": Gs === wG.u.SOCIAL ? "true" : void 0,
                      className: Es()("EverythingMenuTab", {
                        EverythingMenuTabActive: Gs === wG.u.SOCIAL
                      }),
                      ...(0, aw.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, Gs === wG.u.SOCIAL),
                      children: [ss("socialBar:social"), (0, Ps.jsx)(wZ.b, {})]
                    }), Us && (0, Ps.jsx)("div", {
                      ...Os(wG.u.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Gs === wG.u.SEASON_PASS ? "true" : void 0,
                      className: Es()("EverythingMenuTab", {
                        EverythingMenuTabActive: Gs === wG.u.SEASON_PASS
                      }),
                      children: (0, Mb.G)(ss, Us.seasonId)
                    }), es && OU && (0, Ps.jsx)(us.Suspense, {
                      fallback: es,
                      children: (0, Ps.jsx)(OU.Shown, {
                        children: es
                      })
                    }), (0, HG.s)(ks) && (0, Ps.jsxs)("div", {
                      ...Os(wG.u.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": Gs === wG.u.COSMETIC_SHOP ? "true" : void 0,
                      className: Es()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: Gs === wG.u.COSMETIC_SHOP
                      }),
                      children: [(0, Ps.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ss("store:title")
                      }), "new" === qs && (0, Ps.jsx)(lb, {}), Qs && (0, Ps.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === ws && (0, Ps.jsxs)("div", {
                      ...Os(wG.u.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": Gs === wG.u.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Es()("EverythingMenuTab", {
                        EverythingMenuTabActive: Gs === wG.u.LOBBY_LEADERBOARD
                      }),
                      children: [ss("general:lobby"), Ms("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Ps.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Ns
                  })]
                }), (0, Ij.f)(Gs) && null === rs && Ns, (0, Ij.f)(Gs) && null !== rs && (0, ns.createPortal)(Ns, rs), (0, Ps.jsxs)("div", {
                  ref: ts,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, Ps.jsx)(ME, {
                    show: Gs === wG.u.SETTINGS,
                    setBeforeResumeCallback: ms
                  }), (0, Ps.jsx)(yE, {
                    show: Gs === wG.u.CUSTOMISATION
                  }), (0, Ps.jsx)(tK.Provider, {
                    value: Ds,
                    children: (0, Ps.jsx)(us.Suspense, {
                      fallback: null,
                      children: (0, Ps.jsx)(rj, {
                        show: Gs === wG.u.SHOP
                      })
                    })
                  }), (0, Ps.jsx)(Tj, {
                    show: Gs === wG.u.LOBBY_LEADERBOARD
                  }), xs && (0, Ps.jsx)(Fo, {
                    show: Gs === wG.u.COSMETIC_SHOP
                  }), !xs && (0, Ps.jsx)(Po, {
                    show: Gs === wG.u.COSMETIC_SHOP
                  }), (0, Ps.jsx)(Ao, {
                    show: Gs === wG.u.SOCIAL
                  }), (0, Ps.jsx)(MU, {
                    show: Gs === wG.u.SEASON_PASS
                  }), OU && Gs === wG.C && (0, Ps.jsx)(us.Suspense, {
                    fallback: null,
                    children: (0, Ps.jsx)(OU.Body, {})
                  })]
                }), (0, Ps.jsx)(us.Suspense, {
                  fallback: null,
                  children: (0, Ps.jsx)(zU.i, {})
                }), !(0, gs.isMobileApp)() && (0, FU.h)() && (0, TE.e)(os.getPlayerRanks()) && (0, Ps.jsx)(HE.b, {
                  ref: ys,
                  className: Es()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: hs
                  }),
                  show: Hs,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Ps.jsx)(eo.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: ys
                    },
                    showing: Bs && Hs,
                    verticalAlign: "center",
                    horizontalAlign: hs ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37416: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs,
      h: () => Qs
    });
    Gs(37422);
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1389),
      Ks = Gs(1733),
      bs = Gs(4216),
      os = Gs(1656),
      Zs = Gs(3850),
      Us = Gs(4513),
      Ps = Gs(2850),
      xs = Gs(1481);

    function qs(ss) {
      let {
        endsAt: ws,
        className: Gs,
        children: us
      } = ss;
      return (0, xs.jsxs)("span", {
        className: cs()("NewPlayerDealClock", Gs),
        children: [(0, xs.jsx)(os.e, {
          name: "hourglass"
        }), (0, xs.jsx)(bs.f, {
          toTime: ws
        }), us]
      })
    }

    function ks(ss) {
      let {
        offered: ws,
        needsLogin: Gs,
        busy: us,
        highlight: ns,
        lit: bs,
        onBuy: os
      } = ss;
      const {
        t: qs
      } = (0, Es.B)(), {
        pack: ks
      } = ws, Qs = (0, Us.d)(ws.package);
      return (0, xs.jsxs)("div", {
        className: cs()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ns
        }),
        children: [(0, xs.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [bs && (0, xs.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, xs.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, xs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, xs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, xs.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, xs.jsx)("img", {
            src: Ps.c[ws.tier],
            alt: "",
            draggable: !1
          }), (0, xs.jsx)("span", {
            className: "NewPlayerDealTag",
            children: qs("newPlayerDeal:tag")
          })]
        }), (0, xs.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, xs.jsx)(Zs.d, {
            className: "NewPlayerDealPackAmount",
            amount: ks.gems
          }), (0, xs.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: qs("newPlayerDeal:split", {
              usual: ks.usualGems.toLocaleString(),
              bonus: (ks.gems - ks.usualGems).toLocaleString()
            })
          })]
        }), (0, xs.jsx)(Ks.q, {
          className: "NewPlayerDealBuy",
          loading: us,
          onClick: os,
          ariaLabel: qs("newPlayerDeal:buyLabel", {
            amount: ks.gems.toLocaleString(),
            price: Qs
          }),
          children: qs(Gs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Qs
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        view: ws,
        needsLogin: Gs,
        busy: ns,
        highlight: Ks,
        lit: bs = !1,
        limitBelow: os = !0,
        onBuy: Zs
      } = ss;
      const {
        t: Us
      } = (0, Es.B)();
      return (0, xs.jsxs)("div", {
        className: cs()("NewPlayerDealPacks", ws.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ws.packs.map(((ss, ws) => (0, xs.jsxs)(us.Fragment, {
          children: [ws > 0 && (0, xs.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, xs.jsx)("i", {})
          }), (0, xs.jsx)(ks, {
            offered: ss,
            needsLogin: Gs,
            busy: ns,
            highlight: Ks === ss.pack.packageId,
            lit: bs,
            onBuy: () => {
              Zs(ss)
            }
          })]
        }, ss.pack.packageId))), os && (0, xs.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, xs.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Us("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37431: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => rs,
      e: () => ys
    });
    Gs(37422);
    var us = Gs(4306),
      ns = Gs(1781),
      cs = Gs(4295),
      Es = Gs(4335),
      Ks = Gs(4364),
      bs = Gs(4318),
      os = Gs(1389),
      Zs = Gs(1618),
      Us = Gs(1311),
      Ps = Gs(1733),
      xs = Gs(1656),
      qs = Gs(3850),
      ks = Gs(4230),
      Qs = Gs(4191),
      Ms = Gs(4198),
      ls = Gs(4204),
      Cs = Gs(1481);
    const ms = new Ks.c(bs.getBillingClient, bs.addPurchaseRecordListener);

    function gs(ss, ws) {
      null !== ss && (0, Qs.q)(ss) || ((0, ns.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ws.pack.packageId}`
      }), null !== ss && (0, Qs.y)(ss), rs(ws.pack.gems))
    }

    function rs(ss) {
      Zs.NotificationProvider.showCustomPopup({
        body: ws => (0, Cs.jsx)(Ds, {
          gems: ss,
          close: ws
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Ds(ss) {
      let {
        gems: ws,
        close: Gs
      } = ss;
      const {
        t: us
      } = (0, os.B)();
      return (0, Cs.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Cs.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Cs.jsx)(xs.e, {
            name: "circle-check"
          }), (0, Cs.jsx)(qs.d, {
            amount: ws
          }), (0, Cs.jsx)("span", {
            children: us("newPlayerDeal:added")
          })]
        }), (0, Cs.jsx)(Ps.q, {
          className: "NewPlayerDealAddedOk",
          onClick: Gs,
          children: us("general:ok")
        })]
      })
    }

    function ys(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Gs
      } = (0, Us.d)(), ns = (ss, Gs) => {
        ws(), (0, cs.c)(ss, Gs, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ks,
        notice: os,
        buy: Zs
      } = (0, Es.d)(ns), Ps = (0, bs.usePageBillingEligible)(Gs), xs = (0, Ms.j)(), qs = null === xs ? !Ps : xs.guest && !Gs.isLoggedIn();
      return {
        purchaseUnderWay: Ks,
        notice: os,
        needsLogin: qs,
        buyPack: function(ws, cs) {
          (0, Qs.F)("new_player_deal.buy", (0, ls.c)(ws.arm, ss, cs.pack.packageId)), null === xs ? Zs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(cs), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, ws, Gs) {
              const ns = (0, Qs.c)(ws);
              switch (ss.kind) {
                case "completed":
                  gs(ns, Gs);
                  break;
                case "pending":
                case "blocked":
                  ms.followForPage(ss.intentId, (() => {
                    ks.premiumCurrencyWalletStore.refresh(), gs(ns, Gs)
                  }));
                  break;
                case "unknownPackage":
                  (0, Qs.O)(ws, null);
                  break;
                case "failed":
                  ss.errorKey === us.c.newPlayerDealUnavailable && (0, Qs.O)(ws, null)
              }
            }(ss, Gs, cs)
          })) : qs ? ns(cs.pack.packageId, null) : gs((0, Qs.c)(Gs), cs)
        }
      }
    }
  },
  37331: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1781),
      Es = Gs(1773),
      Ks = Gs(2467),
      bs = Gs(2277),
      os = Gs(1481);

    function Zs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Us(ss) {
      var ws, Gs;
      let {
        title: us,
        buttonText: Us,
        onClick: Ps,
        analyticsClick: xs,
        touchPressOn: qs,
        compact: ks = !1
      } = ss;
      return (0, os.jsxs)("div", {
        className: ns()("ShopHyperOffer", {
          Compact: ks
        }),
        "data-pad-focusable": !0,
        ...(0, cs.getAnalyticsClickAttributes)(xs),
        ...qs ? (0, Es.f)(Ps, qs) : {
          onClick: Ps
        },
        children: [(0, os.jsx)(Ks.d, {
          className: "ShopHyperOfferLogo"
        }), (0, os.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, os.jsx)(bs.b, {
            text: null !== (ws = Zs(us)) && void 0 !== ws ? ws : ""
          })
        }), !ks && void 0 !== Us && (0, os.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, os.jsx)(bs.b, {
            text: null !== (Gs = Zs(Us)) && void 0 !== Gs ? Gs : ""
          })
        })]
      })
    }
  },
  37162: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Qs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(6452),
      Es = Gs(1389),
      Ks = Gs(1656),
      bs = Gs(1733),
      os = Gs(1798),
      Zs = Gs(1618),
      Us = Gs(4056),
      Ps = Gs(1481);
    const xs = {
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

    function qs(ss) {
      let {
        platform: ws
      } = ss;
      const Gs = "youtube" === ws;
      return (0, Ps.jsxs)("span", {
        className: ns()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Gs
        }),
        children: [Gs && (0, Ps.jsx)(Us.e, {
          variant: "white"
        }), !Gs && (0, Ps.jsx)(Ks.e, {
          name: xs[ws].icon,
          kit: "brands"
        })]
      })
    }

    function ks(ss) {
      let {
        platform: ws,
        link: Gs,
        editable: us,
        userContext: ns,
        onLinksUpdated: Us
      } = ss;
      const {
        t: ks
      } = (0, Es.B)(), Qs = xs[ws];
      if (!Gs && !us) return null;

      function Ms() {
        var ss;
        if (!ns || !Us) return;
        Zs.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Qs.name
            }
          },
          prefixText: cs.u[ws],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Gs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await os.e.setSocialLink(ns, ws, ss.value) : await os.e.clearSocialLink(ns, ws), Us()
          } catch (Gs) {
            console.error("Failed to update social link", Gs), Zs.NotificationProvider.showAlertPopup({
              title: Gs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Gs) {
        const ss = `@${Gs.handle}`;
        return (0, Ps.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Qs.color
          },
          href: Gs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ps.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ps.jsx)(qs, {
              platform: ws
            }), (0, Ps.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ps.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), us && (0, Ps.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, bs.lb)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), Ms()
            },
            children: (0, Ps.jsx)(Ks.e, {
              name: "pen-to-square"
            })
          }), !us && (0, Ps.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ps.jsx)(Ks.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ps.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Qs.color
        },
        ...(0, bs.lb)(),
        onClick: () => {
          Ms()
        },
        children: [(0, Ps.jsx)(qs, {
          platform: ws
        }), (0, Ps.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ps.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Qs.name
          }), (0, Ps.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ks("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ps.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ps.jsx)(Ks.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        socialLinks: ws,
        editable: Gs = !1,
        userContext: us,
        onLinksUpdated: ns
      } = ss;
      if (!Gs && 0 === ws.length) return null;
      const Es = new Map(ws.map((ss => [ss.platform, ss]))),
        Ks = Gs ? cs.r : ws.map((ss => ss.platform));
      return (0, Ps.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ps.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ks.map((ss => (0, Ps.jsx)(ks, {
            platform: ss,
            link: Es.get(ss),
            editable: Gs,
            userContext: us,
            onLinksUpdated: ns
          }, ss)))
        })
      })
    }
  },
  37373: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1481);

    function Es(ss) {
      let {
        owned: ws,
        total: Gs
      } = ss;
      return Gs <= 1 ? null : (0, cs.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Gs
        }, ((ss, Gs) => (0, cs.jsx)("span", {
          className: ns()("TierPip", {
            Filled: Gs < ws
          })
        }, Gs)))
      })
    }
  },
  37412: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(67),
      ns = Gs(5767);

    function cs() {
      const [ss, ws] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        let ss = !0;
        return (0, ns.c)().then((() => {
          ss && ws(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  37444: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(2309),
      ns = Gs(1798);
    const cs = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, ws) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [us, ns] of ws) this.pending.set(us, ns);
        if (null !== this.timer) return;
        const Gs = this.lastSentAt + 1100 - Date.now();
        Gs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const ws = Array.from(this.pending, (ss => {
          let [ws, Gs] = ss;
          return {
            au: ws,
            fu: Gs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ns.e.updateCosmetics(ss, ws).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Es(ss, ws) {
      for (const [Gs, us] of ws) ss.setPlayerCosmetics(Gs, us);
      if (null === us.gameBridge.latest("connectedGame").websocketUrl) cs.save(ss, ws);
      else
        for (const [Gs, ns] of ws) us.gameBridge.send("updateMyCosmetic", {
          au: Gs,
          fu: ns
        })
    }
  },
  37255: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      h: () => qs
    });
    Gs(37259);
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(37246);

    function Ks(ss, ws) {
      return Math.max(1, Math.round(ss * ws))
    }

    function bs(ss, ws) {
      const Gs = ws * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        us = function(ss, ws) {
          if (ss.lines) return Ks(ss.lineThickness, ws) % 2;
          if (ss.dot) return Ks(ss.dotSize, ws) % 2;
          return os(ss, ws) % 2
        }(ss, ws),
        ns = Zs(ss.lineThickness * Gs, us),
        cs = Ks(ss.lineLength, Gs),
        Es = Math.round(ss.gap * Gs),
        bs = ss.outline > 0 ? Ks(ss.outline, Gs) : 0,
        Ps = [];
      if (ss.lines && (Ps.push({
          x: ns + Es,
          y: 0,
          w: cs,
          h: ns,
          arm: "right"
        }), Ps.push({
          x: -Es - cs,
          y: 0,
          w: cs,
          h: ns,
          arm: "left"
        }), Ps.push({
          x: 0,
          y: ns + Es,
          w: ns,
          h: cs,
          arm: "down"
        }), ss.tStyle || Ps.push({
          x: 0,
          y: -Es - cs,
          w: ns,
          h: cs,
          arm: "up"
        }), 0 === Es && Ps.push({
          x: 0,
          y: 0,
          w: ns,
          h: ns
        })), ss.dot) {
        const ws = Zs(ss.dotSize * Gs, us),
          cs = ss.lines && 0 === Es && ss.dotSize > ss.lineThickness ? Math.max(ws, ns + 2) : ws,
          Ks = (ns - cs) / 2;
        Ps.push({
          x: Ks,
          y: Ks,
          w: cs,
          h: cs
        })
      }
      const xs = Ps.map((ss => ({
        ...ss,
        x: ss.x - bs,
        y: ss.y - bs,
        w: ss.w + 2 * bs,
        h: ss.h + 2 * bs
      })));
      let qs = null,
        ks = null;
      if (ss.circle) {
        const ws = Ks(ss.circleThickness, Gs),
          cs = function(ss, ws) {
            return ss + (ss % 2 === ws ? 0 : 1)
          }(os(ss, Gs), us),
          Es = (ns - cs) / 2;
        qs = Us(Es, cs, ws), bs > 0 && (ks = Us(Es - bs, cs + 2 * bs, ws + 2 * bs))
      }
      return {
        cell: ns,
        fills: Ps,
        outlines: bs > 0 ? xs : [],
        ring: qs,
        ringOutline: ks
      }
    }

    function os(ss, ws) {
      return Math.round(ss.circleRadius * ws * 2 + Ks(ss.circleThickness, ws))
    }

    function Zs(ss, ws) {
      return Math.max(2 - ws, 2 * Math.round((ss - ws) / 2) + ws)
    }

    function Us(ss, ws, Gs) {
      const us = 2 * Gs >= ws - 1;
      return {
        x: ss,
        y: ss,
        size: ws,
        border: Math.min(Gs, Math.floor(ws / 2)),
        filled: us
      }
    }
    var Ps = Gs(1481);
    const xs = 1.4;

    function qs(ss, ws) {
      return ss && ws ? `scale(${xs})` : "scale(1)"
    }

    function ks(ss) {
      return "classic" === ss.settings.style ? (0, Ps.jsx)(ls, {
        ...ss
      }) : (0, Ps.jsx)(Fs, {
        ...ss
      })
    }
    const Qs = .125;

    function Ms(ss, ws) {
      const Gs = {};
      if (ss.color !== Es.g.color && (Gs.color = (0, Es.m)(ss.color)), ss.opacity !== Es.g.opacity && (Gs.opacity = ss.opacity / 100), ss.outline !== Es.g.outline || ss.outlineColor !== Es.g.outlineColor) {
        const ws = ss.outline,
          us = (0, Es.m)(ss.outlineColor);
        Gs.textShadow = ws > 0 ? `-${ws}px 0 ${us}, 0 ${ws}px ${us}, ${ws}px 0 ${us}, 0 -${ws}px ${us}` : "none"
      }
      if (ss.size !== Es.g.size) {
        const us = ss.size / 100;
        Gs.fontSize = ws ? `calc(max(1.3rem, 18px) * ${us})` : `calc(1.3rem * ${us})`, Gs.marginTop = `-${Qs}em`, Gs.transformOrigin = `50% calc(50% + ${Qs}em)`
      }
      return Gs
    }

    function ls(ss) {
      let {
        settings: ws,
        touch: Gs,
        inPreview: us,
        inEditor: cs,
        pressed: Es = !1,
        pressRef: Ks
      } = ss;
      return (0, Ps.jsx)("div", {
        className: ns()("Crosshair", {
          Touch: Gs,
          CrosshairInPreview: us,
          CrosshairInEditor: cs || us
        }),
        ref: Ks,
        style: {
          transform: qs(Es, ws.growOnClick),
          ...Ms(ws, Gs)
        },
        children: "+"
      })
    }

    function Cs(ss, ws) {
      return ss / ws + "px"
    }

    function ms(ss, ws, Gs, us) {
      return {
        ...Ds(ss, ws, Gs),
        width: Cs(ss.w, Gs),
        height: Cs(ss.h, Gs),
        background: us
      }
    }

    function gs(ss, ws, Gs) {
      return {
        left: Cs(ss.x, ws),
        top: Cs(ss.y, ws),
        width: Cs(ss.size, ws),
        height: Cs(ss.size, ws),
        borderWidth: Cs(ss.border, ws),
        borderColor: Gs,
        background: ss.filled ? Gs : void 0
      }
    }
    const rs = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Ds(ss, ws, Gs) {
      const [us, ns] = ss.arm ? rs[ss.arm] : [0, 0], cs = Math.round(ws * Gs);
      return {
        left: Cs(ss.x + us * cs, Gs),
        top: Cs(ss.y + ns * cs, Gs)
      }
    }

    function ys(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function Fs(ss) {
      let {
        settings: ws,
        inPreview: Gs,
        inEditor: us,
        pressed: Ks = !1,
        spread: os,
        spreadRef: Zs
      } = ss;
      const Us = (0, cs.useRef)(null),
        {
          box: qs,
          dpr: ks
        } = function(ss) {
          const [ws, Gs] = (0, cs.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, cs.useLayoutEffect)((() => {
            const ws = ss.current;
            if (!ws) return;
            const us = () => {
              const ss = ws.getBoundingClientRect(),
                us = window.devicePixelRatio || 1;
              Gs((ws => ws.dpr === us && ws.box.left === ss.left && ws.box.top === ss.top && ws.box.width === ss.width && ws.box.height === ss.height ? ws : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: us
              }))
            };
            us();
            const ns = new ResizeObserver(us);
            return ns.observe(ws), window.addEventListener("resize", us), window.addEventListener("scroll", us, !0), () => {
              ns.disconnect(), window.removeEventListener("resize", us), window.removeEventListener("scroll", us, !0)
            }
          }), [ss]), ws
        }(Us),
        Qs = (0, cs.useRef)(ks);
      Qs.current = ks;
      const Ms = bs(ws, ks, Ks && ws.growOnClick ? xs : 1),
        ls = function(ss, ws, Gs) {
          const us = Math.round((ss.left + ss.width / 2) * Gs - ws / 2),
            ns = Math.round((ss.top + ss.height / 2) * Gs - ws / 2);
          return {
            x: us / Gs - ss.left,
            y: ns / Gs - ss.top
          }
        }(qs, Ms.cell, ks),
        Cs = (0, Es.m)(ws.color),
        rs = (0, Es.m)(ws.outlineColor),
        Fs = (0, cs.useRef)(0);
      (0, cs.useLayoutEffect)((() => {
        if (Zs) return Zs.current = ss => {
          var ws;
          Fs.current = ss, null === (ws = Us.current) || void 0 === ws || ws.querySelectorAll("[data-arm]").forEach((ws => {
            Object.assign(ws.style, Ds(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(ws), ss, Qs.current))
          }))
        }, () => {
          Zs.current = null
        }
      }), [Zs]);
      const zs = null !== os && void 0 !== os ? os : Fs.current;
      return (0, Ps.jsx)("div", {
        ref: Us,
        className: ns()("CrosshairShapes", {
          CrosshairInPreview: Gs,
          CrosshairInEditor: us || Gs,
          CrosshairSpreads: void 0 !== Zs
        }),
        children: (0, Ps.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ls.x,
            top: ls.y,
            opacity: ws.opacity / 100
          },
          children: (0, Ps.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Ms.ringOutline && (0, Ps.jsx)("div", {
              className: "CrosshairRing",
              style: gs(Ms.ringOutline, ks, rs)
            }), Ms.outlines.map(((ss, ws) => (0, Ps.jsx)("div", {
              className: "CrosshairPart",
              ...ys(ss),
              style: ms(ss, zs, ks, rs)
            }, `o${ws}`))), Ms.ring && (0, Ps.jsx)("div", {
              className: "CrosshairRing",
              style: gs(Ms.ring, ks, Cs)
            }), Ms.fills.map(((ss, ws) => (0, Ps.jsx)("div", {
              className: "CrosshairPart",
              ...ys(ss),
              style: ms(ss, zs, ks, Cs)
            }, `f${ws}`)))]
          })
        })
      })
    }
  },
  37267: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      d: () => Qs,
      g: () => ks
    });
    var us = Gs(37246);
    const ns = "XH1-",
      cs = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Es = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ks = ["color", "outlineColor"],
      bs = 1 + 3 * Ks.length + Es.length + 1,
      os = Math.ceil(8 * bs / Math.log2(62)),
      Zs = ns.length + os;

    function Us(ss) {
      let ws = 90;
      for (const Gs of ss) ws = 31 * ws + Gs & 255;
      return ws
    }
    const Ps = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      xs = BigInt(Ps.length);

    function qs(ss, ws) {
      let Gs = 0n;
      for (const ns of ss) {
        const ss = Ps.indexOf(ns);
        if (ss < 0) return null;
        Gs = Gs * xs + BigInt(ss)
      }
      if (Gs >> BigInt(8 * ws) !== 0n) return null;
      const us = [];
      for (let ns = 0; ns < ws; ns++) us.unshift(Number(0xffn & Gs)), Gs >>= 8n;
      return us
    }

    function ks(ss) {
      let ws = "shapes" === ss.style ? 1 : 0;
      cs.forEach(((Gs, us) => {
        ss[Gs] && (ws |= 1 << us + 1)
      }));
      const Gs = [ws];
      for (const ns of Ks) {
        const ws = (0, us.k)(ns, ss[ns]);
        Gs.push(ws >> 16 & 255, ws >> 8 & 255, 255 & ws)
      }
      for (const ns of Es) {
        const {
          min: ws,
          step: cs
        } = us.e[ns];
        Gs.push(Math.round(((0, us.k)(ns, ss[ns]) - ws) / cs))
      }
      return Gs.push(Us(Gs)), ns + function(ss, ws) {
        let Gs = 0n;
        for (const ns of ss) Gs = Gs << 8n | BigInt(ns);
        let us = "";
        for (let ns = 0; ns < ws; ns++) us = Ps[Number(Gs % xs)] + us, Gs /= xs;
        return us
      }(Gs, os)
    }

    function Qs(ss) {
      for (const ws of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${os}})`, "gi"))) {
        const ss = Ms(qs(ws[1], bs));
        if (ss) return ss
      }
      return null
    }

    function Ms(ss) {
      if (!ss || ss.length !== bs || Us(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const ws = ss[0],
        Gs = {
          ...us.g,
          style: 1 & ws ? "shapes" : "classic"
        };
      cs.forEach(((ss, us) => {
        Gs[ss] = 0 !== (ws & 1 << us + 1)
      }));
      let ns = 1;
      for (const us of Ks) Gs[us] = ss[ns] << 16 | ss[ns + 1] << 8 | ss[ns + 2], ns += 3;
      for (const cs of Es) {
        const {
          min: ws,
          step: Es
        } = us.e[cs];
        Gs[cs] = (0, us.k)(cs, ws + ss[ns] * Es), ns++
      }
      return Gs
    }
  },
  37246: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      g: () => ns,
      k: () => cs,
      m: () => os,
      q: () => bs,
      s: () => Zs,
      v: () => Ks,
      x: () => Es
    });
    const us = {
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
      ns = Object.freeze({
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

    function cs(ss, ws) {
      var Gs;
      const {
        min: cs,
        max: Es,
        step: Ks
      } = us[ss];
      if (!Number.isFinite(ws)) return ns[ss];
      const bs = (null !== (Gs = String(Ks).split(".")[1]) && void 0 !== Gs ? Gs : "").length,
        os = Number((Math.round(ws / Ks) * Ks).toFixed(bs));
      return Math.min(Es, Math.max(cs, os))
    }

    function Es(ss, ws, Gs) {
      const us = "number" === typeof Gs ? cs(ws, Gs) : Gs;
      return {
        ...ss,
        [ws]: us
      }
    }

    function Ks(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ns).every((us => Gs.includes(us) || ss[us] === ws[us]))
    }

    function bs(ss) {
      return Ks(ss, ns)
    }

    function os(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function Zs(ss) {
      const ws = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return ws ? parseInt(ws[1], 16) : null
    }
  },
  37271: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      g: () => Us,
      i: () => Ps,
      m: () => xs
    });
    var us = Gs(67),
      ns = Gs(41),
      cs = Gs(37267),
      Es = Gs(37246);
    const Ks = "crosshairCode";
    let bs = null;
    const os = new Set;

    function Zs() {
      if (null === bs) {
        var ss;
        const ws = ns.f.getItem(Ks);
        bs = null !== (ss = "string" === typeof ws ? (0, cs.d)(ws) : null) && void 0 !== ss ? ss : Es.g
      }
      return bs
    }

    function Us(ss) {
      bs = ss, (0, Es.q)(ss) ? ns.f.removeItem(Ks) : ns.f.setItem(Ks, (0, cs.g)(ss));
      for (const ws of os) ws()
    }

    function Ps(ss) {
      return os.add(ss), () => {
        os.delete(ss)
      }
    }

    function xs() {
      const [ss, ws] = (0, us.useState)(Zs);
      return (0, us.useEffect)((() => {
        const ss = () => {
          ws(Zs())
        };
        return ss(), Ps(ss)
      }), []), ss
    }
  },
  37375: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      h: () => Es,
      k: () => cs
    });
    var us = Gs(67);
    const ns = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var ws;
        return null !== (ws = this.inFlight.get(ss)) && void 0 !== ws ? ws : 0
      }
      setInFlight(ss, ws) {
        this.getInFlight(ss) !== ws && (this.inFlight.set(ss, ws), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = this.landings.get(ss)) || void 0 === Gs ? void 0 : Gs.at(-1)) && void 0 !== ws ? ws : null
      }
      hasLanding(ss, ws) {
        var Gs, us;
        return null !== (Gs = null === (us = this.landings.get(ss)) || void 0 === us ? void 0 : us.includes(ws)) && void 0 !== Gs && Gs
      }
      addLanding(ss, ws) {
        var Gs;
        const us = null !== (Gs = this.landings.get(ss)) && void 0 !== Gs ? Gs : [];
        return this.landings.set(ss, [...us, ws]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== ws))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function cs(ss, ws) {
      const [Gs, cs] = (0, us.useState)((() => ns.getInFlight(ss)));
      return (0, us.useLayoutEffect)((() => {
        const ws = () => {
          cs(ns.getInFlight(ss))
        };
        return ws(), ns.subscribe(ws)
      }), [ss]), Math.max(0, ws - Gs)
    }

    function Es(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, us.useLayoutEffect)((() => {
        if (Gs) return ns.addLanding(ss, ws.current)
      }), [ss, ws, Gs])
    }
  },
  37283: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => Es,
      i: () => bs,
      j: () => os,
      l: () => Ks
    });
    var us = Gs(100),
      ns = Gs(2110);
    const cs = ".bloxdreplay",
      Es = "application/octet-stream";

    function Ks() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${cs}`
    }

    function bs() {
      return !(0, us.isMobileApp)()
    }

    function os(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks();
      return (0, ns.b)(new Blob([ss], {
        type: Es
      }), ws), ws
    }
  },
  37492: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => cs
    });
    var us = Gs(11531);
    let ns = {
      open: async () => {
        throw new Error(us.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function cs(ss) {
      ns = ss
    }

    function Es() {
      return ns
    }
  },
  11531: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => os,
      j: () => Zs,
      n: () => bs
    });
    var us = Gs(25);
    const ns = 1500,
      cs = 1e3,
      Es = {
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
      Ks = new Set(Object.values(Es).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function bs(ss) {
      return ss instanceof Error && Ks.has(ss.message) ? ss.message : void 0
    }

    function os(ss) {
      us.j.bo("hideBottomMessage", ss.text)
    }

    function Zs(ss) {
      var ws;
      const Gs = null !== (ws = ss.timeoutMs) && void 0 !== ws ? ws : "Error" === ss.type ? ns : cs;
      us.j.bo("showBottomMessage", {
        message: ss.text,
        timeoutLength: Gs,
        type: ss.type
      })
    }
  },
  37240: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => ns
    });
    var us = Gs(22);

    function ns(ss, ws) {
      return ss && !ws
    }

    function cs() {
      return ns(us.e.get("isTouchScreen"), us.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37381: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => ls,
      E: () => Ps,
      H: () => bs,
      L: () => Zs,
      O: () => Ms,
      d: () => cs,
      g: () => ns,
      k: () => Ks,
      l: () => Us,
      n: () => os,
      r: () => Es,
      v: () => qs,
      z: () => ks
    });
    var us = Gs(418);
    const ns = "bedwarsHud:",
      cs = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Es(ss) {
      if ("" !== ss) return {
        "--team": (0, us._)(ss),
        "--teamText": (0, us.cb)(ss)
      }
    }

    function Ks(ss) {
      return `${(0,us.X)(ss)} Bed`
    }

    function bs(ss) {
      const ws = /^_?(\w+) Bed$/.exec(ss);
      return ws ? (0, us.Q)(ws[1]) : null
    }

    function os(ss, ws) {
      return ss(`${ns}team_${ws}`)
    }

    function Zs(ss, ws) {
      return [...ss.filter((ss => {
        let [Gs] = ss;
        return Gs === ws
      })), ...ss.filter((ss => {
        let [Gs] = ss;
        return Gs !== ws
      }))]
    }

    function Us(ss, ws) {
      return ss(`${ns}phase_${ws}`)
    }

    function Ps(ss) {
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
    const xs = new Set(["armour", "damage", "generator"]);

    function qs(ss, ws, Gs) {
      return xs.has(ws) ? ss(`${ns}upgrade_${ws}`, {
        level: (0, us.S)(Gs)
      }) : ss("alarm" === ws && Gs >= 2 ? `${ns}upgrade_recallAlarm` : `${ns}upgrade_${ws}`)
    }

    function ks(ss) {
      return ss.chest ? null : cs.map((ws => {
        let Gs = 0;
        for (const ns of ss.player) {
          var us;
          if ((null === ns || void 0 === ns ? void 0 : ns.name) === ws) Gs += null !== (us = ns.amount) && void 0 !== us ? us : 1
        }
        return Gs
      })).join(",")
    }

    function Qs(ss) {
      return ss.split(",").map(Number)
    }

    function Ms(ss, ws) {
      const Gs = null === ws ? void 0 : Qs(ws);
      return Object.fromEntries(cs.map(((ws, us) => {
        var ns;
        const cs = ss[ws],
          Es = null !== (ns = null === cs || void 0 === cs ? void 0 : cs.amount) && void 0 !== ns ? ns : 0,
          Ks = null === cs || void 0 === cs ? void 0 : cs.inventoryAmount;
        return [ws, Gs && void 0 !== Ks ? Math.max(0, Es + Gs[us] - Ks) : Es]
      })))
    }

    function ls(ss, ws) {
      const Gs = Qs(ws);
      return cs.every(((ws, us) => {
        var ns;
        return (null === (ns = ss[ws]) || void 0 === ns ? void 0 : ns.inventoryAmount) === Gs[us]
      }))
    }
  },
  37202: (ss, ws, Gs) => {
    function us(ss, ws) {
      return ss && !ws
    }
    Gs.d(ws, {
      d: () => us
    })
  },
  37224: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(1510);

    function ns() {
      var ss, ws;
      return null !== (ss = null === (ws = screen.orientation) || void 0 === ws ? void 0 : ws.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const cs = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ns() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ns(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, us.Yx)(new Error("Game view size held for 60 s"))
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
        let ws = !1;
        return () => {
          if (ws && this.isHeld()) return null;
          const Gs = ss();
          return ws ||= null !== Gs, Gs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  37157: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ls,
      f: () => os,
      g: () => ks,
      h: () => qs
    });
    var us = Gs(676),
      ns = Gs(1454),
      cs = Gs(1396),
      Es = Gs(1315),
      Ks = Gs(2088);
    const bs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function os(ss) {
      return bs[ss]
    }

    function Zs(ss) {
      return (0, Ks.b)(ss) ? "outdated" : ss instanceof us.c ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Us(ss, ws, Gs) {
      return (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${cs.clientSideServerUrls.indexUrl}${ws}`, Gs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", ws, ss), {
        outcome: "failed",
        failure: Zs(ss)
      })))
    }

    function Ps(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function xs(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function qs(ss) {
      const ws = await Us(ss, "/index/name/random", {});
      return Ps(ws) ? ws : "err" in ws ? xs(ws.err) : (ss.setPlayerName(ws.name), {
        outcome: "changed",
        name: ws.name
      })
    }
    async function ks(ss, ws) {
      const Gs = await Us(ss, "/index/name/update", {
        name: ws
      });
      return Ps(Gs) ? Gs : "err" in Gs ? xs(Gs.err) : Gs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(ws), {
        outcome: "changed",
        name: ws
      })
    }

    function Qs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const us = 1 === ws ? 1 : 10 ** (ws - 1),
        cs = String(us + Math.floor(Gs() * (10 ** ws - us)));
      return `${ss.slice(0,ns.i-ws)}${cs}`
    }
    const Ms = [1, 2, 3, 4];
    async function ls(ss, ws) {
      const Gs = await ks(ss, ws);
      if ("taken" !== Gs.outcome) return Gs;
      for (const us of Ms) {
        const Gs = Qs(ws, us),
          ns = await ks(ss, Gs);
        if ("taken" !== ns.outcome) return ns
      }
      return {
        outcome: "taken"
      }
    }
  },
  37233: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => bs
    });
    var us = Gs(22);
    const ns = 24,
      cs = "farNametags",
      Es = 1e5;

    function Ks() {
      var ss;
      return null === (ss = us.e.get("showDistantNametags")) || void 0 === ss || ss
    }

    function bs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(cs),
          ws = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(ws) && ws >= 0 ? Math.min(ws, Es) : null
      }()) && void 0 !== ss ? ss : Ks() ? 0 : ns
    }
  },
  37236: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      h: () => Ps,
      k: () => Zs
    });
    var us = Gs(884),
      ns = Gs(100),
      cs = Gs(755),
      Es = Gs(980);
    const Ks = new Set(["mali_bifrost"]);

    function bs() {
      return !1
    }

    function os() {
      if (Es.g) return;
      const ss = (0, ns.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, Es.c)("webgl_default")) return;
        return ss => "qualcomm" === (0, ns.normaliseGpuVendor)((0, cs.c)(ss).vendor)
      }
      const ws = (0, us.r)();
      return null !== ws && Ks.has(ws) ? (0, Es.c)("bifrost_webgl2") ? void 0 : ss => (0, us.n)((0, cs.c)(ss).vendor, ws) : (0, Es.c)("webgl_default") ? void 0 : bs
    }

    function Zs(ss, ws) {
      return "override" === ss ? () => !0 : "setting" === ss ? Us : ws()
    }

    function Us(ss) {
      const {
        vendor: ws,
        architecture: Gs
      } = (0, cs.c)(ss);
      return "powervr_rogue" !== (0, us.j)(ws, Gs) || "powervr_b_d" === (0, us.r)()
    }
    async function Ps(ss) {
      try {
        const ws = Zs(ss ? "setting" : "default", os),
          Gs = navigator.gpu;
        if (void 0 === ws || ws === bs || void 0 === Gs) return !1;
        const us = await (0, cs.k)(Gs, {
          seed: !1,
          compatibility: ws
        });
        return "string" !== typeof us && us.compatibility && !(0, cs.h)(us.adapter)
      } catch (ws) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ws), !1
      }
    }
  },
  37389: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => Es
    });
    const us = [{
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

    function ns(ss) {
      let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const ws = ss < 0 ? "-" : "",
            Gs = Math.abs(ss);
          return Gs >= 10 ? `${ws}${Gs.toFixed(1).replace(/\.0$/,"")}` : `${ws}${Gs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ws = BigInt(Math.floor(ss))
      } else ws = ss;
      const ns = ws < 0n ? -ws : ws,
        cs = ws < 0n ? "-" : "",
        Es = ns.toString();
      if (Es.length <= Gs) return `${cs}${Es}`;
      const Ks = 3 * Math.floor((Es.length - 1) / 3);
      if (Ks < 3) return `${cs}${Es}`;
      if (Ks > 3 * us.length) {
        const ss = Es[0],
          ws = Es.slice(1, 3).replace(/0+$/, "");
        return `${cs}${ws?`${ss}.${ws}`:ss}e${Es.length-1}`
      }
      const {
        threshold: bs,
        suffix: os
      } = us[us.length - Ks / 3], Zs = ns / bs, Us = Number(1000n * (ns % bs) / bs), Ps = Number(Zs) + Us / 1e3;
      let xs;
      return xs = Ps >= 100 ? Math.floor(Ps).toString() : Ps >= 10 ? Ps.toFixed(1).replace(/\.0$/, "") : Ps.toFixed(2).replace(/\.?0+$/, ""), `${cs}${xs}${os}`
    }
    const cs = us.map((ss => {
      let {
        threshold: ws,
        suffix: Gs
      } = ss;
      return {
        threshold: Number(ws),
        suffix: Gs
      }
    })).filter((ss => {
      let {
        threshold: ws
      } = ss;
      return Number.isFinite(ws)
    }));

    function Es(ss) {
      const ws = Math.abs(ss),
        Gs = ss < 0 ? "-" : "";
      for (const {
          threshold: us,
          suffix: ns
        }
        of cs)
        if (ws >= us) {
          const ss = ws / us;
          if (ss >= 1e3) return `${Gs}${ws.toExponential(2).replace("e+","e")}`;
          let cs;
          return cs = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${Gs}${cs}${ns}`
        } return `${Gs}${ws}`
    }
  },
  37319: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      g: () => Ps,
      j: () => Us,
      m: () => Es,
      q: () => os,
      s: () => bs
    });
    var us = Gs(418);
    const ns = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      cs = {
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

    function Es(ss) {
      var ws;
      return null !== (ws = cs[ss]) && void 0 !== ws ? ws : {
        translationKey: ""
      }
    }
    const Ks = {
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

    function bs(ss) {
      return ns.includes(ss)
    }

    function os(ss) {
      var ws;
      return !0 === (null === ss || void 0 === ss || null === (ws = ss.customAttributes) || void 0 === ws ? void 0 : ws.cannotEnchant)
    }

    function Zs(ss, ws) {
      const {
        max: Gs
      } = Ks[ss].at(-1);
      return ws <= Gs
    }

    function Us(ss) {
      const ws = Math.sin(ss / 80),
        Gs = ss => {
          if (ss <= 0) return 0;
          if (ss > 1) return 1;
          let ws = 0;
          const Gs = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let us = 0; us < Gs.length; us++) {
            ws += (us % 2 === 0 ? 1 : -1) * Gs[us] * Math.pow(ss, 2 + us) / (2 + us)
          }
          return 72 * ws
        },
        us = .3 - .78 * ws,
        ns = .5 - .78 * ws,
        cs = .6 - .7 * ws,
        Es = .8 - .6 * ws;
      let Ks = Gs(us),
        bs = Gs(ns) - Ks,
        os = Gs(cs) - bs - Ks,
        Zs = Gs(Es) - os - bs - Ks;
      us < .041 && (bs /= 1 - Ks, os /= 1 - Ks, Zs /= 1 - Ks, Ks = 0), ns < .041 && (Ks /= 1 - bs, os /= 1 - bs, Zs /= 1 - bs, bs = 0), cs < .041 && (Ks /= 1 - os, bs /= 1 - os, Zs /= 1 - os, os = 0), Es < .041 && (Ks /= 1 - Zs, bs /= 1 - Zs, os /= 1 - Zs, Zs = 0);
      return {
        commonProb: Ks,
        uncommonProb: bs,
        rareProb: os,
        epicProb: Zs,
        legendaryProb: 1 - (Zs + os + bs + Ks)
      }
    }

    function Ps(ss, ws) {
      const {
        min: Gs,
        max: ns
      } = Ks[ss][ws], cs = us.b.sampleUniformIntDistribution(Gs, ns, "includeMax");
      return {
        ...Us(cs),
        level: cs
      }
    }
  },
  37437: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = 10
  },
  37300: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      e: () => ns,
      i: () => Ks,
      m: () => cs,
      q: () => Es
    });
    const us = 4194304,
      ns = 16777216,
      cs = 25,
      Es = 4096,
      Ks = 8192
  },
  37291: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      f: () => bs,
      j: () => ns,
      m: () => Ks,
      n: () => Es,
      p: () => Zs,
      t: () => os,
      x: () => Us
    });
    var us = Gs(37300);
    const ns = "/v1/part",
      cs = "/v1/finish",
      Es = "/v1/release",
      Ks = "/v1/relay",
      bs = us.d,
      os = 6e4,
      Zs = 15e3;

    function Us(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  37259: () => {},
  37422: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);