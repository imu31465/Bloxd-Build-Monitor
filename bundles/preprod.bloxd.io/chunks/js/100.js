export const id = 100;
export const ids = [100, 250];
export const modules = {
  36808: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      f: () => Es,
      j: () => qs,
      k: () => Ns
    });
    var fs = xs(4020),
      Bs = xs(4024),
      Gs = xs(1646),
      Ys = xs(1418),
      Xs = xs(1331),
      rs = xs(1518);

    function Es(ss, ds) {
      return null === ss ? null : {
        collected: new Set(ss.collected),
        ownedPacks: ds
      }
    }

    function qs(ss, ds, xs) {
      return null !== ss && !(0, fs.h)(Bs.d, ds, xs, ss.collected, ss.ownedPacks)
    }

    function Ns(ss, ds) {
      return Object.entries(ds).some((ds => {
        let [xs, fs] = ds;
        return qs(ss, xs, fs)
      }))
    }

    function Ks(ss) {
      let {
        locked: ds,
        children: xs
      } = ss;
      return ds ? (0, rs.jsx)(ws, {
        children: xs
      }) : xs
    }

    function ws(ss) {
      var ds;
      let {
        children: xs
      } = ss;
      const {
        t: fs
      } = (0, Ys.I)(), {
        userContext: Bs
      } = (0, Xs.d)(), Es = null !== (ds = Bs.dailyDrop) && void 0 !== ds && ds.hidden ? fs("dailyDrop:lockedFromHidden") : fs("dailyDrop:lockedFrom");
      return (0, rs.jsx)(Gs.e, {
        tooltipInner: (0, rs.jsx)(rs.Fragment, {
          children: Es
        }),
        children: xs
      })
    }
  },
  36504: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      EverythingMenu: () => rN
    });
    var fs = xs(66),
      Bs = xs(88),
      Gs = xs(1311),
      Ys = xs.n(Gs),
      Xs = xs(1676),
      rs = xs(1418),
      Es = xs(2570),
      qs = xs(1774),
      Ns = xs(1325),
      Ks = xs(1518);

    function ws(ss) {
      return !!ss.iconElement || !!ss.faIcon
    }

    function Ls(ss) {
      var ds;
      let {
        items: xs,
        link: fs,
        onClick: Bs,
        selectedItemId: Gs,
        className: Ls,
        padStartsOnTab: Vs = !0
      } = ss;
      const {
        t: Fs
      } = (0, rs.I)(), is = (0, Ns.i)(), Os = [];
      for (const Ys of xs) {
        var ps;
        const ss = Os[Os.length - 1];
        var us;
        if (ss && ss.title === (null !== (ps = Ys.section) && void 0 !== ps ? ps : null)) ss.items.push(Ys);
        else Os.push({
          title: null !== (us = Ys.section) && void 0 !== us ? us : null,
          items: [Ys]
        })
      }
      const gs = is && xs.every(ws);
      return (0, Ks.jsxs)("div", {
        className: Ys()("MenuSideBarBody", Ls),
        "data-pad-tabs": "2",
        children: [Os.map(((ss, ds) => {
          var xs;
          return (0, Ks.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ss.title && (0, Ks.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Fs(ss.title)
            }), ss.items.map((ss => {
              var ds;
              const xs = ws(ss);
              return (0, Ks.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Gs === ss.id ? "true" : void 0,
                "data-pad-default-focus": Vs && Gs === ss.id || void 0,
                className: Ys()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Gs === ss.id
                }),
                onClick: () => {
                  Bs(ss.id)
                },
                children: [xs && (0, Ks.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (ds = ss.iconElement) && void 0 !== ds ? ds : (0, Ks.jsx)(Xs.e, {
                    name: ss.faIcon
                  })
                }), (!is || !xs) && (0, Ks.jsx)("div", {
                  children: Fs(ss.title)
                }), ss.redDot && (0, Ks.jsx)(Es.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ss.id)
            }))]
          }, null !== (xs = ss.title) && void 0 !== xs ? xs : ds)
        })), fs && (0, Ks.jsxs)("div", {
          ...(0, qs.ib)(),
          "data-pad-destructive": null === (ds = fs.padDestructive) || void 0 === ds || ds || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": gs ? Fs(fs.title) : void 0,
          title: gs ? Fs(fs.title) : void 0,
          onClick: fs.onClick,
          children: [(0, Ks.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Ks.jsx)(Xs.e, {
              name: fs.faIcon
            })
          }), !gs && (0, Ks.jsx)("div", {
            children: Fs(fs.title)
          }), !gs && (0, Ks.jsx)(Xs.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Vs = xs(5980);

    function Fs(ss) {
      let {
        columnRef: ds,
        shown: xs = !0,
        ...Bs
      } = ss;
      const Gs = (0, fs.useRef)(null),
        {
          before: rs,
          after: Es
        } = (0, Vs.f)(Gs, "y");
      return (0, fs.useLayoutEffect)((() => {
        const ss = Gs.current,
          ds = ss.querySelector(".ActiveMenuSideBarBodyTab");
        if (!ds || 0 === ss.clientHeight) return;
        const xs = parseFloat(getComputedStyle(ss).scrollPaddingTop) || 0,
          fs = ss.getBoundingClientRect(),
          Bs = ds.getBoundingClientRect();
        Bs.top < fs.top + xs ? ss.scrollTop -= fs.top + xs - Bs.top : Bs.bottom > fs.bottom - xs && (ss.scrollTop += Bs.bottom - (fs.bottom - xs))
      }), [Bs.selectedItemId, xs]), (0, Ks.jsxs)("div", {
        ref: ds,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, Ks.jsx)("div", {
          ref: Gs,
          className: Ys()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: rs,
            MenuSidebarScrollMoreBelow: Es
          }),
          children: (0, Ks.jsx)(Ls, {
            ...Bs
          })
        }), Es && (0, Ks.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, Ks.jsx)(Xs.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var is = xs(3426),
      Os = xs(1331),
      ps = xs(3847),
      us = xs(4986),
      gs = xs(117),
      es = xs(2367),
      Rs = xs(3683),
      Ss = xs(3689),
      bs = xs(2030),
      Ws = xs(1787),
      cs = xs(6799),
      Hs = xs(16),
      vs = xs(36508);

    function Us(ss) {
      let {
        setApplySettingsCallback: ds
      } = ss;
      const {
        clientEscMenuOptions: xs
      } = (0, Hs.o)(["clientEscMenuOptions"]), [Bs, Gs] = (0, fs.useState)(!1), [Ys, Xs] = (0, fs.useState)(!1), [rs, Es] = (0, fs.useState)(6400), [Ns, ws] = (0, fs.useState)(3600), [Ls, Vs] = (0, fs.useState)(!1), [Fs, is] = (0, fs.useState)(!1);

      function Os(ss) {
        const ds = "screenshot" === ss ? Xs : Gs;
        ds(!0);
        const xs = Ls ? "normals" : Fs ? "depth" : null;
        vs.devTools.downloadScene(ss, {
          width: rs,
          height: Ns,
          colouring: xs
        }).catch((ss => {
          console.error("Couldn't download the scene", ss)
        })).finally((() => {
          ds(!1)
        }))
      }
      return (0, Ks.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Ks.jsx)(cs.e, {
          label: "Disable Ambient Occlusion",
          checked: xs.disableAmbientOcclusion,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              disableAmbientOcclusion: ss
            }), ds((() => cs.o))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), vs.devTools.supports("ambientLight") && (0, Ks.jsx)(cs.l, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: xs.ambientLightIntensity,
          onChange: ss => {
            vs.devTools.setAmbientLightIntensity(ss).then((() => {
              Hs.c.setClientEscMenuOptions({
                ambientLightIntensity: ss
              })
            })).catch((ss => {
              console.error("Couldn't set the ambient light", ss)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), vs.devTools.supports("weaponRaycasts") && (0, Ks.jsx)(cs.e, {
          label: "Show Weapon Raycasts",
          checked: xs.showWeaponRaycasts,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              showWeaponRaycasts: ss
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), vs.devTools.supports("sceneDownload") && (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ks.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Ks.jsx)(cs.e, {
              label: "Apply normal-based coloring",
              checked: Ls,
              onClick: ss => {
                Vs(ss), ss && is(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Ks.jsx)(cs.e, {
              label: "Apply depth-based coloring",
              checked: Fs,
              onClick: ss => {
                is(ss), ss && Vs(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Ks.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Ks.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Ks.jsx)(bs.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, ds) => {
                  const xs = parseInt(ss) || 6400;
                  Es(xs)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: rs.toString()
              }), (0, Ks.jsx)("span", {
                children: "X"
              }), (0, Ks.jsx)(bs.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, ds) => {
                  const xs = parseInt(ss) || 3600;
                  ws(xs)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Ns.toString()
              })]
            }), (0, Ks.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Ks.jsxs)(qs.e, {
                onClick: () => {
                  Os("screenshot")
                },
                disabled: Ys,
                children: [Ys && (0, Ks.jsx)(Ws.d, {}), "Download Screenshot"]
              }), (0, Ks.jsxs)(qs.e, {
                onClick: () => {
                  Os("glb")
                },
                disabled: Bs,
                children: [Bs && (0, Ks.jsx)(Ws.d, {}), "Download GLB"]
              })]
            })]
          }), (0, Ks.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Ts = xs(10969),
      ys = xs(803),
      Zs = xs(1339),
      Cs = xs(6107),
      As = xs(36519),
      zs = xs(4759),
      as = xs(4907),
      ls = xs(1852),
      os = xs(1495),
      ms = xs(771),
      Is = xs(2527),
      Qs = xs(2657),
      ks = xs(1831),
      Ps = xs(456),
      ns = xs(705),
      Ms = xs(3698),
      ts = xs(2479);
    const hs = "store:retiredRankEnds";

    function Ds(ss) {
      let {
        until: ds,
        className: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Bs
      } = (0, rs.I)(), Gs = new Date(ds).toLocaleDateString((0, rs.q)(Bs.code, hs), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, Ks.jsx)("span", {
        className: xs,
        children: fs(hs, {
          date: Gs
        })
      })
    }
    var sj = xs(724),
      jj = xs(4940),
      dj = xs(1636),
      xj = xs(4095),
      fj = xs(4935);

    function Jj(ss) {
      let {
        preview: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), fs = (0, fj.g)(ds, "store:retiredRankRefundText");
      return (0, Ks.jsx)(Ks.Fragment, {
        children: xs("store:retiredRankRefundText", {
          time: fs,
          amount: ds.premiumCurrency.toLocaleString()
        })
      })
    }

    function Bj(ss, ds) {
      dj.NotificationProvider.showAlertPopup({
        title: ss,
        textOpts: ds,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Gj(ss, ds, xs) {
      const fs = ds instanceof sj.e ? ds.errorMessageForUser : null;
      null === fs && console.error(`Retired rank refund: ${ss} failed:`, ds), Bj(null !== fs && void 0 !== fs ? fs : xs)
    }

    function Yj(ss) {
      let {
        className: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), [Bs, Gs] = (0, fs.useState)(!1);
      return (0, Ks.jsx)(qs.g, {
        className: ds,
        loading: Bs,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Gs(!0), async function() {
            let ss;
            try {
              ss = await (0, jj.j)()
            } catch (ds) {
              return void Gj("loading the preview", ds, "store:rankCheckFailed")
            }
            if (!0 === await dj.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Ks.jsx)(Jj, {
                  preview: ss
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ss = await (0, jj.n)();
              (await Zs.userContextManager.getCurrentUserContext()).setRanks(ss.ranks), xj.premiumCurrencyWalletStore.refresh(), Bj("store:retiredRankRefunded", {
                title: {
                  amount: ss.premiumCurrency.toLocaleString()
                }
              })
            } catch (ds) {
              Gj("refunding", ds, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Gs(!1)
          }))
        },
        children: xs("store:retiredRankRefund")
      })
    }
    var Xj = xs(4943),
      rj = xs(2452),
      Ej = xs(4310),
      qj = xs(2464),
      Nj = xs(1176),
      Kj = xs(4304);
    const wj = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function Lj(ss, ds) {
      return null !== ds && void 0 !== ds ? ds : Ej.q[ss]
    }

    function Vj(ss, ds) {
      let {
        store: xs,
        managementUrl: fs
      } = ss;
      if (!(0, Ej.i)(xs)) return null;
      return {
        store: xs,
        url: xs === ds || !(0, qj.b)(ds) ? Lj(xs, fs) : null
      }
    }
    async function Fj() {
      try {
        return function(ss) {
          const ds = new Map;
          for (const {
              store: xs,
              status: fs,
              autoRenewStatus: Bs,
              managementUrl: Gs
            }
            of Object.values(ss.subscriptions)) !(0, Ej.i)(xs) || (0, Ej.m)(fs) || "willNotRenew" === Bs || ds.has(xs) || ds.set(xs, Lj(xs, Gs));
          return Array.from(ds, (ss => {
            let [ds, xs] = ss;
            return {
              store: ds,
              managementUrl: xs
            }
          }))
        }(await (0, Nj.j)((0, Kj.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ss) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ss), null
      }
    }
    var ij = xs(4297),
      Oj = xs(139),
      pj = xs(2643),
      uj = xs(1963),
      gj = xs(1477),
      ej = xs(4789);

    function Rj(ss, ds, xs) {
      const fs = ns.k[(0, ns.i)(ns.k, ds)],
        Bs = void 0 === fs ? void 0 : (0, Oj.b)(ss.entitlements, fs.entitlementId);
      return void 0 === Bs || null === Bs.expiresAt || (0, Ej.e)(Bs) <= xs ? null : Bs.willRenew && null === Bs.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Bs.expiresAt, xs)
      } : {
        renews: !1,
        at: (0, Ej.e)(Bs)
      }
    }
    var Sj = xs(4773);
    const bj = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function Wj() {
      (0, pj.h)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function cj() {
      try {
        var ss;
        const {
          offering: ds
        } = await (0, Kj.getBillingClient)().getOfferings((0, Ms.k)(ns.c.id).placementId);
        return null !== (ss = null === ds || void 0 === ds ? void 0 : ds.packages.find(Sj.isPricedPackage)) && void 0 !== ss ? ss : null
      } catch (ds) {
        return console.warn("Billing: loading the rank plan's price failed:", ds), null
      }
    }

    function Hj(ss) {
      const {
        userContext: ds
      } = (0, Os.d)(), {
        superRankInfo: xs
      } = ds, Bs = (0, rj.usePurchasesAllowed)(), Gs = (0, Ps.dd)(xs), Ys = ss && Bs && (Gs || ds.ranksMayChange), [Xs, rs] = (0, fs.useState)(null), [Es, qs] = (0, fs.useState)(!1), [Ns, Ks] = (0, fs.useState)(!1), [ws, Ls] = (0, fs.useState)(null);
      (0, fs.useEffect)((() => {
        if (!Ys) return;
        let ss = !1;
        const xs = () => {
          Promise.all([(0, Kj.getBillingClient)().getSubscriptions(), cj()]).then((xs => {
            let [fs, Bs] = xs;
            ss || (rs({
              for: ds,
              answer: fs,
              pkg: Bs
            }), qs(!1))
          }), (ds => {
            console.error("Billing: loading the player's subscriptions failed:", ds), ss || qs(!0)
          }))
        };
        xs();
        const fs = uj.b.addRefetchListener("billing", xs);
        return () => {
          ss = !0, fs()
        }
      }), [Ys, ds]);
      const Vs = Ys && Gs && null !== Xs && Xs.for === ds ? function(ss, ds, xs, fs) {
        var Bs;
        const {
          customerInfo: Gs,
          actions: Ys
        } = ss, Xs = ns.k[(0, ns.i)(ns.k, ds)], rs = void 0 === Xs ? void 0 : (0, Oj.b)(Gs.entitlements, Xs.entitlementId), Es = Rj(Gs, ds, fs);
        if (void 0 === rs || null === Es) return null;
        const qs = Object.entries(Gs.subscriptions).find((ss => {
          let [, ds] = ss;
          return ds.productId === rs.productId && ds.store === rs.store && !(0, Ej.m)(ds.status)
        }));
        if (void 0 === qs) return null;
        const [Ns, Ks] = qs, ws = (0, rj.getBillingStore)(), Ls = (null === xs || void 0 === xs ? void 0 : xs.productId) === Ks.productId && Ks.store === ws;
        return {
          key: Ns,
          tierId: ds,
          info: Ks,
          actions: null !== (Bs = (0, Oj.b)(Ys, Ns)) && void 0 !== Bs ? Bs : bj,
          date: Es,
          pkg: Ls ? xs : null,
          storePage: Vj(Ks, ws)
        }
      }(Xs.answer, xs.tier, Xs.pkg, Date.now()) : null;

      function Fs() {
        return !(0, rj.sessionActsForAccount)(ds) && (Wj(), !0)
      }

      function is(ss) {
        ss instanceof ij.d && "loginRequired" === ss.code ? Wj() : Ls(function(ss) {
          return ss instanceof ij.d && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof ij.d && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing: a subscription action billing no longer offers:", ss), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ss), "store:subscriptionChangeFailed")
        }(ss))
      }
      return {
        subscription: Vs,
        loadFailed: Ys && Gs && Es,
        busy: Ns,
        errorKey: ws,
        change: async function(ss, xs) {
          if (null === Vs || Ns || Fs()) return;
          if (void 0 !== xs && !await xs()) return;
          Ks(!0), Ls(null);
          const fs = (0, Kj.getBillingClient)();
          try {
            const xs = await ("cancel" === ss ? fs.cancelSubscription(Vs.key) : fs.resumeSubscription(Vs.key));
            rs({
              for: ds,
              answer: xs,
              pkg: Vs.pkg
            }), (0, ej.h)()
          } catch (Bs) {
            is(Bs)
          } finally {
            Ks(!1)
          }
        },
        openManagePage: async function() {
          if (null === Vs || Ns || Fs()) return;
          const ss = window.open("", "_blank");
          Ks(!0), Ls(null);
          try {
            const ds = await (0, Kj.getBillingClient)().subscriptionManagementUrl(Vs.key, gj.h.get().getCurrentLanguageCode());
            null === ss ? window.open(ds, "_blank", "noopener") : (ss.opener = null, ss.location.href = ds)
          } catch (ds) {
            null === ss || void 0 === ss || ss.close(), is(ds)
          } finally {
            Ks(!1)
          }
        }
      }
    }
    var vj = xs(4824);

    function Uj(ss, ds) {
      return new Date(ss).toLocaleDateString(ds, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function Tj(ss) {
      var ds;
      let {
        showing: xs,
        className: fs
      } = ss;
      const {
        t: Bs,
        selectedLanguage: Gs
      } = (0, rs.I)(), {
        subscription: Es,
        loadFailed: Ns,
        busy: ws,
        errorKey: Ls,
        change: Vs,
        openManagePage: Fs
      } = Hj(xs);
      if (Ns) return (0, Ks.jsx)("div", {
        className: Ys()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", fs),
        children: Bs("store:subscriptionLoadFailed")
      });
      if (null === Es) return null;
      const {
        date: is,
        info: Os,
        actions: ps,
        pkg: us,
        storePage: gs
      } = Es, es = is.renews ? "store:renewsOn" : "store:endsOn", Rs = Uj(is.at, (0, rs.q)(Gs.code, es)), Ss = Bs((0, Ms.k)(Es.tierId).nameKey), bs = null !== Os.billingIssueDetectedAt, Ws = null === gs ? null : Bs("store:manageInStore", {
        store: wj[gs.store]
      }), cs = null !== (ds = null === gs || void 0 === gs ? void 0 : gs.url) && void 0 !== ds ? ds : null;
      return (0, Ks.jsxs)("div", {
        className: Ys()("RankSubscriptionManage", fs),
        children: [(0, Ks.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Bs(es, {
            date: Rs
          }), is.renews && null !== us && (0, rj.subscriptionsSold)() && (0, Ks.jsxs)(Ks.Fragment, {
            children: [" \xb7 ", Bs("store:pricePerMonth", {
              price: (0, vj.f)(us)
            })]
          })]
        }), bs && (0, Ks.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Ks.jsx)(Xs.e, {
            name: "triangle-exclamation"
          }), " ", Bs("store:paymentFailing", {
            rank: Ss
          })]
        }), null !== Ws && null === cs && (0, Ks.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Ws
        }), (0, Ks.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== cs && (0, Ks.jsx)(qs.g, {
            onClick: () => {
              window.open(cs, "_blank", "noopener")
            },
            children: Ws
          }), ps.manage && (0, Ks.jsx)(qs.g, {
            disabled: ws,
            onClick: () => {
              Fs()
            },
            children: Bs(bs ? "store:updatePayment" : "payments:manageSubscription")
          }), ps.resume && (0, Ks.jsx)(qs.e, {
            loading: ws,
            onClick: () => {
              Vs("resume")
            },
            children: Bs("store:resumeSubscription")
          }), ps.cancel && (0, Ks.jsx)(qs.Q, {
            loading: ws,
            onClick: () => {
              Vs("cancel", (() => async function(ss, ds, xs) {
                const fs = Date.now() >= ss.info.currentPeriodEnd;
                return !0 === await dj.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: fs ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: ds
                    },
                    subtitle: {
                      rank: ds,
                      date: xs
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(Es, Ss, Uj(Os.currentPeriodEnd, (0, rs.q)(Gs.code, "store:cancelKeepsUntil")))))
            },
            children: Bs("store:cancelSubscription")
          })]
        }), null !== Ls && (0, Ks.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Bs(Ls)
        })]
      })
    }
    var yj = xs(3438),
      Zj = xs(4098);

    function Cj(ss) {
      const {
        t: ds,
        selectedLanguage: xs
      } = (0, rs.I)(), {
        userContext: Bs
      } = (0, Os.d)(), {
        superRankInfo: Gs
      } = Bs, Ys = (0, rj.usePurchasesAllowed)(), Xs = ss && ((0, Ps.dd)(Gs) || Bs.ranksMayChange) && Ys, {
        accountId: Es,
        data: qs
      } = (0, Zj.j)(ej.e, Xs);
      if ((0, fs.useEffect)((() => {
          if (Xs) return ej.e.watchAccount(), uj.b.addRefetchListener("billing", ((ss, ds) => {
            "reconnected" === ss ? ej.e.refreshAfterReconnect(ds) : ej.e.refresh()
          }))
        }), [Xs]), !Xs || !(0, Ps.dd)(Gs) || null === qs || Es !== Bs.whamm) return null;
      const Ns = Rj(qs, Gs.tier, Date.now());
      if (null === Ns) return null;
      const Ks = Ns.renews ? "store:renewsOn" : "store:endsOn",
        ws = (0, rs.e)(xs.code, Ks, Ns.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Ls = (0, rj.getBillingStore)(),
        Vs = null !== Ls && (0, Ej.i)(Ls) ? function(ss, ds) {
          const xs = Object.values(ss.subscriptions).find((ss => ss.store === ds && !(0, Ej.m)(ss.status)));
          return void 0 === xs ? null : Lj(ds, xs.managementUrl)
        }(qs, Ls) : null;
      return {
        text: ds(Ks, {
          date: ws
        }),
        manageUrl: Vs
      }
    }
    var Aj = xs(1455),
      zj = xs(36522),
      aj = xs(1807),
      lj = xs(4318),
      oj = xs(3800);

    function mj(ss) {
      let {
        showing: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        data: fs,
        failed: Bs
      } = (0, Zj.j)(lj.d, ds);
      return 0 === (null === fs || void 0 === fs ? void 0 : fs.length) || null === fs && !Bs ? null : (0, Ks.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Ks.jsx)("div", {
          className: "AccountSettingsLabel",
          children: xs("paymentHistory:title")
        }), null === fs && Bs && (0, Ks.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: xs("paymentHistory:loadFailed")
        }), null !== fs && (0, Ks.jsx)("ul", {
          className: "PaymentHistoryList",
          children: fs.map((ss => (0, Ks.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Ks.jsx)(oj.c, {
              entry: ss
            }), (0, Ks.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Ks.jsx)("div", {
                children: (0, oj.e)(xs, ss)
              }), (0, Ks.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ss.at).toLocaleDateString(), "number" === typeof ss.orderId && ` \xb7 ${xs("paymentHistory:order",{orderId:ss.orderId})}`]
              })]
            })]
          }, (0, lj.c)(ss))))
        })]
      })
    }
    var Ij = xs(11324),
      Qj = xs(1469),
      kj = xs(1429),
      Pj = xs(1607),
      nj = xs(447),
      Mj = xs(3964);
    const tj = {
      appStore: {
        name: wj.appStore,
        ...nj.yc.appStore
      },
      googlePlay: {
        name: wj.googlePlay,
        ...nj.yc.googlePlay
      },
      discord: {
        name: wj.discord,
        ...nj.yc.discord
      }
    };

    function hj(ss) {
      let {
        warning: ds,
        subscriptions: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return null !== xs && 0 === xs.length ? (0, Ks.jsx)(Ks.Fragment, {
        children: fs(ds)
      }) : (0, Ks.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [fs(ds), null === xs && (0, Ks.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: fs("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== xs && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: fs("auth:deleteAccountStoreSubscriptions")
          }), (0, Ks.jsx)(Mj.d, {
            className: "DeleteAccountSubtitleLinks",
            links: xs.map((ss => {
              let {
                store: ds,
                managementUrl: xs
              } = ss;
              return {
                ...tj[ds],
                url: xs
              }
            }))
          })]
        })]
      })
    }

    function Dj(ss) {
      let {
        deletion: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, rs.I)(), Bs = ss => null === ss ? "" : (0, rs.e)(fs.code, ds.message, ss, {
        dateStyle: "medium"
      });
      return (0, Ks.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [xs(ds.message, {
          date: Bs(ds.erasesAt),
          until: Bs(ds.keptUntil),
          reviewDate: Bs(ds.reviewAt)
        }), (0, Ks.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: xs("auth:accountDeletionFooter")
        })]
      })
    }
    var sd = xs(6131);

    function jd(ss) {
      let {
        showing: ds
      } = ss;
      const {
        userContext: xs,
        isUserContextUpdating: Bs
      } = (0, Os.d)(), {
        t: Gs
      } = (0, rs.I)(), [Ys, Xs] = (0, fs.useState)(!1), [Es, Ns] = (0, fs.useState)(null), ws = (0, fs.useRef)(ds);
      (0, fs.useEffect)((() => (ws.current = ds, () => {
        ws.current = !1
      })), [ds]);
      const Ls = Bs || Ys;
      return (0, Ks.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Ks.jsxs)(qs.Q, {
          onClick: async function() {
            if (!Ys) {
              Xs(!0);
              try {
                const ss = await async function() {
                  const [ss, ds] = await Promise.all([Fj(), xd(xs)]);
                  if (!ws.current) return Qj.c.ok();
                  const fs = (0, os.c)(xs.getPlayerName(), !gs.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await dj.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: fs
                        }
                      },
                      subtitle: (0, Ks.jsx)(hj, {
                        warning: dd(xs.hasLogin(), ds),
                        subscriptions: ss
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: ds ? Gs("auth:deleteAccountTypedConfirm", {
                        playerName: fs
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Qj.c.ok();
                  const Bs = await (0, Zs.postJsonWithMetricsCookiesAndJsonResponse)(`${kj.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Hs.c.get("gameState")
                  }, {
                    retries: 3
                  }, xs.getMetricsCookies());
                  if (Bs.error) return Qj.c.error(Bs.error);
                  const {
                    deletion: Ys
                  } = Bs;
                  await dj.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Ks.jsx)(Dj, {
                      deletion: Ys
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, ys.isDiscordClient)() && (await Pj.l.discordActivity()).exit("User deleted their account");
                  return sd.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, Cs.d)(xs.whamm, {
                    keepStoredGuest: !0
                  }), Qj.c.ok()
                }(), ds = ss.isError() ? ss.asError().message : null;
                Ns(ds)
              } catch (ss) {
                console.error("Failed to delete account:", ss), Ns(Gs("auth:genericDeleteAccountError"))
              }
              Xs(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ls,
          children: [Ls && (0, Ks.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Ks.jsx)(Ws.d, {})
          }), Gs("auth:deleteAccount")]
        }), Es && (0, Ks.jsx)("div", {
          className: "DeleteAccountError",
          children: Es
        })]
      })
    }

    function dd(ss, ds) {
      return (0, ys.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ss ? "auth:deleteAccountLossWarning" : ds ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function xd(ss) {
      try {
        const {
          accountCreatedAt: ds
        } = await (0, Nj.j)(ks.b.getPlayerProfile(ss, {
          lowerCaseName: ss.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== ds && Date.now() - ds >= 7 * Ps.g
      } catch (ds) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", ds), !0
      }
    }
    var fd = xs(5476),
      Jd = xs(5487),
      Bd = xs(5484);

    function Gd(ss) {
      let {
        showing: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        data: fs,
        failed: Bs
      } = (0, Zj.j)(fd.d, ds), Gs = null === fs ? null : (0, fd.f)(fs);
      return (0, Ks.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Ks.jsx)("div", {
          className: "AccountSettingsLabel",
          children: xs("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Gs && !Bs && (0, Ks.jsx)(Ws.d, {}), null === Gs && Bs && (0, Ks.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [xs("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Ks.jsx)(qs.e, {
            className: "SmallTextLight",
            onClick: () => {
              fd.d.refresh()
            },
            children: xs("general:tryAgain")
          })]
        }), 0 === (null === Gs || void 0 === Gs ? void 0 : Gs.length) && (0, Ks.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: xs("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Gs && Gs.length > 0 && (0, Ks.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Gs.map((ss => {
            let {
              name: ds,
              exclusion: fs
            } = ss;
            const Bs = Bd.c[fs];
            return (0, Ks.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Ks.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: ds
              }), (0, Ks.jsx)(qs.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Jd.f)(Bs, ds, {
                    chatMessage: null
                  })
                },
                children: xs(Bd.e[Bs].text)
              })]
            }, ds)
          }))
        })]
      })
    }
    const Yd = (0, fs.memo)((function(ss) {
      var ds, xs;
      let {
        showing: Bs,
        inGame: Gs
      } = ss;
      const {
        t: Es,
        selectedLanguage: Ns
      } = (0, rs.I)(), {
        hideSocialLocationFrom: ws
      } = (0, Hs.o)(["hideSocialLocationFrom"]), Ls = (0, rj.usePurchasesAllowed)(), Vs = (0, Ij.g)();
      (0, Xj.l)();
      const Fs = (0, is.b)(),
        {
          userContext: ps,
          isUserContextUpdating: us
        } = (0, Os.d)(),
        [es, Rs] = (0, fs.useState)(null !== (ds = ps.getPlayerName()) && void 0 !== ds ? ds : ""),
        [Ss, vs] = (0, fs.useState)(null),
        Us = (0, Ps.Oc)((0, rs.q)(Ns.code, "general:timeLeft"), ps.superRankInfo),
        hs = null === (xs = Cj(Bs)) || void 0 === xs ? void 0 : xs.text,
        sj = Date.now(),
        jj = (0, ts.i)(sj),
        dj = (0, Ms.t)(sj),
        xj = (0, ts.e)(sj),
        fj = (0, Ms.k)(jj.id),
        {
          purchasing: Jj,
          error: Bj,
          purchase: Gj
        } = (0, zs.c)(as.c),
        Ej = xj && (0, Ks.jsxs)(qs.l, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, yj.q)({
              mode: "gift",
              source: "accountSettings",
              openItem: "superRank"
            })
          },
          children: [(0, Ks.jsx)(Ms.i, {}), Es(fj.giftKey)]
        }),
        qj = (0, Ms.j)(ps.getPlayerRanks(), sj),
        Nj = (0, Ms.o)(ps.superRankInfo, sj),
        Kj = jj.id !== ns.o.id || (0, Ps.dd)(ps.superRankInfo),
        wj = Kj && !qj && (0, Ps.dd)(ps.superRankInfo) ? ps.superRankInfo : null,
        Lj = Us ? Es("general:timeLeft", {
          time: Us
        }) : !(Kj && Ls) && hs,
        [Vj, Fj] = (0, fs.useState)(!1),
        [ij, Oj] = (0, fs.useState)(!1),
        pj = (0, fs.useRef)(null),
        uj = (0, fs.useRef)(null);
      (0, Ts.d)(uj, Gs);
      const gj = (0, fs.useRef)(null),
        ej = (0, Is.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Rj = ps !== Zs.NULL_USER_CONTEXT && !ps.isLoggedIn(),
        Sj = Rj && 0 !== (null === ej || void 0 === ej ? void 0 : ej.length),
        bj = Rj && !ps.hasLogin(),
        [Wj, cj] = (0, fs.useState)([]),
        [Hj, vj] = (0, fs.useState)(!1),
        Uj = ps.playerHasRank("youtuber"),
        Zj = (0, fs.useCallback)((() => ks.b.getPlayerProfile(ps, {
          lowerCaseName: ps.getPlayerName().toLowerCase()
        }).then((ss => {
          cj(ss.socialLinks)
        })).catch((ss => {
          console.error("Failed to refresh social links", ss)
        }))), [ps]);

      function lj(ss) {
        ss !== es && ((0, os.o)(ss) ? (ss = (0, os.r)(ss), vs(Es("homePage:nameCharacters"))) : vs(null), pj.current && (pj.current.value = ss), Rs(ss))
      }
      return (0, fs.useEffect)((() => (!0 === Bs ? (clearInterval(gj.current), gj.current = setInterval(Fs, 1e3)) : clearInterval(gj.current), () => {
        clearInterval(gj.current)
      })), [Bs, Fs]), (0, fs.useEffect)((() => {
        var ss;
        Rs(null !== (ss = ps.getPlayerName()) && void 0 !== ss ? ss : "")
      }), [ps]), (0, fs.useEffect)((() => {
        if (!Bs || !Uj || us) return;
        let ss = !1;
        return vj(!0), cj([]), ks.b.getPlayerProfile(ps, {
          lowerCaseName: ps.getPlayerName().toLowerCase()
        }).then((ds => {
          ss || cj(ds.socialLinks)
        })).catch((ss => {
          console.error("Failed to load social links", ss)
        })).finally((() => {
          ss || vj(!1)
        })), () => {
          ss = !0
        }
      }), [Bs, Uj, us, ps]), (0, Ks.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Gs && (0, Ks.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: Es("settingsMenu:accountSettingsInGameWarning")
        }), (0, Ks.jsxs)("div", {
          ref: uj,
          className: Ys()("AccountSettingsLockable", {
            AccountSettingsLocked: Gs
          }),
          "data-pad-ignore": Gs || void 0,
          children: [(0, Ks.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, Ks.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [Es("homePage:discordNamePopupTitle"), (0, Ks.jsxs)(ls.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, ms.j)({
                  name: ps.getPlayerName()
                }),
                onClick: () => {
                  Hs.c.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, Ks.jsx)(Xs.e, {
                  name: "arrow-up-right-from-square"
                }), " ", Es("profileCard:viewProfile")]
              })]
            }), (0, Ks.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, Ks.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [gs.featureFlags.canChangeName && (0, Ks.jsx)(bs.e, {
                  className: "EnterName",
                  placeholderText: Es("homePage:enterName"),
                  maxLength: os.i,
                  defaultValue: es,
                  onValueChange: ss => {
                    lj(ss)
                  },
                  forcedText: Vj || !gs.featureFlags.canChangeName ? es : null,
                  blurOnEnter: !0,
                  domRef: pj
                }), (0, Ks.jsx)(qs.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    lj((0, os.g)())
                  },
                  children: (0, Ks.jsx)(Xs.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !gs.featureFlags.canChangeName && (0, Ks.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, os.c)(es, !gs.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, Ks.jsx)(qs.e, {
                className: "ChooseNameButton",
                disabled: Vj || es === ps.getPlayerName(),
                onClick: () => {
                  es.length < os.m ? vs(Es("homePage:changeNameMinLengthError", {
                    length: os.m
                  })) : es.length > os.i ? vs(Es("homePage:changeNameMaxLengthError", {
                    length: os.i
                  })) : (Fj(!0), vs(null), (0, As.j)(ps, es).then((ss => {
                    Fj(!1), "taken" === ss.outcome ? vs(Es("homePage:nameTaken")) : "refused" === ss.outcome ? vs(ss.message) : "failed" === ss.outcome && vs(Es((0, As.f)(ss.failure)))
                  })))
                },
                children: Es("general:choose")
              })]
            }), Ss && (0, Ks.jsx)("div", {
              className: "ChooseAccNameError",
              children: Ss
            })]
          }), (0, Ks.jsx)(cs.e, {
            label: (() => {
              if ((0, Aj.r)(ws)) {
                const ss = (0, rs.q)(Ns.code, "general:timeLeft"),
                  ds = (0, Ps.tb)(ss, Date.now(), ws + Aj.n);
                return `${Es("settingsMenu:hideSocialLocation")} (${Es("general:timeLeft",{time:ds})})`
              }
              return Es("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ss = !(0, Aj.r)(ws);
              (0, aj.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ss ? "on" : "off"
              }), Oj(!0), ks.b.setHideSocialLocation(ps, ss).then((() => {
                Hs.c.set({
                  hideSocialLocationFrom: ss ? Date.now() : null
                })
              })).finally((() => {
                Oj(!1)
              }))
            },
            checked: (0, Aj.r)(ws),
            disabled: ij
          }), Uj && (0, Ks.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Ks.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Es("settingsMenu:socialLinks")
            }), Hj && (0, Ks.jsx)(Ws.d, {}), !Hj && (0, Ks.jsx)(zj.b, {
              socialLinks: Wj,
              editable: !0,
              userContext: ps,
              onLinksUpdated: Zj
            })]
          }), (0, Ks.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ks.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Es(Sj ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Ks.jsx)(Qs.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), gs.featureFlags.useLogin && (null !== ps.loggedInInfo || ps.isLoggedIn()) && (0, Ks.jsxs)(Ks.Fragment, {
              children: [(0, Ks.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Ks.jsxs)(qs.Q, {
                onClick: () => {
                  (0, Cs.d)(ps.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: ps.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, Ks.jsx)(Xs.e, {
                  name: "right-from-bracket"
                }), Es("auth:signOut")]
              })]
            })]
          }), null !== wj && (0, Ks.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ks.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Ks.jsx)(Ms.e, {
                tierId: wj.tier
              })
            }), (0, Ks.jsx)(Tj, {
              showing: Bs
            })]
          }), !qj && Ls && (0, Ks.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ks.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Ks.jsx)(Ms.e, {
                tierId: jj.id
              })
            }), null !== Nj && (0, Ks.jsx)(Ds, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: Nj
            }), (0, Ks.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, Ks.jsxs)(qs.l, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, yj.q)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Ks.jsx)(Ms.i, {}), Es(null !== Nj ? "store:upgradeToHyperRank" : fj.getKey)]
              }), null !== Nj && (0, Ks.jsx)(Yj, {
                className: "AccountSettingsSuperRankProlong"
              }), Ej]
            }), (0, Ks.jsx)(Ij.d, {
              ...Vs
            })]
          }), qj && (0, Ks.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Ks.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, Ks.jsx)(Ms.e, {
                tierId: jj.id
              }), Lj && (0, Ks.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", Lj, ")"]
              })]
            }), Kj && (0, Ks.jsx)(Tj, {
              showing: Bs
            }), Ls && xj && (0, Ks.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Ps.dd)(ps.superRankInfo) && (0, Ks.jsxs)(qs.l, {
                className: "AccountSettingsSuperRankProlong",
                loading: Jj,
                onClick: () => {
                  Gj(dj.id, "accountSettings")
                },
                children: [(0, Ks.jsx)(Ms.i, {}), Es("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                  days: dj.product.days,
                  price: dj.price
                })]
              }), Ej]
            }), Bj && (0, Ks.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: Es(Bj)
            }), (0, Ks.jsx)(Ij.d, {
              ...Vs
            })]
          }), (0, Ks.jsx)(mj, {
            showing: Bs
          }), gs.featureFlags.useSocialFeatures && (0, Ks.jsx)(Gd, {
            showing: Bs
          }), (0, Ks.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Ks.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Ks.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Es(Xd(bj, Sj))
              }), (0, ys.isDiscordClient)() && (0, Ks.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: Es("auth:discordActivityKickWarning")
              }), (0, Ks.jsx)(jd, {
                showing: Bs
              })]
            }), (0, Ks.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: Es(bj ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
            })]
          })]
        })]
      })
    }));

    function Xd(ss, ds) {
      return ss ? ds ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var rd = xs(36527),
      Ed = xs(5012),
      qd = xs(1755),
      Nd = xs(2421),
      Kd = xs(10938),
      wd = xs(36535);

    function Ld() {
      const {
        t: ss
      } = (0, rs.I)();
      return (0, Nd.j)("localPlayerAlive") ? (0, Ks.jsx)(Kd.c, {
        icon: "camera-alt",
        title: ss("screenshotMode:title"),
        sub: ss("screenshotMode:entrySub"),
        onClick: wd.g
      }) : null
    }
    var Vd = xs(36546);
    const Fd = (0, fs.memo)((function(ss) {
        let {
          inGame: ds
        } = ss;
        const {
          t: xs,
          selectedLanguage: fs
        } = (0, rs.I)(), {
          clientEscMenuOptions: Bs,
          showDebugOverlay: Gs,
          isTouchScreen: Ys
        } = (0, Hs.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Xs = (0, ps.g)("hideCoordinates");
        let Es = "settingsMenu:showCoordinates",
          qs = "settingsMenu:showChunkCoordinates";

        function Ns(ss) {
          const ds = new Intl.DisplayNames([ss], {
            type: "language"
          }).of(ss);
          return ds.charAt(0).toUpperCase() + ds.slice(1)
        }
        return Xs && (Es = "settingsMenu:showCoordinatesHidden", qs = "settingsMenu:showChunkCoordinatesHidden"), (0, Ks.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [ds && gs.featureFlags.canUseInviteLinks && (0, Ks.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ks.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: xs("settingsMenu:inviteLink")
            }), (0, Ks.jsx)(rd.e, {})]
          }), (0, Ks.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Ks.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: xs("settingsMenu:language")
            }), (0, Ks.jsx)(Ed.d, {
              options: Object.entries(rs.i).map((ss => {
                let [ds, xs] = ss;
                return {
                  label: (0, Ks.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Ks.jsx)("img", {
                      src: xs.flagImg,
                      alt: "flag"
                    }), (0, Ks.jsxs)("span", {
                      children: [Ns(ds), " ", (0, Ks.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", ds, ")"]
                      })]
                    })]
                  }),
                  value: ds
                }
              })),
              value: fs.code,
              onChange: ss => {
                gj.h.get().setCurrentLanguage(ss.value)
              }
            })]
          }), ds && Ys && (0, Vd.b)() && (0, Ks.jsx)(Ld, {}), !(0, gs.isMobileApp)() && (0, qd.k)() && gs.featureFlags.useForceRotateForceFullscreenOverlay && (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:disableFullscreenMode"),
            checked: Bs.disableFullscreen,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                disableFullscreen: ss
              })
            }
          }), (0, Ks.jsx)(cs.e, {
            label: xs(Es),
            checked: Bs.showCoordinates,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showCoordinates: ss
              })
            },
            disabled: Xs
          }), (0, Ks.jsx)(cs.e, {
            label: xs(qs),
            checked: Bs.showChunkCoordinates,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showChunkCoordinates: ss
              })
            },
            disabled: Xs
          }), (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:showFps"),
            checked: Bs.showFPS,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showFPS: ss
              })
            }
          }), (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:disableBunnyHopping"),
            checked: Bs.disableBunnyHopping,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                disableBunnyHopping: ss
              })
            }
          }), (0, Pj.z)() && (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:showChat"),
            checked: Bs.showChat,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showChat: ss
              })
            }
          }), (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:showDebugOverlay"),
            checked: Gs,
            onClick: ss => {
              Hs.c.set({
                showDebugOverlay: ss
              })
            }
          }), gs.featureFlags.useSocialFeatures && (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:showFriendOnlineToasts"),
            checked: Bs.showFriendOnlineToasts,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showFriendOnlineToasts: ss
              })
            }
          }), (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:showNewItemIndicator"),
            checked: Bs.showNewItemIndicator,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showNewItemIndicator: ss
              })
            }
          }), (0, Ks.jsx)(cs.e, {
            label: xs("settingsMenu:showTeamSymbols"),
            checked: Bs.showTeamSymbols,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showTeamSymbols: ss
              })
            },
            circleInfoText: xs("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Od = (0, fs.memo)((function() {
        const {
          t: ss
        } = (0, rs.I)(), {
          soundVolume: ds,
          musicVolume: xs,
          clientEscMenuOptions: fs
        } = (0, Hs.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Ks.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Ks.jsx)(cs.l, {
            name: ss("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: xs,
            onChange: ss => {
              Hs.c.set({
                musicVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Ks.jsx)(cs.l, {
            name: ss("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ds,
            onChange: ss => {
              Hs.c.set({
                soundVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Ks.jsx)(cs.e, {
            label: ss("settingsMenu:showSoundDirections"),
            checked: fs.showSoundDirections,
            onClick: ss => {
              Hs.c.setClientEscMenuOptions({
                showSoundDirections: ss
              })
            },
            circleInfoText: ss("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var pd = xs(1147),
      ud = xs(1765),
      gd = xs(3791),
      ed = xs(3778),
      Rd = xs(2699);
    const Sd = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function bd() {
      const {
        t: ss
      } = (0, rs.I)(), ds = (0, Rd.c)(), {
        mobilePushNotificationsCanAsk: xs
      } = (0, Hs.o)(["mobilePushNotificationsCanAsk"]), [Bs, Gs] = (0, fs.useState)(null), [Ys, Xs] = (0, fs.useState)(!1), [Es, Ns] = (0, fs.useState)(null), [ws, Ls] = (0, fs.useState)(!1), Vs = (0, fs.useCallback)((() => {
        (0, gd.b)().then((ss => {
          ds.current && (Gs(ss), Xs(!1))
        })).catch((ss => {
          console.error("Failed to load push notification targets:", ss), ds.current && Xs(!0)
        }))
      }), [ds]), Fs = (0, fs.useCallback)((() => {
        (0, ed.g)().then((ss => {
          ds.current && Ns((() => ss))
        }))
      }), [ds]);
      (0, fs.useEffect)((() => {
        Vs()
      }), [Vs]), (0, fs.useEffect)((() => {
        Fs()
      }), [Fs, xs]), (0, ud.e)(gd.g, Vs);
      const is = null === Bs ? [] : Object.keys(Sd).filter((ss => Bs[ss] > 0));
      return (0, Ks.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Ks.jsx)("div", {
          className: "SliderText",
          children: ss("notificationSettings:pushNotifications")
        }), null === Bs && Ys && (0, Ks.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsLoadFailed")
        }), null !== Bs && 0 === is.length && (0, Ks.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsNone")
        }), is.length > 0 && (0, Ks.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: is.map((ds => {
            var xs;
            return (0, Ks.jsx)("li", {
              children: ss(Sd[ds], {
                count: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs[ds]) && void 0 !== xs ? xs : 0
              })
            }, ds)
          }))
        }), null !== Es && (0, Ks.jsx)(qs.e, {
          className: "PushNotificationSettingsButton",
          loading: ws,
          onClick: () => {
            Ls(!0), Es().catch((ss => {
              console.error("Failed to turn on push notifications:", ss)
            })).finally((() => {
              ds.current && (Ls(!1), Fs())
            }))
          },
          children: ss("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Wd = xs(4012),
      cd = xs(3764),
      Hd = xs(2268),
      vd = xs(31);
    async function Ud() {
      return "dailyDropReminderAsked_" + (await Zs.userContextManager.getCurrentUserContext()).whamm
    }

    function Td(ss) {
      return async function(ss) {
        if (ss.remindersOn || (0, Hs.f)(Hs.c.get("gameState"))) return null;
        const ds = await Ud();
        if (null !== vd.i.getItem(ds)) return null;
        const [xs, fs] = await Promise.all([(0, ed.g)().catch((ss => (console.error("Couldn't tell whether this device can take push notifications:", ss), null))), yd()]);
        if (null === xs && !fs) return null;
        if (null !== xs && ((0, cd.d)() || (0, ed.i)())) return null;
        return {
          askedKey: ds,
          requester: xs
        }
      }(ss).catch((ss => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ss), null)))
    }

    function yd() {
      return (0, gd.b)().then((ss => ss.app + ss.browser + ss.msnPlay > 0), (ss => (console.error("Couldn't tell where push notifications reach this account:", ss), !0)))
    }
    async function Zd(ss) {
      const ds = (0, Wd.w)({
          remindersOn: !0
        }),
        xs = null === ss ? Promise.resolve() : ss(),
        [fs, Bs] = await Promise.allSettled([ds, xs]);
      "rejected" === fs.status && console.error("Failed to turn on Lucky Skin Block reminders:", fs.reason), "rejected" === Bs.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Bs.reason), "rejected" !== fs.status && "rejected" !== Bs.status || Hd.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Cd = {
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
      Ad = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function zd(ss) {
      let {
        setting: ds,
        value: xs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), Gs = (0, Rd.c)(), [Xs, Es] = (0, fs.useState)(null), [qs, Ns] = (0, fs.useState)(!1), [ws, Ls] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        "remindersOn" === ds && (0, ed.g)().then((ss => {
          Gs.current && Ls((() => ss))
        }), (ss => {
          console.error("Couldn't tell whether this device can take push notifications:", ss)
        }))
      }), [ds, Gs]), (0, Ks.jsx)(cs.e, {
        className: Ys()({
          DailyDropSettingFailed: qs
        }),
        label: Bs(Ad[ds].label),
        checked: null !== Xs && void 0 !== Xs ? Xs : xs,
        note: qs ? Bs("dailyDrop:settingFailed") : void 0,
        onClick: ss => {
          null === Xs && (Es(ss), Ns(!1), ss && null !== ws && ws().catch((ss => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ss)
          })), (0, Wd.s)("daily_drop.setting", `${Ad[ds].reportAs}_${ss?"on":"off"}`), "remindersOn" === ds && Ud().then((ss => {
            vd.i.setItem(ss, !0)
          }), (ss => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ss)
          })), (0, Wd.w)("hidden" === ds ? {
            hidden: ss
          } : {
            remindersOn: ss
          }).catch((ss => {
            console.error(`Failed to save the Lucky Skin Block's ${ds} setting:`, ss), Gs.current && Ns(!0)
          })).finally((() => {
            Gs.current && Es(null)
          })))
        }
      })
    }
    const ld = (0, fs.memo)((function() {
      const {
        t: ss
      } = (0, rs.I)(), {
        clientEscMenuOptions: ds
      } = (0, Hs.o)(["clientEscMenuOptions"]), {
        userContext: xs
      } = (0, Os.d)(), fs = xs.dailyDrop;
      return (0, Ks.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [gs.featureFlags.useSocialFeatures && (0, Ks.jsx)(cs.i, {
          label: ss("notificationSettings:friendRequests"),
          options: pd.b.map((ds => ({
            value: ds,
            label: ss(Cd[ds].label)
          }))),
          value: ds.friendRequestNotifications,
          onChange: ss => {
            Hs.c.setClientEscMenuOptions({
              friendRequestNotifications: ss
            })
          },
          circleInfoText: (0, Ks.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: pd.b.map((ds => (0, Ks.jsxs)("div", {
              children: [(0, Ks.jsx)("b", {
                children: ss(Cd[ds].label)
              }), ": ", ss(Cd[ds].info)]
            }, ds)))
          })
        }), null !== fs && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(zd, {
            setting: "remindersOn",
            value: fs.remindersOn
          }), (0, Ks.jsx)(zd, {
            setting: "hidden",
            value: fs.hidden
          })]
        }), (0, Ks.jsx)(bd, {})]
      })
    }));
    var od = xs(5911),
      md = xs(856),
      Id = xs(976),
      Qd = xs(1108),
      kd = xs(4523),
      Pd = xs(4519),
      nd = xs(36551),
      Md = xs(744),
      td = xs(19),
      hd = xs(1183),
      Dd = xs(1205),
      sx = xs(1192);

    function jx() {
      const {
        t: ss
      } = (0, rs.I)(), {
        clientEscMenuOptions: ds
      } = (0, Hs.o)(["clientEscMenuOptions"]), xs = (0, sx.m)(hd.x), Bs = (0, fs.useRef)({
        landscape: !1,
        portrait: !1
      });
      Bs.current.landscape ||= (0, Dd.c)(), Bs.current.portrait ||= (0, Dd.f)();
      const Gs = function(ss, ds, xs) {
        return ss ? ds ? ["portrait", "landscape"] : ["portrait"] : xs ? ["landscape", "portrait"] : ["landscape"]
      }(xs, Bs.current.landscape, Bs.current.portrait);
      return (0, Ks.jsx)(Ks.Fragment, {
        children: Gs.map((xs => {
          const fs = function(ss) {
              return "portrait" === ss ? "cameraFOVPortrait" : "cameraFOV"
            }(xs),
            Bs = "portrait" === xs || Gs.length > 1,
            Ys = ss("portrait" === xs ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Ks.jsx)(cs.l, {
            name: Bs ? `${ss("settingsMenu:fieldOfView")} (${Ys})` : ss("settingsMenu:fieldOfView"),
            min: hd.h,
            max: hd.g,
            step: 1,
            initValue: ds[fs],
            onChange: ss => {
              Hs.c.setClientEscMenuOptions("cameraFOVPortrait" === fs ? {
                cameraFOVPortrait: ss
              } : {
                cameraFOV: ss
              })
            }
          }, xs)
        }))
      })
    }
    var dx = xs(1015),
      xx = xs(2304),
      fx = xs(5813),
      Jx = xs(5704);
    const Bx = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function Gx(ss) {
      return Bx.has(ss) ? es.gameBridge.lookup("lR", null) : null
    }

    function Yx(ss) {
      if (!(0, Md.P)(Hs.c.get("clientEscMenuOptions")[ss])) return Hs.c.get("clientEscMenuOptions")[ss];
      const ds = Gx(ss);
      return null !== ds ? ds[Bx.get(ss)] : vd.i.getItem(ss)
    }

    function Xx(ss) {
      let ds, xs = null;
      const fs = {
        own(fs) {
          const Bs = function(ss, ds) {
            if ((0, Md.P)(vd.i.getItem(ss))) return null;
            const xs = "vertical" === Bx.get(ss) ? 1 : 0;
            return (0, xx.g)((0, fx.c)()[xs], ds[xs], (0, od.f)(ds)[xs])
          }(ss, fs);
          return void 0 !== ds && Bs === ds || (xs = Bs), xs
        },
        toSave(ss, xs, Bs) {
          const Gs = fs.own(Bs);
          return ds = function(ss, ds, xs) {
            return null !== xs && ss >= ds && xs > ss
          }(ss, xs, Gs) ? Gs : ss, ds
        }
      };
      return fs
    }

    function rx(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds;
      if ("useTouchControls" === ss) return void(0, Jx.c)(ds);
      ss in Hs.c.get("clientEscMenuOptions") && Hs.c.setClientEscMenuOptions({
        [ss]: ds
      });
      const fs = Gx(ss);
      null !== fs && es.gameBridge.send("setChunkAddDistance", {
        ...fs,
        [Bx.get(ss)]: ds
      }), vd.i.setItem(ss, xs)
    }
    var Ex = xs(5819),
      qx = xs(36556);

    function Nx() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), {
        clientEscMenuOptions: xs
      } = (0, Hs.o)(["clientEscMenuOptions"]), [Bs, Gs] = (0, fs.useState)(!1), [Ys, Xs] = (0, fs.useState)(!1), Es = () => {
        Gs((0, qx.s)()), Xs((0, Ex.d)("pixelScale"))
      };
      let qs;
      if ((0, fs.useEffect)((() => (Es(), (0, qx.C)(Es))), []), (0, ud.e)("appManagerUpdated|clientEscMenuOptions", Es), dx.D) {
        qs = xs.pixelSmoothing && (Ys || Bs) ? (0, Ks.jsx)(Kx, {
          on: !Ys
        }) : null
      }
      return (0, Ks.jsx)(cs.l, {
        name: ds("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ss = xs.pixelScale) && void 0 !== ss ? ss : 1,
        onChange: ss => {
          const ds = ss !== Hs.c.get("clientEscMenuOptions").pixelScale || (0, qx.q)();
          ds && (0, Ex.h)("pixelScale"), Hs.c.setClientEscMenuOptions({
            pixelScale: ss
          }), ds && (0, qx.e)()
        },
        circleInfoText: ds("settingsMenu:pixelScaleInfo"),
        note: Bs ? ds("settingsMenu:pixelScaleLowered") : void 0,
        format: ss => `${ss}x`,
        labelAction: qs
      })
    }

    function Kx(ss) {
      let {
        on: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)();
      return (0, Ks.jsx)(qs.Z, {
        ariaLabel: xs("settingsMenu:pixelScaleAutoLabel"),
        active: ds,
        pressed: ds,
        onClick: () => {
          ds ? (0, Ex.h)("pixelScale") : ((0, Ex.b)("pixelScale"), Hs.c.setClientEscMenuOptions({
            pixelScale: (0, gs.getDeviceDefaultPixelScale)()
          })), (0, qx.e)()
        },
        children: xs("settingsMenu:pixelScaleAuto")
      })
    }
    var wx = xs(36580),
      Lx = xs(5902),
      Vx = xs(36589);

    function Fx(ss) {
      let {
        hitFreeze: ds,
        hitFreezeFull: xs
      } = ss;
      return ds ? xs ? "full" : "light" : "off"
    }

    function ix(ss) {
      var ds, Bs, Gs;
      let {
        minChunkAddDist: Xs,
        getValue: Es,
        onChange: qs,
        setApplySettingsCallback: Ns
      } = ss;
      const {
        t: ws
      } = (0, rs.I)(), {
        clientEscMenuOptions: Ls
      } = (0, Hs.o)(["clientEscMenuOptions", "showDistantNametags"]), Vs = (0, fs.useRef)(Es("showFog")), Fs = (0, fs.useRef)(Ls.antiAliasing), is = (0, fs.useRef)(Ls.useWebGpu), [Os, us] = (0, fs.useState)(null), [es, Rs] = (0, fs.useState)(!1), [Ss, bs] = (0, fs.useState)((() => (0, Pd.f)(gs.featureFlags.settings.canUseShaderPacks))), [Ws] = (0, fs.useState)((() => Hs.c.isWebGpuDefaultOff())), [Us] = (0, fs.useState)(Id.h), [Ts] = (0, fs.useState)(Qd.f), [ys] = (0, fs.useState)((() => !0 === vd.i.getItem(nj.Kc))), [Zs] = (0, fs.useState)((() => Hs.c.isWebGpuOnStored()));
      (0, fs.useEffect)((() => {
        let ss = !1;
        return (0, gs.hasUsableWebGpuAdapter)().then((async ds => {
          const xs = ys || Zs,
            fs = !ds && dx.D && await (0, Vx.f)(xs);
          ss || (us(ds || fs), Rs(fs))
        })), (0, Pd.j)(gs.featureFlags.settings.canUseShaderPacks) && (0, kd.f)().then((async ds => {
          const fs = null !== ds && await async function(ss) {
            const [{
              isShaderPackActive: ds
            }, {
              loadPageShaderPackCompiler: fs
            }] = await Promise.all([xs.e(162).then((() => xs(8428))), Promise.all([xs.e(99), xs.e(158)]).then((() => xs(8393)))]);
            return ds(ss, await fs())
          }(ds);
          ss || bs(fs)
        })), () => {
          ss = !0
        }
      }), [ys, Zs]);
      const Cs = (!(Ss && !ys) || !es) && Os,
        As = function(ss, ds, xs, fs, Bs, Gs) {
          return Gs ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, nd.d)(xs, fs) && !0 === ds ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== ds ? "settingsMenu:newWebGpu" : Bs ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ss && !1 !== ds,
            disabled: !0 !== ds
          }
        }(Ls.useWebGpu, Cs, Ss, Ws, Us, Ts),
        zs = (Ls.useWebGpu || (0, nd.d)(Ss, Ws)) && Ss && !0 === Cs,
        as = (0, ps.g)("lightingOverride"),
        ls = !(0, Md.P)(as);
      let os = "settingsMenu:enableLighting";
      ls && (os = as ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const ms = ss => {
          var ds, xs, fs;
          const Bs = null !== (ds = ss.showFog) && void 0 !== ds ? ds : Es("showFog"),
            Gs = null !== (xs = ss.antiAliasing) && void 0 !== xs ? xs : Ls.antiAliasing,
            Ys = null !== (fs = ss.useWebGpu) && void 0 !== fs ? fs : Ls.useWebGpu,
            Xs = !dx.D && Bs !== Vs.current || Gs !== Fs.current || Ys !== is.current;
          Ns(Xs ? () => cs.o : null)
        },
        Is = (0, ps.g)("fogChunkDistanceOverride"),
        Qs = (0, ps.g)("fogBlockDistanceOverride"),
        ks = !(0, Md.P)(Is) || !(0, Md.P)(Qs),
        Ps = ks ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [ns, Ms] = (0, od.f)(Xs),
        [ts, hs] = (0, Lx.f)(Xs),
        Ds = ws("settingsMenu:chunkLoadDistanceDeviceLimit"),
        sj = ts < ns,
        jj = Math.min(null !== (ds = Es("chunkHorizAddDist")) && void 0 !== ds ? ds : Xs[0], ts),
        [dj] = (0, fs.useState)((() => Xx("chunkHorizAddDist"))),
        [xj] = (0, fs.useState)((() => Xx("chunkVertAddDist"))),
        fj = !ks && function(ss, ds) {
          return !0 === ss.showFog && ss.fogChunkDistance > ds
        }(Ls, jj);
      return (0, Ks.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Ks.jsx)(cs.l, {
          name: ws("settingsMenu:horizontalChunkLoadDistance"),
          min: Xs[0],
          max: ns,
          selectableMax: ts,
          cappedNote: Ds,
          step: 1,
          initValue: jj,
          onChange: ss => {
            !0 === Es("showFog") && ss < Es("fogChunkDistance") && qs("fogChunkDistance", ss), qs("chunkHorizAddDist", ss, dj.toSave(ss, ts, Xs)), td.k.EE("updatedChunkLoadDist")
          },
          circleInfoText: ws("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Ks.jsx)(cs.l, {
          name: ws("settingsMenu:verticalChunkLoadDistance"),
          min: Xs[1],
          max: Ms,
          selectableMax: hs,
          cappedNote: sj ? void 0 : Ds,
          step: 1,
          initValue: Math.min(null !== (Bs = Es("chunkVertAddDist")) && void 0 !== Bs ? Bs : Xs[1], hs),
          onChange: ss => {
            qs("chunkVertAddDist", ss, xj.toSave(ss, hs, Xs)), td.k.EE("updatedChunkLoadDist")
          },
          circleInfoText: ws("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Ks.jsx)(cs.e, {
          label: ws("settingsMenu:chunkFadeIn"),
          checked: Ls.chunkFadeIn,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              chunkFadeIn: ss
            })
          },
          circleInfoText: ws("settingsMenu:chunkFadeInInfo")
        }), vs.devTools.supports("chunkBorders") && (0, Ks.jsx)(cs.e, {
          label: ws("settingsMenu:showChunkBorders"),
          checked: Ls.showChunkBorders,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              showChunkBorders: ss
            })
          },
          circleInfoText: ws("settingsMenu:showChunkBordersInfo")
        }), (0, Ks.jsx)(cs.e, {
          label: ws(os),
          checked: Ls.enableLighting,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              enableLighting: ss
            })
          },
          disabled: ls
        }), (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ks.jsx)(cs.e, {
            label: ws(Ps),
            checked: Ls.showFog,
            onClick: ss => {
              ms({
                showFog: ss
              }), Hs.c.setClientEscMenuOptions({
                showFog: ss
              })
            },
            disabled: ks,
            className: Ys()({
              SettingBoxWarning: fj
            })
          }), (0, Ks.jsx)(cs.l, {
            name: ws("settingsMenu:fogChunkDistance"),
            min: Xs[0],
            max: md.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Gs = Ls.fogChunkDistance) && void 0 !== Gs ? Gs : Xs[0],
            onChange: ss => {
              Hs.c.setClientEscMenuOptions({
                fogChunkDistance: ss
              }), td.k.EE("fogChunkDistanceChanged", ss)
            },
            circleInfoText: ws("settingsMenu:fogChunkDistanceInfo"),
            disabled: ks || !1 === Es("showFog"),
            className: Ys()({
              SettingBoxWarning: fj
            })
          }), fj && (0, Ks.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: ws("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !dx.D && (0, Ks.jsx)(cs.e, {
          label: ws(zs ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !zs && Ls.disableTexAtlas,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              disableTexAtlas: ss
            })
          },
          circleInfoText: ws("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: zs
        }), (0, Ks.jsx)(jx, {}), (0, Ks.jsx)(cs.e, {
          label: ws("settingsMenu:disableViewBobbing"),
          checked: Ls.disableBobbing,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              disableBobbing: ss
            })
          },
          circleInfoText: ws("settingsMenu:disableViewBobbingInfo")
        }), dx.D && (0, Ks.jsx)(cs.i, {
          label: ws("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: ws("general:off")
          }, {
            value: "light",
            label: ws("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: ws("settingsMenu:hitFreezeFull")
          }],
          value: Fx(Ls),
          onChange: ss => {
            Hs.c.setClientEscMenuOptions({
              hitFreeze: "off" !== ss,
              hitFreezeFull: "full" === ss
            })
          },
          circleInfoText: ws("settingsMenu:hitFreezeInfo")
        }), (0, Ks.jsx)(cs.e, {
          label: ws("settingsMenu:antiAliasing"),
          checked: Ls.antiAliasing,
          onClick: ss => {
            ms({
              antiAliasing: ss
            }), (0, Ex.h)("antiAliasing"), Hs.c.setClientEscMenuOptions({
              antiAliasing: ss
            })
          },
          circleInfoText: ws("settingsMenu:antiAliasingInfo")
        }), (0, Ks.jsx)(Nx, {}), (0, Ks.jsx)(cs.e, {
          label: ws("settingsMenu:pixelSmoothing"),
          checked: Ls.pixelSmoothing,
          onClick: ss => {
            Hs.c.setClientEscMenuOptions({
              pixelSmoothing: ss
            })
          },
          circleInfoText: ws("settingsMenu:pixelSmoothingInfo")
        }), dx.D && (0, Ks.jsx)(cs.e, {
          label: ws("settingsMenu:distantNametags"),
          checked: (0, wx.c)(),
          onClick: ss => {
            Hs.c.set({
              showDistantNametags: ss
            })
          },
          circleInfoText: ws("settingsMenu:distantNametagsInfo")
        }), (0, Ks.jsx)(cs.e, {
          label: ws(As.translationKey),
          checked: As.checked,
          onClick: ss => {
            ms({
              useWebGpu: ss
            }), Hs.c.setClientEscMenuOptions({
              useWebGpu: ss
            })
          },
          circleInfoText: ws("settingsMenu:newWebGpuInfo"),
          disabled: As.disabled
        })]
      })
    }
    var Ox = xs(10916),
      px = xs(36595),
      ux = xs(10924),
      gx = xs(10972),
      ex = xs(36600);
    const Rx = {
        color: 16777215,
        name: "white"
      },
      Sx = {
        color: 0,
        name: "black"
      },
      bx = [Rx, {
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
      }, Sx],
      Wx = [Sx, Rx];

    function cx(ss) {
      return `${ss} px`
    }

    function Hx(ss) {
      return `${ss}%`
    }

    function vx(ss) {
      let {
        settings: ds,
        onChange: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)(), Bs = (ss, fs) => {
        xs((0, ex.t)(ds, ss, fs))
      }, Gs = function(ss, xs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cx;
        const {
          min: Gs,
          max: Ys,
          step: Xs
        } = ex.b[ss];
        return (0, Ks.jsx)(cs.l, {
          name: xs,
          min: Gs,
          max: Ys,
          step: Xs,
          initValue: ds[ss],
          format: fs,
          onChange: ds => {
            Bs(ss, ds)
          }
        }, ss)
      }, Ys = (ss, xs, Gs) => (0, Ks.jsx)(gx.b, {
        label: ss,
        value: (0, ex.i)(ds[xs]),
        swatches: Gs.map((ss => {
          let {
            color: ds,
            name: xs
          } = ss;
          return {
            colour: (0, ex.i)(ds),
            label: fs(`crosshairSettings:color_${xs}`)
          }
        })),
        customLabel: fs("crosshairSettings:customColor"),
        onChange: ss => {
          const ds = (0, ex.o)(ss);
          null !== ds && Bs(xs, ds)
        }
      }), Xs = ["lines", "dot", "circle"].filter((ss => ds[ss])), Es = (ss, xs, fs) => (0, Ks.jsx)(cs.e, {
        label: xs,
        checked: ds[ss],
        disabled: 1 === Xs.length && Xs[0] === ss,
        circleInfoText: fs,
        onClick: ds => {
          Bs(ss, ds)
        }
      }, ss), qs = "shapes" === ds.style;
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)(cs.i, {
          label: fs("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: fs("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: fs("crosshairSettings:styleShapes")
          }],
          value: ds.style,
          onChange: ss => {
            Bs("style", ss)
          }
        }), Ys(fs("crosshairSettings:color"), "color", bx), Gs("opacity", fs("crosshairSettings:opacity"), Hx), !qs && Gs("size", fs("crosshairSettings:size"), Hx), qs && (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Es("lines", fs("crosshairSettings:lines")), ds.lines && Gs("lineLength", fs("crosshairSettings:lineLength")), ds.lines && Gs("lineThickness", fs("crosshairSettings:lineThickness")), ds.lines && Gs("gap", fs("crosshairSettings:gap")), ds.lines && Es("tStyle", fs("crosshairSettings:tStyle"))]
        }), qs && (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Es("dot", fs("crosshairSettings:dot")), ds.dot && Gs("dotSize", fs("crosshairSettings:dotSize"))]
        }), qs && (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Es("circle", fs("crosshairSettings:circle")), ds.circle && Gs("circleRadius", fs("crosshairSettings:circleRadius")), ds.circle && Gs("circleThickness", fs("crosshairSettings:circleThickness"))]
        }), (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Gs("outline", fs("crosshairSettings:outline"), (ss => ss > 0 ? cx(ss) : fs("crosshairSettings:off"))), ds.outline > 0 && Ys(fs("crosshairSettings:outlineColor"), "outlineColor", Wx)]
        }), Es("growOnClick", fs("crosshairSettings:growOnClick")), qs && Es("forGuns", fs("crosshairSettings:forGuns"), fs("crosshairSettings:forGunsInfo"))]
      })
    }
    var Ux = xs(1501),
      Tx = xs(6225),
      yx = xs(6342),
      Zx = xs(6385),
      Cx = xs(6395);
    const Ax = ["sky", "grass", "stone", "sand", "snow", "night"],
      zx = "4rem";

    function ax(ss) {
      return {
        backgroundImage: `url(${ss})`,
        backgroundSize: `${zx} ${zx}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function lx(ss) {
      return {
        ...(() => {
          switch (ss) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return ax(Tx);
            case "stone":
              return ax(yx);
            case "sand":
              return ax(Zx);
            case "snow":
              return ax(Cx);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function ox(ss) {
      return Object.freeze({
        ...ex.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ss
      })
    }
    const mx = [{
        id: "default",
        settings: ex.e
      }, {
        id: "cross",
        settings: ox({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: ox({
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
        settings: ox({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: ox({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: ox({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: ox({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: ox({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Ix = ["growOnClick", "forGuns"];
    var Qx = xs(36609);

    function kx(ss) {
      let {
        label: ds,
        selected: xs,
        onClick: fs,
        className: Bs,
        style: Gs,
        children: Xs
      } = ss;
      return (0, Ks.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": xs,
        title: ds,
        "aria-label": ds,
        "data-pad-focusable": !0,
        className: Ys()("CrosshairBackdropSwatch", Bs, {
          Selected: xs
        }),
        style: Gs,
        onClick: fs,
        children: Xs
      })
    }

    function Px(ss) {
      let {
        backdrop: ds,
        onChange: xs,
        game: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)();
      return (0, Ks.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Bs("crosshairSettings:background"),
        children: [fs && (0, Ks.jsx)(kx, {
          label: Bs("crosshairSettings:bg_game"),
          selected: fs.selected,
          onClick: fs.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Ks.jsx)(Xs.e, {
            name: "cube"
          })
        }), Ax.map((ss => (0, Ks.jsx)(kx, {
          label: Bs(`crosshairSettings:bg_${ss}`),
          selected: !(null !== fs && void 0 !== fs && fs.selected) && ss === ds,
          style: lx(ss),
          onClick: () => {
            xs(ss)
          }
        }, ss)))]
      })
    }

    function nx(ss) {
      let {
        settings: ds,
        touch: xs,
        backdrop: fs,
        onChange: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), Xs = function(ss) {
        var ds;
        return null !== (ds = mx.find((ds => (0, ex.r)(ds.settings, ss, Ix)))) && void 0 !== ds ? ds : null
      }(ds);
      return (0, Ks.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Gs("crosshairSettings:presets"),
        children: mx.map((ss => {
          const rs = (null === Xs || void 0 === Xs ? void 0 : Xs.id) === ss.id;
          return (0, Ks.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": rs,
            "data-pad-focusable": !0,
            className: Ys()("CrosshairPreset", {
              Selected: rs
            }),
            onClick: () => {
              Bs(function(ss, ds) {
                return {
                  ...ds.settings,
                  growOnClick: ss.growOnClick,
                  forGuns: ss.forGuns
                }
              }(ds, ss))
            },
            children: [(0, Ks.jsx)("div", {
              className: "CrosshairPresetStage",
              style: lx(fs),
              children: (0, Ks.jsx)(Qx.c, {
                settings: ss.settings,
                touch: xs,
                inPreview: !0
              })
            }), (0, Ks.jsx)("div", {
              className: "CrosshairPresetName",
              children: Gs(`crosshairSettings:preset_${ss.id}`)
            })]
          }, ss.id)
        }))
      })
    }
    var Mx = xs(2021);

    function tx(ss, ds) {
      const [xs, Bs] = (0, fs.useState)(!1), Gs = () => {
        Bs(!1)
      }, [Ys, Xs] = (0, fs.useState)(!1), rs = (0, fs.useRef)({
        growOnClick: ss.growOnClick,
        forGuns: ss.forGuns
      });
      (0, fs.useEffect)((() => {
        const ds = rs.current;
        rs.current = {
          growOnClick: ss.growOnClick,
          forGuns: ss.forGuns
        }, (ss.growOnClick && !ds.growOnClick || ss.forGuns && !ds.forGuns) && Xs(!0)
      }), [ss.growOnClick, ss.forGuns]), (0, fs.useEffect)((() => {
        if (!Ys) return;
        const ss = setTimeout((() => {
          Xs(!1)
        }), 600);
        return () => {
          clearTimeout(ss)
        }
      }), [Ys]);
      const Es = xs || Ys;
      return {
        view: {
          pressed: Es,
          spread: Es && ss.forGuns && !ss.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ss => {
            !ss.target.closest(ds) && (0, Mx.b)(ss.currentTarget, ss.pointerId) && Bs(!0)
          },
          onPointerUp: Gs,
          onPointerCancel: Gs,
          onLostPointerCapture: Gs
        }
      }
    }

    function hx(ss) {
      let {
        settings: ds,
        touch: xs,
        backdrop: fs,
        className: Bs,
        children: Gs,
        label: Xs
      } = ss;
      const rs = tx(ds, ".CrosshairStageControls");
      return (0, Ks.jsxs)("div", {
        className: Ys()("CrosshairStage", Bs),
        style: lx(fs),
        ...rs.handlers,
        children: [(0, Ks.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Xs,
          children: (0, Ks.jsx)(Qx.c, {
            settings: ds,
            touch: xs,
            inPreview: !0,
            ...rs.view
          })
        }), Gs]
      })
    }
    const Dx = "crosshairFullScreen";

    function sf(ss) {
      let {
        settings: ds,
        touch: xs,
        backdrop: Gs,
        onBackdrop: Es,
        inGame: Ns,
        onChange: ws,
        onClose: Ls
      } = ss;
      const {
        t: Vs
      } = (0, rs.I)(), Fs = (0, fs.useRef)(null);
      (0, Ux.s)("popup", Fs, Ls),
      function(ss) {
        const ds = (0, fs.useRef)(ss);
        ds.current = ss, (0, fs.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Dx]: !0
          }, "");
          let ss = !1;
          const xs = () => {
            ss = !0, ds.current()
          };
          return window.addEventListener("popstate", xs), () => {
            var ds;
            window.removeEventListener("popstate", xs), !ss && null !== (ds = window.history.state) && void 0 !== ds && ds[Dx] && window.history.back()
          }
        }), [])
      }(Ls);
      const is = (0, fs.useRef)(Ls);
      is.current = Ls, (0, fs.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), is.current())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), []);
      const Os = tx(ds, ".CrosshairFullScreenPanel"),
        [ps, us] = (0, fs.useState)(!0),
        gs = ps && Ns;
      (0, fs.useEffect)((() => {
        if (gs) return Hs.c.set({
          crosshairGameView: !0
        }), () => {
          Hs.c.set({
            crosshairGameView: !1
          })
        }
      }), [gs]);
      const [es, Rs] = (0, fs.useState)(!0);
      return (0, Bs.createPortal)((0, Ks.jsxs)("div", {
        ref: Fs,
        className: "CrosshairFullScreen",
        style: gs ? void 0 : lx(Gs),
        ...Os.handlers,
        children: [(0, Ks.jsx)(Qx.c, {
          settings: ds,
          touch: xs,
          inEditor: !0,
          ...Os.view
        }), (0, Ks.jsxs)("div", {
          className: Ys()("CrosshairFullScreenPanel", {
            Collapsed: !es
          }),
          children: [(0, Ks.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Ks.jsx)(Px, {
              backdrop: Gs,
              onChange: ss => {
                us(!1), Es(ss)
              },
              game: Ns ? {
                selected: gs,
                onSelect: () => {
                  us(!0)
                }
              } : void 0
            }), (0, Ks.jsx)(qs.Z, {
              className: "CrosshairPanelToggle",
              ariaLabel: Vs(es ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Rs(!es)
              },
              children: (0, Ks.jsx)(Xs.e, {
                name: es ? "caret-up" : "pen"
              })
            }), (0, Ks.jsx)(qs.e, {
              className: "CrosshairFullScreenDone",
              onClick: Ls,
              padDefaultFocus: !0,
              children: Vs("crosshairSettings:done")
            })]
          }), es && (0, Ks.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Ks.jsx)(nx, {
              settings: ds,
              touch: xs,
              backdrop: Gs,
              onChange: ws
            }), (0, Ks.jsx)(vx, {
              settings: ds,
              onChange: ws
            })]
          })]
        })]
      }), document.body)
    }
    var jf = xs(4228),
      df = xs(36615);

    function xf(ss) {
      let {
        settings: ds,
        onChange: xs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), Gs = (0, df.j)(ds), [Es, Ns] = (0, jf.j)(), [ws, Ls] = (0, fs.useState)(!1), Vs = (0, fs.useRef)(null), [Fs, is] = (0, jf.j)(), [Os, ps] = (0, fs.useState)(!1);
      return (0, Ks.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Ks.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Ks.jsxs)(qs.Z, {
            className: Ys()("CrosshairCopy", {
              ActiveSecondaryButton: Es
            }),
            onClick: () => {
              (0, jf.g)(Gs, {
                useShareSheet: !1,
                onOutcome: ss => {
                  Ls("failed" === ss), "copied" === ss && Ns()
                }
              })
            },
            children: [(0, Ks.jsx)(Xs.e, {
              name: Es ? "check" : "copy"
            }), " ", Bs(Es ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Ks.jsx)(bs.e, {
            className: "CrosshairPaste",
            domRef: Vs,
            ariaLabel: Bs("crosshairSettings:paste"),
            placeholderText: Bs("crosshairSettings:paste"),
            onValueChange: ss => {
              const ds = (0, df.g)(ss);
              ps(!ds && ss.trim().length >= df.e), ds && (xs(ds), Vs.current.value = "", is())
            }
          })]
        }), ws && (0, Ks.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Gs,
          "aria-label": Bs("crosshairSettings:copy"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Ks.jsxs)("div", {
          "aria-live": "polite",
          children: [Os && (0, Ks.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Bs("crosshairSettings:pasteInvalid")
          }), Fs && !Os && (0, Ks.jsx)("div", {
            className: "CrosshairShareNote",
            children: Bs("crosshairSettings:applied")
          })]
        })]
      })
    }
    var ff = xs(36621);
    let Jf = "sky";

    function Bf(ss) {
      let {
        showing: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        isTouchScreen: Bs,
        gameState: Gs,
        clientEscMenuOptions: Ys
      } = (0, Hs.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Es = (0, ff.e)(), [Ns, ws] = (0, fs.useState)(Jf), Ls = ss => {
        Jf = ss, ws(ss)
      }, [Vs, Fs] = (0, fs.useState)(!1);
      return (0, fs.useEffect)((() => {
        ds || Fs(!1)
      }), [ds]), (0, Ks.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Ks.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Ks.jsx)(hx, {
            className: "CrosshairPreviewStage",
            settings: Es,
            touch: Bs,
            backdrop: Ns,
            label: xs("crosshairSettings:preview"),
            children: (0, Ks.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Ks.jsx)(Px, {
                backdrop: Ns,
                onChange: Ls
              }), (0, Ks.jsxs)(qs.Z, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Fs(!0)
                },
                children: [(0, Ks.jsx)(Xs.e, {
                  name: "expand"
                }), " ", xs("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Ks.jsx)("div", {
          className: "SettingBox",
          children: (0, Ks.jsx)(nx, {
            settings: Es,
            touch: Bs,
            backdrop: Ns,
            onChange: ff.d
          })
        }), (0, Ks.jsx)(xf, {
          settings: Es,
          onChange: ff.d
        }), Bs && (0, Ks.jsx)(ux.c, {
          note: (0, px.e)(Bs, Ys.touchActionButtons) ? xs("crosshairSettings:touchNote") : void 0
        }), (0, Ks.jsx)(vx, {
          settings: Es,
          onChange: ff.d
        }), Vs && (0, Ks.jsx)(sf, {
          settings: Es,
          touch: Bs,
          backdrop: Ns,
          onBackdrop: Ls,
          inGame: "inGame" === Gs,
          onChange: ff.d,
          onClose: () => {
            Fs(!1)
          }
        })]
      })
    }
    var Gf = xs(10918),
      Yf = xs(1717),
      Xf = xs(6790),
      rf = xs(36630),
      Ef = xs(5516),
      qf = xs(2314),
      Nf = xs(36638),
      Kf = xs(10999),
      wf = xs(1152);
    const Lf = (0, fs.memo)((function() {
      const {
        clientEscMenuOptions: ss
      } = (0, Hs.o)(["clientEscMenuOptions"]), {
        recording: ds,
        clipping: xs,
        hasClipBuffer: Bs
      } = (0, Nd.j)("replayRecorder"), Gs = (0, Nd.h)("connectedGame", (ss => ss.replay)), Xs = (0, Ef.l)(), rs = !1 === (0, ps.g)("canRecordReplays"), Es = !(0, Nf.m)();
      (0, fs.useEffect)((() => {
        es.gameBridge.send("setRecorderPrefs", {
          clipping: ss.enableClipping,
          clipSeconds: ss.clipDurationSeconds
        })
      }), [ss.enableClipping, ss.clipDurationSeconds]);
      const Ns = Xs || Gs,
        ws = !Ns && !rs && !Es,
        Ls = ds || ws,
        Vs = ws,
        Fs = Vs && xs && !ds;

      function is() {
        Ls && es.gameBridge.send("toggleRecording", null)
      }
      return (0, Ks.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Ks.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: ds ? (0, Ks.jsxs)(Ks.Fragment, {
              children: [(0, Ks.jsxs)(qs.Q, {
                className: "ReplayViewerCategoryButton",
                onClick: is,
                disabled: !Ls,
                children: [(0, Ks.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Ks.jsx)(qf.d, {
                  noaAction: "recordGame"
                })]
              }), (0, Ks.jsx)(rf.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Ks.jsxs)(qs.e, {
              className: "ReplayViewerCategoryButton",
              onClick: is,
              disabled: !Ls,
              children: [(0, Ks.jsx)("span", {
                children: "Start Recording"
              }), (0, Ks.jsx)(qf.d, {
                noaAction: "recordGame"
              })]
            })
          }), Es && (0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Kf.c.appCantSave.text
          }), rs && !Es && (0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Ns && !ds && !Es && (0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Ks.jsx)(cs.e, {
            label: "Enable clipping",
            checked: ss.enableClipping,
            disabled: !Vs,
            onClick: function(ss) {
              Vs && Hs.c.setClientEscMenuOptions({
                enableClipping: ss
              })
            },
            className: Ys()({
              SettingBoxDisabled: !Vs
            })
          }), (0, Ks.jsx)(cs.l, {
            name: "Clip duration (seconds)",
            min: wf.i,
            max: wf.g,
            step: wf.c,
            initValue: ss.clipDurationSeconds,
            onChange: function(ss) {
              Hs.c.setClientEscMenuOptions({
                clipDurationSeconds: ss
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Vs || !ss.enableClipping
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ks.jsxs)(qs.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Fs && es.gameBridge.send("saveClip", null)
            },
            disabled: !Fs,
            children: [(0, Ks.jsx)("span", {
              children: "Record clip"
            }), (0, Ks.jsx)(qf.d, {
              noaAction: "recordClip"
            })]
          }), ss.enableClipping && !Bs && Vs && !ds && (0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), ds && (0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ks.jsxs)(qs.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Ef.h)(!0), Hs.c.set({
                openEverythingMenuName: null
              })
            },
            disabled: Xs,
            children: [(0, Ks.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Ks.jsx)(qf.d, {
              noaAction: "replayViewerOpen"
            })]
          }), Xs && (0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Ks.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Ks.jsx)("iframe", {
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
    var Vf = xs(4946);

    function Ff() {
      return Promise.all([xs.e(99), xs.e(158), xs.e(156), xs.e(152)]).then((() => xs(44791))).then((ss => ({
        default: ss.ShaderPackCategory
      })), (ss => (console.error("Failed to load the shader pack settings", ss), {
        default: Of
      })))
    }

    function Of() {
      const {
        t: ss
      } = (0, rs.I)();
      return (0, Ks.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ss("shaderPack:tabLoadFailed")
      })
    }
    var pf = xs(1704),
      uf = xs(849);
    const gf = /party\s*voice/i;
    let ef = !1;

    function Rf(ss) {
      return Object.keys(ss).some((ss => ss.startsWith("__reactFiber$")))
    }
    const Sf = ".MenuSideBarBody, .MenuSideBarSection";

    function bf(ss) {
      var ds;
      return (null !== (ds = ss.textContent) && void 0 !== ds ? ds : "").replace(/\s+/g, " ").trim()
    }

    function Wf(ss) {
      for (const ds of function(ss) {
          const ds = new Set;
          for (const xs of ss.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) ds.add(xs);
          for (const xs of [ss, ...ss.querySelectorAll(Sf)])
            for (const ss of xs.children) ds.add(ss);
          return [...ds]
        }(ss))
        if (!Rf(ds) || !ds.matches(Sf) && gf.test(bf(ds))) return ds;
      return null
    }

    function Hf(ss) {
      return ss.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const vf = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Uf(ss) {
      const ds = document.createTreeWalker(ss, NodeFilter.SHOW_TEXT, {
        acceptNode: ss => {
          var ds, xs;
          return vf.has(null !== (ds = null === (xs = ss.parentElement) || void 0 === xs ? void 0 : xs.tagName.toUpperCase()) && void 0 !== ds ? ds : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Gs = ds.nextNode(); null !== Gs; Gs = ds.nextNode()) {
        var xs;
        const ss = (null !== (xs = Gs.textContent) && void 0 !== xs ? xs : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ss) {
          var fs, Bs;
          return (null !== (fs = null === (Bs = ss.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Bs ? void 0 : Bs[0]) && void 0 !== fs ? fs : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Tf(ss, ds) {
      const xs = Hf(ds).slice(0, 40) || "blank";
      return `${(Hf(ss.toLowerCase())||"none").slice(0,Math.max(23,uf.bb-1-xs.length))}:${xs}`.slice(0, uf.bb)
    }

    function yf(ss, ds) {
      const xs = 10 ** ds;
      return Math.round(ss * xs) / xs
    }

    function Zf(ss, ds) {
      return `${yf(ss,1)}x${yf(ds,1)}`
    }

    function Cf(ss, ds, xs, fs) {
      return `${Zf(ss,ds)}+${yf(xs,1)}+${yf(fs,1)}`
    }

    function Af() {
      var ss, ds;
      const xs = [`inner ${Zf(window.innerWidth,window.innerHeight)}`, `screen ${Zf(window.screen.width,window.screen.height)}`],
        fs = window.visualViewport;
      fs && xs.push(`visual ${Cf(fs.width,fs.height,fs.offsetLeft,fs.offsetTop)}@${yf(fs.scale,2)}`), xs.push(`dpr ${yf(window.devicePixelRatio,2)}`, "fullscreen " + ((0, qd.r)() ? "yes" : "no"));
      const Bs = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.type;
      Bs && xs.push(`orientation ${Bs}`);
      const Gs = null !== (ds = document.getElementById("wasm-game-canvas")) && void 0 !== ds ? ds : document.getElementById("noa-canvas");
      if (Gs) {
        const ss = Gs.getBoundingClientRect(),
          ds = "hidden" === getComputedStyle(Gs).visibility ? " hidden" : "";
        xs.push(`canvas ${Cf(ss.width,ss.height,ss.left,ss.top)}${ds}`)
      } else xs.push("canvas none");
      return xs.join(" ")
    }
    let zf = null;
    const af = ["bug", "feedback"],
      lf = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      of = ["idea", "balance", "like", "dislike", "other"],
      mf = {
        bug: lf,
        feedback: of
      },
      If = ["minor", "moderate", "urgent"],
      Qf = ["image/png", "image/jpeg", "image/webp"],
      kf = [...Qf, "video/mp4", "video/webm"];
    const Pf = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      nf = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Mf = xs(36647),
      tf = xs(1446);
    const hf = 1024 * Number.parseInt("32KB", 10),
      Df = ["recentErrors", "deviceLines"];

    function sJ(ss) {
      var ds;
      return (new TextEncoder).encode(null !== (ds = JSON.stringify(ss)) && void 0 !== ds ? ds : "").length
    }

    function jJ(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ss, ds;
          const xs = null !== (ss = null === (ds = Zs.userContextManager.peekCurrentUserContext()) || void 0 === ds ? void 0 : ds.getMetricsCookies()) && void 0 !== ss ? ss : null;
          return hf - (null === xs ? 4096 : sJ(xs) + 512)
        }(),
        xs = ss;
      for (const fs of Df) {
        if (sJ(xs) <= ds) break;
        const ss = {
          ...xs.context
        };
        delete ss[fs], xs = {
          ...xs,
          context: ss
        }
      }
      return xs
    }
    var dJ = xs(750),
      xJ = xs(439),
      fJ = xs(1816),
      JJ = xs(2037),
      BJ = xs(4738),
      GJ = xs(1621),
      YJ = xs(1040);
    async function XJ(ss, ds) {
      let xs;
      const fs = new Promise((ss => {
        xs = setTimeout((() => {
          ss(!1)
        }), ds)
      }));
      try {
        return await Promise.race([ss.then((() => !0)), fs])
      } finally {
        clearTimeout(xs)
      }
    }
    var rJ = xs(1034),
      EJ = xs(1625),
      qJ = xs(2176);
    async function NJ(ss) {
      const ds = Pf,
        fs = (0, YJ.f)(),
        Bs = {
          build: "" === fs ? String(dJ.b) : `${dJ.b}+${fs}`,
          client: dx.r.client,
          site: ys.siteUsed,
          userAgent: navigator.userAgent.slice(0, ds.userAgentLength),
          language: gj.h.get().getCurrentLanguageCode()
        },
        Gs = (0, rJ.peekVisitSessionId)();
      null !== Gs && (Bs.visitSessionId = Gs);
      const Ys = (0, fJ.c)().route.slice(0, ds.routeLength);
      "" !== Ys && (Bs.route = Ys), Bs.viewport = function() {
        var ss;
        return null !== (ss = zf) && void 0 !== ss ? ss : Af()
      }().slice(0, ds.stringLength);
      const Xs = (0, BJ.l)();
      null !== Xs && (Bs.replayRecordingId = Xs);
      const rs = JJ.appBridge.appHello;
      if (rs) {
        Bs.app = {
          platform: rs.platform
        };
        const ss = [rs.appVersion, "" === rs.build ? "" : `(${rs.build})`].filter(Boolean).join(" ");
        "" !== ss && (Bs.app.version = ss.slice(0, ds.stringLength))
      }
      const Es = (0, EJ.h)();
      null !== Es.renderBackend && (Bs.renderBackend = Es.renderBackend.slice(0, ds.stringLength));
      const qs = (0, GJ.d)();
      if (null !== qs.gameNameWithVariation) {
        Bs.game = qs.gameNameWithVariation, null !== qs.lobbyName && (Bs.lobby = (0, xJ.G)(qs.lobbyName) ? String(qs.lobbyName) : "private");
        const ss = function(ss) {
          if (null !== ss) try {
            return new URL(ss).host || void 0
          } catch {
            return
          }
        }(qs.websocketUrl);
        void 0 !== ss && (Bs.serverId = ss.slice(0, ds.stringLength)), null !== Es.fps && (Bs.fps = Math.round(10 * Es.fps) / 10), null !== Es.pingMs && (Bs.pingMs = Math.round(Es.pingMs))
      } else void 0 !== ss && "" !== ss && (Bs.game = ss.slice(0, ds.stringLength));
      const Ns = function() {
        const ss = Pf.recentErrorFieldLength;
        return (0, qJ.p)().slice(-Pf.recentErrors).map((ds => {
          let {
            atMs: xs,
            kind: fs,
            code: Bs,
            message: Gs,
            fingerprint: Ys
          } = ds;
          const Xs = {
            atMs: Math.round(xs),
            kind: fs.slice(0, ss),
            code: Bs.slice(0, ss),
            message: Gs
          };
          return null !== Ys && (Xs.fingerprint = Ys), Xs
        }))
      }();
      Ns.length > 0 && (Bs.recentErrors = Ns);
      const Ks = await async function() {
        let ss;
        return await XJ((async () => {
          const ds = await xs.e(38).then((() => xs(36413)));
          await XJ(ds.clientHintsRead, 300), ss = ds.debugDeviceLines().slice(0, Pf.deviceLines).map((ss => ss.slice(0, Pf.deviceLineLength)))
        })().catch((ss => {
          console.warn("The player report's device lines didn't load", ss)
        })), 1500), ss
      }();
      return void 0 !== Ks && (Bs.deviceLines = Ks), Bs
    }
    var KJ = xs(961),
      wJ = xs(1580);
    let LJ = null,
      VJ = !1,
      FJ = null,
      iJ = 0;
    const OJ = new Set;

    function pJ() {
      return !0 === LJ && !VJ
    }

    function uJ() {
      for (const ds of [...OJ]) try {
        ds()
      } catch (ss) {
        console.warn("A player report listener threw", ss)
      }
    }

    function gJ() {
      return null !== FJ || null !== LJ || performance.now() < iJ || (FJ = (0, wJ.g)(KJ.s).catch((ss => (console.warn("The player reports flag couldn't be read", ss), null))).then((ss => {
        if (FJ = null, null === ss) return void(iJ = performance.now() + 6e4);
        const ds = pJ();
        LJ = ss, pJ() !== ds && uJ()
      }))), pJ()
    }

    function eJ(ss) {
      const {
        maxAttachments: ds,
        contentTypes: xs
      } = function(ss) {
        return ss ? {
          maxAttachments: 2,
          contentTypes: Qf
        } : {
          maxAttachments: 5,
          contentTypes: kf
        }
      }(ss);
      return {
        maxFiles: ds,
        contentTypes: xs,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function RJ() {
      return eJ(function() {
        var ss;
        const ds = null === (ss = Zs.userContextManager.peekCurrentUserContext()) || void 0 === ss ? void 0 : ss.signedInAccountId();
        return void 0 === ds || null === ds
      }())
    }
    async function SJ(ss, ds) {
      const xs = new Set,
        fs = new Set;
      return await Promise.all(ss.map((async ss => {
        const Bs = ds[ss.index];
        void 0 === Bs || fs.has(ss.index) || (fs.add(ss.index), await async function(ss, ds) {
          try {
            const xs = await fetch(ss.uploadUrl, {
                method: "PUT",
                headers: ss.headers,
                body: ds,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, tf.v)(Mf.s + (0, Mf.t)(ds.size))
              }),
              fs = xs.ok || 412 === xs.status;
            return fs || console.warn(`A player report attachment's upload was answered ${xs.status}`), fs
          } catch (xs) {
            return console.warn("A player report attachment didn't upload", xs instanceof Error ? xs.name : ""), !1
          }
        }(ss, Bs) && xs.add(ss.index))
      }))), ds.flatMap(((ss, ds) => xs.has(ds) ? [] : [ds]))
    }

    function bJ(ss) {
      if (!(ss instanceof sj.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ss.httpCode) {
        const ds = ss.responseBody,
          xs = function(ss) {
            return "string" === typeof ss && nf.includes(ss)
          }(null === ds || void 0 === ds ? void 0 : ds.reason) ? ds.reason : "invalid";
        return "disabled" === xs ? (function() {
          const ss = pJ();
          VJ = !0, ss && uJ()
        }(), {
          ok: !1,
          reason: xs
        }) : "rateLimited" === xs ? {
          ok: !1,
          reason: xs
        } : {
          ok: !1,
          reason: "refused",
          refusal: xs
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

    function WJ(ss) {
      return (0, Zs.postJsonWithMetricsCookiesAndJsonResponse)(`${kj.clientSideServerUrls.indexUrl}/index/player-report/submit`, ss, {
        retries: 0
      })
    }
    async function cJ(ss) {
      try {
        if (!1 === LJ || VJ) return {
          ok: !1,
          reason: "disabled"
        };
        const xs = {
            ...ss,
            text: ss.text.trim(),
            files: [...ss.files]
          },
          fs = function(ss, ds) {
            let {
              kind: xs,
              category: fs,
              severity: Bs,
              text: Gs,
              files: Ys
            } = ss;
            if (!(xs in mf)) return "invalid";
            if (!mf[xs].includes(fs)) return "badCategory";
            if ("bug" === xs && (void 0 === Bs || !If.includes(Bs))) return "badSeverity";
            if (Gs.length < ds.minTextLength) return "textTooShort";
            if (Gs.length > ds.maxTextLength) return "textTooLong";
            if (Ys.length > ds.maxFiles) return "tooManyAttachments";
            for (const Xs of Ys) {
              if (!ds.contentTypes.includes(Xs.type)) return "attachmentTypeNotAllowed";
              if (Xs.size < 1) return "invalid";
              if (Xs.size > ds.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(xs, RJ());
        if (null !== fs) return {
          ok: !1,
          reason: "refused",
          refusal: fs
        };
        const Bs = xs.files.map((ss => ({
            contentType: ss.type,
            byteLength: ss.size
          }))),
          Gs = await NJ(xs.game).catch((ss => (console.warn("A player report's context couldn't be read", ss), {}))),
          Ys = {
            kind: xs.kind,
            category: xs.category,
            text: xs.text,
            attachments: Bs,
            context: Gs
          };
        let Xs;
        "bug" === xs.kind && (Ys.severity = xs.severity);
        try {
          Xs = await async function(ss) {
            const ds = jJ(ss);
            try {
              return await WJ(ds)
            } catch (xs) {
              const fs = jJ(ss, 0);
              if (!(xs instanceof sj.e) || 413 !== xs.httpCode || JSON.stringify(fs) === JSON.stringify(ds)) throw xs;
              return await WJ(fs)
            }
          }(Ys)
        } catch (ds) {
          return bJ(ds)
        }
        const rs = !0 === Xs.attachmentsRefused,
          Es = rs ? [] : await SJ(Array.isArray(Xs.uploads) ? Xs.uploads : [], xs.files);
        return {
          ok: !0,
          reportId: String(Xs.reportId),
          attachmentsFailed: Es.length,
          attachmentsRefused: rs
        }
      } catch (xs) {
        return console.warn("A player report couldn't be sent", xs instanceof Error ? xs.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var HJ = xs(1644),
      vJ = xs(4846);
    const UJ = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let TJ = UJ,
      yJ = null,
      ZJ = 0;

    function CJ() {
      var ss;
      const ds = Zs.userContextManager.peekCurrentUserContextOwner();
      return null === ds ? null : null !== (ss = ds.signedInAccountId()) && void 0 !== ss ? ss : "guest"
    }

    function AJ(ss, ds) {
      return ss.kind === ds.kind && ss.categories.bug === ds.categories.bug && ss.categories.feedback === ds.categories.feedback && ss.severity === ds.severity && ss.text === ds.text && ss.game === ds.game
    }

    function zJ() {
      const ss = CJ();
      return null !== ss && null !== yJ && ss !== yJ && lJ(), {
        opened: TJ,
        owner: null !== ss && void 0 !== ss ? ss : yJ,
        confirmedSends: ZJ
      }
    }

    function aJ(ss, ds) {
      TJ = function(ss) {
        let {
          categories: ds,
          text: xs,
          game: fs
        } = ss;
        return null === ds.bug && null === ds.feedback && "" === xs && "" === fs
      }(ss) ? UJ : ss, yJ = null !== ds && void 0 !== ds ? ds : CJ()
    }

    function lJ() {
      TJ = UJ, yJ = null
    }
    const oJ = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      mJ = {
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
      IJ = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      QJ = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      kJ = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      PJ = 1048576;

    function nJ(ss) {
      return ss.contentTypes.some((ss => ss.startsWith("video/")))
    }

    function MJ(ss) {
      return {
        min: String(ss.minTextLength),
        max: String(ss.maxFiles),
        size: String(Math.floor(ss.maxFileBytes / PJ))
      }
    }
    const tJ = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function hJ(ss, ds) {
      return "attachmentTypeNotAllowed" !== ss || nJ(ds) ? tJ[ss] : "feedback:fileTypeImages"
    }
    var DJ = xs(5027);
    const sB = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function jB(ss) {
      var ds;
      const xs = null === (ds = /\.([a-z0-9]+)$/i.exec(ss.name)) || void 0 === ds ? void 0 : ds[1].toLowerCase(),
        fs = "" === ss.type && void 0 !== xs ? sB[xs] : void 0;
      return void 0 === fs ? ss : new File([ss], ss.name, {
        type: fs,
        lastModified: ss.lastModified
      })
    }

    function dB(ss, ds) {
      return ss.contentTypes.some((ss => ss === ds))
    }

    function xB(ss) {
      let {
        files: ds,
        onChange: xs,
        limits: Bs,
        disabled: Gs
      } = ss;
      const {
        t: Ys
      } = (0, rs.I)(), Es = (0, fs.useRef)(null), [Ns, ws] = (0, fs.useState)(null), Ls = MJ(Bs);
      return (0, Ks.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Ks.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Ks.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [nJ(Bs) && Ys("feedback:attachHintClips", Ls), !nJ(Bs) && Ys("feedback:attachHintImages", Ls)]
          }), (0, Ks.jsx)("input", {
            ref: Es,
            type: "file",
            accept: Bs.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ss => {
              var fs;
              const Gs = Array.from(null !== (fs = ss.target.files) && void 0 !== fs ? fs : []);
              ss.target.value = "";
              const Ys = function(ss, ds, xs) {
                const fs = [...ss];
                let Bs = null;
                for (const Gs of ds.map(jB)) {
                  let ss = null;
                  dB(xs, Gs.type) ? 0 === Gs.size ? ss = "invalid" : Gs.size > xs.maxFileBytes ? ss = "attachmentTooLarge" : fs.length >= xs.maxFiles && (ss = "tooManyAttachments") : ss = "attachmentTypeNotAllowed", null === ss ? fs.push(Gs) : Bs ??= ss
                }
                return {
                  files: fs,
                  refusal: Bs
                }
              }(ds, Gs, Bs);
              ws(Ys.refusal), xs(Ys.files)
            }
          }), (0, Ks.jsx)(qs.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: Gs || ds.length >= Bs.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, DJ.e)(Es.current)
            },
            children: Ys("feedback:attach")
          })]
        }), ds.length > 0 && (0, Ks.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: ds.map(((ss, fs) => {
            return (0, Ks.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, Ks.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ss.name
              }), (0, Ks.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Bs = ss.size, Bs >= PJ ? `${(Bs/PJ).toFixed(1)} MB` : `${Math.max(1,Math.round(Bs/1024))} KB`)
              }), (0, Ks.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Ys("feedback:removeFile", {
                  name: ss.name
                }),
                onClick: () => {
                  ws(null), xs(ds.filter(((ss, ds) => ds !== fs)))
                },
                children: (0, Ks.jsx)(Xs.e, {
                  name: "xmark"
                })
              })]
            }, `${fs}:${ss.name}`);
            var Bs
          }))
        }), null !== Ns && (0, Ks.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Ys(hJ(Ns, Bs), Ls)
        })]
      })
    }

    function fB(ss, ds) {
      return ss.attachmentsRefused && ds > 0 ? "feedback:sentWithoutAttachments" : ss.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function JB(ss) {
      let {
        close: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        gameState: Bs
      } = (0, Hs.o)(["gameState"]), Gs = RJ(), [Ys] = (0, fs.useState)(zJ), {
        opened: Xs
      } = Ys, [Es, qs] = (0, fs.useState)(Xs.kind), [Ns, ws] = (0, fs.useState)(Xs.categories), [Ls, Vs] = (0, fs.useState)(Xs.severity), [Fs, is] = (0, fs.useState)(Xs.text), [Os, ps] = (0, fs.useState)(Xs.game), [us, es] = (0, fs.useState)([]), [Rs, Ss] = (0, fs.useState)(!1), [Ws, cs] = (0, fs.useState)(null), vs = (0, fs.useRef)(!0), Us = (0, fs.useRef)(!1), Ts = (0, fs.useRef)(Xs);
      Ts.current = {
        kind: Es,
        categories: Ns,
        severity: Ls,
        text: Fs,
        game: Os
      }, (0, fs.useEffect)((() => () => {
        vs.current = !1, Us.current || function(ss, ds) {
          ds.confirmedSends !== ZJ && AJ(ss, ds.opened) || aJ(ss, ds.owner)
        }(Ts.current, Ys)
      }), [Ys]);
      const ys = "bug" === Es,
        Zs = Ns[Es],
        Cs = Fs.trim(),
        As = Cs.length >= Gs.minTextLength,
        zs = null !== Zs && As && !Rs,
        as = "inGame" !== Bs,
        ls = !(0, gs.isMobileApp)(),
        os = MJ(Gs),
        ms = async () => {
          if (null === Zs || !zs) return;
          Ss(!0), cs(null);
          const ss = Os.trim(),
            xs = {
              kind: Es,
              category: Zs,
              ...ys ? {
                severity: Ls
              } : {},
              text: Cs,
              files: us,
              ...as && "" !== ss ? {
                game: ss
              } : {}
            },
            fs = Ts.current;
          let Bs;
          Us.current = !0, aJ(fs, Ys.owner);
          try {
            Bs = await cJ(xs)
          } catch (rs) {
            console.warn("The feedback form's report threw", rs), Bs = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Bs.ok) return ZJ++, AJ(TJ, fs) && lJ(), Hd.g.showMessage({
            translationKey: fB(Bs, us.length)
          }), void ds();
          if (!vs.current) {
            const ss = "disabled" === Bs.reason ? "feedback:disabled" : function(ss) {
              const ds = CJ();
              return AJ(TJ, ss) && (null === ds || null === yJ || ds === yJ)
            }(fs) ? "feedback:failedKept" : "feedback:failed";
            return void Hd.g.showMessage({
              translationKey: ss
            })
          }
          const Xs = function(ss, ds) {
            switch (ss.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return hJ(ss.refusal, ds);
              default:
                return "feedback:failed"
            }
          }(Bs, Gs);
          Us.current = !1, Ss(!1), cs(Xs)
        }, Is = ys ? lf.map((ss => ({
          value: ss,
          label: xs(mJ[ss])
        }))) : of.map((ss => ({
          value: ss,
          label: xs(IJ[ss])
        })));
      return (0, Ks.jsxs)(HJ.h, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            ms()
          },
          disabled: !zs,
          loading: Rs
        },
        cancel: {
          text: "feedback:close",
          onClick: ds
        },
        padStartsOn: "content",
        children: [(0, Ks.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Rs,
          children: (0, Ks.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Ks.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Ks.jsx)(vJ.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: xs("feedback:title"),
                options: af.map((ss => ({
                  value: ss,
                  label: xs(oJ[ss])
                }))),
                value: Es,
                onChange: qs,
                padTabs: "1"
              })
            }), (0, Ks.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ks.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xs("feedback:type")
              }), (0, Ks.jsx)(Ed.d, {
                options: Is,
                value: null !== Zs && void 0 !== Zs ? Zs : "",
                placeholder: xs("feedback:chooseType"),
                disabled: Rs,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ss => {
                  ws(ys ? {
                    ...Ns,
                    bug: ss.value
                  } : {
                    ...Ns,
                    feedback: ss.value
                  })
                }
              }, Es)]
            }), ys && (0, Ks.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ks.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xs("feedback:howBad")
              }), (0, Ks.jsx)(vJ.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: xs("feedback:howBad"),
                options: If.map((ss => ({
                  value: ss,
                  label: xs(QJ[ss])
                }))),
                value: Ls,
                onChange: Vs
              })]
            }), as && (0, Ks.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Ks.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xs("general:game")
              }), (0, Ks.jsx)(bs.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Xs.game,
                placeholderText: xs("feedback:gamePlaceholder"),
                ariaLabel: xs("feedback:gamePlaceholder"),
                onValueChange: ps
              })]
            }), (0, Ks.jsx)(bs.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Gs.maxTextLength,
              defaultValue: Xs.text,
              placeholderText: xs(kJ[Es]),
              ariaLabel: xs(kJ[Es]),
              onValueChange: is
            }), (0, Ks.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Ks.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!As && xs("feedback:tooShort", os), As && null === Zs && xs("feedback:chooseTypeToSend")]
              }), (0, Ks.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Fs.length} / ${Gs.maxTextLength}`
              })]
            }), ls && (0, Ks.jsx)(xB, {
              files: us,
              onChange: es,
              limits: Gs,
              disabled: Rs
            }), ys && (0, Ks.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: xs("feedback:playerReportNote")
            })]
          })
        }), null !== Ws && (0, Ks.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: xs(Ws, os)
        })]
      })
    }

    function BB() {
      const [ss, ds] = (0, fs.useState)(gJ);
      return (0, fs.useEffect)((() => {
        const ss = () => {
          ds(gJ())
        };
        return ss(), xs = ss, OJ.add(xs), () => {
          OJ.delete(xs)
        };
        var xs
      }), []), ss
    }

    function GB() {
      ! function() {
        try {
          zf = Af()
        } catch (ss) {
          zf = null, console.warn("The player report's viewport wasn't read", ss)
        }
      }(), dj.NotificationProvider.showCustomPopup({
        body: ss => (0, Ks.jsx)(JB, {
          close: ss
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const YB = (0, fs.lazy)((() => xs.e(339).then((() => xs(44782))).then((ss => ({
        default: ss.BloxdInformation
      }))))),
      XB = (0, fs.lazy)(Ff);

    function rB(ss) {
      return ss ? "general" : "account"
    }
    const EB = new Map,
      qB = (0, fs.memo)((function(ss) {
        let {
          show: ds,
          setBeforeResumeCallback: xs
        } = ss;
        (0, us.b)();
        const {
          gameState: Bs,
          openSettingsCategory: Gs
        } = (0, Hs.o)(["gameState", "openSettingsCategory"]), {
          userContext: Ys
        } = (0, Os.d)(), {
          t: Es
        } = (0, rs.I)(), Ns = (0, is.b)(), ws = function() {
          if (BB()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: GB,
            padDestructive: !1
          }
        }(), Ls = (0, ps.g)("minChunkAddDist"), Vs = "inGame" === Bs, [bs, Ws] = (0, fs.useState)(rB(Vs)), [cs, vs] = (0, fs.useState)(null), [Ts, Zs] = (0, fs.useState)([]), Cs = (0, fs.useRef)(function() {
          const ss = new Date,
            ds = 6 * (ss.getMonth() + ss.getDate()) % nj.H.length;
          return [...nj.H, ...nj.H].slice(ds, ds + 6)
        }()), As = (0, fs.useRef)(null), zs = (0, fs.useRef)(null), as = (0, ud.f)(Yf.j, (0, Yf.d)()), ls = Object.keys(Vf.c).filter((ss => {
          switch (ss) {
            case "replayViewer":
              return Vs;
            case "developerTools":
              return Ys.playerHasRank("developer") || !1;
            case "texturePack":
              return gs.featureFlags.settings.canChangeTexturePack;
            case "eK":
              return gs.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return gs.featureFlags.useSocialFeatures || null !== Ys.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== ys.siteUsed;
            case "controller":
              return gs.featureFlags.useControllerSupport && (as || "controller" === bs);
            default:
              return !0
          }
        }));
        (0, ud.e)("toggleFullCoordinateOverlay", (() => {
          const ss = Yx("showCoordinates") && Yx("showChunkCoordinates") && Yx("showFPS");
          rx("showCoordinates", !ss), rx("showChunkCoordinates", !ss), rx("showFPS", !ss), Ns()
        })), (0, ud.e)("updatedChunkLoadDist", (() => {
          Ns()
        })), (0, fs.useEffect)((() => {
          if (vs(null), null === Hs.c.get("openSettingsCategory")) {
            const ss = (0, pf.j)() ? EB.get(Vs) : void 0;
            Ws(ss && ls.includes(ss) ? ss : rB(Vs))
          }
        }), [ds]), (0, fs.useEffect)((() => {
          if (ds && zs.current) return function(ss) {
            if (ef) return () => {};
            let ds = null,
              xs = null;
            const fs = () => {
                var ss;
                null !== xs && (clearTimeout(xs), xs = null), null === (ss = ds) || void 0 === ss || ss.disconnect(), ds = null
              },
              Bs = () => {
                const ds = Wf(ss);
                null !== ds && (ef = !0, fs(), (0, aj.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Tf(window.location.hostname, Uf(ds))
                }))
              };
            return xs = setTimeout((() => {
              xs = null, Bs(), ef || (ds = new MutationObserver(Bs), ds.observe(ss, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), fs
          }(zs.current)
        }), [ds]), (0, fs.useEffect)((() => {
          null !== Gs && (Ws(Gs), EB.set(Vs, Gs), Hs.c.set({
            openSettingsCategory: null
          }))
        }), [Gs, Vs]), (0, fs.useLayoutEffect)((() => {
          As.current && (As.current.scrollTop = 0)
        }), [bs, ds]), (0, fs.useEffect)((() => {
          "updateLog" === bs && (0, Ss.e)().then(Zs)
        }), [bs]), (0, fs.useEffect)((() => {
          if ((0, Md.P)(Ls)) return;
          const [ss, ds] = (0, fx.c)(), [xs, fs] = (0, od.f)(Ls), Bs = (0, xx.g)(Ls[0], ss, xs), Gs = (0, xx.g)(Ls[1], ds, fs);
          es.gameBridge.send("setChunkAddDistance", {
            horizontal: Bs,
            vertical: Gs
          })
        }), [Ls]);
        const os = (0, fs.useCallback)((async () => {
          cs && (await cs(), vs(null))
        }), [cs]);

        function ms() {
          Hs.c.set({
            openEverythingMenuName: null
          })
        }
        return (0, fs.useEffect)((() => {
          xs((() => os))
        }), [os, xs]), (0, Ks.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: ds ? {} : {
            display: "none"
          },
          children: [(0, Ks.jsx)(Fs, {
            columnRef: zs,
            shown: ds,
            items: ls.map((ss => {
              const ds = Vf.c[ss].icon;
              return {
                id: ss,
                faIcon: "string" === typeof ds ? ds : void 0,
                iconElement: "string" === typeof ds ? void 0 : (0, Ks.jsx)(ds, {}),
                title: Es(Vf.c[ss].displayName),
                redDot: !1
              }
            })),
            link: ws,
            selectedItemId: bs,
            onClick: ss => {
              !async function(ss) {
                await os(), Ws(ss), EB.set(Vs, ss)
              }(ss)
            }
          }), (0, Ks.jsxs)("div", {
            ref: As,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === bs && (0, Ks.jsx)(Yd, {
              showing: ds,
              inGame: Vs
            }), "general" === bs && (0, Ks.jsx)(Fd, {
              inGame: Vs
            }), "audio" === bs && (0, Ks.jsx)(Od, {}), "notifications" === bs && (0, Ks.jsx)(ld, {}), "graphics" === bs && (0, Ks.jsx)(ix, {
              minChunkAddDist: null !== Ls && void 0 !== Ls ? Ls : [2, 2],
              getValue: Yx,
              onChange: rx,
              setApplySettingsCallback: vs
            }), "controls" === bs && (0, Ks.jsx)(Ox.e, {}), "crosshair" === bs && (0, Ks.jsx)(Bf, {
              showing: ds
            }), "controller" === bs && gs.featureFlags.useControllerSupport && (0, Ks.jsx)(Gf.d, {}), gs.featureFlags.settings.canChangeTexturePack && "texturePack" === bs && (0, Ks.jsx)(Xf.d, {
              setApplySettingsCallback: vs
            }), gs.featureFlags.settings.canUseShaderPacks && "eK" === bs && (0, Ks.jsx)(fs.Suspense, {
              fallback: null,
              children: (0, Ks.jsx)(XB, {
                setApplySettingsCallback: vs
              })
            }), "updateLog" === bs && (0, Ks.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ks.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Ts.map(((ss, ds) => (0, Ks.jsx)(Rs.e, {
                  updateLog: ss,
                  index: ds,
                  close: ms
                }, ds)))
              })
            }), "information" === bs && (0, Ks.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ks.jsx)(fs.Suspense, {
                fallback: null,
                children: (0, Ks.jsx)(YB, {})
              })
            }), "alternativeDomains" === bs && (0, Ks.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Ks.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Es("settingsMenu:unblockedDomainsDescription")
              }), (0, Ks.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Cs.current.map((ss => (0, Ks.jsxs)(qs.e, {
                  onClick: () => {
                    window.open(`https://${ss}`)
                  },
                  children: [(0, Ks.jsx)(Xs.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", ss]
                }, ss)))
              })]
            }), "replayViewer" === bs && (0, Ks.jsx)(Lf, {}), "developerTools" === bs && (0, Ks.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Ks.jsx)(Us, {
                setApplySettingsCallback: vs
              })
            }), null !== cs && (0, Ks.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Ks.jsx)(qs.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: os,
                children: Es("general:apply")
              })
            })]
          })]
        })
      }));
    var NB = xs(4152),
      KB = xs(1898),
      wB = xs(3491),
      LB = xs(5687);
    const VB = (0, fs.lazy)((() => Promise.resolve().then((() => xs(6112))).then((ss => (ss.needGameClientAfterPaint(), (0, NB.c)((ss => ss.loadCharacterCustomisationUI()), (ss => ss.CharacterCustomisationUI))))))),
      FB = "openCustomisationTab";

    function iB(ss) {
      var ds, xs, Bs;
      let {
        show: Gs
      } = ss;
      const {
        userContext: Ys
      } = (0, Os.d)(), Xs = (0, rj.usePurchasesAllowed)(), rs = (0, fs.useRef)(null);
      var Es, qs;
      Ys !== Zs.NULL_USER_CONTEXT && (null === (ds = rs.current) || void 0 === ds ? void 0 : ds.whamm) !== Ys.whamm && (rs.current = {
        whamm: Ys.whamm,
        mountKey: (null !== (Es = null === (qs = rs.current) || void 0 === qs ? void 0 : qs.mountKey) && void 0 !== Es ? Es : -1) + 1
      });
      const [Ns, ws] = (0, fs.useState)("characters");
      if ((0, ud.e)(FB, ws), !Gs) return null;
      const Ls = null !== (0, KB.d)(Date.now()),
        Vs = Ys.getOwnedCosmeticPacks(),
        is = nj.pc.filter((ss => "pet" === ss || "aura" === ss || "hands" === ss ? Ls || (0, wB.p)(ss).some((ds => ds !== `${ss}_none` && (0, wB.J)(ss, ds, Vs))) : "cape" !== ss && "nameColour" !== ss || ((0, ns.b)(Ys.getPlayerRanks()) || Xs || "cape" === ss && (0, wB.p)(ss).some((ds => !(0, wB.w)(ss, ds) && (0, wB.J)(ss, ds, Vs)))))).map((ss => ({
          id: ss,
          faIcon: nj.P[ss],
          title: nj.Q[ss],
          redDot: !1
        })));
      return (0, Ks.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Ks.jsx)(Fs, {
          items: is,
          selectedItemId: Ns,
          onClick: ss => {
            ws(ss)
          }
        }), (0, Ks.jsx)("div", {
          className: "MenuBody",
          children: (0, Ks.jsx)(fs.Suspense, {
            fallback: (0, Ks.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Ks.jsx)(Ws.d, {})
            }),
            children: (0, Ks.jsx)(VB, {
              selectedTab: Ns,
              noWebGlFallback: pB
            }, null !== (xs = null === (Bs = rs.current) || void 0 === Bs ? void 0 : Bs.mountKey) && void 0 !== xs ? xs : 0)
          })
        })]
      })
    }

    function OB() {
      const {
        t: ss
      } = (0, rs.I)();
      return (0, Ks.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ss((0, LB.f)((0, LB.d)()))
      })
    }
    const pB = (0, Ks.jsx)(OB, {});
    var uB = xs(1799),
      gB = xs(1805),
      eB = xs(36659),
      RB = xs(5944),
      SB = xs(5294),
      bB = xs(5372),
      WB = xs(10837),
      cB = xs(36668),
      HB = xs(36676),
      vB = xs(2492),
      UB = xs(6705);

    function TB(ss) {
      let {
        item: ds,
        size: xs
      } = ss;
      const {
        image: fs,
        schematicId: Bs,
        imageColour: Gs
      } = ds;
      if (Bs) return (0, Ks.jsx)("div", {
        className: "ShopSchematic",
        style: xs && {
          width: `${xs.width}rem`,
          height: `${xs.height}rem`
        },
        children: (0, Ks.jsx)(UB.b, {
          game: {
            schematicId: Bs
          }
        })
      });
      var Ys, rs, Es;
      if ((0, vB.f)(fs)) return xs ? (0, Ks.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${xs.width}rem`,
          height: "0",
          minHeight: `${xs.height}rem`
        },
        children: (0, Ks.jsx)(vB.d, {
          itemName: fs,
          amount: null !== (Ys = ds.amount) && void 0 !== Ys ? Ys : 0,
          amountFontSize: xs.height / 4 + "rem",
          enchantmentTier: null === (rs = ds.enchant) || void 0 === rs ? void 0 : rs.tier
        })
      }) : (0, Ks.jsx)(vB.d, {
        itemName: fs,
        amount: 0,
        enchantmentTier: null === (Es = ds.enchant) || void 0 === Es ? void 0 : Es.tier
      });
      const qs = fs.slice(-4);
      return ".jpg" === qs || ".png" === qs ? (0, Ks.jsx)(yB, {
        image: fs,
        width: null === xs || void 0 === xs ? void 0 : xs.width
      }) : (0, Ks.jsx)(Xs.e, {
        name: fs,
        className: "SelectedItemImage",
        style: {
          color: Gs
        }
      })
    }

    function yB(ss) {
      let {
        image: ds,
        width: xs
      } = ss;
      const {
        gameNameWithVariation: fs
      } = (0, Nd.j)("connectedGame"), Bs = ds.endsWith(".jpg");
      return (0, Ks.jsx)("img", {
        className: Ys()({
          ShopPixelImage: !Bs
        }),
        style: void 0 === xs ? void 0 : {
          width: `${Bs?1.6*xs:xs}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Ps.rc)(fs)}/${ds}`,
        alt: ds,
        draggable: !1
      })
    }
    var ZB = xs(2307),
      CB = xs(36681),
      AB = xs(1492),
      zB = xs(2017),
      aB = xs(10897),
      lB = xs(3858),
      oB = xs(3863),
      mB = xs(36685);
    const IB = [{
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

    function QB(ss) {
      for (const {
          threshold: ds,
          suffix: xs
        }
        of IB)
        if (ss >= ds) {
          const fs = ss / ds;
          return fs >= 100 ? `${Math.floor(fs)}${xs}` : fs >= 10 ? `${fs.toFixed(1).replace(/\.0$/,"")}${xs}` : `${fs.toFixed(2).replace(/\.?0+$/,"")}${xs}`
        } return String(ss)
    }
    const kB = {
        normal: "0.8em",
        big: "1em"
      },
      PB = (0, fs.memo)((function(ss) {
        let {
          item: ds,
          amount: xs = 0,
          size: fs = "normal",
          tier: Bs = null
        } = ss;
        return (0, Ks.jsx)("div", {
          className: Ys()("SmpSlot", `SmpSlot-${fs}`),
          children: ds && (0, Ks.jsx)(vB.d, {
            itemName: ds,
            amount: xs > 1 ? xs : 0,
            amountFontSize: kB[fs],
            enchantmentTier: Bs
          })
        })
      }));

    function nB(ss) {
      let {
        amount: ds,
        exact: xs = !1,
        className: fs
      } = ss;
      return (0, Ks.jsxs)("span", {
        className: Ys()("SmpGold", fs),
        children: [(0, Ks.jsx)("span", {
          className: "SmpCoin",
          children: (0, Ks.jsx)(vB.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), xs ? ds.toLocaleString("en-US") : QB(ds)]
      })
    }

    function MB(ss) {
      let {
        count: ds = 5,
        grid: xs = !1
      } = ss;
      return (0, Ks.jsx)("div", {
        className: xs ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: ds
        }, ((ss, ds) => (0, Ks.jsxs)("div", {
          className: Ys()(xs ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Ks.jsx)("div", {
            className: Ys()("SmpSlot", xs ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Ks.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Ks.jsx)("b", {}), (0, Ks.jsx)("small", {})]
          }), (0, Ks.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, ds)))
      })
    }

    function tB(ss) {
      let {
        title: ds,
        children: xs
      } = ss;
      return (0, Ks.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Ks.jsx)("b", {
          children: ds
        }), xs && (0, Ks.jsx)("small", {
          children: xs
        })]
      })
    }

    function hB(ss) {
      let {
        entry: ds
      } = ss;
      return (0, Ks.jsx)(tB, {
        title: (0, Ks.jsx)(ZB.e, {
          text: ds.item.customTitle
        }),
        children: (0, Ks.jsx)(ZB.e, {
          text: ds.item.description
        })
      })
    }

    function DB(ss) {
      return (0, Ks.jsx)(vJ.d, {
        ...ss,
        className: Ys()("SmpChoice", ss.className),
        reselectable: !0
      })
    }

    function sG() {
      return (0, Ks.jsx)("span", {
        className: "SmpLoader",
        children: (0, Ks.jsx)(Ws.d, {})
      })
    }

    function jG(ss) {
      let {
        value: ds,
        onChange: xs,
        min: Bs = 1,
        max: Gs,
        step: Ys = 1,
        label: Xs
      } = ss;
      const rs = (0, fs.useRef)(null),
        Es = (0, fs.useRef)(ds);
      Es.current = ds;
      const [qs, Ns] = (0, fs.useState)(null), ws = ss => Math.max(Bs, Math.min(Gs, Math.floor(ss))), Ls = ss => {
        const ds = Es.current,
          fs = "function" === typeof Ys ? Ys(ds, ss) : Ys,
          Bs = ws(ds + fs * ss);
        Es.current = Bs, xs(Bs)
      };
      (0, fs.useEffect)((() => {
        if (null === qs) return;
        let ss;
        const ds = () => {
            Ns(null)
          },
          xs = setTimeout((() => {
            ss = setInterval((() => {
              Ls(qs);
              const ss = Es.current;
              (qs > 0 ? ss >= Gs : ss <= Bs) && ds()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", ds), window.addEventListener("pointercancel", ds), window.addEventListener("blur", ds), () => {
          clearTimeout(xs), clearInterval(ss), window.removeEventListener("pointerup", ds), window.removeEventListener("pointercancel", ds), window.removeEventListener("blur", ds)
        }
      }), [qs]), (0, fs.useEffect)((() => {
        const ss = rs.current;
        ss && document.activeElement !== ss && ss.value !== String(ds) && (ss.value = String(ds))
      }), [ds]), (0, fs.useEffect)((() => {
        const ss = rs.current;
        if (!ss) return;
        const ds = () => {
          ss.value = String(Es.current)
        };
        return ss.addEventListener("blur", ds), () => {
          ss.removeEventListener("blur", ds)
        }
      }), []);
      const Vs = ss => (0, Ks.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ss>0?"More":"Less"} ${Xs}`,
        disabled: ss > 0 ? ds >= Gs : ds <= Bs,
        onPointerDown: ds => {
          0 === ds.button && (Ls(ss), Ns(ss))
        },
        onKeyDown: ds => {
          "Enter" !== ds.key && " " !== ds.key || Ls(ss)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        children: ss > 0 ? "+" : "\u2212"
      });
      return (0, Ks.jsxs)("div", {
        className: "SmpStepper",
        children: [Vs(-1), (0, Ks.jsx)(bs.e, {
          className: "SmpStepperInput",
          domRef: rs,
          defaultValue: String(ds),
          ariaLabel: Xs,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ss => {
            const ds = ss.replace(/[^\d]/g, "");
            rs.current && ds !== ss && (rs.current.value = ds), "" !== ds && xs(ws(Number(ds)))
          }
        }), Vs(1)]
      })
    }

    function dG(ss) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ss))) - 1))
    }
    var xG = xs(36692),
      fG = xs(776);
    const JG = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    fG.w, Ps.ld.length;
    new Map;
    var BG = xs(5161);

    function GG(ss, ds) {
      var xs;
      return ds && (null === (xs = ss[ds]) || void 0 === xs ? void 0 : xs.smp) || null
    }

    function YG(ss, ds) {
      const xs = [];
      for (const Bs of (0, mB.p)(ss)) {
        var fs;
        const Gs = ss[Bs];
        (null === (fs = Gs.smp) || void 0 === fs ? void 0 : fs.kind) === ds && xs.push({
          key: Bs,
          item: Gs,
          meta: Gs.smp
        })
      }
      return xs
    }

    function XG(ss, ds) {
      var xs;
      return null !== (xs = YG(ss, ds)[0]) && void 0 !== xs ? xs : null
    }
    const rG = "50% 0% 50% 0%",
      EG = [{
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

    function qG(ss) {
      const ds = ss - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: xs,
          suffix: fs
        }
        of EG)
        if (ds >= xs) return `${Math.floor(ds/xs)}${fs}`;
      return "<1s"
    }

    function NG(ss) {
      const ds = ss.map(WB.f),
        xs = [];
      return ds.forEach(((ss, fs) => {
        const Bs = function(ss) {
            const ds = ss.match(/\d+/);
            return ds ? Number(ds[0]) : 0
          }(ss),
          Gs = fs === ds.length - 1;
        (Gs || 1 === Bs || 10 === Bs || 100 === Bs) && xs.push({
          label: ss,
          quantity: Bs,
          isAll: Gs
        })
      })), xs
    }
    let KG = null;

    function wG(ss, ds) {
      const xs = ds.trim().toLowerCase();
      if (!xs) return [];
      const fs = ss => {
          if (ss === xs) return 0;
          if (ss.startsWith(xs)) return 1;
          const ds = ss.indexOf(xs);
          return -1 === ds ? -1 : 2 + ds
        },
        Bs = [];
      for (const Xs of ss) {
        const ss = [fs(Xs.lowerLabel), fs(Xs.lowerName)].filter((ss => -1 !== ss));
        ss.length && Bs.push({
          item: Xs,
          rank: Math.min(...ss)
        })
      }
      if (Bs.length > 0) return Bs.sort(((ss, ds) => ss.rank - ds.rank)).map((ss => ss.item));
      const Gs = [...xs],
        Ys = ss => {
          let ds = 0;
          for (const xs of Gs) {
            if (ds = ss.indexOf(xs, ds), -1 === ds) return !1;
            ds++
          }
          return !0
        };
      return ss.filter((ss => Ys(ss.lowerLabel) || Ys(ss.lowerName)))
    }

    function LG(ss, ds) {
      var xs;
      return null !== (xs = null === ss || void 0 === ss ? void 0 : ss[ds]) && void 0 !== xs ? xs : ds
    }

    function VG(ss, ds) {
      const xs = ss.userInput;
      return void 0 !== ds && "dropdown" === (null === xs || void 0 === xs ? void 0 : xs.type) && xs.dropdownOptions.map(WB.f).includes(ds) ? ds : function(ss) {
        const ds = ss.userInput;
        if ("dropdown" !== (null === ds || void 0 === ds ? void 0 : ds.type) || 0 === ds.dropdownOptions.length) return null;
        const xs = ds.dropdownOptions.map(WB.f);
        return ds.initialValue && xs.includes(ds.initialValue) ? ds.initialValue : xs[xs.length - 1]
      }(ss)
    }

    function FG(ss) {
      return void 0 === ss ? "" : JSON.stringify(ss)
    }
    const iG = (0, fs.createContext)(null);

    function OG() {
      return (0, fs.useContext)(iG)
    }
    var pG = xs(4231);
    const uG = (0, fs.memo)((function(ss) {
        let {
          name: ds,
          label: xs,
          onPick: fs
        } = ss;
        return (0, Ks.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: xs,
          onClick: () => {
            fs(ds)
          },
          children: [(0, Ks.jsx)(PB, {
            item: ds,
            size: "big"
          }), (0, Ks.jsx)("span", {
            children: xs
          })]
        })
      })),
      gG = (0, fs.memo)((function(ss) {
        let {
          items: ds,
          query: xs,
          onPick: Bs
        } = ss;
        const {
          t: Gs
        } = (0, rs.I)(), [Ys, Xs] = (0, fs.useState)(new Set), Es = (0, fs.useMemo)((() => function(ss) {
          const ds = new Map;
          for (const xs of ss) {
            let ss = ds.get(xs.category);
            ss || (ss = [], ds.set(xs.category, ss)), ss.push(xs)
          }
          return [...JG, "other"].filter((ss => ds.has(ss))).map((ss => ({
            category: ss,
            items: ds.get(ss)
          })))
        }(ds)), [ds]), qs = (0, fs.useMemo)((() => wG(ds, xs).slice(0, 60)), [ds, xs]);
        return xs.trim() ? 0 === qs.length ? (0, Ks.jsx)(tB, {
          title: Gs("smpShop:noItemsFound", {
            query: xs.trim()
          }),
          children: Gs("smpShop:tryShorterName")
        }) : (0, Ks.jsx)(pG.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: rG,
          observerUpdateDeps: [xs],
          children: qs.map((ss => (0, Ks.jsx)(uG, {
            name: ss.name,
            label: ss.label,
            onPick: Bs
          }, ss.name)))
        }) : (0, Ks.jsx)(Ks.Fragment, {
          children: Es.map((ss => {
            let {
              category: ds,
              items: xs
            } = ss;
            const fs = Ys.has(ds) || xs.length <= 48,
              rs = fs ? xs : xs.slice(0, 48);
            return (0, Ks.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Ks.jsxs)("h4", {
                children: [Gs("other" === ds ? "smpShop:otherItems" : `creativeInventory:${ds}`), !fs && (0, Ks.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Xs(new Set([...Ys, ds]))
                  },
                  children: Gs("smpShop:showAll", {
                    count: xs.length
                  })
                })]
              }), (0, Ks.jsx)(pG.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: rG,
                observerUpdateDeps: [fs],
                children: rs.map((ss => (0, Ks.jsx)(uG, {
                  name: ss.name,
                  label: ss.label,
                  onPick: Bs
                }, ss.name)))
              })]
            }, ds)
          }))
        })
      }));

    function eG(ss, ds) {
      const {
        searched: xs,
        shown: Bs,
        searchFor: Gs,
        loading: Ys
      } = function(ss, ds) {
        var xs;
        const Bs = OG(),
          [Gs, Ys] = (0, fs.useState)(void 0),
          Xs = (0, fs.useRef)(void 0),
          rs = (0, fs.useRef)(0),
          Es = (0, fs.useRef)(void 0),
          qs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.meta.item) && void 0 !== xs ? xs : null,
          Ns = !!ss && Bs.isPending(ss.key);
        (0, fs.useEffect)((() => {
          if (!ss || Ns || !ds || void 0 === Gs || Gs === qs) return;
          const xs = Gs === Xs.current && Bs.gaveUpAt(ss.key) > rs.current && Es.current !== Gs;
          (Gs !== Xs.current || xs) && Bs.act(ss.key, null !== Gs && void 0 !== Gs ? Gs : "*", xs) && (xs && (Es.current = Gs), Xs.current = Gs, rs.current = Date.now())
        }), [ss, Ns, ds, Gs, qs, Bs]);
        const Ks = (0, fs.useCallback)((ss => {
            Xs.current = void 0, Es.current = void 0, Ys(ss)
          }), []),
          ws = void 0 !== Gs && Gs !== qs && (Ns || Xs.current !== Gs);
        return {
          searched: qs,
          shown: ws ? Gs : qs,
          searchFor: Ks,
          loading: ws || Ns || null !== qs && !ds
        }
      }(ss, ds), Xs = (0, fs.useMemo)((() => function() {
        var ss;
        let ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Bs = `${(0,BG.i)()}\x1f${ds.join("\x1e")}\x1f${xs.join("\x1e")}\x1f${JSON.stringify(fs)}`;
        if ((null === (ss = KG) || void 0 === ss ? void 0 : ss.key) === Bs) return KG.items;
        const Gs = new Set(xs),
          Ys = new Set,
          Xs = [],
          rs = (ss, ds) => {
            var xs;
            if (!ss || Ys.has(ss) || Gs.has(ss)) return;
            Ys.add(ss);
            const Bs = null !== (xs = fs[ss]) && void 0 !== xs ? xs : ss;
            Xs.push({
              name: ss,
              label: Bs,
              lowerLabel: Bs.toLowerCase(),
              lowerName: ss.toLowerCase(),
              category: ds
            })
          };
        for (const qs of (0, xG.creativeItemIds)()) {
          var Es;
          (0, xG.itemIsDisabled)(qs, !0, !0, !1) || (0, xG.showOnlyInCreativeSearch)(qs) || rs((0, BG.e)(qs), null !== (Es = (0, xG.creativeCategoryOf)(qs)) && void 0 !== Es ? Es : "other")
        }
        for (const qs of ds) rs(qs, "other");
        return KG = {
          key: Bs,
          items: Xs
        }, Xs
      }(null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names)), [null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names]), [rs, Es] = (0, fs.useState)(""), [qs, Ns] = (0, fs.useState)(0), [Ks, ws] = (0, fs.useState)("recent"), Ls = (0, fs.useCallback)((ss => {
        Es(""), Ns((ss => ss + 1)), Gs(ss)
      }), [Gs]), Vs = "browse" === Ks || "" !== rs.trim();
      return {
        searched: xs,
        shown: Bs,
        searchFor: Gs,
        loading: Ys,
        catalogue: Xs,
        names: null === ss || void 0 === ss ? void 0 : ss.meta.names,
        query: rs,
        setQuery: Es,
        searchBoxKey: qs,
        pickItem: Ls,
        setView: ws,
        browsing: Vs
      }
    }

    function RG(ss) {
      let {
        browser: ds,
        children: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)(), Bs = OG();
      return (0, Ks.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Ks.jsx)("div", {
          className: "SmpSearch",
          children: (0, Ks.jsx)(bs.e, {
            className: "SmpSearchInput",
            placeholderText: fs("smpShop:searchPlaceholder"),
            defaultValue: ds.query,
            onValueChange: ss => {
              ds.setQuery(ss), ds.searched && ss.trim() && ds.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ss = wG(ds.catalogue, ds.query)[0];
              ss ? ds.pickItem(ss.name) : ds.query.trim() && Bs.notify(fs("smpShop:noItemsFound", {
                query: ds.query.trim()
              }))
            }
          }, ds.searchBoxKey)
        }), xs]
      })
    }

    function SG(ss) {
      let {
        browser: ds,
        recentLabel: xs,
        children: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)();
      return (0, Ks.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Ks.jsx)(DB, {
          options: [{
            value: "recent",
            label: xs
          }, {
            value: "browse",
            label: Bs("smpShop:browseItems")
          }],
          value: ds.browsing ? "browse" : "recent",
          onChange: ds.setView,
          ariaLabel: Bs("smpShop:show")
        }), !ds.browsing && fs]
      })
    }

    function bG(ss) {
      let {
        item: ds,
        names: xs,
        summary: fs,
        onBack: Bs,
        children: Gs
      } = ss;
      const {
        t: Ys
      } = (0, rs.I)();
      return (0, Ks.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Ks.jsx)(qs.d, {
          className: "SmpBackButton",
          onClick: Bs,
          children: Ys("general:back")
        }), (0, Ks.jsx)(PB, {
          item: ds,
          size: "big"
        }), (0, Ks.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Ks.jsx)("b", {
            children: LG(xs, ds)
          }), fs && (0, Ks.jsx)("small", {
            children: fs
          })]
        }), Gs]
      })
    }

    function WG(ss) {
      let {
        browser: ds,
        className: xs,
        action: fs,
        above: Bs,
        list: Gs,
        summary: Xs,
        recentLabel: rs,
        listControls: Es,
        onBack: qs
      } = ss;
      return (0, Ks.jsxs)("div", {
        className: Ys()("SmpScreen", xs),
        children: [(0, Ks.jsx)(RG, {
          browser: ds,
          children: fs
        }), ds.shown && (0, Ks.jsx)(bG, {
          item: ds.shown,
          names: ds.names,
          summary: !ds.loading && Xs,
          onBack: () => {
            null === qs || void 0 === qs || qs(), ds.searchFor(null)
          },
          children: Es
        }), Bs, ds.shown ? Gs : (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(SG, {
            browser: ds,
            recentLabel: rs,
            children: Es
          }), ds.browsing ? (0, Ks.jsx)(gG, {
            items: ds.catalogue,
            query: ds.query,
            onPick: ds.pickItem
          }) : Gs]
        })]
      })
    }

    function cG(ss, ds) {
      const xs = ss.map((ss => {
        let {
          meta: ds
        } = ss;
        return ds.pricePerItem
      }));
      return "min" === ds ? Math.min(...xs) : Math.max(...xs)
    }
    var HG = xs(8358);
    const vG = (0, fs.memo)((function(ss) {
      var ds;
      const {
        t: xs
      } = (0, rs.I)(), fs = null === ss.seller, Bs = ss.quantity * ss.pricePerItem;
      return (0, Ks.jsxs)("div", {
        className: ss.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Ks.jsx)(PB, {
          item: ss.item,
          amount: ss.quantity,
          size: ss.grid ? "big" : "normal",
          tier: ss.tier
        }), (0, Ks.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ks.jsx)("b", {
            children: (0, Ks.jsx)(ZB.e, {
              text: null !== (ds = ss.title) && void 0 !== ds ? ds : `${ss.quantity}x ${ss.item}`
            })
          }), (0, Ks.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Ks.jsx)("span", {
              children: fs ? xs("smpShop:you") : (0, Ks.jsx)(ZB.e, {
                text: [{
                  entityName: ss.seller
                }]
              })
            }), (0, Ks.jsx)("span", {
              children: xs("smpShop:timeLeft", {
                time: qG(ss.expiresAt)
              })
            })]
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Ks.jsx)(nB, {
            amount: ss.pricePerItem
          }), (0, Ks.jsx)("small", {
            children: xs("smpShop:each")
          })]
        }), (0, Ks.jsx)(qs.e, {
          className: "SmpBuyButton",
          disabled: fs || !ss.canAfford && !ss.busy,
          loading: ss.busy,
          onClick: () => {
            ss.onBuy(ss.itemKey)
          },
          children: fs ? xs("smpShop:yours") : (0, Ks.jsx)(nB, {
            amount: Bs
          })
        })]
      })
    }));

    function UG(ss) {
      let {
        view: ds,
        onChange: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return (0, Ks.jsx)(vJ.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: fs("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Ks.jsx)(Xs.e, {
            name: "list"
          }),
          ariaLabel: fs("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Ks.jsx)(Xs.e, {
            name: "grid-2"
          }),
          ariaLabel: fs("smpShop:gridView")
        }],
        value: ds,
        onChange: xs
      })
    }

    function TG(ss) {
      let {
        entries: ds,
        view: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)(), Bs = OG(), Gs = "grid" === xs;
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [!Gs && (0, Ks.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Ks.jsx)("span", {}), (0, Ks.jsx)("span", {
            children: fs("smpShop:columnItem")
          }), (0, Ks.jsx)("span", {
            children: fs("smpShop:columnPriceEach")
          }), (0, Ks.jsx)("span", {
            children: fs("smpShop:columnTotal")
          })]
        }), (0, Ks.jsx)(pG.b, {
          lazyLoadedClassName: Gs ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: rG,
          observerUpdateDeps: [ds.length],
          children: ds.map((ss => {
            var ds, xs;
            let {
              key: fs,
              item: Ys,
              meta: Xs
            } = ss;
            const rs = Xs.quantity * Xs.pricePerItem;
            return (0, Ks.jsx)(vG, {
              itemKey: fs,
              item: Xs.item,
              title: Ys.customTitle,
              quantity: Xs.quantity,
              pricePerItem: Xs.pricePerItem,
              seller: Xs.seller,
              expiresAt: Xs.expiresAt,
              tier: null !== (ds = null === (xs = Ys.enchant) || void 0 === xs ? void 0 : xs.tier) && void 0 !== ds ? ds : null,
              busy: Bs.isPending(fs) || null !== Xs.seller && !1 === Ys.canBuy,
              canAfford: Bs.canAfford(Ys, rs),
              grid: Gs,
              onBuy: Bs.act
            }, fs)
          }))
        }, xs)]
      })
    }
    const yG = [1, 10, 100],
      ZG = [1, 10, 100, 999];

    function CG(ss) {
      var ds, xs, Bs, Gs, Es, Ns, ws, Ls, Vs, Fs;
      const {
        t: is
      } = (0, rs.I)(), Os = OG(), {
        creator: ps,
        mode: us
      } = ss, [gs, es] = (0, fs.useState)(null !== (ds = null === ps || void 0 === ps ? void 0 : ps.meta.item) && void 0 !== ds ? ds : null), [Rs, Ss] = (0, fs.useState)(1), [Ws, cs] = (0, fs.useState)(0), [Hs, vs] = (0, fs.useState)(""), [Us, Ts] = (0, fs.useState)(0), ys = (0, fs.useRef)(gs), Zs = (0, fs.useRef)(!1), [Cs, As] = (0, fs.useState)(!1), zs = null !== (xs = null === ps || void 0 === ps ? void 0 : ps.meta.item) && void 0 !== xs ? xs : null, as = null !== (Bs = null === ps || void 0 === ps ? void 0 : ps.meta.owned) && void 0 !== Bs ? Bs : 0;
      (0, fs.useEffect)((() => {
        ss.searching || null === zs || zs === ys.current || (ys.current = zs, Zs.current = !1, es(zs), cs(0), Ss("list" === us ? Math.max(1, as) : 1))
      }), [zs, ss.searching]);
      const ls = !!ps && !!gs && ps.meta.item === gs,
        os = ls ? ps.meta.owned : null !== (Gs = null === (Es = ss.inventory) || void 0 === Es || null === (Ns = Es.find((ss => ss.item === gs))) || void 0 === Ns ? void 0 : Ns.quantity) && void 0 !== Gs ? Gs : 0,
        ms = "list" === us ? Math.max(1, os) : 45954,
        Is = null !== (ws = ss.prices[0]) && void 0 !== ws ? ws : null,
        Qs = ss.prices.length ? Math.round(ss.prices.reduce(((ss, ds) => ss + ds), 0) / ss.prices.length) : null,
        ks = null === (Ls = ss.inventory) || void 0 === Ls || null === (Vs = Ls.find((ss => ss.item === gs))) || void 0 === Vs ? void 0 : Vs.sellPrice;
      (0, fs.useEffect)((() => {
        var ss;
        ls && (Ss((ss => "list" === us ? Math.min(Math.max(1, ss), Math.max(1, os)) : ss)), Zs.current || cs(null !== (ss = null !== Is && void 0 !== Is ? Is : Qs) && void 0 !== ss ? ss : Math.max(1, null !== ks && void 0 !== ks ? ks : 1)))
      }), [ls, os, gs, Is, Qs]);
      const Ps = ss => {
          Zs.current = !0, cs(ss)
        },
        ns = ds => {
          var xs, fs, Bs;
          ys.current = ds, Zs.current = !1, As(!1), vs(""), Ts((ss => ss + 1)), es(ds), cs(0), Ss("list" === us && null !== (xs = null === (fs = ss.inventory) || void 0 === fs || null === (Bs = fs.find((ss => ss.item === ds))) || void 0 === Bs ? void 0 : Bs.quantity) && void 0 !== xs ? xs : 1), (null === ps || void 0 === ps ? void 0 : ps.meta.item) !== ds && ss.onPickItem(ds)
        },
        Ms = Rs * Ws,
        ts = "list" === us && null !== ps && void 0 !== ps && ps.meta.fee ? function(ss, ds) {
          const xs = Math.max(0, ds - ss.taxFreeAllowance);
          return Math.ceil(Math.round(xs * ss.rate * 1e6) / 1e6)
        }(ps.meta.fee, Ms) : 0,
        hs = !!ps && Os.isPending(ps.key),
        Ds = ls && !ss.searching && Rs >= 1 && Ws >= 1 && ("order" === us || os >= Rs) && !hs,
        sj = !!gs && !ls && !ss.searching && Rs >= 1 && Ws >= 1,
        jj = () => {
          Ds ? Os.act(ps.key, `${Rs}|${Ws}`) : sj && (ss.onPickItem(gs), As(!0))
        };
      (0, fs.useEffect)((() => {
        Cs && ls && !ss.searching && (As(!1), jj())
      }), [Cs, ls, ss.searching]);
      const dj = !!gs && !ls && (ss.searching || Cs),
        xj = gs ? LG(ss.names, gs) : "",
        fj = (0, fs.useMemo)((() => wG(ss.catalogue, Hs).slice(0, 8)), [ss.catalogue, Hs]),
        Jj = ("list" === us ? yG.filter((ss => ss < os)) : ZG).map((ss => ({
          value: ss,
          label: String(ss)
        })));
      "list" === us && os > 0 && Jj.push({
        value: os,
        label: is("smpShop:all", {
          count: os
        })
      });
      const Bj = [];
      return null !== Is && (Is > 1 && Bj.push({
        value: Is - 1,
        label: is("smpShop:undercut", {
          price: QB(Is - 1)
        })
      }), Bj.push({
        value: Is,
        label: is("smpShop:lowest", {
          price: QB(Is)
        })
      })), null !== Qs && Qs !== Is && Bj.push({
        value: Qs,
        label: is("smpShop:average", {
          price: QB(Qs)
        })
      }), (0, Ks.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Ks.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Ks.jsx)("b", {
            children: is("list" === us ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Ks.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": is("smpShop:close"),
            onClick: ss.onClose,
            children: (0, Ks.jsx)(Xs.e, {
              name: "xmark"
            })
          })]
        }), "list" === us && (0, Ks.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Fs = ss.inventory) && void 0 !== Fs && Fs.length ? ss.inventory.map((ss => {
            let {
              item: ds,
              quantity: xs
            } = ss;
            return (0, Ks.jsx)("button", {
              type: "button",
              title: ds,
              className: Ys()("SmpPickerSlot", {
                SmpPickerSlotOn: ds === gs
              }),
              onClick: () => {
                ns(ds)
              },
              children: (0, Ks.jsx)(PB, {
                item: ds,
                amount: xs
              })
            }, ds)
          })) : (0, Ks.jsx)("span", {
            className: "SmpMuted",
            children: is("smpShop:nothingToList")
          })
        }), ("list" === us || !gs) && (0, Ks.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Ks.jsx)(bs.e, {
            className: "SmpSearchInput",
            placeholderText: is("list" === us ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Hs,
            onValueChange: vs,
            blurOnEnter: !0,
            onEnter: () => {
              fj[0] && ns(fj[0].name)
            }
          }, Us), fj.length > 0 && (0, Ks.jsx)("div", {
            className: "SmpPicker",
            children: fj.map((ss => {
              let {
                name: ds
              } = ss;
              return (0, Ks.jsx)("button", {
                type: "button",
                title: ds,
                className: Ys()("SmpPickerSlot", {
                  SmpPickerSlotOn: ds === gs
                }),
                onClick: () => {
                  ns(ds)
                },
                children: (0, Ks.jsx)(PB, {
                  item: ds
                })
              }, ds)
            }))
          })]
        }), gs && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsxs)("div", {
            className: "SmpPickedName",
            children: [xj, dj && (0, Ks.jsx)(sG, {})]
          }), (0, Ks.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Ks.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ks.jsxs)("span", {
                children: [is("smpShop:quantity"), "list" === us && ls && (0, Ks.jsx)("small", {
                  children: is("smpShop:youHave", {
                    count: os
                  })
                })]
              }), (0, Ks.jsx)(jG, {
                value: Rs,
                onChange: Ss,
                max: ms,
                label: is("smpShop:quantity")
              }), (0, Ks.jsx)(DB, {
                options: Jj,
                value: Rs,
                onChange: Ss,
                ariaLabel: is("smpShop:quantity")
              })]
            }), (0, Ks.jsxs)("div", {
              className: "SmpField",
              children: [(0, Ks.jsx)("span", {
                children: is("smpShop:pricePerItem")
              }), (0, Ks.jsx)(jG, {
                value: Math.max(1, Ws),
                onChange: Ps,
                max: 9999999,
                step: dG,
                label: is("smpShop:pricePerItem")
              }), (0, Ks.jsx)(DB, {
                options: Bj,
                value: Ws,
                onChange: Ps,
                ariaLabel: is("smpShop:pricePerItem")
              })]
            })]
          }), "list" === us && (0, Ks.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Ks.jsxs)("span", {
              children: [is("smpShop:youGet"), " ", (0, Ks.jsx)(nB, {
                amount: Math.max(0, Ms - ts),
                exact: !0
              })]
            }), (0, Ks.jsx)("small", {
              children: ts > 0 ? is("smpShop:listingFee", {
                fee: ts.toLocaleString("en-US")
              }) : is("smpShop:listingRules")
            })]
          }), (0, Ks.jsx)(qs.q, {
            className: "SmpSubmit",
            disabled: !Ds && !sj && !hs,
            loading: hs || dj || ls && ss.searching,
            onClick: jj,
            children: "list" === us ? is("smpShop:listButton", {
              count: Rs,
              item: xj
            }) : (0, Ks.jsxs)(Ks.Fragment, {
              children: [is("smpShop:orderButton", {
                count: Rs,
                item: xj
              }), " ", Ws >= 1 && (0, Ks.jsx)(nB, {
                amount: Ms
              })]
            })
          })]
        })]
      })
    }

    function AG() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), xs = OG(), Bs = null === (ss = xs.shopInfo[xs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Gs = XG(Bs, "search"), Ys = XG(Bs, "creator"), Xs = YG(Bs, "enchantedCreator"), Es = YG(Bs, "listing"), Ns = XG(Bs, "empty"), ws = eG(Gs, Es.length > 0 || null !== Ns), {
        searched: Ls,
        shown: Vs,
        loading: Fs
      } = ws, [is, Os] = (0, fs.useState)(!1), [ps, us] = function() {
        const [ss, ds] = (0, HG.d)("smpMarketView", "list");
        return ["grid" === ss ? "grid" : "list", ds]
      }(), gs = "grid" === ps, es = (0, fs.useMemo)((() => Es.filter((ss => {
        let {
          meta: ds
        } = ss;
        return null !== ds.seller && ds.item === Ls
      })).map((ss => {
        let {
          meta: ds
        } = ss;
        return ds.pricePerItem
      })).sort(((ss, ds) => ss - ds))), [Es, Ls]), Rs = (0, fs.useMemo)((() => {
        const ss = new Set(ws.catalogue.map((ss => {
          let {
            name: ds
          } = ss;
          return ds
        })));
        return function(ss) {
          for (const ds in ss)
            if ("sell" === ss[ds].smp) return YG(ss[ds].items, "sell").filter((ss => {
              let {
                item: ds
              } = ss;
              return !ds.enchant
            })).map((ss => {
              let {
                meta: ds
              } = ss;
              return {
                item: ds.item,
                quantity: ds.quantity,
                sellPrice: ds.pricePerItem
              }
            }));
          return []
        }(xs.shopInfo).filter((ds => {
          let {
            item: xs
          } = ds;
          return ss.has(xs)
        }))
      }), [xs.shopInfo, ws.catalogue]);
      return (0, Ks.jsx)(WG, {
        browser: ws,
        className: "SmpMarketTab",
        recentLabel: ds("smpShop:recentlyListed"),
        action: (0, Ks.jsx)(qs.q, {
          className: "SmpSellButton",
          onClick: () => {
            Os((ss => !ss))
          },
          children: ds("smpShop:sell")
        }),
        above: is && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(CG, {
            mode: "list",
            creator: Ys,
            inventory: Rs,
            catalogue: ws.catalogue,
            names: ws.names,
            searching: Fs,
            prices: es,
            onPickItem: ws.searchFor,
            onClose: () => {
              Os(!1)
            }
          }), Xs.length > 0 && (0, Ks.jsx)(zG, {
            entries: Xs
          })]
        }),
        listControls: (0, Ks.jsx)(UG, {
          view: ps,
          onChange: us
        }),
        summary: Vs && (Es.length > 0 ? ds(1 === Es.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Es.length,
          price: QB(cG(Es, "min"))
        }) : ds("smpShop:noOneSelling", {
          item: LG(ws.names, Vs)
        })),
        list: Fs ? (0, Ks.jsx)(MB, {
          grid: gs
        }) : Es.length > 0 ? (0, Ks.jsx)(TG, {
          entries: Es,
          view: ps
        }) : Ns ? (0, Ks.jsx)(hB, {
          entry: Ns
        }) : (0, Ks.jsx)(MB, {
          count: 3,
          grid: gs
        })
      })
    }

    function zG(ss) {
      let {
        entries: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), Bs = OG(), [Gs, Ys] = (0, fs.useState)({});
      return (0, Ks.jsx)("div", {
        className: "SmpList",
        children: ds.map((ss => {
          var ds, fs, Xs;
          let {
            key: rs,
            item: Es,
            meta: Ns
          } = ss;
          const ws = null !== (ds = Gs[rs]) && void 0 !== ds ? ds : 1;
          return (0, Ks.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Ks.jsx)(PB, {
              item: Ns.item,
              amount: Ns.quantity,
              tier: null !== (fs = null === (Xs = Es.enchant) || void 0 === Xs ? void 0 : Xs.tier) && void 0 !== fs ? fs : null
            }), (0, Ks.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Ks.jsx)("b", {
                children: (0, Ks.jsx)(ZB.e, {
                  text: Es.customTitle
                })
              }), (0, Ks.jsx)("small", {
                children: xs("smpShop:enchantedListing")
              })]
            }), (0, Ks.jsx)(jG, {
              value: ws,
              onChange: ss => {
                Ys({
                  ...Gs,
                  [rs]: ss
                })
              },
              max: 9999999,
              step: dG,
              label: xs("smpShop:pricePerItem")
            }), (0, Ks.jsxs)(qs.q, {
              loading: Bs.isPending(rs),
              onClick: () => {
                Bs.act(rs, String(ws))
              },
              children: [xs("smpShop:list"), " ", (0, Ks.jsx)(nB, {
                amount: ws
              })]
            })]
          }, rs)
        }))
      })
    }
    const aG = (0, fs.memo)((function(ss) {
      let {
        itemKey: ds,
        item: xs,
        quantity: fs,
        pricePerItem: Bs,
        tier: Gs,
        selected: Xs,
        onSelect: rs
      } = ss;
      return (0, Ks.jsxs)("button", {
        type: "button",
        className: Ys()("SmpInventorySlot", {
          SmpInventorySlotOn: Xs
        }),
        title: xs,
        onClick: () => {
          rs(ds)
        },
        children: [(0, Ks.jsx)(PB, {
          item: xs,
          amount: fs,
          tier: Gs
        }), (0, Ks.jsx)(nB, {
          amount: Bs
        })]
      })
    }));

    function lG() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), xs = OG(), Bs = null === (ss = xs.shopInfo[xs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Gs = YG(Bs, "sell"), Xs = XG(Bs, "empty"), [Es, qs] = (0, fs.useState)(null), [Ns, ws] = (0, fs.useState)({}), Ls = Gs.find((ss => {
        let {
          key: ds
        } = ss;
        return ds === Es
      }));
      return 0 === Gs.length ? (0, Ks.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ks.jsx)(tB, {
          title: Xs ? (0, Ks.jsx)(ZB.e, {
            text: Xs.item.customTitle
          }) : ds("smpShop:nothingToSell"),
          children: Xs && (0, Ks.jsx)(ZB.e, {
            text: Xs.item.description
          })
        })
      }) : (0, Ks.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Ks.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Gs.map((ss => {
            var ds, xs;
            let {
              key: fs,
              item: Bs,
              meta: Gs
            } = ss;
            return (0, Ks.jsx)(aG, {
              itemKey: fs,
              item: Gs.item,
              quantity: Gs.quantity,
              pricePerItem: Gs.pricePerItem,
              tier: null !== (ds = null === (xs = Bs.enchant) || void 0 === xs ? void 0 : xs.tier) && void 0 !== ds ? ds : null,
              selected: fs === Es,
              onSelect: qs
            }, fs)
          }))
        }), (0, Ks.jsx)("div", {
          className: Ys()("SmpSellBar", {
            SmpSellBarIdle: !Ls
          }),
          children: Ls ? (0, Ks.jsx)(oG, {
            entry: Ls,
            choice: VG(Ls.item, Ns[Ls.key]),
            onChoose: ss => {
              ws({
                ...Ns,
                [Ls.key]: ss
              })
            }
          }) : (0, Ks.jsx)("span", {
            className: "SmpMuted",
            children: ds("smpShop:tapToSell")
          })
        })]
      })
    }

    function oG(ss) {
      var ds, xs, fs, Bs;
      let {
        entry: Gs,
        choice: Ys,
        onChoose: Xs
      } = ss;
      const {
        t: Es
      } = (0, rs.I)(), Ns = OG(), {
        key: ws,
        item: Ls,
        meta: Vs
      } = Gs, Fs = NG("dropdown" === (null === (ds = Ls.userInput) || void 0 === ds ? void 0 : ds.type) ? Ls.userInput.dropdownOptions : []), is = null === Ys ? 0 : -(0, WB.e)(Ls, Ys);
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)(PB, {
          item: Vs.item,
          amount: Vs.quantity,
          tier: null !== (xs = null === (fs = Ls.enchant) || void 0 === fs ? void 0 : fs.tier) && void 0 !== xs ? xs : null
        }), (0, Ks.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ks.jsx)("b", {
            children: (0, Ks.jsx)(ZB.e, {
              text: null !== (Bs = Ls.customTitle) && void 0 !== Bs ? Bs : Vs.item
            })
          }), (0, Ks.jsx)("small", {
            children: Es("smpShop:sellEach", {
              count: Vs.quantity
            })
          })]
        }), (0, Ks.jsx)(DB, {
          options: Fs.map((ss => {
            let {
              label: ds,
              quantity: xs,
              isAll: fs
            } = ss;
            return {
              value: ds,
              label: fs ? Es("smpShop:all", {
                count: xs
              }) : String(xs)
            }
          })),
          value: Ys,
          onChange: Xs,
          ariaLabel: Es("smpShop:quantity")
        }), (0, Ks.jsxs)(qs.q, {
          loading: Ns.isPending(ws),
          disabled: null === Ys,
          onClick: () => {
            Ns.act(ws, Ys)
          },
          children: [Es("smpShop:sellButton"), " ", (0, Ks.jsx)(nB, {
            amount: is
          })]
        })]
      })
    }
    var mG = xs(3537),
      IG = xs(2515),
      QG = xs(2450),
      kG = xs(3433);

    function PG(ss) {
      let {
        count: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), fs = (0, Os.d)().userContext.getPlayerRanks().includes(ns.c.rank), Bs = (0, QG.f)(), Gs = fs ? mG.l : mG.g;
      return (0, Ks.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [xs(ds > Gs ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: ds,
          limit: Gs
        }), !fs && Bs && (0, Ks.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, kG.s)("smpListings", "hyperLimit")
          },
          children: [(0, Ks.jsx)(IG.e, {}), " ", xs("smpShop:hyperRankUpTo", {
            count: mG.l
          })]
        })]
      })
    }

    function nG() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), xs = OG(), fs = null === (ss = xs.shopInfo[xs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Bs = YG(fs, "collect"), Gs = YG(fs, "myListing"), Ys = (ss, ds) => xs.isPending(ss) || !1 === ds.canBuy;
      return (0, Ks.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Ks.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ds("smpShop:readyToCollect")
        }), Bs.length > 0 ? (0, Ks.jsx)("div", {
          className: "SmpList",
          children: Bs.map((ss => {
            var fs, Bs;
            let {
              key: Gs,
              item: Xs,
              meta: rs
            } = ss;
            return (0, Ks.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ks.jsx)(PB, {
                item: "sold" === rs.type ? "Gold Coin" : rs.item,
                amount: "sold" === rs.type ? 0 : rs.quantity,
                tier: null !== (fs = null === (Bs = Xs.enchant) || void 0 === Bs ? void 0 : Bs.tier) && void 0 !== fs ? fs : null
              }), (0, Ks.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ks.jsx)("b", {
                  children: (0, Ks.jsx)(ZB.e, {
                    text: Xs.customTitle
                  })
                }), (0, Ks.jsx)("small", {
                  children: (0, Ks.jsx)(ZB.e, {
                    text: Xs.description
                  })
                })]
              }), (0, Ks.jsx)(qs.l, {
                loading: Ys(Gs, Xs),
                onClick: () => {
                  xs.act(Gs)
                },
                children: ds("smpShop:collect")
              })]
            }, Gs)
          }))
        }) : (0, Ks.jsx)(tB, {
          title: ds("smpShop:nothingToCollect"),
          children: ds("smpShop:nothingToCollectHint")
        }), (0, Ks.jsx)(PG, {
          count: Gs.length
        }), Gs.length > 0 ? (0, Ks.jsx)("div", {
          className: "SmpList",
          children: Gs.map((ss => {
            var fs, Bs;
            let {
              key: Gs,
              item: Xs,
              meta: rs
            } = ss;
            return (0, Ks.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ks.jsx)(PB, {
                item: rs.item,
                amount: rs.quantity,
                tier: null !== (fs = null === (Bs = Xs.enchant) || void 0 === Bs ? void 0 : Bs.tier) && void 0 !== fs ? fs : null
              }), (0, Ks.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ks.jsx)("b", {
                  children: (0, Ks.jsx)(ZB.e, {
                    text: Xs.customTitle
                  })
                }), (0, Ks.jsx)("small", {
                  children: ds("smpShop:timeLeft", {
                    time: qG(rs.expiresAt)
                  })
                })]
              }), (0, Ks.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Ks.jsx)(nB, {
                  amount: rs.pricePerItem
                }), (0, Ks.jsx)("small", {
                  children: ds("smpShop:each")
                })]
              }), (0, Ks.jsx)(qs.Q, {
                loading: Ys(Gs, Xs),
                onClick: () => {
                  xs.act(Gs)
                },
                children: ds("smpShop:cancel")
              })]
            }, Gs)
          }))
        }) : (0, Ks.jsx)(tB, {
          title: ds("smpShop:noActiveListings"),
          children: ds("smpShop:noActiveListingsHint")
        })]
      })
    }

    function MG(ss) {
      let {
        done: ds,
        of: xs
      } = ss;
      return (0, Ks.jsx)("span", {
        className: "SmpProgress",
        children: (0, Ks.jsx)("i", {
          style: {
            width: `${Math.min(100,ds/Math.max(1,xs)*100)}%`
          }
        })
      })
    }

    function tG(ss) {
      var ds, xs, fs;
      let {
        entry: Bs,
        choice: Gs,
        onChoose: Ys
      } = ss;
      const {
        t: Xs
      } = (0, rs.I)(), Es = OG(), {
        key: Ns,
        item: ws,
        meta: Ls
      } = Bs, Vs = "dropdown" === (null === (ds = ws.userInput) || void 0 === ds ? void 0 : ds.type) ? ws.userInput.dropdownOptions : [], Fs = !0 === Ls.processing, is = null !== Ls.creator && (Ls.owned > 0 || Fs), Os = is && Ls.owned > 0 ? NG(Vs) : [], ps = null === Gs ? 0 : null !== (xs = null === (fs = Os.find((ss => ss.label === Gs))) || void 0 === fs ? void 0 : fs.quantity) && void 0 !== xs ? xs : 0;
      return (0, Ks.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Ks.jsx)(PB, {
          item: Ls.item
        }), (0, Ks.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Ks.jsx)("b", {
            children: (0, Ks.jsx)(ZB.e, {
              text: ws.customTitle
            })
          }), (0, Ks.jsxs)("small", {
            children: [(0, Ks.jsx)(nB, {
              amount: Ls.pricePerItem
            }), " ", Xs("smpShop:each"), " \xb7", " ", null === Ls.creator ? Xs("smpShop:you") : (0, Ks.jsx)(ZB.e, {
              text: [{
                entityName: Ls.creator
              }]
            })]
          }), (0, Ks.jsx)(MG, {
            done: Ls.delivered,
            of: Ls.wanted
          })]
        }), is ? (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(DB, {
            options: Os.map((ss => {
              let {
                label: ds,
                quantity: xs,
                isAll: fs
              } = ss;
              return {
                value: ds,
                label: fs ? Xs("smpShop:max", {
                  count: xs
                }) : String(xs)
              }
            })),
            value: Gs,
            onChange: Ys,
            ariaLabel: Xs("smpShop:quantity")
          }), (0, Ks.jsxs)(qs.q, {
            loading: Es.isPending(Ns) || Fs,
            disabled: null === Gs,
            onClick: () => {
              Es.act(Ns, Gs)
            },
            children: [Xs("smpShop:deliver"), " ", (0, Ks.jsx)(nB, {
              amount: ps * Ls.pricePerItem
            })]
          })]
        }) : (0, Ks.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Ls.creator ? Xs("smpShop:yourOrder") : Xs("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function hG() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), xs = OG(), Bs = null === (ss = xs.shopInfo[xs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Gs = XG(Bs, "search"), Ys = XG(Bs, "creator"), Xs = YG(Bs, "order"), Es = XG(Bs, "empty"), Ns = eG(Gs, Xs.length > 0 || null !== Es), [ws, Ls] = (0, fs.useState)(!1), [Vs, Fs] = (0, fs.useState)({});
      return (0, Ks.jsx)(WG, {
        browser: Ns,
        recentLabel: ds("smpShop:recentOrders"),
        action: (0, Ks.jsx)(qs.q, {
          onClick: () => {
            Ls((ss => !ss))
          },
          children: ds("smpShop:createOrder")
        }),
        above: ws && (0, Ks.jsx)(CG, {
          mode: "order",
          creator: Ys,
          catalogue: Ns.catalogue,
          names: Ns.names,
          searching: Ns.loading,
          prices: [],
          onPickItem: Ns.searchFor,
          onClose: () => {
            Ls(!1)
          }
        }),
        onBack: () => {
          Ls(!1)
        },
        summary: Xs.length > 0 && ds(1 === Xs.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Xs.length,
          price: QB(cG(Xs, "max"))
        }),
        list: Ns.loading ? (0, Ks.jsx)(MB, {}) : Xs.length > 0 ? (0, Ks.jsx)(pG.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: rG,
          observerUpdateDeps: [Xs.length],
          children: Xs.map((ss => (0, Ks.jsx)(tG, {
            entry: ss,
            choice: VG(ss.item, Vs[ss.key]),
            onChoose: ds => {
              Fs({
                ...Vs,
                [ss.key]: ds
              })
            }
          }, ss.key)))
        }) : Es ? (0, Ks.jsx)(hB, {
          entry: Es
        }) : (0, Ks.jsx)(MB, {
          count: 3
        })
      })
    }

    function DG() {
      var ss;
      const {
        t: ds
      } = (0, rs.I)(), xs = OG(), fs = YG(null === (ss = xs.shopInfo[xs.categoryKey]) || void 0 === ss ? void 0 : ss.items, "myOrder");
      return 0 === fs.length ? (0, Ks.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ks.jsx)(tB, {
          title: ds("smpShop:noOrders"),
          children: ds("smpShop:noOrdersHint")
        })
      }) : (0, Ks.jsx)("div", {
        className: "SmpScreen",
        children: (0, Ks.jsx)("div", {
          className: "SmpList",
          children: fs.map((ss => {
            let {
              key: fs,
              item: Bs,
              meta: Gs
            } = ss;
            const Ys = xs.isPending(fs) || !1 === Bs.canBuy;
            return (0, Ks.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Ks.jsx)(PB, {
                item: Gs.item,
                amount: Gs.collectable
              }), (0, Ks.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Ks.jsx)("b", {
                  children: (0, Ks.jsx)(ZB.e, {
                    text: Bs.customTitle
                  })
                }), (0, Ks.jsxs)("small", {
                  children: [(0, Ks.jsx)(nB, {
                    amount: Gs.pricePerItem
                  }), " ", ds("smpShop:each"), Gs.collectable > 0 && ` \xb7 ${ds("smpShop:readyCount",{count:Gs.collectable})}`]
                }), (0, Ks.jsx)(MG, {
                  done: Gs.delivered,
                  of: Gs.wanted
                })]
              }), Gs.collectable > 0 ? (0, Ks.jsx)(qs.l, {
                loading: Ys,
                onClick: () => {
                  xs.act(fs)
                },
                children: ds("smpShop:collectCount", {
                  count: Gs.collectable
                })
              }) : (0, Ks.jsx)(qs.Q, {
                loading: Ys,
                onClick: () => {
                  xs.act(fs)
                },
                children: ds("smpShop:cancel")
              })]
            }, fs)
          }))
        })
      })
    }
    const sY = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      jY = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function dY(ss, ds) {
      let xs = !1;
      const fs = {};
      for (const Bs in ss) ds(Bs, ss[Bs]) ? fs[Bs] = ss[Bs] : xs = !0;
      return xs ? fs : ss
    }

    function xY(ss) {
      var ds, xs, Bs, Gs;
      const {
        show: Es,
        shopInfo: qs,
        selectedCategoryKey: Ns
      } = ss, {
        t: ws
      } = (0, rs.I)(), Ls = null !== Ns && void 0 !== Ns ? Ns : "", Vs = GG(qs, Ls), Fs = null === (ds = qs[Ls]) || void 0 === ds ? void 0 : ds.items, is = null !== Vs, [Os, ps] = (0, fs.useState)({}), [us, gs] = (0, fs.useState)([]), [es, Rs] = (0, fs.useState)(!1), [Ss, bs] = (0, fs.useState)(null), [, Ws] = (0, fs.useState)(0), cs = (0, fs.useRef)(0), Hs = (0, fs.useRef)({}), vs = (0, fs.useRef)({
        items: Fs,
        pending: Os,
        shopInfo: qs,
        active: is,
        show: Es,
        canAfford: ss.canAfford,
        buy: ss.buy
      });
      vs.current = {
        items: Fs,
        pending: Os,
        shopInfo: qs,
        active: is,
        show: Es,
        canAfford: ss.canAfford,
        buy: ss.buy
      };
      const Us = (0, fs.useCallback)((ss => {
        cs.current++;
        const ds = cs.current;
        gs((xs => [{
          id: ds,
          text: ss
        }, ...xs].slice(0, 8))), bs(ds)
      }), []);
      (0, fs.useEffect)((() => {
        if (null === Ss) return;
        const ss = setTimeout((() => {
          bs(null)
        }), mB.c);
        return () => {
          clearTimeout(ss)
        }
      }), [Ss]), (0, fs.useEffect)((() => {
        const ds = ss.message;
        if (!ds) return;
        const {
          shopInfo: xs,
          active: fs,
          items: Bs
        } = vs.current, Gs = null !== ds.categoryKey ? null !== GG(xs, ds.categoryKey) : fs;
        (Gs || fs) && Us(ds.text), Gs && ps((ss => dY(ss, (ss => {
          var ds, xs;
          return !sY.has(null === Bs || void 0 === Bs || null === (ds = Bs[ss]) || void 0 === ds || null === (xs = ds.smp) || void 0 === xs ? void 0 : xs.kind)
        }))))
      }), [ss.message, Us]), (0, fs.useEffect)((() => {
        ps((ss => dY(ss, ((ss, ds) => FG(null === Fs || void 0 === Fs ? void 0 : Fs[ss]) === ds.snapshot))))
      }), [qs, Fs]);
      const Ts = Object.keys(Os).length > 0;
      (0, fs.useEffect)((() => {
        if (!Ts) return;
        const ss = setInterval((() => {
          const {
            pending: ss,
            items: ds,
            show: xs
          } = vs.current;
          if (!xs) return;
          Ws((ss => ss + 1));
          const fs = Date.now(),
            Bs = Object.keys(ss).filter((xs => fs - ss[xs].at >= 12e3 && FG(null === ds || void 0 === ds ? void 0 : ds[xs]) === ss[xs].snapshot));
          if (0 === Bs.length) return;
          const Gs = Bs.some((xs => {
            var fs, Bs;
            return "search" !== (null === ds || void 0 === ds || null === (fs = ds[xs]) || void 0 === fs || null === (Bs = fs.smp) || void 0 === Bs ? void 0 : Bs.kind) || ss[xs].resend
          }));
          for (const Ys of Bs) Hs.current[Ys] = fs;
          ps((ss => dY(ss, (ss => !Bs.includes(ss))))), Gs && Us(ws("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ss)
        }
      }), [Ts]), (0, fs.useEffect)((() => {
        ps({})
      }), [Ls]), (0, fs.useEffect)((() => {
        Es || Rs(!1)
      }), [Es]);
      const ys = (0, fs.useCallback)((function(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: fs,
            pending: Bs,
            canAfford: Gs,
            buy: Ys
          } = vs.current, Xs = null === fs || void 0 === fs ? void 0 : fs[ss];
          if (!Xs || ss in Bs || !1 === Xs.canBuy) return !1;
          if (!Gs(Xs, (0, WB.e)(Xs, ds))) return !1;
          Ys(ss, Xs, ds);
          const rs = {
            snapshot: FG(Xs),
            at: Date.now(),
            resend: xs
          };
          return vs.current.pending = {
            ...vs.current.pending,
            [ss]: rs
          }, ps((ds => ({
            ...ds,
            [ss]: rs
          }))), !0
        }), []),
        Zs = (0, fs.useMemo)((() => ({
          shopInfo: qs,
          categoryKey: Ls,
          canAfford: ss.canAfford,
          isPending: ss => ss in Os,
          gaveUpAt: ss => {
            var ds;
            return null !== (ds = Hs.current[ss]) && void 0 !== ds ? ds : 0
          },
          act: ys,
          notify: Us
        })), [qs, Ls, ss.canAfford, Os, ys, Us]),
        Cs = Math.min(...Object.values(Os).map((ss => ss.at))),
        As = Ts && Date.now() - Cs > 1500,
        zs = us.length > 1,
        as = null !== (xs = null === (Bs = qs[Ls]) || void 0 === Bs ? void 0 : Bs.customTitle) && void 0 !== xs ? xs : Ls,
        ls = null === (Gs = qs[Ls]) || void 0 === Gs ? void 0 : Gs.description;
      let os = null;
      return "market" === Vs ? os = (0, Ks.jsx)(AG, {}) : "sell" === Vs ? os = (0, Ks.jsx)(lG, {}) : "collect" === Vs ? os = (0, Ks.jsx)(nG, {}) : "orders" === Vs ? os = (0, Ks.jsx)(hG, {}) : "myOrders" === Vs && (os = (0, Ks.jsx)(DG, {})), (0, Ks.jsx)(iG.Provider, {
        value: Zs,
        children: (0, Ks.jsx)("div", {
          className: "SmpShopHost",
          hidden: !is,
          children: (0, Ks.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Ks.jsx)("header", {
              className: "SmpHeader",
              children: (0, Ks.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Ks.jsxs)("h2", {
                  children: [Vs && (0, Ks.jsx)(Xs.e, {
                    name: jY[Vs]
                  }), ws(as)]
                }), ls && (0, Ks.jsx)("p", {
                  children: (0, Ks.jsx)(ZB.e, {
                    text: ls
                  })
                })]
              })
            }), (0, Ks.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Es && os
            }), (0, Ks.jsxs)("button", {
              type: "button",
              className: Ys()("SmpStatus", {
                SmpStatusWaiting: Ts,
                SmpStatusFresh: !Ts && null !== Ss,
                SmpStatusHasHistory: zs
              }),
              "aria-live": "polite",
              "aria-expanded": zs ? es : void 0,
              onClick: () => {
                zs && Rs((ss => !ss))
              },
              children: [Ts ? (0, Ks.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Ks.jsx)(sG, {}), ws(As ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : us[0] ? (0, Ks.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Ks.jsx)(ZB.e, {
                  text: us[0].text
                })
              }, us[0].id) : (0, Ks.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: ws("smpShop:ready")
              }), zs && (0, Ks.jsx)("small", {
                children: ws("smpShop:recentMessages", {
                  count: us.length
                })
              })]
            }), es && zs && (0, Ks.jsx)("div", {
              className: "SmpStatusHistory",
              children: us.map((ss => (0, Ks.jsx)("div", {
                children: (0, Ks.jsx)(ZB.e, {
                  text: ss.text
                })
              }, ss.id)))
            })]
          })
        })
      })
    }
    var fY = xs(2396),
      JY = xs(36694);
    const BY = "\x1floadout";

    function GY(ss) {
      const ds = [];
      for (const xs in ss) {
        const fs = ss[xs].loadout;
        fs && ds.push({
          categoryKey: xs,
          config: fs
        })
      }
      return ds.sort(((ss, ds) => YY(ss.config) - YY(ds.config)))
    }

    function YY(ss) {
      return "gun" === ss.slot ? 0 : ss.tier
    }

    function XY(ss) {
      const ds = [];
      for (const xs of (0, mB.p)(ss)) ss[xs].loadout ? ds.includes(BY) || ds.push(BY) : ds.push(xs);
      return ds
    }

    function rY(ss, ds) {
      const xs = [];
      for (const fs in ss) {
        const Bs = ss[fs].loadout;
        (null === Bs || void 0 === Bs ? void 0 : Bs.kind) === ds && xs.push({
          key: fs,
          item: ss[fs],
          meta: Bs
        })
      }
      return xs.sort(((ss, ds) => {
        const xs = qY(ss.meta) - qY(ds.meta);
        return 0 !== xs ? xs : ss.meta.free !== ds.meta.free ? ss.meta.free ? -1 : 1 : ss.key.localeCompare(ds.key)
      }))
    }
    const EY = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function qY(ss) {
      return "gun" === ss.kind ? EY.indexOf(ss.gunClass) : 0
    }
    const NY = ["damage", "fireRate", "accuracy"];

    function KY(ss, ds) {
      var xs, fs, Bs;
      const Gs = JY.c[ss];
      if (!Gs) return null;
      const Ys = {
        ...Gs,
        ...ds
      };
      return {
        damage: Ys.damage * (null !== (xs = Ys.shotPelletCount) && void 0 !== xs ? xs : 1),
        fireRate: wY(Ys.fireRate, null !== (fs = Ys.burstCount) && void 0 !== fs ? fs : 1, null !== (Bs = Ys.burstDelay) && void 0 !== Bs ? Bs : 0),
        accuracy: -(Ys.altInaccuracyStanding + Ys.altInaccuracyFromShot),
        clipSize: Ys.clipSize
      }
    }

    function wY(ss, ds, xs) {
      return 6e4 * ds / (6e4 / ss + (ds - 1) * xs)
    }

    function LY(ss, ds, xs, fs) {
      if ("accuracy" !== ss) return xs <= 0 ? 1 : ds / xs;
      const Bs = Math.sqrt(-fs) - Math.sqrt(-xs);
      return Bs <= 0 ? 1 : 1 - (Math.sqrt(-ds) - Math.sqrt(-xs)) / Bs * .94
    }

    function VY(ss) {
      let {
        iconName: ds
      } = ss;
      return es.gameBridge.lookup("isItemName", ds) ? (0, Ks.jsx)(vB.d, {
        itemName: ds,
        amount: 1
      }) : (0, Ks.jsx)(Xs.e, {
        name: ds,
        className: "2x"
      })
    }

    function FY(ss) {
      let {
        currency: ds,
        className: xs,
        iconRef: fs
      } = ss;
      return (0, Ks.jsx)("span", {
        ref: fs,
        className: xs,
        style: {
          color: ds.iconColour
        },
        children: (0, Ks.jsx)(VY, {
          iconName: ds.icon
        })
      })
    }
    const iY = {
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

    function OY(ss) {
      let {
        entry: ds,
        stats: xs,
        bars: fs,
        compared: Bs,
        buy: Gs,
        canAfford: Es,
        currency: qs
      } = ss;
      const {
        t: Ns
      } = (0, rs.I)(), {
        meta: ws
      } = ds;
      return (0, Ks.jsxs)("div", {
        className: Ys()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: ws.equipped,
          LoadoutCardLocked: !ws.unlocked
        }),
        children: [!ws.unlocked && (0, Ks.jsx)(Xs.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ks.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Ks.jsx)(vB.d, {
            itemName: ws.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Ks.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ks.jsx)("b", {
            children: ds.key
          }), (0, Ks.jsxs)("small", {
            children: [Ns(iY[ws.gunClass]), xs && (0, Ks.jsxs)(Ks.Fragment, {
              children: [" \xb7 ", Ns("loadoutShop:rounds", {
                count: xs.clipSize
              })]
            })]
          })]
        }), xs && fs && (0, Ks.jsx)("div", {
          className: "LoadoutStats",
          children: NY.map((ss => {
            const ds = Bs ? function(ss, ds) {
              const xs = Math.max(Math.abs(ss), Math.abs(ds), 1);
              return Math.abs(ss - ds) / xs < .05 ? null : ss > ds ? "better" : "worse"
            }(xs[ss], Bs[ss]) : null;
            return (0, Ks.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Ks.jsx)("span", {
                children: Ns(`loadoutShop:${ss}`)
              }), (0, Ks.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Ks.jsx)("i", {
                  className: Ys()({
                    LoadoutBarBetter: "better" === ds,
                    LoadoutBarWorse: "worse" === ds
                  }),
                  style: {
                    width: 100 * fs[ss] + "%"
                  }
                })
              })]
            }, ss)
          }))
        }), (0, Ks.jsx)(uY, {
          entry: ds,
          buy: Gs,
          canAfford: Es,
          currency: qs
        })]
      })
    }

    function pY(ss) {
      let {
        entry: ds,
        buy: xs,
        canAfford: fs,
        currency: Bs
      } = ss;
      const {
        meta: Gs
      } = ds;
      return (0, Ks.jsxs)("div", {
        className: Ys()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Gs.equipped,
          LoadoutCardLocked: !Gs.unlocked
        }),
        children: [!Gs.unlocked && (0, Ks.jsx)(Xs.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Ks.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Ks.jsx)(Xs.e, {
            name: Gs.icon
          })
        }), (0, Ks.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Ks.jsx)("b", {
            children: ds.key
          }), (0, Ks.jsx)("small", {
            children: Gs.description
          })]
        }), (0, Ks.jsx)(uY, {
          entry: ds,
          buy: xs,
          canAfford: fs,
          currency: Bs
        })]
      })
    }

    function uY(ss) {
      let {
        entry: ds,
        buy: xs,
        canAfford: fs,
        currency: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), {
        meta: Es,
        item: Ns
      } = ds, ws = () => {
        xs(ds.key, Ns)
      };
      return (0, Ks.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Es.equipped && (0, Ks.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Ks.jsx)(Xs.e, {
            name: "check"
          }), Gs("loadoutShop:equipped")]
        }), Es.unlocked && !Es.equipped && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)("span", {
            className: "LoadoutCardState",
            children: Es.free ? Gs("loadoutShop:free") : Gs("loadoutShop:owned")
          }), (0, Ks.jsx)(qs.e, {
            className: "LoadoutCardButton",
            disabled: !fs,
            onClick: ws,
            children: Gs("loadoutShop:equip")
          })]
        }), !Es.unlocked && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsxs)("span", {
            className: Ys()("LoadoutPrice", {
              LoadoutPriceShort: !fs
            }),
            children: [Bs && (0, Ks.jsx)(FY, {
              currency: Bs,
              className: "LoadoutPriceIcon"
            }), Ns.cost]
          }), (0, Ks.jsx)(qs.l, {
            className: "LoadoutCardButton",
            disabled: !fs,
            onClick: ws,
            children: Gs("loadoutShop:unlock")
          })]
        })]
      })
    }

    function gY(ss) {
      let {
        shopInfo: ds,
        selectedCategoryKey: xs,
        selectCategory: Bs,
        buy: Gs,
        canAfford: Ys,
        currencyAmounts: Xs
      } = ss;
      const {
        t: Es
      } = (0, rs.I)(), qs = GY(ds), {
        loadout: Ns,
        items: ws
      } = ds[xs], Ls = ss => Ys(ss, (0, WB.e)(ss, null)), Vs = {
        buy: (ss, ds) => {
          Ls(ds) && Gs(ss, ds)
        },
        affordable: Ls,
        currencyAmounts: Xs
      };
      return (0, Ks.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Ks.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Ks.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Ks.jsx)("h2", {
              children: Es("loadoutShop:title")
            }), (0, Ks.jsx)("p", {
              children: Es("loadoutShop:subtitle")
            })]
          }), (0, Ks.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: qs.map((ss => {
              var Gs, Ys;
              const {
                config: rs
              } = ss;
              return (0, Ks.jsxs)(fs.Fragment, {
                children: ["perk" === rs.slot && (0, Ks.jsx)(RY, {
                  points: rs.points,
                  reached: (null !== (Gs = null === Xs || void 0 === Xs || null === (Ys = Xs[rs.pointsCurrency]) || void 0 === Ys ? void 0 : Ys.amount) && void 0 !== Gs ? Gs : 0) >= rs.points
                }), (0, Ks.jsx)(SY, {
                  slot: ss,
                  items: ds[ss.categoryKey].items,
                  selected: ss.categoryKey === xs,
                  onClick: () => {
                    Bs(ss.categoryKey)
                  }
                })]
              }, ss.categoryKey)
            }))
          }), (0, Ks.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Ns || void 0 === Ns ? void 0 : Ns.slot) && (0, Ks.jsx)(WY, {
              items: ws,
              ...Vs
            }), "perk" === (null === Ns || void 0 === Ns ? void 0 : Ns.slot) && (0, Ks.jsxs)(Ks.Fragment, {
              children: [(0, Ks.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Es("loadoutShop:tierPicker", {
                  tier: Ns.tier,
                  points: Ns.points
                })
              }), (0, Ks.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: rY(ws, "perk").map((ss => (0, Ks.jsx)(pY, {
                  entry: ss,
                  buy: Vs.buy,
                  canAfford: Ls(ss.item),
                  currency: eY(Xs, ss.item)
                }, ss.key)))
              })]
            })]
          })]
        })
      })
    }

    function eY(ss, ds) {
      return ds.currency ? null === ss || void 0 === ss ? void 0 : ss[ds.currency] : void 0
    }

    function RY(ss) {
      let {
        points: ds,
        reached: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return (0, Ks.jsxs)("div", {
        className: Ys()("LoadoutStep", {
          LoadoutStepReached: xs
        }),
        title: fs("loadoutShop:pointsTooltip", {
          points: ds
        }),
        children: [(0, Ks.jsx)(Xs.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Ks.jsxs)("span", {
          children: [xs && (0, Ks.jsx)(Xs.e, {
            name: "check"
          }), fs("loadoutShop:points", {
            points: ds
          })]
        })]
      })
    }

    function SY(ss) {
      let {
        slot: ds,
        items: xs,
        selected: fs,
        onClick: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), {
        config: Es
      } = ds, qs = "gun" === Es.slot ? bY(rY(xs, "gun")) : bY(rY(xs, "perk")), Ns = "gun" === Es.slot ? Gs("loadoutShop:gun") : Gs("loadoutShop:tier", {
        tier: Es.tier
      });
      return (0, Ks.jsxs)("button", {
        type: "button",
        className: Ys()("LoadoutSlot", {
          LoadoutSlotSelected: fs,
          LoadoutSlotEmpty: !qs
        }),
        "data-pad-tab": !0,
        "data-pad-selected": fs ? "true" : void 0,
        "aria-pressed": fs,
        onClick: Bs,
        children: [(0, Ks.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === qs || void 0 === qs ? void 0 : qs.meta.kind) && (0, Ks.jsx)(vB.d, {
            itemName: qs.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === qs || void 0 === qs ? void 0 : qs.meta.kind) && (0, Ks.jsx)(Xs.e, {
            name: qs.meta.icon
          }), !qs && (0, Ks.jsx)(Xs.e, {
            name: "plus"
          })]
        }), (0, Ks.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Ks.jsx)("small", {
            children: Ns
          }), (0, Ks.jsx)("b", {
            children: qs ? qs.key : Gs("gun" === Es.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function bY(ss) {
      var ds;
      return null !== (ds = ss.find((ss => ss.meta.equipped))) && void 0 !== ds ? ds : null
    }

    function WY(ss) {
      let {
        items: ds,
        buy: xs,
        affordable: fs,
        currencyAmounts: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), Ys = rY(ds, "gun"), Xs = bY(Ys), Es = {};
      for (const {
          meta: rs
        }
        of Ys) {
        const ss = fY.c.get(`${rs.gun}GunStats`),
          ds = KY(rs.gun, ss);
        ds && (Es[rs.gun] = ds)
      }
      const qs = function(ss) {
          const ds = {},
            xs = {};
          for (const Bs of NY) {
            ds[Bs] = -1 / 0, xs[Bs] = 1 / 0;
            for (const fs in ss) ds[Bs] = Math.max(ds[Bs], ss[fs][Bs]), xs[Bs] = Math.min(xs[Bs], ss[fs][Bs])
          }
          const fs = {};
          for (const Bs in ss) {
            fs[Bs] = {};
            for (const Gs of NY) fs[Bs][Gs] = Math.max(.06, LY(Gs, ss[Bs][Gs], ds[Gs], xs[Gs]))
          }
          return fs
        }(Es),
        Ns = Xs ? Es[Xs.meta.gun] : void 0,
        [ws, Ls] = Gs("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [Xs && (0, Ks.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [ws, (0, Ks.jsx)("b", {
            className: "LoadoutGold",
            children: Xs.key
          }), Ls]
        }), (0, Ks.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Ys.map((ss => (0, Ks.jsx)(OY, {
            entry: ss,
            stats: Es[ss.meta.gun],
            bars: qs[ss.meta.gun],
            compared: ss.meta.equipped ? void 0 : Ns,
            buy: xs,
            canAfford: fs(ss.item),
            currency: eY(Bs, ss.item)
          }, ss.key)))
        })]
      })
    }
    var cY = xs(2102);
    const HY = (0, fs.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var vY = xs(5291),
      UY = xs(36702);

    function TY(ss, ds, xs) {
      const fs = ss.filter((ss => ss !== ds));
      return fs.splice(xs, 0, ds), fs
    }

    function yY(ss, ds) {
      return ss.length === ds.length && ss.every(((ss, xs) => ss === ds[xs]))
    }
    var ZY = xs(36713);

    function CY(ss) {
      let {
        count: ds,
        max: xs,
        canReset: Bs,
        onReset: Gs,
        onDone: Es
      } = ss;
      const {
        t: qs
      } = (0, rs.I)(), [Ns, ws] = (0, fs.useState)(!1);
      return (0, fs.useEffect)((() => {
        if (!Ns) return;
        const ss = window.setTimeout((() => {
          ws(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Ns]), (0, Ks.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Ks.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: qs("bedwarsShop:editing")
        }), (0, Ks.jsxs)("span", {
          className: Ys()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: ds >= xs
          }),
          title: qs("bedwarsShop:pinnedCount", {
            pinned: ds,
            max: xs
          }),
          children: [(0, Ks.jsx)(Xs.e, {
            name: "thumbs-up"
          }), ds, "/", xs]
        }), (0, Ks.jsxs)("button", {
          type: "button",
          className: Ys()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Ns
          }),
          disabled: !Bs,
          "aria-label": qs("bedwarsShop:resetQuickBuy"),
          title: qs("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Ns ? (ws(!1), Gs()) : ws(!0)
          },
          children: [(0, Ks.jsx)(Xs.e, {
            name: "rotate-left"
          }), Ns && qs("bedwarsShop:resetConfirm")]
        }), (0, Ks.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: Es,
          children: [(0, Ks.jsx)(Xs.e, {
            name: "check"
          }), qs("bedwarsShop:done")]
        })]
      })
    }
    var AY = xs(36720);

    function zY(ss) {
      let {
        item: ds,
        state: xs,
        currency: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)();
      if ("done" === xs || "lost" === xs) {
        var Gs;
        const ss = null === (Gs = ds.bedwars) || void 0 === Gs ? void 0 : Gs.tiers,
          fs = void 0 !== ss && ss.owned >= ss.total;
        return (0, Ks.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Ks.jsx)(Xs.e, {
            name: "done" === xs ? "check" : "xmark"
          }), fs && Bs("bedwarsShop:max"), !fs && ds.buyButtonText && (0, Ks.jsx)(ZB.e, {
            text: ds.buyButtonText
          })]
        })
      }
      return (0, Ks.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [fs && (0, Ks.jsx)(FY, {
          currency: fs,
          className: "BedwarsTilePriceIcon"
        }), (0, Ks.jsx)("b", {
          children: (0, WB.e)(ds, null)
        }), "short" === xs && (0, Ks.jsx)(Xs.e, {
          name: "lock"
        })]
      })
    }

    function aY(ss) {
      var ds;
      let {
        item: xs
      } = ss;
      return (0, Ks.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Ks.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [xs.image && (0, Ks.jsx)(TB, {
            item: xs
          }), (null !== (ds = xs.amount) && void 0 !== ds ? ds : 0) > 1 && (0, Ks.jsx)("b", {
            className: "BedwarsTileAmount",
            children: xs.amount
          })]
        })
      })
    }

    function lY(ss) {
      var ds, xs, Bs, Gs, Es;
      let {
        itemKey: qs,
        keyCode: Ns,
        touch: ws,
        item: Ls,
        state: Vs,
        currency: Fs,
        waiting: is,
        actions: Os
      } = ss;
      const {
        t: ps
      } = (0, rs.I)(), us = (0, fs.useRef)(null), gs = (0, fs.useRef)({
        itemKey: qs,
        state: Vs,
        actions: Os
      });
      gs.current = {
        itemKey: qs,
        state: Vs,
        actions: Os
      };
      const es = (0, fs.useRef)(null),
        Rs = (0, fs.useRef)(0),
        Ss = (0, fs.useRef)(0),
        bs = (0, fs.useRef)(null),
        Ws = (0, fs.useRef)(!1),
        cs = !0 === (null === (ds = Ls.bedwars) || void 0 === ds ? void 0 : ds.stackable),
        Hs = null === (xs = Ls.bedwars) || void 0 === xs ? void 0 : xs.board,
        vs = () => {
          var ss, ds;
          window.clearTimeout(Rs.current), window.clearInterval(Ss.current), null === (ss = bs.current) || void 0 === ss || ss.abort(), bs.current = null, es.current = null, null === (ds = us.current) || void 0 === ds || ds.classList.remove("BedwarsTileHolding")
        };
      (0, fs.useEffect)((() => vs), []);
      return (0, Ks.jsxs)("button", {
        ref: us,
        type: "button",
        className: Ys()("BedwarsTile", `BedwarsTile-${Vs}`, {
          BedwarsTileBoard: Hs
        }),
        "data-key-code": null !== Ns && void 0 !== Ns ? Ns : void 0,
        "aria-disabled": "done" === Vs || "lost" === Vs || void 0,
        "data-pad-repeat": null !== (Bs = (0, aB.b)(Ls)) && void 0 !== Bs ? Bs : void 0,
        "data-pad-repeat-wait": is || void 0,
        onPointerDown: ss => {
          if (ss.button > 0 || (0, zB.v)(ss.nativeEvent)) return;
          vs(), Ws.current = !1, es.current = {
            x: ss.clientX,
            y: ss.clientY
          };
          const ds = "mouse" !== ss.pointerType;
          Rs.current = window.setTimeout((() => {
            (ss => {
              const ds = us.current;
              if (!es.current || !ds) return;
              const xs = cs && "buy" === gs.current.state;
              if ((xs || ss && !Hs) && (Ws.current = !0, ss && !Hs && gs.current.actions.showTip(gs.current.itemKey, ds), xs && gs.current.actions.attempt(gs.current.itemKey, ds, !1))) {
                ds.classList.add("BedwarsTileHolding");
                const ss = new AbortController;
                window.addEventListener("pointerdown", vs, {
                  capture: !0,
                  signal: ss.signal
                }), window.addEventListener("blur", vs, {
                  signal: ss.signal
                }), document.addEventListener("visibilitychange", vs, {
                  signal: ss.signal
                }), bs.current = ss;
                let xs = 0;
                Ss.current = window.setInterval((() => {
                  (++xs > 16 || !gs.current.actions.attempt(gs.current.itemKey, ds, !0)) && vs()
                }), 250)
              }
            })(ds)
          }), 380)
        },
        onPointerMove: ss => {
          const ds = es.current;
          !ds || Ws.current || (0, gB.e)(ds, ss) || window.clearTimeout(Rs.current)
        },
        onPointerUp: vs,
        onPointerCancel: vs,
        onPointerLeave: ss => {
          vs(), "mouse" === ss.pointerType && Os.showTip(null, null)
        },
        onPointerEnter: ss => {
          "mouse" === ss.pointerType && !Hs && us.current && Os.showTip(qs, us.current)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        onClick: ss => {
          const ds = Ws.current && ss.detail > 0;
          ss.detail > 0 && (Ws.current = !1), ds || us.current && Os.attempt(qs, us.current, !1)
        },
        children: [(Ns || ws && !Hs || Ls.badge) && (0, Ks.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Ns && (0, Ks.jsx)(qf.d, {
            keyCode: Ns,
            padHidesKey: !0
          }), ws && !Hs && (0, Ks.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ss => {
              ss.stopPropagation()
            },
            onClick: ss => {
              ss.stopPropagation(), Os.showTip(qs, us.current)
            },
            children: (0, Ks.jsx)(Xs.e, {
              name: "circle-info"
            })
          }), Ls.badge && (0, Ks.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Ks.jsx)(ZB.e, {
              text: Ls.badge.text
            })
          })]
        }), (null === (Gs = Ls.bedwars) || void 0 === Gs ? void 0 : Gs.tiers) && (0, Ks.jsx)(AY.d, {
          owned: Ls.bedwars.tiers.owned,
          total: Ls.bedwars.tiers.total
        }), (0, Ks.jsx)(aY, {
          item: Ls
        }), (0, Ks.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Hs && ps(`bedwarsShop:${Hs}`), !Hs && (0, Ks.jsx)(ZB.e, {
            text: null !== (Es = Ls.customTitle) && void 0 !== Es ? Es : qs
          })]
        }), Hs && (0, Ks.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Ks.jsx)(ZB.e, {
            text: Ls.description
          })
        }), (0, Ks.jsx)(zY, {
          item: Ls,
          state: Vs,
          currency: Fs
        })]
      })
    }

    function oY(ss) {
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

    function mY(ss) {
      var ds, xs;
      let {
        itemKey: fs,
        item: Bs,
        className: Gs,
        corner: Xs,
        extra: rs,
        bar: Es,
        ...qs
      } = ss;
      return (0, Ks.jsxs)("button", {
        type: "button",
        className: Ys()("BedwarsTile", "BedwarsEditTile", Gs),
        onContextMenu: ss => {
          ss.preventDefault()
        },
        ...qs,
        children: [(0, Ks.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Xs
        }), rs, (null === (ds = Bs.bedwars) || void 0 === ds ? void 0 : ds.tiers) && (0, Ks.jsx)(AY.d, {
          owned: Bs.bedwars.tiers.owned,
          total: Bs.bedwars.tiers.total
        }), (0, Ks.jsx)(aY, {
          item: Bs
        }), (0, Ks.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Ks.jsx)(ZB.e, {
            text: null !== (xs = Bs.customTitle) && void 0 !== xs ? xs : fs
          })
        }), Es]
      })
    }

    function IY(ss) {
      let {
        shopInfo: ds,
        categoryKey: xs,
        editable: Bs,
        draft: Gs,
        setDraft: Es,
        touch: qs,
        tileStateOf: Ns,
        currencyOf: ws,
        keyCodes: Ls
      } = ss;
      const {
        t: Vs
      } = (0, rs.I)(), Fs = Bs.maxPins, [is, Os] = (0, fs.useState)(null), ps = null !== is && Gs.includes(is) ? is : null, us = function(ss) {
        const [ds, xs] = (0, fs.useState)(null), Bs = (0, fs.useRef)(null), Gs = (0, fs.useRef)(null), Ys = (0, fs.useRef)(!1), Xs = (0, fs.useRef)(ss);
        return Xs.current = ss, (0, fs.useEffect)((() => () => {
          var ss;
          null === (ss = Gs.current) || void 0 === ss || ss.abort()
        }), []), {
          dragging: ds,
          ghostRef: Bs,
          onPointerDown: (ss, ds) => {
            var fs;
            if (Ys.current = !1, ds.button > 0 || (0, zB.v)(ds.nativeEvent)) return;
            null === (fs = Gs.current) || void 0 === fs || fs.abort();
            const rs = new AbortController;
            Gs.current = rs;
            const Es = {
                x: ds.clientX,
                y: ds.clientY
              },
              qs = ds.pointerId;
            let Ns = !1;
            window.addEventListener("pointermove", (ds => {
              if (ds.pointerId !== qs || !Ns && (0, gB.e)(Es, ds)) return;
              Ns || (Ns = !0, xs({
                pin: ss,
                x: ds.clientX,
                y: ds.clientY
              }));
              const fs = Bs.current;
              fs && (fs.style.left = `${ds.clientX}px`, fs.style.top = `${ds.clientY}px`), Xs.current(ss, ds.clientX, ds.clientY)
            }), {
              signal: rs.signal
            });
            const Ks = ss => {
              ss.pointerId === qs && (rs.abort(), Ns && (Ys.current = !0, xs(null)))
            };
            window.addEventListener("pointerup", Ks, {
              signal: rs.signal
            }), window.addEventListener("pointercancel", Ks, {
              signal: rs.signal
            })
          },
          endsDrag: () => {
            const ss = Ys.current;
            return Ys.current = !1, ss
          }
        }
      }(((ss, ds, xs) => {
        var fs;
        const Bs = null === (fs = document.elementFromPoint(ds, xs)) || void 0 === fs ? void 0 : fs.closest("[data-qb-slot]"),
          Ys = Bs ? Math.min(Number(Bs.dataset.qbSlot), Gs.length - 1) : -1; - 1 !== Ys && Gs[Ys] !== ss && Es(TY(Gs, ss, Ys))
      })), gs = ds[xs].items;
      if (xs !== Bs.categoryKey) return (0, Ks.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, UY.A)(gs).map((ss => {
          var ds;
          const xs = gs[ss],
            fs = null === (ds = xs.bedwars) || void 0 === ds ? void 0 : ds.pin,
            Bs = void 0 !== fs && Gs.includes(fs);
          return (0, Ks.jsx)(mY, {
            itemKey: ss,
            item: xs,
            className: Ys()({
              BedwarsEditTilePinned: Bs,
              BedwarsEditTileOff: void 0 === fs || !Bs && Gs.length >= Fs
            }),
            "aria-disabled": void 0 === fs || void 0,
            "aria-pressed": Bs,
            corner: null,
            bar: (0, Ks.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Ks.jsx)(Xs.e, {
                name: Bs ? "check" : "plus"
              }), Vs(Bs ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ss => {
              const ds = void 0 === fs ? null : function(ss, ds, xs) {
                return ss.includes(ds) ? ss.filter((ss => ss !== ds)) : ss.length < xs ? [...ss, ds] : null
              }(Gs, fs, Fs);
              ds ? Es(ds) : oY(ss.currentTarget)
            }
          }, ss)
        }))
      });
      const es = function(ss) {
          const ds = new Map;
          for (const {
              categoryKey: fs,
              tab: Bs
            }
            of(0, UY.j)(ss)) {
            if (null === Bs || "quickBuy" === Bs) continue;
            const Gs = ss[fs].items;
            for (const ss in Gs) {
              var xs;
              const Bs = null === (xs = Gs[ss].bedwars) || void 0 === xs ? void 0 : xs.pin;
              void 0 === Bs || ds.has(Bs) || ds.set(Bs, {
                categoryKey: fs,
                itemKey: ss
              })
            }
          }
          return ds
        }(ds),
        Rs = Gs.flatMap((ss => {
          const xs = es.get(ss);
          return xs ? [{
            pin: ss,
            ...xs,
            item: ds[xs.categoryKey].items[xs.itemKey]
          }] : []
        })),
        Ss = function(ss) {
          return (0, UY.A)(ss).filter((ds => {
            var xs;
            return void 0 === (null === (xs = ss[ds].bedwars) || void 0 === xs ? void 0 : xs.pin)
          }))
        }(gs),
        bs = Math.max(0, Fs - Rs.length),
        Ws = us.dragging && es.get(us.dragging.pin),
        cs = ss => {
          null !== ps && Es(TY(Gs, ps, Math.min(ss, Gs.length - 1))), Os(null)
        };
      return (0, Ks.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Rs.map(((ss, ds) => {
          var xs, fs;
          let {
            pin: Bs,
            itemKey: rs,
            item: Fs
          } = ss;
          const is = qs ? null : null !== (xs = Ls[ds]) && void 0 !== xs ? xs : null;
          return (0, Ks.jsx)(mY, {
            itemKey: rs,
            item: Fs,
            className: Ys()("BedwarsEditTileMovable", `BedwarsTile-${Ns(Fs)}`, {
              BedwarsEditTileSelected: ps === Bs,
              BedwarsEditTileDragging: (null === (fs = us.dragging) || void 0 === fs ? void 0 : fs.pin) === Bs
            }),
            "data-qb-slot": ds,
            "data-pad-key": `quickBuy-${Bs}`,
            "aria-pressed": ps === Bs,
            corner: (0, Ks.jsxs)(Ks.Fragment, {
              children: [is && (0, Ks.jsx)(qf.d, {
                keyCode: is,
                padHidesKey: !0
              }), qs && (0, Ks.jsx)(Xs.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Ks.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": Vs("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ss => {
                ss.stopPropagation()
              },
              onClick: ss => {
                ss.stopPropagation(), Os(null), Es(Gs.filter((ss => ss !== Bs)))
              },
              children: (0, Ks.jsx)(Xs.e, {
                name: "xmark"
              })
            }),
            bar: (0, Ks.jsx)(zY, {
              item: Fs,
              state: Ns(Fs),
              currency: ws(Fs)
            }),
            onPointerDown: ss => {
              us.onPointerDown(Bs, ss)
            },
            onClick: () => {
              us.endsDrag() || (null === ps || ps === Bs ? Os(ps === Bs ? null : Bs) : cs(ds))
            }
          }, Bs)
        })), Ss.map(((ss, ds) => {
          var xs;
          const fs = gs[ss],
            Bs = qs ? null : null !== (xs = Ls[Rs.length + ds]) && void 0 !== xs ? xs : null;
          return (0, Ks.jsx)(mY, {
            itemKey: ss,
            item: fs,
            className: Ys()("BedwarsEditTileLocked", `BedwarsTile-${Ns(fs)}`),
            "data-qb-slot": Rs.length + ds,
            title: Vs("bedwarsShop:luckyLocked"),
            corner: (0, Ks.jsxs)(Ks.Fragment, {
              children: [Bs && (0, Ks.jsx)(qf.d, {
                keyCode: Bs,
                padHidesKey: !0
              }), fs.badge && (0, Ks.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Ks.jsx)(ZB.e, {
                  text: fs.badge.text
                })
              })]
            }),
            extra: (0, Ks.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Ks.jsx)(Xs.e, {
                name: "lock"
              })
            }),
            bar: (0, Ks.jsx)(zY, {
              item: fs,
              state: Ns(fs),
              currency: ws(fs)
            }),
            onClick: ss => {
              null === ps ? oY(ss.currentTarget) : cs(Gs.length - 1)
            }
          }, ss)
        })), Array.from({
          length: bs
        }, ((ss, ds) => (0, Ks.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Rs.length + Ss.length + ds,
          children: (0, Ks.jsx)(Xs.e, {
            name: "plus"
          })
        }, ds))), us.dragging && Ws && (0, Ks.jsx)("span", {
          ref: us.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: us.dragging.x,
            top: us.dragging.y
          },
          children: (0, Ks.jsx)(TB, {
            item: ds[Ws.categoryKey].items[Ws.itemKey]
          })
        })]
      })
    }
    var QY = xs(2400);
    const kY = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      PY = new Map([
        [QY.j, "shield-halved"],
        [QY.k, "gavel"],
        [QY.n, "hammer"]
      ]);

    function nY(ss) {
      let {
        tabs: ds,
        labels: xs,
        named: fs,
        selectedCategoryKey: Bs,
        selectCategory: Gs,
        quickBuyDot: qs,
        disabled: Ns,
        editKey: ws,
        manageLobby: Ls
      } = ss;
      const {
        t: Vs
      } = (0, rs.I)();
      return (0, Ks.jsxs)("nav", {
        className: Ys()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: fs
        }),
        "data-pad-tabs": "2",
        children: [ds.map(((ss, ds) => {
          var rs;
          const {
            categoryKey: ws,
            tab: Ls
          } = ss, Vs = ws === Bs, Fs = xs[ds];
          return (0, Ks.jsxs)("button", {
            type: "button",
            className: Ys()("BedwarsShopTab", {
              BedwarsShopTabSelected: Vs
            }),
            "aria-label": fs ? void 0 : Fs,
            title: fs ? void 0 : Fs,
            "aria-pressed": Vs,
            disabled: Ns(ss),
            "data-pad-tab": !0,
            "data-pad-selected": Vs ? "true" : void 0,
            "data-pad-default-focus": Vs && (0, aB.e)(ws) || void 0,
            onClick: () => {
              Gs(ws)
            },
            children: [(0, Ks.jsx)(Xs.e, {
              name: null === Ls ? null !== (rs = PY.get(ws)) && void 0 !== rs ? rs : "list" : kY[Ls]
            }), fs && (0, Ks.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Fs
            }), "quickBuy" === Ls && !Vs && qs && (0, Ks.jsx)(Es.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, ws)
        })), ws && (0, Ks.jsx)("button", {
          type: "button",
          className: Ys()("BedwarsShopTab", {
            BedwarsShopTabSelected: ws.editing
          }),
          "aria-label": Vs(ws.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Vs(ws.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": ws.editing,
          disabled: ws.disabled,
          onClick: ws.toggle,
          children: (0, Ks.jsx)(Xs.e, {
            name: ws.editing ? "check" : "pen"
          })
        }), Ls && (0, Ks.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Vs("lobbyManageEntry:manageLobby"),
          title: Vs("lobbyManageEntry:manageLobby"),
          onClick: Ls,
          "data-pad-destructive": !0,
          children: (0, Ks.jsx)(Xs.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function MY(ss) {
      var ds;
      const xs = function(ss) {
          var ds;
          const xs = (0, UY.j)(ss).find((ss => {
              let {
                tab: ds
              } = ss;
              return "quickBuy" === ds
            })),
            fs = xs && (null === (ds = ss[xs.categoryKey].bedwars) || void 0 === ds ? void 0 : ds.quickBuy);
          return xs && fs ? {
            categoryKey: xs.categoryKey,
            ...fs
          } : null
        }(ss),
        [Bs, Gs] = (0, fs.useState)(null),
        Ys = (0, fs.useRef)(Bs);
      Ys.current = Bs;
      const Xs = null === xs || void 0 === xs ? void 0 : xs.pins,
        rs = (0, fs.useRef)(Xs);
      rs.current = Xs;
      const [Es, qs] = (0, fs.useState)(null), Ns = () => {
        var ss;
        const ds = Ys.current;
        if (!ds) return null;
        const xs = null !== (ss = rs.current) && void 0 !== ss ? ss : ds.from;
        return yY(ds.pins, ds.from) || yY(ds.pins, xs) ? null : (es.gameBridge.send("saveBedwarsQuickBuy", {
          pins: ds.pins
        }), xs)
      }, Ks = () => {
        const ss = Ns();
        ss && qs(ss), Gs(null)
      }, ws = null !== xs;
      (0, fs.useEffect)((() => {
        !ws && Ys.current && Ks()
      }), [ws]), (0, fs.useEffect)((() => () => {
        Ns()
      }), []);
      const Ls = null !== Es && void 0 !== Xs && yY(Xs, Es);
      return Es && !Ls && qs(null), {
        editable: xs,
        saving: Ls,
        draft: null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.pins) && void 0 !== ds ? ds : null,
        setDraft: ss => {
          Gs((ds => ds && {
            from: ds.from,
            pins: ss
          }))
        },
        start: () => {
          xs && Gs({
            from: xs.pins,
            pins: [...xs.pins]
          })
        },
        finish: Ks
      }
    }

    function tY(ss) {
      let {
        scrollerRef: ds
      } = ss;
      const xs = (0, fs.useRef)(null),
        Bs = (0, fs.useRef)(null);
      (0, fs.useEffect)((() => {
        const ss = ds.current,
          fs = xs.current,
          Gs = Bs.current;
        if (!ss || !fs || !Gs) return;
        const Ys = () => {
          const ds = ss.clientHeight / Math.max(1, ss.scrollHeight);
          fs.classList.toggle("BedwarsShopScrollbarIdle", ss.scrollHeight - ss.clientHeight <= 1);
          const xs = Math.max(28, Math.round(fs.clientHeight * Math.min(1, ds))),
            Bs = Math.max(1, ss.scrollHeight - ss.clientHeight);
          Gs.style.height = `${xs}px`, Gs.style.transform = `translateY(${Math.round((fs.clientHeight-xs)*ss.scrollTop/Bs)}px)`
        };
        Ys(), ss.addEventListener("scroll", Ys, {
          passive: !0
        });
        const Xs = new ResizeObserver(Ys);
        return Xs.observe(ss), ss.firstElementChild && Xs.observe(ss.firstElementChild), () => {
          ss.removeEventListener("scroll", Ys), Xs.disconnect()
        }
      }), [ds]);
      return (0, Ks.jsx)("div", {
        ref: xs,
        className: "BedwarsShopScrollbar",
        onPointerDown: ss => {
          const xs = ds.current,
            fs = Bs.current;
          if (!xs || !fs || ss.target !== ss.currentTarget) return;
          const Gs = ss.clientY < fs.getBoundingClientRect().top;
          xs.scrollBy({
            top: (Gs ? -1 : 1) * xs.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Ks.jsx)("div", {
          ref: Bs,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ss => {
            const fs = ds.current,
              Gs = xs.current,
              Ys = Bs.current;
            if (!fs || !Gs || !Ys) return;
            ss.preventDefault(), ss.stopPropagation(), Ys.setPointerCapture(ss.pointerId);
            const Xs = ss.clientY,
              rs = fs.scrollTop,
              Es = (fs.scrollHeight - fs.clientHeight) / Math.max(1, Gs.clientHeight - Ys.offsetHeight),
              qs = ss => {
                fs.scrollTop = rs + (ss.clientY - Xs) * Es
              },
              Ns = () => {
                Ys.removeEventListener("pointermove", qs), Ys.removeEventListener("pointerup", Ns), Ys.removeEventListener("pointercancel", Ns)
              };
            Ys.addEventListener("pointermove", qs), Ys.addEventListener("pointerup", Ns), Ys.addEventListener("pointercancel", Ns)
          }
        })
      })
    }
    var hY = xs(36730),
      DY = xs(36723),
      sX = xs(36728);

    function jX(ss) {
      let {
        currencyAmounts: ds,
        fx: xs,
        onFxEnd: fs
      } = ss;
      return (0, Ks.jsx)("div", {
        className: "BedwarsShopWallet",
        children: ds && dX(Object.keys(ds)).map((ss => {
          const Bs = ds[ss];
          return Bs.hidden ? null : (0, Ks.jsx)(xX, {
            currency: ss,
            info: Bs,
            fx: xs.filter((ds => ds.currency === ss)),
            onFxEnd: fs
          }, ss)
        }))
      })
    }

    function dX(ss) {
      const ds = ss => {
        const ds = sX.b.indexOf(ss);
        return -1 === ds ? sX.b.length : ds
      };
      return [...ss].sort(((ss, xs) => ds(ss) - ds(xs)))
    }

    function xX(ss) {
      var ds;
      let {
        currency: xs,
        info: Bs,
        fx: Gs,
        onFxEnd: Xs
      } = ss;
      const rs = (0, fs.useRef)(null),
        Es = (0, fs.useRef)(null);
      (0, DY.g)(xs, Es);
      const qs = (0, DY.j)(xs, Bs.amount),
        Ns = null === (ds = Gs.findLast((ss => null === ss.amount))) || void 0 === ds ? void 0 : ds.id;
      return (0, fs.useEffect)((() => {
        var ss;
        void 0 !== Ns && (null === (ss = rs.current) || void 0 === ss || ss.animate([{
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
      }), [Ns]), (0, Ks.jsxs)("span", {
        ref: rs,
        className: Ys()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === qs
        }),
        title: xs,
        children: [(0, Ks.jsx)(FY, {
          currency: Bs,
          className: "BedwarsShopChipIcon",
          iconRef: Es
        }), (0, Ks.jsx)("b", {
          children: (0, hY.c)(qs, 4)
        }), Gs.map((ss => (0, Ks.jsx)("i", {
          className: null === ss.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Xs(ss.id)
          },
          children: null !== ss.amount && `-${ss.amount}`
        }, ss.id)))]
      })
    }
    const fX = ["upgrades", "luckyUpgrades"],
      JX = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function BX(ss) {
      var ds, xs, Bs;
      const {
        shopInfo: Gs,
        selectedCategoryKey: Xs,
        selectCategory: Es,
        canAfford: qs,
        currencyAmounts: ws,
        awaitingPurchase: Ls,
        message: Vs,
        renderCategoryRows: Fs,
        manageLobby: is
      } = ss, {
        t: Os
      } = (0, rs.I)(), {
        isTouchScreen: ps
      } = (0, Hs.o)(["isTouchScreen"]), us = !0 === (null === (ds = (0, ZY.i)()) || void 0 === ds ? void 0 : ds.goldDot), gs = (0, fs.useContext)(HY), es = (0, sx.m)(Ns.h) ? UY.e : UY.h, Rs = (0, UY.u)(Gs, es), Ss = Rs > es.maxRows, bs = (0, fs.useRef)(null), Ws = (0, fs.useRef)(0), [cs, vs] = (0, fs.useState)(null), [Us, Ts] = (0, fs.useState)([]), [ys, Zs] = (0, fs.useState)([]), Cs = MY(Gs), As = Cs.draft, zs = (0, UY.j)(Gs), as = (0, fs.useRef)(null), ls = zs.map((ss => {
        var ds;
        let {
          categoryKey: xs,
          tab: fs
        } = ss;
        return Os(null === fs ? null !== (ds = Gs[xs].customTitle) && void 0 !== ds ? ds : xs : `bedwarsShop:${fs}`)
      })), os = function(ss, ds) {
        const [xs, Bs] = (0, fs.useState)(""), [Gs, Ys] = (0, fs.useState)("measureIcons"), Xs = (0, fs.useRef)(0);
        return (0, fs.useLayoutEffect)((() => {
          const ds = ss.current,
            xs = null === ds || void 0 === ds ? void 0 : ds.querySelector(".BedwarsShopWallet");
          if (!ds || !xs) return;
          const fs = new ResizeObserver((() => {
            Bs(`${ds.offsetWidth}:${xs.offsetWidth}`)
          }));
          return fs.observe(ds), fs.observe(xs), () => {
            fs.disconnect()
          }
        }), [ss]), (0, fs.useLayoutEffect)((() => {
          Ys("measureIcons")
        }), [xs, ds]), (0, fs.useLayoutEffect)((() => {
          const ds = ss.current;
          ds && 0 !== ds.offsetWidth && ("measureIcons" === Gs ? (Xs.current = ds.offsetHeight, Ys("measureNames")) : "measureNames" === Gs && Ys(ds.offsetHeight > Xs.current || ds.scrollWidth > ds.clientWidth + 1 ? "icons" : "names"))
        }), [Gs, xs, ss]), "names" === Gs || "measureNames" === Gs
      }(as, [...ls, is && "manageLobby", Cs.editable && "editQuickBuy", As && "editing"].join()), ms = null === (xs = zs.find((ss => ss.categoryKey === Xs))) || void 0 === xs ? void 0 : xs.tab, Is = null === ms, Qs = Gs[Xs].items, ks = (0, UY.m)(Qs), Ps = ss => qs(ss, (0, WB.e)(ss, null)), ns = ss => ss.currency ? null === ws || void 0 === ws ? void 0 : ws[ss.currency] : void 0, Ms = (0, fs.useRef)({
        props: ss,
        items: Qs,
        selectedTab: ms
      });
      Ms.current = {
        props: ss,
        items: Qs,
        selectedTab: ms
      }, (0, fs.useEffect)((() => {
        var ss;
        null === (ss = bs.current) || void 0 === ss || ss.scrollTo({
          top: 0
        }), vs(null)
      }), [Xs]), (0, vY.d)((ss => !ps && JX.includes(ss.code) && !ss.ctrlKey && !ss.altKey && !ss.metaKey && !(0, cY.isTypingInInput)()), (ss => {
        var ds, xs;
        (ss.stopPropagation(), ss.repeat) || (null === (ds = bs.current) || void 0 === ds || null === (xs = ds.querySelector(`.BedwarsTile[data-key-code="${ss.code}"]`)) || void 0 === xs || xs.click())
      }));
      const ts = ss => {
          Ts((ds => [...ds, ss]))
        },
        hs = {
          attempt: (ss, ds, xs) => {
            const {
              props: fs,
              items: Bs,
              selectedTab: Gs
            } = Ms.current, Ys = Bs[ss];
            if (!Ys) return !1;
            if (xs && fs.awaitingPurchase) return !0;
            const Xs = (0, WB.e)(Ys, null),
              rs = (0, UY.D)(Ys, fs.canAfford(Ys, Xs));
            if ("buy" !== rs) return ds.animate([{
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
            }), "short" === rs && Ys.currency && ts({
              id: Ws.current++,
              currency: Ys.currency,
              amount: null
            }), !1;
            fs.buy(ss, Ys), ds.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Ys.currency && Xs > 0 && ts({
              id: Ws.current++,
              currency: Ys.currency,
              amount: Xs
            });
            const Es = ds.querySelector(".BedwarsTileArtBox");
            if (Es && Gs && !fX.includes(Gs)) {
              const ss = Es.getBoundingClientRect(),
                ds = {
                  id: Ws.current++,
                  item: Ys,
                  left: ss.left,
                  top: ss.top,
                  size: ss.width,
                  drop: window.innerHeight - ss.top
                };
              Zs((ss => [...ss, ds]))
            }
            return !0
          },
          showTip: (ss, ds) => {
            if (null === ss || null === ds) return void vs(null);
            const xs = ds.getBoundingClientRect();
            vs({
              itemKey: ss,
              left: xs.left + xs.width / 2,
              top: xs.top,
              bottom: xs.bottom
            })
          }
        },
        Ds = (ss, ds, xs) => {
          var fs;
          const Bs = Qs[ds];
          return (0, Ks.jsx)(lY, {
            itemKey: ds,
            keyCode: null !== (fs = JX[xs]) && void 0 !== fs ? fs : null,
            touch: ps,
            item: Bs,
            state: (0, UY.D)(Bs, Ps(Bs)),
            currency: ns(Bs),
            waiting: Ls,
            actions: hs
          }, ss)
        },
        sj = Cs.editable,
        jj = sj && {
          editing: null !== As,
          disabled: Cs.saving,
          toggle: () => {
            null === As ? Cs.start() : Cs.finish(), Es(sj.categoryKey)
          }
        },
        dj = cs ? Qs[cs.itemKey] : void 0,
        xj = {
          "--bwRows": Math.min(es.maxRows, Rs),
          "--bwCols": es.columns,
          "--bwRepeat": "250ms"
        };
      return (0, Ks.jsxs)("div", {
        className: Ys()("BedwarsShopHost", {
          BedwarsShopTouch: ps,
          BedwarsShopScrolls: Ss
        }),
        style: xj,
        onPointerDownCapture: () => {
          vs(null)
        },
        children: [(0, Ks.jsxs)("div", {
          className: Ys()("BedwarsShop", {
            BedwarsShopEditing: As
          }),
          children: [(0, Ks.jsx)("div", {
            ref: gs,
            className: "BedwarsShopClose"
          }), (0, Ks.jsxs)("header", {
            ref: as,
            className: "BedwarsShopHead",
            children: [(0, Ks.jsx)(nY, {
              tabs: zs,
              labels: ls,
              named: os,
              selectedCategoryKey: Xs,
              selectCategory: Es,
              quickBuyDot: us,
              disabled: ss => {
                let {
                  categoryKey: ds,
                  tab: xs
                } = ss;
                return null !== As && ! function(ss, ds) {
                  return "quickBuy" === ss || Object.values(ds).some((ss => {
                    var ds;
                    return void 0 !== (null === (ds = ss.bedwars) || void 0 === ds ? void 0 : ds.pin)
                  }))
                }(xs, Gs[ds].items)
              },
              editKey: jj,
              manageLobby: is
            }), As && sj && jj && (0, Ks.jsx)(CY, {
              count: As.length,
              max: sj.maxPins,
              canReset: !yY(As, sj.defaults),
              onReset: () => {
                Cs.setDraft([...sj.defaults])
              },
              onDone: jj.toggle
            }), !As && (0, Ks.jsx)(jX, {
              currencyAmounts: ws,
              fx: Us,
              onFxEnd: ss => {
                Ts((ds => ds.filter((ds => ds.id !== ss))))
              }
            })]
          }), (0, Ks.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, Ks.jsx)("div", {
              ref: bs,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                vs(null)
              },
              children: (0, Ks.jsxs)("div", {
                className: Ys()("BedwarsShopWellInner", {
                  BedwarsShopWellInnerBoard: ks.length > 0
                }),
                children: [Is && (0, Ks.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Fs()
                }), ks.length > 0 && (0, Ks.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": ks.length
                  },
                  children: ks.map(((ss, ds) => {
                    let {
                      stat: xs,
                      itemKey: fs
                    } = ss;
                    return Ds(xs, fs, ds)
                  }))
                }), ks.length > 0 && (0, Ks.jsx)("div", {
                  className: "BedwarsShopBoardLabel",
                  children: Os("bedwarsShop:teamUpgrades")
                }), As && sj && !Is && (0, Ks.jsx)(IY, {
                  shopInfo: Gs,
                  categoryKey: Xs,
                  editable: sj,
                  draft: As,
                  setDraft: Cs.setDraft,
                  touch: ps,
                  tileStateOf: ss => (0, UY.D)(ss, Ps(ss)),
                  currencyOf: ns,
                  keyCodes: JX
                }, Xs), !As && !Is && (0, Ks.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, UY.A)(Qs).map(((ss, ds) => Ds(ss, ss, ks.length + ds)))
                })]
              })
            }), (0, Ks.jsx)(tY, {
              scrollerRef: bs
            })]
          }), Vs]
        }), cs && dj && (0, Ks.jsxs)("div", {
          className: Ys()("BedwarsShopTip", {
            BedwarsShopTipBelow: cs.top < 120
          }),
          style: {
            "--bwTipX": `${cs.left}px`,
            top: cs.top < 120 ? cs.bottom : cs.top
          },
          children: [(0, Ks.jsx)("b", {
            children: (0, Ks.jsx)(ZB.e, {
              text: null !== (Bs = dj.customTitle) && void 0 !== Bs ? Bs : cs.itemKey
            })
          }), (0, Ks.jsx)(ZB.e, {
            text: dj.description
          })]
        }), ys.map((ss => (0, Ks.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ss.left,
            top: ss.top,
            width: ss.size,
            height: ss.size,
            "--bwDrop": `${ss.drop}px`
          },
          onAnimationEnd: () => {
            Zs((ds => ds.filter((ds => ds.id !== ss.id))))
          },
          children: ss.item.image && (0, Ks.jsx)(TB, {
            item: ss.item
          })
        }, ss.id)))]
      })
    }

    function GX(ss) {
      let {
        currency: ds,
        info: xs,
        smaller: Bs,
        show: Gs
      } = ss;
      const Xs = (0, fs.useRef)(null);
      (0, DY.g)(ds, Xs, Gs);
      const rs = (0, DY.j)(ds, xs.amount);
      return (0, Ks.jsxs)("div", {
        className: Ys()("ShopCurrencyDiv", {
          SmallText: Bs
        }),
        children: [(0, Ks.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Ks.jsx)("div", {
            ref: Xs,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: xs.iconColour
            },
            children: (0, Ks.jsx)(VY, {
              iconName: xs.icon
            })
          }), "\xa0", (0, hY.c)(rs, 6)]
        }), void 0 !== xs.subtext && xs.subtext.length > 0 && (0, Ks.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Ks.jsx)(ZB.e, {
            text: xs.subtext
          })
        })]
      })
    }
    class YX {
      constructor(ss) {
        this.info = ss
      }
      static fromShopInfo(ss) {
        const ds = {};
        for (const xs in ss) {
          const fs = !0 === ss[xs].redDot && !0 !== ss[xs].forceRemoveRedDot;
          ds[xs] = {
            redDot: fs,
            items: {}
          };
          for (const Bs in ss[xs].items) {
            const fs = ss[xs].items[Bs],
              Gs = !0 === fs.redDot && !0 !== fs.forceRemoveRedDot;
            ds[xs].items[Bs] = {
              redDot: Gs
            }
          }
        }
        return new YX(ds)
      }
      anyCategoryHasRedDots() {
        for (const ss in this.info)
          if (this.categoryHasRedDot(ss)) return !0;
        return !1
      }
      doesCategoryExist(ss) {
        return !(0, Md.P)(this.info[ss])
      }
      categoryHasRedDot(ss) {
        return !0 === this.info[ss].redDot
      }
      updateCategoryRedDot(ss, ds) {
        this.info[ss].redDot = ds
      }
      doesItemExist(ss, ds) {
        return this.doesCategoryExist(ss) && !(0, Md.P)(this.info[ss].items[ds])
      }
      itemHasRedDot(ss, ds) {
        return !0 === this.info[ss].items[ds].redDot
      }
      updateItemRedDot(ss, ds, xs) {
        this.info[ss].items[ds].redDot = xs
      }
      shallowCopy() {
        return new YX(this.info)
      }
    }

    function XX(ss, ds) {
      return `${ss}\x1f${ds}`
    }

    function rX(ss, ds, xs) {
      const fs = YX.fromShopInfo(ss);
      for (const Xs in ss) {
        var Bs;
        if (xs.doesCategoryExist(Xs)) {
          (null === (Bs = ds[Xs]) || void 0 === Bs ? void 0 : Bs.redDot) === ss[Xs].redDot && fs.updateCategoryRedDot(Xs, xs.categoryHasRedDot(Xs));
          for (const Bs in ss[Xs].items) {
            var Gs, Ys;
            xs.doesItemExist(Xs, Bs) && ((null === (Gs = ds[Xs]) || void 0 === Gs || null === (Ys = Gs.items[Bs]) || void 0 === Ys ? void 0 : Ys.redDot) === ss[Xs].items[Bs].redDot && fs.updateItemRedDot(Xs, Bs, xs.itemHasRedDot(Xs, Bs)))
          }
        }
      }
      return fs
    }

    function EX(ss, ds, xs, fs, Bs) {
      if (null !== ds && !fs) return ds;
      if (null === xs || !ss[xs] || Bs && !fs) {
        const ds = (0, UY.n)(ss);
        return ds.length > 0 ? ds[0] : null
      }
      return xs
    }

    function qX(ss, ds, xs) {
      if ((0, Md.P)(ss) || 0 === Object.keys(ss).length) return {
        shopInfo: {},
        redDotInfo: YX.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: fs,
        autoSelectCategory: Bs
      } = function(ss) {
        const ds = ys.siteUsedData[ys.siteUsed].adConfig.showRewardedAds,
          xs = {};
        let fs = null;
        for (const Bs in ss) {
          const Gs = ss[Bs],
            Ys = {};
          let Xs = !1;
          for (const ss in Gs.items) {
            const xs = Gs.items[ss];
            (0, WB.j)(xs, ds) && (Ys[ss] = xs, Xs = !0)
          }
          Xs && (xs[Bs] = {
            ...Gs,
            items: Ys
          }, !0 === Gs.autoSelectCategory && (fs = Bs))
        }
        return {
          shopInfo: xs,
          autoSelectCategory: fs
        }
      }(ss);
      return {
        shopInfo: fs,
        redDotInfo: rX(fs, ds.shopInfo, ds.redDotInfo),
        selectedCategoryKey: EX(fs, Bs, ds.selectedCategoryKey, xs, (0, UY.q)(fs) && !(0, UY.q)(ds.shopInfo))
      }
    }

    function NX(ss, ds, xs, fs, Bs) {
      const Gs = {},
        Ys = (ss, ds, Ys, Xs) => {
          var rs, Es;
          const qs = XX(ss, ds),
            Ns = null !== (rs = xs[qs]) && void 0 !== rs ? rs : xs[ds];
          if (null !== (Es = Xs.userInput) && void 0 !== Es && Es.type) switch (Xs.userInput.type) {
            case "dropdown": {
              var Ks;
              const ss = !Ns || !Xs.userInput.dropdownOptions.some((ss => (0, WB.f)(ss) === Ns)),
                ds = Xs.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Ys || void 0 === Ys || null === (Ks = Ys.userInput) || void 0 === Ks ? void 0 : Ks.type) || JSON.stringify(Ys.userInput.dropdownOptions) !== JSON.stringify(Xs.userInput.dropdownOptions)),
                xs = Xs.userInput,
                fs = !(0, Md.P)(xs.initialValue) && xs.dropdownOptions.some((ss => (0, WB.f)(ss) === xs.initialValue));
              var ws;
              if (ss || ds)
                if (fs) Gs[qs] = null !== (ws = Xs.userInput.initialValue) && void 0 !== ws ? ws : null;
                else Xs.userInput.dropdownOptions.length > 0 ? Gs[qs] = (0, WB.f)(Xs.userInput.dropdownOptions[0]) : Gs[qs] = null;
              else Gs[qs] = Ns;
              return
            }
            case "text":
            case "number":
              var Ls, Vs, Fs;
              if ((null === Ys || void 0 === Ys ? void 0 : Ys.userInput) !== Xs.userInput) Gs[qs] = null !== (Ls = null !== (Vs = Xs.userInput.initialValue) && void 0 !== Vs ? Vs : Ns) && void 0 !== Ls ? Ls : "";
              else Gs[qs] = null !== (Fs = null !== Ns && void 0 !== Ns ? Ns : Xs.userInput.initialValue) && void 0 !== Fs ? Fs : "";
              return;
            case "color":
              var is, Os, ps;
              if ((null === Ys || void 0 === Ys ? void 0 : Ys.userInput) !== Xs.userInput) Gs[qs] = null !== (is = null !== (Os = Xs.userInput.initialValue) && void 0 !== Os ? Os : Ns) && void 0 !== is ? is : "#000000";
              else Gs[qs] = null !== (ps = null !== Ns && void 0 !== Ns ? Ns : Xs.userInput.initialValue) && void 0 !== ps ? ps : "#000000";
              return;
            case "player": {
              const ss = (0, WB.g)(fs, Bs, Xs.userInput);
              return void(Ns && ss.includes(Ns) ? Gs[qs] = Ns : Gs[qs] = ss.length > 0 ? ss[0] : null)
            }
          }
        };
      for (const rs in ss)
        for (const xs in ss[rs].items) {
          var Xs;
          const fs = ss[rs].items[xs];
          Ys(rs, xs, null === (Xs = ds[rs]) || void 0 === Xs ? void 0 : Xs.items[xs], fs)
        }
      return Gs
    }
    const KX = (0, fs.memo)((function(ss) {
      let {
        show: ds
      } = ss;
      const xs = (0, Nd.h)("players", FX),
        Bs = (0, Nd.h)("players", iX),
        Gs = (0, lB.d)(),
        [Xs, rs] = (0, fs.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: YX.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        Ns = (0, fs.useRef)(""),
        ws = (0, fs.useRef)(null),
        Vs = (0, fs.useRef)(0),
        Fs = (0, fs.useRef)(void 0),
        is = (0, fs.useRef)(null),
        Os = (0, fs.useRef)(Xs),
        us = (0, fs.useRef)(null),
        gs = (0, fs.useRef)(!1),
        Rs = Xs.redDotInfo.anyCategoryHasRedDots(),
        [Ss, bs] = (0, fs.useState)(null),
        Ws = (0, fs.useRef)(!1);
      let cs = !1,
        vs = 0,
        Us = 0;
      if (Xs.currencyAmounts) {
        for (const ss in Xs.currencyAmounts) {
          var Ts;
          const ds = Xs.currencyAmounts[ss];
          ds.hidden || (vs++, (null === (Ts = ds.subtext) || void 0 === Ts ? void 0 : Ts.length) > 0 && Us++)
        }
        cs = vs + Us > 4
      }(0, fs.useEffect)((() => {
        td.k.EE("showShopIconRedDot", Rs, !0)
      }), [Rs]), (0, fs.useEffect)((() => {
        es.gameBridge.send("setShopOpen", ds), ds || (clearTimeout(Fs.current), rs((ss => ss.awaitingPurchase ? {
          ...ss,
          awaitingPurchase: !1
        } : ss)))
      }), [ds]), (0, fs.useEffect)((() => () => {
        es.gameBridge.send("setShopOpen", !1), clearTimeout(Fs.current)
      }), []), (0, fs.useEffect)((() => {
        var ss;
        Os.current = Xs, (0, ZY.e)((null !== (ss = us.current) && void 0 !== ss ? ss : Xs).shopInfo, Xs.currencyAmounts)
      }), [Xs]), (0, fs.useEffect)((() => {
        if (null === Ss) return;
        return (0, zB.e)("pointerdown", (ss => {
          const ds = ss.target;
          null !== ds && void 0 !== ds && ds.closest(".ShopItem") || bs(null)
        }))
      }), [Ss]);
      const ys = ss => {
          rs((ds => ({
            ...ds,
            ...ss
          })))
        },
        Zs = ss => {
          var ds;
          clearTimeout(null === (ds = Xs.onBoughtInfo) || void 0 === ds ? void 0 : ds.timeout);
          const xs = setTimeout((() => {
            ys({
              onBoughtInfo: null
            })
          }), mB.c);
          Ns.current = ss, ys({
            onBoughtInfo: {
              text: ss,
              timeout: xs,
              categoryKey: ws.current
            }
          })
        },
        Cs = ss => {
          const ds = qX(ss, Xs, !0);
          return (0 === Object.keys(ds.shopInfo).length || gs.current && !(0, UY.q)(ds.shopInfo)) && Hs.c.set({
            openEverythingMenuName: null
          }), {
            ...ds,
            userInputsPerItem: NX(ds.shopInfo, Xs.shopInfo, Xs.userInputsPerItem, xs, Bs)
          }
        },
        As = () => {
          var ss;
          return null !== (ss = us.current) && void 0 !== ss ? ss : Xs
        },
        zs = ss => {
          const ds = As(),
            xs = qX(ss, ds, !1);
          us.current = xs, (0, ZY.e)(xs.shopInfo, Os.current.currencyAmounts);
          const fs = xs.redDotInfo.anyCategoryHasRedDots();
          fs !== ds.redDotInfo.anyCategoryHasRedDots() && td.k.EE("showShopIconRedDot", fs, !0)
        },
        as = () => {
          const ss = us.current;
          null !== ss && (us.current = null, rs((ds => {
            const fs = NX(ss.shopInfo, ds.shopInfo, ds.userInputsPerItem, xs, Bs);
            return {
              ...ds,
              ...ss,
              userInputsPerItem: fs
            }
          })))
        },
        ls = (ss, ds, xs) => {
          const fs = Xs.selectedCategoryKey,
            Bs = XX(fs, ss),
            Gs = null !== xs && void 0 !== xs ? xs : Xs.userInputsPerItem[Bs],
            Ys = {
              categoryKey: fs,
              itemKey: ss,
              userInput: Gs
            };
          if (ws.current = fs, ds.isRewardedAd) {
            if (Date.now() - Vs.current < 5e3) return;
            (0, Pj.gb)((() => {
              var xs, fs, Gs;
              console.log("bought rewarded ad");
              const Xs = us.current,
                rs = (null !== Xs && void 0 !== Xs ? Xs : Os.current).shopInfo,
                Es = Ys.categoryKey ? null === (xs = rs[Ys.categoryKey]) || void 0 === xs ? void 0 : xs.items[ss] : null;
              if (!Es || !Es.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (fs = ds.userInput) || void 0 === fs ? void 0 : fs.type) === (null === Es || void 0 === Es || null === (Gs = Es.userInput) || void 0 === Gs ? void 0 : Gs.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: qs,
                userInputsPerItem: Ns
              } = Os.current, Ks = Is.current;
              Ys.userInput = (null === Xs ? Ns : NX(Xs.shopInfo, qs, Ns, Ks.playerIds, Ks.localPlayerId))[Bs], es.gameBridge.send("buyShopItem", Ys), ds.onBoughtMessage && Zs(ds.onBoughtMessage)
            })), Vs.current = Date.now()
          } else {
            es.gameBridge.send("buyShopItem", Ys), ys({
              awaitingPurchase: !0
            }), clearTimeout(Fs.current), Fs.current = setTimeout((() => {
              is.current = null, ys({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ss = (0, WB.e)(ds, Gs);
            if (is.current = null, !isNaN(ss) && (0, mB.j)(Xs.currencyAmounts, ds.currency)) {
              0 !== ss && (is.current = {
                currency: ds.currency,
                amountBefore: Xs.currencyAmounts[ds.currency].amount
              });
              const xs = {
                ...Xs.currencyAmounts
              };
              xs[ds.currency].amount -= ss, ys({
                currencyAmounts: xs
              })
            }
            ds.onBoughtMessage && Zs(ds.onBoughtMessage)
          }
        },
        os = (ss, ds) => {
          if (null === ds || !ss.shopInfo[ds]) return ss;
          let xs = ss.redDotInfo;
          return xs.categoryHasRedDot(ds) && (xs.updateCategoryRedDot(ds, !1), xs = xs.shallowCopy()), {
            ...ss,
            selectedCategoryKey: ds,
            redDotInfo: xs
          }
        },
        ms = ss => {
          as(), rs((ds => os(ds, ss)))
        };
      (0, ud.e)(aB.k, (() => {
        as(), rs((ss => {
          const ds = (0, aB.l)((0, UY.n)(ss.shopInfo), ss.selectedCategoryKey, (ds => (0, aB.g)(ss.shopInfo[ds].items)));
          return ds === ss.selectedCategoryKey ? ss : os(ss, ds)
        }))
      })), (0, ud.e)("showShopFromServer", (ss => {
        let {
          toggle: xs,
          Xf: fs
        } = ss;
        const Bs = 0 !== Object.keys(As().shopInfo).length;
        fs && ms(fs), !Bs || xs && ds ? Hs.c.set({
          openEverythingMenuName: null
        }) : Hs.c.set({
          openEverythingMenuName: nj.u.SHOP
        })
      })), (0, ud.e)(mB.l, (ss => {
        ms(ss), Hs.c.set({
          openEverythingMenuName: nj.u.SHOP
        })
      })), (0, ud.e)("closeShopOnDamaged", (() => {
        ds && Hs.c.set({
          openEverythingMenuName: null
        })
      })), (0, ud.e)("overShopInfo", (ss => {
        Zs(ss)
      })), (0, ps.d)("currencyAmounts", (ss => {
        var ds;
        const xs = is.current;
        xs && (null === ss || void 0 === ss || null === (ds = ss[xs.currency]) || void 0 === ds ? void 0 : ds.amount) === xs.amountBefore ? ys({
          currencyAmounts: ss
        }) : (is.current = null, ys({
          currencyAmounts: ss,
          awaitingPurchase: !1
        }))
      })), (0, ps.d)("shopInfo", (ss => {
        ds ? ys({
          ...Cs(ss),
          awaitingPurchase: !1
        }) : zs(ss)
      })), (0, fs.useLayoutEffect)((() => {
        ds && (gs.current = (0, UY.q)(As().shopInfo), as())
      }), [ds]);
      const Is = (0, fs.useRef)({
        playerIds: xs,
        localPlayerId: Bs
      });
      (0, fs.useEffect)((() => {
        Is.current.playerIds === xs && Is.current.localPlayerId === Bs || (Is.current = {
          playerIds: xs,
          localPlayerId: Bs
        }, ds ? rs((ss => {
          const ds = Cs(ss.shopInfo);
          return {
            ...ss,
            ...ds
          }
        })) : zs(As().shopInfo))
      }), [xs, Bs]);
      const Qs = Xs.selectedCategoryKey,
        ks = (0, QG.f)(),
        ns = (ss, ds) => (0, mB.g)(Xs.currencyAmounts, ss, ds),
        Ms = (ss, ds) => {
          var xs, fs, Bs;
          const Gs = XX(Qs, ss),
            rs = Xs.shopInfo[Qs].items[ss],
            Ns = ks ? rs : function(ss) {
              var ds, xs, fs, Bs, Gs;
              const Ys = ss.ifHyperRankUnsold;
              if (!Ys) return ss;
              return {
                ...ss,
                canBuy: null !== (ds = Ys.canBuy) && void 0 !== ds ? ds : ss.canBuy,
                buyButtonText: null !== (xs = Ys.buyButtonText) && void 0 !== xs ? xs : ss.buyButtonText,
                customTitle: null !== (fs = Ys.customTitle) && void 0 !== fs ? fs : ss.customTitle,
                description: null !== (Bs = Ys.description) && void 0 !== Bs ? Bs : ss.description,
                hidden: null !== (Gs = Ys.hidden) && void 0 !== Gs ? Gs : ss.hidden
              }
            }(rs);
          if (Ns.hidden) return null;
          const ws = Xs.userInputsPerItem[Gs],
            Ls = (0, WB.e)(Ns, ws),
            Vs = ns(Ns, Ls),
            Fs = Ns.enchant,
            is = Fs ? (0, Ps.Sb)(null !== (xs = Ns.customTitle) && void 0 !== xs ? xs : ss, {
              colour: Ps.Kb[Fs.tier]
            }) : null !== (fs = Ns.customTitle) && void 0 !== fs ? fs : ss,
            Os = ds => {
              const xs = null !== ds && void 0 !== ds ? ds : ws,
                fs = void 0 !== ds ? (0, WB.e)(Ns, ds) : Ls;
              ns(Ns, fs) && null !== xs && ls(ss, Ns, ds);
              let Bs = Xs.redDotInfo;
              Bs.itemHasRedDot(Qs, ss) && (Bs.updateItemRedDot(Qs, ss, !1), Bs = Bs.shallowCopy()), ys({
                redDotInfo: Bs
              })
            };
          return Ns.hyperRankOffer && !Ns.userInput ? (0, Ks.jsx)(CB.d, {
            title: is,
            buttonText: Ns.buyButtonText,
            onClick: () => {
              Os()
            }
          }, Gs) : (0, Ks.jsxs)("div", {
            className: Ys()("ShopItem", {
              ShopItemNoInput: !Ns.userInput,
              ShopItemNoInputCanBuy: !Ns.userInput && Vs,
              ShopItemNoInputSelected: Ns.isSelected,
              ShopItemEnchant: !!Fs
            }),
            "data-pad-focusable": !Ns.userInput || void 0,
            "data-pad-unavailable": !Ns.userInput && !Vs || void 0,
            "data-pad-repeat": null !== (Bs = (0, aB.b)(Ns)) && void 0 !== Bs ? Bs : void 0,
            "data-pad-repeat-wait": Xs.awaitingPurchase || void 0,
            onClick: () => {
              if (Fs && Ws.current) {
                if (Ss !== Gs) return void bs(Gs);
                bs(null)
              }
              Ns.userInput || Os()
            },
            onPointerDown: ss => {
              Fs && (Ws.current = (0, HB.q)(ss))
            },
            onPointerEnter: ss => {
              Fs && !(0, HB.q)(ss) && bs(Gs)
            },
            onPointerLeave: ss => {
              Fs && !(0, HB.q)(ss) && bs((ss => ss === Gs ? null : ss))
            },
            style: {
              zIndex: Object.keys(Xs.shopInfo[Qs].items).length - ds
            },
            children: [Xs.redDotInfo.itemHasRedDot(Qs, ss) && (0, Ks.jsx)(Es.e, {
              top: "-6px",
              right: "-6px"
            }), Ns.badge && (0, Ks.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Ks.jsx)("div", {
                className: Ys()("ShopBadgeMain", Ns.badge.type),
                children: (0, Ks.jsx)(ZB.e, {
                  text: Ns.badge.text
                })
              })
            }), (0, Ks.jsx)("div", {
              className: "ShopItemLeft",
              children: Ns.image && (0, Ks.jsx)(TB, {
                item: Ns,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Ks.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Ks.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Ks.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Ks.jsx)(ZB.e, {
                    text: is
                  })
                }), (0, Ks.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Ks.jsx)(ZB.e, {
                    text: Ns.description
                  })
                })]
              }), Ns.userInput && (0, Ks.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ss => {
                  ss.stopPropagation()
                },
                children: [(0, Ks.jsx)(LX, {
                  item: Ns,
                  currInput: ws,
                  updateInput: ds => {
                    ((ss, ds, xs) => {
                      const fs = XX(ss, ds),
                        Bs = {
                          ...Xs.userInputsPerItem
                        };
                      Bs[fs] = xs, ys({
                        userInputsPerItem: Bs
                      })
                    })(Qs, ss, ds)
                  },
                  onSubmit: ss => {
                    Os(ss)
                  }
                }), ("dropdown" !== Ns.userInput.type || !Ns.userInput.autoSubmit) && (0, Ks.jsx)(qs.e, {
                  className: "ItemCostButton",
                  disabled: !Vs && null !== ws,
                  onClick: () => {
                    Os()
                  },
                  children: (0, Ks.jsx)(wX, {
                    item: Ns,
                    cost: Ls,
                    currencyAmounts: Xs.currencyAmounts
                  })
                })]
              })]
            }), !Ns.userInput && (0, Ks.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Ks.jsx)(wX, {
                item: Ns,
                cost: Ls,
                currencyAmounts: Xs.currencyAmounts
              })
            }), Fs && Ss === Gs && (0, Ks.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Ks.jsx)(ZB.e, {
                text: is
              }), (0, Ks.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Ks.jsx)(ZB.e, {
                  text: (0, cB.c)("", Fs.enchantments, Fs.enchantmentData)
                })
              })]
            })]
          }, Gs)
        },
        ts = function(ss) {
          for (const ds in ss)
            if (ss[ds].smp) return !0;
          return !1
        }(Xs.shopInfo),
        hs = GG(Xs.shopInfo, Qs),
        Ds = function(ss, ds) {
          var xs;
          return !!ds && !(null === (xs = ss[ds]) || void 0 === xs || !xs.loadout)
        }(Xs.shopInfo, Qs),
        sj = () => {
          (0, oB.h)({
            page: (0, oB.e)(),
            source: "shop"
          })
        },
        jj = (0, UY.q)(Xs.shopInfo),
        dj = jj && ds,
        xj = () => {
          var ss, xs;
          return (0, Ks.jsxs)(Ks.Fragment, {
            children: [(null === (ss = Xs.shopInfo[Qs]) || void 0 === ss ? void 0 : ss.description) && (0, Ks.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, Ks.jsx)(ZB.e, {
                text: Xs.shopInfo[Qs].description
              })
            }), ds && (0, Ks.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, mB.p)(null === (xs = Xs.shopInfo[Qs]) || void 0 === xs ? void 0 : xs.items).map(((ss, ds) => Ms(ss, ds)))
            })]
          })
        },
        fj = (0, Ks.jsx)("div", {
          className: Ys()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Xs.onBoughtInfo
          }),
          children: (0, Ks.jsx)(ZB.e, {
            text: Ns.current
          })
        });
      return (0, Ks.jsxs)(SB.e, {
        className: Ys()("Menu ShopBody", {
          ShopBodyBedwars: dj
        }),
        show: ds,
        children: [dj && Xs.shopInfo[Qs] && (0, Ks.jsx)(BX, {
          shopInfo: Xs.shopInfo,
          selectedCategoryKey: Qs,
          selectCategory: ms,
          buy: ls,
          canAfford: ns,
          currencyAmounts: Xs.currencyAmounts,
          awaitingPurchase: Xs.awaitingPurchase,
          message: fj,
          renderCategoryRows: xj,
          manageLobby: Gs ? sj : null
        }), 0 !== Object.keys(Xs.shopInfo).length && !jj && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Ks.jsx)(Ls, {
              items: XY(Xs.shopInfo).map((ss => {
                var ds;
                return ss === BY ? {
                  id: ss,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ss,
                  title: null !== (ds = Xs.shopInfo[ss].customTitle) && void 0 !== ds ? ds : ss,
                  redDot: Xs.redDotInfo.categoryHasRedDot(ss)
                }
              })),
              link: Gs ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: sj
              } : void 0,
              selectedItemId: Ds ? BY : Qs,
              onClick: ss => {
                ss !== BY ? ms(ss) : Ds || ms(GY(Xs.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, aB.e)(Qs)
            }), (0, Ks.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Xs.currencyAmounts && Object.keys(Xs.currencyAmounts).map((ss => {
                const xs = Xs.currencyAmounts[ss];
                return xs.hidden ? null : (0, Ks.jsx)(GX, {
                  currency: ss,
                  info: xs,
                  smaller: cs,
                  show: ds
                }, ss)
              }))
            })]
          }), (0, Ks.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [ts && (0, Ks.jsx)(xY, {
              show: ds,
              shopInfo: Xs.shopInfo,
              selectedCategoryKey: Qs,
              buy: (ss, ds, xs) => {
                ls(ss, ds, xs)
              },
              canAfford: ns,
              message: Xs.onBoughtInfo
            }), Ds && ds && (0, Ks.jsxs)(Ks.Fragment, {
              children: [fj, (0, Ks.jsx)(gY, {
                shopInfo: Xs.shopInfo,
                selectedCategoryKey: Qs,
                selectCategory: ms,
                buy: ls,
                canAfford: ns,
                currencyAmounts: Xs.currencyAmounts
              })]
            }), null === hs && !Ds && (0, Ks.jsxs)(Ks.Fragment, {
              children: [fj, (0, Ks.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Ks.jsx)("div", {
                  className: "ShopItemsInner",
                  children: xj()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function wX(ss) {
      let {
        item: ds,
        cost: xs,
        currencyAmounts: fs
      } = ss;
      const Bs = !isNaN(xs) && 0 !== xs && (0, mB.j)(fs, ds.currency);
      let Gs = null;
      return ds.buyButtonText ? Gs = ds.buyButtonText : Bs ? (Gs = xs, ds.sell && (Gs = -1 * xs), Gs = Gs.toString()) : 0 === xs ? Gs = "Free" : ds.isRewardedAd && (Gs = "Watch ad"), (0, Md.P)(Gs) || " " === Gs ? null : (0, Ks.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Bs && (0, Ks.jsx)("div", {
          style: {
            color: fs[ds.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Ks.jsx)(VY, {
            iconName: fs[ds.currency].icon
          })
        }), (0, Ks.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Ks.jsx)(ZB.e, {
            text: Gs
          })
        })]
      })
    }

    function LX(ss) {
      let {
        item: ds,
        currInput: xs,
        updateInput: Bs,
        onSubmit: Gs
      } = ss;
      const {
        t: Ys
      } = (0, rs.I)(), Xs = (0, fs.useRef)(null);
      if ((0, fs.useEffect)((() => {
          const ss = Xs.current;
          ss && ss.value !== xs && document.activeElement !== ss && (ss.value = null !== xs && void 0 !== xs ? xs : "")
        }), [xs]), !ds.userInput) return null;
      let Es = ds.userInput;
      if (gs.featureFlags.sanitizeShopInput && "text" === ds.userInput.type && (Es = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Es.type || "number" === Es.type) {
        var qs, Ns;
        console.assert(void 0 !== xs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ds)}`);
        const ss = "text" === Es.type && Es.wordCharsOnly;
        return (0, Ks.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Ks.jsx)(bs.e, {
            className: "ShopItemUserInputText",
            placeholderText: Ys(Es.placeholderText),
            defaultValue: xs,
            domRef: Xs,
            onValueChange: (ds, xs) => {
              !0 === ss && (ds = (0, xJ.fb)(ds)), Xs.current.value = ds, Bs(ds)
            },
            onEnter: Gs,
            type: Es.type
          }, (null !== (qs = Es.initialValue) && void 0 !== qs ? qs : "") + (null !== (Ns = Es.placeholderText) && void 0 !== Ns ? Ns : ""))
        })
      }
      if ("dropdown" === Es.type) {
        console.assert(void 0 !== xs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ds)}`);
        const ss = Es.autoSubmit;
        return (0, Ks.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Ks.jsx)(Ed.d, {
            revealOnOpen: !0,
            options: Es.dropdownOptions.map((ss => (0, WB.f)(ss))),
            value: xs,
            onChange: ds => {
              let {
                value: xs
              } = ds;
              Bs(xs), ss && Gs(xs)
            }
          })
        })
      }
      return "player" === Es.type ? (0, Ks.jsx)(VX, {
        userInput: Es,
        currInput: xs,
        updateInput: Bs
      }) : "color" === Es.type ? (0, Ks.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Ks.jsx)("input", {
          type: "color",
          value: xs,
          onChange: ss => {
            Bs(ss.target.value)
          }
        })
      }) : null
    }

    function VX(ss) {
      let {
        userInput: ds,
        currInput: xs,
        updateInput: fs
      } = ss;
      const Bs = (0, Nd.j)("players"),
        Gs = (0, Nd.j)("hiddenPlayerNames"),
        Ys = (0, WB.g)(Bs.ids, Bs.localId, ds);
      return (0, Ks.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Ks.jsx)(Ed.d, {
          revealOnOpen: !0,
          options: Ys.map((ss => {
            const {
              name: ds
            } = Bs.byId[ss];
            return {
              value: ss,
              label: null === ds ? "" : (0, AB.e)(ds, Gs)
            }
          })),
          value: xs,
          onChange: ss => {
            let {
              value: ds
            } = ss;
            fs(ds)
          }
        })
      })
    }

    function FX(ss) {
      let {
        ids: ds
      } = ss;
      return ds
    }

    function iX(ss) {
      let {
        localId: ds
      } = ss;
      return ds
    }
    var OX = xs(1956);
    const pX = (0, xs(1725).j)((ss => ss.PadLobbyShortcuts)),
      uX = (0, fs.lazy)((() => Promise.resolve().then((() => xs(6112))).then((ss => ({
        default: ss.Lobbyleaderboard
      }))))),
      gX = (0, fs.lazy)((() => xs.e(284).then((() => xs(44797))).then((ss => ({
        default: ss.LobbyManageView
      })))));

    function eX(ss) {
      let {
        show: ds
      } = ss;
      return ds ? (0, Ks.jsx)(RX, {}) : null
    }

    function RX() {
      const ss = (0, lB.d)();
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)(pX, {}), (0, Ks.jsxs)(fs.Suspense, {
          fallback: (0, Ks.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Ks.jsx)(Ws.d, {})
          }),
          children: [ss && (0, Ks.jsx)(gX, {
            leaderboard: (0, Ks.jsx)(uX, {})
          }), !ss && (0, Ks.jsx)(uX, {})]
        })]
      })
    }
    var SX = xs(1886),
      bX = xs(3702),
      WX = xs(4813),
      cX = xs(1780),
      HX = xs(4754),
      vX = xs(4761),
      UX = xs(4901),
      TX = xs(3525);
    const yX = "storeRecentGiftRecipients",
      ZX = new Map;

    function CX() {
      try {
        const ss = vd.i.getItem(yX);
        return Array.isArray(ss) ? ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && ss.name.length > 0)).map((ss => ({
          name: ss.name,
          cosmetics: ss.cosmetics && "object" === typeof ss.cosmetics ? ss.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function AX(ss, ds) {
      var xs;
      const [Bs, Gs] = (0, fs.useState)(""), [Ys, Xs] = (0, fs.useState)("search"), [rs, Es] = (0, fs.useState)(null), [qs, Ns] = (0, fs.useState)(null), Ks = (0, fs.useRef)(null), ws = (0, fs.useRef)(null);
      (0, fs.useEffect)((() => () => {
        Ks.current && clearTimeout(Ks.current)
      }), []), (0, fs.useEffect)((() => {
        ds || Fs()
      }), [ds]);
      const Ls = null !== (xs = null === rs || void 0 === rs ? void 0 : rs.name) && void 0 !== xs ? xs : null;

      function Vs() {
        Ks.current && (clearTimeout(Ks.current), Ks.current = null)
      }

      function Fs() {
        Vs(), Gs(""), Xs("search"), Es(null)
      }(0, fs.useEffect)((() => {
        if (null === Ls || ss === Zs.NULL_USER_CONTEXT) return;
        const ds = Ls.toLowerCase();
        if (ds === ss.getPlayerName().toLowerCase()) return void Ns({
          name: Ls,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const xs = ZX.get(ds);
        if (xs) return void Ns({
          name: Ls,
          result: xs
        });
        let fs = !1;
        return async function(ss, ds) {
          try {
            const xs = await (0, Zs.postJsonWithMetricsCookiesAndJsonResponse)(`${kj.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: ds
            }, {
              retries: 1
            }, ss.getMetricsCookies());
            if ("boolean" !== typeof(null === xs || void 0 === xs ? void 0 : xs.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(xs)}`);
            return xs
          } catch (xs) {
            return console.error("Failed to look up gift recipient:", xs), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(ss, Ls).catch((ss => (console.error("Gift recipient lookup failed:", ss), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((ss => {
          !0 !== ss.giftRecipientFound && "store:giftRecipientLookupFailed" === ss.giftRecipientError || ZX.set(ds, ss), fs || Ns({
            name: Ls,
            result: ss
          })
        })), () => {
          fs = !0
        }
      }), [Ls, ss]);
      const is = (0, fs.useMemo)((() => {
        const ss = Bs.trim();
        if (!ss) return {
          status: "none"
        };
        if (!rs || rs.name !== ss || (null === qs || void 0 === qs ? void 0 : qs.name) !== rs.name) return {
          status: "pending",
          name: ss
        };
        const ds = qs.result;
        return !1 === ds.giftRecipientFound ? {
          status: "error",
          name: rs.name,
          error: ds.giftRecipientError
        } : {
          status: "found",
          name: ds.giftRecipientName,
          ownedPacks: ds.giftRecipientOwnedPacks,
          hasSuperRank: ds.giftRecipientHasSuperRank,
          isSubscriber: ds.giftRecipientIsSubscriber
        }
      }), [Bs, rs, qs]);
      (0, fs.useEffect)((() => {
        "found" === is.status && "typed" === (null === rs || void 0 === rs ? void 0 : rs.source) && ws.current !== is.name && (ws.current = is.name, (0, aj.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [is, rs]);
      const Os = (null === qs || void 0 === qs ? void 0 : qs.name) === (null === rs || void 0 === rs ? void 0 : rs.name) ? null === qs || void 0 === qs ? void 0 : qs.result : null,
        ps = !0 === (null === Os || void 0 === Os ? void 0 : Os.giftRecipientFound) ? Os.giftRecipientCosmetics : null;
      return {
        query: Bs,
        via: Ys,
        recipient: is,
        recipientCosmetics: ps,
        type: function(ss) {
          Gs(ss), Xs("search"), Vs();
          const ds = ss.trim();
          ds ? Ks.current = setTimeout((() => {
            Es({
              name: ds,
              source: "typed"
            })
          }), 400) : Es(null)
        },
        choose: function(ss, ds) {
          Vs(), Gs(ss), Xs("typed" === ds ? "search" : "prefilled" === ds ? "prefilled" : "suggestion"), Es({
            name: ss,
            source: ds
          }), "typed" !== ds && "prefilled" !== ds && (0, aj.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: ds
          })
        },
        clear: Fs,
        recordGift: function(ss, ds) {
          ! function(ss) {
            ZX.delete(ss.toLowerCase())
          }(ss), Ns((xs => {
            if (!xs || xs.name.toLowerCase() !== ss.toLowerCase() || !0 !== xs.result.giftRecipientFound || "superRank" === ds) return xs;
            const fs = xs.result.giftRecipientOwnedPacks;
            return {
              ...xs,
              result: {
                ...xs.result,
                giftRecipientOwnedPacks: fs.includes(ds) ? fs : [...fs, ds]
              }
            }
          }))
        }
      }
    }
    var zX = xs(3520),
      aX = xs(6126),
      lX = xs(883),
      oX = xs(4343);
    const mX = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var IX = xs(3441),
      QX = xs(721),
      kX = xs(4368),
      PX = xs(3745),
      nX = xs(4128);

    function MX(ss) {
      let {
        className: ds,
        placeholderText: xs,
        giftRecipient: Bs,
        inputRef: Gs,
        text: Ys
      } = ss;
      return (0, fs.useEffect)((() => {
        Gs.current && Gs.current.value !== Ys && (Gs.current.value = Ys)
      }), [Gs, Ys]), (0, Ks.jsx)(bs.e, {
        className: ds,
        domRef: Gs,
        placeholderText: xs,
        defaultValue: Ys,
        maxLength: os.i,
        onValueChange: ss => {
          "gift" !== (0, TX.k)(Bs.query) && ss.trim() && (0, aj.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), Bs.type(ss)
        },
        onEnter: () => {
          var ss;
          const ds = null === (ss = Gs.current) || void 0 === ss ? void 0 : ss.value.trim();
          ds && Bs.choose(ds, "typed")
        },
        blurOnEnter: !0
      })
    }

    function tX(ss) {
      let {
        cosmetics: ds
      } = ss;
      return (0, Ks.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, Ks.jsx)(PX.e, {
          cosmetics: ds
        })
      })
    }

    function hX(ss, ds) {
      var xs, fs;
      const Bs = null !== (xs = ss.friend) && void 0 !== xs ? xs : {
        isError: !1,
        name: ss.name,
        ranks: [],
        cosmetics: null !== (fs = ss.cosmetics) && void 0 !== fs ? fs : {},
        nameColour: QX.d,
        location: {
          status: "noGamePlayed"
        }
      };
      return ds ? {
        ...Bs,
        cosmetics: ds
      } : Bs
    }

    function DX(ss) {
      let {
        pending: ds
      } = ss;
      return (0, Ks.jsx)("span", {
        className: "StoreRecipientLoader",
        children: ds && (0, Ks.jsx)(Ws.d, {})
      })
    }

    function sr(ss) {
      var ds;
      let {
        selfName: xs,
        giftRecipient: Bs,
        suggestionsVersion: Gs,
        pulseSignal: Es,
        disabled: Ns
      } = ss;
      const {
        t: ws
      } = (0, rs.I)(), Ls = (0, uj.l)(), Vs = (0, fs.useRef)(null), Fs = (0, fs.useRef)(null), is = (0, kX.d)(((ss, ds) => {
        ds.scrollLeft -= ss
      }), {
        mouseOnly: !0
      }), {
        query: Os,
        via: ps,
        recipient: us,
        recipientCosmetics: es
      } = Bs, Rs = (0, TX.k)(Os), Ss = (0, fs.useMemo)((() => {
        const ss = gs.featureFlags.useSocialFeatures ? Ls.friends.filter((ss => !ss.isError)) : [];
        return (0, TX.g)({
          onlineFriends: (0, uj.f)(ss),
          recentRecipients: CX(),
          friends: ss,
          selfName: xs,
          max: 8
        })
      }), [Ls.friends, xs, Gs]), bs = Os.trim().toLowerCase(), Ws = "search" !== ps && bs ? Ss.find((ss => ss.name.toLowerCase() === bs)) : void 0, cs = Ws && "prefilled" === ps ? [Ws, ...Ss.filter((ss => ss !== Ws))] : Ss, Hs = "" !== bs && !Ws, vs = Hs ? Os : "", Us = cs.length > 0;
      (0, fs.useEffect)((() => {
        Vs.current && (Vs.current.disabled = Ns)
      }), [Ns, Es]);
      const Ts = (0, fs.useRef)(0);

      function ys() {
        "self" !== Rs && (0, aj.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), Bs.clear()
      }

      function Zs(ss) {
        var ds, xs;
        if (Ns) return;
        if (" " === ss.key || "Enter" === ss.key) return ss.preventDefault(), void ss.currentTarget.click();
        const fs = Array.from(null !== (ds = null === (xs = Fs.current) || void 0 === xs ? void 0 : xs.querySelectorAll("[role=radio]")) && void 0 !== ds ? ds : []),
          Bs = fs.indexOf(ss.currentTarget);
        let Gs;
        "ArrowRight" === ss.key || "ArrowDown" === ss.key ? Gs = fs[(Bs + 1) % fs.length] : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? Gs = fs[(Bs - 1 + fs.length) % fs.length] : "Home" === ss.key ? Gs = fs[0] : "End" === ss.key && (Gs = fs[fs.length - 1]), Gs && (ss.preventDefault(), Gs.focus(), Gs.click())
      }(0, fs.useEffect)((() => {
        var ss;
        Es > Ts.current && !Ns && (Ts.current = Es, null === (ss = Vs.current) || void 0 === ss || ss.focus())
      }), [Es, Ns]);
      const Cs = "self" === Rs,
        As = null !== (ds = null === Ws || void 0 === Ws ? void 0 : Ws.name) && void 0 !== ds ? ds : null,
        zs = "error" === us.status ? us.error : null,
        as = "store:giftRecipientLookupFailed" === zs;
      return (0, Ks.jsxs)("div", {
        className: Ys()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: Ns,
          StoreRecipientStripNoChips: !Us
        }),
        children: [(0, Ks.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: ws("store:buyingFor")
        }), (0, Ks.jsxs)("div", {
          ref: Fs,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": ws("store:whoIsItFor"),
          children: [(0, Ks.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": Cs,
            tabIndex: Ns || !Cs && null !== As ? -1 : 0,
            className: Ys()("StoreRecipientMe", {
              StoreRecipientChecked: Cs
            }),
            onClick: () => {
              Ns || ys()
            },
            onKeyDown: Zs,
            children: [(0, Ks.jsx)(Xs.e, {
              name: "user"
            }), " ", ws("store:me")]
          }), Us && (0, Ks.jsx)("div", {
            className: "StoreRecipientChips",
            ...is,
            children: cs.map((ss => {
              const ds = ss === Ws;
              return (0, Ks.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": ds,
                tabIndex: !Ns && ds ? 0 : -1,
                title: ss.name,
                className: Ys()("StoreRecipientChip", {
                  StoreRecipientChecked: ds
                }),
                onClick: () => {
                  Ns || function(ss) {
                    "gift" !== Rs && (0, aj.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), Bs.choose(ss.name, ss.kind)
                  }(ss)
                },
                onKeyDown: Zs,
                children: (0, Ks.jsx)(nX.f, {
                  playerSocialPreview: hX(ss, ds ? es : null),
                  opensProfileCard: !1,
                  isFriend: null !== ss.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== ss.friend,
                  status: null === ss.friend ? null : void 0,
                  trailing: ds ? (0, Ks.jsx)(DX, {
                    pending: "pending" === us.status
                  }) : void 0
                })
              }, ss.name)
            }))
          })]
        }), (0, Ks.jsxs)("div", {
          className: Ys()("StoreRecipientSearch", {
            StoreRecipientChecked: Hs,
            StoreRecipientSearchPulse: Es > 0 && !Hs,
            StoreRecipientSearchError: null !== zs && !as
          }),
          onClick: () => {
            var ss;
            null === (ss = Vs.current) || void 0 === ss || ss.focus()
          },
          children: [Hs && "found" === us.status && es && (0, Ks.jsx)(tX, {
            cosmetics: es
          }), !(Hs && "found" === us.status && es) && (0, Ks.jsx)(Xs.e, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, Ks.jsx)(MX, {
            className: "StoreRecipientSearchInput",
            placeholderText: ws("store:searchName"),
            giftRecipient: Bs,
            inputRef: Vs,
            text: vs
          }), Hs && (0, Ks.jsx)(DX, {
            pending: "pending" === us.status
          }), Hs && (0, Ks.jsx)("div", {
            ...(0, qs.ib)({
              disabled: Ns
            }),
            "aria-label": ws("store:clearRecipient"),
            title: ws("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: ss => {
              ss.stopPropagation(), Ns || ys()
            },
            children: (0, Ks.jsx)(Xs.e, {
              name: "xmark"
            })
          })]
        }, Es), zs && (0, Ks.jsx)("div", {
          className: Ys()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: as
          }),
          role: "status",
          children: ws(zs)
        })]
      })
    }
    var jr = xs(11335),
      dr = xs(1892),
      xr = xs(5474),
      fr = xs(4994),
      Jr = xs(4336);

    function Br(ss) {
      let {
        wearer: ds
      } = ss;
      return (0, Ks.jsx)(Jr.e, {
        className: "HyperRankShowcase",
        wearer: ds,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Gr = xs(11326),
      Yr = xs(3449);
    const Xr = xs.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function rr() {
      (0, Yr.k)(Xr, {
        lowPriority: !1
      })
    }

    function Er() {
      const {
        t: ss
      } = (0, rs.I)(), [ds, xs] = (0, fs.useState)("starting"), Bs = (0, fs.useRef)(null), Gs = (0, Rd.c)(), Ys = (0, fs.useRef)(null), Es = (0, fs.useCallback)((() => {
        const ss = Bs.current;
        null !== ss.error && ss.load();
        const ds = ss.play();
        Ys.current = ds, ds.catch((ss => {
          (0, xr.e)("Failed to play Super Rank video", ss), Gs.current && Ys.current === ds && xs("failed")
        }))
      }), [Gs]);
      return (0, fs.useEffect)((() => {
        const ss = Bs.current;
        let ds;

        function xs() {
          clearTimeout(ds), ds = setTimeout(Es, 3e3)
        }
        return Es(), ss.addEventListener("ended", xs), () => {
          clearTimeout(ds), ss.removeEventListener("ended", xs)
        }
      }), [Es]), (0, Ks.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Ks.jsx)("video", {
          ref: Bs,
          src: `${kj.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Xr,
          muted: !0,
          playsInline: !0,
          controls: "playing" === ds,
          onPlaying: () => {
            xs("playing")
          },
          onError: () => {
            xs("failed")
          }
        }), ("failed" === ds || "loading" === ds) && (0, Ks.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Ks.jsx)(qs.e, {
            ariaLabel: ss("general:play"),
            loading: "loading" === ds,
            onClick: () => {
              xs("loading"), Es()
            },
            touchPressOn: "pointerup",
            children: (0, Ks.jsx)(Xs.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function qr(ss) {
      let {
        tierId: ds,
        wearer: xs,
        onBack: fs,
        cta: Bs,
        recipient: Gs,
        afterCta: Xs
      } = ss;
      const {
        t: Es
      } = (0, rs.I)(), Ns = "hyper" === (0, Ms.k)(ds).look;
      return (0, Ks.jsxs)("div", {
        className: Ys()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Ns
        }),
        children: [(0, Ks.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Ks.jsx)(qs.d, {
            className: "StoreDetailBackButton",
            onClick: fs,
            padBack: !0,
            children: Es("general:back")
          }), (0, Ks.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ks.jsx)(Ms.e, {
              tierId: ds
            })
          }), Gs]
        }), (0, Ks.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Ns && (0, Ks.jsx)(Br, {
            wearer: xs
          }), !Ns && (0, Ks.jsx)(Er, {}), (0, Ks.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Ns && (0, Ks.jsx)(Gr.c, {}), !Ns && (0, Ks.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Ks.jsx)(fr.b, {
                tierId: ds
              })
            }), (0, Ks.jsxs)("div", {
              className: "StoreTileActions",
              children: [Bs, Xs]
            })]
          })]
        })]
      })
    }
    var Nr = xs(11318);

    function Kr() {
      const {
        t: ss
      } = (0, rs.I)();
      return (0, Ks.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Ks.jsxs)("li", {
          children: [(0, Ks.jsx)(Xs.e, {
            name: "check"
          }), (0, Ks.jsx)(jr.g, {
            text: ss("store:colourfulNames")
          })]
        }), (0, Ks.jsxs)("li", {
          children: [(0, Ks.jsx)(Xs.e, {
            name: "check"
          }), ss("store:perkCapes")]
        }), (0, Ks.jsxs)("li", {
          children: [(0, Ks.jsx)(Xs.e, {
            name: "check"
          }), ss("store:perkNoAdverts")]
        }), (0, Ks.jsxs)("li", {
          children: [(0, Ks.jsx)(Xs.e, {
            name: "check"
          }), ss("store:perkFriends", {
            count: (0, Aj.e)(["super"])
          })]
        })]
      })
    }

    function wr(ss, ds) {
      return 1 === ds ? ss("store:oneDayLeft") : ss("store:daysLeft", {
        days: ds
      })
    }

    function Lr(ss) {
      let {
        daysLeft: ds,
        totalDays: xs,
        urgent: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), Gs = xs > 0 ? Math.min(1, Math.max(.03, ds / xs)) : 1;
      return (0, Ks.jsxs)("div", {
        className: Ys()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: fs
        }),
        children: [(0, Ks.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: wr(Bs, ds)
        }), (0, Ks.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Ks.jsx)("i", {
            style: {
              width: 100 * Gs + "%"
            }
          })
        })]
      })
    }

    function Vr(ss) {
      var ds;
      let {
        state: xs,
        urgent: Bs,
        daysLeft: Gs,
        totalDays: Xs,
        recipientHasSuperRank: Es,
        busy: qs,
        highlight: Ns,
        onOpen: ws,
        onAct: Ls,
        onNeedRecipient: Vs,
        wearer: Fs,
        live: is
      } = ss;
      const {
        t: Os
      } = (0, rs.I)(), ps = Date.now(), us = (0, Ms.p)(ps), es = "hyper" === us.look, Rs = es ? void 0 : rr, Ss = (0, jr.o)(xs), bs = (0, Ms.t)(ps), {
        days: Ws
      } = bs.product, cs = Os("store:recipientHasSuperRank", {
        giftDays: Ws
      }), Hs = null === (ds = Cj("subscribed" === xs)) || void 0 === ds ? void 0 : ds.text, vs = es && !Ss && "subscribed" !== xs && "pending" !== xs && (0, rj.subscriptionsSold)() && !(0, gs.isMobileApp)(), [Us, Ts] = (0, fs.useState)(!0);
      return (0, Ks.jsxs)("div", {
        className: Ys()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Ss,
          StoreSuperRankTileUrgent: "recharge" === xs && Bs,
          StoreSuperRankTileWithChip: Es,
          StoreSuperRankTileGiftReady: "gift" === xs,
          StoreHyperRankTile: es
        }),
        ...(0, jr.l)(Os(us.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Rs,
        onFocus: Rs,
        onClick: ws,
        children: [es && (0, Ks.jsx)(Jr.e, {
          className: "StoreHyperRankTileStage",
          wearer: Fs,
          active: is,
          turnable: !0
        }), !es && (0, Ks.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${us.artUrl})`
          }
        }), Ss && (0, Ks.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Ks.jsxs)("div", {
          className: "StoreTileContent",
          children: [Es && (0, Ks.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: cs,
            children: cs
          }), (0, Ks.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ks.jsx)(Ms.e, {
              tierId: (0, ts.i)(ps).id
            })
          }), Ss && (0, Ks.jsx)("div", {
            className: "StoreTilePitch",
            children: Os("store:giftPitch", {
              days: Ws
            })
          }), "recharge" === xs && (0, Ks.jsx)(Lr, {
            daysLeft: Gs,
            totalDays: Xs,
            urgent: Bs
          }), Hs && (0, Ks.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Ks.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Hs
            })
          }), es && (0, Ks.jsx)(Gr.g, {}), !es && (0, Ks.jsx)(Kr, {}), (0, Ks.jsxs)("div", {
            className: "StoreTileActions",
            children: [vs && (0, Ks.jsx)(Nr.e, {
              onOfferedChange: Ts
            }), (0, dr.c)(bs.product.tierId, ps) && (0, Ks.jsx)(jr.h, {
              state: xs,
              item: "superRank",
              price: bs.price,
              busy: qs,
              highlight: Ns,
              secondary: vs && Us,
              onAct: Ls,
              onNeedRecipient: Vs
            }), "needsRecipient" === xs && (0, Ks.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: Os("store:pickRecipientFirst")
            }), "recharge" === xs && Bs && (0, Ks.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Gs ? Os("store:endsInOneDay") : Os("store:endsInDays", {
                days: Gs
              })
            })]
          })]
        })]
      })
    }
    var Fr = xs(1881),
      ir = xs(1796),
      Or = xs(4383),
      pr = xs(5461);

    function ur() {
      return (0, Ks.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var gr = xs(1793),
      er = xs(1890),
      Rr = xs(36740),
      Sr = xs(4145);

    function br(ss) {
      let {
        character: ds,
        drawn: xs,
        onDrawn: Bs
      } = ss;
      const Gs = (0, fs.useRef)(null),
        Xs = (0, Rr.f)(ds);
      return (0, Ks.jsx)("div", {
        className: Ys()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: xs
        }),
        children: (0, Ks.jsx)(fs.Suspense, {
          fallback: null,
          children: (0, Ks.jsx)(Sr.d, {
            ref: Gs,
            framing: "store",
            turntableFromYaw: xs ? Xs.yaw : null,
            onReady: () => {
              var ss, xs;
              null === (ss = Gs.current) || void 0 === ss || ss.setOrbit(Xs), null === (xs = Gs.current) || void 0 === xs || xs.setAllCosmetics(er.d[ds].cosmetics)
            },
            onDrawn: Bs
          })
        })
      })
    }
    var Wr = xs(4973),
      cr = xs(4914),
      Hr = xs(4919);
    const vr = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Ur = new Set(["seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Tr(ss) {
      var ds;
      let {
        tile: xs,
        design: Bs,
        seasonPass: Gs,
        canGoLive: Es,
        live: qs,
        busy: Ns,
        highlight: ws,
        onLiveStart: Ls,
        onLiveEnd: Vs,
        onOpen: Fs,
        onAct: is,
        onNeedRecipient: Os
      } = ss;
      const {
        t: ps
      } = (0, rs.I)(), {
        pack: us,
        state: gs
      } = xs, es = SX.b[us], Rs = (0, SX.d)(us), Ss = (0, IX.m)(us), bs = HX.l[Ss], Ws = Ur.has(Ss), {
        tier: cs
      } = es, Hs = (0, Hr.d)(us), vs = "legendary" === cs || "mythic" === cs || "ultra" === cs, Us = (0, fs.useRef)(null);
      (0, gr.c)(Us, "epic" === cs || vs || Ws);
      const [Ts, ys] = (0, fs.useState)(!1);
      return !qs && Ts && ys(!1), (0, Ks.jsxs)("div", {
        ref: Us,
        className: Ys()("StoreCharacterCard", `StoreCharacterCard${Bs}`, vr[cs], {
          StoreCharacterCardOwned: "owned" === gs || "recipientOwns" === gs,
          StoreCharacterCardGift: (0, jr.o)(gs),
          StoreCharacterCardItem: void 0 === Rs
        }),
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || !Es || qs || void 0 === Rs || Ls()
        },
        onPointerLeave: Vs,
        children: [(0, Ks.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: bs && (0, Ks.jsx)(bs, {
            simple: !0
          })
        }), vs && (0, Ks.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Ks.jsxs)(ls.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Fr.h)({
            kind: "pack",
            pack: us
          }, Date.now()),
          "data-store-item": us,
          onClick: ss => {
            (0, ir.d)(ss) && (ss.preventDefault(), Fs())
          },
          children: [(0, Ks.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Ks.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Ks.jsx)("div", {
              className: Ys()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Ts
              }),
              style: {
                backgroundImage: `url(${(0,IX.r)(us)})`
              }
            }), qs && void 0 !== Rs && (0, Ks.jsx)(br, {
              character: Rs,
              drawn: Ts,
              onDrawn: () => {
                ys(!0)
              }
            })]
          }), (0, Ks.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (ds = es.displayName) && void 0 !== ds ? ds : us
          }), (0, Ks.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Ks.jsx)(Wr.c, {
              tier: cs
            }), Hs && (0, Ks.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Ks.jsx)(Xs.e, {
                name: "film"
              }), ps("packPerks:badgeAnimated")]
            }), null !== Gs && (0, Or.D)(Gs, us) && (0, Ks.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: ps("store:inBlockPass", {
                emoji: Gs.emoji
              })
            })]
          })]
        }), (0, Ks.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Ws && (0, Ks.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Ks.jsx)(ur, {})
        }), (0, Ks.jsx)(cr.e, {
          pack: us,
          iconOnly: !0,
          className: Ys()({
            PackAnimatedBadgeBelowOwned: "owned" === gs
          })
        }), "owned" === gs && (0, Ks.jsx)("span", {
          className: "StoreCharacterOwned",
          title: ps("general:owned"),
          "aria-label": ps("general:owned"),
          children: (0, Ks.jsx)(Xs.e, {
            name: "check"
          })
        }), (0, Ks.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Ks.jsx)(jr.h, {
            state: gs,
            item: us,
            price: (0, bX.g)(us),
            busy: Ns,
            highlight: ws,
            onAct: is,
            onNeedRecipient: Os
          })
        })]
      })
    }

    function yr(ss) {
      let {
        tiles: ds,
        busy: xs,
        highlightItem: Bs,
        onOpen: Gs,
        onAct: Ys,
        onNeedRecipient: Xs,
        livePack: rs,
        setLivePack: Es
      } = ss;
      const qs = (0, pr.v)("storeCharacterCardFoil"),
        Ns = (0, pr.v)("storeCharacterCardSpotlight"),
        ws = qs ? "Foil" : Ns ? "Spotlight" : "Showcase",
        [Ls] = (0, fs.useState)(oX.m),
        Vs = (0, KB.c)(Date.now());
      return (0, Ks.jsx)("div", {
        className: "StoreCharacterGrid",
        children: ds.map((ss => (0, Ks.jsx)(Tr, {
          tile: ss,
          design: ws,
          seasonPass: Vs,
          canGoLive: !Ls,
          live: rs === ss.pack,
          busy: xs,
          highlight: Bs === ss.pack,
          onLiveStart: () => {
            Es(ss.pack)
          },
          onLiveEnd: () => {
            Es((ds => ds === ss.pack ? null : ds))
          },
          onOpen: () => {
            Gs(ss.pack)
          },
          onAct: () => {
            Ys(ss.pack)
          },
          onNeedRecipient: Xs
        }, ss.pack)))
      })
    }
    var Zr = xs(36753);

    function Cr(ss) {
      let {
        title: ds
      } = ss;
      return (0, Ks.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Ks.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ds
        })
      })
    }

    function Ar(ss) {
      let {
        mountAtOnce: ds,
        children: xs
      } = ss;
      const Bs = (0, fs.useRef)(null),
        [Gs, Ys] = (0, fs.useState)(ds),
        Xs = (0, Zr.b)();
      return (0, fs.useLayoutEffect)((() => {
        const ss = Bs.current;
        ss && ss.getBoundingClientRect().top < ss.parentElement.getBoundingClientRect().bottom && Ys(!0)
      }), []), Gs || Xs ? (0, Ks.jsx)(Ks.Fragment, {
        children: xs
      }) : (0, Ks.jsx)("div", {
        ref: Bs
      })
    }

    function zr(ss) {
      let {
        layout: ds,
        mountAtOnce: xs,
        bundleGift: Bs,
        superRankTotalDays: Gs,
        busy: Ys,
        highlightItem: Xs,
        onOpen: Es,
        onAct: qs,
        onNeedRecipient: Ns,
        dailyDropTile: ws,
        dealBanner: Ls,
        rankWearer: Vs
      } = ss;
      const {
        t: Fs
      } = (0, rs.I)(), is = ds.packs.filter((ss => void 0 === (0, SX.d)(ss.pack) && !(0, SX.f)(ss.pack))), Os = ds.packs.filter((ss => void 0 !== (0, SX.d)(ss.pack))), ps = ds.packs.filter((ss => (0, SX.f)(ss.pack))), [us, gs] = (0, fs.useState)(null), es = null === us;
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)(vj.d, {
          className: "StoreSuperGems",
          gift: Bs,
          highlightSku: Xs,
          leadingTile: ws,
          afterLeadingTile: Ls
        }), null !== ds.superRank && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(Cr, {
            title: Fs("store:rank")
          }), (0, Ks.jsx)(Vr, {
            state: ds.superRank.state,
            urgent: ds.superRank.urgent,
            daysLeft: ds.superRankDaysLeft,
            totalDays: Gs,
            recipientHasSuperRank: ds.recipientHasSuperRank,
            wearer: Vs,
            live: es,
            busy: Ys,
            highlight: "superRank" === Xs,
            onOpen: () => {
              Es("superRank")
            },
            onAct: () => {
              qs("superRank")
            },
            onNeedRecipient: Ns
          })]
        }), (0, Ks.jsxs)(Ar, {
          mountAtOnce: xs,
          children: [(0, Ks.jsx)(Cr, {
            title: Fs("store:bundles")
          }), (0, Ks.jsx)("div", {
            className: "StorePackGrid",
            children: is.map((ss => (0, Ks.jsx)(jr.e, {
              pack: ss.pack,
              state: ss.state,
              busy: Ys,
              onOpen: () => {
                Es(ss.pack)
              },
              onAct: () => {
                qs(ss.pack)
              },
              onNeedRecipient: Ns
            }, ss.pack)))
          }), (0, Ks.jsxs)(Ar, {
            mountAtOnce: xs,
            children: [(0, Ks.jsx)(Cr, {
              title: Fs("store:characters")
            }), (0, Ks.jsx)(yr, {
              tiles: Os,
              busy: Ys,
              highlightItem: Xs,
              onOpen: Es,
              onAct: qs,
              onNeedRecipient: Ns,
              livePack: us,
              setLivePack: gs
            }), ps.length > 0 && (0, Ks.jsxs)(Ks.Fragment, {
              children: [(0, Ks.jsx)(Cr, {
                title: Fs("store:premiumItems")
              }), (0, Ks.jsx)(yr, {
                tiles: ps,
                busy: Ys,
                highlightItem: Xs,
                onOpen: Es,
                onAct: qs,
                onNeedRecipient: Ns,
                livePack: us,
                setLivePack: gs
              })]
            })]
          })]
        })]
      })
    }

    function ar(ss) {
      let {
        giftName: ds,
        onChooseRecipient: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return ds ? (0, Ks.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: fs("store:giftFor", {
          name: ds
        }),
        children: [TX.c, " ", fs("store:giftFor", {
          name: ds
        })]
      }) : (0, Ks.jsxs)("div", {
        ...(0, qs.ib)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: xs,
        children: [TX.c, " ", fs("store:chooseRecipient")]
      })
    }

    function lr(ss) {
      return (0, ts.c)(Date.now()) ? (0, Ks.jsx)(mr, {
        ...ss
      }) : (0, Ks.jsx)(or, {
        ...ss
      })
    }

    function or(ss) {
      let {
        state: ds,
        wearer: xs,
        mode: fs,
        giftName: Bs,
        busy: Gs,
        highlight: Ys,
        purchaseError: Xs,
        onBack: Es,
        onChooseRecipient: qs,
        onAct: Ns
      } = ss;
      const {
        t: ws
      } = (0, rs.I)(), Ls = Cj("gift" !== fs);
      return (0, Ks.jsx)(qr, {
        tierId: ns.o.id,
        wearer: xs,
        onBack: Es,
        recipient: "gift" === fs && (0, Ks.jsx)(ar, {
          giftName: Bs,
          onChooseRecipient: qs
        }),
        cta: (0, Ks.jsx)(jr.h, {
          state: ds,
          item: "superRank",
          price: (0, Ms.t)(Date.now()).price,
          busy: Gs,
          highlight: Ys,
          onAct: Ns,
          onNeedRecipient: qs
        }),
        afterCta: (0, Ks.jsxs)(Ks.Fragment, {
          children: [Ls && (0, Ks.jsx)("span", {
            className: "StoreTileNote",
            children: Ls.text
          }), (null === Ls || void 0 === Ls ? void 0 : Ls.manageUrl) && (0, Ks.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Ls.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: ws("payments:manageSubscription")
          }), Xs && (0, Ks.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: ws(Xs)
          })]
        })
      })
    }

    function mr(ss) {
      let {
        state: ds,
        daysLeft: xs,
        wearer: Bs,
        mode: Gs,
        giftName: Ys,
        busy: Xs,
        highlight: Es,
        purchaseError: qs,
        onBack: Ns,
        onChooseRecipient: ws,
        onAct: Ls
      } = ss;
      const {
        t: Vs
      } = (0, rs.I)(), Fs = Date.now(), is = "gift" !== Gs, Os = is && "subscribed" === ds, ps = is && !Os && "pending" !== ds && (0, rj.subscriptionsSold)(), [us, gs] = (0, fs.useState)(!0);
      return (0, Ks.jsx)(qr, {
        tierId: ns.c.id,
        wearer: Bs,
        onBack: Ns,
        recipient: !is && (0, Ks.jsx)(ar, {
          giftName: Ys,
          onChooseRecipient: ws
        }),
        cta: (0, Ks.jsxs)(Ks.Fragment, {
          children: ["recharge" === ds && xs > 0 && (0, Ks.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: wr(Vs, xs)
          }), ps && (0, Ks.jsx)(Nr.e, {
            onOfferedChange: gs
          }), is && (0, Ks.jsx)(Tj, {
            showing: !0
          }), !Os && (0, dr.c)(ns.c.id, Fs) && (0, Ks.jsx)(jr.h, {
            state: ds,
            item: "superRank",
            price: (0, Ms.t)(Fs).price,
            busy: Xs,
            highlight: Es,
            secondary: ps && us,
            onAct: Ls,
            onNeedRecipient: ws
          })]
        }),
        afterCta: qs && (0, Ks.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Vs(qs)
        })
      })
    }
    var Ir = xs(4949);
    var Qr = xs(4032);

    function kr(ss) {
      let {
        state: ds,
        view: xs,
        claiming: Bs,
        onOpen: Gs
      } = ss;
      const {
        t: Xs
      } = (0, rs.I)(), Ns = (0, fs.useRef)(null), ws = "ready" === xs.kind;
      return (0, gr.c)(Ns, ws), (0, Ks.jsxs)("div", {
        ref: Ns,
        className: Ys()("DailyDropTile", {
          DailyDropTileReady: ws
        }),
        children: [ws && (0, Ks.jsx)(Es.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Ks.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Xs("dailyDrop:name")
        }), (0, Ks.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Ks.jsx)(Qr.e, {
            className: "DailyDropTileBlock"
          }), (0, Ks.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Ks.jsx)("span", {
              children: Xs("dailyDrop:basicItems")
            }), " ", (0, Ks.jsx)("span", {
              children: Xs("dailyDrop:collected", {
                count: ds.collected.length,
                total: ds.total
              })
            })]
          })]
        }), "ready" === xs.kind && (0, Ks.jsx)(qs.l, {
          className: "DailyDropTileOpen",
          onClick: Gs,
          loading: Bs,
          children: Xs("dailyDrop:open")
        }), "waiting" === xs.kind && (0, Ks.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Xs("dailyDrop:nextIn", {
            count: xs.hours
          })
        })]
      })
    }
    var Pr = xs(3499),
      nr = xs(2665);
    const Mr = Math.PI / 180;

    function tr(ss) {
      return ss / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function hr(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const fs = (ss / (2 * Math.PI / xs) % xs + xs) % xs;
      let Bs = null,
        Gs = 1 / 0;
      for (let Ys = 0; Ys < xs; Ys++) {
        if (!ds[Ys]) continue;
        const ss = Math.abs(Ys - fs),
          Xs = Math.min(ss, xs - ss);
        Xs < Gs && (Bs = Ys, Gs = Xs)
      }
      return Bs
    }

    function Dr(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const fs = hr(ss, ds, xs);
      if (null === fs) return ss;
      const Bs = tr(fs, xs) - ss;
      return ss + Bs - 2 * Math.PI * Math.round(Bs / (2 * Math.PI))
    }
    const sE = 32;

    function jE(ss) {
      if (0 === ss.width || 0 === ss.height) return !0;
      const ds = document.createElement("canvas");
      ds.width = sE, ds.height = sE;
      const xs = ds.getContext("2d", {
        willReadFrequently: !0
      });
      if (!xs) return !0;
      xs.drawImage(ss, 0, 0, sE, sE);
      const {
        data: fs
      } = xs.getImageData(0, 0, sE, sE);
      for (let Bs = 3; Bs < fs.length; Bs += 4)
        if (fs[Bs] > 0) return !1;
      return !0
    }

    function dE(ss) {
      ss.width = 0, ss.height = 0
    }

    function xE() {
      return "hidden" === document.visibilityState
    }
    async function fE(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (xE() ? new Promise((ss => {
          const ds = () => {
            xE() || (document.removeEventListener("visibilitychange", ds), ss())
          };
          document.addEventListener("visibilitychange", ds)
        })) : Promise.resolve());
        const xs = Math.min(ds(), 1e3);
        if (xs <= 0) return null;
        const fs = await ss.captureFrame(xs);
        if (null !== fs || !xE()) return null !== fs && jE(fs) ? (dE(fs), null) : fs
      }
    }
    async function JE(ss, ds) {
      const xs = performance.now();
      let fs = 0,
        Bs = xE() ? xs : null;
      const Gs = () => {
          xE() ? Bs ??= performance.now() : null !== Bs && (fs += performance.now() - Bs, Bs = null)
        },
        Ys = () => {
          const ss = performance.now();
          return 3e3 - (ss - xs - fs - (null === Bs ? 0 : ss - Bs))
        };
      document.addEventListener("visibilitychange", Gs);
      try {
        let xs = await fE(ss);
        for (; null === xs && ds() && Ys() > 0;) xs = await fE(ss, Ys);
        return xs
      } finally {
        document.removeEventListener("visibilitychange", Gs)
      }
    }

    function BE(ss) {
      let {
        cosmetics: ds
      } = ss;
      return (0, Ks.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Ks.jsx)(PX.e, {
          cosmetics: ds
        })
      })
    }

    function GE(ss) {
      let {
        worn: ds,
        pj: xs,
        uj: Bs,
        prompting: Gs,
        className: Es
      } = ss;
      const {
        t: qs
      } = (0, rs.I)(), Ns = (0, fs.useRef)(null), [ws, Ls] = (0, fs.useState)(null), [Vs, Fs] = (0, fs.useState)(!1), [is, Os] = (0, fs.useState)(!1), ps = (0, fs.useRef)([]), us = (0, fs.useRef)(null), gs = (0, fs.useRef)(0), es = (0, fs.useRef)(null), Rs = (0, fs.useRef)(!0), Ss = (0, fs.useCallback)((() => {
        const ss = us.current,
          ds = ps.current,
          xs = hr(gs.current, ds),
          fs = null === xs ? null : ds[xs],
          Bs = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
        ss && fs && Bs && (ss.width === fs.width && ss.height === fs.height || (ss.width = fs.width, ss.height = fs.height), Bs.clearRect(0, 0, ss.width, ss.height), Bs.drawImage(fs, 0, 0))
      }), []);
      async function bs(ss, ds) {
        const xs = performance.now(),
          fs = () => Ns.current === ss;
        let Bs = 0;
        for (const Gs of function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const ds = [],
              xs = new Set;
            for (let fs = ss / 2; fs >= 1 && Number.isInteger(fs); fs /= 2)
              for (let Bs = 0; Bs < ss; Bs += fs) xs.has(Bs) || (xs.add(Bs), ds.push(Bs));
            for (let fs = 0; fs < ss; fs++) xs.has(fs) || ds.push(fs);
            return ds
          }()) {
          if (!fs()) break;
          ss.turnCamera(tr(Gs));
          const xs = 0 === Gs ? await JE(ds, fs) : await fE(ds);
          if (!fs()) {
            null !== xs && dE(xs);
            break
          }
          if (null !== xs) ps.current[Gs] = xs, Bs++, 0 === Gs && Ls("stills");
          else if (0 === Gs) break
        }
        Bs > 0 && console.info(`Lucky Skin Block's Before: ${Bs} stills in ${Math.round(performance.now()-xs)} ms`)
      }

      function cs(ss) {
        var ds, xs;
        (null === (ds = es.current) || void 0 === ds ? void 0 : ds.pointerId) === ss.pointerId && (es.current = null, Rs.current || (gs.current = Dr(gs.current, ps.current), Ss(), null === (xs = Ns.current) || void 0 === xs || xs.turnCamera(gs.current)))
      }(0, fs.useEffect)((() => {
        "stills" === ws && Ss()
      }), [ws, Ss]), (0, fs.useEffect)((() => () => {
        for (const ss of ps.current) ss && dE(ss);
        ps.current = []
      }), []);
      const Hs = Gs && !is,
        vs = Hs ? {
          onPointerDown: ss => {
            null === es.current && (ss.currentTarget.setPointerCapture(ss.pointerId), es.current = {
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startTurn: gs.current
            })
          },
          onPointerMove: ss => {
            const ds = es.current;
            var xs;
            null !== ds && ds.pointerId === ss.pointerId && (gs.current = ds.startTurn - (ss.clientX - ds.startX) * Mr, Ss(), Rs.current || null === (xs = Ns.current) || void 0 === xs || xs.turnCamera(gs.current))
          },
          onPointerUp: cs,
          onPointerCancel: cs
        } : {};
      return (0, Ks.jsxs)("div", {
        className: Ys()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Hs
        }, Es),
        children: [(0, Ks.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Ks.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...vs,
            children: ["stills" === ws && (0, Ks.jsx)("canvas", {
              ref: us,
              className: "DailyDropRevealBeforeStill"
            }), "head" === ws && (0, Ks.jsx)(BE, {
              cosmetics: ds
            }), null === ws && (0, Ks.jsx)(Ws.d, {})]
          }), (0, Ks.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: qs("dailyDrop:before")
          })]
        }), (0, Ks.jsx)(Xs.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Ks.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Ks.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Ks.jsx)("div", {
              className: Ys()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Vs
              }),
              children: (0, Ks.jsx)(fs.Suspense, {
                fallback: null,
                children: (0, Ks.jsx)(Sr.d, {
                  onNoWebGl: () => {
                    Ls("head"), Os(!0)
                  },
                  ref: Ns,
                  onReady: () => {
                    var ss, xs;
                    null === (ss = Ns.current) || void 0 === ss || ss.resetCamera(), null === (xs = Ns.current) || void 0 === xs || xs.setAllCosmetics(ds)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ss = Ns.current;
                        if (!ss) return;
                        const ds = ss.getDevTools();
                        try {
                          ds && await bs(ss, ds)
                        } catch (Gs) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Gs)
                        } finally {
                          Rs.current = !1
                        }
                        if (Ns.current !== ss) return;
                        ps.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Wd.s)("daily_drop.before_head", "no_front_still"), Ls("head")), null === es.current && (gs.current = Dr(gs.current, ps.current)), ss.turnCamera(gs.current), Ss(), ss.updateCosmetic(xs, Bs);
                        const fs = new Promise((ss => {
                          setTimeout(ss, 1e4)
                        }));
                        await Promise.race([ss.ensureReadyForCapture(xs), fs]).catch((ss => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ss)
                        })), Ns.current === ss && Fs(!0)
                      }()
                    }))
                  }
                })
              })
            }), is && (fG.P.includes(xs) ? (0, Ks.jsx)(BE, {
              cosmetics: {
                ...ds,
                [xs]: Bs
              }
            }) : (0, Ks.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,Pr.l)(xs,Bs).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !Vs && !is && (0, Ks.jsx)(Ws.d, {}), (0, Ks.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...vs
            })]
          }), (0, Ks.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: qs("dailyDrop:after")
          })]
        })]
      })
    }
    const YE = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      XE = {
        opening: 900,
        shrinking: 700
      };

    function rE(ss) {
      let {
        drop: ds,
        onClose: xs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), {
        userContext: Gs
      } = (0, Os.d)(), {
        state: Es,
        view: Ns
      } = (0, Wd.z)(), [ws, Ls] = (0, fs.useState)("closed"), [Vs] = (0, fs.useState)((() => ({
        ...Gs.getPlayerCosmetics()
      }))), [Fs] = (0, fs.useState)((() => (0, Wd.g)(ds, Vs))), [is, ps] = (0, fs.useState)(!1), [us, gs] = (0, fs.useState)(!1), [es] = (0, fs.useState)((() => null === Es ? Promise.resolve(null) : Td(Es))), [Rs, Ss] = (0, fs.useState)(null), bs = (0, Rd.c)(), {
        gameState: Ws
      } = (0, Hs.o)(["gameState"]);
      async function cs() {
        const ss = await es;
        bs.current && (null === ss ? (xs(), async function(ss) {
          let ds = null;
          try {
            const xs = await Ud();
            null === ss || ss.remindersOn || null !== vd.i.getItem(xs) || (ds = xs)
          } catch (fs) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", fs)
          }
          if (null === ds) return void await (0, cd.l)("dailyDrop");
          const xs = ds;
          await (0, cd.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              vd.i.setItem(xs, !0), Zd(null)
            }
          })
        }(Es)) : ((0, cd.e)(), Ss(ss), Ls("remind")))
      }

      function vs(ss) {
        null !== Rs && function(ss, ds) {
          vd.i.setItem(ss.askedKey, !0), (0, ed.j)(), (0, Wd.s)("daily_drop.remind", ds ? "yes" : "no"), ds && Zd(ss.requester)
        }(Rs, ss), xs()
      }(0, fs.useEffect)((() => {
        (0, Wd.s)("daily_drop.reveal_step", ws)
      }), [ws]), (0, fs.useEffect)((() => {
        const ss = XE[ws];
        if (void 0 === ss) return;
        const ds = setTimeout((() => {
          Ls(YE[ws])
        }), ss);
        return () => {
          clearTimeout(ds)
        }
      }), [ws]);
      const Us = Bs(`dailyDrop:kind_${Fs.pj}`),
        Ts = Es && Bs("dailyDrop:collected", {
          count: Es.collected.length,
          total: Es.total
        }),
        ys = "revealed" === ws || "shrinking" === ws,
        Zs = "equip" !== ws && "remind" !== ws;
      return (0, Ks.jsx)(RB.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === ws ? () => {
          vs(!1)
        } : xs,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Ks.jsxs)("div", {
          className: Ys()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === ws,
            DailyDropRevealShrinking: "shrinking" === ws,
            DailyDropRevealFiguresShown: "shrinking" === ws || "equip" === ws || "remind" === ws
          }),
          children: [(0, Ks.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Ks.jsx)(GE, {
              className: "DailyDropRevealStageFigures",
              worn: Vs,
              pj: Fs.pj,
              uj: Fs.uj,
              prompting: !Zs
            }), ("closed" === ws || "opening" === ws) && (0, Ks.jsx)(Qr.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === ws
            }), ys && (0, Ks.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Ks.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Pr.l)(Fs.pj,Fs.uj).previewTex}.png`,
                alt: Us,
                draggable: !1
              })
            })]
          }), Zs && (0, Ks.jsxs)(Ks.Fragment, {
            children: [(0, Ks.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Ks.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: ys ? Us : Bs("dailyDrop:name")
              }), "closed" === ws && (0, Ks.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Bs("dailyDrop:tapToOpen")
              }), "revealed" === ws && (0, Ks.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Bs("dailyDrop:tapToContinue")
              })]
            }), (0, Ks.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Bs("closed" === ws ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Ls(YE[ws])
              }
            })]
          }), "equip" === ws && (0, Ks.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ks.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Us
            }), (0, Ks.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Bs("dailyDrop:equipQuestion")
            }), (0, Ks.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ks.jsx)(qs.e, {
                className: "DailyDropRevealButton",
                disabled: is,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Wd.s)("daily_drop.not_now", ds), cs()
                },
                children: Bs("dailyDrop:notNow")
              }), (0, Ks.jsx)(qs.e, {
                className: "DailyDropRevealButton",
                loading: is,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Wd.s)("daily_drop.equip", ds), ps(!0), gs(!1);
                    try {
                      await (0, Wd.c)(Gs, Fs.pj, Fs.uj)
                    } catch (ss) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ss), ps(!1), void gs(!0)
                    }
                    await cs()
                  }()
                },
                children: Bs("dailyDrop:equip")
              })]
            }), us && (0, Ks.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Bs("dailyDrop:equipFailed")
            }), !(0, Hs.f)(Ws) && (0, Ks.jsxs)(nr.b, {
              disabled: is,
              onClick: () => {
                var ss;
                (0, Wd.s)("daily_drop.customise", ds), ss = Fs.pj, td.k.EE(FB, ss), Hs.c.set({
                  openEverythingMenuName: nj.u.CUSTOMISATION
                }), xs()
              },
              children: [Bs("dailyDrop:customise"), " ", (0, Ks.jsx)(Xs.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Ts && (0, Ks.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Ts, "waiting" === (null === Ns || void 0 === Ns ? void 0 : Ns.kind) && ` \xb7 ${Bs("dailyDrop:nextInInline",{count:Ns.hours})}`]
            })]
          }), "remind" === ws && (0, Ks.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Ks.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Bs("dailyDrop:remindTitle")
            }), (0, Ks.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Bs("dailyDrop:remindSubtitle")
            }), (0, Ks.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Ks.jsx)(qs.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  vs(!1)
                },
                children: Bs("dailyDrop:remindNo")
              }), (0, Ks.jsx)(qs.l, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  vs(!0)
                },
                children: Bs("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function EE(ss, ds) {
      const {
        t: xs
      } = (0, rs.I)(), Bs = function(ss, ds) {
        const {
          state: xs,
          view: Bs
        } = (0, Wd.z)(), [Gs, Ys] = (0, fs.useState)(!1), [Xs, rs] = (0, fs.useState)(!1), [Es, qs] = (0, fs.useState)(null), Ns = (0, fs.useRef)(null), Ks = (0, fs.useRef)(!1), ws = ds && "ready" === (null === Bs || void 0 === Bs ? void 0 : Bs.kind);
        (0, fs.useEffect)((() => {
          ss ? ws && !Ks.current && (Ks.current = !0, (0, Wd.s)("daily_drop.shown", "tile")) : Ks.current = !1
        }), [ss, ws]), (0, fs.useEffect)((() => {
          ss || (is(), rs(!1))
        }), [ss]);
        const Ls = ss && null === Es && !(0, Wd.p)(Bs);
        (0, fs.useEffect)((() => {
          Ls && Hs.c.set({
            openEverythingMenuName: nj.u.CUSTOMISATION
          })
        }), [Ls]);
        const Vs = (0, fs.useRef)(!1),
          Fs = (0, fs.useRef)(ss);

        function is() {
          null !== Ns.current && (Ns.current = null, qs(null))
        }
        return Fs.current = ss, {
          state: xs,
          view: Bs,
          claiming: Gs,
          claimFailed: Xs,
          reveal: Es,
          open: async function() {
            if (!Vs.current) {
              Vs.current = !0, Ys(!0), rs(!1);
              try {
                const {
                  state: ss,
                  drop: ds
                } = await (0, Wd.b)();
                if (null === ss || null === ds) return;
                if (!Fs.current) return;
                (0, Wd.s)("daily_drop.open", ds), Ns.current = {
                  state: ss,
                  drop: ds
                }, qs(Ns.current)
              } catch (ss) {
                console.error("Failed to claim the Lucky Skin Block", ss), Fs.current && rs(!0)
              } finally {
                Vs.current = !1, Ys(!1)
              }
            }
          },
          closeReveal: is
        }
      }(ss, ds);
      return {
        shown: (0, Wd.p)(Bs.view) || null !== Bs.reveal,
        tile: Bs.state && Bs.view && (0, Ks.jsx)(kr, {
          state: Bs.state,
          view: Bs.view,
          claiming: Bs.claiming,
          onOpen: Bs.open
        }),
        claimFailed: Bs.claimFailed && (0, Ks.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: xs("dailyDrop:claimFailed")
        }),
        reveal: Bs.reveal && (0, Ks.jsx)(rE, {
          drop: Bs.reveal.drop,
          onClose: Bs.closeReveal
        })
      }
    }

    function qE(ss) {
      let {
        show: ds
      } = ss;
      const xs = EE(ds, ds);
      return (0, yj.G)(ds && xs.shown, (0, yj.H)(), (ss => {
        (0, Wd.s)("daily_drop.store_only_open", ss)
      })), ds && xs.shown ? (0, Ks.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [xs.claimFailed, xs.tile && (0, Ks.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: xs.tile
        }), xs.reveal]
      }) : null
    }
    var NE = xs(4044),
      KE = xs(4829),
      wE = xs(36762),
      LE = xs(36769);

    function VE(ss) {
      let {
        view: ds,
        highlight: xs,
        scrollSignal: Bs,
        onScrolledIntoView: Gs
      } = ss;
      const {
        t: Ys
      } = (0, rs.I)(), {
        purchaseUnderWay: Xs,
        notice: Es,
        needsLogin: qs,
        buyPack: Ns
      } = (0, LE.e)("banner");
      (0, NE.T)(ds.arm, "banner");
      const ws = (0, fs.useRef)(null);
      return (0, fs.useEffect)((() => {
        var ss;
        Bs > 0 && (null === (ss = ws.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }), Gs())
      }), [Bs]), (0, Ks.jsxs)("div", {
        ref: ws,
        className: "NewPlayerDealBanner",
        children: [(0, Ks.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Ks.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Ys("newPlayerDeal:title")
          }), (0, Ks.jsx)(wE.e, {
            endsAt: ds.endsAt
          })]
        }), (0, Ks.jsx)(wE.g, {
          view: ds,
          needsLogin: qs,
          busy: Xs,
          highlight: xs,
          onBuy: ss => {
            Ns(ds, ss)
          }
        }), (0, Ks.jsx)(KE.h, {
          notice: Es,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    xs(36765);
    var FE = xs(3808),
      iE = xs(4050);

    function OE(ss) {
      let {
        wallet: ds,
        close: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return (0, Ks.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Ks.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Ks.jsx)("span", {
            children: fs("newPlayerDeal:giftable")
          }), (0, Ks.jsx)(FE.c, {
            amount: (0, xj.getGiftableBalance)(ds)
          }), (0, Ks.jsx)("span", {
            children: fs("newPlayerDeal:ungiftable")
          }), (0, Ks.jsx)(FE.c, {
            amount: ds.ungiftable
          })]
        }), (0, Ks.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: fs("newPlayerDeal:ungiftableWhy")
        }), (0, Ks.jsx)(qs.l, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: xs,
          children: fs("general:ok")
        })]
      })
    }

    function pE(ss) {
      dj.NotificationProvider.showCustomPopup({
        body: ds => (0, Ks.jsx)(OE, {
          wallet: ss,
          close: ds
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const uE = {
      kind: "board"
    };
    let gE = !1;

    function eE(ss) {
      return "found" === ss.status || "error" === ss.status && "store:giftRecipientLookupFailed" === ss.error ? ss.name : null
    }(0, yj.x)(Sj.prefetchBillingOfferings);
    const RE = (0, fs.memo)((function(ss) {
      var ds;
      let {
        show: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), {
        userContext: Xs
      } = (0, Os.d)(), Es = (0, rj.usePurchasesAllowed)(), qs = Xs !== Zs.NULL_USER_CONTEXT, Ns = AX(Xs, Bs), [ws, Ls] = (0, us.b)(), {
        page: Vs,
        urlMode: Fs,
        goTo: is
      } = (0, zX.g)(), ps = function(ss) {
        return "superRank" === ss.kind ? "superRank" : "pack" === ss.kind ? ss.pack : null
      }(Vs), {
        openEverythingMenuName: gs,
        gameState: es
      } = (0, Hs.o)(["openEverythingMenuName", "gameState"]), Rs = null !== gs, Ss = "landingPage" === es;
      ! function(ss, ds) {
        const [Bs] = (0, fs.useState)(oX.m), [Gs, Ys] = (0, fs.useState)(!1);
        Bs && ds && !Gs && Ys(!0);
        const Xs = (0, pf.s)(),
          rs = Bs && Gs && ss && !Xs;
        (0, fs.useEffect)((() => {
          if (!rs) return;
          let ss = null,
            ds = null,
            fs = null;
          const Bs = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Kj.getBillingClient)().purchaseUnderWay,
            Gs = () => {
              var xs;
              null === (xs = fs) || void 0 === xs || xs(), fs = null, null !== ss && (clearTimeout(ss), ss = null), null !== ds && (clearTimeout(ds), ds = null)
            },
            Ys = () => {
              (0, aX.p)(!1), (0, aX.o)(!1), Gs(), ss = setTimeout((() => {
                ss = null, fs = (0, lX.d)((() => {
                  fs = null, Bs() ? Ys() : ((0, aX.p)(!0), ds = setTimeout((() => {
                    ds = null, fs = (0, lX.d)((() => {
                      fs = null, Bs() ? Ys() : (0, aX.o)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => xs(6112))).then((ss => {
                    ss.startBackgroundGameSetup()
                  }), (ss => {
                    console.warn("Background game setup: its chunk failed to load", ss)
                  })))
                }))
              }), 2e3)
            };
          for (const xs of mX) window.addEventListener(xs, Ys, {
            capture: !0,
            passive: !0
          });
          return Ys(), () => {
            for (const ss of mX) window.removeEventListener(ss, Ys, {
              capture: !0
            });
            Gs(), (0, aX.p)(!1), (0, aX.o)(!1)
          }
        }), [rs])
      }(Bs && Rs && Ss, "pack" === Vs.kind), (0, Xj.l)(Bs), (0, fs.useEffect)((() => {
        Rs && (0, Sj.prefetchBillingOfferings)()
      }), [Rs]), (0, fs.useEffect)((() => {
        Rs && !Bs && Ss && (0, IX.v)()
      }), [Rs, Bs, Ss]);
      const [bs, Ws] = (0, fs.useState)(0), [cs, vs] = (0, fs.useState)(null), [Us, Ts] = (0, fs.useState)(null), [ys, Cs] = (0, fs.useState)(null), [As, zs] = (0, fs.useState)(null), [ls, os] = (0, fs.useState)(0), ms = (0, fs.useRef)(null), Is = (0, fs.useRef)(null), Qs = (0, fs.useRef)(null), ks = (0, fs.useRef)(null), Ps = (0, fs.useRef)(!1), ns = (0, yj.H)(), ts = (0, fs.useRef)(0);

      function hs() {
        Ws((ss => ss + 1))
      }(0, fs.useEffect)((() => {
        if (Bs) {
          if (gE = !0, (0, yj.o)(), ns && ns.seq !== ts.current) {
            var ss;
            ts.current = ns.seq, "loginResume" !== ns.source && (0, yj.C)();
            const ds = (0, yj.d)(ns);
            Fs || is(ds), zs(null !== (ss = ns.highlight) && void 0 !== ss ? ss : null);
            const xs = "newPlayerDeal" === ns.source || "loginResume" === ns.source && void 0 !== ns.highlight && (0, NE.e)(Xs).includes(ns.highlight);
            os((ss => xs ? ss + 1 : 0)), Ts(null), "gift" === ns.mode && ns.giftRecipientName ? Ns.choose(ns.giftRecipientName, "prefilled") : Ns.clear(), "gift" !== ns.mode || ns.giftRecipientName || hs()
          }
        } else os(0)
      }), [Bs, ns]), (0, yj.G)(Bs, ns, (ss => {
        (0, aj.reportAnalyticsClick)({
          id: "store.open",
          value: ss
        })
      }));
      const Ds = (0, NE.Q)(),
        sj = null !== As && null === Ds && null === (0, NE.i)((0, NE.c)(Xs)) && (0, NE.e)(Xs).includes(As);
      (0, fs.useEffect)((() => {
        if (!As) return;
        const ss = setTimeout((() => {
          zs(null)
        }), sj ? 15e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [As, sj]), (0, fs.useLayoutEffect)((() => {
        const ss = ms.current;
        if (!Bs || !ss) return Qs.current = null, void(ks.current = null);
        var ds;
        if (ps) Qs.current = ps, null === (ds = ss.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === ds || ds.focus();
        else if (Qs.current) {
          const ds = ks.current;
          null !== ds && (ss.scrollTop = ds);
          const xs = ss.querySelector(`[data-store-item="${Qs.current}"]`);
          if (xs) {
            const fs = xs.getBoundingClientRect(),
              Bs = ss.getBoundingClientRect();
            xs.focus({
              preventScroll: null !== ds && fs.bottom > Bs.top && fs.top < Bs.bottom
            })
          }
          Qs.current = null
        }
      }), [ps, Bs]), (0, fs.useEffect)((() => {
        Ts(null)
      }), [Ns.query, ps]), (0, fs.useEffect)((() => {
        if (!ys) return;
        const ss = setTimeout((() => {
          Cs(null)
        }), 8e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ys]);
      const jj = Xs.superRankInfo,
        dj = Xs.getOwnedCosmeticPacks(),
        fj = (0, TX.k)(Ns.query),
        Jj = (0, TX.e)({
          mode: fj,
          playerKnown: qs,
          superRankInfo: jj,
          soldTierId: (0, Ms.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: dj,
          packs: SX.m,
          recipient: Ns.recipient
        }),
        Bj = Xs.isLoggedIn();
      (0, fs.useEffect)((() => {
        if (!Bj || !Bs) return;
        const ss = (0, NE.e)(Xs),
          ds = (0, yj.C)((ds => !0 !== ds.newPlayerDeal && !ss.includes(ds.item))),
          xs = ds && (0, TX.j)(ds, SX.m);
        ds && xs && ((0, aj.reportAnalyticsClick)({
          id: "store.login_resume",
          value: ds.item
        }), (0, yj.q)(xs))
      }), [Bj, Bs]);
      const Gj = Bs && "gift" === fj,
        Yj = (0, fs.useRef)(Gj);
      Yj.current = Gj;
      const Ej = "none" !== Ns.recipient.status,
        qj = (0, fs.useRef)(!1);
      (0, fs.useEffect)((() => {
        Gj ? Ej && !qj.current && (qj.current = !0, async function(ss) {
          var ds;
          if ("gift" === (null === (ds = (0, iE.k)()) || void 0 === ds ? void 0 : ds.show)) return void pE(iE.b);
          const xs = await (0, xj.getPremiumCurrencyWallet)();
          null !== xs && xs.ungiftable > 0 && ss() && pE(xs)
        }((() => Yj.current))) : qj.current = !1
      }), [Gj, Ej]);
      const Nj = (0, TX.m)({
        superRankDaysLeft: Jj.superRankDaysLeft,
        openedThisSession: gE || Bs,
        seenNewItems: (0, yj.k)()
      });
      (0, fs.useEffect)((() => {
        (0, yj.A)(Nj)
      }), [Nj]);
      const wj = "self" === fj,
        Lj = EE(Bs, Bs && wj && "board" === Vs.kind);
      if (!Bs || !Es) return null;
      const Vj = Ls > ws && ws <= 700,
        Fj = !Vj && Ls <= 420,
        ij = "gift" === fj ? eE(Ns.recipient) : null,
        Oj = null !== cs,
        pj = "gift" === fj ? {
          name: ij,
          cosmetics: Ns.recipientCosmetics,
          gift: !0
        } : {
          name: qs && Xs.getPlayerName() || null,
          cosmetics: Xs.getPlayerCosmetics(),
          gift: !1
        };

      function uj(ss, ds) {
        (0, aj.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${ds?"gift":"self"}:${ss}`
        }), ds && (Ns.recordGift(ds.name, ss), gj(ds))
      }

      function gj(ss) {
        ! function(ss) {
          try {
            vd.i.setItem(yX, (0, TX.y)(CX(), ss))
          } catch {}
        }({
          name: ss.name,
          cosmetics: ss.cosmetics
        }), is(uE), Cs((ds => {
          var xs;
          return {
            name: ss.name,
            seq: (null !== (xs = null === ds || void 0 === ds ? void 0 : ds.seq) && void 0 !== xs ? xs : 0) + 1
          }
        }))
      }
      async function ej(ss) {
        var ds, xs;
        if (Ps.current) return;
        Ts(null), zs(null);
        const fs = "gift" === fj ? {
          name: eE(Ns.recipient),
          cosmetics: Ns.recipientCosmetics
        } : null;
        if (fs && !fs.name) return void hs();
        const Bs = "superRank" === ss ? (0, Ms.t)(Date.now()).id : (0, bX.e)(ss),
          Gs = (0, yj.j)();
        Ps.current = !0;
        const Ys = await (0, vX.d)(Bs, null !== (ds = null === fs || void 0 === fs ? void 0 : fs.name) && void 0 !== ds ? ds : null, as.e, Gs);
        if (Ps.current = !1, !Ys) return;
        vs(ss);
        const Xs = await xj.premiumCurrencyWalletStore.purchase(Bs, null !== (xs = null === fs || void 0 === fs ? void 0 : fs.name) && void 0 !== xs ? xs : null, Ys, Gs);
        if (vs(null), Xs) return Xs === WX.d.rankTierNotSold && (0, Xj.e)(Bs), void Ts(Xs);
        uj(ss, fs), fs ? (0, UX.f)(Bs, Ys, fs.name) : (0, Ir.e)(Bs)
      }
      const Rj = Ys()("Store", {
        StoreGift: "gift" === fj,
        StorePortrait: Vj,
        StoreCompact: Fj
      });
      if ("pack" === Vs.kind) {
        const ss = Vs.pack,
          ds = Jj.packs.find((ds => ds.pack === ss)),
          xs = "error" === Ns.recipient.status ? Ns.recipient.error : null,
          fs = null !== Us && void 0 !== Us ? Us : xs;
        return (0, Ks.jsx)("div", {
          ref: ms,
          className: "CosmeticShopContainer",
          children: (0, Ks.jsx)(HX.f, {
            pack: ss,
            onBack: () => {
              is(uE)
            },
            onPurchased: () => {
              uj(ss, null)
            },
            giftCta: ds && (0, Ks.jsx)(jr.h, {
              state: "gift" === fj ? ds.state : "needsRecipient",
              item: ss,
              price: (bj = ss, "superRank" === bj ? (0, Ms.t)(Date.now()).price : (0, bX.g)(bj)),
              busy: Oj,
              onAct: () => {
                ej(ss)
              },
              onNeedRecipient: () => {
                Is.current ? Is.current.focus() : (is(uE), hs())
              },
              highlight: As === ss
            }),
            giftNote: fs && Gs(fs),
            recipientInput: (0, Ks.jsx)(MX, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Gs("socialBar:enterPlayerName"),
              giftRecipient: Ns,
              inputRef: Is,
              text: Ns.query
            }),
            onBuyForYourself: Ns.clear,
            ownedPacks: dj,
            startAsGift: "gift" === fj,
            highlightCta: As === ss
          }, ss)
        })
      }
      var bj;
      return "superRank" === Vs.kind && null !== Jj.superRank ? (0, Ks.jsx)("div", {
        ref: ms,
        className: Ys()(Rj, "StoreDetailView"),
        children: (0, Ks.jsx)(lr, {
          state: Jj.superRank.state,
          daysLeft: Jj.superRankDaysLeft,
          wearer: pj,
          mode: fj,
          giftName: ij,
          busy: Oj,
          highlight: "superRank" === As,
          purchaseError: Us,
          onBack: () => {
            is(uE)
          },
          onChooseRecipient: () => {
            is(uE), hs()
          },
          onAct: () => {
            ej("superRank")
          }
        })
      }) : (0, Ks.jsxs)("div", {
        ref: ms,
        className: Rj,
        onScroll: ss => {
          ks.current = ss.currentTarget.scrollTop
        },
        children: [(0, Ks.jsx)("div", {
          className: "StoreTopRow",
          children: (0, Ks.jsx)(sr, {
            selfName: qs ? Xs.getPlayerName() : "",
            giftRecipient: Ns,
            suggestionsVersion: null !== (ds = null === ys || void 0 === ys ? void 0 : ys.seq) && void 0 !== ds ? ds : 0,
            pulseSignal: bs,
            disabled: Oj || !qs
          })
        }), ys && (0, Ks.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Cs(null)
          },
          children: [(0, Ks.jsx)(cX.b, {
            showSignal: ys.seq
          }), TX.c, " ", Gs("store:giftSent", {
            name: ys.name
          })]
        }, ys.seq), !ys && Us && (0, Ks.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Gs(Us)
        }), wj && Lj.claimFailed, (0, Ks.jsx)(zr, {
          layout: Jj,
          mountAtOnce: null !== Qs.current,
          bundleGift: "gift" === fj ? {
            recipientName: ij,
            lookingUp: "pending" === Ns.recipient.status,
            busy: Oj,
            onNeedRecipient: hs,
            onSent: ss => {
              (0, aj.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), gj({
                name: ss,
                cosmetics: Ns.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, TX.q)(jj),
          busy: Oj,
          highlightItem: As,
          onOpen: function(ss) {
            (0, aj.reportAnalyticsClick)({
              id: "store.item_open",
              value: ss
            }), is((0, yj.h)(ss))
          },
          onAct: ej,
          onNeedRecipient: hs,
          dailyDropTile: wj && Lj.tile,
          rankWearer: pj,
          dealBanner: "self" === fj && null !== Ds && (0, Ks.jsx)(VE, {
            view: Ds,
            highlight: As,
            scrollSignal: ls,
            onScrolledIntoView: () => {
              os(0)
            }
          })
        }), Lj.reveal]
      })
    }));
    var SE = xs(4088),
      bE = xs(10893),
      WE = xs(10728),
      cE = xs(4449),
      HE = xs(4077),
      vE = xs(1646),
      UE = xs(4172),
      TE = xs(4186),
      yE = xs(4191),
      ZE = xs(4197),
      CE = xs(4251),
      AE = xs(4242),
      zE = xs(3727),
      aE = xs(3815),
      lE = xs(3751),
      oE = xs(2432),
      mE = xs(4212),
      IE = xs(5009),
      QE = xs(3817),
      kE = xs(1249);

    function PE(ss) {
      let {
        show: ds
      } = ss;
      return ds ? (0, Ks.jsx)(nE, {}) : null
    }

    function nE() {
      const {
        t: ss
      } = (0, rs.I)(), {
        followsLeader: ds
      } = (0, HE.h)(), {
        loading: xs,
        friends: Bs,
        requests: Gs,
        invites: Es,
        sameNetwork: Ns
      } = (0, uj.l)(), {
        userContext: ws
      } = (0, Os.d)(), {
        hideSocialLocationFrom: Ls
      } = (0, Hs.o)(["hideSocialLocationFrom"]), Vs = kE.f && (0, Aj.r)(Ls), [Fs, is] = (0, fs.useState)(QE.m);
      (0, fs.useEffect)((() => {
        (0, QE.c)()
      }), []);
      const ps = Gs.map((ss => ss.name)),
        {
          state: us,
          recentRequesters: gs
        } = (0, AE.p)(),
        es = new Map([...("loaded" === us.status ? us.recentPlayers : []).map((ss => [ss.preview.name, ss])), ...gs.map((ss => [ss.name, ss]))]);
      return (0, Ks.jsx)("div", {
        className: "SocialMenu",
        children: (0, Ks.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Ks.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Ks.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Ks.jsx)(ZE.e, {
                label: ss("socialBar:addFriend")
              }), (0, Ks.jsx)(IE.c, {
                analyticsValue: "social_menu"
              }), (0, Ks.jsx)(mE.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Es.length > 0 && (0, Ks.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Ks.jsx)(ZE.e, {
                label: ss("socialBar:invites"),
                meta: Es.length
              }), Es.map((ds => (0, Ks.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Ks.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Ks.jsx)(zE.e, {
                    invite: ds
                  })
                }), (0, Ks.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Ks.jsx)(zE.g, {
                    invite: ds
                  })
                }), (0, Ks.jsx)(qs.l, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, aE.d)(ds)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${ds.destination.kind}`
                  },
                  children: ss("general:join")
                }), (0, Ks.jsx)(vE.e, {
                  tooltipInner: (0, Ks.jsx)(Ks.Fragment, {
                    children: ss("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Ks.jsx)(qs.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === Fs || void 0 === Fs ? void 0 : Fs.kind) && Fs.inviteId === ds.id,
                    onClick: () => {
                      uj.b.declineInvite(ds.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${ds.destination.kind}`
                    },
                    children: (0, Ks.jsx)(Xs.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, ds.id)))]
            }), (0, Ks.jsxs)("div", {
              className: Ys()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !xs && 0 === Gs.length
              }),
              children: [(0, Ks.jsx)(ZE.e, {
                label: (0, Ks.jsxs)(Ks.Fragment, {
                  children: [(0, Ks.jsx)(Xs.e, {
                    name: oE.f
                  }), " ", ss("socialBar:requests")]
                }),
                meta: (0, Ks.jsxs)(Ks.Fragment, {
                  children: [Gs.length, Gs.length === Aj.s && (0, Ks.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), xs && (0, Ks.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Ks.jsx)(Ws.d, {})
              }), !xs && 0 === Gs.length && (0, Ks.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriendRequests")
              }), !xs && Gs.length > 0 && (0, Ks.jsx)("div", {
                className: "PlayerRows",
                children: (0, Ks.jsx)(pG.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Gs],
                  children: Gs.map(((ds, xs) => {
                    const fs = es.get(ds.name);
                    return (0, Ks.jsxs)(TE.e, {
                      playerSocialPreview: ds,
                      zIndex: Gs.length - xs,
                      padDefaultFocus: (0, QE.i)(Fs, ds.name, xs),
                      status: fs && (0, Ks.jsx)(CE.c, {
                        gameNameWithVariation: fs.gameNameWithVariation,
                        isPrivateLobby: fs.isPrivateLobby
                      }),
                      children: [(0, Ks.jsx)(vE.e, {
                        tooltipInner: (0, Ks.jsx)(Ks.Fragment, {
                          children: ss("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Ks.jsx)(qs.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            is((0, QE.g)(ps, xs)), (0, lE.g)(ds.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Ks.jsx)(Xs.e, {
                            name: "check"
                          })
                        })
                      }), (0, Ks.jsx)(vE.e, {
                        tooltipInner: (0, Ks.jsx)(Ks.Fragment, {
                          children: ss("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Ks.jsx)(qs.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            is((0, QE.g)(ps, xs)), (0, lE.g)(ds.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Ks.jsx)(Xs.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${ds.name}_${ds.isError}`)
                  }))
                })
              })]
            }), (0, Ks.jsx)(CE.f, {})]
          }), (0, Ks.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Ks.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Ks.jsx)(ZE.e, {
                label: ss("socialBar:party")
              }), (0, Ks.jsx)(UE.d, {})]
            }), kE.f && !xs && Ns.length > 0 && (0, Ks.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Ks.jsx)(ZE.e, {
                label: (0, Ks.jsxs)(Ks.Fragment, {
                  children: [(0, Ks.jsx)(Xs.e, {
                    name: "wifi"
                  }), " ", ss("socialBar:sameNetwork")]
                }),
                meta: Ns.length
              }), (0, Ks.jsx)(yE.e, {
                players: Ns,
                friends: Bs,
                followsLeader: ds
              })]
            }), (0, Ks.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Vs && (0, Ks.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, Ks.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, Ks.jsx)(Xs.e, {
                    name: "info-circle"
                  })
                }), (0, Ks.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ss("socialBar:locationIsHidden")
                })]
              }), (0, Ks.jsx)(ZE.e, {
                label: (0, Ks.jsxs)(Ks.Fragment, {
                  children: [(0, Ks.jsx)(Xs.e, {
                    name: oE.d
                  }), " ", ss("socialBar:friends")]
                }),
                meta: (0, Ks.jsxs)(Ks.Fragment, {
                  children: [Bs.length, Bs.length >= (0, Aj.e)(ws.getPlayerRanks()) && (0, Ks.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), xs && (0, Ks.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Ks.jsx)(Ws.d, {})
              }), !xs && 0 === Bs.length && (0, Ks.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriends")
              }), !xs && Bs.length > 0 && (0, Ks.jsx)("div", {
                className: "PlayerRows",
                children: (0, Ks.jsx)(pG.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Bs],
                  children: Bs.map(((ss, xs) => (0, Ks.jsx)(TE.e, {
                    playerSocialPreview: ss,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ss => {
                      uj.b.removeFriendFromState(ss)
                    },
                    zIndex: Bs.length - xs,
                    children: (0, Ks.jsx)(TE.d, {
                      friend: ss,
                      followsLeader: ds,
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
    var ME = xs(3996),
      tE = xs(3712),
      hE = xs(5489),
      DE = xs(5495),
      sq = xs(36778),
      jq = xs(1412),
      dq = xs(4391);

    function xq(ss) {
      let {
        count: ds,
        claiming: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return 0 === ds ? null : (0, Ks.jsx)(qs.l, {
        className: "SeasonPassClaimAllButton",
        loading: xs,
        onClick: () => {
          hE.e.claimAll().catch((ss => {
            console.error("Failed to claim all season pass rewards", ss)
          }))
        },
        children: fs("seasonPass:claimAll", {
          count: ds
        })
      })
    }

    function fq(ss) {
      let {
        view: ds,
        claiming: xs,
        tabs: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), {
        userContext: Gs
      } = (0, Os.d)(), {
        config: Es,
        state: qs,
        tier: Ns,
        xpIntoTier: ws,
        xpForNextTier: Ls
      } = ds, Vs = Date.now(), Fs = (0, DE.l)(ds, Vs), is = Ns >= Es.tierCount, ps = Fs && !is && Ls > 0, us = Ls > 0 && !is ? Math.min(100, ws / Ls * 100) : 100, gs = null !== ds.xpBoost && ds.xpBoost.endsAtMs > Vs ? ds.xpBoost : null;
      return (0, Ks.jsxs)("header", {
        className: Ys()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== fs
        }),
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Ks.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Ks.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Bs("seasonPass:titleSeason", {
                season: (0, Or.y)(Bs, qs.seasonId)
              })
            }), (0, Ks.jsx)(vE.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Ks.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ks.jsx)("li", {
                  children: Bs("seasonPass:infoEarnXp", {
                    xp: sq.e
                  })
                }), (0, Ks.jsx)("li", {
                  children: Bs("seasonPass:infoTiers", {
                    xp: Es.xpPerTier,
                    tiers: Es.tierCount
                  })
                }), (0, Ks.jsx)("li", {
                  children: Bs("seasonPass:infoTracks")
                }), (0, Ks.jsx)("li", {
                  children: Bs("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Ks.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Ks.jsx)(Xs.e, {
              name: "hourglass"
            }), " ", Fs ? Bs("seasonPass:endsIn", {
              time: (0, dq.d)((ds.endsAtMs - Vs) / 6e4)
            }) : (0, Or.b)(ds.claimEndsAtMs, Bs, Vs)]
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Ks.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Ks.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Bs("seasonPass:tier"),
              "aria-label": `${Bs("seasonPass:tier")} ${Ns}`,
              children: Ns
            }), (0, Ks.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(us),
              children: [(0, Ks.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${us}%`
                }
              }), (0, Ks.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [is && Bs("seasonPass:passComplete"), ps && Bs("seasonPass:xpProgress", {
                  xp: ws,
                  xpForNextTier: Ls
                })]
              })]
            }), ps && (0, Ks.jsxs)(Ks.Fragment, {
              children: [(0, Ks.jsx)(Xs.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Ks.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Ns + 1
              })]
            })]
          }), (0, Ks.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Fs && !is && gs && (0, Ks.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Ks.jsx)(Xs.e, {
                name: "angles-up"
              }), " ", Bs("seasonPass:xpBoostActive", {
                multiplier: gs.multiplier,
                time: (0, dq.d)(Math.ceil((gs.endsAtMs - Vs) / 6e4))
              })]
            }), Fs && !is && !gs && (0, Ks.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Bs("seasonPass:playToEarn")
            }), Gs.type === jq.c.ANONYMOUS && (0, Ks.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Bs("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Ks.jsx)(xq, {
          count: ds.claimable.length,
          claiming: xs
        }), null !== fs && (0, Ks.jsx)(vJ.d, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Bs("seasonPass:title"),
          options: [{
            value: "pass",
            label: Bs("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Bs("seasonPass:giftingTab")}`
          }],
          value: fs.value,
          onChange: fs.onChange,
          padTabs: "2"
        })]
      })
    }
    var Jq = xs(5539),
      Bq = xs(4327),
      Gq = xs(4413),
      Yq = xs(36745);
    var Xq = xs(5402),
      rq = xs(4952),
      Eq = xs(4960),
      qq = xs(36785),
      Nq = xs(36793),
      Kq = xs(36808);

    function wq(ss) {
      let {
        reward: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        userContext: fs
      } = (0, Os.d)(), Bs = (0, is.b)(), Gs = fs.getOwnedCosmeticPacks(), Ys = (0, Or.q)(ds);
      if ("cosmetic" !== ds.kind || null === ds.pack || !Gs.includes(ds.pack) || null === Ys) return null;
      if (0 === Object.keys(Ys.cosmetics).length) return null;
      const Es = (0, Kq.f)(fs.dailyDrop, Gs),
        Ns = (0, Nq.h)(Ys.cosmetics, fs.getPlayerCosmetics(), Gs, ((ss, ds) => (0, Kq.j)(Es, ss, ds))),
        ws = 0 === Ns.length;
      return (0, Ks.jsxs)(qs.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: ws,
        onClick: () => {
          (0, qq.b)(fs, Ns), Bs()
        },
        children: [ws && (0, Ks.jsx)(Xs.e, {
          name: "check"
        }), xs(ws ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function Lq(ss, ds, xs, fs) {
      const Bs = (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Ks.jsx)(Jq.c, {
            reward: ds
          })
        }), (0, Ks.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Ks.jsx)("b", {
            children: ss("seasonPass:skipCardTitle", {
              tier: xs
            })
          }), (0, Ks.jsx)("span", {
            children: ss("seasonPass:skipCardDetail", {
              reward: (0, Or.j)(ds, ss)
            })
          })]
        })]
      });
      return (0, vX.f)(ss("seasonPass:skipTitle"), Bs, fs, "seasonPassSkip")
    }
    async function Vq(ss, ds) {
      const xs = await hE.e.skipToTier(ss, ds);
      return xj.premiumCurrencyWalletStore.refresh(), null === xs && (0, aj.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ss}:${ds}`
      }), xs
    }

    function Fq(ss) {
      let {
        reward: ds,
        rewardKey: xs,
        tileState: Bs,
        claiming: Gs,
        hasHyperRank: Ys,
        skipPrice: Es,
        confirmedSkipPrice: Ns,
        onClaim: ws,
        closePreview: Ls,
        reopenPreview: Vs
      } = ss;
      const {
        t: Fs
      } = (0, rs.I)(), is = (0, rj.usePurchasesAllowed)(), [Os, ps] = (0, fs.useState)(!1), [us, gs] = (0, fs.useState)(null), es = (0, fs.useRef)(!1), Rs = (0, fs.useRef)(!0), {
        tier: Ss
      } = xs;
      (0, fs.useEffect)((() => (Rs.current = !0, () => {
        Rs.current = !1
      })), []), (0, fs.useEffect)((() => {
        null === Ns || es.current || (es.current = !0, ps(!0), Vq(Ss, Ns).then((ss => {
          Rs.current ? (ps(!1), gs(ss)) : null !== ss && Hd.g.showMessage({
            translationKey: ss
          })
        })))
      }), [Ns, Ss]);
      return (0, Ks.jsxs)(Ks.Fragment, {
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Bs && (0, Ks.jsx)(wq, {
            reward: ds
          }), "claimable" === Bs && (0, Ks.jsx)(qs.l, {
            loading: Gs,
            padDefaultFocus: !0,
            onClick: ws,
            children: Fs("seasonPass:claimShort")
          }), (null !== Es || Os) && (0, Ks.jsx)(qs.l, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Os,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Es && (async ss => {
                Ls();
                const xs = await Lq(Fs, ds, Ss, ss);
                Vs(xs ? ss : null)
              })(Es)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ss}:${Es}`
            },
            children: (0, Ks.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Fs("seasonPass:skipToTier", {
                tier: Ss
              }), (0, Ks.jsx)("span", {
                children: "\xb7"
              }), (0, Ks.jsx)(FE.c, {
                amount: null !== Es && void 0 !== Es ? Es : Ns
              })]
            })
          }), !Ys && is && (0, Ks.jsxs)(qs.u, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Ls(), (0, yj.q)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === ds.kind ? ds.id : ds.kind
            },
            children: [(0, Ks.jsx)(IG.e, {}), " ", Fs("homePage:getHyperRank")]
          })]
        }), null !== us && (0, Ks.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Ks.jsx)(Xs.e, {
            name: "triangle-exclamation"
          }), " ", Fs(us)]
        })]
      })
    }
    let iq = null;

    function Oq(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      pq((0, Ks.jsx)(eq, {
        reward: ss,
        rewardKey: ds,
        confirmedSkipPrice: xs
      }))
    }

    function pq(ss) {
      const ds = dj.NotificationProvider.showCustomPopup({
        body: ss
      });
      iq = ds, ds.getResult().finally((() => {
        iq === ds && (iq = null)
      }))
    }

    function uq() {
      var ss;
      null === (ss = iq) || void 0 === ss || ss.tearDownNotification()
    }
    const gq = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function eq(ss) {
      var ds;
      let {
        reward: xs,
        rewardKey: Bs,
        confirmedSkipPrice: Gs
      } = ss;
      const {
        t: Es
      } = (0, rs.I)(), {
        userContext: qs
      } = (0, Os.d)(), Ns = (0, hE.h)("listen"), ws = "loaded" === Ns.status ? Ns.view : null, Ls = (0, Or.u)(xs), Vs = (0, fs.useMemo)((() => null === Ls ? (0, Or.q)(xs) : null), [xs, Ls]), {
        tier: Fs,
        track: is
      } = Bs, ps = null !== ws && Fs === ws.config.tierCount, us = null !== (ds = null === ws || void 0 === ws ? void 0 : ws.tileState(Bs)) && void 0 !== ds ? ds : null, gs = (0, Xq.d)((0, Or.k)(xs));
      return (0, Ks.jsxs)("div", {
        className: Ys()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${is}`, {
          SeasonPassRewardPreviewFinal: ps
        }),
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ks.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Es("seasonPass:previewTier", {
              tier: Fs
            })
          }), (0, Ks.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === is ? (0, Ks.jsx)(IG.e, {}) : (0, Ks.jsx)(Xs.e, {
              name: "star"
            }), Es("hyper" === is ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ps && (0, Ks.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: Es("seasonPass:finalReward")
          })]
        }), (0, Ks.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Or.j)(xs, Es)
        }), (0, Ks.jsxs)("div", {
          className: Ys()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== gs.src
          }),
          style: null !== gs.src ? {
            "--previewGameArt": `url("${gs.src}")`
          } : void 0,
          children: [null !== Ls && (0, Ks.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Ks.jsx)(rq.e, {
              profileEffect: Ls,
              name: qs.getPlayerName(),
              cosmetics: qs.getPlayerCosmetics()
            })
          }), null !== Vs && (0, Ks.jsx)(bq, {
            outfit: Vs
          }), null === Ls && null === Vs && (0, Ks.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ks.jsx)(Jq.c, {
              reward: xs
            })
          })]
        }), null !== ws && null !== us && "empty" !== us && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsxs)("div", {
            className: Ys()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${us}`),
            children: [(0, Ks.jsx)(Xs.e, {
              name: gq[us]
            }), Rq(Es, ws, Bs, us)]
          }), (0, Ks.jsx)(Fq, {
            reward: xs,
            rewardKey: Bs,
            tileState: us,
            claiming: "loaded" === Ns.status && Ns.claimingKeys.has((0, DE.n)(Bs)),
            hasHyperRank: ws.state.hasHyperRank,
            skipPrice: (0, DE.l)(ws) && ("free" === is || ws.state.hasHyperRank) ? (0, Gq.h)(ws.config, ws.state.xp, Fs) : null,
            confirmedSkipPrice: Gs,
            onClaim: () => {
              hE.e.claim(Bs)
            },
            closePreview: uq,
            reopenPreview: ss => {
              Oq(xs, Bs, ss)
            }
          })]
        })]
      })
    }

    function Rq(ss, ds, xs, fs) {
      let {
        tier: Bs,
        track: Gs
      } = xs;
      const Ys = "hyper" === Gs && !ds.state.hasHyperRank;
      switch (fs) {
        case "claimed":
          return ss("seasonPass:claimed");
        case "claimable":
          return ss("seasonPass:previewClaimable");
        case "needsHyper":
          return ss("seasonPass:previewNeedsHyper");
        default:
          return (0, DE.l)(ds) ? ss(Ys ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Bs
          }) : ss("seasonPass:seasonOver")
      }
    }

    function Sq(ss) {
      return void 0 !== ss && !((ds = ss).endsWith("_none") || ds === QX.g);
      var ds
    }

    function bq(ss) {
      let {
        outfit: ds
      } = ss;
      const {
        userContext: xs
      } = (0, Os.d)(), Bs = (0, fs.useRef)(null), {
        previewEmote: Gs,
        playEmote: Ys
      } = (0, Eq.d)(), Xs = ds.emote;
      return (0, Ks.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Ks.jsx)(fs.Suspense, {
          fallback: (0, Ks.jsx)(Ws.d, {}),
          children: (0, Ks.jsx)(Sr.d, {
            ref: Bs,
            framing: "showcase",
            forcedCosmetics: ds.cosmetics,
            turntableFromYaw: Sq(ds.cosmetics.cape) || Sq(ds.cosmetics.back) ? Yq.d.showcase.yaw : null,
            CY: Gs.id,
            emotePlaySeq: Gs.seq,
            onReady: () => {
              var ss, ds;
              null === (ss = Bs.current) || void 0 === ss || ss.resetCamera(), null === (ds = Bs.current) || void 0 === ds || ds.setAllCosmetics(xs.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Xs && Ys(Xs)
            }
          })
        })
      })
    }

    function Wq(ss) {
      let {
        waitingCount: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)();
      return (0, rj.usePurchasesAllowed)(), (0, Xj.l)(), (0, kG.k)() ? (0, Ks.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [ds > 0 && (0, Ks.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === ds ? xs("seasonPass:hyperRewardWaiting") : xs("seasonPass:hyperRewardsWaiting", {
            count: ds
          })
        }), (0, Ks.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Ks.jsxs)(qs.u, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, yj.q)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, Ks.jsx)(IG.e, {}), " ", xs("homePage:getHyperRank")]
          }), ds > 0 && (0, Ks.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: ds
          })]
        })]
      }) : null
    }

    function cq(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)(), {
        config: Bs,
        state: Gs
      } = ds, Ys = Bs.tierCount, Xs = (0, DE.l)(ds) ? (0, Gq.h)(Bs, Gs.xp, Ys) : null, [Es, Ns] = (0, fs.useState)(null), ws = (0, fs.useRef)(!0);
      if ((0, fs.useEffect)((() => (ws.current = !0, () => {
          ws.current = !1
        })), []), null === Xs && null === Es) return null;
      return (0, Ks.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Ks.jsx)(vE.e, {
          tooltipInner: (0, Ks.jsx)("div", {
            className: "CircleInfoTooltip",
            children: xs(Gs.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Ks.jsx)(qs.l, {
            loading: null !== Es,
            onClick: () => {
              null !== Xs && null === Es && (async ss => {
                const ds = (0, Gq.d)(Bs, {
                  tier: Ys,
                  track: Gs.hasHyperRank ? "hyper" : "free"
                });
                if (!await Lq(xs, ds, Ys, ss)) return;
                Ns(ss);
                const fs = await Vq(Ys, ss);
                ws.current && Ns(null), null !== fs && Hd.g.showMessage({
                  translationKey: fs
                })
              })(Xs)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ys}:${Xs}`
            },
            children: (0, Ks.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [xs("seasonPass:unlockAll"), (0, Ks.jsx)("span", {
                children: "\xb7"
              }), (0, Ks.jsx)(FE.c, {
                amount: null !== Xs && void 0 !== Xs ? Xs : Es
              })]
            })
          })
        })
      })
    }
    var Hq = xs(36810);

    function vq(ss) {
      var ds, xs;
      let {
        view: Bs,
        claimingKeys: Gs,
        hyperWaitingCount: Xs,
        onClaim: Es
      } = ss;
      const {
        t: qs
      } = (0, rs.I)(), Ns = (0, fs.useRef)(null), ws = (0, fs.useRef)(null);
      (0, gr.c)(ws);
      const {
        config: Ls,
        tier: Vs,
        xpIntoTier: Fs,
        xpForNextTier: is,
        state: ps
      } = Bs, us = (0, Os.d)().userContext.getOwnedCosmeticPacks(), gs = (0, DE.l)(Bs), es = (0, fs.useRef)(!1), Rs = null !== (ds = null === (xs = Bs.claimable[0]) || void 0 === xs ? void 0 : xs.tier) && void 0 !== ds ? ds : Math.min(Vs + 1, Ls.tierCount);
      (0, fs.useLayoutEffect)((() => {
        if (es.current) return;
        const ss = Ns.current,
          ds = ss.querySelector(`[data-tier="${Rs}"]`).getBoundingClientRect(),
          xs = ss.getBoundingClientRect();
        ss.scrollLeft += ds.left - xs.left - .3 * ss.clientWidth, ss.scrollTop += ds.top - xs.top - .3 * ss.clientHeight
      }), [Rs]), (0, fs.useEffect)((() => {
        const ss = Ns.current;

        function ds(ds) {
          es.current = !0, Math.abs(ds.deltaY) <= Math.abs(ds.deltaX) || ss.scrollWidth <= ss.clientWidth || (ds.preventDefault(), ss.scrollLeft += ds.deltaY)
        }
        return ss.addEventListener("wheel", ds, {
          passive: !1
        }), () => {
          ss.removeEventListener("wheel", ds)
        }
      }), []);
      const Ss = is > 0 ? Fs / is : 1;
      return (0, Ks.jsxs)("div", {
        className: Ys()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !ps.hasHyperRank
        }),
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Ks.jsxs)("div", {
            className: Ys()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !ps.hasHyperRank
            }),
            ref: ws,
            children: [(0, Ks.jsx)(Bq.e, {
              track: "hyper",
              name: qs("seasonPass:hyperTrack"),
              locked: !ps.hasHyperRank
            }), !ps.hasHyperRank && (0, Ks.jsx)(Wq, {
              waitingCount: Xs
            })]
          }), (0, Ks.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Ks.jsx)(Bq.e, {
              track: "free",
              name: qs("seasonPass:freeTrack")
            })
          })]
        }), (0, Ks.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Ns,
          onPointerDown: () => {
            es.current = !0
          },
          children: (0, Ks.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Ls.tiers.map((ss => {
              const ds = ss.tier,
                xs = function(ss, ds, xs) {
                  if (ss <= ds) return "reached";
                  return xs && ss === ds + 1 ? "earning" : "locked"
                }(ds, Vs, gs),
                fs = "earning" === xs;
              return (0, Ks.jsx)(Uq, {
                tierRewards: ss,
                final: ds === Ls.tierCount,
                nodeState: xs,
                progress: fs ? Ss : 0,
                freeState: Bs.tileState({
                  tier: ds,
                  track: "free"
                }),
                hyperState: Bs.tileState({
                  tier: ds,
                  track: "hyper"
                }),
                freeClaiming: Gs.has((0, DE.n)({
                  tier: ds,
                  track: "free"
                })),
                hyperClaiming: Gs.has((0, DE.n)({
                  tier: ds,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Or.f)(Ls, {
                  tier: ds,
                  track: "free"
                }, us),
                hyperOwnedSuperGems: (0, Or.f)(Ls, {
                  tier: ds,
                  track: "hyper"
                }, us),
                hasHyperRank: ps.hasHyperRank,
                onClaim: Es
              }, ds)
            })), (0, Ks.jsx)(cq, {
              view: Bs
            })]
          })
        })]
      })
    }
    const Uq = (0, fs.memo)((function(ss) {
      let {
        tierRewards: ds,
        final: xs,
        nodeState: fs,
        progress: Bs,
        freeState: Gs,
        hyperState: Xs,
        freeClaiming: rs,
        hyperClaiming: Es,
        freeOwnedSuperGems: qs,
        hyperOwnedSuperGems: Ns,
        hasHyperRank: ws,
        onClaim: Ls
      } = ss;
      const {
        tier: Vs
      } = ds;
      return (0, Ks.jsxs)("div", {
        className: Ys()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: xs
        }),
        "data-tier": Vs,
        children: [(0, Ks.jsx)(yq, {
          tier: Vs,
          track: "hyper",
          reward: ds.hyper,
          tileState: Xs,
          claiming: Es,
          ownedSuperGems: Ns,
          hyperMark: Tq(ws, Xs),
          final: xs,
          onClaim: Ls
        }), (0, Ks.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Ks.jsx)("span", {
            className: Ys()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === fs
            }),
            children: "earning" === fs && (0, Ks.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * Bs + "%"
              }
            })
          }), (0, Ks.jsx)("span", {
            className: Ys()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === fs
            })
          }), (0, Ks.jsx)(Hq.e, {
            tier: Vs,
            state: fs,
            progress: Bs
          })]
        }), (0, Ks.jsx)(yq, {
          tier: Vs,
          track: "free",
          reward: ds.free,
          tileState: Gs,
          claiming: rs,
          ownedSuperGems: qs,
          hyperMark: null,
          final: xs,
          onClaim: Ls
        })]
      })
    }));

    function Tq(ss, ds) {
      return ss ? null : "claimed" === ds ? "bolt" : "padlock"
    }

    function yq(ss) {
      let {
        tier: ds,
        track: xs,
        reward: fs,
        tileState: Bs,
        claiming: Gs,
        ownedSuperGems: Ys,
        hyperMark: Xs,
        final: Es,
        onClaim: qs
      } = ss;
      const {
        t: Ns
      } = (0, rs.I)();
      return fs ? (0, Ks.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${xs}`,
        children: (0, Ks.jsx)(Jq.d, {
          reward: fs,
          tileState: Bs,
          track: xs,
          size: "large",
          onClaim: () => {
            qs({
              tier: ds,
              track: xs
            })
          },
          claiming: Gs,
          hyperMark: Xs,
          ownedSuperGems: Ys,
          onPreview: () => {
            Oq(fs, {
              tier: ds,
              track: xs
            })
          },
          children: Es && (0, Ks.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Ns("seasonPass:finalReward")
          })
        })
      }) : (0, Ks.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${xs}`
      })
    }
    var Zq = xs(6078),
      Cq = xs(4387);

    function Aq(ss, ds) {
      return null === ss ? {
        name: ds("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : zq(ss)
    }

    function zq(ss) {
      var ds;
      return {
        name: null !== (ds = SX.b[ss].displayName) && void 0 !== ds ? ds : ss,
        previewUrl: (0, Cq.d)(ss)
      }
    }

    function aq(ss) {
      let {
        className: ds,
        onBeforeOpen: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return (0, rj.usePurchasesAllowed)() ? (0, Ks.jsxs)(qs.l, {
        className: ds,
        onClick: () => {
          null === xs || void 0 === xs || xs(), (0, yj.q)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Ks.jsx)(Xs.e, {
          name: "gift"
        }), " ", fs("store:sendGift")]
      }) : null
    }

    function lq(ss, ds, xs) {
      let fs = null;
      return null !== xs && (fs = xs.unlocked[ds] ? 0 : ss.superGems - xs.superGems), {
        pack: ss.pack,
        earnedBy: (0, Ks.jsx)(FE.c, {
          amount: ss.superGems
        }),
        toGo: fs
      }
    }

    function oq(ss, ds) {
      pq((0, Ks.jsx)(mq, {
        prize: ss,
        accruing: ds
      }))
    }

    function mq(ss) {
      let {
        prize: {
          pack: ds,
          earnedBy: xs,
          toGo: Bs
        },
        accruing: Gs
      } = ss;
      const {
        t: Es
      } = (0, rs.I)(), qs = Aq(ds, Es), Ns = (0, fs.useMemo)((() => null === ds ? null : (0, Or.i)(ds)), [ds]), ws = function(ss, ds, xs) {
        if (null === ds) return null;
        if (0 === ds) return ss("seasonPass:giftingUnlocked");
        return xs ? ss("seasonPass:giftingPreviewLocked", {
          superGems: ds.toLocaleString()
        }) : ss("seasonPass:seasonOver")
      }(Es, Bs, Gs);
      return (0, Ks.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ks.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: xs
          }), (0, Ks.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Ks.jsx)(Xs.e, {
              name: "gift"
            }), Es("seasonPass:giftingTab")]
          })]
        }), (0, Ks.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: qs.name
        }), (0, Ks.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Ns && (0, Ks.jsx)(bq, {
            outfit: Ns
          }), null === Ns && (0, Ks.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ks.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== qs.previewUrl && (0, Ks.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: qs.previewUrl,
                alt: "",
                draggable: !1
              }), null === qs.previewUrl && (0, Ks.jsx)(Xs.e, {
                name: "crown"
              })]
            })
          })]
        }), null === ds && (0, Ks.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Es("seasonPass:giftingUltraCharacterText")
        }), null !== ws && (0, Ks.jsxs)("div", {
          className: Ys()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Bs
          }),
          children: [(0, Ks.jsx)(Xs.e, {
            name: 0 === Bs ? "check" : "lock"
          }), ws]
        }), 0 !== Bs && Gs && (0, Ks.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Ks.jsx)(aq, {
            onBeforeOpen: uq
          })
        })]
      })
    }

    function Iq(ss) {
      let {
        config: ds,
        own: xs,
        accruing: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)();
      return (0, Ks.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Ks.jsxs)("div", {
          children: [(0, Ks.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Ks.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Bs("seasonPass:giftingExplainerTitle")
            }), (0, Ks.jsx)(vE.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Ks.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Ks.jsx)("li", {
                  children: Bs("seasonPass:giftingUltraCharacterText")
                }), (0, Ks.jsx)("li", {
                  children: Bs("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Ks.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Bs("seasonPass:giftingExplainerText")
          })]
        }), (0, Ks.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [ds.tiers.map(((ss, ds) => (0, Ks.jsx)(Qq, {
            prize: lq(ss, ds, xs),
            accruing: fs
          }, ss.pack))), (0, Ks.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), (0, Ks.jsx)(Qq, {
            prize: {
              pack: ds.topPack,
              earnedBy: Bs("seasonPass:giftingTopPlaces", {
                places: ds.topPackPlaces
              }),
              toGo: null !== xs && void 0 !== xs && xs.topPackOwned ? 0 : null
            },
            accruing: fs
          }), (0, Ks.jsx)(Qq, {
            prize: {
              pack: null,
              earnedBy: Bs("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: fs
          })]
        }), fs && (0, Ks.jsx)(aq, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function Qq(ss) {
      let {
        prize: ds,
        accruing: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)(), Bs = Aq(ds.pack, fs);
      return (0, Ks.jsxs)("button", {
        type: "button",
        className: Ys()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === ds.pack
        }),
        onClick: () => {
          oq(ds, xs)
        },
        children: [(0, Ks.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Bs.previewUrl && (0, Ks.jsx)("img", {
            src: Bs.previewUrl,
            alt: "",
            draggable: !1
          }), null === Bs.previewUrl && (0, Ks.jsx)(Xs.e, {
            name: "crown"
          })]
        }), (0, Ks.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Bs.name
        }), (0, Ks.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: ds.earnedBy
        })]
      })
    }
    var kq = xs(6081),
      Pq = xs(4411);

    function nq(ss) {
      let {
        leaderboard: ds,
        config: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)(), Bs = (0, Zq.c)(ds), Gs = (0, Cq.d)(xs.topPack), Es = (0, kq.f)(xs.tiers, ds.own.superGems) ? ds.own.superGems : null, qs = xs.tiers.length;
      return (0, Ks.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Ks.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: fs("seasonPass:giftingLeaderboard")
        }), 0 === ds.entries.length && (0, Ks.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: fs("seasonPass:giftingEmpty")
        }), ds.entries.length > 0 && (0, Ks.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: ds.entries.map((ss => (0, Ks.jsxs)("li", {
            className: Ys()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: ss.isOwn,
              SeasonGiftingRowTop: null !== ss.topPlace
            }),
            children: [(0, Ks.jsx)("span", {
              className: "SeasonGiftingRank",
              children: ss.rank
            }), (0, Ks.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, Ks.jsx)(nX.f, {
                playerSocialPreview: {
                  ...ss.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === ss.topPlace && (0, Ks.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: fs("seasonPass:giftingWinsCharacter"),
              "aria-label": fs("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, Ks.jsx)(Xs.e, {
                name: "crown"
              })
            }), null !== ss.topPlace && null !== Gs && (0, Ks.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Gs,
              alt: fs("seasonPass:giftingWinsCape"),
              title: fs("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, Ks.jsx)(Mq, {
              superGems: ss.superGems,
              lastTier: qs
            })]
          }, ss.player.name)))
        }), null !== Bs && (0, Ks.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof Bs && (0, Ks.jsxs)(Ks.Fragment, {
            children: [(0, Ks.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Bs.toLocaleString()
            }), (0, Ks.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: fs("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Bs && (0, Ks.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: fs("seasonPass:giftingYou")
          }), "unranked" === Bs && (0, Ks.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: fs("seasonPass:giftingNotRanked", {
              places: Pq.f.toLocaleString()
            })
          }), (0, Ks.jsx)(Mq, {
            superGems: Es,
            lastTier: qs
          })]
        })]
      })
    }

    function Mq(ss) {
      let {
        superGems: ds,
        lastTier: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return null === ds ? (0, Ks.jsx)(vE.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: fs("seasonPass:giftingTotalsHidden", {
          tier: xs
        })
      }) : (0, Ks.jsx)(FE.c, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: ds
      })
    }

    function tq(ss) {
      let {
        config: ds,
        own: xs,
        accruing: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), {
        superGems: Es,
        unlocked: qs
      } = xs, Ns = ds.tiers[ds.tiers.length - 1], ws = qs.every(Boolean), Ls = Math.min((0, kq.d)(ds.tiers, Es), ds.tiers.length - 1);
      return (0, Ks.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Ks.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Gs("seasonPass:giftingYourGifts")
          }), ws && Bs && (0, Ks.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Gs("seasonPass:giftingAllUnlocked")
          }), !Bs && (0, Ks.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Gs("seasonPass:seasonOver")
          })]
        }), (0, Ks.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Gs("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Ns.superGems,
          "aria-valuenow": Math.min(Es, Ns.superGems),
          "aria-valuetext": Gs("seasonPass:giftingTotalA11y", {
            superGems: Es.toLocaleString()
          })
        }), (0, Ks.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: ds.tiers.map(((ss, rs) => {
            const Ns = zq(ss.pack),
              ws = (0, Zq.b)(ds.tiers, rs, Es);
            return (0, Ks.jsxs)(fs.Fragment, {
              children: [(0, Ks.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Ks.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * ws + "%"
                  }
                }), rs === Ls && (0, Ks.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": ws
                  },
                  children: (0, Ks.jsx)(FE.c, {
                    amount: Es
                  })
                })]
              }), (0, Ks.jsxs)("button", {
                type: "button",
                className: Ys()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: qs[rs]
                }),
                onClick: () => {
                  oq(lq(ss, rs, xs), Bs)
                },
                children: [(0, Ks.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Ks.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Gs("seasonPass:previewTier", {
                      tier: rs + 1
                    })
                  }), null !== Ns.previewUrl && (0, Ks.jsx)("img", {
                    src: Ns.previewUrl,
                    alt: "",
                    draggable: !1
                  }), qs[rs] && (0, Ks.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Gs("seasonPass:giftingUnlocked"),
                    children: (0, Ks.jsx)(Xs.e, {
                      name: "check"
                    })
                  })]
                }), (0, Ks.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Ns.name
                }), (0, Ks.jsx)(FE.c, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ss.superGems
                })]
              })]
            }, ss.pack)
          }))
        })]
      })
    }
    var hq = xs(6089);

    function Dq(ss) {
      let {
        seasonId: ds,
        config: xs,
        accruing: fs
      } = ss;
      const {
        t: Bs
      } = (0, rs.I)(), {
        state: Gs,
        retry: Ys
      } = (0, hq.d)(ds, !0), Xs = (0, Os.d)().userContext.getOwnedCosmeticPacks(), Es = "loaded" === Gs.status ? {
        superGems: Gs.leaderboard.own.superGems,
        unlocked: (0, Zq.f)(xs.tiers, Gs.leaderboard.own.superGems, Xs),
        topPackOwned: Xs.includes(xs.topPack)
      } : null;
      return (0, Ks.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Ks.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Gs.status && (0, Ks.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Ks.jsx)(Ws.d, {})
          }), "error" === Gs.status && (0, Ks.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Ks.jsxs)("div", {
              className: "SeasonPassScreenNotice",
              children: [(0, Ks.jsx)("p", {
                className: "SeasonPassScreenMessage",
                children: Bs("seasonPass:errorLoadGifting")
              }), (0, Ks.jsx)(qs.e, {
                className: "SeasonPassScreenRetry",
                onClick: Ys,
                children: Bs("seasonPass:retry")
              })]
            })
          }), "loaded" === Gs.status && null !== Es && (0, Ks.jsxs)(Ks.Fragment, {
            children: [(0, Ks.jsx)(tq, {
              config: xs,
              own: Es,
              accruing: fs
            }), (0, Ks.jsx)(nq, {
              leaderboard: Gs.leaderboard,
              config: xs
            })]
          })]
        }), (0, Ks.jsx)(Iq, {
          config: xs,
          own: Es,
          accruing: fs
        })]
      })
    }

    function sN(ss) {
      let {
        show: ds
      } = ss;
      return ds ? (0, Ks.jsx)(jN, {}) : null
    }

    function jN() {
      const {
        t: ss
      } = (0, rs.I)(), ds = (0, hE.h)();
      (0, fs.useEffect)((() => uq), []);
      const [xs, Bs] = (0, tE.c)((ss => {
        (0, aj.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ss
        })
      }));
      return (0, Ks.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === ds.status && (0, Ks.jsx)(Ws.d, {}), "error" === ds.status && (0, Ks.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, Ks.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: ss("seasonPass:errorLoad")
          }), (0, Ks.jsx)(qs.e, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              hE.e.retry()
            },
            children: ss("seasonPass:retry")
          })]
        }), "noSeason" === ds.status && (0, Ks.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Ks.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Or.e)(ss)
          })
        }), "loaded" === ds.status && (0, Ks.jsx)(dN, {
          view: ds.view,
          claimingKeys: ds.claimingKeys,
          tab: xs,
          onTabChange: Bs
        })]
      })
    }

    function dN(ss) {
      let {
        view: ds,
        claimingKeys: xs,
        tab: fs,
        onTabChange: Bs
      } = ss;
      const {
        t: Gs
      } = (0, rs.I)(), Xs = ds.config.gifting, Es = null !== Xs && "gifting" === fs, qs = ds.config.tiers.filter((ss => "needsHyper" === ds.tileState({
        tier: ss.tier,
        track: "hyper"
      }))).length, Ns = xs.size > 0;
      return (0, Ks.jsxs)("div", {
        className: Ys()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Es
        }),
        children: [(0, Ks.jsx)(fq, {
          view: ds,
          claiming: Ns,
          tabs: null !== Xs ? {
            value: fs,
            onChange: Bs
          } : null
        }), Es && (0, Ks.jsx)(Dq, {
          seasonId: ds.state.seasonId,
          config: Xs,
          accruing: (0, DE.l)(ds)
        }, ds.state.seasonId), !Es && (0, Ks.jsxs)(Ks.Fragment, {
          children: [(0, Ks.jsx)(vq, {
            view: ds,
            claimingKeys: xs,
            hyperWaitingCount: qs,
            onClaim: xN
          }), (0, Ks.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, Ks.jsx)(xq, {
              count: ds.claimable.length,
              claiming: Ns
            }), !ds.state.hasHyperRank && (0, Ks.jsx)(Wq, {
              waitingCount: qs
            })]
          })]
        })]
      })
    }

    function xN(ss) {
      hE.e.claim(ss).catch((ss => {
        console.error("Failed to claim season pass reward", ss)
      }))
    }
    var fN = xs(3667),
      JN = xs(6481);
    var BN = xs(4679),
      GN = xs(36814);
    const YN = (0, xs(3976).e)() ? {
        Label: (0, fs.lazy)((() => Promise.all([xs.e(277), xs.e(337), xs.e(276), xs.e(279), xs.e(338), xs.e(336)]).then((() => xs(44640))).then((ss => ({
          default: ss.AchievementsTabLabel
        }))))),
        Shown: (0, fs.lazy)((() => Promise.all([xs.e(277), xs.e(337), xs.e(276), xs.e(279), xs.e(338), xs.e(336)]).then((() => xs(44640))).then((ss => ({
          default: ss.AchievementsTabShown
        }))))),
        Body: (0, fs.lazy)((() => Promise.all([xs.e(277), xs.e(337), xs.e(276), xs.e(279), xs.e(338), xs.e(336)]).then((() => xs(44640)))))
      } : null,
      XN = ss => {
        let {
          action: ds,
          padAction: xs
        } = ss;
        const {
          isTouchScreen: fs
        } = (0, Hs.o)(["isTouchScreen"]), Bs = (0, pf.s)();
        return fs && !Bs ? null : (0, Ks.jsx)(qf.d, {
          className: "EverythingMenuTabKey",
          noaAction: ds,
          padHidesKey: !0,
          padMenuShortcut: xs
        })
      },
      rN = (0, fs.memo)((function() {
        const {
          t: ss
        } = (0, rs.I)(), {
          gameState: ds,
          openEverythingMenuName: xs,
          crosshairGameView: Gs,
          everythingMenuOverLoadingScreen: Xs
        } = (0, Hs.o)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: Es
        } = (0, Os.d)(), Ns = (0, KB.d)(Date.now()), ws = (0, rj.usePurchasesAllowed)(), Ls = (0, yj.J)(), {
          view: Vs
        } = (0, Wd.z)(), Fs = "dot" === Ls || null === Ls && "ready" === (null === Vs || void 0 === Vs ? void 0 : Vs.kind), is = (ss, ds) => (0, Ks.jsx)(XN, {
          action: ss,
          padAction: ds
        }), [ps, us] = (0, fs.useState)(null), [es, Rs] = (0, fs.useState)(null), Ss = (0, fs.useRef)(null), bs = (0, fs.useRef)(null);
        (0, fs.useEffect)((() => {
          var ss;
          const ds = null === (ss = bs.current) || void 0 === ss ? void 0 : ss.querySelector(".EverythingMenuTabActive");
          null === ds || void 0 === ds || ds.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [xs]);
        const Ws = {
            ..."inGame" === ds ? {} : (0, qs.ib)({
              focusOnClick: !1
            }),
            ...uB.d
          },
          cs = ss => {
            const ds = (0, gB.f)((ds => {
              (0, qs.fb)(ds.currentTarget), Hs.c.set({
                openEverythingMenuName: ss
              })
            }), "pointerup");
            return {
              ...Ws,
              onPointerDown: ss => {
                Ws.onPointerDown(ss), ds.onPointerDown(ss)
              },
              onPointerUp: ss => {
                Ws.onPointerUp(ss), ds.onPointerUp(ss)
              },
              onClick: ds.onClick
            }
          },
          vs = YN && (0, Ks.jsx)("div", {
            ...cs(nj.G),
            "data-pad-tab": !0,
            "data-pad-selected": xs === nj.G ? "true" : void 0,
            className: Ys()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: xs === nj.G
            }),
            children: (0, Ks.jsx)(fs.Suspense, {
              fallback: null,
              children: (0, Ks.jsx)(YN.Label, {})
            })
          }),
          Us = null !== xs;
        (0, fs.useEffect)((() => {
          xs === nj.u.CUSTOMISATION ? (0, aj.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, fN.d)()
          }) : null === xs && Hs.c.get("everythingMenuOverLoadingScreen") && Hs.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [xs]);
        const Ts = xs !== nj.u.COSMETIC_SHOP && !Gs,
          Zs = xs === nj.u.SHOP;
        async function Cs() {
          await async function() {
            if (!ps) return;
            await ps(), us(null)
          }(), Hs.c.set({
            openEverythingMenuName: null
          })
        }
        const As = (0, fs.useRef)(null),
          zs = (0, fs.useCallback)((() => null !== As.current && (0, WE.g)(As.current)), []);

        function as() {
          zs() || Cs()
        }(0, fs.useEffect)((() => (0, OX.P)(zs)), [zs]);
        const ls = (0, fs.useMemo)((() => "inGame" === ds ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              (0, bE.c)()
            }
          } : (0, ys.isDiscordClient)() ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              Pj.l.discordActivity().then((ss => {
                ss.exit("User exited the game")
              }))
            }
          } : null), [ds, ss]),
          os = Us && !Gs,
          ms = "inGame" !== ds,
          Is = os && ms,
          Qs = ms || xs === nj.G;
        (0, fs.useLayoutEffect)((() => {
          if (Is) return Hs.c.set({
            menuCoversPage: !0
          }), () => {
            Hs.c.set({
              menuCoversPage: !1
            })
          }
        }), [Is]);
        const ks = (0, fs.useRef)(null);
        ! function(ss, ds) {
          (0, fs.useEffect)((() => {
            var xs;
            const fs = (0, JN.g)();
            if (!ds || null === fs || !(0, JN.e)({
                site: ys.siteUsed,
                isMobileApp: (0, gs.isMobileApp)(),
                isTouchScreen: Hs.c.get("isTouchScreen")
              })) return;
            const Bs = null === (xs = ss.current) || void 0 === xs ? void 0 : xs.querySelector(".EverythingMenuBackButton");
            return Bs ? fs(Bs) : void 0
          }), [ss, ds])
        }(ks, os && !(0, OX.m)(xs) && "inGame" === ds);
        const Ps = (0, Ks.jsx)("div", {
          className: Ys()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== es
          }),
          onClick: as,
          children: (0, Ks.jsx)(qs.i, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Ks.jsx)(eB.e, {
          showing: Us,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: Zs,
          doGameplayStartStopOnShow: "inGame" === ds,
          children: (0, Ks.jsx)(SB.e, {
            className: Ys()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Xs
            }),
            show: os,
            children: (0, Ks.jsx)(RB.e, {
              close: as,
              togglePointerLock: !1,
              children: (0, Ks.jsxs)("div", {
                className: "EverythingMenu",
                ref: ks,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Qs ? "1" : "0.85"
                },
                children: [!(0, OX.m)(xs) && (0, Ks.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Ks.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [ls && (0, Ks.jsx)(qs.d, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        ls.onClick()
                      },
                      children: ls.text
                    }), Us && ws && (0, Ks.jsx)("div", {
                      ...Ws,
                      className: "EverythingMenuWallet",
                      title: ss("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, yj.q)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Ks.jsx)(SE.c, {})
                    })]
                  }), (0, Ks.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: bs,
                    "data-pad-tabs": "1",
                    children: [(0, Ks.jsxs)("div", {
                      ...cs(nj.u.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": xs === nj.u.SETTINGS ? "true" : void 0,
                      className: Ys()("EverythingMenuTab", {
                        EverythingMenuTabActive: xs === nj.u.SETTINGS
                      }),
                      children: [ss("general:settings"), is("OpenSettings", "pause")]
                    }), (0, Ks.jsxs)("div", {
                      ...cs(nj.u.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": xs === nj.u.CUSTOMISATION ? "true" : void 0,
                      className: Ys()("EverythingMenuTab", {
                        EverythingMenuTabActive: xs === nj.u.CUSTOMISATION
                      }),
                      children: [ss("general:player"), is("OpenCharacterCustomization")]
                    }), gs.featureFlags.useSocialFeatures && (0, Ks.jsxs)("div", {
                      ...cs(nj.u.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": xs === nj.u.SOCIAL ? "true" : void 0,
                      className: Ys()("EverythingMenuTab", {
                        EverythingMenuTabActive: xs === nj.u.SOCIAL
                      }),
                      ...(0, aj.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, xs === nj.u.SOCIAL),
                      children: [ss("socialBar:social"), (0, Ks.jsx)(ME.e, {})]
                    }), Ns && (0, Ks.jsx)("div", {
                      ...cs(nj.u.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": xs === nj.u.SEASON_PASS ? "true" : void 0,
                      className: Ys()("EverythingMenuTab", {
                        EverythingMenuTabActive: xs === nj.u.SEASON_PASS
                      }),
                      children: (0, Or.y)(ss, Ns.seasonId)
                    }), vs && YN && (0, Ks.jsx)(fs.Suspense, {
                      fallback: vs,
                      children: (0, Ks.jsx)(YN.Shown, {
                        children: vs
                      })
                    }), (0, Wd.p)(Vs) && (0, Ks.jsxs)("div", {
                      ...cs(nj.u.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": xs === nj.u.COSMETIC_SHOP ? "true" : void 0,
                      className: Ys()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: xs === nj.u.COSMETIC_SHOP
                      }),
                      children: [(0, Ks.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ss("store:title")
                      }), "new" === Ls && (0, Ks.jsx)(ur, {}), Fs && (0, Ks.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === ds && (0, Ks.jsxs)("div", {
                      ...cs(nj.u.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": xs === nj.u.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Ys()("EverythingMenuTab", {
                        EverythingMenuTabActive: xs === nj.u.LOBBY_LEADERBOARD
                      }),
                      children: [ss("general:lobby"), is("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Ks.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Ps
                  })]
                }), (0, OX.m)(xs) && null === es && Ps, (0, OX.m)(xs) && null !== es && (0, Bs.createPortal)(Ps, es), (0, Ks.jsxs)("div", {
                  ref: As,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, Ks.jsx)(qB, {
                    show: xs === nj.u.SETTINGS,
                    setBeforeResumeCallback: us
                  }), (0, Ks.jsx)(iB, {
                    show: xs === nj.u.CUSTOMISATION
                  }), (0, Ks.jsx)(HY.Provider, {
                    value: Rs,
                    children: (0, Ks.jsx)(fs.Suspense, {
                      fallback: null,
                      children: (0, Ks.jsx)(KX, {
                        show: xs === nj.u.SHOP
                      })
                    })
                  }), (0, Ks.jsx)(eX, {
                    show: xs === nj.u.LOBBY_LEADERBOARD
                  }), ws && (0, Ks.jsx)(RE, {
                    show: xs === nj.u.COSMETIC_SHOP
                  }), !ws && (0, Ks.jsx)(qE, {
                    show: xs === nj.u.COSMETIC_SHOP
                  }), (0, Ks.jsx)(PE, {
                    show: xs === nj.u.SOCIAL
                  }), (0, Ks.jsx)(sN, {
                    show: xs === nj.u.SEASON_PASS
                  }), YN && xs === nj.G && (0, Ks.jsx)(fs.Suspense, {
                    fallback: null,
                    children: (0, Ks.jsx)(YN.Body, {})
                  })]
                }), (0, Ks.jsx)(fs.Suspense, {
                  fallback: null,
                  children: (0, Ks.jsx)(GN.f, {})
                }), !(0, gs.isMobileApp)() && (0, BN.l)() && (0, bB.h)(Es.getPlayerRanks()) && (0, Ks.jsx)(SB.e, {
                  ref: Ss,
                  className: Ys()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Zs
                  }),
                  show: Ts,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Ks.jsx)(cE.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Ss
                    },
                    showing: Us && Ts,
                    verticalAlign: "center",
                    horizontalAlign: Zs ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36762: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls,
      g: () => Fs
    });
    xs(36765);
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1418),
      Xs = xs(1774),
      rs = xs(4072),
      Es = xs(1676),
      qs = xs(3808),
      Ns = xs(4824),
      Ks = xs(3441),
      ws = xs(1518);

    function Ls(ss) {
      let {
        endsAt: ds,
        className: xs,
        children: fs
      } = ss;
      return (0, ws.jsxs)("span", {
        className: Gs()("NewPlayerDealClock", xs),
        children: [(0, ws.jsx)(Es.e, {
          name: "hourglass"
        }), (0, ws.jsx)(rs.h, {
          toTime: ds
        }), fs]
      })
    }

    function Vs(ss) {
      let {
        offered: ds,
        needsLogin: xs,
        busy: fs,
        highlight: Bs,
        lit: rs,
        onBuy: Es
      } = ss;
      const {
        t: Ls
      } = (0, Ys.I)(), {
        pack: Vs
      } = ds, Fs = (0, Ns.f)(ds.package);
      return (0, ws.jsxs)("div", {
        className: Gs()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Bs
        }),
        children: [(0, ws.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [rs && (0, ws.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, ws.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, ws.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ws.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, ws.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, ws.jsx)("img", {
            src: Ks.c[ds.tier],
            alt: "",
            draggable: !1
          }), (0, ws.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Ls("newPlayerDeal:tag")
          })]
        }), (0, ws.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, ws.jsx)(qs.c, {
            className: "NewPlayerDealPackAmount",
            amount: Vs.gems
          }), (0, ws.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Ls("newPlayerDeal:split", {
              usual: Vs.usualGems.toLocaleString(),
              bonus: (Vs.gems - Vs.usualGems).toLocaleString()
            })
          })]
        }), (0, ws.jsx)(Xs.l, {
          className: "NewPlayerDealBuy",
          loading: fs,
          onClick: Es,
          ariaLabel: Ls("newPlayerDeal:buyLabel", {
            amount: Vs.gems.toLocaleString(),
            price: Fs
          }),
          children: Ls(xs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Fs
          })
        })]
      })
    }

    function Fs(ss) {
      let {
        view: ds,
        needsLogin: xs,
        busy: Bs,
        highlight: Xs,
        lit: rs = !1,
        limitBelow: Es = !0,
        onBuy: qs
      } = ss;
      const {
        t: Ns
      } = (0, Ys.I)();
      return (0, ws.jsxs)("div", {
        className: Gs()("NewPlayerDealPacks", ds.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ds.packs.map(((ss, ds) => (0, ws.jsxs)(fs.Fragment, {
          children: [ds > 0 && (0, ws.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, ws.jsx)("i", {})
          }), (0, ws.jsx)(Vs, {
            offered: ss,
            needsLogin: xs,
            busy: Bs,
            highlight: Xs === ss.pack.packageId,
            lit: rs,
            onBuy: () => {
              qs(ss)
            }
          })]
        }, ss.pack.packageId))), Es && (0, ws.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, ws.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Ns("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36769: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => es,
      e: () => Ss
    });
    xs(36765);
    var fs = xs(4813),
      Bs = xs(1807),
      Gs = xs(4801),
      Ys = xs(4775),
      Xs = xs(4291),
      rs = xs(4304),
      Es = xs(1418),
      qs = xs(1636),
      Ns = xs(1331),
      Ks = xs(1774),
      ws = xs(1676),
      Ls = xs(3808),
      Vs = xs(4095),
      Fs = xs(4044),
      is = xs(4050),
      Os = xs(4059),
      ps = xs(1518);
    const us = new Xs.d(rs.getBillingClient, rs.addPurchaseRecordListener);

    function gs(ss, ds) {
      null !== ss && (0, Fs.p)(ss) || ((0, Bs.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ds.pack.packageId}`
      }), null !== ss && (0, Fs.u)(ss), es(ds.pack.gems))
    }

    function es(ss) {
      qs.NotificationProvider.showCustomPopup({
        body: ds => (0, ps.jsx)(Rs, {
          gems: ss,
          close: ds
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Rs(ss) {
      let {
        gems: ds,
        close: xs
      } = ss;
      const {
        t: fs
      } = (0, Es.I)();
      return (0, ps.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, ps.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, ps.jsx)(ws.e, {
            name: "circle-check"
          }), (0, ps.jsx)(Ls.c, {
            amount: ds
          }), (0, ps.jsx)("span", {
            children: fs("newPlayerDeal:added")
          })]
        }), (0, ps.jsx)(Ks.l, {
          className: "NewPlayerDealAddedOk",
          onClick: xs,
          children: fs("general:ok")
        })]
      })
    }

    function Ss(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: xs
      } = (0, Ns.d)(), Bs = (ss, xs) => {
        ds(), (0, Gs.c)(ss, xs, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Xs,
        notice: Es,
        buy: qs
      } = (0, Ys.e)(Bs), Ks = (0, rs.usePageBillingEligible)(xs), ws = (0, is.k)(), Ls = null === ws ? !Ks : ws.guest && !xs.isLoggedIn();
      return {
        purchaseUnderWay: Xs,
        notice: Es,
        needsLogin: Ls,
        buyPack: function(ds, Gs) {
          (0, Fs.D)("new_player_deal.buy", (0, Os.d)(ds.arm, ss, Gs.pack.packageId)), null === ws ? qs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(Gs), null, "newPlayerDeal", {
            followPending: !1
          }).then((ss => {
            ! function(ss, ds, xs) {
              const Bs = (0, Fs.c)(ds);
              switch (ss.kind) {
                case "completed":
                  gs(Bs, xs);
                  break;
                case "pending":
                case "blocked":
                  us.followForPage(ss.intentId, (() => {
                    Vs.premiumCurrencyWalletStore.refresh(), gs(Bs, xs)
                  }));
                  break;
                case "unknownPackage":
                  (0, Fs.K)(ds, null);
                  break;
                case "failed":
                  ss.errorKey === fs.d.newPlayerDealUnavailable && (0, Fs.K)(ds, null)
              }
            }(ss, xs, Gs)
          })) : Ls ? Bs(Gs.pack.packageId, null) : gs((0, Fs.c)(xs), Gs)
        }
      }
    }
  },
  36681: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(1807),
      Bs = xs(1805),
      Gs = xs(2515),
      Ys = xs(2307),
      Xs = xs(1518);

    function rs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Es(ss) {
      var ds, xs;
      let {
        title: Es,
        buttonText: qs,
        onClick: Ns,
        analyticsClick: Ks,
        touchPressOn: ws
      } = ss;
      return (0, Xs.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, fs.getAnalyticsClickAttributes)(Ks),
        ...ws ? (0, Bs.f)(Ns, ws) : {
          onClick: Ns
        },
        children: [(0, Xs.jsx)(Gs.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Xs.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Xs.jsx)(Ys.e, {
            text: null !== (ds = rs(Es)) && void 0 !== ds ? ds : ""
          })
        }), (0, Xs.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Xs.jsx)(Ys.e, {
            text: null !== (xs = rs(qs)) && void 0 !== xs ? xs : ""
          })
        })]
      })
    }
  },
  36522: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(6048),
      Ys = xs(1418),
      Xs = xs(1676),
      rs = xs(1774),
      Es = xs(1831),
      qs = xs(1636),
      Ns = xs(3971),
      Ks = xs(1518);
    const ws = {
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

    function Ls(ss) {
      let {
        platform: ds
      } = ss;
      const xs = "youtube" === ds;
      return (0, Ks.jsxs)("span", {
        className: Bs()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: xs
        }),
        children: [xs && (0, Ks.jsx)(Ns.d, {
          variant: "white"
        }), !xs && (0, Ks.jsx)(Xs.e, {
          name: ws[ds].icon,
          kit: "brands"
        })]
      })
    }

    function Vs(ss) {
      let {
        platform: ds,
        link: xs,
        editable: fs,
        userContext: Bs,
        onLinksUpdated: Ns
      } = ss;
      const {
        t: Vs
      } = (0, Ys.I)(), Fs = ws[ds];
      if (!xs && !fs) return null;

      function is() {
        var ss;
        if (!Bs || !Ns) return;
        qs.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Fs.name
            }
          },
          prefixText: Gs.A[ds],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === xs || void 0 === xs ? void 0 : xs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: xs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await Es.b.setSocialLink(Bs, ds, ss.value) : await Es.b.clearSocialLink(Bs, ds), Ns()
          } catch (xs) {
            console.error("Failed to update social link", xs), qs.NotificationProvider.showAlertPopup({
              title: xs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (xs) {
        const ss = `@${xs.handle}`;
        return (0, Ks.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Fs.color
          },
          href: xs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ks.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ks.jsx)(Ls, {
              platform: ds
            }), (0, Ks.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ks.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), fs && (0, Ks.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, rs.ib)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), is()
            },
            children: (0, Ks.jsx)(Xs.e, {
              name: "pen-to-square"
            })
          }), !fs && (0, Ks.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ks.jsx)(Xs.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ks.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Fs.color
        },
        ...(0, rs.ib)(),
        onClick: () => {
          is()
        },
        children: [(0, Ks.jsx)(Ls, {
          platform: ds
        }), (0, Ks.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ks.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Fs.name
          }), (0, Ks.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Vs("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ks.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ks.jsx)(Xs.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Fs(ss) {
      let {
        socialLinks: ds,
        editable: xs = !1,
        userContext: fs,
        onLinksUpdated: Bs
      } = ss;
      if (!xs && 0 === ds.length) return null;
      const Ys = new Map(ds.map((ss => [ss.platform, ss]))),
        Xs = xs ? Gs.x : ds.map((ss => ss.platform));
      return (0, Ks.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ks.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Xs.map((ss => (0, Ks.jsx)(Vs, {
            platform: ss,
            link: Ys.get(ss),
            editable: xs,
            userContext: fs,
            onLinksUpdated: Bs
          }, ss)))
        })
      })
    }
  },
  36720: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1518);

    function Ys(ss) {
      let {
        owned: ds,
        total: xs
      } = ss;
      return xs <= 1 ? null : (0, Gs.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: xs
        }, ((ss, xs) => (0, Gs.jsx)("span", {
          className: Bs()("TierPip", {
            Filled: xs < ds
          })
        }, xs)))
      })
    }
  },
  36753: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(66),
      Bs = xs(5313);

    function Gs() {
      const [ss, ds] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        let ss = !0;
        return (0, Bs.g)().then((() => {
          ss && ds(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  36785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(2367),
      Bs = xs(1831);
    const Gs = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, ds) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [fs, Bs] of ds) this.pending.set(fs, Bs);
        if (null !== this.timer) return;
        const xs = this.lastSentAt + 1100 - Date.now();
        xs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const ds = Array.from(this.pending, (ss => {
          let [ds, xs] = ss;
          return {
            pj: ds,
            uj: xs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Bs.b.updateCosmetics(ss, ds).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ys(ss, ds) {
      for (const [xs, fs] of ds) ss.setPlayerCosmetics(xs, fs);
      if (null === fs.gameBridge.latest("connectedGame").websocketUrl) Gs.save(ss, ds);
      else
        for (const [xs, Bs] of ds) fs.gameBridge.send("updateMyCosmetic", {
          pj: xs,
          uj: Bs
        })
    }
  },
  36793: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      e: () => Ls,
      h: () => qs,
      j: () => is,
      k: () => Es,
      l: () => Ns,
      o: () => Vs,
      r: () => ws
    });
    var fs = xs(3491),
      Bs = xs(1886),
      Gs = xs(3499),
      Ys = xs(1890),
      Xs = xs(36802),
      rs = xs(776);

    function Es(ss, ds, xs) {
      return !(0, fs.w)(ss, ds) && !(0, fs.J)(ss, ds, xs)
    }

    function qs(ss, ds, xs, fs) {
      return Object.entries(ss).filter((ss => {
        let [Bs, Gs] = ss;
        return ds[Bs] !== Gs && !Es(Bs, Gs, xs) && !fs(Bs, Gs)
      }))
    }

    function Ns(ss, ds) {
      return !(0, fs.F)(ss, ds)
    }

    function Ks(ss) {
      return Object.entries(ss).filter((ss => {
        let [ds, xs] = ss;
        return !(0, fs.w)(ds, xs)
      }))
    }

    function ws(ss, ds) {
      return Ns(ss, ds) && Ks(ss).some((ss => {
        let [xs, Bs] = ss;
        return (0, fs.J)(xs, Bs, ds)
      }))
    }

    function Ls(ss) {
      return Bs.h.find((ds => (0, Bs.d)(ds) === ss))
    }

    function Vs(ss, ds) {
      return Bs.m.includes(ss) && null === (0, fs.n)(ss, ds)
    }

    function Fs(ss, ds, xs) {
      var Bs;
      if (!Es(ss, ds, xs)) return null;
      const Ys = (0, Gs.l)(ss, ds).cosmeticPack;
      return Vs(Ys, xs) ? Ys : null !== (Bs = (0, fs.f)(ss, ds).find((ss => Vs(ss, xs)))) && void 0 !== Bs ? Bs : null
    }

    function is(ss, ds, xs) {
      const Gs = function(ss, ds) {
          for (const [Bs, Gs] of Object.entries(Ys.d)) {
            var xs;
            if (!(0, Xs.g)(Gs.cosmetics, ss) || !Ns(Gs.cosmetics, ds)) continue;
            const Ys = null !== (xs = Ls(Bs)) && void 0 !== xs ? xs : Gs.cosmeticPack;
            if (Object.entries(Gs.cosmetics).every((ss => {
                let [xs, Bs] = ss;
                return !Es(xs, Bs, ds) || (0, fs.b)(Ys, xs, Bs)
              })) && Vs(Ys, ds)) return Ys
          }
          return null
        }(ds, xs),
        qs = null === Gs ? [] : [{
          kind: "characters",
          pack: Gs
        }],
        Ks = "characters" === ss ? rs.v : [ss, ...rs.v.filter((ds => ds !== ss))];
      for (const Ys of Ks) {
        const ss = ds[Ys];
        if (void 0 === ss || null !== Gs && (0, fs.b)(Gs, Ys, ss)) continue;
        const Xs = Fs(Ys, ss, xs);
        if (null === Xs) continue;
        const rs = void 0 === (0, Bs.d)(Xs) ? -1 : qs.findIndex((ss => ss.pack === Xs)); - 1 === rs ? qs.push({
          kind: Ys,
          pack: Xs
        }) : qs[rs] = {
          kind: "characters",
          pack: Xs
        }
      }
      return qs
    }
  },
  36609: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs,
      d: () => Ls
    });
    xs(36612);
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(36600);

    function Xs(ss, ds) {
      return Math.max(1, Math.round(ss * ds))
    }

    function rs(ss, ds) {
      const xs = ds * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        fs = function(ss, ds) {
          if (ss.lines) return Xs(ss.lineThickness, ds) % 2;
          if (ss.dot) return Xs(ss.dotSize, ds) % 2;
          return Es(ss, ds) % 2
        }(ss, ds),
        Bs = qs(ss.lineThickness * xs, fs),
        Gs = Xs(ss.lineLength, xs),
        Ys = Math.round(ss.gap * xs),
        rs = ss.outline > 0 ? Xs(ss.outline, xs) : 0,
        Ks = [];
      if (ss.lines && (Ks.push({
          x: Bs + Ys,
          y: 0,
          w: Gs,
          h: Bs,
          arm: "right"
        }), Ks.push({
          x: -Ys - Gs,
          y: 0,
          w: Gs,
          h: Bs,
          arm: "left"
        }), Ks.push({
          x: 0,
          y: Bs + Ys,
          w: Bs,
          h: Gs,
          arm: "down"
        }), ss.tStyle || Ks.push({
          x: 0,
          y: -Ys - Gs,
          w: Bs,
          h: Gs,
          arm: "up"
        }), 0 === Ys && Ks.push({
          x: 0,
          y: 0,
          w: Bs,
          h: Bs
        })), ss.dot) {
        const ds = qs(ss.dotSize * xs, fs),
          Gs = ss.lines && 0 === Ys && ss.dotSize > ss.lineThickness ? Math.max(ds, Bs + 2) : ds,
          Xs = (Bs - Gs) / 2;
        Ks.push({
          x: Xs,
          y: Xs,
          w: Gs,
          h: Gs
        })
      }
      const ws = Ks.map((ss => ({
        ...ss,
        x: ss.x - rs,
        y: ss.y - rs,
        w: ss.w + 2 * rs,
        h: ss.h + 2 * rs
      })));
      let Ls = null,
        Vs = null;
      if (ss.circle) {
        const ds = Xs(ss.circleThickness, xs),
          Gs = function(ss, ds) {
            return ss + (ss % 2 === ds ? 0 : 1)
          }(Es(ss, xs), fs),
          Ys = (Bs - Gs) / 2;
        Ls = Ns(Ys, Gs, ds), rs > 0 && (Vs = Ns(Ys - rs, Gs + 2 * rs, ds + 2 * rs))
      }
      return {
        cell: Bs,
        fills: Ks,
        outlines: rs > 0 ? ws : [],
        ring: Ls,
        ringOutline: Vs
      }
    }

    function Es(ss, ds) {
      return Math.round(ss.circleRadius * ds * 2 + Xs(ss.circleThickness, ds))
    }

    function qs(ss, ds) {
      return Math.max(2 - ds, 2 * Math.round((ss - ds) / 2) + ds)
    }

    function Ns(ss, ds, xs) {
      const fs = 2 * xs >= ds - 1;
      return {
        x: ss,
        y: ss,
        size: ds,
        border: Math.min(xs, Math.floor(ds / 2)),
        filled: fs
      }
    }
    var Ks = xs(1518);
    const ws = 1.4;

    function Ls(ss, ds) {
      return ss && ds ? `scale(${ws})` : "scale(1)"
    }

    function Vs(ss) {
      return "classic" === ss.settings.style ? (0, Ks.jsx)(Os, {
        ...ss
      }) : (0, Ks.jsx)(bs, {
        ...ss
      })
    }
    const Fs = .125;

    function is(ss, ds) {
      const xs = {};
      if (ss.color !== Ys.e.color && (xs.color = (0, Ys.i)(ss.color)), ss.opacity !== Ys.e.opacity && (xs.opacity = ss.opacity / 100), ss.outline !== Ys.e.outline || ss.outlineColor !== Ys.e.outlineColor) {
        const ds = ss.outline,
          fs = (0, Ys.i)(ss.outlineColor);
        xs.textShadow = ds > 0 ? `-${ds}px 0 ${fs}, 0 ${ds}px ${fs}, ${ds}px 0 ${fs}, 0 -${ds}px ${fs}` : "none"
      }
      if (ss.size !== Ys.e.size) {
        const fs = ss.size / 100;
        xs.fontSize = ds ? `calc(max(1.3rem, 18px) * ${fs})` : `calc(1.3rem * ${fs})`, xs.marginTop = `-${Fs}em`, xs.transformOrigin = `50% calc(50% + ${Fs}em)`
      }
      return xs
    }

    function Os(ss) {
      let {
        settings: ds,
        touch: xs,
        inPreview: fs,
        inEditor: Gs,
        pressed: Ys = !1,
        pressRef: Xs
      } = ss;
      return (0, Ks.jsx)("div", {
        className: Bs()("Crosshair", {
          Touch: xs,
          CrosshairInPreview: fs,
          CrosshairInEditor: Gs || fs
        }),
        ref: Xs,
        style: {
          transform: Ls(Ys, ds.growOnClick),
          ...is(ds, xs)
        },
        children: "+"
      })
    }

    function ps(ss, ds) {
      return ss / ds + "px"
    }

    function us(ss, ds, xs, fs) {
      return {
        ...Rs(ss, ds, xs),
        width: ps(ss.w, xs),
        height: ps(ss.h, xs),
        background: fs
      }
    }

    function gs(ss, ds, xs) {
      return {
        left: ps(ss.x, ds),
        top: ps(ss.y, ds),
        width: ps(ss.size, ds),
        height: ps(ss.size, ds),
        borderWidth: ps(ss.border, ds),
        borderColor: xs,
        background: ss.filled ? xs : void 0
      }
    }
    const es = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Rs(ss, ds, xs) {
      const [fs, Bs] = ss.arm ? es[ss.arm] : [0, 0], Gs = Math.round(ds * xs);
      return {
        left: ps(ss.x + fs * Gs, xs),
        top: ps(ss.y + Bs * Gs, xs)
      }
    }

    function Ss(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function bs(ss) {
      let {
        settings: ds,
        inPreview: xs,
        inEditor: fs,
        pressed: Xs = !1,
        spread: Es,
        spreadRef: qs
      } = ss;
      const Ns = (0, Gs.useRef)(null),
        {
          box: Ls,
          dpr: Vs
        } = function(ss) {
          const [ds, xs] = (0, Gs.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Gs.useLayoutEffect)((() => {
            const ds = ss.current;
            if (!ds) return;
            const fs = () => {
              const ss = ds.getBoundingClientRect(),
                fs = window.devicePixelRatio || 1;
              xs((ds => ds.dpr === fs && ds.box.left === ss.left && ds.box.top === ss.top && ds.box.width === ss.width && ds.box.height === ss.height ? ds : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: fs
              }))
            };
            fs();
            const Bs = new ResizeObserver(fs);
            return Bs.observe(ds), window.addEventListener("resize", fs), window.addEventListener("scroll", fs, !0), () => {
              Bs.disconnect(), window.removeEventListener("resize", fs), window.removeEventListener("scroll", fs, !0)
            }
          }), [ss]), ds
        }(Ns),
        Fs = (0, Gs.useRef)(Vs);
      Fs.current = Vs;
      const is = rs(ds, Vs, Xs && ds.growOnClick ? ws : 1),
        Os = function(ss, ds, xs) {
          const fs = Math.round((ss.left + ss.width / 2) * xs - ds / 2),
            Bs = Math.round((ss.top + ss.height / 2) * xs - ds / 2);
          return {
            x: fs / xs - ss.left,
            y: Bs / xs - ss.top
          }
        }(Ls, is.cell, Vs),
        ps = (0, Ys.i)(ds.color),
        es = (0, Ys.i)(ds.outlineColor),
        bs = (0, Gs.useRef)(0);
      (0, Gs.useLayoutEffect)((() => {
        if (qs) return qs.current = ss => {
          var ds;
          bs.current = ss, null === (ds = Ns.current) || void 0 === ds || ds.querySelectorAll("[data-arm]").forEach((ds => {
            Object.assign(ds.style, Rs(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(ds), ss, Fs.current))
          }))
        }, () => {
          qs.current = null
        }
      }), [qs]);
      const Ws = null !== Es && void 0 !== Es ? Es : bs.current;
      return (0, Ks.jsx)("div", {
        ref: Ns,
        className: Bs()("CrosshairShapes", {
          CrosshairInPreview: xs,
          CrosshairInEditor: fs || xs,
          CrosshairSpreads: void 0 !== qs
        }),
        children: (0, Ks.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Os.x,
            top: Os.y,
            opacity: ds.opacity / 100
          },
          children: (0, Ks.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [is.ringOutline && (0, Ks.jsx)("div", {
              className: "CrosshairRing",
              style: gs(is.ringOutline, Vs, es)
            }), is.outlines.map(((ss, ds) => (0, Ks.jsx)("div", {
              className: "CrosshairPart",
              ...Ss(ss),
              style: us(ss, Ws, Vs, es)
            }, `o${ds}`))), is.ring && (0, Ks.jsx)("div", {
              className: "CrosshairRing",
              style: gs(is.ring, Vs, ps)
            }), is.fills.map(((ss, ds) => (0, Ks.jsx)("div", {
              className: "CrosshairPart",
              ...Ss(ss),
              style: us(ss, Ws, Vs, ps)
            }, `f${ds}`)))]
          })
        })
      })
    }
  },
  36615: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs,
      g: () => Fs,
      j: () => Vs
    });
    var fs = xs(36600);
    const Bs = "XH1-",
      Gs = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ys = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Xs = ["color", "outlineColor"],
      rs = 1 + 3 * Xs.length + Ys.length + 1,
      Es = Math.ceil(8 * rs / Math.log2(62)),
      qs = Bs.length + Es;

    function Ns(ss) {
      let ds = 90;
      for (const xs of ss) ds = 31 * ds + xs & 255;
      return ds
    }
    const Ks = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      ws = BigInt(Ks.length);

    function Ls(ss, ds) {
      let xs = 0n;
      for (const Bs of ss) {
        const ss = Ks.indexOf(Bs);
        if (ss < 0) return null;
        xs = xs * ws + BigInt(ss)
      }
      if (xs >> BigInt(8 * ds) !== 0n) return null;
      const fs = [];
      for (let Bs = 0; Bs < ds; Bs++) fs.unshift(Number(0xffn & xs)), xs >>= 8n;
      return fs
    }

    function Vs(ss) {
      let ds = "shapes" === ss.style ? 1 : 0;
      Gs.forEach(((xs, fs) => {
        ss[xs] && (ds |= 1 << fs + 1)
      }));
      const xs = [ds];
      for (const Bs of Xs) {
        const ds = (0, fs.h)(Bs, ss[Bs]);
        xs.push(ds >> 16 & 255, ds >> 8 & 255, 255 & ds)
      }
      for (const Bs of Ys) {
        const {
          min: ds,
          step: Gs
        } = fs.b[Bs];
        xs.push(Math.round(((0, fs.h)(Bs, ss[Bs]) - ds) / Gs))
      }
      return xs.push(Ns(xs)), Bs + function(ss, ds) {
        let xs = 0n;
        for (const Bs of ss) xs = xs << 8n | BigInt(Bs);
        let fs = "";
        for (let Bs = 0; Bs < ds; Bs++) fs = Ks[Number(xs % ws)] + fs, xs /= ws;
        return fs
      }(xs, Es)
    }

    function Fs(ss) {
      for (const ds of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Es}})`, "gi"))) {
        const ss = is(Ls(ds[1], rs));
        if (ss) return ss
      }
      return null
    }

    function is(ss) {
      if (!ss || ss.length !== rs || Ns(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const ds = ss[0],
        xs = {
          ...fs.e,
          style: 1 & ds ? "shapes" : "classic"
        };
      Gs.forEach(((ss, fs) => {
        xs[ss] = 0 !== (ds & 1 << fs + 1)
      }));
      let Bs = 1;
      for (const fs of Xs) xs[fs] = ss[Bs] << 16 | ss[Bs + 1] << 8 | ss[Bs + 2], Bs += 3;
      for (const Gs of Ys) {
        const {
          min: ds,
          step: Ys
        } = fs.b[Gs];
        xs[Gs] = (0, fs.h)(Gs, ds + ss[Bs] * Ys), Bs++
      }
      return xs
    }
  },
  36600: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Bs,
      h: () => Gs,
      i: () => Es,
      k: () => rs,
      o: () => qs,
      r: () => Xs,
      t: () => Ys
    });
    const fs = {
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
      Bs = Object.freeze({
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

    function Gs(ss, ds) {
      var xs;
      const {
        min: Gs,
        max: Ys,
        step: Xs
      } = fs[ss];
      if (!Number.isFinite(ds)) return Bs[ss];
      const rs = (null !== (xs = String(Xs).split(".")[1]) && void 0 !== xs ? xs : "").length,
        Es = Number((Math.round(ds / Xs) * Xs).toFixed(rs));
      return Math.min(Ys, Math.max(Gs, Es))
    }

    function Ys(ss, ds, xs) {
      const fs = "number" === typeof xs ? Gs(ds, xs) : xs;
      return {
        ...ss,
        [ds]: fs
      }
    }

    function Xs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Bs).every((fs => xs.includes(fs) || ss[fs] === ds[fs]))
    }

    function rs(ss) {
      return Xs(ss, Bs)
    }

    function Es(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function qs(ss) {
      const ds = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return ds ? parseInt(ds[1], 16) : null
    }
  },
  36621: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ns,
      e: () => Ks
    });
    var fs = xs(66),
      Bs = xs(31),
      Gs = xs(36615),
      Ys = xs(36600);
    const Xs = "crosshairCode";
    let rs = null;
    const Es = new Set;

    function qs() {
      if (null === rs) {
        var ss;
        const ds = Bs.i.getItem(Xs);
        rs = null !== (ss = "string" === typeof ds ? (0, Gs.g)(ds) : null) && void 0 !== ss ? ss : Ys.e
      }
      return rs
    }

    function Ns(ss) {
      rs = ss, (0, Ys.k)(ss) ? Bs.i.removeItem(Xs) : Bs.i.setItem(Xs, (0, Gs.j)(ss));
      for (const ds of Es) ds()
    }

    function Ks() {
      const [ss, ds] = (0, fs.useState)(qs);
      return (0, fs.useEffect)((() => {
        const ss = () => {
          ds(qs())
        };
        return ss(), xs = ss, Es.add(xs), () => {
          Es.delete(xs)
        };
        var xs
      }), []), ss
    }
  },
  36723: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => Ys,
      j: () => Gs
    });
    var fs = xs(66);
    const Bs = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var ds;
        return null !== (ds = this.inFlight.get(ss)) && void 0 !== ds ? ds : 0
      }
      setInFlight(ss, ds) {
        this.getInFlight(ss) !== ds && (this.inFlight.set(ss, ds), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = this.landings.get(ss)) || void 0 === xs ? void 0 : xs.at(-1)) && void 0 !== ds ? ds : null
      }
      hasLanding(ss, ds) {
        var xs, fs;
        return null !== (xs = null === (fs = this.landings.get(ss)) || void 0 === fs ? void 0 : fs.includes(ds)) && void 0 !== xs && xs
      }
      addLanding(ss, ds) {
        var xs;
        const fs = null !== (xs = this.landings.get(ss)) && void 0 !== xs ? xs : [];
        return this.landings.set(ss, [...fs, ds]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== ds))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Gs(ss, ds) {
      const [xs, Gs] = (0, fs.useState)((() => Bs.getInFlight(ss)));
      return (0, fs.useLayoutEffect)((() => {
        const ds = () => {
          Gs(Bs.getInFlight(ss))
        };
        return ds(), Bs.subscribe(ds)
      }), [ss]), Math.max(0, ds - xs)
    }

    function Ys(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, fs.useLayoutEffect)((() => {
        if (xs) return Bs.addLanding(ss, ds.current)
      }), [ss, ds, xs])
    }
  },
  36638: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Ys,
      m: () => rs,
      n: () => Es,
      o: () => Xs
    });
    var fs = xs(117),
      Bs = xs(2116);
    const Gs = ".bloxdreplay",
      Ys = "application/octet-stream";

    function Xs() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Gs}`
    }

    function rs() {
      return !(0, fs.isMobileApp)()
    }

    function Es(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs();
      return (0, Bs.d)(new Blob([ss], {
        type: Ys
      }), ds), ds
    }
  },
  36843: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      i: () => Gs
    });
    var fs = xs(10999);
    let Bs = {
      open: async () => {
        throw new Error(fs.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Gs(ss) {
      Bs = ss
    }

    function Ys() {
      return Bs
    }
  },
  10999: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Es,
      h: () => qs,
      k: () => rs
    });
    var fs = xs(19);
    const Bs = 1500,
      Gs = 1e3,
      Ys = {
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
      Xs = new Set(Object.values(Ys).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function rs(ss) {
      return ss instanceof Error && Xs.has(ss.message) ? ss.message : void 0
    }

    function Es(ss) {
      fs.k.EE("hideBottomMessage", ss.text)
    }

    function qs(ss) {
      var ds;
      const xs = null !== (ds = ss.timeoutMs) && void 0 !== ds ? ds : "Error" === ss.type ? Bs : Gs;
      fs.k.EE("showBottomMessage", {
        message: ss.text,
        timeoutLength: xs,
        type: ss.type
      })
    }
  },
  36595: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    var fs = xs(16);

    function Bs(ss, ds) {
      return ss && !ds
    }

    function Gs() {
      return Bs(fs.c.get("isTouchScreen"), fs.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6481: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      g: () => Gs,
      h: () => Bs
    });
    let fs = null;

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }

    function Ys(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  },
  36728: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => is,
      b: () => Gs,
      c: () => Bs,
      g: () => Xs,
      h: () => Ns,
      j: () => Es,
      n: () => Ys,
      o: () => Ls,
      q: () => Vs,
      s: () => Os,
      w: () => Ks,
      y: () => rs,
      z: () => qs
    });
    var fs = xs(456);
    const Bs = "bedwarsHud:",
      Gs = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Ys(ss) {
      if ("" !== ss) return {
        "--team": (0, fs.hb)(ss),
        "--teamText": (0, fs.jb)(ss)
      }
    }

    function Xs(ss) {
      return `${(0,fs.eb)(ss)} Bed`
    }

    function rs(ss) {
      const ds = /^_?(\w+) Bed$/.exec(ss);
      return ds ? (0, fs.V)(ds[1]) : null
    }

    function Es(ss, ds) {
      return ss(`${Bs}team_${ds}`)
    }

    function qs(ss, ds) {
      return [...ss.filter((ss => {
        let [xs] = ss;
        return xs === ds
      })), ...ss.filter((ss => {
        let [xs] = ss;
        return xs !== ds
      }))]
    }

    function Ns(ss, ds) {
      return ss(`${Bs}phase_${ds}`)
    }

    function Ks(ss) {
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
    const ws = new Set(["armour", "damage", "generator"]);

    function Ls(ss, ds, xs) {
      return ws.has(ds) ? ss(`${Bs}upgrade_${ds}`, {
        level: (0, fs.X)(xs)
      }) : ss("alarm" === ds && xs >= 2 ? `${Bs}upgrade_recallAlarm` : `${Bs}upgrade_${ds}`)
    }

    function Vs(ss) {
      return ss.chest ? null : Gs.map((ds => {
        let xs = 0;
        for (const Bs of ss.player) {
          var fs;
          if ((null === Bs || void 0 === Bs ? void 0 : Bs.name) === ds) xs += null !== (fs = Bs.amount) && void 0 !== fs ? fs : 1
        }
        return xs
      })).join(",")
    }

    function Fs(ss) {
      return ss.split(",").map(Number)
    }

    function is(ss, ds) {
      const xs = null === ds ? void 0 : Fs(ds);
      return Object.fromEntries(Gs.map(((ds, fs) => {
        var Bs;
        const Gs = ss[ds],
          Ys = null !== (Bs = null === Gs || void 0 === Gs ? void 0 : Gs.amount) && void 0 !== Bs ? Bs : 0,
          Xs = null === Gs || void 0 === Gs ? void 0 : Gs.inventoryAmount;
        return [ds, xs && void 0 !== Xs ? Math.max(0, Ys + xs[fs] - Xs) : Ys]
      })))
    }

    function Os(ss, ds) {
      const xs = Fs(ds);
      return Gs.every(((ds, fs) => {
        var Bs;
        return (null === (Bs = ss[ds]) || void 0 === Bs ? void 0 : Bs.inventoryAmount) === xs[fs]
      }))
    }
  },
  36551: (ss, ds, xs) => {
    function fs(ss, ds) {
      return ss && !ds
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  36572: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(1538);

    function Bs() {
      var ss, ds;
      return null !== (ss = null === (ds = screen.orientation) || void 0 === ds ? void 0 : ds.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Gs = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Bs() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Bs(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, fs.Zw)(new Error("Game view size held for 60 s"))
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
        let ds = !1;
        return () => {
          if (ds && this.isHeld()) return null;
          const xs = ss();
          return ds ||= null !== xs, xs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  36519: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Os,
      f: () => Es,
      j: () => Vs,
      l: () => Ls
    });
    var fs = xs(724),
      Bs = xs(1495),
      Gs = xs(1429),
      Ys = xs(1339),
      Xs = xs(2095);
    const rs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Es(ss) {
      return rs[ss]
    }

    function qs(ss) {
      return (0, Xs.e)(ss) ? "outdated" : ss instanceof fs.e ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Ns(ss, ds, xs) {
      return (0, Ys.postJsonWithMetricsCookiesAndJsonResponse)(`${Gs.clientSideServerUrls.indexUrl}${ds}`, xs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", ds, ss), {
        outcome: "failed",
        failure: qs(ss)
      })))
    }

    function Ks(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function ws(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function Ls(ss) {
      const ds = await Ns(ss, "/index/name/random", {});
      return Ks(ds) ? ds : "err" in ds ? ws(ds.err) : (ss.setPlayerName(ds.name), {
        outcome: "changed",
        name: ds.name
      })
    }
    async function Vs(ss, ds) {
      const xs = await Ns(ss, "/index/name/update", {
        name: ds
      });
      return Ks(xs) ? xs : "err" in xs ? ws(xs.err) : xs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(ds), {
        outcome: "changed",
        name: ds
      })
    }

    function Fs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const fs = 1 === ds ? 1 : 10 ** (ds - 1),
        Gs = String(fs + Math.floor(xs() * (10 ** ds - fs)));
      return `${ss.slice(0,Bs.i-ds)}${Gs}`
    }
    const is = [1, 2, 3, 4];
    async function Os(ss, ds) {
      const xs = await Vs(ss, ds);
      if ("taken" !== xs.outcome) return xs;
      for (const fs of is) {
        const xs = Fs(ds, fs),
          Bs = await Vs(ss, xs);
        if ("taken" !== Bs.outcome) return Bs
      }
      return {
        outcome: "taken"
      }
    }
  },
  36580: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => rs
    });
    var fs = xs(16);
    const Bs = 24,
      Gs = "farNametags",
      Ys = 1e5;

    function Xs() {
      var ss;
      return null === (ss = fs.c.get("showDistantNametags")) || void 0 === ss || ss
    }

    function rs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Gs),
          ds = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(ds) && ds >= 0 ? Math.min(ds, Ys) : null
      }()) && void 0 !== ss ? ss : Xs() ? 0 : Bs
    }
  },
  36589: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs,
      f: () => qs,
      j: () => Es
    });
    var fs = xs(898),
      Bs = xs(117),
      Gs = xs(793),
      Ys = xs(1008);
    const Xs = new Set(["mali_bifrost"]);

    function rs() {
      if (Ys.h) return;
      const ss = (0, Bs.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, Ys.d)("webgl_default")) return;
        return ss => "qualcomm" === (0, Bs.normaliseGpuVendor)((0, Gs.e)(ss).vendor)
      }
      const ds = (0, fs.o)();
      return null !== ds && Xs.has(ds) && !(0, Ys.d)("bifrost_webgl2") ? ss => (0, fs.n)((0, Gs.e)(ss).vendor, ds) : void 0
    }

    function Es(ss, ds) {
      return ss ? () => !0 : ds()
    }
    async function qs(ss) {
      try {
        const ds = Es(ss, rs),
          xs = navigator.gpu;
        if (void 0 === ds || void 0 === xs) return !1;
        const fs = await (0, Gs.q)(xs, {
          seed: !1,
          compatibility: ds
        });
        return "string" !== typeof fs && fs.compatibility && !(0, Gs.k)(fs.adapter)
      } catch (ds) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ds), !1
      }
    }
  },
  36730: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      d: () => Ys
    });
    const fs = [{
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

    function Bs(ss) {
      let ds, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const ds = ss < 0 ? "-" : "",
            xs = Math.abs(ss);
          return xs >= 10 ? `${ds}${xs.toFixed(1).replace(/\.0$/,"")}` : `${ds}${xs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ds = BigInt(Math.floor(ss))
      } else ds = ss;
      const Bs = ds < 0n ? -ds : ds,
        Gs = ds < 0n ? "-" : "",
        Ys = Bs.toString();
      if (Ys.length <= xs) return `${Gs}${Ys}`;
      const Xs = 3 * Math.floor((Ys.length - 1) / 3);
      if (Xs < 3) return `${Gs}${Ys}`;
      if (Xs > 3 * fs.length) {
        const ss = Ys[0],
          ds = Ys.slice(1, 3).replace(/0+$/, "");
        return `${Gs}${ds?`${ss}.${ds}`:ss}e${Ys.length-1}`
      }
      const {
        threshold: rs,
        suffix: Es
      } = fs[fs.length - Xs / 3], qs = Bs / rs, Ns = Number(1000n * (Bs % rs) / rs), Ks = Number(qs) + Ns / 1e3;
      let ws;
      return ws = Ks >= 100 ? Math.floor(Ks).toString() : Ks >= 10 ? Ks.toFixed(1).replace(/\.0$/, "") : Ks.toFixed(2).replace(/\.?0+$/, ""), `${Gs}${ws}${Es}`
    }
    const Gs = fs.map((ss => {
      let {
        threshold: ds,
        suffix: xs
      } = ss;
      return {
        threshold: Number(ds),
        suffix: xs
      }
    })).filter((ss => {
      let {
        threshold: ds
      } = ss;
      return Number.isFinite(ds)
    }));

    function Ys(ss) {
      const ds = Math.abs(ss),
        xs = ss < 0 ? "-" : "";
      for (const {
          threshold: fs,
          suffix: Bs
        }
        of Gs)
        if (ds >= fs) {
          const ss = ds / fs;
          if (ss >= 1e3) return `${xs}${ds.toExponential(2).replace("e+","e")}`;
          let Gs;
          return Gs = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${xs}${Gs}${Bs}`
        } return `${xs}${ds}`
    }
  },
  36673: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => Ks,
      h: () => Ns,
      k: () => Ys,
      n: () => Es,
      r: () => rs
    });
    var fs = xs(456);
    const Bs = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Gs = {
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

    function Ys(ss) {
      var ds;
      return null !== (ds = Gs[ss]) && void 0 !== ds ? ds : {
        translationKey: ""
      }
    }
    const Xs = {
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

    function rs(ss) {
      return Bs.includes(ss)
    }

    function Es(ss) {
      var ds;
      return !0 === (null === ss || void 0 === ss || null === (ds = ss.customAttributes) || void 0 === ds ? void 0 : ds.cannotEnchant)
    }

    function qs(ss, ds) {
      const {
        max: xs
      } = Xs[ss].at(-1);
      return ds <= xs
    }

    function Ns(ss) {
      const ds = Math.sin(ss / 80),
        xs = ss => {
          if (ss <= 0) return 0;
          if (ss > 1) return 1;
          let ds = 0;
          const xs = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let fs = 0; fs < xs.length; fs++) {
            ds += (fs % 2 === 0 ? 1 : -1) * xs[fs] * Math.pow(ss, 2 + fs) / (2 + fs)
          }
          return 72 * ds
        },
        fs = .3 - .78 * ds,
        Bs = .5 - .78 * ds,
        Gs = .6 - .7 * ds,
        Ys = .8 - .6 * ds;
      let Xs = xs(fs),
        rs = xs(Bs) - Xs,
        Es = xs(Gs) - rs - Xs,
        qs = xs(Ys) - Es - rs - Xs;
      fs < .041 && (rs /= 1 - Xs, Es /= 1 - Xs, qs /= 1 - Xs, Xs = 0), Bs < .041 && (Xs /= 1 - rs, Es /= 1 - rs, qs /= 1 - rs, rs = 0), Gs < .041 && (Xs /= 1 - Es, rs /= 1 - Es, qs /= 1 - Es, Es = 0), Ys < .041 && (Xs /= 1 - qs, rs /= 1 - qs, Es /= 1 - qs, qs = 0);
      return {
        commonProb: Xs,
        uncommonProb: rs,
        rareProb: Es,
        epicProb: qs,
        legendaryProb: 1 - (qs + Es + rs + Xs)
      }
    }

    function Ks(ss, ds) {
      const {
        min: xs,
        max: Bs
      } = Xs[ss][ds], Gs = fs.e.sampleUniformIntDistribution(xs, Bs, "includeMax");
      return {
        ...Ns(Gs),
        level: Gs
      }
    }
  },
  36778: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = 10
  },
  36656: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      g: () => Bs,
      k: () => Xs,
      l: () => Gs,
      o: () => Ys
    });
    const fs = 4194304,
      Bs = 16777216,
      Gs = 25,
      Ys = 4096,
      Xs = 8192
  },
  36647: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      h: () => rs,
      k: () => Bs,
      l: () => Xs,
      n: () => Ys,
      q: () => qs,
      s: () => Es,
      t: () => Ns
    });
    var fs = xs(36656);
    const Bs = "/v1/part",
      Gs = "/v1/finish",
      Ys = "/v1/release",
      Xs = "/v1/relay",
      rs = fs.d,
      Es = 6e4,
      qs = 15e3;

    function Ns(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  36612: () => {},
  36765: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);