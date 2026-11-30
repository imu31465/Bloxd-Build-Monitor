export const id = 93;
export const ids = [93];
export const modules = {
  35583: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      EverythingMenu: () => uH
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1260),
      ls = fs(1500),
      Fs = fs(2295),
      vs = fs(1602),
      Us = fs(1176),
      Hs = fs(1357);

    function as(ss) {
      return !!ss.iconElement || !!ss.faIcon
    }

    function Bs(ss) {
      var Qs;
      let {
        items: fs,
        link: Ts,
        onClick: ws,
        selectedItemId: Bs,
        className: Os,
        padStartsOnTab: As = !0
      } = ss;
      const {
        t: Ms
      } = (0, Ks.D)(), ys = (0, Us.g)(), es = [];
      for (const Ds of fs) {
        var ns;
        const ss = es[es.length - 1];
        var Ns;
        if (ss && ss.title === (null !== (ns = Ds.section) && void 0 !== ns ? ns : null)) ss.items.push(Ds);
        else es.push({
          title: null !== (Ns = Ds.section) && void 0 !== Ns ? Ns : null,
          items: [Ds]
        })
      }
      const cs = ys && fs.every(as);
      return (0, Hs.jsxs)("div", {
        className: Ds()("MenuSideBarBody", Os),
        "data-pad-tabs": "2",
        children: [es.map(((ss, Qs) => {
          var fs;
          return (0, Hs.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ss.title && (0, Hs.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Ms(ss.title)
            }), ss.items.map((ss => {
              var Qs;
              const fs = as(ss);
              return (0, Hs.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Bs === ss.id ? "true" : void 0,
                "data-pad-default-focus": As && Bs === ss.id || void 0,
                className: Ds()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Bs === ss.id
                }),
                onClick: () => {
                  ws(ss.id)
                },
                children: [fs && (0, Hs.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Qs = ss.iconElement) && void 0 !== Qs ? Qs : (0, Hs.jsx)(ls.e, {
                    name: ss.faIcon
                  })
                }), (!ys || !fs) && (0, Hs.jsx)("div", {
                  children: Ms(ss.title)
                }), ss.redDot && (0, Hs.jsx)(Fs.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ss.id)
            }))]
          }, null !== (fs = ss.title) && void 0 !== fs ? fs : Qs)
        })), Ts && (0, Hs.jsxs)("div", {
          ...(0, vs.X)(),
          "data-pad-destructive": null === (Qs = Ts.padDestructive) || void 0 === Qs || Qs || void 0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": cs ? Ms(Ts.title) : void 0,
          title: cs ? Ms(Ts.title) : void 0,
          onClick: Ts.onClick,
          children: [(0, Hs.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Hs.jsx)(ls.e, {
              name: Ts.faIcon
            })
          }), !cs && (0, Hs.jsx)("div", {
            children: Ms(Ts.title)
          }), !cs && (0, Hs.jsx)(ls.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Os = fs(3081),
      As = fs(1183),
      Ms = fs(3519),
      ys = fs(4531),
      es = fs(101),
      ns = fs(2147),
      Ns = fs(3382),
      cs = fs(3384),
      Gs = fs(1839),
      Cs = fs(1491),
      ks = fs(6123),
      hs = fs(20),
      Zs = fs(35590);

    function Ls(ss) {
      let {
        setApplySettingsCallback: Qs
      } = ss;
      const {
        clientEscMenuOptions: fs
      } = (0, hs.o)(["clientEscMenuOptions"]), [ws, Ds] = (0, Ts.useState)(!1), [Ks, ls] = (0, Ts.useState)(!1), [Fs, Us] = (0, Ts.useState)(6400), [as, Bs] = (0, Ts.useState)(3600), [Os, As] = (0, Ts.useState)(!1), [Ms, ys] = (0, Ts.useState)(!1);

      function es(ss) {
        const Qs = "screenshot" === ss ? ls : Ds;
        Qs(!0);
        const fs = Os ? "normals" : Ms ? "depth" : null;
        Zs.devTools.downloadScene(ss, {
          width: Fs,
          height: as,
          colouring: fs
        }).catch((ss => {
          console.error("Couldn't download the scene", ss)
        })).finally((() => {
          Qs(!1)
        }))
      }
      return (0, Hs.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Hs.jsx)(ks.c, {
          label: "Disable Ambient Occlusion",
          checked: fs.disableAmbientOcclusion,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ss
            }), Qs((() => ks.h))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Zs.devTools.supports("ambientLight") && (0, Hs.jsx)(ks.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: fs.ambientLightIntensity,
          onChange: ss => {
            Zs.devTools.setAmbientLightIntensity(ss).then((() => {
              hs.d.setClientEscMenuOptions({
                ambientLightIntensity: ss
              })
            })).catch((ss => {
              console.error("Couldn't set the ambient light", ss)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Zs.devTools.supports("weaponRaycasts") && (0, Hs.jsx)(ks.c, {
          label: "Show Weapon Raycasts",
          checked: fs.showWeaponRaycasts,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              showWeaponRaycasts: ss
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), Zs.devTools.supports("sceneDownload") && (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Hs.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Hs.jsx)(ks.c, {
              label: "Apply normal-based coloring",
              checked: Os,
              onClick: ss => {
                As(ss), ss && ys(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Hs.jsx)(ks.c, {
              label: "Apply depth-based coloring",
              checked: Ms,
              onClick: ss => {
                ys(ss), ss && As(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Hs.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Hs.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Hs.jsx)(Gs.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, Qs) => {
                  const fs = parseInt(ss) || 6400;
                  Us(fs)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Fs.toString()
              }), (0, Hs.jsx)("span", {
                children: "X"
              }), (0, Hs.jsx)(Gs.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ss, Qs) => {
                  const fs = parseInt(ss) || 3600;
                  Bs(fs)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: as.toString()
              })]
            }), (0, Hs.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Hs.jsxs)(vs.h, {
                onClick: () => {
                  es("screenshot")
                },
                disabled: Ks,
                children: [Ks && (0, Hs.jsx)(Cs.c, {}), "Download Screenshot"]
              }), (0, Hs.jsxs)(vs.h, {
                onClick: () => {
                  es("glb")
                },
                disabled: ws,
                children: [ws && (0, Hs.jsx)(Cs.c, {}), "Download GLB"]
              })]
            })]
          }), (0, Hs.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var ds = fs(128),
      ts = fs(1192),
      rs = fs(35600),
      us = fs(4300),
      Is = fs(1672),
      ps = fs(1338),
      xs = fs(1314),
      qs = fs(2271),
      ms = fs(1653),
      is = fs(351),
      Vs = fs(622),
      Es = fs(3108),
      zs = fs(3193);
    const Ys = "store:retiredRankEnds";

    function gs(ss) {
      let {
        until: Qs,
        className: fs
      } = ss;
      const {
        t: Ts,
        selectedLanguage: ws
      } = (0, Ks.D)(), Ds = new Date(Qs).toLocaleDateString((0, Ks.r)(ws.code, Ys), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, Hs.jsx)("span", {
        className: fs,
        children: Ts(Ys, {
          date: Ds
        })
      })
    }
    var bs = fs(3089),
      Ws = fs(4323),
      Xs = fs(3095),
      Rs = fs(1814),
      Ps = fs(4321);
    const os = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function Ss(ss, Qs) {
      return null !== Qs && void 0 !== Qs ? Qs : Ws.m[ss]
    }

    function sQ(ss, Qs) {
      let {
        store: fs,
        managementUrl: Ts
      } = ss;
      if (!(0, Ws.h)(fs)) return null;
      return {
        store: fs,
        url: fs === Qs || !(0, Xs.c)(Qs) ? Ss(fs, Ts) : null
      }
    }
    async function QQ() {
      try {
        return function(ss) {
          const Qs = new Map;
          for (const {
              store: fs,
              status: Ts,
              autoRenewStatus: ws,
              managementUrl: Ds
            }
            of Object.values(ss.subscriptions)) !(0, Ws.h)(fs) || (0, Ws.i)(Ts) || "willNotRenew" === ws || Qs.has(fs) || Qs.set(fs, Ss(fs, Ds));
          return Array.from(Qs, (ss => {
            let [Qs, fs] = ss;
            return {
              store: Qs,
              managementUrl: fs
            }
          }))
        }(await (0, Rs.l)((0, Ps.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ss) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ss), null
      }
    }
    var fQ = fs(4328),
      TQ = fs(202),
      wQ = fs(1796),
      DQ = fs(1326),
      KQ = fs(4351);

    function lQ(ss, Qs, fs) {
      const Ts = Vs.p[(0, Vs.k)(Vs.p, Qs)],
        ws = void 0 === Ts ? void 0 : (0, TQ.b)(ss.entitlements, Ts.entitlementId);
      return void 0 === ws || null === ws.expiresAt || (0, Ws.e)(ws) <= fs ? null : ws.willRenew && null === ws.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(ws.expiresAt, fs)
      } : {
        renews: !1,
        at: (0, Ws.e)(ws)
      }
    }
    var FQ = fs(4315);
    const vQ = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function UQ(ss) {
      return ss instanceof fQ.c && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof fQ.c && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing: a subscription action billing no longer offers:", ss), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ss), "store:subscriptionChangeFailed")
    }
    async function HQ() {
      try {
        var ss;
        const {
          offering: Qs
        } = await (0, Ps.getBillingClient)().getOfferings((0, Es.q)(Vs.d.id).placementId);
        return null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.packages.find(FQ.isPricedPackage)) && void 0 !== ss ? ss : null
      } catch (Qs) {
        return console.warn("Billing: loading the rank plan's price failed:", Qs), null
      }
    }

    function aQ(ss) {
      const {
        userContext: Qs
      } = (0, As.e)(), {
        superRankInfo: fs
      } = Qs, ws = (0, bs.usePurchasesAllowed)(), Ds = (0, is.Rc)(fs), Ks = ss && ws && (Ds || Qs.ranksMayChange), [ls, Fs] = (0, Ts.useState)(null), [vs, Us] = (0, Ts.useState)(!1), [Hs, as] = (0, Ts.useState)(!1), [Bs, Os] = (0, Ts.useState)(null);
      (0, Ts.useEffect)((() => {
        if (!Ks) return;
        let ss = !1;
        const fs = () => {
          Promise.all([(0, Ps.getBillingClient)().getSubscriptions(), HQ()]).then((fs => {
            let [Ts, ws] = fs;
            ss || (Fs({
              for: Qs,
              answer: Ts,
              pkg: ws
            }), Us(!1))
          }), (Qs => {
            console.error("Billing: loading the player's subscriptions failed:", Qs), ss || Us(!0)
          }))
        };
        fs();
        const Ts = wQ.d.addRefetchListener("billing", fs);
        return () => {
          ss = !0, Ts()
        }
      }), [Ks, Qs]);
      const Ms = Ks && Ds && null !== ls && ls.for === Qs ? function(ss, Qs, fs, Ts) {
        var ws;
        const {
          customerInfo: Ds,
          actions: Ks
        } = ss, ls = Vs.p[(0, Vs.k)(Vs.p, Qs)], Fs = void 0 === ls ? void 0 : (0, TQ.b)(Ds.entitlements, ls.entitlementId), vs = lQ(Ds, Qs, Ts);
        if (void 0 === Fs || null === vs) return null;
        const Us = Object.entries(Ds.subscriptions).find((ss => {
          let [, Qs] = ss;
          return Qs.productId === Fs.productId && Qs.store === Fs.store && !(0, Ws.i)(Qs.status)
        }));
        if (void 0 === Us) return null;
        const [Hs, as] = Us, Bs = (0, bs.getBillingStore)(), Os = (null === fs || void 0 === fs ? void 0 : fs.productId) === as.productId && as.store === Bs;
        return {
          key: Hs,
          tierId: Qs,
          info: as,
          actions: null !== (ws = (0, TQ.b)(Ks, Hs)) && void 0 !== ws ? ws : vQ,
          date: vs,
          pkg: Os ? fs : null,
          storePage: sQ(as, Bs)
        }
      }(ls.answer, fs.tier, ls.pkg, Date.now()) : null;
      return {
        subscription: Ms,
        loadFailed: Ks && Ds && vs,
        busy: Hs,
        errorKey: Bs,
        change: async function(ss) {
          if (null === Ms || Hs) return;
          as(!0), Os(null);
          const fs = (0, Ps.getBillingClient)();
          try {
            const Ts = await ("cancel" === ss ? fs.cancelSubscription(Ms.key) : fs.resumeSubscription(Ms.key));
            Fs({
              for: Qs,
              answer: Ts,
              pkg: Ms.pkg
            }), (0, KQ.f)()
          } catch (Ts) {
            Os(UQ(Ts))
          } finally {
            as(!1)
          }
        },
        openManagePage: async function() {
          if (null === Ms || Hs) return;
          const ss = window.open("", "_blank");
          as(!0), Os(null);
          try {
            const Qs = await (0, Ps.getBillingClient)().subscriptionManagementUrl(Ms.key, DQ.e.get().getCurrentLanguageCode());
            null === ss ? window.open(Qs, "_blank", "noopener") : (ss.opener = null, ss.location.href = Qs)
          } catch (Qs) {
            null === ss || void 0 === ss || ss.close(), Os(UQ(Qs))
          } finally {
            as(!1)
          }
        }
      }
    }
    var BQ = fs(1521),
      OQ = fs(4377);

    function AQ(ss, Qs) {
      return new Date(ss).toLocaleDateString(Qs, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function MQ(ss) {
      var Qs;
      let {
        showing: fs,
        className: Ts
      } = ss;
      const {
        t: ws,
        selectedLanguage: Fs
      } = (0, Ks.D)(), {
        subscription: Us,
        loadFailed: as,
        busy: Bs,
        errorKey: Os,
        change: As,
        openManagePage: Ms
      } = aQ(fs);
      if (as) return (0, Hs.jsx)("div", {
        className: Ds()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Ts),
        children: ws("store:subscriptionLoadFailed")
      });
      if (null === Us) return null;
      const {
        date: ys,
        info: es,
        actions: ns,
        pkg: Ns,
        storePage: cs
      } = Us, Gs = ys.renews ? "store:renewsOn" : "store:endsOn", Cs = AQ(ys.at, (0, Ks.r)(Fs.code, Gs)), ks = ws((0, Es.q)(Us.tierId).nameKey), hs = null !== es.billingIssueDetectedAt, Zs = null === cs ? null : ws("store:manageInStore", {
        store: os[cs.store]
      }), Ls = null !== (Qs = null === cs || void 0 === cs ? void 0 : cs.url) && void 0 !== Qs ? Qs : null;
      return (0, Hs.jsxs)("div", {
        className: Ds()("RankSubscriptionManage", Ts),
        children: [(0, Hs.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [ws(Gs, {
            date: Cs
          }), ys.renews && null !== Ns && (0, bs.subscriptionsSold)() && (0, Hs.jsxs)(Hs.Fragment, {
            children: [" \xb7 ", ws("store:pricePerMonth", {
              price: (0, OQ.g)(Ns)
            })]
          })]
        }), hs && (0, Hs.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Hs.jsx)(ls.e, {
            name: "triangle-exclamation"
          }), " ", ws("store:paymentFailing", {
            rank: ks
          })]
        }), null !== Zs && null === Ls && (0, Hs.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Zs
        }), (0, Hs.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Ls && (0, Hs.jsx)(vs.k, {
            onClick: () => {
              window.open(Ls, "_blank", "noopener")
            },
            children: Zs
          }), ns.manage && (0, Hs.jsx)(vs.k, {
            disabled: Bs,
            onClick: () => {
              Ms()
            },
            children: ws(hs ? "store:updatePayment" : "payments:manageSubscription")
          }), ns.resume && (0, Hs.jsx)(vs.h, {
            loading: Bs,
            onClick: () => {
              As("resume")
            },
            children: ws("store:resumeSubscription")
          }), ns.cancel && (0, Hs.jsx)(vs.J, {
            loading: Bs,
            onClick: () => {
              (async function(ss, Qs, fs) {
                const Ts = Date.now() >= ss.info.currentPeriodEnd;
                return !0 === await BQ.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Ts ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Qs
                    },
                    subtitle: {
                      rank: Qs,
                      date: fs
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(Us, ks, AQ(es.currentPeriodEnd, (0, Ks.r)(Fs.code, "store:cancelKeepsUntil"))).then((ss => {
                ss && As("cancel")
              }))
            },
            children: ws("store:cancelSubscription")
          })]
        }), null !== Os && (0, Hs.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: ws(Os)
        })]
      })
    }
    var yQ = fs(3211),
      eQ = fs(3788);

    function nQ(ss) {
      const {
        t: Qs,
        selectedLanguage: fs
      } = (0, Ks.D)(), {
        userContext: ws
      } = (0, As.e)(), {
        superRankInfo: Ds
      } = ws, ls = (0, bs.usePurchasesAllowed)(), Fs = ss && ((0, is.Rc)(Ds) || ws.ranksMayChange) && ls, {
        accountId: vs,
        data: Us
      } = (0, eQ.j)(KQ.d, Fs);
      if ((0, Ts.useEffect)((() => {
          if (Fs) return KQ.d.watchAccount(), wQ.d.addRefetchListener("billing", (ss => {
            "reconnected" === ss ? KQ.d.refreshAfterReconnect() : KQ.d.refresh()
          }))
        }), [Fs]), !Fs || !(0, is.Rc)(Ds) || null === Us || vs !== ws.whamm) return null;
      const Hs = lQ(Us, Ds.tier, Date.now());
      if (null === Hs) return null;
      const as = Hs.renews ? "store:renewsOn" : "store:endsOn",
        Bs = (0, Ks.e)(fs.code, as, Hs.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Os = (0, bs.getBillingStore)(),
        Ms = null !== Os && (0, Ws.h)(Os) ? function(ss, Qs) {
          const fs = Object.values(ss.subscriptions).find((ss => ss.store === Qs && !(0, Ws.i)(ss.status)));
          return void 0 === fs ? null : Ss(Qs, fs.managementUrl)
        }(Us, Os) : null;
      return {
        text: Qs(as, {
          date: Bs
        }),
        manageUrl: Ms
      }
    }
    var NQ = fs(1531),
      cQ = fs(1292),
      GQ = fs(6020),
      jQ = fs(1636),
      CQ = fs(5208),
      kQ = fs(3451);

    function hQ(ss) {
      let {
        showing: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), {
        data: Ts,
        failed: ws
      } = (0, eQ.j)(CQ.e, Qs);
      return 0 === (null === Ts || void 0 === Ts ? void 0 : Ts.length) || null === Ts && !ws ? null : (0, Hs.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Hs.jsx)("div", {
          className: "AccountSettingsLabel",
          children: fs("paymentHistory:title")
        }), null === Ts && ws && (0, Hs.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: fs("paymentHistory:loadFailed")
        }), null !== Ts && (0, Hs.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Ts.map((ss => (0, Hs.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Hs.jsx)(kQ.b, {
              entry: ss
            }), (0, Hs.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Hs.jsx)("div", {
                children: (0, kQ.h)(fs, ss)
              }), (0, Hs.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ss.at).toLocaleDateString(), "number" === typeof ss.orderId && ` \xb7 ${fs("paymentHistory:order",{orderId:ss.orderId})}`]
              })]
            })]
          }, (0, CQ.d)(ss))))
        })]
      })
    }
    var ZQ = fs(2344);

    function LQ() {
      (0, ZQ.e)({
        titleKey: "payments:logInToRestore"
      })
    }

    function dQ(ss) {
      let {
        status: Qs
      } = ss;
      switch (Qs) {
        case "restored":
          return (0, KQ.f)(), {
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

    function tQ() {
      const ss = (0, Ps.usePageBillingClient)(),
        {
          userContext: Qs
        } = (0, As.e)(),
        [fs, ws] = (0, Ts.useState)(!1),
        [Ds, Ks] = (0, Ts.useState)(null);
      return {
        restoring: fs,
        notice: Ds,
        restore: () => {
          Qs.isLoggedIn() ? (ws(!0), Ks(null), ss.restorePurchases().then(dQ, (ss => ss instanceof fQ.c && "loginRequired" === ss.code ? (LQ(), null) : function(ss) {
            return ss instanceof fQ.c && "storeBusy" === ss.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", ss), (0, KQ.f)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(ss))).then(Ks).finally((() => {
            ws(!1)
          }))) : LQ()
        }
      }
    }

    function JQ(ss) {
      let {
        restoring: Qs,
        notice: fs,
        restore: ws
      } = ss;
      const {
        t: ls
      } = (0, Ks.D)(), Fs = (0, bs.usePurchasesAllowed)(), Us = (0, bs.getBillingStore)(), as = (0, Ts.useRef)(null);
      return (0, Ts.useEffect)((() => {
        var ss;
        null === (ss = as.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        })
      }), [fs]), Fs && (0, Xs.c)(Us) ? (0, Hs.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, Hs.jsx)(vs.k, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: Qs,
          onClick: ws,
          children: ls("payments:restorePurchases")
        }), null !== fs && (0, Hs.jsx)("div", {
          ref: as,
          className: Ds()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: fs.failed
          }),
          children: ls(fs.key)
        })]
      }) : null
    }
    var rQ = fs(2104),
      uQ = fs(1324),
      IQ = fs(1272),
      pQ = fs(1452),
      xQ = fs(340),
      qQ = fs(3663);
    const mQ = {
      appStore: {
        name: os.appStore,
        ...xQ.kc.appStore
      },
      googlePlay: {
        name: os.googlePlay,
        ...xQ.kc.googlePlay
      },
      discord: {
        name: os.discord,
        ...xQ.kc.discord
      }
    };

    function iQ(ss) {
      let {
        warning: Qs,
        subscriptions: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return null !== fs && 0 === fs.length ? (0, Hs.jsx)(Hs.Fragment, {
        children: Ts(Qs)
      }) : (0, Hs.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Ts(Qs), null === fs && (0, Hs.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Ts("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== fs && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Ts("auth:deleteAccountStoreSubscriptions")
          }), (0, Hs.jsx)(qQ.d, {
            className: "DeleteAccountSubtitleLinks",
            links: fs.map((ss => {
              let {
                store: Qs,
                managementUrl: fs
              } = ss;
              return {
                ...mQ[Qs],
                url: fs
              }
            }))
          })]
        })]
      })
    }
    var VQ = fs(5752);

    function EQ(ss) {
      let {
        showing: Qs
      } = ss;
      const {
        userContext: fs,
        isUserContextUpdating: ws
      } = (0, As.e)(), {
        t: Ds
      } = (0, Ks.D)(), [ls, Fs] = (0, Ts.useState)(!1), [Us, as] = (0, Ts.useState)(null), Bs = (0, Ts.useRef)(Qs);
      (0, Ts.useEffect)((() => (Bs.current = Qs, () => {
        Bs.current = !1
      })), [Qs]);
      const Os = ws || ls;
      return (0, Hs.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Hs.jsxs)(vs.J, {
          onClick: async function() {
            if (!ls) {
              Fs(!0);
              try {
                const ss = await async function() {
                  const [ss, Qs] = await Promise.all([(0, rQ.e)(fs.availableUserContextTypes) ? QQ() : [], YQ(fs)]);
                  if (!Bs.current) return uQ.d.ok();
                  const Ts = (0, ps.d)(fs.getPlayerName(), !es.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await BQ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Ts
                        }
                      },
                      subtitle: (0, Hs.jsx)(iQ, {
                        warning: zQ(fs.isLoggedIn(), Qs),
                        subscriptions: ss
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Qs ? Ds("auth:deleteAccountTypedConfirm", {
                        playerName: Ts
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return uQ.d.ok();
                  const ws = await (0, ts.postJsonWithMetricsCookiesAndJsonResponse)(`${IQ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: hs.d.get("gameState")
                  }, {
                    retries: 3
                  }, fs.getMetricsCookies());
                  if (ws.error) return uQ.d.error(ws.error);
                  (0, ds.isDiscordClient)() && (await pQ.g.discordActivity()).exit("User deleted their account");
                  return VQ.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, ts.forgetStoredGuestAccount)(fs.whamm), (0, ts.forceGlobalSignOut)(!0), uQ.d.ok()
                }(), Qs = ss.isError() ? ss.asError().message : null;
                as(Qs)
              } catch (ss) {
                console.error("Failed to delete account:", ss), as(Ds("auth:genericDeleteAccountError"))
              }
              Fs(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Os,
          children: [Os && (0, Hs.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Hs.jsx)(Cs.c, {})
          }), Ds("auth:deleteAccount")]
        }), Us && (0, Hs.jsx)("div", {
          className: "DeleteAccountError",
          children: Us
        })]
      })
    }

    function zQ(ss, Qs) {
      return (0, ds.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ss ? "auth:deleteAccountLossWarning" : Qs ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function YQ(ss) {
      try {
        const {
          accountCreatedAt: Qs
        } = await (0, Rs.l)(ms.c.getPlayerProfile(ss, {
          lowerCaseName: ss.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Qs && Date.now() - Qs >= 7 * is.j
      } catch (Qs) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Qs), !0
      }
    }
    var gQ = fs(5137),
      bQ = fs(5148),
      WQ = fs(5141);

    function XQ(ss) {
      let {
        showing: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), {
        data: Ts,
        failed: ws
      } = (0, eQ.j)(gQ.c, Qs), Ds = null === Ts ? null : (0, gQ.e)(Ts);
      return (0, Hs.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Hs.jsx)("div", {
          className: "AccountSettingsLabel",
          children: fs("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Ds && !ws && (0, Hs.jsx)(Cs.c, {}), null === Ds && ws && (0, Hs.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [fs("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Hs.jsx)(vs.h, {
            className: "SmallTextLight",
            onClick: () => {
              gQ.c.refresh()
            },
            children: fs("general:tryAgain")
          })]
        }), 0 === (null === Ds || void 0 === Ds ? void 0 : Ds.length) && (0, Hs.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: fs("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Ds && Ds.length > 0 && (0, Hs.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Ds.map((ss => {
            let {
              name: Qs,
              exclusion: Ts
            } = ss;
            const ws = WQ.e[Ts];
            return (0, Hs.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Hs.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Qs
              }), (0, Hs.jsx)(vs.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, bQ.f)(ws, Qs, {
                    chatMessage: null
                  })
                },
                children: fs(WQ.h[ws].text)
              })]
            }, Qs)
          }))
        })]
      })
    }
    const RQ = (0, Ts.memo)((function(ss) {
      var Qs, fs;
      let {
        showing: ws,
        inGame: Fs
      } = ss;
      const {
        t: Us,
        selectedLanguage: as
      } = (0, Ks.D)(), {
        hideSocialLocationFrom: Bs
      } = (0, hs.o)(["hideSocialLocationFrom"]), Ms = (0, bs.usePurchasesAllowed)(), ys = tQ(), ns = (0, Os.b)(), {
        userContext: Ns,
        isUserContextUpdating: cs
      } = (0, As.e)(), [Zs, Ls] = (0, Ts.useState)(null !== (Qs = Ns.getPlayerName()) && void 0 !== Qs ? Qs : ""), [Ys, Ws] = (0, Ts.useState)(null), {
        purchasing: Xs,
        outcome: Rs,
        purchase: Ps
      } = (0, us.e)("/super-rank-welcome"), os = (0, is.Ac)((0, Ks.r)(as.code, "general:timeLeft"), Ns.superRankInfo), Ss = null === (fs = nQ(ws)) || void 0 === fs ? void 0 : fs.text, sQ = Date.now(), QQ = (0, zs.j)(sQ), fQ = (0, Es.w)(sQ), TQ = (0, zs.f)(sQ), wQ = (0, Es.q)(QQ.id), DQ = TQ && (0, Hs.jsxs)(vs.o, {
        className: "AccountSettingsSuperRankProlong",
        onClick: () => {
          (0, yQ.k)({
            mode: "gift",
            source: "accountSettings",
            openItem: "superRank"
          })
        },
        children: [(0, Hs.jsx)(ls.e, {
          name: "bolt"
        }), Us(wQ.giftKey)]
      }), KQ = (0, Es.m)(Ns.getPlayerRanks(), sQ), lQ = (0, Es.u)(Ns.superRankInfo, sQ), FQ = QQ.id !== Vs.q.id || (0, is.Rc)(Ns.superRankInfo), vQ = FQ && !KQ && (0, is.Rc)(Ns.superRankInfo) ? Ns.superRankInfo : null, UQ = os ? Us("general:timeLeft", {
        time: os
      }) : !(FQ && Ms) && Ss, [HQ, aQ] = (0, Ts.useState)(!1), [BQ, OQ] = (0, Ts.useState)(!1), AQ = (0, Ts.useRef)(null), eQ = (0, Ts.useRef)(null), CQ = (0, qs.i)({
        showProgressUpdateMessage: !0,
        enabled: !0
      }), kQ = null === CQ, ZQ = null !== CQ && void 0 !== CQ ? CQ : [], LQ = Ns !== ts.NULL_USER_CONTEXT && !Ns.isLoggedIn(), dQ = LQ && 0 !== (null === CQ || void 0 === CQ ? void 0 : CQ.length), [rQ, uQ] = (0, Ts.useState)([]), [IQ, pQ] = (0, Ts.useState)(!1), xQ = Ns.playerHasRank("youtuber"), qQ = (0, Ts.useCallback)((() => ms.c.getPlayerProfile(Ns, {
        lowerCaseName: Ns.getPlayerName().toLowerCase()
      }).then((ss => {
        uQ(ss.socialLinks)
      })).catch((ss => {
        console.error("Failed to refresh social links", ss)
      }))), [Ns]);

      function mQ(ss) {
        ss !== Zs && ((0, ps.p)(ss) ? (ss = (0, ps.s)(ss), Ws(Us("homePage:nameCharacters"))) : Ws(null), AQ.current && (AQ.current.value = ss), Ls(ss))
      }
      return (0, Ts.useEffect)((() => (!0 === ws ? (clearInterval(eQ.current), eQ.current = setInterval(ns, 1e3)) : clearInterval(eQ.current), () => {
        clearInterval(eQ.current)
      })), [ws, ns]), (0, Ts.useEffect)((() => {
        var ss;
        Ls(null !== (ss = Ns.getPlayerName()) && void 0 !== ss ? ss : "")
      }), [Ns]), (0, Ts.useEffect)((() => {
        if (!ws || !xQ || cs) return;
        let ss = !1;
        return pQ(!0), uQ([]), ms.c.getPlayerProfile(Ns, {
          lowerCaseName: Ns.getPlayerName().toLowerCase()
        }).then((Qs => {
          ss || uQ(Qs.socialLinks)
        })).catch((ss => {
          console.error("Failed to load social links", ss)
        })).finally((() => {
          ss || pQ(!1)
        })), () => {
          ss = !0
        }
      }), [ws, xQ, cs, Ns]), (0, Hs.jsxs)("div", {
        className: Ds()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: Fs
        }),
        children: [Fs && (0, Hs.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: Us("settingsMenu:accountSettingsInGameWarning")
        }), (0, Hs.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, Hs.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [Us("homePage:discordNamePopupTitle"), (0, Hs.jsxs)(Is.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, xs.i)({
                name: Ns.getPlayerName()
              }),
              onClick: () => {
                hs.d.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, Hs.jsx)(ls.e, {
                name: "arrow-up-right-from-square"
              }), " ", Us("profileCard:viewProfile")]
            })]
          }), (0, Hs.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, Hs.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [es.featureFlags.canChangeName && (0, Hs.jsx)(Gs.e, {
                className: "EnterName",
                placeholderText: Us("homePage:enterName"),
                maxLength: ps.h,
                defaultValue: Zs,
                onValueChange: ss => {
                  mQ(ss)
                },
                forcedText: HQ || !es.featureFlags.canChangeName ? Zs : null,
                blurOnEnter: !0,
                domRef: AQ
              }), (0, Hs.jsx)(vs.h, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  mQ((0, ps.f)())
                },
                children: (0, Hs.jsx)(ls.e, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !es.featureFlags.canChangeName && (0, Hs.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, ps.d)(Zs, !es.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, Hs.jsx)(vs.h, {
              className: "ChooseNameButton",
              disabled: HQ || Zs === Ns.getPlayerName(),
              onClick: () => {
                Zs.length < ps.l ? Ws(Us("homePage:changeNameMinLengthError", {
                  length: ps.l
                })) : Zs.length > ps.h ? Ws(Us("homePage:changeNameMaxLengthError", {
                  length: ps.h
                })) : (aQ(!0), Ws(null), (0, rs.f)(Ns, Zs).then((ss => {
                  aQ(!1), "taken" === ss.outcome ? Ws(Us("homePage:nameTaken")) : "refused" === ss.outcome ? Ws(ss.message) : "failed" === ss.outcome && Ws(Us((0, rs.c)(ss.failure)))
                })))
              },
              children: Us("general:choose")
            })]
          }), Ys && (0, Hs.jsx)("div", {
            className: "ChooseAccNameError",
            children: Ys
          })]
        }), (0, Hs.jsx)(ks.c, {
          label: (() => {
            if ((0, cQ.k)(Bs)) {
              const ss = (0, Ks.r)(as.code, "general:timeLeft"),
                Qs = (0, is.hb)(ss, Date.now(), Bs + cQ.h);
              return `${Us("settingsMenu:hideSocialLocation")} (${Us("general:timeLeft",{time:Qs})})`
            }
            return Us("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const ss = !(0, cQ.k)(Bs);
            (0, jQ.reportAnalyticsClick)({
              id: "social.hide_location",
              value: ss ? "on" : "off"
            }), OQ(!0), ms.c.setHideSocialLocation(Ns, ss).then((() => {
              hs.d.set({
                hideSocialLocationFrom: ss ? Date.now() : null
              })
            })).finally((() => {
              OQ(!1)
            }))
          },
          checked: (0, cQ.k)(Bs),
          disabled: BQ
        }), xQ && (0, Hs.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, Hs.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Us("settingsMenu:socialLinks")
          }), IQ && (0, Hs.jsx)(Cs.c, {}), !IQ && (0, Hs.jsx)(GQ.c, {
            socialLinks: rQ,
            editable: !0,
            userContext: Ns,
            onLinksUpdated: qQ
          })]
        }), (0, Hs.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Hs.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Us(dQ ? "auth:loginOrSwitchAccount" : "auth:login")
          }), kQ && (0, Hs.jsx)(Cs.c, {}), !kQ && 0 === ZQ.length && (0, Hs.jsx)("div", {
            className: "NoLoginOptions",
            children: Us("auth:noLoginOptions")
          }), !kQ && ZQ.length > 0 && "crazygames" !== ds.siteUsed && (0, Hs.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: ZQ
          }), !kQ && ZQ.length > 0 && "crazygames" === ds.siteUsed && (0, Hs.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [ZQ[0], ZQ.length > 1 && (0, Hs.jsxs)(Hs.Fragment, {
              children: [(0, Hs.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, Hs.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: Us("auth:legacyLoginOptions")
                }), (0, Hs.jsx)(NQ.d, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: Us("auth:legacyLoginOptionsInfo")
                })]
              }), (0, Hs.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: ZQ.slice(1)
              })]
            })]
          }), es.featureFlags.useLogin && (null !== Ns.loggedInInfo || Ns.isLoggedIn()) && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, Hs.jsxs)(vs.J, {
              onClick: () => {
                (0, ts.forceGlobalSignOut)()
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, Hs.jsx)(ls.e, {
                name: "right-from-bracket"
              }), Us("auth:signOut")]
            })]
          })]
        }), null !== vQ && (0, Hs.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, Hs.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, Hs.jsx)(Es.k, {
              tierId: vQ.tier
            })
          }), (0, Hs.jsx)(MQ, {
            showing: ws
          })]
        }), !KQ && Ms && (0, Hs.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, Hs.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, Hs.jsx)(Es.k, {
              tierId: QQ.id
            })
          }), null !== lQ && (0, Hs.jsx)(gs, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: lQ
          }), (0, Hs.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, Hs.jsxs)(vs.o, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, yQ.k)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, Hs.jsx)(ls.e, {
                name: "bolt"
              }), Us(null !== lQ ? "store:upgradeToHyperRank" : wQ.getKey)]
            }), DQ]
          }), (0, Hs.jsx)(JQ, {
            ...ys
          })]
        }), KQ && (0, Hs.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, Hs.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, Hs.jsx)(Es.k, {
              tierId: QQ.id
            }), UQ && (0, Hs.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", UQ, ")"]
            })]
          }), FQ && (0, Hs.jsx)(MQ, {
            showing: ws
          }), Ms && TQ && (0, Hs.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, is.Rc)(Ns.superRankInfo) && (0, Hs.jsxs)(vs.o, {
              className: "AccountSettingsSuperRankProlong",
              loading: Xs,
              onClick: () => {
                Ps(fQ.id, null)
              },
              children: [(0, Hs.jsx)(ls.e, {
                name: "bolt"
              }), Us("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: fQ.product.days,
                price: fQ.price
              })]
            }), DQ]
          }), Rs && (0, Hs.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: Us(Rs.translationKey)
          }), (0, Hs.jsx)(JQ, {
            ...ys
          })]
        }), (0, Hs.jsx)(hQ, {
          showing: ws
        }), es.featureFlags.useSocialFeatures && (0, Hs.jsx)(XQ, {
          showing: ws
        }), (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, Hs.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, Hs.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Us(PQ(LQ, dQ))
            }), (0, ds.isDiscordClient)() && (0, Hs.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Us("auth:discordActivityKickWarning")
            }), (0, Hs.jsx)(EQ, {
              showing: ws
            })]
          }), (0, Hs.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Us(LQ ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function PQ(ss, Qs) {
      return ss ? Qs ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var oQ = fs(35608),
      SQ = fs(4549),
      sf = fs(1588),
      Qf = fs(2192),
      ff = fs(10276),
      Tf = fs(35613);

    function wf() {
      const {
        t: ss
      } = (0, Ks.D)();
      return (0, Qf.f)("localPlayerAlive") ? (0, Hs.jsx)(ff.d, {
        icon: "camera-alt",
        title: ss("screenshotMode:title"),
        sub: ss("screenshotMode:entrySub"),
        onClick: Tf.c
      }) : null
    }
    var Df = fs(35632);
    const Kf = (0, Ts.memo)((function(ss) {
        let {
          inGame: Qs
        } = ss;
        const {
          t: fs,
          selectedLanguage: Ts
        } = (0, Ks.D)(), {
          clientEscMenuOptions: ws,
          showDebugOverlay: Ds,
          isTouchScreen: ls
        } = (0, hs.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Fs = (0, Ms.i)("hideCoordinates");
        let vs = "settingsMenu:showCoordinates",
          Us = "settingsMenu:showChunkCoordinates";

        function as(ss) {
          const Qs = new Intl.DisplayNames([ss], {
            type: "language"
          }).of(ss);
          return Qs.charAt(0).toUpperCase() + Qs.slice(1)
        }
        return Fs && (vs = "settingsMenu:showCoordinatesHidden", Us = "settingsMenu:showChunkCoordinatesHidden"), (0, Hs.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Qs && es.featureFlags.canUseInviteLinks && (0, Hs.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Hs.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: fs("settingsMenu:inviteLink")
            }), (0, Hs.jsx)(oQ.g, {})]
          }), (0, Hs.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Hs.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: fs("settingsMenu:language")
            }), (0, Hs.jsx)(SQ.d, {
              options: Object.entries(Ks.m).map((ss => {
                let [Qs, fs] = ss;
                return {
                  label: (0, Hs.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Hs.jsx)("img", {
                      src: fs.flagImg,
                      alt: "flag"
                    }), (0, Hs.jsxs)("span", {
                      children: [as(Qs), " ", (0, Hs.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Qs, ")"]
                      })]
                    })]
                  }),
                  value: Qs
                }
              })),
              value: Ts.code,
              onChange: ss => {
                DQ.e.get().setCurrentLanguage(ss.value)
              }
            })]
          }), Qs && ls && (0, Df.b)() && (0, Hs.jsx)(wf, {}), !(0, es.isMobileApp)() && (0, sf.f)() && es.featureFlags.useForceRotateForceFullscreenOverlay && (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:disableFullscreenMode"),
            checked: ws.disableFullscreen,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                disableFullscreen: ss
              })
            }
          }), (0, Hs.jsx)(ks.c, {
            label: fs(vs),
            checked: ws.showCoordinates,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showCoordinates: ss
              })
            },
            disabled: Fs
          }), (0, Hs.jsx)(ks.c, {
            label: fs(Us),
            checked: ws.showChunkCoordinates,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showChunkCoordinates: ss
              })
            },
            disabled: Fs
          }), (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:showFps"),
            checked: ws.showFPS,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showFPS: ss
              })
            }
          }), (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:disableBunnyHopping"),
            checked: ws.disableBunnyHopping,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                disableBunnyHopping: ss
              })
            }
          }), (0, pQ.v)() && (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:showChat"),
            checked: ws.showChat,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showChat: ss
              })
            }
          }), (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:showDebugOverlay"),
            checked: Ds,
            onClick: ss => {
              hs.d.set({
                showDebugOverlay: ss
              })
            }
          }), es.featureFlags.useSocialFeatures && (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:showFriendOnlineToasts"),
            checked: ws.showFriendOnlineToasts,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showFriendOnlineToasts: ss
              })
            }
          }), (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:showNewItemIndicator"),
            checked: ws.showNewItemIndicator,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showNewItemIndicator: ss
              })
            }
          }), (0, Hs.jsx)(ks.c, {
            label: fs("settingsMenu:showTeamSymbols"),
            checked: ws.showTeamSymbols,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showTeamSymbols: ss
              })
            },
            circleInfoText: fs("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      lf = (0, Ts.memo)((function() {
        const {
          t: ss
        } = (0, Ks.D)(), {
          soundVolume: Qs,
          musicVolume: fs,
          clientEscMenuOptions: Ts
        } = (0, hs.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Hs.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Hs.jsx)(ks.f, {
            name: ss("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: fs,
            onChange: ss => {
              hs.d.set({
                musicVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Hs.jsx)(ks.f, {
            name: ss("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Qs,
            onChange: ss => {
              hs.d.set({
                soundVolume: Math.round(100 * ss) / 100
              })
            },
            format: ss => ss.toFixed(2)
          }), (0, Hs.jsx)(ks.c, {
            label: ss("settingsMenu:showSoundDirections"),
            checked: Ts.showSoundDirections,
            onClick: ss => {
              hs.d.setClientEscMenuOptions({
                showSoundDirections: ss
              })
            },
            circleInfoText: ss("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var Ff = fs(764),
      vf = fs(1600),
      Uf = fs(3449),
      Hf = fs(3434),
      af = fs(5023);
    const Bf = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Of() {
      const {
        t: ss
      } = (0, Ks.D)(), Qs = (0, af.b)(), {
        mobilePushNotificationsCanAsk: fs
      } = (0, hs.o)(["mobilePushNotificationsCanAsk"]), [ws, Ds] = (0, Ts.useState)(null), [ls, Fs] = (0, Ts.useState)(!1), [Us, as] = (0, Ts.useState)(null), [Bs, Os] = (0, Ts.useState)(!1), As = (0, Ts.useCallback)((() => {
        (0, Uf.b)().then((ss => {
          Qs.current && (Ds(ss), Fs(!1))
        })).catch((ss => {
          console.error("Failed to load push notification targets:", ss), Qs.current && Fs(!0)
        }))
      }), [Qs]), Ms = (0, Ts.useCallback)((() => {
        (0, Hf.f)().then((ss => {
          Qs.current && as((() => ss))
        }))
      }), [Qs]);
      (0, Ts.useEffect)((() => {
        As()
      }), [As]), (0, Ts.useEffect)((() => {
        Ms()
      }), [Ms, fs]), (0, vf.f)(Uf.g, As);
      const ys = null === ws ? [] : Object.keys(Bf).filter((ss => ws[ss] > 0));
      return (0, Hs.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Hs.jsx)("div", {
          className: "SliderText",
          children: ss("notificationSettings:pushNotifications")
        }), null === ws && ls && (0, Hs.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsLoadFailed")
        }), null !== ws && 0 === ys.length && (0, Hs.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ss("notificationSettings:pushTargetsNone")
        }), ys.length > 0 && (0, Hs.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: ys.map((Qs => {
            var fs;
            return (0, Hs.jsx)("li", {
              children: ss(Bf[Qs], {
                count: null !== (fs = null === ws || void 0 === ws ? void 0 : ws[Qs]) && void 0 !== fs ? fs : 0
              })
            }, Qs)
          }))
        }), null !== Us && (0, Hs.jsx)(vs.h, {
          className: "PushNotificationSettingsButton",
          loading: Bs,
          onClick: () => {
            Os(!0), Us().catch((ss => {
              console.error("Failed to turn on push notifications:", ss)
            })).finally((() => {
              Qs.current && (Os(!1), Ms())
            }))
          },
          children: ss("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Af = fs(3716),
      Mf = fs(3422),
      yf = fs(2075),
      ef = fs(34);
    async function nf() {
      return "dailyDropReminderAsked_" + (await ts.userContextManager.getCurrentUserContext()).whamm
    }

    function Nf(ss) {
      return async function(ss) {
        if (ss.remindersOn || (0, hs.f)(hs.d.get("gameState"))) return null;
        const Qs = await nf();
        if (null !== ef.k.getItem(Qs)) return null;
        const [fs, Ts] = await Promise.all([(0, Hf.f)().catch((ss => (console.error("Couldn't tell whether this device can take push notifications:", ss), null))), Gf()]);
        if (null === fs && !Ts) return null;
        if (null !== fs && ((0, Mf.e)() || (0, Hf.g)())) return null;
        return {
          askedKey: Qs,
          requester: fs
        }
      }(ss).catch((ss => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ss), null)))
    }

    function Gf() {
      return (0, Uf.b)().then((ss => ss.app + ss.browser + ss.msnPlay > 0), (ss => (console.error("Couldn't tell where push notifications reach this account:", ss), !0)))
    }
    async function jf(ss) {
      const Qs = (0, Af.r)({
          remindersOn: !0
        }),
        fs = null === ss ? Promise.resolve() : ss(),
        [Ts, ws] = await Promise.allSettled([Qs, fs]);
      "rejected" === Ts.status && console.error("Failed to turn on Lucky Skin Block reminders:", Ts.reason), "rejected" === ws.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ws.reason), "rejected" !== Ts.status && "rejected" !== ws.status || yf.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Cf = {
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
      kf = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function hf(ss) {
      let {
        setting: Qs,
        value: fs
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)(), ls = (0, af.b)(), [Fs, vs] = (0, Ts.useState)(null), [Us, as] = (0, Ts.useState)(!1), [Bs, Os] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        "remindersOn" === Qs && (0, Hf.f)().then((ss => {
          ls.current && Os((() => ss))
        }), (ss => {
          console.error("Couldn't tell whether this device can take push notifications:", ss)
        }))
      }), [Qs, ls]), (0, Hs.jsx)(ks.c, {
        className: Ds()({
          DailyDropSettingFailed: Us
        }),
        label: ws(kf[Qs].label),
        checked: null !== Fs && void 0 !== Fs ? Fs : fs,
        note: Us ? ws("dailyDrop:settingFailed") : void 0,
        onClick: ss => {
          null === Fs && (vs(ss), as(!1), ss && null !== Bs && Bs().catch((ss => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ss)
          })), (0, Af.q)("daily_drop.setting", `${kf[Qs].reportAs}_${ss?"on":"off"}`), "remindersOn" === Qs && nf().then((ss => {
            ef.k.setItem(ss, !0)
          }), (ss => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ss)
          })), (0, Af.r)("hidden" === Qs ? {
            hidden: ss
          } : {
            remindersOn: ss
          }).catch((ss => {
            console.error(`Failed to save the Lucky Skin Block's ${Qs} setting:`, ss), ls.current && as(!0)
          })).finally((() => {
            ls.current && vs(null)
          })))
        }
      })
    }
    const Zf = (0, Ts.memo)((function() {
      const {
        t: ss
      } = (0, Ks.D)(), {
        clientEscMenuOptions: Qs
      } = (0, hs.o)(["clientEscMenuOptions"]), {
        userContext: fs
      } = (0, As.e)(), Ts = fs.dailyDrop;
      return (0, Hs.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [es.featureFlags.useSocialFeatures && (0, Hs.jsx)(ks.e, {
          label: ss("notificationSettings:friendRequests"),
          options: Ff.e.map((Qs => ({
            value: Qs,
            label: ss(Cf[Qs].label)
          }))),
          value: Qs.friendRequestNotifications,
          onChange: ss => {
            hs.d.setClientEscMenuOptions({
              friendRequestNotifications: ss
            })
          },
          circleInfoText: (0, Hs.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Ff.e.map((Qs => (0, Hs.jsxs)("div", {
              children: [(0, Hs.jsx)("b", {
                children: ss(Cf[Qs].label)
              }), ": ", ss(Cf[Qs].info)]
            }, Qs)))
          })
        }), null !== Ts && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)(hf, {
            setting: "remindersOn",
            value: Ts.remindersOn
          }), (0, Hs.jsx)(hf, {
            setting: "hidden",
            value: Ts.hidden
          })]
        }), (0, Hs.jsx)(Of, {})]
      })
    }));
    var Lf = fs(5555),
      df = fs(192),
      tf = fs(329),
      Jf = fs(7827),
      rf = fs(4952),
      uf = fs(35637),
      If = fs(641),
      pf = fs(28),
      xf = fs(795),
      qf = fs(815),
      mf = fs(801);

    function Vf() {
      const {
        t: ss
      } = (0, Ks.D)(), {
        clientEscMenuOptions: Qs
      } = (0, hs.o)(["clientEscMenuOptions"]), fs = (0, mf.l)(xf.x), ws = (0, Ts.useRef)({
        landscape: !1,
        portrait: !1
      });
      ws.current.landscape ||= (0, qf.c)(), ws.current.portrait ||= (0, qf.e)();
      const Ds = function(ss, Qs, fs) {
        return ss ? Qs ? ["portrait", "landscape"] : ["portrait"] : fs ? ["landscape", "portrait"] : ["landscape"]
      }(fs, ws.current.landscape, ws.current.portrait);
      return (0, Hs.jsx)(Hs.Fragment, {
        children: Ds.map((fs => {
          const Ts = function(ss) {
              return "portrait" === ss ? "cameraFOVPortrait" : "cameraFOV"
            }(fs),
            ws = "portrait" === fs || Ds.length > 1,
            Ks = ss("portrait" === fs ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Hs.jsx)(ks.f, {
            name: ws ? `${ss("settingsMenu:fieldOfView")} (${Ks})` : ss("settingsMenu:fieldOfView"),
            min: xf.j,
            max: xf.h,
            step: 1,
            initValue: Qs[Ts],
            onChange: ss => {
              hs.d.setClientEscMenuOptions("cameraFOVPortrait" === Ts ? {
                cameraFOVPortrait: ss
              } : {
                cameraFOV: ss
              })
            }
          }, fs)
        }))
      })
    }
    var Ef = fs(676),
      zf = fs(5376);
    const Yf = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function gf(ss) {
      return Yf.has(ss) ? ns.gameBridge.lookup("vG", null) : null
    }

    function bf(ss) {
      if (!(0, If.O)(hs.d.get("clientEscMenuOptions")[ss])) return hs.d.get("clientEscMenuOptions")[ss];
      const Qs = gf(ss);
      return null !== Qs ? Qs[Yf.get(ss)] : ef.k.getItem(ss)
    }

    function Wf(ss, Qs) {
      if ("useTouchControls" === ss) return void(0, zf.d)(Qs);
      ss in hs.d.get("clientEscMenuOptions") && hs.d.setClientEscMenuOptions({
        [ss]: Qs
      });
      const fs = gf(ss);
      null !== fs && ns.gameBridge.send("setChunkAddDistance", {
        ...fs,
        [Yf.get(ss)]: Qs
      }), ef.k.setItem(ss, Qs)
    }
    var Xf = fs(5465),
      Rf = fs(35641);

    function Pf() {
      var ss;
      const {
        t: Qs
      } = (0, Ks.D)(), {
        clientEscMenuOptions: fs
      } = (0, hs.o)(["clientEscMenuOptions"]), [ws, Ds] = (0, Ts.useState)(!1), [ls, Fs] = (0, Ts.useState)(!1), vs = () => {
        Ds((0, Rf.u)()), Fs((0, Xf.g)("pixelScale"))
      };
      let Us;
      return (0, Ts.useEffect)((() => (vs(), (0, Rf.D)(vs))), []), (0, vf.f)("appManagerUpdated|clientEscMenuOptions", vs), Ef.G && (Us = ls && fs.pixelSmoothing ? (0, Hs.jsx)(of, {}) : null), (0, Hs.jsx)(ks.f, {
        name: Qs("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ss = fs.pixelScale) && void 0 !== ss ? ss : 1,
        onChange: ss => {
          const Qs = ss !== hs.d.get("clientEscMenuOptions").pixelScale || (0, Rf.q)();
          Qs && (0, Xf.k)("pixelScale"), hs.d.setClientEscMenuOptions({
            pixelScale: ss
          }), Qs && (0, Rf.e)()
        },
        circleInfoText: Qs("settingsMenu:pixelScaleInfo"),
        note: ws ? Qs("settingsMenu:pixelScaleLowered") : void 0,
        format: ss => `${ss}x`,
        labelAction: Us
      })
    }

    function of() {
      const {
        t: ss
      } = (0, Ks.D)();
      return (0, Hs.jsx)(vs.P, {
        ariaLabel: ss("settingsMenu:pixelScaleAutoLabel"),
        onClick: () => {
          (0, Xf.e)("pixelScale"), hs.d.setClientEscMenuOptions({
            pixelScale: (0, es.getDeviceDefaultPixelScale)()
          }), (0, Rf.e)()
        },
        children: ss("settingsMenu:pixelScaleAuto")
      })
    }
    var Sf = fs(35656),
      sT = fs(5546),
      QT = fs(35659);

    function fT(ss) {
      let {
        hitFreeze: Qs,
        hitFreezeFull: fs
      } = ss;
      return Qs ? fs ? "full" : "light" : "off"
    }

    function TT(ss) {
      var Qs, ws, ls;
      let {
        minChunkAddDist: Fs,
        getValue: vs,
        onChange: Us,
        setApplySettingsCallback: as
      } = ss;
      const {
        t: Bs
      } = (0, Ks.D)(), {
        clientEscMenuOptions: Os
      } = (0, hs.o)(["clientEscMenuOptions", "showDistantNametags"]), As = (0, Ts.useRef)(vs("showFog")), ys = (0, Ts.useRef)(Os.antiAliasing), ns = (0, Ts.useRef)(Os.useWebGpu), [Ns, cs] = (0, Ts.useState)(null), [Gs, Cs] = (0, Ts.useState)(!1), [Ls, ds] = (0, Ts.useState)((() => (0, rf.g)(es.featureFlags.settings.canUseShaderPacks))), [ts] = (0, Ts.useState)((() => hs.d.isWebGpuDefaultOff())), [rs] = (0, Ts.useState)(tf.m), [us] = (0, Ts.useState)((() => !0 === ef.k.getItem(xQ.wc))), [Is] = (0, Ts.useState)((() => hs.d.isWebGpuOnStored()));
      (0, Ts.useEffect)((() => {
        let ss = !1;
        return (0, es.hasUsableWebGpuAdapter)().then((async Qs => {
          const fs = us || Is,
            Ts = !Qs && Ef.G && await (0, QT.f)(fs);
          ss || (cs(Qs || Ts), Cs(Ts))
        })), (0, rf.k)(es.featureFlags.settings.canUseShaderPacks) && (0, Jf.e)().then((async Qs => {
          const Ts = null !== Qs && await async function(ss) {
            const [{
              isShaderPackActive: Qs
            }, {
              loadPageShaderPackCompiler: Ts
            }] = await Promise.all([fs.e(156).then((() => fs(7818))), Promise.all([fs.e(92), fs.e(153), fs.e(155)]).then((() => fs(7778)))]);
            return Qs(ss, await Ts())
          }(Qs);
          ss || ds(Ts)
        })), () => {
          ss = !0
        }
      }), [us, Is]);
      const ps = (!(Ls && !us) || !Gs) && Ns,
        xs = function(ss, Qs, fs, Ts, ws) {
          return (0, uf.b)(fs, Ts) && !0 === Qs ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Qs ? "settingsMenu:newWebGpu" : ws ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ss && !1 !== Qs,
            disabled: !0 !== Qs
          }
        }(Os.useWebGpu, ps, Ls, ts, rs),
        qs = (Os.useWebGpu || (0, uf.b)(Ls, ts)) && Ls && !0 === ps,
        ms = (0, Ms.i)("lightingOverride"),
        is = !(0, If.O)(ms);
      let Vs = "settingsMenu:enableLighting";
      is && (Vs = ms ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Es = ss => {
          var Qs, fs, Ts;
          const ws = null !== (Qs = ss.showFog) && void 0 !== Qs ? Qs : vs("showFog"),
            Ds = null !== (fs = ss.antiAliasing) && void 0 !== fs ? fs : Os.antiAliasing,
            Ks = null !== (Ts = ss.useWebGpu) && void 0 !== Ts ? Ts : Os.useWebGpu,
            ls = !Ef.G && ws !== As.current || Ds !== ys.current || Ks !== ns.current;
          as(ls ? () => ks.h : null)
        },
        zs = (0, Ms.i)("fogChunkDistanceOverride"),
        Ys = (0, Ms.i)("fogBlockDistanceOverride"),
        gs = !(0, If.O)(zs) || !(0, If.O)(Ys),
        bs = gs ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Ws, Xs] = (0, Lf.h)(Fs),
        [Rs, Ps] = (0, sT.h)(Fs),
        os = Bs("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Ss = Rs < Ws,
        sQ = Math.min(null !== (Qs = vs("chunkHorizAddDist")) && void 0 !== Qs ? Qs : Fs[0], Rs),
        QQ = !gs && function(ss, Qs) {
          return !0 === ss.showFog && ss.fogChunkDistance > Qs
        }(Os, sQ);
      return (0, Hs.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Hs.jsx)(ks.f, {
          name: Bs("settingsMenu:horizontalChunkLoadDistance"),
          min: Fs[0],
          max: Ws,
          selectableMax: Rs,
          cappedNote: os,
          step: 1,
          initValue: sQ,
          onChange: ss => {
            !0 === vs("showFog") && ss < vs("fogChunkDistance") && Us("fogChunkDistance", ss), Us("chunkHorizAddDist", ss), pf.k.oU("updatedChunkLoadDist")
          },
          circleInfoText: Bs("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Hs.jsx)(ks.f, {
          name: Bs("settingsMenu:verticalChunkLoadDistance"),
          min: Fs[1],
          max: Xs,
          selectableMax: Ps,
          cappedNote: Ss ? void 0 : os,
          step: 1,
          initValue: Math.min(null !== (ws = vs("chunkVertAddDist")) && void 0 !== ws ? ws : Fs[1], Ps),
          onChange: ss => {
            Us("chunkVertAddDist", ss), pf.k.oU("updatedChunkLoadDist")
          },
          circleInfoText: Bs("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Hs.jsx)(ks.c, {
          label: Bs("settingsMenu:chunkFadeIn"),
          checked: Os.chunkFadeIn,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              chunkFadeIn: ss
            })
          },
          circleInfoText: Bs("settingsMenu:chunkFadeInInfo")
        }), Zs.devTools.supports("chunkBorders") && (0, Hs.jsx)(ks.c, {
          label: Bs("settingsMenu:showChunkBorders"),
          checked: Os.showChunkBorders,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              showChunkBorders: ss
            })
          },
          circleInfoText: Bs("settingsMenu:showChunkBordersInfo")
        }), (0, Hs.jsx)(ks.c, {
          label: Bs(Vs),
          checked: Os.enableLighting,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              enableLighting: ss
            })
          },
          disabled: is
        }), (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Hs.jsx)(ks.c, {
            label: Bs(bs),
            checked: Os.showFog,
            onClick: ss => {
              Es({
                showFog: ss
              }), hs.d.setClientEscMenuOptions({
                showFog: ss
              })
            },
            disabled: gs,
            className: Ds()({
              SettingBoxWarning: QQ
            })
          }), (0, Hs.jsx)(ks.f, {
            name: Bs("settingsMenu:fogChunkDistance"),
            min: Fs[0],
            max: df.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (ls = Os.fogChunkDistance) && void 0 !== ls ? ls : Fs[0],
            onChange: ss => {
              hs.d.setClientEscMenuOptions({
                fogChunkDistance: ss
              }), pf.k.oU("fogChunkDistanceChanged", ss)
            },
            circleInfoText: Bs("settingsMenu:fogChunkDistanceInfo"),
            disabled: gs || !1 === vs("showFog"),
            className: Ds()({
              SettingBoxWarning: QQ
            })
          }), QQ && (0, Hs.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Bs("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !Ef.G && (0, Hs.jsx)(ks.c, {
          label: Bs(qs ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !qs && Os.disableTexAtlas,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              disableTexAtlas: ss
            })
          },
          circleInfoText: Bs("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: qs
        }), (0, Hs.jsx)(Vf, {}), (0, Hs.jsx)(ks.c, {
          label: Bs("settingsMenu:disableViewBobbing"),
          checked: Os.disableBobbing,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              disableBobbing: ss
            })
          },
          circleInfoText: Bs("settingsMenu:disableViewBobbingInfo")
        }), Ef.G && (0, Hs.jsx)(ks.e, {
          label: Bs("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: Bs("general:off")
          }, {
            value: "light",
            label: Bs("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: Bs("settingsMenu:hitFreezeFull")
          }],
          value: fT(Os),
          onChange: ss => {
            hs.d.setClientEscMenuOptions({
              hitFreeze: "off" !== ss,
              hitFreezeFull: "full" === ss
            })
          },
          circleInfoText: Bs("settingsMenu:hitFreezeInfo")
        }), (0, Hs.jsx)(ks.c, {
          label: Bs("settingsMenu:antiAliasing"),
          checked: Os.antiAliasing,
          onClick: ss => {
            Es({
              antiAliasing: ss
            }), (0, Xf.k)("antiAliasing"), hs.d.setClientEscMenuOptions({
              antiAliasing: ss
            })
          },
          circleInfoText: Bs("settingsMenu:antiAliasingInfo")
        }), (0, Hs.jsx)(Pf, {}), (0, Hs.jsx)(ks.c, {
          label: Bs("settingsMenu:pixelSmoothing"),
          checked: Os.pixelSmoothing,
          onClick: ss => {
            hs.d.setClientEscMenuOptions({
              pixelSmoothing: ss
            })
          },
          circleInfoText: Bs("settingsMenu:pixelSmoothingInfo")
        }), Ef.G && (0, Hs.jsx)(ks.c, {
          label: Bs("settingsMenu:distantNametags"),
          checked: (0, Sf.b)(),
          onClick: ss => {
            hs.d.set({
              showDistantNametags: ss
            })
          },
          circleInfoText: Bs("settingsMenu:distantNametagsInfo")
        }), (0, Hs.jsx)(ks.c, {
          label: Bs(xs.translationKey),
          checked: xs.checked,
          onClick: ss => {
            Es({
              useWebGpu: ss
            }), hs.d.setClientEscMenuOptions({
              useWebGpu: ss
            })
          },
          circleInfoText: Bs("settingsMenu:newWebGpuInfo"),
          disabled: xs.disabled
        })]
      })
    }
    var wT = fs(5459),
      DT = fs(10251),
      KT = fs(35667),
      lT = fs(10262),
      FT = fs(10322),
      vT = fs(35676);
    const UT = {
        color: 16777215,
        name: "white"
      },
      HT = {
        color: 0,
        name: "black"
      },
      aT = [UT, {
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
      }, HT],
      BT = [HT, UT];

    function OT(ss) {
      return `${ss} px`
    }

    function AT(ss) {
      return `${ss}%`
    }

    function MT(ss) {
      let {
        settings: Qs,
        onChange: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)(), ws = (ss, Ts) => {
        fs((0, vT.s)(Qs, ss, Ts))
      }, Ds = function(ss, fs) {
        let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OT;
        const {
          min: Ds,
          max: Ks,
          step: ls
        } = vT.d[ss];
        return (0, Hs.jsx)(ks.f, {
          name: fs,
          min: Ds,
          max: Ks,
          step: ls,
          initValue: Qs[ss],
          format: Ts,
          onChange: Qs => {
            ws(ss, Qs)
          }
        }, ss)
      }, ls = (ss, fs, Ds) => (0, Hs.jsx)(FT.e, {
        label: ss,
        value: (0, vT.k)(Qs[fs]),
        swatches: Ds.map((ss => {
          let {
            color: Qs,
            name: fs
          } = ss;
          return {
            colour: (0, vT.k)(Qs),
            label: Ts(`crosshairSettings:color_${fs}`)
          }
        })),
        customLabel: Ts("crosshairSettings:customColor"),
        onChange: ss => {
          const Qs = (0, vT.p)(ss);
          null !== Qs && ws(fs, Qs)
        }
      }), Fs = ["lines", "dot", "circle"].filter((ss => Qs[ss])), vs = (ss, fs, Ts) => (0, Hs.jsx)(ks.c, {
        label: fs,
        checked: Qs[ss],
        disabled: 1 === Fs.length && Fs[0] === ss,
        circleInfoText: Ts,
        onClick: Qs => {
          ws(ss, Qs)
        }
      }, ss), Us = "shapes" === Qs.style;
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(ks.e, {
          label: Ts("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Ts("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Ts("crosshairSettings:styleShapes")
          }],
          value: Qs.style,
          onChange: ss => {
            ws("style", ss)
          }
        }), ls(Ts("crosshairSettings:color"), "color", aT), Ds("opacity", Ts("crosshairSettings:opacity"), AT), !Us && Ds("size", Ts("crosshairSettings:size"), AT), Us && (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vs("lines", Ts("crosshairSettings:lines")), Qs.lines && Ds("lineLength", Ts("crosshairSettings:lineLength")), Qs.lines && Ds("lineThickness", Ts("crosshairSettings:lineThickness")), Qs.lines && Ds("gap", Ts("crosshairSettings:gap")), Qs.lines && vs("tStyle", Ts("crosshairSettings:tStyle"))]
        }), Us && (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vs("dot", Ts("crosshairSettings:dot")), Qs.dot && Ds("dotSize", Ts("crosshairSettings:dotSize"))]
        }), Us && (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [vs("circle", Ts("crosshairSettings:circle")), Qs.circle && Ds("circleRadius", Ts("crosshairSettings:circleRadius")), Qs.circle && Ds("circleThickness", Ts("crosshairSettings:circleThickness"))]
        }), (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ds("outline", Ts("crosshairSettings:outline"), (ss => ss > 0 ? OT(ss) : Ts("crosshairSettings:off"))), Qs.outline > 0 && ls(Ts("crosshairSettings:outlineColor"), "outlineColor", BT)]
        }), vs("growOnClick", Ts("crosshairSettings:growOnClick")), Us && vs("forGuns", Ts("crosshairSettings:forGuns"), Ts("crosshairSettings:forGunsInfo"))]
      })
    }
    var yT = fs(73),
      eT = fs(1345),
      nT = fs(14266),
      NT = fs(15470),
      cT = fs(16900),
      GT = fs(17427);
    const jT = ["sky", "grass", "stone", "sand", "snow", "night"],
      CT = "4rem";

    function kT(ss) {
      return {
        backgroundImage: `url(${ss})`,
        backgroundSize: `${CT} ${CT}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function hT(ss) {
      return {
        ...(() => {
          switch (ss) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return kT(nT);
            case "stone":
              return kT(NT);
            case "sand":
              return kT(cT);
            case "snow":
              return kT(GT);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function ZT(ss) {
      return Object.freeze({
        ...vT.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ss
      })
    }
    const LT = [{
        id: "default",
        settings: vT.g
      }, {
        id: "cross",
        settings: ZT({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: ZT({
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
        settings: ZT({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: ZT({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: ZT({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: ZT({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: ZT({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      dT = ["growOnClick", "forGuns"];
    var tT = fs(35681);

    function JT(ss) {
      let {
        label: Qs,
        selected: fs,
        onClick: Ts,
        className: ws,
        style: Ks,
        children: ls
      } = ss;
      return (0, Hs.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": fs,
        title: Qs,
        "aria-label": Qs,
        "data-pad-focusable": !0,
        className: Ds()("CrosshairBackdropSwatch", ws, {
          Selected: fs
        }),
        style: Ks,
        onClick: Ts,
        children: ls
      })
    }

    function rT(ss) {
      let {
        backdrop: Qs,
        onChange: fs,
        game: Ts
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": ws("crosshairSettings:background"),
        children: [Ts && (0, Hs.jsx)(JT, {
          label: ws("crosshairSettings:bg_game"),
          selected: Ts.selected,
          onClick: Ts.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Hs.jsx)(ls.e, {
            name: "cube"
          })
        }), jT.map((ss => (0, Hs.jsx)(JT, {
          label: ws(`crosshairSettings:bg_${ss}`),
          selected: !(null !== Ts && void 0 !== Ts && Ts.selected) && ss === Qs,
          style: hT(ss),
          onClick: () => {
            fs(ss)
          }
        }, ss)))]
      })
    }

    function uT(ss) {
      let {
        settings: Qs,
        touch: fs,
        backdrop: Ts,
        onChange: ws
      } = ss;
      const {
        t: ls
      } = (0, Ks.D)(), Fs = function(ss) {
        var Qs;
        return null !== (Qs = LT.find((Qs => (0, vT.r)(Qs.settings, ss, dT)))) && void 0 !== Qs ? Qs : null
      }(Qs);
      return (0, Hs.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": ls("crosshairSettings:presets"),
        children: LT.map((ss => {
          const Ks = (null === Fs || void 0 === Fs ? void 0 : Fs.id) === ss.id;
          return (0, Hs.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Ks,
            "data-pad-focusable": !0,
            className: Ds()("CrosshairPreset", {
              Selected: Ks
            }),
            onClick: () => {
              ws(function(ss, Qs) {
                return {
                  ...Qs.settings,
                  growOnClick: ss.growOnClick,
                  forGuns: ss.forGuns
                }
              }(Qs, ss))
            },
            children: [(0, Hs.jsx)("div", {
              className: "CrosshairPresetStage",
              style: hT(Ts),
              children: (0, Hs.jsx)(tT.e, {
                settings: ss.settings,
                touch: fs,
                inPreview: !0
              })
            }), (0, Hs.jsx)("div", {
              className: "CrosshairPresetName",
              children: ls(`crosshairSettings:preset_${ss.id}`)
            })]
          }, ss.id)
        }))
      })
    }
    var IT = fs(1830);

    function pT(ss, Qs) {
      const [fs, ws] = (0, Ts.useState)(!1), Ds = () => {
        ws(!1)
      }, [Ks, ls] = (0, Ts.useState)(!1), Fs = (0, Ts.useRef)({
        growOnClick: ss.growOnClick,
        forGuns: ss.forGuns
      });
      (0, Ts.useEffect)((() => {
        const Qs = Fs.current;
        Fs.current = {
          growOnClick: ss.growOnClick,
          forGuns: ss.forGuns
        }, (ss.growOnClick && !Qs.growOnClick || ss.forGuns && !Qs.forGuns) && ls(!0)
      }), [ss.growOnClick, ss.forGuns]), (0, Ts.useEffect)((() => {
        if (!Ks) return;
        const ss = setTimeout((() => {
          ls(!1)
        }), 600);
        return () => {
          clearTimeout(ss)
        }
      }), [Ks]);
      const vs = fs || Ks;
      return {
        view: {
          pressed: vs,
          spread: vs && ss.forGuns && !ss.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ss => {
            !ss.target.closest(Qs) && (0, IT.d)(ss.currentTarget, ss.pointerId) && ws(!0)
          },
          onPointerUp: Ds,
          onPointerCancel: Ds,
          onLostPointerCapture: Ds
        }
      }
    }

    function xT(ss) {
      let {
        settings: Qs,
        touch: fs,
        backdrop: Ts,
        className: ws,
        children: Ks,
        label: ls
      } = ss;
      const Fs = pT(Qs, ".CrosshairStageControls");
      return (0, Hs.jsxs)("div", {
        className: Ds()("CrosshairStage", ws),
        style: hT(Ts),
        ...Fs.handlers,
        children: [(0, Hs.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": ls,
          children: (0, Hs.jsx)(tT.e, {
            settings: Qs,
            touch: fs,
            inPreview: !0,
            ...Fs.view
          })
        }), Ks]
      })
    }
    const qT = "crosshairFullScreen";

    function mT(ss) {
      let {
        settings: Qs,
        touch: fs,
        backdrop: ws,
        onBackdrop: Fs,
        inGame: Us,
        onChange: as,
        onClose: Bs
      } = ss;
      const {
        t: Os
      } = (0, Ks.D)(), As = (0, Ts.useRef)(null);
      (0, eT.q)("popup", As, Bs),
      function(ss) {
        const Qs = (0, Ts.useRef)(ss);
        Qs.current = ss, (0, Ts.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qT]: !0
          }, "");
          let ss = !1;
          const fs = () => {
            ss = !0, Qs.current()
          };
          return window.addEventListener("popstate", fs), () => {
            var Qs;
            window.removeEventListener("popstate", fs), !ss && null !== (Qs = window.history.state) && void 0 !== Qs && Qs[qT] && window.history.back()
          }
        }), [])
      }(Bs);
      const Ms = (0, Ts.useRef)(Bs);
      Ms.current = Bs, (0, Ts.useEffect)((() => {
        function ss(ss) {
          "Escape" === ss.key && (ss.stopPropagation(), Ms.current())
        }
        return window.addEventListener("keydown", ss, !0), () => {
          window.removeEventListener("keydown", ss, !0)
        }
      }), []);
      const ys = pT(Qs, ".CrosshairFullScreenPanel"),
        [es, ns] = (0, Ts.useState)(!0),
        Ns = es && Us;
      (0, Ts.useEffect)((() => {
        if (Ns) return hs.d.set({
          crosshairGameView: !0
        }), () => {
          hs.d.set({
            crosshairGameView: !1
          })
        }
      }), [Ns]);
      const [cs, Gs] = (0, Ts.useState)(!0);
      return (0, yT.createPortal)((0, Hs.jsxs)("div", {
        ref: As,
        className: "CrosshairFullScreen",
        style: Ns ? void 0 : hT(ws),
        ...ys.handlers,
        children: [(0, Hs.jsx)(tT.e, {
          settings: Qs,
          touch: fs,
          inEditor: !0,
          ...ys.view
        }), (0, Hs.jsxs)("div", {
          className: Ds()("CrosshairFullScreenPanel", {
            Collapsed: !cs
          }),
          children: [(0, Hs.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Hs.jsx)(rT, {
              backdrop: ws,
              onChange: ss => {
                ns(!1), Fs(ss)
              },
              game: Us ? {
                selected: Ns,
                onSelect: () => {
                  ns(!0)
                }
              } : void 0
            }), (0, Hs.jsx)(vs.P, {
              className: "CrosshairPanelToggle",
              ariaLabel: Os(cs ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Gs(!cs)
              },
              children: (0, Hs.jsx)(ls.e, {
                name: cs ? "caret-up" : "pen"
              })
            }), (0, Hs.jsx)(vs.h, {
              className: "CrosshairFullScreenDone",
              onClick: Bs,
              padDefaultFocus: !0,
              children: Os("crosshairSettings:done")
            })]
          }), cs && (0, Hs.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Hs.jsx)(uT, {
              settings: Qs,
              touch: fs,
              backdrop: ws,
              onChange: as
            }), (0, Hs.jsx)(MT, {
              settings: Qs,
              onChange: as
            })]
          })]
        })]
      }), document.body)
    }
    var iT = fs(3907),
      VT = fs(35687);

    function ET(ss) {
      let {
        settings: Qs,
        onChange: fs
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)(), Fs = (0, VT.j)(Qs), [Us, as] = (0, iT.f)(), [Bs, Os] = (0, Ts.useState)(!1), As = (0, Ts.useRef)(null), [Ms, ys] = (0, iT.f)(), [es, ns] = (0, Ts.useState)(!1);
      return (0, Hs.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Hs.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Hs.jsxs)(vs.P, {
            className: Ds()("CrosshairCopy", {
              ActiveSecondaryButton: Us
            }),
            onClick: () => {
              (0, iT.e)(Fs, {
                useShareSheet: !1,
                onOutcome: ss => {
                  Os("failed" === ss), "copied" === ss && as()
                }
              })
            },
            children: [(0, Hs.jsx)(ls.e, {
              name: Us ? "check" : "copy"
            }), " ", ws(Us ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Hs.jsx)(Gs.e, {
            className: "CrosshairPaste",
            domRef: As,
            ariaLabel: ws("crosshairSettings:paste"),
            placeholderText: ws("crosshairSettings:paste"),
            onValueChange: ss => {
              const Qs = (0, VT.f)(ss);
              ns(!Qs && ss.trim().length >= VT.b), Qs && (fs(Qs), As.current.value = "", ys())
            }
          })]
        }), Bs && (0, Hs.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Fs,
          "aria-label": ws("crosshairSettings:copy"),
          onFocus: ss => {
            ss.currentTarget.select()
          }
        }), (0, Hs.jsxs)("div", {
          "aria-live": "polite",
          children: [es && (0, Hs.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: ws("crosshairSettings:pasteInvalid")
          }), Ms && !es && (0, Hs.jsx)("div", {
            className: "CrosshairShareNote",
            children: ws("crosshairSettings:applied")
          })]
        })]
      })
    }
    var zT = fs(35691);
    let YT = "sky";

    function gT(ss) {
      let {
        showing: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), {
        isTouchScreen: ws,
        gameState: Ds,
        clientEscMenuOptions: Fs
      } = (0, hs.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Us = (0, zT.g)(), [as, Bs] = (0, Ts.useState)(YT), Os = ss => {
        YT = ss, Bs(ss)
      }, [As, Ms] = (0, Ts.useState)(!1);
      return (0, Ts.useEffect)((() => {
        Qs || Ms(!1)
      }), [Qs]), (0, Hs.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Hs.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Hs.jsx)(xT, {
            className: "CrosshairPreviewStage",
            settings: Us,
            touch: ws,
            backdrop: as,
            label: fs("crosshairSettings:preview"),
            children: (0, Hs.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Hs.jsx)(rT, {
                backdrop: as,
                onChange: Os
              }), (0, Hs.jsxs)(vs.P, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ms(!0)
                },
                children: [(0, Hs.jsx)(ls.e, {
                  name: "expand"
                }), " ", fs("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Hs.jsx)("div", {
          className: "SettingBox",
          children: (0, Hs.jsx)(uT, {
            settings: Us,
            touch: ws,
            backdrop: as,
            onChange: zT.c
          })
        }), (0, Hs.jsx)(ET, {
          settings: Us,
          onChange: zT.c
        }), ws && (0, Hs.jsx)(lT.c, {
          note: (0, KT.c)(ws, Fs.touchActionButtons) ? fs("crosshairSettings:touchNote") : void 0
        }), (0, Hs.jsx)(MT, {
          settings: Us,
          onChange: zT.c
        }), As && (0, Hs.jsx)(mT, {
          settings: Us,
          touch: ws,
          backdrop: as,
          onBackdrop: Os,
          inGame: "inGame" === Ds,
          onChange: zT.c,
          onClose: () => {
            Ms(!1)
          }
        })]
      })
    }
    var bT = fs(10257),
      WT = fs(1553),
      XT = fs(6121),
      RT = fs(35694),
      PT = fs(5218),
      oT = fs(2201),
      ST = fs(768);
    const sw = (0, Ts.memo)((function() {
      const {
        clientEscMenuOptions: ss
      } = (0, hs.o)(["clientEscMenuOptions"]), {
        recording: Qs,
        clipping: fs,
        hasClipBuffer: ws
      } = (0, Qf.f)("replayRecorder"), Ks = (0, Qf.e)("connectedGame", (ss => ss.replay)), ls = (0, PT.n)(), Fs = !1 === (0, Ms.i)("canRecordReplays");
      (0, Ts.useEffect)((() => {
        ns.gameBridge.send("setRecorderPrefs", {
          clipping: ss.enableClipping,
          clipSeconds: ss.clipDurationSeconds
        })
      }), [ss.enableClipping, ss.clipDurationSeconds]);
      const Us = ls || Ks,
        as = !Us && !Fs,
        Bs = Qs || as,
        Os = as,
        As = Os && fs && !Qs;

      function ys() {
        Bs && ns.gameBridge.send("toggleRecording", null)
      }
      return (0, Hs.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Hs.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Qs ? (0, Hs.jsxs)(Hs.Fragment, {
              children: [(0, Hs.jsxs)(vs.J, {
                className: "ReplayViewerCategoryButton",
                onClick: ys,
                disabled: !Bs,
                children: [(0, Hs.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Hs.jsx)(oT.e, {
                  noaAction: "recordGame"
                })]
              }), (0, Hs.jsx)(RT.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Hs.jsxs)(vs.h, {
              className: "ReplayViewerCategoryButton",
              onClick: ys,
              disabled: !Bs,
              children: [(0, Hs.jsx)("span", {
                children: "Start Recording"
              }), (0, Hs.jsx)(oT.e, {
                noaAction: "recordGame"
              })]
            })
          }), Fs && (0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Us && !Qs && (0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Hs.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Hs.jsx)(ks.c, {
            label: "Enable clipping",
            checked: ss.enableClipping,
            disabled: !Os,
            onClick: function(ss) {
              Os && hs.d.setClientEscMenuOptions({
                enableClipping: ss
              })
            },
            className: Ds()({
              SettingBoxDisabled: !Os
            })
          }), (0, Hs.jsx)(ks.f, {
            name: "Clip duration (seconds)",
            min: ST.m,
            max: ST.i,
            step: ST.c,
            initValue: ss.clipDurationSeconds,
            onChange: function(ss) {
              hs.d.setClientEscMenuOptions({
                clipDurationSeconds: ss
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Os || !ss.enableClipping
          })]
        }), (0, Hs.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Hs.jsxs)(vs.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              As && ns.gameBridge.send("saveClip", null)
            },
            disabled: !As,
            children: [(0, Hs.jsx)("span", {
              children: "Record clip"
            }), (0, Hs.jsx)(oT.e, {
              noaAction: "recordClip"
            })]
          }), ss.enableClipping && !ws && Os && !Qs && (0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Qs && (0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Hs.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Hs.jsxs)(vs.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, PT.k)(!0), hs.d.set({
                openEverythingMenuName: null
              })
            },
            disabled: ls,
            children: [(0, Hs.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Hs.jsx)(oT.e, {
              noaAction: "replayViewerOpen"
            })]
          }), ls && (0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Hs.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Hs.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Hs.jsx)("iframe", {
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
    var Qw = fs(2110);
    const fw = {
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
        icon: () => (0, Hs.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, Hs.jsx)("path", {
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
      UO: {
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

    function Tw() {
      return Promise.all([fs.e(92), fs.e(153), fs.e(152), fs.e(148)]).then((() => fs(43290))).then((ss => ({
        default: ss.ShaderPackCategory
      })), (ss => (console.error("Failed to load the shader pack settings", ss), {
        default: ww
      })))
    }

    function ww() {
      const {
        t: ss
      } = (0, Ks.D)();
      return (0, Hs.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ss("shaderPack:tabLoadFailed")
      })
    }
    var Dw = fs(1544),
      Kw = fs(179);
    const lw = /party\s*voice/i;
    let Fw = !1;

    function vw(ss) {
      return Object.keys(ss).some((ss => ss.startsWith("__reactFiber$")))
    }
    const Uw = ".MenuSideBarBody, .MenuSideBarSection";

    function Hw(ss) {
      var Qs;
      return (null !== (Qs = ss.textContent) && void 0 !== Qs ? Qs : "").replace(/\s+/g, " ").trim()
    }

    function aw(ss) {
      for (const Qs of function(ss) {
          const Qs = new Set;
          for (const fs of ss.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Qs.add(fs);
          for (const fs of [ss, ...ss.querySelectorAll(Uw)])
            for (const ss of fs.children) Qs.add(ss);
          return [...Qs]
        }(ss))
        if (!vw(Qs) || !Qs.matches(Uw) && lw.test(Hw(Qs))) return Qs;
      return null
    }

    function Bw(ss) {
      return ss.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Ow = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Aw(ss) {
      const Qs = document.createTreeWalker(ss, NodeFilter.SHOW_TEXT, {
        acceptNode: ss => {
          var Qs, fs;
          return Ow.has(null !== (Qs = null === (fs = ss.parentElement) || void 0 === fs ? void 0 : fs.tagName.toUpperCase()) && void 0 !== Qs ? Qs : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Ds = Qs.nextNode(); null !== Ds; Ds = Qs.nextNode()) {
        var fs;
        const ss = (null !== (fs = Ds.textContent) && void 0 !== fs ? fs : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ss) {
          var Ts, ws;
          return (null !== (Ts = null === (ws = ss.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === ws ? void 0 : ws[0]) && void 0 !== Ts ? Ts : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Mw(ss, Qs) {
      const fs = Bw(Qs).slice(0, 40) || "blank";
      return `${(Bw(ss.toLowerCase())||"none").slice(0,Math.max(23,Kw.eb-1-fs.length))}:${fs}`.slice(0, Kw.eb)
    }
    const yw = ["bug", "feedback"],
      ew = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      nw = ["idea", "balance", "like", "dislike", "other"],
      Nw = {
        bug: ew,
        feedback: nw
      },
      Gw = ["minor", "moderate", "urgent"],
      jw = ["image/png", "image/jpeg", "image/webp"],
      Cw = [...jw, "video/mp4", "video/webm"];
    const kw = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      hw = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Zw = fs(35698),
      Lw = fs(155),
      dw = fs(1284);
    const tw = 1024 * Number.parseInt("32KB", 10),
      Jw = ["recentErrors", "deviceLines"];

    function rw(ss) {
      var Qs;
      return (new TextEncoder).encode(null !== (Qs = JSON.stringify(ss)) && void 0 !== Qs ? Qs : "").length
    }

    function uw(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ss, Qs;
          const fs = null !== (ss = null === (Qs = ts.userContextManager.peekCurrentUserContext()) || void 0 === Qs ? void 0 : Qs.getMetricsCookies()) && void 0 !== ss ? ss : null;
          return tw - (null === fs ? 4096 : rw(fs) + 512)
        }(),
        fs = ss;
      for (const Ts of Jw) {
        if (rw(fs) <= Qs) break;
        const ss = {
          ...fs.context
        };
        delete ss[Ts], fs = {
          ...fs,
          context: ss
        }
      }
      return fs
    }
    var Iw = fs(649),
      pw = fs(1303),
      xw = fs(1639),
      qw = fs(1854),
      mw = fs(4278),
      iw = fs(1461),
      Vw = fs(713);
    async function Ew(ss, Qs) {
      let fs;
      const Ts = new Promise((ss => {
        fs = setTimeout((() => {
          ss(!1)
        }), Qs)
      }));
      try {
        return await Promise.race([ss.then((() => !0)), Ts])
      } finally {
        clearTimeout(fs)
      }
    }
    var zw = fs(701),
      Yw = fs(1467),
      gw = fs(1974);
    async function bw(ss) {
      const Qs = kw,
        Ts = (0, Vw.g)(),
        ws = {
          build: "" === Ts ? String(Iw.d) : `${Iw.d}+${Ts}`,
          client: Ef.w.client,
          site: ds.siteUsed,
          userAgent: navigator.userAgent.slice(0, Qs.userAgentLength),
          language: DQ.e.get().getCurrentLanguageCode()
        },
        Ds = (0, zw.peekVisitSessionId)();
      null !== Ds && (ws.visitSessionId = Ds);
      const Ks = (0, xw.e)().route.slice(0, Qs.routeLength);
      "" !== Ks && (ws.route = Ks);
      const ls = (0, mw.j)();
      null !== ls && (ws.replayRecordingId = ls);
      const Fs = qw.e.appHello;
      if (Fs) {
        ws.app = {
          platform: Fs.platform
        };
        const ss = [Fs.appVersion, "" === Fs.build ? "" : `(${Fs.build})`].filter(Boolean).join(" ");
        "" !== ss && (ws.app.version = ss.slice(0, Qs.stringLength))
      }
      const vs = (0, Yw.k)();
      null !== vs.renderBackend && (ws.renderBackend = vs.renderBackend.slice(0, Qs.stringLength));
      const Us = (0, iw.e)();
      if (null !== Us.gameNameWithVariation) {
        ws.game = Us.gameNameWithVariation, null !== Us.lobbyName && (ws.lobby = (0, pw.P)(Us.lobbyName) ? String(Us.lobbyName) : "private");
        const ss = function(ss) {
          if (null !== ss) try {
            return new URL(ss).host || void 0
          } catch {
            return
          }
        }(Us.websocketUrl);
        void 0 !== ss && (ws.serverId = ss.slice(0, Qs.stringLength)), null !== vs.fps && (ws.fps = Math.round(10 * vs.fps) / 10), null !== vs.pingMs && (ws.pingMs = Math.round(vs.pingMs))
      } else void 0 !== ss && "" !== ss && (ws.game = ss.slice(0, Qs.stringLength));
      const Hs = function() {
        const ss = kw.recentErrorFieldLength;
        return (0, gw.k)().slice(-kw.recentErrors).map((Qs => {
          let {
            atMs: fs,
            kind: Ts,
            code: ws,
            message: Ds,
            fingerprint: Ks
          } = Qs;
          const ls = {
            atMs: Math.round(fs),
            kind: Ts.slice(0, ss),
            code: ws.slice(0, ss),
            message: Ds
          };
          return null !== Ks && (ls.fingerprint = Ks), ls
        }))
      }();
      Hs.length > 0 && (ws.recentErrors = Hs);
      const as = await async function() {
        let ss;
        return await Ew((async () => {
          const Qs = await fs.e(35).then((() => fs(35578)));
          await Ew(Qs.clientHintsRead, 300), ss = Qs.debugDeviceLines().slice(0, kw.deviceLines).map((ss => ss.slice(0, kw.deviceLineLength)))
        })().catch((ss => {
          console.warn("The player report's device lines didn't load", ss)
        })), 1500), ss
      }();
      return void 0 !== as && (ws.deviceLines = as), ws
    }
    var Ww = fs(318),
      Xw = fs(5309);
    let Rw = null,
      Pw = !1,
      ow = null,
      Sw = 0;
    const sD = new Set;

    function QD() {
      return !0 === Rw && !Pw
    }

    function fD() {
      for (const Qs of [...sD]) try {
        Qs()
      } catch (ss) {
        console.warn("A player report listener threw", ss)
      }
    }

    function TD() {
      return null !== ow || null !== Rw || performance.now() < Sw || (ow = (0, Xw.k)(Ww.x).catch((ss => (console.warn("The player reports flag couldn't be read", ss), null))).then((ss => {
        if (ow = null, null === ss) return void(Sw = performance.now() + 6e4);
        const Qs = QD();
        Rw = ss, QD() !== Qs && fD()
      }))), QD()
    }

    function wD(ss) {
      const {
        maxAttachments: Qs,
        contentTypes: fs
      } = function(ss) {
        return ss ? {
          maxAttachments: 2,
          contentTypes: jw
        } : {
          maxAttachments: 5,
          contentTypes: Cw
        }
      }(ss);
      return {
        maxFiles: Qs,
        contentTypes: fs,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function DD() {
      return wD(function() {
        var ss;
        const Qs = null === (ss = ts.userContextManager.peekCurrentUserContext()) || void 0 === ss ? void 0 : ss.signedInAccountId();
        return void 0 === Qs || null === Qs
      }())
    }
    async function KD(ss, Qs) {
      const fs = new Set,
        Ts = new Set;
      return await Promise.all(ss.map((async ss => {
        const ws = Qs[ss.index];
        void 0 === ws || Ts.has(ss.index) || (Ts.add(ss.index), await async function(ss, Qs) {
          try {
            const fs = await fetch(ss.uploadUrl, {
                method: "PUT",
                headers: ss.headers,
                body: Qs,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, dw.r)(Zw.p + (0, Zw.q)(Qs.size))
              }),
              Ts = fs.ok || 412 === fs.status;
            return Ts || console.warn(`A player report attachment's upload was answered ${fs.status}`), Ts
          } catch (fs) {
            return console.warn("A player report attachment didn't upload", fs instanceof Error ? fs.name : ""), !1
          }
        }(ss, ws) && fs.add(ss.index))
      }))), Qs.flatMap(((ss, Qs) => fs.has(Qs) ? [] : [Qs]))
    }

    function lD(ss) {
      if (!(ss instanceof Lw.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ss.httpCode) {
        const Qs = ss.responseBody,
          fs = function(ss) {
            return "string" === typeof ss && hw.includes(ss)
          }(null === Qs || void 0 === Qs ? void 0 : Qs.reason) ? Qs.reason : "invalid";
        return "disabled" === fs ? (function() {
          const ss = QD();
          Pw = !0, ss && fD()
        }(), {
          ok: !1,
          reason: fs
        }) : "rateLimited" === fs ? {
          ok: !1,
          reason: fs
        } : {
          ok: !1,
          reason: "refused",
          refusal: fs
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

    function FD(ss) {
      return (0, ts.postJsonWithMetricsCookiesAndJsonResponse)(`${IQ.clientSideServerUrls.indexUrl}/index/player-report/submit`, ss, {
        retries: 0
      })
    }
    async function vD(ss) {
      try {
        if (!1 === Rw || Pw) return {
          ok: !1,
          reason: "disabled"
        };
        const fs = {
            ...ss,
            text: ss.text.trim(),
            files: [...ss.files]
          },
          Ts = function(ss, Qs) {
            let {
              kind: fs,
              category: Ts,
              severity: ws,
              text: Ds,
              files: Ks
            } = ss;
            if (!(fs in Nw)) return "invalid";
            if (!Nw[fs].includes(Ts)) return "badCategory";
            if ("bug" === fs && (void 0 === ws || !Gw.includes(ws))) return "badSeverity";
            if (Ds.length < Qs.minTextLength) return "textTooShort";
            if (Ds.length > Qs.maxTextLength) return "textTooLong";
            if (Ks.length > Qs.maxFiles) return "tooManyAttachments";
            for (const ls of Ks) {
              if (!Qs.contentTypes.includes(ls.type)) return "attachmentTypeNotAllowed";
              if (ls.size < 1) return "invalid";
              if (ls.size > Qs.maxFileBytes) return "attachmentTooLarge"
            }
            return null
          }(fs, DD());
        if (null !== Ts) return {
          ok: !1,
          reason: "refused",
          refusal: Ts
        };
        const ws = fs.files.map((ss => ({
            contentType: ss.type,
            byteLength: ss.size
          }))),
          Ds = await bw(fs.game).catch((ss => (console.warn("A player report's context couldn't be read", ss), {}))),
          Ks = {
            kind: fs.kind,
            category: fs.category,
            text: fs.text,
            attachments: ws,
            context: Ds
          };
        let ls;
        "bug" === fs.kind && (Ks.severity = fs.severity);
        try {
          ls = await async function(ss) {
            const Qs = uw(ss);
            try {
              return await FD(Qs)
            } catch (fs) {
              const Ts = uw(ss, 0);
              if (!(fs instanceof Lw.d) || 413 !== fs.httpCode || JSON.stringify(Ts) === JSON.stringify(Qs)) throw fs;
              return await FD(Ts)
            }
          }(Ks)
        } catch (Qs) {
          return lD(Qs)
        }
        const Fs = !0 === ls.attachmentsRefused,
          vs = Fs ? [] : await KD(Array.isArray(ls.uploads) ? ls.uploads : [], fs.files);
        return {
          ok: !0,
          reportId: String(ls.reportId),
          attachmentsFailed: vs.length,
          attachmentsRefused: Fs
        }
      } catch (fs) {
        return console.warn("A player report couldn't be sent", fs instanceof Error ? fs.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var UD = fs(1524),
      HD = fs(4408);
    const aD = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severity: "minor",
      text: "",
      game: ""
    };
    let BD = aD,
      OD = null,
      AD = 0;

    function MD() {
      var ss;
      const Qs = ts.userContextManager.peekCurrentUserContextOwner();
      return null === Qs ? null : null !== (ss = Qs.signedInAccountId()) && void 0 !== ss ? ss : "guest"
    }

    function yD(ss, Qs) {
      return ss.kind === Qs.kind && ss.categories.bug === Qs.categories.bug && ss.categories.feedback === Qs.categories.feedback && ss.severity === Qs.severity && ss.text === Qs.text && ss.game === Qs.game
    }

    function eD() {
      const ss = MD();
      return null !== ss && null !== OD && ss !== OD && ND(), {
        opened: BD,
        owner: null !== ss && void 0 !== ss ? ss : OD,
        confirmedSends: AD
      }
    }

    function nD(ss, Qs) {
      BD = function(ss) {
        let {
          categories: Qs,
          text: fs,
          game: Ts
        } = ss;
        return null === Qs.bug && null === Qs.feedback && "" === fs && "" === Ts
      }(ss) ? aD : ss, OD = null !== Qs && void 0 !== Qs ? Qs : MD()
    }

    function ND() {
      BD = aD, OD = null
    }
    const cD = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      GD = {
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
      jD = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      CD = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      kD = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      hD = 1048576;

    function ZD(ss) {
      return ss.contentTypes.some((ss => ss.startsWith("video/")))
    }

    function LD(ss) {
      return {
        min: String(ss.minTextLength),
        max: String(ss.maxFiles),
        size: String(Math.floor(ss.maxFileBytes / hD))
      }
    }
    const dD = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function tD(ss, Qs) {
      return "attachmentTypeNotAllowed" !== ss || ZD(Qs) ? dD[ss] : "feedback:fileTypeImages"
    }
    var JD = fs(4567);
    const rD = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function uD(ss) {
      var Qs;
      const fs = null === (Qs = /\.([a-z0-9]+)$/i.exec(ss.name)) || void 0 === Qs ? void 0 : Qs[1].toLowerCase(),
        Ts = "" === ss.type && void 0 !== fs ? rD[fs] : void 0;
      return void 0 === Ts ? ss : new File([ss], ss.name, {
        type: Ts,
        lastModified: ss.lastModified
      })
    }

    function ID(ss, Qs) {
      return ss.contentTypes.some((ss => ss === Qs))
    }

    function pD(ss) {
      let {
        files: Qs,
        onChange: fs,
        limits: ws,
        disabled: Ds
      } = ss;
      const {
        t: Fs
      } = (0, Ks.D)(), Us = (0, Ts.useRef)(null), [as, Bs] = (0, Ts.useState)(null), Os = LD(ws);
      return (0, Hs.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Hs.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Hs.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [ZD(ws) && Fs("feedback:attachHintClips", Os), !ZD(ws) && Fs("feedback:attachHintImages", Os)]
          }), (0, Hs.jsx)("input", {
            ref: Us,
            type: "file",
            accept: ws.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ss => {
              var Ts;
              const Ds = Array.from(null !== (Ts = ss.target.files) && void 0 !== Ts ? Ts : []);
              ss.target.value = "";
              const Ks = function(ss, Qs, fs) {
                const Ts = [...ss];
                let ws = null;
                for (const Ds of Qs.map(uD)) {
                  let ss = null;
                  ID(fs, Ds.type) ? 0 === Ds.size ? ss = "invalid" : Ds.size > fs.maxFileBytes ? ss = "attachmentTooLarge" : Ts.length >= fs.maxFiles && (ss = "tooManyAttachments") : ss = "attachmentTypeNotAllowed", null === ss ? Ts.push(Ds) : ws ??= ss
                }
                return {
                  files: Ts,
                  refusal: ws
                }
              }(Qs, Ds, ws);
              Bs(Ks.refusal), fs(Ks.files)
            }
          }), (0, Hs.jsx)(vs.h, {
            className: "PlayerFeedbackAttachButton",
            disabled: Ds || Qs.length >= ws.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, JD.f)(Us.current)
            },
            children: Fs("feedback:attach")
          })]
        }), Qs.length > 0 && (0, Hs.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Qs.map(((ss, Ts) => {
            return (0, Hs.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, Hs.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ss.name
              }), (0, Hs.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (ws = ss.size, ws >= hD ? `${(ws/hD).toFixed(1)} MB` : `${Math.max(1,Math.round(ws/1024))} KB`)
              }), (0, Hs.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Fs("feedback:removeFile", {
                  name: ss.name
                }),
                onClick: () => {
                  Bs(null), fs(Qs.filter(((ss, Qs) => Qs !== Ts)))
                },
                children: (0, Hs.jsx)(ls.e, {
                  name: "xmark"
                })
              })]
            }, `${Ts}:${ss.name}`);
            var ws
          }))
        }), null !== as && (0, Hs.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Fs(tD(as, ws), Os)
        })]
      })
    }

    function xD(ss, Qs) {
      return ss.attachmentsRefused && Qs > 0 ? "feedback:sentWithoutAttachments" : ss.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function qD(ss) {
      let {
        close: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), {
        gameState: ws
      } = (0, hs.o)(["gameState"]), Ds = DD(), [ls] = (0, Ts.useState)(eD), {
        opened: Fs
      } = ls, [vs, Us] = (0, Ts.useState)(Fs.kind), [as, Bs] = (0, Ts.useState)(Fs.categories), [Os, As] = (0, Ts.useState)(Fs.severity), [Ms, ys] = (0, Ts.useState)(Fs.text), [ns, Ns] = (0, Ts.useState)(Fs.game), [cs, Cs] = (0, Ts.useState)([]), [ks, Zs] = (0, Ts.useState)(!1), [Ls, ds] = (0, Ts.useState)(null), ts = (0, Ts.useRef)(!0), rs = (0, Ts.useRef)(!1), us = (0, Ts.useRef)(Fs);
      us.current = {
        kind: vs,
        categories: as,
        severity: Os,
        text: Ms,
        game: ns
      }, (0, Ts.useEffect)((() => () => {
        ts.current = !1, rs.current || function(ss, Qs) {
          Qs.confirmedSends !== AD && yD(ss, Qs.opened) || nD(ss, Qs.owner)
        }(us.current, ls)
      }), [ls]);
      const Is = "bug" === vs,
        ps = as[vs],
        xs = Ms.trim(),
        qs = xs.length >= Ds.minTextLength,
        ms = null !== ps && qs && !ks,
        is = "inGame" !== ws,
        Vs = !(0, es.isMobileApp)(),
        Es = LD(Ds),
        zs = async () => {
          if (null === ps || !ms) return;
          Zs(!0), ds(null);
          const ss = ns.trim(),
            fs = {
              kind: vs,
              category: ps,
              ...Is ? {
                severity: Os
              } : {},
              text: xs,
              files: cs,
              ...is && "" !== ss ? {
                game: ss
              } : {}
            },
            Ts = us.current;
          let ws;
          rs.current = !0, nD(Ts, ls.owner);
          try {
            ws = await vD(fs)
          } catch (Fs) {
            console.warn("The feedback form's report threw", Fs), ws = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === ws.ok) return AD++, yD(BD, Ts) && ND(), yf.g.showMessage({
            translationKey: xD(ws, cs.length)
          }), void Qs();
          if (!ts.current) {
            const ss = "disabled" === ws.reason ? "feedback:disabled" : function(ss) {
              const Qs = MD();
              return yD(BD, ss) && (null === Qs || null === OD || Qs === OD)
            }(Ts) ? "feedback:failedKept" : "feedback:failed";
            return void yf.g.showMessage({
              translationKey: ss
            })
          }
          const Ks = function(ss, Qs) {
            switch (ss.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return tD(ss.refusal, Qs);
              default:
                return "feedback:failed"
            }
          }(ws, Ds);
          rs.current = !1, Zs(!1), ds(Ks)
        }, Ys = Is ? ew.map((ss => ({
          value: ss,
          label: fs(GD[ss])
        }))) : nw.map((ss => ({
          value: ss,
          label: fs(jD[ss])
        })));
      return (0, Hs.jsxs)(UD.h, {
        className: "PlayerFeedbackForm",
        title: "feedback:title",
        confirm: {
          text: "feedback:send",
          onClick: () => {
            zs()
          },
          disabled: !ms,
          loading: ks
        },
        cancel: {
          text: "feedback:close",
          onClick: Qs
        },
        padStartsOn: "content",
        children: [(0, Hs.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ks,
          children: (0, Hs.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Hs.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Hs.jsx)(HD.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: fs("feedback:title"),
                options: yw.map((ss => ({
                  value: ss,
                  label: fs(cD[ss])
                }))),
                value: vs,
                onChange: Us,
                padTabs: "1"
              })
            }), (0, Hs.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Hs.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: fs("feedback:type")
              }), (0, Hs.jsx)(SQ.d, {
                options: Ys,
                value: null !== ps && void 0 !== ps ? ps : "",
                placeholder: fs("feedback:chooseType"),
                disabled: ks,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ss => {
                  Bs(Is ? {
                    ...as,
                    bug: ss.value
                  } : {
                    ...as,
                    feedback: ss.value
                  })
                }
              }, vs)]
            }), Is && (0, Hs.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Hs.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: fs("feedback:howBad")
              }), (0, Hs.jsx)(HD.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: fs("feedback:howBad"),
                options: Gw.map((ss => ({
                  value: ss,
                  label: fs(CD[ss])
                }))),
                value: Os,
                onChange: As
              })]
            }), is && (0, Hs.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Hs.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: fs("general:game")
              }), (0, Hs.jsx)(Gs.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Fs.game,
                placeholderText: fs("feedback:gamePlaceholder"),
                ariaLabel: fs("feedback:gamePlaceholder"),
                onValueChange: Ns
              })]
            }), (0, Hs.jsx)(Gs.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Ds.maxTextLength,
              defaultValue: Fs.text,
              placeholderText: fs(kD[vs]),
              ariaLabel: fs(kD[vs]),
              onValueChange: ys
            }), (0, Hs.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Hs.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!qs && fs("feedback:tooShort", Es), qs && null === ps && fs("feedback:chooseTypeToSend")]
              }), (0, Hs.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Ms.length} / ${Ds.maxTextLength}`
              })]
            }), Vs && (0, Hs.jsx)(pD, {
              files: cs,
              onChange: Cs,
              limits: Ds,
              disabled: ks
            }), Is && (0, Hs.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: fs("feedback:playerReportNote")
            })]
          })
        }), null !== Ls && (0, Hs.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: fs(Ls, Es)
        })]
      })
    }

    function mD() {
      const [ss, Qs] = (0, Ts.useState)(TD);
      return (0, Ts.useEffect)((() => {
        const ss = () => {
          Qs(TD())
        };
        return ss(), fs = ss, sD.add(fs), () => {
          sD.delete(fs)
        };
        var fs
      }), []), ss
    }

    function iD() {
      BQ.NotificationProvider.showCustomPopup({
        body: ss => (0, Hs.jsx)(qD, {
          close: ss
        }),
        middleScreenPopupClassName: "PlayerFeedbackPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        unlockPointerKey: "playerFeedbackForm"
      })
    }
    const VD = (0, Ts.lazy)((() => fs.e(314).then((() => fs(43277))).then((ss => ({
        default: ss.BloxdInformation
      }))))),
      ED = (0, Ts.lazy)(Tw);

    function zD(ss) {
      return ss ? "general" : "account"
    }
    const YD = new Map,
      gD = (0, Ts.memo)((function(ss) {
        let {
          show: Qs,
          setBeforeResumeCallback: fs
        } = ss;
        (0, ys.c)();
        const {
          gameState: ws,
          openSettingsCategory: Ds
        } = (0, hs.o)(["gameState", "openSettingsCategory"]), {
          userContext: Fs
        } = (0, As.e)(), {
          t: Us
        } = (0, Ks.D)(), as = (0, Os.b)(), Gs = function() {
          if (mD()) return {
            faIcon: "bug",
            title: "feedback:entry",
            onClick: iD,
            padDestructive: !1
          }
        }(), Cs = (0, Ms.i)("minChunkAddDist"), ks = "inGame" === ws, [Zs, ts] = (0, Ts.useState)(zD(ks)), [rs, us] = (0, Ts.useState)(null), [Is, ps] = (0, Ts.useState)([]), xs = (0, Ts.useRef)(function() {
          const ss = new Date,
            Qs = 6 * (ss.getMonth() + ss.getDate()) % xQ.B.length;
          return [...xQ.B, ...xQ.B].slice(Qs, Qs + 6)
        }()), qs = (0, Ts.useRef)(null), ms = (0, Ts.useRef)(null), is = (0, vf.i)(WT.k, (0, WT.d)()), Vs = Object.keys(fw).filter((ss => {
          switch (ss) {
            case "replayViewer":
              return ks;
            case "developerTools":
              return Fs.playerHasRank("developer") || !1;
            case "texturePack":
              return es.featureFlags.settings.canChangeTexturePack;
            case "UO":
              return es.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return es.featureFlags.useSocialFeatures || null !== Fs.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== ds.siteUsed;
            case "controller":
              return es.featureFlags.useControllerSupport && (is || "controller" === Zs);
            default:
              return !0
          }
        }));
        (0, vf.f)("toggleFullCoordinateOverlay", (() => {
          const ss = bf("showCoordinates") && bf("showChunkCoordinates") && bf("showFPS");
          Wf("showCoordinates", !ss), Wf("showChunkCoordinates", !ss), Wf("showFPS", !ss), as()
        })), (0, vf.f)("updatedChunkLoadDist", (() => {
          as()
        })), (0, Ts.useEffect)((() => {
          if (us(null), null === hs.d.get("openSettingsCategory")) {
            const ss = (0, Dw.i)() ? YD.get(ks) : void 0;
            ts(ss && Vs.includes(ss) ? ss : zD(ks))
          }
        }), [Qs]), (0, Ts.useEffect)((() => {
          if (Qs && ms.current) return function(ss) {
            if (Fw) return () => {};
            let Qs = null,
              fs = null;
            const Ts = () => {
                var ss;
                null !== fs && (clearTimeout(fs), fs = null), null === (ss = Qs) || void 0 === ss || ss.disconnect(), Qs = null
              },
              ws = () => {
                const Qs = aw(ss);
                null !== Qs && (Fw = !0, Ts(), (0, jQ.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Mw(window.location.hostname, Aw(Qs))
                }))
              };
            return fs = setTimeout((() => {
              fs = null, ws(), Fw || (Qs = new MutationObserver(ws), Qs.observe(ss, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Ts
          }(ms.current)
        }), [Qs]), (0, Ts.useEffect)((() => {
          null !== Ds && (ts(Ds), YD.set(ks, Ds), hs.d.set({
            openSettingsCategory: null
          }))
        }), [Ds, ks]), (0, Ts.useLayoutEffect)((() => {
          qs.current && (qs.current.scrollTop = 0)
        }), [Zs, Qs]), (0, Ts.useEffect)((() => {
          "updateLog" === Zs && (0, cs.b)().then(ps)
        }), [Zs]), (0, Ts.useEffect)((() => {
          if ((0, If.O)(Cs)) return;
          const [ss, Qs] = (0, wT.f)(), [fs, Ts] = (0, Lf.h)(Cs), ws = (0, Qw.d)(Cs[0], ss, fs), Ds = (0, Qw.d)(Cs[1], Qs, Ts);
          ns.gameBridge.send("setChunkAddDistance", {
            horizontal: ws,
            vertical: Ds
          })
        }), [Cs]);
        const Es = (0, Ts.useCallback)((async () => {
          rs && (await rs(), us(null))
        }), [rs]);

        function zs() {
          hs.d.set({
            openEverythingMenuName: null
          })
        }
        return (0, Ts.useEffect)((() => {
          fs((() => Es))
        }), [Es, fs]), (0, Hs.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Qs ? {} : {
            display: "none"
          },
          children: [(0, Hs.jsx)("div", {
            ref: ms,
            className: "MenuSideBar",
            children: (0, Hs.jsx)("div", {
              className: "MenuSideBarBody",
              children: (0, Hs.jsx)(Bs, {
                items: Vs.map((ss => {
                  const Qs = fw[ss].icon;
                  return {
                    id: ss,
                    faIcon: "string" === typeof Qs ? Qs : void 0,
                    iconElement: "string" === typeof Qs ? void 0 : (0, Hs.jsx)(Qs, {}),
                    title: Us(fw[ss].displayName),
                    redDot: !1
                  }
                })),
                link: Gs,
                selectedItemId: Zs,
                onClick: ss => {
                  !async function(ss) {
                    await Es(), ts(ss), YD.set(ks, ss)
                  }(ss)
                }
              })
            })
          }), (0, Hs.jsxs)("div", {
            ref: qs,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Zs && (0, Hs.jsx)(RQ, {
              showing: Qs,
              inGame: ks
            }), "general" === Zs && (0, Hs.jsx)(Kf, {
              inGame: ks
            }), "audio" === Zs && (0, Hs.jsx)(lf, {}), "notifications" === Zs && (0, Hs.jsx)(Zf, {}), "graphics" === Zs && (0, Hs.jsx)(TT, {
              minChunkAddDist: null !== Cs && void 0 !== Cs ? Cs : [2, 2],
              getValue: bf,
              onChange: Wf,
              setApplySettingsCallback: us
            }), "controls" === Zs && (0, Hs.jsx)(DT.e, {}), "crosshair" === Zs && (0, Hs.jsx)(gT, {
              showing: Qs
            }), "controller" === Zs && es.featureFlags.useControllerSupport && (0, Hs.jsx)(bT.c, {}), es.featureFlags.settings.canChangeTexturePack && "texturePack" === Zs && (0, Hs.jsx)(XT.d, {
              setApplySettingsCallback: us
            }), es.featureFlags.settings.canUseShaderPacks && "UO" === Zs && (0, Hs.jsx)(Ts.Suspense, {
              fallback: null,
              children: (0, Hs.jsx)(ED, {
                setApplySettingsCallback: us
              })
            }), "updateLog" === Zs && (0, Hs.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Hs.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Is.map(((ss, Qs) => (0, Hs.jsx)(Ns.b, {
                  updateLog: ss,
                  index: Qs,
                  close: zs
                }, Qs)))
              })
            }), "information" === Zs && (0, Hs.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Hs.jsx)(Ts.Suspense, {
                fallback: null,
                children: (0, Hs.jsx)(VD, {})
              })
            }), "alternativeDomains" === Zs && (0, Hs.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Hs.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Us("settingsMenu:unblockedDomainsDescription")
              }), (0, Hs.jsx)("div", {
                className: "AlternativeDomainsList",
                children: xs.current.map((ss => (0, Hs.jsxs)(vs.h, {
                  onClick: () => {
                    window.open(`https://${ss}`)
                  },
                  children: [(0, Hs.jsx)(ls.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", ss]
                }, ss)))
              })]
            }), "replayViewer" === Zs && (0, Hs.jsx)(sw, {}), "developerTools" === Zs && (0, Hs.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Hs.jsx)(Ls, {
                setApplySettingsCallback: us
              })
            }), null !== rs && (0, Hs.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Hs.jsx)(vs.h, {
                className: "SettingsMenuRightFooterButton",
                onClick: Es,
                children: Us("general:apply")
              })
            })]
          })]
        })
      }));
    var bD = fs(3838),
      WD = fs(1738),
      XD = fs(3165),
      RD = fs(5362);
    const PD = (0, Ts.lazy)((() => Promise.resolve().then((() => fs(5744))).then((ss => (ss.needGameClientAfterPaint(), (0, bD.d)((ss => ss.loadCharacterCustomisationUI()), (ss => ss.CharacterCustomisationUI))))))),
      oD = "openCustomisationTab";

    function SD(ss) {
      var Qs, fs, ws;
      let {
        show: Ds
      } = ss;
      const {
        userContext: Ks
      } = (0, As.e)(), ls = (0, bs.usePurchasesAllowed)(), Fs = (0, Ts.useRef)(null);
      var vs, Us;
      Ks !== ts.NULL_USER_CONTEXT && (null === (Qs = Fs.current) || void 0 === Qs ? void 0 : Qs.whamm) !== Ks.whamm && (Fs.current = {
        whamm: Ks.whamm,
        mountKey: (null !== (vs = null === (Us = Fs.current) || void 0 === Us ? void 0 : Us.mountKey) && void 0 !== vs ? vs : -1) + 1
      });
      const [as, Os] = (0, Ts.useState)("characters");
      if ((0, vf.f)(oD, Os), !Ds) return null;
      const Ms = null !== (0, WD.g)(Date.now()),
        ys = Ks.getOwnedCosmeticPacks(),
        es = xQ.dc.filter((ss => "pet" === ss || "aura" === ss ? Ms || (0, XD.n)(ss).some((Qs => Qs !== `${ss}_none` && (0, XD.C)(ss, Qs, ys))) : "cape" !== ss && "nameColour" !== ss || (0, Vs.b)(Ks.getPlayerRanks()) || ls)).map((ss => ({
          id: ss,
          faIcon: xQ.M[ss],
          title: xQ.Q[ss],
          redDot: !1
        })));
      return (0, Hs.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Hs.jsx)("div", {
          className: "MenuSideBar",
          children: (0, Hs.jsx)(Bs, {
            items: es,
            selectedItemId: as,
            onClick: ss => {
              Os(ss)
            }
          })
        }), (0, Hs.jsx)("div", {
          className: "MenuBody",
          children: (0, Hs.jsx)(Ts.Suspense, {
            fallback: (0, Hs.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Hs.jsx)(Cs.c, {})
            }),
            children: (0, Hs.jsx)(PD, {
              selectedTab: as,
              noWebGlFallback: QK
            }, null !== (fs = null === (ws = Fs.current) || void 0 === ws ? void 0 : ws.mountKey) && void 0 !== fs ? fs : 0)
          })
        })]
      })
    }

    function sK() {
      const {
        t: ss
      } = (0, Ks.D)();
      return (0, Hs.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: ss((0, RD.f)((0, RD.e)()))
      })
    }
    const QK = (0, Hs.jsx)(sK, {});
    var fK = fs(1619),
      TK = fs(1628),
      wK = fs(35709),
      DK = fs(5582),
      KK = fs(4908),
      lK = fs(5015),
      FK = fs(10155),
      vK = fs(35716),
      UK = fs(35728),
      HK = fs(2137),
      aK = fs(2118),
      BK = fs(6043),
      OK = fs(1335),
      AK = fs(1826),
      MK = fs(10231),
      yK = fs(3532),
      eK = fs(3534);

    function nK(ss) {
      return ss ? Object.keys(ss).sort(((Qs, fs) => {
        var Ts, ws, Ds, Ks;
        const ls = (null !== (Ts = null === (ws = ss[fs]) || void 0 === ws ? void 0 : ws.sortPriority) && void 0 !== Ts ? Ts : 0) - (null !== (Ds = null === (Ks = ss[Qs]) || void 0 === Ks ? void 0 : Ks.sortPriority) && void 0 !== Ds ? Ds : 0);
        return 0 !== ls ? ls : Qs.localeCompare(fs)
      })) : []
    }
    const NK = [{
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

    function cK(ss) {
      for (const {
          threshold: Qs,
          suffix: fs
        }
        of NK)
        if (ss >= Qs) {
          const Ts = ss / Qs;
          return Ts >= 100 ? `${Math.floor(Ts)}${fs}` : Ts >= 10 ? `${Ts.toFixed(1).replace(/\.0$/,"")}${fs}` : `${Ts.toFixed(2).replace(/\.?0+$/,"")}${fs}`
        } return String(ss)
    }
    const GK = {
        normal: "0.8em",
        big: "1em"
      },
      jK = (0, Ts.memo)((function(ss) {
        let {
          item: Qs,
          amount: fs = 0,
          size: Ts = "normal",
          tier: ws = null
        } = ss;
        return (0, Hs.jsx)("div", {
          className: Ds()("SmpSlot", `SmpSlot-${Ts}`),
          children: Qs && (0, Hs.jsx)(HK.e, {
            itemName: Qs,
            amount: fs > 1 ? fs : 0,
            amountFontSize: GK[Ts],
            enchantmentTier: ws
          })
        })
      }));

    function CK(ss) {
      let {
        amount: Qs,
        exact: fs = !1,
        className: Ts
      } = ss;
      return (0, Hs.jsxs)("span", {
        className: Ds()("SmpGold", Ts),
        children: [(0, Hs.jsx)("span", {
          className: "SmpCoin",
          children: (0, Hs.jsx)(HK.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), fs ? Qs.toLocaleString("en-US") : cK(Qs)]
      })
    }

    function kK(ss) {
      let {
        count: Qs = 5,
        grid: fs = !1
      } = ss;
      return (0, Hs.jsx)("div", {
        className: fs ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Qs
        }, ((ss, Qs) => (0, Hs.jsxs)("div", {
          className: Ds()(fs ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Hs.jsx)("div", {
            className: Ds()("SmpSlot", fs ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Hs.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Hs.jsx)("b", {}), (0, Hs.jsx)("small", {})]
          }), (0, Hs.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Qs)))
      })
    }

    function hK(ss) {
      let {
        title: Qs,
        children: fs
      } = ss;
      return (0, Hs.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Hs.jsx)("b", {
          children: Qs
        }), fs && (0, Hs.jsx)("small", {
          children: fs
        })]
      })
    }

    function ZK(ss) {
      let {
        entry: Qs
      } = ss;
      return (0, Hs.jsx)(hK, {
        title: (0, Hs.jsx)(aK.e, {
          text: Qs.item.customTitle
        }),
        children: (0, Hs.jsx)(aK.e, {
          text: Qs.item.description
        })
      })
    }

    function LK(ss) {
      return (0, Hs.jsx)(HD.c, {
        ...ss,
        className: Ds()("SmpChoice", ss.className),
        reselectable: !0
      })
    }

    function dK() {
      return (0, Hs.jsx)("span", {
        className: "SmpLoader",
        children: (0, Hs.jsx)(Cs.c, {})
      })
    }

    function tK(ss) {
      let {
        value: Qs,
        onChange: fs,
        min: ws = 1,
        max: Ds,
        step: Ks = 1,
        label: ls
      } = ss;
      const Fs = (0, Ts.useRef)(null),
        vs = (0, Ts.useRef)(Qs);
      vs.current = Qs;
      const [Us, as] = (0, Ts.useState)(null), Bs = ss => Math.max(ws, Math.min(Ds, Math.floor(ss))), Os = ss => {
        const Qs = vs.current,
          Ts = "function" === typeof Ks ? Ks(Qs, ss) : Ks,
          ws = Bs(Qs + Ts * ss);
        vs.current = ws, fs(ws)
      };
      (0, Ts.useEffect)((() => {
        if (null === Us) return;
        let ss;
        const Qs = () => {
            as(null)
          },
          fs = setTimeout((() => {
            ss = setInterval((() => {
              Os(Us);
              const ss = vs.current;
              (Us > 0 ? ss >= Ds : ss <= ws) && Qs()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Qs), window.addEventListener("pointercancel", Qs), window.addEventListener("blur", Qs), () => {
          clearTimeout(fs), clearInterval(ss), window.removeEventListener("pointerup", Qs), window.removeEventListener("pointercancel", Qs), window.removeEventListener("blur", Qs)
        }
      }), [Us]), (0, Ts.useEffect)((() => {
        const ss = Fs.current;
        ss && document.activeElement !== ss && ss.value !== String(Qs) && (ss.value = String(Qs))
      }), [Qs]), (0, Ts.useEffect)((() => {
        const ss = Fs.current;
        if (!ss) return;
        const Qs = () => {
          ss.value = String(vs.current)
        };
        return ss.addEventListener("blur", Qs), () => {
          ss.removeEventListener("blur", Qs)
        }
      }), []);
      const As = ss => (0, Hs.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ss>0?"More":"Less"} ${ls}`,
        disabled: ss > 0 ? Qs >= Ds : Qs <= ws,
        onPointerDown: Qs => {
          0 === Qs.button && (Os(ss), as(ss))
        },
        onKeyDown: Qs => {
          "Enter" !== Qs.key && " " !== Qs.key || Os(ss)
        },
        onContextMenu: ss => {
          ss.preventDefault()
        },
        children: ss > 0 ? "+" : "\u2212"
      });
      return (0, Hs.jsxs)("div", {
        className: "SmpStepper",
        children: [As(-1), (0, Hs.jsx)(Gs.e, {
          className: "SmpStepperInput",
          domRef: Fs,
          defaultValue: String(Qs),
          ariaLabel: ls,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ss => {
            const Qs = ss.replace(/[^\d]/g, "");
            Fs.current && Qs !== ss && (Fs.current.value = Qs), "" !== Qs && fs(Bs(Number(Qs)))
          }
        }), As(1)]
      })
    }

    function JK(ss) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ss))) - 1))
    }
    var rK = fs(35737),
      uK = fs(1319);
    const IK = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    uK.y, is.Zc.length;
    new Map;
    var pK = fs(4740);

    function xK(ss, Qs) {
      var fs;
      return Qs && (null === (fs = ss[Qs]) || void 0 === fs ? void 0 : fs.smp) || null
    }

    function qK(ss, Qs) {
      const fs = [];
      for (const ws of nK(ss)) {
        var Ts;
        const Ds = ss[ws];
        (null === (Ts = Ds.smp) || void 0 === Ts ? void 0 : Ts.kind) === Qs && fs.push({
          key: ws,
          item: Ds,
          meta: Ds.smp
        })
      }
      return fs
    }

    function mK(ss, Qs) {
      var fs;
      return null !== (fs = qK(ss, Qs)[0]) && void 0 !== fs ? fs : null
    }
    const iK = "50% 0% 50% 0%",
      VK = [{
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

    function EK(ss) {
      const Qs = ss - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: fs,
          suffix: Ts
        }
        of VK)
        if (Qs >= fs) return `${Math.floor(Qs/fs)}${Ts}`;
      return "<1s"
    }

    function zK(ss) {
      const Qs = ss.map(FK.g),
        fs = [];
      return Qs.forEach(((ss, Ts) => {
        const ws = function(ss) {
            const Qs = ss.match(/\d+/);
            return Qs ? Number(Qs[0]) : 0
          }(ss),
          Ds = Ts === Qs.length - 1;
        (Ds || 1 === ws || 10 === ws || 100 === ws) && fs.push({
          label: ss,
          quantity: ws,
          isAll: Ds
        })
      })), fs
    }
    let YK = null;

    function gK(ss, Qs) {
      const fs = Qs.trim().toLowerCase();
      if (!fs) return [];
      const Ts = ss => {
          if (ss === fs) return 0;
          if (ss.startsWith(fs)) return 1;
          const Qs = ss.indexOf(fs);
          return -1 === Qs ? -1 : 2 + Qs
        },
        ws = [];
      for (const ls of ss) {
        const ss = [Ts(ls.lowerLabel), Ts(ls.lowerName)].filter((ss => -1 !== ss));
        ss.length && ws.push({
          item: ls,
          rank: Math.min(...ss)
        })
      }
      if (ws.length > 0) return ws.sort(((ss, Qs) => ss.rank - Qs.rank)).map((ss => ss.item));
      const Ds = [...fs],
        Ks = ss => {
          let Qs = 0;
          for (const fs of Ds) {
            if (Qs = ss.indexOf(fs, Qs), -1 === Qs) return !1;
            Qs++
          }
          return !0
        };
      return ss.filter((ss => Ks(ss.lowerLabel) || Ks(ss.lowerName)))
    }

    function bK(ss, Qs) {
      var fs;
      return null !== (fs = null === ss || void 0 === ss ? void 0 : ss[Qs]) && void 0 !== fs ? fs : Qs
    }

    function WK(ss, Qs) {
      const fs = ss.userInput;
      return void 0 !== Qs && "dropdown" === (null === fs || void 0 === fs ? void 0 : fs.type) && fs.dropdownOptions.map(FK.g).includes(Qs) ? Qs : function(ss) {
        const Qs = ss.userInput;
        if ("dropdown" !== (null === Qs || void 0 === Qs ? void 0 : Qs.type) || 0 === Qs.dropdownOptions.length) return null;
        const fs = Qs.dropdownOptions.map(FK.g);
        return Qs.initialValue && fs.includes(Qs.initialValue) ? Qs.initialValue : fs[fs.length - 1]
      }(ss)
    }

    function XK(ss) {
      return void 0 === ss ? "" : JSON.stringify(ss)
    }
    const RK = (0, Ts.createContext)(null);

    function PK() {
      return (0, Ts.useContext)(RK)
    }
    var oK = fs(3914);
    const SK = (0, Ts.memo)((function(ss) {
        let {
          name: Qs,
          label: fs,
          onPick: Ts
        } = ss;
        return (0, Hs.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: fs,
          onClick: () => {
            Ts(Qs)
          },
          children: [(0, Hs.jsx)(jK, {
            item: Qs,
            size: "big"
          }), (0, Hs.jsx)("span", {
            children: fs
          })]
        })
      })),
      sl = (0, Ts.memo)((function(ss) {
        let {
          items: Qs,
          query: fs,
          onPick: ws
        } = ss;
        const {
          t: Ds
        } = (0, Ks.D)(), [ls, Fs] = (0, Ts.useState)(new Set), vs = (0, Ts.useMemo)((() => function(ss) {
          const Qs = new Map;
          for (const fs of ss) {
            let ss = Qs.get(fs.category);
            ss || (ss = [], Qs.set(fs.category, ss)), ss.push(fs)
          }
          return [...IK, "other"].filter((ss => Qs.has(ss))).map((ss => ({
            category: ss,
            items: Qs.get(ss)
          })))
        }(Qs)), [Qs]), Us = (0, Ts.useMemo)((() => gK(Qs, fs).slice(0, 60)), [Qs, fs]);
        return fs.trim() ? 0 === Us.length ? (0, Hs.jsx)(hK, {
          title: Ds("smpShop:noItemsFound", {
            query: fs.trim()
          }),
          children: Ds("smpShop:tryShorterName")
        }) : (0, Hs.jsx)(oK.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: iK,
          observerUpdateDeps: [fs],
          children: Us.map((ss => (0, Hs.jsx)(SK, {
            name: ss.name,
            label: ss.label,
            onPick: ws
          }, ss.name)))
        }) : (0, Hs.jsx)(Hs.Fragment, {
          children: vs.map((ss => {
            let {
              category: Qs,
              items: fs
            } = ss;
            const Ts = ls.has(Qs) || fs.length <= 48,
              Ks = Ts ? fs : fs.slice(0, 48);
            return (0, Hs.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Hs.jsxs)("h4", {
                children: [Ds("other" === Qs ? "smpShop:otherItems" : `creativeInventory:${Qs}`), !Ts && (0, Hs.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Fs(new Set([...ls, Qs]))
                  },
                  children: Ds("smpShop:showAll", {
                    count: fs.length
                  })
                })]
              }), (0, Hs.jsx)(oK.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: iK,
                observerUpdateDeps: [Ts],
                children: Ks.map((ss => (0, Hs.jsx)(SK, {
                  name: ss.name,
                  label: ss.label,
                  onPick: ws
                }, ss.name)))
              })]
            }, Qs)
          }))
        })
      }));

    function Ql(ss, Qs) {
      const {
        searched: fs,
        shown: ws,
        searchFor: Ds,
        loading: Ks
      } = function(ss, Qs) {
        var fs;
        const ws = PK(),
          [Ds, Ks] = (0, Ts.useState)(void 0),
          ls = (0, Ts.useRef)(void 0),
          Fs = (0, Ts.useRef)(0),
          vs = (0, Ts.useRef)(void 0),
          Us = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.meta.item) && void 0 !== fs ? fs : null,
          Hs = !!ss && ws.isPending(ss.key);
        (0, Ts.useEffect)((() => {
          if (!ss || Hs || !Qs || void 0 === Ds || Ds === Us) return;
          const fs = Ds === ls.current && ws.gaveUpAt(ss.key) > Fs.current && vs.current !== Ds;
          (Ds !== ls.current || fs) && ws.act(ss.key, null !== Ds && void 0 !== Ds ? Ds : "*", fs) && (fs && (vs.current = Ds), ls.current = Ds, Fs.current = Date.now())
        }), [ss, Hs, Qs, Ds, Us, ws]);
        const as = (0, Ts.useCallback)((ss => {
            ls.current = void 0, vs.current = void 0, Ks(ss)
          }), []),
          Bs = void 0 !== Ds && Ds !== Us && (Hs || ls.current !== Ds);
        return {
          searched: Us,
          shown: Bs ? Ds : Us,
          searchFor: as,
          loading: Bs || Hs || null !== Us && !Qs
        }
      }(ss, Qs), ls = (0, Ts.useMemo)((() => function() {
        var ss;
        let Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ws = `${(0,pK.k)()}\x1f${Qs.join("\x1e")}\x1f${fs.join("\x1e")}\x1f${JSON.stringify(Ts)}`;
        if ((null === (ss = YK) || void 0 === ss ? void 0 : ss.key) === ws) return YK.items;
        const Ds = new Set(fs),
          Ks = new Set,
          ls = [],
          Fs = (ss, Qs) => {
            var fs;
            if (!ss || Ks.has(ss) || Ds.has(ss)) return;
            Ks.add(ss);
            const ws = null !== (fs = Ts[ss]) && void 0 !== fs ? fs : ss;
            ls.push({
              name: ss,
              label: ws,
              lowerLabel: ws.toLowerCase(),
              lowerName: ss.toLowerCase(),
              category: Qs
            })
          };
        for (const Us of (0, rK.creativeItemIds)()) {
          var vs;
          (0, rK.itemIsDisabled)(Us, !0, !0, !1) || (0, rK.showOnlyInCreativeSearch)(Us) || Fs((0, pK.h)(Us), null !== (vs = (0, rK.creativeCategoryOf)(Us)) && void 0 !== vs ? vs : "other")
        }
        for (const Us of Qs) Fs(Us, "other");
        return YK = {
          key: ws,
          items: ls
        }, ls
      }(null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names)), [null === ss || void 0 === ss ? void 0 : ss.meta.extra, null === ss || void 0 === ss ? void 0 : ss.meta.excluded, null === ss || void 0 === ss ? void 0 : ss.meta.names]), [Fs, vs] = (0, Ts.useState)(""), [Us, Hs] = (0, Ts.useState)(0), [as, Bs] = (0, Ts.useState)("recent"), Os = (0, Ts.useCallback)((ss => {
        vs(""), Hs((ss => ss + 1)), Ds(ss)
      }), [Ds]), As = "browse" === as || "" !== Fs.trim();
      return {
        searched: fs,
        shown: ws,
        searchFor: Ds,
        loading: Ks,
        catalogue: ls,
        names: null === ss || void 0 === ss ? void 0 : ss.meta.names,
        query: Fs,
        setQuery: vs,
        searchBoxKey: Us,
        pickItem: Os,
        setView: Bs,
        browsing: As
      }
    }

    function fl(ss) {
      let {
        browser: Qs,
        children: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)(), ws = PK();
      return (0, Hs.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Hs.jsx)("div", {
          className: "SmpSearch",
          children: (0, Hs.jsx)(Gs.e, {
            className: "SmpSearchInput",
            placeholderText: Ts("smpShop:searchPlaceholder"),
            defaultValue: Qs.query,
            onValueChange: ss => {
              Qs.setQuery(ss), Qs.searched && ss.trim() && Qs.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ss = gK(Qs.catalogue, Qs.query)[0];
              ss ? Qs.pickItem(ss.name) : Qs.query.trim() && ws.notify(Ts("smpShop:noItemsFound", {
                query: Qs.query.trim()
              }))
            }
          }, Qs.searchBoxKey)
        }), fs]
      })
    }

    function Tl(ss) {
      let {
        browser: Qs,
        recentLabel: fs,
        children: Ts
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Hs.jsx)(LK, {
          options: [{
            value: "recent",
            label: fs
          }, {
            value: "browse",
            label: ws("smpShop:browseItems")
          }],
          value: Qs.browsing ? "browse" : "recent",
          onChange: Qs.setView,
          ariaLabel: ws("smpShop:show")
        }), !Qs.browsing && Ts]
      })
    }

    function wl(ss) {
      let {
        item: Qs,
        names: fs,
        summary: Ts,
        onBack: ws,
        children: Ds
      } = ss;
      const {
        t: ls
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Hs.jsx)(vs.e, {
          className: "SmpBackButton",
          onClick: ws,
          children: ls("general:back")
        }), (0, Hs.jsx)(jK, {
          item: Qs,
          size: "big"
        }), (0, Hs.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Hs.jsx)("b", {
            children: bK(fs, Qs)
          }), Ts && (0, Hs.jsx)("small", {
            children: Ts
          })]
        }), Ds]
      })
    }

    function Dl(ss) {
      let {
        browser: Qs,
        className: fs,
        action: Ts,
        above: ws,
        list: Ks,
        summary: ls,
        recentLabel: Fs,
        listControls: vs,
        onBack: Us
      } = ss;
      return (0, Hs.jsxs)("div", {
        className: Ds()("SmpScreen", fs),
        children: [(0, Hs.jsx)(fl, {
          browser: Qs,
          children: Ts
        }), Qs.shown && (0, Hs.jsx)(wl, {
          item: Qs.shown,
          names: Qs.names,
          summary: !Qs.loading && ls,
          onBack: () => {
            null === Us || void 0 === Us || Us(), Qs.searchFor(null)
          },
          children: vs
        }), ws, Qs.shown ? Ks : (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)(Tl, {
            browser: Qs,
            recentLabel: Fs,
            children: vs
          }), Qs.browsing ? (0, Hs.jsx)(sl, {
            items: Qs.catalogue,
            query: Qs.query,
            onPick: Qs.pickItem
          }) : Ks]
        })]
      })
    }

    function Kl(ss, Qs) {
      const fs = ss.map((ss => {
        let {
          meta: Qs
        } = ss;
        return Qs.pricePerItem
      }));
      return "min" === Qs ? Math.min(...fs) : Math.max(...fs)
    }
    var ll = fs(7740);
    const Fl = (0, Ts.memo)((function(ss) {
      var Qs;
      const {
        t: fs
      } = (0, Ks.D)(), Ts = null === ss.seller, ws = ss.quantity * ss.pricePerItem;
      return (0, Hs.jsxs)("div", {
        className: ss.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Hs.jsx)(jK, {
          item: ss.item,
          amount: ss.quantity,
          size: ss.grid ? "big" : "normal",
          tier: ss.tier
        }), (0, Hs.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Hs.jsx)("b", {
            children: (0, Hs.jsx)(aK.e, {
              text: null !== (Qs = ss.title) && void 0 !== Qs ? Qs : `${ss.quantity}x ${ss.item}`
            })
          }), (0, Hs.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Hs.jsx)("span", {
              children: Ts ? fs("smpShop:you") : (0, Hs.jsx)(aK.e, {
                text: [{
                  entityName: ss.seller
                }]
              })
            }), (0, Hs.jsx)("span", {
              children: fs("smpShop:timeLeft", {
                time: EK(ss.expiresAt)
              })
            })]
          })]
        }), (0, Hs.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Hs.jsx)(CK, {
            amount: ss.pricePerItem
          }), (0, Hs.jsx)("small", {
            children: fs("smpShop:each")
          })]
        }), (0, Hs.jsx)(vs.h, {
          className: "SmpBuyButton",
          disabled: Ts || !ss.canAfford && !ss.busy,
          loading: ss.busy,
          onClick: () => {
            ss.onBuy(ss.itemKey)
          },
          children: Ts ? fs("smpShop:yours") : (0, Hs.jsx)(CK, {
            amount: ws
          })
        })]
      })
    }));

    function vl(ss) {
      let {
        view: Qs,
        onChange: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return (0, Hs.jsx)(HD.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Ts("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Hs.jsx)(ls.e, {
            name: "list"
          }),
          ariaLabel: Ts("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Hs.jsx)(ls.e, {
            name: "grid-2"
          }),
          ariaLabel: Ts("smpShop:gridView")
        }],
        value: Qs,
        onChange: fs
      })
    }

    function Ul(ss) {
      let {
        entries: Qs,
        view: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)(), ws = PK(), Ds = "grid" === fs;
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [!Ds && (0, Hs.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Hs.jsx)("span", {}), (0, Hs.jsx)("span", {
            children: Ts("smpShop:columnItem")
          }), (0, Hs.jsx)("span", {
            children: Ts("smpShop:columnPriceEach")
          }), (0, Hs.jsx)("span", {
            children: Ts("smpShop:columnTotal")
          })]
        }), (0, Hs.jsx)(oK.d, {
          lazyLoadedClassName: Ds ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: iK,
          observerUpdateDeps: [Qs.length],
          children: Qs.map((ss => {
            var Qs, fs;
            let {
              key: Ts,
              item: Ks,
              meta: ls
            } = ss;
            const Fs = ls.quantity * ls.pricePerItem;
            return (0, Hs.jsx)(Fl, {
              itemKey: Ts,
              item: ls.item,
              title: Ks.customTitle,
              quantity: ls.quantity,
              pricePerItem: ls.pricePerItem,
              seller: ls.seller,
              expiresAt: ls.expiresAt,
              tier: null !== (Qs = null === (fs = Ks.enchant) || void 0 === fs ? void 0 : fs.tier) && void 0 !== Qs ? Qs : null,
              busy: ws.isPending(Ts) || null !== ls.seller && !1 === Ks.canBuy,
              canAfford: ws.canAfford(Ks, Fs),
              grid: Ds,
              onBuy: ws.act
            }, Ts)
          }))
        }, fs)]
      })
    }
    const Hl = [1, 10, 100],
      al = [1, 10, 100, 999];

    function Bl(ss) {
      var Qs, fs, ws, Fs, Us, as, Bs, Os, As, Ms;
      const {
        t: ys
      } = (0, Ks.D)(), es = PK(), {
        creator: ns,
        mode: Ns
      } = ss, [cs, Cs] = (0, Ts.useState)(null !== (Qs = null === ns || void 0 === ns ? void 0 : ns.meta.item) && void 0 !== Qs ? Qs : null), [ks, hs] = (0, Ts.useState)(1), [Zs, Ls] = (0, Ts.useState)(0), [ds, ts] = (0, Ts.useState)(""), [rs, us] = (0, Ts.useState)(0), Is = (0, Ts.useRef)(cs), ps = (0, Ts.useRef)(!1), [xs, qs] = (0, Ts.useState)(!1), ms = null !== (fs = null === ns || void 0 === ns ? void 0 : ns.meta.item) && void 0 !== fs ? fs : null, is = null !== (ws = null === ns || void 0 === ns ? void 0 : ns.meta.owned) && void 0 !== ws ? ws : 0;
      (0, Ts.useEffect)((() => {
        ss.searching || null === ms || ms === Is.current || (Is.current = ms, ps.current = !1, Cs(ms), Ls(0), hs("list" === Ns ? Math.max(1, is) : 1))
      }), [ms, ss.searching]);
      const Vs = !!ns && !!cs && ns.meta.item === cs,
        Es = Vs ? ns.meta.owned : null !== (Fs = null === (Us = ss.inventory) || void 0 === Us || null === (as = Us.find((ss => ss.item === cs))) || void 0 === as ? void 0 : as.quantity) && void 0 !== Fs ? Fs : 0,
        zs = "list" === Ns ? Math.max(1, Es) : 45954,
        Ys = null !== (Bs = ss.prices[0]) && void 0 !== Bs ? Bs : null,
        gs = ss.prices.length ? Math.round(ss.prices.reduce(((ss, Qs) => ss + Qs), 0) / ss.prices.length) : null,
        bs = null === (Os = ss.inventory) || void 0 === Os || null === (As = Os.find((ss => ss.item === cs))) || void 0 === As ? void 0 : As.sellPrice;
      (0, Ts.useEffect)((() => {
        var ss;
        Vs && (hs((ss => "list" === Ns ? Math.min(Math.max(1, ss), Math.max(1, Es)) : ss)), ps.current || Ls(null !== (ss = null !== Ys && void 0 !== Ys ? Ys : gs) && void 0 !== ss ? ss : Math.max(1, null !== bs && void 0 !== bs ? bs : 1)))
      }), [Vs, Es, cs, Ys, gs]);
      const Ws = ss => {
          ps.current = !0, Ls(ss)
        },
        Xs = Qs => {
          var fs, Ts, ws;
          Is.current = Qs, ps.current = !1, qs(!1), ts(""), us((ss => ss + 1)), Cs(Qs), Ls(0), hs("list" === Ns && null !== (fs = null === (Ts = ss.inventory) || void 0 === Ts || null === (ws = Ts.find((ss => ss.item === Qs))) || void 0 === ws ? void 0 : ws.quantity) && void 0 !== fs ? fs : 1), (null === ns || void 0 === ns ? void 0 : ns.meta.item) !== Qs && ss.onPickItem(Qs)
        },
        Rs = ks * Zs,
        Ps = "list" === Ns && null !== ns && void 0 !== ns && ns.meta.fee ? function(ss, Qs) {
          const fs = Math.max(0, Qs - ss.taxFreeAllowance);
          return Math.ceil(Math.round(fs * ss.rate * 1e6) / 1e6)
        }(ns.meta.fee, Rs) : 0,
        os = !!ns && es.isPending(ns.key),
        Ss = Vs && !ss.searching && ks >= 1 && Zs >= 1 && ("order" === Ns || Es >= ks) && !os,
        sQ = !!cs && !Vs && !ss.searching && ks >= 1 && Zs >= 1,
        QQ = () => {
          Ss ? es.act(ns.key, `${ks}|${Zs}`) : sQ && (ss.onPickItem(cs), qs(!0))
        };
      (0, Ts.useEffect)((() => {
        xs && Vs && !ss.searching && (qs(!1), QQ())
      }), [xs, Vs, ss.searching]);
      const fQ = !!cs && !Vs && (ss.searching || xs),
        TQ = cs ? bK(ss.names, cs) : "",
        wQ = (0, Ts.useMemo)((() => gK(ss.catalogue, ds).slice(0, 8)), [ss.catalogue, ds]),
        DQ = ("list" === Ns ? Hl.filter((ss => ss < Es)) : al).map((ss => ({
          value: ss,
          label: String(ss)
        })));
      "list" === Ns && Es > 0 && DQ.push({
        value: Es,
        label: ys("smpShop:all", {
          count: Es
        })
      });
      const KQ = [];
      return null !== Ys && (Ys > 1 && KQ.push({
        value: Ys - 1,
        label: ys("smpShop:undercut", {
          price: cK(Ys - 1)
        })
      }), KQ.push({
        value: Ys,
        label: ys("smpShop:lowest", {
          price: cK(Ys)
        })
      })), null !== gs && gs !== Ys && KQ.push({
        value: gs,
        label: ys("smpShop:average", {
          price: cK(gs)
        })
      }), (0, Hs.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Hs.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Hs.jsx)("b", {
            children: ys("list" === Ns ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Hs.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": ys("smpShop:close"),
            onClick: ss.onClose,
            children: (0, Hs.jsx)(ls.e, {
              name: "xmark"
            })
          })]
        }), "list" === Ns && (0, Hs.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Ms = ss.inventory) && void 0 !== Ms && Ms.length ? ss.inventory.map((ss => {
            let {
              item: Qs,
              quantity: fs
            } = ss;
            return (0, Hs.jsx)("button", {
              type: "button",
              title: Qs,
              className: Ds()("SmpPickerSlot", {
                SmpPickerSlotOn: Qs === cs
              }),
              onClick: () => {
                Xs(Qs)
              },
              children: (0, Hs.jsx)(jK, {
                item: Qs,
                amount: fs
              })
            }, Qs)
          })) : (0, Hs.jsx)("span", {
            className: "SmpMuted",
            children: ys("smpShop:nothingToList")
          })
        }), ("list" === Ns || !cs) && (0, Hs.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Hs.jsx)(Gs.e, {
            className: "SmpSearchInput",
            placeholderText: ys("list" === Ns ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: ds,
            onValueChange: ts,
            blurOnEnter: !0,
            onEnter: () => {
              wQ[0] && Xs(wQ[0].name)
            }
          }, rs), wQ.length > 0 && (0, Hs.jsx)("div", {
            className: "SmpPicker",
            children: wQ.map((ss => {
              let {
                name: Qs
              } = ss;
              return (0, Hs.jsx)("button", {
                type: "button",
                title: Qs,
                className: Ds()("SmpPickerSlot", {
                  SmpPickerSlotOn: Qs === cs
                }),
                onClick: () => {
                  Xs(Qs)
                },
                children: (0, Hs.jsx)(jK, {
                  item: Qs
                })
              }, Qs)
            }))
          })]
        }), cs && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsxs)("div", {
            className: "SmpPickedName",
            children: [TQ, fQ && (0, Hs.jsx)(dK, {})]
          }), (0, Hs.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Hs.jsxs)("div", {
              className: "SmpField",
              children: [(0, Hs.jsxs)("span", {
                children: [ys("smpShop:quantity"), "list" === Ns && Vs && (0, Hs.jsx)("small", {
                  children: ys("smpShop:youHave", {
                    count: Es
                  })
                })]
              }), (0, Hs.jsx)(tK, {
                value: ks,
                onChange: hs,
                max: zs,
                label: ys("smpShop:quantity")
              }), (0, Hs.jsx)(LK, {
                options: DQ,
                value: ks,
                onChange: hs,
                ariaLabel: ys("smpShop:quantity")
              })]
            }), (0, Hs.jsxs)("div", {
              className: "SmpField",
              children: [(0, Hs.jsx)("span", {
                children: ys("smpShop:pricePerItem")
              }), (0, Hs.jsx)(tK, {
                value: Math.max(1, Zs),
                onChange: Ws,
                max: 9999999,
                step: JK,
                label: ys("smpShop:pricePerItem")
              }), (0, Hs.jsx)(LK, {
                options: KQ,
                value: Zs,
                onChange: Ws,
                ariaLabel: ys("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Ns && (0, Hs.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Hs.jsxs)("span", {
              children: [ys("smpShop:youGet"), " ", (0, Hs.jsx)(CK, {
                amount: Math.max(0, Rs - Ps),
                exact: !0
              })]
            }), (0, Hs.jsx)("small", {
              children: Ps > 0 ? ys("smpShop:listingFee", {
                fee: Ps.toLocaleString("en-US")
              }) : ys("smpShop:listingRules")
            })]
          }), (0, Hs.jsx)(vs.v, {
            className: "SmpSubmit",
            disabled: !Ss && !sQ && !os,
            loading: os || fQ || Vs && ss.searching,
            onClick: QQ,
            children: "list" === Ns ? ys("smpShop:listButton", {
              count: ks,
              item: TQ
            }) : (0, Hs.jsxs)(Hs.Fragment, {
              children: [ys("smpShop:orderButton", {
                count: ks,
                item: TQ
              }), " ", Zs >= 1 && (0, Hs.jsx)(CK, {
                amount: Rs
              })]
            })
          })]
        })]
      })
    }

    function Ol() {
      var ss;
      const {
        t: Qs
      } = (0, Ks.D)(), fs = PK(), ws = null === (ss = fs.shopInfo[fs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Ds = mK(ws, "search"), ls = mK(ws, "creator"), Fs = qK(ws, "enchantedCreator"), Us = qK(ws, "listing"), as = mK(ws, "empty"), Bs = Ql(Ds, Us.length > 0 || null !== as), {
        searched: Os,
        shown: As,
        loading: Ms
      } = Bs, [ys, es] = (0, Ts.useState)(!1), [ns, Ns] = function() {
        const [ss, Qs] = (0, ll.b)("smpMarketView", "list");
        return ["grid" === ss ? "grid" : "list", Qs]
      }(), cs = "grid" === ns, Gs = (0, Ts.useMemo)((() => Us.filter((ss => {
        let {
          meta: Qs
        } = ss;
        return null !== Qs.seller && Qs.item === Os
      })).map((ss => {
        let {
          meta: Qs
        } = ss;
        return Qs.pricePerItem
      })).sort(((ss, Qs) => ss - Qs))), [Us, Os]), Cs = (0, Ts.useMemo)((() => {
        const ss = new Set(Bs.catalogue.map((ss => {
          let {
            name: Qs
          } = ss;
          return Qs
        })));
        return function(ss) {
          for (const Qs in ss)
            if ("sell" === ss[Qs].smp) return qK(ss[Qs].items, "sell").filter((ss => {
              let {
                item: Qs
              } = ss;
              return !Qs.enchant
            })).map((ss => {
              let {
                meta: Qs
              } = ss;
              return {
                item: Qs.item,
                quantity: Qs.quantity,
                sellPrice: Qs.pricePerItem
              }
            }));
          return []
        }(fs.shopInfo).filter((Qs => {
          let {
            item: fs
          } = Qs;
          return ss.has(fs)
        }))
      }), [fs.shopInfo, Bs.catalogue]);
      return (0, Hs.jsx)(Dl, {
        browser: Bs,
        className: "SmpMarketTab",
        recentLabel: Qs("smpShop:recentlyListed"),
        action: (0, Hs.jsx)(vs.v, {
          className: "SmpSellButton",
          onClick: () => {
            es((ss => !ss))
          },
          children: Qs("smpShop:sell")
        }),
        above: ys && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)(Bl, {
            mode: "list",
            creator: ls,
            inventory: Cs,
            catalogue: Bs.catalogue,
            names: Bs.names,
            searching: Ms,
            prices: Gs,
            onPickItem: Bs.searchFor,
            onClose: () => {
              es(!1)
            }
          }), Fs.length > 0 && (0, Hs.jsx)(Al, {
            entries: Fs
          })]
        }),
        listControls: (0, Hs.jsx)(vl, {
          view: ns,
          onChange: Ns
        }),
        summary: As && (Us.length > 0 ? Qs(1 === Us.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Us.length,
          price: cK(Kl(Us, "min"))
        }) : Qs("smpShop:noOneSelling", {
          item: bK(Bs.names, As)
        })),
        list: Ms ? (0, Hs.jsx)(kK, {
          grid: cs
        }) : Us.length > 0 ? (0, Hs.jsx)(Ul, {
          entries: Us,
          view: ns
        }) : as ? (0, Hs.jsx)(ZK, {
          entry: as
        }) : (0, Hs.jsx)(kK, {
          count: 3,
          grid: cs
        })
      })
    }

    function Al(ss) {
      let {
        entries: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), ws = PK(), [Ds, ls] = (0, Ts.useState)({});
      return (0, Hs.jsx)("div", {
        className: "SmpList",
        children: Qs.map((ss => {
          var Qs, Ts, Ks;
          let {
            key: Fs,
            item: Us,
            meta: as
          } = ss;
          const Bs = null !== (Qs = Ds[Fs]) && void 0 !== Qs ? Qs : 1;
          return (0, Hs.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Hs.jsx)(jK, {
              item: as.item,
              amount: as.quantity,
              tier: null !== (Ts = null === (Ks = Us.enchant) || void 0 === Ks ? void 0 : Ks.tier) && void 0 !== Ts ? Ts : null
            }), (0, Hs.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Hs.jsx)("b", {
                children: (0, Hs.jsx)(aK.e, {
                  text: Us.customTitle
                })
              }), (0, Hs.jsx)("small", {
                children: fs("smpShop:enchantedListing")
              })]
            }), (0, Hs.jsx)(tK, {
              value: Bs,
              onChange: ss => {
                ls({
                  ...Ds,
                  [Fs]: ss
                })
              },
              max: 9999999,
              step: JK,
              label: fs("smpShop:pricePerItem")
            }), (0, Hs.jsxs)(vs.v, {
              loading: ws.isPending(Fs),
              onClick: () => {
                ws.act(Fs, String(Bs))
              },
              children: [fs("smpShop:list"), " ", (0, Hs.jsx)(CK, {
                amount: Bs
              })]
            })]
          }, Fs)
        }))
      })
    }
    const Ml = (0, Ts.memo)((function(ss) {
      let {
        itemKey: Qs,
        item: fs,
        quantity: Ts,
        pricePerItem: ws,
        tier: Ks,
        selected: ls,
        onSelect: Fs
      } = ss;
      return (0, Hs.jsxs)("button", {
        type: "button",
        className: Ds()("SmpInventorySlot", {
          SmpInventorySlotOn: ls
        }),
        title: fs,
        onClick: () => {
          Fs(Qs)
        },
        children: [(0, Hs.jsx)(jK, {
          item: fs,
          amount: Ts,
          tier: Ks
        }), (0, Hs.jsx)(CK, {
          amount: ws
        })]
      })
    }));

    function yl() {
      var ss;
      const {
        t: Qs
      } = (0, Ks.D)(), fs = PK(), ws = null === (ss = fs.shopInfo[fs.categoryKey]) || void 0 === ss ? void 0 : ss.items, ls = qK(ws, "sell"), Fs = mK(ws, "empty"), [vs, Us] = (0, Ts.useState)(null), [as, Bs] = (0, Ts.useState)({}), Os = ls.find((ss => {
        let {
          key: Qs
        } = ss;
        return Qs === vs
      }));
      return 0 === ls.length ? (0, Hs.jsx)("div", {
        className: "SmpScreen",
        children: (0, Hs.jsx)(hK, {
          title: Fs ? (0, Hs.jsx)(aK.e, {
            text: Fs.item.customTitle
          }) : Qs("smpShop:nothingToSell"),
          children: Fs && (0, Hs.jsx)(aK.e, {
            text: Fs.item.description
          })
        })
      }) : (0, Hs.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Hs.jsx)("div", {
          className: "SmpInventoryGrid",
          children: ls.map((ss => {
            var Qs, fs;
            let {
              key: Ts,
              item: ws,
              meta: Ds
            } = ss;
            return (0, Hs.jsx)(Ml, {
              itemKey: Ts,
              item: Ds.item,
              quantity: Ds.quantity,
              pricePerItem: Ds.pricePerItem,
              tier: null !== (Qs = null === (fs = ws.enchant) || void 0 === fs ? void 0 : fs.tier) && void 0 !== Qs ? Qs : null,
              selected: Ts === vs,
              onSelect: Us
            }, Ts)
          }))
        }), (0, Hs.jsx)("div", {
          className: Ds()("SmpSellBar", {
            SmpSellBarIdle: !Os
          }),
          children: Os ? (0, Hs.jsx)(el, {
            entry: Os,
            choice: WK(Os.item, as[Os.key]),
            onChoose: ss => {
              Bs({
                ...as,
                [Os.key]: ss
              })
            }
          }) : (0, Hs.jsx)("span", {
            className: "SmpMuted",
            children: Qs("smpShop:tapToSell")
          })
        })]
      })
    }

    function el(ss) {
      var Qs, fs, Ts, ws;
      let {
        entry: Ds,
        choice: ls,
        onChoose: Fs
      } = ss;
      const {
        t: Us
      } = (0, Ks.D)(), as = PK(), {
        key: Bs,
        item: Os,
        meta: As
      } = Ds, Ms = zK("dropdown" === (null === (Qs = Os.userInput) || void 0 === Qs ? void 0 : Qs.type) ? Os.userInput.dropdownOptions : []), ys = null === ls ? 0 : -(0, FK.c)(Os, ls);
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(jK, {
          item: As.item,
          amount: As.quantity,
          tier: null !== (fs = null === (Ts = Os.enchant) || void 0 === Ts ? void 0 : Ts.tier) && void 0 !== fs ? fs : null
        }), (0, Hs.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Hs.jsx)("b", {
            children: (0, Hs.jsx)(aK.e, {
              text: null !== (ws = Os.customTitle) && void 0 !== ws ? ws : As.item
            })
          }), (0, Hs.jsx)("small", {
            children: Us("smpShop:sellEach", {
              count: As.quantity
            })
          })]
        }), (0, Hs.jsx)(LK, {
          options: Ms.map((ss => {
            let {
              label: Qs,
              quantity: fs,
              isAll: Ts
            } = ss;
            return {
              value: Qs,
              label: Ts ? Us("smpShop:all", {
                count: fs
              }) : String(fs)
            }
          })),
          value: ls,
          onChange: Fs,
          ariaLabel: Us("smpShop:quantity")
        }), (0, Hs.jsxs)(vs.v, {
          loading: as.isPending(Bs),
          disabled: null === ls,
          onClick: () => {
            as.act(Bs, ls)
          },
          children: [Us("smpShop:sellButton"), " ", (0, Hs.jsx)(CK, {
            amount: ys
          })]
        })]
      })
    }
    var nl = fs(3249),
      Nl = fs(35740),
      cl = fs(3206);

    function Gl(ss) {
      let {
        count: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), Ts = (0, As.e)().userContext.getPlayerRanks().includes(Vs.d.rank), ws = (0, Nl.h)(), Ds = Ts ? nl.n : nl.g;
      return (0, Hs.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Qs > Ds ? fs("smpShop:listingsKept", {
          count: Qs
        }) : fs("smpShop:activeListingsOfLimit", {
          count: Qs,
          limit: Ds
        }), !Ts && ws && (0, Hs.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, cl.l)("smpListings", "hyperLimit")
          },
          children: [(0, Hs.jsx)(Es.e, {}), " ", fs("smpShop:hyperRankUpTo", {
            count: nl.n
          })]
        })]
      })
    }

    function jl() {
      var ss;
      const {
        t: Qs
      } = (0, Ks.D)(), fs = PK(), Ts = null === (ss = fs.shopInfo[fs.categoryKey]) || void 0 === ss ? void 0 : ss.items, ws = qK(Ts, "collect"), Ds = qK(Ts, "myListing"), ls = (ss, Qs) => fs.isPending(ss) || !1 === Qs.canBuy;
      return (0, Hs.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Hs.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Qs("smpShop:readyToCollect")
        }), ws.length > 0 ? (0, Hs.jsx)("div", {
          className: "SmpList",
          children: ws.map((ss => {
            var Ts, ws;
            let {
              key: Ds,
              item: Ks,
              meta: Fs
            } = ss;
            return (0, Hs.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Hs.jsx)(jK, {
                item: "sold" === Fs.type ? "Gold Coin" : Fs.item,
                amount: "sold" === Fs.type ? 0 : Fs.quantity,
                tier: null !== (Ts = null === (ws = Ks.enchant) || void 0 === ws ? void 0 : ws.tier) && void 0 !== Ts ? Ts : null
              }), (0, Hs.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Hs.jsx)("b", {
                  children: (0, Hs.jsx)(aK.e, {
                    text: Ks.customTitle
                  })
                }), (0, Hs.jsx)("small", {
                  children: (0, Hs.jsx)(aK.e, {
                    text: Ks.description
                  })
                })]
              }), (0, Hs.jsx)(vs.o, {
                loading: ls(Ds, Ks),
                onClick: () => {
                  fs.act(Ds)
                },
                children: Qs("smpShop:collect")
              })]
            }, Ds)
          }))
        }) : (0, Hs.jsx)(hK, {
          title: Qs("smpShop:nothingToCollect"),
          children: Qs("smpShop:nothingToCollectHint")
        }), (0, Hs.jsx)(Gl, {
          count: Ds.length
        }), Ds.length > 0 ? (0, Hs.jsx)("div", {
          className: "SmpList",
          children: Ds.map((ss => {
            var Ts, ws;
            let {
              key: Ds,
              item: Ks,
              meta: Fs
            } = ss;
            return (0, Hs.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Hs.jsx)(jK, {
                item: Fs.item,
                amount: Fs.quantity,
                tier: null !== (Ts = null === (ws = Ks.enchant) || void 0 === ws ? void 0 : ws.tier) && void 0 !== Ts ? Ts : null
              }), (0, Hs.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Hs.jsx)("b", {
                  children: (0, Hs.jsx)(aK.e, {
                    text: Ks.customTitle
                  })
                }), (0, Hs.jsx)("small", {
                  children: Qs("smpShop:timeLeft", {
                    time: EK(Fs.expiresAt)
                  })
                })]
              }), (0, Hs.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Hs.jsx)(CK, {
                  amount: Fs.pricePerItem
                }), (0, Hs.jsx)("small", {
                  children: Qs("smpShop:each")
                })]
              }), (0, Hs.jsx)(vs.J, {
                loading: ls(Ds, Ks),
                onClick: () => {
                  fs.act(Ds)
                },
                children: Qs("smpShop:cancel")
              })]
            }, Ds)
          }))
        }) : (0, Hs.jsx)(hK, {
          title: Qs("smpShop:noActiveListings"),
          children: Qs("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Cl(ss) {
      let {
        done: Qs,
        of: fs
      } = ss;
      return (0, Hs.jsx)("span", {
        className: "SmpProgress",
        children: (0, Hs.jsx)("i", {
          style: {
            width: `${Math.min(100,Qs/Math.max(1,fs)*100)}%`
          }
        })
      })
    }

    function kl(ss) {
      var Qs, fs, Ts;
      let {
        entry: ws,
        choice: Ds,
        onChoose: ls
      } = ss;
      const {
        t: Fs
      } = (0, Ks.D)(), Us = PK(), {
        key: as,
        item: Bs,
        meta: Os
      } = ws, As = "dropdown" === (null === (Qs = Bs.userInput) || void 0 === Qs ? void 0 : Qs.type) ? Bs.userInput.dropdownOptions : [], Ms = !0 === Os.processing, ys = null !== Os.creator && (Os.owned > 0 || Ms), es = ys && Os.owned > 0 ? zK(As) : [], ns = null === Ds ? 0 : null !== (fs = null === (Ts = es.find((ss => ss.label === Ds))) || void 0 === Ts ? void 0 : Ts.quantity) && void 0 !== fs ? fs : 0;
      return (0, Hs.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Hs.jsx)(jK, {
          item: Os.item
        }), (0, Hs.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Hs.jsx)("b", {
            children: (0, Hs.jsx)(aK.e, {
              text: Bs.customTitle
            })
          }), (0, Hs.jsxs)("small", {
            children: [(0, Hs.jsx)(CK, {
              amount: Os.pricePerItem
            }), " ", Fs("smpShop:each"), " \xb7", " ", null === Os.creator ? Fs("smpShop:you") : (0, Hs.jsx)(aK.e, {
              text: [{
                entityName: Os.creator
              }]
            })]
          }), (0, Hs.jsx)(Cl, {
            done: Os.delivered,
            of: Os.wanted
          })]
        }), ys ? (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)(LK, {
            options: es.map((ss => {
              let {
                label: Qs,
                quantity: fs,
                isAll: Ts
              } = ss;
              return {
                value: Qs,
                label: Ts ? Fs("smpShop:max", {
                  count: fs
                }) : String(fs)
              }
            })),
            value: Ds,
            onChange: ls,
            ariaLabel: Fs("smpShop:quantity")
          }), (0, Hs.jsxs)(vs.v, {
            loading: Us.isPending(as) || Ms,
            disabled: null === Ds,
            onClick: () => {
              Us.act(as, Ds)
            },
            children: [Fs("smpShop:deliver"), " ", (0, Hs.jsx)(CK, {
              amount: ns * Os.pricePerItem
            })]
          })]
        }) : (0, Hs.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Os.creator ? Fs("smpShop:yourOrder") : Fs("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function hl() {
      var ss;
      const {
        t: Qs
      } = (0, Ks.D)(), fs = PK(), ws = null === (ss = fs.shopInfo[fs.categoryKey]) || void 0 === ss ? void 0 : ss.items, Ds = mK(ws, "search"), ls = mK(ws, "creator"), Fs = qK(ws, "order"), Us = mK(ws, "empty"), as = Ql(Ds, Fs.length > 0 || null !== Us), [Bs, Os] = (0, Ts.useState)(!1), [As, Ms] = (0, Ts.useState)({});
      return (0, Hs.jsx)(Dl, {
        browser: as,
        recentLabel: Qs("smpShop:recentOrders"),
        action: (0, Hs.jsx)(vs.v, {
          onClick: () => {
            Os((ss => !ss))
          },
          children: Qs("smpShop:createOrder")
        }),
        above: Bs && (0, Hs.jsx)(Bl, {
          mode: "order",
          creator: ls,
          catalogue: as.catalogue,
          names: as.names,
          searching: as.loading,
          prices: [],
          onPickItem: as.searchFor,
          onClose: () => {
            Os(!1)
          }
        }),
        onBack: () => {
          Os(!1)
        },
        summary: Fs.length > 0 && Qs(1 === Fs.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Fs.length,
          price: cK(Kl(Fs, "max"))
        }),
        list: as.loading ? (0, Hs.jsx)(kK, {}) : Fs.length > 0 ? (0, Hs.jsx)(oK.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: iK,
          observerUpdateDeps: [Fs.length],
          children: Fs.map((ss => (0, Hs.jsx)(kl, {
            entry: ss,
            choice: WK(ss.item, As[ss.key]),
            onChoose: Qs => {
              Ms({
                ...As,
                [ss.key]: Qs
              })
            }
          }, ss.key)))
        }) : Us ? (0, Hs.jsx)(ZK, {
          entry: Us
        }) : (0, Hs.jsx)(kK, {
          count: 3
        })
      })
    }

    function Zl() {
      var ss;
      const {
        t: Qs
      } = (0, Ks.D)(), fs = PK(), Ts = qK(null === (ss = fs.shopInfo[fs.categoryKey]) || void 0 === ss ? void 0 : ss.items, "myOrder");
      return 0 === Ts.length ? (0, Hs.jsx)("div", {
        className: "SmpScreen",
        children: (0, Hs.jsx)(hK, {
          title: Qs("smpShop:noOrders"),
          children: Qs("smpShop:noOrdersHint")
        })
      }) : (0, Hs.jsx)("div", {
        className: "SmpScreen",
        children: (0, Hs.jsx)("div", {
          className: "SmpList",
          children: Ts.map((ss => {
            let {
              key: Ts,
              item: ws,
              meta: Ds
            } = ss;
            const Ks = fs.isPending(Ts) || !1 === ws.canBuy;
            return (0, Hs.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Hs.jsx)(jK, {
                item: Ds.item,
                amount: Ds.collectable
              }), (0, Hs.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Hs.jsx)("b", {
                  children: (0, Hs.jsx)(aK.e, {
                    text: ws.customTitle
                  })
                }), (0, Hs.jsxs)("small", {
                  children: [(0, Hs.jsx)(CK, {
                    amount: Ds.pricePerItem
                  }), " ", Qs("smpShop:each"), Ds.collectable > 0 && ` \xb7 ${Qs("smpShop:readyCount",{count:Ds.collectable})}`]
                }), (0, Hs.jsx)(Cl, {
                  done: Ds.delivered,
                  of: Ds.wanted
                })]
              }), Ds.collectable > 0 ? (0, Hs.jsx)(vs.o, {
                loading: Ks,
                onClick: () => {
                  fs.act(Ts)
                },
                children: Qs("smpShop:collectCount", {
                  count: Ds.collectable
                })
              }) : (0, Hs.jsx)(vs.J, {
                loading: Ks,
                onClick: () => {
                  fs.act(Ts)
                },
                children: Qs("smpShop:cancel")
              })]
            }, Ts)
          }))
        })
      })
    }
    const Ll = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      dl = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function tl(ss, Qs) {
      let fs = !1;
      const Ts = {};
      for (const ws in ss) Qs(ws, ss[ws]) ? Ts[ws] = ss[ws] : fs = !0;
      return fs ? Ts : ss
    }

    function Jl(ss) {
      var Qs, fs, ws, Fs;
      const {
        show: vs,
        shopInfo: Us,
        selectedCategoryKey: as
      } = ss, {
        t: Bs
      } = (0, Ks.D)(), Os = null !== as && void 0 !== as ? as : "", As = xK(Us, Os), Ms = null === (Qs = Us[Os]) || void 0 === Qs ? void 0 : Qs.items, ys = null !== As, [es, ns] = (0, Ts.useState)({}), [Ns, cs] = (0, Ts.useState)([]), [Gs, Cs] = (0, Ts.useState)(!1), [ks, hs] = (0, Ts.useState)(null), [, Zs] = (0, Ts.useState)(0), Ls = (0, Ts.useRef)(0), ds = (0, Ts.useRef)({}), ts = (0, Ts.useRef)({
        items: Ms,
        pending: es,
        shopInfo: Us,
        active: ys,
        show: vs,
        canAfford: ss.canAfford,
        buy: ss.buy
      });
      ts.current = {
        items: Ms,
        pending: es,
        shopInfo: Us,
        active: ys,
        show: vs,
        canAfford: ss.canAfford,
        buy: ss.buy
      };
      const rs = (0, Ts.useCallback)((ss => {
        Ls.current++;
        const Qs = Ls.current;
        cs((fs => [{
          id: Qs,
          text: ss
        }, ...fs].slice(0, 8))), hs(Qs)
      }), []);
      (0, Ts.useEffect)((() => {
        if (null === ks) return;
        const ss = setTimeout((() => {
          hs(null)
        }), 3e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ks]), (0, Ts.useEffect)((() => {
        const Qs = ss.message;
        if (!Qs) return;
        const {
          shopInfo: fs,
          active: Ts,
          items: ws
        } = ts.current, Ds = null !== Qs.categoryKey ? null !== xK(fs, Qs.categoryKey) : Ts;
        (Ds || Ts) && rs(Qs.text), Ds && ns((ss => tl(ss, (ss => {
          var Qs, fs;
          return !Ll.has(null === ws || void 0 === ws || null === (Qs = ws[ss]) || void 0 === Qs || null === (fs = Qs.smp) || void 0 === fs ? void 0 : fs.kind)
        }))))
      }), [ss.message, rs]), (0, Ts.useEffect)((() => {
        ns((ss => tl(ss, ((ss, Qs) => XK(null === Ms || void 0 === Ms ? void 0 : Ms[ss]) === Qs.snapshot))))
      }), [Us, Ms]);
      const us = Object.keys(es).length > 0;
      (0, Ts.useEffect)((() => {
        if (!us) return;
        const ss = setInterval((() => {
          const {
            pending: ss,
            items: Qs,
            show: fs
          } = ts.current;
          if (!fs) return;
          Zs((ss => ss + 1));
          const Ts = Date.now(),
            ws = Object.keys(ss).filter((fs => Ts - ss[fs].at >= 12e3 && XK(null === Qs || void 0 === Qs ? void 0 : Qs[fs]) === ss[fs].snapshot));
          if (0 === ws.length) return;
          const Ds = ws.some((fs => {
            var Ts, ws;
            return "search" !== (null === Qs || void 0 === Qs || null === (Ts = Qs[fs]) || void 0 === Ts || null === (ws = Ts.smp) || void 0 === ws ? void 0 : ws.kind) || ss[fs].resend
          }));
          for (const Ks of ws) ds.current[Ks] = Ts;
          ns((ss => tl(ss, (ss => !ws.includes(ss))))), Ds && rs(Bs("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ss)
        }
      }), [us]), (0, Ts.useEffect)((() => {
        ns({})
      }), [Os]), (0, Ts.useEffect)((() => {
        vs || Cs(!1)
      }), [vs]);
      const Is = (0, Ts.useCallback)((function(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Ts,
            pending: ws,
            canAfford: Ds,
            buy: Ks
          } = ts.current, ls = null === Ts || void 0 === Ts ? void 0 : Ts[ss];
          if (!ls || ss in ws || !1 === ls.canBuy) return !1;
          if (!Ds(ls, (0, FK.c)(ls, Qs))) return !1;
          Ks(ss, ls, Qs);
          const Fs = {
            snapshot: XK(ls),
            at: Date.now(),
            resend: fs
          };
          return ts.current.pending = {
            ...ts.current.pending,
            [ss]: Fs
          }, ns((Qs => ({
            ...Qs,
            [ss]: Fs
          }))), !0
        }), []),
        ps = (0, Ts.useMemo)((() => ({
          shopInfo: Us,
          categoryKey: Os,
          canAfford: ss.canAfford,
          isPending: ss => ss in es,
          gaveUpAt: ss => {
            var Qs;
            return null !== (Qs = ds.current[ss]) && void 0 !== Qs ? Qs : 0
          },
          act: Is,
          notify: rs
        })), [Us, Os, ss.canAfford, es, Is, rs]),
        xs = Math.min(...Object.values(es).map((ss => ss.at))),
        qs = us && Date.now() - xs > 1500,
        ms = Ns.length > 1,
        is = null !== (fs = null === (ws = Us[Os]) || void 0 === ws ? void 0 : ws.customTitle) && void 0 !== fs ? fs : Os,
        Vs = null === (Fs = Us[Os]) || void 0 === Fs ? void 0 : Fs.description;
      let Es = null;
      return "market" === As ? Es = (0, Hs.jsx)(Ol, {}) : "sell" === As ? Es = (0, Hs.jsx)(yl, {}) : "collect" === As ? Es = (0, Hs.jsx)(jl, {}) : "orders" === As ? Es = (0, Hs.jsx)(hl, {}) : "myOrders" === As && (Es = (0, Hs.jsx)(Zl, {})), (0, Hs.jsx)(RK.Provider, {
        value: ps,
        children: (0, Hs.jsx)("div", {
          className: "SmpShopHost",
          hidden: !ys,
          children: (0, Hs.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Hs.jsx)("header", {
              className: "SmpHeader",
              children: (0, Hs.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Hs.jsxs)("h2", {
                  children: [As && (0, Hs.jsx)(ls.e, {
                    name: dl[As]
                  }), Bs(is)]
                }), Vs && (0, Hs.jsx)("p", {
                  children: (0, Hs.jsx)(aK.e, {
                    text: Vs
                  })
                })]
              })
            }), (0, Hs.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: vs && Es
            }), (0, Hs.jsxs)("button", {
              type: "button",
              className: Ds()("SmpStatus", {
                SmpStatusWaiting: us,
                SmpStatusFresh: !us && null !== ks,
                SmpStatusHasHistory: ms
              }),
              "aria-live": "polite",
              "aria-expanded": ms ? Gs : void 0,
              onClick: () => {
                ms && Cs((ss => !ss))
              },
              children: [us ? (0, Hs.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Hs.jsx)(dK, {}), Bs(qs ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Ns[0] ? (0, Hs.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Hs.jsx)(aK.e, {
                  text: Ns[0].text
                })
              }, Ns[0].id) : (0, Hs.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Bs("smpShop:ready")
              }), ms && (0, Hs.jsx)("small", {
                children: Bs("smpShop:recentMessages", {
                  count: Ns.length
                })
              })]
            }), Gs && ms && (0, Hs.jsx)("div", {
              className: "SmpStatusHistory",
              children: Ns.map((ss => (0, Hs.jsx)("div", {
                children: (0, Hs.jsx)(aK.e, {
                  text: ss.text
                })
              }, ss.id)))
            })]
          })
        })
      })
    }
    var rl = fs(2169),
      ul = fs(35744);
    const Il = "\x1floadout";

    function pl(ss) {
      const Qs = [];
      for (const fs in ss) {
        const Ts = ss[fs].loadout;
        Ts && Qs.push({
          categoryKey: fs,
          config: Ts
        })
      }
      return Qs.sort(((ss, Qs) => xl(ss.config) - xl(Qs.config)))
    }

    function xl(ss) {
      return "gun" === ss.slot ? 0 : ss.tier
    }

    function ql(ss) {
      const Qs = [];
      for (const fs of nK(ss)) ss[fs].loadout ? Qs.includes(Il) || Qs.push(Il) : Qs.push(fs);
      return Qs
    }

    function ml(ss, Qs) {
      const fs = [];
      for (const Ts in ss) {
        const ws = ss[Ts].loadout;
        (null === ws || void 0 === ws ? void 0 : ws.kind) === Qs && fs.push({
          key: Ts,
          item: ss[Ts],
          meta: ws
        })
      }
      return fs.sort(((ss, Qs) => {
        const fs = Vl(ss.meta) - Vl(Qs.meta);
        return 0 !== fs ? fs : ss.meta.free !== Qs.meta.free ? ss.meta.free ? -1 : 1 : ss.key.localeCompare(Qs.key)
      }))
    }
    const il = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Vl(ss) {
      return "gun" === ss.kind ? il.indexOf(ss.gunClass) : 0
    }
    const El = ["damage", "fireRate", "accuracy"];

    function zl(ss, Qs) {
      var fs, Ts, ws;
      const Ds = ul.c[ss];
      if (!Ds) return null;
      const Ks = {
        ...Ds,
        ...Qs
      };
      return {
        damage: Ks.damage * (null !== (fs = Ks.shotPelletCount) && void 0 !== fs ? fs : 1),
        fireRate: Yl(Ks.fireRate, null !== (Ts = Ks.burstCount) && void 0 !== Ts ? Ts : 1, null !== (ws = Ks.burstDelay) && void 0 !== ws ? ws : 0),
        accuracy: -(Ks.altInaccuracyStanding + Ks.altInaccuracyFromShot),
        clipSize: Ks.clipSize
      }
    }

    function Yl(ss, Qs, fs) {
      return 6e4 * Qs / (6e4 / ss + (Qs - 1) * fs)
    }

    function gl(ss, Qs, fs, Ts) {
      if ("accuracy" !== ss) return fs <= 0 ? 1 : Qs / fs;
      const ws = Math.sqrt(-Ts) - Math.sqrt(-fs);
      return ws <= 0 ? 1 : 1 - (Math.sqrt(-Qs) - Math.sqrt(-fs)) / ws * .94
    }

    function bl(ss) {
      let {
        iconName: Qs
      } = ss;
      return ns.gameBridge.lookup("isItemName", Qs) ? (0, Hs.jsx)(HK.e, {
        itemName: Qs,
        amount: 1
      }) : (0, Hs.jsx)(ls.e, {
        name: Qs,
        className: "2x"
      })
    }
    const Wl = {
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

    function Xl(ss) {
      let {
        entry: Qs,
        stats: fs,
        bars: Ts,
        compared: ws,
        buy: Fs,
        canAfford: vs,
        currency: Us
      } = ss;
      const {
        t: as
      } = (0, Ks.D)(), {
        meta: Bs
      } = Qs;
      return (0, Hs.jsxs)("div", {
        className: Ds()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Bs.equipped,
          LoadoutCardLocked: !Bs.unlocked
        }),
        children: [!Bs.unlocked && (0, Hs.jsx)(ls.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Hs.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Hs.jsx)(HK.e, {
            itemName: Bs.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Hs.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Hs.jsx)("b", {
            children: Qs.key
          }), (0, Hs.jsxs)("small", {
            children: [as(Wl[Bs.gunClass]), fs && (0, Hs.jsxs)(Hs.Fragment, {
              children: [" \xb7 ", as("loadoutShop:rounds", {
                count: fs.clipSize
              })]
            })]
          })]
        }), fs && Ts && (0, Hs.jsx)("div", {
          className: "LoadoutStats",
          children: El.map((ss => {
            const Qs = ws ? function(ss, Qs) {
              const fs = Math.max(Math.abs(ss), Math.abs(Qs), 1);
              return Math.abs(ss - Qs) / fs < .05 ? null : ss > Qs ? "better" : "worse"
            }(fs[ss], ws[ss]) : null;
            return (0, Hs.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Hs.jsx)("span", {
                children: as(`loadoutShop:${ss}`)
              }), (0, Hs.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Hs.jsx)("i", {
                  className: Ds()({
                    LoadoutBarBetter: "better" === Qs,
                    LoadoutBarWorse: "worse" === Qs
                  }),
                  style: {
                    width: 100 * Ts[ss] + "%"
                  }
                })
              })]
            }, ss)
          }))
        }), (0, Hs.jsx)(Pl, {
          entry: Qs,
          buy: Fs,
          canAfford: vs,
          currency: Us
        })]
      })
    }

    function Rl(ss) {
      let {
        entry: Qs,
        buy: fs,
        canAfford: Ts,
        currency: ws
      } = ss;
      const {
        meta: Ks
      } = Qs;
      return (0, Hs.jsxs)("div", {
        className: Ds()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Ks.equipped,
          LoadoutCardLocked: !Ks.unlocked
        }),
        children: [!Ks.unlocked && (0, Hs.jsx)(ls.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Hs.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Hs.jsx)(ls.e, {
            name: Ks.icon
          })
        }), (0, Hs.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Hs.jsx)("b", {
            children: Qs.key
          }), (0, Hs.jsx)("small", {
            children: Ks.description
          })]
        }), (0, Hs.jsx)(Pl, {
          entry: Qs,
          buy: fs,
          canAfford: Ts,
          currency: ws
        })]
      })
    }

    function Pl(ss) {
      let {
        entry: Qs,
        buy: fs,
        canAfford: Ts,
        currency: ws
      } = ss;
      const {
        t: Fs
      } = (0, Ks.D)(), {
        meta: Us,
        item: as
      } = Qs, Bs = () => {
        fs(Qs.key, as)
      };
      return (0, Hs.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Us.equipped && (0, Hs.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Hs.jsx)(ls.e, {
            name: "check"
          }), Fs("loadoutShop:equipped")]
        }), Us.unlocked && !Us.equipped && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)("span", {
            className: "LoadoutCardState",
            children: Us.free ? Fs("loadoutShop:free") : Fs("loadoutShop:owned")
          }), (0, Hs.jsx)(vs.h, {
            className: "LoadoutCardButton",
            disabled: !Ts,
            onClick: Bs,
            children: Fs("loadoutShop:equip")
          })]
        }), !Us.unlocked && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsxs)("span", {
            className: Ds()("LoadoutPrice", {
              LoadoutPriceShort: !Ts
            }),
            children: [ws && (0, Hs.jsx)("span", {
              className: "LoadoutPriceIcon",
              style: {
                color: ws.iconColour
              },
              children: (0, Hs.jsx)(bl, {
                iconName: ws.icon
              })
            }), as.cost]
          }), (0, Hs.jsx)(vs.o, {
            className: "LoadoutCardButton",
            disabled: !Ts,
            onClick: Bs,
            children: Fs("loadoutShop:unlock")
          })]
        })]
      })
    }

    function ol(ss) {
      let {
        shopInfo: Qs,
        selectedCategoryKey: fs,
        selectCategory: ws,
        buy: Ds,
        canAfford: ls,
        currencyAmounts: Fs
      } = ss;
      const {
        t: vs
      } = (0, Ks.D)(), Us = pl(Qs), {
        loadout: as,
        items: Bs
      } = Qs[fs], Os = ss => ls(ss, (0, FK.c)(ss, null)), As = {
        buy: (ss, Qs) => {
          Os(Qs) && Ds(ss, Qs)
        },
        affordable: Os,
        currencyAmounts: Fs
      };
      return (0, Hs.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Hs.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Hs.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Hs.jsx)("h2", {
              children: vs("loadoutShop:title")
            }), (0, Hs.jsx)("p", {
              children: vs("loadoutShop:subtitle")
            })]
          }), (0, Hs.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Us.map((ss => {
              var Ds, Ks;
              const {
                config: ls
              } = ss;
              return (0, Hs.jsxs)(Ts.Fragment, {
                children: ["perk" === ls.slot && (0, Hs.jsx)(sF, {
                  points: ls.points,
                  reached: (null !== (Ds = null === Fs || void 0 === Fs || null === (Ks = Fs[ls.pointsCurrency]) || void 0 === Ks ? void 0 : Ks.amount) && void 0 !== Ds ? Ds : 0) >= ls.points
                }), (0, Hs.jsx)(QF, {
                  slot: ss,
                  items: Qs[ss.categoryKey].items,
                  selected: ss.categoryKey === fs,
                  onClick: () => {
                    ws(ss.categoryKey)
                  }
                })]
              }, ss.categoryKey)
            }))
          }), (0, Hs.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === as || void 0 === as ? void 0 : as.slot) && (0, Hs.jsx)(TF, {
              items: Bs,
              ...As
            }), "perk" === (null === as || void 0 === as ? void 0 : as.slot) && (0, Hs.jsxs)(Hs.Fragment, {
              children: [(0, Hs.jsx)("p", {
                className: "LoadoutPickerNote",
                children: vs("loadoutShop:tierPicker", {
                  tier: as.tier,
                  points: as.points
                })
              }), (0, Hs.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: ml(Bs, "perk").map((ss => (0, Hs.jsx)(Rl, {
                  entry: ss,
                  buy: As.buy,
                  canAfford: Os(ss.item),
                  currency: Sl(Fs, ss.item)
                }, ss.key)))
              })]
            })]
          })]
        })
      })
    }

    function Sl(ss, Qs) {
      return Qs.currency ? null === ss || void 0 === ss ? void 0 : ss[Qs.currency] : void 0
    }

    function sF(ss) {
      let {
        points: Qs,
        reached: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("div", {
        className: Ds()("LoadoutStep", {
          LoadoutStepReached: fs
        }),
        title: Ts("loadoutShop:pointsTooltip", {
          points: Qs
        }),
        children: [(0, Hs.jsx)(ls.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Hs.jsxs)("span", {
          children: [fs && (0, Hs.jsx)(ls.e, {
            name: "check"
          }), Ts("loadoutShop:points", {
            points: Qs
          })]
        })]
      })
    }

    function QF(ss) {
      let {
        slot: Qs,
        items: fs,
        selected: Ts,
        onClick: ws
      } = ss;
      const {
        t: Fs
      } = (0, Ks.D)(), {
        config: vs
      } = Qs, Us = "gun" === vs.slot ? fF(ml(fs, "gun")) : fF(ml(fs, "perk")), as = "gun" === vs.slot ? Fs("loadoutShop:gun") : Fs("loadoutShop:tier", {
        tier: vs.tier
      });
      return (0, Hs.jsxs)("button", {
        type: "button",
        className: Ds()("LoadoutSlot", {
          LoadoutSlotSelected: Ts,
          LoadoutSlotEmpty: !Us
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Ts ? "true" : void 0,
        "aria-pressed": Ts,
        onClick: ws,
        children: [(0, Hs.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Us || void 0 === Us ? void 0 : Us.meta.kind) && (0, Hs.jsx)(HK.e, {
            itemName: Us.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Us || void 0 === Us ? void 0 : Us.meta.kind) && (0, Hs.jsx)(ls.e, {
            name: Us.meta.icon
          }), !Us && (0, Hs.jsx)(ls.e, {
            name: "plus"
          })]
        }), (0, Hs.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Hs.jsx)("small", {
            children: as
          }), (0, Hs.jsx)("b", {
            children: Us ? Us.key : Fs("gun" === vs.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function fF(ss) {
      var Qs;
      return null !== (Qs = ss.find((ss => ss.meta.equipped))) && void 0 !== Qs ? Qs : null
    }

    function TF(ss) {
      let {
        items: Qs,
        buy: fs,
        affordable: Ts,
        currencyAmounts: ws
      } = ss;
      const {
        t: Ds
      } = (0, Ks.D)(), ls = ml(Qs, "gun"), Fs = fF(ls), vs = {};
      for (const {
          meta: Ks
        }
        of ls) {
        const ss = rl.b.get(`${Ks.gun}GunStats`),
          Qs = zl(Ks.gun, ss);
        Qs && (vs[Ks.gun] = Qs)
      }
      const Us = function(ss) {
          const Qs = {},
            fs = {};
          for (const ws of El) {
            Qs[ws] = -1 / 0, fs[ws] = 1 / 0;
            for (const Ts in ss) Qs[ws] = Math.max(Qs[ws], ss[Ts][ws]), fs[ws] = Math.min(fs[ws], ss[Ts][ws])
          }
          const Ts = {};
          for (const ws in ss) {
            Ts[ws] = {};
            for (const Ds of El) Ts[ws][Ds] = Math.max(.06, gl(Ds, ss[ws][Ds], Qs[Ds], fs[Ds]))
          }
          return Ts
        }(vs),
        as = Fs ? vs[Fs.meta.gun] : void 0,
        [Bs, Os] = Ds("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [Fs && (0, Hs.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Bs, (0, Hs.jsx)("b", {
            className: "LoadoutGold",
            children: Fs.key
          }), Os]
        }), (0, Hs.jsx)("div", {
          className: "LoadoutGunGrid",
          children: ls.map((ss => (0, Hs.jsx)(Xl, {
            entry: ss,
            stats: vs[ss.meta.gun],
            bars: Us[ss.meta.gun],
            compared: ss.meta.equipped ? void 0 : as,
            buy: fs,
            canAfford: Ts(ss.item),
            currency: Sl(ws, ss.item)
          }, ss.key)))
        })]
      })
    }
    var wF = fs(35752),
      DF = fs(35750);

    function KF(ss) {
      let {
        currency: Qs,
        info: fs,
        smaller: ws,
        show: Ks
      } = ss;
      const ls = (0, Ts.useRef)(null);
      (0, DF.g)(Qs, ls, Ks);
      const Fs = (0, DF.j)(Qs, fs.amount);
      return (0, Hs.jsxs)("div", {
        className: Ds()("ShopCurrencyDiv", {
          SmallText: ws
        }),
        children: [(0, Hs.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Hs.jsx)("div", {
            ref: ls,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: fs.iconColour
            },
            children: (0, Hs.jsx)(bl, {
              iconName: fs.icon
            })
          }), "\xa0", (0, wF.d)(Fs, 6)]
        }), void 0 !== fs.subtext && fs.subtext.length > 0 && (0, Hs.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Hs.jsx)(aK.e, {
            text: fs.subtext
          })
        })]
      })
    }
    class lF {
      constructor(ss) {
        this.info = ss
      }
      static fromShopInfo(ss) {
        const Qs = {};
        for (const fs in ss) {
          const Ts = !0 === ss[fs].redDot && !0 !== ss[fs].forceRemoveRedDot;
          Qs[fs] = {
            redDot: Ts,
            items: {}
          };
          for (const ws in ss[fs].items) {
            const Ts = ss[fs].items[ws],
              Ds = !0 === Ts.redDot && !0 !== Ts.forceRemoveRedDot;
            Qs[fs].items[ws] = {
              redDot: Ds
            }
          }
        }
        return new lF(Qs)
      }
      anyCategoryHasRedDots() {
        for (const ss in this.info)
          if (this.categoryHasRedDot(ss)) return !0;
        return !1
      }
      doesCategoryExist(ss) {
        return !(0, If.O)(this.info[ss])
      }
      categoryHasRedDot(ss) {
        return !0 === this.info[ss].redDot
      }
      updateCategoryRedDot(ss, Qs) {
        this.info[ss].redDot = Qs
      }
      doesItemExist(ss, Qs) {
        return this.doesCategoryExist(ss) && !(0, If.O)(this.info[ss].items[Qs])
      }
      itemHasRedDot(ss, Qs) {
        return !0 === this.info[ss].items[Qs].redDot
      }
      updateItemRedDot(ss, Qs, fs) {
        this.info[ss].items[Qs].redDot = fs
      }
      shallowCopy() {
        return new lF(this.info)
      }
    }

    function FF(ss, Qs) {
      return `${ss}\x1f${Qs}`
    }

    function vF(ss, Qs, fs) {
      const Ts = lF.fromShopInfo(ss);
      for (const ls in ss) {
        var ws;
        if (fs.doesCategoryExist(ls)) {
          (null === (ws = Qs[ls]) || void 0 === ws ? void 0 : ws.redDot) === ss[ls].redDot && Ts.updateCategoryRedDot(ls, fs.categoryHasRedDot(ls));
          for (const ws in ss[ls].items) {
            var Ds, Ks;
            fs.doesItemExist(ls, ws) && ((null === (Ds = Qs[ls]) || void 0 === Ds || null === (Ks = Ds.items[ws]) || void 0 === Ks ? void 0 : Ks.redDot) === ss[ls].items[ws].redDot && Ts.updateItemRedDot(ls, ws, fs.itemHasRedDot(ls, ws)))
          }
        }
      }
      return Ts
    }

    function UF(ss, Qs, fs, Ts) {
      if (null !== Qs && !Ts) return Qs;
      if (null === fs || !ss[fs]) {
        const Qs = nK(ss);
        return Qs.length > 0 ? Qs[0] : null
      }
      return fs
    }

    function HF(ss, Qs, fs) {
      if ((0, If.O)(ss) || 0 === Object.keys(ss).length) return {
        shopInfo: {},
        redDotInfo: lF.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Ts,
        autoSelectCategory: ws
      } = function(ss) {
        const Qs = ds.siteUsedData[ds.siteUsed].adConfig.showRewardedAds,
          fs = {};
        let Ts = null;
        for (const ws in ss) {
          const Ds = ss[ws],
            Ks = {};
          let ls = !1;
          for (const ss in Ds.items) {
            const fs = Ds.items[ss];
            (0, FK.l)(fs, Qs) && (Ks[ss] = fs, ls = !0)
          }
          ls && (fs[ws] = {
            ...Ds,
            items: Ks
          }, !0 === Ds.autoSelectCategory && (Ts = ws))
        }
        return {
          shopInfo: fs,
          autoSelectCategory: Ts
        }
      }(ss);
      return {
        shopInfo: Ts,
        redDotInfo: vF(Ts, Qs.shopInfo, Qs.redDotInfo),
        selectedCategoryKey: UF(Ts, ws, Qs.selectedCategoryKey, fs)
      }
    }

    function aF(ss, Qs, fs, Ts, ws) {
      const Ds = {},
        Ks = (ss, Qs, Ks, ls) => {
          var Fs, vs;
          const Us = FF(ss, Qs),
            Hs = null !== (Fs = fs[Us]) && void 0 !== Fs ? Fs : fs[Qs];
          if (null !== (vs = ls.userInput) && void 0 !== vs && vs.type) switch (ls.userInput.type) {
            case "dropdown": {
              var as;
              const ss = !Hs || !ls.userInput.dropdownOptions.some((ss => (0, FK.g)(ss) === Hs)),
                Qs = ls.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Ks || void 0 === Ks || null === (as = Ks.userInput) || void 0 === as ? void 0 : as.type) || JSON.stringify(Ks.userInput.dropdownOptions) !== JSON.stringify(ls.userInput.dropdownOptions)),
                fs = ls.userInput,
                Ts = !(0, If.O)(fs.initialValue) && fs.dropdownOptions.some((ss => (0, FK.g)(ss) === fs.initialValue));
              var Bs;
              if (ss || Qs)
                if (Ts) Ds[Us] = null !== (Bs = ls.userInput.initialValue) && void 0 !== Bs ? Bs : null;
                else ls.userInput.dropdownOptions.length > 0 ? Ds[Us] = (0, FK.g)(ls.userInput.dropdownOptions[0]) : Ds[Us] = null;
              else Ds[Us] = Hs;
              return
            }
            case "text":
            case "number":
              var Os, As, Ms;
              if ((null === Ks || void 0 === Ks ? void 0 : Ks.userInput) !== ls.userInput) Ds[Us] = null !== (Os = null !== (As = ls.userInput.initialValue) && void 0 !== As ? As : Hs) && void 0 !== Os ? Os : "";
              else Ds[Us] = null !== (Ms = null !== Hs && void 0 !== Hs ? Hs : ls.userInput.initialValue) && void 0 !== Ms ? Ms : "";
              return;
            case "color":
              var ys, es, ns;
              if ((null === Ks || void 0 === Ks ? void 0 : Ks.userInput) !== ls.userInput) Ds[Us] = null !== (ys = null !== (es = ls.userInput.initialValue) && void 0 !== es ? es : Hs) && void 0 !== ys ? ys : "#000000";
              else Ds[Us] = null !== (ns = null !== Hs && void 0 !== Hs ? Hs : ls.userInput.initialValue) && void 0 !== ns ? ns : "#000000";
              return;
            case "player": {
              const ss = (0, FK.k)(Ts, ws, ls.userInput);
              return void(Hs && ss.includes(Hs) ? Ds[Us] = Hs : Ds[Us] = ss.length > 0 ? ss[0] : null)
            }
          }
        };
      for (const Fs in ss)
        for (const fs in ss[Fs].items) {
          var ls;
          const Ts = ss[Fs].items[fs];
          Ks(Fs, fs, null === (ls = Qs[Fs]) || void 0 === ls ? void 0 : ls.items[fs], Ts)
        }
      return Ds
    }

    function BF(ss, Qs) {
      return !(0, If.O)(Qs) && !(0, If.O)(ss) && Qs in ss
    }
    const OF = (0, Ts.memo)((function(ss) {
      var Qs, fs;
      let {
        show: ws
      } = ss;
      const Ks = (0, Qf.e)("players", NF),
        ls = (0, Qf.e)("players", cF),
        Us = (0, yK.e)(),
        [as, Os] = (0, Ts.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: lF.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        As = (0, Ts.useRef)(""),
        ys = (0, Ts.useRef)(null),
        es = (0, Ts.useRef)(null),
        Ns = (0, Ts.useRef)(0),
        cs = (0, Ts.useRef)(void 0),
        Gs = (0, Ts.useRef)(null),
        Cs = (0, Ts.useRef)(as),
        ks = (0, Ts.useRef)(null),
        Zs = as.redDotInfo.anyCategoryHasRedDots(),
        [Ls, ds] = (0, Ts.useState)(null),
        ts = (0, Ts.useRef)(!1);
      let rs = !1,
        us = 0,
        Is = 0;
      if (as.currencyAmounts) {
        for (const ss in as.currencyAmounts) {
          var ps;
          const Qs = as.currencyAmounts[ss];
          Qs.hidden || (us++, (null === (ps = Qs.subtext) || void 0 === ps ? void 0 : ps.length) > 0 && Is++)
        }
        rs = us + Is > 4
      }(0, Ts.useEffect)((() => {
        pf.k.oU("showShopIconRedDot", Zs, !0)
      }), [Zs]), (0, Ts.useEffect)((() => {
        ns.gameBridge.send("setShopOpen", ws), ws || (clearTimeout(cs.current), Os((ss => ss.awaitingPurchase ? {
          ...ss,
          awaitingPurchase: !1
        } : ss)))
      }), [ws]), (0, Ts.useEffect)((() => () => {
        ns.gameBridge.send("setShopOpen", !1), clearTimeout(cs.current)
      }), []), (0, Ts.useEffect)((() => {
        Cs.current = as
      }), [as]), (0, Ts.useEffect)((() => {
        if (null === Ls) return;
        return (0, AK.c)("pointerdown", (ss => {
          const Qs = ss.target;
          null !== Qs && void 0 !== Qs && Qs.closest(".ShopItem") || ds(null)
        }))
      }), [Ls]);
      const xs = ss => {
          Os((Qs => ({
            ...Qs,
            ...ss
          })))
        },
        qs = ss => {
          var Qs;
          clearTimeout(null === (Qs = as.onBoughtInfo) || void 0 === Qs ? void 0 : Qs.timeout);
          const fs = setTimeout((() => {
            xs({
              onBoughtInfo: null
            })
          }), 3e3);
          As.current = ss, xs({
            onBoughtInfo: {
              text: ss,
              timeout: fs,
              categoryKey: ys.current
            }
          })
        },
        ms = ss => {
          const Qs = HF(ss, as, !0);
          return 0 === Object.keys(Qs.shopInfo).length && hs.d.set({
            openEverythingMenuName: null
          }), {
            ...Qs,
            userInputsPerItem: aF(Qs.shopInfo, as.shopInfo, as.userInputsPerItem, Ks, ls)
          }
        },
        Vs = () => {
          var ss;
          return null !== (ss = ks.current) && void 0 !== ss ? ss : as
        },
        Es = ss => {
          const Qs = Vs(),
            fs = HF(ss, Qs, !1);
          ks.current = fs;
          const Ts = fs.redDotInfo.anyCategoryHasRedDots();
          Ts !== Qs.redDotInfo.anyCategoryHasRedDots() && pf.k.oU("showShopIconRedDot", Ts, !0)
        },
        zs = () => {
          const ss = ks.current;
          null !== ss && (ks.current = null, Os((Qs => {
            const fs = aF(ss.shopInfo, Qs.shopInfo, Qs.userInputsPerItem, Ks, ls);
            return {
              ...Qs,
              ...ss,
              userInputsPerItem: fs
            }
          })))
        },
        Ys = (ss, Qs, fs) => {
          const Ts = as.selectedCategoryKey,
            ws = FF(Ts, ss),
            Ds = null !== fs && void 0 !== fs ? fs : as.userInputsPerItem[ws],
            Ks = {
              categoryKey: Ts,
              itemKey: ss,
              userInput: Ds
            };
          if (ys.current = Ts, Qs.isRewardedAd) {
            if (Date.now() - Ns.current < 5e3) return;
            (0, pQ._)((() => {
              var fs, Ts, Ds;
              console.log("bought rewarded ad");
              const ls = ks.current,
                Fs = (null !== ls && void 0 !== ls ? ls : Cs.current).shopInfo,
                vs = Ks.categoryKey ? null === (fs = Fs[Ks.categoryKey]) || void 0 === fs ? void 0 : fs.items[ss] : null;
              if (!vs || !vs.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Ts = Qs.userInput) || void 0 === Ts ? void 0 : Ts.type) === (null === vs || void 0 === vs || null === (Ds = vs.userInput) || void 0 === Ds ? void 0 : Ds.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Us,
                userInputsPerItem: Hs
              } = Cs.current, as = Ws.current;
              Ks.userInput = (null === ls ? Hs : aF(ls.shopInfo, Us, Hs, as.playerIds, as.localPlayerId))[ws], ns.gameBridge.send("buyShopItem", Ks), Qs.onBoughtMessage && qs(Qs.onBoughtMessage)
            })), Ns.current = Date.now()
          } else {
            ns.gameBridge.send("buyShopItem", Ks), xs({
              awaitingPurchase: !0
            }), clearTimeout(cs.current), cs.current = setTimeout((() => {
              Gs.current = null, xs({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ss = (0, FK.c)(Qs, Ds);
            if (Gs.current = null, !isNaN(ss) && BF(as.currencyAmounts, Qs.currency)) {
              0 !== ss && (Gs.current = {
                currency: Qs.currency,
                amountBefore: as.currencyAmounts[Qs.currency].amount
              });
              const fs = {
                ...as.currencyAmounts
              };
              fs[Qs.currency].amount -= ss, xs({
                currencyAmounts: fs
              })
            }
            Qs.onBoughtMessage && qs(Qs.onBoughtMessage)
          }
        },
        gs = (ss, Qs) => {
          if (null === Qs || !ss.shopInfo[Qs]) return ss;
          let fs = ss.redDotInfo;
          return fs.categoryHasRedDot(Qs) && (fs.updateCategoryRedDot(Qs, !1), fs = fs.shallowCopy()), {
            ...ss,
            selectedCategoryKey: Qs,
            redDotInfo: fs
          }
        },
        bs = ss => {
          zs(), Os((Qs => gs(Qs, ss)))
        };
      (0, vf.f)(MK.g, (() => {
        zs(), Os((ss => {
          const Qs = (0, MK.k)(nK(ss.shopInfo), ss.selectedCategoryKey, (Qs => (0, MK.d)(ss.shopInfo[Qs].items)));
          return Qs === ss.selectedCategoryKey ? ss : gs(ss, Qs)
        }))
      })), (0, vf.f)("showShopFromServer", (ss => {
        let {
          toggle: Qs,
          TK: fs
        } = ss;
        const Ts = 0 !== Object.keys(Vs().shopInfo).length;
        fs && bs(fs), !Ts || Qs && ws ? hs.d.set({
          openEverythingMenuName: null
        }) : hs.d.set({
          openEverythingMenuName: xQ.p.SHOP
        })
      })), (0, vf.f)("closeShopOnDamaged", (() => {
        ws && hs.d.set({
          openEverythingMenuName: null
        })
      })), (0, vf.f)("overShopInfo", (ss => {
        qs(ss)
      })), (0, Ms.f)("currencyAmounts", (ss => {
        var Qs;
        const fs = Gs.current;
        fs && (null === ss || void 0 === ss || null === (Qs = ss[fs.currency]) || void 0 === Qs ? void 0 : Qs.amount) === fs.amountBefore ? xs({
          currencyAmounts: ss
        }) : (Gs.current = null, xs({
          currencyAmounts: ss,
          awaitingPurchase: !1
        }))
      })), (0, Ms.f)("shopInfo", (ss => {
        ws ? xs({
          ...ms(ss),
          awaitingPurchase: !1
        }) : Es(ss)
      })), (0, Ts.useLayoutEffect)((() => {
        ws && zs()
      }), [ws]);
      const Ws = (0, Ts.useRef)({
        playerIds: Ks,
        localPlayerId: ls
      });
      (0, Ts.useEffect)((() => {
        Ws.current.playerIds === Ks && Ws.current.localPlayerId === ls || (Ws.current = {
          playerIds: Ks,
          localPlayerId: ls
        }, ws ? Os((ss => {
          const Qs = ms(ss.shopInfo);
          return {
            ...ss,
            ...Qs
          }
        })) : Es(Vs().shopInfo))
      }), [Ks, ls]);
      const Xs = as.selectedCategoryKey,
        Rs = (0, Nl.h)(),
        Ps = (ss, Qs) => {
          var fs, Ts;
          return (isNaN(Qs) || (0, If.O)(ss.currency) || BF(as.currencyAmounts, ss.currency) && Qs <= as.currencyAmounts[ss.currency].amount) && (null === (fs = ss.canBuy) || void 0 === fs || fs) && !(null !== (Ts = ss.hidden) && void 0 !== Ts && Ts)
        },
        os = (ss, Qs) => {
          var fs, Ts, ws;
          const Ks = FF(Xs, ss),
            ls = as.shopInfo[Xs].items[ss],
            Us = Rs ? ls : function(ss) {
              var Qs, fs, Ts, ws;
              const Ds = ss.ifHyperRankUnsold;
              if (!Ds) return ss;
              return {
                ...ss,
                canBuy: null !== (Qs = Ds.canBuy) && void 0 !== Qs ? Qs : ss.canBuy,
                buyButtonText: null !== (fs = Ds.buyButtonText) && void 0 !== fs ? fs : ss.buyButtonText,
                customTitle: null !== (Ts = Ds.customTitle) && void 0 !== Ts ? Ts : ss.customTitle,
                description: null !== (ws = Ds.description) && void 0 !== ws ? ws : ss.description
              }
            }(ls),
            Bs = as.userInputsPerItem[Ks],
            Os = (0, FK.c)(Us, Bs),
            As = Ps(Us, Os),
            Ms = Us.enchant,
            ys = Ms ? (0, is.Gb)(null !== (fs = Us.customTitle) && void 0 !== fs ? fs : ss, {
              colour: is.yb[Ms.tier]
            }) : null !== (Ts = Us.customTitle) && void 0 !== Ts ? Ts : ss,
            es = Qs => {
              const fs = null !== Qs && void 0 !== Qs ? Qs : Bs,
                Ts = void 0 !== Qs ? (0, FK.c)(Us, Qs) : Os;
              Ps(Us, Ts) && null !== fs && Ys(ss, Us, Qs);
              let ws = as.redDotInfo;
              ws.itemHasRedDot(Xs, ss) && (ws.updateItemRedDot(Xs, ss, !1), ws = ws.shallowCopy()), xs({
                redDotInfo: ws
              })
            };
          return (0, Hs.jsxs)("div", {
            className: Ds()("ShopItem", {
              ShopItemNoInput: !Us.userInput,
              ShopItemNoInputCanBuy: !Us.userInput && As,
              ShopItemNoInputSelected: Us.isSelected,
              ShopItemEnchant: !!Ms
            }),
            "data-pad-focusable": !Us.userInput || void 0,
            "data-pad-unavailable": !Us.userInput && !As || void 0,
            "data-pad-repeat": null !== (ws = (0, MK.b)(Us)) && void 0 !== ws ? ws : void 0,
            "data-pad-repeat-wait": as.awaitingPurchase || void 0,
            onClick: () => {
              if (Ms && ts.current) {
                if (Ls !== Ks) return void ds(Ks);
                ds(null)
              }
              Us.userInput || es()
            },
            onPointerDown: ss => {
              Ms && (ts.current = (0, UK.r)(ss))
            },
            onPointerEnter: ss => {
              Ms && !(0, UK.r)(ss) && ds(Ks)
            },
            onPointerLeave: ss => {
              Ms && !(0, UK.r)(ss) && ds((ss => ss === Ks ? null : ss))
            },
            style: {
              zIndex: Object.keys(as.shopInfo[Xs].items).length - Qs
            },
            children: [as.redDotInfo.itemHasRedDot(Xs, ss) && (0, Hs.jsx)(Fs.e, {
              top: "-6px",
              right: "-6px"
            }), Us.badge && (0, Hs.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Hs.jsx)("div", {
                className: Ds()("ShopBadgeMain", Us.badge.type),
                children: (0, Hs.jsx)(aK.e, {
                  text: Us.badge.text
                })
              })
            }), (0, Hs.jsx)("div", {
              className: "ShopItemLeft",
              children: Us.image && (0, Hs.jsx)(AF, {
                item: Us,
                minWidth: 5,
                minHeight: 4.8
              })
            }), (0, Hs.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Hs.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Hs.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Hs.jsx)(aK.e, {
                    text: ys
                  })
                }), (0, Hs.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Hs.jsx)(aK.e, {
                    text: Us.description
                  })
                })]
              }), Us.userInput && (0, Hs.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ss => {
                  ss.stopPropagation()
                },
                children: [(0, Hs.jsx)(eF, {
                  item: Us,
                  currInput: Bs,
                  updateInput: Qs => {
                    ((ss, Qs, fs) => {
                      const Ts = FF(ss, Qs),
                        ws = {
                          ...as.userInputsPerItem
                        };
                      ws[Ts] = fs, xs({
                        userInputsPerItem: ws
                      })
                    })(Xs, ss, Qs)
                  },
                  onSubmit: ss => {
                    es(ss)
                  }
                }), ("dropdown" !== Us.userInput.type || !Us.userInput.autoSubmit) && (0, Hs.jsx)(vs.h, {
                  className: "ItemCostButton",
                  disabled: !As && null !== Bs,
                  onClick: () => {
                    es()
                  },
                  children: (0, Hs.jsx)(yF, {
                    item: Us,
                    cost: Os,
                    currencyAmounts: as.currencyAmounts
                  })
                })]
              })]
            }), !Us.userInput && (0, Hs.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Hs.jsx)(yF, {
                item: Us,
                cost: Os,
                currencyAmounts: as.currencyAmounts
              })
            }), Ms && Ls === Ks && (0, Hs.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Hs.jsx)(aK.e, {
                text: ys
              }), (0, Hs.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Hs.jsx)(aK.e, {
                  text: (0, vK.d)("", Ms.enchantments, Ms.enchantmentData)
                })
              })]
            })]
          }, Ks)
        },
        Ss = function(ss) {
          for (const Qs in ss)
            if (ss[Qs].smp) return !0;
          return !1
        }(as.shopInfo),
        sQ = xK(as.shopInfo, Xs),
        QQ = function(ss, Qs) {
          var fs;
          return !!Qs && !(null === (fs = ss[Qs]) || void 0 === fs || !fs.loadout)
        }(as.shopInfo, Xs),
        fQ = (0, Hs.jsx)("div", {
          className: Ds()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== as.onBoughtInfo
          }),
          children: (0, Hs.jsx)(aK.e, {
            text: As.current
          })
        });
      return (0, Hs.jsx)(KK.e, {
        className: "Menu ShopBody",
        show: ws,
        children: 0 !== Object.keys(as.shopInfo).length && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Hs.jsx)(Bs, {
              items: ql(as.shopInfo).map((ss => {
                var Qs;
                return ss === Il ? {
                  id: ss,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: ss,
                  title: null !== (Qs = as.shopInfo[ss].customTitle) && void 0 !== Qs ? Qs : ss,
                  redDot: as.redDotInfo.categoryHasRedDot(ss)
                }
              })),
              link: Us ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: () => {
                  (0, eK.g)({
                    page: (0, eK.c)(),
                    source: "shop"
                  })
                }
              } : void 0,
              selectedItemId: QQ ? Il : Xs,
              onClick: ss => {
                ss !== Il ? bs(ss) : QQ || bs(pl(as.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, MK.c)(Xs)
            }), (0, Hs.jsx)("div", {
              className: "MenuSideBarFooter",
              children: as.currencyAmounts && Object.keys(as.currencyAmounts).map((ss => {
                const Qs = as.currencyAmounts[ss];
                return Qs.hidden ? null : (0, Hs.jsx)(KF, {
                  currency: ss,
                  info: Qs,
                  smaller: rs,
                  show: ws
                }, ss)
              }))
            })]
          }), (0, Hs.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [Ss && (0, Hs.jsx)(Jl, {
              show: ws,
              shopInfo: as.shopInfo,
              selectedCategoryKey: Xs,
              buy: (ss, Qs, fs) => {
                Ys(ss, Qs, fs)
              },
              canAfford: Ps,
              message: as.onBoughtInfo
            }), QQ && ws && (0, Hs.jsxs)(Hs.Fragment, {
              children: [fQ, (0, Hs.jsx)(ol, {
                shopInfo: as.shopInfo,
                selectedCategoryKey: Xs,
                selectCategory: bs,
                buy: Ys,
                canAfford: Ps,
                currencyAmounts: as.currencyAmounts
              })]
            }), null === sQ && !QQ && (0, Hs.jsxs)(Hs.Fragment, {
              children: [fQ, (0, Hs.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Hs.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (Qs = as.shopInfo[Xs]) || void 0 === Qs ? void 0 : Qs.description) && (0, Hs.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, Hs.jsx)(aK.e, {
                      text: as.shopInfo[Xs].description
                    })
                  }), ws && (0, Hs.jsx)("div", {
                    className: "ShopItems",
                    ref: es,
                    "data-pad-initial-area": !0,
                    children: nK(null === (fs = as.shopInfo[Xs]) || void 0 === fs ? void 0 : fs.items).map(((ss, Qs) => os(ss, Qs)))
                  })]
                })
              })]
            })]
          })]
        })
      })
    }));

    function AF(ss) {
      let {
        item: Qs,
        minWidth: fs,
        minHeight: Ts
      } = ss;
      const {
        image: ws,
        schematicId: Ds,
        imageColour: Ks
      } = Qs;
      if (Ds) return (0, Hs.jsx)("div", {
        className: "ShopSchematic",
        style: {
          width: `${fs}rem`,
          height: `${Ts}rem`
        },
        children: (0, Hs.jsx)(BK.e, {
          game: {
            schematicId: Ds
          }
        })
      });
      var Fs, vs;
      if ((0, HK.f)(ws)) return (0, Hs.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${fs}rem`,
          height: "0",
          minHeight: `${Ts}rem`
        },
        children: (0, Hs.jsx)(HK.e, {
          itemName: ws,
          amount: null !== (Fs = Qs.amount) && void 0 !== Fs ? Fs : 0,
          amountFontSize: Ts / 4 + "rem",
          enchantmentTier: null === (vs = Qs.enchant) || void 0 === vs ? void 0 : vs.tier
        })
      });
      const Us = ws.slice(-4);
      return ".jpg" === Us || ".png" === Us ? (0, Hs.jsx)(MF, {
        image: ws,
        minWidth: fs
      }) : (0, Hs.jsx)(ls.e, {
        name: ws,
        className: "SelectedItemImage",
        style: {
          color: Ks
        }
      })
    }

    function MF(ss) {
      let {
        image: Qs,
        minWidth: fs
      } = ss;
      const {
        gameNameWithVariation: Ts
      } = (0, Qf.f)("connectedGame"), ws = Qs.endsWith(".jpg");
      return (0, Hs.jsx)("img", {
        className: Ds()({
          ShopPixelImage: !ws
        }),
        style: {
          width: `${ws?1.6*fs:fs}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,is.kc)(Ts)}/${Qs}`,
        alt: Qs,
        draggable: !1
      })
    }

    function yF(ss) {
      let {
        item: Qs,
        cost: fs,
        currencyAmounts: Ts
      } = ss;
      const ws = !isNaN(fs) && 0 !== fs && BF(Ts, Qs.currency);
      let Ds = null;
      return Qs.buyButtonText ? Ds = Qs.buyButtonText : ws ? (Ds = fs, Qs.sell && (Ds = -1 * fs), Ds = Ds.toString()) : 0 === fs ? Ds = "Free" : Qs.isRewardedAd && (Ds = "Watch ad"), (0, If.O)(Ds) || " " === Ds ? null : (0, Hs.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [ws && (0, Hs.jsx)("div", {
          style: {
            color: Ts[Qs.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Hs.jsx)(bl, {
            iconName: Ts[Qs.currency].icon
          })
        }), (0, Hs.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Hs.jsx)(aK.e, {
            text: Ds
          })
        })]
      })
    }

    function eF(ss) {
      let {
        item: Qs,
        currInput: fs,
        updateInput: ws,
        onSubmit: Ds
      } = ss;
      const {
        t: ls
      } = (0, Ks.D)(), Fs = (0, Ts.useRef)(null);
      if ((0, Ts.useEffect)((() => {
          const ss = Fs.current;
          ss && ss.value !== fs && document.activeElement !== ss && (ss.value = null !== fs && void 0 !== fs ? fs : "")
        }), [fs]), !Qs.userInput) return null;
      let vs = Qs.userInput;
      if (es.featureFlags.sanitizeShopInput && "text" === Qs.userInput.type && (vs = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === vs.type || "number" === vs.type) {
        var Us, as;
        console.assert(void 0 !== fs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Qs)}`);
        const ss = "text" === vs.type && vs.wordCharsOnly;
        return (0, Hs.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Hs.jsx)(Gs.e, {
            className: "ShopItemUserInputText",
            placeholderText: ls(vs.placeholderText),
            defaultValue: fs,
            domRef: Fs,
            onValueChange: (Qs, fs) => {
              !0 === ss && (Qs = (0, pw.hb)(Qs)), Fs.current.value = Qs, ws(Qs)
            },
            onEnter: Ds,
            type: vs.type
          }, (null !== (Us = vs.initialValue) && void 0 !== Us ? Us : "") + (null !== (as = vs.placeholderText) && void 0 !== as ? as : ""))
        })
      }
      if ("dropdown" === vs.type) {
        console.assert(void 0 !== fs, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Qs)}`);
        const ss = vs.autoSubmit;
        return (0, Hs.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Hs.jsx)(SQ.d, {
            options: vs.dropdownOptions.map((ss => (0, FK.g)(ss))),
            value: fs,
            onChange: Qs => {
              let {
                value: fs
              } = Qs;
              ws(fs), ss && Ds(fs)
            }
          })
        })
      }
      return "player" === vs.type ? (0, Hs.jsx)(nF, {
        userInput: vs,
        currInput: fs,
        updateInput: ws
      }) : "color" === vs.type ? (0, Hs.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Hs.jsx)("input", {
          type: "color",
          value: fs,
          onChange: ss => {
            ws(ss.target.value)
          }
        })
      }) : null
    }

    function nF(ss) {
      let {
        userInput: Qs,
        currInput: fs,
        updateInput: Ts
      } = ss;
      const ws = (0, Qf.f)("players"),
        Ds = (0, Qf.f)("hiddenPlayerNames"),
        Ks = (0, FK.k)(ws.ids, ws.localId, Qs);
      return (0, Hs.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Hs.jsx)(SQ.d, {
          options: Ks.map((ss => {
            const {
              name: Qs
            } = ws.byId[ss];
            return {
              value: ss,
              label: null === Qs ? "" : (0, OK.g)(Qs, Ds)
            }
          })),
          value: fs,
          onChange: ss => {
            let {
              value: Qs
            } = ss;
            Ts(Qs)
          }
        })
      })
    }

    function NF(ss) {
      let {
        ids: Qs
      } = ss;
      return Qs
    }

    function cF(ss) {
      let {
        localId: Qs
      } = ss;
      return Qs
    }
    var GF = fs(1794);
    const jF = (0, fs(1559).h)((ss => ss.PadLobbyShortcuts)),
      CF = (0, Ts.lazy)((() => Promise.resolve().then((() => fs(5744))).then((ss => ({
        default: ss.Lobbyleaderboard
      }))))),
      kF = (0, Ts.lazy)((() => fs.e(263).then((() => fs(43298))).then((ss => ({
        default: ss.LobbyManageView
      })))));

    function hF(ss) {
      let {
        show: Qs
      } = ss;
      return Qs ? (0, Hs.jsx)(ZF, {}) : null
    }

    function ZF() {
      const ss = (0, yK.e)();
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(jF, {}), (0, Hs.jsxs)(Ts.Suspense, {
          fallback: (0, Hs.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Hs.jsx)(Cs.c, {})
          }),
          children: [ss && (0, Hs.jsx)(kF, {
            leaderboard: (0, Hs.jsx)(CF, {})
          }), !ss && (0, Hs.jsx)(CF, {})]
        })]
      })
    }
    var LF = fs(1713),
      dF = fs(3195),
      tF = fs(1921),
      JF = fs(4359),
      rF = fs(3784),
      uF = fs(1650),
      IF = fs(1609),
      pF = fs(4296),
      xF = fs(4306),
      qF = fs(4459),
      mF = fs(3226);
    const iF = "storeRecentGiftRecipients",
      VF = new Map;

    function EF() {
      try {
        const ss = ef.k.getItem(iF);
        return Array.isArray(ss) ? ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && ss.name.length > 0)).map((ss => ({
          name: ss.name,
          cosmetics: ss.cosmetics && "object" === typeof ss.cosmetics ? ss.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function zF(ss, Qs) {
      var fs;
      const [ws, Ds] = (0, Ts.useState)(""), [Ks, ls] = (0, Ts.useState)("search"), [Fs, vs] = (0, Ts.useState)(null), [Us, Hs] = (0, Ts.useState)(null), as = (0, Ts.useRef)(null), Bs = (0, Ts.useRef)(null);
      (0, Ts.useEffect)((() => () => {
        as.current && clearTimeout(as.current)
      }), []), (0, Ts.useEffect)((() => {
        Qs || Ms()
      }), [Qs]);
      const Os = null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.name) && void 0 !== fs ? fs : null;

      function As() {
        as.current && (clearTimeout(as.current), as.current = null)
      }

      function Ms() {
        As(), Ds(""), ls("search"), vs(null)
      }(0, Ts.useEffect)((() => {
        if (null === Os || ss === ts.NULL_USER_CONTEXT) return;
        const Qs = Os.toLowerCase();
        if (Qs === ss.getPlayerName().toLowerCase()) return void Hs({
          name: Os,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const fs = VF.get(Qs);
        if (fs) return void Hs({
          name: Os,
          result: fs
        });
        let Ts = !1;
        return async function(ss, Qs) {
          try {
            const fs = await (0, ts.postJsonWithMetricsCookiesAndJsonResponse)(`${IQ.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: Qs
            }, {
              retries: 1
            }, ss.getMetricsCookies());
            if ("boolean" !== typeof(null === fs || void 0 === fs ? void 0 : fs.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(fs)}`);
            return fs
          } catch (fs) {
            return console.error("Failed to look up gift recipient:", fs), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(ss, Os).catch((ss => (console.error("Gift recipient lookup failed:", ss), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((ss => {
          !0 !== ss.giftRecipientFound && "store:giftRecipientLookupFailed" === ss.giftRecipientError || VF.set(Qs, ss), Ts || Hs({
            name: Os,
            result: ss
          })
        })), () => {
          Ts = !0
        }
      }), [Os, ss]);
      const ys = (0, Ts.useMemo)((() => {
        const ss = ws.trim();
        if (!ss) return {
          status: "none"
        };
        if (!Fs || Fs.name !== ss || (null === Us || void 0 === Us ? void 0 : Us.name) !== Fs.name) return {
          status: "pending",
          name: ss
        };
        const Qs = Us.result;
        return !1 === Qs.giftRecipientFound ? {
          status: "error",
          name: Fs.name,
          error: Qs.giftRecipientError
        } : {
          status: "found",
          name: Qs.giftRecipientName,
          ownedPacks: Qs.giftRecipientOwnedPacks,
          hasSuperRank: Qs.giftRecipientHasSuperRank,
          isSubscriber: Qs.giftRecipientIsSubscriber
        }
      }), [ws, Fs, Us]);
      (0, Ts.useEffect)((() => {
        "found" === ys.status && "typed" === (null === Fs || void 0 === Fs ? void 0 : Fs.source) && Bs.current !== ys.name && (Bs.current = ys.name, (0, jQ.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [ys, Fs]);
      const es = (null === Us || void 0 === Us ? void 0 : Us.name) === (null === Fs || void 0 === Fs ? void 0 : Fs.name) ? null === Us || void 0 === Us ? void 0 : Us.result : null,
        ns = !0 === (null === es || void 0 === es ? void 0 : es.giftRecipientFound) ? es.giftRecipientCosmetics : null;
      return {
        query: ws,
        via: Ks,
        recipient: ys,
        recipientCosmetics: ns,
        type: function(ss) {
          Ds(ss), ls("search"), As();
          const Qs = ss.trim();
          Qs ? as.current = setTimeout((() => {
            vs({
              name: Qs,
              source: "typed"
            })
          }), 400) : vs(null)
        },
        choose: function(ss, Qs) {
          As(), Ds(ss), ls("typed" === Qs ? "search" : "prefilled" === Qs ? "prefilled" : "suggestion"), vs({
            name: ss,
            source: Qs
          }), "typed" !== Qs && "prefilled" !== Qs && (0, jQ.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: Qs
          })
        },
        clear: Ms,
        recordGift: function(ss, Qs) {
          ! function(ss) {
            VF.delete(ss.toLowerCase())
          }(ss), Hs((fs => {
            if (!fs || fs.name.toLowerCase() !== ss.toLowerCase() || !0 !== fs.result.giftRecipientFound || "superRank" === Qs) return fs;
            const Ts = fs.result.giftRecipientOwnedPacks;
            return {
              ...fs,
              result: {
                ...fs.result,
                giftRecipientOwnedPacks: Ts.includes(Qs) ? Ts : [...Ts, Qs]
              }
            }
          }))
        }
      }
    }
    var YF = fs(3219),
      gF = fs(5750),
      bF = fs(245),
      WF = fs(4180);
    const XF = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var RF = fs(3115),
      PF = fs(629),
      oF = fs(3405),
      SF = fs(3814);

    function sv(ss) {
      let {
        cosmetics: Qs
      } = ss;
      return (0, Hs.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, Hs.jsx)(oF.c, {
          cosmetics: Qs
        })
      })
    }

    function Qv(ss, Qs) {
      var fs, Ts;
      const ws = null !== (fs = ss.friend) && void 0 !== fs ? fs : {
        isError: !1,
        name: ss.name,
        ranks: [],
        cosmetics: null !== (Ts = ss.cosmetics) && void 0 !== Ts ? Ts : {},
        nameColour: PF.b,
        location: {
          status: "noGamePlayed"
        }
      };
      return Qs ? {
        ...ws,
        cosmetics: Qs
      } : ws
    }

    function fv(ss) {
      let {
        pending: Qs
      } = ss;
      return (0, Hs.jsx)("span", {
        className: "StoreRecipientLoader",
        children: Qs && (0, Hs.jsx)(Cs.c, {})
      })
    }

    function Tv(ss) {
      var Qs;
      let {
        selfName: fs,
        giftRecipient: ws,
        suggestionsVersion: Fs,
        pulseSignal: Us,
        disabled: as
      } = ss;
      const {
        t: Bs
      } = (0, Ks.D)(), Os = (0, wQ.j)(), As = (0, Ts.useRef)(null), Ms = (0, Ts.useRef)(null), {
        query: ys,
        via: ns,
        recipient: Ns,
        recipientCosmetics: cs
      } = ws, Cs = (0, mF.m)(ys), ks = (0, Ts.useMemo)((() => {
        const ss = es.featureFlags.useSocialFeatures ? Os.friends.filter((ss => !ss.isError)) : [];
        return (0, mF.g)({
          onlineFriends: (0, wQ.f)(ss),
          recentRecipients: EF(),
          friends: ss,
          selfName: fs,
          max: 8
        })
      }), [Os.friends, fs, Fs]), hs = ys.trim().toLowerCase(), Zs = "search" !== ns && hs ? ks.find((ss => ss.name.toLowerCase() === hs)) : void 0, Ls = Zs && "prefilled" === ns ? [Zs, ...ks.filter((ss => ss !== Zs))] : ks, ds = "" !== hs && !Zs, ts = ds ? ys : "", rs = Ls.length > 0;
      (0, Ts.useEffect)((() => {
        As.current && As.current.value !== ts && (As.current.value = ts)
      }), [ts]), (0, Ts.useEffect)((() => {
        As.current && (As.current.disabled = as)
      }), [as, Us]);
      const us = (0, Ts.useRef)(0);

      function Is() {
        "self" !== Cs && (0, jQ.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), ws.clear()
      }

      function xs(ss) {
        var Qs, fs;
        if (as) return;
        if (" " === ss.key || "Enter" === ss.key) return ss.preventDefault(), void ss.currentTarget.click();
        const Ts = Array.from(null !== (Qs = null === (fs = Ms.current) || void 0 === fs ? void 0 : fs.querySelectorAll("[role=radio]")) && void 0 !== Qs ? Qs : []),
          ws = Ts.indexOf(ss.currentTarget);
        let Ds;
        "ArrowRight" === ss.key || "ArrowDown" === ss.key ? Ds = Ts[(ws + 1) % Ts.length] : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? Ds = Ts[(ws - 1 + Ts.length) % Ts.length] : "Home" === ss.key ? Ds = Ts[0] : "End" === ss.key && (Ds = Ts[Ts.length - 1]), Ds && (ss.preventDefault(), Ds.focus(), Ds.click())
      }(0, Ts.useEffect)((() => {
        var ss;
        Us > us.current && !as && (us.current = Us, null === (ss = As.current) || void 0 === ss || ss.focus())
      }), [Us, as]);
      const qs = "self" === Cs,
        ms = null !== (Qs = null === Zs || void 0 === Zs ? void 0 : Zs.name) && void 0 !== Qs ? Qs : null,
        is = "error" === Ns.status ? Ns.error : null,
        Vs = "store:giftRecipientLookupFailed" === is;
      return (0, Hs.jsxs)("div", {
        className: Ds()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: as,
          StoreRecipientStripNoChips: !rs
        }),
        children: [(0, Hs.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: Bs("store:buyingFor")
        }), (0, Hs.jsxs)("div", {
          ref: Ms,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": Bs("store:whoIsItFor"),
          children: [(0, Hs.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": qs,
            tabIndex: as || !qs && null !== ms ? -1 : 0,
            className: Ds()("StoreRecipientMe", {
              StoreRecipientChecked: qs
            }),
            onClick: () => {
              as || Is()
            },
            onKeyDown: xs,
            children: [(0, Hs.jsx)(ls.e, {
              name: "user"
            }), " ", Bs("store:me")]
          }), rs && (0, Hs.jsx)("div", {
            className: "StoreRecipientChips",
            children: Ls.map((ss => {
              const Qs = ss === Zs;
              return (0, Hs.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": Qs,
                tabIndex: !as && Qs ? 0 : -1,
                title: ss.name,
                className: Ds()("StoreRecipientChip", {
                  StoreRecipientChecked: Qs
                }),
                onClick: () => {
                  as || function(ss) {
                    "gift" !== Cs && (0, jQ.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), ws.choose(ss.name, ss.kind)
                  }(ss)
                },
                onKeyDown: xs,
                children: (0, Hs.jsx)(SF.e, {
                  playerSocialPreview: Qv(ss, Qs ? cs : null),
                  opensProfileCard: !1,
                  isFriend: null !== ss.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== ss.friend,
                  status: null === ss.friend ? null : void 0,
                  trailing: Qs ? (0, Hs.jsx)(fv, {
                    pending: "pending" === Ns.status
                  }) : void 0
                })
              }, ss.name)
            }))
          })]
        }), (0, Hs.jsxs)("div", {
          className: Ds()("StoreRecipientSearch", {
            StoreRecipientChecked: ds,
            StoreRecipientSearchPulse: Us > 0 && !ds,
            StoreRecipientSearchError: null !== is && !Vs
          }),
          onClick: () => {
            var ss;
            null === (ss = As.current) || void 0 === ss || ss.focus()
          },
          children: [ds && "found" === Ns.status && cs && (0, Hs.jsx)(sv, {
            cosmetics: cs
          }), !(ds && "found" === Ns.status && cs) && (0, Hs.jsx)(ls.e, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, Hs.jsx)(Gs.e, {
            className: "StoreRecipientSearchInput",
            domRef: As,
            placeholderText: Bs("store:searchName"),
            defaultValue: ts,
            maxLength: ps.h,
            onValueChange: function(ss) {
              "gift" !== Cs && ss.trim() && (0, jQ.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), ws.type(ss)
            },
            onEnter: () => {
              var ss;
              const Qs = null === (ss = As.current) || void 0 === ss ? void 0 : ss.value.trim();
              Qs && ws.choose(Qs, "typed")
            },
            blurOnEnter: !0
          }), ds && (0, Hs.jsx)(fv, {
            pending: "pending" === Ns.status
          }), ds && (0, Hs.jsx)("div", {
            ...(0, vs.X)({
              disabled: as
            }),
            "aria-label": Bs("store:clearRecipient"),
            title: Bs("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: ss => {
              ss.stopPropagation(), as || Is()
            },
            children: (0, Hs.jsx)(ls.e, {
              name: "xmark"
            })
          })]
        }, Us), is && (0, Hs.jsx)("div", {
          className: Ds()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: Vs
          }),
          role: "status",
          children: Bs(is)
        })]
      })
    }
    var wv = fs(35761),
      Dv = fs(1730),
      Kv = fs(5129),
      lv = fs(4534),
      Fv = fs(5228),
      vv = fs(35770),
      Uv = fs(5152),
      Hv = fs(3830);
    const av = {
      cape: Vs.d.cape
    };

    function Bv(ss) {
      var Qs, fs;
      let {
        wearer: ws,
        active: ls,
        tryOn: Fs = av,
        framing: vs = "store",
        glow: Us = !0,
        turnable: as = !1,
        className: Bs
      } = ss;
      const {
        t: Os
      } = (0, Ks.D)(), As = (0, Ts.useRef)(null), [Ms] = (0, Ts.useState)(WF.f), ys = function(ss) {
        const [Qs, fs] = (0, Ts.useState)(!1);
        return (0, Ts.useEffect)((() => {
          const Qs = new IntersectionObserver((ss => {
            fs(ss[ss.length - 1].isIntersecting)
          }));
          return Qs.observe(ss.current), () => {
            Qs.disconnect()
          }
        }), [ss]), Qs
      }(As), es = (0, Uv.f)("storeRank"), ns = null !== (Qs = ws.name) && void 0 !== Qs ? Qs : Os(ws.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), Ns = null !== (fs = ws.cosmetics) && void 0 !== fs ? fs : {}, cs = `${ns}|${JSON.stringify(Ns)}`, Gs = ls && ys && !Ms && !es, [Cs, ks] = (0, Ts.useState)(null);
      Gs || null === Cs || ks(null);
      const hs = Gs && Cs === cs;
      return (0, Hs.jsxs)("div", {
        ref: As,
        className: Ds()("HyperRankStage", Bs, {
          HyperRankStageDrawn: hs
        }),
        children: [Us && (0, Hs.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, Hs.jsx)(Es.e, {
          className: "HyperRankStageStandIn"
        }), Gs && (0, Hs.jsx)(Ov, {
          name: ns,
          cosmetics: Ns,
          tryOn: Fs,
          framing: vs,
          turnable: as,
          onDrawn: () => {
            ks(cs)
          }
        }, cs), (0, Hs.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function Ov(ss) {
      let {
        name: Qs,
        cosmetics: fs,
        tryOn: ws,
        framing: Ks,
        turnable: ls,
        onDrawn: Fs
      } = ss;
      const vs = (0, Ts.useRef)(null),
        Us = (0, Ts.useRef)(0),
        as = (0, Ts.useRef)(null),
        Bs = (0, Ts.useMemo)((() => {
          var ss;
          return {
            name: Qs,
            ranks: [Vs.d.rank],
            nameColour: null !== (ss = fs.nameColour) && void 0 !== ss ? ss : PF.b
          }
        }), [Qs, fs.nameColour]),
        Os = ss => {
          var Qs;
          (null === (Qs = as.current) || void 0 === Qs ? void 0 : Qs.pointerId) === ss.pointerId && (as.current = null)
        },
        As = ls ? {
          onPointerDown: ss => {
            0 === ss.button && (as.current = {
              pointerId: ss.pointerId,
              x: ss.clientX
            }, ss.currentTarget.setPointerCapture(ss.pointerId))
          },
          onPointerMove: ss => {
            var Qs;
            const fs = as.current;
            (null === fs || void 0 === fs ? void 0 : fs.pointerId) === ss.pointerId && (Us.current -= (ss.clientX - fs.x) * vv.d, fs.x = ss.clientX, null === (Qs = vs.current) || void 0 === Qs || Qs.turnCamera(Us.current))
          },
          onPointerUp: Os,
          onPointerCancel: Os
        } : {};
      return (0, Hs.jsx)("div", {
        className: Ds()("HyperRankStageLive", {
          HyperRankStageTurnable: ls
        }),
        ...As,
        children: (0, Hs.jsx)(Ts.Suspense, {
          fallback: null,
          children: (0, Hs.jsx)(Hv.b, {
            ref: vs,
            owner: "storeRank",
            framing: Ks,
            forcedCosmetics: ws,
            nametag: Bs,
            onReady: () => {
              var ss;
              null === (ss = vs.current) || void 0 === ss || ss.setAllCosmetics(fs)
            },
            onDrawn: Fs
          })
        })
      })
    }
    var Av = fs(35777);
    const Mv = ["snowmanSet", "skis", "reindeerPet"];

    function yv() {
      const ss = (0, Av.h)(Date.now()),
        Qs = {};
      let fs = 0;
      for (const ws of ss.tiers) {
        const ss = ws.hyper;
        var Ts;
        if ("cosmetic" === (null === ss || void 0 === ss ? void 0 : ss.kind) && Mv.includes(ss.id)) Object.assign(Qs, null === (Ts = (0, Fv.o)(ss)) || void 0 === Ts ? void 0 : Ts.cosmetics), fs++
      }
      return fs < Mv.length && console.warn(`Hyper Rank's page wears ${fs} of its ${Mv.length} rewards: ${ss.seasonId} lacks the others`), {
        ...Qs,
        cape: Vs.d.cape
      }
    }

    function ev(ss) {
      let {
        wearer: Qs
      } = ss;
      const fs = (0, Ts.useMemo)(yv, []);
      return (0, Hs.jsx)(Bv, {
        className: "HyperRankShowcase",
        wearer: Qs,
        active: !0,
        tryOn: fs,
        framing: "showcase",
        glow: !1,
        turnable: !0
      })
    }
    var nv = fs(3121);
    const Nv = fs.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function cv() {
      (0, nv.h)(Nv, {
        lowPriority: !1
      })
    }

    function Gv() {
      const {
        t: ss
      } = (0, Ks.D)(), [Qs, fs] = (0, Ts.useState)("starting"), ws = (0, Ts.useRef)(null), Ds = (0, af.b)(), Fs = (0, Ts.useRef)(null), Us = (0, Ts.useCallback)((() => {
        const ss = ws.current;
        null !== ss.error && ss.load();
        const Qs = ss.play();
        Fs.current = Qs, Qs.catch((ss => {
          (0, Kv.b)("Failed to play Super Rank video", ss), Ds.current && Fs.current === Qs && fs("failed")
        }))
      }), [Ds]);
      return (0, Ts.useEffect)((() => {
        const ss = ws.current;
        let Qs;

        function fs() {
          clearTimeout(Qs), Qs = setTimeout(Us, 3e3)
        }
        return Us(), ss.addEventListener("ended", fs), () => {
          clearTimeout(Qs), ss.removeEventListener("ended", fs)
        }
      }), [Us]), (0, Hs.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Hs.jsx)("video", {
          ref: ws,
          src: `${IQ.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Nv,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Qs,
          onPlaying: () => {
            fs("playing")
          },
          onError: () => {
            fs("failed")
          }
        }), ("failed" === Qs || "loading" === Qs) && (0, Hs.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Hs.jsx)(vs.h, {
            ariaLabel: ss("general:play"),
            loading: "loading" === Qs,
            onClick: () => {
              fs("loading"), Us()
            },
            touchPressOn: "pointerup",
            children: (0, Hs.jsx)(ls.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function jv(ss) {
      let {
        tierId: Qs,
        wearer: fs,
        onBack: Ts,
        cta: ws,
        recipient: ls,
        afterCta: Fs
      } = ss;
      const {
        t: Us
      } = (0, Ks.D)(), as = "hyper" === (0, Es.q)(Qs).look;
      return (0, Hs.jsxs)("div", {
        className: Ds()("StoreSuperRankDetail", {
          StoreHyperRankDetail: as
        }),
        children: [(0, Hs.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Hs.jsx)(vs.e, {
            className: "StoreDetailBackButton",
            onClick: Ts,
            padBack: !0,
            children: Us("general:back")
          }), (0, Hs.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Hs.jsx)(Es.k, {
              tierId: Qs
            })
          }), ls]
        }), (0, Hs.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [as && (0, Hs.jsx)(ev, {
            wearer: fs
          }), !as && (0, Hs.jsx)(Gv, {}), (0, Hs.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [as && (0, Hs.jsx)(Av.e, {}), !as && (0, Hs.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Hs.jsx)(lv.d, {
                tierId: Qs
              })
            }), (0, Hs.jsxs)("div", {
              className: "StoreTileActions",
              children: [ws, Fs]
            })]
          })]
        })]
      })
    }
    var Cv = fs(35787);

    function kv() {
      const {
        t: ss
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Hs.jsxs)("li", {
          children: [(0, Hs.jsx)(ls.e, {
            name: "check"
          }), (0, Hs.jsx)(wv.e, {
            text: ss("store:colourfulNames")
          })]
        }), (0, Hs.jsxs)("li", {
          children: [(0, Hs.jsx)(ls.e, {
            name: "check"
          }), ss("store:perkCapes")]
        }), (0, Hs.jsxs)("li", {
          children: [(0, Hs.jsx)(ls.e, {
            name: "check"
          }), ss("store:perkNoAdverts")]
        }), (0, Hs.jsxs)("li", {
          children: [(0, Hs.jsx)(ls.e, {
            name: "check"
          }), ss("store:perkFriends", {
            count: (0, cQ.b)(["super"])
          })]
        })]
      })
    }

    function hv(ss, Qs) {
      return 1 === Qs ? ss("store:oneDayLeft") : ss("store:daysLeft", {
        days: Qs
      })
    }

    function Zv(ss) {
      let {
        daysLeft: Qs,
        totalDays: fs,
        urgent: Ts
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)(), ls = fs > 0 ? Math.min(1, Math.max(.03, Qs / fs)) : 1;
      return (0, Hs.jsxs)("div", {
        className: Ds()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Ts
        }),
        children: [(0, Hs.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: hv(ws, Qs)
        }), (0, Hs.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Hs.jsx)("i", {
            style: {
              width: 100 * ls + "%"
            }
          })
        })]
      })
    }

    function Lv(ss) {
      var Qs;
      let {
        state: fs,
        urgent: ws,
        daysLeft: ls,
        totalDays: Fs,
        recipientHasSuperRank: vs,
        busy: Us,
        highlight: as,
        onOpen: Bs,
        onAct: Os,
        onNeedRecipient: Ms,
        onLogin: ys,
        wearer: ns,
        live: Ns,
        onWake: cs
      } = ss;
      const {
        t: Gs
      } = (0, Ks.D)(), {
        userContext: Cs
      } = (0, As.e)(), ks = Date.now(), hs = (0, Es.v)(ks), Zs = "hyper" === hs.look, Ls = Zs ? void 0 : cv, ds = (0, wv.k)(fs), ts = (0, Es.w)(ks), {
        days: rs
      } = ts.product, us = Gs("store:recipientHasSuperRank", {
        giftDays: rs
      }), Is = null === (Qs = nQ("subscribed" === fs)) || void 0 === Qs ? void 0 : Qs.text, ps = ds ? null : (0, Es.u)(Cs.superRankInfo, ks), xs = Zs && !ds && "subscribed" !== fs && "pending" !== fs && (0, bs.subscriptionsSold)() && !(0, es.isMobileApp)(), [qs, ms] = (0, Ts.useState)(!0);
      return (0, Hs.jsxs)("div", {
        className: Ds()("StoreTile StoreSuperRankTile", {
          StoreTileGift: ds,
          StoreSuperRankTileUrgent: "recharge" === fs && ws,
          StoreSuperRankTileWithChip: vs,
          StoreSuperRankTileGiftReady: "gift" === fs,
          StoreHyperRankTile: Zs
        }),
        ...(0, wv.j)(Gs(hs.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Ls,
        onFocus: Ls,
        onPointerMove: ss => {
          !Zs || Ns || "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || cs()
        },
        onClick: Bs,
        children: [Zs && (0, Hs.jsx)(Bv, {
          className: "StoreHyperRankTileStage",
          wearer: ns,
          active: Ns
        }), !Zs && (0, Hs.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${hs.artUrl})`
          }
        }), ds && (0, Hs.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Hs.jsxs)("div", {
          className: "StoreTileContent",
          children: [vs && (0, Hs.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: us,
            children: us
          }), (0, Hs.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Hs.jsx)(Es.k, {
              tierId: (0, zs.j)(ks).id
            })
          }), ds && (0, Hs.jsx)("div", {
            className: "StoreTilePitch",
            children: Gs("store:giftPitch", {
              days: rs
            })
          }), Zs && ("buy" === fs || "login" === fs) && null === ps && (0, Hs.jsx)("div", {
            className: "StoreTilePitch",
            children: Gs("store:hyperHook")
          }), "recharge" === fs && (0, Hs.jsx)(Zv, {
            daysLeft: ls,
            totalDays: Fs,
            urgent: ws
          }), Is && (0, Hs.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Hs.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Is
            })
          }), null !== ps && (0, Hs.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Hs.jsx)(gs, {
              className: "StoreSuperRankDaysLeft",
              until: ps
            })
          }), Zs && (0, Hs.jsx)(Av.f, {}), !Zs && (0, Hs.jsx)(kv, {}), (0, Hs.jsxs)("div", {
            className: "StoreTileActions",
            children: [xs && (0, Hs.jsx)(Cv.c, {
              onOfferedChange: ms
            }), (0, Dv.d)(ts.product.tierId, ks) && (0, Hs.jsx)(wv.f, {
              state: fs,
              item: "superRank",
              price: ts.price,
              busy: Us,
              highlight: as,
              secondary: xs && qs,
              onAct: Os,
              onNeedRecipient: Ms,
              onLogin: ys
            }), "needsRecipient" === fs && (0, Hs.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: Gs("store:pickRecipientFirst")
            }), "recharge" === fs && ws && (0, Hs.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === ls ? Gs("store:endsInOneDay") : Gs("store:endsInDays", {
                days: ls
              })
            })]
          })]
        })]
      })
    }
    var dv = fs(1707),
      tv = fs(1611),
      Jv = fs(5116);

    function rv() {
      return (0, Hs.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var uv = fs(1519),
      Iv = fs(1721),
      pv = fs(35793);

    function xv(ss) {
      let {
        character: Qs,
        drawn: fs,
        onDrawn: ws
      } = ss;
      const Ks = (0, Ts.useRef)(null),
        ls = (0, pv.e)(Qs);
      return (0, Hs.jsx)("div", {
        className: Ds()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: fs
        }),
        children: (0, Hs.jsx)(Ts.Suspense, {
          fallback: null,
          children: (0, Hs.jsx)(Hv.b, {
            ref: Ks,
            framing: "store",
            turntableFromYaw: fs ? ls.yaw : null,
            onReady: () => {
              var ss, fs;
              null === (ss = Ks.current) || void 0 === ss || ss.setOrbit(ls), null === (fs = Ks.current) || void 0 === fs || fs.setAllCosmetics(Iv.e[Qs].cosmetics)
            },
            onDrawn: ws
          })
        })
      })
    }
    var qv = fs(4514),
      mv = fs(4468),
      iv = fs(4475);
    const Vv = {
        common: "StoreCharacterCardCommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      Ev = new Set(["wildSpirits"]);

    function zv(ss) {
      var Qs;
      let {
        tile: fs,
        design: ws,
        canGoLive: Fs,
        live: vs,
        busy: Us,
        highlight: as,
        onLiveStart: Bs,
        onLiveEnd: Os,
        onOpen: As,
        onAct: Ms,
        onNeedRecipient: ys,
        onLogin: es
      } = ss;
      const {
        t: ns
      } = (0, Ks.D)(), {
        pack: Ns,
        state: cs
      } = fs, Gs = LF.b[Ns], Cs = (0, LF.f)(Ns), ks = (0, RF.h)(Ns), hs = pF.l[ks], Zs = Ev.has(ks), {
        tier: Ls
      } = Gs, ds = (0, iv.h)(Ns), ts = "legendary" === Ls || "mythic" === Ls, rs = (0, Ts.useRef)(null);
      (0, uv.e)(rs, "epic" === Ls || ts || Zs);
      const [us, ps] = (0, Ts.useState)(!1);
      return !vs && us && ps(!1), (0, Hs.jsxs)("div", {
        ref: rs,
        className: Ds()("StoreCharacterCard", `StoreCharacterCard${ws}`, Vv[Ls], {
          StoreCharacterCardOwned: "owned" === cs || "recipientOwns" === cs,
          StoreCharacterCardGift: (0, wv.k)(cs),
          StoreCharacterCardItem: void 0 === Cs
        }),
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || !Fs || vs || void 0 === Cs || Bs()
        },
        onPointerLeave: Os,
        children: [(0, Hs.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: hs && (0, Hs.jsx)(hs, {
            simple: !0
          })
        }), ts && (0, Hs.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Hs.jsxs)(Is.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, dv.e)({
            kind: "pack",
            pack: Ns
          }, Date.now()),
          "data-store-item": Ns,
          onClick: ss => {
            (0, tv.e)(ss) && (ss.preventDefault(), As())
          },
          children: [(0, Hs.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Hs.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Hs.jsx)("div", {
              className: Ds()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: us
              }),
              style: {
                backgroundImage: `url(${(0,RF.p)(Ns)})`
              }
            }), vs && void 0 !== Cs && (0, Hs.jsx)(xv, {
              character: Cs,
              drawn: us,
              onDrawn: () => {
                ps(!0)
              }
            })]
          }), (0, Hs.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Qs = Gs.displayName) && void 0 !== Qs ? Qs : Ns
          }), (0, Hs.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Hs.jsx)(qv.b, {
              tier: Ls
            }), ds && (0, Hs.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Hs.jsx)(ls.e, {
                name: "film"
              }), ns("packPerks:badgeAnimated")]
            })]
          })]
        }), (0, Hs.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Zs && (0, Hs.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Hs.jsx)(rv, {})
        }), (0, Hs.jsx)(mv.b, {
          pack: Ns,
          iconOnly: !0,
          className: Ds()({
            PackAnimatedBadgeBelowOwned: "owned" === cs
          })
        }), "owned" === cs && (0, Hs.jsx)("span", {
          className: "StoreCharacterOwned",
          title: ns("general:owned"),
          "aria-label": ns("general:owned"),
          children: (0, Hs.jsx)(ls.e, {
            name: "check"
          })
        }), (0, Hs.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Hs.jsx)(wv.f, {
            state: cs,
            item: Ns,
            price: (0, dF.e)(Ns),
            busy: Us,
            highlight: as,
            onAct: Ms,
            onNeedRecipient: ys,
            onLogin: es
          })
        })]
      })
    }

    function Yv(ss) {
      let {
        tiles: Qs,
        busy: fs,
        highlightItem: ws,
        onOpen: Ds,
        onAct: Ks,
        onNeedRecipient: ls,
        onLogin: Fs,
        livePack: vs,
        setLivePack: Us
      } = ss;
      const as = (0, Jv.p)("storeCharacterCardFoil"),
        Bs = (0, Jv.p)("storeCharacterCardSpotlight"),
        Os = as ? "Foil" : Bs ? "Spotlight" : "Showcase",
        [As] = (0, Ts.useState)(WF.f);
      return (0, Hs.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Qs.map((ss => (0, Hs.jsx)(zv, {
          tile: ss,
          design: Os,
          canGoLive: !As,
          live: vs === ss.pack,
          busy: fs,
          highlight: ws === ss.pack,
          onLiveStart: () => {
            Us(ss.pack)
          },
          onLiveEnd: () => {
            Us((Qs => Qs === ss.pack ? null : Qs))
          },
          onOpen: () => {
            Ds(ss.pack)
          },
          onAct: () => {
            Ks(ss.pack)
          },
          onNeedRecipient: ls,
          onLogin: () => {
            Fs(ss.pack)
          }
        }, ss.pack)))
      })
    }
    var gv = fs(35801);

    function bv(ss) {
      let {
        title: Qs
      } = ss;
      return (0, Hs.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Hs.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Qs
        })
      })
    }

    function Wv(ss) {
      let {
        mountAtOnce: Qs,
        children: fs
      } = ss;
      const ws = (0, Ts.useRef)(null),
        [Ds, Ks] = (0, Ts.useState)(Qs),
        ls = (0, gv.d)();
      return (0, Ts.useLayoutEffect)((() => {
        const ss = ws.current;
        ss && ss.getBoundingClientRect().top < ss.parentElement.getBoundingClientRect().bottom && Ks(!0)
      }), []), Ds || ls ? (0, Hs.jsx)(Hs.Fragment, {
        children: fs
      }) : (0, Hs.jsx)("div", {
        ref: ws
      })
    }

    function Xv(ss) {
      let {
        layout: Qs,
        mountAtOnce: fs,
        bundleGift: ws,
        superRankTotalDays: Ds,
        busy: ls,
        highlightItem: Fs,
        onOpen: vs,
        onAct: Us,
        onNeedRecipient: as,
        onLogin: Bs,
        dailyDropTile: Os,
        dealBanner: As,
        rankWearer: Ms
      } = ss;
      const {
        t: ys
      } = (0, Ks.D)(), es = Qs.packs.filter((ss => void 0 === (0, LF.f)(ss.pack) && !(0, LF.k)(ss.pack))), ns = Qs.packs.filter((ss => void 0 !== (0, LF.f)(ss.pack))), Ns = Qs.packs.filter((ss => (0, LF.k)(ss.pack))), [cs, Gs] = (0, Ts.useState)(null), [Cs, ks] = (0, Ts.useState)(!1), {
        gameState: Zs
      } = (0, hs.o)(["gameState"]), Ls = null === cs && (Cs || "inGame" === Zs);
      return (0, Hs.jsxs)(Hs.Fragment, {
        children: [(0, Hs.jsx)(OQ.d, {
          className: "StoreSuperGems",
          gift: ws,
          highlightSku: Fs,
          leadingTile: Os,
          afterLeadingTile: As
        }), null !== Qs.superRank && (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)(bv, {
            title: ys("store:rank")
          }), (0, Hs.jsx)(Lv, {
            state: Qs.superRank.state,
            urgent: Qs.superRank.urgent,
            daysLeft: Qs.superRankDaysLeft,
            totalDays: Ds,
            recipientHasSuperRank: Qs.recipientHasSuperRank,
            wearer: Ms,
            live: Ls,
            onWake: () => {
              ks(!0)
            },
            busy: ls,
            highlight: "superRank" === Fs,
            onOpen: () => {
              vs("superRank")
            },
            onAct: () => {
              Us("superRank")
            },
            onNeedRecipient: as,
            onLogin: () => {
              Bs("superRank")
            }
          })]
        }), (0, Hs.jsxs)(Wv, {
          mountAtOnce: fs,
          children: [(0, Hs.jsx)(bv, {
            title: ys("store:bundles")
          }), (0, Hs.jsx)("div", {
            className: "StorePackGrid",
            children: es.map((ss => (0, Hs.jsx)(wv.c, {
              pack: ss.pack,
              state: ss.state,
              busy: ls,
              onOpen: () => {
                vs(ss.pack)
              },
              onAct: () => {
                Us(ss.pack)
              },
              onNeedRecipient: as,
              onLogin: () => {
                Bs(ss.pack)
              }
            }, ss.pack)))
          }), (0, Hs.jsxs)(Wv, {
            mountAtOnce: fs,
            children: [(0, Hs.jsx)(bv, {
              title: ys("store:characters")
            }), (0, Hs.jsx)(Yv, {
              tiles: ns,
              busy: ls,
              highlightItem: Fs,
              onOpen: vs,
              onAct: Us,
              onNeedRecipient: as,
              onLogin: Bs,
              livePack: cs,
              setLivePack: Gs
            }), Ns.length > 0 && (0, Hs.jsxs)(Hs.Fragment, {
              children: [(0, Hs.jsx)(bv, {
                title: ys("store:premiumItems")
              }), (0, Hs.jsx)(Yv, {
                tiles: Ns,
                busy: ls,
                highlightItem: Fs,
                onOpen: vs,
                onAct: Us,
                onNeedRecipient: as,
                onLogin: Bs,
                livePack: cs,
                setLivePack: Gs
              })]
            })]
          })]
        })]
      })
    }

    function Rv(ss) {
      let {
        giftName: Qs,
        onChooseRecipient: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return Qs ? (0, Hs.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Ts("store:giftFor", {
          name: Qs
        }),
        children: [mF.d, " ", Ts("store:giftFor", {
          name: Qs
        })]
      }) : (0, Hs.jsxs)("div", {
        ...(0, vs.X)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: fs,
        children: [mF.d, " ", Ts("store:chooseRecipient")]
      })
    }

    function Pv(ss) {
      return (0, zs.b)(Date.now()) ? (0, Hs.jsx)(Sv, {
        ...ss
      }) : (0, Hs.jsx)(ov, {
        ...ss
      })
    }

    function ov(ss) {
      let {
        state: Qs,
        wearer: fs,
        mode: Ts,
        giftName: ws,
        busy: Ds,
        highlight: ls,
        purchaseError: Fs,
        onBack: vs,
        onChooseRecipient: Us,
        onAct: as,
        onLogin: Bs
      } = ss;
      const {
        t: Os
      } = (0, Ks.D)(), As = nQ("gift" !== Ts);
      return (0, Hs.jsx)(jv, {
        tierId: Vs.q.id,
        wearer: fs,
        onBack: vs,
        recipient: "gift" === Ts && (0, Hs.jsx)(Rv, {
          giftName: ws,
          onChooseRecipient: Us
        }),
        cta: (0, Hs.jsx)(wv.f, {
          state: Qs,
          item: "superRank",
          price: (0, Es.w)(Date.now()).price,
          busy: Ds,
          highlight: ls,
          onAct: as,
          onNeedRecipient: Us,
          onLogin: Bs
        }),
        afterCta: (0, Hs.jsxs)(Hs.Fragment, {
          children: [As && (0, Hs.jsx)("span", {
            className: "StoreTileNote",
            children: As.text
          }), (null === As || void 0 === As ? void 0 : As.manageUrl) && (0, Hs.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: As.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: Os("payments:manageSubscription")
          }), Fs && (0, Hs.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Os(Fs)
          })]
        })
      })
    }

    function Sv(ss) {
      let {
        state: Qs,
        daysLeft: fs,
        wearer: ws,
        mode: Ds,
        giftName: ls,
        busy: Fs,
        highlight: vs,
        purchaseError: Us,
        onBack: as,
        onChooseRecipient: Bs,
        onAct: Os,
        onLogin: Ms
      } = ss;
      const {
        t: ys
      } = (0, Ks.D)(), {
        userContext: es
      } = (0, As.e)(), ns = Date.now(), Ns = "gift" !== Ds, cs = Ns && "subscribed" === Qs, Gs = Ns ? (0, Es.u)(es.superRankInfo, ns) : null, Cs = Ns && !cs && "pending" !== Qs && (0, bs.subscriptionsSold)(), [ks, hs] = (0, Ts.useState)(!0);
      return (0, Hs.jsx)(jv, {
        tierId: Vs.d.id,
        wearer: ws,
        onBack: as,
        recipient: !Ns && (0, Hs.jsx)(Rv, {
          giftName: ls,
          onChooseRecipient: Bs
        }),
        cta: (0, Hs.jsxs)(Hs.Fragment, {
          children: [null !== Gs && (0, Hs.jsx)(gs, {
            className: "StoreTileNote StoreDetailNote",
            until: Gs
          }), "recharge" === Qs && fs > 0 && (0, Hs.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: hv(ys, fs)
          }), Cs && (0, Hs.jsx)(Cv.c, {
            onOfferedChange: hs
          }), Ns && (0, Hs.jsx)(MQ, {
            showing: !0
          }), !cs && (0, Dv.d)(Vs.d.id, ns) && (0, Hs.jsx)(wv.f, {
            state: Qs,
            item: "superRank",
            price: (0, Es.w)(ns).price,
            busy: Fs,
            highlight: vs,
            secondary: Cs && ks,
            onAct: Os,
            onNeedRecipient: Bs,
            onLogin: Ms
          })]
        }),
        afterCta: Us && (0, Hs.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ys(Us)
        })
      })
    }

    function sU() {}

    function QU() {
      const {
        userContext: ss
      } = (0, As.e)();
      return "true" === new URLSearchParams(window.location.search).get("tempSubscription") && ss.playerHasRank("developer") ? (0, Hs.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, Hs.jsx)(Cv.c, {
          onOfferedChange: sU
        })
      }) : null
    }
    var fU = fs(3739);

    function TU(ss) {
      let {
        state: Qs,
        view: fs,
        claiming: ws,
        onOpen: ls
      } = ss;
      const {
        t: Us
      } = (0, Ks.D)(), as = (0, Ts.useRef)(null), Bs = "ready" === fs.kind;
      return (0, uv.e)(as, Bs), (0, Hs.jsxs)("div", {
        ref: as,
        className: Ds()("DailyDropTile", {
          DailyDropTileReady: Bs
        }),
        children: [Bs && (0, Hs.jsx)(Fs.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Hs.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Us("dailyDrop:name")
        }), (0, Hs.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Hs.jsx)(fU.b, {
            className: "DailyDropTileBlock"
          }), (0, Hs.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Hs.jsx)("span", {
              children: Us("dailyDrop:basicItems")
            }), " ", (0, Hs.jsx)("span", {
              children: Us("dailyDrop:collected", {
                count: Qs.collected.length,
                total: Qs.total
              })
            })]
          })]
        }), "ready" === fs.kind && (0, Hs.jsx)(vs.o, {
          className: "DailyDropTileOpen",
          onClick: ls,
          loading: ws,
          children: Us("dailyDrop:open")
        }), "waiting" === fs.kind && (0, Hs.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Us("dailyDrop:nextIn", {
            count: fs.hours
          })
        })]
      })
    }
    var wU = fs(3174);
    const DU = Math.PI / 180;

    function KU(ss) {
      return ss / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function lU(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Ts = (ss / (2 * Math.PI / fs) % fs + fs) % fs;
      let ws = null,
        Ds = 1 / 0;
      for (let Ks = 0; Ks < fs; Ks++) {
        if (!Qs[Ks]) continue;
        const ss = Math.abs(Ks - Ts),
          ls = Math.min(ss, fs - ss);
        ls < Ds && (ws = Ks, Ds = ls)
      }
      return ws
    }

    function FU(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Ts = lU(ss, Qs, fs);
      if (null === Ts) return ss;
      const ws = KU(Ts, fs) - ss;
      return ss + ws - 2 * Math.PI * Math.round(ws / (2 * Math.PI))
    }
    const vU = 32;

    function UU(ss) {
      if (0 === ss.width || 0 === ss.height) return !0;
      const Qs = document.createElement("canvas");
      Qs.width = vU, Qs.height = vU;
      const fs = Qs.getContext("2d", {
        willReadFrequently: !0
      });
      if (!fs) return !0;
      fs.drawImage(ss, 0, 0, vU, vU);
      const {
        data: Ts
      } = fs.getImageData(0, 0, vU, vU);
      for (let ws = 3; ws < Ts.length; ws += 4)
        if (Ts[ws] > 0) return !1;
      return !0
    }

    function HU(ss) {
      ss.width = 0, ss.height = 0
    }

    function aU() {
      return "hidden" === document.visibilityState
    }
    async function BU(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (aU() ? new Promise((ss => {
          const Qs = () => {
            aU() || (document.removeEventListener("visibilitychange", Qs), ss())
          };
          document.addEventListener("visibilitychange", Qs)
        })) : Promise.resolve());
        const fs = Math.min(Qs(), 1e3);
        if (fs <= 0) return null;
        const Ts = await ss.captureFrame(fs);
        if (null !== Ts || !aU()) return null !== Ts && UU(Ts) ? (HU(Ts), null) : Ts
      }
    }
    async function OU(ss, Qs) {
      const fs = performance.now();
      let Ts = 0,
        ws = aU() ? fs : null;
      const Ds = () => {
          aU() ? ws ??= performance.now() : null !== ws && (Ts += performance.now() - ws, ws = null)
        },
        Ks = () => {
          const ss = performance.now();
          return 3e3 - (ss - fs - Ts - (null === ws ? 0 : ss - ws))
        };
      document.addEventListener("visibilitychange", Ds);
      try {
        let fs = await BU(ss);
        for (; null === fs && Qs() && Ks() > 0;) fs = await BU(ss, Ks);
        return fs
      } finally {
        document.removeEventListener("visibilitychange", Ds)
      }
    }

    function AU(ss) {
      let {
        cosmetics: Qs
      } = ss;
      return (0, Hs.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Hs.jsx)(oF.c, {
          cosmetics: Qs
        })
      })
    }

    function MU(ss) {
      let {
        worn: Qs,
        IQ: fs,
        pQ: ws,
        prompting: Fs,
        className: vs
      } = ss;
      const {
        t: Us
      } = (0, Ks.D)(), as = (0, Ts.useRef)(null), [Bs, Os] = (0, Ts.useState)(null), [As, Ms] = (0, Ts.useState)(!1), [ys, es] = (0, Ts.useState)(!1), ns = (0, Ts.useRef)([]), Ns = (0, Ts.useRef)(null), cs = (0, Ts.useRef)(0), Gs = (0, Ts.useRef)(null), ks = (0, Ts.useRef)(!0), hs = (0, Ts.useCallback)((() => {
        const ss = Ns.current,
          Qs = ns.current,
          fs = lU(cs.current, Qs),
          Ts = null === fs ? null : Qs[fs],
          ws = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
        ss && Ts && ws && (ss.width === Ts.width && ss.height === Ts.height || (ss.width = Ts.width, ss.height = Ts.height), ws.clearRect(0, 0, ss.width, ss.height), ws.drawImage(Ts, 0, 0))
      }), []);
      async function Zs(ss, Qs) {
        const fs = performance.now(),
          Ts = () => as.current === ss;
        let ws = 0;
        for (const Ds of function() {
            let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Qs = [],
              fs = new Set;
            for (let Ts = ss / 2; Ts >= 1 && Number.isInteger(Ts); Ts /= 2)
              for (let ws = 0; ws < ss; ws += Ts) fs.has(ws) || (fs.add(ws), Qs.push(ws));
            for (let Ts = 0; Ts < ss; Ts++) fs.has(Ts) || Qs.push(Ts);
            return Qs
          }()) {
          if (!Ts()) break;
          ss.turnCamera(KU(Ds));
          const fs = 0 === Ds ? await OU(Qs, Ts) : await BU(Qs);
          if (!Ts()) {
            null !== fs && HU(fs);
            break
          }
          if (null !== fs) ns.current[Ds] = fs, ws++, 0 === Ds && Os("stills");
          else if (0 === Ds) break
        }
        ws > 0 && console.info(`Lucky Skin Block's Before: ${ws} stills in ${Math.round(performance.now()-fs)} ms`)
      }

      function Ls(ss) {
        var Qs, fs;
        (null === (Qs = Gs.current) || void 0 === Qs ? void 0 : Qs.pointerId) === ss.pointerId && (Gs.current = null, ks.current || (cs.current = FU(cs.current, ns.current), hs(), null === (fs = as.current) || void 0 === fs || fs.turnCamera(cs.current)))
      }(0, Ts.useEffect)((() => {
        "stills" === Bs && hs()
      }), [Bs, hs]), (0, Ts.useEffect)((() => () => {
        for (const ss of ns.current) ss && HU(ss);
        ns.current = []
      }), []);
      const ds = Fs && !ys,
        ts = ds ? {
          onPointerDown: ss => {
            null === Gs.current && (ss.currentTarget.setPointerCapture(ss.pointerId), Gs.current = {
              pointerId: ss.pointerId,
              startX: ss.clientX,
              startTurn: cs.current
            })
          },
          onPointerMove: ss => {
            const Qs = Gs.current;
            var fs;
            null !== Qs && Qs.pointerId === ss.pointerId && (cs.current = Qs.startTurn - (ss.clientX - Qs.startX) * DU, hs(), ks.current || null === (fs = as.current) || void 0 === fs || fs.turnCamera(cs.current))
          },
          onPointerUp: Ls,
          onPointerCancel: Ls
        } : {};
      return (0, Hs.jsxs)("div", {
        className: Ds()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: ds
        }, vs),
        children: [(0, Hs.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Hs.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...ts,
            children: ["stills" === Bs && (0, Hs.jsx)("canvas", {
              ref: Ns,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Bs && (0, Hs.jsx)(AU, {
              cosmetics: Qs
            }), null === Bs && (0, Hs.jsx)(Cs.c, {})]
          }), (0, Hs.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Us("dailyDrop:before")
          })]
        }), (0, Hs.jsx)(ls.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Hs.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Hs.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Hs.jsx)("div", {
              className: Ds()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: As
              }),
              children: (0, Hs.jsx)(Ts.Suspense, {
                fallback: null,
                children: (0, Hs.jsx)(Hv.b, {
                  onNoWebGl: () => {
                    Os("head"), es(!0)
                  },
                  ref: as,
                  onReady: () => {
                    var ss, fs;
                    null === (ss = as.current) || void 0 === ss || ss.resetCamera(), null === (fs = as.current) || void 0 === fs || fs.setAllCosmetics(Qs)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const ss = as.current;
                        if (!ss) return;
                        const Qs = ss.getDevTools();
                        try {
                          Qs && await Zs(ss, Qs)
                        } catch (Ds) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Ds)
                        } finally {
                          ks.current = !1
                        }
                        if (as.current !== ss) return;
                        ns.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Af.q)("daily_drop.before_head", "no_front_still"), Os("head")), null === Gs.current && (cs.current = FU(cs.current, ns.current)), ss.turnCamera(cs.current), hs(), ss.updateCosmetic(fs, ws);
                        const Ts = new Promise((ss => {
                          setTimeout(ss, 1e4)
                        }));
                        await Promise.race([ss.ensureReadyForCapture(fs), Ts]).catch((ss => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ss)
                        })), as.current === ss && Ms(!0)
                      }()
                    }))
                  }
                })
              })
            }), ys && (uK.H.includes(fs) ? (0, Hs.jsx)(AU, {
              cosmetics: {
                ...Qs,
                [fs]: ws
              }
            }) : (0, Hs.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,wU.p)(fs,ws).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !As && !ys && (0, Hs.jsx)(Cs.c, {}), (0, Hs.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...ts
            })]
          }), (0, Hs.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Us("dailyDrop:after")
          })]
        })]
      })
    }
    const yU = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      eU = {
        opening: 900,
        shrinking: 700
      };

    function nU(ss) {
      let {
        drop: Qs,
        onClose: fs
      } = ss;
      const {
        t: ws
      } = (0, Ks.D)(), {
        userContext: Fs
      } = (0, As.e)(), {
        state: Us,
        view: as
      } = (0, Af.t)(), [Bs, Os] = (0, Ts.useState)("closed"), [Ms] = (0, Ts.useState)((() => ({
        ...Fs.getPlayerCosmetics()
      }))), [ys] = (0, Ts.useState)((() => (0, Af.k)(Qs, Ms))), [es, ns] = (0, Ts.useState)(!1), [Ns, cs] = (0, Ts.useState)(!1), [Gs] = (0, Ts.useState)((() => null === Us ? Promise.resolve(null) : Nf(Us))), [Cs, ks] = (0, Ts.useState)(null), Zs = (0, af.b)(), {
        gameState: Ls
      } = (0, hs.o)(["gameState"]);
      async function ds() {
        const ss = await Gs;
        Zs.current && (null === ss ? (fs(), async function(ss) {
          let Qs = null;
          try {
            const fs = await nf();
            null === ss || ss.remindersOn || null !== ef.k.getItem(fs) || (Qs = fs)
          } catch (Ts) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Ts)
          }
          if (null === Qs) return void await (0, Mf.n)("dailyDrop");
          const fs = Qs;
          await (0, Mf.n)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              ef.k.setItem(fs, !0), jf(null)
            }
          })
        }(Us)) : ((0, Mf.h)(), ks(ss), Os("remind")))
      }

      function ts(ss) {
        null !== Cs && function(ss, Qs) {
          ef.k.setItem(ss.askedKey, !0), (0, Hf.i)(), (0, Af.q)("daily_drop.remind", Qs ? "yes" : "no"), Qs && jf(ss.requester)
        }(Cs, ss), fs()
      }(0, Ts.useEffect)((() => {
        (0, Af.q)("daily_drop.reveal_step", Bs)
      }), [Bs]), (0, Ts.useEffect)((() => {
        const ss = eU[Bs];
        if (void 0 === ss) return;
        const Qs = setTimeout((() => {
          Os(yU[Bs])
        }), ss);
        return () => {
          clearTimeout(Qs)
        }
      }), [Bs]);
      const rs = ws(`dailyDrop:kind_${ys.IQ}`),
        us = Us && ws("dailyDrop:collected", {
          count: Us.collected.length,
          total: Us.total
        }),
        Is = "revealed" === Bs || "shrinking" === Bs,
        ps = "equip" !== Bs && "remind" !== Bs;
      return (0, Hs.jsx)(DK.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === Bs ? () => {
          ts(!1)
        } : fs,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Hs.jsxs)("div", {
          className: Ds()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Bs,
            DailyDropRevealShrinking: "shrinking" === Bs,
            DailyDropRevealFiguresShown: "shrinking" === Bs || "equip" === Bs || "remind" === Bs
          }),
          children: [(0, Hs.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Hs.jsx)(MU, {
              className: "DailyDropRevealStageFigures",
              worn: Ms,
              IQ: ys.IQ,
              pQ: ys.pQ,
              prompting: !ps
            }), ("closed" === Bs || "opening" === Bs) && (0, Hs.jsx)(fU.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === Bs
            }), Is && (0, Hs.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Hs.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,wU.p)(ys.IQ,ys.pQ).previewTex}.png`,
                alt: rs,
                draggable: !1
              })
            })]
          }), ps && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Hs.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Is ? rs : ws("dailyDrop:name")
              }), "closed" === Bs && (0, Hs.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ws("dailyDrop:tapToOpen")
              }), "revealed" === Bs && (0, Hs.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: ws("dailyDrop:tapToContinue")
              })]
            }), (0, Hs.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": ws("closed" === Bs ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Os(yU[Bs])
              }
            })]
          }), "equip" === Bs && (0, Hs.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Hs.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: rs
            }), (0, Hs.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ws("dailyDrop:equipQuestion")
            }), (0, Hs.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Hs.jsx)(vs.h, {
                className: "DailyDropRevealButton",
                disabled: es,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Af.q)("daily_drop.not_now", Qs), ds()
                },
                children: ws("dailyDrop:notNow")
              }), (0, Hs.jsx)(vs.h, {
                className: "DailyDropRevealButton",
                loading: es,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Af.q)("daily_drop.equip", Qs), ns(!0), cs(!1);
                    try {
                      await (0, Af.g)(Fs, ys.IQ, ys.pQ)
                    } catch (ss) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ss), ns(!1), void cs(!0)
                    }
                    await ds()
                  }()
                },
                children: ws("dailyDrop:equip")
              })]
            }), Ns && (0, Hs.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: ws("dailyDrop:equipFailed")
            }), !(0, hs.f)(Ls) && (0, Hs.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: es,
              onClick: () => {
                var ss;
                (0, Af.q)("daily_drop.customise", Qs), ss = ys.IQ, pf.k.oU(oD, ss), hs.d.set({
                  openEverythingMenuName: xQ.p.CUSTOMISATION
                }), fs()
              },
              children: [ws("dailyDrop:customise"), " ", (0, Hs.jsx)(ls.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), us && (0, Hs.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [us, "waiting" === (null === as || void 0 === as ? void 0 : as.kind) && ` \xb7 ${ws("dailyDrop:nextInInline",{count:as.hours})}`]
            })]
          }), "remind" === Bs && (0, Hs.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Hs.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: ws("dailyDrop:remindTitle")
            }), (0, Hs.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ws("dailyDrop:remindSubtitle")
            }), (0, Hs.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Hs.jsx)(vs.h, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  ts(!1)
                },
                children: ws("dailyDrop:remindNo")
              }), (0, Hs.jsx)(vs.o, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  ts(!0)
                },
                children: ws("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function NU(ss, Qs) {
      const {
        t: fs
      } = (0, Ks.D)(), ws = function(ss, Qs) {
        const {
          state: fs,
          view: ws
        } = (0, Af.t)(), [Ds, Ks] = (0, Ts.useState)(!1), [ls, Fs] = (0, Ts.useState)(!1), [vs, Us] = (0, Ts.useState)(null), Hs = (0, Ts.useRef)(null), as = (0, Ts.useRef)(!1), Bs = Qs && "ready" === (null === ws || void 0 === ws ? void 0 : ws.kind);
        (0, Ts.useEffect)((() => {
          ss ? Bs && !as.current && (as.current = !0, (0, Af.q)("daily_drop.shown", "tile")) : as.current = !1
        }), [ss, Bs]), (0, Ts.useEffect)((() => {
          ss || (ys(), Fs(!1))
        }), [ss]);
        const Os = ss && null === vs && !(0, Af.p)(ws);
        (0, Ts.useEffect)((() => {
          Os && hs.d.set({
            openEverythingMenuName: xQ.p.CUSTOMISATION
          })
        }), [Os]);
        const As = (0, Ts.useRef)(!1),
          Ms = (0, Ts.useRef)(ss);

        function ys() {
          null !== Hs.current && (Hs.current = null, Us(null))
        }
        return Ms.current = ss, {
          state: fs,
          view: ws,
          claiming: Ds,
          claimFailed: ls,
          reveal: vs,
          open: async function() {
            if (!As.current) {
              As.current = !0, Ks(!0), Fs(!1);
              try {
                const {
                  state: ss,
                  drop: Qs
                } = await (0, Af.e)();
                if (null === ss || null === Qs) return;
                if (!Ms.current) return;
                (0, Af.q)("daily_drop.open", Qs), Hs.current = {
                  state: ss,
                  drop: Qs
                }, Us(Hs.current)
              } catch (ss) {
                console.error("Failed to claim the Lucky Skin Block", ss), Ms.current && Fs(!0)
              } finally {
                As.current = !1, Ks(!1)
              }
            }
          },
          closeReveal: ys
        }
      }(ss, Qs);
      return {
        shown: (0, Af.p)(ws.view) || null !== ws.reveal,
        tile: ws.state && ws.view && (0, Hs.jsx)(TU, {
          state: ws.state,
          view: ws.view,
          claiming: ws.claiming,
          onOpen: ws.open
        }),
        claimFailed: ws.claimFailed && (0, Hs.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: fs("dailyDrop:claimFailed")
        }),
        reveal: ws.reveal && (0, Hs.jsx)(nU, {
          drop: ws.reveal.drop,
          onClose: ws.closeReveal
        })
      }
    }

    function cU(ss) {
      let {
        show: Qs
      } = ss;
      const fs = NU(Qs, Qs);
      return (0, yQ.t)(Qs && fs.shown, (0, yQ.x)(), (ss => {
        (0, Af.q)("daily_drop.store_only_open", ss)
      })), Qs && fs.shown ? (0, Hs.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [fs.claimFailed, fs.tile && (0, Hs.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: fs.tile
        }), fs.reveal]
      }) : null
    }
    var GU = fs(3749),
      jU = fs(4390),
      CU = fs(35808),
      kU = fs(35813);

    function hU(ss) {
      let {
        view: Qs,
        highlight: fs,
        scrollSignal: ws,
        onScrolledIntoView: Ds
      } = ss;
      const {
        t: ls
      } = (0, Ks.D)(), {
        purchaseUnderWay: Fs,
        notice: vs,
        needsLogin: Us,
        buyPack: as
      } = (0, kU.e)("banner");
      (0, GU.P)(Qs.arm, "banner");
      const Bs = (0, Ts.useRef)(null);
      return (0, Ts.useEffect)((() => {
        var ss;
        ws > 0 && (null === (ss = Bs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }), Ds())
      }), [ws]), (0, Hs.jsxs)("div", {
        ref: Bs,
        className: "NewPlayerDealBanner",
        children: [(0, Hs.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Hs.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: ls("newPlayerDeal:title")
          }), (0, Hs.jsx)(CU.e, {
            endsAt: Qs.endsAt
          })]
        }), (0, Hs.jsx)(CU.h, {
          view: Qs,
          needsLogin: Us,
          busy: Fs,
          highlight: fs,
          onBuy: ss => {
            as(Qs, ss)
          }
        }), (0, Hs.jsx)(jU.j, {
          notice: vs,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    fs(35810);
    var ZU = fs(3458),
      LU = fs(3751);

    function dU(ss) {
      let {
        wallet: Qs,
        close: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Hs.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Hs.jsx)("span", {
            children: Ts("newPlayerDeal:giftable")
          }), (0, Hs.jsx)(ZU.e, {
            amount: (0, rF.c)(Qs)
          }), (0, Hs.jsx)("span", {
            children: Ts("newPlayerDeal:ungiftable")
          }), (0, Hs.jsx)(ZU.e, {
            amount: Qs.ungiftable
          })]
        }), (0, Hs.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Ts("newPlayerDeal:ungiftableWhy")
        }), (0, Hs.jsx)(vs.o, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: fs,
          children: Ts("general:ok")
        })]
      })
    }

    function tU(ss) {
      BQ.NotificationProvider.showCustomPopup({
        body: Qs => (0, Hs.jsx)(dU, {
          wallet: ss,
          close: Qs
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const JU = {
      kind: "board"
    };
    let rU = !1;

    function uU(ss) {
      return "found" === ss.status || "error" === ss.status && "store:giftRecipientLookupFailed" === ss.error ? ss.name : null
    }(0, yQ.o)(FQ.prefetchBillingOfferings);
    const IU = (0, Ts.memo)((function(ss) {
      var Qs;
      let {
        show: ws
      } = ss;
      const {
        t: ls
      } = (0, Ks.D)(), {
        userContext: Fs
      } = (0, As.e)(), vs = (0, bs.usePurchasesAllowed)(), Us = Fs !== ts.NULL_USER_CONTEXT, as = zF(Fs, ws), [Bs, Os] = (0, ys.c)(), {
        page: Ms,
        urlMode: es,
        goTo: ns
      } = (0, YF.d)(), Ns = function(ss) {
        return "superRank" === ss.kind ? "superRank" : "pack" === ss.kind ? ss.pack : null
      }(Ms), {
        openEverythingMenuName: cs,
        gameState: Gs
      } = (0, hs.o)(["openEverythingMenuName", "gameState"]), Cs = null !== cs, ks = "landingPage" === Gs;
      ! function(ss, Qs) {
        const [ws] = (0, Ts.useState)(WF.f), [Ds, Ks] = (0, Ts.useState)(!1);
        ws && Qs && !Ds && Ks(!0);
        const ls = (0, Dw.r)(),
          Fs = ws && Ds && ss && !ls;
        (0, Ts.useEffect)((() => {
          if (!Fs) return;
          let ss = null,
            Qs = null,
            Ts = null;
          const ws = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Ps.getBillingClient)().purchaseUnderWay,
            Ds = () => {
              var fs;
              null === (fs = Ts) || void 0 === fs || fs(), Ts = null, null !== ss && (clearTimeout(ss), ss = null), null !== Qs && (clearTimeout(Qs), Qs = null)
            },
            Ks = () => {
              (0, gF.o)(!1), (0, gF.n)(!1), Ds(), ss = setTimeout((() => {
                ss = null, Ts = (0, bF.c)((() => {
                  Ts = null, ws() ? Ks() : ((0, gF.o)(!0), Qs = setTimeout((() => {
                    Qs = null, Ts = (0, bF.c)((() => {
                      Ts = null, ws() ? Ks() : (0, gF.n)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => fs(5744))).then((ss => {
                    ss.startBackgroundGameSetup()
                  }), (ss => {
                    console.warn("Background game setup: its chunk failed to load", ss)
                  })))
                }))
              }), 2e3)
            };
          for (const fs of XF) window.addEventListener(fs, Ks, {
            capture: !0,
            passive: !0
          });
          return Ks(), () => {
            for (const ss of XF) window.removeEventListener(ss, Ks, {
              capture: !0
            });
            Ds(), (0, gF.o)(!1), (0, gF.n)(!1)
          }
        }), [Fs])
      }(ws && Cs && ks, "pack" === Ms.kind), (0, Ts.useEffect)((() => {
        Cs && (0, FQ.prefetchBillingOfferings)()
      }), [Cs]), (0, Ts.useEffect)((() => {
        Cs && !ws && ks && (0, RF.r)()
      }), [Cs, ws, ks]);
      const [Zs, Ls] = (0, Ts.useState)(0), [ds, rs] = (0, Ts.useState)(null), [us, Is] = (0, Ts.useState)(null), [ps, xs] = (0, Ts.useState)(null), [qs, ms] = (0, Ts.useState)(null), [is, Vs] = (0, Ts.useState)(0), Ys = (0, Ts.useRef)(null), gs = (0, Ts.useRef)(null), Ws = (0, Ts.useRef)(null), Xs = (0, Ts.useRef)(!1), Rs = (0, yQ.x)(), os = (0, Ts.useRef)(0);

      function Ss() {
        Ls((ss => ss + 1))
      }(0, Ts.useEffect)((() => {
        if (ws) {
          if (rU = !0, (0, yQ.j)(), Rs && Rs.seq !== os.current) {
            var ss;
            os.current = Rs.seq, "loginResume" !== Rs.source && (0, yQ.q)();
            const Qs = (0, yQ.e)(Rs);
            es || ns(Qs), ms(null !== (ss = Rs.highlight) && void 0 !== ss ? ss : null);
            const fs = "newPlayerDeal" === Rs.source || "loginResume" === Rs.source && void 0 !== Rs.highlight && (0, GU.g)(Fs).includes(Rs.highlight);
            Vs((ss => fs ? ss + 1 : 0)), Is(null), "gift" === Rs.mode && Rs.giftRecipientName ? as.choose(Rs.giftRecipientName, "prefilled") : as.clear(), "gift" !== Rs.mode || Rs.giftRecipientName || Ss()
          }
        } else Vs(0)
      }), [ws, Rs]), (0, yQ.t)(ws, Rs, (ss => {
        (0, jQ.reportAnalyticsClick)({
          id: "store.open",
          value: ss
        })
      }));
      const sQ = (0, GU.M)(),
        QQ = null !== qs && null === sQ && null === (0, GU.h)((0, GU.d)(Fs)) && (0, GU.g)(Fs).includes(qs);
      (0, Ts.useEffect)((() => {
        if (!qs) return;
        const ss = setTimeout((() => {
          ms(null)
        }), QQ ? 15e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [qs, QQ]), (0, Ts.useLayoutEffect)((() => {
        const ss = Ys.current;
        if (!ws || !ss) return gs.current = null, void(Ws.current = null);
        var Qs;
        if (Ns) gs.current = Ns, null === (Qs = ss.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Qs || Qs.focus();
        else if (gs.current) {
          const Qs = Ws.current;
          null !== Qs && (ss.scrollTop = Qs);
          const fs = ss.querySelector(`[data-store-item="${gs.current}"]`);
          if (fs) {
            const Ts = fs.getBoundingClientRect(),
              ws = ss.getBoundingClientRect();
            fs.focus({
              preventScroll: null !== Qs && Ts.bottom > ws.top && Ts.top < ws.bottom
            })
          }
          gs.current = null
        }
      }), [Ns, ws]), (0, Ts.useEffect)((() => {
        Is(null)
      }), [as.query]), (0, Ts.useEffect)((() => {
        if (!ps) return;
        const ss = setTimeout((() => {
          xs(null)
        }), 8e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ps]);
      const fQ = Fs.superRankInfo,
        TQ = Fs.isLoggedIn() || (0, bs.guestsMayBuy)(),
        wQ = Fs.getOwnedCosmeticPacks(),
        DQ = (0, mF.m)(as.query),
        KQ = (0, mF.e)({
          mode: DQ,
          loggedIn: Us ? TQ : null,
          superRankInfo: fQ,
          soldTierId: (0, Es.w)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: wQ,
          packs: LF.v,
          recipient: as.recipient
        });
      (0, Ts.useEffect)((() => {
        if (!TQ || !ws) return;
        const ss = (0, GU.g)(Fs),
          Qs = (0, yQ.q)((Qs => !ss.includes(Qs.item))),
          fs = Qs && (0, mF.j)(Qs, LF.v);
        Qs && fs && ((0, jQ.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Qs.item
        }), (0, yQ.k)(fs))
      }), [TQ, ws]);
      const lQ = ws && "gift" === DQ,
        vQ = (0, Ts.useRef)(lQ);
      vQ.current = lQ;
      const UQ = "none" !== as.recipient.status,
        HQ = (0, Ts.useRef)(!1);
      (0, Ts.useEffect)((() => {
        lQ ? UQ && !HQ.current && (HQ.current = !0, async function(ss) {
          var Qs;
          if ("gift" === (null === (Qs = (0, LU.j)()) || void 0 === Qs ? void 0 : Qs.show)) return void tU(LU.c);
          const fs = await (0, rF.g)();
          null !== fs && fs.ungiftable > 0 && ss() && tU(fs)
        }((() => vQ.current))) : HQ.current = !1
      }), [lQ, UQ]);
      const aQ = (0, mF.n)({
        superRankDaysLeft: KQ.superRankDaysLeft,
        openedThisSession: rU || ws,
        seenNewItems: (0, yQ.g)()
      });
      (0, Ts.useEffect)((() => {
        (0, yQ.p)(aQ)
      }), [aQ]);
      const BQ = "self" === DQ,
        OQ = NU(ws, ws && BQ && "board" === Ms.kind);
      if (!ws || !vs) return null;
      const AQ = Os > Bs && Bs <= 700,
        MQ = !AQ && Os <= 420,
        eQ = "gift" === DQ ? uU(as.recipient) : null,
        nQ = null !== ds,
        NQ = "gift" === DQ ? {
          name: eQ,
          cosmetics: as.recipientCosmetics,
          gift: !0
        } : {
          name: Us && Fs.getPlayerName() || null,
          cosmetics: Fs.getPlayerCosmetics(),
          gift: !1
        };

      function cQ(ss) {
        (0, JF.d)(ss, "gift" === DQ ? as.query.trim() : null)
      }

      function GQ(ss, Qs) {
        (0, jQ.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Qs?"gift":"self"}:${ss}`
        }), Qs && (as.recordGift(Qs.name, ss), CQ(Qs))
      }

      function CQ(ss) {
        ! function(ss) {
          try {
            ef.k.setItem(iF, (0, mF.u)(EF(), ss))
          } catch {}
        }({
          name: ss.name,
          cosmetics: ss.cosmetics
        }), ns(JU), xs((Qs => {
          var fs;
          return {
            name: ss.name,
            seq: (null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.seq) && void 0 !== fs ? fs : 0) + 1
          }
        }))
      }
      async function kQ(ss) {
        var Qs, fs;
        if (Xs.current) return;
        if (!TQ) return void cQ(ss);
        Is(null), ms(null);
        const Ts = "gift" === DQ ? {
          name: uU(as.recipient),
          cosmetics: as.recipientCosmetics
        } : null;
        if (Ts && !Ts.name) return void Ss();
        const ws = "superRank" === ss ? (0, Es.w)(Date.now()).id : (0, dF.c)(ss);
        Xs.current = !0;
        const Ds = await (0, xF.d)(ws, null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.name) && void 0 !== Qs ? Qs : null);
        if (Xs.current = !1, !Ds) return;
        rs(ss);
        const Ks = await rF.i.purchase(ws, null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.name) && void 0 !== fs ? fs : null, Ds);
        rs(null), Ks ? Is(Ks) : (GQ(ss, Ts), Ts && (0, qF.e)(ws, Ds, Ts.name), Ts || (await (0, uF.flushClientAnalyticsEvents)(), (0, tF.refreshWithoutConfirmation)("superRank" === ss ? "/super-rank-welcome" : `/pack-welcome/${ss}`)))
      }
      const hQ = Ds()("Store", {
        StoreGift: "gift" === DQ,
        StorePortrait: AQ,
        StoreCompact: MQ
      });
      if ("pack" === Ms.kind) {
        const ss = Ms.pack,
          Qs = KQ.packs.find((Qs => Qs.pack === ss));
        return (0, Hs.jsx)("div", {
          ref: Ys,
          className: "CosmeticShopContainer",
          children: (0, Hs.jsx)(pF.e, {
            pack: ss,
            onBack: () => {
              ns(JU)
            },
            onPurchased: Qs => {
              GQ(ss, Qs ? {
                name: Qs,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === DQ && eQ && Qs && (0, Hs.jsxs)(Hs.Fragment, {
              children: [(0, Hs.jsx)(wv.f, {
                state: Qs.state,
                item: ss,
                price: (ZQ = ss, "superRank" === ZQ ? (0, Es.w)(Date.now()).price : (0, dF.e)(ZQ)),
                busy: nQ,
                onAct: () => {
                  kQ(ss)
                },
                onNeedRecipient: () => {
                  ns(JU), Ss()
                },
                onLogin: () => {
                  cQ(ss)
                },
                highlight: qs === ss
              }), us && (0, Hs.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: ls(us)
              })]
            }),
            ownedPacks: wQ,
            startAsGift: "gift" === DQ,
            initialGiftRecipient: "gift" === DQ ? null !== eQ && void 0 !== eQ ? eQ : as.query.trim() : "",
            highlightCta: qs === ss
          }, ss)
        })
      }
      var ZQ;
      return "superRank" === Ms.kind && null !== KQ.superRank ? (0, Hs.jsx)("div", {
        ref: Ys,
        className: Ds()(hQ, "StoreDetailView"),
        children: (0, Hs.jsx)(Pv, {
          state: KQ.superRank.state,
          daysLeft: KQ.superRankDaysLeft,
          wearer: NQ,
          mode: DQ,
          giftName: eQ,
          busy: nQ,
          highlight: "superRank" === qs,
          purchaseError: us,
          onBack: () => {
            ns(JU)
          },
          onChooseRecipient: () => {
            ns(JU), Ss()
          },
          onAct: () => {
            kQ("superRank")
          },
          onLogin: () => {
            cQ("superRank")
          }
        })
      }) : (0, Hs.jsxs)("div", {
        ref: Ys,
        className: hQ,
        onScroll: ss => {
          Ws.current = ss.currentTarget.scrollTop
        },
        children: [(0, Hs.jsx)("div", {
          className: "StoreTopRow",
          children: (0, Hs.jsx)(Tv, {
            selfName: Us ? Fs.getPlayerName() : "",
            giftRecipient: as,
            suggestionsVersion: null !== (Qs = null === ps || void 0 === ps ? void 0 : ps.seq) && void 0 !== Qs ? Qs : 0,
            pulseSignal: Zs,
            disabled: nQ || !Us
          })
        }), ps && (0, Hs.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            xs(null)
          },
          children: [(0, Hs.jsx)(IF.c, {
            showSignal: ps.seq
          }), mF.d, " ", ls("store:giftSent", {
            name: ps.name
          })]
        }, ps.seq), !ps && us && (0, Hs.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: ls(us)
        }), BQ && OQ.claimFailed, (0, Hs.jsx)(Xv, {
          layout: KQ,
          mountAtOnce: null !== gs.current,
          bundleGift: "gift" === DQ ? {
            recipientName: eQ,
            lookingUp: "pending" === as.recipient.status,
            busy: nQ,
            onNeedRecipient: Ss,
            onSent: ss => {
              (0, jQ.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), CQ({
                name: ss,
                cosmetics: as.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, mF.q)(fQ),
          busy: nQ,
          highlightItem: qs,
          onOpen: function(ss) {
            (0, jQ.reportAnalyticsClick)({
              id: "store.item_open",
              value: ss
            }), ns((0, yQ.f)(ss))
          },
          onAct: kQ,
          onNeedRecipient: Ss,
          onLogin: cQ,
          dailyDropTile: BQ && OQ.tile,
          rankWearer: NQ,
          dealBanner: "self" === DQ && null !== sQ && (0, Hs.jsx)(hU, {
            view: sQ,
            highlight: qs,
            scrollSignal: is,
            onScrolledIntoView: () => {
              Vs(0)
            }
          })
        }), "gift" !== DQ && !(0, zs.b)(Date.now()) && (0, Hs.jsx)(QU, {}), OQ.reveal]
      })
    }));
    var pU = fs(3782),
      xU = fs(10223),
      qU = fs(10038),
      mU = fs(4003),
      iU = fs(3768),
      VU = fs(3858),
      EU = fs(3869),
      zU = fs(3872),
      YU = fs(3877),
      gU = fs(3935),
      bU = fs(3925),
      WU = fs(3397),
      XU = fs(3465),
      RU = fs(3410),
      PU = fs(2265),
      oU = fs(3886),
      SU = fs(3471),
      sH = fs(861);

    function QH(ss) {
      let {
        show: Qs
      } = ss;
      return Qs ? (0, Hs.jsx)(fH, {}) : null
    }

    function fH() {
      const {
        t: ss
      } = (0, Ks.D)(), {
        followsLeader: Qs
      } = (0, iU.g)(), {
        loading: fs,
        friends: ws,
        requests: Fs,
        invites: Us,
        sameNetwork: as
      } = (0, wQ.j)(), {
        userContext: Bs
      } = (0, As.e)(), {
        hideSocialLocationFrom: Os
      } = (0, hs.o)(["hideSocialLocationFrom"]), Ms = sH.h && (0, cQ.k)(Os), [ys, es] = (0, Ts.useState)(SU.o);
      (0, Ts.useEffect)((() => {
        (0, SU.e)()
      }), []);
      const ns = Fs.map((ss => ss.name)),
        {
          state: Ns,
          recentRequesters: cs
        } = (0, bU.o)(),
        ks = new Map([...("loaded" === Ns.status ? Ns.recentPlayers : []).map((ss => [ss.preview.name, ss])), ...cs.map((ss => [ss.name, ss]))]),
        Zs = (0, Ts.useRef)(null),
        [Ls, ds] = (0, Ts.useState)(""),
        [ts, rs] = (0, Ts.useState)("Enter"),
        [us, Is] = (0, Ts.useState)(null);

      function xs() {
        Ls && (rs("Loading"), (0, RU.g)(Ls, "social_menu").then((ss => {
          if (Zs.current) switch (ss.kind) {
            case "sent":
              rs("Success");
              break;
            case "becameFriends":
              rs("BecameFriends");
              break;
            case "failed":
              Is(ss.message), rs("Error")
          }
        })))
      }
      return (0, Ts.useEffect)((() => {
        if ("Enter" === ts || "Loading" === ts) return;
        const ss = setTimeout((() => {
          Zs.current.value = "", ds(""), rs("Enter")
        }), "Success" === ts ? 1e3 : 4e3);
        return () => {
          clearTimeout(ss)
        }
      }), [ts]), (0, Hs.jsx)("div", {
        className: "SocialMenu",
        children: (0, Hs.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Hs.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Hs.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Hs.jsx)(YU.d, {
                label: ss("socialBar:addFriend")
              }), (0, Hs.jsxs)("div", {
                className: "AddFriendBody",
                children: [(0, Hs.jsxs)("div", {
                  className: Ds()("AddFriendBodyOverlay", {
                    [`AddFriendBodyOverlay${ts}`]: !0
                  }),
                  children: ["Loading" === ts && (0, Hs.jsx)(Cs.c, {}), "Success" === ts && (0, Hs.jsx)(ls.e, {
                    name: "check"
                  }), "BecameFriends" === ts && (0, Hs.jsx)(Hs.Fragment, {
                    children: ss("socialBar:nowFriends", {
                      playerName: Ls
                    })
                  }), "Error" === ts && us && (0, Hs.jsx)(Hs.Fragment, {
                    children: ss(us.translationKey, us.params)
                  })]
                }), (0, Hs.jsxs)("div", {
                  className: "PlayerSearch",
                  children: [(0, Hs.jsx)(Gs.e, {
                    className: "PlayerSearchInput",
                    placeholderText: ss("socialBar:enterPlayerName"),
                    domRef: Zs,
                    onValueChange: ss => {
                      ds((0, ps.s)(ss)), Zs.current.value = (0, ps.s)(ss)
                    },
                    onEnter: () => {
                      Ls && (0, jQ.reportAnalyticsClick)({
                        id: "social.add_friend",
                        value: "social_menu"
                      }), xs()
                    }
                  }), (0, Hs.jsxs)(vs.h, {
                    className: "PlayerSearchInputButton SmallTextLight",
                    onClick: () => {
                      xs()
                    },
                    analyticsClick: {
                      id: "social.add_friend",
                      value: "social_menu"
                    },
                    children: [(0, Hs.jsx)(ls.e, {
                      name: "user-plus"
                    }), " ", ss("socialBar:sendRequest")]
                  })]
                })]
              }), (0, Hs.jsx)(oU.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Us.length > 0 && (0, Hs.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Hs.jsx)(YU.d, {
                label: ss("socialBar:invites"),
                meta: Us.length
              }), Us.map((Qs => (0, Hs.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Hs.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Hs.jsx)(WU.d, {
                    invite: Qs
                  })
                }), (0, Hs.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Hs.jsx)(WU.h, {
                    invite: Qs
                  })
                }), (0, Hs.jsx)(vs.o, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, XU.g)(Qs)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Qs.destination.kind}`
                  },
                  children: ss("general:join")
                }), (0, Hs.jsx)(NQ.h, {
                  tooltipInner: (0, Hs.jsx)(Hs.Fragment, {
                    children: ss("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Hs.jsx)(vs.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === ys || void 0 === ys ? void 0 : ys.kind) && ys.inviteId === Qs.id,
                    onClick: () => {
                      wQ.d.declineInvite(Qs.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Qs.destination.kind}`
                    },
                    children: (0, Hs.jsx)(ls.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, Qs.id)))]
            }), (0, Hs.jsxs)("div", {
              className: Ds()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !fs && 0 === Fs.length
              }),
              children: [(0, Hs.jsx)(YU.d, {
                label: (0, Hs.jsxs)(Hs.Fragment, {
                  children: [(0, Hs.jsx)(ls.e, {
                    name: PU.f
                  }), " ", ss("socialBar:requests")]
                }),
                meta: (0, Hs.jsxs)(Hs.Fragment, {
                  children: [Fs.length, Fs.length === cQ.l && (0, Hs.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), fs && (0, Hs.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Hs.jsx)(Cs.c, {})
              }), !fs && 0 === Fs.length && (0, Hs.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriendRequests")
              }), !fs && Fs.length > 0 && (0, Hs.jsx)("div", {
                className: "PlayerRows",
                children: (0, Hs.jsx)(oK.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Fs],
                  children: Fs.map(((Qs, fs) => {
                    const Ts = ks.get(Qs.name);
                    return (0, Hs.jsxs)(EU.e, {
                      playerSocialPreview: Qs,
                      zIndex: Fs.length - fs,
                      padDefaultFocus: (0, SU.m)(ys, Qs.name, fs),
                      status: Ts && (0, Hs.jsx)(gU.d, {
                        gameNameWithVariation: Ts.gameNameWithVariation,
                        isPrivateLobby: Ts.isPrivateLobby
                      }),
                      children: [(0, Hs.jsx)(NQ.h, {
                        tooltipInner: (0, Hs.jsx)(Hs.Fragment, {
                          children: ss("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Hs.jsx)(vs.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            es((0, SU.i)(ns, fs)), (0, RU.f)(Qs.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Hs.jsx)(ls.e, {
                            name: "check"
                          })
                        })
                      }), (0, Hs.jsx)(NQ.h, {
                        tooltipInner: (0, Hs.jsx)(Hs.Fragment, {
                          children: ss("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Hs.jsx)(vs.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            es((0, SU.i)(ns, fs)), (0, RU.f)(Qs.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Hs.jsx)(ls.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Qs.name}_${Qs.isError}`)
                  }))
                })
              })]
            }), (0, Hs.jsx)(gU.i, {})]
          }), (0, Hs.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Hs.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Hs.jsx)(YU.d, {
                label: ss("socialBar:party")
              }), (0, Hs.jsx)(VU.b, {})]
            }), sH.h && !fs && as.length > 0 && (0, Hs.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Hs.jsx)(YU.d, {
                label: (0, Hs.jsxs)(Hs.Fragment, {
                  children: [(0, Hs.jsx)(ls.e, {
                    name: "wifi"
                  }), " ", ss("socialBar:sameNetwork")]
                }),
                meta: as.length
              }), (0, Hs.jsx)(zU.e, {
                players: as,
                friends: ws,
                followsLeader: Qs
              })]
            }), (0, Hs.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Ms && (0, Hs.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, Hs.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, Hs.jsx)(ls.e, {
                    name: "info-circle"
                  })
                }), (0, Hs.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: ss("socialBar:locationIsHidden")
                })]
              }), (0, Hs.jsx)(YU.d, {
                label: (0, Hs.jsxs)(Hs.Fragment, {
                  children: [(0, Hs.jsx)(ls.e, {
                    name: PU.d
                  }), " ", ss("socialBar:friends")]
                }),
                meta: (0, Hs.jsxs)(Hs.Fragment, {
                  children: [ws.length, ws.length >= (0, cQ.b)(Bs.getPlayerRanks()) && (0, Hs.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ss("socialBar:limitReached")
                  })]
                })
              }), fs && (0, Hs.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Hs.jsx)(Cs.c, {})
              }), !fs && 0 === ws.length && (0, Hs.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ss("socialBar:noFriends")
              }), !fs && ws.length > 0 && (0, Hs.jsx)("div", {
                className: "PlayerRows",
                children: (0, Hs.jsx)(oK.d, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [ws],
                  children: ws.map(((ss, fs) => (0, Hs.jsx)(EU.e, {
                    playerSocialPreview: ss,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: ss => {
                      wQ.d.removeFriendFromState(ss)
                    },
                    zIndex: ws.length - fs,
                    children: (0, Hs.jsx)(EU.c, {
                      friend: ss,
                      followsLeader: Qs,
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
    var TH = fs(3699),
      wH = fs(5166),
      DH = fs(1246),
      KH = fs(5157),
      lH = fs(5169);

    function FH(ss) {
      let {
        count: Qs,
        claiming: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return 0 === Qs ? null : (0, Hs.jsx)(vs.o, {
        className: "SeasonPassClaimAllButton",
        loading: fs,
        onClick: () => {
          wH.e.claimAll().catch((ss => {
            console.error("Failed to claim all season pass rewards", ss)
          }))
        },
        children: Ts("seasonPass:claimAll", {
          count: Qs
        })
      })
    }

    function vH(ss) {
      let {
        view: Qs,
        claiming: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)(), {
        userContext: ws
      } = (0, As.e)(), {
        config: Ds,
        state: Fs,
        tier: vs,
        xpIntoTier: Us,
        xpForNextTier: as
      } = Qs, Bs = Date.now(), Os = (0, lH.k)(Qs, Bs), Ms = vs >= Ds.tierCount, ys = Os && !Ms && as > 0, es = as > 0 && !Ms ? Math.min(100, Us / as * 100) : 100, ns = Fs.xpToday >= Ds.maxXpPerDay, Ns = null !== Qs.xpBoost && Qs.xpBoost.endsAtMs > Bs && !ns ? Qs.xpBoost : null;
      return (0, Hs.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Hs.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, Hs.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: Ts("seasonPass:titleSeason", {
              season: Fs.seasonNumber
            })
          })
        }), (0, Hs.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Hs.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Hs.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Ts("seasonPass:tier"),
              "aria-label": `${Ts("seasonPass:tier")} ${vs}`,
              children: vs
            }), (0, Hs.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(es),
              children: [(0, Hs.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${es}%`
                }
              }), (0, Hs.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [Ms && Ts("seasonPass:passComplete"), ys && Ts("seasonPass:xpProgress", {
                  xp: Us,
                  xpForNextTier: as
                })]
              })]
            }), ys && (0, Hs.jsxs)(Hs.Fragment, {
              children: [(0, Hs.jsx)(ls.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Hs.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: vs + 1
              })]
            })]
          }), (0, Hs.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, Hs.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, Hs.jsx)(ls.e, {
                name: "hourglass"
              }), " ", Os ? Ts("seasonPass:endsIn", {
                time: (0, KH.e)((Qs.endsAtMs - Bs) / 6e4)
              }) : (0, Fv.b)(Qs.claimEndsAtMs, Ts, Bs)]
            }), Os && !Ms && (0, Hs.jsx)("span", {
              className: ns ? "SeasonPassHeaderDailyCapped" : "SeasonPassHeaderDaily",
              children: ns ? Ts("seasonPass:dailyCapReached") : Ts("seasonPass:dailyXp", {
                xp: Fs.xpToday,
                cap: Ds.maxXpPerDay
              })
            }), Os && !Ms && Ns && (0, Hs.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Hs.jsx)(ls.e, {
                name: "angles-up"
              }), " ", Ts("seasonPass:xpBoostActive", {
                multiplier: Ns.multiplier,
                time: (0, KH.e)(Math.ceil((Ns.endsAtMs - Bs) / 6e4))
              })]
            }), Os && !Ms && !ns && !Ns && (0, Hs.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Ts("seasonPass:playToEarn")
            }), ws.type === DH.e.ANONYMOUS && (0, Hs.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Ts("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Hs.jsx)(FH, {
          count: Qs.claimable.length,
          claiming: fs
        })]
      })
    }
    var UH = fs(5235),
      HH = fs(4498),
      aH = fs(4503);

    function BH(ss) {
      return null !== (0, Fv.t)(ss) || null !== (0, Fv.o)(ss)
    }
    let OH = null;

    function AH() {
      var ss;
      null === (ss = OH) || void 0 === ss || ss.tearDownNotification()
    }

    function MH(ss) {
      let {
        reward: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)(), {
        userContext: Ts
      } = (0, As.e)(), ws = (0, Fv.t)(Qs);
      return (0, Hs.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Hs.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, Fv.j)(Qs, fs)
        }), null !== ws && (0, Hs.jsx)("div", {
          className: "SeasonPassRewardPreviewProfileEffect",
          children: (0, Hs.jsx)(HH.c, {
            profileEffect: ws,
            name: Ts.getPlayerName(),
            cosmetics: Ts.getPlayerCosmetics()
          })
        }), null === ws && (0, Hs.jsx)(yH, {
          reward: Qs
        })]
      })
    }

    function yH(ss) {
      let {
        reward: Qs
      } = ss;
      const {
        userContext: fs
      } = (0, As.e)(), ws = (0, Ts.useRef)(null), {
        previewEmote: Ds,
        playEmote: Ks
      } = (0, aH.d)(), ls = (0, Ts.useMemo)((() => (0, Fv.o)(Qs)), [Qs]), Fs = ls.emote;
      return (0, Hs.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Hs.jsx)(Ts.Suspense, {
          fallback: (0, Hs.jsx)(Cs.c, {}),
          children: (0, Hs.jsx)(Hv.b, {
            ref: ws,
            framing: "store",
            forcedCosmetics: ls.cosmetics,
            MK: Ds.id,
            emotePlaySeq: Ds.seq,
            onReady: () => {
              var ss, Qs;
              null === (ss = ws.current) || void 0 === ss || ss.resetCamera(), null === (Qs = ws.current) || void 0 === Qs || Qs.setAllCosmetics(fs.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Fs && Ks(Fs)
            }
          })
        })
      })
    }

    function eH(ss) {
      let {
        waitingCount: Qs
      } = ss;
      const {
        t: fs
      } = (0, Ks.D)();
      return (0, bs.usePurchasesAllowed)() ? (0, Hs.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Qs > 0 && (0, Hs.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Qs ? fs("seasonPass:hyperRewardWaiting") : fs("seasonPass:hyperRewardsWaiting", {
            count: Qs
          })
        }), (0, Hs.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Hs.jsxs)(vs.z, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, yQ.k)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, Hs.jsx)(Es.e, {}), " ", fs("homePage:getHyperRank")]
          }), Qs > 0 && (0, Hs.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Qs
          })]
        })]
      }) : null
    }
    var nH = fs(35817);

    function NH(ss) {
      let {
        stub: Qs,
        name: fs
      } = ss;
      const {
        t: Ts
      } = (0, Ks.D)();
      return (0, Hs.jsxs)("span", {
        className: "SeasonPassTrackLabelName",
        children: [(0, Hs.jsx)("span", {
          className: "SeasonPassTicketStub",
          children: Qs
        }), (0, Hs.jsxs)("span", {
          className: "SeasonPassTicketBody",
          children: [(0, Hs.jsx)("span", {
            className: "SeasonPassTicketPass",
            children: Ts("seasonPass:trackTicketPass")
          }), (0, Hs.jsx)("span", {
            className: "SeasonPassTicketName",
            children: fs
          })]
        })]
      })
    }

    function cH(ss) {
      var Qs, fs;
      let {
        view: ws,
        claimingKeys: Ds,
        hyperWaitingCount: Fs,
        onClaim: vs
      } = ss;
      const {
        t: Us
      } = (0, Ks.D)(), as = (0, Ts.useRef)(null), Bs = (0, Ts.useRef)(null);
      (0, uv.e)(Bs);
      const {
        config: Os,
        tier: As,
        xpIntoTier: Ms,
        xpForNextTier: ys,
        state: es
      } = ws, ns = (0, lH.k)(ws), Ns = (0, Ts.useRef)(!1), cs = null !== (Qs = null === (fs = ws.claimable[0]) || void 0 === fs ? void 0 : fs.tier) && void 0 !== Qs ? Qs : Math.min(As + 1, Os.tierCount);
      (0, Ts.useLayoutEffect)((() => {
        if (Ns.current) return;
        const ss = as.current,
          Qs = ss.querySelector(`[data-tier="${cs}"]`).getBoundingClientRect(),
          fs = ss.getBoundingClientRect();
        ss.scrollLeft += Qs.left - fs.left - .3 * ss.clientWidth, ss.scrollTop += Qs.top - fs.top - .3 * ss.clientHeight
      }), [cs]), (0, Ts.useEffect)((() => {
        const ss = as.current;

        function Qs(Qs) {
          Ns.current = !0, Math.abs(Qs.deltaY) <= Math.abs(Qs.deltaX) || ss.scrollWidth <= ss.clientWidth || (Qs.preventDefault(), ss.scrollLeft += Qs.deltaY)
        }
        return ss.addEventListener("wheel", Qs, {
          passive: !1
        }), () => {
          ss.removeEventListener("wheel", Qs)
        }
      }), []);
      const Gs = ys > 0 ? Ms / ys : 1;
      return (0, Hs.jsxs)("div", {
        className: "SeasonPassTrack",
        children: [(0, Hs.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Hs.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelHyper",
            ref: Bs,
            children: [(0, Hs.jsx)(NH, {
              stub: (0, Hs.jsx)(Es.e, {}),
              name: Us("seasonPass:hyperTrack")
            }), !es.hasHyperRank && (0, Hs.jsx)(eH, {
              waitingCount: Fs
            })]
          }), (0, Hs.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: [(0, Hs.jsx)(NH, {
              stub: (0, Hs.jsx)(ls.e, {
                name: "star"
              }),
              name: Us("seasonPass:freeTrack")
            }), (0, Hs.jsx)("span", {
              className: "SeasonPassTrackLabelHint",
              children: Us("seasonPass:freeTrackHint")
            })]
          })]
        }), (0, Hs.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: as,
          onPointerDown: () => {
            Ns.current = !0
          },
          children: (0, Hs.jsx)("div", {
            className: "SeasonPassTrackRow",
            children: Os.tiers.map((ss => {
              const Qs = ss.tier,
                fs = function(ss, Qs, fs) {
                  if (ss <= Qs) return "reached";
                  return fs && ss === Qs + 1 ? "earning" : "locked"
                }(Qs, As, ns),
                Ts = "earning" === fs;
              return (0, Hs.jsx)(GH, {
                tierRewards: ss,
                nodeState: fs,
                progress: Ts ? Gs : 0,
                freeState: ws.tileState({
                  tier: Qs,
                  track: "free"
                }),
                hyperState: ws.tileState({
                  tier: Qs,
                  track: "hyper"
                }),
                freeClaiming: Ds.has((0, lH.n)({
                  tier: Qs,
                  track: "free"
                })),
                hyperClaiming: Ds.has((0, lH.n)({
                  tier: Qs,
                  track: "hyper"
                })),
                hasHyperRank: es.hasHyperRank,
                onClaim: vs
              }, Qs)
            }))
          })
        })]
      })
    }
    const GH = (0, Ts.memo)((function(ss) {
      let {
        tierRewards: Qs,
        nodeState: fs,
        progress: Ts,
        freeState: ws,
        hyperState: Ks,
        freeClaiming: ls,
        hyperClaiming: Fs,
        hasHyperRank: vs,
        onClaim: Us
      } = ss;
      const {
        tier: as
      } = Qs;
      return (0, Hs.jsxs)("div", {
        className: Ds()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnLocked: "reached" !== fs
        }),
        "data-tier": as,
        children: [(0, Hs.jsx)(jH, {
          tier: as,
          track: "hyper",
          reward: Qs.hyper,
          tileState: Ks,
          claiming: Fs,
          padlock: !vs && "claimed" !== Ks,
          onClaim: Us
        }), (0, Hs.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Hs.jsx)("span", {
            className: Ds()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === fs
            }),
            children: "earning" === fs && (0, Hs.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * Ts + "%"
              }
            })
          }), (0, Hs.jsx)("span", {
            className: Ds()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === fs
            })
          }), (0, Hs.jsx)(nH.d, {
            tier: as,
            state: fs,
            progress: Ts
          })]
        }), (0, Hs.jsx)(jH, {
          tier: as,
          track: "free",
          reward: Qs.free,
          tileState: ws,
          claiming: ls,
          padlock: !1,
          onClaim: Us
        })]
      })
    }));

    function jH(ss) {
      let {
        tier: Qs,
        track: fs,
        reward: Ts,
        tileState: ws,
        claiming: Ds,
        padlock: Ks,
        onClaim: ls
      } = ss;
      return Ts ? (0, Hs.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${fs}`,
        children: (0, Hs.jsx)(UH.d, {
          reward: Ts,
          tileState: ws,
          track: fs,
          size: "large",
          onClaim: () => {
            ls({
              tier: Qs,
              track: fs
            })
          },
          claiming: Ds,
          padlock: Ks,
          onPreview: BH(Ts) ? () => {
            ! function(ss) {
              const Qs = BQ.NotificationProvider.showCustomPopup({
                body: (0, Hs.jsx)(MH, {
                  reward: ss
                })
              });
              OH = Qs, Qs.getResult().finally((() => {
                OH === Qs && (OH = null)
              }))
            }(Ts)
          } : void 0
        })
      }) : (0, Hs.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${fs}`
      })
    }

    function CH(ss) {
      let {
        show: Qs
      } = ss;
      return Qs ? (0, Hs.jsx)(kH, {}) : null
    }

    function kH() {
      const {
        t: ss
      } = (0, Ks.D)(), Qs = (0, wH.f)();
      return (0, Ts.useEffect)((() => AH), []), (0, Hs.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Qs.status && (0, Hs.jsx)(Cs.c, {}), "error" === Qs.status && (0, Hs.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, Hs.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: ss("seasonPass:errorLoad")
          }), (0, Hs.jsx)(vs.h, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              wH.e.retry()
            },
            children: ss("seasonPass:retry")
          })]
        }), "noSeason" === Qs.status && (0, Hs.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Hs.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Fv.f)(ss)
          })
        }), "loaded" === Qs.status && (0, Hs.jsx)(hH, {
          view: Qs.view,
          claimingKeys: Qs.claimingKeys
        })]
      })
    }

    function hH(ss) {
      let {
        view: Qs,
        claimingKeys: fs
      } = ss;
      const Ts = Qs.config.tiers.filter((ss => "needsHyper" === Qs.tileState({
          tier: ss.tier,
          track: "hyper"
        }))).length,
        ws = fs.size > 0;
      return (0, Hs.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, Hs.jsx)(vH, {
          view: Qs,
          claiming: ws
        }), (0, Hs.jsx)(cH, {
          view: Qs,
          claimingKeys: fs,
          hyperWaitingCount: Ts,
          onClaim: ZH
        }), (0, Hs.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, Hs.jsx)(FH, {
            count: Qs.claimable.length,
            claiming: ws
          }), !Qs.state.hasHyperRank && (0, Hs.jsx)(eH, {
            waitingCount: Ts
          })]
        })]
      })
    }

    function ZH(ss) {
      wH.e.claim(ss).catch((ss => {
        console.error("Failed to claim season pass reward", ss)
      }))
    }
    var LH = fs(3367),
      dH = fs(5822);
    var tH = fs(4225),
      JH = fs(35819);
    const rH = ss => {
        let {
          action: Qs,
          padAction: fs
        } = ss;
        const {
          isTouchScreen: Ts
        } = (0, hs.o)(["isTouchScreen"]), ws = (0, Dw.r)();
        return Ts && !ws ? null : (0, Hs.jsx)(oT.e, {
          className: "EverythingMenuTabKey",
          noaAction: Qs,
          padHidesKey: !0,
          padMenuShortcut: fs
        })
      },
      uH = (0, Ts.memo)((function() {
        const {
          t: ss
        } = (0, Ks.D)(), {
          gameState: Qs,
          openEverythingMenuName: fs,
          crosshairGameView: ws,
          everythingMenuOverLoadingScreen: Fs
        } = (0, hs.o)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: Us
        } = (0, As.e)(), as = (0, WD.g)(Date.now()), Bs = (0, bs.usePurchasesAllowed)(), Os = (0, yQ.y)(), {
          view: Ms
        } = (0, Af.t)(), ys = "dot" === Os || null === Os && "ready" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind), ns = (ss, Qs) => (0, Hs.jsx)(rH, {
          action: ss,
          padAction: Qs
        }), [Ns, cs] = (0, Ts.useState)(null), Gs = (0, Ts.useRef)(null), Cs = (0, Ts.useRef)(null);
        (0, Ts.useEffect)((() => {
          var ss;
          const Qs = null === (ss = Cs.current) || void 0 === ss ? void 0 : ss.querySelector(".EverythingMenuTabActive");
          null === Qs || void 0 === Qs || Qs.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [fs]);
        const ks = {
            ..."inGame" === Qs ? {} : (0, vs.X)({
              focusOnClick: !1
            }),
            ...fK.h
          },
          Zs = ss => {
            const Qs = (0, TK.f)((Qs => {
              (0, vs.V)(Qs.currentTarget), hs.d.set({
                openEverythingMenuName: ss
              })
            }), "pointerup");
            return {
              ...ks,
              onPointerDown: ss => {
                ks.onPointerDown(ss), Qs.onPointerDown(ss)
              },
              onPointerUp: ss => {
                ks.onPointerUp(ss), Qs.onPointerUp(ss)
              },
              onClick: Qs.onClick
            }
          },
          Ls = null !== fs;
        (0, Ts.useEffect)((() => {
          fs === xQ.p.CUSTOMISATION ? (0, jQ.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, LH.e)()
          }) : null === fs && hs.d.get("everythingMenuOverLoadingScreen") && hs.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [fs]);
        const ts = fs !== xQ.p.COSMETIC_SHOP && !ws;
        async function rs() {
          await async function() {
            if (!Ns) return;
            await Ns(), cs(null)
          }(), hs.d.set({
            openEverythingMenuName: null
          })
        }
        const us = (0, Ts.useRef)(null),
          Is = (0, Ts.useCallback)((() => null !== us.current && (0, qU.i)(us.current)), []);

        function ps() {
          Is() || rs()
        }(0, Ts.useEffect)((() => (0, GF.z)(Is)), [Is]);
        const xs = (0, Ts.useMemo)((() => "inGame" === Qs ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              (0, xU.c)()
            }
          } : (0, ds.isDiscordClient)() ? {
            text: ss("settingsMenu:exitGame"),
            onClick: () => {
              pQ.g.discordActivity().then((ss => {
                ss.exit("User exited the game")
              }))
            }
          } : null), [Qs, ss]),
          qs = Ls && !ws,
          ms = "inGame" !== Qs,
          is = qs && ms;
        (0, Ts.useLayoutEffect)((() => {
          if (is) return hs.d.set({
            menuCoversPage: !0
          }), () => {
            hs.d.set({
              menuCoversPage: !1
            })
          }
        }), [is]);
        const Vs = (0, Ts.useRef)(null);
        ! function(ss, Qs) {
          (0, Ts.useEffect)((() => {
            var fs;
            const Ts = (0, dH.d)();
            if (!Qs || null === Ts || !(0, dH.c)({
                site: ds.siteUsed,
                isMobileApp: (0, es.isMobileApp)(),
                isTouchScreen: hs.d.get("isTouchScreen")
              })) return;
            const ws = null === (fs = ss.current) || void 0 === fs ? void 0 : fs.querySelector(".EverythingMenuBackButton");
            return ws ? Ts(ws) : void 0
          }), [ss, Qs])
        }(Vs, qs && !(0, GF.g)(fs) && "inGame" === Qs);
        const Es = (0, Hs.jsx)("div", {
          className: "EverythingMenuCloseButtonClickZone",
          onClick: ps,
          children: (0, Hs.jsx)(vs.l, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Hs.jsx)(wK.d, {
          showing: Ls,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: fs === xQ.p.SHOP,
          doGameplayStartStopOnShow: "inGame" === Qs,
          children: (0, Hs.jsx)(KK.e, {
            className: Ds()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Fs
            }),
            show: qs,
            children: (0, Hs.jsx)(DK.d, {
              close: ps,
              togglePointerLock: !1,
              children: (0, Hs.jsxs)("div", {
                className: "EverythingMenu",
                ref: Vs,
                children: [!(0, GF.g)(fs) && (0, Hs.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Hs.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [xs && (0, Hs.jsx)(vs.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        xs.onClick()
                      },
                      children: xs.text
                    }), Ls && Bs && (0, Hs.jsx)("div", {
                      ...ks,
                      className: "EverythingMenuWallet",
                      title: ss("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, yQ.k)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Hs.jsx)(pU.e, {})
                    })]
                  }), (0, Hs.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Cs,
                    "data-pad-tabs": "1",
                    children: [(0, Hs.jsxs)("div", {
                      ...Zs(xQ.p.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": fs === xQ.p.SETTINGS ? "true" : void 0,
                      className: Ds()("EverythingMenuTab", {
                        EverythingMenuTabActive: fs === xQ.p.SETTINGS
                      }),
                      children: [ss("general:settings"), ns("OpenSettings", "pause")]
                    }), (0, Hs.jsxs)("div", {
                      ...Zs(xQ.p.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": fs === xQ.p.CUSTOMISATION ? "true" : void 0,
                      className: Ds()("EverythingMenuTab", {
                        EverythingMenuTabActive: fs === xQ.p.CUSTOMISATION
                      }),
                      children: [ss("general:player"), ns("OpenCharacterCustomization")]
                    }), es.featureFlags.useSocialFeatures && (0, Hs.jsxs)("div", {
                      ...Zs(xQ.p.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": fs === xQ.p.SOCIAL ? "true" : void 0,
                      className: Ds()("EverythingMenuTab", {
                        EverythingMenuTabActive: fs === xQ.p.SOCIAL
                      }),
                      ...(0, jQ.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, fs === xQ.p.SOCIAL),
                      children: [ss("socialBar:social"), (0, Hs.jsx)(TH.c, {})]
                    }), as && (0, Hs.jsxs)("div", {
                      ...Zs(xQ.p.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": fs === xQ.p.SEASON_PASS ? "true" : void 0,
                      className: Ds()("EverythingMenuTab", {
                        EverythingMenuTabActive: fs === xQ.p.SEASON_PASS
                      }),
                      children: [(0, Hs.jsx)(ls.e, {
                        name: "ticket-perforated"
                      }), ss("seasonPass:title")]
                    }), (0, Af.p)(Ms) && (0, Hs.jsxs)("div", {
                      ...Zs(xQ.p.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": fs === xQ.p.COSMETIC_SHOP ? "true" : void 0,
                      className: Ds()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: fs === xQ.p.COSMETIC_SHOP
                      }),
                      children: [(0, Hs.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ss("store:title")
                      }), "new" === Os && (0, Hs.jsx)(rv, {}), ys && (0, Hs.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Qs && (0, Hs.jsxs)("div", {
                      ...Zs(xQ.p.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": fs === xQ.p.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Ds()("EverythingMenuTab", {
                        EverythingMenuTabActive: fs === xQ.p.LOBBY_LEADERBOARD
                      }),
                      children: [ss("general:lobby"), ns("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Hs.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Es
                  })]
                }), (0, GF.g)(fs) && Es, (0, Hs.jsxs)("div", {
                  ref: us,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": ms ? "1" : "0.85"
                  },
                  children: [(0, Hs.jsx)(gD, {
                    show: fs === xQ.p.SETTINGS,
                    setBeforeResumeCallback: cs
                  }), (0, Hs.jsx)(SD, {
                    show: fs === xQ.p.CUSTOMISATION
                  }), (0, Hs.jsx)(Ts.Suspense, {
                    fallback: null,
                    children: (0, Hs.jsx)(OF, {
                      show: fs === xQ.p.SHOP
                    })
                  }), (0, Hs.jsx)(hF, {
                    show: fs === xQ.p.LOBBY_LEADERBOARD
                  }), Bs && (0, Hs.jsx)(IU, {
                    show: fs === xQ.p.COSMETIC_SHOP
                  }), !Bs && (0, Hs.jsx)(cU, {
                    show: fs === xQ.p.COSMETIC_SHOP
                  }), (0, Hs.jsx)(QH, {
                    show: fs === xQ.p.SOCIAL
                  }), (0, Hs.jsx)(CH, {
                    show: fs === xQ.p.SEASON_PASS
                  })]
                }), (0, Hs.jsx)(Ts.Suspense, {
                  fallback: null,
                  children: (0, Hs.jsx)(JH.f, {})
                }), !(0, es.isMobileApp)() && (0, tH.l)() && (0, lK.e)(Us.getPlayerRanks()) && (0, Hs.jsx)(KK.e, {
                  ref: Gs,
                  className: "EverythingMenuBannerDiv",
                  show: ts,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Hs.jsx)(mU.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Gs
                    },
                    showing: Ls && ts,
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
  35808: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      h: () => Ms
    });
    fs(35810);
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1260),
      ls = fs(1602),
      Fs = fs(3763),
      vs = fs(1500),
      Us = fs(3458),
      Hs = fs(4377),
      as = fs(3115),
      Bs = fs(1357);

    function Os(ss) {
      let {
        endsAt: Qs,
        className: fs
      } = ss;
      return (0, Bs.jsxs)("span", {
        className: Ds()("NewPlayerDealClock", fs),
        children: [(0, Bs.jsx)(vs.e, {
          name: "hourglass"
        }), (0, Bs.jsx)(Fs.f, {
          toTime: Qs
        })]
      })
    }

    function As(ss) {
      let {
        offered: Qs,
        needsLogin: fs,
        busy: Ts,
        highlight: ws,
        onBuy: Fs
      } = ss;
      const {
        t: vs
      } = (0, Ks.D)(), {
        pack: Os
      } = Qs, As = (0, Hs.g)(Qs.package);
      return (0, Bs.jsxs)("div", {
        className: Ds()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: ws
        }),
        children: [(0, Bs.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, Bs.jsx)("img", {
            src: as.c[Qs.tier],
            alt: "",
            draggable: !1
          }), (0, Bs.jsx)("span", {
            className: "NewPlayerDealTag",
            children: vs("newPlayerDeal:tag")
          })]
        }), (0, Bs.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Bs.jsx)(Us.e, {
            className: "NewPlayerDealPackAmount",
            amount: Os.gems
          }), (0, Bs.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: vs("newPlayerDeal:split", {
              usual: Os.usualGems.toLocaleString(),
              bonus: (Os.gems - Os.usualGems).toLocaleString()
            })
          })]
        }), (0, Bs.jsx)(ls.o, {
          className: "NewPlayerDealBuy",
          loading: Ts,
          onClick: Fs,
          ariaLabel: vs("newPlayerDeal:buyLabel", {
            amount: Os.gems.toLocaleString(),
            price: As
          }),
          children: vs(fs ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: As
          })
        })]
      })
    }

    function Ms(ss) {
      let {
        view: Qs,
        needsLogin: fs,
        busy: ws,
        highlight: ls,
        onBuy: Fs
      } = ss;
      const {
        t: vs
      } = (0, Ks.D)();
      return (0, Bs.jsxs)("div", {
        className: Ds()("NewPlayerDealPacks", Qs.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Qs.packs.map(((ss, Qs) => (0, Bs.jsxs)(Ts.Fragment, {
          children: [Qs > 0 && (0, Bs.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Bs.jsx)("i", {})
          }), (0, Bs.jsx)(As, {
            offered: ss,
            needsLogin: fs,
            busy: ws,
            highlight: ls === ss.pack.packageId,
            onBuy: () => {
              Fs(ss)
            }
          })]
        }, ss.pack.packageId))), (0, Bs.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Bs.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: vs("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35813: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => hs,
      e: () => Ls
    });
    fs(35810);
    var Ts = fs(4373),
      ws = fs(1636),
      Ds = fs(3089),
      Ks = fs(4359),
      ls = fs(4337),
      Fs = fs(4364),
      vs = fs(4321),
      Us = fs(1260),
      Hs = fs(1521),
      as = fs(1183),
      Bs = fs(1602),
      Os = fs(1500),
      As = fs(3458),
      Ms = fs(3784),
      ys = fs(3749),
      es = fs(3751),
      ns = fs(3754),
      Ns = fs(1357);
    const cs = new Fs.e(vs.getBillingClient, vs.addPurchaseRecordListener);
    let Gs = !1;

    function Cs(ss, Qs) {
      null !== ss && (0, ys.o)(ss) || ((0, ws.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Qs.pack.packageId}`
      }), null !== ss && (0, ys.t)(ss), hs(Qs.pack.gems))
    }

    function ks(ss, Qs, fs) {
      const ws = (0, ys.d)(Qs);
      switch (ss.kind) {
        case "completed":
          Cs(ws, fs);
          break;
        case "pending":
          Ds = ss.intentId, Ks = () => {
            Ms.i.refresh(), Cs(ws, fs)
          }, Gs || (Gs = !0, cs.listen()), cs.follow(Ds, Ks);
          break;
        case "unknownPackage":
          (0, ys.I)(Qs, null);
          break;
        case "failed":
          ss.errorKey === Ts.e.newPlayerDealUnavailable && (0, ys.I)(Qs, null)
      }
      var Ds, Ks
    }

    function hs(ss) {
      Hs.NotificationProvider.showCustomPopup({
        body: Qs => (0, Ns.jsx)(Zs, {
          gems: ss,
          close: Qs
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Zs(ss) {
      let {
        gems: Qs,
        close: fs
      } = ss;
      const {
        t: Ts
      } = (0, Us.D)();
      return (0, Ns.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Ns.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Ns.jsx)(Os.e, {
            name: "circle-check"
          }), (0, Ns.jsx)(As.e, {
            amount: Qs
          }), (0, Ns.jsx)("span", {
            children: Ts("newPlayerDeal:added")
          })]
        }), (0, Ns.jsx)(Bs.o, {
          className: "NewPlayerDealAddedOk",
          onClick: fs,
          children: Ts("general:ok")
        })]
      })
    }

    function Ls(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.d;
      const {
        userContext: fs
      } = (0, as.e)(), {
        purchaseUnderWay: Ts,
        notice: ws,
        buy: Fs
      } = (0, ls.e)(Qs), vs = (0, es.j)(), Us = fs.mayBuy() || (0, Ds.guestsMayBuy)(), Hs = null === vs ? !Us : vs.guest && !fs.isLoggedIn();
      return {
        purchaseUnderWay: Ts,
        notice: ws,
        needsLogin: Hs,
        buyPack: function(Ts, ws) {
          (0, ys.D)("new_player_deal.buy", (0, ns.c)(Ts.arm, ss, ws.pack.packageId)), null === vs ? Fs(function(ss) {
            return {
              sku: ss.pack.packageId,
              tier: ss.tier,
              amount: ss.pack.gems,
              bonusPercent: 0,
              package: ss.package
            }
          }(ws), null, {
            followPending: !1
          }).then((ss => {
            ks(ss, fs, ws)
          })) : Hs ? Qs(ws.pack.packageId, null) : Cs((0, ys.d)(fs), ws)
        }
      }
    }
  },
  6020: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(5686),
      Ks = fs(1260),
      ls = fs(1500),
      Fs = fs(1602),
      vs = fs(1653),
      Us = fs(1521),
      Hs = fs(3667),
      as = fs(1357);
    const Bs = {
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

    function Os(ss) {
      let {
        platform: Qs
      } = ss;
      const fs = "youtube" === Qs;
      return (0, as.jsxs)("span", {
        className: ws()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: fs
        }),
        children: [fs && (0, as.jsx)(Hs.b, {
          variant: "white"
        }), !fs && (0, as.jsx)(ls.e, {
          name: Bs[Qs].icon,
          kit: "brands"
        })]
      })
    }

    function As(ss) {
      let {
        platform: Qs,
        link: fs,
        editable: Ts,
        userContext: ws,
        onLinksUpdated: Hs
      } = ss;
      const {
        t: As
      } = (0, Ks.D)(), Ms = Bs[Qs];
      if (!fs && !Ts) return null;

      function ys() {
        var ss;
        if (!ws || !Hs) return;
        Us.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ms.name
            }
          },
          prefixText: Ds.x[Qs],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === fs || void 0 === fs ? void 0 : fs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: fs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await vs.c.setSocialLink(ws, Qs, ss.value) : await vs.c.clearSocialLink(ws, Qs), Hs()
          } catch (fs) {
            console.error("Failed to update social link", fs), Us.NotificationProvider.showAlertPopup({
              title: fs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (fs) {
        const ss = `@${fs.handle}`;
        return (0, as.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ms.color
          },
          href: fs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, as.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, as.jsx)(Os, {
              platform: Qs
            }), (0, as.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, as.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), Ts && (0, as.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Fs.X)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), ys()
            },
            children: (0, as.jsx)(ls.e, {
              name: "pen-to-square"
            })
          }), !Ts && (0, as.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, as.jsx)(ls.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, as.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ms.color
        },
        ...(0, Fs.X)(),
        onClick: () => {
          ys()
        },
        children: [(0, as.jsx)(Os, {
          platform: Qs
        }), (0, as.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, as.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ms.name
          }), (0, as.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: As("homePage:profileSocialLinkAdd")
          })]
        }), (0, as.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, as.jsx)(ls.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ms(ss) {
      let {
        socialLinks: Qs,
        editable: fs = !1,
        userContext: Ts,
        onLinksUpdated: ws
      } = ss;
      if (!fs && 0 === Qs.length) return null;
      const Ks = new Map(Qs.map((ss => [ss.platform, ss]))),
        ls = fs ? Ds.u : Qs.map((ss => ss.platform));
      return (0, as.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, as.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ls.map((ss => (0, as.jsx)(As, {
            platform: ss,
            link: Ks.get(ss),
            editable: fs,
            userContext: Ts,
            onLinksUpdated: ws
          }, ss)))
        })
      })
    }
  },
  35801: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(53),
      ws = fs(4924);

    function Ds() {
      const [ss, Qs] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        let ss = !0;
        return (0, ws.g)().then((() => {
          ss && Qs(!0)
        })), () => {
          ss = !1
        }
      }), []), ss
    }
  },
  35681: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => As,
      f: () => Os
    });
    fs(35685);
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(35676);

    function ls(ss, Qs) {
      return Math.max(1, Math.round(ss * Qs))
    }

    function Fs(ss, Qs) {
      const fs = Qs * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Ts = function(ss, Qs) {
          if (ss.lines) return ls(ss.lineThickness, Qs) % 2;
          if (ss.dot) return ls(ss.dotSize, Qs) % 2;
          return vs(ss, Qs) % 2
        }(ss, Qs),
        ws = Us(ss.lineThickness * fs, Ts),
        Ds = ls(ss.lineLength, fs),
        Ks = Math.round(ss.gap * fs),
        Fs = ss.outline > 0 ? ls(ss.outline, fs) : 0,
        as = [];
      if (ss.lines && (as.push({
          x: ws + Ks,
          y: 0,
          w: Ds,
          h: ws,
          arm: "right"
        }), as.push({
          x: -Ks - Ds,
          y: 0,
          w: Ds,
          h: ws,
          arm: "left"
        }), as.push({
          x: 0,
          y: ws + Ks,
          w: ws,
          h: Ds,
          arm: "down"
        }), ss.tStyle || as.push({
          x: 0,
          y: -Ks - Ds,
          w: ws,
          h: Ds,
          arm: "up"
        }), 0 === Ks && as.push({
          x: 0,
          y: 0,
          w: ws,
          h: ws
        })), ss.dot) {
        const Qs = Us(ss.dotSize * fs, Ts),
          Ds = ss.lines && 0 === Ks && ss.dotSize > ss.lineThickness ? Math.max(Qs, ws + 2) : Qs,
          ls = (ws - Ds) / 2;
        as.push({
          x: ls,
          y: ls,
          w: Ds,
          h: Ds
        })
      }
      const Bs = as.map((ss => ({
        ...ss,
        x: ss.x - Fs,
        y: ss.y - Fs,
        w: ss.w + 2 * Fs,
        h: ss.h + 2 * Fs
      })));
      let Os = null,
        As = null;
      if (ss.circle) {
        const Qs = ls(ss.circleThickness, fs),
          Ds = function(ss, Qs) {
            return ss + (ss % 2 === Qs ? 0 : 1)
          }(vs(ss, fs), Ts),
          Ks = (ws - Ds) / 2;
        Os = Hs(Ks, Ds, Qs), Fs > 0 && (As = Hs(Ks - Fs, Ds + 2 * Fs, Qs + 2 * Fs))
      }
      return {
        cell: ws,
        fills: as,
        outlines: Fs > 0 ? Bs : [],
        ring: Os,
        ringOutline: As
      }
    }

    function vs(ss, Qs) {
      return Math.round(ss.circleRadius * Qs * 2 + ls(ss.circleThickness, Qs))
    }

    function Us(ss, Qs) {
      return Math.max(2 - Qs, 2 * Math.round((ss - Qs) / 2) + Qs)
    }

    function Hs(ss, Qs, fs) {
      const Ts = 2 * fs >= Qs - 1;
      return {
        x: ss,
        y: ss,
        size: Qs,
        border: Math.min(fs, Math.floor(Qs / 2)),
        filled: Ts
      }
    }
    var as = fs(1357);
    const Bs = 1.4;

    function Os(ss, Qs) {
      return ss && Qs ? `scale(${Bs})` : "scale(1)"
    }

    function As(ss) {
      return "classic" === ss.settings.style ? (0, as.jsx)(es, {
        ...ss
      }) : (0, as.jsx)(hs, {
        ...ss
      })
    }
    const Ms = .125;

    function ys(ss, Qs) {
      const fs = {};
      if (ss.color !== Ks.g.color && (fs.color = (0, Ks.k)(ss.color)), ss.opacity !== Ks.g.opacity && (fs.opacity = ss.opacity / 100), ss.outline !== Ks.g.outline || ss.outlineColor !== Ks.g.outlineColor) {
        const Qs = ss.outline,
          Ts = (0, Ks.k)(ss.outlineColor);
        fs.textShadow = Qs > 0 ? `-${Qs}px 0 ${Ts}, 0 ${Qs}px ${Ts}, ${Qs}px 0 ${Ts}, 0 -${Qs}px ${Ts}` : "none"
      }
      if (ss.size !== Ks.g.size) {
        const Ts = ss.size / 100;
        fs.fontSize = Qs ? `calc(max(1.3rem, 18px) * ${Ts})` : `calc(1.3rem * ${Ts})`, fs.marginTop = `-${Ms}em`, fs.transformOrigin = `50% calc(50% + ${Ms}em)`
      }
      return fs
    }

    function es(ss) {
      let {
        settings: Qs,
        touch: fs,
        inPreview: Ts,
        inEditor: Ds,
        pressed: Ks = !1,
        pressRef: ls
      } = ss;
      return (0, as.jsx)("div", {
        className: ws()("Crosshair", {
          Touch: fs,
          CrosshairInPreview: Ts,
          CrosshairInEditor: Ds || Ts
        }),
        ref: ls,
        style: {
          transform: Os(Ks, Qs.growOnClick),
          ...ys(Qs, fs)
        },
        children: "+"
      })
    }

    function ns(ss, Qs) {
      return ss / Qs + "px"
    }

    function Ns(ss, Qs, fs, Ts) {
      return {
        ...Cs(ss, Qs, fs),
        width: ns(ss.w, fs),
        height: ns(ss.h, fs),
        background: Ts
      }
    }

    function cs(ss, Qs, fs) {
      return {
        left: ns(ss.x, Qs),
        top: ns(ss.y, Qs),
        width: ns(ss.size, Qs),
        height: ns(ss.size, Qs),
        borderWidth: ns(ss.border, Qs),
        borderColor: fs,
        background: ss.filled ? fs : void 0
      }
    }
    const Gs = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Cs(ss, Qs, fs) {
      const [Ts, ws] = ss.arm ? Gs[ss.arm] : [0, 0], Ds = Math.round(Qs * fs);
      return {
        left: ns(ss.x + Ts * Ds, fs),
        top: ns(ss.y + ws * Ds, fs)
      }
    }

    function ks(ss) {
      return ss.arm ? {
        "data-arm": ss.arm,
        "data-x": ss.x,
        "data-y": ss.y
      } : {}
    }

    function hs(ss) {
      let {
        settings: Qs,
        inPreview: fs,
        inEditor: Ts,
        pressed: ls = !1,
        spread: vs,
        spreadRef: Us
      } = ss;
      const Hs = (0, Ds.useRef)(null),
        {
          box: Os,
          dpr: As
        } = function(ss) {
          const [Qs, fs] = (0, Ds.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Ds.useLayoutEffect)((() => {
            const Qs = ss.current;
            if (!Qs) return;
            const Ts = () => {
              const ss = Qs.getBoundingClientRect(),
                Ts = window.devicePixelRatio || 1;
              fs((Qs => Qs.dpr === Ts && Qs.box.left === ss.left && Qs.box.top === ss.top && Qs.box.width === ss.width && Qs.box.height === ss.height ? Qs : {
                box: {
                  left: ss.left,
                  top: ss.top,
                  width: ss.width,
                  height: ss.height
                },
                dpr: Ts
              }))
            };
            Ts();
            const ws = new ResizeObserver(Ts);
            return ws.observe(Qs), window.addEventListener("resize", Ts), window.addEventListener("scroll", Ts, !0), () => {
              ws.disconnect(), window.removeEventListener("resize", Ts), window.removeEventListener("scroll", Ts, !0)
            }
          }), [ss]), Qs
        }(Hs),
        Ms = (0, Ds.useRef)(As);
      Ms.current = As;
      const ys = Fs(Qs, As, ls && Qs.growOnClick ? Bs : 1),
        es = function(ss, Qs, fs) {
          const Ts = Math.round((ss.left + ss.width / 2) * fs - Qs / 2),
            ws = Math.round((ss.top + ss.height / 2) * fs - Qs / 2);
          return {
            x: Ts / fs - ss.left,
            y: ws / fs - ss.top
          }
        }(Os, ys.cell, As),
        ns = (0, Ks.k)(Qs.color),
        Gs = (0, Ks.k)(Qs.outlineColor),
        hs = (0, Ds.useRef)(0);
      (0, Ds.useLayoutEffect)((() => {
        if (Us) return Us.current = ss => {
          var Qs;
          hs.current = ss, null === (Qs = Hs.current) || void 0 === Qs || Qs.querySelectorAll("[data-arm]").forEach((Qs => {
            Object.assign(Qs.style, Cs(function(ss) {
              return {
                x: Number(ss.dataset.x),
                y: Number(ss.dataset.y),
                arm: ss.dataset.arm
              }
            }(Qs), ss, Ms.current))
          }))
        }, () => {
          Us.current = null
        }
      }), [Us]);
      const Zs = null !== vs && void 0 !== vs ? vs : hs.current;
      return (0, as.jsx)("div", {
        ref: Hs,
        className: ws()("CrosshairShapes", {
          CrosshairInPreview: fs,
          CrosshairInEditor: Ts || fs,
          CrosshairSpreads: void 0 !== Us
        }),
        children: (0, as.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: es.x,
            top: es.y,
            opacity: Qs.opacity / 100
          },
          children: (0, as.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ys.ringOutline && (0, as.jsx)("div", {
              className: "CrosshairRing",
              style: cs(ys.ringOutline, As, Gs)
            }), ys.outlines.map(((ss, Qs) => (0, as.jsx)("div", {
              className: "CrosshairPart",
              ...ks(ss),
              style: Ns(ss, Zs, As, Gs)
            }, `o${Qs}`))), ys.ring && (0, as.jsx)("div", {
              className: "CrosshairRing",
              style: cs(ys.ring, As, ns)
            }), ys.fills.map(((ss, Qs) => (0, as.jsx)("div", {
              className: "CrosshairPart",
              ...ks(ss),
              style: Ns(ss, Zs, As, ns)
            }, `f${Qs}`)))]
          })
        })
      })
    }
  },
  35687: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      f: () => Ms,
      j: () => As
    });
    var Ts = fs(35676);
    const ws = "XH1-",
      Ds = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Ks = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      ls = ["color", "outlineColor"],
      Fs = 1 + 3 * ls.length + Ks.length + 1,
      vs = Math.ceil(8 * Fs / Math.log2(62)),
      Us = ws.length + vs;

    function Hs(ss) {
      let Qs = 90;
      for (const fs of ss) Qs = 31 * Qs + fs & 255;
      return Qs
    }
    const as = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Bs = BigInt(as.length);

    function Os(ss, Qs) {
      let fs = 0n;
      for (const ws of ss) {
        const ss = as.indexOf(ws);
        if (ss < 0) return null;
        fs = fs * Bs + BigInt(ss)
      }
      if (fs >> BigInt(8 * Qs) !== 0n) return null;
      const Ts = [];
      for (let ws = 0; ws < Qs; ws++) Ts.unshift(Number(0xffn & fs)), fs >>= 8n;
      return Ts
    }

    function As(ss) {
      let Qs = "shapes" === ss.style ? 1 : 0;
      Ds.forEach(((fs, Ts) => {
        ss[fs] && (Qs |= 1 << Ts + 1)
      }));
      const fs = [Qs];
      for (const ws of ls) {
        const Qs = (0, Ts.j)(ws, ss[ws]);
        fs.push(Qs >> 16 & 255, Qs >> 8 & 255, 255 & Qs)
      }
      for (const ws of Ks) {
        const {
          min: Qs,
          step: Ds
        } = Ts.d[ws];
        fs.push(Math.round(((0, Ts.j)(ws, ss[ws]) - Qs) / Ds))
      }
      return fs.push(Hs(fs)), ws + function(ss, Qs) {
        let fs = 0n;
        for (const ws of ss) fs = fs << 8n | BigInt(ws);
        let Ts = "";
        for (let ws = 0; ws < Qs; ws++) Ts = as[Number(fs % Bs)] + Ts, fs /= Bs;
        return Ts
      }(fs, vs)
    }

    function Ms(ss) {
      for (const Qs of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${vs}})`, "gi"))) {
        const ss = ys(Os(Qs[1], Fs));
        if (ss) return ss
      }
      return null
    }

    function ys(ss) {
      if (!ss || ss.length !== Fs || Hs(ss.slice(0, -1)) !== ss[ss.length - 1]) return null;
      const Qs = ss[0],
        fs = {
          ...Ts.g,
          style: 1 & Qs ? "shapes" : "classic"
        };
      Ds.forEach(((ss, Ts) => {
        fs[ss] = 0 !== (Qs & 1 << Ts + 1)
      }));
      let ws = 1;
      for (const Ts of ls) fs[Ts] = ss[ws] << 16 | ss[ws + 1] << 8 | ss[ws + 2], ws += 3;
      for (const Ds of Ks) {
        const {
          min: Qs,
          step: Ks
        } = Ts.d[Ds];
        fs[Ds] = (0, Ts.j)(Ds, Qs + ss[ws] * Ks), ws++
      }
      return fs
    }
  },
  35676: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      g: () => ws,
      j: () => Ds,
      k: () => vs,
      o: () => Fs,
      p: () => Us,
      r: () => ls,
      s: () => Ks
    });
    const Ts = {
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
      ws = Object.freeze({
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

    function Ds(ss, Qs) {
      var fs;
      const {
        min: Ds,
        max: Ks,
        step: ls
      } = Ts[ss];
      if (!Number.isFinite(Qs)) return ws[ss];
      const Fs = (null !== (fs = String(ls).split(".")[1]) && void 0 !== fs ? fs : "").length,
        vs = Number((Math.round(Qs / ls) * ls).toFixed(Fs));
      return Math.min(Ks, Math.max(Ds, vs))
    }

    function Ks(ss, Qs, fs) {
      const Ts = "number" === typeof fs ? Ds(Qs, fs) : fs;
      return {
        ...ss,
        [Qs]: Ts
      }
    }

    function ls(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ws).every((Ts => fs.includes(Ts) || ss[Ts] === Qs[Ts]))
    }

    function Fs(ss) {
      return ls(ss, ws)
    }

    function vs(ss) {
      return `#${ss.toString(16).padStart(6,"0")}`
    }

    function Us(ss) {
      const Qs = /^#?([0-9a-f]{6})$/i.exec(ss.trim());
      return Qs ? parseInt(Qs[1], 16) : null
    }
  },
  35691: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs,
      g: () => as
    });
    var Ts = fs(53),
      ws = fs(34),
      Ds = fs(35687),
      Ks = fs(35676);
    const ls = "crosshairCode";
    let Fs = null;
    const vs = new Set;

    function Us() {
      if (null === Fs) {
        var ss;
        const Qs = ws.k.getItem(ls);
        Fs = null !== (ss = "string" === typeof Qs ? (0, Ds.f)(Qs) : null) && void 0 !== ss ? ss : Ks.g
      }
      return Fs
    }

    function Hs(ss) {
      Fs = ss, (0, Ks.o)(ss) ? ws.k.removeItem(ls) : ws.k.setItem(ls, (0, Ds.j)(ss));
      for (const Qs of vs) Qs()
    }

    function as() {
      const [ss, Qs] = (0, Ts.useState)(Us);
      return (0, Ts.useEffect)((() => {
        const ss = () => {
          Qs(Us())
        };
        return ss(), fs = ss, vs.add(fs), () => {
          vs.delete(fs)
        };
        var fs
      }), []), ss
    }
  },
  35750: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      g: () => Ks,
      j: () => Ds
    });
    var Ts = fs(53);
    const ws = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var Qs;
        return null !== (Qs = this.inFlight.get(ss)) && void 0 !== Qs ? Qs : 0
      }
      setInFlight(ss, Qs) {
        this.getInFlight(ss) !== Qs && (this.inFlight.set(ss, Qs), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var Qs, fs;
        return null !== (Qs = null === (fs = this.landings.get(ss)) || void 0 === fs ? void 0 : fs.at(-1)) && void 0 !== Qs ? Qs : null
      }
      hasLanding(ss, Qs) {
        var fs, Ts;
        return null !== (fs = null === (Ts = this.landings.get(ss)) || void 0 === Ts ? void 0 : Ts.includes(Qs)) && void 0 !== fs && fs
      }
      addLanding(ss, Qs) {
        var fs;
        const Ts = null !== (fs = this.landings.get(ss)) && void 0 !== fs ? fs : [];
        return this.landings.set(ss, [...Ts, Qs]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== Qs))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function Ds(ss, Qs) {
      const [fs, Ds] = (0, Ts.useState)((() => ws.getInFlight(ss)));
      return (0, Ts.useLayoutEffect)((() => {
        const Qs = () => {
          Ds(ws.getInFlight(ss))
        };
        return Qs(), ws.subscribe(Qs)
      }), [ss]), Math.max(0, Qs - fs)
    }

    function Ks(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Ts.useLayoutEffect)((() => {
        if (fs) return ws.addLanding(ss, Qs.current)
      }), [ss, Qs, fs])
    }
  },
  35831: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      i: () => Ds
    });
    var Ts = fs(10361);
    let ws = {
      open: async () => {
        throw new Error(Ts.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Ds(ss) {
      ws = ss
    }

    function Ks() {
      return ws
    }
  },
  10361: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => vs,
      e: () => Us,
      g: () => Fs
    });
    var Ts = fs(28);
    const ws = 1500,
      Ds = 1e3,
      Ks = {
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
      ls = new Set(Object.values(Ks).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function Fs(ss) {
      return ss instanceof Error && ls.has(ss.message) ? ss.message : void 0
    }

    function vs(ss) {
      Ts.k.oU("hideBottomMessage", ss.text)
    }

    function Us(ss) {
      var Qs;
      const fs = null !== (Qs = ss.timeoutMs) && void 0 !== Qs ? Qs : "Error" === ss.type ? ws : Ds;
      Ts.k.oU("showBottomMessage", {
        message: ss.text,
        timeoutLength: fs,
        type: ss.type
      })
    }
  },
  35667: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      c: () => ws
    });
    var Ts = fs(20);

    function ws(ss, Qs) {
      return ss && !Qs
    }

    function Ds() {
      return ws(Ts.d.get("isTouchScreen"), Ts.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5822: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }

    function Ks(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  },
  35637: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return ss && !Qs
    }
    fs.d(Qs, {
      b: () => Ts
    })
  },
  35648: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(1384);

    function ws() {
      var ss, Qs;
      return null !== (ss = null === (Qs = screen.orientation) || void 0 === Qs ? void 0 : Qs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ds = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ws() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ws(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Ts.NA)(new Error("Game view size held for 60 s"))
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
        let Qs = !1;
        return () => {
          if (Qs && this.isHeld()) return null;
          const fs = ss();
          return Qs ||= null !== fs, fs
        }
      }
      onRelease(ss) {
        return this.resizers.add(ss), () => {
          this.resizers.delete(ss)
        }
      }
    }
  },
  35600: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => es,
      c: () => vs,
      f: () => As,
      g: () => Os
    });
    var Ts = fs(155),
      ws = fs(1338),
      Ds = fs(1272),
      Ks = fs(1192),
      ls = fs(1914);
    const Fs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function vs(ss) {
      return Fs[ss]
    }

    function Us(ss) {
      return (0, ls.c)(ss) ? "outdated" : ss instanceof Ts.d ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Hs(ss, Qs, fs) {
      return (0, Ks.postJsonWithMetricsCookiesAndJsonResponse)(`${Ds.clientSideServerUrls.indexUrl}${Qs}`, fs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", Qs, ss), {
        outcome: "failed",
        failure: Us(ss)
      })))
    }

    function as(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function Bs(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function Os(ss) {
      const Qs = await Hs(ss, "/index/name/random", {});
      return as(Qs) ? Qs : "err" in Qs ? Bs(Qs.err) : (ss.setPlayerName(Qs.name), {
        outcome: "changed",
        name: Qs.name
      })
    }
    async function As(ss, Qs) {
      const fs = await Hs(ss, "/index/name/update", {
        name: Qs
      });
      return as(fs) ? fs : "err" in fs ? Bs(fs.err) : fs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(Qs), {
        outcome: "changed",
        name: Qs
      })
    }

    function Ms(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Ts = 1 === Qs ? 1 : 10 ** (Qs - 1),
        Ds = String(Ts + Math.floor(fs() * (10 ** Qs - Ts)));
      return `${ss.slice(0,ws.h-Qs)}${Ds}`
    }
    const ys = [1, 2, 3, 4];
    async function es(ss, Qs) {
      const fs = await As(ss, Qs);
      if ("taken" !== fs.outcome) return fs;
      for (const Ts of ys) {
        const fs = Ms(Qs, Ts),
          ws = await As(ss, fs);
        if ("taken" !== ws.outcome) return ws
      }
      return {
        outcome: "taken"
      }
    }
  },
  35656: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      c: () => Fs
    });
    var Ts = fs(20);
    const ws = 24,
      Ds = "farNametags",
      Ks = 1e5;

    function ls() {
      var ss;
      return null === (ss = Ts.d.get("showDistantNametags")) || void 0 === ss || ss
    }

    function Fs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Ds),
          Qs = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(Qs) && Qs >= 0 ? Math.min(Qs, Ks) : null
      }()) && void 0 !== ss ? ss : ls() ? 0 : ws
    }
  },
  35770: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      f: () => Hs,
      i: () => Us
    });
    const Ts = .01,
      ws = .08,
      Ds = .01,
      Ks = 5,
      ls = 100,
      Fs = 40,
      vs = 800;

    function Us(ss, Qs, fs) {
      return {
        ...ss,
        alpha: ss.alpha - Qs * Ts,
        beta: Math.min(Math.PI - Ds, Math.max(Ds, ss.beta - fs * Ts))
      }
    }

    function Hs(ss) {
      const {
        canvas: Qs
      } = ss;
      let fs = null;
      const Ts = ss => {
          var Ts;
          fs = {
            pointer: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY
          }, null === (Ts = Qs.setPointerCapture) || void 0 === Ts || Ts.call(Qs, ss.pointerId)
        },
        Ds = Qs => {
          var Ts;
          const ws = ss.orbit;
          if ((null === (Ts = fs) || void 0 === Ts ? void 0 : Ts.pointer) !== Qs.pointerId || null === ws) return;
          const Ds = Qs.clientX - fs.x,
            Ks = Qs.clientY - fs.y;
          fs = {
            ...fs,
            x: Qs.clientX,
            y: Qs.clientY
          }, ss.setOrbit({
            ...Us(ws, Ds, Ks),
            radius: ws.radius
          })
        },
        Hs = ss => {
          var Qs;
          (null === (Qs = fs) || void 0 === Qs ? void 0 : Qs.pointer) === ss.pointerId && (fs = null)
        },
        as = Qs => {
          const fs = ss.orbit;
          if (null === fs) return;
          Qs.preventDefault();
          const Ts = Qs.deltaY * (Qs.deltaMode === WheelEvent.DOM_DELTA_LINE ? Fs : Qs.deltaMode === WheelEvent.DOM_DELTA_PAGE ? vs : 1),
            Ds = Math.min(ls, Math.max(Ks, fs.radius + Ts * ws));
          ss.setOrbit({
            ...fs,
            radius: Ds
          })
        };
      return Qs.style.touchAction = "none", Qs.addEventListener("pointerdown", Ts), Qs.addEventListener("pointermove", Ds), Qs.addEventListener("pointerup", Hs), Qs.addEventListener("pointercancel", Hs), Qs.addEventListener("wheel", as, {
        passive: !1
      }), () => {
        Qs.removeEventListener("pointerdown", Ts), Qs.removeEventListener("pointermove", Ds), Qs.removeEventListener("pointerup", Hs), Qs.removeEventListener("pointercancel", Hs), Qs.removeEventListener("wheel", as)
      }
    }
  },
  35659: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      f: () => Hs,
      h: () => Us
    });
    var Ts = fs(257),
      ws = fs(101),
      Ds = fs(125),
      Ks = fs(117),
      ls = fs(667);
    const Fs = new Set(["mali_bifrost"]);

    function vs() {
      if (ls.g) return;
      const ss = (0, ws.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss || (0, ls.c)("webgl_default")) return;
      if ("windows" === ss) return ss => "qualcomm" === (0, ws.normaliseGpuVendor)((0, Ks.b)(ss).vendor);
      const Qs = (0, Ds.l)(),
        fs = null === Qs ? (0, Ts.p)() : (0, Ts.g)(Qs.vendor, Qs.renderer);
      return null !== fs && Fs.has(fs) ? ss => (0, Ts.m)((0, Ks.b)(ss).vendor, fs) : void 0
    }

    function Us(ss, Qs) {
      return ss ? () => !0 : Qs()
    }
    async function Hs(ss) {
      try {
        const Qs = Us(ss, vs),
          fs = navigator.gpu;
        if (void 0 === Qs || void 0 === fs) return !1;
        const Ts = await (0, Ks.j)(fs, {
          seed: !1,
          compatibility: Qs
        });
        return "string" !== typeof Ts && Ts.compatibility && !(0, Ks.g)(Ts.adapter)
      } catch (Qs) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Qs), !1
      }
    }
  },
  35752: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ks
    });
    const Ts = [{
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

    function ws(ss) {
      let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ss) {
        if (!Number.isFinite(ss)) return "0";
        if (Math.abs(ss) < 100) {
          const Qs = ss < 0 ? "-" : "",
            fs = Math.abs(ss);
          return fs >= 10 ? `${Qs}${fs.toFixed(1).replace(/\.0$/,"")}` : `${Qs}${fs.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Qs = BigInt(Math.floor(ss))
      } else Qs = ss;
      const ws = Qs < 0n ? -Qs : Qs,
        Ds = Qs < 0n ? "-" : "",
        Ks = ws.toString();
      if (Ks.length <= fs) return `${Ds}${Ks}`;
      const ls = 3 * Math.floor((Ks.length - 1) / 3);
      if (ls < 3) return `${Ds}${Ks}`;
      if (ls > 3 * Ts.length) {
        const ss = Ks[0],
          Qs = Ks.slice(1, 3).replace(/0+$/, "");
        return `${Ds}${Qs?`${ss}.${Qs}`:ss}e${Ks.length-1}`
      }
      const {
        threshold: Fs,
        suffix: vs
      } = Ts[Ts.length - ls / 3], Us = ws / Fs, Hs = Number(1000n * (ws % Fs) / Fs), as = Number(Us) + Hs / 1e3;
      let Bs;
      return Bs = as >= 100 ? Math.floor(as).toString() : as >= 10 ? as.toFixed(1).replace(/\.0$/, "") : as.toFixed(2).replace(/\.?0+$/, ""), `${Ds}${Bs}${vs}`
    }
    const Ds = Ts.map((ss => {
      let {
        threshold: Qs,
        suffix: fs
      } = ss;
      return {
        threshold: Number(Qs),
        suffix: fs
      }
    })).filter((ss => {
      let {
        threshold: Qs
      } = ss;
      return Number.isFinite(Qs)
    }));

    function Ks(ss) {
      const Qs = Math.abs(ss),
        fs = ss < 0 ? "-" : "";
      for (const {
          threshold: Ts,
          suffix: ws
        }
        of Ds)
        if (Qs >= Ts) {
          const ss = Qs / Ts;
          if (ss >= 1e3) return `${fs}${Qs.toExponential(2).replace("e+","e")}`;
          let Ds;
          return Ds = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${fs}${Ds}${ws}`
        } return `${fs}${Qs}`
    }
  },
  35723: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us,
      f: () => as,
      h: () => Hs,
      j: () => Ks,
      m: () => vs,
      q: () => Fs
    });
    var Ts = fs(351);
    const ws = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Ds = {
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

    function Ks(ss) {
      var Qs;
      return null !== (Qs = Ds[ss]) && void 0 !== Qs ? Qs : {
        translationKey: ""
      }
    }
    const ls = {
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

    function Fs(ss) {
      return ws.includes(ss)
    }

    function vs(ss) {
      var Qs;
      return !0 === (null === ss || void 0 === ss || null === (Qs = ss.customAttributes) || void 0 === Qs ? void 0 : Qs.cannotEnchant)
    }

    function Us(ss, Qs) {
      const {
        max: fs
      } = ls[ss].at(-1);
      return Qs <= fs
    }

    function Hs(ss) {
      const Qs = Math.sin(ss / 80),
        fs = ss => {
          if (ss <= 0) return 0;
          if (ss > 1) return 1;
          let Qs = 0;
          const fs = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Ts = 0; Ts < fs.length; Ts++) {
            Qs += (Ts % 2 === 0 ? 1 : -1) * fs[Ts] * Math.pow(ss, 2 + Ts) / (2 + Ts)
          }
          return 72 * Qs
        },
        Ts = .3 - .78 * Qs,
        ws = .5 - .78 * Qs,
        Ds = .6 - .7 * Qs,
        Ks = .8 - .6 * Qs;
      let ls = fs(Ts),
        Fs = fs(ws) - ls,
        vs = fs(Ds) - Fs - ls,
        Us = fs(Ks) - vs - Fs - ls;
      Ts < .041 && (Fs /= 1 - ls, vs /= 1 - ls, Us /= 1 - ls, ls = 0), ws < .041 && (ls /= 1 - Fs, vs /= 1 - Fs, Us /= 1 - Fs, Fs = 0), Ds < .041 && (ls /= 1 - vs, Fs /= 1 - vs, Us /= 1 - vs, vs = 0), Ks < .041 && (ls /= 1 - Us, Fs /= 1 - Us, vs /= 1 - Us, Us = 0);
      return {
        commonProb: ls,
        uncommonProb: Fs,
        rareProb: vs,
        epicProb: Us,
        legendaryProb: 1 - (Us + vs + Fs + ls)
      }
    }

    function as(ss, Qs) {
      const {
        min: fs,
        max: ws
      } = ls[ss][Qs], Ds = Ts.b.sampleUniformIntDistribution(fs, ws, "includeMax");
      return {
        ...Hs(Ds),
        level: Ds
      }
    }
  },
  35707: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => ws,
      i: () => ls,
      j: () => Ds,
      n: () => Ks
    });
    const Ts = 4194304,
      ws = 16777216,
      Ds = 25,
      Ks = 4096,
      ls = 8192
  },
  35698: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      d: () => Fs,
      g: () => ws,
      h: () => ls,
      l: () => Ks,
      n: () => Us,
      p: () => vs,
      q: () => Hs
    });
    var Ts = fs(35707);
    const ws = "/v1/part",
      Ds = "/v1/finish",
      Ks = "/v1/release",
      ls = "/v1/relay",
      Fs = Ts.d,
      vs = 6e4,
      Us = 15e3;

    function Hs(ss) {
      return Math.ceil(ss / 16384 * 1e3)
    }
  },
  35685: () => {},
  35810: () => {},
  14266: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15470: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16900: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17427: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);