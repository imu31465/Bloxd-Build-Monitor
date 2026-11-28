export const id = 92;
export const ids = [92, 220, 221];
export const modules = {
  35318: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      EverythingMenu: () => RC
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1204),
      Dt = bt(1434),
      Qt = bt(2205),
      Ct = bt(1545),
      Jt = bt(1122),
      Vt = bt(1317);

    function pt(tt) {
      let {
        items: jt,
        link: bt,
        onClick: dt,
        selectedItemId: qt,
        className: pt,
        padStartsOnTab: It = !0
      } = tt;
      const {
        t: Tt
      } = (0, Wt.J)(), nt = (0, Jt.g)(), ot = [];
      for (const Kt of jt) {
        var rt;
        const tt = ot[ot.length - 1];
        var it;
        if (tt && tt.title === (null !== (rt = Kt.section) && void 0 !== rt ? rt : null)) tt.items.push(Kt);
        else ot.push({
          title: null !== (it = Kt.section) && void 0 !== it ? it : null,
          items: [Kt]
        })
      }
      return (0, Vt.jsxs)("div", {
        className: Kt()("MenuSideBarBody", pt),
        "data-pad-tabs": "2",
        children: [ot.map(((tt, jt) => {
          var bt;
          return (0, Vt.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [tt.title && (0, Vt.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Tt(tt.title)
            }), tt.items.map((tt => {
              var jt;
              const bt = !!tt.iconElement || !!tt.faIcon;
              return (0, Vt.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": qt === tt.id ? "true" : void 0,
                "data-pad-default-focus": It && qt === tt.id || void 0,
                className: Kt()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: qt === tt.id
                }),
                onClick: () => {
                  dt(tt.id)
                },
                children: [bt && (0, Vt.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (jt = tt.iconElement) && void 0 !== jt ? jt : (0, Vt.jsx)(Dt.d, {
                    name: tt.faIcon
                  })
                }), (!nt || !bt) && (0, Vt.jsx)("div", {
                  children: Tt(tt.title)
                }), tt.redDot && (0, Vt.jsx)(Qt.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, tt.id)
            }))]
          }, null !== (bt = tt.title) && void 0 !== bt ? bt : jt)
        })), bt && (0, Vt.jsxs)("div", {
          ...(0, Ct.V)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: bt.onClick,
          children: [(0, Vt.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Vt.jsx)(Dt.d, {
              name: bt.faIcon
            })
          }), (0, Vt.jsx)("div", {
            children: Tt(bt.title)
          }), (0, Vt.jsx)(Dt.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var It = bt(2968),
      Tt = bt(1136),
      nt = bt(3364),
      ot = bt(4334),
      rt = bt(75),
      it = bt(2063),
      Rt = bt(3132),
      zt = bt(3135),
      lt = bt(1814),
      Bt = bt(1427),
      Yt = bt(5922),
      Nt = bt(16),
      vt = bt(35321);

    function Ot(tt) {
      let {
        setApplySettingsCallback: jt
      } = tt;
      const {
        clientEscMenuOptions: bt
      } = (0, Nt.m)(["clientEscMenuOptions"]), [qt, Kt] = (0, dt.useState)(!1), [Wt, Dt] = (0, dt.useState)(!1), [Qt, Jt] = (0, dt.useState)(6400), [pt, It] = (0, dt.useState)(3600), [Tt, nt] = (0, dt.useState)(!1), [ot, rt] = (0, dt.useState)(!1);

      function it(tt) {
        const jt = "screenshot" === tt ? Dt : Kt;
        jt(!0);
        const bt = Tt ? "normals" : ot ? "depth" : null;
        vt.devTools.downloadScene(tt, {
          width: Qt,
          height: pt,
          colouring: bt
        }).catch((tt => {
          console.error("Couldn't download the scene", tt)
        })).finally((() => {
          jt(!1)
        }))
      }
      return (0, Vt.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Vt.jsx)(Yt.e, {
          label: "Disable Ambient Occlusion",
          checked: bt.disableAmbientOcclusion,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              disableAmbientOcclusion: tt
            }), jt((() => Yt.m))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), vt.devTools.supports("ambientLight") && (0, Vt.jsx)(Yt.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: bt.ambientLightIntensity,
          onChange: tt => {
            vt.devTools.setAmbientLightIntensity(tt).then((() => {
              Nt.e.setClientEscMenuOptions({
                ambientLightIntensity: tt
              })
            })).catch((tt => {
              console.error("Couldn't set the ambient light", tt)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), vt.devTools.supports("weaponRaycasts") && (0, Vt.jsx)(Yt.e, {
          label: "Show Weapon Raycasts",
          checked: bt.showWeaponRaycasts,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              showWeaponRaycasts: tt
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), vt.devTools.supports("sceneDownload") && (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vt.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Vt.jsx)(Yt.e, {
              label: "Apply normal-based coloring",
              checked: Tt,
              onClick: tt => {
                nt(tt), tt && rt(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Vt.jsx)(Yt.e, {
              label: "Apply depth-based coloring",
              checked: ot,
              onClick: tt => {
                rt(tt), tt && nt(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Vt.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Vt.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Vt.jsx)(lt.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (tt, jt) => {
                  const bt = parseInt(tt) || 6400;
                  Jt(bt)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Qt.toString()
              }), (0, Vt.jsx)("span", {
                children: "X"
              }), (0, Vt.jsx)(lt.c, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (tt, jt) => {
                  const bt = parseInt(tt) || 3600;
                  It(bt)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: pt.toString()
              })]
            }), (0, Vt.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Vt.jsxs)(Ct.f, {
                onClick: () => {
                  it("screenshot")
                },
                disabled: Wt,
                children: [Wt && (0, Vt.jsx)(Bt.b, {}), "Download Screenshot"]
              }), (0, Vt.jsxs)(Ct.f, {
                onClick: () => {
                  it("glb")
                },
                disabled: qt,
                children: [qt && (0, Vt.jsx)(Bt.b, {}), "Download GLB"]
              })]
            })]
          }), (0, Vt.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var St = bt(111),
      Mt = bt(1145),
      Ht = bt(35333),
      ct = bt(4123),
      st = bt(1600),
      mt = bt(1295),
      et = bt(1256),
      Ut = bt(2169),
      Gt = bt(1590),
      xt = bt(348),
      ht = bt(616),
      Zt = bt(3223),
      Pt = bt(3229);
    const ut = "store:retiredRankEnds";

    function gt(tt) {
      let {
        until: jt,
        className: bt
      } = tt;
      const {
        t: dt,
        selectedLanguage: qt
      } = (0, Wt.J)(), Kt = new Date(jt).toLocaleDateString((0, Wt.r)(qt.code, ut), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, Vt.jsx)("span", {
        className: bt,
        children: dt(ut, {
          date: Kt
        })
      })
    }
    var Xt = bt(3147),
      Et = bt(4160),
      Ft = bt(4152),
      yt = bt(193),
      Lt = bt(1753),
      kt = bt(1274),
      ft = bt(4169);

    function wt(tt, jt, bt) {
      const dt = ht.p[(0, ht.i)(ht.p, jt)],
        qt = void 0 === dt ? void 0 : (0, yt.d)(tt.entitlements, dt.entitlementId);
      return void 0 === qt || null === qt.expiresAt || (0, Ft.c)(qt) <= bt ? null : qt.willRenew && null === qt.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(qt.expiresAt, bt)
      } : {
        renews: !1,
        at: (0, Ft.c)(qt)
      }
    }
    var At = bt(4138),
      tj = bt(4144);
    const jj = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function bj(tt) {
      return tt instanceof Et.c && "storeUnavailable" === tt.code ? (console.warn("Billing: the store didn't take a subscription change:", tt), "store:subscriptionStoreUnavailable") : tt instanceof Et.c && "subscriptionActionUnavailable" === tt.code ? (console.warn("Billing: a subscription action billing no longer offers:", tt), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", tt), "store:subscriptionChangeFailed")
    }
    async function dj() {
      try {
        var tt;
        const {
          offering: jt
        } = await (0, tj.getBillingClient)().getOfferings((0, Zt.m)(ht.c.id).placementId);
        return null !== (tt = null === jt || void 0 === jt ? void 0 : jt.packages.find(At.isPricedPackage)) && void 0 !== tt ? tt : null
      } catch (jt) {
        return console.warn("Billing: loading the rank plan's price failed:", jt), null
      }
    }

    function qj(tt) {
      const {
        userContext: jt
      } = (0, Tt.d)(), {
        superRankInfo: bt
      } = jt, qt = (0, Xt.usePurchasesAllowed)(), Kt = (0, xt.Hc)(bt), Wt = tt && qt && (Kt || jt.ranksMayChange), [Dt, Qt] = (0, dt.useState)(null), [Ct, Jt] = (0, dt.useState)(!1), [Vt, pt] = (0, dt.useState)(!1), [It, nt] = (0, dt.useState)(null);
      (0, dt.useEffect)((() => {
        if (!Wt) return;
        let tt = !1;
        const bt = () => {
          Promise.all([(0, tj.getBillingClient)().getSubscriptions(), dj()]).then((bt => {
            let [dt, qt] = bt;
            tt || (Qt({
              for: jt,
              answer: dt,
              pkg: qt
            }), Jt(!1))
          }), (jt => {
            console.error("Billing: loading the player's subscriptions failed:", jt), tt || Jt(!0)
          }))
        };
        bt();
        const dt = Lt.c.addRefetchListener("billing", bt);
        return () => {
          tt = !0, dt()
        }
      }), [Wt, jt]);
      const ot = Wt && Kt && null !== Dt && Dt.for === jt ? function(tt, jt, bt, dt) {
        var qt;
        const {
          customerInfo: Kt,
          actions: Wt
        } = tt, Dt = ht.p[(0, ht.i)(ht.p, jt)], Qt = void 0 === Dt ? void 0 : (0, yt.d)(Kt.entitlements, Dt.entitlementId), Ct = wt(Kt, jt, dt);
        if (void 0 === Qt || null === Ct) return null;
        const Jt = Object.entries(Kt.subscriptions).find((tt => {
          let [, jt] = tt;
          return jt.productId === Qt.productId && jt.store === Qt.store && !(0, Ft.h)(jt.status)
        }));
        if (void 0 === Jt) return null;
        const [Vt, pt] = Jt, It = (null === bt || void 0 === bt ? void 0 : bt.productId) === pt.productId && pt.store === (0, Xt.getBillingStore)();
        return {
          key: Vt,
          tierId: jt,
          info: pt,
          actions: null !== (qt = (0, yt.d)(Wt, Vt)) && void 0 !== qt ? qt : jj,
          date: Ct,
          pkg: It ? bt : null
        }
      }(Dt.answer, bt.tier, Dt.pkg, Date.now()) : null;
      return {
        subscription: ot,
        loadFailed: Wt && Kt && Ct,
        busy: Vt,
        errorKey: It,
        change: async function(tt) {
          if (null === ot || Vt) return;
          pt(!0), nt(null);
          const bt = (0, tj.getBillingClient)();
          try {
            const dt = await ("cancel" === tt ? bt.cancelSubscription(ot.key) : bt.resumeSubscription(ot.key));
            Qt({
              for: jt,
              answer: dt,
              pkg: ot.pkg
            }), (0, ft.g)()
          } catch (dt) {
            nt(bj(dt))
          } finally {
            pt(!1)
          }
        },
        openManagePage: async function() {
          if (null === ot || Vt) return;
          const tt = window.open("", "_blank");
          pt(!0), nt(null);
          try {
            const jt = await (0, tj.getBillingClient)().subscriptionManagementUrl(ot.key, kt.g.get().getCurrentLanguageCode());
            null === tt ? window.open(jt, "_blank", "noopener") : (tt.opener = null, tt.location.href = jt)
          } catch (jt) {
            null === tt || void 0 === tt || tt.close(), nt(bj(jt))
          } finally {
            pt(!1)
          }
        }
      }
    }
    var Kj = bt(1461),
      Wj = bt(4197);

    function Dj(tt, jt) {
      return new Date(tt).toLocaleDateString(jt, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function aj(tt) {
      let {
        showing: jt,
        className: bt
      } = tt;
      const {
        t: dt,
        selectedLanguage: qt
      } = (0, Wt.J)(), {
        subscription: Qt,
        loadFailed: Jt,
        busy: pt,
        errorKey: It,
        change: Tt,
        openManagePage: nt
      } = qj(jt);
      if (Jt) return (0, Vt.jsx)("div", {
        className: Kt()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", bt),
        children: dt("store:subscriptionLoadFailed")
      });
      if (null === Qt) return null;
      const {
        date: ot,
        info: rt,
        actions: it,
        pkg: Rt
      } = Qt, zt = ot.renews ? "store:renewsOn" : "store:endsOn", lt = Dj(ot.at, (0, Wt.r)(qt.code, zt)), Bt = dt((0, Zt.m)(Qt.tierId).nameKey), Yt = null !== rt.billingIssueDetectedAt;
      return (0, Vt.jsxs)("div", {
        className: Kt()("RankSubscriptionManage", bt),
        children: [(0, Vt.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [dt(zt, {
            date: lt
          }), ot.renews && null !== Rt && (0, Xt.subscriptionsSold)() && (0, Vt.jsxs)(Vt.Fragment, {
            children: [" \xb7 ", dt("store:pricePerMonth", {
              price: (0, Wj.g)(Rt)
            })]
          })]
        }), Yt && (0, Vt.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Vt.jsx)(Dt.d, {
            name: "triangle-exclamation"
          }), " ", dt("store:paymentFailing", {
            rank: Bt
          })]
        }), (0, Vt.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [it.manage && (0, Vt.jsx)(Ct.j, {
            disabled: pt,
            onClick: () => {
              nt()
            },
            children: dt(Yt ? "store:updatePayment" : "payments:manageSubscription")
          }), it.resume && (0, Vt.jsx)(Ct.f, {
            loading: pt,
            onClick: () => {
              Tt("resume")
            },
            children: dt("store:resumeSubscription")
          }), it.cancel && (0, Vt.jsx)(Ct.H, {
            loading: pt,
            onClick: () => {
              (async function(tt, jt, bt) {
                const dt = Date.now() >= tt.info.currentPeriodEnd;
                return !0 === await Kj.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: dt ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: jt
                    },
                    subtitle: {
                      rank: jt,
                      date: bt
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              })(Qt, Bt, Dj(rt.currentPeriodEnd, (0, Wt.r)(qt.code, "store:cancelKeepsUntil"))).then((tt => {
                tt && Tt("cancel")
              }))
            },
            children: dt("store:cancelSubscription")
          })]
        }), null !== It && (0, Vt.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: dt(It)
        })]
      })
    }
    var Qj = bt(3144),
      Cj = bt(3775),
      Jj = bt(1775);
    async function Vj() {
      try {
        return function(tt) {
          const jt = new Map;
          for (const {
              store: bt,
              status: dt,
              autoRenewStatus: qt,
              managementUrl: Kt
            }
            of Object.values(tt.subscriptions)) !(0, Ft.e)(bt) || (0, Ft.h)(dt) || "willNotRenew" === qt || jt.has(bt) || jt.set(bt, null !== Kt && void 0 !== Kt ? Kt : Ft.k[bt]);
          return Array.from(jt, (tt => {
            let [jt, bt] = tt;
            return {
              store: jt,
              managementUrl: bt
            }
          }))
        }(await (0, Jj.h)((0, tj.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (tt) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", tt), null
      }
    }

    function pj(tt) {
      const {
        t: jt,
        selectedLanguage: bt
      } = (0, Wt.J)(), {
        userContext: qt
      } = (0, Tt.d)(), {
        superRankInfo: Kt
      } = qt, Dt = (0, Xt.usePurchasesAllowed)(), Qt = tt && ((0, xt.Hc)(Kt) || qt.ranksMayChange) && Dt, {
        accountId: Ct,
        data: Jt
      } = (0, Cj.g)(ft.e, Qt);
      if ((0, dt.useEffect)((() => {
          if (Qt) return ft.e.watchAccount(), Lt.c.addRefetchListener("billing", (tt => {
            "reconnected" === tt ? ft.e.refreshAfterReconnect() : ft.e.refresh()
          }))
        }), [Qt]), !Qt || !(0, xt.Hc)(Kt) || null === Jt || Ct !== qt.whamm) return null;
      const Vt = wt(Jt, Kt.tier, Date.now());
      if (null === Vt) return null;
      const pt = Vt.renews ? "store:renewsOn" : "store:endsOn",
        It = (0, Wt.h)(bt.code, pt, Vt.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        nt = (0, Xt.getBillingStore)(),
        ot = null !== nt && (0, Ft.e)(nt) ? function(tt, jt) {
          var bt;
          const dt = Object.values(tt.subscriptions).find((tt => tt.store === jt && !(0, Ft.h)(tt.status)));
          return void 0 === dt ? null : null !== (bt = dt.managementUrl) && void 0 !== bt ? bt : Ft.k[jt]
        }(Jt, nt) : null;
      return {
        text: jt(pt, {
          date: It
        }),
        manageUrl: ot
      }
    }
    var Ij = bt(1473),
      Tj = bt(1232),
      nj = bt(5668),
      oj = bt(1572),
      rj = bt(4935),
      ij = bt(3302);

    function Rj(tt) {
      let {
        showing: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), {
        data: dt,
        failed: qt
      } = (0, Cj.g)(rj.h, jt);
      return 0 === (null === dt || void 0 === dt ? void 0 : dt.length) || null === dt && !qt ? null : (0, Vt.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Vt.jsx)("div", {
          className: "AccountSettingsLabel",
          children: bt("paymentHistory:title")
        }), null === dt && qt && (0, Vt.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: bt("paymentHistory:loadFailed")
        }), null !== dt && (0, Vt.jsx)("ul", {
          className: "PaymentHistoryList",
          children: dt.map((tt => (0, Vt.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Vt.jsx)(ij.e, {
              entry: tt
            }), (0, Vt.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Vt.jsx)("div", {
                children: (0, ij.i)(bt, tt)
              }), (0, Vt.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(tt.at).toLocaleDateString(), "number" === typeof tt.orderId && ` \xb7 ${bt("paymentHistory:order",{orderId:tt.orderId})}`]
              })]
            })]
          }, (0, rj.e)(tt))))
        })]
      })
    }
    var zj = bt(3152),
      lj = bt(2266);

    function Bj() {
      (0, lj.b)({
        titleKey: "payments:logInToRestore"
      })
    }

    function Yj(tt) {
      let {
        status: jt
      } = tt;
      switch (jt) {
        case "restored":
          return (0, ft.g)(), {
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

    function Nj() {
      const tt = (0, tj.usePageBillingClient)(),
        {
          userContext: jt
        } = (0, Tt.d)(),
        [bt, qt] = (0, dt.useState)(!1),
        [Kt, Wt] = (0, dt.useState)(null);
      return {
        restoring: bt,
        notice: Kt,
        restore: () => {
          jt.isLoggedIn() ? (qt(!0), Wt(null), tt.restorePurchases().then(Yj, (tt => tt instanceof Et.c && "loginRequired" === tt.code ? (Bj(), null) : function(tt) {
            return tt instanceof Et.c && "storeBusy" === tt.code ? {
              key: "payments:storeBusy",
              failed: !0
            } : (console.error("Billing: restoring purchases failed:", tt), (0, ft.g)(), {
              key: "payments:restoreFailed",
              failed: !0
            })
          }(tt))).then(Wt).finally((() => {
            qt(!1)
          }))) : Bj()
        }
      }
    }

    function vj(tt) {
      let {
        restoring: jt,
        notice: bt,
        restore: qt
      } = tt;
      const {
        t: Dt
      } = (0, Wt.J)(), Qt = (0, Xt.usePurchasesAllowed)(), Jt = (0, Xt.getBillingStore)(), pt = (0, dt.useRef)(null);
      return (0, dt.useEffect)((() => {
        var tt;
        null === (tt = pt.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        })
      }), [bt]), Qt && (0, zj.b)(Jt) ? (0, Vt.jsxs)("div", {
        className: "AccountSettingsRestorePurchases",
        children: [(0, Vt.jsx)(Ct.j, {
          className: "AccountSettingsRestorePurchasesButton",
          loading: jt,
          onClick: qt,
          children: Dt("payments:restorePurchases")
        }), null !== bt && (0, Vt.jsx)("div", {
          ref: pt,
          className: Kt()("AccountSettingsRestorePurchasesNotice SmallTextBold", {
            AccountSettingsRestorePurchasesFailed: bt.failed
          }),
          children: Dt(bt.key)
        })]
      }) : null
    }
    var Oj = bt(2027),
      Sj = bt(1265),
      Mj = bt(1215),
      Hj = bt(1390),
      cj = bt(331),
      sj = bt(3532);
    const mj = {
      appStore: {
        name: "App Store",
        ...cj.dc.appStore
      },
      googlePlay: {
        name: "Google Play",
        ...cj.dc.googlePlay
      },
      discord: {
        name: "Discord",
        ...cj.dc.discord
      }
    };

    function ej(tt) {
      let {
        warning: jt,
        subscriptions: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return null !== bt && 0 === bt.length ? (0, Vt.jsx)(Vt.Fragment, {
        children: dt(jt)
      }) : (0, Vt.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [dt(jt), null === bt && (0, Vt.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: dt("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== bt && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: dt("auth:deleteAccountStoreSubscriptions")
          }), (0, Vt.jsx)(sj.e, {
            className: "DeleteAccountSubtitleLinks",
            links: bt.map((tt => {
              let {
                store: jt,
                managementUrl: bt
              } = tt;
              return {
                ...mj[jt],
                url: bt
              }
            }))
          })]
        })]
      })
    }
    var Uj = bt(5416);

    function Gj(tt) {
      let {
        showing: jt
      } = tt;
      const {
        userContext: bt,
        isUserContextUpdating: qt
      } = (0, Tt.d)(), {
        t: Kt
      } = (0, Wt.J)(), [Dt, Qt] = (0, dt.useState)(!1), [Jt, pt] = (0, dt.useState)(null), It = (0, dt.useRef)(jt);
      (0, dt.useEffect)((() => (It.current = jt, () => {
        It.current = !1
      })), [jt]);
      const nt = qt || Dt;
      return (0, Vt.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Vt.jsxs)(Ct.H, {
          onClick: async function() {
            if (!Dt) {
              Qt(!0);
              try {
                const tt = await async function() {
                  const [tt, jt] = await Promise.all([(0, Oj.d)(bt.availableUserContextTypes) ? Vj() : [], hj(bt)]);
                  if (!It.current) return Sj.b.ok();
                  const dt = (0, mt.d)(bt.getPlayerName(), !rt.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Kj.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: dt
                        }
                      },
                      subtitle: (0, Vt.jsx)(ej, {
                        warning: xj(bt.isLoggedIn(), jt),
                        subscriptions: tt
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: jt ? Kt("auth:deleteAccountTypedConfirm", {
                        playerName: dt
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Sj.b.ok();
                  const qt = await (0, Mt.postJsonWithMetricsCookiesAndJsonResponse)(`${Mj.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Nt.e.get("gameState")
                  }, {
                    retries: 3
                  }, bt.getMetricsCookies());
                  if (qt.error) return Sj.b.error(qt.error);
                  (0, St.isDiscordClient)() && (await Hj.h.discordActivity()).exit("User deleted their account");
                  return Uj.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), (0, Mt.forgetStoredGuestAccount)(bt.whamm), (0, Mt.forceGlobalSignOut)(!0), Sj.b.ok()
                }(), jt = tt.isError() ? tt.asError().message : null;
                pt(jt)
              } catch (tt) {
                console.error("Failed to delete account:", tt), pt(Kt("auth:genericDeleteAccountError"))
              }
              Qt(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: nt,
          children: [nt && (0, Vt.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Vt.jsx)(Bt.b, {})
          }), Kt("auth:deleteAccount")]
        }), Jt && (0, Vt.jsx)("div", {
          className: "DeleteAccountError",
          children: Jt
        })]
      })
    }

    function xj(tt, jt) {
      return (0, St.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : tt ? "auth:deleteAccountLossWarning" : jt ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function hj(tt) {
      try {
        const {
          accountCreatedAt: jt
        } = await (0, Jj.h)(Gt.c.getPlayerProfile(tt, {
          lowerCaseName: tt.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== jt && Date.now() - jt >= 7 * xt.j
      } catch (jt) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", jt), !0
      }
    }
    var Zj = bt(4849),
      Pj = bt(4867),
      uj = bt(4858);

    function gj(tt) {
      let {
        showing: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), {
        data: dt,
        failed: qt
      } = (0, Cj.g)(Zj.c, jt), Kt = null === dt ? null : (0, Zj.d)(dt);
      return (0, Vt.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Vt.jsx)("div", {
          className: "AccountSettingsLabel",
          children: bt("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Kt && !qt && (0, Vt.jsx)(Bt.b, {}), null === Kt && qt && (0, Vt.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [bt("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Vt.jsx)(Ct.f, {
            className: "SmallTextLight",
            onClick: () => {
              Zj.c.refresh()
            },
            children: bt("general:tryAgain")
          })]
        }), 0 === (null === Kt || void 0 === Kt ? void 0 : Kt.length) && (0, Vt.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: bt("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Kt && Kt.length > 0 && (0, Vt.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Kt.map((tt => {
            let {
              name: jt,
              exclusion: dt
            } = tt;
            const qt = uj.e[dt];
            return (0, Vt.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Vt.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: jt
              }), (0, Vt.jsx)(Ct.j, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Pj.f)(qt, jt, {
                    chatMessage: null
                  })
                },
                children: bt(uj.f[qt].text)
              })]
            }, jt)
          }))
        })]
      })
    }
    const Xj = (0, dt.memo)((function(tt) {
      var jt, bt;
      let {
        showing: qt,
        inGame: Qt
      } = tt;
      const {
        t: Jt,
        selectedLanguage: pt
      } = (0, Wt.J)(), {
        hideSocialLocationFrom: nt
      } = (0, Nt.m)(["hideSocialLocationFrom"]), ot = (0, Xt.usePurchasesAllowed)(), it = Nj(), Rt = (0, It.c)(), {
        userContext: zt,
        isUserContextUpdating: vt
      } = (0, Tt.d)(), [Ot, ut] = (0, dt.useState)(null !== (jt = zt.getPlayerName()) && void 0 !== jt ? jt : ""), [Et, Ft] = (0, dt.useState)(null), {
        purchasing: yt,
        outcome: Lt,
        purchase: kt
      } = (0, ct.d)("/super-rank-welcome"), ft = (0, xt.pc)((0, Wt.r)(pt.code, "general:timeLeft"), zt.superRankInfo), wt = null === (bt = pj(qt)) || void 0 === bt ? void 0 : bt.text, At = Date.now(), tj = (0, Pt.i)(At), jj = (0, Zt.r)(At), bj = (0, Pt.e)(At), dj = (0, Zt.m)(tj.id), qj = bj && (0, Vt.jsxs)(Ct.q, {
        className: "AccountSettingsSuperRankProlong",
        onClick: () => {
          (0, Qj.k)({
            mode: "gift",
            source: "accountSettings",
            openItem: "superRank"
          })
        },
        children: [(0, Vt.jsx)(Dt.d, {
          name: "bolt"
        }), Jt(dj.giftKey)]
      }), Kj = (0, Zt.i)(zt.getPlayerRanks(), At), Wj = (0, Zt.n)(zt.superRankInfo, At), Dj = tj.id !== ht.t.id, Cj = Dj && !Kj && (0, xt.Hc)(zt.superRankInfo) ? zt.superRankInfo : null, Jj = ft ? Jt("general:timeLeft", {
        time: ft
      }) : !(Dj && ot) && wt, [Vj, rj] = (0, dt.useState)(!1), [ij, zj] = (0, dt.useState)(!1), lj = (0, dt.useRef)(null), Bj = (0, dt.useRef)(null), Yj = (0, Ut.e)({
        showProgressUpdateMessage: !0,
        enabled: !0
      }), Oj = null === Yj, Sj = null !== Yj && void 0 !== Yj ? Yj : [], Mj = zt !== Mt.NULL_USER_CONTEXT && !zt.isLoggedIn(), Hj = Mj && 0 !== (null === Yj || void 0 === Yj ? void 0 : Yj.length), [cj, sj] = (0, dt.useState)([]), [mj, ej] = (0, dt.useState)(!1), Uj = zt.playerHasRank("youtuber"), xj = (0, dt.useCallback)((() => Gt.c.getPlayerProfile(zt, {
        lowerCaseName: zt.getPlayerName().toLowerCase()
      }).then((tt => {
        sj(tt.socialLinks)
      })).catch((tt => {
        console.error("Failed to refresh social links", tt)
      }))), [zt]);

      function hj(tt) {
        tt !== Ot && ((0, mt.k)(tt) ? (tt = (0, mt.o)(tt), Ft(Jt("homePage:nameCharacters"))) : Ft(null), lj.current && (lj.current.value = tt), ut(tt))
      }
      return (0, dt.useEffect)((() => (!0 === qt ? (clearInterval(Bj.current), Bj.current = setInterval(Rt, 1e3)) : clearInterval(Bj.current), () => {
        clearInterval(Bj.current)
      })), [qt, Rt]), (0, dt.useEffect)((() => {
        var tt;
        ut(null !== (tt = zt.getPlayerName()) && void 0 !== tt ? tt : "")
      }), [zt]), (0, dt.useEffect)((() => {
        if (!qt || !Uj || vt) return;
        let tt = !1;
        return ej(!0), sj([]), Gt.c.getPlayerProfile(zt, {
          lowerCaseName: zt.getPlayerName().toLowerCase()
        }).then((jt => {
          tt || sj(jt.socialLinks)
        })).catch((tt => {
          console.error("Failed to load social links", tt)
        })).finally((() => {
          tt || ej(!1)
        })), () => {
          tt = !0
        }
      }), [qt, Uj, vt, zt]), (0, Vt.jsxs)("div", {
        className: Kt()("SettingsMenuRightInner AccountSettings", {
          AccountSettingsLocked: Qt
        }),
        children: [Qt && (0, Vt.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: Jt("settingsMenu:accountSettingsInGameWarning")
        }), (0, Vt.jsxs)("div", {
          className: "SettingBox SetAccountNameDiv SmallTextLight",
          children: [(0, Vt.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsNameLabel",
            children: [Jt("homePage:discordNamePopupTitle"), (0, Vt.jsxs)(st.LinkPreserveSearch, {
              className: "AccountSettingsViewProfile",
              to: (0, et.g)({
                name: zt.getPlayerName()
              }),
              onClick: () => {
                Nt.e.set({
                  openEverythingMenuName: null
                })
              },
              children: [(0, Vt.jsx)(Dt.d, {
                name: "arrow-up-right-from-square"
              }), " ", Jt("profileCard:viewProfile")]
            })]
          }), (0, Vt.jsxs)("div", {
            className: "EnterAccNameDivWrapper",
            "data-pad-initial-area": !0,
            children: [(0, Vt.jsxs)("div", {
              className: "EnterAccNameInputRow",
              children: [rt.featureFlags.canChangeName && (0, Vt.jsx)(lt.c, {
                className: "EnterName",
                placeholderText: Jt("homePage:enterName"),
                maxLength: mt.f,
                defaultValue: Ot,
                onValueChange: tt => {
                  hj(tt)
                },
                forcedText: Vj || !rt.featureFlags.canChangeName ? Ot : null,
                blurOnEnter: !0,
                domRef: lj
              }), (0, Vt.jsx)(Ct.f, {
                className: "ChooseRandomNameButton",
                onClick: () => {
                  hj((0, mt.e)())
                },
                children: (0, Vt.jsx)(Dt.d, {
                  name: "dice",
                  className: "ChooseRandomNameIcon"
                })
              }), !rt.featureFlags.canChangeName && (0, Vt.jsx)("div", {
                className: "EnterName NoInput",
                children: (0, mt.d)(Ot, !rt.featureFlags.canSeeRealPlayerNames)
              })]
            }), (0, Vt.jsx)(Ct.f, {
              className: "ChooseNameButton",
              disabled: Vj || Ot === zt.getPlayerName(),
              onClick: () => {
                Ot.length < mt.h ? Ft(Jt("homePage:changeNameMinLengthError", {
                  length: mt.h
                })) : Ot.length > mt.f ? Ft(Jt("homePage:changeNameMaxLengthError", {
                  length: mt.f
                })) : (rj(!0), Ft(null), (0, Ht.h)(zt, Ot).then((tt => {
                  rj(!1), "taken" === tt.outcome ? Ft(Jt("homePage:nameTaken")) : "refused" === tt.outcome ? Ft(tt.message) : "failed" === tt.outcome && Ft(Jt((0, Ht.e)(tt.failure)))
                })))
              },
              children: Jt("general:choose")
            })]
          }), Et && (0, Vt.jsx)("div", {
            className: "ChooseAccNameError",
            children: Et
          })]
        }), (0, Vt.jsx)(Yt.e, {
          label: (() => {
            if ((0, Tj.l)(nt)) {
              const tt = (0, Wt.r)(pt.code, "general:timeLeft"),
                jt = (0, xt.eb)(tt, Date.now(), nt + Tj.j);
              return `${Jt("settingsMenu:hideSocialLocation")} (${Jt("general:timeLeft",{time:jt})})`
            }
            return Jt("settingsMenu:hideSocialLocation")
          })(),
          onClick: () => {
            const tt = !(0, Tj.l)(nt);
            (0, oj.reportAnalyticsClick)({
              id: "social.hide_location",
              value: tt ? "on" : "off"
            }), zj(!0), Gt.c.setHideSocialLocation(zt, tt).then((() => {
              Nt.e.set({
                hideSocialLocationFrom: tt ? Date.now() : null
              })
            })).finally((() => {
              zj(!1)
            }))
          },
          checked: (0, Tj.l)(nt),
          disabled: ij
        }), Uj && (0, Vt.jsxs)("div", {
          className: "SettingBox AccountSettingsSocialLinks",
          children: [(0, Vt.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Jt("settingsMenu:socialLinks")
          }), mj && (0, Vt.jsx)(Bt.b, {}), !mj && (0, Vt.jsx)(nj.b, {
            socialLinks: cj,
            editable: !0,
            userContext: zt,
            onLinksUpdated: xj
          })]
        }), (0, Vt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vt.jsx)("div", {
            className: "AccountSettingsLabel",
            children: Jt(Hj ? "auth:loginOrSwitchAccount" : "auth:login")
          }), Oj && (0, Vt.jsx)(Bt.b, {}), !Oj && 0 === Sj.length && (0, Vt.jsx)("div", {
            className: "NoLoginOptions",
            children: Jt("auth:noLoginOptions")
          }), !Oj && Sj.length > 0 && "crazygames" !== St.siteUsed && (0, Vt.jsx)("div", {
            className: "AccountSettingsLoginButtons",
            children: Sj
          }), !Oj && Sj.length > 0 && "crazygames" === St.siteUsed && (0, Vt.jsxs)("div", {
            className: "AccountSettingsLoginButtons",
            children: [Sj[0], Sj.length > 1 && (0, Vt.jsxs)(Vt.Fragment, {
              children: [(0, Vt.jsxs)("div", {
                className: "LegacyLoginOptionsHeader",
                children: [(0, Vt.jsx)("span", {
                  className: "LegacyLoginOptionsTitle",
                  children: Jt("auth:legacyLoginOptions")
                }), (0, Vt.jsx)(Ij.b, {
                  className: "LegacyLoginOptionsInfoIcon",
                  hoverInfo: Jt("auth:legacyLoginOptionsInfo")
                })]
              }), (0, Vt.jsx)("div", {
                className: "LegacyAccountSettingsLoginButtons",
                children: Sj.slice(1)
              })]
            })]
          }), rt.featureFlags.useLogin && (null !== zt.loggedInInfo || zt.isLoggedIn()) && (0, Vt.jsxs)(Vt.Fragment, {
            children: [(0, Vt.jsx)("div", {
              className: "AccountSettingsLoginDivider"
            }), (0, Vt.jsxs)(Ct.H, {
              onClick: () => {
                (0, Mt.forceGlobalSignOut)()
              },
              className: "AccountSettingsSignedInButton",
              children: [(0, Vt.jsx)(Dt.d, {
                name: "right-from-bracket"
              }), Jt("auth:signOut")]
            })]
          })]
        }), null !== Cj && (0, Vt.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, Vt.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, Vt.jsx)(Zt.h, {
              tierId: Cj.tier
            })
          }), (0, Vt.jsx)(aj, {
            showing: qt
          })]
        }), !Kj && ot && (0, Vt.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, Vt.jsx)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: (0, Vt.jsx)(Zt.h, {
              tierId: tj.id
            })
          }), null !== Wj && (0, Vt.jsx)(gt, {
            className: "AccountSettingsSuperRankRetired SmallTextBold",
            until: Wj
          }), (0, Vt.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [(0, Vt.jsxs)(Ct.q, {
              className: "AccountSettingsSuperRankProlong",
              onClick: () => {
                (0, Qj.k)({
                  mode: "self",
                  source: "accountSettings",
                  openItem: "superRank"
                })
              },
              children: [(0, Vt.jsx)(Dt.d, {
                name: "bolt"
              }), Jt(null !== Wj ? "store:upgradeToHyperRank" : dj.getKey)]
            }), qj]
          }), (0, Vt.jsx)(vj, {
            ...it
          })]
        }), Kj && (0, Vt.jsxs)("div", {
          className: "SettingBox AccountSettingsSuperRank",
          children: [(0, Vt.jsxs)("div", {
            className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
            children: [(0, Vt.jsx)(Zt.h, {
              tierId: tj.id
            }), Jj && (0, Vt.jsxs)("div", {
              className: "AccountSettingsSuperRankTimeLeft",
              children: ["(", Jj, ")"]
            })]
          }), Dj && (0, Vt.jsx)(aj, {
            showing: qt
          }), ot && bj && (0, Vt.jsxs)("div", {
            className: "AccountSettingsSuperRankProlongContainer",
            children: [!(0, xt.Hc)(zt.superRankInfo) && (0, Vt.jsxs)(Ct.q, {
              className: "AccountSettingsSuperRankProlong",
              loading: yt,
              onClick: () => {
                kt(jj.id, null)
              },
              children: [(0, Vt.jsx)(Dt.d, {
                name: "bolt"
              }), Jt("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
                days: jj.product.days,
                price: jj.price
              })]
            }), qj]
          }), Lt && (0, Vt.jsx)("div", {
            className: "AccountSettingsSuperRankProlongError SmallTextBold",
            children: Jt(Lt.translationKey)
          }), (0, Vt.jsx)(vj, {
            ...it
          })]
        }), (0, Vt.jsx)(Rj, {
          showing: qt
        }), rt.featureFlags.useSocialFeatures && (0, Vt.jsx)(gj, {
          showing: qt
        }), (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
          children: [(0, Vt.jsxs)("div", {
            className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
            children: [(0, Vt.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Jt(Ej(Mj, Hj))
            }), (0, St.isDiscordClient)() && (0, Vt.jsx)("div", {
              className: "AccountSettingsDeleteAccountButtonTitle",
              children: Jt("auth:discordActivityKickWarning")
            }), (0, Vt.jsx)(Gj, {
              showing: qt
            })]
          }), (0, Vt.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Jt(Mj ? "auth:deleteGuestAccountWarning" : "auth:deleteAccountLossWarning")
          })]
        })]
      })
    }));

    function Ej(tt, jt) {
      return tt ? jt ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
    }
    var Fj = bt(35339),
      yj = bt(4357),
      Lj = bt(1535),
      kj = bt(2098),
      fj = bt(10055),
      wj = bt(35348);

    function Aj() {
      const {
        t: tt
      } = (0, Wt.J)();
      return (0, kj.g)("localPlayerAlive") ? (0, Vt.jsx)(fj.b, {
        icon: "camera-alt",
        title: tt("screenshotMode:title"),
        sub: tt("screenshotMode:entrySub"),
        onClick: wj.e
      }) : null
    }
    var tb = bt(35366);
    const jb = (0, dt.memo)((function(tt) {
        let {
          inGame: jt
        } = tt;
        const {
          t: bt,
          selectedLanguage: dt
        } = (0, Wt.J)(), {
          clientEscMenuOptions: qt,
          showDebugOverlay: Kt,
          isTouchScreen: Dt
        } = (0, Nt.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Qt = (0, nt.h)("hideCoordinates");
        let Ct = "settingsMenu:showCoordinates",
          Jt = "settingsMenu:showChunkCoordinates";

        function pt(tt) {
          const jt = new Intl.DisplayNames([tt], {
            type: "language"
          }).of(tt);
          return jt.charAt(0).toUpperCase() + jt.slice(1)
        }
        return Qt && (Ct = "settingsMenu:showCoordinatesHidden", Jt = "settingsMenu:showChunkCoordinatesHidden"), (0, Vt.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [jt && rt.featureFlags.canUseInviteLinks && (0, Vt.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Vt.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: bt("settingsMenu:inviteLink")
            }), (0, Vt.jsx)(Fj.g, {})]
          }), (0, Vt.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Vt.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: bt("settingsMenu:language")
            }), (0, Vt.jsx)(yj.e, {
              options: Object.entries(Wt.l).map((tt => {
                let [jt, bt] = tt;
                return {
                  label: (0, Vt.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Vt.jsx)("img", {
                      src: bt.flagImg,
                      alt: "flag"
                    }), (0, Vt.jsxs)("span", {
                      children: [pt(jt), " ", (0, Vt.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", jt, ")"]
                      })]
                    })]
                  }),
                  value: jt
                }
              })),
              value: dt.code,
              onChange: tt => {
                kt.g.get().setCurrentLanguage(tt.value)
              }
            })]
          }), jt && Dt && (0, tb.b)() && (0, Vt.jsx)(Aj, {}), !(0, rt.isMobileApp)() && (0, Lj.e)() && rt.featureFlags.useForceRotateForceFullscreenOverlay && (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:disableFullscreenMode"),
            checked: qt.disableFullscreen,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                disableFullscreen: tt
              })
            }
          }), (0, Vt.jsx)(Yt.e, {
            label: bt(Ct),
            checked: qt.showCoordinates,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showCoordinates: tt
              })
            },
            disabled: Qt
          }), (0, Vt.jsx)(Yt.e, {
            label: bt(Jt),
            checked: qt.showChunkCoordinates,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showChunkCoordinates: tt
              })
            },
            disabled: Qt
          }), (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:showFps"),
            checked: qt.showFPS,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showFPS: tt
              })
            }
          }), (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:disableBunnyHopping"),
            checked: qt.disableBunnyHopping,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                disableBunnyHopping: tt
              })
            }
          }), (0, Hj.v)() && (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:showChat"),
            checked: qt.showChat,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showChat: tt
              })
            }
          }), (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:showDebugOverlay"),
            checked: Kt,
            onClick: tt => {
              Nt.e.set({
                showDebugOverlay: tt
              })
            }
          }), rt.featureFlags.useSocialFeatures && (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:showFriendOnlineToasts"),
            checked: qt.showFriendOnlineToasts,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showFriendOnlineToasts: tt
              })
            }
          }), (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:showNewItemIndicator"),
            checked: qt.showNewItemIndicator,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showNewItemIndicator: tt
              })
            }
          }), (0, Vt.jsx)(Yt.e, {
            label: bt("settingsMenu:showTeamSymbols"),
            checked: qt.showTeamSymbols,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showTeamSymbols: tt
              })
            },
            circleInfoText: bt("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      bb = (0, dt.memo)((function() {
        const {
          t: tt
        } = (0, Wt.J)(), {
          soundVolume: jt,
          musicVolume: bt,
          clientEscMenuOptions: dt
        } = (0, Nt.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Vt.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Vt.jsx)(Yt.j, {
            name: tt("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: bt,
            onChange: tt => {
              Nt.e.set({
                musicVolume: Math.round(100 * tt) / 100
              })
            },
            format: tt => tt.toFixed(2)
          }), (0, Vt.jsx)(Yt.j, {
            name: tt("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: jt,
            onChange: tt => {
              Nt.e.set({
                soundVolume: Math.round(100 * tt) / 100
              })
            },
            format: tt => tt.toFixed(2)
          }), (0, Vt.jsx)(Yt.e, {
            label: tt("settingsMenu:showSoundDirections"),
            checked: dt.showSoundDirections,
            onClick: tt => {
              Nt.e.setClientEscMenuOptions({
                showSoundDirections: tt
              })
            },
            circleInfoText: tt("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var db = bt(733),
      qb = bt(1539),
      Kb = bt(3300),
      Wb = bt(3291),
      Db = bt(4748);
    const ab = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Qb() {
      const {
        t: tt
      } = (0, Wt.J)(), jt = (0, Db.e)(), {
        mobilePushNotificationsCanAsk: bt
      } = (0, Nt.m)(["mobilePushNotificationsCanAsk"]), [qt, Kt] = (0, dt.useState)(null), [Dt, Qt] = (0, dt.useState)(!1), [Jt, pt] = (0, dt.useState)(null), [It, Tt] = (0, dt.useState)(!1), nt = (0, dt.useCallback)((() => {
        (0, Kb.c)().then((tt => {
          jt.current && (Kt(tt), Qt(!1))
        })).catch((tt => {
          console.error("Failed to load push notification targets:", tt), jt.current && Qt(!0)
        }))
      }), [jt]), ot = (0, dt.useCallback)((() => {
        (0, Wb.e)().then((tt => {
          jt.current && pt((() => tt))
        }))
      }), [jt]);
      (0, dt.useEffect)((() => {
        nt()
      }), [nt]), (0, dt.useEffect)((() => {
        ot()
      }), [ot, bt]), (0, qb.g)(Kb.i, nt);
      const rt = null === qt ? [] : Object.keys(ab).filter((tt => qt[tt] > 0));
      return (0, Vt.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Vt.jsx)("div", {
          className: "SliderText",
          children: tt("notificationSettings:pushNotifications")
        }), null === qt && Dt && (0, Vt.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: tt("notificationSettings:pushTargetsLoadFailed")
        }), null !== qt && 0 === rt.length && (0, Vt.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: tt("notificationSettings:pushTargetsNone")
        }), rt.length > 0 && (0, Vt.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: rt.map((jt => {
            var bt;
            return (0, Vt.jsx)("li", {
              children: tt(ab[jt], {
                count: null !== (bt = null === qt || void 0 === qt ? void 0 : qt[jt]) && void 0 !== bt ? bt : 0
              })
            }, jt)
          }))
        }), null !== Jt && (0, Vt.jsx)(Ct.f, {
          className: "PushNotificationSettingsButton",
          loading: It,
          onClick: () => {
            Tt(!0), Jt().catch((tt => {
              console.error("Failed to turn on push notifications:", tt)
            })).finally((() => {
              jt.current && (Tt(!1), ot())
            }))
          },
          children: tt("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Cb = bt(3591),
      Jb = bt(3277),
      Vb = bt(2001),
      pb = bt(27);
    async function Ib() {
      return "dailyDropReminderAsked_" + (await Mt.userContextManager.getCurrentUserContext()).whamm
    }

    function Tb(tt) {
      return async function(tt) {
        if (tt.remindersOn || (0, Nt.g)(Nt.e.get("gameState"))) return null;
        const jt = await Ib();
        if (null !== pb.f.getItem(jt)) return null;
        const [bt, dt] = await Promise.all([(0, Wb.e)().catch((tt => (console.error("Couldn't tell whether this device can take push notifications:", tt), null))), nb()]);
        if (null === bt && !dt) return null;
        if (null !== bt && ((0, Jb.d)() || (0, Wb.h)())) return null;
        return {
          askedKey: jt,
          requester: bt
        }
      }(tt).catch((tt => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", tt), null)))
    }

    function nb() {
      return (0, Kb.c)().then((tt => tt.app + tt.browser + tt.msnPlay > 0), (tt => (console.error("Couldn't tell where push notifications reach this account:", tt), !0)))
    }
    async function ob(tt) {
      const jt = (0, Cb.z)({
          remindersOn: !0
        }),
        bt = null === tt ? Promise.resolve() : tt(),
        [dt, qt] = await Promise.allSettled([jt, bt]);
      "rejected" === dt.status && console.error("Failed to turn on Lucky Skin Block reminders:", dt.reason), "rejected" === qt.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", qt.reason), "rejected" !== dt.status && "rejected" !== qt.status || Vb.l.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const rb = {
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
      ib = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Rb(tt) {
      let {
        setting: jt,
        value: bt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)(), Dt = (0, Db.e)(), [Qt, Ct] = (0, dt.useState)(null), [Jt, pt] = (0, dt.useState)(!1), [It, Tt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        "remindersOn" === jt && (0, Wb.e)().then((tt => {
          Dt.current && Tt((() => tt))
        }), (tt => {
          console.error("Couldn't tell whether this device can take push notifications:", tt)
        }))
      }), [jt, Dt]), (0, Vt.jsx)(Yt.e, {
        className: Kt()({
          DailyDropSettingFailed: Jt
        }),
        label: qt(ib[jt].label),
        checked: null !== Qt && void 0 !== Qt ? Qt : bt,
        note: Jt ? qt("dailyDrop:settingFailed") : void 0,
        onClick: tt => {
          null === Qt && (Ct(tt), pt(!1), tt && null !== It && It().catch((tt => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", tt)
          })), (0, Cb.v)("daily_drop.setting", `${ib[jt].reportAs}_${tt?"on":"off"}`), "remindersOn" === jt && Ib().then((tt => {
            pb.f.setItem(tt, !0)
          }), (tt => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", tt)
          })), (0, Cb.z)("hidden" === jt ? {
            hidden: tt
          } : {
            remindersOn: tt
          }).catch((tt => {
            console.error(`Failed to save the Lucky Skin Block's ${jt} setting:`, tt), Dt.current && pt(!0)
          })).finally((() => {
            Dt.current && Ct(null)
          })))
        }
      })
    }
    const zb = (0, dt.memo)((function() {
      const {
        t: tt
      } = (0, Wt.J)(), {
        clientEscMenuOptions: jt
      } = (0, Nt.m)(["clientEscMenuOptions"]), {
        userContext: bt
      } = (0, Tt.d)(), dt = bt.dailyDrop;
      return (0, Vt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [rt.featureFlags.useSocialFeatures && (0, Vt.jsx)(Yt.g, {
          label: tt("notificationSettings:friendRequests"),
          options: db.e.map((jt => ({
            value: jt,
            label: tt(rb[jt].label)
          }))),
          value: jt.friendRequestNotifications,
          onChange: tt => {
            Nt.e.setClientEscMenuOptions({
              friendRequestNotifications: tt
            })
          },
          circleInfoText: (0, Vt.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: db.e.map((jt => (0, Vt.jsxs)("div", {
              children: [(0, Vt.jsx)("b", {
                children: tt(rb[jt].label)
              }), ": ", tt(rb[jt].info)]
            }, jt)))
          })
        }), null !== dt && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)(Rb, {
            setting: "remindersOn",
            value: dt.remindersOn
          }), (0, Vt.jsx)(Rb, {
            setting: "hidden",
            value: dt.hidden
          })]
        }), (0, Vt.jsx)(Qb, {})]
      })
    }));
    var lb = bt(5262),
      Bb = bt(182),
      Yb = bt(319),
      Nb = bt(7629),
      vb = bt(4710),
      Ob = bt(35372),
      Sb = bt(645),
      Mb = bt(19);
    var Hb = bt(670),
      cb = bt(5092);
    const sb = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function mb(tt) {
      return sb.has(tt) ? it.gameBridge.lookup("bY", null) : null
    }

    function eb(tt) {
      if (!(0, Sb.C)(Nt.e.get("clientEscMenuOptions")[tt])) return Nt.e.get("clientEscMenuOptions")[tt];
      const jt = mb(tt);
      return null !== jt ? jt[sb.get(tt)] : pb.f.getItem(tt)
    }

    function Ub(tt, jt) {
      if ("useTouchControls" === tt) return void(0, cb.d)(jt);
      tt in Nt.e.get("clientEscMenuOptions") && Nt.e.setClientEscMenuOptions({
        [tt]: jt
      });
      const bt = mb(tt);
      null !== bt && it.gameBridge.send("setChunkAddDistance", {
        ...bt,
        [sb.get(tt)]: jt
      }), pb.f.setItem(tt, jt)
    }
    var Gb = bt(5173),
      xb = bt(35377),
      hb = bt(35386),
      Zb = bt(5257),
      Pb = bt(35399);

    function ub(tt) {
      var jt, qt, Dt, Qt;
      let {
        minChunkAddDist: Ct,
        getValue: Jt,
        onChange: pt,
        setApplySettingsCallback: It
      } = tt;
      const {
        t: Tt
      } = (0, Wt.J)(), {
        clientEscMenuOptions: ot
      } = (0, Nt.m)(["clientEscMenuOptions", "showDistantNametags"]), it = (0, dt.useRef)(Jt("showFog")), Rt = (0, dt.useRef)(ot.antiAliasing), zt = (0, dt.useRef)(ot.useWebGpu), [lt, Bt] = (0, dt.useState)(null), [Ot, St] = (0, dt.useState)(!1), [Mt, Ht] = (0, dt.useState)((() => (0, vb.g)(rt.featureFlags.settings.canUseShaderPacks))), [ct] = (0, dt.useState)((() => Nt.e.isWebGpuDefaultOff())), [st] = (0, dt.useState)(Yb.o), [mt, et] = (0, dt.useState)(!1);
      (0, dt.useEffect)((() => {
        const tt = () => {
          et((0, hb.p)())
        };
        return tt(), (0, hb.w)(tt)
      }), []), (0, qb.g)("appManagerUpdated|clientEscMenuOptions", (() => {
        et((0, hb.p)())
      }));
      const [Ut] = (0, dt.useState)((() => !0 === pb.f.getItem(cj.rc))), [Gt] = (0, dt.useState)((() => Nt.e.isWebGpuOnStored()));
      (0, dt.useEffect)((() => {
        let tt = !1;
        return (0, rt.hasUsableWebGpuAdapter)().then((async jt => {
          const bt = Ut || Gt,
            dt = !jt && Hb.C && await (0, Pb.f)(bt);
          tt || (Bt(jt || dt), St(dt))
        })), (0, vb.j)(rt.featureFlags.settings.canUseShaderPacks) && (0, Nb.h)().then((async jt => {
          const dt = null !== jt && await async function(tt) {
            const [{
              isShaderPackActive: jt
            }, {
              loadPageShaderPackCompiler: dt
            }] = await Promise.all([bt.e(160).then((() => bt(7620))), Promise.all([bt.e(91), bt.e(157), bt.e(159)]).then((() => bt(7575)))]);
            return jt(tt, await dt())
          }(jt);
          tt || Ht(dt)
        })), () => {
          tt = !0
        }
      }), [Ut, Gt]);
      const xt = (!(Mt && !Ut) || !Ot) && lt,
        ht = function(tt, jt, bt, dt, qt) {
          return (0, Ob.d)(bt, dt) && !0 === jt ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== jt ? "settingsMenu:newWebGpu" : qt ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: tt && !1 !== jt,
            disabled: !0 !== jt
          }
        }(ot.useWebGpu, xt, Mt, ct, st),
        Zt = (ot.useWebGpu || (0, Ob.d)(Mt, ct)) && Mt && !0 === xt,
        Pt = (0, nt.h)("lightingOverride"),
        ut = !(0, Sb.C)(Pt);
      let gt = "settingsMenu:enableLighting";
      ut && (gt = Pt ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Xt = tt => {
          var jt, bt, dt;
          const qt = null !== (jt = tt.showFog) && void 0 !== jt ? jt : Jt("showFog"),
            Kt = null !== (bt = tt.antiAliasing) && void 0 !== bt ? bt : ot.antiAliasing,
            Wt = null !== (dt = tt.useWebGpu) && void 0 !== dt ? dt : ot.useWebGpu,
            Dt = !Hb.C && qt !== it.current || Kt !== Rt.current || Wt !== zt.current;
          It(Dt ? () => Yt.m : null)
        },
        Et = (0, nt.h)("fogChunkDistanceOverride"),
        Ft = (0, nt.h)("fogBlockDistanceOverride"),
        yt = !(0, Sb.C)(Et) || !(0, Sb.C)(Ft),
        Lt = yt ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [kt, ft] = (0, lb.f)(Ct),
        [wt, At] = (0, Zb.f)(Ct),
        tj = Tt("settingsMenu:chunkLoadDistanceDeviceLimit"),
        jj = wt < kt,
        bj = Math.min(null !== (jt = Jt("chunkHorizAddDist")) && void 0 !== jt ? jt : Ct[0], wt),
        dj = !yt && function(tt, jt) {
          return !0 === tt.showFog && tt.fogChunkDistance > jt
        }(ot, bj);
      return (0, Vt.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Vt.jsx)(Yt.j, {
          name: Tt("settingsMenu:horizontalChunkLoadDistance"),
          min: Ct[0],
          max: kt,
          selectableMax: wt,
          cappedNote: tj,
          step: 1,
          initValue: bj,
          onChange: tt => {
            !0 === Jt("showFog") && tt < Jt("fogChunkDistance") && pt("fogChunkDistance", tt), pt("chunkHorizAddDist", tt), Mb.k.kC("updatedChunkLoadDist")
          },
          circleInfoText: Tt("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Vt.jsx)(Yt.j, {
          name: Tt("settingsMenu:verticalChunkLoadDistance"),
          min: Ct[1],
          max: ft,
          selectableMax: At,
          cappedNote: jj ? void 0 : tj,
          step: 1,
          initValue: Math.min(null !== (qt = Jt("chunkVertAddDist")) && void 0 !== qt ? qt : Ct[1], At),
          onChange: tt => {
            pt("chunkVertAddDist", tt), Mb.k.kC("updatedChunkLoadDist")
          },
          circleInfoText: Tt("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Vt.jsx)(Yt.e, {
          label: Tt("settingsMenu:chunkFadeIn"),
          checked: ot.chunkFadeIn,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              chunkFadeIn: tt
            })
          },
          circleInfoText: Tt("settingsMenu:chunkFadeInInfo")
        }), vt.devTools.supports("chunkBorders") && (0, Vt.jsx)(Yt.e, {
          label: Tt("settingsMenu:showChunkBorders"),
          checked: ot.showChunkBorders,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              showChunkBorders: tt
            })
          },
          circleInfoText: Tt("settingsMenu:showChunkBordersInfo")
        }), (0, Vt.jsx)(Yt.e, {
          label: Tt(gt),
          checked: ot.enableLighting,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              enableLighting: tt
            })
          },
          disabled: ut
        }), (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vt.jsx)(Yt.e, {
            label: Tt(Lt),
            checked: ot.showFog,
            onClick: tt => {
              Xt({
                showFog: tt
              }), Nt.e.setClientEscMenuOptions({
                showFog: tt
              })
            },
            disabled: yt,
            className: Kt()({
              SettingBoxWarning: dj
            })
          }), (0, Vt.jsx)(Yt.j, {
            name: Tt("settingsMenu:fogChunkDistance"),
            min: Ct[0],
            max: Bb.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Dt = ot.fogChunkDistance) && void 0 !== Dt ? Dt : Ct[0],
            onChange: tt => {
              Nt.e.setClientEscMenuOptions({
                fogChunkDistance: tt
              }), Mb.k.kC("fogChunkDistanceChanged", tt)
            },
            circleInfoText: Tt("settingsMenu:fogChunkDistanceInfo"),
            disabled: yt || !1 === Jt("showFog"),
            className: Kt()({
              SettingBoxWarning: dj
            })
          }), dj && (0, Vt.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Tt("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !Hb.C && (0, Vt.jsx)(Yt.e, {
          label: Tt(Zt ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !Zt && ot.disableTexAtlas,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              disableTexAtlas: tt
            })
          },
          circleInfoText: Tt("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: Zt
        }), (0, Vt.jsx)(Yt.j, {
          name: Tt("settingsMenu:fieldOfView"),
          min: 50,
          max: 160,
          step: 1,
          initValue: ot.cameraFOV,
          onChange: tt => {
            Nt.e.setClientEscMenuOptions({
              cameraFOV: tt
            })
          }
        }), (0, Vt.jsx)(Yt.e, {
          label: Tt("settingsMenu:disableViewBobbing"),
          checked: ot.disableBobbing,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              disableBobbing: tt
            })
          },
          circleInfoText: Tt("settingsMenu:disableViewBobbingInfo")
        }), (0, Vt.jsx)(Yt.e, {
          label: Tt("settingsMenu:antiAliasing"),
          checked: ot.antiAliasing,
          onClick: tt => {
            Xt({
              antiAliasing: tt
            }), (0, Gb.e)("antiAliasing"), Nt.e.setClientEscMenuOptions({
              antiAliasing: tt
            })
          },
          circleInfoText: Tt("settingsMenu:antiAliasingInfo")
        }), (0, Vt.jsx)(Yt.j, {
          name: Tt("settingsMenu:pixelScale"),
          min: 1,
          max: 8,
          step: 1,
          initValue: null !== (Qt = ot.pixelScale) && void 0 !== Qt ? Qt : 1,
          onChange: tt => {
            (tt !== Nt.e.get("clientEscMenuOptions").pixelScale || (0, hb.o)()) && (0, Gb.e)("pixelScale"), Nt.e.setClientEscMenuOptions({
              pixelScale: tt
            })
          },
          circleInfoText: Tt("settingsMenu:pixelScaleInfo"),
          note: mt ? Tt("settingsMenu:pixelScaleLowered") : void 0,
          format: tt => `${tt}x`
        }), (0, Vt.jsx)(Yt.e, {
          label: Tt("settingsMenu:pixelSmoothing"),
          checked: ot.pixelSmoothing,
          onClick: tt => {
            Nt.e.setClientEscMenuOptions({
              pixelSmoothing: tt
            })
          },
          circleInfoText: Tt("settingsMenu:pixelSmoothingInfo")
        }), Hb.C && (0, Vt.jsx)(Yt.e, {
          label: Tt("settingsMenu:distantNametags"),
          checked: (0, xb.d)(),
          onClick: tt => {
            Nt.e.set({
              showDistantNametags: tt
            })
          },
          circleInfoText: Tt("settingsMenu:distantNametagsInfo")
        }), (0, Vt.jsx)(Yt.e, {
          label: Tt(ht.translationKey),
          checked: ht.checked,
          onClick: tt => {
            Xt({
              useWebGpu: tt
            }), Nt.e.setClientEscMenuOptions({
              useWebGpu: tt
            })
          },
          circleInfoText: Tt("settingsMenu:newWebGpuInfo"),
          disabled: ht.disabled
        })]
      })
    }
    var gb = bt(5170),
      Xb = bt(10019),
      Eb = bt(35406),
      Fb = bt(10032),
      yb = bt(10092),
      Lb = bt(35412);
    const kb = {
        color: 16777215,
        name: "white"
      },
      fb = {
        color: 0,
        name: "black"
      },
      wb = [kb, {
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
      }, fb],
      Ab = [fb, kb];

    function td(tt) {
      return `${tt} px`
    }

    function jd(tt) {
      return `${tt}%`
    }

    function bd(tt) {
      let {
        settings: jt,
        onChange: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)(), qt = (tt, dt) => {
        bt((0, Lb.z)(jt, tt, dt))
      }, Kt = function(tt, bt) {
        let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : td;
        const {
          min: Kt,
          max: Wt,
          step: Dt
        } = Lb.d[tt];
        return (0, Vt.jsx)(Yt.j, {
          name: bt,
          min: Kt,
          max: Wt,
          step: Dt,
          initValue: jt[tt],
          format: dt,
          onChange: jt => {
            qt(tt, jt)
          }
        }, tt)
      }, Dt = (tt, bt, Kt) => (0, Vt.jsx)(yb.b, {
        label: tt,
        value: (0, Lb.o)(jt[bt]),
        swatches: Kt.map((tt => {
          let {
            color: jt,
            name: bt
          } = tt;
          return {
            colour: (0, Lb.o)(jt),
            label: dt(`crosshairSettings:color_${bt}`)
          }
        })),
        customLabel: dt("crosshairSettings:customColor"),
        onChange: tt => {
          const jt = (0, Lb.t)(tt);
          null !== jt && qt(bt, jt)
        }
      }), Qt = ["lines", "dot", "circle"].filter((tt => jt[tt])), Ct = (tt, bt, dt) => (0, Vt.jsx)(Yt.e, {
        label: bt,
        checked: jt[tt],
        disabled: 1 === Qt.length && Qt[0] === tt,
        circleInfoText: dt,
        onClick: jt => {
          qt(tt, jt)
        }
      }, tt), Jt = "shapes" === jt.style;
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [(0, Vt.jsx)(Yt.g, {
          label: dt("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: dt("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: dt("crosshairSettings:styleShapes")
          }],
          value: jt.style,
          onChange: tt => {
            qt("style", tt)
          }
        }), Dt(dt("crosshairSettings:color"), "color", wb), Kt("opacity", dt("crosshairSettings:opacity"), jd), !Jt && Kt("size", dt("crosshairSettings:size"), jd), Jt && (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ct("lines", dt("crosshairSettings:lines")), jt.lines && Kt("lineLength", dt("crosshairSettings:lineLength")), jt.lines && Kt("lineThickness", dt("crosshairSettings:lineThickness")), jt.lines && Kt("gap", dt("crosshairSettings:gap")), jt.lines && Ct("tStyle", dt("crosshairSettings:tStyle"))]
        }), Jt && (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ct("dot", dt("crosshairSettings:dot")), jt.dot && Kt("dotSize", dt("crosshairSettings:dotSize"))]
        }), Jt && (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ct("circle", dt("crosshairSettings:circle")), jt.circle && Kt("circleRadius", dt("crosshairSettings:circleRadius")), jt.circle && Kt("circleThickness", dt("crosshairSettings:circleThickness"))]
        }), (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Kt("outline", dt("crosshairSettings:outline"), (tt => tt > 0 ? td(tt) : dt("crosshairSettings:off"))), jt.outline > 0 && Dt(dt("crosshairSettings:outlineColor"), "outlineColor", Ab)]
        }), Ct("growOnClick", dt("crosshairSettings:growOnClick")), Jt && Ct("forGuns", dt("crosshairSettings:forGuns"), dt("crosshairSettings:forGunsInfo"))]
      })
    }
    var dd = bt(64),
      qd = bt(1308),
      Kd = bt(13903),
      Wd = bt(15089),
      Dd = bt(16556),
      Qd = bt(17044);
    const Cd = ["sky", "grass", "stone", "sand", "snow", "night"],
      Jd = "4rem";

    function Vd(tt) {
      return {
        backgroundImage: `url(${tt})`,
        backgroundSize: `${Jd} ${Jd}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function pd(tt) {
      return {
        ...(() => {
          switch (tt) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Vd(Kd);
            case "stone":
              return Vd(Wd);
            case "sand":
              return Vd(Dd);
            case "snow":
              return Vd(Qd);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Id(tt) {
      return Object.freeze({
        ...Lb.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...tt
      })
    }
    const Td = [{
        id: "default",
        settings: Lb.h
      }, {
        id: "cross",
        settings: Id({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Id({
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
        settings: Id({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Id({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Id({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Id({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Id({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      nd = ["growOnClick", "forGuns"];
    var od = bt(35420);

    function rd(tt) {
      let {
        label: jt,
        selected: bt,
        onClick: dt,
        className: qt,
        style: Wt,
        children: Dt
      } = tt;
      return (0, Vt.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": bt,
        title: jt,
        "aria-label": jt,
        "data-pad-focusable": !0,
        className: Kt()("CrosshairBackdropSwatch", qt, {
          Selected: bt
        }),
        style: Wt,
        onClick: dt,
        children: Dt
      })
    }

    function Rd(tt) {
      let {
        backdrop: jt,
        onChange: bt,
        game: dt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": qt("crosshairSettings:background"),
        children: [dt && (0, Vt.jsx)(rd, {
          label: qt("crosshairSettings:bg_game"),
          selected: dt.selected,
          onClick: dt.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Vt.jsx)(Dt.d, {
            name: "cube"
          })
        }), Cd.map((tt => (0, Vt.jsx)(rd, {
          label: qt(`crosshairSettings:bg_${tt}`),
          selected: !(null !== dt && void 0 !== dt && dt.selected) && tt === jt,
          style: pd(tt),
          onClick: () => {
            bt(tt)
          }
        }, tt)))]
      })
    }

    function zd(tt) {
      let {
        settings: jt,
        touch: bt,
        backdrop: dt,
        onChange: qt
      } = tt;
      const {
        t: Dt
      } = (0, Wt.J)(), Qt = function(tt) {
        var jt;
        return null !== (jt = Td.find((jt => (0, Lb.x)(jt.settings, tt, nd)))) && void 0 !== jt ? jt : null
      }(jt);
      return (0, Vt.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Dt("crosshairSettings:presets"),
        children: Td.map((tt => {
          const Wt = (null === Qt || void 0 === Qt ? void 0 : Qt.id) === tt.id;
          return (0, Vt.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Wt,
            "data-pad-focusable": !0,
            className: Kt()("CrosshairPreset", {
              Selected: Wt
            }),
            onClick: () => {
              qt(function(tt, jt) {
                return {
                  ...jt.settings,
                  growOnClick: tt.growOnClick,
                  forGuns: tt.forGuns
                }
              }(jt, tt))
            },
            children: [(0, Vt.jsx)("div", {
              className: "CrosshairPresetStage",
              style: pd(dt),
              children: (0, Vt.jsx)(od.d, {
                settings: tt.settings,
                touch: bt,
                inPreview: !0
              })
            }), (0, Vt.jsx)("div", {
              className: "CrosshairPresetName",
              children: Dt(`crosshairSettings:preset_${tt.id}`)
            })]
          }, tt.id)
        }))
      })
    }
    var ld = bt(1805);

    function Bd(tt, jt) {
      const [bt, qt] = (0, dt.useState)(!1), Kt = () => {
        qt(!1)
      }, [Wt, Dt] = (0, dt.useState)(!1), Qt = (0, dt.useRef)({
        growOnClick: tt.growOnClick,
        forGuns: tt.forGuns
      });
      (0, dt.useEffect)((() => {
        const jt = Qt.current;
        Qt.current = {
          growOnClick: tt.growOnClick,
          forGuns: tt.forGuns
        }, (tt.growOnClick && !jt.growOnClick || tt.forGuns && !jt.forGuns) && Dt(!0)
      }), [tt.growOnClick, tt.forGuns]), (0, dt.useEffect)((() => {
        if (!Wt) return;
        const tt = setTimeout((() => {
          Dt(!1)
        }), 600);
        return () => {
          clearTimeout(tt)
        }
      }), [Wt]);
      const Ct = bt || Wt;
      return {
        view: {
          pressed: Ct,
          spread: Ct && tt.forGuns && !tt.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: tt => {
            !tt.target.closest(jt) && (0, ld.b)(tt.currentTarget, tt.pointerId) && qt(!0)
          },
          onPointerUp: Kt,
          onPointerCancel: Kt,
          onLostPointerCapture: Kt
        }
      }
    }

    function Yd(tt) {
      let {
        settings: jt,
        touch: bt,
        backdrop: dt,
        className: qt,
        children: Wt,
        label: Dt
      } = tt;
      const Qt = Bd(jt, ".CrosshairStageControls");
      return (0, Vt.jsxs)("div", {
        className: Kt()("CrosshairStage", qt),
        style: pd(dt),
        ...Qt.handlers,
        children: [(0, Vt.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Dt,
          children: (0, Vt.jsx)(od.d, {
            settings: jt,
            touch: bt,
            inPreview: !0,
            ...Qt.view
          })
        }), Wt]
      })
    }
    const Nd = "crosshairFullScreen";

    function vd(tt) {
      let {
        settings: jt,
        touch: bt,
        backdrop: qt,
        onBackdrop: Qt,
        inGame: Jt,
        onChange: pt,
        onClose: It
      } = tt;
      const {
        t: Tt
      } = (0, Wt.J)(), nt = (0, dt.useRef)(null);
      (0, qd.m)("popup", nt, It),
      function(tt) {
        const jt = (0, dt.useRef)(tt);
        jt.current = tt, (0, dt.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Nd]: !0
          }, "");
          let tt = !1;
          const bt = () => {
            tt = !0, jt.current()
          };
          return window.addEventListener("popstate", bt), () => {
            var jt;
            window.removeEventListener("popstate", bt), !tt && null !== (jt = window.history.state) && void 0 !== jt && jt[Nd] && window.history.back()
          }
        }), [])
      }(It);
      const ot = (0, dt.useRef)(It);
      ot.current = It, (0, dt.useEffect)((() => {
        function tt(tt) {
          "Escape" === tt.key && (tt.stopPropagation(), ot.current())
        }
        return window.addEventListener("keydown", tt, !0), () => {
          window.removeEventListener("keydown", tt, !0)
        }
      }), []);
      const rt = Bd(jt, ".CrosshairFullScreenPanel"),
        [it, Rt] = (0, dt.useState)(!0),
        zt = it && Jt;
      (0, dt.useEffect)((() => {
        if (zt) return Nt.e.set({
          crosshairGameView: !0
        }), () => {
          Nt.e.set({
            crosshairGameView: !1
          })
        }
      }), [zt]);
      const [lt, Bt] = (0, dt.useState)(!0);
      return (0, dd.createPortal)((0, Vt.jsxs)("div", {
        ref: nt,
        className: "CrosshairFullScreen",
        style: zt ? void 0 : pd(qt),
        ...rt.handlers,
        children: [(0, Vt.jsx)(od.d, {
          settings: jt,
          touch: bt,
          inEditor: !0,
          ...rt.view
        }), (0, Vt.jsxs)("div", {
          className: Kt()("CrosshairFullScreenPanel", {
            Collapsed: !lt
          }),
          children: [(0, Vt.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Vt.jsx)(Rd, {
              backdrop: qt,
              onChange: tt => {
                Rt(!1), Qt(tt)
              },
              game: Jt ? {
                selected: zt,
                onSelect: () => {
                  Rt(!0)
                }
              } : void 0
            }), (0, Vt.jsx)(Ct.P, {
              className: "CrosshairPanelToggle",
              ariaLabel: Tt(lt ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Bt(!lt)
              },
              children: (0, Vt.jsx)(Dt.d, {
                name: lt ? "caret-up" : "pen"
              })
            }), (0, Vt.jsx)(Ct.f, {
              className: "CrosshairFullScreenDone",
              onClick: It,
              padDefaultFocus: !0,
              children: Tt("crosshairSettings:done")
            })]
          }), lt && (0, Vt.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Vt.jsx)(zd, {
              settings: jt,
              touch: bt,
              backdrop: qt,
              onChange: pt
            }), (0, Vt.jsx)(bd, {
              settings: jt,
              onChange: pt
            })]
          })]
        })]
      }), document.body)
    }
    var Od = bt(3753),
      Sd = bt(35426);

    function Md(tt) {
      let {
        settings: jt,
        onChange: bt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)(), Qt = (0, Sd.h)(jt), [Jt, pt] = (0, Od.l)(), [It, Tt] = (0, dt.useState)(!1), nt = (0, dt.useRef)(null), [ot, rt] = (0, Od.l)(), [it, Rt] = (0, dt.useState)(!1);
      return (0, Vt.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Vt.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Vt.jsxs)(Ct.P, {
            className: Kt()("CrosshairCopy", {
              ActiveSecondaryButton: Jt
            }),
            onClick: () => {
              (0, Od.h)(Qt, {
                useShareSheet: !1,
                onOutcome: tt => {
                  Tt("failed" === tt), "copied" === tt && pt()
                }
              })
            },
            children: [(0, Vt.jsx)(Dt.d, {
              name: Jt ? "check" : "copy"
            }), " ", qt(Jt ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Vt.jsx)(lt.c, {
            className: "CrosshairPaste",
            domRef: nt,
            ariaLabel: qt("crosshairSettings:paste"),
            placeholderText: qt("crosshairSettings:paste"),
            onValueChange: tt => {
              const jt = (0, Sd.f)(tt);
              Rt(!jt && tt.trim().length >= Sd.c), jt && (bt(jt), nt.current.value = "", rt())
            }
          })]
        }), It && (0, Vt.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Qt,
          "aria-label": qt("crosshairSettings:copy"),
          onFocus: tt => {
            tt.currentTarget.select()
          }
        }), (0, Vt.jsxs)("div", {
          "aria-live": "polite",
          children: [it && (0, Vt.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: qt("crosshairSettings:pasteInvalid")
          }), ot && !it && (0, Vt.jsx)("div", {
            className: "CrosshairShareNote",
            children: qt("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Hd = bt(35434);
    let cd = "sky";

    function sd(tt) {
      let {
        showing: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), {
        isTouchScreen: qt,
        gameState: Kt,
        clientEscMenuOptions: Qt
      } = (0, Nt.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Jt = (0, Hd.e)(), [pt, It] = (0, dt.useState)(cd), Tt = tt => {
        cd = tt, It(tt)
      }, [nt, ot] = (0, dt.useState)(!1);
      return (0, dt.useEffect)((() => {
        jt || ot(!1)
      }), [jt]), (0, Vt.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Vt.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Vt.jsx)(Yd, {
            className: "CrosshairPreviewStage",
            settings: Jt,
            touch: qt,
            backdrop: pt,
            label: bt("crosshairSettings:preview"),
            children: (0, Vt.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Vt.jsx)(Rd, {
                backdrop: pt,
                onChange: Tt
              }), (0, Vt.jsxs)(Ct.P, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  ot(!0)
                },
                children: [(0, Vt.jsx)(Dt.d, {
                  name: "expand"
                }), " ", bt("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Vt.jsx)("div", {
          className: "SettingBox",
          children: (0, Vt.jsx)(zd, {
            settings: Jt,
            touch: qt,
            backdrop: pt,
            onChange: Hd.c
          })
        }), (0, Vt.jsx)(Md, {
          settings: Jt,
          onChange: Hd.c
        }), qt && (0, Vt.jsx)(Fb.d, {
          note: (0, Eb.e)(qt, Qt.touchActionButtons) ? bt("crosshairSettings:touchNote") : void 0
        }), (0, Vt.jsx)(bd, {
          settings: Jt,
          onChange: Hd.c
        }), nt && (0, Vt.jsx)(vd, {
          settings: Jt,
          touch: qt,
          backdrop: pt,
          onBackdrop: Tt,
          inGame: "inGame" === Kt,
          onChange: Hd.c,
          onClose: () => {
            ot(!1)
          }
        })]
      })
    }
    var md = bt(10026),
      ed = bt(1506),
      Ud = bt(5919),
      Gd = bt(35441),
      xd = bt(4942),
      hd = bt(2110),
      Zd = bt(742);
    const Pd = (0, dt.memo)((function() {
      const {
        clientEscMenuOptions: tt
      } = (0, Nt.m)(["clientEscMenuOptions"]), {
        recording: jt,
        clipping: bt,
        hasClipBuffer: qt
      } = (0, kj.g)("replayRecorder"), Wt = (0, kj.f)("connectedGame", (tt => tt.replay)), Dt = (0, xd.k)(), Qt = !1 === (0, nt.h)("canRecordReplays");
      (0, dt.useEffect)((() => {
        it.gameBridge.send("setRecorderPrefs", {
          clipping: tt.enableClipping,
          clipSeconds: tt.clipDurationSeconds
        })
      }), [tt.enableClipping, tt.clipDurationSeconds]);
      const Jt = Dt || Wt,
        pt = !Jt && !Qt,
        It = jt || pt,
        Tt = pt,
        ot = Tt && bt && !jt;

      function rt() {
        It && it.gameBridge.send("toggleRecording", null)
      }
      return (0, Vt.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Vt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: jt ? (0, Vt.jsxs)(Vt.Fragment, {
              children: [(0, Vt.jsxs)(Ct.H, {
                className: "ReplayViewerCategoryButton",
                onClick: rt,
                disabled: !It,
                children: [(0, Vt.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Vt.jsx)(hd.c, {
                  noaAction: "recordGame"
                })]
              }), (0, Vt.jsx)(Gd.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Vt.jsxs)(Ct.f, {
              className: "ReplayViewerCategoryButton",
              onClick: rt,
              disabled: !It,
              children: [(0, Vt.jsx)("span", {
                children: "Start Recording"
              }), (0, Vt.jsx)(hd.c, {
                noaAction: "recordGame"
              })]
            })
          }), Qt && (0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Jt && !jt && (0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Vt.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vt.jsx)(Yt.e, {
            label: "Enable clipping",
            checked: tt.enableClipping,
            disabled: !Tt,
            onClick: function(tt) {
              Tt && Nt.e.setClientEscMenuOptions({
                enableClipping: tt
              })
            },
            className: Kt()({
              SettingBoxDisabled: !Tt
            })
          }), (0, Vt.jsx)(Yt.j, {
            name: "Clip duration (seconds)",
            min: Zd.k,
            max: Zd.g,
            step: Zd.c,
            initValue: tt.clipDurationSeconds,
            onChange: function(tt) {
              Nt.e.setClientEscMenuOptions({
                clipDurationSeconds: tt
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Tt || !tt.enableClipping
          })]
        }), (0, Vt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vt.jsxs)(Ct.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              ot && it.gameBridge.send("saveClip", null)
            },
            disabled: !ot,
            children: [(0, Vt.jsx)("span", {
              children: "Record clip"
            }), (0, Vt.jsx)(hd.c, {
              noaAction: "recordClip"
            })]
          }), tt.enableClipping && !qt && Tt && !jt && (0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), jt && (0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Vt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vt.jsxs)(Ct.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, xd.j)(!0), Nt.e.set({
                openEverythingMenuName: null
              })
            },
            disabled: Dt,
            children: [(0, Vt.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Vt.jsx)(hd.c, {
              noaAction: "replayViewerOpen"
            })]
          }), Dt && (0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Vt.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vt.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Vt.jsx)("iframe", {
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
    var ud = bt(2031);
    const gd = {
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
        icon: () => (0, Vt.jsx)("svg", {
          className: "svg-inline--fa",
          viewBox: "0 0 640 512",
          "aria-hidden": "true",
          children: (0, Vt.jsx)("path", {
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
      JI: {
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

    function Xd() {
      return Promise.all([bt.e(91), bt.e(157), bt.e(156), bt.e(153)]).then((() => bt(42899))).then((tt => ({
        default: tt.ShaderPackCategory
      })), (tt => (console.error("Failed to load the shader pack settings", tt), {
        default: Ed
      })))
    }

    function Ed() {
      const {
        t: tt
      } = (0, Wt.J)();
      return (0, Vt.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: tt("shaderPack:tabLoadFailed")
      })
    }
    var Fd = bt(1490),
      yd = bt(175);
    const Ld = /party\s*voice/i;
    let kd = !1;

    function fd(tt) {
      return Object.keys(tt).some((tt => tt.startsWith("__reactFiber$")))
    }
    const wd = ".MenuSideBarBody, .MenuSideBarSection";

    function Ad(tt) {
      var jt;
      return (null !== (jt = tt.textContent) && void 0 !== jt ? jt : "").replace(/\s+/g, " ").trim()
    }

    function tq(tt) {
      for (const jt of function(tt) {
          const jt = new Set;
          for (const bt of tt.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) jt.add(bt);
          for (const bt of [tt, ...tt.querySelectorAll(wd)])
            for (const tt of bt.children) jt.add(tt);
          return [...jt]
        }(tt))
        if (!fd(jt) || !jt.matches(wd) && Ld.test(Ad(jt))) return jt;
      return null
    }

    function jq(tt) {
      return tt.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const bq = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function dq(tt) {
      const jt = document.createTreeWalker(tt, NodeFilter.SHOW_TEXT, {
        acceptNode: tt => {
          var jt, bt;
          return bq.has(null !== (jt = null === (bt = tt.parentElement) || void 0 === bt ? void 0 : bt.tagName.toUpperCase()) && void 0 !== jt ? jt : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Kt = jt.nextNode(); null !== Kt; Kt = jt.nextNode()) {
        var bt;
        const tt = (null !== (bt = Kt.textContent) && void 0 !== bt ? bt : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== tt) {
          var dt, qt;
          return (null !== (dt = null === (qt = tt.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === qt ? void 0 : qt[0]) && void 0 !== dt ? dt : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function qq(tt, jt) {
      const bt = jq(jt).slice(0, 40) || "blank";
      return `${(jq(tt.toLowerCase())||"none").slice(0,Math.max(23,yd.W-1-bt.length))}:${bt}`.slice(0, yd.W)
    }
    const Kq = (0, dt.lazy)((() => bt.e(309).then((() => bt(42882))).then((tt => ({
        default: tt.BloxdInformation
      }))))),
      Wq = (0, dt.lazy)(Xd);

    function Dq(tt) {
      return tt ? "general" : "account"
    }
    const aq = new Map,
      Qq = (0, dt.memo)((function(tt) {
        let {
          show: jt,
          setBeforeResumeCallback: bt
        } = tt;
        (0, ot.c)();
        const {
          gameState: qt,
          openSettingsCategory: Kt
        } = (0, Nt.m)(["gameState", "openSettingsCategory"]), {
          userContext: Qt
        } = (0, Tt.d)(), {
          t: Jt
        } = (0, Wt.J)(), lt = (0, It.c)(), Bt = (0, nt.h)("minChunkAddDist"), Yt = "inGame" === qt, [vt, Mt] = (0, dt.useState)(Dq(Yt)), [Ht, ct] = (0, dt.useState)(null), [st, mt] = (0, dt.useState)([]), et = (0, dt.useRef)(function() {
          const tt = new Date,
            jt = 6 * (tt.getMonth() + tt.getDate()) % cj.D.length;
          return [...cj.D, ...cj.D].slice(jt, jt + 6)
        }()), Ut = (0, dt.useRef)(null), Gt = (0, dt.useRef)(null), xt = (0, qb.j)(ed.l, (0, ed.e)()), ht = Object.keys(gd).filter((tt => {
          switch (tt) {
            case "replayViewer":
              return Yt;
            case "developerTools":
              return Qt.playerHasRank("developer") || !1;
            case "texturePack":
              return rt.featureFlags.settings.canChangeTexturePack;
            case "JI":
              return rt.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return rt.featureFlags.useSocialFeatures || null !== Qt.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== St.siteUsed;
            case "controller":
              return rt.featureFlags.useControllerSupport && (xt || "controller" === vt);
            default:
              return !0
          }
        }));
        (0, qb.g)("toggleFullCoordinateOverlay", (() => {
          const tt = eb("showCoordinates") && eb("showChunkCoordinates") && eb("showFPS");
          Ub("showCoordinates", !tt), Ub("showChunkCoordinates", !tt), Ub("showFPS", !tt), lt()
        })), (0, qb.g)("updatedChunkLoadDist", (() => {
          lt()
        })), (0, dt.useEffect)((() => {
          if (ct(null), null === Nt.e.get("openSettingsCategory")) {
            const tt = (0, Fd.i)() ? aq.get(Yt) : void 0;
            Mt(tt && ht.includes(tt) ? tt : Dq(Yt))
          }
        }), [jt]), (0, dt.useEffect)((() => {
          if (jt && Gt.current) return function(tt) {
            if (kd) return () => {};
            let jt = null,
              bt = null;
            const dt = () => {
                var tt;
                null !== bt && (clearTimeout(bt), bt = null), null === (tt = jt) || void 0 === tt || tt.disconnect(), jt = null
              },
              qt = () => {
                const jt = tq(tt);
                null !== jt && (kd = !0, dt(), (0, oj.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: qq(window.location.hostname, dq(jt))
                }))
              };
            return bt = setTimeout((() => {
              bt = null, qt(), kd || (jt = new MutationObserver(qt), jt.observe(tt, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), dt
          }(Gt.current)
        }), [jt]), (0, dt.useEffect)((() => {
          null !== Kt && (Mt(Kt), aq.set(Yt, Kt), Nt.e.set({
            openSettingsCategory: null
          }))
        }), [Kt, Yt]), (0, dt.useLayoutEffect)((() => {
          Ut.current && (Ut.current.scrollTop = 0)
        }), [vt, jt]), (0, dt.useEffect)((() => {
          "updateLog" === vt && (0, zt.b)().then(mt)
        }), [vt]), (0, dt.useEffect)((() => {
          if ((0, Sb.C)(Bt)) return;
          const [tt, jt] = (0, gb.f)(), [bt, dt] = (0, lb.f)(Bt), qt = (0, ud.h)(Bt[0], tt, bt), Kt = (0, ud.h)(Bt[1], jt, dt);
          it.gameBridge.send("setChunkAddDistance", {
            horizontal: qt,
            vertical: Kt
          })
        }), [Bt]);
        const Zt = (0, dt.useCallback)((async () => {
          Ht && (await Ht(), ct(null))
        }), [Ht]);

        function Pt() {
          Nt.e.set({
            openEverythingMenuName: null
          })
        }
        return (0, dt.useEffect)((() => {
          bt((() => Zt))
        }), [Zt, bt]), (0, Vt.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: jt ? {} : {
            display: "none"
          },
          children: [(0, Vt.jsx)("div", {
            ref: Gt,
            className: "MenuSideBar",
            children: (0, Vt.jsx)("div", {
              className: "MenuSideBarBody",
              children: (0, Vt.jsx)(pt, {
                items: ht.map((tt => {
                  const jt = gd[tt].icon;
                  return {
                    id: tt,
                    faIcon: "string" === typeof jt ? jt : void 0,
                    iconElement: "string" === typeof jt ? void 0 : (0, Vt.jsx)(jt, {}),
                    title: Jt(gd[tt].displayName),
                    redDot: !1
                  }
                })),
                selectedItemId: vt,
                onClick: tt => {
                  !async function(tt) {
                    await Zt(), Mt(tt), aq.set(Yt, tt)
                  }(tt)
                }
              })
            })
          }), (0, Vt.jsxs)("div", {
            ref: Ut,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === vt && (0, Vt.jsx)(Xj, {
              showing: jt,
              inGame: Yt
            }), "general" === vt && (0, Vt.jsx)(jb, {
              inGame: Yt
            }), "audio" === vt && (0, Vt.jsx)(bb, {}), "notifications" === vt && (0, Vt.jsx)(zb, {}), "graphics" === vt && (0, Vt.jsx)(ub, {
              minChunkAddDist: null !== Bt && void 0 !== Bt ? Bt : [2, 2],
              getValue: eb,
              onChange: Ub,
              setApplySettingsCallback: ct
            }), "controls" === vt && (0, Vt.jsx)(Xb.i, {}), "crosshair" === vt && (0, Vt.jsx)(sd, {
              showing: jt
            }), "controller" === vt && rt.featureFlags.useControllerSupport && (0, Vt.jsx)(md.e, {}), rt.featureFlags.settings.canChangeTexturePack && "texturePack" === vt && (0, Vt.jsx)(Ud.c, {
              setApplySettingsCallback: ct
            }), rt.featureFlags.settings.canUseShaderPacks && "JI" === vt && (0, Vt.jsx)(dt.Suspense, {
              fallback: null,
              children: (0, Vt.jsx)(Wq, {
                setApplySettingsCallback: ct
              })
            }), "updateLog" === vt && (0, Vt.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Vt.jsx)("div", {
                className: "UpdateLogsContainer",
                children: st.map(((tt, jt) => (0, Vt.jsx)(Rt.b, {
                  updateLog: tt,
                  index: jt,
                  close: Pt
                }, jt)))
              })
            }), "information" === vt && (0, Vt.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Vt.jsx)(dt.Suspense, {
                fallback: null,
                children: (0, Vt.jsx)(Kq, {})
              })
            }), "alternativeDomains" === vt && (0, Vt.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Vt.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Jt("settingsMenu:unblockedDomainsDescription")
              }), (0, Vt.jsx)("div", {
                className: "AlternativeDomainsList",
                children: et.current.map((tt => (0, Vt.jsxs)(Ct.f, {
                  onClick: () => {
                    window.open(`https://${tt}`)
                  },
                  children: [(0, Vt.jsx)(Dt.d, {
                    name: "arrow-up-right-from-square"
                  }), " ", tt]
                }, tt)))
              })]
            }), "replayViewer" === vt && (0, Vt.jsx)(Pd, {}), "developerTools" === vt && (0, Vt.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Vt.jsx)(Ot, {
                setApplySettingsCallback: ct
              })
            }), null !== Ht && (0, Vt.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Vt.jsx)(Ct.f, {
                className: "SettingsMenuRightFooterButton",
                onClick: Zt,
                children: Jt("general:apply")
              })
            })]
          })]
        })
      }));
    var Cq = bt(3700),
      Jq = bt(1665),
      Vq = bt(3199),
      pq = bt(5077);
    const Iq = (0, dt.lazy)((() => Promise.resolve().then((() => bt(5398))).then((tt => (tt.needGameClientAfterPaint(), (0, Cq.d)((tt => tt.loadCharacterCustomisationUI()), (tt => tt.CharacterCustomisationUI))))))),
      Tq = "openCustomisationTab";

    function nq(tt) {
      var jt, bt, qt;
      let {
        show: Kt
      } = tt;
      const {
        userContext: Wt
      } = (0, Tt.d)(), Dt = (0, Xt.usePurchasesAllowed)(), Qt = (0, dt.useRef)(null);
      var Ct, Jt;
      Wt !== Mt.NULL_USER_CONTEXT && (null === (jt = Qt.current) || void 0 === jt ? void 0 : jt.whamm) !== Wt.whamm && (Qt.current = {
        whamm: Wt.whamm,
        mountKey: (null !== (Ct = null === (Jt = Qt.current) || void 0 === Jt ? void 0 : Jt.mountKey) && void 0 !== Ct ? Ct : -1) + 1
      });
      const [It, nt] = (0, dt.useState)("characters");
      if ((0, qb.g)(Tq, nt), !Kt) return null;
      const ot = null !== (0, Jq.j)(Date.now()),
        rt = Wt.getOwnedCosmeticPacks(),
        it = cj._b.filter((tt => "pet" === tt || "aura" === tt ? ot || (0, Vq.t)(tt).some((jt => jt !== `${tt}_none` && (0, Vq.K)(tt, jt, rt))) : "cape" !== tt && "nameColour" !== tt || (0, ht.b)(Wt.getPlayerRanks()) || Dt)).map((tt => ({
          id: tt,
          faIcon: cj.I[tt],
          title: cj.M[tt],
          redDot: !1
        })));
      return (0, Vt.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, Vt.jsx)("div", {
          className: "MenuSideBar",
          children: (0, Vt.jsx)(pt, {
            items: it,
            selectedItemId: It,
            onClick: tt => {
              nt(tt)
            }
          })
        }), (0, Vt.jsx)("div", {
          className: "MenuBody",
          children: (0, Vt.jsx)(dt.Suspense, {
            fallback: (0, Vt.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Vt.jsx)(Bt.b, {})
            }),
            children: (0, Vt.jsx)(Iq, {
              selectedTab: It,
              noWebGlFallback: rq
            }, null !== (bt = null === (qt = Qt.current) || void 0 === qt ? void 0 : qt.mountKey) && void 0 !== bt ? bt : 0)
          })
        })]
      })
    }

    function oq() {
      const {
        t: tt
      } = (0, Wt.J)();
      return (0, Vt.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: tt((0, pq.i)((0, pq.e)()))
      })
    }
    const rq = (0, Vt.jsx)(oq, {});
    var iq = bt(1561),
      Rq = bt(1563),
      zq = bt(35445),
      lq = bt(5285),
      Bq = bt(4670),
      Yq = bt(4739),
      Nq = bt(9935),
      vq = bt(35454),
      Oq = bt(35466),
      Sq = bt(2051),
      Mq = bt(2037),
      Hq = bt(5697),
      cq = bt(1290),
      sq = bt(1246),
      mq = bt(1799),
      eq = bt(10004),
      Uq = bt(3377),
      Gq = bt(3384);

    function xq(tt) {
      return tt ? Object.keys(tt).sort(((jt, bt) => {
        var dt, qt, Kt, Wt;
        const Dt = (null !== (dt = null === (qt = tt[bt]) || void 0 === qt ? void 0 : qt.sortPriority) && void 0 !== dt ? dt : 0) - (null !== (Kt = null === (Wt = tt[jt]) || void 0 === Wt ? void 0 : Wt.sortPriority) && void 0 !== Kt ? Kt : 0);
        return 0 !== Dt ? Dt : jt.localeCompare(bt)
      })) : []
    }
    const hq = [{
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

    function Zq(tt) {
      for (const {
          threshold: jt,
          suffix: bt
        }
        of hq)
        if (tt >= jt) {
          const dt = tt / jt;
          return dt >= 100 ? `${Math.floor(dt)}${bt}` : dt >= 10 ? `${dt.toFixed(1).replace(/\.0$/,"")}${bt}` : `${dt.toFixed(2).replace(/\.?0+$/,"")}${bt}`
        } return String(tt)
    }
    var Pq = bt(4216);
    const uq = {
        normal: "0.8em",
        big: "1em"
      },
      gq = (0, dt.memo)((function(tt) {
        let {
          item: jt,
          amount: bt = 0,
          size: dt = "normal",
          tier: qt = null
        } = tt;
        return (0, Vt.jsx)("div", {
          className: Kt()("SmpSlot", `SmpSlot-${dt}`),
          children: jt && (0, Vt.jsx)(Sq.d, {
            itemName: jt,
            amount: bt > 1 ? bt : 0,
            amountFontSize: uq[dt],
            enchantmentTier: qt
          })
        })
      }));

    function Xq(tt) {
      let {
        amount: jt,
        exact: bt = !1,
        className: dt
      } = tt;
      return (0, Vt.jsxs)("span", {
        className: Kt()("SmpGold", dt),
        children: [(0, Vt.jsx)("span", {
          className: "SmpCoin",
          children: (0, Vt.jsx)(Sq.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), bt ? jt.toLocaleString("en-US") : Zq(jt)]
      })
    }

    function Eq(tt) {
      let {
        count: jt = 5,
        grid: bt = !1
      } = tt;
      return (0, Vt.jsx)("div", {
        className: bt ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: jt
        }, ((tt, jt) => (0, Vt.jsxs)("div", {
          className: Kt()(bt ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Vt.jsx)("div", {
            className: Kt()("SmpSlot", bt ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Vt.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Vt.jsx)("b", {}), (0, Vt.jsx)("small", {})]
          }), (0, Vt.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, jt)))
      })
    }

    function Fq(tt) {
      let {
        title: jt,
        children: bt
      } = tt;
      return (0, Vt.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, Vt.jsx)("b", {
          children: jt
        }), bt && (0, Vt.jsx)("small", {
          children: bt
        })]
      })
    }

    function yq(tt) {
      let {
        entry: jt
      } = tt;
      return (0, Vt.jsx)(Fq, {
        title: (0, Vt.jsx)(Mq.b, {
          text: jt.item.customTitle
        }),
        children: (0, Vt.jsx)(Mq.b, {
          text: jt.item.description
        })
      })
    }

    function Lq(tt) {
      return (0, Vt.jsx)(Pq.d, {
        ...tt,
        className: Kt()("SmpChoice", tt.className),
        reselectable: !0
      })
    }

    function kq() {
      return (0, Vt.jsx)("span", {
        className: "SmpLoader",
        children: (0, Vt.jsx)(Bt.b, {})
      })
    }

    function fq(tt) {
      let {
        value: jt,
        onChange: bt,
        min: qt = 1,
        max: Kt,
        step: Wt = 1,
        label: Dt
      } = tt;
      const Qt = (0, dt.useRef)(null),
        Ct = (0, dt.useRef)(jt);
      Ct.current = jt;
      const [Jt, pt] = (0, dt.useState)(null), It = tt => Math.max(qt, Math.min(Kt, Math.floor(tt))), Tt = tt => {
        const jt = Ct.current,
          dt = "function" === typeof Wt ? Wt(jt, tt) : Wt,
          qt = It(jt + dt * tt);
        Ct.current = qt, bt(qt)
      };
      (0, dt.useEffect)((() => {
        if (null === Jt) return;
        let tt;
        const jt = () => {
            pt(null)
          },
          bt = setTimeout((() => {
            tt = setInterval((() => {
              Tt(Jt);
              const tt = Ct.current;
              (Jt > 0 ? tt >= Kt : tt <= qt) && jt()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", jt), window.addEventListener("pointercancel", jt), window.addEventListener("blur", jt), () => {
          clearTimeout(bt), clearInterval(tt), window.removeEventListener("pointerup", jt), window.removeEventListener("pointercancel", jt), window.removeEventListener("blur", jt)
        }
      }), [Jt]), (0, dt.useEffect)((() => {
        const tt = Qt.current;
        tt && document.activeElement !== tt && tt.value !== String(jt) && (tt.value = String(jt))
      }), [jt]), (0, dt.useEffect)((() => {
        const tt = Qt.current;
        if (!tt) return;
        const jt = () => {
          tt.value = String(Ct.current)
        };
        return tt.addEventListener("blur", jt), () => {
          tt.removeEventListener("blur", jt)
        }
      }), []);
      const nt = tt => (0, Vt.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${tt>0?"More":"Less"} ${Dt}`,
        disabled: tt > 0 ? jt >= Kt : jt <= qt,
        onPointerDown: jt => {
          0 === jt.button && (Tt(tt), pt(tt))
        },
        onKeyDown: jt => {
          "Enter" !== jt.key && " " !== jt.key || Tt(tt)
        },
        onContextMenu: tt => {
          tt.preventDefault()
        },
        children: tt > 0 ? "+" : "\u2212"
      });
      return (0, Vt.jsxs)("div", {
        className: "SmpStepper",
        children: [nt(-1), (0, Vt.jsx)(lt.c, {
          className: "SmpStepperInput",
          domRef: Qt,
          defaultValue: String(jt),
          ariaLabel: Dt,
          type: "text",
          blurOnEnter: !0,
          onValueChange: tt => {
            const jt = tt.replace(/[^\d]/g, "");
            Qt.current && jt !== tt && (Qt.current.value = jt), "" !== jt && bt(It(Number(jt)))
          }
        }), nt(1)]
      })
    }

    function wq(tt) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, tt))) - 1))
    }
    var Aq = bt(35472),
      tK = bt(1261);
    const jK = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    tK.w, xt.Qc.length;
    new Map;
    var bK = bt(4507);

    function dK(tt, jt) {
      var bt;
      return jt && (null === (bt = tt[jt]) || void 0 === bt ? void 0 : bt.smp) || null
    }

    function qK(tt, jt) {
      const bt = [];
      for (const qt of xq(tt)) {
        var dt;
        const Kt = tt[qt];
        (null === (dt = Kt.smp) || void 0 === dt ? void 0 : dt.kind) === jt && bt.push({
          key: qt,
          item: Kt,
          meta: Kt.smp
        })
      }
      return bt
    }

    function KK(tt, jt) {
      var bt;
      return null !== (bt = qK(tt, jt)[0]) && void 0 !== bt ? bt : null
    }
    const WK = "50% 0% 50% 0%",
      DK = [{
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

    function aK(tt) {
      const jt = tt - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: bt,
          suffix: dt
        }
        of DK)
        if (jt >= bt) return `${Math.floor(jt/bt)}${dt}`;
      return "<1s"
    }

    function QK(tt) {
      const jt = tt.map(Nq.f),
        bt = [];
      return jt.forEach(((tt, dt) => {
        const qt = function(tt) {
            const jt = tt.match(/\d+/);
            return jt ? Number(jt[0]) : 0
          }(tt),
          Kt = dt === jt.length - 1;
        (Kt || 1 === qt || 10 === qt || 100 === qt) && bt.push({
          label: tt,
          quantity: qt,
          isAll: Kt
        })
      })), bt
    }
    let CK = null;

    function JK(tt, jt) {
      const bt = jt.trim().toLowerCase();
      if (!bt) return [];
      const dt = tt => {
          if (tt === bt) return 0;
          if (tt.startsWith(bt)) return 1;
          const jt = tt.indexOf(bt);
          return -1 === jt ? -1 : 2 + jt
        },
        qt = [];
      for (const Dt of tt) {
        const tt = [dt(Dt.lowerLabel), dt(Dt.lowerName)].filter((tt => -1 !== tt));
        tt.length && qt.push({
          item: Dt,
          rank: Math.min(...tt)
        })
      }
      if (qt.length > 0) return qt.sort(((tt, jt) => tt.rank - jt.rank)).map((tt => tt.item));
      const Kt = [...bt],
        Wt = tt => {
          let jt = 0;
          for (const bt of Kt) {
            if (jt = tt.indexOf(bt, jt), -1 === jt) return !1;
            jt++
          }
          return !0
        };
      return tt.filter((tt => Wt(tt.lowerLabel) || Wt(tt.lowerName)))
    }

    function VK(tt, jt) {
      var bt;
      return null !== (bt = null === tt || void 0 === tt ? void 0 : tt[jt]) && void 0 !== bt ? bt : jt
    }

    function pK(tt, jt) {
      const bt = tt.userInput;
      return void 0 !== jt && "dropdown" === (null === bt || void 0 === bt ? void 0 : bt.type) && bt.dropdownOptions.map(Nq.f).includes(jt) ? jt : function(tt) {
        const jt = tt.userInput;
        if ("dropdown" !== (null === jt || void 0 === jt ? void 0 : jt.type) || 0 === jt.dropdownOptions.length) return null;
        const bt = jt.dropdownOptions.map(Nq.f);
        return jt.initialValue && bt.includes(jt.initialValue) ? jt.initialValue : bt[bt.length - 1]
      }(tt)
    }

    function IK(tt) {
      return void 0 === tt ? "" : JSON.stringify(tt)
    }
    const TK = (0, dt.createContext)(null);

    function nK() {
      return (0, dt.useContext)(TK)
    }
    var oK = bt(3787);
    const rK = (0, dt.memo)((function(tt) {
        let {
          name: jt,
          label: bt,
          onPick: dt
        } = tt;
        return (0, Vt.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: bt,
          onClick: () => {
            dt(jt)
          },
          children: [(0, Vt.jsx)(gq, {
            item: jt,
            size: "big"
          }), (0, Vt.jsx)("span", {
            children: bt
          })]
        })
      })),
      iK = (0, dt.memo)((function(tt) {
        let {
          items: jt,
          query: bt,
          onPick: qt
        } = tt;
        const {
          t: Kt
        } = (0, Wt.J)(), [Dt, Qt] = (0, dt.useState)(new Set), Ct = (0, dt.useMemo)((() => function(tt) {
          const jt = new Map;
          for (const bt of tt) {
            let tt = jt.get(bt.category);
            tt || (tt = [], jt.set(bt.category, tt)), tt.push(bt)
          }
          return [...jK, "other"].filter((tt => jt.has(tt))).map((tt => ({
            category: tt,
            items: jt.get(tt)
          })))
        }(jt)), [jt]), Jt = (0, dt.useMemo)((() => JK(jt, bt).slice(0, 60)), [jt, bt]);
        return bt.trim() ? 0 === Jt.length ? (0, Vt.jsx)(Fq, {
          title: Kt("smpShop:noItemsFound", {
            query: bt.trim()
          }),
          children: Kt("smpShop:tryShorterName")
        }) : (0, Vt.jsx)(oK.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: WK,
          observerUpdateDeps: [bt],
          children: Jt.map((tt => (0, Vt.jsx)(rK, {
            name: tt.name,
            label: tt.label,
            onPick: qt
          }, tt.name)))
        }) : (0, Vt.jsx)(Vt.Fragment, {
          children: Ct.map((tt => {
            let {
              category: jt,
              items: bt
            } = tt;
            const dt = Dt.has(jt) || bt.length <= 48,
              Wt = dt ? bt : bt.slice(0, 48);
            return (0, Vt.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Vt.jsxs)("h4", {
                children: [Kt("other" === jt ? "smpShop:otherItems" : `creativeInventory:${jt}`), !dt && (0, Vt.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Qt(new Set([...Dt, jt]))
                  },
                  children: Kt("smpShop:showAll", {
                    count: bt.length
                  })
                })]
              }), (0, Vt.jsx)(oK.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: WK,
                observerUpdateDeps: [dt],
                children: Wt.map((tt => (0, Vt.jsx)(rK, {
                  name: tt.name,
                  label: tt.label,
                  onPick: qt
                }, tt.name)))
              })]
            }, jt)
          }))
        })
      }));

    function RK(tt, jt) {
      const {
        searched: bt,
        shown: qt,
        searchFor: Kt,
        loading: Wt
      } = function(tt, jt) {
        var bt;
        const qt = nK(),
          [Kt, Wt] = (0, dt.useState)(void 0),
          Dt = (0, dt.useRef)(void 0),
          Qt = (0, dt.useRef)(0),
          Ct = (0, dt.useRef)(void 0),
          Jt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.meta.item) && void 0 !== bt ? bt : null,
          Vt = !!tt && qt.isPending(tt.key);
        (0, dt.useEffect)((() => {
          if (!tt || Vt || !jt || void 0 === Kt || Kt === Jt) return;
          const bt = Kt === Dt.current && qt.gaveUpAt(tt.key) > Qt.current && Ct.current !== Kt;
          (Kt !== Dt.current || bt) && qt.act(tt.key, null !== Kt && void 0 !== Kt ? Kt : "*", bt) && (bt && (Ct.current = Kt), Dt.current = Kt, Qt.current = Date.now())
        }), [tt, Vt, jt, Kt, Jt, qt]);
        const pt = (0, dt.useCallback)((tt => {
            Dt.current = void 0, Ct.current = void 0, Wt(tt)
          }), []),
          It = void 0 !== Kt && Kt !== Jt && (Vt || Dt.current !== Kt);
        return {
          searched: Jt,
          shown: It ? Kt : Jt,
          searchFor: pt,
          loading: It || Vt || null !== Jt && !jt
        }
      }(tt, jt), Dt = (0, dt.useMemo)((() => function() {
        var tt;
        let jt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const qt = `${(0,bK.d)()}\x1f${jt.join("\x1e")}\x1f${bt.join("\x1e")}\x1f${JSON.stringify(dt)}`;
        if ((null === (tt = CK) || void 0 === tt ? void 0 : tt.key) === qt) return CK.items;
        const Kt = new Set(bt),
          Wt = new Set,
          Dt = [],
          Qt = (tt, jt) => {
            var bt;
            if (!tt || Wt.has(tt) || Kt.has(tt)) return;
            Wt.add(tt);
            const qt = null !== (bt = dt[tt]) && void 0 !== bt ? bt : tt;
            Dt.push({
              name: tt,
              label: qt,
              lowerLabel: qt.toLowerCase(),
              lowerName: tt.toLowerCase(),
              category: jt
            })
          };
        for (const Jt of (0, Aq.creativeItemIds)()) {
          var Ct;
          (0, Aq.itemIsDisabled)(Jt, !0, !0, !1) || (0, Aq.showOnlyInCreativeSearch)(Jt) || Qt((0, bK.c)(Jt), null !== (Ct = (0, Aq.creativeCategoryOf)(Jt)) && void 0 !== Ct ? Ct : "other")
        }
        for (const Jt of jt) Qt(Jt, "other");
        return CK = {
          key: qt,
          items: Dt
        }, Dt
      }(null === tt || void 0 === tt ? void 0 : tt.meta.extra, null === tt || void 0 === tt ? void 0 : tt.meta.excluded, null === tt || void 0 === tt ? void 0 : tt.meta.names)), [null === tt || void 0 === tt ? void 0 : tt.meta.extra, null === tt || void 0 === tt ? void 0 : tt.meta.excluded, null === tt || void 0 === tt ? void 0 : tt.meta.names]), [Qt, Ct] = (0, dt.useState)(""), [Jt, Vt] = (0, dt.useState)(0), [pt, It] = (0, dt.useState)("recent"), Tt = (0, dt.useCallback)((tt => {
        Ct(""), Vt((tt => tt + 1)), Kt(tt)
      }), [Kt]), nt = "browse" === pt || "" !== Qt.trim();
      return {
        searched: bt,
        shown: qt,
        searchFor: Kt,
        loading: Wt,
        catalogue: Dt,
        names: null === tt || void 0 === tt ? void 0 : tt.meta.names,
        query: Qt,
        setQuery: Ct,
        searchBoxKey: Jt,
        pickItem: Tt,
        setView: It,
        browsing: nt
      }
    }

    function zK(tt) {
      let {
        browser: jt,
        children: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)(), qt = nK();
      return (0, Vt.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Vt.jsx)("div", {
          className: "SmpSearch",
          children: (0, Vt.jsx)(lt.c, {
            className: "SmpSearchInput",
            placeholderText: dt("smpShop:searchPlaceholder"),
            defaultValue: jt.query,
            onValueChange: tt => {
              jt.setQuery(tt), jt.searched && tt.trim() && jt.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const tt = JK(jt.catalogue, jt.query)[0];
              tt ? jt.pickItem(tt.name) : jt.query.trim() && qt.notify(dt("smpShop:noItemsFound", {
                query: jt.query.trim()
              }))
            }
          }, jt.searchBoxKey)
        }), bt]
      })
    }

    function lK(tt) {
      let {
        browser: jt,
        recentLabel: bt,
        children: dt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Vt.jsx)(Lq, {
          options: [{
            value: "recent",
            label: bt
          }, {
            value: "browse",
            label: qt("smpShop:browseItems")
          }],
          value: jt.browsing ? "browse" : "recent",
          onChange: jt.setView,
          ariaLabel: qt("smpShop:show")
        }), !jt.browsing && dt]
      })
    }

    function BK(tt) {
      let {
        item: jt,
        names: bt,
        summary: dt,
        onBack: qt,
        children: Kt
      } = tt;
      const {
        t: Dt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Vt.jsx)(Ct.d, {
          className: "SmpBackButton",
          onClick: qt,
          children: Dt("general:back")
        }), (0, Vt.jsx)(gq, {
          item: jt,
          size: "big"
        }), (0, Vt.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Vt.jsx)("b", {
            children: VK(bt, jt)
          }), dt && (0, Vt.jsx)("small", {
            children: dt
          })]
        }), Kt]
      })
    }

    function YK(tt) {
      let {
        browser: jt,
        className: bt,
        action: dt,
        above: qt,
        list: Wt,
        summary: Dt,
        recentLabel: Qt,
        listControls: Ct,
        onBack: Jt
      } = tt;
      return (0, Vt.jsxs)("div", {
        className: Kt()("SmpScreen", bt),
        children: [(0, Vt.jsx)(zK, {
          browser: jt,
          children: dt
        }), jt.shown && (0, Vt.jsx)(BK, {
          item: jt.shown,
          names: jt.names,
          summary: !jt.loading && Dt,
          onBack: () => {
            null === Jt || void 0 === Jt || Jt(), jt.searchFor(null)
          },
          children: Ct
        }), qt, jt.shown ? Wt : (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)(lK, {
            browser: jt,
            recentLabel: Qt,
            children: Ct
          }), jt.browsing ? (0, Vt.jsx)(iK, {
            items: jt.catalogue,
            query: jt.query,
            onPick: jt.pickItem
          }) : Wt]
        })]
      })
    }

    function NK(tt, jt) {
      const bt = tt.map((tt => {
        let {
          meta: jt
        } = tt;
        return jt.pricePerItem
      }));
      return "min" === jt ? Math.min(...bt) : Math.max(...bt)
    }
    var vK = bt(7541);
    const OK = (0, dt.memo)((function(tt) {
      var jt;
      const {
        t: bt
      } = (0, Wt.J)(), dt = null === tt.seller, qt = tt.quantity * tt.pricePerItem;
      return (0, Vt.jsxs)("div", {
        className: tt.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Vt.jsx)(gq, {
          item: tt.item,
          amount: tt.quantity,
          size: tt.grid ? "big" : "normal",
          tier: tt.tier
        }), (0, Vt.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Vt.jsx)("b", {
            children: (0, Vt.jsx)(Mq.b, {
              text: null !== (jt = tt.title) && void 0 !== jt ? jt : `${tt.quantity}x ${tt.item}`
            })
          }), (0, Vt.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Vt.jsx)("span", {
              children: dt ? bt("smpShop:you") : (0, Vt.jsx)(Mq.b, {
                text: [{
                  entityName: tt.seller
                }]
              })
            }), (0, Vt.jsx)("span", {
              children: bt("smpShop:timeLeft", {
                time: aK(tt.expiresAt)
              })
            })]
          })]
        }), (0, Vt.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Vt.jsx)(Xq, {
            amount: tt.pricePerItem
          }), (0, Vt.jsx)("small", {
            children: bt("smpShop:each")
          })]
        }), (0, Vt.jsx)(Ct.f, {
          className: "SmpBuyButton",
          disabled: dt || !tt.canAfford && !tt.busy,
          loading: tt.busy,
          onClick: () => {
            tt.onBuy(tt.itemKey)
          },
          children: dt ? bt("smpShop:yours") : (0, Vt.jsx)(Xq, {
            amount: qt
          })
        })]
      })
    }));

    function SK(tt) {
      let {
        view: jt,
        onChange: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return (0, Vt.jsx)(Pq.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: dt("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Vt.jsx)(Dt.d, {
            name: "list"
          }),
          ariaLabel: dt("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Vt.jsx)(Dt.d, {
            name: "grid-2"
          }),
          ariaLabel: dt("smpShop:gridView")
        }],
        value: jt,
        onChange: bt
      })
    }

    function MK(tt) {
      let {
        entries: jt,
        view: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)(), qt = nK(), Kt = "grid" === bt;
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [!Kt && (0, Vt.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Vt.jsx)("span", {}), (0, Vt.jsx)("span", {
            children: dt("smpShop:columnItem")
          }), (0, Vt.jsx)("span", {
            children: dt("smpShop:columnPriceEach")
          }), (0, Vt.jsx)("span", {
            children: dt("smpShop:columnTotal")
          })]
        }), (0, Vt.jsx)(oK.e, {
          lazyLoadedClassName: Kt ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: WK,
          observerUpdateDeps: [jt.length],
          children: jt.map((tt => {
            var jt, bt;
            let {
              key: dt,
              item: Wt,
              meta: Dt
            } = tt;
            const Qt = Dt.quantity * Dt.pricePerItem;
            return (0, Vt.jsx)(OK, {
              itemKey: dt,
              item: Dt.item,
              title: Wt.customTitle,
              quantity: Dt.quantity,
              pricePerItem: Dt.pricePerItem,
              seller: Dt.seller,
              expiresAt: Dt.expiresAt,
              tier: null !== (jt = null === (bt = Wt.enchant) || void 0 === bt ? void 0 : bt.tier) && void 0 !== jt ? jt : null,
              busy: qt.isPending(dt) || null !== Dt.seller && !1 === Wt.canBuy,
              canAfford: qt.canAfford(Wt, Qt),
              grid: Kt,
              onBuy: qt.act
            }, dt)
          }))
        }, bt)]
      })
    }
    const HK = [1, 10, 100],
      cK = [1, 10, 100, 999];

    function sK(tt) {
      var jt, bt, qt, Qt, Jt, pt, It, Tt, nt, ot;
      const {
        t: rt
      } = (0, Wt.J)(), it = nK(), {
        creator: Rt,
        mode: zt
      } = tt, [Bt, Yt] = (0, dt.useState)(null !== (jt = null === Rt || void 0 === Rt ? void 0 : Rt.meta.item) && void 0 !== jt ? jt : null), [Nt, vt] = (0, dt.useState)(1), [Ot, St] = (0, dt.useState)(0), [Mt, Ht] = (0, dt.useState)(""), [ct, st] = (0, dt.useState)(0), mt = (0, dt.useRef)(Bt), et = (0, dt.useRef)(!1), [Ut, Gt] = (0, dt.useState)(!1), xt = null !== (bt = null === Rt || void 0 === Rt ? void 0 : Rt.meta.item) && void 0 !== bt ? bt : null, ht = null !== (qt = null === Rt || void 0 === Rt ? void 0 : Rt.meta.owned) && void 0 !== qt ? qt : 0;
      (0, dt.useEffect)((() => {
        tt.searching || null === xt || xt === mt.current || (mt.current = xt, et.current = !1, Yt(xt), St(0), vt("list" === zt ? Math.max(1, ht) : 1))
      }), [xt, tt.searching]);
      const Zt = !!Rt && !!Bt && Rt.meta.item === Bt,
        Pt = Zt ? Rt.meta.owned : null !== (Qt = null === (Jt = tt.inventory) || void 0 === Jt || null === (pt = Jt.find((tt => tt.item === Bt))) || void 0 === pt ? void 0 : pt.quantity) && void 0 !== Qt ? Qt : 0,
        ut = "list" === zt ? Math.max(1, Pt) : 45954,
        gt = null !== (It = tt.prices[0]) && void 0 !== It ? It : null,
        Xt = tt.prices.length ? Math.round(tt.prices.reduce(((tt, jt) => tt + jt), 0) / tt.prices.length) : null,
        Et = null === (Tt = tt.inventory) || void 0 === Tt || null === (nt = Tt.find((tt => tt.item === Bt))) || void 0 === nt ? void 0 : nt.sellPrice;
      (0, dt.useEffect)((() => {
        var tt;
        Zt && (vt((tt => "list" === zt ? Math.min(Math.max(1, tt), Math.max(1, Pt)) : tt)), et.current || St(null !== (tt = null !== gt && void 0 !== gt ? gt : Xt) && void 0 !== tt ? tt : Math.max(1, null !== Et && void 0 !== Et ? Et : 1)))
      }), [Zt, Pt, Bt, gt, Xt]);
      const Ft = tt => {
          et.current = !0, St(tt)
        },
        yt = jt => {
          var bt, dt, qt;
          mt.current = jt, et.current = !1, Gt(!1), Ht(""), st((tt => tt + 1)), Yt(jt), St(0), vt("list" === zt && null !== (bt = null === (dt = tt.inventory) || void 0 === dt || null === (qt = dt.find((tt => tt.item === jt))) || void 0 === qt ? void 0 : qt.quantity) && void 0 !== bt ? bt : 1), (null === Rt || void 0 === Rt ? void 0 : Rt.meta.item) !== jt && tt.onPickItem(jt)
        },
        Lt = Nt * Ot,
        kt = "list" === zt && null !== Rt && void 0 !== Rt && Rt.meta.fee ? function(tt, jt) {
          const bt = Math.max(0, jt - tt.taxFreeAllowance);
          return Math.ceil(Math.round(bt * tt.rate * 1e6) / 1e6)
        }(Rt.meta.fee, Lt) : 0,
        ft = !!Rt && it.isPending(Rt.key),
        wt = Zt && !tt.searching && Nt >= 1 && Ot >= 1 && ("order" === zt || Pt >= Nt) && !ft,
        At = !!Bt && !Zt && !tt.searching && Nt >= 1 && Ot >= 1,
        tj = () => {
          wt ? it.act(Rt.key, `${Nt}|${Ot}`) : At && (tt.onPickItem(Bt), Gt(!0))
        };
      (0, dt.useEffect)((() => {
        Ut && Zt && !tt.searching && (Gt(!1), tj())
      }), [Ut, Zt, tt.searching]);
      const jj = !!Bt && !Zt && (tt.searching || Ut),
        bj = Bt ? VK(tt.names, Bt) : "",
        dj = (0, dt.useMemo)((() => JK(tt.catalogue, Mt).slice(0, 8)), [tt.catalogue, Mt]),
        qj = ("list" === zt ? HK.filter((tt => tt < Pt)) : cK).map((tt => ({
          value: tt,
          label: String(tt)
        })));
      "list" === zt && Pt > 0 && qj.push({
        value: Pt,
        label: rt("smpShop:all", {
          count: Pt
        })
      });
      const Kj = [];
      return null !== gt && (gt > 1 && Kj.push({
        value: gt - 1,
        label: rt("smpShop:undercut", {
          price: Zq(gt - 1)
        })
      }), Kj.push({
        value: gt,
        label: rt("smpShop:lowest", {
          price: Zq(gt)
        })
      })), null !== Xt && Xt !== gt && Kj.push({
        value: Xt,
        label: rt("smpShop:average", {
          price: Zq(Xt)
        })
      }), (0, Vt.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, Vt.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Vt.jsx)("b", {
            children: rt("list" === zt ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Vt.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": rt("smpShop:close"),
            onClick: tt.onClose,
            children: (0, Vt.jsx)(Dt.d, {
              name: "xmark"
            })
          })]
        }), "list" === zt && (0, Vt.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (ot = tt.inventory) && void 0 !== ot && ot.length ? tt.inventory.map((tt => {
            let {
              item: jt,
              quantity: bt
            } = tt;
            return (0, Vt.jsx)("button", {
              type: "button",
              title: jt,
              className: Kt()("SmpPickerSlot", {
                SmpPickerSlotOn: jt === Bt
              }),
              onClick: () => {
                yt(jt)
              },
              children: (0, Vt.jsx)(gq, {
                item: jt,
                amount: bt
              })
            }, jt)
          })) : (0, Vt.jsx)("span", {
            className: "SmpMuted",
            children: rt("smpShop:nothingToList")
          })
        }), ("list" === zt || !Bt) && (0, Vt.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Vt.jsx)(lt.c, {
            className: "SmpSearchInput",
            placeholderText: rt("list" === zt ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Mt,
            onValueChange: Ht,
            blurOnEnter: !0,
            onEnter: () => {
              dj[0] && yt(dj[0].name)
            }
          }, ct), dj.length > 0 && (0, Vt.jsx)("div", {
            className: "SmpPicker",
            children: dj.map((tt => {
              let {
                name: jt
              } = tt;
              return (0, Vt.jsx)("button", {
                type: "button",
                title: jt,
                className: Kt()("SmpPickerSlot", {
                  SmpPickerSlotOn: jt === Bt
                }),
                onClick: () => {
                  yt(jt)
                },
                children: (0, Vt.jsx)(gq, {
                  item: jt
                })
              }, jt)
            }))
          })]
        }), Bt && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsxs)("div", {
            className: "SmpPickedName",
            children: [bj, jj && (0, Vt.jsx)(kq, {})]
          }), (0, Vt.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Vt.jsxs)("div", {
              className: "SmpField",
              children: [(0, Vt.jsxs)("span", {
                children: [rt("smpShop:quantity"), "list" === zt && Zt && (0, Vt.jsx)("small", {
                  children: rt("smpShop:youHave", {
                    count: Pt
                  })
                })]
              }), (0, Vt.jsx)(fq, {
                value: Nt,
                onChange: vt,
                max: ut,
                label: rt("smpShop:quantity")
              }), (0, Vt.jsx)(Lq, {
                options: qj,
                value: Nt,
                onChange: vt,
                ariaLabel: rt("smpShop:quantity")
              })]
            }), (0, Vt.jsxs)("div", {
              className: "SmpField",
              children: [(0, Vt.jsx)("span", {
                children: rt("smpShop:pricePerItem")
              }), (0, Vt.jsx)(fq, {
                value: Math.max(1, Ot),
                onChange: Ft,
                max: 9999999,
                step: wq,
                label: rt("smpShop:pricePerItem")
              }), (0, Vt.jsx)(Lq, {
                options: Kj,
                value: Ot,
                onChange: Ft,
                ariaLabel: rt("smpShop:pricePerItem")
              })]
            })]
          }), "list" === zt && (0, Vt.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Vt.jsxs)("span", {
              children: [rt("smpShop:youGet"), " ", (0, Vt.jsx)(Xq, {
                amount: Math.max(0, Lt - kt),
                exact: !0
              })]
            }), (0, Vt.jsx)("small", {
              children: kt > 0 ? rt("smpShop:listingFee", {
                fee: kt.toLocaleString("en-US")
              }) : rt("smpShop:listingRules")
            })]
          }), (0, Vt.jsx)(Ct.u, {
            className: "SmpSubmit",
            disabled: !wt && !At && !ft,
            loading: ft || jj || Zt && tt.searching,
            onClick: tj,
            children: "list" === zt ? rt("smpShop:listButton", {
              count: Nt,
              item: bj
            }) : (0, Vt.jsxs)(Vt.Fragment, {
              children: [rt("smpShop:orderButton", {
                count: Nt,
                item: bj
              }), " ", Ot >= 1 && (0, Vt.jsx)(Xq, {
                amount: Lt
              })]
            })
          })]
        })]
      })
    }

    function mK() {
      var tt;
      const {
        t: jt
      } = (0, Wt.J)(), bt = nK(), qt = null === (tt = bt.shopInfo[bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, Kt = KK(qt, "search"), Dt = KK(qt, "creator"), Qt = qK(qt, "enchantedCreator"), Jt = qK(qt, "listing"), pt = KK(qt, "empty"), It = RK(Kt, Jt.length > 0 || null !== pt), {
        searched: Tt,
        shown: nt,
        loading: ot
      } = It, [rt, it] = (0, dt.useState)(!1), [Rt, zt] = function() {
        const [tt, jt] = (0, vK.e)("smpMarketView", "list");
        return ["grid" === tt ? "grid" : "list", jt]
      }(), lt = "grid" === Rt, Bt = (0, dt.useMemo)((() => Jt.filter((tt => {
        let {
          meta: jt
        } = tt;
        return null !== jt.seller && jt.item === Tt
      })).map((tt => {
        let {
          meta: jt
        } = tt;
        return jt.pricePerItem
      })).sort(((tt, jt) => tt - jt))), [Jt, Tt]), Yt = (0, dt.useMemo)((() => {
        const tt = new Set(It.catalogue.map((tt => {
          let {
            name: jt
          } = tt;
          return jt
        })));
        return function(tt) {
          for (const jt in tt)
            if ("sell" === tt[jt].smp) return qK(tt[jt].items, "sell").filter((tt => {
              let {
                item: jt
              } = tt;
              return !jt.enchant
            })).map((tt => {
              let {
                meta: jt
              } = tt;
              return {
                item: jt.item,
                quantity: jt.quantity,
                sellPrice: jt.pricePerItem
              }
            }));
          return []
        }(bt.shopInfo).filter((jt => {
          let {
            item: bt
          } = jt;
          return tt.has(bt)
        }))
      }), [bt.shopInfo, It.catalogue]);
      return (0, Vt.jsx)(YK, {
        browser: It,
        className: "SmpMarketTab",
        recentLabel: jt("smpShop:recentlyListed"),
        action: (0, Vt.jsx)(Ct.u, {
          className: "SmpSellButton",
          onClick: () => {
            it((tt => !tt))
          },
          children: jt("smpShop:sell")
        }),
        above: rt && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)(sK, {
            mode: "list",
            creator: Dt,
            inventory: Yt,
            catalogue: It.catalogue,
            names: It.names,
            searching: ot,
            prices: Bt,
            onPickItem: It.searchFor,
            onClose: () => {
              it(!1)
            }
          }), Qt.length > 0 && (0, Vt.jsx)(eK, {
            entries: Qt
          })]
        }),
        listControls: (0, Vt.jsx)(SK, {
          view: Rt,
          onChange: zt
        }),
        summary: nt && (Jt.length > 0 ? jt(1 === Jt.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Jt.length,
          price: Zq(NK(Jt, "min"))
        }) : jt("smpShop:noOneSelling", {
          item: VK(It.names, nt)
        })),
        list: ot ? (0, Vt.jsx)(Eq, {
          grid: lt
        }) : Jt.length > 0 ? (0, Vt.jsx)(MK, {
          entries: Jt,
          view: Rt
        }) : pt ? (0, Vt.jsx)(yq, {
          entry: pt
        }) : (0, Vt.jsx)(Eq, {
          count: 3,
          grid: lt
        })
      })
    }

    function eK(tt) {
      let {
        entries: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), qt = nK(), [Kt, Dt] = (0, dt.useState)({});
      return (0, Vt.jsx)("div", {
        className: "SmpList",
        children: jt.map((tt => {
          var jt, dt, Wt;
          let {
            key: Qt,
            item: Jt,
            meta: pt
          } = tt;
          const It = null !== (jt = Kt[Qt]) && void 0 !== jt ? jt : 1;
          return (0, Vt.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Vt.jsx)(gq, {
              item: pt.item,
              amount: pt.quantity,
              tier: null !== (dt = null === (Wt = Jt.enchant) || void 0 === Wt ? void 0 : Wt.tier) && void 0 !== dt ? dt : null
            }), (0, Vt.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Vt.jsx)("b", {
                children: (0, Vt.jsx)(Mq.b, {
                  text: Jt.customTitle
                })
              }), (0, Vt.jsx)("small", {
                children: bt("smpShop:enchantedListing")
              })]
            }), (0, Vt.jsx)(fq, {
              value: It,
              onChange: tt => {
                Dt({
                  ...Kt,
                  [Qt]: tt
                })
              },
              max: 9999999,
              step: wq,
              label: bt("smpShop:pricePerItem")
            }), (0, Vt.jsxs)(Ct.u, {
              loading: qt.isPending(Qt),
              onClick: () => {
                qt.act(Qt, String(It))
              },
              children: [bt("smpShop:list"), " ", (0, Vt.jsx)(Xq, {
                amount: It
              })]
            })]
          }, Qt)
        }))
      })
    }
    const UK = (0, dt.memo)((function(tt) {
      let {
        itemKey: jt,
        item: bt,
        quantity: dt,
        pricePerItem: qt,
        tier: Wt,
        selected: Dt,
        onSelect: Qt
      } = tt;
      return (0, Vt.jsxs)("button", {
        type: "button",
        className: Kt()("SmpInventorySlot", {
          SmpInventorySlotOn: Dt
        }),
        title: bt,
        onClick: () => {
          Qt(jt)
        },
        children: [(0, Vt.jsx)(gq, {
          item: bt,
          amount: dt,
          tier: Wt
        }), (0, Vt.jsx)(Xq, {
          amount: qt
        })]
      })
    }));

    function GK() {
      var tt;
      const {
        t: jt
      } = (0, Wt.J)(), bt = nK(), qt = null === (tt = bt.shopInfo[bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, Dt = qK(qt, "sell"), Qt = KK(qt, "empty"), [Ct, Jt] = (0, dt.useState)(null), [pt, It] = (0, dt.useState)({}), Tt = Dt.find((tt => {
        let {
          key: jt
        } = tt;
        return jt === Ct
      }));
      return 0 === Dt.length ? (0, Vt.jsx)("div", {
        className: "SmpScreen",
        children: (0, Vt.jsx)(Fq, {
          title: Qt ? (0, Vt.jsx)(Mq.b, {
            text: Qt.item.customTitle
          }) : jt("smpShop:nothingToSell"),
          children: Qt && (0, Vt.jsx)(Mq.b, {
            text: Qt.item.description
          })
        })
      }) : (0, Vt.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Vt.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Dt.map((tt => {
            var jt, bt;
            let {
              key: dt,
              item: qt,
              meta: Kt
            } = tt;
            return (0, Vt.jsx)(UK, {
              itemKey: dt,
              item: Kt.item,
              quantity: Kt.quantity,
              pricePerItem: Kt.pricePerItem,
              tier: null !== (jt = null === (bt = qt.enchant) || void 0 === bt ? void 0 : bt.tier) && void 0 !== jt ? jt : null,
              selected: dt === Ct,
              onSelect: Jt
            }, dt)
          }))
        }), (0, Vt.jsx)("div", {
          className: Kt()("SmpSellBar", {
            SmpSellBarIdle: !Tt
          }),
          children: Tt ? (0, Vt.jsx)(xK, {
            entry: Tt,
            choice: pK(Tt.item, pt[Tt.key]),
            onChoose: tt => {
              It({
                ...pt,
                [Tt.key]: tt
              })
            }
          }) : (0, Vt.jsx)("span", {
            className: "SmpMuted",
            children: jt("smpShop:tapToSell")
          })
        })]
      })
    }

    function xK(tt) {
      var jt, bt, dt, qt;
      let {
        entry: Kt,
        choice: Dt,
        onChoose: Qt
      } = tt;
      const {
        t: Jt
      } = (0, Wt.J)(), pt = nK(), {
        key: It,
        item: Tt,
        meta: nt
      } = Kt, ot = QK("dropdown" === (null === (jt = Tt.userInput) || void 0 === jt ? void 0 : jt.type) ? Tt.userInput.dropdownOptions : []), rt = null === Dt ? 0 : -(0, Nq.d)(Tt, Dt);
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [(0, Vt.jsx)(gq, {
          item: nt.item,
          amount: nt.quantity,
          tier: null !== (bt = null === (dt = Tt.enchant) || void 0 === dt ? void 0 : dt.tier) && void 0 !== bt ? bt : null
        }), (0, Vt.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Vt.jsx)("b", {
            children: (0, Vt.jsx)(Mq.b, {
              text: null !== (qt = Tt.customTitle) && void 0 !== qt ? qt : nt.item
            })
          }), (0, Vt.jsx)("small", {
            children: Jt("smpShop:sellEach", {
              count: nt.quantity
            })
          })]
        }), (0, Vt.jsx)(Lq, {
          options: ot.map((tt => {
            let {
              label: jt,
              quantity: bt,
              isAll: dt
            } = tt;
            return {
              value: jt,
              label: dt ? Jt("smpShop:all", {
                count: bt
              }) : String(bt)
            }
          })),
          value: Dt,
          onChange: Qt,
          ariaLabel: Jt("smpShop:quantity")
        }), (0, Vt.jsxs)(Ct.u, {
          loading: pt.isPending(It),
          disabled: null === Dt,
          onClick: () => {
            pt.act(It, Dt)
          },
          children: [Jt("smpShop:sellButton"), " ", (0, Vt.jsx)(Xq, {
            amount: rt
          })]
        })]
      })
    }

    function hK() {
      var tt;
      const {
        t: jt
      } = (0, Wt.J)(), bt = nK(), dt = null === (tt = bt.shopInfo[bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, qt = qK(dt, "collect"), Kt = qK(dt, "myListing"), Dt = (tt, jt) => bt.isPending(tt) || !1 === jt.canBuy;
      return (0, Vt.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Vt.jsx)("h3", {
          className: "SmpSectionTitle",
          children: jt("smpShop:readyToCollect")
        }), qt.length > 0 ? (0, Vt.jsx)("div", {
          className: "SmpList",
          children: qt.map((tt => {
            var dt, qt;
            let {
              key: Kt,
              item: Wt,
              meta: Qt
            } = tt;
            return (0, Vt.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Vt.jsx)(gq, {
                item: "sold" === Qt.type ? "Gold Coin" : Qt.item,
                amount: "sold" === Qt.type ? 0 : Qt.quantity,
                tier: null !== (dt = null === (qt = Wt.enchant) || void 0 === qt ? void 0 : qt.tier) && void 0 !== dt ? dt : null
              }), (0, Vt.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Vt.jsx)("b", {
                  children: (0, Vt.jsx)(Mq.b, {
                    text: Wt.customTitle
                  })
                }), (0, Vt.jsx)("small", {
                  children: (0, Vt.jsx)(Mq.b, {
                    text: Wt.description
                  })
                })]
              }), (0, Vt.jsx)(Ct.q, {
                loading: Dt(Kt, Wt),
                onClick: () => {
                  bt.act(Kt)
                },
                children: jt("smpShop:collect")
              })]
            }, Kt)
          }))
        }) : (0, Vt.jsx)(Fq, {
          title: jt("smpShop:nothingToCollect"),
          children: jt("smpShop:nothingToCollectHint")
        }), (0, Vt.jsx)("h3", {
          className: "SmpSectionTitle",
          children: jt("smpShop:activeListings", {
            count: Kt.length
          })
        }), Kt.length > 0 ? (0, Vt.jsx)("div", {
          className: "SmpList",
          children: Kt.map((tt => {
            var dt, qt;
            let {
              key: Kt,
              item: Wt,
              meta: Qt
            } = tt;
            return (0, Vt.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Vt.jsx)(gq, {
                item: Qt.item,
                amount: Qt.quantity,
                tier: null !== (dt = null === (qt = Wt.enchant) || void 0 === qt ? void 0 : qt.tier) && void 0 !== dt ? dt : null
              }), (0, Vt.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Vt.jsx)("b", {
                  children: (0, Vt.jsx)(Mq.b, {
                    text: Wt.customTitle
                  })
                }), (0, Vt.jsx)("small", {
                  children: jt("smpShop:timeLeft", {
                    time: aK(Qt.expiresAt)
                  })
                })]
              }), (0, Vt.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Vt.jsx)(Xq, {
                  amount: Qt.pricePerItem
                }), (0, Vt.jsx)("small", {
                  children: jt("smpShop:each")
                })]
              }), (0, Vt.jsx)(Ct.H, {
                loading: Dt(Kt, Wt),
                onClick: () => {
                  bt.act(Kt)
                },
                children: jt("smpShop:cancel")
              })]
            }, Kt)
          }))
        }) : (0, Vt.jsx)(Fq, {
          title: jt("smpShop:noActiveListings"),
          children: jt("smpShop:noActiveListingsHint")
        })]
      })
    }

    function ZK(tt) {
      let {
        done: jt,
        of: bt
      } = tt;
      return (0, Vt.jsx)("span", {
        className: "SmpProgress",
        children: (0, Vt.jsx)("i", {
          style: {
            width: `${Math.min(100,jt/Math.max(1,bt)*100)}%`
          }
        })
      })
    }

    function PK(tt) {
      var jt, bt, dt;
      let {
        entry: qt,
        choice: Kt,
        onChoose: Dt
      } = tt;
      const {
        t: Qt
      } = (0, Wt.J)(), Jt = nK(), {
        key: pt,
        item: It,
        meta: Tt
      } = qt, nt = "dropdown" === (null === (jt = It.userInput) || void 0 === jt ? void 0 : jt.type) ? It.userInput.dropdownOptions : [], ot = !0 === Tt.processing, rt = null !== Tt.creator && (Tt.owned > 0 || ot), it = rt && Tt.owned > 0 ? QK(nt) : [], Rt = null === Kt ? 0 : null !== (bt = null === (dt = it.find((tt => tt.label === Kt))) || void 0 === dt ? void 0 : dt.quantity) && void 0 !== bt ? bt : 0;
      return (0, Vt.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Vt.jsx)(gq, {
          item: Tt.item
        }), (0, Vt.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Vt.jsx)("b", {
            children: (0, Vt.jsx)(Mq.b, {
              text: It.customTitle
            })
          }), (0, Vt.jsxs)("small", {
            children: [(0, Vt.jsx)(Xq, {
              amount: Tt.pricePerItem
            }), " ", Qt("smpShop:each"), " \xb7", " ", null === Tt.creator ? Qt("smpShop:you") : (0, Vt.jsx)(Mq.b, {
              text: [{
                entityName: Tt.creator
              }]
            })]
          }), (0, Vt.jsx)(ZK, {
            done: Tt.delivered,
            of: Tt.wanted
          })]
        }), rt ? (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)(Lq, {
            options: it.map((tt => {
              let {
                label: jt,
                quantity: bt,
                isAll: dt
              } = tt;
              return {
                value: jt,
                label: dt ? Qt("smpShop:max", {
                  count: bt
                }) : String(bt)
              }
            })),
            value: Kt,
            onChange: Dt,
            ariaLabel: Qt("smpShop:quantity")
          }), (0, Vt.jsxs)(Ct.u, {
            loading: Jt.isPending(pt) || ot,
            disabled: null === Kt,
            onClick: () => {
              Jt.act(pt, Kt)
            },
            children: [Qt("smpShop:deliver"), " ", (0, Vt.jsx)(Xq, {
              amount: Rt * Tt.pricePerItem
            })]
          })]
        }) : (0, Vt.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Tt.creator ? Qt("smpShop:yourOrder") : Qt("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function uK() {
      var tt;
      const {
        t: jt
      } = (0, Wt.J)(), bt = nK(), qt = null === (tt = bt.shopInfo[bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, Kt = KK(qt, "search"), Dt = KK(qt, "creator"), Qt = qK(qt, "order"), Jt = KK(qt, "empty"), pt = RK(Kt, Qt.length > 0 || null !== Jt), [It, Tt] = (0, dt.useState)(!1), [nt, ot] = (0, dt.useState)({});
      return (0, Vt.jsx)(YK, {
        browser: pt,
        recentLabel: jt("smpShop:recentOrders"),
        action: (0, Vt.jsx)(Ct.u, {
          onClick: () => {
            Tt((tt => !tt))
          },
          children: jt("smpShop:createOrder")
        }),
        above: It && (0, Vt.jsx)(sK, {
          mode: "order",
          creator: Dt,
          catalogue: pt.catalogue,
          names: pt.names,
          searching: pt.loading,
          prices: [],
          onPickItem: pt.searchFor,
          onClose: () => {
            Tt(!1)
          }
        }),
        onBack: () => {
          Tt(!1)
        },
        summary: Qt.length > 0 && jt(1 === Qt.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Qt.length,
          price: Zq(NK(Qt, "max"))
        }),
        list: pt.loading ? (0, Vt.jsx)(Eq, {}) : Qt.length > 0 ? (0, Vt.jsx)(oK.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: WK,
          observerUpdateDeps: [Qt.length],
          children: Qt.map((tt => (0, Vt.jsx)(PK, {
            entry: tt,
            choice: pK(tt.item, nt[tt.key]),
            onChoose: jt => {
              ot({
                ...nt,
                [tt.key]: jt
              })
            }
          }, tt.key)))
        }) : Jt ? (0, Vt.jsx)(yq, {
          entry: Jt
        }) : (0, Vt.jsx)(Eq, {
          count: 3
        })
      })
    }

    function gK() {
      var tt;
      const {
        t: jt
      } = (0, Wt.J)(), bt = nK(), dt = qK(null === (tt = bt.shopInfo[bt.categoryKey]) || void 0 === tt ? void 0 : tt.items, "myOrder");
      return 0 === dt.length ? (0, Vt.jsx)("div", {
        className: "SmpScreen",
        children: (0, Vt.jsx)(Fq, {
          title: jt("smpShop:noOrders"),
          children: jt("smpShop:noOrdersHint")
        })
      }) : (0, Vt.jsx)("div", {
        className: "SmpScreen",
        children: (0, Vt.jsx)("div", {
          className: "SmpList",
          children: dt.map((tt => {
            let {
              key: dt,
              item: qt,
              meta: Kt
            } = tt;
            const Wt = bt.isPending(dt) || !1 === qt.canBuy;
            return (0, Vt.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Vt.jsx)(gq, {
                item: Kt.item,
                amount: Kt.collectable
              }), (0, Vt.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Vt.jsx)("b", {
                  children: (0, Vt.jsx)(Mq.b, {
                    text: qt.customTitle
                  })
                }), (0, Vt.jsxs)("small", {
                  children: [(0, Vt.jsx)(Xq, {
                    amount: Kt.pricePerItem
                  }), " ", jt("smpShop:each"), Kt.collectable > 0 && ` \xb7 ${jt("smpShop:readyCount",{count:Kt.collectable})}`]
                }), (0, Vt.jsx)(ZK, {
                  done: Kt.delivered,
                  of: Kt.wanted
                })]
              }), Kt.collectable > 0 ? (0, Vt.jsx)(Ct.q, {
                loading: Wt,
                onClick: () => {
                  bt.act(dt)
                },
                children: jt("smpShop:collectCount", {
                  count: Kt.collectable
                })
              }) : (0, Vt.jsx)(Ct.H, {
                loading: Wt,
                onClick: () => {
                  bt.act(dt)
                },
                children: jt("smpShop:cancel")
              })]
            }, dt)
          }))
        })
      })
    }
    const XK = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      EK = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function FK(tt, jt) {
      let bt = !1;
      const dt = {};
      for (const qt in tt) jt(qt, tt[qt]) ? dt[qt] = tt[qt] : bt = !0;
      return bt ? dt : tt
    }

    function yK(tt) {
      var jt, bt, qt, Qt;
      const {
        show: Ct,
        shopInfo: Jt,
        selectedCategoryKey: pt
      } = tt, {
        t: It
      } = (0, Wt.J)(), Tt = null !== pt && void 0 !== pt ? pt : "", nt = dK(Jt, Tt), ot = null === (jt = Jt[Tt]) || void 0 === jt ? void 0 : jt.items, rt = null !== nt, [it, Rt] = (0, dt.useState)({}), [zt, lt] = (0, dt.useState)([]), [Bt, Yt] = (0, dt.useState)(!1), [Nt, vt] = (0, dt.useState)(null), [, Ot] = (0, dt.useState)(0), St = (0, dt.useRef)(0), Mt = (0, dt.useRef)({}), Ht = (0, dt.useRef)({
        items: ot,
        pending: it,
        shopInfo: Jt,
        active: rt,
        show: Ct,
        canAfford: tt.canAfford,
        buy: tt.buy
      });
      Ht.current = {
        items: ot,
        pending: it,
        shopInfo: Jt,
        active: rt,
        show: Ct,
        canAfford: tt.canAfford,
        buy: tt.buy
      };
      const ct = (0, dt.useCallback)((tt => {
        St.current++;
        const jt = St.current;
        lt((bt => [{
          id: jt,
          text: tt
        }, ...bt].slice(0, 8))), vt(jt)
      }), []);
      (0, dt.useEffect)((() => {
        if (null === Nt) return;
        const tt = setTimeout((() => {
          vt(null)
        }), 3e3);
        return () => {
          clearTimeout(tt)
        }
      }), [Nt]), (0, dt.useEffect)((() => {
        const jt = tt.message;
        if (!jt) return;
        const {
          shopInfo: bt,
          active: dt,
          items: qt
        } = Ht.current, Kt = null !== jt.categoryKey ? null !== dK(bt, jt.categoryKey) : dt;
        (Kt || dt) && ct(jt.text), Kt && Rt((tt => FK(tt, (tt => {
          var jt, bt;
          return !XK.has(null === qt || void 0 === qt || null === (jt = qt[tt]) || void 0 === jt || null === (bt = jt.smp) || void 0 === bt ? void 0 : bt.kind)
        }))))
      }), [tt.message, ct]), (0, dt.useEffect)((() => {
        Rt((tt => FK(tt, ((tt, jt) => IK(null === ot || void 0 === ot ? void 0 : ot[tt]) === jt.snapshot))))
      }), [Jt, ot]);
      const st = Object.keys(it).length > 0;
      (0, dt.useEffect)((() => {
        if (!st) return;
        const tt = setInterval((() => {
          const {
            pending: tt,
            items: jt,
            show: bt
          } = Ht.current;
          if (!bt) return;
          Ot((tt => tt + 1));
          const dt = Date.now(),
            qt = Object.keys(tt).filter((bt => dt - tt[bt].at >= 12e3 && IK(null === jt || void 0 === jt ? void 0 : jt[bt]) === tt[bt].snapshot));
          if (0 === qt.length) return;
          const Kt = qt.some((bt => {
            var dt, qt;
            return "search" !== (null === jt || void 0 === jt || null === (dt = jt[bt]) || void 0 === dt || null === (qt = dt.smp) || void 0 === qt ? void 0 : qt.kind) || tt[bt].resend
          }));
          for (const Wt of qt) Mt.current[Wt] = dt;
          Rt((tt => FK(tt, (tt => !qt.includes(tt))))), Kt && ct(It("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(tt)
        }
      }), [st]), (0, dt.useEffect)((() => {
        Rt({})
      }), [Tt]), (0, dt.useEffect)((() => {
        Ct || Yt(!1)
      }), [Ct]);
      const mt = (0, dt.useCallback)((function(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: dt,
            pending: qt,
            canAfford: Kt,
            buy: Wt
          } = Ht.current, Dt = null === dt || void 0 === dt ? void 0 : dt[tt];
          if (!Dt || tt in qt || !1 === Dt.canBuy) return !1;
          if (!Kt(Dt, (0, Nq.d)(Dt, jt))) return !1;
          Wt(tt, Dt, jt);
          const Qt = {
            snapshot: IK(Dt),
            at: Date.now(),
            resend: bt
          };
          return Ht.current.pending = {
            ...Ht.current.pending,
            [tt]: Qt
          }, Rt((jt => ({
            ...jt,
            [tt]: Qt
          }))), !0
        }), []),
        et = (0, dt.useMemo)((() => ({
          shopInfo: Jt,
          categoryKey: Tt,
          canAfford: tt.canAfford,
          isPending: tt => tt in it,
          gaveUpAt: tt => {
            var jt;
            return null !== (jt = Mt.current[tt]) && void 0 !== jt ? jt : 0
          },
          act: mt,
          notify: ct
        })), [Jt, Tt, tt.canAfford, it, mt, ct]),
        Ut = Math.min(...Object.values(it).map((tt => tt.at))),
        Gt = st && Date.now() - Ut > 1500,
        xt = zt.length > 1,
        ht = null !== (bt = null === (qt = Jt[Tt]) || void 0 === qt ? void 0 : qt.customTitle) && void 0 !== bt ? bt : Tt,
        Zt = null === (Qt = Jt[Tt]) || void 0 === Qt ? void 0 : Qt.description;
      let Pt = null;
      return "market" === nt ? Pt = (0, Vt.jsx)(mK, {}) : "sell" === nt ? Pt = (0, Vt.jsx)(GK, {}) : "collect" === nt ? Pt = (0, Vt.jsx)(hK, {}) : "orders" === nt ? Pt = (0, Vt.jsx)(uK, {}) : "myOrders" === nt && (Pt = (0, Vt.jsx)(gK, {})), (0, Vt.jsx)(TK.Provider, {
        value: et,
        children: (0, Vt.jsx)("div", {
          className: "SmpShopHost",
          hidden: !rt,
          children: (0, Vt.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Vt.jsx)("header", {
              className: "SmpHeader",
              children: (0, Vt.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Vt.jsxs)("h2", {
                  children: [nt && (0, Vt.jsx)(Dt.d, {
                    name: EK[nt]
                  }), It(ht)]
                }), Zt && (0, Vt.jsx)("p", {
                  children: (0, Vt.jsx)(Mq.b, {
                    text: Zt
                  })
                })]
              })
            }), (0, Vt.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Ct && Pt
            }), (0, Vt.jsxs)("button", {
              type: "button",
              className: Kt()("SmpStatus", {
                SmpStatusWaiting: st,
                SmpStatusFresh: !st && null !== Nt,
                SmpStatusHasHistory: xt
              }),
              "aria-live": "polite",
              "aria-expanded": xt ? Bt : void 0,
              onClick: () => {
                xt && Yt((tt => !tt))
              },
              children: [st ? (0, Vt.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Vt.jsx)(kq, {}), It(Gt ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : zt[0] ? (0, Vt.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Vt.jsx)(Mq.b, {
                  text: zt[0].text
                })
              }, zt[0].id) : (0, Vt.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: It("smpShop:ready")
              }), xt && (0, Vt.jsx)("small", {
                children: It("smpShop:recentMessages", {
                  count: zt.length
                })
              })]
            }), Bt && xt && (0, Vt.jsx)("div", {
              className: "SmpStatusHistory",
              children: zt.map((tt => (0, Vt.jsx)("div", {
                children: (0, Vt.jsx)(Mq.b, {
                  text: tt.text
                })
              }, tt.id)))
            })]
          })
        })
      })
    }
    var LK = bt(2085),
      kK = bt(35474);
    const fK = "\x1floadout";

    function wK(tt) {
      const jt = [];
      for (const bt in tt) {
        const dt = tt[bt].loadout;
        dt && jt.push({
          categoryKey: bt,
          config: dt
        })
      }
      return jt.sort(((tt, jt) => AK(tt.config) - AK(jt.config)))
    }

    function AK(tt) {
      return "gun" === tt.slot ? 0 : tt.tier
    }

    function tW(tt) {
      const jt = [];
      for (const bt of xq(tt)) tt[bt].loadout ? jt.includes(fK) || jt.push(fK) : jt.push(bt);
      return jt
    }

    function jW(tt, jt) {
      const bt = [];
      for (const dt in tt) {
        const qt = tt[dt].loadout;
        (null === qt || void 0 === qt ? void 0 : qt.kind) === jt && bt.push({
          key: dt,
          item: tt[dt],
          meta: qt
        })
      }
      return bt.sort(((tt, jt) => {
        const bt = dW(tt.meta) - dW(jt.meta);
        return 0 !== bt ? bt : tt.meta.free !== jt.meta.free ? tt.meta.free ? -1 : 1 : tt.key.localeCompare(jt.key)
      }))
    }
    const bW = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function dW(tt) {
      return "gun" === tt.kind ? bW.indexOf(tt.gunClass) : 0
    }
    const qW = ["damage", "fireRate", "accuracy"];

    function KW(tt, jt) {
      var bt, dt, qt;
      const Kt = kK.d[tt];
      if (!Kt) return null;
      const Wt = {
        ...Kt,
        ...jt
      };
      return {
        damage: Wt.damage * (null !== (bt = Wt.shotPelletCount) && void 0 !== bt ? bt : 1),
        fireRate: WW(Wt.fireRate, null !== (dt = Wt.burstCount) && void 0 !== dt ? dt : 1, null !== (qt = Wt.burstDelay) && void 0 !== qt ? qt : 0),
        accuracy: -(Wt.altInaccuracyStanding + Wt.altInaccuracyFromShot),
        clipSize: Wt.clipSize
      }
    }

    function WW(tt, jt, bt) {
      return 6e4 * jt / (6e4 / tt + (jt - 1) * bt)
    }

    function DW(tt, jt, bt, dt) {
      if ("accuracy" !== tt) return bt <= 0 ? 1 : jt / bt;
      const qt = Math.sqrt(-dt) - Math.sqrt(-bt);
      return qt <= 0 ? 1 : 1 - (Math.sqrt(-jt) - Math.sqrt(-bt)) / qt * .94
    }

    function aW(tt) {
      let {
        iconName: jt
      } = tt;
      return it.gameBridge.lookup("isItemName", jt) ? (0, Vt.jsx)(Sq.d, {
        itemName: jt,
        amount: 1
      }) : (0, Vt.jsx)(Dt.d, {
        name: jt,
        className: "2x"
      })
    }
    const QW = {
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

    function CW(tt) {
      let {
        entry: jt,
        stats: bt,
        bars: dt,
        compared: qt,
        buy: Qt,
        canAfford: Ct,
        currency: Jt
      } = tt;
      const {
        t: pt
      } = (0, Wt.J)(), {
        meta: It
      } = jt;
      return (0, Vt.jsxs)("div", {
        className: Kt()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: It.equipped,
          LoadoutCardLocked: !It.unlocked
        }),
        children: [!It.unlocked && (0, Vt.jsx)(Dt.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Vt.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Vt.jsx)(Sq.d, {
            itemName: It.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Vt.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Vt.jsx)("b", {
            children: jt.key
          }), (0, Vt.jsxs)("small", {
            children: [pt(QW[It.gunClass]), bt && (0, Vt.jsxs)(Vt.Fragment, {
              children: [" \xb7 ", pt("loadoutShop:rounds", {
                count: bt.clipSize
              })]
            })]
          })]
        }), bt && dt && (0, Vt.jsx)("div", {
          className: "LoadoutStats",
          children: qW.map((tt => {
            const jt = qt ? function(tt, jt) {
              const bt = Math.max(Math.abs(tt), Math.abs(jt), 1);
              return Math.abs(tt - jt) / bt < .05 ? null : tt > jt ? "better" : "worse"
            }(bt[tt], qt[tt]) : null;
            return (0, Vt.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Vt.jsx)("span", {
                children: pt(`loadoutShop:${tt}`)
              }), (0, Vt.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Vt.jsx)("i", {
                  className: Kt()({
                    LoadoutBarBetter: "better" === jt,
                    LoadoutBarWorse: "worse" === jt
                  }),
                  style: {
                    width: 100 * dt[tt] + "%"
                  }
                })
              })]
            }, tt)
          }))
        }), (0, Vt.jsx)(VW, {
          entry: jt,
          buy: Qt,
          canAfford: Ct,
          currency: Jt
        })]
      })
    }

    function JW(tt) {
      let {
        entry: jt,
        buy: bt,
        canAfford: dt,
        currency: qt
      } = tt;
      const {
        meta: Wt
      } = jt;
      return (0, Vt.jsxs)("div", {
        className: Kt()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Wt.equipped,
          LoadoutCardLocked: !Wt.unlocked
        }),
        children: [!Wt.unlocked && (0, Vt.jsx)(Dt.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Vt.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Vt.jsx)(Dt.d, {
            name: Wt.icon
          })
        }), (0, Vt.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Vt.jsx)("b", {
            children: jt.key
          }), (0, Vt.jsx)("small", {
            children: Wt.description
          })]
        }), (0, Vt.jsx)(VW, {
          entry: jt,
          buy: bt,
          canAfford: dt,
          currency: qt
        })]
      })
    }

    function VW(tt) {
      let {
        entry: jt,
        buy: bt,
        canAfford: dt,
        currency: qt
      } = tt;
      const {
        t: Qt
      } = (0, Wt.J)(), {
        meta: Jt,
        item: pt
      } = jt, It = () => {
        bt(jt.key, pt)
      };
      return (0, Vt.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Jt.equipped && (0, Vt.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Vt.jsx)(Dt.d, {
            name: "check"
          }), Qt("loadoutShop:equipped")]
        }), Jt.unlocked && !Jt.equipped && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)("span", {
            className: "LoadoutCardState",
            children: Jt.free ? Qt("loadoutShop:free") : Qt("loadoutShop:owned")
          }), (0, Vt.jsx)(Ct.f, {
            className: "LoadoutCardButton",
            disabled: !dt,
            onClick: It,
            children: Qt("loadoutShop:equip")
          })]
        }), !Jt.unlocked && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsxs)("span", {
            className: Kt()("LoadoutPrice", {
              LoadoutPriceShort: !dt
            }),
            children: [qt && (0, Vt.jsx)("span", {
              className: "LoadoutPriceIcon",
              style: {
                color: qt.iconColour
              },
              children: (0, Vt.jsx)(aW, {
                iconName: qt.icon
              })
            }), pt.cost]
          }), (0, Vt.jsx)(Ct.q, {
            className: "LoadoutCardButton",
            disabled: !dt,
            onClick: It,
            children: Qt("loadoutShop:unlock")
          })]
        })]
      })
    }

    function pW(tt) {
      let {
        shopInfo: jt,
        selectedCategoryKey: bt,
        selectCategory: qt,
        buy: Kt,
        canAfford: Dt,
        currencyAmounts: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Wt.J)(), Jt = wK(jt), {
        loadout: pt,
        items: It
      } = jt[bt], Tt = tt => Dt(tt, (0, Nq.d)(tt, null)), nt = {
        buy: (tt, jt) => {
          Tt(jt) && Kt(tt, jt)
        },
        affordable: Tt,
        currencyAmounts: Qt
      };
      return (0, Vt.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Vt.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Vt.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Vt.jsx)("h2", {
              children: Ct("loadoutShop:title")
            }), (0, Vt.jsx)("p", {
              children: Ct("loadoutShop:subtitle")
            })]
          }), (0, Vt.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Jt.map((tt => {
              var Kt, Wt;
              const {
                config: Dt
              } = tt;
              return (0, Vt.jsxs)(dt.Fragment, {
                children: ["perk" === Dt.slot && (0, Vt.jsx)(TW, {
                  points: Dt.points,
                  reached: (null !== (Kt = null === Qt || void 0 === Qt || null === (Wt = Qt[Dt.pointsCurrency]) || void 0 === Wt ? void 0 : Wt.amount) && void 0 !== Kt ? Kt : 0) >= Dt.points
                }), (0, Vt.jsx)(nW, {
                  slot: tt,
                  items: jt[tt.categoryKey].items,
                  selected: tt.categoryKey === bt,
                  onClick: () => {
                    qt(tt.categoryKey)
                  }
                })]
              }, tt.categoryKey)
            }))
          }), (0, Vt.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === pt || void 0 === pt ? void 0 : pt.slot) && (0, Vt.jsx)(rW, {
              items: It,
              ...nt
            }), "perk" === (null === pt || void 0 === pt ? void 0 : pt.slot) && (0, Vt.jsxs)(Vt.Fragment, {
              children: [(0, Vt.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Ct("loadoutShop:tierPicker", {
                  tier: pt.tier,
                  points: pt.points
                })
              }), (0, Vt.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: jW(It, "perk").map((tt => (0, Vt.jsx)(JW, {
                  entry: tt,
                  buy: nt.buy,
                  canAfford: Tt(tt.item),
                  currency: IW(Qt, tt.item)
                }, tt.key)))
              })]
            })]
          })]
        })
      })
    }

    function IW(tt, jt) {
      return jt.currency ? null === tt || void 0 === tt ? void 0 : tt[jt.currency] : void 0
    }

    function TW(tt) {
      let {
        points: jt,
        reached: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: Kt()("LoadoutStep", {
          LoadoutStepReached: bt
        }),
        title: dt("loadoutShop:pointsTooltip", {
          points: jt
        }),
        children: [(0, Vt.jsx)(Dt.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Vt.jsxs)("span", {
          children: [bt && (0, Vt.jsx)(Dt.d, {
            name: "check"
          }), dt("loadoutShop:points", {
            points: jt
          })]
        })]
      })
    }

    function nW(tt) {
      let {
        slot: jt,
        items: bt,
        selected: dt,
        onClick: qt
      } = tt;
      const {
        t: Qt
      } = (0, Wt.J)(), {
        config: Ct
      } = jt, Jt = "gun" === Ct.slot ? oW(jW(bt, "gun")) : oW(jW(bt, "perk")), pt = "gun" === Ct.slot ? Qt("loadoutShop:gun") : Qt("loadoutShop:tier", {
        tier: Ct.tier
      });
      return (0, Vt.jsxs)("button", {
        type: "button",
        className: Kt()("LoadoutSlot", {
          LoadoutSlotSelected: dt,
          LoadoutSlotEmpty: !Jt
        }),
        "data-pad-tab": !0,
        "data-pad-selected": dt ? "true" : void 0,
        "aria-pressed": dt,
        onClick: qt,
        children: [(0, Vt.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Jt || void 0 === Jt ? void 0 : Jt.meta.kind) && (0, Vt.jsx)(Sq.d, {
            itemName: Jt.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Jt || void 0 === Jt ? void 0 : Jt.meta.kind) && (0, Vt.jsx)(Dt.d, {
            name: Jt.meta.icon
          }), !Jt && (0, Vt.jsx)(Dt.d, {
            name: "plus"
          })]
        }), (0, Vt.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Vt.jsx)("small", {
            children: pt
          }), (0, Vt.jsx)("b", {
            children: Jt ? Jt.key : Qt("gun" === Ct.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function oW(tt) {
      var jt;
      return null !== (jt = tt.find((tt => tt.meta.equipped))) && void 0 !== jt ? jt : null
    }

    function rW(tt) {
      let {
        items: jt,
        buy: bt,
        affordable: dt,
        currencyAmounts: qt
      } = tt;
      const {
        t: Kt
      } = (0, Wt.J)(), Dt = jW(jt, "gun"), Qt = oW(Dt), Ct = {};
      for (const {
          meta: Wt
        }
        of Dt) {
        const tt = LK.e.get(`${Wt.gun}GunStats`),
          jt = KW(Wt.gun, tt);
        jt && (Ct[Wt.gun] = jt)
      }
      const Jt = function(tt) {
          const jt = {},
            bt = {};
          for (const qt of qW) {
            jt[qt] = -1 / 0, bt[qt] = 1 / 0;
            for (const dt in tt) jt[qt] = Math.max(jt[qt], tt[dt][qt]), bt[qt] = Math.min(bt[qt], tt[dt][qt])
          }
          const dt = {};
          for (const qt in tt) {
            dt[qt] = {};
            for (const Kt of qW) dt[qt][Kt] = Math.max(.06, DW(Kt, tt[qt][Kt], jt[Kt], bt[Kt]))
          }
          return dt
        }(Ct),
        pt = Qt ? Ct[Qt.meta.gun] : void 0,
        [It, Tt] = Kt("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [Qt && (0, Vt.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [It, (0, Vt.jsx)("b", {
            className: "LoadoutGold",
            children: Qt.key
          }), Tt]
        }), (0, Vt.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Dt.map((tt => (0, Vt.jsx)(CW, {
            entry: tt,
            stats: Ct[tt.meta.gun],
            bars: Jt[tt.meta.gun],
            compared: tt.meta.equipped ? void 0 : pt,
            buy: bt,
            canAfford: dt(tt.item),
            currency: IW(qt, tt.item)
          }, tt.key)))
        })]
      })
    }
    var iW = bt(35485),
      RW = bt(35476);

    function zW(tt) {
      let {
        currency: jt,
        info: bt,
        smaller: qt,
        show: Wt
      } = tt;
      const Dt = (0, dt.useRef)(null);
      (0, RW.g)(jt, Dt, Wt);
      const Qt = (0, RW.k)(jt, bt.amount);
      return (0, Vt.jsxs)("div", {
        className: Kt()("ShopCurrencyDiv", {
          SmallText: qt
        }),
        children: [(0, Vt.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Vt.jsx)("div", {
            ref: Dt,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: bt.iconColour
            },
            children: (0, Vt.jsx)(aW, {
              iconName: bt.icon
            })
          }), "\xa0", (0, iW.c)(Qt, 6)]
        }), void 0 !== bt.subtext && bt.subtext.length > 0 && (0, Vt.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Vt.jsx)(Mq.b, {
            text: bt.subtext
          })
        })]
      })
    }
    class lW {
      constructor(tt) {
        this.info = tt
      }
      static fromShopInfo(tt) {
        const jt = {};
        for (const bt in tt) {
          const dt = !0 === tt[bt].redDot && !0 !== tt[bt].forceRemoveRedDot;
          jt[bt] = {
            redDot: dt,
            items: {}
          };
          for (const qt in tt[bt].items) {
            const dt = tt[bt].items[qt],
              Kt = !0 === dt.redDot && !0 !== dt.forceRemoveRedDot;
            jt[bt].items[qt] = {
              redDot: Kt
            }
          }
        }
        return new lW(jt)
      }
      anyCategoryHasRedDots() {
        for (const tt in this.info)
          if (this.categoryHasRedDot(tt)) return !0;
        return !1
      }
      doesCategoryExist(tt) {
        return !(0, Sb.C)(this.info[tt])
      }
      categoryHasRedDot(tt) {
        return !0 === this.info[tt].redDot
      }
      updateCategoryRedDot(tt, jt) {
        this.info[tt].redDot = jt
      }
      doesItemExist(tt, jt) {
        return this.doesCategoryExist(tt) && !(0, Sb.C)(this.info[tt].items[jt])
      }
      itemHasRedDot(tt, jt) {
        return !0 === this.info[tt].items[jt].redDot
      }
      updateItemRedDot(tt, jt, bt) {
        this.info[tt].items[jt].redDot = bt
      }
      shallowCopy() {
        return new lW(this.info)
      }
    }

    function BW(tt, jt) {
      return `${tt}\x1f${jt}`
    }

    function YW(tt, jt, bt) {
      const dt = lW.fromShopInfo(tt);
      for (const Dt in tt) {
        var qt;
        if (bt.doesCategoryExist(Dt)) {
          (null === (qt = jt[Dt]) || void 0 === qt ? void 0 : qt.redDot) === tt[Dt].redDot && dt.updateCategoryRedDot(Dt, bt.categoryHasRedDot(Dt));
          for (const qt in tt[Dt].items) {
            var Kt, Wt;
            bt.doesItemExist(Dt, qt) && ((null === (Kt = jt[Dt]) || void 0 === Kt || null === (Wt = Kt.items[qt]) || void 0 === Wt ? void 0 : Wt.redDot) === tt[Dt].items[qt].redDot && dt.updateItemRedDot(Dt, qt, bt.itemHasRedDot(Dt, qt)))
          }
        }
      }
      return dt
    }

    function NW(tt, jt, bt, dt) {
      if (null !== jt && !dt) return jt;
      if (null === bt || !tt[bt]) {
        const jt = xq(tt);
        return jt.length > 0 ? jt[0] : null
      }
      return bt
    }

    function vW(tt, jt, bt) {
      if ((0, Sb.C)(tt) || 0 === Object.keys(tt).length) return {
        shopInfo: {},
        redDotInfo: lW.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: dt,
        autoSelectCategory: qt
      } = function(tt) {
        const jt = St.siteUsedData[St.siteUsed].adConfig.showRewardedAds,
          bt = {};
        let dt = null;
        for (const qt in tt) {
          const Kt = tt[qt],
            Wt = {};
          let Dt = !1;
          for (const tt in Kt.items) {
            const bt = Kt.items[tt];
            (0, Nq.l)(bt, jt) && (Wt[tt] = bt, Dt = !0)
          }
          Dt && (bt[qt] = {
            ...Kt,
            items: Wt
          }, !0 === Kt.autoSelectCategory && (dt = qt))
        }
        return {
          shopInfo: bt,
          autoSelectCategory: dt
        }
      }(tt);
      return {
        shopInfo: dt,
        redDotInfo: YW(dt, jt.shopInfo, jt.redDotInfo),
        selectedCategoryKey: NW(dt, qt, jt.selectedCategoryKey, bt)
      }
    }

    function OW(tt, jt, bt, dt, qt) {
      const Kt = {},
        Wt = (tt, jt, Wt, Dt) => {
          var Qt, Ct;
          const Jt = BW(tt, jt),
            Vt = null !== (Qt = bt[Jt]) && void 0 !== Qt ? Qt : bt[jt];
          if (null !== (Ct = Dt.userInput) && void 0 !== Ct && Ct.type) switch (Dt.userInput.type) {
            case "dropdown": {
              var pt;
              const tt = !Vt || !Dt.userInput.dropdownOptions.some((tt => (0, Nq.f)(tt) === Vt)),
                jt = Dt.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Wt || void 0 === Wt || null === (pt = Wt.userInput) || void 0 === pt ? void 0 : pt.type) || JSON.stringify(Wt.userInput.dropdownOptions) !== JSON.stringify(Dt.userInput.dropdownOptions)),
                bt = Dt.userInput,
                dt = !(0, Sb.C)(bt.initialValue) && bt.dropdownOptions.some((tt => (0, Nq.f)(tt) === bt.initialValue));
              var It;
              if (tt || jt)
                if (dt) Kt[Jt] = null !== (It = Dt.userInput.initialValue) && void 0 !== It ? It : null;
                else Dt.userInput.dropdownOptions.length > 0 ? Kt[Jt] = (0, Nq.f)(Dt.userInput.dropdownOptions[0]) : Kt[Jt] = null;
              else Kt[Jt] = Vt;
              return
            }
            case "text":
            case "number":
              var Tt, nt, ot;
              if ((null === Wt || void 0 === Wt ? void 0 : Wt.userInput) !== Dt.userInput) Kt[Jt] = null !== (Tt = null !== (nt = Dt.userInput.initialValue) && void 0 !== nt ? nt : Vt) && void 0 !== Tt ? Tt : "";
              else Kt[Jt] = null !== (ot = null !== Vt && void 0 !== Vt ? Vt : Dt.userInput.initialValue) && void 0 !== ot ? ot : "";
              return;
            case "color":
              var rt, it, Rt;
              if ((null === Wt || void 0 === Wt ? void 0 : Wt.userInput) !== Dt.userInput) Kt[Jt] = null !== (rt = null !== (it = Dt.userInput.initialValue) && void 0 !== it ? it : Vt) && void 0 !== rt ? rt : "#000000";
              else Kt[Jt] = null !== (Rt = null !== Vt && void 0 !== Vt ? Vt : Dt.userInput.initialValue) && void 0 !== Rt ? Rt : "#000000";
              return;
            case "player": {
              const tt = (0, Nq.i)(dt, qt, Dt.userInput);
              return void(Vt && tt.includes(Vt) ? Kt[Jt] = Vt : Kt[Jt] = tt.length > 0 ? tt[0] : null)
            }
          }
        };
      for (const Qt in tt)
        for (const bt in tt[Qt].items) {
          var Dt;
          const dt = tt[Qt].items[bt];
          Wt(Qt, bt, null === (Dt = jt[Qt]) || void 0 === Dt ? void 0 : Dt.items[bt], dt)
        }
      return Kt
    }

    function SW(tt, jt) {
      return !(0, Sb.C)(jt) && !(0, Sb.C)(tt) && jt in tt
    }
    const MW = (0, dt.memo)((function(tt) {
      var jt, bt;
      let {
        show: qt
      } = tt;
      const Wt = (0, kj.f)("players", UW),
        Dt = (0, kj.f)("players", GW),
        Jt = (0, Uq.b)(),
        [It, Tt] = (0, dt.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: lW.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        ot = (0, dt.useRef)(""),
        rt = (0, dt.useRef)(null),
        Rt = (0, dt.useRef)(null),
        zt = (0, dt.useRef)(0),
        lt = (0, dt.useRef)(void 0),
        Bt = (0, dt.useRef)(null),
        Yt = (0, dt.useRef)(It),
        vt = (0, dt.useRef)(null),
        Ot = It.redDotInfo.anyCategoryHasRedDots(),
        [St, Mt] = (0, dt.useState)(null),
        Ht = (0, dt.useRef)(!1);
      let ct = !1,
        st = 0,
        mt = 0;
      if (It.currencyAmounts) {
        for (const tt in It.currencyAmounts) {
          var et;
          const jt = It.currencyAmounts[tt];
          jt.hidden || (st++, (null === (et = jt.subtext) || void 0 === et ? void 0 : et.length) > 0 && mt++)
        }
        ct = st + mt > 4
      }(0, dt.useEffect)((() => {
        Mb.k.kC("showShopIconRedDot", Ot, !0)
      }), [Ot]), (0, dt.useEffect)((() => {
        it.gameBridge.send("setShopOpen", qt), qt || (clearTimeout(lt.current), Tt((tt => tt.awaitingPurchase ? {
          ...tt,
          awaitingPurchase: !1
        } : tt)))
      }), [qt]), (0, dt.useEffect)((() => () => {
        it.gameBridge.send("setShopOpen", !1), clearTimeout(lt.current)
      }), []), (0, dt.useEffect)((() => {
        Yt.current = It
      }), [It]), (0, dt.useEffect)((() => {
        if (null === St) return;
        return (0, mq.d)("pointerdown", (tt => {
          const jt = tt.target;
          null !== jt && void 0 !== jt && jt.closest(".ShopItem") || Mt(null)
        }))
      }), [St]);
      const Ut = tt => {
          Tt((jt => ({
            ...jt,
            ...tt
          })))
        },
        Gt = tt => {
          var jt;
          clearTimeout(null === (jt = It.onBoughtInfo) || void 0 === jt ? void 0 : jt.timeout);
          const bt = setTimeout((() => {
            Ut({
              onBoughtInfo: null
            })
          }), 3e3);
          ot.current = tt, Ut({
            onBoughtInfo: {
              text: tt,
              timeout: bt,
              categoryKey: rt.current
            }
          })
        },
        ht = tt => {
          const jt = vW(tt, It, !0);
          return 0 === Object.keys(jt.shopInfo).length && Nt.e.set({
            openEverythingMenuName: null
          }), {
            ...jt,
            userInputsPerItem: OW(jt.shopInfo, It.shopInfo, It.userInputsPerItem, Wt, Dt)
          }
        },
        Zt = () => {
          var tt;
          return null !== (tt = vt.current) && void 0 !== tt ? tt : It
        },
        Pt = tt => {
          const jt = Zt(),
            bt = vW(tt, jt, !1);
          vt.current = bt;
          const dt = bt.redDotInfo.anyCategoryHasRedDots();
          dt !== jt.redDotInfo.anyCategoryHasRedDots() && Mb.k.kC("showShopIconRedDot", dt, !0)
        },
        ut = () => {
          const tt = vt.current;
          null !== tt && (vt.current = null, Tt((jt => {
            const bt = OW(tt.shopInfo, jt.shopInfo, jt.userInputsPerItem, Wt, Dt);
            return {
              ...jt,
              ...tt,
              userInputsPerItem: bt
            }
          })))
        },
        gt = (tt, jt, bt) => {
          const dt = It.selectedCategoryKey,
            qt = BW(dt, tt),
            Kt = null !== bt && void 0 !== bt ? bt : It.userInputsPerItem[qt],
            Wt = {
              categoryKey: dt,
              itemKey: tt,
              userInput: Kt
            };
          if (rt.current = dt, jt.isRewardedAd) {
            if (Date.now() - zt.current < 5e3) return;
            (0, Hj.X)((() => {
              var bt, dt, Kt;
              console.log("bought rewarded ad");
              const Dt = vt.current,
                Qt = (null !== Dt && void 0 !== Dt ? Dt : Yt.current).shopInfo,
                Ct = Wt.categoryKey ? null === (bt = Qt[Wt.categoryKey]) || void 0 === bt ? void 0 : bt.items[tt] : null;
              if (!Ct || !Ct.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (dt = jt.userInput) || void 0 === dt ? void 0 : dt.type) === (null === Ct || void 0 === Ct || null === (Kt = Ct.userInput) || void 0 === Kt ? void 0 : Kt.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Jt,
                userInputsPerItem: Vt
              } = Yt.current, pt = Ft.current;
              Wt.userInput = (null === Dt ? Vt : OW(Dt.shopInfo, Jt, Vt, pt.playerIds, pt.localPlayerId))[qt], it.gameBridge.send("buyShopItem", Wt), jt.onBoughtMessage && Gt(jt.onBoughtMessage)
            })), zt.current = Date.now()
          } else {
            it.gameBridge.send("buyShopItem", Wt), Ut({
              awaitingPurchase: !0
            }), clearTimeout(lt.current), lt.current = setTimeout((() => {
              Bt.current = null, Ut({
                awaitingPurchase: !1
              })
            }), 1e3);
            const tt = (0, Nq.d)(jt, Kt);
            if (Bt.current = null, !isNaN(tt) && SW(It.currencyAmounts, jt.currency)) {
              0 !== tt && (Bt.current = {
                currency: jt.currency,
                amountBefore: It.currencyAmounts[jt.currency].amount
              });
              const bt = {
                ...It.currencyAmounts
              };
              bt[jt.currency].amount -= tt, Ut({
                currencyAmounts: bt
              })
            }
            jt.onBoughtMessage && Gt(jt.onBoughtMessage)
          }
        },
        Xt = (tt, jt) => {
          if (null === jt || !tt.shopInfo[jt]) return tt;
          let bt = tt.redDotInfo;
          return bt.categoryHasRedDot(jt) && (bt.updateCategoryRedDot(jt, !1), bt = bt.shallowCopy()), {
            ...tt,
            selectedCategoryKey: jt,
            redDotInfo: bt
          }
        },
        Et = tt => {
          ut(), Tt((jt => Xt(jt, tt)))
        };
      (0, qb.g)(eq.j, (() => {
        ut(), Tt((tt => {
          const jt = (0, eq.n)(xq(tt.shopInfo), tt.selectedCategoryKey, (jt => (0, eq.g)(tt.shopInfo[jt].items)));
          return jt === tt.selectedCategoryKey ? tt : Xt(tt, jt)
        }))
      })), (0, qb.g)("showShopFromServer", (tt => {
        let {
          toggle: jt,
          ej: bt
        } = tt;
        const dt = 0 !== Object.keys(Zt().shopInfo).length;
        bt && Et(bt), !dt || jt && qt ? Nt.e.set({
          openEverythingMenuName: null
        }) : Nt.e.set({
          openEverythingMenuName: cj.t.SHOP
        })
      })), (0, qb.g)("closeShopOnDamaged", (() => {
        qt && Nt.e.set({
          openEverythingMenuName: null
        })
      })), (0, qb.g)("overShopInfo", (tt => {
        Gt(tt)
      })), (0, nt.g)("currencyAmounts", (tt => {
        var jt;
        const bt = Bt.current;
        bt && (null === tt || void 0 === tt || null === (jt = tt[bt.currency]) || void 0 === jt ? void 0 : jt.amount) === bt.amountBefore ? Ut({
          currencyAmounts: tt
        }) : (Bt.current = null, Ut({
          currencyAmounts: tt,
          awaitingPurchase: !1
        }))
      })), (0, nt.g)("shopInfo", (tt => {
        qt ? Ut({
          ...ht(tt),
          awaitingPurchase: !1
        }) : Pt(tt)
      })), (0, dt.useLayoutEffect)((() => {
        qt && ut()
      }), [qt]);
      const Ft = (0, dt.useRef)({
        playerIds: Wt,
        localPlayerId: Dt
      });
      (0, dt.useEffect)((() => {
        Ft.current.playerIds === Wt && Ft.current.localPlayerId === Dt || (Ft.current = {
          playerIds: Wt,
          localPlayerId: Dt
        }, qt ? Tt((tt => {
          const jt = ht(tt.shopInfo);
          return {
            ...tt,
            ...jt
          }
        })) : Pt(Zt().shopInfo))
      }), [Wt, Dt]);
      const yt = It.selectedCategoryKey,
        Lt = (tt, jt) => {
          var bt, dt;
          return (isNaN(jt) || (0, Sb.C)(tt.currency) || SW(It.currencyAmounts, tt.currency) && jt <= It.currencyAmounts[tt.currency].amount) && (null === (bt = tt.canBuy) || void 0 === bt || bt) && !(null !== (dt = tt.hidden) && void 0 !== dt && dt)
        },
        kt = (tt, jt) => {
          var bt, dt, qt;
          const Wt = BW(yt, tt),
            Dt = It.shopInfo[yt].items[tt],
            Jt = It.userInputsPerItem[Wt],
            pt = (0, Nq.d)(Dt, Jt),
            Tt = Lt(Dt, pt),
            nt = Dt.enchant,
            ot = nt ? (0, xt.wb)(null !== (bt = Dt.customTitle) && void 0 !== bt ? bt : tt, {
              colour: xt.qb[nt.tier]
            }) : null !== (dt = Dt.customTitle) && void 0 !== dt ? dt : tt,
            rt = jt => {
              const bt = null !== jt && void 0 !== jt ? jt : Jt,
                dt = void 0 !== jt ? (0, Nq.d)(Dt, jt) : pt;
              Lt(Dt, dt) && null !== bt && gt(tt, Dt, jt);
              let qt = It.redDotInfo;
              qt.itemHasRedDot(yt, tt) && (qt.updateItemRedDot(yt, tt, !1), qt = qt.shallowCopy()), Ut({
                redDotInfo: qt
              })
            };
          return (0, Vt.jsxs)("div", {
            className: Kt()("ShopItem", {
              ShopItemNoInput: !Dt.userInput,
              ShopItemNoInputCanBuy: !Dt.userInput && Tt,
              ShopItemNoInputSelected: Dt.isSelected,
              ShopItemEnchant: !!nt
            }),
            "data-pad-focusable": !Dt.userInput || void 0,
            "data-pad-unavailable": !Dt.userInput && !Tt || void 0,
            "data-pad-repeat": null !== (qt = (0, eq.c)(Dt)) && void 0 !== qt ? qt : void 0,
            "data-pad-repeat-wait": It.awaitingPurchase || void 0,
            onClick: () => {
              if (nt && Ht.current) {
                if (St !== Wt) return void Mt(Wt);
                Mt(null)
              }
              Dt.userInput || rt()
            },
            onPointerDown: tt => {
              nt && (Ht.current = (0, Oq.r)(tt))
            },
            onPointerEnter: tt => {
              nt && !(0, Oq.r)(tt) && Mt(Wt)
            },
            onPointerLeave: tt => {
              nt && !(0, Oq.r)(tt) && Mt((tt => tt === Wt ? null : tt))
            },
            style: {
              zIndex: Object.keys(It.shopInfo[yt].items).length - jt
            },
            children: [It.redDotInfo.itemHasRedDot(yt, tt) && (0, Vt.jsx)(Qt.e, {
              top: "-6px",
              right: "-6px"
            }), Dt.badge && (0, Vt.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Vt.jsx)("div", {
                className: Kt()("ShopBadgeMain", Dt.badge.type),
                children: (0, Vt.jsx)(Mq.b, {
                  text: Dt.badge.text
                })
              })
            }), (0, Vt.jsx)("div", {
              className: "ShopItemLeft",
              children: Dt.image && (0, Vt.jsx)(HW, {
                item: Dt,
                minWidth: 5,
                minHeight: 4.8
              })
            }), (0, Vt.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Vt.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Vt.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Vt.jsx)(Mq.b, {
                    text: ot
                  })
                }), (0, Vt.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Vt.jsx)(Mq.b, {
                    text: Dt.description
                  })
                })]
              }), Dt.userInput && (0, Vt.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: tt => {
                  tt.stopPropagation()
                },
                children: [(0, Vt.jsx)(mW, {
                  item: Dt,
                  currInput: Jt,
                  updateInput: jt => {
                    ((tt, jt, bt) => {
                      const dt = BW(tt, jt),
                        qt = {
                          ...It.userInputsPerItem
                        };
                      qt[dt] = bt, Ut({
                        userInputsPerItem: qt
                      })
                    })(yt, tt, jt)
                  },
                  onSubmit: tt => {
                    rt(tt)
                  }
                }), ("dropdown" !== Dt.userInput.type || !Dt.userInput.autoSubmit) && (0, Vt.jsx)(Ct.f, {
                  className: "ItemCostButton",
                  disabled: !Tt && null !== Jt,
                  onClick: () => {
                    rt()
                  },
                  children: (0, Vt.jsx)(sW, {
                    item: Dt,
                    cost: pt,
                    currencyAmounts: It.currencyAmounts
                  })
                })]
              })]
            }), !Dt.userInput && (0, Vt.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Vt.jsx)(sW, {
                item: Dt,
                cost: pt,
                currencyAmounts: It.currencyAmounts
              })
            }), nt && St === Wt && (0, Vt.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Vt.jsx)(Mq.b, {
                text: ot
              }), (0, Vt.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Vt.jsx)(Mq.b, {
                  text: (0, vq.b)("", nt.enchantments, nt.enchantmentData)
                })
              })]
            })]
          }, Wt)
        },
        ft = function(tt) {
          for (const jt in tt)
            if (tt[jt].smp) return !0;
          return !1
        }(It.shopInfo),
        wt = dK(It.shopInfo, yt),
        At = function(tt, jt) {
          var bt;
          return !!jt && !(null === (bt = tt[jt]) || void 0 === bt || !bt.loadout)
        }(It.shopInfo, yt),
        tj = (0, Vt.jsx)("div", {
          className: Kt()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== It.onBoughtInfo
          }),
          children: (0, Vt.jsx)(Mq.b, {
            text: ot.current
          })
        });
      return (0, Vt.jsx)(Bq.e, {
        className: "Menu ShopBody",
        show: qt,
        children: 0 !== Object.keys(It.shopInfo).length && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Vt.jsx)(pt, {
              items: tW(It.shopInfo).map((tt => {
                var jt;
                return tt === fK ? {
                  id: tt,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: tt,
                  title: null !== (jt = It.shopInfo[tt].customTitle) && void 0 !== jt ? jt : tt,
                  redDot: It.redDotInfo.categoryHasRedDot(tt)
                }
              })),
              link: Jt ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: () => {
                  (0, Gq.g)({
                    page: (0, Gq.d)(),
                    source: "shop"
                  })
                }
              } : void 0,
              selectedItemId: At ? fK : yt,
              onClick: tt => {
                tt !== fK ? Et(tt) : At || Et(wK(It.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, eq.e)(yt)
            }), (0, Vt.jsx)("div", {
              className: "MenuSideBarFooter",
              children: It.currencyAmounts && Object.keys(It.currencyAmounts).map((tt => {
                const jt = It.currencyAmounts[tt];
                return jt.hidden ? null : (0, Vt.jsx)(zW, {
                  currency: tt,
                  info: jt,
                  smaller: ct,
                  show: qt
                }, tt)
              }))
            })]
          }), (0, Vt.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [ft && (0, Vt.jsx)(yK, {
              show: qt,
              shopInfo: It.shopInfo,
              selectedCategoryKey: yt,
              buy: (tt, jt, bt) => {
                gt(tt, jt, bt)
              },
              canAfford: Lt,
              message: It.onBoughtInfo
            }), At && qt && (0, Vt.jsxs)(Vt.Fragment, {
              children: [tj, (0, Vt.jsx)(pW, {
                shopInfo: It.shopInfo,
                selectedCategoryKey: yt,
                selectCategory: Et,
                buy: gt,
                canAfford: Lt,
                currencyAmounts: It.currencyAmounts
              })]
            }), null === wt && !At && (0, Vt.jsxs)(Vt.Fragment, {
              children: [tj, (0, Vt.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Vt.jsxs)("div", {
                  className: "ShopItemsInner",
                  children: [(null === (jt = It.shopInfo[yt]) || void 0 === jt ? void 0 : jt.description) && (0, Vt.jsx)("div", {
                    className: "ShopCategoryDescription",
                    children: (0, Vt.jsx)(Mq.b, {
                      text: It.shopInfo[yt].description
                    })
                  }), qt && (0, Vt.jsx)("div", {
                    className: "ShopItems",
                    ref: Rt,
                    "data-pad-initial-area": !0,
                    children: xq(null === (bt = It.shopInfo[yt]) || void 0 === bt ? void 0 : bt.items).map(((tt, jt) => kt(tt, jt)))
                  })]
                })
              })]
            })]
          })]
        })
      })
    }));

    function HW(tt) {
      let {
        item: jt,
        minWidth: bt,
        minHeight: dt
      } = tt;
      const {
        image: qt,
        schematicId: Kt,
        imageColour: Wt
      } = jt;
      if (Kt) return (0, Vt.jsx)("div", {
        className: "ShopSchematic",
        style: {
          width: `${bt}rem`,
          height: `${dt}rem`
        },
        children: (0, Vt.jsx)(Hq.d, {
          game: {
            schematicId: Kt
          }
        })
      });
      var Qt, Ct;
      if ((0, Sq.e)(qt)) return (0, Vt.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${bt}rem`,
          height: "0",
          minHeight: `${dt}rem`
        },
        children: (0, Vt.jsx)(Sq.d, {
          itemName: qt,
          amount: null !== (Qt = jt.amount) && void 0 !== Qt ? Qt : 0,
          amountFontSize: dt / 4 + "rem",
          enchantmentTier: null === (Ct = jt.enchant) || void 0 === Ct ? void 0 : Ct.tier
        })
      });
      const Jt = qt.slice(-4);
      return ".jpg" === Jt || ".png" === Jt ? (0, Vt.jsx)(cW, {
        image: qt,
        minWidth: bt
      }) : (0, Vt.jsx)(Dt.d, {
        name: qt,
        className: "SelectedItemImage",
        style: {
          color: Wt
        }
      })
    }

    function cW(tt) {
      let {
        image: jt,
        minWidth: bt
      } = tt;
      const {
        gameNameWithVariation: dt
      } = (0, kj.g)("connectedGame"), qt = jt.endsWith(".jpg");
      return (0, Vt.jsx)("img", {
        className: Kt()({
          ShopPixelImage: !qt
        }),
        style: {
          width: `${qt?1.6*bt:bt}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,xt._b)(dt)}/${jt}`,
        alt: jt,
        draggable: !1
      })
    }

    function sW(tt) {
      let {
        item: jt,
        cost: bt,
        currencyAmounts: dt
      } = tt;
      const qt = !isNaN(bt) && 0 !== bt && SW(dt, jt.currency);
      let Kt = null;
      return jt.buyButtonText ? Kt = jt.buyButtonText : qt ? (Kt = bt, jt.sell && (Kt = -1 * bt), Kt = Kt.toString()) : 0 === bt ? Kt = "Free" : jt.isRewardedAd && (Kt = "Watch ad"), (0, Sb.C)(Kt) || " " === Kt ? null : (0, Vt.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [qt && (0, Vt.jsx)("div", {
          style: {
            color: dt[jt.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Vt.jsx)(aW, {
            iconName: dt[jt.currency].icon
          })
        }), (0, Vt.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Vt.jsx)(Mq.b, {
            text: Kt
          })
        })]
      })
    }

    function mW(tt) {
      let {
        item: jt,
        currInput: bt,
        updateInput: qt,
        onSubmit: Kt
      } = tt;
      const {
        t: Dt
      } = (0, Wt.J)(), Qt = (0, dt.useRef)(null);
      if ((0, dt.useEffect)((() => {
          const tt = Qt.current;
          tt && tt.value !== bt && document.activeElement !== tt && (tt.value = null !== bt && void 0 !== bt ? bt : "")
        }), [bt]), !jt.userInput) return null;
      let Ct = jt.userInput;
      if (rt.featureFlags.sanitizeShopInput && "text" === jt.userInput.type && (Ct = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Ct.type || "number" === Ct.type) {
        var Jt, pt;
        console.assert(void 0 !== bt, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(jt)}`);
        const tt = "text" === Ct.type && Ct.wordCharsOnly;
        return (0, Vt.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Vt.jsx)(lt.c, {
            className: "ShopItemUserInputText",
            placeholderText: Dt(Ct.placeholderText),
            defaultValue: bt,
            domRef: Qt,
            onValueChange: (jt, bt) => {
              !0 === tt && (jt = (0, sq.eb)(jt)), Qt.current.value = jt, qt(jt)
            },
            onEnter: Kt,
            type: Ct.type
          }, (null !== (Jt = Ct.initialValue) && void 0 !== Jt ? Jt : "") + (null !== (pt = Ct.placeholderText) && void 0 !== pt ? pt : ""))
        })
      }
      if ("dropdown" === Ct.type) {
        console.assert(void 0 !== bt, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(jt)}`);
        const tt = Ct.autoSubmit;
        return (0, Vt.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Vt.jsx)(yj.e, {
            options: Ct.dropdownOptions.map((tt => (0, Nq.f)(tt))),
            value: bt,
            onChange: jt => {
              let {
                value: bt
              } = jt;
              qt(bt), tt && Kt(bt)
            }
          })
        })
      }
      return "player" === Ct.type ? (0, Vt.jsx)(eW, {
        userInput: Ct,
        currInput: bt,
        updateInput: qt
      }) : "color" === Ct.type ? (0, Vt.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Vt.jsx)("input", {
          type: "color",
          value: bt,
          onChange: tt => {
            qt(tt.target.value)
          }
        })
      }) : null
    }

    function eW(tt) {
      let {
        userInput: jt,
        currInput: bt,
        updateInput: dt
      } = tt;
      const qt = (0, kj.g)("players"),
        Kt = (0, kj.g)("hiddenPlayerNames"),
        Wt = (0, Nq.i)(qt.ids, qt.localId, jt);
      return (0, Vt.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Vt.jsx)(yj.e, {
          options: Wt.map((tt => {
            const {
              name: jt
            } = qt.byId[tt];
            return {
              value: tt,
              label: null === jt ? "" : (0, cq.g)(jt, Kt)
            }
          })),
          value: bt,
          onChange: tt => {
            let {
              value: jt
            } = tt;
            dt(jt)
          }
        })
      })
    }

    function UW(tt) {
      let {
        ids: jt
      } = tt;
      return jt
    }

    function GW(tt) {
      let {
        localId: jt
      } = tt;
      return jt
    }
    var xW = bt(1745);
    const hW = (0, bt(1511).j)((tt => tt.PadLobbyShortcuts)),
      ZW = (0, dt.lazy)((() => Promise.resolve().then((() => bt(5398))).then((tt => ({
        default: tt.Lobbyleaderboard
      }))))),
      PW = (0, dt.lazy)((() => bt.e(254).then((() => bt(42901))).then((tt => ({
        default: tt.LobbyManageView
      })))));

    function uW(tt) {
      let {
        show: jt
      } = tt;
      return jt ? (0, Vt.jsx)(gW, {}) : null
    }

    function gW() {
      const tt = (0, Uq.b)();
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [(0, Vt.jsx)(hW, {}), (0, Vt.jsxs)(dt.Suspense, {
          fallback: (0, Vt.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Vt.jsx)(Bt.b, {})
          }),
          children: [tt && (0, Vt.jsx)(PW, {
            leaderboard: (0, Vt.jsx)(ZW, {})
          }), !tt && (0, Vt.jsx)(ZW, {})]
        })]
      })
    }
    var XW = bt(1649),
      EW = bt(3233),
      FW = bt(1880),
      yW = bt(4178),
      LW = bt(3767),
      kW = bt(1587),
      fW = bt(1548),
      wW = bt(4115),
      AW = bt(4131),
      tD = bt(4259),
      jD = bt(3210);
    const bD = "storeRecentGiftRecipients",
      dD = new Map;

    function qD() {
      try {
        const tt = pb.f.getItem(bD);
        return Array.isArray(tt) ? tt.filter((tt => "string" === typeof(null === tt || void 0 === tt ? void 0 : tt.name) && tt.name.length > 0)).map((tt => ({
          name: tt.name,
          cosmetics: tt.cosmetics && "object" === typeof tt.cosmetics ? tt.cosmetics : null
        }))) : []
      } catch {
        return []
      }
    }

    function KD(tt, jt) {
      var bt;
      const [qt, Kt] = (0, dt.useState)(""), [Wt, Dt] = (0, dt.useState)("search"), [Qt, Ct] = (0, dt.useState)(null), [Jt, Vt] = (0, dt.useState)(null), pt = (0, dt.useRef)(null), It = (0, dt.useRef)(null);
      (0, dt.useEffect)((() => () => {
        pt.current && clearTimeout(pt.current)
      }), []), (0, dt.useEffect)((() => {
        jt || ot()
      }), [jt]);
      const Tt = null !== (bt = null === Qt || void 0 === Qt ? void 0 : Qt.name) && void 0 !== bt ? bt : null;

      function nt() {
        pt.current && (clearTimeout(pt.current), pt.current = null)
      }

      function ot() {
        nt(), Kt(""), Dt("search"), Ct(null)
      }(0, dt.useEffect)((() => {
        if (null === Tt || tt === Mt.NULL_USER_CONTEXT) return;
        const jt = Tt.toLowerCase();
        if (jt === tt.getPlayerName().toLowerCase()) return void Vt({
          name: Tt,
          result: {
            giftRecipientFound: !1,
            giftRecipientError: "store:giftRecipientIsYou"
          }
        });
        const bt = dD.get(jt);
        if (bt) return void Vt({
          name: Tt,
          result: bt
        });
        let dt = !1;
        return async function(tt, jt) {
          try {
            const bt = await (0, Mt.postJsonWithMetricsCookiesAndJsonResponse)(`${Mj.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
              giftRecipientName: jt
            }, {
              retries: 1
            }, tt.getMetricsCookies());
            if ("boolean" !== typeof(null === bt || void 0 === bt ? void 0 : bt.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(bt)}`);
            return bt
          } catch (bt) {
            return console.error("Failed to look up gift recipient:", bt), {
              giftRecipientFound: !1,
              giftRecipientError: "store:giftRecipientLookupFailed"
            }
          }
        }(tt, Tt).catch((tt => (console.error("Gift recipient lookup failed:", tt), {
          giftRecipientFound: !1,
          giftRecipientError: "store:giftRecipientLookupFailed"
        }))).then((tt => {
          !0 !== tt.giftRecipientFound && "store:giftRecipientLookupFailed" === tt.giftRecipientError || dD.set(jt, tt), dt || Vt({
            name: Tt,
            result: tt
          })
        })), () => {
          dt = !0
        }
      }), [Tt, tt]);
      const rt = (0, dt.useMemo)((() => {
        const tt = qt.trim();
        if (!tt) return {
          status: "none"
        };
        if (!Qt || Qt.name !== tt || (null === Jt || void 0 === Jt ? void 0 : Jt.name) !== Qt.name) return {
          status: "pending",
          name: tt
        };
        const jt = Jt.result;
        return !1 === jt.giftRecipientFound ? {
          status: "error",
          name: Qt.name,
          error: jt.giftRecipientError
        } : {
          status: "found",
          name: jt.giftRecipientName,
          ownedPacks: jt.giftRecipientOwnedPacks,
          hasSuperRank: jt.giftRecipientHasSuperRank,
          isSubscriber: jt.giftRecipientIsSubscriber
        }
      }), [qt, Qt, Jt]);
      (0, dt.useEffect)((() => {
        "found" === rt.status && "typed" === (null === Qt || void 0 === Qt ? void 0 : Qt.source) && It.current !== rt.name && (It.current = rt.name, (0, oj.reportAnalyticsClick)({
          id: "store.gift_recipient",
          value: "typed"
        }))
      }), [rt, Qt]);
      const it = (null === Jt || void 0 === Jt ? void 0 : Jt.name) === (null === Qt || void 0 === Qt ? void 0 : Qt.name) ? null === Jt || void 0 === Jt ? void 0 : Jt.result : null,
        Rt = !0 === (null === it || void 0 === it ? void 0 : it.giftRecipientFound) ? it.giftRecipientCosmetics : null;
      return {
        query: qt,
        via: Wt,
        recipient: rt,
        recipientCosmetics: Rt,
        type: function(tt) {
          Kt(tt), Dt("search"), nt();
          const jt = tt.trim();
          jt ? pt.current = setTimeout((() => {
            Ct({
              name: jt,
              source: "typed"
            })
          }), 400) : Ct(null)
        },
        choose: function(tt, jt) {
          nt(), Kt(tt), Dt("typed" === jt ? "search" : "prefilled" === jt ? "prefilled" : "suggestion"), Ct({
            name: tt,
            source: jt
          }), "typed" !== jt && "prefilled" !== jt && (0, oj.reportAnalyticsClick)({
            id: "store.gift_recipient",
            value: jt
          })
        },
        clear: ot,
        recordGift: function(tt, jt) {
          ! function(tt) {
            dD.delete(tt.toLowerCase())
          }(tt), Vt((bt => {
            if (!bt || bt.name.toLowerCase() !== tt.toLowerCase() || !0 !== bt.result.giftRecipientFound || "superRank" === jt) return bt;
            const dt = bt.result.giftRecipientOwnedPacks;
            return {
              ...bt,
              result: {
                ...bt.result,
                giftRecipientOwnedPacks: dt.includes(jt) ? dt : [...dt, jt]
              }
            }
          }))
        }
      }
    }
    var WD = bt(3201),
      DD = bt(5410),
      aD = bt(242),
      QD = bt(4022);
    const CD = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var JD = bt(3163),
      VD = bt(628),
      pD = bt(3256),
      ID = bt(3685);

    function TD(tt) {
      let {
        cosmetics: jt
      } = tt;
      return (0, Vt.jsx)("span", {
        className: "StoreRecipientAvatar",
        children: (0, Vt.jsx)(pD.c, {
          cosmetics: jt
        })
      })
    }

    function nD(tt, jt) {
      var bt, dt;
      const qt = null !== (bt = tt.friend) && void 0 !== bt ? bt : {
        isError: !1,
        name: tt.name,
        ranks: [],
        cosmetics: null !== (dt = tt.cosmetics) && void 0 !== dt ? dt : {},
        nameColour: VD.e,
        location: {
          status: "noGamePlayed"
        }
      };
      return jt ? {
        ...qt,
        cosmetics: jt
      } : qt
    }

    function oD(tt) {
      let {
        pending: jt
      } = tt;
      return (0, Vt.jsx)("span", {
        className: "StoreRecipientLoader",
        children: jt && (0, Vt.jsx)(Bt.b, {})
      })
    }

    function rD(tt) {
      var jt;
      let {
        selfName: bt,
        giftRecipient: qt,
        suggestionsVersion: Qt,
        pulseSignal: Jt,
        disabled: pt
      } = tt;
      const {
        t: It
      } = (0, Wt.J)(), Tt = (0, Lt.l)(), nt = (0, dt.useRef)(null), ot = (0, dt.useRef)(null), {
        query: it,
        via: Rt,
        recipient: zt,
        recipientCosmetics: Bt
      } = qt, Yt = (0, jD.p)(it), Nt = (0, dt.useMemo)((() => {
        const tt = rt.featureFlags.useSocialFeatures ? Tt.friends.filter((tt => !tt.isError)) : [];
        return (0, jD.i)({
          onlineFriends: (0, Lt.g)(tt),
          recentRecipients: qD(),
          friends: tt,
          selfName: bt,
          max: 8
        })
      }), [Tt.friends, bt, Qt]), vt = it.trim().toLowerCase(), Ot = "search" !== Rt && vt ? Nt.find((tt => tt.name.toLowerCase() === vt)) : void 0, St = Ot && "prefilled" === Rt ? [Ot, ...Nt.filter((tt => tt !== Ot))] : Nt, Mt = "" !== vt && !Ot, Ht = Mt ? it : "", ct = St.length > 0;
      (0, dt.useEffect)((() => {
        nt.current && nt.current.value !== Ht && (nt.current.value = Ht)
      }), [Ht]), (0, dt.useEffect)((() => {
        nt.current && (nt.current.disabled = pt)
      }), [pt, Jt]);
      const st = (0, dt.useRef)(0);

      function et() {
        "self" !== Yt && (0, oj.reportAnalyticsClick)({
          id: "store.mode",
          value: "self"
        }), qt.clear()
      }

      function Ut(tt) {
        var jt, bt;
        if (pt) return;
        if (" " === tt.key || "Enter" === tt.key) return tt.preventDefault(), void tt.currentTarget.click();
        const dt = Array.from(null !== (jt = null === (bt = ot.current) || void 0 === bt ? void 0 : bt.querySelectorAll("[role=radio]")) && void 0 !== jt ? jt : []),
          qt = dt.indexOf(tt.currentTarget);
        let Kt;
        "ArrowRight" === tt.key || "ArrowDown" === tt.key ? Kt = dt[(qt + 1) % dt.length] : "ArrowLeft" === tt.key || "ArrowUp" === tt.key ? Kt = dt[(qt - 1 + dt.length) % dt.length] : "Home" === tt.key ? Kt = dt[0] : "End" === tt.key && (Kt = dt[dt.length - 1]), Kt && (tt.preventDefault(), Kt.focus(), Kt.click())
      }(0, dt.useEffect)((() => {
        var tt;
        Jt > st.current && !pt && (st.current = Jt, null === (tt = nt.current) || void 0 === tt || tt.focus())
      }), [Jt, pt]);
      const Gt = "self" === Yt,
        xt = null !== (jt = null === Ot || void 0 === Ot ? void 0 : Ot.name) && void 0 !== jt ? jt : null,
        ht = "error" === zt.status ? zt.error : null,
        Zt = "store:giftRecipientLookupFailed" === ht;
      return (0, Vt.jsxs)("div", {
        className: Kt()("StoreRecipientStrip", {
          StoreRecipientStripDisabled: pt,
          StoreRecipientStripNoChips: !ct
        }),
        children: [(0, Vt.jsx)("span", {
          className: "StoreRecipientLabel",
          "aria-hidden": !0,
          children: It("store:buyingFor")
        }), (0, Vt.jsxs)("div", {
          ref: ot,
          className: "StoreRecipientRadios",
          role: "radiogroup",
          "aria-label": It("store:whoIsItFor"),
          children: [(0, Vt.jsxs)("div", {
            role: "radio",
            "data-pad-focusable": !0,
            "aria-checked": Gt,
            tabIndex: pt || !Gt && null !== xt ? -1 : 0,
            className: Kt()("StoreRecipientMe", {
              StoreRecipientChecked: Gt
            }),
            onClick: () => {
              pt || et()
            },
            onKeyDown: Ut,
            children: [(0, Vt.jsx)(Dt.d, {
              name: "user"
            }), " ", It("store:me")]
          }), ct && (0, Vt.jsx)("div", {
            className: "StoreRecipientChips",
            children: St.map((tt => {
              const jt = tt === Ot;
              return (0, Vt.jsx)("div", {
                role: "radio",
                "data-pad-focusable": !0,
                "aria-checked": jt,
                tabIndex: !pt && jt ? 0 : -1,
                title: tt.name,
                className: Kt()("StoreRecipientChip", {
                  StoreRecipientChecked: jt
                }),
                onClick: () => {
                  pt || function(tt) {
                    "gift" !== Yt && (0, oj.reportAnalyticsClick)({
                      id: "store.mode",
                      value: "gift"
                    }), qt.choose(tt.name, tt.kind)
                  }(tt)
                },
                onKeyDown: Ut,
                children: (0, Vt.jsx)(ID.c, {
                  playerSocialPreview: nD(tt, jt ? Bt : null),
                  opensProfileCard: !1,
                  isFriend: null !== tt.friend,
                  hideFriendBadge: !0,
                  showLocation: null !== tt.friend,
                  status: null === tt.friend ? null : void 0,
                  trailing: jt ? (0, Vt.jsx)(oD, {
                    pending: "pending" === zt.status
                  }) : void 0
                })
              }, tt.name)
            }))
          })]
        }), (0, Vt.jsxs)("div", {
          className: Kt()("StoreRecipientSearch", {
            StoreRecipientChecked: Mt,
            StoreRecipientSearchPulse: Jt > 0 && !Mt,
            StoreRecipientSearchError: null !== ht && !Zt
          }),
          onClick: () => {
            var tt;
            null === (tt = nt.current) || void 0 === tt || tt.focus()
          },
          children: [Mt && "found" === zt.status && Bt && (0, Vt.jsx)(TD, {
            cosmetics: Bt
          }), !(Mt && "found" === zt.status && Bt) && (0, Vt.jsx)(Dt.d, {
            name: "magnifying-glass",
            className: "StoreRecipientSearchIcon"
          }), (0, Vt.jsx)(lt.c, {
            className: "StoreRecipientSearchInput",
            domRef: nt,
            placeholderText: It("store:searchName"),
            defaultValue: Ht,
            maxLength: mt.f,
            onValueChange: function(tt) {
              "gift" !== Yt && tt.trim() && (0, oj.reportAnalyticsClick)({
                id: "store.mode",
                value: "gift"
              }), qt.type(tt)
            },
            onEnter: () => {
              var tt;
              const jt = null === (tt = nt.current) || void 0 === tt ? void 0 : tt.value.trim();
              jt && qt.choose(jt, "typed")
            },
            blurOnEnter: !0
          }), Mt && (0, Vt.jsx)(oD, {
            pending: "pending" === zt.status
          }), Mt && (0, Vt.jsx)("div", {
            ...(0, Ct.V)({
              disabled: pt
            }),
            "aria-label": It("store:clearRecipient"),
            title: It("store:clearRecipient"),
            className: "StoreRecipientClear",
            onClick: tt => {
              tt.stopPropagation(), pt || et()
            },
            children: (0, Vt.jsx)(Dt.d, {
              name: "xmark"
            })
          })]
        }, Jt), ht && (0, Vt.jsx)("div", {
          className: Kt()("StoreRecipientPopover", {
            StoreRecipientPopoverSoft: Zt
          }),
          role: "status",
          children: It(ht)
        })]
      })
    }
    var iD = bt(3091),
      RD = bt(3310),
      zD = bt(3697),
      lD = bt(4796),
      BD = bt(3169),
      YD = bt(4312),
      ND = bt(4321),
      vD = bt(4266);
    const OD = [VD.w.yellow, VD.w.green, VD.w.aqua, VD.w.blue, VD.w.purple, VD.w.red];

    function SD(tt) {
      return "needsRecipient" === tt || "lookingUp" === tt || "gift" === tt || "recipientOwns" === tt || "recipientSharesOwned" === tt || "recipientSubscribed" === tt
    }

    function MD(tt) {
      const {
        onKeyDown: jt,
        ...bt
      } = (0, Ct.V)();
      return {
        ...bt,
        "aria-label": tt,
        onKeyDown: tt => {
          tt.target === tt.currentTarget && (null === jt || void 0 === jt || jt(tt))
        }
      }
    }

    function HD(tt) {
      let {
        text: jt
      } = tt;
      return (0, Vt.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(jt).map(((tt, jt) => (0, Vt.jsx)("span", {
          style: {
            color: OD[jt % OD.length]
          },
          children: tt
        }, jt)))
      })
    }
    const cD = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function sD(tt) {
      let {
        state: jt,
        item: bt,
        price: dt,
        busy: qt,
        highlight: Qt = !1,
        secondary: Jt = !1,
        onAct: pt,
        onNeedRecipient: It,
        onLogin: Tt
      } = tt;
      const {
        t: nt
      } = (0, Wt.J)(), ot = "superRank" === bt ? (0, Zt.r)(Date.now()).product.days : null, rt = "superRank" === bt && "hyper" === (0, Zt.p)(Date.now()).look ? Ct.v : Ct.q, it = Jt ? Ct.j : rt, Rt = tt => null === ot ? nt(tt ? "general:gift" : "general:buy") : nt(tt ? "store:giftDays" : "store:buyDays", {
        days: ot
      }), zt = (tt, jt) => {
        const bt = (0, Vt.jsxs)(Vt.Fragment, {
          children: [null === tt && (0, Vt.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== tt && (0, Vt.jsx)("span", {
            className: "StoreCtaLabel",
            title: tt,
            children: tt
          })]
        });
        return null !== ot ? (0, Vt.jsxs)(Vt.Fragment, {
          children: [jt && (0, Vt.jsx)("span", {
            className: "StoreCtaIcon",
            children: jt
          }), bt, (0, Vt.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, Vt.jsx)(RD.b, {
              amount: dt
            })]
          })]
        }) : (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsxs)("span", {
            className: "StoreCtaLead",
            children: [bt, "\xb7"]
          }), (0, Vt.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [jt, (0, Vt.jsx)(RD.b, {
              amount: dt
            })]
          })]
        })
      };
      let lt;
      switch (jt) {
        case "pending":
          lt = (0, Vt.jsx)(rt, {
            className: "StoreCtaButton",
            disabled: !0,
            children: zt(null)
          });
          break;
        case "login":
          lt = (0, Vt.jsx)(it, {
            className: "StoreCtaButton",
            onClick: Tt,
            children: zt(Rt(!1))
          });
          break;
        case "owned":
          lt = (0, Vt.jsx)(Ct.j, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, iD.e)("store")
            },
            children: (0, Vt.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, Vt.jsx)(Dt.d, {
                name: "shirt"
              }), " ", nt("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          lt = (0, Vt.jsx)(rt, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, Vt.jsx)("span", {
              className: "StoreCtaLabel",
              children: nt(cD[jt])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          lt = (0, Vt.jsx)(rt, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === jt || null === dt,
            loading: "lookingUp" === jt || qt,
            onClick: pt,
            analyticsClick: {
              id: "store.gift",
              value: bt
            },
            children: zt(Rt(!0), jD.d)
          });
          break;
        case "buy":
        case "recharge":
          lt = (0, Vt.jsx)(it, {
            className: "StoreCtaButton",
            loading: qt,
            disabled: null === dt,
            onClick: pt,
            analyticsClick: {
              id: "store.buy",
              value: bt
            },
            children: zt(Rt(!1))
          })
      }
      return (0, Vt.jsx)("div", {
        className: Kt()("StoreCta", {
          StoreCtaHighlight: Qt,
          StoreCtaLabelFirst: null !== ot
        }),
        onClick: tt => {
          tt.stopPropagation(), "needsRecipient" === jt && It()
        },
        children: lt
      })
    }
    const mD = {
      common: "StorePackTileCommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function eD(tt) {
      var jt;
      let {
        pack: bt,
        state: qt,
        busy: Qt,
        onOpen: Ct,
        onAct: Jt,
        onNeedRecipient: pt,
        onLogin: It
      } = tt;
      const {
        t: Tt
      } = (0, Wt.J)(), nt = XW.d[bt], ot = wW.i[bt], rt = (0, JD.n)(bt), it = (0, dt.useRef)(null);
      (0, YD.o)(bt, it);
      const Rt = SD(qt),
        zt = null !== (jt = nt.displayName) && void 0 !== jt ? jt : bt,
        lt = (0, lD.e)((() => {
          (0, zD.f)();
          const tt = (0, YD.i)(bt);
          void 0 !== tt && (0, BD.h)((0, YD.e)(tt))
        })),
        [Bt] = (0, dt.useState)(QD.f);
      return (0, Vt.jsxs)("div", {
        className: Kt()("StoreTile StorePackTile", mD[nt.tier], {
          StorePackTileOwned: "owned" === qt,
          StorePackTileRecipientOwns: "recipientOwns" === qt,
          StoreTileGift: Rt
        }),
        ...MD(zt),
        ref: it,
        "data-store-item": bt,
        onClick: Ct,
        onPointerMove: tt => {
          "mouse" !== tt.pointerType || 0 === tt.movementX && 0 === tt.movementY || Bt || lt.start()
        },
        onPointerLeave: lt.cancel,
        children: [ot && (0, Vt.jsx)(ot, {
          simple: !0
        }), (0, Vt.jsx)("div", {
          className: "StorePackCharacters",
          children: rt.map((tt => (0, Vt.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,JD.j)(tt)})`
            }
          }, tt)))
        }), (0, Vt.jsx)("div", {
          className: "StoreTileScrim"
        }), Rt && (0, Vt.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Vt.jsx)(vD.d, {
          pack: bt,
          className: Kt()({
            PackAnimatedBadgeBesideRibbon: Rt
          })
        }), (0, Vt.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, Vt.jsx)("div", {
            className: "StoreTileTitle",
            children: zt
          }), (0, Vt.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, Vt.jsx)(ND.b, {
              tier: nt.tier
            }), " \xb7 ", Tt("store:itemCount", {
              count: (0, Vq.n)(bt)
            }), "owned" === qt && (0, Vt.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, Vt.jsx)(Dt.d, {
                name: "check"
              }), " ", Tt("general:owned")]
            })]
          }), (0, Vt.jsx)(sD, {
            state: qt,
            item: bt,
            price: (0, EW.c)(bt),
            busy: Qt,
            onAct: Jt,
            onNeedRecipient: pt,
            onLogin: It
          })]
        })]
      })
    }
    var UD = bt(1661),
      GD = bt(4843),
      xD = bt(4343),
      hD = bt(4956),
      ZD = bt(35488),
      PD = bt(4876);
    const uD = {
      cape: ht.c.cape
    };

    function gD(tt) {
      var jt, bt;
      let {
        wearer: qt,
        active: Dt,
        tryOn: Qt = uD,
        framing: Ct = "store",
        glow: Jt = !0,
        turnable: pt = !1,
        className: It
      } = tt;
      const {
        t: Tt
      } = (0, Wt.J)(), nt = (0, dt.useRef)(null), [ot] = (0, dt.useState)(QD.f), rt = function(tt) {
        const [jt, bt] = (0, dt.useState)(!1);
        return (0, dt.useEffect)((() => {
          const jt = new IntersectionObserver((tt => {
            bt(tt[tt.length - 1].isIntersecting)
          }));
          return jt.observe(tt.current), () => {
            jt.disconnect()
          }
        }), [tt]), jt
      }(nt), it = (0, PD.e)("storeRank"), Rt = null !== (jt = qt.name) && void 0 !== jt ? jt : Tt(qt.gift ? "store:hyperWearerFriend" : "store:hyperWearerYou"), zt = null !== (bt = qt.cosmetics) && void 0 !== bt ? bt : {}, lt = `${Rt}|${JSON.stringify(zt)}`, Bt = Dt && rt && !ot && !it, [Yt, Nt] = (0, dt.useState)(null);
      Bt || null === Yt || Nt(null);
      const vt = Bt && Yt === lt;
      return (0, Vt.jsxs)("div", {
        ref: nt,
        className: Kt()("HyperRankStage", It, {
          HyperRankStageDrawn: vt
        }),
        children: [Jt && (0, Vt.jsx)("div", {
          className: "HyperRankStageGlow"
        }), (0, Vt.jsx)(Zt.d, {
          className: "HyperRankStageStandIn"
        }), Bt && (0, Vt.jsx)(XD, {
          name: Rt,
          cosmetics: zt,
          tryOn: Qt,
          framing: Ct,
          turnable: pt,
          onDrawn: () => {
            Nt(lt)
          }
        }, lt), (0, Vt.jsx)("div", {
          className: "HyperRankStageFloor"
        })]
      })
    }

    function XD(tt) {
      let {
        name: jt,
        cosmetics: bt,
        tryOn: qt,
        framing: Wt,
        turnable: Dt,
        onDrawn: Qt
      } = tt;
      const Ct = (0, dt.useRef)(null),
        Jt = (0, dt.useRef)(0),
        pt = (0, dt.useRef)(null),
        It = (0, dt.useMemo)((() => {
          var tt;
          return {
            name: jt,
            ranks: [ht.c.rank],
            nameColour: null !== (tt = bt.nameColour) && void 0 !== tt ? tt : VD.e
          }
        }), [jt, bt.nameColour]),
        Tt = tt => {
          var jt;
          (null === (jt = pt.current) || void 0 === jt ? void 0 : jt.pointerId) === tt.pointerId && (pt.current = null)
        },
        nt = Dt ? {
          onPointerDown: tt => {
            0 === tt.button && (pt.current = {
              pointerId: tt.pointerId,
              x: tt.clientX
            }, tt.currentTarget.setPointerCapture(tt.pointerId))
          },
          onPointerMove: tt => {
            var jt;
            const bt = pt.current;
            (null === bt || void 0 === bt ? void 0 : bt.pointerId) === tt.pointerId && (Jt.current -= (tt.clientX - bt.x) * ZD.d, bt.x = tt.clientX, null === (jt = Ct.current) || void 0 === jt || jt.turnCamera(Jt.current))
          },
          onPointerUp: Tt,
          onPointerCancel: Tt
        } : {};
      return (0, Vt.jsx)("div", {
        className: Kt()("HyperRankStageLive", {
          HyperRankStageTurnable: Dt
        }),
        ...nt,
        children: (0, Vt.jsx)(dt.Suspense, {
          fallback: null,
          children: (0, Vt.jsx)(zD.b, {
            ref: Ct,
            owner: "storeRank",
            framing: Wt,
            forcedCosmetics: qt,
            nametag: It,
            onReady: () => {
              var tt;
              null === (tt = Ct.current) || void 0 === tt || tt.setAllCosmetics(bt)
            },
            onDrawn: Qt
          })
        })
      })
    }
    var ED = bt(4963);

    function FD(tt) {
      var jt;
      return null !== (jt = (0, Jq.j)(tt)) && void 0 !== jt ? jt : Jq.n[Jq.n.length - 1]
    }

    function yD(tt, jt) {
      return tt.tiers.flatMap((tt => {
        var bt;
        return null !== (bt = tt[jt]) && void 0 !== bt ? bt : []
      }))
    }

    function LD(tt) {
      const jt = yD(tt, "hyper");
      return jt.filter((tt => "cosmetic" === tt.kind && !(0, hD.r)(tt, jt)))
    }

    function kD(tt, jt) {
      const bt = yD(tt, jt).find((tt => "xpBoost" === tt.kind));
      return "xpBoost" === (null === bt || void 0 === bt ? void 0 : bt.kind) ? bt : null
    }

    function fD(tt) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, Vt.jsx)(HD, {
          text: tt("store:colourfulNames")
        }),
        detail: tt("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: tt("store:perkCapes"),
        detail: tt("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: tt("store:perkNametag", {
          rank: tt((0, Zt.m)(ht.c.id).nameKey)
        }),
        detail: tt("store:perkNametagDetail")
      }, {
        id: "noAdverts",
        icon: "eye-slash",
        title: tt("store:perkNoAdverts"),
        detail: tt("store:perkNoAdvertsDetail")
      }, {
        id: "friends",
        icon: "user-group",
        title: tt("store:perkFriends", {
          count: (0, Tj.c)([ht.c.rank])
        }),
        detail: tt("store:perkFriendsDetail", {
          count: (0, Tj.c)([])
        })
      }]
    }

    function wD() {
      const {
        t: tt
      } = (0, Wt.J)(), jt = [{
        id: "battlePass",
        icon: "crown",
        title: tt("store:perkBattlePassTrack")
      }, ...fD(tt)];
      return (0, Vt.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: jt.map((tt => (0, Vt.jsxs)("li", {
          children: [(0, Vt.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, Vt.jsx)(Dt.d, {
              name: tt.icon
            })
          }), tt.title]
        }, tt.id)))
      })
    }

    function AD() {
      const {
        t: tt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, Vt.jsx)(ta, {}), fD(tt).map((tt => (0, Vt.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, Vt.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, Vt.jsx)(Dt.d, {
              name: tt.icon
            })
          }), (0, Vt.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, Vt.jsx)("b", {
              children: tt.title
            }), (0, Vt.jsx)("small", {
              children: tt.detail
            })]
          })]
        }, tt.id)))]
      })
    }

    function ta() {
      const {
        t: tt,
        selectedLanguage: jt
      } = (0, Wt.J)(), bt = FD(Date.now()), dt = LD(bt), qt = function(tt) {
        return LD(tt).filter((tt => null !== (0, hD.o)(tt) || null !== (0, hD.q)(tt))).reverse()
      }(bt).slice(0, 4), Kt = kD(bt, "hyper"), Qt = kD(bt, "free"), Ct = (0, Wt.h)(jt.code, "store:battlePassTiersEnds", bt.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, Vt.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, Vt.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, Vt.jsx)(Dt.d, {
            name: "crown"
          })
        }), (0, Vt.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, Vt.jsx)("b", {
            children: tt("store:battlePassSeason", {
              season: bt.seasonNumber
            })
          }), (0, Vt.jsx)("small", {
            children: tt("store:battlePassTiersEnds", {
              tiers: bt.tierCount,
              date: Ct
            })
          })]
        }), (0, Vt.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, Vt.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === dt.length ? tt("store:battlePassOneCosmetic") : tt("store:battlePassCosmetics", {
              count: dt.length
            })
          }), (0, Vt.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [qt.map((jt => (0, Vt.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, hD.i)(jt, tt),
              children: (0, Vt.jsx)(ED.b, {
                reward: jt
              })
            }, jt.id))), dt.length > qt.length && (0, Vt.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: tt("store:battlePassMore", {
                count: dt.length - qt.length
              })
            })]
          })]
        }), (0, Vt.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [Kt && Qt && (0, Vt.jsxs)("li", {
            children: [(0, Vt.jsx)(Dt.d, {
              name: "angles-up"
            }), tt("store:battlePassXp", {
              multiplier: Kt.multiplier,
              minutes: Kt.minutes,
              freeMinutes: Qt.minutes
            })]
          }), (0, Vt.jsxs)("li", {
            children: [(0, Vt.jsx)(Dt.d, {
              name: "lock-open"
            }), tt("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
    const ja = ["snowmanSet", "skis", "reindeerPet"];

    function ba() {
      const tt = FD(Date.now()),
        jt = {};
      let bt = 0;
      for (const qt of tt.tiers) {
        const tt = qt.hyper;
        var dt;
        if ("cosmetic" === (null === tt || void 0 === tt ? void 0 : tt.kind) && ja.includes(tt.id)) Object.assign(jt, null === (dt = (0, hD.n)(tt)) || void 0 === dt ? void 0 : dt.cosmetics), bt++
      }
      return bt < ja.length && console.warn(`Hyper Rank's page wears ${bt} of its ${ja.length} rewards: ${tt.seasonId} lacks the others`), {
        ...jt,
        cape: ht.c.cape
      }
    }

    function da(tt) {
      let {
        wearer: jt
      } = tt;
      const bt = (0, dt.useMemo)(ba, []);
      return (0, Vt.jsx)(gD, {
        className: "HyperRankShowcase",
        wearer: jt,
        active: !0,
        tryOn: bt,
        framing: "showcase",
        glow: !1,
        turnable: !0
      })
    }
    const qa = bt.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Ka() {
      (0, BD.h)(qa, {
        lowPriority: !1
      })
    }

    function Wa() {
      const {
        t: tt
      } = (0, Wt.J)(), [jt, bt] = (0, dt.useState)("starting"), qt = (0, dt.useRef)(null), Kt = (0, Db.e)(), Qt = (0, dt.useRef)(null), Jt = (0, dt.useCallback)((() => {
        const tt = qt.current;
        null !== tt.error && tt.load();
        const jt = tt.play();
        Qt.current = jt, jt.catch((tt => {
          (0, GD.c)("Failed to play Super Rank video", tt), Kt.current && Qt.current === jt && bt("failed")
        }))
      }), [Kt]);
      return (0, dt.useEffect)((() => {
        const tt = qt.current;
        let jt;

        function bt() {
          clearTimeout(jt), jt = setTimeout(Jt, 3e3)
        }
        return Jt(), tt.addEventListener("ended", bt), () => {
          clearTimeout(jt), tt.removeEventListener("ended", bt)
        }
      }), [Jt]), (0, Vt.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Vt.jsx)("video", {
          ref: qt,
          src: `${Mj.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: qa,
          muted: !0,
          playsInline: !0,
          controls: "playing" === jt,
          onPlaying: () => {
            bt("playing")
          },
          onError: () => {
            bt("failed")
          }
        }), ("failed" === jt || "loading" === jt) && (0, Vt.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Vt.jsx)(Ct.f, {
            ariaLabel: tt("general:play"),
            loading: "loading" === jt,
            onClick: () => {
              bt("loading"), Jt()
            },
            touchPressOn: "pointerup",
            children: (0, Vt.jsx)(Dt.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function Da(tt) {
      let {
        tierId: jt,
        wearer: bt,
        onBack: dt,
        cta: qt,
        recipient: Dt,
        afterCta: Qt
      } = tt;
      const {
        t: Jt
      } = (0, Wt.J)(), pt = "hyper" === (0, Zt.m)(jt).look;
      return (0, Vt.jsxs)("div", {
        className: Kt()("StoreSuperRankDetail", {
          StoreHyperRankDetail: pt
        }),
        children: [(0, Vt.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Vt.jsx)(Ct.d, {
            className: "StoreDetailBackButton",
            onClick: dt,
            padBack: !0,
            children: Jt("general:back")
          }), (0, Vt.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Vt.jsx)(Zt.h, {
              tierId: jt
            })
          }), Dt]
        }), (0, Vt.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [pt && (0, Vt.jsx)(da, {
            wearer: bt
          }), !pt && (0, Vt.jsx)(Wa, {}), (0, Vt.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [pt && (0, Vt.jsx)(AD, {}), !pt && (0, Vt.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Vt.jsx)(xD.d, {
                tierId: jt
              })
            }), (0, Vt.jsxs)("div", {
              className: "StoreTileActions",
              children: [qt, Qt]
            })]
          })]
        })]
      })
    }
    var aa = bt(4200),
      Qa = bt(3702);

    function Ca() {
      const {
        t: tt
      } = (0, Wt.J)();
      return (0, Vt.jsx)("div", {
        className: "SmallTextBold",
        children: tt("payments:legalDocumentLoadFailed")
      })
    }
    const Ja = (0, dt.lazy)((() => (0, Qa.d)(Promise.all([bt.e(146), bt.e(712)]).then((() => bt(7470))), (tt => tt.default), Ca))),
      Va = (0, dt.lazy)((() => (0, Qa.d)(bt.e(148).then((() => bt(7496))), (tt => tt.default), Ca)));

    function pa(tt, jt) {
      tt.preventDefault(), Kj.NotificationProvider.showCustomPopup({
        body: (0, Vt.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, Vt.jsx)(dt.Suspense, {
            fallback: (0, Vt.jsx)(Bt.b, {}),
            children: (0, Vt.jsx)(jt, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function Ia(tt) {
      let {
        price: jt,
        perks: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [bt, (0, Vt.jsx)("div", {
          className: "SmallTextLight",
          children: dt("payments:subscriptionRenewsMonthly", {
            price: jt
          })
        }), (0, Vt.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === St.siteUsed && (0, Vt.jsx)("a", {
            href: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
            target: "_blank",
            rel: "noreferrer",
            children: dt("payments:appleTermsOfUse")
          }), "mobileIos" !== St.siteUsed && (0, Vt.jsx)("a", {
            href: "/terms-of-service",
            onClick: tt => {
              pa(tt, Va)
            },
            children: dt("homePage:termsOfService")
          }), (0, Vt.jsx)("a", {
            href: "/privacy-policy",
            onClick: tt => {
              pa(tt, Ja)
            },
            children: dt("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var Ta = bt(4281),
      na = bt(4289),
      oa = bt(4162);

    function ra(tt) {
      const {
        userContext: jt
      } = (0, Tt.d)(), {
        purchaseUnderWay: bt,
        notice: qt,
        subscribe: Kt
      } = (0, oa.e)(), [Wt, Dt] = (0, dt.useState)(null), [Qt, Ct] = (0, dt.useState)(0), Jt = (0, Db.e)(), Vt = jt !== Mt.NULL_USER_CONTEXT, pt = Vt && (jt.mayBuy() || (0, Xt.guestsMayBuy)()), It = null !== Wt && Wt.loadedFor === jt ? Wt.offer : null, nt = null === qt || void 0 === qt ? void 0 : qt.pendingIntentId, ot = (0, dt.useRef)(nt);

      function rt() {
        Ct((tt => tt + 1))
      }
      return (0, dt.useEffect)((() => {
        void 0 !== ot.current && void 0 === nt && rt(), ot.current = nt
      }), [nt]), (0, dt.useEffect)((() => {
        if (!Vt) return;
        let bt = !1;
        return async function(tt, jt) {
          const {
            offering: bt
          } = await (0, tj.getBillingClient)().getOfferings(tt), dt = null === bt || void 0 === bt ? void 0 : bt.packages.find(At.isPricedPackage);
          return void 0 === dt ? {
            kind: "unavailable"
          } : jt ? {
            kind: "loaded",
            pkg: dt,
            preview: await (0, na.d)(dt.productId)
          } : {
            kind: "loaded",
            pkg: dt,
            preview: {
              kind: "none"
            }
          }
        }(tt, pt).catch((jt => (console.error(`Billing: loading the ${tt} subscription or its preview failed:`, jt), {
          kind: "loadFailed"
        }))).then((tt => {
          bt || Dt((bt => "loadFailed" === tt.kind && (null === bt || void 0 === bt ? void 0 : bt.loadedFor) === jt ? bt : {
            loadedFor: jt,
            offer: tt
          }))
        })), () => {
          bt = !0
        }
      }), [tt, jt, Vt, pt, Qt]), {
        offer: It,
        purchaseUnderWay: bt,
        notice: qt,
        pendingIntentId: nt,
        mountedRef: Jt,
        checkOut: async function(tt) {
          const bt = await Kt(tt);
          Jt.current && ("unknownPackage" === bt.kind && Dt({
            loadedFor: jt,
            offer: {
              kind: "unavailable"
            }
          }), rt())
        }
      }
    }

    function ia(tt) {
      let {
        onOfferedChange: jt
      } = tt;
      return (0, Xt.usePurchasesAllowed)() && (0, Xt.subscriptionsSold)() ? (0, Vt.jsx)(Ra, {
        onOfferedChange: jt
      }) : null
    }

    function Ra(tt) {
      let {
        onOfferedChange: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), {
        offer: qt,
        purchaseUnderWay: Kt,
        notice: Dt,
        pendingIntentId: Qt,
        mountedRef: Jt,
        checkOut: pt
      } = ra((0, Zt.m)(ht.c.id).placementId), [It, Tt] = (0, dt.useState)(!1), nt = null === qt || "loaded" === qt.kind && "refused" !== qt.preview.kind;
      if ((0, dt.useEffect)((() => {
          jt(nt)
        }), [nt]), null === qt || "unavailable" === qt.kind) return null;
      if ("loadFailed" === qt.kind) return (0, Vt.jsx)(aa.f, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: ot,
        preview: it
      } = qt;
      if ("refused" === it.kind) return (0, Vt.jsx)(aa.f, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(it.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const Rt = (0, Wj.g)(ot);
      return (0, Vt.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: tt => {
          tt.stopPropagation()
        },
        children: [(0, Vt.jsx)(aa.f, {
          notice: Dt,
          className: "SmallTextBold"
        }), (0, Vt.jsx)(aa.b, {
          className: "SmallTextBold"
        }), (0, Vt.jsx)("div", {
          className: "StoreCta",
          children: (0, Vt.jsx)(Ct.v, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(tt, jt) {
                if ("refund" === jt.kind) {
                  Tt(!0);
                  const tt = await (0, Ta.b)(jt, null);
                  if (!Jt.current) return;
                  if (Tt(!1), !tt) return
                }
                await pt(tt)
              }(ot, it)
            },
            disabled: void 0 !== Qt,
            loading: Kt || It,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, Vt.jsx)("span", {
              className: "StoreCtaLabel",
              children: bt("payments:subscribeContinue", {
                price: Rt
              })
            })
          })
        }), (0, rt.isMobileApp)() && (0, Vt.jsx)(Ia, {
          price: Rt,
          perks: (0, Vt.jsx)(wD, {})
        })]
      })
    }

    function za() {
      const {
        t: tt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Vt.jsxs)("li", {
          children: [(0, Vt.jsx)(Dt.d, {
            name: "check"
          }), (0, Vt.jsx)(HD, {
            text: tt("store:colourfulNames")
          })]
        }), (0, Vt.jsxs)("li", {
          children: [(0, Vt.jsx)(Dt.d, {
            name: "check"
          }), tt("store:perkCapes")]
        }), (0, Vt.jsxs)("li", {
          children: [(0, Vt.jsx)(Dt.d, {
            name: "check"
          }), tt("store:perkNoAdverts")]
        }), (0, Vt.jsxs)("li", {
          children: [(0, Vt.jsx)(Dt.d, {
            name: "check"
          }), tt("store:perkFriends", {
            count: (0, Tj.c)(["super"])
          })]
        })]
      })
    }

    function la(tt, jt) {
      return 1 === jt ? tt("store:oneDayLeft") : tt("store:daysLeft", {
        days: jt
      })
    }

    function Ba(tt) {
      let {
        daysLeft: jt,
        totalDays: bt,
        urgent: dt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)(), Dt = bt > 0 ? Math.min(1, Math.max(.03, jt / bt)) : 1;
      return (0, Vt.jsxs)("div", {
        className: Kt()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: dt
        }),
        children: [(0, Vt.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: la(qt, jt)
        }), (0, Vt.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Vt.jsx)("i", {
            style: {
              width: 100 * Dt + "%"
            }
          })
        })]
      })
    }

    function Ya(tt) {
      var jt;
      let {
        state: bt,
        urgent: qt,
        daysLeft: Dt,
        totalDays: Qt,
        recipientHasSuperRank: Ct,
        busy: Jt,
        highlight: pt,
        onOpen: It,
        onAct: nt,
        onNeedRecipient: ot,
        onLogin: it,
        wearer: Rt,
        live: zt,
        onWake: lt
      } = tt;
      const {
        t: Bt
      } = (0, Wt.J)(), {
        userContext: Yt
      } = (0, Tt.d)(), Nt = Date.now(), vt = (0, Zt.p)(Nt), Ot = "hyper" === vt.look, St = Ot ? void 0 : Ka, Mt = SD(bt), Ht = (0, Zt.r)(Nt), {
        days: ct
      } = Ht.product, st = Bt("store:recipientHasSuperRank", {
        giftDays: ct
      }), mt = null === (jt = pj("subscribed" === bt)) || void 0 === jt ? void 0 : jt.text, et = Mt ? null : (0, Zt.n)(Yt.superRankInfo, Nt), Ut = Ot && !Mt && "subscribed" !== bt && "pending" !== bt && (0, Xt.subscriptionsSold)() && !(0, rt.isMobileApp)(), [Gt, xt] = (0, dt.useState)(!0);
      return (0, Vt.jsxs)("div", {
        className: Kt()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Mt,
          StoreSuperRankTileUrgent: "recharge" === bt && qt,
          StoreSuperRankTileWithChip: Ct,
          StoreSuperRankTileGiftReady: "gift" === bt,
          StoreHyperRankTile: Ot
        }),
        ...MD(Bt(vt.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: St,
        onFocus: St,
        onPointerMove: tt => {
          !Ot || zt || "mouse" !== tt.pointerType || 0 === tt.movementX && 0 === tt.movementY || lt()
        },
        onClick: It,
        children: [Ot && (0, Vt.jsx)(gD, {
          className: "StoreHyperRankTileStage",
          wearer: Rt,
          active: zt
        }), !Ot && (0, Vt.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${vt.artUrl})`
          }
        }), Mt && (0, Vt.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Vt.jsxs)("div", {
          className: "StoreTileContent",
          children: [Ct && (0, Vt.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: st,
            children: st
          }), (0, Vt.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Vt.jsx)(Zt.h, {
              tierId: (0, Pt.i)(Nt).id
            })
          }), Mt && (0, Vt.jsx)("div", {
            className: "StoreTilePitch",
            children: Bt("store:giftPitch", {
              days: ct
            })
          }), Ot && ("buy" === bt || "login" === bt) && null === et && (0, Vt.jsx)("div", {
            className: "StoreTilePitch",
            children: Bt("store:hyperHook")
          }), "recharge" === bt && (0, Vt.jsx)(Ba, {
            daysLeft: Dt,
            totalDays: Qt,
            urgent: qt
          }), mt && (0, Vt.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Vt.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: mt
            })
          }), null !== et && (0, Vt.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, Vt.jsx)(gt, {
              className: "StoreSuperRankDaysLeft",
              until: et
            })
          }), Ot && (0, Vt.jsx)(wD, {}), !Ot && (0, Vt.jsx)(za, {}), (0, Vt.jsxs)("div", {
            className: "StoreTileActions",
            children: [Ut && (0, Vt.jsx)(ia, {
              onOfferedChange: xt
            }), (0, UD.f)(Ht.product.tierId, Nt) && (0, Vt.jsx)(sD, {
              state: bt,
              item: "superRank",
              price: Ht.price,
              busy: Jt,
              highlight: pt,
              secondary: Ut && Gt,
              onAct: nt,
              onNeedRecipient: ot,
              onLogin: it
            }), "needsRecipient" === bt && (0, Vt.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: Bt("store:pickRecipientFirst")
            }), "recharge" === bt && qt && (0, Vt.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Dt ? Bt("store:endsInOneDay") : Bt("store:endsInDays", {
                days: Dt
              })
            })]
          })]
        })]
      })
    }
    var Na = bt(1641),
      va = bt(1553),
      Oa = bt(4829);

    function Sa() {
      return (0, Vt.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var Ma = bt(1455),
      Ha = bt(1653),
      ca = bt(35503);

    function sa(tt) {
      let {
        character: jt,
        drawn: bt,
        onDrawn: qt
      } = tt;
      const Wt = (0, dt.useRef)(null),
        Dt = (0, ca.c)(jt);
      return (0, Vt.jsx)("div", {
        className: Kt()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: bt
        }),
        children: (0, Vt.jsx)(dt.Suspense, {
          fallback: null,
          children: (0, Vt.jsx)(zD.b, {
            ref: Wt,
            framing: "store",
            turntableFromYaw: bt ? Dt.yaw : null,
            onReady: () => {
              var tt, bt;
              null === (tt = Wt.current) || void 0 === tt || tt.setOrbit(Dt), null === (bt = Wt.current) || void 0 === bt || bt.setAllCosmetics(Ha.c[jt].cosmetics)
            },
            onDrawn: qt
          })
        })
      })
    }
    var ma = bt(4272);
    const ea = {
        common: "StoreCharacterCardCommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic"
      },
      Ua = new Set(["wildSpirits"]);

    function Ga(tt) {
      var jt;
      let {
        tile: bt,
        design: qt,
        canGoLive: Qt,
        live: Ct,
        busy: Jt,
        highlight: pt,
        onLiveStart: It,
        onLiveEnd: Tt,
        onOpen: nt,
        onAct: ot,
        onNeedRecipient: rt,
        onLogin: it
      } = tt;
      const {
        t: Rt
      } = (0, Wt.J)(), {
        pack: zt,
        state: lt
      } = bt, Bt = XW.d[zt], Yt = (0, XW.g)(zt), Nt = (0, JD.l)(zt), vt = wW.i[Nt], Ot = Ua.has(Nt), {
        tier: St
      } = Bt, Mt = (0, ma.f)(zt), Ht = "legendary" === St || "mythic" === St, ct = (0, dt.useRef)(null);
      (0, Ma.b)(ct, "epic" === St || Ht || Ot);
      const [mt, et] = (0, dt.useState)(!1);
      return !Ct && mt && et(!1), (0, Vt.jsxs)("div", {
        ref: ct,
        className: Kt()("StoreCharacterCard", `StoreCharacterCard${qt}`, ea[St], {
          StoreCharacterCardOwned: "owned" === lt || "recipientOwns" === lt,
          StoreCharacterCardGift: SD(lt),
          StoreCharacterCardItem: void 0 === Yt
        }),
        onPointerMove: tt => {
          "mouse" !== tt.pointerType || 0 === tt.movementX && 0 === tt.movementY || !Qt || Ct || void 0 === Yt || It()
        },
        onPointerLeave: Tt,
        children: [(0, Vt.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: vt && (0, Vt.jsx)(vt, {
            simple: !0
          })
        }), Ht && (0, Vt.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, Vt.jsxs)(st.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Na.e)({
            kind: "pack",
            pack: zt
          }, Date.now()),
          "data-store-item": zt,
          onClick: tt => {
            (0, va.c)(tt) && (tt.preventDefault(), nt())
          },
          children: [(0, Vt.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, Vt.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, Vt.jsx)("div", {
              className: Kt()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: mt
              }),
              style: {
                backgroundImage: `url(${(0,JD.r)(zt)})`
              }
            }), Ct && void 0 !== Yt && (0, Vt.jsx)(sa, {
              character: Yt,
              drawn: mt,
              onDrawn: () => {
                et(!0)
              }
            })]
          }), (0, Vt.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (jt = Bt.displayName) && void 0 !== jt ? jt : zt
          }), (0, Vt.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, Vt.jsx)(ND.b, {
              tier: St
            }), Mt && (0, Vt.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, Vt.jsx)(Dt.d, {
                name: "film"
              }), Rt("packPerks:badgeAnimated")]
            })]
          })]
        }), (0, Vt.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Ot && (0, Vt.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, Vt.jsx)(Sa, {})
        }), (0, Vt.jsx)(vD.d, {
          pack: zt,
          iconOnly: !0,
          className: Kt()({
            PackAnimatedBadgeBelowOwned: "owned" === lt
          })
        }), "owned" === lt && (0, Vt.jsx)("span", {
          className: "StoreCharacterOwned",
          title: Rt("general:owned"),
          "aria-label": Rt("general:owned"),
          children: (0, Vt.jsx)(Dt.d, {
            name: "check"
          })
        }), (0, Vt.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, Vt.jsx)(sD, {
            state: lt,
            item: zt,
            price: (0, EW.c)(zt),
            busy: Jt,
            highlight: pt,
            onAct: ot,
            onNeedRecipient: rt,
            onLogin: it
          })
        })]
      })
    }

    function xa(tt) {
      let {
        tiles: jt,
        busy: bt,
        highlightItem: qt,
        onOpen: Kt,
        onAct: Wt,
        onNeedRecipient: Dt,
        onLogin: Qt,
        livePack: Ct,
        setLivePack: Jt
      } = tt;
      const pt = (0, Oa.x)("storeCharacterCardFoil"),
        It = (0, Oa.x)("storeCharacterCardSpotlight"),
        Tt = pt ? "Foil" : It ? "Spotlight" : "Showcase",
        [nt] = (0, dt.useState)(QD.f);
      return (0, Vt.jsx)("div", {
        className: "StoreCharacterGrid",
        children: jt.map((tt => (0, Vt.jsx)(Ga, {
          tile: tt,
          design: Tt,
          canGoLive: !nt,
          live: Ct === tt.pack,
          busy: bt,
          highlight: qt === tt.pack,
          onLiveStart: () => {
            Jt(tt.pack)
          },
          onLiveEnd: () => {
            Jt((jt => jt === tt.pack ? null : jt))
          },
          onOpen: () => {
            Kt(tt.pack)
          },
          onAct: () => {
            Wt(tt.pack)
          },
          onNeedRecipient: Dt,
          onLogin: () => {
            Qt(tt.pack)
          }
        }, tt.pack)))
      })
    }
    var ha = bt(35517);

    function Za(tt) {
      let {
        title: jt
      } = tt;
      return (0, Vt.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Vt.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: jt
        })
      })
    }

    function Pa(tt) {
      let {
        mountAtOnce: jt,
        children: bt
      } = tt;
      const qt = (0, dt.useRef)(null),
        [Kt, Wt] = (0, dt.useState)(jt),
        Dt = (0, ha.e)();
      return (0, dt.useLayoutEffect)((() => {
        const tt = qt.current;
        tt && tt.getBoundingClientRect().top < tt.parentElement.getBoundingClientRect().bottom && Wt(!0)
      }), []), Kt || Dt ? (0, Vt.jsx)(Vt.Fragment, {
        children: bt
      }) : (0, Vt.jsx)("div", {
        ref: qt
      })
    }

    function ua(tt) {
      let {
        layout: jt,
        mountAtOnce: bt,
        bundleGift: qt,
        superRankTotalDays: Kt,
        busy: Dt,
        highlightItem: Qt,
        onOpen: Ct,
        onAct: Jt,
        onNeedRecipient: pt,
        onLogin: It,
        dailyDropTile: Tt,
        dealBanner: nt,
        rankWearer: ot
      } = tt;
      const {
        t: rt
      } = (0, Wt.J)(), it = jt.packs.filter((tt => void 0 === (0, XW.g)(tt.pack) && !(0, XW.l)(tt.pack))), Rt = jt.packs.filter((tt => void 0 !== (0, XW.g)(tt.pack))), zt = jt.packs.filter((tt => (0, XW.l)(tt.pack))), [lt, Bt] = (0, dt.useState)(null), [Yt, vt] = (0, dt.useState)(!1), {
        gameState: Ot
      } = (0, Nt.m)(["gameState"]), St = null === lt && (Yt || "inGame" === Ot);
      return (0, Vt.jsxs)(Vt.Fragment, {
        children: [(0, Vt.jsx)(Wj.c, {
          className: "StoreSuperGems",
          gift: qt,
          highlightSku: Qt,
          leadingTile: Tt,
          afterLeadingTile: nt
        }), null !== jt.superRank && (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)(Za, {
            title: rt("store:rank")
          }), (0, Vt.jsx)(Ya, {
            state: jt.superRank.state,
            urgent: jt.superRank.urgent,
            daysLeft: jt.superRankDaysLeft,
            totalDays: Kt,
            recipientHasSuperRank: jt.recipientHasSuperRank,
            wearer: ot,
            live: St,
            onWake: () => {
              vt(!0)
            },
            busy: Dt,
            highlight: "superRank" === Qt,
            onOpen: () => {
              Ct("superRank")
            },
            onAct: () => {
              Jt("superRank")
            },
            onNeedRecipient: pt,
            onLogin: () => {
              It("superRank")
            }
          })]
        }), (0, Vt.jsxs)(Pa, {
          mountAtOnce: bt,
          children: [(0, Vt.jsx)(Za, {
            title: rt("store:bundles")
          }), (0, Vt.jsx)("div", {
            className: "StorePackGrid",
            children: it.map((tt => (0, Vt.jsx)(eD, {
              pack: tt.pack,
              state: tt.state,
              busy: Dt,
              onOpen: () => {
                Ct(tt.pack)
              },
              onAct: () => {
                Jt(tt.pack)
              },
              onNeedRecipient: pt,
              onLogin: () => {
                It(tt.pack)
              }
            }, tt.pack)))
          }), (0, Vt.jsxs)(Pa, {
            mountAtOnce: bt,
            children: [(0, Vt.jsx)(Za, {
              title: rt("store:characters")
            }), (0, Vt.jsx)(xa, {
              tiles: Rt,
              busy: Dt,
              highlightItem: Qt,
              onOpen: Ct,
              onAct: Jt,
              onNeedRecipient: pt,
              onLogin: It,
              livePack: lt,
              setLivePack: Bt
            }), zt.length > 0 && (0, Vt.jsxs)(Vt.Fragment, {
              children: [(0, Vt.jsx)(Za, {
                title: rt("store:premiumItems")
              }), (0, Vt.jsx)(xa, {
                tiles: zt,
                busy: Dt,
                highlightItem: Qt,
                onOpen: Ct,
                onAct: Jt,
                onNeedRecipient: pt,
                onLogin: It,
                livePack: lt,
                setLivePack: Bt
              })]
            })]
          })]
        })]
      })
    }

    function ga(tt) {
      let {
        giftName: jt,
        onChooseRecipient: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return jt ? (0, Vt.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: dt("store:giftFor", {
          name: jt
        }),
        children: [jD.d, " ", dt("store:giftFor", {
          name: jt
        })]
      }) : (0, Vt.jsxs)("div", {
        ...(0, Ct.V)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: bt,
        children: [jD.d, " ", dt("store:chooseRecipient")]
      })
    }

    function Xa(tt) {
      return (0, Pt.b)(Date.now()) ? (0, Vt.jsx)(Fa, {
        ...tt
      }) : (0, Vt.jsx)(Ea, {
        ...tt
      })
    }

    function Ea(tt) {
      let {
        state: jt,
        wearer: bt,
        mode: dt,
        giftName: qt,
        busy: Kt,
        highlight: Dt,
        purchaseError: Qt,
        onBack: Ct,
        onChooseRecipient: Jt,
        onAct: pt,
        onLogin: It
      } = tt;
      const {
        t: Tt
      } = (0, Wt.J)(), nt = pj("gift" !== dt);
      return (0, Vt.jsx)(Da, {
        tierId: ht.t.id,
        wearer: bt,
        onBack: Ct,
        recipient: "gift" === dt && (0, Vt.jsx)(ga, {
          giftName: qt,
          onChooseRecipient: Jt
        }),
        cta: (0, Vt.jsx)(sD, {
          state: jt,
          item: "superRank",
          price: (0, Zt.r)(Date.now()).price,
          busy: Kt,
          highlight: Dt,
          onAct: pt,
          onNeedRecipient: Jt,
          onLogin: It
        }),
        afterCta: (0, Vt.jsxs)(Vt.Fragment, {
          children: [nt && (0, Vt.jsx)("span", {
            className: "StoreTileNote",
            children: nt.text
          }), (null === nt || void 0 === nt ? void 0 : nt.manageUrl) && (0, Vt.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: nt.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            children: Tt("payments:manageSubscription")
          }), Qt && (0, Vt.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Tt(Qt)
          })]
        })
      })
    }

    function Fa(tt) {
      let {
        state: jt,
        daysLeft: bt,
        wearer: qt,
        mode: Kt,
        giftName: Dt,
        busy: Qt,
        highlight: Ct,
        purchaseError: Jt,
        onBack: pt,
        onChooseRecipient: It,
        onAct: nt,
        onLogin: ot
      } = tt;
      const {
        t: rt
      } = (0, Wt.J)(), {
        userContext: it
      } = (0, Tt.d)(), Rt = Date.now(), zt = "gift" !== Kt, lt = zt && "subscribed" === jt, Bt = zt ? (0, Zt.n)(it.superRankInfo, Rt) : null, Yt = zt && !lt && "pending" !== jt && (0, Xt.subscriptionsSold)(), [Nt, vt] = (0, dt.useState)(!0);
      return (0, Vt.jsx)(Da, {
        tierId: ht.c.id,
        wearer: qt,
        onBack: pt,
        recipient: !zt && (0, Vt.jsx)(ga, {
          giftName: Dt,
          onChooseRecipient: It
        }),
        cta: (0, Vt.jsxs)(Vt.Fragment, {
          children: [null !== Bt && (0, Vt.jsx)(gt, {
            className: "StoreTileNote StoreDetailNote",
            until: Bt
          }), "recharge" === jt && bt > 0 && (0, Vt.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: la(rt, bt)
          }), Yt && (0, Vt.jsx)(ia, {
            onOfferedChange: vt
          }), zt && (0, Vt.jsx)(aj, {
            showing: !0
          }), !lt && (0, UD.f)(ht.c.id, Rt) && (0, Vt.jsx)(sD, {
            state: jt,
            item: "superRank",
            price: (0, Zt.r)(Rt).price,
            busy: Qt,
            highlight: Ct,
            secondary: Yt && Nt,
            onAct: nt,
            onNeedRecipient: It,
            onLogin: ot
          })]
        }),
        afterCta: Jt && (0, Vt.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: rt(Jt)
        })
      })
    }

    function ya() {}

    function La() {
      return "true" !== new URLSearchParams(window.location.search).get("tempSubscription") ? null : (0, Vt.jsx)("div", {
        className: "StoreTempSubscribe",
        children: (0, Vt.jsx)(ia, {
          onOfferedChange: ya
        })
      })
    }
    var ka = bt(3613);

    function fa(tt) {
      let {
        state: jt,
        view: bt,
        claiming: qt,
        onOpen: Dt
      } = tt;
      const {
        t: Jt
      } = (0, Wt.J)(), pt = (0, dt.useRef)(null), It = "ready" === bt.kind;
      return (0, Ma.b)(pt, It), (0, Vt.jsxs)("div", {
        ref: pt,
        className: Kt()("DailyDropTile", {
          DailyDropTileReady: It
        }),
        children: [It && (0, Vt.jsx)(Qt.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Vt.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Jt("dailyDrop:name")
        }), (0, Vt.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Vt.jsx)(ka.b, {
            className: "DailyDropTileBlock"
          }), (0, Vt.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Vt.jsx)("span", {
              children: Jt("dailyDrop:basicItems")
            }), " ", (0, Vt.jsx)("span", {
              children: Jt("dailyDrop:collected", {
                count: jt.collected.length,
                total: jt.total
              })
            })]
          })]
        }), "ready" === bt.kind && (0, Vt.jsx)(Ct.q, {
          className: "DailyDropTileOpen",
          onClick: Dt,
          loading: qt,
          children: Jt("dailyDrop:open")
        }), "waiting" === bt.kind && (0, Vt.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Jt("dailyDrop:nextIn", {
            count: bt.hours
          })
        })]
      })
    }
    var wa = bt(3099);
    const Aa = Math.PI / 180;

    function tQ(tt) {
      return tt / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function jQ(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const dt = (tt / (2 * Math.PI / bt) % bt + bt) % bt;
      let qt = null,
        Kt = 1 / 0;
      for (let Wt = 0; Wt < bt; Wt++) {
        if (!jt[Wt]) continue;
        const tt = Math.abs(Wt - dt),
          Dt = Math.min(tt, bt - tt);
        Dt < Kt && (qt = Wt, Kt = Dt)
      }
      return qt
    }

    function bQ(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const dt = jQ(tt, jt, bt);
      if (null === dt) return tt;
      const qt = tQ(dt, bt) - tt;
      return tt + qt - 2 * Math.PI * Math.round(qt / (2 * Math.PI))
    }
    const dQ = 32;

    function qQ(tt) {
      if (0 === tt.width || 0 === tt.height) return !0;
      const jt = document.createElement("canvas");
      jt.width = dQ, jt.height = dQ;
      const bt = jt.getContext("2d", {
        willReadFrequently: !0
      });
      if (!bt) return !0;
      bt.drawImage(tt, 0, 0, dQ, dQ);
      const {
        data: dt
      } = bt.getImageData(0, 0, dQ, dQ);
      for (let qt = 3; qt < dt.length; qt += 4)
        if (dt[qt] > 0) return !1;
      return !0
    }

    function KQ(tt) {
      tt.width = 0, tt.height = 0
    }

    function WQ() {
      return "hidden" === document.visibilityState
    }
    async function DQ(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (WQ() ? new Promise((tt => {
          const jt = () => {
            WQ() || (document.removeEventListener("visibilitychange", jt), tt())
          };
          document.addEventListener("visibilitychange", jt)
        })) : Promise.resolve());
        const bt = Math.min(jt(), 1e3);
        if (bt <= 0) return null;
        const dt = await tt.captureFrame(bt);
        if (null !== dt || !WQ()) return null !== dt && qQ(dt) ? (KQ(dt), null) : dt
      }
    }
    async function aQ(tt, jt) {
      const bt = performance.now();
      let dt = 0,
        qt = WQ() ? bt : null;
      const Kt = () => {
          WQ() ? qt ??= performance.now() : null !== qt && (dt += performance.now() - qt, qt = null)
        },
        Wt = () => {
          const tt = performance.now();
          return 3e3 - (tt - bt - dt - (null === qt ? 0 : tt - qt))
        };
      document.addEventListener("visibilitychange", Kt);
      try {
        let bt = await DQ(tt);
        for (; null === bt && jt() && Wt() > 0;) bt = await DQ(tt, Wt);
        return bt
      } finally {
        document.removeEventListener("visibilitychange", Kt)
      }
    }

    function QQ(tt) {
      let {
        cosmetics: jt
      } = tt;
      return (0, Vt.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Vt.jsx)(pD.c, {
          cosmetics: jt
        })
      })
    }

    function CQ(tt) {
      let {
        worn: jt,
        aq: bt,
        Qq: qt,
        prompting: Qt,
        className: Ct
      } = tt;
      const {
        t: Jt
      } = (0, Wt.J)(), pt = (0, dt.useRef)(null), [It, Tt] = (0, dt.useState)(null), [nt, ot] = (0, dt.useState)(!1), [rt, it] = (0, dt.useState)(!1), Rt = (0, dt.useRef)([]), zt = (0, dt.useRef)(null), lt = (0, dt.useRef)(0), Yt = (0, dt.useRef)(null), Nt = (0, dt.useRef)(!0), vt = (0, dt.useCallback)((() => {
        const tt = zt.current,
          jt = Rt.current,
          bt = jQ(lt.current, jt),
          dt = null === bt ? null : jt[bt],
          qt = null === tt || void 0 === tt ? void 0 : tt.getContext("2d");
        tt && dt && qt && (tt.width === dt.width && tt.height === dt.height || (tt.width = dt.width, tt.height = dt.height), qt.clearRect(0, 0, tt.width, tt.height), qt.drawImage(dt, 0, 0))
      }), []);
      async function Ot(tt, jt) {
        const bt = performance.now(),
          dt = () => pt.current === tt;
        let qt = 0;
        for (const Kt of function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const jt = [],
              bt = new Set;
            for (let dt = tt / 2; dt >= 1 && Number.isInteger(dt); dt /= 2)
              for (let qt = 0; qt < tt; qt += dt) bt.has(qt) || (bt.add(qt), jt.push(qt));
            for (let dt = 0; dt < tt; dt++) bt.has(dt) || jt.push(dt);
            return jt
          }()) {
          if (!dt()) break;
          tt.turnCamera(tQ(Kt));
          const bt = 0 === Kt ? await aQ(jt, dt) : await DQ(jt);
          if (!dt()) {
            null !== bt && KQ(bt);
            break
          }
          if (null !== bt) Rt.current[Kt] = bt, qt++, 0 === Kt && Tt("stills");
          else if (0 === Kt) break
        }
        qt > 0 && console.info(`Lucky Skin Block's Before: ${qt} stills in ${Math.round(performance.now()-bt)} ms`)
      }

      function St(tt) {
        var jt, bt;
        (null === (jt = Yt.current) || void 0 === jt ? void 0 : jt.pointerId) === tt.pointerId && (Yt.current = null, Nt.current || (lt.current = bQ(lt.current, Rt.current), vt(), null === (bt = pt.current) || void 0 === bt || bt.turnCamera(lt.current)))
      }(0, dt.useEffect)((() => {
        "stills" === It && vt()
      }), [It, vt]), (0, dt.useEffect)((() => () => {
        for (const tt of Rt.current) tt && KQ(tt);
        Rt.current = []
      }), []);
      const Mt = Qt && !rt,
        Ht = Mt ? {
          onPointerDown: tt => {
            null === Yt.current && (tt.currentTarget.setPointerCapture(tt.pointerId), Yt.current = {
              pointerId: tt.pointerId,
              startX: tt.clientX,
              startTurn: lt.current
            })
          },
          onPointerMove: tt => {
            const jt = Yt.current;
            var bt;
            null !== jt && jt.pointerId === tt.pointerId && (lt.current = jt.startTurn - (tt.clientX - jt.startX) * Aa, vt(), Nt.current || null === (bt = pt.current) || void 0 === bt || bt.turnCamera(lt.current))
          },
          onPointerUp: St,
          onPointerCancel: St
        } : {};
      return (0, Vt.jsxs)("div", {
        className: Kt()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Mt
        }, Ct),
        children: [(0, Vt.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Vt.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...Ht,
            children: ["stills" === It && (0, Vt.jsx)("canvas", {
              ref: zt,
              className: "DailyDropRevealBeforeStill"
            }), "head" === It && (0, Vt.jsx)(QQ, {
              cosmetics: jt
            }), null === It && (0, Vt.jsx)(Bt.b, {})]
          }), (0, Vt.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Jt("dailyDrop:before")
          })]
        }), (0, Vt.jsx)(Dt.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Vt.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Vt.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, Vt.jsx)("div", {
              className: Kt()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: nt
              }),
              children: (0, Vt.jsx)(dt.Suspense, {
                fallback: null,
                children: (0, Vt.jsx)(zD.b, {
                  onNoWebGl: () => {
                    Tt("head"), it(!0)
                  },
                  ref: pt,
                  onReady: () => {
                    var tt, bt;
                    null === (tt = pt.current) || void 0 === tt || tt.resetCamera(), null === (bt = pt.current) || void 0 === bt || bt.setAllCosmetics(jt)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const tt = pt.current;
                        if (!tt) return;
                        const jt = tt.getDevTools();
                        try {
                          jt && await Ot(tt, jt)
                        } catch (Kt) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Kt)
                        } finally {
                          Nt.current = !1
                        }
                        if (pt.current !== tt) return;
                        Rt.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Cb.v)("daily_drop.before_head", "no_front_still"), Tt("head")), null === Yt.current && (lt.current = bQ(lt.current, Rt.current)), tt.turnCamera(lt.current), vt(), tt.updateCosmetic(bt, qt);
                        const dt = new Promise((tt => {
                          setTimeout(tt, 1e4)
                        }));
                        await Promise.race([tt.ensureReadyForCapture(bt), dt]).catch((tt => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", tt)
                        })), pt.current === tt && ot(!0)
                      }()
                    }))
                  }
                })
              })
            }), rt && (tK.K.includes(bt) ? (0, Vt.jsx)(QQ, {
              cosmetics: {
                ...jt,
                [bt]: qt
              }
            }) : (0, Vt.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,wa.n)(bt,qt).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !nt && !rt && (0, Vt.jsx)(Bt.b, {}), (0, Vt.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Ht
            })]
          }), (0, Vt.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Jt("dailyDrop:after")
          })]
        })]
      })
    }
    const JQ = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      VQ = {
        opening: 900,
        shrinking: 700
      };

    function pQ(tt) {
      let {
        drop: jt,
        onClose: bt
      } = tt;
      const {
        t: qt
      } = (0, Wt.J)(), {
        userContext: Qt
      } = (0, Tt.d)(), {
        state: Jt,
        view: pt
      } = (0, Cb.B)(), [It, nt] = (0, dt.useState)("closed"), [ot] = (0, dt.useState)((() => ({
        ...Qt.getPlayerCosmetics()
      }))), [rt] = (0, dt.useState)((() => (0, Cb.k)(jt, ot))), [it, Rt] = (0, dt.useState)(!1), [zt, lt] = (0, dt.useState)(!1), [Bt] = (0, dt.useState)((() => null === Jt ? Promise.resolve(null) : Tb(Jt))), [Yt, vt] = (0, dt.useState)(null), Ot = (0, Db.e)(), {
        gameState: St
      } = (0, Nt.m)(["gameState"]);
      async function Mt() {
        const tt = await Bt;
        Ot.current && (null === tt ? (bt(), async function(tt) {
          let jt = null;
          try {
            const bt = await Ib();
            null === tt || tt.remindersOn || null !== pb.f.getItem(bt) || (jt = bt)
          } catch (dt) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", dt)
          }
          if (null === jt) return void await (0, Jb.j)("dailyDrop");
          const bt = jt;
          await (0, Jb.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              pb.f.setItem(bt, !0), ob(null)
            }
          })
        }(Jt)) : ((0, Jb.h)(), vt(tt), nt("remind")))
      }

      function Ht(tt) {
        null !== Yt && function(tt, jt) {
          pb.f.setItem(tt.askedKey, !0), (0, Wb.i)(), (0, Cb.v)("daily_drop.remind", jt ? "yes" : "no"), jt && ob(tt.requester)
        }(Yt, tt), bt()
      }(0, dt.useEffect)((() => {
        (0, Cb.v)("daily_drop.reveal_step", It)
      }), [It]), (0, dt.useEffect)((() => {
        const tt = VQ[It];
        if (void 0 === tt) return;
        const jt = setTimeout((() => {
          nt(JQ[It])
        }), tt);
        return () => {
          clearTimeout(jt)
        }
      }), [It]);
      const ct = qt(`dailyDrop:kind_${rt.aq}`),
        st = Jt && qt("dailyDrop:collected", {
          count: Jt.collected.length,
          total: Jt.total
        }),
        mt = "revealed" === It || "shrinking" === It,
        et = "equip" !== It && "remind" !== It;
      return (0, Vt.jsx)(lq.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === It ? () => {
          Ht(!1)
        } : bt,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Vt.jsxs)("div", {
          className: Kt()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === It,
            DailyDropRevealShrinking: "shrinking" === It,
            DailyDropRevealFiguresShown: "shrinking" === It || "equip" === It || "remind" === It
          }),
          children: [(0, Vt.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Vt.jsx)(CQ, {
              className: "DailyDropRevealStageFigures",
              worn: ot,
              aq: rt.aq,
              Qq: rt.Qq,
              prompting: !et
            }), ("closed" === It || "opening" === It) && (0, Vt.jsx)(ka.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === It
            }), mt && (0, Vt.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Vt.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,wa.n)(rt.aq,rt.Qq).previewTex}.png`,
                alt: ct,
                draggable: !1
              })
            })]
          }), et && (0, Vt.jsxs)(Vt.Fragment, {
            children: [(0, Vt.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Vt.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: mt ? ct : qt("dailyDrop:name")
              }), "closed" === It && (0, Vt.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: qt("dailyDrop:tapToOpen")
              }), "revealed" === It && (0, Vt.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: qt("dailyDrop:tapToContinue")
              })]
            }), (0, Vt.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": qt("closed" === It ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                nt(JQ[It])
              }
            })]
          }), "equip" === It && (0, Vt.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Vt.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ct
            }), (0, Vt.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: qt("dailyDrop:equipQuestion")
            }), (0, Vt.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Vt.jsx)(Ct.f, {
                className: "DailyDropRevealButton",
                disabled: it,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Cb.v)("daily_drop.not_now", jt), Mt()
                },
                children: qt("dailyDrop:notNow")
              }), (0, Vt.jsx)(Ct.f, {
                className: "DailyDropRevealButton",
                loading: it,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Cb.v)("daily_drop.equip", jt), Rt(!0), lt(!1);
                    try {
                      await (0, Cb.i)(Qt, rt.aq, rt.Qq)
                    } catch (tt) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", tt), Rt(!1), void lt(!0)
                    }
                    await Mt()
                  }()
                },
                children: qt("dailyDrop:equip")
              })]
            }), zt && (0, Vt.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: qt("dailyDrop:equipFailed")
            }), !(0, Nt.g)(St) && (0, Vt.jsxs)("button", {
              type: "button",
              className: "DailyDropRevealCustomise",
              disabled: it,
              onClick: () => {
                var tt;
                (0, Cb.v)("daily_drop.customise", jt), tt = rt.aq, Mb.k.kC(Tq, tt), Nt.e.set({
                  openEverythingMenuName: cj.t.CUSTOMISATION
                }), bt()
              },
              children: [qt("dailyDrop:customise"), " ", (0, Vt.jsx)(Dt.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), st && (0, Vt.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [st, "waiting" === (null === pt || void 0 === pt ? void 0 : pt.kind) && ` \xb7 ${qt("dailyDrop:nextInInline",{count:pt.hours})}`]
            })]
          }), "remind" === It && (0, Vt.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Vt.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: qt("dailyDrop:remindTitle")
            }), (0, Vt.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: qt("dailyDrop:remindSubtitle")
            }), (0, Vt.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Vt.jsx)(Ct.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Ht(!1)
                },
                children: qt("dailyDrop:remindNo")
              }), (0, Vt.jsx)(Ct.q, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Ht(!0)
                },
                children: qt("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function IQ(tt, jt) {
      const {
        t: bt
      } = (0, Wt.J)(), qt = function(tt, jt) {
        const {
          state: bt,
          view: qt
        } = (0, Cb.B)(), [Kt, Wt] = (0, dt.useState)(!1), [Dt, Qt] = (0, dt.useState)(!1), [Ct, Jt] = (0, dt.useState)(null), Vt = (0, dt.useRef)(null), pt = (0, dt.useRef)(!1), It = jt && "ready" === (null === qt || void 0 === qt ? void 0 : qt.kind);
        (0, dt.useEffect)((() => {
          tt ? It && !pt.current && (pt.current = !0, (0, Cb.v)("daily_drop.shown", "tile")) : pt.current = !1
        }), [tt, It]), (0, dt.useEffect)((() => {
          tt || (rt(), Qt(!1))
        }), [tt]);
        const Tt = tt && null === Ct && !(0, Cb.r)(qt);
        (0, dt.useEffect)((() => {
          Tt && Nt.e.set({
            openEverythingMenuName: cj.t.CUSTOMISATION
          })
        }), [Tt]);
        const nt = (0, dt.useRef)(!1),
          ot = (0, dt.useRef)(tt);

        function rt() {
          null !== Vt.current && (Vt.current = null, Jt(null))
        }
        return ot.current = tt, {
          state: bt,
          view: qt,
          claiming: Kt,
          claimFailed: Dt,
          reveal: Ct,
          open: async function() {
            if (!nt.current) {
              nt.current = !0, Wt(!0), Qt(!1);
              try {
                const {
                  state: tt,
                  drop: jt
                } = await (0, Cb.e)();
                if (null === tt || null === jt) return;
                if (!ot.current) return;
                (0, Cb.v)("daily_drop.open", jt), Vt.current = {
                  state: tt,
                  drop: jt
                }, Jt(Vt.current)
              } catch (tt) {
                console.error("Failed to claim the Lucky Skin Block", tt), ot.current && Qt(!0)
              } finally {
                nt.current = !1, Wt(!1)
              }
            }
          },
          closeReveal: rt
        }
      }(tt, jt);
      return {
        shown: (0, Cb.r)(qt.view) || null !== qt.reveal,
        tile: qt.state && qt.view && (0, Vt.jsx)(fa, {
          state: qt.state,
          view: qt.view,
          claiming: qt.claiming,
          onOpen: qt.open
        }),
        claimFailed: qt.claimFailed && (0, Vt.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: bt("dailyDrop:claimFailed")
        }),
        reveal: qt.reveal && (0, Vt.jsx)(pQ, {
          drop: qt.reveal.drop,
          onClose: qt.closeReveal
        })
      }
    }

    function TQ(tt) {
      let {
        show: jt
      } = tt;
      const bt = IQ(jt, jt);
      return (0, Qj.u)(jt && bt.shown, (0, Qj.v)(), (tt => {
        (0, Cb.v)("daily_drop.store_only_open", tt)
      })), jt && bt.shown ? (0, Vt.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [bt.claimFailed, bt.tile && (0, Vt.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: bt.tile
        }), bt.reveal]
      }) : null
    }
    var nQ = bt(3625),
      oQ = bt(35521),
      rQ = bt(35526);

    function iQ(tt) {
      let {
        view: jt,
        highlight: bt,
        scrollSignal: qt,
        onScrolledIntoView: Kt
      } = tt;
      const {
        t: Dt
      } = (0, Wt.J)(), {
        purchaseUnderWay: Qt,
        notice: Ct,
        needsLogin: Jt,
        buyPack: pt
      } = (0, rQ.h)("banner");
      (0, nQ.T)(jt.arm, "banner");
      const It = (0, dt.useRef)(null);
      return (0, dt.useEffect)((() => {
        var tt;
        qt > 0 && (null === (tt = It.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }), Kt())
      }), [qt]), (0, Vt.jsxs)("div", {
        ref: It,
        className: "NewPlayerDealBanner",
        children: [(0, Vt.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Vt.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Dt("newPlayerDeal:title")
          }), (0, Vt.jsx)(oQ.b, {
            endsAt: jt.endsAt
          })]
        }), (0, Vt.jsx)(oQ.f, {
          view: jt,
          needsLogin: Jt,
          busy: Qt,
          highlight: bt,
          onBuy: tt => {
            pt(jt, tt)
          }
        }), (0, Vt.jsx)(aa.f, {
          notice: Ct,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    bt(35524);
    var RQ = bt(3633);

    function zQ(tt) {
      let {
        wallet: jt,
        close: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Vt.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Vt.jsx)("span", {
            children: dt("newPlayerDeal:giftable")
          }), (0, Vt.jsx)(RD.b, {
            amount: (0, LW.d)(jt)
          }), (0, Vt.jsx)("span", {
            children: dt("newPlayerDeal:ungiftable")
          }), (0, Vt.jsx)(RD.b, {
            amount: jt.ungiftable
          })]
        }), (0, Vt.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: dt("newPlayerDeal:ungiftableWhy")
        }), (0, Vt.jsx)(Ct.q, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: bt,
          children: dt("general:ok")
        })]
      })
    }

    function lQ(tt) {
      Kj.NotificationProvider.showCustomPopup({
        body: jt => (0, Vt.jsx)(zQ, {
          wallet: tt,
          close: jt
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const BQ = {
      kind: "board"
    };
    let YQ = !1;

    function NQ(tt) {
      return "found" === tt.status || "error" === tt.status && "store:giftRecipientLookupFailed" === tt.error ? tt.name : null
    }(0, Qj.q)(At.prefetchBillingOfferings);
    const vQ = (0, dt.memo)((function(tt) {
      var jt;
      let {
        show: qt
      } = tt;
      const {
        t: Dt
      } = (0, Wt.J)(), {
        userContext: Qt
      } = (0, Tt.d)(), Ct = (0, Xt.usePurchasesAllowed)(), Jt = Qt !== Mt.NULL_USER_CONTEXT, pt = KD(Qt, qt), [It, nt] = (0, ot.c)(), {
        page: rt,
        urlMode: it,
        goTo: Rt
      } = (0, WD.d)(), zt = function(tt) {
        return "superRank" === tt.kind ? "superRank" : "pack" === tt.kind ? tt.pack : null
      }(rt), {
        openEverythingMenuName: lt,
        gameState: Bt
      } = (0, Nt.m)(["openEverythingMenuName", "gameState"]), Yt = null !== lt, vt = "landingPage" === Bt;
      ! function(tt, jt) {
        const [qt] = (0, dt.useState)(QD.f), [Kt, Wt] = (0, dt.useState)(!1);
        qt && jt && !Kt && Wt(!0);
        const Dt = (0, Fd.v)(),
          Qt = qt && Kt && tt && !Dt;
        (0, dt.useEffect)((() => {
          if (!Qt) return;
          let tt = null,
            jt = null,
            dt = null;
          const qt = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, tj.getBillingClient)().purchaseUnderWay,
            Kt = () => {
              var bt;
              null === (bt = dt) || void 0 === bt || bt(), dt = null, null !== tt && (clearTimeout(tt), tt = null), null !== jt && (clearTimeout(jt), jt = null)
            },
            Wt = () => {
              (0, DD.o)(!1), (0, DD.m)(!1), Kt(), tt = setTimeout((() => {
                tt = null, dt = (0, aD.c)((() => {
                  dt = null, qt() ? Wt() : ((0, DD.o)(!0), jt = setTimeout((() => {
                    jt = null, dt = (0, aD.c)((() => {
                      dt = null, qt() ? Wt() : (0, DD.m)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => bt(5398))).then((tt => {
                    tt.startBackgroundGameSetup()
                  }), (tt => {
                    console.warn("Background game setup: its chunk failed to load", tt)
                  })))
                }))
              }), 2e3)
            };
          for (const bt of CD) window.addEventListener(bt, Wt, {
            capture: !0,
            passive: !0
          });
          return Wt(), () => {
            for (const tt of CD) window.removeEventListener(tt, Wt, {
              capture: !0
            });
            Kt(), (0, DD.o)(!1), (0, DD.m)(!1)
          }
        }), [Qt])
      }(qt && Yt && vt, "pack" === rt.kind), (0, dt.useEffect)((() => {
        Yt && (0, At.prefetchBillingOfferings)()
      }), [Yt]), (0, dt.useEffect)((() => {
        Yt && !qt && vt && (0, JD.s)()
      }), [Yt, qt, vt]);
      const [Ot, St] = (0, dt.useState)(0), [Ht, ct] = (0, dt.useState)(null), [st, mt] = (0, dt.useState)(null), [et, Ut] = (0, dt.useState)(null), [Gt, xt] = (0, dt.useState)(null), [ht, ut] = (0, dt.useState)(0), gt = (0, dt.useRef)(null), Et = (0, dt.useRef)(null), Ft = (0, dt.useRef)(null), yt = (0, dt.useRef)(!1), Lt = (0, Qj.v)(), kt = (0, dt.useRef)(0);

      function ft() {
        St((tt => tt + 1))
      }(0, dt.useEffect)((() => {
        if (qt) {
          if (YQ = !0, (0, Qj.j)(), Lt && Lt.seq !== kt.current) {
            var tt;
            kt.current = Lt.seq, "loginResume" !== Lt.source && (0, Qj.t)();
            const jt = (0, Qj.c)(Lt);
            it || Rt(jt), xt(null !== (tt = Lt.highlight) && void 0 !== tt ? tt : null);
            const bt = "newPlayerDeal" === Lt.source || "loginResume" === Lt.source && void 0 !== Lt.highlight && (0, nQ.e)(Qt).includes(Lt.highlight);
            ut((tt => bt ? tt + 1 : 0)), mt(null), "gift" === Lt.mode && Lt.giftRecipientName ? pt.choose(Lt.giftRecipientName, "prefilled") : pt.clear(), "gift" !== Lt.mode || Lt.giftRecipientName || ft()
          }
        } else ut(0)
      }), [qt, Lt]), (0, Qj.u)(qt, Lt, (tt => {
        (0, oj.reportAnalyticsClick)({
          id: "store.open",
          value: tt
        })
      }));
      const wt = (0, nQ.Q)(),
        jj = null !== Gt && null === wt && null === (0, nQ.f)((0, nQ.c)(Qt)) && (0, nQ.e)(Qt).includes(Gt);
      (0, dt.useEffect)((() => {
        if (!Gt) return;
        const tt = setTimeout((() => {
          xt(null)
        }), jj ? 15e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [Gt, jj]), (0, dt.useLayoutEffect)((() => {
        const tt = gt.current;
        if (!qt || !tt) return Et.current = null, void(Ft.current = null);
        var jt;
        if (zt) Et.current = zt, null === (jt = tt.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === jt || jt.focus();
        else if (Et.current) {
          const jt = Ft.current;
          null !== jt && (tt.scrollTop = jt);
          const bt = tt.querySelector(`[data-store-item="${Et.current}"]`);
          if (bt) {
            const dt = bt.getBoundingClientRect(),
              qt = tt.getBoundingClientRect();
            bt.focus({
              preventScroll: null !== jt && dt.bottom > qt.top && dt.top < qt.bottom
            })
          }
          Et.current = null
        }
      }), [zt, qt]), (0, dt.useEffect)((() => {
        mt(null)
      }), [pt.query]), (0, dt.useEffect)((() => {
        if (!et) return;
        const tt = setTimeout((() => {
          Ut(null)
        }), 8e3);
        return () => {
          clearTimeout(tt)
        }
      }), [et]);
      const bj = Qt.superRankInfo,
        dj = Qt.isLoggedIn() || (0, Xt.guestsMayBuy)(),
        qj = Qt.getOwnedCosmeticPacks(),
        Kj = (0, jD.p)(pt.query),
        Wj = (0, jD.f)({
          mode: Kj,
          loggedIn: Jt ? dj : null,
          superRankInfo: bj,
          soldTierId: (0, Zt.r)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: qj,
          packs: XW.t,
          recipient: pt.recipient
        });
      (0, dt.useEffect)((() => {
        if (!dj || !qt) return;
        const tt = (0, nQ.e)(Qt),
          jt = (0, Qj.t)((jt => !tt.includes(jt.item))),
          bt = jt && (0, jD.l)(jt, XW.t);
        jt && bt && ((0, oj.reportAnalyticsClick)({
          id: "store.login_resume",
          value: jt.item
        }), (0, Qj.k)(bt))
      }), [dj, qt]);
      const Dj = qt && "gift" === Kj,
        aj = (0, dt.useRef)(Dj);
      aj.current = Dj;
      const Cj = "none" !== pt.recipient.status,
        Jj = (0, dt.useRef)(!1);
      (0, dt.useEffect)((() => {
        Dj ? Cj && !Jj.current && (Jj.current = !0, async function(tt) {
          var jt;
          if ("gift" === (null === (jt = (0, RQ.i)()) || void 0 === jt ? void 0 : jt.show)) return void lQ(RQ.b);
          const bt = await (0, LW.f)();
          null !== bt && bt.ungiftable > 0 && tt() && lQ(bt)
        }((() => aj.current))) : Jj.current = !1
      }), [Dj, Cj]);
      const Vj = (0, jD.s)({
        superRankDaysLeft: Wj.superRankDaysLeft,
        openedThisSession: YQ || qt,
        seenNewItems: (0, Qj.f)()
      });
      (0, dt.useEffect)((() => {
        (0, Qj.s)(Vj)
      }), [Vj]);
      const pj = "self" === Kj,
        Ij = IQ(qt, qt && pj && "board" === rt.kind);
      if (!qt || !Ct) return null;
      const Tj = nt > It && It <= 700,
        nj = !Tj && nt <= 420,
        rj = "gift" === Kj ? NQ(pt.recipient) : null,
        ij = null !== Ht,
        Rj = "gift" === Kj ? {
          name: rj,
          cosmetics: pt.recipientCosmetics,
          gift: !0
        } : {
          name: Jt && Qt.getPlayerName() || null,
          cosmetics: Qt.getPlayerCosmetics(),
          gift: !1
        };

      function zj(tt) {
        (0, yW.e)(tt, "gift" === Kj ? pt.query.trim() : null)
      }

      function lj(tt, jt) {
        (0, oj.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${jt?"gift":"self"}:${tt}`
        }), jt && (pt.recordGift(jt.name, tt), Bj(jt))
      }

      function Bj(tt) {
        ! function(tt) {
          try {
            pb.f.setItem(bD, (0, jD.C)(qD(), tt))
          } catch {}
        }({
          name: tt.name,
          cosmetics: tt.cosmetics
        }), Rt(BQ), Ut((jt => {
          var bt;
          return {
            name: tt.name,
            seq: (null !== (bt = null === jt || void 0 === jt ? void 0 : jt.seq) && void 0 !== bt ? bt : 0) + 1
          }
        }))
      }
      async function Yj(tt) {
        var jt, bt;
        if (yt.current) return;
        if (!dj) return void zj(tt);
        mt(null), xt(null);
        const dt = "gift" === Kj ? {
          name: NQ(pt.recipient),
          cosmetics: pt.recipientCosmetics
        } : null;
        if (dt && !dt.name) return void ft();
        const qt = "superRank" === tt ? (0, Zt.r)(Date.now()).id : (0, EW.b)(tt);
        yt.current = !0;
        const Kt = await (0, AW.e)(qt, null !== (jt = null === dt || void 0 === dt ? void 0 : dt.name) && void 0 !== jt ? jt : null);
        if (yt.current = !1, !Kt) return;
        ct(tt);
        const Wt = await LW.g.purchase(qt, null !== (bt = null === dt || void 0 === dt ? void 0 : dt.name) && void 0 !== bt ? bt : null, Kt);
        ct(null), Wt ? mt(Wt) : (lj(tt, dt), dt && (0, tD.c)(qt, Kt, dt.name), dt || (await (0, kW.flushClientAnalyticsEvents)(), (0, FW.refreshWithoutConfirmation)("superRank" === tt ? "/super-rank-welcome" : `/pack-welcome/${tt}`)))
      }
      const Nj = Kt()("Store", {
        StoreGift: "gift" === Kj,
        StorePortrait: Tj,
        StoreCompact: nj
      });
      if ("pack" === rt.kind) {
        const tt = rt.pack,
          jt = Wj.packs.find((jt => jt.pack === tt));
        return (0, Vt.jsx)("div", {
          ref: gt,
          className: "CosmeticShopContainer",
          children: (0, Vt.jsx)(wW.g, {
            pack: tt,
            onBack: () => {
              Rt(BQ)
            },
            onPurchased: jt => {
              lj(tt, jt ? {
                name: jt,
                cosmetics: null
              } : null)
            },
            giftCta: "gift" === Kj && rj && jt && (0, Vt.jsxs)(Vt.Fragment, {
              children: [(0, Vt.jsx)(sD, {
                state: jt.state,
                item: tt,
                price: (vj = tt, "superRank" === vj ? (0, Zt.r)(Date.now()).price : (0, EW.c)(vj)),
                busy: ij,
                onAct: () => {
                  Yj(tt)
                },
                onNeedRecipient: () => {
                  Rt(BQ), ft()
                },
                onLogin: () => {
                  zj(tt)
                },
                highlight: Gt === tt
              }), st && (0, Vt.jsx)("span", {
                className: "CosmeticShopGiftError SmallTextBold",
                children: Dt(st)
              })]
            }),
            ownedPacks: qj,
            startAsGift: "gift" === Kj,
            initialGiftRecipient: "gift" === Kj ? null !== rj && void 0 !== rj ? rj : pt.query.trim() : "",
            highlightCta: Gt === tt
          }, tt)
        })
      }
      var vj;
      return "superRank" === rt.kind && null !== Wj.superRank ? (0, Vt.jsx)("div", {
        ref: gt,
        className: Kt()(Nj, "StoreDetailView"),
        children: (0, Vt.jsx)(Xa, {
          state: Wj.superRank.state,
          daysLeft: Wj.superRankDaysLeft,
          wearer: Rj,
          mode: Kj,
          giftName: rj,
          busy: ij,
          highlight: "superRank" === Gt,
          purchaseError: st,
          onBack: () => {
            Rt(BQ)
          },
          onChooseRecipient: () => {
            Rt(BQ), ft()
          },
          onAct: () => {
            Yj("superRank")
          },
          onLogin: () => {
            zj("superRank")
          }
        })
      }) : (0, Vt.jsxs)("div", {
        ref: gt,
        className: Nj,
        onScroll: tt => {
          Ft.current = tt.currentTarget.scrollTop
        },
        children: [(0, Vt.jsx)("div", {
          className: "StoreTopRow",
          children: (0, Vt.jsx)(rD, {
            selfName: Jt ? Qt.getPlayerName() : "",
            giftRecipient: pt,
            suggestionsVersion: null !== (jt = null === et || void 0 === et ? void 0 : et.seq) && void 0 !== jt ? jt : 0,
            pulseSignal: Ot,
            disabled: ij || !Jt
          })
        }), et && (0, Vt.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Ut(null)
          },
          children: [(0, Vt.jsx)(fW.c, {
            showSignal: et.seq
          }), jD.d, " ", Dt("store:giftSent", {
            name: et.name
          })]
        }, et.seq), !et && st && (0, Vt.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Dt(st)
        }), pj && Ij.claimFailed, (0, Vt.jsx)(ua, {
          layout: Wj,
          mountAtOnce: null !== Et.current,
          bundleGift: "gift" === Kj ? {
            recipientName: rj,
            lookingUp: "pending" === pt.recipient.status,
            busy: ij,
            onNeedRecipient: ft,
            onSent: tt => {
              (0, oj.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), Bj({
                name: tt,
                cosmetics: pt.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, jD.w)(bj),
          busy: ij,
          highlightItem: Gt,
          onOpen: function(tt) {
            (0, oj.reportAnalyticsClick)({
              id: "store.item_open",
              value: tt
            }), Rt((0, Qj.d)(tt))
          },
          onAct: Yj,
          onNeedRecipient: ft,
          onLogin: zj,
          dailyDropTile: pj && Ij.tile,
          rankWearer: Rj,
          dealBanner: "self" === Kj && null !== wt && (0, Vt.jsx)(iQ, {
            view: wt,
            highlight: Gt,
            scrollSignal: ht,
            onScrolledIntoView: () => {
              ut(0)
            }
          })
        }), "gift" !== Kj && !(0, Pt.b)(Date.now()) && (0, Vt.jsx)(La, {}), Ij.reveal]
      })
    }));
    var OQ = bt(3760),
      SQ = bt(10002),
      MQ = bt(9816),
      HQ = bt(3883),
      cQ = bt(3672),
      sQ = bt(3722),
      mQ = bt(3728),
      eQ = bt(3736),
      UQ = bt(3815),
      GQ = bt(3797),
      xQ = bt(3246),
      hQ = bt(3318),
      ZQ = bt(3260),
      PQ = bt(2167),
      uQ = bt(3740),
      gQ = bt(3320);

    function XQ(tt) {
      let {
        show: jt
      } = tt;
      return jt ? (0, Vt.jsx)(EQ, {}) : null
    }

    function EQ() {
      const {
        t: tt
      } = (0, Wt.J)(), {
        followsLeader: jt
      } = (0, cQ.i)(), {
        loading: bt,
        friends: qt,
        requests: Qt,
        invites: Jt
      } = (0, Lt.l)(), {
        userContext: pt
      } = (0, Tt.d)(), [It, nt] = (0, dt.useState)(gQ.i);
      (0, dt.useEffect)((() => {
        (0, gQ.c)()
      }), []);
      const ot = Qt.map((tt => tt.name)),
        {
          state: rt,
          recentRequesters: it
        } = (0, GQ.m)(),
        Rt = new Map([...("loaded" === rt.status ? rt.recentPlayers : []).map((tt => [tt.preview.name, tt])), ...it.map((tt => [tt.name, tt]))]),
        zt = (0, dt.useRef)(null),
        [Yt, Nt] = (0, dt.useState)(""),
        [vt, Ot] = (0, dt.useState)("Enter"),
        [St, Mt] = (0, dt.useState)(null);

      function Ht() {
        Yt && (Ot("Loading"), (0, ZQ.h)(Yt, "social_menu").then((tt => {
          if (zt.current) switch (tt.kind) {
            case "sent":
              Ot("Success");
              break;
            case "becameFriends":
              Ot("BecameFriends");
              break;
            case "failed":
              Mt(tt.message), Ot("Error")
          }
        })))
      }
      return (0, dt.useEffect)((() => {
        if ("Enter" === vt || "Loading" === vt) return;
        const tt = setTimeout((() => {
          zt.current.value = "", Nt(""), Ot("Enter")
        }), "Success" === vt ? 1e3 : 4e3);
        return () => {
          clearTimeout(tt)
        }
      }), [vt]), (0, Vt.jsx)("div", {
        className: "SocialMenu",
        children: (0, Vt.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, Vt.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Vt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Vt.jsx)(eQ.e, {
                label: tt("socialBar:addFriend")
              }), (0, Vt.jsxs)("div", {
                className: "AddFriendBody",
                children: [(0, Vt.jsxs)("div", {
                  className: Kt()("AddFriendBodyOverlay", {
                    [`AddFriendBodyOverlay${vt}`]: !0
                  }),
                  children: ["Loading" === vt && (0, Vt.jsx)(Bt.b, {}), "Success" === vt && (0, Vt.jsx)(Dt.d, {
                    name: "check"
                  }), "BecameFriends" === vt && (0, Vt.jsx)(Vt.Fragment, {
                    children: tt("socialBar:nowFriends", {
                      playerName: Yt
                    })
                  }), "Error" === vt && St && (0, Vt.jsx)(Vt.Fragment, {
                    children: tt(St.translationKey, St.params)
                  })]
                }), (0, Vt.jsxs)("div", {
                  className: "PlayerSearch",
                  children: [(0, Vt.jsx)(lt.c, {
                    className: "PlayerSearchInput",
                    placeholderText: tt("socialBar:enterPlayerName"),
                    domRef: zt,
                    onValueChange: tt => {
                      Nt((0, mt.o)(tt)), zt.current.value = (0, mt.o)(tt)
                    },
                    onEnter: () => {
                      Yt && (0, oj.reportAnalyticsClick)({
                        id: "social.add_friend",
                        value: "social_menu"
                      }), Ht()
                    }
                  }), (0, Vt.jsxs)(Ct.f, {
                    className: "PlayerSearchInputButton SmallTextLight",
                    onClick: () => {
                      Ht()
                    },
                    analyticsClick: {
                      id: "social.add_friend",
                      value: "social_menu"
                    },
                    children: [(0, Vt.jsx)(Dt.d, {
                      name: "user-plus"
                    }), " ", tt("socialBar:sendRequest")]
                  })]
                })]
              }), (0, Vt.jsx)(uQ.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Jt.length > 0 && (0, Vt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Vt.jsx)(eQ.e, {
                label: tt("socialBar:invites"),
                meta: Jt.length
              }), Jt.map((jt => (0, Vt.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Vt.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Vt.jsx)(xQ.e, {
                    invite: jt
                  })
                }), (0, Vt.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Vt.jsx)(xQ.h, {
                    invite: jt
                  })
                }), (0, Vt.jsx)(Ct.q, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, hQ.g)(jt)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${jt.destination.kind}`
                  },
                  children: tt("general:join")
                }), (0, Vt.jsx)(Ij.f, {
                  tooltipInner: (0, Vt.jsx)(Vt.Fragment, {
                    children: tt("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Vt.jsx)(Ct.j, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === It || void 0 === It ? void 0 : It.kind) && It.inviteId === jt.id,
                    onClick: () => {
                      Lt.c.declineInvite(jt.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${jt.destination.kind}`
                    },
                    children: (0, Vt.jsx)(Dt.d, {
                      name: "xmark"
                    })
                  })
                })]
              }, jt.id)))]
            }), (0, Vt.jsxs)("div", {
              className: Kt()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !bt && 0 === Qt.length
              }),
              children: [(0, Vt.jsx)(eQ.e, {
                label: (0, Vt.jsxs)(Vt.Fragment, {
                  children: [(0, Vt.jsx)(Dt.d, {
                    name: PQ.g
                  }), " ", tt("socialBar:requests")]
                }),
                meta: (0, Vt.jsxs)(Vt.Fragment, {
                  children: [Qt.length, Qt.length === Tj.o && (0, Vt.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: tt("socialBar:limitReached")
                  })]
                })
              }), bt && (0, Vt.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Vt.jsx)(Bt.b, {})
              }), !bt && 0 === Qt.length && (0, Vt.jsx)("div", {
                className: "SocialMenuEmpty",
                children: tt("socialBar:noFriendRequests")
              }), !bt && Qt.length > 0 && (0, Vt.jsx)("div", {
                className: "PlayerRows",
                children: (0, Vt.jsx)(oK.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Qt],
                  children: Qt.map(((jt, bt) => {
                    const dt = Rt.get(jt.name);
                    return (0, Vt.jsxs)(mQ.d, {
                      playerSocialPreview: jt,
                      zIndex: Qt.length - bt,
                      padDefaultFocus: (0, gQ.h)(It, jt.name, bt),
                      status: dt && (0, Vt.jsx)(UQ.b, {
                        gameNameWithVariation: dt.gameNameWithVariation,
                        isPrivateLobby: dt.isPrivateLobby
                      }),
                      children: [(0, Vt.jsx)(Ij.f, {
                        tooltipInner: (0, Vt.jsx)(Vt.Fragment, {
                          children: tt("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Vt.jsx)(Ct.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            nt((0, gQ.d)(ot, bt)), (0, ZQ.g)(jt.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Vt.jsx)(Dt.d, {
                            name: "check"
                          })
                        })
                      }), (0, Vt.jsx)(Ij.f, {
                        tooltipInner: (0, Vt.jsx)(Vt.Fragment, {
                          children: tt("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Vt.jsx)(Ct.j, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            nt((0, gQ.d)(ot, bt)), (0, ZQ.g)(jt.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Vt.jsx)(Dt.d, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${jt.name}_${jt.isError}`)
                  }))
                })
              })]
            }), (0, Vt.jsx)(UQ.i, {})]
          }), (0, Vt.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, Vt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, Vt.jsx)(eQ.e, {
                label: tt("socialBar:party")
              }), (0, Vt.jsx)(sQ.b, {})]
            }), (0, Vt.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [(0, Vt.jsx)(eQ.e, {
                label: (0, Vt.jsxs)(Vt.Fragment, {
                  children: [(0, Vt.jsx)(Dt.d, {
                    name: PQ.e
                  }), " ", tt("socialBar:friends")]
                }),
                meta: (0, Vt.jsxs)(Vt.Fragment, {
                  children: [qt.length, qt.length >= (0, Tj.c)(pt.getPlayerRanks()) && (0, Vt.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: tt("socialBar:limitReached")
                  })]
                })
              }), bt && (0, Vt.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Vt.jsx)(Bt.b, {})
              }), !bt && 0 === qt.length && (0, Vt.jsx)("div", {
                className: "SocialMenuEmpty",
                children: tt("socialBar:noFriends")
              }), !bt && qt.length > 0 && (0, Vt.jsx)("div", {
                className: "PlayerRows",
                children: (0, Vt.jsx)(oK.e, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [qt],
                  children: qt.map(((tt, bt) => (0, Vt.jsx)(mQ.d, {
                    playerSocialPreview: tt,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: tt => {
                      Lt.c.removeFriendFromState(tt)
                    },
                    zIndex: qt.length - bt,
                    children: (0, Vt.jsx)(mQ.b, {
                      friend: tt,
                      followsLeader: jt,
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
    var FQ = bt(3567),
      yQ = bt(4887),
      LQ = bt(1977),
      kQ = bt(4880),
      fQ = bt(4893);

    function wQ(tt) {
      let {
        count: jt,
        claiming: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return 0 === jt ? null : (0, Vt.jsx)(Ct.q, {
        className: "SeasonPassClaimAllButton",
        loading: bt,
        onClick: () => {
          yQ.g.claimAll().catch((tt => {
            console.error("Failed to claim all season pass rewards", tt)
          }))
        },
        children: dt("seasonPass:claimAll", {
          count: jt
        })
      })
    }

    function AQ(tt) {
      let {
        view: jt,
        claiming: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)(), {
        userContext: qt
      } = (0, Tt.d)(), {
        config: Kt,
        state: Qt,
        tier: Ct,
        xpIntoTier: Jt,
        xpForNextTier: pt
      } = jt, It = Date.now(), nt = (0, fQ.n)(jt, It), ot = Ct >= Kt.tierCount, rt = nt && !ot && pt > 0, it = pt > 0 && !ot ? Math.min(100, Jt / pt * 100) : 100, Rt = Qt.xpToday >= Kt.maxXpPerDay, zt = null !== jt.xpBoost && jt.xpBoost.endsAtMs > It && !Rt ? jt.xpBoost : null;
      return (0, Vt.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Vt.jsx)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: (0, Vt.jsx)("h1", {
            className: "SeasonPassHeaderTitle",
            children: dt("seasonPass:title", {
              season: Qt.seasonNumber
            })
          })
        }), (0, Vt.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Vt.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Vt.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: dt("seasonPass:tier"),
              "aria-label": `${dt("seasonPass:tier")} ${Ct}`,
              children: Ct
            }), (0, Vt.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(it),
              children: [(0, Vt.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${it}%`
                }
              }), (0, Vt.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [ot && dt("seasonPass:passComplete"), rt && dt("seasonPass:xpProgress", {
                  xp: Jt,
                  xpForNextTier: pt
                })]
              })]
            }), rt && (0, Vt.jsxs)(Vt.Fragment, {
              children: [(0, Vt.jsx)(Dt.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Vt.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Ct + 1
              })]
            })]
          }), (0, Vt.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [(0, Vt.jsxs)("span", {
              className: "SeasonPassHeaderTimeLeft",
              children: [(0, Vt.jsx)(Dt.d, {
                name: "hourglass"
              }), " ", nt ? dt("seasonPass:endsIn", {
                time: (0, kQ.e)((jt.endsAtMs - It) / 6e4)
              }) : (0, hD.d)(jt.claimEndsAtMs, dt, It)]
            }), nt && !ot && (0, Vt.jsx)("span", {
              className: Rt ? "SeasonPassHeaderDailyCapped" : "SeasonPassHeaderDaily",
              children: Rt ? dt("seasonPass:dailyCapReached") : dt("seasonPass:dailyXp", {
                xp: Qt.xpToday,
                cap: Kt.maxXpPerDay
              })
            }), nt && !ot && zt && (0, Vt.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Vt.jsx)(Dt.d, {
                name: "angles-up"
              }), " ", dt("seasonPass:xpBoostActive", {
                multiplier: zt.multiplier,
                time: (0, kQ.e)(Math.ceil((zt.endsAtMs - It) / 6e4))
              })]
            }), nt && !ot && !Rt && !zt && (0, Vt.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: dt("seasonPass:playToEarn")
            }), qt.type === LQ.e.ANONYMOUS && (0, Vt.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: dt("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Vt.jsx)(wQ, {
          count: jt.claimable.length,
          claiming: bt
        })]
      })
    }
    var tC = bt(4295),
      jC = bt(4303);

    function bC(tt) {
      return null !== (0, hD.q)(tt) || null !== (0, hD.n)(tt)
    }
    let dC = null;

    function qC() {
      var tt;
      null === (tt = dC) || void 0 === tt || tt.tearDownNotification()
    }

    function KC(tt) {
      let {
        reward: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), {
        userContext: dt
      } = (0, Tt.d)(), qt = (0, hD.q)(jt);
      return (0, Vt.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Vt.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, hD.i)(jt, bt)
        }), null !== qt && (0, Vt.jsx)("div", {
          className: "SeasonPassRewardPreviewProfileEffect",
          children: (0, Vt.jsx)(tC.d, {
            profileEffect: qt,
            name: dt.getPlayerName(),
            cosmetics: dt.getPlayerCosmetics()
          })
        }), null === qt && (0, Vt.jsx)(WC, {
          reward: jt
        })]
      })
    }

    function WC(tt) {
      let {
        reward: jt
      } = tt;
      const {
        userContext: bt
      } = (0, Tt.d)(), qt = (0, dt.useRef)(null), {
        previewEmote: Kt,
        playEmote: Wt
      } = (0, jC.d)(), Dt = (0, dt.useMemo)((() => (0, hD.n)(jt)), [jt]), Qt = Dt.emote;
      return (0, Vt.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Vt.jsx)(dt.Suspense, {
          fallback: (0, Vt.jsx)(Bt.b, {}),
          children: (0, Vt.jsx)(zD.b, {
            ref: qt,
            framing: "store",
            forcedCosmetics: Dt.cosmetics,
            aD: Kt.id,
            emotePlaySeq: Kt.seq,
            onReady: () => {
              var tt, jt;
              null === (tt = qt.current) || void 0 === tt || tt.resetCamera(), null === (jt = qt.current) || void 0 === jt || jt.setAllCosmetics(bt.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== Qt && Wt(Qt)
            }
          })
        })
      })
    }

    function DC(tt) {
      let {
        waitingCount: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)();
      return (0, Xt.usePurchasesAllowed)() ? (0, Vt.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [jt > 0 && (0, Vt.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === jt ? bt("seasonPass:hyperRewardWaiting") : bt("seasonPass:hyperRewardsWaiting", {
            count: jt
          })
        }), (0, Vt.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Vt.jsxs)(Ct.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              (0, Qj.k)({
                mode: "self",
                source: "seasonPass",
                openItem: "superRank"
              })
            },
            children: [(0, Vt.jsx)(Zt.d, {}), " ", bt("homePage:getHyperRank")]
          }), jt > 0 && (0, Vt.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: jt
          })]
        })]
      }) : null
    }
    var aC = bt(35534);

    function QC(tt) {
      let {
        stub: jt,
        name: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)();
      return (0, Vt.jsxs)("span", {
        className: "SeasonPassTrackLabelName",
        children: [(0, Vt.jsx)("span", {
          className: "SeasonPassTicketStub",
          children: jt
        }), (0, Vt.jsxs)("span", {
          className: "SeasonPassTicketBody",
          children: [(0, Vt.jsx)("span", {
            className: "SeasonPassTicketPass",
            children: dt("seasonPass:trackTicketPass")
          }), (0, Vt.jsx)("span", {
            className: "SeasonPassTicketName",
            children: bt
          })]
        })]
      })
    }

    function CC(tt) {
      var jt, bt;
      let {
        view: qt,
        claimingKeys: Kt,
        hyperWaitingCount: Qt,
        onClaim: Ct
      } = tt;
      const {
        t: Jt
      } = (0, Wt.J)(), pt = (0, dt.useRef)(null), {
        config: It,
        tier: Tt,
        xpIntoTier: nt,
        xpForNextTier: ot,
        state: rt
      } = qt, it = (0, fQ.n)(qt), Rt = (0, dt.useRef)(!1), zt = null !== (jt = null === (bt = qt.claimable[0]) || void 0 === bt ? void 0 : bt.tier) && void 0 !== jt ? jt : Math.min(Tt + 1, It.tierCount);
      (0, dt.useLayoutEffect)((() => {
        if (Rt.current) return;
        const tt = pt.current,
          jt = tt.querySelector(`[data-tier="${zt}"]`).getBoundingClientRect(),
          bt = tt.getBoundingClientRect();
        tt.scrollLeft += jt.left - bt.left - .3 * tt.clientWidth, tt.scrollTop += jt.top - bt.top - .3 * tt.clientHeight
      }), [zt]), (0, dt.useEffect)((() => {
        const tt = pt.current;

        function jt(jt) {
          Rt.current = !0, Math.abs(jt.deltaY) <= Math.abs(jt.deltaX) || tt.scrollWidth <= tt.clientWidth || (jt.preventDefault(), tt.scrollLeft += jt.deltaY)
        }
        return tt.addEventListener("wheel", jt, {
          passive: !1
        }), () => {
          tt.removeEventListener("wheel", jt)
        }
      }), []);
      const lt = ot > 0 ? nt / ot : 1;
      return (0, Vt.jsxs)("div", {
        className: "SeasonPassTrack",
        children: [(0, Vt.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Vt.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelHyper",
            children: [(0, Vt.jsx)(QC, {
              stub: (0, Vt.jsx)(Zt.d, {}),
              name: Jt("seasonPass:hyperTrack")
            }), !rt.hasHyperRank && (0, Vt.jsx)(DC, {
              waitingCount: Qt
            })]
          }), (0, Vt.jsxs)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: [(0, Vt.jsx)(QC, {
              stub: (0, Vt.jsx)(Dt.d, {
                name: "star"
              }),
              name: Jt("seasonPass:freeTrack")
            }), (0, Vt.jsx)("span", {
              className: "SeasonPassTrackLabelHint",
              children: Jt("seasonPass:freeTrackHint")
            })]
          })]
        }), (0, Vt.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: pt,
          onPointerDown: () => {
            Rt.current = !0
          },
          children: (0, Vt.jsx)("div", {
            className: "SeasonPassTrackRow",
            children: It.tiers.map((tt => {
              const jt = tt.tier,
                bt = function(tt, jt, bt) {
                  if (tt <= jt) return "reached";
                  return bt && tt === jt + 1 ? "earning" : "locked"
                }(jt, Tt, it),
                dt = "earning" === bt;
              return (0, Vt.jsx)(JC, {
                tierRewards: tt,
                nodeState: bt,
                progress: dt ? lt : 0,
                freeState: qt.tileState({
                  tier: jt,
                  track: "free"
                }),
                hyperState: qt.tileState({
                  tier: jt,
                  track: "hyper"
                }),
                freeClaiming: Kt.has((0, fQ.r)({
                  tier: jt,
                  track: "free"
                })),
                hyperClaiming: Kt.has((0, fQ.r)({
                  tier: jt,
                  track: "hyper"
                })),
                hasHyperRank: rt.hasHyperRank,
                onClaim: Ct
              }, jt)
            }))
          })
        })]
      })
    }
    const JC = (0, dt.memo)((function(tt) {
      let {
        tierRewards: jt,
        nodeState: bt,
        progress: dt,
        freeState: qt,
        hyperState: Wt,
        freeClaiming: Dt,
        hyperClaiming: Qt,
        hasHyperRank: Ct,
        onClaim: Jt
      } = tt;
      const {
        tier: pt
      } = jt;
      return (0, Vt.jsxs)("div", {
        className: Kt()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnLocked: "reached" !== bt
        }),
        "data-tier": pt,
        children: [(0, Vt.jsx)(VC, {
          tier: pt,
          track: "hyper",
          reward: jt.hyper,
          tileState: Wt,
          claiming: Qt,
          padlock: !Ct && "claimed" !== Wt,
          onClaim: Jt
        }), (0, Vt.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Vt.jsx)("span", {
            className: Kt()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === bt
            }),
            children: "earning" === bt && (0, Vt.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * dt + "%"
              }
            })
          }), (0, Vt.jsx)("span", {
            className: Kt()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === bt
            })
          }), (0, Vt.jsx)(aC.e, {
            tier: pt,
            state: bt,
            progress: dt
          })]
        }), (0, Vt.jsx)(VC, {
          tier: pt,
          track: "free",
          reward: jt.free,
          tileState: qt,
          claiming: Dt,
          padlock: !1,
          onClaim: Jt
        })]
      })
    }));

    function VC(tt) {
      let {
        tier: jt,
        track: bt,
        reward: dt,
        tileState: qt,
        claiming: Kt,
        padlock: Wt,
        onClaim: Dt
      } = tt;
      return dt ? (0, Vt.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${bt}`,
        children: (0, Vt.jsx)(ED.c, {
          reward: dt,
          tileState: qt,
          track: bt,
          size: "large",
          onClaim: () => {
            Dt({
              tier: jt,
              track: bt
            })
          },
          claiming: Kt,
          padlock: Wt,
          onPreview: bC(dt) ? () => {
            ! function(tt) {
              const jt = Kj.NotificationProvider.showCustomPopup({
                body: (0, Vt.jsx)(KC, {
                  reward: tt
                })
              });
              dC = jt, jt.getResult().finally((() => {
                dC === jt && (dC = null)
              }))
            }(dt)
          } : void 0
        })
      }) : (0, Vt.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${bt}`
      })
    }

    function pC(tt) {
      let {
        show: jt
      } = tt;
      return jt ? (0, Vt.jsx)(IC, {}) : null
    }

    function IC() {
      const {
        t: tt
      } = (0, Wt.J)(), jt = (0, yQ.j)();
      return (0, dt.useEffect)((() => qC), []), (0, Vt.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === jt.status && (0, Vt.jsx)(Bt.b, {}), "error" === jt.status && (0, Vt.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, Vt.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: tt("seasonPass:errorLoad")
          }), (0, Vt.jsx)(Ct.f, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              yQ.g.retry()
            },
            children: tt("seasonPass:retry")
          })]
        }), "noSeason" === jt.status && (0, Vt.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Vt.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, hD.f)(tt)
          })
        }), "loaded" === jt.status && (0, Vt.jsx)(TC, {
          view: jt.view,
          claimingKeys: jt.claimingKeys
        })]
      })
    }

    function TC(tt) {
      let {
        view: jt,
        claimingKeys: bt
      } = tt;
      const dt = jt.config.tiers.filter((tt => "needsHyper" === jt.tileState({
          tier: tt.tier,
          track: "hyper"
        }))).length,
        qt = bt.size > 0;
      return (0, Vt.jsxs)("div", {
        className: "SeasonPassScreenLoaded",
        children: [(0, Vt.jsx)(AQ, {
          view: jt,
          claiming: qt
        }), (0, Vt.jsx)(CC, {
          view: jt,
          claimingKeys: bt,
          hyperWaitingCount: dt,
          onClaim: nC
        }), (0, Vt.jsxs)("div", {
          className: "SeasonPassScreenActions",
          children: [(0, Vt.jsx)(wQ, {
            count: jt.claimable.length,
            claiming: qt
          }), !jt.state.hasHyperRank && (0, Vt.jsx)(DC, {
            waitingCount: dt
          })]
        })]
      })
    }

    function nC(tt) {
      yQ.g.claim(tt).catch((tt => {
        console.error("Failed to claim season pass reward", tt)
      }))
    }
    var oC = bt(5504);
    var rC = bt(4060);
    const iC = tt => {
        let {
          action: jt,
          padAction: bt
        } = tt;
        const {
          isTouchScreen: dt
        } = (0, Nt.m)(["isTouchScreen"]), qt = (0, Fd.v)();
        return dt && !qt ? null : (0, Vt.jsx)(hd.c, {
          className: "EverythingMenuTabKey",
          noaAction: jt,
          padHidesKey: !0,
          padMenuShortcut: bt
        })
      },
      RC = (0, dt.memo)((function() {
        const {
          t: tt
        } = (0, Wt.J)(), {
          gameState: jt,
          openEverythingMenuName: bt,
          crosshairGameView: qt,
          everythingMenuOverLoadingScreen: Dt
        } = (0, Nt.m)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: Qt
        } = (0, Tt.d)(), Jt = (0, Jq.j)(Date.now()), pt = (0, Xt.usePurchasesAllowed)(), It = (0, Qj.z)(), {
          view: nt
        } = (0, Cb.B)(), ot = "dot" === It || null === It && "ready" === (null === nt || void 0 === nt ? void 0 : nt.kind), it = (tt, jt) => (0, Vt.jsx)(iC, {
          action: tt,
          padAction: jt
        }), [Rt, zt] = (0, dt.useState)(null), lt = (0, dt.useRef)(null), Bt = (0, dt.useRef)(null);
        (0, dt.useEffect)((() => {
          var tt;
          const jt = null === (tt = Bt.current) || void 0 === tt ? void 0 : tt.querySelector(".EverythingMenuTabActive");
          null === jt || void 0 === jt || jt.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [bt]);
        const Yt = {
            ..."inGame" === jt ? {} : (0, Ct.V)({
              focusOnClick: !1
            }),
            ...iq.g
          },
          vt = tt => {
            const jt = (0, Rq.e)((jt => {
              (0, Ct.T)(jt.currentTarget), Nt.e.set({
                openEverythingMenuName: tt
              })
            }), "pointerup");
            return {
              ...Yt,
              onPointerDown: tt => {
                Yt.onPointerDown(tt), jt.onPointerDown(tt)
              },
              onPointerUp: tt => {
                Yt.onPointerUp(tt), jt.onPointerUp(tt)
              },
              onClick: jt.onClick
            }
          },
          Ot = null !== bt;
        (0, dt.useEffect)((() => {
          bt === cj.t.CUSTOMISATION ? (0, oj.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, iD.g)()
          }) : null === bt && Nt.e.get("everythingMenuOverLoadingScreen") && Nt.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [bt]);
        const Mt = bt !== cj.t.COSMETIC_SHOP && !qt;
        async function Ht() {
          await async function() {
            if (!Rt) return;
            await Rt(), zt(null)
          }(), Nt.e.set({
            openEverythingMenuName: null
          })
        }
        const ct = (0, dt.useRef)(null),
          st = (0, dt.useCallback)((() => null !== ct.current && (0, MQ.e)(ct.current)), []);

        function mt() {
          st() || Ht()
        }(0, dt.useEffect)((() => (0, xW.y)(st)), [st]);
        const et = (0, dt.useMemo)((() => "inGame" === jt ? {
            text: tt("settingsMenu:exitGame"),
            onClick: () => {
              (0, SQ.c)()
            }
          } : (0, St.isDiscordClient)() ? {
            text: tt("settingsMenu:exitGame"),
            onClick: () => {
              Hj.h.discordActivity().then((tt => {
                tt.exit("User exited the game")
              }))
            }
          } : null), [jt, tt]),
          Ut = Ot && !qt,
          Gt = "inGame" !== jt,
          xt = Ut && Gt;
        (0, dt.useLayoutEffect)((() => {
          if (xt) return Nt.e.set({
            menuCoversPage: !0
          }), () => {
            Nt.e.set({
              menuCoversPage: !1
            })
          }
        }), [xt]);
        const ht = (0, dt.useRef)(null);
        ! function(tt, jt) {
          (0, dt.useEffect)((() => {
            var bt;
            const dt = (0, oC.e)();
            if (!jt || null === dt || !(0, oC.b)({
                site: St.siteUsed,
                isMobileApp: (0, rt.isMobileApp)(),
                isTouchScreen: Nt.e.get("isTouchScreen")
              })) return;
            const qt = null === (bt = tt.current) || void 0 === bt ? void 0 : bt.querySelector(".EverythingMenuBackButton");
            return qt ? dt(qt) : void 0
          }), [tt, jt])
        }(ht, Ut && !(0, xW.o)(bt) && "inGame" === jt);
        const Zt = (0, Vt.jsx)("div", {
          className: "EverythingMenuCloseButtonClickZone",
          onClick: mt,
          children: (0, Vt.jsx)(Ct.n, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Vt.jsx)(zq.c, {
          showing: Ot,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: bt === cj.t.SHOP,
          doGameplayStartStopOnShow: "inGame" === jt,
          children: (0, Vt.jsx)(Bq.e, {
            className: Kt()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Dt
            }),
            show: Ut,
            children: (0, Vt.jsx)(lq.b, {
              close: mt,
              togglePointerLock: !1,
              children: (0, Vt.jsxs)("div", {
                className: "EverythingMenu",
                ref: ht,
                children: [!(0, xW.o)(bt) && (0, Vt.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Vt.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [et && (0, Vt.jsx)(Ct.d, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        et.onClick()
                      },
                      children: et.text
                    }), Ot && pt && (0, Vt.jsx)("div", {
                      ...Yt,
                      className: "EverythingMenuWallet",
                      title: tt("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Qj.k)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Vt.jsx)(OQ.g, {})
                    })]
                  }), (0, Vt.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: Bt,
                    "data-pad-tabs": "1",
                    children: [(0, Vt.jsxs)("div", {
                      ...vt(cj.t.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": bt === cj.t.SETTINGS ? "true" : void 0,
                      className: Kt()("EverythingMenuTab", {
                        EverythingMenuTabActive: bt === cj.t.SETTINGS
                      }),
                      children: [tt("general:settings"), it("OpenSettings", "pause")]
                    }), (0, Vt.jsxs)("div", {
                      ...vt(cj.t.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": bt === cj.t.CUSTOMISATION ? "true" : void 0,
                      className: Kt()("EverythingMenuTab", {
                        EverythingMenuTabActive: bt === cj.t.CUSTOMISATION
                      }),
                      children: [tt("general:player"), it("OpenCharacterCustomization")]
                    }), rt.featureFlags.useSocialFeatures && (0, Vt.jsxs)("div", {
                      ...vt(cj.t.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": bt === cj.t.SOCIAL ? "true" : void 0,
                      className: Kt()("EverythingMenuTab", {
                        EverythingMenuTabActive: bt === cj.t.SOCIAL
                      }),
                      ...(0, oj.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, bt === cj.t.SOCIAL),
                      children: [tt("socialBar:social"), (0, Vt.jsx)(FQ.e, {})]
                    }), Jt && (0, Vt.jsx)("div", {
                      ...vt(cj.t.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": bt === cj.t.SEASON_PASS ? "true" : void 0,
                      className: Kt()("EverythingMenuTab", {
                        EverythingMenuTabActive: bt === cj.t.SEASON_PASS
                      }),
                      children: tt("seasonPass:title", {
                        season: Jt.seasonNumber
                      })
                    }), (0, Cb.r)(nt) && (0, Vt.jsxs)("div", {
                      ...vt(cj.t.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": bt === cj.t.COSMETIC_SHOP ? "true" : void 0,
                      className: Kt()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: bt === cj.t.COSMETIC_SHOP
                      }),
                      children: [(0, Vt.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: tt("store:title")
                      }), "new" === It && (0, Vt.jsx)(Sa, {}), ot && (0, Vt.jsx)("span", {
                        className: "EverythingMenuTabStoreBadge EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === jt && (0, Vt.jsxs)("div", {
                      ...vt(cj.t.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": bt === cj.t.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Kt()("EverythingMenuTab", {
                        EverythingMenuTabActive: bt === cj.t.LOBBY_LEADERBOARD
                      }),
                      children: [tt("general:lobby"), it("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Vt.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Zt
                  })]
                }), (0, xW.o)(bt) && Zt, (0, Vt.jsxs)("div", {
                  ref: ct,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  style: {
                    "--everythingMenuBodyBackgroundOpacity": Gt ? "1" : "0.85"
                  },
                  children: [(0, Vt.jsx)(Qq, {
                    show: bt === cj.t.SETTINGS,
                    setBeforeResumeCallback: zt
                  }), (0, Vt.jsx)(nq, {
                    show: bt === cj.t.CUSTOMISATION
                  }), (0, Vt.jsx)(dt.Suspense, {
                    fallback: null,
                    children: (0, Vt.jsx)(MW, {
                      show: bt === cj.t.SHOP
                    })
                  }), (0, Vt.jsx)(uW, {
                    show: bt === cj.t.LOBBY_LEADERBOARD
                  }), pt && (0, Vt.jsx)(vQ, {
                    show: bt === cj.t.COSMETIC_SHOP
                  }), !pt && (0, Vt.jsx)(TQ, {
                    show: bt === cj.t.COSMETIC_SHOP
                  }), (0, Vt.jsx)(XQ, {
                    show: bt === cj.t.SOCIAL
                  }), (0, Vt.jsx)(pC, {
                    show: bt === cj.t.SEASON_PASS
                  })]
                }), !(0, rt.isMobileApp)() && (0, rC.j)() && (0, Yq.d)(Qt.getPlayerRanks()) && (0, Vt.jsx)(Bq.e, {
                  ref: lt,
                  className: "EverythingMenuBannerDiv",
                  show: Mt,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Vt.jsx)(HQ.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: lt
                    },
                    showing: Ot && Mt,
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
  35454: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(348),
      qt = bt(35462);

    function Kt(tt, jt, bt) {
      const Kt = Object.entries(jt).sort(((tt, jt) => jt[1] - tt[1])),
        Wt = (0, dt.wb)(tt);
      Wt.push(tt ? "\n\n" : "\n");
      for (const [qt, Tt] of Kt) {
        var Dt, Qt, Ct;
        const tt = null !== (Dt = null === bt || void 0 === bt || null === (Qt = bt[qt]) || void 0 === Qt ? void 0 : Qt.icon) && void 0 !== Dt ? Dt : `${qt} Enchantment`;
        Wt.push({
          icon: tt,
          style: {
            fontSize: "1.5rem"
          }
        }), Wt.push({
          str: `${qt} ${null!==(Ct=(0,dt.S)(Tt))&&void 0!==Ct?Ct:Tt}\n`
        })
      }
      Wt.push({
        str: "\n"
      });
      for (const [dt, Tt] of Kt) {
        var Jt, Vt, pt, It;
        const tt = null !== (Jt = null === bt || void 0 === bt || null === (Vt = bt[dt]) || void 0 === Vt ? void 0 : Vt.icon) && void 0 !== Jt ? Jt : `${dt} Enchantment`,
          jt = null !== (pt = null === bt || void 0 === bt || null === (It = bt[dt]) || void 0 === It ? void 0 : It.description) && void 0 !== pt ? pt : (0, qt.g)(dt);
        Wt.push({
          icon: tt,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Wt.push({
          str: jt,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Wt.push({
          str: "\n"
        })
      }
      return Wt
    }
  },
  35466: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct,
      f: () => it,
      h: () => ot,
      k: () => Qt,
      m: () => rt,
      n: () => Jt,
      r: () => pt,
      t: () => nt,
      u: () => Vt
    });
    var dt = bt(331),
      qt = bt(645),
      Kt = bt(348),
      Wt = bt(2951),
      Dt = bt(35454);

    function Qt(tt, jt) {
      var bt;
      let {
        player: dt,
        chestOrCreative: qt
      } = tt;
      var Kt;
      return jt < dt.length ? null !== (Kt = dt[jt]) && void 0 !== Kt ? Kt : null : null !== (bt = qt[jt - dt.length]) && void 0 !== bt ? bt : null
    }

    function Ct(tt) {
      var jt;
      return null !== (jt = tt.amount) && void 0 !== jt ? jt : 0
    }

    function Jt(tt) {
      return 0 === tt.button || void 0 === tt.button
    }

    function Vt(tt) {
      return !!tt.shiftKey
    }

    function pt(tt) {
      return "touches" in tt || "touch" === tt.pointerType || "pen" === tt.pointerType
    }
    const It = new Set,
      Tt = 50;

    function nt(tt, jt) {
      var bt;
      const dt = null === (bt = tt[jt]) || void 0 === bt ? void 0 : bt.displayName;
      return (0, qt.C)(dt) ? "string" !== typeof jt ? "" : (!It.has(jt) && It.size < Tt && (It.add(jt), console.warn(`No item called "${jt}", so its hover shows the name as given`)), jt) : dt
    }

    function ot(tt, jt, bt) {
      var Qt, Ct, Jt, Vt, pt, It, Tt, ot, rt, it, Rt, zt, lt, Bt;
      const Yt = tt.attributes,
        Nt = null !== (Qt = null === (Ct = jt[tt.name]) || void 0 === Ct ? void 0 : Ct.rootName) && void 0 !== Qt ? Qt : tt.name,
        vt = null !== (Jt = null !== (Vt = Yt.customDisplayName) && void 0 !== Vt ? Vt : null === (pt = jt[tt.name]) || void 0 === pt ? void 0 : pt.displayName) && void 0 !== Jt ? Jt : nt(jt, Nt);
      let Ot = vt;
      const St = null === (It = Yt.customAttributes) || void 0 === It ? void 0 : It.enchantmentTier;
      St && (Ot = (0, Kt.wb)(vt, {
        colour: Kt.qb[St]
      }));
      const Mt = null !== (Tt = null !== (ot = null !== (rt = function(tt, jt) {
        var bt;
        if (void 0 === tt || null !== (bt = jt.customAttributes) && void 0 !== bt && bt.author) return tt;
        const qt = (0, dt.kc)(tt);
        return qt.every((tt => "string" === typeof tt)) ? tt : qt.map((tt => "string" === typeof tt ? tt : {
          icon: tt.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Yt.customDescription, Yt)) && void 0 !== rt ? rt : null === (it = jt[tt.name]) || void 0 === it ? void 0 : it.description) && void 0 !== ot ? ot : null === (Rt = jt[Nt]) || void 0 === Rt ? void 0 : Rt.description) && void 0 !== Tt ? Tt : "";
      let Ht = Mt;
      if (null !== (zt = Yt.customAttributes) && void 0 !== zt && zt.enchantments) Ht = (0, Dt.b)(Mt, Yt.customAttributes.enchantments, Yt.customAttributes.enchantmentData);
      else if (bt[Nt]) Ht = (0, Kt.wb)(Mt), Ht.push({
        str: "\n"
      }), Ht.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .4
        }
      });
      else if (null !== (lt = Yt.customAttributes) && void 0 !== lt && lt.mobSettings) {
        var ct, st;
        const tt = Yt.customAttributes.mobSettings;
        var mt, et;
        if (Ht = [], (0, qt.C)(Yt.customAttributes.health) || (Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Ht.push({
            str: " "
          }), Ht.push({
            str: Yt.customAttributes.health.toString()
          }), (0, qt.C)(tt.maxHealth) || (Ht.push({
            str: "/"
          }), Ht.push({
            str: tt.maxHealth.toString()
          }))), !(0, qt.C)(tt.attackDamage) && tt.attackDamage > 0 && (Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Ht.push({
            str: " "
          }), Ht.push({
            str: tt.attackDamage.toString()
          })), !(0, qt.C)(tt.secondaryAttackDamage) && tt.secondaryAttackDamage > 0 && (Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Ht.push({
            str: " "
          }), Ht.push({
            str: tt.secondaryAttackDamage.toString()
          })), (0, qt.C)(tt.baseRunningSpeed) || (Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Ht.push({
            str: " "
          }), Ht.push({
            str: tt.baseRunningSpeed.toFixed(2)
          })), "Saddled" === tt.metaInfo) Ht.push({
          str: "\n"
        }), Ht.push({
          str: {
            translationKey: "general:has"
          }
        }), Ht.push({
          str: " "
        }), Ht.push({
          icon: null !== (mt = null === (et = tt.tameInfo) || void 0 === et ? void 0 : et.saddleItemName) && void 0 !== mt ? mt : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Ht.push({
            str: "\n"
          }), Ht.push({
            str: "\n"
          }), tt.petInfo && null !== (ct = tt.tameInfo) && void 0 !== ct && ct.supportsFriendship) {
          const jt = Wt.c.getIconsFromFriendshipPoints(tt.petInfo.friendshipPoints);
          for (const tt of jt) Ht.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          Ht.push({
            str: "\n"
          });
          const bt = Wt.c.getMobHungerLevel(tt.petInfo.lastFedAt);
          for (const tt of Wt.c.hungerLevelIcons[bt]) Ht.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          Ht.push({
            str: " "
          }), Ht.push({
            str: Wt.c.hungerLevelTranslations[bt],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (tt.tameInfo && null !== (st = tt.tameInfo) && void 0 !== st && st.supportsFriendship) {
          var Ut, Gt;
          let jt = null !== (Ut = tt.tameInfo.likedFoods) && void 0 !== Ut ? Ut : [];
          Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Wt.c.feedTextColours[Wt.c.MobFoodType.Superliked]
            }
          }), Ht.push({
            str: " "
          }), null !== (Gt = tt.petInfo) && void 0 !== Gt && Gt.superlikedFoodKnown ? (Ht.push({
            icon: tt.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), jt = jt.filter((jt => jt !== tt.petInfo.superlikedFood))) : Ht.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Wt.c.feedTextColours[Wt.c.MobFoodType.Liked]
            }
          }), Ht.push({
            str: " "
          });
          for (const tt of jt) Ht.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Wt.c.feedTextColours[Wt.c.MobFoodType.Neutral]
            }
          }), Ht.push({
            str: " "
          });
          for (const bt of null !== (xt = tt.tameInfo.neutralFoods) && void 0 !== xt ? xt : []) {
            var xt;
            Ht.push({
              icon: bt,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Ht.push({
            str: "\n"
          }), Ht.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Wt.c.feedTextColours[Wt.c.MobFoodType.Disliked]
            }
          }), Ht.push({
            str: " "
          });
          for (const bt of null !== (ht = tt.tameInfo.dislikedFoods) && void 0 !== ht ? ht : []) {
            var ht;
            Ht.push({
              icon: bt,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Ht.length > 0 ? (Ht.shift(), Ht.unshift(...(0, Kt.wb)(Mt))) : Ht = (0, Kt.wb)(Mt)
      }
      return {
        name: Ot,
        desc: Ht,
        fontStyle: null !== (Bt = Yt.customAttributes) && void 0 !== Bt && Bt.author ? "italic" : "normal"
      }
    }

    function rt(tt, jt, bt, dt) {
      const qt = Qt(tt, bt),
        Kt = Qt(tt, dt);
      if (!qt) return !1;
      const Wt = jt[qt.name].armourReduction,
        Dt = jt[Kt.name].armourReduction;
      if (Dt === Wt) {
        var Ct, Jt, Vt, pt;
        const tt = null !== (Ct = null === (Jt = qt.attributes.customAttributes) || void 0 === Jt ? void 0 : Jt.enchantmentTier) && void 0 !== Ct ? Ct : "Tier 0",
          jt = null !== (Vt = null === (pt = Kt.attributes.customAttributes) || void 0 === pt ? void 0 : pt.enchantmentTier) && void 0 !== Vt ? Vt : "Tier 0";
        return parseInt(tt.replace("Tier ", "")) >= parseInt(jt.replace("Tier ", ""))
      }
      return Wt > Dt
    }

    function it(tt) {
      let jt;
      if ("number" === typeof tt) {
        const bt = document.querySelector(`[data-inven-idx="${tt}"]`);
        if (!bt) return null;
        jt = bt.getBoundingClientRect()
      } else jt = tt.getBoundingClientRect();
      return {
        x: jt.left + jt.width / 2,
        y: jt.top + jt.height / 2
      }
    }
  },
  35339: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      g: () => rt,
      i: () => it
    });
    var dt = bt(44),
      qt = bt(5085),
      Kt = bt(1204),
      Wt = bt(3753),
      Dt = bt(1545),
      Qt = bt(1317);

    function Ct(tt) {
      let {
        text: jt
      } = tt;
      const {
        t: bt
      } = (0, Kt.J)(), [dt, Ct] = (0, Wt.l)();
      return (0, Qt.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Qt.jsx)("div", {
          className: "CopyTextRowText",
          children: jt
        }), (0, Qt.jsx)(Dt.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            (0, qt.d)(jt).catch((tt => {
              console.error("Failed to copy text:", tt)
            })), Ct()
          },
          disabled: dt,
          children: bt(dt ? "general:copied" : "general:copy")
        })]
      })
    }
    var Jt = bt(1390),
      Vt = bt(5285),
      pt = bt(3250),
      It = bt(75),
      Tt = bt(2098),
      nt = bt(1427);

    function ot(tt) {
      let {
        show: jt,
        onClose: bt
      } = tt;
      const {
        requestedGameNameWithVariation: dt,
        lobbyName: qt,
        shownLobbyName: Kt
      } = (0, Tt.g)("connectedGame"), Wt = (0, pt.e)(dt, qt, !1);
      return It.featureFlags.canUseInviteLinks && (0, Qt.jsx)(Vt.b, {
        show: jt,
        close: bt,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Qt.jsxs)("div", {
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Qt.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Qt.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Qt.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Wt ? (0, Qt.jsx)(nt.b, {}) : Wt, (0, Qt.jsx)("br", {}), "Lobby Name: ", Kt, (0, Qt.jsx)("br", {}), (0, Qt.jsx)("br", {}), (0, Qt.jsx)("br", {}), (0, Qt.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Qt.jsx)(rt, {})]
        })
      })
    }

    function rt() {
      var tt;
      const jt = null !== (tt = it(It.featureFlags.canUseInviteLinks)) && void 0 !== tt ? tt : "Loading Link...";
      return It.featureFlags.canUseInviteLinks && (0, Qt.jsx)(Ct, {
        text: jt
      })
    }

    function it(tt) {
      const [jt, bt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        if (!tt) return;
        let jt = !0;
        return (0, Jt.x)().then((tt => {
          jt && bt(tt)
        })).catch((tt => {
          console.error("Failed to get invite link:", tt)
        })), () => {
          jt = !1
        }
      }), [tt]), jt
    }
  },
  35521: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Tt,
      f: () => ot
    });
    bt(35524);
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1204),
      Dt = bt(1545),
      Qt = bt(3651),
      Ct = bt(1434),
      Jt = bt(3310),
      Vt = bt(4197),
      pt = bt(3163),
      It = bt(1317);

    function Tt(tt) {
      let {
        endsAt: jt,
        className: bt
      } = tt;
      return (0, It.jsxs)("span", {
        className: Kt()("NewPlayerDealClock", bt),
        children: [(0, It.jsx)(Ct.d, {
          name: "hourglass"
        }), (0, It.jsx)(Qt.e, {
          toTime: jt
        })]
      })
    }

    function nt(tt) {
      let {
        offered: jt,
        needsLogin: bt,
        busy: dt,
        highlight: qt,
        onBuy: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Wt.J)(), {
        pack: Tt
      } = jt, nt = (0, Vt.g)(jt.package);
      return (0, It.jsxs)("div", {
        className: Kt()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: qt
        }),
        children: [(0, It.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [(0, It.jsx)("img", {
            src: pt.e[jt.tier],
            alt: "",
            draggable: !1
          }), (0, It.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Ct("newPlayerDeal:tag")
          })]
        }), (0, It.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, It.jsx)(Jt.b, {
            className: "NewPlayerDealPackAmount",
            amount: Tt.gems
          }), (0, It.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Ct("newPlayerDeal:split", {
              usual: Tt.usualGems.toLocaleString(),
              bonus: (Tt.gems - Tt.usualGems).toLocaleString()
            })
          })]
        }), (0, It.jsx)(Dt.q, {
          className: "NewPlayerDealBuy",
          loading: dt,
          onClick: Qt,
          ariaLabel: Ct("newPlayerDeal:buyLabel", {
            amount: Tt.gems.toLocaleString(),
            price: nt
          }),
          children: Ct(bt ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: nt
          })
        })]
      })
    }

    function ot(tt) {
      let {
        view: jt,
        needsLogin: bt,
        busy: qt,
        highlight: Dt,
        onBuy: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Wt.J)();
      return (0, It.jsxs)("div", {
        className: Kt()("NewPlayerDealPacks", jt.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [jt.packs.map(((tt, jt) => (0, It.jsxs)(dt.Fragment, {
          children: [jt > 0 && (0, It.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, It.jsx)("i", {})
          }), (0, It.jsx)(nt, {
            offered: tt,
            needsLogin: bt,
            busy: qt,
            highlight: Dt === tt.pack.packageId,
            onBuy: () => {
              Qt(tt)
            }
          })]
        }, tt.pack.packageId))), (0, It.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, It.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Ct("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  35526: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => vt,
      h: () => St
    });
    bt(35524);
    var dt = bt(4193),
      qt = bt(1572),
      Kt = bt(3147),
      Wt = bt(4178),
      Dt = bt(4162),
      Qt = bt(4185),
      Ct = bt(4144),
      Jt = bt(1204),
      Vt = bt(1461),
      pt = bt(1136),
      It = bt(1545),
      Tt = bt(1434),
      nt = bt(3310),
      ot = bt(3767),
      rt = bt(3625),
      it = bt(3633),
      Rt = bt(3635),
      zt = bt(1317);
    const lt = new Qt.c(Ct.getBillingClient, Ct.addPurchaseRecordListener);
    let Bt = !1;

    function Yt(tt, jt) {
      null !== tt && (0, rt.m)(tt) || ((0, qt.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${jt.pack.packageId}`
      }), null !== tt && (0, rt.u)(tt), vt(jt.pack.gems))
    }

    function Nt(tt, jt, bt) {
      const qt = (0, rt.c)(jt);
      switch (tt.kind) {
        case "completed":
          Yt(qt, bt);
          break;
        case "pending":
          Kt = tt.intentId, Wt = () => {
            ot.g.refresh(), Yt(qt, bt)
          }, Bt || (Bt = !0, lt.listen()), lt.follow(Kt, Wt);
          break;
        case "unknownPackage":
          (0, rt.I)(jt, null);
          break;
        case "failed":
          tt.errorKey === dt.e.newPlayerDealUnavailable && (0, rt.I)(jt, null)
      }
      var Kt, Wt
    }

    function vt(tt) {
      Vt.NotificationProvider.showCustomPopup({
        body: jt => (0, zt.jsx)(Ot, {
          gems: tt,
          close: jt
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Ot(tt) {
      let {
        gems: jt,
        close: bt
      } = tt;
      const {
        t: dt
      } = (0, Jt.J)();
      return (0, zt.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, zt.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, zt.jsx)(Tt.d, {
            name: "circle-check"
          }), (0, zt.jsx)(nt.b, {
            amount: jt
          }), (0, zt.jsx)("span", {
            children: dt("newPlayerDeal:added")
          })]
        }), (0, zt.jsx)(It.q, {
          className: "NewPlayerDealAddedOk",
          onClick: bt,
          children: dt("general:ok")
        })]
      })
    }

    function St(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.e;
      const {
        userContext: bt
      } = (0, pt.d)(), {
        purchaseUnderWay: dt,
        notice: qt,
        buy: Qt
      } = (0, Dt.e)(jt), Ct = (0, it.i)(), Jt = bt.mayBuy() || (0, Kt.guestsMayBuy)(), Vt = null === Ct ? !Jt : Ct.guest && !bt.isLoggedIn();
      return {
        purchaseUnderWay: dt,
        notice: qt,
        needsLogin: Vt,
        buyPack: function(dt, qt) {
          (0, rt.D)("new_player_deal.buy", (0, Rt.b)(dt.arm, tt, qt.pack.packageId)), null === Ct ? Qt(function(tt) {
            return {
              sku: tt.pack.packageId,
              tier: tt.tier,
              amount: tt.pack.gems,
              bonusPercent: 0,
              package: tt.package
            }
          }(qt), null, {
            followPending: !1
          }).then((tt => {
            Nt(tt, bt, qt)
          })) : Vt ? jt(qt.pack.packageId, null) : Yt((0, rt.c)(bt), qt)
        }
      }
    }
  },
  35441: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(2098),
      Dt = bt(1317);

    function Qt(tt) {
      const jt = Math.floor(tt / 3600),
        bt = Math.floor(tt % 3600 / 60),
        dt = Math.floor(tt % 60),
        qt = `${bt.toString().padStart(2,"0")}:${dt.toString().padStart(2,"0")}`;
      return jt > 0 ? `${jt}:${qt}` : qt
    }
    const Ct = (0, dt.memo)((function(tt) {
      let {
        className: jt
      } = tt;
      const {
        recording: bt,
        clipping: dt,
        seconds: qt
      } = (0, Wt.g)("replayRecorder");
      return bt || dt ? (0, Dt.jsxs)("div", {
        className: Kt()("RecordingIndicator", {
          RecordingIndicatorClipping: !bt
        }, jt),
        "data-camera-keeper": "",
        children: [(0, Dt.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Dt.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: bt ? "REC" : "CLIP"
        }), bt && (0, Dt.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Qt(qt)
        })]
      }) : null
    }))
  },
  35534: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1317);
    const Wt = 21,
      Dt = 2 * Math.PI * Wt;

    function Qt(tt) {
      let {
        tier: jt,
        state: bt,
        progress: dt,
        size: Qt = "large"
      } = tt;
      const Ct = qt()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Qt,
        SeasonPassTierNodeLarge: "large" === Qt,
        SeasonPassTierNodeReached: "reached" === bt,
        SeasonPassTierNodeEarning: "earning" === bt
      });
      if ("earning" !== bt || "large" === Qt) return (0, Kt.jsx)("span", {
        className: Ct,
        children: (0, Kt.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: jt
        })
      });
      const Jt = Math.max(0, Math.min(1, dt));
      return (0, Kt.jsxs)("span", {
        className: Ct,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Jt),
        children: [(0, Kt.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Kt.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Kt.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Wt
          }), (0, Kt.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Wt,
            strokeDasharray: `${Jt*Dt} ${Dt}`,
            transform: "rotate(-90 28 28)"
          }), (0, Kt.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Kt.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: jt
        })]
      })
    }
  },
  5668: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => ot
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(5374),
      Wt = bt(1204),
      Dt = bt(1434),
      Qt = bt(1545),
      Ct = bt(1590),
      Jt = bt(1461),
      Vt = bt(3534),
      pt = bt(1317);
    const It = {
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

    function Tt(tt) {
      let {
        platform: jt
      } = tt;
      const bt = "youtube" === jt;
      return (0, pt.jsxs)("span", {
        className: qt()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: bt
        }),
        children: [bt && (0, pt.jsx)(Vt.b, {
          variant: "white"
        }), !bt && (0, pt.jsx)(Dt.d, {
          name: It[jt].icon,
          kit: "brands"
        })]
      })
    }

    function nt(tt) {
      let {
        platform: jt,
        link: bt,
        editable: dt,
        userContext: qt,
        onLinksUpdated: Vt
      } = tt;
      const {
        t: nt
      } = (0, Wt.J)(), ot = It[jt];
      if (!bt && !dt) return null;

      function rt() {
        var tt;
        if (!qt || !Vt) return;
        Jt.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: ot.name
            }
          },
          prefixText: Kt.s[jt],
          placeholderText: "playBloxd",
          initialValue: null !== (tt = null === bt || void 0 === bt ? void 0 : bt.handle) && void 0 !== tt ? tt : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: bt ? "general:remove" : void 0
        }).getResult().then((async tt => {
          if ("notificationTornDown" !== tt && null !== tt) try {
            "submit" === tt.type ? await Ct.c.setSocialLink(qt, jt, tt.value) : await Ct.c.clearSocialLink(qt, jt), Vt()
          } catch (bt) {
            console.error("Failed to update social link", bt), Jt.NotificationProvider.showAlertPopup({
              title: bt.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (bt) {
        const tt = `@${bt.handle}`;
        return (0, pt.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: ot.color
          },
          href: bt.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, pt.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, pt.jsx)(Tt, {
              platform: jt
            }), (0, pt.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, pt.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: tt
              })
            })]
          }), dt && (0, pt.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Qt.V)({
              stopPropagation: !0
            }),
            onClick: tt => {
              tt.stopPropagation(), tt.preventDefault(), rt()
            },
            children: (0, pt.jsx)(Dt.d, {
              name: "pen-to-square"
            })
          }), !dt && (0, pt.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, pt.jsx)(Dt.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, pt.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: ot.color
        },
        ...(0, Qt.V)(),
        onClick: () => {
          rt()
        },
        children: [(0, pt.jsx)(Tt, {
          platform: jt
        }), (0, pt.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, pt.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: ot.name
          }), (0, pt.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: nt("homePage:profileSocialLinkAdd")
          })]
        }), (0, pt.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, pt.jsx)(Dt.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function ot(tt) {
      let {
        socialLinks: jt,
        editable: bt = !1,
        userContext: dt,
        onLinksUpdated: qt
      } = tt;
      if (!bt && 0 === jt.length) return null;
      const Wt = new Map(jt.map((tt => [tt.platform, tt]))),
        Dt = bt ? Kt.q : jt.map((tt => tt.platform));
      return (0, pt.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, pt.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Dt.map((tt => (0, pt.jsx)(nt, {
            platform: tt,
            link: Wt.get(tt),
            editable: bt,
            userContext: dt,
            onLinksUpdated: qt
          }, tt)))
        })
      })
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  35517: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(44),
      qt = bt(4690);

    function Kt() {
      const [tt, jt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        let tt = !0;
        return (0, qt.c)().then((() => {
          tt && jt(!0)
        })), () => {
          tt = !1
        }
      }), []), tt
    }
  },
  7541: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(44),
      qt = bt(27);

    function Kt(tt, jt) {
      var bt;
      const [Kt, Wt] = (0, dt.useState)(null !== (bt = qt.f.getItem(tt)) && void 0 !== bt ? bt : jt);
      return [Kt, jt => {
        qt.f.setItem(tt, jt), Wt(jt)
      }]
    }
  },
  35420: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => nt,
      h: () => Tt
    });
    bt(35424);
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(35412);

    function Dt(tt, jt) {
      return Math.max(1, Math.round(tt * jt))
    }

    function Qt(tt, jt) {
      const bt = jt * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        dt = function(tt, jt) {
          if (tt.lines) return Dt(tt.lineThickness, jt) % 2;
          if (tt.dot) return Dt(tt.dotSize, jt) % 2;
          return Ct(tt, jt) % 2
        }(tt, jt),
        qt = Jt(tt.lineThickness * bt, dt),
        Kt = Dt(tt.lineLength, bt),
        Wt = Math.round(tt.gap * bt),
        Qt = tt.outline > 0 ? Dt(tt.outline, bt) : 0,
        pt = [];
      if (tt.lines && (pt.push({
          x: qt + Wt,
          y: 0,
          w: Kt,
          h: qt,
          arm: "right"
        }), pt.push({
          x: -Wt - Kt,
          y: 0,
          w: Kt,
          h: qt,
          arm: "left"
        }), pt.push({
          x: 0,
          y: qt + Wt,
          w: qt,
          h: Kt,
          arm: "down"
        }), tt.tStyle || pt.push({
          x: 0,
          y: -Wt - Kt,
          w: qt,
          h: Kt,
          arm: "up"
        }), 0 === Wt && pt.push({
          x: 0,
          y: 0,
          w: qt,
          h: qt
        })), tt.dot) {
        const jt = Jt(tt.dotSize * bt, dt),
          Kt = tt.lines && 0 === Wt && tt.dotSize > tt.lineThickness ? Math.max(jt, qt + 2) : jt,
          Dt = (qt - Kt) / 2;
        pt.push({
          x: Dt,
          y: Dt,
          w: Kt,
          h: Kt
        })
      }
      const It = pt.map((tt => ({
        ...tt,
        x: tt.x - Qt,
        y: tt.y - Qt,
        w: tt.w + 2 * Qt,
        h: tt.h + 2 * Qt
      })));
      let Tt = null,
        nt = null;
      if (tt.circle) {
        const jt = Dt(tt.circleThickness, bt),
          Kt = function(tt, jt) {
            return tt + (tt % 2 === jt ? 0 : 1)
          }(Ct(tt, bt), dt),
          Wt = (qt - Kt) / 2;
        Tt = Vt(Wt, Kt, jt), Qt > 0 && (nt = Vt(Wt - Qt, Kt + 2 * Qt, jt + 2 * Qt))
      }
      return {
        cell: qt,
        fills: pt,
        outlines: Qt > 0 ? It : [],
        ring: Tt,
        ringOutline: nt
      }
    }

    function Ct(tt, jt) {
      return Math.round(tt.circleRadius * jt * 2 + Dt(tt.circleThickness, jt))
    }

    function Jt(tt, jt) {
      return Math.max(2 - jt, 2 * Math.round((tt - jt) / 2) + jt)
    }

    function Vt(tt, jt, bt) {
      const dt = 2 * bt >= jt - 1;
      return {
        x: tt,
        y: tt,
        size: jt,
        border: Math.min(bt, Math.floor(jt / 2)),
        filled: dt
      }
    }
    var pt = bt(1317);
    const It = 1.4;

    function Tt(tt, jt) {
      return tt && jt ? `scale(${It})` : "scale(1)"
    }

    function nt(tt) {
      return "classic" === tt.settings.style ? (0, pt.jsx)(it, {
        ...tt
      }) : (0, pt.jsx)(vt, {
        ...tt
      })
    }
    const ot = .125;

    function rt(tt, jt) {
      const bt = {};
      if (tt.color !== Wt.h.color && (bt.color = (0, Wt.o)(tt.color)), tt.opacity !== Wt.h.opacity && (bt.opacity = tt.opacity / 100), tt.outline !== Wt.h.outline || tt.outlineColor !== Wt.h.outlineColor) {
        const jt = tt.outline,
          dt = (0, Wt.o)(tt.outlineColor);
        bt.textShadow = jt > 0 ? `-${jt}px 0 ${dt}, 0 ${jt}px ${dt}, ${jt}px 0 ${dt}, 0 -${jt}px ${dt}` : "none"
      }
      if (tt.size !== Wt.h.size) {
        const dt = tt.size / 100;
        bt.fontSize = jt ? `calc(max(1.3rem, 18px) * ${dt})` : `calc(1.3rem * ${dt})`, bt.marginTop = `-${ot}em`, bt.transformOrigin = `50% calc(50% + ${ot}em)`
      }
      return bt
    }

    function it(tt) {
      let {
        settings: jt,
        touch: bt,
        inPreview: dt,
        inEditor: Kt,
        pressed: Wt = !1,
        pressRef: Dt
      } = tt;
      return (0, pt.jsx)("div", {
        className: qt()("Crosshair", {
          Touch: bt,
          CrosshairInPreview: dt,
          CrosshairInEditor: Kt || dt
        }),
        ref: Dt,
        style: {
          transform: Tt(Wt, jt.growOnClick),
          ...rt(jt, bt)
        },
        children: "+"
      })
    }

    function Rt(tt, jt) {
      return tt / jt + "px"
    }

    function zt(tt, jt, bt, dt) {
      return {
        ...Yt(tt, jt, bt),
        width: Rt(tt.w, bt),
        height: Rt(tt.h, bt),
        background: dt
      }
    }

    function lt(tt, jt, bt) {
      return {
        left: Rt(tt.x, jt),
        top: Rt(tt.y, jt),
        width: Rt(tt.size, jt),
        height: Rt(tt.size, jt),
        borderWidth: Rt(tt.border, jt),
        borderColor: bt,
        background: tt.filled ? bt : void 0
      }
    }
    const Bt = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Yt(tt, jt, bt) {
      const [dt, qt] = tt.arm ? Bt[tt.arm] : [0, 0], Kt = Math.round(jt * bt);
      return {
        left: Rt(tt.x + dt * Kt, bt),
        top: Rt(tt.y + qt * Kt, bt)
      }
    }

    function Nt(tt) {
      return tt.arm ? {
        "data-arm": tt.arm,
        "data-x": tt.x,
        "data-y": tt.y
      } : {}
    }

    function vt(tt) {
      let {
        settings: jt,
        inPreview: bt,
        inEditor: dt,
        pressed: Dt = !1,
        spread: Ct,
        spreadRef: Jt
      } = tt;
      const Vt = (0, Kt.useRef)(null),
        {
          box: Tt,
          dpr: nt
        } = function(tt) {
          const [jt, bt] = (0, Kt.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Kt.useLayoutEffect)((() => {
            const jt = tt.current;
            if (!jt) return;
            const dt = () => {
              const tt = jt.getBoundingClientRect(),
                dt = window.devicePixelRatio || 1;
              bt((jt => jt.dpr === dt && jt.box.left === tt.left && jt.box.top === tt.top && jt.box.width === tt.width && jt.box.height === tt.height ? jt : {
                box: {
                  left: tt.left,
                  top: tt.top,
                  width: tt.width,
                  height: tt.height
                },
                dpr: dt
              }))
            };
            dt();
            const qt = new ResizeObserver(dt);
            return qt.observe(jt), window.addEventListener("resize", dt), window.addEventListener("scroll", dt, !0), () => {
              qt.disconnect(), window.removeEventListener("resize", dt), window.removeEventListener("scroll", dt, !0)
            }
          }), [tt]), jt
        }(Vt),
        ot = (0, Kt.useRef)(nt);
      ot.current = nt;
      const rt = Qt(jt, nt, Dt && jt.growOnClick ? It : 1),
        it = function(tt, jt, bt) {
          const dt = Math.round((tt.left + tt.width / 2) * bt - jt / 2),
            qt = Math.round((tt.top + tt.height / 2) * bt - jt / 2);
          return {
            x: dt / bt - tt.left,
            y: qt / bt - tt.top
          }
        }(Tt, rt.cell, nt),
        Rt = (0, Wt.o)(jt.color),
        Bt = (0, Wt.o)(jt.outlineColor),
        vt = (0, Kt.useRef)(0);
      (0, Kt.useLayoutEffect)((() => {
        if (Jt) return Jt.current = tt => {
          var jt;
          vt.current = tt, null === (jt = Vt.current) || void 0 === jt || jt.querySelectorAll("[data-arm]").forEach((jt => {
            Object.assign(jt.style, Yt(function(tt) {
              return {
                x: Number(tt.dataset.x),
                y: Number(tt.dataset.y),
                arm: tt.dataset.arm
              }
            }(jt), tt, ot.current))
          }))
        }, () => {
          Jt.current = null
        }
      }), [Jt]);
      const Ot = null !== Ct && void 0 !== Ct ? Ct : vt.current;
      return (0, pt.jsx)("div", {
        ref: Vt,
        className: qt()("CrosshairShapes", {
          CrosshairInPreview: bt,
          CrosshairInEditor: dt || bt,
          CrosshairSpreads: void 0 !== Jt
        }),
        children: (0, pt.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: it.x,
            top: it.y,
            opacity: jt.opacity / 100
          },
          children: (0, pt.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [rt.ringOutline && (0, pt.jsx)("div", {
              className: "CrosshairRing",
              style: lt(rt.ringOutline, nt, Bt)
            }), rt.outlines.map(((tt, jt) => (0, pt.jsx)("div", {
              className: "CrosshairPart",
              ...Nt(tt),
              style: zt(tt, Ot, nt, Bt)
            }, `o${jt}`))), rt.ring && (0, pt.jsx)("div", {
              className: "CrosshairRing",
              style: lt(rt.ring, nt, Rt)
            }), rt.fills.map(((tt, jt) => (0, pt.jsx)("div", {
              className: "CrosshairPart",
              ...Nt(tt),
              style: zt(tt, Ot, nt, Rt)
            }, `f${jt}`)))]
          })
        })
      })
    }
  },
  35426: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt,
      f: () => ot,
      h: () => nt
    });
    var dt = bt(35412);
    const qt = "XH1-",
      Kt = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Wt = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Dt = ["color", "outlineColor"],
      Qt = 1 + 3 * Dt.length + Wt.length + 1,
      Ct = Math.ceil(8 * Qt / Math.log2(62)),
      Jt = qt.length + Ct;

    function Vt(tt) {
      let jt = 90;
      for (const bt of tt) jt = 31 * jt + bt & 255;
      return jt
    }
    const pt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      It = BigInt(pt.length);

    function Tt(tt, jt) {
      let bt = 0n;
      for (const qt of tt) {
        const tt = pt.indexOf(qt);
        if (tt < 0) return null;
        bt = bt * It + BigInt(tt)
      }
      if (bt >> BigInt(8 * jt) !== 0n) return null;
      const dt = [];
      for (let qt = 0; qt < jt; qt++) dt.unshift(Number(0xffn & bt)), bt >>= 8n;
      return dt
    }

    function nt(tt) {
      let jt = "shapes" === tt.style ? 1 : 0;
      Kt.forEach(((bt, dt) => {
        tt[bt] && (jt |= 1 << dt + 1)
      }));
      const bt = [jt];
      for (const qt of Dt) {
        const jt = (0, dt.k)(qt, tt[qt]);
        bt.push(jt >> 16 & 255, jt >> 8 & 255, 255 & jt)
      }
      for (const qt of Wt) {
        const {
          min: jt,
          step: Kt
        } = dt.d[qt];
        bt.push(Math.round(((0, dt.k)(qt, tt[qt]) - jt) / Kt))
      }
      return bt.push(Vt(bt)), qt + function(tt, jt) {
        let bt = 0n;
        for (const qt of tt) bt = bt << 8n | BigInt(qt);
        let dt = "";
        for (let qt = 0; qt < jt; qt++) dt = pt[Number(bt % It)] + dt, bt /= It;
        return dt
      }(bt, Ct)
    }

    function ot(tt) {
      for (const jt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Ct}})`, "gi"))) {
        const tt = rt(Tt(jt[1], Qt));
        if (tt) return tt
      }
      return null
    }

    function rt(tt) {
      if (!tt || tt.length !== Qt || Vt(tt.slice(0, -1)) !== tt[tt.length - 1]) return null;
      const jt = tt[0],
        bt = {
          ...dt.h,
          style: 1 & jt ? "shapes" : "classic"
        };
      Kt.forEach(((tt, dt) => {
        bt[tt] = 0 !== (jt & 1 << dt + 1)
      }));
      let qt = 1;
      for (const dt of Dt) bt[dt] = tt[qt] << 16 | tt[qt + 1] << 8 | tt[qt + 2], qt += 3;
      for (const Kt of Wt) {
        const {
          min: jt,
          step: Wt
        } = dt.d[Kt];
        bt[Kt] = (0, dt.k)(Kt, jt + tt[qt] * Wt), qt++
      }
      return bt
    }
  },
  35412: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      h: () => qt,
      k: () => Kt,
      o: () => Ct,
      s: () => Qt,
      t: () => Jt,
      x: () => Dt,
      z: () => Wt
    });
    const dt = {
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
      qt = Object.freeze({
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

    function Kt(tt, jt) {
      var bt;
      const {
        min: Kt,
        max: Wt,
        step: Dt
      } = dt[tt];
      if (!Number.isFinite(jt)) return qt[tt];
      const Qt = (null !== (bt = String(Dt).split(".")[1]) && void 0 !== bt ? bt : "").length,
        Ct = Number((Math.round(jt / Dt) * Dt).toFixed(Qt));
      return Math.min(Wt, Math.max(Kt, Ct))
    }

    function Wt(tt, jt, bt) {
      const dt = "number" === typeof bt ? Kt(jt, bt) : bt;
      return {
        ...tt,
        [jt]: dt
      }
    }

    function Dt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(qt).every((dt => bt.includes(dt) || tt[dt] === jt[dt]))
    }

    function Qt(tt) {
      return Dt(tt, qt)
    }

    function Ct(tt) {
      return `#${tt.toString(16).padStart(6,"0")}`
    }

    function Jt(tt) {
      const jt = /^#?([0-9a-f]{6})$/i.exec(tt.trim());
      return jt ? parseInt(jt[1], 16) : null
    }
  },
  35434: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Vt,
      e: () => pt
    });
    var dt = bt(44),
      qt = bt(27),
      Kt = bt(35426),
      Wt = bt(35412);
    const Dt = "crosshairCode";
    let Qt = null;
    const Ct = new Set;

    function Jt() {
      if (null === Qt) {
        var tt;
        const jt = qt.f.getItem(Dt);
        Qt = null !== (tt = "string" === typeof jt ? (0, Kt.f)(jt) : null) && void 0 !== tt ? tt : Wt.h
      }
      return Qt
    }

    function Vt(tt) {
      Qt = tt, (0, Wt.s)(tt) ? qt.f.removeItem(Dt) : qt.f.setItem(Dt, (0, Kt.h)(tt));
      for (const jt of Ct) jt()
    }

    function pt() {
      const [tt, jt] = (0, dt.useState)(Jt);
      return (0, dt.useEffect)((() => {
        const tt = () => {
          jt(Jt())
        };
        return tt(), bt = tt, Ct.add(bt), () => {
          Ct.delete(bt)
        };
        var bt
      }), []), tt
    }
  },
  35476: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Wt,
      k: () => Kt
    });
    var dt = bt(44);
    const qt = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(tt) {
        var jt;
        return null !== (jt = this.inFlight.get(tt)) && void 0 !== jt ? jt : 0
      }
      setInFlight(tt, jt) {
        this.getInFlight(tt) !== jt && (this.inFlight.set(tt, jt), this.notify())
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      getLanding(tt) {
        var jt, bt;
        return null !== (jt = null === (bt = this.landings.get(tt)) || void 0 === bt ? void 0 : bt.at(-1)) && void 0 !== jt ? jt : null
      }
      hasLanding(tt, jt) {
        var bt, dt;
        return null !== (bt = null === (dt = this.landings.get(tt)) || void 0 === dt ? void 0 : dt.includes(jt)) && void 0 !== bt && bt
      }
      addLanding(tt, jt) {
        var bt;
        const dt = null !== (bt = this.landings.get(tt)) && void 0 !== bt ? bt : [];
        return this.landings.set(tt, [...dt, jt]), this.notify(), () => {
          this.landings.set(tt, this.landings.get(tt).filter((tt => tt !== jt))), this.notify()
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    };

    function Kt(tt, jt) {
      const [bt, Kt] = (0, dt.useState)((() => qt.getInFlight(tt)));
      return (0, dt.useLayoutEffect)((() => {
        const jt = () => {
          Kt(qt.getInFlight(tt))
        };
        return jt(), qt.subscribe(jt)
      }), [tt]), Math.max(0, jt - bt)
    }

    function Wt(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, dt.useLayoutEffect)((() => {
        if (bt) return qt.addLanding(tt, jt.current)
      }), [tt, jt, bt])
    }
  },
  35364: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      g: () => dt
    });
    const dt = "image/jpeg",
      qt = "jpg"
  },
  35366: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt,
      d: () => Ct,
      g: () => Jt
    });
    var dt = bt(1819),
      qt = bt(4431),
      Kt = bt(75),
      Wt = bt(1893),
      Dt = bt(35364);

    function Qt() {
      return !(0, Kt.isMobileApp)() || dt.c.supports("photos")
    }
    async function Ct(tt) {
      var jt, bt;
      if ((0, Kt.isMobileApp)()) {
        const {
          saved: jt
        } = await dt.c.request("photos.save", {
          data: await (0, qt.d)(tt),
          mimeType: Dt.g
        });
        return jt ? "saved" : "denied"
      }
      return (0, Kt.isIOS)() && null !== (jt = (bt = navigator).canShare) && void 0 !== jt && jt.call(bt, {
        files: [tt]
      }) ? Jt(tt) : ((0, Wt.e)(tt, tt.name), "saved")
    }
    async function Jt(tt) {
      try {
        return await navigator.share({
          files: [tt]
        }), "shared"
      } catch (jt) {
        if (jt instanceof DOMException && "AbortError" === jt.name) return "Gt";
        if (jt instanceof DOMException && "NotAllowedError" === jt.name) return "needsTap";
        throw jt
      }
    }
  },
  35348: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Tt,
      e: () => nt,
      h: () => ot,
      k: () => rt
    });
    var dt = bt(16),
      qt = bt(35321),
      Kt = bt(1745),
      Wt = bt(35355);
    const Dt = 64,
      Qt = 8;
    async function Ct(tt) {
      try {
        const jt = await createImageBitmap(tt, {
          resizeWidth: Dt,
          resizeHeight: Dt,
          resizeQuality: "high"
        });
        try {
          const tt = document.createElement("canvas");
          tt.width = Dt, tt.height = Dt;
          const bt = tt.getContext("2d", {
            willReadFrequently: !0
          });
          return bt.drawImage(jt, 0, 0, Dt, Dt),
            function(tt) {
              for (let jt = 0; jt < tt.length; jt += 4)
                if (tt[jt] > Qt || tt[jt + 1] > Qt || tt[jt + 2] > Qt) return !1;
              return !0
            }(bt.getImageData(0, 0, Dt, Dt).data)
        } finally {
          jt.close()
        }
      } catch (jt) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", jt), !1
      }
    }
    var Jt = bt(35364);
    const Vt = 8294400,
      pt = .92,
      It = 3;
    class Tt extends Error {
      constructor(tt) {
        super(`The photo came out blank ${tt} times`), this.name = "BlankPhotoError"
      }
    }

    function nt() {
      (0, Kt.i)(), dt.e.set({
        screenshotMode: !0
      })
    }

    function ot() {
      dt.e.set({
        screenshotMode: !1
      })
    }
    async function rt() {
      const tt = performance.now(),
        jt = await async function(tt, jt) {
          let bt = 0;
          for (; bt < It;) {
            let qt;
            try {
              qt = await tt()
            } catch (dt) {
              if (0 === bt) throw dt;
              return {
                outcome: "failed",
                error: dt,
                blanks: bt
              }
            }
            if (!await jt(qt)) return {
              outcome: "saved",
              blob: qt,
              blanks: bt
            };
            bt++
          }
          return {
            outcome: "refused",
            blanks: bt
          }
        }((async () => {
          const {
            width: tt,
            height: jt,
            scale: bt
          } = function(tt, jt, bt) {
            const dt = Math.max(1, tt),
              qt = Math.max(1, jt),
              Kt = Math.min(Math.max(1, bt), Math.sqrt(Vt / (dt * qt)));
            return {
              width: Math.round(dt * Kt),
              height: Math.round(qt * Kt),
              scale: Kt
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await qt.devTools.capturePhoto(tt, jt, {
            scale: bt,
            type: Jt.g,
            quality: pt
          })).blob
        }), Ct);
      if (jt.blanks > 0) {
        const dt = (0, Wt.c)();
        bt.e(310).then((() => bt(42891))).then((bt => {
          let {
            reportBlankPhoto: qt
          } = bt;
          qt(jt.blanks, jt.outcome, tt, dt)
        })).catch((tt => {
          console.warn("Screenshot mode: couldn't report a blank photo", tt)
        }))
      }
      switch (jt.outcome) {
        case "saved":
          return new File([jt.blob], function(tt) {
            const jt = tt => String(tt).padStart(2, "0"),
              bt = `${tt.getFullYear()}${jt(tt.getMonth()+1)}${jt(tt.getDate())}`,
              dt = `${jt(tt.getHours())}${jt(tt.getMinutes())}${jt(tt.getSeconds())}`;
            return `bloxd-${bt}-${dt}.${Jt.c}`
          }(new Date), {
            type: Jt.g
          });
        case "refused":
          throw new Tt(jt.blanks);
        case "failed":
          throw jt.error
      }
    }
  },
  35406: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      e: () => qt
    });
    var dt = bt(16);

    function qt(tt, jt) {
      return tt && !jt
    }

    function Kt() {
      return qt(dt.e.get("isTouchScreen"), dt.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  5504: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      e: () => Kt,
      f: () => qt
    });
    let dt = null;

    function qt(tt) {
      dt = tt
    }

    function Kt() {
      return dt
    }

    function Wt(tt) {
      return "bloxd" === tt.site && !tt.isMobileApp && !tt.isTouchScreen
    }
  },
  35330: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = new Set(["chunkBorders"])
  },
  35321: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ALL_DEV_TOOLS: () => Wt,
      coreDevTools: () => Ct,
      devTools: () => Qt
    });
    var dt = bt(670),
      qt = bt(1340),
      Kt = bt(35330);
    const Wt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
    async function Dt() {
      const {
        noaDevTools: tt
      } = await bt.e(270).then((() => bt(42889)));
      return tt
    }
    const Qt = new class {
        constructor() {
          this.loadHost = Dt, this.tools = Wt
        }
        setHost(tt) {
          this.tools = null === tt ? Wt : tt.tools, this.loadHost = null === tt ? Dt : async () => tt
        }
        supports(tt) {
          return this.tools.has(tt)
        }
        async downloadScene(tt, jt) {
          const bt = await this.loadHost();
          await bt.downloadScene(tt, jt)
        }
        async setAmbientLightIntensity(tt) {
          const jt = await this.loadHost();
          await jt.setAmbientLightIntensity(tt)
        }
        async capturePhoto(tt, jt, bt) {
          return (await this.loadHost()).capturePhoto(tt, jt, bt)
        }
        async snapshotNextFrame() {
          return (await this.loadHost()).snapshotNextFrame()
        }
      },
      Ct = {
        tools: Kt.d,
        downloadScene: async () => {
          throw new Error("This client can't download the scene")
        },
        setAmbientLightIntensity: async () => {
          throw new Error("This client can't set the ambient light")
        },
        capturePhoto: async () => {
          throw new Error("No game is drawing yet")
        },
        snapshotNextFrame: async () => {
          throw new Error("No game is drawing yet")
        }
      };
    dt.C && Qt.setHost(Ct), (0, qt.D)((() => {
      Qt.setHost(Ct)
    }))
  },
  35510: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => qt,
      g: () => Vt
    });
    var dt = bt(1653);

    function qt(tt) {
      var jt;
      return {
        ...Dt.store,
        yaw: Dt.store.yaw + (null !== (jt = dt.c[tt].previewYaw) && void 0 !== jt ? jt : 0)
      }
    }
    const Kt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Wt = {
        ...Kt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Dt = {
        player: Kt,
        store: Wt,
        showcase: {
          ...Wt,
          target: [0, 1.9, 0]
        }
      };

    function Qt(tt, jt) {
      tt instanceof Promise ? tt.then(jt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : jt(tt)
    }
    class Ct {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var jt;
        this.view = tt, null === (jt = this.opened) || void 0 === jt || jt.show(tt)
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Jt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, jt;
        return null !== (tt = null === (jt = this.opened) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, jt) {
        var bt;
        null === (bt = this.opened) || void 0 === bt || bt.setCosmetic(tt, jt)
      }
      setNametag(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setNametag(tt)
      }
      playEmote(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.playEmote(tt)
      }
      setOrbit(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var jt;
        await this.ready, await (null === (jt = this.opened) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Vt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ct(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ct(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ct(this.current().openMobLineup(tt))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, jt) {
        return new Jt(this.current().openCharacter(tt, jt))
      }
    }
  },
  35503: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt.b,
      c: () => dt.e,
      g: () => dt.g
    });
    var dt = bt(35510);
    class qt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class Kt {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(311)]).then((() => bt(42909))))), this.characterScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(177), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(225), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(280), bt.e(184)]).then((() => bt(43012)))))
      }
      openMob(tt) {
        return this.mobScene.run((jt => jt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((jt => jt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((jt => jt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, jt) {
        return this.characterScene.run((bt => bt.openCharacterPreview(tt, jt)))
      }
    }
    dt.g.setDefaultHost((() => new Kt))
  },
  7629: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(27);
    const qt = "shaderPack";
    async function Kt() {
      var tt;
      let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await dt.e.getItem(qt, jt)) && void 0 !== tt ? tt : null
    }
  },
  35372: (tt, jt, bt) => {
    function dt(tt, jt) {
      return tt && !jt
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  35396: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(1344);

    function qt() {
      var tt, jt;
      return null !== (tt = null === (jt = screen.orientation) || void 0 === jt ? void 0 : jt.type) && void 0 !== tt ? tt : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Kt = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && qt() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = qt(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, dt.zT)(new Error("Game view size held for 60 s"))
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
        let jt = !1;
        return () => {
          if (jt && this.isHeld()) return null;
          const bt = tt();
          return jt ||= null !== bt, bt
        }
      }
      onRelease(tt) {
        return this.resizers.add(tt), () => {
          this.resizers.delete(tt)
        }
      }
    }
  },
  35333: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => it,
      e: () => Ct,
      h: () => nt,
      j: () => Tt
    });
    var dt = bt(142),
      qt = bt(1295),
      Kt = bt(1215),
      Wt = bt(1145),
      Dt = bt(1873);
    const Qt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Ct(tt) {
      return Qt[tt]
    }

    function Jt(tt) {
      return (0, Dt.c)(tt) ? "outdated" : tt instanceof dt.e ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function Vt(tt, jt, bt) {
      return (0, Wt.postJsonWithMetricsCookiesAndJsonResponse)(`${Kt.clientSideServerUrls.indexUrl}${jt}`, bt, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", jt, tt), {
        outcome: "failed",
        failure: Jt(tt)
      })))
    }

    function pt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function It(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function Tt(tt) {
      const jt = await Vt(tt, "/index/name/random", {});
      return pt(jt) ? jt : "err" in jt ? It(jt.err) : (tt.setPlayerName(jt.name), {
        outcome: "changed",
        name: jt.name
      })
    }
    async function nt(tt, jt) {
      const bt = await Vt(tt, "/index/name/update", {
        name: jt
      });
      return pt(bt) ? bt : "err" in bt ? It(bt.err) : bt.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(jt), {
        outcome: "changed",
        name: jt
      })
    }

    function ot(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dt = 1 === jt ? 1 : 10 ** (jt - 1),
        Kt = String(dt + Math.floor(bt() * (10 ** jt - dt)));
      return `${tt.slice(0,qt.f-jt)}${Kt}`
    }
    const rt = [1, 2, 3, 4];
    async function it(tt, jt) {
      const bt = await nt(tt, jt);
      if ("taken" !== bt.outcome) return bt;
      for (const dt of rt) {
        const bt = ot(jt, dt),
          qt = await nt(tt, bt);
        if ("taken" !== qt.outcome) return qt
      }
      return {
        outcome: "taken"
      }
    }
  },
  35355: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => qt
    });
    let dt = null;

    function qt() {
      dt = performance.now()
    }

    function Kt() {
      return dt
    }
  },
  35377: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      e: () => Qt
    });
    var dt = bt(16);
    const qt = 24,
      Kt = "farNametags",
      Wt = 1e5;

    function Dt() {
      var tt;
      return null === (tt = dt.e.get("showDistantNametags")) || void 0 === tt || tt
    }

    function Qt() {
      var tt;
      return null !== (tt = function() {
        const tt = new URLSearchParams(window.location.search).get(Kt),
          jt = null === tt || "" === tt ? NaN : Number(tt);
        return Number.isFinite(jt) && jt >= 0 ? Math.min(jt, Wt) : null
      }()) && void 0 !== tt ? tt : Dt() ? 0 : qt
    }
  },
  35488: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => Jt
    });
    const dt = .01,
      qt = .08,
      Kt = .01,
      Wt = 5,
      Dt = 100,
      Qt = 40,
      Ct = 800;

    function Jt(tt) {
      const {
        canvas: jt
      } = tt;
      let bt = null;
      const Jt = tt => {
          var dt;
          bt = {
            pointer: tt.pointerId,
            x: tt.clientX,
            y: tt.clientY
          }, null === (dt = jt.setPointerCapture) || void 0 === dt || dt.call(jt, tt.pointerId)
        },
        Vt = jt => {
          var qt;
          const Wt = tt.orbit;
          if ((null === (qt = bt) || void 0 === qt ? void 0 : qt.pointer) !== jt.pointerId || null === Wt) return;
          const Dt = jt.clientX - bt.x,
            Qt = jt.clientY - bt.y;
          bt = {
            ...bt,
            x: jt.clientX,
            y: jt.clientY
          }, tt.setOrbit({
            alpha: Wt.alpha - Dt * dt,
            beta: Math.min(Math.PI - Kt, Math.max(Kt, Wt.beta - Qt * dt)),
            radius: Wt.radius
          })
        },
        pt = tt => {
          var jt;
          (null === (jt = bt) || void 0 === jt ? void 0 : jt.pointer) === tt.pointerId && (bt = null)
        },
        It = jt => {
          const bt = tt.orbit;
          if (null === bt) return;
          jt.preventDefault();
          const dt = jt.deltaY * (jt.deltaMode === WheelEvent.DOM_DELTA_LINE ? Qt : jt.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Ct : 1),
            Kt = Math.min(Dt, Math.max(Wt, bt.radius + dt * qt));
          tt.setOrbit({
            ...bt,
            radius: Kt
          })
        };
      return jt.style.touchAction = "none", jt.addEventListener("pointerdown", Jt), jt.addEventListener("pointermove", Vt), jt.addEventListener("pointerup", pt), jt.addEventListener("pointercancel", pt), jt.addEventListener("wheel", It, {
        passive: !1
      }), () => {
        jt.removeEventListener("pointerdown", Jt), jt.removeEventListener("pointermove", Vt), jt.removeEventListener("pointerup", pt), jt.removeEventListener("pointercancel", pt), jt.removeEventListener("wheel", It)
      }
    }
  },
  35399: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      f: () => Vt,
      j: () => Jt
    });
    var dt = bt(261),
      qt = bt(75),
      Kt = bt(108),
      Wt = bt(106),
      Dt = bt(665);
    const Qt = new Set(["mali_bifrost"]);

    function Ct() {
      if (Dt.e) return;
      const tt = (0, qt.pageOperatingSystem)();
      if ("android" !== tt && "windows" !== tt || (0, Dt.d)("webgl_default")) return;
      if ("windows" === tt) return tt => "qualcomm" === (0, qt.normaliseGpuVendor)((0, Wt.e)(tt).vendor);
      const jt = (0, Kt.l)(),
        bt = null === jt ? (0, dt.r)() : (0, dt.f)(jt.vendor, jt.renderer);
      return null !== bt && Qt.has(bt) ? tt => (0, dt.l)((0, Wt.e)(tt).vendor, bt) : void 0
    }

    function Jt(tt, jt) {
      return tt ? () => !0 : jt()
    }
    async function Vt(tt) {
      try {
        const jt = Jt(tt, Ct),
          bt = navigator.gpu;
        if (void 0 === jt || void 0 === bt) return !1;
        const dt = await (0, Wt.p)(bt, {
          seed: !1,
          compatibility: jt
        });
        return "string" !== typeof dt && dt.compatibility && !(0, Wt.j)(dt.adapter)
      } catch (jt) {
        return console.error("WebGPU compatibility-mode adapter request failed.", jt), !1
      }
    }
  },
  35485: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      g: () => Wt
    });
    const dt = [{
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

    function qt(tt) {
      let jt, bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const jt = tt < 0 ? "-" : "",
            bt = Math.abs(tt);
          return bt >= 10 ? `${jt}${bt.toFixed(1).replace(/\.0$/,"")}` : `${jt}${bt.toFixed(2).replace(/\.?0+$/,"")}`
        }
        jt = BigInt(Math.floor(tt))
      } else jt = tt;
      const qt = jt < 0n ? -jt : jt,
        Kt = jt < 0n ? "-" : "",
        Wt = qt.toString();
      if (Wt.length <= bt) return `${Kt}${Wt}`;
      const Dt = 3 * Math.floor((Wt.length - 1) / 3);
      if (Dt < 3) return `${Kt}${Wt}`;
      if (Dt > 3 * dt.length) {
        const tt = Wt[0],
          jt = Wt.slice(1, 3).replace(/0+$/, "");
        return `${Kt}${jt?`${tt}.${jt}`:tt}e${Wt.length-1}`
      }
      const {
        threshold: Qt,
        suffix: Ct
      } = dt[dt.length - Dt / 3], Jt = qt / Qt, Vt = Number(1000n * (qt % Qt) / Qt), pt = Number(Jt) + Vt / 1e3;
      let It;
      return It = pt >= 100 ? Math.floor(pt).toString() : pt >= 10 ? pt.toFixed(1).replace(/\.0$/, "") : pt.toFixed(2).replace(/\.?0+$/, ""), `${Kt}${It}${Ct}`
    }
    const Kt = dt.map((tt => {
      let {
        threshold: jt,
        suffix: bt
      } = tt;
      return {
        threshold: Number(jt),
        suffix: bt
      }
    })).filter((tt => {
      let {
        threshold: jt
      } = tt;
      return Number.isFinite(jt)
    }));

    function Wt(tt) {
      const jt = Math.abs(tt),
        bt = tt < 0 ? "-" : "";
      for (const {
          threshold: dt,
          suffix: qt
        }
        of Kt)
        if (jt >= dt) {
          const tt = jt / dt;
          if (tt >= 1e3) return `${bt}${jt.toExponential(2).replace("e+","e")}`;
          let Kt;
          return Kt = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${bt}${Kt}${qt}`
        } return `${bt}${jt}`
    }
  },
  35462: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      e: () => pt,
      f: () => Vt,
      g: () => Wt,
      i: () => Ct,
      l: () => Qt
    });
    var dt = bt(348);
    const qt = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Kt = {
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

    function Wt(tt) {
      var jt;
      return null !== (jt = Kt[tt]) && void 0 !== jt ? jt : {
        translationKey: ""
      }
    }
    const Dt = {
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

    function Qt(tt) {
      return qt.includes(tt)
    }

    function Ct(tt) {
      var jt;
      return !0 === (null === tt || void 0 === tt || null === (jt = tt.customAttributes) || void 0 === jt ? void 0 : jt.cannotEnchant)
    }

    function Jt(tt, jt) {
      const {
        max: bt
      } = Dt[tt].at(-1);
      return jt <= bt
    }

    function Vt(tt) {
      const jt = Math.sin(tt / 80),
        bt = tt => {
          if (tt <= 0) return 0;
          if (tt > 1) return 1;
          let jt = 0;
          const bt = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let dt = 0; dt < bt.length; dt++) {
            jt += (dt % 2 === 0 ? 1 : -1) * bt[dt] * Math.pow(tt, 2 + dt) / (2 + dt)
          }
          return 72 * jt
        },
        dt = .3 - .78 * jt,
        qt = .5 - .78 * jt,
        Kt = .6 - .7 * jt,
        Wt = .8 - .6 * jt;
      let Dt = bt(dt),
        Qt = bt(qt) - Dt,
        Ct = bt(Kt) - Qt - Dt,
        Jt = bt(Wt) - Ct - Qt - Dt;
      dt < .041 && (Qt /= 1 - Dt, Ct /= 1 - Dt, Jt /= 1 - Dt, Dt = 0), qt < .041 && (Dt /= 1 - Qt, Ct /= 1 - Qt, Jt /= 1 - Qt, Qt = 0), Kt < .041 && (Dt /= 1 - Ct, Qt /= 1 - Ct, Jt /= 1 - Ct, Ct = 0), Wt < .041 && (Dt /= 1 - Jt, Qt /= 1 - Jt, Ct /= 1 - Jt, Jt = 0);
      return {
        commonProb: Dt,
        uncommonProb: Qt,
        rareProb: Ct,
        epicProb: Jt,
        legendaryProb: 1 - (Jt + Ct + Qt + Dt)
      }
    }

    function pt(tt, jt) {
      const {
        min: bt,
        max: qt
      } = Dt[tt][jt], Kt = dt.e.sampleUniformIntDistribution(bt, qt, "includeMax");
      return {
        ...Vt(Kt),
        level: Kt
      }
    }
  },
  35424: () => {},
  35524: () => {},
  13903: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC"
  },
  15089: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
  },
  16556: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5ErkJggg=="
  },
  17044: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);