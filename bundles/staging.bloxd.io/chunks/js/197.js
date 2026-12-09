export const id = 197;
export const ids = [197, 259];
export const modules = {
  37263: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      EverythingMenu: () => jO
    });
    var Lt = ht(64),
      Rt = ht(77),
      At = ht(1330),
      bt = ht.n(At),
      Ut = ht(1679),
      Gt = ht(1418),
      et = ht(2566),
      kt = ht(1762),
      mt = ht(1339),
      Tt = ht(1504);

    function Ot(tt) {
      return !!tt.iconElement || !!tt.faIcon
    }

    function rt(tt) {
      let {
        items: pt,
        link: ht,
        onClick: Lt,
        selectedItemId: Rt,
        className: At,
        padStartsOnTab: rt = !0
      } = tt;
      const {
        t: ft
      } = (0, Gt.A)(), Kt = (0, mt.t)(), it = [];
      for (const bt of pt) {
        var qt;
        const tt = it[it.length - 1];
        var ot;
        if (tt && tt.title === (null !== (qt = bt.section) && void 0 !== qt ? qt : null)) tt.items.push(bt);
        else it.push({
          title: null !== (ot = bt.section) && void 0 !== ot ? ot : null,
          items: [bt]
        })
      }
      const It = Kt && pt.every(Ot);
      return (0, Tt.jsxs)("div", {
        className: bt()("MenuSideBarBody", At),
        "data-pad-tabs": "2",
        children: [it.map(((tt, pt) => {
          var ht;
          return (0, Tt.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [tt.title && (0, Tt.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: ft(tt.title)
            }), tt.items.map((tt => {
              var pt;
              const ht = Ot(tt);
              return (0, Tt.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Rt === tt.id ? "true" : void 0,
                "data-pad-default-focus": rt && Rt === tt.id || void 0,
                className: bt()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Rt === tt.id
                }),
                onClick: () => {
                  Lt(tt.id)
                },
                children: [ht && (0, Tt.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (pt = tt.iconElement) && void 0 !== pt ? pt : (0, Tt.jsx)(Ut.e, {
                    name: tt.faIcon
                  })
                }), (!Kt || !ht) && (0, Tt.jsx)("div", {
                  children: ft(tt.title)
                }), tt.redDot && (0, Tt.jsx)(et.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, tt.id)
            }))]
          }, null !== (ht = tt.title) && void 0 !== ht ? ht : pt)
        })), ht && (0, Tt.jsxs)("div", {
          ...(0, kt._)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": It ? ft(ht.title) : void 0,
          title: It ? ft(ht.title) : void 0,
          onClick: ht.onClick,
          children: [(0, Tt.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Tt.jsx)(Ut.e, {
              name: ht.faIcon
            })
          }), !It && (0, Tt.jsx)("div", {
            children: ft(ht.title)
          }), !It && (0, Tt.jsx)(Ut.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var ft = ht(6501);

    function Kt(tt) {
      let {
        columnRef: pt,
        shown: ht = !0,
        ...Rt
      } = tt;
      const At = (0, Lt.useRef)(null),
        {
          before: Gt,
          after: et
        } = (0, ft.e)(At, "y");
      return (0, Lt.useLayoutEffect)((() => {
        const tt = At.current,
          pt = tt.querySelector(".ActiveMenuSideBarBodyTab");
        if (!pt || 0 === tt.clientHeight) return;
        const ht = parseFloat(getComputedStyle(tt).scrollPaddingTop) || 0,
          Lt = tt.getBoundingClientRect(),
          Rt = pt.getBoundingClientRect();
        Rt.top < Lt.top + ht ? tt.scrollTop -= Lt.top + ht - Rt.top : Rt.bottom > Lt.bottom - ht && (tt.scrollTop += Rt.bottom - (Lt.bottom - ht))
      }), [Rt.selectedItemId, ht]), (0, Tt.jsxs)("div", {
        ref: pt,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, Tt.jsx)("div", {
          ref: At,
          className: bt()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: Gt,
            MenuSidebarScrollMoreBelow: et
          }),
          children: (0, Tt.jsx)(rt, {
            ...Rt
          })
        }), et && (0, Tt.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, Tt.jsx)(Ut.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var it = ht(3686),
      qt = ht(1345),
      ot = ht(3941),
      It = ht(4547),
      Qt = ht(97),
      Yt = ht(2391),
      Bt = ht(3853),
      Dt = ht(3858),
      Mt = ht(2084),
      Ct = ht(1771),
      jt = ht(7327),
      lt = ht(22),
      Xt = ht(37269);

    function st(tt) {
      let {
        setApplySettingsCallback: pt
      } = tt;
      const {
        clientEscMenuOptions: ht
      } = (0, lt.l)(["clientEscMenuOptions"]), [Rt, At] = (0, Lt.useState)(!1), [bt, Ut] = (0, Lt.useState)(!1), [Gt, et] = (0, Lt.useState)(6400), [mt, Ot] = (0, Lt.useState)(3600), [rt, ft] = (0, Lt.useState)(!1), [Kt, it] = (0, Lt.useState)(!1);

      function qt(tt) {
        const pt = "screenshot" === tt ? Ut : At;
        pt(!0);
        const ht = rt ? "normals" : Kt ? "depth" : null;
        Xt.devTools.downloadScene(tt, {
          width: Gt,
          height: mt,
          colouring: ht
        }).catch((tt => {
          console.error("Couldn't download the scene", tt)
        })).finally((() => {
          pt(!1)
        }))
      }
      return (0, Tt.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Tt.jsx)(jt.c, {
          label: "Disable Ambient Occlusion",
          checked: ht.disableAmbientOcclusion,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              disableAmbientOcclusion: tt
            }), pt((() => jt.n))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Xt.devTools.supports("ambientLight") && (0, Tt.jsx)(jt.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: ht.ambientLightIntensity,
          onChange: tt => {
            Xt.devTools.setAmbientLightIntensity(tt).then((() => {
              lt.b.setClientEscMenuOptions({
                ambientLightIntensity: tt
              })
            })).catch((tt => {
              console.error("Couldn't set the ambient light", tt)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Xt.devTools.supports("weaponRaycasts") && (0, Tt.jsx)(jt.c, {
          label: "Show Weapon Raycasts",
          checked: ht.showWeaponRaycasts,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              showWeaponRaycasts: tt
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), Xt.devTools.supports("sceneDownload") && (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Tt.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Tt.jsx)(jt.c, {
              label: "Apply normal-based coloring",
              checked: rt,
              onClick: tt => {
                ft(tt), tt && it(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Tt.jsx)(jt.c, {
              label: "Apply depth-based coloring",
              checked: Kt,
              onClick: tt => {
                it(tt), tt && ft(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Tt.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Tt.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Tt.jsx)(Mt.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (tt, pt) => {
                  const ht = parseInt(tt) || 6400;
                  et(ht)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Gt.toString()
              }), (0, Tt.jsx)("span", {
                children: "X"
              }), (0, Tt.jsx)(Mt.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (tt, pt) => {
                  const ht = parseInt(tt) || 3600;
                  Ot(ht)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: mt.toString()
              })]
            }), (0, Tt.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Tt.jsxs)(kt.e, {
                onClick: () => {
                  qt("screenshot")
                },
                disabled: bt,
                children: [bt && (0, Tt.jsx)(Ct.b, {}), "Download Screenshot"]
              }), (0, Tt.jsxs)(kt.e, {
                onClick: () => {
                  qt("glb")
                },
                disabled: Rt,
                children: [Rt && (0, Tt.jsx)(Ct.b, {}), "Download GLB"]
              })]
            })]
          }), (0, Tt.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var dt = ht(5152),
      Wt = ht(781),
      ut = ht(1348),
      Pt = ht(6654),
      gt = ht(37277),
      Ft = ht(4423),
      nt = ht(4441),
      vt = ht(1847),
      Zt = ht(1479),
      yt = ht(750),
      Nt = ht(2532),
      wt = ht(2634),
      xt = ht(1823),
      Ht = ht(432),
      Vt = ht(696),
      ct = ht(3864),
      zt = ht(2494);
    const Et = "store:retiredRankEnds";

    function St(tt) {
      let {
        until: pt,
        className: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Rt
      } = (0, Gt.A)(), At = new Date(pt).toLocaleDateString((0, Gt.p)(Rt.code, Et), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, Tt.jsx)("span", {
        className: ht,
        children: Lt(Et, {
          date: At
        })
      })
    }
    var Jt = ht(1441),
      tp = ht(707),
      pp = ht(4331),
      hp = ht(1631),
      Lp = ht(4269),
      Rp = ht(4617);

    function Ap(tt) {
      let {
        preview: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), Lt = (0, Rp.i)(pt, "store:retiredRankRefundText"), Rt = pt.premiumCurrency.toLocaleString();
      return (0, Tt.jsx)(Tt.Fragment, {
        children: ht("store:retiredRankRefundText", {
          time: Lt,
          amount: Rt,
          superFriendLimit: (0, Jt.d)([Vt.q.rank]),
          friendLimit: (0, Jt.d)([])
        })
      })
    }

    function bp(tt, pt) {
      hp.NotificationProvider.showAlertPopup({
        title: tt,
        textOpts: pt,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Up(tt, pt, ht) {
      const Lt = pt instanceof tp.b ? pt.errorMessageForUser : null;
      null === Lt && console.error(`Retired rank refund: ${tt} failed:`, pt), bp(null !== Lt && void 0 !== Lt ? Lt : ht)
    }

    function Gp(tt) {
      let {
        className: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), [Rt, At] = (0, Lt.useState)(!1);
      return (0, Tt.jsx)(kt.h, {
        className: pt,
        loading: Rt,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          At(!0), async function() {
            let tt;
            try {
              tt = await (0, pp.f)()
            } catch (pt) {
              return void Up("loading the preview", pt, "store:rankCheckFailed")
            }
            if (!0 === await hp.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Tt.jsx)(Ap, {
                  preview: tt
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const tt = await (0, pp.l)();
              (await ut.userContextManager.getCurrentUserContext()).setRanks(tt.ranks), Lp.premiumCurrencyWalletStore.refresh(), bp("store:retiredRankRefunded", {
                title: {
                  amount: tt.premiumCurrency.toLocaleString()
                }
              })
            } catch (pt) {
              Up("refunding", pt, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            At(!1)
          }))
        },
        children: ht("store:retiredRankRefund")
      })
    }
    var ep = ht(4429),
      kp = ht(2477),
      mp = ht(4366),
      Tp = ht(2486),
      Op = ht(1166),
      rp = ht(4354);
    const fp = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function Kp(tt, pt) {
      return null !== pt && void 0 !== pt ? pt : mp.k[tt]
    }

    function ip(tt, pt) {
      let {
        store: ht,
        managementUrl: Lt
      } = tt;
      if (!(0, mp.g)(ht)) return null;
      return {
        store: ht,
        url: ht === pt || !(0, Tp.b)(pt) ? Kp(ht, Lt) : null
      }
    }
    async function qp() {
      try {
        return function(tt) {
          const pt = new Map;
          for (const {
              store: ht,
              status: Lt,
              autoRenewStatus: Rt,
              managementUrl: At
            }
            of Object.values(tt.subscriptions)) !(0, mp.g)(ht) || (0, mp.h)(Lt) || "willNotRenew" === Rt || pt.has(ht) || pt.set(ht, Kp(ht, At));
          return Array.from(pt, (tt => {
            let [pt, ht] = tt;
            return {
              store: pt,
              managementUrl: ht
            }
          }))
        }(await (0, Op.l)((0, rp.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (tt) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", tt), null
      }
    }
    var op = ht(4372),
      Ip = ht(131),
      Qp = ht(2623),
      Yp = ht(1994),
      Bp = ht(1460),
      Dp = ht(4149),
      Mp = ht(4390);

    function Cp(tt, pt, ht) {
      const Lt = Vt.m[(0, Vt.i)(Vt.m, pt)],
        Rt = void 0 === Lt ? void 0 : (0, Ip.b)(tt.entitlements, Lt.entitlementId);
      return void 0 === Rt || null === Rt.expiresAt || (0, mp.f)(Rt) <= ht ? null : Rt.willRenew && null === Rt.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Rt.expiresAt, ht)
      } : {
        renews: !1,
        at: (0, mp.f)(Rt)
      }
    }
    var jp = ht(4346);
    const lp = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function Xp() {
      (0, Qp.f)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function sp() {
      try {
        var tt;
        const {
          offering: pt
        } = await (0, rp.getBillingClient)().getOfferings((0, ct.l)(Vt.d.id).placementId);
        return null !== (tt = null === pt || void 0 === pt ? void 0 : pt.packages.find(jp.isPricedPackage)) && void 0 !== tt ? tt : null
      } catch (pt) {
        return console.warn("Billing: loading the rank plan's price failed:", pt), null
      }
    }

    function dp(tt) {
      const {
        userContext: pt
      } = (0, qt.d)(), {
        superRankInfo: ht
      } = pt, Rt = (0, kp.usePurchasesAllowed)(), At = (0, Ht.Oc)(ht), bt = tt && Rt && (At || pt.ranksMayChange), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(!1), [Ot, rt] = (0, Lt.useState)(null);
      (0, Lt.useEffect)((() => {
        if (!bt) return;
        let tt = !1;
        const ht = () => {
          Promise.all([(0, rp.getBillingClient)().getSubscriptions(), sp()]).then((ht => {
            let [Lt, Rt] = ht;
            tt || (Gt({
              for: pt,
              answer: Lt,
              pkg: Rt
            }), kt(!1))
          }), (pt => {
            console.error("Billing: loading the player's subscriptions failed:", pt), tt || kt(!0)
          }))
        };
        ht();
        const Lt = Yp.c.addRefetchListener("billing", ht);
        return () => {
          tt = !0, Lt()
        }
      }), [bt, pt]);
      const ft = bt && At && null !== Ut && Ut.for === pt ? function(tt, pt, ht, Lt) {
        var Rt;
        const {
          customerInfo: At,
          actions: bt
        } = tt, Ut = Vt.m[(0, Vt.i)(Vt.m, pt)], Gt = void 0 === Ut ? void 0 : (0, Ip.b)(At.entitlements, Ut.entitlementId), et = Cp(At, pt, Lt);
        if (void 0 === Gt || null === et) return null;
        const kt = Object.entries(At.subscriptions).find((tt => {
          let [, pt] = tt;
          return pt.productId === Gt.productId && pt.store === Gt.store && !(0, mp.h)(pt.status)
        }));
        if (void 0 === kt) return null;
        const [mt, Tt] = kt, Ot = (0, kp.getBillingStore)(), rt = (null === ht || void 0 === ht ? void 0 : ht.productId) === Tt.productId && Tt.store === Ot;
        return {
          key: mt,
          tierId: pt,
          info: Tt,
          actions: null !== (Rt = (0, Ip.b)(bt, mt)) && void 0 !== Rt ? Rt : lp,
          date: et,
          pkg: rt ? ht : null,
          storePage: ip(Tt, Ot)
        }
      }(Ut.answer, ht.tier, Ut.pkg, Date.now()) : null;

      function Kt() {
        return !(0, kp.sessionActsForAccount)(pt) && (Xp(), !0)
      }

      function it(tt) {
        tt instanceof op.d && "loginRequired" === tt.code ? Xp() : rt(function(tt) {
          return tt instanceof op.d && "storeUnavailable" === tt.code ? (console.warn("Billing: the store didn't take a subscription change:", tt), "store:subscriptionStoreUnavailable") : tt instanceof op.d && "subscriptionActionUnavailable" === tt.code ? (console.warn("Billing: a subscription action billing no longer offers:", tt), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", tt), "store:subscriptionChangeFailed")
        }(tt))
      }
      return {
        subscription: ft,
        loadFailed: bt && At && et,
        busy: mt,
        errorKey: Ot,
        change: async function(tt, ht) {
          if (null === ft || mt || Kt()) return;
          if (void 0 !== ht && !await ht()) return;
          Tt(!0), rt(null);
          const Lt = (0, rp.getBillingClient)();
          try {
            const ht = await ("cancel" === tt ? Lt.cancelSubscription(ft.key) : Lt.resumeSubscription(ft.key));
            Gt({
              for: pt,
              answer: ht,
              pkg: ft.pkg
            }), (0, Mp.f)()
          } catch (Rt) {
            it(Rt)
          } finally {
            Tt(!1)
          }
        },
        openManagePage: async function() {
          if (null === ft || mt || Kt()) return;
          const tt = (0, Wt.isDiscordClient)() ? null : window.open("", "_blank");
          Tt(!0), rt(null);
          try {
            const pt = await (0, rp.getBillingClient)().subscriptionManagementUrl(ft.key, Bp.f.get().getCurrentLanguageCode());
            null === tt ? await (0, Dp.j)(pt) : (tt.opener = null, tt.location.href = pt)
          } catch (pt) {
            null === tt || void 0 === tt || tt.close(), it(pt)
          } finally {
            Tt(!1)
          }
        }
      }
    }
    var Wp = ht(4559);

    function Pp(tt, pt) {
      return new Date(tt).toLocaleDateString(pt, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function gp(tt) {
      var pt;
      let {
        showing: ht,
        className: Lt
      } = tt;
      const {
        t: Rt,
        selectedLanguage: At
      } = (0, Gt.A)(), {
        subscription: et,
        loadFailed: mt,
        busy: Ot,
        errorKey: rt,
        change: ft,
        openManagePage: Kt
      } = dp(ht);
      if (mt) return (0, Tt.jsx)("div", {
        className: bt()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Lt),
        children: Rt("store:subscriptionLoadFailed")
      });
      if (null === et) return null;
      const {
        date: it,
        info: qt,
        actions: ot,
        pkg: It,
        storePage: Qt
      } = et, Yt = it.renews ? "store:renewsOn" : "store:endsOn", Bt = Pp(it.at, (0, Gt.p)(At.code, Yt)), Dt = Rt((0, ct.l)(et.tierId).nameKey), Mt = null !== qt.billingIssueDetectedAt, Ct = null === Qt ? null : Rt("store:manageInStore", {
        store: fp[Qt.store]
      }), jt = null !== (pt = null === Qt || void 0 === Qt ? void 0 : Qt.url) && void 0 !== pt ? pt : null;
      return (0, Tt.jsxs)("div", {
        className: bt()("RankSubscriptionManage", Lt),
        children: [(0, Tt.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Rt(Yt, {
            date: Bt
          }), it.renews && null !== It && (0, kp.subscriptionsSold)() && (0, Tt.jsxs)(Tt.Fragment, {
            children: [" \xb7 ", Rt("store:pricePerMonth", {
              price: (0, Wp.g)(It)
            })]
          })]
        }), Mt && (0, Tt.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Tt.jsx)(Ut.e, {
            name: "triangle-exclamation"
          }), " ", Rt("store:paymentFailing", {
            rank: Dt
          })]
        }), null !== Ct && null === jt && (0, Tt.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Ct
        }), (0, Tt.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== jt && (0, Tt.jsx)(kt.h, {
            onClick: () => {
              (0, Dp.j)(jt).catch((() => {}))
            },
            children: Ct
          }), ot.manage && (0, Tt.jsx)(kt.h, {
            disabled: Ot,
            onClick: () => {
              Kt()
            },
            children: Rt(Mt ? "store:updatePayment" : "payments:manageSubscription")
          }), ot.resume && (0, Tt.jsx)(kt.e, {
            loading: Ot,
            onClick: () => {
              ft("resume")
            },
            children: Rt("store:resumeSubscription")
          }), ot.cancel && (0, Tt.jsx)(kt.J, {
            loading: Ot,
            onClick: () => {
              ft("cancel", (() => async function(tt, pt, ht) {
                const Lt = Date.now() >= tt.info.currentPeriodEnd;
                return !0 === await hp.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Lt ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: pt
                    },
                    subtitle: {
                      rank: pt,
                      date: ht
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(et, Dt, Pp(qt.currentPeriodEnd, (0, Gt.p)(At.code, "store:cancelKeepsUntil")))))
            },
            children: Rt("store:cancelSubscription")
          })]
        }), null !== rt && (0, Tt.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Rt(rt)
        })]
      })
    }
    var Fp = ht(2876),
      np = ht(4304),
      vp = ht(4276);

    function Zp(tt) {
      const {
        t: pt,
        selectedLanguage: ht
      } = (0, Gt.A)(), {
        userContext: Rt
      } = (0, qt.d)(), {
        superRankInfo: At
      } = Rt, bt = (0, kp.usePurchasesAllowed)(), Ut = tt && ((0, Ht.Oc)(At) || Rt.ranksMayChange) && bt, {
        accountId: et,
        data: kt
      } = (0, vp.f)(Mp.d, Ut);
      if ((0, Lt.useEffect)((() => {
          if (Ut) return Mp.d.watchAccount(), Yp.c.addRefetchListener("billing", ((tt, pt) => {
            "reconnected" === tt ? Mp.d.refreshAfterReconnect(pt) : Mp.d.refresh()
          }))
        }), [Ut]), !Ut || !(0, Ht.Oc)(At) || null === kt || et !== Rt.whamm) return null;
      const mt = Cp(kt, At.tier, Date.now());
      if (null === mt) return null;
      const Tt = mt.renews ? "store:renewsOn" : "store:endsOn",
        Ot = (0, Gt.i)(ht.code, Tt, mt.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        rt = (0, kp.getBillingStore)(),
        ft = null !== rt && (0, mp.g)(rt) ? function(tt, pt) {
          const ht = Object.values(tt.subscriptions).find((tt => tt.store === pt && !(0, mp.h)(tt.status)));
          return void 0 === ht ? null : Kp(pt, ht.managementUrl)
        }(kt, rt) : null;
      return {
        text: pt(Tt, {
          date: Ot
        }),
        manageUrl: ft
      }
    }
    var yp = ht(4705),
      Np = ht(4771);

    function wp(tt) {
      let {
        subscribable: pt,
        days: ht,
        price: Rt,
        buying: At,
        onBuyDays: bt
      } = tt;
      const {
        t: Ut
      } = (0, Gt.A)(), [et, mt] = (0, Lt.useState)(kp.subscriptionsSold), Ot = pt && et;
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [pt && (0, Tt.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, Tt.jsx)(Np.c, {
            onOfferedChange: mt,
            source: "accountSettings"
          })
        }), Ot && (0, Tt.jsx)(yp.c, {
          days: ht,
          price: Rt,
          disabled: At,
          onClick: bt
        }), !Ot && (0, Tt.jsxs)(kt.m, {
          className: "AccountSettingsSuperRankProlong",
          loading: At,
          onClick: bt,
          children: [(0, Tt.jsx)(ct.g, {}), Ut("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: ht,
            price: Rt
          })]
        })]
      })
    }
    var xp = ht(37285),
      Hp = ht(1797),
      Vp = ht(5079),
      cp = ht(3905);

    function zp(tt) {
      let {
        showing: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), {
        data: Lt,
        failed: Rt
      } = (0, vp.f)(Vp.f, pt);
      return 0 === (null === Lt || void 0 === Lt ? void 0 : Lt.length) || null === Lt && !Rt ? null : (0, Tt.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Tt.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ht("paymentHistory:title")
        }), null === Lt && Rt && (0, Tt.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ht("paymentHistory:loadFailed")
        }), null !== Lt && (0, Tt.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Lt.map((tt => (0, Tt.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Tt.jsx)(cp.c, {
              entry: tt
            }), (0, Tt.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Tt.jsx)("div", {
                children: (0, cp.h)(ht, tt)
              }), (0, Tt.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(tt.at).toLocaleDateString(), "number" === typeof tt.orderId && ` \xb7 ${ht("paymentHistory:order",{orderId:tt.orderId})}`]
              })]
            })]
          }, (0, Vp.b)(tt))))
        })]
      })
    }
    var ap = ht(4774),
      Ep = ht(1452),
      Sp = ht(1429),
      Jp = ht(1605),
      th = ht(424),
      ph = ht(4094);
    const hh = {
      appStore: {
        name: fp.appStore,
        ...th.dc.appStore
      },
      googlePlay: {
        name: fp.googlePlay,
        ...th.dc.googlePlay
      },
      discord: {
        name: fp.discord,
        ...th.dc.discord
      }
    };

    function Lh(tt) {
      let {
        warning: pt,
        subscriptions: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return null !== ht && 0 === ht.length ? (0, Tt.jsx)(Tt.Fragment, {
        children: Lt(pt)
      }) : (0, Tt.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Lt(pt), null === ht && (0, Tt.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Lt("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== ht && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Lt("auth:deleteAccountStoreSubscriptions")
          }), (0, Tt.jsx)(ph.e, {
            className: "DeleteAccountSubtitleLinks",
            links: ht.map((tt => {
              let {
                store: pt,
                managementUrl: ht
              } = tt;
              return {
                ...hh[pt],
                url: ht
              }
            }))
          })]
        })]
      })
    }

    function Rh(tt) {
      let {
        deletion: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, Gt.A)(), Rt = tt => null === tt ? "" : (0, Gt.i)(Lt.code, pt.message, tt, {
        dateStyle: "medium"
      });
      return (0, Tt.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [ht(pt.message, {
          date: Rt(pt.erasesAt),
          until: Rt(pt.keptUntil),
          reviewDate: Rt(pt.reviewAt)
        }), (0, Tt.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: ht("auth:accountDeletionFooter")
        })]
      })
    }
    var Ah = ht(6672);

    function bh(tt) {
      let {
        showing: pt
      } = tt;
      const {
        userContext: ht,
        isUserContextUpdating: Rt
      } = (0, qt.d)(), {
        t: At
      } = (0, Gt.A)(), [bt, Ut] = (0, Lt.useState)(!1), [et, mt] = (0, Lt.useState)(null), [Ot, rt] = (0, Lt.useState)(null), ft = (0, Lt.useRef)(pt);
      (0, Lt.useEffect)((() => (ft.current = pt, () => {
        ft.current = !1
      })), [pt]);
      const Kt = Rt || bt,
        it = bt || Rt && (null === Ot || void 0 === Ot ? void 0 : Ot.account) === ht.whamm;
      return (0, Tt.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Tt.jsxs)(kt.J, {
          onClick: async function() {
            if (!bt) {
              Ut(!0);
              try {
                const tt = await async function() {
                  const [tt, pt] = await Promise.all([qp(), Gh(ht)]);
                  if (!ft.current) return Ep.d.ok();
                  const Lt = (0, Zt.b)(ht.getPlayerName(), !Qt.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await hp.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Lt
                        }
                      },
                      subtitle: (0, Tt.jsx)(Lh, {
                        warning: Uh(ht.hasLogin(), pt),
                        subscriptions: tt
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: pt ? At("auth:deleteAccountTypedConfirm", {
                        playerName: Lt
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Ep.d.ok();
                  const Rt = await (0, ut.postJsonWithMetricsCookiesAndJsonResponse)(`${Sp.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: lt.b.get("gameState")
                  }, {
                    retries: 3
                  }, ht.getMetricsCookies());
                  if (Rt.error) return Ep.d.error(Rt.error);
                  const {
                    deletion: bt
                  } = Rt;
                  await hp.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Tt.jsx)(Rh, {
                      deletion: bt
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Wt.isDiscordClient)() && (await Jp.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return Ah.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), rt({
                    account: ht.whamm
                  }), (0, Pt.e)(ht.whamm, {
                    keepStoredGuest: !0
                  }), Ep.d.ok()
                }(), pt = tt.isError() ? tt.asError().message : null;
                mt(pt)
              } catch (tt) {
                console.error("Failed to delete account:", tt), mt(At("auth:genericDeleteAccountError"))
              }
              Ut(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Kt,
          children: [it && (0, Tt.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Tt.jsx)(Ct.b, {})
          }), At("auth:deleteAccount")]
        }), et && (0, Tt.jsx)("div", {
          className: "DeleteAccountError",
          children: et
        })]
      })
    }

    function Uh(tt, pt) {
      return (0, Wt.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : tt ? "auth:deleteAccountLossWarning" : pt ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Gh(tt) {
      try {
        const {
          accountCreatedAt: pt
        } = await (0, Op.l)(xt.d.getPlayerProfile(tt, {
          lowerCaseName: tt.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== pt && Date.now() - pt >= 7 * Ht.g
      } catch (pt) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", pt), !0
      }
    }
    var eh = ht(4878),
      kh = ht(6004),
      mh = ht(5997);

    function Th(tt) {
      let {
        showing: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), {
        data: Lt,
        failed: Rt
      } = (0, vp.f)(eh.c, pt), At = null === Lt ? null : (0, eh.d)(Lt);
      return (0, Tt.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Tt.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ht("settingsMenu:blockedAndIgnoredPlayers")
        }), null === At && !Rt && (0, Tt.jsx)(Ct.b, {}), null === At && Rt && (0, Tt.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [ht("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Tt.jsx)(kt.e, {
            className: "SmallTextLight",
            onClick: () => {
              eh.c.refresh()
            },
            children: ht("general:tryAgain")
          })]
        }), 0 === (null === At || void 0 === At ? void 0 : At.length) && (0, Tt.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: ht("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== At && At.length > 0 && (0, Tt.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: At.map((tt => {
            let {
              name: pt,
              exclusion: Lt
            } = tt;
            const Rt = mh.f[Lt];
            return (0, Tt.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Tt.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: pt
              }), (0, Tt.jsx)(kt.h, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, kh.g)(Rt, pt, {
                    chatMessage: null
                  })
                },
                children: ht(mh.j[Rt].text)
              })]
            }, pt)
          }))
        })]
      })
    }
    const Oh = (0, Lt.memo)((function(tt) {
      var pt, ht;
      let {
        showing: Rt,
        inGame: At
      } = tt;
      const {
        t: et,
        selectedLanguage: mt
      } = (0, Gt.A)(), {
        hideSocialLocationFrom: Ot
      } = (0, lt.l)(["hideSocialLocationFrom"]), rt = (0, kp.usePurchasesAllowed)(), ft = (0, ap.g)();
      (0, ep.f)();
      const Kt = (0, it.e)(),
        {
          userContext: ot,
          isUserContextUpdating: It
        } = (0, qt.d)(),
        [Yt, Bt] = (0, Lt.useState)(null !== (pt = ot.getPlayerName()) && void 0 !== pt ? pt : ""),
        [Dt, Xt] = (0, Lt.useState)(null),
        st = (0, Ht.uc)((0, Gt.p)(mt.code, "general:timeLeft"), ot.superRankInfo),
        Et = null === (ht = Zp(Rt)) || void 0 === ht ? void 0 : ht.text,
        tp = Date.now(),
        pp = (0, zt.g)(tp),
        hp = (0, ct.t)(tp),
        Lp = (0, zt.d)(tp),
        Rp = (0, ct.l)(pp.id),
        {
          purchasing: Ap,
          error: bp,
          purchase: Up
        } = (0, Ft.c)(nt.c),
        mp = Lp && (0, Tt.jsxs)(kt.m, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, np.b)({
              productId: hp.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Tt.jsx)(ct.g, {}), et(Rp.giftKey)]
        }),
        Tp = (0, ct.i)(ot.getPlayerRanks(), tp),
        Op = (0, ct.o)(ot.superRankInfo, tp),
        rp = pp.id !== Vt.q.id || (0, Ht.Oc)(ot.superRankInfo),
        fp = rp && !Tp && (0, Ht.Oc)(ot.superRankInfo) ? ot.superRankInfo : null,
        Kp = st ? et("general:timeLeft", {
          time: st
        }) : !(rp && rt) && Et,
        [ip, qp] = (0, Lt.useState)(!1),
        [op, Ip] = (0, Lt.useState)(!1),
        Qp = (0, Lt.useRef)(null),
        Yp = (0, Lt.useRef)(null);
      (0, dt.b)(Yp, At);
      const Bp = (0, Lt.useRef)(null),
        Dp = (0, Nt.h)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Mp = ot !== ut.NULL_USER_CONTEXT && !ot.isLoggedIn(),
        Cp = Mp && 0 !== (null === Dp || void 0 === Dp ? void 0 : Dp.length),
        jp = Mp && !ot.hasLogin(),
        [lp, Xp] = (0, Lt.useState)([]),
        [sp, dp] = (0, Lt.useState)(!1),
        Wp = ot.playerHasRank("youtuber"),
        Pp = (0, Lt.useCallback)((() => xt.d.getPlayerProfile(ot, {
          lowerCaseName: ot.getPlayerName().toLowerCase()
        }).then((tt => {
          Xp(tt.socialLinks)
        })).catch((tt => {
          console.error("Failed to refresh social links", tt)
        }))), [ot]);

      function vp(tt) {
        tt !== Yt && ((0, Zt.f)(tt) ? (tt = (0, Zt.g)(tt), Xt(et("homePage:nameCharacters"))) : Xt(null), Qp.current && (Qp.current.value = tt), Bt(tt))
      }
      return (0, Lt.useEffect)((() => (!0 === Rt ? (clearInterval(Bp.current), Bp.current = setInterval(Kt, 1e3)) : clearInterval(Bp.current), () => {
        clearInterval(Bp.current)
      })), [Rt, Kt]), (0, Lt.useEffect)((() => {
        var tt;
        Bt(null !== (tt = ot.getPlayerName()) && void 0 !== tt ? tt : "")
      }), [ot]), (0, Lt.useEffect)((() => {
        if (!Rt || !Wp || It) return;
        let tt = !1;
        return dp(!0), Xp([]), xt.d.getPlayerProfile(ot, {
          lowerCaseName: ot.getPlayerName().toLowerCase()
        }).then((pt => {
          tt || Xp(pt.socialLinks)
        })).catch((tt => {
          console.error("Failed to load social links", tt)
        })).finally((() => {
          tt || dp(!1)
        })), () => {
          tt = !0
        }
      }), [Rt, Wp, It, ot]), (0, Tt.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [At && (0, Tt.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: et("settingsMenu:accountSettingsInGameWarning")
        }), (0, Tt.jsxs)("div", {
          ref: Yp,
          className: bt()("AccountSettingsLockable", {
            AccountSettingsLocked: At
          }),
          "data-pad-ignore": At || void 0,
          children: [(0, Tt.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, Tt.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [et("homePage:discordNamePopupTitle"), (0, Tt.jsxs)(vt.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, yt.k)({
                  name: ot.getPlayerName()
                }),
                onClick: () => {
                  lt.b.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, Tt.jsx)(Ut.e, {
                  name: "arrow-up-right-from-square"
                }), " ", et("profileCard:viewProfile")]
              })]
            }), (0, Tt.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, Tt.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [Qt.featureFlags.canChangeName && (0, Tt.jsx)(Mt.b, {
                  className: "EnterName",
                  placeholderText: et("homePage:enterName"),
                  maxLength: Zt.d,
                  defaultValue: Yt,
                  onValueChange: tt => {
                    vp(tt)
                  },
                  forcedText: ip || !Qt.featureFlags.canChangeName ? Yt : null,
                  blurOnEnter: !0,
                  domRef: Qp
                }), (0, Tt.jsx)(kt.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    vp((0, Zt.c)())
                  },
                  children: (0, Tt.jsx)(Ut.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !Qt.featureFlags.canChangeName && (0, Tt.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Zt.b)(Yt, !Qt.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, Tt.jsx)(kt.e, {
                className: "ChooseNameButton",
                disabled: ip || Yt === ot.getPlayerName(),
                onClick: () => {
                  Yt.length < Zt.e ? Xt(et("homePage:changeNameMinLengthError", {
                    length: Zt.e
                  })) : Yt.length > Zt.d ? Xt(et("homePage:changeNameMaxLengthError", {
                    length: Zt.d
                  })) : (qp(!0), Xt(null), (0, gt.e)(ot, Yt).then((tt => {
                    qp(!1), "taken" === tt.outcome ? Xt(et("homePage:nameTaken")) : "refused" === tt.outcome ? Xt(tt.message) : "failed" === tt.outcome && Xt(et((0, gt.d)(tt.failure)))
                  })))
                },
                children: et("general:choose")
              })]
            }), Dt && (0, Tt.jsx)("div", {
              className: "ChooseAccNameError",
              children: Dt
            })]
          }), (0, Tt.jsx)(jt.c, {
            label: (() => {
              if ((0, Jt.q)(Ot)) {
                const tt = (0, Gt.p)(mt.code, "general:timeLeft"),
                  pt = (0, Ht.ib)(tt, Date.now(), Ot + Jt.o);
                return `${et("settingsMenu:hideSocialLocation")} (${et("general:timeLeft",{time:pt})})`
              }
              return et("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const tt = !(0, Jt.q)(Ot);
              (0, Hp.reportAnalyticsClick)({
                id: "social.hide_location",
                value: tt ? "on" : "off"
              }), Ip(!0), xt.d.setHideSocialLocation(ot, tt).then((() => {
                lt.b.set({
                  hideSocialLocationFrom: tt ? Date.now() : null
                })
              })).finally((() => {
                Ip(!1)
              }))
            },
            checked: (0, Jt.q)(Ot),
            disabled: op
          }), Wp && (0, Tt.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Tt.jsx)("div", {
              className: "AccountSettingsLabel",
              children: et("settingsMenu:socialLinks")
            }), sp && (0, Tt.jsx)(Ct.b, {}), !sp && (0, Tt.jsx)(xp.b, {
              socialLinks: lp,
              editable: !0,
              userContext: ot,
              onLinksUpdated: Pp
            })]
          }), (0, Tt.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Tt.jsx)("div", {
              className: "AccountSettingsLabel",
              children: et(Cp ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Tt.jsx)(wt.e, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), Qt.featureFlags.useLogin && (null !== ot.loggedInInfo || ot.isLoggedIn()) && (0, Tt.jsxs)(Tt.Fragment, {
              children: [(0, Tt.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Tt.jsxs)(kt.J, {
                onClick: () => {
                  (0, Pt.e)(ot.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: ot.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, Tt.jsx)(Ut.e, {
                  name: "right-from-bracket"
                }), et("auth:signOut")]
              })]
            })]
          }), null !== fp && (0, Tt.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Tt.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Tt.jsx)(ct.e, {
                tierId: fp.tier
              })
            }), (0, Tt.jsx)(gp, {
              showing: Rt
            })]
          }), !Tp && rt && (0, Tt.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Tt.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, Tt.jsx)(ct.e, {
                tierId: pp.id
              })
            }), null !== Op && (0, Tt.jsx)(St, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: Op
            }), (0, Tt.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, Tt.jsxs)(kt.m, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, Fp.s)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Tt.jsx)(ct.g, {}), et(null !== Op ? "store:upgradeToHyperRank" : Rp.getKey)]
              }), null !== Op && (0, Tt.jsx)(Gp, {
                className: "AccountSettingsSuperRankProlong"
              }), mp]
            }), (0, Tt.jsx)(ap.b, {
              ...ft
            })]
          }), Tp && (0, Tt.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, Tt.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, Tt.jsx)(ct.e, {
                tierId: pp.id
              }), Kp && (0, Tt.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", Kp, ")"]
              })]
            }), rp && (0, Tt.jsx)(gp, {
              showing: Rt
            }), rt && Lp && (0, Tt.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Ht.Oc)(ot.superRankInfo) && (0, Tt.jsx)(wp, {
                subscribable: pp.id === Vt.d.id,
                days: hp.product.days,
                price: hp.price,
                buying: Ap,
                onBuyDays: () => {
                  Up(hp.id, "accountSettings")
                }
              }), mp]
            }), bp && (0, Tt.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: et(bp)
            }), (0, Tt.jsx)(ap.b, {
              ...ft
            })]
          }), (0, Tt.jsx)(zp, {
            showing: Rt
          }), Qt.featureFlags.useSocialFeatures && (0, Tt.jsx)(Th, {
            showing: Rt
          }), (0, Tt.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Tt.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Tt.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: et(rh(jp, Cp))
              }), (0, Wt.isDiscordClient)() && (0, Tt.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: et("auth:discordActivityKickWarning")
              }), (0, Tt.jsx)(bh, {
                showing: Rt
              })]
            }), (0, Tt.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: et(jp ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function rh(tt, pt) {
      return tt ? pt ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var fh = ht(37293),
      Kh = ht(5494),
      ih = ht(1750),
      qh = ht(2444),
      oh = ht(11531),
      Ih = ht(37309);

    function Qh() {
      const {
        t: tt
      } = (0, Gt.A)();
      return (0, qh.i)("localPlayerAlive") ? (0, Tt.jsx)(oh.c, {
        icon: "camera-alt",
        title: tt("screenshotMode:title"),
        sub: tt("screenshotMode:entrySub"),
        onClick: Ih.h
      }) : null
    }
    var Yh = ht(37331);
    const Bh = (0, Lt.memo)((function(tt) {
        let {
          inGame: pt
        } = tt;
        const {
          t: ht,
          selectedLanguage: Lt
        } = (0, Gt.A)(), {
          clientEscMenuOptions: Rt,
          showDebugOverlay: At,
          isTouchScreen: bt
        } = (0, lt.l)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Ut = (0, ot.j)("hideCoordinates");
        let et = "settingsMenu:showCoordinates",
          kt = "settingsMenu:showChunkCoordinates";

        function mt(tt) {
          const pt = new Intl.DisplayNames([tt], {
            type: "language"
          }).of(tt);
          return pt.charAt(0).toUpperCase() + pt.slice(1)
        }
        return Ut && (et = "settingsMenu:showCoordinatesHidden", kt = "settingsMenu:showChunkCoordinatesHidden"), (0, Tt.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [pt && Qt.featureFlags.canUseInviteLinks && (0, Tt.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Tt.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: ht("settingsMenu:inviteLink")
            }), (0, Tt.jsx)(fh.g, {})]
          }), (0, Tt.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Tt.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: ht("settingsMenu:language")
            }), (0, Tt.jsx)(Kh.c, {
              options: Object.entries(Gt.k).map((tt => {
                let [pt, ht] = tt;
                return {
                  label: (0, Tt.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Tt.jsx)("img", {
                      src: ht.flagImg,
                      alt: "flag"
                    }), (0, Tt.jsxs)("span", {
                      children: [mt(pt), " ", (0, Tt.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", pt, ")"]
                      })]
                    })]
                  }),
                  value: pt
                }
              })),
              value: Lt.code,
              onChange: tt => {
                Bp.f.get().setCurrentLanguage(tt.value)
              }
            })]
          }), pt && bt && (0, Yh.d)() && (0, Tt.jsx)(Qh, {}), !(0, Qt.isMobileApp)() && (0, ih.m)() && Qt.featureFlags.useForceRotateForceFullscreenOverlay && (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:disableFullscreenMode"),
            checked: Rt.disableFullscreen,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                disableFullscreen: tt
              })
            }
          }), (0, Tt.jsx)(jt.c, {
            label: ht(et),
            checked: Rt.showCoordinates,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showCoordinates: tt
              })
            },
            disabled: Ut
          }), (0, Tt.jsx)(jt.c, {
            label: ht(kt),
            checked: Rt.showChunkCoordinates,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showChunkCoordinates: tt
              })
            },
            disabled: Ut
          }), (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:showFps"),
            checked: Rt.showFPS,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showFPS: tt
              })
            }
          }), (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:disableBunnyHopping"),
            checked: Rt.disableBunnyHopping,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                disableBunnyHopping: tt
              })
            }
          }), (0, Jp.v)() && (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:showChat"),
            checked: Rt.showChat,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showChat: tt
              })
            }
          }), (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:showDebugOverlay"),
            checked: At,
            onClick: tt => {
              lt.b.set({
                showDebugOverlay: tt
              })
            }
          }), Qt.featureFlags.useSocialFeatures && (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:showFriendOnlineToasts"),
            checked: Rt.showFriendOnlineToasts,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showFriendOnlineToasts: tt
              })
            }
          }), (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:showNewItemIndicator"),
            checked: Rt.showNewItemIndicator,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showNewItemIndicator: tt
              })
            }
          }), (0, Tt.jsx)(jt.c, {
            label: ht("settingsMenu:showTeamSymbols"),
            checked: Rt.showTeamSymbols,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showTeamSymbols: tt
              })
            },
            circleInfoText: ht("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Dh = (0, Lt.memo)((function() {
        const {
          t: tt
        } = (0, Gt.A)(), {
          soundVolume: pt,
          musicVolume: ht,
          clientEscMenuOptions: Lt
        } = (0, lt.l)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Tt.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Tt.jsx)(jt.j, {
            name: tt("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ht,
            onChange: tt => {
              lt.b.set({
                musicVolume: Math.round(100 * tt) / 100
              })
            },
            format: tt => tt.toFixed(2)
          }), (0, Tt.jsx)(jt.j, {
            name: tt("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: pt,
            onChange: tt => {
              lt.b.set({
                soundVolume: Math.round(100 * tt) / 100
              })
            },
            format: tt => tt.toFixed(2)
          }), (0, Tt.jsx)(jt.c, {
            label: tt("settingsMenu:showSoundDirections"),
            checked: Lt.showSoundDirections,
            onClick: tt => {
              lt.b.setClientEscMenuOptions({
                showSoundDirections: tt
              })
            },
            circleInfoText: tt("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var Mh = ht(1122),
      Ch = ht(1760),
      jh = ht(2844),
      lh = ht(2830),
      Xh = ht(2680);
    const sh = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function dh() {
      const {
        t: tt
      } = (0, Gt.A)(), pt = (0, Xh.d)(), {
        mobilePushNotificationsCanAsk: ht
      } = (0, lt.l)(["mobilePushNotificationsCanAsk"]), [Rt, At] = (0, Lt.useState)(null), [bt, Ut] = (0, Lt.useState)(!1), [et, mt] = (0, Lt.useState)(null), [Ot, rt] = (0, Lt.useState)(!1), ft = (0, Lt.useCallback)((() => {
        (0, jh.e)().then((tt => {
          pt.current && (At(tt), Ut(!1))
        })).catch((tt => {
          console.error("Failed to load push notification targets:", tt), pt.current && Ut(!0)
        }))
      }), [pt]), Kt = (0, Lt.useCallback)((() => {
        (0, lh.f)().then((tt => {
          pt.current && mt((() => tt))
        }))
      }), [pt]);
      (0, Lt.useEffect)((() => {
        ft()
      }), [ft]), (0, Lt.useEffect)((() => {
        Kt()
      }), [Kt, ht]), (0, Ch.e)(jh.k, ft);
      const it = null === Rt ? [] : Object.keys(sh).filter((tt => Rt[tt] > 0));
      return (0, Tt.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Tt.jsx)("div", {
          className: "SliderText",
          children: tt("notificationSettings:pushNotifications")
        }), null === Rt && bt && (0, Tt.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: tt("notificationSettings:pushTargetsLoadFailed")
        }), null !== Rt && 0 === it.length && (0, Tt.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: tt("notificationSettings:pushTargetsNone")
        }), it.length > 0 && (0, Tt.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: it.map((pt => {
            var ht;
            return (0, Tt.jsx)("li", {
              children: tt(sh[pt], {
                count: null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt[pt]) && void 0 !== ht ? ht : 0
              })
            }, pt)
          }))
        }), null !== et && (0, Tt.jsx)(kt.e, {
          className: "PushNotificationSettingsButton",
          loading: Ot,
          onClick: () => {
            rt(!0), et().catch((tt => {
              console.error("Failed to turn on push notifications:", tt)
            })).finally((() => {
              pt.current && (rt(!1), Kt())
            }))
          },
          children: tt("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Wh = ht(4189),
      uh = ht(2822),
      Ph = ht(2002),
      gh = ht(39);
    async function Fh() {
      return "dailyDropReminderAsked_" + (await ut.userContextManager.getCurrentUserContext()).whamm
    }

    function nh(tt) {
      return async function(tt) {
        if (tt.remindersOn || (0, lt.d)(lt.b.get("gameState"))) return null;
        const pt = await Fh();
        if (null !== gh.g.getItem(pt)) return null;
        const [ht, Lt] = await Promise.all([(0, lh.f)().catch((tt => (console.error("Couldn't tell whether this device can take push notifications:", tt), null))), vh()]);
        if (null === ht && !Lt) return null;
        if (null !== ht && ((0, uh.e)() || (0, lh.j)())) return null;
        return {
          askedKey: pt,
          requester: ht
        }
      }(tt).catch((tt => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", tt), null)))
    }

    function vh() {
      return (0, jh.e)().then((tt => tt.app + tt.browser + tt.msnPlay > 0), (tt => (console.error("Couldn't tell where push notifications reach this account:", tt), !0)))
    }
    async function Zh(tt) {
      const pt = (0, Wh.r)({
          remindersOn: !0
        }),
        ht = null === tt ? Promise.resolve() : tt(),
        [Lt, Rt] = await Promise.allSettled([pt, ht]);
      "rejected" === Lt.status && console.error("Failed to turn on Lucky Skin Block reminders:", Lt.reason), "rejected" === Rt.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Rt.reason), "rejected" !== Lt.status && "rejected" !== Rt.status || Ph.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const yh = {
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
      Nh = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function wh(tt) {
      let {
        setting: pt,
        value: ht
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = (0, Xh.d)(), [Ut, et] = (0, Lt.useState)(null), [kt, mt] = (0, Lt.useState)(!1), [Ot, rt] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        "remindersOn" === pt && (0, lh.f)().then((tt => {
          At.current && rt((() => tt))
        }), (tt => {
          console.error("Couldn't tell whether this device can take push notifications:", tt)
        }))
      }), [pt, At]), (0, Tt.jsx)(jt.c, {
        className: bt()({
          DailyDropSettingFailed: kt
        }),
        label: Rt(Nh[pt].label),
        checked: null !== Ut && void 0 !== Ut ? Ut : ht,
        note: kt ? Rt("dailyDrop:settingFailed") : void 0,
        onClick: tt => {
          null === Ut && (et(tt), mt(!1), tt && null !== Ot && Ot().catch((tt => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", tt)
          })), (0, Wh.p)("daily_drop.setting", `${Nh[pt].reportAs}_${tt?"on":"off"}`), "remindersOn" === pt && Fh().then((tt => {
            gh.g.setItem(tt, !0)
          }), (tt => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", tt)
          })), (0, Wh.r)("hidden" === pt ? {
            hidden: tt
          } : {
            remindersOn: tt
          }).catch((tt => {
            console.error(`Failed to save the Lucky Skin Block's ${pt} setting:`, tt), At.current && mt(!0)
          })).finally((() => {
            At.current && et(null)
          })))
        }
      })
    }
    const xh = (0, Lt.memo)((function() {
      const {
        t: tt
      } = (0, Gt.A)(), {
        clientEscMenuOptions: pt
      } = (0, lt.l)(["clientEscMenuOptions"]), {
        userContext: ht
      } = (0, qt.d)(), Lt = ht.dailyDrop;
      return (0, Tt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Qt.featureFlags.useSocialFeatures && (0, Tt.jsx)(jt.g, {
          label: tt("notificationSettings:friendRequests"),
          options: Mh.e.map((pt => ({
            value: pt,
            label: tt(yh[pt].label)
          }))),
          value: pt.friendRequestNotifications,
          onChange: tt => {
            lt.b.setClientEscMenuOptions({
              friendRequestNotifications: tt
            })
          },
          circleInfoText: (0, Tt.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Mh.e.map((pt => (0, Tt.jsxs)("div", {
              children: [(0, Tt.jsx)("b", {
                children: tt(yh[pt].label)
              }), ": ", tt(yh[pt].info)]
            }, pt)))
          })
        }), null !== Lt && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(wh, {
            setting: "remindersOn",
            value: Lt.remindersOn
          }), (0, Tt.jsx)(wh, {
            setting: "hidden",
            value: Lt.hidden
          })]
        }), (0, Tt.jsx)(dh, {})]
      })
    }));
    var Hh = ht(6410),
      Vh = ht(864),
      ch = ht(983),
      zh = ht(1088),
      ah = ht(5215),
      Eh = ht(5213),
      Sh = ht(37339),
      Jh = ht(723),
      tL = ht(26),
      pL = ht(1180),
      hL = ht(1194),
      LL = ht(1188);

    function RL() {
      const {
        t: tt
      } = (0, Gt.A)(), {
        clientEscMenuOptions: pt
      } = (0, lt.l)(["clientEscMenuOptions"]), ht = (0, LL.m)(pL.v), Rt = (0, Lt.useRef)({
        landscape: !1,
        portrait: !1
      });
      Rt.current.landscape ||= (0, hL.b)(), Rt.current.portrait ||= (0, hL.d)();
      const At = function(tt, pt, ht) {
        return tt ? pt ? ["portrait", "landscape"] : ["portrait"] : ht ? ["landscape", "portrait"] : ["landscape"]
      }(ht, Rt.current.landscape, Rt.current.portrait);
      return (0, Tt.jsx)(Tt.Fragment, {
        children: At.map((ht => {
          const Lt = function(tt) {
              return "portrait" === tt ? "cameraFOVPortrait" : "cameraFOV"
            }(ht),
            Rt = "portrait" === ht || At.length > 1,
            bt = tt("portrait" === ht ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Tt.jsx)(jt.j, {
            name: Rt ? `${tt("settingsMenu:fieldOfView")} (${bt})` : tt("settingsMenu:fieldOfView"),
            min: pL.g,
            max: pL.c,
            step: 1,
            initValue: pt[Lt],
            onChange: tt => {
              lt.b.setClientEscMenuOptions("cameraFOVPortrait" === Lt ? {
                cameraFOVPortrait: tt
              } : {
                cameraFOV: tt
              })
            }
          }, ht)
        }))
      })
    }
    var AL = ht(1026),
      bL = ht(2345),
      UL = ht(6298),
      GL = ht(6183);
    const eL = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function kL(tt) {
      return eL.has(tt) ? Yt.gameBridge.lookup("jB", null) : null
    }

    function mL(tt) {
      if (!(0, Jh.I)(lt.b.get("clientEscMenuOptions")[tt])) return lt.b.get("clientEscMenuOptions")[tt];
      const pt = kL(tt);
      return null !== pt ? pt[eL.get(tt)] : gh.g.getItem(tt)
    }

    function TL(tt, pt, ht) {
      return null !== ht && tt >= pt && ht > tt
    }

    function OL(tt) {
      let pt, ht = null;
      const Lt = {
        own(Lt) {
          const Rt = function(tt, pt) {
            if ((0, Jh.I)(gh.g.getItem(tt))) return null;
            const ht = "vertical" === eL.get(tt) ? 1 : 0;
            return (0, bL.c)((0, UL.e)()[ht], pt[ht], (0, Hh.h)(pt)[ht])
          }(tt, Lt);
          return void 0 !== pt && Rt === pt || (ht = Rt), ht
        },
        toSave(tt, ht, Rt) {
          const At = Lt.own(Rt);
          return pt = TL(tt, ht, At) ? At : tt, pt
        }
      };
      return Lt
    }

    function rL(tt, pt, ht) {
      return Lt => {
        const Rt = pt.own(ht);
        return TL(Lt, tt, Rt) ? `\u2066${`${Rt}\xa0\u2192\xa0${Lt}`}\u2069` : String(Lt)
      }
    }

    function fL(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt;
      if ("useTouchControls" === tt) return void(0, GL.e)(pt);
      tt in lt.b.get("clientEscMenuOptions") && lt.b.setClientEscMenuOptions({
        [tt]: pt
      });
      const Lt = kL(tt);
      null !== Lt && Yt.gameBridge.send("setChunkAddDistance", {
        ...Lt,
        [eL.get(tt)]: pt
      }), gh.g.setItem(tt, ht)
    }
    var KL = ht(6304),
      iL = ht(37345);

    function qL() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), {
        clientEscMenuOptions: ht
      } = (0, lt.l)(["clientEscMenuOptions"]), [Rt, At] = (0, Lt.useState)(!1), [bt, Ut] = (0, Lt.useState)(!1), et = () => {
        At((0, iL.A)()), Ut((0, KL.d)("pixelScale"))
      };
      let kt;
      if ((0, Lt.useEffect)((() => (et(), (0, iL.G)(et))), []), (0, Ch.e)("appManagerUpdated|clientEscMenuOptions", et), AL.A) {
        kt = ht.pixelSmoothing && (bt || Rt) ? (0, Tt.jsx)(oL, {
          on: !bt
        }) : null
      }
      return (0, Tt.jsx)(jt.j, {
        name: pt("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (tt = ht.pixelScale) && void 0 !== tt ? tt : 1,
        onChange: tt => {
          const pt = tt !== lt.b.get("clientEscMenuOptions").pixelScale || (0, iL.x)();
          pt && (0, KL.g)("pixelScale"), lt.b.setClientEscMenuOptions({
            pixelScale: tt
          }), pt && (0, iL.e)()
        },
        circleInfoText: pt("settingsMenu:pixelScaleInfo"),
        note: Rt ? pt("settingsMenu:pixelScaleLowered") : void 0,
        format: tt => `${tt}x`,
        labelAction: kt
      })
    }

    function oL(tt) {
      let {
        on: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)();
      return (0, Tt.jsx)(kt.S, {
        ariaLabel: ht("settingsMenu:pixelScaleAutoLabel"),
        active: pt,
        pressed: pt,
        onClick: () => {
          pt ? (0, KL.g)("pixelScale") : ((0, KL.b)("pixelScale"), lt.b.setClientEscMenuOptions({
            pixelScale: (0, Qt.getDeviceDefaultPixelScale)()
          })), (0, iL.e)()
        },
        children: ht("settingsMenu:pixelScaleAuto")
      })
    }
    var IL = ht(37363),
      QL = ht(6401),
      YL = ht(37369);

    function BL(tt) {
      let {
        hitFreeze: pt,
        hitFreezeFull: ht
      } = tt;
      return pt ? ht ? "full" : "light" : "off"
    }

    function DL(tt) {
      var pt, Rt, At;
      let {
        minChunkAddDist: Ut,
        getValue: et,
        onChange: kt,
        setApplySettingsCallback: mt
      } = tt;
      const {
        t: Ot
      } = (0, Gt.A)(), {
        clientEscMenuOptions: rt
      } = (0, lt.l)(["clientEscMenuOptions", "showDistantNametags"]), ft = (0, Lt.useRef)(et("showFog")), Kt = (0, Lt.useRef)(rt.antiAliasing), it = (0, Lt.useRef)(rt.useWebGpu), [qt, It] = (0, Lt.useState)(null), [Yt, Bt] = (0, Lt.useState)(!1), [Dt, Mt] = (0, Lt.useState)(!1), [Ct, st] = (0, Lt.useState)(!1), [dt, Wt] = (0, Lt.useState)((() => (0, Eh.g)(Qt.featureFlags.settings.canUseShaderPacks))), [ut] = (0, Lt.useState)((() => lt.b.isWebGpuDefaultOff())), [Pt] = (0, Lt.useState)(ch.k), [gt] = (0, Lt.useState)(zh.e), [Ft] = (0, Lt.useState)((() => {
        const tt = gh.g.getItem(th.qc);
        return "boolean" === typeof tt ? tt : null
      })), nt = !0 === Ft, [vt] = (0, Lt.useState)((() => lt.b.isWebGpuOnStored()));
      (0, Lt.useEffect)((() => {
        let tt = !1;
        return (0, Qt.hasUsableWebGpuAdapter)().then((async pt => {
          const ht = nt || vt,
            Lt = !pt && AL.A && await (0, YL.f)(ht),
            Rt = function(tt, pt, ht) {
              return tt ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : pt ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: ht,
                compatibilityOnly: ht,
                onceTicked: ht
              }
            }(pt, Lt, !pt && !Lt && !ht && AL.A && await (0, YL.f)(!0));
          tt || (It(Rt.usable), Bt(Rt.compatibilityOnly), Mt(Rt.onceTicked))
        })), (0, Eh.j)(Qt.featureFlags.settings.canUseShaderPacks) && (0, ah.d)().then((async pt => {
          const Lt = null !== pt && await async function(tt) {
            const [{
              isShaderPackActive: pt
            }, {
              loadPageShaderPackCompiler: Lt
            }] = await Promise.all([ht.e(167).then((() => ht(9026))), Promise.all([ht.e(101), ht.e(163)]).then((() => ht(8993)))]);
            return pt(tt, await Lt())
          }(pt);
          tt || Wt(Lt)
        })), () => {
          tt = !0
        }
      }), [nt, vt]);
      const Zt = (!(dt && !nt) || !Yt) && qt,
        yt = Dt ? Ct : rt.useWebGpu,
        Nt = !Dt && it.current,
        wt = function(tt, pt, ht, Lt, Rt, At) {
          return At ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, Sh.c)(ht, Lt) && !0 === pt ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== pt ? "settingsMenu:newWebGpu" : Rt ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: tt && !1 !== pt,
            disabled: !0 !== pt
          }
        }(yt, Zt, dt, ut, Pt, gt),
        xt = (rt.useWebGpu || (0, Sh.c)(dt, ut)) && dt && !0 === Zt,
        Ht = (0, ot.j)("lightingOverride"),
        Vt = !(0, Jh.I)(Ht);
      let ct = "settingsMenu:enableLighting";
      Vt && (ct = Ht ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const zt = tt => {
          var pt, ht, Lt;
          const Rt = null !== (pt = tt.showFog) && void 0 !== pt ? pt : et("showFog"),
            At = null !== (ht = tt.antiAliasing) && void 0 !== ht ? ht : rt.antiAliasing,
            bt = null !== (Lt = tt.useWebGpu) && void 0 !== Lt ? Lt : yt,
            Ut = !AL.A && Rt !== ft.current || At !== Kt.current || bt !== Nt;
          mt(Ut ? () => jt.n : null)
        },
        Et = (0, ot.j)("fogChunkDistanceOverride"),
        St = (0, ot.j)("fogBlockDistanceOverride"),
        Jt = !(0, Jh.I)(Et) || !(0, Jh.I)(St),
        tp = Jt ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [pp, hp] = (0, Hh.h)(Ut),
        [Lp, Rp] = (0, QL.e)(Ut),
        Ap = Ot("settingsMenu:chunkLoadDistanceDeviceLimit"),
        bp = Math.min(null !== (pt = et("chunkHorizAddDist")) && void 0 !== pt ? pt : Ut[0], Lp),
        [Up] = (0, Lt.useState)((() => OL("chunkHorizAddDist"))),
        [Gp] = (0, Lt.useState)((() => OL("chunkVertAddDist"))),
        ep = !Jt && function(tt, pt) {
          return !0 === tt.showFog && tt.fogChunkDistance > pt
        }(rt, bp);
      return (0, Tt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Tt.jsx)(jt.j, {
          name: Ot("settingsMenu:horizontalChunkLoadDistance"),
          min: Ut[0],
          max: pp,
          selectableMax: Lp,
          cappedNote: Ap,
          cappedNoteOnPush: !0,
          formatLabel: rL(Lp, Up, Ut),
          step: 1,
          initValue: bp,
          onChange: tt => {
            !0 === et("showFog") && tt < et("fogChunkDistance") && kt("fogChunkDistance", tt), kt("chunkHorizAddDist", tt, Up.toSave(tt, Lp, Ut)), tL.m.bm("updatedChunkLoadDist")
          },
          circleInfoText: Ot("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Tt.jsx)(jt.j, {
          name: Ot("settingsMenu:verticalChunkLoadDistance"),
          min: Ut[1],
          max: hp,
          selectableMax: Rp,
          cappedNote: Ap,
          cappedNoteOnPush: !0,
          formatLabel: rL(Rp, Gp, Ut),
          step: 1,
          initValue: Math.min(null !== (Rt = et("chunkVertAddDist")) && void 0 !== Rt ? Rt : Ut[1], Rp),
          onChange: tt => {
            kt("chunkVertAddDist", tt, Gp.toSave(tt, Rp, Ut)), tL.m.bm("updatedChunkLoadDist")
          },
          circleInfoText: Ot("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Tt.jsx)(jt.c, {
          label: Ot("settingsMenu:chunkFadeIn"),
          checked: rt.chunkFadeIn,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              chunkFadeIn: tt
            })
          },
          circleInfoText: Ot("settingsMenu:chunkFadeInInfo")
        }), Xt.devTools.supports("chunkBorders") && (0, Tt.jsx)(jt.c, {
          label: Ot("settingsMenu:showChunkBorders"),
          checked: rt.showChunkBorders,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              showChunkBorders: tt
            })
          },
          circleInfoText: Ot("settingsMenu:showChunkBordersInfo")
        }), (0, Tt.jsx)(jt.c, {
          label: Ot(ct),
          checked: rt.enableLighting,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              enableLighting: tt
            })
          },
          disabled: Vt
        }), (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Tt.jsx)(jt.c, {
            label: Ot(tp),
            checked: rt.showFog,
            onClick: tt => {
              zt({
                showFog: tt
              }), lt.b.setClientEscMenuOptions({
                showFog: tt
              })
            },
            disabled: Jt,
            className: bt()({
              SettingBoxWarning: ep
            })
          }), (0, Tt.jsx)(jt.j, {
            name: Ot("settingsMenu:fogChunkDistance"),
            min: Ut[0],
            max: Vh.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (At = rt.fogChunkDistance) && void 0 !== At ? At : Ut[0],
            onChange: tt => {
              lt.b.setClientEscMenuOptions({
                fogChunkDistance: tt
              }), tL.m.bm("fogChunkDistanceChanged", tt)
            },
            circleInfoText: Ot("settingsMenu:fogChunkDistanceInfo"),
            disabled: Jt || !1 === et("showFog"),
            className: bt()({
              SettingBoxWarning: ep
            })
          }), ep && (0, Tt.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Ot("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !AL.A && (0, Tt.jsx)(jt.c, {
          label: Ot(xt ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !xt && rt.disableTexAtlas,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              disableTexAtlas: tt
            })
          },
          circleInfoText: Ot("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: xt
        }), (0, Tt.jsx)(RL, {}), (0, Tt.jsx)(jt.c, {
          label: Ot("settingsMenu:disableViewBobbing"),
          checked: rt.disableBobbing,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              disableBobbing: tt
            })
          },
          circleInfoText: Ot("settingsMenu:disableViewBobbingInfo")
        }), AL.A && (0, Tt.jsx)(jt.g, {
          label: Ot("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: Ot("general:off")
          }, {
            value: "light",
            label: Ot("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: Ot("settingsMenu:hitFreezeFull")
          }],
          value: BL(rt),
          onChange: tt => {
            lt.b.setClientEscMenuOptions({
              hitFreeze: "off" !== tt,
              hitFreezeFull: "full" === tt
            })
          },
          circleInfoText: Ot("settingsMenu:hitFreezeInfo")
        }), (0, Tt.jsx)(jt.c, {
          label: Ot("settingsMenu:antiAliasing"),
          checked: rt.antiAliasing,
          onClick: tt => {
            zt({
              antiAliasing: tt
            }), (0, KL.g)("antiAliasing"), lt.b.setClientEscMenuOptions({
              antiAliasing: tt
            })
          },
          circleInfoText: Ot("settingsMenu:antiAliasingInfo")
        }), (0, Tt.jsx)(qL, {}), (0, Tt.jsx)(jt.c, {
          label: Ot("settingsMenu:pixelSmoothing"),
          checked: rt.pixelSmoothing,
          onClick: tt => {
            lt.b.setClientEscMenuOptions({
              pixelSmoothing: tt
            })
          },
          circleInfoText: Ot("settingsMenu:pixelSmoothingInfo")
        }), AL.A && (0, Tt.jsx)(jt.c, {
          label: Ot("settingsMenu:distantNametags"),
          checked: (0, IL.c)(),
          onClick: tt => {
            lt.b.set({
              showDistantNametags: tt
            })
          },
          circleInfoText: Ot("settingsMenu:distantNametagsInfo")
        }), (0, Tt.jsx)(jt.c, {
          label: Ot(wt.translationKey),
          checked: wt.checked,
          onClick: tt => {
            zt({
              useWebGpu: tt
            }), Dt ? (st(tt), lt.b.storeWebGpuTick(tt, Ft)) : lt.b.setClientEscMenuOptions({
              useWebGpu: tt
            })
          },
          circleInfoText: Ot("settingsMenu:newWebGpuInfo"),
          disabled: wt.disabled
        })]
      })
    }
    var ML = ht(11501),
      CL = ht(37375),
      jL = ht(11514),
      lL = ht(11592),
      XL = ht(37383);
    const sL = {
        color: 16777215,
        name: "white"
      },
      dL = {
        color: 0,
        name: "black"
      },
      WL = [sL, {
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
      }, dL],
      uL = [dL, sL];

    function PL(tt) {
      return `${tt} px`
    }

    function gL(tt) {
      return `${tt}%`
    }

    function FL(tt) {
      let {
        settings: pt,
        onChange: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)(), Rt = (tt, Lt) => {
        ht((0, XL.u)(pt, tt, Lt))
      }, At = function(tt, ht) {
        let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PL;
        const {
          min: At,
          max: bt,
          step: Ut
        } = XL.e[tt];
        return (0, Tt.jsx)(jt.j, {
          name: ht,
          min: At,
          max: bt,
          step: Ut,
          initValue: pt[tt],
          format: Lt,
          onChange: pt => {
            Rt(tt, pt)
          }
        }, tt)
      }, bt = (tt, ht, At) => (0, Tt.jsx)(lL.d, {
        label: tt,
        value: (0, XL.k)(pt[ht]),
        swatches: At.map((tt => {
          let {
            color: pt,
            name: ht
          } = tt;
          return {
            colour: (0, XL.k)(pt),
            label: Lt(`crosshairSettings:color_${ht}`)
          }
        })),
        customLabel: Lt("crosshairSettings:customColor"),
        onChange: tt => {
          const pt = (0, XL.p)(tt);
          null !== pt && Rt(ht, pt)
        }
      }), Ut = ["lines", "dot", "circle"].filter((tt => pt[tt])), et = (tt, ht, Lt) => (0, Tt.jsx)(jt.c, {
        label: ht,
        checked: pt[tt],
        disabled: 1 === Ut.length && Ut[0] === tt,
        circleInfoText: Lt,
        onClick: pt => {
          Rt(tt, pt)
        }
      }, tt), kt = "shapes" === pt.style;
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(jt.g, {
          label: Lt("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Lt("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Lt("crosshairSettings:styleShapes")
          }],
          value: pt.style,
          onChange: tt => {
            Rt("style", tt)
          }
        }), bt(Lt("crosshairSettings:color"), "color", WL), At("opacity", Lt("crosshairSettings:opacity"), gL), !kt && At("size", Lt("crosshairSettings:size"), gL), kt && (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [et("lines", Lt("crosshairSettings:lines")), pt.lines && At("lineLength", Lt("crosshairSettings:lineLength")), pt.lines && At("lineThickness", Lt("crosshairSettings:lineThickness")), pt.lines && At("gap", Lt("crosshairSettings:gap")), pt.lines && et("tStyle", Lt("crosshairSettings:tStyle"))]
        }), kt && (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [et("dot", Lt("crosshairSettings:dot")), pt.dot && At("dotSize", Lt("crosshairSettings:dotSize"))]
        }), kt && (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [et("circle", Lt("crosshairSettings:circle")), pt.circle && At("circleRadius", Lt("crosshairSettings:circleRadius")), pt.circle && At("circleThickness", Lt("crosshairSettings:circleThickness"))]
        }), (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [At("outline", Lt("crosshairSettings:outline"), (tt => tt > 0 ? PL(tt) : Lt("crosshairSettings:off"))), pt.outline > 0 && bt(Lt("crosshairSettings:outlineColor"), "outlineColor", uL)]
        }), et("growOnClick", Lt("crosshairSettings:growOnClick")), kt && et("forGuns", Lt("crosshairSettings:forGuns"), Lt("crosshairSettings:forGunsInfo"))]
      })
    }
    var nL = ht(1490),
      vL = ht(6754),
      ZL = ht(6870),
      yL = ht(6913),
      NL = ht(6920);
    const wL = ["sky", "grass", "stone", "sand", "snow", "night"],
      xL = "4rem";

    function HL(tt) {
      return {
        backgroundImage: `url(${tt})`,
        backgroundSize: `${xL} ${xL}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function VL(tt) {
      return {
        ...(() => {
          switch (tt) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return HL(vL);
            case "stone":
              return HL(ZL);
            case "sand":
              return HL(yL);
            case "snow":
              return HL(NL);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function cL(tt) {
      return Object.freeze({
        ...XL.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...tt
      })
    }
    const zL = [{
        id: "default",
        settings: XL.f
      }, {
        id: "cross",
        settings: cL({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: cL({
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
        settings: cL({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: cL({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: cL({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: cL({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: cL({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      aL = ["growOnClick", "forGuns"];
    var EL = ht(37387);

    function SL(tt) {
      let {
        label: pt,
        selected: ht,
        onClick: Lt,
        className: Rt,
        style: At,
        children: Ut
      } = tt;
      return (0, Tt.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": ht,
        title: pt,
        "aria-label": pt,
        "data-pad-focusable": !0,
        className: bt()("CrosshairBackdropSwatch", Rt, {
          Selected: ht
        }),
        style: At,
        onClick: Lt,
        children: Ut
      })
    }

    function JL(tt) {
      let {
        backdrop: pt,
        onChange: ht,
        game: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Rt("crosshairSettings:background"),
        children: [Lt && (0, Tt.jsx)(SL, {
          label: Rt("crosshairSettings:bg_game"),
          selected: Lt.selected,
          onClick: Lt.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Tt.jsx)(Ut.e, {
            name: "cube"
          })
        }), wL.map((tt => (0, Tt.jsx)(SL, {
          label: Rt(`crosshairSettings:bg_${tt}`),
          selected: !(null !== Lt && void 0 !== Lt && Lt.selected) && tt === pt,
          style: VL(tt),
          onClick: () => {
            ht(tt)
          }
        }, tt)))]
      })
    }

    function tR(tt) {
      let {
        settings: pt,
        touch: ht,
        backdrop: Lt,
        onChange: Rt
      } = tt;
      const {
        t: At
      } = (0, Gt.A)(), Ut = function(tt) {
        var pt;
        return null !== (pt = zL.find((pt => (0, XL.s)(pt.settings, tt, aL)))) && void 0 !== pt ? pt : null
      }(pt);
      return (0, Tt.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": At("crosshairSettings:presets"),
        children: zL.map((tt => {
          const Gt = (null === Ut || void 0 === Ut ? void 0 : Ut.id) === tt.id;
          return (0, Tt.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Gt,
            "data-pad-focusable": !0,
            className: bt()("CrosshairPreset", {
              Selected: Gt
            }),
            onClick: () => {
              Rt(function(tt, pt) {
                return {
                  ...pt.settings,
                  growOnClick: tt.growOnClick,
                  forGuns: tt.forGuns
                }
              }(pt, tt))
            },
            children: [(0, Tt.jsx)("div", {
              className: "CrosshairPresetStage",
              style: VL(Lt),
              children: (0, Tt.jsx)(EL.d, {
                settings: tt.settings,
                touch: ht,
                inPreview: !0
              })
            }), (0, Tt.jsx)("div", {
              className: "CrosshairPresetName",
              children: At(`crosshairSettings:preset_${tt.id}`)
            })]
          }, tt.id)
        }))
      })
    }
    var pR = ht(2079);

    function hR(tt, pt) {
      const [ht, Rt] = (0, Lt.useState)(!1), At = () => {
        Rt(!1)
      }, [bt, Ut] = (0, Lt.useState)(!1), Gt = (0, Lt.useRef)({
        growOnClick: tt.growOnClick,
        forGuns: tt.forGuns
      });
      (0, Lt.useEffect)((() => {
        const pt = Gt.current;
        Gt.current = {
          growOnClick: tt.growOnClick,
          forGuns: tt.forGuns
        }, (tt.growOnClick && !pt.growOnClick || tt.forGuns && !pt.forGuns) && Ut(!0)
      }), [tt.growOnClick, tt.forGuns]), (0, Lt.useEffect)((() => {
        if (!bt) return;
        const tt = setTimeout((() => {
          Ut(!1)
        }), 600);
        return () => {
          clearTimeout(tt)
        }
      }), [bt]);
      const et = ht || bt;
      return {
        view: {
          pressed: et,
          spread: et && tt.forGuns && !tt.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: tt => {
            !tt.target.closest(pt) && (0, pR.d)(tt.currentTarget, tt.pointerId) && Rt(!0)
          },
          onPointerUp: At,
          onPointerCancel: At,
          onLostPointerCapture: At
        }
      }
    }

    function LR(tt) {
      let {
        settings: pt,
        touch: ht,
        backdrop: Lt,
        className: Rt,
        children: At,
        label: Ut
      } = tt;
      const Gt = hR(pt, ".CrosshairStageControls");
      return (0, Tt.jsxs)("div", {
        className: bt()("CrosshairStage", Rt),
        style: VL(Lt),
        ...Gt.handlers,
        children: [(0, Tt.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Ut,
          children: (0, Tt.jsx)(EL.d, {
            settings: pt,
            touch: ht,
            inPreview: !0,
            ...Gt.view
          })
        }), At]
      })
    }
    const RR = "crosshairFullScreen";

    function AR(tt) {
      let {
        settings: pt,
        touch: ht,
        backdrop: At,
        onBackdrop: et,
        inGame: mt,
        onChange: Ot,
        onClose: rt
      } = tt;
      const {
        t: ft
      } = (0, Gt.A)(), Kt = (0, Lt.useRef)(null);
      (0, nL.q)("popup", Kt, rt),
      function(tt) {
        const pt = (0, Lt.useRef)(tt);
        pt.current = tt, (0, Lt.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [RR]: !0
          }, "");
          let tt = !1;
          const ht = () => {
            tt = !0, pt.current()
          };
          return window.addEventListener("popstate", ht), () => {
            var pt;
            window.removeEventListener("popstate", ht), !tt && null !== (pt = window.history.state) && void 0 !== pt && pt[RR] && window.history.back()
          }
        }), [])
      }(rt);
      const it = (0, Lt.useRef)(rt);
      it.current = rt, (0, Lt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), it.current())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), []);
      const qt = hR(pt, ".CrosshairFullScreenPanel"),
        [ot, It] = (0, Lt.useState)(!0),
        Qt = ot && mt;
      (0, Lt.useEffect)((() => {
        if (Qt) return lt.b.set({
          crosshairGameView: !0
        }), () => {
          lt.b.set({
            crosshairGameView: !1
          })
        }
      }), [Qt]);
      const [Yt, Bt] = (0, Lt.useState)(!0);
      return (0, Rt.createPortal)((0, Tt.jsxs)("div", {
        ref: Kt,
        className: "CrosshairFullScreen",
        style: Qt ? void 0 : VL(At),
        ...qt.handlers,
        children: [(0, Tt.jsx)(EL.d, {
          settings: pt,
          touch: ht,
          inEditor: !0,
          ...qt.view
        }), (0, Tt.jsxs)("div", {
          className: bt()("CrosshairFullScreenPanel", {
            Collapsed: !Yt
          }),
          children: [(0, Tt.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Tt.jsx)(JL, {
              backdrop: At,
              onChange: tt => {
                It(!1), et(tt)
              },
              game: mt ? {
                selected: Qt,
                onSelect: () => {
                  It(!0)
                }
              } : void 0
            }), (0, Tt.jsx)(kt.S, {
              className: "CrosshairPanelToggle",
              ariaLabel: ft(Yt ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Bt(!Yt)
              },
              children: (0, Tt.jsx)(Ut.e, {
                name: Yt ? "caret-up" : "pen"
              })
            }), (0, Tt.jsx)(kt.e, {
              className: "CrosshairFullScreenDone",
              onClick: rt,
              padDefaultFocus: !0,
              children: ft("crosshairSettings:done")
            })]
          }), Yt && (0, Tt.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Tt.jsx)(tR, {
              settings: pt,
              touch: ht,
              backdrop: At,
              onChange: Ot
            }), (0, Tt.jsx)(FL, {
              settings: pt,
              onChange: Ot
            })]
          })]
        })]
      }), document.body)
    }
    var bR = ht(4913),
      UR = ht(37401);

    function GR(tt) {
      let {
        settings: pt,
        onChange: ht
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = (0, UR.j)(pt), [et, mt] = (0, bR.h)(), [Ot, rt] = (0, Lt.useState)(!1), ft = (0, Lt.useRef)(null), [Kt, it] = (0, bR.h)(), [qt, ot] = (0, Lt.useState)(!1);
      return (0, Tt.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Tt.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Tt.jsxs)(kt.S, {
            className: bt()("CrosshairCopy", {
              ActiveSecondaryButton: et
            }),
            onClick: () => {
              (0, bR.f)(At, {
                useShareSheet: !1,
                onOutcome: tt => {
                  rt("failed" === tt), "copied" === tt && mt()
                }
              })
            },
            children: [(0, Tt.jsx)(Ut.e, {
              name: et ? "check" : "copy"
            }), " ", Rt(et ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Tt.jsx)(Mt.b, {
            className: "CrosshairPaste",
            domRef: ft,
            ariaLabel: Rt("crosshairSettings:paste"),
            placeholderText: Rt("crosshairSettings:paste"),
            onValueChange: tt => {
              const pt = (0, UR.h)(tt);
              ot(!pt && tt.trim().length >= UR.d), pt && (ht(pt), ft.current.value = "", it())
            }
          })]
        }), Ot && (0, Tt.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: At,
          "aria-label": Rt("crosshairSettings:copy"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, Tt.jsxs)("div", {
          "aria-live": "polite",
          children: [qt && (0, Tt.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Rt("crosshairSettings:pasteInvalid")
          }), Kt && !qt && (0, Tt.jsx)("div", {
            className: "CrosshairShareNote",
            children: Rt("crosshairSettings:applied")
          })]
        })]
      })
    }
    var eR = ht(37403);
    let kR = "sky";

    function mR(tt) {
      let {
        showing: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), {
        isTouchScreen: Rt,
        gameState: At,
        clientEscMenuOptions: bt
      } = (0, lt.l)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), et = (0, eR.i)(), [mt, Ot] = (0, Lt.useState)(kR), rt = tt => {
        kR = tt, Ot(tt)
      }, [ft, Kt] = (0, Lt.useState)(!1);
      return (0, Lt.useEffect)((() => {
        pt || Kt(!1)
      }), [pt]), (0, Tt.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Tt.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Tt.jsx)(LR, {
            className: "CrosshairPreviewStage",
            settings: et,
            touch: Rt,
            backdrop: mt,
            label: ht("crosshairSettings:preview"),
            children: (0, Tt.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Tt.jsx)(JL, {
                backdrop: mt,
                onChange: rt
              }), (0, Tt.jsxs)(kt.S, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Kt(!0)
                },
                children: [(0, Tt.jsx)(Ut.e, {
                  name: "expand"
                }), " ", ht("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Tt.jsx)("div", {
          className: "SettingBox",
          children: (0, Tt.jsx)(tR, {
            settings: et,
            touch: Rt,
            backdrop: mt,
            onChange: eR.e
          })
        }), (0, Tt.jsx)(GR, {
          settings: et,
          onChange: eR.e
        }), Rt && (0, Tt.jsx)(jL.b, {
          note: (0, CL.f)(Rt, bt.touchActionButtons) ? ht("crosshairSettings:touchNote") : void 0
        }), (0, Tt.jsx)(FL, {
          settings: et,
          onChange: eR.e
        }), ft && (0, Tt.jsx)(AR, {
          settings: et,
          touch: Rt,
          backdrop: mt,
          onBackdrop: rt,
          inGame: "inGame" === At,
          onChange: eR.e,
          onClose: () => {
            Kt(!1)
          }
        })]
      })
    }
    var TR = ht(11506),
      OR = ht(1709),
      rR = ht(7325),
      fR = ht(37406),
      KR = ht(6026),
      iR = ht(2357),
      qR = ht(37414),
      oR = ht(11620),
      IR = ht(1129);
    const QR = (0, Lt.memo)((function() {
      const {
        clientEscMenuOptions: tt
      } = (0, lt.l)(["clientEscMenuOptions"]), {
        recording: pt,
        clipping: ht,
        hasClipBuffer: Rt
      } = (0, qh.i)("replayRecorder"), At = (0, qh.h)("connectedGame", (tt => tt.replay)), Ut = (0, KR.k)(), Gt = !1 === (0, ot.j)("canRecordReplays"), et = !(0, qR.f)();
      (0, Lt.useEffect)((() => {
        Yt.gameBridge.send("setRecorderPrefs", {
          clipping: tt.enableClipping,
          clipSeconds: tt.clipDurationSeconds
        })
      }), [tt.enableClipping, tt.clipDurationSeconds]);
      const mt = Ut || At,
        Ot = !mt && !Gt && !et,
        rt = pt || Ot,
        ft = Ot,
        Kt = ft && ht && !pt;

      function it() {
        rt && Yt.gameBridge.send("toggleRecording", null)
      }
      return (0, Tt.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Tt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: pt ? (0, Tt.jsxs)(Tt.Fragment, {
              children: [(0, Tt.jsxs)(kt.J, {
                className: "ReplayViewerCategoryButton",
                onClick: it,
                disabled: !rt,
                children: [(0, Tt.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Tt.jsx)(iR.e, {
                  noaAction: "recordGame"
                })]
              }), (0, Tt.jsx)(fR.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Tt.jsxs)(kt.e, {
              className: "ReplayViewerCategoryButton",
              onClick: it,
              disabled: !rt,
              children: [(0, Tt.jsx)("span", {
                children: "Start Recording"
              }), (0, Tt.jsx)(iR.e, {
                noaAction: "recordGame"
              })]
            })
          }), et && (0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: oR.b.appCantSave.text
          }), Gt && !et && (0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), mt && !pt && !et && (0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Tt.jsx)(jt.c, {
            label: "Enable clipping",
            checked: tt.enableClipping,
            disabled: !ft,
            onClick: function(tt) {
              ft && lt.b.setClientEscMenuOptions({
                enableClipping: tt
              })
            },
            className: bt()({
              SettingBoxDisabled: !ft
            })
          }), (0, Tt.jsx)(jt.j, {
            name: "Clip duration (seconds)",
            min: IR.k,
            max: IR.h,
            step: IR.e,
            initValue: tt.clipDurationSeconds,
            onChange: function(tt) {
              lt.b.setClientEscMenuOptions({
                clipDurationSeconds: tt
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !ft || !tt.enableClipping
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Tt.jsxs)(kt.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Kt && Yt.gameBridge.send("saveClip", null)
            },
            disabled: !Kt,
            children: [(0, Tt.jsx)("span", {
              children: "Record clip"
            }), (0, Tt.jsx)(iR.e, {
              noaAction: "recordClip"
            })]
          }), tt.enableClipping && !Rt && ft && !pt && (0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), pt && (0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Tt.jsxs)(kt.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, KR.g)(!0), lt.b.set({
                openEverythingMenuName: null
              })
            },
            disabled: Ut,
            children: [(0, Tt.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Tt.jsx)(iR.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Ut && (0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Tt.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Tt.jsx)("iframe", {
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
    var YR = ht(4631);

    function BR() {
      return Promise.all([ht.e(101), ht.e(163), ht.e(161), ht.e(158)]).then((() => ht(45865))).then((tt => ({
        default: tt.ShaderPackCategory
      })), (tt => (console.error("Failed to load the shader pack settings", tt), {
        default: DR
      })))
    }

    function DR() {
      const {
        t: tt
      } = (0, Gt.A)();
      return (0, Tt.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: tt("shaderPack:tabLoadFailed")
      })
    }
    var MR = ht(1702),
      CR = ht(856);
    const jR = /party\s*voice/i;
    let lR = !1;

    function XR(tt) {
      return Object.keys(tt).some((tt => tt.startsWith("__reactFiber$")))
    }
    const sR = ".MenuSideBarBody, .MenuSideBarSection";

    function dR(tt) {
      var pt;
      return (null !== (pt = tt.textContent) && void 0 !== pt ? pt : "").replace(/\s+/g, " ").trim()
    }

    function WR(tt) {
      for (const pt of function(tt) {
          const pt = new Set;
          for (const ht of tt.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) pt.add(ht);
          for (const ht of [tt, ...tt.querySelectorAll(sR)])
            for (const tt of ht.children) pt.add(tt);
          return [...pt]
        }(tt))
        if (!XR(pt) || !pt.matches(sR) && jR.test(dR(pt))) return pt;
      return null
    }

    function uR(tt) {
      return tt.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const PR = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function gR(tt) {
      const pt = document.createTreeWalker(tt, NodeFilter.SHOW_TEXT, {
        acceptNode: tt => {
          var pt, ht;
          return PR.has(null !== (pt = null === (ht = tt.parentElement) || void 0 === ht ? void 0 : ht.tagName.toUpperCase()) && void 0 !== pt ? pt : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let At = pt.nextNode(); null !== At; At = pt.nextNode()) {
        var ht;
        const tt = (null !== (ht = At.textContent) && void 0 !== ht ? ht : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== tt) {
          var Lt, Rt;
          return (null !== (Lt = null === (Rt = tt.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Rt ? void 0 : Rt[0]) && void 0 !== Lt ? Lt : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function FR(tt, pt) {
      const ht = uR(pt).slice(0, 40) || "blank";
      return `${(uR(tt.toLowerCase())||"none").slice(0,Math.max(23,CR.W-1-ht.length))}:${ht}`.slice(0, CR.W)
    }

    function nR(tt, pt) {
      const ht = 10 ** pt;
      return Math.round(tt * ht) / ht
    }

    function vR(tt, pt) {
      return `${nR(tt,1)}x${nR(pt,1)}`
    }

    function ZR(tt, pt, ht, Lt) {
      return `${vR(tt,pt)}+${nR(ht,1)}+${nR(Lt,1)}`
    }

    function yR() {
      var tt, pt;
      const ht = [`inner ${vR(window.innerWidth,window.innerHeight)}`, `screen ${vR(window.screen.width,window.screen.height)}`],
        Lt = window.visualViewport;
      Lt && ht.push(`visual ${ZR(Lt.width,Lt.height,Lt.offsetLeft,Lt.offsetTop)}@${nR(Lt.scale,2)}`), ht.push(`dpr ${nR(window.devicePixelRatio,2)}`, "fullscreen " + ((0, ih.s)() ? "yes" : "no"));
      const Rt = null === (tt = window.screen.orientation) || void 0 === tt ? void 0 : tt.type;
      Rt && ht.push(`orientation ${Rt}`);
      const At = null !== (pt = document.getElementById("wasm-game-canvas")) && void 0 !== pt ? pt : document.getElementById("noa-canvas");
      if (At) {
        const tt = At.getBoundingClientRect(),
          pt = "hidden" === getComputedStyle(At).visibility ? " hidden" : "";
        ht.push(`canvas ${ZR(tt.width,tt.height,tt.left,tt.top)}${pt}`)
      } else ht.push("canvas none");
      return ht.join(" ")
    }
    let NR = null;
    const wR = ["bug", "feedback"],
      xR = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      HR = ["idea", "balance", "like", "dislike", "other"],
      VR = {
        bug: xR,
        feedback: HR
      },
      cR = ["minor", "moderate", "urgent"];
    const zR = ["image/png", "image/jpeg", "image/webp"],
      aR = [...zR, "video/mp4", "video/webm"];
    const ER = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      SR = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var JR = ht(37417),
      tA = ht(1434);
    const pA = 1024 * Number.parseInt("32KB", 10),
      hA = ["recentErrors", "deviceLines"];

    function LA(tt) {
      var pt;
      return (new TextEncoder).encode(null !== (pt = JSON.stringify(tt)) && void 0 !== pt ? pt : "").length
    }

    function RA(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var tt, pt;
          const ht = null !== (tt = null === (pt = ut.userContextManager.peekCurrentUserContext()) || void 0 === pt ? void 0 : pt.getMetricsCookies()) && void 0 !== tt ? tt : null;
          return pA - (null === ht ? 4096 : LA(ht) + 512)
        }(),
        ht = tt;
      for (const Lt of hA) {
        if (LA(ht) <= pt) break;
        const tt = {
          ...ht.context
        };
        delete tt[Lt], ht = {
          ...ht,
          context: tt
        }
      }
      return ht
    }
    var AA = ht(732),
      bA = ht(417),
      UA = ht(1801),
      GA = ht(2102),
      eA = ht(5453),
      kA = ht(1613),
      mA = ht(1042);
    async function TA(tt, pt) {
      let ht;
      const Lt = new Promise((tt => {
        ht = setTimeout((() => {
          tt(!1)
        }), pt)
      }));
      try {
        return await Promise.race([tt.then((() => !0)), Lt])
      } finally {
        clearTimeout(ht)
      }
    }
    var OA = ht(1036),
      rA = ht(1621),
      fA = ht(2230);
    async function KA(tt) {
      const pt = ER,
        Lt = (0, mA.h)(),
        Rt = {
          build: "" === Lt ? String(AA.b) : `${AA.b}+${Lt}`,
          client: AL.p.client,
          site: Wt.siteUsed,
          userAgent: navigator.userAgent.slice(0, pt.userAgentLength),
          language: Bp.f.get().getCurrentLanguageCode()
        },
        At = (0, OA.peekVisitSessionId)();
      null !== At && (Rt.visitSessionId = At);
      const bt = (0, UA.c)().route.slice(0, pt.routeLength);
      "" !== bt && (Rt.route = bt), Rt.viewport = function() {
        var tt;
        return null !== (tt = NR) && void 0 !== tt ? tt : yR()
      }().slice(0, pt.stringLength);
      const Ut = (0, eA.e)();
      null !== Ut && (Rt.replayRecordingId = Ut);
      const Gt = GA.appBridge.appHello;
      if (Gt) {
        Rt.app = {
          platform: Gt.platform
        };
        const tt = [Gt.appVersion, "" === Gt.build ? "" : `(${Gt.build})`].filter(Boolean).join(" ");
        "" !== tt && (Rt.app.version = tt.slice(0, pt.stringLength))
      }
      const et = (0, rA.g)();
      null !== et.renderBackend && (Rt.renderBackend = et.renderBackend.slice(0, pt.stringLength));
      const kt = (0, kA.d)();
      if (null !== kt.gameNameWithVariation) {
        Rt.game = kt.gameNameWithVariation, null !== kt.lobbyName && (Rt.lobby = (0, bA.H)(kt.lobbyName) ? String(kt.lobbyName) : "private");
        const tt = function(tt) {
          if (null !== tt) try {
            return new URL(tt).host || void 0
          } catch {
            return
          }
        }(kt.websocketUrl);
        void 0 !== tt && (Rt.serverId = tt.slice(0, pt.stringLength)), null !== et.fps && (Rt.fps = Math.round(10 * et.fps) / 10), null !== et.pingMs && (Rt.pingMs = Math.round(et.pingMs))
      } else void 0 !== tt && "" !== tt && (Rt.game = tt.slice(0, pt.stringLength));
      const mt = function() {
        const tt = ER.recentErrorFieldLength;
        return (0, fA.n)().slice(-ER.recentErrors).map((pt => {
          let {
            atMs: ht,
            kind: Lt,
            code: Rt,
            message: At,
            fingerprint: bt
          } = pt;
          const Ut = {
            atMs: Math.round(ht),
            kind: Lt.slice(0, tt),
            code: Rt.slice(0, tt),
            message: At
          };
          return null !== bt && (Ut.fingerprint = bt), Ut
        }))
      }();
      mt.length > 0 && (Rt.recentErrors = mt);
      const Tt = await async function() {
        let tt;
        return await TA((async () => {
          const pt = await ht.e(38).then((() => ht(37132)));
          await TA(pt.clientHintsRead, 300), tt = pt.debugDeviceLines().slice(0, ER.deviceLines).map((tt => tt.slice(0, ER.deviceLineLength)))
        })().catch((tt => {
          console.warn("The player report's device lines didn't load", tt)
        })), 1500), tt
      }();
      return void 0 !== Tt && (Rt.deviceLines = Tt), Rt
    }
    var iA = ht(957),
      qA = ht(1565);
    let oA = null,
      IA = !1,
      QA = null,
      YA = 0;
    const BA = new Set;

    function DA() {
      return !0 === oA && !IA
    }

    function MA() {
      for (const pt of [...BA]) try {
        pt()
      } catch (tt) {
        console.warn("A player report listener threw", tt)
      }
    }

    function CA() {
      return null !== QA || null !== oA || performance.now() < YA || (QA = (0, qA.h)(iA.y).catch((tt => (console.warn("The player reports flag couldn't be read", tt), null))).then((tt => {
        if (QA = null, null === tt) return void(YA = performance.now() + 6e4);
        const pt = DA();
        oA = tt, DA() !== pt && MA()
      }))), DA()
    }

    function jA(tt) {
      const {
        maxAttachments: pt,
        contentTypes: ht
      } = function(tt) {
        return tt ? {
          maxAttachments: 2,
          contentTypes: zR
        } : {
          maxAttachments: 5,
          contentTypes: aR
        }
      }(tt);
      return {
        maxFiles: pt,
        contentTypes: ht,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function lA() {
      return jA(function() {
        var tt;
        const pt = null === (tt = ut.userContextManager.peekCurrentUserContext()) || void 0 === tt ? void 0 : tt.signedInAccountId();
        return void 0 === pt || null === pt
      }())
    }

    function XA(tt, pt) {
      let {
        kind: ht,
        category: Lt,
        severity: Rt,
        text: At,
        files: bt
      } = tt;
      if (!(ht in VR)) return "invalid";
      if (!VR[ht].includes(Lt)) return "badCategory";
      if (! function(tt, pt) {
          return void 0 === pt || null === pt ? "bug" !== tt : cR.includes(pt)
        }(ht, Rt)) return "badSeverity";
      if (At.length < pt.minTextLength) return "textTooShort";
      if (At.length > pt.maxTextLength) return "textTooLong";
      if (bt.length > pt.maxFiles) return "tooManyAttachments";
      for (const Ut of bt) {
        if (!pt.contentTypes.includes(Ut.type)) return "attachmentTypeNotAllowed";
        if (Ut.size < 1) return "invalid";
        if (Ut.size > pt.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function sA(tt, pt) {
      const ht = new Set,
        Lt = new Set;
      return await Promise.all(tt.map((async tt => {
        const Rt = pt[tt.index];
        void 0 === Rt || Lt.has(tt.index) || (Lt.add(tt.index), await async function(tt, pt) {
          try {
            const ht = await fetch(tt.uploadUrl, {
                method: "PUT",
                headers: tt.headers,
                body: pt,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, tA.t)(JR.s + (0, JR.w)(pt.size))
              }),
              Lt = ht.ok || 412 === ht.status;
            return Lt || console.warn(`A player report attachment's upload was answered ${ht.status}`), Lt
          } catch (ht) {
            return console.warn("A player report attachment didn't upload", ht instanceof Error ? ht.name : ""), !1
          }
        }(tt, Rt) && ht.add(tt.index))
      }))), pt.flatMap(((tt, pt) => ht.has(pt) ? [] : [pt]))
    }

    function dA(tt) {
      if (!(tt instanceof tp.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === tt.httpCode) {
        const pt = tt.responseBody,
          ht = function(tt) {
            return "string" === typeof tt && SR.includes(tt)
          }(null === pt || void 0 === pt ? void 0 : pt.reason) ? pt.reason : "invalid";
        return "disabled" === ht ? (function() {
          const tt = DA();
          IA = !0, tt && MA()
        }(), {
          ok: !1,
          reason: ht
        }) : "rateLimited" === ht ? {
          ok: !1,
          reason: ht
        } : {
          ok: !1,
          reason: "refused",
          refusal: ht
        }
      }
      return 429 === tt.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === tt.httpCode || 400 === tt.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function WA(tt) {
      return (0, ut.postJsonWithMetricsCookiesAndJsonResponse)(`${Sp.clientSideServerUrls.indexUrl}/index/player-report/submit`, tt, {
        retries: 0
      })
    }
    async function uA(tt) {
      try {
        if (!1 === oA || IA) return {
          ok: !1,
          reason: "disabled"
        };
        const ht = {
            ...tt,
            text: tt.text.trim(),
            files: [...tt.files]
          },
          Lt = XA(ht, lA());
        if (null !== Lt) return {
          ok: !1,
          reason: "refused",
          refusal: Lt
        };
        const Rt = ht.files.map((tt => ({
            contentType: tt.type,
            byteLength: tt.size
          }))),
          At = await KA(ht.game).catch((tt => (console.warn("A player report's context couldn't be read", tt), {}))),
          bt = {
            kind: ht.kind,
            category: ht.category,
            text: ht.text,
            attachments: Rt,
            context: At
          };
        let Ut;
        void 0 !== ht.severity && (bt.severity = ht.severity);
        try {
          Ut = await async function(tt) {
            const pt = RA(tt);
            try {
              return await WA(pt)
            } catch (ht) {
              const Lt = RA(tt, 0);
              if (!(ht instanceof tp.b) || 413 !== ht.httpCode || JSON.stringify(Lt) === JSON.stringify(pt)) throw ht;
              return await WA(Lt)
            }
          }(bt)
        } catch (pt) {
          return dA(pt)
        }
        const Gt = !0 === Ut.attachmentsRefused,
          et = Gt ? [] : await sA(Array.isArray(Ut.uploads) ? Ut.uploads : [], ht.files);
        return {
          ok: !0,
          reportId: String(Ut.reportId),
          attachmentsFailed: et.length,
          attachmentsRefused: Gt
        }
      } catch (ht) {
        return console.warn("A player report couldn't be sent", ht instanceof Error ? ht.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var PA = ht(4587);
    const gA = {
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
    let FA = gA,
      nA = null,
      vA = 0;

    function ZA() {
      var tt;
      const pt = ut.userContextManager.peekCurrentUserContextOwner();
      return null === pt ? null : null !== (tt = pt.signedInAccountId()) && void 0 !== tt ? tt : "guest"
    }

    function yA(tt, pt) {
      return tt.kind === pt.kind && tt.categories.bug === pt.categories.bug && tt.categories.feedback === pt.categories.feedback && tt.severities.bug === pt.severities.bug && tt.severities.feedback === pt.severities.feedback && tt.text === pt.text && tt.game === pt.game
    }

    function NA() {
      const tt = ZA();
      return null !== tt && null !== nA && tt !== nA && xA(), {
        opened: FA,
        owner: null !== tt && void 0 !== tt ? tt : nA,
        confirmedSends: vA
      }
    }

    function wA(tt, pt) {
      FA = function(tt) {
        let {
          categories: pt,
          text: ht,
          game: Lt
        } = tt;
        return null === pt.bug && null === pt.feedback && "" === ht && "" === Lt
      }(tt) ? gA : tt, nA = null !== pt && void 0 !== pt ? pt : ZA()
    }

    function xA() {
      FA = gA, nA = null
    }
    const HA = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      VA = {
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
      cA = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      zA = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      aA = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      EA = 1048576;

    function SA(tt) {
      return tt.contentTypes.some((tt => tt.startsWith("video/")))
    }

    function JA(tt) {
      return {
        min: String(tt.minTextLength),
        max: String(tt.maxFiles),
        size: String(Math.floor(tt.maxFileBytes / EA))
      }
    }
    const tb = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function pb(tt, pt) {
      return "attachmentTypeNotAllowed" !== tt || SA(pt) ? tb[tt] : "feedback:fileTypeImages"
    }
    var hb = ht(5502);
    const Lb = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Rb(tt) {
      var pt;
      const ht = null === (pt = /\.([a-z0-9]+)$/i.exec(tt.name)) || void 0 === pt ? void 0 : pt[1].toLowerCase(),
        Lt = "" === tt.type && void 0 !== ht ? Lb[ht] : void 0;
      return void 0 === Lt ? tt : new File([tt], tt.name, {
        type: Lt,
        lastModified: tt.lastModified
      })
    }

    function Ab(tt, pt) {
      return tt.contentTypes.some((tt => tt === pt))
    }

    function bb(tt) {
      let {
        files: pt,
        onChange: ht,
        limits: Rt,
        disabled: At
      } = tt;
      const {
        t: bt
      } = (0, Gt.A)(), et = (0, Lt.useRef)(null), [mt, Ot] = (0, Lt.useState)(null), rt = JA(Rt);
      return (0, Tt.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Tt.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Tt.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [SA(Rt) && bt("feedback:attachHintClips", rt), !SA(Rt) && bt("feedback:attachHintImages", rt)]
          }), (0, Tt.jsx)("input", {
            ref: et,
            type: "file",
            accept: Rt.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: tt => {
              var Lt;
              const At = Array.from(null !== (Lt = tt.target.files) && void 0 !== Lt ? Lt : []);
              tt.target.value = "";
              const bt = function(tt, pt, ht) {
                const Lt = [...tt];
                let Rt = null;
                for (const At of pt.map(Rb)) {
                  let tt = null;
                  Ab(ht, At.type) ? 0 === At.size ? tt = "invalid" : At.size > ht.maxFileBytes ? tt = "attachmentTooLarge" : Lt.length >= ht.maxFiles && (tt = "tooManyAttachments") : tt = "attachmentTypeNotAllowed", null === tt ? Lt.push(At) : Rt ??= tt
                }
                return {
                  files: Lt,
                  refusal: Rt
                }
              }(pt, At, Rt);
              Ot(bt.refusal), ht(bt.files)
            }
          }), (0, Tt.jsx)(kt.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: At || pt.length >= Rt.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, hb.f)(et.current)
            },
            children: bt("feedback:attach")
          })]
        }), pt.length > 0 && (0, Tt.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: pt.map(((tt, Lt) => {
            return (0, Tt.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, Tt.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: tt.name
              }), (0, Tt.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Rt = tt.size, Rt >= EA ? `${(Rt/EA).toFixed(1)} MB` : `${Math.max(1,Math.round(Rt/1024))} KB`)
              }), (0, Tt.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": bt("feedback:removeFile", {
                  name: tt.name
                }),
                onClick: () => {
                  Ot(null), ht(pt.filter(((tt, pt) => pt !== Lt)))
                },
                children: (0, Tt.jsx)(Ut.e, {
                  name: "xmark"
                })
              })]
            }, `${Lt}:${tt.name}`);
            var Rt
          }))
        }), null !== mt && (0, Tt.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: bt(pb(mt, Rt), rt)
        })]
      })
    }

    function Ub(tt, pt) {
      return tt.attachmentsRefused && pt > 0 ? "feedback:sentWithoutAttachments" : tt.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function Gb(tt) {
      let {
        shown: pt,
        onSent: ht
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), {
        gameState: At
      } = (0, lt.l)(["gameState"]), bt = lA(), [Ut] = (0, Lt.useState)(NA), {
        opened: et
      } = Ut, [mt, Ot] = (0, Lt.useState)(et.kind), [rt, ft] = (0, Lt.useState)(et.categories), [Kt, it] = (0, Lt.useState)(et.severities), [qt, ot] = (0, Lt.useState)(et.text), [It, Yt] = (0, Lt.useState)(et.game), [Bt, Dt] = (0, Lt.useState)([]), [Ct, jt] = (0, Lt.useState)(!1), [Xt, st] = (0, Lt.useState)(null), [dt, Wt] = (0, Lt.useState)(0), ut = (0, Lt.useRef)(!0), Pt = (0, Lt.useRef)(pt);
      Pt.current = pt;
      const gt = (0, Lt.useRef)(!1),
        Ft = (0, Lt.useRef)(et);
      Ft.current = {
        kind: mt,
        categories: rt,
        severities: Kt,
        text: qt,
        game: It
      }, (0, Lt.useEffect)((() => () => {
        ut.current = !1, gt.current || function(tt, pt) {
          pt.confirmedSends !== vA && yA(tt, pt.opened) || wA(tt, pt.owner)
        }(Ft.current, Ut)
      }), [Ut]);
      const nt = "bug" === mt,
        vt = rt[mt],
        Zt = Kt[mt],
        yt = qt.trim(),
        Nt = yt.length >= bt.minTextLength,
        wt = null !== vt && Nt && !Ct,
        xt = "inGame" !== At,
        Ht = !(0, Qt.isMobileApp)(),
        Vt = JA(bt),
        ct = async () => {
          if (null === vt || !wt) return;
          jt(!0), st(null);
          const tt = It.trim(),
            pt = {
              kind: mt,
              category: vt,
              ...null === Zt ? {} : {
                severity: Zt
              },
              text: yt,
              files: Bt,
              ...xt && "" !== tt ? {
                game: tt
              } : {}
            },
            Lt = Ft.current;
          let Rt;
          gt.current = !0, wA(Lt, Ut.owner);
          try {
            Rt = await uA(pt)
          } catch (Gt) {
            console.warn("The feedback form's report threw", Gt), Rt = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Rt.ok) return vA++, yA(FA, Lt) && xA(), Ph.i.showMessage({
            translationKey: Ub(Rt, Bt.length)
          }), void ht();
          if (!ut.current || !Pt.current) {
            const tt = "disabled" === Rt.reason ? "feedback:disabled" : function(tt) {
              const pt = ZA();
              return yA(FA, tt) && (null === pt || null === nA || pt === nA)
            }(Lt) ? "feedback:failedKept" : "feedback:failed";
            Ph.i.showMessage({
              translationKey: tt
            })
          }
          if (!ut.current) return;
          const At = function(tt, pt) {
            switch (tt.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return pb(tt.refusal, pt);
              default:
                return "feedback:failed"
            }
          }(Rt, bt);
          gt.current = !1, jt(!1), st(At)
        }, zt = nt ? xR.map((tt => ({
          value: tt,
          label: Rt(VA[tt])
        }))) : HR.map((tt => ({
          value: tt,
          label: Rt(cA[tt])
        })));
      return (0, Tt.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Tt.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Ct,
          children: (0, Tt.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Tt.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Tt.jsx)(PA.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: Rt("feedback:title"),
                options: wR.map((tt => ({
                  value: tt,
                  label: Rt(HA[tt])
                }))),
                value: mt,
                onChange: Ot
              })
            }), (0, Tt.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Tt.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Rt("feedback:type")
              }), (0, Tt.jsx)(Kh.c, {
                options: zt,
                value: null !== vt && void 0 !== vt ? vt : "",
                placeholder: Rt("feedback:chooseType"),
                disabled: Ct,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: tt => {
                  if (nt && "social" === tt.value) return Wt(dt + 1), void
                  function(tt) {
                    "inGame" === tt ? (lt.b.set({
                      openEverythingMenuName: th.q.LOBBY_LEADERBOARD
                    }), Ph.i.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Qt.featureFlags.useSocialFeatures ? (lt.b.set({
                      openEverythingMenuName: th.q.SOCIAL
                    }), Ph.i.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Ph.i.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(At);
                  ft(nt ? {
                    ...rt,
                    bug: tt.value
                  } : {
                    ...rt,
                    feedback: tt.value
                  })
                }
              }, `${mt}-${dt}`)]
            }), (0, Tt.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Tt.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Rt("feedback:howBad")
              }), (0, Tt.jsx)(PA.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Rt("feedback:howBad"),
                options: cR.map((tt => ({
                  value: tt,
                  label: Rt(zA[tt])
                }))),
                value: Zt,
                onChange: tt => {
                  it({
                    ...Kt,
                    [mt]: tt
                  })
                }
              })]
            }), xt && (0, Tt.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Tt.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Rt("general:game")
              }), (0, Tt.jsx)(Mt.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: et.game,
                placeholderText: Rt("feedback:gamePlaceholder"),
                ariaLabel: Rt("feedback:gamePlaceholder"),
                onValueChange: Yt
              })]
            }), (0, Tt.jsx)(Mt.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: bt.maxTextLength,
              defaultValue: et.text,
              placeholderText: Rt(aA[mt]),
              ariaLabel: Rt(aA[mt]),
              onValueChange: ot
            }), (0, Tt.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Tt.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Nt && Rt("feedback:tooShort", Vt), Nt && null === vt && Rt("feedback:chooseTypeToSend")]
              }), (0, Tt.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${qt.length} / ${bt.maxTextLength}`
              })]
            }), Ht && (0, Tt.jsx)(bb, {
              files: Bt,
              onChange: Dt,
              limits: bt,
              disabled: Ct
            }), nt && (0, Tt.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Rt("feedback:playerReportNote")
            })]
          })
        }), null !== Xt && (0, Tt.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Rt(Xt, Vt)
        }), (0, Tt.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Tt.jsx)(kt.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              ct()
            },
            disabled: !wt,
            loading: Ct,
            children: Rt("feedback:send")
          })
        })]
      })
    }

    function eb(tt) {
      let {
        showing: pt
      } = tt;
      const [ht, Rt] = (0, Lt.useState)(0);
      return (0, Lt.useEffect)((() => {
        pt && function() {
          try {
            NR = yR()
          } catch (tt) {
            NR = null, console.warn("The player report's viewport wasn't read", tt)
          }
        }()
      }), [pt]), (0, Tt.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Tt.jsx)(Gb, {
          shown: pt,
          onSent: () => {
            Rt((tt => tt + 1))
          }
        }, ht)
      })
    }

    function kb() {
      const [tt, pt] = (0, Lt.useState)(CA);
      return (0, Lt.useEffect)((() => {
        const tt = () => {
          pt(CA())
        };
        return tt(), ht = tt, BA.add(ht), () => {
          BA.delete(ht)
        };
        var ht
      }), []), tt
    }
    const mb = (0, Lt.lazy)((() => ht.e(352).then((() => ht(45842))).then((tt => ({
        default: tt.BloxdInformation
      }))))),
      Tb = (0, Lt.lazy)(BR);

    function Ob(tt) {
      return tt ? "general" : "account"
    }
    const rb = new Map,
      fb = (0, Lt.memo)((function(tt) {
        let {
          show: pt,
          setBeforeResumeCallback: ht
        } = tt;
        (0, It.c)();
        const {
          gameState: Rt,
          openSettingsCategory: At
        } = (0, lt.l)(["gameState", "openSettingsCategory"]), {
          userContext: bt
        } = (0, qt.d)(), {
          t: et
        } = (0, Gt.A)(), mt = (0, it.e)(), Ot = kb(), rt = (0, ot.j)("minChunkAddDist"), ft = "inGame" === Rt, [Mt, Ct] = (0, Lt.useState)(Ob(ft)), [jt, Xt] = (0, Lt.useState)(null), [dt, ut] = (0, Lt.useState)([]), Pt = (0, Lt.useRef)(function() {
          const tt = new Date,
            pt = 6 * (tt.getMonth() + tt.getDate()) % th.F.length;
          return [...th.F, ...th.F].slice(pt, pt + 6)
        }()), gt = (0, Lt.useRef)(null), Ft = (0, Lt.useRef)(null), nt = (0, Ch.i)(OR.g, (0, OR.c)()), vt = Object.keys(YR.c).filter((tt => {
          switch (tt) {
            case "replayViewer":
              return ft;
            case "developerTools":
              return bt.playerHasRank("developer") || !1;
            case "texturePack":
              return Qt.featureFlags.settings.canChangeTexturePack;
            case "Dr":
              return Qt.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Qt.featureFlags.useSocialFeatures || null !== bt.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Wt.siteUsed;
            case "controller":
              return Qt.featureFlags.useControllerSupport && (nt || "controller" === Mt);
            case "feedback":
              return Ot;
            default:
              return !0
          }
        }));
        (0, Ch.e)("toggleFullCoordinateOverlay", (() => {
          const tt = mL("showCoordinates") && mL("showChunkCoordinates") && mL("showFPS");
          fL("showCoordinates", !tt), fL("showChunkCoordinates", !tt), fL("showFPS", !tt), mt()
        })), (0, Ch.e)("updatedChunkLoadDist", (() => {
          mt()
        })), (0, Lt.useEffect)((() => {
          if (Xt(null), null === lt.b.get("openSettingsCategory")) {
            const tt = (0, MR.j)() ? rb.get(ft) : void 0;
            Ct(tt && vt.includes(tt) ? tt : Ob(ft))
          }
        }), [pt]), (0, Lt.useEffect)((() => {
          if (pt && Ft.current) return function(tt) {
            if (lR) return () => {};
            let pt = null,
              ht = null;
            const Lt = () => {
                var tt;
                null !== ht && (clearTimeout(ht), ht = null), null === (tt = pt) || void 0 === tt || tt.disconnect(), pt = null
              },
              Rt = () => {
                const pt = WR(tt);
                null !== pt && (lR = !0, Lt(), (0, Hp.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: FR(window.location.hostname, gR(pt))
                }))
              };
            return ht = setTimeout((() => {
              ht = null, Rt(), lR || (pt = new MutationObserver(Rt), pt.observe(tt, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Lt
          }(Ft.current)
        }), [pt]), (0, Lt.useEffect)((() => {
          null !== At && (Ct(At), rb.set(ft, At), lt.b.set({
            openSettingsCategory: null
          }))
        }), [At, ft]), (0, Lt.useLayoutEffect)((() => {
          gt.current && (gt.current.scrollTop = 0)
        }), [Mt, pt]), (0, Lt.useEffect)((() => {
          "updateLog" === Mt && (0, Dt.c)().then(ut)
        }), [Mt]), (0, Lt.useEffect)((() => {
          if ((0, Jh.I)(rt)) return;
          const [tt, pt] = (0, UL.e)(), [ht, Lt] = (0, Hh.h)(rt), Rt = (0, bL.c)(rt[0], tt, ht), At = (0, bL.c)(rt[1], pt, Lt);
          Yt.gameBridge.send("setChunkAddDistance", {
            horizontal: Rt,
            vertical: At
          })
        }), [rt]);
        const Zt = (0, Lt.useCallback)((async () => {
          jt && (await jt(), Xt(null))
        }), [jt]);

        function yt() {
          lt.b.set({
            openEverythingMenuName: null
          })
        }
        return (0, Lt.useEffect)((() => {
          ht((() => Zt))
        }), [Zt, ht]), (0, Tt.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: pt ? {} : {
            display: "none"
          },
          children: [(0, Tt.jsx)(Kt, {
            columnRef: Ft,
            shown: pt,
            items: vt.map((tt => {
              const pt = YR.c[tt].icon;
              return {
                id: tt,
                faIcon: "string" === typeof pt ? pt : void 0,
                iconElement: "string" === typeof pt ? void 0 : (0, Tt.jsx)(pt, {}),
                title: et(YR.c[tt].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Mt,
            onClick: tt => {
              !async function(tt) {
                await Zt(), Ct(tt), rb.set(ft, tt)
              }(tt)
            }
          }), (0, Tt.jsxs)("div", {
            ref: gt,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Mt && (0, Tt.jsx)(Oh, {
              showing: pt,
              inGame: ft
            }), "general" === Mt && (0, Tt.jsx)(Bh, {
              inGame: ft
            }), "audio" === Mt && (0, Tt.jsx)(Dh, {}), "notifications" === Mt && (0, Tt.jsx)(xh, {}), "graphics" === Mt && (0, Tt.jsx)(DL, {
              minChunkAddDist: null !== rt && void 0 !== rt ? rt : [2, 2],
              getValue: mL,
              onChange: fL,
              setApplySettingsCallback: Xt
            }), "controls" === Mt && (0, Tt.jsx)(ML.e, {}), "crosshair" === Mt && (0, Tt.jsx)(mR, {
              showing: pt
            }), "controller" === Mt && Qt.featureFlags.useControllerSupport && (0, Tt.jsx)(TR.e, {}), Qt.featureFlags.settings.canChangeTexturePack && "texturePack" === Mt && (0, Tt.jsx)(rR.d, {
              setApplySettingsCallback: Xt
            }), Qt.featureFlags.settings.canUseShaderPacks && "Dr" === Mt && (0, Tt.jsx)(Lt.Suspense, {
              fallback: null,
              children: (0, Tt.jsx)(Tb, {
                setApplySettingsCallback: Xt
              })
            }), "updateLog" === Mt && (0, Tt.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Tt.jsx)("div", {
                className: "UpdateLogsContainer",
                children: dt.map(((tt, pt) => (0, Tt.jsx)(Bt.b, {
                  updateLog: tt,
                  index: pt,
                  close: yt
                }, pt)))
              })
            }), "information" === Mt && (0, Tt.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Tt.jsx)(Lt.Suspense, {
                fallback: null,
                children: (0, Tt.jsx)(mb, {})
              })
            }), "alternativeDomains" === Mt && (0, Tt.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Tt.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: et("settingsMenu:unblockedDomainsDescription")
              }), (0, Tt.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Pt.current.map((tt => (0, Tt.jsxs)(kt.e, {
                  onClick: () => {
                    window.open(`https://${tt}`)
                  },
                  children: [(0, Tt.jsx)(Ut.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", tt]
                }, tt)))
              })]
            }), "replayViewer" === Mt && (0, Tt.jsx)(QR, {}), "developerTools" === Mt && (0, Tt.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Tt.jsx)(st, {
                setApplySettingsCallback: Xt
              })
            }), "feedback" === Mt && (0, Tt.jsx)(eb, {
              showing: pt
            }), null !== jt && (0, Tt.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Tt.jsx)(kt.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: Zt,
                children: et("general:apply")
              })
            })]
          })]
        })
      }));
    var Kb = ht(4451),
      ib = ht(2943),
      qb = ht(6168),
      ob = ht(4827);
    const Ib = (0, Lt.lazy)((() => Promise.resolve().then((() => ht(6659))).then((tt => (tt.needGameClientAfterPaint(), (0, Kb.c)((tt => tt.loadCharacterCustomisationUI()), (tt => tt.CharacterCustomisationUI))))))),
      Qb = "openCustomisationTab";

    function Yb(tt) {
      var pt, ht, Rt;
      let {
        show: At
      } = tt;
      const {
        userContext: bt
      } = (0, qt.d)(), Ut = (0, kp.usePurchasesAllowed)(), Gt = (0, Lt.useRef)(null);
      var et, kt;
      bt !== ut.NULL_USER_CONTEXT && (null === (pt = Gt.current) || void 0 === pt ? void 0 : pt.whamm) !== bt.whamm && (Gt.current = {
        whamm: bt.whamm,
        mountKey: (null !== (et = null === (kt = Gt.current) || void 0 === kt ? void 0 : kt.mountKey) && void 0 !== et ? et : -1) + 1
      });
      const [mt, Ot] = (0, Lt.useState)("characters"), [rt, ft] = (0, Lt.useState)({
        tab: "characters",
        seq: 0
      }), it = tt => {
        ft((pt => ({
          tab: tt,
          seq: pt.seq + 1
        })))
      };
      (0, Ch.e)(Qb, it);
      const ot = null !== (0, ob.f)(),
        It = bt.getOwnedCosmeticPacks(),
        Qt = th._b.filter((tt => "pet" === tt || "aura" === tt || "hands" === tt || "walk" === tt ? ot || (0, ib.t)(tt).some((pt => pt !== `${tt}_none` && (0, ib.N)(tt, pt, It))) : "cape" !== tt && "nameColour" !== tt || ((0, Vt.c)(bt.getPlayerRanks()) || Ut || "cape" === tt && (0, ib.t)(tt).some((pt => !(0, ib.z)(tt, pt) && (0, ib.N)(tt, pt, It)))))).join(),
        Yt = (0, Lt.useMemo)((() => Qt.split(",")), [Qt]);
      if (!At) return null;
      const Bt = Yt.map((tt => ({
        id: tt,
        faIcon: th.L[tt],
        title: th.P[tt],
        redDot: !1
      })));
      return (0, Tt.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Tt.jsx)(Kt, {
          items: Bt,
          selectedItemId: mt,
          onClick: tt => {
            it(tt)
          }
        }), (0, Tt.jsx)("div", {
          className: "MenuBody",
          children: (0, Tt.jsx)(Lt.Suspense, {
            fallback: (0, Tt.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Tt.jsx)(Ct.b, {})
            }),
            children: (0, Tt.jsx)(Ib, {
              sections: Yt,
              jump: rt,
              onSectionShown: Ot,
              noWebGlFallback: Db
            }, null !== (ht = null === (Rt = Gt.current) || void 0 === Rt ? void 0 : Rt.mountKey) && void 0 !== ht ? ht : 0)
          })
        })]
      })
    }

    function Bb() {
      const {
        t: tt
      } = (0, Gt.A)();
      return (0, Tt.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: tt((0, qb.f)((0, qb.c)()))
      })
    }
    const Db = (0, Tt.jsx)(Bb, {});
    var Mb = ht(1788),
      Cb = ht(1790),
      jb = ht(37430),
      lb = ht(6434),
      Xb = ht(5801),
      sb = ht(5899),
      db = ht(11389),
      Wb = ht(37434),
      ub = ht(37444),
      Pb = ht(2509),
      gb = ht(7235);

    function Fb(tt) {
      let {
        item: pt,
        size: ht
      } = tt;
      const {
        image: Lt,
        schematicId: Rt,
        imageColour: At
      } = pt;
      if (Rt) return (0, Tt.jsx)("div", {
        className: "ShopSchematic",
        style: ht && {
          width: `${ht.width}rem`,
          height: `${ht.height}rem`
        },
        children: (0, Tt.jsx)(gb.b, {
          game: {
            schematicId: Rt
          }
        })
      });
      var bt, Gt, et;
      if ((0, Pb.f)(Lt)) return ht ? (0, Tt.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${ht.width}rem`,
          height: "0",
          minHeight: `${ht.height}rem`
        },
        children: (0, Tt.jsx)(Pb.e, {
          itemName: Lt,
          amount: null !== (bt = pt.amount) && void 0 !== bt ? bt : 0,
          amountFontSize: ht.height / 4 + "rem",
          enchantmentTier: null === (Gt = pt.enchant) || void 0 === Gt ? void 0 : Gt.tier
        })
      }) : (0, Tt.jsx)(Pb.e, {
        itemName: Lt,
        amount: 0,
        enchantmentTier: null === (et = pt.enchant) || void 0 === et ? void 0 : et.tier
      });
      const kt = Lt.slice(-4);
      return ".jpg" === kt || ".png" === kt ? (0, Tt.jsx)(nb, {
        image: Lt,
        width: null === ht || void 0 === ht ? void 0 : ht.width
      }) : (0, Tt.jsx)(Ut.e, {
        name: Lt,
        className: "SelectedItemImage",
        style: {
          color: At
        }
      })
    }

    function nb(tt) {
      let {
        image: pt,
        width: ht
      } = tt;
      const {
        gameNameWithVariation: Lt
      } = (0, qh.i)("connectedGame"), Rt = pt.endsWith(".jpg");
      return (0, Tt.jsx)("img", {
        className: bt()({
          ShopPixelImage: !Rt
        }),
        style: void 0 === ht ? void 0 : {
          width: `${Rt?1.6*ht:ht}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Ht.gc)(Lt)}/${pt}`,
        alt: pt,
        draggable: !1
      })
    }
    var vb = ht(2353),
      Zb = ht(37449),
      yb = ht(1472),
      Nb = ht(2071),
      wb = ht(11479),
      xb = ht(3956),
      Hb = ht(3964),
      Vb = ht(37453);
    const cb = [{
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

    function zb(tt) {
      for (const {
          threshold: pt,
          suffix: ht
        }
        of cb)
        if (tt >= pt) {
          const Lt = tt / pt;
          return Lt >= 100 ? `${Math.floor(Lt)}${ht}` : Lt >= 10 ? `${Lt.toFixed(1).replace(/\.0$/,"")}${ht}` : `${Lt.toFixed(2).replace(/\.?0+$/,"")}${ht}`
        } return String(tt)
    }
    const ab = {
        normal: "0.8em",
        big: "1em"
      },
      Eb = (0, Lt.memo)((function(tt) {
        let {
          item: pt,
          amount: ht = 0,
          size: Lt = "normal",
          tier: Rt = null
        } = tt;
        return (0, Tt.jsx)("div", {
          className: bt()("SmpSlot", `SmpSlot-${Lt}`),
          children: pt && (0, Tt.jsx)(Pb.e, {
            itemName: pt,
            amount: ht > 1 ? ht : 0,
            amountFontSize: ab[Lt],
            enchantmentTier: Rt
          })
        })
      }));

    function Sb(tt) {
      let {
        amount: pt,
        exact: ht = !1,
        className: Lt
      } = tt;
      return (0, Tt.jsxs)("span", {
        className: bt()("SmpGold", Lt),
        children: [(0, Tt.jsx)("span", {
          className: "SmpCoin",
          children: (0, Tt.jsx)(Pb.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), ht ? pt.toLocaleString("en-US") : zb(pt)]
      })
    }

    function Jb(tt) {
      let {
        count: pt = 5,
        grid: ht = !1
      } = tt;
      return (0, Tt.jsx)("div", {
        className: ht ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: pt
        }, ((tt, pt) => (0, Tt.jsxs)("div", {
          className: bt()(ht ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Tt.jsx)("div", {
            className: bt()("SmpSlot", ht ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Tt.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Tt.jsx)("b", {}), (0, Tt.jsx)("small", {})]
          }), (0, Tt.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, pt)))
      })
    }

    function tU(tt) {
      let {
        title: pt,
        children: ht
      } = tt;
      return (0, Tt.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Tt.jsx)("b", {
          children: pt
        }), ht && (0, Tt.jsx)("small", {
          children: ht
        })]
      })
    }

    function pU(tt) {
      let {
        entry: pt
      } = tt;
      return (0, Tt.jsx)(tU, {
        title: (0, Tt.jsx)(vb.c, {
          text: pt.item.customTitle
        }),
        children: (0, Tt.jsx)(vb.c, {
          text: pt.item.description
        })
      })
    }

    function hU(tt) {
      return (0, Tt.jsx)(PA.c, {
        ...tt,
        className: bt()("SmpChoice", tt.className),
        reselectable: !0
      })
    }

    function LU() {
      return (0, Tt.jsx)("span", {
        className: "SmpLoader",
        children: (0, Tt.jsx)(Ct.b, {})
      })
    }

    function RU(tt) {
      let {
        value: pt,
        onChange: ht,
        min: Rt = 1,
        max: At,
        step: bt = 1,
        label: Ut
      } = tt;
      const Gt = (0, Lt.useRef)(null),
        et = (0, Lt.useRef)(pt);
      et.current = pt;
      const [kt, mt] = (0, Lt.useState)(null), Ot = tt => Math.max(Rt, Math.min(At, Math.floor(tt))), rt = tt => {
        const pt = et.current,
          Lt = "function" === typeof bt ? bt(pt, tt) : bt,
          Rt = Ot(pt + Lt * tt);
        et.current = Rt, ht(Rt)
      };
      (0, Lt.useEffect)((() => {
        if (null === kt) return;
        let tt;
        const pt = () => {
            mt(null)
          },
          ht = setTimeout((() => {
            tt = setInterval((() => {
              rt(kt);
              const tt = et.current;
              (kt > 0 ? tt >= At : tt <= Rt) && pt()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", pt), window.addEventListener("pointercancel", pt), window.addEventListener("blur", pt), () => {
          clearTimeout(ht), clearInterval(tt), window.removeEventListener("pointerup", pt), window.removeEventListener("pointercancel", pt), window.removeEventListener("blur", pt)
        }
      }), [kt]), (0, Lt.useEffect)((() => {
        const tt = Gt.current;
        tt && document.activeElement !== tt && tt.value !== String(pt) && (tt.value = String(pt))
      }), [pt]), (0, Lt.useEffect)((() => {
        const tt = Gt.current;
        if (!tt) return;
        const pt = () => {
          tt.value = String(et.current)
        };
        return tt.addEventListener("blur", pt), () => {
          tt.removeEventListener("blur", pt)
        }
      }), []);
      const ft = tt => (0, Tt.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${tt>0?"More":"Less"} ${Ut}`,
        disabled: tt > 0 ? pt >= At : pt <= Rt,
        onPointerDown: pt => {
          0 === pt.button && (rt(tt), mt(tt))
        },
        onKeyDown: pt => {
          "Enter" !== pt.key && " " !== pt.key || rt(tt)
        },
        onContextMenu: tt => {
          tt.preventDefault()
        },
        children: tt > 0 ? "+" : "\u2212"
      });
      return (0, Tt.jsxs)("div", {
        className: "SmpStepper",
        children: [ft(-1), (0, Tt.jsx)(Mt.b, {
          className: "SmpStepperInput",
          domRef: Gt,
          defaultValue: String(pt),
          ariaLabel: Ut,
          type: "text",
          blurOnEnter: !0,
          onValueChange: tt => {
            const pt = tt.replace(/[^\d]/g, "");
            Gt.current && pt !== tt && (Gt.current.value = pt), "" !== pt && ht(Ot(Number(pt)))
          }
        }), ft(1)]
      })
    }

    function AU(tt) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, tt))) - 1))
    }
    var bU = ht(37457),
      UU = ht(752);
    const GU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    UU.A, Ht.Tc.length;
    new Map;
    var eU = ht(5678);

    function kU(tt, pt) {
      var ht;
      return pt && (null === (ht = tt[pt]) || void 0 === ht ? void 0 : ht.smp) || null
    }

    function mU(tt, pt) {
      const ht = [];
      for (const Rt of (0, Vb.k)(tt)) {
        var Lt;
        const At = tt[Rt];
        (null === (Lt = At.smp) || void 0 === Lt ? void 0 : Lt.kind) === pt && ht.push({
          key: Rt,
          item: At,
          meta: At.smp
        })
      }
      return ht
    }

    function TU(tt, pt) {
      var ht;
      return null !== (ht = mU(tt, pt)[0]) && void 0 !== ht ? ht : null
    }
    const OU = "50% 0% 50% 0%",
      rU = [{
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

    function fU(tt) {
      const pt = tt - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: ht,
          suffix: Lt
        }
        of rU)
        if (pt >= ht) return `${Math.floor(pt/ht)}${Lt}`;
      return "<1s"
    }

    function KU(tt) {
      const pt = tt.map(db.f),
        ht = [];
      return pt.forEach(((tt, Lt) => {
        const Rt = function(tt) {
            const pt = tt.match(/\d+/);
            return pt ? Number(pt[0]) : 0
          }(tt),
          At = Lt === pt.length - 1;
        (At || 1 === Rt || 10 === Rt || 100 === Rt) && ht.push({
          label: tt,
          quantity: Rt,
          isAll: At
        })
      })), ht
    }
    let iU = null;

    function qU(tt, pt) {
      const ht = pt.trim().toLowerCase();
      if (!ht) return [];
      const Lt = tt => {
          if (tt === ht) return 0;
          if (tt.startsWith(ht)) return 1;
          const pt = tt.indexOf(ht);
          return -1 === pt ? -1 : 2 + pt
        },
        Rt = [];
      for (const Ut of tt) {
        const tt = [Lt(Ut.lowerLabel), Lt(Ut.lowerName)].filter((tt => -1 !== tt));
        tt.length && Rt.push({
          item: Ut,
          rank: Math.min(...tt)
        })
      }
      if (Rt.length > 0) return Rt.sort(((tt, pt) => tt.rank - pt.rank)).map((tt => tt.item));
      const At = [...ht],
        bt = tt => {
          let pt = 0;
          for (const ht of At) {
            if (pt = tt.indexOf(ht, pt), -1 === pt) return !1;
            pt++
          }
          return !0
        };
      return tt.filter((tt => bt(tt.lowerLabel) || bt(tt.lowerName)))
    }

    function oU(tt, pt) {
      var ht;
      return null !== (ht = null === tt || void 0 === tt ? void 0 : tt[pt]) && void 0 !== ht ? ht : pt
    }

    function IU(tt, pt) {
      const ht = tt.userInput;
      return void 0 !== pt && "dropdown" === (null === ht || void 0 === ht ? void 0 : ht.type) && ht.dropdownOptions.map(db.f).includes(pt) ? pt : function(tt) {
        const pt = tt.userInput;
        if ("dropdown" !== (null === pt || void 0 === pt ? void 0 : pt.type) || 0 === pt.dropdownOptions.length) return null;
        const ht = pt.dropdownOptions.map(db.f);
        return pt.initialValue && ht.includes(pt.initialValue) ? pt.initialValue : ht[ht.length - 1]
      }(tt)
    }

    function QU(tt) {
      return void 0 === tt ? "" : JSON.stringify(tt)
    }
    const YU = (0, Lt.createContext)(null);

    function BU() {
      return (0, Lt.useContext)(YU)
    }
    var DU = ht(4973);
    const MU = (0, Lt.memo)((function(tt) {
        let {
          name: pt,
          label: ht,
          onPick: Lt
        } = tt;
        return (0, Tt.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: ht,
          onClick: () => {
            Lt(pt)
          },
          children: [(0, Tt.jsx)(Eb, {
            item: pt,
            size: "big"
          }), (0, Tt.jsx)("span", {
            children: ht
          })]
        })
      })),
      CU = (0, Lt.memo)((function(tt) {
        let {
          items: pt,
          query: ht,
          onPick: Rt
        } = tt;
        const {
          t: At
        } = (0, Gt.A)(), [bt, Ut] = (0, Lt.useState)(new Set), et = (0, Lt.useMemo)((() => function(tt) {
          const pt = new Map;
          for (const ht of tt) {
            let tt = pt.get(ht.category);
            tt || (tt = [], pt.set(ht.category, tt)), tt.push(ht)
          }
          return [...GU, "other"].filter((tt => pt.has(tt))).map((tt => ({
            category: tt,
            items: pt.get(tt)
          })))
        }(pt)), [pt]), kt = (0, Lt.useMemo)((() => qU(pt, ht).slice(0, 60)), [pt, ht]);
        return ht.trim() ? 0 === kt.length ? (0, Tt.jsx)(tU, {
          title: At("smpShop:noItemsFound", {
            query: ht.trim()
          }),
          children: At("smpShop:tryShorterName")
        }) : (0, Tt.jsx)(DU.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: OU,
          observerUpdateDeps: [ht],
          children: kt.map((tt => (0, Tt.jsx)(MU, {
            name: tt.name,
            label: tt.label,
            onPick: Rt
          }, tt.name)))
        }) : (0, Tt.jsx)(Tt.Fragment, {
          children: et.map((tt => {
            let {
              category: pt,
              items: ht
            } = tt;
            const Lt = bt.has(pt) || ht.length <= 48,
              Gt = Lt ? ht : ht.slice(0, 48);
            return (0, Tt.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Tt.jsxs)("h4", {
                children: [At("other" === pt ? "smpShop:otherItems" : `creativeInventory:${pt}`), !Lt && (0, Tt.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Ut(new Set([...bt, pt]))
                  },
                  children: At("smpShop:showAll", {
                    count: ht.length
                  })
                })]
              }), (0, Tt.jsx)(DU.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: OU,
                observerUpdateDeps: [Lt],
                children: Gt.map((tt => (0, Tt.jsx)(MU, {
                  name: tt.name,
                  label: tt.label,
                  onPick: Rt
                }, tt.name)))
              })]
            }, pt)
          }))
        })
      }));

    function jU(tt, pt) {
      const {
        searched: ht,
        shown: Rt,
        searchFor: At,
        loading: bt
      } = function(tt, pt) {
        var ht;
        const Rt = BU(),
          [At, bt] = (0, Lt.useState)(void 0),
          Ut = (0, Lt.useRef)(void 0),
          Gt = (0, Lt.useRef)(0),
          et = (0, Lt.useRef)(void 0),
          kt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.meta.item) && void 0 !== ht ? ht : null,
          mt = !!tt && Rt.isPending(tt.key);
        (0, Lt.useEffect)((() => {
          if (!tt || mt || !pt || void 0 === At || At === kt) return;
          const ht = At === Ut.current && Rt.gaveUpAt(tt.key) > Gt.current && et.current !== At;
          (At !== Ut.current || ht) && Rt.act(tt.key, null !== At && void 0 !== At ? At : "*", ht) && (ht && (et.current = At), Ut.current = At, Gt.current = Date.now())
        }), [tt, mt, pt, At, kt, Rt]);
        const Tt = (0, Lt.useCallback)((tt => {
            Ut.current = void 0, et.current = void 0, bt(tt)
          }), []),
          Ot = void 0 !== At && At !== kt && (mt || Ut.current !== At);
        return {
          searched: kt,
          shown: Ot ? At : kt,
          searchFor: Tt,
          loading: Ot || mt || null !== kt && !pt
        }
      }(tt, pt), Ut = (0, Lt.useMemo)((() => function() {
        var tt;
        let pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Rt = `${(0,eU.h)()}\x1f${pt.join("\x1e")}\x1f${ht.join("\x1e")}\x1f${JSON.stringify(Lt)}`;
        if ((null === (tt = iU) || void 0 === tt ? void 0 : tt.key) === Rt) return iU.items;
        const At = new Set(ht),
          bt = new Set,
          Ut = [],
          Gt = (tt, pt) => {
            var ht;
            if (!tt || bt.has(tt) || At.has(tt)) return;
            bt.add(tt);
            const Rt = null !== (ht = Lt[tt]) && void 0 !== ht ? ht : tt;
            Ut.push({
              name: tt,
              label: Rt,
              lowerLabel: Rt.toLowerCase(),
              lowerName: tt.toLowerCase(),
              category: pt
            })
          };
        for (const kt of (0, bU.creativeItemIds)()) {
          var et;
          (0, bU.itemIsDisabled)(kt, !0, !0, !1) || (0, bU.showOnlyInCreativeSearch)(kt) || Gt((0, eU.d)(kt), null !== (et = (0, bU.creativeCategoryOf)(kt)) && void 0 !== et ? et : "other")
        }
        for (const kt of pt) Gt(kt, "other");
        return iU = {
          key: Rt,
          items: Ut
        }, Ut
      }(null === tt || void 0 === tt ? void 0 : tt.meta.extra, null === tt || void 0 === tt ? void 0 : tt.meta.excluded, null === tt || void 0 === tt ? void 0 : tt.meta.names)), [null === tt || void 0 === tt ? void 0 : tt.meta.extra, null === tt || void 0 === tt ? void 0 : tt.meta.excluded, null === tt || void 0 === tt ? void 0 : tt.meta.names]), [Gt, et] = (0, Lt.useState)(""), [kt, mt] = (0, Lt.useState)(0), [Tt, Ot] = (0, Lt.useState)("recent"), rt = (0, Lt.useCallback)((tt => {
        et(""), mt((tt => tt + 1)), At(tt)
      }), [At]), ft = "browse" === Tt || "" !== Gt.trim();
      return {
        searched: ht,
        shown: Rt,
        searchFor: At,
        loading: bt,
        catalogue: Ut,
        names: null === tt || void 0 === tt ? void 0 : tt.meta.names,
        query: Gt,
        setQuery: et,
        searchBoxKey: kt,
        pickItem: rt,
        setView: Ot,
        browsing: ft
      }
    }

    function lU(tt) {
      let {
        browser: pt,
        children: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)(), Rt = BU();
      return (0, Tt.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Tt.jsx)("div", {
          className: "SmpSearch",
          children: (0, Tt.jsx)(Mt.b, {
            className: "SmpSearchInput",
            placeholderText: Lt("smpShop:searchPlaceholder"),
            defaultValue: pt.query,
            onValueChange: tt => {
              pt.setQuery(tt), pt.searched && tt.trim() && pt.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const tt = qU(pt.catalogue, pt.query)[0];
              tt ? pt.pickItem(tt.name) : pt.query.trim() && Rt.notify(Lt("smpShop:noItemsFound", {
                query: pt.query.trim()
              }))
            }
          }, pt.searchBoxKey)
        }), ht]
      })
    }

    function XU(tt) {
      let {
        browser: pt,
        recentLabel: ht,
        children: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Tt.jsx)(hU, {
          options: [{
            value: "recent",
            label: ht
          }, {
            value: "browse",
            label: Rt("smpShop:browseItems")
          }],
          value: pt.browsing ? "browse" : "recent",
          onChange: pt.setView,
          ariaLabel: Rt("smpShop:show")
        }), !pt.browsing && Lt]
      })
    }

    function sU(tt) {
      let {
        item: pt,
        names: ht,
        summary: Lt,
        onBack: Rt,
        children: At
      } = tt;
      const {
        t: bt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Tt.jsx)(kt.c, {
          className: "SmpBackButton",
          onClick: Rt,
          children: bt("general:back")
        }), (0, Tt.jsx)(Eb, {
          item: pt,
          size: "big"
        }), (0, Tt.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Tt.jsx)("b", {
            children: oU(ht, pt)
          }), Lt && (0, Tt.jsx)("small", {
            children: Lt
          })]
        }), At]
      })
    }

    function dU(tt) {
      let {
        browser: pt,
        className: ht,
        action: Lt,
        above: Rt,
        list: At,
        summary: Ut,
        recentLabel: Gt,
        listControls: et,
        onBack: kt
      } = tt;
      return (0, Tt.jsxs)("div", {
        className: bt()("SmpScreen", ht),
        children: [(0, Tt.jsx)(lU, {
          browser: pt,
          children: Lt
        }), pt.shown && (0, Tt.jsx)(sU, {
          item: pt.shown,
          names: pt.names,
          summary: !pt.loading && Ut,
          onBack: () => {
            null === kt || void 0 === kt || kt(), pt.searchFor(null)
          },
          children: et
        }), Rt, pt.shown ? At : (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(XU, {
            browser: pt,
            recentLabel: Gt,
            children: et
          }), pt.browsing ? (0, Tt.jsx)(CU, {
            items: pt.catalogue,
            query: pt.query,
            onPick: pt.pickItem
          }) : At]
        })]
      })
    }

    function WU(tt, pt) {
      const ht = tt.map((tt => {
        let {
          meta: pt
        } = tt;
        return pt.pricePerItem
      }));
      return "min" === pt ? Math.min(...ht) : Math.max(...ht)
    }
    var uU = ht(8963);
    const PU = (0, Lt.memo)((function(tt) {
      var pt;
      const {
        t: ht
      } = (0, Gt.A)(), Lt = null === tt.seller, Rt = tt.quantity * tt.pricePerItem;
      return (0, Tt.jsxs)("div", {
        className: tt.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Tt.jsx)(Eb, {
          item: tt.item,
          amount: tt.quantity,
          size: tt.grid ? "big" : "normal",
          tier: tt.tier
        }), (0, Tt.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Tt.jsx)("b", {
            children: (0, Tt.jsx)(vb.c, {
              text: null !== (pt = tt.title) && void 0 !== pt ? pt : `${tt.quantity}x ${tt.item}`
            })
          }), (0, Tt.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Tt.jsx)("span", {
              children: Lt ? ht("smpShop:you") : (0, Tt.jsx)(vb.c, {
                text: [{
                  entityName: tt.seller
                }]
              })
            }), (0, Tt.jsx)("span", {
              children: ht("smpShop:timeLeft", {
                time: fU(tt.expiresAt)
              })
            })]
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Tt.jsx)(Sb, {
            amount: tt.pricePerItem
          }), (0, Tt.jsx)("small", {
            children: ht("smpShop:each")
          })]
        }), (0, Tt.jsx)(kt.e, {
          className: "SmpBuyButton",
          disabled: Lt || !tt.canAfford && !tt.busy,
          loading: tt.busy,
          onClick: () => {
            tt.onBuy(tt.itemKey)
          },
          children: Lt ? ht("smpShop:yours") : (0, Tt.jsx)(Sb, {
            amount: Rt
          })
        })]
      })
    }));

    function gU(tt) {
      let {
        view: pt,
        onChange: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return (0, Tt.jsx)(PA.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Lt("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Tt.jsx)(Ut.e, {
            name: "list"
          }),
          ariaLabel: Lt("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Tt.jsx)(Ut.e, {
            name: "grid-2"
          }),
          ariaLabel: Lt("smpShop:gridView")
        }],
        value: pt,
        onChange: ht
      })
    }

    function FU(tt) {
      let {
        entries: pt,
        view: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)(), Rt = BU(), At = "grid" === ht;
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [!At && (0, Tt.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Tt.jsx)("span", {}), (0, Tt.jsx)("span", {
            children: Lt("smpShop:columnItem")
          }), (0, Tt.jsx)("span", {
            children: Lt("smpShop:columnPriceEach")
          }), (0, Tt.jsx)("span", {
            children: Lt("smpShop:columnTotal")
          })]
        }), (0, Tt.jsx)(DU.c, {
          lazyLoadedClassName: At ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: OU,
          observerUpdateDeps: [pt.length],
          children: pt.map((tt => {
            var pt, ht;
            let {
              key: Lt,
              item: bt,
              meta: Ut
            } = tt;
            const Gt = Ut.quantity * Ut.pricePerItem;
            return (0, Tt.jsx)(PU, {
              itemKey: Lt,
              item: Ut.item,
              title: bt.customTitle,
              quantity: Ut.quantity,
              pricePerItem: Ut.pricePerItem,
              seller: Ut.seller,
              expiresAt: Ut.expiresAt,
              tier: null !== (pt = null === (ht = bt.enchant) || void 0 === ht ? void 0 : ht.tier) && void 0 !== pt ? pt : null,
              busy: Rt.isPending(Lt) || null !== Ut.seller && !1 === bt.canBuy,
              canAfford: Rt.canAfford(bt, Gt),
              grid: At,
              onBuy: Rt.act
            }, Lt)
          }))
        }, ht)]
      })
    }
    const nU = [1, 10, 100],
      vU = [1, 10, 100, 999];

    function ZU(tt) {
      var pt, ht, Rt, At, et, mt, Ot, rt, ft, Kt;
      const {
        t: it
      } = (0, Gt.A)(), qt = BU(), {
        creator: ot,
        mode: It
      } = tt, [Qt, Yt] = (0, Lt.useState)(null !== (pt = null === ot || void 0 === ot ? void 0 : ot.meta.item) && void 0 !== pt ? pt : null), [Bt, Dt] = (0, Lt.useState)(1), [Ct, jt] = (0, Lt.useState)(0), [lt, Xt] = (0, Lt.useState)(""), [st, dt] = (0, Lt.useState)(0), Wt = (0, Lt.useRef)(Qt), ut = (0, Lt.useRef)(!1), [Pt, gt] = (0, Lt.useState)(!1), Ft = null !== (ht = null === ot || void 0 === ot ? void 0 : ot.meta.item) && void 0 !== ht ? ht : null, nt = null !== (Rt = null === ot || void 0 === ot ? void 0 : ot.meta.owned) && void 0 !== Rt ? Rt : 0;
      (0, Lt.useEffect)((() => {
        tt.searching || null === Ft || Ft === Wt.current || (Wt.current = Ft, ut.current = !1, Yt(Ft), jt(0), Dt("list" === It ? Math.max(1, nt) : 1))
      }), [Ft, tt.searching]);
      const vt = !!ot && !!Qt && ot.meta.item === Qt,
        Zt = vt ? ot.meta.owned : null !== (At = null === (et = tt.inventory) || void 0 === et || null === (mt = et.find((tt => tt.item === Qt))) || void 0 === mt ? void 0 : mt.quantity) && void 0 !== At ? At : 0,
        yt = "list" === It ? Math.max(1, Zt) : 45954,
        Nt = null !== (Ot = tt.prices[0]) && void 0 !== Ot ? Ot : null,
        wt = tt.prices.length ? Math.round(tt.prices.reduce(((tt, pt) => tt + pt), 0) / tt.prices.length) : null,
        xt = null === (rt = tt.inventory) || void 0 === rt || null === (ft = rt.find((tt => tt.item === Qt))) || void 0 === ft ? void 0 : ft.sellPrice;
      (0, Lt.useEffect)((() => {
        var tt;
        vt && (Dt((tt => "list" === It ? Math.min(Math.max(1, tt), Math.max(1, Zt)) : tt)), ut.current || jt(null !== (tt = null !== Nt && void 0 !== Nt ? Nt : wt) && void 0 !== tt ? tt : Math.max(1, null !== xt && void 0 !== xt ? xt : 1)))
      }), [vt, Zt, Qt, Nt, wt]);
      const Ht = tt => {
          ut.current = !0, jt(tt)
        },
        Vt = pt => {
          var ht, Lt, Rt;
          Wt.current = pt, ut.current = !1, gt(!1), Xt(""), dt((tt => tt + 1)), Yt(pt), jt(0), Dt("list" === It && null !== (ht = null === (Lt = tt.inventory) || void 0 === Lt || null === (Rt = Lt.find((tt => tt.item === pt))) || void 0 === Rt ? void 0 : Rt.quantity) && void 0 !== ht ? ht : 1), (null === ot || void 0 === ot ? void 0 : ot.meta.item) !== pt && tt.onPickItem(pt)
        },
        ct = Bt * Ct,
        zt = "list" === It && null !== ot && void 0 !== ot && ot.meta.fee ? function(tt, pt) {
          const ht = Math.max(0, pt - tt.taxFreeAllowance);
          return Math.ceil(Math.round(ht * tt.rate * 1e6) / 1e6)
        }(ot.meta.fee, ct) : 0,
        Et = !!ot && qt.isPending(ot.key),
        St = vt && !tt.searching && Bt >= 1 && Ct >= 1 && ("order" === It || Zt >= Bt) && !Et,
        Jt = !!Qt && !vt && !tt.searching && Bt >= 1 && Ct >= 1,
        tp = () => {
          St ? qt.act(ot.key, `${Bt}|${Ct}`) : Jt && (tt.onPickItem(Qt), gt(!0))
        };
      (0, Lt.useEffect)((() => {
        Pt && vt && !tt.searching && (gt(!1), tp())
      }), [Pt, vt, tt.searching]);
      const pp = !!Qt && !vt && (tt.searching || Pt),
        hp = Qt ? oU(tt.names, Qt) : "",
        Lp = (0, Lt.useMemo)((() => qU(tt.catalogue, lt).slice(0, 8)), [tt.catalogue, lt]),
        Rp = ("list" === It ? nU.filter((tt => tt < Zt)) : vU).map((tt => ({
          value: tt,
          label: String(tt)
        })));
      "list" === It && Zt > 0 && Rp.push({
        value: Zt,
        label: it("smpShop:all", {
          count: Zt
        })
      });
      const Ap = [];
      return null !== Nt && (Nt > 1 && Ap.push({
        value: Nt - 1,
        label: it("smpShop:undercut", {
          price: zb(Nt - 1)
        })
      }), Ap.push({
        value: Nt,
        label: it("smpShop:lowest", {
          price: zb(Nt)
        })
      })), null !== wt && wt !== Nt && Ap.push({
        value: wt,
        label: it("smpShop:average", {
          price: zb(wt)
        })
      }), (0, Tt.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Tt.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Tt.jsx)("b", {
            children: it("list" === It ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Tt.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": it("smpShop:close"),
            onClick: tt.onClose,
            children: (0, Tt.jsx)(Ut.e, {
              name: "xmark"
            })
          })]
        }), "list" === It && (0, Tt.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Kt = tt.inventory) && void 0 !== Kt && Kt.length ? tt.inventory.map((tt => {
            let {
              item: pt,
              quantity: ht
            } = tt;
            return (0, Tt.jsx)("button", {
              type: "button",
              title: pt,
              className: bt()("SmpPickerSlot", {
                SmpPickerSlotOn: pt === Qt
              }),
              onClick: () => {
                Vt(pt)
              },
              children: (0, Tt.jsx)(Eb, {
                item: pt,
                amount: ht
              })
            }, pt)
          })) : (0, Tt.jsx)("span", {
            className: "SmpMuted",
            children: it("smpShop:nothingToList")
          })
        }), ("list" === It || !Qt) && (0, Tt.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Tt.jsx)(Mt.b, {
            className: "SmpSearchInput",
            placeholderText: it("list" === It ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: lt,
            onValueChange: Xt,
            blurOnEnter: !0,
            onEnter: () => {
              Lp[0] && Vt(Lp[0].name)
            }
          }, st), Lp.length > 0 && (0, Tt.jsx)("div", {
            className: "SmpPicker",
            children: Lp.map((tt => {
              let {
                name: pt
              } = tt;
              return (0, Tt.jsx)("button", {
                type: "button",
                title: pt,
                className: bt()("SmpPickerSlot", {
                  SmpPickerSlotOn: pt === Qt
                }),
                onClick: () => {
                  Vt(pt)
                },
                children: (0, Tt.jsx)(Eb, {
                  item: pt
                })
              }, pt)
            }))
          })]
        }), Qt && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsxs)("div", {
            className: "SmpPickedName",
            children: [hp, pp && (0, Tt.jsx)(LU, {})]
          }), (0, Tt.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Tt.jsxs)("div", {
              className: "SmpField",
              children: [(0, Tt.jsxs)("span", {
                children: [it("smpShop:quantity"), "list" === It && vt && (0, Tt.jsx)("small", {
                  children: it("smpShop:youHave", {
                    count: Zt
                  })
                })]
              }), (0, Tt.jsx)(RU, {
                value: Bt,
                onChange: Dt,
                max: yt,
                label: it("smpShop:quantity")
              }), (0, Tt.jsx)(hU, {
                options: Rp,
                value: Bt,
                onChange: Dt,
                ariaLabel: it("smpShop:quantity")
              })]
            }), (0, Tt.jsxs)("div", {
              className: "SmpField",
              children: [(0, Tt.jsx)("span", {
                children: it("smpShop:pricePerItem")
              }), (0, Tt.jsx)(RU, {
                value: Math.max(1, Ct),
                onChange: Ht,
                max: 9999999,
                step: AU,
                label: it("smpShop:pricePerItem")
              }), (0, Tt.jsx)(hU, {
                options: Ap,
                value: Ct,
                onChange: Ht,
                ariaLabel: it("smpShop:pricePerItem")
              })]
            })]
          }), "list" === It && (0, Tt.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Tt.jsxs)("span", {
              children: [it("smpShop:youGet"), " ", (0, Tt.jsx)(Sb, {
                amount: Math.max(0, ct - zt),
                exact: !0
              })]
            }), (0, Tt.jsx)("small", {
              children: zt > 0 ? it("smpShop:listingFee", {
                fee: zt.toLocaleString("en-US")
              }) : it("smpShop:listingRules")
            })]
          }), (0, Tt.jsx)(kt.q, {
            className: "SmpSubmit",
            disabled: !St && !Jt && !Et,
            loading: Et || pp || vt && tt.searching,
            onClick: tp,
            children: "list" === It ? it("smpShop:listButton", {
              count: Bt,
              item: hp
            }) : (0, Tt.jsxs)(Tt.Fragment, {
              children: [it("smpShop:orderButton", {
                count: Bt,
                item: hp
              }), " ", Ct >= 1 && (0, Tt.jsx)(Sb, {
                amount: ct
              })]
            })
          })]
        })]
      })
    }

    function yU() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), ht = BU(), Rt = null === (tt = ht.shopInfo[ht.categoryKey]) || void 0 === tt ? void 0 : tt.items, At = TU(Rt, "search"), bt = TU(Rt, "creator"), Ut = mU(Rt, "enchantedCreator"), et = mU(Rt, "listing"), mt = TU(Rt, "empty"), Ot = jU(At, et.length > 0 || null !== mt), {
        searched: rt,
        shown: ft,
        loading: Kt
      } = Ot, [it, qt] = (0, Lt.useState)(!1), [ot, It] = function() {
        const [tt, pt] = (0, uU.d)("smpMarketView", "list");
        return ["grid" === tt ? "grid" : "list", pt]
      }(), Qt = "grid" === ot, Yt = (0, Lt.useMemo)((() => et.filter((tt => {
        let {
          meta: pt
        } = tt;
        return null !== pt.seller && pt.item === rt
      })).map((tt => {
        let {
          meta: pt
        } = tt;
        return pt.pricePerItem
      })).sort(((tt, pt) => tt - pt))), [et, rt]), Bt = (0, Lt.useMemo)((() => {
        const tt = new Set(Ot.catalogue.map((tt => {
          let {
            name: pt
          } = tt;
          return pt
        })));
        return function(tt) {
          for (const pt in tt)
            if ("sell" === tt[pt].smp) return mU(tt[pt].items, "sell").filter((tt => {
              let {
                item: pt
              } = tt;
              return !pt.enchant
            })).map((tt => {
              let {
                meta: pt
              } = tt;
              return {
                item: pt.item,
                quantity: pt.quantity,
                sellPrice: pt.pricePerItem
              }
            }));
          return []
        }(ht.shopInfo).filter((pt => {
          let {
            item: ht
          } = pt;
          return tt.has(ht)
        }))
      }), [ht.shopInfo, Ot.catalogue]);
      return (0, Tt.jsx)(dU, {
        browser: Ot,
        className: "SmpMarketTab",
        recentLabel: pt("smpShop:recentlyListed"),
        action: (0, Tt.jsx)(kt.q, {
          className: "SmpSellButton",
          onClick: () => {
            qt((tt => !tt))
          },
          children: pt("smpShop:sell")
        }),
        above: it && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(ZU, {
            mode: "list",
            creator: bt,
            inventory: Bt,
            catalogue: Ot.catalogue,
            names: Ot.names,
            searching: Kt,
            prices: Yt,
            onPickItem: Ot.searchFor,
            onClose: () => {
              qt(!1)
            }
          }), Ut.length > 0 && (0, Tt.jsx)(NU, {
            entries: Ut
          })]
        }),
        listControls: (0, Tt.jsx)(gU, {
          view: ot,
          onChange: It
        }),
        summary: ft && (et.length > 0 ? pt(1 === et.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: et.length,
          price: zb(WU(et, "min"))
        }) : pt("smpShop:noOneSelling", {
          item: oU(Ot.names, ft)
        })),
        list: Kt ? (0, Tt.jsx)(Jb, {
          grid: Qt
        }) : et.length > 0 ? (0, Tt.jsx)(FU, {
          entries: et,
          view: ot
        }) : mt ? (0, Tt.jsx)(pU, {
          entry: mt
        }) : (0, Tt.jsx)(Jb, {
          count: 3,
          grid: Qt
        })
      })
    }

    function NU(tt) {
      let {
        entries: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), Rt = BU(), [At, bt] = (0, Lt.useState)({});
      return (0, Tt.jsx)("div", {
        className: "SmpList",
        children: pt.map((tt => {
          var pt, Lt, Ut;
          let {
            key: Gt,
            item: et,
            meta: mt
          } = tt;
          const Ot = null !== (pt = At[Gt]) && void 0 !== pt ? pt : 1;
          return (0, Tt.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Tt.jsx)(Eb, {
              item: mt.item,
              amount: mt.quantity,
              tier: null !== (Lt = null === (Ut = et.enchant) || void 0 === Ut ? void 0 : Ut.tier) && void 0 !== Lt ? Lt : null
            }), (0, Tt.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Tt.jsx)("b", {
                children: (0, Tt.jsx)(vb.c, {
                  text: et.customTitle
                })
              }), (0, Tt.jsx)("small", {
                children: ht("smpShop:enchantedListing")
              })]
            }), (0, Tt.jsx)(RU, {
              value: Ot,
              onChange: tt => {
                bt({
                  ...At,
                  [Gt]: tt
                })
              },
              max: 9999999,
              step: AU,
              label: ht("smpShop:pricePerItem")
            }), (0, Tt.jsxs)(kt.q, {
              loading: Rt.isPending(Gt),
              onClick: () => {
                Rt.act(Gt, String(Ot))
              },
              children: [ht("smpShop:list"), " ", (0, Tt.jsx)(Sb, {
                amount: Ot
              })]
            })]
          }, Gt)
        }))
      })
    }
    const wU = (0, Lt.memo)((function(tt) {
      let {
        itemKey: pt,
        item: ht,
        quantity: Lt,
        pricePerItem: Rt,
        tier: At,
        selected: Ut,
        onSelect: Gt
      } = tt;
      return (0, Tt.jsxs)("button", {
        type: "button",
        className: bt()("SmpInventorySlot", {
          SmpInventorySlotOn: Ut
        }),
        title: ht,
        onClick: () => {
          Gt(pt)
        },
        children: [(0, Tt.jsx)(Eb, {
          item: ht,
          amount: Lt,
          tier: At
        }), (0, Tt.jsx)(Sb, {
          amount: Rt
        })]
      })
    }));

    function xU() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), ht = BU(), Rt = null === (tt = ht.shopInfo[ht.categoryKey]) || void 0 === tt ? void 0 : tt.items, At = mU(Rt, "sell"), Ut = TU(Rt, "empty"), [et, kt] = (0, Lt.useState)(null), [mt, Ot] = (0, Lt.useState)({}), rt = At.find((tt => {
        let {
          key: pt
        } = tt;
        return pt === et
      }));
      return 0 === At.length ? (0, Tt.jsx)("div", {
        className: "SmpScreen",
        children: (0, Tt.jsx)(tU, {
          title: Ut ? (0, Tt.jsx)(vb.c, {
            text: Ut.item.customTitle
          }) : pt("smpShop:nothingToSell"),
          children: Ut && (0, Tt.jsx)(vb.c, {
            text: Ut.item.description
          })
        })
      }) : (0, Tt.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Tt.jsx)("div", {
          className: "SmpInventoryGrid",
          children: At.map((tt => {
            var pt, ht;
            let {
              key: Lt,
              item: Rt,
              meta: At
            } = tt;
            return (0, Tt.jsx)(wU, {
              itemKey: Lt,
              item: At.item,
              quantity: At.quantity,
              pricePerItem: At.pricePerItem,
              tier: null !== (pt = null === (ht = Rt.enchant) || void 0 === ht ? void 0 : ht.tier) && void 0 !== pt ? pt : null,
              selected: Lt === et,
              onSelect: kt
            }, Lt)
          }))
        }), (0, Tt.jsx)("div", {
          className: bt()("SmpSellBar", {
            SmpSellBarIdle: !rt
          }),
          children: rt ? (0, Tt.jsx)(HU, {
            entry: rt,
            choice: IU(rt.item, mt[rt.key]),
            onChoose: tt => {
              Ot({
                ...mt,
                [rt.key]: tt
              })
            }
          }) : (0, Tt.jsx)("span", {
            className: "SmpMuted",
            children: pt("smpShop:tapToSell")
          })
        })]
      })
    }

    function HU(tt) {
      var pt, ht, Lt, Rt;
      let {
        entry: At,
        choice: bt,
        onChoose: Ut
      } = tt;
      const {
        t: et
      } = (0, Gt.A)(), mt = BU(), {
        key: Ot,
        item: rt,
        meta: ft
      } = At, Kt = KU("dropdown" === (null === (pt = rt.userInput) || void 0 === pt ? void 0 : pt.type) ? rt.userInput.dropdownOptions : []), it = null === bt ? 0 : -(0, db.c)(rt, bt);
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(Eb, {
          item: ft.item,
          amount: ft.quantity,
          tier: null !== (ht = null === (Lt = rt.enchant) || void 0 === Lt ? void 0 : Lt.tier) && void 0 !== ht ? ht : null
        }), (0, Tt.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Tt.jsx)("b", {
            children: (0, Tt.jsx)(vb.c, {
              text: null !== (Rt = rt.customTitle) && void 0 !== Rt ? Rt : ft.item
            })
          }), (0, Tt.jsx)("small", {
            children: et("smpShop:sellEach", {
              count: ft.quantity
            })
          })]
        }), (0, Tt.jsx)(hU, {
          options: Kt.map((tt => {
            let {
              label: pt,
              quantity: ht,
              isAll: Lt
            } = tt;
            return {
              value: pt,
              label: Lt ? et("smpShop:all", {
                count: ht
              }) : String(ht)
            }
          })),
          value: bt,
          onChange: Ut,
          ariaLabel: et("smpShop:quantity")
        }), (0, Tt.jsxs)(kt.q, {
          loading: mt.isPending(Ot),
          disabled: null === bt,
          onClick: () => {
            mt.act(Ot, bt)
          },
          children: [et("smpShop:sellButton"), " ", (0, Tt.jsx)(Sb, {
            amount: it
          })]
        })]
      })
    }
    var VU = ht(3696),
      cU = ht(2521),
      zU = ht(2468),
      aU = ht(3694);

    function EU(tt) {
      let {
        count: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), Lt = (0, qt.d)().userContext.getPlayerRanks().includes(Vt.d.rank), Rt = (0, zU.g)(), At = Lt ? VU.k : VU.f;
      return (0, Tt.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [ht(pt > At ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: pt,
          limit: At
        }), !Lt && Rt && (0, Tt.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, aU.o)("smpListings", "hyperLimit")
          },
          children: [(0, Tt.jsx)(cU.d, {}), " ", ht("smpShop:hyperRankUpTo", {
            count: VU.k
          })]
        })]
      })
    }

    function SU() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), ht = BU(), Lt = null === (tt = ht.shopInfo[ht.categoryKey]) || void 0 === tt ? void 0 : tt.items, Rt = mU(Lt, "collect"), At = mU(Lt, "myListing"), bt = (tt, pt) => ht.isPending(tt) || !1 === pt.canBuy;
      return (0, Tt.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Tt.jsx)("h3", {
          className: "SmpSectionTitle",
          children: pt("smpShop:readyToCollect")
        }), Rt.length > 0 ? (0, Tt.jsx)("div", {
          className: "SmpList",
          children: Rt.map((tt => {
            var Lt, Rt;
            let {
              key: At,
              item: Ut,
              meta: Gt
            } = tt;
            return (0, Tt.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Tt.jsx)(Eb, {
                item: "sold" === Gt.type ? "Gold Coin" : Gt.item,
                amount: "sold" === Gt.type ? 0 : Gt.quantity,
                tier: null !== (Lt = null === (Rt = Ut.enchant) || void 0 === Rt ? void 0 : Rt.tier) && void 0 !== Lt ? Lt : null
              }), (0, Tt.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Tt.jsx)("b", {
                  children: (0, Tt.jsx)(vb.c, {
                    text: Ut.customTitle
                  })
                }), (0, Tt.jsx)("small", {
                  children: (0, Tt.jsx)(vb.c, {
                    text: Ut.description
                  })
                })]
              }), (0, Tt.jsx)(kt.m, {
                loading: bt(At, Ut),
                onClick: () => {
                  ht.act(At)
                },
                children: pt("smpShop:collect")
              })]
            }, At)
          }))
        }) : (0, Tt.jsx)(tU, {
          title: pt("smpShop:nothingToCollect"),
          children: pt("smpShop:nothingToCollectHint")
        }), (0, Tt.jsx)(EU, {
          count: At.length
        }), At.length > 0 ? (0, Tt.jsx)("div", {
          className: "SmpList",
          children: At.map((tt => {
            var Lt, Rt;
            let {
              key: At,
              item: Ut,
              meta: Gt
            } = tt;
            return (0, Tt.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Tt.jsx)(Eb, {
                item: Gt.item,
                amount: Gt.quantity,
                tier: null !== (Lt = null === (Rt = Ut.enchant) || void 0 === Rt ? void 0 : Rt.tier) && void 0 !== Lt ? Lt : null
              }), (0, Tt.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Tt.jsx)("b", {
                  children: (0, Tt.jsx)(vb.c, {
                    text: Ut.customTitle
                  })
                }), (0, Tt.jsx)("small", {
                  children: pt("smpShop:timeLeft", {
                    time: fU(Gt.expiresAt)
                  })
                })]
              }), (0, Tt.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Tt.jsx)(Sb, {
                  amount: Gt.pricePerItem
                }), (0, Tt.jsx)("small", {
                  children: pt("smpShop:each")
                })]
              }), (0, Tt.jsx)(kt.J, {
                loading: bt(At, Ut),
                onClick: () => {
                  ht.act(At)
                },
                children: pt("smpShop:cancel")
              })]
            }, At)
          }))
        }) : (0, Tt.jsx)(tU, {
          title: pt("smpShop:noActiveListings"),
          children: pt("smpShop:noActiveListingsHint")
        })]
      })
    }

    function JU(tt) {
      let {
        done: pt,
        of: ht
      } = tt;
      return (0, Tt.jsx)("span", {
        className: "SmpProgress",
        children: (0, Tt.jsx)("i", {
          style: {
            width: `${Math.min(100,pt/Math.max(1,ht)*100)}%`
          }
        })
      })
    }

    function tG(tt) {
      var pt, ht, Lt;
      let {
        entry: Rt,
        choice: At,
        onChoose: bt
      } = tt;
      const {
        t: Ut
      } = (0, Gt.A)(), et = BU(), {
        key: mt,
        item: Ot,
        meta: rt
      } = Rt, ft = "dropdown" === (null === (pt = Ot.userInput) || void 0 === pt ? void 0 : pt.type) ? Ot.userInput.dropdownOptions : [], Kt = !0 === rt.processing, it = null !== rt.creator && (rt.owned > 0 || Kt), qt = it && rt.owned > 0 ? KU(ft) : [], ot = null === At ? 0 : null !== (ht = null === (Lt = qt.find((tt => tt.label === At))) || void 0 === Lt ? void 0 : Lt.quantity) && void 0 !== ht ? ht : 0;
      return (0, Tt.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Tt.jsx)(Eb, {
          item: rt.item
        }), (0, Tt.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Tt.jsx)("b", {
            children: (0, Tt.jsx)(vb.c, {
              text: Ot.customTitle
            })
          }), (0, Tt.jsxs)("small", {
            children: [(0, Tt.jsx)(Sb, {
              amount: rt.pricePerItem
            }), " ", Ut("smpShop:each"), " \xb7", " ", null === rt.creator ? Ut("smpShop:you") : (0, Tt.jsx)(vb.c, {
              text: [{
                entityName: rt.creator
              }]
            })]
          }), (0, Tt.jsx)(JU, {
            done: rt.delivered,
            of: rt.wanted
          })]
        }), it ? (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(hU, {
            options: qt.map((tt => {
              let {
                label: pt,
                quantity: ht,
                isAll: Lt
              } = tt;
              return {
                value: pt,
                label: Lt ? Ut("smpShop:max", {
                  count: ht
                }) : String(ht)
              }
            })),
            value: At,
            onChange: bt,
            ariaLabel: Ut("smpShop:quantity")
          }), (0, Tt.jsxs)(kt.q, {
            loading: et.isPending(mt) || Kt,
            disabled: null === At,
            onClick: () => {
              et.act(mt, At)
            },
            children: [Ut("smpShop:deliver"), " ", (0, Tt.jsx)(Sb, {
              amount: ot * rt.pricePerItem
            })]
          })]
        }) : (0, Tt.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === rt.creator ? Ut("smpShop:yourOrder") : Ut("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function pG() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), ht = BU(), Rt = null === (tt = ht.shopInfo[ht.categoryKey]) || void 0 === tt ? void 0 : tt.items, At = TU(Rt, "search"), bt = TU(Rt, "creator"), Ut = mU(Rt, "order"), et = TU(Rt, "empty"), mt = jU(At, Ut.length > 0 || null !== et), [Ot, rt] = (0, Lt.useState)(!1), [ft, Kt] = (0, Lt.useState)({});
      return (0, Tt.jsx)(dU, {
        browser: mt,
        recentLabel: pt("smpShop:recentOrders"),
        action: (0, Tt.jsx)(kt.q, {
          onClick: () => {
            rt((tt => !tt))
          },
          children: pt("smpShop:createOrder")
        }),
        above: Ot && (0, Tt.jsx)(ZU, {
          mode: "order",
          creator: bt,
          catalogue: mt.catalogue,
          names: mt.names,
          searching: mt.loading,
          prices: [],
          onPickItem: mt.searchFor,
          onClose: () => {
            rt(!1)
          }
        }),
        onBack: () => {
          rt(!1)
        },
        summary: Ut.length > 0 && pt(1 === Ut.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Ut.length,
          price: zb(WU(Ut, "max"))
        }),
        list: mt.loading ? (0, Tt.jsx)(Jb, {}) : Ut.length > 0 ? (0, Tt.jsx)(DU.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: OU,
          observerUpdateDeps: [Ut.length],
          children: Ut.map((tt => (0, Tt.jsx)(tG, {
            entry: tt,
            choice: IU(tt.item, ft[tt.key]),
            onChoose: pt => {
              Kt({
                ...ft,
                [tt.key]: pt
              })
            }
          }, tt.key)))
        }) : et ? (0, Tt.jsx)(pU, {
          entry: et
        }) : (0, Tt.jsx)(Jb, {
          count: 3
        })
      })
    }

    function hG() {
      var tt;
      const {
        t: pt
      } = (0, Gt.A)(), ht = BU(), Lt = mU(null === (tt = ht.shopInfo[ht.categoryKey]) || void 0 === tt ? void 0 : tt.items, "myOrder");
      return 0 === Lt.length ? (0, Tt.jsx)("div", {
        className: "SmpScreen",
        children: (0, Tt.jsx)(tU, {
          title: pt("smpShop:noOrders"),
          children: pt("smpShop:noOrdersHint")
        })
      }) : (0, Tt.jsx)("div", {
        className: "SmpScreen",
        children: (0, Tt.jsx)("div", {
          className: "SmpList",
          children: Lt.map((tt => {
            let {
              key: Lt,
              item: Rt,
              meta: At
            } = tt;
            const bt = ht.isPending(Lt) || !1 === Rt.canBuy;
            return (0, Tt.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Tt.jsx)(Eb, {
                item: At.item,
                amount: At.collectable
              }), (0, Tt.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Tt.jsx)("b", {
                  children: (0, Tt.jsx)(vb.c, {
                    text: Rt.customTitle
                  })
                }), (0, Tt.jsxs)("small", {
                  children: [(0, Tt.jsx)(Sb, {
                    amount: At.pricePerItem
                  }), " ", pt("smpShop:each"), At.collectable > 0 && ` \xb7 ${pt("smpShop:readyCount",{count:At.collectable})}`]
                }), (0, Tt.jsx)(JU, {
                  done: At.delivered,
                  of: At.wanted
                })]
              }), At.collectable > 0 ? (0, Tt.jsx)(kt.m, {
                loading: bt,
                onClick: () => {
                  ht.act(Lt)
                },
                children: pt("smpShop:collectCount", {
                  count: At.collectable
                })
              }) : (0, Tt.jsx)(kt.J, {
                loading: bt,
                onClick: () => {
                  ht.act(Lt)
                },
                children: pt("smpShop:cancel")
              })]
            }, Lt)
          }))
        })
      })
    }
    const LG = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      RG = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function AG(tt, pt) {
      let ht = !1;
      const Lt = {};
      for (const Rt in tt) pt(Rt, tt[Rt]) ? Lt[Rt] = tt[Rt] : ht = !0;
      return ht ? Lt : tt
    }

    function bG(tt) {
      var pt, ht, Rt, At;
      const {
        show: et,
        shopInfo: kt,
        selectedCategoryKey: mt
      } = tt, {
        t: Ot
      } = (0, Gt.A)(), rt = null !== mt && void 0 !== mt ? mt : "", ft = kU(kt, rt), Kt = null === (pt = kt[rt]) || void 0 === pt ? void 0 : pt.items, it = null !== ft, [qt, ot] = (0, Lt.useState)({}), [It, Qt] = (0, Lt.useState)([]), [Yt, Bt] = (0, Lt.useState)(!1), [Dt, Mt] = (0, Lt.useState)(null), [, Ct] = (0, Lt.useState)(0), jt = (0, Lt.useRef)(0), lt = (0, Lt.useRef)({}), Xt = (0, Lt.useRef)({
        items: Kt,
        pending: qt,
        shopInfo: kt,
        active: it,
        show: et,
        canAfford: tt.canAfford,
        buy: tt.buy
      });
      Xt.current = {
        items: Kt,
        pending: qt,
        shopInfo: kt,
        active: it,
        show: et,
        canAfford: tt.canAfford,
        buy: tt.buy
      };
      const st = (0, Lt.useCallback)((tt => {
        jt.current++;
        const pt = jt.current;
        Qt((ht => [{
          id: pt,
          text: tt
        }, ...ht].slice(0, 8))), Mt(pt)
      }), []);
      (0, Lt.useEffect)((() => {
        if (null === Dt) return;
        const tt = setTimeout((() => {
          Mt(null)
        }), Vb.d);
        return () => {
          clearTimeout(tt)
        }
      }), [Dt]), (0, Lt.useEffect)((() => {
        const pt = tt.message;
        if (!pt) return;
        const {
          shopInfo: ht,
          active: Lt,
          items: Rt
        } = Xt.current, At = null !== pt.categoryKey ? null !== kU(ht, pt.categoryKey) : Lt;
        (At || Lt) && st(pt.text), At && ot((tt => AG(tt, (tt => {
          var pt, ht;
          return !LG.has(null === Rt || void 0 === Rt || null === (pt = Rt[tt]) || void 0 === pt || null === (ht = pt.smp) || void 0 === ht ? void 0 : ht.kind)
        }))))
      }), [tt.message, st]), (0, Lt.useEffect)((() => {
        ot((tt => AG(tt, ((tt, pt) => QU(null === Kt || void 0 === Kt ? void 0 : Kt[tt]) === pt.snapshot))))
      }), [kt, Kt]);
      const dt = Object.keys(qt).length > 0;
      (0, Lt.useEffect)((() => {
        if (!dt) return;
        const tt = setInterval((() => {
          const {
            pending: tt,
            items: pt,
            show: ht
          } = Xt.current;
          if (!ht) return;
          Ct((tt => tt + 1));
          const Lt = Date.now(),
            Rt = Object.keys(tt).filter((ht => Lt - tt[ht].at >= 12e3 && QU(null === pt || void 0 === pt ? void 0 : pt[ht]) === tt[ht].snapshot));
          if (0 === Rt.length) return;
          const At = Rt.some((ht => {
            var Lt, Rt;
            return "search" !== (null === pt || void 0 === pt || null === (Lt = pt[ht]) || void 0 === Lt || null === (Rt = Lt.smp) || void 0 === Rt ? void 0 : Rt.kind) || tt[ht].resend
          }));
          for (const bt of Rt) lt.current[bt] = Lt;
          ot((tt => AG(tt, (tt => !Rt.includes(tt))))), At && st(Ot("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(tt)
        }
      }), [dt]), (0, Lt.useEffect)((() => {
        ot({})
      }), [rt]), (0, Lt.useEffect)((() => {
        et || Bt(!1)
      }), [et]);
      const Wt = (0, Lt.useCallback)((function(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Lt,
            pending: Rt,
            canAfford: At,
            buy: bt
          } = Xt.current, Ut = null === Lt || void 0 === Lt ? void 0 : Lt[tt];
          if (!Ut || tt in Rt || !1 === Ut.canBuy) return !1;
          if (!At(Ut, (0, db.c)(Ut, pt))) return !1;
          bt(tt, Ut, pt);
          const Gt = {
            snapshot: QU(Ut),
            at: Date.now(),
            resend: ht
          };
          return Xt.current.pending = {
            ...Xt.current.pending,
            [tt]: Gt
          }, ot((pt => ({
            ...pt,
            [tt]: Gt
          }))), !0
        }), []),
        ut = (0, Lt.useMemo)((() => ({
          shopInfo: kt,
          categoryKey: rt,
          canAfford: tt.canAfford,
          isPending: tt => tt in qt,
          gaveUpAt: tt => {
            var pt;
            return null !== (pt = lt.current[tt]) && void 0 !== pt ? pt : 0
          },
          act: Wt,
          notify: st
        })), [kt, rt, tt.canAfford, qt, Wt, st]),
        Pt = Math.min(...Object.values(qt).map((tt => tt.at))),
        gt = dt && Date.now() - Pt > 1500,
        Ft = It.length > 1,
        nt = null !== (ht = null === (Rt = kt[rt]) || void 0 === Rt ? void 0 : Rt.customTitle) && void 0 !== ht ? ht : rt,
        vt = null === (At = kt[rt]) || void 0 === At ? void 0 : At.description;
      let Zt = null;
      return "market" === ft ? Zt = (0, Tt.jsx)(yU, {}) : "sell" === ft ? Zt = (0, Tt.jsx)(xU, {}) : "collect" === ft ? Zt = (0, Tt.jsx)(SU, {}) : "orders" === ft ? Zt = (0, Tt.jsx)(pG, {}) : "myOrders" === ft && (Zt = (0, Tt.jsx)(hG, {})), (0, Tt.jsx)(YU.Provider, {
        value: ut,
        children: (0, Tt.jsx)("div", {
          className: "SmpShopHost",
          hidden: !it,
          children: (0, Tt.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Tt.jsx)("header", {
              className: "SmpHeader",
              children: (0, Tt.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Tt.jsxs)("h2", {
                  children: [ft && (0, Tt.jsx)(Ut.e, {
                    name: RG[ft]
                  }), Ot(nt)]
                }), vt && (0, Tt.jsx)("p", {
                  children: (0, Tt.jsx)(vb.c, {
                    text: vt
                  })
                })]
              })
            }), (0, Tt.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: et && Zt
            }), (0, Tt.jsxs)("button", {
              type: "button",
              className: bt()("SmpStatus", {
                SmpStatusWaiting: dt,
                SmpStatusFresh: !dt && null !== Dt,
                SmpStatusHasHistory: Ft
              }),
              "aria-live": "polite",
              "aria-expanded": Ft ? Yt : void 0,
              onClick: () => {
                Ft && Bt((tt => !tt))
              },
              children: [dt ? (0, Tt.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Tt.jsx)(LU, {}), Ot(gt ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : It[0] ? (0, Tt.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Tt.jsx)(vb.c, {
                  text: It[0].text
                })
              }, It[0].id) : (0, Tt.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Ot("smpShop:ready")
              }), Ft && (0, Tt.jsx)("small", {
                children: Ot("smpShop:recentMessages", {
                  count: It.length
                })
              })]
            }), Yt && Ft && (0, Tt.jsx)("div", {
              className: "SmpStatusHistory",
              children: It.map((tt => (0, Tt.jsx)("div", {
                children: (0, Tt.jsx)(vb.c, {
                  text: tt.text
                })
              }, tt.id)))
            })]
          })
        })
      })
    }
    var UG = ht(2419),
      GG = ht(37459);
    const eG = "\x1floadout";

    function kG(tt) {
      const pt = [];
      for (const ht in tt) {
        const Lt = tt[ht].loadout;
        Lt && pt.push({
          categoryKey: ht,
          config: Lt
        })
      }
      return pt.sort(((tt, pt) => mG(tt.config) - mG(pt.config)))
    }

    function mG(tt) {
      return "gun" === tt.slot ? 0 : tt.tier
    }

    function TG(tt) {
      const pt = [];
      for (const ht of (0, Vb.k)(tt)) tt[ht].loadout ? pt.includes(eG) || pt.push(eG) : pt.push(ht);
      return pt
    }

    function OG(tt, pt) {
      const ht = [];
      for (const Lt in tt) {
        const Rt = tt[Lt].loadout;
        (null === Rt || void 0 === Rt ? void 0 : Rt.kind) === pt && ht.push({
          key: Lt,
          item: tt[Lt],
          meta: Rt
        })
      }
      return ht.sort(((tt, pt) => {
        const ht = fG(tt.meta) - fG(pt.meta);
        return 0 !== ht ? ht : tt.meta.free !== pt.meta.free ? tt.meta.free ? -1 : 1 : tt.key.localeCompare(pt.key)
      }))
    }
    const rG = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function fG(tt) {
      return "gun" === tt.kind ? rG.indexOf(tt.gunClass) : 0
    }
    const KG = ["damage", "fireRate", "accuracy"];

    function iG(tt, pt) {
      var ht, Lt, Rt;
      const At = GG.b[tt];
      if (!At) return null;
      const bt = {
        ...At,
        ...pt
      };
      return {
        damage: bt.damage * (null !== (ht = bt.shotPelletCount) && void 0 !== ht ? ht : 1),
        fireRate: qG(bt.fireRate, null !== (Lt = bt.burstCount) && void 0 !== Lt ? Lt : 1, null !== (Rt = bt.burstDelay) && void 0 !== Rt ? Rt : 0),
        accuracy: -(bt.altInaccuracyStanding + bt.altInaccuracyFromShot),
        clipSize: bt.clipSize
      }
    }

    function qG(tt, pt, ht) {
      return 6e4 * pt / (6e4 / tt + (pt - 1) * ht)
    }

    function oG(tt, pt, ht, Lt) {
      if ("accuracy" !== tt) return ht <= 0 ? 1 : pt / ht;
      const Rt = Math.sqrt(-Lt) - Math.sqrt(-ht);
      return Rt <= 0 ? 1 : 1 - (Math.sqrt(-pt) - Math.sqrt(-ht)) / Rt * .94
    }

    function IG(tt) {
      let {
        iconName: pt
      } = tt;
      return Yt.gameBridge.lookup("isItemName", pt) ? (0, Tt.jsx)(Pb.e, {
        itemName: pt,
        amount: 1
      }) : (0, Tt.jsx)(Ut.e, {
        name: pt,
        className: "2x"
      })
    }

    function QG(tt) {
      let {
        currency: pt,
        className: ht,
        iconRef: Lt
      } = tt;
      return (0, Tt.jsx)("span", {
        ref: Lt,
        className: ht,
        style: {
          color: pt.iconColour
        },
        children: (0, Tt.jsx)(IG, {
          iconName: pt.icon
        })
      })
    }
    const YG = {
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

    function BG(tt) {
      let {
        entry: pt,
        stats: ht,
        bars: Lt,
        compared: Rt,
        buy: At,
        canAfford: et,
        currency: kt
      } = tt;
      const {
        t: mt
      } = (0, Gt.A)(), {
        meta: Ot
      } = pt;
      return (0, Tt.jsxs)("div", {
        className: bt()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Ot.equipped,
          LoadoutCardLocked: !Ot.unlocked
        }),
        children: [!Ot.unlocked && (0, Tt.jsx)(Ut.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Tt.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Tt.jsx)(Pb.e, {
            itemName: Ot.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Tt.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Tt.jsx)("b", {
            children: pt.key
          }), (0, Tt.jsxs)("small", {
            children: [mt(YG[Ot.gunClass]), ht && (0, Tt.jsxs)(Tt.Fragment, {
              children: [" \xb7 ", mt("loadoutShop:rounds", {
                count: ht.clipSize
              })]
            })]
          })]
        }), ht && Lt && (0, Tt.jsx)("div", {
          className: "LoadoutStats",
          children: KG.map((tt => {
            const pt = Rt ? function(tt, pt) {
              const ht = Math.max(Math.abs(tt), Math.abs(pt), 1);
              return Math.abs(tt - pt) / ht < .05 ? null : tt > pt ? "better" : "worse"
            }(ht[tt], Rt[tt]) : null;
            return (0, Tt.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Tt.jsx)("span", {
                children: mt(`loadoutShop:${tt}`)
              }), (0, Tt.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Tt.jsx)("i", {
                  className: bt()({
                    LoadoutBarBetter: "better" === pt,
                    LoadoutBarWorse: "worse" === pt
                  }),
                  style: {
                    width: 100 * Lt[tt] + "%"
                  }
                })
              })]
            }, tt)
          }))
        }), (0, Tt.jsx)(MG, {
          entry: pt,
          buy: At,
          canAfford: et,
          currency: kt
        })]
      })
    }

    function DG(tt) {
      let {
        entry: pt,
        buy: ht,
        canAfford: Lt,
        currency: Rt
      } = tt;
      const {
        meta: At
      } = pt;
      return (0, Tt.jsxs)("div", {
        className: bt()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: At.equipped,
          LoadoutCardLocked: !At.unlocked
        }),
        children: [!At.unlocked && (0, Tt.jsx)(Ut.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Tt.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Tt.jsx)(Ut.e, {
            name: At.icon
          })
        }), (0, Tt.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Tt.jsx)("b", {
            children: pt.key
          }), (0, Tt.jsx)("small", {
            children: At.description
          })]
        }), (0, Tt.jsx)(MG, {
          entry: pt,
          buy: ht,
          canAfford: Lt,
          currency: Rt
        })]
      })
    }

    function MG(tt) {
      let {
        entry: pt,
        buy: ht,
        canAfford: Lt,
        currency: Rt
      } = tt;
      const {
        t: At
      } = (0, Gt.A)(), {
        meta: et,
        item: mt
      } = pt, Ot = () => {
        ht(pt.key, mt)
      };
      return (0, Tt.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [et.equipped && (0, Tt.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Tt.jsx)(Ut.e, {
            name: "check"
          }), At("loadoutShop:equipped")]
        }), et.unlocked && !et.equipped && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)("span", {
            className: "LoadoutCardState",
            children: et.free ? At("loadoutShop:free") : At("loadoutShop:owned")
          }), (0, Tt.jsx)(kt.e, {
            className: "LoadoutCardButton",
            disabled: !Lt,
            onClick: Ot,
            children: At("loadoutShop:equip")
          })]
        }), !et.unlocked && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsxs)("span", {
            className: bt()("LoadoutPrice", {
              LoadoutPriceShort: !Lt
            }),
            children: [Rt && (0, Tt.jsx)(QG, {
              currency: Rt,
              className: "LoadoutPriceIcon"
            }), mt.cost]
          }), (0, Tt.jsx)(kt.m, {
            className: "LoadoutCardButton",
            disabled: !Lt,
            onClick: Ot,
            children: At("loadoutShop:unlock")
          })]
        })]
      })
    }

    function CG(tt) {
      let {
        shopInfo: pt,
        selectedCategoryKey: ht,
        selectCategory: Rt,
        buy: At,
        canAfford: bt,
        currencyAmounts: Ut
      } = tt;
      const {
        t: et
      } = (0, Gt.A)(), kt = kG(pt), {
        loadout: mt,
        items: Ot
      } = pt[ht], rt = tt => bt(tt, (0, db.c)(tt, null)), ft = {
        buy: (tt, pt) => {
          rt(pt) && At(tt, pt)
        },
        affordable: rt,
        currencyAmounts: Ut
      };
      return (0, Tt.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Tt.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Tt.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Tt.jsx)("h2", {
              children: et("loadoutShop:title")
            }), (0, Tt.jsx)("p", {
              children: et("loadoutShop:subtitle")
            })]
          }), (0, Tt.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: kt.map((tt => {
              var At, bt;
              const {
                config: Gt
              } = tt;
              return (0, Tt.jsxs)(Lt.Fragment, {
                children: ["perk" === Gt.slot && (0, Tt.jsx)(lG, {
                  points: Gt.points,
                  reached: (null !== (At = null === Ut || void 0 === Ut || null === (bt = Ut[Gt.pointsCurrency]) || void 0 === bt ? void 0 : bt.amount) && void 0 !== At ? At : 0) >= Gt.points
                }), (0, Tt.jsx)(XG, {
                  slot: tt,
                  items: pt[tt.categoryKey].items,
                  selected: tt.categoryKey === ht,
                  onClick: () => {
                    Rt(tt.categoryKey)
                  }
                })]
              }, tt.categoryKey)
            }))
          }), (0, Tt.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === mt || void 0 === mt ? void 0 : mt.slot) && (0, Tt.jsx)(dG, {
              items: Ot,
              ...ft
            }), "perk" === (null === mt || void 0 === mt ? void 0 : mt.slot) && (0, Tt.jsxs)(Tt.Fragment, {
              children: [(0, Tt.jsx)("p", {
                className: "LoadoutPickerNote",
                children: et("loadoutShop:tierPicker", {
                  tier: mt.tier,
                  points: mt.points
                })
              }), (0, Tt.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: OG(Ot, "perk").map((tt => (0, Tt.jsx)(DG, {
                  entry: tt,
                  buy: ft.buy,
                  canAfford: rt(tt.item),
                  currency: jG(Ut, tt.item)
                }, tt.key)))
              })]
            })]
          })]
        })
      })
    }

    function jG(tt, pt) {
      return pt.currency ? null === tt || void 0 === tt ? void 0 : tt[pt.currency] : void 0
    }

    function lG(tt) {
      let {
        points: pt,
        reached: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("div", {
        className: bt()("LoadoutStep", {
          LoadoutStepReached: ht
        }),
        title: Lt("loadoutShop:pointsTooltip", {
          points: pt
        }),
        children: [(0, Tt.jsx)(Ut.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Tt.jsxs)("span", {
          children: [ht && (0, Tt.jsx)(Ut.e, {
            name: "check"
          }), Lt("loadoutShop:points", {
            points: pt
          })]
        })]
      })
    }

    function XG(tt) {
      let {
        slot: pt,
        items: ht,
        selected: Lt,
        onClick: Rt
      } = tt;
      const {
        t: At
      } = (0, Gt.A)(), {
        config: et
      } = pt, kt = "gun" === et.slot ? sG(OG(ht, "gun")) : sG(OG(ht, "perk")), mt = "gun" === et.slot ? At("loadoutShop:gun") : At("loadoutShop:tier", {
        tier: et.tier
      });
      return (0, Tt.jsxs)("button", {
        type: "button",
        className: bt()("LoadoutSlot", {
          LoadoutSlotSelected: Lt,
          LoadoutSlotEmpty: !kt
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Lt ? "true" : void 0,
        "aria-pressed": Lt,
        onClick: Rt,
        children: [(0, Tt.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === kt || void 0 === kt ? void 0 : kt.meta.kind) && (0, Tt.jsx)(Pb.e, {
            itemName: kt.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === kt || void 0 === kt ? void 0 : kt.meta.kind) && (0, Tt.jsx)(Ut.e, {
            name: kt.meta.icon
          }), !kt && (0, Tt.jsx)(Ut.e, {
            name: "plus"
          })]
        }), (0, Tt.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Tt.jsx)("small", {
            children: mt
          }), (0, Tt.jsx)("b", {
            children: kt ? kt.key : At("gun" === et.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function sG(tt) {
      var pt;
      return null !== (pt = tt.find((tt => tt.meta.equipped))) && void 0 !== pt ? pt : null
    }

    function dG(tt) {
      let {
        items: pt,
        buy: ht,
        affordable: Lt,
        currencyAmounts: Rt
      } = tt;
      const {
        t: At
      } = (0, Gt.A)(), bt = OG(pt, "gun"), Ut = sG(bt), et = {};
      for (const {
          meta: Gt
        }
        of bt) {
        const tt = UG.d.get(`${Gt.gun}GunStats`),
          pt = iG(Gt.gun, tt);
        pt && (et[Gt.gun] = pt)
      }
      const kt = function(tt) {
          const pt = {},
            ht = {};
          for (const Rt of KG) {
            pt[Rt] = -1 / 0, ht[Rt] = 1 / 0;
            for (const Lt in tt) pt[Rt] = Math.max(pt[Rt], tt[Lt][Rt]), ht[Rt] = Math.min(ht[Rt], tt[Lt][Rt])
          }
          const Lt = {};
          for (const Rt in tt) {
            Lt[Rt] = {};
            for (const At of KG) Lt[Rt][At] = Math.max(.06, oG(At, tt[Rt][At], pt[At], ht[At]))
          }
          return Lt
        }(et),
        mt = Ut ? et[Ut.meta.gun] : void 0,
        [Ot, rt] = At("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [Ut && (0, Tt.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Ot, (0, Tt.jsx)("b", {
            className: "LoadoutGold",
            children: Ut.key
          }), rt]
        }), (0, Tt.jsx)("div", {
          className: "LoadoutGunGrid",
          children: bt.map((tt => (0, Tt.jsx)(BG, {
            entry: tt,
            stats: et[tt.meta.gun],
            bars: kt[tt.meta.gun],
            compared: tt.meta.equipped ? void 0 : mt,
            buy: ht,
            canAfford: Lt(tt.item),
            currency: jG(Rt, tt.item)
          }, tt.key)))
        })]
      })
    }
    var WG = ht(2169);
    const uG = (0, Lt.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var PG = ht(5796),
      gG = ht(37463);

    function FG(tt, pt, ht) {
      const Lt = tt.filter((tt => tt !== pt));
      return Lt.splice(ht, 0, pt), Lt
    }

    function nG(tt, pt) {
      return tt.length === pt.length && tt.every(((tt, ht) => tt === pt[ht]))
    }
    var vG = ht(37477);

    function ZG(tt) {
      let {
        count: pt,
        max: ht,
        canReset: Rt,
        onReset: At,
        onDone: et
      } = tt;
      const {
        t: kt
      } = (0, Gt.A)(), [mt, Ot] = (0, Lt.useState)(!1);
      return (0, Lt.useEffect)((() => {
        if (!mt) return;
        const tt = window.setTimeout((() => {
          Ot(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(tt)
        }
      }), [mt]), (0, Tt.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Tt.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: kt("bedwarsShop:editing")
        }), (0, Tt.jsxs)("span", {
          className: bt()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: pt >= ht
          }),
          title: kt("bedwarsShop:pinnedCount", {
            pinned: pt,
            max: ht
          }),
          children: [(0, Tt.jsx)(Ut.e, {
            name: "thumbs-up"
          }), pt, "/", ht]
        }), (0, Tt.jsxs)("button", {
          type: "button",
          className: bt()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: mt
          }),
          disabled: !Rt,
          "aria-label": kt("bedwarsShop:resetQuickBuy"),
          title: kt("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            mt ? (Ot(!1), At()) : Ot(!0)
          },
          children: [(0, Tt.jsx)(Ut.e, {
            name: "rotate-left"
          }), mt && kt("bedwarsShop:resetConfirm")]
        }), (0, Tt.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: et,
          children: [(0, Tt.jsx)(Ut.e, {
            name: "check"
          }), kt("bedwarsShop:done")]
        })]
      })
    }
    var yG = ht(37479);

    function NG(tt) {
      let {
        item: pt,
        state: ht,
        currency: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)();
      if ("done" === ht || "lost" === ht) {
        var At;
        const tt = null === (At = pt.bedwars) || void 0 === At ? void 0 : At.tiers,
          Lt = void 0 !== tt && tt.owned >= tt.total;
        return (0, Tt.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Tt.jsx)(Ut.e, {
            name: "done" === ht ? "check" : "xmark"
          }), Lt && Rt("bedwarsShop:max"), !Lt && pt.buyButtonText && (0, Tt.jsx)(vb.c, {
            text: pt.buyButtonText
          })]
        })
      }
      return (0, Tt.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Lt && (0, Tt.jsx)(QG, {
          currency: Lt,
          className: "BedwarsTilePriceIcon"
        }), (0, Tt.jsx)("b", {
          children: (0, db.c)(pt, null)
        }), "short" === ht && (0, Tt.jsx)(Ut.e, {
          name: "lock"
        })]
      })
    }

    function wG(tt) {
      var pt;
      let {
        item: ht
      } = tt;
      return (0, Tt.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Tt.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [ht.image && (0, Tt.jsx)(Fb, {
            item: ht
          }), (null !== (pt = ht.amount) && void 0 !== pt ? pt : 0) > 1 && (0, Tt.jsx)("b", {
            className: "BedwarsTileAmount",
            children: ht.amount
          })]
        })
      })
    }

    function xG(tt) {
      var pt, ht, Rt, At, et;
      let {
        itemKey: kt,
        keyCode: mt,
        touch: Ot,
        item: rt,
        state: ft,
        currency: Kt,
        waiting: it,
        actions: qt
      } = tt;
      const {
        t: ot
      } = (0, Gt.A)(), It = (0, Lt.useRef)(null), Qt = (0, Lt.useRef)({
        itemKey: kt,
        state: ft,
        actions: qt
      });
      Qt.current = {
        itemKey: kt,
        state: ft,
        actions: qt
      };
      const Yt = (0, Lt.useRef)(null),
        Bt = (0, Lt.useRef)(0),
        Dt = (0, Lt.useRef)(0),
        Mt = (0, Lt.useRef)(null),
        Ct = (0, Lt.useRef)(!1),
        jt = !0 === (null === (pt = rt.bedwars) || void 0 === pt ? void 0 : pt.stackable),
        lt = null === (ht = rt.bedwars) || void 0 === ht ? void 0 : ht.board,
        Xt = () => {
          var tt, pt;
          window.clearTimeout(Bt.current), window.clearInterval(Dt.current), null === (tt = Mt.current) || void 0 === tt || tt.abort(), Mt.current = null, Yt.current = null, null === (pt = It.current) || void 0 === pt || pt.classList.remove("BedwarsTileHolding")
        };
      (0, Lt.useEffect)((() => Xt), []);
      return (0, Tt.jsxs)("button", {
        ref: It,
        type: "button",
        className: bt()("BedwarsTile", `BedwarsTile-${ft}`),
        "data-key-code": null !== mt && void 0 !== mt ? mt : void 0,
        "aria-disabled": "done" === ft || "lost" === ft || void 0,
        "data-pad-repeat": null !== (Rt = (0, wb.d)(rt)) && void 0 !== Rt ? Rt : void 0,
        "data-pad-repeat-wait": it || void 0,
        onPointerDown: tt => {
          if (tt.button > 0 || (0, Nb.o)(tt.nativeEvent)) return;
          Xt(), Ct.current = !1, Yt.current = {
            x: tt.clientX,
            y: tt.clientY
          };
          const pt = "mouse" !== tt.pointerType;
          Bt.current = window.setTimeout((() => {
            (tt => {
              const pt = It.current;
              if (!Yt.current || !pt) return;
              const ht = jt && "buy" === Qt.current.state;
              if ((ht || tt) && (Ct.current = !0, tt && Qt.current.actions.showTip(Qt.current.itemKey, pt), ht && Qt.current.actions.attempt(Qt.current.itemKey, pt, !1))) {
                pt.classList.add("BedwarsTileHolding");
                const tt = new AbortController;
                window.addEventListener("pointerdown", Xt, {
                  capture: !0,
                  signal: tt.signal
                }), window.addEventListener("blur", Xt, {
                  signal: tt.signal
                }), document.addEventListener("visibilitychange", Xt, {
                  signal: tt.signal
                }), Mt.current = tt;
                let ht = 0;
                Dt.current = window.setInterval((() => {
                  (++ht > 16 || !Qt.current.actions.attempt(Qt.current.itemKey, pt, !0)) && Xt()
                }), 250)
              }
            })(pt)
          }), 380)
        },
        onPointerMove: tt => {
          const pt = Yt.current;
          !pt || Ct.current || (0, Cb.d)(pt, tt) || window.clearTimeout(Bt.current)
        },
        onPointerUp: Xt,
        onPointerCancel: Xt,
        onPointerLeave: tt => {
          Xt(), "mouse" === tt.pointerType && qt.showTip(null, null)
        },
        onPointerEnter: tt => {
          "mouse" === tt.pointerType && It.current && qt.showTip(kt, It.current)
        },
        onContextMenu: tt => {
          tt.preventDefault()
        },
        onClick: tt => {
          const pt = Ct.current && tt.detail > 0;
          tt.detail > 0 && (Ct.current = !1), pt || It.current && qt.attempt(kt, It.current, !1)
        },
        children: [(mt || Ot || rt.badge) && (0, Tt.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [mt && (0, Tt.jsx)(iR.e, {
            keyCode: mt,
            padHidesKey: !0
          }), Ot && (0, Tt.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: tt => {
              tt.stopPropagation()
            },
            onClick: tt => {
              tt.stopPropagation(), qt.showTip(kt, It.current)
            },
            children: (0, Tt.jsx)(Ut.e, {
              name: "circle-info"
            })
          }), rt.badge && (0, Tt.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Tt.jsx)(vb.c, {
              text: rt.badge.text
            })
          })]
        }), (null === (At = rt.bedwars) || void 0 === At ? void 0 : At.tiers) && (0, Tt.jsx)(yG.c, {
          owned: rt.bedwars.tiers.owned,
          total: rt.bedwars.tiers.total
        }), (0, Tt.jsx)(wG, {
          item: rt
        }), (0, Tt.jsxs)("span", {
          className: "BedwarsTileName",
          children: [lt && ot(`bedwarsShop:${lt}`), !lt && (0, Tt.jsx)(vb.c, {
            text: null !== (et = rt.customTitle) && void 0 !== et ? et : kt
          })]
        }), lt && (0, Tt.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Tt.jsx)(vb.c, {
            text: rt.description
          })
        }), (0, Tt.jsx)(NG, {
          item: rt,
          state: ft,
          currency: Kt
        })]
      })
    }

    function HG(tt) {
      tt.animate([{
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

    function VG(tt) {
      var pt, ht;
      let {
        itemKey: Lt,
        item: Rt,
        className: At,
        corner: Ut,
        extra: Gt,
        bar: et,
        ...kt
      } = tt;
      return (0, Tt.jsxs)("button", {
        type: "button",
        className: bt()("BedwarsTile", "BedwarsEditTile", At),
        onContextMenu: tt => {
          tt.preventDefault()
        },
        ...kt,
        children: [(0, Tt.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Ut
        }), Gt, (null === (pt = Rt.bedwars) || void 0 === pt ? void 0 : pt.tiers) && (0, Tt.jsx)(yG.c, {
          owned: Rt.bedwars.tiers.owned,
          total: Rt.bedwars.tiers.total
        }), (0, Tt.jsx)(wG, {
          item: Rt
        }), (0, Tt.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Tt.jsx)(vb.c, {
            text: null !== (ht = Rt.customTitle) && void 0 !== ht ? ht : Lt
          })
        }), et]
      })
    }

    function cG(tt) {
      let {
        shopInfo: pt,
        categoryKey: ht,
        editable: Rt,
        draft: At,
        setDraft: et,
        touch: kt,
        tileStateOf: mt,
        currencyOf: Ot,
        keyCodes: rt
      } = tt;
      const {
        t: ft
      } = (0, Gt.A)(), Kt = Rt.maxPins, [it, qt] = (0, Lt.useState)(null), ot = null !== it && At.includes(it) ? it : null, It = function(tt) {
        const [pt, ht] = (0, Lt.useState)(null), Rt = (0, Lt.useRef)(null), At = (0, Lt.useRef)(null), bt = (0, Lt.useRef)(!1), Ut = (0, Lt.useRef)(tt);
        return Ut.current = tt, (0, Lt.useEffect)((() => () => {
          var tt;
          null === (tt = At.current) || void 0 === tt || tt.abort()
        }), []), {
          dragging: pt,
          ghostRef: Rt,
          onPointerDown: (tt, pt) => {
            var Lt;
            if (bt.current = !1, pt.button > 0 || (0, Nb.o)(pt.nativeEvent)) return;
            null === (Lt = At.current) || void 0 === Lt || Lt.abort();
            const Gt = new AbortController;
            At.current = Gt;
            const et = {
                x: pt.clientX,
                y: pt.clientY
              },
              kt = pt.pointerId;
            let mt = !1;
            window.addEventListener("pointermove", (pt => {
              if (pt.pointerId !== kt || !mt && (0, Cb.d)(et, pt)) return;
              mt || (mt = !0, ht({
                pin: tt,
                x: pt.clientX,
                y: pt.clientY
              }));
              const Lt = Rt.current;
              Lt && (Lt.style.left = `${pt.clientX}px`, Lt.style.top = `${pt.clientY}px`), Ut.current(tt, pt.clientX, pt.clientY)
            }), {
              signal: Gt.signal
            });
            const Tt = tt => {
              tt.pointerId === kt && (Gt.abort(), mt && (bt.current = !0, ht(null)))
            };
            window.addEventListener("pointerup", Tt, {
              signal: Gt.signal
            }), window.addEventListener("pointercancel", Tt, {
              signal: Gt.signal
            })
          },
          endsDrag: () => {
            const tt = bt.current;
            return bt.current = !1, tt
          }
        }
      }(((tt, pt, ht) => {
        var Lt;
        const Rt = null === (Lt = document.elementFromPoint(pt, ht)) || void 0 === Lt ? void 0 : Lt.closest("[data-qb-slot]"),
          bt = Rt ? Math.min(Number(Rt.dataset.qbSlot), At.length - 1) : -1; - 1 !== bt && At[bt] !== tt && et(FG(At, tt, bt))
      })), Qt = pt[ht].items;
      if (ht !== Rt.categoryKey) return (0, Tt.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, gG.w)(Qt).map((tt => {
          var pt;
          const ht = Qt[tt],
            Lt = null === (pt = ht.bedwars) || void 0 === pt ? void 0 : pt.pin,
            Rt = void 0 !== Lt && At.includes(Lt);
          return (0, Tt.jsx)(VG, {
            itemKey: tt,
            item: ht,
            className: bt()({
              BedwarsEditTilePinned: Rt,
              BedwarsEditTileOff: void 0 === Lt || !Rt && At.length >= Kt
            }),
            "aria-disabled": void 0 === Lt || void 0,
            "aria-pressed": Rt,
            corner: null,
            bar: (0, Tt.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Tt.jsx)(Ut.e, {
                name: Rt ? "check" : "plus"
              }), ft(Rt ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: tt => {
              const pt = void 0 === Lt ? null : function(tt, pt, ht) {
                return tt.includes(pt) ? tt.filter((tt => tt !== pt)) : tt.length < ht ? [...tt, pt] : null
              }(At, Lt, Kt);
              pt ? et(pt) : HG(tt.currentTarget)
            }
          }, tt)
        }))
      });
      const Yt = function(tt) {
          const pt = new Map;
          for (const {
              categoryKey: Lt,
              tab: Rt
            }
            of(0, gG.i)(tt)) {
            if (null === Rt || "quickBuy" === Rt) continue;
            const At = tt[Lt].items;
            for (const tt in At) {
              var ht;
              const Rt = null === (ht = At[tt].bedwars) || void 0 === ht ? void 0 : ht.pin;
              void 0 === Rt || pt.has(Rt) || pt.set(Rt, {
                categoryKey: Lt,
                itemKey: tt
              })
            }
          }
          return pt
        }(pt),
        Bt = At.flatMap((tt => {
          const ht = Yt.get(tt);
          return ht ? [{
            pin: tt,
            ...ht,
            item: pt[ht.categoryKey].items[ht.itemKey]
          }] : []
        })),
        Dt = function(tt) {
          return (0, gG.w)(tt).filter((pt => {
            var ht;
            return void 0 === (null === (ht = tt[pt].bedwars) || void 0 === ht ? void 0 : ht.pin)
          }))
        }(Qt),
        Mt = Math.max(0, Kt - Bt.length),
        Ct = It.dragging && Yt.get(It.dragging.pin),
        jt = tt => {
          null !== ot && et(FG(At, ot, Math.min(tt, At.length - 1))), qt(null)
        };
      return (0, Tt.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Bt.map(((tt, pt) => {
          var ht, Lt;
          let {
            pin: Rt,
            itemKey: Gt,
            item: Kt
          } = tt;
          const it = kt ? null : null !== (ht = rt[pt]) && void 0 !== ht ? ht : null;
          return (0, Tt.jsx)(VG, {
            itemKey: Gt,
            item: Kt,
            className: bt()("BedwarsEditTileMovable", `BedwarsTile-${mt(Kt)}`, {
              BedwarsEditTileSelected: ot === Rt,
              BedwarsEditTileDragging: (null === (Lt = It.dragging) || void 0 === Lt ? void 0 : Lt.pin) === Rt
            }),
            "data-qb-slot": pt,
            "data-pad-key": `quickBuy-${Rt}`,
            "aria-pressed": ot === Rt,
            corner: (0, Tt.jsxs)(Tt.Fragment, {
              children: [it && (0, Tt.jsx)(iR.e, {
                keyCode: it,
                padHidesKey: !0
              }), kt && (0, Tt.jsx)(Ut.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Tt.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": ft("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: tt => {
                tt.stopPropagation()
              },
              onClick: tt => {
                tt.stopPropagation(), qt(null), et(At.filter((tt => tt !== Rt)))
              },
              children: (0, Tt.jsx)(Ut.e, {
                name: "xmark"
              })
            }),
            bar: (0, Tt.jsx)(NG, {
              item: Kt,
              state: mt(Kt),
              currency: Ot(Kt)
            }),
            onPointerDown: tt => {
              It.onPointerDown(Rt, tt)
            },
            onClick: () => {
              It.endsDrag() || (null === ot || ot === Rt ? qt(ot === Rt ? null : Rt) : jt(pt))
            }
          }, Rt)
        })), Dt.map(((tt, pt) => {
          var ht;
          const Lt = Qt[tt],
            Rt = kt ? null : null !== (ht = rt[Bt.length + pt]) && void 0 !== ht ? ht : null;
          return (0, Tt.jsx)(VG, {
            itemKey: tt,
            item: Lt,
            className: bt()("BedwarsEditTileLocked", `BedwarsTile-${mt(Lt)}`),
            "data-qb-slot": Bt.length + pt,
            title: ft("bedwarsShop:luckyLocked"),
            corner: (0, Tt.jsxs)(Tt.Fragment, {
              children: [Rt && (0, Tt.jsx)(iR.e, {
                keyCode: Rt,
                padHidesKey: !0
              }), Lt.badge && (0, Tt.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Tt.jsx)(vb.c, {
                  text: Lt.badge.text
                })
              })]
            }),
            extra: (0, Tt.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Tt.jsx)(Ut.e, {
                name: "lock"
              })
            }),
            bar: (0, Tt.jsx)(NG, {
              item: Lt,
              state: mt(Lt),
              currency: Ot(Lt)
            }),
            onClick: tt => {
              null === ot ? HG(tt.currentTarget) : jt(At.length - 1)
            }
          }, tt)
        })), Array.from({
          length: Mt
        }, ((tt, pt) => (0, Tt.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Bt.length + Dt.length + pt,
          children: (0, Tt.jsx)(Ut.e, {
            name: "plus"
          })
        }, pt))), It.dragging && Ct && (0, Tt.jsx)("span", {
          ref: It.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: It.dragging.x,
            top: It.dragging.y
          },
          children: (0, Tt.jsx)(Fb, {
            item: pt[Ct.categoryKey].items[Ct.itemKey]
          })
        })]
      })
    }
    var zG = ht(2422);
    const aG = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      EG = new Map([
        [zG.h, "shield-halved"],
        [zG.k, "gavel"],
        [zG.n, "hammer"]
      ]);

    function SG(tt) {
      let {
        tabs: pt,
        labels: ht,
        named: Lt,
        selectedCategoryKey: Rt,
        selectCategory: At,
        quickBuyDot: kt,
        disabled: mt,
        editKey: Ot,
        manageLobby: rt
      } = tt;
      const {
        t: ft
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("nav", {
        className: bt()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Lt
        }),
        "data-pad-tabs": "2",
        children: [pt.map(((tt, pt) => {
          var Gt;
          const {
            categoryKey: Ot,
            tab: rt
          } = tt, ft = Ot === Rt, Kt = ht[pt];
          return (0, Tt.jsxs)("button", {
            type: "button",
            className: bt()("BedwarsShopTab", {
              BedwarsShopTabSelected: ft
            }),
            "aria-label": Lt ? void 0 : Kt,
            title: Lt ? void 0 : Kt,
            "aria-pressed": ft,
            disabled: mt(tt),
            "data-pad-tab": !0,
            "data-pad-selected": ft ? "true" : void 0,
            "data-pad-default-focus": ft && (0, wb.g)(Ot) || void 0,
            onClick: () => {
              At(Ot)
            },
            children: [(0, Tt.jsx)(Ut.e, {
              name: null === rt ? null !== (Gt = EG.get(Ot)) && void 0 !== Gt ? Gt : "list" : aG[rt]
            }), Lt && (0, Tt.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Kt
            }), "quickBuy" === rt && !ft && kt && (0, Tt.jsx)(et.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Ot)
        })), Ot && (0, Tt.jsx)("button", {
          type: "button",
          className: bt()("BedwarsShopTab", {
            BedwarsShopTabSelected: Ot.editing
          }),
          "aria-label": ft(Ot.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: ft(Ot.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Ot.editing,
          disabled: Ot.disabled,
          onClick: Ot.toggle,
          children: (0, Tt.jsx)(Ut.e, {
            name: Ot.editing ? "check" : "pen"
          })
        }), rt && (0, Tt.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": ft("lobbyManageEntry:manageLobby"),
          title: ft("lobbyManageEntry:manageLobby"),
          onClick: rt,
          "data-pad-destructive": !0,
          children: (0, Tt.jsx)(Ut.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function JG(tt) {
      var pt;
      const ht = function(tt) {
          var pt;
          const ht = (0, gG.i)(tt).find((tt => {
              let {
                tab: pt
              } = tt;
              return "quickBuy" === pt
            })),
            Lt = ht && (null === (pt = tt[ht.categoryKey].bedwars) || void 0 === pt ? void 0 : pt.quickBuy);
          return ht && Lt ? {
            categoryKey: ht.categoryKey,
            ...Lt
          } : null
        }(tt),
        [Rt, At] = (0, Lt.useState)(null),
        bt = (0, Lt.useRef)(Rt);
      bt.current = Rt;
      const Ut = null === ht || void 0 === ht ? void 0 : ht.pins,
        Gt = (0, Lt.useRef)(Ut);
      Gt.current = Ut;
      const [et, kt] = (0, Lt.useState)(null), mt = () => {
        var tt;
        const pt = bt.current;
        if (!pt) return null;
        const ht = null !== (tt = Gt.current) && void 0 !== tt ? tt : pt.from;
        return nG(pt.pins, pt.from) || nG(pt.pins, ht) ? null : (Yt.gameBridge.send("saveBedwarsQuickBuy", {
          pins: pt.pins
        }), ht)
      }, Tt = () => {
        const tt = mt();
        tt && kt(tt), At(null)
      }, Ot = null !== ht;
      (0, Lt.useEffect)((() => {
        !Ot && bt.current && Tt()
      }), [Ot]), (0, Lt.useEffect)((() => () => {
        mt()
      }), []);
      const rt = null !== et && void 0 !== Ut && nG(Ut, et);
      return et && !rt && kt(null), {
        editable: ht,
        saving: rt,
        draft: null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.pins) && void 0 !== pt ? pt : null,
        setDraft: tt => {
          At((pt => pt && {
            from: pt.from,
            pins: tt
          }))
        },
        start: () => {
          ht && At({
            from: ht.pins,
            pins: [...ht.pins]
          })
        },
        finish: Tt
      }
    }

    function te(tt) {
      let {
        scrollerRef: pt
      } = tt;
      const ht = (0, Lt.useRef)(null),
        Rt = (0, Lt.useRef)(null);
      (0, Lt.useEffect)((() => {
        const tt = pt.current,
          Lt = ht.current,
          At = Rt.current;
        if (!tt || !Lt || !At) return;
        const bt = () => {
          const pt = tt.clientHeight / Math.max(1, tt.scrollHeight);
          Lt.classList.toggle("BedwarsShopScrollbarIdle", tt.scrollHeight - tt.clientHeight <= 1);
          const ht = Math.max(28, Math.round(Lt.clientHeight * Math.min(1, pt))),
            Rt = Math.max(1, tt.scrollHeight - tt.clientHeight);
          At.style.height = `${ht}px`, At.style.transform = `translateY(${Math.round((Lt.clientHeight-ht)*tt.scrollTop/Rt)}px)`
        };
        bt(), tt.addEventListener("scroll", bt, {
          passive: !0
        });
        const Ut = new ResizeObserver(bt);
        return Ut.observe(tt), tt.firstElementChild && Ut.observe(tt.firstElementChild), () => {
          tt.removeEventListener("scroll", bt), Ut.disconnect()
        }
      }), [pt]);
      return (0, Tt.jsx)("div", {
        ref: ht,
        className: "BedwarsShopScrollbar",
        onPointerDown: tt => {
          const ht = pt.current,
            Lt = Rt.current;
          if (!ht || !Lt || tt.target !== tt.currentTarget) return;
          const At = tt.clientY < Lt.getBoundingClientRect().top;
          ht.scrollBy({
            top: (At ? -1 : 1) * ht.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Tt.jsx)("div", {
          ref: Rt,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: tt => {
            const Lt = pt.current,
              At = ht.current,
              bt = Rt.current;
            if (!Lt || !At || !bt) return;
            tt.preventDefault(), tt.stopPropagation(), bt.setPointerCapture(tt.pointerId);
            const Ut = tt.clientY,
              Gt = Lt.scrollTop,
              et = (Lt.scrollHeight - Lt.clientHeight) / Math.max(1, At.clientHeight - bt.offsetHeight),
              kt = tt => {
                Lt.scrollTop = Gt + (tt.clientY - Ut) * et
              },
              mt = () => {
                bt.removeEventListener("pointermove", kt), bt.removeEventListener("pointerup", mt), bt.removeEventListener("pointercancel", mt)
              };
            bt.addEventListener("pointermove", kt), bt.addEventListener("pointerup", mt), bt.addEventListener("pointercancel", mt)
          }
        })
      })
    }
    var pe = ht(37490),
      he = ht(37483),
      Le = ht(37485);

    function Re(tt) {
      let {
        currencyAmounts: pt,
        fx: ht,
        onFxEnd: Lt
      } = tt;
      return (0, Tt.jsx)("div", {
        className: "BedwarsShopWallet",
        children: pt && Ae(Object.keys(pt)).map((tt => {
          const Rt = pt[tt];
          return Rt.hidden ? null : (0, Tt.jsx)(be, {
            currency: tt,
            info: Rt,
            fx: ht.filter((pt => pt.currency === tt)),
            onFxEnd: Lt
          }, tt)
        }))
      })
    }

    function Ae(tt) {
      const pt = tt => {
        const pt = Le.d.indexOf(tt);
        return -1 === pt ? Le.d.length : pt
      };
      return [...tt].sort(((tt, ht) => pt(tt) - pt(ht)))
    }

    function be(tt) {
      var pt;
      let {
        currency: ht,
        info: Rt,
        fx: At,
        onFxEnd: Ut
      } = tt;
      const Gt = (0, Lt.useRef)(null),
        et = (0, Lt.useRef)(null);
      (0, he.d)(ht, et);
      const kt = (0, he.e)(ht, Rt.amount),
        mt = null === (pt = At.findLast((tt => null === tt.amount))) || void 0 === pt ? void 0 : pt.id;
      return (0, Lt.useEffect)((() => {
        var tt;
        void 0 !== mt && (null === (tt = Gt.current) || void 0 === tt || tt.animate([{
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
      }), [mt]), (0, Tt.jsxs)("span", {
        ref: Gt,
        className: bt()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === kt
        }),
        title: ht,
        children: [(0, Tt.jsx)(QG, {
          currency: Rt,
          className: "BedwarsShopChipIcon",
          iconRef: et
        }), (0, Tt.jsx)("b", {
          children: (0, pe.b)(kt, 4)
        }), At.map((tt => (0, Tt.jsx)("i", {
          className: null === tt.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Ut(tt.id)
          },
          children: null !== tt.amount && `-${tt.amount}`
        }, tt.id)))]
      })
    }
    const Ue = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let Ge = !1;

    function ee() {
      return !Ge
    }
    const ke = ["upgrades", "luckyUpgrades"],
      me = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function Te(tt) {
      var pt, ht, Rt;
      const {
        shopInfo: At,
        selectedCategoryKey: Ut,
        selectCategory: et,
        canAfford: kt,
        currencyAmounts: Ot,
        awaitingPurchase: rt,
        message: ft,
        renderCategoryRows: Kt,
        manageLobby: it
      } = tt, {
        t: qt
      } = (0, Gt.A)(), {
        isTouchScreen: ot
      } = (0, lt.l)(["isTouchScreen"]), It = !0 === (null === (pt = (0, vG.h)()) || void 0 === pt ? void 0 : pt.goldDot), Qt = (0, Lt.useContext)(uG), Yt = (0, LL.m)(mt.q) ? gG.b : gG.e, Bt = (0, gG.r)(At, Yt), Dt = Bt > Yt.maxRows, Mt = (0, Lt.useRef)(null), Ct = (0, Lt.useRef)(0), [jt, Xt] = (0, Lt.useState)(null), [st, dt] = (0, Lt.useState)([]), [Wt, ut] = (0, Lt.useState)([]), Pt = JG(At), gt = Pt.draft, Ft = (0, gG.i)(At), nt = (0, Lt.useRef)(null), vt = Ft.map((tt => {
        var pt;
        let {
          categoryKey: ht,
          tab: Lt
        } = tt;
        return qt(null === Lt ? null !== (pt = At[ht].customTitle) && void 0 !== pt ? pt : ht : `bedwarsShop:${Lt}`)
      })), Zt = function(tt, pt) {
        const [ht, Rt] = (0, Lt.useState)(""), [At, bt] = (0, Lt.useState)("measureIcons"), Ut = (0, Lt.useRef)(0);
        return (0, Lt.useLayoutEffect)((() => {
          const pt = tt.current,
            ht = null === pt || void 0 === pt ? void 0 : pt.querySelector(".BedwarsShopWallet");
          if (!pt || !ht) return;
          const Lt = new ResizeObserver((() => {
            Rt(`${pt.offsetWidth}:${ht.offsetWidth}`)
          }));
          return Lt.observe(pt), Lt.observe(ht), () => {
            Lt.disconnect()
          }
        }), [tt]), (0, Lt.useLayoutEffect)((() => {
          bt("measureIcons")
        }), [ht, pt]), (0, Lt.useLayoutEffect)((() => {
          const pt = tt.current;
          pt && 0 !== pt.offsetWidth && ("measureIcons" === At ? (Ut.current = pt.offsetHeight, bt("measureNames")) : "measureNames" === At && bt(pt.offsetHeight > Ut.current || pt.scrollWidth > pt.clientWidth + 1 ? "icons" : "names"))
        }), [At, ht, tt]), "names" === At || "measureNames" === At
      }(nt, [...vt, it && "manageLobby", Pt.editable && "editQuickBuy", gt && "editing"].join()), yt = null === (ht = Ft.find((tt => tt.categoryKey === Ut))) || void 0 === ht ? void 0 : ht.tab, Nt = null === yt, wt = At[Ut].items, xt = (0, gG.k)(wt), Ht = tt => kt(tt, (0, db.c)(tt, null)), Vt = tt => tt.currency ? null === Ot || void 0 === Ot ? void 0 : Ot[tt.currency] : void 0, ct = (0, Lt.useRef)({
        props: tt,
        items: wt,
        selectedTab: yt
      });
      ct.current = {
        props: tt,
        items: wt,
        selectedTab: yt
      }, (0, Lt.useEffect)((() => {
        var tt;
        null === (tt = Mt.current) || void 0 === tt || tt.scrollTo({
          top: 0
        }), Xt(null)
      }), [Ut]), (0, PG.e)((tt => !ot && me.includes(tt.code) && !tt.ctrlKey && !tt.altKey && !tt.metaKey && !(0, WG.isTypingInInput)()), (tt => {
        var pt, ht;
        (tt.stopPropagation(), tt.repeat) || (null === (pt = Mt.current) || void 0 === pt || null === (ht = pt.querySelector(`.BedwarsTile[data-key-code="${tt.code}"]`)) || void 0 === ht || ht.click())
      }));
      const zt = tt => {
          dt((pt => [...pt, tt]))
        },
        Et = {
          attempt: (tt, pt, ht) => {
            const {
              props: Lt,
              items: Rt,
              selectedTab: At
            } = ct.current, bt = Rt[tt];
            if (!bt) return !1;
            if (ht && Lt.awaitingPurchase) return !0;
            const Ut = (0, db.c)(bt, null),
              Gt = (0, gG.A)(bt, Lt.canAfford(bt, Ut));
            if ("buy" !== Gt) return pt.animate([{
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
            }), "short" === Gt && bt.currency && zt({
              id: Ct.current++,
              currency: bt.currency,
              amount: null
            }), !1;
            Lt.buy(tt, bt), pt.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), bt.currency && Ut > 0 && zt({
              id: Ct.current++,
              currency: bt.currency,
              amount: Ut
            });
            const et = pt.querySelector(".BedwarsTileArtBox");
            if (et && At && !ke.includes(At)) {
              const tt = et.getBoundingClientRect(),
                pt = {
                  id: Ct.current++,
                  item: bt,
                  left: tt.left,
                  top: tt.top,
                  size: tt.width,
                  drop: window.innerHeight - tt.top
                };
              ut((tt => [...tt, pt]))
            }
            return !0
          },
          showTip: (tt, pt) => {
            if (null === tt || null === pt) return void Xt(null);
            const ht = pt.getBoundingClientRect();
            Xt({
              itemKey: tt,
              left: ht.left + ht.width / 2,
              top: ht.top,
              bottom: ht.bottom
            })
          }
        },
        St = (tt, pt, ht) => {
          var Lt;
          const Rt = wt[pt];
          return (0, Tt.jsx)(xG, {
            itemKey: pt,
            keyCode: null !== (Lt = me[ht]) && void 0 !== Lt ? Lt : null,
            touch: ot,
            item: Rt,
            state: (0, gG.A)(Rt, Ht(Rt)),
            currency: Vt(Rt),
            waiting: rt,
            actions: Et
          }, tt)
        },
        Jt = Pt.editable,
        tp = Jt && {
          editing: null !== gt,
          disabled: Pt.saving,
          toggle: () => {
            null === gt ? Pt.start() : Pt.finish(), et(Jt.categoryKey)
          }
        },
        pp = jt ? wt[jt.itemKey] : void 0;
      ! function(tt, pt) {
        const ht = (0, Lt.useRef)(tt);
        ht.current = tt, (0, Lt.useEffect)((() => {
          const tt = () => {
            Ge = ht.current, pt(null)
          };
          return window.addEventListener("pointerdown", tt, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", tt, {
              capture: !0
            }), Ge = !1
          }
        }), [pt])
      }(void 0 !== pp, Xt);
      const hp = {
        "--bwRows": Math.min(Yt.maxRows, Bt),
        "--bwCols": Yt.columns,
        "--bwRepeat": "250ms"
      };
      return (0, Tt.jsxs)("div", {
        className: bt()("BedwarsShopHost", {
          BedwarsShopTouch: ot,
          BedwarsShopScrolls: Dt
        }),
        style: hp,
        children: [(0, Tt.jsxs)("div", {
          className: bt()("BedwarsShop", {
            BedwarsShopEditing: gt
          }),
          children: [(0, Tt.jsx)("div", {
            ref: Qt,
            className: "BedwarsShopClose"
          }), (0, Tt.jsxs)("header", {
            ref: nt,
            className: "BedwarsShopHead",
            children: [(0, Tt.jsx)(SG, {
              tabs: Ft,
              labels: vt,
              named: Zt,
              selectedCategoryKey: Ut,
              selectCategory: et,
              quickBuyDot: It,
              disabled: tt => {
                let {
                  categoryKey: pt,
                  tab: ht
                } = tt;
                return null !== gt && ! function(tt, pt) {
                  return "quickBuy" === tt || Object.values(pt).some((tt => {
                    var pt;
                    return void 0 !== (null === (pt = tt.bedwars) || void 0 === pt ? void 0 : pt.pin)
                  }))
                }(ht, At[pt].items)
              },
              editKey: tp,
              manageLobby: it
            }), gt && Jt && tp && (0, Tt.jsx)(ZG, {
              count: gt.length,
              max: Jt.maxPins,
              canReset: !nG(gt, Jt.defaults),
              onReset: () => {
                Pt.setDraft([...Jt.defaults])
              },
              onDone: tp.toggle
            }), !gt && (0, Tt.jsx)(Re, {
              currencyAmounts: Ot,
              fx: st,
              onFxEnd: tt => {
                dt((pt => pt.filter((pt => pt.id !== tt))))
              }
            })]
          }), (0, Tt.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, Tt.jsx)("div", {
              ref: Mt,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Xt(null)
              },
              children: (0, Tt.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [Nt && (0, Tt.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Kt()
                }), xt.length > 0 && (0, Tt.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": xt.length
                  },
                  children: xt.map(((tt, pt) => {
                    let {
                      stat: ht,
                      itemKey: Lt
                    } = tt;
                    return St(ht, Lt, pt)
                  }))
                }), gt && Jt && !Nt && (0, Tt.jsx)(cG, {
                  shopInfo: At,
                  categoryKey: Ut,
                  editable: Jt,
                  draft: gt,
                  setDraft: Pt.setDraft,
                  touch: ot,
                  tileStateOf: tt => (0, gG.A)(tt, Ht(tt)),
                  currencyOf: Vt,
                  keyCodes: me
                }, Ut), !gt && !Nt && (0, Tt.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, gG.w)(wt).map(((tt, pt) => St(tt, tt, xt.length + pt)))
                })]
              })
            }), (0, Tt.jsx)(te, {
              scrollerRef: Mt
            })]
          }), ft]
        }), jt && pp && (0, Tt.jsxs)("div", {
          className: bt()("BedwarsShopTip", {
            BedwarsShopTipBelow: jt.top < 120
          }),
          style: {
            "--bwTipX": `${jt.left}px`,
            top: jt.top < 120 ? jt.bottom : jt.top
          },
          children: [(0, Tt.jsx)("b", {
            children: (0, Tt.jsx)(vb.c, {
              text: null !== (Rt = pp.customTitle) && void 0 !== Rt ? Rt : jt.itemKey
            })
          }), (0, Tt.jsx)(vb.c, {
            text: pp.description
          })]
        }), Wt.map((tt => (0, Tt.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: tt.left,
            top: tt.top,
            width: tt.size,
            height: tt.size,
            "--bwDrop": `${tt.drop}px`
          },
          onAnimationEnd: () => {
            ut((pt => pt.filter((pt => pt.id !== tt.id))))
          },
          children: tt.item.image && (0, Tt.jsx)(Fb, {
            item: tt.item
          })
        }, tt.id)))]
      })
    }

    function Oe(tt) {
      let {
        currency: pt,
        info: ht,
        smaller: Rt,
        show: At
      } = tt;
      const Ut = (0, Lt.useRef)(null);
      (0, he.d)(pt, Ut, At);
      const Gt = (0, he.e)(pt, ht.amount);
      return (0, Tt.jsxs)("div", {
        className: bt()("ShopCurrencyDiv", {
          SmallText: Rt
        }),
        children: [(0, Tt.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Tt.jsx)("div", {
            ref: Ut,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: ht.iconColour
            },
            children: (0, Tt.jsx)(IG, {
              iconName: ht.icon
            })
          }), "\xa0", (0, pe.b)(Gt, 6)]
        }), void 0 !== ht.subtext && ht.subtext.length > 0 && (0, Tt.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Tt.jsx)(vb.c, {
            text: ht.subtext
          })
        })]
      })
    }
    class re {
      constructor(tt) {
        this.info = tt
      }
      static fromShopInfo(tt) {
        const pt = {};
        for (const ht in tt) {
          const Lt = !0 === tt[ht].redDot && !0 !== tt[ht].forceRemoveRedDot;
          pt[ht] = {
            redDot: Lt,
            items: {}
          };
          for (const Rt in tt[ht].items) {
            const Lt = tt[ht].items[Rt],
              At = !0 === Lt.redDot && !0 !== Lt.forceRemoveRedDot;
            pt[ht].items[Rt] = {
              redDot: At
            }
          }
        }
        return new re(pt)
      }
      anyCategoryHasRedDots() {
        for (const tt in this.info)
          if (this.categoryHasRedDot(tt)) return !0;
        return !1
      }
      doesCategoryExist(tt) {
        return !(0, Jh.I)(this.info[tt])
      }
      categoryHasRedDot(tt) {
        return !0 === this.info[tt].redDot
      }
      updateCategoryRedDot(tt, pt) {
        this.info[tt].redDot = pt
      }
      doesItemExist(tt, pt) {
        return this.doesCategoryExist(tt) && !(0, Jh.I)(this.info[tt].items[pt])
      }
      itemHasRedDot(tt, pt) {
        return !0 === this.info[tt].items[pt].redDot
      }
      updateItemRedDot(tt, pt, ht) {
        this.info[tt].items[pt].redDot = ht
      }
      shallowCopy() {
        return new re(this.info)
      }
    }

    function fe(tt, pt) {
      return `${tt}\x1f${pt}`
    }

    function Ke(tt, pt, ht) {
      const Lt = re.fromShopInfo(tt);
      for (const Ut in tt) {
        var Rt;
        if (ht.doesCategoryExist(Ut)) {
          (null === (Rt = pt[Ut]) || void 0 === Rt ? void 0 : Rt.redDot) === tt[Ut].redDot && Lt.updateCategoryRedDot(Ut, ht.categoryHasRedDot(Ut));
          for (const Rt in tt[Ut].items) {
            var At, bt;
            ht.doesItemExist(Ut, Rt) && ((null === (At = pt[Ut]) || void 0 === At || null === (bt = At.items[Rt]) || void 0 === bt ? void 0 : bt.redDot) === tt[Ut].items[Rt].redDot && Lt.updateItemRedDot(Ut, Rt, ht.itemHasRedDot(Ut, Rt)))
          }
        }
      }
      return Lt
    }

    function ie(tt, pt, ht, Lt, Rt) {
      if (null !== pt && !Lt) return pt;
      if (null === ht || !tt[ht] || Rt && !Lt) {
        const pt = (0, gG.m)(tt);
        return pt.length > 0 ? pt[0] : null
      }
      return ht
    }

    function qe(tt, pt, ht) {
      if ((0, Jh.I)(tt) || 0 === Object.keys(tt).length) return {
        shopInfo: {},
        redDotInfo: re.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Lt,
        autoSelectCategory: Rt
      } = function(tt) {
        const pt = Wt.siteUsedData[Wt.siteUsed].adConfig.showRewardedAds,
          ht = {};
        let Lt = null;
        for (const Rt in tt) {
          const At = tt[Rt],
            bt = {};
          let Ut = !1;
          for (const tt in At.items) {
            const ht = At.items[tt];
            (0, db.k)(ht, pt) && (bt[tt] = ht, Ut = !0)
          }
          Ut && (ht[Rt] = {
            ...At,
            items: bt
          }, !0 === At.autoSelectCategory && (Lt = Rt))
        }
        return {
          shopInfo: ht,
          autoSelectCategory: Lt
        }
      }(tt);
      return {
        shopInfo: Lt,
        redDotInfo: Ke(Lt, pt.shopInfo, pt.redDotInfo),
        selectedCategoryKey: ie(Lt, Rt, pt.selectedCategoryKey, ht, (0, gG.n)(Lt) && !(0, gG.n)(pt.shopInfo))
      }
    }

    function oe(tt, pt, ht, Lt, Rt) {
      const At = {},
        bt = (tt, pt, bt, Ut) => {
          var Gt, et;
          const kt = fe(tt, pt),
            mt = null !== (Gt = ht[kt]) && void 0 !== Gt ? Gt : ht[pt];
          if (null !== (et = Ut.userInput) && void 0 !== et && et.type) switch (Ut.userInput.type) {
            case "dropdown": {
              var Tt;
              const tt = !mt || !Ut.userInput.dropdownOptions.some((tt => (0, db.f)(tt) === mt)),
                pt = Ut.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === bt || void 0 === bt || null === (Tt = bt.userInput) || void 0 === Tt ? void 0 : Tt.type) || JSON.stringify(bt.userInput.dropdownOptions) !== JSON.stringify(Ut.userInput.dropdownOptions)),
                ht = Ut.userInput,
                Lt = !(0, Jh.I)(ht.initialValue) && ht.dropdownOptions.some((tt => (0, db.f)(tt) === ht.initialValue));
              var Ot;
              if (tt || pt)
                if (Lt) At[kt] = null !== (Ot = Ut.userInput.initialValue) && void 0 !== Ot ? Ot : null;
                else Ut.userInput.dropdownOptions.length > 0 ? At[kt] = (0, db.f)(Ut.userInput.dropdownOptions[0]) : At[kt] = null;
              else At[kt] = mt;
              return
            }
            case "text":
            case "number":
              var rt, ft, Kt;
              if ((null === bt || void 0 === bt ? void 0 : bt.userInput) !== Ut.userInput) At[kt] = null !== (rt = null !== (ft = Ut.userInput.initialValue) && void 0 !== ft ? ft : mt) && void 0 !== rt ? rt : "";
              else At[kt] = null !== (Kt = null !== mt && void 0 !== mt ? mt : Ut.userInput.initialValue) && void 0 !== Kt ? Kt : "";
              return;
            case "color":
              var it, qt, ot;
              if ((null === bt || void 0 === bt ? void 0 : bt.userInput) !== Ut.userInput) At[kt] = null !== (it = null !== (qt = Ut.userInput.initialValue) && void 0 !== qt ? qt : mt) && void 0 !== it ? it : "#000000";
              else At[kt] = null !== (ot = null !== mt && void 0 !== mt ? mt : Ut.userInput.initialValue) && void 0 !== ot ? ot : "#000000";
              return;
            case "player": {
              const tt = (0, db.g)(Lt, Rt, Ut.userInput);
              return void(mt && tt.includes(mt) ? At[kt] = mt : At[kt] = tt.length > 0 ? tt[0] : null)
            }
          }
        };
      for (const Gt in tt)
        for (const ht in tt[Gt].items) {
          var Ut;
          const Lt = tt[Gt].items[ht];
          bt(Gt, ht, null === (Ut = pt[Gt]) || void 0 === Ut ? void 0 : Ut.items[ht], Lt)
        }
      return At
    }
    const Ie = (0, Lt.memo)((function(tt) {
      let {
        show: pt
      } = tt;
      const ht = (0, qh.h)("players", De),
        Rt = (0, qh.h)("players", Me),
        At = (0, xb.c)(),
        [Ut, Gt] = (0, Lt.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: re.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        mt = (0, Lt.useRef)(""),
        Ot = (0, Lt.useRef)(null),
        ft = (0, Lt.useRef)(0),
        Kt = (0, Lt.useRef)(void 0),
        it = (0, Lt.useRef)(null),
        qt = (0, Lt.useRef)(Ut),
        It = (0, Lt.useRef)(null),
        Qt = (0, Lt.useRef)(!1),
        Bt = Ut.redDotInfo.anyCategoryHasRedDots(),
        [Dt, Mt] = (0, Lt.useState)(null),
        Ct = (0, Lt.useRef)(!1);
      let jt = !1,
        Xt = 0,
        st = 0;
      if (Ut.currencyAmounts) {
        for (const tt in Ut.currencyAmounts) {
          var dt;
          const pt = Ut.currencyAmounts[tt];
          pt.hidden || (Xt++, (null === (dt = pt.subtext) || void 0 === dt ? void 0 : dt.length) > 0 && st++)
        }
        jt = Xt + st > 4
      }(0, Lt.useEffect)((() => {
        tL.m.bm("showShopIconRedDot", Bt, !0)
      }), [Bt]), (0, Lt.useEffect)((() => {
        Yt.gameBridge.send("setShopOpen", pt), pt || (clearTimeout(Kt.current), Gt((tt => tt.awaitingPurchase ? {
          ...tt,
          awaitingPurchase: !1
        } : tt)))
      }), [pt]), (0, Lt.useEffect)((() => () => {
        Yt.gameBridge.send("setShopOpen", !1), clearTimeout(Kt.current)
      }), []), (0, Lt.useEffect)((() => {
        var tt;
        qt.current = Ut, (0, vG.d)((null !== (tt = It.current) && void 0 !== tt ? tt : Ut).shopInfo, Ut.currencyAmounts)
      }), [Ut]), (0, Lt.useEffect)((() => {
        if (null === Dt) return;
        return (0, Nb.c)("pointerdown", (tt => {
          const pt = tt.target;
          null !== pt && void 0 !== pt && pt.closest(".ShopItem") || Mt(null)
        }))
      }), [Dt]);
      const Wt = tt => {
          Gt((pt => ({
            ...pt,
            ...tt
          })))
        },
        ut = tt => {
          var pt;
          clearTimeout(null === (pt = Ut.onBoughtInfo) || void 0 === pt ? void 0 : pt.timeout);
          const ht = setTimeout((() => {
            Wt({
              onBoughtInfo: null
            })
          }), Vb.d);
          mt.current = tt, Wt({
            onBoughtInfo: {
              text: tt,
              timeout: ht,
              categoryKey: Ot.current
            }
          })
        },
        Pt = tt => {
          const pt = qe(tt, Ut, !0);
          return (0 === Object.keys(pt.shopInfo).length || Qt.current && !(0, gG.n)(pt.shopInfo)) && lt.b.set({
            openEverythingMenuName: null
          }), {
            ...pt,
            userInputsPerItem: oe(pt.shopInfo, Ut.shopInfo, Ut.userInputsPerItem, ht, Rt)
          }
        },
        gt = () => {
          var tt;
          return null !== (tt = It.current) && void 0 !== tt ? tt : Ut
        },
        Ft = tt => {
          const pt = gt(),
            ht = qe(tt, pt, !1);
          It.current = ht, (0, vG.d)(ht.shopInfo, qt.current.currencyAmounts);
          const Lt = ht.redDotInfo.anyCategoryHasRedDots();
          Lt !== pt.redDotInfo.anyCategoryHasRedDots() && tL.m.bm("showShopIconRedDot", Lt, !0)
        },
        nt = () => {
          const tt = It.current;
          null !== tt && (It.current = null, Gt((pt => {
            const Lt = oe(tt.shopInfo, pt.shopInfo, pt.userInputsPerItem, ht, Rt);
            return {
              ...pt,
              ...tt,
              userInputsPerItem: Lt
            }
          })))
        },
        vt = (tt, pt, ht) => {
          const Lt = Ut.selectedCategoryKey,
            Rt = fe(Lt, tt),
            At = null !== ht && void 0 !== ht ? ht : Ut.userInputsPerItem[Rt],
            bt = {
              categoryKey: Lt,
              itemKey: tt,
              userInput: At
            };
          if (Ot.current = Lt, pt.isRewardedAd) {
            if (Date.now() - ft.current < 5e3) return;
            (0, Jp.T)((() => {
              var ht, Lt, At;
              console.log("bought rewarded ad");
              const Ut = It.current,
                Gt = (null !== Ut && void 0 !== Ut ? Ut : qt.current).shopInfo,
                et = bt.categoryKey ? null === (ht = Gt[bt.categoryKey]) || void 0 === ht ? void 0 : ht.items[tt] : null;
              if (!et || !et.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Lt = pt.userInput) || void 0 === Lt ? void 0 : Lt.type) === (null === et || void 0 === et || null === (At = et.userInput) || void 0 === At ? void 0 : At.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: kt,
                userInputsPerItem: mt
              } = qt.current, Tt = Nt.current;
              bt.userInput = (null === Ut ? mt : oe(Ut.shopInfo, kt, mt, Tt.playerIds, Tt.localPlayerId))[Rt], Yt.gameBridge.send("buyShopItem", bt), pt.onBoughtMessage && ut(pt.onBoughtMessage)
            })), ft.current = Date.now()
          } else {
            Yt.gameBridge.send("buyShopItem", bt), Wt({
              awaitingPurchase: !0
            }), clearTimeout(Kt.current), Kt.current = setTimeout((() => {
              it.current = null, Wt({
                awaitingPurchase: !1
              })
            }), 1e3);
            const tt = (0, db.c)(pt, At);
            if (it.current = null, !isNaN(tt) && (0, Vb.g)(Ut.currencyAmounts, pt.currency)) {
              0 !== tt && (it.current = {
                currency: pt.currency,
                amountBefore: Ut.currencyAmounts[pt.currency].amount
              });
              const ht = {
                ...Ut.currencyAmounts
              };
              ht[pt.currency].amount -= tt, Wt({
                currencyAmounts: ht
              })
            }
            pt.onBoughtMessage && ut(pt.onBoughtMessage)
          }
        },
        Zt = (tt, pt) => {
          if (null === pt || !tt.shopInfo[pt]) return tt;
          let ht = tt.redDotInfo;
          return ht.categoryHasRedDot(pt) && (ht.updateCategoryRedDot(pt, !1), ht = ht.shallowCopy()), {
            ...tt,
            selectedCategoryKey: pt,
            redDotInfo: ht
          }
        },
        yt = tt => {
          nt(), Gt((pt => Zt(pt, tt)))
        };
      (0, Ch.e)(wb.m, (() => {
        nt(), Gt((tt => {
          const pt = (0, wb.p)((0, gG.m)(tt.shopInfo), tt.selectedCategoryKey, (pt => (0, wb.k)(tt.shopInfo[pt].items)));
          return pt === tt.selectedCategoryKey ? tt : Zt(tt, pt)
        }))
      })), (0, Ch.e)("showShopFromServer", (tt => {
        let {
          toggle: ht,
          yh: Lt
        } = tt;
        const Rt = 0 !== Object.keys(gt().shopInfo).length;
        Lt && yt(Lt), !Rt || ht && pt ? lt.b.set({
          openEverythingMenuName: null
        }) : lt.b.set({
          openEverythingMenuName: th.q.SHOP
        })
      })), (0, Ch.e)(Vb.h, (tt => {
        yt(tt), lt.b.set({
          openEverythingMenuName: th.q.SHOP
        })
      })), (0, Ch.e)("closeShopOnDamaged", (() => {
        pt && lt.b.set({
          openEverythingMenuName: null
        })
      })), (0, Ch.e)("overShopInfo", (tt => {
        ut(tt)
      })), (0, ot.i)("currencyAmounts", (tt => {
        var pt;
        const ht = it.current;
        ht && (null === tt || void 0 === tt || null === (pt = tt[ht.currency]) || void 0 === pt ? void 0 : pt.amount) === ht.amountBefore ? Wt({
          currencyAmounts: tt
        }) : (it.current = null, Wt({
          currencyAmounts: tt,
          awaitingPurchase: !1
        }))
      })), (0, ot.i)("shopInfo", (tt => {
        pt ? Wt({
          ...Pt(tt),
          awaitingPurchase: !1
        }) : Ft(tt)
      })), (0, Lt.useLayoutEffect)((() => {
        pt && (Qt.current = (0, gG.n)(gt().shopInfo), nt())
      }), [pt]);
      const Nt = (0, Lt.useRef)({
        playerIds: ht,
        localPlayerId: Rt
      });
      (0, Lt.useEffect)((() => {
        Nt.current.playerIds === ht && Nt.current.localPlayerId === Rt || (Nt.current = {
          playerIds: ht,
          localPlayerId: Rt
        }, pt ? Gt((tt => {
          const pt = Pt(tt.shopInfo);
          return {
            ...tt,
            ...pt
          }
        })) : Ft(gt().shopInfo))
      }), [ht, Rt]);
      const wt = Ut.selectedCategoryKey,
        xt = (0, zU.g)(),
        Vt = (tt, pt) => (0, Vb.f)(Ut.currencyAmounts, tt, pt),
        ct = (tt, pt) => {
          var ht, Lt, Rt;
          const At = fe(wt, tt),
            Gt = Ut.shopInfo[wt].items[tt],
            mt = xt ? Gt : function(tt) {
              var pt, ht, Lt, Rt, At;
              const bt = tt.ifHyperRankUnsold;
              if (!bt) return tt;
              return {
                ...tt,
                canBuy: null !== (pt = bt.canBuy) && void 0 !== pt ? pt : tt.canBuy,
                buyButtonText: null !== (ht = bt.buyButtonText) && void 0 !== ht ? ht : tt.buyButtonText,
                customTitle: null !== (Lt = bt.customTitle) && void 0 !== Lt ? Lt : tt.customTitle,
                description: null !== (Rt = bt.description) && void 0 !== Rt ? Rt : tt.description,
                hidden: null !== (At = bt.hidden) && void 0 !== At ? At : tt.hidden
              }
            }(Gt);
          if (mt.hidden) return null;
          const Ot = Ut.userInputsPerItem[At],
            rt = (0, db.c)(mt, Ot),
            ft = Vt(mt, rt),
            Kt = mt.enchant,
            it = Kt ? (0, Ht.Db)(null !== (ht = mt.customTitle) && void 0 !== ht ? ht : tt, {
              colour: Ht.sb[Kt.tier]
            }) : null !== (Lt = mt.customTitle) && void 0 !== Lt ? Lt : tt,
            qt = pt => {
              const ht = null !== pt && void 0 !== pt ? pt : Ot,
                Lt = void 0 !== pt ? (0, db.c)(mt, pt) : rt;
              Vt(mt, Lt) && null !== ht && vt(tt, mt, pt);
              let Rt = Ut.redDotInfo;
              Rt.itemHasRedDot(wt, tt) && (Rt.updateItemRedDot(wt, tt, !1), Rt = Rt.shallowCopy()), Wt({
                redDotInfo: Rt
              })
            };
          return mt.hyperRankOffer && !mt.userInput ? (0, Tt.jsx)(Zb.b, {
            title: it,
            buttonText: mt.buyButtonText,
            onClick: () => {
              qt()
            }
          }, At) : (0, Tt.jsxs)("div", {
            className: bt()("ShopItem", {
              ShopItemNoInput: !mt.userInput,
              ShopItemNoInputCanBuy: !mt.userInput && ft,
              ShopItemNoInputSelected: mt.isSelected,
              ShopItemEnchant: !!Kt
            }),
            "data-pad-focusable": !mt.userInput || void 0,
            "data-pad-unavailable": !mt.userInput && !ft || void 0,
            "data-pad-repeat": null !== (Rt = (0, wb.d)(mt)) && void 0 !== Rt ? Rt : void 0,
            "data-pad-repeat-wait": Ut.awaitingPurchase || void 0,
            onClick: () => {
              if (Kt && Ct.current) {
                if (Dt !== At) return void Mt(At);
                Mt(null)
              }
              mt.userInput || qt()
            },
            onPointerDown: tt => {
              Kt && (Ct.current = (0, ub.o)(tt))
            },
            onPointerEnter: tt => {
              Kt && !(0, ub.o)(tt) && Mt(At)
            },
            onPointerLeave: tt => {
              Kt && !(0, ub.o)(tt) && Mt((tt => tt === At ? null : tt))
            },
            style: {
              zIndex: Object.keys(Ut.shopInfo[wt].items).length - pt
            },
            children: [Ut.redDotInfo.itemHasRedDot(wt, tt) && (0, Tt.jsx)(et.e, {
              top: "-6px",
              right: "-6px"
            }), mt.badge && (0, Tt.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Tt.jsx)("div", {
                className: bt()("ShopBadgeMain", mt.badge.type),
                children: (0, Tt.jsx)(vb.c, {
                  text: mt.badge.text
                })
              })
            }), (0, Tt.jsx)("div", {
              className: "ShopItemLeft",
              children: mt.image && (0, Tt.jsx)(Fb, {
                item: mt,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Tt.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Tt.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Tt.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Tt.jsx)(vb.c, {
                    text: it
                  })
                }), (0, Tt.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Tt.jsx)(vb.c, {
                    text: mt.description
                  })
                })]
              }), mt.userInput && (0, Tt.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: tt => {
                  tt.stopPropagation()
                },
                children: [(0, Tt.jsx)(Ye, {
                  item: mt,
                  currInput: Ot,
                  updateInput: pt => {
                    ((tt, pt, ht) => {
                      const Lt = fe(tt, pt),
                        Rt = {
                          ...Ut.userInputsPerItem
                        };
                      Rt[Lt] = ht, Wt({
                        userInputsPerItem: Rt
                      })
                    })(wt, tt, pt)
                  },
                  onSubmit: tt => {
                    qt(tt)
                  }
                }), ("dropdown" !== mt.userInput.type || !mt.userInput.autoSubmit) && (0, Tt.jsx)(kt.e, {
                  className: "ItemCostButton",
                  disabled: !ft && null !== Ot,
                  onClick: () => {
                    qt()
                  },
                  children: (0, Tt.jsx)(Qe, {
                    item: mt,
                    cost: rt,
                    currencyAmounts: Ut.currencyAmounts
                  })
                })]
              })]
            }), !mt.userInput && (0, Tt.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Tt.jsx)(Qe, {
                item: mt,
                cost: rt,
                currencyAmounts: Ut.currencyAmounts
              })
            }), Kt && Dt === At && (0, Tt.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Tt.jsx)(vb.c, {
                text: it
              }), (0, Tt.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Tt.jsx)(vb.c, {
                  text: (0, Wb.b)("", Kt.enchantments, Kt.enchantmentData)
                })
              })]
            })]
          }, At)
        },
        zt = function(tt) {
          for (const pt in tt)
            if (tt[pt].smp) return !0;
          return !1
        }(Ut.shopInfo),
        Et = kU(Ut.shopInfo, wt),
        St = function(tt, pt) {
          var ht;
          return !!pt && !(null === (ht = tt[pt]) || void 0 === ht || !ht.loadout)
        }(Ut.shopInfo, wt),
        Jt = () => {
          (0, Hb.i)({
            page: (0, Hb.e)(),
            source: "shop"
          })
        },
        tp = (0, gG.n)(Ut.shopInfo),
        pp = tp && pt,
        hp = () => {
          var tt, ht;
          return (0, Tt.jsxs)(Tt.Fragment, {
            children: [(null === (tt = Ut.shopInfo[wt]) || void 0 === tt ? void 0 : tt.description) && (0, Tt.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, Tt.jsx)(vb.c, {
                text: Ut.shopInfo[wt].description
              })
            }), pt && (0, Tt.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Vb.k)(null === (ht = Ut.shopInfo[wt]) || void 0 === ht ? void 0 : ht.items).map(((tt, pt) => ct(tt, pt)))
            })]
          })
        },
        Lp = (0, Tt.jsx)("div", {
          className: bt()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Ut.onBoughtInfo
          }),
          children: (0, Tt.jsx)(vb.c, {
            text: mt.current
          })
        });
      return (0, Tt.jsxs)(Xb.d, {
        className: bt()("Menu ShopBody", {
          ShopBodyBedwars: pp
        }),
        show: pt,
        children: [pp && Ut.shopInfo[wt] && (0, Tt.jsx)(Te, {
          shopInfo: Ut.shopInfo,
          selectedCategoryKey: wt,
          selectCategory: yt,
          buy: vt,
          canAfford: Vt,
          currencyAmounts: Ut.currencyAmounts,
          awaitingPurchase: Ut.awaitingPurchase,
          message: Lp,
          renderCategoryRows: hp,
          manageLobby: At ? Jt : null
        }), 0 !== Object.keys(Ut.shopInfo).length && !tp && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Tt.jsx)(rt, {
              items: TG(Ut.shopInfo).map((tt => {
                var pt;
                return tt === eG ? {
                  id: tt,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: tt,
                  title: null !== (pt = Ut.shopInfo[tt].customTitle) && void 0 !== pt ? pt : tt,
                  redDot: Ut.redDotInfo.categoryHasRedDot(tt)
                }
              })),
              link: At ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Jt
              } : void 0,
              selectedItemId: St ? eG : wt,
              onClick: tt => {
                tt !== eG ? yt(tt) : St || yt(kG(Ut.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, wb.g)(wt)
            }), (0, Tt.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Ut.currencyAmounts && Object.keys(Ut.currencyAmounts).map((tt => {
                const ht = Ut.currencyAmounts[tt];
                return ht.hidden ? null : (0, Tt.jsx)(Oe, {
                  currency: tt,
                  info: ht,
                  smaller: jt,
                  show: pt
                }, tt)
              }))
            })]
          }), (0, Tt.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [zt && (0, Tt.jsx)(bG, {
              show: pt,
              shopInfo: Ut.shopInfo,
              selectedCategoryKey: wt,
              buy: (tt, pt, ht) => {
                vt(tt, pt, ht)
              },
              canAfford: Vt,
              message: Ut.onBoughtInfo
            }), St && pt && (0, Tt.jsxs)(Tt.Fragment, {
              children: [Lp, (0, Tt.jsx)(CG, {
                shopInfo: Ut.shopInfo,
                selectedCategoryKey: wt,
                selectCategory: yt,
                buy: vt,
                canAfford: Vt,
                currencyAmounts: Ut.currencyAmounts
              })]
            }), null === Et && !St && (0, Tt.jsxs)(Tt.Fragment, {
              children: [Lp, (0, Tt.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Tt.jsx)("div", {
                  className: "ShopItemsInner",
                  children: hp()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function Qe(tt) {
      let {
        item: pt,
        cost: ht,
        currencyAmounts: Lt
      } = tt;
      const Rt = !isNaN(ht) && 0 !== ht && (0, Vb.g)(Lt, pt.currency);
      let At = null;
      return pt.buyButtonText ? At = pt.buyButtonText : Rt ? (At = ht, pt.sell && (At = -1 * ht), At = At.toString()) : 0 === ht ? At = "Free" : pt.isRewardedAd && (At = "Watch ad"), (0, Jh.I)(At) || " " === At ? null : (0, Tt.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Rt && (0, Tt.jsx)("div", {
          style: {
            color: Lt[pt.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Tt.jsx)(IG, {
            iconName: Lt[pt.currency].icon
          })
        }), (0, Tt.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Tt.jsx)(vb.c, {
            text: At
          })
        })]
      })
    }

    function Ye(tt) {
      let {
        item: pt,
        currInput: ht,
        updateInput: Rt,
        onSubmit: At
      } = tt;
      const {
        t: bt
      } = (0, Gt.A)(), Ut = (0, Lt.useRef)(null);
      if ((0, Lt.useEffect)((() => {
          const tt = Ut.current;
          tt && tt.value !== ht && document.activeElement !== tt && (tt.value = null !== ht && void 0 !== ht ? ht : "")
        }), [ht]), !pt.userInput) return null;
      let et = pt.userInput;
      if (Qt.featureFlags.sanitizeShopInput && "text" === pt.userInput.type && (et = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === et.type || "number" === et.type) {
        var kt, mt;
        console.assert(void 0 !== ht, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(pt)}`);
        const tt = "text" === et.type && et.wordCharsOnly;
        return (0, Tt.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Tt.jsx)(Mt.b, {
            className: "ShopItemUserInputText",
            placeholderText: bt(et.placeholderText),
            defaultValue: ht,
            domRef: Ut,
            onValueChange: (pt, ht) => {
              !0 === tt && (pt = (0, bA.ab)(pt)), Ut.current.value = pt, Rt(pt)
            },
            onEnter: At,
            type: et.type
          }, (null !== (kt = et.initialValue) && void 0 !== kt ? kt : "") + (null !== (mt = et.placeholderText) && void 0 !== mt ? mt : ""))
        })
      }
      if ("dropdown" === et.type) {
        console.assert(void 0 !== ht, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(pt)}`);
        const tt = et.autoSubmit;
        return (0, Tt.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Tt.jsx)(Kh.c, {
            revealOnOpen: !0,
            options: et.dropdownOptions.map((tt => (0, db.f)(tt))),
            value: ht,
            onChange: pt => {
              let {
                value: ht
              } = pt;
              Rt(ht), tt && At(ht)
            }
          })
        })
      }
      return "player" === et.type ? (0, Tt.jsx)(Be, {
        userInput: et,
        currInput: ht,
        updateInput: Rt
      }) : "color" === et.type ? (0, Tt.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Tt.jsx)("input", {
          type: "color",
          value: ht,
          onChange: tt => {
            Rt(tt.target.value)
          }
        })
      }) : null
    }

    function Be(tt) {
      let {
        userInput: pt,
        currInput: ht,
        updateInput: Lt
      } = tt;
      const Rt = (0, qh.i)("players"),
        At = (0, qh.i)("hiddenPlayerNames"),
        bt = (0, db.g)(Rt.ids, Rt.localId, pt);
      return (0, Tt.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Tt.jsx)(Kh.c, {
          revealOnOpen: !0,
          options: bt.map((tt => {
            const {
              name: pt
            } = Rt.byId[tt];
            return {
              value: tt,
              label: null === pt ? "" : (0, yb.g)(pt, At)
            }
          })),
          value: ht,
          onChange: tt => {
            let {
              value: pt
            } = tt;
            Lt(pt)
          }
        })
      })
    }

    function De(tt) {
      let {
        ids: pt
      } = tt;
      return pt
    }

    function Me(tt) {
      let {
        localId: pt
      } = tt;
      return pt
    }
    var Ce = ht(1982);
    const je = (0, ht(1716).h)((tt => tt.PadLobbyShortcuts)),
      le = (0, Lt.lazy)((() => Promise.resolve().then((() => ht(6659))).then((tt => ({
        default: tt.Lobbyleaderboard
      }))))),
      Xe = (0, Lt.lazy)((() => ht.e(295).then((() => ht(45867))).then((tt => ({
        default: tt.LobbyManageView
      })))));

    function se(tt) {
      let {
        show: pt
      } = tt;
      return pt ? (0, Tt.jsx)(de, {}) : null
    }

    function de() {
      const tt = (0, xb.c)();
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(je, {}), (0, Tt.jsxs)(Lt.Suspense, {
          fallback: (0, Tt.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Tt.jsx)(Ct.b, {})
          }),
          children: [tt && (0, Tt.jsx)(Xe, {
            leaderboard: (0, Tt.jsx)(le, {})
          }), !tt && (0, Tt.jsx)(le, {})]
        })]
      })
    }
    ht(4310);
    var We = ht(1894),
      ue = ht(3869),
      Pe = ht(4337),
      ge = ht(1766),
      Fe = ht(4418),
      ne = ht(4344),
      ve = ht(4595),
      Ze = ht(2969),
      ye = ht(4737),
      Ne = ht(2965),
      we = ht(6670),
      xe = ht(886),
      He = ht(2784);
    const Ve = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var ce = ht(2879),
      ze = ht(4719),
      ae = ht(4751),
      Ee = ht(4697),
      Se = ht(1906),
      Je = ht(5986),
      tk = ht(5473),
      pk = ht(5084);

    function hk(tt) {
      let {
        wearer: pt
      } = tt;
      return (0, Tt.jsx)(pk.e, {
        className: "HyperRankShowcase",
        wearer: pt,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Lk = ht(4669),
      Rk = ht(2908);
    const Ak = ht.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function bk() {
      (0, Rk.i)(Ak, {
        lowPriority: !1
      })
    }

    function Uk() {
      const {
        t: tt
      } = (0, Gt.A)(), [pt, ht] = (0, Lt.useState)("starting"), Rt = (0, Lt.useRef)(null), At = (0, Xh.d)(), bt = (0, Lt.useRef)(null), et = (0, Lt.useCallback)((() => {
        const tt = Rt.current;
        null !== tt.error && tt.load();
        const pt = tt.play();
        bt.current = pt, pt.catch((tt => {
          (0, Je.e)("Failed to play Super Rank video", tt), At.current && bt.current === pt && ht("failed")
        }))
      }), [At]);
      return (0, Lt.useEffect)((() => {
        const tt = Rt.current;
        let pt;

        function ht() {
          clearTimeout(pt), pt = setTimeout(et, 3e3)
        }
        return et(), tt.addEventListener("ended", ht), () => {
          clearTimeout(pt), tt.removeEventListener("ended", ht)
        }
      }), [et]), (0, Tt.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Tt.jsx)("video", {
          ref: Rt,
          src: `${Sp.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Ak,
          muted: !0,
          playsInline: !0,
          controls: "playing" === pt,
          onPlaying: () => {
            ht("playing")
          },
          onError: () => {
            ht("failed")
          }
        }), ("failed" === pt || "loading" === pt) && (0, Tt.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Tt.jsx)(kt.e, {
            ariaLabel: tt("general:play"),
            loading: "loading" === pt,
            onClick: () => {
              ht("loading"), et()
            },
            touchPressOn: "pointerup",
            children: (0, Tt.jsx)(Ut.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function Gk(tt) {
      let {
        tierId: pt,
        wearer: ht,
        onBack: Lt,
        cta: Rt,
        recipient: At,
        afterCta: Ut
      } = tt;
      const {
        t: et
      } = (0, Gt.A)(), mt = "hyper" === (0, ct.l)(pt).look;
      return (0, Tt.jsxs)("div", {
        className: bt()("StoreSuperRankDetail", {
          StoreHyperRankDetail: mt
        }),
        children: [(0, Tt.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Tt.jsx)(kt.c, {
            className: "StoreDetailBackButton",
            onClick: Lt,
            padBack: !0,
            children: et("general:back")
          }), (0, Tt.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Tt.jsx)(ct.e, {
              tierId: pt
            })
          }), At]
        }), (0, Tt.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [mt && (0, Tt.jsx)(hk, {
            wearer: ht
          }), !mt && (0, Tt.jsx)(Uk, {}), (0, Tt.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [mt && (0, Tt.jsx)(Lk.c, {}), !mt && (0, Tt.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Tt.jsx)(tk.e, {
                tierId: pt
              })
            }), (0, Tt.jsxs)("div", {
              className: "StoreTileActions",
              children: [Rt, Ut]
            })]
          })]
        })]
      })
    }

    function ek() {
      const {
        t: tt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Tt.jsxs)("li", {
          children: [(0, Tt.jsx)(Ut.e, {
            name: "check"
          }), (0, Tt.jsx)(Ee.f, {
            text: tt("store:colourfulNames")
          })]
        }), (0, Tt.jsxs)("li", {
          children: [(0, Tt.jsx)(Ut.e, {
            name: "check"
          }), tt("store:perkCapes")]
        }), (0, Tt.jsxs)("li", {
          children: [(0, Tt.jsx)(Ut.e, {
            name: "check"
          }), tt("store:perkNoAdverts")]
        }), (0, Tt.jsxs)("li", {
          children: [(0, Tt.jsx)(Ut.e, {
            name: "check"
          }), tt("store:perkFriends", {
            count: (0, Jt.d)(["super"])
          })]
        })]
      })
    }

    function kk(tt, pt) {
      return 1 === pt ? tt("store:oneDayLeft") : tt("store:daysLeft", {
        days: pt
      })
    }

    function mk(tt) {
      let {
        daysLeft: pt,
        totalDays: ht,
        urgent: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = ht > 0 ? Math.min(1, Math.max(.03, pt / ht)) : 1;
      return (0, Tt.jsxs)("div", {
        className: bt()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Lt
        }),
        children: [(0, Tt.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: kk(Rt, pt)
        }), (0, Tt.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Tt.jsx)("i", {
            style: {
              width: 100 * At + "%"
            }
          })
        })]
      })
    }

    function Tk(tt) {
      var pt;
      let {
        state: ht,
        urgent: Rt,
        daysLeft: At,
        totalDays: Ut,
        recipientHasSuperRank: et,
        busy: kt,
        highlight: mt,
        onOpen: Ot,
        onAct: rt,
        onNeedRecipient: ft,
        wearer: Kt,
        live: it,
        portrait: qt
      } = tt;
      const {
        t: ot
      } = (0, Gt.A)(), It = Date.now(), Yt = (0, ct.s)(It), Bt = "hyper" === Yt.look, Dt = Bt ? void 0 : bk, Mt = (0, Ee.o)(ht), Ct = (0, ct.t)(It), {
        days: jt
      } = Ct.product, lt = ot("store:recipientHasSuperRank", {
        giftDays: jt
      }), Xt = null === (pt = Zp("subscribed" === ht)) || void 0 === pt ? void 0 : pt.text, st = Bt && !Mt && "subscribed" !== ht && "pending" !== ht && (0, kp.subscriptionsSold)() && !(0, Qt.isMobileApp)(), [dt, Wt] = (0, Lt.useState)(!0);
      return (0, Tt.jsxs)("div", {
        className: bt()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Mt,
          StoreSuperRankTileUrgent: "recharge" === ht && Rt,
          StoreSuperRankTileWithChip: et,
          StoreSuperRankTileGiftReady: "gift" === ht,
          StoreHyperRankTile: Bt
        }),
        ...(0, Ee.k)(ot(Yt.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Dt,
        onFocus: Dt,
        onClick: Ot,
        children: [Bt && (0, Tt.jsx)(pk.e, {
          className: "StoreHyperRankTileStage",
          wearer: Kt,
          active: it,
          turnable: !0
        }), !Bt && (0, Tt.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Yt.artUrl})`
          }
        }), Mt && (0, Tt.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Tt.jsxs)("div", {
          className: "StoreTileContent",
          children: [et && (0, Tt.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: lt,
            children: lt
          }), (0, Tt.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Tt.jsx)(ct.e, {
              tierId: (0, zt.g)(It).id
            })
          }), Mt && (0, Tt.jsx)("div", {
            className: "StoreTilePitch",
            children: ot("store:giftPitch", {
              days: jt
            })
          }), "recharge" === ht && (0, Tt.jsx)(mk, {
            daysLeft: At,
            totalDays: Ut,
            urgent: Rt
          }), Xt && (0, Tt.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Tt.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Xt
            })
          }), Bt && (0, Tt.jsx)(Lk.g, {
            portrait: qt
          }), !Bt && (0, Tt.jsx)(ek, {}), (0, Tt.jsxs)("div", {
            className: "StoreTileActions",
            children: [st && (0, Tt.jsx)(Np.c, {
              onOfferedChange: Wt
            }), (0, Se.c)(Ct.product.tierId, It) && (0, Tt.jsx)(Ee.j, {
              state: ht,
              item: "superRank",
              price: Ct.price,
              busy: kt,
              highlight: mt,
              quiet: st && dt,
              onAct: rt,
              onNeedRecipient: ft
            }), "needsRecipient" === ht && (0, Tt.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: ot("store:pickRecipientFirst")
            }), "recharge" === ht && Rt && (0, Tt.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === At ? ot("store:endsInOneDay") : ot("store:endsInDays", {
                days: At
              })
            })]
          })]
        })]
      })
    }
    var Ok = ht(1886),
      rk = ht(1782),
      fk = ht(4633);

    function Kk() {
      return (0, Tt.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var ik = ht(1780),
      qk = ht(1901),
      Ik = ht(37499),
      Qk = ht(4448);

    function Yk(tt) {
      let {
        character: pt,
        drawn: ht,
        onDrawn: Rt
      } = tt;
      const At = (0, Lt.useRef)(null),
        Ut = (0, Ik.e)(pt);
      return (0, Tt.jsx)("div", {
        className: bt()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: ht
        }),
        children: (0, Tt.jsx)(Lt.Suspense, {
          fallback: null,
          children: (0, Tt.jsx)(Qk.d, {
            ref: At,
            framing: "store",
            turntableFromYaw: ht ? Ut.yaw : null,
            onReady: () => {
              var tt, ht;
              null === (tt = At.current) || void 0 === tt || tt.setOrbit(Ut), null === (ht = At.current) || void 0 === ht || ht.setAllCosmetics(qk.b[pt].cosmetics)
            },
            onDrawn: Rt
          })
        })
      })
    }
    var Bk = ht(4518),
      Dk = ht(4523),
      Mk = ht(4530),
      Ck = ht(4659);
    const jk = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      lk = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Xk(tt) {
      var pt;
      let {
        tile: ht,
        seasonPass: Rt,
        canGoLive: At,
        live: et,
        busy: kt,
        highlight: mt,
        onLiveStart: Ot,
        onLiveEnd: rt,
        onOpen: ft,
        onAct: Kt,
        onNeedRecipient: it
      } = tt;
      const {
        t: qt
      } = (0, Gt.A)(), {
        pack: ot,
        state: It
      } = ht, Qt = We.c[ot], Yt = (0, We.g)(ot), Bt = (0, ce.p)(ot), Dt = Fe.f[Bt], Mt = lk.has(Bt), {
        tier: Ct
      } = Qt, jt = (0, Mk.f)(ot), lt = "legendary" === Ct || "mythic" === Ct || "ultra" === Ct, Xt = (0, Lt.useRef)(null);
      (0, ik.c)(Xt, "epic" === Ct || lt || Mt);
      const [st, dt] = (0, Lt.useState)(!1);
      return !et && st && dt(!1), (0, Tt.jsxs)("div", {
        ref: Xt,
        className: bt()("StoreCharacterCard", jk[Ct], {
          StoreCharacterCardOwned: "owned" === It || "recipientOwns" === It,
          StoreCharacterCardGift: (0, Ee.o)(It),
          StoreCharacterCardItem: void 0 === Yt
        }),
        onPointerMove: tt => {
          "mouse" !== tt.pointerType || 0 === tt.movementX && 0 === tt.movementY || !At || et || void 0 === Yt || Ot()
        },
        onPointerLeave: rt,
        children: [(0, Tt.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Dt && (0, Tt.jsx)(Dt, {
            simple: !0
          })
        }), lt && (0, Tt.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Tt.jsxs)(vt.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Ok.g)({
            kind: "pack",
            pack: ot
          }, Date.now()),
          "data-store-item": ot,
          onClick: tt => {
            (0, rk.b)(tt) && (tt.preventDefault(), ft())
          },
          children: [(0, Tt.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Tt.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Tt.jsx)("div", {
              className: bt()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: st
              }),
              style: {
                backgroundImage: `url(${(0,ce.w)(ot)})`
              }
            }), et && void 0 !== Yt && (0, Tt.jsx)(Yk, {
              character: Yt,
              drawn: st,
              onDrawn: () => {
                dt(!0)
              }
            })]
          }), (0, Tt.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (pt = Qt.displayName) && void 0 !== pt ? pt : ot
          }), (0, Tt.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Tt.jsx)(Bk.c, {
              tier: Ct
            }), jt && (0, Tt.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Tt.jsx)(Ut.e, {
                name: "film"
              }), qt("packPerks:badgeAnimated")]
            }), null !== Rt && (0, fk.I)(Rt, ot) && (0, Tt.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: qt("store:inBlockPass", {
                emoji: Rt.emoji
              })
            })]
          })]
        }), (0, Tt.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Mt && (0, Tt.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Tt.jsx)(Kk, {})
        }), (0, Tt.jsx)(Dk.b, {
          pack: ot,
          iconOnly: !0,
          className: bt()({
            PackAnimatedBadgeBelowOwned: "owned" === It
          })
        }), "owned" === It && (0, Tt.jsx)("span", {
          className: "StoreCharacterOwned",
          title: qt("general:owned"),
          "aria-label": qt("general:owned"),
          children: (0, Tt.jsx)(Ut.e, {
            name: "check"
          })
        }), (0, Tt.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Tt.jsx)(Ee.j, {
            state: It,
            item: ot,
            price: (0, ue.c)(ot),
            busy: kt,
            highlight: mt,
            onAct: Kt,
            onNeedRecipient: it
          })
        })]
      })
    }

    function sk(tt) {
      let {
        tiles: pt,
        busy: ht,
        highlightItem: Rt,
        onOpen: At,
        onAct: bt,
        onNeedRecipient: Ut,
        livePack: Gt,
        setLivePack: et
      } = tt;
      const [kt] = (0, Lt.useState)(He.m), mt = (0, Ck.e)();
      return (0, Tt.jsx)("div", {
        className: "StoreCharacterGrid",
        children: pt.map((tt => (0, Tt.jsx)(Xk, {
          tile: tt,
          seasonPass: mt,
          canGoLive: !kt,
          live: Gt === tt.pack,
          busy: ht,
          highlight: Rt === tt.pack,
          onLiveStart: () => {
            et(tt.pack)
          },
          onLiveEnd: () => {
            et((pt => pt === tt.pack ? null : pt))
          },
          onOpen: () => {
            At(tt.pack)
          },
          onAct: () => {
            bt(tt.pack)
          },
          onNeedRecipient: Ut
        }, tt.pack)))
      })
    }
    var dk = ht(37515);

    function Wk(tt) {
      let {
        title: pt
      } = tt;
      return (0, Tt.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Tt.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: pt
        })
      })
    }

    function uk(tt) {
      let {
        mountAtOnce: pt,
        children: ht
      } = tt;
      const Rt = (0, Lt.useRef)(null),
        [At, bt] = (0, Lt.useState)(pt),
        Ut = (0, dk.b)();
      return (0, Lt.useLayoutEffect)((() => {
        const tt = Rt.current;
        tt && tt.getBoundingClientRect().top < tt.parentElement.getBoundingClientRect().bottom && bt(!0)
      }), []), At || Ut ? (0, Tt.jsx)(Tt.Fragment, {
        children: ht
      }) : (0, Tt.jsx)("div", {
        ref: Rt
      })
    }

    function Pk(tt) {
      let {
        layout: pt,
        mountAtOnce: ht,
        bundleGift: Rt,
        superRankTotalDays: At,
        busy: bt,
        highlightItem: Ut,
        onOpen: et,
        onAct: kt,
        onNeedRecipient: mt,
        dailyDropTile: Ot,
        dealBanner: rt,
        rankWearer: ft,
        portrait: Kt
      } = tt;
      const {
        t: it
      } = (0, Gt.A)(), qt = pt.packs.filter((tt => void 0 === (0, We.g)(tt.pack) && !(0, We.n)(tt.pack))), ot = pt.packs.filter((tt => void 0 !== (0, We.g)(tt.pack))), It = pt.packs.filter((tt => (0, We.n)(tt.pack))), [Qt, Yt] = (0, Lt.useState)(null), Bt = null === Qt;
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(Wp.e, {
          className: "StoreSuperGems",
          gift: Rt,
          highlightSku: Ut,
          leadingTile: Ot,
          afterLeadingTile: rt
        }), null !== pt.superRank && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(Wk, {
            title: it("store:rank")
          }), (0, Tt.jsx)(Tk, {
            state: pt.superRank.state,
            urgent: pt.superRank.urgent,
            daysLeft: pt.superRankDaysLeft,
            totalDays: At,
            recipientHasSuperRank: pt.recipientHasSuperRank,
            wearer: ft,
            live: Bt,
            portrait: Kt,
            busy: bt,
            highlight: "superRank" === Ut,
            onOpen: () => {
              et("superRank")
            },
            onAct: () => {
              kt("superRank")
            },
            onNeedRecipient: mt
          })]
        }), (0, Tt.jsxs)(uk, {
          mountAtOnce: ht,
          children: [qt.length > 0 && (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)(Wk, {
              title: it("store:bundles")
            }), (0, Tt.jsx)("div", {
              className: "StorePackGrid",
              children: qt.map((tt => (0, Tt.jsx)(Ee.d, {
                pack: tt.pack,
                state: tt.state,
                busy: bt,
                onOpen: () => {
                  et(tt.pack)
                },
                onAct: () => {
                  kt(tt.pack)
                },
                onNeedRecipient: mt
              }, tt.pack)))
            })]
          }), (0, Tt.jsxs)(uk, {
            mountAtOnce: ht,
            children: [(0, Tt.jsx)(Wk, {
              title: it("store:characters")
            }), (0, Tt.jsx)(sk, {
              tiles: ot,
              busy: bt,
              highlightItem: Ut,
              onOpen: et,
              onAct: kt,
              onNeedRecipient: mt,
              livePack: Qt,
              setLivePack: Yt
            }), It.length > 0 && (0, Tt.jsxs)(Tt.Fragment, {
              children: [(0, Tt.jsx)(Wk, {
                title: it("store:premiumItems")
              }), (0, Tt.jsx)(sk, {
                tiles: It,
                busy: bt,
                highlightItem: Ut,
                onOpen: et,
                onAct: kt,
                onNeedRecipient: mt,
                livePack: Qt,
                setLivePack: Yt
              })]
            })]
          })]
        })]
      })
    }

    function gk(tt) {
      let {
        giftName: pt,
        onChooseRecipient: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return pt ? (0, Tt.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Lt("store:giftFor", {
          name: pt
        }),
        children: [Ze.b, " ", Lt("store:giftFor", {
          name: pt
        })]
      }) : (0, Tt.jsxs)("div", {
        ...(0, kt._)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: ht,
        children: [Ze.b, " ", Lt("store:chooseRecipient")]
      })
    }

    function Fk(tt) {
      return (0, zt.b)(Date.now()) ? (0, Tt.jsx)(vk, {
        ...tt
      }) : (0, Tt.jsx)(nk, {
        ...tt
      })
    }

    function nk(tt) {
      let {
        state: pt,
        wearer: ht,
        mode: Lt,
        giftName: Rt,
        busy: At,
        highlight: bt,
        purchaseError: Ut,
        onBack: et,
        onChooseRecipient: kt,
        onAct: mt
      } = tt;
      const {
        t: Ot
      } = (0, Gt.A)(), rt = Zp("gift" !== Lt);
      return (0, Tt.jsx)(Gk, {
        tierId: Vt.q.id,
        wearer: ht,
        onBack: et,
        recipient: "gift" === Lt && (0, Tt.jsx)(gk, {
          giftName: Rt,
          onChooseRecipient: kt
        }),
        cta: (0, Tt.jsx)(Ee.j, {
          state: pt,
          item: "superRank",
          price: (0, ct.t)(Date.now()).price,
          busy: At,
          highlight: bt,
          onAct: mt,
          onNeedRecipient: kt
        }),
        afterCta: (0, Tt.jsxs)(Tt.Fragment, {
          children: [rt && (0, Tt.jsx)("span", {
            className: "StoreTileNote",
            children: rt.text
          }), (null === rt || void 0 === rt ? void 0 : rt.manageUrl) && (0, Tt.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: rt.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: tt => {
              (0, Dp.f)(tt, rt.manageUrl)
            },
            children: Ot("payments:manageSubscription")
          }), Ut && (0, Tt.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Ot(Ut)
          })]
        })
      })
    }

    function vk(tt) {
      let {
        state: pt,
        daysLeft: ht,
        wearer: Rt,
        mode: At,
        giftName: bt,
        busy: Ut,
        highlight: et,
        purchaseError: kt,
        onBack: mt,
        onChooseRecipient: Ot,
        onAct: rt
      } = tt;
      const {
        t: ft
      } = (0, Gt.A)(), Kt = Date.now(), it = "gift" !== At, qt = it && "subscribed" === pt, ot = it && !qt && "pending" !== pt && (0, kp.subscriptionsSold)(), [It, Qt] = (0, Lt.useState)(!0);
      return (0, Tt.jsx)(Gk, {
        tierId: Vt.d.id,
        wearer: Rt,
        onBack: mt,
        recipient: !it && (0, Tt.jsx)(gk, {
          giftName: bt,
          onChooseRecipient: Ot
        }),
        cta: (0, Tt.jsxs)(Tt.Fragment, {
          children: ["recharge" === pt && ht > 0 && (0, Tt.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: kk(ft, ht)
          }), ot && (0, Tt.jsx)(Np.c, {
            onOfferedChange: Qt
          }), it && (0, Tt.jsx)(gp, {
            showing: !0
          }), !qt && (0, Se.c)(Vt.d.id, Kt) && (0, Tt.jsx)(Ee.j, {
            state: pt,
            item: "superRank",
            price: (0, ct.t)(Kt).price,
            busy: Ut,
            highlight: et,
            quiet: ot && It,
            onAct: rt,
            onNeedRecipient: Ot
          })]
        }),
        afterCta: kt && (0, Tt.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: ft(kt)
        })
      })
    }
    var Zk = ht(4432);
    var yk = ht(4224);

    function Nk(tt) {
      let {
        state: pt,
        view: ht,
        claiming: Rt,
        onOpen: At
      } = tt;
      const {
        t: Ut
      } = (0, Gt.A)(), mt = (0, Lt.useRef)(null), Ot = "ready" === ht.kind;
      return (0, ik.c)(mt, Ot), (0, Tt.jsxs)("div", {
        ref: mt,
        className: bt()("DailyDropTile", {
          DailyDropTileReady: Ot
        }),
        children: [Ot && (0, Tt.jsx)(et.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Tt.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Ut("dailyDrop:name")
        }), (0, Tt.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Tt.jsx)(yk.e, {
            className: "DailyDropTileBlock"
          }), (0, Tt.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Tt.jsx)("span", {
              children: Ut("dailyDrop:basicItems")
            }), " ", (0, Tt.jsx)("span", {
              children: Ut("dailyDrop:collected", {
                count: pt.collected.length,
                total: pt.total
              })
            })]
          })]
        }), "ready" === ht.kind && (0, Tt.jsx)(kt.m, {
          className: "DailyDropTileOpen",
          onClick: At,
          loading: Rt,
          children: Ut("dailyDrop:open")
        }), "waiting" === ht.kind && (0, Tt.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Ut("dailyDrop:nextIn", {
            count: ht.hours
          })
        })]
      })
    }
    var wk = ht(2945),
      xk = ht(2637);
    const Hk = Math.PI / 180;

    function Vk(tt) {
      return tt / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function ck(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Lt = (tt / (2 * Math.PI / ht) % ht + ht) % ht;
      let Rt = null,
        At = 1 / 0;
      for (let bt = 0; bt < ht; bt++) {
        if (!pt[bt]) continue;
        const tt = Math.abs(bt - Lt),
          Ut = Math.min(tt, ht - tt);
        Ut < At && (Rt = bt, At = Ut)
      }
      return Rt
    }

    function zk(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Lt = ck(tt, pt, ht);
      if (null === Lt) return tt;
      const Rt = Vk(Lt, ht) - tt;
      return tt + Rt - 2 * Math.PI * Math.round(Rt / (2 * Math.PI))
    }
    const ak = 32;

    function Ek(tt) {
      if (0 === tt.width || 0 === tt.height) return !0;
      const pt = document.createElement("canvas");
      pt.width = ak, pt.height = ak;
      const ht = pt.getContext("2d", {
        willReadFrequently: !0
      });
      if (!ht) return !0;
      ht.drawImage(tt, 0, 0, ak, ak);
      const {
        data: Lt
      } = ht.getImageData(0, 0, ak, ak);
      for (let Rt = 3; Rt < Lt.length; Rt += 4)
        if (Lt[Rt] > 0) return !1;
      return !0
    }

    function Sk(tt) {
      tt.width = 0, tt.height = 0
    }

    function Jk() {
      return "hidden" === document.visibilityState
    }
    async function tm(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Jk() ? new Promise((tt => {
          const pt = () => {
            Jk() || (document.removeEventListener("visibilitychange", pt), tt())
          };
          document.addEventListener("visibilitychange", pt)
        })) : Promise.resolve());
        const ht = Math.min(pt(), 1e3);
        if (ht <= 0) return null;
        const Lt = await tt.captureFrame(ht);
        if (null !== Lt || !Jk()) return null !== Lt && Ek(Lt) ? (Sk(Lt), null) : Lt
      }
    }
    async function pm(tt, pt) {
      const ht = performance.now();
      let Lt = 0,
        Rt = Jk() ? ht : null;
      const At = () => {
          Jk() ? Rt ??= performance.now() : null !== Rt && (Lt += performance.now() - Rt, Rt = null)
        },
        bt = () => {
          const tt = performance.now();
          return 3e3 - (tt - ht - Lt - (null === Rt ? 0 : tt - Rt))
        };
      document.addEventListener("visibilitychange", At);
      try {
        let ht = await tm(tt);
        for (; null === ht && pt() && bt() > 0;) ht = await tm(tt, bt);
        return ht
      } finally {
        document.removeEventListener("visibilitychange", At)
      }
    }
    var hm = ht(3896);

    function Lm(tt) {
      let {
        cosmetics: pt
      } = tt;
      return (0, Tt.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Tt.jsx)(hm.d, {
          cosmetics: pt
        })
      })
    }

    function Rm(tt) {
      let {
        worn: pt,
        HL: ht,
        VL: Rt,
        prompting: At,
        className: et
      } = tt;
      const {
        t: kt
      } = (0, Gt.A)(), mt = (0, Lt.useRef)(null), [Ot, rt] = (0, Lt.useState)(null), [ft, Kt] = (0, Lt.useState)(!1), [it, qt] = (0, Lt.useState)(!1), ot = (0, Lt.useRef)([]), It = (0, Lt.useRef)(null), Qt = (0, Lt.useRef)(0), Yt = (0, Lt.useRef)(null), Bt = (0, Lt.useRef)(!0), Dt = (0, Lt.useCallback)((() => {
        const tt = It.current,
          pt = ot.current,
          ht = ck(Qt.current, pt),
          Lt = null === ht ? null : pt[ht],
          Rt = null === tt || void 0 === tt ? void 0 : tt.getContext("2d");
        tt && Lt && Rt && (tt.width === Lt.width && tt.height === Lt.height || (tt.width = Lt.width, tt.height = Lt.height), Rt.clearRect(0, 0, tt.width, tt.height), Rt.drawImage(Lt, 0, 0))
      }), []);
      async function Mt(tt, pt) {
        const ht = performance.now(),
          Lt = () => mt.current === tt;
        let Rt = 0;
        for (const At of function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const pt = [],
              ht = new Set;
            for (let Lt = tt / 2; Lt >= 1 && Number.isInteger(Lt); Lt /= 2)
              for (let Rt = 0; Rt < tt; Rt += Lt) ht.has(Rt) || (ht.add(Rt), pt.push(Rt));
            for (let Lt = 0; Lt < tt; Lt++) ht.has(Lt) || pt.push(Lt);
            return pt
          }()) {
          if (!Lt()) break;
          tt.turnCamera(Vk(At));
          const ht = 0 === At ? await pm(pt, Lt) : await tm(pt);
          if (!Lt()) {
            null !== ht && Sk(ht);
            break
          }
          if (null !== ht) ot.current[At] = ht, Rt++, 0 === At && rt("stills");
          else if (0 === At) break
        }
        Rt > 0 && console.info(`Lucky Skin Block's Before: ${Rt} stills in ${Math.round(performance.now()-ht)} ms`)
      }

      function jt(tt) {
        var pt, ht;
        (null === (pt = Yt.current) || void 0 === pt ? void 0 : pt.pointerId) === tt.pointerId && (Yt.current = null, Bt.current || (Qt.current = zk(Qt.current, ot.current), Dt(), null === (ht = mt.current) || void 0 === ht || ht.turnCamera(Qt.current)))
      }(0, Lt.useEffect)((() => {
        "stills" === Ot && Dt()
      }), [Ot, Dt]), (0, Lt.useEffect)((() => () => {
        for (const tt of ot.current) tt && Sk(tt);
        ot.current = []
      }), []);
      const lt = At && !it,
        Xt = lt ? {
          onPointerDown: tt => {
            null === Yt.current && (tt.currentTarget.setPointerCapture(tt.pointerId), Yt.current = {
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startTurn: Qt.current
            })
          },
          onPointerMove: tt => {
            const pt = Yt.current;
            var ht;
            null !== pt && pt.pointerId === tt.pointerId && (Qt.current = pt.startTurn - (tt.clientX - pt.startX) * Hk, Dt(), Bt.current || null === (ht = mt.current) || void 0 === ht || ht.turnCamera(Qt.current))
          },
          onPointerUp: jt,
          onPointerCancel: jt
        } : {};
      return (0, Tt.jsxs)("div", {
        className: bt()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: lt
        }, et),
        children: [(0, Tt.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Tt.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Xt,
            children: ["stills" === Ot && (0, Tt.jsx)("canvas", {
              ref: It,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Ot && (0, Tt.jsx)(Lm, {
              cosmetics: pt
            }), null === Ot && (0, Tt.jsx)(Ct.b, {})]
          }), (0, Tt.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: kt("dailyDrop:before")
          })]
        }), (0, Tt.jsx)(Ut.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Tt.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Tt.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Tt.jsx)("div", {
              className: bt()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: ft
              }),
              children: (0, Tt.jsx)(Lt.Suspense, {
                fallback: null,
                children: (0, Tt.jsx)(Qk.d, {
                  onNoWebGl: () => {
                    rt("head"), qt(!0)
                  },
                  ref: mt,
                  onReady: () => {
                    var tt, ht;
                    null === (tt = mt.current) || void 0 === tt || tt.resetCamera(), null === (ht = mt.current) || void 0 === ht || ht.setAllCosmetics(pt)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const tt = mt.current;
                        if (!tt) return;
                        const pt = tt.getDevTools();
                        try {
                          pt && await Mt(tt, pt)
                        } catch (At) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", At)
                        } finally {
                          Bt.current = !1
                        }
                        if (mt.current !== tt) return;
                        ot.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Wh.p)("daily_drop.before_head", "no_front_still"), rt("head")), null === Yt.current && (Qt.current = zk(Qt.current, ot.current)), tt.turnCamera(Qt.current), Dt(), tt.updateCosmetic(ht, Rt);
                        const Lt = new Promise((tt => {
                          setTimeout(tt, 1e4)
                        }));
                        await Promise.race([tt.ensureReadyForCapture(ht), Lt]).catch((tt => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", tt)
                        })), mt.current === tt && Kt(!0)
                      }()
                    }))
                  }
                })
              })
            }), it && (UU.Q.includes(ht) ? (0, Tt.jsx)(Lm, {
              cosmetics: {
                ...pt,
                [ht]: Rt
              }
            }) : (0, Tt.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,wk.j)(ht,Rt).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !ft && !it && (0, Tt.jsx)(Ct.b, {}), (0, Tt.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Xt
            })]
          }), (0, Tt.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: kt("dailyDrop:after")
          })]
        })]
      })
    }
    const Am = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      bm = {
        opening: 900,
        shrinking: 700
      };

    function Um(tt) {
      let {
        drop: pt,
        onClose: ht
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), {
        userContext: At
      } = (0, qt.d)(), {
        state: et,
        view: mt
      } = (0, Wh.v)(), [Ot, rt] = (0, Lt.useState)("closed"), [ft] = (0, Lt.useState)((() => ({
        ...At.getPlayerCosmetics()
      }))), [Kt] = (0, Lt.useState)((() => (0, Wh.f)(pt, ft))), [it, ot] = (0, Lt.useState)(!1), [It, Qt] = (0, Lt.useState)(!1), [Yt] = (0, Lt.useState)((() => null === et ? Promise.resolve(null) : nh(et))), [Bt, Dt] = (0, Lt.useState)(null), Mt = (0, Xh.d)(), {
        gameState: Ct
      } = (0, lt.l)(["gameState"]);
      async function jt() {
        const tt = await Yt;
        Mt.current && (null === tt ? (ht(), async function(tt) {
          let pt = null;
          try {
            const ht = await Fh();
            null === tt || tt.remindersOn || null !== gh.g.getItem(ht) || (pt = ht)
          } catch (Lt) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Lt)
          }
          if (null === pt) return void await (0, uh.k)("dailyDrop");
          const ht = pt;
          await (0, uh.k)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              gh.g.setItem(ht, !0), Zh(null)
            }
          })
        }(et)) : ((0, uh.h)(), Dt(tt), rt("remind")))
      }

      function Xt(tt) {
        null !== Bt && function(tt, pt) {
          gh.g.setItem(tt.askedKey, !0), (0, lh.l)(), (0, Wh.p)("daily_drop.remind", pt ? "yes" : "no"), pt && Zh(tt.requester)
        }(Bt, tt), ht()
      }(0, Lt.useEffect)((() => {
        (0, Wh.p)("daily_drop.reveal_step", Ot)
      }), [Ot]), (0, Lt.useEffect)((() => {
        const tt = bm[Ot];
        if (void 0 === tt) return;
        const pt = setTimeout((() => {
          rt(Am[Ot])
        }), tt);
        return () => {
          clearTimeout(pt)
        }
      }), [Ot]);
      const st = Rt(`dailyDrop:kind_${Kt.HL}`),
        dt = et && Rt("dailyDrop:collected", {
          count: et.collected.length,
          total: et.total
        }),
        Wt = "revealed" === Ot || "shrinking" === Ot,
        ut = "equip" !== Ot && "remind" !== Ot;
      return (0, Tt.jsx)(lb.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === Ot ? () => {
          Xt(!1)
        } : ht,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Tt.jsxs)("div", {
          className: bt()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Ot,
            DailyDropRevealShrinking: "shrinking" === Ot,
            DailyDropRevealFiguresShown: "shrinking" === Ot || "equip" === Ot || "remind" === Ot
          }),
          children: [(0, Tt.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Tt.jsx)(Rm, {
              className: "DailyDropRevealStageFigures",
              worn: ft,
              HL: Kt.HL,
              VL: Kt.VL,
              prompting: !ut
            }), ("closed" === Ot || "opening" === Ot) && (0, Tt.jsx)(yk.e, {
              className: "DailyDropRevealBlock",
              open: "opening" === Ot
            }), Wt && (0, Tt.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Tt.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,wk.j)(Kt.HL,Kt.VL).previewTex}.png`,
                alt: st,
                draggable: !1
              })
            })]
          }), ut && (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Tt.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Wt ? st : Rt("dailyDrop:name")
              }), "closed" === Ot && (0, Tt.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Rt("dailyDrop:tapToOpen")
              }), "revealed" === Ot && (0, Tt.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Rt("dailyDrop:tapToContinue")
              })]
            }), (0, Tt.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Rt("closed" === Ot ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                rt(Am[Ot])
              }
            })]
          }), "equip" === Ot && (0, Tt.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Tt.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: st
            }), (0, Tt.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Rt("dailyDrop:equipQuestion")
            }), (0, Tt.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Tt.jsx)(kt.e, {
                className: "DailyDropRevealButton",
                disabled: it,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Wh.p)("daily_drop.not_now", pt), jt()
                },
                children: Rt("dailyDrop:notNow")
              }), (0, Tt.jsx)(kt.e, {
                className: "DailyDropRevealButton",
                loading: it,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Wh.p)("daily_drop.equip", pt), ot(!0), Qt(!1);
                    try {
                      await (0, Wh.d)(At, Kt.HL, Kt.VL)
                    } catch (tt) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", tt), ot(!1), void Qt(!0)
                    }
                    await jt()
                  }()
                },
                children: Rt("dailyDrop:equip")
              })]
            }), It && (0, Tt.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Rt("dailyDrop:equipFailed")
            }), !(0, lt.d)(Ct) && (0, Tt.jsxs)(xk.c, {
              disabled: it,
              onClick: () => {
                var tt;
                (0, Wh.p)("daily_drop.customise", pt), tt = Kt.HL, tL.m.bm(Qb, tt), lt.b.set({
                  openEverythingMenuName: th.q.CUSTOMISATION
                }), ht()
              },
              children: [Rt("dailyDrop:customise"), " ", (0, Tt.jsx)(Ut.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), dt && (0, Tt.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [dt, "waiting" === (null === mt || void 0 === mt ? void 0 : mt.kind) && ` \xb7 ${Rt("dailyDrop:nextInInline",{count:mt.hours})}`]
            })]
          }), "remind" === Ot && (0, Tt.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Tt.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Rt("dailyDrop:remindTitle")
            }), (0, Tt.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Rt("dailyDrop:remindSubtitle")
            }), (0, Tt.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Tt.jsx)(kt.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Xt(!1)
                },
                children: Rt("dailyDrop:remindNo")
              }), (0, Tt.jsx)(kt.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Xt(!0)
                },
                children: Rt("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function Gm() {
      const tt = null !== GA.appBridge.appHello && null === (0, kp.appHelloStore)(),
        [pt, ht] = (0, Lt.useState)((() => tt && !0 === (0, qA.c)(iA.C)));
      return (0, Lt.useEffect)((() => {
        if (!tt) return;
        let pt = !0;
        return (0, qA.h)(iA.C).then((tt => {
          pt && null !== tt && ht(tt)
        })), () => {
          pt = !1
        }
      }), [tt]), tt && pt
    }

    function em() {
      const {
        t: tt
      } = (0, Gt.A)();
      return Gm() ? (0, Tt.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: tt("dailyDrop:updateAppToBuy")
      }) : null
    }

    function km(tt, pt) {
      const {
        t: ht
      } = (0, Gt.A)(), Rt = function(tt, pt) {
        const {
          state: ht,
          view: Rt
        } = (0, Wh.v)(), [At, bt] = (0, Lt.useState)(!1), [Ut, Gt] = (0, Lt.useState)(!1), [et, kt] = (0, Lt.useState)(null), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(!1), Ot = pt && "ready" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind);
        (0, Lt.useEffect)((() => {
          tt ? Ot && !Tt.current && (Tt.current = !0, (0, Wh.p)("daily_drop.shown", "tile")) : Tt.current = !1
        }), [tt, Ot]), (0, Lt.useEffect)((() => {
          tt || (it(), Gt(!1))
        }), [tt]);
        const rt = tt && null === et && !(0, Wh.m)(Rt);
        (0, Lt.useEffect)((() => {
          rt && lt.b.set({
            openEverythingMenuName: th.q.CUSTOMISATION
          })
        }), [rt]);
        const ft = (0, Lt.useRef)(!1),
          Kt = (0, Lt.useRef)(tt);

        function it() {
          null !== mt.current && (mt.current = null, kt(null))
        }
        return Kt.current = tt, {
          state: ht,
          view: Rt,
          claiming: At,
          claimFailed: Ut,
          reveal: et,
          open: async function() {
            if (!ft.current) {
              ft.current = !0, bt(!0), Gt(!1);
              try {
                const {
                  state: tt,
                  drop: pt
                } = await (0, Wh.c)();
                if (null === tt || null === pt) return;
                if (!Kt.current) return;
                (0, Wh.p)("daily_drop.open", pt), mt.current = {
                  state: tt,
                  drop: pt
                }, kt(mt.current)
              } catch (tt) {
                console.error("Failed to claim the Lucky Skin Block", tt), Kt.current && Gt(!0)
              } finally {
                ft.current = !1, bt(!1)
              }
            }
          },
          closeReveal: it
        }
      }(tt, pt);
      return {
        shown: (0, Wh.m)(Rt.view) || null !== Rt.reveal,
        tile: Rt.state && Rt.view && (0, Tt.jsx)(Nk, {
          state: Rt.state,
          view: Rt.view,
          claiming: Rt.claiming,
          onOpen: Rt.open
        }),
        claimFailed: Rt.claimFailed && (0, Tt.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: ht("dailyDrop:claimFailed")
        }),
        reveal: Rt.reveal && (0, Tt.jsx)(Um, {
          drop: Rt.reveal.drop,
          onClose: Rt.closeReveal
        })
      }
    }

    function mm(tt) {
      let {
        show: pt
      } = tt;
      const ht = km(pt, pt);
      return (0, Fp.I)(pt && ht.shown, (0, Fp.K)(), (tt => {
        (0, Wh.p)("daily_drop.store_only_open", tt)
      })), pt && ht.shown ? (0, Tt.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [ht.claimFailed, ht.tile && (0, Tt.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [ht.tile, (0, Tt.jsx)(em, {})]
        }), ht.reveal]
      }) : null
    }
    var Tm = ht(4235),
      Om = ht(4573),
      rm = ht(37517),
      fm = ht(37525);

    function Km(tt) {
      let {
        view: pt,
        highlight: ht,
        scrollSignal: Rt,
        onScrolledIntoView: At
      } = tt;
      const {
        t: bt
      } = (0, Gt.A)(), {
        purchaseUnderWay: Ut,
        notice: et,
        needsLogin: kt,
        buyPack: mt
      } = (0, fm.c)("banner");
      (0, Tm.N)(pt.arm, "banner");
      const Ot = (0, Lt.useRef)(null);
      return (0, Lt.useEffect)((() => {
        var tt;
        Rt > 0 && (null === (tt = Ot.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }), At())
      }), [Rt]), (0, Tt.jsxs)("div", {
        ref: Ot,
        className: "NewPlayerDealBanner",
        children: [(0, Tt.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Tt.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: bt("newPlayerDeal:title")
          }), (0, Tt.jsx)(rm.d, {
            endsAt: pt.endsAt
          })]
        }), (0, Tt.jsx)(rm.g, {
          view: pt,
          needsLogin: kt,
          busy: Ut,
          highlight: ht,
          onBuy: tt => {
            mt(pt, tt)
          }
        }), (0, Tt.jsx)(Om.i, {
          notice: et,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    ht(37523);
    var im = ht(3907),
      qm = ht(4238);

    function om(tt) {
      let {
        wallet: pt,
        close: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Tt.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Tt.jsx)("span", {
            children: Lt("newPlayerDeal:giftable")
          }), (0, Tt.jsx)(im.b, {
            amount: (0, Lp.getGiftableBalance)(pt)
          }), (0, Tt.jsx)("span", {
            children: Lt("newPlayerDeal:ungiftable")
          }), (0, Tt.jsx)(im.b, {
            amount: pt.ungiftable
          })]
        }), (0, Tt.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Lt("newPlayerDeal:ungiftableWhy")
        }), (0, Tt.jsx)(kt.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: ht,
          children: Lt("general:ok")
        })]
      })
    }

    function Im(tt) {
      hp.NotificationProvider.showCustomPopup({
        body: pt => (0, Tt.jsx)(om, {
          wallet: tt,
          close: pt
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Qm = {
      kind: "board"
    };
    let Ym = !1;
    (0, Fp.B)(jp.prefetchBillingOfferings);
    const Bm = (0, Lt.memo)((function(tt) {
      var pt;
      let {
        show: Rt
      } = tt;
      const {
        t: At
      } = (0, Gt.A)(), {
        userContext: Ut
      } = (0, qt.d)(), et = (0, kp.usePurchasesAllowed)(), kt = Ut !== ut.NULL_USER_CONTEXT, mt = (0, ye.g)(Ut, Rt), [Ot, rt] = (0, It.c)(), {
        page: ft,
        urlMode: Kt,
        goTo: it
      } = (0, Ne.g)(), ot = function(tt) {
        return "superRank" === tt.kind ? "superRank" : "pack" === tt.kind ? tt.pack : null
      }(ft), {
        openEverythingMenuName: Qt,
        gameState: Yt
      } = (0, lt.l)(["openEverythingMenuName", "gameState"]), Bt = null !== Qt, Dt = "landingPage" === Yt;
      ! function(tt, pt) {
        const [Rt] = (0, Lt.useState)(He.m), [At, bt] = (0, Lt.useState)(!1);
        Rt && pt && !At && bt(!0);
        const Ut = (0, MR.v)(),
          Gt = Rt && At && tt && !Ut;
        (0, Lt.useEffect)((() => {
          if (!Gt) return;
          let tt = null,
            pt = null,
            Lt = null;
          const Rt = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, rp.getBillingClient)().purchaseUnderWay,
            At = () => {
              var ht;
              null === (ht = Lt) || void 0 === ht || ht(), Lt = null, null !== tt && (clearTimeout(tt), tt = null), null !== pt && (clearTimeout(pt), pt = null)
            },
            bt = () => {
              (0, we.q)(!1), (0, we.p)(!1), At(), tt = setTimeout((() => {
                tt = null, Lt = (0, xe.e)((() => {
                  Lt = null, Rt() ? bt() : ((0, we.q)(!0), pt = setTimeout((() => {
                    pt = null, Lt = (0, xe.e)((() => {
                      Lt = null, Rt() ? bt() : (0, we.p)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => ht(6659))).then((tt => {
                    tt.startBackgroundGameSetup()
                  }), (tt => {
                    console.warn("Background game setup: its chunk failed to load", tt)
                  })))
                }))
              }), 2e3)
            };
          for (const ht of Ve) window.addEventListener(ht, bt, {
            capture: !0,
            passive: !0
          });
          return bt(), () => {
            for (const tt of Ve) window.removeEventListener(tt, bt, {
              capture: !0
            });
            At(), (0, we.q)(!1), (0, we.p)(!1)
          }
        }), [Gt])
      }(Rt && Bt && Dt, "pack" === ft.kind), (0, ep.f)(Rt), (0, Lt.useEffect)((() => {
        Bt && (0, jp.prefetchBillingOfferings)()
      }), [Bt]), (0, Lt.useEffect)((() => {
        Bt && !Rt && Dt && (0, ce.x)()
      }), [Bt, Rt, Dt]);
      const [Mt, Ct] = (0, Lt.useState)(0), [jt, Xt] = (0, Lt.useState)(null), [st, dt] = (0, Lt.useState)(null), [Wt, Pt] = (0, Lt.useState)(null), [gt, Ft] = (0, Lt.useState)(null), [vt, Zt] = (0, Lt.useState)(0), yt = (0, Lt.useRef)(null), Nt = (0, Lt.useRef)(null), wt = (0, Lt.useRef)(null), xt = (0, Lt.useRef)(null), Ht = (0, Lt.useRef)(!1), Vt = (0, Fp.K)(), zt = (0, Lt.useRef)(0);

      function Et() {
        Ct((tt => tt + 1))
      }(0, Lt.useEffect)((() => {
        if (Rt) {
          if (Ym = !0, (0, Fp.p)(), Vt && Vt.seq !== zt.current) {
            var tt;
            zt.current = Vt.seq, "loginResume" !== Vt.source && (0, Fp.F)();
            const pt = (0, Fp.e)(Vt);
            Kt || it(pt), Ft(null !== (tt = Vt.highlight) && void 0 !== tt ? tt : null);
            const ht = "newPlayerDeal" === Vt.source || "loginResume" === Vt.source && void 0 !== Vt.highlight && (0, Tm.f)(Ut).includes(Vt.highlight);
            Zt((tt => ht ? tt + 1 : 0)), dt(null), "gift" === Vt.mode && Vt.giftRecipientName ? mt.choose(Vt.giftRecipientName, "prefilled") : mt.clear(), "gift" !== Vt.mode || Vt.giftRecipientName || Et()
          }
        } else Zt(0)
      }), [Rt, Vt]), (0, Fp.I)(Rt, Vt, (tt => {
        (0, Hp.reportAnalyticsClick)({
          id: "store.open",
          value: tt
        })
      }));
      const St = (0, Tm.L)(),
        Jt = null !== gt && null === St && null === (0, Tm.g)((0, Tm.d)(Ut)) && (0, Tm.f)(Ut).includes(gt);
      (0, Lt.useEffect)((() => {
        if (!gt) return;
        const tt = setTimeout((() => {
          Ft(null)
        }), Jt ? 15e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [gt, Jt]), (0, Lt.useLayoutEffect)((() => {
        const tt = yt.current;
        if (!Rt || !tt) return wt.current = null, void(xt.current = null);
        var pt;
        if (ot) wt.current = ot, null === (pt = tt.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === pt || pt.focus();
        else if (wt.current) {
          const pt = xt.current;
          null !== pt && (tt.scrollTop = pt);
          const ht = tt.querySelector(`[data-store-item="${wt.current}"]`);
          if (ht) {
            const Lt = ht.getBoundingClientRect(),
              Rt = tt.getBoundingClientRect();
            ht.focus({
              preventScroll: null !== pt && Lt.bottom > Rt.top && Lt.top < Rt.bottom
            })
          }
          wt.current = null
        }
      }), [ot, Rt]), (0, Lt.useEffect)((() => {
        dt(null)
      }), [mt.query, ot]), (0, Lt.useEffect)((() => {
        if (!Wt) return;
        const tt = setTimeout((() => {
          Pt(null)
        }), 8e3);
        return () => {
          clearTimeout(tt)
        }
      }), [Wt]);
      const tp = Ut.superRankInfo,
        pp = Ut.getOwnedCosmeticPacks(),
        hp = (0, Ze.q)(mt.query),
        Rp = (0, Ze.e)({
          mode: hp,
          playerKnown: kt,
          superRankInfo: tp,
          soldTierId: (0, ct.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: pp,
          packs: We.s,
          recipient: mt.recipient
        }),
        Ap = Ut.isLoggedIn();
      (0, Lt.useEffect)((() => {
        if (!Ap || !Rt) return;
        const tt = (0, Tm.f)(Ut),
          pt = (0, Fp.F)((pt => !0 !== pt.newPlayerDeal && !tt.includes(pt.item))),
          ht = pt && (0, Ze.n)(pt, We.s);
        pt && ht && ((0, Hp.reportAnalyticsClick)({
          id: "store.login_resume",
          value: pt.item
        }), (0, Fp.s)(ht))
      }), [Ap, Rt]);
      const bp = Rt && "gift" === hp,
        Up = (0, Lt.useRef)(bp);
      Up.current = bp;
      const Gp = "none" !== mt.recipient.status,
        mp = (0, Lt.useRef)(!1);
      (0, Lt.useEffect)((() => {
        bp ? Gp && !mp.current && (mp.current = !0, async function(tt) {
          var pt;
          if ("gift" === (null === (pt = (0, qm.j)()) || void 0 === pt ? void 0 : pt.show)) return void Im(qm.b);
          const ht = await (0, Lp.getPremiumCurrencyWallet)();
          null !== ht && ht.ungiftable > 0 && tt() && Im(ht)
        }((() => Up.current))) : mp.current = !1
      }), [bp, Gp]);
      const Tp = (0, Ze.s)({
        superRankDaysLeft: Rp.superRankDaysLeft,
        openedThisSession: Ym || Rt,
        seenNewItems: (0, Fp.m)()
      });
      (0, Lt.useEffect)((() => {
        (0, Fp.C)(Tp)
      }), [Tp]);
      const Op = "self" === hp,
        fp = km(Rt, Rt && Op && "board" === ft.kind);
      if (!Rt || !et) return null;
      const Kp = rt > Ot && Ot <= 700,
        ip = !Kp && rt <= 420,
        qp = "gift" === hp ? (0, Ze.l)(mt.recipient) : null,
        op = null !== jt,
        Ip = "gift" === hp ? {
          name: qp,
          cosmetics: mt.recipientCosmetics,
          gift: !0
        } : {
          name: kt && Ut.getPlayerName() || null,
          cosmetics: Ut.getPlayerCosmetics(),
          gift: !1
        };

      function Qp(tt, pt) {
        (0, Hp.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${pt?"gift":"self"}:${tt}`
        }), pt && (mt.recordGift(pt.name, tt), Yp(pt))
      }

      function Yp(tt) {
        (0, ye.f)({
          name: tt.name,
          cosmetics: tt.cosmetics
        }), it(Qm), Pt((pt => {
          var ht;
          return {
            name: tt.name,
            seq: (null !== (ht = null === pt || void 0 === pt ? void 0 : pt.seq) && void 0 !== ht ? ht : 0) + 1
          }
        }))
      }
      async function Bp(tt) {
        var pt, ht;
        if (Ht.current) return;
        dt(null), Ft(null);
        const Lt = "gift" === hp ? {
          name: (0, Ze.l)(mt.recipient),
          cosmetics: mt.recipientCosmetics
        } : null;
        if (Lt && !Lt.name) return void Et();
        const Rt = "superRank" === tt ? (0, ct.t)(Date.now()).id : (0, ue.b)(tt),
          At = (0, Fp.l)();
        Ht.current = !0;
        const bt = await (0, ne.f)(Rt, null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.name) && void 0 !== pt ? pt : null, nt.d, At);
        if (Ht.current = !1, !bt) return;
        Xt(tt);
        const Ut = await Lp.premiumCurrencyWalletStore.purchase(Rt, null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.name) && void 0 !== ht ? ht : null, bt, At);
        if (Xt(null), Ut) return Ut === Pe.e.rankTierNotSold && (0, ep.c)(Rt), void dt(Ut);
        Qp(tt, Lt), Lt ? (0, ve.h)(bt) : (0, Zk.d)(Rt)
      }
      const Dp = bt()("Store", {
        StoreGift: "gift" === hp,
        StorePortrait: Kp,
        StoreCompact: ip
      });
      if ("pack" === ft.kind) {
        const tt = ft.pack,
          pt = Rp.packs.find((pt => pt.pack === tt)),
          ht = "error" === mt.recipient.status ? mt.recipient.error : null,
          Lt = null !== st && void 0 !== st ? st : ht;
        return (0, Tt.jsx)("div", {
          ref: yt,
          className: "CosmeticShopContainer",
          children: (0, Tt.jsx)(Fe.b, {
            pack: tt,
            onBack: () => {
              it(Qm)
            },
            onPurchased: () => {
              Qp(tt, null)
            },
            giftCta: pt && (0, Tt.jsx)(Ee.j, {
              state: "gift" === hp ? pt.state : "needsRecipient",
              item: tt,
              price: (Mp = tt, "superRank" === Mp ? (0, ct.t)(Date.now()).price : (0, ue.c)(Mp)),
              busy: op,
              onAct: () => {
                Bp(tt)
              },
              onNeedRecipient: () => {
                Nt.current ? Nt.current.focus() : (it(Qm), Et())
              },
              highlight: gt === tt
            }),
            giftNote: Lt && At(Lt),
            recipientInput: (0, Tt.jsx)(ae.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: At("socialBar:enterPlayerName"),
              giftRecipient: mt,
              inputRef: Nt,
              text: mt.query
            }),
            onBuyForYourself: mt.clear,
            ownedPacks: pp,
            startAsGift: "gift" === hp,
            highlightCta: gt === tt
          }, tt)
        })
      }
      var Mp;
      return "superRank" === ft.kind && null !== Rp.superRank ? (0, Tt.jsx)("div", {
        ref: yt,
        className: bt()(Dp, "StoreDetailView"),
        children: (0, Tt.jsx)(Fk, {
          state: Rp.superRank.state,
          daysLeft: Rp.superRankDaysLeft,
          wearer: Ip,
          mode: hp,
          giftName: qp,
          busy: op,
          highlight: "superRank" === gt,
          purchaseError: st,
          onBack: () => {
            it(Qm)
          },
          onChooseRecipient: () => {
            it(Qm), Et()
          },
          onAct: () => {
            Bp("superRank")
          }
        })
      }) : (0, Tt.jsxs)("div", {
        ref: yt,
        className: Dp,
        onScroll: tt => {
          xt.current = tt.currentTarget.scrollTop
        },
        children: [(0, Tt.jsx)("div", {
          className: "StoreTopRow",
          children: (0, Tt.jsx)(ze.b, {
            selfName: kt ? Ut.getPlayerName() : "",
            giftRecipient: mt,
            suggestionsVersion: null !== (pt = null === Wt || void 0 === Wt ? void 0 : Wt.seq) && void 0 !== pt ? pt : 0,
            pulseSignal: Mt,
            disabled: op || !kt
          })
        }), Wt && (0, Tt.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Pt(null)
          },
          children: [(0, Tt.jsx)(ge.e, {
            showSignal: Wt.seq
          }), Ze.b, " ", At("store:giftSent", {
            name: Wt.name
          })]
        }, Wt.seq), !Wt && st && (0, Tt.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: At(st)
        }), Op && fp.claimFailed, (0, Tt.jsx)(Pk, {
          layout: Rp,
          mountAtOnce: null !== wt.current,
          bundleGift: "gift" === hp ? {
            recipientName: qp,
            lookingUp: "pending" === mt.recipient.status,
            busy: op,
            onNeedRecipient: Et,
            onSent: tt => {
              (0, Hp.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), Yp({
                name: tt,
                cosmetics: mt.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, Ze.w)(tp),
          busy: op,
          highlightItem: gt,
          onOpen: function(tt) {
            (0, Hp.reportAnalyticsClick)({
              id: "store.item_open",
              value: tt
            }), it((0, Fp.i)(tt))
          },
          onAct: Bp,
          onNeedRecipient: Et,
          dailyDropTile: Op && fp.tile,
          rankWearer: Ip,
          portrait: Kp,
          dealBanner: "self" === hp && null !== St && (0, Tt.jsx)(Km, {
            view: St,
            highlight: gt,
            scrollSignal: vt,
            onScrolledIntoView: () => {
              Zt(0)
            }
          })
        }), fp.reveal]
      })
    }));
    var Dm = ht(4261),
      Mm = ht(11473),
      Cm = ht(11276),
      jm = ht(5134),
      lm = ht(2769),
      Xm = ht(1646),
      sm = ht(4850),
      dm = ht(4966),
      Wm = ht(4855),
      um = ht(5002),
      Pm = ht(4981),
      gm = ht(5024),
      Fm = ht(4881),
      nm = ht(3883),
      Zm = ht(2732),
      ym = ht(2813),
      Nm = ht(2454),
      wm = ht(4946),
      xm = ht(4943),
      Hm = ht(2860),
      Vm = ht(1242);

    function cm(tt) {
      let {
        show: pt
      } = tt;
      return pt ? (0, Tt.jsx)(zm, {}) : null
    }

    function zm() {
      const {
        t: tt
      } = (0, Gt.A)(), {
        followsLeader: pt,
        partyInformation: ht
      } = (0, lm.p)(), {
        loading: Rt,
        friends: At,
        requests: et,
        invites: mt,
        sameNetwork: Ot
      } = (0, Yp.k)(), {
        userContext: rt
      } = (0, qt.d)(), {
        hideSocialLocationFrom: ft
      } = (0, lt.l)(["hideSocialLocationFrom"]), Kt = Vm.j && (0, Jt.q)(ft), [it, ot] = (0, Lt.useState)(Hm.l);
      (0, Lt.useEffect)((() => {
        (0, Hm.e)()
      }), []);
      const It = et.map((tt => tt.name)),
        {
          state: Qt,
          recentRequesters: Yt
        } = (0, Fm.g)(),
        Bt = new Map([...("loaded" === Qt.status ? Qt.recentPlayers : []).map((tt => [tt.preview.name, tt])), ...Yt.map((tt => [tt.name, tt]))]);
      return (0, Tt.jsx)("div", {
        className: "SocialMenu",
        children: (0, Tt.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Tt.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Tt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Tt.jsx)(Pm.b, {
                label: tt("socialBar:addFriend")
              }), (0, Tt.jsx)(xm.c, {
                analyticsValue: "social_menu"
              }), (0, Tt.jsx)(wm.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), mt.length > 0 && (0, Tt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Tt.jsx)(Pm.b, {
                label: tt("socialBar:invites"),
                meta: mt.length
              }), mt.map((pt => (0, Tt.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Tt.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Tt.jsx)(nm.b, {
                    invite: pt
                  })
                }), (0, Tt.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Tt.jsx)(nm.e, {
                    invite: pt
                  })
                }), (0, Tt.jsx)(kt.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Zm.d)(pt)
                  },
                  analyticsClick: (0, Zm.g)(pt, !0, "social_menu"),
                  children: "playRequest" === pt.destination.kind ? tt("general:accept") : tt("general:join")
                }), (0, Tt.jsx)(Xm.d, {
                  tooltipInner: (0, Tt.jsx)(Tt.Fragment, {
                    children: tt("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Tt.jsx)(kt.h, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === it || void 0 === it ? void 0 : it.kind) && it.inviteId === pt.id,
                    onClick: () => {
                      Yp.c.declineInvite(pt.id)
                    },
                    analyticsClick: (0, Zm.g)(pt, !1, "social_menu"),
                    children: (0, Tt.jsx)(Ut.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, pt.id)))]
            }), (0, Tt.jsxs)("div", {
              className: bt()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !Rt && 0 === et.length
              }),
              children: [(0, Tt.jsx)(Pm.b, {
                label: (0, Tt.jsxs)(Tt.Fragment, {
                  children: [(0, Tt.jsx)(Ut.e, {
                    name: Nm.g
                  }), " ", tt("socialBar:requests")]
                }),
                meta: (0, Tt.jsxs)(Tt.Fragment, {
                  children: [et.length, et.length === Jt.u && (0, Tt.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: tt("socialBar:limitReached")
                  })]
                })
              }), Rt && (0, Tt.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Tt.jsx)(Ct.b, {})
              }), !Rt && 0 === et.length && (0, Tt.jsx)("div", {
                className: "SocialMenuEmpty",
                children: tt("socialBar:noFriendRequests")
              }), !Rt && et.length > 0 && (0, Tt.jsx)("div", {
                className: "PlayerRows",
                children: (0, Tt.jsx)(DU.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [et],
                  children: et.map(((pt, ht) => {
                    const Lt = Bt.get(pt.name);
                    return (0, Tt.jsxs)(Wm.g, {
                      playerSocialPreview: pt,
                      zIndex: et.length - ht,
                      padDefaultFocus: (0, Hm.k)(it, pt.name, ht),
                      status: Lt && (0, Tt.jsx)(gm.c, {
                        gameNameWithVariation: Lt.gameNameWithVariation,
                        isPrivateLobby: Lt.isPrivateLobby
                      }),
                      children: [(0, Tt.jsx)(Xm.d, {
                        tooltipInner: (0, Tt.jsx)(Tt.Fragment, {
                          children: tt("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Tt.jsx)(kt.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            ot((0, Hm.h)(It, ht)), (0, ym.f)(pt.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Tt.jsx)(Ut.e, {
                            name: "check"
                          })
                        })
                      }), (0, Tt.jsx)(Xm.d, {
                        tooltipInner: (0, Tt.jsx)(Tt.Fragment, {
                          children: tt("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Tt.jsx)(kt.h, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            ot((0, Hm.h)(It, ht)), (0, ym.f)(pt.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Tt.jsx)(Ut.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${pt.name}_${pt.isError}`)
                  }))
                })
              })]
            }), (0, Tt.jsx)(gm.i, {})]
          }), (0, Tt.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Tt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Tt.jsx)(Pm.b, {
                label: tt("socialBar:party")
              }), (0, Tt.jsx)(sm.b, {}), (0, Tt.jsx)(dm.c, {
                title: tt("socialBar:inviteFriendsToParty"),
                players: (0, dm.j)(At, ht),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), Vm.j && !Rt && Ot.length > 0 && (0, Tt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, Tt.jsx)(Pm.b, {
                label: (0, Tt.jsxs)(Tt.Fragment, {
                  children: [(0, Tt.jsx)(Ut.e, {
                    name: "wifi"
                  }), " ", tt("socialBar:sameNetwork")]
                }),
                meta: Ot.length
              }), (0, Tt.jsx)(um.b, {
                players: Ot,
                friends: At,
                followsLeader: pt
              })]
            }), (0, Tt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Kt && (0, Tt.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, Tt.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, Tt.jsx)(Ut.e, {
                    name: "info-circle"
                  })
                }), (0, Tt.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: tt("socialBar:locationIsHidden")
                })]
              }), (0, Tt.jsx)(Pm.b, {
                label: (0, Tt.jsxs)(Tt.Fragment, {
                  children: [(0, Tt.jsx)(Ut.e, {
                    name: Nm.d
                  }), " ", tt("socialBar:friends")]
                }),
                meta: (0, Tt.jsxs)(Tt.Fragment, {
                  children: [At.length, At.length >= (0, Jt.d)(rt.getPlayerRanks()) && (0, Tt.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: tt("socialBar:limitReached")
                  })]
                })
              }), Rt && (0, Tt.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Tt.jsx)(Ct.b, {})
              }), !Rt && 0 === At.length && (0, Tt.jsx)("div", {
                className: "SocialMenuEmpty",
                children: tt("socialBar:noFriends")
              }), !Rt && At.length > 0 && (0, Tt.jsx)("div", {
                className: "PlayerRows",
                children: (0, Tt.jsx)(DU.c, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [At],
                  children: At.map(((tt, ht) => (0, Tt.jsx)(Wm.g, {
                    playerSocialPreview: tt,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: tt => {
                      Yp.c.removeFriendFromState(tt)
                    },
                    zIndex: At.length - ht,
                    children: (0, Tt.jsx)(Wm.e, {
                      friend: tt,
                      followsLeader: pt,
                      analyticsSurface: "social_menu"
                    })
                  }, `${tt.name}_${tt.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var am = ht(4842),
      Em = ht(4175),
      Sm = ht(2863),
      Jm = ht(4808),
      tT = ht(1913);
    let pT = null,
      hT = 0;
    var LT = ht(37529),
      RT = ht(1410),
      AT = ht(4640);

    function bT(tt) {
      let {
        count: pt,
        claiming: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return 0 === pt ? null : (0, Tt.jsx)(kt.m, {
        className: "SeasonPassClaimAllButton",
        loading: ht,
        onClick: () => {
          ob.c.claimAll().catch((tt => {
            console.error("Failed to claim all season pass rewards", tt)
          }))
        },
        children: Lt("seasonPass:claimAll", {
          count: pt
        })
      })
    }

    function UT(tt) {
      let {
        view: pt,
        claiming: ht,
        tabs: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), {
        userContext: At
      } = (0, qt.d)(), {
        config: et,
        state: kt,
        tier: mt,
        xpIntoTier: Ot,
        xpForNextTier: rt,
        placeholder: ft
      } = pt, Kt = Date.now(), it = (0, Jm.s)(pt, Kt), ot = mt >= et.tierCount, It = !ft && it && !ot && rt > 0, Qt = rt > 0 && !ot ? Math.min(100, Ot / rt * 100) : 100, Yt = (0, Jm.k)(pt, Kt);
      return (0, Tt.jsxs)("header", {
        className: bt()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Lt
        }),
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Tt.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Tt.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Rt("seasonPass:titleSeason", {
                season: (0, fk.F)(Rt, kt.seasonId)
              })
            }), (0, Tt.jsx)(Xm.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Tt.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Tt.jsx)("li", {
                  children: Rt("seasonPass:infoEarnXp", {
                    xp: LT.d
                  })
                }), (0, Tt.jsx)("li", {
                  children: Rt("seasonPass:infoTiers", {
                    xp: et.xpPerTier,
                    tiers: et.tierCount
                  })
                }), (0, Tt.jsx)("li", {
                  children: Rt("seasonPass:infoTracks")
                }), (0, Tt.jsx)("li", {
                  children: Rt("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Tt.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Tt.jsx)(Ut.e, {
              name: "hourglass"
            }), " ", it ? Rt("seasonPass:endsIn", {
              time: (0, AT.e)((pt.endsAtMs - Kt) / 6e4)
            }) : (0, fk.b)(pt.claimEndsAtMs, Rt, Kt)]
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Tt.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Tt.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Rt("seasonPass:tier"),
              "aria-label": ft ? void 0 : `${Rt("seasonPass:tier")} ${mt}`,
              children: !ft && mt
            }), (0, Tt.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": ft ? void 0 : Math.round(Qt),
              "aria-busy": ft,
              children: [(0, Tt.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Qt}%`
                }
              }), (0, Tt.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!ft && ot && Rt("seasonPass:passComplete"), It && Rt("seasonPass:xpProgress", {
                  xp: Ot,
                  xpForNextTier: rt
                })]
              })]
            }), It && (0, Tt.jsxs)(Tt.Fragment, {
              children: [(0, Tt.jsx)(Ut.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Tt.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: mt + 1
              })]
            })]
          }), (0, Tt.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [it && !ot && Yt && (0, Tt.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Tt.jsx)(Ut.e, {
                name: "angles-up"
              }), " ", Rt("seasonPass:xpBoostActive", {
                multiplier: Yt.multiplier,
                time: (0, AT.e)(Math.ceil((Yt.endsAtMs - Kt) / 6e4))
              })]
            }), it && !ot && !Yt && (0, Tt.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Rt("seasonPass:playToEarn")
            }), At.type === RT.d.ANONYMOUS && (0, Tt.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Rt("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Tt.jsx)(bT, {
          count: pt.claimable.length,
          claiming: ht
        }), null !== Lt && (0, Tt.jsx)(PA.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Rt("seasonPass:title"),
          options: [{
            value: "pass",
            label: Rt("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Rt("seasonPass:giftingTab")}`
          }],
          value: Lt.value,
          onChange: Lt.onChange,
          padTabs: "2"
        })]
      })
    }
    var GT = ht(4676),
      eT = ht(4566),
      kT = ht(4666),
      mT = ht(37510),
      TT = ht(702);
    var OT = ht(4685),
      rT = ht(4464),
      fT = ht(4508),
      KT = ht(37536),
      iT = ht(4198),
      qT = ht(4204);

    function oT(tt) {
      let {
        reward: pt
      } = tt;
      const {
        t: ht
      } = (0, Gt.A)(), {
        userContext: Lt
      } = (0, qt.d)(), Rt = (0, it.e)(), At = Lt.getOwnedCosmeticPacks(), bt = (0, fk.t)(pt);
      if ("cosmetic" !== pt.kind || null === pt.pack || !At.includes(pt.pack) || null === bt) return null;
      const et = function(tt, pt, ht) {
        if (0 === Object.keys(ht.cosmetics).length) return null === ht.emote ? null : (0, iT.o)(tt).includes(ht.emote) ? [] : [
          ["emote", (0, iT.i)(tt, ht.emote)]
        ];
        const Lt = (0, qT.b)(tt.dailyDrop, pt);
        return (0, iT.k)(ht.cosmetics, tt.getPlayerCosmetics(), pt, ((tt, pt) => (0, qT.c)(Lt, tt, pt)))
      }(Lt, At, bt);
      if (null === et) return null;
      const mt = 0 === et.length;
      return (0, Tt.jsxs)(kt.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: mt,
        onClick: () => {
          (0, KT.c)(Lt, et), Rt()
        },
        children: [mt && (0, Tt.jsx)(Ut.e, {
          name: "check"
        }), ht(mt ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    ht(4803);

    function IT(tt, pt, ht, Lt, Rt) {
      const At = (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Tt.jsx)(GT.b, {
            reward: ht
          })
        }), (0, Tt.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Tt.jsx)("b", {
            children: tt("seasonPass:skipCardTitle", {
              tier: Lt
            })
          }), (0, Tt.jsx)("span", {
            children: tt("seasonPass:skipCardDetail", {
              reward: (0, fk.n)(ht, tt, pt)
            })
          })]
        })]
      });
      return (0, ne.h)(tt("seasonPass:skipTitle"), At, Rt, "seasonPassSkip")
    }
    async function QT(tt, pt) {
      const ht = await ob.c.skipToTier(tt, pt);
      return Lp.premiumCurrencyWalletStore.refresh(), null === ht && (0, Hp.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${tt}:${pt}`
      }), ht
    }
    var YT = ht(4799);

    function BT(tt, pt) {
      (0, kp.usePurchasesAllowed)(), (0, ep.f)();
      const ht = pt && (0, Se.c)(Vt.d.id, Date.now());
      return (0, aU.f)() && (!tt || ht)
    }

    function DT(tt) {
      let {
        waitingCount: pt,
        hasHyperRank: ht,
        accruing: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = BT(ht, Lt), Ut = Lt && (0, Se.c)(Vt.d.id, Date.now()), et = (0, YT.g)(At && Ut);
      if (!At) return null;
      const mt = () => {
          (0, np.b)({
            productId: ue.g.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Ot = bt()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: et
        });
      return ht ? (0, Tt.jsxs)("div", {
        className: Ot,
        children: [(0, Tt.jsxs)(kt.s, {
          className: "SeasonPassHyperUpsellButton",
          onClick: mt,
          children: [Ze.b, " ", Rt("homePage:giftHyperRank")]
        }), et && (0, Tt.jsx)(YT.c, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Tt.jsxs)("div", {
        className: Ot,
        children: [pt > 0 && (0, Tt.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === pt ? Rt("seasonPass:hyperRewardWaiting") : Rt("seasonPass:hyperRewardsWaiting", {
            count: pt
          })
        }), (0, Tt.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Tt.jsxs)(kt.s, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              MT("seasonPass")
            },
            children: [(0, Tt.jsx)(cU.d, {}), " ", Rt("homePage:getHyperRank")]
          }), pt > 0 && (0, Tt.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: pt
          })]
        }), Ut && (0, Tt.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Tt.jsxs)(kt.S, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Rt("homePage:giftHyperRank"),
            onClick: mt,
            children: [Ze.b, et ? (0, Tt.jsxs)(Tt.Fragment, {
              children: [(0, Tt.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Rt("homePage:giftHyperRank")]
              }), (0, Tt.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Rt("general:gift")]
              })]
            }) : (0, Tt.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Rt("general:gift")]
            })]
          }), et && (0, Tt.jsx)(YT.c, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function MT(tt) {
      (0, Se.c)(Vt.d.id, Date.now()) ? (0, np.b)({
        productId: ue.g.id,
        start: "me",
        source: tt
      }) : (0, Fp.s)({
        mode: "self",
        source: tt,
        openItem: "superRank"
      })
    }

    function CT(tt) {
      let {
        reward: pt,
        rewardKey: ht,
        tileState: Rt,
        claiming: At,
        hasHyperRank: bt,
        skipPrice: et,
        confirmedSkipPrice: mt,
        onClaim: Ot,
        closePreview: rt,
        reopenPreview: ft
      } = tt;
      const {
        t: Kt,
        selectedLanguage: it
      } = (0, Gt.A)(), qt = (0, kp.usePurchasesAllowed)(), [ot, It] = (0, Lt.useState)(!1), [Qt, Yt] = (0, Lt.useState)(null), Bt = (0, Lt.useRef)(!1), Dt = (0, Lt.useRef)(!0), {
        tier: Mt
      } = ht;
      (0, Lt.useEffect)((() => (Dt.current = !0, () => {
        Dt.current = !1
      })), []), (0, Lt.useEffect)((() => {
        null === mt || Bt.current || (Bt.current = !0, It(!0), QT(Mt, mt).then((tt => {
          Dt.current ? (It(!1), Yt(tt)) : null !== tt && Ph.i.showMessage({
            translationKey: tt
          })
        })))
      }), [mt, Mt]);
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Rt && (0, Tt.jsx)(oT, {
            reward: pt
          }), "claimable" === Rt && (0, Tt.jsx)(kt.m, {
            loading: At,
            padDefaultFocus: !0,
            onClick: Ot,
            children: Kt("seasonPass:claimShort")
          }), (null !== et || ot) && (0, Tt.jsx)(kt.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: ot,
            padDefaultFocus: !0,
            onClick: () => {
              null !== et && (async tt => {
                rt();
                const ht = await IT(Kt, it.code, pt, Mt, tt);
                ft(ht ? tt : null)
              })(et)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Mt}:${et}`
            },
            children: (0, Tt.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Kt("seasonPass:skipToTier", {
                tier: Mt
              }), (0, Tt.jsx)("span", {
                children: "\xb7"
              }), (0, Tt.jsx)(im.b, {
                amount: null !== et && void 0 !== et ? et : mt
              })]
            })
          }), !bt && qt && (0, Tt.jsxs)(kt.s, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              rt(), MT("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === pt.kind ? pt.id : pt.kind
            },
            children: [(0, Tt.jsx)(cU.d, {}), " ", Kt("homePage:getHyperRank")]
          })]
        }), null !== Qt && (0, Tt.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Tt.jsx)(Ut.e, {
            name: "triangle-exclamation"
          }), " ", Kt(Qt)]
        })]
      })
    }
    let jT = null;

    function lT(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      XT((0, Tt.jsx)(WT, {
        reward: tt,
        rewardKey: pt,
        confirmedSkipPrice: ht
      }))
    }

    function XT(tt) {
      const pt = hp.NotificationProvider.showCustomPopup({
        body: tt
      });
      jT = pt, pt.getResult().finally((() => {
        jT === pt && (jT = null)
      }))
    }

    function sT() {
      var tt;
      null === (tt = jT) || void 0 === tt || tt.tearDownNotification()
    }
    const dT = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function WT(tt) {
      var pt;
      let {
        reward: ht,
        rewardKey: Rt,
        confirmedSkipPrice: At
      } = tt;
      const {
        t: et,
        selectedLanguage: kt
      } = (0, Gt.A)(), {
        userContext: mt
      } = (0, qt.d)(), Ot = (0, ob.e)("listen"), rt = "loaded" === Ot.status ? Ot.view : null, ft = (0, fk.x)(ht), Kt = (0, Lt.useMemo)((() => null === ft ? (0, fk.t)(ht) : null), [ht, ft]), {
        tier: it,
        track: ot
      } = Rt, It = null !== rt && it === rt.config.tierCount, Qt = null !== (pt = null === rt || void 0 === rt ? void 0 : rt.tileState(Rt)) && void 0 !== pt ? pt : null, Yt = (0, OT.d)((0, fk.o)(ht));
      return (0, Tt.jsxs)("div", {
        className: bt()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${ot}`, {
          SeasonPassRewardPreviewFinal: It
        }),
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Tt.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: et("seasonPass:previewTier", {
              tier: it
            })
          }), (0, Tt.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === ot ? (0, Tt.jsx)(cU.d, {}) : (0, Tt.jsx)(Ut.e, {
              name: "star"
            }), et("hyper" === ot ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), It && (0, Tt.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: et("seasonPass:finalReward")
          })]
        }), (0, Tt.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, fk.n)(ht, et, kt.code)
        }), (0, Tt.jsxs)("div", {
          className: bt()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Yt.src
          }),
          style: null !== Yt.src ? {
            "--previewGameArt": `url("${Yt.src}")`
          } : void 0,
          children: [null !== ft && (0, Tt.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Tt.jsx)(rT.d, {
              profileEffect: ft,
              name: mt.getPlayerName(),
              cosmetics: mt.getPlayerCosmetics()
            })
          }), null !== Kt && (0, Tt.jsx)(gT, {
            outfit: Kt
          }), null === ft && null === Kt && (0, Tt.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Tt.jsx)(GT.b, {
              reward: ht
            })
          })]
        }), null !== rt && null !== Qt && "empty" !== Qt && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsxs)("div", {
            className: bt()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Qt}`),
            children: [(0, Tt.jsx)(Ut.e, {
              name: dT[Qt]
            }), uT(et, rt, Rt, Qt)]
          }), (0, Tt.jsx)(CT, {
            reward: ht,
            rewardKey: Rt,
            tileState: Qt,
            claiming: "loaded" === Ot.status && Ot.claimingKeys.has((0, Jm.t)(Rt)),
            hasHyperRank: rt.state.hasHyperRank,
            skipPrice: (0, Jm.s)(rt) && ("free" === ot || rt.state.hasHyperRank) ? (0, kT.j)(rt.config, rt.state.xp, it) : null,
            confirmedSkipPrice: At,
            onClaim: () => {
              ob.c.claim(Rt)
            },
            closePreview: sT,
            reopenPreview: tt => {
              lT(ht, Rt, tt)
            }
          })]
        })]
      })
    }

    function uT(tt, pt, ht, Lt) {
      let {
        tier: Rt,
        track: At
      } = ht;
      const bt = "hyper" === At && !pt.state.hasHyperRank;
      switch (Lt) {
        case "claimed":
          return tt("seasonPass:claimed");
        case "claimable":
          return tt("seasonPass:previewClaimable");
        case "needsHyper":
          return tt("seasonPass:previewNeedsHyper");
        default:
          return (0, Jm.s)(pt) ? tt(bt ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Rt
          }) : tt("seasonPass:seasonOver")
      }
    }

    function PT(tt) {
      return void 0 !== tt && !((pt = tt).endsWith("_none") || pt === TT.f);
      var pt
    }

    function gT(tt) {
      let {
        outfit: pt
      } = tt;
      const {
        userContext: ht
      } = (0, qt.d)(), Rt = (0, Lt.useRef)(null), {
        previewEmote: At,
        playEmote: bt
      } = (0, fT.e)(), Ut = pt.emote;
      return (0, Tt.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Tt.jsx)(Lt.Suspense, {
          fallback: (0, Tt.jsx)(Ct.b, {}),
          children: (0, Tt.jsx)(Qk.d, {
            ref: Rt,
            framing: "showcase",
            forcedCosmetics: pt.cosmetics,
            turntableFromYaw: PT(pt.cosmetics.cape) || PT(pt.cosmetics.back) ? mT.e.showcase.yaw : null,
            ak: At.id,
            emotePlaySeq: At.seq,
            onReady: () => {
              var tt, pt;
              null === (tt = Rt.current) || void 0 === tt || tt.resetCamera(), null === (pt = Rt.current) || void 0 === pt || pt.setAllCosmetics(ht.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Ut && bt(Ut)
            }
          })
        })
      })
    }

    function FT(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Rt
      } = (0, Gt.A)(), {
        config: At,
        state: bt
      } = pt, Ut = At.tierCount, et = (0, Jm.s)(pt) ? (0, kT.j)(At, bt.xp, Ut) : null, [mt, Ot] = (0, Lt.useState)(null), rt = (0, Lt.useRef)(!0);
      if ((0, Lt.useEffect)((() => (rt.current = !0, () => {
          rt.current = !1
        })), []), null === et && null === mt) return null;
      return (0, Tt.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Tt.jsx)(Xm.d, {
          tooltipInner: (0, Tt.jsx)("div", {
            className: "CircleInfoTooltip",
            children: ht(bt.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Tt.jsx)(kt.m, {
            loading: null !== mt,
            onClick: () => {
              null !== et && null === mt && (async tt => {
                const pt = (0, kT.g)(At, {
                  tier: Ut,
                  track: bt.hasHyperRank ? "hyper" : "free"
                });
                if (!await IT(ht, Rt.code, pt, Ut, tt)) return;
                Ot(tt);
                const Lt = await QT(Ut, tt);
                rt.current && Ot(null), null !== Lt && Ph.i.showMessage({
                  translationKey: Lt
                })
              })(et)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ut}:${et}`
            },
            children: (0, Tt.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [ht("seasonPass:unlockAll"), (0, Tt.jsx)("span", {
                children: "\xb7"
              }), (0, Tt.jsx)(im.b, {
                amount: null !== et && void 0 !== et ? et : mt
              })]
            })
          })
        })
      })
    }
    var nT = ht(37541),
      vT = ht(37544);

    function ZT(tt) {
      var pt, ht;
      let {
        view: Rt,
        claimingKeys: At,
        hyperWaitingCount: Ut,
        onClaim: et
      } = tt;
      const {
        t: kt
      } = (0, Gt.A)(), mt = (0, Lt.useRef)(null), Ot = (0, Lt.useRef)(null);
      (0, ik.c)(Ot);
      const {
        config: rt,
        tier: ft,
        xpIntoTier: Kt,
        xpForNextTier: it,
        state: ot
      } = Rt, It = (0, qt.d)().userContext.getOwnedCosmeticPacks(), Qt = (0, Jm.s)(Rt), Yt = BT(ot.hasHyperRank, Qt), Bt = (0, Lt.useRef)(!1);
      (0, Lt.useLayoutEffect)((() => {
        Rt.placeholder || (Bt.current = !1)
      }), [Rt.placeholder]);
      const Dt = null !== (pt = null === (ht = Rt.claimable[0]) || void 0 === ht ? void 0 : ht.tier) && void 0 !== pt ? pt : Math.min(ft + 1, rt.tierCount),
        [Mt, Ct] = (0, Lt.useState)(yT),
        jt = (0, Lt.useRef)(!1),
        lt = (0, Lt.useRef)(null);
      (0, Lt.useLayoutEffect)((() => {
        const tt = mt.current;
        if (!Bt.current) {
          const pt = tt.querySelector(`[data-tier="${Dt}"]`).getBoundingClientRect(),
            ht = tt.getBoundingClientRect();
          tt.scrollLeft += pt.left - ht.left - .3 * tt.clientWidth, tt.scrollTop += pt.top - ht.top - .3 * tt.clientHeight, lt.current = {
            left: tt.scrollLeft,
            top: tt.scrollTop
          }
        }
        if (jt.current) return;
        const pt = function(tt) {
          const pt = tt.getBoundingClientRect();
          let ht = 1 / 0,
            Lt = -1 / 0;
          for (const Rt of tt.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const tt = Rt.getBoundingClientRect();
            if (tt.right > pt.left && tt.left < pt.right && tt.bottom > pt.top && tt.top < pt.bottom) {
              const tt = Number(Rt.getAttribute("data-tier"));
              ht = Math.min(ht, tt - 1), Lt = Math.max(Lt, tt + 1)
            }
          }
          return {
            from: ht,
            to: Lt
          }
        }(tt);
        Ct((tt => pt.from >= tt.from && pt.to <= tt.to ? tt : {
          from: Math.min(tt.from, pt.from),
          to: Math.max(tt.to, pt.to)
        }))
      }), [Dt, Rt.placeholder]);
      const Xt = rt.tierCount;
      (0, vT.c)((() => {
        let tt, pt = Math.ceil(Xt / wT),
          ht = 0;
        return function Lt() {
          if (pt--, pt <= 0) return jt.current = !0, void Ct(NT);
          Ct((tt => Number.isFinite(tt.from) ? {
            from: tt.from - wT,
            to: tt.to + wT
          } : NT)), ht = requestAnimationFrame((() => {
            tt = setTimeout(Lt, 0)
          }))
        }(), () => {
          cancelAnimationFrame(ht), clearTimeout(tt)
        }
      }), [Xt]), (0, Lt.useEffect)((() => {
        const tt = mt.current;

        function pt(pt) {
          Bt.current = !0, Math.abs(pt.deltaY) <= Math.abs(pt.deltaX) || tt.scrollWidth <= tt.clientWidth || (pt.preventDefault(), tt.scrollLeft += pt.deltaY)
        }
        return tt.addEventListener("wheel", pt, {
          passive: !1
        }), () => {
          tt.removeEventListener("wheel", pt)
        }
      }), []);
      const st = it > 0 ? Kt / it : 1;
      return (0, Tt.jsxs)("div", {
        className: bt()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !ot.hasHyperRank
        }),
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Tt.jsxs)("div", {
            className: bt()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !ot.hasHyperRank || Yt
            }),
            ref: Ot,
            children: [(0, Tt.jsx)(eT.c, {
              track: "hyper",
              name: kt("seasonPass:hyperTrack"),
              locked: !ot.hasHyperRank
            }), (0, Tt.jsx)(DT, {
              waitingCount: Ut,
              hasHyperRank: ot.hasHyperRank,
              accruing: Qt
            })]
          }), (0, Tt.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Tt.jsx)(eT.c, {
              track: "free",
              name: kt("seasonPass:freeTrack")
            })
          })]
        }), (0, Tt.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: mt,
          onPointerDown: () => {
            Bt.current = !0
          },
          onScroll: tt => {
            const pt = lt.current,
              {
                scrollLeft: ht,
                scrollTop: Lt
              } = tt.currentTarget;
            jt.current || (null === pt || void 0 === pt ? void 0 : pt.left) === ht && pt.top === Lt || (jt.current = !0, Ct(NT))
          },
          children: (0, Tt.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [rt.tiers.map((tt => {
              const pt = tt.tier,
                ht = function(tt, pt, ht) {
                  if (tt <= pt) return "reached";
                  return ht && tt === pt + 1 ? "earning" : "locked"
                }(pt, ft, Qt),
                Lt = "earning" === ht,
                bt = pt === rt.tierCount;
              return (0, Tt.jsx)(xT, {
                tierRewards: tt,
                final: bt,
                drawTiles: bt || pt >= Mt.from && pt <= Mt.to,
                nodeState: ht,
                progress: Lt ? st : 0,
                freeState: Rt.tileState({
                  tier: pt,
                  track: "free"
                }),
                hyperState: Rt.tileState({
                  tier: pt,
                  track: "hyper"
                }),
                freeClaiming: At.has((0, Jm.t)({
                  tier: pt,
                  track: "free"
                })),
                hyperClaiming: At.has((0, Jm.t)({
                  tier: pt,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, fk.g)(rt, {
                  tier: pt,
                  track: "free"
                }, It),
                hyperOwnedSuperGems: (0, fk.g)(rt, {
                  tier: pt,
                  track: "hyper"
                }, It),
                hasHyperRank: ot.hasHyperRank,
                onClaim: et
              }, pt)
            })), !Rt.placeholder && (0, Tt.jsx)(FT, {
              view: Rt
            })]
          })
        })]
      })
    }
    const yT = {
        from: 1 / 0,
        to: -1 / 0
      },
      NT = {
        from: -1 / 0,
        to: 1 / 0
      },
      wT = 3;
    const xT = (0, Lt.memo)((function(tt) {
      let {
        tierRewards: pt,
        final: ht,
        drawTiles: Lt,
        nodeState: Rt,
        progress: At,
        freeState: Ut,
        hyperState: Gt,
        freeClaiming: et,
        hyperClaiming: kt,
        freeOwnedSuperGems: mt,
        hyperOwnedSuperGems: Ot,
        hasHyperRank: rt,
        onClaim: ft
      } = tt;
      const {
        tier: Kt
      } = pt;
      return (0, Tt.jsxs)("div", {
        className: bt()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: ht
        }),
        "data-tier": Kt,
        children: [(0, Tt.jsx)(VT, {
          tier: Kt,
          track: "hyper",
          reward: Lt ? pt.hyper : null,
          tileState: Gt,
          claiming: kt,
          ownedSuperGems: Ot,
          hyperMark: HT(rt, Gt),
          final: ht,
          onClaim: ft
        }), (0, Tt.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Tt.jsx)("span", {
            className: bt()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Rt
            }),
            children: "earning" === Rt && (0, Tt.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * At + "%"
              }
            })
          }), (0, Tt.jsx)("span", {
            className: bt()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Rt
            })
          }), (0, Tt.jsx)(nT.e, {
            tier: Kt,
            state: Rt,
            progress: At
          })]
        }), (0, Tt.jsx)(VT, {
          tier: Kt,
          track: "free",
          reward: Lt ? pt.free : null,
          tileState: Ut,
          claiming: et,
          ownedSuperGems: mt,
          hyperMark: null,
          final: ht,
          onClaim: ft
        })]
      })
    }));

    function HT(tt, pt) {
      return tt ? null : "claimed" === pt ? "bolt" : "padlock"
    }

    function VT(tt) {
      let {
        tier: pt,
        track: ht,
        reward: Lt,
        tileState: Rt,
        claiming: At,
        ownedSuperGems: bt,
        hyperMark: Ut,
        final: et,
        onClaim: kt
      } = tt;
      const {
        t: mt
      } = (0, Gt.A)();
      return Lt ? (0, Tt.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${ht}`,
        children: (0, Tt.jsx)(GT.c, {
          reward: Lt,
          tileState: Rt,
          track: ht,
          size: "large",
          onClaim: () => {
            kt({
              tier: pt,
              track: ht
            })
          },
          claiming: At,
          hyperMark: Ut,
          ownedSuperGems: bt,
          onPreview: () => {
            lT(Lt, {
              tier: pt,
              track: ht
            })
          },
          children: et && (0, Tt.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: mt("seasonPass:finalReward")
          })
        })
      }) : (0, Tt.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${ht}`
      })
    }
    var cT = ht(6598),
      zT = ht(4536);

    function aT(tt, pt) {
      return null === tt ? {
        name: pt("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : ET(tt)
    }

    function ET(tt) {
      var pt;
      return {
        name: null !== (pt = We.c[tt].displayName) && void 0 !== pt ? pt : tt,
        previewUrl: (0, zT.e)(tt)
      }
    }

    function ST(tt) {
      let {
        className: pt,
        onBeforeOpen: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return (0, kp.usePurchasesAllowed)() ? (0, Tt.jsxs)(kt.m, {
        className: pt,
        onClick: () => {
          null === ht || void 0 === ht || ht(), (0, Fp.s)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Tt.jsx)(Ut.e, {
          name: "gift"
        }), " ", Lt("store:sendGift")]
      }) : null
    }

    function JT(tt, pt, ht) {
      let Lt = null;
      return null !== ht && (Lt = ht.unlocked[pt] ? 0 : tt.superGems - ht.superGems), {
        pack: tt.pack,
        earnedBy: (0, Tt.jsx)(im.b, {
          amount: tt.superGems
        }),
        toGo: Lt
      }
    }

    function tO(tt, pt) {
      XT((0, Tt.jsx)(pO, {
        prize: tt,
        accruing: pt
      }))
    }

    function pO(tt) {
      let {
        prize: {
          pack: pt,
          earnedBy: ht,
          toGo: Rt,
          topPlaces: At
        },
        accruing: et
      } = tt;
      const {
        t: kt
      } = (0, Gt.A)(), mt = aT(pt, kt), Ot = (0, Lt.useMemo)((() => null === pt ? null : (0, fk.j)(pt)), [pt]), rt = function(tt, pt, ht) {
        if (null === pt) return null;
        if (0 === pt) return tt("seasonPass:giftingUnlocked");
        return ht ? tt("seasonPass:giftingPreviewLocked", {
          superGems: pt.toLocaleString()
        }) : tt("seasonPass:seasonOver")
      }(kt, Rt, et);
      return (0, Tt.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Tt.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: ht
          }), (0, Tt.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Tt.jsx)(Ut.e, {
              name: "gift"
            }), kt("seasonPass:giftingTab")]
          })]
        }), (0, Tt.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: mt.name
        }), (0, Tt.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Ot && (0, Tt.jsx)(gT, {
            outfit: Ot
          }), null === Ot && (0, Tt.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Tt.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== mt.previewUrl && (0, Tt.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: mt.previewUrl,
                alt: "",
                draggable: !1
              }), null === mt.previewUrl && (0, Tt.jsx)(Ut.e, {
                name: "crown"
              })]
            })
          })]
        }), null === pt && (0, Tt.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: kt("seasonPass:giftingUltraCharacterText")
        }), null !== pt && void 0 !== At && (0, Tt.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Tt.jsx)(Bk.c, {
            tier: We.c[pt].tier
          }), kt("seasonPass:giftingTopPrizeText", {
            places: At
          })]
        }), null !== rt && (0, Tt.jsxs)("div", {
          className: bt()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Rt
          }),
          children: [(0, Tt.jsx)(Ut.e, {
            name: 0 === Rt ? "check" : "lock"
          }), rt]
        }), 0 !== Rt && et && (0, Tt.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Tt.jsx)(ST, {
            onBeforeOpen: sT
          })
        })]
      })
    }

    function hO(tt) {
      let {
        config: pt,
        own: ht,
        accruing: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = (0, kp.usePurchasesAllowed)(), bt = (0, YT.g)(Lt && At);
      return (0, Tt.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Tt.jsxs)("div", {
          children: [(0, Tt.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Tt.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Rt("seasonPass:giftingExplainerTitle")
            }), (0, Tt.jsx)(Xm.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Tt.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Tt.jsx)("li", {
                  children: Rt("seasonPass:giftingUltraCharacterText")
                }), (0, Tt.jsx)("li", {
                  children: Rt("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Tt.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Rt("seasonPass:giftingExplainerText")
          })]
        }), (0, Tt.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [pt.tiers.map(((tt, pt) => (0, Tt.jsx)(LO, {
            prize: JT(tt, pt, ht),
            accruing: Lt
          }, tt.pack))), (0, Tt.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), pt.topPacks.map(((tt, pt) => {
            let {
              pack: At,
              places: bt
            } = tt;
            return (0, Tt.jsx)(LO, {
              prize: {
                pack: At,
                earnedBy: Rt("seasonPass:giftingTopPlaces", {
                  places: bt
                }),
                toGo: null !== ht && void 0 !== ht && ht.topPacksOwned[pt] ? 0 : null,
                topPlaces: bt
              },
              accruing: Lt
            }, At)
          })), (0, Tt.jsx)(LO, {
            prize: {
              pack: null,
              earnedBy: Rt("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Lt
          })]
        }), Lt && (0, Tt.jsx)(ST, {
          className: "SeasonGiftingExplainerCta"
        }), bt && (0, Tt.jsx)(YT.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function LO(tt) {
      let {
        prize: pt,
        accruing: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)(), Rt = aT(pt.pack, Lt);
      return (0, Tt.jsxs)("button", {
        type: "button",
        className: bt()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === pt.pack
        }),
        onClick: () => {
          tO(pt, ht)
        },
        children: [(0, Tt.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Rt.previewUrl && (0, Tt.jsx)("img", {
            src: Rt.previewUrl,
            alt: "",
            draggable: !1
          }), null === Rt.previewUrl && (0, Tt.jsx)(Ut.e, {
            name: "crown"
          })]
        }), (0, Tt.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Rt.name
        }), (0, Tt.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: pt.earnedBy
        })]
      })
    }
    var RO = ht(6601),
      AO = ht(4662),
      bO = ht(4466);

    function UO(tt) {
      let {
        leaderboard: pt,
        config: ht,
        accruing: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = (0, cT.f)(pt), et = (0, zT.e)((0, RO.g)(ht).pack), {
        userContext: kt
      } = (0, qt.d)(), mt = (0, RO.k)(ht.tiers, pt.own.superGems, kt.playerHasRank("developer"), !0 === pt.totalsForAll) ? pt.own.superGems : null, Ot = ht.tiers.length;
      return (0, Tt.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Tt.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Rt("seasonPass:giftingLeaderboard")
        }), 0 === pt.entries.length && (0, Tt.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Rt("seasonPass:giftingEmpty")
        }), pt.entries.length > 0 && (0, Tt.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: pt.entries.map((tt => (0, Tt.jsxs)("li", {
            className: bt()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: tt.isOwn,
              SeasonGiftingRowTop: null !== tt.topPlace
            }),
            children: [(0, Tt.jsx)("span", {
              className: "SeasonGiftingRank",
              children: tt.rank
            }), (0, Tt.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, Tt.jsx)(bO.d, {
                playerSocialPreview: {
                  ...tt.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), !0 === pt.totalsForAll && (0, Tt.jsx)(eO, {
              topPlace: tt.topPlace,
              config: ht,
              accruing: Lt
            }), !0 !== pt.totalsForAll && (0, Tt.jsxs)(Tt.Fragment, {
              children: [1 === tt.topPlace && (0, Tt.jsx)("span", {
                className: "SeasonGiftingRowCrown",
                title: Rt("seasonPass:giftingWinsCharacter"),
                "aria-label": Rt("seasonPass:giftingWinsCharacter"),
                role: "img",
                children: (0, Tt.jsx)(Ut.e, {
                  name: "crown"
                })
              }), null !== tt.topPlace && null !== et && (0, Tt.jsx)("img", {
                className: "SeasonGiftingRowCape",
                src: et,
                alt: Rt("seasonPass:giftingWinsCape"),
                title: Rt("seasonPass:giftingWinsCape"),
                draggable: !1
              })]
            }), (0, Tt.jsx)(kO, {
              superGems: tt.superGems,
              lastTier: Ot
            })]
          }, tt.player.name)))
        }), null !== At && (0, Tt.jsxs)("div", {
          className: bt()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === pt.totalsForAll
          }),
          children: ["number" === typeof At && (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)("span", {
              className: "SeasonGiftingRank",
              children: At.toLocaleString()
            }), (0, Tt.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Rt("seasonPass:giftingYou")
            })]
          }), "unnumbered" === At && (0, Tt.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Rt("seasonPass:giftingYou")
          }), "unranked" === At && (0, Tt.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Rt("seasonPass:giftingNotRanked", {
              places: AO.h.toLocaleString()
            })
          }), (0, Tt.jsx)(kO, {
            superGems: mt,
            lastTier: Ot
          })]
        })]
      })
    }
    const GO = {
      seasonGifting1GiftBot: "robot"
    };

    function eO(tt) {
      let {
        topPlace: pt,
        config: ht,
        accruing: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), At = (0, qt.d)().userContext.getOwnedCosmeticPacks();
      if (null === pt) return null;
      const et = [];
      1 === pt && et.push({
        key: "ultra",
        name: Rt("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Rt("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const kt = [...ht.topPacks].sort(((tt, pt) => tt.places - pt.places));
      for (const {
          pack: bt,
          places: Ut
        }
        of kt)
        if (pt <= Ut) {
          var mt;
          const tt = ET(bt);
          et.push({
            key: bt,
            name: tt.name,
            previewUrl: tt.previewUrl,
            icon: null !== (mt = GO[bt]) && void 0 !== mt ? mt : null,
            prize: {
              pack: bt,
              earnedBy: Rt("seasonPass:giftingTopPlaces", {
                places: Ut
              }),
              toGo: At.includes(bt) ? 0 : null,
              topPlaces: Ut
            }
          })
        } return (0, Tt.jsx)(Tt.Fragment, {
        children: et.map((tt => {
          let {
            key: pt,
            name: ht,
            previewUrl: Rt,
            icon: At,
            prize: Gt
          } = tt;
          return (0, Tt.jsxs)("button", {
            type: "button",
            className: bt()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === At
            }),
            title: ht,
            "aria-label": ht,
            onClick: () => {
              tO(Gt, Lt)
            },
            children: [null !== At && (0, Tt.jsx)(Ut.e, {
              name: At
            }), null === At && null !== Rt && (0, Tt.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Rt,
              alt: "",
              draggable: !1
            })]
          }, pt)
        }))
      })
    }

    function kO(tt) {
      let {
        superGems: pt,
        lastTier: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return null === pt ? (0, Tt.jsx)(Xm.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Lt("seasonPass:giftingTotalsHidden", {
          tier: ht
        })
      }) : (0, Tt.jsx)(im.b, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: pt
      })
    }

    function mO(tt) {
      var pt, ht;
      let {
        config: Rt,
        own: At,
        accruing: et
      } = tt;
      const {
        t: kt
      } = (0, Gt.A)(), mt = null !== (pt = null === At || void 0 === At ? void 0 : At.superGems) && void 0 !== pt ? pt : 0, Ot = null !== (ht = null === At || void 0 === At ? void 0 : At.unlocked) && void 0 !== ht ? ht : [], rt = Rt.tiers[Rt.tiers.length - 1], ft = null !== At && Ot.every(Boolean), Kt = Math.min((0, RO.c)(Rt.tiers, mt), Rt.tiers.length - 1);
      return (0, Tt.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Tt.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: kt("seasonPass:giftingYourGifts")
          }), ft && et && (0, Tt.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: kt("seasonPass:giftingAllUnlocked")
          }), !et && (0, Tt.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: kt("seasonPass:seasonOver")
          })]
        }), null !== At && (0, Tt.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": kt("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": rt.superGems,
          "aria-valuenow": Math.min(mt, rt.superGems),
          "aria-valuetext": kt("seasonPass:giftingTotalA11y", {
            superGems: mt.toLocaleString()
          })
        }), (0, Tt.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Rt.tiers.map(((tt, pt) => {
            const ht = ET(tt.pack),
              Gt = (0, cT.c)(Rt.tiers, pt, mt);
            return (0, Tt.jsxs)(Lt.Fragment, {
              children: [(0, Tt.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Tt.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Gt + "%"
                  }
                }), null !== At && pt === Kt && (0, Tt.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Gt
                  },
                  children: (0, Tt.jsx)(im.b, {
                    amount: mt
                  })
                })]
              }), (0, Tt.jsxs)("button", {
                type: "button",
                className: bt()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Ot[pt]
                }),
                onClick: () => {
                  tO(JT(tt, pt, At), et)
                },
                children: [(0, Tt.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Tt.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: kt("seasonPass:previewTier", {
                      tier: pt + 1
                    })
                  }), null !== ht.previewUrl && (0, Tt.jsx)("img", {
                    src: ht.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Ot[pt] && (0, Tt.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: kt("seasonPass:giftingUnlocked"),
                    children: (0, Tt.jsx)(Ut.e, {
                      name: "check"
                    })
                  })]
                }), (0, Tt.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: ht.name
                }), (0, Tt.jsx)(im.b, {
                  className: "SeasonGiftingRoadAmount",
                  amount: tt.superGems
                })]
              })]
            }, tt.pack)
          }))
        })]
      })
    }

    function TO(tt) {
      let {
        message: pt,
        onRetry: ht
      } = tt;
      const {
        t: Lt
      } = (0, Gt.A)();
      return (0, Tt.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Tt.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: pt
        }), (0, Tt.jsx)(kt.e, {
          className: "SeasonPassScreenRetry",
          onClick: ht,
          children: Lt("seasonPass:retry")
        })]
      })
    }
    var OO = ht(6610);

    function rO(tt) {
      let {
        seasonId: pt,
        config: ht,
        accruing: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Gt.A)(), {
        state: At,
        retry: bt
      } = (0, OO.d)(pt, !0), Ut = (0, qt.d)().userContext.getOwnedCosmeticPacks(), et = "loaded" === At.status ? {
        superGems: At.leaderboard.own.superGems,
        unlocked: (0, cT.g)(ht.tiers, At.leaderboard.own.superGems, Ut),
        topPacksOwned: ht.topPacks.map((tt => {
          let {
            pack: pt
          } = tt;
          return Ut.includes(pt)
        }))
      } : null;
      return (0, Tt.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Tt.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === At.status && (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)(mO, {
              config: ht,
              own: null,
              accruing: Lt
            }), (0, Tt.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Tt.jsx)(Ct.b, {})
            })]
          }), "error" === At.status && (0, Tt.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Tt.jsx)(TO, {
              message: Rt("seasonPass:errorLoadGifting"),
              onRetry: bt
            })
          }), "loaded" === At.status && null !== et && (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)(mO, {
              config: ht,
              own: et,
              accruing: Lt
            }), (0, Tt.jsx)(UO, {
              leaderboard: At.leaderboard,
              config: ht,
              accruing: Lt
            })]
          })]
        }), (0, Tt.jsx)(hO, {
          config: ht,
          own: et,
          accruing: Lt
        })]
      })
    }

    function fO(tt) {
      let {
        show: pt
      } = tt;
      return pt ? (0, Tt.jsx)(KO, {}) : null
    }

    function KO() {
      const {
        t: tt
      } = (0, Gt.A)(), pt = (0, ob.e)();
      (0, Lt.useEffect)((() => sT), []);
      const [ht, Rt] = (0, Sm.f)((tt => {
        (0, Hp.reportAnalyticsClick)({
          id: "season_pass.open",
          value: tt
        })
      })), {
        userContext: At
      } = (0, qt.d)(), bt = "loaded" === pt.status ? pt.view : "noSeason" === pt.status ? null : function(tt) {
        var pt;
        let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Lt = (0, Ck.w)(ht),
          Rt = (0, tT.l)(Lt);
        if (null === Rt) return null;
        if ((null === (pt = pT) || void 0 === pt ? void 0 : pt.config) !== Rt || pT.state.hasHyperRank !== tt || hT !== (0, Ck.h)()) {
          hT = (0, Ck.h)();
          const pt = {
            seasonId: Rt.seasonId,
            seasonNumber: Rt.seasonNumber,
            xp: 0,
            endsInMs: Rt.endsAtMs - Lt,
            claimEndsInMs: Rt.endsAtMs + Rt.claimGraceMs - Lt,
            hasHyperRank: tt,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          pT = {
            ...(0, Jm.g)(Rt, pt, ht),
            claimable: [],
            placeholder: !0
          }
        }
        return pT
      }(At.getPlayerRanks().includes("hyper"));
      return (0, Tt.jsxs)("div", {
        className: "SeasonPassScreen",
        children: [null === bt && "loading" === pt.status && (0, Tt.jsx)(Ct.b, {}), null === bt && "error" === pt.status && (0, Tt.jsx)(iO, {}), "noSeason" === pt.status && (0, Tt.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Tt.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, fk.c)(tt)
          })
        }), null !== bt && (0, Tt.jsx)(oO, {
          view: bt,
          claimingKeys: "loaded" === pt.status ? pt.claimingKeys : qO,
          loadFailed: "error" === pt.status,
          tab: ht,
          onTabChange: Rt
        })]
      })
    }

    function iO() {
      const {
        t: tt
      } = (0, Gt.A)();
      return (0, Tt.jsx)(TO, {
        message: tt("seasonPass:errorLoad"),
        onRetry: () => {
          ob.c.retry()
        }
      })
    }
    const qO = new Set;

    function oO(tt) {
      let {
        view: pt,
        claimingKeys: ht,
        loadFailed: Lt,
        tab: Rt,
        onTabChange: At
      } = tt;
      const Ut = pt.config.gifting,
        Gt = null !== Ut && "gifting" === Rt,
        et = pt.config.tiers.filter((tt => "needsHyper" === pt.tileState({
          tier: tt.tier,
          track: "hyper"
        }))).length,
        kt = ht.size > 0;
      return (0, Tt.jsxs)("div", {
        className: bt()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Gt,
          SeasonPassScreenPlaceholder: pt.placeholder
        }),
        children: [(0, Tt.jsx)(UT, {
          view: pt,
          claiming: kt,
          tabs: null !== Ut ? {
            value: Rt,
            onChange: At
          } : null
        }), Gt && (0, Tt.jsx)(rO, {
          seasonId: pt.state.seasonId,
          config: Ut,
          accruing: (0, Jm.s)(pt)
        }, pt.state.seasonId), !Gt && Lt && (0, Tt.jsx)(iO, {}), !Gt && !Lt && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)(ZT, {
            view: pt,
            claimingKeys: ht,
            hyperWaitingCount: et,
            onClaim: IO
          }), (0, Tt.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, Tt.jsx)(bT, {
              count: pt.claimable.length,
              claiming: kt
            }), (0, Tt.jsx)(DT, {
              waitingCount: et,
              hasHyperRank: pt.state.hasHyperRank,
              accruing: (0, Jm.s)(pt)
            })]
          })]
        })]
      })
    }

    function IO(tt) {
      ob.c.claim(tt).catch((tt => {
        console.error("Failed to claim season pass reward", tt)
      }))
    }
    var QO = ht(3836),
      YO = ht(37549),
      BO = ht(5389),
      DO = ht(37552);
    const MO = (0, ht(4142).e)() ? {
        Label: (0, Lt.lazy)((() => Promise.all([ht.e(287), ht.e(350), ht.e(286), ht.e(297), ht.e(351), ht.e(349)]).then((() => ht(45718))).then((tt => ({
          default: tt.AchievementsTabLabel
        }))))),
        Shown: (0, Lt.lazy)((() => Promise.all([ht.e(287), ht.e(350), ht.e(286), ht.e(297), ht.e(351), ht.e(349)]).then((() => ht(45718))).then((tt => ({
          default: tt.AchievementsTabShown
        }))))),
        Body: (0, Lt.lazy)((() => Promise.all([ht.e(287), ht.e(350), ht.e(286), ht.e(297), ht.e(351), ht.e(349)]).then((() => ht(45718)))))
      } : null,
      CO = tt => {
        let {
          action: pt,
          padAction: ht
        } = tt;
        const {
          isTouchScreen: Lt
        } = (0, lt.l)(["isTouchScreen"]), Rt = (0, MR.v)();
        return Lt && !Rt ? null : (0, Tt.jsx)(iR.e, {
          className: "EverythingMenuTabKey",
          noaAction: pt,
          padHidesKey: !0,
          padMenuShortcut: ht
        })
      },
      jO = (0, Lt.memo)((function() {
        const {
          t: tt
        } = (0, Gt.A)(), {
          gameState: pt,
          openEverythingMenuName: ht,
          crosshairGameView: At,
          everythingMenuOverLoadingScreen: Ut
        } = (0, lt.l)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: et
        } = (0, qt.d)(), mt = (0, ob.f)(), Ot = (0, kp.usePurchasesAllowed)(), rt = (0, Fp.O)(), {
          view: ft
        } = (0, Wh.v)(), Kt = "dot" === rt || null === rt && "ready" === (null === ft || void 0 === ft ? void 0 : ft.kind), it = (tt, pt) => (0, Tt.jsx)(CO, {
          action: tt,
          padAction: pt
        }), [ot, It] = (0, Lt.useState)(null), [Yt, Bt] = (0, Lt.useState)(null), Dt = (0, Lt.useRef)(null), Mt = (0, Lt.useRef)(null);
        (0, Lt.useEffect)((() => {
          var tt;
          const pt = null === (tt = Mt.current) || void 0 === tt ? void 0 : tt.querySelector(".EverythingMenuTabActive");
          null === pt || void 0 === pt || pt.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [ht]);
        const Ct = {
            ..."inGame" === pt ? {} : (0, kt._)({
              focusOnClick: !1
            }),
            ...Mb.h
          },
          jt = tt => {
            const pt = (0, Cb.g)((pt => {
              (0, kt.Z)(pt.currentTarget), lt.b.set({
                openEverythingMenuName: tt
              })
            }), "pointerup");
            return {
              ...Ct,
              onPointerDown: tt => {
                Ct.onPointerDown(tt), pt.onPointerDown(tt)
              },
              onPointerUp: tt => {
                Ct.onPointerUp(tt), pt.onPointerUp(tt)
              },
              onClick: pt.onClick
            }
          },
          Xt = MO && (0, Tt.jsx)("div", {
            ...jt(th.B),
            "data-pad-tab": !0,
            "data-pad-selected": ht === th.B ? "true" : void 0,
            className: bt()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: ht === th.B
            }),
            children: (0, Tt.jsx)(Lt.Suspense, {
              fallback: null,
              children: (0, Tt.jsx)(MO.Label, {})
            })
          }),
          st = null !== ht;
        (0, Lt.useEffect)((() => {
          ht === th.q.CUSTOMISATION ? (0, Hp.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, QO.g)()
          }) : null === ht && lt.b.get("everythingMenuOverLoadingScreen") && lt.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [ht]);
        const dt = ht !== th.q.COSMETIC_SHOP && !At,
          ut = ht === th.q.SHOP;
        async function Pt() {
          await async function() {
            if (!ot) return;
            await ot(), It(null)
          }(), lt.b.set({
            openEverythingMenuName: null
          })
        }
        const gt = (0, Lt.useRef)(null),
          Ft = (0, Lt.useCallback)((() => null !== gt.current && (0, Cm.g)(gt.current)), []);

        function nt() {
          Ft() || Pt()
        }(0, Lt.useEffect)((() => (0, Ce.G)(Ft)), [Ft]);
        const vt = (0, Lt.useMemo)((() => "inGame" === pt ? {
            text: tt("settingsMenu:exitGame"),
            onClick: () => {
              (0, Mm.d)()
            }
          } : (0, Wt.isDiscordClient)() ? {
            text: tt("settingsMenu:exitGame"),
            onClick: () => {
              Jp.bloxdSdkManager.discordActivity().then((tt => {
                tt.exit("User exited the game")
              }))
            }
          } : null), [pt, tt]),
          Zt = st && !At,
          yt = "inGame" !== pt,
          Nt = Zt && yt,
          wt = yt || ht === th.B;
        (0, Lt.useLayoutEffect)((() => {
          if (Nt) return lt.b.set({
            menuCoversPage: !0
          }), () => {
            lt.b.set({
              menuCoversPage: !1
            })
          }
        }), [Nt]);
        const xt = (0, Lt.useRef)(null),
          Ht = Zt && !(0, Ce.i)(ht) && "inGame" === pt;
        (0, YO.e)(xt, Ht, ".EverythingMenuBackButton", "leave"), (0, YO.e)(xt, Ht, ".EverythingMenuBody", "menu");
        const Vt = (0, Tt.jsx)("div", {
          className: bt()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Yt
          }),
          onClick: nt,
          children: (0, Tt.jsx)(kt.k, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Tt.jsx)(jb.c, {
          showing: st,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: ut,
          doGameplayStartStopOnShow: "inGame" === pt,
          children: (0, Tt.jsx)(Xb.d, {
            className: bt()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Ut
            }),
            show: Zt,
            children: (0, Tt.jsx)(lb.b, {
              close: nt,
              togglePointerLock: !1,
              closeClassnameList: null !== Yt ? Ue : void 0,
              closeOnPressBackground: ee,
              children: (0, Tt.jsxs)("div", {
                className: "EverythingMenu",
                ref: xt,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": wt ? "1" : "0.85"
                },
                children: [!(0, Ce.i)(ht) && (0, Tt.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Tt.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [vt && (0, Tt.jsx)(kt.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: vt.onClick,
                      children: vt.text
                    }), (0, Tt.jsx)(am.h, {}), st && Ot && (0, Tt.jsx)("div", {
                      ...Ct,
                      className: "EverythingMenuWallet",
                      title: tt("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Fp.s)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Tt.jsx)(Dm.h, {})
                    })]
                  }), (0, Tt.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Mt,
                    "data-pad-tabs": "1",
                    children: [(0, Tt.jsxs)("div", {
                      ...jt(th.q.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": ht === th.q.SETTINGS ? "true" : void 0,
                      className: bt()("EverythingMenuTab", {
                        EverythingMenuTabActive: ht === th.q.SETTINGS
                      }),
                      children: [tt("general:settings"), it("OpenSettings", "pause")]
                    }), (0, Tt.jsxs)("div", {
                      ...jt(th.q.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": ht === th.q.CUSTOMISATION ? "true" : void 0,
                      className: bt()("EverythingMenuTab", {
                        EverythingMenuTabActive: ht === th.q.CUSTOMISATION
                      }),
                      children: [tt("general:player"), it("OpenCharacterCustomization")]
                    }), Qt.featureFlags.useSocialFeatures && (0, Tt.jsxs)("div", {
                      ...jt(th.q.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": ht === th.q.SOCIAL ? "true" : void 0,
                      className: bt()("EverythingMenuTab", {
                        EverythingMenuTabActive: ht === th.q.SOCIAL
                      }),
                      ...(0, Hp.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, ht === th.q.SOCIAL),
                      children: [tt("socialBar:social"), (0, Tt.jsx)(Em.c, {})]
                    }), mt && (0, Tt.jsx)("div", {
                      ...jt(th.q.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": ht === th.q.SEASON_PASS ? "true" : void 0,
                      className: bt()("EverythingMenuTab", {
                        EverythingMenuTabActive: ht === th.q.SEASON_PASS
                      }),
                      children: (0, fk.F)(tt, mt.seasonId)
                    }), Xt && MO && (0, Tt.jsx)(Lt.Suspense, {
                      fallback: Xt,
                      children: (0, Tt.jsx)(MO.Shown, {
                        children: Xt
                      })
                    }), (0, Wh.m)(ft) && (0, Tt.jsxs)("div", {
                      ...jt(th.q.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": ht === th.q.COSMETIC_SHOP ? "true" : void 0,
                      className: bt()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: ht === th.q.COSMETIC_SHOP
                      }),
                      children: [(0, Tt.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: tt("store:title")
                      }), "new" === rt && (0, Tt.jsx)(Kk, {}), Kt && (0, Tt.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === pt && (0, Tt.jsxs)("div", {
                      ...jt(th.q.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": ht === th.q.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: bt()("EverythingMenuTab", {
                        EverythingMenuTabActive: ht === th.q.LOBBY_LEADERBOARD
                      }),
                      children: [tt("general:lobby"), it("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Tt.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Vt
                  })]
                }), (0, Ce.i)(ht) && null === Yt && Vt, (0, Ce.i)(ht) && null !== Yt && (0, Rt.createPortal)(Vt, Yt), (0, Tt.jsxs)("div", {
                  ref: gt,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, Tt.jsx)(fb, {
                    show: ht === th.q.SETTINGS,
                    setBeforeResumeCallback: It
                  }), (0, Tt.jsx)(Yb, {
                    show: ht === th.q.CUSTOMISATION
                  }), (0, Tt.jsx)(uG.Provider, {
                    value: Bt,
                    children: (0, Tt.jsx)(Lt.Suspense, {
                      fallback: null,
                      children: (0, Tt.jsx)(Ie, {
                        show: ht === th.q.SHOP
                      })
                    })
                  }), (0, Tt.jsx)(se, {
                    show: ht === th.q.LOBBY_LEADERBOARD
                  }), Ot && (0, Tt.jsx)(Bm, {
                    show: ht === th.q.COSMETIC_SHOP
                  }), !Ot && (0, Tt.jsx)(mm, {
                    show: ht === th.q.COSMETIC_SHOP
                  }), (0, Tt.jsx)(cm, {
                    show: ht === th.q.SOCIAL
                  }), (0, Tt.jsx)(fO, {
                    show: ht === th.q.SEASON_PASS
                  }), MO && ht === th.B && (0, Tt.jsx)(Lt.Suspense, {
                    fallback: null,
                    children: (0, Tt.jsx)(MO.Body, {})
                  })]
                }), (0, Tt.jsx)(Lt.Suspense, {
                  fallback: null,
                  children: (0, Tt.jsx)(DO.f, {})
                }), !(0, Qt.isMobileApp)() && (0, BO.j)() && (0, sb.g)(et.getPlayerRanks()) && (0, Tt.jsx)(Xb.d, {
                  ref: Dt,
                  className: bt()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: ut
                  }),
                  show: dt,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Tt.jsx)(jm.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Dt
                    },
                    showing: st && dt,
                    verticalAlign: "center",
                    horizontalAlign: ut ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  37517: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt,
      g: () => Kt
    });
    ht(37523);
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1418),
      Ut = ht(1762),
      Gt = ht(4252),
      et = ht(1679),
      kt = ht(3907),
      mt = ht(4559),
      Tt = ht(2879),
      Ot = ht(1504);

    function rt(tt) {
      let {
        endsAt: pt,
        className: ht,
        children: Lt
      } = tt;
      return (0, Ot.jsxs)("span", {
        className: At()("NewPlayerDealClock", ht),
        children: [(0, Ot.jsx)(et.e, {
          name: "hourglass"
        }), (0, Ot.jsx)(Gt.g, {
          toTime: pt
        }), Lt]
      })
    }

    function ft(tt) {
      let {
        offered: pt,
        needsLogin: ht,
        busy: Lt,
        highlight: Rt,
        lit: Gt,
        onBuy: et
      } = tt;
      const {
        t: rt
      } = (0, bt.A)(), {
        pack: ft
      } = pt, Kt = (0, mt.g)(pt.package);
      return (0, Ot.jsxs)("div", {
        className: At()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Rt
        }),
        children: [(0, Ot.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Gt && (0, Ot.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Ot.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Ot.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ot.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Ot.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Ot.jsx)("img", {
            src: Tt.e[pt.tier],
            alt: "",
            draggable: !1
          }), (0, Ot.jsx)("span", {
            className: "NewPlayerDealTag",
            children: rt("newPlayerDeal:tag")
          })]
        }), (0, Ot.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Ot.jsx)(kt.b, {
            className: "NewPlayerDealPackAmount",
            amount: ft.gems
          }), (0, Ot.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: rt("newPlayerDeal:split", {
              usual: ft.usualGems.toLocaleString(),
              bonus: (ft.gems - ft.usualGems).toLocaleString()
            })
          })]
        }), (0, Ot.jsx)(Ut.m, {
          className: "NewPlayerDealBuy",
          loading: Lt,
          onClick: et,
          ariaLabel: rt("newPlayerDeal:buyLabel", {
            amount: ft.gems.toLocaleString(),
            price: Kt
          }),
          children: rt(ht ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Kt
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        view: pt,
        needsLogin: ht,
        busy: Rt,
        highlight: Ut,
        lit: Gt = !1,
        limitBelow: et = !0,
        onBuy: kt
      } = tt;
      const {
        t: mt
      } = (0, bt.A)();
      return (0, Ot.jsxs)("div", {
        className: At()("NewPlayerDealPacks", pt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [pt.packs.map(((tt, pt) => (0, Ot.jsxs)(Lt.Fragment, {
          children: [pt > 0 && (0, Ot.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Ot.jsx)("i", {})
          }), (0, Ot.jsx)(ft, {
            offered: tt,
            needsLogin: ht,
            busy: Rt,
            highlight: Ut === tt.pack.packageId,
            lit: Gt,
            onBuy: () => {
              kt(tt)
            }
          })]
        }, tt.pack.packageId))), et && (0, Ot.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Ot.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: mt("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  37525: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Yt,
      c: () => Dt
    });
    ht(37523);
    var Lt = ht(4337),
      Rt = ht(1797),
      At = ht(4327),
      bt = ht(4375),
      Ut = ht(4402),
      Gt = ht(4354),
      et = ht(1418),
      kt = ht(1631),
      mt = ht(1345),
      Tt = ht(1762),
      Ot = ht(1679),
      rt = ht(3907),
      ft = ht(4269),
      Kt = ht(4235),
      it = ht(4238),
      qt = ht(4247),
      ot = ht(1504);
    const It = new Ut.d(Gt.getBillingClient, Gt.addPurchaseRecordListener);

    function Qt(tt, pt) {
      null !== tt && (0, Kt.o)(tt) || ((0, Rt.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${pt.pack.packageId}`
      }), null !== tt && (0, Kt.s)(tt), Yt(pt.pack.gems))
    }

    function Yt(tt) {
      kt.NotificationProvider.showCustomPopup({
        body: pt => (0, ot.jsx)(Bt, {
          gems: tt,
          close: pt
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Bt(tt) {
      let {
        gems: pt,
        close: ht
      } = tt;
      const {
        t: Lt
      } = (0, et.A)();
      return (0, ot.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, ot.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, ot.jsx)(Ot.e, {
            name: "circle-check"
          }), (0, ot.jsx)(rt.b, {
            amount: pt
          }), (0, ot.jsx)("span", {
            children: Lt("newPlayerDeal:added")
          })]
        }), (0, ot.jsx)(Tt.m, {
          className: "NewPlayerDealAddedOk",
          onClick: ht,
          children: Lt("general:ok")
        })]
      })
    }

    function Dt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: ht
      } = (0, mt.d)(), Rt = (tt, ht) => {
        pt(), (0, At.c)(tt, ht, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ut,
        notice: et,
        buy: kt
      } = (0, bt.b)(Rt), Tt = (0, Gt.usePageBillingEligible)(ht), Ot = (0, it.j)(), rt = null === Ot ? !Tt : Ot.guest && !ht.isLoggedIn();
      return {
        purchaseUnderWay: Ut,
        notice: et,
        needsLogin: rt,
        buyPack: function(pt, At) {
          (0, Kt.y)("new_player_deal.buy", (0, qt.c)(pt.arm, tt, At.pack.packageId)), null === Ot ? kt(function(tt) {
            return {
              sku: tt.pack.packageId,
              tier: tt.tier,
              amount: tt.pack.gems,
              bonusPercent: 0,
              package: tt.package
            }
          }(At), null, "newPlayerDeal", {
            followPending: !1
          }).then((tt => {
            ! function(tt, pt, ht) {
              const Rt = (0, Kt.d)(pt);
              switch (tt.kind) {
                case "completed":
                  Qt(Rt, ht);
                  break;
                case "pending":
                case "blocked":
                  It.followForPage(tt.intentId, (() => {
                    ft.premiumCurrencyWalletStore.refresh(), Qt(Rt, ht)
                  }));
                  break;
                case "unknownPackage":
                  (0, Kt.E)(pt, null);
                  break;
                case "failed":
                  tt.errorKey === Lt.e.newPlayerDealUnavailable && (0, Kt.E)(pt, null)
              }
            }(tt, ht, At)
          })) : rt ? Rt(At.pack.packageId, null) : Qt((0, Kt.d)(ht), At)
        }
      }
    }
  },
  37449: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1797),
      bt = ht(1790),
      Ut = ht(2521),
      Gt = ht(2353),
      et = ht(1504);

    function kt(tt) {
      return Array.isArray(tt) ? tt.map((tt => "object" === typeof tt && "style" in tt && tt.style ? {
        ...tt,
        style: {
          ...tt.style,
          colour: void 0,
          color: void 0
        }
      } : tt)) : tt
    }

    function mt(tt) {
      var pt, ht;
      let {
        title: Lt,
        buttonText: mt,
        onClick: Tt,
        analyticsClick: Ot,
        touchPressOn: rt,
        compact: ft = !1
      } = tt;
      return (0, et.jsxs)("div", {
        className: Rt()("ShopHyperOffer", {
          Compact: ft
        }),
        "data-pad-focusable": !0,
        ...(0, At.getAnalyticsClickAttributes)(Ot),
        ...rt ? (0, bt.g)(Tt, rt) : {
          onClick: Tt
        },
        children: [(0, et.jsx)(Ut.d, {
          className: "ShopHyperOfferLogo"
        }), (0, et.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, et.jsx)(Gt.c, {
            text: null !== (pt = kt(Lt)) && void 0 !== pt ? pt : ""
          })
        }), !ft && void 0 !== mt && (0, et.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, et.jsx)(Gt.c, {
            text: null !== (ht = kt(mt)) && void 0 !== ht ? ht : ""
          })
        })]
      })
    }
  },
  37285: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(6559),
      bt = ht(1418),
      Ut = ht(1679),
      Gt = ht(1762),
      et = ht(1823),
      kt = ht(1631),
      mt = ht(4102),
      Tt = ht(1504);
    const Ot = {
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

    function rt(tt) {
      let {
        platform: pt
      } = tt;
      const ht = "youtube" === pt;
      return (0, Tt.jsxs)("span", {
        className: Rt()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: ht
        }),
        children: [ht && (0, Tt.jsx)(mt.d, {
          variant: "white"
        }), !ht && (0, Tt.jsx)(Ut.e, {
          name: Ot[pt].icon,
          kit: "brands"
        })]
      })
    }

    function ft(tt) {
      let {
        platform: pt,
        link: ht,
        editable: Lt,
        userContext: Rt,
        onLinksUpdated: mt
      } = tt;
      const {
        t: ft
      } = (0, bt.A)(), Kt = Ot[pt];
      if (!ht && !Lt) return null;

      function it() {
        var tt;
        if (!Rt || !mt) return;
        kt.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Kt.name
            }
          },
          prefixText: At.r[pt],
          placeholderText: "playBloxd",
          initialValue: null !== (tt = null === ht || void 0 === ht ? void 0 : ht.handle) && void 0 !== tt ? tt : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: ht ? "general:remove" : void 0
        }).getResult().then((async tt => {
          if ("notificationTornDown" !== tt && null !== tt) try {
            "submit" === tt.type ? await et.d.setSocialLink(Rt, pt, tt.value) : await et.d.clearSocialLink(Rt, pt), mt()
          } catch (ht) {
            console.error("Failed to update social link", ht), kt.NotificationProvider.showAlertPopup({
              title: ht.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (ht) {
        const tt = `@${ht.handle}`;
        return (0, Tt.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Kt.color
          },
          href: ht.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Tt.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Tt.jsx)(rt, {
              platform: pt
            }), (0, Tt.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Tt.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: tt
              })
            })]
          }), Lt && (0, Tt.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Gt._)({
              stopPropagation: !0
            }),
            onClick: tt => {
              tt.stopPropagation(), tt.preventDefault(), it()
            },
            children: (0, Tt.jsx)(Ut.e, {
              name: "pen-to-square"
            })
          }), !Lt && (0, Tt.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Tt.jsx)(Ut.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Tt.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Kt.color
        },
        ...(0, Gt._)(),
        onClick: () => {
          it()
        },
        children: [(0, Tt.jsx)(rt, {
          platform: pt
        }), (0, Tt.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Tt.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Kt.name
          }), (0, Tt.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ft("homePage:profileSocialLinkAdd")
          })]
        }), (0, Tt.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Tt.jsx)(Ut.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        socialLinks: pt,
        editable: ht = !1,
        userContext: Lt,
        onLinksUpdated: Rt
      } = tt;
      if (!ht && 0 === pt.length) return null;
      const bt = new Map(pt.map((tt => [tt.platform, tt]))),
        Ut = ht ? At.o : pt.map((tt => tt.platform));
      return (0, Tt.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Tt.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ut.map((tt => (0, Tt.jsx)(ft, {
            platform: tt,
            link: bt.get(tt),
            editable: ht,
            userContext: Lt,
            onLinksUpdated: Rt
          }, tt)))
        })
      })
    }
  },
  37479: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1504);

    function bt(tt) {
      let {
        owned: pt,
        total: ht
      } = tt;
      return ht <= 1 ? null : (0, At.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: ht
        }, ((tt, ht) => (0, At.jsx)("span", {
          className: Rt()("TierPip", {
            Filled: ht < pt
          })
        }, ht)))
      })
    }
  },
  37515: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(64),
      Rt = ht(5821);

    function At() {
      const [tt, pt] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        let tt = !0;
        return (0, Rt.g)().then((() => {
          tt && pt(!0)
        })), () => {
          tt = !1
        }
      }), []), tt
    }
  },
  37536: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(2391),
      Rt = ht(1823);
    const At = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(tt, pt) {
        tt !== this.userContext && this.sendHeld(), this.userContext = tt;
        for (const [Lt, Rt] of pt) this.pending.set(Lt, Rt);
        if (null !== this.timer) return;
        const ht = this.lastSentAt + 1100 - Date.now();
        ht <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), ht), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const pt = Array.from(this.pending, (tt => {
          let [pt, ht] = tt;
          return {
            HL: pt,
            VL: ht
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Rt.d.updateCosmetics(tt, pt).catch((tt => {
          console.error("Failed to update cosmetics", tt)
        }))
      }
    };

    function bt(tt, pt) {
      for (const [ht, Lt] of pt) tt.setPlayerCosmetics(ht, Lt);
      if (null === Lt.gameBridge.latest("connectedGame").websocketUrl) At.save(tt, pt);
      else
        for (const [ht, Rt] of pt) Lt.gameBridge.send("updateMyCosmetic", {
          HL: ht,
          VL: Rt
        })
    }
  },
  37387: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      g: () => rt
    });
    ht(37393);
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(37383);

    function Ut(tt, pt) {
      return Math.max(1, Math.round(tt * pt))
    }

    function Gt(tt, pt) {
      const ht = pt * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Lt = function(tt, pt) {
          if (tt.lines) return Ut(tt.lineThickness, pt) % 2;
          if (tt.dot) return Ut(tt.dotSize, pt) % 2;
          return et(tt, pt) % 2
        }(tt, pt),
        Rt = kt(tt.lineThickness * ht, Lt),
        At = Ut(tt.lineLength, ht),
        bt = Math.round(tt.gap * ht),
        Gt = tt.outline > 0 ? Ut(tt.outline, ht) : 0,
        Tt = [];
      if (tt.lines && (Tt.push({
          x: Rt + bt,
          y: 0,
          w: At,
          h: Rt,
          arm: "right"
        }), Tt.push({
          x: -bt - At,
          y: 0,
          w: At,
          h: Rt,
          arm: "left"
        }), Tt.push({
          x: 0,
          y: Rt + bt,
          w: Rt,
          h: At,
          arm: "down"
        }), tt.tStyle || Tt.push({
          x: 0,
          y: -bt - At,
          w: Rt,
          h: At,
          arm: "up"
        }), 0 === bt && Tt.push({
          x: 0,
          y: 0,
          w: Rt,
          h: Rt
        })), tt.dot) {
        const pt = kt(tt.dotSize * ht, Lt),
          At = tt.lines && 0 === bt && tt.dotSize > tt.lineThickness ? Math.max(pt, Rt + 2) : pt,
          Ut = (Rt - At) / 2;
        Tt.push({
          x: Ut,
          y: Ut,
          w: At,
          h: At
        })
      }
      const Ot = Tt.map((tt => ({
        ...tt,
        x: tt.x - Gt,
        y: tt.y - Gt,
        w: tt.w + 2 * Gt,
        h: tt.h + 2 * Gt
      })));
      let rt = null,
        ft = null;
      if (tt.circle) {
        const pt = Ut(tt.circleThickness, ht),
          At = function(tt, pt) {
            return tt + (tt % 2 === pt ? 0 : 1)
          }(et(tt, ht), Lt),
          bt = (Rt - At) / 2;
        rt = mt(bt, At, pt), Gt > 0 && (ft = mt(bt - Gt, At + 2 * Gt, pt + 2 * Gt))
      }
      return {
        cell: Rt,
        fills: Tt,
        outlines: Gt > 0 ? Ot : [],
        ring: rt,
        ringOutline: ft
      }
    }

    function et(tt, pt) {
      return Math.round(tt.circleRadius * pt * 2 + Ut(tt.circleThickness, pt))
    }

    function kt(tt, pt) {
      return Math.max(2 - pt, 2 * Math.round((tt - pt) / 2) + pt)
    }

    function mt(tt, pt, ht) {
      const Lt = 2 * ht >= pt - 1;
      return {
        x: tt,
        y: tt,
        size: pt,
        border: Math.min(ht, Math.floor(pt / 2)),
        filled: Lt
      }
    }
    var Tt = ht(1504);
    const Ot = 1.4;

    function rt(tt, pt) {
      return tt && pt ? `scale(${Ot})` : "scale(1)"
    }

    function ft(tt) {
      return "classic" === tt.settings.style ? (0, Tt.jsx)(qt, {
        ...tt
      }) : (0, Tt.jsx)(Mt, {
        ...tt
      })
    }
    const Kt = .125;

    function it(tt, pt) {
      const ht = {};
      if (tt.color !== bt.f.color && (ht.color = (0, bt.k)(tt.color)), tt.opacity !== bt.f.opacity && (ht.opacity = tt.opacity / 100), tt.outline !== bt.f.outline || tt.outlineColor !== bt.f.outlineColor) {
        const pt = tt.outline,
          Lt = (0, bt.k)(tt.outlineColor);
        ht.textShadow = pt > 0 ? `-${pt}px 0 ${Lt}, 0 ${pt}px ${Lt}, ${pt}px 0 ${Lt}, 0 -${pt}px ${Lt}` : "none"
      }
      if (tt.size !== bt.f.size) {
        const Lt = tt.size / 100;
        ht.fontSize = pt ? `calc(max(1.3rem, 18px) * ${Lt})` : `calc(1.3rem * ${Lt})`, ht.marginTop = `-${Kt}em`, ht.transformOrigin = `50% calc(50% + ${Kt}em)`
      }
      return ht
    }

    function qt(tt) {
      let {
        settings: pt,
        touch: ht,
        inPreview: Lt,
        inEditor: At,
        pressed: bt = !1,
        pressRef: Ut
      } = tt;
      return (0, Tt.jsx)("div", {
        className: Rt()("Crosshair", {
          Touch: ht,
          CrosshairInPreview: Lt,
          CrosshairInEditor: At || Lt
        }),
        ref: Ut,
        style: {
          transform: rt(bt, pt.growOnClick),
          ...it(pt, ht)
        },
        children: "+"
      })
    }

    function ot(tt, pt) {
      return tt / pt + "px"
    }

    function It(tt, pt, ht, Lt) {
      return {
        ...Bt(tt, pt, ht),
        width: ot(tt.w, ht),
        height: ot(tt.h, ht),
        background: Lt
      }
    }

    function Qt(tt, pt, ht) {
      return {
        left: ot(tt.x, pt),
        top: ot(tt.y, pt),
        width: ot(tt.size, pt),
        height: ot(tt.size, pt),
        borderWidth: ot(tt.border, pt),
        borderColor: ht,
        background: tt.filled ? ht : void 0
      }
    }
    const Yt = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Bt(tt, pt, ht) {
      const [Lt, Rt] = tt.arm ? Yt[tt.arm] : [0, 0], At = Math.round(pt * ht);
      return {
        left: ot(tt.x + Lt * At, ht),
        top: ot(tt.y + Rt * At, ht)
      }
    }

    function Dt(tt) {
      return tt.arm ? {
        "data-arm": tt.arm,
        "data-x": tt.x,
        "data-y": tt.y
      } : {}
    }

    function Mt(tt) {
      let {
        settings: pt,
        inPreview: ht,
        inEditor: Lt,
        pressed: Ut = !1,
        spread: et,
        spreadRef: kt
      } = tt;
      const mt = (0, At.useRef)(null),
        {
          box: rt,
          dpr: ft
        } = function(tt) {
          const [pt, ht] = (0, At.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, At.useLayoutEffect)((() => {
            const pt = tt.current;
            if (!pt) return;
            const Lt = () => {
              const tt = pt.getBoundingClientRect(),
                Lt = window.devicePixelRatio || 1;
              ht((pt => pt.dpr === Lt && pt.box.left === tt.left && pt.box.top === tt.top && pt.box.width === tt.width && pt.box.height === tt.height ? pt : {
                box: {
                  left: tt.left,
                  top: tt.top,
                  width: tt.width,
                  height: tt.height
                },
                dpr: Lt
              }))
            };
            Lt();
            const Rt = new ResizeObserver(Lt);
            return Rt.observe(pt), window.addEventListener("resize", Lt), window.addEventListener("scroll", Lt, !0), () => {
              Rt.disconnect(), window.removeEventListener("resize", Lt), window.removeEventListener("scroll", Lt, !0)
            }
          }), [tt]), pt
        }(mt),
        Kt = (0, At.useRef)(ft);
      Kt.current = ft;
      const it = Gt(pt, ft, Ut && pt.growOnClick ? Ot : 1),
        qt = function(tt, pt, ht) {
          const Lt = Math.round((tt.left + tt.width / 2) * ht - pt / 2),
            Rt = Math.round((tt.top + tt.height / 2) * ht - pt / 2);
          return {
            x: Lt / ht - tt.left,
            y: Rt / ht - tt.top
          }
        }(rt, it.cell, ft),
        ot = (0, bt.k)(pt.color),
        Yt = (0, bt.k)(pt.outlineColor),
        Mt = (0, At.useRef)(0);
      (0, At.useLayoutEffect)((() => {
        if (kt) return kt.current = tt => {
          var pt;
          Mt.current = tt, null === (pt = mt.current) || void 0 === pt || pt.querySelectorAll("[data-arm]").forEach((pt => {
            Object.assign(pt.style, Bt(function(tt) {
              return {
                x: Number(tt.dataset.x),
                y: Number(tt.dataset.y),
                arm: tt.dataset.arm
              }
            }(pt), tt, Kt.current))
          }))
        }, () => {
          kt.current = null
        }
      }), [kt]);
      const Ct = null !== et && void 0 !== et ? et : Mt.current;
      return (0, Tt.jsx)("div", {
        ref: mt,
        className: Rt()("CrosshairShapes", {
          CrosshairInPreview: ht,
          CrosshairInEditor: Lt || ht,
          CrosshairSpreads: void 0 !== kt
        }),
        children: (0, Tt.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: qt.x,
            top: qt.y,
            opacity: pt.opacity / 100
          },
          children: (0, Tt.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [it.ringOutline && (0, Tt.jsx)("div", {
              className: "CrosshairRing",
              style: Qt(it.ringOutline, ft, Yt)
            }), it.outlines.map(((tt, pt) => (0, Tt.jsx)("div", {
              className: "CrosshairPart",
              ...Dt(tt),
              style: It(tt, Ct, ft, Yt)
            }, `o${pt}`))), it.ring && (0, Tt.jsx)("div", {
              className: "CrosshairRing",
              style: Qt(it.ring, ft, ot)
            }), it.fills.map(((tt, pt) => (0, Tt.jsx)("div", {
              className: "CrosshairPart",
              ...Dt(tt),
              style: It(tt, Ct, ft, ot)
            }, `f${pt}`)))]
          })
        })
      })
    }
  },
  37401: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      h: () => Kt,
      j: () => ft
    });
    var Lt = ht(37383);
    const Rt = "XH1-",
      At = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      bt = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ut = ["color", "outlineColor"],
      Gt = 1 + 3 * Ut.length + bt.length + 1,
      et = Math.ceil(8 * Gt / Math.log2(62)),
      kt = Rt.length + et;

    function mt(tt) {
      let pt = 90;
      for (const ht of tt) pt = 31 * pt + ht & 255;
      return pt
    }
    const Tt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Ot = BigInt(Tt.length);

    function rt(tt, pt) {
      let ht = 0n;
      for (const Rt of tt) {
        const tt = Tt.indexOf(Rt);
        if (tt < 0) return null;
        ht = ht * Ot + BigInt(tt)
      }
      if (ht >> BigInt(8 * pt) !== 0n) return null;
      const Lt = [];
      for (let Rt = 0; Rt < pt; Rt++) Lt.unshift(Number(0xffn & ht)), ht >>= 8n;
      return Lt
    }

    function ft(tt) {
      let pt = "shapes" === tt.style ? 1 : 0;
      At.forEach(((ht, Lt) => {
        tt[ht] && (pt |= 1 << Lt + 1)
      }));
      const ht = [pt];
      for (const Rt of Ut) {
        const pt = (0, Lt.j)(Rt, tt[Rt]);
        ht.push(pt >> 16 & 255, pt >> 8 & 255, 255 & pt)
      }
      for (const Rt of bt) {
        const {
          min: pt,
          step: At
        } = Lt.e[Rt];
        ht.push(Math.round(((0, Lt.j)(Rt, tt[Rt]) - pt) / At))
      }
      return ht.push(mt(ht)), Rt + function(tt, pt) {
        let ht = 0n;
        for (const Rt of tt) ht = ht << 8n | BigInt(Rt);
        let Lt = "";
        for (let Rt = 0; Rt < pt; Rt++) Lt = Tt[Number(ht % Ot)] + Lt, ht /= Ot;
        return Lt
      }(ht, et)
    }

    function Kt(tt) {
      for (const pt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${et}})`, "gi"))) {
        const tt = it(rt(pt[1], Gt));
        if (tt) return tt
      }
      return null
    }

    function it(tt) {
      if (!tt || tt.length !== Gt || mt(tt.slice(0, -1)) !== tt[tt.length - 1]) return null;
      const pt = tt[0],
        ht = {
          ...Lt.f,
          style: 1 & pt ? "shapes" : "classic"
        };
      At.forEach(((tt, Lt) => {
        ht[tt] = 0 !== (pt & 1 << Lt + 1)
      }));
      let Rt = 1;
      for (const Lt of Ut) ht[Lt] = tt[Rt] << 16 | tt[Rt + 1] << 8 | tt[Rt + 2], Rt += 3;
      for (const At of bt) {
        const {
          min: pt,
          step: bt
        } = Lt.e[At];
        ht[At] = (0, Lt.j)(At, pt + tt[Rt] * bt), Rt++
      }
      return ht
    }
  },
  37383: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => Rt,
      j: () => At,
      k: () => et,
      o: () => Gt,
      p: () => kt,
      s: () => Ut,
      u: () => bt
    });
    const Lt = {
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
      Rt = Object.freeze({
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

    function At(tt, pt) {
      var ht;
      const {
        min: At,
        max: bt,
        step: Ut
      } = Lt[tt];
      if (!Number.isFinite(pt)) return Rt[tt];
      const Gt = (null !== (ht = String(Ut).split(".")[1]) && void 0 !== ht ? ht : "").length,
        et = Number((Math.round(pt / Ut) * Ut).toFixed(Gt));
      return Math.min(bt, Math.max(At, et))
    }

    function bt(tt, pt, ht) {
      const Lt = "number" === typeof ht ? At(pt, ht) : ht;
      return {
        ...tt,
        [pt]: Lt
      }
    }

    function Ut(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Rt).every((Lt => ht.includes(Lt) || tt[Lt] === pt[Lt]))
    }

    function Gt(tt) {
      return Ut(tt, Rt)
    }

    function et(tt) {
      return `#${tt.toString(16).padStart(6,"0")}`
    }

    function kt(tt) {
      const pt = /^#?([0-9a-f]{6})$/i.exec(tt.trim());
      return pt ? parseInt(pt[1], 16) : null
    }
  },
  37403: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      e: () => mt,
      h: () => Tt,
      i: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(39),
      At = ht(37401),
      bt = ht(37383);
    const Ut = "crosshairCode";
    let Gt = null;
    const et = new Set;

    function kt() {
      if (null === Gt) {
        var tt;
        const pt = Rt.g.getItem(Ut);
        Gt = null !== (tt = "string" === typeof pt ? (0, At.h)(pt) : null) && void 0 !== tt ? tt : bt.f
      }
      return Gt
    }

    function mt(tt) {
      Gt = tt, (0, bt.o)(tt) ? Rt.g.removeItem(Ut) : Rt.g.setItem(Ut, (0, At.j)(tt));
      for (const pt of et) pt()
    }

    function Tt(tt) {
      return et.add(tt), () => {
        et.delete(tt)
      }
    }

    function Ot() {
      const [tt, pt] = (0, Lt.useState)(kt);
      return (0, Lt.useEffect)((() => {
        const tt = () => {
          pt(kt())
        };
        return tt(), Tt(tt)
      }), []), tt
    }
  },
  37483: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => bt,
      e: () => At
    });
    var Lt = ht(64);
    const Rt = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(tt) {
        var pt;
        return null !== (pt = this.inFlight.get(tt)) && void 0 !== pt ? pt : 0
      }
      setInFlight(tt, pt) {
        this.getInFlight(tt) !== pt && (this.inFlight.set(tt, pt), this.notify())
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      getLanding(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = this.landings.get(tt)) || void 0 === ht ? void 0 : ht.at(-1)) && void 0 !== pt ? pt : null
      }
      hasLanding(tt, pt) {
        var ht, Lt;
        return null !== (ht = null === (Lt = this.landings.get(tt)) || void 0 === Lt ? void 0 : Lt.includes(pt)) && void 0 !== ht && ht
      }
      addLanding(tt, pt) {
        var ht;
        const Lt = null !== (ht = this.landings.get(tt)) && void 0 !== ht ? ht : [];
        return this.landings.set(tt, [...Lt, pt]), this.notify(), () => {
          this.landings.set(tt, this.landings.get(tt).filter((tt => tt !== pt))), this.notify()
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    };

    function At(tt, pt) {
      const [ht, At] = (0, Lt.useState)((() => Rt.getInFlight(tt)));
      return (0, Lt.useLayoutEffect)((() => {
        const pt = () => {
          At(Rt.getInFlight(tt))
        };
        return pt(), Rt.subscribe(pt)
      }), [tt]), Math.max(0, pt - ht)
    }

    function bt(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Lt.useLayoutEffect)((() => {
        if (ht) return Rt.addLanding(tt, pt.current)
      }), [tt, pt, ht])
    }
  },
  37414: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      e: () => bt,
      f: () => Gt,
      i: () => et,
      l: () => Ut
    });
    var Lt = ht(97),
      Rt = ht(2187);
    const At = ".bloxdreplay",
      bt = "application/octet-stream";

    function Ut() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${At}`
    }

    function Gt() {
      return !(0, Lt.isMobileApp)()
    }

    function et(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut();
      return (0, Rt.b)(new Blob([tt], {
        type: bt
      }), pt), pt
    }
  },
  37581: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      d: () => At
    });
    var Lt = ht(11620);
    let Rt = {
      open: async () => {
        throw new Error(Lt.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function At(tt) {
      Rt = tt
    }

    function bt() {
      return Rt
    }
  },
  11620: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => et,
      d: () => kt,
      e: () => Gt
    });
    var Lt = ht(26);
    const Rt = 1500,
      At = 1e3,
      bt = {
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
      Ut = new Set(Object.values(bt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Gt(tt) {
      return tt instanceof Error && Ut.has(tt.message) ? tt.message : void 0
    }

    function et(tt) {
      Lt.m.bm("hideBottomMessage", tt.text)
    }

    function kt(tt) {
      var pt;
      const ht = null !== (pt = tt.timeoutMs) && void 0 !== pt ? pt : "Error" === tt.type ? Rt : At;
      Lt.m.bm("showBottomMessage", {
        message: tt.text,
        timeoutLength: ht,
        type: tt.type
      })
    }
  },
  37375: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Rt
    });
    var Lt = ht(22);

    function Rt(tt, pt) {
      return tt && !pt
    }

    function At() {
      return Rt(Lt.b.get("isTouchScreen"), Lt.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  37485: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => it,
      d: () => At,
      g: () => Rt,
      h: () => Ut,
      i: () => mt,
      j: () => et,
      k: () => bt,
      o: () => rt,
      q: () => ft,
      t: () => qt,
      u: () => Tt,
      v: () => Gt,
      y: () => kt
    });
    var Lt = ht(432);
    const Rt = "bedwarsHud:",
      At = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function bt(tt) {
      if ("" !== tt) return {
        "--team": (0, Lt.Z)(tt),
        "--teamText": (0, Lt._)(tt)
      }
    }

    function Ut(tt) {
      return `${(0,Lt.X)(tt)} Bed`
    }

    function Gt(tt) {
      const pt = /^_?(\w+) Bed$/.exec(tt);
      return pt ? (0, Lt.O)(pt[1]) : null
    }

    function et(tt, pt) {
      return tt(`${Rt}team_${pt}`)
    }

    function kt(tt, pt) {
      return [...tt.filter((tt => {
        let [ht] = tt;
        return ht === pt
      })), ...tt.filter((tt => {
        let [ht] = tt;
        return ht !== pt
      }))]
    }

    function mt(tt, pt) {
      return tt(`${Rt}phase_${pt}`)
    }

    function Tt(tt) {
      switch (tt) {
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
    const Ot = new Set(["armour", "damage", "generator"]);

    function rt(tt, pt, ht) {
      return Ot.has(pt) ? tt(`${Rt}upgrade_${pt}`, {
        level: (0, Lt.P)(ht)
      }) : tt("alarm" === pt && ht >= 2 ? `${Rt}upgrade_recallAlarm` : `${Rt}upgrade_${pt}`)
    }

    function ft(tt) {
      return tt.chest ? null : At.map((pt => {
        let ht = 0;
        for (const Rt of tt.player) {
          var Lt;
          if ((null === Rt || void 0 === Rt ? void 0 : Rt.name) === pt) ht += null !== (Lt = Rt.amount) && void 0 !== Lt ? Lt : 1
        }
        return ht
      })).join(",")
    }

    function Kt(tt) {
      return tt.split(",").map(Number)
    }

    function it(tt, pt) {
      const ht = null === pt ? void 0 : Kt(pt);
      return Object.fromEntries(At.map(((pt, Lt) => {
        var Rt;
        const At = tt[pt],
          bt = null !== (Rt = null === At || void 0 === At ? void 0 : At.amount) && void 0 !== Rt ? Rt : 0,
          Ut = null === At || void 0 === At ? void 0 : At.inventoryAmount;
        return [pt, ht && void 0 !== Ut ? Math.max(0, bt + ht[Lt] - Ut) : bt]
      })))
    }

    function qt(tt, pt) {
      const ht = Kt(pt);
      return At.every(((pt, Lt) => {
        var Rt;
        return (null === (Rt = tt[pt]) || void 0 === Rt ? void 0 : Rt.inventoryAmount) === ht[Lt]
      }))
    }
  },
  37339: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return tt && !pt
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  37357: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(1532);

    function Rt() {
      var tt, pt;
      return null !== (tt = null === (pt = screen.orientation) || void 0 === pt ? void 0 : pt.type) && void 0 !== tt ? tt : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const At = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Rt() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Rt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Lt.Nf)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const tt of this.resizers) tt()
          }
        }), 1e3)
      }
      heldSizer(tt) {
        let pt = !1;
        return () => {
          if (pt && this.isHeld()) return null;
          const ht = tt();
          return pt ||= null !== ht, ht
        }
      }
      onRelease(tt) {
        return this.resizers.add(tt), () => {
          this.resizers.delete(tt)
        }
      }
    }
  },
  37277: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => qt,
      d: () => et,
      e: () => ft,
      f: () => rt
    });
    var Lt = ht(707),
      Rt = ht(1479),
      At = ht(1429),
      bt = ht(1348),
      Ut = ht(2165);
    const Gt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function et(tt) {
      return Gt[tt]
    }

    function kt(tt) {
      return (0, Ut.d)(tt) ? "outdated" : tt instanceof Lt.b ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function mt(tt, pt, ht) {
      return (0, bt.postJsonWithMetricsCookiesAndJsonResponse)(`${At.clientSideServerUrls.indexUrl}${pt}`, ht, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", pt, tt), {
        outcome: "failed",
        failure: kt(tt)
      })))
    }

    function Tt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function Ot(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function rt(tt) {
      const pt = await mt(tt, "/index/name/random", {});
      return Tt(pt) ? pt : "err" in pt ? Ot(pt.err) : (tt.setPlayerName(pt.name), {
        outcome: "changed",
        name: pt.name
      })
    }
    async function ft(tt, pt) {
      const ht = await mt(tt, "/index/name/update", {
        name: pt
      });
      return Tt(ht) ? ht : "err" in ht ? Ot(ht.err) : ht.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(pt), {
        outcome: "changed",
        name: pt
      })
    }

    function Kt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Lt = 1 === pt ? 1 : 10 ** (pt - 1),
        At = String(Lt + Math.floor(ht() * (10 ** pt - Lt)));
      return `${tt.slice(0,Rt.d-pt)}${At}`
    }
    const it = [1, 2, 3, 4];
    async function qt(tt, pt) {
      const ht = await ft(tt, pt);
      if ("taken" !== ht.outcome) return ht;
      for (const Lt of it) {
        const ht = Kt(pt, Lt),
          Rt = await ft(tt, ht);
        if ("taken" !== Rt.outcome) return Rt
      }
      return {
        outcome: "taken"
      }
    }
  },
  37363: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      e: () => Gt
    });
    var Lt = ht(22);
    const Rt = 24,
      At = "farNametags",
      bt = 1e5;

    function Ut() {
      var tt;
      return null === (tt = Lt.b.get("showDistantNametags")) || void 0 === tt || tt
    }

    function Gt() {
      var tt;
      return null !== (tt = function() {
        const tt = new URLSearchParams(window.location.search).get(At),
          pt = null === tt || "" === tt ? NaN : Number(tt);
        return Number.isFinite(pt) && pt >= 0 ? Math.min(pt, bt) : null
      }()) && void 0 !== tt ? tt : Ut() ? 0 : Rt
    }
  },
  37369: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      f: () => Tt,
      j: () => kt
    });
    var Lt = ht(900),
      Rt = ht(97),
      At = ht(768),
      bt = ht(1015);
    const Ut = new Set(["mali_bifrost"]);

    function Gt() {
      return !1
    }

    function et() {
      if (bt.g) return;
      const tt = (0, Rt.pageOperatingSystem)();
      if ("android" !== tt && "windows" !== tt) return;
      if ("windows" === tt) {
        if ((0, bt.e)("webgl_default")) return;
        return tt => "qualcomm" === (0, Rt.normaliseGpuVendor)((0, At.b)(tt).vendor)
      }
      const pt = (0, Lt.o)();
      return null !== pt && Ut.has(pt) ? (0, bt.e)("bifrost_webgl2") ? void 0 : tt => (0, Lt.l)((0, At.b)(tt).vendor, pt) : (0, bt.e)("webgl_default") ? void 0 : Gt
    }

    function kt(tt, pt) {
      return "override" === tt ? () => !0 : "setting" === tt ? mt : pt()
    }

    function mt(tt) {
      const {
        vendor: pt,
        architecture: ht
      } = (0, At.b)(tt);
      return "powervr_rogue" !== (0, Lt.g)(pt, ht) || "powervr_b_d" === (0, Lt.o)()
    }
    async function Tt(tt) {
      try {
        const pt = kt(tt ? "setting" : "default", et),
          ht = navigator.gpu;
        if (void 0 === pt || pt === Gt || void 0 === ht) return !1;
        const Lt = await (0, At.l)(ht, {
          seed: !1,
          compatibility: pt
        });
        return "string" !== typeof Lt && Lt.compatibility && !(0, At.e)(Lt.adapter)
      } catch (pt) {
        return console.error("WebGPU compatibility-mode adapter request failed.", pt), !1
      }
    }
  },
  37490: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      e: () => bt
    });
    const Lt = [{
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

    function Rt(tt) {
      let pt, ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const pt = tt < 0 ? "-" : "",
            ht = Math.abs(tt);
          return ht >= 10 ? `${pt}${ht.toFixed(1).replace(/\.0$/,"")}` : `${pt}${ht.toFixed(2).replace(/\.?0+$/,"")}`
        }
        pt = BigInt(Math.floor(tt))
      } else pt = tt;
      const Rt = pt < 0n ? -pt : pt,
        At = pt < 0n ? "-" : "",
        bt = Rt.toString();
      if (bt.length <= ht) return `${At}${bt}`;
      const Ut = 3 * Math.floor((bt.length - 1) / 3);
      if (Ut < 3) return `${At}${bt}`;
      if (Ut > 3 * Lt.length) {
        const tt = bt[0],
          pt = bt.slice(1, 3).replace(/0+$/, "");
        return `${At}${pt?`${tt}.${pt}`:tt}e${bt.length-1}`
      }
      const {
        threshold: Gt,
        suffix: et
      } = Lt[Lt.length - Ut / 3], kt = Rt / Gt, mt = Number(1000n * (Rt % Gt) / Gt), Tt = Number(kt) + mt / 1e3;
      let Ot;
      return Ot = Tt >= 100 ? Math.floor(Tt).toString() : Tt >= 10 ? Tt.toFixed(1).replace(/\.0$/, "") : Tt.toFixed(2).replace(/\.?0+$/, ""), `${At}${Ot}${et}`
    }
    const At = Lt.map((tt => {
      let {
        threshold: pt,
        suffix: ht
      } = tt;
      return {
        threshold: Number(pt),
        suffix: ht
      }
    })).filter((tt => {
      let {
        threshold: pt
      } = tt;
      return Number.isFinite(pt)
    }));

    function bt(tt) {
      const pt = Math.abs(tt),
        ht = tt < 0 ? "-" : "";
      for (const {
          threshold: Lt,
          suffix: Rt
        }
        of At)
        if (pt >= Lt) {
          const tt = pt / Lt;
          if (tt >= 1e3) return `${ht}${pt.toExponential(2).replace("e+","e")}`;
          let At;
          return At = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${ht}${At}${Rt}`
        } return `${ht}${pt}`
    }
  },
  37438: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      i: () => Tt,
      j: () => mt,
      m: () => bt,
      p: () => et,
      q: () => Gt
    });
    var Lt = ht(432);
    const Rt = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      At = {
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

    function bt(tt) {
      var pt;
      return null !== (pt = At[tt]) && void 0 !== pt ? pt : {
        translationKey: ""
      }
    }
    const Ut = {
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

    function Gt(tt) {
      return Rt.includes(tt)
    }

    function et(tt) {
      var pt;
      return !0 === (null === tt || void 0 === tt || null === (pt = tt.customAttributes) || void 0 === pt ? void 0 : pt.cannotEnchant)
    }

    function kt(tt, pt) {
      const {
        max: ht
      } = Ut[tt].at(-1);
      return pt <= ht
    }

    function mt(tt) {
      const pt = Math.sin(tt / 80),
        ht = tt => {
          if (tt <= 0) return 0;
          if (tt > 1) return 1;
          let pt = 0;
          const ht = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Lt = 0; Lt < ht.length; Lt++) {
            pt += (Lt % 2 === 0 ? 1 : -1) * ht[Lt] * Math.pow(tt, 2 + Lt) / (2 + Lt)
          }
          return 72 * pt
        },
        Lt = .3 - .78 * pt,
        Rt = .5 - .78 * pt,
        At = .6 - .7 * pt,
        bt = .8 - .6 * pt;
      let Ut = ht(Lt),
        Gt = ht(Rt) - Ut,
        et = ht(At) - Gt - Ut,
        kt = ht(bt) - et - Gt - Ut;
      Lt < .041 && (Gt /= 1 - Ut, et /= 1 - Ut, kt /= 1 - Ut, Ut = 0), Rt < .041 && (Ut /= 1 - Gt, et /= 1 - Gt, kt /= 1 - Gt, Gt = 0), At < .041 && (Ut /= 1 - et, Gt /= 1 - et, kt /= 1 - et, et = 0), bt < .041 && (Ut /= 1 - kt, Gt /= 1 - kt, et /= 1 - kt, kt = 0);
      return {
        commonProb: Ut,
        uncommonProb: Gt,
        rareProb: et,
        epicProb: kt,
        legendaryProb: 1 - (kt + et + Gt + Ut)
      }
    }

    function Tt(tt, pt) {
      const {
        min: ht,
        max: Rt
      } = Ut[tt][pt], At = Lt.d.sampleUniformIntDistribution(ht, Rt, "includeMax");
      return {
        ...mt(At),
        level: At
      }
    }
  },
  37529: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = 10
  },
  37423: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      g: () => Rt,
      j: () => Ut,
      l: () => At,
      m: () => bt
    });
    const Lt = 4194304,
      Rt = 16777216,
      At = 25,
      bt = 4096,
      Ut = 8192
  },
  37417: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Gt,
      g: () => Rt,
      k: () => Ut,
      o: () => bt,
      q: () => kt,
      s: () => et,
      w: () => mt
    });
    var Lt = ht(37423);
    const Rt = "/v1/part",
      At = "/v1/finish",
      bt = "/v1/release",
      Ut = "/v1/relay",
      Gt = Lt.e,
      et = 6e4,
      kt = 15e3;

    function mt(tt) {
      return Math.ceil(tt / 16384 * 1e3)
    }
  },
  37393: () => {},
  37523: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);