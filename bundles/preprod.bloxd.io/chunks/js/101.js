export const id = 101;
export const ids = [101, 253];
export const modules = {
  36640: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      EverythingMenu: () => GX
    });
    var Yb = Qb(73),
      Vb = Qb(90),
      Hb = Qb(1385),
      Sb = Qb.n(Hb),
      rb = Qb(1729),
      fb = Qb(1477),
      mb = Qb(2604),
      Ab = Qb(1811),
      Fb = Qb(1395),
      wb = Qb(1569);

    function Xb(bb) {
      return !!bb.iconElement || !!bb.faIcon
    }

    function Gb(bb) {
      let {
        items: Lb,
        link: Qb,
        onClick: Yb,
        selectedItemId: Vb,
        className: Hb,
        padStartsOnTab: Gb = !0
      } = bb;
      const {
        t: Tb
      } = (0, fb.F)(), kb = (0, Fb.k)(), ib = [];
      for (const Sb of Lb) {
        var ab;
        const bb = ib[ib.length - 1];
        var lb;
        if (bb && bb.title === (null !== (ab = Sb.section) && void 0 !== ab ? ab : null)) bb.items.push(Sb);
        else ib.push({
          title: null !== (lb = Sb.section) && void 0 !== lb ? lb : null,
          items: [Sb]
        })
      }
      const Nb = kb && Lb.every(Xb);
      return (0, wb.jsxs)("div", {
        className: Sb()("MenuSideBarBody", Hb),
        "data-pad-tabs": "2",
        children: [ib.map(((bb, Lb) => {
          var Qb;
          return (0, wb.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [bb.title && (0, wb.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: Tb(bb.title)
            }), bb.items.map((bb => {
              var Lb;
              const Qb = Xb(bb);
              return (0, wb.jsxs)("div", {
                "data-pad-tab": !0,
                "data-pad-selected": Vb === bb.id ? "true" : void 0,
                "data-pad-default-focus": Gb && Vb === bb.id || void 0,
                className: Sb()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Vb === bb.id
                }),
                onClick: () => {
                  Yb(bb.id)
                },
                children: [Qb && (0, wb.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Lb = bb.iconElement) && void 0 !== Lb ? Lb : (0, wb.jsx)(rb.b, {
                    name: bb.faIcon
                  })
                }), (!kb || !Qb) && (0, wb.jsx)("div", {
                  children: Tb(bb.title)
                }), bb.redDot && (0, wb.jsx)(mb.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, bb.id)
            }))]
          }, null !== (Qb = bb.title) && void 0 !== Qb ? Qb : Lb)
        })), Qb && (0, wb.jsxs)("div", {
          ...(0, Ab.lb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": Nb ? Tb(Qb.title) : void 0,
          title: Nb ? Tb(Qb.title) : void 0,
          onClick: Qb.onClick,
          children: [(0, wb.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, wb.jsx)(rb.b, {
              name: Qb.faIcon
            })
          }), !Nb && (0, wb.jsx)("div", {
            children: Tb(Qb.title)
          }), !Nb && (0, wb.jsx)(rb.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var Tb = Qb(6157);

    function kb(bb) {
      let {
        columnRef: Lb,
        shown: Qb = !0,
        ...Vb
      } = bb;
      const Hb = (0, Yb.useRef)(null),
        {
          before: fb,
          after: mb
        } = (0, Tb.i)(Hb, "y");
      return (0, Yb.useLayoutEffect)((() => {
        const bb = Hb.current,
          Lb = bb.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Lb || 0 === bb.clientHeight) return;
        const Qb = parseFloat(getComputedStyle(bb).scrollPaddingTop) || 0,
          Yb = bb.getBoundingClientRect(),
          Vb = Lb.getBoundingClientRect();
        Vb.top < Yb.top + Qb ? bb.scrollTop -= Yb.top + Qb - Vb.top : Vb.bottom > Yb.bottom - Qb && (bb.scrollTop += Vb.bottom - (Yb.bottom - Qb))
      }), [Vb.selectedItemId, Qb]), (0, wb.jsxs)("div", {
        ref: Lb,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, wb.jsx)("div", {
          ref: Hb,
          className: Sb()("MenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: fb,
            MenuSidebarScrollMoreBelow: mb
          }),
          children: (0, wb.jsx)(Gb, {
            ...Vb
          })
        }), mb && (0, wb.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, wb.jsx)(rb.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var ib = Qb(3552),
      ab = Qb(1400),
      lb = Qb(3813),
      Nb = Qb(4409),
      sb = Qb(111),
      xb = Qb(2415),
      zb = Qb(3728),
      Pb = Qb(3735),
      gb = Qb(2100),
      Jb = Qb(1821),
      eb = Qb(7026),
      Kb = Qb(23),
      pb = Qb(36647);

    function Mb(bb) {
      let {
        setApplySettingsCallback: Lb
      } = bb;
      const {
        clientEscMenuOptions: Qb
      } = (0, Kb.m)(["clientEscMenuOptions"]), [Vb, Hb] = (0, Yb.useState)(!1), [Sb, rb] = (0, Yb.useState)(!1), [fb, mb] = (0, Yb.useState)(6400), [Fb, Xb] = (0, Yb.useState)(3600), [Gb, Tb] = (0, Yb.useState)(!1), [kb, ib] = (0, Yb.useState)(!1);

      function ab(bb) {
        const Lb = "screenshot" === bb ? rb : Hb;
        Lb(!0);
        const Qb = Gb ? "normals" : kb ? "depth" : null;
        pb.devTools.downloadScene(bb, {
          width: fb,
          height: Fb,
          colouring: Qb
        }).catch((bb => {
          console.error("Couldn't download the scene", bb)
        })).finally((() => {
          Lb(!1)
        }))
      }
      return (0, wb.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, wb.jsx)(eb.c, {
          label: "Disable Ambient Occlusion",
          checked: Qb.disableAmbientOcclusion,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              disableAmbientOcclusion: bb
            }), Lb((() => eb.k))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), pb.devTools.supports("ambientLight") && (0, wb.jsx)(eb.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Qb.ambientLightIntensity,
          onChange: bb => {
            pb.devTools.setAmbientLightIntensity(bb).then((() => {
              Kb.c.setClientEscMenuOptions({
                ambientLightIntensity: bb
              })
            })).catch((bb => {
              console.error("Couldn't set the ambient light", bb)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), pb.devTools.supports("weaponRaycasts") && (0, wb.jsx)(eb.c, {
          label: "Show Weapon Raycasts",
          checked: Qb.showWeaponRaycasts,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              showWeaponRaycasts: bb
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), pb.devTools.supports("sceneDownload") && (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, wb.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, wb.jsx)(eb.c, {
              label: "Apply normal-based coloring",
              checked: Gb,
              onClick: bb => {
                Tb(bb), bb && ib(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, wb.jsx)(eb.c, {
              label: "Apply depth-based coloring",
              checked: kb,
              onClick: bb => {
                ib(bb), bb && Tb(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, wb.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, wb.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, wb.jsx)(gb.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (bb, Lb) => {
                  const Qb = parseInt(bb) || 6400;
                  mb(Qb)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: fb.toString()
              }), (0, wb.jsx)("span", {
                children: "X"
              }), (0, wb.jsx)(gb.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (bb, Lb) => {
                  const Qb = parseInt(bb) || 3600;
                  Xb(Qb)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: Fb.toString()
              })]
            }), (0, wb.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, wb.jsxs)(Ab.e, {
                onClick: () => {
                  ab("screenshot")
                },
                disabled: Sb,
                children: [Sb && (0, wb.jsx)(Jb.c, {}), "Download Screenshot"]
              }), (0, wb.jsxs)(Ab.e, {
                onClick: () => {
                  ab("glb")
                },
                disabled: Vb,
                children: [Vb && (0, wb.jsx)(Jb.c, {}), "Download GLB"]
              })]
            })]
          }), (0, wb.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var ob = Qb(11132),
      jb = Qb(810),
      Ib = Qb(1403),
      Eb = Qb(6288),
      Ob = Qb(36657),
      Bb = Qb(4304),
      hb = Qb(4316),
      tb = Qb(1889),
      Cb = Qb(1534),
      qb = Qb(767),
      ub = Qb(2583),
      cb = Qb(2670),
      yb = Qb(1868),
      Wb = Qb(445),
      Db = Qb(705),
      Ub = Qb(3738),
      Zb = Qb(2540);
    const nb = "store:retiredRankEnds";

    function vb(bb) {
      let {
        until: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: Vb
      } = (0, fb.F)(), Hb = new Date(Lb).toLocaleDateString((0, fb.p)(Vb.code, nb), {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      return (0, wb.jsx)("span", {
        className: Qb,
        children: Yb(nb, {
          date: Hb
        })
      })
    }
    var Rb = Qb(725),
      db = Qb(4213),
      bL = Qb(1694),
      LL = Qb(4155),
      QL = Qb(4486);

    function YL(bb) {
      let {
        preview: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), Yb = (0, QL.h)(Lb, "store:retiredRankRefundText");
      return (0, wb.jsx)(wb.Fragment, {
        children: Qb("store:retiredRankRefundText", {
          time: Yb,
          amount: Lb.premiumCurrency.toLocaleString()
        })
      })
    }

    function VL(bb, Lb) {
      bL.NotificationProvider.showAlertPopup({
        title: bb,
        textOpts: Lb,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function HL(bb, Lb, Qb) {
      const Yb = Lb instanceof Rb.c ? Lb.errorMessageForUser : null;
      null === Yb && console.error(`Retired rank refund: ${bb} failed:`, Lb), VL(null !== Yb && void 0 !== Yb ? Yb : Qb)
    }

    function SL(bb) {
      let {
        className: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), [Vb, Hb] = (0, Yb.useState)(!1);
      return (0, wb.jsx)(Ab.f, {
        className: Lb,
        loading: Vb,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Hb(!0), async function() {
            let bb;
            try {
              bb = await (0, db.h)()
            } catch (Lb) {
              return void HL("loading the preview", Lb, "store:rankCheckFailed")
            }
            if (!0 === await bL.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, wb.jsx)(YL, {
                  preview: bb
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const bb = await (0, db.m)();
              (await Ib.userContextManager.getCurrentUserContext()).setRanks(bb.ranks), LL.premiumCurrencyWalletStore.refresh(), VL("store:retiredRankRefunded", {
                title: {
                  amount: bb.premiumCurrency.toLocaleString()
                }
              })
            } catch (Lb) {
              HL("refunding", Lb, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Hb(!1)
          }))
        },
        children: Qb("store:retiredRankRefund")
      })
    }
    var rL = Qb(4306),
      fL = Qb(2508),
      mL = Qb(4244),
      AL = Qb(2519),
      FL = Qb(1231),
      wL = Qb(4237);
    const XL = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function GL(bb, Lb) {
      return null !== Lb && void 0 !== Lb ? Lb : mL.n[bb]
    }

    function TL(bb, Lb) {
      let {
        store: Qb,
        managementUrl: Yb
      } = bb;
      if (!(0, mL.i)(Qb)) return null;
      return {
        store: Qb,
        url: Qb === Lb || !(0, AL.d)(Lb) ? GL(Qb, Yb) : null
      }
    }
    async function kL() {
      try {
        return function(bb) {
          const Lb = new Map;
          for (const {
              store: Qb,
              status: Yb,
              autoRenewStatus: Vb,
              managementUrl: Hb
            }
            of Object.values(bb.subscriptions)) !(0, mL.i)(Qb) || (0, mL.l)(Yb) || "willNotRenew" === Vb || Lb.has(Qb) || Lb.set(Qb, GL(Qb, Hb));
          return Array.from(Lb, (bb => {
            let [Lb, Qb] = bb;
            return {
              store: Lb,
              managementUrl: Qb
            }
          }))
        }(await (0, FL.m)((0, wL.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (bb) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", bb), null
      }
    }
    var iL = Qb(4250),
      aL = Qb(134),
      lL = Qb(2665),
      NL = Qb(2028),
      sL = Qb(1518),
      xL = Qb(4005),
      zL = Qb(4267);

    function PL(bb, Lb, Qb) {
      const Yb = Db.n[(0, Db.h)(Db.n, Lb)],
        Vb = void 0 === Yb ? void 0 : (0, aL.b)(bb.entitlements, Yb.entitlementId);
      return void 0 === Vb || null === Vb.expiresAt || (0, mL.f)(Vb) <= Qb ? null : Vb.willRenew && null === Vb.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Vb.expiresAt, Qb)
      } : {
        renews: !1,
        at: (0, mL.f)(Vb)
      }
    }
    var gL = Qb(4229);
    const JL = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function eL() {
      (0, lL.i)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function KL() {
      try {
        var bb;
        const {
          offering: Lb
        } = await (0, wL.getBillingClient)().getOfferings((0, Ub.o)(Db.e.id).placementId);
        return null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.packages.find(gL.isPricedPackage)) && void 0 !== bb ? bb : null
      } catch (Lb) {
        return console.warn("Billing: loading the rank plan's price failed:", Lb), null
      }
    }

    function pL(bb) {
      const {
        userContext: Lb
      } = (0, ab.e)(), {
        superRankInfo: Qb
      } = Lb, Vb = (0, fL.usePurchasesAllowed)(), Hb = (0, Wb.Hc)(Qb), Sb = bb && Vb && (Hb || Lb.ranksMayChange), [rb, fb] = (0, Yb.useState)(null), [mb, Ab] = (0, Yb.useState)(!1), [Fb, wb] = (0, Yb.useState)(!1), [Xb, Gb] = (0, Yb.useState)(null);
      (0, Yb.useEffect)((() => {
        if (!Sb) return;
        let bb = !1;
        const Qb = () => {
          Promise.all([(0, wL.getBillingClient)().getSubscriptions(), KL()]).then((Qb => {
            let [Yb, Vb] = Qb;
            bb || (fb({
              for: Lb,
              answer: Yb,
              pkg: Vb
            }), Ab(!1))
          }), (Lb => {
            console.error("Billing: loading the player's subscriptions failed:", Lb), bb || Ab(!0)
          }))
        };
        Qb();
        const Yb = NL.b.addRefetchListener("billing", Qb);
        return () => {
          bb = !0, Yb()
        }
      }), [Sb, Lb]);
      const Tb = Sb && Hb && null !== rb && rb.for === Lb ? function(bb, Lb, Qb, Yb) {
        var Vb;
        const {
          customerInfo: Hb,
          actions: Sb
        } = bb, rb = Db.n[(0, Db.h)(Db.n, Lb)], fb = void 0 === rb ? void 0 : (0, aL.b)(Hb.entitlements, rb.entitlementId), mb = PL(Hb, Lb, Yb);
        if (void 0 === fb || null === mb) return null;
        const Ab = Object.entries(Hb.subscriptions).find((bb => {
          let [, Lb] = bb;
          return Lb.productId === fb.productId && Lb.store === fb.store && !(0, mL.l)(Lb.status)
        }));
        if (void 0 === Ab) return null;
        const [Fb, wb] = Ab, Xb = (0, fL.getBillingStore)(), Gb = (null === Qb || void 0 === Qb ? void 0 : Qb.productId) === wb.productId && wb.store === Xb;
        return {
          key: Fb,
          tierId: Lb,
          info: wb,
          actions: null !== (Vb = (0, aL.b)(Sb, Fb)) && void 0 !== Vb ? Vb : JL,
          date: mb,
          pkg: Gb ? Qb : null,
          storePage: TL(wb, Xb)
        }
      }(rb.answer, Qb.tier, rb.pkg, Date.now()) : null;

      function kb() {
        return !(0, fL.sessionActsForAccount)(Lb) && (eL(), !0)
      }

      function ib(bb) {
        bb instanceof iL.e && "loginRequired" === bb.code ? eL() : Gb(function(bb) {
          return bb instanceof iL.e && "storeUnavailable" === bb.code ? (console.warn("Billing: the store didn't take a subscription change:", bb), "store:subscriptionStoreUnavailable") : bb instanceof iL.e && "subscriptionActionUnavailable" === bb.code ? (console.warn("Billing: a subscription action billing no longer offers:", bb), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", bb), "store:subscriptionChangeFailed")
        }(bb))
      }
      return {
        subscription: Tb,
        loadFailed: Sb && Hb && mb,
        busy: Fb,
        errorKey: Xb,
        change: async function(bb, Qb) {
          if (null === Tb || Fb || kb()) return;
          if (void 0 !== Qb && !await Qb()) return;
          wb(!0), Gb(null);
          const Yb = (0, wL.getBillingClient)();
          try {
            const Qb = await ("cancel" === bb ? Yb.cancelSubscription(Tb.key) : Yb.resumeSubscription(Tb.key));
            fb({
              for: Lb,
              answer: Qb,
              pkg: Tb.pkg
            }), (0, zL.f)()
          } catch (Vb) {
            ib(Vb)
          } finally {
            wb(!1)
          }
        },
        openManagePage: async function() {
          if (null === Tb || Fb || kb()) return;
          const bb = (0, jb.isDiscordClient)() ? null : window.open("", "_blank");
          wb(!0), Gb(null);
          try {
            const Lb = await (0, wL.getBillingClient)().subscriptionManagementUrl(Tb.key, sL.f.get().getCurrentLanguageCode());
            null === bb ? await (0, xL.g)(Lb) : (bb.opener = null, bb.location.href = Lb)
          } catch (Lb) {
            null === bb || void 0 === bb || bb.close(), ib(Lb)
          } finally {
            wb(!1)
          }
        }
      }
    }
    var ML = Qb(4427);

    function oL(bb, Lb) {
      return new Date(bb).toLocaleDateString(Lb, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function jL(bb) {
      var Lb;
      let {
        showing: Qb,
        className: Yb
      } = bb;
      const {
        t: Vb,
        selectedLanguage: Hb
      } = (0, fb.F)(), {
        subscription: mb,
        loadFailed: Fb,
        busy: Xb,
        errorKey: Gb,
        change: Tb,
        openManagePage: kb
      } = pL(Qb);
      if (Fb) return (0, wb.jsx)("div", {
        className: Sb()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Yb),
        children: Vb("store:subscriptionLoadFailed")
      });
      if (null === mb) return null;
      const {
        date: ib,
        info: ab,
        actions: lb,
        pkg: Nb,
        storePage: sb
      } = mb, xb = ib.renews ? "store:renewsOn" : "store:endsOn", zb = oL(ib.at, (0, fb.p)(Hb.code, xb)), Pb = Vb((0, Ub.o)(mb.tierId).nameKey), gb = null !== ab.billingIssueDetectedAt, Jb = null === sb ? null : Vb("store:manageInStore", {
        store: XL[sb.store]
      }), eb = null !== (Lb = null === sb || void 0 === sb ? void 0 : sb.url) && void 0 !== Lb ? Lb : null;
      return (0, wb.jsxs)("div", {
        className: Sb()("RankSubscriptionManage", Yb),
        children: [(0, wb.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Vb(xb, {
            date: zb
          }), ib.renews && null !== Nb && (0, fL.subscriptionsSold)() && (0, wb.jsxs)(wb.Fragment, {
            children: [" \xb7 ", Vb("store:pricePerMonth", {
              price: (0, ML.f)(Nb)
            })]
          })]
        }), gb && (0, wb.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, wb.jsx)(rb.b, {
            name: "triangle-exclamation"
          }), " ", Vb("store:paymentFailing", {
            rank: Pb
          })]
        }), null !== Jb && null === eb && (0, wb.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: Jb
        }), (0, wb.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== eb && (0, wb.jsx)(Ab.f, {
            onClick: () => {
              (0, xL.g)(eb).catch((() => {}))
            },
            children: Jb
          }), lb.manage && (0, wb.jsx)(Ab.f, {
            disabled: Xb,
            onClick: () => {
              kb()
            },
            children: Vb(gb ? "store:updatePayment" : "payments:manageSubscription")
          }), lb.resume && (0, wb.jsx)(Ab.e, {
            loading: Xb,
            onClick: () => {
              Tb("resume")
            },
            children: Vb("store:resumeSubscription")
          }), lb.cancel && (0, wb.jsx)(Ab.S, {
            loading: Xb,
            onClick: () => {
              Tb("cancel", (() => async function(bb, Lb, Qb) {
                const Yb = Date.now() >= bb.info.currentPeriodEnd;
                return !0 === await bL.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Yb ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Lb
                    },
                    subtitle: {
                      rank: Lb,
                      date: Qb
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(mb, Pb, oL(ab.currentPeriodEnd, (0, fb.p)(Hb.code, "store:cancelKeepsUntil")))))
            },
            children: Vb("store:cancelSubscription")
          })]
        }), null !== Gb && (0, wb.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Vb(Gb)
        })]
      })
    }
    var IL = Qb(2823),
      EL = Qb(4188),
      OL = Qb(4161);

    function BL(bb) {
      const {
        t: Lb,
        selectedLanguage: Qb
      } = (0, fb.F)(), {
        userContext: Vb
      } = (0, ab.e)(), {
        superRankInfo: Hb
      } = Vb, Sb = (0, fL.usePurchasesAllowed)(), rb = bb && ((0, Wb.Hc)(Hb) || Vb.ranksMayChange) && Sb, {
        accountId: mb,
        data: Ab
      } = (0, OL.h)(zL.e, rb);
      if ((0, Yb.useEffect)((() => {
          if (rb) return zL.e.watchAccount(), NL.b.addRefetchListener("billing", ((bb, Lb) => {
            "reconnected" === bb ? zL.e.refreshAfterReconnect(Lb) : zL.e.refresh()
          }))
        }), [rb]), !rb || !(0, Wb.Hc)(Hb) || null === Ab || mb !== Vb.whamm) return null;
      const Fb = PL(Ab, Hb.tier, Date.now());
      if (null === Fb) return null;
      const wb = Fb.renews ? "store:renewsOn" : "store:endsOn",
        Xb = (0, fb.f)(Qb.code, wb, Fb.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Gb = (0, fL.getBillingStore)(),
        Tb = null !== Gb && (0, mL.i)(Gb) ? function(bb, Lb) {
          const Qb = Object.values(bb.subscriptions).find((bb => bb.store === Lb && !(0, mL.l)(bb.status)));
          return void 0 === Qb ? null : GL(Lb, Qb.managementUrl)
        }(Ab, Gb) : null;
      return {
        text: Lb(wb, {
          date: Xb
        }),
        manageUrl: Tb
      }
    }
    var hL = Qb(4571),
      tL = Qb(4606);

    function CL(bb) {
      let {
        subscribable: Lb,
        days: Qb,
        price: Vb,
        buying: Hb,
        onBuyDays: Sb
      } = bb;
      const {
        t: rb
      } = (0, fb.F)(), [mb, Fb] = (0, Yb.useState)(fL.subscriptionsSold), Xb = Lb && mb;
      return (0, wb.jsxs)(wb.Fragment, {
        children: [Lb && (0, wb.jsx)("div", {
          className: "AccountSettingsSuperRankSubscribe",
          children: (0, wb.jsx)(tL.b, {
            onOfferedChange: Fb,
            source: "accountSettings"
          })
        }), Xb && (0, wb.jsx)(hL.b, {
          days: Qb,
          price: Vb,
          disabled: Hb,
          onClick: Sb
        }), !Xb && (0, wb.jsxs)(Ab.m, {
          className: "AccountSettingsSuperRankProlong",
          loading: Hb,
          onClick: Sb,
          children: [(0, wb.jsx)(Ub.j, {}), rb("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Qb,
            price: Vb
          })]
        })]
      })
    }
    var qL = Qb(1502),
      uL = Qb(36660),
      cL = Qb(1852),
      yL = Qb(4758),
      WL = Qb(3777);

    function DL(bb) {
      let {
        showing: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), {
        data: Yb,
        failed: Vb
      } = (0, OL.h)(yL.g, Lb);
      return 0 === (null === Yb || void 0 === Yb ? void 0 : Yb.length) || null === Yb && !Vb ? null : (0, wb.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, wb.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Qb("paymentHistory:title")
        }), null === Yb && Vb && (0, wb.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: Qb("paymentHistory:loadFailed")
        }), null !== Yb && (0, wb.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Yb.map((bb => (0, wb.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, wb.jsx)(WL.b, {
              entry: bb
            }), (0, wb.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, wb.jsx)("div", {
                children: (0, WL.g)(Qb, bb)
              }), (0, wb.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(bb.at).toLocaleDateString(), "number" === typeof bb.orderId && ` \xb7 ${Qb("paymentHistory:order",{orderId:bb.orderId})}`]
              })]
            })]
          }, (0, yL.d)(bb))))
        })]
      })
    }
    var UL = Qb(4614),
      ZL = Qb(1513),
      nL = Qb(1484),
      vL = Qb(1664),
      RL = Qb(430),
      dL = Qb(3982);
    const bQ = {
      appStore: {
        name: XL.appStore,
        ...RL.cc.appStore
      },
      googlePlay: {
        name: XL.googlePlay,
        ...RL.cc.googlePlay
      },
      discord: {
        name: XL.discord,
        ...RL.cc.discord
      }
    };

    function LQ(bb) {
      let {
        warning: Lb,
        subscriptions: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return null !== Qb && 0 === Qb.length ? (0, wb.jsx)(wb.Fragment, {
        children: Yb(Lb)
      }) : (0, wb.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Yb(Lb), null === Qb && (0, wb.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Yb("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Qb && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Yb("auth:deleteAccountStoreSubscriptions")
          }), (0, wb.jsx)(dL.c, {
            className: "DeleteAccountSubtitleLinks",
            links: Qb.map((bb => {
              let {
                store: Lb,
                managementUrl: Qb
              } = bb;
              return {
                ...bQ[Lb],
                url: Qb
              }
            }))
          })]
        })]
      })
    }

    function QQ(bb) {
      let {
        deletion: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, fb.F)(), Vb = bb => null === bb ? "" : (0, fb.f)(Yb.code, Lb.message, bb, {
        dateStyle: "medium"
      });
      return (0, wb.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Qb(Lb.message, {
          date: Vb(Lb.erasesAt),
          until: Vb(Lb.keptUntil),
          reviewDate: Vb(Lb.reviewAt)
        }), (0, wb.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Qb("auth:accountDeletionFooter")
        })]
      })
    }
    var YQ = Qb(6313);

    function VQ(bb) {
      let {
        showing: Lb
      } = bb;
      const {
        userContext: Qb,
        isUserContextUpdating: Vb
      } = (0, ab.e)(), {
        t: Hb
      } = (0, fb.F)(), [Sb, rb] = (0, Yb.useState)(!1), [mb, Fb] = (0, Yb.useState)(null), [Xb, Gb] = (0, Yb.useState)(null), Tb = (0, Yb.useRef)(Lb);
      (0, Yb.useEffect)((() => (Tb.current = Lb, () => {
        Tb.current = !1
      })), [Lb]);
      const kb = Vb || Sb,
        ib = Sb || Vb && (null === Xb || void 0 === Xb ? void 0 : Xb.account) === Qb.whamm;
      return (0, wb.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, wb.jsxs)(Ab.S, {
          onClick: async function() {
            if (!Sb) {
              rb(!0);
              try {
                const bb = await async function() {
                  const [bb, Lb] = await Promise.all([kL(), SQ(Qb)]);
                  if (!Tb.current) return ZL.d.ok();
                  const Yb = (0, Cb.d)(Qb.getPlayerName(), !sb.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await bL.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Yb
                        }
                      },
                      subtitle: (0, wb.jsx)(LQ, {
                        warning: HQ(Qb.hasLogin(), Lb),
                        subscriptions: bb
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Lb ? Hb("auth:deleteAccountTypedConfirm", {
                        playerName: Yb
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return ZL.d.ok();
                  const Vb = await (0, Ib.postJsonWithMetricsCookiesAndJsonResponse)(`${nL.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Kb.c.get("gameState")
                  }, {
                    retries: 3
                  }, Qb.getMetricsCookies());
                  if (Vb.error) return ZL.d.error(Vb.error);
                  const {
                    deletion: Sb
                  } = Vb;
                  await bL.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, wb.jsx)(QQ, {
                      deletion: Sb
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, jb.isDiscordClient)() && (await vL.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return YQ.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Gb({
                    account: Qb.whamm
                  }), (0, Eb.d)(Qb.whamm, {
                    keepStoredGuest: !0
                  }), ZL.d.ok()
                }(), Lb = bb.isError() ? bb.asError().message : null;
                Fb(Lb)
              } catch (bb) {
                console.error("Failed to delete account:", bb), Fb(Hb("auth:genericDeleteAccountError"))
              }
              rb(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: kb,
          children: [ib && (0, wb.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, wb.jsx)(Jb.c, {})
          }), Hb("auth:deleteAccount")]
        }), mb && (0, wb.jsx)("div", {
          className: "DeleteAccountError",
          children: mb
        })]
      })
    }

    function HQ(bb, Lb) {
      return (0, jb.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : bb ? "auth:deleteAccountLossWarning" : Lb ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function SQ(bb) {
      try {
        const {
          accountCreatedAt: Lb
        } = await (0, FL.m)(yb.c.getPlayerProfile(bb, {
          lowerCaseName: bb.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Lb && Date.now() - Lb >= 7 * Wb.f
      } catch (Lb) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Lb), !0
      }
    }
    var rQ = Qb(5669),
      fQ = Qb(5685),
      mQ = Qb(5679);

    function AQ(bb) {
      let {
        showing: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), {
        data: Yb,
        failed: Vb
      } = (0, OL.h)(rQ.b, Lb), Hb = null === Yb ? null : (0, rQ.f)(Yb);
      return (0, wb.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, wb.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Qb("settingsMenu:blockedAndIgnoredPlayers")
        }), null === Hb && !Vb && (0, wb.jsx)(Jb.c, {}), null === Hb && Vb && (0, wb.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [Qb("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, wb.jsx)(Ab.e, {
            className: "SmallTextLight",
            onClick: () => {
              rQ.b.refresh()
            },
            children: Qb("general:tryAgain")
          })]
        }), 0 === (null === Hb || void 0 === Hb ? void 0 : Hb.length) && (0, wb.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: Qb("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== Hb && Hb.length > 0 && (0, wb.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: Hb.map((bb => {
            let {
              name: Lb,
              exclusion: Yb
            } = bb;
            const Vb = mQ.c[Yb];
            return (0, wb.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, wb.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Lb
              }), (0, wb.jsx)(Ab.f, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, fQ.e)(Vb, Lb, {
                    chatMessage: null
                  })
                },
                children: Qb(mQ.e[Vb].text)
              })]
            }, Lb)
          }))
        })]
      })
    }
    const FQ = (0, Yb.memo)((function(bb) {
      var Lb, Qb;
      let {
        showing: Vb,
        inGame: Hb
      } = bb;
      const {
        t: mb,
        selectedLanguage: Fb
      } = (0, fb.F)(), {
        hideSocialLocationFrom: Xb
      } = (0, Kb.m)(["hideSocialLocationFrom"]), Gb = (0, fL.usePurchasesAllowed)(), Tb = (0, UL.k)();
      (0, rL.i)();
      const kb = (0, ib.d)(),
        {
          userContext: lb,
          isUserContextUpdating: Nb
        } = (0, ab.e)(),
        [xb, zb] = (0, Yb.useState)(null !== (Lb = lb.getPlayerName()) && void 0 !== Lb ? Lb : ""),
        [Pb, pb] = (0, Yb.useState)(null),
        Mb = (0, Wb.qc)((0, fb.p)(Fb.code, "general:timeLeft"), lb.superRankInfo),
        nb = null === (Qb = BL(Vb)) || void 0 === Qb ? void 0 : Qb.text,
        Rb = Date.now(),
        db = (0, Zb.i)(Rb),
        bL = (0, Ub.v)(Rb),
        LL = (0, Zb.e)(Rb),
        QL = (0, Ub.o)(db.id),
        {
          purchasing: YL,
          error: VL,
          purchase: HL
        } = (0, Bb.b)(hb.e),
        mL = LL && (0, wb.jsxs)(Ab.m, {
          className: "AccountSettingsSuperRankProlong",
          onClick: () => {
            (0, EL.d)({
              productId: bL.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, wb.jsx)(Ub.j, {}), mb(QL.giftKey)]
        }),
        AL = (0, Ub.n)(lb.getPlayerRanks(), Rb),
        FL = (0, Ub.s)(lb.superRankInfo, Rb),
        wL = db.id !== Db.r.id || (0, Wb.Hc)(lb.superRankInfo),
        XL = wL && !AL && (0, Wb.Hc)(lb.superRankInfo) ? lb.superRankInfo : null,
        GL = Mb ? mb("general:timeLeft", {
          time: Mb
        }) : !(wL && Gb) && nb,
        [TL, kL] = (0, Yb.useState)(!1),
        [iL, aL] = (0, Yb.useState)(!1),
        lL = (0, Yb.useRef)(null),
        NL = (0, Yb.useRef)(null);
      (0, ob.e)(NL, Hb);
      const sL = (0, Yb.useRef)(null),
        xL = (0, ub.c)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        zL = lb !== Ib.NULL_USER_CONTEXT && !lb.isLoggedIn(),
        PL = zL && 0 !== (null === xL || void 0 === xL ? void 0 : xL.length),
        gL = zL && !lb.hasLogin(),
        [JL, eL] = (0, Yb.useState)([]),
        [KL, pL] = (0, Yb.useState)(!1),
        ML = lb.playerHasRank("youtuber"),
        oL = (0, Yb.useCallback)((() => yb.c.getPlayerProfile(lb, {
          lowerCaseName: lb.getPlayerName().toLowerCase()
        }).then((bb => {
          eL(bb.socialLinks)
        })).catch((bb => {
          console.error("Failed to refresh social links", bb)
        }))), [lb]);

      function OL(bb) {
        bb !== xb && ((0, Cb.m)(bb) ? (bb = (0, Cb.q)(bb), pb(mb("homePage:nameCharacters"))) : pb(null), lL.current && (lL.current.value = bb), zb(bb))
      }
      return (0, Yb.useEffect)((() => (!0 === Vb ? (clearInterval(sL.current), sL.current = setInterval(kb, 1e3)) : clearInterval(sL.current), () => {
        clearInterval(sL.current)
      })), [Vb, kb]), (0, Yb.useEffect)((() => {
        var bb;
        zb(null !== (bb = lb.getPlayerName()) && void 0 !== bb ? bb : "")
      }), [lb]), (0, Yb.useEffect)((() => {
        if (!Vb || !ML || Nb) return;
        let bb = !1;
        return pL(!0), eL([]), yb.c.getPlayerProfile(lb, {
          lowerCaseName: lb.getPlayerName().toLowerCase()
        }).then((Lb => {
          bb || eL(Lb.socialLinks)
        })).catch((bb => {
          console.error("Failed to load social links", bb)
        })).finally((() => {
          bb || pL(!1)
        })), () => {
          bb = !0
        }
      }), [Vb, ML, Nb, lb]), (0, wb.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Hb && (0, wb.jsx)("div", {
          className: "AccountSettingsInGameWarning",
          children: mb("settingsMenu:accountSettingsInGameWarning")
        }), (0, wb.jsxs)("div", {
          ref: NL,
          className: Sb()("AccountSettingsLockable", {
            AccountSettingsLocked: Hb
          }),
          "data-pad-ignore": Hb || void 0,
          children: [(0, wb.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, wb.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [mb("homePage:discordNamePopupTitle"), (0, wb.jsxs)(tb.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, qb.i)({
                  name: lb.getPlayerName()
                }),
                onClick: () => {
                  Kb.c.set({
                    openEverythingMenuName: null
                  })
                },
                children: [(0, wb.jsx)(rb.b, {
                  name: "arrow-up-right-from-square"
                }), " ", mb("profileCard:viewProfile")]
              })]
            }), (0, wb.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, wb.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [sb.featureFlags.canChangeName && (0, wb.jsx)(gb.d, {
                  className: "EnterName",
                  placeholderText: mb("homePage:enterName"),
                  maxLength: Cb.j,
                  defaultValue: xb,
                  onValueChange: bb => {
                    OL(bb)
                  },
                  forcedText: TL || !sb.featureFlags.canChangeName ? xb : null,
                  blurOnEnter: !0,
                  domRef: lL
                }), (0, wb.jsx)(Ab.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    OL((0, Cb.g)())
                  },
                  children: (0, wb.jsx)(rb.b, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !sb.featureFlags.canChangeName && (0, wb.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Cb.d)(xb, !sb.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, wb.jsx)(Ab.e, {
                className: "ChooseNameButton",
                disabled: TL || xb === lb.getPlayerName(),
                onClick: () => {
                  xb.length < Cb.l ? pb(mb("homePage:changeNameMinLengthError", {
                    length: Cb.l
                  })) : xb.length > Cb.j ? pb(mb("homePage:changeNameMaxLengthError", {
                    length: Cb.j
                  })) : (kL(!0), pb(null), (0, Ob.j)(lb, xb).then((bb => {
                    kL(!1), "taken" === bb.outcome ? pb(mb("homePage:nameTaken")) : "refused" === bb.outcome ? pb(bb.message) : "failed" === bb.outcome && pb(mb((0, Ob.f)(bb.failure)))
                  })))
                },
                children: mb("general:choose")
              })]
            }), Pb && (0, wb.jsx)("div", {
              className: "ChooseAccNameError",
              children: Pb
            })]
          }), (0, wb.jsx)(eb.c, {
            label: (() => {
              if ((0, qL.q)(Xb)) {
                const bb = (0, fb.p)(Fb.code, "general:timeLeft"),
                  Lb = (0, Wb.fb)(bb, Date.now(), Xb + qL.m);
                return `${mb("settingsMenu:hideSocialLocation")} (${mb("general:timeLeft",{time:Lb})})`
              }
              return mb("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const bb = !(0, qL.q)(Xb);
              (0, cL.reportAnalyticsClick)({
                id: "social.hide_location",
                value: bb ? "on" : "off"
              }), aL(!0), yb.c.setHideSocialLocation(lb, bb).then((() => {
                Kb.c.set({
                  hideSocialLocationFrom: bb ? Date.now() : null
                })
              })).finally((() => {
                aL(!1)
              }))
            },
            checked: (0, qL.q)(Xb),
            disabled: iL
          }), ML && (0, wb.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, wb.jsx)("div", {
              className: "AccountSettingsLabel",
              children: mb("settingsMenu:socialLinks")
            }), KL && (0, wb.jsx)(Jb.c, {}), !KL && (0, wb.jsx)(uL.c, {
              socialLinks: JL,
              editable: !0,
              userContext: lb,
              onLinksUpdated: oL
            })]
          }), (0, wb.jsxs)("div", {
            className: "SettingBox",
            children: [(0, wb.jsx)("div", {
              className: "AccountSettingsLabel",
              children: mb(PL ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, wb.jsx)(cb.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), sb.featureFlags.useLogin && (null !== lb.loggedInInfo || lb.isLoggedIn()) && (0, wb.jsxs)(wb.Fragment, {
              children: [(0, wb.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, wb.jsxs)(Ab.S, {
                onClick: () => {
                  (0, Eb.d)(lb.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: lb.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, wb.jsx)(rb.b, {
                  name: "right-from-bracket"
                }), mb("auth:signOut")]
              })]
            })]
          }), null !== XL && (0, wb.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, wb.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, wb.jsx)(Ub.f, {
                tierId: XL.tier
              })
            }), (0, wb.jsx)(jL, {
              showing: Vb
            })]
          }), !AL && Gb && (0, wb.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, wb.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: (0, wb.jsx)(Ub.f, {
                tierId: db.id
              })
            }), null !== FL && (0, wb.jsx)(vb, {
              className: "AccountSettingsSuperRankRetired SmallTextBold",
              until: FL
            }), (0, wb.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [(0, wb.jsxs)(Ab.m, {
                className: "AccountSettingsSuperRankProlong",
                onClick: () => {
                  (0, IL.n)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, wb.jsx)(Ub.j, {}), mb(null !== FL ? "store:upgradeToHyperRank" : QL.getKey)]
              }), null !== FL && (0, wb.jsx)(SL, {
                className: "AccountSettingsSuperRankProlong"
              }), mL]
            }), (0, wb.jsx)(UL.e, {
              ...Tb
            })]
          }), AL && (0, wb.jsxs)("div", {
            className: "SettingBox AccountSettingsSuperRank",
            children: [(0, wb.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelSuperRank",
              children: [(0, wb.jsx)(Ub.f, {
                tierId: db.id
              }), GL && (0, wb.jsxs)("div", {
                className: "AccountSettingsSuperRankTimeLeft",
                children: ["(", GL, ")"]
              })]
            }), wL && (0, wb.jsx)(jL, {
              showing: Vb
            }), Gb && LL && (0, wb.jsxs)("div", {
              className: "AccountSettingsSuperRankProlongContainer",
              children: [!(0, Wb.Hc)(lb.superRankInfo) && (0, wb.jsx)(CL, {
                subscribable: db.id === Db.e.id,
                days: bL.product.days,
                price: bL.price,
                buying: YL,
                onBuyDays: () => {
                  HL(bL.id, "accountSettings")
                }
              }), mL]
            }), VL && (0, wb.jsx)("div", {
              className: "AccountSettingsSuperRankProlongError SmallTextBold",
              children: mb(VL)
            }), (0, wb.jsx)(UL.e, {
              ...Tb
            })]
          }), (0, wb.jsx)(DL, {
            showing: Vb
          }), sb.featureFlags.useSocialFeatures && (0, wb.jsx)(AQ, {
            showing: Vb
          }), (0, wb.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, wb.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, wb.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: mb(wQ(gL, PL))
              }), (0, jb.isDiscordClient)() && (0, wb.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: mb("auth:discordActivityKickWarning")
              }), (0, wb.jsx)(VQ, {
                showing: Vb
              })]
            }), (0, wb.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: mb(gL ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function wQ(bb, Lb) {
      return bb ? Lb ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    var XQ = Qb(36664),
      GQ = Qb(5169),
      TQ = Qb(1790),
      kQ = Qb(2476),
      iQ = Qb(11072),
      aQ = Qb(36677);

    function lQ() {
      const {
        t: bb
      } = (0, fb.F)();
      return (0, kQ.g)("localPlayerAlive") ? (0, wb.jsx)(iQ.e, {
        icon: "camera-alt",
        title: bb("screenshotMode:title"),
        sub: bb("screenshotMode:entrySub"),
        onClick: aQ.d
      }) : null
    }
    var NQ = Qb(36700);
    const sQ = (0, Yb.memo)((function(bb) {
        let {
          inGame: Lb
        } = bb;
        const {
          t: Qb,
          selectedLanguage: Yb
        } = (0, fb.F)(), {
          clientEscMenuOptions: Vb,
          showDebugOverlay: Hb,
          isTouchScreen: Sb
        } = (0, Kb.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), rb = (0, lb.j)("hideCoordinates");
        let mb = "settingsMenu:showCoordinates",
          Ab = "settingsMenu:showChunkCoordinates";

        function Fb(bb) {
          const Lb = new Intl.DisplayNames([bb], {
            type: "language"
          }).of(bb);
          return Lb.charAt(0).toUpperCase() + Lb.slice(1)
        }
        return rb && (mb = "settingsMenu:showCoordinatesHidden", Ab = "settingsMenu:showChunkCoordinatesHidden"), (0, wb.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Lb && sb.featureFlags.canUseInviteLinks && (0, wb.jsxs)("div", {
            className: "SettingBox",
            children: [(0, wb.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: Qb("settingsMenu:inviteLink")
            }), (0, wb.jsx)(XQ.e, {})]
          }), (0, wb.jsxs)("div", {
            className: "SettingBox",
            children: [(0, wb.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: Qb("settingsMenu:language")
            }), (0, wb.jsx)(GQ.e, {
              options: Object.entries(fb.i).map((bb => {
                let [Lb, Qb] = bb;
                return {
                  label: (0, wb.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, wb.jsx)("img", {
                      src: Qb.flagImg,
                      alt: "flag"
                    }), (0, wb.jsxs)("span", {
                      children: [Fb(Lb), " ", (0, wb.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Lb, ")"]
                      })]
                    })]
                  }),
                  value: Lb
                }
              })),
              value: Yb.code,
              onChange: bb => {
                sL.f.get().setCurrentLanguage(bb.value)
              }
            })]
          }), Lb && Sb && (0, NQ.c)() && (0, wb.jsx)(lQ, {}), !(0, sb.isMobileApp)() && (0, TQ.i)() && sb.featureFlags.useForceRotateForceFullscreenOverlay && (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:disableFullscreenMode"),
            checked: Vb.disableFullscreen,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                disableFullscreen: bb
              })
            }
          }), (0, wb.jsx)(eb.c, {
            label: Qb(mb),
            checked: Vb.showCoordinates,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showCoordinates: bb
              })
            },
            disabled: rb
          }), (0, wb.jsx)(eb.c, {
            label: Qb(Ab),
            checked: Vb.showChunkCoordinates,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showChunkCoordinates: bb
              })
            },
            disabled: rb
          }), (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:showFps"),
            checked: Vb.showFPS,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showFPS: bb
              })
            }
          }), (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:disableBunnyHopping"),
            checked: Vb.disableBunnyHopping,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                disableBunnyHopping: bb
              })
            }
          }), (0, vL.B)() && (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:showChat"),
            checked: Vb.showChat,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showChat: bb
              })
            }
          }), (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:showDebugOverlay"),
            checked: Hb,
            onClick: bb => {
              Kb.c.set({
                showDebugOverlay: bb
              })
            }
          }), sb.featureFlags.useSocialFeatures && (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:showFriendOnlineToasts"),
            checked: Vb.showFriendOnlineToasts,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showFriendOnlineToasts: bb
              })
            }
          }), (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:showNewItemIndicator"),
            checked: Vb.showNewItemIndicator,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showNewItemIndicator: bb
              })
            }
          }), (0, wb.jsx)(eb.c, {
            label: Qb("settingsMenu:showTeamSymbols"),
            checked: Vb.showTeamSymbols,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showTeamSymbols: bb
              })
            },
            circleInfoText: Qb("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      xQ = (0, Yb.memo)((function() {
        const {
          t: bb
        } = (0, fb.F)(), {
          soundVolume: Lb,
          musicVolume: Qb,
          clientEscMenuOptions: Yb
        } = (0, Kb.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, wb.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, wb.jsx)(eb.j, {
            name: bb("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Qb,
            onChange: bb => {
              Kb.c.set({
                musicVolume: Math.round(100 * bb) / 100
              })
            },
            format: bb => bb.toFixed(2)
          }), (0, wb.jsx)(eb.j, {
            name: bb("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Lb,
            onChange: bb => {
              Kb.c.set({
                soundVolume: Math.round(100 * bb) / 100
              })
            },
            format: bb => bb.toFixed(2)
          }), (0, wb.jsx)(eb.c, {
            label: bb("settingsMenu:showSoundDirections"),
            checked: Yb.showSoundDirections,
            onClick: bb => {
              Kb.c.setClientEscMenuOptions({
                showSoundDirections: bb
              })
            },
            circleInfoText: bb("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var zQ = Qb(1204),
      PQ = Qb(1804),
      gQ = Qb(2795),
      JQ = Qb(2786),
      eQ = Qb(2713);
    const KQ = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function pQ() {
      const {
        t: bb
      } = (0, fb.F)(), Lb = (0, eQ.e)(), {
        mobilePushNotificationsCanAsk: Qb
      } = (0, Kb.m)(["mobilePushNotificationsCanAsk"]), [Vb, Hb] = (0, Yb.useState)(null), [Sb, rb] = (0, Yb.useState)(!1), [mb, Fb] = (0, Yb.useState)(null), [Xb, Gb] = (0, Yb.useState)(!1), Tb = (0, Yb.useCallback)((() => {
        (0, gQ.d)().then((bb => {
          Lb.current && (Hb(bb), rb(!1))
        })).catch((bb => {
          console.error("Failed to load push notification targets:", bb), Lb.current && rb(!0)
        }))
      }), [Lb]), kb = (0, Yb.useCallback)((() => {
        (0, JQ.h)().then((bb => {
          Lb.current && Fb((() => bb))
        }))
      }), [Lb]);
      (0, Yb.useEffect)((() => {
        Tb()
      }), [Tb]), (0, Yb.useEffect)((() => {
        kb()
      }), [kb, Qb]), (0, PQ.d)(gQ.h, Tb);
      const ib = null === Vb ? [] : Object.keys(KQ).filter((bb => Vb[bb] > 0));
      return (0, wb.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, wb.jsx)("div", {
          className: "SliderText",
          children: bb("notificationSettings:pushNotifications")
        }), null === Vb && Sb && (0, wb.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: bb("notificationSettings:pushTargetsLoadFailed")
        }), null !== Vb && 0 === ib.length && (0, wb.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: bb("notificationSettings:pushTargetsNone")
        }), ib.length > 0 && (0, wb.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: ib.map((Lb => {
            var Qb;
            return (0, wb.jsx)("li", {
              children: bb(KQ[Lb], {
                count: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb[Lb]) && void 0 !== Qb ? Qb : 0
              })
            }, Lb)
          }))
        }), null !== mb && (0, wb.jsx)(Ab.e, {
          className: "PushNotificationSettingsButton",
          loading: Xb,
          onClick: () => {
            Gb(!0), mb().catch((bb => {
              console.error("Failed to turn on push notifications:", bb)
            })).finally((() => {
              Lb.current && (Gb(!1), kb())
            }))
          },
          children: bb("notificationSettings:pushTurnOn")
        })]
      })
    }
    var MQ = Qb(4046),
      oQ = Qb(2771),
      jQ = Qb(2033),
      IQ = Qb(40);
    async function EQ() {
      return "dailyDropReminderAsked_" + (await Ib.userContextManager.getCurrentUserContext()).whamm
    }

    function OQ(bb) {
      return async function(bb) {
        if (bb.remindersOn || (0, Kb.e)(Kb.c.get("gameState"))) return null;
        const Lb = await EQ();
        if (null !== IQ.j.getItem(Lb)) return null;
        const [Qb, Yb] = await Promise.all([(0, JQ.h)().catch((bb => (console.error("Couldn't tell whether this device can take push notifications:", bb), null))), BQ()]);
        if (null === Qb && !Yb) return null;
        if (null !== Qb && ((0, oQ.c)() || (0, JQ.l)())) return null;
        return {
          askedKey: Lb,
          requester: Qb
        }
      }(bb).catch((bb => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", bb), null)))
    }

    function BQ() {
      return (0, gQ.d)().then((bb => bb.app + bb.browser + bb.msnPlay > 0), (bb => (console.error("Couldn't tell where push notifications reach this account:", bb), !0)))
    }
    async function hQ(bb) {
      const Lb = (0, MQ.s)({
          remindersOn: !0
        }),
        Qb = null === bb ? Promise.resolve() : bb(),
        [Yb, Vb] = await Promise.allSettled([Lb, Qb]);
      "rejected" === Yb.status && console.error("Failed to turn on Lucky Skin Block reminders:", Yb.reason), "rejected" === Vb.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Vb.reason), "rejected" !== Yb.status && "rejected" !== Vb.status || jQ.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const tQ = {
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
      CQ = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function qQ(bb) {
      let {
        setting: Lb,
        value: Qb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = (0, eQ.e)(), [rb, mb] = (0, Yb.useState)(null), [Ab, Fb] = (0, Yb.useState)(!1), [Xb, Gb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        "remindersOn" === Lb && (0, JQ.h)().then((bb => {
          Hb.current && Gb((() => bb))
        }), (bb => {
          console.error("Couldn't tell whether this device can take push notifications:", bb)
        }))
      }), [Lb, Hb]), (0, wb.jsx)(eb.c, {
        className: Sb()({
          DailyDropSettingFailed: Ab
        }),
        label: Vb(CQ[Lb].label),
        checked: null !== rb && void 0 !== rb ? rb : Qb,
        note: Ab ? Vb("dailyDrop:settingFailed") : void 0,
        onClick: bb => {
          null === rb && (mb(bb), Fb(!1), bb && null !== Xb && Xb().catch((bb => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", bb)
          })), (0, MQ.o)("daily_drop.setting", `${CQ[Lb].reportAs}_${bb?"on":"off"}`), "remindersOn" === Lb && EQ().then((bb => {
            IQ.j.setItem(bb, !0)
          }), (bb => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", bb)
          })), (0, MQ.s)("hidden" === Lb ? {
            hidden: bb
          } : {
            remindersOn: bb
          }).catch((bb => {
            console.error(`Failed to save the Lucky Skin Block's ${Lb} setting:`, bb), Hb.current && Fb(!0)
          })).finally((() => {
            Hb.current && mb(null)
          })))
        }
      })
    }
    const uQ = (0, Yb.memo)((function() {
      const {
        t: bb
      } = (0, fb.F)(), {
        clientEscMenuOptions: Lb
      } = (0, Kb.m)(["clientEscMenuOptions"]), {
        userContext: Qb
      } = (0, ab.e)(), Yb = Qb.dailyDrop;
      return (0, wb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [sb.featureFlags.useSocialFeatures && (0, wb.jsx)(eb.g, {
          label: bb("notificationSettings:friendRequests"),
          options: zQ.e.map((Lb => ({
            value: Lb,
            label: bb(tQ[Lb].label)
          }))),
          value: Lb.friendRequestNotifications,
          onChange: bb => {
            Kb.c.setClientEscMenuOptions({
              friendRequestNotifications: bb
            })
          },
          circleInfoText: (0, wb.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: zQ.e.map((Lb => (0, wb.jsxs)("div", {
              children: [(0, wb.jsx)("b", {
                children: bb(tQ[Lb].label)
              }), ": ", bb(tQ[Lb].info)]
            }, Lb)))
          })
        }), null !== Yb && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(qQ, {
            setting: "remindersOn",
            value: Yb.remindersOn
          }), (0, wb.jsx)(qQ, {
            setting: "hidden",
            value: Yb.hidden
          })]
        }), (0, wb.jsx)(pQ, {})]
      })
    }));
    var cQ = Qb(6072),
      yQ = Qb(901),
      WQ = Qb(1014),
      DQ = Qb(1159),
      UQ = Qb(4886),
      ZQ = Qb(4884),
      nQ = Qb(36706),
      vQ = Qb(745),
      RQ = Qb(30),
      dQ = Qb(1239),
      bY = Qb(1252),
      LY = Qb(1241);

    function QY() {
      const {
        t: bb
      } = (0, fb.F)(), {
        clientEscMenuOptions: Lb
      } = (0, Kb.m)(["clientEscMenuOptions"]), Qb = (0, LY.r)(dQ.v), Vb = (0, Yb.useRef)({
        landscape: !1,
        portrait: !1
      });
      Vb.current.landscape ||= (0, bY.c)(), Vb.current.portrait ||= (0, bY.g)();
      const Hb = function(bb, Lb, Qb) {
        return bb ? Lb ? ["portrait", "landscape"] : ["portrait"] : Qb ? ["landscape", "portrait"] : ["landscape"]
      }(Qb, Vb.current.landscape, Vb.current.portrait);
      return (0, wb.jsx)(wb.Fragment, {
        children: Hb.map((Qb => {
          const Yb = function(bb) {
              return "portrait" === bb ? "cameraFOVPortrait" : "cameraFOV"
            }(Qb),
            Vb = "portrait" === Qb || Hb.length > 1,
            Sb = bb("portrait" === Qb ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, wb.jsx)(eb.j, {
            name: Vb ? `${bb("settingsMenu:fieldOfView")} (${Sb})` : bb("settingsMenu:fieldOfView"),
            min: dQ.j,
            max: dQ.h,
            step: 1,
            initValue: Lb[Yb],
            onChange: bb => {
              Kb.c.setClientEscMenuOptions("cameraFOVPortrait" === Yb ? {
                cameraFOVPortrait: bb
              } : {
                cameraFOV: bb
              })
            }
          }, Qb)
        }))
      })
    }
    var YY = Qb(1050),
      VY = Qb(2364),
      HY = Qb(5978),
      SY = Qb(5882);
    const rY = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function fY(bb) {
      return rY.has(bb) ? xb.gameBridge.lookup("RJ", null) : null
    }

    function mY(bb) {
      if (!(0, vQ.I)(Kb.c.get("clientEscMenuOptions")[bb])) return Kb.c.get("clientEscMenuOptions")[bb];
      const Lb = fY(bb);
      return null !== Lb ? Lb[rY.get(bb)] : IQ.j.getItem(bb)
    }

    function AY(bb, Lb, Qb) {
      return null !== Qb && bb >= Lb && Qb > bb
    }

    function FY(bb) {
      let Lb, Qb = null;
      const Yb = {
        own(Yb) {
          const Vb = function(bb, Lb) {
            if ((0, vQ.I)(IQ.j.getItem(bb))) return null;
            const Qb = "vertical" === rY.get(bb) ? 1 : 0;
            return (0, VY.f)((0, HY.g)()[Qb], Lb[Qb], (0, cQ.e)(Lb)[Qb])
          }(bb, Yb);
          return void 0 !== Lb && Vb === Lb || (Qb = Vb), Qb
        },
        toSave(bb, Qb, Vb) {
          const Hb = Yb.own(Vb);
          return Lb = AY(bb, Qb, Hb) ? Hb : bb, Lb
        }
      };
      return Yb
    }

    function wY(bb, Lb, Qb) {
      return Yb => {
        const Vb = Lb.own(Qb);
        return AY(Yb, bb, Vb) ? `\u2066${`${Vb}\xa0\u2192\xa0${Yb}`}\u2069` : String(Yb)
      }
    }

    function XY(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb;
      if ("useTouchControls" === bb) return void(0, SY.b)(Lb);
      bb in Kb.c.get("clientEscMenuOptions") && Kb.c.setClientEscMenuOptions({
        [bb]: Lb
      });
      const Yb = fY(bb);
      null !== Yb && xb.gameBridge.send("setChunkAddDistance", {
        ...Yb,
        [rY.get(bb)]: Lb
      }), IQ.j.setItem(bb, Qb)
    }
    var GY = Qb(5981),
      TY = Qb(36714);

    function kY() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), {
        clientEscMenuOptions: Qb
      } = (0, Kb.m)(["clientEscMenuOptions"]), [Vb, Hb] = (0, Yb.useState)(!1), [Sb, rb] = (0, Yb.useState)(!1), mb = () => {
        Hb((0, TY.s)()), rb((0, GY.h)("pixelScale"))
      };
      let Ab;
      if ((0, Yb.useEffect)((() => (mb(), (0, TY.x)(mb))), []), (0, PQ.d)("appManagerUpdated|clientEscMenuOptions", mb), YY.I) {
        Ab = Qb.pixelSmoothing && (Sb || Vb) ? (0, wb.jsx)(iY, {
          on: !Sb
        }) : null
      }
      return (0, wb.jsx)(eb.j, {
        name: Lb("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (bb = Qb.pixelScale) && void 0 !== bb ? bb : 1,
        onChange: bb => {
          const Lb = bb !== Kb.c.get("clientEscMenuOptions").pixelScale || (0, TY.p)();
          Lb && (0, GY.l)("pixelScale"), Kb.c.setClientEscMenuOptions({
            pixelScale: bb
          }), Lb && (0, TY.f)()
        },
        circleInfoText: Lb("settingsMenu:pixelScaleInfo"),
        note: Vb ? Lb("settingsMenu:pixelScaleLowered") : void 0,
        format: bb => `${bb}x`,
        labelAction: Ab
      })
    }

    function iY(bb) {
      let {
        on: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)();
      return (0, wb.jsx)(Ab.ab, {
        ariaLabel: Qb("settingsMenu:pixelScaleAutoLabel"),
        active: Lb,
        pressed: Lb,
        onClick: () => {
          Lb ? (0, GY.l)("pixelScale") : ((0, GY.e)("pixelScale"), Kb.c.setClientEscMenuOptions({
            pixelScale: (0, sb.getDeviceDefaultPixelScale)()
          })), (0, TY.f)()
        },
        children: Qb("settingsMenu:pixelScaleAuto")
      })
    }
    var aY = Qb(36728),
      lY = Qb(6067),
      NY = Qb(36733);

    function sY(bb) {
      let {
        hitFreeze: Lb,
        hitFreezeFull: Qb
      } = bb;
      return Lb ? Qb ? "full" : "light" : "off"
    }

    function xY(bb) {
      var Lb, Vb, Hb;
      let {
        minChunkAddDist: rb,
        getValue: mb,
        onChange: Ab,
        setApplySettingsCallback: Fb
      } = bb;
      const {
        t: Xb
      } = (0, fb.F)(), {
        clientEscMenuOptions: Gb
      } = (0, Kb.m)(["clientEscMenuOptions", "showDistantNametags"]), Tb = (0, Yb.useRef)(mb("showFog")), kb = (0, Yb.useRef)(Gb.antiAliasing), ib = (0, Yb.useRef)(Gb.useWebGpu), [ab, Nb] = (0, Yb.useState)(null), [xb, zb] = (0, Yb.useState)(!1), [Pb, gb] = (0, Yb.useState)(!1), [Jb, Mb] = (0, Yb.useState)(!1), [ob, jb] = (0, Yb.useState)((() => (0, ZQ.g)(sb.featureFlags.settings.canUseShaderPacks))), [Ib] = (0, Yb.useState)((() => Kb.c.isWebGpuDefaultOff())), [Eb] = (0, Yb.useState)(WQ.m), [Ob] = (0, Yb.useState)(DQ.h), [Bb] = (0, Yb.useState)((() => {
        const bb = IQ.j.getItem(RL.qc);
        return "boolean" === typeof bb ? bb : null
      })), hb = !0 === Bb, [tb] = (0, Yb.useState)((() => Kb.c.isWebGpuOnStored()));
      (0, Yb.useEffect)((() => {
        let bb = !1;
        return (0, sb.hasUsableWebGpuAdapter)().then((async Lb => {
          const Qb = hb || tb,
            Yb = !Lb && YY.I && await (0, NY.g)(Qb),
            Vb = function(bb, Lb, Qb) {
              return bb ? {
                usable: !0,
                compatibilityOnly: !1,
                onceTicked: !1
              } : Lb ? {
                usable: !0,
                compatibilityOnly: !0,
                onceTicked: !1
              } : {
                usable: Qb,
                compatibilityOnly: Qb,
                onceTicked: Qb
              }
            }(Lb, Yb, !Lb && !Yb && !Qb && YY.I && await (0, NY.g)(!0));
          bb || (Nb(Vb.usable), zb(Vb.compatibilityOnly), gb(Vb.onceTicked))
        })), (0, ZQ.n)(sb.featureFlags.settings.canUseShaderPacks) && (0, UQ.f)().then((async Lb => {
          const Yb = null !== Lb && await async function(bb) {
            const [{
              isShaderPackActive: Lb
            }, {
              loadPageShaderPackCompiler: Yb
            }] = await Promise.all([Qb.e(167).then((() => Qb(8682))), Promise.all([Qb.e(100), Qb.e(163)]).then((() => Qb(8637)))]);
            return Lb(bb, await Yb())
          }(Lb);
          bb || jb(Yb)
        })), () => {
          bb = !0
        }
      }), [hb, tb]);
      const Cb = (!(ob && !hb) || !xb) && ab,
        qb = Pb ? Jb : Gb.useWebGpu,
        ub = !Pb && ib.current,
        cb = function(bb, Lb, Qb, Yb, Vb, Hb) {
          return Hb ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, nQ.b)(Qb, Yb) && !0 === Lb ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Lb ? "settingsMenu:newWebGpu" : Vb ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: bb && !1 !== Lb,
            disabled: !0 !== Lb
          }
        }(qb, Cb, ob, Ib, Eb, Ob),
        yb = (Gb.useWebGpu || (0, nQ.b)(ob, Ib)) && ob && !0 === Cb,
        Wb = (0, lb.j)("lightingOverride"),
        Db = !(0, vQ.I)(Wb);
      let Ub = "settingsMenu:enableLighting";
      Db && (Ub = Wb ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Zb = bb => {
          var Lb, Qb, Yb;
          const Vb = null !== (Lb = bb.showFog) && void 0 !== Lb ? Lb : mb("showFog"),
            Hb = null !== (Qb = bb.antiAliasing) && void 0 !== Qb ? Qb : Gb.antiAliasing,
            Sb = null !== (Yb = bb.useWebGpu) && void 0 !== Yb ? Yb : qb,
            rb = !YY.I && Vb !== Tb.current || Hb !== kb.current || Sb !== ub;
          Fb(rb ? () => eb.k : null)
        },
        nb = (0, lb.j)("fogChunkDistanceOverride"),
        vb = (0, lb.j)("fogBlockDistanceOverride"),
        Rb = !(0, vQ.I)(nb) || !(0, vQ.I)(vb),
        db = Rb ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [bL, LL] = (0, cQ.e)(rb),
        [QL, YL] = (0, lY.f)(rb),
        VL = Xb("settingsMenu:chunkLoadDistanceDeviceLimit"),
        HL = Math.min(null !== (Lb = mb("chunkHorizAddDist")) && void 0 !== Lb ? Lb : rb[0], QL),
        [SL] = (0, Yb.useState)((() => FY("chunkHorizAddDist"))),
        [rL] = (0, Yb.useState)((() => FY("chunkVertAddDist"))),
        fL = !Rb && function(bb, Lb) {
          return !0 === bb.showFog && bb.fogChunkDistance > Lb
        }(Gb, HL);
      return (0, wb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, wb.jsx)(eb.j, {
          name: Xb("settingsMenu:horizontalChunkLoadDistance"),
          min: rb[0],
          max: bL,
          selectableMax: QL,
          cappedNote: VL,
          cappedNoteOnPush: !0,
          formatLabel: wY(QL, SL, rb),
          step: 1,
          initValue: HL,
          onChange: bb => {
            !0 === mb("showFog") && bb < mb("fogChunkDistance") && Ab("fogChunkDistance", bb), Ab("chunkHorizAddDist", bb, SL.toSave(bb, QL, rb)), RQ.i.YF("updatedChunkLoadDist")
          },
          circleInfoText: Xb("settingsMenu:chunkLoadDistanceInfo")
        }), (0, wb.jsx)(eb.j, {
          name: Xb("settingsMenu:verticalChunkLoadDistance"),
          min: rb[1],
          max: LL,
          selectableMax: YL,
          cappedNote: VL,
          cappedNoteOnPush: !0,
          formatLabel: wY(YL, rL, rb),
          step: 1,
          initValue: Math.min(null !== (Vb = mb("chunkVertAddDist")) && void 0 !== Vb ? Vb : rb[1], YL),
          onChange: bb => {
            Ab("chunkVertAddDist", bb, rL.toSave(bb, YL, rb)), RQ.i.YF("updatedChunkLoadDist")
          },
          circleInfoText: Xb("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, wb.jsx)(eb.c, {
          label: Xb("settingsMenu:chunkFadeIn"),
          checked: Gb.chunkFadeIn,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              chunkFadeIn: bb
            })
          },
          circleInfoText: Xb("settingsMenu:chunkFadeInInfo")
        }), pb.devTools.supports("chunkBorders") && (0, wb.jsx)(eb.c, {
          label: Xb("settingsMenu:showChunkBorders"),
          checked: Gb.showChunkBorders,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              showChunkBorders: bb
            })
          },
          circleInfoText: Xb("settingsMenu:showChunkBordersInfo")
        }), (0, wb.jsx)(eb.c, {
          label: Xb(Ub),
          checked: Gb.enableLighting,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              enableLighting: bb
            })
          },
          disabled: Db
        }), (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, wb.jsx)(eb.c, {
            label: Xb(db),
            checked: Gb.showFog,
            onClick: bb => {
              Zb({
                showFog: bb
              }), Kb.c.setClientEscMenuOptions({
                showFog: bb
              })
            },
            disabled: Rb,
            className: Sb()({
              SettingBoxWarning: fL
            })
          }), (0, wb.jsx)(eb.j, {
            name: Xb("settingsMenu:fogChunkDistance"),
            min: rb[0],
            max: yQ.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Hb = Gb.fogChunkDistance) && void 0 !== Hb ? Hb : rb[0],
            onChange: bb => {
              Kb.c.setClientEscMenuOptions({
                fogChunkDistance: bb
              }), RQ.i.YF("fogChunkDistanceChanged", bb)
            },
            circleInfoText: Xb("settingsMenu:fogChunkDistanceInfo"),
            disabled: Rb || !1 === mb("showFog"),
            className: Sb()({
              SettingBoxWarning: fL
            })
          }), fL && (0, wb.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Xb("settingsMenu:fogChunkDistanceInfo")
          })]
        }), !YY.I && (0, wb.jsx)(eb.c, {
          label: Xb(yb ? "settingsMenu:disableBlockTextureAtlasUnavailableWithShaderPack" : "settingsMenu:disableBlockTextureAtlas"),
          checked: !yb && Gb.disableTexAtlas,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              disableTexAtlas: bb
            })
          },
          circleInfoText: Xb("settingsMenu:disableBlockTextureAtlasInfo"),
          disabled: yb
        }), (0, wb.jsx)(QY, {}), (0, wb.jsx)(eb.c, {
          label: Xb("settingsMenu:disableViewBobbing"),
          checked: Gb.disableBobbing,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              disableBobbing: bb
            })
          },
          circleInfoText: Xb("settingsMenu:disableViewBobbingInfo")
        }), YY.I && (0, wb.jsx)(eb.g, {
          label: Xb("settingsMenu:hitFreeze"),
          options: [{
            value: "off",
            label: Xb("general:off")
          }, {
            value: "light",
            label: Xb("settingsMenu:hitFreezeLight")
          }, {
            value: "full",
            label: Xb("settingsMenu:hitFreezeFull")
          }],
          value: sY(Gb),
          onChange: bb => {
            Kb.c.setClientEscMenuOptions({
              hitFreeze: "off" !== bb,
              hitFreezeFull: "full" === bb
            })
          },
          circleInfoText: Xb("settingsMenu:hitFreezeInfo")
        }), (0, wb.jsx)(eb.c, {
          label: Xb("settingsMenu:antiAliasing"),
          checked: Gb.antiAliasing,
          onClick: bb => {
            Zb({
              antiAliasing: bb
            }), (0, GY.l)("antiAliasing"), Kb.c.setClientEscMenuOptions({
              antiAliasing: bb
            })
          },
          circleInfoText: Xb("settingsMenu:antiAliasingInfo")
        }), (0, wb.jsx)(kY, {}), (0, wb.jsx)(eb.c, {
          label: Xb("settingsMenu:pixelSmoothing"),
          checked: Gb.pixelSmoothing,
          onClick: bb => {
            Kb.c.setClientEscMenuOptions({
              pixelSmoothing: bb
            })
          },
          circleInfoText: Xb("settingsMenu:pixelSmoothingInfo")
        }), YY.I && (0, wb.jsx)(eb.c, {
          label: Xb("settingsMenu:distantNametags"),
          checked: (0, aY.c)(),
          onClick: bb => {
            Kb.c.set({
              showDistantNametags: bb
            })
          },
          circleInfoText: Xb("settingsMenu:distantNametagsInfo")
        }), (0, wb.jsx)(eb.c, {
          label: Xb(cb.translationKey),
          checked: cb.checked,
          onClick: bb => {
            Zb({
              useWebGpu: bb
            }), Pb ? (Mb(bb), Kb.c.storeWebGpuTick(bb, Bb)) : Kb.c.setClientEscMenuOptions({
              useWebGpu: bb
            })
          },
          circleInfoText: Xb("settingsMenu:newWebGpuInfo"),
          disabled: cb.disabled
        })]
      })
    }
    var zY = Qb(11046),
      PY = Qb(36742),
      gY = Qb(11056),
      JY = Qb(11138),
      eY = Qb(36748);
    const KY = {
        color: 16777215,
        name: "white"
      },
      pY = {
        color: 0,
        name: "black"
      },
      MY = [KY, {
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
      }, pY],
      oY = [pY, KY];

    function jY(bb) {
      return `${bb} px`
    }

    function IY(bb) {
      return `${bb}%`
    }

    function EY(bb) {
      let {
        settings: Lb,
        onChange: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)(), Vb = (bb, Yb) => {
        Qb((0, eY.p)(Lb, bb, Yb))
      }, Hb = function(bb, Qb) {
        let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jY;
        const {
          min: Hb,
          max: Sb,
          step: rb
        } = eY.b[bb];
        return (0, wb.jsx)(eb.j, {
          name: Qb,
          min: Hb,
          max: Sb,
          step: rb,
          initValue: Lb[bb],
          format: Yb,
          onChange: Lb => {
            Vb(bb, Lb)
          }
        }, bb)
      }, Sb = (bb, Qb, Hb) => (0, wb.jsx)(JY.d, {
        label: bb,
        value: (0, eY.l)(Lb[Qb]),
        swatches: Hb.map((bb => {
          let {
            color: Lb,
            name: Qb
          } = bb;
          return {
            colour: (0, eY.l)(Lb),
            label: Yb(`crosshairSettings:color_${Qb}`)
          }
        })),
        customLabel: Yb("crosshairSettings:customColor"),
        onChange: bb => {
          const Lb = (0, eY.n)(bb);
          null !== Lb && Vb(Qb, Lb)
        }
      }), rb = ["lines", "dot", "circle"].filter((bb => Lb[bb])), mb = (bb, Qb, Yb) => (0, wb.jsx)(eb.c, {
        label: Qb,
        checked: Lb[bb],
        disabled: 1 === rb.length && rb[0] === bb,
        circleInfoText: Yb,
        onClick: Lb => {
          Vb(bb, Lb)
        }
      }, bb), Ab = "shapes" === Lb.style;
      return (0, wb.jsxs)(wb.Fragment, {
        children: [(0, wb.jsx)(eb.g, {
          label: Yb("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: Yb("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: Yb("crosshairSettings:styleShapes")
          }],
          value: Lb.style,
          onChange: bb => {
            Vb("style", bb)
          }
        }), Sb(Yb("crosshairSettings:color"), "color", MY), Hb("opacity", Yb("crosshairSettings:opacity"), IY), !Ab && Hb("size", Yb("crosshairSettings:size"), IY), Ab && (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [mb("lines", Yb("crosshairSettings:lines")), Lb.lines && Hb("lineLength", Yb("crosshairSettings:lineLength")), Lb.lines && Hb("lineThickness", Yb("crosshairSettings:lineThickness")), Lb.lines && Hb("gap", Yb("crosshairSettings:gap")), Lb.lines && mb("tStyle", Yb("crosshairSettings:tStyle"))]
        }), Ab && (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [mb("dot", Yb("crosshairSettings:dot")), Lb.dot && Hb("dotSize", Yb("crosshairSettings:dotSize"))]
        }), Ab && (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [mb("circle", Yb("crosshairSettings:circle")), Lb.circle && Hb("circleRadius", Yb("crosshairSettings:circleRadius")), Lb.circle && Hb("circleThickness", Yb("crosshairSettings:circleThickness"))]
        }), (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Hb("outline", Yb("crosshairSettings:outline"), (bb => bb > 0 ? jY(bb) : Yb("crosshairSettings:off"))), Lb.outline > 0 && Sb(Yb("crosshairSettings:outlineColor"), "outlineColor", oY)]
        }), mb("growOnClick", Yb("crosshairSettings:growOnClick")), Ab && mb("forGuns", Yb("crosshairSettings:forGuns"), Yb("crosshairSettings:forGunsInfo"))]
      })
    }
    var OY = Qb(1551),
      BY = Qb(6409),
      hY = Qb(6541),
      tY = Qb(6596),
      CY = Qb(6605);
    const qY = ["sky", "grass", "stone", "sand", "snow", "night"],
      uY = "4rem";

    function cY(bb) {
      return {
        backgroundImage: `url(${bb})`,
        backgroundSize: `${uY} ${uY}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function yY(bb) {
      return {
        ...(() => {
          switch (bb) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return cY(BY);
            case "stone":
              return cY(hY);
            case "sand":
              return cY(tY);
            case "snow":
              return cY(CY);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function WY(bb) {
      return Object.freeze({
        ...eY.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...bb
      })
    }
    const DY = [{
        id: "default",
        settings: eY.e
      }, {
        id: "cross",
        settings: WY({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: WY({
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
        settings: WY({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: WY({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: WY({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: WY({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: WY({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      UY = ["growOnClick", "forGuns"];
    var ZY = Qb(36756);

    function nY(bb) {
      let {
        label: Lb,
        selected: Qb,
        onClick: Yb,
        className: Vb,
        style: Hb,
        children: rb
      } = bb;
      return (0, wb.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Qb,
        title: Lb,
        "aria-label": Lb,
        "data-pad-focusable": !0,
        className: Sb()("CrosshairBackdropSwatch", Vb, {
          Selected: Qb
        }),
        style: Hb,
        onClick: Yb,
        children: rb
      })
    }

    function vY(bb) {
      let {
        backdrop: Lb,
        onChange: Qb,
        game: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)();
      return (0, wb.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Vb("crosshairSettings:background"),
        children: [Yb && (0, wb.jsx)(nY, {
          label: Vb("crosshairSettings:bg_game"),
          selected: Yb.selected,
          onClick: Yb.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, wb.jsx)(rb.b, {
            name: "cube"
          })
        }), qY.map((bb => (0, wb.jsx)(nY, {
          label: Vb(`crosshairSettings:bg_${bb}`),
          selected: !(null !== Yb && void 0 !== Yb && Yb.selected) && bb === Lb,
          style: yY(bb),
          onClick: () => {
            Qb(bb)
          }
        }, bb)))]
      })
    }

    function RY(bb) {
      let {
        settings: Lb,
        touch: Qb,
        backdrop: Yb,
        onChange: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), rb = function(bb) {
        var Lb;
        return null !== (Lb = DY.find((Lb => (0, eY.o)(Lb.settings, bb, UY)))) && void 0 !== Lb ? Lb : null
      }(Lb);
      return (0, wb.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Hb("crosshairSettings:presets"),
        children: DY.map((bb => {
          const fb = (null === rb || void 0 === rb ? void 0 : rb.id) === bb.id;
          return (0, wb.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": fb,
            "data-pad-focusable": !0,
            className: Sb()("CrosshairPreset", {
              Selected: fb
            }),
            onClick: () => {
              Vb(function(bb, Lb) {
                return {
                  ...Lb.settings,
                  growOnClick: bb.growOnClick,
                  forGuns: bb.forGuns
                }
              }(Lb, bb))
            },
            children: [(0, wb.jsx)("div", {
              className: "CrosshairPresetStage",
              style: yY(Yb),
              children: (0, wb.jsx)(ZY.c, {
                settings: bb.settings,
                touch: Qb,
                inPreview: !0
              })
            }), (0, wb.jsx)("div", {
              className: "CrosshairPresetName",
              children: Hb(`crosshairSettings:preset_${bb.id}`)
            })]
          }, bb.id)
        }))
      })
    }
    var dY = Qb(2091);

    function bV(bb, Lb) {
      const [Qb, Vb] = (0, Yb.useState)(!1), Hb = () => {
        Vb(!1)
      }, [Sb, rb] = (0, Yb.useState)(!1), fb = (0, Yb.useRef)({
        growOnClick: bb.growOnClick,
        forGuns: bb.forGuns
      });
      (0, Yb.useEffect)((() => {
        const Lb = fb.current;
        fb.current = {
          growOnClick: bb.growOnClick,
          forGuns: bb.forGuns
        }, (bb.growOnClick && !Lb.growOnClick || bb.forGuns && !Lb.forGuns) && rb(!0)
      }), [bb.growOnClick, bb.forGuns]), (0, Yb.useEffect)((() => {
        if (!Sb) return;
        const bb = setTimeout((() => {
          rb(!1)
        }), 600);
        return () => {
          clearTimeout(bb)
        }
      }), [Sb]);
      const mb = Qb || Sb;
      return {
        view: {
          pressed: mb,
          spread: mb && bb.forGuns && !bb.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: bb => {
            !bb.target.closest(Lb) && (0, dY.d)(bb.currentTarget, bb.pointerId) && Vb(!0)
          },
          onPointerUp: Hb,
          onPointerCancel: Hb,
          onLostPointerCapture: Hb
        }
      }
    }

    function LV(bb) {
      let {
        settings: Lb,
        touch: Qb,
        backdrop: Yb,
        className: Vb,
        children: Hb,
        label: rb
      } = bb;
      const fb = bV(Lb, ".CrosshairStageControls");
      return (0, wb.jsxs)("div", {
        className: Sb()("CrosshairStage", Vb),
        style: yY(Yb),
        ...fb.handlers,
        children: [(0, wb.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": rb,
          children: (0, wb.jsx)(ZY.c, {
            settings: Lb,
            touch: Qb,
            inPreview: !0,
            ...fb.view
          })
        }), Hb]
      })
    }
    const QV = "crosshairFullScreen";

    function YV(bb) {
      let {
        settings: Lb,
        touch: Qb,
        backdrop: Hb,
        onBackdrop: mb,
        inGame: Fb,
        onChange: Xb,
        onClose: Gb
      } = bb;
      const {
        t: Tb
      } = (0, fb.F)(), kb = (0, Yb.useRef)(null);
      (0, OY.o)("popup", kb, Gb),
      function(bb) {
        const Lb = (0, Yb.useRef)(bb);
        Lb.current = bb, (0, Yb.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [QV]: !0
          }, "");
          let bb = !1;
          const Qb = () => {
            bb = !0, Lb.current()
          };
          return window.addEventListener("popstate", Qb), () => {
            var Lb;
            window.removeEventListener("popstate", Qb), !bb && null !== (Lb = window.history.state) && void 0 !== Lb && Lb[QV] && window.history.back()
          }
        }), [])
      }(Gb);
      const ib = (0, Yb.useRef)(Gb);
      ib.current = Gb, (0, Yb.useEffect)((() => {
        function bb(bb) {
          "Escape" === bb.key && (bb.stopPropagation(), ib.current())
        }
        return window.addEventListener("keydown", bb, !0), () => {
          window.removeEventListener("keydown", bb, !0)
        }
      }), []);
      const ab = bV(Lb, ".CrosshairFullScreenPanel"),
        [lb, Nb] = (0, Yb.useState)(!0),
        sb = lb && Fb;
      (0, Yb.useEffect)((() => {
        if (sb) return Kb.c.set({
          crosshairGameView: !0
        }), () => {
          Kb.c.set({
            crosshairGameView: !1
          })
        }
      }), [sb]);
      const [xb, zb] = (0, Yb.useState)(!0);
      return (0, Vb.createPortal)((0, wb.jsxs)("div", {
        ref: kb,
        className: "CrosshairFullScreen",
        style: sb ? void 0 : yY(Hb),
        ...ab.handlers,
        children: [(0, wb.jsx)(ZY.c, {
          settings: Lb,
          touch: Qb,
          inEditor: !0,
          ...ab.view
        }), (0, wb.jsxs)("div", {
          className: Sb()("CrosshairFullScreenPanel", {
            Collapsed: !xb
          }),
          children: [(0, wb.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, wb.jsx)(vY, {
              backdrop: Hb,
              onChange: bb => {
                Nb(!1), mb(bb)
              },
              game: Fb ? {
                selected: sb,
                onSelect: () => {
                  Nb(!0)
                }
              } : void 0
            }), (0, wb.jsx)(Ab.ab, {
              className: "CrosshairPanelToggle",
              ariaLabel: Tb(xb ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                zb(!xb)
              },
              children: (0, wb.jsx)(rb.b, {
                name: xb ? "caret-up" : "pen"
              })
            }), (0, wb.jsx)(Ab.e, {
              className: "CrosshairFullScreenDone",
              onClick: Gb,
              padDefaultFocus: !0,
              children: Tb("crosshairSettings:done")
            })]
          }), xb && (0, wb.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, wb.jsx)(RY, {
              settings: Lb,
              touch: Qb,
              backdrop: Hb,
              onChange: Xb
            }), (0, wb.jsx)(EY, {
              settings: Lb,
              onChange: Xb
            })]
          })]
        })]
      }), document.body)
    }
    var VV = Qb(4687),
      HV = Qb(36766);

    function SV(bb) {
      let {
        settings: Lb,
        onChange: Qb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = (0, HV.g)(Lb), [mb, Fb] = (0, VV.k)(), [Xb, Gb] = (0, Yb.useState)(!1), Tb = (0, Yb.useRef)(null), [kb, ib] = (0, VV.k)(), [ab, lb] = (0, Yb.useState)(!1);
      return (0, wb.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, wb.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, wb.jsxs)(Ab.ab, {
            className: Sb()("CrosshairCopy", {
              ActiveSecondaryButton: mb
            }),
            onClick: () => {
              (0, VV.g)(Hb, {
                useShareSheet: !1,
                onOutcome: bb => {
                  Gb("failed" === bb), "copied" === bb && Fb()
                }
              })
            },
            children: [(0, wb.jsx)(rb.b, {
              name: mb ? "check" : "copy"
            }), " ", Vb(mb ? "general:copied" : "crosshairSettings:copy")]
          }), (0, wb.jsx)(gb.d, {
            className: "CrosshairPaste",
            domRef: Tb,
            ariaLabel: Vb("crosshairSettings:paste"),
            placeholderText: Vb("crosshairSettings:paste"),
            onValueChange: bb => {
              const Lb = (0, HV.c)(bb);
              lb(!Lb && bb.trim().length >= HV.b), Lb && (Qb(Lb), Tb.current.value = "", ib())
            }
          })]
        }), Xb && (0, wb.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Hb,
          "aria-label": Vb("crosshairSettings:copy"),
          onFocus: bb => {
            bb.currentTarget.select()
          }
        }), (0, wb.jsxs)("div", {
          "aria-live": "polite",
          children: [ab && (0, wb.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Vb("crosshairSettings:pasteInvalid")
          }), kb && !ab && (0, wb.jsx)("div", {
            className: "CrosshairShareNote",
            children: Vb("crosshairSettings:applied")
          })]
        })]
      })
    }
    var rV = Qb(36775);
    let fV = "sky";

    function mV(bb) {
      let {
        showing: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), {
        isTouchScreen: Vb,
        gameState: Hb,
        clientEscMenuOptions: Sb
      } = (0, Kb.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), mb = (0, rV.k)(), [Fb, Xb] = (0, Yb.useState)(fV), Gb = bb => {
        fV = bb, Xb(bb)
      }, [Tb, kb] = (0, Yb.useState)(!1);
      return (0, Yb.useEffect)((() => {
        Lb || kb(!1)
      }), [Lb]), (0, wb.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, wb.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, wb.jsx)(LV, {
            className: "CrosshairPreviewStage",
            settings: mb,
            touch: Vb,
            backdrop: Fb,
            label: Qb("crosshairSettings:preview"),
            children: (0, wb.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, wb.jsx)(vY, {
                backdrop: Fb,
                onChange: Gb
              }), (0, wb.jsxs)(Ab.ab, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  kb(!0)
                },
                children: [(0, wb.jsx)(rb.b, {
                  name: "expand"
                }), " ", Qb("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, wb.jsx)("div", {
          className: "SettingBox",
          children: (0, wb.jsx)(RY, {
            settings: mb,
            touch: Vb,
            backdrop: Fb,
            onChange: rV.e
          })
        }), (0, wb.jsx)(SV, {
          settings: mb,
          onChange: rV.e
        }), Vb && (0, wb.jsx)(gY.d, {
          note: (0, PY.c)(Vb, Sb.touchActionButtons) ? Qb("crosshairSettings:touchNote") : void 0
        }), (0, wb.jsx)(EY, {
          settings: mb,
          onChange: rV.e
        }), Tb && (0, wb.jsx)(YV, {
          settings: mb,
          touch: Vb,
          backdrop: Fb,
          onBackdrop: Gb,
          inGame: "inGame" === Hb,
          onChange: rV.e,
          onClose: () => {
            kb(!1)
          }
        })]
      })
    }
    var AV = Qb(11051),
      FV = Qb(1758),
      wV = Qb(7023),
      XV = Qb(36778),
      GV = Qb(5713),
      TV = Qb(2370),
      kV = Qb(36786),
      iV = Qb(11163),
      aV = Qb(1207);
    const lV = (0, Yb.memo)((function() {
      const {
        clientEscMenuOptions: bb
      } = (0, Kb.m)(["clientEscMenuOptions"]), {
        recording: Lb,
        clipping: Qb,
        hasClipBuffer: Vb
      } = (0, kQ.g)("replayRecorder"), Hb = (0, kQ.f)("connectedGame", (bb => bb.replay)), rb = (0, GV.g)(), fb = !1 === (0, lb.j)("canRecordReplays"), mb = !(0, kV.i)();
      (0, Yb.useEffect)((() => {
        xb.gameBridge.send("setRecorderPrefs", {
          clipping: bb.enableClipping,
          clipSeconds: bb.clipDurationSeconds
        })
      }), [bb.enableClipping, bb.clipDurationSeconds]);
      const Fb = rb || Hb,
        Xb = !Fb && !fb && !mb,
        Gb = Lb || Xb,
        Tb = Xb,
        kb = Tb && Qb && !Lb;

      function ib() {
        Gb && xb.gameBridge.send("toggleRecording", null)
      }
      return (0, wb.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, wb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, wb.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Lb ? (0, wb.jsxs)(wb.Fragment, {
              children: [(0, wb.jsxs)(Ab.S, {
                className: "ReplayViewerCategoryButton",
                onClick: ib,
                disabled: !Gb,
                children: [(0, wb.jsx)("span", {
                  children: "Stop Recording"
                }), (0, wb.jsx)(TV.b, {
                  noaAction: "recordGame"
                })]
              }), (0, wb.jsx)(XV.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, wb.jsxs)(Ab.e, {
              className: "ReplayViewerCategoryButton",
              onClick: ib,
              disabled: !Gb,
              children: [(0, wb.jsx)("span", {
                children: "Start Recording"
              }), (0, wb.jsx)(TV.b, {
                noaAction: "recordGame"
              })]
            })
          }), mb && (0, wb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: iV.e.appCantSave.text
          }), fb && !mb && (0, wb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Fb && !Lb && !mb && (0, wb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, wb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, wb.jsx)(eb.c, {
            label: "Enable clipping",
            checked: bb.enableClipping,
            disabled: !Tb,
            onClick: function(bb) {
              Tb && Kb.c.setClientEscMenuOptions({
                enableClipping: bb
              })
            },
            className: Sb()({
              SettingBoxDisabled: !Tb
            })
          }), (0, wb.jsx)(eb.j, {
            name: "Clip duration (seconds)",
            min: aV.i,
            max: aV.g,
            step: aV.d,
            initValue: bb.clipDurationSeconds,
            onChange: function(bb) {
              Kb.c.setClientEscMenuOptions({
                clipDurationSeconds: bb
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Tb || !bb.enableClipping
          })]
        }), (0, wb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, wb.jsxs)(Ab.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              kb && xb.gameBridge.send("saveClip", null)
            },
            disabled: !kb,
            children: [(0, wb.jsx)("span", {
              children: "Record clip"
            }), (0, wb.jsx)(TV.b, {
              noaAction: "recordClip"
            })]
          }), bb.enableClipping && !Vb && Tb && !Lb && (0, wb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Lb && (0, wb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, wb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, wb.jsxs)(Ab.e, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, GV.d)(!0), Kb.c.set({
                openEverythingMenuName: null
              })
            },
            disabled: rb,
            children: [(0, wb.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, wb.jsx)(TV.b, {
              noaAction: "replayViewerOpen"
            })]
          }), rb && (0, wb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, wb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, wb.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, wb.jsx)("iframe", {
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
    var NV = Qb(4495);

    function sV() {
      return Promise.all([Qb.e(100), Qb.e(163), Qb.e(161), Qb.e(157)]).then((() => Qb(45173))).then((bb => ({
        default: bb.ShaderPackCategory
      })), (bb => (console.error("Failed to load the shader pack settings", bb), {
        default: xV
      })))
    }

    function xV() {
      const {
        t: bb
      } = (0, fb.F)();
      return (0, wb.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: bb("shaderPack:tabLoadFailed")
      })
    }
    var zV = Qb(1744),
      PV = Qb(885);
    const gV = /party\s*voice/i;
    let JV = !1;

    function eV(bb) {
      return Object.keys(bb).some((bb => bb.startsWith("__reactFiber$")))
    }
    const KV = ".MenuSideBarBody, .MenuSideBarSection";

    function pV(bb) {
      var Lb;
      return (null !== (Lb = bb.textContent) && void 0 !== Lb ? Lb : "").replace(/\s+/g, " ").trim()
    }

    function MV(bb) {
      for (const Lb of function(bb) {
          const Lb = new Set;
          for (const Qb of bb.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Lb.add(Qb);
          for (const Qb of [bb, ...bb.querySelectorAll(KV)])
            for (const bb of Qb.children) Lb.add(bb);
          return [...Lb]
        }(bb))
        if (!eV(Lb) || !Lb.matches(KV) && gV.test(pV(Lb))) return Lb;
      return null
    }

    function oV(bb) {
      return bb.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const jV = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function IV(bb) {
      const Lb = document.createTreeWalker(bb, NodeFilter.SHOW_TEXT, {
        acceptNode: bb => {
          var Lb, Qb;
          return jV.has(null !== (Lb = null === (Qb = bb.parentElement) || void 0 === Qb ? void 0 : Qb.tagName.toUpperCase()) && void 0 !== Lb ? Lb : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Hb = Lb.nextNode(); null !== Hb; Hb = Lb.nextNode()) {
        var Qb;
        const bb = (null !== (Qb = Hb.textContent) && void 0 !== Qb ? Qb : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== bb) {
          var Yb, Vb;
          return (null !== (Yb = null === (Vb = bb.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Vb ? void 0 : Vb[0]) && void 0 !== Yb ? Yb : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function EV(bb, Lb) {
      const Qb = oV(Lb).slice(0, 40) || "blank";
      return `${(oV(bb.toLowerCase())||"none").slice(0,Math.max(23,PV.V-1-Qb.length))}:${Qb}`.slice(0, PV.V)
    }

    function OV(bb, Lb) {
      const Qb = 10 ** Lb;
      return Math.round(bb * Qb) / Qb
    }

    function BV(bb, Lb) {
      return `${OV(bb,1)}x${OV(Lb,1)}`
    }

    function hV(bb, Lb, Qb, Yb) {
      return `${BV(bb,Lb)}+${OV(Qb,1)}+${OV(Yb,1)}`
    }

    function tV() {
      var bb, Lb;
      const Qb = [`inner ${BV(window.innerWidth,window.innerHeight)}`, `screen ${BV(window.screen.width,window.screen.height)}`],
        Yb = window.visualViewport;
      Yb && Qb.push(`visual ${hV(Yb.width,Yb.height,Yb.offsetLeft,Yb.offsetTop)}@${OV(Yb.scale,2)}`), Qb.push(`dpr ${OV(window.devicePixelRatio,2)}`, "fullscreen " + ((0, TQ.s)() ? "yes" : "no"));
      const Vb = null === (bb = window.screen.orientation) || void 0 === bb ? void 0 : bb.type;
      Vb && Qb.push(`orientation ${Vb}`);
      const Hb = null !== (Lb = document.getElementById("wasm-game-canvas")) && void 0 !== Lb ? Lb : document.getElementById("noa-canvas");
      if (Hb) {
        const bb = Hb.getBoundingClientRect(),
          Lb = "hidden" === getComputedStyle(Hb).visibility ? " hidden" : "";
        Qb.push(`canvas ${hV(bb.width,bb.height,bb.left,bb.top)}${Lb}`)
      } else Qb.push("canvas none");
      return Qb.join(" ")
    }
    let CV = null;
    const qV = ["bug", "feedback"],
      uV = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      cV = ["idea", "balance", "like", "dislike", "other"],
      yV = {
        bug: uV,
        feedback: cV
      },
      WV = ["minor", "moderate", "urgent"];
    const DV = ["image/png", "image/jpeg", "image/webp"],
      UV = [...DV, "video/mp4", "video/webm"];
    const ZV = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      nV = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var vV = Qb(36791),
      RV = Qb(1497);
    const dV = 1024 * Number.parseInt("32KB", 10),
      bH = ["recentErrors", "deviceLines"];

    function LH(bb) {
      var Lb;
      return (new TextEncoder).encode(null !== (Lb = JSON.stringify(bb)) && void 0 !== Lb ? Lb : "").length
    }

    function QH(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var bb, Lb;
          const Qb = null !== (bb = null === (Lb = Ib.userContextManager.peekCurrentUserContext()) || void 0 === Lb ? void 0 : Lb.getMetricsCookies()) && void 0 !== bb ? bb : null;
          return dV - (null === Qb ? 4096 : LH(Qb) + 512)
        }(),
        Qb = bb;
      for (const Yb of bH) {
        if (LH(Qb) <= Lb) break;
        const bb = {
          ...Qb.context
        };
        delete bb[Yb], Qb = {
          ...Qb,
          context: bb
        }
      }
      return Qb
    }
    var YH = Qb(753),
      VH = Qb(424),
      HH = Qb(1854),
      SH = Qb(2113),
      rH = Qb(5120),
      fH = Qb(1676),
      mH = Qb(1080);
    async function AH(bb, Lb) {
      let Qb;
      const Yb = new Promise((bb => {
        Qb = setTimeout((() => {
          bb(!1)
        }), Lb)
      }));
      try {
        return await Promise.race([bb.then((() => !0)), Yb])
      } finally {
        clearTimeout(Qb)
      }
    }
    var FH = Qb(1066),
      wH = Qb(1682),
      XH = Qb(2242);
    async function GH(bb) {
      const Lb = ZV,
        Yb = (0, mH.d)(),
        Vb = {
          build: "" === Yb ? String(YH.e) : `${YH.e}+${Yb}`,
          client: YY.x.client,
          site: jb.siteUsed,
          userAgent: navigator.userAgent.slice(0, Lb.userAgentLength),
          language: sL.f.get().getCurrentLanguageCode()
        },
        Hb = (0, FH.peekVisitSessionId)();
      null !== Hb && (Vb.visitSessionId = Hb);
      const Sb = (0, HH.d)().route.slice(0, Lb.routeLength);
      "" !== Sb && (Vb.route = Sb), Vb.viewport = function() {
        var bb;
        return null !== (bb = CV) && void 0 !== bb ? bb : tV()
      }().slice(0, Lb.stringLength);
      const rb = (0, rH.i)();
      null !== rb && (Vb.replayRecordingId = rb);
      const fb = SH.appBridge.appHello;
      if (fb) {
        Vb.app = {
          platform: fb.platform
        };
        const bb = [fb.appVersion, "" === fb.build ? "" : `(${fb.build})`].filter(Boolean).join(" ");
        "" !== bb && (Vb.app.version = bb.slice(0, Lb.stringLength))
      }
      const mb = (0, wH.j)();
      null !== mb.renderBackend && (Vb.renderBackend = mb.renderBackend.slice(0, Lb.stringLength));
      const Ab = (0, fH.e)();
      if (null !== Ab.gameNameWithVariation) {
        Vb.game = Ab.gameNameWithVariation, null !== Ab.lobbyName && (Vb.lobby = (0, VH.F)(Ab.lobbyName) ? String(Ab.lobbyName) : "private");
        const bb = function(bb) {
          if (null !== bb) try {
            return new URL(bb).host || void 0
          } catch {
            return
          }
        }(Ab.websocketUrl);
        void 0 !== bb && (Vb.serverId = bb.slice(0, Lb.stringLength)), null !== mb.fps && (Vb.fps = Math.round(10 * mb.fps) / 10), null !== mb.pingMs && (Vb.pingMs = Math.round(mb.pingMs))
      } else void 0 !== bb && "" !== bb && (Vb.game = bb.slice(0, Lb.stringLength));
      const Fb = function() {
        const bb = ZV.recentErrorFieldLength;
        return (0, XH.m)().slice(-ZV.recentErrors).map((Lb => {
          let {
            atMs: Qb,
            kind: Yb,
            code: Vb,
            message: Hb,
            fingerprint: Sb
          } = Lb;
          const rb = {
            atMs: Math.round(Qb),
            kind: Yb.slice(0, bb),
            code: Vb.slice(0, bb),
            message: Hb
          };
          return null !== Sb && (rb.fingerprint = Sb), rb
        }))
      }();
      Fb.length > 0 && (Vb.recentErrors = Fb);
      const wb = await async function() {
        let bb;
        return await AH((async () => {
          const Lb = await Qb.e(38).then((() => Qb(36545)));
          await AH(Lb.clientHintsRead, 300), bb = Lb.debugDeviceLines().slice(0, ZV.deviceLines).map((bb => bb.slice(0, ZV.deviceLineLength)))
        })().catch((bb => {
          console.warn("The player report's device lines didn't load", bb)
        })), 1500), bb
      }();
      return void 0 !== wb && (Vb.deviceLines = wb), Vb
    }
    var TH = Qb(999),
      kH = Qb(1642);
    let iH = null,
      aH = !1,
      lH = null,
      NH = 0;
    const sH = new Set;

    function xH() {
      return !0 === iH && !aH
    }

    function zH() {
      for (const Lb of [...sH]) try {
        Lb()
      } catch (bb) {
        console.warn("A player report listener threw", bb)
      }
    }

    function PH() {
      return null !== lH || null !== iH || performance.now() < NH || (lH = (0, kH.g)(TH.z).catch((bb => (console.warn("The player reports flag couldn't be read", bb), null))).then((bb => {
        if (lH = null, null === bb) return void(NH = performance.now() + 6e4);
        const Lb = xH();
        iH = bb, xH() !== Lb && zH()
      }))), xH()
    }

    function gH(bb) {
      const {
        maxAttachments: Lb,
        contentTypes: Qb
      } = function(bb) {
        return bb ? {
          maxAttachments: 2,
          contentTypes: DV
        } : {
          maxAttachments: 5,
          contentTypes: UV
        }
      }(bb);
      return {
        maxFiles: Lb,
        contentTypes: Qb,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function JH() {
      return gH(function() {
        var bb;
        const Lb = null === (bb = Ib.userContextManager.peekCurrentUserContext()) || void 0 === bb ? void 0 : bb.signedInAccountId();
        return void 0 === Lb || null === Lb
      }())
    }

    function eH(bb, Lb) {
      let {
        kind: Qb,
        category: Yb,
        severity: Vb,
        text: Hb,
        files: Sb
      } = bb;
      if (!(Qb in yV)) return "invalid";
      if (!yV[Qb].includes(Yb)) return "badCategory";
      if (! function(bb, Lb) {
          return void 0 === Lb || null === Lb ? "bug" !== bb : WV.includes(Lb)
        }(Qb, Vb)) return "badSeverity";
      if (Hb.length < Lb.minTextLength) return "textTooShort";
      if (Hb.length > Lb.maxTextLength) return "textTooLong";
      if (Sb.length > Lb.maxFiles) return "tooManyAttachments";
      for (const rb of Sb) {
        if (!Lb.contentTypes.includes(rb.type)) return "attachmentTypeNotAllowed";
        if (rb.size < 1) return "invalid";
        if (rb.size > Lb.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function KH(bb, Lb) {
      const Qb = new Set,
        Yb = new Set;
      return await Promise.all(bb.map((async bb => {
        const Vb = Lb[bb.index];
        void 0 === Vb || Yb.has(bb.index) || (Yb.add(bb.index), await async function(bb, Lb) {
          try {
            const Qb = await fetch(bb.uploadUrl, {
                method: "PUT",
                headers: bb.headers,
                body: Lb,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, RV.w)(vV.t + (0, vV.v)(Lb.size))
              }),
              Yb = Qb.ok || 412 === Qb.status;
            return Yb || console.warn(`A player report attachment's upload was answered ${Qb.status}`), Yb
          } catch (Qb) {
            return console.warn("A player report attachment didn't upload", Qb instanceof Error ? Qb.name : ""), !1
          }
        }(bb, Vb) && Qb.add(bb.index))
      }))), Lb.flatMap(((bb, Lb) => Qb.has(Lb) ? [] : [Lb]))
    }

    function pH(bb) {
      if (!(bb instanceof Rb.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === bb.httpCode) {
        const Lb = bb.responseBody,
          Qb = function(bb) {
            return "string" === typeof bb && nV.includes(bb)
          }(null === Lb || void 0 === Lb ? void 0 : Lb.reason) ? Lb.reason : "invalid";
        return "disabled" === Qb ? (function() {
          const bb = xH();
          aH = !0, bb && zH()
        }(), {
          ok: !1,
          reason: Qb
        }) : "rateLimited" === Qb ? {
          ok: !1,
          reason: Qb
        } : {
          ok: !1,
          reason: "refused",
          refusal: Qb
        }
      }
      return 429 === bb.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === bb.httpCode || 400 === bb.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function MH(bb) {
      return (0, Ib.postJsonWithMetricsCookiesAndJsonResponse)(`${nL.clientSideServerUrls.indexUrl}/index/player-report/submit`, bb, {
        retries: 0
      })
    }
    async function oH(bb) {
      try {
        if (!1 === iH || aH) return {
          ok: !1,
          reason: "disabled"
        };
        const Qb = {
            ...bb,
            text: bb.text.trim(),
            files: [...bb.files]
          },
          Yb = eH(Qb, JH());
        if (null !== Yb) return {
          ok: !1,
          reason: "refused",
          refusal: Yb
        };
        const Vb = Qb.files.map((bb => ({
            contentType: bb.type,
            byteLength: bb.size
          }))),
          Hb = await GH(Qb.game).catch((bb => (console.warn("A player report's context couldn't be read", bb), {}))),
          Sb = {
            kind: Qb.kind,
            category: Qb.category,
            text: Qb.text,
            attachments: Vb,
            context: Hb
          };
        let rb;
        void 0 !== Qb.severity && (Sb.severity = Qb.severity);
        try {
          rb = await async function(bb) {
            const Lb = QH(bb);
            try {
              return await MH(Lb)
            } catch (Qb) {
              const Yb = QH(bb, 0);
              if (!(Qb instanceof Rb.c) || 413 !== Qb.httpCode || JSON.stringify(Yb) === JSON.stringify(Lb)) throw Qb;
              return await MH(Yb)
            }
          }(Sb)
        } catch (Lb) {
          return pH(Lb)
        }
        const fb = !0 === rb.attachmentsRefused,
          mb = fb ? [] : await KH(Array.isArray(rb.uploads) ? rb.uploads : [], Qb.files);
        return {
          ok: !0,
          reportId: String(rb.reportId),
          attachmentsFailed: mb.length,
          attachmentsRefused: fb
        }
      } catch (Qb) {
        return console.warn("A player report couldn't be sent", Qb instanceof Error ? Qb.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var jH = Qb(4449);
    const IH = {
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
    let EH = IH,
      OH = null,
      BH = 0;

    function hH() {
      var bb;
      const Lb = Ib.userContextManager.peekCurrentUserContextOwner();
      return null === Lb ? null : null !== (bb = Lb.signedInAccountId()) && void 0 !== bb ? bb : "guest"
    }

    function tH(bb, Lb) {
      return bb.kind === Lb.kind && bb.categories.bug === Lb.categories.bug && bb.categories.feedback === Lb.categories.feedback && bb.severities.bug === Lb.severities.bug && bb.severities.feedback === Lb.severities.feedback && bb.text === Lb.text && bb.game === Lb.game
    }

    function CH() {
      const bb = hH();
      return null !== bb && null !== OH && bb !== OH && uH(), {
        opened: EH,
        owner: null !== bb && void 0 !== bb ? bb : OH,
        confirmedSends: BH
      }
    }

    function qH(bb, Lb) {
      EH = function(bb) {
        let {
          categories: Lb,
          text: Qb,
          game: Yb
        } = bb;
        return null === Lb.bug && null === Lb.feedback && "" === Qb && "" === Yb
      }(bb) ? IH : bb, OH = null !== Lb && void 0 !== Lb ? Lb : hH()
    }

    function uH() {
      EH = IH, OH = null
    }
    const cH = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      yH = {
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
      WH = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      DH = {
        minor: "feedback:severityMinor",
        moderate: "feedback:severityModerate",
        urgent: "feedback:severityUrgent"
      },
      UH = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      ZH = 1048576;

    function nH(bb) {
      return bb.contentTypes.some((bb => bb.startsWith("video/")))
    }

    function vH(bb) {
      return {
        min: String(bb.minTextLength),
        max: String(bb.maxFiles),
        size: String(Math.floor(bb.maxFileBytes / ZH))
      }
    }
    const RH = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function dH(bb, Lb) {
      return "attachmentTypeNotAllowed" !== bb || nH(Lb) ? RH[bb] : "feedback:fileTypeImages"
    }
    var bS = Qb(5178);
    const LS = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function QS(bb) {
      var Lb;
      const Qb = null === (Lb = /\.([a-z0-9]+)$/i.exec(bb.name)) || void 0 === Lb ? void 0 : Lb[1].toLowerCase(),
        Yb = "" === bb.type && void 0 !== Qb ? LS[Qb] : void 0;
      return void 0 === Yb ? bb : new File([bb], bb.name, {
        type: Yb,
        lastModified: bb.lastModified
      })
    }

    function YS(bb, Lb) {
      return bb.contentTypes.some((bb => bb === Lb))
    }

    function VS(bb) {
      let {
        files: Lb,
        onChange: Qb,
        limits: Vb,
        disabled: Hb
      } = bb;
      const {
        t: Sb
      } = (0, fb.F)(), mb = (0, Yb.useRef)(null), [Fb, Xb] = (0, Yb.useState)(null), Gb = vH(Vb);
      return (0, wb.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, wb.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, wb.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [nH(Vb) && Sb("feedback:attachHintClips", Gb), !nH(Vb) && Sb("feedback:attachHintImages", Gb)]
          }), (0, wb.jsx)("input", {
            ref: mb,
            type: "file",
            accept: Vb.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: bb => {
              var Yb;
              const Hb = Array.from(null !== (Yb = bb.target.files) && void 0 !== Yb ? Yb : []);
              bb.target.value = "";
              const Sb = function(bb, Lb, Qb) {
                const Yb = [...bb];
                let Vb = null;
                for (const Hb of Lb.map(QS)) {
                  let bb = null;
                  YS(Qb, Hb.type) ? 0 === Hb.size ? bb = "invalid" : Hb.size > Qb.maxFileBytes ? bb = "attachmentTooLarge" : Yb.length >= Qb.maxFiles && (bb = "tooManyAttachments") : bb = "attachmentTypeNotAllowed", null === bb ? Yb.push(Hb) : Vb ??= bb
                }
                return {
                  files: Yb,
                  refusal: Vb
                }
              }(Lb, Hb, Vb);
              Xb(Sb.refusal), Qb(Sb.files)
            }
          }), (0, wb.jsx)(Ab.e, {
            className: "PlayerFeedbackAttachButton",
            disabled: Hb || Lb.length >= Vb.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, bS.g)(mb.current)
            },
            children: Sb("feedback:attach")
          })]
        }), Lb.length > 0 && (0, wb.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Lb.map(((bb, Yb) => {
            return (0, wb.jsxs)("li", {
              className: "PlayerFeedbackFile",
              children: [(0, wb.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: bb.name
              }), (0, wb.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Vb = bb.size, Vb >= ZH ? `${(Vb/ZH).toFixed(1)} MB` : `${Math.max(1,Math.round(Vb/1024))} KB`)
              }), (0, wb.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Sb("feedback:removeFile", {
                  name: bb.name
                }),
                onClick: () => {
                  Xb(null), Qb(Lb.filter(((bb, Lb) => Lb !== Yb)))
                },
                children: (0, wb.jsx)(rb.b, {
                  name: "xmark"
                })
              })]
            }, `${Yb}:${bb.name}`);
            var Vb
          }))
        }), null !== Fb && (0, wb.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Sb(dH(Fb, Vb), Gb)
        })]
      })
    }

    function HS(bb, Lb) {
      return bb.attachmentsRefused && Lb > 0 ? "feedback:sentWithoutAttachments" : bb.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
    }

    function SS(bb) {
      let {
        shown: Lb,
        onSent: Qb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), {
        gameState: Hb
      } = (0, Kb.m)(["gameState"]), Sb = JH(), [rb] = (0, Yb.useState)(CH), {
        opened: mb
      } = rb, [Fb, Xb] = (0, Yb.useState)(mb.kind), [Gb, Tb] = (0, Yb.useState)(mb.categories), [kb, ib] = (0, Yb.useState)(mb.severities), [ab, lb] = (0, Yb.useState)(mb.text), [Nb, xb] = (0, Yb.useState)(mb.game), [zb, Pb] = (0, Yb.useState)([]), [Jb, eb] = (0, Yb.useState)(!1), [pb, Mb] = (0, Yb.useState)(null), [ob, jb] = (0, Yb.useState)(0), Ib = (0, Yb.useRef)(!0), Eb = (0, Yb.useRef)(Lb);
      Eb.current = Lb;
      const Ob = (0, Yb.useRef)(!1),
        Bb = (0, Yb.useRef)(mb);
      Bb.current = {
        kind: Fb,
        categories: Gb,
        severities: kb,
        text: ab,
        game: Nb
      }, (0, Yb.useEffect)((() => () => {
        Ib.current = !1, Ob.current || function(bb, Lb) {
          Lb.confirmedSends !== BH && tH(bb, Lb.opened) || qH(bb, Lb.owner)
        }(Bb.current, rb)
      }), [rb]);
      const hb = "bug" === Fb,
        tb = Gb[Fb],
        Cb = kb[Fb],
        qb = ab.trim(),
        ub = qb.length >= Sb.minTextLength,
        cb = null !== tb && ub && !Jb,
        yb = "inGame" !== Hb,
        Wb = !(0, sb.isMobileApp)(),
        Db = vH(Sb),
        Ub = async () => {
          if (null === tb || !cb) return;
          eb(!0), Mb(null);
          const bb = Nb.trim(),
            Lb = {
              kind: Fb,
              category: tb,
              ...null === Cb ? {} : {
                severity: Cb
              },
              text: qb,
              files: zb,
              ...yb && "" !== bb ? {
                game: bb
              } : {}
            },
            Yb = Bb.current;
          let Vb;
          Ob.current = !0, qH(Yb, rb.owner);
          try {
            Vb = await oH(Lb)
          } catch (fb) {
            console.warn("The feedback form's report threw", fb), Vb = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Vb.ok) return BH++, tH(EH, Yb) && uH(), jQ.h.showMessage({
            translationKey: HS(Vb, zb.length)
          }), void Qb();
          if (!Ib.current || !Eb.current) {
            const bb = "disabled" === Vb.reason ? "feedback:disabled" : function(bb) {
              const Lb = hH();
              return tH(EH, bb) && (null === Lb || null === OH || Lb === OH)
            }(Yb) ? "feedback:failedKept" : "feedback:failed";
            jQ.h.showMessage({
              translationKey: bb
            })
          }
          if (!Ib.current) return;
          const Hb = function(bb, Lb) {
            switch (bb.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return dH(bb.refusal, Lb);
              default:
                return "feedback:failed"
            }
          }(Vb, Sb);
          Ob.current = !1, eb(!1), Mb(Hb)
        }, Zb = hb ? uV.map((bb => ({
          value: bb,
          label: Vb(yH[bb])
        }))) : cV.map((bb => ({
          value: bb,
          label: Vb(WH[bb])
        })));
      return (0, wb.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, wb.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Jb,
          children: (0, wb.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, wb.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, wb.jsx)(jH.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Vb("feedback:title"),
                options: qV.map((bb => ({
                  value: bb,
                  label: Vb(cH[bb])
                }))),
                value: Fb,
                onChange: Xb
              })
            }), (0, wb.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, wb.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Vb("feedback:type")
              }), (0, wb.jsx)(GQ.e, {
                options: Zb,
                value: null !== tb && void 0 !== tb ? tb : "",
                placeholder: Vb("feedback:chooseType"),
                disabled: Jb,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: bb => {
                  if (hb && "social" === bb.value) return jb(ob + 1), void
                  function(bb) {
                    "inGame" === bb ? (Kb.c.set({
                      openEverythingMenuName: RL.p.LOBBY_LEADERBOARD
                    }), jQ.h.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : sb.featureFlags.useSocialFeatures ? (Kb.c.set({
                      openEverythingMenuName: RL.p.SOCIAL
                    }), jQ.h.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : jQ.h.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Hb);
                  Tb(hb ? {
                    ...Gb,
                    bug: bb.value
                  } : {
                    ...Gb,
                    feedback: bb.value
                  })
                }
              }, `${Fb}-${ob}`)]
            }), (0, wb.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, wb.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Vb("feedback:howBad")
              }), (0, wb.jsx)(jH.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Vb("feedback:howBad"),
                options: WV.map((bb => ({
                  value: bb,
                  label: Vb(DH[bb])
                }))),
                value: Cb,
                onChange: bb => {
                  ib({
                    ...kb,
                    [Fb]: bb
                  })
                }
              })]
            }), yb && (0, wb.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, wb.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Vb("general:game")
              }), (0, wb.jsx)(gb.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: mb.game,
                placeholderText: Vb("feedback:gamePlaceholder"),
                ariaLabel: Vb("feedback:gamePlaceholder"),
                onValueChange: xb
              })]
            }), (0, wb.jsx)(gb.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Sb.maxTextLength,
              defaultValue: mb.text,
              placeholderText: Vb(UH[Fb]),
              ariaLabel: Vb(UH[Fb]),
              onValueChange: lb
            }), (0, wb.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, wb.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!ub && Vb("feedback:tooShort", Db), ub && null === tb && Vb("feedback:chooseTypeToSend")]
              }), (0, wb.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${ab.length} / ${Sb.maxTextLength}`
              })]
            }), Wb && (0, wb.jsx)(VS, {
              files: zb,
              onChange: Pb,
              limits: Sb,
              disabled: Jb
            }), hb && (0, wb.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Vb("feedback:playerReportNote")
            })]
          })
        }), null !== pb && (0, wb.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Vb(pb, Db)
        }), (0, wb.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, wb.jsx)(Ab.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Ub()
            },
            disabled: !cb,
            loading: Jb,
            children: Vb("feedback:send")
          })
        })]
      })
    }

    function rS(bb) {
      let {
        showing: Lb
      } = bb;
      const [Qb, Vb] = (0, Yb.useState)(0);
      return (0, Yb.useEffect)((() => {
        Lb && function() {
          try {
            CV = tV()
          } catch (bb) {
            CV = null, console.warn("The player report's viewport wasn't read", bb)
          }
        }()
      }), [Lb]), (0, wb.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, wb.jsx)(SS, {
          shown: Lb,
          onSent: () => {
            Vb((bb => bb + 1))
          }
        }, Qb)
      })
    }

    function fS() {
      const [bb, Lb] = (0, Yb.useState)(PH);
      return (0, Yb.useEffect)((() => {
        const bb = () => {
          Lb(PH())
        };
        return bb(), Qb = bb, sH.add(Qb), () => {
          sH.delete(Qb)
        };
        var Qb
      }), []), bb
    }
    const mS = (0, Yb.lazy)((() => Qb.e(346).then((() => Qb(45160))).then((bb => ({
        default: bb.BloxdInformation
      }))))),
      AS = (0, Yb.lazy)(sV);

    function FS(bb) {
      return bb ? "general" : "account"
    }
    const wS = new Map,
      XS = (0, Yb.memo)((function(bb) {
        let {
          show: Lb,
          setBeforeResumeCallback: Qb
        } = bb;
        (0, Nb.e)();
        const {
          gameState: Vb,
          openSettingsCategory: Hb
        } = (0, Kb.m)(["gameState", "openSettingsCategory"]), {
          userContext: Sb
        } = (0, ab.e)(), {
          t: mb
        } = (0, fb.F)(), Fb = (0, ib.d)(), Xb = fS(), Gb = (0, lb.j)("minChunkAddDist"), Tb = "inGame" === Vb, [gb, Jb] = (0, Yb.useState)(FS(Tb)), [eb, pb] = (0, Yb.useState)(null), [ob, Ib] = (0, Yb.useState)([]), Eb = (0, Yb.useRef)(function() {
          const bb = new Date,
            Lb = 6 * (bb.getMonth() + bb.getDate()) % RL.A.length;
          return [...RL.A, ...RL.A].slice(Lb, Lb + 6)
        }()), Ob = (0, Yb.useRef)(null), Bb = (0, Yb.useRef)(null), hb = (0, PQ.h)(FV.i, (0, FV.d)()), tb = Object.keys(NV.c).filter((bb => {
          switch (bb) {
            case "replayViewer":
              return Tb;
            case "developerTools":
              return Sb.playerHasRank("developer") || !1;
            case "texturePack":
              return sb.featureFlags.settings.canChangeTexturePack;
            case "FG":
              return sb.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return sb.featureFlags.useSocialFeatures || null !== Sb.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== jb.siteUsed;
            case "controller":
              return sb.featureFlags.useControllerSupport && (hb || "controller" === gb);
            case "feedback":
              return Xb;
            default:
              return !0
          }
        }));
        (0, PQ.d)("toggleFullCoordinateOverlay", (() => {
          const bb = mY("showCoordinates") && mY("showChunkCoordinates") && mY("showFPS");
          XY("showCoordinates", !bb), XY("showChunkCoordinates", !bb), XY("showFPS", !bb), Fb()
        })), (0, PQ.d)("updatedChunkLoadDist", (() => {
          Fb()
        })), (0, Yb.useEffect)((() => {
          if (pb(null), null === Kb.c.get("openSettingsCategory")) {
            const bb = (0, zV.m)() ? wS.get(Tb) : void 0;
            Jb(bb && tb.includes(bb) ? bb : FS(Tb))
          }
        }), [Lb]), (0, Yb.useEffect)((() => {
          if (Lb && Bb.current) return function(bb) {
            if (JV) return () => {};
            let Lb = null,
              Qb = null;
            const Yb = () => {
                var bb;
                null !== Qb && (clearTimeout(Qb), Qb = null), null === (bb = Lb) || void 0 === bb || bb.disconnect(), Lb = null
              },
              Vb = () => {
                const Lb = MV(bb);
                null !== Lb && (JV = !0, Yb(), (0, cL.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: EV(window.location.hostname, IV(Lb))
                }))
              };
            return Qb = setTimeout((() => {
              Qb = null, Vb(), JV || (Lb = new MutationObserver(Vb), Lb.observe(bb, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Yb
          }(Bb.current)
        }), [Lb]), (0, Yb.useEffect)((() => {
          null !== Hb && (Jb(Hb), wS.set(Tb, Hb), Kb.c.set({
            openSettingsCategory: null
          }))
        }), [Hb, Tb]), (0, Yb.useLayoutEffect)((() => {
          Ob.current && (Ob.current.scrollTop = 0)
        }), [gb, Lb]), (0, Yb.useEffect)((() => {
          "updateLog" === gb && (0, Pb.d)().then(Ib)
        }), [gb]), (0, Yb.useEffect)((() => {
          if ((0, vQ.I)(Gb)) return;
          const [bb, Lb] = (0, HY.g)(), [Qb, Yb] = (0, cQ.e)(Gb), Vb = (0, VY.f)(Gb[0], bb, Qb), Hb = (0, VY.f)(Gb[1], Lb, Yb);
          xb.gameBridge.send("setChunkAddDistance", {
            horizontal: Vb,
            vertical: Hb
          })
        }), [Gb]);
        const Cb = (0, Yb.useCallback)((async () => {
          eb && (await eb(), pb(null))
        }), [eb]);

        function qb() {
          Kb.c.set({
            openEverythingMenuName: null
          })
        }
        return (0, Yb.useEffect)((() => {
          Qb((() => Cb))
        }), [Cb, Qb]), (0, wb.jsxs)("div", {
          className: "SettingsMenu Menu",
          style: Lb ? {} : {
            display: "none"
          },
          children: [(0, wb.jsx)(kb, {
            columnRef: Bb,
            shown: Lb,
            items: tb.map((bb => {
              const Lb = NV.c[bb].icon;
              return {
                id: bb,
                faIcon: "string" === typeof Lb ? Lb : void 0,
                iconElement: "string" === typeof Lb ? void 0 : (0, wb.jsx)(Lb, {}),
                title: mb(NV.c[bb].displayName),
                redDot: !1
              }
            })),
            selectedItemId: gb,
            onClick: bb => {
              !async function(bb) {
                await Cb(), Jb(bb), wS.set(Tb, bb)
              }(bb)
            }
          }), (0, wb.jsxs)("div", {
            ref: Ob,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === gb && (0, wb.jsx)(FQ, {
              showing: Lb,
              inGame: Tb
            }), "general" === gb && (0, wb.jsx)(sQ, {
              inGame: Tb
            }), "audio" === gb && (0, wb.jsx)(xQ, {}), "notifications" === gb && (0, wb.jsx)(uQ, {}), "graphics" === gb && (0, wb.jsx)(xY, {
              minChunkAddDist: null !== Gb && void 0 !== Gb ? Gb : [2, 2],
              getValue: mY,
              onChange: XY,
              setApplySettingsCallback: pb
            }), "controls" === gb && (0, wb.jsx)(zY.f, {}), "crosshair" === gb && (0, wb.jsx)(mV, {
              showing: Lb
            }), "controller" === gb && sb.featureFlags.useControllerSupport && (0, wb.jsx)(AV.d, {}), sb.featureFlags.settings.canChangeTexturePack && "texturePack" === gb && (0, wb.jsx)(wV.e, {
              setApplySettingsCallback: pb
            }), sb.featureFlags.settings.canUseShaderPacks && "FG" === gb && (0, wb.jsx)(Yb.Suspense, {
              fallback: null,
              children: (0, wb.jsx)(AS, {
                setApplySettingsCallback: pb
              })
            }), "updateLog" === gb && (0, wb.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, wb.jsx)("div", {
                className: "UpdateLogsContainer",
                children: ob.map(((bb, Lb) => (0, wb.jsx)(zb.c, {
                  updateLog: bb,
                  index: Lb,
                  close: qb
                }, Lb)))
              })
            }), "information" === gb && (0, wb.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, wb.jsx)(Yb.Suspense, {
                fallback: null,
                children: (0, wb.jsx)(mS, {})
              })
            }), "alternativeDomains" === gb && (0, wb.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, wb.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: mb("settingsMenu:unblockedDomainsDescription")
              }), (0, wb.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Eb.current.map((bb => (0, wb.jsxs)(Ab.e, {
                  onClick: () => {
                    window.open(`https://${bb}`)
                  },
                  children: [(0, wb.jsx)(rb.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", bb]
                }, bb)))
              })]
            }), "replayViewer" === gb && (0, wb.jsx)(lV, {}), "developerTools" === gb && (0, wb.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, wb.jsx)(Mb, {
                setApplySettingsCallback: pb
              })
            }), "feedback" === gb && (0, wb.jsx)(rS, {
              showing: Lb
            }), null !== eb && (0, wb.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, wb.jsx)(Ab.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: Cb,
                children: mb("general:apply")
              })
            })]
          })]
        })
      }));
    var GS = Qb(4329),
      TS = Qb(1948),
      kS = Qb(2887),
      iS = Qb(5863);
    const aS = (0, Yb.lazy)((() => Promise.resolve().then((() => Qb(6291))).then((bb => (bb.needGameClientAfterPaint(), (0, GS.c)((bb => bb.loadCharacterCustomisationUI()), (bb => bb.CharacterCustomisationUI))))))),
      lS = "openCustomisationTab";

    function NS(bb) {
      var Lb, Qb, Vb;
      let {
        show: Hb
      } = bb;
      const {
        userContext: Sb
      } = (0, ab.e)(), rb = (0, fL.usePurchasesAllowed)(), fb = (0, Yb.useRef)(null);
      var mb, Ab;
      Sb !== Ib.NULL_USER_CONTEXT && (null === (Lb = fb.current) || void 0 === Lb ? void 0 : Lb.whamm) !== Sb.whamm && (fb.current = {
        whamm: Sb.whamm,
        mountKey: (null !== (mb = null === (Ab = fb.current) || void 0 === Ab ? void 0 : Ab.mountKey) && void 0 !== mb ? mb : -1) + 1
      });
      const [Fb, Xb] = (0, Yb.useState)("characters");
      if ((0, PQ.d)(lS, Xb), !Hb) return null;
      const Gb = null !== (0, TS.i)(Date.now()),
        Tb = Sb.getOwnedCosmeticPacks(),
        ib = RL.Vb.filter((bb => "pet" === bb || "aura" === bb || "hands" === bb || "walk" === bb ? Gb || (0, kS.t)(bb).some((Lb => Lb !== `${bb}_none` && (0, kS.H)(bb, Lb, Tb))) : "cape" !== bb && "nameColour" !== bb || ((0, Db.d)(Sb.getPlayerRanks()) || rb || "cape" === bb && (0, kS.t)(bb).some((Lb => !(0, kS.w)(bb, Lb) && (0, kS.H)(bb, Lb, Tb)))))).map((bb => ({
          id: bb,
          faIcon: RL.G[bb],
          title: RL.I[bb],
          redDot: !1
        })));
      return (0, wb.jsxs)("div", {
        className: "Menu CharCustomisation",
        children: [(0, wb.jsx)(kb, {
          items: ib,
          selectedItemId: Fb,
          onClick: bb => {
            Xb(bb)
          }
        }), (0, wb.jsx)("div", {
          className: "MenuBody",
          children: (0, wb.jsx)(Yb.Suspense, {
            fallback: (0, wb.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, wb.jsx)(Jb.c, {})
            }),
            children: (0, wb.jsx)(aS, {
              selectedTab: Fb,
              noWebGlFallback: xS
            }, null !== (Qb = null === (Vb = fb.current) || void 0 === Vb ? void 0 : Vb.mountKey) && void 0 !== Qb ? Qb : 0)
          })
        })]
      })
    }

    function sS() {
      const {
        t: bb
      } = (0, fb.F)();
      return (0, wb.jsx)("div", {
        className: "CharacterCustomisationNoWebGl SmallTextBold",
        children: bb((0, iS.d)((0, iS.c)()))
      })
    }
    const xS = (0, wb.jsx)(sS, {});
    var zS = Qb(1840),
      PS = Qb(1845),
      gS = Qb(36801),
      JS = Qb(6106),
      eS = Qb(5479),
      KS = Qb(5567),
      pS = Qb(10957),
      MS = Qb(36807),
      oS = Qb(36817),
      jS = Qb(2556),
      IS = Qb(6921);

    function ES(bb) {
      let {
        item: Lb,
        size: Qb
      } = bb;
      const {
        image: Yb,
        schematicId: Vb,
        imageColour: Hb
      } = Lb;
      if (Vb) return (0, wb.jsx)("div", {
        className: "ShopSchematic",
        style: Qb && {
          width: `${Qb.width}rem`,
          height: `${Qb.height}rem`
        },
        children: (0, wb.jsx)(IS.d, {
          game: {
            schematicId: Vb
          }
        })
      });
      var Sb, fb, mb;
      if ((0, jS.g)(Yb)) return Qb ? (0, wb.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Qb.width}rem`,
          height: "0",
          minHeight: `${Qb.height}rem`
        },
        children: (0, wb.jsx)(jS.c, {
          itemName: Yb,
          amount: null !== (Sb = Lb.amount) && void 0 !== Sb ? Sb : 0,
          amountFontSize: Qb.height / 4 + "rem",
          enchantmentTier: null === (fb = Lb.enchant) || void 0 === fb ? void 0 : fb.tier
        })
      }) : (0, wb.jsx)(jS.c, {
        itemName: Yb,
        amount: 0,
        enchantmentTier: null === (mb = Lb.enchant) || void 0 === mb ? void 0 : mb.tier
      });
      const Ab = Yb.slice(-4);
      return ".jpg" === Ab || ".png" === Ab ? (0, wb.jsx)(OS, {
        image: Yb,
        width: null === Qb || void 0 === Qb ? void 0 : Qb.width
      }) : (0, wb.jsx)(rb.b, {
        name: Yb,
        className: "SelectedItemImage",
        style: {
          color: Hb
        }
      })
    }

    function OS(bb) {
      let {
        image: Lb,
        width: Qb
      } = bb;
      const {
        gameNameWithVariation: Yb
      } = (0, kQ.g)("connectedGame"), Vb = Lb.endsWith(".jpg");
      return (0, wb.jsx)("img", {
        className: Sb()({
          ShopPixelImage: !Vb
        }),
        style: void 0 === Qb ? void 0 : {
          width: `${Vb?1.6*Qb:Qb}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Wb.dc)(Yb)}/${Lb}`,
        alt: Lb,
        draggable: !1
      })
    }
    var BS = Qb(2367),
      hS = Qb(36823),
      tS = Qb(1529),
      CS = Qb(2087),
      qS = Qb(11029),
      uS = Qb(3835),
      cS = Qb(3838),
      yS = Qb(36826);
    const WS = [{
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

    function DS(bb) {
      for (const {
          threshold: Lb,
          suffix: Qb
        }
        of WS)
        if (bb >= Lb) {
          const Yb = bb / Lb;
          return Yb >= 100 ? `${Math.floor(Yb)}${Qb}` : Yb >= 10 ? `${Yb.toFixed(1).replace(/\.0$/,"")}${Qb}` : `${Yb.toFixed(2).replace(/\.?0+$/,"")}${Qb}`
        } return String(bb)
    }
    const US = {
        normal: "0.8em",
        big: "1em"
      },
      ZS = (0, Yb.memo)((function(bb) {
        let {
          item: Lb,
          amount: Qb = 0,
          size: Yb = "normal",
          tier: Vb = null
        } = bb;
        return (0, wb.jsx)("div", {
          className: Sb()("SmpSlot", `SmpSlot-${Yb}`),
          children: Lb && (0, wb.jsx)(jS.c, {
            itemName: Lb,
            amount: Qb > 1 ? Qb : 0,
            amountFontSize: US[Yb],
            enchantmentTier: Vb
          })
        })
      }));

    function nS(bb) {
      let {
        amount: Lb,
        exact: Qb = !1,
        className: Yb
      } = bb;
      return (0, wb.jsxs)("span", {
        className: Sb()("SmpGold", Yb),
        children: [(0, wb.jsx)("span", {
          className: "SmpCoin",
          children: (0, wb.jsx)(jS.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Qb ? Lb.toLocaleString("en-US") : DS(Lb)]
      })
    }

    function vS(bb) {
      let {
        count: Lb = 5,
        grid: Qb = !1
      } = bb;
      return (0, wb.jsx)("div", {
        className: Qb ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Lb
        }, ((bb, Lb) => (0, wb.jsxs)("div", {
          className: Sb()(Qb ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, wb.jsx)("div", {
            className: Sb()("SmpSlot", Qb ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, wb.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, wb.jsx)("b", {}), (0, wb.jsx)("small", {})]
          }), (0, wb.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Lb)))
      })
    }

    function RS(bb) {
      let {
        title: Lb,
        children: Qb
      } = bb;
      return (0, wb.jsxs)("div", {
        className: "SmpEmpty",
        children: [(0, wb.jsx)("b", {
          children: Lb
        }), Qb && (0, wb.jsx)("small", {
          children: Qb
        })]
      })
    }

    function dS(bb) {
      let {
        entry: Lb
      } = bb;
      return (0, wb.jsx)(RS, {
        title: (0, wb.jsx)(BS.d, {
          text: Lb.item.customTitle
        }),
        children: (0, wb.jsx)(BS.d, {
          text: Lb.item.description
        })
      })
    }

    function br(bb) {
      return (0, wb.jsx)(jH.d, {
        ...bb,
        className: Sb()("SmpChoice", bb.className),
        reselectable: !0
      })
    }

    function Lr() {
      return (0, wb.jsx)("span", {
        className: "SmpLoader",
        children: (0, wb.jsx)(Jb.c, {})
      })
    }

    function Qr(bb) {
      let {
        value: Lb,
        onChange: Qb,
        min: Vb = 1,
        max: Hb,
        step: Sb = 1,
        label: rb
      } = bb;
      const fb = (0, Yb.useRef)(null),
        mb = (0, Yb.useRef)(Lb);
      mb.current = Lb;
      const [Ab, Fb] = (0, Yb.useState)(null), Xb = bb => Math.max(Vb, Math.min(Hb, Math.floor(bb))), Gb = bb => {
        const Lb = mb.current,
          Yb = "function" === typeof Sb ? Sb(Lb, bb) : Sb,
          Vb = Xb(Lb + Yb * bb);
        mb.current = Vb, Qb(Vb)
      };
      (0, Yb.useEffect)((() => {
        if (null === Ab) return;
        let bb;
        const Lb = () => {
            Fb(null)
          },
          Qb = setTimeout((() => {
            bb = setInterval((() => {
              Gb(Ab);
              const bb = mb.current;
              (Ab > 0 ? bb >= Hb : bb <= Vb) && Lb()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Lb), window.addEventListener("pointercancel", Lb), window.addEventListener("blur", Lb), () => {
          clearTimeout(Qb), clearInterval(bb), window.removeEventListener("pointerup", Lb), window.removeEventListener("pointercancel", Lb), window.removeEventListener("blur", Lb)
        }
      }), [Ab]), (0, Yb.useEffect)((() => {
        const bb = fb.current;
        bb && document.activeElement !== bb && bb.value !== String(Lb) && (bb.value = String(Lb))
      }), [Lb]), (0, Yb.useEffect)((() => {
        const bb = fb.current;
        if (!bb) return;
        const Lb = () => {
          bb.value = String(mb.current)
        };
        return bb.addEventListener("blur", Lb), () => {
          bb.removeEventListener("blur", Lb)
        }
      }), []);
      const Tb = bb => (0, wb.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${bb>0?"More":"Less"} ${rb}`,
        disabled: bb > 0 ? Lb >= Hb : Lb <= Vb,
        onPointerDown: Lb => {
          0 === Lb.button && (Gb(bb), Fb(bb))
        },
        onKeyDown: Lb => {
          "Enter" !== Lb.key && " " !== Lb.key || Gb(bb)
        },
        onContextMenu: bb => {
          bb.preventDefault()
        },
        children: bb > 0 ? "+" : "\u2212"
      });
      return (0, wb.jsxs)("div", {
        className: "SmpStepper",
        children: [Tb(-1), (0, wb.jsx)(gb.d, {
          className: "SmpStepperInput",
          domRef: fb,
          defaultValue: String(Lb),
          ariaLabel: rb,
          type: "text",
          blurOnEnter: !0,
          onValueChange: bb => {
            const Lb = bb.replace(/[^\d]/g, "");
            fb.current && Lb !== bb && (fb.current.value = Lb), "" !== Lb && Qb(Xb(Number(Lb)))
          }
        }), Tb(1)]
      })
    }

    function Yr(bb) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, bb))) - 1))
    }
    var Vr = Qb(36829),
      Hr = Qb(773);
    const Sr = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Hr.y, Wb.Sc.length;
    new Map;
    var rr = Qb(5354);

    function fr(bb, Lb) {
      var Qb;
      return Lb && (null === (Qb = bb[Lb]) || void 0 === Qb ? void 0 : Qb.smp) || null
    }

    function mr(bb, Lb) {
      const Qb = [];
      for (const Vb of (0, yS.j)(bb)) {
        var Yb;
        const Hb = bb[Vb];
        (null === (Yb = Hb.smp) || void 0 === Yb ? void 0 : Yb.kind) === Lb && Qb.push({
          key: Vb,
          item: Hb,
          meta: Hb.smp
        })
      }
      return Qb
    }

    function Ar(bb, Lb) {
      var Qb;
      return null !== (Qb = mr(bb, Lb)[0]) && void 0 !== Qb ? Qb : null
    }
    const Fr = "50% 0% 50% 0%",
      wr = [{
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

    function Xr(bb) {
      const Lb = bb - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Qb,
          suffix: Yb
        }
        of wr)
        if (Lb >= Qb) return `${Math.floor(Lb/Qb)}${Yb}`;
      return "<1s"
    }

    function Gr(bb) {
      const Lb = bb.map(pS.e),
        Qb = [];
      return Lb.forEach(((bb, Yb) => {
        const Vb = function(bb) {
            const Lb = bb.match(/\d+/);
            return Lb ? Number(Lb[0]) : 0
          }(bb),
          Hb = Yb === Lb.length - 1;
        (Hb || 1 === Vb || 10 === Vb || 100 === Vb) && Qb.push({
          label: bb,
          quantity: Vb,
          isAll: Hb
        })
      })), Qb
    }
    let Tr = null;

    function kr(bb, Lb) {
      const Qb = Lb.trim().toLowerCase();
      if (!Qb) return [];
      const Yb = bb => {
          if (bb === Qb) return 0;
          if (bb.startsWith(Qb)) return 1;
          const Lb = bb.indexOf(Qb);
          return -1 === Lb ? -1 : 2 + Lb
        },
        Vb = [];
      for (const rb of bb) {
        const bb = [Yb(rb.lowerLabel), Yb(rb.lowerName)].filter((bb => -1 !== bb));
        bb.length && Vb.push({
          item: rb,
          rank: Math.min(...bb)
        })
      }
      if (Vb.length > 0) return Vb.sort(((bb, Lb) => bb.rank - Lb.rank)).map((bb => bb.item));
      const Hb = [...Qb],
        Sb = bb => {
          let Lb = 0;
          for (const Qb of Hb) {
            if (Lb = bb.indexOf(Qb, Lb), -1 === Lb) return !1;
            Lb++
          }
          return !0
        };
      return bb.filter((bb => Sb(bb.lowerLabel) || Sb(bb.lowerName)))
    }

    function ir(bb, Lb) {
      var Qb;
      return null !== (Qb = null === bb || void 0 === bb ? void 0 : bb[Lb]) && void 0 !== Qb ? Qb : Lb
    }

    function ar(bb, Lb) {
      const Qb = bb.userInput;
      return void 0 !== Lb && "dropdown" === (null === Qb || void 0 === Qb ? void 0 : Qb.type) && Qb.dropdownOptions.map(pS.e).includes(Lb) ? Lb : function(bb) {
        const Lb = bb.userInput;
        if ("dropdown" !== (null === Lb || void 0 === Lb ? void 0 : Lb.type) || 0 === Lb.dropdownOptions.length) return null;
        const Qb = Lb.dropdownOptions.map(pS.e);
        return Lb.initialValue && Qb.includes(Lb.initialValue) ? Lb.initialValue : Qb[Qb.length - 1]
      }(bb)
    }

    function lr(bb) {
      return void 0 === bb ? "" : JSON.stringify(bb)
    }
    const Nr = (0, Yb.createContext)(null);

    function sr() {
      return (0, Yb.useContext)(Nr)
    }
    var xr = Qb(4691);
    const zr = (0, Yb.memo)((function(bb) {
        let {
          name: Lb,
          label: Qb,
          onPick: Yb
        } = bb;
        return (0, wb.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: Qb,
          onClick: () => {
            Yb(Lb)
          },
          children: [(0, wb.jsx)(ZS, {
            item: Lb,
            size: "big"
          }), (0, wb.jsx)("span", {
            children: Qb
          })]
        })
      })),
      Pr = (0, Yb.memo)((function(bb) {
        let {
          items: Lb,
          query: Qb,
          onPick: Vb
        } = bb;
        const {
          t: Hb
        } = (0, fb.F)(), [Sb, rb] = (0, Yb.useState)(new Set), mb = (0, Yb.useMemo)((() => function(bb) {
          const Lb = new Map;
          for (const Qb of bb) {
            let bb = Lb.get(Qb.category);
            bb || (bb = [], Lb.set(Qb.category, bb)), bb.push(Qb)
          }
          return [...Sr, "other"].filter((bb => Lb.has(bb))).map((bb => ({
            category: bb,
            items: Lb.get(bb)
          })))
        }(Lb)), [Lb]), Ab = (0, Yb.useMemo)((() => kr(Lb, Qb).slice(0, 60)), [Lb, Qb]);
        return Qb.trim() ? 0 === Ab.length ? (0, wb.jsx)(RS, {
          title: Hb("smpShop:noItemsFound", {
            query: Qb.trim()
          }),
          children: Hb("smpShop:tryShorterName")
        }) : (0, wb.jsx)(xr.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: Fr,
          observerUpdateDeps: [Qb],
          children: Ab.map((bb => (0, wb.jsx)(zr, {
            name: bb.name,
            label: bb.label,
            onPick: Vb
          }, bb.name)))
        }) : (0, wb.jsx)(wb.Fragment, {
          children: mb.map((bb => {
            let {
              category: Lb,
              items: Qb
            } = bb;
            const Yb = Sb.has(Lb) || Qb.length <= 48,
              fb = Yb ? Qb : Qb.slice(0, 48);
            return (0, wb.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, wb.jsxs)("h4", {
                children: [Hb("other" === Lb ? "smpShop:otherItems" : `creativeInventory:${Lb}`), !Yb && (0, wb.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    rb(new Set([...Sb, Lb]))
                  },
                  children: Hb("smpShop:showAll", {
                    count: Qb.length
                  })
                })]
              }), (0, wb.jsx)(xr.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: Fr,
                observerUpdateDeps: [Yb],
                children: fb.map((bb => (0, wb.jsx)(zr, {
                  name: bb.name,
                  label: bb.label,
                  onPick: Vb
                }, bb.name)))
              })]
            }, Lb)
          }))
        })
      }));

    function gr(bb, Lb) {
      const {
        searched: Qb,
        shown: Vb,
        searchFor: Hb,
        loading: Sb
      } = function(bb, Lb) {
        var Qb;
        const Vb = sr(),
          [Hb, Sb] = (0, Yb.useState)(void 0),
          rb = (0, Yb.useRef)(void 0),
          fb = (0, Yb.useRef)(0),
          mb = (0, Yb.useRef)(void 0),
          Ab = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.meta.item) && void 0 !== Qb ? Qb : null,
          Fb = !!bb && Vb.isPending(bb.key);
        (0, Yb.useEffect)((() => {
          if (!bb || Fb || !Lb || void 0 === Hb || Hb === Ab) return;
          const Qb = Hb === rb.current && Vb.gaveUpAt(bb.key) > fb.current && mb.current !== Hb;
          (Hb !== rb.current || Qb) && Vb.act(bb.key, null !== Hb && void 0 !== Hb ? Hb : "*", Qb) && (Qb && (mb.current = Hb), rb.current = Hb, fb.current = Date.now())
        }), [bb, Fb, Lb, Hb, Ab, Vb]);
        const wb = (0, Yb.useCallback)((bb => {
            rb.current = void 0, mb.current = void 0, Sb(bb)
          }), []),
          Xb = void 0 !== Hb && Hb !== Ab && (Fb || rb.current !== Hb);
        return {
          searched: Ab,
          shown: Xb ? Hb : Ab,
          searchFor: wb,
          loading: Xb || Fb || null !== Ab && !Lb
        }
      }(bb, Lb), rb = (0, Yb.useMemo)((() => function() {
        var bb;
        let Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Vb = `${(0,rr.e)()}\x1f${Lb.join("\x1e")}\x1f${Qb.join("\x1e")}\x1f${JSON.stringify(Yb)}`;
        if ((null === (bb = Tr) || void 0 === bb ? void 0 : bb.key) === Vb) return Tr.items;
        const Hb = new Set(Qb),
          Sb = new Set,
          rb = [],
          fb = (bb, Lb) => {
            var Qb;
            if (!bb || Sb.has(bb) || Hb.has(bb)) return;
            Sb.add(bb);
            const Vb = null !== (Qb = Yb[bb]) && void 0 !== Qb ? Qb : bb;
            rb.push({
              name: bb,
              label: Vb,
              lowerLabel: Vb.toLowerCase(),
              lowerName: bb.toLowerCase(),
              category: Lb
            })
          };
        for (const Ab of (0, Vr.creativeItemIds)()) {
          var mb;
          (0, Vr.itemIsDisabled)(Ab, !0, !0, !1) || (0, Vr.showOnlyInCreativeSearch)(Ab) || fb((0, rr.d)(Ab), null !== (mb = (0, Vr.creativeCategoryOf)(Ab)) && void 0 !== mb ? mb : "other")
        }
        for (const Ab of Lb) fb(Ab, "other");
        return Tr = {
          key: Vb,
          items: rb
        }, rb
      }(null === bb || void 0 === bb ? void 0 : bb.meta.extra, null === bb || void 0 === bb ? void 0 : bb.meta.excluded, null === bb || void 0 === bb ? void 0 : bb.meta.names)), [null === bb || void 0 === bb ? void 0 : bb.meta.extra, null === bb || void 0 === bb ? void 0 : bb.meta.excluded, null === bb || void 0 === bb ? void 0 : bb.meta.names]), [fb, mb] = (0, Yb.useState)(""), [Ab, Fb] = (0, Yb.useState)(0), [wb, Xb] = (0, Yb.useState)("recent"), Gb = (0, Yb.useCallback)((bb => {
        mb(""), Fb((bb => bb + 1)), Hb(bb)
      }), [Hb]), Tb = "browse" === wb || "" !== fb.trim();
      return {
        searched: Qb,
        shown: Vb,
        searchFor: Hb,
        loading: Sb,
        catalogue: rb,
        names: null === bb || void 0 === bb ? void 0 : bb.meta.names,
        query: fb,
        setQuery: mb,
        searchBoxKey: Ab,
        pickItem: Gb,
        setView: Xb,
        browsing: Tb
      }
    }

    function Jr(bb) {
      let {
        browser: Lb,
        children: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)(), Vb = sr();
      return (0, wb.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, wb.jsx)("div", {
          className: "SmpSearch",
          children: (0, wb.jsx)(gb.d, {
            className: "SmpSearchInput",
            placeholderText: Yb("smpShop:searchPlaceholder"),
            defaultValue: Lb.query,
            onValueChange: bb => {
              Lb.setQuery(bb), Lb.searched && bb.trim() && Lb.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const bb = kr(Lb.catalogue, Lb.query)[0];
              bb ? Lb.pickItem(bb.name) : Lb.query.trim() && Vb.notify(Yb("smpShop:noItemsFound", {
                query: Lb.query.trim()
              }))
            }
          }, Lb.searchBoxKey)
        }), Qb]
      })
    }

    function er(bb) {
      let {
        browser: Lb,
        recentLabel: Qb,
        children: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)();
      return (0, wb.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, wb.jsx)(br, {
          options: [{
            value: "recent",
            label: Qb
          }, {
            value: "browse",
            label: Vb("smpShop:browseItems")
          }],
          value: Lb.browsing ? "browse" : "recent",
          onChange: Lb.setView,
          ariaLabel: Vb("smpShop:show")
        }), !Lb.browsing && Yb]
      })
    }

    function Kr(bb) {
      let {
        item: Lb,
        names: Qb,
        summary: Yb,
        onBack: Vb,
        children: Hb
      } = bb;
      const {
        t: Sb
      } = (0, fb.F)();
      return (0, wb.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, wb.jsx)(Ab.c, {
          className: "SmpBackButton",
          onClick: Vb,
          children: Sb("general:back")
        }), (0, wb.jsx)(ZS, {
          item: Lb,
          size: "big"
        }), (0, wb.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, wb.jsx)("b", {
            children: ir(Qb, Lb)
          }), Yb && (0, wb.jsx)("small", {
            children: Yb
          })]
        }), Hb]
      })
    }

    function pr(bb) {
      let {
        browser: Lb,
        className: Qb,
        action: Yb,
        above: Vb,
        list: Hb,
        summary: rb,
        recentLabel: fb,
        listControls: mb,
        onBack: Ab
      } = bb;
      return (0, wb.jsxs)("div", {
        className: Sb()("SmpScreen", Qb),
        children: [(0, wb.jsx)(Jr, {
          browser: Lb,
          children: Yb
        }), Lb.shown && (0, wb.jsx)(Kr, {
          item: Lb.shown,
          names: Lb.names,
          summary: !Lb.loading && rb,
          onBack: () => {
            null === Ab || void 0 === Ab || Ab(), Lb.searchFor(null)
          },
          children: mb
        }), Vb, Lb.shown ? Hb : (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(er, {
            browser: Lb,
            recentLabel: fb,
            children: mb
          }), Lb.browsing ? (0, wb.jsx)(Pr, {
            items: Lb.catalogue,
            query: Lb.query,
            onPick: Lb.pickItem
          }) : Hb]
        })]
      })
    }

    function Mr(bb, Lb) {
      const Qb = bb.map((bb => {
        let {
          meta: Lb
        } = bb;
        return Lb.pricePerItem
      }));
      return "min" === Lb ? Math.min(...Qb) : Math.max(...Qb)
    }
    var or = Qb(8595);
    const jr = (0, Yb.memo)((function(bb) {
      var Lb;
      const {
        t: Qb
      } = (0, fb.F)(), Yb = null === bb.seller, Vb = bb.quantity * bb.pricePerItem;
      return (0, wb.jsxs)("div", {
        className: bb.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, wb.jsx)(ZS, {
          item: bb.item,
          amount: bb.quantity,
          size: bb.grid ? "big" : "normal",
          tier: bb.tier
        }), (0, wb.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, wb.jsx)("b", {
            children: (0, wb.jsx)(BS.d, {
              text: null !== (Lb = bb.title) && void 0 !== Lb ? Lb : `${bb.quantity}x ${bb.item}`
            })
          }), (0, wb.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, wb.jsx)("span", {
              children: Yb ? Qb("smpShop:you") : (0, wb.jsx)(BS.d, {
                text: [{
                  entityName: bb.seller
                }]
              })
            }), (0, wb.jsx)("span", {
              children: Qb("smpShop:timeLeft", {
                time: Xr(bb.expiresAt)
              })
            })]
          })]
        }), (0, wb.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, wb.jsx)(nS, {
            amount: bb.pricePerItem
          }), (0, wb.jsx)("small", {
            children: Qb("smpShop:each")
          })]
        }), (0, wb.jsx)(Ab.e, {
          className: "SmpBuyButton",
          disabled: Yb || !bb.canAfford && !bb.busy,
          loading: bb.busy,
          onClick: () => {
            bb.onBuy(bb.itemKey)
          },
          children: Yb ? Qb("smpShop:yours") : (0, wb.jsx)(nS, {
            amount: Vb
          })
        })]
      })
    }));

    function Ir(bb) {
      let {
        view: Lb,
        onChange: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return (0, wb.jsx)(jH.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Yb("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, wb.jsx)(rb.b, {
            name: "list"
          }),
          ariaLabel: Yb("smpShop:listView")
        }, {
          value: "grid",
          label: (0, wb.jsx)(rb.b, {
            name: "grid-2"
          }),
          ariaLabel: Yb("smpShop:gridView")
        }],
        value: Lb,
        onChange: Qb
      })
    }

    function Er(bb) {
      let {
        entries: Lb,
        view: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)(), Vb = sr(), Hb = "grid" === Qb;
      return (0, wb.jsxs)(wb.Fragment, {
        children: [!Hb && (0, wb.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, wb.jsx)("span", {}), (0, wb.jsx)("span", {
            children: Yb("smpShop:columnItem")
          }), (0, wb.jsx)("span", {
            children: Yb("smpShop:columnPriceEach")
          }), (0, wb.jsx)("span", {
            children: Yb("smpShop:columnTotal")
          })]
        }), (0, wb.jsx)(xr.b, {
          lazyLoadedClassName: Hb ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Fr,
          observerUpdateDeps: [Lb.length],
          children: Lb.map((bb => {
            var Lb, Qb;
            let {
              key: Yb,
              item: Sb,
              meta: rb
            } = bb;
            const fb = rb.quantity * rb.pricePerItem;
            return (0, wb.jsx)(jr, {
              itemKey: Yb,
              item: rb.item,
              title: Sb.customTitle,
              quantity: rb.quantity,
              pricePerItem: rb.pricePerItem,
              seller: rb.seller,
              expiresAt: rb.expiresAt,
              tier: null !== (Lb = null === (Qb = Sb.enchant) || void 0 === Qb ? void 0 : Qb.tier) && void 0 !== Lb ? Lb : null,
              busy: Vb.isPending(Yb) || null !== rb.seller && !1 === Sb.canBuy,
              canAfford: Vb.canAfford(Sb, fb),
              grid: Hb,
              onBuy: Vb.act
            }, Yb)
          }))
        }, Qb)]
      })
    }
    const Or = [1, 10, 100],
      Br = [1, 10, 100, 999];

    function hr(bb) {
      var Lb, Qb, Vb, Hb, mb, Fb, Xb, Gb, Tb, kb;
      const {
        t: ib
      } = (0, fb.F)(), ab = sr(), {
        creator: lb,
        mode: Nb
      } = bb, [sb, xb] = (0, Yb.useState)(null !== (Lb = null === lb || void 0 === lb ? void 0 : lb.meta.item) && void 0 !== Lb ? Lb : null), [zb, Pb] = (0, Yb.useState)(1), [Jb, eb] = (0, Yb.useState)(0), [Kb, pb] = (0, Yb.useState)(""), [Mb, ob] = (0, Yb.useState)(0), jb = (0, Yb.useRef)(sb), Ib = (0, Yb.useRef)(!1), [Eb, Ob] = (0, Yb.useState)(!1), Bb = null !== (Qb = null === lb || void 0 === lb ? void 0 : lb.meta.item) && void 0 !== Qb ? Qb : null, hb = null !== (Vb = null === lb || void 0 === lb ? void 0 : lb.meta.owned) && void 0 !== Vb ? Vb : 0;
      (0, Yb.useEffect)((() => {
        bb.searching || null === Bb || Bb === jb.current || (jb.current = Bb, Ib.current = !1, xb(Bb), eb(0), Pb("list" === Nb ? Math.max(1, hb) : 1))
      }), [Bb, bb.searching]);
      const tb = !!lb && !!sb && lb.meta.item === sb,
        Cb = tb ? lb.meta.owned : null !== (Hb = null === (mb = bb.inventory) || void 0 === mb || null === (Fb = mb.find((bb => bb.item === sb))) || void 0 === Fb ? void 0 : Fb.quantity) && void 0 !== Hb ? Hb : 0,
        qb = "list" === Nb ? Math.max(1, Cb) : 45954,
        ub = null !== (Xb = bb.prices[0]) && void 0 !== Xb ? Xb : null,
        cb = bb.prices.length ? Math.round(bb.prices.reduce(((bb, Lb) => bb + Lb), 0) / bb.prices.length) : null,
        yb = null === (Gb = bb.inventory) || void 0 === Gb || null === (Tb = Gb.find((bb => bb.item === sb))) || void 0 === Tb ? void 0 : Tb.sellPrice;
      (0, Yb.useEffect)((() => {
        var bb;
        tb && (Pb((bb => "list" === Nb ? Math.min(Math.max(1, bb), Math.max(1, Cb)) : bb)), Ib.current || eb(null !== (bb = null !== ub && void 0 !== ub ? ub : cb) && void 0 !== bb ? bb : Math.max(1, null !== yb && void 0 !== yb ? yb : 1)))
      }), [tb, Cb, sb, ub, cb]);
      const Wb = bb => {
          Ib.current = !0, eb(bb)
        },
        Db = Lb => {
          var Qb, Yb, Vb;
          jb.current = Lb, Ib.current = !1, Ob(!1), pb(""), ob((bb => bb + 1)), xb(Lb), eb(0), Pb("list" === Nb && null !== (Qb = null === (Yb = bb.inventory) || void 0 === Yb || null === (Vb = Yb.find((bb => bb.item === Lb))) || void 0 === Vb ? void 0 : Vb.quantity) && void 0 !== Qb ? Qb : 1), (null === lb || void 0 === lb ? void 0 : lb.meta.item) !== Lb && bb.onPickItem(Lb)
        },
        Ub = zb * Jb,
        Zb = "list" === Nb && null !== lb && void 0 !== lb && lb.meta.fee ? function(bb, Lb) {
          const Qb = Math.max(0, Lb - bb.taxFreeAllowance);
          return Math.ceil(Math.round(Qb * bb.rate * 1e6) / 1e6)
        }(lb.meta.fee, Ub) : 0,
        nb = !!lb && ab.isPending(lb.key),
        vb = tb && !bb.searching && zb >= 1 && Jb >= 1 && ("order" === Nb || Cb >= zb) && !nb,
        Rb = !!sb && !tb && !bb.searching && zb >= 1 && Jb >= 1,
        db = () => {
          vb ? ab.act(lb.key, `${zb}|${Jb}`) : Rb && (bb.onPickItem(sb), Ob(!0))
        };
      (0, Yb.useEffect)((() => {
        Eb && tb && !bb.searching && (Ob(!1), db())
      }), [Eb, tb, bb.searching]);
      const bL = !!sb && !tb && (bb.searching || Eb),
        LL = sb ? ir(bb.names, sb) : "",
        QL = (0, Yb.useMemo)((() => kr(bb.catalogue, Kb).slice(0, 8)), [bb.catalogue, Kb]),
        YL = ("list" === Nb ? Or.filter((bb => bb < Cb)) : Br).map((bb => ({
          value: bb,
          label: String(bb)
        })));
      "list" === Nb && Cb > 0 && YL.push({
        value: Cb,
        label: ib("smpShop:all", {
          count: Cb
        })
      });
      const VL = [];
      return null !== ub && (ub > 1 && VL.push({
        value: ub - 1,
        label: ib("smpShop:undercut", {
          price: DS(ub - 1)
        })
      }), VL.push({
        value: ub,
        label: ib("smpShop:lowest", {
          price: DS(ub)
        })
      })), null !== cb && cb !== ub && VL.push({
        value: cb,
        label: ib("smpShop:average", {
          price: DS(cb)
        })
      }), (0, wb.jsxs)("div", {
        className: "SmpTradeForm",
        children: [(0, wb.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, wb.jsx)("b", {
            children: ib("list" === Nb ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, wb.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": ib("smpShop:close"),
            onClick: bb.onClose,
            children: (0, wb.jsx)(rb.b, {
              name: "xmark"
            })
          })]
        }), "list" === Nb && (0, wb.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (kb = bb.inventory) && void 0 !== kb && kb.length ? bb.inventory.map((bb => {
            let {
              item: Lb,
              quantity: Qb
            } = bb;
            return (0, wb.jsx)("button", {
              type: "button",
              title: Lb,
              className: Sb()("SmpPickerSlot", {
                SmpPickerSlotOn: Lb === sb
              }),
              onClick: () => {
                Db(Lb)
              },
              children: (0, wb.jsx)(ZS, {
                item: Lb,
                amount: Qb
              })
            }, Lb)
          })) : (0, wb.jsx)("span", {
            className: "SmpMuted",
            children: ib("smpShop:nothingToList")
          })
        }), ("list" === Nb || !sb) && (0, wb.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, wb.jsx)(gb.d, {
            className: "SmpSearchInput",
            placeholderText: ib("list" === Nb ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Kb,
            onValueChange: pb,
            blurOnEnter: !0,
            onEnter: () => {
              QL[0] && Db(QL[0].name)
            }
          }, Mb), QL.length > 0 && (0, wb.jsx)("div", {
            className: "SmpPicker",
            children: QL.map((bb => {
              let {
                name: Lb
              } = bb;
              return (0, wb.jsx)("button", {
                type: "button",
                title: Lb,
                className: Sb()("SmpPickerSlot", {
                  SmpPickerSlotOn: Lb === sb
                }),
                onClick: () => {
                  Db(Lb)
                },
                children: (0, wb.jsx)(ZS, {
                  item: Lb
                })
              }, Lb)
            }))
          })]
        }), sb && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsxs)("div", {
            className: "SmpPickedName",
            children: [LL, bL && (0, wb.jsx)(Lr, {})]
          }), (0, wb.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, wb.jsxs)("div", {
              className: "SmpField",
              children: [(0, wb.jsxs)("span", {
                children: [ib("smpShop:quantity"), "list" === Nb && tb && (0, wb.jsx)("small", {
                  children: ib("smpShop:youHave", {
                    count: Cb
                  })
                })]
              }), (0, wb.jsx)(Qr, {
                value: zb,
                onChange: Pb,
                max: qb,
                label: ib("smpShop:quantity")
              }), (0, wb.jsx)(br, {
                options: YL,
                value: zb,
                onChange: Pb,
                ariaLabel: ib("smpShop:quantity")
              })]
            }), (0, wb.jsxs)("div", {
              className: "SmpField",
              children: [(0, wb.jsx)("span", {
                children: ib("smpShop:pricePerItem")
              }), (0, wb.jsx)(Qr, {
                value: Math.max(1, Jb),
                onChange: Wb,
                max: 9999999,
                step: Yr,
                label: ib("smpShop:pricePerItem")
              }), (0, wb.jsx)(br, {
                options: VL,
                value: Jb,
                onChange: Wb,
                ariaLabel: ib("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Nb && (0, wb.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, wb.jsxs)("span", {
              children: [ib("smpShop:youGet"), " ", (0, wb.jsx)(nS, {
                amount: Math.max(0, Ub - Zb),
                exact: !0
              })]
            }), (0, wb.jsx)("small", {
              children: Zb > 0 ? ib("smpShop:listingFee", {
                fee: Zb.toLocaleString("en-US")
              }) : ib("smpShop:listingRules")
            })]
          }), (0, wb.jsx)(Ab.t, {
            className: "SmpSubmit",
            disabled: !vb && !Rb && !nb,
            loading: nb || bL || tb && bb.searching,
            onClick: db,
            children: "list" === Nb ? ib("smpShop:listButton", {
              count: zb,
              item: LL
            }) : (0, wb.jsxs)(wb.Fragment, {
              children: [ib("smpShop:orderButton", {
                count: zb,
                item: LL
              }), " ", Jb >= 1 && (0, wb.jsx)(nS, {
                amount: Ub
              })]
            })
          })]
        })]
      })
    }

    function tr() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), Qb = sr(), Vb = null === (bb = Qb.shopInfo[Qb.categoryKey]) || void 0 === bb ? void 0 : bb.items, Hb = Ar(Vb, "search"), Sb = Ar(Vb, "creator"), rb = mr(Vb, "enchantedCreator"), mb = mr(Vb, "listing"), Fb = Ar(Vb, "empty"), Xb = gr(Hb, mb.length > 0 || null !== Fb), {
        searched: Gb,
        shown: Tb,
        loading: kb
      } = Xb, [ib, ab] = (0, Yb.useState)(!1), [lb, Nb] = function() {
        const [bb, Lb] = (0, or.c)("smpMarketView", "list");
        return ["grid" === bb ? "grid" : "list", Lb]
      }(), sb = "grid" === lb, xb = (0, Yb.useMemo)((() => mb.filter((bb => {
        let {
          meta: Lb
        } = bb;
        return null !== Lb.seller && Lb.item === Gb
      })).map((bb => {
        let {
          meta: Lb
        } = bb;
        return Lb.pricePerItem
      })).sort(((bb, Lb) => bb - Lb))), [mb, Gb]), zb = (0, Yb.useMemo)((() => {
        const bb = new Set(Xb.catalogue.map((bb => {
          let {
            name: Lb
          } = bb;
          return Lb
        })));
        return function(bb) {
          for (const Lb in bb)
            if ("sell" === bb[Lb].smp) return mr(bb[Lb].items, "sell").filter((bb => {
              let {
                item: Lb
              } = bb;
              return !Lb.enchant
            })).map((bb => {
              let {
                meta: Lb
              } = bb;
              return {
                item: Lb.item,
                quantity: Lb.quantity,
                sellPrice: Lb.pricePerItem
              }
            }));
          return []
        }(Qb.shopInfo).filter((Lb => {
          let {
            item: Qb
          } = Lb;
          return bb.has(Qb)
        }))
      }), [Qb.shopInfo, Xb.catalogue]);
      return (0, wb.jsx)(pr, {
        browser: Xb,
        className: "SmpMarketTab",
        recentLabel: Lb("smpShop:recentlyListed"),
        action: (0, wb.jsx)(Ab.t, {
          className: "SmpSellButton",
          onClick: () => {
            ab((bb => !bb))
          },
          children: Lb("smpShop:sell")
        }),
        above: ib && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(hr, {
            mode: "list",
            creator: Sb,
            inventory: zb,
            catalogue: Xb.catalogue,
            names: Xb.names,
            searching: kb,
            prices: xb,
            onPickItem: Xb.searchFor,
            onClose: () => {
              ab(!1)
            }
          }), rb.length > 0 && (0, wb.jsx)(Cr, {
            entries: rb
          })]
        }),
        listControls: (0, wb.jsx)(Ir, {
          view: lb,
          onChange: Nb
        }),
        summary: Tb && (mb.length > 0 ? Lb(1 === mb.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: mb.length,
          price: DS(Mr(mb, "min"))
        }) : Lb("smpShop:noOneSelling", {
          item: ir(Xb.names, Tb)
        })),
        list: kb ? (0, wb.jsx)(vS, {
          grid: sb
        }) : mb.length > 0 ? (0, wb.jsx)(Er, {
          entries: mb,
          view: lb
        }) : Fb ? (0, wb.jsx)(dS, {
          entry: Fb
        }) : (0, wb.jsx)(vS, {
          count: 3,
          grid: sb
        })
      })
    }

    function Cr(bb) {
      let {
        entries: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), Vb = sr(), [Hb, Sb] = (0, Yb.useState)({});
      return (0, wb.jsx)("div", {
        className: "SmpList",
        children: Lb.map((bb => {
          var Lb, Yb, rb;
          let {
            key: fb,
            item: mb,
            meta: Fb
          } = bb;
          const Xb = null !== (Lb = Hb[fb]) && void 0 !== Lb ? Lb : 1;
          return (0, wb.jsxs)("div", {
            className: "SmpRow",
            children: [(0, wb.jsx)(ZS, {
              item: Fb.item,
              amount: Fb.quantity,
              tier: null !== (Yb = null === (rb = mb.enchant) || void 0 === rb ? void 0 : rb.tier) && void 0 !== Yb ? Yb : null
            }), (0, wb.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, wb.jsx)("b", {
                children: (0, wb.jsx)(BS.d, {
                  text: mb.customTitle
                })
              }), (0, wb.jsx)("small", {
                children: Qb("smpShop:enchantedListing")
              })]
            }), (0, wb.jsx)(Qr, {
              value: Xb,
              onChange: bb => {
                Sb({
                  ...Hb,
                  [fb]: bb
                })
              },
              max: 9999999,
              step: Yr,
              label: Qb("smpShop:pricePerItem")
            }), (0, wb.jsxs)(Ab.t, {
              loading: Vb.isPending(fb),
              onClick: () => {
                Vb.act(fb, String(Xb))
              },
              children: [Qb("smpShop:list"), " ", (0, wb.jsx)(nS, {
                amount: Xb
              })]
            })]
          }, fb)
        }))
      })
    }
    const qr = (0, Yb.memo)((function(bb) {
      let {
        itemKey: Lb,
        item: Qb,
        quantity: Yb,
        pricePerItem: Vb,
        tier: Hb,
        selected: rb,
        onSelect: fb
      } = bb;
      return (0, wb.jsxs)("button", {
        type: "button",
        className: Sb()("SmpInventorySlot", {
          SmpInventorySlotOn: rb
        }),
        title: Qb,
        onClick: () => {
          fb(Lb)
        },
        children: [(0, wb.jsx)(ZS, {
          item: Qb,
          amount: Yb,
          tier: Hb
        }), (0, wb.jsx)(nS, {
          amount: Vb
        })]
      })
    }));

    function ur() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), Qb = sr(), Vb = null === (bb = Qb.shopInfo[Qb.categoryKey]) || void 0 === bb ? void 0 : bb.items, Hb = mr(Vb, "sell"), rb = Ar(Vb, "empty"), [mb, Ab] = (0, Yb.useState)(null), [Fb, Xb] = (0, Yb.useState)({}), Gb = Hb.find((bb => {
        let {
          key: Lb
        } = bb;
        return Lb === mb
      }));
      return 0 === Hb.length ? (0, wb.jsx)("div", {
        className: "SmpScreen",
        children: (0, wb.jsx)(RS, {
          title: rb ? (0, wb.jsx)(BS.d, {
            text: rb.item.customTitle
          }) : Lb("smpShop:nothingToSell"),
          children: rb && (0, wb.jsx)(BS.d, {
            text: rb.item.description
          })
        })
      }) : (0, wb.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, wb.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Hb.map((bb => {
            var Lb, Qb;
            let {
              key: Yb,
              item: Vb,
              meta: Hb
            } = bb;
            return (0, wb.jsx)(qr, {
              itemKey: Yb,
              item: Hb.item,
              quantity: Hb.quantity,
              pricePerItem: Hb.pricePerItem,
              tier: null !== (Lb = null === (Qb = Vb.enchant) || void 0 === Qb ? void 0 : Qb.tier) && void 0 !== Lb ? Lb : null,
              selected: Yb === mb,
              onSelect: Ab
            }, Yb)
          }))
        }), (0, wb.jsx)("div", {
          className: Sb()("SmpSellBar", {
            SmpSellBarIdle: !Gb
          }),
          children: Gb ? (0, wb.jsx)(cr, {
            entry: Gb,
            choice: ar(Gb.item, Fb[Gb.key]),
            onChoose: bb => {
              Xb({
                ...Fb,
                [Gb.key]: bb
              })
            }
          }) : (0, wb.jsx)("span", {
            className: "SmpMuted",
            children: Lb("smpShop:tapToSell")
          })
        })]
      })
    }

    function cr(bb) {
      var Lb, Qb, Yb, Vb;
      let {
        entry: Hb,
        choice: Sb,
        onChoose: rb
      } = bb;
      const {
        t: mb
      } = (0, fb.F)(), Fb = sr(), {
        key: Xb,
        item: Gb,
        meta: Tb
      } = Hb, kb = Gr("dropdown" === (null === (Lb = Gb.userInput) || void 0 === Lb ? void 0 : Lb.type) ? Gb.userInput.dropdownOptions : []), ib = null === Sb ? 0 : -(0, pS.d)(Gb, Sb);
      return (0, wb.jsxs)(wb.Fragment, {
        children: [(0, wb.jsx)(ZS, {
          item: Tb.item,
          amount: Tb.quantity,
          tier: null !== (Qb = null === (Yb = Gb.enchant) || void 0 === Yb ? void 0 : Yb.tier) && void 0 !== Qb ? Qb : null
        }), (0, wb.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, wb.jsx)("b", {
            children: (0, wb.jsx)(BS.d, {
              text: null !== (Vb = Gb.customTitle) && void 0 !== Vb ? Vb : Tb.item
            })
          }), (0, wb.jsx)("small", {
            children: mb("smpShop:sellEach", {
              count: Tb.quantity
            })
          })]
        }), (0, wb.jsx)(br, {
          options: kb.map((bb => {
            let {
              label: Lb,
              quantity: Qb,
              isAll: Yb
            } = bb;
            return {
              value: Lb,
              label: Yb ? mb("smpShop:all", {
                count: Qb
              }) : String(Qb)
            }
          })),
          value: Sb,
          onChange: rb,
          ariaLabel: mb("smpShop:quantity")
        }), (0, wb.jsxs)(Ab.t, {
          loading: Fb.isPending(Xb),
          disabled: null === Sb,
          onClick: () => {
            Fb.act(Xb, Sb)
          },
          children: [mb("smpShop:sellButton"), " ", (0, wb.jsx)(nS, {
            amount: ib
          })]
        })]
      })
    }
    var yr = Qb(3564),
      Wr = Qb(2572),
      Dr = Qb(2506),
      Ur = Qb(3558);

    function Zr(bb) {
      let {
        count: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), Yb = (0, ab.e)().userContext.getPlayerRanks().includes(Db.e.rank), Vb = (0, Dr.i)(), Hb = Yb ? yr.j : yr.e;
      return (0, wb.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Qb(Lb > Hb ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Lb,
          limit: Hb
        }), !Yb && Vb && (0, wb.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, Ur.t)("smpListings", "hyperLimit")
          },
          children: [(0, wb.jsx)(Wr.c, {}), " ", Qb("smpShop:hyperRankUpTo", {
            count: yr.j
          })]
        })]
      })
    }

    function nr() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), Qb = sr(), Yb = null === (bb = Qb.shopInfo[Qb.categoryKey]) || void 0 === bb ? void 0 : bb.items, Vb = mr(Yb, "collect"), Hb = mr(Yb, "myListing"), Sb = (bb, Lb) => Qb.isPending(bb) || !1 === Lb.canBuy;
      return (0, wb.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, wb.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Lb("smpShop:readyToCollect")
        }), Vb.length > 0 ? (0, wb.jsx)("div", {
          className: "SmpList",
          children: Vb.map((bb => {
            var Yb, Vb;
            let {
              key: Hb,
              item: rb,
              meta: fb
            } = bb;
            return (0, wb.jsxs)("div", {
              className: "SmpRow",
              children: [(0, wb.jsx)(ZS, {
                item: "sold" === fb.type ? "Gold Coin" : fb.item,
                amount: "sold" === fb.type ? 0 : fb.quantity,
                tier: null !== (Yb = null === (Vb = rb.enchant) || void 0 === Vb ? void 0 : Vb.tier) && void 0 !== Yb ? Yb : null
              }), (0, wb.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, wb.jsx)("b", {
                  children: (0, wb.jsx)(BS.d, {
                    text: rb.customTitle
                  })
                }), (0, wb.jsx)("small", {
                  children: (0, wb.jsx)(BS.d, {
                    text: rb.description
                  })
                })]
              }), (0, wb.jsx)(Ab.m, {
                loading: Sb(Hb, rb),
                onClick: () => {
                  Qb.act(Hb)
                },
                children: Lb("smpShop:collect")
              })]
            }, Hb)
          }))
        }) : (0, wb.jsx)(RS, {
          title: Lb("smpShop:nothingToCollect"),
          children: Lb("smpShop:nothingToCollectHint")
        }), (0, wb.jsx)(Zr, {
          count: Hb.length
        }), Hb.length > 0 ? (0, wb.jsx)("div", {
          className: "SmpList",
          children: Hb.map((bb => {
            var Yb, Vb;
            let {
              key: Hb,
              item: rb,
              meta: fb
            } = bb;
            return (0, wb.jsxs)("div", {
              className: "SmpRow",
              children: [(0, wb.jsx)(ZS, {
                item: fb.item,
                amount: fb.quantity,
                tier: null !== (Yb = null === (Vb = rb.enchant) || void 0 === Vb ? void 0 : Vb.tier) && void 0 !== Yb ? Yb : null
              }), (0, wb.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, wb.jsx)("b", {
                  children: (0, wb.jsx)(BS.d, {
                    text: rb.customTitle
                  })
                }), (0, wb.jsx)("small", {
                  children: Lb("smpShop:timeLeft", {
                    time: Xr(fb.expiresAt)
                  })
                })]
              }), (0, wb.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, wb.jsx)(nS, {
                  amount: fb.pricePerItem
                }), (0, wb.jsx)("small", {
                  children: Lb("smpShop:each")
                })]
              }), (0, wb.jsx)(Ab.S, {
                loading: Sb(Hb, rb),
                onClick: () => {
                  Qb.act(Hb)
                },
                children: Lb("smpShop:cancel")
              })]
            }, Hb)
          }))
        }) : (0, wb.jsx)(RS, {
          title: Lb("smpShop:noActiveListings"),
          children: Lb("smpShop:noActiveListingsHint")
        })]
      })
    }

    function vr(bb) {
      let {
        done: Lb,
        of: Qb
      } = bb;
      return (0, wb.jsx)("span", {
        className: "SmpProgress",
        children: (0, wb.jsx)("i", {
          style: {
            width: `${Math.min(100,Lb/Math.max(1,Qb)*100)}%`
          }
        })
      })
    }

    function Rr(bb) {
      var Lb, Qb, Yb;
      let {
        entry: Vb,
        choice: Hb,
        onChoose: Sb
      } = bb;
      const {
        t: rb
      } = (0, fb.F)(), mb = sr(), {
        key: Fb,
        item: Xb,
        meta: Gb
      } = Vb, Tb = "dropdown" === (null === (Lb = Xb.userInput) || void 0 === Lb ? void 0 : Lb.type) ? Xb.userInput.dropdownOptions : [], kb = !0 === Gb.processing, ib = null !== Gb.creator && (Gb.owned > 0 || kb), ab = ib && Gb.owned > 0 ? Gr(Tb) : [], lb = null === Hb ? 0 : null !== (Qb = null === (Yb = ab.find((bb => bb.label === Hb))) || void 0 === Yb ? void 0 : Yb.quantity) && void 0 !== Qb ? Qb : 0;
      return (0, wb.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, wb.jsx)(ZS, {
          item: Gb.item
        }), (0, wb.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, wb.jsx)("b", {
            children: (0, wb.jsx)(BS.d, {
              text: Xb.customTitle
            })
          }), (0, wb.jsxs)("small", {
            children: [(0, wb.jsx)(nS, {
              amount: Gb.pricePerItem
            }), " ", rb("smpShop:each"), " \xb7", " ", null === Gb.creator ? rb("smpShop:you") : (0, wb.jsx)(BS.d, {
              text: [{
                entityName: Gb.creator
              }]
            })]
          }), (0, wb.jsx)(vr, {
            done: Gb.delivered,
            of: Gb.wanted
          })]
        }), ib ? (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(br, {
            options: ab.map((bb => {
              let {
                label: Lb,
                quantity: Qb,
                isAll: Yb
              } = bb;
              return {
                value: Lb,
                label: Yb ? rb("smpShop:max", {
                  count: Qb
                }) : String(Qb)
              }
            })),
            value: Hb,
            onChange: Sb,
            ariaLabel: rb("smpShop:quantity")
          }), (0, wb.jsxs)(Ab.t, {
            loading: mb.isPending(Fb) || kb,
            disabled: null === Hb,
            onClick: () => {
              mb.act(Fb, Hb)
            },
            children: [rb("smpShop:deliver"), " ", (0, wb.jsx)(nS, {
              amount: lb * Gb.pricePerItem
            })]
          })]
        }) : (0, wb.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Gb.creator ? rb("smpShop:yourOrder") : rb("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function dr() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), Qb = sr(), Vb = null === (bb = Qb.shopInfo[Qb.categoryKey]) || void 0 === bb ? void 0 : bb.items, Hb = Ar(Vb, "search"), Sb = Ar(Vb, "creator"), rb = mr(Vb, "order"), mb = Ar(Vb, "empty"), Fb = gr(Hb, rb.length > 0 || null !== mb), [Xb, Gb] = (0, Yb.useState)(!1), [Tb, kb] = (0, Yb.useState)({});
      return (0, wb.jsx)(pr, {
        browser: Fb,
        recentLabel: Lb("smpShop:recentOrders"),
        action: (0, wb.jsx)(Ab.t, {
          onClick: () => {
            Gb((bb => !bb))
          },
          children: Lb("smpShop:createOrder")
        }),
        above: Xb && (0, wb.jsx)(hr, {
          mode: "order",
          creator: Sb,
          catalogue: Fb.catalogue,
          names: Fb.names,
          searching: Fb.loading,
          prices: [],
          onPickItem: Fb.searchFor,
          onClose: () => {
            Gb(!1)
          }
        }),
        onBack: () => {
          Gb(!1)
        },
        summary: rb.length > 0 && Lb(1 === rb.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: rb.length,
          price: DS(Mr(rb, "max"))
        }),
        list: Fb.loading ? (0, wb.jsx)(vS, {}) : rb.length > 0 ? (0, wb.jsx)(xr.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Fr,
          observerUpdateDeps: [rb.length],
          children: rb.map((bb => (0, wb.jsx)(Rr, {
            entry: bb,
            choice: ar(bb.item, Tb[bb.key]),
            onChoose: Lb => {
              kb({
                ...Tb,
                [bb.key]: Lb
              })
            }
          }, bb.key)))
        }) : mb ? (0, wb.jsx)(dS, {
          entry: mb
        }) : (0, wb.jsx)(vS, {
          count: 3
        })
      })
    }

    function bf() {
      var bb;
      const {
        t: Lb
      } = (0, fb.F)(), Qb = sr(), Yb = mr(null === (bb = Qb.shopInfo[Qb.categoryKey]) || void 0 === bb ? void 0 : bb.items, "myOrder");
      return 0 === Yb.length ? (0, wb.jsx)("div", {
        className: "SmpScreen",
        children: (0, wb.jsx)(RS, {
          title: Lb("smpShop:noOrders"),
          children: Lb("smpShop:noOrdersHint")
        })
      }) : (0, wb.jsx)("div", {
        className: "SmpScreen",
        children: (0, wb.jsx)("div", {
          className: "SmpList",
          children: Yb.map((bb => {
            let {
              key: Yb,
              item: Vb,
              meta: Hb
            } = bb;
            const Sb = Qb.isPending(Yb) || !1 === Vb.canBuy;
            return (0, wb.jsxs)("div", {
              className: "SmpRow",
              children: [(0, wb.jsx)(ZS, {
                item: Hb.item,
                amount: Hb.collectable
              }), (0, wb.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, wb.jsx)("b", {
                  children: (0, wb.jsx)(BS.d, {
                    text: Vb.customTitle
                  })
                }), (0, wb.jsxs)("small", {
                  children: [(0, wb.jsx)(nS, {
                    amount: Hb.pricePerItem
                  }), " ", Lb("smpShop:each"), Hb.collectable > 0 && ` \xb7 ${Lb("smpShop:readyCount",{count:Hb.collectable})}`]
                }), (0, wb.jsx)(vr, {
                  done: Hb.delivered,
                  of: Hb.wanted
                })]
              }), Hb.collectable > 0 ? (0, wb.jsx)(Ab.m, {
                loading: Sb,
                onClick: () => {
                  Qb.act(Yb)
                },
                children: Lb("smpShop:collectCount", {
                  count: Hb.collectable
                })
              }) : (0, wb.jsx)(Ab.S, {
                loading: Sb,
                onClick: () => {
                  Qb.act(Yb)
                },
                children: Lb("smpShop:cancel")
              })]
            }, Yb)
          }))
        })
      })
    }
    const Lf = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Qf = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Yf(bb, Lb) {
      let Qb = !1;
      const Yb = {};
      for (const Vb in bb) Lb(Vb, bb[Vb]) ? Yb[Vb] = bb[Vb] : Qb = !0;
      return Qb ? Yb : bb
    }

    function Vf(bb) {
      var Lb, Qb, Vb, Hb;
      const {
        show: mb,
        shopInfo: Ab,
        selectedCategoryKey: Fb
      } = bb, {
        t: Xb
      } = (0, fb.F)(), Gb = null !== Fb && void 0 !== Fb ? Fb : "", Tb = fr(Ab, Gb), kb = null === (Lb = Ab[Gb]) || void 0 === Lb ? void 0 : Lb.items, ib = null !== Tb, [ab, lb] = (0, Yb.useState)({}), [Nb, sb] = (0, Yb.useState)([]), [xb, zb] = (0, Yb.useState)(!1), [Pb, gb] = (0, Yb.useState)(null), [, Jb] = (0, Yb.useState)(0), eb = (0, Yb.useRef)(0), Kb = (0, Yb.useRef)({}), pb = (0, Yb.useRef)({
        items: kb,
        pending: ab,
        shopInfo: Ab,
        active: ib,
        show: mb,
        canAfford: bb.canAfford,
        buy: bb.buy
      });
      pb.current = {
        items: kb,
        pending: ab,
        shopInfo: Ab,
        active: ib,
        show: mb,
        canAfford: bb.canAfford,
        buy: bb.buy
      };
      const Mb = (0, Yb.useCallback)((bb => {
        eb.current++;
        const Lb = eb.current;
        sb((Qb => [{
          id: Lb,
          text: bb
        }, ...Qb].slice(0, 8))), gb(Lb)
      }), []);
      (0, Yb.useEffect)((() => {
        if (null === Pb) return;
        const bb = setTimeout((() => {
          gb(null)
        }), yS.b);
        return () => {
          clearTimeout(bb)
        }
      }), [Pb]), (0, Yb.useEffect)((() => {
        const Lb = bb.message;
        if (!Lb) return;
        const {
          shopInfo: Qb,
          active: Yb,
          items: Vb
        } = pb.current, Hb = null !== Lb.categoryKey ? null !== fr(Qb, Lb.categoryKey) : Yb;
        (Hb || Yb) && Mb(Lb.text), Hb && lb((bb => Yf(bb, (bb => {
          var Lb, Qb;
          return !Lf.has(null === Vb || void 0 === Vb || null === (Lb = Vb[bb]) || void 0 === Lb || null === (Qb = Lb.smp) || void 0 === Qb ? void 0 : Qb.kind)
        }))))
      }), [bb.message, Mb]), (0, Yb.useEffect)((() => {
        lb((bb => Yf(bb, ((bb, Lb) => lr(null === kb || void 0 === kb ? void 0 : kb[bb]) === Lb.snapshot))))
      }), [Ab, kb]);
      const ob = Object.keys(ab).length > 0;
      (0, Yb.useEffect)((() => {
        if (!ob) return;
        const bb = setInterval((() => {
          const {
            pending: bb,
            items: Lb,
            show: Qb
          } = pb.current;
          if (!Qb) return;
          Jb((bb => bb + 1));
          const Yb = Date.now(),
            Vb = Object.keys(bb).filter((Qb => Yb - bb[Qb].at >= 12e3 && lr(null === Lb || void 0 === Lb ? void 0 : Lb[Qb]) === bb[Qb].snapshot));
          if (0 === Vb.length) return;
          const Hb = Vb.some((Qb => {
            var Yb, Vb;
            return "search" !== (null === Lb || void 0 === Lb || null === (Yb = Lb[Qb]) || void 0 === Yb || null === (Vb = Yb.smp) || void 0 === Vb ? void 0 : Vb.kind) || bb[Qb].resend
          }));
          for (const Sb of Vb) Kb.current[Sb] = Yb;
          lb((bb => Yf(bb, (bb => !Vb.includes(bb))))), Hb && Mb(Xb("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(bb)
        }
      }), [ob]), (0, Yb.useEffect)((() => {
        lb({})
      }), [Gb]), (0, Yb.useEffect)((() => {
        mb || zb(!1)
      }), [mb]);
      const jb = (0, Yb.useCallback)((function(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Yb,
            pending: Vb,
            canAfford: Hb,
            buy: Sb
          } = pb.current, rb = null === Yb || void 0 === Yb ? void 0 : Yb[bb];
          if (!rb || bb in Vb || !1 === rb.canBuy) return !1;
          if (!Hb(rb, (0, pS.d)(rb, Lb))) return !1;
          Sb(bb, rb, Lb);
          const fb = {
            snapshot: lr(rb),
            at: Date.now(),
            resend: Qb
          };
          return pb.current.pending = {
            ...pb.current.pending,
            [bb]: fb
          }, lb((Lb => ({
            ...Lb,
            [bb]: fb
          }))), !0
        }), []),
        Ib = (0, Yb.useMemo)((() => ({
          shopInfo: Ab,
          categoryKey: Gb,
          canAfford: bb.canAfford,
          isPending: bb => bb in ab,
          gaveUpAt: bb => {
            var Lb;
            return null !== (Lb = Kb.current[bb]) && void 0 !== Lb ? Lb : 0
          },
          act: jb,
          notify: Mb
        })), [Ab, Gb, bb.canAfford, ab, jb, Mb]),
        Eb = Math.min(...Object.values(ab).map((bb => bb.at))),
        Ob = ob && Date.now() - Eb > 1500,
        Bb = Nb.length > 1,
        hb = null !== (Qb = null === (Vb = Ab[Gb]) || void 0 === Vb ? void 0 : Vb.customTitle) && void 0 !== Qb ? Qb : Gb,
        tb = null === (Hb = Ab[Gb]) || void 0 === Hb ? void 0 : Hb.description;
      let Cb = null;
      return "market" === Tb ? Cb = (0, wb.jsx)(tr, {}) : "sell" === Tb ? Cb = (0, wb.jsx)(ur, {}) : "collect" === Tb ? Cb = (0, wb.jsx)(nr, {}) : "orders" === Tb ? Cb = (0, wb.jsx)(dr, {}) : "myOrders" === Tb && (Cb = (0, wb.jsx)(bf, {})), (0, wb.jsx)(Nr.Provider, {
        value: Ib,
        children: (0, wb.jsx)("div", {
          className: "SmpShopHost",
          hidden: !ib,
          children: (0, wb.jsxs)("div", {
            className: "SmpShop",
            children: [(0, wb.jsx)("header", {
              className: "SmpHeader",
              children: (0, wb.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, wb.jsxs)("h2", {
                  children: [Tb && (0, wb.jsx)(rb.b, {
                    name: Qf[Tb]
                  }), Xb(hb)]
                }), tb && (0, wb.jsx)("p", {
                  children: (0, wb.jsx)(BS.d, {
                    text: tb
                  })
                })]
              })
            }), (0, wb.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: mb && Cb
            }), (0, wb.jsxs)("button", {
              type: "button",
              className: Sb()("SmpStatus", {
                SmpStatusWaiting: ob,
                SmpStatusFresh: !ob && null !== Pb,
                SmpStatusHasHistory: Bb
              }),
              "aria-live": "polite",
              "aria-expanded": Bb ? xb : void 0,
              onClick: () => {
                Bb && zb((bb => !bb))
              },
              children: [ob ? (0, wb.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, wb.jsx)(Lr, {}), Xb(Ob ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Nb[0] ? (0, wb.jsx)("span", {
                className: "SmpStatusText",
                children: (0, wb.jsx)(BS.d, {
                  text: Nb[0].text
                })
              }, Nb[0].id) : (0, wb.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Xb("smpShop:ready")
              }), Bb && (0, wb.jsx)("small", {
                children: Xb("smpShop:recentMessages", {
                  count: Nb.length
                })
              })]
            }), xb && Bb && (0, wb.jsx)("div", {
              className: "SmpStatusHistory",
              children: Nb.map((bb => (0, wb.jsx)("div", {
                children: (0, wb.jsx)(BS.d, {
                  text: bb.text
                })
              }, bb.id)))
            })]
          })
        })
      })
    }
    var Hf = Qb(2454),
      Sf = Qb(36831);
    const rf = "\x1floadout";

    function ff(bb) {
      const Lb = [];
      for (const Qb in bb) {
        const Yb = bb[Qb].loadout;
        Yb && Lb.push({
          categoryKey: Qb,
          config: Yb
        })
      }
      return Lb.sort(((bb, Lb) => mf(bb.config) - mf(Lb.config)))
    }

    function mf(bb) {
      return "gun" === bb.slot ? 0 : bb.tier
    }

    function Af(bb) {
      const Lb = [];
      for (const Qb of (0, yS.j)(bb)) bb[Qb].loadout ? Lb.includes(rf) || Lb.push(rf) : Lb.push(Qb);
      return Lb
    }

    function Ff(bb, Lb) {
      const Qb = [];
      for (const Yb in bb) {
        const Vb = bb[Yb].loadout;
        (null === Vb || void 0 === Vb ? void 0 : Vb.kind) === Lb && Qb.push({
          key: Yb,
          item: bb[Yb],
          meta: Vb
        })
      }
      return Qb.sort(((bb, Lb) => {
        const Qb = Xf(bb.meta) - Xf(Lb.meta);
        return 0 !== Qb ? Qb : bb.meta.free !== Lb.meta.free ? bb.meta.free ? -1 : 1 : bb.key.localeCompare(Lb.key)
      }))
    }
    const wf = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Xf(bb) {
      return "gun" === bb.kind ? wf.indexOf(bb.gunClass) : 0
    }
    const Gf = ["damage", "fireRate", "accuracy"];

    function Tf(bb, Lb) {
      var Qb, Yb, Vb;
      const Hb = Sf.e[bb];
      if (!Hb) return null;
      const Sb = {
        ...Hb,
        ...Lb
      };
      return {
        damage: Sb.damage * (null !== (Qb = Sb.shotPelletCount) && void 0 !== Qb ? Qb : 1),
        fireRate: kf(Sb.fireRate, null !== (Yb = Sb.burstCount) && void 0 !== Yb ? Yb : 1, null !== (Vb = Sb.burstDelay) && void 0 !== Vb ? Vb : 0),
        accuracy: -(Sb.altInaccuracyStanding + Sb.altInaccuracyFromShot),
        clipSize: Sb.clipSize
      }
    }

    function kf(bb, Lb, Qb) {
      return 6e4 * Lb / (6e4 / bb + (Lb - 1) * Qb)
    }

    function af(bb, Lb, Qb, Yb) {
      if ("accuracy" !== bb) return Qb <= 0 ? 1 : Lb / Qb;
      const Vb = Math.sqrt(-Yb) - Math.sqrt(-Qb);
      return Vb <= 0 ? 1 : 1 - (Math.sqrt(-Lb) - Math.sqrt(-Qb)) / Vb * .94
    }

    function lf(bb) {
      let {
        iconName: Lb
      } = bb;
      return xb.gameBridge.lookup("isItemName", Lb) ? (0, wb.jsx)(jS.c, {
        itemName: Lb,
        amount: 1
      }) : (0, wb.jsx)(rb.b, {
        name: Lb,
        className: "2x"
      })
    }

    function Nf(bb) {
      let {
        currency: Lb,
        className: Qb,
        iconRef: Yb
      } = bb;
      return (0, wb.jsx)("span", {
        ref: Yb,
        className: Qb,
        style: {
          color: Lb.iconColour
        },
        children: (0, wb.jsx)(lf, {
          iconName: Lb.icon
        })
      })
    }
    const sf = {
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

    function xf(bb) {
      let {
        entry: Lb,
        stats: Qb,
        bars: Yb,
        compared: Vb,
        buy: Hb,
        canAfford: mb,
        currency: Ab
      } = bb;
      const {
        t: Fb
      } = (0, fb.F)(), {
        meta: Xb
      } = Lb;
      return (0, wb.jsxs)("div", {
        className: Sb()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Xb.equipped,
          LoadoutCardLocked: !Xb.unlocked
        }),
        children: [!Xb.unlocked && (0, wb.jsx)(rb.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, wb.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, wb.jsx)(jS.c, {
            itemName: Xb.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, wb.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, wb.jsx)("b", {
            children: Lb.key
          }), (0, wb.jsxs)("small", {
            children: [Fb(sf[Xb.gunClass]), Qb && (0, wb.jsxs)(wb.Fragment, {
              children: [" \xb7 ", Fb("loadoutShop:rounds", {
                count: Qb.clipSize
              })]
            })]
          })]
        }), Qb && Yb && (0, wb.jsx)("div", {
          className: "LoadoutStats",
          children: Gf.map((bb => {
            const Lb = Vb ? function(bb, Lb) {
              const Qb = Math.max(Math.abs(bb), Math.abs(Lb), 1);
              return Math.abs(bb - Lb) / Qb < .05 ? null : bb > Lb ? "better" : "worse"
            }(Qb[bb], Vb[bb]) : null;
            return (0, wb.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, wb.jsx)("span", {
                children: Fb(`loadoutShop:${bb}`)
              }), (0, wb.jsx)("div", {
                className: "LoadoutBar",
                children: (0, wb.jsx)("i", {
                  className: Sb()({
                    LoadoutBarBetter: "better" === Lb,
                    LoadoutBarWorse: "worse" === Lb
                  }),
                  style: {
                    width: 100 * Yb[bb] + "%"
                  }
                })
              })]
            }, bb)
          }))
        }), (0, wb.jsx)(Pf, {
          entry: Lb,
          buy: Hb,
          canAfford: mb,
          currency: Ab
        })]
      })
    }

    function zf(bb) {
      let {
        entry: Lb,
        buy: Qb,
        canAfford: Yb,
        currency: Vb
      } = bb;
      const {
        meta: Hb
      } = Lb;
      return (0, wb.jsxs)("div", {
        className: Sb()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Hb.equipped,
          LoadoutCardLocked: !Hb.unlocked
        }),
        children: [!Hb.unlocked && (0, wb.jsx)(rb.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, wb.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, wb.jsx)(rb.b, {
            name: Hb.icon
          })
        }), (0, wb.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, wb.jsx)("b", {
            children: Lb.key
          }), (0, wb.jsx)("small", {
            children: Hb.description
          })]
        }), (0, wb.jsx)(Pf, {
          entry: Lb,
          buy: Qb,
          canAfford: Yb,
          currency: Vb
        })]
      })
    }

    function Pf(bb) {
      let {
        entry: Lb,
        buy: Qb,
        canAfford: Yb,
        currency: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), {
        meta: mb,
        item: Fb
      } = Lb, Xb = () => {
        Qb(Lb.key, Fb)
      };
      return (0, wb.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [mb.equipped && (0, wb.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, wb.jsx)(rb.b, {
            name: "check"
          }), Hb("loadoutShop:equipped")]
        }), mb.unlocked && !mb.equipped && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)("span", {
            className: "LoadoutCardState",
            children: mb.free ? Hb("loadoutShop:free") : Hb("loadoutShop:owned")
          }), (0, wb.jsx)(Ab.e, {
            className: "LoadoutCardButton",
            disabled: !Yb,
            onClick: Xb,
            children: Hb("loadoutShop:equip")
          })]
        }), !mb.unlocked && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsxs)("span", {
            className: Sb()("LoadoutPrice", {
              LoadoutPriceShort: !Yb
            }),
            children: [Vb && (0, wb.jsx)(Nf, {
              currency: Vb,
              className: "LoadoutPriceIcon"
            }), Fb.cost]
          }), (0, wb.jsx)(Ab.m, {
            className: "LoadoutCardButton",
            disabled: !Yb,
            onClick: Xb,
            children: Hb("loadoutShop:unlock")
          })]
        })]
      })
    }

    function gf(bb) {
      let {
        shopInfo: Lb,
        selectedCategoryKey: Qb,
        selectCategory: Vb,
        buy: Hb,
        canAfford: Sb,
        currencyAmounts: rb
      } = bb;
      const {
        t: mb
      } = (0, fb.F)(), Ab = ff(Lb), {
        loadout: Fb,
        items: Xb
      } = Lb[Qb], Gb = bb => Sb(bb, (0, pS.d)(bb, null)), Tb = {
        buy: (bb, Lb) => {
          Gb(Lb) && Hb(bb, Lb)
        },
        affordable: Gb,
        currencyAmounts: rb
      };
      return (0, wb.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, wb.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, wb.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, wb.jsx)("h2", {
              children: mb("loadoutShop:title")
            }), (0, wb.jsx)("p", {
              children: mb("loadoutShop:subtitle")
            })]
          }), (0, wb.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Ab.map((bb => {
              var Hb, Sb;
              const {
                config: fb
              } = bb;
              return (0, wb.jsxs)(Yb.Fragment, {
                children: ["perk" === fb.slot && (0, wb.jsx)(ef, {
                  points: fb.points,
                  reached: (null !== (Hb = null === rb || void 0 === rb || null === (Sb = rb[fb.pointsCurrency]) || void 0 === Sb ? void 0 : Sb.amount) && void 0 !== Hb ? Hb : 0) >= fb.points
                }), (0, wb.jsx)(Kf, {
                  slot: bb,
                  items: Lb[bb.categoryKey].items,
                  selected: bb.categoryKey === Qb,
                  onClick: () => {
                    Vb(bb.categoryKey)
                  }
                })]
              }, bb.categoryKey)
            }))
          }), (0, wb.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Fb || void 0 === Fb ? void 0 : Fb.slot) && (0, wb.jsx)(Mf, {
              items: Xb,
              ...Tb
            }), "perk" === (null === Fb || void 0 === Fb ? void 0 : Fb.slot) && (0, wb.jsxs)(wb.Fragment, {
              children: [(0, wb.jsx)("p", {
                className: "LoadoutPickerNote",
                children: mb("loadoutShop:tierPicker", {
                  tier: Fb.tier,
                  points: Fb.points
                })
              }), (0, wb.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Ff(Xb, "perk").map((bb => (0, wb.jsx)(zf, {
                  entry: bb,
                  buy: Tb.buy,
                  canAfford: Gb(bb.item),
                  currency: Jf(rb, bb.item)
                }, bb.key)))
              })]
            })]
          })]
        })
      })
    }

    function Jf(bb, Lb) {
      return Lb.currency ? null === bb || void 0 === bb ? void 0 : bb[Lb.currency] : void 0
    }

    function ef(bb) {
      let {
        points: Lb,
        reached: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return (0, wb.jsxs)("div", {
        className: Sb()("LoadoutStep", {
          LoadoutStepReached: Qb
        }),
        title: Yb("loadoutShop:pointsTooltip", {
          points: Lb
        }),
        children: [(0, wb.jsx)(rb.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, wb.jsxs)("span", {
          children: [Qb && (0, wb.jsx)(rb.b, {
            name: "check"
          }), Yb("loadoutShop:points", {
            points: Lb
          })]
        })]
      })
    }

    function Kf(bb) {
      let {
        slot: Lb,
        items: Qb,
        selected: Yb,
        onClick: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), {
        config: mb
      } = Lb, Ab = "gun" === mb.slot ? pf(Ff(Qb, "gun")) : pf(Ff(Qb, "perk")), Fb = "gun" === mb.slot ? Hb("loadoutShop:gun") : Hb("loadoutShop:tier", {
        tier: mb.tier
      });
      return (0, wb.jsxs)("button", {
        type: "button",
        className: Sb()("LoadoutSlot", {
          LoadoutSlotSelected: Yb,
          LoadoutSlotEmpty: !Ab
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Yb ? "true" : void 0,
        "aria-pressed": Yb,
        onClick: Vb,
        children: [(0, wb.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Ab || void 0 === Ab ? void 0 : Ab.meta.kind) && (0, wb.jsx)(jS.c, {
            itemName: Ab.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Ab || void 0 === Ab ? void 0 : Ab.meta.kind) && (0, wb.jsx)(rb.b, {
            name: Ab.meta.icon
          }), !Ab && (0, wb.jsx)(rb.b, {
            name: "plus"
          })]
        }), (0, wb.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, wb.jsx)("small", {
            children: Fb
          }), (0, wb.jsx)("b", {
            children: Ab ? Ab.key : Hb("gun" === mb.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function pf(bb) {
      var Lb;
      return null !== (Lb = bb.find((bb => bb.meta.equipped))) && void 0 !== Lb ? Lb : null
    }

    function Mf(bb) {
      let {
        items: Lb,
        buy: Qb,
        affordable: Yb,
        currencyAmounts: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), Sb = Ff(Lb, "gun"), rb = pf(Sb), mb = {};
      for (const {
          meta: fb
        }
        of Sb) {
        const bb = Hf.b.get(`${fb.gun}GunStats`),
          Lb = Tf(fb.gun, bb);
        Lb && (mb[fb.gun] = Lb)
      }
      const Ab = function(bb) {
          const Lb = {},
            Qb = {};
          for (const Vb of Gf) {
            Lb[Vb] = -1 / 0, Qb[Vb] = 1 / 0;
            for (const Yb in bb) Lb[Vb] = Math.max(Lb[Vb], bb[Yb][Vb]), Qb[Vb] = Math.min(Qb[Vb], bb[Yb][Vb])
          }
          const Yb = {};
          for (const Vb in bb) {
            Yb[Vb] = {};
            for (const Hb of Gf) Yb[Vb][Hb] = Math.max(.06, af(Hb, bb[Vb][Hb], Lb[Hb], Qb[Hb]))
          }
          return Yb
        }(mb),
        Fb = rb ? mb[rb.meta.gun] : void 0,
        [Xb, Gb] = Hb("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, wb.jsxs)(wb.Fragment, {
        children: [rb && (0, wb.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Xb, (0, wb.jsx)("b", {
            className: "LoadoutGold",
            children: rb.key
          }), Gb]
        }), (0, wb.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Sb.map((bb => (0, wb.jsx)(xf, {
            entry: bb,
            stats: mb[bb.meta.gun],
            bars: Ab[bb.meta.gun],
            compared: bb.meta.equipped ? void 0 : Fb,
            buy: Qb,
            canAfford: Yb(bb.item),
            currency: Jf(Vb, bb.item)
          }, bb.key)))
        })]
      })
    }
    var of = Qb(2169);
    const jf = (0, Yb.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var If = Qb(5476),
      Ef = Qb(36835);

    function Of(bb, Lb, Qb) {
      const Yb = bb.filter((bb => bb !== Lb));
      return Yb.splice(Qb, 0, Lb), Yb
    }

    function Bf(bb, Lb) {
      return bb.length === Lb.length && bb.every(((bb, Qb) => bb === Lb[Qb]))
    }
    var hf = Qb(36845);

    function tf(bb) {
      let {
        count: Lb,
        max: Qb,
        canReset: Vb,
        onReset: Hb,
        onDone: mb
      } = bb;
      const {
        t: Ab
      } = (0, fb.F)(), [Fb, Xb] = (0, Yb.useState)(!1);
      return (0, Yb.useEffect)((() => {
        if (!Fb) return;
        const bb = window.setTimeout((() => {
          Xb(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(bb)
        }
      }), [Fb]), (0, wb.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, wb.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Ab("bedwarsShop:editing")
        }), (0, wb.jsxs)("span", {
          className: Sb()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Lb >= Qb
          }),
          title: Ab("bedwarsShop:pinnedCount", {
            pinned: Lb,
            max: Qb
          }),
          children: [(0, wb.jsx)(rb.b, {
            name: "thumbs-up"
          }), Lb, "/", Qb]
        }), (0, wb.jsxs)("button", {
          type: "button",
          className: Sb()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Fb
          }),
          disabled: !Vb,
          "aria-label": Ab("bedwarsShop:resetQuickBuy"),
          title: Ab("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Fb ? (Xb(!1), Hb()) : Xb(!0)
          },
          children: [(0, wb.jsx)(rb.b, {
            name: "rotate-left"
          }), Fb && Ab("bedwarsShop:resetConfirm")]
        }), (0, wb.jsxs)("button", {
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: mb,
          children: [(0, wb.jsx)(rb.b, {
            name: "check"
          }), Ab("bedwarsShop:done")]
        })]
      })
    }
    var Cf = Qb(36852);

    function qf(bb) {
      let {
        item: Lb,
        state: Qb,
        currency: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)();
      if ("done" === Qb || "lost" === Qb) {
        var Hb;
        const bb = null === (Hb = Lb.bedwars) || void 0 === Hb ? void 0 : Hb.tiers,
          Yb = void 0 !== bb && bb.owned >= bb.total;
        return (0, wb.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, wb.jsx)(rb.b, {
            name: "done" === Qb ? "check" : "xmark"
          }), Yb && Vb("bedwarsShop:max"), !Yb && Lb.buyButtonText && (0, wb.jsx)(BS.d, {
            text: Lb.buyButtonText
          })]
        })
      }
      return (0, wb.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Yb && (0, wb.jsx)(Nf, {
          currency: Yb,
          className: "BedwarsTilePriceIcon"
        }), (0, wb.jsx)("b", {
          children: (0, pS.d)(Lb, null)
        }), "short" === Qb && (0, wb.jsx)(rb.b, {
          name: "lock"
        })]
      })
    }

    function uf(bb) {
      var Lb;
      let {
        item: Qb
      } = bb;
      return (0, wb.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, wb.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Qb.image && (0, wb.jsx)(ES, {
            item: Qb
          }), (null !== (Lb = Qb.amount) && void 0 !== Lb ? Lb : 0) > 1 && (0, wb.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Qb.amount
          })]
        })
      })
    }

    function yf(bb) {
      var Lb, Qb, Vb, Hb, mb;
      let {
        itemKey: Ab,
        keyCode: Fb,
        touch: Xb,
        item: Gb,
        state: Tb,
        currency: kb,
        waiting: ib,
        actions: ab
      } = bb;
      const {
        t: lb
      } = (0, fb.F)(), Nb = (0, Yb.useRef)(null), sb = (0, Yb.useRef)({
        itemKey: Ab,
        state: Tb,
        actions: ab
      });
      sb.current = {
        itemKey: Ab,
        state: Tb,
        actions: ab
      };
      const xb = (0, Yb.useRef)(null),
        zb = (0, Yb.useRef)(0),
        Pb = (0, Yb.useRef)(0),
        gb = (0, Yb.useRef)(null),
        Jb = (0, Yb.useRef)(!1),
        eb = !0 === (null === (Lb = Gb.bedwars) || void 0 === Lb ? void 0 : Lb.stackable),
        Kb = null === (Qb = Gb.bedwars) || void 0 === Qb ? void 0 : Qb.board,
        pb = () => {
          var bb, Lb;
          window.clearTimeout(zb.current), window.clearInterval(Pb.current), null === (bb = gb.current) || void 0 === bb || bb.abort(), gb.current = null, xb.current = null, null === (Lb = Nb.current) || void 0 === Lb || Lb.classList.remove("BedwarsTileHolding")
        };
      (0, Yb.useEffect)((() => pb), []);
      return (0, wb.jsxs)("button", {
        ref: Nb,
        type: "button",
        className: Sb()("BedwarsTile", `BedwarsTile-${Tb}`),
        "data-key-code": null !== Fb && void 0 !== Fb ? Fb : void 0,
        "aria-disabled": "done" === Tb || "lost" === Tb || void 0,
        "data-pad-repeat": null !== (Vb = (0, qS.d)(Gb)) && void 0 !== Vb ? Vb : void 0,
        "data-pad-repeat-wait": ib || void 0,
        onPointerDown: bb => {
          if (bb.button > 0 || (0, CS.v)(bb.nativeEvent)) return;
          pb(), Jb.current = !1, xb.current = {
            x: bb.clientX,
            y: bb.clientY
          };
          const Lb = "mouse" !== bb.pointerType;
          zb.current = window.setTimeout((() => {
            (bb => {
              const Lb = Nb.current;
              if (!xb.current || !Lb) return;
              const Qb = eb && "buy" === sb.current.state;
              if ((Qb || bb) && (Jb.current = !0, bb && sb.current.actions.showTip(sb.current.itemKey, Lb), Qb && sb.current.actions.attempt(sb.current.itemKey, Lb, !1))) {
                Lb.classList.add("BedwarsTileHolding");
                const bb = new AbortController;
                window.addEventListener("pointerdown", pb, {
                  capture: !0,
                  signal: bb.signal
                }), window.addEventListener("blur", pb, {
                  signal: bb.signal
                }), document.addEventListener("visibilitychange", pb, {
                  signal: bb.signal
                }), gb.current = bb;
                let Qb = 0;
                Pb.current = window.setInterval((() => {
                  (++Qb > 16 || !sb.current.actions.attempt(sb.current.itemKey, Lb, !0)) && pb()
                }), 250)
              }
            })(Lb)
          }), 380)
        },
        onPointerMove: bb => {
          const Lb = xb.current;
          !Lb || Jb.current || (0, PS.c)(Lb, bb) || window.clearTimeout(zb.current)
        },
        onPointerUp: pb,
        onPointerCancel: pb,
        onPointerLeave: bb => {
          pb(), "mouse" === bb.pointerType && ab.showTip(null, null)
        },
        onPointerEnter: bb => {
          "mouse" === bb.pointerType && Nb.current && ab.showTip(Ab, Nb.current)
        },
        onContextMenu: bb => {
          bb.preventDefault()
        },
        onClick: bb => {
          const Lb = Jb.current && bb.detail > 0;
          bb.detail > 0 && (Jb.current = !1), Lb || Nb.current && ab.attempt(Ab, Nb.current, !1)
        },
        children: [(Fb || Xb || Gb.badge) && (0, wb.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Fb && (0, wb.jsx)(TV.b, {
            keyCode: Fb,
            padHidesKey: !0
          }), Xb && (0, wb.jsx)("span", {
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: bb => {
              bb.stopPropagation()
            },
            onClick: bb => {
              bb.stopPropagation(), ab.showTip(Ab, Nb.current)
            },
            children: (0, wb.jsx)(rb.b, {
              name: "circle-info"
            })
          }), Gb.badge && (0, wb.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, wb.jsx)(BS.d, {
              text: Gb.badge.text
            })
          })]
        }), (null === (Hb = Gb.bedwars) || void 0 === Hb ? void 0 : Hb.tiers) && (0, wb.jsx)(Cf.b, {
          owned: Gb.bedwars.tiers.owned,
          total: Gb.bedwars.tiers.total
        }), (0, wb.jsx)(uf, {
          item: Gb
        }), (0, wb.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Kb && lb(`bedwarsShop:${Kb}`), !Kb && (0, wb.jsx)(BS.d, {
            text: null !== (mb = Gb.customTitle) && void 0 !== mb ? mb : Ab
          })]
        }), Kb && (0, wb.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, wb.jsx)(BS.d, {
            text: Gb.description
          })
        }), (0, wb.jsx)(qf, {
          item: Gb,
          state: Tb,
          currency: kb
        })]
      })
    }

    function Wf(bb) {
      bb.animate([{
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

    function Df(bb) {
      var Lb, Qb;
      let {
        itemKey: Yb,
        item: Vb,
        className: Hb,
        corner: rb,
        extra: fb,
        bar: mb,
        ...Ab
      } = bb;
      return (0, wb.jsxs)("button", {
        type: "button",
        className: Sb()("BedwarsTile", "BedwarsEditTile", Hb),
        onContextMenu: bb => {
          bb.preventDefault()
        },
        ...Ab,
        children: [(0, wb.jsx)("span", {
          className: "BedwarsTileCorner",
          children: rb
        }), fb, (null === (Lb = Vb.bedwars) || void 0 === Lb ? void 0 : Lb.tiers) && (0, wb.jsx)(Cf.b, {
          owned: Vb.bedwars.tiers.owned,
          total: Vb.bedwars.tiers.total
        }), (0, wb.jsx)(uf, {
          item: Vb
        }), (0, wb.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, wb.jsx)(BS.d, {
            text: null !== (Qb = Vb.customTitle) && void 0 !== Qb ? Qb : Yb
          })
        }), mb]
      })
    }

    function Uf(bb) {
      let {
        shopInfo: Lb,
        categoryKey: Qb,
        editable: Vb,
        draft: Hb,
        setDraft: mb,
        touch: Ab,
        tileStateOf: Fb,
        currencyOf: Xb,
        keyCodes: Gb
      } = bb;
      const {
        t: Tb
      } = (0, fb.F)(), kb = Vb.maxPins, [ib, ab] = (0, Yb.useState)(null), lb = null !== ib && Hb.includes(ib) ? ib : null, Nb = function(bb) {
        const [Lb, Qb] = (0, Yb.useState)(null), Vb = (0, Yb.useRef)(null), Hb = (0, Yb.useRef)(null), Sb = (0, Yb.useRef)(!1), rb = (0, Yb.useRef)(bb);
        return rb.current = bb, (0, Yb.useEffect)((() => () => {
          var bb;
          null === (bb = Hb.current) || void 0 === bb || bb.abort()
        }), []), {
          dragging: Lb,
          ghostRef: Vb,
          onPointerDown: (bb, Lb) => {
            var Yb;
            if (Sb.current = !1, Lb.button > 0 || (0, CS.v)(Lb.nativeEvent)) return;
            null === (Yb = Hb.current) || void 0 === Yb || Yb.abort();
            const fb = new AbortController;
            Hb.current = fb;
            const mb = {
                x: Lb.clientX,
                y: Lb.clientY
              },
              Ab = Lb.pointerId;
            let Fb = !1;
            window.addEventListener("pointermove", (Lb => {
              if (Lb.pointerId !== Ab || !Fb && (0, PS.c)(mb, Lb)) return;
              Fb || (Fb = !0, Qb({
                pin: bb,
                x: Lb.clientX,
                y: Lb.clientY
              }));
              const Yb = Vb.current;
              Yb && (Yb.style.left = `${Lb.clientX}px`, Yb.style.top = `${Lb.clientY}px`), rb.current(bb, Lb.clientX, Lb.clientY)
            }), {
              signal: fb.signal
            });
            const wb = bb => {
              bb.pointerId === Ab && (fb.abort(), Fb && (Sb.current = !0, Qb(null)))
            };
            window.addEventListener("pointerup", wb, {
              signal: fb.signal
            }), window.addEventListener("pointercancel", wb, {
              signal: fb.signal
            })
          },
          endsDrag: () => {
            const bb = Sb.current;
            return Sb.current = !1, bb
          }
        }
      }(((bb, Lb, Qb) => {
        var Yb;
        const Vb = null === (Yb = document.elementFromPoint(Lb, Qb)) || void 0 === Yb ? void 0 : Yb.closest("[data-qb-slot]"),
          Sb = Vb ? Math.min(Number(Vb.dataset.qbSlot), Hb.length - 1) : -1; - 1 !== Sb && Hb[Sb] !== bb && mb(Of(Hb, bb, Sb))
      })), sb = Lb[Qb].items;
      if (Qb !== Vb.categoryKey) return (0, wb.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Ef.u)(sb).map((bb => {
          var Lb;
          const Qb = sb[bb],
            Yb = null === (Lb = Qb.bedwars) || void 0 === Lb ? void 0 : Lb.pin,
            Vb = void 0 !== Yb && Hb.includes(Yb);
          return (0, wb.jsx)(Df, {
            itemKey: bb,
            item: Qb,
            className: Sb()({
              BedwarsEditTilePinned: Vb,
              BedwarsEditTileOff: void 0 === Yb || !Vb && Hb.length >= kb
            }),
            "aria-disabled": void 0 === Yb || void 0,
            "aria-pressed": Vb,
            corner: null,
            bar: (0, wb.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, wb.jsx)(rb.b, {
                name: Vb ? "check" : "plus"
              }), Tb(Vb ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: bb => {
              const Lb = void 0 === Yb ? null : function(bb, Lb, Qb) {
                return bb.includes(Lb) ? bb.filter((bb => bb !== Lb)) : bb.length < Qb ? [...bb, Lb] : null
              }(Hb, Yb, kb);
              Lb ? mb(Lb) : Wf(bb.currentTarget)
            }
          }, bb)
        }))
      });
      const xb = function(bb) {
          const Lb = new Map;
          for (const {
              categoryKey: Yb,
              tab: Vb
            }
            of(0, Ef.h)(bb)) {
            if (null === Vb || "quickBuy" === Vb) continue;
            const Hb = bb[Yb].items;
            for (const bb in Hb) {
              var Qb;
              const Vb = null === (Qb = Hb[bb].bedwars) || void 0 === Qb ? void 0 : Qb.pin;
              void 0 === Vb || Lb.has(Vb) || Lb.set(Vb, {
                categoryKey: Yb,
                itemKey: bb
              })
            }
          }
          return Lb
        }(Lb),
        zb = Hb.flatMap((bb => {
          const Qb = xb.get(bb);
          return Qb ? [{
            pin: bb,
            ...Qb,
            item: Lb[Qb.categoryKey].items[Qb.itemKey]
          }] : []
        })),
        Pb = function(bb) {
          return (0, Ef.u)(bb).filter((Lb => {
            var Qb;
            return void 0 === (null === (Qb = bb[Lb].bedwars) || void 0 === Qb ? void 0 : Qb.pin)
          }))
        }(sb),
        gb = Math.max(0, kb - zb.length),
        Jb = Nb.dragging && xb.get(Nb.dragging.pin),
        eb = bb => {
          null !== lb && mb(Of(Hb, lb, Math.min(bb, Hb.length - 1))), ab(null)
        };
      return (0, wb.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [zb.map(((bb, Lb) => {
          var Qb, Yb;
          let {
            pin: Vb,
            itemKey: fb,
            item: kb
          } = bb;
          const ib = Ab ? null : null !== (Qb = Gb[Lb]) && void 0 !== Qb ? Qb : null;
          return (0, wb.jsx)(Df, {
            itemKey: fb,
            item: kb,
            className: Sb()("BedwarsEditTileMovable", `BedwarsTile-${Fb(kb)}`, {
              BedwarsEditTileSelected: lb === Vb,
              BedwarsEditTileDragging: (null === (Yb = Nb.dragging) || void 0 === Yb ? void 0 : Yb.pin) === Vb
            }),
            "data-qb-slot": Lb,
            "data-pad-key": `quickBuy-${Vb}`,
            "aria-pressed": lb === Vb,
            corner: (0, wb.jsxs)(wb.Fragment, {
              children: [ib && (0, wb.jsx)(TV.b, {
                keyCode: ib,
                padHidesKey: !0
              }), Ab && (0, wb.jsx)(rb.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, wb.jsx)("span", {
              className: "BedwarsEditRemove",
              "aria-label": Tb("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: bb => {
                bb.stopPropagation()
              },
              onClick: bb => {
                bb.stopPropagation(), ab(null), mb(Hb.filter((bb => bb !== Vb)))
              },
              children: (0, wb.jsx)(rb.b, {
                name: "xmark"
              })
            }),
            bar: (0, wb.jsx)(qf, {
              item: kb,
              state: Fb(kb),
              currency: Xb(kb)
            }),
            onPointerDown: bb => {
              Nb.onPointerDown(Vb, bb)
            },
            onClick: () => {
              Nb.endsDrag() || (null === lb || lb === Vb ? ab(lb === Vb ? null : Vb) : eb(Lb))
            }
          }, Vb)
        })), Pb.map(((bb, Lb) => {
          var Qb;
          const Yb = sb[bb],
            Vb = Ab ? null : null !== (Qb = Gb[zb.length + Lb]) && void 0 !== Qb ? Qb : null;
          return (0, wb.jsx)(Df, {
            itemKey: bb,
            item: Yb,
            className: Sb()("BedwarsEditTileLocked", `BedwarsTile-${Fb(Yb)}`),
            "data-qb-slot": zb.length + Lb,
            title: Tb("bedwarsShop:luckyLocked"),
            corner: (0, wb.jsxs)(wb.Fragment, {
              children: [Vb && (0, wb.jsx)(TV.b, {
                keyCode: Vb,
                padHidesKey: !0
              }), Yb.badge && (0, wb.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, wb.jsx)(BS.d, {
                  text: Yb.badge.text
                })
              })]
            }),
            extra: (0, wb.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, wb.jsx)(rb.b, {
                name: "lock"
              })
            }),
            bar: (0, wb.jsx)(qf, {
              item: Yb,
              state: Fb(Yb),
              currency: Xb(Yb)
            }),
            onClick: bb => {
              null === lb ? Wf(bb.currentTarget) : eb(Hb.length - 1)
            }
          }, bb)
        })), Array.from({
          length: gb
        }, ((bb, Lb) => (0, wb.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": zb.length + Pb.length + Lb,
          children: (0, wb.jsx)(rb.b, {
            name: "plus"
          })
        }, Lb))), Nb.dragging && Jb && (0, wb.jsx)("span", {
          ref: Nb.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Nb.dragging.x,
            top: Nb.dragging.y
          },
          children: (0, wb.jsx)(ES, {
            item: Lb[Jb.categoryKey].items[Jb.itemKey]
          })
        })]
      })
    }
    var Zf = Qb(2457);
    const nf = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up"
      },
      vf = new Map([
        [Zf.g, "shield-halved"],
        [Zf.h, "gavel"],
        [Zf.l, "hammer"]
      ]);

    function Rf(bb) {
      let {
        tabs: Lb,
        labels: Qb,
        named: Yb,
        selectedCategoryKey: Vb,
        selectCategory: Hb,
        quickBuyDot: Ab,
        disabled: Fb,
        editKey: Xb,
        manageLobby: Gb
      } = bb;
      const {
        t: Tb
      } = (0, fb.F)();
      return (0, wb.jsxs)("nav", {
        className: Sb()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Yb
        }),
        "data-pad-tabs": "2",
        children: [Lb.map(((bb, Lb) => {
          var fb;
          const {
            categoryKey: Xb,
            tab: Gb
          } = bb, Tb = Xb === Vb, kb = Qb[Lb];
          return (0, wb.jsxs)("button", {
            type: "button",
            className: Sb()("BedwarsShopTab", {
              BedwarsShopTabSelected: Tb
            }),
            "aria-label": Yb ? void 0 : kb,
            title: Yb ? void 0 : kb,
            "aria-pressed": Tb,
            disabled: Fb(bb),
            "data-pad-tab": !0,
            "data-pad-selected": Tb ? "true" : void 0,
            "data-pad-default-focus": Tb && (0, qS.e)(Xb) || void 0,
            onClick: () => {
              Hb(Xb)
            },
            children: [(0, wb.jsx)(rb.b, {
              name: null === Gb ? null !== (fb = vf.get(Xb)) && void 0 !== fb ? fb : "list" : nf[Gb]
            }), Yb && (0, wb.jsx)("span", {
              className: "BedwarsShopTabName",
              children: kb
            }), "quickBuy" === Gb && !Tb && Ab && (0, wb.jsx)(mb.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Xb)
        })), Xb && (0, wb.jsx)("button", {
          type: "button",
          className: Sb()("BedwarsShopTab", {
            BedwarsShopTabSelected: Xb.editing
          }),
          "aria-label": Tb(Xb.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Tb(Xb.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Xb.editing,
          disabled: Xb.disabled,
          onClick: Xb.toggle,
          children: (0, wb.jsx)(rb.b, {
            name: Xb.editing ? "check" : "pen"
          })
        }), Gb && (0, wb.jsx)("button", {
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Tb("lobbyManageEntry:manageLobby"),
          title: Tb("lobbyManageEntry:manageLobby"),
          onClick: Gb,
          "data-pad-destructive": !0,
          children: (0, wb.jsx)(rb.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function df(bb) {
      var Lb;
      const Qb = function(bb) {
          var Lb;
          const Qb = (0, Ef.h)(bb).find((bb => {
              let {
                tab: Lb
              } = bb;
              return "quickBuy" === Lb
            })),
            Yb = Qb && (null === (Lb = bb[Qb.categoryKey].bedwars) || void 0 === Lb ? void 0 : Lb.quickBuy);
          return Qb && Yb ? {
            categoryKey: Qb.categoryKey,
            ...Yb
          } : null
        }(bb),
        [Vb, Hb] = (0, Yb.useState)(null),
        Sb = (0, Yb.useRef)(Vb);
      Sb.current = Vb;
      const rb = null === Qb || void 0 === Qb ? void 0 : Qb.pins,
        fb = (0, Yb.useRef)(rb);
      fb.current = rb;
      const [mb, Ab] = (0, Yb.useState)(null), Fb = () => {
        var bb;
        const Lb = Sb.current;
        if (!Lb) return null;
        const Qb = null !== (bb = fb.current) && void 0 !== bb ? bb : Lb.from;
        return Bf(Lb.pins, Lb.from) || Bf(Lb.pins, Qb) ? null : (xb.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Lb.pins
        }), Qb)
      }, wb = () => {
        const bb = Fb();
        bb && Ab(bb), Hb(null)
      }, Xb = null !== Qb;
      (0, Yb.useEffect)((() => {
        !Xb && Sb.current && wb()
      }), [Xb]), (0, Yb.useEffect)((() => () => {
        Fb()
      }), []);
      const Gb = null !== mb && void 0 !== rb && Bf(rb, mb);
      return mb && !Gb && Ab(null), {
        editable: Qb,
        saving: Gb,
        draft: null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.pins) && void 0 !== Lb ? Lb : null,
        setDraft: bb => {
          Hb((Lb => Lb && {
            from: Lb.from,
            pins: bb
          }))
        },
        start: () => {
          Qb && Hb({
            from: Qb.pins,
            pins: [...Qb.pins]
          })
        },
        finish: wb
      }
    }

    function bm(bb) {
      let {
        scrollerRef: Lb
      } = bb;
      const Qb = (0, Yb.useRef)(null),
        Vb = (0, Yb.useRef)(null);
      (0, Yb.useEffect)((() => {
        const bb = Lb.current,
          Yb = Qb.current,
          Hb = Vb.current;
        if (!bb || !Yb || !Hb) return;
        const Sb = () => {
          const Lb = bb.clientHeight / Math.max(1, bb.scrollHeight);
          Yb.classList.toggle("BedwarsShopScrollbarIdle", bb.scrollHeight - bb.clientHeight <= 1);
          const Qb = Math.max(28, Math.round(Yb.clientHeight * Math.min(1, Lb))),
            Vb = Math.max(1, bb.scrollHeight - bb.clientHeight);
          Hb.style.height = `${Qb}px`, Hb.style.transform = `translateY(${Math.round((Yb.clientHeight-Qb)*bb.scrollTop/Vb)}px)`
        };
        Sb(), bb.addEventListener("scroll", Sb, {
          passive: !0
        });
        const rb = new ResizeObserver(Sb);
        return rb.observe(bb), bb.firstElementChild && rb.observe(bb.firstElementChild), () => {
          bb.removeEventListener("scroll", Sb), rb.disconnect()
        }
      }), [Lb]);
      return (0, wb.jsx)("div", {
        ref: Qb,
        className: "BedwarsShopScrollbar",
        onPointerDown: bb => {
          const Qb = Lb.current,
            Yb = Vb.current;
          if (!Qb || !Yb || bb.target !== bb.currentTarget) return;
          const Hb = bb.clientY < Yb.getBoundingClientRect().top;
          Qb.scrollBy({
            top: (Hb ? -1 : 1) * Qb.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, wb.jsx)("div", {
          ref: Vb,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: bb => {
            const Yb = Lb.current,
              Hb = Qb.current,
              Sb = Vb.current;
            if (!Yb || !Hb || !Sb) return;
            bb.preventDefault(), bb.stopPropagation(), Sb.setPointerCapture(bb.pointerId);
            const rb = bb.clientY,
              fb = Yb.scrollTop,
              mb = (Yb.scrollHeight - Yb.clientHeight) / Math.max(1, Hb.clientHeight - Sb.offsetHeight),
              Ab = bb => {
                Yb.scrollTop = fb + (bb.clientY - rb) * mb
              },
              Fb = () => {
                Sb.removeEventListener("pointermove", Ab), Sb.removeEventListener("pointerup", Fb), Sb.removeEventListener("pointercancel", Fb)
              };
            Sb.addEventListener("pointermove", Ab), Sb.addEventListener("pointerup", Fb), Sb.addEventListener("pointercancel", Fb)
          }
        })
      })
    }
    var Lm = Qb(36869),
      Qm = Qb(36858),
      Ym = Qb(36867);

    function Vm(bb) {
      let {
        currencyAmounts: Lb,
        fx: Qb,
        onFxEnd: Yb
      } = bb;
      return (0, wb.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Lb && Hm(Object.keys(Lb)).map((bb => {
          const Vb = Lb[bb];
          return Vb.hidden ? null : (0, wb.jsx)(Sm, {
            currency: bb,
            info: Vb,
            fx: Qb.filter((Lb => Lb.currency === bb)),
            onFxEnd: Yb
          }, bb)
        }))
      })
    }

    function Hm(bb) {
      const Lb = bb => {
        const Lb = Ym.d.indexOf(bb);
        return -1 === Lb ? Ym.d.length : Lb
      };
      return [...bb].sort(((bb, Qb) => Lb(bb) - Lb(Qb)))
    }

    function Sm(bb) {
      var Lb;
      let {
        currency: Qb,
        info: Vb,
        fx: Hb,
        onFxEnd: rb
      } = bb;
      const fb = (0, Yb.useRef)(null),
        mb = (0, Yb.useRef)(null);
      (0, Qm.e)(Qb, mb);
      const Ab = (0, Qm.h)(Qb, Vb.amount),
        Fb = null === (Lb = Hb.findLast((bb => null === bb.amount))) || void 0 === Lb ? void 0 : Lb.id;
      return (0, Yb.useEffect)((() => {
        var bb;
        void 0 !== Fb && (null === (bb = fb.current) || void 0 === bb || bb.animate([{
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
      }), [Fb]), (0, wb.jsxs)("span", {
        ref: fb,
        className: Sb()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Ab
        }),
        title: Qb,
        children: [(0, wb.jsx)(Nf, {
          currency: Vb,
          className: "BedwarsShopChipIcon",
          iconRef: mb
        }), (0, wb.jsx)("b", {
          children: (0, Lm.e)(Ab, 4)
        }), Hb.map((bb => (0, wb.jsx)("i", {
          className: null === bb.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            rb(bb.id)
          },
          children: null !== bb.amount && `-${bb.amount}`
        }, bb.id)))]
      })
    }
    const rm = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDivShop", "EverythingMenuBody"];
    let fm = !1;

    function mm() {
      return !fm
    }
    const Am = ["upgrades", "luckyUpgrades"],
      Fm = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function wm(bb) {
      var Lb, Qb, Vb;
      const {
        shopInfo: Hb,
        selectedCategoryKey: rb,
        selectCategory: mb,
        canAfford: Ab,
        currencyAmounts: Xb,
        awaitingPurchase: Gb,
        message: Tb,
        renderCategoryRows: kb,
        manageLobby: ib
      } = bb, {
        t: ab
      } = (0, fb.F)(), {
        isTouchScreen: lb
      } = (0, Kb.m)(["isTouchScreen"]), Nb = !0 === (null === (Lb = (0, hf.e)()) || void 0 === Lb ? void 0 : Lb.goldDot), sb = (0, Yb.useContext)(jf), xb = (0, LY.r)(Fb.h) ? Ef.e : Ef.g, zb = (0, Ef.r)(Hb, xb), Pb = zb > xb.maxRows, gb = (0, Yb.useRef)(null), Jb = (0, Yb.useRef)(0), [eb, pb] = (0, Yb.useState)(null), [Mb, ob] = (0, Yb.useState)([]), [jb, Ib] = (0, Yb.useState)([]), Eb = df(Hb), Ob = Eb.draft, Bb = (0, Ef.h)(Hb), hb = (0, Yb.useRef)(null), tb = Bb.map((bb => {
        var Lb;
        let {
          categoryKey: Qb,
          tab: Yb
        } = bb;
        return ab(null === Yb ? null !== (Lb = Hb[Qb].customTitle) && void 0 !== Lb ? Lb : Qb : `bedwarsShop:${Yb}`)
      })), Cb = function(bb, Lb) {
        const [Qb, Vb] = (0, Yb.useState)(""), [Hb, Sb] = (0, Yb.useState)("measureIcons"), rb = (0, Yb.useRef)(0);
        return (0, Yb.useLayoutEffect)((() => {
          const Lb = bb.current,
            Qb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".BedwarsShopWallet");
          if (!Lb || !Qb) return;
          const Yb = new ResizeObserver((() => {
            Vb(`${Lb.offsetWidth}:${Qb.offsetWidth}`)
          }));
          return Yb.observe(Lb), Yb.observe(Qb), () => {
            Yb.disconnect()
          }
        }), [bb]), (0, Yb.useLayoutEffect)((() => {
          Sb("measureIcons")
        }), [Qb, Lb]), (0, Yb.useLayoutEffect)((() => {
          const Lb = bb.current;
          Lb && 0 !== Lb.offsetWidth && ("measureIcons" === Hb ? (rb.current = Lb.offsetHeight, Sb("measureNames")) : "measureNames" === Hb && Sb(Lb.offsetHeight > rb.current || Lb.scrollWidth > Lb.clientWidth + 1 ? "icons" : "names"))
        }), [Hb, Qb, bb]), "names" === Hb || "measureNames" === Hb
      }(hb, [...tb, ib && "manageLobby", Eb.editable && "editQuickBuy", Ob && "editing"].join()), qb = null === (Qb = Bb.find((bb => bb.categoryKey === rb))) || void 0 === Qb ? void 0 : Qb.tab, ub = null === qb, cb = Hb[rb].items, yb = (0, Ef.i)(cb), Wb = bb => Ab(bb, (0, pS.d)(bb, null)), Db = bb => bb.currency ? null === Xb || void 0 === Xb ? void 0 : Xb[bb.currency] : void 0, Ub = (0, Yb.useRef)({
        props: bb,
        items: cb,
        selectedTab: qb
      });
      Ub.current = {
        props: bb,
        items: cb,
        selectedTab: qb
      }, (0, Yb.useEffect)((() => {
        var bb;
        null === (bb = gb.current) || void 0 === bb || bb.scrollTo({
          top: 0
        }), pb(null)
      }), [rb]), (0, If.d)((bb => !lb && Fm.includes(bb.code) && !bb.ctrlKey && !bb.altKey && !bb.metaKey && !(0, of.isTypingInInput)()), (bb => {
        var Lb, Qb;
        (bb.stopPropagation(), bb.repeat) || (null === (Lb = gb.current) || void 0 === Lb || null === (Qb = Lb.querySelector(`.BedwarsTile[data-key-code="${bb.code}"]`)) || void 0 === Qb || Qb.click())
      }));
      const Zb = bb => {
          ob((Lb => [...Lb, bb]))
        },
        nb = {
          attempt: (bb, Lb, Qb) => {
            const {
              props: Yb,
              items: Vb,
              selectedTab: Hb
            } = Ub.current, Sb = Vb[bb];
            if (!Sb) return !1;
            if (Qb && Yb.awaitingPurchase) return !0;
            const rb = (0, pS.d)(Sb, null),
              fb = (0, Ef.v)(Sb, Yb.canAfford(Sb, rb));
            if ("buy" !== fb) return Lb.animate([{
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
            }), "short" === fb && Sb.currency && Zb({
              id: Jb.current++,
              currency: Sb.currency,
              amount: null
            }), !1;
            Yb.buy(bb, Sb), Lb.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Sb.currency && rb > 0 && Zb({
              id: Jb.current++,
              currency: Sb.currency,
              amount: rb
            });
            const mb = Lb.querySelector(".BedwarsTileArtBox");
            if (mb && Hb && !Am.includes(Hb)) {
              const bb = mb.getBoundingClientRect(),
                Lb = {
                  id: Jb.current++,
                  item: Sb,
                  left: bb.left,
                  top: bb.top,
                  size: bb.width,
                  drop: window.innerHeight - bb.top
                };
              Ib((bb => [...bb, Lb]))
            }
            return !0
          },
          showTip: (bb, Lb) => {
            if (null === bb || null === Lb) return void pb(null);
            const Qb = Lb.getBoundingClientRect();
            pb({
              itemKey: bb,
              left: Qb.left + Qb.width / 2,
              top: Qb.top,
              bottom: Qb.bottom
            })
          }
        },
        vb = (bb, Lb, Qb) => {
          var Yb;
          const Vb = cb[Lb];
          return (0, wb.jsx)(yf, {
            itemKey: Lb,
            keyCode: null !== (Yb = Fm[Qb]) && void 0 !== Yb ? Yb : null,
            touch: lb,
            item: Vb,
            state: (0, Ef.v)(Vb, Wb(Vb)),
            currency: Db(Vb),
            waiting: Gb,
            actions: nb
          }, bb)
        },
        Rb = Eb.editable,
        db = Rb && {
          editing: null !== Ob,
          disabled: Eb.saving,
          toggle: () => {
            null === Ob ? Eb.start() : Eb.finish(), mb(Rb.categoryKey)
          }
        },
        bL = eb ? cb[eb.itemKey] : void 0;
      ! function(bb, Lb) {
        const Qb = (0, Yb.useRef)(bb);
        Qb.current = bb, (0, Yb.useEffect)((() => {
          const bb = () => {
            fm = Qb.current, Lb(null)
          };
          return window.addEventListener("pointerdown", bb, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", bb, {
              capture: !0
            }), fm = !1
          }
        }), [Lb])
      }(void 0 !== bL, pb);
      const LL = {
        "--bwRows": Math.min(xb.maxRows, zb),
        "--bwCols": xb.columns,
        "--bwRepeat": "250ms"
      };
      return (0, wb.jsxs)("div", {
        className: Sb()("BedwarsShopHost", {
          BedwarsShopTouch: lb,
          BedwarsShopScrolls: Pb
        }),
        style: LL,
        children: [(0, wb.jsxs)("div", {
          className: Sb()("BedwarsShop", {
            BedwarsShopEditing: Ob
          }),
          children: [(0, wb.jsx)("div", {
            ref: sb,
            className: "BedwarsShopClose"
          }), (0, wb.jsxs)("header", {
            ref: hb,
            className: "BedwarsShopHead",
            children: [(0, wb.jsx)(Rf, {
              tabs: Bb,
              labels: tb,
              named: Cb,
              selectedCategoryKey: rb,
              selectCategory: mb,
              quickBuyDot: Nb,
              disabled: bb => {
                let {
                  categoryKey: Lb,
                  tab: Qb
                } = bb;
                return null !== Ob && ! function(bb, Lb) {
                  return "quickBuy" === bb || Object.values(Lb).some((bb => {
                    var Lb;
                    return void 0 !== (null === (Lb = bb.bedwars) || void 0 === Lb ? void 0 : Lb.pin)
                  }))
                }(Qb, Hb[Lb].items)
              },
              editKey: db,
              manageLobby: ib
            }), Ob && Rb && db && (0, wb.jsx)(tf, {
              count: Ob.length,
              max: Rb.maxPins,
              canReset: !Bf(Ob, Rb.defaults),
              onReset: () => {
                Eb.setDraft([...Rb.defaults])
              },
              onDone: db.toggle
            }), !Ob && (0, wb.jsx)(Vm, {
              currencyAmounts: Xb,
              fx: Mb,
              onFxEnd: bb => {
                ob((Lb => Lb.filter((Lb => Lb.id !== bb))))
              }
            })]
          }), (0, wb.jsxs)("div", {
            className: "BedwarsShopMain",
            children: [(0, wb.jsx)("div", {
              ref: gb,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                pb(null)
              },
              children: (0, wb.jsxs)("div", {
                className: "BedwarsShopWellInner",
                children: [ub && (0, wb.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: kb()
                }), yb.length > 0 && (0, wb.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": yb.length
                  },
                  children: yb.map(((bb, Lb) => {
                    let {
                      stat: Qb,
                      itemKey: Yb
                    } = bb;
                    return vb(Qb, Yb, Lb)
                  }))
                }), Ob && Rb && !ub && (0, wb.jsx)(Uf, {
                  shopInfo: Hb,
                  categoryKey: rb,
                  editable: Rb,
                  draft: Ob,
                  setDraft: Eb.setDraft,
                  touch: lb,
                  tileStateOf: bb => (0, Ef.v)(bb, Wb(bb)),
                  currencyOf: Db,
                  keyCodes: Fm
                }, rb), !Ob && !ub && (0, wb.jsx)("div", {
                  className: "BedwarsShopGrid",
                  children: (0, Ef.u)(cb).map(((bb, Lb) => vb(bb, bb, yb.length + Lb)))
                })]
              })
            }), (0, wb.jsx)(bm, {
              scrollerRef: gb
            })]
          }), Tb]
        }), eb && bL && (0, wb.jsxs)("div", {
          className: Sb()("BedwarsShopTip", {
            BedwarsShopTipBelow: eb.top < 120
          }),
          style: {
            "--bwTipX": `${eb.left}px`,
            top: eb.top < 120 ? eb.bottom : eb.top
          },
          children: [(0, wb.jsx)("b", {
            children: (0, wb.jsx)(BS.d, {
              text: null !== (Vb = bL.customTitle) && void 0 !== Vb ? Vb : eb.itemKey
            })
          }), (0, wb.jsx)(BS.d, {
            text: bL.description
          })]
        }), jb.map((bb => (0, wb.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: bb.left,
            top: bb.top,
            width: bb.size,
            height: bb.size,
            "--bwDrop": `${bb.drop}px`
          },
          onAnimationEnd: () => {
            Ib((Lb => Lb.filter((Lb => Lb.id !== bb.id))))
          },
          children: bb.item.image && (0, wb.jsx)(ES, {
            item: bb.item
          })
        }, bb.id)))]
      })
    }

    function Xm(bb) {
      let {
        currency: Lb,
        info: Qb,
        smaller: Vb,
        show: Hb
      } = bb;
      const rb = (0, Yb.useRef)(null);
      (0, Qm.e)(Lb, rb, Hb);
      const fb = (0, Qm.h)(Lb, Qb.amount);
      return (0, wb.jsxs)("div", {
        className: Sb()("ShopCurrencyDiv", {
          SmallText: Vb
        }),
        children: [(0, wb.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, wb.jsx)("div", {
            ref: rb,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Qb.iconColour
            },
            children: (0, wb.jsx)(lf, {
              iconName: Qb.icon
            })
          }), "\xa0", (0, Lm.e)(fb, 6)]
        }), void 0 !== Qb.subtext && Qb.subtext.length > 0 && (0, wb.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, wb.jsx)(BS.d, {
            text: Qb.subtext
          })
        })]
      })
    }
    class Gm {
      constructor(bb) {
        this.info = bb
      }
      static fromShopInfo(bb) {
        const Lb = {};
        for (const Qb in bb) {
          const Yb = !0 === bb[Qb].redDot && !0 !== bb[Qb].forceRemoveRedDot;
          Lb[Qb] = {
            redDot: Yb,
            items: {}
          };
          for (const Vb in bb[Qb].items) {
            const Yb = bb[Qb].items[Vb],
              Hb = !0 === Yb.redDot && !0 !== Yb.forceRemoveRedDot;
            Lb[Qb].items[Vb] = {
              redDot: Hb
            }
          }
        }
        return new Gm(Lb)
      }
      anyCategoryHasRedDots() {
        for (const bb in this.info)
          if (this.categoryHasRedDot(bb)) return !0;
        return !1
      }
      doesCategoryExist(bb) {
        return !(0, vQ.I)(this.info[bb])
      }
      categoryHasRedDot(bb) {
        return !0 === this.info[bb].redDot
      }
      updateCategoryRedDot(bb, Lb) {
        this.info[bb].redDot = Lb
      }
      doesItemExist(bb, Lb) {
        return this.doesCategoryExist(bb) && !(0, vQ.I)(this.info[bb].items[Lb])
      }
      itemHasRedDot(bb, Lb) {
        return !0 === this.info[bb].items[Lb].redDot
      }
      updateItemRedDot(bb, Lb, Qb) {
        this.info[bb].items[Lb].redDot = Qb
      }
      shallowCopy() {
        return new Gm(this.info)
      }
    }

    function Tm(bb, Lb) {
      return `${bb}\x1f${Lb}`
    }

    function km(bb, Lb, Qb) {
      const Yb = Gm.fromShopInfo(bb);
      for (const rb in bb) {
        var Vb;
        if (Qb.doesCategoryExist(rb)) {
          (null === (Vb = Lb[rb]) || void 0 === Vb ? void 0 : Vb.redDot) === bb[rb].redDot && Yb.updateCategoryRedDot(rb, Qb.categoryHasRedDot(rb));
          for (const Vb in bb[rb].items) {
            var Hb, Sb;
            Qb.doesItemExist(rb, Vb) && ((null === (Hb = Lb[rb]) || void 0 === Hb || null === (Sb = Hb.items[Vb]) || void 0 === Sb ? void 0 : Sb.redDot) === bb[rb].items[Vb].redDot && Yb.updateItemRedDot(rb, Vb, Qb.itemHasRedDot(rb, Vb)))
          }
        }
      }
      return Yb
    }

    function im(bb, Lb, Qb, Yb, Vb) {
      if (null !== Lb && !Yb) return Lb;
      if (null === Qb || !bb[Qb] || Vb && !Yb) {
        const Lb = (0, Ef.l)(bb);
        return Lb.length > 0 ? Lb[0] : null
      }
      return Qb
    }

    function am(bb, Lb, Qb) {
      if ((0, vQ.I)(bb) || 0 === Object.keys(bb).length) return {
        shopInfo: {},
        redDotInfo: Gm.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Yb,
        autoSelectCategory: Vb
      } = function(bb) {
        const Lb = jb.siteUsedData[jb.siteUsed].adConfig.showRewardedAds,
          Qb = {};
        let Yb = null;
        for (const Vb in bb) {
          const Hb = bb[Vb],
            Sb = {};
          let rb = !1;
          for (const bb in Hb.items) {
            const Qb = Hb.items[bb];
            (0, pS.j)(Qb, Lb) && (Sb[bb] = Qb, rb = !0)
          }
          rb && (Qb[Vb] = {
            ...Hb,
            items: Sb
          }, !0 === Hb.autoSelectCategory && (Yb = Vb))
        }
        return {
          shopInfo: Qb,
          autoSelectCategory: Yb
        }
      }(bb);
      return {
        shopInfo: Yb,
        redDotInfo: km(Yb, Lb.shopInfo, Lb.redDotInfo),
        selectedCategoryKey: im(Yb, Vb, Lb.selectedCategoryKey, Qb, (0, Ef.n)(Yb) && !(0, Ef.n)(Lb.shopInfo))
      }
    }

    function lm(bb, Lb, Qb, Yb, Vb) {
      const Hb = {},
        Sb = (bb, Lb, Sb, rb) => {
          var fb, mb;
          const Ab = Tm(bb, Lb),
            Fb = null !== (fb = Qb[Ab]) && void 0 !== fb ? fb : Qb[Lb];
          if (null !== (mb = rb.userInput) && void 0 !== mb && mb.type) switch (rb.userInput.type) {
            case "dropdown": {
              var wb;
              const bb = !Fb || !rb.userInput.dropdownOptions.some((bb => (0, pS.e)(bb) === Fb)),
                Lb = rb.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Sb || void 0 === Sb || null === (wb = Sb.userInput) || void 0 === wb ? void 0 : wb.type) || JSON.stringify(Sb.userInput.dropdownOptions) !== JSON.stringify(rb.userInput.dropdownOptions)),
                Qb = rb.userInput,
                Yb = !(0, vQ.I)(Qb.initialValue) && Qb.dropdownOptions.some((bb => (0, pS.e)(bb) === Qb.initialValue));
              var Xb;
              if (bb || Lb)
                if (Yb) Hb[Ab] = null !== (Xb = rb.userInput.initialValue) && void 0 !== Xb ? Xb : null;
                else rb.userInput.dropdownOptions.length > 0 ? Hb[Ab] = (0, pS.e)(rb.userInput.dropdownOptions[0]) : Hb[Ab] = null;
              else Hb[Ab] = Fb;
              return
            }
            case "text":
            case "number":
              var Gb, Tb, kb;
              if ((null === Sb || void 0 === Sb ? void 0 : Sb.userInput) !== rb.userInput) Hb[Ab] = null !== (Gb = null !== (Tb = rb.userInput.initialValue) && void 0 !== Tb ? Tb : Fb) && void 0 !== Gb ? Gb : "";
              else Hb[Ab] = null !== (kb = null !== Fb && void 0 !== Fb ? Fb : rb.userInput.initialValue) && void 0 !== kb ? kb : "";
              return;
            case "color":
              var ib, ab, lb;
              if ((null === Sb || void 0 === Sb ? void 0 : Sb.userInput) !== rb.userInput) Hb[Ab] = null !== (ib = null !== (ab = rb.userInput.initialValue) && void 0 !== ab ? ab : Fb) && void 0 !== ib ? ib : "#000000";
              else Hb[Ab] = null !== (lb = null !== Fb && void 0 !== Fb ? Fb : rb.userInput.initialValue) && void 0 !== lb ? lb : "#000000";
              return;
            case "player": {
              const bb = (0, pS.f)(Yb, Vb, rb.userInput);
              return void(Fb && bb.includes(Fb) ? Hb[Ab] = Fb : Hb[Ab] = bb.length > 0 ? bb[0] : null)
            }
          }
        };
      for (const fb in bb)
        for (const Qb in bb[fb].items) {
          var rb;
          const Yb = bb[fb].items[Qb];
          Sb(fb, Qb, null === (rb = Lb[fb]) || void 0 === rb ? void 0 : rb.items[Qb], Yb)
        }
      return Hb
    }
    const Nm = (0, Yb.memo)((function(bb) {
      let {
        show: Lb
      } = bb;
      const Qb = (0, kQ.f)("players", Pm),
        Vb = (0, kQ.f)("players", gm),
        Hb = (0, uS.b)(),
        [rb, fb] = (0, Yb.useState)({
          shopInfo: {},
          userInputsPerItem: {},
          redDotInfo: Gm.fromShopInfo({}),
          currencyAmounts: {},
          selectedCategoryKey: null,
          onBoughtInfo: null,
          awaitingPurchase: !1
        }),
        Fb = (0, Yb.useRef)(""),
        Xb = (0, Yb.useRef)(null),
        Tb = (0, Yb.useRef)(0),
        kb = (0, Yb.useRef)(void 0),
        ib = (0, Yb.useRef)(null),
        ab = (0, Yb.useRef)(rb),
        Nb = (0, Yb.useRef)(null),
        sb = (0, Yb.useRef)(!1),
        zb = rb.redDotInfo.anyCategoryHasRedDots(),
        [Pb, gb] = (0, Yb.useState)(null),
        Jb = (0, Yb.useRef)(!1);
      let eb = !1,
        pb = 0,
        Mb = 0;
      if (rb.currencyAmounts) {
        for (const bb in rb.currencyAmounts) {
          var ob;
          const Lb = rb.currencyAmounts[bb];
          Lb.hidden || (pb++, (null === (ob = Lb.subtext) || void 0 === ob ? void 0 : ob.length) > 0 && Mb++)
        }
        eb = pb + Mb > 4
      }(0, Yb.useEffect)((() => {
        RQ.i.YF("showShopIconRedDot", zb, !0)
      }), [zb]), (0, Yb.useEffect)((() => {
        xb.gameBridge.send("setShopOpen", Lb), Lb || (clearTimeout(kb.current), fb((bb => bb.awaitingPurchase ? {
          ...bb,
          awaitingPurchase: !1
        } : bb)))
      }), [Lb]), (0, Yb.useEffect)((() => () => {
        xb.gameBridge.send("setShopOpen", !1), clearTimeout(kb.current)
      }), []), (0, Yb.useEffect)((() => {
        var bb;
        ab.current = rb, (0, hf.b)((null !== (bb = Nb.current) && void 0 !== bb ? bb : rb).shopInfo, rb.currencyAmounts)
      }), [rb]), (0, Yb.useEffect)((() => {
        if (null === Pb) return;
        return (0, CS.b)("pointerdown", (bb => {
          const Lb = bb.target;
          null !== Lb && void 0 !== Lb && Lb.closest(".ShopItem") || gb(null)
        }))
      }), [Pb]);
      const jb = bb => {
          fb((Lb => ({
            ...Lb,
            ...bb
          })))
        },
        Ib = bb => {
          var Lb;
          clearTimeout(null === (Lb = rb.onBoughtInfo) || void 0 === Lb ? void 0 : Lb.timeout);
          const Qb = setTimeout((() => {
            jb({
              onBoughtInfo: null
            })
          }), yS.b);
          Fb.current = bb, jb({
            onBoughtInfo: {
              text: bb,
              timeout: Qb,
              categoryKey: Xb.current
            }
          })
        },
        Eb = bb => {
          const Lb = am(bb, rb, !0);
          return (0 === Object.keys(Lb.shopInfo).length || sb.current && !(0, Ef.n)(Lb.shopInfo)) && Kb.c.set({
            openEverythingMenuName: null
          }), {
            ...Lb,
            userInputsPerItem: lm(Lb.shopInfo, rb.shopInfo, rb.userInputsPerItem, Qb, Vb)
          }
        },
        Ob = () => {
          var bb;
          return null !== (bb = Nb.current) && void 0 !== bb ? bb : rb
        },
        Bb = bb => {
          const Lb = Ob(),
            Qb = am(bb, Lb, !1);
          Nb.current = Qb, (0, hf.b)(Qb.shopInfo, ab.current.currencyAmounts);
          const Yb = Qb.redDotInfo.anyCategoryHasRedDots();
          Yb !== Lb.redDotInfo.anyCategoryHasRedDots() && RQ.i.YF("showShopIconRedDot", Yb, !0)
        },
        hb = () => {
          const bb = Nb.current;
          null !== bb && (Nb.current = null, fb((Lb => {
            const Yb = lm(bb.shopInfo, Lb.shopInfo, Lb.userInputsPerItem, Qb, Vb);
            return {
              ...Lb,
              ...bb,
              userInputsPerItem: Yb
            }
          })))
        },
        tb = (bb, Lb, Qb) => {
          const Yb = rb.selectedCategoryKey,
            Vb = Tm(Yb, bb),
            Hb = null !== Qb && void 0 !== Qb ? Qb : rb.userInputsPerItem[Vb],
            Sb = {
              categoryKey: Yb,
              itemKey: bb,
              userInput: Hb
            };
          if (Xb.current = Yb, Lb.isRewardedAd) {
            if (Date.now() - Tb.current < 5e3) return;
            (0, vL.ab)((() => {
              var Qb, Yb, Hb;
              console.log("bought rewarded ad");
              const rb = Nb.current,
                fb = (null !== rb && void 0 !== rb ? rb : ab.current).shopInfo,
                mb = Sb.categoryKey ? null === (Qb = fb[Sb.categoryKey]) || void 0 === Qb ? void 0 : Qb.items[bb] : null;
              if (!mb || !mb.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Yb = Lb.userInput) || void 0 === Yb ? void 0 : Yb.type) === (null === mb || void 0 === mb || null === (Hb = mb.userInput) || void 0 === Hb ? void 0 : Hb.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Ab,
                userInputsPerItem: Fb
              } = ab.current, wb = ub.current;
              Sb.userInput = (null === rb ? Fb : lm(rb.shopInfo, Ab, Fb, wb.playerIds, wb.localPlayerId))[Vb], xb.gameBridge.send("buyShopItem", Sb), Lb.onBoughtMessage && Ib(Lb.onBoughtMessage)
            })), Tb.current = Date.now()
          } else {
            xb.gameBridge.send("buyShopItem", Sb), jb({
              awaitingPurchase: !0
            }), clearTimeout(kb.current), kb.current = setTimeout((() => {
              ib.current = null, jb({
                awaitingPurchase: !1
              })
            }), 1e3);
            const bb = (0, pS.d)(Lb, Hb);
            if (ib.current = null, !isNaN(bb) && (0, yS.e)(rb.currencyAmounts, Lb.currency)) {
              0 !== bb && (ib.current = {
                currency: Lb.currency,
                amountBefore: rb.currencyAmounts[Lb.currency].amount
              });
              const Qb = {
                ...rb.currencyAmounts
              };
              Qb[Lb.currency].amount -= bb, jb({
                currencyAmounts: Qb
              })
            }
            Lb.onBoughtMessage && Ib(Lb.onBoughtMessage)
          }
        },
        Cb = (bb, Lb) => {
          if (null === Lb || !bb.shopInfo[Lb]) return bb;
          let Qb = bb.redDotInfo;
          return Qb.categoryHasRedDot(Lb) && (Qb.updateCategoryRedDot(Lb, !1), Qb = Qb.shallowCopy()), {
            ...bb,
            selectedCategoryKey: Lb,
            redDotInfo: Qb
          }
        },
        qb = bb => {
          hb(), fb((Lb => Cb(Lb, bb)))
        };
      (0, PQ.d)(qS.k, (() => {
        hb(), fb((bb => {
          const Lb = (0, qS.m)((0, Ef.l)(bb.shopInfo), bb.selectedCategoryKey, (Lb => (0, qS.g)(bb.shopInfo[Lb].items)));
          return Lb === bb.selectedCategoryKey ? bb : Cb(bb, Lb)
        }))
      })), (0, PQ.d)("showShopFromServer", (bb => {
        let {
          toggle: Qb,
          BH: Yb
        } = bb;
        const Vb = 0 !== Object.keys(Ob().shopInfo).length;
        Yb && qb(Yb), !Vb || Qb && Lb ? Kb.c.set({
          openEverythingMenuName: null
        }) : Kb.c.set({
          openEverythingMenuName: RL.p.SHOP
        })
      })), (0, PQ.d)(yS.f, (bb => {
        qb(bb), Kb.c.set({
          openEverythingMenuName: RL.p.SHOP
        })
      })), (0, PQ.d)("closeShopOnDamaged", (() => {
        Lb && Kb.c.set({
          openEverythingMenuName: null
        })
      })), (0, PQ.d)("overShopInfo", (bb => {
        Ib(bb)
      })), (0, lb.i)("currencyAmounts", (bb => {
        var Lb;
        const Qb = ib.current;
        Qb && (null === bb || void 0 === bb || null === (Lb = bb[Qb.currency]) || void 0 === Lb ? void 0 : Lb.amount) === Qb.amountBefore ? jb({
          currencyAmounts: bb
        }) : (ib.current = null, jb({
          currencyAmounts: bb,
          awaitingPurchase: !1
        }))
      })), (0, lb.i)("shopInfo", (bb => {
        Lb ? jb({
          ...Eb(bb),
          awaitingPurchase: !1
        }) : Bb(bb)
      })), (0, Yb.useLayoutEffect)((() => {
        Lb && (sb.current = (0, Ef.n)(Ob().shopInfo), hb())
      }), [Lb]);
      const ub = (0, Yb.useRef)({
        playerIds: Qb,
        localPlayerId: Vb
      });
      (0, Yb.useEffect)((() => {
        ub.current.playerIds === Qb && ub.current.localPlayerId === Vb || (ub.current = {
          playerIds: Qb,
          localPlayerId: Vb
        }, Lb ? fb((bb => {
          const Lb = Eb(bb.shopInfo);
          return {
            ...bb,
            ...Lb
          }
        })) : Bb(Ob().shopInfo))
      }), [Qb, Vb]);
      const cb = rb.selectedCategoryKey,
        yb = (0, Dr.i)(),
        Db = (bb, Lb) => (0, yS.c)(rb.currencyAmounts, bb, Lb),
        Ub = (bb, Lb) => {
          var Qb, Yb, Vb;
          const Hb = Tm(cb, bb),
            fb = rb.shopInfo[cb].items[bb],
            Fb = yb ? fb : function(bb) {
              var Lb, Qb, Yb, Vb, Hb;
              const Sb = bb.ifHyperRankUnsold;
              if (!Sb) return bb;
              return {
                ...bb,
                canBuy: null !== (Lb = Sb.canBuy) && void 0 !== Lb ? Lb : bb.canBuy,
                buyButtonText: null !== (Qb = Sb.buyButtonText) && void 0 !== Qb ? Qb : bb.buyButtonText,
                customTitle: null !== (Yb = Sb.customTitle) && void 0 !== Yb ? Yb : bb.customTitle,
                description: null !== (Vb = Sb.description) && void 0 !== Vb ? Vb : bb.description,
                hidden: null !== (Hb = Sb.hidden) && void 0 !== Hb ? Hb : bb.hidden
              }
            }(fb);
          if (Fb.hidden) return null;
          const Xb = rb.userInputsPerItem[Hb],
            Gb = (0, pS.d)(Fb, Xb),
            Tb = Db(Fb, Gb),
            kb = Fb.enchant,
            ib = kb ? (0, Wb.Ab)(null !== (Qb = Fb.customTitle) && void 0 !== Qb ? Qb : bb, {
              colour: Wb.tb[kb.tier]
            }) : null !== (Yb = Fb.customTitle) && void 0 !== Yb ? Yb : bb,
            ab = Lb => {
              const Qb = null !== Lb && void 0 !== Lb ? Lb : Xb,
                Yb = void 0 !== Lb ? (0, pS.d)(Fb, Lb) : Gb;
              Db(Fb, Yb) && null !== Qb && tb(bb, Fb, Lb);
              let Vb = rb.redDotInfo;
              Vb.itemHasRedDot(cb, bb) && (Vb.updateItemRedDot(cb, bb, !1), Vb = Vb.shallowCopy()), jb({
                redDotInfo: Vb
              })
            };
          return Fb.hyperRankOffer && !Fb.userInput ? (0, wb.jsx)(hS.e, {
            title: ib,
            buttonText: Fb.buyButtonText,
            onClick: () => {
              ab()
            }
          }, Hb) : (0, wb.jsxs)("div", {
            className: Sb()("ShopItem", {
              ShopItemNoInput: !Fb.userInput,
              ShopItemNoInputCanBuy: !Fb.userInput && Tb,
              ShopItemNoInputSelected: Fb.isSelected,
              ShopItemEnchant: !!kb
            }),
            "data-pad-focusable": !Fb.userInput || void 0,
            "data-pad-unavailable": !Fb.userInput && !Tb || void 0,
            "data-pad-repeat": null !== (Vb = (0, qS.d)(Fb)) && void 0 !== Vb ? Vb : void 0,
            "data-pad-repeat-wait": rb.awaitingPurchase || void 0,
            onClick: () => {
              if (kb && Jb.current) {
                if (Pb !== Hb) return void gb(Hb);
                gb(null)
              }
              Fb.userInput || ab()
            },
            onPointerDown: bb => {
              kb && (Jb.current = (0, oS.t)(bb))
            },
            onPointerEnter: bb => {
              kb && !(0, oS.t)(bb) && gb(Hb)
            },
            onPointerLeave: bb => {
              kb && !(0, oS.t)(bb) && gb((bb => bb === Hb ? null : bb))
            },
            style: {
              zIndex: Object.keys(rb.shopInfo[cb].items).length - Lb
            },
            children: [rb.redDotInfo.itemHasRedDot(cb, bb) && (0, wb.jsx)(mb.e, {
              top: "-6px",
              right: "-6px"
            }), Fb.badge && (0, wb.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, wb.jsx)("div", {
                className: Sb()("ShopBadgeMain", Fb.badge.type),
                children: (0, wb.jsx)(BS.d, {
                  text: Fb.badge.text
                })
              })
            }), (0, wb.jsx)("div", {
              className: "ShopItemLeft",
              children: Fb.image && (0, wb.jsx)(ES, {
                item: Fb,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, wb.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, wb.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, wb.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, wb.jsx)(BS.d, {
                    text: ib
                  })
                }), (0, wb.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, wb.jsx)(BS.d, {
                    text: Fb.description
                  })
                })]
              }), Fb.userInput && (0, wb.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: bb => {
                  bb.stopPropagation()
                },
                children: [(0, wb.jsx)(xm, {
                  item: Fb,
                  currInput: Xb,
                  updateInput: Lb => {
                    ((bb, Lb, Qb) => {
                      const Yb = Tm(bb, Lb),
                        Vb = {
                          ...rb.userInputsPerItem
                        };
                      Vb[Yb] = Qb, jb({
                        userInputsPerItem: Vb
                      })
                    })(cb, bb, Lb)
                  },
                  onSubmit: bb => {
                    ab(bb)
                  }
                }), ("dropdown" !== Fb.userInput.type || !Fb.userInput.autoSubmit) && (0, wb.jsx)(Ab.e, {
                  className: "ItemCostButton",
                  disabled: !Tb && null !== Xb,
                  onClick: () => {
                    ab()
                  },
                  children: (0, wb.jsx)(sm, {
                    item: Fb,
                    cost: Gb,
                    currencyAmounts: rb.currencyAmounts
                  })
                })]
              })]
            }), !Fb.userInput && (0, wb.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, wb.jsx)(sm, {
                item: Fb,
                cost: Gb,
                currencyAmounts: rb.currencyAmounts
              })
            }), kb && Pb === Hb && (0, wb.jsxs)("div", {
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, wb.jsx)(BS.d, {
                text: ib
              }), (0, wb.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, wb.jsx)(BS.d, {
                  text: (0, MS.c)("", kb.enchantments, kb.enchantmentData)
                })
              })]
            })]
          }, Hb)
        },
        Zb = function(bb) {
          for (const Lb in bb)
            if (bb[Lb].smp) return !0;
          return !1
        }(rb.shopInfo),
        nb = fr(rb.shopInfo, cb),
        vb = function(bb, Lb) {
          var Qb;
          return !!Lb && !(null === (Qb = bb[Lb]) || void 0 === Qb || !Qb.loadout)
        }(rb.shopInfo, cb),
        Rb = () => {
          (0, cS.h)({
            page: (0, cS.d)(),
            source: "shop"
          })
        },
        db = (0, Ef.n)(rb.shopInfo),
        bL = db && Lb,
        LL = () => {
          var bb, Qb;
          return (0, wb.jsxs)(wb.Fragment, {
            children: [(null === (bb = rb.shopInfo[cb]) || void 0 === bb ? void 0 : bb.description) && (0, wb.jsx)("div", {
              className: "ShopCategoryDescription",
              children: (0, wb.jsx)(BS.d, {
                text: rb.shopInfo[cb].description
              })
            }), Lb && (0, wb.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, yS.j)(null === (Qb = rb.shopInfo[cb]) || void 0 === Qb ? void 0 : Qb.items).map(((bb, Lb) => Ub(bb, Lb)))
            })]
          })
        },
        QL = (0, wb.jsx)("div", {
          className: Sb()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== rb.onBoughtInfo
          }),
          children: (0, wb.jsx)(BS.d, {
            text: Fb.current
          })
        });
      return (0, wb.jsxs)(eS.d, {
        className: Sb()("Menu ShopBody", {
          ShopBodyBedwars: bL
        }),
        show: Lb,
        children: [bL && rb.shopInfo[cb] && (0, wb.jsx)(wm, {
          shopInfo: rb.shopInfo,
          selectedCategoryKey: cb,
          selectCategory: qb,
          buy: tb,
          canAfford: Db,
          currencyAmounts: rb.currencyAmounts,
          awaitingPurchase: rb.awaitingPurchase,
          message: QL,
          renderCategoryRows: LL,
          manageLobby: Hb ? Rb : null
        }), 0 !== Object.keys(rb.shopInfo).length && !db && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, wb.jsx)(Gb, {
              items: Af(rb.shopInfo).map((bb => {
                var Lb;
                return bb === rf ? {
                  id: bb,
                  title: "loadoutShop:title",
                  redDot: !1
                } : {
                  id: bb,
                  title: null !== (Lb = rb.shopInfo[bb].customTitle) && void 0 !== Lb ? Lb : bb,
                  redDot: rb.redDotInfo.categoryHasRedDot(bb)
                }
              })),
              link: Hb ? {
                faIcon: "users-gear",
                title: "lobbyManageEntry:manageLobby",
                onClick: Rb
              } : void 0,
              selectedItemId: vb ? rf : cb,
              onClick: bb => {
                bb !== rf ? qb(bb) : vb || qb(ff(rb.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, qS.e)(cb)
            }), (0, wb.jsx)("div", {
              className: "MenuSideBarFooter",
              children: rb.currencyAmounts && Object.keys(rb.currencyAmounts).map((bb => {
                const Qb = rb.currencyAmounts[bb];
                return Qb.hidden ? null : (0, wb.jsx)(Xm, {
                  currency: bb,
                  info: Qb,
                  smaller: eb,
                  show: Lb
                }, bb)
              }))
            })]
          }), (0, wb.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [Zb && (0, wb.jsx)(Vf, {
              show: Lb,
              shopInfo: rb.shopInfo,
              selectedCategoryKey: cb,
              buy: (bb, Lb, Qb) => {
                tb(bb, Lb, Qb)
              },
              canAfford: Db,
              message: rb.onBoughtInfo
            }), vb && Lb && (0, wb.jsxs)(wb.Fragment, {
              children: [QL, (0, wb.jsx)(gf, {
                shopInfo: rb.shopInfo,
                selectedCategoryKey: cb,
                selectCategory: qb,
                buy: tb,
                canAfford: Db,
                currencyAmounts: rb.currencyAmounts
              })]
            }), null === nb && !vb && (0, wb.jsxs)(wb.Fragment, {
              children: [QL, (0, wb.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, wb.jsx)("div", {
                  className: "ShopItemsInner",
                  children: LL()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function sm(bb) {
      let {
        item: Lb,
        cost: Qb,
        currencyAmounts: Yb
      } = bb;
      const Vb = !isNaN(Qb) && 0 !== Qb && (0, yS.e)(Yb, Lb.currency);
      let Hb = null;
      return Lb.buyButtonText ? Hb = Lb.buyButtonText : Vb ? (Hb = Qb, Lb.sell && (Hb = -1 * Qb), Hb = Hb.toString()) : 0 === Qb ? Hb = "Free" : Lb.isRewardedAd && (Hb = "Watch ad"), (0, vQ.I)(Hb) || " " === Hb ? null : (0, wb.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Vb && (0, wb.jsx)("div", {
          style: {
            color: Yb[Lb.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, wb.jsx)(lf, {
            iconName: Yb[Lb.currency].icon
          })
        }), (0, wb.jsx)("div", {
          className: "BuyItemCost",
          children: (0, wb.jsx)(BS.d, {
            text: Hb
          })
        })]
      })
    }

    function xm(bb) {
      let {
        item: Lb,
        currInput: Qb,
        updateInput: Vb,
        onSubmit: Hb
      } = bb;
      const {
        t: Sb
      } = (0, fb.F)(), rb = (0, Yb.useRef)(null);
      if ((0, Yb.useEffect)((() => {
          const bb = rb.current;
          bb && bb.value !== Qb && document.activeElement !== bb && (bb.value = null !== Qb && void 0 !== Qb ? Qb : "")
        }), [Qb]), !Lb.userInput) return null;
      let mb = Lb.userInput;
      if (sb.featureFlags.sanitizeShopInput && "text" === Lb.userInput.type && (mb = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === mb.type || "number" === mb.type) {
        var Ab, Fb;
        console.assert(void 0 !== Qb, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Lb)}`);
        const bb = "text" === mb.type && mb.wordCharsOnly;
        return (0, wb.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, wb.jsx)(gb.d, {
            className: "ShopItemUserInputText",
            placeholderText: Sb(mb.placeholderText),
            defaultValue: Qb,
            domRef: rb,
            onValueChange: (Lb, Qb) => {
              !0 === bb && (Lb = (0, VH.fb)(Lb)), rb.current.value = Lb, Vb(Lb)
            },
            onEnter: Hb,
            type: mb.type
          }, (null !== (Ab = mb.initialValue) && void 0 !== Ab ? Ab : "") + (null !== (Fb = mb.placeholderText) && void 0 !== Fb ? Fb : ""))
        })
      }
      if ("dropdown" === mb.type) {
        console.assert(void 0 !== Qb, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Lb)}`);
        const bb = mb.autoSubmit;
        return (0, wb.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, wb.jsx)(GQ.e, {
            revealOnOpen: !0,
            options: mb.dropdownOptions.map((bb => (0, pS.e)(bb))),
            value: Qb,
            onChange: Lb => {
              let {
                value: Qb
              } = Lb;
              Vb(Qb), bb && Hb(Qb)
            }
          })
        })
      }
      return "player" === mb.type ? (0, wb.jsx)(zm, {
        userInput: mb,
        currInput: Qb,
        updateInput: Vb
      }) : "color" === mb.type ? (0, wb.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, wb.jsx)("input", {
          type: "color",
          value: Qb,
          onChange: bb => {
            Vb(bb.target.value)
          }
        })
      }) : null
    }

    function zm(bb) {
      let {
        userInput: Lb,
        currInput: Qb,
        updateInput: Yb
      } = bb;
      const Vb = (0, kQ.g)("players"),
        Hb = (0, kQ.g)("hiddenPlayerNames"),
        Sb = (0, pS.f)(Vb.ids, Vb.localId, Lb);
      return (0, wb.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, wb.jsx)(GQ.e, {
          revealOnOpen: !0,
          options: Sb.map((bb => {
            const {
              name: Lb
            } = Vb.byId[bb];
            return {
              value: bb,
              label: null === Lb ? "" : (0, tS.g)(Lb, Hb)
            }
          })),
          value: Qb,
          onChange: bb => {
            let {
              value: Lb
            } = bb;
            Yb(Lb)
          }
        })
      })
    }

    function Pm(bb) {
      let {
        ids: Lb
      } = bb;
      return Lb
    }

    function gm(bb) {
      let {
        localId: Lb
      } = bb;
      return Lb
    }
    var Jm = Qb(2025);
    const em = (0, Qb(1763).e)((bb => bb.PadLobbyShortcuts)),
      Km = (0, Yb.lazy)((() => Promise.resolve().then((() => Qb(6291))).then((bb => ({
        default: bb.Lobbyleaderboard
      }))))),
      pm = (0, Yb.lazy)((() => Qb.e(288).then((() => Qb(45175))).then((bb => ({
        default: bb.LobbyManageView
      })))));

    function Mm(bb) {
      let {
        show: Lb
      } = bb;
      return Lb ? (0, wb.jsx)(om, {}) : null
    }

    function om() {
      const bb = (0, uS.b)();
      return (0, wb.jsxs)(wb.Fragment, {
        children: [(0, wb.jsx)(em, {}), (0, wb.jsxs)(Yb.Suspense, {
          fallback: (0, wb.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, wb.jsx)(Jb.c, {})
          }),
          children: [bb && (0, wb.jsx)(pm, {
            leaderboard: (0, wb.jsx)(Km, {})
          }), !bb && (0, wb.jsx)(Km, {})]
        })]
      })
    }
    Qb(4193);
    var jm = Qb(1927),
      Im = Qb(3745),
      Em = Qb(4216),
      Om = Qb(1816),
      Bm = Qb(4300),
      hm = Qb(4221),
      tm = Qb(4453),
      Cm = Qb(2915),
      qm = Qb(4593),
      um = Qb(2906),
      cm = Qb(6305),
      ym = Qb(941),
      Wm = Qb(4413);
    const Dm = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var Um = Qb(2828),
      Zm = Qb(4580),
      nm = Qb(4597),
      Rm = Qb(4556),
      dm = Qb(1942),
      bA = Qb(5667),
      LA = Qb(5140),
      QA = Qb(4762);

    function YA(bb) {
      let {
        wearer: Lb
      } = bb;
      return (0, wb.jsx)(QA.d, {
        className: "HyperRankShowcase",
        wearer: Lb,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var VA = Qb(4538),
      HA = Qb(2856);
    const SA = Qb.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function rA() {
      (0, HA.g)(SA, {
        lowPriority: !1
      })
    }

    function fA() {
      const {
        t: bb
      } = (0, fb.F)(), [Lb, Qb] = (0, Yb.useState)("starting"), Vb = (0, Yb.useRef)(null), Hb = (0, eQ.e)(), Sb = (0, Yb.useRef)(null), mb = (0, Yb.useCallback)((() => {
        const bb = Vb.current;
        null !== bb.error && bb.load();
        const Lb = bb.play();
        Sb.current = Lb, Lb.catch((bb => {
          (0, bA.e)("Failed to play Super Rank video", bb), Hb.current && Sb.current === Lb && Qb("failed")
        }))
      }), [Hb]);
      return (0, Yb.useEffect)((() => {
        const bb = Vb.current;
        let Lb;

        function Qb() {
          clearTimeout(Lb), Lb = setTimeout(mb, 3e3)
        }
        return mb(), bb.addEventListener("ended", Qb), () => {
          clearTimeout(Lb), bb.removeEventListener("ended", Qb)
        }
      }), [mb]), (0, wb.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, wb.jsx)("video", {
          ref: Vb,
          src: `${nL.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: SA,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Lb,
          onPlaying: () => {
            Qb("playing")
          },
          onError: () => {
            Qb("failed")
          }
        }), ("failed" === Lb || "loading" === Lb) && (0, wb.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, wb.jsx)(Ab.e, {
            ariaLabel: bb("general:play"),
            loading: "loading" === Lb,
            onClick: () => {
              Qb("loading"), mb()
            },
            touchPressOn: "pointerup",
            children: (0, wb.jsx)(rb.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function mA(bb) {
      let {
        tierId: Lb,
        wearer: Qb,
        onBack: Yb,
        cta: Vb,
        recipient: Hb,
        afterCta: rb
      } = bb;
      const {
        t: mb
      } = (0, fb.F)(), Fb = "hyper" === (0, Ub.o)(Lb).look;
      return (0, wb.jsxs)("div", {
        className: Sb()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Fb
        }),
        children: [(0, wb.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, wb.jsx)(Ab.c, {
            className: "StoreDetailBackButton",
            onClick: Yb,
            padBack: !0,
            children: mb("general:back")
          }), (0, wb.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, wb.jsx)(Ub.f, {
              tierId: Lb
            })
          }), Hb]
        }), (0, wb.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Fb && (0, wb.jsx)(YA, {
            wearer: Qb
          }), !Fb && (0, wb.jsx)(fA, {}), (0, wb.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Fb && (0, wb.jsx)(VA.d, {}), !Fb && (0, wb.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, wb.jsx)(LA.d, {
                tierId: Lb
              })
            }), (0, wb.jsxs)("div", {
              className: "StoreTileActions",
              children: [Vb, rb]
            })]
          })]
        })]
      })
    }

    function AA() {
      const {
        t: bb
      } = (0, fb.F)();
      return (0, wb.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, wb.jsxs)("li", {
          children: [(0, wb.jsx)(rb.b, {
            name: "check"
          }), (0, wb.jsx)(Rm.h, {
            text: bb("store:colourfulNames")
          })]
        }), (0, wb.jsxs)("li", {
          children: [(0, wb.jsx)(rb.b, {
            name: "check"
          }), bb("store:perkCapes")]
        }), (0, wb.jsxs)("li", {
          children: [(0, wb.jsx)(rb.b, {
            name: "check"
          }), bb("store:perkNoAdverts")]
        }), (0, wb.jsxs)("li", {
          children: [(0, wb.jsx)(rb.b, {
            name: "check"
          }), bb("store:perkFriends", {
            count: (0, qL.d)(["super"])
          })]
        })]
      })
    }

    function FA(bb, Lb) {
      return 1 === Lb ? bb("store:oneDayLeft") : bb("store:daysLeft", {
        days: Lb
      })
    }

    function wA(bb) {
      let {
        daysLeft: Lb,
        totalDays: Qb,
        urgent: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = Qb > 0 ? Math.min(1, Math.max(.03, Lb / Qb)) : 1;
      return (0, wb.jsxs)("div", {
        className: Sb()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Yb
        }),
        children: [(0, wb.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: FA(Vb, Lb)
        }), (0, wb.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, wb.jsx)("i", {
            style: {
              width: 100 * Hb + "%"
            }
          })
        })]
      })
    }

    function XA(bb) {
      var Lb;
      let {
        state: Qb,
        urgent: Vb,
        daysLeft: Hb,
        totalDays: rb,
        recipientHasSuperRank: mb,
        busy: Ab,
        highlight: Fb,
        onOpen: Xb,
        onAct: Gb,
        onNeedRecipient: Tb,
        wearer: kb,
        live: ib
      } = bb;
      const {
        t: ab
      } = (0, fb.F)(), lb = Date.now(), Nb = (0, Ub.u)(lb), xb = "hyper" === Nb.look, zb = xb ? void 0 : rA, Pb = (0, Rm.p)(Qb), gb = (0, Ub.v)(lb), {
        days: Jb
      } = gb.product, eb = ab("store:recipientHasSuperRank", {
        giftDays: Jb
      }), Kb = null === (Lb = BL("subscribed" === Qb)) || void 0 === Lb ? void 0 : Lb.text, pb = xb && !Pb && "subscribed" !== Qb && "pending" !== Qb && (0, fL.subscriptionsSold)() && !(0, sb.isMobileApp)(), [Mb, ob] = (0, Yb.useState)(!0);
      return (0, wb.jsxs)("div", {
        className: Sb()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Pb,
          StoreSuperRankTileUrgent: "recharge" === Qb && Vb,
          StoreSuperRankTileWithChip: mb,
          StoreSuperRankTileGiftReady: "gift" === Qb,
          StoreHyperRankTile: xb
        }),
        ...(0, Rm.n)(ab(Nb.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: zb,
        onFocus: zb,
        onClick: Xb,
        children: [xb && (0, wb.jsx)(QA.d, {
          className: "StoreHyperRankTileStage",
          wearer: kb,
          active: ib,
          turnable: !0
        }), !xb && (0, wb.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${Nb.artUrl})`
          }
        }), Pb && (0, wb.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, wb.jsxs)("div", {
          className: "StoreTileContent",
          children: [mb && (0, wb.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: eb,
            children: eb
          }), (0, wb.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, wb.jsx)(Ub.f, {
              tierId: (0, Zb.i)(lb).id
            })
          }), Pb && (0, wb.jsx)("div", {
            className: "StoreTilePitch",
            children: ab("store:giftPitch", {
              days: Jb
            })
          }), "recharge" === Qb && (0, wb.jsx)(wA, {
            daysLeft: Hb,
            totalDays: rb,
            urgent: Vb
          }), Kb && (0, wb.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, wb.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Kb
            })
          }), xb && (0, wb.jsx)(VA.e, {}), !xb && (0, wb.jsx)(AA, {}), (0, wb.jsxs)("div", {
            className: "StoreTileActions",
            children: [pb && (0, wb.jsx)(tL.b, {
              onOfferedChange: ob
            }), (0, dm.f)(gb.product.tierId, lb) && (0, wb.jsx)(Rm.k, {
              state: Qb,
              item: "superRank",
              price: gb.price,
              busy: Ab,
              highlight: Fb,
              quiet: pb && Mb,
              onAct: Gb,
              onNeedRecipient: Tb
            }), "needsRecipient" === Qb && (0, wb.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: ab("store:pickRecipientFirst")
            }), "recharge" === Qb && Vb && (0, wb.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Hb ? ab("store:endsInOneDay") : ab("store:endsInDays", {
                days: Hb
              })
            })]
          })]
        })]
      })
    }
    var GA = Qb(1921),
      TA = Qb(1833),
      kA = Qb(4501);

    function iA() {
      return (0, wb.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
    var aA = Qb(1830),
      lA = Qb(1933),
      NA = Qb(36881),
      sA = Qb(4325);

    function xA(bb) {
      let {
        character: Lb,
        drawn: Qb,
        onDrawn: Vb
      } = bb;
      const Hb = (0, Yb.useRef)(null),
        rb = (0, NA.c)(Lb);
      return (0, wb.jsx)("div", {
        className: Sb()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Qb
        }),
        children: (0, wb.jsx)(Yb.Suspense, {
          fallback: null,
          children: (0, wb.jsx)(sA.b, {
            ref: Hb,
            framing: "store",
            turntableFromYaw: Qb ? rb.yaw : null,
            onReady: () => {
              var bb, Qb;
              null === (bb = Hb.current) || void 0 === bb || bb.setOrbit(rb), null === (Qb = Hb.current) || void 0 === Qb || Qb.setAllCosmetics(lA.d[Lb].cosmetics)
            },
            onDrawn: Vb
          })
        })
      })
    }
    var zA = Qb(4380),
      PA = Qb(4384),
      gA = Qb(4393);
    const JA = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      eA = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function KA(bb) {
      var Lb;
      let {
        tile: Qb,
        seasonPass: Vb,
        canGoLive: Hb,
        live: mb,
        busy: Ab,
        highlight: Fb,
        onLiveStart: Xb,
        onLiveEnd: Gb,
        onOpen: Tb,
        onAct: kb,
        onNeedRecipient: ib
      } = bb;
      const {
        t: ab
      } = (0, fb.F)(), {
        pack: lb,
        state: Nb
      } = Qb, sb = jm.b[lb], xb = (0, jm.e)(lb), zb = (0, Um.o)(lb), Pb = Bm.g[zb], gb = eA.has(zb), {
        tier: Jb
      } = sb, eb = (0, gA.g)(lb), Kb = "legendary" === Jb || "mythic" === Jb || "ultra" === Jb, pb = (0, Yb.useRef)(null);
      (0, aA.e)(pb, "epic" === Jb || Kb || gb);
      const [Mb, ob] = (0, Yb.useState)(!1);
      return !mb && Mb && ob(!1), (0, wb.jsxs)("div", {
        ref: pb,
        className: Sb()("StoreCharacterCard", JA[Jb], {
          StoreCharacterCardOwned: "owned" === Nb || "recipientOwns" === Nb,
          StoreCharacterCardGift: (0, Rm.p)(Nb),
          StoreCharacterCardItem: void 0 === xb
        }),
        onPointerMove: bb => {
          "mouse" !== bb.pointerType || 0 === bb.movementX && 0 === bb.movementY || !Hb || mb || void 0 === xb || Xb()
        },
        onPointerLeave: Gb,
        children: [(0, wb.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: Pb && (0, wb.jsx)(Pb, {
            simple: !0
          })
        }), Kb && (0, wb.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, wb.jsxs)(tb.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, GA.g)({
            kind: "pack",
            pack: lb
          }, Date.now()),
          "data-store-item": lb,
          onClick: bb => {
            (0, TA.b)(bb) && (bb.preventDefault(), Tb())
          },
          children: [(0, wb.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, wb.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, wb.jsx)("div", {
              className: Sb()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: Mb
              }),
              style: {
                backgroundImage: `url(${(0,Um.x)(lb)})`
              }
            }), mb && void 0 !== xb && (0, wb.jsx)(xA, {
              character: xb,
              drawn: Mb,
              onDrawn: () => {
                ob(!0)
              }
            })]
          }), (0, wb.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (Lb = sb.displayName) && void 0 !== Lb ? Lb : lb
          }), (0, wb.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, wb.jsx)(zA.c, {
              tier: Jb
            }), eb && (0, wb.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, wb.jsx)(rb.b, {
                name: "film"
              }), ab("packPerks:badgeAnimated")]
            }), null !== Vb && (0, kA.I)(Vb, lb) && (0, wb.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: ab("store:inBlockPass", {
                emoji: Vb.emoji
              })
            })]
          })]
        }), (0, wb.jsx)("div", {
          className: "StoreCharacterScrim"
        }), gb && (0, wb.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, wb.jsx)(iA, {})
        }), (0, wb.jsx)(PA.c, {
          pack: lb,
          iconOnly: !0,
          className: Sb()({
            PackAnimatedBadgeBelowOwned: "owned" === Nb
          })
        }), "owned" === Nb && (0, wb.jsx)("span", {
          className: "StoreCharacterOwned",
          title: ab("general:owned"),
          "aria-label": ab("general:owned"),
          children: (0, wb.jsx)(rb.b, {
            name: "check"
          })
        }), (0, wb.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, wb.jsx)(Rm.k, {
            state: Nb,
            item: lb,
            price: (0, Im.f)(lb),
            busy: Ab,
            highlight: Fb,
            onAct: kb,
            onNeedRecipient: ib
          })
        })]
      })
    }

    function pA(bb) {
      let {
        tiles: Lb,
        busy: Qb,
        highlightItem: Vb,
        onOpen: Hb,
        onAct: Sb,
        onNeedRecipient: rb,
        livePack: fb,
        setLivePack: mb
      } = bb;
      const [Ab] = (0, Yb.useState)(Wm.o), Fb = (0, TS.e)(Date.now());
      return (0, wb.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Lb.map((bb => (0, wb.jsx)(KA, {
          tile: bb,
          seasonPass: Fb,
          canGoLive: !Ab,
          live: fb === bb.pack,
          busy: Qb,
          highlight: Vb === bb.pack,
          onLiveStart: () => {
            mb(bb.pack)
          },
          onLiveEnd: () => {
            mb((Lb => Lb === bb.pack ? null : Lb))
          },
          onOpen: () => {
            Hb(bb.pack)
          },
          onAct: () => {
            Sb(bb.pack)
          },
          onNeedRecipient: rb
        }, bb.pack)))
      })
    }
    var MA = Qb(36902);

    function oA(bb) {
      let {
        title: Lb
      } = bb;
      return (0, wb.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, wb.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Lb
        })
      })
    }

    function jA(bb) {
      let {
        mountAtOnce: Lb,
        children: Qb
      } = bb;
      const Vb = (0, Yb.useRef)(null),
        [Hb, Sb] = (0, Yb.useState)(Lb),
        rb = (0, MA.e)();
      return (0, Yb.useLayoutEffect)((() => {
        const bb = Vb.current;
        bb && bb.getBoundingClientRect().top < bb.parentElement.getBoundingClientRect().bottom && Sb(!0)
      }), []), Hb || rb ? (0, wb.jsx)(wb.Fragment, {
        children: Qb
      }) : (0, wb.jsx)("div", {
        ref: Vb
      })
    }

    function IA(bb) {
      let {
        layout: Lb,
        mountAtOnce: Qb,
        bundleGift: Vb,
        superRankTotalDays: Hb,
        busy: Sb,
        highlightItem: rb,
        onOpen: mb,
        onAct: Ab,
        onNeedRecipient: Fb,
        dailyDropTile: Xb,
        dealBanner: Gb,
        rankWearer: Tb
      } = bb;
      const {
        t: kb
      } = (0, fb.F)(), ib = Lb.packs.filter((bb => void 0 === (0, jm.e)(bb.pack) && !(0, jm.k)(bb.pack))), ab = Lb.packs.filter((bb => void 0 !== (0, jm.e)(bb.pack))), lb = Lb.packs.filter((bb => (0, jm.k)(bb.pack))), [Nb, sb] = (0, Yb.useState)(null), xb = null === Nb;
      return (0, wb.jsxs)(wb.Fragment, {
        children: [(0, wb.jsx)(ML.e, {
          className: "StoreSuperGems",
          gift: Vb,
          highlightSku: rb,
          leadingTile: Xb,
          afterLeadingTile: Gb
        }), null !== Lb.superRank && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(oA, {
            title: kb("store:rank")
          }), (0, wb.jsx)(XA, {
            state: Lb.superRank.state,
            urgent: Lb.superRank.urgent,
            daysLeft: Lb.superRankDaysLeft,
            totalDays: Hb,
            recipientHasSuperRank: Lb.recipientHasSuperRank,
            wearer: Tb,
            live: xb,
            busy: Sb,
            highlight: "superRank" === rb,
            onOpen: () => {
              mb("superRank")
            },
            onAct: () => {
              Ab("superRank")
            },
            onNeedRecipient: Fb
          })]
        }), (0, wb.jsxs)(jA, {
          mountAtOnce: Qb,
          children: [(0, wb.jsx)(oA, {
            title: kb("store:bundles")
          }), (0, wb.jsx)("div", {
            className: "StorePackGrid",
            children: ib.map((bb => (0, wb.jsx)(Rm.d, {
              pack: bb.pack,
              state: bb.state,
              busy: Sb,
              onOpen: () => {
                mb(bb.pack)
              },
              onAct: () => {
                Ab(bb.pack)
              },
              onNeedRecipient: Fb
            }, bb.pack)))
          }), (0, wb.jsxs)(jA, {
            mountAtOnce: Qb,
            children: [(0, wb.jsx)(oA, {
              title: kb("store:characters")
            }), (0, wb.jsx)(pA, {
              tiles: ab,
              busy: Sb,
              highlightItem: rb,
              onOpen: mb,
              onAct: Ab,
              onNeedRecipient: Fb,
              livePack: Nb,
              setLivePack: sb
            }), lb.length > 0 && (0, wb.jsxs)(wb.Fragment, {
              children: [(0, wb.jsx)(oA, {
                title: kb("store:premiumItems")
              }), (0, wb.jsx)(pA, {
                tiles: lb,
                busy: Sb,
                highlightItem: rb,
                onOpen: mb,
                onAct: Ab,
                onNeedRecipient: Fb,
                livePack: Nb,
                setLivePack: sb
              })]
            })]
          })]
        })]
      })
    }

    function EA(bb) {
      let {
        giftName: Lb,
        onChooseRecipient: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return Lb ? (0, wb.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Yb("store:giftFor", {
          name: Lb
        }),
        children: [Cm.c, " ", Yb("store:giftFor", {
          name: Lb
        })]
      }) : (0, wb.jsxs)("div", {
        ...(0, Ab.lb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Qb,
        children: [Cm.c, " ", Yb("store:chooseRecipient")]
      })
    }

    function OA(bb) {
      return (0, Zb.b)(Date.now()) ? (0, wb.jsx)(hA, {
        ...bb
      }) : (0, wb.jsx)(BA, {
        ...bb
      })
    }

    function BA(bb) {
      let {
        state: Lb,
        wearer: Qb,
        mode: Yb,
        giftName: Vb,
        busy: Hb,
        highlight: Sb,
        purchaseError: rb,
        onBack: mb,
        onChooseRecipient: Ab,
        onAct: Fb
      } = bb;
      const {
        t: Xb
      } = (0, fb.F)(), Gb = BL("gift" !== Yb);
      return (0, wb.jsx)(mA, {
        tierId: Db.r.id,
        wearer: Qb,
        onBack: mb,
        recipient: "gift" === Yb && (0, wb.jsx)(EA, {
          giftName: Vb,
          onChooseRecipient: Ab
        }),
        cta: (0, wb.jsx)(Rm.k, {
          state: Lb,
          item: "superRank",
          price: (0, Ub.v)(Date.now()).price,
          busy: Hb,
          highlight: Sb,
          onAct: Fb,
          onNeedRecipient: Ab
        }),
        afterCta: (0, wb.jsxs)(wb.Fragment, {
          children: [Gb && (0, wb.jsx)("span", {
            className: "StoreTileNote",
            children: Gb.text
          }), (null === Gb || void 0 === Gb ? void 0 : Gb.manageUrl) && (0, wb.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Gb.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: bb => {
              (0, xL.f)(bb, Gb.manageUrl)
            },
            children: Xb("payments:manageSubscription")
          }), rb && (0, wb.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Xb(rb)
          })]
        })
      })
    }

    function hA(bb) {
      let {
        state: Lb,
        daysLeft: Qb,
        wearer: Vb,
        mode: Hb,
        giftName: Sb,
        busy: rb,
        highlight: mb,
        purchaseError: Ab,
        onBack: Fb,
        onChooseRecipient: Xb,
        onAct: Gb
      } = bb;
      const {
        t: Tb
      } = (0, fb.F)(), kb = Date.now(), ib = "gift" !== Hb, ab = ib && "subscribed" === Lb, lb = ib && !ab && "pending" !== Lb && (0, fL.subscriptionsSold)(), [Nb, sb] = (0, Yb.useState)(!0);
      return (0, wb.jsx)(mA, {
        tierId: Db.e.id,
        wearer: Vb,
        onBack: Fb,
        recipient: !ib && (0, wb.jsx)(EA, {
          giftName: Sb,
          onChooseRecipient: Xb
        }),
        cta: (0, wb.jsxs)(wb.Fragment, {
          children: ["recharge" === Lb && Qb > 0 && (0, wb.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: FA(Tb, Qb)
          }), lb && (0, wb.jsx)(tL.b, {
            onOfferedChange: sb
          }), ib && (0, wb.jsx)(jL, {
            showing: !0
          }), !ab && (0, dm.f)(Db.e.id, kb) && (0, wb.jsx)(Rm.k, {
            state: Lb,
            item: "superRank",
            price: (0, Ub.v)(kb).price,
            busy: rb,
            highlight: mb,
            quiet: lb && Nb,
            onAct: Gb,
            onNeedRecipient: Xb
          })]
        }),
        afterCta: Ab && (0, wb.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Tb(Ab)
        })
      })
    }
    var tA = Qb(4310);
    var CA = Qb(4097);

    function qA(bb) {
      let {
        state: Lb,
        view: Qb,
        claiming: Vb,
        onOpen: Hb
      } = bb;
      const {
        t: rb
      } = (0, fb.F)(), Fb = (0, Yb.useRef)(null), Xb = "ready" === Qb.kind;
      return (0, aA.e)(Fb, Xb), (0, wb.jsxs)("div", {
        ref: Fb,
        className: Sb()("DailyDropTile", {
          DailyDropTileReady: Xb
        }),
        children: [Xb && (0, wb.jsx)(mb.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, wb.jsx)("div", {
          className: "DailyDropTileTitle",
          children: rb("dailyDrop:name")
        }), (0, wb.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, wb.jsx)(CA.d, {
            className: "DailyDropTileBlock"
          }), (0, wb.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, wb.jsx)("span", {
              children: rb("dailyDrop:basicItems")
            }), " ", (0, wb.jsx)("span", {
              children: rb("dailyDrop:collected", {
                count: Lb.collected.length,
                total: Lb.total
              })
            })]
          })]
        }), "ready" === Qb.kind && (0, wb.jsx)(Ab.m, {
          className: "DailyDropTileOpen",
          onClick: Hb,
          loading: Vb,
          children: rb("dailyDrop:open")
        }), "waiting" === Qb.kind && (0, wb.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: rb("dailyDrop:nextIn", {
            count: Qb.hours
          })
        })]
      })
    }
    var uA = Qb(2891),
      cA = Qb(2674);
    const yA = Math.PI / 180;

    function WA(bb) {
      return bb / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function DA(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Yb = (bb / (2 * Math.PI / Qb) % Qb + Qb) % Qb;
      let Vb = null,
        Hb = 1 / 0;
      for (let Sb = 0; Sb < Qb; Sb++) {
        if (!Lb[Sb]) continue;
        const bb = Math.abs(Sb - Yb),
          rb = Math.min(bb, Qb - bb);
        rb < Hb && (Vb = Sb, Hb = rb)
      }
      return Vb
    }

    function UA(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const Yb = DA(bb, Lb, Qb);
      if (null === Yb) return bb;
      const Vb = WA(Yb, Qb) - bb;
      return bb + Vb - 2 * Math.PI * Math.round(Vb / (2 * Math.PI))
    }
    const ZA = 32;

    function nA(bb) {
      if (0 === bb.width || 0 === bb.height) return !0;
      const Lb = document.createElement("canvas");
      Lb.width = ZA, Lb.height = ZA;
      const Qb = Lb.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Qb) return !0;
      Qb.drawImage(bb, 0, 0, ZA, ZA);
      const {
        data: Yb
      } = Qb.getImageData(0, 0, ZA, ZA);
      for (let Vb = 3; Vb < Yb.length; Vb += 4)
        if (Yb[Vb] > 0) return !1;
      return !0
    }

    function vA(bb) {
      bb.width = 0, bb.height = 0
    }

    function RA() {
      return "hidden" === document.visibilityState
    }
    async function dA(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (RA() ? new Promise((bb => {
          const Lb = () => {
            RA() || (document.removeEventListener("visibilitychange", Lb), bb())
          };
          document.addEventListener("visibilitychange", Lb)
        })) : Promise.resolve());
        const Qb = Math.min(Lb(), 1e3);
        if (Qb <= 0) return null;
        const Yb = await bb.captureFrame(Qb);
        if (null !== Yb || !RA()) return null !== Yb && nA(Yb) ? (vA(Yb), null) : Yb
      }
    }
    async function bF(bb, Lb) {
      const Qb = performance.now();
      let Yb = 0,
        Vb = RA() ? Qb : null;
      const Hb = () => {
          RA() ? Vb ??= performance.now() : null !== Vb && (Yb += performance.now() - Vb, Vb = null)
        },
        Sb = () => {
          const bb = performance.now();
          return 3e3 - (bb - Qb - Yb - (null === Vb ? 0 : bb - Vb))
        };
      document.addEventListener("visibilitychange", Hb);
      try {
        let Qb = await dA(bb);
        for (; null === Qb && Lb() && Sb() > 0;) Qb = await dA(bb, Sb);
        return Qb
      } finally {
        document.removeEventListener("visibilitychange", Hb)
      }
    }
    var LF = Qb(3772);

    function QF(bb) {
      let {
        cosmetics: Lb
      } = bb;
      return (0, wb.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, wb.jsx)(LF.c, {
          cosmetics: Lb
        })
      })
    }

    function YF(bb) {
      let {
        worn: Lb,
        qV: Qb,
        uV: Vb,
        prompting: Hb,
        className: mb
      } = bb;
      const {
        t: Ab
      } = (0, fb.F)(), Fb = (0, Yb.useRef)(null), [Xb, Gb] = (0, Yb.useState)(null), [Tb, kb] = (0, Yb.useState)(!1), [ib, ab] = (0, Yb.useState)(!1), lb = (0, Yb.useRef)([]), Nb = (0, Yb.useRef)(null), sb = (0, Yb.useRef)(0), xb = (0, Yb.useRef)(null), zb = (0, Yb.useRef)(!0), Pb = (0, Yb.useCallback)((() => {
        const bb = Nb.current,
          Lb = lb.current,
          Qb = DA(sb.current, Lb),
          Yb = null === Qb ? null : Lb[Qb],
          Vb = null === bb || void 0 === bb ? void 0 : bb.getContext("2d");
        bb && Yb && Vb && (bb.width === Yb.width && bb.height === Yb.height || (bb.width = Yb.width, bb.height = Yb.height), Vb.clearRect(0, 0, bb.width, bb.height), Vb.drawImage(Yb, 0, 0))
      }), []);
      async function gb(bb, Lb) {
        const Qb = performance.now(),
          Yb = () => Fb.current === bb;
        let Vb = 0;
        for (const Hb of function() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Lb = [],
              Qb = new Set;
            for (let Yb = bb / 2; Yb >= 1 && Number.isInteger(Yb); Yb /= 2)
              for (let Vb = 0; Vb < bb; Vb += Yb) Qb.has(Vb) || (Qb.add(Vb), Lb.push(Vb));
            for (let Yb = 0; Yb < bb; Yb++) Qb.has(Yb) || Lb.push(Yb);
            return Lb
          }()) {
          if (!Yb()) break;
          bb.turnCamera(WA(Hb));
          const Qb = 0 === Hb ? await bF(Lb, Yb) : await dA(Lb);
          if (!Yb()) {
            null !== Qb && vA(Qb);
            break
          }
          if (null !== Qb) lb.current[Hb] = Qb, Vb++, 0 === Hb && Gb("stills");
          else if (0 === Hb) break
        }
        Vb > 0 && console.info(`Lucky Skin Block's Before: ${Vb} stills in ${Math.round(performance.now()-Qb)} ms`)
      }

      function eb(bb) {
        var Lb, Qb;
        (null === (Lb = xb.current) || void 0 === Lb ? void 0 : Lb.pointerId) === bb.pointerId && (xb.current = null, zb.current || (sb.current = UA(sb.current, lb.current), Pb(), null === (Qb = Fb.current) || void 0 === Qb || Qb.turnCamera(sb.current)))
      }(0, Yb.useEffect)((() => {
        "stills" === Xb && Pb()
      }), [Xb, Pb]), (0, Yb.useEffect)((() => () => {
        for (const bb of lb.current) bb && vA(bb);
        lb.current = []
      }), []);
      const Kb = Hb && !ib,
        pb = Kb ? {
          onPointerDown: bb => {
            null === xb.current && (bb.currentTarget.setPointerCapture(bb.pointerId), xb.current = {
              pointerId: bb.pointerId,
              startX: bb.clientX,
              startTurn: sb.current
            })
          },
          onPointerMove: bb => {
            const Lb = xb.current;
            var Qb;
            null !== Lb && Lb.pointerId === bb.pointerId && (sb.current = Lb.startTurn - (bb.clientX - Lb.startX) * yA, Pb(), zb.current || null === (Qb = Fb.current) || void 0 === Qb || Qb.turnCamera(sb.current))
          },
          onPointerUp: eb,
          onPointerCancel: eb
        } : {};
      return (0, wb.jsxs)("div", {
        className: Sb()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Kb
        }, mb),
        children: [(0, wb.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, wb.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            ...pb,
            children: ["stills" === Xb && (0, wb.jsx)("canvas", {
              ref: Nb,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Xb && (0, wb.jsx)(QF, {
              cosmetics: Lb
            }), null === Xb && (0, wb.jsx)(Jb.c, {})]
          }), (0, wb.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Ab("dailyDrop:before")
          })]
        }), (0, wb.jsx)(rb.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, wb.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, wb.jsxs)("div", {
            className: "DailyDropRevealFigureArt",
            children: [(0, wb.jsx)("div", {
              className: Sb()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Tb
              }),
              children: (0, wb.jsx)(Yb.Suspense, {
                fallback: null,
                children: (0, wb.jsx)(sA.b, {
                  onNoWebGl: () => {
                    Gb("head"), ab(!0)
                  },
                  ref: Fb,
                  onReady: () => {
                    var bb, Qb;
                    null === (bb = Fb.current) || void 0 === bb || bb.resetCamera(), null === (Qb = Fb.current) || void 0 === Qb || Qb.setAllCosmetics(Lb)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const bb = Fb.current;
                        if (!bb) return;
                        const Lb = bb.getDevTools();
                        try {
                          Lb && await gb(bb, Lb)
                        } catch (Hb) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Hb)
                        } finally {
                          zb.current = !1
                        }
                        if (Fb.current !== bb) return;
                        lb.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, MQ.o)("daily_drop.before_head", "no_front_still"), Gb("head")), null === xb.current && (sb.current = UA(sb.current, lb.current)), bb.turnCamera(sb.current), Pb(), bb.updateCosmetic(Qb, Vb);
                        const Yb = new Promise((bb => {
                          setTimeout(bb, 1e4)
                        }));
                        await Promise.race([bb.ensureReadyForCapture(Qb), Yb]).catch((bb => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", bb)
                        })), Fb.current === bb && kb(!0)
                      }()
                    }))
                  }
                })
              })
            }), ib && (Hr.R.includes(Qb) ? (0, wb.jsx)(QF, {
              cosmetics: {
                ...Lb,
                [Qb]: Vb
              }
            }) : (0, wb.jsx)("img", {
              className: "DailyDropRevealAfterPiece",
              src: `/textures/charSkins/previews/${(0,uA.k)(Qb,Vb).previewTex}.png`,
              alt: "",
              draggable: !1
            })), !Tb && !ib && (0, wb.jsx)(Jb.c, {}), (0, wb.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...pb
            })]
          }), (0, wb.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Ab("dailyDrop:after")
          })]
        })]
      })
    }
    const VF = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      HF = {
        opening: 900,
        shrinking: 700
      };

    function SF(bb) {
      let {
        drop: Lb,
        onClose: Qb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), {
        userContext: Hb
      } = (0, ab.e)(), {
        state: mb,
        view: Fb
      } = (0, MQ.u)(), [Xb, Gb] = (0, Yb.useState)("closed"), [Tb] = (0, Yb.useState)((() => ({
        ...Hb.getPlayerCosmetics()
      }))), [kb] = (0, Yb.useState)((() => (0, MQ.e)(Lb, Tb))), [ib, lb] = (0, Yb.useState)(!1), [Nb, sb] = (0, Yb.useState)(!1), [xb] = (0, Yb.useState)((() => null === mb ? Promise.resolve(null) : OQ(mb))), [zb, Pb] = (0, Yb.useState)(null), gb = (0, eQ.e)(), {
        gameState: Jb
      } = (0, Kb.m)(["gameState"]);
      async function eb() {
        const bb = await xb;
        gb.current && (null === bb ? (Qb(), async function(bb) {
          let Lb = null;
          try {
            const Qb = await EQ();
            null === bb || bb.remindersOn || null !== IQ.j.getItem(Qb) || (Lb = Qb)
          } catch (Yb) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Yb)
          }
          if (null === Lb) return void await (0, oQ.l)("dailyDrop");
          const Qb = Lb;
          await (0, oQ.l)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              IQ.j.setItem(Qb, !0), hQ(null)
            }
          })
        }(mb)) : ((0, oQ.f)(), Pb(bb), Gb("remind")))
      }

      function pb(bb) {
        null !== zb && function(bb, Lb) {
          IQ.j.setItem(bb.askedKey, !0), (0, JQ.p)(), (0, MQ.o)("daily_drop.remind", Lb ? "yes" : "no"), Lb && hQ(bb.requester)
        }(zb, bb), Qb()
      }(0, Yb.useEffect)((() => {
        (0, MQ.o)("daily_drop.reveal_step", Xb)
      }), [Xb]), (0, Yb.useEffect)((() => {
        const bb = HF[Xb];
        if (void 0 === bb) return;
        const Lb = setTimeout((() => {
          Gb(VF[Xb])
        }), bb);
        return () => {
          clearTimeout(Lb)
        }
      }), [Xb]);
      const Mb = Vb(`dailyDrop:kind_${kb.qV}`),
        ob = mb && Vb("dailyDrop:collected", {
          count: mb.collected.length,
          total: mb.total
        }),
        jb = "revealed" === Xb || "shrinking" === Xb,
        Ib = "equip" !== Xb && "remind" !== Xb;
      return (0, wb.jsx)(JS.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === Xb ? () => {
          pb(!1)
        } : Qb,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, wb.jsxs)("div", {
          className: Sb()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Xb,
            DailyDropRevealShrinking: "shrinking" === Xb,
            DailyDropRevealFiguresShown: "shrinking" === Xb || "equip" === Xb || "remind" === Xb
          }),
          children: [(0, wb.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, wb.jsx)(YF, {
              className: "DailyDropRevealStageFigures",
              worn: Tb,
              qV: kb.qV,
              uV: kb.uV,
              prompting: !Ib
            }), ("closed" === Xb || "opening" === Xb) && (0, wb.jsx)(CA.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === Xb
            }), jb && (0, wb.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, wb.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,uA.k)(kb.qV,kb.uV).previewTex}.png`,
                alt: Mb,
                draggable: !1
              })
            })]
          }), Ib && (0, wb.jsxs)(wb.Fragment, {
            children: [(0, wb.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, wb.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: jb ? Mb : Vb("dailyDrop:name")
              }), "closed" === Xb && (0, wb.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Vb("dailyDrop:tapToOpen")
              }), "revealed" === Xb && (0, wb.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Vb("dailyDrop:tapToContinue")
              })]
            }), (0, wb.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Vb("closed" === Xb ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Gb(VF[Xb])
              }
            })]
          }), "equip" === Xb && (0, wb.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, wb.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Mb
            }), (0, wb.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Vb("dailyDrop:equipQuestion")
            }), (0, wb.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, wb.jsx)(Ab.e, {
                className: "DailyDropRevealButton",
                disabled: ib,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, MQ.o)("daily_drop.not_now", Lb), eb()
                },
                children: Vb("dailyDrop:notNow")
              }), (0, wb.jsx)(Ab.e, {
                className: "DailyDropRevealButton",
                loading: ib,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, MQ.o)("daily_drop.equip", Lb), lb(!0), sb(!1);
                    try {
                      await (0, MQ.c)(Hb, kb.qV, kb.uV)
                    } catch (bb) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", bb), lb(!1), void sb(!0)
                    }
                    await eb()
                  }()
                },
                children: Vb("dailyDrop:equip")
              })]
            }), Nb && (0, wb.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Vb("dailyDrop:equipFailed")
            }), !(0, Kb.e)(Jb) && (0, wb.jsxs)(cA.c, {
              disabled: ib,
              onClick: () => {
                var bb;
                (0, MQ.o)("daily_drop.customise", Lb), bb = kb.qV, RQ.i.YF(lS, bb), Kb.c.set({
                  openEverythingMenuName: RL.p.CUSTOMISATION
                }), Qb()
              },
              children: [Vb("dailyDrop:customise"), " ", (0, wb.jsx)(rb.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), ob && (0, wb.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [ob, "waiting" === (null === Fb || void 0 === Fb ? void 0 : Fb.kind) && ` \xb7 ${Vb("dailyDrop:nextInInline",{count:Fb.hours})}`]
            })]
          }), "remind" === Xb && (0, wb.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, wb.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Vb("dailyDrop:remindTitle")
            }), (0, wb.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Vb("dailyDrop:remindSubtitle")
            }), (0, wb.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, wb.jsx)(Ab.e, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  pb(!1)
                },
                children: Vb("dailyDrop:remindNo")
              }), (0, wb.jsx)(Ab.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  pb(!0)
                },
                children: Vb("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function rF(bb, Lb) {
      const {
        t: Qb
      } = (0, fb.F)(), Vb = function(bb, Lb) {
        const {
          state: Qb,
          view: Vb
        } = (0, MQ.u)(), [Hb, Sb] = (0, Yb.useState)(!1), [rb, fb] = (0, Yb.useState)(!1), [mb, Ab] = (0, Yb.useState)(null), Fb = (0, Yb.useRef)(null), wb = (0, Yb.useRef)(!1), Xb = Lb && "ready" === (null === Vb || void 0 === Vb ? void 0 : Vb.kind);
        (0, Yb.useEffect)((() => {
          bb ? Xb && !wb.current && (wb.current = !0, (0, MQ.o)("daily_drop.shown", "tile")) : wb.current = !1
        }), [bb, Xb]), (0, Yb.useEffect)((() => {
          bb || (ib(), fb(!1))
        }), [bb]);
        const Gb = bb && null === mb && !(0, MQ.m)(Vb);
        (0, Yb.useEffect)((() => {
          Gb && Kb.c.set({
            openEverythingMenuName: RL.p.CUSTOMISATION
          })
        }), [Gb]);
        const Tb = (0, Yb.useRef)(!1),
          kb = (0, Yb.useRef)(bb);

        function ib() {
          null !== Fb.current && (Fb.current = null, Ab(null))
        }
        return kb.current = bb, {
          state: Qb,
          view: Vb,
          claiming: Hb,
          claimFailed: rb,
          reveal: mb,
          open: async function() {
            if (!Tb.current) {
              Tb.current = !0, Sb(!0), fb(!1);
              try {
                const {
                  state: bb,
                  drop: Lb
                } = await (0, MQ.b)();
                if (null === bb || null === Lb) return;
                if (!kb.current) return;
                (0, MQ.o)("daily_drop.open", Lb), Fb.current = {
                  state: bb,
                  drop: Lb
                }, Ab(Fb.current)
              } catch (bb) {
                console.error("Failed to claim the Lucky Skin Block", bb), kb.current && fb(!0)
              } finally {
                Tb.current = !1, Sb(!1)
              }
            }
          },
          closeReveal: ib
        }
      }(bb, Lb);
      return {
        shown: (0, MQ.m)(Vb.view) || null !== Vb.reveal,
        tile: Vb.state && Vb.view && (0, wb.jsx)(qA, {
          state: Vb.state,
          view: Vb.view,
          claiming: Vb.claiming,
          onOpen: Vb.open
        }),
        claimFailed: Vb.claimFailed && (0, wb.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Qb("dailyDrop:claimFailed")
        }),
        reveal: Vb.reveal && (0, wb.jsx)(SF, {
          drop: Vb.reveal.drop,
          onClose: Vb.closeReveal
        })
      }
    }

    function fF(bb) {
      let {
        show: Lb
      } = bb;
      const Qb = rF(Lb, Lb);
      return (0, IL.H)(Lb && Qb.shown, (0, IL.L)(), (bb => {
        (0, MQ.o)("daily_drop.store_only_open", bb)
      })), Lb && Qb.shown ? (0, wb.jsxs)("div", {
        className: "Store StoreDailyDropOnly",
        children: [Qb.claimFailed, Qb.tile && (0, wb.jsx)("div", {
          className: "StoreDailyDropOnlyTile",
          children: Qb.tile
        }), Qb.reveal]
      }) : null
    }
    var mF = Qb(4107),
      AF = Qb(4437),
      FF = Qb(36911),
      wF = Qb(36929);

    function XF(bb) {
      let {
        view: Lb,
        highlight: Qb,
        scrollSignal: Vb,
        onScrolledIntoView: Hb
      } = bb;
      const {
        t: Sb
      } = (0, fb.F)(), {
        purchaseUnderWay: rb,
        notice: mb,
        needsLogin: Ab,
        buyPack: Fb
      } = (0, wF.g)("banner");
      (0, mF.R)(Lb.arm, "banner");
      const Xb = (0, Yb.useRef)(null);
      return (0, Yb.useEffect)((() => {
        var bb;
        Vb > 0 && (null === (bb = Xb.current) || void 0 === bb || bb.scrollIntoView({
          block: "nearest"
        }), Hb())
      }), [Vb]), (0, wb.jsxs)("div", {
        ref: Xb,
        className: "NewPlayerDealBanner",
        children: [(0, wb.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, wb.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Sb("newPlayerDeal:title")
          }), (0, wb.jsx)(FF.d, {
            endsAt: Lb.endsAt
          })]
        }), (0, wb.jsx)(FF.f, {
          view: Lb,
          needsLogin: Ab,
          busy: rb,
          highlight: Qb,
          onBuy: bb => {
            Fb(Lb, bb)
          }
        }), (0, wb.jsx)(AF.e, {
          notice: mb,
          className: "SmallTextBold NewPlayerDealNotice"
        })]
      })
    }
    Qb(36920);
    var GF = Qb(3785),
      TF = Qb(4111);

    function kF(bb) {
      let {
        wallet: Lb,
        close: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return (0, wb.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, wb.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, wb.jsx)("span", {
            children: Yb("newPlayerDeal:giftable")
          }), (0, wb.jsx)(GF.d, {
            amount: (0, LL.getGiftableBalance)(Lb)
          }), (0, wb.jsx)("span", {
            children: Yb("newPlayerDeal:ungiftable")
          }), (0, wb.jsx)(GF.d, {
            amount: Lb.ungiftable
          })]
        }), (0, wb.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Yb("newPlayerDeal:ungiftableWhy")
        }), (0, wb.jsx)(Ab.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Qb,
          children: Yb("general:ok")
        })]
      })
    }

    function iF(bb) {
      bL.NotificationProvider.showCustomPopup({
        body: Lb => (0, wb.jsx)(kF, {
          wallet: bb,
          close: Lb
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const aF = {
      kind: "board"
    };
    let lF = !1;
    (0, IL.y)(gL.prefetchBillingOfferings);
    const NF = (0, Yb.memo)((function(bb) {
      var Lb;
      let {
        show: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), {
        userContext: rb
      } = (0, ab.e)(), mb = (0, fL.usePurchasesAllowed)(), Ab = rb !== Ib.NULL_USER_CONTEXT, Fb = (0, qm.l)(rb, Vb), [Xb, Gb] = (0, Nb.e)(), {
        page: Tb,
        urlMode: kb,
        goTo: ib
      } = (0, um.g)(), lb = function(bb) {
        return "superRank" === bb.kind ? "superRank" : "pack" === bb.kind ? bb.pack : null
      }(Tb), {
        openEverythingMenuName: sb,
        gameState: xb
      } = (0, Kb.m)(["openEverythingMenuName", "gameState"]), zb = null !== sb, Pb = "landingPage" === xb;
      ! function(bb, Lb) {
        const [Vb] = (0, Yb.useState)(Wm.o), [Hb, Sb] = (0, Yb.useState)(!1);
        Vb && Lb && !Hb && Sb(!0);
        const rb = (0, zV.v)(),
          fb = Vb && Hb && bb && !rb;
        (0, Yb.useEffect)((() => {
          if (!fb) return;
          let bb = null,
            Lb = null,
            Yb = null;
          const Vb = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, wL.getBillingClient)().purchaseUnderWay,
            Hb = () => {
              var Qb;
              null === (Qb = Yb) || void 0 === Qb || Qb(), Yb = null, null !== bb && (clearTimeout(bb), bb = null), null !== Lb && (clearTimeout(Lb), Lb = null)
            },
            Sb = () => {
              (0, cm.r)(!1), (0, cm.o)(!1), Hb(), bb = setTimeout((() => {
                bb = null, Yb = (0, ym.c)((() => {
                  Yb = null, Vb() ? Sb() : ((0, cm.r)(!0), Lb = setTimeout((() => {
                    Lb = null, Yb = (0, ym.c)((() => {
                      Yb = null, Vb() ? Sb() : (0, cm.o)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => Qb(6291))).then((bb => {
                    bb.startBackgroundGameSetup()
                  }), (bb => {
                    console.warn("Background game setup: its chunk failed to load", bb)
                  })))
                }))
              }), 2e3)
            };
          for (const Qb of Dm) window.addEventListener(Qb, Sb, {
            capture: !0,
            passive: !0
          });
          return Sb(), () => {
            for (const bb of Dm) window.removeEventListener(bb, Sb, {
              capture: !0
            });
            Hb(), (0, cm.r)(!1), (0, cm.o)(!1)
          }
        }), [fb])
      }(Vb && zb && Pb, "pack" === Tb.kind), (0, rL.i)(Vb), (0, Yb.useEffect)((() => {
        zb && (0, gL.prefetchBillingOfferings)()
      }), [zb]), (0, Yb.useEffect)((() => {
        zb && !Vb && Pb && (0, Um.B)()
      }), [zb, Vb, Pb]);
      const [gb, Jb] = (0, Yb.useState)(0), [eb, pb] = (0, Yb.useState)(null), [Mb, ob] = (0, Yb.useState)(null), [jb, Eb] = (0, Yb.useState)(null), [Ob, Bb] = (0, Yb.useState)(null), [tb, Cb] = (0, Yb.useState)(0), qb = (0, Yb.useRef)(null), ub = (0, Yb.useRef)(null), cb = (0, Yb.useRef)(null), yb = (0, Yb.useRef)(null), Wb = (0, Yb.useRef)(!1), Db = (0, IL.L)(), Zb = (0, Yb.useRef)(0);

      function nb() {
        Jb((bb => bb + 1))
      }(0, Yb.useEffect)((() => {
        if (Vb) {
          if (lF = !0, (0, IL.l)(), Db && Db.seq !== Zb.current) {
            var bb;
            Zb.current = Db.seq, "loginResume" !== Db.source && (0, IL.D)();
            const Lb = (0, IL.d)(Db);
            kb || ib(Lb), Bb(null !== (bb = Db.highlight) && void 0 !== bb ? bb : null);
            const Qb = "newPlayerDeal" === Db.source || "loginResume" === Db.source && void 0 !== Db.highlight && (0, mF.g)(rb).includes(Db.highlight);
            Cb((bb => Qb ? bb + 1 : 0)), ob(null), "gift" === Db.mode && Db.giftRecipientName ? Fb.choose(Db.giftRecipientName, "prefilled") : Fb.clear(), "gift" !== Db.mode || Db.giftRecipientName || nb()
          }
        } else Cb(0)
      }), [Vb, Db]), (0, IL.H)(Vb, Db, (bb => {
        (0, cL.reportAnalyticsClick)({
          id: "store.open",
          value: bb
        })
      }));
      const vb = (0, mF.O)(),
        Rb = null !== Ob && null === vb && null === (0, mF.j)((0, mF.d)(rb)) && (0, mF.g)(rb).includes(Ob);
      (0, Yb.useEffect)((() => {
        if (!Ob) return;
        const bb = setTimeout((() => {
          Bb(null)
        }), Rb ? 15e3 : 4e3);
        return () => {
          clearTimeout(bb)
        }
      }), [Ob, Rb]), (0, Yb.useLayoutEffect)((() => {
        const bb = qb.current;
        if (!Vb || !bb) return cb.current = null, void(yb.current = null);
        var Lb;
        if (lb) cb.current = lb, null === (Lb = bb.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Lb || Lb.focus();
        else if (cb.current) {
          const Lb = yb.current;
          null !== Lb && (bb.scrollTop = Lb);
          const Qb = bb.querySelector(`[data-store-item="${cb.current}"]`);
          if (Qb) {
            const Yb = Qb.getBoundingClientRect(),
              Vb = bb.getBoundingClientRect();
            Qb.focus({
              preventScroll: null !== Lb && Yb.bottom > Vb.top && Yb.top < Vb.bottom
            })
          }
          cb.current = null
        }
      }), [lb, Vb]), (0, Yb.useEffect)((() => {
        ob(null)
      }), [Fb.query, lb]), (0, Yb.useEffect)((() => {
        if (!jb) return;
        const bb = setTimeout((() => {
          Eb(null)
        }), 8e3);
        return () => {
          clearTimeout(bb)
        }
      }), [jb]);
      const db = rb.superRankInfo,
        bL = rb.getOwnedCosmeticPacks(),
        QL = (0, Cm.m)(Fb.query),
        YL = (0, Cm.g)({
          mode: QL,
          playerKnown: Ab,
          superRankInfo: db,
          soldTierId: (0, Ub.v)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: bL,
          packs: jm.u,
          recipient: Fb.recipient
        }),
        VL = rb.isLoggedIn();
      (0, Yb.useEffect)((() => {
        if (!VL || !Vb) return;
        const bb = (0, mF.g)(rb),
          Lb = (0, IL.D)((Lb => !0 !== Lb.newPlayerDeal && !bb.includes(Lb.item))),
          Qb = Lb && (0, Cm.j)(Lb, jm.u);
        Lb && Qb && ((0, cL.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Lb.item
        }), (0, IL.n)(Qb))
      }), [VL, Vb]);
      const HL = Vb && "gift" === QL,
        SL = (0, Yb.useRef)(HL);
      SL.current = HL;
      const mL = "none" !== Fb.recipient.status,
        AL = (0, Yb.useRef)(!1);
      (0, Yb.useEffect)((() => {
        HL ? mL && !AL.current && (AL.current = !0, async function(bb) {
          var Lb;
          if ("gift" === (null === (Lb = (0, TF.k)()) || void 0 === Lb ? void 0 : Lb.show)) return void iF(TF.c);
          const Qb = await (0, LL.getPremiumCurrencyWallet)();
          null !== Qb && Qb.ungiftable > 0 && bb() && iF(Qb)
        }((() => SL.current))) : AL.current = !1
      }), [HL, mL]);
      const FL = (0, Cm.n)({
        superRankDaysLeft: YL.superRankDaysLeft,
        openedThisSession: lF || Vb,
        seenNewItems: (0, IL.i)()
      });
      (0, Yb.useEffect)((() => {
        (0, IL.C)(FL)
      }), [FL]);
      const XL = "self" === QL,
        GL = rF(Vb, Vb && XL && "board" === Tb.kind);
      if (!Vb || !mb) return null;
      const TL = Gb > Xb && Xb <= 700,
        kL = !TL && Gb <= 420,
        iL = "gift" === QL ? (0, Cm.i)(Fb.recipient) : null,
        aL = null !== eb,
        lL = "gift" === QL ? {
          name: iL,
          cosmetics: Fb.recipientCosmetics,
          gift: !0
        } : {
          name: Ab && rb.getPlayerName() || null,
          cosmetics: rb.getPlayerCosmetics(),
          gift: !1
        };

      function NL(bb, Lb) {
        (0, cL.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Lb?"gift":"self"}:${bb}`
        }), Lb && (Fb.recordGift(Lb.name, bb), sL(Lb))
      }

      function sL(bb) {
        (0, qm.j)({
          name: bb.name,
          cosmetics: bb.cosmetics
        }), ib(aF), Eb((Lb => {
          var Qb;
          return {
            name: bb.name,
            seq: (null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.seq) && void 0 !== Qb ? Qb : 0) + 1
          }
        }))
      }
      async function xL(bb) {
        var Lb, Qb;
        if (Wb.current) return;
        ob(null), Bb(null);
        const Yb = "gift" === QL ? {
          name: (0, Cm.i)(Fb.recipient),
          cosmetics: Fb.recipientCosmetics
        } : null;
        if (Yb && !Yb.name) return void nb();
        const Vb = "superRank" === bb ? (0, Ub.v)(Date.now()).id : (0, Im.b)(bb),
          Hb = (0, IL.g)();
        Wb.current = !0;
        const Sb = await (0, hm.h)(Vb, null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.name) && void 0 !== Lb ? Lb : null, hb.f, Hb);
        if (Wb.current = !1, !Sb) return;
        pb(bb);
        const rb = await LL.premiumCurrencyWalletStore.purchase(Vb, null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null, Sb, Hb);
        if (pb(null), rb) return rb === Em.e.rankTierNotSold && (0, rL.d)(Vb), void ob(rb);
        NL(bb, Yb), Yb ? (0, tm.h)(Sb) : (0, tA.d)(Vb)
      }
      const zL = Sb()("Store", {
        StoreGift: "gift" === QL,
        StorePortrait: TL,
        StoreCompact: kL
      });
      if ("pack" === Tb.kind) {
        const bb = Tb.pack,
          Lb = YL.packs.find((Lb => Lb.pack === bb)),
          Qb = "error" === Fb.recipient.status ? Fb.recipient.error : null,
          Yb = null !== Mb && void 0 !== Mb ? Mb : Qb;
        return (0, wb.jsx)("div", {
          ref: qb,
          className: "CosmeticShopContainer",
          children: (0, wb.jsx)(Bm.d, {
            pack: bb,
            onBack: () => {
              ib(aF)
            },
            onPurchased: () => {
              NL(bb, null)
            },
            giftCta: Lb && (0, wb.jsx)(Rm.k, {
              state: "gift" === QL ? Lb.state : "needsRecipient",
              item: bb,
              price: (PL = bb, "superRank" === PL ? (0, Ub.v)(Date.now()).price : (0, Im.f)(PL)),
              busy: aL,
              onAct: () => {
                xL(bb)
              },
              onNeedRecipient: () => {
                ub.current ? ub.current.focus() : (ib(aF), nb())
              },
              highlight: Ob === bb
            }),
            giftNote: Yb && Hb(Yb),
            recipientInput: (0, wb.jsx)(nm.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Hb("socialBar:enterPlayerName"),
              giftRecipient: Fb,
              inputRef: ub,
              text: Fb.query
            }),
            onBuyForYourself: Fb.clear,
            ownedPacks: bL,
            startAsGift: "gift" === QL,
            highlightCta: Ob === bb
          }, bb)
        })
      }
      var PL;
      return "superRank" === Tb.kind && null !== YL.superRank ? (0, wb.jsx)("div", {
        ref: qb,
        className: Sb()(zL, "StoreDetailView"),
        children: (0, wb.jsx)(OA, {
          state: YL.superRank.state,
          daysLeft: YL.superRankDaysLeft,
          wearer: lL,
          mode: QL,
          giftName: iL,
          busy: aL,
          highlight: "superRank" === Ob,
          purchaseError: Mb,
          onBack: () => {
            ib(aF)
          },
          onChooseRecipient: () => {
            ib(aF), nb()
          },
          onAct: () => {
            xL("superRank")
          }
        })
      }) : (0, wb.jsxs)("div", {
        ref: qb,
        className: zL,
        onScroll: bb => {
          yb.current = bb.currentTarget.scrollTop
        },
        children: [(0, wb.jsx)("div", {
          className: "StoreTopRow",
          children: (0, wb.jsx)(Zm.e, {
            selfName: Ab ? rb.getPlayerName() : "",
            giftRecipient: Fb,
            suggestionsVersion: null !== (Lb = null === jb || void 0 === jb ? void 0 : jb.seq) && void 0 !== Lb ? Lb : 0,
            pulseSignal: gb,
            disabled: aL || !Ab
          })
        }), jb && (0, wb.jsxs)("div", {
          className: "StoreNotice StoreNoticeGiftSent",
          onClick: () => {
            Eb(null)
          },
          children: [(0, wb.jsx)(Om.b, {
            showSignal: jb.seq
          }), Cm.c, " ", Hb("store:giftSent", {
            name: jb.name
          })]
        }, jb.seq), !jb && Mb && (0, wb.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Hb(Mb)
        }), XL && GL.claimFailed, (0, wb.jsx)(IA, {
          layout: YL,
          mountAtOnce: null !== cb.current,
          bundleGift: "gift" === QL ? {
            recipientName: iL,
            lookingUp: "pending" === Fb.recipient.status,
            busy: aL,
            onNeedRecipient: nb,
            onSent: bb => {
              (0, cL.reportAnalyticsClick)({
                id: "store.purchase_done",
                value: "gift:superGems"
              }), sL({
                name: bb,
                cosmetics: Fb.recipientCosmetics
              })
            }
          } : null,
          superRankTotalDays: (0, Cm.q)(db),
          busy: aL,
          highlightItem: Ob,
          onOpen: function(bb) {
            (0, cL.reportAnalyticsClick)({
              id: "store.item_open",
              value: bb
            }), ib((0, IL.e)(bb))
          },
          onAct: xL,
          onNeedRecipient: nb,
          dailyDropTile: XL && GL.tile,
          rankWearer: lL,
          dealBanner: "self" === QL && null !== vb && (0, wb.jsx)(XF, {
            view: vb,
            highlight: Ob,
            scrollSignal: tb,
            onScrolledIntoView: () => {
              Cb(0)
            }
          })
        }), GL.reveal]
      })
    }));
    var sF = Qb(4147),
      xF = Qb(11025),
      zF = Qb(10867),
      PF = Qb(4803),
      gF = Qb(4129),
      JF = Qb(1710),
      eF = Qb(4646),
      KF = Qb(4655),
      pF = Qb(4659),
      MF = Qb(4662),
      oF = Qb(4719),
      jF = Qb(4700),
      IF = Qb(3758),
      EF = Qb(2753),
      OF = Qb(2758),
      BF = Qb(2487),
      hF = Qb(4673),
      tF = Qb(5162),
      CF = Qb(2805),
      qF = Qb(1301);

    function uF(bb) {
      let {
        show: Lb
      } = bb;
      return Lb ? (0, wb.jsx)(cF, {}) : null
    }

    function cF() {
      const {
        t: bb
      } = (0, fb.F)(), {
        followsLeader: Lb
      } = (0, gF.g)(), {
        loading: Qb,
        friends: Vb,
        requests: Hb,
        invites: mb,
        sameNetwork: Fb
      } = (0, NL.m)(), {
        userContext: Xb
      } = (0, ab.e)(), {
        hideSocialLocationFrom: Gb
      } = (0, Kb.m)(["hideSocialLocationFrom"]), Tb = qF.g && (0, qL.q)(Gb), [kb, ib] = (0, Yb.useState)(CF.k);
      (0, Yb.useEffect)((() => {
        (0, CF.e)()
      }), []);
      const lb = Hb.map((bb => bb.name)),
        {
          state: Nb,
          recentRequesters: sb
        } = (0, jF.l)(),
        xb = new Map([...("loaded" === Nb.status ? Nb.recentPlayers : []).map((bb => [bb.preview.name, bb])), ...sb.map((bb => [bb.name, bb]))]);
      return (0, wb.jsx)("div", {
        className: "SocialMenu",
        children: (0, wb.jsxs)("div", {
          className: "SocialMenuInner",
          children: [(0, wb.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, wb.jsxs)("div", {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, wb.jsx)(MF.e, {
                label: bb("socialBar:addFriend")
              }), (0, wb.jsx)(tF.c, {
                analyticsValue: "social_menu"
              }), (0, wb.jsx)(hF.c, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), mb.length > 0 && (0, wb.jsxs)("div", {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, wb.jsx)(MF.e, {
                label: bb("socialBar:invites"),
                meta: mb.length
              }), mb.map((Lb => (0, wb.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, wb.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, wb.jsx)(IF.e, {
                    invite: Lb
                  })
                }), (0, wb.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, wb.jsx)(IF.g, {
                    invite: Lb
                  })
                }), (0, wb.jsx)(Ab.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, EF.h)(Lb)
                  },
                  analyticsClick: {
                    id: "social.accept_invite",
                    value: `social_menu:${Lb.destination.kind}`
                  },
                  children: bb("general:join")
                }), (0, wb.jsx)(JF.d, {
                  tooltipInner: (0, wb.jsx)(wb.Fragment, {
                    children: bb("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, wb.jsx)(Ab.f, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === kb || void 0 === kb ? void 0 : kb.kind) && kb.inviteId === Lb.id,
                    onClick: () => {
                      NL.b.declineInvite(Lb.id)
                    },
                    analyticsClick: {
                      id: "social.decline_invite",
                      value: `social_menu:${Lb.destination.kind}`
                    },
                    children: (0, wb.jsx)(rb.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, Lb.id)))]
            }), (0, wb.jsxs)("div", {
              className: Sb()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !Qb && 0 === Hb.length
              }),
              children: [(0, wb.jsx)(MF.e, {
                label: (0, wb.jsxs)(wb.Fragment, {
                  children: [(0, wb.jsx)(rb.b, {
                    name: BF.g
                  }), " ", bb("socialBar:requests")]
                }),
                meta: (0, wb.jsxs)(wb.Fragment, {
                  children: [Hb.length, Hb.length === qL.s && (0, wb.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: bb("socialBar:limitReached")
                  })]
                })
              }), Qb && (0, wb.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, wb.jsx)(Jb.c, {})
              }), !Qb && 0 === Hb.length && (0, wb.jsx)("div", {
                className: "SocialMenuEmpty",
                children: bb("socialBar:noFriendRequests")
              }), !Qb && Hb.length > 0 && (0, wb.jsx)("div", {
                className: "PlayerRows",
                children: (0, wb.jsx)(xr.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [Hb],
                  children: Hb.map(((Lb, Qb) => {
                    const Yb = xb.get(Lb.name);
                    return (0, wb.jsxs)(KF.h, {
                      playerSocialPreview: Lb,
                      zIndex: Hb.length - Qb,
                      padDefaultFocus: (0, CF.j)(kb, Lb.name, Qb),
                      status: Yb && (0, wb.jsx)(oF.e, {
                        gameNameWithVariation: Yb.gameNameWithVariation,
                        isPrivateLobby: Yb.isPrivateLobby
                      }),
                      children: [(0, wb.jsx)(JF.d, {
                        tooltipInner: (0, wb.jsx)(wb.Fragment, {
                          children: bb("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, wb.jsx)(Ab.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            ib((0, CF.i)(lb, Qb)), (0, OF.g)(Lb.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, wb.jsx)(rb.b, {
                            name: "check"
                          })
                        })
                      }), (0, wb.jsx)(JF.d, {
                        tooltipInner: (0, wb.jsx)(wb.Fragment, {
                          children: bb("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, wb.jsx)(Ab.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            ib((0, CF.i)(lb, Qb)), (0, OF.g)(Lb.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, wb.jsx)(rb.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Lb.name}_${Lb.isError}`)
                  }))
                })
              })]
            }), (0, wb.jsx)(oF.i, {})]
          }), (0, wb.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [(0, wb.jsxs)("div", {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, wb.jsx)(MF.e, {
                label: bb("socialBar:party")
              }), (0, wb.jsx)(eF.e, {})]
            }), qF.g && !Qb && Fb.length > 0 && (0, wb.jsxs)("div", {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, wb.jsx)(MF.e, {
                label: (0, wb.jsxs)(wb.Fragment, {
                  children: [(0, wb.jsx)(rb.b, {
                    name: "wifi"
                  }), " ", bb("socialBar:sameNetwork")]
                }),
                meta: Fb.length
              }), (0, wb.jsx)(pF.c, {
                players: Fb,
                friends: Vb,
                followsLeader: Lb
              })]
            }), (0, wb.jsxs)("div", {
              className: "SocialMenuBox SocialMenuFriends",
              children: [Tb && (0, wb.jsxs)("div", {
                className: "SocialMenuHiddenLocationWarning",
                children: [(0, wb.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningIcon",
                  children: (0, wb.jsx)(rb.b, {
                    name: "info-circle"
                  })
                }), (0, wb.jsx)("div", {
                  className: "SocialMenuHiddenLocationWarningText",
                  children: bb("socialBar:locationIsHidden")
                })]
              }), (0, wb.jsx)(MF.e, {
                label: (0, wb.jsxs)(wb.Fragment, {
                  children: [(0, wb.jsx)(rb.b, {
                    name: BF.c
                  }), " ", bb("socialBar:friends")]
                }),
                meta: (0, wb.jsxs)(wb.Fragment, {
                  children: [Vb.length, Vb.length >= (0, qL.d)(Xb.getPlayerRanks()) && (0, wb.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: bb("socialBar:limitReached")
                  })]
                })
              }), Qb && (0, wb.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, wb.jsx)(Jb.c, {})
              }), !Qb && 0 === Vb.length && (0, wb.jsx)("div", {
                className: "SocialMenuEmpty",
                children: bb("socialBar:noFriends")
              }), !Qb && Vb.length > 0 && (0, wb.jsx)("div", {
                className: "PlayerRows",
                children: (0, wb.jsx)(xr.b, {
                  lazyLoadedClassName: "SocialMenuFriendsLazy",
                  observerUpdateDeps: [Vb],
                  children: Vb.map(((bb, Qb) => (0, wb.jsx)(KF.h, {
                    playerSocialPreview: bb,
                    isFriend: !0,
                    hideFriendBadge: !0,
                    onFriendRemoved: bb => {
                      NL.b.removeFriendFromState(bb)
                    },
                    zIndex: Vb.length - Qb,
                    children: (0, wb.jsx)(KF.d, {
                      friend: bb,
                      followsLeader: Lb,
                      analyticsSurface: "social_menu"
                    })
                  }, `${bb.name}_${bb.isError}`)))
                })
              })]
            })]
          })]
        })
      })
    }
    var yF = Qb(4027),
      WF = Qb(2813),
      DF = Qb(5695),
      UF = Qb(5688),
      ZF = Qb(36931),
      nF = Qb(1464),
      vF = Qb(4506);

    function RF(bb) {
      let {
        count: Lb,
        claiming: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return 0 === Lb ? null : (0, wb.jsx)(Ab.m, {
        className: "SeasonPassClaimAllButton",
        loading: Qb,
        onClick: () => {
          DF.b.claimAll().catch((bb => {
            console.error("Failed to claim all season pass rewards", bb)
          }))
        },
        children: Yb("seasonPass:claimAll", {
          count: Lb
        })
      })
    }

    function dF(bb) {
      let {
        view: Lb,
        claiming: Qb,
        tabs: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), {
        userContext: Hb
      } = (0, ab.e)(), {
        config: mb,
        state: Ab,
        tier: Fb,
        xpIntoTier: Xb,
        xpForNextTier: Gb
      } = Lb, Tb = Date.now(), kb = (0, UF.m)(Lb, Tb), ib = Fb >= mb.tierCount, lb = kb && !ib && Gb > 0, Nb = Gb > 0 && !ib ? Math.min(100, Xb / Gb * 100) : 100, sb = (0, UF.g)(Lb, Tb);
      return (0, wb.jsxs)("header", {
        className: Sb()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Yb
        }),
        children: [(0, wb.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, wb.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, wb.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Vb("seasonPass:titleSeason", {
                season: (0, kA.E)(Vb, Ab.seasonId)
              })
            }), (0, wb.jsx)(JF.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, wb.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, wb.jsx)("li", {
                  children: Vb("seasonPass:infoEarnXp", {
                    xp: ZF.d
                  })
                }), (0, wb.jsx)("li", {
                  children: Vb("seasonPass:infoTiers", {
                    xp: mb.xpPerTier,
                    tiers: mb.tierCount
                  })
                }), (0, wb.jsx)("li", {
                  children: Vb("seasonPass:infoTracks")
                }), (0, wb.jsx)("li", {
                  children: Vb("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, wb.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, wb.jsx)(rb.b, {
              name: "hourglass"
            }), " ", kb ? Vb("seasonPass:endsIn", {
              time: (0, vF.c)((Lb.endsAtMs - Tb) / 6e4)
            }) : (0, kA.c)(Lb.claimEndsAtMs, Vb, Tb)]
          })]
        }), (0, wb.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, wb.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, wb.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Vb("seasonPass:tier"),
              "aria-label": `${Vb("seasonPass:tier")} ${Fb}`,
              children: Fb
            }), (0, wb.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Math.round(Nb),
              children: [(0, wb.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Nb}%`
                }
              }), (0, wb.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [ib && Vb("seasonPass:passComplete"), lb && Vb("seasonPass:xpProgress", {
                  xp: Xb,
                  xpForNextTier: Gb
                })]
              })]
            }), lb && (0, wb.jsxs)(wb.Fragment, {
              children: [(0, wb.jsx)(rb.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, wb.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Fb + 1
              })]
            })]
          }), (0, wb.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [kb && !ib && sb && (0, wb.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, wb.jsx)(rb.b, {
                name: "angles-up"
              }), " ", Vb("seasonPass:xpBoostActive", {
                multiplier: sb.multiplier,
                time: (0, vF.c)(Math.ceil((sb.endsAtMs - Tb) / 6e4))
              })]
            }), kb && !ib && !sb && (0, wb.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Vb("seasonPass:playToEarn")
            }), Hb.type === nF.e.ANONYMOUS && (0, wb.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Vb("seasonPass:logInToKeep")
            })]
          })]
        }), (0, wb.jsx)(RF, {
          count: Lb.claimable.length,
          claiming: Qb
        }), null !== Yb && (0, wb.jsx)(jH.d, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Vb("seasonPass:title"),
          options: [{
            value: "pass",
            label: Vb("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Vb("seasonPass:giftingTab")}`
          }],
          value: Yb.value,
          onChange: Yb.onChange,
          padTabs: "2"
        })]
      })
    }
    var bw = Qb(4546),
      Lw = Qb(4434),
      Qw = Qb(4529),
      Yw = Qb(36893),
      Vw = Qb(717);
    var Hw = Qb(4551),
      Sw = Qb(4339),
      rw = Qb(4372),
      fw = Qb(36936),
      mw = Qb(4055),
      Aw = Qb(4063);

    function Fw(bb) {
      let {
        reward: Lb
      } = bb;
      const {
        t: Qb
      } = (0, fb.F)(), {
        userContext: Yb
      } = (0, ab.e)(), Vb = (0, ib.d)(), Hb = Yb.getOwnedCosmeticPacks(), Sb = (0, kA.r)(Lb);
      if ("cosmetic" !== Lb.kind || null === Lb.pack || !Hb.includes(Lb.pack) || null === Sb) return null;
      const mb = function(bb, Lb, Qb) {
        if (0 === Object.keys(Qb.cosmetics).length) return null === Qb.emote ? null : (0, mw.n)(bb).includes(Qb.emote) ? [] : [
          ["emote", (0, mw.i)(bb, Qb.emote)]
        ];
        const Yb = (0, Aw.d)(bb.dailyDrop, Lb);
        return (0, mw.j)(Qb.cosmetics, bb.getPlayerCosmetics(), Lb, ((bb, Lb) => (0, Aw.e)(Yb, bb, Lb)))
      }(Yb, Hb, Sb);
      if (null === mb) return null;
      const Fb = 0 === mb.length;
      return (0, wb.jsxs)(Ab.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: Fb,
        onClick: () => {
          (0, fw.e)(Yb, mb), Vb()
        },
        children: [Fb && (0, wb.jsx)(rb.b, {
          name: "check"
        }), Qb(Fb ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }

    function ww(bb, Lb, Qb, Yb, Vb) {
      const Hb = (0, wb.jsxs)(wb.Fragment, {
        children: [(0, wb.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, wb.jsx)(bw.d, {
            reward: Qb
          })
        }), (0, wb.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, wb.jsx)("b", {
            children: bb("seasonPass:skipCardTitle", {
              tier: Yb
            })
          }), (0, wb.jsx)("span", {
            children: bb("seasonPass:skipCardDetail", {
              reward: (0, kA.j)(Qb, bb, Lb)
            })
          })]
        })]
      });
      return (0, hm.k)(bb("seasonPass:skipTitle"), Hb, Vb, "seasonPassSkip")
    }
    async function Xw(bb, Lb) {
      const Qb = await DF.b.skipToTier(bb, Lb);
      return LL.premiumCurrencyWalletStore.refresh(), null === Qb && (0, cL.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${bb}:${Lb}`
      }), Qb
    }

    function Gw(bb, Lb) {
      (0, fL.usePurchasesAllowed)(), (0, rL.i)();
      const Qb = Lb && (0, dm.f)(Db.e.id, Date.now());
      return (0, Ur.j)() && (!bb || Qb)
    }

    function Tw(bb) {
      let {
        waitingCount: Lb,
        hasHyperRank: Qb,
        accruing: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = Gw(Qb, Yb), Sb = Yb && (0, dm.f)(Db.e.id, Date.now());
      if (!Hb) return null;
      const rb = () => {
        (0, EL.d)({
          productId: Im.l.id,
          start: "ask",
          source: "seasonPassGift"
        })
      };
      return Qb ? (0, wb.jsx)("div", {
        className: "SeasonPassHyperUpsell",
        children: (0, wb.jsxs)(Ab.w, {
          className: "SeasonPassHyperUpsellButton",
          onClick: rb,
          children: [Cm.c, " ", Vb("homePage:giftHyperRank")]
        })
      }) : (0, wb.jsxs)("div", {
        className: "SeasonPassHyperUpsell",
        children: [Lb > 0 && (0, wb.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Lb ? Vb("seasonPass:hyperRewardWaiting") : Vb("seasonPass:hyperRewardsWaiting", {
            count: Lb
          })
        }), (0, wb.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, wb.jsxs)(Ab.w, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              kw("seasonPass")
            },
            children: [(0, wb.jsx)(Wr.c, {}), " ", Vb("homePage:getHyperRank")]
          }), Lb > 0 && (0, wb.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Lb
          })]
        }), Sb && (0, wb.jsxs)(Ab.ab, {
          className: "SeasonPassHyperUpsellGift",
          ariaLabel: Vb("homePage:giftHyperRank"),
          onClick: rb,
          children: [Cm.c, (0, wb.jsxs)("span", {
            className: "SeasonPassHyperUpsellGiftText",
            children: [" ", Vb("general:gift")]
          })]
        })]
      })
    }

    function kw(bb) {
      (0, dm.f)(Db.e.id, Date.now()) ? (0, EL.d)({
        productId: Im.l.id,
        start: "me",
        source: bb
      }) : (0, IL.n)({
        mode: "self",
        source: bb,
        openItem: "superRank"
      })
    }

    function iw(bb) {
      let {
        reward: Lb,
        rewardKey: Qb,
        tileState: Vb,
        claiming: Hb,
        hasHyperRank: Sb,
        skipPrice: mb,
        confirmedSkipPrice: Fb,
        onClaim: Xb,
        closePreview: Gb,
        reopenPreview: Tb
      } = bb;
      const {
        t: kb,
        selectedLanguage: ib
      } = (0, fb.F)(), ab = (0, fL.usePurchasesAllowed)(), [lb, Nb] = (0, Yb.useState)(!1), [sb, xb] = (0, Yb.useState)(null), zb = (0, Yb.useRef)(!1), Pb = (0, Yb.useRef)(!0), {
        tier: gb
      } = Qb;
      (0, Yb.useEffect)((() => (Pb.current = !0, () => {
        Pb.current = !1
      })), []), (0, Yb.useEffect)((() => {
        null === Fb || zb.current || (zb.current = !0, Nb(!0), Xw(gb, Fb).then((bb => {
          Pb.current ? (Nb(!1), xb(bb)) : null !== bb && jQ.h.showMessage({
            translationKey: bb
          })
        })))
      }), [Fb, gb]);
      return (0, wb.jsxs)(wb.Fragment, {
        children: [(0, wb.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Vb && (0, wb.jsx)(Fw, {
            reward: Lb
          }), "claimable" === Vb && (0, wb.jsx)(Ab.m, {
            loading: Hb,
            padDefaultFocus: !0,
            onClick: Xb,
            children: kb("seasonPass:claimShort")
          }), (null !== mb || lb) && (0, wb.jsx)(Ab.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: lb,
            padDefaultFocus: !0,
            onClick: () => {
              null !== mb && (async bb => {
                Gb();
                const Qb = await ww(kb, ib.code, Lb, gb, bb);
                Tb(Qb ? bb : null)
              })(mb)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${gb}:${mb}`
            },
            children: (0, wb.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [kb("seasonPass:skipToTier", {
                tier: gb
              }), (0, wb.jsx)("span", {
                children: "\xb7"
              }), (0, wb.jsx)(GF.d, {
                amount: null !== mb && void 0 !== mb ? mb : Fb
              })]
            })
          }), !Sb && ab && (0, wb.jsxs)(Ab.w, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Gb(), kw("seasonPassLocked")
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: "cosmetic" === Lb.kind ? Lb.id : Lb.kind
            },
            children: [(0, wb.jsx)(Wr.c, {}), " ", kb("homePage:getHyperRank")]
          })]
        }), null !== sb && (0, wb.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, wb.jsx)(rb.b, {
            name: "triangle-exclamation"
          }), " ", kb(sb)]
        })]
      })
    }
    let aw = null;

    function lw(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Nw((0, wb.jsx)(zw, {
        reward: bb,
        rewardKey: Lb,
        confirmedSkipPrice: Qb
      }))
    }

    function Nw(bb) {
      const Lb = bL.NotificationProvider.showCustomPopup({
        body: bb
      });
      aw = Lb, Lb.getResult().finally((() => {
        aw === Lb && (aw = null)
      }))
    }

    function sw() {
      var bb;
      null === (bb = aw) || void 0 === bb || bb.tearDownNotification()
    }
    const xw = {
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function zw(bb) {
      var Lb;
      let {
        reward: Qb,
        rewardKey: Vb,
        confirmedSkipPrice: Hb
      } = bb;
      const {
        t: mb,
        selectedLanguage: Ab
      } = (0, fb.F)(), {
        userContext: Fb
      } = (0, ab.e)(), Xb = (0, DF.e)("listen"), Gb = "loaded" === Xb.status ? Xb.view : null, Tb = (0, kA.y)(Qb), kb = (0, Yb.useMemo)((() => null === Tb ? (0, kA.r)(Qb) : null), [Qb, Tb]), {
        tier: ib,
        track: lb
      } = Vb, Nb = null !== Gb && ib === Gb.config.tierCount, sb = null !== (Lb = null === Gb || void 0 === Gb ? void 0 : Gb.tileState(Vb)) && void 0 !== Lb ? Lb : null, xb = (0, Hw.c)((0, kA.m)(Qb));
      return (0, wb.jsxs)("div", {
        className: Sb()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${lb}`, {
          SeasonPassRewardPreviewFinal: Nb
        }),
        children: [(0, wb.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, wb.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: mb("seasonPass:previewTier", {
              tier: ib
            })
          }), (0, wb.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === lb ? (0, wb.jsx)(Wr.c, {}) : (0, wb.jsx)(rb.b, {
              name: "star"
            }), mb("hyper" === lb ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), Nb && (0, wb.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: mb("seasonPass:finalReward")
          })]
        }), (0, wb.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: (0, kA.j)(Qb, mb, Ab.code)
        }), (0, wb.jsxs)("div", {
          className: Sb()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== xb.src
          }),
          style: null !== xb.src ? {
            "--previewGameArt": `url("${xb.src}")`
          } : void 0,
          children: [null !== Tb && (0, wb.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, wb.jsx)(Sw.e, {
              profileEffect: Tb,
              name: Fb.getPlayerName(),
              cosmetics: Fb.getPlayerCosmetics()
            })
          }), null !== kb && (0, wb.jsx)(Jw, {
            outfit: kb
          }), null === Tb && null === kb && (0, wb.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, wb.jsx)(bw.d, {
              reward: Qb
            })
          })]
        }), null !== Gb && null !== sb && "empty" !== sb && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsxs)("div", {
            className: Sb()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${sb}`),
            children: [(0, wb.jsx)(rb.b, {
              name: xw[sb]
            }), Pw(mb, Gb, Vb, sb)]
          }), (0, wb.jsx)(iw, {
            reward: Qb,
            rewardKey: Vb,
            tileState: sb,
            claiming: "loaded" === Xb.status && Xb.claimingKeys.has((0, UF.o)(Vb)),
            hasHyperRank: Gb.state.hasHyperRank,
            skipPrice: (0, UF.m)(Gb) && ("free" === lb || Gb.state.hasHyperRank) ? (0, Qw.i)(Gb.config, Gb.state.xp, ib) : null,
            confirmedSkipPrice: Hb,
            onClaim: () => {
              DF.b.claim(Vb)
            },
            closePreview: sw,
            reopenPreview: bb => {
              lw(Qb, Vb, bb)
            }
          })]
        })]
      })
    }

    function Pw(bb, Lb, Qb, Yb) {
      let {
        tier: Vb,
        track: Hb
      } = Qb;
      const Sb = "hyper" === Hb && !Lb.state.hasHyperRank;
      switch (Yb) {
        case "claimed":
          return bb("seasonPass:claimed");
        case "claimable":
          return bb("seasonPass:previewClaimable");
        case "needsHyper":
          return bb("seasonPass:previewNeedsHyper");
        default:
          return (0, UF.m)(Lb) ? bb(Sb ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Vb
          }) : bb("seasonPass:seasonOver")
      }
    }

    function gw(bb) {
      return void 0 !== bb && !((Lb = bb).endsWith("_none") || Lb === Vw.f);
      var Lb
    }

    function Jw(bb) {
      let {
        outfit: Lb
      } = bb;
      const {
        userContext: Qb
      } = (0, ab.e)(), Vb = (0, Yb.useRef)(null), {
        previewEmote: Hb,
        playEmote: Sb
      } = (0, rw.c)(), rb = Lb.emote;
      return (0, wb.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, wb.jsx)(Yb.Suspense, {
          fallback: (0, wb.jsx)(Jb.c, {}),
          children: (0, wb.jsx)(sA.b, {
            ref: Vb,
            framing: "showcase",
            forcedCosmetics: Lb.cosmetics,
            turntableFromYaw: gw(Lb.cosmetics.cape) || gw(Lb.cosmetics.back) ? Yw.c.showcase.yaw : null,
            PA: Hb.id,
            emotePlaySeq: Hb.seq,
            onReady: () => {
              var bb, Lb;
              null === (bb = Vb.current) || void 0 === bb || bb.resetCamera(), null === (Lb = Vb.current) || void 0 === Lb || Lb.setAllCosmetics(Qb.getPlayerCosmetics())
            },
            onDrawn: () => {
              null !== rb && Sb(rb)
            }
          })
        })
      })
    }

    function ew(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Vb
      } = (0, fb.F)(), {
        config: Hb,
        state: Sb
      } = Lb, rb = Hb.tierCount, mb = (0, UF.m)(Lb) ? (0, Qw.i)(Hb, Sb.xp, rb) : null, [Fb, Xb] = (0, Yb.useState)(null), Gb = (0, Yb.useRef)(!0);
      if ((0, Yb.useEffect)((() => (Gb.current = !0, () => {
          Gb.current = !1
        })), []), null === mb && null === Fb) return null;
      return (0, wb.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, wb.jsx)(JF.d, {
          tooltipInner: (0, wb.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Qb(Sb.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, wb.jsx)(Ab.m, {
            loading: null !== Fb,
            onClick: () => {
              null !== mb && null === Fb && (async bb => {
                const Lb = (0, Qw.f)(Hb, {
                  tier: rb,
                  track: Sb.hasHyperRank ? "hyper" : "free"
                });
                if (!await ww(Qb, Vb.code, Lb, rb, bb)) return;
                Xb(bb);
                const Yb = await Xw(rb, bb);
                Gb.current && Xb(null), null !== Yb && jQ.h.showMessage({
                  translationKey: Yb
                })
              })(mb)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${rb}:${mb}`
            },
            children: (0, wb.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Qb("seasonPass:unlockAll"), (0, wb.jsx)("span", {
                children: "\xb7"
              }), (0, wb.jsx)(GF.d, {
                amount: null !== mb && void 0 !== mb ? mb : Fb
              })]
            })
          })
        })
      })
    }
    var Kw = Qb(36943),
      pw = Qb(36949);

    function Mw(bb) {
      var Lb, Qb;
      let {
        view: Vb,
        claimingKeys: Hb,
        hyperWaitingCount: rb,
        onClaim: mb
      } = bb;
      const {
        t: Ab
      } = (0, fb.F)(), Fb = (0, Yb.useRef)(null), Xb = (0, Yb.useRef)(null);
      (0, aA.e)(Xb);
      const {
        config: Gb,
        tier: Tb,
        xpIntoTier: kb,
        xpForNextTier: ib,
        state: lb
      } = Vb, Nb = (0, ab.e)().userContext.getOwnedCosmeticPacks(), sb = (0, UF.m)(Vb), xb = Gw(lb.hasHyperRank, sb), zb = (0, Yb.useRef)(!1), Pb = null !== (Lb = null === (Qb = Vb.claimable[0]) || void 0 === Qb ? void 0 : Qb.tier) && void 0 !== Lb ? Lb : Math.min(Tb + 1, Gb.tierCount), [gb, Jb] = (0, Yb.useState)(ow), eb = (0, Yb.useRef)(!1), Kb = (0, Yb.useRef)(null);
      (0, Yb.useLayoutEffect)((() => {
        const bb = Fb.current;
        if (!zb.current) {
          const Lb = bb.querySelector(`[data-tier="${Pb}"]`).getBoundingClientRect(),
            Qb = bb.getBoundingClientRect();
          bb.scrollLeft += Lb.left - Qb.left - .3 * bb.clientWidth, bb.scrollTop += Lb.top - Qb.top - .3 * bb.clientHeight, Kb.current = {
            left: bb.scrollLeft,
            top: bb.scrollTop
          }
        }
        if (eb.current) return;
        const Lb = function(bb) {
          const Lb = bb.getBoundingClientRect();
          let Qb = 1 / 0,
            Yb = -1 / 0;
          for (const Vb of bb.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
            const bb = Vb.getBoundingClientRect();
            if (bb.right > Lb.left && bb.left < Lb.right && bb.bottom > Lb.top && bb.top < Lb.bottom) {
              const bb = Number(Vb.getAttribute("data-tier"));
              Qb = Math.min(Qb, bb - 1), Yb = Math.max(Yb, bb + 1)
            }
          }
          return {
            from: Qb,
            to: Yb
          }
        }(bb);
        Jb((bb => Lb.from >= bb.from && Lb.to <= bb.to ? bb : {
          from: Math.min(bb.from, Lb.from),
          to: Math.max(bb.to, Lb.to)
        }))
      }), [Pb]);
      const pb = Gb.tierCount;
      (0, pw.e)((() => {
        let bb, Lb = Math.ceil(pb / Iw),
          Qb = 0;
        return function Yb() {
          if (Lb--, Lb <= 0) return eb.current = !0, void Jb(jw);
          Jb((bb => Number.isFinite(bb.from) ? {
            from: bb.from - Iw,
            to: bb.to + Iw
          } : jw)), Qb = requestAnimationFrame((() => {
            bb = setTimeout(Yb, 0)
          }))
        }(), () => {
          cancelAnimationFrame(Qb), clearTimeout(bb)
        }
      }), [pb]), (0, Yb.useEffect)((() => {
        const bb = Fb.current;

        function Lb(Lb) {
          zb.current = !0, Math.abs(Lb.deltaY) <= Math.abs(Lb.deltaX) || bb.scrollWidth <= bb.clientWidth || (Lb.preventDefault(), bb.scrollLeft += Lb.deltaY)
        }
        return bb.addEventListener("wheel", Lb, {
          passive: !1
        }), () => {
          bb.removeEventListener("wheel", Lb)
        }
      }), []);
      const Mb = ib > 0 ? kb / ib : 1;
      return (0, wb.jsxs)("div", {
        className: Sb()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !lb.hasHyperRank
        }),
        children: [(0, wb.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, wb.jsxs)("div", {
            className: Sb()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !lb.hasHyperRank || xb
            }),
            ref: Xb,
            children: [(0, wb.jsx)(Lw.e, {
              track: "hyper",
              name: Ab("seasonPass:hyperTrack"),
              locked: !lb.hasHyperRank
            }), (0, wb.jsx)(Tw, {
              waitingCount: rb,
              hasHyperRank: lb.hasHyperRank,
              accruing: sb
            })]
          }), (0, wb.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, wb.jsx)(Lw.e, {
              track: "free",
              name: Ab("seasonPass:freeTrack")
            })
          })]
        }), (0, wb.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Fb,
          onPointerDown: () => {
            zb.current = !0
          },
          onScroll: bb => {
            const Lb = Kb.current,
              {
                scrollLeft: Qb,
                scrollTop: Yb
              } = bb.currentTarget;
            eb.current || (null === Lb || void 0 === Lb ? void 0 : Lb.left) === Qb && Lb.top === Yb || (eb.current = !0, Jb(jw))
          },
          children: (0, wb.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Gb.tiers.map((bb => {
              const Lb = bb.tier,
                Qb = function(bb, Lb, Qb) {
                  if (bb <= Lb) return "reached";
                  return Qb && bb === Lb + 1 ? "earning" : "locked"
                }(Lb, Tb, sb),
                Yb = "earning" === Qb,
                Sb = Lb === Gb.tierCount;
              return (0, wb.jsx)(Ew, {
                tierRewards: bb,
                final: Sb,
                drawTiles: Sb || Lb >= gb.from && Lb <= gb.to,
                nodeState: Qb,
                progress: Yb ? Mb : 0,
                freeState: Vb.tileState({
                  tier: Lb,
                  track: "free"
                }),
                hyperState: Vb.tileState({
                  tier: Lb,
                  track: "hyper"
                }),
                freeClaiming: Hb.has((0, UF.o)({
                  tier: Lb,
                  track: "free"
                })),
                hyperClaiming: Hb.has((0, UF.o)({
                  tier: Lb,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, kA.g)(Gb, {
                  tier: Lb,
                  track: "free"
                }, Nb),
                hyperOwnedSuperGems: (0, kA.g)(Gb, {
                  tier: Lb,
                  track: "hyper"
                }, Nb),
                hasHyperRank: lb.hasHyperRank,
                onClaim: mb
              }, Lb)
            })), (0, wb.jsx)(ew, {
              view: Vb
            })]
          })
        })]
      })
    }
    const ow = {
        from: 1 / 0,
        to: -1 / 0
      },
      jw = {
        from: -1 / 0,
        to: 1 / 0
      },
      Iw = 3;
    const Ew = (0, Yb.memo)((function(bb) {
      let {
        tierRewards: Lb,
        final: Qb,
        drawTiles: Yb,
        nodeState: Vb,
        progress: Hb,
        freeState: rb,
        hyperState: fb,
        freeClaiming: mb,
        hyperClaiming: Ab,
        freeOwnedSuperGems: Fb,
        hyperOwnedSuperGems: Xb,
        hasHyperRank: Gb,
        onClaim: Tb
      } = bb;
      const {
        tier: kb
      } = Lb;
      return (0, wb.jsxs)("div", {
        className: Sb()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Qb
        }),
        "data-tier": kb,
        children: [(0, wb.jsx)(Bw, {
          tier: kb,
          track: "hyper",
          reward: Yb ? Lb.hyper : null,
          tileState: fb,
          claiming: Ab,
          ownedSuperGems: Xb,
          hyperMark: Ow(Gb, fb),
          final: Qb,
          onClaim: Tb
        }), (0, wb.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, wb.jsx)("span", {
            className: Sb()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
              SeasonPassTrackRoadFilled: "reached" === Vb
            }),
            children: "earning" === Vb && (0, wb.jsx)("span", {
              className: "SeasonPassTrackRoadProgress",
              style: {
                "--seasonPassRoadProgress": 100 * Hb + "%"
              }
            })
          }), (0, wb.jsx)("span", {
            className: Sb()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
              SeasonPassTrackRoadFilled: "reached" === Vb
            })
          }), (0, wb.jsx)(Kw.d, {
            tier: kb,
            state: Vb,
            progress: Hb
          })]
        }), (0, wb.jsx)(Bw, {
          tier: kb,
          track: "free",
          reward: Yb ? Lb.free : null,
          tileState: rb,
          claiming: mb,
          ownedSuperGems: Fb,
          hyperMark: null,
          final: Qb,
          onClaim: Tb
        })]
      })
    }));

    function Ow(bb, Lb) {
      return bb ? null : "claimed" === Lb ? "bolt" : "padlock"
    }

    function Bw(bb) {
      let {
        tier: Lb,
        track: Qb,
        reward: Yb,
        tileState: Vb,
        claiming: Hb,
        ownedSuperGems: Sb,
        hyperMark: rb,
        final: mb,
        onClaim: Ab
      } = bb;
      const {
        t: Fb
      } = (0, fb.F)();
      return Yb ? (0, wb.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Qb}`,
        children: (0, wb.jsx)(bw.g, {
          reward: Yb,
          tileState: Vb,
          track: Qb,
          size: "large",
          onClaim: () => {
            Ab({
              tier: Lb,
              track: Qb
            })
          },
          claiming: Hb,
          hyperMark: rb,
          ownedSuperGems: Sb,
          onPreview: () => {
            lw(Yb, {
              tier: Lb,
              track: Qb
            })
          },
          children: mb && (0, wb.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Fb("seasonPass:finalReward")
          })
        })
      }) : (0, wb.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Qb}`
      })
    }
    var hw = Qb(6249),
      tw = Qb(4397);

    function Cw(bb, Lb) {
      return null === bb ? {
        name: Lb("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : qw(bb)
    }

    function qw(bb) {
      var Lb;
      return {
        name: null !== (Lb = jm.b[bb].displayName) && void 0 !== Lb ? Lb : bb,
        previewUrl: (0, tw.d)(bb)
      }
    }

    function uw(bb) {
      let {
        className: Lb,
        onBeforeOpen: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return (0, fL.usePurchasesAllowed)() ? (0, wb.jsxs)(Ab.m, {
        className: Lb,
        onClick: () => {
          null === Qb || void 0 === Qb || Qb(), (0, IL.n)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, wb.jsx)(rb.b, {
          name: "gift"
        }), " ", Yb("store:sendGift")]
      }) : null
    }

    function yw(bb, Lb, Qb) {
      let Yb = null;
      return null !== Qb && (Yb = Qb.unlocked[Lb] ? 0 : bb.superGems - Qb.superGems), {
        pack: bb.pack,
        earnedBy: (0, wb.jsx)(GF.d, {
          amount: bb.superGems
        }),
        toGo: Yb
      }
    }

    function Ww(bb, Lb) {
      Nw((0, wb.jsx)(Dw, {
        prize: bb,
        accruing: Lb
      }))
    }

    function Dw(bb) {
      let {
        prize: {
          pack: Lb,
          earnedBy: Qb,
          toGo: Vb
        },
        accruing: Hb
      } = bb;
      const {
        t: mb
      } = (0, fb.F)(), Ab = Cw(Lb, mb), Fb = (0, Yb.useMemo)((() => null === Lb ? null : (0, kA.i)(Lb)), [Lb]), Xb = function(bb, Lb, Qb) {
        if (null === Lb) return null;
        if (0 === Lb) return bb("seasonPass:giftingUnlocked");
        return Qb ? bb("seasonPass:giftingPreviewLocked", {
          superGems: Lb.toLocaleString()
        }) : bb("seasonPass:seasonOver")
      }(mb, Vb, Hb);
      return (0, wb.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, wb.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, wb.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Qb
          }), (0, wb.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, wb.jsx)(rb.b, {
              name: "gift"
            }), mb("seasonPass:giftingTab")]
          })]
        }), (0, wb.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Ab.name
        }), (0, wb.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Fb && (0, wb.jsx)(Jw, {
            outfit: Fb
          }), null === Fb && (0, wb.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, wb.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Ab.previewUrl && (0, wb.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Ab.previewUrl,
                alt: "",
                draggable: !1
              }), null === Ab.previewUrl && (0, wb.jsx)(rb.b, {
                name: "crown"
              })]
            })
          })]
        }), null === Lb && (0, wb.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: mb("seasonPass:giftingUltraCharacterText")
        }), null !== Xb && (0, wb.jsxs)("div", {
          className: Sb()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Vb
          }),
          children: [(0, wb.jsx)(rb.b, {
            name: 0 === Vb ? "check" : "lock"
          }), Xb]
        }), 0 !== Vb && Hb && (0, wb.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, wb.jsx)(uw, {
            onBeforeOpen: sw
          })
        })]
      })
    }

    function Uw(bb) {
      let {
        config: Lb,
        own: Qb,
        accruing: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)();
      return (0, wb.jsxs)("aside", {
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, wb.jsxs)("div", {
          children: [(0, wb.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, wb.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Vb("seasonPass:giftingExplainerTitle")
            }), (0, wb.jsx)(JF.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, wb.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, wb.jsx)("li", {
                  children: Vb("seasonPass:giftingUltraCharacterText")
                }), (0, wb.jsx)("li", {
                  children: Vb("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, wb.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Vb("seasonPass:giftingExplainerText")
          })]
        }), (0, wb.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Lb.tiers.map(((bb, Lb) => (0, wb.jsx)(Zw, {
            prize: yw(bb, Lb, Qb),
            accruing: Yb
          }, bb.pack))), (0, wb.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Lb.topPacks.map(((bb, Hb) => (0, wb.jsx)(Zw, {
            prize: {
              pack: bb,
              earnedBy: Vb("seasonPass:giftingTopPlaces", {
                places: Lb.topPackPlaces
              }),
              toGo: null !== Qb && void 0 !== Qb && Qb.topPacksOwned[Hb] ? 0 : null
            },
            accruing: Yb
          }, bb))), (0, wb.jsx)(Zw, {
            prize: {
              pack: null,
              earnedBy: Vb("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Yb
          })]
        }), Yb && (0, wb.jsx)(uw, {
          className: "SeasonGiftingExplainerCta"
        })]
      })
    }

    function Zw(bb) {
      let {
        prize: Lb,
        accruing: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)(), Vb = Cw(Lb.pack, Yb);
      return (0, wb.jsxs)("button", {
        type: "button",
        className: Sb()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Lb.pack
        }),
        onClick: () => {
          Ww(Lb, Qb)
        },
        children: [(0, wb.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Vb.previewUrl && (0, wb.jsx)("img", {
            src: Vb.previewUrl,
            alt: "",
            draggable: !1
          }), null === Vb.previewUrl && (0, wb.jsx)(rb.b, {
            name: "crown"
          })]
        }), (0, wb.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Vb.name
        }), (0, wb.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Lb.earnedBy
        })]
      })
    }
    var nw = Qb(6254),
      vw = Qb(4525),
      Rw = Qb(4343);

    function dw(bb) {
      let {
        leaderboard: Lb,
        config: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)(), Vb = (0, hw.g)(Lb), Hb = (0, tw.d)(Qb.topPacks[0]), {
        userContext: mb
      } = (0, ab.e)(), Ab = (0, nw.g)(Qb.tiers, Lb.own.superGems, mb.playerHasRank("developer")) ? Lb.own.superGems : null, Fb = Qb.tiers.length;
      return (0, wb.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, wb.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Yb("seasonPass:giftingLeaderboard")
        }), 0 === Lb.entries.length && (0, wb.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Yb("seasonPass:giftingEmpty")
        }), Lb.entries.length > 0 && (0, wb.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: Lb.entries.map((bb => (0, wb.jsxs)("li", {
            className: Sb()("SeasonGiftingRow", {
              SeasonGiftingRowOwn: bb.isOwn,
              SeasonGiftingRowTop: null !== bb.topPlace
            }),
            children: [(0, wb.jsx)("span", {
              className: "SeasonGiftingRank",
              children: bb.rank
            }), (0, wb.jsx)("div", {
              className: "SeasonGiftingPlayer",
              children: (0, wb.jsx)(Rw.f, {
                playerSocialPreview: {
                  ...bb.player,
                  location: {
                    status: "offline"
                  }
                },
                showLocation: !1
              })
            }), 1 === bb.topPlace && (0, wb.jsx)("span", {
              className: "SeasonGiftingRowCrown",
              title: Yb("seasonPass:giftingWinsCharacter"),
              "aria-label": Yb("seasonPass:giftingWinsCharacter"),
              role: "img",
              children: (0, wb.jsx)(rb.b, {
                name: "crown"
              })
            }), null !== bb.topPlace && null !== Hb && (0, wb.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Hb,
              alt: Yb("seasonPass:giftingWinsCape"),
              title: Yb("seasonPass:giftingWinsCape"),
              draggable: !1
            }), (0, wb.jsx)(bX, {
              superGems: bb.superGems,
              lastTier: Fb
            })]
          }, bb.player.name)))
        }), null !== Vb && (0, wb.jsxs)("div", {
          className: "SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow",
          children: ["number" === typeof Vb && (0, wb.jsxs)(wb.Fragment, {
            children: [(0, wb.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Vb.toLocaleString()
            }), (0, wb.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Yb("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Vb && (0, wb.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Yb("seasonPass:giftingYou")
          }), "unranked" === Vb && (0, wb.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Yb("seasonPass:giftingNotRanked", {
              places: vw.e.toLocaleString()
            })
          }), (0, wb.jsx)(bX, {
            superGems: Ab,
            lastTier: Fb
          })]
        })]
      })
    }

    function bX(bb) {
      let {
        superGems: Lb,
        lastTier: Qb
      } = bb;
      const {
        t: Yb
      } = (0, fb.F)();
      return null === Lb ? (0, wb.jsx)(JF.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Yb("seasonPass:giftingTotalsHidden", {
          tier: Qb
        })
      }) : (0, wb.jsx)(GF.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Lb
      })
    }

    function LX(bb) {
      let {
        config: Lb,
        own: Qb,
        accruing: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), {
        superGems: mb,
        unlocked: Ab
      } = Qb, Fb = Lb.tiers[Lb.tiers.length - 1], Xb = Ab.every(Boolean), Gb = Math.min((0, nw.c)(Lb.tiers, mb), Lb.tiers.length - 1);
      return (0, wb.jsxs)("section", {
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, wb.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, wb.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Hb("seasonPass:giftingYourGifts")
          }), Xb && Vb && (0, wb.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Hb("seasonPass:giftingAllUnlocked")
          }), !Vb && (0, wb.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Hb("seasonPass:seasonOver")
          })]
        }), (0, wb.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Hb("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Fb.superGems,
          "aria-valuenow": Math.min(mb, Fb.superGems),
          "aria-valuetext": Hb("seasonPass:giftingTotalA11y", {
            superGems: mb.toLocaleString()
          })
        }), (0, wb.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Lb.tiers.map(((bb, fb) => {
            const Fb = qw(bb.pack),
              Xb = (0, hw.c)(Lb.tiers, fb, mb);
            return (0, wb.jsxs)(Yb.Fragment, {
              children: [(0, wb.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, wb.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Xb + "%"
                  }
                }), fb === Gb && (0, wb.jsx)("span", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Xb
                  },
                  children: (0, wb.jsx)(GF.d, {
                    amount: mb
                  })
                })]
              }), (0, wb.jsxs)("button", {
                type: "button",
                className: Sb()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Ab[fb]
                }),
                onClick: () => {
                  Ww(yw(bb, fb, Qb), Vb)
                },
                children: [(0, wb.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, wb.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Hb("seasonPass:previewTier", {
                      tier: fb + 1
                    })
                  }), null !== Fb.previewUrl && (0, wb.jsx)("img", {
                    src: Fb.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Ab[fb] && (0, wb.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Hb("seasonPass:giftingUnlocked"),
                    children: (0, wb.jsx)(rb.b, {
                      name: "check"
                    })
                  })]
                }), (0, wb.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Fb.name
                }), (0, wb.jsx)(GF.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: bb.superGems
                })]
              })]
            }, bb.pack)
          }))
        })]
      })
    }
    var QX = Qb(6263);

    function YX(bb) {
      let {
        seasonId: Lb,
        config: Qb,
        accruing: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), {
        state: Hb,
        retry: Sb
      } = (0, QX.c)(Lb, !0), rb = (0, ab.e)().userContext.getOwnedCosmeticPacks(), mb = "loaded" === Hb.status ? {
        superGems: Hb.leaderboard.own.superGems,
        unlocked: (0, hw.j)(Qb.tiers, Hb.leaderboard.own.superGems, rb),
        topPacksOwned: Qb.topPacks.map((bb => rb.includes(bb)))
      } : null;
      return (0, wb.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, wb.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Hb.status && (0, wb.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, wb.jsx)(Jb.c, {})
          }), "error" === Hb.status && (0, wb.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, wb.jsxs)("div", {
              className: "SeasonPassScreenNotice",
              children: [(0, wb.jsx)("p", {
                className: "SeasonPassScreenMessage",
                children: Vb("seasonPass:errorLoadGifting")
              }), (0, wb.jsx)(Ab.e, {
                className: "SeasonPassScreenRetry",
                onClick: Sb,
                children: Vb("seasonPass:retry")
              })]
            })
          }), "loaded" === Hb.status && null !== mb && (0, wb.jsxs)(wb.Fragment, {
            children: [(0, wb.jsx)(LX, {
              config: Qb,
              own: mb,
              accruing: Yb
            }), (0, wb.jsx)(dw, {
              leaderboard: Hb.leaderboard,
              config: Qb
            })]
          })]
        }), (0, wb.jsx)(Uw, {
          config: Qb,
          own: mb,
          accruing: Yb
        })]
      })
    }

    function VX(bb) {
      let {
        show: Lb
      } = bb;
      return Lb ? (0, wb.jsx)(HX, {}) : null
    }

    function HX() {
      const {
        t: bb
      } = (0, fb.F)(), Lb = (0, DF.e)();
      (0, Yb.useEffect)((() => sw), []);
      const [Qb, Vb] = (0, WF.f)((bb => {
        (0, cL.reportAnalyticsClick)({
          id: "season_pass.open",
          value: bb
        })
      }));
      return (0, wb.jsxs)("div", {
        className: "SeasonPassScreen",
        children: ["loading" === Lb.status && (0, wb.jsx)(Jb.c, {}), "error" === Lb.status && (0, wb.jsxs)("div", {
          className: "SeasonPassScreenNotice",
          children: [(0, wb.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: bb("seasonPass:errorLoad")
          }), (0, wb.jsx)(Ab.e, {
            className: "SeasonPassScreenRetry",
            onClick: () => {
              DF.b.retry()
            },
            children: bb("seasonPass:retry")
          })]
        }), "noSeason" === Lb.status && (0, wb.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, wb.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, kA.e)(bb)
          })
        }), "loaded" === Lb.status && (0, wb.jsx)(SX, {
          view: Lb.view,
          claimingKeys: Lb.claimingKeys,
          tab: Qb,
          onTabChange: Vb
        })]
      })
    }

    function SX(bb) {
      let {
        view: Lb,
        claimingKeys: Qb,
        tab: Yb,
        onTabChange: Vb
      } = bb;
      const {
        t: Hb
      } = (0, fb.F)(), rb = Lb.config.gifting, mb = null !== rb && "gifting" === Yb, Ab = Lb.config.tiers.filter((bb => "needsHyper" === Lb.tileState({
        tier: bb.tier,
        track: "hyper"
      }))).length, Fb = Qb.size > 0;
      return (0, wb.jsxs)("div", {
        className: Sb()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: mb
        }),
        children: [(0, wb.jsx)(dF, {
          view: Lb,
          claiming: Fb,
          tabs: null !== rb ? {
            value: Yb,
            onChange: Vb
          } : null
        }), mb && (0, wb.jsx)(YX, {
          seasonId: Lb.state.seasonId,
          config: rb,
          accruing: (0, UF.m)(Lb)
        }, Lb.state.seasonId), !mb && (0, wb.jsxs)(wb.Fragment, {
          children: [(0, wb.jsx)(Mw, {
            view: Lb,
            claimingKeys: Qb,
            hyperWaitingCount: Ab,
            onClaim: rX
          }), (0, wb.jsxs)("div", {
            className: "SeasonPassScreenActions",
            children: [(0, wb.jsx)(RF, {
              count: Lb.claimable.length,
              claiming: Fb
            }), (0, wb.jsx)(Tw, {
              waitingCount: Ab,
              hasHyperRank: Lb.state.hasHyperRank,
              accruing: (0, UF.m)(Lb)
            })]
          })]
        })]
      })
    }

    function rX(bb) {
      DF.b.claim(bb).catch((bb => {
        console.error("Failed to claim season pass reward", bb)
      }))
    }
    var fX = Qb(3712),
      mX = Qb(6690);
    var AX = Qb(5054),
      FX = Qb(36951);
    const wX = (0, Qb(4e3).c)() ? {
        Label: (0, Yb.lazy)((() => Promise.all([Qb.e(283), Qb.e(344), Qb.e(282), Qb.e(290), Qb.e(345), Qb.e(343)]).then((() => Qb(45024))).then((bb => ({
          default: bb.AchievementsTabLabel
        }))))),
        Shown: (0, Yb.lazy)((() => Promise.all([Qb.e(283), Qb.e(344), Qb.e(282), Qb.e(290), Qb.e(345), Qb.e(343)]).then((() => Qb(45024))).then((bb => ({
          default: bb.AchievementsTabShown
        }))))),
        Body: (0, Yb.lazy)((() => Promise.all([Qb.e(283), Qb.e(344), Qb.e(282), Qb.e(290), Qb.e(345), Qb.e(343)]).then((() => Qb(45024)))))
      } : null,
      XX = bb => {
        let {
          action: Lb,
          padAction: Qb
        } = bb;
        const {
          isTouchScreen: Yb
        } = (0, Kb.m)(["isTouchScreen"]), Vb = (0, zV.v)();
        return Yb && !Vb ? null : (0, wb.jsx)(TV.b, {
          className: "EverythingMenuTabKey",
          noaAction: Lb,
          padHidesKey: !0,
          padMenuShortcut: Qb
        })
      },
      GX = (0, Yb.memo)((function() {
        const {
          t: bb
        } = (0, fb.F)(), {
          gameState: Lb,
          openEverythingMenuName: Qb,
          crosshairGameView: Hb,
          everythingMenuOverLoadingScreen: rb
        } = (0, Kb.m)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
          userContext: mb
        } = (0, ab.e)(), Fb = (0, TS.i)(Date.now()), Xb = (0, fL.usePurchasesAllowed)(), Gb = (0, IL.O)(), {
          view: Tb
        } = (0, MQ.u)(), kb = "dot" === Gb || null === Gb && "ready" === (null === Tb || void 0 === Tb ? void 0 : Tb.kind), ib = (bb, Lb) => (0, wb.jsx)(XX, {
          action: bb,
          padAction: Lb
        }), [lb, Nb] = (0, Yb.useState)(null), [xb, zb] = (0, Yb.useState)(null), Pb = (0, Yb.useRef)(null), gb = (0, Yb.useRef)(null);
        (0, Yb.useEffect)((() => {
          var bb;
          const Lb = null === (bb = gb.current) || void 0 === bb ? void 0 : bb.querySelector(".EverythingMenuTabActive");
          null === Lb || void 0 === Lb || Lb.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [Qb]);
        const Jb = {
            ..."inGame" === Lb ? {} : (0, Ab.lb)({
              focusOnClick: !1
            }),
            ...zS.g
          },
          eb = bb => {
            const Lb = (0, PS.f)((Lb => {
              (0, Ab.hb)(Lb.currentTarget), Kb.c.set({
                openEverythingMenuName: bb
              })
            }), "pointerup");
            return {
              ...Jb,
              onPointerDown: bb => {
                Jb.onPointerDown(bb), Lb.onPointerDown(bb)
              },
              onPointerUp: bb => {
                Jb.onPointerUp(bb), Lb.onPointerUp(bb)
              },
              onClick: Lb.onClick
            }
          },
          pb = wX && (0, wb.jsx)("div", {
            ...eb(RL.x),
            "data-pad-tab": !0,
            "data-pad-selected": Qb === RL.x ? "true" : void 0,
            className: Sb()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: Qb === RL.x
            }),
            children: (0, wb.jsx)(Yb.Suspense, {
              fallback: null,
              children: (0, wb.jsx)(wX.Label, {})
            })
          }),
          Mb = null !== Qb;
        (0, Yb.useEffect)((() => {
          Qb === RL.p.CUSTOMISATION ? (0, cL.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, fX.g)()
          }) : null === Qb && Kb.c.get("everythingMenuOverLoadingScreen") && Kb.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Qb]);
        const ob = Qb !== RL.p.COSMETIC_SHOP && !Hb,
          Ib = Qb === RL.p.SHOP;
        async function Eb() {
          await async function() {
            if (!lb) return;
            await lb(), Nb(null)
          }(), Kb.c.set({
            openEverythingMenuName: null
          })
        }
        const Ob = (0, Yb.useRef)(null),
          Bb = (0, Yb.useCallback)((() => null !== Ob.current && (0, zF.g)(Ob.current)), []);

        function hb() {
          Bb() || Eb()
        }(0, Yb.useEffect)((() => (0, Jm.C)(Bb)), [Bb]);
        const tb = (0, Yb.useMemo)((() => "inGame" === Lb ? {
            text: bb("settingsMenu:exitGame"),
            onClick: () => {
              (0, xF.d)()
            }
          } : (0, jb.isDiscordClient)() ? {
            text: bb("settingsMenu:exitGame"),
            onClick: () => {
              vL.bloxdSdkManager.discordActivity().then((bb => {
                bb.exit("User exited the game")
              }))
            }
          } : null), [Lb, bb]),
          Cb = Mb && !Hb,
          qb = "inGame" !== Lb,
          ub = Cb && qb,
          cb = qb || Qb === RL.x;
        (0, Yb.useLayoutEffect)((() => {
          if (ub) return Kb.c.set({
            menuCoversPage: !0
          }), () => {
            Kb.c.set({
              menuCoversPage: !1
            })
          }
        }), [ub]);
        const yb = (0, Yb.useRef)(null);
        ! function(bb, Lb) {
          (0, Yb.useEffect)((() => {
            var Qb;
            const Yb = (0, mX.h)();
            if (!Lb || null === Yb || !(0, mX.d)({
                site: jb.siteUsed,
                isMobileApp: (0, sb.isMobileApp)(),
                isTouchScreen: Kb.c.get("isTouchScreen")
              })) return;
            const Vb = null === (Qb = bb.current) || void 0 === Qb ? void 0 : Qb.querySelector(".EverythingMenuBackButton");
            return Vb ? Yb(Vb) : void 0
          }), [bb, Lb])
        }(yb, Cb && !(0, Jm.k)(Qb) && "inGame" === Lb);
        const Wb = (0, wb.jsx)("div", {
          className: Sb()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== xb
          }),
          onClick: hb,
          children: (0, wb.jsx)(Ab.j, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, wb.jsx)(gS.d, {
          showing: Mb,
          globallyUniqueKey: "EverythingMenu",
          alwaysMountChildren: !0,
          keepsMovement: Ib,
          doGameplayStartStopOnShow: "inGame" === Lb,
          children: (0, wb.jsx)(eS.d, {
            className: Sb()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: rb
            }),
            show: Cb,
            children: (0, wb.jsx)(JS.d, {
              close: hb,
              togglePointerLock: !1,
              closeClassnameList: null !== xb ? rm : void 0,
              closeOnPressBackground: mm,
              children: (0, wb.jsxs)("div", {
                className: "EverythingMenu",
                ref: yb,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": cb ? "1" : "0.85"
                },
                children: [!(0, Jm.k)(Qb) && (0, wb.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, wb.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [tb && (0, wb.jsx)(Ab.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: () => {
                        tb.onClick()
                      },
                      children: tb.text
                    }), Mb && Xb && (0, wb.jsx)("div", {
                      ...Jb,
                      className: "EverythingMenuWallet",
                      title: bb("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, IL.n)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, wb.jsx)(sF.f, {})
                    })]
                  }), (0, wb.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: gb,
                    "data-pad-tabs": "1",
                    children: [(0, wb.jsxs)("div", {
                      ...eb(RL.p.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Qb === RL.p.SETTINGS ? "true" : void 0,
                      className: Sb()("EverythingMenuTab", {
                        EverythingMenuTabActive: Qb === RL.p.SETTINGS
                      }),
                      children: [bb("general:settings"), ib("OpenSettings", "pause")]
                    }), (0, wb.jsxs)("div", {
                      ...eb(RL.p.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": Qb === RL.p.CUSTOMISATION ? "true" : void 0,
                      className: Sb()("EverythingMenuTab", {
                        EverythingMenuTabActive: Qb === RL.p.CUSTOMISATION
                      }),
                      children: [bb("general:player"), ib("OpenCharacterCustomization")]
                    }), sb.featureFlags.useSocialFeatures && (0, wb.jsxs)("div", {
                      ...eb(RL.p.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": Qb === RL.p.SOCIAL ? "true" : void 0,
                      className: Sb()("EverythingMenuTab", {
                        EverythingMenuTabActive: Qb === RL.p.SOCIAL
                      }),
                      ...(0, cL.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, Qb === RL.p.SOCIAL),
                      children: [bb("socialBar:social"), (0, wb.jsx)(yF.d, {})]
                    }), Fb && (0, wb.jsx)("div", {
                      ...eb(RL.p.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Qb === RL.p.SEASON_PASS ? "true" : void 0,
                      className: Sb()("EverythingMenuTab", {
                        EverythingMenuTabActive: Qb === RL.p.SEASON_PASS
                      }),
                      children: (0, kA.E)(bb, Fb.seasonId)
                    }), pb && wX && (0, wb.jsx)(Yb.Suspense, {
                      fallback: pb,
                      children: (0, wb.jsx)(wX.Shown, {
                        children: pb
                      })
                    }), (0, MQ.m)(Tb) && (0, wb.jsxs)("div", {
                      ...eb(RL.p.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": Qb === RL.p.COSMETIC_SHOP ? "true" : void 0,
                      className: Sb()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: Qb === RL.p.COSMETIC_SHOP
                      }),
                      children: [(0, wb.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: bb("store:title")
                      }), "new" === Gb && (0, wb.jsx)(iA, {}), kb && (0, wb.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Lb && (0, wb.jsxs)("div", {
                      ...eb(RL.p.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": Qb === RL.p.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: Sb()("EverythingMenuTab", {
                        EverythingMenuTabActive: Qb === RL.p.LOBBY_LEADERBOARD
                      }),
                      children: [bb("general:lobby"), ib("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, wb.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Wb
                  })]
                }), (0, Jm.k)(Qb) && null === xb && Wb, (0, Jm.k)(Qb) && null !== xb && (0, Vb.createPortal)(Wb, xb), (0, wb.jsxs)("div", {
                  ref: Ob,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, wb.jsx)(XS, {
                    show: Qb === RL.p.SETTINGS,
                    setBeforeResumeCallback: Nb
                  }), (0, wb.jsx)(NS, {
                    show: Qb === RL.p.CUSTOMISATION
                  }), (0, wb.jsx)(jf.Provider, {
                    value: zb,
                    children: (0, wb.jsx)(Yb.Suspense, {
                      fallback: null,
                      children: (0, wb.jsx)(Nm, {
                        show: Qb === RL.p.SHOP
                      })
                    })
                  }), (0, wb.jsx)(Mm, {
                    show: Qb === RL.p.LOBBY_LEADERBOARD
                  }), Xb && (0, wb.jsx)(NF, {
                    show: Qb === RL.p.COSMETIC_SHOP
                  }), !Xb && (0, wb.jsx)(fF, {
                    show: Qb === RL.p.COSMETIC_SHOP
                  }), (0, wb.jsx)(uF, {
                    show: Qb === RL.p.SOCIAL
                  }), (0, wb.jsx)(VX, {
                    show: Qb === RL.p.SEASON_PASS
                  }), wX && Qb === RL.x && (0, wb.jsx)(Yb.Suspense, {
                    fallback: null,
                    children: (0, wb.jsx)(wX.Body, {})
                  })]
                }), (0, wb.jsx)(Yb.Suspense, {
                  fallback: null,
                  children: (0, wb.jsx)(FX.f, {})
                }), !(0, sb.isMobileApp)() && (0, AX.k)() && (0, KS.e)(mb.getPlayerRanks()) && (0, wb.jsx)(eS.d, {
                  ref: Pb,
                  className: Sb()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Ib
                  }),
                  show: ob,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, wb.jsx)(PF.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Pb
                    },
                    showing: Mb && ob,
                    verticalAlign: "center",
                    horizontalAlign: Ib ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  36911: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb,
      f: () => kb
    });
    Qb(36920);
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1477),
      rb = Qb(1811),
      fb = Qb(4123),
      mb = Qb(1729),
      Ab = Qb(3785),
      Fb = Qb(4427),
      wb = Qb(2828),
      Xb = Qb(1569);

    function Gb(bb) {
      let {
        endsAt: Lb,
        className: Qb,
        children: Yb
      } = bb;
      return (0, Xb.jsxs)("span", {
        className: Hb()("NewPlayerDealClock", Qb),
        children: [(0, Xb.jsx)(mb.b, {
          name: "hourglass"
        }), (0, Xb.jsx)(fb.e, {
          toTime: Lb
        }), Yb]
      })
    }

    function Tb(bb) {
      let {
        offered: Lb,
        needsLogin: Qb,
        busy: Yb,
        highlight: Vb,
        lit: fb,
        onBuy: mb
      } = bb;
      const {
        t: Gb
      } = (0, Sb.F)(), {
        pack: Tb
      } = Lb, kb = (0, Fb.f)(Lb.package);
      return (0, Xb.jsxs)("div", {
        className: Hb()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Vb
        }),
        children: [(0, Xb.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [fb && (0, Xb.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Xb.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Xb.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Xb.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Xb.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Xb.jsx)("img", {
            src: wb.e[Lb.tier],
            alt: "",
            draggable: !1
          }), (0, Xb.jsx)("span", {
            className: "NewPlayerDealTag",
            children: Gb("newPlayerDeal:tag")
          })]
        }), (0, Xb.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Xb.jsx)(Ab.d, {
            className: "NewPlayerDealPackAmount",
            amount: Tb.gems
          }), (0, Xb.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Gb("newPlayerDeal:split", {
              usual: Tb.usualGems.toLocaleString(),
              bonus: (Tb.gems - Tb.usualGems).toLocaleString()
            })
          })]
        }), (0, Xb.jsx)(rb.m, {
          className: "NewPlayerDealBuy",
          loading: Yb,
          onClick: mb,
          ariaLabel: Gb("newPlayerDeal:buyLabel", {
            amount: Tb.gems.toLocaleString(),
            price: kb
          }),
          children: Gb(Qb ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: kb
          })
        })]
      })
    }

    function kb(bb) {
      let {
        view: Lb,
        needsLogin: Qb,
        busy: Vb,
        highlight: rb,
        lit: fb = !1,
        limitBelow: mb = !0,
        onBuy: Ab
      } = bb;
      const {
        t: Fb
      } = (0, Sb.F)();
      return (0, Xb.jsxs)("div", {
        className: Hb()("NewPlayerDealPacks", Lb.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Lb.packs.map(((bb, Lb) => (0, Xb.jsxs)(Yb.Fragment, {
          children: [Lb > 0 && (0, Xb.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Xb.jsx)("i", {})
          }), (0, Xb.jsx)(Tb, {
            offered: bb,
            needsLogin: Qb,
            busy: Vb,
            highlight: rb === bb.pack.packageId,
            lit: fb,
            onBuy: () => {
              Ab(bb)
            }
          })]
        }, bb.pack.packageId))), mb && (0, Xb.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Xb.jsx)("span", {
            className: "NewPlayerDealLimit",
            children: Fb("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  36929: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => xb,
      g: () => Pb
    });
    Qb(36920);
    var Yb = Qb(4216),
      Vb = Qb(1852),
      Hb = Qb(4208),
      Sb = Qb(4255),
      rb = Qb(4280),
      fb = Qb(4237),
      mb = Qb(1477),
      Ab = Qb(1694),
      Fb = Qb(1400),
      wb = Qb(1811),
      Xb = Qb(1729),
      Gb = Qb(3785),
      Tb = Qb(4155),
      kb = Qb(4107),
      ib = Qb(4111),
      ab = Qb(4117),
      lb = Qb(1569);
    const Nb = new rb.e(fb.getBillingClient, fb.addPurchaseRecordListener);

    function sb(bb, Lb) {
      null !== bb && (0, kb.p)(bb) || ((0, Vb.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Lb.pack.packageId}`
      }), null !== bb && (0, kb.w)(bb), xb(Lb.pack.gems))
    }

    function xb(bb) {
      Ab.NotificationProvider.showCustomPopup({
        body: Lb => (0, lb.jsx)(zb, {
          gems: bb,
          close: Lb
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function zb(bb) {
      let {
        gems: Lb,
        close: Qb
      } = bb;
      const {
        t: Yb
      } = (0, mb.F)();
      return (0, lb.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, lb.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, lb.jsx)(Xb.b, {
            name: "circle-check"
          }), (0, lb.jsx)(Gb.d, {
            amount: Lb
          }), (0, lb.jsx)("span", {
            children: Yb("newPlayerDeal:added")
          })]
        }), (0, lb.jsx)(wb.m, {
          className: "NewPlayerDealAddedOk",
          onClick: Qb,
          children: Yb("general:ok")
        })]
      })
    }

    function Pb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Qb
      } = (0, Fb.e)(), Vb = (bb, Qb) => {
        Lb(), (0, Hb.b)(bb, Qb, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: rb,
        notice: mb,
        buy: Ab
      } = (0, Sb.b)(Vb), wb = (0, fb.usePageBillingEligible)(Qb), Xb = (0, ib.k)(), Gb = null === Xb ? !wb : Xb.guest && !Qb.isLoggedIn();
      return {
        purchaseUnderWay: rb,
        notice: mb,
        needsLogin: Gb,
        buyPack: function(Lb, Hb) {
          (0, kb.A)("new_player_deal.buy", (0, ab.d)(Lb.arm, bb, Hb.pack.packageId)), null === Xb ? Ab(function(bb) {
            return {
              sku: bb.pack.packageId,
              tier: bb.tier,
              amount: bb.pack.gems,
              bonusPercent: 0,
              package: bb.package
            }
          }(Hb), null, "newPlayerDeal", {
            followPending: !1
          }).then((bb => {
            ! function(bb, Lb, Qb) {
              const Vb = (0, kb.d)(Lb);
              switch (bb.kind) {
                case "completed":
                  sb(Vb, Qb);
                  break;
                case "pending":
                case "blocked":
                  Nb.followForPage(bb.intentId, (() => {
                    Tb.premiumCurrencyWalletStore.refresh(), sb(Vb, Qb)
                  }));
                  break;
                case "unknownPackage":
                  (0, kb.H)(Lb, null);
                  break;
                case "failed":
                  bb.errorKey === Yb.e.newPlayerDealUnavailable && (0, kb.H)(Lb, null)
              }
            }(bb, Qb, Hb)
          })) : Gb ? Vb(Hb.pack.packageId, null) : sb((0, kb.d)(Qb), Hb)
        }
      }
    }
  },
  36823: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1852),
      Sb = Qb(1845),
      rb = Qb(2572),
      fb = Qb(2367),
      mb = Qb(1569);

    function Ab(bb) {
      return Array.isArray(bb) ? bb.map((bb => "object" === typeof bb && "style" in bb && bb.style ? {
        ...bb,
        style: {
          ...bb.style,
          colour: void 0,
          color: void 0
        }
      } : bb)) : bb
    }

    function Fb(bb) {
      var Lb, Qb;
      let {
        title: Yb,
        buttonText: Fb,
        onClick: wb,
        analyticsClick: Xb,
        touchPressOn: Gb,
        compact: Tb = !1
      } = bb;
      return (0, mb.jsxs)("div", {
        className: Vb()("ShopHyperOffer", {
          Compact: Tb
        }),
        "data-pad-focusable": !0,
        ...(0, Hb.getAnalyticsClickAttributes)(Xb),
        ...Gb ? (0, Sb.f)(wb, Gb) : {
          onClick: wb
        },
        children: [(0, mb.jsx)(rb.c, {
          className: "ShopHyperOfferLogo"
        }), (0, mb.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, mb.jsx)(fb.d, {
            text: null !== (Lb = Ab(Yb)) && void 0 !== Lb ? Lb : ""
          })
        }), !Tb && void 0 !== Fb && (0, mb.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, mb.jsx)(fb.d, {
            text: null !== (Qb = Ab(Fb)) && void 0 !== Qb ? Qb : ""
          })
        })]
      })
    }
  },
  36660: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => kb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(6217),
      Sb = Qb(1477),
      rb = Qb(1729),
      fb = Qb(1811),
      mb = Qb(1868),
      Ab = Qb(1694),
      Fb = Qb(3989),
      wb = Qb(1569);
    const Xb = {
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

    function Gb(bb) {
      let {
        platform: Lb
      } = bb;
      const Qb = "youtube" === Lb;
      return (0, wb.jsxs)("span", {
        className: Vb()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Qb
        }),
        children: [Qb && (0, wb.jsx)(Fb.b, {
          variant: "white"
        }), !Qb && (0, wb.jsx)(rb.b, {
          name: Xb[Lb].icon,
          kit: "brands"
        })]
      })
    }

    function Tb(bb) {
      let {
        platform: Lb,
        link: Qb,
        editable: Yb,
        userContext: Vb,
        onLinksUpdated: Fb
      } = bb;
      const {
        t: Tb
      } = (0, Sb.F)(), kb = Xb[Lb];
      if (!Qb && !Yb) return null;

      function ib() {
        var bb;
        if (!Vb || !Fb) return;
        Ab.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: kb.name
            }
          },
          prefixText: Hb.t[Lb],
          placeholderText: "playBloxd",
          initialValue: null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.handle) && void 0 !== bb ? bb : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Qb ? "general:remove" : void 0
        }).getResult().then((async bb => {
          if ("notificationTornDown" !== bb && null !== bb) try {
            "submit" === bb.type ? await mb.c.setSocialLink(Vb, Lb, bb.value) : await mb.c.clearSocialLink(Vb, Lb), Fb()
          } catch (Qb) {
            console.error("Failed to update social link", Qb), Ab.NotificationProvider.showAlertPopup({
              title: Qb.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Qb) {
        const bb = `@${Qb.handle}`;
        return (0, wb.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: kb.color
          },
          href: Qb.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, wb.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, wb.jsx)(Gb, {
              platform: Lb
            }), (0, wb.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, wb.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: bb
              })
            })]
          }), Yb && (0, wb.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fb.lb)({
              stopPropagation: !0
            }),
            onClick: bb => {
              bb.stopPropagation(), bb.preventDefault(), ib()
            },
            children: (0, wb.jsx)(rb.b, {
              name: "pen-to-square"
            })
          }), !Yb && (0, wb.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, wb.jsx)(rb.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, wb.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: kb.color
        },
        ...(0, fb.lb)(),
        onClick: () => {
          ib()
        },
        children: [(0, wb.jsx)(Gb, {
          platform: Lb
        }), (0, wb.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, wb.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: kb.name
          }), (0, wb.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Tb("homePage:profileSocialLinkAdd")
          })]
        }), (0, wb.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, wb.jsx)(rb.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function kb(bb) {
      let {
        socialLinks: Lb,
        editable: Qb = !1,
        userContext: Yb,
        onLinksUpdated: Vb
      } = bb;
      if (!Qb && 0 === Lb.length) return null;
      const Sb = new Map(Lb.map((bb => [bb.platform, bb]))),
        rb = Qb ? Hb.p : Lb.map((bb => bb.platform));
      return (0, wb.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, wb.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: rb.map((bb => (0, wb.jsx)(Tb, {
            platform: bb,
            link: Sb.get(bb),
            editable: Qb,
            userContext: Yb,
            onLinksUpdated: Vb
          }, bb)))
        })
      })
    }
  },
  36852: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1569);

    function Sb(bb) {
      let {
        owned: Lb,
        total: Qb
      } = bb;
      return Qb <= 1 ? null : (0, Hb.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Qb
        }, ((bb, Qb) => (0, Hb.jsx)("span", {
          className: Vb()("TierPip", {
            Filled: Qb < Lb
          })
        }, Qb)))
      })
    }
  },
  36902: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(5503);

    function Hb() {
      const [bb, Lb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        let bb = !0;
        return (0, Vb.g)().then((() => {
          bb && Lb(!0)
        })), () => {
          bb = !1
        }
      }), []), bb
    }
  },
  36936: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(2415),
      Vb = Qb(1868);
    const Hb = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(bb, Lb) {
        bb !== this.userContext && this.sendHeld(), this.userContext = bb;
        for (const [Yb, Vb] of Lb) this.pending.set(Yb, Vb);
        if (null !== this.timer) return;
        const Qb = this.lastSentAt + 1100 - Date.now();
        Qb <= 0 ? this.send(bb) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qb), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(bb) {
        const Lb = Array.from(this.pending, (bb => {
          let [Lb, Qb] = bb;
          return {
            qV: Lb,
            uV: Qb
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Vb.c.updateCosmetics(bb, Lb).catch((bb => {
          console.error("Failed to update cosmetics", bb)
        }))
      }
    };

    function Sb(bb, Lb) {
      for (const [Qb, Yb] of Lb) bb.setPlayerCosmetics(Qb, Yb);
      if (null === Yb.gameBridge.latest("connectedGame").websocketUrl) Hb.save(bb, Lb);
      else
        for (const [Qb, Vb] of Lb) Yb.gameBridge.send("updateMyCosmetic", {
          qV: Qb,
          uV: Vb
        })
    }
  },
  36756: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Tb,
      g: () => Gb
    });
    Qb(36759);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(36748);

    function rb(bb, Lb) {
      return Math.max(1, Math.round(bb * Lb))
    }

    function fb(bb, Lb) {
      const Qb = Lb * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Yb = function(bb, Lb) {
          if (bb.lines) return rb(bb.lineThickness, Lb) % 2;
          if (bb.dot) return rb(bb.dotSize, Lb) % 2;
          return mb(bb, Lb) % 2
        }(bb, Lb),
        Vb = Ab(bb.lineThickness * Qb, Yb),
        Hb = rb(bb.lineLength, Qb),
        Sb = Math.round(bb.gap * Qb),
        fb = bb.outline > 0 ? rb(bb.outline, Qb) : 0,
        wb = [];
      if (bb.lines && (wb.push({
          x: Vb + Sb,
          y: 0,
          w: Hb,
          h: Vb,
          arm: "right"
        }), wb.push({
          x: -Sb - Hb,
          y: 0,
          w: Hb,
          h: Vb,
          arm: "left"
        }), wb.push({
          x: 0,
          y: Vb + Sb,
          w: Vb,
          h: Hb,
          arm: "down"
        }), bb.tStyle || wb.push({
          x: 0,
          y: -Sb - Hb,
          w: Vb,
          h: Hb,
          arm: "up"
        }), 0 === Sb && wb.push({
          x: 0,
          y: 0,
          w: Vb,
          h: Vb
        })), bb.dot) {
        const Lb = Ab(bb.dotSize * Qb, Yb),
          Hb = bb.lines && 0 === Sb && bb.dotSize > bb.lineThickness ? Math.max(Lb, Vb + 2) : Lb,
          rb = (Vb - Hb) / 2;
        wb.push({
          x: rb,
          y: rb,
          w: Hb,
          h: Hb
        })
      }
      const Xb = wb.map((bb => ({
        ...bb,
        x: bb.x - fb,
        y: bb.y - fb,
        w: bb.w + 2 * fb,
        h: bb.h + 2 * fb
      })));
      let Gb = null,
        Tb = null;
      if (bb.circle) {
        const Lb = rb(bb.circleThickness, Qb),
          Hb = function(bb, Lb) {
            return bb + (bb % 2 === Lb ? 0 : 1)
          }(mb(bb, Qb), Yb),
          Sb = (Vb - Hb) / 2;
        Gb = Fb(Sb, Hb, Lb), fb > 0 && (Tb = Fb(Sb - fb, Hb + 2 * fb, Lb + 2 * fb))
      }
      return {
        cell: Vb,
        fills: wb,
        outlines: fb > 0 ? Xb : [],
        ring: Gb,
        ringOutline: Tb
      }
    }

    function mb(bb, Lb) {
      return Math.round(bb.circleRadius * Lb * 2 + rb(bb.circleThickness, Lb))
    }

    function Ab(bb, Lb) {
      return Math.max(2 - Lb, 2 * Math.round((bb - Lb) / 2) + Lb)
    }

    function Fb(bb, Lb, Qb) {
      const Yb = 2 * Qb >= Lb - 1;
      return {
        x: bb,
        y: bb,
        size: Lb,
        border: Math.min(Qb, Math.floor(Lb / 2)),
        filled: Yb
      }
    }
    var wb = Qb(1569);
    const Xb = 1.4;

    function Gb(bb, Lb) {
      return bb && Lb ? `scale(${Xb})` : "scale(1)"
    }

    function Tb(bb) {
      return "classic" === bb.settings.style ? (0, wb.jsx)(ab, {
        ...bb
      }) : (0, wb.jsx)(gb, {
        ...bb
      })
    }
    const kb = .125;

    function ib(bb, Lb) {
      const Qb = {};
      if (bb.color !== Sb.e.color && (Qb.color = (0, Sb.l)(bb.color)), bb.opacity !== Sb.e.opacity && (Qb.opacity = bb.opacity / 100), bb.outline !== Sb.e.outline || bb.outlineColor !== Sb.e.outlineColor) {
        const Lb = bb.outline,
          Yb = (0, Sb.l)(bb.outlineColor);
        Qb.textShadow = Lb > 0 ? `-${Lb}px 0 ${Yb}, 0 ${Lb}px ${Yb}, ${Lb}px 0 ${Yb}, 0 -${Lb}px ${Yb}` : "none"
      }
      if (bb.size !== Sb.e.size) {
        const Yb = bb.size / 100;
        Qb.fontSize = Lb ? `calc(max(1.3rem, 18px) * ${Yb})` : `calc(1.3rem * ${Yb})`, Qb.marginTop = `-${kb}em`, Qb.transformOrigin = `50% calc(50% + ${kb}em)`
      }
      return Qb
    }

    function ab(bb) {
      let {
        settings: Lb,
        touch: Qb,
        inPreview: Yb,
        inEditor: Hb,
        pressed: Sb = !1,
        pressRef: rb
      } = bb;
      return (0, wb.jsx)("div", {
        className: Vb()("Crosshair", {
          Touch: Qb,
          CrosshairInPreview: Yb,
          CrosshairInEditor: Hb || Yb
        }),
        ref: rb,
        style: {
          transform: Gb(Sb, Lb.growOnClick),
          ...ib(Lb, Qb)
        },
        children: "+"
      })
    }

    function lb(bb, Lb) {
      return bb / Lb + "px"
    }

    function Nb(bb, Lb, Qb, Yb) {
      return {
        ...zb(bb, Lb, Qb),
        width: lb(bb.w, Qb),
        height: lb(bb.h, Qb),
        background: Yb
      }
    }

    function sb(bb, Lb, Qb) {
      return {
        left: lb(bb.x, Lb),
        top: lb(bb.y, Lb),
        width: lb(bb.size, Lb),
        height: lb(bb.size, Lb),
        borderWidth: lb(bb.border, Lb),
        borderColor: Qb,
        background: bb.filled ? Qb : void 0
      }
    }
    const xb = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function zb(bb, Lb, Qb) {
      const [Yb, Vb] = bb.arm ? xb[bb.arm] : [0, 0], Hb = Math.round(Lb * Qb);
      return {
        left: lb(bb.x + Yb * Hb, Qb),
        top: lb(bb.y + Vb * Hb, Qb)
      }
    }

    function Pb(bb) {
      return bb.arm ? {
        "data-arm": bb.arm,
        "data-x": bb.x,
        "data-y": bb.y
      } : {}
    }

    function gb(bb) {
      let {
        settings: Lb,
        inPreview: Qb,
        inEditor: Yb,
        pressed: rb = !1,
        spread: mb,
        spreadRef: Ab
      } = bb;
      const Fb = (0, Hb.useRef)(null),
        {
          box: Gb,
          dpr: Tb
        } = function(bb) {
          const [Lb, Qb] = (0, Hb.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Hb.useLayoutEffect)((() => {
            const Lb = bb.current;
            if (!Lb) return;
            const Yb = () => {
              const bb = Lb.getBoundingClientRect(),
                Yb = window.devicePixelRatio || 1;
              Qb((Lb => Lb.dpr === Yb && Lb.box.left === bb.left && Lb.box.top === bb.top && Lb.box.width === bb.width && Lb.box.height === bb.height ? Lb : {
                box: {
                  left: bb.left,
                  top: bb.top,
                  width: bb.width,
                  height: bb.height
                },
                dpr: Yb
              }))
            };
            Yb();
            const Vb = new ResizeObserver(Yb);
            return Vb.observe(Lb), window.addEventListener("resize", Yb), window.addEventListener("scroll", Yb, !0), () => {
              Vb.disconnect(), window.removeEventListener("resize", Yb), window.removeEventListener("scroll", Yb, !0)
            }
          }), [bb]), Lb
        }(Fb),
        kb = (0, Hb.useRef)(Tb);
      kb.current = Tb;
      const ib = fb(Lb, Tb, rb && Lb.growOnClick ? Xb : 1),
        ab = function(bb, Lb, Qb) {
          const Yb = Math.round((bb.left + bb.width / 2) * Qb - Lb / 2),
            Vb = Math.round((bb.top + bb.height / 2) * Qb - Lb / 2);
          return {
            x: Yb / Qb - bb.left,
            y: Vb / Qb - bb.top
          }
        }(Gb, ib.cell, Tb),
        lb = (0, Sb.l)(Lb.color),
        xb = (0, Sb.l)(Lb.outlineColor),
        gb = (0, Hb.useRef)(0);
      (0, Hb.useLayoutEffect)((() => {
        if (Ab) return Ab.current = bb => {
          var Lb;
          gb.current = bb, null === (Lb = Fb.current) || void 0 === Lb || Lb.querySelectorAll("[data-arm]").forEach((Lb => {
            Object.assign(Lb.style, zb(function(bb) {
              return {
                x: Number(bb.dataset.x),
                y: Number(bb.dataset.y),
                arm: bb.dataset.arm
              }
            }(Lb), bb, kb.current))
          }))
        }, () => {
          Ab.current = null
        }
      }), [Ab]);
      const Jb = null !== mb && void 0 !== mb ? mb : gb.current;
      return (0, wb.jsx)("div", {
        ref: Fb,
        className: Vb()("CrosshairShapes", {
          CrosshairInPreview: Qb,
          CrosshairInEditor: Yb || Qb,
          CrosshairSpreads: void 0 !== Ab
        }),
        children: (0, wb.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: ab.x,
            top: ab.y,
            opacity: Lb.opacity / 100
          },
          children: (0, wb.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ib.ringOutline && (0, wb.jsx)("div", {
              className: "CrosshairRing",
              style: sb(ib.ringOutline, Tb, xb)
            }), ib.outlines.map(((bb, Lb) => (0, wb.jsx)("div", {
              className: "CrosshairPart",
              ...Pb(bb),
              style: Nb(bb, Jb, Tb, xb)
            }, `o${Lb}`))), ib.ring && (0, wb.jsx)("div", {
              className: "CrosshairRing",
              style: sb(ib.ring, Tb, lb)
            }), ib.fills.map(((bb, Lb) => (0, wb.jsx)("div", {
              className: "CrosshairPart",
              ...Pb(bb),
              style: Nb(bb, Jb, Tb, lb)
            }, `f${Lb}`)))]
          })
        })
      })
    }
  },
  36766: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => kb,
      g: () => Tb
    });
    var Yb = Qb(36748);
    const Vb = "XH1-",
      Hb = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Sb = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      rb = ["color", "outlineColor"],
      fb = 1 + 3 * rb.length + Sb.length + 1,
      mb = Math.ceil(8 * fb / Math.log2(62)),
      Ab = Vb.length + mb;

    function Fb(bb) {
      let Lb = 90;
      for (const Qb of bb) Lb = 31 * Lb + Qb & 255;
      return Lb
    }
    const wb = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Xb = BigInt(wb.length);

    function Gb(bb, Lb) {
      let Qb = 0n;
      for (const Vb of bb) {
        const bb = wb.indexOf(Vb);
        if (bb < 0) return null;
        Qb = Qb * Xb + BigInt(bb)
      }
      if (Qb >> BigInt(8 * Lb) !== 0n) return null;
      const Yb = [];
      for (let Vb = 0; Vb < Lb; Vb++) Yb.unshift(Number(0xffn & Qb)), Qb >>= 8n;
      return Yb
    }

    function Tb(bb) {
      let Lb = "shapes" === bb.style ? 1 : 0;
      Hb.forEach(((Qb, Yb) => {
        bb[Qb] && (Lb |= 1 << Yb + 1)
      }));
      const Qb = [Lb];
      for (const Vb of rb) {
        const Lb = (0, Yb.i)(Vb, bb[Vb]);
        Qb.push(Lb >> 16 & 255, Lb >> 8 & 255, 255 & Lb)
      }
      for (const Vb of Sb) {
        const {
          min: Lb,
          step: Hb
        } = Yb.b[Vb];
        Qb.push(Math.round(((0, Yb.i)(Vb, bb[Vb]) - Lb) / Hb))
      }
      return Qb.push(Fb(Qb)), Vb + function(bb, Lb) {
        let Qb = 0n;
        for (const Vb of bb) Qb = Qb << 8n | BigInt(Vb);
        let Yb = "";
        for (let Vb = 0; Vb < Lb; Vb++) Yb = wb[Number(Qb % Xb)] + Yb, Qb /= Xb;
        return Yb
      }(Qb, mb)
    }

    function kb(bb) {
      for (const Lb of bb.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${mb}})`, "gi"))) {
        const bb = ib(Gb(Lb[1], fb));
        if (bb) return bb
      }
      return null
    }

    function ib(bb) {
      if (!bb || bb.length !== fb || Fb(bb.slice(0, -1)) !== bb[bb.length - 1]) return null;
      const Lb = bb[0],
        Qb = {
          ...Yb.e,
          style: 1 & Lb ? "shapes" : "classic"
        };
      Hb.forEach(((bb, Yb) => {
        Qb[bb] = 0 !== (Lb & 1 << Yb + 1)
      }));
      let Vb = 1;
      for (const Yb of rb) Qb[Yb] = bb[Vb] << 16 | bb[Vb + 1] << 8 | bb[Vb + 2], Vb += 3;
      for (const Hb of Sb) {
        const {
          min: Lb,
          step: Sb
        } = Yb.b[Hb];
        Qb[Hb] = (0, Yb.i)(Hb, Lb + bb[Vb] * Sb), Vb++
      }
      return Qb
    }
  },
  36748: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Vb,
      i: () => Hb,
      l: () => mb,
      m: () => fb,
      n: () => Ab,
      o: () => rb,
      p: () => Sb
    });
    const Yb = {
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
      Vb = Object.freeze({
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

    function Hb(bb, Lb) {
      var Qb;
      const {
        min: Hb,
        max: Sb,
        step: rb
      } = Yb[bb];
      if (!Number.isFinite(Lb)) return Vb[bb];
      const fb = (null !== (Qb = String(rb).split(".")[1]) && void 0 !== Qb ? Qb : "").length,
        mb = Number((Math.round(Lb / rb) * rb).toFixed(fb));
      return Math.min(Sb, Math.max(Hb, mb))
    }

    function Sb(bb, Lb, Qb) {
      const Yb = "number" === typeof Qb ? Hb(Lb, Qb) : Qb;
      return {
        ...bb,
        [Lb]: Yb
      }
    }

    function rb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Vb).every((Yb => Qb.includes(Yb) || bb[Yb] === Lb[Yb]))
    }

    function fb(bb) {
      return rb(bb, Vb)
    }

    function mb(bb) {
      return `#${bb.toString(16).padStart(6,"0")}`
    }

    function Ab(bb) {
      const Lb = /^#?([0-9a-f]{6})$/i.exec(bb.trim());
      return Lb ? parseInt(Lb[1], 16) : null
    }
  },
  36775: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      e: () => Fb,
      h: () => wb,
      k: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(40),
      Hb = Qb(36766),
      Sb = Qb(36748);
    const rb = "crosshairCode";
    let fb = null;
    const mb = new Set;

    function Ab() {
      if (null === fb) {
        var bb;
        const Lb = Vb.j.getItem(rb);
        fb = null !== (bb = "string" === typeof Lb ? (0, Hb.c)(Lb) : null) && void 0 !== bb ? bb : Sb.e
      }
      return fb
    }

    function Fb(bb) {
      fb = bb, (0, Sb.m)(bb) ? Vb.j.removeItem(rb) : Vb.j.setItem(rb, (0, Hb.g)(bb));
      for (const Lb of mb) Lb()
    }

    function wb(bb) {
      return mb.add(bb), () => {
        mb.delete(bb)
      }
    }

    function Xb() {
      const [bb, Lb] = (0, Yb.useState)(Ab);
      return (0, Yb.useEffect)((() => {
        const bb = () => {
          Lb(Ab())
        };
        return bb(), wb(bb)
      }), []), bb
    }
  },
  36858: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      e: () => Sb,
      h: () => Hb
    });
    var Yb = Qb(73);
    const Vb = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(bb) {
        var Lb;
        return null !== (Lb = this.inFlight.get(bb)) && void 0 !== Lb ? Lb : 0
      }
      setInFlight(bb, Lb) {
        this.getInFlight(bb) !== Lb && (this.inFlight.set(bb, Lb), this.notify())
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      getLanding(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = this.landings.get(bb)) || void 0 === Qb ? void 0 : Qb.at(-1)) && void 0 !== Lb ? Lb : null
      }
      hasLanding(bb, Lb) {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = this.landings.get(bb)) || void 0 === Yb ? void 0 : Yb.includes(Lb)) && void 0 !== Qb && Qb
      }
      addLanding(bb, Lb) {
        var Qb;
        const Yb = null !== (Qb = this.landings.get(bb)) && void 0 !== Qb ? Qb : [];
        return this.landings.set(bb, [...Yb, Lb]), this.notify(), () => {
          this.landings.set(bb, this.landings.get(bb).filter((bb => bb !== Lb))), this.notify()
        }
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
    };

    function Hb(bb, Lb) {
      const [Qb, Hb] = (0, Yb.useState)((() => Vb.getInFlight(bb)));
      return (0, Yb.useLayoutEffect)((() => {
        const Lb = () => {
          Hb(Vb.getInFlight(bb))
        };
        return Lb(), Vb.subscribe(Lb)
      }), [bb]), Math.max(0, Lb - Qb)
    }

    function Sb(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Yb.useLayoutEffect)((() => {
        if (Qb) return Vb.addLanding(bb, Lb.current)
      }), [bb, Lb, Qb])
    }
  },
  36786: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb,
      i: () => fb,
      j: () => mb,
      l: () => rb
    });
    var Yb = Qb(111),
      Vb = Qb(2184);
    const Hb = ".bloxdreplay",
      Sb = "application/octet-stream";

    function rb() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Hb}`
    }

    function fb() {
      return !(0, Yb.isMobileApp)()
    }

    function mb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rb();
      return (0, Vb.b)(new Blob([bb], {
        type: Sb
      }), Lb), Lb
    }
  },
  36973: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      e: () => Hb
    });
    var Yb = Qb(11163);
    let Vb = {
      open: async () => {
        throw new Error(Yb.e.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Hb(bb) {
      Vb = bb
    }

    function Sb() {
      return Vb
    }
  },
  11163: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      g: () => mb,
      h: () => Ab,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = 1500,
      Hb = 1e3,
      Sb = {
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
      rb = new Set(Object.values(Sb).filter((bb => "Error" === bb.type)).map((bb => bb.text)));

    function fb(bb) {
      return bb instanceof Error && rb.has(bb.message) ? bb.message : void 0
    }

    function mb(bb) {
      Yb.i.YF("hideBottomMessage", bb.text)
    }

    function Ab(bb) {
      var Lb;
      const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
      Yb.i.YF("showBottomMessage", {
        message: bb.text,
        timeoutLength: Qb,
        type: bb.type
      })
    }
  },
  36742: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      c: () => Vb
    });
    var Yb = Qb(23);

    function Vb(bb, Lb) {
      return bb && !Lb
    }

    function Hb() {
      return Vb(Yb.c.get("isTouchScreen"), Yb.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  6690: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb,
      i: () => Vb
    });
    let Yb = null;

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }

    function Sb(bb) {
      return "bloxd" === bb.site && !bb.isMobileApp && !bb.isTouchScreen
    }
  },
  36867: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Ab,
      E: () => ib,
      d: () => Hb,
      f: () => Vb,
      g: () => rb,
      h: () => Fb,
      k: () => mb,
      l: () => Sb,
      n: () => Gb,
      r: () => Tb,
      v: () => ab,
      w: () => wb,
      y: () => fb
    });
    var Yb = Qb(445);
    const Vb = "bedwarsHud:",
      Hb = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Sb(bb) {
      if ("" !== bb) return {
        "--team": (0, Yb.X)(bb),
        "--teamText": (0, Yb.$)(bb)
      }
    }

    function rb(bb) {
      return `${(0,Yb.V)(bb)} Bed`
    }

    function fb(bb) {
      const Lb = /^_?(\w+) Bed$/.exec(bb);
      return Lb ? (0, Yb.N)(Lb[1]) : null
    }

    function mb(bb, Lb) {
      return bb(`${Vb}team_${Lb}`)
    }

    function Ab(bb, Lb) {
      return [...bb.filter((bb => {
        let [Qb] = bb;
        return Qb === Lb
      })), ...bb.filter((bb => {
        let [Qb] = bb;
        return Qb !== Lb
      }))]
    }

    function Fb(bb, Lb) {
      return bb(`${Vb}phase_${Lb}`)
    }

    function wb(bb) {
      switch (bb) {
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
    const Xb = new Set(["armour", "damage", "generator"]);

    function Gb(bb, Lb, Qb) {
      return Xb.has(Lb) ? bb(`${Vb}upgrade_${Lb}`, {
        level: (0, Yb.R)(Qb)
      }) : bb("alarm" === Lb && Qb >= 2 ? `${Vb}upgrade_recallAlarm` : `${Vb}upgrade_${Lb}`)
    }

    function Tb(bb) {
      return bb.chest ? null : Hb.map((Lb => {
        let Qb = 0;
        for (const Vb of bb.player) {
          var Yb;
          if ((null === Vb || void 0 === Vb ? void 0 : Vb.name) === Lb) Qb += null !== (Yb = Vb.amount) && void 0 !== Yb ? Yb : 1
        }
        return Qb
      })).join(",")
    }

    function kb(bb) {
      return bb.split(",").map(Number)
    }

    function ib(bb, Lb) {
      const Qb = null === Lb ? void 0 : kb(Lb);
      return Object.fromEntries(Hb.map(((Lb, Yb) => {
        var Vb;
        const Hb = bb[Lb],
          Sb = null !== (Vb = null === Hb || void 0 === Hb ? void 0 : Hb.amount) && void 0 !== Vb ? Vb : 0,
          rb = null === Hb || void 0 === Hb ? void 0 : Hb.inventoryAmount;
        return [Lb, Qb && void 0 !== rb ? Math.max(0, Sb + Qb[Yb] - rb) : Sb]
      })))
    }

    function ab(bb, Lb) {
      const Qb = kb(Lb);
      return Hb.every(((Lb, Yb) => {
        var Vb;
        return (null === (Vb = bb[Lb]) || void 0 === Vb ? void 0 : Vb.inventoryAmount) === Qb[Yb]
      }))
    }
  },
  36706: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return bb && !Lb
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  36726: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(1594);

    function Vb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Hb = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const bb of this.resizers) bb()
          }
        }), 1e3)
      }
      heldSizer(bb) {
        let Lb = !1;
        return () => {
          if (Lb && this.isHeld()) return null;
          const Qb = bb();
          return Lb ||= null !== Qb, Qb
        }
      }
      onRelease(bb) {
        return this.resizers.add(bb), () => {
          this.resizers.delete(bb)
        }
      }
    }
  },
  36657: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => ab,
      f: () => mb,
      j: () => Tb,
      m: () => Gb
    });
    var Yb = Qb(725),
      Vb = Qb(1534),
      Hb = Qb(1484),
      Sb = Qb(1403),
      rb = Qb(2167);
    const fb = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function mb(bb) {
      return fb[bb]
    }

    function Ab(bb) {
      return (0, rb.d)(bb) ? "outdated" : bb instanceof Yb.c ? 429 === bb.httpCode ? "busy" : "server" : "offline"
    }

    function Fb(bb, Lb, Qb) {
      return (0, Sb.postJsonWithMetricsCookiesAndJsonResponse)(`${Hb.clientSideServerUrls.indexUrl}${Lb}`, Qb, {
        retries: 3
      }, bb.getMetricsCookies()).catch((bb => (console.error("Bad response from the server when trying to change name:", Lb, bb), {
        outcome: "failed",
        failure: Ab(bb)
      })))
    }

    function wb(bb) {
      return "outcome" in bb && "failed" === bb.outcome
    }

    function Xb(bb) {
      return console.error("Error when trying to get with new name from DB", bb), {
        outcome: "refused",
        message: bb
      }
    }
    async function Gb(bb) {
      const Lb = await Fb(bb, "/index/name/random", {});
      return wb(Lb) ? Lb : "err" in Lb ? Xb(Lb.err) : (bb.setPlayerName(Lb.name), {
        outcome: "changed",
        name: Lb.name
      })
    }
    async function Tb(bb, Lb) {
      const Qb = await Fb(bb, "/index/name/update", {
        name: Lb
      });
      return wb(Qb) ? Qb : "err" in Qb ? Xb(Qb.err) : Qb.nameExists ? {
        outcome: "taken"
      } : (bb.setPlayerName(Lb), {
        outcome: "changed",
        name: Lb
      })
    }

    function kb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Yb = 1 === Lb ? 1 : 10 ** (Lb - 1),
        Hb = String(Yb + Math.floor(Qb() * (10 ** Lb - Yb)));
      return `${bb.slice(0,Vb.j-Lb)}${Hb}`
    }
    const ib = [1, 2, 3, 4];
    async function ab(bb, Lb) {
      const Qb = await Tb(bb, Lb);
      if ("taken" !== Qb.outcome) return Qb;
      for (const Yb of ib) {
        const Qb = kb(Lb, Yb),
          Vb = await Tb(bb, Qb);
        if ("taken" !== Vb.outcome) return Vb
      }
      return {
        outcome: "taken"
      }
    }
  },
  36728: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => fb
    });
    var Yb = Qb(23);
    const Vb = 24,
      Hb = "farNametags",
      Sb = 1e5;

    function rb() {
      var bb;
      return null === (bb = Yb.c.get("showDistantNametags")) || void 0 === bb || bb
    }

    function fb() {
      var bb;
      return null !== (bb = function() {
        const bb = new URLSearchParams(window.location.search).get(Hb),
          Lb = null === bb || "" === bb ? NaN : Number(bb);
        return Number.isFinite(Lb) && Lb >= 0 ? Math.min(Lb, Sb) : null
      }()) && void 0 !== bb ? bb : rb() ? 0 : Vb
    }
  },
  36733: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      g: () => wb,
      h: () => Ab
    });
    var Yb = Qb(954),
      Vb = Qb(111),
      Hb = Qb(796),
      Sb = Qb(1043);
    const rb = new Set(["mali_bifrost"]);

    function fb() {
      return !1
    }

    function mb() {
      if (Sb.f) return;
      const bb = (0, Vb.pageOperatingSystem)();
      if ("android" !== bb && "windows" !== bb) return;
      if ("windows" === bb) {
        if ((0, Sb.b)("webgl_default")) return;
        return bb => "qualcomm" === (0, Vb.normaliseGpuVendor)((0, Hb.c)(bb).vendor)
      }
      const Lb = (0, Yb.o)();
      return null !== Lb && rb.has(Lb) ? (0, Sb.b)("bifrost_webgl2") ? void 0 : bb => (0, Yb.n)((0, Hb.c)(bb).vendor, Lb) : (0, Sb.b)("webgl_default") ? void 0 : fb
    }

    function Ab(bb, Lb) {
      return "override" === bb ? () => !0 : "setting" === bb ? Fb : Lb()
    }

    function Fb(bb) {
      const {
        vendor: Lb,
        architecture: Qb
      } = (0, Hb.c)(bb);
      return "powervr_rogue" !== (0, Yb.i)(Lb, Qb) || "powervr_b_d" === (0, Yb.o)()
    }
    async function wb(bb) {
      try {
        const Lb = Ab(bb ? "setting" : "default", mb),
          Qb = navigator.gpu;
        if (void 0 === Lb || Lb === fb || void 0 === Qb) return !1;
        const Yb = await (0, Hb.m)(Qb, {
          seed: !1,
          compatibility: Lb
        });
        return "string" !== typeof Yb && Yb.compatibility && !(0, Hb.j)(Yb.adapter)
      } catch (Lb) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Lb), !1
      }
    }
  },
  36869: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Sb
    });
    const Yb = [{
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

    function Vb(bb) {
      let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof bb) {
        if (!Number.isFinite(bb)) return "0";
        if (Math.abs(bb) < 100) {
          const Lb = bb < 0 ? "-" : "",
            Qb = Math.abs(bb);
          return Qb >= 10 ? `${Lb}${Qb.toFixed(1).replace(/\.0$/,"")}` : `${Lb}${Qb.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Lb = BigInt(Math.floor(bb))
      } else Lb = bb;
      const Vb = Lb < 0n ? -Lb : Lb,
        Hb = Lb < 0n ? "-" : "",
        Sb = Vb.toString();
      if (Sb.length <= Qb) return `${Hb}${Sb}`;
      const rb = 3 * Math.floor((Sb.length - 1) / 3);
      if (rb < 3) return `${Hb}${Sb}`;
      if (rb > 3 * Yb.length) {
        const bb = Sb[0],
          Lb = Sb.slice(1, 3).replace(/0+$/, "");
        return `${Hb}${Lb?`${bb}.${Lb}`:bb}e${Sb.length-1}`
      }
      const {
        threshold: fb,
        suffix: mb
      } = Yb[Yb.length - rb / 3], Ab = Vb / fb, Fb = Number(1000n * (Vb % fb) / fb), wb = Number(Ab) + Fb / 1e3;
      let Xb;
      return Xb = wb >= 100 ? Math.floor(wb).toString() : wb >= 10 ? wb.toFixed(1).replace(/\.0$/, "") : wb.toFixed(2).replace(/\.?0+$/, ""), `${Hb}${Xb}${mb}`
    }
    const Hb = Yb.map((bb => {
      let {
        threshold: Lb,
        suffix: Qb
      } = bb;
      return {
        threshold: Number(Lb),
        suffix: Qb
      }
    })).filter((bb => {
      let {
        threshold: Lb
      } = bb;
      return Number.isFinite(Lb)
    }));

    function Sb(bb) {
      const Lb = Math.abs(bb),
        Qb = bb < 0 ? "-" : "";
      for (const {
          threshold: Yb,
          suffix: Vb
        }
        of Hb)
        if (Lb >= Yb) {
          const bb = Lb / Yb;
          if (bb >= 1e3) return `${Qb}${Lb.toExponential(2).replace("e+","e")}`;
          let Hb;
          return Hb = bb >= 100 ? Math.floor(bb).toString() : bb >= 10 ? bb.toFixed(1).replace(/\.0$/, "") : bb.toFixed(2).replace(/\.?0+$/, ""), `${Qb}${Hb}${Vb}`
        } return `${Qb}${Lb}`
    }
  },
  36812: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      e: () => wb,
      g: () => Fb,
      j: () => Sb,
      k: () => mb,
      o: () => fb
    });
    var Yb = Qb(445);
    const Vb = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Hb = {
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

    function Sb(bb) {
      var Lb;
      return null !== (Lb = Hb[bb]) && void 0 !== Lb ? Lb : {
        translationKey: ""
      }
    }
    const rb = {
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

    function fb(bb) {
      return Vb.includes(bb)
    }

    function mb(bb) {
      var Lb;
      return !0 === (null === bb || void 0 === bb || null === (Lb = bb.customAttributes) || void 0 === Lb ? void 0 : Lb.cannotEnchant)
    }

    function Ab(bb, Lb) {
      const {
        max: Qb
      } = rb[bb].at(-1);
      return Lb <= Qb
    }

    function Fb(bb) {
      const Lb = Math.sin(bb / 80),
        Qb = bb => {
          if (bb <= 0) return 0;
          if (bb > 1) return 1;
          let Lb = 0;
          const Qb = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let Yb = 0; Yb < Qb.length; Yb++) {
            Lb += (Yb % 2 === 0 ? 1 : -1) * Qb[Yb] * Math.pow(bb, 2 + Yb) / (2 + Yb)
          }
          return 72 * Lb
        },
        Yb = .3 - .78 * Lb,
        Vb = .5 - .78 * Lb,
        Hb = .6 - .7 * Lb,
        Sb = .8 - .6 * Lb;
      let rb = Qb(Yb),
        fb = Qb(Vb) - rb,
        mb = Qb(Hb) - fb - rb,
        Ab = Qb(Sb) - mb - fb - rb;
      Yb < .041 && (fb /= 1 - rb, mb /= 1 - rb, Ab /= 1 - rb, rb = 0), Vb < .041 && (rb /= 1 - fb, mb /= 1 - fb, Ab /= 1 - fb, fb = 0), Hb < .041 && (rb /= 1 - mb, fb /= 1 - mb, Ab /= 1 - mb, mb = 0), Sb < .041 && (rb /= 1 - Ab, fb /= 1 - Ab, mb /= 1 - Ab, Ab = 0);
      return {
        commonProb: rb,
        uncommonProb: fb,
        rareProb: mb,
        epicProb: Ab,
        legendaryProb: 1 - (Ab + mb + fb + rb)
      }
    }

    function wb(bb, Lb) {
      const {
        min: Qb,
        max: Vb
      } = rb[bb][Lb], Hb = Yb.b.sampleUniformIntDistribution(Qb, Vb, "includeMax");
      return {
        ...Fb(Hb),
        level: Hb
      }
    }
  },
  36931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = 10
  },
  36793: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      h: () => Vb,
      j: () => rb,
      l: () => Hb,
      p: () => Sb
    });
    const Yb = 4194304,
      Vb = 16777216,
      Hb = 25,
      Sb = 4096,
      rb = 8192
  },
  36791: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      f: () => fb,
      i: () => Vb,
      k: () => rb,
      o: () => Sb,
      q: () => Ab,
      t: () => mb,
      v: () => Fb
    });
    var Yb = Qb(36793);
    const Vb = "/v1/part",
      Hb = "/v1/finish",
      Sb = "/v1/release",
      rb = "/v1/relay",
      fb = Yb.e,
      mb = 6e4,
      Ab = 15e3;

    function Fb(bb) {
      return Math.ceil(bb / 16384 * 1e3)
    }
  },
  36759: () => {},
  36920: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);